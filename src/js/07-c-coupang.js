/* ───────── 쿠팡 물류센터 (송파구 장지동, 서울복합물류단지) ─────────  (07-buildings.js의 블록이 이어진다)
   한 덩이로 이어진 A~D동, 그 남쪽에 붙은 회전 램프 두 개, 북서쪽에 따로 선 E동과 F동. 트럭은 램프를 돌아 층마다 올라가 도크에 댄다.
   윤곽과 방향, 둘레 길은 OpenStreetMap(가로 배율 .3). 쿠팡이 쓰는 곳(E동 송파1·2캠프와 풀필먼트, D동 송파3·4캠프)은 공개된 안내를 따랐고,
   외벽 생김새와 안쪽 통로 자리는 어림이다. 실제로는 지하 1층인 캠프를 걸어 들어갈 수 있게 1층에 두었다.
   길은 04-geography.js의 물류단지안길 (tools/roads/coupang.json). u: 긴 쪽(동북동) +, v: 남남동 + */
{const RY=.5236,C=cos(RY),S=sin(RY),X=2818,Z=2260,W=(u,v)=>[X+u*C+v*S,Z-u*S+v*C],L2=(x,z)=>[(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C],P0=5.5,F=4,TOP=P0*F;
 let ym=0,yn=0;for(const e of E)if(e.nm=='물류단지안길')for(let s=12;s<e.L-12;s+=6){ym+=roadY(e,s);yn++}
 const Y=ym/yn+.12;level(...W(-12,-1),112,82,RY,Y);level(...W(-42,-81),50,42,RY,Y);level(...W(-46,55),40,38,RY,Y);
 const lt=(u,v,ry,fn,y=Y)=>{const[x,z]=W(u,v);later(x,z,RY+ry,y,fn)},cl=(u,v,w,d,h,y=0,up=0,ry=0)=>{const[x,z]=W(u,v);setP(x,Y+y,z,RY+ry);colUp=up;addCol(0,0,w,d,h);colUp=0;XF=null},
  mk=(u0,u1,v0,v1,o)=>{for(let u=u0;u<=u1;u++)for(let v=v0;v<=v1;v++){const k=gi(...W(u,v));if(!GK[k])occ[k]=o}},mp=(u0,u1,v0,v1)=>mapB.push([...W((u0+u1)/2,(v0+v1)/2),u1-u0,v1-v0,RY]),
  tx=(u,v,y,w,h,ry,fn,lit=1)=>{const[x,z]=W(u,v);later(x,z,0,0,()=>label(w,h,x+sin(RY+ry)*.05,Y+y,z+cos(RY+ry)*.05,RY+ry,fn,lit,1))},
  st=(x,y,z,w,h,d,c)=>B.flat.box(x,y,z,w,h,d,c),dn=(m,x,y,z,w,d,c)=>B[m].poly([[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],[0,-1,0],col(c)),
  up=(x,y,z,w,d,c)=>B.flat.poly([[x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2]],[0,1,0],col(c));
 const W1=0xb9bdbd,W2=0xa2a9ab,W3=0x7f888c,DK=0x3a4147,BL=0x2f6fa8,CO=0xa9a8a2,AS=0x53565a,YL=0xe0b32e;
 // ── 램프와 층 바닥의 높이 ── 램프는 반지름 4.2~10.6, 동(서)쪽 끝에서 통로와 만나고 한 바퀴에 한 층을 오른다
 const DR=[[-16,1],[14,-1]],CV=25,R0=4.2,R1=10.6,PF=1.17,TW6=PI*2,rh=p=>P0*clamp((p-PF)/(TW6-PF),0,1);
 const surf=(u,v,f)=>{if(u<-56||u>41||v<-38||v>37)return;
  let ring=0;if(v>13)for(const[cu,s]of DR){const a=(u-cu)*s,b=CV-v,r=hypot(a,b);if(r<R1+.3&&r>R0-.6){ring=1;let p=atan2(b,a);if(p<0)p+=TW6;for(let n=0;n<F;n++)if(n||p>PF)f(n*P0+rh(p));if(p<PF+.1)f(TOP)}}
  if(!ring&&v>-7&&v<CV+.2)for(const[cu,s]of DR){const a=(u-cu)*s;if(a>R0-.3&&a<R1+.3)for(let n=1;n<=F;n++)f(n*P0)}
  if(v<=14.2&&(u<=28||v>-28&&v<3))f(TOP);
  if(v>-18.2&&v<-5.8&&u>-54.2&&u<26.2)for(let n=1;n<F;n++)f(n*P0)};
 CPK=(x,z,y)=>{if(abs(x-X)>75||abs(z-Z)>75||y===undefined)return null;const[u,v]=L2(x,z);let b=null;surf(u,v,h=>{if(h>.02&&Y+h<=y+.8&&(b===null||h>b))b=h});return b===null||y-Y-b>P0+1.5&&b<TOP?null:Y+b};
 CPT=(x,z,y)=>{if(abs(x-X)>75||abs(z-Z)>75||y>Y+TOP)return null;const[u,v]=L2(x,z);let b=null;surf(u,v,h=>{if(Y+h>y+2&&(b===null||h<b))b=h});return b===null?null:Y+b-.65};CPK.W=W;
 // ── 자리 ──
 mk(-64,46,-39,42,3);mk(-64,-20,-79,-56,3);mk(-64,-14,-101,-79,3);mk(-64,-28,35,74,4);mk(28,48,-36,38,4);mk(-56,28,-38,14,1);mk(28,41,-28,3,1);mk(-27,25,14,36,1);mk(-63,-22,-78,-62,1);mk(-61,-16,-100,-84,1);mk(-61,-44,37,52,1);mk(-62,-30,60,72,1);
 mp(-56,28,-38,14);mp(28,41,-28,3);mp(-27,-5,14,36);mp(3,25,14,36);mp(-63,-22,-78,-62);mp(-61,-16,-100,-84);mp(-61,-44,37,52);mp(-62,-30,60,72);
 // ── 마당 바닥 ── 찻길로 보이는 곳은 모두 차가 드나든다
 lt(0,0,0,()=>{XF=null;const g=3.5;for(let u=-64;u<48;u+=g)for(let v=-100;v<74;v+=g){const Q=[[u,v],[u,v+g],[u+g,v+g],[u+g,v]].map(p=>W(...p)),m=u+g/2,n=v+g/2;if(Q.some(p=>GK[gi(...p)]==2)||n>42&&m>-28||n>-57&&n<-38||m>45&&n>18)continue;
   const a=n>13&&n<43&&m>-16&&m<14||n<-56&&n>-63&&m<-18||n<-78&&n>-84.5&&m<-14||m<-55&&n<15&&n>-39||n<15&&n>-39&&m<42;chunk(...Q[0]);B.flat.poly(Q.map(p=>[p[0],hgt(...p)+.05,p[1]]),[0,1,0],col(a?[AS,0x505357,0x56595d][floor(hs2(floor(u/7),floor(v/7))*3)]:[0x46552a,0x4c5a2b,0x3f4d26][floor(hs2(floor(u/7),floor(v/7))*3)]))}});
 /* 창고 벽 한 면: 밝은 판 벽에 층마다 가로 창 띠, 세로 기둥, 아래에는 도크 문. l 너비, z 벽면, o.dk 도크 문 수, o.y0 시작 높이 */
 const shut=(x,y,z,w,h,n,open)=>{B.flat.box(x,y+h,z-.05,w+.5,.55,.5,DK);if(open)return;B.flat.box(x,y,z-.02,w,h,.12,0xb9bfc2);if(!touch)for(let k=1;k<7;k++)B.flat.box(x,y+k*h/7,z+.04,w,.05,.03,0x8e9599);for(const q of[-1,1]){B.flat.box(x+q*(w/2+.14),y,z+.08,.28,h,.3,0x2b2f33);B.flat.box(x+q*(w/2-.3),y+.25,z+.2,.32,.5,.3,0x1c1e20)}};
 const face=(l,z,o={})=>{const{y0=0,F2=F,dk=0,cap=1.4}=o,h=F2*P0,n=max(2,Math.round(l/6));
  B.flat.wall(0,y0,z,l,h,0,W1);for(let f=0;f<F2;f++){const y=y0+f*P0;if(f||!dk){B.glassB.wall(0,y+1.9,z+.03,l-1.2,1.7,0,0x5c7686,[[0,0],[l/5,0],[l/5,.35],[0,.35]]);st(0,y+1.55,z+.1,l-.6,.35,.35,W3)}st(0,y+P0-1,z+.06,l,.9,.28,f==F2-1?BL:W2)}
  for(let k=0;k<=n;k++)st(-l/2+k*l/n,y0,z+.12,.55,h,.4,W2);st(0,y0+h-.1,z-.2,l+.5,cap,.7,W1);st(0,y0+h+cap-.15,z-.2,l+.6,.25,.9,W3);
  if(dk){const w=l/dk;for(let k=0;k<dk;k++)shut(-l/2+(k+.5)*w,y0,z+.12,min(3.4,w-1.1),3.7);B.flat.box(0,y0+4.35,z+1.3,l-1,.18,2.6,0xd5d9da);B.neon.box(0,y0+4.22,z+1.2,l-3,.08,.12,0xfff3d8)}};
 // ── A~D동 ──
 const bk=(u0,u1,v0,v1)=>cl((u0+u1)/2,(v0+v1)/2,u1-u0,v1-v0,TOP-.25);
 const gap=DR.map(([c,s])=>[c+s*R0,c+s*R1].sort((a,b)=>a-b)),[g1,g2]=gap; // 남쪽으로 뚫린 두 통로
 bk(-56,28,-38,-18);bk(-56,g1[0],-6,14);bk(g1[1],g2[0],-6,14);bk(g2[1],28,-6,14);bk(-56,-54,-18,-6);bk(26,41,-28,3);
 lt(-14,-38,PI,()=>face(84,0,{dk:touch?8:14}));lt(-56,-12,-PI/2,()=>face(52,0));
 for(const[a,b]of[[-56,g1[0]],[g1[1],g2[0]],[g2[1],28]])lt((a+b)/2,14,0,()=>face(b-a,0,{dk:b-a>12?floor((b-a)/6):0}));
 lt(28,8.5,PI/2,()=>face(11,0));lt(28,-33,PI/2,()=>face(10,0));lt(41,-12.5,PI/2,()=>face(31,0,{dk:5}));lt(34.5,3,0,()=>face(13,0));lt(34.5,-28,PI,()=>face(13,0));
 // 옥상: 차가 올라가 대는 주차장
 lt(-14,-12,0,()=>{up(0,TOP-.02,0,84,52,0x55585a);for(const z of[-22,-12,10])for(let i=0;i<24;i++)B.flat.box(-36+i*3,TOP,z,.1,.02,4.6,0xe9e9e4);for(const[x,z]of[[-30,0],[0,0],[24,0]]){st(x,TOP,z,6,2.6,4,W2);st(x,TOP+2.6,z,6.4,.25,4.4,W3);for(let k=0;k<3;k++)B.flat.box(x-2+k*2,TOP+2.85,z,1.3,1,1.6,0x9aa3a8)}});
 lt(34.5,-12.5,0,()=>up(0,TOP-.02,0,13,31,0x55585a));for(const u of[-44,-14,10])cl(u,-12,6,4,2.8,TOP,1);
 {const q=(u,v,w,d)=>cl(u,v,w,d,1.5,TOP,1);q(-14,-37.8,84,.5);q(-55.8,-12,.5,52);q(34.5,-27.8,13,.5);q(40.8,-12.5,.5,31);q(34.5,2.8,13,.5);q(27.8,-33,.5,10);q(27.8,8.5,.5,11);for(const[a,b]of[[-56,g1[0]],[g1[1],g2[0]],[g2[1],28]])q((a+b)/2,13.8,b-a,.5)}
 // 층마다 지나는 트럭 통로: 양쪽으로 도크가 늘어선다
 const lamp=(x,y,z,w,d)=>{B.neon.box(x,y,z,w,.08,d,0xf6fbff)};
 for(let n=0;n<F;n++)for(let c=0;c<4;c++)lt(-44+c*20,-12,0,()=>{const y=n*P0,t=y+P0-.45;
   up(0,y+.03,0,20,12,n?0x6d6f70:0x66686a);if(n)dn('flat',0,y-.42,0,20,12,0xb3b4b0);if(n==F-1)dn('flat',0,t,0,20,12,0xb3b4b0);for(const z of[-3,3])lamp(0,t-.12,z,7,.16);B.glow.flat(0,y+.06,0,18,11,0xbfd0dc);
   for(let k=0;k<5;k++)B.flat.box(-8+k*4,y+.04,0,1.8,.01,.14,0xe9e9e4);for(let k=0;k<3;k++)st(-10+k*10,t-.5,0,.5,.5,12,0x9c9d99);
   for(const q of[-1,1]){sub(0,q*6,q>0?PI:0,()=>{for(let k=0;k<4;k++){const u=(-7.5+k*5)*q,U=-44+c*20+(q>0?-u:u);if(q>0&&gap.some(g=>U>g[0]-2.5&&U<g[1]+2.5)){continue}st(u,y,.02,5,P0-.4,.1,W2);shut(u,y,.14,3.3,3.5);B.flat.box(u,y+4.15,.3,1.1,.55,.06,BL);for(const e of[-1,1])B.flat.box(u+e*2,y+.05,1.9,.12,.01,3.4,YL)}})}});
 for(const u of[-54,26])lt(u,-12,u<0?PI/2:-PI/2,()=>{for(let n=0;n<F;n++){st(0,n*P0,.05,12,P0-.4,.1,W2);for(let k=0;k<8;k++)B.flat.box(-5.2+k*1.5,n*P0+.5,.12,.75,.8,.04,k%2?0x24272a:YL)}});
 // 램프로 나가는 가로 통로
 DR.forEach(([cu,s],i)=>{const[a,b]=gap[i],m=(a+b)/2;lt(m,4,0,()=>{for(let n=0;n<F;n++){const y=n*P0;up(0,y+.03,0,R1-R0,20,n?0x6d6f70:0x66686a);if(n)dn('flat',0,y-.42,0,R1-R0,20,0xb3b4b0);lamp(0,y+P0-.55,0,.16,12);B.glow.flat(0,y+.06,0,6,18,0xbfd0dc);for(const q of[-1,1]){st(q*3.16,y,0,.1,P0-.4,20,W2);B.flat.box(q*3.08,y+.5,0,.05,.35,19.6,YL)}st(0,y+P0-.95,10.05,R1-R0,.95,.5,n==F-1?BL:W2);for(let k=0;k<4;k++)B.flat.box(0,y+.04,-7+k*5,.14,.01,2,0xe9e9e4)}dn('flat',0,TOP-.42,0,R1-R0,20,0xb3b4b0)});
  // 통로가 램프에 닿는 다리
  lt(m,19.5,0,()=>{for(let n=1;n<=F;n++){const y=n*P0;up(0,y,0,R1-R0,11.4,0x77797a);dn('flat',0,y-.42,0,R1-R0,11.4,0xa9aaa6);st(s*(R1-R0)/2,y-.42,0,.3,1.5,11.4,CO);st(-s*(R1-R0)/2,y-.42,-4.4,.3,1.5,2.4,CO)}});
  cl(cu+s*(R1+.15),19.5,.4,11.4,TOP-3,5.2,1);cl(cu+s*R0,15,.4,1.8,TOP-3,5.2,1);
  // 나선 바닥과 난간
  lt(cu,CV,0,()=>{const N=touch?28:44,pt=(r,p,y)=>[s*r*cos(p),y,-r*sin(p)];
   const seg=(p0,p1,h0,h1)=>{const q=(r,y0,y1)=>[pt(r,p0,h0+y0),pt(r,p1,h1+y0),pt(r,p1,h1+y1),pt(r,p0,h0+y1)],nv=(k,p)=>[k*s*cos(p),0,-k*sin(p)];const t=[pt(R0,p0,h0),pt(R1,p0,h0),pt(R1,p1,h1),pt(R0,p1,h1)],b=t.map(v=>[v[0],v[1]-.38,v[2]]);B.flat.poly(t,[0,1,0],col(0x737577));B.flat.poly(b,[0,-1,0],col(0xa9aaa6));
    const m=(p0+p1)/2;if(p1>PF+.02)for(const[r,k,c]of[[R1,-1,0xb5b6b1],[R1+.28,1,CO]])B.flat.poly(q(r,-.38,1.05),nv(k,m),col(c));if(p1>PF+.02){B.flat.poly([pt(R1,p0,h0+1.05),pt(R1+.28,p0,h0+1.05),pt(R1+.28,p1,h1+1.05),pt(R1,p1,h1+1.05)],[0,1,0],col(W1));B.flat.poly(q(R1-.02,.4,.62),nv(-1,m),col(YL))}
    B.flat.poly(q(R0,-.38,1.05),nv(1,m),col(0xb5b6b1))};
   for(let n=0;n<F;n++)for(let i=0;i<N;i++){const p0=i/N*TW6,p1=(i+1)/N*TW6;if(!n&&p1<=PF)continue;seg(p0,p1,n*P0+rh(p0),n*P0+rh(p1))}for(let i=0;i<5;i++)seg(i/5*PF,(i+1)/5*PF,TOP,TOP);
   // 가운데 기둥통과 바깥 기둥
   cyl(R0-.05,R0-.05,TOP+3.4,0,-.5,0,0xbdbeb9,'flat',26);cyl(R0+.35,R0+.35,.4,0,TOP+2.9,0,BL,'flat',26);for(let i=0;i<12;i++){const p=i/12*TW6+.26;if(p<PF+.15||p>5.15)continue;const v=pt(R1+.62,p,0);cyl(.34,.34,TOP+1,v[0],-.5,v[2],W2,'flat',10)}
   sub(s*(R0+R1)/2*cos(PF+.05),-(R0+R1)/2*sin(PF+.05),-s*(PF+.05),()=>{for(let k=0;k<6;k++)B.flat.box(-2.7+k*1.08,TOP,0,1,1,.3,k%2?0xd23a2a:0xf0f0ec)})});
  for(let k=0;k<2;k++)cl(cu,CV,6.1,6.1,TOP+3,0,0,k*PI/4);
  const A=.2618,ar=p=>{const u=cu+s*(R1+.2)*cos(p),v=CV-(R1+.2)*sin(p),hi=p>5.1;cl(u,v,.4,2.95,hi?TOP-3:TOP+1,hi?5.2:0,hi?1:0,s*p)};for(let p=PF+.16;p<TW6;p+=A)ar(p);
  cl(cu+s*(R0+R1)/2*cos(PF+.1),CV-(R0+R1)/2*sin(PF+.1),6.4,.4,1.3,TOP,1,-s*PF)});
 // ── E동과 F동 ── E동 1층은 걸어 들어가는 배송 캠프
 const HU=[-60,-25],HV=[-75.5,-62.3];
 cl(-42.3,-77,41.4,2,TOP);cl(-61.6,-70,2.8,16,TOP);cl(-23.3,-70,3.4,16,TOP);cl(-42.3,-70,41.4,16,TOP-P0,P0+1,1);
 lt(-42.3,-78,PI,()=>face(41.4,0,{dk:touch?4:7}));lt(-63,-70,-PI/2,()=>face(16,0));lt(-21.6,-70,PI/2,()=>face(16,0));lt(-42.3,-62,0,()=>{face(41.4,0,{y0:P0,F2:3});st(0,4.5,0,41.4,1.1,.6,BL);for(const q of[-1,1])st(q*19,0,-.1,3.4,P0,.5,W1)});lt(-42.3,-70,0,()=>{up(0,TOP-.02,0,41.4,16,0x55585a);for(let k=0;k<5;k++)st(-16+k*8,TOP,k%2?3:-3,3.4,1.5,2.4,0xa3abaf)});
 for(let k=0;k<=7;k++){const u=HU[0]+k*5;cl(u,-62.3,.7,.7,P0);lt(u,-62.3,0,()=>{st(0,0,0,.7,4.6,.7,W2);for(let i=0;i<4;i++)B.flat.box(0,i*.3,0,.76,.15,.76,i%2?0x24272a:YL)})}
 lt(-42.5,-69,0,()=>{up(0,.07,0,35,13.4,0x8f9496);dn('flat',0,4.55,0,35,13.4,0xd4d6d3);st(0,0,-6.55,35,4.6,.1,W1);for(const q of[-1,1])st(q*17.45,0,0,.1,4.6,13.4,W1);for(let i=0;i<6;i++)for(const z of[-3.6,3])lamp(-14+i*5.6,4.4,z,3.4,.18);B.glow.flat(0,.1,0,34,13,0xdfe9f0);
  // 바닥 선
  for(let i=0;i<7;i++)for(const q of[-1,1])B.flat.box(-15+i*5+q*1.7,.08,4.4,.1,.01,3.8,YL);
  // 분류 컨베이어: 길게 도는 띠 둘과 상자
  for(const z of[-4.6,-1.8]){st(0,0,z,27,.1,.9,0x2b2f33);for(let i=0;i<14;i++)for(const q of[-1,1])B.flat.box(-13+i*2,.1,z+q*.42,.1,.75,.08,0x6d7478);B.flat.box(0,.82,z,27,.1,.95,0x1f2224);for(const q of[-1,1])B.flat.box(0,.86,z+q*.52,27,.16,.08,0x2f6fa8);for(let i=0;i<(touch?9:17);i++){const r=hs2(i,z*7|0);B.flat.box(-12.6+i*(touch?3:1.55)+r*.5,.92,z+(r-.5)*.2,.5+r*.4,.28+r*.35,.5,r<.3?0xe9e6dc:[0xb98a52,0xc79a60,0xa87c48][i%3],r*.5-.25)}}
  // 철망 롤테이너
  for(let i=0;i<(touch?6:12);i++){const x=-15.5+i*(touch?5.4:2.75),z=1.6,r=hs2(i*3,5);for(const q of[-1,1]){for(let k=0;k<5;k++){B.flat.box(x-.5+k*.25,.25,z+q*.4,.035,1.6,.035,0xaab2b6);B.flat.box(x+q*.52,.25,z-.4+k*.2,.035,1.6,.035,0xaab2b6)}}B.flat.box(x,.18,z,1.1,.08,.85,0x5b6468);for(let k=0;k<(r>.25?5:2);k++)B.flat.box(x+(k%2?.24:-.24),.26+(k>>1)*.44,z,.46,.42,.66,[0xb98a52,0xc79a60,0xa87c48,0xe9e6dc][(i+k)%4])}
  // 벽 쪽 선반과 안전 표지
  for(let i=0;i<6;i++){const x=-14.5+i*5.8;for(let k=0;k<3;k++){B.flat.box(x,.5+k*1.1,-6.1,4.6,.08,.75,0xe2782a);for(let j=0;j<4;j++)B.flat.box(x-1.7+j*1.12,.58+k*1.1,-6.1,.85,.4+hs2(i*9+j,k)*.4,.6,[0xb98a52,0xc79a60,0xa87c48][(i+j+k)%3])}for(const q of[-1,1])B.flat.box(x+q*2.3,0,-6.1,.1,3.4,.7,0x2f6fa8)}});
 cl(-42.5,-73.6,27,1,1.2);cl(-42.5,-70.8,27,1,1.2);if(!touch)cl(-42.5,-67.4,32,.9,1.8);else for(let i=0;i<6;i++)cl(-58+i*5.4,-67.4,1.1,.9,1.8);
 const[hx,hz]=W(-42.5,-64.8);CROWD.push({x:hx,z:hz,s:S,c:C,a:15,b:1,n:touch?5:11});
 cl(-38.5,-92,45,16,TOP);lt(-38.5,-100,PI,()=>face(45,0));lt(-38.5,-84,0,()=>face(45,0,{dk:touch?4:8}));lt(-61,-92,-PI/2,()=>face(16,0));lt(-16,-92,PI/2,()=>face(16,0));lt(-38.5,-92,0,()=>{up(0,TOP-.02,0,45,16,0x55585a);for(let k=0;k<5;k++)st(-17+k*8.5,TOP,k%2?3:-3,3.4,1.5,2.4,0xa3abaf)});
 // ── 남쪽 에너지 시설과 발전소 ──
 const low=(u0,u1,v0,v1,h,f)=>{const u=(u0+u1)/2,v=(v0+v1)/2,w=u1-u0,d=v1-v0;cl(u,v,w,d,h+1);lt(u,v,0,()=>{for(let s=0;s<4;s++)sub(0,0,s*PI/2,()=>{const l=s%2?d:w,z=(s%2?w:d)/2;B.flat.wall(0,-1,z,l,h+1,0,W2);B.glassB.wall(0,h*.45,z+.03,l-2,h*.28,0,0x5c7686,[[0,0],[l/5,0],[l/5,.4],[0,.4]]);st(0,h-.1,z-.2,l+.4,1,.6,W3)});up(0,h,0,w,d,0x85888a);f&&f(w,d)})};
 low(-61,-44,37,52,7,(w,d)=>{for(let k=0;k<3;k++)st(-5+k*5,7,-2,3,2.2,3,0xa3abaf)});
 low(-62,-30,60,72,9,(w,d)=>{for(let i=0;i<6;i++)B.flat.poly([[-15+i*5,9.5,4.6],[-10.6+i*5,9.5,4.6],[-10.6+i*5,11.6,-4.4],[-15+i*5,11.6,-4.4]],[0,.9,.4],col(0x22406a))});
 // ── 이름표 ──
 const big=(t,c='#ffffff',bg)=>(g,a,b)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,a,b)}g.fillStyle=c;g.font=`900 ${b*.74}px ${FONT}`;g.fillText(t,a/2,b*.54,a*.94)},
  cpl=(t,s)=>(g,a,b)=>{g.fillStyle='#f4f5f5';g.fillRect(0,0,a,b);const w='쿠팡',cs=['#6b2a1c','#d8342a'];g.font=`900 ${b*.66}px ${FONT}`;g.textAlign='left';const l=g.measureText(w).width;g.font=`700 ${b*.4}px ${FONT}`;const m=t?g.measureText(t).width+b*.3:0;let x=(a-min(a*.94,l+m))/2;g.font=`900 ${b*.66}px ${FONT}`;for(let i=0;i<2;i++){g.fillStyle=cs[i];g.fillText(w[i],x,b*.54);x+=g.measureText(w[i]).width}if(t){g.fillStyle='#2b3a46';g.font=`700 ${b*.4}px ${FONT}`;g.fillText(t,x+b*.3,b*.56,a*.97-x-b*.3)}g.textAlign='center'};
 const AB=(t,u,v,ry)=>tx(u,v,TOP-4.3,5.2,5.2,ry,(g,a,b)=>{g.fillStyle='#2f6fa8';g.font=`900 ${b*.9}px ${FONT}`;g.fillText(t,a/2,b*.55)});
 AB('A',-50,-38.6,PI);AB('B',20,-38.6,PI);AB('A',-56.6,-32,-PI/2);AB('C',-56.6,8,-PI/2);AB('C',-46,14.6,0);AB('D',20,14.6,0);AB('E',-56,-61.4,0);AB('E',-63.6,-65.5,-PI/2);AB('F',-55,-83.4,0);AB('F',-61.6,-88,-PI/2);AB('B',41.6,-8,PI/2);
 tx(-38,-61.3,TOP-3.2,17,3.4,0,cpl('송파 물류센터'));tx(-63.8,-71.5,TOP-3.2,9,2.6,-PI/2,cpl(''));tx(-51,-61.35,5.05,11,1,0,cpl('송파1캠프'));tx(-34,-61.35,5.05,11,1,0,cpl('송파2캠프'));
 tx(19.5,14.7,TOP-8.6,14,2.8,0,cpl('송파3·4캠프'));tx(-14,-38.7,TOP-3,26,3,PI,big('서울복합물류단지','#2f6fa8'));tx(-56.7,-12,TOP-3,22,2.8,-PI/2,big('서울복합물류단지','#2f6fa8'));
 DR.forEach(([cu,s],i)=>{tx(cu+s*7.4,14.5,P0-.5,6,.85,0,big(i?'내려가는 길':'올라가는 길','#ffffff','#2f6fa8'))});for(let n=1;n<F;n++)for(const g of gap)tx((g[0]+g[1])/2,14.5,(n+1)*P0-.5,2.6,.85,0,big(n+1+'층','#ffffff','#2f6fa8'));
 LMK.push(['쿠팡 송파 물류센터',...W(-42,-58)]);
 // ── 트럭 자리 ── [u, v, 높이, 방향(0이면 +v를 본다), 종류]  k: 쿠팡 배송차, t: 화물차, c: 승용차
 for(let i=0;i<7;i++)if(i!=3)CPC.push([HU[0]+2.5+i*5,-60.2,0,0,'k']);for(const u of[13.5,18.5,23.5])CPC.push([u+.0,17.2,0,0,'k']);
 for(let n=0;n<F;n++)for(const[u,q]of[[-46.5,1],[-36.5,1],[-21.5,1],[1,1],[18.5,1],[-41.5,-1],[-26.5,-1],[-1,-1]])if(hs2(u*3|0,n*7+q)>.42)CPC.push([u,q>0?-14.9:-9.1,n,q>0?0:PI,hs2(u|0,n)>.4?'k':'t']);
 for(let i=0;i<9;i++)CPC.push([-48.5+i*6,i%2?-24:-2,F,i%2?PI:0,'c']);
 for(const q of CPC){const[x,z]=W(q[0],q[1]);q.x=x;q.z=z;q.y=Y+q[2]*P0;q.h=RY+q[3]}
}
