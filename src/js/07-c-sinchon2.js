/* ───────── 연세대 앞 굴다리와 모두의 거리 ─────────  (07-buildings.js의 블록이 이어진다)
   담쟁이로 덮인 경의선 둑과 짙은 철교, 비스듬한 콘크리트 날개벽, 정문 앞 넓은 횡단보도(사용자가 준 사진).
   굴다리를 지나면 보도와 차도를 한 면으로 깐 보행 거리(연세로)가 신촌로터리까지 이어진다.
   철길 쪽은 (s, o): s는 GYE를 따라 동쪽, o + 가 남쪽. 거리 쪽은 (t, v): t는 로터리에서 정문 쪽, v + 가 동쪽 */
{const r=RAILS.find(r=>r.ge),e=GYE,y0=E.find(e=>e.nm=='연세로'),P=(s,o,y)=>{const p=off(e,s,o);return[p[0],y,p[1]]},V2=(t,v)=>off(y0,t,v).slice(0,2),
  // 철길과 거리가 만나는 곳
  [sX,tX]=(()=>{let b=[0,0],d=1e9;for(let t=0;t<y0.L;t++){const p=at(y0,t);e.q.forEach((q,i)=>{const k=hypot(q[0]-p.x,q[1]-p.z);if(k<d){d=k;b=[i*e.ds,t]}})}return b})(),
  HW=12.6,GR=[0x2c4a1a,0x35561f,0x264216,0x3f6326,0x223b14],ON=14,OS=8.5,RK=new T.SphereGeometry(1,6,4),
  gp=(s,o)=>{const p=P(s,o,0);return hgt(p[0],p[2])},road=(s,o)=>{const p=P(s,o,0);return GK[gi(p[0],p[2])]},
  poly=(v,n,c,m='flat',uv)=>{chunk(v[0][0],v[0][2]);B[m].poly(v,n,col(c),uv)};
 // ── 담쟁이 둑 ── 굴다리에서 동쪽과 서쪽으로
 for(const d of[-1,1]){let far=0,ON,OS;for([ON,OS]of[[14,8.5],[11,8],[8.5,7.5],[6.5,7]]){far=0;for(let k=HW+4;k<125;k+=2){let ok=1;for(const o of[-ON-.6,-5,0,5,OS+.6])if(road(sX+d*k,o))ok=0;if(!ok)break;far=k}if(far>62)break}far-=1;const sE=o=>HW+max(0,abs(o)-4.6)*.8,hT=k=>1-ss(far-14,far,k);
  const Yt=(k,o)=>{const s=sX+d*k,lim=o<0?ON:OS,a=clamp((abs(o)-4.4)/(lim-4.4),0,1),g=gp(s,o),top=r.Y(s)-.7;return lerp(top,g+1.5,a)*hT(k)+(g+.1)*(1-hT(k))};
  for(const q of[-1,1]){const lim=q<0?ON:OS,R=[4.2,4.2+(lim-4.2)*.3,4.2+(lim-4.2)*.65,lim],n=touch?10:22;
   for(let j=0;j<3;j++)for(let i=0;i<n;i++){const pt=(a,o)=>{const k=lerp(sE(o),far,a/n);return P(sX+d*k,q*o,Yt(k,q*o)+hs2(a*7+o*13,d+3)*.3)},A=pt(i,R[j]),b=pt(i+1,R[j]),c=pt(i+1,R[j+1]),e0=pt(i,R[j+1]),u=[b[0]-A[0],b[1]-A[1],b[2]-A[2]],w=[e0[0]-A[0],e0[1]-A[1],e0[2]-A[2]];let N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=hypot(...N)||1;N=N.map(v=>v/l*(N[1]<0?-1:1));poly([A,b,c,e0],N,GR[floor(hs2(i+j*31,q+d*3+5)*5)]);
     // 담쟁이 덤불
     for(let z=0;z<(touch?2:7);z++){const f=hs2(i*9+z,j+d),h=hs2(i*5+z*3,j*7+q+2),x=[0,1,2].map(m=>lerp(lerp(A[m],b[m],f),lerp(e0[m],c[m],f),h)),m=.45+hs2(z+i,j+9)*.75;B.flat.geo(RK,x[0],x[1]+.1,x[2],GR[floor(hs2(i+z*17,j+d+7)*5)],m*1.25,m*.6,m*1.1)}}
   // 밑단 돌벽
   for(let k=sE(lim);k<far;k+=4){const k1=min(k+4,far),g=min(gp(sX+d*k,q*lim),gp(sX+d*k1,q*lim))-.6,A=P(sX+d*k,q*lim,g),b=P(sX+d*k1,q*lim,g),p=at(e,sX+d*k),N=[-p.tz*q,0,p.tx*q];poly([A,b,[b[0],Yt(k1,q*lim)+.2,b[2]],[A[0],Yt(k,q*lim)+.2,A[2]]],N,0xa8a498,'gr',[[k/3,0],[k1/3,0],[k1/3,.8],[k/3,.8]])}
   // 날개벽: 굴다리에서 바깥으로 벌어지며 낮아진다
   {const n=5;for(let i=0;i<n;i++){const o0=lerp(4.2,lim,i/n),o1=lerp(4.2,lim,(i+1)/n),a=sE(o0)-.35,b=sE(o1)-.35,g=min(gp(sX+d*a,q*o0),gp(sX+d*b,q*o1))-.5,A=P(sX+d*a,q*o0,g),C=P(sX+d*b,q*o1,g),t0=Yt(a+.4,q*o0)+.5,t1=Yt(b+.4,q*o1)+.5,p=at(e,sX),N=[-d*p.tx*.78+q*-p.tz*.62,0,-d*p.tz*.78+q*p.tx*.62],l=hypot(o1-o0,b-a);poly([A,C,[C[0],t1,C[2]],[A[0],t0,A[2]]],N,i%2?0xb3b0a8:0xaaa79f,'conc',[[i,0],[i+1,0],[i+1,(t1-g)/4],[i,(t0-g)/4]]);
     const M=[(A[0]+C[0])/2,(A[2]+C[2])/2];setP(M[0],max(t0,t1)-.1,M[1],atan2(C[0]-A[0],C[2]-A[2]));B.flat.box(0,-.1,0,.5,.22,l+.1,0xc4c1b8);XF=null;if(i<3)for(let z=0;z<(touch?1:3);z++){const f=hs2(i+z*3,q+d+8),x=lerp(A[0],C[0],f),zz=lerp(A[2],C[2],f);for(let m=0;m<2+hs2(z,i+d)*4;m++)B.flat.geo(RK,x+N[0]*.1,lerp(t0,t1,f)-m*.8,zz+N[2]*.1,GR[(z+m)%5],.55,.55,.55)}}}}
  // 굴다리 안쪽 벽과 난간
  {const A=P(sX+d*HW-.0,-4.3,0),b=P(sX+d*HW,4.3,0),g=min(gp(sX+d*HW,-4),gp(sX+d*HW,4))-.5,tp=r.Y(sX)-2.3,p=at(e,sX);poly([[A[0],g,A[2]],[b[0],g,b[2]],[b[0],tp,b[2]],[A[0],tp,A[2]]],[-d*p.tx,0,-d*p.tz],0xa39f96,'conc',[[0,0],[2,0],[2,1.4],[0,1.4]])}
  // 충돌체와 자리
  for(let k=HW;k<far;k+=6){const k1=min(far,k+6),s=sX+d*(k+k1)/2,p=at(e,s),w=off(e,s,(OS-ON)/2);setP(w[0],gp(s,0)-1,w[1],atan2(p.tx,p.tz));addCol(0,0,ON+OS,k1-k+.2,(r.Y(s)-gp(s,0))*hT(k)+1.5);XF=null}
  for(let k=HW;k<far+1;k+=1)for(let o=-ON-.5;o<=OS+.5;o++){if(k<sE(o)-.5)continue;const p=P(sX+d*k,o,0),c=gi(p[0],p[2]);if(!GK[c])occ[c]=1}
  for(let k=HW;k<HW+10;k++)for(let o=-ON;o<=OS;o++)if(k<sE(o)){const p=P(sX+d*k,o,0),c=gi(p[0],p[2]);if(!GK[c]&&!occ[c])occ[c]=3}}
 // ── 짙은 철교 ──
 {const p=at(e,sX),Y=r.Y(sX),l=HW*2+.6;setP(p.x,Y,p.z,atan2(p.tx,p.tz));for(const q of[-1,1]){B.paint.box(q*4.25,-2.75,0,.18,2.5,l,0x2f3733);for(const y of[-2.8,-.35])B.flat.box(q*4.35,y,0,.5,.16,l,0x252b28);for(let i=0;i<=14;i++)B.flat.box(q*4.38,-2.7,-l/2+i*l/14,.2,2.35,.12,0x252b28);for(let i=0;i<=14;i++)B.flat.box(q*4.5,-.2,-l/2+i*l/14,.07,1.3,.07,0x4c5a50);for(const y of[.4,1.05])B.flat.box(q*4.5,y,0,.06,.06,l,0x4c5a50)}
  for(const x of[-2.6,0,2.6])B.flat.box(x,-3.1,0,.5,.8,l,0x2a302d);for(let i=0;i<9;i++)B.flat.box(0,-2.9,-l/2+(i+.5)*l/9,8.2,.5,.25,0x2a302d);for(const x of[-2.4,2.4])B.neon.box(x,-3.2,0,.2,.07,l*.7,0xffe9c0);XF=null;
  for(const q of[-1,1]){const w=off(e,sX,q*4.62);BIG.push([w[0],Y-1.5,w[1],atan2(-p.tz*q,p.tx*q),q<0?'신촌 모두의 거리':'연세대학교 앞','#ffffffff',9])}
  // 차도와 보도 사이 기둥
  for(const d of[-1,1])for(const o of[-3,3]){const w=P(sX+d*9.9,o,0);if(GK[gi(w[0],w[2])]==2)continue;const g=hgt(w[0],w[2]);setP(w[0],g,w[2],atan2(p.tx,p.tz));B.conc.box(0,-.5,0,1.1,Y-2.9-g,.9,0xb9b6ad,0,12);B.flat.box(0,0,0,1.16,1.2,.96,0xe0b32e);addCol(0,0,1.1,.9,Y-3-g);XF=null}}
 // ── 정문 앞 ── 넓은 횡단보도, 안내판, 분식 트럭, 파라솔, 걸개
 {const A=ND.yon;for(const x0 of[-15,9]){for(let z=-17;z<17.5;z+=1.15){const q=(x,zz)=>[A.x+x,hgt(A.x+x,A.z+zz)+.055,A.z+zz];if(GK[gi(A.x+x0+3,A.z+z)]!=2)continue;poly([q(x0,z),q(x0,z+.62),q(x0+6.5,z+.62),q(x0+6.5,z)],[0,1,0],0xf2efe6,'mark')}}
  for(let i=-14;i<15;i++)for(const z of[-10.5,10.5]){const q=(x,zz)=>[A.x+x,hgt(A.x+x,A.z+zz)+.05,A.z+zz];poly([q(i*1.8,z),q(i*1.8,z+.22),q(i*1.8+.95,z+.22),q(i*1.8+.95,z)],[0,1,0],0x5b9fe0,'mark')}
  const put=(s,o,fn,ry=0)=>{const w=off(e,s,o),p=at(e,s);if(GK[gi(w[0],w[1])]==2)return;setP(w[0],hgt(w[0],w[1]),w[1],atan2(-p.tz*-1,p.tx*-1)+ry);fn();XF=null;return[w[0],hgt(w[0],w[1]),w[1],atan2(p.tz,-p.tx)+ry]};
  // 학교 안내판 (동쪽)
  {const v=put(sX+27,-ON-1.2,()=>{B.flat.box(0,0,0,5.4,5.4,.4,0x23272b);B.flat.box(0,.3,.02,4.9,4.1,.42,0xdfe3e2);for(let i=0;i<7;i++)B.flat.box(0,.5+i*.55,.05,4.5,.34,.42,[0xf3f4f2,0xcfe0d8,0xf3f4f2,0xe8d9a8,0xf3f4f2,0xc8d4ea,0xf3f4f2][i]);addCol(0,0,5.4,.5,5)});if(v)BIG.push([v[0]+sin(v[3])*.26,v[1]+4.9,v[2]+cos(v[3])*.26,v[3],'신촌동 안내','#ffffffff',2.4])}
  {const v=put(sX-HW-9,-ON-.6,()=>{B.flat.box(0,1.6,0,6.6,.9,.06,0x8a6fc0);for(const q of[-1,1])B.flat.box(q*3.3,0,0,.08,2.6,.08,0x8d9396)});if(v)BIG.push([v[0]+sin(v[3])*.05,v[1]+2.05,v[2]+cos(v[3])*.05,v[3],'신촌은 언제나 환영합니다','#ffffffff',5.6])}
  put(sX-HW-17,-ON-1.6,()=>{B.paint.box(0,.3,0,3.6,2.1,1.9,0xc8352c);B.flat.box(0,2.4,.3,4.2,.16,2.7,0xe2b43a);B.flat.box(0,1.2,.97,2.8,.9,.06,0x2a1a14);B.neon.box(0,2.2,.95,2.8,.08,.08,0xffd9a0);addCol(0,0,3.6,2,2.5)});
  put(sX+HW+6,-ON-1,()=>{B.flat.box(0,0,0,.08,2.5,.08,0xd9d9d4);B.flat.geo(new T.CylinderGeometry(.1,1.7,.7,8),0,2.6,0,0x4f8f72);addCol(0,0,.2,.2,2.4)})}
 // ── 모두의 거리 ── 차도까지 한 가지 돌로 깐 면, 말뚝, 나무 화단, 긴 의자
 const t1=tX-5,t0=30,ST=[0x8f8a82,0x9a948a,0x86817a,0xa39c90],vY=(t,v)=>{const[x,z]=V2(t,v);return[x,hgt(x,z),z]};
 for(let t=t0;t<tX+15;t+=2){for(let v=-5;v<5;v+=2.5){const q=[vY(t,v),vY(t+2,v),vY(t+2,v+2.5),vY(t,v+2.5)];if(!q.some(p=>GK[gi(p[0],p[2])]==2))continue;q.forEach(p=>p[1]+=.13);poly(q,[0,1,0],ST[floor(hs2(t|0,v*2+20)*4)],'walk',[[0,0],[.66,0],[.66,.83],[0,.83]])}
  const a=at(y0,t);if(!(t%6|0)&&t<tX-6)for(const q of[-1,1]){const[x,z]=V2(t,q*5.55);if(GK[gi(x,z)]==2)continue;setP(x,hgt(x,z),z,0);B.flat.box(0,0,0,.22,.85,.22,0x3a3f44);B.neon.box(0,.78,0,.23,.05,.23,0xffe0a0);addCol(0,0,.25,.25,.9);XF=null}}
 // 넓은 가장자리 바닥과 가게들
 {const K=campKit({Sc:1,gx:a=>a,gz:a=>a,ux:a=>a,uz:a=>a,W:(a,b)=>[a,b],inP:HU.inP},{FH:3,sc:'#2b3138'}),free=(t,l,v0,v1)=>{for(let a=t;a<=t+l;a+=1.1)for(let v=v0;v<=v1;v+=1.1){const[x,z]=V2(a,v),c=gi(x,z);if(GK[c]||occ[c]==1)return 0}return 1},
   NM=[['현데백화점 유플락스',9,{c:0xdfe2e3,st:'c',g:0x5f86a8}],['홍의문고',4,{c:0x8f5a3e,st:'b'}],['스타박스 신촌',3,{c:0xa88f78,st:'b'}],['롯떼씨네마',7,{c:0xb9413a,st:'p'}],['올리브용',3,{c:0xe4e6dc,st:'w'}],['독수리다방',5,{c:0x8c7a63,st:'b'}],['다있소',5,{c:0xd8d2c6,st:'p'}],['신촌떡볶이',3,{c:0xc98a5a,st:'w'}],['맥도날두',3,{c:0xa33a2e,st:'b'}],['대학약국',4,{c:0xcfd6d2,st:'w'}],['코인노래방',5,{c:0x5f6a86,st:'c',g:0x4a6f9a}],['신촌문구',3,{c:0xb7a58a,st:'b'}]];let n=0;
  for(const q of[-1,1]){let t=40;while(t<tX-OS-12){const l=n?10+hs2(n,4)*3:16;let D=0;for(const d of[14,11,8.5]){const[a,b]=q>0?[14.6,14.6+d]:[-14.6-d,-14.6];if(free(t,l,a,b)){D=d;break}}if(!D){t+=2;continue}const a=q*14.6,b=q*(14.6+D),m=NM[n++%NM.length];K.bld([V2(t,a),V2(t+l,a),V2(t+l,b),V2(t,b)],m[1],{...m[2],e:[[...V2(t+l/2,q*13.6),m[0]]]});t+=l+1}}
  for(let t=t0;t<tX+16;t+=2)for(const q of[-1,1])for(let v=9;v<14.6;v+=2){const Q=[vY(t,q*v),vY(t+2,q*v),vY(t+2,q*(v+2)),vY(t,q*(v+2))],c=gi(Q[0][0],Q[0][2]);if(Q.some(p=>GK[gi(p[0],p[2])]||occ[gi(p[0],p[2])]==1))continue;occ[c]=3;Q.forEach(p=>p[1]+=.07);poly(Q,[0,1,0],[0xb8a894,0xa89a88,0xc2b29c][floor(hs2(t,v+q)*3)],'walk',[[0,0],[.66,0],[.66,.66],[0,.66]])}
  const at2=(t,v,fn)=>{const[x,z]=V2(t,v),p=at(y0,t),c=gi(x,z);if(GK[c]==2||occ[c]==1)return 0;setP(x,hgt(x,z),z,atan2(p.tx,p.tz));fn(x,z);XF=null;return[x,hgt(x,z),z,atan2(p.tx,p.tz)]};
  // 나무 화단과 의자
  for(let t=46;t<tX-14;t+=14)for(const q of[-1,1]){at2(t,q*10.6,()=>{B.flat.box(0,0,0,2.4,.5,4.4,0x8d887e);B.flat.box(0,.5,0,2,.05,4,0x5a4636);for(const z of[-1.2,0,1.2])B.flat.geo(RK,0,.75,z,GR[(t+z+9|0)%5],.8,.45,.7);B.flat.box(-q*1.5,.42,0,.6,.09,4.2,0xa8743f);addCol(0,0,2.4,4.4,1)});const[x,z]=V2(t,q*10.6);if(occ[gi(x,z)]==3)tree(x,z,1.05,t%3?1:2,0)}
  // 붉은 잠망경 (만남의 자리)와 버스킹 무대
  {const v=at2(36,12,()=>{B.paint.box(0,0,0,1.3,5.2,1.3,0xd2302a);B.paint.box(0,5.2,.7,1.5,1.5,2.9,0xd2302a);B.flat.box(0,5.4,2.17,1.15,1.1,.06,0x9fc4d8);B.flat.box(0,1,-.68,1,1,.05,0x9fc4d8);B.flat.box(0,-.2,0,2.6,.45,2.6,0x8d887e);addCol(0,0,1.4,1.4,6)});if(v)LMK.push(['신촌 모두의 거리',v[0],v[2]]);else{const w=V2(60,7);LMK.push(['신촌 모두의 거리',...w])}}
  at2(70,-11.5,()=>{B.flat.box(0,0,0,4.4,.45,7,0x6b4a34);for(const z of[-3.3,3.3])for(const x of[-2,2])B.flat.box(x,0,z,.14,3.8,.14,0x2a2d31);for(const z of[-3.3,3.3])B.flat.box(0,3.7,z,4.2,.14,.14,0x2a2d31);for(const x of[-2,2]){B.flat.box(x,3.7,0,.14,.14,6.7,0x2a2d31);B.neon.box(x,3.6,0,.1,.08,6,0xffc98a)}for(const z of[-2.8,2.8])B.flat.box(1.4,.45,z,.7,1.5,.6,0x1c1d20);addCol(0,0,4.4,7,.5)});
  // 머리 위 꼬마전구
  for(let t=48;t<tX-16;t+=12){const a=vY(t,-9.6),b=vY(t,9.6);if([a,b].some(p=>GK[gi(p[0],p[2])]==2||occ[gi(p[0],p[2])]==1))continue;for(const p of[a,b]){setP(p[0],p[1],p[2],0);B.flat.box(0,0,0,.14,6.2,.14,0x3a3f44);addCol(0,0,.2,.2,5);XF=null}const N=touch?8:16;for(let i=0;i<N;i++){const f=(i+.5)/N,y=6.1-1.1*(1-(2*f-1)**2);B.neon.geo(RK,lerp(a[0],b[0],f),lerp(a[1],b[1],f)+y,lerp(a[2],b[2],f),0xffe2a0,.13,.16,.13)}}
  for(const t of[50,80,105]){if(t>tX-8)continue;const p=at(y0,t),w=V2(t,t%20?-7.5:7.5);CROWD.push({x:w[0],z:w[1],s:p.tx,c:p.tz,a:2,b:10,n:touch?4:9})}}
 // ── 쌍둥이 첨탑 교회 (굴다리 동쪽) ──
 {let b=null;for(let s=sX+24;s<sX+70&&!b;s+=2)for(const o of[OS+8,OS+9]){let ok=1;for(let i=-7;i<=7;i+=1.5)for(let j=-6.6;j<=6.6;j+=1.5){const p=P(s+i,o+j,0),c=gi(p[0],p[2]);if(GK[c]||occ[c]==1)ok=0}if(ok){b=[s,o];break}}
  if(b){const p=at(e,b[0]),w=off(e,...b),g=hgt(w[0],w[1]);for(let i=-7;i<=7;i++)for(let j=-6.6;j<=6.6;j++){const q=P(b[0]+i,b[1]+j,0);occ[gi(q[0],q[2])]=1}setP(w[0],g,w[1],atan2(p.tx,p.tz));const C=0x6a5a50;
   B.bk.box(0,-1,0,12,11,13,0xa58a7c,0,1.76);B.flat.prism([[-6.4,10],[6.4,10],[0,16]],13.4,0x33383c);for(const[z,h,a]of[[-4.6,27,3.6],[4.6,19,3]]){B.bk.box(4.2,-1,z,a,h+1,a,0x9c8274,0,1.76);for(const k of[.45,.75])B.flat.box(4.2,h*k,z,a+.1,2.6,.9,0x23282c);B.flat.geo(new T.ConeGeometry(a*.72,h*.55,8),4.2,h*1.275,z,0x2c3a38);B.flat.box(4.2,h*1.54,z,.14,2,.14,0xd9c98a);B.flat.box(4.2,h*1.54+1.2,z,.14,.14,1,0xd9c98a)}addCol(0,0,12,13,16);XF=null;mapB.push([w[0],w[1],12,13,atan2(p.tx,p.tz)]);LMK.push(['창천교회',w[0],w[1]])}}
 window.SN2={sX,tX,P,V2}}
