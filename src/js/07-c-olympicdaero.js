/* ═════ 올림픽대로 ═════  (07-buildings.js의 블록이 이어진다)
   선형과 나들목은 03i-olympicdaero-map.js, 다리 밑으로 낮아지는 높이는 04-geography.js, 노면과 차선은 06-roads.js가 맡는다.
   여기서는 중앙분리대, 양팔 가로등, 난간, 안내판을 세운다. 노량진 쪽 노들로 합류부는 사용자가 준 사진(한강대교에서 본 63빌딩)을 따랐다 */
{const XP=E.filter(e=>e.xp),clr=(e,s,o,m=1.5)=>{const p=off(e,clamp(s,0,e.L),o);return!inAs(p[0],p[1],e,m)&&!joinAt(p[0],p[1],roadY(e,clamp(s,0,e.L)),e,m-.3)},
  P=(e,s,o,y)=>{const c=clamp(s,0,e.L),p=off(e,c,o);return[p[0],roadY(e,c)+y,p[1]]},
  Qd=(v,n,c,m='flat',uv)=>{chunk(v[0][0],v[0][2]);B[m].poly(v,n,col(c),uv||v.map(()=>[0,0]))},
  // 길을 따라가는 벽: o0(아래)에서 o1(위)로 기운 면
  side=(e,s,t,o0,y0,o1,y1,sg,c)=>{const p=at(e,(s+t)/2);Qd([P(e,s,o0,y0),P(e,t,o0,y0),P(e,t,o1,y1),P(e,s,o1,y1)],[-p.tz*sg,.15,p.tx*sg],c)},
  lid=(e,s,t,a,b,y,c,m='flat')=>{const v=[P(e,s,a,y),P(e,t,a,y),P(e,t,b,y),P(e,s,b,y)];Qd(v,[0,1,0],c,m,v.map(k=>[k[0]/8,k[2]/8]))},
  rd=(e,s,t,a0,b0,a1,b1,y)=>{const v=[P(e,s,a0,y),P(e,t,a1,y),P(e,t,b1,y),P(e,s,b0,y)];chunk(v[0][0],v[0][2]);B.road.poly(v,[0,1,0],new T.Color(.5,0,.5),v.map(k=>[k[0]/8,k[2]/8]))},
  box1=(e,s,o,fn)=>{const c=clamp(s,0,e.L),p=off(e,c,o);setP(p[0],roadY(e,c),p[1],atan2(p[2].tx,p[2].tz));fn();XF=null},
  CC=0xc9c4b6,CD=0xaaa598;
 // 노들로 합류부: 여의도를 지나 한강대교 바로 앞까지 남쪽(o>0)에 두 차로가 나란히 붙는다
 // 램프 마디에서 나뉜 본선 두 토막을 하나로 이어 붙인 가짜 길 SE 위에 짓는다
 const s1=XP.find(e=>e.a===ND.xnrj),s2=XP.find(e=>e.a===s1.b),SE=(()=>{const L=s1.L+s2.L,n=Math.round(L/2),q=[],yp=[];for(let i=0;i<=n;i++){const s=i/n*L,e=s<s1.L?s1:s2,t=s<s1.L?s:s-s1.L,p=at(e,t);q.push([p.x,p.z]);yp.push(roadY(e,t))}return{q,yp,L,ds:L/n,hw:s1.hw,sw:s1.sw,a:s1.a,b:s2.b}})(),S0=222,S1=s1.L+100,sk=s=>ss(S0,S0+46,s)*(1-ss(S1-46,S1,s)),inS=(e,s)=>{const t=e===s1?s:e===s2?s+s1.L:-1;return t>S0&&t<S1};
 let G0=0;for(const e of XP)e.g0=G0,G0+=e.L;
 for(const e of XP){const w=e.hw,ea=e.j0>0||e.a.e.length<3,eb=e.j1>0||e.b.e.length<3,a=e.j0+(ea?5:0),b=e.L-e.j1-(eb?5:0),ph=(d,o)=>a+((o-e.g0-a)%d+d)%d;
  for(let s=0;s<e.L-.01;s+=6){const t=min(e.L,s+6),m=(s+t)/2;
   // 길어깨
   for(const q of[-1,1])if(clr(e,m,q*(w+1),0)){rd(e,s,t,q>0?w:-w-2,q>0?w+2:-w,q>0?w:-w-2,q>0?w+2:-w,.03);
     if(q>0&&inS(e,m))continue;
     // 난간: 콘크리트 턱 위에 쇠 가로대 둘
     side(e,s,t,q*(w+1.62),0,q*(w+1.7),.62,-q,CC);side(e,s,t,q*(w+2.05),-1.4,q*(w+2),.62,q,CD);lid(e,s,t,q>0?w+1.7:-w-2,q>0?w+2:-w-1.7,.62,0xd8d3c6);
     for(const y of[.86,1.18]){side(e,s,t,q*(w+1.8),y,q*(w+1.8),y+.14,-q,0xb4bcc0);side(e,s,t,q*(w+1.92),y,q*(w+1.92),y+.14,q,0x98a1a5)}
     box1(e,m,q*(w+1.86),()=>{for(const z of[-1.5,1.5])B.flat.box(0,.6,z,.12,.8,.14,0x8d969a);addCol(0,0,.4,6.2,1.4)})}
   // 중앙분리대
   if(m>a&&m<b){for(const q of[-1,1]){side(e,s,t,q*.34,0,q*.2,.34,q,CD);side(e,s,t,q*.2,.34,q*.12,.95,q,CC)}lid(e,s,t,-.12,.12,.95,0xdcd7ca);box1(e,m,0,()=>{addCol(0,0,.5,5.4,1);dt(0,.95,0,.06,.34,.3,0xe8a52c)})}
   for(const q of[-1,1])if(m>a&&m<b)lid(e,s,t,q>0?.52:-.66,q>0?.66:-.52,.046,0xf0b52c,'mark')}
  // 분리대 끝의 노랑 검정 빗금통
  for(const s of[...(ea?[a]:[]),...(eb?[b]:[])])box1(e,s,0,()=>{for(let k=0;k<4;k++)B.flat.geo(new T.CylinderGeometry(.42,.42,.28,14),0,.14+k*.28,0,k%2?0x1c1c1e:0xf0b52c);addCol(0,0,.9,.9,1.2)});
  // 가로등: 분리대의 양팔 등과 강 쪽의 외팔 등
  for(let s=ph(34,16),k=0;s<b-3;s+=34,k++){const u=off(e,s,0),o=olD(u[0],u[1])>20&&hypot(u[0]-UPS.x,u[1]-UPS.z)>UPS.HR+5;if(!o)continue;box1(e,s,0,()=>{B.flat.box(0,.9,0,.2,9.6,.2,0x69757b);B.flat.box(0,10.4,0,8.4,.13,.13,0x69757b);for(const q of[-1,1]){B.flat.box(q*4.3,10.3,0,1.3,.16,.42,0x59646a);B.neon.box(q*4.3,10.22,0,1,.08,.34,0xffe3b0)}colUp=1;colUp=0});for(const q of[-1,1]){const g=off(e,s,q*6);drape(g[0],g[1],25,HQ?0xffd2a0:0xffb765)}
   const r=off(e,s+17,0),rv=dRiv(...off(e,s+17,-30).slice(0,2))<dRiv(...off(e,s+17,30).slice(0,2))?-1:1;if(s+17<b-2&&clr(e,s+17,rv*(w+1.9),3.4)&&olD(r[0],r[1])>24&&hypot(r[0]-UPS.x,r[1]-UPS.z)>UPS.HR+5)box1(e,s+17,rv*(w+2.3),()=>{B.flat.box(0,-.4,0,.2,10.4,.2,0x69757b);B.flat.box(-rv*1.9,9.9,0,3.8,.13,.13,0x69757b);B.flat.box(-rv*4,9.82,0,1.3,.16,.42,0x59646a);B.neon.box(-rv*4,9.74,0,1,.08,.34,0xffe3b0);addCol(0,0,.3,.3,9)})}
  // 이음매
  for(let s=ph(150,60);s<b-4;s+=150)for(const q of[-1,1])lid(e,s,s+.7,q>0?.7:-w-1.6,q>0?w+1.6:-.7,.044,0x8b8a84);
  }
 // 램프가 갈라지고 합쳐지는 자리: 본선과 램프 사이 빗금 안전지대, 주황 봉, 갈림목의 충격흡수통
 for(const e of E)if(e.rp){const top=e.rp=='rx'||e.rp=='wu';let last=null;for(let k=0;k<e.L;k+=1.9){const s=top?k:e.L-k,p=at(e,s),r=nearRoad(p.x,p.z,o=>o.xp);if(r.d>40)break;const g=r.d-r.e.hw-e.hw+.9,q=r.r>0?1:-1;if(g<.5||abs(roadY(e,s)-roadY(r.e,r.s))>1)continue;if(g>4.6){last=last||[p,r,s];break}
    const m=r.e.hw-.3,y=roadY(r.e,r.s)+.062,sl=(top?1:-1)*(q>0?1:1),f=(ds,o)=>{const z=off(r.e,clamp(r.s+ds,0,r.e.L),q*o);return[z[0],y,z[1]]},D=q>0?(top?1:-1):(top?-1:1);
    Qd([f(0,m),f(.5,m),f(.5+D*g*.6,m+g),f(D*g*.6,m+g)],[0,1,0],0xf4f2ea,'mark');if(Math.round(k/1.9)%3==0&&g>.9)box1(r.e,r.s,q*(m+g/2),()=>{B.flat.geo(new T.CylinderGeometry(.08,.13,.85,8),0,.43,0,0xe0562a);B.flat.box(0,.5,0,.2,.12,.2,0xf6f4ee)})}
   if(last){const[p,r]=last,q=r.r>0?1:-1,o=q*(r.d+r.e.hw-e.hw)/2;box1(r.e,r.s,o,()=>{for(let k=0;k<4;k++)B.flat.geo(new T.CylinderGeometry(.62,.62,.3,16),0,.15+k*.3,0,k%2?0x1c1c1e:0xf0b52c);addCol(0,0,1.2,1.2,1.3)})}
   // 동쪽 방향 램프의 낮은 난간 (고가 램프의 난간은 05b-bridge.js)
   if(!e.wb)for(let s=6;s<e.L-6;s+=4)for(const q of[-1,1]){const t=s+4,m=s+2,c=off(e,m,q*(e.hw+1.8));if([0,2,4].some(d=>{const z=off(e,s+d,q*(e.hw+1.8));return inAs(z[0],z[1],e,2)||joinAt(z[0],z[1],roadY(e,s+d),e,2.4)||GK[gi(z[0],z[1])]==2&&nearRoad(z[0],z[1],o=>o!==e).d<11}))continue;
     side(e,s,t,q*(e.hw+1.7),0,q*(e.hw+1.74),.5,-q,CC);side(e,s,t,q*(e.hw+2.05),-1.4,q*(e.hw+2),.5,q,CD);lid(e,s,t,q>0?e.hw+1.74:-e.hw-2,q>0?e.hw+2:-e.hw-1.74,.5,0xd8d3c6);for(const y of[.8]){side(e,s,t,q*(e.hw+1.86),y,q*(e.hw+1.86),y+.16,-q,0xb4bcc0);side(e,s,t,q*(e.hw+1.94),y,q*(e.hw+1.94),y+.16,q,0x98a1a5)}box1(e,m,q*(e.hw+1.88),()=>{B.flat.box(0,.5,0,.12,.4,.14,0x8d969a);addCol(0,0,.4,4.2,1.3)})}}

 // ── 노들로 합류부 (사진) ──
 {const e=SE,w=e.hw,LN=6.4,G=2.5;
  for(let s=S0;s<S1;s+=1.4){const p=at(e,s),K=sk(s);for(let o=w+1;o<w+4+(G+LN)*K;o+=1){const q=gi(p.x-p.tz*o,p.z+p.tx*o);if(GK[q]==2)continue;GY[q]=roadY(e,s);GK[q]=1;occ[q]=1}for(let o=w+12;o<w+21;o+=1.2){const q=gi(p.x-p.tz*o,p.z+p.tx*o);if(!GK[q]&&!occ[q])occ[q]=3}}
  for(let s=S0;s<S1-.01;s+=3){const t=min(S1,s+3),k0=sk(s),k1=sk(t),O=k=>w+2+(G+LN-2+1.6)*k,I=k=>w+G*k;
   rd(e,s,t,w+1.9,O(k0),w+1.9,O(k1),.034);
   const ln=(f,wd,c=0xf4f2ea)=>{const v=[P(e,s,f(k0)-wd/2,.06),P(e,t,f(k1)-wd/2,.06),P(e,t,f(k1)+wd/2,.06),P(e,s,f(k0)+wd/2,.06)];Qd(v,[0,1,0],c,'mark')};
   if(k0>.1){ln(I,.16);ln(k=>I(k)+.34,.16);ln(k=>w+(G+LN)*k,.14)}ln(()=>w-.05,.16);if(k0>.9&&(floor(s/3)%3)!=2)ln(k=>w+G*k+LN/2+.15,.14);
   // 비스듬한 빗금과 주황 봉
   if(k0>.25)for(const u of[s,s+1.5]){const g=G*k0-.3;Qd([P(e,u,w+.15,.058),P(e,u+.42,w+.15,.058),P(e,u+.42-g*.7,w+.15+g,.058),P(e,u-g*.7,w+.15+g,.058)],[0,1,0],0xf4f2ea,'mark')}
   if(k0>.5&&floor(s/3)%2==0)box1(e,s,w+G*k0/2+.05,()=>{B.flat.geo(new T.CylinderGeometry(.08,.13,.85,8),0,.43,0,0xe0562a);B.flat.box(0,.5,0,.2,.12,.2,0xf6f4ee)});
   // 바깥 난간, 그 너머 보도와 풀 비탈
   const R=k=>O(k)+.1,v=(s2,k,d,y)=>P(e,s2,R(k)+d,y),p=at(e,(s+t)/2),n=[-p.tz,0,p.tx],F=(d0,y0,d1,y1,sg,c)=>Qd([v(s,k0,d0,y0),v(t,k1,d0,y0),v(t,k1,d1,y1),v(s,k0,d1,y1)],[n[0]*sg,d1!=d0&&y0==y1?1:.15,n[2]*sg],c);
   F(0,0,.08,.62,-1,CC);F(.4,-1.4,.36,.62,1,CD);F(.08,.62,.36,.62,0,0xd8d3c6);for(const y of[.86,1.18]){F(.18,y,.18,y+.14,-1,0xb4bcc0);F(.3,y,.3,y+.14,1,0x98a1a5)}
   const c0=off(e,(s+t)/2,R((k0+k1)/2)+.25);setP(c0[0],roadY(e,s),c0[1],atan2(p.tx,p.tz));B.flat.box(0,.6,0,.12,.8,.14,0x8d969a);addCol(0,0,.5,3.4,1.4);XF=null;
   // 땅 높이를 따라 까는 보도와 풀밭
   const gq=(f,c,y,m='flat')=>{const V=[[s,k0,f[0]],[t,k1,f[0]],[t,k1,f[1]],[s,k0,f[1]]].map(([u,k,d])=>{const z=off(e,u,R(k)+d);return[z[0],terr(z[0],z[1])+y,z[1]]});Qd(V,[0,1,0],c,m,V.map(k=>[k[0]/4,k[2]/4]))};
   gq([.5,1.8],0xc4beb0,.09,'walk');gq([1.8,3.1],0xc4beb0,.09,'walk');for(let d=3.1;d<13;d+=1.65)gq([d,d+1.65],0x557d3a,.08)}
  for(let s=S0+20;s<S1-20;s+=34)if(olD(...off(e,s,20).slice(0,2))>18)box1(e,s,w+2.9+(G+LN)*sk(s),()=>{B.flat.box(0,-.4,0,.2,10.4,.2,0x69757b);B.flat.box(-1.9,9.9,0,3.8,.13,.13,0x69757b);B.flat.box(-4,9.82,0,1.3,.16,.42,0x59646a);B.neon.box(-4,9.74,0,1,.08,.34,0xffe3b0);addCol(0,0,.3,.3,9)});
  const m=off(e,S1-70,-(w+7));LMK.push(['올림픽대로 노량진 구간',m[0],m[1]])}

 // ── 안내판 ── 나들목 두 곳마다가 아니라 나들목마다 양쪽에서 다가오는 차에게
 const far=d=>d>0?'하남 · 강일':'김포공항 · 일산',gAt=g=>{const e=XP.find(e=>g<e.g0+e.L)||XP[XP.length-1];return[e,clamp(g-e.g0,0,e.L)]};
 for(const R of E)if(R.rp=='rx'||R.rp=='wu'){const d=R.rp=='rx'?1:-1,n=R.a,x0=XP.find(e=>e.a===n),g0=x0.g0;let G=g0-d*92,e,S;for(let k=0;k<22;k++,G-=d*6){[e,S]=gAt(clamp(G,10,G0-10));const u=[-7,0,7].every(z=>clr(e,S+z,d*(e.hw+2.2),3));if(u&&olD(...off(e,S,0).slice(0,2))>34&&hypot(off(e,S,0)[0]-UPS.x,off(e,S,0)[1]-UPS.z)>UPS.HR+30&&!inS(e,S)&&S>3&&S<e.L-3)break}if(abs(G-g0)>215)continue;
   const D=abs(G-g0),w=e.hw,nm=d>0?R.nm.replace('나들목',''):R.wb,to=d>0?R.b.n:R.wB&&R.a&&PND&&R.b.lk[5].n,p=off(e,S,d*(w/2+.7)),y=roadY(e,S),h=atan2(p[2].tx*d,p[2].tz*d);
   setP(p[0],y,p[1],h+PI);const half=w/2+1.5;B.flat.box(-half,-1,0,.42,10.6,.42,0x8f999d);B.flat.box(0,8.3,0,half*2,.24,.3,0x8f999d);B.flat.box(0,9.3,0,half*2,.24,.3,0x8f999d);for(let k=0;k<10;k++)B.flat.box(-half+k*half*2/10+.6,8.4,0,.12,1,.12,0x9fa9ad);B.flat.box(half-.2,-1,0,.34,10.6,.34,0x8f999d);B.flat.box(0,7.1,.3,12.2,3.3,.14,0x0c5a3c);addCol(-half,0,.5,.5,9);XF=null;
   const k=[sin(h+PI),cos(h+PI)];LBQ.push(()=>label(12,3.1,p[0]+k[0]*.4,y+8.75,p[1]+k[1]*.4,h+PI,(g,a,b)=>{g.fillStyle='#0b6b47';g.fillRect(0,0,a,b);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(5,5,a-10,b-10);g.beginPath();g.moveTo(a*.5,8);g.lineTo(a*.5,b-8);g.stroke();g.fillStyle='#fff';
     const ar=(x,t)=>{g.save();g.translate(x,b*.5);g.rotate(t);g.beginPath();g.moveTo(0,-34);g.lineTo(17,-10);g.lineTo(6,-10);g.lineTo(6,32);g.lineTo(-6,32);g.lineTo(-6,-10);g.lineTo(-17,-10);g.fill();g.restore()};ar(a*.055+6,0);ar(a*.955,.7);
     g.font=`900 33px ${FONT}`;g.fillText(far(d),a*.29,b*.36,a*.34);g.fillStyle='#ffd84a';g.font=`900 23px ${FONT}`;g.fillText('올림픽대로 88',a*.29,b*.72,a*.34);g.fillStyle='#fff';g.font=`900 33px ${FONT}`;g.fillText(nm,a*.71,b*.36,a*.36);g.font=`900 22px ${FONT}`;g.fillText(to+'   '+max(100,Math.round(D*4.3/100)*100)+'m',a*.71,b*.72,a*.34)},1))}
 // 강과 길 사이는 둔치로 비워 둔다
 for(const e of XP)for(let s=0;s<=e.L;s+=1.4){const p=at(e,s),f=q=>dRiv(p.x-p.tz*30*q,p.z+p.tx*30*q),q=f(-1)<f(1)?-1:1;if(dRiv(p.x,p.z)<150)for(let o=e.hw+e.sw;o<90;o+=1.4){const k=gi(p.x-p.tz*o*q,p.z+p.tx*o*q);if(!GK[k]&&!occ[k])occ[k]=4}}

 // ── 길가 표지 ── 작은 표지는 한 장(xsC)에 그려 두고, 큰 판은 가까운 것만 그린다 (SGB)
 {const LT=XP.reduce((a,e)=>a+e.L,0),us=UPS.e.g0+UPS.m,used=[],room=(G,d,r=13)=>!used.some(u=>u[1]==d&&abs(u[0]-G)<r),
   good=(G,d,far=14)=>{if(G<12||G>LT-12)return 0;const[e,S]=gAt(G),p=off(e,S,0);return S>3&&S<e.L-3&&[-3,0,3].every(z=>clr(e,S+z,d*(e.hw+2.6),2.6))&&olD(p[0],p[1])>far&&abs(G-us)>UPS.HR+6&&!(d>0&&inS(e,S))},
   find=(G,d,o,far)=>{for(let k=0;k<9;k++)for(const s of[1,-1]){const g=G+s*k*7;if(good(g,d,far)&&room(g,d,o))return g}return null},
   // 기둥 하나에 작은 표지 여러 장
   mini=(G,d,ks,z=1.5)=>{G=find(G,d,13,14);if(G==null)return;used.push([G,d]);const[e,S]=gAt(G),p=off(e,S,d*(e.hw+2.5)),h=atan2(p[2].tx*d,p[2].tz*d)+PI;setP(p[0],roadY(e,S),p[1],h);const H=2.1+ks.length*(z+.1);B.flat.box(0,-1,0,.14,H+1,.14,GVM);ks.forEach((k,i)=>{const y=H-(i+1)*(z+.1)+.05;B.xs.wall(0,y,.1,z,z,0,0xffffff,xsUV(k));B.flat.box(0,y+z*.5,.04,z*.5,.08,.06,GVM)});colUp=1;addCol(0,0,.25,.25,H);colUp=0;XF=null},
   // 길 위로 팔을 뻗은 큰 판
   arm=(G,d,W,f,led)=>{G=find(G,d,34,30);if(G==null)return;used.push([G,d]);const[e,S]=gAt(G),H=W*.42,p=off(e,S,d*(e.hw+2.6)),h=atan2(p[2].tx*d,p[2].tz*d)+PI,y=roadY(e,S);setP(p[0],y,p[1],h);const c=-W/2-1.6,y0=7.3;B.flat.geo(CYL,0,(y0+H)/2-.5,0,GVM,.24,y0+H+1,.24);for(const q of[.25,.75])B.flat.box(c/2-W/4,y0+H*q,-.24,-c+W/2,.2,.2,GVM);B.flat.box(c,y0,-.06,W+.1,H,.14,led?0x17191b:0x9aa1a5);if(led)B.flat.box(c,y0+H,.1,W+.3,.1,.5,0x2a2d30);addCol(0,0,.5,.5,y0+H);XF=null;SGB.push({x:p[0]+c*cos(h)+.05*sin(h),y:y+y0+H/2,z:p[1]-c*sin(h)+.05*cos(h),h,W,H,o:{f},m:null})},
   frame=(g,W,H)=>{g.fillStyle='#0b6b47';g.fillRect(0,0,W,H);g.strokeStyle='#f6f7f4';g.lineWidth=H*.016;rrect(g,H*.035,H*.035,W-H*.07,H-H*.07,H*.07);g.stroke();g.textBaseline='middle';g.fillStyle='#f6f7f4'},
   shield=(g,x,y,s)=>{g.save();g.fillStyle='#f6f7f4';rrect(g,x-s*.62,y-s*.5,s*1.24,s,s*.2);g.fill();g.fillStyle='#1f6fb4';rrect(g,x-s*.56,y-s*.44,s*1.12,s*.88,s*.16);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font=`bold ${s*.68}px ${SGF}`;g.fillText('88',x,y+s*.05);g.restore()},km=u=>{const k=u*4.3/1000;return k<9.5?k.toFixed(1):''+Math.round(k)};
  // 나가는 길: 차례대로 [자리, 이름]
  const X={1:[],'-1':[]};for(const r of E)if(r.rp=='rx'||r.rp=='wu'){const d=r.rp=='rx'?1:-1,x=XP.find(e=>e.a===r.a);X[d].push([x.g0,d>0?r.nm.replace('나들목',''):r.wb])}X[1].sort((a,b)=>a[0]-b[0]);X[-1].sort((a,b)=>b[0]-a[0]);
  for(const d of[1,-1]){const dest=d>0?['하남',LT]:['김포공항',0];
   // 예고판: 나가는 길 1.2km 앞
   for(const[G,n]of X[d])arm(G-d*265,d,8,(g,W,H)=>{frame(g,W,H);shield(g,W*.13,H*.24,H*.27);g.textAlign='center';g.font=`bold ${H*.27}px ${SGF}`;g.fillText(n,W*.54,H*.27,W*.6);g.font=`bold ${H*.11}px ${SGF}`;g.fillText(roma(n),W*.54,H*.49,W*.6);g.fillStyle='#ffd84a';g.font=`bold ${H*.24}px ${SGF}`;g.fillText('1.2km 앞',W*.44,H*.74,W*.5);g.strokeStyle=g.fillStyle='#f6f7f4';g.lineWidth=H*.07;g.beginPath();g.moveTo(W*.8,H*.86);g.lineTo(W*.89,H*.64);g.stroke();g.save();g.translate(W*.905,H*.6);g.rotate(.39);g.beginPath();g.moveTo(0,-H*.1);g.lineTo(H*.1,H*.06);g.lineTo(-H*.1,H*.06);g.fill();g.restore()});
   // 거리표: 앞으로 나올 곳 셋
   for(let G=d>0?420:LT-420;G>200&&G<LT-200;G+=d*1180){const L=X[d].filter(q=>(q[0]-G)*d>60).slice(0,2).concat([[dest[1],dest[0]]]);arm(G,d,7.4,(g,W,H)=>{frame(g,W,H);L.forEach(([q,n],i)=>{const y=H*(.22+i*.28);g.textAlign='left';g.font=`bold ${H*.2}px ${SGF}`;g.fillText(n,W*.07,y,W*.56);g.textAlign='right';g.fillText(km(abs(q-G))+'km',W*.93,y,W*.32)})})}
   // 전광판
   const MS=[['전방 소통원활','안전거리 확보'],['졸음운전 주의','쉬었다 가세요'],['구간 제한속도 80','과속 단속중'],['전방 합류구간','서행 운전'],['음주운전 금지','안전띠 착용'],['한강 야경 좋음','한눈팔지 마세요']];let m=d>0?0:3;for(let G=d>0?900:LT-900;G>200&&G<LT-200;G+=d*1180){const[a,b]=MS[m++%6];arm(G,d,8.6,(g,W,H)=>{g.fillStyle='#0c0e10';g.fillRect(0,0,W,H);g.textAlign='center';g.textBaseline='middle';g.font=`bold ${H*.3}px ${SGF}`;g.fillStyle='#ffb02e';g.fillText(a,W/2,H*.3,W*.9);g.fillStyle='#6fe05a';g.fillText(b,W/2,H*.71,W*.9);g.fillStyle='#0c0e1088';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,2);for(let x=0;x<W;x+=6)g.fillRect(x,0,2,H)},1)}
   // 단속 카메라: 길 위 팔에 단 카메라 상자와 플래시
   for(let G=d>0?700:LT-1250;G>200&&G<LT-200;G+=d*1900){mini(G-d*46,d,[12,13]);const q=find(G,d,26,30);if(q==null)continue;used.push([q,d]);const[e,S]=gAt(q),p=off(e,S,d*(e.hw+2.6)),h=atan2(p[2].tx*d,p[2].tz*d)+PI;setP(p[0],roadY(e,S),p[1],h);B.flat.box(0,-1,0,.34,9.4,.34,0xd9dde0);B.flat.box(-6.6,8.1,0,13.4,.22,.22,0xd9dde0);for(let i=0;i<4;i++){const x=-2.9-i*3.28;B.flat.box(x,7.45,.1,.5,.5,.9,0xf2f4f4);B.flat.box(x,7.55,.56,.34,.3,.06,0x14171a);B.neon.box(x+.55,7.62,.3,.34,.2,.2,0xfff2d8)}B.xs.wall(-.02,4.2,.2,1.5,1.5,0,0xffffff,xsUV(0));addCol(0,0,.45,.45,8);XF=null}
   // 되풀이되는 작은 표지
   const ST=[[0,7],[9],[11],[0],[10],[7,0],[14],[11],[9]].filter(k=>k[0]!=14);let i=d>0?0:4;for(let G=d>0?110:LT-110;G>60&&G<LT-60;G+=d*190)mini(G,d,ST[i++%ST.length]);
   // 지하차도 앞: 높이 제한과 전조등
   mini(us-d*96,d,[6]);mini(us-d*120,d,[14],1.9)}
  // 램프: 들어오는 길에는 자동차전용과 통행금지, 나가는 길에는 40과 거꾸로 들어오지 말라는 표지
  for(const e of E)if(e.rp){const out=e.rp=='rx'||e.rp=='wu',dr=e.rp=='rx'||e.rp=='rn'?1:-1,M=out?e.a:e.b,G=(XP.find(o=>o.a===M)||{g0:0}).g0,put=(s,back,ks,q0)=>{for(let k=0;k<12;k++){const S=s+(s<e.L/2?1:-1)*k*3;if(S<4||S>e.L-4)return;for(const q of q0){const p=off(e,S,q*(e.hw+1.5));if(inAs(p[0],p[1],e,1.5)||joinAt(p[0],p[1],roadY(e,S),e,1.6)||nearRoad(p[0],p[1],o=>o!==e).d<9&&!e.el)continue;const h=atan2(p[2].tx,p[2].tz)+(back?0:PI);setP(p[0],roadY(e,S)+.15,p[1],h);const z=1.25,H=2+ks.length*(z+.08);B.flat.box(0,0,0,.12,H,.12,GVM);ks.forEach((k,i)=>B.xs.wall(0,H-(i+1)*(z+.08)+.04,.08,z,z,0,0xffffff,xsUV(k)));XF=null;return}}};
   if(out){put(e.L*.42,0,[1],[1,-1]);put(e.L-(e.wb?16:22),1,[2],[1,-1]);
   }else{put(e.wb?26:24,0,[4,3],[1,-1]);put(e.L*.55,0,[1,15],[1,-1]);mini(G-dr*52,dr,[5],1.7)}}}
 // ── 반포 지하차도 ── 잠수교 밑으로 본선이 지나간다. 양옆 옹벽, 덮개, 어귀 벽, 안쪽 등
 {const{e,m,HR,y:YT}=UPS,w=e.hw,W=w+2.2,at2=(d,o,y)=>{const p=off(e,clamp(m+d,0,e.L),o);return[p[0],y,p[1]]},Y=d=>roadY(e,clamp(m+d,0,e.L)),WC=0xbdb7aa,n2=(d,k=1)=>{const p=at(e,m+d);return[-p.tz*k,0,p.tx*k]},t2=(d,k=1)=>{const p=at(e,m+d);return[p.tx*k,0,p.tz*k]};
  const D0=max(-m,-120),D1=min(e.L-m,120);
  for(let d=D0;d<D1-.1;d+=4){const t=min(D1,d+4),c=(d+t)/2,cov=abs(c)<HR,T0=abs(d)<=HR&&cov?YT-1.1:upT(d),T1=abs(t)<=HR&&cov?YT-1.1:upT(t);if(upT(c)<Y(c)+.8)continue;
   for(const q of[-1,1]){const g=(d,o)=>{const p=at2(d,o,0),k=gi(p[0],p[2]);let y=upG(d,o);if(GK[k]){const r=nearRoad(p[0],p[2],o=>o!==e&&!o.xp);if(r.d<r.e.hw+r.e.sw+2)y=min(y,roadY(r.e,r.s)-.3)}return[p[0],y,p[2]]};
    const p=at2(c,q*W,0);if(!cov){const jr=joinAt(...[off(e,m+c,q*(w+2))].flatMap(p=>[p[0],p[1]]),Y(c),e,2);if(jr)continue}
    Qd([at2(d,q*W,Y(d)-.6),at2(t,q*W,Y(t)-.6),at2(t,q*W,T1),at2(d,q*W,T0)],n2(c,-q),cov?0xd8d4c8:WC);
    if(cov){for(const[a,b,cc]of[[1.1,1.45,0xf0b52c],[3.5,3.62,0x8f8a80]])Qd([at2(d,q*(W-.03),Y(d)+a),at2(t,q*(W-.03),Y(t)+a),at2(t,q*(W-.03),Y(t)+b),at2(d,q*(W-.03),Y(d)+b)],n2(c,-q),cc);for(const o of[w*.28,w*.78])Qd([at2(d+.6,q*o-.28,YT-1.18),at2(t-.6,q*o-.28,YT-1.18),at2(t-.6,q*o+.28,YT-1.18),at2(d+.6,q*o+.28,YT-1.18)],[0,-1,0],0xffe9c4,'neon')}
    else{Qd([at2(d,q*W,T0),at2(t,q*W,T1),at2(t,q*(W+.5),T1),at2(d,q*(W+.5),T0)],[0,1,0],0xd8d3c6);for(const y of[.55,1.05])Qd([at2(d,q*(W+.25),T0+y),at2(t,q*(W+.25),T1+y),at2(t,q*(W+.25),T1+y+.1),at2(d,q*(W+.25),T0+y+.1)],n2(c,-q),0x8d969a),Qd([at2(d,q*(W+.3),T0+y),at2(t,q*(W+.3),T1+y),at2(t,q*(W+.3),T1+y+.1),at2(d,q*(W+.3),T0+y+.1)],n2(c,q),0x8d969a)}
    for(let o=W+(cov?0:.5);o<W+UPW;o+=3)Qd([g(d,q*o),g(t,q*o),g(t,q*(o+3)),g(d,q*(o+3))],[0,1,0],0x41602b);
    setP(p[0],Y(c),p[2],atan2(t2(c)[0],t2(c)[2]));if(!cov){B.flat.box(q*.28,upT(c)-Y(c),0,.1,1.1,.1,0x8d969a)}addCol(q*.25,0,.5,4.2,(cov?YT-1.2:upT(c)+1.2)-Y(c));XF=null}
   if(cov){Qd([at2(d,-W,YT-1.1),at2(t,-W,YT-1.1),at2(t,W,YT-1.1),at2(d,W,YT-1.1)],[0,-1,0],0xa9a59a);Qd([at2(d,-W-.6,YT-.07),at2(t,-W-.6,YT-.07),at2(t,W+.6,YT-.07),at2(d,W+.6,YT-.07)],[0,1,0],0xb9b4a8)}}
  // 어귀: 이름을 단 벽과 그 위 난간 (위로 지나는 차는 막지 않는다)
  for(const k of[-1,1]){const d=k*HR,N=t2(d,k),h=atan2(N[0],N[2]);for(const[a,c]of[[0,WC],[-.5,WC]])Qd([at2(d+k*a,-W-.5,YT-1.5),at2(d+k*a,W+.5,YT-1.5),at2(d+k*a,W+.5,YT+1),at2(d+k*a,-W-.5,YT+1)],a?N.map(v=>-v):N,c);Qd([at2(d,-W-.5,YT+1),at2(d,W+.5,YT+1),at2(d-k*.5,W+.5,YT+1),at2(d-k*.5,-W-.5,YT+1)],[0,1,0],0xd8d3c6);
   Qd([at2(d+k*.03,-W,YT-1.5),at2(d+k*.03,W,YT-1.5),at2(d+k*.03,W,YT-1.2),at2(d+k*.03,-W,YT-1.2)],N,0xf0b52c);const p=at2(d,0,0);setP(p[0],YT,p[2],h);colUp=1;addCol(0,-k*0,W*2+1,.8,1.3);colUp=0;XF=null;
   const q=at2(d+k*.12,0,0);LBQ.push(()=>label(11,1.6,q[0],YT+.02,q[2],h,(g,a,b)=>{g.fillStyle='#0b6b47';g.fillRect(0,0,a,b);g.fillStyle='#fff';g.font=`900 ${b*.62}px ${FONT}`;g.fillText('반포지하차도',a/2,b*.53,a*.9)},1))}}
 railBridge();
}
