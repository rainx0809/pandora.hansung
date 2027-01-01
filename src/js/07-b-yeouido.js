/* 여의도 스카이라인: 파크원, IFC, LG트윈타워. 멀리서도 보이게 따로 묶어 그린다
   실제 높이 비율(파크원 322 : 256, IFC 283 : 200 : 185, LG트윈 144)을 그대로 줄였다 */
const SKF=new Set(['63빌딩']),SKB={};
// 이 안에서 지은 벽과 유리는 거리와 상관없이 늘 그린다
function skyl(fn){const o=B;B=new Proxy(o,{get:(t,k)=>['flat','paint','glass','glassB','neon'].includes(k)?SKB[k]||(SKB[k]=new Batch()):t[k]});try{fn()}finally{B=o}}
// 미리 지어 두는 건물 (멀리서도 보인다)
const skyAt=(x,z,ry,y,fn)=>{setP(x,y,z,ry);skyl(fn);XF=null};
function skylFlush(){for(const k in SKB){const a=MAT[k],m=a.clone(),f=a.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f.call(a,s,r);s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`float fogF=smoothstep(fogNear*2.,fogFar*${HQ?'2.1':'4.6'},fogDepth)*.9;gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogF);`)};m.customProgramCacheKey=()=>'skl'+k+(a.customProgramCacheKey?a.customProgramCacheKey():'');
  if('emissiveIntensity'in a)Object.defineProperty(m,'emissiveIntensity',{get:()=>a.emissiveIntensity,set(){}});const q=new T.Mesh(SKB[k].pack(!a.map),m);q.castShadow=q.receiveShadow=k!='neon';q.matrixAutoUpdate=false;scene.add(q);delete SKB[k]}}
// 아래와 위의 모양이 다른 유리 덩어리. c: 면마다 색
function cry(bot,top,c,m='glassB'){const n=bot.length,P=bot.map(p=>[p[0],0,p[1]]);for(let i=0;i<n;i++){const q=(i+1)%n,a=P[i],b=P[q],t=top[i],u=top[q],e=[b[0]-a[0]+u[0]-t[0],b[1]-a[1]+u[1]-t[1],b[2]-a[2]+u[2]-t[2]],f=[t[0]-a[0]+u[0]-b[0],t[1]-a[1]+u[1]-b[1],t[2]-a[2]+u[2]-b[2]],N=[f[1]*e[2]-f[2]*e[1],f[2]*e[0]-f[0]*e[2],f[0]*e[1]-f[1]*e[0]],L=hypot(...N)||1,r=p=>Math.round(hypot(u[0]-t[0],u[2]-t[2],b[0]-a[0],b[2]-a[2])/2)/8*p;B[m].poly([b,a,t,u],N.map(v=>v/L),col(c[i%c.length]),[[0,0],[r(1),0],[r(1),t[1]/12],[0,u[1]/12]])}
 for(let i=1;i<n-1;i++)B.flat.poly([top[0],top[i+1],top[i],top[i]],[0,1,0],col(0x8d979c))}
// 옥상 헬기장
const heli=(y,r)=>{for(const s of[-1,1])for(const q of[-1,1])B.flat.box(s*r*.5,y-3.4,q*r*.5,.5,3.4,.5,0x3a4046);B.flat.geo(new T.CylinderGeometry(r,r*.8,.9,20),0,y+.45,0,0x2b3036);B.flat.flat(0,y+.96,0,r*.9,r*.16,0xf2f2ee);for(const s of[-1,1])B.flat.flat(s*r*.45,y+.97,0,r*.16,r*.9,0xf2f2ee);for(let i=0;i<8;i++){const a=i*.785;B.neon.box(sin(a)*r,y+.9,cos(a)*r,.3,.3,.3,0xff3a2a)}};
// 파크원 타워: 유리 몸통, 모서리마다 두 줄씩 선 붉은 기둥, 층마다 흰 띠
function parc(H,w=35){const R=0xd01f26,h=w/2,g=0xa9c0bd,e=3.9;
 B.glassB.box(0,0,0,w-5,H,w-5,0x7e9697,0,12);for(const a of[0,1]){B.glassB.box(0,8,0,a?w-e*2.6:w,H-8,a?w:w-e*2.6,g,a*.3,12)}
 for(let y=12;y<H-2;y+=4.2){B.flat.box(0,y,0,w+.3,.55,w-e*2.6+.1,0xe3e9e6);B.flat.box(0,y,0,w-e*2.6+.1,.55,w+.3,0xe3e9e6)}
 for(const s of[-1,1])for(const q of[-1,1]){const k=h-e*1.3+.75;for(const[x,z]of[[s*k,q*(h+.1)],[s*(h+.1),q*k]]){B.paint.box(x,0,z,1.9,H+3.5,1.9,R);}for(const[x,z]of[[s*k,q*(h+1.08)],[s*(h+1.08),q*k]])B.neon.box(x,10,z,.5,H-8,.5,0xa81820);
  for(let y=16;y<H;y+=21){B.paint.box(s*(h-2.1),y,q*(h-.6),4,.9,.7,R);B.paint.box(s*(h-.6),y,q*(h-2.1),.7,.9,4,R)}B.glassB.box(s*(h-3),0,q*(h-3),3.6,H-3,3.6,0x56696e,.2,12)}
 for(const a of[-1,1]){B.paint.box(0,H+1.6,a*(h+.1),w-e*2,1.5,1.2,R);B.paint.box(a*(h+.1),H+1.6,0,1.2,1.5,w-e*2,R);B.paint.box(0,8,a*(h+.1),w-e*2,1.2,1.6,R);B.paint.box(a*(h+.1),8,0,1.6,1.2,w-e*2,R)}
 B.flat.box(0,H,0,w-3,.6,w-3,0x59646a);B.flat.box(0,H+.5,0,w*.5,5,w*.5,0x77838a);heli(H+9,8.5);B.neon.box(0,.6,h-1.6,w-12,6.6,.1,0xffe9c4);B.flat.box(0,7,h+3,w*.5,.5,7,0xe8ebea);addCol(0,0,w,w,H)}
// 더한성 서울: 흰 지붕을 붉은 기둥과 크레인 줄로 매단 백화점
function parcStore(w,d){const R=0xd01f26,H=23;B.glassB.box(0,0,0,w-4,H,d-4,0xdfe6e8,0,12);for(const s of[-1,1]){B.flat.box(0,5.4,s*(d/2-1.8),w-3,1,.8,0xf4f4f2);B.flat.box(0,14,s*(d/2-1.8),w-3,.8,.8,0xf4f4f2)}B.flat.box(0,H,0,w-2,2,d-2,0xf4f4f2);for(let i=-3;i<4;i++)B.flat.box(i*(w-8)/7,H+2,0,(w-8)/7-1.6,1.5,d-10,0xdcebf0);
 for(const s of[-1,1])for(let k=0;k<4;k++){const x=(k/3-.5)*(w-7),z=s*(d/2-.8);B.paint.box(x,0,z,1.2,40,1.2,R);B.paint.box(x,38,z-s*2.6,.8,.8,6,R);B.paint.box(x,H+2,z-s*6,.35,14,.35,R);for(const[a,b]of[[6,0],[13,0]]){const L=hypot(a,14);for(let t=0;t<12;t++)B.paint.box(x,H+2.4+14*t/12,z-s*a*(1-t/12),.28,1.5,.28+a/12,R)}addCol(x,z,1.2,1.2)}
 for(const s of[-1,1])B.paint.box(0,38.6,s*(d/2-.8),w-7,.9,.9,R);B.neon.box(0,.4,d/2-1.9,w*.5,4.4,.1,0xffe9c4);addCol(0,0,w-4,d-4,H)}
// 호텔
function parcHotel(w,H){B.glassB.box(0,0,0,w,H,w,0x9db4b6,0,12);for(let y=5;y<H;y+=4)B.flat.box(0,y,0,w+.5,.7,w+.5,0xe6e2d8);for(const s of[-1,1])for(const q of[-1,1])B.paint.box(s*w/2,0,q*w/2,1.3,H+2,1.3,0xd01f26);B.flat.box(0,H,0,w*.6,3,w*.6,0x77838a);B.neon.box(0,.4,w/2+.1,w*.5,4,.1,0xffe0b0);addCol(0,0,w,w,H)}
// IFC: 깎아 낸 수정 모양. 모서리 하나는 위로 갈수록 넓게 잘려 나간다
function ifc(w,H,o){const h=w/2,g=0xd3d2c0,t=o.in,c=o.cut,y=o.y||[0,0,0,0,0],bot=[[h,-h],[h,h],[-h+1,h],[-h,h-1],[-h,-h]],top=[[h-t*.3,H+y[0],-h+t],[h-t*.3,H+y[1],h-t*.4],[-h+c+t*.4,H+y[2],h-t*.4],[-h+t,H+y[3],h-c],[-h+t,H+y[4],-h+t]];cry(bot,top,[g,g,o.c||0xe8b848,o.g2||g,0xb9bfb4]);
 for(let Y=7;Y<H-12;Y+=4.2){const k=Y/H,L=(i,j,m)=>{const a=lerp(bot[i][j?1:0],top[i][j?2:0],k);return a},p=bot.map((_,i)=>[L(i,0),L(i,1)]);for(const[i,q]of[[0,1],[1,2],[3,4],[4,0]]){const A=p[i],C=p[q],l=hypot(C[0]-A[0],C[1]-A[1]),X=XF,mx=(A[0]+C[0])/2,mz=(A[1]+C[1])/2;if(l>3)sub(mx,mz,atan2(C[1]-A[1],-(C[0]-A[0])),()=>B.flat.box(0,Y,0,l,1.5,.3,0xd9d6c4));XF=X}}
 for(let i=0;i<5;i++){const q=(i+1)%5,a=top[i],b=top[q];for(let k=0;k<8;k++)B.neon.box(lerp(a[0],b[0],k/8),lerp(a[1],b[1],k/8),lerp(a[2],b[2],k/8),.4,.4,.4,0xfff0c8)}
 if(o.heli){B.flat.box(0,H-1,0,w*.34,5,w*.34,0x70797c);heli(H+8,8)}B.neon.box(0,.4,h+.05,w*.5,5,.1,0xffe9c4);B.flat.box(0,6,h+2,w*.6,.5,5,0xe8ebea);addCol(0,0,w,w,H)}
// LG트윈타워: 갈색 돌벽에 창이 촘촘하고 위쪽 한 모서리가 계단처럼 비스듬한 쌍둥이
function lgt(w,d,H,s){const c=0x8d7767;B.glassB.box(0,0,0,w-.8,H*.72,d-.8,0x54473e,0,12);for(let i=0;i<7;i++){const k=i/6;B.glassB.box(-s*k*w*.2,H*(.72+i*.04),0,(w-.8)*(1-k*.4),H*.041,d-.8,0x54473e,0,12);B.flat.box(-s*k*w*.2,H*(.72+i*.04)+H*.036,0,w*(1-k*.4),1.3,d,c)}
 for(let y=6;y<H*.72;y+=4)B.flat.box(0,y,0,w,1.7,d,c);for(let i=0;i<=7;i++){const x=(i/7-.5)*(w-.6);for(const q of[-1,1])B.flat.box(x,0,q*(d/2),.9,H*.72,.5,c)}for(let i=0;i<=6;i++)for(const q of[-1,1])B.flat.box(q*w/2,0,(i/6-.5)*(d-.6),.5,H*.72,.9,c);B.flat.box(-s*w*.2,H,0,w*.5,3,d*.6,0x6d5c50);addCol(0,0,w,d,H)}
