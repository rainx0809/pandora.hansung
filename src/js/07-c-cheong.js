
/* ═════ 청계천 그림 ═════  (07-buildings.js의 블록이 이어진다) 자리와 높이는 06c-cheong.js */
{const{q,T:TT,G,F,pt}=CGR,st=0xc9c3b6,sd=0x9f988a,wd=CGB;
 const P3=(i,o,y)=>{const[x,z]=pt(i,o);return[x,y,z]},quad=(m,i,j,o0,o1,ya,yb,c,uv)=>B[m].poly([P3(i,o0,ya),P3(i,o1,ya),P3(j,o1,yb),P3(j,o0,yb)],[0,1,0],col(c),uv),
  up=(m,i,j,o,a0,a1,b0,b1,s,c,uv)=>{const nx=TT[i][1]*s,nz=-TT[i][0]*s;B[m].poly([P3(i,o,a0),P3(j,o,b0),P3(j,o,b1),P3(i,o,a1)],[nx,0,nz],col(c),uv)}; // s=1: 북쪽(o가 줄어드는 쪽)을 본다
 const at0=(i,y,fn)=>{const[x,z]=q[i];later(x,z,atan2(-TT[i][1],TT[i][0]),y,fn)}; // 지역 좌표 x: 흐름 방향, z: 남쪽
 const gap=(i,s)=>CGS.some(([k,t,d])=>t==s&&(i-k)*d>-3.6&&(i-k)*d<.6)||CGX.some(([k])=>abs(i-k)<1.7),stair=(i,s)=>CGS.some(([k,t,d])=>t==s&&(i-k)*d>=-3.6&&(i-k)*d<=11.4);
 // 충돌: 벽과 난간
 const cw=(i,j,o,w,y,h,lo)=>{const a=pt(i,o),b=pt(j,o);setP((a[0]+b[0])/2,y,(a[1]+b[1])/2,atan2(-(b[1]-a[1]),b[0]-a[0]));colUp=lo?1:0;addCol(0,0,hypot(b[0]-a[0],b[1]-a[1])+.6,w,h);colUp=0;XF=null};
 for(const[a,b]of CGR){
  for(const[i,d]of[[a,-1],[b,1]]){const p=pt(i,0);setP(p[0],F[i],p[1],atan2(-TT[i][1],TT[i][0]));addCol(d*.9,0,1.6,2*wd,G[i]-F[i]+1.1);XF=null}
  for(let i=a;i<b;i+=3){const j=min(b,i+3);for(const s of[-1,1]){cw(i,j,s*10.3,1.5,F[i],G[i]-F[i]-.7);let g=0;for(let k=i;k<=j;k++)if(gap(k,s))g=1;if(!g)cw(i,j,s*10.35,2.3,G[i],1.05)}}
  for(let i=a;i<b;i+=12){const j=min(b,i+12);at0(floor((i+j)/2),0,()=>{XF=null;chunk(...q[floor((i+j)/2)]);for(let k=i;k<j;k+=2){const l=min(j,k+2),f=F[k],e=F[l],g=G[k],h=G[l],u=k*.62,v=l*.62;
    // 물과 자갈 바닥, 돌 산책로
    quad('paint',k,l,-3.3,3.3,f-.02,e-.02,0x2c6068);
    for(const s of[-1,1]){quad('flat',k,l,s*3.3,s*4.1,f+.02,e+.02,0x6f6a5c);quad('walk',k,l,s*4,s*9.2,f+.1,e+.1,0xb7b0a1,[[u/2,0],[u/2,1.7],[v/2,1.7],[v/2,0]]);
     up('gr',k,l,s*9.1,f-.6,g-.5,e-.6,h-.5,s,0xd3d0c8,[[u,0],[v,0],[v,1.7],[u,1.7]]);
     const gp=gap(k+1,s);if(!gp){up('gr',k,l,s*9,g-.5,g+.62,h-.5,h+.62,s,0xe6e2d8,[[u,0],[v,0],[v,.35],[u,.35]]);up('flat',k,l,s*wd,g-.2,g+.62,h-.2,h+.62,-s,st);quad('flat',k,l,s*9,s*9.5,g+.62,h+.62,st);quad('flat',k,l,s*(wd-.4),s*wd,g+.62,h+.62,st);quad('flat',k,l,s*9.5,s*(wd-.4),g+.55,h+.55,0x4f7a3a)}else quad('walk',k,l,s*9,s*wd,g+.05,h+.05,0xcfc8ba,[[u/2,0],[u/2,.8],[v/2,.8],[v/2,0]]);
     // 윗길: 청계천로
     for(const[o0,o1,c]of[[wd,14.6,0xbfb8aa],[14.6,18,0x5a5c5f],[18,21.4,0x5a5c5f]]){const A=pt(k,s*o0),D=pt(l,s*o1),M=pt(k,s*o1),N=pt(l,s*o0);if([A,D,M,N].some(p=>GK[gi(...p)]))continue;const H=p=>max(hgt(...p),terr(...p))+.1;B[c==0x5a5c5f?'flat':'walk'].poly([[A[0],o0==wd?g+.05:H(A),A[1]],[M[0],H(M),M[1]],[D[0],H(D),D[1]],[N[0],o0==wd?h+.05:H(N),N[1]]],[0,1,0],col(c),[[u/2,0],[u/2,1],[v/2,1],[v/2,0]])}
     // 벽 밑 등불과 풀
     if(k%8==0)up('neon',k,l,s*9.02,f+.35,f+.5,e+.35,e+.5,s,0xffcf8a);
     if(!touch||k%4==0)for(let n=0;n<3;n++){const r=hs2(k*1.3+n,s*7+n*3),[x,z]=pt(k,s*(3.4+r*.9));B.flat.box(x,f,z,.07,.5+r*1.1,.4,[0x5f8a3a,0x7f9a4a,0x4f7a34][n],r*6);if(r>.8)B.flat.geo(SPH,x,f+1.2,z,0xd9c9a0,.08,.22,.08)}
     if(hs2(k,s)>.72){const[x,z]=pt(k,s*3.7);B.flat.geo(SPH,x,f+.1,z,0x8c867a,.5+hs2(s,k)*.5,.35,.45)}
     if(!gp&&!touch&&k%4==0){const[x,z]=pt(k,s*10.3);B.flat.geo(SPH,x,g+.8,z,[0x4f7a3a,0x5f8c44,0xc77f9f,0xd8b85a][k/4%4],.7,.45,.7)}}
    // 물결 빛
    if(k%6==0){const[x,z]=pt(k,(hs2(k,5)-.5)*4);B.paint.box(x,f-.01,z,.12,.03,1.5,0x86aab0,hs2(k,9))}}})}
  // 큰길 밑으로 들어가는 무지개 굴
  for(const[i,d]of[[a,-1],[b,1]])if(d>0||a!=CGR[0][0])later(q[i][0],q[i][1],atan2(-TT[i][0]*d,-TT[i][1]*d),F[i],()=>{const h=G[i]-F[i];B.gr.box(0,-1,-.9,2*wd+1,h+1.7,1.2,0xd9d5ca,0,3.2);box(0,h+.7,-.9,2*wd+1.4,.3,1.6,st);for(const[x,w]of[[0,6.4],[-6.4,4.2],[6.4,4.2]]){const p=[[-w/2,0],[w/2,0]];for(let k=0;k<=10;k++){const t=k/10*PI;p.push([cos(t)*w/2,h*.42+sin(t)*min(w/2,h*.44)])}B.flat.poly(p.map(p=>[x+p[0],p[1],-.24]),[0,0,1],col(0x101315));for(let k=0;k<10;k++){const t=(k+.5)/10*PI;sub(x+cos(t)*(w/2+.2),-.2,0,()=>box(0,h*.42+sin(t)*min(w/2,h*.44),0,.42,.42,.2,st))}}for(const s of[-1,1])B.neon.box(s*3.7,h*.5,-.2,.25,.4,.2,0xffd9a0);box(0,h-.1,-6.8,2*wd+1,.4,11,0x77726a)})}
 // 계단
 for(const[i,s,d]of CGS)later(...pt(i+d*5,s*7.2),atan2(-TT[i][1]*d,TT[i][0]*d),F[i],()=>{const h=G[i]-F[i],z=0,n=touch?9:18;for(let k=0;k<n;k++){const u=-5+(k+.5)*11/n;B.gr.box(u,-.5,z,11/n+.02,h*(1-(k+.5)/n)+.55,3.9,0xe0dcd2,0,3.2)}B.gr.box(-6.7,-.5,z,3.4,h+.52,3.9,0xe0dcd2,0,3.2);const S=-s*d;for(let k=0;k<=6;k++){const u=-8+k*2.3,y=h*(1-clamp((u+5)/11,0,1));B.flat.box(u,y,S*1.9,.09,1.05,.09,0x3a3f43)}side([[-8.2,h+1],[-5,h+1],[6,1],[6,1.1],[-5,h+1.1],[-8.2,h+1.1]],.09,0x3a3f43,0,0,S*1.9)}),(()=>{for(let k=-3;k<11;k+=2){const n=i+d*k,m=i+d*(k+2);if(n<0||m<0||!q[n]||!q[m])continue;cw(min(n,m),max(n,m),s*5.1,.35,F[i],(k<0?G[i]-F[i]:(G[i]-F[i])*(1-k/11))+1)}{const p=pt(i-d*3.9|0,s*7.2);const n=max(0,i-d*4);setP(...[pt(n,s*7)[0],F[i],pt(n,s*7)[1]],atan2(-TT[i][1],TT[i][0]));addCol(0,0,.5,4.4,G[i]-F[i]+1);XF=null}})();
 // 건너는 다리: 돌 무지개다리, 나무다리, 수표교처럼 기둥이 받친 돌다리
 for(const[i,k]of CGX){at0(i,G[i],()=>{const h=G[i]-F[i],Y=o=>.2+.5*cos(clamp(o/12,-1,1)*PI/2),c=[0xd2ccbe,0xa67a4e,0xc4beb0][k],n=12;for(let j=0;j<n;j++){const a=-12+j*2,m=a+1;sub(0,m,0,()=>{B[k==1?'flat':'gr'].box(0,Y(m)-.42,0,5.2,.46,2.06,c,0,k==1?0:3.2);if(k==1&&!touch)for(let e=0;e<4;e++)box(0,Y(m)+.04,-.75+e*.5,5.1,.03,.05,0x7a5636)})}
   for(const s of[-1,1]){for(let j=0;j<=8;j++){const z=-11.6+j*2.9;box(s*2.45,Y(z),z,.3,1.15,.3,k==1?0x7a5232:st);if(k!=1)B.flat.geo(SPH,s*2.45,Y(z)+1.3,z,st,.2,.24,.2)}for(const y of k==1?[.5,1]:[.55,.95])for(let j=0;j<8;j++){const z=-11.6+j*2.9;box(s*2.45,Y(z+1.4)+y,z+1.45,.14,.14,2.9,k==1?0x8a6040:sd)}B.neon.box(s*2.62,-.15,0,.05,.08,17,0xffd9a0)}
   if(k==0){for(const s of[-1,1])for(let j=0;j<12;j++){const t=(j+.5)/12*PI;sub(s*2.3,cos(t)*7.6,0,()=>B.gr.box(0,-h+.6+sin(t)*(h-1.3),0,.8,.9,2.2,0xd9d5ca,0,3.2))}}
   else for(const z of[-5.4,0,5.4])for(const x of[-1.8,1.8]){box(x,-h-.4,z*.72,.8,h+.3,.8,k==1?0x6f4a2e:0xb7b0a2);if(!touch)box(x,-h,z*.72,1.2,.4,1.2,0x8f887a)}});
  const p=pt(i,0);for(const s of[-1,1]){const a=pt(i,0);setP(a[0],G[i],a[1],atan2(-TT[i][1],TT[i][0]));colUp=1;addCol(s*2.75,0,.3,24,1.8);colUp=0;XF=null}}
 // 징검다리, 물고기 조형, 버드나무
 for(const[a,b]of CGR){for(let i=a+12;i<b-8;i+=30)if(!CGX.some(([k])=>abs(k-i)<5))at0(i,F[i],()=>{for(let k=-3;k<=3;k++)B.gr.box(hs2(k,i)*.3,-.4,k*1.05,1.1,.72,.72,0xe2ded4,hs2(i,k)*.3,3.2)});
  for(let i=a+8;i<b-6;i+=touch?26:13)for(const s of[-1,1])if(!stair(i,s)&&!CGX.some(([k])=>abs(k-i)<6)){const n=(i/13|0)+s;if(n%3==0){const[x,z]=pt(i,s*7.9);tree(x,z,.5,1,0)}else{const[x,z]=pt(i,s*13.6);if(!GK[gi(x,z)])tree(x,z,.85,n%2?1:3,1)}}
  CROWD.push(...[.25,.7].map(t=>{const i=floor(lerp(a,b,t)),p=pt(i,6.6);return{x:p[0],z:p[1],s:-TT[i][1],c:TT[i][0],a:min(18,(b-a)*.5),b:1.2,n:touch?4:7}}))}
 // 정조 반차도: 벽을 따라 이어지는 행렬 그림 타일
 {const R=CGR[0],a=R[0]+30,b=min(R[1]-4,a+46);for(let i=a;i<b;i+=2)if(!stair(i,-1)&&!stair(i+2,-1)){const s=-1,f=F[i]+1,g=F[i+2]+1;at0(i,0,()=>{XF=null;chunk(...q[i]);up('paint',i,i+2,-9.04,f,f+2.6,g,g+2.6,-1,0xd8cba6);for(let k=0;k<4;k++){const w=hs2(i,k),t=k/4*2,L=(o,y,c,w,h)=>{const p=q[i],n=pt(i,-8.98),x=n[0]+TT[i][0]*t,z=n[1]+TT[i][1]*t;B.paint.box(x,y,z,w,h,.05,c,atan2(-TT[i][1],TT[i][0]))};L(0,f+.35+(k%2)*1.05,[0xa8352a,0x2f5f8a,0x3f7a4a,0xc99a3a][(i/2+k)%4],.34,.55);L(0,f+.92+(k%2)*1.05,0x2a2420,.24,.2);if(w>.6)L(0,f+.2+(k%2)*1.05,0x6a4a34,.6,.22)}for(const y of[-.12,2.6])up('flat',i,i+2,-9,f+y,f+y+.14,g+y,g+y+.14,-1,0x6f6656)})}}
 // 청계광장: 물길 머리의 폭포와 소라 모양 스프링
 {const i=CGR[0][0],[x,z]=q[i],ry=atan2(-TT[i][1],TT[i][0]),g=G[i];
  later(x,z,ry,g,()=>{const h=g-F[i];B.gr.box(-1.6,-h-1,0,1.2,h+1.7,2*wd,0xd9d5ca,0,3.2);box(-1.6,.7,0,1.5,.25,2*wd,st);for(let k=0;k<5;k++){box(-.6+k*.55,-h-.3,0,1,h-.2-k*h/5.2,10,[0x9a9385,0xaaa395][k%2]);B.paint.wall(-.05+k*.55,-h-.3,0,9.4,h-.2-k*h/5.2,PI/2,0x7fb0bf);B.neon.box(-.02+k*.55,h*0-.55-k*h/5.2,0,.06,.06,9.4,0x9fe8ff)}
   B.walk.flat(-12.5,.16,0,22,25,0xcfc8ba,[[0,0],[7,0],[7,8],[0,8]]);box(-5.5,.05,0,9,.5,4,0xb3ac9d);B.paint.flat(-5.5,.57,0,8.2,3.2,0x3a7f92);cyl(3.4,3.8,.7,-15.5,0,0,0xb9b2a6,'flat',28);
   const n=touch?60:150;for(let k=0;k<n;k++){const t=k/n,a=t*PI*7,r=2.5*(1-t)**.8+.12;B.paint.box(-15.5+cos(a)*r,.7+t*14,sin(a)*r,.95*(1-t)+.14,.62,.95*(1-t)+.14,floor(t*n/ (n/14))%2?0xd8362f:0x2f5fc0,-a)}
   for(const[a,b]of[[-20,9],[-20,-9],[-10,10.5],[-10,-10.5]]){box(a,0,b,3,.5,1,0xa9a294);B.flat.geo(SPH,a,.9,b,0x5f8c44,1.4,.6,.6)}B.glow.flat(-8,.3,0,26,18,0x8fd8ff)});
  setP(x,g,z,ry);addCol(-15.5,0,6,6,15);LMK.push(['청계광장',...xw(-12,0)]);const w=xw(-12,0);XF=null;CROWD.push({x:w[0],z:w[1],s:0,c:1,a:8,b:9,n:9});
  for(let a=-24;a<-1;a+=1)for(let b=-13;b<=13;b+=1){setP(x,g,z,ry);const k=gi(...xw(a,b));XF=null;if(!GK[k]){occ[k]=3;GY[k]=lerp(GY[k],g,ss(-24,-19,a))}}}
 {const l=CGX[1]||CGX[0];if(l)LMK.push(['청계천 돌다리',...pt(l[0],0)])}}
