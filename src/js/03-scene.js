/* ───────── 장면 ───────── */
const HQ=!touch;
const ren=new T.WebGLRenderer({canvas:$('v'),antialias:true,powerPreference:'high-performance'});
ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;
ren.shadowMap.enabled=HQ;ren.shadowMap.type=T.PCFSoftShadowMap;
// 불투명한 물체는 알파 채널에 카메라까지의 거리를 적는다 (모션 블러용). 음수면 내 차와 주인공
if(HQ)T.ShaderChunk.dithering_fragment+='\n#ifndef NOD\ngl_FragColor.a=(opacity<.75?-1.:1.)/gl_FragCoord.w;\n#endif\n';
const fixT=o=>o.traverse(m=>{for(const a of[].concat(m.material||[]))if(a.transparent&&!a.nod){a.nod=1;a.defines={...a.defines,NOD:1};const add=a.blending==T.AdditiveBlending;a.blending=T.CustomBlending;a.blendSrc=T.SrcAlphaFactor;a.blendDst=add?T.OneFactor:T.OneMinusSrcAlphaFactor;a.blendSrcAlpha=T.ZeroFactor;a.blendDstAlpha=T.OneFactor;a.needsUpdate=true}});
const scene=new T.Scene(),FAR=HQ?950:430,cam=new T.PerspectiveCamera(62,1,.25,1700);
scene.fog=new T.Fog(0xffffff,HQ?120:70,FAR);
const hemi=new T.HemisphereLight(0xffffff,0x665544,.6),sun=new T.DirectionalLight(0xffffff,1);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-80,right:80,top:80,bottom:-80,near:10,far:420});sun.shadow.bias=-.0005;sun.shadow.normalBias=.08;
scene.add(hemi,sun,sun.target);
// 하늘: 구름, 해, 별
const skyU={a:{value:new T.Color()},b:{value:new T.Color()},c:{value:new T.Color()},s:{value:0},t:{value:0},d:{value:new T.Vector3(0,1,0)}};
const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,
  vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 p;uniform vec3 a,b,c,d;uniform float s,t;
  float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}
  float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 q){float v=0.,k=.5;for(int i=0;i<5;i++){v+=k*n(q);q=q*2.03+7.1;k*=.5;}return v;}
  void main(){vec3 v=normalize(p);float y=max(v.y,0.);vec3 o=mix(b,a,pow(smoothstep(0.,.6,y),.7));
  float q=max(dot(v,d),0.);o+=c*(pow(q,900.)*9.+pow(q,24.)*.35+pow(q,5.)*.12);
  vec2 g=floor(vec2(atan(v.z,v.x)*260.,v.y*340.));o+=s*step(.998,h(g))*step(.08,v.y)*h(g+3.);
  if(v.y>.02){vec2 u=v.xz/(v.y+.12)*1.5+t;float m=smoothstep(.47,.78,fb(u)),l=smoothstep(.42,.85,fb(u+d.xz*.12));o=mix(o,mix(b*.95+c*.55,a*.55+b*.3,l),m*smoothstep(.02,.2,v.y)*.85);}
  gl_FragColor=vec4(o,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  gl_FragColor.a=3000.;
  }`});
const sky=new T.Mesh(new T.SphereGeometry(1500,32,20),skyM);sky.renderOrder=-1;scene.add(sky);
let dpr=min(devicePixelRatio||1,touch?1.4:1.6);

/* 후처리: 다중표본 HDR → 블룸 → 색보정 */
const post=(()=>{if(!HQ||!ren.capabilities.isWebGL2||!ren.extensions.get('EXT_color_buffer_float'))return null;
  const O={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter},main=new T.WebGLMultisampleRenderTarget(4,4,O),b=[0,1,2,3].map(()=>new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}));main.samples=4;
  const cam2=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;sc.add(q);
  const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',mk=(f,x)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 u;uniform sampler2D t;'+f,uniforms:{t:{value:null},...x},depthTest:false,depthWrite:false});
  const br=mk('uniform vec2 p;void main(){vec3 c=vec3(0.);for(int x=0;x<2;x++)for(int y=0;y<2;y++)c+=min(texture2D(t,u+(vec2(x,y)*2.-1.)*p).rgb,vec3(6.));c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,1.9,l),1.);}',{p:{value:new T.Vector2()}});
  const bl=mk('uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+p*1.38).rgb+texture2D(t,u-p*1.38).rgb)*.316;c+=(texture2D(t,u+p*3.23).rgb+texture2D(t,u-p*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}',{p:{value:new T.Vector2()}});
  const fin=mk('uniform sampler2D b1,b2;void main(){vec3 c=texture2D(t,u).rgb;c+=texture2D(b1,u).rgb*.45+texture2D(b2,u).rgb*.6;c*=.92;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g),c,1.1);vec2 v=u-.5;c*=1.-dot(v,v)*.42;gl_FragColor=vec4(c,1.);}',{b1:{value:null},b2:{value:null}});
  const bk=new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}),pv=new T.Matrix4(),lp=new T.Vector3();
  // 모션 블러: 깊이로 각 점의 위치를 되살려 지난 화면에서의 자리를 구하고, 그 방향으로 흐린다
  const mb=mk(`uniform mat4 iv,pv;uniform vec2 pr;uniform float k;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 c=texture2D(t,u);float w=abs(c.a);vec4 q=pv*(iv*vec4((u*2.-1.)*pr*w,-w,1.));vec2 v=(u-(q.xy/q.w*.5+.5))*k;float l=length(v);if(c.a<0.||q.w<.1||l<.0006){gl_FragColor=c;return;}
  v*=min(1.,.045/l);vec4 s=vec4(c.rgb,1.);float j=h(gl_FragCoord.xy)-.5;for(int i=0;i<11;i++){vec4 d=texture2D(t,u+v*((float(i)+j)/10.-.5));float g=d.a<0.?0.:1.;s+=vec4(min(d.rgb,vec3(12.)),1.)*g;}gl_FragColor=vec4(s.rgb/s.a,c.a);}`,{iv:{value:new T.Matrix4()},pv:{value:pv},pr:{value:new T.Vector2()},k:{value:0}});
  const go=(m,s,o)=>{q.material=m;m.uniforms.t.value=s.texture;ren.setRenderTarget(o);ren.render(sc,cam2)};
  return{main,size(w,h){main.setSize(w,h);bk.setSize(w,h);b.forEach((r,i)=>r.setSize(max(1,w>>(i<2?2:4)),max(1,h>>(i<2?2:4))))},
    draw(dt=.016){ren.setRenderTarget(main);ren.render(scene,cam);let src=main;const mv=lp.distanceTo(cam.position);
      if(gfx.mb&&mv<9){const y=Math.tan(cam.fov*PI/360);mb.uniforms.iv.value.copy(cam.matrixWorld);mb.uniforms.pr.value.set(y*cam.aspect,y);mb.uniforms.k.value=clamp(.62*.0167/dt,.15,1);go(mb,main,bk);src=bk}pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);lp.copy(cam.position);
      br.uniforms.p.value.set(1/main.width,1/main.height);go(br,src,b[0]);
      const P2=(i,x,y)=>bl.uniforms.p.value.set(x/b[i].width,y/b[i].height);for(let k=0;k<2;k++){P2(0,1+k,0);go(bl,b[0],b[1]);P2(0,0,1+k);go(bl,b[1],b[0])}
      P2(2,1,0);go(bl,b[0],b[3]);P2(2,0,1);go(bl,b[3],b[2]);P2(2,2,0);go(bl,b[2],b[3]);P2(2,0,2);go(bl,b[3],b[2]);
      fin.uniforms.b1.value=b[0].texture;fin.uniforms.b2.value=b[2].texture;go(fin,src,null)}}})();
const size=()=>{ren.setPixelRatio(dpr);ren.setSize(innerWidth,innerHeight,false);if(post)post.size(floor(innerWidth*dpr),floor(innerHeight*dpr));cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',size);size();

const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const tex=(c,rep,lin)=>{const t=new T.CanvasTexture(c);if(!lin)t.encoding=T.sRGBEncoding;t.anisotropy=HQ?8:2;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
// 밝기를 높이로 보고 노멀 맵을 만든다
function nrm(c,k){const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data,H=(x,y)=>s[((x+w)%w+((y+h)%h)*w)*4]/255;return tex(cv(w,h,g=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=(H(x-1,y)-H(x+1,y))*k*3,b=(H(x,y+1)-H(x,y-1))*k*3*-1,l=1/sqrt(a*a+b*b+1),i=(x+y*w)*4;d.data[i]=(a*l*.5+.5)*255;d.data[i+1]=(-b*l*.5+.5)*255;d.data[i+2]=(l*.5+.5)*255;d.data[i+3]=255}g.putImageData(d,0,0)}),1,1)}
// 표준 재질 (휴대폰은 가벼운 재질)
const M=o=>{if(HQ)return new T.MeshStandardMaterial({roughness:.88,metalness:0,envMapIntensity:.75,...o});const{roughness,metalness,envMapIntensity,bumpMap,bumpScale,normalMap,normalScale,roughnessMap,metalnessMap,...q}=o;return new T.MeshLambertMaterial(q)};
const LIT=['#ffd890','#ffc46b','#fff2cf','#bfe0ff','#ffe3a8'];
function facade(kind){
  const S=512,X2=HQ?2:1,n=kind[0]=='g'?8:4,cw=S/n,win=[],lit=[];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x*cw,Y=y*cw,p=kind=='glass'?[X+2,Y+3,cw-4,cw-10]:kind=='glassB'?[X+7,Y+1,cw-14,cw-12]:kind=='apt'?[X+6,Y+22,cw-12,cw-52]:kind=='conc'?[X+3,Y+34,cw-6,cw-66]:[X+24,Y+30,cw-48,cw-62];win.push(p);if(sr()<(n==8?.42:.48))lit.push([p,rp(LIT)])}
  const map=cv(S*X2,S*X2,g=>{g.scale(X2,X2);g.fillStyle='#fff';g.fillRect(0,0,S,S);
    if(kind=='brick'){for(let y=0;y<S;y+=11)for(let x=-14;x<S;x+=28){const v=sr()*46|0;g.fillStyle=`rgba(${v},${v*.7|0},${v*.5|0},.22)`;g.fillRect(x+(y/11%2)*14,y,27,10)}g.fillStyle='#0000002a';for(let y=10;y<S;y+=11)g.fillRect(0,y,S,1.5)}
    if(kind=='tile'){g.fillStyle='#00000014';for(let k=0;k<S;k+=16){g.fillRect(k,0,1,S);g.fillRect(0,k,S,1)}}
    for(let k=0;k<n;k++){const r=g.createLinearGradient(0,k*cw,0,k*cw+cw);r.addColorStop(0,'#0000');r.addColorStop(1,kind[0]=='g'?'#0002':'#00000026');g.fillStyle=r;g.fillRect(0,k*cw,S,cw);if(kind=='apt'){g.fillStyle='#0000002e';g.fillRect(0,k*cw+cw-14,S,3);g.fillStyle='#ffffff';g.fillRect(0,k*cw+cw-11,S,11)}if(kind=='conc'){g.fillStyle='#00000022';g.fillRect(0,k*cw+cw-6,S,3)}}
    for(let k=0;k<40;k++){g.fillStyle='#4a3a2010';g.fillRect(sr()*S,sr()*S,rr(2,7),rr(40,160))}
    for(const w of win){const[X,Y,a,b]=w;const r=g.createLinearGradient(X,Y,X+a*.4,Y+b);if(n==8){r.addColorStop(0,'#7fa2b8');r.addColorStop(1,'#3d5a70')}else{r.addColorStop(0,'#5d7283');r.addColorStop(1,'#26323d')}
      if(n!=8){g.fillStyle='#00000040';g.fillRect(X-3,Y-4,a+6,6);g.fillStyle='#ffffff';g.fillRect(X-4,Y+b,a+8,6)}
      g.fillStyle=r;g.fillRect(X,Y,a,b);g.fillStyle='#ffffff2a';g.beginPath();g.moveTo(X,Y);g.lineTo(X+a*.55,Y);g.lineTo(X+a*.2,Y+b);g.lineTo(X,Y+b);g.fill();
      if(n!=8){g.fillStyle='#e9e6df';const c=kind=='apt'?4:kind=='conc'?3:2;for(let q=0;q<=c;q++)g.fillRect(X+a*q/c-1.6,Y,3.2,b);g.fillRect(X,Y,a,2.5);if(sr()<.4){g.fillStyle='#f3ead0aa';g.fillRect(X+3,Y+3,a*rr(.2,.5),b-5)}
        if(kind=='apt'){g.fillStyle='#ffffff88';g.fillRect(X,Y+b*.62,a,2.5)}
        if((kind=='brick'||kind=='tile')&&sr()<.45){const ax=X+a*.5,ay=Y+b+8;g.fillStyle='#d9d8d2';g.fillRect(ax,ay,30,19);g.fillStyle='#6d6f70';g.beginPath();g.arc(ax+11,ay+9.5,7,0,7);g.fill()}}}});
  const em=cv(S,S,g=>{g.fillStyle='#000';g.fillRect(0,0,S,S);for(const[[X,Y,a,b],c]of lit){const r=g.createLinearGradient(0,Y,0,Y+b);r.addColorStop(0,c);r.addColorStop(1,'#5a3f22');g.globalAlpha=rr(.45,1);g.fillStyle=r;g.fillRect(X,Y,a,b);g.globalAlpha=1;if(n!=8){g.fillStyle='#000a';const q=kind=='apt'?4:kind=='conc'?3:2;for(let i=1;i<q;i++)g.fillRect(X+a*i/q-1.6,Y,3.2,b)}}});
  if(!HQ)return M({map:tex(map,1),emissiveMap:tex(em,1),emissive:0xffffff,emissiveIntensity:0,vertexColors:true});
  // 창은 안으로 들어가고 틀은 나온 높이 → 노멀 맵. 유리는 매끈하고 벽은 거친 ORM 맵
  const pane=kind=='apt'?4:kind=='conc'?3:2,hm=cv(S,S,g=>{g.fillStyle='#b4b4b4';g.fillRect(0,0,S,S);if(kind=='brick'){g.fillStyle='#8a8a8a';for(let y=0;y<S;y+=11){g.fillRect(0,y+9.5,S,2);for(let x=0;x<S;x+=28)g.fillRect(x+(y/11%2)*14,y,2,10)}}if(kind=='tile'){g.fillStyle='#949494';for(let k=0;k<S;k+=16){g.fillRect(k,0,1.6,S);g.fillRect(0,k,S,1.6)}}
    for(const[X,Y,a,b]of win){g.fillStyle='#ffffff';g.fillRect(X-4,Y-4,a+8,b+10);g.fillStyle='#303030';g.fillRect(X,Y,a,b);g.fillStyle='#a0a0a0';for(let q=0;q<=pane;q++)g.fillRect(X+a*q/pane-2,Y,4,b)}});
  let nt;if(n==8)nt=tex(cv(S,S,g=>{g.fillStyle='rgb(128,128,255)';g.fillRect(0,0,S,S);for(const[X,Y,a,b]of win){g.fillStyle=`rgb(${128+rr(-7,7)|0},${128+rr(-7,7)|0},254)`;g.fillRect(X,Y,a,b);g.fillStyle='rgb(60,128,215)';g.fillRect(X-2,Y,3,b);g.fillStyle='rgb(196,128,215)';g.fillRect(X+a-1,Y,3,b)}}),1,1);else nt=nrm(hm,kind=='brick'?.5:.42);
  const orm=tex(cv(S,S,g=>{g.fillStyle=n==8?'rgb(0,120,150)':'rgb(0,225,0)';g.fillRect(0,0,S,S);for(const[X,Y,a,b]of win){g.fillStyle=n==8?`rgb(0,${rr(14,34)|0},190)`:'rgb(0,28,120)';g.fillRect(X,Y,a,b);if(n!=8){g.fillStyle='rgb(0,110,40)';for(let q=0;q<=pane;q++)g.fillRect(X+a*q/pane-1.6,Y,3.2,b)}}}),1,1);
  return M({map:tex(map,1),emissiveMap:tex(em,1),emissive:0xffffff,emissiveIntensity:0,vertexColors:true,normalMap:nt,normalScale:new T.Vector2(1,1),roughnessMap:orm,metalnessMap:orm,roughness:1,metalness:1,envMapIntensity:n==8?1.15:.9})
}
const SIGNS='닭치고배달,커피한사발,할매순대국,왕대박노래방,렉걸려PC방,가람약국,형제철물,산골막국수,영수학원,한판당구,눈물의떡볶이,버거워버거,참새포차,번개세탁소,천원도없소,미소치과,새벽감자탕,호랑이도장,우주전당포,복권명당,불가마찜질방,별채고시원,영끌부동산,또왔네편의점,분칠나라,북극냉면,김밥지옥,소라횟집,연탄구이,오락실,꽃마을,막내곱창'.split(',');
const SC=[['#e2231a','#fff'],['#0e7a4b','#fff'],['#ffd21f','#201a10'],['#1b3fae','#fff'],['#fff','#d0211a'],['#f26a1b','#fff'],['#d61f73','#fff'],['#161616','#7ff5d2'],['#fff','#1b3fae'],['#5a1fa8','#ffe34d']];
const FONT="'Black Han Sans','Noto Sans KR','Noto Sans CJK KR',sans-serif";
const hAtlas=cv(1024,1024,()=>{}),vAtlas=cv(1024,1024,()=>{});let hT,vT;
function paintSigns(ov){
  let g=hAtlas.getContext('2d');g.textAlign='center';g.textBaseline='middle';
  SIGNS.forEach((s0,i)=>{const s=ov?ov[i%ov.length]:s0;const x=i%4*256,y=floor(i/4)*128,c=SC[(i*7+3)%SC.length];g.fillStyle=c[0];g.fillRect(x,y,256,128);g.strokeStyle=c[1];g.lineWidth=4;if(i%3)g.strokeRect(x+7,y+9,242,110);g.fillStyle=c[1];g.font=`62px ${FONT}`;g.fillText(s,x+128,y+66,222)});
  g=vAtlas.getContext('2d');g.textAlign='center';g.textBaseline='middle';
  SIGNS.forEach((s0,i)=>{const s=ov?ov[(i*3+1)%ov.length].replace(/ /g,''):s0;const x=i%16*64,y=floor(i/16)*512,c=SC[(i*3+1)%SC.length];g.fillStyle=c[0];g.fillRect(x,y,64,512);const k=min(80,480/s.length);g.fillStyle=c[1];g.font=`${min(52,k*.85)}px ${FONT}`;[...s].forEach((ch,j)=>g.fillText(ch,x+32,y+256+(j-(s.length-1)/2)*k,56))});
  if(hT)hT.needsUpdate=vT.needsUpdate=true;
}
paintSigns();hT=tex(hAtlas);vT=tex(vAtlas);
const hUV=i=>{const u=i%4/4,v=1-floor(i/4)/8;return[[u,v-.125],[u+.25,v-.125],[u+.25,v],[u,v]]},vUV=i=>{const u=i%16/16,v=1-floor(i/16)/2;return[[u,v-.5],[u+1/16,v-.5],[u+1/16,v],[u,v]]};
// 가게 앞면 8종
const sfC=cv(1024,1024,g=>{for(let k=0;k<8;k++){const x=k%2*512,y=floor(k/2)*256,w=['#ffe9c0','#e8f4ff','#ffd9a0','#fff6e0','#ffcf9a','#f5fbff','#ffe2b8','#f2e2ff'][k];g.fillStyle=['#2b2622','#e9e6df','#4a2f1f','#22313a','#6b1f1a','#dfe3e4','#3a3f2a','#1c1c20'][k];g.fillRect(x,y,512,256);
  const r=g.createLinearGradient(0,y,0,y+256);r.addColorStop(0,w);r.addColorStop(1,'#8a6a48');for(const[a,b]of[[14,300],[330,166]]){g.fillStyle=r;g.fillRect(x+a,y+16,b,b==166?236:206)}
  if(k%2){for(let i=0;i<34;i++){g.fillStyle=`hsl(${sr()*360|0} ${30+sr()*30|0}% ${32+sr()*30|0}%)`;const c=i%17,q=i<17?130:198,h=rr(16,36);g.fillRect(x+20+c*17,y+q-h,13,h)}g.fillStyle='#3a2a1ecc';g.fillRect(x+14,y+130,300,5);g.fillRect(x+14,y+198,300,5)}
  else{g.fillStyle='#4a2f1ccc';for(let i=0;i<3;i++){g.fillRect(x+34+i*96,y+168,66,7);g.fillRect(x+63+i*96,y+172,7,50);g.fillRect(x+66+i*96,y+16,2,36);g.fillStyle='#fffbe8';g.beginPath();g.arc(x+67+i*96,y+60,11,0,7);g.fill();g.fillStyle='#4a2f1ccc'}for(let i=0;i<4;i++){g.fillStyle=['#c8402c','#f4efe2','#2f6b52','#e0a92a'][i];g.fillRect(x+30+i*70,y+88,42,52)}}
  g.fillStyle='#4a382acc';g.beginPath();g.arc(x+rr(60,250),y+96,15,0,7);g.fill();g.fillRect(x+366,y+30,3,200);g.fillStyle='#fff8';g.fillRect(x+480,y+120,5,50);
  g.fillStyle='#ffffff38';g.beginPath();g.moveTo(x+60,y+16);g.lineTo(x+130,y+16);g.lineTo(x+60,y+222);g.lineTo(x+14,y+222);g.lineTo(x+14,y+130);g.fill()}});
const sfT=tex(sfC),sUV=i=>{const u=i%2/2,v=1-floor(i/2)/4;return[[u,v-.25],[u+.5,v-.25],[u+.5,v],[u,v]]};
const speck=(S,base,n,f)=>cv(S,S,g=>{g.fillStyle=base;g.fillRect(0,0,S,S);for(let i=0;i<n;i++){const v=sr();g.fillStyle=v<.5?`rgba(0,0,0,${v*.22})`:`rgba(255,255,255,${(v-.5)*.2})`;const r=rr(1,3.4);g.fillRect(sr()*S,sr()*S,r,r)}f&&f(g,S)});
const roadC=speck(HQ?1024:512,'#57575c',26000,(g,S)=>{for(let i=0;i<7;i++){g.fillStyle=`rgba(0,0,0,${rr(.03,.09)})`;g.fillRect(rr(0,S-120),rr(0,S-90),rr(50,120),rr(30,90))}g.strokeStyle='#0003';for(let i=0;i<6;i++){g.beginPath();let x=sr()*S,y=sr()*S;g.moveTo(x,y);for(let k=0;k<9;k++)g.lineTo(x+=rr(-20,20),y+=rr(-20,20));g.stroke()}}),roadT=tex(roadC,1);
const walkC=speck(512,'#fff',9000,(g,S)=>{for(let y=0;y<16;y++)for(let x=0;x<8;x++){const v=sr();g.fillStyle=v<.2?'#b8644a44':v<.5?'#00000018':'#ffffff10';g.fillRect(x*64+(y%2)*32,y*32,64,32)}g.fillStyle='#0000003a';for(let y=0;y<16;y++){g.fillRect(0,y*32,S,2);for(let x=0;x<9;x++)g.fillRect(x*64+(y%2)*32,y*32,2,32)}}),walkT=tex(walkC,1);
const landC=speck(512,'#e6e6e6',34000,(g,S)=>{for(let i=0;i<70;i++){g.fillStyle=`rgba(${sr()<.5?'0,0,0':'255,255,255'},.05)`;g.beginPath();g.arc(sr()*S,sr()*S,rr(15,60),0,7);g.fill()}}),landT=tex(landC,1);
// 노면의 요철과, 비가 오면 물이 고이는 자리
const roadN=HQ?nrm(roadC,1.1):null,walkN=HQ?nrm(walkC,1.5):null,landN=HQ?nrm(landC,1.6):null,roadR=HQ?tex(cv(512,512,g=>{g.fillStyle='rgb(0,240,0)';g.fillRect(0,0,512,512);for(let i=0;i<16;i++){const x=rr(60,450),y=rr(60,450),R=rr(24,70);const q=g.createRadialGradient(x,y,R*.3,x,y,R);q.addColorStop(0,'rgba(0,120,0,.95)');q.addColorStop(1,'rgba(0,120,0,0)');g.fillStyle=q;g.fillRect(0,0,512,512)}for(let i=0;i<9000;i++){g.fillStyle=`rgba(0,${sr()<.5?190:255},0,.4)`;g.fillRect(sr()*512,sr()*512,2,2)}}),1,1):null,NS=k=>new T.Vector2(k,k);
const signM=m=>M({map:m,emissiveMap:m,emissive:0xffffff,emissiveIntensity:.15,roughness:.5});
const glowT=tex(cv(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.35,'#ffffff66');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,128,128)}));
const PO=n=>({polygonOffset:true,polygonOffsetFactor:n,polygonOffsetUnits:n});
const MAT={flat:M({vertexColors:true}),paint:HQ?new T.MeshPhysicalMaterial({vertexColors:true,roughness:.36,metalness:.35,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1}):M({vertexColors:true}),mark:M({vertexColors:true,roughness:.7,...PO(-2)}),
  road:M({vertexColors:true,map:roadT,roughness:.8,envMapIntensity:.4,normalMap:roadN,normalScale:NS(.55),roughnessMap:roadR}),walk:M({vertexColors:true,map:walkT,normalMap:walkN,normalScale:NS(.7),roughness:.8}),
  tile:facade('tile'),brick:facade('brick'),conc:facade('conc'),apt:facade('apt'),glass:facade('glass'),glassB:facade('glassB'),
  sf:M({map:sfT,emissiveMap:sfT,emissive:0xffffff,emissiveIntensity:.1,roughness:.3}),hs:signM(hT),vs:signM(vT),
  neon:new T.MeshBasicMaterial({vertexColors:true}),glow:new T.MeshBasicMaterial({map:glowT,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,fog:false,...PO(-3)}),
};
for(const g of[0,1])for(const l of['R','Y','L','G','W','S'])MAT['sg'+g+l]=new T.MeshBasicMaterial({color:0x222222}); // 신호 묶음별 등: 빨강 노랑 좌회전 초록, 보행 초록 빨강
// 노면 표시: 직진, 좌회전, 우회전, 직좌, 직우, 버스전용
const decT=tex(cv(768,256,g=>{g.fillStyle=g.strokeStyle='#fff';g.lineWidth=15;const tip=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-44);g.lineTo(25,6);g.lineTo(-25,6);g.fill();g.restore()},ln=(...p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
  for(let i=0;i<5;i++){const x=i*128+64,S=i==0||i>2,L=i==1||i==3,R=i==2||i==4;if(S){ln([x,240],[x,60]);tip(x,56,0)}if(L){ln([x,240],[x,130],[x-22,130]);tip(x-18,130,-PI/2)}if(R){ln([x,240],[x,130],[x+22,130]);tip(x+18,130,PI/2)}}
  g.font=`bold 58px 'Noto Sans KR','Noto Sans CJK KR',sans-serif`;g.textAlign='center';g.textBaseline='middle';[...'버스전용'].forEach((c,i)=>g.fillText(c,704,34+i*63))}));
MAT.dec=M({map:decT,transparent:true,depthWrite:false,roughness:.7,...PO(-3)});
// 구역별 묶음
const CH=new Map(),CS=170;let B;
function chunk(x,z){const k=floor(x/CS)+','+floor(z/CS);B=CH.get(k);if(!B){B={x:(floor(x/CS)+.5)*CS,z:(floor(z/CS)+.5)*CS};for(const m in MAT)B[m]=new Batch();CH.set(k,B)}return B}
const chunks=[];
function flush(){for(const b of CH.values()){const g=new T.Group();for(const k in MAT){if(!b[k]||!b[k].i.length)continue;const m=new T.Mesh(b[k].build(),MAT[k]);m.receiveShadow=k!='glow'&&k!='neon';m.castShadow=!['glow','neon','mark','dec','view','road','walk','hs','sf'].includes(k);if(k=='glow')m.renderOrder=2;m.matrixAutoUpdate=false;g.add(m)}scene.add(g);chunks.push({g,x:b.x,z:b.z})}CH.clear()}
