/* ───────── 서강대학교 정문과 로터리 ─────────  (거리 사진을 보고 만들었다)
   밖: 백범로에서 들어오는 넓은 진입로, 화강암 기둥과 비스듬히 내려오는 돌문, 대형 현수막 틀, 돌담과 솔숲.
   안: 아스팔트 마당, 분재 화분을 늘어놓은 반원 섬, 계단 위의 뾰족한 알바트로스탑, 갈매기 팔을 단 시계와 등.
   u: 문을 밖에서 안으로 볼 때 가로(+가 오른쪽), v: + 가 백범로 쪽 */
const sgSide=(p,t,c,x=0,y=0,z=0)=>B.flat.prism(p,t,c,0,x,y,z,PI/2),sgBeam=(x1,y1,x2,y2,t,dep,c,z=0)=>{const l=hypot(x2-x1,y2-y1),a=-(y2-y1)/l*t/2,b=(x2-x1)/l*t/2;sgSide([[x1+a,y1+b],[x2+a,y2+b],[x2-a,y2-b],[x1-a,y1-b]],dep,c,0,0,z)};
// 정문 포장 안인가 (탑에서 잰 자리)
function sgIn(x,z){const[u,v]=sgU(x,z),e=sgE(v);return!!e&&u>e[0]-.6&&u<e[1]+.6}
// 탑 둘레 섬과 마당에는 지도의 나무를 심지 않는다
function sgNo(x,z){const[ax,az]=SGA(),[u,v]=sgU(x+SITE.SG.ox-ax,z+SITE.SG.oz-az);return abs(u)<14&&v>-37&&v<3}
// 마당을 고르게 다진다 (건물을 세우기 전에)
function sogangLevel(){const[ax,az]=SGA(),S=sin(SGR),K=cos(SGR),v=-16;level(ax-25.5+v*S,az-12.2+v*K,24,34,SGR,5)}
// 캠퍼스에서 큰길까지의 터를 비운다: 길을 건너지 않고 번지며 30m까지
function sogangClear(){const s=SITE.SG,D=30,seen=new Set(),Q=[],P=(q)=>[q%GW*GC-MX,floor(q/GW)*GC-MZ];for(let x=s.b[0]-4;x<s.b[1]+4;x+=GC)for(let z=s.b[2]-4;z<s.b[3]+4;z+=GC){const q=gi(x,z),d=s.d(x,z);if(d<=0&&d>-4&&!seen.has(q)){seen.add(q);Q.push(q)}}
 const out=[];for(let i=0;i<Q.length;i++)for(const k of[1,-1,GW,-GW]){const q=Q[i]+k;if(seen.has(q)||GK[q])continue;seen.add(q);const[x,z]=P(q),d=s.d(x,z);if(d<=0||d>D)continue;Q.push(q);if(!occ[q]){occ[q]=4;out.push([x,z,d])}}
 // 빈터에는 키 낮은 나무만 드문드문
 const T0=[];for(const[x,z,d]of out){if(hs2(x*.37,z*.61)>.05||d<3||T0.some(t=>hypot(t[0]-x,t[1]-z)<8))continue;const[ax,az]=SGA(),[u,v]=sgU(x-ax,z-az);if(u>-50&&u<40&&v>-6)continue;if([[3,0],[-3,0],[0,3],[0,-3]].some(([a,b])=>GK[gi(x+a,z+b)]))continue;T0.push([x,z]);tree(x,z,.8,T0.length%3,1)}
 return out}
const sgShield=(g,x,y,s)=>{const P=k=>{g.beginPath();g.moveTo(x-s*.42*k,y-s*.5*k);g.lineTo(x+s*.42*k,y-s*.5*k);g.lineTo(x+s*.42*k,y+s*.1*k);g.quadraticCurveTo(x+s*.36*k,y+s*.38*k,x,y+s*.55*k);g.quadraticCurveTo(x-s*.36*k,y+s*.38*k,x-s*.42*k,y+s*.1*k);g.closePath();g.fill()};g.fillStyle='#f4efe6';P(1.08);g.fillStyle='#9a1f2b';P(1);g.fillStyle='#f4efe6';g.beginPath();g.moveTo(x-s*.36,y+s*.14);g.lineTo(x,y-s*.16);g.lineTo(x+s*.36,y+s*.14);g.lineTo(x+s*.3,y+s*.24);g.lineTo(x,y);g.lineTo(x-s*.3,y+s*.24);g.fill();g.fillRect(x-s*.36,y-s*.36,s*.72,s*.06)};
function sogangGate([ax,az]){const box=(...a)=>B.flat.box(...a),cyl=(r1,r2,h,x,y,z,c,m='flat',n=20)=>B[m].geo(new T.CylinderGeometry(r1,r2,h,n),x,y+h/2,z,c),spire=(x,y,z,r,h,c)=>B.flat.geo(new T.ConeGeometry(r,h,4).rotateY(PI/4),x,y+h/2,z,c);
  const gx=ax-25.5,gz=az-12.2,ry=SGR,S=sin(ry),K=cos(ry),W=(u,v)=>[gx+u*K+v*S,gz-u*S+v*K],L=(x,z)=>[(x-gx)*K-(z-gz)*S,(x-gx)*S+(z-gz)*K],rd=nearRoad(gx,gz,e=>e.nm=='백범로'),E0=rd.e,sg=(()=>{const a=off(E0,rd.s,9),b=off(E0,rd.s,-9);return hypot(a[0]-gx,a[1]-gz)<hypot(b[0]-gx,b[1]-gz)?1:-1})();
  for(let u=-46;u<34;u+=.9)for(let v=-26;v<46;v+=.9){const q=gi(...W(u,v));if(!occ[q]&&!GK[q])occ[q]=4}
  const ins=(u,v,m=0)=>{const e=sgE(v);return!!e&&u>e[0]-m&&u<e[1]+m},road=(u,v,r=1)=>[[0,0],[r,0],[-r,0],[0,r],[0,-r]].some(([a,b])=>GK[gi(...W(u+a,v+b))]),onR=(u,v,m)=>{const[x,z]=W(u,v);return CRD.some(p=>p.some(q=>hypot(q[0]-x,q[1]-z)<q[2]+m))};
  for(let u=-15;u<24;u+=.7)for(let v=-26;v<34;v+=.7){const q=gi(...W(u,v));if(ins(u,v,1.2)&&occ[q]==4)occ[q]=3}
  // 솔숲: 문 왼쪽, 신촌로와 백범로 사이
  const PN0=[];for(let i=0;i<1400&&PN0.length<(touch?16:34);i++){const u=-44+hs2(i,3)*46,v=2+hs2(i,7)*40;if(ins(u,v,4.2)||road(u,v,2.4)||onR(u,v,2)||PN0.some(p=>hypot(p[0]-u,p[1]-v)<3.9)||abs(u+12)<4&&abs(v-10)<3.4)continue;const q=gi(...W(u,v));if(occ[q]<3)continue;PN0.push([u,v,i])}
  for(const[u,v,i]of PN0){const[x,z]=W(u,v);setP(x,hgt(x,z),z,0);addCol(0,0,.6,.6,8);XF=null;later(x,z,hs2(i,1)*6,hgt(x,z),()=>{const h=7.5+hs2(i,5)*3.5,k=(hs2(i,6)-.5)*1.1;for(let j=0;j<4;j++){const a=j/4*h,b=(j+1)/4*h;sgBeam(k*(a/h)**2*1.4,a-.3,k*(b/h)**2*1.4,b,.4-j*.05,.4-j*.05,j>1?0x8a5a42:0x5f4a3e)}for(let j=0;j<(touch?4:8);j++){const a=j*2.4,d=j?1+hs2(i,j)*1.3:0;B.flat.geo(SPH,k*1.4+cos(a)*d,h-.8+hs2(j,i)*2.3+(j?0:1.2),sin(a)*d,[0x2f5a30,0x3a6a36,0x284e2c][j%3],1.5,.62,1.4)}})}
  // 대형 현수막 틀의 자리: 백범로를 바라본다
  const NB=(()=>{let b=null,d=1e9;for(let s=0;s<=E0.L;s+=1){const p=off(E0,s,sg*(E0.hw+E0.sw+2.6)),[u,v]=L(p[0],p[1]);const k=abs(u-25);if(k<d&&v<2){d=k;b=[s,u,v,p[2]]}}return b})(),
   BP=off(E0,NB[0],sg*(E0.hw+E0.sw+2.6)),RP=at(E0,NB[0]),bry=atan2(RP.x-BP[0],RP.z-BP[1]);
  {setP(BP[0],hgt(BP[0],BP[1]),BP[1],bry);addCol(0,0,11.4,.6,8);XF=null}
  later(BP[0],BP[1],bry,hgt(BP[0],BP[1]),()=>{const y0=hgt(BP[0],BP[1]),S2=sin(bry),K2=cos(bry),pl=(u,y,w,h,v,dr,al)=>label(w,h,BP[0]+u*K2+v*S2,y0+y,BP[1]-u*S2+v*K2,bry,dr,1,al);
    for(const s of[-1,1]){box(s*5.6,-1,0,.28,9,.28,0xb9bfc3);box(s*3,-1,-.9,.16,7,.16,0x8b9296)}box(0,2.1,-.06,11.2,5.9,.16,0xdfe3e5);B.flat.prism([[-2.9,8],[2.9,8],[2.1,8.75],[1,9.15],[0,9.25],[-1,9.15],[-2.1,8.75]],.16,0xe9ecec,0,0,0,-.06,0);
    pl(0,7.45,11,1.1,.06,(g,w,h)=>{g.fillStyle='#e9ecec';g.fillRect(0,0,w,h);sgShield(g,w*.3,h*.5,h*.72);g.fillStyle='#1d1f22';g.font=`700 ${h*.5}px "Gowun Batang",${FONT}`;g.fillText('서강대학교',w*.5,h*.36,w*.32);g.font=`700 ${h*.24}px ${FONT}`;g.fillText('SOGANG UNIVERSITY',w*.5,h*.78,w*.32);g.font=`700 ${h*.26}px ${FONT}`;g.fillText('그대 서강의 자랑이듯',w*.83,h*.32,w*.3);g.fillText('서강 그대의 자랑이어라',w*.83,h*.7,w*.3)});
    pl(0,4.5,11,4.7,.06,(g,w,h)=>{g.fillStyle='#f7eef0';g.fillRect(0,0,w,h);g.fillStyle='#dfe9f4';for(const[a,b,r]of[[.12,.72,.09],[.2,.78,.08],[.06,.8,.08],[.86,.7,.1],[.94,.78,.09],[.78,.8,.07]]){g.beginPath();g.arc(w*a,h*b,w*r*.7,0,7);g.fill()}for(const s of[0,1])for(let i=0;i<7;i++){const x=s?w-w*.035*i:w*.035*i,y=h*(.06+.11*sin(i/6*PI/2));g.fillStyle=i%2?'#b3303c':'#e9a0a8';g.beginPath();g.moveTo(x-w*.014,y);g.lineTo(x+w*.014,y);g.lineTo(x,y+h*.09);g.fill()}
     g.fillStyle='#3a2a2e';g.font=`700 ${h*.075}px ${FONT}`;g.fillText('2026년 9월',w/2,h*.13);g.font=`700 ${h*.115}px ${FONT}`;g.fillText('서강대학교 잡페어',w/2,h*.25);g.lineJoin='round';g.font=`900 ${h*.17}px ${FONT}`;g.lineWidth=h*.06;g.strokeStyle='#b3303c';g.strokeText('SOGANG',w/2,h*.42);g.fillStyle='#ffe9ec';g.fillText('SOGANG',w/2,h*.42);g.font=`900 ${h*.23}px ${FONT}`;g.lineWidth=h*.05;g.strokeStyle='#3a2a2e';g.strokeText('JOB FAIR',w/2,h*.61);g.fillStyle='#fff';g.fillText('JOB FAIR',w/2,h*.61);g.fillStyle='#3a2a2e';g.font=`700 ${h*.07}px ${FONT}`;g.fillText('9/1(화) - 9/4(금)  10:00 - 17:00',w/2,h*.78);g.fillText('체육관',w/2,h*.855);g.fillStyle='#a3222f';g.fillRect(0,h*.9,w,h*.1);g.fillStyle='#fff';g.font=`700 ${h*.05}px ${FONT}`;g.fillText('서강대학교 학생 누구나 참여 가능!',w*.25,h*.952)});
    // 학교 안내도
    box(0,-.5,.9,3.6,2.5,.16,0x2b2f33);pl(0,1.15,3.2,1.5,1,(g,w,h)=>{g.fillStyle='#bfe0ef';g.fillRect(0,0,w,h);g.fillStyle='#8cc07a';g.beginPath();g.ellipse(w*.45,h*.55,w*.36,h*.34,0,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=h*.05;g.beginPath();g.moveTo(w*.1,h*.6);g.quadraticCurveTo(w*.4,h*.1,w*.76,h*.5);g.quadraticCurveTo(w*.5,h*.9,w*.14,h*.64);g.stroke();g.fillStyle='#c98a5a';for(let i=0;i<11;i++)g.fillRect(w*(.16+hs2(i,2)*.56),h*(.3+hs2(i,5)*.46),w*.05,h*.08);g.fillStyle='#24303a';g.font=`700 ${h*.12}px ${FONT}`;g.fillText('캠퍼스 안내도',w*.82,h*.16,w*.3)})});
  // 현수막과 정문을 가리는 가로수는 뽑는다
  for(const A of TR)for(let i=A.length;i--;){const t=A[i],[u,v]=L(t[0],t[1]),X=t[0]-BP[0],Z=t[1]-BP[1],a=X*cos(bry)-Z*sin(bry),b=X*sin(bry)+Z*cos(bry);if(!(ins(u,v,2)&&v>-1||abs(a)<15&&b>0&&b<14))continue;A.splice(i,1);const c=cells.get(floor(t[0]/24)+floor(t[1]/24)*1000);if(c)for(let j=c.length;j--;)if(abs(c[j].x-t[0])<.05&&abs(c[j].z-t[1])<.05&&c[j].a<.4)c.splice(j,1)}
  // 막돌담: 줄지어 쌓은 거친 돌
  const rub=(P,hg=1)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,Math.round(l/2.4));for(let j=0;j<n;j++){const t=(j+.5)/n,u=lerp(a[0],b[0],t),v=lerp(a[1],b[1],t),[x,z]=W(u,v);if(GK[gi(x,z)]||ins(u,v,.3)||onR(u,v,.4))continue;const r=ry+atan2(-(b[1]-a[1]),b[0]-a[0]);setP(x,hgt(x,z),z,r);addCol(0,0,l/n,.6,.9);XF=null;later(x,z,r,hgt(x,z),()=>{const w=l/n;box(0,-1,0,w+.02,1.75,.5,0x6d6a63);for(let k=0;k<(touch?4:11);k++){const a=(hs2(k,j+u)-.5)*w,y=.08+(k%3)*.24;for(const s of[-1,1])B.flat.geo(SPH,a,y,s*.22,[0x8b8880,0x77746c,0x9a968c,0x6a675f][(k+j)%4],.3,.16,.14)}box(0,.74,0,w+.04,.08,.6,0x8d897f);if(hg)for(let k=0;k<3;k++)B.flat.geo(SPH,(k-1)*w/3,.95,-.75,[0x3f6a34,0x4a7a3a,0x38602f][k],.55,.5,.5)})}}};
  rub([[-8.6,2.4],[-8.8,8],[-7.6,13],[-5.6,18],[-3.2,22.5],[.2,27.5],[3.5,32]]);rub([[-8.6,2.4],[-15,1.6],[-24,3]]);
  {const A=[];for(let d=-15;d<=15;d+=3){const p=off(E0,clamp(NB[0]+d,0,E0.L),sg*(E0.hw+E0.sw+1.1)),q=L(p[0],p[1]);if(q[0]>16.5)A.push(q)}A.sort((a,b)=>a[0]-b[0]);rub(A)}
  later(gx,gz,ry,hgt(gx,gz),()=>{const F=B.flat,y0=hgt(gx,gz),Y=(u,v=0)=>hgt(...W(u,v))-y0,st=0xd3cfc5,jt=0xa8a399,ca=0xe2dfd6,gn=0x2f6a50,
     P=(u,v,d)=>{const[x,z]=W(u,v),k=GK[gi(x,z)];return[x,hgt(x,z)+(k==1?.27:.2)+d,z]},raw=fn=>{const X=XF;XF=null;fn();XF=X},q4=(p,c,d=.03)=>raw(()=>{chunk(...W(...p[0]));B.flat.poly(p.map(a=>P(a[0],a[1],d)),[0,1,0],col(c))}),
     plate=(u,y,w,h,v,dr,al,r=0)=>{const[x,z]=W(u,v);label(w,h,x,y0+Y(u,v)+y,z,ry+r,dr,1,al)};
    // ── 아스팔트 ──
    raw(()=>{const c=col(0x47484a),nd=(u,v)=>{if(v<4)return 99;const[x,z]=W(u,v);return nearRoad(x,z,e=>e==E0).d-E0.hw-E0.sw};for(let v=-25;v<33;v+=1.2){const a=sgE(v),b=sgE(min(33,v+1.2)),v1=min(33,v+1.2),n=14;for(let i=0;i<n;i++){const p=[[lerp(a[0],a[1],i/n),v],[lerp(a[0],a[1],(i+1)/n),v],[lerp(b[0],b[1],(i+1)/n),v1],[lerp(b[0],b[1],i/n),v1]],m=[(p[0][0]+p[2][0])/2,v+.6];if(GK[gi(...W(...m))]==2||nd(...m)<.9)continue;chunk(...W(...m));B.flat.poly(p.map(q=>P(q[0],q[1],0)),[0,1,0],c)}
      for(const s of[0,1]){const p=[a[s],v],r=[b[s],v1];if(nd(p[0],p[1])<.5||road(p[0],p[1],.5)||v<-7&&onR(p[0]+(s?1:-1),p[1],.2))continue;const o=s?.3:-.3;B.flat.poly([P(p[0],v,.14),P(p[0]+o,v,.14),P(r[0]+o,v1,.14),P(r[0],v1,.14)],[0,1,0],col(0xb9b5ab));B.flat.poly([P(p[0],v,-.05),P(r[0],v1,-.05),P(r[0],v1,.14),P(p[0],v,.14)],[s?-K:K,0,s?S:-S],col(0xa39f95))}}
      // 큰길과 만나는 턱: 길의 선을 그대로 따라간다
      for(let t=1;t<E0.L-1.2;t+=1.2){const m=off(E0,t+.6,sg*(E0.hw+E0.sw)),[u,v]=L(m[0],m[1]);if(!ins(u,v,.2))continue;const o=[E0.hw-.1,E0.hw+.7,E0.hw+E0.sw,E0.hw+E0.sw+2],g=(t,i)=>{const p=off(E0,t,sg*o[i]);const w=i==1?off(E0,t,sg*(E0.hw+1.6)):p;return[p[0],max(hgt(p[0],p[1]),hgt(w[0],w[1]))+[.07,.31,.31,.22][i],p[1]]};chunk(m[0],m[1]);for(let i=0;i<3;i++){const q=[g(t,i),g(t+1.25,i),g(t+1.25,i+1),g(t,i+1)];B.flat.poly(q,[0,1,0],c)}}});
    // 문 밖 왼쪽 인도: 붉은 벽돌 섞인 바닥
    raw(()=>{for(let v=2.8;v<29;v+=1.3){const e=sgE(v),f=sgE(v+1.3);for(let i=0;i<2;i++){const a=[e[0]-.3-i*1.05,v],b=[e[0]-1.35-i*1.05,v],c=[f[0]-1.35-i*1.05,v+1.3],d=[f[0]-.3-i*1.05,v+1.3];if(GK[gi(...W(...a))])continue;chunk(...W(...a));B.walk.poly([P(...a,-.06),P(...b,-.06),P(...c,-.06),P(...d,-.06)],[0,1,0],col([0xa88a7c,0x9fa096,0xb09a8a][Math.round(v*2+i)%3]),[[0,0],[1,0],[1,1],[0,1]])}}});
    // 길바닥 그림: 횡단보도, 정지선, 화살표, 과속방지턱, 빗금
    raw(()=>{for(let s=rd.s-34;s<rd.s+34;s+=1.15){if(s<1||s>E0.L-1||Math.round(s/1.15)%2)continue;const g=(t,o)=>{const p=off(E0,t,sg*(E0.hw+o));return[p[0],hgt(p[0],p[1])+.36,p[1]]},m=off(E0,s,sg*(E0.hw+2)),[u,v]=L(m[0],m[1]);if(!ins(u,v,-.4))continue;chunk(m[0],m[1]);B.flat.poly([g(s-.34,.5),g(s+.34,.5),g(s+.34,3.5),g(s-.34,3.5)],[0,1,0],col(0xf1f0ea))}});
    const arr=(u,v,d)=>{q4([[u-.11,v-1],[u+.11,v-1],[u+.11,v+1],[u-.11,v+1]],0xf1f0ea);const t=v+d*1;q4([[u-.42,t],[u+.42,t],[u,t+d*1.1],[u,t+d*1.1]],0xf1f0ea)};
    arr(3.4,4.6,-1);arr(-3.4,4.6,1);arr(3.6,-7,-1);arr(-4,-5,1);arr(8,-16,-1);
    q4([[-6.2,8],[-.5,8],[-.5,8.35],[-6.2,8.35]],0xf1f0ea);
    for(const[a,b,v]of[[-6.3,6.3,-.6]])for(let u=a,i=0;u<b-.01;u+=.9,i++)q4([[u,v-.9],[min(b,u+.9),v-.9],[min(b,u+.9),v+.9],[u,v+.9]],i%2?0xe6b53a:0xe9e8e2,.05);
    for(let i=0;i<9;i++){const v=-9.5-i*1.15;q4([[-11.6,v],[-5.2-i*.35,v-2.2],[-5.2-i*.35,v-2.65],[-11.6,v-.45]],0xeceae4)}
    q4([[-4.8,-9.4],[-4.55,-9.4],[-8.1,-22.4],[-8.4,-22.4]],0xeceae4);
    for(const[u,v]of[[-5.4,-11],[-6,-13.4],[-6.7,-15.8],[-7.3,-18.2],[-10.6,-10.4],[-10.9,-12.4]]){const y=Y(u,v)+.2;F.box(u,y,v,.5,.05,.5,0xd8502a);F.geo(new T.ConeGeometry(.2,.75,10),u,y+.42,v,0xe8582c);F.geo(CYL,u,y+.45,v,0xf4f2ea,.115,.14,.115)}
    // ── 가운데 규제봉 ──
    for(let i=0;i<5;i++){const v=2+i*1.35,y=Y(0,v)+.2;for(let k=0;k<6;k++)F.geo(CYL,-.1,y+.09+k*.17,v,k%2?0xf0c020:0x1b1c1e,.075,.17,.075);F.box(-.1,y,v,.36,.05,.36,0x1b1c1e);addCol(-.1,v,.2,.2,1)}
    // ── 돌기둥 ── 잔다듬 화강암, 줄눈
    const blk=(u,v,w,h,d)=>{const y=Y(u,v);F.box(u,y-1.5,v,w,h+1.5,d,st);for(let i=1;i*.72<h-.1;i++)F.box(u,y+i*.72,v,w+.02,.035,d+.02,jt);for(const s of[-1,1]){F.box(u,y,v+s*(d/2+.005),.03,h,.02,jt);F.box(u+s*(w/2+.005),y,v,.02,h,.03,jt)}addCol(u,v,w,d,h)};
    // 왼쪽: 등을 얹은 겹기둥과 낮은 기둥, 초록 철문, 비탈진 날개담
    blk(-7.5,0,1.25,4.6,1.5);blk(-8.9,0,1.3,4.2,1.3);F.box(-7.5,Y(-7.5)+4.6,0,1.4,.14,1.65,ca);F.box(-8.9,Y(-8.9)+4.2,0,1.45,.14,1.45,ca);B.neon.geo(SPH,-7.9,Y(-7.5)+5.05,0,0xf4f6f2,.34,.34,.34);
    blk(-12.2,-.2,1.3,3.3,1.2);F.box(-12.2,Y(-12.2)+3.3,-.2,1.45,.14,1.35,ca);
    for(let i=0;i<5;i++){const u=-13.6-i*1.5,h=2.3-i*.32;F.box(u,Y(u)-1,-.3-i*.15,1.52,1+h,.5,i%2?0xc9c5ba:st);F.box(u,Y(u)+h,-.3-i*.15,1.56,.12,.66,ca);addCol(u,-.3-i*.15,1.5,.5,h)}
    const leaf=(u,v,l,d)=>{const y=Y(u,v)+.1;for(let i=0;i<=l/.3;i++){const t=i*.3;F.box(d?u:u+t,y,d?v-t:v,.05,2,.05,gn)}for(const q of[.1,1,1.95])F.box(d?u:u+l/2,y+q,d?v-l/2:v,d?.08:l,.09,d?l:.08,gn);addCol(d?u:u+l/2,d?v-l/2:v,d?.2:l,d?l:.2,2)};
    leaf(-6.7,-.8,3.2,1);leaf(-11.5,-.1,1.9,0);leaf(6.7,-.8,3.2,1);
    // 오른쪽: 구멍 뚫린 두 기둥과 비스듬히 내려오는 팔
    {const a=7.55,b=9.75,c=14.6,y=Y(8.6),yc=Y(c);blk(a,0,1.25,6.1,1.5);blk(b,0,1.15,6.1,1.5);for(const[h,t]of[[.0,.9],[2.5,.8],[4.05,.5],[5.3,.9]])F.box((a+b)/2,y+h,0,b-a,t,1.3,st);F.box((a+b)/2,y+1.1,-.2,1.1,1.4,.5,0xb5b0a5);F.box((a+b)/2,y+6.1,0,b-a+1.35,.16,1.65,ca);
     sgSide([[b+.4,y+6.1],[b+.4,y+5.05],[c-.5,yc+3.2],[c+.75,yc+3.2],[c+.75,yc+4.15],[c-.2,yc+4.3]],1.35,st);for(let i=1;i<5;i++){const t=i/5,u=lerp(b+.4,c-.3,t),h=lerp(y+5.6,yc+3.75,t);F.box(u,h-.52,0,.035,1.02,1.38,jt)}blk(c,0,1.3,3.25,1.35);
     const pl=(g,w,h)=>{g.fillStyle='#d9d5ca';g.fillRect(0,0,w,h);sgShield(g,w/2,h*.09,w*.62);g.fillStyle='#24262a';g.font=`700 ${h*.13}px "Gowun Batang",${FONT}`;[...'서강대학교'].forEach((t,i)=>g.fillText(t,w/2,h*(.27+i*.158)))};plate(a,2.75,.86,3.9,.78,pl);
     F.box(c,yc+1.7,.72,.5,.34,.06,0x2a5fb0);
     raw(()=>{for(let v=-5;v<5;v+=1.3){const u0=max(10.5,(sgE(v)||[0,10])[1]+.35);if(u0<14)B.walk.poly([P(u0,v,.02),P(14,v,.02),P(14,v+1.3,.02),P(u0,v+1.3,.02)],[0,1,0],col(0xa39a8c),[[0,0],[2,0],[2,1],[0,1]])}})}
    // 경비실: 짙은 모임지붕
    {const u=18.4,v=-4.6,y=Y(u,v);if(!road(u,v,2)){F.box(u,y-1.5,v,3.6,2.5,3,st);B.glassB.box(u,y+1,v,3.5,1.5,2.9,0x8fb0bd);F.box(u,y+2.5,v,4.5,.2,3.9,0x3b3f44);spire(u,y+2.7,v,3,1.5,0x45494e);addCol(u,v,3.7,3.1,3);plate(u,2.2,1.6,.3,v+1.56,(g,w,h)=>{g.fillStyle='#3b3f44';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font=`700 ${h*.72}px ${FONT}`;g.fillText('정문 안내',w/2,h*.54)})}}
    // 초록 그늘막과 나무 화분, 백범로 표지 기둥
    {const u=-11.6,v=10,y=Y(u,v);F.box(u,y,v,.16,3,.16,0x3a4a44);F.geo(new T.ConeGeometry(3,.9,4).rotateY(PI/4),u,y+3.2,v,0x1f5a48);F.box(u,y+.0,v,1.3,.12,1.3,0x6d7377);for(const s of[-1,1]){F.box(u+s*1.3,y+.42,v,.5,.08,2,0x9a6a40);F.box(u+s*1.3,y,v,.3,.42,1.6,0x5b6266)}addCol(u,v,.4,.4,3)}
    {const e=sgE(13.5),u=e[0]-1.1,v=13.5,y=Y(u,v)+.1;cyl(.75,.5,.6,u,y,v,0x4a3a30,'flat',14);F.geo(SPH,u,y+1.4,v,0x2f6a2c,1.15,1.05,1.15);F.geo(SPH,u+.3,y+1.7,v-.2,0x3d7a35,.85,.75,.85);addCol(u,v,1.4,1.4,2)}
    {const e=sgE(21),u=e[0]-1,v=21,y=Y(u,v);F.geo(CYL,u,y+3.6,v,0x9aa3a8,.16,7.4,.16);F.geo(CYL,u,y+.2,v,0x7d868b,.34,.5,.34);F.box(u-1.3,y+5,v,2.6,.09,.09,0x9aa3a8);addCol(u,v,.4,.4,7);F.box(u-.05,y+2.9,v+.3,.5,1.1,.3,0x1c1f22);B.neon.box(u-.05,y+3.5,v+.46,.3,.34,.03,0xff3a2a);plate(u-1.5,4.45,2.3,.72,v+.02,(g,w,h)=>{g.fillStyle='#23409a';g.beginPath();g.moveTo(0,h/2);g.lineTo(w*.08,0);g.lineTo(w*.92,0);g.lineTo(w,h/2);g.lineTo(w*.92,h);g.lineTo(w*.08,h);g.fill();g.fillStyle='#fff';g.font=`700 ${h*.4}px ${FONT}`;g.fillText('백범로',w/2,h*.34);g.font=`700 ${h*.24}px ${FONT}`;g.fillText('Baekbeom-ro',w/2,h*.72);g.fillText('31',w*.13,h*.5);g.fillText('35',w*.87,h*.5)},1)}
    // ── 마당 안쪽 ── 현수막 비계, 시계, 알림판
    {const u=-13.6,v=-13.5,y=Y(u,v);for(const s of[-1,1])for(const d of[-.3,.3])F.box(u+s*1.5,y,v+d,.07,4.6,.07,0xaab2b6);for(let i=0;i<6;i++)for(const s of[-1,1])F.box(u+s*1.5,y+.4+i*.8,v,.05,.05,.6,0xaab2b6);F.box(u,y+4.5,v,3.1,.07,.6,0xaab2b6);F.box(u,y+2,v+.34,2.8,2.5,.05,0xf4f2ec);plate(u,3.25,2.7,2.4,v+.39,(g,w,h)=>{g.fillStyle='#f6f4ee';g.fillRect(0,0,w,h);for(let i=0;i<26;i++){g.fillStyle=['#a9c98a','#e9c7d2','#d9dfa8'][i%3];g.beginPath();const a=i/26*6.28;g.arc(w/2+cos(a)*w*.4,h/2+sin(a)*h*.4,w*.05,0,7);g.fill()}g.fillStyle='#4a4a58';g.font=`700 ${h*.17}px ${FONT}`;g.fillText('서강 축제',w/2,h*.44);g.font=`700 ${h*.09}px ${FONT}`;g.fillText('청년광장에서 만나요',w/2,h*.62)});addCol(u,v,3.2,.8,4)}
    const gull=(u,y,v,r=0)=>sub(u,v,r,()=>{for(const s of[-1,1])F.poly([[0,y,.1],[s*.75,y+.32,0],[s*1.5,y+.12,-.1],[s*.7,y+.12,-.16]],[0,1,0],col(0xf2f3f0));for(const s of[-1,1])F.poly([[0,y-.01,.1],[s*.7,y+.11,-.16],[s*1.5,y+.11,-.1],[s*.75,y+.31,0]],[0,-1,0],col(0xd5d8d6));F.geo(SPH,0,y+.04,0,0xf2f3f0,.13,.1,.36)});
    {const u=-7.3,v=-25.9,y=Y(u,v);for(const s of[-.22,.22])F.box(u+s,y,v,.07,5.3,.07,0xc9cfd2);for(const s of[-1,1])sgBeam(s>0?u+.2:u-1.3,s>0?y+4.9:y+5.6,s>0?u+1.3:u-.2,s>0?y+5.6:y+4.9,.07,.07,0xc9cfd2,v);const fc=(g,w,h)=>{g.fillStyle='#f6f6f2';g.beginPath();g.arc(w/2,h/2,w*.48,0,7);g.fill();g.strokeStyle='#30343a';g.lineWidth=w*.04;g.stroke();for(let i=0;i<12;i++){const a=i*PI/6;g.beginPath();g.moveTo(w/2+cos(a)*w*.37,h/2+sin(a)*w*.37);g.lineTo(w/2+cos(a)*w*.43,h/2+sin(a)*w*.43);g.stroke()}g.lineWidth=w*.05;g.beginPath();g.moveTo(w/2,h/2);g.lineTo(w*.34,h*.36);g.moveTo(w/2,h/2);g.lineTo(w*.56,h*.16);g.stroke()};cyl(.01,.01,.01,u,y,v,0xffffff);plate(u,5.5,1.1,1.1,v+.1,fc,1);plate(u,5.5,1.1,1.1,v-.1,fc,1,PI);addCol(u,v,.6,.3,5)}
    {const u=-7,v=-23.4,y=Y(u,v);F.box(u,y,v,1.15,2.5,.16,0x24282c);plate(u,1.35,.95,1.9,v+.1,(g,w,h)=>{g.fillStyle='#2c3238';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font=`700 ${w*.15}px ${FONT}`;g.fillText('건물 안내',w/2,h*.08);g.textAlign='left';g.font=`${w*.105}px ${FONT}`;['↖ 토마스 모어관','↖ 가브리엘관','↑ 메리홀','↑ 로욜라도서관','↗ 본관','↗ 우정원','↗ 체육관'].forEach((t,i)=>g.fillText(t,w*.1,h*(.2+i*.105)));g.textAlign='center'});addCol(u,v,1.2,.3,2.4)}
    // 안쪽 두 갈래 길의 차단기
    for(const[u,v,d]of[[-10.9,-25.6,1],[8.6,-25.4,-1]]){const y=Y(u,v)+.15;F.box(u,y,v,.5,1.2,.5,0xe9e6df);F.box(u,y+.9,v+.27,.36,.16,.02,0xb3303c);for(let i=0;i<8;i++){const a=i*.4,b=a+.4,t=1.2;sgBeam(d>0?u+a*cos(t):u-b*cos(t),d>0?y+1.1+a*sin(t):y+1.1+b*sin(t),d>0?u+b*cos(t):u-a*cos(t),d>0?y+1.1+b*sin(t):y+1.1+a*sin(t),.1,.06,i%2?0xd8382c:0xf4f2ec,v)}addCol(u,v,.5,.5,1.3)}
    // 갈매기 등
    for(const[u,v]of[[4.6,-36],[-6.6,-36],[12.6,-12]]){const y=Y(u,v);F.geo(CYL,u,y+2.7,v,0x4a5258,.08,5.4,.08);gull(u,y+5.4,v);B.neon.box(u,y+5.1,v,.5,.16,.3,0xfff0cc);B.glow.flat(u,y+.25,v,10,10,0xffdf9f);addCol(u,v,.25,.25,5)}
    // 현수막 줄
    for(let i=0;i<4;i++){const u=12.9+i*.15,v=-15.5-i*2.6,y=Y(u,v);sub(u,v,-PI/2,()=>{F.box(0,y+.7,0,2.3,.75,.04,[0xf4f2ec,0x2f62b0,0xf4f2ec,0xd9e6f2][i]);for(const s of[-1,1])F.box(s*1.15,y,0,.05,1.5,.05,0x9a9f9f)})}
  });
  // ── 알바트로스탑 섬 ──
  const[tu,tv]=L(ax,az),y1=5;
  later(ax,az,ry,y1,()=>{const F=B.flat,gr=0xd6d2c8,N=touch?14:28,arc=(rx,rz,y,c,m)=>{const Q=[];for(let i=0;i<=N;i++){const a=i/N*PI;Q.push([cos(a)*rx,sin(a)*rz])}for(let i=0;i<N;i++){const a=Q[i],b=Q[i+1];B[m||'flat'].poly([[0,y,0],[b[0],y,b[1]],[a[0],y,a[1]]],[0,1,0],col(c),m=='walk'?[[0,0],[b[0]/3,b[1]/3],[a[0]/3,a[1]/3]]:undefined);B.flat.poly([[a[0],y-.5,a[1]],[a[0],y,a[1]],[b[0],y,b[1]],[b[0],y-.5,b[1]]],[(a[0]+b[0])/2/rx,0,(a[1]+b[1])/2/rz],col(0xa8a399))}};
    arc(6.3,7.6,.34,0xc6c2b8);arc(6,7.3,.37,0xb5b0a6,'walk');box(0,-.6,-3.6,12.6,.94,7.2,0x5f8f40);
    // 계단과 단
    for(let i=0;i<6;i++)box(0,.2,3.9-i*.42,5.4,.3+i*.2,.44,i%2?0xc9c5ba:0xd3cfc5);box(0,.2,0,5.4,1.42,3.2,0xcdc9be);box(0,1.62,0,5.6,.1,3.3,0xdedbd2);for(const s of[-1,1]){box(s*3,.2,1.2,.6,1.5,5.6,0xbdb8ac);box(s*3,1.7,1.2,.72,.1,5.7,0xd8d4ca)}
    // 탑: 위로 갈수록 가는 두 쪽 돌. 가운데 틈이 선다
    {const H=12.6,n=15,y=1.72,R=t=>1.45*(1-t)+.03;box(0,y-.05,0,3,.35,2.4,0xb5b0a5);for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,g=new T.CylinderGeometry(R(b)*1.414,R(a)*1.414,H/n-.03,4);g.rotateY(PI/4);F.geo(g,0,y+.3+(a+b)/2*H,0,[0xdcd9d0,0xd0ccc2,0xd7d3c9][i%3],1,1,.72)}
     for(const s of[-1,1])F.poly([[-.055,y+.3,s*(1.46*.72+.012)],[.055,y+.3,s*(1.46*.72+.012)],[.012,y+.3+H*.94,s*(R(.94)*.72+.02)],[-.012,y+.3+H*.94,s*(R(.94)*.72+.02)]],[0,0,s],col(0x5c5a55));
     const w=(u,v)=>[ax+u*K+v*S,az-u*S+v*K],p=w(0,1.33);label(1.25,1.9,p[0],y1+y+1.5,p[1],ry,(g,W,h)=>{sgShield(g,W/2,h*.28,W*.55);g.fillStyle='#2a2c30';g.font=`700 ${W*.2}px "Gowun Batang",${FONT}`;g.fillText('알바트로스',W/2,h*.74);g.font=`700 ${W*.12}px ${FONT}`;g.fillText('SOGANG',W/2,h*.9)},1,1);addCol(0,0,3,2.4,14)}
    // 분재 화분
    for(let i=0;i<8;i++){const a=(.07+i/7*.86)*PI,x=cos(a)*5.3,z=sin(a)*6.5;cyl(.55,.32,.42,x,.37,z,0x2a2420,'flat',12);box(x,.75,z,.1,.5,.1,0x6a4a34);const c=[0x3d6f34,0x4f8040,0x8a6a4a,0x35632f][i%4];F.geo(SPH,x,1.35,z,c,.62,.36,.6);F.geo(SPH,x+.25,1.65,z-.1,c,.4,.28,.4);addCol(x,z,.9,.9,1.5)}
    // 탑 둘레 떨기나무
    for(let i=0;i<(touch?8:18);i++){const s=i%2?1:-1,x=s*(3.9+hs2(i,2)*1.9),z=-6.4+hs2(i,4)*8.2,r=.7+hs2(i,6)*.6;F.geo(SPH,x,.5+r*.5,z,[0x34612e,0x42753a,0x2d5729,0x4f8444][i%4],r,r*.85,r)}for(let i=0;i<5;i++)F.geo(SPH,-4+i*2,1,-5.8,[0x3a6a33,0x2f5c2b][i%2],1.2,1,1)});
  setP(ax,y1,az,ry);addCol(0,0,5.6,3.2,1.7);XF=null;
  for(const[u,v,k]of[[-10.6,-4,1.25],[-15.5,-18.5,1.35],[-14.5,-22,1.3],[11.9,-5.4,1.2],[13.4,-8.5,1.25],[14,-20,1.35],[-4.6,-36.5,1.5],[3,-37.5,1.6],[-1.2,-39,1.5]]){const[x,z]=W(u,v);if(!onR(u,v,1.2)&&!GK[gi(x,z)]&&occ[gi(x,z)]!=1)tree(x,z,k,0,1)}
  for(const[u,v,a,b,n]of[[-11.6,10,3,2,6],[-8,16,1,3,4],[0,-15,7,4,6],[-1.2,-22.4,4,.6,4]]){const[x,z]=W(u,v);CROWD.push({x,z,s:S,c:K,a,b,n:touch?ceil2(n/2):n})}
}
const ceil2=v=>Math.ceil(v);
