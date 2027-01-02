
/* ═════ 불광천 그림 ═════  (07-buildings.js의 블록이 이어진다) 자리와 높이는 06d-hongje.js
   응암역 복개 끝 → 은평레인보우교 → 수변무대와 음악분수 → 새절역 → 해담는다리 → 증산역 → 디지털미디어시티 → 홍제천 */
{const{q,T:TT,F,X,N,K}=BGC,V=(i,v)=>BGC.pt(clamp(Math.round(i),0,N-1),v*K[clamp(Math.round(i),0,N-1)]),hy=(i,v)=>{const[x,z]=V(i,v);return BGC.Y({i:clamp(i,0,N-1),v},terr(x,z))},ix=(x,z)=>{let b=1e9,k=0;q.forEach((p,i)=>{const d=(p[0]-x)**2+(p[1]-z)**2;if(d<b){b=d;k=i}});return k},
  fl=i=>atan2(-TT[i][1],TT[i][0]), // 지역 x: 흐르는 쪽, z: 흐름의 오른쪽(서쪽, 증산로 쪽)
  inH=(i,v)=>{const h=hj1(...V(i,v));return h&&abs(h.v)<8.7},nearX=(i,r)=>X.some(c=>abs(c.i-i)*2<r),
  quad=(m,i,j,a,b,ya,c,uv)=>{if(inH(i,(a+b)/2)||inH(j,(a+b)/2))return;const p=(k,v)=>{const[x,z]=V(k,v);return[x,ya(k,v),z]};B[m].poly([p(i,a),p(i,b),p(j,b),p(j,a)],[0,1,0],col(c),uv)},
  top=(i,v)=>{const[x,z]=V(i,v),k=gi(x,z);return GK[k]||und.has(k)},hjTop=(i,v)=>{const h=hj1(...V(i,v));return h&&abs(h.v)<14.5},
  FR=ix(-1414,-738),ST=ix(-1434,-648),FH=ix(-1478,-545),FC=ix(-1554,-394),FD=ix(-1607,-150),BR=[FR,FH,FC,FD],near=(i,r)=>BR.some(b=>abs(b-i)*2<r);
 // 계단: 걷는 다리 옆, 무대, 큰길 다리 옆
 const HS=[];for(const[i,s]of[[FR+8,1],[FR-8,-1],[ST-11,1],[ST+17,-1],[FH+8,1],[FH-8,-1],[FC+8,1],[FC-8,-1],[FD+8,1],[FD-8,-1],[14,1],...X.flatMap(c=>[[c.i+19,1],[c.i-19,-1]])])if(i>7&&i<N-22&&!nearX(i,30)&&!HS.some(h=>h[1]==s&&abs(h[0]-i)<7))HS.push([i,s]);
 const gap=(i,s)=>HS.some(h=>h[1]==s&&abs(h[0]-i)<1.3)||BR.some(b=>abs(b-i)<1.6),stg=(i,s)=>s<0&&abs(i-ST)<9;
 for(const[i,s]of HS){for(let v=8;v<15;v+=.8)for(const d of[-.6,0,.6]){const k=gi(...V(i+d,s*v));if(occ[k]==4)occ[k]=3}
  const[x,z]=V(i,s*11.2),d=atan2(-TT[i][1]*s,TT[i][0]*s);later(x,z,d,0,()=>{const a=hy(i,s*8.2),b=hy(i,s*14),L=5.9*K[i],n=touch?8:13;for(let k=0;k<n;k++)B.gr.box(0,lerp(a,b,(k+1)/n)-.96,-L/2+(k+.5)/n*L,2.8,1,L/n+.03,0xd6d1c5,0,3.2);for(const e of[-1,1]){B.flat.box(e*1.5,a-.4,-L/2,.28,1.4,.28,0xb8b2a6);B.flat.box(e*1.5,b-.4,L/2,.28,1.5,.28,0xb8b2a6);sub(e*1.5,0,PI/2,()=>{beam(L/2,a+.95,-L/2,b+1.05,.07,.07,0x454c50);beam(L/2,a+.5,-L/2,b+.6,.05,.05,0x454c50)})}})}
 for(let A=0;A<N-1;A+=12){const Z=min(N-1,A+12),m=(A+Z)>>1;later(q[m][0],q[m][1],0,0,()=>{XF=null;chunk(...q[m]);const f=i=>BGC.fy(i);
  for(let k=A;k<Z;k+=2){const l=min(Z,k+2),u=k*.6,w=l*.6;
   quad('paint',k,l,-4.35,4.35,i=>max(f(i)-.13,WL+.03),0x3f6a62);
   if(!inH(k,0)&&(hs2(k,13)>.66||F[k]-F[l]>.25))for(let n=0;n<4;n++){const[x,z]=V(k,(hs2(k,n+20)-.5)*6.6);B.paint.box(x,max(f(k)-.125,WL+.04),z,.9+hs2(n,k),.03,.13,0xdfecec,fl(k)+hs2(n,k)*.3)}
   for(const s of[-1,1]){if(inH(k,s*6.7))continue;
    for(let n=0;n<(touch?1:3);n++){const r=hs2(k*1.3+n,s*7+n),[x,z]=V(k,s*(4.1+r*.9));if(r>.4)B.flat.geo(SPH,x,f(k)-.05,z,[0x8b857a,0x9a9488,0x767168][n],.3+r*.45,.25+r*.2,.4+r*.3);
     // 물억새와 갈대
     else if(!stg(k,s)&&!nearX(k,18)){const h=.8+r*1.6,t=[0x8a9a4c,0xb7a560,0x6f8a3e][n];for(let b=0;b<3;b++)B.flat.box(x+(b-1)*.22,f(k)-.2,z+hs2(b,k)*.4,.07,h+b*.15,.07,t,b);B.flat.geo(SPH,x,f(k)+h,z,0xd9c9a0,.09,.28,.09)}}
    const P=i=>f(i)+.34; // 자전거길(서쪽)과 걷는 길(동쪽)
    if(s>0){quad('flat',k,l,5.4,8,P,0x7a3b32);quad('flat',k,l,6.62,6.74,i=>P(i)+.02,(k/2)%3?0xf1e6c8:0x7a3b32);for(const v of[5.4,7.9])quad('flat',k,l,v,v+.1,i=>P(i)+.02,0xf3f1ea)}else quad('flat',k,l,-8,-5.4,P,0x3f7f6e);
    quad('flat',k,l,s*5.25,s*5.4,i=>f(i)+.36,0xa9a397);quad('flat',k,l,s*8,s*8.15,i=>f(i)+.36,0xa9a397);
    if(stg(k,s))continue;
    if(!HS.some(h=>h[1]==s&&abs(h[0]-k)<3)&&!touch){const[x,z]=V(k,s*8.7);B.gr.box(x,hy(k,s*8.7)-.3,z,4.1,.95,.5,0xb9b2a4,fl(k),3.2)}
    // 비탈의 봄꽃
    if(!nearX(k,16)&&!gap(k,s)&&!touch)for(let n=0;n<5;n++){const v=9.6+hs2(k,n+3*s)*3.4,[x,z]=V(k+hs2(n,k),s*v);B.flat.geo(SPH,x,hy(k,s*v)+.1,z,[0xf2cf3a,0xe98fb4,0xf6f2e6,0xb98ad8][(k/8+n|0)%4],.1,.1,.1)}
    const t0=top(k,s*13.6),t1=top(l,s*13.6),t2=top(k,s*16.6)||top(l,s*16.6);if(t0||t1||hjTop(k,s*14)||hjTop(l,s*14))continue;
    const Y=(i,v)=>hy(i,v)+.12,g=gap(k,s)||gap(k+1,s);if(!t2)quad('walk',k,l,s*14.1,s*16.7,Y,0xb98f78,[[u/2,0],[u/2,1.3],[w/2,1.3],[w/2,0]]);
    if(!g){const[a,b]=V(k,s*13.9),[c,d]=V(l,s*13.9),y=hy(k,s*13.9),y2=hy(l,s*13.9),r=atan2(-(d-b),c-a),L=hypot(c-a,d-b);B.flat.box(a,y-.3,b,.1,1.4,.1,0x59636a,r);for(const h of[.42,.72,1.04])B.flat.box((a+c)/2,(y+y2)/2+h,(b+d)/2,L+.04,h>1?.09:.05,h>1?.1:.05,h>1?0x8a5f3c:0x59636a,r);
     // 벚꽃 축제의 청사초롱
     if(k%4==0&&!touch)B.neon.geo(SPH,a,y+1.32,b,(k/4)%2?0xff9fbe:0xffe0a0,.13,.17,.13);
     setP((a+c)/2,(y+y2)/2,(b+d)/2,r);colUp=1;addCol(0,0,L+.1,.3,1.2);colUp=0;XF=null}
    if(k%12==4&&!t2&&!nearX(k,26)){const[x,z]=V(k,s*14.4),y=hy(k,s*14.4);B.flat.box(x,y,z,.13,4.6,.13,0x3b4348);const[a,b]=V(k,s*13.5);B.flat.box((x+a)/2,y+4.5,(z+b)/2,.1,.08,hypot(x-a,z-b),0x3b4348,fl(k));B.neon.box(a,y+4.35,b,.5,.14,.3,0xffe6b8,fl(k));const[c,d]=V(k,s*9);B.glow.flat(c,hy(k,s*7)+.4,d,11,11,0xffd79a)}
    if(k%24==10&&!t2&&!nearX(k,26)&&!g){const[x,z]=V(k,s*16);at3(x,hy(k,s*16)+.12,z,fl(k)+(s>0?PI:0),bn)}}
   if(k%30==14&&!nearX(k,20)&&!inH(k,0)&&abs(k-ST)>14){const[x,z]=V(k,hs2(k,1)*3-1.5),y=max(f(k)-.1,WL+.05);for(let n=0;n<4;n++)duck(x+hs2(n,k)*2.4,y,z+hs2(k,n)*2.4-n*.3,hs2(n,k+1)*6,n)}}})}
 function at3(x,y,z,r,fn){setP(x,y,z,r);fn();XF=null}
 function bn(){for(const e of[-.8,.8])B.flat.box(e,0,0,.1,.45,.5,0x3a4043);for(let i=0;i<3;i++)B.flat.box(0,.45,-.18+i*.18,2,.05,.15,0xa9774a);for(let i=0;i<2;i++)B.flat.box(0,.68+i*.2,-.3,2,.14,.05,0xa9774a);addCol(0,0,2,.6,.9)}
 function duck(x,y,z,r,n){const c=n%2?0x8a6f52:0x7f8a80,S=sin(r),C=cos(r);B.flat.geo(SPH,x,y+.1,z,c,.17,.13,.28);B.flat.geo(SPH,x+S*.24,y+.33,z+C*.24,n%2?0x8a6f52:0x1f5a3c,.09,.1,.1);B.flat.box(x+S*.36,y+.3,z+C*.36,.06,.03,.13,0xe0a83a,r)}
 // 복개 끝: 응암역 밑에서 물이 나오는 콘크리트 벽
 {const y=F[0],[x,z]=q[0],h=max(hy(1,-15),hy(1,15))-y;later(x,z,fl(0),y,()=>{const w=29*K[0];B.gr.box(-.6,-1,0,1.4,h+1.5,w,0xb7b1a5,0,3.2);B.flat.box(-.5,h+.5,0,1.7,.22,w+.3,0x9a958a);for(const s of[-1,1]){B.flat.box(.06,-.3,s*2.05,.12,h-.5,3.5,0x15181a);box(.16,h-.85,s*2.05,.12,.2,3.7,0xcfc9bd)}for(const a of[.5,1])B.flat.box(-.5,h+.7+a*.55,0,.07,.07,w,0x59636a);for(let i=-5;i<=5;i++)B.flat.box(-.5,h+.7,i*w/10.4,.08,.62,.08,0x59636a);addCol(-.5,0,1.5,w,h+1.8)})}
 // 징검다리
 for(const i of[ix(-1402,-795),ix(-1464,-580),ix(-1530,-437),ix(-1608,-235),ix(-1604,-70)])if(!nearX(i,16)&&!near(i,10)){for(let o=-4;o<=4;o+=.5)GY[gi(...V(i,o))]=BGC.fy(i)+.1;const[x,z]=q[i];later(x,z,fl(i),BGC.fy(i),()=>{for(let k=-4;k<=4;k++)B.gr.box((hs2(k,i)-.5)*.3,-.7,k*.98*K[i],1.25,.84,.74,0xdad5c9,hs2(i,k)*.3,3.2)})}
 // 벚나무 길, 군데군데 버드나무
 const cherry=(x,z,k,n)=>{const y=hgt(x,z,0);setP(x,y,z,0);addCol(0,0,.5,.5,3);XF=null;later(x,z,n,y,()=>{B.flat.geo(CYL,0,1.2,0,0x54403a,.17*k,2.8*k,.17*k);for(const[a,d]of[[.5,1],[2.7,.9],[4.6,1.05]]){const g=new T.CylinderGeometry(.06*k,.1*k,1.9*k,5);g.rotateZ(.75);g.rotateY(a);B.flat.geo(g,-cos(a)*.6*k,2.9*k,sin(a)*.6*k,0x54403a)}
   const C=[0xf2a3c0,0xee93b4,0xf7bcd0,0xf4adc6,0xfad0de],m=touch?8:20;for(let j=0;j<m;j++){const a=j*2.4,t=(j+.5)/m,d=2.15*sqrt(t)*(.85+hs2(j,n*9)*.3),r=(.62+hs2(j,n)*.3)*(touch?1.35:1);B.flat.geo(SPH,cos(a)*d*k,(4.75-d*d*.22+(hs2(n*7,j)-.5)*.8)*k,sin(a)*d*k,C[(j*3+(n*5|0))%5],r*k,r*.72*k,r*1.05*k)}
   // 떨어진 꽃잎
   for(let j=0;j<(touch?3:10);j++)B.flat.box((hs2(j,n*3)-.5)*5*k,.14,(hs2(n*3,j)-.5)*5*k,.16,.015,.13,C[j%4],j)})};
 for(let i=5;i<N-14;i+=touch?10:6)for(const s of[-1,1]){if(HS.some(h=>h[1]==s&&abs(h[0]-i)<3)||near(i,9)||nearX(i,20)||hjTop(i,s*16)||stg(i,s))continue;const[x,z]=V(i,s*15.3),[a,b]=V(i,s*10.4);if(!top(i,s*15.3))cherry(x,z,.92+hs2(i,s)*.25,hs2(i,2)*6);else if(i%12==5)cherry(a,b,.8,hs2(i,2)*6)}
 // 큰길이 건너는 다리
 X.forEach((c,n)=>{const e=c.e,p=at(e,clamp(c.s,0,e.L)),y=roadY(e,clamp(c.s,0,e.L)),i=c.i,t=TT[i],cr=max(.5,abs(t[0]*p.tz-t[1]*p.tx)),d=(e.hw+e.sw+.62)/cr;later(p.x,p.z,fl(i),0,()=>{for(const v of[-6.7,6.7])for(let u=-d+1.5;u<d-1;u+=3.4)B.neon.box(u,y-1.24,v*K[i],1.6,.07,.2,0xfff0d0);for(const v of[-8.9,8.9])for(let u=-d+2;u<d-1;u+=5)B.flat.box(u,hy(i,v)-1,v*K[i],.9,y-hy(i,v),.9,0xb9b4a8)});
   const nm=e.nm=='가재울로'?'증산2교':c.i>250?'중암교':null;if(nm)for(const s of[-1,1]){const u=p.x+t[0]*d*s,w=p.z+t[1]*d*s,ry=atan2(p.tz,-p.tx)+((p.tz*t[0]*s-p.tx*t[1]*s)>0?0:PI);plates.push([u+sin(ry)*.35,y+.35,w+cos(ry)*.35,ry,nm,'#2f6a8a'])}});
 // 걷는 다리. st 0: 무지개, 1: 해, 2: 파란 트러스
 const foot=(i,nm,st)=>{const o=14.8,k=K[i],y0=hy(i,-14.6),y1=hy(i,14.6),W=st==1?4:3.2,Yd=v=>lerp(y0,y1,(v+o)/2/o)+.15+.8*cos(clamp(v/o,-1,1)*PI/2);
  for(let v=-o;v<=o;v+=.7)for(let u=-W/2;u<=W/2;u+=.6){const[x,z]=V(i,v),g=gi(x+TT[i][0]*u,z+TT[i][1]*u);if(!GK[g])deck.set(g,Yd(v)+.05)}
  const[x,z]=q[i],RB=[0xd8433a,0xe88a2e,0xf0cb3a,0x4fa657,0x3a86c8,0x3f4fa0,0x8a4fa8];
  later(x,z,fl(i),0,()=>{const n=16,c=[0xe9ecee,0xf3f3ef,0x3f74b0][st];for(let j=0;j<n;j++){const a=-o+j*2*o/n,b=a+2*o/n;sub(0,0,-PI/2,()=>{beam(a*k,Yd(a),b*k,Yd(b),.3,W+.3,st==1?0xa8774c:0x8f979c);for(const s of[-1,1]){const E=s*(W/2+.1);beam(a*k,Yd(a)+1.05,b*k,Yd(b)+1.05,.09,.09,st?c:RB[j%7],E);beam(a*k,Yd(a)+.55,b*k,Yd(b)+.55,.05,.05,0xaab2b6,E);beam(a*k,Yd(a)-.4,b*k,Yd(b)-.4,.45,.24,c,E);box(a*k,Yd(a),E,.08,1.1,.08,st?c:RB[j%7]);
    // 무지개: 일곱 색 둥근 띠가 난간 위로 겹친다
    if(!st)RB.forEach((h,m)=>{const r=v=>Yd(v)+.4+(4.9-m*.3)*cos(v/o*PI/2);beam(a*k,r(a),b*k,r(b),.24,.16,h,E+s*.12)});
    if(st==2){const H=2.7;beam(a*k,Yd(a)+H,b*k,Yd(b)+H,.16,.16,c,E);j%2?beam(a*k,Yd(a),b*k,Yd(b)+H,.11,.11,c,E):beam(a*k,Yd(a)+H,b*k,Yd(b),.11,.11,c,E)}}})}
   // 해담는다리: 둥근 해 고리와 햇살 모양 줄
   if(st==1)for(const s of[-1,1])sub(s*(W/2+.35),0,PI/2,()=>{const R=4.6,C=Yd(0)+3.2;for(let j=0;j<28;j++){const a=j/28*2*PI,b=(j+1)/28*2*PI;if(sin((a+b)/2)>-.72){const p=[cos(a)*R,C+sin(a)*R],r=[cos(b)*R,C+sin(b)*R];p[0]>r[0]?beam(r[0],r[1],p[0],p[1],.3,.3,0xf0a52e):beam(p[0],p[1],r[0],r[1],.3,.3,0xf0a52e)}}for(let j=-4;j<=4;j++)if(j){const v=j*3.1,t=v/o,h=.9;beam(min(v*k,t*R*h),v<0?Yd(v)+1:C+sqrt(1-(t*h)**2)*R,max(v*k,t*R*h),v<0?C+sqrt(1-(t*h)**2)*R:Yd(v)+1,.06,.06,0xf6e6c0)}});
   for(const v of[-o,o])box(0,hy(i,v)-5,v*k,W+1,5.3,1.5,0x9d988d)});
  setP(x,0,z,fl(i));for(const s of[-1,1]){XF.y=min(y0,y1);colUp=1;addCol(s*(W/2+.12),0,.25,2*o*k,2.6);colUp=0}XF=null;
  // 들머리 이름돌
  const[a,b]=V(i+2,-16.4);later(a,b,fl(i)+PI,hy(i,-15),()=>{B.gr.box(0,-.4,0,3.4,1.7,.5,0xcfc9bb,0,3.2);nameP(nm,.72,.3,'#2f6a8a')})};
 foot(FR,'은평레인보우교',0);foot(FH,'신응교 보행교',2);foot(FC,'해담는다리',1);foot(FD,'상암 보행교',2);
 // 수변무대: 물 위 무대와 비탈의 계단 객석, 그 앞 음악분수
 {const i=ST,k=K[i],y=F[i],[x,z]=q[i];for(let u=-6;u<=6;u+=.7)for(let v=-4.9;v<=1.6;v+=.6){const[a,b]=V(i,v);deck.set(gi(a+TT[i][0]*u,b+TT[i][1]*u),y+.62)}
  later(x,z,fl(i),y,()=>{box(0,.3,-1.5*k,12.6,.3,6.2*k,0xa9774a);for(let a=-5;a<=5;a+=2.5)for(const v of[-3.6,1])box(a,-.8,v*k,.3,1.1,.3,0x8b8d8a);for(let a=-6;a<6;a+=.6)B.flat.box(a+.3,.6,-1.5*k,.04,.02,6.1*k,0x7f5735);
   for(const a of[-5.8,5.8]){for(const v of[-3.4,1.2])box(a,.6,v*k,.22,4.6,.22,0xd9dde0);box(a,5,-1.1*k,.26,.26,5,0xd9dde0)}box(0,5.1,1.2*k,11.8,.26,.26,0xd9dde0);box(0,5.1,-3.4*k,11.8,.26,.26,0xd9dde0);
   for(let n=0;n<10;n++)sub(-5.3+n*1.18,0,0,()=>beam2(n));function beam2(n){box(0,5.35+.9*sin((n+.5)/10*PI),-1.1*k,1.22,.09,5.6,0xf4f4f0)}
   for(const a of[-4,-1.4,1.4,4])B.neon.box(a,4.85,-2.9*k,.4,.25,.3,[0xff8fb0,0xfff0c8,0x9fd0ff,0xfff0c8][(a+4)|0&3]||0xfff0c8);B.glow.flat(0,.68,-1.5*k,13,9,0xffe0b0);box(0,1.1,1.25*k,10.4,2.5,.1,0x2c4a6a);
   for(const a of[-5,5])box(a,.6,.4*k,.9,1.5,.8,0x1d2124);
   // 객석
   for(let r=0;r<5;r++){const v=-(8.6+r*1.15),h=lerp(.3,hy(i,-14)-y,(r+1)/5.4);B.gr.box(0,-1,v*k,30,1+h,1.18*k,0xcfc8ba,0,3.2);for(const a of[-10,-3.4,3.4,10])box(a,h,v*k,5.6,.07,.6,0xa9774a)}});
  setP(x,y,z,fl(i));{const[a,b]=xw(0,1.19*k);plates.push([a-sin(fl(i))*.14,y+2.45,b-cos(fl(i))*.14,fl(i)+PI,'불광천 수변무대','#2c4a6a'])}XF=null;
  for(let r=0;r<5;r++){const v=-(8.6+r*1.15),h=lerp(.3,hy(i,-14)-y,(r+1)/5.4);for(let u=-15;u<=15;u+=.8)for(const d of[-.3,.3]){const[a,b]=V(i,v+d),g=gi(a+TT[i][0]*u,b+TT[i][1]*u);if(!GK[g]){GY[g]=y+h;occ[g]=3}}}
  BGC.fx=[];const fi=i+13;for(let n=-3;n<=3;n++){const[a,b]=q[clamp(fi+n*1.0|0,0,N-1)];BGC.fx.push([a,.1,b,5.4-abs(n)*.9])}
  later(...q[fi],fl(fi),F[fi],()=>{box(0,-.5,0,14,.3,1.2,0x6a7276);for(let n=-3;n<=3;n++){const h=5.2-abs(n)*.9;for(const[w,t,c]of[[.16,1,0xeaf5f8],[.3,.55,0xdcedf3],[.5,.18,0xf4fafc]]){const g=new T.ConeGeometry(w,h*t,7);B.paint.geo(g,n*2,h*t/2-.1,0,c)}B.neon.box(n*2,-.14,.5,.25,.06,.25,[0xff7fa8,0x7fc8ff,0xffe08a][(n+3)%3])}});
  CROWD.push({x:V(i,-10.5)[0],z:V(i,-10.5)[1],s:TT[i][0],c:TT[i][1],a:12,b:1,n:touch?4:9});LMK.push(['불광천 수변무대',...V(i,-15)])}
 for(const[i,v]of[[24,6.7],[FR+22,-6.7],[FH+20,-6.7],[FC-24,6.7],[FD-26,-6.7],[FD+22,6.7]]){if(nearX(i,40)||i<4||i>N-20)continue;const[x,z]=V(i,v);CROWD.push({x,z,s:TT[i][0],c:TT[i][1],a:15,b:.8,n:touch?3:6})}
 LMK.push(['불광천',...V(FR+3,-15.4)],['해담는다리',...V(FC+3,-15.4)]);}
