/* ═════ 남산서울타워 ═════  (07-buildings.js의 블록이 이어진다)
   실제 비례(탑신 136m + 철탑 101m)를 그대로 키웠다. 정상 광장의 앞(+z)은 남산공원길이 끝나는 쪽이다 */
{const RY=atan2(ND.nto.x-TWX,ND.nto.z-TWZ),Y=hgt(TWX,TWZ),Q=touch?1:2,at0=(x,z,ry,fn,y)=>{const S=sin(RY),K=cos(RY),a=TWX+x*K+z*S,b=TWZ-x*S+z*K;later(a,b,RY+ry,y??hgt(a,b),fn)};
 const W=0xe2dfd7,W2=0xf3f1eb,G1=0xbdbab2,ST=0x8f8a80,GL=0x35586b,N=touch?28:56;
 setP(TWX,Y,TWZ,RY);
 const R=(y,h,a,b,c,m='flat',n=N)=>B[m].geo(new T.CylinderGeometry(b,a,h,n),0,y+h/2,0,c),ring=(y,r,t,c,m='neon')=>B[m].geo(new T.TorusGeometry(1,t/r,4,N).rotateX(PI/2),0,y,0,c,r,r,r),pole=(n,f)=>{for(let i=0;i<n;i++){const a=i/n*2*PI;f(cos(a),sin(a),-a,i)}};
 // 받침: 둥근 2층 타워플라자와 옥상 전망 마당
 R(-3,3.4,18.6,18.6,ST);R(.4,5.2,15.6,15.6,0x2f4a58,'paint');pole(28,(c,s,a,i)=>{B.flat.box(c*15.8,.4,s*15.8,.5,5.2,.7,W,a);if(i%2)B.lit.wall(c*15.75,1,s*15.75,2.9,3.9,a+PI/2,0xffffff,lUV(i%3))});R(5.6,1,17.2,17.6,W2);R(6.6,.1,17.4,17.4,0xa98a63);ring(5.5,17.2,.1,0xffdda6);
 pole(44,(c,s,a)=>B.flat.box(c*17.1,6.6,s*17.1,.1,1.3,.1,0x55595d,a));ring(7.9,17.1,.07,0x55595d,'flat');ring(7.2,17.1,.04,0x55595d,'flat');
 {const LC=[0xd0453a,0xe8b03a,0x3f8fc0,0xd0688a,0x4fa35a,0xf2f0ea];pole(touch?40:150,(c,s,a,i)=>B.flat.box(c*17.2,6.9+(i*7%5)*.17,s*17.2,.16,.3,.36,LC[i*5%6],a))}
 R(6.7,4.6,9.4,9.4,0x2f4a58,'paint');pole(20,(c,s,a)=>B.flat.box(c*9.5,6.7,s*9.5,.36,4.6,.5,W,a));R(11.3,.9,10.6,10.2,W2);ring(11.2,10.5,.08,0xffdda6);R(12.2,2.4,8.2,5.4,G1);
 // 입구
 B.flat.box(0,0,18.2,11,.5,6.5,ST);B.glassB.box(0,.5,15.9,9.4,4.4,.5,0xb5d2de,0,5);for(const q of[-3.2,-1.1,1.1,3.2])B.flat.box(q,.5,16.3,.14,4.4,.2,0xdfe3e4);B.flat.box(0,4.9,18.4,12,.5,6.6,W2);for(const q of[-1,1]){B.flat.box(q*5.2,0,21,.6,5,.6,W);addCol(q*5.2,21,.6,.6,5)}B.neon.box(0,4.75,21.4,10,.1,.1,0xffe2b0);{const[x,z]=xw(0,21.85);BIG.push([x,Y+6.5,z,RY,'N서울타워','#ffffff',11])}
 // 탑신: 위로 갈수록 살짝 가늘어지는 흰 콘크리트 원통. 세로 골과 가로 이음매, 계단실 창
 const sr0=y=>lerp(5.2,4.15,clamp((y-12)/78,0,1));R(12,78,5.2,4.15,W);pole(12,(c,s,a)=>{for(let k=0;k<6;k++){const y=13+k*12.6,r=sr0(y+6)+.06;B.flat.box(c*r,y,s*r,.22,12.6,.5,G1,a)}});for(let y=18;y<90;y+=6)ring(y,sr0(y)+.02,.06,0xb4b1a9,'flat');for(const a of[.26,1.83,3.4,4.97])for(let y=16;y<86;y+=6)B.flat.box(cos(a)*sr0(y),y,sin(a)*sr0(y),.3,2.6,.55,0x39454d,-a);
 // 전망대: 깔때기꼴 밑면, 세 겹 유리층, 흰 띠
 // 전망층(가운데 유리층): 밖에서도 속이 비치고, 승강기로 올라와 걸어 다닐 수 있다
 const nDeck=()=>{const F=102.34,H=3.46,a2=i=>i*PI/12,C=(h,r0,r1,y,c,m='flat')=>B[m].geo(new T.CylinderGeometry(r1,r0,h,N,1,true),0,y+h/2,0,c);NTW={x:TWX,z:TWZ,s:sin(RY),c:cos(RY),y:Y+F+.02,lab:[]};const LB=NTW.lab;
  // 바깥 유리와 창살
  C(.5,13.2,13.15,102.3,W2);C(.35,12.95,12.9,105.45,W2);B.glass.geo(new T.CylinderGeometry(12.9,13.15,2.7,N,1,true),0,104.1,0,0xb9d8e4);pole(48,(c,s,r)=>B.flat.box(c*13,102.3,s*13,.16,3.5,.12,0xdfe3e4,r));
  // 마루: 부챗살 나무판, 창가를 도는 짙은 돌띠
  const arc=(r0,r1,y,c0,c1,n,up)=>{for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,p=(r,t)=>[cos(t)*r,y,sin(t)*r],q=[p(r0,a),p(r1,a),p(r1,b),p(r0,b)];B.flat.poly(up?q:[q[3],q[2],q[1],q[0]],[0,up?1:-1,0],col(i&1?c0:c1))}};
  arc(4.5,7.2,F,0xa77f54,0x9c754b,48,1);arc(7.2,10.6,F,0x9c754b,0xb08a5e,72,1);arc(10.6,12.95,F,0x4b5057,0x555a61,48,1);B.neon.geo(new T.TorusGeometry(10.6,.035,4,N).rotateX(PI/2),0,F+.015,0,0xffd79a);
  // 천장: 흰 판과 겹겹의 둥근 조명
  arc(4.5,12.95,F+H-.02,0xe6e3dc,0xdedad2,48,0);for(const[r,c]of[[6.2,0xffe9c8],[8.8,0xfff3dc],[11.4,0x8fdcff]])B.neon.geo(new T.TorusGeometry(r,.07,4,N).rotateX(PI/2),0,F+H-.08,0,c);
  // 창턱과 손잡이
  const J=(r0,h,r1,y,c)=>B.flat.geo(new T.CylinderGeometry(r1,r0,h,N,1,true).scale(-1,1,1),0,y+h/2,0,c);
  pole(48,(c,s,r)=>{B.flat.box(c*12.75,F,s*12.75,.35,.62,1.72,0xe9e6df,r);B.flat.box(c*12.66,F+.62,s*12.66,.55,.07,1.74,0xa77f54,r)});for(const[r,y]of[[12.15,1.02]]){B.flat.geo(new T.TorusGeometry(r,.035,6,N).rotateX(PI/2),0,F+y,0,0xc9ced1);pole(24,(c,s)=>B.flat.box(c*r,F,s*r,.05,y,.05,0xc9ced1))}
  // 가운데 승강기 심: 네 방향에 문, 사이에 서울 사진 벽
  B.flat.geo(new T.CylinderGeometry(4.6,4.6,H,N,1,true),0,F+H/2,0,0xf0ede6);for(const y of[.06,H-.2])B.flat.geo(new T.CylinderGeometry(4.66,4.66,.14,N,1,true),0,F+y+.07,0,0x8a6a45);
  for(let k=0;k<4;k++){const a=k*PI/2,bx=(u,y,o,w,h,d,c,m='flat')=>B[m].box(sin(a)*(4.5+o)+cos(a)*u,F+y,cos(a)*(4.5+o)-sin(a)*u,w,h,d,c,a);bx(0,0,.05,2.7,2.75,.3,0x77797c);for(const q of[-.56,.56])bx(q,.05,.2,1.08,2.45,.08,0xc3c8cb);bx(0,.05,.25,.03,2.45,.02,0x2b2f33);bx(0,2.52,.22,.8,.17,.03,0xffb02e,'neon');bx(1.62,1.05,.1,.16,.34,.1,0x2b2f33)}
  const pn=new T.Vector3();pole(8,(c,s,r,i)=>{if(i%2==0)return;const ry=atan2(c,s);if(HQ||i<4){const[x,z]=xw(c*4.72,s*4.72);LB.push(()=>label(2.9,1.7,x,Y+F+1.9,z,RY+ry,(g,w,h)=>{const G=g.createLinearGradient(0,0,0,h);[['#17204a','#d66a4a'],['#5a8fc8','#f2e3c0'],['#0c1230','#3a3f78'],['#a7c4de','#f7efe0']][i>>1].forEach((q,k)=>G.addColorStop(k,q));g.fillStyle=G;g.fillRect(0,0,w,h);for(let l=0;l<3;l++){g.fillStyle=['#0006','#0008','#000b'][l];for(let x=0;x<w;x+=w/34){const q=h*(.12+l*.05+hs2(x+i*9,l)*.24);g.fillRect(x,h-q,w/34-1,q)}}g.fillStyle='#fff';g.beginPath();g.moveTo(w*.5,h*.16);g.lineTo(w*.512,h*.42);g.lineTo(w*.535,h*.48);g.lineTo(w*.512,h*.54);g.lineTo(w*.516,h*.8);g.lineTo(w*.484,h*.8);g.lineTo(w*.488,h*.54);g.lineTo(w*.465,h*.48);g.lineTo(w*.488,h*.42);g.fill()},1))}});
  // 창마다 그 방향에 있는 도시와 거리 (실제 위도와 경도로 셈한다)
  const D0=PI/180,la=37.5512*D0,lo=126.9882*D0;for(const[n,a,o]of[['도쿄',35.68,139.69],['베이징',39.90,116.40],['뉴욕',40.71,-74.01],['파리',48.86,2.35],['시드니',-33.87,151.21],['방콕',13.76,100.50],['부산',35.18,129.08],['제주',33.50,126.53],['로스앤젤레스',34.05,-118.24],['모스크바',55.76,37.62],['뉴델리',28.61,77.21],['호놀룰루',21.31,-157.86],['백두산',42.0,128.06],['타이베이',25.03,121.57]].slice(0,touch?8:14)){const b=a*D0,d=o*D0-lo,c=Math.acos(sin(la)*sin(b)+cos(la)*cos(b)*cos(d)),h=atan2(sin(d)*cos(b),cos(la)*sin(b)-sin(la)*cos(b)*cos(d)),x=sin(h),z=-cos(h),km=Math.round(c*6371).toLocaleString();LB.push(()=>label(1.7,.5,TWX+x*12.5,Y+F+1.42,TWZ+z*12.5,atan2(-x,-z),fillT('#14202c','#ffffff',`${n} ${km}km`),1))}
  // 망원경, 의자, 기념품 가게
  pole(12,(c,s,r,i)=>{if(i%3){const x=c*11.55,z=s*11.55;B.flat.box(x,F,z,.3,.08,.3,0x3a4046,r);B.flat.box(x,F,z,.09,1.12,.09,0x3a4046,r);B.paint.box(x,F+1.12,z,.62,.28,.34,0x1f5f8a,r);B.paint.box(c*11.2,F+1.17,s*11.2,.12,.14,.3,0xd9dcdd,r)}else{const q=r+.26,x=cos(q)*9.3,z=-sin(q)*9.3;B.flat.box(x,F,z,.5,.42,2.2,0x55595d,q);B.flat.box(x,F+.42,z,.62,.08,2.4,0xc08a55,q)}});
  {const r=2.36,c=cos(r),s=-sin(r);B.flat.box(c*7.3,F,s*7.3,.8,1,3.6,0xf0ede6,r);B.flat.box(c*7.3,F+1,s*7.3,.95,.06,3.8,0x8a6a45,r);for(let i=0;i<(touch?8:22);i++){const u=-1.6+(i%11)*.32,v=i<11?-.2:.2;B.flat.box(c*(7.3+v)+sin(r)*u,F+1.06,s*(7.3+v)+cos(r)*u,.14,.16+hs2(i,4)*.22,.16,[0xd0453a,0xe8b03a,0x3f8fc0,0xd0688a,0x4fa35a][i%5],r)}}
  // 창을 따라 도는 벽
  {const X=XF;colUp=1;for(let i=0;i<16;i++){const a=i/16*2*PI,c=cos(a),s=sin(a);setP(...(q=>[q[0],Y+F,q[1]])(xw(c*12.75,s*12.75)),RY-a);addCol(0,0,.9,5.2,3.3);XF=X}for(let i=0;i<16;i++){const a=i/16*2*PI;setP(...(q=>[q[0],Y+F+4.7,q[1]])(xw(cos(a)*8.8,sin(a)*8.8)),RY-a);addCol(0,0,8.6,5.2,9);XF=X}{const r=2.36;setP(...(q=>[q[0],Y+F,q[1]])(xw(cos(r)*7.3,-sin(r)*7.3)),RY+r);addCol(0,0,1,3.8,1.1);XF=X}colUp=0}};
 const glz=(y,h,a,b,n)=>{R(y,h,a,b,GL,'paint');const k=touch?n/2:n;pole(k,(c,s,r)=>{const m=(a+b)/2+.06;B.flat.box(c*m,y,s*m,.16,h,.16,0xdfe3e4,r)});pole(k/2,(c,s,r,i)=>{if(i*7%5<3)B.lit.wall(c*(max(a,b)+.05),y+.3,s*(max(a,b)+.05),1.5,h-.6,r+PI/2,0xffe9c4,lUV(i%3))});ring(y+h*.5,(a+b)/2+.05,.05,0xdfe3e4,'flat')};
 R(87,2.2,4.3,5,G1);R(89.2,6.4,5,11.2,0xcfccc4);pole(24,(c,s,a)=>{const t=new T.BoxGeometry(.28,9,.34);t.rotateX(.77);t.rotateY(a+PI/2);B.flat.geo(t,c*8.3,92.3,s*8.3,0xaaa79f)});
 R(95.6,1.9,11.2,13,W2);glz(97.5,3.5,13,13.2,48);R(101,1.3,13.9,13.9,W2);ring(100.95,13.8,.1,0x7fe8ff);nDeck();R(105.8,1.3,13.5,13.3,W2);ring(105.75,13.4,.1,0x7fe8ff);glz(107.1,3.2,12.2,11.8,44);R(110.3,1.5,12.5,11.4,W2);ring(110.25,12.4,.1,0xffc46a);
 // 송신실: 점점 좁아지는 원통과 접시 안테나가 달린 둥근 발판
 const plat=(y,r)=>{R(y,.5,r,r,W2);pole(Q*14,(c,s,a)=>B.flat.box(c*(r-.15),y+.5,s*(r-.15),.08,1.1,.08,0x6b7075,a));ring(y+1.6,r-.15,.05,0x6b7075,'flat')};
 R(111.8,3.6,8.8,8.6,W);pole(18,(c,s,a)=>B.flat.box(c*8.75,112.7,s*8.75,.2,1.5,1.5,0x39454d,a));plat(115.4,10.2);R(115.9,4.4,6.6,6.4,W);plat(120.3,8);R(120.8,4,4.8,4.6,G1);plat(124.8,6.2);R(125.3,3.6,3.7,3.3,W);R(128.9,.5,4.4,4.4,W2);
 for(const[y,r,n]of[[116.4,8.9,9],[121.2,6.9,7]])pole(n,(c,s,a,i)=>{const g=new T.CylinderGeometry(i%2?1.15:.8,i%2?1.15:.8,.7,14);g.rotateZ(PI/2);g.rotateY(a);B.flat.geo(g,c*r,y+1.5,s*r,i%3?W2:0xd8dadb);B.flat.box(c*(r-.6),y-.2,s*(r-.6),.16,2.4,.16,0x6b7075,a)});
 // 철탑: 붉은색과 흰색을 번갈아 칠한 네모 트러스가 세 번 좁아진다
 {let y=129.4;const seg=(n,h,r0,r1)=>{for(let i=0;i<n;i++){const a=lerp(r0,r1,i/n),b=lerp(r0,r1,(i+1)/n),c=floor((y-129.4)/9.2)%2?0xf3efe6:0xd8402c,bar=(p,q,t)=>{const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=hypot(...d),g=new T.BoxGeometry(t,l,t);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...d).divideScalar(l))));B.flat.geo(g,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,c)};
   const P=(r,k,Y)=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(v=>[v[0]*r,Y,v[1]*r])[k%4];for(let k=0;k<4;k++){bar(P(a,k,y),P(b,k,y+h),.42*r0/3+.12);bar(P(b,k,y+h),P(b,k+1,y+h),.2);if(!touch||k%2)bar(P(a,k,y),P(b,k+1,y+h),.17);if(!touch)bar(P(a,k+1,y),P(b,k,y+h),.17)}y+=h}};
  seg(9,4,3,2.3);R(y,.5,3.4,3.4,W2,'flat',16);for(let k=0;k<4;k++)for(let i=0;i<5;i++){const a=k*PI/2;B.flat.box(cos(a)*3.1,y-30+i*5.6,sin(a)*3.1,.35,4.4,1.5,0xe9ebec,-a)}y+=.5;
  seg(8,3.4,1.7,1.25);R(y,.4,2.1,2.1,W2,'flat',14);for(let k=0;k<4;k++)for(let i=0;i<4;i++){const a=k*PI/2;B.flat.box(cos(a)*1.9,y-24+i*5.4,sin(a)*1.9,.25,3.8,.9,0xe9ebec,-a)}y+=.4;
  seg(7,2.8,.75,.5);R(y,9,.24,.1,0xd8402c,'flat',8);NSG.top=y+9;for(const[h,r]of[[129.6,4.5],[y-47.4,3.5],[y-19.8,2.2],[y+9,0]])for(const q of r?[-1,1]:[0])B.blink.box(q*r,h,0,.8,.8,.8,0xff3a2a)}
 addCol(0,0,26,31,7);addCol(0,0,31,26,7);addCol(0,0,9,9,128);B.glow.flat(0,.35,0,62,62,0xffdca8);XF=null;
 // 밤 조명: 탑신과 전망대를 물들이는 빛
 {const g=NSG.g=new T.Group(),m=NSG.m=new T.MeshBasicMaterial({color:0x3f9dff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false});for(const[y,h,a,b]of[[12,77,5.6,4.5],[89.2,6.4,5.5,11.7],[95.6,16.2,13.95,13.95],[111.8,17,9.2,4.6]]){const q=new T.Mesh(new T.CylinderGeometry(b,a,h,32,1,true),m);q.position.y=y+h/2;g.add(q)}g.position.set(TWX,Y,TWZ);g.visible=false;scene.add(g)}

 // 정상 광장 바닥: 둥근 돌 포장
 {const n=touch?60:132,P=(r,a)=>{const x=TWX+cos(a)*r,z=TWZ+sin(a)*r;return[x,hgt(x,z)+.13,z]},RR=[17,19.8,22.6,25.4,28.2,31,33.8,36.6,39.4,42.2,45];chunk(TWX,TWZ);for(let k=0;k<10;k++)for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,m=P((RR[k]+RR[k+1])/2,(a+b)/2);if(GK[gi(m[0],m[2])]==2)continue;B.walk.poly([P(RR[k],a),P(RR[k+1],a),P(RR[k+1],b),P(RR[k],b)],[0,1,0],col(k%3==2?0x9f9585:(i>>2)%2?0xb7ad9c:0xc3b9a8),[[0,0],[1.5,0],[1.5,1],[0,1]])}}
 // 버스가 도는 마당
 {const[x,z]=[ND.nto.x,ND.nto.z];later(x,z,RY,hgt(x,z),()=>{for(let i=0;i<20;i++){const a=i/20*2*PI,b=(i+1)/20*2*PI,X=XF,p=(r,t)=>{const u=cos(t)*r,v=sin(t)*r,[m,n]=xw(u,v);return[u,hgt(m,n)-X.y+.5,v]};B.road.poly([[0,.5,0],p(10.5,a),p(10.5,b)],[0,1,0],new T.Color(.5,0,.5),[[.5,.5],[.5+cos(a)*.7,.5+sin(a)*.7],[.5+cos(b)*.7,.5+sin(b)*.7]]);B.flat.poly([p(10.5,a),p(10.5,b),p(10.9,b),p(10.9,a)],[0,1,0],col(0xd9d5cc))}})}
 // 버스 정류장: 정상과 산 아래
 for(const z of NSZ){const o=z.e.hw+3.5,[x,y,p]=off(z.e,z.s,o*z.d),h=atan2(p.tz*z.d,-p.tx*z.d);STP.push({n:z.n,x:off(z.e,z.s,(z.e.hw+1.6)*z.d)[0],z:off(z.e,z.s,(z.e.hw+1.6)*z.d)[1]});later(x,y,h,roadY(z.e,z.s)+.2,()=>{box(0,2.6,.2,8.4,.16,2.5,0x2c3338);box(0,2.76,.2,8.2,.05,2.3,0xb8402e);for(const a of[-4,0,4]){box(a,-.6,-.8,.14,3.2,.14,0x4b5156);addCol(a,-.8,.2,.2,2.6)}for(const a of[-2,2])B.glass.box(a,.4,-.8,3.7,2,.06,0xb9d4de);box(-1.6,.44,-.3,3.4,.09,.45,0xa67c4e);for(const a of[-3,-.2])box(a,0,-.3,.08,.44,.38,0x4b5156);B.neon.box(3.6,.4,-.3,.1,1.9,.9,0xd8ecf6);box(2.2,1.95,0,1.5,.6,.1,0x15171a);B.neon.box(2.2,2,.06,1.35,.48,.02,0xffb43a);B.neon.box(0,2.54,1,7.8,.05,.1,0xeaf6ff);B.glow.flat(0,.1,.6,11,6,0xcfe8ff);cyl(.05,.05,3.1,5.1,0,.9,0x8f979c,'flat',8);B.neon.box(5.1,2.5,.9,.9,.9,.08,0xf2c230);const X=XF;for(const s of[1,-1])plates.push([X.x+(s>0?1.5:-1.1)*X.s,X.y+3.05,X.z+(s>0?1.5:-1.1)*X.c,atan2(X.s,X.c)+(s>0?0:PI),z.n,'#2f5fb8*'])})}
 // 팔각정
 at0(-31,10,.5,()=>{const oct=(r1,r2,h,y,c)=>B.flat.geo(new T.CylinderGeometry(r1,r2,h,8).rotateY(PI/8),0,y+h/2,0,c);oct(8.6,9,.5,0,0xc9c1b1);oct(7.8,8.2,.5,.5,0xb7ae9d);for(let i=0;i<8;i++){const a=i/8*2*PI+PI/8,c=cos(a),s=sin(a),b=a+PI/8,l=6.4*2*sin(PI/8),m=6.4*cos(PI/8);B.flat.geo(CYL,c*6.4,3.6,s*6.4,0x9a3a28,.36,5.2,.36);B.flat.geo(CYL,c*3.3,3.6,s*3.3,0x9a3a28,.3,5.2,.3);B.flat.box(cos(b)*m,5.5,sin(b)*m,.3,.7,l,0x3f7463,-b);B.flat.box(cos(b)*m,6.1,sin(b)*m,.5,.35,l+.5,0xb5483a,-b);dt(cos(b)*m,5.1,sin(b)*m,.2,.34,l*.8,0xd9b35c,-b);if(i!=2)for(const y of[1.5,2])B.flat.box(cos(b)*m,y,sin(b)*m,.12,.12,l,0x8a3324,-b);addCol(c*6.4,s*6.4,.7,.7,5)}
  oct(9.1,9.6,.35,6.4,0x6a5b48);oct(6.6,9.6,1,6.75,0x50575d);oct(3.9,6.6,1.5,7.75,0x596067);oct(1.3,3.9,1.9,9.25,0x50575d);oct(.4,1.3,1,11.15,0x3f464c);B.flat.geo(SPH,0,12.5,0,0xb5b0a4,.55,.75,.55);for(let i=0;i<8;i++){const a=i/8*2*PI+PI/8;for(const[r,y,t]of[[8.1,7.45,.34],[5.2,8.7,.34],[2.6,10.4,.3]])B.flat.box(cos(a)*r,y-.2,sin(a)*r,r>6?3:2.6,.45,t,0x8a9096,-a)}B.glow.flat(0,1.05,0,17,17,0xffd9a0);nameP('팔각정',5.9,6.5,'#2f3a34')},Y);
 // 봉수대: 다섯 굴뚝
 at0(22,-28,-.67,()=>{B.brick.box(0,0,-1,25,1.9,7,0xb5aa96,0,4);B.flat.box(0,1.9,-1,25.6,.4,7.6,0x9d9380);for(let i=0;i<5;i++){const x=-9.6+i*4.8;cyl(1.25,1.7,3.6,x,2.3,-1,i%2?0xaca18d:0xb8ad98);for(let k=1;k<4;k++)B.flat.geo(new T.TorusGeometry(1.72-k*.11,.05,4,16).rotateX(PI/2),x,2.3+k*.9,-1,0x857b69);cyl(.9,1.3,.4,x,5.9,-1,0x8f8573);cyl(.55,.55,.06,x,6.3,-1,0x1d1a17);box(x,2.3,.72,.7,.9,.3,0x1d1a17)}addCol(0,-1,25.6,7.6,6);nameP('목멱산 봉수대',1.35,2.75,'#3a362e')},Y);
 // 사랑의 자물쇠: 자물쇠로 뒤덮인 나무들과 난간
 {const C=[0xd0453a,0xe8b03a,0x3f8fc0,0xd0688a,0x4fa35a,0xf2f0ea,0x8a5fb0];for(let i=0;i<5;i++)at0(-27+i*7.6,-25+abs(i-2)*1.6,0,()=>{B.flat.geo(new T.ConeGeometry(1.7,4.6,12),0,3,0,0x3f5a46);cyl(.3,.4,.8,0,0,0,0x55595d);for(let k=0;k<(touch?18:90);k++){const t=hs2(k,i+7),a=k*2.4,r=1.72*(1-t)+.06;B.flat.box(cos(a)*r,.8+t*4.4,sin(a)*r,.26,.3,.16,C[(k*3+i)%7],-a+PI/2)}addCol(0,0,2.6,2.6,5)},Y);
  for(let i=-9;i<=9;i++){const a=-PI/2+i*.105,r=43;at0(cos(a)*r,sin(a)*r,-a-PI/2,()=>{box(0,.1,0,4.6,.16,.14,0x5b6065);box(0,1.5,0,4.6,.1,.14,0x5b6065);for(const q of[-2.2,0,2.2])box(q,0,0,.12,1.6,.12,0x5b6065);for(let k=0;k<(touch?8:34);k++)B.flat.box(-2.1+hs2(k,i+40)*4.2,.35+hs2(i+40,k)*1.05,.08+k%2*-.16,.2,.26,.1,C[(k+i+9)%7]);addCol(0,0,4.6,.4,2)})}}
 // 가로등, 의자, 나무
 for(let i=0;i<12;i++){const a=i/12*2*PI+.13,c=cos(a)*24,s=sin(a)*24;if(s>17||abs(s+4)<14&&c>18||c<-20&&s>-2)continue;at0(c,s,0,()=>{box(0,0,0,.16,4.4,.16,0x3a3f44);B.neon.geo(SPH,0,4.7,0,0xffe6b8,.34,.34,.34);B.glow.flat(0,.3,0,9,9,0xffdca8);addCol(0,0,.3,.3,5)})}
 for(const[x,z,r]of[[13,24,.3],[-13,24,-.3],[23,16,.9],[-18,-19,2.6],[18,-19,-2.6]])at0(x,z,r,()=>{for(const q of[-1,1])box(q,0,0,.16,.5,.7,0x4a4f53);box(0,.5,0,2.8,.12,.8,0xa67c4e);addCol(0,0,2.8,.8,.6)});
 {const S=sin(RY),K=cos(RY);for(let i=0;i<30;i++){const a=i/30*2*PI,r=46.5,x=cos(a)*r,z=sin(a)*r;if(z>14||z<-30&&abs(x)<24)continue;const p=TWX+x*K+z*S,q=TWZ-x*S+z*K;if(!GK[gi(p,q)]&&hypot(p-ND.nto.x,q-ND.nto.z)>14)tree(p,q,.95,i%3?2:1)}
  const[a,b]=[TWX+15*K+27*S,TWZ-15*S+27*K];later(a,b,RY,hgt(a,b),()=>signStone('남산서울타워',a,b,RY))}

 // 케이블카: 북서쪽 회현동 승강장에서 정상까지
 const U=[-.546,-.838],P0=[TWX+U[0]*41,TWZ+U[1]*41];let P1=null,dst=168;for(;dst>96;dst-=4){const x=TWX+U[0]*dst,z=TWZ+U[1]*dst;if(free(x,z,12,11,atan2(-U[0],-U[1]))){P1=[x,z];break}}
 if(P1){const h=atan2(U[0],U[1]),y0=hgt(...P0)+6.2,g1=hgt(...P1),y1=g1+5.4,L=hypot(P0[0]-P1[0],P0[1]-P1[1]);claim(P1[0],P1[1],12,11,h);
  const stn=(x,z,ry,y,n)=>later(x,z,ry,y,()=>{for(const q of[-1,1]){B.conc.box(q*5,-4,-1,1,12.5,9,0xe3dfd4,0,8);addCol(q*5,-1,1,9,8.5)}box(0,-4,-1,10,4.9,9,0xa39a8b);box(0,8.5,-1,13,.7,11,0xb8402e);B.glassB.box(0,1,-5,9.4,7.4,.3,0x9fc0cc,0,8);addCol(0,-5,10,.6,8);cyl(1.5,1.5,.3,-2.6,7.6,2,0x3a3f44);cyl(1.5,1.5,.3,2.6,7.6,2,0x3a3f44);B.neon.box(0,8.2,3.4,9,.14,.14,0xffe2b0);plates.push([XF.x+4.6*XF.s,XF.y+9.9,XF.z+4.6*XF.c,atan2(XF.s,XF.c),n,'#1f5fae'])});
  stn(P0[0],P0[1],h,hgt(...P0),'남산 케이블카');stn(P1[0],P1[1],h+PI,g1,'남산 케이블카');
  // 줄 높이: 산비탈을 넘도록 지주 두 개로 받친다
  const F=t=>[lerp(P0[0],P1[0],t),lerp(P0[1],P1[1],t)],kn=[[0,y0]];for(const t of[.3,.66])kn.push([t,max(hgt(...F(t))+13,lerp(y0,y1,t)+2)]);kn.push([1,y1]);const H=t=>{let i=0;while(i<2&&t>kn[i+1][0])i++;const[a,p]=kn[i],[b,q]=kn[i+1],u=(t-a)/(b-a);return lerp(p,q,u)-4*u*(1-u)*(b-a)*3.4};
  for(const[t,y]of kn.slice(1,3)){const[x,z]=F(t),g=hgt(x,z);if(!GK[gi(x,z)])later(x,z,h,g,()=>{for(const q of[-1,1])B.flat.box(q*.9,-1,0,.4,y-g+1,.5,0xd8dbdc);box(0,y-g,0,7,.5,.6,0xd8dbdc);for(let k=3;k<y-g-1;k+=3)box(0,k,0,2,.2,.3,0xb9bdbf);addCol(0,0,2.4,1,20)})}
  const nx=-U[1],nz=U[0];for(const q of[-1,1])for(let i=0;i<30;i++){const a=i/30,b=(i+1)/30,A=F(a),C=F(b);chunk(A[0],A[1]);const v=[[A[0]+nx*q*2.6,H(a),A[1]+nz*q*2.6],[C[0]+nx*q*2.6,H(b),C[1]+nz*q*2.6],[C[0]+nx*q*2.6,H(b)+.16,C[1]+nz*q*2.6],[A[0]+nx*q*2.6,H(a)+.16,A[1]+nz*q*2.6]];for(const s of[1,-1])B.flat.poly(v,[nx*s,0,nz*s],col(0x2b2f33))}
  NSG.cab=[-1,1].map(q=>({q,g:null}));NSG.F=F;NSG.H=H;NSG.n=[nx,nz];NSG.h=h;
  // 계단길: 케이블카 아래를 따라 정상까지 걸어 오른다. 옆으로 한양도성 성벽이 함께 오른다
  const o=11,V=t=>{const[x,z]=F(t);return[x+nx*o+sin(t*9)*2.5*nx,z+nz*o+sin(t*9)*2.5*nz]},n=Math.round(L/.85);NSG.st=[];
  for(let i=0;i<=n;i++){const p=V(i/n);NSG.st.push(p);for(let u=-3.4;u<=3.4;u+=1.2)for(let w=-.5;w<1;w+=1){const q=gi(p[0]+nx*u+U[0]*w,p[1]+nz*u+U[1]*w);if(!GK[q]&&!occ[q])occ[q]=3}}
  for(let i=0;i<n;i+=12){const p=V((i+6)/n);later(p[0],p[1],h,hgt(...p),()=>{const X=XF;for(let k=i;k<min(n,i+12);k++){const a=V(k/n),b=V((k+1)/n);if(GK[gi(...a)])continue;const y=hgt(...a);setP(a[0],y,a[1],h);box(0,-.5,0,3,.68,.95,k%2?0xb3a994:0xa79d89);if(k%4==0)for(const q of[-1.6,1.6]){box(q,0,0,.12,1.15,.12,0x6a4f36);if(!GK[gi(...V(min(1,(k+4)/n)))]){const c=V(min(1,(k+4)/n)),d=hgt(...c)-y,g=new T.BoxGeometry(.1,.1,hypot(3.4,d));g.rotateX(-atan2(d,3.4));B.flat.geo(g,q,1.1+d/2,1.7,0x7a5c3e)}}
     if(k%3==0){const q=4.4,w=xw(q,0);if(!GK[gi(...w)]&&!GK[gi(...xw(q,1.5))]&&occ[gi(...w)]!=1){const y2=hgt(...w)-y;B.brick.box(q,y2-1.5,1.2,1,4.2,2.75,0xb9ad98,0,3);B.flat.box(q,y2+2.7,1.2,1.3,.3,2.75,0x8d8371);B.flat.box(q,y2+3,1.2,.7,.55,1.5,0xa99d88);addCol(q,1.2,1,2.75,y2+3.4)}}
     if(k%24==12){box(-2.2,0,0,.14,3,.14,0x3a3f44);B.neon.geo(SPH,-2.2,3.2,0,0xffe6b8,.24,.24,.24);B.glow.flat(-1,.3,0,7,7,0xffdca8)}}XF=X})}
  PLZ.push([P1[0],P1[1]])}
 const BSH=new T.IcosahedronGeometry(1,1);if(!BSH.index)BSH.setIndex([...Array(BSH.attributes.position.count).keys()]);
 // 숲: 산 전체를 소나무와 단풍나무로 덮고, 비탈에는 바위와 진달래를 둔다
 {const n=touch?560:1700,M=(x,z,w)=>{for(const[a,b]of[[0,0],[w,0],[-w,0],[0,w],[0,-w]]){const q=gi(x+a,z+b);if(GK[q]||occ[q])return 0}return 1};let c=0;
  for(let i=0;i<n*3&&c<n;i++){const a=i*2.39996,r=sqrt(lerp(2500,38000,hs2(i,77))),x=TWX+cos(a)*r+hs2(i,3)*5,z=TWZ+sin(a)*r+hs2(i,5)*5,y=hgt(x,z);if(y<9||!M(x,z,2.4))continue;const k=vn(x*.045+9,z*.045);c++;tree(x,z,lerp(.95,1.65,hs2(i,8)),k>.62?1:k>.34?2:hs2(i,9)>.5?0:3,c%2)}
  for(let i=0,c=0;i<400&&c<(touch?20:46);i++){const a=hs2(i,21)*6.283,r=54+hs2(i,22)*110,x=TWX+cos(a)*r,z=TWZ+sin(a)*r,y=hgt(x,z);if(y<12||!M(x,z,3.4))continue;c++;later(x,z,a,y,()=>{for(let k=0;k<4;k++){const u=(hs2(i,k+30)-.5)*4.6,v=(hs2(i,k+40)-.5)*3.6,q=.9+hs2(i,k+50)*1.9,g=new T.DodecahedronGeometry(1,0);if(!g.index)g.setIndex([...Array(g.attributes.position.count).keys()]);B.flat.geo(g,u,q*.28,v,[0x9a958a,0x8a857b,0xa9a397][k%3],q*1.2,q*.85,q)}addCol(0,0,4.4,3.6,2)})}
  if(!touch)for(let i=0,c=0;i<900&&c<190;i++){const a=hs2(i,61)*6.283,r=52+hs2(i,62)*120,x=TWX+cos(a)*r,z=TWZ+sin(a)*r,y=hgt(x,z);if(y<8||!M(x,z,1))continue;c++;later(x,z,a,y,()=>{for(let k=0;k<5;k++)B.flat.geo(BSH,(hs2(i,k)-.5)*2.6,.35,(hs2(i,k+9)-.5)*2.2,[0xb0587f,0x4a7038,0x4f7a3c,0xbd6c8e,0x587f40][k],.42+k%3*.1,.36,.45)})}}
 // 산속에는 다른 집이 들어서지 않는다
 for(let x=-190;x<=190;x+=GC)for(let z=-190;z<=190;z+=GC){const q=gi(TWX+x,TWZ+z);if(hypot(x,z)<190&&GY[q]>13&&!GK[q]&&!occ[q])occ[q]=3}
}
