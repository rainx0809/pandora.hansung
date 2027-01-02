/* ═════ 신촌 ═════  (07-buildings.js의 블록이 이어진다)
   연세대 정문 앞 성산로와 경의선 고가 철길(06b-river.js의 GYE), 신촌기차역, 세브란스병원 */
{const cx=ND.hdi.x,cz=ND.hdi.z,at0=(x,z,y,ry,fn)=>{setP(cx+x,y,cz+z,ry);fn();XF=null},r=RAILS.find(r=>r.ge),S0=(()=>{let b=0,d=1e9;GYE.q.forEach((q,i)=>{const e=hypot(q[0]+668,q[1]-cz+14);if(e<d){d=e;b=i*GYE.ds}});return b})();
 // 고가 승강장: 양쪽 플랫폼과 지붕
 for(let k=-4;k<=4;k++){const s=S0+k*8,p=at(GYE,s),y=r.Y(s),ry=atan2(p.tx,p.tz);setP(p.x,y,p.z,ry);for(const q of[-1,1]){B.flat.box(q*5.6,-.9,0,3.6,1.9,8.1,0xb5b0a4);B.neon.box(q*3.95,1.0,0,.18,.03,8,0xf0c030);B.flat.box(q*6,4.7,0,4.6,.2,8.1,0x8fa3ad);B.flat.box(q*6.6,1,0,.2,3.8,.2,0xd3d8da);B.neon.box(q*5.6,4.62,0,.2,.06,6,0xffffff);if(k%2)dt(q*6.8,1,2,.5,.45,2.2,0x9a6a42)}if(!(k%4))for(const q of[-1,1]){const g=hgt(p.x+q*6*cos(ry),p.z-q*6*sin(ry));B.flat.box(q*6,g-y-2,0,1.1,y-g+1.2,1.1,0xb4b0a6)}XF=null;for(let a=-9;a<=9;a+=1.5){const[m,n]=off(GYE,s,a),g=gi(m,n);if(occ[g]!=1)occ[g]=3}}
 {const[sx,sz]=LL(126.9456,37.5607);for(let i=-70;i<=60;i+=2)for(let j=18;j<=66;j+=2){const g=gi(sx+i,sz+j);if(!occ[g])occ[g]=3}}// 병원 앞은 비워 둔다
 // ── 신촌기차역 ── 배치는 OpenStreetMap, 모습은 사용자가 준 사진을 따랐다: 철길 위에 얹힌 영화관 건물(서쪽)과 역사(동쪽), 그 사이 계단, 남쪽 광장, 동남쪽 로터리
 // 로컬: u 동쪽, v 남쪽, 원점은 승강장 가운데 바로 밑 땅. 고가 철길이 건물 안을 지나간다
 {const p0=at(GYE,S0),ry=atan2(-p0.tz,p0.tx),gy=hgt(p0.x-4,p0.z+26),R=r.Y(S0)-gy,UW=-38,U1=4,U2=12,UE=35,H=33,HS=R+8.6,W=(u,v)=>[p0.x+u*cos(ry)+v*sin(ry),p0.z-u*sin(ry)+v*cos(ry)],lc=(u,v,a,fn)=>{const[x,z]=W(u,v);setP(x,gy,z,ry+a);fn();XF=null},
   lt=(u,v,fn)=>{const[x,z]=W(u,v);later(x,z,ry,gy,()=>{const q=XF;XF={...q,x:p0.x,z:p0.z};fn();XF=q})},st=(x,y,z,w,h,d,c,a)=>B.flat.box(x,y,z,w,h,d,c,a),f=(x0,x1,y0,y1,z,m,c,k=6)=>B[m].wall((x0+x1)/2,y0,z,x1-x0,y1-y0,0,c,[[x0/k,y0/k],[x1/k,y0/k],[x1/k,y1/k],[x0/k,y1/k]]),
   bg=(u,v,y,a,t,c,w)=>{const[x,z]=W(u,v);BIG.push([x,gy+y,z,ry+a,t,c,w])},tx=(u,v,y,w,h,a,dr,lit=1)=>{const[x,z]=W(u,v);later(x,z,0,0,()=>label(w,h,x,gy+y,z,ry+a,dr,lit,1))},PV=0x9a9f9f,PV2=0x858a8b,GR=0x7f9c95;
  window.SNG={a:W(8,33),b:W(8,0),y:gy+R+1,s:S0};r.st=S0;r.n=3; // 전동차가 신촌역에 선다
  const fill=(u0,u1,v0,v1,o)=>{for(let u=u0;u<=u1;u++)for(let v=v0;v<=v1;v++){const k=gi(...W(u,v));if(!GK[k])occ[k]=o}},col3=(u0,u1,v0,v1,h)=>{lc((u0+u1)/2,(v0+v1)/2,0,()=>addCol(0,0,u1-u0,v1-v0,h))};
  {const c=W(-2,24);level(c[0],c[1],80,34,ry,gy)}fill(UW,62,-8,40,3);fill(UW,UE,-8,8,1);fill(UW,U1,8,20,1);fill(U2,UE,8,18,1);
  col3(UW,UE,-8,8,R-.3);col3(UW,U1,8,20,H);col3(U2,UE,8,18,HS);{const c=W((UW+U1)/2,6);mapB.push([c[0],c[1],U1-UW,28,ry]);const d=W((U2+UE)/2,5);mapB.push([d[0],d[1],UE-U2,26,ry])}
  // 계단과 남쪽 승강장은 걸어 올라갈 수 있다
  const V0=31,V1=8;for(let u=U1+1;u<=U2-1;u+=.8)for(let v=V1;v<=V0;v+=.5){const k=gi(...W(u,v)),x=(k%GW)*GC-MX-p0.x,z=floor(k/GW)*GC-MZ-p0.z,w=x*sin(ry)+z*cos(ry);occ[k]=3;deck.set(k,gy+(R+1)*clamp((V0-w)/(V0-V1-1),0,1));GY[k]=min(GY[k],gy)}
  for(let u=-35;u<=UE-1;u+=.8)for(let v=-7.4;v<=7.4;v+=.8){const k=gi(...W(u,v));deck.set(k,gy+R+(abs(v)>3?1:0))}
  for(const q of[U1+.4,U2-.4])for(let v=19;v<V0;v+=3){lc(q,v+1.5,0,()=>addCol(0,0,.3,3,(R+1)*(V0-v)/(V0-V1)+1.1))}
  for(let u=-32;u<UE;u+=8)lc(u,3.7,0,()=>{XF.y+=R+1;colUp=1;addCol(0,0,8,.2,2.4);colUp=0});for(let u=-32;u<UE;u+=8)if(u+4<U1+1||u-4>U2-1)lc(u,7.8,0,()=>{XF.y+=R+1;colUp=1;addCol(0,0,8,.3,4);colUp=0});
  for(const u of[UW+2,UE-.5])lc(u,5.6,0,()=>{XF.y+=R+1;colUp=1;addCol(0,0,.3,4,2.4);colUp=0});
  lt(-8,12,()=>{const G0=R+7.4;
   // 영화관 건물: 은회색 금속판, 철길이 지나는 굴
   const pan=(x0,x1,y0,y1,z,a)=>{for(let y=y0;y<y1-.1;y+=2.2)st((x0+x1)/2,y,z+.04,x1-x0,.05,.05,PV2);const n=Math.round((x1-x0)/3.2);for(let i=1;i<n;i++)st(lerp(x0,x1,i/n),y0,z+.04,.05,y1-y0,.05,PV2)};
   f(UW,U1-7,-1,H,20,'flat',PV);pan(UW,U1-7,0,H,20);f(U1-7,U1,5.5,H,20,'glassB',GR,9);st(U1-3.5,0,18.6,7,5.5,.2,0x2c3034);for(let i=0;i<=4;i++)st(U1-7+i*1.75,5.5,20,.14,H-5.5,.16,0xcfd6d6);for(let y=5.5;y<H;y+=3.4)st(U1-3.5,y,20,7,.16,.16,0xcfd6d6);
   sub(U1,14,PI/2,()=>{f(-6,6,-1,H,0,'glassB',GR,9);for(let y=3;y<H;y+=3.4)st(0,y,0,12,.16,.14,0xcfd6d6);for(let i=0;i<6;i++)st(-6+i*2.4,0,0,.12,H,.14,0xcfd6d6)});sub(U1,0,PI/2,()=>{f(-8,8,G0,H,0,'flat',PV);pan(-8,8,G0,H,0)});
   sub(UW,0,-PI/2,()=>{f(-20,-8,-1,H,0,'flat',PV);f(-8,8,G0,H,0,'flat',PV);f(-8,8,-1,R-1.3,0,'flat',0x9a9c9a);pan(-20,8,G0,H,0);st(0,G0-.5,.1,16.4,.6,.5,0x55595c)});sub(-17,-8,PI,()=>{f(-21,21,-1,H,0,'flat',PV);pan(-21,21,0,H,0)});
   B.flat.flat(-17,H,6,42,28,0x8f9390);for(const[x,z,w,d]of[[-17,20,42.4,.5],[-17,-8,42.4,.5],[UW,6,.5,28],[U1,6,.5,28]])st(x,H-.3,z,w,1.2,d,0xb5b9b8);for(let k=0;k<4;k++)st(-32+k*8,H,2+k%2*6,4.6,2.4,3.6,0xa3a8a8);st(-8,H,8,8,3.4,6,PV2);
   B.flat.poly([[UW,G0,-8],[UE,G0,-8],[UE,G0,8],[UW,G0,8]],[0,-1,0],col(0x77797a));for(const q of[-1,1])B.flat.poly(q>0?[[UE,R-1,8],[UW,R-1,8],[UW,G0,8],[UE,G0,8]].map(v=>v):[[UW,R-1,-7.9],[UE,R-1,-7.9],[UE,G0,-7.9],[UW,G0,-7.9]],[0,0,-q],col(0xb9bab4));for(let u=UW+4;u<UE;u+=8)for(const v of[-5.6,5.6])B.neon.box(u,G0-.1,v,3,.06,.3,0xf4f8ff);
   // 1층 가게와 색 타일, 입구의 철골 무대
   st(-27,3.9,20.5,20,1.3,.9,0xb23a2e);B.lit.wall(-31,.2,20.06,9,3.6,0,0xffffff,lUV(1));B.lit.wall(-21.5,.2,20.06,9,3.6,0,0xffffff,lUV(1));st(-9.5,0,20.1,13,5.2,.2,0x3a3d40);B.glassB.wall(-9.5,.1,20.25,12.4,4.8,0,0x6a7c82,[[0,0],[1.4,0],[1.4,.5],[0,.5]]);
   for(const[x,y,c]of[[-36.5,24,0xe04a2a],[-36.5,20,0xf0c030],[-34.6,17.6,0xf0c030],[-36.2,14.5,0xe07a2a],[-34.8,11.5,0x5fa04a],[-36.6,9,0xe04a2a]])st(x,y,20.05,1.5,1.5,.14,c);
   for(const z of[21.2,25.4])for(const x of[-17,-12.5,-8,-3.5]){for(const q of[-.22,.22]){st(x+q,0,z,.09,6.6,.09,0x5a5148);st(x,0,z+q,.09,6.6,.09,0x5a5148)}for(let y=.5;y<6.6;y+=.75)st(x,y,z,.5,.06,.5,0x6a6056)}for(const z of[21.2,25.4])for(const y of[6,6.6])st(-10.25,y,z,14,.1,.1,0x5a5148);for(let i=0;i<14;i++){st(-17+i*1.04,6,25.4,.06,.66,.06,0x6a6056);if(i%3==0)st(-17+i*1.04,6.55,23.3,.1,.1,4.2,0x5a5148)}st(-10.25,0,23.3,12.5,.5,3.6,0x4a4744);
   // 가운데 계단: 차양과 난간
   const n=HQ?36:18,rise=(R+1)/n,run=(V0-V1-1)/n;for(let i=0;i<n;i++){const z=V0-(i+.5)*run;st((U1+U2)/2,rise*(i+1)-rise-.3,z,U2-U1-.8,rise+.3,run+.02,i%2?0xa9a59a:0xb3afa4)}
   for(const q of[U1+.4,U2-.4])for(let i=0;i<9;i++){const z=V0-(i+.5)*(V0-V1-1)/9,h=(R+1)*(i+.5)/9;if(z>18)st(q,-.5,z,.3,h+1.5,2.5,0xb8b9b4);st(q,h+.5,z,.08,1.5,2.5,0x8fa9ac)}
   B.glass.box((U1+U2)/2,R+5.6,13,U2-U1,.16,11,0xbfd8dc,0,12);for(let z=8;z<=18;z+=2.5)st((U1+U2)/2,R+5.4,z,U2-U1,.18,.18,0xd3d8da);
   // 역사: 회색 간판 벽과 초록빛 유리
   f(U2,U2+8,-1,HS+1.6,18,'flat',0x9aa0a4);pan(U2,U2+8,0,HS,18);f(U2+8,UE,4.6,HS-1.4,18,'glassB',0x5f9a8a,10);f(U2+8,UE,-1,4.6,18,'flat',0x8a8f90);f(U2+8,UE,HS-1.4,HS,18,'flat',0xb5b9b8);for(let i=0;i<=8;i++)st(lerp(U2+8,UE,i/8),4.6,18,.13,HS-6,.16,0xd6dcdc);for(let y=4.6;y<HS-1;y+=1.9)st((U2+8+UE)/2,y,18,UE-U2-8,.1,.16,0xd6dcdc);
   B.lit.wall(27.5,.2,18.06,12,3.6,0,0xffffff,lUV(1));st(27.5,4,18.9,15.5,.24,2,0x4a5054);sub(U2,13,-PI/2,()=>{f(-5,5,0,HS,0,'glassB',0x5f9a8a,10)});sub(UE,0,PI/2,()=>{f(-18,-8,-1,HS,0,'flat',0x9aa0a4);f(-8,8,G0,HS,0,'flat',0x9aa0a4)});sub((U1+UE)/2,-8,PI,()=>f(-15.5,15.5,-1,HS,0,'flat',0x9aa0a4));
   B.flat.flat((U2+UE)/2,HS,13,UE-U2,10,0x8f9390);B.flat.flat((U1+UE)/2,HS,0,UE-U1,16,0x8f9390);st((U1+UE)/2,G0,8,UE-U1,HS-G0,.2,0x9aa0a4);for(let k=0;k<3;k++)st(18+k*6,HS,0,3.6,1.6,2.6,0xa3a8a8);st(U2+4,HS,16,8,1.6,4,0x9aa0a4);B.glow.flat(-10,.2,26,44,14,0xfff0cf)});
  bg(-24.5,20.2,H-3.4,0,'MEGABOKS','#6a45c8',17);bg(U2+4,18.25,HS-.2,0,'신촌역','#2f5fa8',7);bg(-17,-8.2,H-5,PI,'MEGABOKS','#6a45c8',15);
  tx(-22.5,20.16,18.4,11,13,0,(g,a,b)=>{g.fillStyle='#4a36a0';g.fillRect(0,0,a,b);g.fillStyle='#fff';g.font=`900 ${b*.11}px ${FONT}`;g.fillText('대학생',a/2,b*.2);g.fillStyle='#ffe27a';g.fillText('7,000원',a/2,b*.36);g.fillStyle='#fff';g.fillText('중·고등학생',a/2,b*.6);g.fillStyle='#ffe27a';g.fillText('6,000원',a/2,b*.76)});
  lt(-22.5,20,()=>{st(-22.5,4.9+2.2,20.05,11.4,4.6,.12,0x9fa4a5)});
  // ── 광장 ── 푸른색과 갈색이 섞인 바둑판, 금속 조형물, 산울타리
  {const C=[0x8297a8,0xa58462,0xbab099,0x93a5b0,0xb08f6c];for(let u=UW;u<U1+10;u+=3)for(let v=20;v<41;v+=3){const q=[W(u,v),W(u,v+3),W(u+3,v+3),W(u+3,v)];if(q.some(a=>GK[gi(...a)]==2))continue;chunk(...q[0]);const g=u<-22;B.walk.poly(q.map(a=>[a[0],(GK[gi(...a)]?hgt(...a):gy)+.07,a[1]]),[0,1,0],col(g?[0x7d8a7c,0x87927f][(u+v)/3&1]:C[floor(hs2(u,v)*5)]),[[0,0],[0,.8],[.8,.8],[.8,0]])}
   lt(-2,31,()=>{const t=new T.TorusGeometry(1.5,.34,10,26);B.paint.geo(t,-2,2.3,31,0xe3e8ea,.72,1.35,1);const t2=t.clone();t2.rotateY(1.1);B.paint.geo(t2,-1.5,2,31.3,0xcdd5d8,.6,1.1,.8);st(-2,0,31,2.6,.25,2,0x6b6f70);
    for(let i=0;i<5;i++)st(-35+i*3.6,0,25+i%2*6,2.2,.45,.6,0x8a8c86);for(const[x,z]of[[16,30.5],[19.5,31.5]]){st(x,0,z,2.2,2.5,1.8,0xe8eaea);st(x,2.5,z,2.5,.3,2.1,0x2f6fb5);B.neon.wall(x,1,z+.92,1.6,1,0,0xfff0d0)}});lc(-2,31,0,()=>addCol(0,0,2.6,2,4));for(const[x,z]of[[16,30.5],[19.5,31.5]])lc(x,z,0,()=>addCol(0,0,2.2,1.8,2.6));
   for(let u=-30;u<4;u+=1.7){const a=W(u,40);if(GK[gi(...a)])continue;lt(u,40,()=>B.flat.geo(SPH,u,.5,40,[0x3a4a24,0x44562a][abs(u*10|0)&1],1.1,.75,.7))}CROWD.push({x:W(-10,30)[0],z:W(-10,30)[1],s:sin(ry),c:cos(ry),a:12,b:5,n:touch?7:14})}
  // ── 옛 신촌역: 1920년대 작은 역사 ──
  {const u=27,v=25.5;fill(u-7,u+7,v-4,v+4,1);lc(u,v,0,()=>{addCol(0,0,11,6.4,6);foot(13,8);nameP('옛 신촌역',3.1,4,'#6a4a3a')});lt(u,v,()=>sub(u,v,0,()=>{box(0,.1,0,11,3.6,6.4,0xd8b84e);box(0,.1,0,11.1,.9,6.5,0x8f6a50);B.flat.prism([[-4,3.6],[0,7],[4,3.6]],12.4,0x4a4440);B.flat.prism([[-2.4,3.6],[0,6.4],[2.4,3.6]],2.4,0xe0c468,0,0,0,2.6,PI/2);for(const s of[-1,1])for(const q of[2,4])B.lit.wall(s*q,1.3,3.24,1.1,1.5,0,0xffffff,lUV(0));box(0,.1,3.9,2,2.6,.1,0x5a4636);cyl(.62,.62,.08,0,4.6,3.8,0xf4f0e4)}))}
  // ── 동쪽 주차장과 둥근 돌담 ──
  {const PX=[];for(let i=0;i<6;i++)for(const v of[17,30])PX.push([40+i*3,v]);lt(48,24,()=>{B.flat.flat(48.5,.07,23.5,20,19,0x55585a);for(const[u,v]of PX)B.mark.flat(u-1.4,.1,v,.1,4.6,0xe8e8e4)});PX.forEach(([u,v],i)=>{const a=W(u,v);if(GK[gi(...a)]||i%4==1)return;const c=[0xe8eaea,0x2a2d30,0x8f979b,0x7a2b2b,0x2f4f7f][i%5];lt(u,v,()=>{B.paint.box(u,.35,v,1.8,.65,4.2,c);B.paint.box(u,1,v-.1,1.55,.5,2.2,0x23282c);for(const q of[-.8,.8])for(const w of[-1.3,1.3])B.flat.box(u+q,0,v+w,.25,.6,.6,0x141416)});lc(u,v,0,()=>addCol(0,0,1.9,4.3,1.5))});
   for(let k=0;k<9;k++){const a=1.75+k*.15,u=52+cos(a)*16,v=20+sin(a)*14,w=W(u,v);if(GK[gi(...w)])continue;lt(u,v,()=>B.gr.box(u,-.5,v,2.5,1.9,.5,0xd8cdb0,atan2(cos(a)*14,-sin(a)*16)*0+(PI/2-a)));lc(u,v,0,()=>addCol(0,0,2.2,1.6,1.3))}}
  LMK.push(['신촌기차역',...W(-10,28)])}
 // ── 로터리 ── 마른 잔디 섬, 노란 테, 양쪽의 빗금 안전지대
 {const q=E.filter(e=>e.nm=='신촌로터리');const C=[q,0].flat().filter(Boolean).reduce((a,e)=>[a[0]+(e.a.x)/q.length,a[1]+e.a.z/q.length],[0,0]),cx0=-654,cz0=176,y=q[0].a.y,ring=(r,h,c,m='flat',dx=0,dz=0)=>{const v=[];for(let k=0;k<40;k++){const a=-k*PI/20;v.push([cx0+dx+cos(a)*r,y+h,cz0+dz+sin(a)*r])}B[m].poly(v,[0,1,0],col(c),v.map(p=>[p[0]/4,p[2]/4]))};
  for(let x=-10;x<=10;x++)for(let z=-10;z<=10;z++)if(hypot(x,z)<9){const k=gi(cx0+x,cz0+z);if(GK[k]!=2)occ[k]=3}
  later(cx0,cz0,0,0,()=>{XF=null;ring(8.7,.2,0xe0aa2a);ring(8.45,.24,0x7c674a);for(let k=0;k<4;k++)ring(7.6-k*.9,.3+k*.1,[0x86704c,0x8b7550,0x907a53,0x947e57][k]);ring(4,.72,0xb5a47e);ring(3.2,.78,0xa99870);for(let k=0;k<(touch?20:60);k++){const a=k*2.4,r=8*sqrt(hs2(k,3));B.flat.geo(SPH,cx0+cos(a)*r,y+.3+(1-r/8.4)*.42,cz0+sin(a)*r,[0x6f6038,0x8a7a4c,0x5f5a34][k%3],.5,.12,.35)}
   B.flat.box(cx0+6,y,cz0+4.5,.09,2.4,.09,0x8a9094);B.paint.box(cx0+6,y+1.7,cz0+4.5,.7,.7,.06,0x2f5fb8)});
  setP(cx0,y,cz0,0);addCol(0,0,11,11,1);XF=null;
  for(const[a0,sx,sz]of[[0,-1,1],[1,1,1]]){const A=[cx0+sx*16.2,cz0+sz*9.2],b=[cx0+sx*8.6,cz0+sz*17.5],c=[cx0+sx*20.5,cz0+sz*19.5],mid=[(A[0]+b[0]+c[0])/3,(A[1]+b[1]+c[1])/3],P3=[A,b,c];for(let i=0;i<=12;i++)for(let j=0;j<=12-i;j++){const k=gi(A[0]+(b[0]-A[0])*i/12+(c[0]-A[0])*j/12,A[1]+(b[1]-A[1])*i/12+(c[1]-A[1])*j/12);if(!GK[k])occ[k]=3}
   later(...mid,0,0,()=>{XF=null;const T3=(s,h,cc,m)=>{const v=P3.map(p=>[lerp(mid[0],p[0],s),y+h,lerp(mid[1],p[1],s)]);const o=(v[1][0]-v[0][0])*(v[2][2]-v[0][2])-(v[1][2]-v[0][2])*(v[2][0]-v[0][0]);if(o>0)v.reverse();B[m].poly(v,[0,1,0],col(cc),v.map(p=>[p[0]/8,p[2]/8]))};for(let k=0;k<6;k++){T3(1-k*.16,.21+k*.008,0xd8a52a,'flat');T3(.97-k*.16-.02,.214+k*.008,0x4a4a48,'flat')}})}}
 // ── 둘레 건물 ── 층마다 초록 유리 띠를 두른 상가들
 {const K=campKit({Sc:1,gx:a=>a,gz:a=>a,ux:a=>a,uz:a=>a,W:(a,b)=>[a,b],inP:HU.inP},{FH:2.9,sc:'#2b3138'}),sh=(a,b,c,d,F,o,nm,ex,ez)=>{const Q=[[a,c],[b,c],[b,d],[a,d]];for(let x=a-.6;x<=b+.6;x+=1.1)for(let z=c-.6;z<=d+.6;z+=1.1){const k=gi(x,z);if(GK[k]||occ[k]==1&&x>a+.8&&x<b-.8&&z>c+.8&&z<d-.8)return}K.bld(Q,F,{...o,e:nm?[[ex,ez,nm]]:[]})};
  sh(-632,-618,186,198,10,{c:0x8f8578,st:'b',g:0x5f8f7c},'신촌 르메이에르',-625,182);sh(-616,-605,185,197,9,{c:0x97867a,st:'b',g:0x5f8f7c},'그린약국',-610,181);sh(-603,-594.5,184,196,5,{c:0x8a5a4e,st:'w'},'이대앞 안경',-598,180);sh(-639,-628,202,213,4,{c:0x7a3a34,st:'w'},'붉은 벽돌집',-644,207);sh(-639,-627,216,226,6,{c:0xa39c8e,st:'b'},'신촌 하숙집',-644,221);
sh(-613,-600,121,135,14,{c:0xcbbfa6,st:'p',c2:0xb5a98f});
  // 로터리 남쪽은 작은 상가가 빽빽하다: 줄을 맞춰 채운다
  const NM=['신촌 분식','민들레영토끼','아트박수','신촌 노래연습장','만화방','기차역 오피스텔','형제갈비집','복성각 짜장','신촌 사진관','옷가게 이화','숨은 헌책방','떡볶이 골목','수제화 거리','찻집 기차길','고시원'],CC=[0xa88f78,0x8a5240,0xb59a4a,0x77838a,0xb0703a,0x9a9890,0x6f5a4a,0xa39c8e];let n=0;
  for(const[x0,x1,rows]of[[-742,-662,[[190,1],[204,0],[216,-1]]],[-644,-604,[[190,1],[203,0],[215,-1]]],[-612,-592,[[186,1],[198,0]]]])for(const[z,f]of rows)for(let x=x0;x<x1-8;){const w=8.5+hs2(x,z)*4.5,d=10+hs2(z,x)*1.2,F=2+floor(hs2(x+3,z)*(f?5.5:3.5)),k=n++;sh(x,x+w,z,z+d,F,{c:CC[floor(hs2(x,z+9)*8)],st:'bwbc'[k%4],g:0x5f8f7c},f&&k%2?NM[k%NM.length]:'',x+w/2,f>0?z-4:z+d+4);x+=w+1.2}
  for(const[a,b,c,d]of[[-752,-658,180,234],[-648,-588,180,232],[-752,-706,138,170],[-632,-584,132,168]])K.yard([[a,c],[b,c],[b,d],[a,d]],0x6b6a66,'walk',.06,3);
  for(let x=-748;x<-588;x+=1.5)for(let z=182;z<230;z+=1.5){const k=gi(x,z);if(!GK[k]&&!occ[k])occ[k]=3}}
 // 세브란스병원: 20층 본관, 암병원, 제중관과 어린이병원
 mark('신촌 세브란스병원',126.9456,37.5607,72,40,()=>{const G=0xe6e8e6,W=0xc9ccc8,Q=XF;SP.sev={p:xw(0,16)};B.walk.flat(0,.14,14,71,12,0xc4bfb2,[[0,0],[18,0],[18,3],[0,3]]);
  later(Q.x,Q.z,0,Q.y,()=>{const WH=0xc3c8c8,LG=0xaab1b2,
    // 벽 한 장: p에서 q로, 바깥은 진행 방향의 오른쪽. v0와 v1은 아래 높이, t0와 t1은 위 높이
    wl=(m,p,q,v0,t0,c,o=0,v1=v0,t1=t0,su=7,sv=7)=>{const dx=q[0]-p[0],dz=q[1]-p[1],l=hypot(dx,dz),n=[-dz/l,0,dx/l],a=[p[0]+n[0]*o,p[1]+n[2]*o],b=[q[0]+n[0]*o,q[1]+n[2]*o];B[m].poly([[a[0],v0,a[1]],[b[0],v1,b[1]],[b[0],t1,b[1]],[a[0],t0,a[1]]],n,col(c),[[0,v0/sv],[l/su,v1/sv],[l/su,t1/sv],[0,t0/sv]])},
    mx=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)];
   // ── 연세암병원 ── 왼쪽은 반듯한 유리면, 오른쪽은 둥글게 휘어 돌아가는 유리면. 밝은 돌 테두리가 왼쪽과 위를 감싼다 (사용자가 준 사진)
   const A=[-34,-5],Bq=[-21,8],C=[5,-4],N=9,CV=[];for(let i=0;i<=N;i++){const t=i/N,u=1-t,M=[-4,13];CV.push([u*u*Bq[0]+2*u*t*M[0]+t*t*C[0],u*u*Bq[1]+2*u*t*M[1]+t*t*C[1]])}
   const top=t=>67-9*t*t,F0=23,F1=54,nf=10,fh=(F1-F0)/nf,bk=[C,[3,-15],[-31,-15],A];
   // 뒤쪽 면
   for(let i=0;i<3;i++)wl('conc',bk[i],bk[i+1],16,[58,60,66][i],WH,0,16,[60,66,66][i]);
   // 반듯한 면의 돌 테두리와 유리
   const p1=mx(A,Bq,.24);wl('flat',A,p1,16,66,WH);wl('flat',p1,Bq,F1,66,WH,0,F1,67);wl('glassB',p1,Bq,F0,F1,0x86a9bb,-.5);wl('flat',p1,Bq,20.4,F0,LG,-.7);
   CV.slice(1).forEach((q,i)=>{const p=CV[i],a=i/N,b=(i+1)/N;wl('flat',p,q,F1,top(a),WH,0,F1,top(b));wl('glassB',p,q,F0,F1,0x86a9bb,-.5);wl('flat',p,q,20.4,F0,0x7e878a,-1.4)});
   // 층마다 흰 띠와 세로 살, 군데군데 밝은 유리
   const faces=[[p1,Bq],...CV.slice(1).map((q,i)=>[CV[i],q])];faces.forEach(([p,q],k)=>{for(let f=0;f<=nf;f++){const y=F0+f*fh;wl('flat',p,q,y-.35,min(F1,y+.5),f%nf?0x9fb0b7:WH,-.1);if(f<nf)for(let v=0;v<(k?1:3);v++){const a=k?0:v/3,b=k?1:(v+1)/3,h=hs2(k*3+v,f);if(h>.72)wl('flat',mx(p,q,a+.04),mx(p,q,b-.04),y+.6,y+fh-.5,h>.9?0x7f9fae:0x5f8294,-.3)}}
     for(let v=0;v<(k?2:5);v++){const c=mx(p,q,v/(k?2:5));B.flat.box(c[0],F0,c[1],.16,F1-F0,.16,0x9fb0b6)}});
   // 지붕과 돌 이음매
   B.flat.poly([A,...[...CV].map(c=>c),[3,-15],[-31,-15]].map(c=>[c[0],57.5,c[1]]),[0,1,0],col(0x8f9695));for(const y of[20,26,32,38,44,50,56,62])wl('flat',A,p1,y,y+.09,0x9aa2a3,.03);for(let f=0;f<2;f++)wl('flat',p1,Bq,58+f*4,58.09+f*4,0x9aa2a3,.03);
   B.flat.box(-20,57.5,-8,14,5,8,0xb4babb);
   // 낮은 층 왼쪽: 모난 유리 상자 둘
   const D=[[-36,-3],[-22,12],[-7,12.4]];for(let i=0;i<2;i++){wl('flat',D[i],D[i+1],0,17,WH);wl('glassB',mx(D[i],D[i+1],.08),mx(D[i],D[i+1],.94),8.6,15.4,0x9fc0cc,.06);wl('glassB',mx(D[i],D[i+1],.08),mx(D[i],D[i+1],.94),.4,6.6,0x7f9aa6,.06);for(let v=0;v<=8;v++){const c=mx(D[i],D[i+1],.08+v*.1075);B.flat.box(c[0],.4,c[1],.2,15,.2,0xc9d0d1)}}
   wl('conc',[-36,-16],D[0],0,17,WH);wl('conc',[-7,-16],[-36,-16],0,17,WH);B.flat.poly([D[0],D[1],D[2],[-7,-16],[-36,-16]].map(c=>[c[0],17,c[1]]),[0,1,0],col(0x8c938f));
   // 낮은 층 오른쪽: 살을 촘촘히 세운 옅은 돌 면과 비스듬히 잘린 유리 상자
   wl('flat',[-7,12.4],[19,12.4],0,16,0xaeb0a6);for(let i=0;i<(touch?16:34);i++)B.flat.box(-6.6+i*(touch?1.6:.76),5.4,12.5,.16,10.4,.3,0xc6c8bd);for(const y of[5.4,8.9,12.4,15.7])B.flat.box(6,y,12.6,26,.3,.4,0xd4d6cd);wl('glassB',[-7,12.4],[19,12.4],8,15.4,0x9db4b8,.02);
   B.flat.poly([[19,0,12.4],[22,0,13.2],[25,17,13.2],[19,17,12.4]],[0,0,1],col(0x70777a));B.glassB.poly([[22,0,13.2],[37,0,11],[37,17,11],[25,17,13.2]],[.14,0,.99],col(0x8fb6c4),[[0,0],[2.1,0],[2.1,2.4],[.4,2.4]]);for(let y=2.8;y<17;y+=2.8)B.flat.poly([[22+y*.176,y,13.3],[37,y,11.1],[37,y+.35,11.1],[22+y*.176,y+.35,13.3]],[.14,0,.99],col(0xd3dadb));
   wl('glassB',[37,11],[37,-16],0,17,0x8fb6c4);wl('conc',[37,-16],[-7,-16],0,16.5,WH);B.flat.poly([[-7,16.6,12.4],[19,16.6,12.4],[25,16.6,13.2],[37,16.6,11],[37,16.6,-16],[-7,16.6,-16]],[0,1,0],col(0x8c938f));
   // 옥상 정원
   for(let i=0;i<(touch?12:30);i++){const x=-34+i*(touch?5.6:2.3)+hs2(i,2),z=(x<-22?lerp(-1,10,(x+34)/12):10.8)-1.6-hs2(i,5)*2;B.flat.geo(SPH,x,17.5,z,[0x35552b,0x47693a,0x567a42][i%3],1.3+hs2(i,7),.8+hs2(i,8)*.9,1.2)}for(const[p,q]of[[D[0],D[1]],[D[1],D[2]],[[-7,12.4],[19,12.4]],[[25,13.2],[37,11]]])wl('flat',p,q,17.6,17.75,0xc9d0d1,-.3);
   addCol(.5,-2,73,28,17);addCol(-15,-5,36,19,66);
   // ── 세브란스 본관 ── 뒤쪽에 선 스무 층 병동
   B.conc.box(21,16,-10.5,30,48,11,W,0,12);for(let f=0;f<15;f++)B.flat.box(21,18.6+f*3.1,-10.5,30.3,.42,11.4,G);B.flat.box(21,64,-10.5,30.6,1.4,11.6,G);B.flat.box(21,65,-11,16,4,7,W);addCol(21,-10.5,30,11,66);
   for(const s of[-1,1])B.flat.box(-12+s*7,.1,17.4,.5,4.6,.5,W);B.flat.box(-12,4.6,15,16,.4,6,0x8d9296);
   // 응급실 입구
   B.neon.box(6,4.2,12.6,9,1.3,.1,0xe02a2a);B.lit.wall(6,.2,12.25,8,3.6,0,0xffffff,lUV(1));for(const s of[0,1])sub(3+s*7,18.6,PI/2,()=>{B.paint.box(0,.4,0,2,2,5,0xf2f2ee);B.flat.box(0,1.3,-.2,2.04,.3,4.4,0xc9302a);B.flat.box(0,1.5,2.52,1.7,.7,.04,0x20282e);B.neon.box(0,2.4,1.6,1.4,.2,.3,0xff3a3a);for(const a of[-1,1])for(const b of[-1,1])dt(a*.9,0,b*1.6,.25,.7,.7,0x15171a);addCol(0,0,2,5,2.5)});B.glow.flat(-10,.25,16,60,12,0xeaf6ff)});
  BIG.push([Q.x+21,Q.y+61,Q.z-4.6,0,'세브란스병원','#bfe6ff',20]);
  later(Q.x,Q.z,0,0,()=>{const r=-PI/4,n=[-.7071,.7071],tx=(g,t,x,y,s,c,w)=>{g.fillStyle=c;g.font=`800 ${s}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y,w)};label(12.4,2.9,Q.x-25.6+n[0]*.16,Q.y+61.6,Q.z+3.4+n[1]*.16,r,(g,w,h)=>{g.fillStyle='#c3c8c8';g.fillRect(0,0,w,h);g.strokeStyle='#33474f';g.lineWidth=h*.07;g.beginPath();g.arc(w*.12,h/2,h*.34,0,7);g.stroke();g.beginPath();g.arc(w*.12,h/2,h*.2,0,7);g.stroke();tx(g,'연세암병원',w*.61,h*.53,h*.72,'#33474f',w*.72)},1);
   label(10.5,1.7,Q.x-13.6,Q.y+60.5,Q.z+10.35,-.03,(g,w,h)=>{g.fillStyle='#c3c8c8';g.fillRect(0,0,w,h);tx(g,'YONSEI CANCER CENTER',w/2,h*.54,h*.7,'#46585f',w*.97)},1)});
  LMK.push(['연세암병원',Q.x-26,Q.z+14]);nameP('응급실',4.35,12.9,'#c9302a');for(let i=0;i<6;i++)tree(...xw(-32+i*9,17.6),.9,i%2);CROWD.push({x:Q.x-12,z:Q.z+15,s:0,c:1,a:16,b:2,n:8})},0);
}
