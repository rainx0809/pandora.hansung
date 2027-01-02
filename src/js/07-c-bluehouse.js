/* ═════ 청와대 ═════  (07-buildings.js의 블록이 이어진다)
   실제 배치대로: 신무문 건너편 정문, 그 안쪽 언덕 위에 본관과 대정원, 서쪽에 영빈관, 동쪽에 여민관과 녹지원, 상춘재, 그 뒤 관저, 동쪽 끝에 춘추관.
   자리와 방향은 오픈스트리트맵(© OpenStreetMap contributors, ODbL)의 실제 미터 좌표에서 가져온다 */
{const BL=0x3f8fd8,IV=0xe9e0cc,BR=0x8a4632,ST=0xd9d2c2,SD=0xb5ad9b,GY1=0x858c91;
 const put=(X,Y,w,d,ry,fn,o={})=>{const x=CWX(X),z=CWZ(Y),y=(o.y??hgt(x,z));level(x,z,w,d,ry,y);claim(x,z,w,d,ry);later(x,z,ry,y+.02,fn);return[x,z,y]};
 // 마당과 길. 땅 모양을 따라 놓인다
 const pave=(P,w,c,m='walk')=>{const q=P.map(([X,Y])=>[CWX(X),CWZ(Y)]),[R,L]=spline(q,2.5),D=R.map((p,i)=>{const a=R[max(0,i-1)],b=R[min(R.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]});R.forEach((p,i)=>{for(let o=-w/2;o<=w/2;o+=1.5)occ[gi(p[0]+D[i][0]*o,p[1]+D[i][1]*o)]=3});
  if(asph(c))rdw(R.map(p=>[...p,w/2]),'청와대');const mx=R[R.length>>1];later(mx[0],mx[1],0,0,()=>{const k=col(c),n=touch?2:4,f=(i,j)=>{const o=(j/n-.5)*w,x=R[i][0]+D[i][0]*o,z=R[i][1]+D[i][1]*o;return[x-XF.x,hgt(x,z)+.2,z-XF.z]};for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){const v=[f(i,j),f(i,j+1),f(i+1,j+1),f(i+1,j)];B[m].poly(v,[0,1,0],k,v.map(t=>[(t[0]+mx[0])/4,(t[2]+mx[1])/4]))}})};
 const AS=0x6d7074,SN=0xcfc6b0;
 // 기단 위 전각: 벽, 처마, 청기와 팔작지붕
 const hall=(w,d,t,h,r,c,o={})=>{B.gr.box(0,-4,0,w+2.6,4+t,d+2.6,ST,0,3.2);B.flat.box(0,t-.12,0,w+2.9,.14,d+2.9,SD);bayK(t,w,d,h,{f:o.f??2,b:o.b??4,s:o.s??4,nx:o.nx||max(3,Math.round(w/2.4)|1),nz:o.nz||3,c:o.c||BR,br:o.br??.7});const e=t+h+(o.br===0?.1:.84);roofK(e,w+(o.e||3.6),d+(o.e||3.6),r,c,{gab:1,yw:o.yw,lo:o.lo,sm:o.sm});addCol(0,0,w+1,d+1,e+r);return e};
 const step=(x,z,w,t,n=4,q=1)=>{for(let k=0;k<n;k++)B.flat.box(x,-.1,z+q*(n-k-.5)*.42,w,(k+1)*t/n+.1,.44,k%2?ST:SD)};

 // ── 본관: 2층 본채와 앞으로 나온 두 별채(서쪽 세종실, 동쪽 충무실), 가운데 현관
 put(-14,2,46,25,.13,()=>{B.walk.flat(0,.12,10,44,8,0xc9c1b0,[[0,0],[11,0],[11,2],[0,2]]);
  const w=26,d=14,t=1.7;B.gr.box(0,-4,-3,w+4,4+t,d+3,ST,0,3.2);B.flat.box(0,t-.14,-3,w+4.3,.16,d+3.3,SD);
  // 1층과 아랫지붕, 2층과 큰 지붕
  const s1=(f)=>{const X=XF;XF={...X,x:X.x-3*X.s,z:X.z-3*X.c};f();XF=X};
  s1(()=>{bayK(t,w,d,4.3,{f:2,b:4,s:4,nx:9,nz:4,c:IV,r:.36,br:.8});roofK(t+5.2,w+5,d+5,2.3,BL,{yw:1});B.flat.box(0,t+5.8,0,w-2.4,1.9,d-2.4,0x6e2a1e);
   bayK(t+7.2,w-3,d-3,3,{f:2,b:2,s:2,nx:9,nz:4,c:BR,br:1});B.flat.box(0,t+7.1,0,w-1.8,.14,d-1.8,0x4a2a1e);for(const q of[-1,1])for(let i=0;i<=36;i++)dt((i/36-.5)*(w-1.9),t+7.2,q*(d/2-.95),.08,.62,.08,BR);for(const q of[-1,1])B.flat.box(0,t+7.8,q*(d/2-.95),w-1.8,.1,.12,BR);
   roofK(t+11.3,w+4.4,d+4.6,6.4,BL,{gab:1,yw:1});addCol(0,0,w+1,d+1,19)});
  // 현관
  step(0,8.4,9,t,5);B.gr.box(0,-4,6.3,10,4+t,4.4,ST,0,3.2);for(const x of[-4.1,-1.5,1.5,4.1])for(const z of[4.7,7.9]){B.flat.geo(colK,x,t+2.1,z,IV,.34,4.2,.34);B.flat.box(x,t,z,.95,.3,.95,SD)}
  for(const z of[4.6,8])B.kr.wall(0,t+4,z+.12,9.2,.8,0,0xffffff,[[0,.75],[3*.25,.75],[3*.25,1],[0,1]].map(([u,v])=>[u/3,v]));B.flat.box(0,t+4,6.3,9.2,.8,3.6,0x2f6f5a);B.flat.box(0,t+4.78,6.3,9.8,.12,4.3,0x2f7f66);roofK(t+4.9,12,6.6,2.3,BL,{gab:1,yw:1});
  B.kr.wall(0,t+.05,4.06,3.4,3.5,0,0xffffff,kUV(2));B.glow.flat(0,.2,11,26,9,0xfff0cf);
  // 두 별채. 합각이 앞을 본다
  for(const q of[-1,1]){const X=XF,u=q*18.1,v=2.2;XF={...X,x:X.x+u*X.c+v*X.s,z:X.z-u*X.s+v*X.c,s:X.c,c:-X.s};hall(13,9.4,1.3,3.6,4.3,BL,{nx:5,nz:3,c:IV,f:4,b:4,s:2,yw:1});XF=X;
   step(u,v+7.8,4,1.3,4);B.gr.box(q*13.6,-4,-3.6,4.4,5.3,6,ST,0,3.2);B.kr.wall(q*13.6,1.3,-.55,3.6,3.2,0,0xffffff,kUV(2));B.flat.box(q*13.6,1.3,-3.6,4,3.4,6,IV);roofK(5,6.6,8,1.5,BL,{lo:1})}
  // 깃대: 태극기와 봉황기
  for(const q of[-1,1]){const x=q*8.6;cyl(.08,.12,12,x,0,12.6,0xdfe3e6);B.paint.geo(SPH,x,12.1,12.6,0xd9a83a,.2,.2,.2);B.gr.box(x,-.5,12.6,1.5,.95,1.5,ST,0,3.2)}
  flagKR(-8.6+1.62,10.9,12.6,1);B.flat.box(8.6+1.62,9.9,12.6,3,2,.06,0x0a4a9a);for(const s of[-1,1])for(const e of[-1,1])B.paint.box(8.6+1.62+e*.3,10.6,12.6+s*.05,.36,.7,.03,0xe2b04a);for(const s of[-1,1])B.paint.geo(SPH,8.6+1.62,10.6,12.6+s*.04,0xe2b04a,.2,.3,.03)
 });

 // ── 대정원: 본관 앞 타원 잔디와 그 둘레를 도는 찻길
 {const P=[[9,-159],[39,-123],[43,-107],[39,-75],[28,-55],[11,-34],[-2,-30],[-20,-32],[-35,-48],[-44,-76],[-42,-87],[-36,-121],[-26,-136],[9,-159]];pave(P,4.4,AS,'flat');
  const x=CWX(1),z=CWZ(-103),y=hgt(x,z);for(let i=-13;i<=13;i+=2)for(let j=-11;j<=11;j+=2)if(hypot(i/12,j/10.6)<1)occ[gi(x+i,z+j)]=4;
  later(x,z,0,0,()=>{const n=touch?24:40,f=(t,r)=>{const u=cos(t)*11.4*r,v=sin(t)*10*r;return[u,hgt(x+u,z+v)+.24,v]},c=[0x5f9a3e,0x68a446];for(let k=0;k<5;k++)for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,r=k/5,s=(k+1)/5;B.flat.poly(k?[f(a,s),f(b,s),f(b,r),f(a,r)]:[f(a,s),f(b,s),f(a,0)],[0,1,0],col(c[k%2]))}for(let i=0;i<n;i++){const a=(i+.5)/n*6.2832,p=f(a,1.02);B.flat.box(p[0],p[1]-.3,p[2],.3,.5,72/n,SD,-a)}})}

 // ── 영빈관: 둥근 돌기둥이 둘러싼 2층 연회장
 put(-95,-199,28,23,-.17,()=>{const w=19,d=14,t=1.5,H=8.6;B.gr.box(0,-4,0,w+6,4+t,d+6,ST,0,3.2);B.flat.box(0,t-.14,0,w+6.3,.16,d+6.3,SD);step(0,d/2+2.9,w*.8,t,5);B.lit.box(0,t,0,w-3.2,H,d-3.2,0xe6dcc6);
  for(let f=0;f<2;f++)for(const s of[-1,1]){for(let i=0;i<7;i++){const x=(i-3)*2.2;B.kr.wall(x,t+.3+f*4.2,s*(d/2-1.55),1.7,3.3,s>0?0:PI,0xffffff,kUV(2))}for(let i=0;i<4;i++)B.kr.wall(s*(w/2-1.55),t+.3+f*4.2,(i-1.5)*2.4,1.8,3.3,s*PI/2,0xffffff,kUV(2))}B.flat.box(0,t+4,0,w-1.6,.35,d-1.6,ST);
  const c=(x,z)=>{B.flat.geo(colK,x,t+H/2,z,0xe2dccd,.55,H,.55);B.flat.geo(colK,x,t+.2,z,SD,.8,.4,.8)};for(let i=0;i<6;i++)for(const s of[-1,1])c((i/5-.5)*w,s*d/2);for(let i=1;i<4;i++)for(const s of[-1,1])c(s*w/2,(i/4-.5)*d);
  B.flat.box(0,t+H,0,w+1.4,.9,d+1.4,0xd9d2c2);B.flat.box(0,t+H+.9,0,w+2,.3,d+2,0x2f7f66);roofK(t+H+1.2,w+6.4,d+6.4,5,BL,{gab:1,yw:1});addCol(0,0,w+1,d+1,16);B.glow.flat(0,.2,d/2+5,w,7,0xfff0cf)});
 pave([[-112,-235],[-104,-252],[-102,-275],[-100,-297]],13,0xbfb6a4);

 // ── 여민관 세 동: 3층 사무동
 const off3=(w,d,f,fn)=>()=>{const h=f*3.3;B.flat.box(0,-4,0,w+.8,4.3,d+.8,SD);B.conc.box(0,.3,0,w,h,d,0xe3dccd,0,12);for(let i=0;i<f;i++){for(const[a,l,D]of[[0,w,d],[PI,w,d],[PI/2,d,w],[-PI/2,d,w]]){const n=max(2,Math.round(l/2.1));for(let k=0;k<n;k++){const u=((k+.5)/n-.5)*(l-.8),x=u*cos(a)+(D/2+.04)*sin(a),z=-u*sin(a)+(D/2+.04)*cos(a);B.lit.wall(x,1.1+i*3.3,z,1.25,1.9,a,0xffffff,lUV((k*5+i*3)%4))}}B.flat.box(0,.3+i*3.3+3.02,0,w+.24,.26,d+.24,0xcbc3b2)}B.flat.box(0,h+.3,0,w+.6,.6,d+.6,0xb9b09c);B.flat.box(0,0,d/2+1,3.6,.3,2.2,SD);B.flat.box(0,3.1,d/2+1.1,4,.25,2.4,0xcbc3b2);for(const s of[-1,1])B.flat.box(s*1.7,.3,d/2+2,.24,2.8,.24,IV);addCol(0,0,w,d,h+1);fn&&fn(h)};
 put(178,-235,9,11.5,.14,off3(7.6,10,3,h=>roofK(h+.9,9,11.4,1.6,BL,{lo:1})));put(135,-253,8,14,.14,off3(6.6,12.6,3));put(207,-272,11,12,.14,off3(9.6,10.4,2));
 put(147,-298,9.5,4.5,-.12,()=>{hall(7.4,3.2,.4,2.6,2,BL,{nx:3,nz:2,br:.5,e:2,f:-1,b:-1,s:3,sm:1})}); // 연풍문

 // ── 춘추관: 기자회견장과 북을 단 고루
 put(345,-278,13,10,-.3,()=>{B.flat.box(0,-4,0,12.6,4.4,9.4,SD);B.conc.box(0,.4,0,11.6,5.6,8,IV,0,12);for(let f=0;f<2;f++)for(const s of[-1,1])for(let i=0;i<5;i++)B.lit.wall((i-2)*2.2,1+f*2.7,s*4.04,1.5,1.9,s>0?0:PI,0xffffff,lUV(i%4));B.flat.box(0,6,0,12,.3,8.4,0x2f7f66);roofK(6.3,14.2,10.6,3.4,BL,{gab:1,yw:1});step(0,4.3,4,.4,2);addCol(0,0,12,8.4,9);
  for(const[x,z]of[[-1.3,-1],[1.3,-1],[-1.3,1],[1.3,1]])B.paint.box(x-4.2,6,z+2.6,.24,5.2,.24,BR);roofK(11.2,5,4.4,1.8,BL,{lo:1,sm:1});B.brick.geo(new T.CylinderGeometry(.8,.8,1.2,16).rotateX(PI/2),-4.2,9.7,2.6,0x9a3a2a)});

 // ── 녹지원과 170년 넘은 반송, 상춘재, 침류각
 {const x=CWX(198),z=CWZ(-166),y=hgt(x,z);level(x,z,18,15,0,y);for(let i=-9;i<=9;i+=2)for(let j=-7;j<=7;j+=2)occ[gi(x+i,z+j)]=4;later(x,z,0,y,()=>{const n=26,f=t=>[cos(t)*9*(1+.1*sin(t*3)),.12,sin(t)*7];for(let i=0;i<n;i++)B.flat.poly([f(i/n*6.2832),f((i+1)/n*6.2832),[0,.12,0]],[0,1,0],col(0x62a040));
   // 반송: 밑동에서 여러 갈래로 벌어져 우산처럼 퍼진 소나무
   for(let i=0;i<7;i++){const a=i*.9;B.flat.prism([[-.14,0],[.16,0],[1.5,3.4],[1.3,3.4]],.26,0x7a4a34,0,3,0,-1,a)}for(let i=0;i<(touch?12:26);i++){const a=i*2.4,r=sqrt(i/26)*3.1;B.flat.geo(SPH,3+cos(a)*r,4.5-r*r*.12+hs2(i,3)*.3,-1+sin(a)*r,[0x2f5a34,0x38683c,0x274e2e][i%3],1,.62,1)}addCol(3,-1,1,1,4)})}
 const hanok=(w,d,c,o={})=>()=>{hall(w,d,.8,2.5,2.6,c,{nx:o.nx||5,nz:2,br:.4,e:3,f:2,b:4,s:4,sm:!o.yw,yw:o.yw});step(0,d/2+1.3,2.4,.8,3)};
 put(246,-102,10,7.5,.26,hanok(7.4,4.4,GY1));put(324,-36,7,6,.2,hanok(4.6,3.4,GY1,{nx:3}));

 // ── 관저: ㄱ자 본채와 별채, 삼문인 인수문과 사괴석 담
 put(196,40,21,17,-.16,()=>{hall(14,6,.9,2.9,3.2,BL,{nx:7,nz:3,yw:1});step(0,4.3,3,.9,3);const X=XF;XF={...X,x:X.x+9*X.c+4*X.s,z:X.z-9*X.s+4*X.c,s:X.c,c:-X.s};hall(10,4.6,.9,2.9,2.8,BL,{nx:5,nz:2,yw:1});XF=X;
  wallK(-10.2,2,.6,12,2.2);wallK(-6.6,8,7.4,.6,2.2);wallK(4.4,8,5,.6,2.2);{const X=XF;XF={...X,x:X.x-.4*X.c+8*X.s,z:X.z+.4*X.s+8*X.c};bayK(0,4.4,2.2,2.7,{f:-1,b:-1,s:3,nx:3,nz:1,br:.4,c:BR});roofK(3.2,6.6,4.2,1.7,BL,{gab:1,sm:1});XF=X}});

 // ── 칠궁, 경호처 건물, 무궁화동산
 for(const[X,Y,w,d]of[[-99,-142,6,4],[-131,-142,5,3.6],[-145,-188,8,4]])put(X,Y,w+2,d+2.4,.28,hanok(w-1,d-1,GY1,{nx:3}));
 for(const[X,Y,w,d]of[[-26,-209,13,5],[66,-247,12,5.4],[-18,-283,11,7]])put(X,Y,w,d,.16,off3(w-1,d-1,2));

 // ── 정문과 담장
 const G0=21,gz=-303,gate=(X,Y,w)=>{const x=CWX(X),z=CWZ(Y);for(let i=-w/2;i<=w/2;i+=1.5)for(let j=-2;j<=2;j+=2)occ[gi(x+i,z+j)]=3;later(x,z,0,hgt(x,z),()=>{for(const s of[-1,1]){B.gr.box(s*(w/2+.9),-3,0,1.8,7,1.8,0xe6dfcf,0,3.2);B.flat.box(s*(w/2+.9),4,0,2.3,.4,2.3,SD);B.neon.geo(SPH,s*(w/2+.9),4.85,0,0xfff1cf,.46,.46,.46);addCol(s*(w/2+.9),0,1.8,1.8,5);
    // 활짝 열린 철문: 문살과 봉황 무늬
    for(let i=0;i<9;i++)B.flat.box(s*(w/2-.1),.2,-.5-i*.42,.07,3.2,.07,0x1d2226);for(const y of[.3,1.9,3.3])B.flat.box(s*(w/2-.1),y,-2.3,.1,.12,3.9,0x1d2226);for(const q of[-1,1])B.paint.geo(SPH,s*(w/2-.1)+q*.06,2.4,-2.3,0xd9a83a,.03,.5,.5);addCol(s*(w/2-.1),-2.3,.2,3.9,3.6)}})};
 gate(G0,gz,7.6);pave([[G0,-313],[21,-234],[16,-206],[12,-185],[9,-159]],6.6,AS,'flat');
 pave([[16,-206],[60,-208],[102,-208],[144,-209],[225,-203],[280,-170],[299,-131],[299,-90],[285,-20],[268,14],[235,12]],3.6,AS,'flat');pave([[12,-185],[-20,-185],[-58,-184]],3.6,AS,'flat');pave([[39,-75],[66,-73],[103,-70],[150,-72],[176,-58],[186,-44],[215,-10]],3,SN);pave([[16,-206],[60,-185],[107,-160],[119,-130],[160,-95],[176,-67]],2.4,SN);pave([[267,-206],[300,-245],[318,-262]],3.2,AS,'flat');
 // 담: 사괴석 담장이 땅을 따라 계단처럼 오른다
 const wall=P=>{const q=P.map(([X,Y])=>[CWX(X),CWZ(Y)]);for(let i=1;i<q.length;i++){const[a,b]=[q[i-1],q[i]],l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,Math.round(l/5.5)),ry=atan2(-(b[1]-a[1]),b[0]-a[0]);for(let k=0;k<n;k++){const t=(k+.5)/n,x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t);if(GK[gi(x,z)])continue;for(let o=-.5;o<=.5;o+=.25)occ[gi(x+(b[0]-a[0])/n*o,z+(b[1]-a[1])/n*o)]=3;later(x,z,ry,hgt(x,z),()=>{wallK(0,0,l/n+.04,.8,2.9);addCol(0,0,l/n,.8,3.6)})}}};
 wall([[G0+16.5,gz],[120,gz],[240,gz],[318,gz],[372,gz]]);wall([[372,gz],[374,-200],[374,-120],[372,-40],[366,40]]);wall([[G0-16.5,gz],[-40,gz],[-78,gz]]);wall([[-124,gz],[-184,gz],[-187,-215],[-172,-145],[-185,-50],[-175,20],[-120,50]]);
 // 표지석: 자연석에 이름을 새긴다
 {const x=CWX(G0)+10.5,z=CWZ(gz)+2.6;occ[gi(x,z)]=3;later(x,z,0,hgt(x,z),()=>{B.gr.box(0,-.6,0,5.4,.95,1.8,SD,0,3.2);B.flat.prism([[-2.3,0],[2.2,0],[2.35,1.2],[1.5,2.3],[-.4,2.55],[-1.9,2],[-2.5,1]],1,0xb9b3a6,0,0,.3,-.5);addCol(0,0,5,1.6,3)});plates.push([x,hgt(x,z)+1.65,z+.56,0,'청와대','#26231e'])}
 // 분수대 광장: 봉황과 무궁화를 올린 분수
 {const x=CWX(-98),z=SQZ-26-177,y=hgt(x,z);if(!occ[gi(x,z)]){level(x,z,26,15,0,y);claim(x,z,26,15,0);later(x,z,0,y,()=>{B.walk.flat(0,.14,0,26,15,0xc4bcab,[[0,0],[6,0],[6,4],[0,4]]);const r=(a,h,c,m='gr')=>B[m].geo(new T.CylinderGeometry(a,a,h,28),0,h/2+.1,0,c);r(5.4,.8,ST);B.paint.geo(new T.CylinderGeometry(4.9,4.9,.06,28),0,.95,0,0x3f8fb0);B.gr.geo(new T.CylinderGeometry(1,1.4,2.4,12),0,1.9,0,ST);for(let i=0;i<10;i++){const a=i*.6283;B.neon.box(cos(a)*3.7,.95,sin(a)*3.7,.08,1.5,.08,0xdff4ff)}
   B.paint.geo(SPH,0,3.7,0,0xc99a3a,.7,1,.7);for(const s of[-1,1]){B.paint.prism([[0,0],[2.1,1.5],[1.5,.3],[.5,-.4]].map(v=>[v[0]*s,v[1]]),.16,0xd9a83a,0,0,3.9,0);B.paint.prism([[0,0],[.35,0],[.9,2.4],[.5,2.5]].map(v=>[v[0]*s,v[1]]),.14,0xd9a83a,0,0,4,-.5)}B.paint.geo(SPH,0,5,.35,0xd9a83a,.26,.4,.3);addCol(0,0,10,10,1.2)});LMK.push(['청와대 분수대',x,z])}}
 // 소나무와 숲
 {let n=0;for(let i=0;i<900&&n<(touch?70:170);i++){const X=-180+hs2(i,71)*550,Y=-295+hs2(i,72)*345,x=CWX(X),z=CWZ(Y);if(occ[gi(x,z)]||GK[gi(x,z)]||[[2,0],[-2,0],[0,2],[0,-2]].some(([a,b])=>occ[gi(x+a,z+b)]==3))continue;if(X>-75&&X<62&&Y<-22&&Y>-160)continue;if(Y<-60&&hs2(i,73)<.35&&n>40)continue;tree(x,z,Y>-60?1.15:.85,hs2(i,74)<.6?2:0);n++}
  for(let x=CWX(-235);x<CWX(385);x+=2)for(let z=CWZ(75);z<CWZ(-303);z+=2){const q=gi(x,z);if(!occ[q]&&!GK[q])occ[q]=4}}
 LMK.push(['청와대',CWX(1),CWZ(-103)]);FRT.push(['청와대',CWX(G0),CWZ(gz),24,2,0,hgt(CWX(G0),CWZ(gz))]);
 CROWD.push({x:CWX(1),z:CWZ(-150),s:0,c:1,a:10,b:3,n:touch?6:12},{x:CWX(-98),z:SQZ-26-172,s:0,c:1,a:11,b:3,n:touch?4:8},{x:CWX(21),z:CWZ(-314),s:0,c:1,a:12,b:1.5,n:touch?4:8});
}
