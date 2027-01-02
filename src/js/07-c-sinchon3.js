/* ───────── 창천교회 ─────────  (07-buildings.js의 블록이 이어진다)
   굴다리 동쪽, 연세로에서 바라보이는 고딕풍 벽돌 교회. 동서로 긴 3층 본당(지도), 높이가 다른 짙은 첨탑 둘(사용자가 준 사진).
   본당 좌표: x + 가 북쪽(철길), z + 가 동쪽. 정면은 서쪽(-z) */
{const{sX,P,OS}=SN2,e=GYE;let b=null;
 for(const[W,L]of[[14,26],[14,23],[13,23],[13,20],[12,20],[12,17],[11,17],[11,14],[10,13]]){for(let s=sX+20;s<sX+33&&!b;s+=1.5)for(const o of[OS-1,OS,OS+1.5,OS+3,OS+4.5]){let ok=1;for(let i=-1;i<=L+1&&ok;i+=1.3)for(let j=-.6;j<=W+1;j+=1.3){const p=P(s+i,o+j,0),c=gi(p[0],p[2]);if(GK[c]||occ[c]==1){ok=0;break}}if(ok){b=[s+L/2,o+W/2,W,L];break}}if(b)break}
 if(b){const[,,W,L]=b,p=at(e,b[0]),c0=P(b[0],b[1],0),X0=c0[0],Z0=c0[2],ry=atan2(p.tx,p.tz),cs=cos(ry),sn=sin(ry),w=(x,z)=>[X0+x*cs+z*sn,Z0-x*sn+z*cs];
  let g=-1e9,lo=1e9;for(const x of[-W/2,0,W/2])for(let z=-L/2;z<=L/2;z+=3){const h=hgt(...w(x,z));g=max(g,h);lo=min(lo,h)}g+=.25;const dn=g-lo+1;
  for(let x=-W/2-.5;x<=W/2+.5;x+=.9)for(let z=-L/2-.5;z<=L/2+.5;z+=.9)occ[gi(...w(x,z))]=1;
  const F=(x,z,r,fn,y=0)=>{const q=w(x,z);setP(q[0],g+y,q[1],ry+r);fn();XF=null},NO=PI/2,SO=-PI/2,WE=PI,EA=0,
   BR=0x8a6152,BD=0x745044,ST=0xcfc5b2,SD=0xb3a994,SL=0x2b3236,WD=0x4a2c1c,GL=[0x2f5f9a,0xa8453a,0xd0a03c,0x3b7d63,0x6a4a8c],
   PZ=(v,t,c,m='flat')=>B[m].prism(v,t,c,0,0,0,0,PI/2),HX=W/2,HZ=L/2,EV=9.5,RG=EV+W*.62,
   // 뾰족 아치: 폭 a, 곧은 높이 h
   AR=(a,h,y=0,x=0)=>{const o=[[x-a/2,y],[x+a/2,y]],n=touch?3:5;for(let i=0;i<=n;i++){const t=i/n*PI/3;o.push([x-a/2+a*cos(t),y+h+a*sin(t)])}for(let i=n-1;i>=0;i--){const t=i/n*PI/3;o.push([x+a/2-a*cos(t),y+h+a*sin(t)])}return o},
   // 색유리 창: 돌 테두리, 가운데 살, 네모난 색 조각
   WN=(a,h,y,x=0)=>{PZ(AR(a+.56,h,y-.28,x),.24,ST);PZ(AR(a,h,y,x),.3,0x18212b);const n=max(2,Math.round(h/.8));for(let i=0;i<n;i++)for(const q of[-1,1])B.flat.box(x+q*a*.25,y+.07+i*h/n,.14,a*.38,h/n-.12,.06,GL[floor(hs2(i*3+q+x*7,y+a)*5)]);B.flat.geo(new T.CylinderGeometry(a*.2,a*.2,.07,8).rotateX(PI/2),x,y+h+a*.34,.17,GL[2]);B.flat.box(x,y,.16,.09,h+a*.2,.1,ST);B.flat.box(x,y-.42,.16,a+.8,.2,.5,ST)},
   RING=(r,t,y,z,c,x=0)=>B.flat.geo(new T.TorusGeometry(r,t,5,touch?14:24),x,y,z,c);
  // 본당
  F(0,0,0,()=>{B.bk.box(0,-dn,0,W,EV+dn,L,BR,0,1.76);B.gr.box(0,-dn,0,W+.3,dn+1,L+.3,SD,0,2);B.flat.box(0,1,0,W+.4,.14,L+.4,ST);B.flat.box(0,EV-.5,0,W+.5,.28,L+.5,ST);B.flat.box(0,EV-.22,0,W+.9,.22,L+.9,0x8d8270);
   PZ([[-HX,EV],[HX,EV],[0,RG-.25]],L-.1,0x7a4034);addCol(0,0,W+.5,L+.5,RG)});
  // 지붕: 슬레이트 줄과 용마루 장식
  {const sl=hypot(HX+.6,RG-EV),an=atan2(RG-EV,HX+.6);for(const q of[-1,1]){const N=[q*sin(an),cos(an)],V=(x,y,z)=>{const k=w(x,z);return[k[0],g+y,k[1]]},n=touch?5:12;for(let i=0;i<n;i++){const f0=i/n,f1=(i+1)/n,x0=q*(HX+.6)*(1-f0),x1=q*(HX+.6)*(1-f1),y0=EV-.1+(RG-EV)*f0,y1=EV-.1+(RG-EV)*f1,up=0,nv=[N[0]*cs,N[1],-N[0]*sn];chunk(X0,Z0);B.flat.poly([V(x0,y0+up,-HZ-.3),V(x0,y0+up,HZ+.3),V(x1,y1,HZ+.3),V(x1,y1,-HZ-.3)],nv,col(i%2?0x2b3236:0x2f373b))}
    // 지붕창
    for(let z=-HZ+7;z<HZ-3;z+=4.6)F(q*HX*.62,z,q>0?NO:SO,()=>{B.bk.box(0,0,-.5,1.3,1.5,1.6,BD,0,1.76);PZ([[-.95,1.4],[.95,1.4],[0,2.7]],2.2,SL);PZ(AR(.6,.5,.35),.74,GL[floor(hs2(z,q)*5)])},EV+(RG-EV)*.38+.1)}
   F(0,0,0,()=>{B.flat.box(0,RG-.15,0,.24,.3,L+.7,0x4d5a58);for(let z=-HZ+1;z<HZ;z+=touch?2.4:1.1)B.flat.geo(new T.ConeGeometry(.12,.45,4),0,RG+.35,z,0x4d5a58)})}
  // 옆벽: 버팀벽과 길쭉한 색유리 창 두 단
  const nB=max(3,Math.round((L-5)/3.5)),bw=(L-5.4)/nB;
  for(const q of[-1,1])for(let i=0;i<=nB;i++){const z=-HZ+4.6+i*bw-.2;F(q*HX,z,q>0?NO:SO,()=>{B.bk.box(0,-dn,.4,.8,5.4+dn,.9,BD,0,1.76);B.bk.box(0,5.4,.25,.7,2.6,.6,BD,0,1.76);B.gr.box(0,-dn,.45,1,dn+1,1.1,SD,0,2);B.flat.box(0,5.4,.45,.9,.2,1,ST);B.flat.box(0,8,.3,.8,.2,.75,ST);B.flat.geo(new T.ConeGeometry(.34,1.5,4).rotateY(PI/4),0,8.95,.3,ST)});
   if(i<nB)F(q*HX,z+bw/2,q>0?NO:SO,()=>{WN(min(1.5,bw-1.5),3.3,3.9);for(const u of[-.5,.5])WN(.55,.8,1.55,u)})}
  // 서쪽 정면: 장미창, 겹아치 문, 계단
  F(0,-HZ,WE,()=>{for(let i=3;i>=0;i--)PZ(AR(2.6+i*.62,2.5,0),.5+(3-i)*.24,i%2?ST:SD);PZ(AR(2.5,2.5,0),1.34,0x1b1512);for(const q of[-1,1]){B.flat.box(q*.6,0,.64,1.14,2.9,.12,WD);for(const y of[.5,1.5,2.4])B.flat.box(q*.6,y,.71,1,.09,.03,0x26282a);B.flat.box(q*.13,1.3,.74,.06,.4,.06,0xc9a452);B.flat.geo(new T.CylinderGeometry(.14,.16,2.7,8),q*1.55,1.35,.85,ST);B.flat.box(q*1.55,2.7,.85,.42,.2,.42,ST)}
   B.neon.box(0,3.35,.72,1.5,.05,.05,0xffd9a0);PZ([[-2.7,4.6],[2.7,4.6],[0,7]],.34,ST);PZ([[-2.2,4.8],[2.2,4.8],[0,6.6]],.42,0x7a4034);B.flat.box(0,5.1,.24,.14,1.1,.1,0xe8dcc0);B.flat.box(0,5.7,.24,.6,.14,.1,0xe8dcc0);
   const y=8.7,r=1.55;B.flat.geo(new T.CylinderGeometry(r+.3,r+.3,.2,touch?14:24).rotateX(PI/2),0,y,.06,0x18212b);RING(r+.28,.16,y,.14,ST);RING(r*.42,.08,y,.2,ST);B.flat.geo(new T.CylinderGeometry(.5,.5,.1,10).rotateX(PI/2),0,y,.16,GL[2]);for(let i=0;i<8;i++){const a=i*PI/4,k=a+PI/8;B.flat.geo(new T.CylinderGeometry(.34,.34,.08,8).rotateX(PI/2),cos(k)*r*.72,y+sin(k)*r*.72,.17,GL[i%2?0:1]);B.flat.geo(new T.BoxGeometry(r*.62,.08,.1).rotateZ(a),cos(a)*r*.72,y+sin(a)*r*.72,.2,ST)}
   WN(.8,2.6,2,min(3.6,HX-1.5));for(const q of[-1,1]){const f=q<0?(HX-2.9)/HX:1;B.flat.geo(new T.BoxGeometry(hypot(HX,RG-EV)*f,.3,.6).rotateZ(-q*atan2(RG-EV,HX)),q*HX/2*f,RG-(RG-EV)*f/2+.1,.1,ST)}
   WN(.6,1,RG-3.2);B.flat.box(0,RG,.1,.2,2.2,.2,0xd9c98a);B.flat.box(0,RG+1.35,.1,1.1,.2,.2,0xd9c98a);
   for(let i=0;i<5;i++)B.gr.box(0,-dn-.02,1.1+i*.36,4.6+i*.5,dn-.0-i*.24,.9+i*.5,SD,0,2);
   for(const q of[-1,1]){B.flat.box(q*2.75,0,1.25,.14,2.6,.14,0x26292c);B.flat.box(q*2.75,2.6,1.25,.42,.5,.42,0x26292c);B.neon.box(q*2.75,2.68,1.25,.34,.34,.44,0xffdca0)}});
  // 동쪽 끝: 다각형 제단부
  F(0,HZ,EA,()=>{WN(1.5,3.4,3.6);for(const q of[-1,1])WN(1,2.8,3.6,q*2.6);B.flat.box(0,RG,0,.16,1.5,.16,0xd9c98a);B.flat.box(0,RG+.9,0,.8,.16,.16,0xd9c98a)});
  // 첨탑: 벽돌 몸통, 종루 창살, 시계, 모서리 작은 뾰족탑, 여덟모 지붕
  const TW=(x,z,a,h,sp,ck)=>{F(x,z,0,()=>{B.gr.box(0,-dn,0,a+.4,dn+1.3,a+.4,SD,0,2);B.bk.box(0,-dn,0,a,h+dn,a,BR,0,1.76);for(const k of[.34,.62,.97])B.flat.box(0,h*k,0,a+.44,.26,a+.44,ST);
     for(const q of[-1,1])for(const u of[-1,1]){B.bk.box(q*a/2,-dn,u*a/2,.8,h*.62+dn,.8,BD,0,1.76);B.bk.box(q*a/2,h*.62,u*a/2,.56,h*.38,.56,BD,0,1.76);B.flat.box(q*a/2,h*.62,u*a/2,.95,.2,.95,ST);B.flat.box(q*a/2,h,u*a/2,.8,.9,.8,ST);B.flat.geo(new T.ConeGeometry(.5,2.5,4).rotateY(PI/4),q*a/2,h+2.1,u*a/2,SL);B.flat.geo(new T.SphereGeometry(.12,6,4),q*a/2,h+3.4,u*a/2,0xd9c98a)}
     const r=a*.56;B.flat.geo(new T.ConeGeometry(r,sp,8).rotateY(PI/8),0,h+.3+sp/2,0,SL);for(let i=1;i<(touch?4:8);i++){const f=i/8;B.flat.geo(new T.CylinderGeometry(r*(1-f)+.02,r*(1-f)+.07,.12,8).rotateY(PI/8),0,h+.3+sp*f,0,0x46524f)}
     B.flat.geo(new T.SphereGeometry(.24,8,6),0,h+sp+.35,0,0xd9c98a);B.flat.box(0,h+sp+.4,0,.15,2,.15,0xe6d79a);B.flat.box(0,h+sp+1.55,0,.15,.15,1.1,0xe6d79a);B.flat.box(0,h+sp+1.55,0,1.1,.15,.15,0xe6d79a);addCol(0,0,a+.9,a+.9,h+sp*.5)});
   for(const[r,dx,dz]of[[NO,a/2,0],[SO,-a/2,0],[WE,0,-a/2],[EA,0,a/2]])F(x+dx,z+dz,r,()=>{const y=h*.66,hh=h*.2;for(const u of[-.24,.24]){const ww=a*.3;PZ(AR(ww+.34,hh,y-.16,u*a),.22,ST);PZ(AR(ww,hh,y,u*a),.3,0x16191c);for(let i=0;i<(touch?4:8);i++)B.flat.box(u*a,y+.15+i*hh/8,.16,ww*.94,.1,.14,0x59605e)}
     if(!ck)WN(a*.24,h*.14,h*.4);WN(a*.24,h*.14,h*.12);
     PZ([[-a*.42,h+.2],[a*.42,h+.2],[0,h+2.6]],.5,ST);PZ([[-a*.3,h+.35],[a*.3,h+.35],[0,h+2.1]],.56,0x23282c);
     if(ck){const cy=h*.48;B.flat.geo(new T.CylinderGeometry(.72,.72,.16,18).rotateX(PI/2),0,cy,.1,ST);B.neon.geo(new T.CylinderGeometry(.6,.6,.06,18).rotateX(PI/2),0,cy,.18,0xfff3d6);B.flat.box(0,cy,.24,.07,.48,.03,0x1c1f22);B.flat.box(.16,cy-.03,.24,.34,.07,.03,0x1c1f22)}})};
  TW(HX-.9,-HZ+1.6,3.7,20,15.5,1);TW(HX-.7,HZ-1.8,3.1,15,11.5,0);
  // 앞마당: 돌바닥, 생울타리, 긴 의자, 이름돌
  for(let z=-HZ-8;z<-HZ-1;z+=1.6)for(let x=-HX;x<HX;x+=1.6){const q=[w(x,z),w(x+1.6,z),w(x+1.6,z+1.6),w(x,z+1.6)];if(q.some(k=>GK[gi(...k)]||occ[gi(...k)]==1))continue;chunk(...q[0]);B.walk.poly(q.map(k=>[k[0],hgt(...k)+.09,k[1]]),[0,1,0],col([0xc9bda8,0xb8ab95,0xd2c8b6][floor(hs2(x,z)*3)]),[[0,0],[.6,0],[.6,.6],[0,.6]]);occ[gi(...q[0])]=3}
  const G=(x,z,fn,r=WE)=>{const q=w(x,z),k=gi(...q);if(GK[k]||occ[k]==1)return 0;setP(q[0],hgt(...q),q[1],ry+r);fn();XF=null;return[q[0],hgt(...q),q[1]]};
  {const v=G(-HX+2.2,-HZ-4,()=>{B.gr.box(0,0,0,3.6,.4,1.1,SD,0,2);B.gr.box(0,.4,0,3.1,1.3,.5,0x8f8a82,0,2);addCol(0,0,3.6,1.1,1.8)});if(v)BIG.push([v[0]+sin(ry+WE)*.3,v[1]+1.06,v[2]+cos(ry+WE)*.3,ry+WE,'창천교회','#ffffffff',2.4])}
  for(const x of[-HX+.7,HX-3.4])for(const z of[-2.4,-6])G(x,-HZ+z,()=>{B.flat.box(0,0,0,.9,.55,2.2,0x35521f);B.flat.box(0,.55,0,.7,.1,2,0x426328)});
  for(const x of[HX-4.5])G(x,-HZ-5,()=>{B.flat.box(0,.42,0,2,.08,.5,0x9a6a3c);for(const q of[-1,1])B.flat.box(q*.8,0,0,.1,.42,.45,0x2c2f32);addCol(0,0,2,.5,.6)});
  mapB.push([X0,Z0,W,L,ry]);LMK.push(['창천교회',...w(0,-HZ-3)]);window.CCG={X0,Z0,W,L,w}}}
