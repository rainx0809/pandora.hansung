/* ───────── 가좌역 (경의중앙선) ─────────  (07-buildings.js의 블록이 이어진다. 자리는 05a-gajwa.js)
   수색로와 나란한 지상 철길. 4번 출구 광장: 줄무늬 벽돌 바닥, 말뚝, 자전거 대여소, 바위 비탈과 붉은 벽돌담, 유리 지붕 출입구.
   실제로는 땅속 통로로 승강장에 가지만, 게임에서는 출입구 안 계단으로 바로 올라간다. 선로는 넷으로 줄였다 */
{const{L,Y,hn,hs,P,loc,ry,e}=GJ,pt=(s,x=0,y=Y,r=0)=>{const p=P(s,x,0);setP(p[0],y,p[2],ry+r);return p},end=()=>{XF=null},
  RK=new T.SphereGeometry(1,6,4),G=3.55,PA=40,PB=140,/* 불광천이 지나는 서쪽 끝은 비운다 */W0=17,TR4=[2.15,-2.15,-11.4,-15.4],N=[sin(ry),cos(ry)],K1=[88,103,118],XI=10,XO=15.7,PY=Y+1.05,
  flat=(s0,s1,x0,x1,y,c,m='flat',uv)=>{const q=[P(s0,x0,y),P(s1,x0,y),P(s1,x1,y),P(s0,x1,y)];chunk(q[0][0],q[0][2]);B[m].poly(q,[0,1,0],col(c),uv)},
  clr=f=>{for(const D of TR)for(let i=D.length;i--;)if(f(...loc(D[i][0],D[i][1]))){const t=D[i];D.splice(i,1);const q=cells.get(floor(t[0]/24)+floor(t[1]/24)*1000);if(q)for(let j=q.length;j--;)if(abs(q[j].x-t[0])<.05&&abs(q[j].z-t[1])<.05&&q[j].a<.4)q.splice(j,1)}};
 // 홍제천 위 다리 구간
 let b0=1e9,b1=0;for(let s=150;s<240;s+=.5)for(let x=-hs;x<=hn;x+=2){const p=P(s,x,0);if(hgt(p[0],p[2])<Y-1.75){b0=min(b0,s-1);b1=max(b1,s+1)}}
 const inB=s=>s>b0&&s<b1;
 {const p=P(86,17.5,0);level(p[0],p[2],15,128,ry,G)}
 clr((s,x)=>s>W0-6&&s<L+8&&x>-hs-2.5&&x<hn+2.5||s>22&&s<152&&x>hn-1&&x<25);
 // ── 둑과 다리 ──
 const gs=HQ?4:6;for(let s=W0;s<L-.01;){let t=min(L,s+gs);for(const b of[b0,b1])if(b>s+.01&&b<t-.01)t=b;const m=(s+t)/2,l=t-s,br=inB(m);
  pt(m,-4.2);if(br){B.conc.box(0,-1.3,0,hn+hs,1.3,l+.02,0xa9a69c,0,12);B.flat.poly([[-13.8,-1.3,-l/2],[13.8,-1.3,-l/2],[13.8,-1.3,l/2],[-13.8,-1.3,l/2]],[0,-1,0],col(0x77746c));for(const q of[-1,1]){B.flat.box(q*13.7,0,0,.2,1.1,l+.02,0x6f8f86);B.flat.box(q*13.9,-1.35,0,.3,1.6,l+.02,0xbdb9ae)}}
  else for(const q of[-1,1]){const p=P(m,q>0?hn:-hs,0),g=min(terr(p[0],p[2]),G)-1.2-Y;B.conc.box(q*13.65,g,0,.3,-g,l+.02,0xb0aca0,0,12);B.flat.box(q*13.7,-.05,0,.45,.14,l+.02,0xc4c0b4)}end();
  flat(s,t,-hs,hn,Y,0x5a544c);s=t}
 for(const x of TR4){for(let s=W0+1;s<L-1;s+=24){const t=min(s+24,L-1);pt((s+t)/2,x);for(const k of[-.75,.75])B.paint.box(k,.1,0,.12,.14,t-s,0xa9b0b4);for(const[h,w]of[[5.1,.04],[5.9,.05]])B.flat.box(0,h,0,w,w,t-s,0x2a2c2e);end()}for(let s=W0+1;s<L-1;s+=HQ?1.2:2.6){pt(s,x);B.flat.box(0,0,0,2.5,.1,.3,0x8d877c);end()}}
 // 전철주
 for(let s=40;s<L-10;s+=26){if(s>PA-3&&s<PB+3){pt(s,-10);B.flat.box(0,0,0,.3,8,.3,0x8b9296);for(const[y,a,b]of[[6.6,-6.4,13],[7.6,-6.4,13]])B.flat.box((a+b)/2,y,0,b-a,.14,.16,0x8b9296);end()}else{pt(s);for(const x of[9,-17.4])B.flat.box(x,0,0,.3,8,.3,0x8b9296);for(const y of[6.6,7.6])B.flat.box(-4.2,y,0,26.6,.14,.16,0x8b9296);end()}}
 // 다리 기둥: 물 가운데에만
 for(const s of[lerp(b0,b1,.36),lerp(b0,b1,.66)]){for(const x of[5,-4,-13]){const p=P(s,x,0),g=terr(p[0],p[2]),h=hgt(p[0],p[2]);if(occ[gi(p[0],p[2])]!=2)continue;pt(s,x);B.conc.box(0,-9,0,1.2,7.8,3,0xa9a69c,0,12);addCol(0,0,1.2,3,-.5);end()}}
 // 자리와 걸을 수 있는 윗면
 for(let s=W0;s<L;s+=1)for(let x=-hs-1;x<=hn+1;x++){const p=P(s,x,0),k=gi(p[0],p[2]);if(!GK[k]&&!inB(s)&&occ[k]!=1)occ[k]=1}
 {const seen=new Set();for(let s=W0;s<L;s+=.8)for(let x=-hs+.4;x<=XO+.4;x+=.8){const p=P(s,x,0),k=gi(p[0],p[2]);if(seen.has(k))continue;seen.add(k);const[u,v]=loc((k%GW)*GC-MX,floor(k/GW)*GC-MZ);
  if(v<hn&&v>-hs){deck.set(k,u>PA&&u<PB&&abs(v)>3.6&&v>-9.4?PY:Y)}
  else if(v>=hn&&v<XO+.9&&u>K1[0]-.5&&u<K1[2]+1)deck.set(k,G+(PY-G)*clamp((K1[2]-.8-u)/(K1[2]-K1[1]-1.2),0,1))}}
 for(let s=20;s<152;s++)for(let x=hn+1;x<27;x++){const p=P(s,x,0),k=gi(p[0],p[2]);if(!GK[k])occ[k]=s>K1[0]-1&&s<K1[2]+1&&x<XO+1?1:3}
 const sol=(s0,s1,x0,x1,top,up=0)=>{const n=max(1,Math.round((s1-s0)/9)),l=(s1-s0)/n;for(let i=0;i<n;i++){pt(s0+(i+.5)*l,(x0+x1)/2,up?top[0]:0);colUp=up;addCol(0,0,x1-x0,l+.3,up?top[1]:top);colUp=0;end()}};
 sol(W0,b0,-hs,hn,Y-.3);sol(b1,L,-hs,hn,Y-.3);sol(W0,L,-hs-.1,-hs+.1,[Y,1.6],1);for(const[a,b]of[[W0,K1[0]+2],[K1[0]+11,L]])sol(a,b,hn-.15,hn+.1,[Y,2.6],1);
 // 울타리: 승강장 구간은 회색 담, 나머지는 초록 철망
 for(let s=W0+1;s<L-1;s+=2.5){if(inB(s)||s>K1[0]&&s<K1[2])continue;const pf=s>PA-2&&s<PB;pt(s);B.flat.box(hn,0,0,.08,pf?2.1:1.5,.08,0x6a7a6a);if(!pf)for(const y of[.5,1.4])B.flat.box(hn,y,0,.05,.05,2.5,0x7f9a80);B.flat.box(-hs,0,0,.08,1.5,.08,0x6a7a6a);for(const y of[.5,1.4])B.flat.box(-hs,y,0,.05,.05,2.5,0x7f9a80);end()}
 // ── 승강장 둘과 검은 지붕 ──
 for(let s=PA;s<PB-.1;s+=6){const l=min(6,PB-s),k=Math.round((s-PA)/6);pt(s+l/2);for(const q of[1,-1]){const x=q*6.55;B.flat.box(x,-.05,0,5.5,1.1,l+.02,0xb5b0a4);B.flat.flat(x,1.07,0,5.5,l+.02,0xa09b90);B.neon.box(q*4.35,1.06,0,.28,.03,l,0xd9a92c);B.flat.box(q*3.86,1,0,.14,.08,l,0xe9e6dd);
   // 안전문
   B.glass.box(q*4.05,1.06,0,.07,1.5,l*.96,0xbcd4da,0,12);B.flat.box(q*4.05,2.56,0,.16,.16,l+.02,0xdadedd);for(const z of[-l/2,0])B.flat.box(q*4.05,1.06,z,.18,1.5,.14,0x5fae94);
   // 지붕
   B.flat.box(q*7.6,1.05,0,.26,3.5,.26,0x3a3f44);B.flat.box(q*6.5,4.4,0,5.8,.2,.24,0x3a3f44);B.flat.box(q*6.55,4.62,0,6.7,.3,l+.02,0x2b2e33);B.flat.box(q*3.25,4.45,0,.2,.55,l+.02,0x23262a);B.flat.box(q*9.85,4.45,0,.2,.55,l+.02,0x23262a);B.flat.poly([[q*6.55-3.3,4.6,-l/2],[q*6.55+3.3,4.6,-l/2],[q*6.55+3.3,4.6,l/2],[q*6.55-3.3,4.6,l/2]],[0,-1,0],col(0x8f9496));B.neon.box(q*6,4.5,0,.16,.07,l*.8,0xffffff);
   if(k%2){B.flat.box(q*8.5,1.45,1,.5,.08,2.2,0xa67c4e);for(const z of[.2,1.8])B.flat.box(q*8.5,1.05,z,.4,.4,.08,0x3a4046)}}end();
  for(const q of[1,-1]){pt(s+l/2,0,PY);colUp=1;addCol(q*4.05,0,.2,l,2.7);colUp=0;end()}}
 for(const s of[PA,PB])for(const q of[1,-1]){pt(s,q*6.5,PY);for(let i=-3;i<=3;i++)B.flat.box(i*.85,0,0,.07,1.15,.07,0xc9d1d6);for(const y of[.5,1.1])B.flat.box(0,y,0,5.3,.07,.07,0xe0b32e);colUp=1;addCol(0,0,5.4,.3,2.5);colUp=0;end()}
 // 역 이름판 (양쪽 승강장)
 for(const s of[56,124])for(const q of[1,-1]){const p=P(s,q*9.3,0);pt(s,q*9.3,PY);B.flat.box(0,1.15,0,.1,1.1,5,0x20583f);end();BIG.push([p[0]-q*N[1]*0-q*sin(ry+PI/2)*.1,PY+1.72,p[2]-q*cos(ry+PI/2)*.1,ry-q*PI/2,'가좌','#ffffffff',2.2])}
 // ── 4번 출구: 콘크리트 받침 위의 긴 유리 집. 동쪽으로 열려 있다 ──
 {const[a,c,d]=K1,w=XO-XI,xm=(XO+XI)/2,n=touch?9:16;
  for(let i=0;i<n;i++){const l=(d-1-c)/n,s=c+(i+.5)*l,h=G+(PY-G)*(1-(i+.5)/n);pt(s,xm,G);B.flat.box(0,-.3,0,w,h-G+.3,l+.02,i%2?0x97938a:0xa39f95);B.neon.box(0,h-G,l/2-.05,w-.6,.02,.07,0xb98a20);end()}
  pt((a+c)/2,(hn+XO)/2,G);B.flat.box(0,-.3,0,XO-hn,PY-G+.3,c-a,0xa39f95);addCol(0,0,XO-hn,c-a-.2,PY-G-.3);end();
  const roof=s=>PY+2.5+(s-a)/(d-a)*.9;
  for(let s=a;s<d;s+=3){const m=s+1.5,ry0=roof(m);for(const x of[XO,XI]){if(x==XI&&s<c-2)continue;pt(m,x,G);B.conc.box(0,-.4,0,.35,1.9,3.02,0xb9b6ad,0,12);B.glass.box(0,1.5,0,.08,ry0-G-1.5,3,0xcfe6e2,0,12);B.flat.box(0,1.45,0,.4,.1,3.02,0xd2cfc6);for(const z of[-1.5])B.flat.box(0,1.5,z,.16,ry0-G-1.5,.12,0x6d767a);B.flat.box(0,(ry0-G+1.5)/2,0,.12,.06,3,0x8b9498);end()}
   pt(m,xm,ry0);B.flat.box(0,0,0,w+2.2,.16,3.04,0x7d868a);B.glass.box(0,.17,0,w+1,.06,2.8,0x9cc0bc,0,12);B.flat.poly([[-w/2-1,-.02,-1.5],[w/2+1,-.02,-1.5],[w/2+1,-.02,1.5],[-w/2-1,-.02,1.5]],[0,-1,0],col(0xb8bdbe));B.neon.box(0,-.08,0,.2,.05,2,0xffffff);end()}
  // 서쪽 끝 벽, 앞 처마와 비스듬한 기둥
  pt(a,(hn+XO)/2,G);B.conc.box(0,-.4,0,XO-hn,3.4,.3,0xb9b6ad,0,12);B.glass.box(0,3,0,XO-hn,2.1,.08,0xcfe6e2,0,12);addCol(0,0,XO-hn,.4,6);end();
  pt(d+1.2,xm,roof(d));B.flat.box(0,.02,0,w+3,.22,3,0x6d767a);B.flat.poly([[-w/2-1.5,0,-1.5],[w/2+1.5,0,-1.5],[w/2+1.5,0,1.5],[-w/2-1.5,0,1.5]],[0,-1,0],col(0xb8bdbe));B.neon.box(0,-.06,0,w,.05,.2,0xf4f8ff);end();
  for(const q of[-1,1])for(let k=0;k<6;k++){pt(d+.1+k*.32,xm+q*(w/2+.05),G+k*(roof(d)-G)/6);B.flat.box(0,0,0,.26,(roof(d)-G)/6+.03,.3,0x6d767a);end()}
  pt(d+.2,xm,G);B.flat.box(0,3.15,0,w,.85,.12,0x1f5fa8);end();{const p=P(d+.3,xm,0);BIG.push([p[0],G+3.58,p[2],ry,'가좌역 4번 출구','#ffffffff',4.4])}
  pt(d+.3,XO+.9,G);B.flat.box(0,0,0,.16,3.4,.16,0x3a4046);B.flat.box(0,2.3,.02,1,1,.14,0x5fae94);end();{const p=P(d+.42,XO+.9,0);BIG.push([p[0],G+2.8,p[2],ry,'출구 4','#ffffffff',.85])}
  for(const x of[XI,XO])sol(x==XI?c:a,d,x-.2,x+.2,PY+2.4);
  for(const x of[XI+.45,XO-.45])for(let s=c;s<d-1;s+=2){pt(s+1,x,G+(PY-G)*(d-1-s-1)/(d-1-c));B.flat.box(0,.9,0,.06,.06,2.05,0xc9d1d6);B.flat.box(0,0,0,.05,.9,.05,0xc9d1d6);end()}}
 // ── 바위 비탈, 붉은 벽돌담 (출구 동쪽은 담, 서쪽은 회색 담과 걸개) ──
 for(let s=24;s<149;s+=touch?2.4:1.5){if(s>K1[0]-1.5&&s<K1[2]+2.5)continue;for(let r=0;r<2;r++){const i=s*3.1+r*7,p=P(s+hs2(i,3)*.8,hn+.7+r*1.2+hs2(i,4)*.3,0);chunk(p[0],p[2]);const k=.55+hs2(i,5)*.45;B.flat.geo(RK,p[0],G+.15+(1-r)*.55,p[2],[0x8b8c86,0x77787a,0x9a978c][floor(hs2(i,6)*3)],k*1.1,k*.75,k);if(hs2(i,7)<.4)B.flat.geo(SPH,p[0],G+.9-r*.4,p[2],0x5f8a3c,.5,.4,.5)}}
 sol(23,K1[0]-1,hn,hn+2.2,G+1.2);sol(K1[2]+2,150,hn,hn+2.2,G+1.2);
 for(let s=K1[2]+.5;s<148;s+=6){pt(s+3,hn+.25,Y);B.bk.box(0,-.2,0,.35,1.5,6.02,0xe0836a,0,1.76);B.flat.box(0,1.3,0,.5,.12,6.04,0xb9a99a);end()}
 for(let s=24;s<K1[0]-.5;s+=6){const l=min(6,K1[0]-s);pt(s+l/2,hn+.25,Y);B.conc.box(0,-.2,0,.2,2.2,l+.02,0xb4b2aa,0,12);end()}
 {const s=75,p=P(s,hn+.5,0);pt(s,hn+.42,Y);B.flat.box(0,.45,0,.05,1.15,10,0xf4f4f0);end();BIG.push([p[0],Y+1.03,p[2],ry+PI/2,'이곳은 금연 구역입니다','#c03030ff',8])}
 // ── 광장: 줄무늬 벽돌 바닥 ──
 {const C=[0xa85c4c,0xc7a67c,0xa85c4c,0xb06a58,0xcdb088];for(let s=22,i=0;s<150;i++){const l=[7,4.5,6,3,5][i%5],t=min(s<118?118:150,s+l);for(const[a,b,x0]of s<K1[0]-1&&t>K1[0]-1?[[s,K1[0]-1,hn],[K1[0]-1,t,XO]]:[[s,t,s<K1[0]-1||s>=K1[2]?hn:XO]]){for(let x=x0;x<25.5;x+=3){const x1=min(x+3,25.5),p=P((a+b)/2,(x+x1)/2,0);if(GK[gi(p[0],p[2])])continue;flat(a,b,x,x1,G+.05,C[i%5],'walk',[[a/2,x/2],[b/2,x/2],[b/2,x1/2],[a/2,x1/2]])}}s=t}
  for(let s=27;s<150;s+=3.4)if(s<84||s>121){const p=pt(s,17.6,G);B.paint.box(0,0,0,.2,.95,.2,0xb9bcbe);B.flat.box(0,.95,0,.22,.05,.22,0x8a8e90);addCol(0,0,.24,.24,1);end()}}
 // 자전거: 대여소는 초록 바퀴의 흰 자전거, 옆에는 아무렇게나 세운 자전거
 {const W=new T.TorusGeometry(.33,.035,4,touch?8:12),bike=(s,x,a,c,c2)=>{pt(s,x,G+.05,a);for(const z of[-.52,.52])B.flat.geo(W,z,.34,0,c2);B.paint.box(0,.5,0,.95,.06,.05,c);B.paint.box(-.2,.5,0,.05,.42,.05,c);B.paint.box(.42,.5,0,.05,.5,.05,c);B.flat.box(-.2,.92,0,.28,.07,.15,0x1c1d20);B.flat.box(.42,1,0,.06,.05,.5,0x1c1d20);B.flat.box(.66,.75,0,.3,.24,.3,c2==0x2f9a5a?0xe9ecea:0x3a3f44);end()};
  const p=P(70,22,0);later(p[0],p[2],0,G,()=>{XF=null;for(let i=0;i<(touch?14:30);i++){const s=40+i*(touch?3:1.4);if(s>K1[0]-4)break;bike(s,22.3,.12*(i%3-1),0xf1f3f2,0x2f9a5a);pt(s,23.2,G);B.flat.box(0,0,0,.14,.7,.1,0x2f9a5a);end()}
   for(let i=0;i<9;i++)bike(117+i*1.3,22+(i%2)*.7,.4*(i%4-1.5),[0xd98fa0,0x23262a,0x3a6fb0,0xe0c02a][i%4],0x1c1d20);
   pt(64,23.6,G);B.flat.box(0,0,0,.5,2.2,.16,0xf4f6f4);B.flat.box(0,1.5,.02,.44,.5,.16,0x2f9a5a);end()});
  sol(39,K1[0]-5,21.4,23.3,G+1);BIG.push([...(q=>[q[0],G+2.45,q[2]])(P(63,24.6,0)),ry+PI/2,'자전거 대여소','#2f9a5aff',2.4])}
 // 길가 난간, 전봇대와 전선, 방범 카메라, 가로등
 {const X=24.6;for(let s=40;s<84;s+=2.4){pt(s,X,G);B.flat.box(0,.15,0,.05,.9,.05,0xb9bcbe);for(const y of[.35,1.02])B.flat.box(0,y,0,.05,.05,2.4,0xb9bcbe);if(hs2(s,2)<.6)B.flat.geo(SPH,0,.15,.6,0x6a9040,.35,.3,.6);end()}
  const PL=[30,58,86,114,141];for(const s of PL){const p=P(s,X,0);if(GK[gi(p[0],p[2])]==2)continue;pt(s,X,G);B.conc.geo(new T.CylinderGeometry(.17,.24,11,8),0,5.5,0,0xa29e94);for(let k=0;k<4;k++)B.flat.box(0,.5+k*.42,0,.5,.21,.5,k%2?0x1c1d20:0xf0c020);B.flat.box(-.5,7,0,.7,1.5,.6,0xc9c5b4);B.flat.box(0,10.2,0,.12,.12,2.4,0x6d767a);B.flat.box(0,9.3,0,.12,.12,1.8,0x6d767a);addCol(0,0,.5,.5,10);end()}
  for(let i=1;i<PL.length;i++)for(const[y,o]of[[10.3,1],[10.3,-1],[9.4,.7],[8.5,0]]){const a=PL[i-1],b=PL[i],M=(a+b)/2,f=u=>y-.7*(1-(2*(u-a)/(b-a)-1)**2);for(let k=0;k<4;k++){const u=lerp(a,b,k/4),v=lerp(a,b,(k+1)/4),A=P(u,X+o*.05,f(u)),C=P(v,X+o*.05,f(v));chunk(A[0],A[2]);B.flat.poly([A,C,[C[0],C[1]+.05,C[2]],[A[0],A[1]+.05,A[2]]],[N[1],0,-N[0]],col(0x1c1d20));B.flat.poly([C,A,[A[0],A[1]+.05,A[2]],[C[0],C[1]+.05,C[2]]],[-N[1],0,N[0]],col(0x1c1d20))}}
  pt(147,22.5,G);B.flat.box(0,0,0,.3,5.6,.3,0xe8b820);B.flat.box(0,5.3,-2.2,.16,.16,4.6,0xe8b820);B.flat.box(0,4.35,-1.6,.06,.7,2.2,0xe8b820);B.flat.geo(SPH,0,5,-4.3,0xf4f4f4,.24,.3,.24);B.flat.box(.3,1.2,0,.5,1,.7,0x3a3f44);addCol(0,0,.4,.4,5);end();{const p=P(145.4,22.56,0);BIG.push([p[0],G+4.7,p[2],ry+PI/2,'방범용 CCTV 작동 중','#20242aff',2])}
  for(const s of[48,78]){pt(s,14.5,G);B.flat.box(0,0,0,.14,4.6,.14,0x9aa0a2);B.neon.box(0,4.6,0,.6,.14,.6,0xfff0cc);addCol(0,0,.2,.2,4);end()}
  for(const[s,x]of[[34,20],[72,19.6],[106,21.5],[130,21.8]]){const p=P(s,x,0);tree(p[0],p[2],1.15,1)}}
 // ── 양 끝 굴 ──
 for(const[s,d]of[[W0+3,1],[L-3,-1]]){const p=pt(s,-4.2,Y,d>0?0:PI),g=terr(p[0],p[2])-Y;for(const q of[-1,1])B.conc.box(q*14.6,g-2,0,2,12-g,13,0xaaa595,0,12);B.flat.box(0,7.9,0,31.4,1.5,13.4,0x9f9887);B.flat.box(0,-.4,-5.9,27.4,8.4,.6,0x08090a);B.flat.flat(0,9.42,0,30.8,12.8,0x55702f);for(const q of[-1,1])B.neon.box(q*13.5,5,0,.06,.12,11,0xffe2a6);end();pt(s,-4.2,Y+.1);colUp=1;addCol(0,0,31.4,13.4,9);colUp=0;end();pt(s,-4.2,0);addCol(0,0,31.4,13.4,Y-.5);end()}
 for(const s of[W0+3,L-3])for(let x=-20;x<=12;x++)for(let t=-6;t<=6;t++){const p=P(s+t,x,0),k=gi(p[0],p[2]);if(!GK[k])occ[k]=1}
 RAILS.push({e,o:0,a:W0+5,b:L-5,Y:()=>Y+.05,t:[],c:0x4b49b4,sep:-2.15,st:(PA+PB)/2,n:touch?4:5});
 {const p=P(K1[2]+3,13,0);window.GJW={ent:{k:'가좌',x:p[0],z:p[2],n:'가좌',h:ry},b0,b1,G,PY,K1,PA,PB};LMK.push(['가좌역',p[0],p[2]]);const c=P(125,18,0);CROWD.push({x:c[0],z:c[2],s:sin(ry),c:cos(ry),a:3,b:9,n:touch?4:8})}}
