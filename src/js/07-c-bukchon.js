/* ═════ 북촌한옥마을 ═════  (07-buildings.js의 블록이 이어진다)
   골목과 집 자리는 03e-bukchon-map.js의 실제 배치를 따르고, 언덕은 04-geography.js의 bkH가 만든다.
   bkx, bkz: 실제 미터 좌표를 게임 위치로 (배율 BKS) */
// 한옥 한 채. +z가 골목 쪽. o: u 꺾인 집, two 이층, gate 대문 칸을 낸다
const hkW=(x,z,w,d,H,ry,y=0,win=1)=>sub(x,z,ry,()=>{const n=max(1,Math.round(w/2.2)),m=max(1,Math.round(d/2.2));
 for(let i=0;i<n;i++){const a=(i+.5)*w/n-w/2;B.kr.wall(a,y+.3,d/2,w/n,H,0,0xffffff,kUV(win&&i%2==0?2:4));B.kr.wall(a,y+.3,-d/2,w/n,H,PI,0xffffff,kUV(win&&i%2?2:4))}
 for(const s of[-1,1])for(let i=0;i<m;i++)B.kr.wall(s*w/2,y+.3,(i+.5)*d/m-d/2,d/m,H,s*PI/2,0xffffff,kUV(4));
 for(let i=0;i<=n;i++)for(const s of[-1,1])box(i*w/n-w/2,y+.3,s*(d/2+.03),.17,H,.15,0x5f4028);box(0,y+H+.2,0,w+.3,.2,d+.3,0x5f4028);
 roofK(y+H+.4,w+1.3,d+1.3,min(1.9,d*.34),[0x737b81,0x7d858a,0x6a7278][floor(abs(w*7+d*3))%3],{gab:1,lo:1,ov:1,sm:1})});
function hkH(w,d,o={}){const H=2.35,st=o.st||[0xb3ab9c,0xa39c8e,0xc0b6a4][floor(abs(w*13))%3];B.gr.box(0,-5,0,w,5.3,d,st,0,3.2);
 const t=min(3,d*.42,w*.42);
 if(o.u&&w>6&&d>6){hkW(0,-d/2+t/2,w,t,H,0);hkW(-w/2+t/2,t/2,t,d-t,H,0,0,0);hkW(w/2-t/2,t/2,t,d-t,H,0,0,0);addCol(0,-d/2+t/2,w,t,5);for(const s of[-1,1])addCol(s*(w/2-t/2),0,t,d,5);
  box(0,.3,d/2-.2,w-2*t,1.9,.3,0xc9c1b2);box(0,2.2,d/2-.2,w-2*t,.25,.7,0x737b81);addCol(0,d/2-.2,w-2*t,.3,2.6);B.flat.geo(SPH,0,.7,0,0x5d7d45,.8,.6,.8);for(let i=0;i<3;i++)B.flat.geo(CYL,-1+i*.7,.7,-d/2+t+.7,0x5b3a2a,.26,.7,.26)}
 else if(o.two){hkW(0,0,w,d,2.6,0);hkW(0,-d*.06,w*.8,d*.72,2.1,0,3.4);addCol(0,0,w,d,7)}
 else{const q=w>=d;hkW(0,0,q?w:d,q?d:w,H,q?0:PI/2);addCol(0,0,w,d,5)}
 // 골목 쪽 화방벽: 아래는 사고석, 위는 전돌, 작은 창
 if(!o.two){const b=o.u?0:1;for(const s of b?[0]:[-1,1]){const W=b?w:t,X=s*(w/2-t/2);B.brick.box(X,.3,d/2+.05,W-.2,1.15,.16,0x8f8d88,0,2);box(X,1.45,d/2+.06,W-.1,.09,.22,0xcfc8ba)}}
 if(o.gate){const x=o.u?0:-w*.24;sub(x,d/2+.28,0,()=>{for(const s of[-1,1])box(s*.95,-.6,0,.24,3.1,.5,0x5a3a24);box(0,2.3,0,2.3,.26,.5,0x5a3a24);for(const s of[-1,1]){box(s*.42,0,.05,.8,2.3,.12,0x7b4f2f);B.paint.geo(SPH,s*.16,1.15,.15,0xb98f3a,.08,.08,.05)}box(0,-.9,.5,2.2,1,.9,0x9d9688);roofK(2.56,3,1.7,.8,0x737b81,{gab:1,lo:1,ov:1,sm:1})});if(!touch)B.glow.flat(x,.12,d/2+1.3,2.6,2,0xffd9a0)}}
{const hw={A:3.5,B:1.55,C:1.15,S:1.15},L=BCW.map(([k,p])=>({k,h:hw[k],p:p.map(([a,b])=>[bkx(a),bkz(b)])}));
 const near=(x,z)=>{let b=1e9,o=null;for(const l of L)for(let i=1;i<l.p.length;i++){const[ax,az]=l.p[i-1],[bx,bz]=l.p[i],dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1),0,1),X=ax+dx*t,Z=az+dz*t,d=hypot(x-X,z-Z)-l.h;if(d<b){b=d;o=[d,X,Z,l]}}return o};
 const x0=bkx(-142),x1=bkx(106),z0=bkz(-176),z1=bkz(128),own=new Set();
 for(let x=x0;x<=x1;x+=GC)for(let z=z0;z<=z1;z+=GC){const q=gi(x,z);if(!occ[q])own.add(q)}
 for(let x=x0;x<=x1;x+=TC)for(let z=z0;z<=z1;z+=TC){const a=Math.round((x+MX)/TC),b=Math.round((z+MZ)/TC),X=a*TC-MX,Z=b*TC-MZ;if(X>x0&&X<x1&&Z>z0&&Z<z1&&own.has(gi(X,Z)))TY[a+b*TW]-=.5}
 // 집
 const hs=[];for(let i=0;i<BCB.length;i+=6){const[u,v,W,D,a,ty]=BCB.slice(i,i+6),x=bkx(u),z=bkz(v),n=near(x,z);if(!n)continue;const to=atan2(n[1]-x,n[2]-z);let ry=0,bd=9,w=W*BKS,d=D*BKS;for(let k=0;k<4;k++){const r=-a/100+k*PI/2,q=abs(ang(r-to));if(q<bd){bd=q;ry=r;w=(k%2?D:W)*BKS;d=(k%2?W:D)*BKS}}
  const S=sin(ry),K=cos(ry),ok=f=>{for(const a of[-.5,-.25,0,.25,.5])for(const b of[-.5,-.25,0,.25,.5]){const X=x+a*w*f*K+b*d*f*S,Z=z-a*w*f*S+b*d*f*K;if(near(X,Z)[0]<.2||!own.has(gi(X,Z)))return 0}return 1};let f=.97;while(f>.42&&!ok(f))f-=.06;w*=f;d*=f;if(f<=.42||w<2.3||d<2.3)continue;
  // 이웃과 겹치면 줄인다
  if(hs.some(h=>hypot(h.x-x,h.z-z)<(min(h.w,h.d)+min(w,d))*.3))continue;hs.push({x,z,w,d,ry,ty,n:n[0]-d/2,g:n[3].k})}
 for(const h of hs){const S=sin(h.ry),K=cos(h.ry);let lo=1e9,hi=-1e9;for(const a of[-.5,.5])for(const b of[-.5,.5]){const y=hgt(h.x+a*h.w*K+b*h.d*S,h.z-a*h.w*S+b*h.d*K);lo=min(lo,y);hi=max(hi,y)}const y=lerp(lo,hi,.6),big=h.ty&1&&min(h.w,h.d)>6.5;claim(h.x,h.z,h.w,h.d,h.ry);later(h.x,h.z,h.ry,y,()=>big?max(h.w,h.d)>17?grand(h.w,h.d,9):shop(h.w,h.d,h.g=='A'?9:6,{}):hkH(h.w,h.d,{u:h.ty&2||h.w*h.d>46,gate:h.n<1.6}))}
 // 땅과 골목 바닥
 const tile=(x,z,f)=>later(x,z,0,0,f),CH=new Map();for(const q of own){const gx=q%GW*GC-MX,gz=floor(q/GW)*GC-MZ;if(!occ[q])occ[q]=3;const k=floor(gx/24)+','+floor(gz/24);if(!CH.has(k))CH.set(k,[gx,gz,[]]);CH.get(k)[2].push([gx,gz])}
 for(const[,[X,Z,l]]of CH)tile(X,Z,()=>{for(const[a,b]of l){const g=(i,j)=>[a+i-X,hgt(a+i,b+j)+.05,b+j-Z];B.flat.poly([g(-1,1),g(1,1),g(1,-1),g(-1,-1)],[0,1,0],col((a+b)%3?0x8f8068:0x8a7b62))}});
 for(const l of L){let run=0;for(let i=1;i<l.p.length;i++){const[ax,az]=l.p[i-1],[bx,bz]=l.p[i],len=hypot(bx-ax,bz-az);if(len<.1)continue;const dx=(bx-ax)/len,dz=(bz-az)/len,n=Math.ceil(len/(l.k=='S'?.55:1.4)),r0=run;run+=len;tile(ax,az,()=>{const k=col(l.k=='A'?0x6b6d70:l.k=='S'?0xb7ae9c:0xb0aaa0),O=[-1,0,1];
   if(l.k=='S'){for(let j=0;j<n;j++){const t=(j+.5)/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;box(x-ax,hgt(x,z)-.7,z-az,l.h*2,.8,len/n+.05,0xb1a894,atan2(dx,dz))}return}
   const e=l.h*.6/len;for(let j=0;j<n;j++){const t0=j/n-(j?0:e),t1=(j+1)/n+(j==n-1?e:0),P=(t,o)=>{const x=ax+(bx-ax)*t-dz*o,z=az+(bz-az)*t+dx*o;return[x-ax,hgt(x,z)+(l.k=='A'?.09:.11),z-az]};for(const o of[-1,0])B[l.k=='A'?'flat':'walk'].poly([P(t0,o*l.h),P(t0,(o+1)*l.h),P(t1,(o+1)*l.h),P(t1,o*l.h)],[0,1,0],k,[[0,(r0+t0*len)/4],[l.h/4,(r0+t0*len)/4],[l.h/4,(r0+t1*len)/4],[0,(r0+t1*len)/4]])}
   if(l.k=='A')for(let s=1;s<len;s+=4)B.flat.box(dx*s,hgt(ax+dx*s,az+dz*s)+.02,dz*s,.16,.1,1.8,0xd8b84a,atan2(dx,dz))})}}
 // 골목을 두르는 담장: 사고석 아래, 회벽 위, 기와 지붕. 군데군데 마당으로 드는 틈을 낸다
 let wn=0;const inH=(x,z,m)=>hs.some(h=>{const a=x-h.x,b=z-h.z;if(abs(a)>16||abs(b)>16)return 0;const S=sin(h.ry),K=cos(h.ry);return abs(a*K-b*S)<h.w/2+m&&abs(a*S+b*K)<h.d/2+m});
 for(const l of L)for(let i=1;i<l.p.length;i++){const[ax,az]=l.p[i-1],[bx,bz]=l.p[i],len=hypot(bx-ax,bz-az),dx=(bx-ax)/len,dz=(bz-az)/len,n=Math.round(len/2);for(let j=0;j<n;j++)for(const q of[-1,1]){const t=(j+.5)*len/n,x=ax+dx*t-dz*q*(l.h+.4),z=az+dz*t+dx*q*(l.h+.4),e=len/n/2;if(++wn%13==0)continue;let ok=1;for(const f of[-1,0,1]){const X=x+dx*e*f,Z=z+dz*e*f;if(near(X,Z)[0]<.22||inH(X,Z,.15)||!own.has(gi(X,Z))){ok=0;break}}if(!ok)continue;const ry=atan2(-dz,dx);later(x,z,ry,hgt(x,z),()=>{const W=e*2+.06;B.gr.box(0,-1.2,0,W,1.9,.34,0xb3ab9c,0,3.2);box(0,.7,0,W,.95,.28,0xc9c1b0);side([[-.42,1.62],[0,1.95],[.42,1.62]],W,0x6a7278,0,0,0)});setP(x,hgt(x,z),z,ry);addCol(0,0,e*2,.34,2);XF=null}}
 // 마당 나무, 전봇대 대신 키 작은 가로등
 let k=0;for(const q of own){const x=q%GW*GC-MX,z=floor(q/GW)*GC-MZ;if((k++%9)||hs.some(h=>hypot(h.x-x,h.z-z)<max(h.w,h.d)*.55+1.2)||near(x,z)[0]<1.5)continue;tree(x,z,R1(.7,1.25),[0,1,0,3][k%4],1)}
 // 이름난 자리: 북촌5경 오르막, 6경 내리막, 안내판
 const P5=[bkx(-26),bkz(-1)],P6=[bkx(-55),bkz(-91)];LMK.push(['북촌한옥마을',bkx(-40),bkz(-45)]);
 for(const[u,v,t]of[[-31,6,'북촌5경'],[-61,-93,'북촌6경'],[149,-19,''],[-88,-14,'북촌4경'],[-158,-202,'']]){if(!t)continue;const x=bkx(u),z=bkz(v),n=near(x,z),a=atan2(n[1]-x,n[2]-z);later(x,z,a,hgt(x,z),()=>{for(const s of[-1,1])box(s*.75,-.5,0,.1,2.3,.1,0x4a3626);box(0,.95,0,1.7,.95,.08,0x5d4630);box(0,1.95,0,2,.12,.5,0x737b81)});setP(x,hgt(x,z),z,a);nameP(t,1.45,.08,'#f3ead8');XF=null}
 for(const[u,v,a,b,n]of[[-31,5,2,10,9],[-50,-80,2,8,6],[-30,-105,3,9,5],[40,80,3,10,6]])CROWD.push({x:bkx(u),z:bkz(v),s:0,c:1,a:min(a,3),b:min(b,6),n});
 FRT.push(['북촌한옥마을',bkx(95),z1+1,24,3,0,hgt(bkx(95),z1+1)]);BKN=hs.length}
