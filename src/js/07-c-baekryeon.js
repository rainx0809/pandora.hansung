
/* ═════ 백련시장 ═════  명지대사거리 건너 가재울로에서 홍제천 쪽으로 내려가는 지붕 시장 */
{const p={x:ND.mjs.x-.745*9,z:ND.mjs.z+.667*9},ox=-.745,oz=.667,ry=atan2(-ox,-oz),L=60,e0=5,C=e0+L/2+1,x=p.x+ox*C,z=p.z+oz*C,Y=4.25,HW=10.2;
 level(x,z,HW*2+1,L+2,ry,Y);claim(x,z,HW*2+1,L+1.5,ry);const Z0=L/2; // 지역 z: 큰길 쪽이 +
 const nm='백련떡집|명지정육점|홍제수산|가재울청과|할매손두부|남도반찬|고소한참기름|왕순대국|서해건어물|언니네떡볶이|백련방앗간|연희꽃집|시장통닭|만두나라|빈대떡할매|이모네김밥|옛날과자|그릇백화점|속옷나라|산들약초|손칼국수|아침채소'.split('|'),kd=[1,2,3,0,1,1,4,5,4,5,4,6,5,5,5,5,4,7,7,4,5,0],cs=['#b3261b','#1f6a43','#1f4f8f','#d2761a','#6a2f7a','#14706f'];
 const sz=5.3,zs=i=>Z0-3.2-i*sz;
 later(x,z,ry,Y,()=>{B.walk.flat(0,.13,0,8.4,L+2,0xbdb4a5,[[0,0],[2.6,0],[2.6,19],[0,19]]);for(let i=0;i<L;i+=2)box(0,.14,-Z0+i+1,.5,.02,1.1,0xe0a93a);
  for(const s of[-1,1])for(let i=0;i<11;i++){const n=i*2+(s>0?1:0),b=zs(i),k=kd[n],h=3.4+[3.2,6.2,3.2,0,6.2,3.2][(n*5+i)%6],c=[0xa4553e,0xc9bfa9,0xb56a4a,0xd8d2c4,0x8f4a38][(n*3+i)%5];
   box(s*7.1,-2,b,6.2,5.4,sz-.06,0xcfc8ba);if(h>4)B[n%3?'brick':'conc'].box(s*7.3,3.4,b,5.7,h-3.4,sz-.1,c,0,12);box(s*7.3,h,b,6,.5,sz,0x9a9488);if(n%4==0)B.flat.geo(CYL,s*8.4,h+1,b,0x3a7fc0,.7,.6,.7);
   // 가게 안: 밝은 벽과 선반
   B.neon.wall(s*3.98,.2,b,sz-.5,2.5,-s*PI/2,[0xffe9c4,0xfff3dc,0xffe0cc,0xeaf6ff][n%4]);for(let t=0;t<3;t++){box(s*3.9,.7+t*.7,b,.16,.06,sz-.9,0x8a6a48);for(let m=0;m<5;m++)box(s*3.88,.76+t*.7,b-1.8+m*.9,.14,.26+hs2(n,m+t)*.2,.5,[0xc8503a,0xe0b04a,0x5a8a4a,0x4a6fa0,0xe9e2d2][(m+t+n)%5])}
   for(const q of[-1,1])box(s*3.85,0,b+q*(sz/2-.1),.5,3.4,.22,0xe4ded0);
   // 줄무늬 차양
   for(let t=0;t<6;t++){const a=b-sz/2+.1+(t+.5)*(sz-.2)/6,w=(sz-.2)/6;sub(s*3.3,a,0,()=>side([[-.75*s,2.35],[.75*s,2.8],[.75*s,2.86],[-.75*s,2.41]],w,t%2?0xf3efe6:[0xc8402f,0x2f7f58,0x2f5f9a,0xd9912c][n%4]))}
   // 진열대와 물건
   const x0=s*3.05;if(k!=5||i%2){box(x0,.13,b,1.3,.68,sz-1.1,k==3?0x8fb6c8:k==2?0xd9dde0:0x9a7248);if(k==2)B.glassB.box(x0,.8,b,1.1,.6,sz-1.3,0xc8dde4,0,12);const nn=touch?8:k==4?16:22;for(let m=0;m<nn;m++){const u=m%2?.28:-.28,w=b-sz/2+.95+(floor(m/2)+.5)*(sz-1.9)/(nn/2),o=hs2(m,n);
      if(k==0||k==6)B.flat.geo(SPH,x0+u+o*.1,.93,w,k==6?[0xe8507a,0xf2c83a,0xffffff,0xb060d0][m%4]:[0xe8502e,0x5aa845,0xf4c430,0x7a3f8a,0xe88b2e][(m/6|0)%5],.2,k==6?.34:.17,.2);
      else if(k==1)box(x0+u,.81,w,.42,.13,.3,[0xf2ece0,0xe6a0b4,0x7a9a5a,0x4a3a30,0xf0d9a0][(m/4|0)%5]);
      else if(k==2)box(x0+u,.84,w,.42,.16,.34,m%3?0xc2413f:0xe7b4ac);
      else if(k==3)B.paint.geo(SPH,x0+u,.87,w,[0x9fb0ba,0xd98a7a,0x6f8796][m%3],.3,.07,.1);
      else if(k==7)B.paint.geo(CYL,x0+u,.95,w,[0xe9edf0,0xc8503a,0x8fb0c4][m%3],.17,.14+o*.12,.17);
      else if(k==4)B.flat.geo(CYL,x0+u,.95,w,[0x9a6a3a,0xd9b06a,0x5f3a22,0xb8452f][m%4],.2,.15,.2);
      else B.flat.geo(CYL,x0+u,.86,w,[0xd8402a,0xe8a53a,0xb5622f][m%3],.2,.06,.2)}addCol(x0,b,1.3,sz-1,1)}
   else{cyl(.5,.5,.06,x0,.72,b,0xb9bec2);box(x0,.13,b,.1,.6,.1,0x6a7074);for(const q of[-1,1])cyl(.2,.2,.42,x0,.13,b+q*.85,0xc8402f);addCol(x0,b,.9,.9,1)}
   addCol(s*7.1,b,6.4,sz,h+1)}
  // 지붕 뼈대와 등
  for(let i=0;i<=12;i++){const b=-Z0+i*5;for(const s of[-1,1])box(s*3.72,0,b,.22,5.2,.22,0x3f6a8a);let o=null;for(let k=0;k<=8;k++){const a=k/8*PI,v=[cos(a)*3.9,5.1+sin(a)*2.3];if(o)beam(v[0],v[1],o[0],o[1],.14,.16,0x3f6a8a,b);o=v}box(0,5.1,b,7.6,.08,.08,0x3f6a8a);if(i<12){B.neon.box(-1.1,4.95,b+2.5,.14,.08,2.6,0xfff4dc);B.neon.box(1.1,4.95,b+2.5,.14,.08,2.6,0xfff4dc);B.glow.flat(0,.3,b+2.5,8,7,0xffe2b0)}}
  for(const s of[-1,1])for(const y of[5.1,6.6])box(s*(y>6?2.95:3.9),y,0,.12,.12,L,0x3f6a8a);
  // 만국기 대신 청사초롱
  for(let i=0;i<11;i++)for(const s of[-1,1]){const b=-Z0+5+i*5;B.neon.box(s*2.2,4.1,b,.34,.34,.34,0xe2482f);B.neon.box(s*2.2,3.8,b,.34,.3,.34,0x3a6fd8);box(s*2.2,4.44,b,.03,.65,.03,0x2a2a2a)}
  // 두 입구의 문
  for(const s of[1,-1]){const b=s*(Z0+.5);for(const q of[-1,1]){box(q*4.4,-1,b,.9,8.6,.9,0xb83a2c);box(q*4.4,0,b,1.1,.9,1.1,0x8f8a80);addCol(q*4.4,b,1,1,8)}box(0,5.6,b,10.6,2.3,.7,0x1f5a46);box(0,7.9,b,11.4,.4,1.3,0x3a4046);box(0,5.35,b,10.8,.25,.9,0xe0b04a);for(let k=0;k<4;k++)side([[-5.7+k*.55,8.3+k*.28],[5.7-k*.55,8.3+k*.28],[5.2-k*.55,8.58+k*.28],[-5.2+k*.55,8.58+k*.28]],1.7-k*.3,0x3a4046,0,0,b);for(const q of[-1,1])B.neon.box(q*5,5.75,b,.12,2,.78,0xffc85a)}
  for(const[a,b]of[[-1.7,-16],[1.7,8]])box(a,.14,b,.02,.02,.02,0)});
 setP(x,Y,z,ry);for(const s of[1,-1]){const[a,b]=xw(0,s*(Z0+.92));BIG.push([a,Y+6.75,b,ry+(s>0?0:PI),'백련시장','#fff2cf',8.4])}
 const S=(i,s,t,pr,h)=>{const[a,b]=xw(s*2.1,zs(i));STAL.push([a,b,`${t} (₩${pr.toLocaleString()}, 체력 ${h})`,pr,h])};S(3,1,'순대국 한 그릇',9000,75);S(4,1,'떡볶이 한 접시',4500,45);S(6,-1,'시장통닭 반 마리',8000,70);S(7,-1,'녹두빈대떡',6000,55);S(10,-1,'손칼국수',7000,65);S(0,-1,'갓 뽑은 가래떡',3000,30);
 CROWD.push({x,z,s:sin(ry),c:cos(ry),a:L/2-2,b:1.7,n:touch?9:20});LMK.push(['백련시장',...xw(0,Z0-2)]);
 // 간판: 그림 한 장에 모두 그려 붙인다
 {const t=tex(cv(1024,1024,g=>{g.textAlign='center';g.textBaseline='middle';nm.forEach((n,i)=>{const X=i%2*512,W=floor(i/2)*92;g.fillStyle=i%5==2?'#f6efdc':cs[i%6];g.fillRect(X,W,512,92);g.fillStyle=i%5==2?'#b3261b':'#fff';g.font=`900 58px ${FONT}`;g.fillText(n,X+256,W+48,400)})})),P=[],U=[],I=[],add=(c,u)=>{const o=P.length/3;for(const[a,b,d]of c){const[m,n]=xw(a,d);P.push(m,Y+b,n)}U.push(...u);I.push(o,o+1,o+2,o,o+2,o+3)};
  nm.forEach((n,k)=>{const s=k%2?1:-1,b=zs(k>>1),u=k%2*.5,v=1-floor(k/2)*92/1024,w=v-91/1024,a=s*3.62,q=s*-1*(sz/2-.25);const uv=[u+.5,w,u,w,u,v,u+.5,v];add([[a,2.95,b-q*1],[a,2.95,b+q],[a,3.85,b+q],[a,3.85,b-q]].map(c=>c),uv)});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshBasicMaterial({map:t,side:T.DoubleSide}));scene.add(m);chunks.push({g:m,x,z,r:200});
  // 비치는 지붕
  const A=[],N=[];for(let k=0;k<8;k++){const a=k/8*PI,b=(k+1)/8*PI;for(const[t,d]of[[a,-Z0],[b,-Z0],[b,Z0],[a,-Z0],[b,Z0],[a,Z0]]){const[m,n]=xw(cos(t)*3.98,d);A.push(m,Y+5.16+sin(t)*2.36,n);N.push(0,1,0)}}const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(A,3));h.setAttribute('normal',new T.Float32BufferAttribute(N,3));const rf=new T.Mesh(h,M({color:0xcfe6ee,transparent:true,opacity:.42,roughness:.4,side:T.DoubleSide,depthWrite:false}));scene.add(rf);chunks.push({g:rf,x,z,r:320})}
 XF=null}
