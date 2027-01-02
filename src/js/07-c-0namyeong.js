/* ───────── 남영동: 지상으로 달리는 1호선과 남영역, 남영삼거리 ─────────  (07-buildings.js의 블록이 이어진다)
   옹벽을 쌓은 둑 위로 경부선과 1호선이 지나고, 원효로·갈월동지하차도·백범로는 연두색 판형 철교 밑으로 빠져나간다.
   남영역은 두 선로 사이의 섬 승강장이고, 원효로 철교 밑 입구에서 계단으로 바로 올라간다(실제와 같다).
   실제 철길은 한강대로에서 떨어져 있지만, 사용자 요청으로 한강대로 서쪽 보도에 나란히 붙였다. 선로 수는 넷으로 줄였고, 양 끝은 굴로 막았다.
   GNY: 당산철교(GDS)와 같은 가짜 길. 로컬 좌표는 x 동쪽 +, z 남쪽(용산 쪽) + */
window.NYG={};
{const GNY=(()=>{const R=(a,b)=>E.find(e=>e.nm=='한강대로'&&e.a===ND[a]&&e.b===ND[b]),[r1,r2,r3]=[R('sta','smg'),R('smg','nyE'),R('nyE','smk')],W=(e,s)=>off(e,s,e.hw+e.sw+13.2).slice(0,2),q=spline([W(r1,r1.L-66),W(r1,r1.L-34),W(r2,8),W(r2,r2.L*.4),W(r2,r2.L*.75),W(r3,4),W(r3,34),W(r3,62),W(r3,88)],3)[0];let L=0;for(let i=1;i<q.length;i++)L+=hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);const n=q.length,ds=L/(n-1);
  const top=(()=>{let m=0;q.forEach(([x,z])=>{const r=nearRoad(x,z,e=>!e.el);if(r.d<r.e.hw+12)m=max(m,roadY(r.e,r.s)+6.1)});return m})();return{q,ds,L,yp:q.map(()=>top),hw:0,nm:'경부선',j0:0,j1:0,a:{y:top},b:{y:top}}})();
 const e=GNY,L=e.L,Y=e.yp[0],HW=11.2,P=(s,x,y)=>{const p=off(e,clamp(s,0,L),-x);return[p[0],y,p[1]]},sAt=(X,Z)=>{let b=0,d=1e9;e.q.forEach((q,i)=>{const k=hypot(q[0]-X,q[1]-Z);if(k<d){d=k;b=i*e.ds}});return b},
  pt=s=>{const p=at(e,clamp(s,0,L));setP(p.x,Y,p.z,atan2(p.tx,p.tz));return p},
  face=(v,n,c,m='flat',uv)=>{chunk(v[0][0],v[0][2]);B[m].poly(v,n,col(c),uv)},LG=0x6a9a1e,LG2=0x557d18,ST=0xa39a88;
 // 여기 로컬 x는 setP의 오른쪽 = 동쪽
 // ── 다리 구간 찾기 ──
 const isR=s=>{for(let x=-11;x<=11;x+=2){const p=P(s,x,0);if(GK[gi(p[0],p[2])])return 1}return 0},SP=[];{let a=-1;for(let s=14;s<L-14;s+=.5){const r=isR(s);if(r&&a<0)a=s;if(!r&&a>=0){SP.push([a-.8,s+.8]);a=-1}}}
 const inB=s=>SP.find(b=>s>=b[0]&&s<=b[1]),B1=SP.reduce((m,b)=>{const k=sAt(ND.nyE.x-32,ND.nyE.z);return abs((b[0]+b[1])/2-k)<abs((m[0]+m[1])/2-k)?b:m},SP[0]),S0=B1[1],SL=15.5,S1=S0+1+SL,S2=(SP.find(b=>b[0]>S1+10)||[L-20])[0]-2.5,g0=(()=>{const p=at(e,S0+1);return max(hgt(p.x,p.z),3.6)})();
 Object.assign(NYG,{e,Y,S0,S1,S2,B1,SP,P,g0});
 // ── 둑: 흙을 채우고 옹벽을 두른다 ──
 const seg=(s,t)=>{const a=at(e,s),n=[a.tz,0,-a.tx],stair=s>S0-.1&&s<S0+1+SL,Q=(x,y0,y1,nn,c,m,k)=>{const A=P(s,x,y0),b=P(t,x,y0),c1=P(t,x,y1),d=P(s,x,y1);face([A,b,c1,d],nn,c,m,[[s/k,y0/k],[t/k,y0/k],[t/k,y1/k],[s/k,y1/k]])},U=(x0,x1,y,c,m='flat')=>face([P(s,x0,y),P(t,x0,y),P(t,x1,y),P(s,x1,y)],[0,1,0],c,m);
  const br=inB((s+t)/2);if(!br)for(const q of[-1,1]){const p=P((s+t)/2,q*11.5,0),g=terr(p[0],p[2])-1.5;Q(q*HW,g,Y-.5,n.map(v=>v*q),ST,'gr',3.2);Q(q*(HW+.15),Y-.6,Y-.15,n.map(v=>v*q),0xb7b2a6,'flat',1);U(...q>0?[HW-.5,HW+.15]:[-HW-.15,-HW+.5],Y-.15,0xb7b2a6)}
  if(stair){U(-HW,-2,Y,0x4f4b44);U(2,HW,Y,0x4f4b44)}else U(-HW,HW,Y,0x4f4b44);
  // 레일과 전차선: 안쪽 둘이 1호선, 바깥 둘이 경부선
  for(const x of[-9,-5,5,9]){for(const r of[-.75,.75]){const o=x+r;U(o-.06,o+.06,Y+.2,0xa9b0b4,'paint');for(const k of[-1,1])Q(o+k*.06,Y+.02,Y+.2,n.map(v=>v*k),0x6a5f55,'flat',1)}for(const[h,w]of[[5.15,.03],[5.9,.035]])for(const k of[-1,1])Q(x,Y+h,Y+h+w*2,n.map(v=>v*k),0x2a2c2e,'flat',1)}};
 const gs=HQ?3:5;for(let s=0;s<L-.01;){let t=min(L,s+gs);for(const b of[...SP.flat(),S0+1+SL])if(b>s+.01&&b<t-.01)t=b;seg(s,t);s=t}
 for(let s=1;s<L-1;s+=HQ?1.1:2.4){pt(s);for(const x of[-9,-5,5,9])B.flat.box(x,0,0,2.5,.1,.3,0x9a948a);XF=null}
 // 자리, 충돌체, 걸을 수 있는 윗면
 for(let s=0;s<L;s+=1)for(let x=-12.4;x<=12.4;x++){const p=P(s,x,0),k=gi(p[0],p[2]);if(!GK[k]&&occ[k]!=1)occ[k]=abs(x)<HW&&!inB(s)?1:3}
 for(let s=.5;s<L;s+=.8)for(let x=-10.6;x<=10.6;x+=.8){const p=P(s,x,0),k=gi(p[0],p[2]),isl=s>S1-.3&&s<S2&&abs(x)<3.2;if(s>S0-5&&s<S0+1+SL&&abs(x)<(s<S0?5:2.6))continue;const v=Y+(isl?1.05:0);deck.set(k,max(deck.get(k)||0,v))}
 for(let s=S0-.5;s<S0+1+SL+.5;s+=.5)for(let x=-2.4;x<=2.4;x+=.8){const p=P(s,x,0),k=gi(p[0],p[2]);const c=[(k%GW)*GC-MX,floor(k/GW)*GC-MZ],u=sAt(...c);deck.set(k,g0+(Y+1.05-g0)*clamp((u-S0-1.5)/(SL-1),0,1));GY[k]=min(GY[k],g0)}
 const sol=(s0,s1,x0,x1,y1=0)=>{const n=max(1,Math.round((s1-s0)/7)),l=(s1-s0)/n;for(let i=0;i<n;i++){const p=pt(s0+(i+.5)*l),g=terr(p.x,p.z)-1;XF.y=g;addCol((x0+x1)/2,0,x1-x0,l+.3,Y-g-.25+y1);XF=null}};
 {const cut=[0,...SP.flat(),L];for(let i=0;i<cut.length;i+=2){const a=cut[i],b=cut[i+1];if(b-a<.5)continue;if(a<=S0+.1&&b>S0+SL){sol(a,S0+1+SL,-HW,-2.2);sol(a,S0+1+SL,2.2,HW);sol(S0+1+SL,b,-HW,HW)}else sol(a,b,-HW,HW)}}
 for(const q of[-1,1]){const n=Math.ceil(L/7),l=L/n;for(let i=0;i<n;i++){pt((i+.5)*l);colUp=1;addCol(q*(HW-.1),0,.3,l+.2,1.5);colUp=0;XF=null}sol(S0,S0+1+SL,q>0?2.1:-2.4,q>0?2.4:-2.1,2.3)}
  // 윗면 난간: 둑에는 초록 울타리
 for(let s=1;s<L-1;s+=2.5){if(inB(s))continue;pt(s);for(const q of[-1,1]){B.flat.box(q*HW,-.15,0,.08,1.5,.08,0x4a6a4a);for(const y of[.45,1.25])B.flat.box(q*HW,y,0,.05,.05,2.5,0x5c7d5a)}XF=null}
 // ── 연두색 판형 철교 ──
 for(const b of SP){const m=(b[0]+b[1])/2,l=b[1]-b[0],big=b===B1;const p=pt(m),n=Math.round(l/2);for(const q of[-1,1]){/* 얼굴판 */B.paint.box(q*(HW+.1),-1.15,0,.16,big?3.3:2.6,l+.4,LG);B.flat.box(q*(HW+.1),big?2.1:1.4,0,.5,.14,l+.5,LG2);B.flat.box(q*(HW+.1),-1.2,0,.6,.16,l+.5,LG2);for(let i=0;i<=n;i++)B.flat.box(q*(HW+.24),-1.1,-l/2+i*l/n,.16,big?3.2:2.5,.1,LG2);B.flat.box(q*(HW-.05),-1.1,0,.1,big?3.2:2.5,l,0x3f5a14)}
  for(const x of[-9.8,-8.2,-5.8,-4.2,-1.4,1.4,4.2,5.8,8.2,9.8])B.flat.box(x,-1.15,0,.3,1,l,0x4f6a22);for(let i=0;i<=n;i++)B.flat.box(0,-.75,-l/2+i*l/n,HW*2,.4,.16,0x44591f);B.flat.poly([[-HW,-.4,-l/2],[HW,-.4,-l/2],[HW,-.4,l/2],[-HW,-.4,l/2]],[0,-1,0],col(0x3a4030));for(const x of[-9.8,-8.2,-5.8,-4.2,-1.4,1.4,4.2,5.8,8.2,9.8])B.flat.poly([[x-.3,-1.16,-l/2],[x+.3,-1.16,-l/2],[x+.3,-1.16,l/2],[x-.3,-1.16,l/2]],[0,-1,0],col(0x4f6a22));
  // 교대 벽: 철교 양 끝에서 옹벽이 길을 마주 본다. 입구 쪽은 가운데가 뚫려 있다
  XF=null;for(const[s,d]of[[b[0],1],[b[1],-1]]){const p=pt(s),g=terr(p.x,p.z)-1-Y;const door=s==S0;for(const[x0,x1]of door?[[-HW,-2.1],[2.1,HW]]:[[-HW,HW]]){const w=x1-x0,v=[[x0,g,0],[x1,g,0],[x1,-1.1,0],[x0,-1.1,0]],uv=[[0,0],[w/3.2,0],[w/3.2,2],[0,2]];B.gr.poly(d>0?v:[v[1],v[0],v[3],v[2]],[0,0,d],col(ST),uv);B.flat.box((x0+x1)/2,-1.5,d*.1,w,.4,.5,0xb7b2a6);if(big&&s!=S0)for(let k=0;k<4;k++)B.flat.wall(-8+k*5.2,g+2.2,.04,4.4,2.5,0,[0x7fb0c8,0xe0c27a,0x9ac08a,0xd89a8a][k])}if(door){B.flat.box(0,-2.2,-.1,4.6,1.1,.3,0x1c2f5a)}XF=null}
  // 길 가운데를 비우고 보도에 강관 기둥
  for(const x of[-9,-4.5,0,4.5,9])for(const q of[-1,1]){const s=m+q*(l/2-3.4),w=P(s,x,0);if(GK[gi(w[0],w[2])]!=1||!x&&b===B1)continue;const g=hgt(w[0],w[2]),p=pt(s);B.flat.box(x,g-Y,0,.36,Y-g-1.1,.36,0x5c6a6a);B.flat.box(x,g-Y,0,.42,.9,.42,0xe0b32e);XF.y=g;addCol(x,0,.4,.4,Y-g-1.2);XF=null}
  // 밑을 밝히는 등
  pt(m);for(const x of[-7,0,7])B.neon.box(x,-1.25,0,.25,.07,l*.6,0xffe9c0);XF=null}
 // ── 전철주와 격자 보 (사진의 갈색 문틀) ──
 for(let s=10;s<L-10;s+=23){pt(s);for(const q of[-1,1]){B.flat.box(q*(HW-.5),0,0,.34,7.9,.34,0x7a6a55);for(let k=0;k<8;k++)B.flat.box(q*(HW-.5),.4+k*.95,0,.42,.07,.42,0x5f5242)}for(const y of[6.7,7.7])B.flat.box(0,y,0,HW*2-1,.12,.16,0x7a6a55);for(let k=0;k<18;k++){const a=-HW+.7+k*1.2;B.flat.prism([[a,6.75],[a+.1,6.75],[a+(k%2?1.25:1.25),7.7],[a+1.15,7.7]].map(v=>k%2?[v[0],14.45-v[1]]:v),.1,0x7a6a55,0,0,0,0)}for(const x of[-9,-5,5,9])B.flat.box(x,5.95,0,.06,.8,.06,0x3a3f42);XF=null}
 // ── 계단: 철교 밑 입구에서 승강장으로 ──
 {const n=touch?15:30;for(let i=0;i<n;i++){const s=S0+1+(i+.5)*SL/n,h=g0+(Y+1.05-g0)*(i+1)/n-Y;pt(s);B.flat.box(0,h-.3,0,4.2,.3,SL/n+.02,i%2?0x8f8b82:0x9a968c);B.flat.box(0,h-.02,-SL/n/2+.05,4.2,.04,.08,0xe0b32e);XF=null}
  for(let s=S0;s<S0+1+SL;s+=2.5){const t=min(s+2.5,S0+1+SL);pt((s+t)/2);for(const q of[-1,1]){B.flat.box(q*2.25,g0-Y-.5,0,.3,Y-g0+1.6,t-s+.02,0xc9c4b6);B.flat.box(q*2.06,g0-Y+.9+(Y+1.05-g0)*clamp(((s+t)/2-S0-1)/SL,0,1),0,.08,.08,t-s,0x9da3a5);B.glass.box(q*2.25,1.1,0,.08,2.2,t-s,0x9fc0ca,0,12)}B.flat.box(0,3.3,0,5.2,.2,t-s+.02,0x6f8a90);B.flat.poly([[-2.6,3.28,(s-t)/2],[2.6,3.28,(s-t)/2],[2.6,3.28,(t-s)/2],[-2.6,3.28,(t-s)/2]],[0,-1,0],col(0xcfd0ca));B.neon.box(0,3.15,0,.3,.07,t-s-.4,0xffffff);XF=null}}
 // ── 섬 승강장 ──
 for(let s=S1;s<S2-.1;s+=6){const t=min(s+6,S2),l=t-s,k=Math.round((s-S1)/6);pt((s+t)/2);B.flat.box(0,-.1,0,6.5,1.15,l+.02,0xb5b0a4);B.flat.flat(0,1.07,0,6.5,l+.02,0x9c978b);for(const q of[-1,1]){B.flat.box(q*2.75,1.07,0,.3,.03,l,0xe0b32e);B.flat.box(q*3.2,1,0,.14,.08,l,0xe9e6dd);
   // 안전문
   B.glass.box(q*3.02,1.06,0,.07,1.5,l*.96,0xbcd4da,0,12);B.flat.box(q*3.02,2.56,0,.14,.14,l+.02,0xdadedd);for(const z of[-l/2,0])B.flat.box(q*3.02,1.06,z,.16,1.5,.14,0x1b4f9c)}
  B.flat.box(0,1.05,0,.3,3.6,.3,0xdfe3e4);B.flat.box(0,4.5,0,5.6,.14,.2,0xdfe3e4);B.paint.box(0,4.62,0,7.2,.16,l+.06,0x7f989e);B.flat.poly([[-3.6,4.58,-l/2],[3.6,4.58,-l/2],[3.6,4.58,l/2],[-3.6,4.58,l/2]],[0,-1,0],col(0xcfd0ca));B.neon.box(1.2,4.45,0,.16,.07,l*.8,0xffffff);if(k%2){B.flat.box(0,1.45,1.8,.5,.08,2.2,0xa67c4e);for(const z of[1,2.6])B.flat.box(0,1.05,z,.4,.4,.08,0x3a4046)}XF=null;{pt((s+t)/2);colUp=1;for(const q of[-1,1])addCol(q*3.02,0,.2,l,2.7);colUp=0;XF=null}}
 {pt(S2);colUp=1;addCol(0,0,6.4,.3,2.6);colUp=0;for(let i=-3;i<=3;i++)B.flat.box(i,1,0,.08,1.2,.08,0xc9d1d6);for(const y of[1.5,2.15])B.flat.box(0,y,0,6.3,.08,.08,0xe0b32e);XF=null}
 // ── 양 끝 굴 ──
 for(const[s,d]of[[3,1],[L-3,-1]]){const p=at(e,s),g=terr(p.x,p.z);setP(p.x,Y,p.z,atan2(p.tx*d,p.tz*d));for(const q of[-1,1]){B.conc.box(q*12.3,g-Y-2,0,2.2,Y-g+10.4,13,0xaaa595,0,12);for(let i=-1;i<=1;i++)B.flat.box(q*13.5,g-Y-1,i*4,.3,Y-g+8.6,.7,0x978f7f)}B.flat.box(0,7.2,0,27,1.5,13.4,0x9f9887);B.flat.box(0,-.4,-5.9,22.6,7.8,.6,0x08090a);B.flat.flat(0,8.72,0,26.4,12.8,0x55702f);for(const q of[-1,1])B.neon.box(q*11.1,5,0,.06,.12,11,0xffe2a6);B.conc.box(0,g-Y-2,5.6,23,Y-g+1.4,1.2,0xaaa595,0,12);addCol(0,0,27,13.4,-.5);XF.y=g-1;addCol(0,0,27,13.4,Y-g+.6);XF=null}
 // 열차: 1호선은 남영역에 선다
 RAILS.push({e,o:0,a:5,b:L-5,Y:()=>Y+.05,t:[],c:0x1f4f9f,sep:-5,st:(S1+S2)/2,n:3});
 // 지도
 {const w=P((S0+S1)/2,0,0);LMK.push(['남영역 (1호선)',...[P(S0-2.5,0,0)].map(p=>[p[0],p[2]])[0]])}
 {const a=P(S0-1.2,0,0),p=at(e,S0);DSS_E.push({k:'남영',n:'남영',x:a[0],z:a[2],h:atan2(-p.tx,-p.tz)})}
}
