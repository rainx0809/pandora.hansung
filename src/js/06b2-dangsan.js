/* ───────── 당산철교 (2호선) ─────────
   1999년에 다시 놓은 다리. 교각 위에서 배가 불룩해지는 강철 상자 거더가 강을 아홉 경간으로 건넌다(아치가 아니다).
   북쪽은 합정 쪽 땅속으로, 남쪽은 땅 위에 높이 뜬 당산역으로 들어간다. 양화대교 상류 쪽에 나란히 놓인다.
   GDS: 경의선 GYE와 같은 가짜 길. 선로는 좌우 2.15m에 하나씩, 열차는 오른쪽으로 달린다 */
const GDS=(()=>{const q=spline([[-1413,358],[-1425,392],[-1441,430],[-1471,500],[-1556,700],[-1645,911],[-1690,1017],[-1746,1149]],4)[0];let L=0;for(let i=1;i<q.length;i++)L+=hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);const n=q.length,ds=L/(n-1);
 const b=q.map(([x,z])=>{const g=terr(x,z),r=nearRoad(x,z,e=>!e.el);return max(g+8.6,WL+15,r.d<r.e.hw+9?roadY(r.e,r.s)+9.4:-9)}),m=b.map((_,i)=>{let m=-9;for(let j=0;j<n;j++)m=max(m,b[j]-abs(i-j)*ds*.026);return m}),yp=m.map((_,i)=>{let s=0,k=0;for(let j=max(0,i-9);j<=min(n-1,i+9);j++){s+=m[j];k++}return s/k+.35});
 return{q,ds,L,yp,hw:0,nm:'당산철교',j0:0,j1:0,a:{y:yp[0]},b:{y:yp[n-1]}}})();
const DSS_E=[],DSS_T=[],DSS=(()=>{let b=0,d=1e9;GDS.q.forEach((q,i)=>{const e=hypot(q[0]+1714,q[1]-1073);if(e<d){d=e;b=i*GDS.ds}});return b})(),DSL=58; // 당산역 가운데와 반 길이
{const e=GDS,L=e.L,Y=s=>roadY(e,clamp(s,0,L)),P=(s,o,y)=>{const p=off(e,s,o);return[p[0],y,p[1]]},steel=0x8ea7b4,steel2=0x6f8a98,conc=0xb9b5aa,
 wet=s=>{const p=at(e,s);return terr(p.x,p.z)<WL+.2},face=(v,n,c,m='flat')=>{chunk(v[0][0],v[0][2]);const k=hypot(...n)||1;B[m].poly(v,n.map(x=>x/k),col(c))};
 let w0=L,w1=0;for(let s=40;s<DSS-DSL;s+=2)if(wet(s)){w0=min(w0,s);w1=max(w1,s)}
 // 강 위 아홉 경간. 나머지 땅 위는 짧은 경간
 const r0=w0-10,r1=w1+10,sp=(r1-r0)/9,RP=Array.from({length:10},(_,i)=>r0+i*sp),LP=[],ok=s=>{const p=at(e,s),r=nearRoad(p.x,p.z,e=>!e.el);return r.d>r.e.hw+3.2};
 const lay=(a,b)=>{const n=max(1,Math.round((b-a)/27));for(let i=1;i<n;i++){let s=a+(b-a)*i/n;for(const d of[0,3,-3,6,-6,9,-9,12,-12,15,-15])if(ok(s+d)){LP.push(s+d);break}}};lay(18,r0);lay(r1,L-16);
 const dep=s=>{let d=1e9;for(const p of RP)d=min(d,abs(p-s));const u=clamp(1-d/(sp*.46),0,1);return s>r0-sp*.4&&s<r1+sp*.4?2+2.5*u*u:2};
 const gs=HQ?3:6;for(let s=0;s<L-.01;s+=gs){const t=min(L,s+gs),a=at(e,s),y0=Y(s),y1=Y(t),d0=dep(s),d1=dep(t),up=[0,1,0];
  for(const q of[-1,1]){const n=[-a.tz*q,0,a.tx*q],dn=[n[0]*.95,-.25,n[2]*.95],V=(o,h0,h1)=>[P(s,o*q,y0+h0),P(t,o*q,y1+h1)],quad=(o0,a0,a1,o1,b0,b1,nn,c,m)=>{const A=V(o0,a0,a1),Q=V(o1,b0,b1);face([A[0],A[1],Q[1],Q[0]],nn,c,m)};
   // 상자 옆면, 위아래 테, 바닥판 처마와 난간벽
   quad(2.75,-.6-d0,-.6-d1,3.25,-.6,-.6,dn,steel);quad(2.82,-.6-d0,-.6-d1,2.83,-.34-d0,-.34-d1,dn,steel2);quad(3.25,-.62,-.62,5.1,-.34,-.34,[0,-1,0],0x8f8d86);quad(5.1,-.38,-.38,5.1,1.15,1.15,n,conc);quad(4.88,0,0,4.88,1.15,1.15,n.map(v=>-v),0xa5a198);quad(4.88,1.15,1.15,5.1,1.15,1.15,up,0xc9c5ba);quad(5.13,.1,.1,5.13,.34,.34,n,0x2f9a55,'paint');quad(5.14,-.3,-.3,5.14,-.18,-.18,n,0xbfe6d0,'neon')}
  const A=P(s,-2.75,y0-.6-d0),b=P(t,-2.75,y1-.6-d1),c=P(t,2.75,y1-.6-d1),d=P(s,2.75,y0-.6-d0);face([A,b,c,d],[0,-1,0],0x77858b);face([P(s,-4.9,y0),P(t,-4.9,y1),P(t,4.9,y1),P(s,4.9,y0)],up,0x77736b);
  for(const q of[-1,1])for(const r of[-.75,.75]){const o=q*2.15+r;face([P(s,o-.06,y0+.2),P(t,o-.06,y1+.2),P(t,o+.06,y1+.2),P(s,o+.06,y0+.2)],up,0xa9b0b4,'paint');for(const k of[-1,1])face([P(s,o+k*.06,y0+.02),P(t,o+k*.06,y1+.02),P(t,o+k*.06,y1+.2),P(s,o+k*.06,y0+.2)],[-a.tz*k,0,a.tx*k],0x6a5f55)}
  // 가공 전차선
  for(const q of[-1,1])for(const[h,w]of[[5.15,.03],[5.9,.035]])for(const k of[-1,1])face([P(s,q*2.15,y0+h),P(t,q*2.15,y1+h),P(t,q*2.15,y1+h+w*2),P(s,q*2.15,y0+h+w*2)],[-a.tz*k,0,a.tx*k],0x2a2c2e)}
 const pt=(s,y=0)=>{const p=at(e,s);setP(p.x,y,p.z,atan2(p.tx,p.tz));return p};
 // 침목, 상자 옆 보강재, 전철주
 for(let s=1;s<L-1;s+=HQ?1.5:3){pt(s,Y(s));for(const q of[-1,1])B.flat.box(q*2.15,0,0,2.5,.1,.32,0x5a544c);XF=null}
 if(HQ)for(let s=r0-10;s<r1+10;s+=6){const d=dep(s);pt(s,Y(s));for(const q of[-1,1])B.flat.box(q*3.02,-.6-d+.2,0,.3,d-.25,.1,steel2);XF=null}
 for(let s=24;s<L-20;s+=24){if(abs(s-DSS)<DSL+4)continue;pt(s,Y(s));for(const q of[-1,1]){B.flat.box(q*4.98,0,0,.24,6.9,.24,0x8d979b);B.flat.box(q*2.15,5.95,0,.06,.6,.06,0x3a3f42)}for(const h of[6.5,6.95])B.flat.box(0,h,0,10.1,.1,.1,0x8d979b);for(let k=-4;k<=4;k++)B.flat.box(k*1.1,6.55,0,.06,.45,.06,0x8d979b);XF=null}
 // 강 교각: 둥근 벽식 교각과 물막이 기초
 for(const s of RP){const w=wet(s),d=dep(s),p=pt(s),y1=Y(s)-.6-d,g=terr(p.x,p.z),y0=w?WL-5:g-2,h=y1-.5-y0;B.flat.box(0,y0,0,5.2,h,2.6,conc);for(const q of[-1,1])B.flat.geo(new T.CylinderGeometry(1.3,1.3,h,18),q*2.6,y0+h/2,0,conc);B.flat.box(0,y1-1.3,0,8.2,.9,3.1,0xc6c2b7);for(const q of[-1,1])B.flat.box(q*2.2,y1-.45,0,1.1,.45,1.1,0x3a3d40);
  if(w){B.flat.box(0,WL-4,0,7,5.2,5.4,0xa19d92);for(const q of[-1,1])B.flat.geo(new T.CylinderGeometry(2.7,2.7,5.2,20),q*3.5,WL-1.4,0,0xa19d92);B.neon.box(0,WL+1.24,0,7,.06,5.5,0x9fe8c0);for(const o of[-5,0,5]){const v=off(e,s,o);PIERS.push([v[0],v[1]])}}else addCol(0,0,7.8,2.8,y1);XF=null}
 // 땅 위 교각: 위가 벌어지는 T자
 for(const s of LP){const st=abs(s-DSS)<DSL+3,p=pt(s),y1=Y(s)-2.6,g=terr(p.x,p.z);B.flat.box(0,g-2,0,2.7,y1-g+.6,2.1,conc);const V=[[-1.35,y1-3.2],[1.35,y1-3.2],[st?7.6:3.9,y1-1],[st?7.6:3.9,y1],[st?-7.6:-3.9,y1],[st?-7.6:-3.9,y1-1]],X=XF;for(const q of[-1,1]){const v=V.map(([x,y])=>[x,y,q*1.05]);B.flat.poly(q>0?v:v.reverse(),[0,0,q],col(0xc2beb3))}for(const q of[-1,1]){const x=st?7.6:3.9;B.flat.poly([[q*1.35,y1-3.2,-1.05],[q*1.35,y1-3.2,1.05],[q*x,y1-1,1.05],[q*x,y1-1,-1.05]],[q*.5,-.8,0],col(0xa8a499));B.flat.poly([[q*x,y1-1,-1.05],[q*x,y1-1,1.05],[q*x,y1,1.05],[q*x,y1,-1.05]],[q,0,0],col(0xc2beb3))}XF=X;addCol(0,0,2.9,2.3,y1-g-3);XF=null}
 // 밑 자리 비우기
 for(let s=-8;s<L+8;s+=2){const w=abs(s-DSS)<DSL+2?10:s<20||s>L-20?8:6;for(let o=-w;o<=w;o+=2){const c=clamp(s,0,L),p=off(e,c,o),k=gi(p[0]+p[2].tx*(s-c),p[1]+p[2].tz*(s-c));occ[k]=occ[k]||3}}
 // 양 끝: 땅속으로 들어가는 콘크리트 굴
 for(const[s,d]of[[4,1],[L-4,-1]]){const p=at(e,s),g=terr(p.x,p.z),y=Y(s);setP(p.x,0,p.z,atan2(p.tx*d,p.tz*d));const h=y+7.6-g+2;for(const q of[-1,1]){B.conc.box(q*6.2,g-2,0,2,h,22,0xc4bfb2,0,12);for(let i=-3;i<=3;i++)B.flat.box(q*7.25,g-1,i*3.2,.22,h-1.6,.5,0xaaa598)}B.flat.box(0,y+6.4,0,14.4,1.3,22.4,0xb7b2a6);B.flat.box(0,y-.5,-1,10.6,.5,20,0x55524c);B.flat.box(0,y,-10.4,10.6,6.5,.6,0x08090a);B.conc.box(0,g-2,10.2,10.6,y-g+.9,1.4,0xc4bfb2,0,12);B.flat.box(0,y+6.1,11.1,10.6,.5,.3,0x2f9a55);for(const q of[-1,1])B.neon.box(q*5.15,y+4.6,0,.06,.12,20,0xffe2a6);B.flat.flat(0,y+7.72,0,13.6,21.6,0x6f8a48);addCol(0,0,14.6,22.6,h-2);XF=null}
 // ── 당산역: 선로 양쪽 승강장, 유리벽, 둥근 지붕 ──
 {const st=6;for(let a=-DSL;a<DSL;a+=st){const s=DSS+a+st/2,y=Y(s),k=Math.round((a+DSL)/st),p=pt(s,y),g=terr(p.x,p.z)-y;for(const q of[-1,1]){B.flat.box(q*6.5,-1.5,0,4.9,2.55,st+.06,0xb5b0a4);B.flat.flat(q*6.5,1.07,0,4.9,st+.06,0x8f8c86);B.neon.box(q*4.45,1.06,0,.22,.03,st,0xf0c030);
    // 안전문
    B.glass.box(q*4.2,1.06,0,.08,2.2,st*.96,0xbcd4da,0,12);B.flat.box(q*4.2,3.2,0,.26,.5,st+.04,0xdadedd);B.paint.box(q*4.07,3.36,0,.03,.16,st+.04,0x2f9a55);B.paint.box(q*4.33,3.36,0,.03,.16,st+.04,0x2f9a55);for(const z of[-st/2,0])B.flat.box(q*4.2,1.06,z,.16,2.2,.12,0xaeb4b6);
    // 바깥 유리벽
    B.flat.box(q*8.95,-1.6,0,.3,3.6,st+.04,0xd5d2c8);B.paint.box(q*9.12,-.9,0,.05,.7,st+.04,0x2f9a55);B.glass.box(q*8.95,2,0,.12,3.3,st,0x9fc0ca,0,12);B.flat.box(q*8.95,5.3,0,.34,.5,st+.04,0xd9dcdb);B.flat.box(q*8.97,2,-st/2,.3,3.4,.22,0x7f8b90);B.flat.box(q*8.97,3.6,0,.2,.1,st,0x7f8b90);B.neon.box(q*6.5,4.9,0,.2,.06,st*.8,0xffffff);if(k%3==1)B.flat.box(q*7.9,1.06,0,.5,.45,2.4,0x9a6a42);if(!(k%2))B.flat.box(q*5.2,1.06,-st/2,.2,4.6,.2,0xc3c8ca)}
   // 둥근 지붕
   const R=[[-9.4,5.5],[-7.4,6.9],[-4.4,8],[-1.3,8.5],[1.3,8.5],[4.4,8],[7.4,6.9],[9.4,5.5]];for(let i=0;i<7;i++){const[x0,v0]=R[i],[x1,v1]=R[i+1],n=[v0-v1,x1-x0,0],l=hypot(...n),z=st/2+.03,N=n.map(v=>v/l);B[i==3?'glass':'paint'].poly([[x0,v0,z],[x1,v1,z],[x1,v1,-z],[x0,v0,-z]],N,col(i==3?0xa9c6cf:0xb9c2c4),[[0,0],[.3,0],[.3,.5],[0,.5]]);B.flat.poly([[x1,v1-.12,z],[x0,v0-.12,z],[x0,v0-.12,-z],[x1,v1-.12,-z]],N.map(v=>-v),col(0xe3e3de));B.flat.poly([[x0,v0+.1,-z],[x1,v1+.1,-z],[x1,v1-.5,-z],[x0,v0-.5,-z]],[0,0,-1],col(0x8b979b));B.flat.poly([[x1,v1+.1,z],[x0,v0+.1,z],[x0,v0-.5,z],[x1,v1-.5,z]],[0,0,1],col(0x8b979b))}
   if(k%3==1)for(const q of[-1,1]){B.flat.box(q*8,g-2,0,1,-1.4-g+2,1,conc);addCol(q*8,0,1.1,1.1,-g-1.6)}XF=null}
  // 아래 대합실과 계단, 승강기
  const p=pt(DSS),y=Y(DSS),g=terr(p.x,p.z),H=y-1.7-g;B.flat.box(0,g-2,0,17,2.2,35,0xa9a59b);B.glassB.box(0,g+.2,0,15.4,H-.3,32,0x93aab0,0,12);for(const q of[-1,1]){for(let i=-4;i<=4;i++)B.flat.box(q*7.8,g+.2,i*4,.3,H-.2,.5,0xd5d2c8);B.flat.box(q*7.9,g+H-1.5,0,.4,1.3,33,0xd5d2c8);B.neon.wall(q*7.82,g+.2,0,7,2.9,q*PI/2,0xfff0d2);B.flat.box(q*9,g+3.3,0,2.6,.25,9,0xd9dcdb);B.paint.box(q*10.2,g+3.2,0,.1,.5,9,0x2f9a55);for(let i=-1;i<=1;i++)B.flat.box(q*7.95,g+.2,i*2.33,.1,2.9,.1,0x4a5257);
   B.flat.box(q*7.3,g,22,2.6,y-g-1.4,4,0xd5d2c8);B.glass.box(q*7.3,g+.2,24.1,1.8,y-g-2,.3,0x9fc0ca,0,12)}for(const q of[-1,1])for(let i=-2;i<=2;i++)B.flat.box(i*3.6,g+.2,q*16.1,.4,H-.2,.4,0xd5d2c8);addCol(0,0,15.8,33,H);addCol(7.3,22,2.8,4.2,H);addCol(-7.3,22,2.8,4.2,H);
  const c=XF.c,sn=XF.s,ry=atan2(sn,c),W=(x,z)=>[XF.x+x*c+z*sn,XF.z-x*sn+z*c];for(const q of[-1,1]){const h=ry+q*PI/2;for(const z of[-30,30]){const[a,b]=W(q*9.2,z);DSS_T.push([a,y-.55,b,h,'당산역  Dangsan','#ffffff',13])}const[a,b]=W(q*10.35,0);DSS_T.push([a,g+4.1,b,h,'2호선 당산역 237','#1f7a40',8])}
  DSS_E.push(...[-1,1].map(q=>{const[x,z]=W(q*11,0);return{k:'당산',n:'당산',x,z,h:ry+q*PI/2}}));XF=null;DSS_T.L=['당산철교',...off(e,(r0+r1)/2,0).slice(0,2)]}
 const r={e,o:0,a:6,b:L-6,Y,t:[],c:0x22a34a,sep:2.15,st:DSS,by:E.find(e=>e.nm=='양화대교')};RAILS.push(r)}
