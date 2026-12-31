
/* ═════ 롯데월드와 석촌호수 ═════  (07-buildings.js의 블록이 이어진다)
   04-geography.js의 LKW(서호), LKE(동호)가 실제 미터 좌표를 게임 위치로 옮긴다. 지역 좌표는 1미터가 .3(동호 쪽 .36) */

{const K=.3,wt=0xe6e0d4,cr=0xd2c6ae,tc=0xb98a68,gy=0x9aa0a4,pk=0xd98aa6,bl=0x4f7fd0,gl=0x8fb8cc;
 const lt=(mx,my,y,fn,a=0)=>{const[x,z]=LKW(mx,my);later(x,z,-LKA+a,y??hgt(x,z),fn)},at=(mx,my,y,fn)=>{const[x,z]=LKW(mx,my);setP(x,y??hgt(x,z),z,-LKA);fn();XF=null};
 // 미터 외곽선을 세운 벽과 지붕. o: 기준점
 const loc=(P,o)=>P.map(p=>[(p[0]-o[0])*K,(p[1]-o[1])*K]);
 const ext=(m,P,y,h,c,us=0,rc)=>{const V=P.map(p=>new T.Vector2(...p));let A=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]});const sg=A>0?1:-1;P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l<.05)return;const n=[(q[1]-p[1])/l*sg,0,-(q[0]-p[0])/l*sg],u=us?max(1,Math.round(l/us)):1;B[m].poly([[p[0],y,p[1]],[q[0],y,q[1]],[q[0],y+h,q[1]],[p[0],y+h,p[1]]],n,col(c),us?[[0,0],[u,0],[u,h/us],[0,h/us]]:null)});if(rc!==null)for(const t of T.ShapeUtils.triangulateShape(V,[]))B.flat.poly(t.map(i=>[P[i][0],y+h,P[i][1]]),[0,1,0],col(rc??c))};
 const band=(P,y,h,c,o=.25,m='flat')=>P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l>.05)B[m].box((p[0]+q[0])/2,y,(p[1]+q[1])/2,l+o,h,o*2,c,-atan2(q[1]-p[1],q[0]-p[0]))});
 const wall0=(P,h)=>{const n=P.length;P.forEach((p,i)=>{const q=P[(i+1)%n],l=hypot(q[0]-p[0],q[1]-p[1]);sub((p[0]+q[0])/2,(p[1]+q[1])/2,-atan2(q[1]-p[1],q[0]-p[0]),()=>addCol(0,0,l+1,2,h))})};
 const arch=(w,h,x,y,z,ry,c,k=1.25)=>{const P=[[-w/2,0],[w/2,0],[w/2,h]];for(let i=1;i<7;i++){const t=i/6;P.push([w/2*cos(t*PI/2)**.8,h+sin(t*PI/2)*w/2*k])}for(let i=1;i<7;i++){const t=1-i/6;P.push([-w/2*cos(t*PI/2)**.8,h+sin(t*PI/2)*w/2*k])}const S=sin(ry),K=cos(ry);B.flat.poly(P.map(p=>[x+p[0]*K+S*.14,y+p[1],z-p[0]*S+K*.14]),[S,0,K],col(c))};
 // ── 실내 어드벤처: 넓은 상자 위에 유리 둥근 천장
 const A=[[-355,-83],[-294,-103],[-118,-108],[-58,-80],[-34,-72],[-24,-30],[-40,4],[-50,22],[-57,60],[-130,81],[-248,88],[-295,86],[-330,56],[-352,21]],AO=[-200,-8],AP=loc(A,AO),H=17;
 lt(...AO,4,()=>{ext('flat',AP,-6,6.6,0x8d867a,0,null);ext('gr',AP,.6,H-.6,0xe9e2d4,3.2,0x8f8b80);band(AP,4.8,.5,0xc9b490);band(AP,H-.6,1.3,0xd8ccb4);band(AP,H-3.6,.35,tc);
  // 벽기둥과 색유리 창
  AP.forEach((p,i)=>{const q=AP[(i+1)%AP.length],l=hypot(q[0]-p[0],q[1]-p[1]),n=floor(l/4.4),a=-atan2(q[1]-p[1],q[0]-p[0]);sub((p[0]+q[0])/2,(p[1]+q[1])/2,a+PI,()=>{for(let k=0;k<n;k++){const x=(k+.5)*l/n-l/2;box(x-l/n/2,0,.1,.7,H,.8,cr);arch(2.6,5.2,x,6.2,.14,0,0x3f5c6c);B.glassB.wall(x,6.4,.22,2,4.6,0,0x86a8ba);box(x,8.6,.26,2.2,.14,.08,wt);B.neon.wall(x,1.1,.2,2.8,2.6,0,[0xffe2b0,0xbfe0ff,0xffc8d8][k%3])}})});
  // 유리 둥근 천장
  const vx0=-25,vx1=34,R=15.5,N=touch?10:18,M=touch?8:14,vy=H+.4;box((vx0+vx1)/2,H,1.5,vx1-vx0+3,1.2,R*2+3,wt);for(let i=0;i<M;i++){const x=lerp(vx0,vx1,i/M),x2=lerp(vx0,vx1,(i+1)/M);for(let j=0;j<N;j++){const a=j/N*PI,b=(j+1)/N*PI,m=(a+b)/2,p=(x,t)=>[x,vy+1+sin(t)*R*.78,1.5-cos(t)*R];B.glassB.poly([p(x,a),p(x2,a),p(x2,b),p(x,b)],[0,sin(m),-cos(m)],col([0x9cc4d6,0x8cb8cc][(i+j)%2]))}}
  for(let i=0;i<=M;i++){const x=lerp(vx0,vx1,i/M);for(let j=0;j<N;j++){const a=j/N*PI,b=(j+1)/N*PI,m=(a+b)/2,q=R*.89;sub(x,0,0,()=>{const l=PI*R*.9/N+.2;B.flat.prism([[1.5-cos(a)*R,vy+1+sin(a)*R*.78],[1.5-cos(b)*R,vy+1+sin(b)*R*.78],[1.5-cos(b)*(R+.4),vy+1+sin(b)*(R*.78+.4)],[1.5-cos(a)*(R+.4),vy+1+sin(a)*(R*.78+.4)]],i%3?.22:.5,wt)})}}
  for(let j=1;j<N;j+=2){const a=j/N*PI;box((vx0+vx1)/2,vy+.95+sin(a)*(R*.78+.1),1.5-cos(a)*(R+.1),vx1-vx0,.2,.2,wt)}
  // 양 끝 부채꼴 창
  for(const s of[-1,1]){const x=s<0?vx0:vx1;sub(x,1.5,s*PI/2,()=>{const p=[];for(let j=0;j<=N;j++){const a=j/N*PI;p.push([cos(a)*R,vy+1+sin(a)*R*.78])}B.glassB.poly(p.map(q=>[q[0],q[1],.05]),[0,0,1],col(0x7fa8bc));for(let j=1;j<8;j++){const a=j/8*PI;beam(0,vy+1,cos(a)*R,vy+1+sin(a)*R*.78,.28,.3,wt,.1)}for(const r of[.4,.72])for(let j=0;j<12;j++){const a=j/12*PI,b=(j+1)/12*PI;beam(cos(a)*R*r,vy+1+sin(a)*R*.78*r,cos(b)*R*r,vy+1+sin(b)*R*.78*r,.25,.3,wt,.12)}})}
  // 작은 돔과 옥상 풍선
  for(const[x,z,r]of[[-36,-12,6],[-35,12,5.2],[42,13,4.8]]){cyl(r+.4,r+.6,2.4,x,H,z,wt,'flat',24);dome(r,x,H+2.4,z,gl,.8,'glassB');for(let k=0;k<8;k++){const a=k/8*6.28;for(let j=0;j<4;j++){const t=(j+.5)/4*PI/2;box(x+cos(a)*r*cos(t),H+2.4+sin(t)*r*.8-.3,z+sin(a)*r*cos(t),.22,1.8,.22,wt,-a)}}B.flat.geo(SPH,x,H+2.4+r*.8+.5,z,0xe0b84a,.5,.8,.5)}
  for(const[x,z,w,d]of[[-12,20,12,5],[14,-20,16,5],[30,21,9,4]]){box(x,H,z,w,2.6,d,gy);for(let k=0;k<4;k++)cyl(.8,.8,.7,x-w/2+1.5+k*2.4,H+2.6,z,0x6f767c,'flat',12)}
  B.glow.flat(0,.3,-34,70,14,0xffe0b0);wall0(AP,H+1)});
 // 북쪽 정문: 큰 무지개문과 간판, 요정 탑
 lt(-206,-106,null,()=>{box(0,-3,1,30,3.3,10,0xb9b2a6);for(const s of[-1,1]){cyl(2.6,2.9,21,s*11,0,-1,0xe9dfd0,'flat',18);B.flat.geo(new T.ConeGeometry(3.4,7.5,18),s*11,24.6,-1,[bl,pk][(s+1)/2]);B.neon.geo(SPH,s*11,28.8,-1,0xffe08a,.4,.5,.4);for(let k=0;k<4;k++)B.neon.box(s*11,4+k*4.2,1.75,.9,1.8,.12,0xffd38a);cyl(2.95,2.95,.6,s*11,20.4,-1,0xc9a24a,'flat',18)}
  box(0,13,-1,20,6.4,3,0xb23a46);box(0,19.4,-1,21,.7,3.6,0xc9a24a);box(0,12.5,-1,21,.6,3.6,0xc9a24a);const n=touch?14:26;for(let k=0;k<n;k++){const a=k/(n-1)*PI;B.neon.geo(SPH,cos(a)*8,2+sin(a)*9.6,1.1,[0xffe08a,0xff9ac0,0x9fe0ff][k%3],.3,.3,.3)}for(let k=0;k<12;k++){const a=k/12*PI,b=(k+1)/12*PI;beam(cos(a)*8.6,2+sin(a)*10.2,cos(b)*8.6,2+sin(b)*10.2,1.1,2.4,0xd9a83a,-.6)}
  B.neon.wall(0,.2,.4,12,8,0,0xffdca0);for(let k=-2;k<=2;k++)box(k*2.6,.2,.6,.2,8,.2,0x6a4a34);addCol(-11,-1,5,5,24);addCol(11,-1,5,5,24);addCol(0,-1.4,22,2,20)},PI);
 {const[x,z]=LKW(-206,-106);setP(x,hgt(x,z),z,-LKA+PI);LOT.lb.push([18,4.2,...(p=>[p[0],hgt(x,z)+16.2,p[1]])(xw(0,.62)),-LKA+PI,(g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff4d8';g.font=`${H*.56}px 'Black Han Sans',${FONT}`;g.fillText('롯데월드',W*.31,H*.54);g.fillStyle='#ffd35a';g.font=`${H*.24}px ${FONT}`;g.fillText('ADVENTURE',W*.78,H*.54,W*.36)},1,1]);XF=null}
 // ── 롯데호텔월드: 활처럼 휜 33층
 lt(-14,-44,4,()=>{const h=78,n=touch?5:9,w=32;box(0,-6,0,14,7,34,0x8d867a);for(let k=0;k<n;k++){const v=(k+.5)/n-.5,bow=(1-4*v*v)*3.6;B.conc.box(bow-1.5,0,v*w,9.5,h,w/n+.12,0xe9e6dc,0,9);B.glassB.box(bow+3.4,2,v*w,.5,h-4,w/n+.1,0x9fb9c6,0,9);box(bow-1.5,h,v*w,10.4,1.4,w/n+.14,wt);box(bow-1.5,h+1.4,v*w,6,3,w/n+.14,0xc9c4b8)}for(let y=7;y<h;y+=touch?8:4)for(let k=0;k<n;k++){const v=(k+.5)/n-.5;box((1-4*v*v)*3.6+3.5,y,v*w,.8,.3,w/n+.12,0xf0ede4)}B.blink.box(1,h+4.6,0,.5,1,.5,0xff3a2a);addCol(0,0,12,33,h);nameP('롯데호텔',3.2,17.4,'#7a1f2a')});
 {const[x,z]=LKW(-14,-44);setP(x,4,z,-LKA);const p=xw(4.6,0);LOT.lb.push([17,3.6,p[0]+3*cos(LKA),4+72,p[1]+3*sin(LKA),-LKA+PI/2,(g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.fillStyle='#b8323c';g.font=`700 ${H*.6}px Georgia,serif`;g.fillText('HOTEL LOTTE',W/2,H/2)},1,1]);XF=null}
 // ── 백화점: 모서리가 둥근 12층
 {const D=loc([[-115,-165],[-114,-160],[-99,-112],[-58,-84],[-8,-100],[2,-103],[-4,-131],[-18,-148],[-36,-161],[-58,-170],[-87,-174]],[-56,-134]);lt(-56,-134,4,()=>{const h=36;ext('flat',D,-6,6.4,0x8d867a);ext('conc',D,.4,h,0xe8e2d6,8,0xb5b0a5);band(D,5.4,.7,0xb8323c);band(D,h-.4,1.6,wt);for(let y=9;y<h-3;y+=4.5)band(D,y,1.9,0x7f9fae,.12,'glassB');for(let i=5;i<10;i++){const p=D[i],q=D[(i+1)%D.length],l=hypot(q[0]-p[0],q[1]-p[1]);sub((p[0]+q[0])/2,(p[1]+q[1])/2,-atan2(q[1]-p[1],q[0]-p[0])+PI,()=>{B.glassB.wall(0,6.4,.3,l,h-8,0,0x86a8ba);B.neon.wall(0,.7,.32,l*.92,4.2,0,0xffe6c0);for(let k=0;k<=2;k++)box((k/2-.5)*l,6,.4,.3,h-7,.4,wt)})}box(4,h+.4,2,12,5,9,gy);wall0(D,h)});
  const[x,z]=LKW(-30,-160);setP(x,4,z,-LKA+PI-.5);const p=xw(0,1.6);LOT.lb.push([12,3.4,p[0],4+31,p[1],-LKA+PI-.5,(g,W,H)=>{g.textAlign='center';g.textBaseline='middle';g.fillStyle='#b8323c';g.font=`${H*.7}px 'Black Han Sans',${FONT}`;g.fillText('롯데백화점',W/2,H/2)},1,1]);XF=null}
 // 동쪽 상가동
 {const D=loc([[6,-12],[24,-8],[35,37],[15,45],[-5,55],[-40,62],[-36,20],[-14,14]],[2,22]);lt(2,22,4,()=>{ext('flat',D,-6,6.4,0x8d867a);ext('conc',D,.4,15,0xd9cfc0,5,0x7f9a66);band(D,15,1.1,wt);band(D,5,.5,tc);for(let k=0;k<7;k++)B.flat.geo(SPH,-8+k*2.4,16.4,hs2(k,2)*8-3,0x5f8c44,1.2,.8,1.2);wall0(D,16)})}
 // 길 쪽 광장과 자리 예약
 for(let mx=-372;mx<62;mx+=5)for(let my=-182;my<112;my+=5){const[x,z]=LKW(mx,my),k=gi(x,z);if(!GK[k]&&lkG(x,z)<3&&occ[k]!=2)occ[k]=3}
 {const[x,z]=LKW(-200,-8);FRT.push(['롯데월드',x,z,40,2*98*K,PI-LKA,4]);LMK.push(['롯데월드',...LKW(-206,-112)])}

 // ── 매직아일랜드 ──
 const IY=LKY;for(const P of[LKI]){XF=null;P.forEach((p,i)=>{const q=P[(i+1)%P.length],n=max(1,Math.round(hypot(q[0]-p[0],q[1]-p[1])/2));for(let k=0;k<n;k++){const x=lerp(p[0],q[0],(k+.5)/n),z=lerp(p[1],q[1],(k+.5)/n),a=-atan2(q[1]-p[1],q[0]-p[0]),l=hypot(q[0]-p[0],q[1]-p[1])/n;setP(x,IY,z,a);B.gr.box(0,-4.6,0,l+.3,5,1.2,0xd6cfc0,0,3.2);B.flat.box(0,.4,0,l+.3,.2,1.4,wt);if(!(k%2)){B.flat.box(0,.6,0,.14,1,.14,0xf4efe6)}B.flat.box(0,1.5,0,l+.1,.1,.1,0xf4efe6);B.flat.box(0,1.05,0,l+.1,.06,.06,0xf4efe6);if(k%3==1){B.neon.geo(SPH,0,1.8,0,[0xffe2a0,0xffb0cc,0xa8dcff][(k+i)%3],.22,.22,.22)}const[bx,bz]=LKW(-10,212);if(hypot(x-bx,z-bz)>5.2)addCol(0,0,l+.4,1,1.7);XF=null}});
  // 바닥
  const V=P.map(p=>new T.Vector2(...p));for(const t of T.ShapeUtils.triangulateShape(V,[]))B.walk.poly(t.map(i=>[P[i][0],IY+.16,P[i][1]]),[0,1,0],col(0xd8c0a8),t.map(i=>[P[i][0]/3,P[i][1]/3]));
  for(let x=LKO[0]-110;x<LKO[0]+40;x+=GC)for(let z=LKO[1]+60;z<LKO[1]+190;z+=GC){const k=gi(x,z),d=lkI(x,z);if(d<.6)GY[k]=IY+.12;if(d<4&&!occ[k])occ[k]=3;if(d<.6)occ[k]=3}}
 // 매직캐슬: 흰 벽에 파란 고깔 지붕
 const cone=(x,y,z,r,h,c,n=16)=>B.flat.geo(new T.ConeGeometry(r,h,n),x,y+h/2,z,c),tw=(x,z,r,h,k=2.6,c=bl,y=0)=>{cyl(r,r*1.06,h,x,y,z,0xf0ebe4,'flat',16);cyl(r+.35,r-.1,.9,x,y+h-1.2,z,0xd9c49a,'flat',16);cone(x,y+h-.3,z,r+.55,r*k,c);B.flat.box(x,y+h+r*k-.4,z,.08,1.7,.08,0xd9a83a);B.flat.box(x+.45,y+h+r*k+.7,z,.9,.5,.05,0xd8362f);for(let q=0;q<3;q++){const Y=y+h*(.35+q*.2);if(Y>y+2)for(const a of[0,PI/2,PI,-PI/2])B.neon.box(x+sin(a)*r,Y,z+cos(a)*r,.42,1.05,.42,0xffd9a0)}};
 lt(-6,268,IY+.1,()=>{const c=0xefe9e2;B.gr.box(0,-1,0,18,3.2,14,0xd6cfc0,0,3.2);
  box(0,2,0,14,9,10,c);box(0,11,-1,9,7,7,c);box(0,18,-1,6,4,5,c);side([[-7.4,11],[0,15],[7.4,11]],10.6,bl);side([[-4.9,18],[0,22],[4.9,18]],7.4,0x456fc0,0,0,-1);
  for(const[x,z,r,h]of[[-9,6.6,1.9,13],[9,6.6,1.9,13],[-9,-6.6,1.9,14],[9,-6.6,1.9,14],[-4.8,5.4,1.3,17],[4.8,5.4,1.3,17],[-5,-4.8,1.6,22],[5,-4.8,1.6,22]])tw(x,z,r,h);tw(0,-1.5,2.4,31,3,bl);tw(-3.2,1.6,1,24,3.2,pk);tw(3.2,1.6,1,24,3.2,pk);tw(3,-4,1.1,27,3.2,bl);
  for(const s of[-1,1]){box(s*9,2,0,1.2,7,12,c);for(let k=0;k<6;k++)box(s*9,9,-5+k*2,1.4,1,1,c)}for(let k=0;k<8;k++)if(abs(k-3.5)>1.3)box(-7+k*2,11,5,1,1,.6,c);
  // 정문은 다리 쪽(북쪽)을 본다
  for(const f of[-1,1])sub(0,f*5.1,f>0?0:PI,()=>{box(0,2,.5,6.4,8,1,0xe2d9cc);arch(4.4,4,0,.2,1,0,0x3a2a3a);B.neon.wall(0,.4,1.2,3.2,4.4,0,0xffb0d0);for(let k=0;k<11;k++){const a=k/10*PI;B.neon.geo(SPH,cos(a)*2.6,4.3+sin(a)*3,1.2,0xffe08a,.17,.17,.17)}B.flat.geo(new T.CylinderGeometry(1.35,1.35,.3,24).rotateX(PI/2),0,13.2,-1.1,0xd9a83a);B.neon.geo(new T.CylinderGeometry(1.1,1.1,.34,24).rotateX(PI/2),0,13.2,-1.1,0xfff2d0);for(const x of[-4.4,4.4])for(const y of[4,7.4]){arch(1.5,1.6,x,y,.06,0,0x4a6a88);B.neon.wall(x,y+.2,.22,1,1.5,0,0xffd9a0)}});
  B.glow.flat(0,.2,-9,26,16,0xffc8e0);B.glow.flat(0,.2,9,26,14,0xbfd0ff);addCol(0,0,20,15,24)});
 // 다리: 백조 목처럼 둥글게 솟은 매직아일랜드 연결다리
 {const p=LKW(-66,98),q0=LKW(-10,212),L=hypot(q0[0]-p[0],q0[1]-p[1]),tx=(q0[0]-p[0])/L,tz=(q0[1]-p[1])/L,y0=max(hgt(...p),3),Y=s=>lerp(y0+.3,IY+.35,ss(L*.1,L*.98,s))+sin(clamp(s/L,0,1)*PI)*1.7;
  for(let s=-2;s<=L+3;s+=.8)for(let o=-3.6;o<=3.6;o+=.8){const k=gi(p[0]+tx*s-tz*o,p[1]+tz*s+tx*o);if(!GK[k]){deck.set(k,Y(s)+.1);if(!occ[k]||occ[k]==2||occ[k]==4)occ[k]=3}}
  const n=Math.ceil((L+3)/2);for(let i=0;i<n;i++){const a=-1.5+i*2,m=a+1,y=Y(m),sl=atan2(Y(m+1)-Y(m-1),2);setP(p[0]+tx*m,y,p[1]+tz*m,atan2(tx,tz));B.walk.poly([[-3.5,Y(a)-y,-1],[3.5,Y(a)-y,-1],[3.5,Y(a+2)-y,1],[-3.5,Y(a+2)-y,1]],[0,1,0],col(i%2?0xd9b8c4:0xe6cdd4),[[0,0],[2,0],[2,.6],[0,.6]]);B.flat.box(0,-1.1,0,6.6,.95,2.06,0xefe8e4);
   for(const s of[-1,1]){B.flat.box(s*3.5,-.9,0,.4,1.1,2.1,0xf4efea);B.flat.box(s*3.5,1.1,0,.16,.12,2.1,0xd8a8b8);B.flat.box(s*3.5,.1,0,.14,1.1,.14,0xf4efea);B.neon.box(s*3.72,-.4,0,.05,.12,2,[0xff9ac0,0x9fd8ff,0xffe08a][i%3]);if(i%4==2){B.flat.box(s*3.5,1.1,0,.12,2.4,.12,0xf4efea);B.neon.geo(SPH,s*3.5,3.7,0,0xffe6c0,.32,.32,.32)}if(m>2)(colUp=1,addCol(s*3.55,0,.3,2.2,1.6),colUp=0)}
   if(i%5==3&&m<L-5){for(const s of[-1,1])B.conc.box(s*2,-y+WL-4,0,1.1,y-WL+3,1.1,0xd9d4ca)}
   XF=null}
  for(const[s,f]of[[1,1],[L-1,1]]){setP(p[0]+tx*s,Y(s),p[1]+tz*s,atan2(tx,tz));for(const e of[-1,1]){B.flat.geo(CYL,e*4.2,3,0,0xf0ebe4,.8,7,.8);cone(e*4.2,6.4,0,1.2,3,pk);}for(let k=0;k<10;k++){const a=k/10*PI,b=(k+1)/10*PI;beam(cos(a)*4.2,5+sin(a)*2.4,cos(b)*4.2,5+sin(b)*2.4,.35,.5,0xd9a83a);B.neon.geo(SPH,cos(a)*4.2,5.3+sin(a)*2.5,.3,0xffe08a,.18,.18,.18)}XF=null}LOT.br=[p,tx,tz,L,Y]}
 // 아트란티스: 바위 신전과 오렌지색 레일
 lt(-68,246,IY+.1,()=>{const rk=0xa88f6e;B.gr.box(0,-1,0,13,9,9,0xd8c09a,0,3.2);for(let k=0;k<4;k++)B.gr.box(0,8+k*1.8,0,10.5-k*2.4,1.9,7.4-k*1.7,0xd8c09a,0,3.2);for(let k=0;k<6;k++)cyl(.45,.55,6,-5+k*2,0,5,0xd9c8a4,'flat',10);box(0,6,5,12,.9,1.4,0xcdb88e);side([[-6.4,6.9],[0,9.6],[6.4,6.9]],1.2,0xcdb88e,0,0,5);B.neon.box(0,2,4.6,3.4,3.6,.1,0x5fd0e8);for(let k=0;k<9;k++)B.flat.geo(SPH,-7+hs2(k,3)*14,.6,-4.6+hs2(k,4)*2-1,rk,1.5,1.4,1.2);addCol(0,0,13,10,14)});
 // 레일: 섬 서쪽 물 위를 도는 고리
 const rail=(pts,c,sup,y0,o={})=>{const n=pts.length,F=o.F;XF=null;for(let i=0;i<n-(o.open?1:0);i++){const a=pts[i],b=pts[(i+1)%n],l=hypot(b[0]-a[0],b[2]-a[2]),ry=atan2(b[0]-a[0],b[2]-a[2]);setP((a[0]+b[0])/2,0,(a[2]+b[2])/2,ry);const dy=b[1]-a[1];for(const s of o.mono?[0]:[-.55,.55]){const w=o.mono?.45:.1,h=o.mono?.8:.16;B.flat.prism([[-l/2-.05,a[1]-h],[l/2+.05,b[1]-h],[l/2+.05,b[1]],[-l/2-.05,a[1]]],w*2,c,0,s,0,0)}if(!o.mono){B.flat.prism([[-l/2,a[1]-.75],[l/2,b[1]-.75],[l/2,b[1]-.5],[-l/2,a[1]-.5]],.3,c);B.flat.box(0,(a[1]+b[1])/2-.4,0,1.2,.14,.18,c)}if(i%sup==0){const g=lkI(a[0],a[2])<0?IY:WL-4,h=(a[1]+b[1])/2-.5-g;if(h>1)B.flat.geo(CYL,0,g+h/2,0,o.sc||0xe9e4da,.24,h,.24)}XF=null}};
 const loop=(P,f,n)=>{const c=new T.CatmullRomCurve3(P.map(([x,y,h])=>{const[X,Z]=f(x,y);return new T.Vector3(X,h,Z)}),true);return c.getSpacedPoints(n).slice(0,n).map(v=>[v.x,v.y,v.z])};
 LOT.co=loop([[-68,232,6],[-40,226,7],[-22,216,9],[-30,196,13],[-58,196,20],[-92,206,24],[-114,226,17],[-118,250,8],[-104,276,12],[-84,292,18],[-72,308,14],[-84,324,8],[-104,312,10],[-112,286,15],[-98,262,10],[-86,240,7]],LKW,touch?70:130);rail(LOT.co,0xe8682a,5,0);
 LOT.co2=loop([[59,211,5],[80,196,9],[104,186,13],[114,206,9],[108,232,6],[118,254,11],[104,276,15],[84,282,9],[74,262,6],[84,240,10],[72,224,7]],LKW,touch?50:90);rail(LOT.co2,0x6a5acd,5,0);
 // 모노레일: 다리 옆으로 건너와 섬을 한 바퀴
 LOT.mo=loop([[-92,72,10.5],[-84,110,9.5],[-74,150,9],[-70,180,9],[-44,206,9],[-10,204,9],[14,180,9],[46,152,9],[72,170,9],[92,196,9],[98,226,9],[80,262,9],[56,288,9],[22,304,9],[-10,318,9],[-42,308,9],[-52,284,9],[-78,258,9],[-98,236,9],[-96,190,9],[-104,140,9.5],[-112,96,10.5],[-118,66,11],[-104,56,11]],LKW,touch?110:200);rail(LOT.mo,0xeee9e2,9,0,{mono:1,sc:0xd9d4cc});
 // 자이로드롭 탑
 lt(48,254,IY+.1,()=>{const h=62;cyl(6,6.4,1.2,0,-.2,0,0x3a4f8a,'flat',28);cyl(5.4,5.4,.2,0,1,0,0xd9dde4,'flat',28);cyl(1.25,1.5,h,0,1,0,0xe9ecf0,'flat',18);for(let k=0;k<3;k++){const a=k/3*6.28;box(cos(a)*1.4,1,sin(a)*1.4,.35,h,.35,0x4f7fd0,-a)}for(let y=6;y<h;y+=5)cyl(1.6,1.6,.35,0,y,0,0x4f7fd0,'flat',18);cyl(2.8,1.6,2.4,0,h,0,0x4f7fd0,'flat',18);cone(0,h+2.4,0,2.8,4,0xe8b52c);B.blink.box(0,h+6.6,0,.5,1,.5,0xff3a2a);for(let k=0;k<12;k++){const a=k/12*6.28;B.neon.geo(SPH,cos(a)*2.8,h+2.3,sin(a)*2.8,[0xffe08a,0xff8ab8][k%2],.24,.24,.24)}addCol(0,0,11,11,3);addCol(0,0,2.6,2.6,h)});
 // 자이로스윙, 회전그네, 번지드롭, 회전목마
 lt(-20,300,IY+.1,()=>{cyl(6.4,6.8,.6,0,-.1,0,0x7a3a6a,'flat',28);for(const s of[-1,1])for(const f of[-1,1]){const l=hypot(17,5);sub(s*7.4,0,PI/2,()=>{});}for(const f of[-1,1]){side([[-8,0],[-7,0],[.5,18],[-.5,18]],.8,0xe8b52c,0,0,f*5.4);side([[8,0],[7,0],[-.5,18],[.5,18]],.8,0xe8b52c,0,0,f*5.4)}box(0,17.4,0,1.4,1.4,12,0xd8362f);for(let k=0;k<6;k++)B.neon.box(0,18.9,-5+k*2,.5,.3,.5,[0xffe08a,0x9fe0ff][k%2]);addCol(-7.4,0,1.4,12.4,18);addCol(7.4,0,1.4,12.4,18)});
 lt(36,190,IY+.1,()=>{cyl(4.6,4.9,.7,0,-.1,0,0xc98a3a,'flat',26);cyl(.7,.9,10,0,.6,0,0xf0ebe4,'flat',14);for(let k=0;k<8;k++){const a=k/8*6.28;B.flat.geo(SPH,cos(a)*1,4+k%2*3,sin(a),0xd9a83a,.25,.25,.25)}addCol(0,0,2,2,10)});
 lt(66,232,IY+.1,()=>{cyl(4.4,4.6,.6,0,-.1,0,0xb8506a,'flat',26);cyl(.8,.8,5,0,.5,0,0xe8d8b0,'flat',14);cone(0,5.4,0,5.2,3.4,0xd8566e,20);cyl(5.2,5.2,.7,0,4.9,0,0xf0e4c8,'flat',20);for(let k=0;k<12;k++){const a=k/12*6.28;B.neon.geo(SPH,cos(a)*5.1,5,sin(a)*5.1,0xffe08a,.2,.2,.2)}B.flat.geo(SPH,0,9.2,0,0xd9a83a,.5,.7,.5);addCol(0,0,8.4,8.4,6)});
 for(const[mx,my,c]of[[16,186,0x3a9a8a],[28,176,0x8a5ac0]])lt(mx,my,IY+.1,()=>{cyl(1.8,2,.6,0,0,0,c,'flat',16);box(0,.6,0,1.6,13,1.2,0xe9ecf0);box(0,13.6,0,2.4,1,2,c);box(0,5+hs2(mx,1)*5,.9,2.6,1.1,.9,0xd8362f);addCol(0,0,2.6,2.6,13)});
 // 가게와 천막
 for(const[mx,my,c]of[[20,222,0xd8566e],[-34,232,0x4f8fd0],[30,280,0xe8b52c],[-34,276,0x5aa86a],[76,208,0xd87a3a],[2,196,0x8a6ac8]])lt(mx,my,IY+.1,()=>{box(0,0,0,3.4,2.6,2.6,0xf0e8da);for(let k=0;k<6;k++)box(-1.6+k*.64,2.6,1.4,.62,.12,1.4,k%2?c:0xf4f0e8);cone(0,2.6,0,2.4,2,c,4);B.neon.wall(0,1,1.32,2.6,1.2,0,0xffe6b8);addCol(0,0,3.4,2.6,3)});
 for(let k=0;k<(touch?10:26);k++){const a=hs2(k,41)*190-95,b=hs2(k,42)*160-80,[x,z]=LKW(a,240+b);if(lkI(x,z)<-2&&!solid(x,z,IY+1))tree(x,z,.75,k%3?4:2,1)}
 {const l=(n,x,y)=>LMK.push([n,...LKW(x,y)]);l('매직아일랜드',6,232)}CROWD.push({...(p=>({x:p[0],z:p[1]}))(LKW(8,236)),s:0,c:1,a:11,b:7,n:touch?8:16},{...(p=>({x:p[0],z:p[1]}))(LKW(-206,-116)),s:0,c:1,a:16,b:3,n:touch?6:12});

 // ── 석촌호수 둘레: 물가 산책로와 벚나무 ──
 for(const[P,D]of[[LK1,lk1],[LK2,lk2]]){const c=new T.CatmullRomCurve3(P.map(p=>new T.Vector3(p[0],0,p[1])),true,'catmullrom',.3),L=c.getLength(),n=floor(L/2.4),S=c.getSpacedPoints(n).slice(0,n).map(v=>[v.x,v.z]);const nr=i=>{const a=S[(i+n-1)%n],b=S[(i+1)%n],l=hypot(b[0]-a[0],b[1]-a[1])||1;let N=[(b[1]-a[1])/l,-(b[0]-a[0])/l];if(D(S[i][0]+N[0]*3,S[i][1]+N[1]*3)<0)N=[-N[0],-N[1]];return N};
  const NN=S.map((_,i)=>nr(i)),W=(i,o)=>{i=(i+n)%n;const x=S[i][0]+NN[i][0]*o,z=S[i][1]+NN[i][1]*o;return[x,max(hgt(x,z),terr(x,z)),z]};
  for(let i=0;i<n;i++){const p=S[i];XF=null;chunk(...p);const q=(o0,o1,m,cc,dy,u)=>{const a=W(i,o0),b=W(i,o1),d=W(i+1,o1),e=W(i+1,o0);for(const v of[a,b,d,e])v[1]+=dy;B[m].poly([a,b,d,e],[0,1,0],col(cc),u||[[0,0],[1,0],[1,1],[0,1]])};
   q(.4,5.4,'walk',i%2?0xb06a52:0xa9634c,.24,[[0,i*.5],[1.6,i*.5],[1.6,i*.5+.5],[0,i*.5+.5]]);q(-.2,.5,'flat',0x8d877a,.3);
   const Q=W(i,0),b=W(i+1,0),l=hypot(b[0]-Q[0],b[2]-Q[2]);setP((Q[0]+b[0])/2,Q[1],(Q[2]+b[2])/2,-atan2(b[2]-Q[2],b[0]-Q[0]));B.gr.box(0,-5,0,l+.2,5.1,.5,0xc4bdae,0,3.2);B.flat.box(0,.2,0,.12,1,.12,0x5a4632);B.flat.box(0,1.1,0,l,.1,.1,0x6f5840);B.flat.box(0,.65,0,l,.07,.07,0x6f5840);addCol(0,0,l+.3,.4,1.3);XF=null;
   if(i%6==0){const t=W(i,5.9);if(!GK[gi(t[0],t[2])]){setP(t[0],t[1],t[2],0);B.flat.box(0,0,0,.14,3.2,.14,0x3a3f44);B.neon.geo(SPH,0,3.4,0,0xffe6c0,.28,.28,.28);XF=null}}
   if(i%5==2){const t=W(i,5);setP(t[0],t[1]+.12,t[2],atan2(-NN[i][0],-NN[i][1]));B.flat.box(0,.45,0,2,.1,.55,0x8a6040);B.flat.box(0,.6,-.28,2,.5,.08,0x8a6040);for(const s of[-1,1])B.flat.box(s*.8,0,0,.1,.45,.5,0x4a4f55);XF=null}
   for(const[o,m,e]of[[7.6,2,0],[12.6,3,1]])if(i%m==0){const t=W(i,o+hs2(i,o)*1.6),k=gi(t[0],t[2]);if(!GK[k]&&occ[k]!=1&&lkS(t[0],t[2])>3&&occ[k]!=3&&lkG(t[0],t[2])>1&&!(LOT.br&&hypot(t[0]-LOT.br[0][0],t[2]-LOT.br[0][1])<9))tree(t[0],t[2],.95+hs2(i,3)*.35,4,1)}
   for(let o=0;o<17;o+=1.6){const t=W(i,o),k=gi(t[0],t[2]);if(!occ[k])occ[k]=4}}
  for(let k=0;k<4;k++){const i=floor((k+.4)/4*n),t=W(i,3);CROWD.push({x:t[0],z:t[2],s:NN[i][0],c:NN[i][1],a:9,b:1.6,n:touch?3:6})}}
 // 서울놀이마당: 전통 공연장
 {const[x,z]=LKW(-205,190);if(!GK[gi(x,z)])lt(-205,190,null,()=>{cyl(8,8.4,1,0,-.7,0,0xc9bea6,'flat',30);cyl(5,5,.2,0,.3,0,0xb99a6a,'flat',30);for(let k=0;k<3;k++)for(let j=0;j<12;j++){const a=(j/12*1.2-.6)*PI-PI/2;box(cos(a)*(6+k*1.3),-.2,sin(a)*(6+k*1.3),1.9+k*.4,.9+k*.6,1.1,0xb9b2a2,-a+PI/2)}},0)}
 // 삼전도비: 거북받침 비석과 비각
 lt(168,66,null,()=>{B.gr.box(0,-3,0,6,3.4,6,0xd6cfc0,0,3.2);for(const a of[-2.2,2.2])for(const b of[-2.2,2.2])box(a,.4,b,.34,3.4,.34,0xa8432c);giwa(4,7.6,7.6,2.6);B.flat.geo(SPH,0,.8,.2,0x8f897c,1.2,.6,1.6);box(0,1,-.1,1.1,2.6,.4,0x7f7a6e);addCol(0,0,5,5,4)});
 // 석촌호수의 노란 오리 (동호)
 {const[x,z]=LKE(450,10);later(x,z,2.4,WL,()=>{const y=0xf7c71e;B.paint.geo(SPB2,0,2.4,0,y,6.6,4,7.8);B.paint.geo(SPB2,0,9,3.6,y,4.2,4.1,4.2);B.paint.geo(SPB2,0,8.2,7.8,0xf0702a,1.9,.7,1.6);for(const s of[-1,1]){B.paint.geo(SPB2,s*1.7,10,7.1,0x16181b,.55,.68,.36);B.paint.geo(SPB2,s*1.8,10.3,7.4,0xffffff,.16,.18,.12);B.paint.geo(SPB2,s*6,3.4,-.8,y,1.3,2.3,4.2)}B.paint.geo(SPB2,0,4.6,-7.2,y,2,1.6,2)});LMK.push(['석촌호수',...LKE(270,46)]);
  const p=LKE(262,20),r=nearRoad(p[0],p[1],e=>!e.br&&!e.el),q=at0(r);function at0(r){const o=r.r>0?1:-1;return off(r.e,r.s,o*(r.e.hw+r.e.sw+4))}FRT.push(['석촌호수',q[0],q[1],5,2,atan2(q[2].x-q[0],q[2].z-q[1]),hgt(q[0],q[1])])}

 // ── 롯데월드몰: 타워 옆 유리 쇼핑몰 ──
 {const O=[372,-312],f=(mx,my)=>LKE(mx,my),D=[[253,-300],[380,-350],[408,-366],[446,-381],[463,-372],[485,-323],[490,-303],[445,-274],[419,-261],[398,-249],[344,-229],[319,-260],[291,-269],[263,-278]].map(p=>[(p[0]-O[0])*.36,(p[1]-O[1])*.36]);const[x,z]=f(...O);let ok=1;for(const p of D){setP(x,0,z,-LKB);const[a,b]=xw(...p);XF=null;const r=nearRoad(a,b,e=>!e.el);if(r.d<r.e.hw+r.e.sw+1)ok=0}
  if(ok){claim(x,z,84,40,-LKB+.35);later(x,z,-LKB,4,()=>{const h=24;ext('flat',D,-6,6.4,0x8d867a);ext('glassB',D,.4,h,0x9fbccb,7,0xc9ccc8);band(D,6,.8,0xe9ece8);band(D,12,.4,0xe9ece8);band(D,18,.4,0xe9ece8);band(D,h,1.8,0xe9ece8,.5);band(D,.8,4.6,0xffe6c0,.1,'neon');for(const[a,b]of[[-20,2],[4,-4],[24,-8]]){cyl(6,6.4,1.6,a,h+.4,b,0xe9ece8,'flat',24);dome(5.8,a,h+2,b,gl,.45,'glassB')}wall0(D,h)});LMK.push(['롯데월드몰',x,z])}else console.warn('자리 없음 롯데월드몰')}
}

/* ═════ 서울남대문경찰서 ═════ 서울역 건너, 서울스퀘어 남쪽 */
{const w=30,d=26,K=()=>{const h=24,wl=0xd9d6cc,bu=0x2a4f9a;B.gr.box(0,-5,0,29,5.4,25,0xb9b2a6,0,3.2);
  // 본관 6층과 앞으로 나온 현관
  B.flat.box(0,.4,-5,26,h,12,0xbdb8aa);for(let y=1;y<6;y++){box(0,.4+y*4,-5,26.5,.5,12.5,0xc4c0b4);}for(let i=0;i<=8;i++)box(-13+i*3.25,.4,1.15,.6,h,.5,0xf0ede4);
  for(let y=1;y<6;y++)for(let i=0;i<8;i++){B.paint.wall(-11.4+i*3.25,1.6+y*4,1.05,2.3,2.4,0,0x2f4252);box(-11.4+i*3.25,1.6+y*4,1.06,.1,2.4,.1,0xc9c6ba);for(const s of[-1,1])if(i<4)B.paint.wall(s*13.05,1.6+y*4,-9+i*2.8,1.9,2.4,s*PI/2,0x2f4252);if((i*3+y*5)%7<2)B.neon.wall(-11.4+i*3.25,3.2+y*4,1.12,1.8,.7,0,0x8a7a58)}
  box(0,h+.4,-5,26.8,1.4,12.8,0xc4c0b4);box(-6,h+1.8,-6,7,3,6,wl);box(0,h-2.4,1.5,26.2,2.6,.5,bu);
  // 푸른 띠의 현관 지붕과 유리문
  box(0,5,4.4,15,1.3,7,bu);box(0,6.3,4.4,15.4,.3,7.4,0xf0ede4);for(const x of[-6.6,6.6])box(x,.4,7,.8,4.8,.8,0xe4e1d6);B.paint.wall(0,.4,1.3,11,4.4,0,0x35505f);B.neon.wall(0,2.6,1.36,8,1.4,0,0x8fa0b0);for(let i=-2;i<=2;i++)box(i*2.2,.4,1.5,.14,4.4,.14,0x4b5156);
  // 참수리 문장
  B.flat.geo(new T.CylinderGeometry(1.7,1.7,.3,28).rotateX(PI/2),0,h-4.9,1.6,0xd9a83a);B.flat.geo(new T.CylinderGeometry(1.4,1.4,.34,28).rotateX(PI/2),0,h-4.9,1.62,bu);for(const s of[-1,1])side([[0,0],[s*1.15,.75],[s*1.2,.15],[s*.35,-.7]],.12,0xf2e2a8,0,h-4.9,1.86);B.flat.geo(SPH,0,h-4.5,1.86,0xf2e2a8,.26,.34,.12);
  // 안테나와 깃대, 경광등
  for(let y=0;y<9;y++){const q=1.1-y*.09;for(const a of[-1,1])for(const b of[-1,1])box(8+a*q,h+1.8+y*1.4,-6+b*q,.12,1.4,.12,0xc9402f);box(8,h+1.8+y*1.4,-6,q*2,.1,q*2,y%2?0xe8e4da:0xc9402f)}B.blink.box(8,h+14.6,-6,.4,.8,.4,0xff3a2a);
  for(const[x,c]of[[-11.4,0xf4f4f2],[-10,0x2a4f9a],[-8.6,0xe8d8a0]]){cyl(.07,.09,9,x,.4,10,0xd9dde0,'flat',8);box(x+.75,8,10,1.4,.95,.05,c);if(c==0xf4f4f2){B.flat.geo(SPH,x+.75,8.6,10.03,0xc8323a,.2,.1,.04);B.flat.geo(SPH,x+.75,8.4,10.03,0x24509a,.2,.1,.04)}}
  for(const x of[-13.4,13.4]){box(x,.4,11.4,1,2.2,1,0xc4c0b4);B.neon.box(x,2.6,11.4,.7,.7,.7,x<0?0xff4a3a:0x3a7aff)}
  // 초소, 차단기, 세워 둔 순찰차
  box(11,.4,9.6,2.2,2.8,2.2,wl);box(11,3.2,9.6,2.6,.3,2.6,bu);B.paint.wall(11,1.4,10.72,1.6,1.2,0,0x35505f);box(6.4,1.4,11.6,6.4,.16,.16,0xe8b52c);for(let i=0;i<4;i++)box(4.2+i*1.5,1.39,11.6,.7,.18,.18,0x1f2226);
  for(let i=0;i<3;i++){const x=-6.4+i*3.4,z=11-1.2;if(!noP||1){box(x,.75,z,1.75,.62,4.3,0xf2f2f0);box(x,.95,z,1.8,.24,4.32,0x1f4fc4);box(x,1.37,z-.2,1.5,.5,2.1,0x24282d);box(x,1.87,z-.2,1.46,.08,1.7,0xf2f2f0);B.neon.box(x-.35,1.95,z-.2,.6,.16,.3,0xff3a30);B.neon.box(x+.35,1.95,z-.2,.6,.16,.3,0x3a70ff);for(const a of[-1,1])for(const b of[-1,1])B.flat.geo(new T.CylinderGeometry(.34,.34,.24,14).rotateZ(PI/2),x+a*.8,.74,z+b*1.35,0x18191b);B.neon.box(x,.95,z+2.17,1.5,.14,.04,0xfff4d8);addCol(x,z,1.9,4.4,2)}}
  addCol(0,-5,26.4,12.4,h);addCol(11,9.6,2.2,2.2,3);for(const x of[-6.6,6.6])addCol(x,7,.9,.9,5);nameP('서울남대문경찰서',5.25,7.98,'#2a4f9a')};
 mark('서울남대문경찰서',126.9708+58/20371,37.5553-60/25612,w,d,K,-PI/2);
 // 서울역파출소: 역 광장 한쪽
 {const x=STA0[0]+9,z=STA0[1]-44;if(free(x,z,7,8,PI/2)){claim(x,z,6,7,PI/2);later(x,z,PI/2,hgt(x,z),()=>{B.conc.box(0,-2,0,7,6,5.4,0xe4e1d6);box(0,4,0,7.6,.8,6,0x2a4f9a);B.paint.wall(0,.4,2.74,5,2.5,0,0x35505f);B.neon.box(0,5,2.4,.5,.6,.5,0xff3a30);addCol(0,0,7,5.4,4.8);nameP('서울역파출소',4.1,3.05,'#2a4f9a')})}else console.warn('자리 없음 서울역파출소')}}
