/* ═════ 경복궁 ═════  (07-buildings.js의 블록이 이어진다)
   실제 순서대로 남쪽에서 북쪽으로: 광화문, 흥례문, 영제교, 근정문, 근정전, 사정전, 강녕전, 교태전, 향원정, 신무문.
   서쪽에 수정전과 경회루, 동쪽에 동궁과 자경전. 좌표는 세종대로 북쪽 끝(SQX,QZ) 기준이고 -z가 북쪽 */
{const QZ=SQZ-26,Y=5,zN=-184,W2=57,RF=0x8f979d,GZ=-29,G=(x,z,ry,fn)=>{setP(SQX+x,Y,QZ+z,ry);fn();XF=null},hs=(x,z)=>hs2(x*3.1+9,z*1.7);
 level(SQX,QZ-94,118,184,0,Y);
 // 마사토 마당과 어도
 for(let z=-34;z>zN;z-=15)for(const x of[-38,0,38])G(x,z-7.5+3.5,0,()=>B.flat.flat(0,.2,0,38,15,0xb5a27c));
 G(0,-48,0,()=>{for(const z of[8,-30,-58])B.walk.flat(0,.26,z,5,z==8?18:z==-30?30:4,0xb9b1a2,[[0,0],[2,0],[2,8],[0,8]])});
 // 궁궐 문: 기단 위 나무 문. two면 2층
 const gateW=(w,d,two,nm)=>{B.gr.box(0,-3,0,w+2.4,3.3,d+2.6,0xd8d0be,0,3.2);bayK(.3,w,d,3.52,{f:-1,b:-1,s:3,nx:w>12?5:3,nz:2});for(const s of[-1,1]){const a=w/2-(w>12?w/5:w/3)/2;B.kr.wall(s*a,.22,0,w>12?w/5:w/3,3,0,0xffffff,kUV(3));B.kr.wall(s*a,.22,0,w>12?w/5:w/3,3,PI,0xffffff,kUV(3));addCol(s*a,0,w>12?w/5:w/3,d,8);if(w>12)for(const q of[-1,1])B.kr.wall(s*(w/10+.1),.22,q*.8+1,1.6,3,s*PI/2,0xffffff,kUV(6))}const e=4.75;roofK(e,w+4.6,d+4.4,two?2.5:3.4,RF,{gab:!two,yw:1});let py=e-1.3,pz=d/2+.6;if(two){B.flat.box(0,e+.4,0,w*.84,1,d*.8,0x6e2a1e);bayK(e+1.2,w*.82,d*.76,1.7,{f:3,b:3,br:.9,nx:5,nz:2});roofK(e+3.95,w*.82+4.8,d*.76+4.6,3.5,RF,{yw:1});py=e+1.75;pz=d*.38+.7}if(nm)plaque(nm,py,pz+.12,1.25);B.glow.flat(0,.26,d/2+2,w,5,0xffd9a0)};
 // 행각: 마당 쪽이 트인 긴 회랑. l은 길이, 앞(+z)이 마당
 const corr=(x,z,l,ry)=>G(x,z,ry,()=>{B.gr.box(0,-3,0,l,3.3,4,0xd8d0be,0,3.2);bayK(.3,l-.4,2.9,2.6,{f:-1,b:3,s:3,br:0,nx:max(2,Math.round(l/3)),nz:1});roofK(3,l+.8,4.8,1.6,0x858c91,{gab:1,lo:1,ov:.9});addCol(0,-1.1,l,1.4,4.5)});
 // 전각. o.nr: 용마루 없는 지붕(강녕전, 교태전), t: 기단 높이
 const jeon=(w,d,o={})=>{const t=o.t||1;B.gr.box(0,-3,0,w+3.4,3+t,d+3.4,0xd8d0be,0,3.2);B.flat.box(0,t-.12,0,w+3.6,.14,d+3.6,0xb5ad9b);for(let k=0;k<3;k++)for(const s of w>13?[-1,1]:[0])B.flat.box(s*w*.24,-.1+k*t/3,d/2+2.9-k*.5,2.6,t/3+.1,.8,0xb5ad9b);bayK(t,w,d,o.h||3,{f:o.f??2,b:o.b??4,s:o.s??4,nx:o.nx||max(3,Math.round(w/2.6)|1),nz:o.nz||2,br:o.br??.7});const e=t+(o.h||3)+(o.br===0?.08:.82);roofK(e,w+4,d+4.2,o.r||3.2,RF,{gab:1,nr:o.nr,yw:!o.nr});if(o.nm)plaque(o.nm,e-1.05,d/2+.58,1.05);B.glow.flat(0,.24,d/2+4,w,6,0xffd9a0);addCol(0,0,w+3,d+3,9)};
 const chim=(x,z,h=3,c=0xb0573f)=>{B.brick.box(x,0,z,1,h,1,c,0,3);B.flat.box(x,h,z,1.3,.2,1.3,0x4a4f53);for(const s of[-1,1])B.flat.box(x+s*.28,h+.2,z,.3,.45,.3,0x8a5a44)};

 // 광화문: 1.25배로 키운 돌문과 문루. 앞으로 길게 뻗은 월대, 그 끝 양쪽에 해치
 XK=1.25;G(0,GZ,0,gwanghwa);XK=1;
 G(0,GZ,0,()=>{const z0=7.6,z1=25.5,l=z1-z0,m=(z0+z1)/2,w=27,c=0xcfc7b6;
  B.gr.box(0,-3,m,w,3.34,l,0xe0d9c8,0,3.2);B.walk.flat(0,.36,m,w-.6,l-.3,0xb8b1a2,[[0,0],[7,0],[7,5],[0,5]]);
  // 어도: 가운데 한 단 높은 길
  B.gr.box(0,.3,m,6.4,.2,l,0xf0eadc,0,3.2);for(const s of[-1,1])B.flat.box(s*3.3,.3,m,.26,.24,l,0xa39b8a);
  for(const s of[-1,1]){const X=s*(w/2-.3),n=touch?6:12;for(let i=0;i<=n;i++){const z=lerp(z0+.6,z1-3.2,i/n);B.flat.box(X,.3,z,.36,1.25,.36,c);B.flat.geo(SPH,X,1.72,z,0xb5ad9b,.24,.26,.24)}B.flat.geo(new T.CylinderGeometry(.13,.13,l-3.8,8).rotateX(PI/2),X,1.32,(z0+z1-2.6)/2,c);B.flat.box(X,.3,(z0+z1-2.6)/2,.2,.4,l-3.8,0xb5ad9b);addCol(X,(z0+z1-2.6)/2,.4,l-3.6,1.7);
   // 난간 끝의 서수와 어도 앞 서수
   B.flat.geo(SPH,X,.8,z1-2.5,0xa39b8a,.4,.5,.7);B.flat.geo(SPH,X,1.3,z1-2.2,0xa39b8a,.34,.36,.36);B.flat.geo(SPH,s*3.3,.75,z1-.7,0xa39b8a,.34,.45,.7);B.flat.geo(SPH,s*3.3,1.15,z1-.3,0xa39b8a,.3,.32,.32);haechi(s*17.4,z1-2.6,-s)}
  for(let k=0;k<2;k++)B.flat.box(0,-.05+k*.14,z1+.5-k*.36,w,.16,.5,k%2?0xb5ad9b:0xa39b8a);
  // 문 앞 박석 마당
  for(const s of[-1,1])B.walk.flat(s*35.5,.2,m-.5,43,l+1,0xa9a294,[[0,0],[10,0],[10,5],[0,5]])});
 // 담장과 동십자각
 G(0,0,0,()=>{for(const s of[-1,1])wallK(s*(20.6+W2)/2,GZ,W2-20.6,1.1,5.4);for(const[z,l]of[[(GZ-77)/2,77+GZ],[-(87-zN)/2,-zN-87]])for(const s of[-1,1])wallK(s*W2,z-(l<44?.5:0),1,l,4.2);wallK((-W2-18.6)/2,zN,W2-18.6,1,4.2);wallK((W2-9.4)/2,zN,W2+9.4,1,4.2)});
 G(W2,GZ,0,()=>{B.gr.box(0,-4,0,8,9.4,8,0xe4dccb,0,3.2);B.flat.box(0,5.3,0,8.3,.3,8.3,0xb5ad9b);for(const s of[-1,1]){merK(0,5.5,s*3.8,7.8,0,.8);merK(s*3.8,5.5,0,7.4,PI/2,.8)}bayK(5.6,4.4,4.4,2.6,{f:-1,b:-1,s:-1,nx:3,nz:3,br:.7});roofK(9,8.6,8.6,3.6,RF,{yw:1});addCol(0,0,8.2,8.2,13)});
 // 옆문과 북문
 for(const[x,z,ry,nm]of[[W2,-82,PI/2,'건춘문'],[-W2,-82,-PI/2,'영추문'],[-14,zN,PI,'신무문']])G(x,z,ry,()=>{gate(9.4,5,1.5,{h:5,A:[[0,1.5,2.2]],one:1,W:7.4,D:3.2,nx:3});nameP(nm,4.35,2.7,'#1c1a17')});

 // 흥례문, 금천과 영제교, 근정문
 G(0,-48,0,()=>gateW(15,5.6,1,'興禮門'));G(0,-66,0,()=>gateW(14,5.4,1,'勤政門'));
 for(const s of[-1,1]){for(const z of[-48,-66])corr(s*(z==-48?17.9:17.4),z,z==-48?18.6:19.6,z==-48?PI:0);corr(s*26.5,-57,14,-s*PI/2);corr(s*26.5,-89.5,43,-s*PI/2);corr(s*17.3,-112.5,20,0)}
 G(0,-57,0,()=>{for(const s of[-1,1]){B.paint.flat(s*13.4,.27,0,21.4,2.6,0x2f5a5e);for(const q of[-1,1])B.gr.box(s*13.4,-2,q*1.5,21.4,2.5,.4,0xd8d0be,0,3.2);addCol(s*13.4,0,21.2,3.2,.8);for(const q of[-1,1]){B.flat.box(s*2.5,.1,q*1.9,.35,1.3,.35,0xb5ad9b);B.flat.geo(SPH,s*2.5,1.6,q*1.9,0xaaa497,.3,.32,.36)}B.flat.box(s*2.5,.72,0,.16,.16,3.6,0xc3bba9);B.flat.box(s*2.5,.1,0,.12,.4,3.6,0xc3bba9);addCol(s*2.5,0,.4,4.2,1.4)}B.gr.box(0,-2,0,5.2,2.2,4.4,0xe4dccb,0,3.2)});
 // 근정전: 두 겹 월대와 돌난간, 품계석, 향로
 G(0,-96,0,()=>{hall(24,14,1,'勤政殿');addCol(0,0,34,24,1.7);for(const s of[-1,1]){for(let k=0;k<4;k++)B.flat.box(s*(18.6-k*.7),-.1+k*.42,0,1.1,.46,3.6,k%2?0xa9a18f:0xb5ad9b);for(let k=0;k<8;k++){B.flat.box(s*4.4,.1,15+k*1.75,.5,1.05,.3,0xc3bba9);if(k<8&&!touch)dt(s*4.4,1.1,15+k*1.75,.36,.12,.24,0xb5ad9b)}cyl(.55,.4,.9,s*10.4,1.8,9.2,0x4a5048);dt(s*10.4,2.7,9.2,.9,.14,.9,0x4a5048)}CROWD.push({x:XF.x,z:XF.z+20,s:0,c:1,a:14,b:3,n:10})});
 // 편전과 침전. 강녕전과 교태전은 용마루가 없다
 G(0,-121,0,()=>jeon(14,7.4,{nm:'思政殿',nx:5}));for(const s of[-1,1])G(s*15.5,-121,0,()=>jeon(8.6,5.4,{t:.7,r:2.5,h:2.6}));
 G(0,0,0,()=>{for(const s of[-1,1])wallK(s*14,-128.6,24.6,.7,2.6);for(const s of[-1,1])wallK(s*26.4,-138.5,.7,45,2.6);for(const s of[-1,1])wallK(s*14,-145,24.6,.7,2.6);wallK(0,-161.4,53,.7,2.6)});
 for(const z of[-128.6,-145])G(0,z,0,()=>{for(const s of[-1,1])B.flat.box(s*1.7,0,0,.35,3.1,.7,0x93382a);roofK(3.1,5.4,2.6,1.3,0x858c91,{gab:1,lo:1,ov:.6})});
 G(0,-137,0,()=>jeon(19,7.4,{nr:1,nx:7,t:1.2}));for(const s of[-1,1])G(s*18.6,-136,0,()=>jeon(6.6,5,{t:.7,r:2.3,h:2.5}));
 G(0,-152.6,0,()=>{jeon(16,6.6,{nr:1,nx:7,t:1.1});// 아미산 꽃계단과 육각 굴뚝
  for(let k=0;k<2;k++)B.gr.box(0,-1,-6.2-k*.9,17,1.7+k*.7,1,0xcfc7b6,0,3.2);for(let i=0;i<4;i++){B.brick.geo(new T.CylinderGeometry(.62,.62,2.6,6),-4.8+i*3.2,2.6,-6.6,0xb8654a);B.flat.geo(new T.CylinderGeometry(.85,.85,.24,6),-4.8+i*3.2,4,-6.6,0x4a4f53);for(let k=0;k<3;k++)dt(-6.6+i*3.2+k*.6,1.5,-5.9,.4,.5,.4,[0xd0557a,0xe8b03a,0xe8e2d4][k])}});
 // 수정전과 경회루: 네모난 연못 속 섬에 돌기둥 마흔여덟 개로 받친 큰 누각
 G(-42,-88,0,()=>jeon(20,7.2,{nx:11,t:1.1,b:4}));
 G(-42.5,-118,0,()=>{const w=25,d=37;B.paint.flat(0,.27,0,w,d,0x2b524e);for(const s of[-1,1]){B.gr.box(s*(w/2+.4),-2,0,.8,2.6,d+1.6,0xe0d9c8,0,3.2);B.gr.box(0,-2,s*(d/2+.4),w+1.6,2.6,.8,0xe0d9c8,0,3.2);addCol(s*w/2,0,.8,d,1);addCol(0,s*d/2,w,.8,1)}
  const X=XF;setP(X.x+2.6,X.y,X.z+1,0);const a=17,b=21;B.gr.box(0,-2,0,a+3,2.9,b+3,0xe4dccb,0,3.2);B.flat.box(0,.86,0,a+3.2,.12,b+3.2,0xb5ad9b);addCol(0,0,a+3,b+3,1.2);for(let i=0;i<6;i++)for(let j=0;j<8;j++){const e=i==0||i==5||j==0||j==7;if(touch&&!e)continue;const x=(i/5-.5)*(a-1.2),z=(j/7-.5)*(b-1.2);if(e)B.flat.box(x,.9,z,.62,3.6,.62,0xd2cab8);else B.flat.geo(colK,x,2.7,z,0xd2cab8,.32,3.6,.32)}
  B.flat.box(0,4.4,0,a+.4,.5,b+.4,0x7a2f22);B.kr.wall(0,4.35,b/2+.24,a,.6,0,0xffffff,kUV(0));B.kr.wall(0,4.35,-b/2-.24,a,.6,PI,0xffffff,kUV(0));for(const s of[-1,1])B.kr.wall(s*(a/2+.24),4.35,0,b,.6,s*PI/2,0xffffff,kUV(0));B.flat.box(0,4.9,0,a+1.6,.18,b+1.6,0x5a2a20);for(const s of[-1,1]){B.flat.box(0,5.55,s*(b/2+.7),a+1.5,.1,.1,0x2f7f66);B.flat.box(s*(a/2+.7),5.55,0,.1,.1,b+1.5,0x2f7f66)}
  bayK(5.05,a-.6,b-.6,2.9,{f:-1,b:-1,s:-1,nx:5,nz:7,br:.9});B.flat.box(0,5.05,0,a*.5,2.4,b*.55,0x8a4a34);{const S=XF;setP(S.x,S.y,S.z,PI/2);roofK(8.95,b+5.4,a+5.4,6.2,RF,{gab:1});plaque('慶會樓',7.95,a/2+.5,1.35);XF=S}B.glow.flat(0,.95,0,a+6,b+6,0xffd08a);
  for(const z of[-7,0,7]){B.gr.box(a/2+2.7,-2,z,3.4,2.72,2,0xe0d9c8,0,3.2);for(const s of[-1,1]){B.flat.box(a/2+2.7,.7,z+s*.9,3.2,.5,.14,0xc3bba9)}}XF=X;
  for(const z of[-12,4]){B.gr.box(-10.4,-2,z,2.6,2.7,3.4,0xe0d9c8,0,3.2);dt(-10.4,.7,z,2.2,.3,3,0x5f8a44)}});
 for(let i=0;i<9;i++)tree(SQX-55.2,QZ-101-i*4.4,1,i%3?0:1,0);
 // 동궁, 자경전과 꽃담 굴뚝
 for(const[x,z,w]of[[38,-97,12],[49.4,-97,6.4],[42,-113,13]])G(x,z,0,()=>jeon(w,5.6,{t:.8,r:2.7,h:2.7}));G(0,0,0,()=>{wallK(43,-105,24,.6,2.4);wallK(43,-120,24,.6,2.4);wallK(31.2,-106,.6,28,2.4)});
 G(40,-139,0,()=>{jeon(18,6.4,{t:.9,r:3,h:2.8});B.brick.box(3,0,-7.2,7,2.9,1,0xc07a50,0,3);B.flat.box(3,2.9,-7.2,7.6,.24,1.5,0x4a4f53);for(let i=0;i<6;i++)dt(.4+i*1.05,3.1,-7.2,.4,.5,.4,0x8a5a44);for(const[x,c]of[[-1,0x5f8a7a],[.4,0xd9c9a0],[1.8,0x7a4a3a],[3,0xe8e2d4]])dt(3+x*.9,1.1,-6.66,.9,1.1,.05,c)});
 // 향원정: 연못 속 둥근 섬의 육각 정자와 흰 다리
 G(3,-172.4,0,()=>{const R=8.2;B.paint.geo(new T.CylinderGeometry(R,R,.12,32),0,.22,0,0x2b524e);for(let i=0;i<28;i++){const a=i/28*6.2832;B.gr.box(cos(a)*(R+.3),-2,sin(a)*(R+.3),2.05,2.55,.7,0xe0d9c8,-a+PI/2,3.2);}for(const[w,d]of[[15,6],[6,15]])addCol(0,0,w,d,1);B.gr.geo(new T.CylinderGeometry(3.9,4.1,1.1,24),0,.3,0,0xd8d0be);B.flat.geo(new T.CylinderGeometry(3.8,3.8,.1,24),0,.88,0,0x74994e);
  const hx=(r,y,h,c,m='flat')=>B[m].geo(new T.CylinderGeometry(r,r,h,6),0,y+h/2,0,c);hx(2.7,.9,.35,0xc3bba9);for(const[y,r]of[[1.25,2.3],[4.6,2.05]]){for(let i=0;i<6;i++){const a=(i+.5)/6*6.2832-PI/6+PI/6*0,b=a+PI/6;B.paint.geo(colK,cos(b)*r,y+1.2,sin(b)*r,0x93382a,.14,2.4,.14);const x=cos(a)*r*.87,z=sin(a)*r*.87,ry=PI/2-a;B.kr.wall(x,y+.1,z,r*.98,1.9,ry,0xffffff,kUV(2));B.kr.wall(x*1.03,y+1.95,z*1.03,r*1.02,.5,ry,0xffffff,kUV(0))}hx(r+.35,y-.1,.12,0x5a2a20);B.flat.geo(new T.CylinderGeometry(r+.2,r+.3,.3,6),0,y+2.6,0,0x2f7f66);B.gw.geo(new T.CylinderGeometry(y>4?.12:r*.88,r+1.35,y>4?1.9:.75,6),0,y+(y>4?3.65:3.05),0,RF)}cyl(.12,.32,1,0,9.1,0,0xb5ad9b);addCol(0,0,5,5,10);
  for(let i=0;i<7;i++){const t=i/6,z=-8+t*4.6;B.flat.box(0,.62+sin(t*PI)*.75,z,1.3,.14,.86,0xe8e4d8);for(const s of[-1,1]){B.flat.box(s*.62,.7+sin(t*PI)*.75,z,.08,.7,.08,0xf0ece0);B.flat.box(s*.62,1.32+sin(t*PI)*.75,z,.08,.08,.84,0xf0ece0)}}});
 // 건청궁, 집옥재와 팔우정, 북동쪽 민속박물관 탑
 G(23,-176,0,()=>{jeon(13,5.2,{t:.7,r:2.6,h:2.6,br:0,s:4});});G(0,0,0,()=>wallK(24,-168.6,17,.6,2.4));
 G(-35,-174,0,()=>{jeon(12,6.4,{t:1.3,r:3,h:3.2,f:4});for(const s of[-1,1])B.brick.box(s*6.3,1.3,0,.5,3.9,6.8,0x8a8f8c,0,3);const e=XF;setP(e.x-10.5,e.y,e.z,0);for(const y of[.6,3.4]){for(let i=0;i<8;i++){const a=(i+.5)/8*6.2832;B.kr.wall(cos(a)*1.85,y,sin(a)*1.85,1.55,2.3,PI/2-a,0xffffff,kUV(2))}B.gw.geo(new T.CylinderGeometry(y>3?.1:1.7,2.9,y>3?1.7:.6,8),0,y+(y>3?3.1:2.55),0,RF)}B.gr.geo(new T.CylinderGeometry(2.5,2.6,.7,8),0,.3,0,0xd8d0be);addCol(0,0,4,4,8);XF=e});
 G(44,-164,0,()=>{B.gr.box(0,-3,0,19,5.6,19,0xd8d0be,0,3.2);for(let k=0;k<5;k++)B.flat.box(0,k*.5,11.6-k*.4,5,.55,1.2,0xb5ad9b);addCol(0,0,19,19,20);let y=2.6,a=11;for(let i=0;i<5;i++){bayK(y,a,a,i?1.5:2.6,{f:i?2:-1,b:3,s:3,nx:3,nz:3,br:.5});y+=(i?1.5:2.6)+.62;roofK(y,a+3.6,a+3.6,i<4?1.5:3.2,RF,{lo:1});y+=i<4?1:0;a*=.8}cyl(.1,.3,3.4,0,y+3,0,0xc9a24e)});
 // 굴뚝, 나무, 사람
 G(0,0,0,()=>{for(const[x,z]of[[-24,-142],[24,-142],[-24,-157],[24,-157],[52,-145]])chim(x,z)});
 for(let i=0;i<26;i++){const s=i%2?1:-1,x=s*rr(31,54),z=-36-rr(0,38);tree(SQX+x,QZ+z,1.15,i%3==0?2:1)}for(const[x,z]of[[-24,-164],[-20,-179],[-50,-150],[-46,-158],[-36,-150],[-30,-146],[14,-165],[34,-181],[-4,-181],[12,-181],[-28,-126],[30,-126]])tree(SQX+x,QZ+z,1.1,x%3?1:2);
 CROWD.push({x:SQX,z:QZ-12,s:0,c:1,a:16,b:4,n:10},{x:SQX,z:QZ-40,s:0,c:1,a:22,b:4,n:7},{x:SQX-26,z:QZ-118,s:1,c:0,a:12,b:2,n:5});
 LMK.push(['광화문',SQX,QZ-28],['근정전',SQX,QZ-90],['경회루',SQX-40,QZ-117],['향원정',SQX+3,QZ-172])}

/* ═════ 다시 지은 명소 ═════ */
const GR1=0xd9d1c0,GR2=0xb9b1a2;
// 독립문: 화강석을 쌓은 개선문. 가운데 무지개문, 위에 난간, 앞에 옛 영은문 돌기둥 둘
function dokrip(){B.walk.flat(0,.14,0,19,13,0xc4bcae,[[0,0],[5,0],[5,3.4],[0,3.4]]);archK(12.4,6,10.6,[[0,2.3,5.6]]);for(const s of[-1,1])for(const q of[-1,1]){grB(s*5.4,0,q*3,1.9,10.4,.5,GR1);B.flat.box(s*5.4,0,q*3.05,2.2,.8,.7,GR2)}for(const q of[-1,1])B.flat.box(0,7.9,q*3.12,1,1.5,.3,GR2);B.flat.box(0,10.6,0,13.4,.5,7,GR2);grB(0,11.1,0,12.6,1.9,6.2,GR1);B.flat.box(0,13,0,13.6,.45,7.2,GR2);for(const q of[-1,1]){for(let i=0;i<9;i++)B.flat.box(-5.8+i*1.45,13.45,q*3.1,.34,1.05,.34,GR1);B.flat.box(0,14.4,q*3.1,12.6,.28,.5,GR2)}for(const q of[-1,1]){for(let i=0;i<3;i++)B.flat.box(q*6,13.45,-1.6+i*1.6,.34,1.05,.34,GR1);B.flat.box(q*6,14.4,0,.5,.28,6.6,GR2)}for(const s of[-1,1]){B.gr.box(s*3.6,0,5.4,1.5,1.3,1.5,GR2,0,3.2);B.gr.box(s*3.6,1.3,5.4,.85,4,.85,GR1,0,3.2);addCol(s*3.6,5.4,1.5,1.5,5)}nameP('독립문',11.55,3.18,'#3a362e');B.glow.flat(0,.2,5,16,8,0xffe2b0)}
// 서울시청: 파도처럼 앞으로 쏟아지는 유리 신청사와 그 앞의 돌로 된 옛 청사(서울도서관)
function cityhall(){const n=touch?14:28,W=38;for(let i=0;i<n;i++){const t=(i+.5)/n,x=(t-.5)*W,h=15+9.5*sin(t*2.5+.45),ov=2.2+3.4*sin(t*PI);const p=[[-11,0],[-1.5,0],[-1,h*.35],[ov*.35,h*.62],[ov,h*.86],[ov*.6,h],[-10,h*1.02]];const w=W/n+.02;B.glassB.prism(p,w,i%2?0x9fc6d6:0xadd2de,0,x,0,0);B.flat.box(x-w/2,h,-4.6,.12,.4,11,0xdfe6e8);for(let k=1;k<6;k++){const a=k/6,y=h*.86*a,z=a<.4?-1.5+a:lerp(-1,ov,(a-.4)/.6);dt(x,y,z-.05,w,.14,.2,0xe8eef0)}}addCol(0,-5,38,12,24);
 const c=0xbdb5a4;for(const[x,w,h,d]of[[-2,30,8.4,6.4],[-16,4.6,9.4,7.6],[12,4.6,9.4,7.6],[-2,8,11,7.8]]){B.gr.box(x,-3,6.8,w,h+3,d,c,0,3.2);B.flat.box(x,h,6.8,w+.7,.55,d+.7,0x9b9384);B.flat.box(x,0,6.8,w+.4,1,d+.4,0x8f8778)}for(let i=0;i<16;i++){const x=-15+i*1.73;for(const y of[1.3,3.9,6.2]){const f=abs(x+2)<4?.72:0;B.lit.wall(x,y,10.03+f,1,1.7,0,0xffffff,lUV(i%3))}}for(let i=0;i<4;i++)B.flat.box(-5+i*2,1,10.9,.55,7.4,.5,0xcfc7b6);B.flat.box(-2,11.5,6.8,5.6,2.6,5.6,c);B.flat.box(-2,14.1,6.8,6.2,.4,6.2,0x9b9384);cyl(.95,.95,.16,-2,0,0,c);B.neon.wall(-2,11.95,9.64,1.7,1.7,0,0xf6f2e4);dt(-2,12.7,9.7,.1,.7,.05,0x222222);dt(-1.75,12.7,9.7,.55,.1,.05,0x222222);dome(2.5,-2,14.5,6.8,0x6f8a80,.8);cyl(.06,.09,4,-2,16.2,6.8,0xd9dde0);addCol(-2,6.8,32,7.8,11);nameP('서울도서관',8.7,10.8,'#5a5344');plates.push([XF.x+3.2*XF.s,XF.y+21,XF.z+3.2*XF.c,atan2(XF.s,XF.c),'서울특별시청','#2f7fb0'])}
// 청와대: 청기와 팔작지붕 본관과 좌우 별채, 넓은 잔디
function bluehouse(){const BL=0x3f8fd8;B.walk.flat(0,.13,8,46,14,0xd9d5cc);lawn(0,10,28,9);for(const s of[-1,1]){B.flat.box(s*21,.1,10,.3,.5,10,0xb9b2a6)}const X=XF,at=(x,z,f)=>{setP(X.x+x*X.c+z*X.s,X.y,X.z-x*X.s+z*X.c,atan2(X.s,X.c));f();XF=X};
 at(0,-5,()=>{B.gr.box(0,-3,0,29,4.7,13.4,0xe0d9c8,0,3.2);for(let k=0;k<5;k++)B.flat.box(0,-.1+k*.34,9.4-k*.6,9,.4,1,0xcfc7b6);bayK(1.7,24,9,5.4,{f:4,b:4,s:4,nx:9,nz:3,c:0xe8dfca});for(let i=0;i<=7;i++)B.flat.geo(colK,(i/7-.5)*15,4.4,6.2,0xe6dcc6,.42,5.4,.42);const h=8;roofK(h,30.4,16,6.4,BL,{gab:1});roofK(6.9,17,5.6,1.6,BL,{lo:1});addCol(0,0,27,12,15);plates.push([XF.x+6.3*XF.s*1.1,XF.y+6.1,XF.z+6.3*XF.c*1.1,atan2(XF.s,XF.c),'청와대','#1c1a17'])});for(const s of[-1,1])at(s*18.4,1,()=>{B.gr.box(0,-3,0,10,3.8,10,0xe0d9c8,0,3.2);bayK(.8,7.6,7,3.4,{f:4,b:4,s:4,nx:3,nz:3,c:0xe8dfca});roofK(5.1,11.4,11,3.8,BL,{gab:1});addCol(0,0,9,9,9)});for(const s of[-1,1])cyl(.09,.12,11,s*3,.1,6.4,0xd9dde0);B.paint.box(3.9,9.4,6.4,1.7,1.1,.05,0xf2f2ee);B.paint.geo(SPH,3.9,9.95,6.44,0xc9302a,.28,.28,.03);B.glow.flat(0,.3,4,40,12,0xfff0cf)}
// 전쟁기념관: 큰 중앙 전당과 둥근 지붕, ㄷ자로 뻗은 회랑, 앞마당의 6·25탑과 전차, 전투기
function warmem(){const c=0xc6beae,d=0xa39b8b;B.walk.flat(0,.14,8,52,14,0xc9c2b4,[[0,0],[13,0],[13,3.5],[0,3.5]]);for(let k=0;k<4;k++)B.flat.box(0,-.1+k*.4,2.6-k*.7,26,.45,1.2,k%2?d:c);B.gr.box(0,-3,-8,30,4.5,15,c,0,3.2);B.gr.box(0,1.5,-9,22,13,12,c,0,3.2);for(let i=0;i<10;i++)B.flat.box((i-4.5)*2.5,1.5,-1.5,.95,12,1.1,0xd6cebc);B.lit.wall(0,1.5,-2.95,8,5,0,0xffffff,lUV(1));B.flat.box(0,13.5,-7.4,26.4,2.4,14.6,0xcfc7b5);B.flat.box(0,15.9,-7.4,27,.5,15.2,d);cyl(7,7.6,1.8,0,16.4,-8,c,'flat',28);dome(6.8,0,18.2,-8,0x7d9a8c,.62);cyl(.1,.4,3,0,22,-8,0xb9b2a4);addCol(0,-7.6,27,15,20);
 for(const s of[-1,1]){B.gr.box(s*19.6,-3,-9.4,13,12,10,c,0,3.2);B.flat.box(s*19.6,9,-9.4,13.6,.8,10.6,d);for(let i=0;i<5;i++)B.flat.box(s*(14.6+i*2.5),0,-4.1,.6,9,.6,0xd6cebc);addCol(s*19.6,-9.4,13,10,10);for(let i=0;i<6;i++)B.flat.box(s*25,0,-3+i*2.4,.7,5.4,.7,0xd6cebc);B.flat.box(s*25,5.4,3,1.7,.6,14,d);B.gr.box(s*25.6,-1,3,.4,6.4,13.6,c,0,3.2);addCol(s*25.4,3,1,14,6)}
 for(const s of[-1,1]){const g=0x55613f;B.paint.box(s*17,.8,8,2.8,1,5.6,g);B.paint.geo(CYL,s*17,2.2,7.7,g,1.15,.9,1.15);B.paint.box(s*17,2.1,10.6,.24,.24,4.4,0x3f472f);for(const q of[-1,1]){B.paint.box(s*17+q*1.4,.2,8,.6,.95,6,0x23251f);for(let i=0;i<5;i++)dt(s*17+q*1.72,.35,5.8+i*1.1,.06,.6,.6,0x3f472f)}addCol(s*17,8.6,3.6,6.6,3)}
 // 6·25탑: 청동 칼과 생명나무
 cyl(3.4,3.6,.6,0,0,9.6,d);side([[-1.1,0],[1.1,0],[.55,13],[0,15.4],[-.55,13]],.7,0x7a6a48,0,.6,9.6,'paint');for(const s of[-1,1])side(s>0?[[1.5,0],[2.7,0],[1.7,8],[.9,11]]:[[-2.7,0],[-1.5,0],[-.9,11],[-1.7,8]],.5,0x8a7a54,0,.6,9.6,'paint');B.neon.geo(new T.TorusGeometry(1,.03,4,40).rotateX(PI/2),0,.65,9.6,0xffe2b0,3.5,3.5,3.5);addCol(0,9.6,6,6,14);nameP('전쟁기념관',14.1,.05,'#3a362e')}
// 예술의전당: 갓을 닮은 둥근 오페라극장과 부채꼴 음악당, 음악 분수
function sac(){const c=0xc9bfa8,h=0x8c8371;cyl(15.6,16.6,8.4,0,0,-4,c,'flat',48);for(let i=0;i<30;i++){const a=i/30*6.2832;B.flat.box(cos(a)*16.6,0,-4+sin(a)*16.6,.7,8.4,1,0xd9d0ba,-a);if(i%2)B.lit.wall(cos(a+.1)*16.5,.4,-4+sin(a+.1)*16.5,2.3,3.6,PI/2-a-.1,0xffffff,lUV(1))}
 // 갓: 넓은 챙과 위로 갈수록 좁아지는 모자집
 B.flat.geo(new T.CylinderGeometry(17.6,21.4,1.5,56),0,9.1,-4,h);B.flat.geo(new T.CylinderGeometry(21.4,20.6,.5,56),0,8.15,-4,0x6f6757);cyl(9.4,11.8,7.4,0,9.8,-4,0xb0a690,'flat',48);cyl(10,10,.7,0,17.2,-4,h,'flat',48);dome(9.8,0,17.9,-4,h,.16);for(let i=0;i<36;i++){const a=i/36*6.2832;dt(cos(a)*19.4,9.2,-4+sin(a)*19.4,.14,.7,3.2,0x6f6757,-a+PI/2)}B.neon.geo(new T.TorusGeometry(1,.01,4,60).rotateX(PI/2),0,7.9,-4,0xffd9a0,20,6,20);addCol(0,-4,31,31,18);
 for(let i=0;i<7;i++){const a=-.6+i*.2;B.conc.box(20.5+sin(a)*3,0,3+i*2.3,7,7+sin(i/6*PI)*3,2.4,c,0,10)}addCol(21,10,8,16,8);B.paint.geo(new T.CylinderGeometry(5,5,.24,32),-14,.2,16,0x3f7f92);B.gr.geo(new T.CylinderGeometry(5.4,5.5,.3,32),-14,.12,16,GR2);for(let i=0;i<9;i++){const a=i/9*6.28;B.neon.box(-14+cos(a)*3.2,.3,16+sin(a)*3.2,.09,1.6+i%3,.09,0xdff4ff)}plates.push([XF.x+13.2*XF.s,XF.y+6.4,XF.z+13.2*XF.c,atan2(XF.s,XF.c),'예술의전당 오페라하우스','#3a362e'])}
for(const[X,k]of later2){XK=X.k||1;const b0=BIG.length,p0=plates.length;noP=1;setP(X.x,X.y,X.z,atan2(X.s,X.c));({cityhall,dokrip,bluehouse,warmem,sac})[k]();XF=null;XK=1;noP=0;BIG.length=b0;plates.length=p0}
