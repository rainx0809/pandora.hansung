/* ═════ 코엑스 블록 ═════  (07-buildings.js의 블록이 이어진다)
   코엑스, 스타필드 코엑스몰, 별마당도서관, 트레이드타워, 아셈타워, 파르나스, 도심공항, 백화점, 호텔 두 동.
   OpenStreetMap의 윤곽을 영동대로에 맞춰 돌린 배치다. U 동쪽, V 남쪽(게임 미터), 도서관과 몰 복도는 걸어 들어간다.
   COX: 도서관 2층과 에스컬레이터 높이. 04의 twAt이 바닥으로 쓴다 */
{const RY=.208,CS1=cos(RY),SN=sin(RY),X0=1447,Z0=1435,Y=4.35,W=(u,v)=>[X0+u*CS1+v*SN,Z0-u*SN+v*CS1],inv=(x,z)=>[(x-X0)*CS1-(z-Z0)*SN,(x-X0)*SN+(z-Z0)*CS1],
 lt=(u,v,ry,fn,y=Y)=>{const[x,z]=W(u,v);later(x,z,RY+ry,y,fn)},cl=(u,v,w,d,h,ry=0)=>{const[x,z]=W(u,v);setP(x,Y,z,RY+ry);addCol(0,0,w,d,h);XF=null},rl=(u,v,w,d,y,h)=>{const[x,z]=W(u,v);setP(x,Y+y,z,RY);colUp=1;addCol(0,0,w,d,h);colUp=0;XF=null},
 wh=0xa9aaa6,st=0x7f888c,inP=HU.inP,rect=(u0,u1,v0,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
 level(...W(9,-10),130,214,RY,Y);
 // 블록 전체 바닥
 {const cell=new Map();for(let u=-54;u<78;u+=3)for(let v=-114;v<96;v+=3){const q=[[0,0],[0,3],[3,3],[3,0]].map(([a,b])=>W(u+a,v+b));if(q.some(p=>GK[gi(...p)]))continue;const[x,z]=W(u+1.5,v+1.5);for(const p of[...q,[x,z]]){const k=gi(...p);if(occ[k]!=1)occ[k]=3}const key=floor(x/36)+','+floor(z/36);let l=cell.get(key);if(!l)cell.set(key,l=[]);l.push([u,v,x,z])}
  for(const l of cell.values())later(l[0][2],l[0][3],0,0,()=>{XF=null;chunk(l[0][2],l[0][3]);for(const[u,v]of l)B.walk.poly([[u,v],[u,v+3],[u+3,v+3],[u+3,v]].map(([a,b])=>{const[x,z]=W(a,b);return[x,hgt(x,z)+.06,z]}),[0,1,0],col((floor(u/3)+floor(v/3))%2?0x8f8d88:0x86847f),[[u/3.2,v/3.2],[u/3.2,(v+3)/3.2],[(u+3)/3.2,(v+3)/3.2],[(u+3)/3.2,v/3.2]])})}
 const mark1=(P,o=1)=>{const a=P.map(p=>p[0]),b=P.map(p=>p[1]);for(let u=min(...a);u<=max(...a);u++)for(let v=min(...b);v<=max(...b);v++)if(inP(P,u,v)){const k=gi(...W(u,v));if(!GK[k])occ[k]=o}};
 const bx=(u0,u1,v0,v1,h)=>{const P=rect(u0,u1,v0,v1);mark1(P);cl((u0+u1)/2,(v0+v1)/2,u1-u0,v1-v0,h);mapB.push([...W((u0+u1)/2,(v0+v1)/2),u1-u0,v1-v0,RY])};
 const big=(u,v,y,ry,t,c,s)=>{const[x,z]=W(u,v);BIG.push([x,Y+y,z,RY+ry,t,c,s])};
 const plat=(P,y,c,up=1,m='flat')=>{const X=XF;XF=null;const V=P.map(p=>new T.Vector2(...W(...p)));for(const t of T.ShapeUtils.triangulateShape(V,[])){const q=t.map(i=>[V[i].x,Y+y,V[i].y]),cr=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);if(cr*up>0)q.reverse();B[m].poly(q,[0,up,0],col(c),q.map(p=>[p[0]/4,p[2]/4]))}XF=X};

 // ───── 코엑스 본관: 세 덩이와 그 사이 몰 복도 ─────
 const H=20,CH1=7.4,KN=[9,21],KE=[-50,-40],MS=[[[-12,-105],[9,-105],[9,0],[-31,0],[-38,-48],[-38,-88],[-12,-94]],[[21,-105],[44,-105],[44,-62],[58,-60],[60,-50],[21,-50]],[[21,-40],[61.5,-40],[66,-32],[70,-22],[69,-10],[62,0],[21,0]]],HALL=[rect(9,21,-105,0),rect(21,60,-50,-40)];
 for(const[mi,P]of MS.entries()){mark1(P);P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/l,-(q[0]-p[0])/l],ry=atan2(n[0],n[1]),mu=(p[0]+q[0])/2,mv=(p[1]+q[1])/2;cl(mu-n[0]*.8,mv-n[1]*.8,l,1.6,H+1,ry);{const[a,b]=W(mu-n[0]*2,mv-n[1]*2);mapB.push([a,b,l,4,RY+ry])}
   const inn=p[0]==q[0]&&KN.includes(p[0])||p[1]==q[1]&&KE.includes(p[1]);if(inn)return;
   lt(mu,mv,ry,()=>{B.glassB.wall(0,0,0,l,H,0,0x86a0ac,[[0,0],[l/7,0],[l/7,H/7],[0,H/7]]);box(0,0,.1,l,.9,.4,0x6f7476);box(0,6.6,.15,l+.2,.45,.5,wh);box(0,13.2,.15,l+.2,.45,.5,wh);box(0,H-.6,.5,l+1,1.5,1.5,wh);const k=max(1,Math.round(l/5.5));for(let j=0;j<k;j++){const a=-l/2+j*l/k,b=a+l/k;beam(a,.9,(a+b)/2,H-.6,.3,.35,wh,.45);beam(b,.9,(a+b)/2,H-.6,.3,.35,wh,.45)}})})}
 lt(12,-50,0,()=>{for(const P of[...MS,...HALL])plat(P,H+.3,0x84888a);// 지붕: 둥근 채광창과 기계실
  for(const[u,v,w,d]of[[-14,-60,26,34],[-12,-20,24,18],[42,-20,26,20],[32,-82,16,24]]){const[x,z]=W(u,v),X=XF;XF={...X,x,z};B.glassB.box(0,H+.3,0,w,2.2,d,0x8aa2ad,0,12);side([[-w/2-.4,H+2.5],[w/2+.4,H+2.5],[w*.2,H+4.3],[-w*.2,H+4.3]],d+.6,wh);XF=X}});
 // 복도 출입구 위
 const head=(u,v,ry,w,t)=>{lt(u,v,ry,()=>{B.glassB.box(0,CH1,-1.5,w,H-CH1,3,0x86a0ac,0,7);box(0,CH1-.3,.5,w+.6,.7,2.4,wh);box(0,H-.6,.5,w+1,1.5,1.5,wh);B.neon.box(0,CH1-.36,.6,w-1,.08,1.8,0xfff3da);for(const s of[-1,1])box(s*(w/2-.3),0,.3,.6,CH1,1,wh)});big(u+sin(ry)*.7,v+cos(ry)*.7,13.6,ry,t,'#ffffff',t.length>8?w*1.05:w*.95);big(u+sin(ry)*1.9,v+cos(ry)*1.9,CH1+1.1,ry,'스타필드 코엑스몰','#ffe2b0',w*.8)};
 head(15,-105,PI,12,'COEX 북문');head(60.3,-45,PI/2,10,'COEX 동문');
 big(-10,1.1,16.2,0,'COEX','#ffffff',13);big(53,.8,16.2,0,'COEX','#ffffff',9);

 // ── 몰 복도 안 ──
 const SHN=[['유신사','#f4f4f2','#111'],['올리브용','#9ccf3a','#fff'],['나이커','#111','#fff'],['스타박스','#0b5a3c','#fff'],['다있소','#d3232f','#fff'],['메가빡스','#3a1d6e','#fff'],['애뿔스토어','#e9ebec','#333'],['좌라','#fff','#111'],['카카옹프렌즈','#f7d93a','#3a2416'],['버거퀸','#7a2a14','#ffd27a'],['코엑스 아쿠아리움','#0d4f86','#bfe9ff'],['영풍당 책방','#1d3f2c','#f2e6c4'],['렉없는 PC방','#1a1030','#7df0ff'],['이솦','#3c3a33','#efe7d2'],['배스킨라면스31','#f06aa6','#fff'],['GS52','#1f5fb5','#fff']];let sn=0;
 const shop=(u,v,ry,w)=>{const[t,bg,fg]=SHN[sn%SHN.length],c=sn++;lt(u,v,ry,()=>{box(0,0,0,w,CH1,.3,0xa8a6a1);B.sf.wall(0,.12,.2,w-.7,3.5,0,0xffffff,sUV(c%8));B.neon.box(0,3.62,.3,w-.6,.1,.3,0xfff0d0);box(-w/2,0,.22,.5,CH1,.5,0xb4b3ae);B.paint.box(0,3.75,.25,w-.6,1.5,.25,0x8d8f90);const X=XF;label(w-.9,1.3,X.x+X.s*.42,Y+4.5,X.z+X.c*.42,RY+ry,(g,a,b)=>{g.fillStyle=bg;g.fillRect(0,0,a,b);g.fillStyle=fg;g.font=`900 ${b*.56}px ${FONT}`;g.fillText(t,a/2,b*.54,a*.9)},1);B.glow.flat(0,.12,1.8,w,3.4,0x8a7a5a)})};
 for(let v=-101;v<-2;v+=7.07){const c=v+3.5;if(c<-53.5||c>-36.5)shop(21,min(c,-3.6),-PI/2,7);shop(9,min(c,-3.6),PI/2,7)}for(let u=24.6;u<58;u+=7){shop(u,-50,0,7);shop(u,-40,PI,7)}
 const fl=(P)=>plat(P,.13,0x6e6b65,1,'paint');
 lt(15,-50,0,()=>{for(const P of HALL){fl(P);plat(P,CH1,0x9d9d99,-1)}});
 // 천장을 따라 물결치는 흰 띠와 바닥의 길잡이 띠
 for(let v=-102;v<-2;v+=10)lt(15,v+5,0,()=>{const n=touch?4:8;for(let i=0;i<n;i++){const a=-5+i*10/n,b=a+10/n,f=z=>sin((z+v)*.16)*2.4;for(const[o,w,c]of[[0,1.5,0xffffff],[3.1,.25,0xffe9c8],[-3.1,.25,0xffe9c8]]){const x=f(a)+o,y=f(b)+o;B.neon.poly([[x-w/2,CH1-.12,a],[x+w/2,CH1-.12,a],[y+w/2,CH1-.12,b],[y-w/2,CH1-.12,b]],[0,-1,0],col(c))}B.flat.poly([[f(a)-.25,.15,a],[f(b)-.25,.15,b],[f(b)+.25,.15,b],[f(a)+.25,.15,a]],[0,1,0],col(0x5d6468))}});
 for(let u=25;u<58;u+=6)lt(u,-45,0,()=>{for(const z of[-2.6,0,2.6])B.neon.box(0,CH1-.14,z,5.6,.06,z?.25:1.4,z?0xffe9c8:0xffffff)});
 for(const v of[-88,-70,-28,-14]){lt(15,v,0,()=>{box(0,0,0,1.5,.55,4,0x8d8a82);box(0,.55,0,1.7,.08,4.2,0x6d4a30);for(const z of[-1.2,0,1.2])B.flat.geo(SPH,0,.95,z,z?0x3f5a28:0x4d6a30,.55,.5,.6)});cl(15,v,1.7,4.2,1.7)}
 {const sg=(u,v,ry,t)=>lt(u,v,ry,()=>{for(const s of[-1,1]){const X=XF;label(5,.8,X.x+s*X.s*.1,Y+5.6,X.z+s*X.c*.1,RY+ry+(s>0?0:PI),(g,a,b)=>{g.fillStyle='#16191c';g.fillRect(0,0,a,b);g.fillStyle='#fff';g.font=`800 ${b*.52}px ${FONT}`;g.fillText(t[s>0?0:1],a/2,b*.54,a*.94)},1)}for(const x of[-2,2])box(x,6,0,.05,1.4,.05,0x3a3f43)});sg(15,-34,0,['↑ 동문 · 봉은사역','별마당도서관 ↑']);sg(15,-56,0,['↑ 봉은사역','↑ 별마당도서관 · 동문 ←']);sg(28,-45,PI/2,['← 별마당도서관','동문 · 영동대로 ↑'])}

 // ───── 별마당도서관 ─────
 const LU=13.5,LV=19,G2=5.4,HR=16.4,lw=(x,z)=>[LU+x,LV+z],E0=1,E1=-11,EX=[-.3,3.7],esc=z=>G2*clamp((E0-z)/(E0-E1),0,1),wood=0x8a6238,wd2=0x6b4826;
 mark1(rect(-6.5,33.5,0,38.5),3);mapB.push([...W(-5.6,19),.8,38,RY],[...W(LU,.4),39,.8,RY]);
 COX=(x,z)=>{const[u,v]=inv(x,z),a=u-LU,b=v-LV;if(abs(a)>19.3||b<-19||b>19)return null;if(b<E1)return Y+G2+.05;return a>EX[0]&&a<EX[1]&&b<E0?Y+esc(b)+.05:null};
 const BK=[0x8c2f2a,0x2f4f73,0xa88a4a,0x3f5f48,0x9a9486,0x6a4560,0xb06a34,0x38424a,0xa49c8a,0x7a2f3a,0x4d7080,0xb29a5c];
 /* 휘어진 큰 책장: cx cz R 둥근 가운데, a0 a1 각도, hi 높이, sd 1이면 안쪽(가운데)을 본다 */
 const shelf=(cx,cz,R,a0,a1,hi,two)=>{const L=(a1-a0)*R,n=Math.round(L/1.7),w=L/n;for(let i=0;i<n;i++){const a=a0+(i+.5)*(a1-a0)/n,x=cx+cos(a)*R,z=cz+sin(a)*R,ry=atan2(-cos(a),-sin(a));cl(...lw(x,z),w+.1,two?1.7:1.1,hi,ry);for(const sd of two?[0,1]:[0])lt(...lw(x+(sd?cos(a)*.95:0),z+(sd?sin(a)*.95:0)),ry+sd*PI,()=>{box(0,0,-.35,w+.12,hi,.3,wd2);box(0,0,-.1,w+.1,.5,.8,wd2);box(0,hi-.1,-.05,w+.14,.35,1,wood);box(-w/2,0,.05,.12,hi,.6,wood);
    const rh=touch?1.3:.65,N=floor((hi-.7)/rh);for(let j=0;j<N;j++){const y=.5+j*rh;box(0,y,.05,w,.07,.58,wood);B.neon.box(0,y+rh-.07,.27,w-.14,.045,.05,0xffd9a0);const m=touch?3:6;for(let k=0;k<m;k++){const q=hs2(i*13+k+sd*50,j*7+cx*3);if(q<.07)continue;const bw=(w-.16)/m,h=rh*(.66+q*.2);B.flat.wall(-w/2+.08+(k+.5)*bw,y+.07,.24-q*.08,bw*(.8+q*.19),h,0,BK[floor(hs2(k+i*5,j*11+cz)*12)]);if(!touch&&q>.5)B.flat.wall(-w/2+.08+(k+.5)*bw,y+.07+h*.62,.245-q*.08,bw*.7,.05,0,0xb9a878)}}})}};
 shelf(-6,1.5,11.5,PI*.73,PI*1.28,13);shelf(6.2,-4,11.5,-PI*.17,PI*.27,13);shelf(12.3,5,12,PI*.33,PI*.67,13,1);shelf(-12.2,5,12,PI*.35,PI*.68,8.5,1);
 lt(LU,LV,0,()=>{const w=39,d=38;B.paint.flat(0,.12,0,w,d,0x6c665b);for(let i=0;i<5;i++)B.flat.geo(new T.RingGeometry(3.6+i*2.7,3.72+i*2.7,40).rotateX(-PI/2),0,.14,7,0x6f6a5f);
  // 2층 둘레: 바닥, 난간, 카페
  {const g=(x0,x1)=>{box((x0+x1)/2,G2-.55,-15,x1-x0,.57,8,0xa39f95);B.neon.box((x0+x1)/2,G2-.62,-15,x1-x0-1,.07,.3,0xfff0d0);B.neon.box((x0+x1)/2,G2-.62,-12.5,x1-x0-1,.07,.3,0xfff0d0)};g(-19.5,19.5);B.flat.flat(0,G2+.04,-15,39,8,0x7c5a38);const r=(x0,x1)=>{box((x0+x1)/2,G2+1.05,-11,x1-x0,.09,.12,0xc4c6c4);B.clr.wall((x0+x1)/2,G2+.05,-11,x1-x0,1,0,0xbfd8dc);for(let x=x0;x<=x1+.01;x+=(x1-x0)/8)box(x,G2,-11,.06,1.05,.08,0x8a9296)};r(-19.5,-.3);r(3.7,19.5);
   for(const x of[-16,-11.5,-7,8,12.5,17]){cyl(.5,.5,.06,x,G2+.74,-14.4,0x8a6238);cyl(.05,.05,.74,x,G2,-14.4,0x2c3034);for(const s of[-1,1]){box(x+s*.95,G2+.42,-14.4,.46,.06,.46,0x8a6a48);box(x+s*1.15,G2+.48,-14.4,.05,.45,.46,0x8a6a48);box(x+s*.95,G2,-14.4,.06,.42,.06,0x2c3034)}B.neon.geo(SPH,x,G2+3.4,-14.4,0xffe0a8,.22,.18,.22);box(x,G2+3.5,-14.4,.03,7.4,.03,0x2c3034)}
   box(-3.5,G2,-17.6,9,1.1,1.1,0x6b4826);B.neon.wall(-3.5,G2+2,-18.6,9,2.2,0,0x3a2a1c);}
  // 에스컬레이터 두 대
  {const n=touch?12:24,dz=(E0-E1)/n;for(let i=0;i<n;i++){const z=E0-(i+.5)*dz,y=esc(z);for(const x of[.6,2.8])box(x,y-.5,z,1.3,.5+dz*.2,dz+.02,i%2?0x4a5054:0x565d61)}for(const x of[-.2,1.4,2,3.6]){beamZ(x,.95,E0+.8,G2+.95,E1-.3,.16,0x1f2326);beamZ(x,.45,E0+.6,G2+.45,E1,.5,0x9fb0b6);B.neon.box(x,.16,E0+.5,.1,.1,.5,0x7fe0a0)}beamZ(1.7,-.35,E0,G2-.35,E1,1.1,0x8d9498,3.6);B.paint.box(1.7,0,E0+.9,4.2,.14,1.6,0x9aa1a4)}
  // 가운데 안내대, 긴 책상과 등
  B.flat.geo(new T.CylinderGeometry(2.1,1.9,1.05,touch?14:28,1,true),8.3,.62,8.6,0x6b4826);B.flat.geo(new T.RingGeometry(1.5,2.3,28).rotateX(-PI/2),8.3,1.16,8.6,0xb0a48c);B.neon.geo(new T.CylinderGeometry(2.14,2.14,.07,28,1,true),8.3,.3,8.6,0xffdca0);
  for(const[x,z,l]of[[-9.5,-1,7],[-7.2,3.4,7],[-9,8,6],[11.3,-3.2,6.5]]){box(x,.72,z,l,.09,1.5,wood);for(const s of[-1,1])box(x+s*(l/2-.4),.1,z,.12,.62,1.2,0x2c3034);for(let k=-1;k<=1;k++){const u=x+k*l*.3;box(u,.81,z,.05,.5,.05,0xb08a4a);B.neon.box(u,1.28,z,.5,.08,.16,0xffe6b0);B.flat.box(u+.6,.81,z+.35,.36,.05,.26,BK[(k+3+floor(abs(x)))%12],.3);for(const s of[-1,1]){box(u,.44,z+s*1.25,.5,.07,.5,0x7a5836);box(u,.1,z+s*1.25,.08,.36,.08,0x2c3034);box(u,.5,z+s*1.5,.5,.5,.06,0x7a5836)}}}
  // 흰 벽과 유리 벽 틀, 들어가는 문
  const pane=(ax,fx,len,ry,gap)=>{const S=sin(ry),C=cos(ry),p=(a,y,o=0)=>[fx[0]+a*C+o*S,y,fx[1]-a*S+o*C],n=Math.round(len/3);for(let i=0;i<=n;i++){const a=-len/2+i*len/n,[x,,z]=p(a,0);const ing=gap&&a>gap[0]+.1&&a<gap[1]-.1;box(x,ing?5:0,z,.22,HR-(ing?5:0),.3,0xb9bdbd,ry)}for(const y of[5,8.8,12.6,HR-.3]){const[x,,z]=p(0,0);box(x,y,z,len,.2,.3,0xb9bdbd,ry)}const seg=(a,b,y,h)=>{const[x,,z]=p((a+b)/2,0);B.clr.wall(x,y,z,b-a,h,ry,0xa9cbd2);B.clr.wall(x,y,z,b-a,h,ry+PI,0xa9cbd2)};seg(-len/2,len/2,5,HR-5);if(gap){seg(-len/2,gap[0],0,5);seg(gap[1],len/2,0,5)}else seg(-len/2,len/2,0,5)};
  pane(0,[0,19.2],39,0,[-5,7]);pane(0,[19.3,0],38,PI/2,[-14,-5]);
  box(-19.4,0,0,.5,HR,38,0xa5a29a);box(0,CH1,-18.9,39,HR-CH1,.4,0xa5a29a);for(const s of[-1,1]){const a=s<0?-19.5:7.5,b=s<0?-4.5:19.5;box((a+b)/2,0,-18.9,b-a,CH1,.4,0xa5a29a)}
  // 유리 지붕: 살짝 부푼 격자
  {const f=x=>HR+2.2*(1-(x/19.5)**2),n=10;for(let i=0;i<=n;i++){const x=-19.5+39*i/n;box(x,f(x)-.1,0,.2,.45,38.4,0xc2c5c4);if(i<n){const x2=-19.5+39*(i+1)/n;for(let j=0;j<=10;j++)beam(x,f(x),x2,f(x2),.2,.18,0xc2c5c4,-19+j*3.8);B.clr.poly([[x,f(x)+.1,19],[x2,f(x2)+.1,19],[x2,f(x2)+.1,-19],[x,f(x)+.1,-19]],[0,1,0],col(0xa9cbd2));B.clr.poly([[x,f(x)+.05,-19],[x2,f(x2)+.05,-19],[x2,f(x2)+.05,19],[x,f(x)+.05,19]],[0,-1,0],col(0xa9cbd2))}}for(const s of[-1,1])side([[-19.7,HR-.5],[19.7,HR-.5],[19.7,HR+.3],[9,HR+2.1],[0,HR+2.6],[-9,HR+2.1],[-19.7,HR+.3]],.3,0xc2c5c4,0,0,s*19.2);
   // 천장에 매단 빛 고리와 떠다니는 책
   for(const[x,z,r,y]of[[-3,6,4.2,12.6],[2.5,3,3,14],[-6,-1,2.4,14.8]])B.neon.geo(new T.TorusGeometry(r,.09,6,touch?24:48).rotateX(PI/2),x,y,z,0xffe2b0);if(!touch)for(let i=0;i<16;i++){const x=-9+hs2(i,3)*17,z=-5+hs2(i,8)*16,y=9+hs2(i,5)*4.5,a=hs2(i,1)*6;for(const s of[-1,1])B.flat.box(x+s*.2*cos(a),y,z-s*.2*sin(a),.42,.05,.56,0xbdb7a8,a)}}
 });
 // 부딪히는 것: 벽, 책상, 안내대, 에스컬레이터 옆, 2층 난간
 cl(-6,19,.8,38,HR);cl(LU-12,.1,15,.8,HR);cl(LU+13.5,.1,12,.8,HR);cl(LU-12.25,38.2,14.5,.6,HR);cl(LU+13.25,38.2,12.5,.6,HR);cl(32.8,LV-6.95,.6,24.1,HR);cl(32.8,LV+16.5,.6,5,HR);cl(...lw(8.3,8.6),4,4,1.3);for(const[x,z,l]of[[-9.5,-1,7],[-7.2,3.4,7],[-9,8,6],[11.3,-3.2,6.5]])cl(...lw(x,z),l,1.5,1);
 for(let z=E0-.5;z>E1;z--){const y=esc(z);if(y<2.3)cl(...lw(1.7,z),3.8,1,max(.02,y-.25));for(const x of[-.35,1.7,3.75])rl(...lw(x,z),x==1.7?.5:.25,1,y,1.1)}
 rl(...lw(-9.9,-11),19.2,.3,G2,1.2);rl(...lw(11.7,-11),15.8,.3,G2,1.2);for(const s of[-1,1])rl(...lw(s*19.3,-15),.4,8,G2,4);rl(...lw(0,-18.9),39,.6,G2+1,9);rl(...lw(-3.5,-17.6),9,1.1,G2,1.2);for(const x of[-16,-11.5,-7,8,12.5,17])rl(...lw(x,-14.4),1.4,1,G2,.9);
 big(LU+1,38.9,8.2,0,'별마당도서관','#ffe3b4',20);big(33.6,LV+9.5,6.6,PI/2,'별마당도서관','#ffe3b4',8);big(33.6,LV-6,13.6,PI/2,'STARFIELD LIBRARY','#ffffff',15);
 lt(LU,LV,0,()=>{const X=XF,p=(x,z)=>[X.x+x*X.c+z*X.s,X.z-x*X.s+z*X.c],[a,b]=p(1.5,-10.9);label(13,1.3,a,Y+G2+4.6,b-.0,RY,(g,w,h)=>{g.fillStyle='#2a1d12';g.fillRect(0,0,w,h);g.fillStyle='#ffdf9e';g.font=`900 ${h*.56}px ${FONT}`;g.fillText('별마당도서관  STARFIELD LIBRARY',w/2,h*.54,w*.95)},1);for(const s of[-5,8])box(s,G2+5.2,-10.9,.06,HR-G2-4,.06,0x3a3f43)});

 // ───── 둘레 건물 ─────
 const tw=(u0,u1,v0,v1,h,fn)=>{bx(u0,u1,v0,v1,h);lt((u0+u1)/2,(v0+v1)/2,0,()=>fn(u1-u0,v1-v0,h))},frame=(w,d,h,c,s=3.3,x=0,y0=0)=>{for(let y=y0+s;y<h;y+=s)box(x,y,0,w+.3,.28,d+.3,c)};
 // 트레이드타워 55층: 계단처럼 오르는 윗부분
 tw(38,61,8,24,164,(w,d)=>{const g=0x6f97b2;for(const[k,y1]of[[1,112],[.8,128],[.6,144],[.4,164]]){const W1=w*k,x=w/2-W1/2;B.glassB.box(x,0,0,W1,y1,d,g,0,12);box(x,y1,0,W1+.3,.8,d+.3,wh);for(const s of[-1,1])for(const e of[-1,1])box(x+e*W1/2,0,s*d/2,.5,y1,.5,wh)}for(let y=10;y<112;y+=10)box(0,y,0,w+.25,.3,d+.25,0x9fb2bb);box(0,0,0,w+1,6.4,d+1,0x7b8082);B.glassB.box(0,.3,0,w+1.2,5.2,d+1.2,0x57707c,0,9);B.neon.box(0,5.9,0,w+1.4,.2,d+1.4,0xfff0cf);B.blink.box(w/2-2,165,0,.6,1.4,.6,0xff3a2a)});big(49.5,24.9,7.6,0,'TRADE TOWER 무역센터','#ffffff',13);
 // 아셈타워 41층
 tw(52,71,-93,-64,127,(w,d,h)=>{const c=0x7fa0a6,P=[];for(let i=0;i<=8;i++){const t=i/8*2-1;P.push([t*w/2,d/2-1.8*t*t])}const Q=[...P,...P.map(([a,b])=>[-a,-b])];Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length],l=hypot(q[0]-p[0],q[1]-p[1]),n=[-(q[1]-p[1])/l,(q[0]-p[0])/l];B.glassB.wall((p[0]+q[0])/2,0,(p[1]+q[1])/2,l+.03,h,atan2(n[0],n[1]),c,[[0,0],[l/12,0],[l/12,h/12],[0,h/12]])});for(let y=4;y<h;y+=8)box(0,y,0,w+.2,.35,d-3.4,0xa3adae);for(const s of[-1,1])box(s*w/2,0,0,.7,h+6,5,wh);box(0,h,0,w-2,5,d-8,0x8f989b);B.neon.box(0,h+5,0,w-3,.25,d-9,0xbfe6ff);B.neon.wall(0,.3,d/2+.1,9,4,0,0xffecc8)});big(61.5,-63.6,118,0,'ASEM TOWER','#ffffff',11);
 // 코엑스 아티움 ㄱ자: 모퉁이를 감싼 큰 화면
 tw(39,71,35,46,18,(w,d,h)=>{box(0,0,0,w,h,d,0x6c7174);for(const[x,z,l,r]of[[w/2+.08,0,d,PI/2],[2,-d/2-.08,w-4,PI]])B.media.wall(x,3.4,z,l-.6,h-4.4,r,0x8fa0c0);B.glassB.wall(0,.2,-d/2-.1,w-3,3,PI,0x7d98a3);box(0,h,0,w+.8,.8,d+.8,wh)});tw(61,71,46,56,18,(w,d,h)=>{box(0,0,0,w,h,d,0x6c7174);B.media.wall(w/2+.08,3.4,0,d-.6,h-4.4,PI/2,0xc08fb0);box(0,h,0,w+.8,.8,d+.8,wh)});big(50,34.7,2.9,PI,'K-POP 스퀘어 코엑스 아티움','#ffffff',15);
 // 파르나스타워와 호텔
 tw(40,58,59,77,132,(w,d,h)=>{B.glassB.box(0,0,0,w,h-10,d,0x6e8b9c,0,12);side([[-w/2,h-10],[w/2,h-10],[w/2,h],[-w/2,h-7]],d,0x5f7c8d);for(let i=0;i<=6;i++)for(const s of[-1,1]){box(-w/2+i*w/6,0,s*(d/2+.1),.22,h-10,.35,0xa9b3b6);box(s*(w/2+.1),0,-d/2+i*d/6,.35,h-10,.22,0xa9b3b6)}B.neon.box(0,h-10,0,w+.2,.2,d+.2,0xbfe0ff)});
 tw(-3,34,54,66,80,(w,d,h)=>{box(0,0,0,w,12,d+4,0x8d8472);B.tile.box(0,12,0,w-5,h-12,d,0x95876c,0,12);frame(w-5,d,h,0xa4977c,6.6,0,12);box(0,h,0,w-9,4,d-3,0x8a7e66);B.neon.wall(0,.3,-d/2-2.1,10,4,PI,0xffe4b0);box(0,4.7,-d/2-4,14,.4,5,0xa4977c)});big(15,53.8,73,PI,'GRAND 파르나스','#ffe3b0',16);
 // 도심공항터미널(KCAT), 도심공항타워, 백화점, 서쪽 호텔 두 동
 tw(-35,-10,10,48,13,(w,d,h)=>{B.glassB.box(0,0,0,w,h,d,0x8097a0,0,10);for(const y of[4.3,8.6,13])box(0,y,0,w+1,.7,d+1,wh);B.neon.wall(0,.3,-d/2-.1,10,3.4,PI,0xffeccb);for(let i=-3;i<=3;i++)box(w/2+.5,0,i*5.4,.5,h,.5,wh)});big(-22.5,49,10.6,0,'한국도심공항 CALT','#ffffff',15);
 tw(-50,-38,-42,-22,78,(w,d,h)=>{B.tile.box(0,0,0,w,h,d,0x8c8271,0,12);frame(w,d,h,0xa09681,6.6);box(0,h,0,w-3,3,d-4,0x7e7565)});big(-44,-21.5,71,0,'OAKWOOD','#ffffff',9);
 tw(-50,-37,-14,2,80,(w,d,h)=>{B.glassB.box(0,0,0,w,h,d,0x7b95a3,0,12);for(const s of[-1,1])box(s*(w/2-1),0,0,1,h+2,d+.6,wh);box(0,h,0,w-2,2.4,d-3,wh)});big(-43.5,2.6,75,0,'도심공항타워','#ffffff',9);
 tw(-46,-20,-112,-98,76,(w,d,h)=>{B.glassB.box(0,0,0,w,h,d,0x77858c,0,12);for(let i=0;i<=8;i++)for(const s of[-1,1])box(-w/2+i*w/8,0,s*(d/2+.1),.5,h,.5,0x9a8f7c);box(0,h,0,w-4,3,d-3,0x8a7f6c);box(0,0,0,w+2,7,d+2,0x857b69)});big(-33,-97.3,69,0,'WESTIN 파르나스','#ffe3b0',13);
 tw(-46,-17,56,80,38,(w,d,h)=>{box(0,0,0,w,h,d,0x8f8c84);for(let y=5;y<h-4;y+=5.4)for(const s of[-1,1]){B.glassB.wall(0,y,s*(d/2+.05),w-4,1.6,s>0?0:PI,0x5f7580);B.glassB.wall(s*(w/2+.05),y,0,d-4,1.6,s*PI/2,0x5f7580)}box(0,h,0,w+.8,1.2,d+.8,0xa09c92);box(0,0,0,w+.5,4.6,d+.5,0x5d5a54);for(let i=-2;i<3;i++)B.sf.wall(i*5.4,.2,d/2+.3,5,4,0,0xffffff,sUV((i+8)%8));B.neon.box(0,4.6,0,w+.8,.25,d+.8,0xffe7b8)});big(-31.5,80.7,31,0,'현다이백화점','#2c6b4a',17);

 // ── 동문 앞 광장: 황금 손 조각 ──
 {const[x,z]=W(69,-54);later(x,z,RY+PI/2,Y,()=>{const g=0xd9a83a;cyl(3.4,3.8,.7,0,0,0,0x3a3f43);XF.k=.8;for(const s of[-1,1]){beam(s*2.6,.9,-s*1.1,6.4,1.7,1.5,g,s*.5,'paint');B.paint.geo(SPH,-s*1.5,7.4,s*.5,g,1.35,1.2,1);for(let k=0;k<4;k++)B.paint.geo(SPH,-s*(1+k*.42),7.8-k*.35,s*.5+.8,g,.32,.75,.36)}XF.k=1;B.glow.flat(0,.8,0,12,12,0xffd070)});cl(69,-54,5,4.4,7)}
 // 가로수와 의자
 for(const[u,v]of[[4,49],[28,49],[36,29],[-8,49.5],[64,-36],[74,-30],[74,-8],[74,8],[66,14],[66,24],[2,-110],[28,-110],[-44,12],[-44,26],[-44,42]]){const[x,z]=W(u,v);if(!GK[gi(x,z)]&&occ[gi(x,z)]!=1)tree(x,z,.8,0,0)}
 for(const[u,v,r]of[[8,44,0],[20,44,0],[67,-42,1.57],[66,4,1.57]]){lt(u,v,r,()=>{box(0,.36,0,3.4,.12,.7,0x6d4a30);for(const s of[-1.2,1.2])box(s,0,0,.2,.4,.6,0x4a4f52)});cl(u,v,3.4,.7,.5,r)}
 // 드나드는 곳과 사람
 const dr=(k,u,v,ry)=>{const[x,z]=W(u,v);setP(x,Y,z,RY+ry);door(k,0,1.2);XF=null};dr('conv',9,-24,PI/2);dr('cafe',21,-16,-PI/2);dr('wear',9,-76,PI/2);dr('pc',21,-80,-PI/2);
 for(const[u,v,a,b,n]of[[6,20,6,5,8],[24,27,6,5,6],[15,8,5,3,4],[15,-20,4,15,9],[15,-78,4,20,8],[42,-45,16,3.4,7],[15,45,14,4,7],[68,-44,5,8,5]]){const[x,z]=W(u,v);CROWD.push({x,z,s:SN,c:CS1,a,b,n:touch?Math.ceil(n/2):n})}
 {const[x,z]=W(3,46);STAL.push([x,z,'별마당 커피 (₩4,500, 체력 35)',4500,35]);later(x,z,RY,Y,()=>{box(0,0,0,2.6,1,1.2,0x5a3d26);box(0,2.3,0,3.2,.14,2,0x2a2f33);for(const s of[-1,1])box(s*1.2,0,0,.08,2.3,.08,0x2a2f33)});cl(3,46,2.6,1.2,2)}
 for(const[n,u,v]of[['별마당도서관',15,40],['코엑스',66,-45],['스타필드 코엑스몰',15,-108],['무역센터',50,28],['강남스타일 손 조각',69,-50]])LMK.push([n,...W(u,v)]);
 function beamZ(x,y0,z0,y1,z1,t,c,w=.1){const V=s=>[[x+s*w/2,y0,z0],[x+s*w/2,y0+t,z0],[x+s*w/2,y1+t,z1],[x+s*w/2,y1,z1]];B.flat.poly(V(1).reverse(),[1,0,0],col(c));B.flat.poly(V(-1),[-1,0,0],col(c));B.flat.poly([[x-w/2,y0+t,z0],[x+w/2,y0+t,z0],[x+w/2,y1+t,z1],[x-w/2,y1+t,z1]],[0,.9,.4],col(c));B.flat.poly([[x-w/2,y1,z1],[x+w/2,y1,z1],[x+w/2,y0,z0],[x-w/2,y0,z0]],[0,-.9,-.4],col(c))}
}
