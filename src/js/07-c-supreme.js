/* ───────── 대법원 (서초동) ─────────  (07-buildings.js의 블록이 이어진다)
   가운데 16층 본관, 앞뒤로 현관과 대법정동, 양옆에서 감싸는 동관과 서관. 정문, 앞마당, 본관이 한 축에 선다.
   윤곽과 방향, 안쪽 순환 도로는 OpenStreetMap(가로 배율 .6), 층수와 배치, 포천석 외벽은 기사와 건축 자료. 창 나눔과 현관 생김새는 어림이다.
   길은 04-geography.js의 대법원안길, 대법원뒷길 (tools/roads/court.json). u: 동쪽 +, v: 서초대로 쪽 + */
{const RY=.3293,C=cos(RY),S=sin(RY),X=367.8,Z=1884.8,W=(u,v)=>[X+u*C+v*S,Z-u*S+v*C],FH=3.5;
 let ym=0,yn=0;for(let u=-40;u<=68;u+=12)for(let v=-38;v<=38;v+=9.5){ym+=terr(...W(u,v));yn++}
 const Y=max(ym/yn,roadY(nearRoad(...W(0,48),e=>e.nm=='대법원안길').e,2)-.1)+.35;
 level(...W(12,-1),110,80,RY,Y);
 const lt=(u,v,ry,fn,y=Y)=>{const[x,z]=W(u,v);later(x,z,RY+ry,y,fn)},cl=(u,v,w,d,h,y=0,up=0)=>{const[x,z]=W(u,v);setP(x,Y+y,z,RY);colUp=up;addCol(0,0,w,d,h);colUp=0;XF=null},
  mk=(u0,u1,v0,v1,o)=>{for(let u=u0;u<=u1;u++)for(let v=v0;v<=v1;v++){const k=gi(...W(u,v));if(!GK[k])occ[k]=o}},mp=(u0,u1,v0,v1)=>mapB.push([...W((u0+u1)/2,(v0+v1)/2),u1-u0,v1-v0,RY]),
  tx=(u,v,y,w,h,ry,fn,lit=1)=>{const[x,z]=W(u,v);later(x,z,0,0,()=>label(w,h,x+sin(RY+ry)*.04,Y+y,z+cos(RY+ry)*.04,RY+ry,fn,lit,1))};
 const st=(x,y,z,w,h,d,c)=>B.flat.box(x,y,z,w,h,d,c),G1=0xbfbeb7,G2=0xadaca5,G3=0x8f8e88,GL=0x4f6472,DK=0x2c343a;
 // 자리 잡기: 순환 도로 안쪽과 정문 앞마당
 mk(-62,92,-60,64,3);mk(-82,-60,-66,62,4);
 // ── 마당 바닥: 가운데는 돌, 양옆은 잔디 ──
 const grass=(u,v)=>(abs(u)>19&&v>33)||u>46||v<-44||u<-44||(u/10)**2+((v-31)/6.5)**2<1;
 lt(0,0,0,()=>{XF=null;for(let u=-62;u<92;u+=3.5)for(let v=-60;v<64;v+=3.5){const P=[[u,v],[u,v+3.5],[u+3.5,v+3.5],[u+3.5,v]].map(p=>W(...p));if(P.some(p=>GK[gi(...p)]))continue;chunk(...P[0]);const g=grass(u+1.7,v+1.7),H=P.map(p=>hgt(...p)+.05);
   B[g?'flat':'walk'].poly(P.map(([x,z],i)=>[x,H[i],z]),[0,1,0],col(g?[0x46552a,0x4c5a2b,0x3f4d26][floor(hs2(floor(u/7),floor(v/7))*3)]:abs(u)<4?0xb5b4ae:(floor(u/3.5)+floor(v/3.5))&1?0xa3a29c:0x999892),[[u/3.2,v/3.2],[u/3.2,(v+3.5)/3.2],[(u+3.5)/3.2,(v+3.5)/3.2],[(u+3.5)/3.2,v/3.2]])}});
 /* 돌벽 한 면: 깊은 창이 규칙적으로 뚫린 포천석 벽. l 너비, h 높이, z 벽면, F 층 수, n 칸 수, sk 아래에서 비울 높이 */
 const face=(l,z,F,o={})=>{const{y0=0,n=Math.round(l/3.4),e=1.5,cap=2.2}=o,h=F*FH,w=l-e*2,s=w/n;
  B.glassB.wall(0,y0,z-.55,l,h,0,GL,[[0,0],[l/7,0],[l/7,h/7],[0,h/7]]);
  for(const q of[-1,1])st(q*(l/2-e/2),y0,z-.45,e,h,.9,G1,0,3.2);
  for(let k=1;k<n;k++)st(-w/2+k*s,y0,z-.4,k%2&&n>6?.8:1.15,h,.8,k%2&&n>6?G2:G1,0,3.2);
  for(let f=0;f<=F;f++)st(0,y0+f*FH-(f?.55:0),z-.5,l-.2,f==0?.9:f%4==0?1.5:1.1,f%4==0?.72:.5,f%4==0?G1:G2,0,3.2);
  st(0,y0+h-.2,z-.5,l,cap,1.1,G1,0,3.2);B.flat.box(0,y0+h+.5,z+.02,l,.07,.1,G3);if(!touch)for(let k=0;k<n;k++)for(let f=0;f<F;f++)B.flat.box(-w/2+(k+.5)*s,y0+f*FH+1,z-.5,.07,1.95,.1,DK)};
 // 덩어리 하나: 네 면과 옥상. skip에 든 면(0 앞, 1 동, 2 뒤, 3 서)은 민벽
 const mass=(u0,u1,v0,v1,F,o={})=>{const w=u1-u0,d=v1-v0,y0=o.y0||0,h=F*FH;cl((u0+u1)/2,(v0+v1)/2,w,d,h+2+(y0?0:0),y0,y0?1:0);
  lt((u0+u1)/2,(v0+v1)/2,0,()=>{for(let s=0;s<4;s++){if(o.no&&o.no.includes(s))continue;sub(0,0,s*PI/2,()=>face(s%2?d:w,(s%2?w:d)/2,F,{y0,cap:o.cap}))}
   if(!y0)st(0,-2.5,0,w+.5,3.2,d+.5,G3,0,3.2);B.flat.box(0,y0+h+.1,0,w-1.4,.3,d-1.4,0x8b8a84);if(!o.bare){B.flat.box(w*.15,y0+h+.4,0,min(7,w*.35),2.2,min(6,d*.4),0xb1ada3);for(let k=0;k<3;k++)B.flat.box(-w*.28+k*2.4,y0+h+.4,d*.18,1.7,1.3,1.7,0x9aa3a8)}})};
 // ── 본관 16층: 어깨는 13층, 가운데는 16층으로 솟는다. 아래 3층은 지나다닐 수 있는 홀 ──
 const HL=3*FH;
 mass(-25.5,-13,-5,9.5,13);mass(13,25.5,-5,9.5,13);mass(-13,13,-6,10.5,13,{y0:HL,bare:1,cap:3});
 lt(0,2.2,0,()=>{const h=HL+13*FH;
  // 가운데를 세로로 가르는 깊은 유리 홈과 양쪽의 굵은 돌기둥
  B.glassB.wall(0,HL,8.34,8.6,h-HL,0,0x3e5666,[[0,0],[1.3,0],[1.3,6],[0,6]]);for(let f=0;f<13;f++)B.flat.box(0,HL+f*FH,8.4,8.6,.22,.16,0x79868d);for(const k of[-2,-1,0,1,2])B.flat.box(k*1.72,HL,8.42,.14,h-HL,.2,0x8b969b);
  for(const q of[-1,1])st(q*5.2,HL,8.3,1.9,h-HL+2.8,1.5,G1,0,3.2);st(0,h-1,8.3,12.3,3.8,1.3,G1,0,3.2);
  // 꼭대기 한 단
  st(0,h+2.6,0,20,3.6,11,G2,0,3.2);st(0,h+6.2,0,21,.7,12,G1,0,3.2);B.flat.box(0,h+6.9,0,8,2.4,5,0x9d9a92);cyl(.05,.09,9,7,h+6.9,0,0xc9cdd0);B.neon.box(7,h+15.9,0,.3,.3,.3,0xff3524)});
 // 법원 표식(정의의 저울을 둥글게 단순화한 무늬)
 const emb=(g,x,y,r,c)=>{g.save();g.translate(x,y);g.strokeStyle=g.fillStyle=c;g.lineWidth=r*.11;g.beginPath();g.arc(0,0,r*.92,0,7);g.stroke();g.fillRect(-r*.06,-r*.6,r*.12,r*1.1);g.fillRect(-r*.34,r*.44,r*.68,r*.12);g.fillRect(-r*.6,-r*.46,r*1.2,r*.1);for(const s of[-1,1]){g.beginPath();g.arc(s*r*.52,0,r*.27,0,Math.PI);g.fill();g.lineWidth=r*.05;g.beginPath();g.moveTo(s*r*.52,-r*.42);g.lineTo(s*r*.27,0);g.moveTo(s*r*.52,-r*.42);g.lineTo(s*r*.77,0);g.stroke()}g.restore()};
 // ── 본관 홀(걸어서 들어간다): 대리석 바닥, 큰 계단, 정의의 여신상 ──
 const dn=(m,x,y,z,w,d,c)=>B[m].poly([[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],[0,-1,0],col(c),[[0,0],[w/4,0],[w/4,d/4],[0,d/4]]);
 {for(const q of[-1,1]){cl(q*9.3,10,7.4,1,HL);lt(q*9.3,10,0,()=>{B.clr.wall(0,.2,0,7.4,HL-.4,0,0xbfd6de);B.clr.wall(0,.2,0,7.4,HL-.4,PI,0xbfd6de);for(let k=0;k<=4;k++)box(-3.7+k*1.85,0,0,.18,HL,.3,0x8d9498);for(const y of[0,3.5,7])box(0,y,0,7.4,.2,.28,0x7c8488)})}
  cl(0,-5.5,26,1,HL);cl(0,-3.6,9,2.6,1.7);
  lt(0,2.2,0,()=>{B.flat.box(0,-.2,-.1,25.6,.3,16.2,0xb5ab98);for(let k=-3;k<=3;k++)B.flat.box(k*3.6,.1,0,.14,.02,16,0x7e7566);B.flat.box(0,.1,1,3.4,.03,14,0x7a2630);
   st(0,0,-7.7,25.6,HL,.5,0xcabfa9,0,3.2);for(const q of[-1,1])st(q*12.7,0,0,.5,HL,16,0xcabfa9,0,3.2);
   for(let i=0;i<5;i++)st(0,i*.34,-4.2-i*.5,9,.36,3.2-i*.3,0xbdb29c,0,3.2);
   dn('flat',0,HL-.05,0,25.6,16.4,0xd8d2c4);for(const x of[-9,-3,3,9])for(const z of[-4.5,1,6])dn('neon',x,HL-.1,z,2.4,1.2,0xfff0d4);
   for(const q of[-1,1])for(const z of[-3,4]){cyl(.62,.62,HL,q*7.6,0,z,0xc9c0ae);st(q*7.6,0,z,1.7,.6,1.7,G3,0,3.2)}});
  for(const q of[-1,1])for(const z of[-.8,6.2])cl(q*7.6,z,1.5,1.5,HL);
  // 한복을 입고 앉아 저울과 법전을 든 여신상
  lt(0,-4.6,0,()=>{const b=0x6c5a3c,y=1.7;st(0,y,0,3,1.2,2.2,0x8f8878,0,3.2);B.paint.geo(SPH,0,y+1.9,.2,b,1.25,.95,1);B.paint.geo(new T.CylinderGeometry(.42,.72,1.5,14),0,y+2.9,-.1,b);B.paint.geo(SPH,0,y+4.05,-.05,b,.34,.42,.36);B.paint.geo(SPH,0,y+4.3,-.3,b,.3,.24,.26);
   for(const q of[-1,1])B.paint.geo(new T.CylinderGeometry(.14,.2,1.25,8),q*.72,y+3.1,.2,b);B.paint.box(.78,y+2.3,.75,.62,.8,.2,b);B.paint.box(-.95,y+3.9,.45,.06,1,.06,b);B.paint.box(-.95,y+4.6,.45,1.5,.07,.07,b);for(const q of[-1,1]){B.paint.box(-.95+q*.7,y+3.95,.45,.03,.65,.03,b);B.paint.geo(new T.CylinderGeometry(.3,.1,.14,14),-.95+q*.7,y+3.9,.45,b)}B.neon.box(0,y+1.15,1.05,2.6,.05,.05,0xffd89a)});
  tx(0,-5.15,8.2,13,2.1,0,(g,a,b)=>{g.fillStyle='#4a3d28';g.font=`700 ${b*.66}px Batang,${FONT}`;g.fillText('자유  평등  정의',a/2,b*.54,a*.9)});
  // 보안 검색대와 안내 데스크
  lt(6.5,7.2,0,()=>{for(const q of[-1,1])box(q*.55,0,0,.16,2.3,.6,0x8e979b);box(0,2.3,0,1.26,.2,.6,0x6e777b);B.neon.box(0,2.36,.31,.5,.08,.02,0x66ff88)});lt(-6.5,7,0,()=>{st(0,0,0,3.6,1.1,1,0x8f8878,0,3.2);box(0,1.1,0,3.8,.07,1.2,0x3b3229);box(.7,1.17,0,.6,.4,.05,0x15191c)});cl(-6.5,7,3.6,1,1.1)}
 // ── 현관: 네모난 돌기둥 여섯과 두꺼운 처마, 넓은 계단 ──
 {const v=15,h=HL;for(const u of[-11,-6.6,6.6,11]){cl(u,18.2,1.9,1.9,h);cl(u,12,1.5,1.5,h)}cl(0,v,26,9.4,4,h,1);
  lt(0,v,0,()=>{for(const u of[-11,-6.6,6.6,11]){st(u,-1,3.2,1.9,h+1,1.9,G1,0,3.2);st(u,-1,3.2,2.4,1.9,2.4,G3,0,3.2);st(u,-1,-3,1.5,h+1,1.5,G2,0,3.2)}
   st(0,h-.4,0,26.4,4,9.6,G1,0,3.2);st(0,h+3.5,0,27.4,.8,10.6,G2,0,3.2);dn('flat',0,h-.42,0,26,9.4,0xcfc8ba);for(const x of[-9,-3,3,9])dn('neon',x,h-.46,0,1.8,1.8,0xfff0d4);
   st(0,-1.5,.2,27,1.6,10.4,0xb3ad9f,0,3.2)});
  tx(0,19.84,h+1.65,19,2.8,0,(g,a,b)=>{g.fillStyle='#57503f';g.font=`700 ${b*.72}px Batang,${FONT}`;g.fillText('자 유   평 등   정 의',a/2,b*.54,a*.94)},0);
  const sy=max(hgt(...W(0,23)),Y-.5);for(let i=0;i<4;i++)lt(0,20.6+i*.7,0,()=>st(0,-1.5-i*.1,0,24+i*.8,1.5,.8,0xa9a396,0,3.2))}
 // ── 대법정동(뒤쪽 6층)과 뒤로 둥글게 나온 곳 ──
 mass(-13,13,-36,-6,6);lt(0,-36,0,()=>{cyl(6.2,6.2,5*FH,0,0,0,G1,'flat',32);for(let f=0;f<5;f++)for(let k=0;k<9;k++){const a=PI+(k-4)*.36;B.flat.box(sin(a)*6.1,f*FH+1,cos(a)*6.1,.9,1.8,.9,0x52646f)};cyl(6.5,6.5,.9,0,5*FH,0,G2,'flat',32)});cl(0,-38.5,11,7,5*FH);
 // ── 동관과 서관: 9층. 안쪽은 본관 어깨에 닿고, 양 끝은 바깥 모서리에 높은 계단탑 ──
 for(const q of[-1,1]){const A=(a,b)=>q>0?[a,b]:[-b,-a],M=(a,b,v0,v1,F,o)=>mass(...A(a,b),v0,v1,F,o);
  M(25.5,42,-27,27,9);M(36,42.6,27,33.5,10,{bare:1});M(36,42.6,-34,-27,10,{bare:1});
  lt(q*25.2,2.2,0,()=>{for(const v of[-26,26])cyl(1.5,1.5,9*FH+1,0,-1,v-2.2,G2,'flat',20)});
  // 동관, 서관 드나드는 문
  lt(q*33,27,0,()=>{st(0,3.1,1.6,7,.5,3.4,G1,0,3.2);for(const s of[-1,1])box(s*3,0,2.9,.5,3.1,.5,0xb4ada0);B.glassB.wall(0,0,.1,5,3,0,0x9fc4d6);B.neon.box(0,2.95,1.4,4,.06,1,0xfff0d4)});
  tx(q*33,30.4,3.36,4,.42,0,(g,a,b)=>{g.fillStyle='#4a4a46';g.font=`800 ${b*.74}px ${FONT}`;g.fillText(q>0?'동관  법원행정처':'서관  법원도서관',a/2,b*.54,a*.94)},0);
  mp(...A(25.5,42.5),-33,33)}
 mp(-25.5,25.5,-5.5,10);mp(-13,13,-42,-5.5);mp(-13,13,10,20);mk(-43,43,-34,34,3);for(const[a,b,c,d]of[[-43,-25,-34,33],[25,43,-34,33],[-26,26,-5,10],[-13,13,-42,-5]])mk(a,b,c,d,1);
 // ── 앞마당: 둥근 화단, 깃대 셋, 이름돌, 정문 기둥과 초소 ──
 for(let i=0;i<3;i++){const u=-15+i*-2.8;lt(u,27,0,()=>{cyl(.07,.12,13,0,0,0,0xc4c9cc);if(i==1)flagKR(1.5,12,0,.95);else B.flat.box(1.4,11.6,0,2.6,1.7,.05,i?0xf2f1ec:0x1f4a86);st(0,-.3,0,1,.7,1,G3,0,3.2)});cl(u,27,.6,.6,9)}
 lt(0,31,0,()=>{for(let i=0;i<(touch?14:30);i++){const a=i/(touch?14:30)*6.283;B.flat.geo(SPH,cos(a)*9.6,.3,sin(a)*6.1,i&1?0x36481c:0x2f4620,.95,.5,.8)}});
 {const gy=hgt(...W(-9,58)),d=gy-Y;cl(-15,57.5,11,1.4,2+d);lt(-15,57.5,0,()=>{st(0,-.6,0,11,1,1.6,G3,0,3.2);st(0,.4,0,9.6,2,.8,G1,0,3.2)},gy);
  const[x,z]=W(-15,57.95);later(x,z,0,0,()=>label(8.6,1.5,x,gy+1.4,z,RY,(g,a,b)=>{emb(g,a*.13,b*.5,b*.38,'#1f3a66');g.fillStyle='#2b2f33';g.font=`800 ${b*.58}px ${FONT}`;g.fillText('대 법 원',a*.47,b*.53,a*.4);g.font=`700 ${b*.2}px Arial,${FONT}`;g.fillText('SUPREME COURT',a*.83,b*.4,a*.28);g.fillText('OF KOREA',a*.83,b*.64,a*.28)},0,1));
  for(const q of[-1,1]){const u=q*10.2;if(!GK[gi(...W(u,61))]){lt(u,61,0,()=>{st(0,-.5,0,1.7,4.1,1.7,G1,0,3.2);st(0,3.6,0,2.1,.4,2.1,G2,0,3.2);B.neon.box(0,4,0,.7,.5,.7,0xfff0d0)},hgt(...W(u,61)));cl(u,61,1.7,1.7,4)}}
  lt(13.5,58,0,()=>{box(0,0,0,2.6,.9,2.6,0xb9b4a8);B.clr.wall(0,.9,1.3,2.6,1.5,0,0xbfd6de);box(0,2.4,0,3.2,.3,3.2,0x4e565b);for(const a of[-1.2,1.2])for(const b of[-1.2,1.2])box(a,.9,b,.15,1.5,.15,0x4e565b)},hgt(...W(13.5,58)));cl(13.5,58,2.6,2.6,2.5+hgt(...W(13.5,58))-Y)}
 // 서초대로와 반포대로 쪽 낮은 담: 돌 받침과 쇠살
 {const fl=(u0,v0,u1,v1)=>{const l=hypot(u1-u0,v1-v0),n=Math.round(l/5),r=atan2(-(v1-v0),u1-u0);for(let i=0;i<n;i++){const u=lerp(u0,u1,(i+.5)/n),v=lerp(v0,v1,(i+.5)/n),p=W(u,v);if([-2.4,0,2.4].some(o=>GK[gi(...W(u+(u1-u0)/l*o,v+(v1-v0)/l*o))]))continue;const k=gi(...p);if(occ[k]==1)continue;const y=hgt(...p);lt(u,v,r,()=>{st(0,-.5,0,l/n,1.1,.45,G3,0,3.2);st(-l/n/2,-.5,0,.6,2.5,.6,G1,0,3.2);box(0,1.75,0,l/n,.08,.08,0x3a4146);box(0,.8,0,l/n,.07,.07,0x3a4146);if(!touch)for(let j=1;j<12;j++)box(-l/n/2+j*l/n/12,.6,0,.05,1.2,.05,0x3a4146)},y);const[x,z]=p;setP(x,y,z,RY+r);addCol(0,0,l/n,.5,2);XF=null}};
  fl(-62,61,-9,61);fl(9,61,84,61);fl(-62,-60,-62,61);fl(92,-58,92,-28);fl(92,-12,90,40)}
 // 나무와 벤치, 등
 for(const[u,v]of[[-52,-40],[-52,-20],[-52,0],[-52,20],[-36,45],[-24,45],[-30,38],[22,38],[32,45],[44,42],[24,45],[52,34],[56,22],[60,8],[54,-6],[62,-18],[56,-32],[66,-34],[70,2],[68,24],[50,-40],[30,-44],[18,-45],[-18,-45],[-32,-45],[-50,58],[-38,58],[-26,58],[24,58],[38,58],[52,58],[66,58],[-70,-50],[-72,-30],[-70,-10],[-73,10],[-70,30],[-72,50]]){const[x,z]=W(u,v),k=gi(x,z);if(GK[k]||occ[k]==1)continue;tree(x,z,1.05,[0,1,0,2,1][abs(u*3+v|0)%5],1)}
 for(const q of[-1,1])for(const v of[25,33])lt(q*13.5,v,q*PI/2,()=>{box(0,.35,0,2.6,.12,.7,0x6d4a30);for(const s of[-1,1])box(s,0,0,.14,.4,.6,0x3c4245)});
 for(const[u,v]of[[-18,36],[18,36],[-11.5,24],[11.5,24],[48,30],[48,0],[48,-28],[-47,-20],[-47,20]])lt(u,v,0,()=>{cyl(.07,.1,4.6,0,0,0,0x3a4146);B.neon.geo(SPH,0,4.7,0,0xfff0d0,.34,.34,.34)});
 {const[x,z]=W(0,25);CROWD.push({x,z,s:S,c:C,a:12,b:3,n:touch?4:9})}{const[x,z]=W(0,4);CROWD.push({x,z,s:S,c:C,a:8,b:2,n:touch?2:5})}
 LMK.push(['대법원',...W(0,24)]);
}
