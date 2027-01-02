/* ───────── 장면 ───────── */
const HQ=!touch;
const ren=new T.WebGLRenderer({canvas:$('v'),antialias:true,powerPreference:'high-performance'});
ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;
ren.shadowMap.enabled=HQ;ren.shadowMap.type=T.PCFSoftShadowMap;
// 불투명한 물체는 알파 채널에 카메라까지의 거리를 적는다 (모션 블러용). 음수면 내 차와 주인공
if(HQ)T.ShaderChunk.dithering_fragment+='\n#ifndef NOD\ngl_FragColor.a=(opacity<.75?-1.:1.)/gl_FragCoord.w;\n#endif\n';
const fixT=o=>o.traverse(m=>{for(const a of[].concat(m.material||[]))if(a.transparent&&!a.nod){a.nod=1;a.defines={...a.defines,NOD:1};const add=a.blending==T.AdditiveBlending;a.blending=T.CustomBlending;a.blendSrc=T.SrcAlphaFactor;a.blendDst=add?T.OneFactor:T.OneMinusSrcAlphaFactor;if(a.mul){a.onBeforeCompile=s=>{s.uniforms.rdT={value:roadT};s.vertexShader='varying vec2 vWq;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWq=(modelMatrix*vec4(transformed,1.)).xz;');s.fragmentShader='varying vec2 vWq;uniform sampler2D rdT;\n'+s.fragmentShader.replace('#include <premultiplied_alpha_fragment>','vec3 rt=texture2D(rdT,vWq/4.).rgb;float rk=dot(rt*rt,vec3(.333))/.075;gl_FragColor.rgb*=clamp(rk,.25,2.2);')};a.customProgramCacheKey=()=>'mul'}a.blendSrcAlpha=T.ZeroFactor;a.blendDstAlpha=T.OneFactor;a.needsUpdate=true}});
const scene=new T.Scene(),FAR=HQ?950:430,cam=new T.PerspectiveCamera(62,1,.25,1700);
scene.fog=new T.Fog(0xffffff,HQ?120:70,FAR);
const hemi=new T.HemisphereLight(0xffffff,0x665544,.6),sun=new T.DirectionalLight(0xffffff,1);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:10,far:420});sun.shadow.bias=-.0005;sun.shadow.normalBias=.14;
scene.add(hemi,sun,sun.target);
// 하늘: 구름, 해, 별
const skyU={a:{value:new T.Color()},b:{value:new T.Color()},c:{value:new T.Color()},s:{value:0},t:{value:0},w:{value:0},d:{value:new T.Vector3(0,1,0)}};
const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,
  vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 p;uniform vec3 a,b,c,d;uniform float s,t,w;
  float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}
  float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 q){float v=0.,k=.5;for(int i=0;i<5;i++){v+=k*n(q);q=q*2.03+7.1;k*=.5;}return v;}
  void main(){vec3 v=normalize(p);float y=max(v.y,0.);vec3 o=mix(b,a,pow(smoothstep(0.,.6,y),.7));
  float q=max(dot(v,d),0.);o+=c*((pow(q,2600.)*26.+pow(q,420.)*2.4)*(1.-w)+pow(q,24.)*.35+pow(q,5.)*.12);o+=c*.1*pow(1.-y,9.)*(.4+.6*q)*(1.-w);
  vec2 g=floor(vec2(atan(v.z,v.x)*260.,v.y*340.));o+=s*step(.998,h(g))*step(.08,v.y)*h(g+3.);
  if(v.y>.02){vec2 u=v.xz/(v.y+.12)*1.5+t;float n0=fb(u+.35*vec2(fb(u*.6+3.),fb(u*.6+9.))),m=smoothstep(.47-.42*w,.78-.3*w,n0),l=smoothstep(.42,.85,fb(u+d.xz*.12));o=mix(o,mix(b*.95+c*.55,a*.55+b*.3,l),m*smoothstep(.02,.2,v.y)*.85);o+=c*pow(q,7.)*smoothstep(0.,.35,m)*(1.-smoothstep(.35,.95,m))*.9*(1.-w);}
  gl_FragColor=vec4(o,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  gl_FragColor.a=3000.;
  }`});
const sky=new T.Mesh(new T.SphereGeometry(1500,32,20),skyM);sky.renderOrder=-1;scene.add(sky);
let dpr=min(devicePixelRatio||1,touch?1.4:1.6);

/* 후처리: 다중표본 HDR → 블룸 → 색보정 */
// 물결: 서로 다른 크기와 방향으로 흐르는 물결 네 겹. 물 재질과 반사 단계가 같은 물결을 쓴다
const WLV=-2.6,wavT=(()=>{const N=512,h=new Float32Array(N*N);let sd=7;const rn=()=>(sd=sd*16807%2147483647)/2147483647;for(let k=0;k<46;k++){const f=1.5+rn()**1.6*24,a=rn()*6.2832,fx=Math.round(cos(a)*f),fy=Math.round(sin(a)*f),m=hypot(fx,fy)||1,am=m**-1.25,p=rn()*6.2832,cx=[],sx=[];for(let x=0;x<N;x++){const q=x*fx/N*6.2832+p;cx.push(cos(q));sx.push(sin(q))}for(let y=0;y<N;y++){const q=y*fy/N*6.2832,c=cos(q),s=sin(q);for(let x=0;x<N;x++){const v=sx[x]*c+cx[x]*s;h[x+y*N]+=(1-abs(v))*am*.9+v*am*.6}}}
  let gs=0;for(let i=0;i<N*N;i++)gs+=(h[i]-h[(i&~(N-1))+(i+1)%N])**2;const g=.36/sqrt(gs/N/N),d=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=x+y*N;d[i*4]=clamp(128+(h[i]-h[(x+1)%N+y*N])*127*g,0,255);d[i*4+1]=clamp(128+(h[i]-h[x+(y+1)%N*N])*127*g,0,255);d[i*4+2]=clamp(128+h[i]*40,0,255);d[i*4+3]=255}
  const t=new T.DataTexture(d,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=HQ?8:2;t.needsUpdate=true;return t})();
const WVN=f=>`vec2 wv(vec2 p,float tm){vec2 q=mat2(.8,.6,-.6,.8)*p,r=mat2(.28,.96,-.96,.28)*p;return(${f('p*.0105+tm*vec2(.0035,.002)','.0105')}-.5)*.13+(${f('q*.031-tm*vec2(.006,.0035)','.031')}-.5)*.17+(${f('r*.092+tm*vec2(.016,-.011)','.092')}-.5)*.2+(${f('q*.27+tm*vec2(-.03,.041)','.27')}-.5)*.17;}`;
const GN2='float gh(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float gn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}';
// 시간과 날씨에 따른 색보정: 어두운 곳에 더하는 색과 전체에 곱하는 색 (18-daylight.js가 정한다)
const TONE={lf:new T.Vector3(),gn:new T.Vector3(1,1,1)};
let lensW=0; // 화면에 맺힌 물기 0..1
const post=(()=>{if(!HQ||!ren.capabilities.isWebGL2||!ren.extensions.get('EXT_color_buffer_float'))return null;
  const O={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter},main=new T.WebGLMultisampleRenderTarget(4,4,{...O,stencilBuffer:true}),b=[0,1,2,3].map(()=>new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}));main.samples=4;
  const cam2=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;sc.add(q);
  const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',mk=(f,x)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 u;uniform sampler2D t;vec3 ok(vec3 c){float s=c.r+c.g+c.b;return s>=0.&&s<1e6?c:vec3(.02);}'+f,uniforms:{t:{value:null},...x},depthTest:false,depthWrite:false});
  const br=mk('uniform vec2 p;void main(){vec3 c=vec3(0.);for(int x=0;x<2;x++)for(int y=0;y<2;y++)c+=min(ok(texture2D(t,u+(vec2(x,y)*2.-1.)*p).rgb),vec3(6.));c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,1.9,l),1.);}',{p:{value:new T.Vector2()}});
  const bl=mk('uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+p*1.38).rgb+texture2D(t,u-p*1.38).rgb)*.316;c+=(texture2D(t,u+p*3.23).rgb+texture2D(t,u-p*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}',{p:{value:new T.Vector2()}});
  const fin=mk(`uniform sampler2D b1,b2,ao,gr,gi,vl;uniform vec3 vc,lf,gn;uniform float rd,td,gk;uniform vec3 gc;uniform float ak,cg,sat,tm,fd,df;uniform vec2 px;uniform sampler2D dp;float rn(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
  float cc(float w){return clamp(abs(w-fd)/max(w,.1)*2.2-.18,0.,1.);}
  // 화면에 맺힌 물방울: 작은 방울은 맺혔다 마르고 큰 방울은 흘러내린다. 방울 속에는 풍경이 거꾸로 비친다
  float hl=0.;vec2 drop(){if(rd<.01)return u;float as=px.y/px.x;vec2 o=vec2(0.);
   for(int k=0;k<2;k++){float g=k==0?11.:23.;vec2 q=u*vec2(as,1.)*g+float(k)*5.3,i=floor(q);float a=rn(i+1.7),b=rn(i.yx+4.1),f=fract(td*.09*(.5+a)+b),r=(.13+.24*a*b)*smoothstep(0.,.06,f)*(1.-f*f);vec2 d=q-i-vec2(.36+.28*a,.36+.28*b);d.y*=.86+.1*a;d.x*=1.+.18*sin(d.y*9.+a*6.);float l=length(d);if(rn(i+9.)<rd*.5&&l<r){float e=l/r;o-=d/g*(1.5-.5*e)*1.25;hl+=smoothstep(.5,.15,length(d/r-vec2(-.35,.4)))*.3-smoothstep(.72,1.,e)*.16;}}
   {float cx=u.x*as*8.,i=floor(cx),a=rn(vec2(i,3.)),b=rn(vec2(i,8.)),s=td*(.05+.1*a)+b,y=1.15-1.3*fract(s+.05*sin(s*40.)),x=.5+.3*(rn(vec2(i,floor(s)))-.5)+.1*sin(u.y*24.+a*9.);vec2 d=vec2((cx-i-x)/8.,(u.y-y)*.8);float l=length(d),r=.0105+.007*b;if(a<rd*.55){if(l<r){o-=d*1.5;hl+=smoothstep(.5,.15,length(d/r-vec2(-.35,.4)))*.35-smoothstep(.7,1.,l/r)*.15;}else if(d.y>0.&&d.y<.16&&abs(d.x)<r*.42*(1.-d.y/.16)){o.x-=d.x*1.1;hl+=.02;}}}
   return clamp(u+o,.001,.999);}
  void main(){vec2 u0=u,u=drop();vec3 c=ok(texture2D(t,u).rgb);if(df>.01){float w0=abs(texture2D(dp,u).a),k0=cc(w0);vec3 s=min(c,vec3(6.));float n=1.;for(int i=0;i<22;i++){float f=float(i)+.5,r=sqrt(f/22.),a=f*2.39996;vec2 o=vec2(cos(a)*px.x/px.y,sin(a))*r*.013*df;float w=abs(texture2D(dp,u+o).a),k=w>w0?min(cc(w),k0*1.2):cc(w);float g=smoothstep(r-.25,r+.05,k);s+=min(ok(texture2D(t,u+o).rgb),vec3(6.))*g;n+=g;}c=s/n;}vec3 m0=(ok(texture2D(t,u+vec2(px.x,0.)).rgb)+ok(texture2D(t,u-vec2(px.x,0.)).rgb)+ok(texture2D(t,u+vec2(0.,px.y)).rgb)+ok(texture2D(t,u-vec2(0.,px.y)).rgb))*.25;c=max(c+clamp(c-m0,-.12,.12)*.35,0.);float A=texture2D(ao,u).r;if(!(A>=0.&&A<=4.))A=1.;if(ak>.5)c*=mix(1.,A,1.-.6*smoothstep(1.,3.,max(c.r,max(c.g,c.b))));{vec3 g=ok(texture2D(gi,u).rgb)*gk;c+=g*(c/(dot(c,vec3(.333))+.14))*.85;}c+=max(hl,-.5*dot(c,vec3(.33)))*(.25+.6*dot(c,vec3(.33)));c+=ok(texture2D(b1,u).rgb)*.45+ok(texture2D(b2,u).rgb)*.6+texture2D(gr,u).r*gc+ok(texture2D(vl,u).rgb).r*vc;c*=.92;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g),c,1.1);c=mix(vec3(g),c,sat);c=max(c*gn+lf*(1.-c),0.);c+=cg*(mix(vec3(-.012,.012,.03),vec3(.035,.012,-.03),smoothstep(.12,.75,g))*(.4+g));c=mix(c,c*c*(3.-2.*c),cg*.28);c+=(rn(u*917.+tm)-.5)*.035*cg;vec2 v=u0-.5;c*=1.-dot(v,v)*(.42+.4*cg);gl_FragColor=vec4(c,1.);}`,{vl:{value:null},vc:{value:new T.Vector3()},lf:{value:new T.Vector3()},gn:{value:new T.Vector3(1,1,1)},gr:{value:null},gi:{value:null},gk:{value:0},rd:{value:0},td:{value:0},gc:{value:new T.Vector3()},b1:{value:null},b2:{value:null},ao:{value:null},ak:{value:0},cg:{value:0},sat:{value:1},tm:{value:0},fd:{value:10},df:{value:0},dp:{value:null},px:{value:new T.Vector2()}});
  const bk=new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}),pv=new T.Matrix4(),lp=new T.Vector3();
  // 모션 블러: 깊이로 각 점의 위치를 되살려 지난 화면에서의 자리를 구하고, 그 방향으로 흐린다
  const mb=mk(`uniform mat4 iv,pv;uniform vec2 pr;uniform float k;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 c=texture2D(t,u);float w=abs(c.a);vec4 q=pv*(iv*vec4((u*2.-1.)*pr*w,-w,1.));vec2 v=(u-(q.xy/q.w*.5+.5))*k;float l=length(v);if(c.a<0.||q.w<.1||l<.0006){gl_FragColor=c;return;}
  v*=min(1.,.045/l);vec4 s=vec4(c.rgb,1.);float j=h(gl_FragCoord.xy)-.5;for(int i=0;i<11;i++){vec4 d=texture2D(t,u+v*((float(i)+j)/10.-.5));float g=d.a<0.?0.:1.;s+=vec4(min(ok(d.rgb),vec3(12.)),1.)*g;}gl_FragColor=vec4(s.rgb/s.a,c.a);}`,{iv:{value:new T.Matrix4()},pv:{value:pv},pr:{value:new T.Vector2()},k:{value:0}});
  // 젖은 바닥 반사 (SSR): 비가 올 때 위를 보는 면에서 반사선을 화면 안으로 따라간다
  const wt=new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}),sr0=mk(`uniform vec2 pr;uniform mat4 iv;uniform vec3 up;uniform float wet,tm;${GN2}
  vec3 P(vec2 q){float w=abs(texture2D(t,q).a);return vec3((q*2.-1.)*pr*w,-w);}
  void main(){vec4 c=texture2D(t,u);gl_FragColor=c;float w=abs(c.a);if(c.a<0.||w>130.)return;vec3 p=P(u);{vec4 q=iv*vec4(p,1.);if(abs(q.y+2.6)<.05+.012*abs((iv*vec4(0.,0.,0.,1.)).y+2.6))return;}vec2 e=vec2(1.)/vec2(textureSize(t,0));vec3 a=P(u+vec2(e.x,0.))-p,b=p-P(u-vec2(e.x,0.)),g=P(u+vec2(0.,e.y))-p,d=p-P(u-vec2(0.,e.y)),n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(g.z)<abs(d.z)?g:d));float m=smoothstep(.9,.985,dot(n,up));if(m<.01)return;
  vec2 W=(iv*vec4(p,1.)).xz;float pud=smoothstep(.46,.68,gn(W*.17+31.)*.75+gn(W*1.7)*.12+.06),rg=mix(.055,.008,pud);vec3 jn=vec3(gn(W*7.+tm)-.5,0.,gn(W*7.+19.-tm)-.5),N=normalize(up+(transpose(mat3(iv))*jn)*rg*2.+vec3(gh(gl_FragCoord.xy)-.5,gh(gl_FragCoord.yx+7.)-.5,0.)*rg*.9),V=normalize(p),R=reflect(V,N);float f=.05+.95*pow(1.-max(0.,-dot(V,N)),4.),l=.35*(.7+.6*gh(gl_FragCoord.xy+3.));vec3 h=vec3(0.);
  for(int i=0;i<26;i++){vec3 q=p+R*l;if(q.z>-.2)break;vec2 s=q.xy/(-q.z)/pr*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)break;vec4 k=texture2D(t,s);float z=abs(k.a),o=-q.z-z;if(o>.05&&o<.6+l*.3){vec2 ed=smoothstep(vec2(0.),vec2(.1),s)*smoothstep(vec2(0.),vec2(.1),1.-s);h=min(k.rgb,vec3(5.))*ed.x*ed.y;break;}l*=1.24;}
  gl_FragColor=vec4(c.rgb*(1.-f*.5*m*wet)+h*m*wet*clamp(f*1.5+.1,0.,.9)*mix(.5,1.,pud),c.a);}`,{pr:{value:new T.Vector2()},iv:{value:new T.Matrix4()},up:{value:new T.Vector3()},wet:{value:0},tm:{value:0}});
  // 강물 반사 (SSR): 물 위의 점에서 물결에 꺾인 반사선을 따라가 다리와 건물, 불빛을 비춘다
  const wR=new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}),ws=mk(`uniform sampler2D nt,dt;uniform vec4 sz;uniform vec3 ca;uniform vec2 pr;uniform mat4 iv,vm;uniform vec3 a0,b0;uniform float tm,px;uniform sampler2D pt;uniform mat4 pm;uniform float pk;${GN2}
  float dl;${WVN((p,f)=>`textureLod(nt,${p},max(0.,log2(dl*${f}*512.))).xy`)}
  vec3 P(vec2 q){float w=abs(texture2D(t,q).a);return vec3((q*2.-1.)*pr*w,-w);}
  // 물결 빛무늬: 강물에 되비친 햇빛이 다리 밑면과 물가 벽, 배에 일렁인다
  vec3 caus(vec3 p,vec3 W,float w){vec2 e=vec2(1.)/vec2(textureSize(t,0));vec3 a=P(u+vec2(e.x,0.))-p,b=p-P(u-vec2(e.x,0.)),g=P(u+vec2(0.,e.y))-p,d=p-P(u-vec2(0.,e.y)),n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(g.z)<abs(d.z)?g:d));n=(iv*vec4(n,0.)).xyz;float h=W.y+2.6,k=1.-smoothstep(-.1,.55,n.y);if(k<.01)return vec3(0.);vec2 m=W.xz+n.xz*3.5;float riv=smoothstep(40.,75.,texture2D(dt,(m+sz.xy+4.)/sz.zw).r*255.);if(riv<.01)return vec3(0.);
   vec2 q=W.xz*.05+vec2(W.y*.035,W.y*.06);q+=(textureLod(nt,q*.35+tm*.006,2.).xy-.5)*.25;float x=textureLod(nt,q+tm*vec2(.011,.007),1.).b,y=textureLod(nt,q*1.27-tm*vec2(.009,-.012)+.4,1.).b,v=pow(clamp(1.-abs(x-y)*3.4,0.,1.),3.);return ca*(v*.8+.06)*k*riv*exp(-h*.075)*(1.-smoothstep(120.,330.,w));}
  void main(){vec4 c=texture2D(t,u);gl_FragColor=c;float w=abs(c.a);if(w>1100.)return;vec3 p=P(u),C=(iv*vec4(0.,0.,0.,1.)).xyz,W=(iv*vec4(p,1.)).xyz;float ch=C.y+2.6;if(w<330.&&W.y>-2.45&&W.y<16.&&ca.r>.01){vec3 k=caus(p,W,w);gl_FragColor.rgb+=k*(c.rgb/(dot(c.rgb,vec3(.333))+.1)*.7+.12);}vec3 V=normalize(W-C);if(ch<.1||V.y>-.0005||abs(W.y+2.6)>.05+.012*ch)return;float D=-ch/V.y;W=C+V*D;w=D*w/length(p);p=(vm*vec4(W,1.)).xyz;dl=w*px/max(.18,sqrt(-V.y));vec2 n=wv(W.xz,tm)*mix(1.,.38,smoothstep(20.,300.,w));vec3 N=normalize(vec3(n.x,1.,n.y));vec3 R=reflect(V,N);R.y=max(R.y,.012);float j=gh(gl_FragCoord.xy+fract(tm)*61.);R=normalize(R+vec3(0.,(j-.5)*.016*smoothstep(20.,260.,w),0.));
  float F=.03+.97*pow(1.-clamp(-dot(V,N),0.,1.),5.);F*=mix(1.,.72,smoothstep(40.,400.,w));vec3 r=(vm*vec4(R,0.)).xyz,h=vec3(0.);float l=(.35+w*.012)*(.8+.5*j),lp=0.,hit=0.;
  if(pk>.5){vec4 g=pm*vec4(W.x,-2.6,W.z,1.);vec2 s=g.xy/g.w*.5+.5;float k=mix(.9,.22,smoothstep(5.,260.,w));s+=vec2(n.x*.35,n.y*.75)*k*.55;s=clamp(s,.002,.998);float v=.003+.012*smoothstep(10.,200.,w);for(int m=-3;m<=3;m++)h+=min(texture2D(pt,clamp(s+vec2(0.,v*(float(m)+j-.5)*.5),.001,.999)).rgb,vec3(4.));h/=7.;hit=g.w>0.?1.:0.;}
  else for(int i=0;i<44;i++){vec3 q=p+r*l;if(q.z>-.2)break;vec2 s=q.xy/(-q.z)/pr*.5+.5;if(s.x<0.||s.x>1.||s.y>1.||s.y<0.)break;float z=abs(texture2D(t,s).a),o=-q.z-z;if(o>.04+.0012*z&&o<1.2+l*.2){float A=lp,Z=l;for(int k=0;k<5;k++){float m=(A+Z)*.5;vec3 e=p+r*m;vec2 g=e.xy/(-e.z)/pr*.5+.5;if(-e.z-abs(texture2D(t,g).a)>.0)Z=m;else A=m;}vec3 e=p+r*Z;s=e.xy/(-e.z)/pr*.5+.5;{float k=.004+.011*smoothstep(0.,120.,l);for(int m=-3;m<=3;m++){vec4 g=texture2D(t,clamp(s+vec2(.0012*float(m)*(j-.5),k*(float(m)+j-.5)*.6),0.,1.));h+=abs(g.a)<2000.?min(g.rgb,vec3(4.)):mix(b0,a0,.25);}h/=7.;}hit=smoothstep(0.,.07,s.x)*smoothstep(0.,.07,1.-s.x)*smoothstep(0.,.12,1.-s.y);break;}lp=l;l*=1.16;}
  vec3 S=mix(b0,a0,pow(smoothstep(0.,.6,R.y),.7))*.92;gl_FragColor=vec4(max(c.rgb+(h*.94-S)*F*hit,0.),c.a);}`,{nt:{value:wavT},dt:{value:null},sz:{value:new T.Vector4(1,1,1,1)},ca:{value:new T.Vector3()},pr:{value:new T.Vector2()},iv:{value:new T.Matrix4()},vm:{value:new T.Matrix4()},pt:{value:null},pm:{value:new T.Matrix4()},pk:{value:0},a0:skyU.a,b0:skyU.b,tm:{value:0},px:{value:0}});
  // 구석 음영 (SSAO): 깊이로 주변이 얼마나 막혔는지 본다
  const ao=mk(`uniform vec2 pr,px;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}vec3 P(vec2 q){float w=abs(texture2D(t,q).a);return vec3((q*2.-1.)*pr*w,-w);}
  void main(){vec3 p=P(u);float w=-p.z;if(w>260.){gl_FragColor=vec4(1.,w,0.,1.);return;}vec3 a=P(u+vec2(px.x,0.))-p,b=p-P(u-vec2(px.x,0.)),c=P(u+vec2(0.,px.y))-p,d=p-P(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
  float o=0.,r=h(gl_FragCoord.xy)*6.2832,R=min(.5,.62/w/pr.y);for(int i=0;i<18;i++){float k=(float(i)+.5)/18.,g=r+float(i)*2.4;vec2 q=u+vec2(cos(g)*pr.y/pr.x,sin(g))*R*k;vec3 e=P(q)-p;float l=length(e);o+=max(0.,dot(n,e)/max(l,.001)-.12-.004*w)*smoothstep(1.7,.25,l);}gl_FragColor=vec4(pow(clamp(1.-o/18.*2.5,0.,1.),1.35),w,0.,1.);}`,{pr:{value:new T.Vector2()},px:{value:new T.Vector2()}}),
   ab=mk(`uniform vec2 p;void main(){vec2 c=texture2D(t,u).rg;float s=c.r,k=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 d=texture2D(t,u+p*float(i)).rg;float g=max(0.,1.-abs(d.g-c.g)/(c.g*.05+.05));s+=d.r*g;k+=g;}gl_FragColor=vec4(s/k,c.g,0.,1.);}`,{p:{value:new T.Vector2()}}),aoR=[0,1].map(()=>new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}));
  // 전역조명 (SSGI): 둘레 3~4m 안의 밝은 면이 내는 빛을 모아 되튄 빛으로 더한다. 붉은 벽 옆은 붉게, 햇빛 든 바닥 위는 환하게
  const gi=mk(`uniform vec2 pr,px;uniform float tm;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}vec3 P(vec2 q){float w=abs(texture2D(t,q).a);return vec3((q*2.-1.)*pr*w,-w);}
  void main(){vec3 p=P(u);float w=-p.z;if(w>170.){gl_FragColor=vec4(0.,0.,0.,w);return;}vec3 a=P(u+vec2(px.x,0.))-p,b=p-P(u-vec2(px.x,0.)),c=P(u+vec2(0.,px.y))-p,d=p-P(u-vec2(0.,px.y)),n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d)),s=vec3(0.);
  float r=h(gl_FragCoord.xy)*6.2832,R=min(.42,2.1/w/pr.y),j=h(gl_FragCoord.yx+3.);for(int i=0;i<20;i++){float k=(float(i)+j)/20.,g=r+float(i)*2.4;vec2 q=u+vec2(cos(g)*pr.y/pr.x,sin(g))*R*k;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)continue;vec4 v=texture2D(t,q);float z=abs(v.a);if(z>1000.)continue;vec3 e=vec3((q*2.-1.)*pr*z,-z)-p;float l=length(e);e/=max(l,.001);s+=min(ok(v.rgb),vec3(2.5))*max(0.,dot(n,e)-.06)*k/(.35+l*l*.16)*smoothstep(7.,3.,l);}
  gl_FragColor=vec4(ok(s/20.)*7.*smoothstep(170.,90.,w),w);}`,{pr:{value:new T.Vector2()},px:{value:new T.Vector2()},tm:{value:0}}),
   gb=mk(`uniform vec2 p;void main(){vec4 c=texture2D(t,u);vec3 s=c.rgb;float k=1.;for(int i=-4;i<=4;i++){if(i==0)continue;vec4 d=texture2D(t,u+p*float(i));float g=max(0.,1.-abs(d.a-c.a)/(c.a*.06+.08))*exp(-float(i*i)*.07);s+=d.rgb*g;k+=g;}gl_FragColor=vec4(s/k,c.a);}`,{p:{value:new T.Vector2()}}),giR=[0,1].map(()=>new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}));
  const gray=mk(`uniform vec2 sp;uniform float as;float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(sp-u)/22.*.85;vec2 p=u+d*h(gl_FragCoord.xy);float s=0.,w=1.;for(int i=0;i<22;i++){s+=step(1500.,abs(texture2D(t,clamp(p,0.,1.)).a))*w;w*=.95;p+=d;}vec2 q=(u-sp)*vec2(as,1.);gl_FragColor=vec4(s/14.*exp(-dot(q,q)*2.2),0.,0.,1.);}`,{sp:{value:new T.Vector2()},as:{value:1}}),gR=new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}),sd3=new T.Vector3();
  // 볼류메트릭 라이트: 눈에서 물체까지 나아가며 그림자맵으로 햇빛이 드는 자리만 더한다. 건물과 나무 사이로 빛줄기가 선다
  const vl=mk(`uniform sampler2D sm;uniform mat4 iv,sx;uniform vec2 pr;uniform vec3 sd;uniform float gy,dn;
  float up(vec4 v){return dot(v,vec4(1./16777216.,1./65536.,1./256.,1.)*(255./256.));}
  void main(){float w=min(abs(texture2D(t,u).a),95.);vec3 d=vec3((u*2.-1.)*pr,-1.),C=(iv*vec4(0.,0.,0.,1.)).xyz,D=(iv*vec4(d,0.)).xyz;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),s=0.,st=w*length(d)/22.;
   for(int i=0;i<22;i++){vec3 p=C+D*w*(float(i)+j)/22.;vec4 q=sx*vec4(p,1.);vec3 e=q.xyz/q.w;float v=(e.x<0.||e.x>1.||e.y<0.||e.y>1.||e.z>1.)?.6:step(e.z-.0008,up(texture2D(sm,e.xy)));s+=v*exp(-max(0.,p.y-gy)*.03);}
   float c=dot(normalize(D),sd),g=.66,h=(1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.3+.12;gl_FragColor=vec4(vec3(s*st*dn*h),abs(texture2D(t,u).a));}`,{sm:{value:null},iv:{value:new T.Matrix4()},sx:{value:new T.Matrix4()},pr:{value:new T.Vector2()},sd:{value:new T.Vector3()},gy:{value:0},dn:{value:.004}}),vlR=[0,1].map(()=>new T.WebGLRenderTarget(4,4,{...O,depthBuffer:false}));
  // 평면 반사: 강물 아래에 뒤집힌 카메라를 두고 장면을 한 번 더 그린다. 화면 밖의 건물과 다리 밑면까지 비친다
  const pR=new T.WebGLRenderTarget(4,4,{...O,generateMipmaps:false}),pc=new T.PerspectiveCamera(),pl={n:0,on:0,f:new T.Vector3(),p:new T.Plane(),c:new T.Vector4(),q:new T.Vector4()};
  function planar(){const Y=-2.6,h=cam.position.y-Y;cam.getWorldDirection(pl.f);const top=pl.f.y-Math.sin(cam.fov*PI/360)*1.2;pl.on=gfx.q>2&&nearW&&!post.noPl&&h>.3&&h<160&&top<0;if(!pl.on)return;if(pl.n++%2&&pR.width>4&&pl.f.distanceTo(pl.g||pl.f)<.02)return;pl.g=(pl.g||new T.Vector3()).copy(pl.f);
   pc.fov=cam.fov;pc.near=cam.near;pc.far=900;pc.aspect=cam.aspect;pc.updateProjectionMatrix();pc.position.set(cam.position.x,2*Y-cam.position.y,cam.position.z);pc.up.set(0,1,0).transformDirection(cam.matrixWorld);pc.up.x*=-1;pc.up.z*=-1;pc.lookAt(cam.position.x+pl.f.x,2*Y-cam.position.y-pl.f.y,cam.position.z+pl.f.z);pc.updateMatrixWorld(true);pc.matrixWorldInverse.copy(pc.matrixWorld).invert();
   // 물 밑은 잘라 낸다
   pl.p.set(new T.Vector3(0,1,0),-Y+.05).applyMatrix4(pc.matrixWorldInverse);const c=pl.c.set(pl.p.normal.x,pl.p.normal.y,pl.p.normal.z,pl.p.constant),e=pc.projectionMatrix.elements,q=pl.q;q.set((Math.sign(c.x)+e[8])/e[0],(Math.sign(c.y)+e[9])/e[5],-1,(1+e[10])/e[14]);c.multiplyScalar(2/c.dot(q));e[2]=c.x;e[6]=c.y;e[10]=c.z+1;e[14]=c.w;
   const a=ren.shadowMap.autoUpdate,s=sky.position.y;ren.shadowMap.autoUpdate=false;water.visible=false;const rv=rainM.visible,sv=snowM.visible;rainM.visible=snowM.visible=false;sky.position.y=pc.position.y;{const k=min(.5,1024/rW);use(pR,max(1,floor(rW*k)),max(1,floor(rH*k)))}ren.setRenderTarget(pR);ren.clear();ren.render(scene,pc);sky.position.y=s;water.visible=true;rainM.visible=rv;snowM.visible=sv;ren.shadowMap.autoUpdate=a;ws.uniforms.pm.value.multiplyMatrices(pc.projectionMatrix,pc.matrixWorldInverse)}
  // 늘 쓰지 않는 화면(비, 강, 모션 블러, 평면 반사)은 쓸 때 만들고 5초 안 쓰면 버린다
  let rW=4,rH=4;const LZ=[bk,wt,wR,pR].map(r=>({r,t:0})),use=(r,w=rW,h=rH)=>{const o=LZ.find(o=>o.r==r);o.t=performance.now();if(r.width!=w||r.height!=h)r.setSize(w,h)},rest=()=>{const n=performance.now();for(const o of LZ)if(o.r.width>4&&n-o.t>5000)o.r.setSize(4,4)};
  const go=(m,s,o)=>{q.material=m;m.uniforms.t.value=s.texture;ren.setRenderTarget(o);ren.render(sc,cam2)};
  return{main,size(w,h){main.setSize(w,h);rW=w;rH=h;gR.setSize(max(1,w>>2),max(1,h>>2));vlR.forEach(r=>r.setSize(max(1,w>>1),max(1,h>>1)));aoR.concat(giR).forEach(r=>r.setSize(max(1,w>>1),max(1,h>>1)));b.forEach((r,i)=>r.setSize(max(1,w>>(i<2?2:4)),max(1,h>>(i<2?2:4))))},
    draw(dt=.016){rest();planar();if(pl.on)LZ[3].t=performance.now();ren.setRenderTarget(main);ren.render(scene,cam);const ty=Math.tan(cam.fov*PI/360);fin.uniforms.ak.value=gfx.q>1?1:0;{const U=fin.uniforms,g=grade;g.k+=((opt.cin?document.body.classList.contains('film')?1:.45:0)-g.k)*.08;U.cg.value=g.k;U.sat.value=g.sat;U.tm.value=clockT%7;U.fd.value=g.fd;U.df.value=g.df;U.dp.value=main.texture}fin.uniforms.px.value.set(1/main.width,1/main.height);if(gfx.q>1){ao.uniforms.pr.value.set(ty*cam.aspect,ty);ao.uniforms.px.value.set(1/main.width,1/main.height);go(ao,main,aoR[0]);ab.uniforms.p.value.set(2/main.width,0);go(ab,aoR[0],aoR[1]);ab.uniforms.p.value.set(0,2/main.height);go(ab,aoR[1],aoR[0]);fin.uniforms.ao.value=aoR[0].texture;gi.uniforms.pr.value.copy(ao.uniforms.pr.value);gi.uniforms.px.value.copy(ao.uniforms.px.value);go(gi,main,giR[0]);for(const k of[1.5,3.5]){gb.uniforms.p.value.set(k*2/main.width,0);go(gb,giR[0],giR[1]);gb.uniforms.p.value.set(0,k*2/main.height);go(gb,giR[1],giR[0])}fin.uniforms.gi.value=giR[0].texture}{const U=fin.uniforms;U.td.value=clockT%900;U.rd.value=lensW;U.gk.value=gfx.q>1&&!post.noGi?1:0}let src=main;if(gfx.q>0&&nearW){const q=ws.uniforms;q.pr.value.set(ty*cam.aspect,ty);q.iv.value.copy(cam.matrixWorld);q.vm.value.copy(cam.matrixWorldInverse);q.tm.value=clockT;q.px.value=2*ty/main.height;q.dt.value=waterU.dt.value;q.sz.value.copy(waterU.sz.value);q.ca.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(sun.position.y>sun.target.position.y?.62*(1-night)*(1-gloom):0);q.pk.value=pl.on?1:0;q.pt.value=pR.texture;use(wR);go(ws,main,wR);src=wR}if(rainT>.05&&!aloft()){const q=sr0.uniforms;q.pr.value.set(ty*cam.aspect,ty);q.iv.value.copy(cam.matrixWorld);q.up.value.set(0,1,0).transformDirection(cam.matrixWorldInverse);q.wet.value=rainT;q.tm.value=clockT*2;use(wt);go(sr0,src,wt);src=wt}const mv=lp.distanceTo(cam.position);
      if(gfx.mb&&mv<9){const y=Math.tan(cam.fov*PI/360);mb.uniforms.iv.value.copy(cam.matrixWorld);mb.uniforms.pr.value.set(y*cam.aspect,y);mb.uniforms.k.value=clamp(.62*.0167/dt,.15,1);use(bk);go(mb,src,bk);src=bk}pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);lp.copy(cam.position);
      br.uniforms.p.value.set(1/main.width,1/main.height);go(br,src,b[0]);
      const P2=(i,x,y)=>bl.uniforms.p.value.set(x/b[i].width,y/b[i].height);for(let k=0;k<2;k++){P2(0,1+k,0);go(bl,b[0],b[1]);P2(0,0,1+k);go(bl,b[1],b[0])}
      P2(2,1,0);go(bl,b[0],b[3]);P2(2,0,1);go(bl,b[3],b[2]);P2(2,2,0);go(bl,b[2],b[3]);P2(2,0,2);go(bl,b[3],b[2]);
      {const g=fin.uniforms.gc.value;g.set(0,0,0);sd3.copy(sun.position).sub(sun.target.position).normalize();const up=sd3.y;sd3.multiplyScalar(900).add(cam.position).project(cam);if(gfx.q>1&&sd3.z<1&&abs(sd3.x)<1.5&&abs(sd3.y)<1.6&&night<.6){gray.uniforms.sp.value.set(sd3.x*.5+.5,sd3.y*.5+.5);gray.uniforms.as.value=cam.aspect;go(gray,main,gR);const k=.34*(1-gloom*.8)*(1-night)*clamp(1.5-max(abs(sd3.x),abs(sd3.y)),0,1)*(1.25-up*.5);g.set(sun.color.r*k,sun.color.g*k,sun.color.b*k)}fin.uniforms.gr.value=gR.texture}{const U=fin.uniforms,S=sun.shadow,k=gfx.q>1&&S.map&&sun.castShadow&&!SW.on&&!indoor()&&!post.noVl?(1-night)*(1-gloom*.75):0;U.vc.value.set(0,0,0);if(k>.02){const q=vl.uniforms;q.sm.value=S.map.texture;q.sx.value.copy(S.matrix);q.iv.value.copy(cam.matrixWorld);q.pr.value.set(ty*cam.aspect,ty);q.sd.value.copy(sun.position).sub(sun.target.position).normalize();q.gy.value=P.gy;q.dn.value=lerp(.0058,.0021,clamp((q.sd.value.y-.3)*2,0,1));go(vl,main,vlR[0]);gb.uniforms.p.value.set(3/main.width,0);go(gb,vlR[0],vlR[1]);gb.uniforms.p.value.set(0,3/main.height);go(gb,vlR[1],vlR[0]);U.vc.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(k*min(1.6,sun.intensity))}U.vl.value=vlR[0].texture;U.lf.value.copy(TONE.lf);U.gn.value.copy(TONE.gn)}fin.uniforms.b1.value=b[0].texture;fin.uniforms.b2.value=b[2].texture;go(fin,src,null)}}})();
const size=()=>{ren.setPixelRatio(dpr);ren.setSize(innerWidth,innerHeight,false);if(post)post.size(floor(innerWidth*dpr),floor(innerHeight*dpr));cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',size);size();

const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
// 한 번만 올리면 되는 그림: GPU로 올라가면 캔버스를 비운다
const once=t=>{t.onUpdate=()=>{t.onUpdate=null;t.image.width=t.image.height=0};return t};
const tex=(c,rep,lin)=>{const t=new T.CanvasTexture(c);if(!lin)t.encoding=T.sRGBEncoding;t.anisotropy=HQ?8:2;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
// 밝기를 높이로 보고 노멀 맵을 만든다
function nrm(c,k){const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data,H=(x,y)=>s[((x+w)%w+((y+h)%h)*w)*4]/255;return tex(cv(w,h,g=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=(H(x-1,y)-H(x+1,y))*k*3,b=(H(x,y+1)-H(x,y-1))*k*3*-1,l=1/sqrt(a*a+b*b+1),i=(x+y*w)*4;d.data[i]=(a*l*.5+.5)*255;d.data[i+1]=(-b*l*.5+.5)*255;d.data[i+2]=(l*.5+.5)*255;d.data[i+3]=255}g.putImageData(d,0,0)}),1,1)}
// 표준 재질 (휴대폰은 가벼운 재질)
const M=o=>{if(HQ)return new T.MeshStandardMaterial({roughness:.88,metalness:0,envMapIntensity:.75,...o});const{roughness,metalness,envMapIntensity,bumpMap,bumpScale,normalMap,normalScale,roughnessMap,metalnessMap,...q}=o;return new T.MeshLambertMaterial(q)};
const LIT=['#ffd890','#ffc46b','#fff2cf','#bfe0ff','#ffe3a8'];
function facade(kind){
  const S=512,X2=1,n=kind[0]=='g'?8:4,cw=S/n,win=[],lit=[];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x*cw,Y=y*cw,p=kind=='glass'?y%2?[X+1.5,Y,cw-3,cw-25]:[X+1.5,Y+4,cw-3,cw-4]:kind=='glassB'?y%2?[X+2,Y,cw-4,cw-7]:[X+2,Y+3,cw-4,cw-3]:kind=='apt'?[X+6,Y+22,cw-12,cw-52]:kind=='conc'?[X+3,Y+34,cw-6,cw-66]:[X+24,Y+30,cw-48,cw-62];win.push(p);if(sr()<(n==8?.42:.48))lit.push([p,rp(LIT)])}
  const map=cv(S*X2,S*X2,g=>{g.scale(X2,X2);g.fillStyle=n==8?'#8f9ba3':'#fff';g.fillRect(0,0,S,S);if(kind=='glass')for(let y=1;y<n;y+=2){g.fillStyle='#5d6b75';g.fillRect(0,y*cw+cw-24,S,21)}
    if(kind=='brick'){for(let y=0;y<S;y+=11)for(let x=-14;x<S;x+=28){const v=sr()*46|0;g.fillStyle=`rgba(${v},${v*.7|0},${v*.5|0},.22)`;g.fillRect(x+(y/11%2)*14,y,27,10)}g.fillStyle='#0000002a';for(let y=10;y<S;y+=11)g.fillRect(0,y,S,1.5)}
    if(kind=='tile'){g.fillStyle='#00000014';for(let k=0;k<S;k+=16){g.fillRect(k,0,1,S);g.fillRect(0,k,S,1)}}
    for(let k=0;k<n;k++){const r=g.createLinearGradient(0,k*cw,0,k*cw+cw);r.addColorStop(0,'#0000');r.addColorStop(1,kind[0]=='g'?'#0002':'#00000026');g.fillStyle=r;g.fillRect(0,k*cw,S,cw);if(kind=='apt'){g.fillStyle='#0000002e';g.fillRect(0,k*cw+cw-14,S,3);g.fillStyle='#ffffff';g.fillRect(0,k*cw+cw-11,S,11)}if(kind=='conc'){g.fillStyle='#00000022';g.fillRect(0,k*cw+cw-6,S,3)}}
    for(let k=0;k<40;k++){g.fillStyle='#4a3a2010';g.fillRect(sr()*S,sr()*S,rr(2,7),rr(40,160))}
    for(const w of win){const[X,Y,a,b]=w;const r=g.createLinearGradient(X,Y,X+a*.4,Y+b);if(n==8){r.addColorStop(0,'#c4d9e4');r.addColorStop(1,'#8fadbf')}else{r.addColorStop(0,'#5d7283');r.addColorStop(1,'#26323d')}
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
// 동네 가게 간판: 이름|작은 글씨|바탕|글씨|종류|그림|글꼴|포인트 색
// 종류: p 플렉스(뒤에서 빛나는 판), c 입체 글자, w 나무판, n 네온, m 흰 판에 색 띠(병원, 약국, 학원)
const SHP=`닭치고배달|치킨 · 호프|#d9261c|#fff|p|닭|do|#ffd21f
커피한사발|COFFEE & DESSERT|#3b2a20|#f3e6cf|c|잔|do|#c98a4a
할매순대국|since 1978 · 24시|#f7c81e|#a3160f|p|그릇|bh|#a3160f
왕대박 노래방|최신 반주기 · 지하 1층|#1a1030|#ff5ad0|n|음표|gu|#5ae0ff
렉걸려 PC방|RTX 전 좌석 · 24시|#10141c|#6af0ff|n|모니터|gu|#ff4a6a
가람약국|처방 조제 · 건강 상담|#fff|#138a4a|m|십자|bh|#138a4a
형제철물|열쇠 · 수도 · 전기|#1b4fa8|#fff|p|공구|bh|#ffd21f
산골막국수|직접 뽑은 메밀|#5a3b22|#f6ead2|w|그릇|na|#d9b06a
수학의 정상|초 · 중 · 고 입시 전문|#fff|#1d3f9a|m|책|bh|#e0332a
한판당구|대대 · 중대 전 테이블|#0f5a3a|#fff|p|공|do|#ffd21f
눈물의 떡볶이|순대 · 튀김 · 어묵|#e8371f|#fff|p|그릇|ju|#ffe04a
버거워버거|HANDMADE BURGER|#1f1d1b|#ffb62e|c|빵|do|#ffb62e
참새포차|안주 일절 · 소주 한잔|#7a1f18|#ffe7b0|w|잔|na|#ffd21f
번개세탁소|운동화 · 이불 · 수선|#1677c8|#fff|p|옷|ju|#fff36a
천원도 없소|생활용품 백화점|#e01f2d|#fff|p|별|bh|#fff
미소치과의원|임플란트 · 교정 · 야간진료|#fff|#1f8fc0|m|이|do|#1f8fc0
새벽감자탕|뼈해장국 · 24시간|#a81a14|#ffe34d|p|그릇|bh|#fff
호랑이 태권도|유치부 · 초등부 모집|#f6f4ee|#16181c|m|별|bh|#d8262a
우주전당포|금 · 명품 · 시계 대출|#111317|#ffd24a|c|별|bh|#ffd24a
복권명당|1등 7번 배출점|#0f6ab4|#fff|p|별|bh|#ffe04a
불가마 찜질방|사우나 · 수면실|#b9281c|#fff|p|불|bh|#ffc23a
별채고시원|월 35만원부터|#f3efe4|#2b5a3a|m|집|do|#2b5a3a
영끌부동산|매매 · 전세 · 월세|#17803f|#fff|p|집|bh|#ffe04a
또왔네 편의점|24 HOURS|#f2f4f2|#0f7a4a|m|봉투|do|#f0672a
분칠나라|화장품 할인 매장|#ef8fb4|#fff|c|꽃|ju|#fff
북극냉면|물냉면 · 비빔냉면|#e8f1f5|#1b4a86|m|그릇|bh|#c9302a
김밥지옥|24시 분식|#f2751d|#fff|p|김밥|ju|#1f6a34
소라횟집|활어 · 모둠회 · 매운탕|#0d3f7a|#fff|p|물고기|bh|#ffe04a
연탄구이|생고기 · 껍데기|#1d1a18|#ff6a2e|c|불|na|#ff6a2e
오락실|GAME ZONE|#1a1440|#ffe14a|n|별|gu|#ff5ad0
꽃마을|꽃다발 · 화환 전국 배달|#f4efe4|#c2417a|m|꽃|ju|#4f9a4a
막내곱창|소곱창 · 막창|#2a1a14|#ffd9a0|w|불|na|#e8502a
튼튼 정형외과|도수치료 · 물리치료|#fff|#0e6e8c|m|십자|do|#0e6e8c
한빛안과|라식 · 백내장|#fff|#2450b0|m|눈|do|#2450b0
고운 피부과|3F · 레이저|#f7f1ee|#8a4a6a|c|꽃|my|#8a4a6a
영어의 신|중고등 내신 · 수능|#14285a|#fff|p|책|bh|#ffd21f
피아노 마을|음악학원|#fff7e2|#5a3a8a|m|음표|ju|#e07a2a
전주콩나물국밥|아침 식사 됩니다|#f4c21a|#3a2212|p|그릇|bh|#b0201a
황금마차 족발|보쌈 · 막국수 배달|#1e5a34|#ffe24a|p|불|bh|#fff
원조 닭한마리|칼국수 사리|#8a1a14|#fff|p|닭|na|#ffd21f
스시 하루|SUSHI & SAKE|#22201e|#e9dcc2|w|물고기|my|#c9302a
만리장성|중화요리 · 신속 배달|#b3141a|#ffd84a|p|그릇|my|#ffd84a
헤어 가위손|HAIR SALON|#f3f1ec|#1c1c1e|c|가위|gu|#d0437a
네일해|NAIL & LASH|#f6d4dc|#7a2f4a|c|꽃|ju|#fff
근육공장 휘트니스|1년 회원권 특가|#101214|#c8f03a|c|힘|gu|#c8f03a
24시 코인빨래방|SELF LAUNDRY|#19b0c8|#fff|p|옷|ju|#fff
아랫목 삼겹살|국내산 생삼겹|#c23a1a|#fff|p|불|do|#ffe04a
월세왕 공인중개사|상가 · 오피스텔|#1d57b8|#fff|p|집|bh|#ffe04a`.split('\n').map(l=>l.split('|')),SIGNS=SHP.map(s=>s[0]);
const FONT="'Black Han Sans','Noto Sans KR','Noto Sans CJK KR',sans-serif";
const FN={bh:FONT,do:`'Do Hyeon',${FONT}`,ju:`'Jua',${FONT}`,gu:`'Gugi',${FONT}`,na:`'East Sea Dokdo','Nanum Brush Script',${FONT}`,my:`'Song Myung','Nanum Myeongjo','Noto Serif KR',serif`},SFN="700 1px 'Noto Sans KR','Noto Sans CJK KR',sans-serif";
const SX=.5,hAtlas=cv(2048*SX,2048*SX,g=>g.scale(SX,SX)),vAtlas=cv(2048*SX,1024*SX,g=>g.scale(SX,SX));let hT,vT;
// 간판 그림: 가운데 (0,0), 반지름 40 안에 그린다
const ICO={닭:g=>{g.beginPath();g.ellipse(-2,8,26,21,0,0,7);g.arc(20,-14,13,0,7);g.fill();g.beginPath();g.moveTo(-22,2);g.lineTo(-42,-22);g.lineTo(-14,-10);g.fill();g.fillRect(-6,26,4,14);g.fillRect(6,26,4,14);g.beginPath();g.moveTo(32,-15);g.lineTo(42,-11);g.lineTo(32,-7);g.fill();for(let i=0;i<3;i++){g.beginPath();g.arc(13+i*7,-28,5,0,7);g.fill()}},잔:g=>{g.beginPath();g.moveTo(-26,-16);g.lineTo(20,-16);g.lineTo(14,30);g.lineTo(-20,30);g.fill();g.lineWidth=6;g.beginPath();g.arc(20,2,11,-1.5,1.5);g.stroke();for(let i=0;i<3;i++){g.lineWidth=4;g.beginPath();g.moveTo(-16+i*12,-22);g.quadraticCurveTo(-22+i*12,-30,-16+i*12,-38);g.stroke()}},그릇:g=>{g.beginPath();g.arc(0,2,34,0,PI);g.fill();g.fillRect(-14,34,28,6);g.fillRect(-38,-4,76,6);g.lineWidth=4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-14+i*14,-10);g.quadraticCurveTo(-22+i*14,-22,-14+i*14,-34);g.stroke()}},음표:g=>{g.beginPath();g.ellipse(-16,24,13,10,-.3,0,7);g.ellipse(20,16,13,10,-.3,0,7);g.fill();g.fillRect(-8,-30,6,54);g.fillRect(28,-38,6,54);g.beginPath();g.moveTo(-8,-30);g.lineTo(34,-38);g.lineTo(34,-24);g.lineTo(-8,-16);g.fill()},모니터:g=>{g.lineWidth=6;g.strokeRect(-36,-30,72,46);g.fillRect(-6,16,12,14);g.fillRect(-22,30,44,6);g.beginPath();g.moveTo(-8,-18);g.lineTo(14,-7);g.lineTo(-8,4);g.fill()},십자:g=>{g.fillRect(-12,-36,24,72);g.fillRect(-36,-12,72,24)},공구:g=>{g.rotate(.7);g.fillRect(-6,-20,12,58);g.fillRect(-24,-36,48,18)},책:g=>{g.beginPath();g.moveTo(0,-20);g.quadraticCurveTo(-20,-34,-40,-24);g.lineTo(-40,24);g.quadraticCurveTo(-20,14,-2,28);g.lineTo(-2,-18);g.moveTo(2,-18);g.quadraticCurveTo(20,-34,40,-24);g.lineTo(40,24);g.quadraticCurveTo(20,14,2,28);g.fill()},공:g=>{g.beginPath();g.arc(0,0,34,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,17,0,7);g.fill();g.fillStyle='#111';g.font='800 26px sans-serif';g.fillText('8',0,2)},빵:g=>{g.beginPath();g.arc(0,-4,36,PI,0);g.fill();g.fillRect(-38,2,76,9);g.beginPath();g.moveTo(-36,16);g.lineTo(36,16);g.lineTo(28,34);g.lineTo(-28,34);g.fill()},옷:g=>{g.beginPath();g.moveTo(-14,-32);g.lineTo(14,-32);g.lineTo(40,-16);g.lineTo(30,2);g.lineTo(20,-4);g.lineTo(20,34);g.lineTo(-20,34);g.lineTo(-20,-4);g.lineTo(-30,2);g.lineTo(-40,-16);g.fill()},별:g=>{g.beginPath();for(let k=0;k<10;k++){const a=k*PI/5-PI/2,r=k%2?16:40;g.lineTo(cos(a)*r,sin(a)*r)}g.fill()},이:g=>{g.beginPath();g.moveTo(-30,-22);g.quadraticCurveTo(-16,-40,0,-28);g.quadraticCurveTo(16,-40,30,-22);g.quadraticCurveTo(36,0,22,14);g.lineTo(16,38);g.quadraticCurveTo(8,38,6,16);g.quadraticCurveTo(0,6,-6,16);g.quadraticCurveTo(-8,38,-16,38);g.lineTo(-22,14);g.quadraticCurveTo(-36,0,-30,-22);g.fill()},불:g=>{g.beginPath();g.moveTo(2,-40);g.quadraticCurveTo(34,-10,28,14);g.quadraticCurveTo(22,40,0,38);g.quadraticCurveTo(-26,38,-28,12);g.quadraticCurveTo(-26,-6,-12,-14);g.quadraticCurveTo(-8,-2,-2,-4);g.quadraticCurveTo(8,-18,2,-40);g.fill()},집:g=>{g.beginPath();g.moveTo(0,-38);g.lineTo(42,-2);g.lineTo(30,-2);g.lineTo(30,34);g.lineTo(8,34);g.lineTo(8,10);g.lineTo(-8,10);g.lineTo(-8,34);g.lineTo(-30,34);g.lineTo(-30,-2);g.lineTo(-42,-2);g.fill()},봉투:g=>{g.fillRect(-28,-12,56,48);g.lineWidth=6;g.beginPath();g.arc(0,-12,16,PI,0);g.stroke()},꽃:g=>{for(let k=0;k<6;k++){g.beginPath();g.ellipse(cos(k*PI/3)*20,sin(k*PI/3)*20,15,11,k*PI/3,0,7);g.fill()}g.globalAlpha=.55;g.fillStyle='#fff';g.beginPath();g.arc(0,0,10,0,7);g.fill();g.globalAlpha=1},김밥:g=>{g.beginPath();g.arc(0,0,37,0,7);g.fill();g.fillStyle='#fbf6e8';g.beginPath();g.arc(0,0,29,0,7);g.fill();for(const[x,y,c]of[[-9,-6,'#f2b21a'],[9,-6,'#e2542a'],[0,9,'#3f8f3f']]){g.fillStyle=c;g.beginPath();g.arc(x,y,9,0,7);g.fill()}},물고기:g=>{g.beginPath();g.ellipse(-6,0,30,18,0,0,7);g.fill();g.beginPath();g.moveTo(18,0);g.lineTo(42,-18);g.lineTo(42,18);g.fill();g.fillStyle='#0006';g.beginPath();g.arc(-22,-4,4,0,7);g.fill()},눈:g=>{g.lineWidth=7;g.beginPath();g.moveTo(-40,0);g.quadraticCurveTo(0,-38,40,0);g.quadraticCurveTo(0,38,-40,0);g.stroke();g.beginPath();g.arc(0,0,13,0,7);g.fill()},가위:g=>{g.lineWidth=6;for(const s of[-1,1]){g.beginPath();g.arc(s*16,24,11,0,7);g.stroke();g.beginPath();g.moveTo(s*10,15);g.lineTo(-s*16,-36);g.stroke()}},힘:g=>{g.fillRect(-20,-5,40,10);for(const s of[-1,1]){g.fillRect(s*24-6,-26,12,52);g.fillRect(s*35-4,-17,8,34)}}};
const icon=(g,k,x,y,s,c)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=g.strokeStyle=c;g.lineCap=g.lineJoin='round';(ICO[k]||ICO.별)(g);g.restore()};
// 글자 한 줄을 종류에 맞게: 입체 글자는 옆면과 그림자, 네온은 번지는 빛
function sgText(g,t,x,y,mw,px,ty,fg,f,ac){g.font=`${px}px ${FN[f]||FONT}`;g.lineJoin='round';const T1=(c,dx,dy)=>{g.fillStyle=c;g.fillText(t,x+dx,y+dy,mw)};if(ty=='c'){g.save();g.shadowColor=ac;g.shadowBlur=22;T1(fg,0,0);g.restore();for(let k=6;k>0;k--)T1('#0000002e',k*.8,k);for(let k=3;k>0;k--)T1('#8d8a84',k*.7,k*.8);T1(fg,0,0)}else if(ty=='n'){g.save();g.shadowColor=fg;for(const b of[34,16,6]){g.shadowBlur=b;T1(fg,0,0)}g.restore();g.globalAlpha=.6;g.strokeStyle='#fff';g.lineWidth=2.2;g.strokeText(t,x,y,mw);g.globalAlpha=1}else if(ty=='w'){T1('#0008',3,4);T1(fg,0,0)}else{T1('#00000030',2.5,3.5);T1(fg,0,0)}}
function sgBack(g,w,h,ty,bg,ac,i,v){g.fillStyle=bg;g.fillRect(0,0,w,h);if(ty=='p'){const q=v?g.createLinearGradient(0,0,w,0):g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#00000026');q.addColorStop(.22,'#ffffff24');q.addColorStop(.5,'#ffffff10');q.addColorStop(.8,'#ffffff1c');q.addColorStop(1,'#00000030');g.fillStyle=q;g.fillRect(0,0,w,h);for(let k=1;k<(v?6:4);k++){g.fillStyle='#ffffff12';v?g.fillRect(0,h*k/6-14,w,28):g.fillRect(w*k/4-26,0,52,h)}}else if(ty=='w'){for(let k=0;k<(v?4:5);k++){const a=(v?w:h)/(v?4:5);g.fillStyle=k%2?'#0000001e':'#ffffff10';v?g.fillRect(k*a,0,a,h):g.fillRect(0,k*a,w,a);g.fillStyle='#00000055';v?g.fillRect(k*a,0,2,h):g.fillRect(0,k*a,w,2)}g.strokeStyle='#00000022';g.lineWidth=1.4;for(let k=0;k<26;k++){const y=(k*37.7+i*13)%(v?w:h);g.beginPath();if(v){g.moveTo(y,0);g.bezierCurveTo(y+7,h*.3,y-7,h*.6,y+3,h)}else{g.moveTo(0,y);g.bezierCurveTo(w*.3,y+7,w*.6,y-7,w,y+3)}g.stroke()}}else if(ty=='c'||ty=='n'){for(let k=0;k<(v?h:w);k+=v?64:128){g.fillStyle='#0000002c';v?g.fillRect(0,k,w,2):g.fillRect(k,0,2,h);g.fillStyle='#ffffff10';v?g.fillRect(0,k+2,w,2):g.fillRect(k+2,0,2,h)}if(ty=='n'){g.save();g.strokeStyle=ac;g.shadowColor=ac;g.shadowBlur=14;g.lineWidth=3.5;g.strokeRect(9,9,w-18,h-18);g.restore()}}else{g.fillStyle=ac;v?(g.fillRect(0,0,w,10),g.fillRect(0,h-26,w,26)):(g.fillRect(0,h-13,w,13),g.fillRect(0,0,w,5))}}
function paintSigns(ov){let g=hAtlas.getContext('2d');g.textBaseline='middle';const tel=i=>`02)${i*137%900+100}-${i*7919%9000+1000}`;
  SHP.forEach((S0,i)=>{const[,sb,bg,fg,ty,ic,f,ac]=S0,s=ov?ov[i%ov.length]:S0[0],H=2048/12,W=512;g.save();g.translate(i%4*W,floor(i/4)*H);g.beginPath();g.rect(0,0,W,H);g.clip();sgBack(g,W,H,ty,bg,ac,i);const L=i%5!=3,x0=L?118:26,cx=L?300:W/2,mw=L?360:460,tl=(ty=='p'||ty=='m')&&i%3!=1,n=[...s].length,px=min(tl?84:94,mw/n*1.12+8);
   if(L){if(ty=='p'&&i%2){g.fillStyle=ac;g.beginPath();g.arc(62,H*.47,47,0,7);g.fill();icon(g,ic,62,H*.47,.84,ac=='#fff'||ac=='#ffd21f'||ac=='#ffe04a'||ac=='#ffd84a'||ac=='#fff36a'||ac=='#ffc23a'||ac=='#ffe34d'?bg:'#fff')}else icon(g,ic,62,H*(ty=='p'&&i%4==2?.35:.47),ty=='p'&&i%4==2?1:1.12,ty=='p'||ty=='n'?ac:fg)}
   g.textAlign='center';sgText(g,s,cx,H*(ty=='m'?.4:.41),mw,ty=='c'&&f=='my'?px*.9:f=='na'?px*1.16:px,ty,fg,f,ac);g.font=SFN.replace('1px',(ty=='c'?21:24)+'px');const y=H*.81;if(ty=='p'&&i%4==2){g.fillStyle='#fff';g.fillRect(0,H*.7,W,H*.3);g.fillStyle='#c4161c';g.fillText(sb+'   ☎ '+tel(i),W/2,H*.85,480)}else{g.fillStyle=ty=='p'?(ac=='#fff'?fg:ac):fg;g.globalAlpha=.94;g.fillText(tl?sb+'   ☎ '+tel(i):sb,cx,y,mw);g.globalAlpha=1}g.restore()});
  // 세로로 튀어나온 간판
  g=vAtlas.getContext('2d');g.textAlign='center';g.textBaseline='middle';
  for(let i=0;i<32;i++){const S0=SHP[(i*3+1)%SHP.length],[,sb,bg,fg,ty,ic,f,ac]=S0,s=(ov?ov[(i*3+1)%ov.length]:S0[0]).replace(/ /g,''),W=128,H=512;g.save();g.translate(i%16*W,floor(i/16)*H);g.beginPath();g.rect(0,0,W,H);g.clip();sgBack(g,W,H,ty,bg,ac,i,1);g.fillStyle=ty=='m'?ac:'#ffffff';if(ty=='p'){g.beginPath();g.arc(64,62,45,0,7);g.fill();icon(g,ic,64,62,.8,bg)}else icon(g,ic,64,64,.98,ty=='n'?ac:fg);const c=[...s],k=min(92,360/c.length);c.forEach((ch,j)=>sgText(g,ch,64,304+(j-(c.length-1)/2)*k-4,112,min(92,k*1.02),ty,fg,f,ac));g.font=SFN.replace('1px','19px');g.fillStyle=ty=='m'?'#fff':fg;g.fillText(`${i%4+2}층`,64,497,110);g.restore()}
  if(hT)hT.needsUpdate=vT.needsUpdate=true;
}
paintSigns();hT=tex(hAtlas);vT=tex(vAtlas);
const hUV=i=>{const u=i%4/4,v=1-floor(i/4)/12,e=.0012;return[[u+e,v-1/12+e],[u+.25-e,v-1/12+e],[u+.25-e,v-e],[u+e,v-e]]},vUV=i=>{const u=i%16/16,v=1-floor(i/16)/2,e=.001;return[[u+e,v-.5+e],[u+1/16-e,v-.5+e],[u+1/16-e,v-e],[u+e,v-e]]};
// 가게 앞면 8종
const sfC=cv(1024,1024,g=>{for(let k=0;k<8;k++){const x=k%2*512,y=floor(k/2)*256,w=['#ffe9c0','#e8f4ff','#ffd9a0','#fff6e0','#ffcf9a','#f5fbff','#ffe2b8','#f2e2ff'][k];g.fillStyle=['#2b2622','#e9e6df','#4a2f1f','#22313a','#6b1f1a','#dfe3e4','#3a3f2a','#1c1c20'][k];g.fillRect(x,y,512,256);
  const r=g.createLinearGradient(0,y,0,y+256);r.addColorStop(0,w);r.addColorStop(1,'#8a6a48');for(const[a,b]of[[14,300],[330,166]]){g.fillStyle=r;g.fillRect(x+a,y+16,b,b==166?236:206)}
  if(k%2){for(let i=0;i<34;i++){g.fillStyle=`hsl(${sr()*360|0} ${30+sr()*30|0}% ${32+sr()*30|0}%)`;const c=i%17,q=i<17?130:198,h=rr(16,36);g.fillRect(x+20+c*17,y+q-h,13,h)}g.fillStyle='#3a2a1ecc';g.fillRect(x+14,y+130,300,5);g.fillRect(x+14,y+198,300,5)}
  else{g.fillStyle='#4a2f1ccc';for(let i=0;i<3;i++){g.fillRect(x+34+i*96,y+168,66,7);g.fillRect(x+63+i*96,y+172,7,50);g.fillRect(x+66+i*96,y+16,2,36);g.fillStyle='#fffbe8';g.beginPath();g.arc(x+67+i*96,y+60,11,0,7);g.fill();g.fillStyle='#4a2f1ccc'}for(let i=0;i<4;i++){g.fillStyle=['#c8402c','#f4efe2','#2f6b52','#e0a92a'][i];g.fillRect(x+30+i*70,y+88,42,52)}}
  g.fillStyle='#4a382acc';g.beginPath();g.arc(x+rr(60,250),y+96,15,0,7);g.fill();g.fillRect(x+366,y+30,3,200);g.fillStyle='#fff8';g.fillRect(x+480,y+120,5,50);
  g.fillStyle='#ffffff38';g.beginPath();g.moveTo(x+60,y+16);g.lineTo(x+130,y+16);g.lineTo(x+60,y+222);g.lineTo(x+14,y+222);g.lineTo(x+14,y+130);g.fill()}});
const sfT=tex(sfC),sUV=i=>{const u=i%2/2,v=1-floor(i/2)/4;return[[u,v-.25],[u+.5,v-.25],[u+.5,v],[u,v]]};
const speck=(S,base,n,f)=>cv(S,S,g=>{g.fillStyle=base;g.fillRect(0,0,S,S);for(let i=0;i<n;i++){const v=sr();g.fillStyle=v<.5?`rgba(0,0,0,${v*.22})`:`rgba(255,255,255,${(v-.5)*.2})`;const r=rr(1,3.4);g.fillRect(sr()*S,sr()*S,r,r)}f&&f(g,S)});
// 아스팔트 골재: 크고 작은 돌 알갱이와 그 사이의 검은 역청
const roadC=cv(HQ?1024:512,HQ?1024:512,g=>{const S=g.canvas.width;g.fillStyle='#4b4a49';g.fillRect(0,0,S,S);const dot=(n,a,b,lo,hi)=>{for(let i=0;i<n;i++){const v=rr(lo,hi)|0,w=sr()*10-5|0,x=sr()*S,y=sr()*S,q=rr(a,b);g.fillStyle=`rgb(${v+w},${v},${v-w})`;for(const ox of x<8?[0,S]:x>S-8?[0,-S]:[0])for(const oy of y<8?[0,S]:y>S-8?[0,-S]:[0]){g.beginPath();g.ellipse(x+ox,y+oy,q,q*rr(.6,1),sr()*3,0,7);g.fill()}}};dot(HQ?26000:7000,.8,2,38,70);dot(HQ?15000:4000,1.2,3.1,72,112);dot(HQ?4600:1200,1.5,3.2,96,124);dot(HQ?700:150,1.2,2.2,124,148);dot(HQ?9000:2000,.7,1.7,20,42)}),roadT=tex(roadC,1);
const walkC=cv(HQ?1024:512,HQ?1024:512,g=>{const X=g.canvas.width/512;g.scale(X,X);g.fillStyle='#6b665e';g.fillRect(0,0,512,512);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){const v=sr(),o=(y%2)*32,l=rr(168,222)|0,c=v<.16?[l*.86,l*.68,l*.6]:v<.4?[l*.8,l*.79,l*.77]:[l,l*.985,l*.95];g.fillStyle=`rgb(${c.map(q=>q|0)})`;g.fillRect(x*64+o+1.2,y*32+1.2,61.6,29.6);g.fillStyle='#ffffff2e';g.fillRect(x*64+o+1.2,y*32+1.2,61.6,1.6);g.fillStyle='#00000030';g.fillRect(x*64+o+1.2,y*32+29,61.6,1.8)}for(let i=0;i<26000;i++){const v=sr();g.fillStyle=v<.5?`rgba(0,0,0,${v*.34})`:`rgba(255,255,255,${(v-.5)*.3})`;const q=rr(.5,1.7);g.fillRect(sr()*512,sr()*512,q,q)}for(let i=0;i<26;i++){g.fillStyle=`rgba(40,34,28,${rr(.1,.3)})`;g.beginPath();g.arc(sr()*512,sr()*512,rr(1.5,4),0,7);g.fill()}}),walkT=tex(walkC,1);
const landC=speck(512,'#e6e6e6',34000,(g,S)=>{for(let i=0;i<70;i++){g.fillStyle=`rgba(${sr()<.5?'0,0,0':'255,255,255'},.05)`;g.beginPath();g.arc(sr()*S,sr()*S,rr(15,60),0,7);g.fill()}}),landT=tex(landC,1);
// 노면의 요철과, 비가 오면 물이 고이는 자리
const roadN=HQ?nrm(roadC,1.1):null,walkN=HQ?nrm(walkC,1.5):null,landN=HQ?nrm(landC,1.6):null,roadR=HQ?tex(cv(512,512,g=>{g.fillStyle='rgb(0,240,0)';g.fillRect(0,0,512,512);for(let i=0;i<16;i++){const x=rr(60,450),y=rr(60,450),R=rr(24,70);const q=g.createRadialGradient(x,y,R*.3,x,y,R);q.addColorStop(0,'rgba(0,120,0,.95)');q.addColorStop(1,'rgba(0,120,0,0)');g.fillStyle=q;g.fillRect(0,0,512,512)}for(let i=0;i<9000;i++){g.fillStyle=`rgba(0,${sr()<.5?190:255},0,.4)`;g.fillRect(sr()*512,sr()*512,2,2)}}),1,1):null,NS=k=>new T.Vector2(k,k);
// 넓게 까는 노면 손상 지도 (한 칸 26m): 빨강 어두움, 초록 매끈함, 파랑 높낮이
const wearC=HQ&&cv(1024,1024,g=>{const S=1024;g.fillStyle='rgb(0,0,128)';g.fillRect(0,0,S,S);
  for(let i=0;i<7;i++){const x=rr(40,760),y=rr(40,760),w=rr(70,200),h=rr(50,150);g.fillStyle=`rgba(${rr(45,105)|0},${rr(20,60)|0},${rr(118,150)|0},.9)`;g.fillRect(x,y,w,h);g.strokeStyle='rgba(190,150,96,.95)';g.lineWidth=3;g.strokeRect(x,y,w,h)}   // 땜질 자리
  const ln=(x,y,a,n,st,w,c,br)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();g.moveTo(x,y);for(let k=0;k<n;k++){a+=rr(-.55,.55);x+=cos(a)*st;y+=sin(a)*st;g.lineTo(x,y);if(br&&sr()<.12){g.stroke();ln(x,y,a+rr(.6,1.4)*(sr()<.5?-1:1),n*.4|0,st,w*.7,c,0);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y)}}g.stroke()};
  for(let i=0;i<15;i++)ln(sr()*S,sr()*S,sr()*6.28,rr(16,44)|0,9,rr(1.1,2.1),'rgba(235,0,40,.95)',1);                                     // 균열
  for(let i=0;i<8;i++)ln(sr()*S,sr()*S,sr()*6.28,rr(20,40)|0,15,rr(4,6.5),'rgba(200,215,150,.95)',0);                                    // 역청으로 메운 균열
  for(let i=0;i<30;i++){const x=sr()*S,y=sr()*S,q=rr(8,38),d=g.createRadialGradient(x,y,0,x,y,q);d.addColorStop(0,`rgba(${rr(80,170)|0},150,128,.75)`);d.addColorStop(1,'rgba(60,60,128,0)');g.fillStyle=d;g.fillRect(x-q,y-q,q*2,q*2)}});
const wearT=wearC&&tex(wearC,1,1),rU={v:0,get value(){return aloft()?0:this.v},set value(q){this.v=q}};
const GN_=`float gh(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float gn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}`;
function worldPatch(m,frag){m.onBeforeCompile=s=>{Object.assign(s.uniforms,{rainU:rU,wearT:{value:wearT}});s.vertexShader='varying vec3 vWp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader='varying vec3 vWp;uniform float rainU;uniform sampler2D wearT;\n'+GN_+'\n'+s.fragmentShader;for(const k in frag)s.fragmentShader=s.fragmentShader.replace('#include <'+k+'>',frag[k])};m.customProgramCacheKey=()=>JSON.stringify(frag);return m}
// 아스팔트: 골재를 두 크기로 섞고, 바퀴가 지나간 자리와 길가 먼지, 빗물 웅덩이를 더한다
const roadPatch=m=>worldPatch(m,{
 aomap_fragment:'reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.2));reflectedLight.indirectSpecular=min(reflectedLight.indirectSpecular,vec3(.45));',
 map_fragment:`vec2 wp=vWp.xz;float ds=length(vViewPosition),nr=1.-smoothstep(5.,34.,ds),n1=gn(wp*.05),n2=gn(wp*.23+9.),n3=gn(wp*1.7);
  vec3 a0=mapTexelToLinear(texture2D(map,vUv*2.)).rgb,a1=mapTexelToLinear(texture2D(map,mat2(.8,-.6,.6,.8)*vUv*1.31+.37)).rgb,a2=mapTexelToLinear(texture2D(map,vUv*7.3)).rgb;
  vec3 al=mix(a0,a1,smoothstep(.3,.7,n2));al=mix(vec3(.082),al,mix(.55,1.,nr))*mix(vec3(1.),clamp(a2/.075,.6,1.5),nr*.34);
  vec3 wr=texture2D(wearT,wp/26.+n1*.02).rgb;float gate=smoothstep(.36,.6,n1),crk=wr.r*mix(.35,1.,gate),slick=wr.g;
  float hw=vColor.b*20.,on=vColor.g,lat=(vColor.r*2.-1.)*hw,al2=abs(lat),lw=hw>7.4?(hw-.8)/floor((hw-.8)/3.3+.5):5.2,lx=mod(max(al2-.3,0.),lw)-lw*.5,trk=exp(-pow((abs(lx)-.78)/.3,2.))*on,oil=exp(-lx*lx/.09)*on*smoothstep(.35,.8,gn(wp*.6)+.25*n3),gut=smoothstep(hw-1.5,hw-.05,al2)*on;
  al*=mix(.74,1.12,n1)*mix(.86,1.1,n2)*(1.-.16*trk)*(1.-.34*oil);al=mix(al,vec3(.028,.027,.026),crk*.86);al=mix(al,vec3(.115,.1,.078)*(.55+.7*n3),gut*.55);
  float pud=smoothstep(.56,.72,gn(wp*.17+31.)*.72+n3*.08+gut*.4+trk*.07)*smoothstep(.12,.7,rainU),wet=rainU*.9;al*=mix(1.,.5,wet);al=mix(al,al*.45,pud);diffuseColor.rgb=al*1.02;`,
 color_fragment:'',
 roughnessmap_fragment:`float roughnessFactor=mix(.9,.74,slick)-.1*trk-.14*oil+.05*n3;roughnessFactor=mix(roughnessFactor,.3,wet*.8);roughnessFactor=mix(roughnessFactor,.1,pud);`,
 normal_fragment_maps:`vec3 mN=texture2D(normalMap,vUv*2.).xyz*2.-1.,mM=texture2D(normalMap,vUv*7.3).xyz*2.-1.;mN.xy=(mN.xy*(1.-.4*trk)+mM.xy*nr*.8);vec2 tx=vec2(1./1024.);float h0=texture2D(wearT,wp/26.+n1*.02).b,hx=texture2D(wearT,wp/26.+n1*.02+vec2(tx.x*1.5,0.)).b,hy=texture2D(wearT,wp/26.+n1*.02+vec2(0.,tx.y*1.5)).b;mN.xy+=vec2(h0-hx,h0-hy)*3.2*nr*(1.-.6*wet);mN.xy*=normalScale*(1.-pud)*(1.-.4*wet);if(pud>.2){float t=ds*0.;mN.xy+=vec2(gn(wp*9.+rainU*3.)-.5,gn(wp*9.+7.)-.5)*.02*pud;}normal=perturbNormal2Arb(-vViewPosition,normal,normalize(mN),faceDirection);`});
// 닳은 차선 도료
const paintWear=`float w0=gn(vWp.xz*2.1)*.55+gn(vWp.xz*9.)*.33+gn(vWp.xz*31.)*.22,wv=smoothstep(.6,.86,w0+.12*gn(vWp.xz*.13));`;
const markPatch=m=>worldPatch(m,{color_fragment:'#include <color_fragment>\n'+paintWear+'diffuseColor.rgb=mix(diffuseColor.rgb*(.62+.16*gn(vWp.xz*4.)),vec3(.075),wv*.85)*mix(1.,.72,rainU);',roughnessmap_fragment:'float roughnessFactor=mix(.62,.3,rainU);'});
const decPatch=m=>worldPatch(m,{map_fragment:'#include <map_fragment>\n'+paintWear+'diffuseColor.rgb*=.72;diffuseColor.a*=1.-wv*.85;'});
// 보도, 땅: 넓은 얼룩과 빗물
if(!HQ)roadT.repeat.set(2.6,2.6);
const grime=(m,k,b=1)=>worldPatch(m,{color_fragment:`#include <color_fragment>\n{vec2 w=vWp.xz;float a=gn(w*.09),b=gn(w*.55+4.),c=gn(w*3.3);diffuseColor.rgb*=${b.toFixed(2)}*mix(1.-${k},1.06,a*.55+b*.45)*(.93+.12*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.08,.065),smoothstep(.72,.95,b+.25*c)*.32);diffuseColor.rgb*=mix(1.,.58,rainU);}`,roughnessmap_fragment:'#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.24+.25*gn(vWp.xz*.8),rainU*.85);'});
const signM=m=>M({map:m,emissiveMap:m,emissive:0xffffff,emissiveIntensity:.15,roughness:.5});
const glowT=tex(cv(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.35,'#ffffff66');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,128,128)}));
const PO=n=>({polygonOffset:true,polygonOffsetFactor:n,polygonOffsetUnits:n});
const MAT={flat:M({vertexColors:true}),paint:HQ?new T.MeshPhysicalMaterial({vertexColors:true,roughness:.36,metalness:.35,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1}):M({vertexColors:true}),mark:HQ?markPatch(M({vertexColors:true,roughness:.7,...PO(-2)})):M({vertexColors:true,...PO(-2)}),
  road:HQ?roadPatch(M({vertexColors:true,map:roadT,roughness:.9,envMapIntensity:.55,normalMap:roadN,normalScale:NS(.6)})):M({map:roadT}),walk:HQ?grime(M({vertexColors:true,map:walkT,normalMap:walkN,normalScale:NS(.8),roughness:.82}),'.34',.74):M({vertexColors:true,map:walkT}),
  tile:facade('tile'),brick:facade('brick'),conc:facade('conc'),apt:facade('apt'),glass:facade('glass'),glassB:facade('glassB'),
  sf:M({map:sfT,emissiveMap:sfT,emissive:0xffffff,emissiveIntensity:.1,roughness:.3}),hs:signM(hT),vs:signM(vT),
  neon:new T.MeshBasicMaterial({vertexColors:true}),clr:new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.1,depthWrite:false,fog:false}),blink:new T.MeshBasicMaterial({vertexColors:true}),glow:new T.MeshBasicMaterial({map:glowT,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,fog:false,...PO(-3)}),
};
for(const g of[0,1])for(const l of['R','Y','L','G','W','S'])MAT['sg'+g+l]=new T.MeshBasicMaterial({color:0x222222}); // 신호 묶음별 등: 빨강 노랑 좌회전 초록, 보행 초록 빨강
// 노면 표시: 직진, 좌회전, 우회전, 직좌, 직우, 버스전용
const decT=tex(cv(768,256,g=>{g.fillStyle=g.strokeStyle='#fff';g.lineWidth=15;const tip=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-44);g.lineTo(25,6);g.lineTo(-25,6);g.fill();g.restore()},ln=(...p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
  for(let i=0;i<5;i++){const x=i*128+64,S=i==0||i>2,L=i==1||i==3,R=i==2||i==4;if(S){ln([x,240],[x,60]);tip(x,56,0)}if(L){ln([x,240],[x,130],[x-22,130]);tip(x-18,130,-PI/2)}if(R){ln([x,240],[x,130],[x+22,130]);tip(x+18,130,PI/2)}}
  g.font=`bold 58px 'Noto Sans KR','Noto Sans CJK KR',sans-serif`;g.textAlign='center';g.textBaseline='middle';[...'버스전용'].forEach((c,i)=>g.fillText(c,704,34+i*63))}));
MAT.dec=M({map:decT,transparent:true,depthWrite:false,roughness:.7,...PO(-3)});if(HQ)decPatch(MAT.dec);
// 맨홀과 빗물받이, 점자블록
const ironC=cv(1024,512,g=>{g.clearRect(0,0,1024,512);g.fillStyle='#3a3734';g.beginPath();g.arc(256,256,250,0,7);g.fill();g.fillStyle='#6f6a63';g.beginPath();g.arc(256,256,232,0,7);g.fill();g.fillStyle='#45413c';g.beginPath();g.arc(256,256,214,0,7);g.fill();g.fillStyle='#857f76';for(let r=36;r<206;r+=34)for(let a=0,n=Math.round(r/7);a<n;a++){const q=a/n*6.2832+(r/34%2)*.2;g.save();g.translate(256+cos(q)*r,256+sin(q)*r);g.rotate(q);g.fillRect(-10,-8,20,16);g.restore()}g.fillStyle='#1c1a18';for(const q of[0,PI]){g.beginPath();g.arc(256+cos(q)*180,256+sin(q)*180,11,0,7);g.fill()}
  g.fillStyle='#4b4742';g.fillRect(520,8,496,496);g.fillStyle='#8a847a';g.fillRect(540,28,456,456);g.fillStyle='#121110';for(let i=0;i<9;i++)for(const y of[46,262])g.fillRect(560+i*48,y,30,204)});
MAT.iron=M({map:tex(ironC),alphaTest:.5,roughness:.52,metalness:.55,...(HQ?{normalMap:nrm(ironC,.9),normalScale:NS(1)}:{}),...PO(-3)});if(HQ)grime(MAT.iron,'.35');
const tacC=cv(512,512,g=>{g.fillStyle='#d9a520';g.fillRect(0,0,512,512);g.fillStyle='#a87d16';for(const k of[0,256]){g.fillRect(k,0,4,512);g.fillRect(0,k,512,4)}g.fillStyle='#f0c247';for(let i=0;i<8;i++)for(let q=0;q<2;q++){g.beginPath();g.ellipse(q*256+130,i*64+32,96,13,0,0,7);g.fill()}for(let i=0;i<9000;i++){g.fillStyle=sr()<.5?'#0002':'#fff1';g.fillRect(sr()*512,sr()*512,2,2)}});
MAT.tac=M({map:tex(tacC,1),roughness:.75,...(HQ?{normalMap:nrm(tacC,1.4),normalScale:NS(1)}:{}),...PO(-2)});if(HQ)grime(MAT.tac,'.35');
// 아파트 동 번호 숫자판, 움직이는 전광판
MAT.num=M({map:tex(cv(640,96,g=>{g.fillStyle='#2f4358';g.fillRect(0,0,640,96);g.fillStyle='#fff';g.font=`bold 84px 'Noto Sans KR','Noto Sans CJK KR',sans-serif`;g.textAlign='center';g.textBaseline='middle';for(let i=0;i<10;i++)g.fillText(i,i*64+32,52)}))});
const mediaU={tm:{value:0},nt:{value:0},...T.UniformsUtils.clone(T.UniformsLib.fog)};
MAT.media=new T.ShaderMaterial({uniforms:mediaU,fog:true,vertexColors:true,vertexShader:'varying vec2 U;varying vec3 C;varying float fogDepth;void main(){U=uv;C=color;vec4 q=modelViewMatrix*vec4(position,1.);fogDepth=-q.z;gl_Position=projectionMatrix*q;}',
 fragmentShader:`uniform float tm,nt;uniform vec3 fogColor;uniform float fogNear,fogFar;varying vec2 U;varying vec3 C;varying float fogDepth;
 vec3 hue(float h){return clamp(abs(fract(h+vec3(0.,.67,.33))*6.-3.)-1.,0.,1.);}float hs(float n){return fract(sin(n*127.1)*43758.5);}
 void main(){float s=C.b*9.,t=tm*.5+s*7.,k=floor(mod(t/7.+s,4.)),f=fract(t/7.+s);vec2 p=U;vec3 c;
 if(k<.5){float w=sin(p.x*3.+t*2.)+sin(p.y*4.-t*1.6)+sin((p.x+p.y)*2.5+t);c=mix(vec3(.02,.05,.3),hue(.55+.12*w+s),.5+.5*sin(w*2.));}
 else if(k<1.5){float i=floor(p.x*4.),h=.25+1.6*abs(sin(t*(1.+hs(i))+i));c=p.y<h&&fract(p.x*4.)>.18&&fract(p.y*7.)>.2?hue(.95-p.y*.22+s):vec3(.015,.01,.04);}
 else if(k<2.5){vec2 q=vec2(p.x-1.2,p.y-1.);float r=length(q),a=atan(q.y,q.x);c=hue(s+r*.3-t*.1)*(1.-smoothstep(0.,.1,abs(fract(r*1.6-t*.5)-.5)-.2))*(.6+.4*sin(a*6.+t));}
 else{float y=p.y*3.,r=floor(y);float x=p.x*2.+t*(1.+hs(r))*(mod(r,2.)<.5?1.:-1.);c=hue(hs(floor(x)+r*7.)*.35+s)*step(.12,fract(x))*step(.1,fract(y));}
 c*=smoothstep(0.,.05,f)*(1.-smoothstep(.95,1.,f));vec2 g=fract(p*46.)-.5;c*=mix(1.,1.35-2.4*dot(g,g),1.-smoothstep(20.,70.,fogDepth));c=pow(c,vec3(1.6))*mix(.75,1.5,nt);
 c=mix(c,fogColor,smoothstep(fogNear,fogFar,fogDepth));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
 ${HQ?'gl_FragColor.a=1./gl_FragCoord.w;':''}}`});
// 구역별 묶음
const CH=new Map(),CS=170;let B,bPh=0; // bPh 1: 건물만, 2: 잔부품만 (나머지는 계산하지 않는다)
const NOP={i:[]};for(const k of Object.getOwnPropertyNames(Batch.prototype))if(k!='constructor')NOP[k]=()=>{};
function chunk(x,z){const k=floor(x/CS)+','+floor(z/CS);B=CH.get(k);if(!B){B={x:(floor(x/CS)+.5)*CS,z:(floor(z/CS)+.5)*CS};for(const m in MAT){if(bPh&&(m=='det')!=(bPh==2)){B[m]=NOP;continue}B[m]=new Batch();if(HQ&&(m=='flat'||m=='det'))B[m].wl=1;if(['tile','brick','conc','apt','glass','glassB'].includes(m))B[m].fk=m}CH.set(k,B)}return B}
const chunks=[];
// 작은 것은 가까울 때만 그린다 (m)
// 불 켜진 큰 창과 현관: 낮에는 방 안이 비치는 유리, 밤에는 따뜻한 불빛
{const c=cv(512,256,g=>{for(let k=0;k<2;k++){const x=k*256;let r=g.createLinearGradient(0,0,0,256);r.addColorStop(0,'#8f7a5c');r.addColorStop(.7,'#6a5842');r.addColorStop(1,'#4a3a2a');g.fillStyle=r;g.fillRect(x,0,256,256);g.fillStyle='#ffe9bd';g.fillRect(x+40,14,60,7);g.fillRect(x+156,14,60,7);if(k){g.fillStyle='#5a4632';g.fillRect(x+20,60,90,150);g.fillStyle='#b08a5a';for(let i=0;i<4;i++)g.fillRect(x+24,90+i*34,82,4);['#8f4a3a','#3f6a78','#c9a45a','#5a7a4a'].forEach((q,i)=>{g.fillStyle=q;g.fillRect(x+30+i*18,68+i%3*34,12,22)});g.fillStyle='#7a8f98';g.fillRect(x+140,170,96,40)}else{g.fillStyle='#d9cdb8';g.fillRect(x,30,44,226);g.fillRect(x+212,30,44,226);g.fillStyle='#0002';for(let i=0;i<5;i++){g.fillRect(x+i*9,30,3,226);g.fillRect(x+214+i*9,30,3,226)}g.fillStyle='#3f5a3a';g.beginPath();g.arc(x+80,170,24,0,7);g.fill();g.fillStyle='#8a5a3a';g.fillRect(x+110,190,90,12);g.fillRect(x+116,200,6,40);g.fillRect(x+188,200,6,40)}g.fillStyle='#ffffff1c';g.beginPath();g.moveTo(x+20,0);g.lineTo(x+110,0);g.lineTo(x+40,256);g.lineTo(x-0,256);g.fill()}}),t=tex(c,1);MAT.lit=M({map:t,emissiveMap:t,emissive:0xffdcaa,emissiveIntensity:.12,color:0xb8bcc0,roughness:.18,metalness:.1})}
MAT.det=MAT.flat; // 가까이서만 보이는 잔부품
const LODR={det:210,mark:380,dec:190,iron:110,tac:150,walk:620,hs:560,vs:560,sf:480,glow:460,num:230,view:200,clr:260};for(const k in MAT)if(k.startsWith('sg'))LODR[k]=280;
function flush(out){if(!out)skylFlush();for(const b of CH.values()){const g=new T.Group();for(const k in MAT){if(!b[k]||!b[k].i.length)continue;const m=new T.Mesh(b[k].pack(!MAT[k].map&&k!='media'),MAT[k]);m.receiveShadow=k!='glow'&&k!='clr'&&k!='neon';m.castShadow=!['glow','clr','neon','blink','media','mark','dec','iron','tac','view','road','walk','hs','sf'].includes(k);if(k=='glow')m.renderOrder=2;m.matrixAutoUpdate=false;m.lr=LODR[k];m.sh=m.castShadow&&k!='neon'&&!k.startsWith('sg');m.castShadow=m.sh;g.add(m)}scene.add(g);const c={g,x:b.x,z:b.z,lod:1};chunks.push(c);if(out)out.push(c)}CH.clear()}
// 보이는 범위: 멀리 있는 조각과, 멀어서 안 보이는 작은 부품과 그림자를 뺀다
function cullChunks(){const X=cam.position.x,Z=cam.position.z,SR=sun.shadow.camera.right+CS*.75;let nl=0;for(const c of chunks){const d=hypot(c.x-X,c.z-Z),v=d<(c.r||FAR+130);if(c.lb){/* 글자판은 한 번에 조금씩 그린다 */if(v&&!c.g.lt&&(d<60||nl<24)){labShow(c.g);nl++}else if(d>340)labFree(c.g);c.g.visible=v&&!!c.g.lt;continue}c.g.visible=v;if(!v)continue;if(c.lod)for(const m of c.g.children){m.visible=!m.lr||d<m.lr+CS*.5;if(m.sh)m.castShadow=d<SR+60}else if(c.tree)c.g.castShadow=d<SR}}
/* 골목 건물은 자리만 잡아 두고, 가까이 가면 짓고 멀어지면 치운다. 같은 씨앗(sd)을 써서 언제나 같은 건물이 선다 */
let curL=null; // 지금 짓는 묶음의 글자판 목록. 묶음을 치울 때 함께 지운다
const LATER=new Map(),LK=(x,z)=>floor(x/CS)+','+floor(z/CS);let genN=0;
function later(x,z,ry,y,fn){const k=LK(x,z);let c=LATER.get(k);if(!c){c={x:(floor(x/CS)+.5)*CS,z:(floor(z/CS)+.5)*CS,l:[],on:null,col:0};LATER.set(k,c)}c.l.push({x,z,ry,y,fn,sd:floor(sr()*2e9)})}
// 짓기: ph 1 건물, 2 잔부품. ms를 주면 그 시간만큼만 짓고 다음 프레임에 이어서 한다. 다 지으면 true
function build(c,ph,ms=1e9){const J=c['j'+ph]||(c['j'+ph]={n:0,m:[],f:[]}),t0=performance.now(),s0=seed,f0=FACE.length,p0=plates.length;for(const[a,b]of J.m)CH.set(a,b);noCol=ph==2?1:c.col;bPh=ph;curL=c.lb||(c.lb=[]);
  while(J.n<c.l.length){const o=c.l[J.n++];seed=o.sd;setP(o.x,o.y,o.z,o.ry);o.fn();XF=null;if(performance.now()-t0>ms)break}
  seed=s0;noCol=0;bPh=0;curL=null;if(ph==1)J.f.push(...FACE.splice(f0));else{FACE.length=f0;plates.length=p0}
  if(J.n<c.l.length||(ms<1e9&&performance.now()-t0>ms&&!J.w)){J.w=J.n>=c.l.length;J.m=[...CH];CH.clear();return false}
  const out=[];flush(out);c['j'+ph]=null;if(ph==1){c.col=1;c.on=out;if(DTL)DTL.add(c,J.f)}else c.fx=out;genN++;return true}
const raise=c=>build(c,1);
function unfine(c){for(const o of c.fx){scene.remove(o.g);for(const m of o.g.children)m.geometry.dispose();const i=chunks.indexOf(o);if(i>=0)chunks.splice(i,1)}c.fx=null}
function raze(c){if(c.fx)unfine(c);if(c.lb)labDrop(c.lb);for(const o of c.on){scene.remove(o.g);for(const m of o.g.children)m.geometry.dispose();const i=chunks.indexOf(o);if(i>=0)chunks.splice(i,1)}c.on=null;if(DTL)DTL.del(c);genN++}
// near: 이 거리 안은 바로 짓는다. 그 밖은 한 번에 하나씩
function grow(near=0){const X=near?P.x:cam.position.x,Z=near?P.z:cam.position.z;let b=null,bd=1e9;for(const c of LATER.values()){const d=hypot(c.x-X,c.z-Z);if(c.on){if(!near&&d>FAR+420)raze(c)}else if(near&&d<near)raise(c);else if(d<FAR+90&&d<bd){bd=d;b=c}}if(!near&&b){build(b,1,7);return true}if(!near&&!touch){b=null;bd=270;for(const c of LATER.values()){const d=hypot(c.x-X,c.z-Z);if(c.fx){if(d>400)unfine(c)}else if(c.j2&&d>400)c.j2=null;else if(c.on&&d<bd){bd=d;b=c}}if(b){build(b,2,6);return true}}return false}
