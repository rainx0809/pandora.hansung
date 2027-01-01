 // ═════ 용산역 ═════
 // 실제 배치: 선로 위에 걸친 긴 민자역사, 앞쪽 양옆으로 나온 쇼핑몰 두 동(왼쪽 리빙파크, 오른쪽 패션파크), 그 사이 큰 계단과 아치 지붕, 공중에 뜬 타원형 식당층.
 // 한강대로를 바라본다 (+z: 도로 쪽, +x: 삼각지 쪽, -z: 선로와 승강장)
 {const[X0,Z0]=LL(126.9648,37.5299),r=nearRoad(X0,Z0,e=>!e.br&&!e.el&&e.nm=='한강대로'),p=at(r.e,r.s),sg=(X0-p.x)*-p.tz+(Z0-p.z)*p.tx>0?1:-1,N=[p.tz*sg,-p.tx*sg],RY=atan2(N[0],N[1]),dd=r.e.hw+r.e.sw+.6+55,ox=p.x-N[0]*dd,oz=p.z-N[1]*dd,S=sin(RY),K=cos(RY),W=(u,v)=>[ox+u*K+v*S,oz-u*S+v*K],Y=3.7,FY=7.6,uc=-4;
  const at0=(u,v,ry,fn)=>{const[x,z]=W(u,v);setP(x,Y,z,RY+ry);fn();XF=null},lt=(u,v,ry,fn)=>{const[x,z]=W(u,v);later(x,z,RY+ry,Y,fn)},Q=touch?2:1;
  const PL_=[-33,-51],TR=[-27.5,-38.5,-45.5,-56.5],U0=-92,U1=92;Object.assign(YG,{x:ox,z:oz,ry:RY,Y,W,TR,U0,U1,bk:[...W(uc,33.6),RY],plat:[...W(uc+12,-33),RY+PI/2]});
  // 땅 고르기, 승강장과 계단 높이
  for(let u=-96;u<=96;u+=.7)for(let v=-66;v<=56;v+=.7){const[x,z]=W(u,v),q=gi(x,z);if(GK[q])continue;if(occ[q]!=1)occ[q]=3;const a=u-uc;GY[q]=v<-21?(PL_.some(k=>abs(v-k)<3.3)&&abs(u)<80?Y+.93:Y):abs(a)<9.4&&v<46&&v>12?Y+FY*clamp((45-v)/15,0,1):Y}
  mapB.push([...W(-6,-4),110,34,RY],[...W(-27,22),26,18,RY],[...W(18,21),24,16,RY]);

  const wh=0xf1f2f0,pn=0xd9d8d2,dk=0x3a4147,st=0xb9c1c5;
  // 타일 벽: 가로 세로 이음매가 보이는 밝은 판
  const panel=(w,h,x,y,z,ry,c=pn)=>sub(x,z,ry,()=>{for(let k=3.2;k<h-.5;k+=3.2)box(0,y+k,.06,w,.09,.12,0xa9a8a1);if(!touch)for(let i=1;i<w/4.2;i++)B.det.box(-w/2+i*4.2,y,.05,.07,h,.1,0xb4b3ac)});
  const glz=(w,h,x,y,z,ry,n,c=0x9dc0cf)=>sub(x,z,ry,()=>{B.glassB.wall(0,y,.1,w,h,0,c,[[0,0],[w/12,0],[w/12,h/12],[0,h/12]]);for(let i=0;i<=n;i++)box(-w/2+i*w/n,y,.2,.18,h,.3,wh);for(let k=0;k<=h;k+=3.2)box(0,y+k,.2,w,.16,.26,wh)});

  // ── 본관 두 덩이 ──
  lt(-37.5,-3.5,0,()=>{const w=47,d=33,h=31;box(0,-3,0,w,h+3,d,pn);panel(w,h,0,0,d/2,0);panel(w,h,0,0,-d/2,PI);panel(d,h,-w/2,0,0,-PI/2);box(0,h,0,w+1,1,d+1,wh);box(0,h+1,0,w-3,1.6,d-3,0xa8adaf);glz(17,5.6,-13,23,d/2,0,8);glz(44,4.6,0,20,-d/2,PI,16);glz(26,4.6,-w/2,22,0,-PI/2,9);
   // 옥상 주차장 차양과 설비
   for(let i=0;i<4;i++){box(-15+i*10,h+2.6,-4,7,2.6,8,0xc4c9cb);for(let k=0;k<4;k++)dt(-15+i*10,h+3+k*.5,.05,6.4,.16,.1,0x8d9497)}for(let i=0;i<9;i++)B.neon.box(-w/2+3+i*5.1,h+.2,d/2+.6,3,.14,.1,0xdff0ff);
   addCol(0,0,w,d,h)});
  lt(18.5,-3.5,0,()=>{const w=61,d=33,h=26;box(0,FY,0,w,h-FY,d,0xd2d4d2);box(uc+21,-3,-3,w-20,FY+3,d-6,0xb9bab6);panel(w,h-FY,0,FY,-d/2,PI);panel(d,h,w/2,0,0,PI/2,0xd2d4d2);box(w/2-5,-3,0,10,FY+3,d,0xd2d4d2);box(0,h,0,w+1,.9,d+1,wh);glz(w-4,5,0,16,-d/2,PI,20);glz(24,12,w/2,10,0,PI/2,8);for(let i=0;i<5;i++)box(-20+i*10,h+.9,-5,6,2.2,7,0xbfc5c7);addCol(0,0,w,d,h)});
  // ── 왼쪽 앞동: 큰 전광판이 걸린 리빙파크 ──
  lt(-27.5,22,0,()=>{const w=25,d=18,h=25;box(0,-3,0,w,h+3,d,wh);panel(d,h,-w/2,0,0,-PI/2,wh);box(0,h,0,w+1.2,1.1,d+1.2,0xffffff);box(0,5.6,.4,w+.6,1,d,dk);glz(w-1,5,0,.2,d/2,0,9,0xb9d6de);glz(d-2,17,w/2,6.8,0,PI/2,6);
   box(-1.5,8.2,d/2+.3,17.4,10.4,.7,0x15181b);B.media.wall(-1.5,8.7,d/2+.68,16.4,9.4,0,0x20ff20+37*5,[[0,0],[2,0],[2,1.2],[0,1.2]]);box(w/2-2,6.6,d/2+.2,2.6,17,.5,0xd8402c);for(let i=0;i<6;i++)B.sf.wall(-w/2+2.3+i*4.1,.4,d/2+.5,3.7,3.4,0,0xffffff,sUV(i));addCol(0,0,w,d,h);addCol(0,1,w,d+1.4,7)});
  // ── 오른쪽 앞동: 모서리가 둥근 유리 패션파크 ──
  lt(18,21,0,()=>{const w=22,d=16,h=23;box(0,-3,0,w-7,h+3,d,wh);box(-w/2+5,-3,0,3.5,h+3,d,wh);glz(w-9,h-7,-1.5,6.6,d/2,0,6);box(0,5.4,.5,w-5,1,d,dk);for(let i=0;i<4;i++)B.sf.wall(-7+i*4,.4,d/2+.2,3.6,3.4,0,0xffffff,sUV(i+2));
   const R=8,cx=w/2-4;B.paint.geo(new T.CylinderGeometry(R,R,h,touch?24:40),cx,h/2,0,0x4c7387);for(let k=0;k<7;k++)B.flat.geo(new T.CylinderGeometry(R+.3,R+.3,.5,touch?24:40),cx,1+k*3.6,0,wh);for(let i=0;i<22;i++){const a=i/22*2*PI;box(cx+sin(a)*(R+.12),0,cos(a)*(R+.12),.18,h,.18,wh)}for(let i=0;i<22;i+=2)for(let k=1;k<6;k++)if((i*5+k*3)%4<2){const a=(i+.5)/22*2*PI;B.lit.wall(cx+sin(a)*(R+.08),1.8+k*3.6,cos(a)*(R+.08),2,2.6,a,0xffe9c4,lUV(i+k))}
   box(0,h,0,w-4,1,d+1,0xffffff);B.flat.geo(new T.CylinderGeometry(R+.9,R+.6,1,40),cx,h+.5,0,0xffffff);B.neon.geo(new T.TorusGeometry(R+.9,.08,4,48).rotateX(PI/2),cx,h-.05,0,0x9fe0ff);addCol(0,0,w-2,d,h);addCol(cx,0,11,15,h)});
  // ── 가운데: 계단, 유리 홀, 아치 지붕 ──
  lt(uc,22,0,()=>{const n=touch?26:50;box(0,-3,-1,19,FY+2.95,16,0xb6b0a4);B.walk.flat(0,FY+.02,-1,18.8,16,0xcfcabf,[[0,0],[6,0],[6,5],[0,5]]);for(let i=0;i<n;i++)box(0,-2,23-(i+.5)*15/n,13,2+FY*(i+1)/n,15/n+.02,i%2?0xc4beb1:0xb5afa2);
   // 양옆 에스컬레이터
   for(const s of[-1,1]){sub(s*8,0,-PI/2,()=>{for(let i=0;i<(touch?16:32);i++){const m=touch?16:32;box(8+(i+.5)*15/m,-1,0,15/m+.02,1+FY*(1-(i+.5)/m),1.9,i%2?0x4a5054:0x5b6266)}for(const q of[-1.05,1.05])beam(7.6,FY+1,23.2,1,.8,.08,0xa9c6d0,q)});for(const q of[-6.4,6.4]){}box(s*9.3,FY,-1,.1,1.1,16,0x9fb6c0)}
   for(const s of[-1,1])for(const a of[-2.2,2.2]){const g=new T.BoxGeometry(.09,.09,hypot(15,FY));g.rotateX(atan2(FY,15));B.flat.geo(g,a,FY/2+1.05,15.5,0xc3cacd)}
   // 유리 홀
   glz(18,15,0,FY,-8.7,0,9);box(0,FY+3.6,-8,18,.4,2.6,wh);for(let i=-2;i<=2;i++){box(i*3.2,FY,-8.45,2.5,3.1,.14,0x23323a);B.neon.wall(i*3.2,FY+.2,-8.34,2.1,2.7,0,0x9fb8b0)}box(0,FY+4.6,-7.9,15,1.5,.3,0x1b4f9c);B.neon.box(0,FY+4.5,-7.7,15,.06,.1,0xffffff);
   B.glow.flat(0,FY+.06,-2,17,13,0xfff0d0)});
  {const a=touch?10:22,b=touch?6:12,hw=14,v0=-20,v1=41,yy=(u,v)=>{const t=clamp((v-v0)/(v1-v0),0,1);return 27.4+7.6*t**1.7+4.6*(1-(u/hw)**2)};lt(uc,0,0,()=>{for(let i=0;i<a;i++)for(let j=0;j<b;j++){const p=(f,g,o)=>{const u=lerp(-hw,hw,g/b),v=lerp(v0,v1,f/a);return[u,yy(u,v)+o,v]},q=[p(i,j,.5),p(i+1,j,.5),p(i+1,j+1,.5),p(i,j+1,.5)],gl=i%3==1&&j>1&&j<b-2;B[gl?'glassB':'paint'].poly(q,[0,1,-.1],col(gl?0xa9d0df:(i+j)%2?0xf0f2f2:0xe6e9ea),[[0,0],[.3,0],[.3,.3],[0,.3]]);B.flat.poly([p(i,j,0),p(i+1,j,0),p(i+1,j+1,0),p(i,j+1,0)],[0,-1,0],col(0xe4e7e6))}
    // 둥근 앞 테두리와 강관 트러스
    for(const v of touch?[v1]:[v1,v1-9,v1-18,v1-27]){const n=touch?10:18;for(let j=0;j<n;j++){const u=lerp(-hw,hw,j/n),w=lerp(-hw,hw,(j+1)/n);beam(u,yy(u,v)+(v==v1?.1:-.5),w,yy(w,v)+(v==v1?.1:-.5),v==v1?1.5:.24,v==v1?.7:.24,wh,v);if(v!=v1){beam(u,yy(u,v)-2,w,yy(w,v)-2,.24,.24,st,v);beam(u,yy(u,v)-(j%2?2:.5),w,yy(w,v)-(j%2?.5:2),.16,.16,st,v)}}}
    {const n=18;for(let j=0;j<n;j++){const u=lerp(-hw,hw,(j+.5)/n);B.neon.box(u,yy(u,v1)-.85,v1+.1,1.5,.12,.2,0xdff0ff)}}for(const s of[-1,1])for(let i=0;i<a;i++){const v=lerp(v0,v1,i/a),w=lerp(v0,v1,(i+1)/a);B.paint.poly([[s*hw,yy(hw,v)-.5,v],[s*hw,yy(hw,w)-.5,w],[s*hw,yy(hw,w)+.8,w],[s*hw,yy(hw,v)+.8,v]],[s,0,0],col(wh))}
    // 지붕을 받치는 갈래 기둥
    for(const s of[-1,1]){const x=s*12.6,z=35.5;cyl(.62,.85,15,x,0,z,wh,'flat',20);for(const[a1,b1]of[[-3,-5],[-3,4.5],[1,-5],[1,4.5]]){const g=(p,q,t)=>{const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=hypot(...d),c=new T.CylinderGeometry(t,t,l,10);c.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...d).divideScalar(l))));B.flat.geo(c,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,wh)};const u=x+s*a1;g([x,14.6,z],[u,yy(u,z+b1)-.2,z+b1],.3)}addCol(x,z,1.8,1.8,16)}})}
  // ── 공중에 뜬 타원 식당층 ──
  lt(25,40,0,()=>{const ax=14.5,az=8.6,n=touch?28:56,el=(y,h,k0,k1,c,m='flat')=>B[m].geo(new T.CylinderGeometry(k1,k0,h,n),0,y+h/2,0,c,ax,1,az);el(10.2,1.5,.82,.99,0xe9eceb);el(11.7,.7,1,1,0xffffff);el(12.4,2.8,.95,.95,0x3d6274,'paint');el(15.2,.7,1,1,0xffffff);el(15.9,2.8,.94,.93,0x3d6274,'paint');el(18.7,1,1,.95,0xffffff);el(19.7,.3,.93,.93,0xa98a63);for(let i=0;i<n;i++){const a=i/n*2*PI,c=cos(a),s=sin(a),r=-atan2(s*ax,c*az);box(c*ax*.97,12.4,s*az*.97,.14,6.4,.3,wh,r);if(i%3==0){B.lit.wall(c*ax*.965,12.6,s*az*.965,1.6,2.4,atan2(c*az,s*ax),0xffe2b0,lUV(i));B.lit.wall(c*ax*.955,16.1,s*az*.955,1.6,2.4,atan2(c*az,s*ax),0xffe2b0,lUV(i+1))}box(c*ax*.95,19.9,s*az*.95,.08,1,.08,0x8f979c)}
   for(const[y,c]of[[11.65,0x9fe0ff],[19.75,0xffdca8]])B.neon.geo(new T.TorusGeometry(1,.008,4,64).rotateX(PI/2),0,y,0,c,ax+.1,8,az+.1);for(let i=0;i<5;i++)B.flat.geo(SPH,-7+i*3.5,20.6,(i%2-.5)*5,0x4f8a42,1.1,1,1.1);for(const[x,z]of[[-9,-4],[9,-4],[-9,4],[9,4],[0,0]]){cyl(.55,.7,10.4,x,0,z,wh,'flat',18);addCol(x,z,1.4,1.4,10)}B.glow.flat(0,.16,0,30,18,0xffe6c0)});

  // ── 이름 ──
  {const s=(u,v,y,t,c,w)=>BIG.push([...(([x,z])=>[x,Y+y,z])(W(u,v)),RY,t,c,w]);s(uc,42.1,36.6,'용산역','#1b4f9c',12);s(uc,14.9,FY+17.4,'용산역','#ffffff',11);s(-29,31.6,21,'아이팍몰','#ffffff',15);s(15.5,29.5,20,'아이팍몰','#ff5a4a',9);s(25,49.2,13.2,'에어쉽 푸드','#ffffff',9);}
  for(const[u,v,n]of[[uc,15.2,'용산역 대합실'],[-27.5,32.6,'용산역 대합실'],[13,30.4,'용산역 대합실']]){const[x,z]=W(u,v);DOORS.push({k:'sta',n,x,z,h:RY})}

  // ── 선로 위로 걸친 연결 통로 ──
  lt(uc+2,-40,0,()=>{box(0,FY-.9,0,30,.9,41,0xb4b8b8);box(0,FY+6.6,0,31,.9,42,wh);for(const s of[-1,1]){glz(41,6.6,s*15,FY,0,s*PI/2,12);}glz(30,6.6,0,FY,-20.5,PI,9);for(const z of[7,-11])for(const x of[-11,0,11]){cyl(.5,.5,FY-1,x,0,z,0xb9bfc1,'flat',14);addCol(x,z,1,1,7)}const X=XF;setP(X.x,X.y+FY-.6,X.z,RY);colUp=1;addCol(0,0,30,41,8);colUp=0;XF=X});
  // ── 선로와 승강장 ──
  const SG=46;for(let u=U0;u<U1;u+=SG){const c=u+SG/2;lt(c,-43,0,()=>{B.flat.flat(0,.1,0,SG,37,0x6f675c);if(!touch)for(let i=0;i<220;i++)B.flat.box(SG*(hs2(i,c)-.5),.08,37*(hs2(c+3,i)-.5),.35,.12,.3,[0x837a6c,0x5e574d,0x968d7d][i%3],i);for(const v of TR){const z=v+43,m=touch?30:58;B.flat.flat(0,.13,z,SG,3.4,0x857b6b);for(let i=0;i<m;i++)box(-SG/2+(i+.5)*SG/m,.1,z,.26,.14,2.5,0x9a948a);for(const s of[-1,1]){box(0,.2,z+s*.72,SG,.16,.14,0x6a4a38);B.paint.box(0,.35,z+s*.72,SG,.04,.08,0xc9d1d6)}B.flat.box(0,6.1,z,SG,.05,.05,0x2a2c2e);B.flat.box(0,6.9,z,SG,.05,.05,0x2a2c2e)}
    if(abs(c)>20)for(const g of[-10,12]){for(const q of[-18.4,18.4]){box(g,0,q,.4,8,.4,0x8a9398);addCol(g,q,.5,.5,8)}box(g,7.6,0,.25,.25,37,0x8a9398);box(g,8.2,0,.2,.2,37,0x8a9398)}
    for(let i=0;i<19;i++)box(-SG/2+i*2.5,0,-18.8,.12,2,.12,0x55704f);for(const y of[.1,1,1.9])box(0,y,-18.8,SG,.07,.07,0x55704f);addCol(0,-18.8,SG,.4,2.4)})}
  for(const pv of PL_)for(let k=0;k<4;k++){const c=-60+k*40;lt(c,pv,0,()=>{box(0,-1,0,40,1.95,7,0xaaa59a);B.walk.flat(0,.97,0,40,6.6,0xc9c4ba,[[0,0],[13,0],[13,2],[0,2]]);for(const s of[-1,1]){B.tac.flat(0,.99,s*2.7,40,.5,0xffffff,[[0,0],[67,0],[67,.8],[0,.8]]);box(0,.9,s*3.4,40,.1,.25,0xe9e6dd)}const cov=abs(c)>18;for(let i=0;i<4;i++){const x=-15+i*10;if(cov){cyl(.2,.24,4.4,x,.95,0,0xdfe3e4,'flat',12);addCol(x,0,.5,.5,6)}box(x+4.5,1.4,0,2.6,.08,.5,0xa67c4e);for(const q of[-1,1])box(x+4.5+q,.95,0,.08,.45,.4,0x3a4046);addCol(x+4.5,0,2.6,.6,1.6)}
     if(cov){for(const s of[-1,1]){const q=s>0?[[-20,5.2,0],[20,5.2,0],[20,6.1,4.1],[-20,6.1,4.1]]:[[-20,6.1,-4.1],[20,6.1,-4.1],[20,5.2,0],[-20,5.2,0]];B.paint.poly(q,[0,1,-s*.2],col(0xa9b8bf));B.flat.poly(q.map(p=>[p[0],p[1]-.15,p[2]]),[0,-1,0],col(0xe3e6e6))}B.neon.box(0,4.9,0,38,.08,.2,0xf4f8ff)}
     box(2,3.4,0,.25,.9,3.4,0x1b4f9c);for(const f of[-1,1]){B.neon.box(2+f*.14,3.7,-.9,.03,.4,.5,0xffffff);B.neon.box(2+f*.14,3.72,.5,.03,.3,1.6,0xffc257)}for(const s of[-1,1])box(2,4.2,s*1.4,.06,1.1,.06,0x3a4046)})}
  for(const pv of PL_)for(const s of[-1,1])lt(s*80,pv,0,()=>{for(const y of[1.4,2.05])box(0,y,0,.08,.08,6.2,0xe0b52f);for(let i=0;i<=6;i++)box(0,.95,-3+i,.08,1.2,.08,0xc9d1d6);addCol(0,0,.5,7,2.4)});
  for(const s of[-1,1])lt(s*(U1+2),-43,s>0?-PI/2:PI/2,()=>{box(0,-3,-5,40,13,10,0xa39d91);box(0,9.6,-5,41,.8,11,0xb9b3a6);B.flat.flat(0,10.45,-5,39,9,0x5c7d3c);for(const v of TR)B.flat.wall(s>0?(v+43)*1:-(v+43),0,.05,5.2,7.4,0,0x0b0c0e);for(let i=-2;i<=2;i++)box(i*9,-1,.3,1,10.4,.9,0xb3ada0);for(let i=0;i<10;i++)B.flat.geo(SPH,-18+i*4,10.4,-3,[0x4a7238,0x5a8442,0x3f6a35][i%3],1.8,.9,1.4);addCol(0,-5,40,10,11)});
  for(const[a,b]of[[-90,-61],[49,90]])lt((a+b)/2,-21.5,0,()=>{const l=b-a;for(const y of[.15,1,1.9])box(0,y,0,l,.07,.07,0x55704f);for(let i=0;i<=l/2.5;i++)box(-l/2+i*2.5,0,0,.12,2,.12,0x55704f);addCol(0,0,l,.4,2.4)});
  for(const pv of PL_){const[x,z]=W(uc+15,pv);DOORS.push({k:'plat',n:'승강장',x,z,h:RY})}
  for(const[i,u]of[[1,-20],[3,18]])lt(u,TR[i],PI/2,()=>ktx(B.paint,B.flat,B.neon,touch?3:5,i%2));

  // ── 광장 ──
  for(let u=-62;u<62;u+=4){const c=u+2;let a=null;const put=b=>{if(a==null)return;at0(c,(a+b)/2,0,()=>{const l=b-a;B.walk.flat(0,.1,0,4,l,((u+62)/4|0)%4==0?0xa29a8c:0xc6bfb1,[[0,0],[1.3,0],[1.3,l/3],[0,l/3]])});a=null};for(let v=12;v<=56;v++){const[x,z]=W(c,v),o=!GK[gi(x,z)]&&!(c<-15&&c>-40&&v<31)&&!(c>7&&c<30&&v<29)&&!(abs(c-uc)<9&&v<45);if(o&&a==null)a=v;if(!o)put(v)}put(56)}
  for(const[u,v]of[[-24,45],[-38,45],[-16,50],[8,50],[46,40],[46,50]]){at0(u,v,0,()=>{box(0,-.4,0,3.4,.9,3.4,0xa8a192);B.flat.flat(0,.52,0,3,3,0x5c7d3c);addCol(0,0,3.4,3.4,.6);bench(0,2.4);bench(0,-2.4,PI)});tree(...W(u,v),1.2,abs(u)%4?0:2)}
  for(const[u,v]of[[-30,38],[-14,40],[6,46],[40,46],[-48,40]])at0(u,v,0,()=>{cyl(.09,.13,7,0,0,0,0x3a4046,'flat',10);for(const s of[-1,1]){box(s*.9,6.9,0,1.8,.1,.24,0x3a4046);B.neon.box(s*1.4,6.82,0,.8,.06,.22,0xfff0cf)}B.glow.flat(0,.16,0,11,11,0xffd9a0);addCol(0,0,.3,.3,6)});
  at0(-46,51,0,()=>{box(0,2.7,0,9,.18,2.4,0xe9ecec);for(const s of[-1,1])for(const q of[-1,1])cyl(.07,.07,2.7,s*4,0,q*.9,0x8f979c,'flat',8);B.neon.box(0,2.95,1.1,4,.5,.15,0xffc257);B.glass.box(0,.2,-1,8.4,2.2,.06,0xbfe0ea)});
  at0(-33,51,0,()=>{box(0,0,0,3.2,2.5,2,0x8a3b2c);box(0,2.5,.4,3.6,.18,3,0xe9ecec);B.neon.wall(0,1.05,1.02,2.6,1.1,0,0xffe2b0);box(0,.95,1.2,2.8,.08,.5,0xb98f66);addCol(0,0,3.2,2.2,2.6)});STAL.push([...W(-33,53),'델리만쥬 (₩4,000, 체력 40)',4000,40]);
  {const[x,z]=W(uc,49);CROWD.push({x,z,s:S,c:K,a:34,b:5,n:22})}{const[x,z]=W(uc,24);CROWD.push({x,z,s:S,c:K,a:7,b:4,n:6})}
  {const[x,z]=W(-12,52.5);later(x,z,RY,Y,()=>{box(0,-.5,0,7.4,1,1.5,0x9d9586);box(0,.5,0,6.6,1.6,.7,0x5b574f);addCol(0,0,7.4,1.5,2.3);nameP('용산역 광장',.85,.4,'#1b2f6b')})}
  LMK.push(['용산역',...W(uc,48)]);

  // ── 둘레의 높은 집들 ── 오른쪽 쌍둥이 아파트, 왼쪽 업무동, 선로 뒤 세 쌍둥이 호텔
  const blk=(u,v,w,d,fn)=>{const[x,z]=W(u,v);if(!free(x,z,w,d,RY)){let g=0;for(let a=-w/2;a<w/2;a+=1.5)for(let b=-d/2;b<d/2;b+=1.5)if(GK[gi(...W(u+a,v+b))])g=1;if(g)return}claim(x,z,w,d,RY);setP(x,Y,z,RY);fn();XF=null;mapB.push([x,z,w,d,RY])};
  const slim=(h,c,x,z,w,d)=>{B.glassB.box(x,0,z,w,h,d,c,0,12);for(let y=3.3;y<h;y+=3.3)box(x,y,z,w+.5,.45,d+.5,wh);for(const s of[-1,1])for(const q of[-1,1])box(x+s*w/2,0,z+q*d/2,1.1,h+2,1.1,wh);box(x,h,z,w+.8,2,d+.8,wh);addCol(x,z,w+.6,d+.6,h)};
  blk(72,8,26,20,()=>{slim(112,0x8fb0c2,-6.4,0,11,15);slim(104,0x8fb0c2,7,0,11,15);box(.3,92,0,4,2.2,6,wh);box(0,0,0,26,5,18,0xc9c2b4);const X=XF;BIG.push([X.x+9.4*X.s,X.y+6.4,X.z+9.4*X.c,RY,'용산 더센트럴','#ffffff',12])});
  blk(-76,10,22,20,()=>{slim(116,0x7fa3b8,-5,-1,9.4,14);slim(98,0x93b3c0,5.6,1,9.4,14);box(0,0,0,22,5,18,0xb9b2a6)});
  blk(-18,-84,58,26,()=>{const g=0x9a7a4c,g2=0xc9a468,tw=(x,z,w,d,h,c)=>{B.glassB.box(x,0,z,w,h,d,c,0,10);for(let i=0;i<=5;i++)for(const q of[-1,1])box(x-w/2+i*w/5,0,z+q*(d/2+.1),.3,h,.4,g2);side([[x-w/2-.3,h],[x+w/2+.3,h],[x+w/2+.3,h+6],[x-w/2-.3,h+2]],d+.6,g,0,0,z);addCol(x,z,w,d,h)};tw(-20,0,14,14,92,0x8f7f66);tw(0,2,13,13,108,0x9a8a70);tw(20,0,14,14,82,0x8f7f66);
   // 꼭대기를 잇는 하늘다리
   box(0,76,0,50,1.2,8,g2);B.glassB.box(0,77.2,0,49,6,7.4,0xb8a888,0,8);box(0,83.2,0,50,1,8,g2);B.neon.box(0,76.6,4.1,49,.3,.1,0xffd28a);B.neon.box(0,76.6,-4.1,49,.3,.1,0xffd28a);box(0,0,0,56,9,24,0xb7a482);for(let i=0;i<14;i++)box(-27+i*4.2,0,12.1,.5,9,.4,g2);addCol(0,0,56,24,9);const X=XF;BIG.push([X.x+4.4*X.s,X.y+80.2,X.z+4.4*X.c,RY,'드래곤 시티','#ffe2a0',17])});
 }
