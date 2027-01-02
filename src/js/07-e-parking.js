/* ───────── 주차장 ─────────
   길가 빈터에 공영주차장을 놓는다. 명소 가까이부터 잡고, 나머지는 동네마다 고르게 둔다.
   PKL: {x,z,ry,w,d,y,n 이름,st:[[x,z,방향]...] 주차 칸}. 세워 둔 내 차는 S.pk에 남아 저장된다 */

function lots(){const TY2=[[27,20,2],[19.5,13.5,1]];
 const draw=(w,d,rows,ln,y)=>{const F=B.flat,W=0xdfe1e0,box=(x,y,z,w,h,d,c)=>F.box(x,y,z,w,h,d,c);F.box(0,-3,0,w,3.06,d,0x4b4e52);
  // 진입로
  F.box(0,-1.2,d/2+ln/2,7,1.29,ln+.4,0x55585c);
  const n=floor((w-1.2)/2.75),o=-(n-1)/2*2.75;for(const r of rows>1?[-1,1]:[-1]){const z=r*(d/2-3);for(let i=0;i<=n;i++){const x=o+(i-.5)*2.75;if(r>0&&abs(x)<4)continue;F.flat(x,.085,z,.12,5.2,W)}for(let i=0;i<n;i++){const x=o+i*2.75;if(r>0&&abs(x)<4.4)continue;const k=r<0&&i==0?0x2f6fc4:r<0&&i==n-1?0x3f9a5c:0;if(k){F.flat(x,.075,z,2.6,5.1,k);F.flat(x,.09,z,.9,.9,W)}box(x,.06,r*(d/2-.9),1.7,.13,.18,0xd9b23a)}}
  // 둘레: 낮은 턱과 화단, 철망 울타리
  const wl=(x,z,a,b)=>{box(x,-1,z,a,1.28,b,0x9b978e);addCol(x,z,a,b,.5)};wl(0,-d/2,w,.3);for(const s of[-1,1]){wl(s*w/2,0,.3,d);wl(s*(w/4+1.9),d/2,w/2-3.8,.3)}for(let i=0;i<=w/3;i++)box(-w/2+i*3*(w/3/Math.floor(w/3)),.2,-d/2,.07,1.5,.07,0x3f6b52);for(const h of[.7,1.6])box(0,h,-d/2,w,.05,.05,0x3f6b52);
  // 요금 부스, 올라간 차단기, 무인 정산기
  sub(4.6,d/2-1.1,0,()=>{box(0,0,0,1.5,2.4,1.5,0xe4e2dc);box(0,2.4,0,1.9,.16,1.9,0x2f5f9a);for(const[x,z,r]of[[0,.77,0],[-.77,0,-PI/2],[.77,0,PI/2]])B.glassB.wall(x,1.1,z,1.1,1,r,0x8fb0c0);addCol(0,0,1.5,1.5,2.5)});
  box(-3.9,0,d/2-.6,.36,1.15,.36,0xe2a52c);addCol(-3.9,d/2-.6,.36,.36,1.2);for(let i=0;i<7;i++)F.box(-3.9+i*.16,1.1+i*.72,d/2-.4,.12,.74,.08,i%2?0xd23a2c:0xf0efe9);B.neon.box(-3.9,1.15,d/2-.6,.2,.14,.2,0x4aff7a);
  // P 표지 기둥, 등
  box(-w/2+1,0,d/2+.5,.16,4.4,.16,0x8d9397);addCol(-w/2+1,d/2+.5,.3,.3,5);for(const s of[-1,1]){const x=s*(w/2-.5);box(x,0,-d/2+.6,.14,5.6,.14,0x6d7378);box(x-s*.6,5.5,-d/2+.6,1.5,.12,.34,0x6d7378);B.neon.box(x-s*.9,5.44,-d/2+.6,.7,.05,.28,0xfff0cf);B.glow.flat(x-s*1.5,.12,-d/2+4,8,8,0xffe2b0);addCol(x,-d/2+.6,.2,.2,6)}};
 // 기계식 주차타워: 뒤쪽에 붙는 높은 상자
 const tower=()=>{const h=27;B.flat.box(0,-3,0,8,h+3,7.4,0xc4c8ca);for(let i=1;i<9;i++)B.flat.box(0,i*3,0,8.1,.1,7.5,0x9aa1a5);for(const s of[-1,1])B.flat.box(s*3.2,0,3.75,.5,h,.16,0x2f5f9a);B.flat.box(0,.1,3.78,3.6,2.7,.1,0x6d747a);for(let i=0;i<6;i++)B.flat.box(0,.4+i*.44,3.85,3.5,.05,.05,0x50565b);B.flat.box(0,h,0,8.4,.5,7.8,0x7d8488);B.neon.box(0,3.1,3.9,2.4,.34,.1,0x59ff8a);addCol(0,0,8,7.4,h)};
 const put=(e,s,q,nm,T)=>{const[w,d,rows]=T,rd=e.hw+e.sw,[x,z,p]=off(e,s,q*(rd+.9+d/2)),ry=atan2(p.tz*q,-p.tx*q),f=free(x,z,w+1,d+1,ry);if(!f||f[1]-f[0]>2.2||hill(x,z)>6)return 0;const S=sin(ry),K=cos(ry),W2=(u,v)=>[x+u*K+v*S,z-u*S+v*K];
  // 들어가는 길에 기둥이나 정류장이 있으면 다른 자리를 찾는다
  const ln=e.sw+.9;for(let u=-3;u<=3;u+=.75)for(let v=d/2-.5;v<d/2+ln+1;v+=.5){const[a,b]=W2(u,v);if(solid(a,b,hgt(a,b)+.8))return 0}
  for(const v of[d/2+1,d/2+ln]){const[a,b]=W2(0,v);if(cellAt(a,b).some(c=>hypot(c.x-a,c.z-b)<3.4&&max(c.a,c.b)<1))return 0}
  // 지하철 입구와 버스 정류장 앞은 피한다
  {const[a,b]=W2(0,d/2+ln/2);for(const k in ENT)if(hypot(ENT[k].x-a,ENT[k].z-b)<11)return 0;if(STP.some(t=>hypot(t.x-a,t.z-b)<9))return 0}
  const y=max(.8,roadY(e,s)+.16);level(x,z,w+1,d+1,ry,y);claim(x,z,w,d,ry);const L={x,z,ry,w,d,y,n:nm,st:[]},n=floor((w-1.2)/2.75),o=-(n-1)/2*2.75;
  for(const r of rows>1?[-1,1]:[-1])for(let i=0;i<n;i++){const u=o+i*2.75;if(r>0&&abs(u)<5.6)continue;const[a,b]=W2(u,r*(d/2-3.2));L.st.push([a,b,ry+(r>0?0:PI)])}
  later(x,z,ry,y,()=>draw(w,d,rows,ln,y));if(rows>1&&dis(x,z)=='o'){const[a,b]=W2(0,-d/2-5);if(free(a,b,9,8.4,ry)){claim(a,b,9,8.4,ry);later(a,b,ry,y,tower)}}PKL.push(L);return 1};
 const far=(x,z,r)=>!PKL.some(l=>abs(l.x-x)<r&&hypot(l.x-x,l.z-z)<r),ok=e=>!((e.xp||e.rp)||e.br||e.el||e.hw<6||e.hw==5);
 for(const[n,x,z]of LMK){if(!far(x,z,110))continue;const C=[];for(const e of E)if(ok(e))for(let s=e.j0+18;s<e.L-e.j1-18;s+=6){const p=at(e,s),d=hypot(p.x-x,p.z-z);if(d<125)for(const q of[-1,1])C.push([d,e,s,q])}C.sort((a,b)=>a[0]-b[0]);let h=0;for(const T of TY2){for(const[,e,s,q]of C)if(put(e,s,q,n.replace(/ .*/,'')+' 주차장',T)){h=1;break}if(h)break}}
 for(const e of E)if(ok(e))for(let s=e.j0+24;s<e.L-e.j1-24;s+=9){const p=at(e,s);if(!far(p.x,p.z,210))continue;for(const q of[1,-1])if(put(e,s,q,(e.nm||guOf(p.x,p.z))+' 공영주차장',TY2[0])||put(e,s,q,(e.nm||guOf(p.x,p.z))+' 공영주차장',TY2[1]))break}}
const pkAt=(x,z)=>PKL.find(l=>{const a=x-l.x,b=z-l.z;return abs(a)<36&&abs(b)<36&&abs(a*cos(l.ry)-b*sin(l.ry))<l.w/2&&abs(a*sin(l.ry)+b*cos(l.ry))<l.d/2});
