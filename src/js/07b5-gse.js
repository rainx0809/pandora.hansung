/* ───────── 실제 공항 작업차 모형 ─────────
   gse.js(tools/cars/gse.mjs가 만든다)의 겉면 사진이 있는 견인차, 지게차, 급유차, 기내식차, 수레, 받침대, 발전기를 쓴다.
   안내차는 투싼, 계단차는 트럭, 램프버스는 저상버스 모형에 공항 장비를 얹는다. gse.js가 없으면 07-airfield.js의 모양을 그대로 쓴다.
   GXP[종류](가까이 1|0) → carParts와 같은 조각 목록 */
const GSEZ=window.GSEZ||{},GXP={},GXC={};
try{await Promise.all(Object.values(GSEZ).map(async v=>{const s=atob(v.d),b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i);v.b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();v.d=null}))}catch(e){for(const k in GSEZ)delete GSEZ[k];console.warn('gse.js',e)}
function gxGeo(k){const v=GSEZ[k];if(v.g)return v.g;let o=0;const rd=(A,n)=>{const a=new A(v.b,o,n);o+=Math.ceil(n*A.BYTES_PER_ELEMENT/4)*4;return a};return v.g=v.h.map(([n,ni])=>{const P=rd(Int16Array,n*3),U=rd(Uint16Array,n*2),I=rd(Uint16Array,ni),N=rd(Int8Array,n*3),p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=P[i]*v.E/32767;const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(N,3,true));g.setAttribute('uv',new T.BufferAttribute(U,2,true));g.setIndex(new T.BufferAttribute(I,1));return g})}
function gxMat(k,tint=0xffffff){const q=k+tint;if(GXC[q])return GXC[q];const v=GSEZ[k];if(!v.tex){const im=new Image();v.tex=new T.Texture(im);v.tex.flipY=false;v.tex.encoding=T.sRGBEncoding;v.tex.anisotropy=touch?2:8;im.onload=()=>{v.tex.needsUpdate=true};im.src='data:image/webp;base64,'+v.t}const m=M({map:v.tex,roughness:.5,metalness:.05,envMapIntensity:1,side:T.DoubleSide});m.color=col(tint);return GXC[q]=m}
// 모형 k의 조각 j를 그대로, 또는 sc배로
const gxPart=(k,hi,j=0,sc=1,tint)=>{const i=j*2+(hi?0:1),g0=gxGeo(k)[i],q=k+i+sc;let g=g0;if(sc!=1){g=GXC[q];if(!g){g=GXC[q]=g0.clone();g.attributes.position.array.forEach((v,i,a)=>{a[i]=v*sc})}}return{m:'gx',s:'',g,mt:gxMat(k,tint)}};
const gxAdd=(k,f)=>()=>{if(GXC[k])return GXC[k];const b=new Batch(),l=new Batch(),g=new Batch();f(b,l,g);return GXC[k]=[['vpaint',b],['light',l],['glass',g]].filter(q=>q[1].i.length).map(([m,b])=>({m,s:'',g:b.build()}))};
// 지붕 위 주황 경광등
const gxBeac=(k,...P)=>gxAdd('bc'+k,(b,l)=>{for(const[x,y,z]of P){b.geo(CYL,x,y+.02,z,0x24272b,.09,.04,.09);l.geo(CYL,x,y+.11,z,0xffa41e,.07,.14,.07)}});
if(GSEZ.tug){const K=(k,S,sw,fl,L,w)=>{const q=GSK[k];Object.assign(q.K,{S:[S],sw,fl,hy:S[1],hz:S[2],x:S[0],h:L/2});Object.assign(q.S,{L,w})};
 K('tug',[.36,.92,-.66],[.36,1.28,-.12],.52,3.3,1.72);K('fork',[0,1,-.58],[0,1.42,-.3],.55,3.3,1.16);K('fuel',[.5,1.42,2.5],[.5,1.68,2.95],1,9.4,2.5);K('food',[.5,1.5,3.55],[.5,1.72,3.95],1.05,9.1,2.5);K('push',[.48,1.33,-.68],[.48,1.74,-.16],.72,4.5,2.34);
 const bt=gxBeac('tug',[-.62,1.06,-1.25]),bf=gxBeac('fuel',[0,2.28,2.75]),bk=gxBeac('fork',[0,2.08,-.85]),bp=gxBeac('push',[-.84,1.43,-1.7]);
 GXP.tug=h=>[gxPart('tug',h),...bt()];GXP.fork=h=>[gxPart('fork',h),...bk()];GXP.lift=h=>[gxPart('fork',h,1)];GXP.fuel=h=>[gxPart('fuel',h),...bf()];GXP.food=h=>[gxPart('food',h)];GXP.cart=h=>[gxPart('cart',h)];GXP.gpu=h=>[gxPart('gpu',h)];
 // 토잉카: 큰 견인차에 비행기 앞바퀴를 거는 긴 견인봉
 const bar=gxAdd('bar',b=>{const R=(x,z,l,a)=>{const g=new T.CylinderGeometry(.06,.06,l,10);g.rotateX(PI/2);g.rotateY(a);b.geo(g,x,.5,z,0xf2c21a)};R(0,3.15,1.9,0);R(.16,4.25,.5,.65);R(-.16,4.25,.5,-.65);rb(b,0,.5,2.3,.34,.16,.24,0x2a2d31);rb(b,0,.5,4.45,.8,.12,.12,0xd8342a);for(const s of[-1,1]){const g=new T.CylinderGeometry(.15,.15,.1,14);g.rotateZ(PI/2);b.geo(g,s*.22,.15,3.3,0x17181a);b.box(s*.22,.15,3.3,.04,.34,.05,0x6b7278)}});
 GXP.push=h=>[gxPart('tug',h,0,1.36,0xfff3dc),...bp(),...bar()];
 // 화물 컨테이너: 비행기 배 모양대로 한쪽 아래가 비스듬하다
 const uld=gxAdd('uld',b=>{const w=2.1,y=.6,c=0xc9ced1,d=0x8f979c,A=[[-1.5,y],[1.05,y],[1.5,y+.5],[1.5,y+1.62],[-1.5,y+1.62]];b.prism(A,w,c);for(const s of[-1,1]){const X=s*(w/2+.012);for(const z of[-1.47,-.5,.5,1.47])b.box(X,z>1?y+.5:y,z,.035,z>1?1.12:1.62,.06,d);for(const v of[0,.52,1.06,1.57])b.box(X,y+v,v<.4?-.22:0,.035,.06,v<.4?2.5:2.98,d);b.box(X+s*.006,y+1.14,-1,.02,.32,.8,0x1d4f9c);b.box(X+s*.014,y+1.25,-1,.014,.1,.62,0xf4f5f3);b.box(X,y+.62,1,.03,.36,.5,0xe2c23a)}for(const z of[-1.52,1.52])for(const x of[-.7,0,.7])b.box(x,y+.56,z,.07,1,.03,d);b.box(0,y+.6,-1.53,1.9,.05,.04,d);b.box(0,y+1.62,0,w+.05,.04,3.05,d)});
 GXP.uld=()=>uld();GXP.dolly=h=>[gxPart('dolly',h),...uld()];
 // 벨트로더: 낮은 차대, 둥근 덮개, 롤러가 달린 벨트와 난간, 운전석
 GSK.belt.S.wz=1;K('belt',[.5,1.14,-1.35],[.5,1.42,-.86],.62,6.2,1.84);GSK.belt.K.hy=1.14;
 const blt=gxAdd('belt',(b,l)=>{const Y=0xf0f1ee,G=0x2a2d31,yw=0xf2c21a;rb(b,0,.52,0,1.3,.34,5.6,G);rb(b,0,.74,1.9,1.76,.42,1.5,Y);rb(b,.5,.66,-.35,.8,.36,.75,Y);rb(b,.5,.66,-2.35,.8,.62,.9,Y);rb(b,-.1,.66,-2.5,1.5,.3,.8,Y);rb(b,0,.5,2.72,1.7,.22,.2,G);rb(b,0,.5,-2.85,1.7,.22,.2,G);for(const s of[-1,1])for(const z of[1.92,-1.92])b.box(s*.9,.86,z,.02,.1,1.15,yw);
  rb(b,.5,1.05,-1.35,.48,.12,.46,0x1b1d20,-.06);rb(b,.5,1.38,-1.6,.46,.56,.11,0x1b1d20,-.14);b.box(.5,.62,-1.32,.4,.4,.4,G);rb(b,.5,1,-.55,.62,.46,.3,G);const w=new T.TorusGeometry(.17,.016,8,22);w.rotateX(.45);b.geo(w,.5,1.42,-.86,0x141518);b.box(.5,.58,-.95,.75,.05,.6,0x6b7278);
  const a=.285,C=cos(a),D=sin(a),q=(x,u,v)=>[x,1.55+u*D+v*C,-.1+u*C-v*D],bx=(x,u,v,w,h,L,c)=>{const g=new T.BoxGeometry(w,h,L);g.rotateX(-a);b.geo(g,...q(x,u,v),c)},rl=(u,v,r,c)=>{const g=new T.CylinderGeometry(r,r,.68,12);g.rotateZ(PI/2);b.geo(g,...q(-.3,u,v),c)};
  bx(-.3,0,.06,.66,.03,7,0x17181a);bx(-.3,0,-.13,.66,.03,7,0x17181a);for(let i=0;i<34;i++)bx(-.3,-3.35+i*.203,.082,.6,.014,.03,0x34373b);rl(3.5,-.035,.1,0xb9bec2);rl(-3.5,-.035,.1,0xb9bec2);for(let i=0;i<9;i++)rl(-2.8+i*.7,-.06,.04,0x9aa1a5);
  for(const s of[-1,1]){const x=-.3+s*.37;bx(x,0,-.02,.05,.24,7.1,yw);bx(x,0,.5,.04,.04,5,0xb9bec2);for(let i=0;i<6;i++)bx(x,-2.45+i*.98,.27,.035,.45,.035,0xb9bec2);rb(b,-.3+s*.37,2.53,3.3,.1,.34,.16,0x17181a)}
  for(const[z,y0,y1]of[[1.5,.9,1.92],[-1.5,.7,1.06]])for(const s of[-1,1]){b.geo(CYL,-.3+s*.28,(y0+y1)/2,z,0x8f979c,.05,y1-y0,.05);b.geo(CYL,-.3+s*.28,y0+(y1-y0)*.75,z,0xd9dde0,.032,(y1-y0)*.55,.032)}
  for(const s of[-1,1]){rb(l,s*.66,.76,2.66,.24,.12,.06,0xfff3d0);rb(l,s*.68,.62,-2.95,.22,.1,.04,0xff3a2a)}b.geo(CYL,.78,1.25,-2.3,G,.02,.6,.02);l.geo(CYL,.78,1.62,-2.3,0xffa41e,.07,.14,.07)});
 GXP.belt=()=>blt();
 // 안내차: 노란 투싼, 체크무늬 띠, 지붕 안내판
 if(RCAR.tuc){RCAR.g_fol=RCAR.tuc;INT.g_fol=INT.tuc;BODY.g_fol=BODY.tuc;GSK.fol.S.cl=[0xf4c414];RCX.g_fol=e=>{for(let r=0;r<2;r++)for(let i=0;i<22;i++)if((i+r)%2){const z=-e.h*.9+i*e.h*.08;e.rib(.66+r*.11,.77+r*.11,z,z+e.h*.078,0x15171a)}const y=e.t;e.b.box(0,y,-.3,1.25,.05,.5,0x1b1d20);rb(e.b,0,y+.3,-.3,1.4,.46,.16,0x1b1d20);for(let i=0;i<7;i++)for(let j=0;j<2;j++)if((i+j)%2)for(const s of[-1,1])e.l.box(-.57+i*.19,y+.12+j*.18,-.3+s*.085,.18,.17,.01,0xffd21e);rb(e.l,0,y+.59,-.3,1.3,.1,.16,0xffa41e)}}
 // 계단차: 트럭 짐칸에서 운전석 위 승강대로 오르는 계단
 if(RCAR.truck){RCAR.g_stair=[RCAR.truck[0],RCAR.truck[1]*1.14,...RCAR.truck.slice(2)];INT.g_stair=INT.truck;BODY.g_stair=BODY.truck;GSK.stair.S.cl=[0xf1f2f0];RCX.g_stair=e=>{const b=e.b,z0=-e.h+.1,z1=.55,y0=.75,y1=3.15,n=13,G=0xb9c0c4,W=0xf1f2f0,B2=0x1d5fae;for(let i=0;i<n;i++){const u=(i+.5)/n,z=lerp(z0,z1,u),y=lerp(y0,y1,(i+1)/n);b.box(0,y-.05,z,1.5,.05,(z1-z0)/n+.06,G);b.box(0,y-.05,z-(z1-z0)/n/2-.02,1.5,.055,.04,0xf2c21a)}
  const th=atan2(y1-y0,z1-z0),L=hypot(y1-y0,z1-z0),bx=(x,z,y,w,h,l,c)=>{const g=new T.BoxGeometry(w,h,l);g.rotateX(-th);b.geo(g,x,y,z,c)},zm=(z0+z1)/2,ym=(y0+y1)/2;for(const s of[-1,1]){bx(s*.8,zm,ym+.02,.07,.34,L+.1,B2);bx(s*.8,zm,ym+.62,.025,.8,L-.1,0xdfe5e8);bx(s*.8,zm,ym+1.08,.07,.07,L+.05,W);for(let i=0;i<=5;i++){const u=i/5;b.box(s*.8,lerp(y0,y1,u),lerp(z0,z1,u),.05,1.05,.05,W)}
   b.box(s*.8,y1-.12,1.5,.07,.16,1.95,B2);b.box(s*.8,y1+1,1.5,.07,.07,1.95,W);b.box(s*.8,y1+.1,1.5,.025,.86,1.9,0xdfe5e8);for(const z of[.58,1.5,2.42])b.box(s*.8,y1,z,.05,1,.05,W);for(const[z,t]of[[-.75,1.85],[.36,2.95]]){b.geo(CYL,s*.66,(.8+t)/2,z,0x8f979c,.06,t-.8,.06)}rb(e.l,s*.55,y1-.2,2.5,.2,.1,.06,0xfff3d0)}
  b.box(0,y1-.08,1.5,1.66,.08,1.95,G);rb(b,0,y1-.05,2.52,1.7,.2,.14,0x17181a);b.box(0,.66,-1,1.7,.1,3.3,0x6b7278)}}
 if(TXV.sbus){TXV.g_bus=TXV.sbus;BODY.g_bus=BODY.sbus;INT.g_bus=INT.sbus;BS.g_bus=1;BL.g_bus=1;Object.assign(GSK.bus.S,{L:10.9,w:2.5,cl:[0x3f86cf]})}}
// 실제 차 모형을 그대로 쓰는 종류: 바퀴가 구르고 문도 열린다
const gxReal=k=>RCAR['g_'+k]||TXV['g_'+k];
