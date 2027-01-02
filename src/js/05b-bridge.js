
/* ───────── 한강 다리 ─────────
   다리마다 실제 형식을 따른다. 높이는 게임에서 웅장해 보이도록 조금 키웠다.
   arch: 아치 [시작, 끝, 높이], lean: 안쪽으로 기운 정도 | truss: 상판 위 트러스 | deck: 상판 아래 트러스 | stay: 사장교 | two: 아래층 도로 | hn: 교각 위에서 두꺼워지는 거더 깊이 | c: 색 | l: 밤 조명 */
const BRG={한강대교:{arch:[[.15,.385,19],[.385,.62,19],[.62,.855,19]],lean:0,c:0xc4d0d6,l:0xffd796},서강대교:{arch:[[.15,.85,40]],lean:4.2,c:0xd4351f,l:0xff8a4a},동작대교:{arch:[[.17,.4,17],[.4,.63,17],[.63,.86,17]],lean:0,c:0x2f74c9,l:0x6fc0ff},양화대교:{arch:[[.2,.8,31]],lean:3.2,c:0xeef2f3,l:0xbfe0ff},
 동호대교:{truss:[.1,.9,10.5],c:0xe2792b,l:0xffb35a},성수대교:{deck:[.1,.9,6.4],c:0xcc4030,l:0xff7a5a},가양대교:{hn:5.4,c:0xb9c8d2,l:0x86e0c8,sp:78},반포대교:{two:1,hn:3.4,c:0xd9dcd8,l:0xffa0d8},청담대교:{two:2,hn:3.6,c:0x9fb4c4,l:0x5a9cff},원효대교:{hn:7,c:0xd8d2c4,l:0xffc27a,sp:66},마포대교:{hn:4.6,c:0xc9cfd2,l:0xa8d0ff},한남대교:{hn:4.2,c:0xcfd0c6,l:0xffe0a0},잠실대교:{hn:4.4,c:0xc6d2d0,l:0x8ae0ff},영동대교:{hn:4.6,c:0xd2cabc,l:0xffd08a},올림픽대교:{stay:1,hn:2.6,c:0xe4e0d6,l:0xffe2a6},천호대교:{hn:4.8,c:0xcdd3d6,l:0xa8f0d0,sp:60},월드컵대교:{stay:2,hn:2.8,c:0xeef1f2,l:0x9fd6ff}};
const PIERS=[]; // 물에 선 교각 자리 (배가 피한다)
function bridge(e){const w=e.hw,W=w+2.6,K=e.el&&!BRG[e.nm]?{hn:2.6,c:0xc4c6c2,l:e.nm=='경부고속도로'?0xffd9a0:0x9fd0ff,sp:44}:BRG[e.nm]||{hn:4,c:0xd0d0c8,l:0xffe2a6},L=e.L,wy=WL;let tr=.5,bd=1e9;for(let t=.05;t<.96;t+=.01){const p=at(e,t*L),d=dMid(p.x,p.z);if(d<bd){bd=d;tr=t}}
  const T_=t=>t+(tr-.5),P3=(s,o,y)=>{const c=clamp(s,0,L),p=off(e,c,o);return[p[0]+p[2].tx*(s-c),y,p[1]+p[2].tz*(s-c)]},Y=s=>roadY(e,clamp(s,0,L)),land=(s,o=0)=>{const p=P3(s,o,0);return terr(p[0],p[2])};
  // 두 점을 잇는 각재
  const rod=(a,b,rw,rh,hex,m='flat')=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hypot(...d)||1,v=d.map(x=>x/l);let r=hypot(v[0],v[2])<.05?[1,0,0]:[-v[2],0,v[0]];const k=hypot(...r);r=r.map(x=>x/k*rw/2);const u=[r[1]*v[2]-r[2]*v[1],r[2]*v[0]-r[0]*v[2],r[0]*v[1]-r[1]*v[0]].map(x=>x/(rw/2)*rh/2),q=(p,i,j)=>[p[0]+r[0]*i+u[0]*j,p[1]+r[1]*i+u[1]*j,p[2]+r[2]*i+u[2]*j],c=col(hex);chunk((a[0]+b[0])/2,(a[2]+b[2])/2);const C=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let i=0;i<4;i++){const[x,y]=C[i],[z,t]=C[(i+1)%4],n=[r[0]*(x+z)+u[0]*(y+t),r[1]*(x+z)+u[1]*(y+t),r[2]*(x+z)+u[2]*(y+t)],g=hypot(...n)||1;B[m].poly([q(a,x,y),q(a,z,t),q(b,z,t),q(b,x,y)],n.map(x=>x/g),c)}};
  const face=(v,n,hex,m='flat')=>{chunk(v[0][0],v[0][2]);B[m].poly(v,n,col(hex))};
  // 교각 자리: 강 위는 넓게, 뭍은 촘촘하게
  const step=K.sp||(K.arch||K.stay?1e9:54),PR=[];
  if(K.arch){for(const a of K.arch){PR.push(T_(a[0])*L,T_(a[1])*L)}}else if(K.stay){const c=tr*L;PR.push(c)}else{const c=tr*L;for(let s=c+step/2;s<L-10;s+=step)PR.push(s);for(let s=c-step/2;s>10;s-=step)PR.push(s)}
  {const lo=min(...PR),hi=max(...PR),g=K.stay?140:30;for(let s=lo-g;s>8;s-=26)PR.push(s);for(let s=hi+g;s<L-8;s+=30)PR.push(s)}
  const piers=[...new Set(PR.map(s=>Math.round(s)))].filter(s=>s>6&&s<L-6).sort((a,b)=>a-b),hn=K.hn||2.4;
  const dep=s=>{let d=1e9;for(const p of piers)d=min(d,abs(p-s));const u=clamp(1-d/(min(step,60)*.42),0,1);return min(1.3+(hn-1.3)*u*u,max(1.1,Y(s)-max(land(s),wy)-1.1),K.two==1?max(1,Y(s)-JSW-JSH-4.9):9)};
  // 상자 거더: 옆면, 아랫면, 띠 조명
  const gs=HQ?4:8;for(let s=0;s<L-.01;s+=gs){const t=min(L,s+gs),d0=dep(s),d1=dep(t);for(const q of[-1,1]){const a=P3(s,q*W,0),b=P3(t,q*W,0),n=[a[2]-b[2],0,b[0]-a[0]],k=q/hypot(...n),y0=Y(s),y1=Y(t),i=q*(W-1.5),A=P3(s,i,y0-d0),Q=P3(t,i,y1-d1),nn=[n[0]*k,0,n[2]*k];
      face([[a[0],y0-.75,a[2]],[b[0],y1-.75,b[2]],[b[0],y1+.24,b[2]],[a[0],y0+.24,a[2]]],nn,K.c);face([A,Q,[b[0],y1-.75,b[2]],[a[0],y0-.75,a[2]]],[nn[0]*.8,-.6,nn[2]*.8],0x9a9d9b);
      const f=(p,y)=>[p[0]+nn[0]*.03,y,p[2]+nn[2]*.03];face([f(a,y0-.66),f(b,y1-.66),f(b,y1-.52),f(a,y0-.52)],nn,K.l,'neon')}
    const i=W-1.5;face([P3(s,-i,Y(s)-d0),P3(t,-i,Y(t)-d1),P3(t,i,Y(t)-d1),P3(s,i,Y(s)-d0)],[0,-1,0],0x74787a);face([P3(s,-W,Y(s)-.03),P3(t,-W,Y(t)-.03),P3(t,W,Y(t)-.03),P3(s,W,Y(s)-.03)],[0,1,0],0x8d887e)}
  // 난간
  for(const q of[-1,1])for(let s=0;s<L-1;s+=6){if(e.tn&&s+3>e.tn[0]&&s+3<e.tn[1])continue;const t=min(L,s+6),m=P3((s+t)/2,q*(w+2.25),0);if(inAs(m[0],m[2],e,2))continue;const a=o=>P3(s,q*(w+2.25),Y(s)+o),b=o=>P3(t,q*(w+2.25),Y(t)+o);rod(a(.36),b(.36),.14,.3,0xdedfda);rod(a(1.22),b(1.22),.18,.12,0xf0f1ee);if(HQ)rod(a(.8),b(.8),.06,.06,0xc3c8ca);const p=P3(s,q*(w+2.25),0),r=P3(t,q*(w+2.25),0);setP(m[0],Y((s+t)/2),m[2],atan2(r[0]-p[0],r[2]-p[2]));for(let k=-2;k<2;k+=HQ?1:4)B.flat.box(0,.3,k*1.5,.09,.9,.09,0xe4e6e2);colUp=e.el?1:0;addCol(0,0,.4,6.2,1.4);colUp=0;XF=null}
  // 교각: 물가름 모양 기초, 두 기둥, 코핑
  const pier=(s,big=0)=>{const p=at(e,s);if(e.el&&!K.two){/* 고가 교각: 기둥 하나에 넓은 머리 */const g=land(s),t=Y(s)-dep(s);if(s<e.u0||s>e.u1||t-g<3.4)return;for(let a=-3;a<=3;a+=1.5)for(let b=-3;b<=3;b+=1.5)if(GK[gi(p.x+a,p.z+b)])return;if(gjIn(p.x,p.z,4))return;setP(p.x,0,p.z,atan2(p.tx,p.tz));B.flat.box(0,g-2,0,5,2.5,5,0x9a968c);B.flat.geo(new T.CylinderGeometry(1.35,1.35,t-g,16),0,(t+g)/2-.6,0,0xb9b6ad);B.flat.prism([[-1.5,t-2.3],[1.5,t-2.3],[1.5,t],[-1.5,t]],W*2-3,0xc6c3ba,-0.01);for(const q of[-1,1])B.flat.poly([[q*1.3,t-3.6,1.5],[q*1.3,t-2.2,1.5],[q*(W-2),t-2.2,1.5]],[0,0,1],col(0xb9b6ad));B.neon.box(0,g+2.4,0,2.76,.12,2.76,0xf0b52c);addCol(0,0,2.8,2.8,t-1);XF=null;return}const h=atan2(p.tx,p.tz),g=land(s),wet=dRiv(p.x,p.z)<70,y0=wet?wy-6:min(g,terr(p.x,p.z))-2,top=Y(s)-dep(s);if(top<max(g,wy)+1||!wet&&inAs(p.x,p.z,e,3))return;setP(p.x,0,p.z,h);const c=0xb4b0a6,c2=0xc9c5ba;
    if(wet){for(let o=-W;o<=W;o+=6)PIERS.push([p.x-p.tz*o,p.z+p.tx*o]);const y=wy+1.1,a=W+1.6+big,b=2.6+big;const hx=[[a,0],[a-2.4,b],[-a+2.4,b],[-a,0],[-a+2.4,-b],[a-2.4,-b]];for(let i=0;i<6;i++){const u=hx[i],v=hx[(i+1)%6];B.flat.poly([[u[0],y0,u[1]],[v[0],y0,v[1]],[v[0],y,v[1]],[u[0],y,u[1]]],[u[1]+v[1]?0:0,0,0].map((_,k)=>k==0?(u[0]+v[0])/2/a*(i%3==1?0:1):k==2?(u[1]+v[1])/2/b:0),col(0x8f8c84))}B.flat.poly(hx.map(u=>[u[0],y,u[1]]),[0,1,0],col(c2));B.flat.box(0,wy-.2,0,a*2-4.6,.5,b*2+.12,0x5f6a5c)}
    const H=top-1.5,yb=wet?wy+1:y0,cx=K.two==1?11.3:W*.52,V=e.nm=='원효대교'||e.nm=='청담대교';for(const q of[-1,1]){if(V){B.flat.poly([[q*1.2-1.5,yb,1.5],[q*1.2+1.5,yb,1.5],[q*(W-3)+1.3,H,1.5],[q*(W-3)-1.3,H,1.5]],[0,0,1],col(c));B.flat.poly([[q*1.2-1.5,yb,-1.5],[q*1.2+1.5,yb,-1.5],[q*(W-3)+1.3,H,-1.5],[q*(W-3)-1.3,H,-1.5]],[0,0,-1],col(c));for(const r of[-1,1])B.flat.poly([[q*1.2+r*1.5,yb,-1.5],[q*1.2+r*1.5,yb,1.5],[q*(W-3)+r*1.3,H,1.5],[q*(W-3)+r*1.3,H,-1.5]],[r,0,0],col(c))}else{const r=K.two==1?1.15:1.35+big*.3;if(K.two==1){const c=off(e,s,q*cx),n=jamAt(c[0],c[1]);if(n<r+.5)continue;addCol(q*cx,0,r*2,r*2,H)}B.flat.geo(new T.CylinderGeometry(r,r*1.18,H-yb,18),q*cx,(H+yb)/2,0,c)}}
    if(H>yb)B.flat.box(0,H,0,W*2-2.6,1.5,3+big*.6,c2);if(wet)for(const q of[-1,1])B.neon.box(0,wy+1.12,q*(1.9+big*.6),W*1.5,.1,.14,K.l);XF=null};
  // 고가의 오르막: 낮은 곳은 옆을 막은 옹벽
  if(e.el)for(let s=e.j0+4;s<L-e.j1-4;s+=3){const t=min(L,s+3),m=at(e,s+1.5),g=min(land(s),land(t),land(s,W-1),land(s,1-W)),h=Y(s+1.5)-g;if(h<.7||h>4.6||GK[gi(m.x,m.z)]&&s>e.u0&&s<e.u1)continue;for(const q of[-1,1]){const a=P3(s,q*(W-1),0),b=P3(t,q*(W-1),0),n=[-(b[2]-a[2])*q,0,(b[0]-a[0])*q],k=hypot(...n)||1;face([[a[0],g-1,a[2]],[b[0],g-1,b[2]],[b[0],Y(t)-.6,b[2]],[a[0],Y(s)-.6,a[2]]],[n[0]/k,0,n[2]/k],0xb0ada3)}if(h>1.5){setP(m.x,0,m.z,atan2(m.tx,m.tz));addCol(0,0,W*2-2,3.1,min(Y(s),Y(t))-1);XF=null}}
  for(const s of piers)if(!K.stay||s!=Math.round(tr*L))pier(s,K.arch?1:0);
  // 아치: 상자 갈비, 행어, 가로보
  for(const[a0,a1,H1]of K.arch||[]){const H=H1*clamp(L/270,1,1.4);const s0=T_(a0)*L,s1=T_(a1)*L,n=Math.ceil((s1-s0)/5.4),rw=H>25?1.9:1.45,rh=H>25?2.4:1.8,one=K.arch.length==1;const pt=(u,q)=>{const v=4*u*(1-u),s=lerp(s0,s1,u);return P3(s,q*(w+3.25-K.lean*v),lerp(Y(s0),Y(s1),u)-1.2+(H)*v)};
    for(const q of[-1,1]){let pr=null;for(let i=0;i<=n;i++){const p=pt(i/n,q);if(pr){rod(pr,p,rw,rh,K.c);const y=[...pr],z=[...p];y[1]-=rh/2+.04;z[1]-=rh/2+.04;rod(y,z,.22,.08,K.l,'neon');}pr=p;if(i>1&&i<n-1){const s=lerp(s0,s1,i/n);if(p[1]>Y(s)+3){const b=P3(s,q*(w+2.9),Y(s)-.3);rod(b,p,.2,.2,0xe6e9ea);if(one&&i<n-3){rod(b,pt((i+1.6)/n,q),.13,.13,0xe6e9ea)}}}}
      const b=P3(s0,q*(w+3.25),0);setP(b[0],0,b[2],0);addCol(0,0,2,2,Y(s0)+6);XF=null}
    for(let i=1;i<n;i+=one?2:3){const a=pt(i/n,-1),b=pt(i/n,1),s=lerp(s0,s1,i/n);if(a[1]-Y(s)<9)continue;rod(a,b,.8,1,K.c);const j=i+(one?2:3);if(j<n&&pt(j/n,1)[1]-Y(lerp(s0,s1,j/n))>=9){rod(a,pt(j/n,1),.4,.4,K.c);rod(b,pt(j/n,-1),.4,.4,K.c)}}}
  // 트러스
  const TS=K.truss||K.deck;if(TS){const up=!!K.truss,s0=TS[0]*L,s1=TS[1]*L,n=Math.round((s1-s0)/9/2)*2,H=TS[2],top=(i,q)=>{const s=lerp(s0,s1,i/n);return P3(s,q*(up?w+3:W-.8),up?Y(s)+(i==0||i==n?0:H+2.6*sin(i/n*PI)):Y(s)-.9)},bot=(i,q)=>{const s=lerp(s0,s1,i/n),y=Y(s);if(up)return P3(s,q*(w+3),y-.4);let d=1e9;for(const p of piers)d=min(d,abs(p-s));return P3(s,q*(W-.8),y-min(H*(.62+.38*clamp(1-d/20,0,1)),y-wy-1.6))};
    for(const q of[-1,1])for(let i=0;i<n;i++){const A=top(i,q),Q=top(i+1,q),c=bot(i,q),d=bot(i+1,q);rod(A,Q,1,1.05,K.c);rod(c,d,.9,.95,K.c);if(i)rod(c,A,.6,.6,K.c);if(i&&i<n-1||!up)i%2?rod(c,Q,.62,.62,K.c):rod(A,d,.62,.62,K.c);const y=[...A],z=[...Q];if(up){y[1]+=.6;z[1]+=.6}else{y[1]=c[1]-.55;z[1]=d[1]-.55}rod(y,z,.18,.1,K.l,'neon')}
    for(let i=up?1:0;i<(up?n:n+1);i++){const f=up?top:bot;rod(f(i,-1),f(i,1),.6,.7,K.c);if(i<(up?n-1:n)){rod(f(i,-1),f(i+1,1),.32,.32,K.c);rod(f(i,1),f(i+1,-1),.32,.32,K.c)}}
    if(up)for(const i of[1,n-1]){const a=top(i,-1),b=top(i,1),k=[...a],m=[...b];k[1]-=1.6;m[1]-=1.6;rod(k,m,.5,2.2,K.c)}}
  // 아래층: 전철 선로
  if(K.two==2){const g=s=>Y(s)-7.4,hw=w-1.6;for(let s=8;s<L-8;s+=4){const t=min(L-8,s+4),y0=g(s),y1=g(t);if(land(s)>y0+.4&&land(t)>y1+.4||y0<wy+1.4)continue;const dw=dRiv(...(p=>[p[0],p[2]])(P3(s,0,0)));if(dw>92)continue;face([P3(s,-hw,y0),P3(t,-hw,y1),P3(t,hw,y1),P3(s,hw,y0)],[0,1,0],0x6f7578);face([P3(s,-hw,y0-1),P3(t,-hw,y1-1),P3(t,hw,y1-1),P3(s,hw,y0-1)],[0,-1,0],0x6d7173);for(const q of[-1,1]){rod(P3(s,q*hw,y0-.45),P3(t,q*hw,y1-.45),.3,1.1,0xc9c5ba);rod(P3(s,q*(hw-.1),y0+1),P3(t,q*(hw-.1),y1+1),.1,.1,0xe4e6e2);rod(P3(s,q*(hw-.1),y0),P3(s,q*(hw-.1),y0+1),.09,.09,0xe4e6e2);rod(P3(s,q*(hw+.16),y0-.5),P3(t,q*(hw+.16),y1-.5),.06,.12,K.l,'neon');rod(P3(s,q*(hw+.1),y0),P3(s,q*(hw+.1),Y(s)-1),.35,.35,K.c)}}}
  // 반포대교 밑면: 아래층 잠수교를 비추는 등
  if(K.two==1)for(let s=e.u0+12;s<e.u1-12;s+=14)for(const q of[-1,1]){const a=P3(s,q*5,Y(s)-dep(s)-.06),b=P3(s+3,q*5,Y(s+3)-dep(s+3)-.06);rod(a,b,.3,.1,0xfff0cf,'neon')}
  if(e.tn)tunnel(e,P3,Y,w,rod,face);
  // 사장교: 네 다리가 한 점에서 만나는 주탑(올림픽대교), 뒤로 기운 주탑(월드컵대교)
  if(K.stay){const c=tr*L,y=Y(c),ol=K.stay==1,H=ol?82:88,c0=0xe6e1d5,top=ol?s=>P3(c,0,y+H):null;pier(c,3);const r=min(c,L-c,172);
    if(ol){const J=y+H*.66;for(const q of[-1,1])for(const f of[-1,1]){rod(P3(c+f*7,q*(w+4.6),wy-1),P3(c+f*6.2,q*(w+4.4),y+2),3,3,c0);rod(P3(c+f*6.2,q*(w+4.4),y+2),P3(c+f*1.6,q*1.6,J),2.7,2.7,c0);const p=P3(c+f*6.4,q*(w+4.5),0);setP(p[0],0,p[2],0);addCol(0,0,3,3,y+20);XF=null}
      {const p=at(e,c);setP(p.x,0,p.z,atan2(p.tx,p.tz));B.flat.box(0,J-1,0,6,H*.34+1,6,c0);for(const a of[-1,1])for(const b of[-1,1])B.flat.box(a*2.7,J-1,b*2.7,1,H*.34+2,1,0xd2ccbd);B.flat.box(0,y+H,0,7.4,1.2,7.4,0xd2ccbd);for(let i=0;i<24;i++)B.paint.geo(SPH,sin(i*2.4)*(2.3-i*.085),y+H+1.6+i*.42,cos(i*2.4)*(2.3-i*.085),0xd9a13a,.7,1.5,.7);B.neon.geo(SPH,0,y+H+4.6,0,0xffb040,1.1,3.6,1.1);for(const a of[0,1,2,3])B.neon.box(...[[3.06,0],[-3.06,0],[0,3.06],[0,-3.06]][a].flatMap((v,i)=>i?[v]:[v,J+2]),a<2?.1:.5,H*.28,a<2?.5:.1,K.l);XF=null}
      for(const s of[-1,1])for(const q of[-1,1]){rod(P3(c+s*6.1,q*(w+4.4),y+9),P3(c+s*6.1,-q*(w+4.4),y+9),1.6,1.8,c0)}
      for(const q of[-1,1])for(const f of[-1,1])for(let i=0;i<16;i++){const d=16+(r-20)*i/15;rod(P3(c+f*d,q*(w+2.9),Y(c+f*d)-.2),P3(c+f*2.2,q*2,y+H*.68+i*(H*.28/15)),.2,.2,0xf2d98a)}}
    else{const tilt=22;for(const q of[-1,1]){rod(P3(c,q*(w+5),wy-1),P3(c,q*(w+4.6),y+2),3.4,4.4,c0);rod(P3(c,q*(w+4.6),y+1),P3(c-tilt,q*1.5,y+H),2.8,3.8,0xf0f3f4);rod(P3(c+.4,q*(w+6.2),y+2),P3(c-tilt+.4,q*3,y+H),.14,.3,K.l,'neon');const p=P3(c,q*(w+4.7),0);setP(p[0],0,p[2],0);addCol(0,0,3,4,y+20);XF=null}for(const k of[.36,.62,.84])rod(P3(c-tilt*k,-(w+4.6)*(1-k)-1.4*k,y+H*k),P3(c-tilt*k,(w+4.6)*(1-k)+1.4*k,y+H*k),1.6,1.8,0xf0f3f4);rod(P3(c-tilt,-2.6,y+H),P3(c-tilt,2.6,y+H),3,3.4,0xf0f3f4);
      for(const q of[-1,1])for(let i=0;i<18;i++){const k=.42+i*.031,ps=c-tilt*k,o=q*((w+4.6)*(1-k)+1.5*k),yy=y+H*k,d=18+(r-22)*i/17;rod(P3(c+d,q*(w+2.9),Y(c+d)-.2),P3(ps,o,yy),.2,.2,0xf4f6f7);const d2=30+(r-34)*i/17;rod(P3(c-d2,q*(w+2.9),Y(c-d2)-.2),P3(ps,o,yy),.2,.2,0xf4f6f7)}}}
}

/* ───────── 잠수교 ─────────
   반포대교 바로 아래, 물에 닿을 듯 낮은 다리. 얇은 상판을 짧은 교각이 촘촘히 받치고, 가운데는 낙타봉처럼 솟는다 */
const JAM=E.find(e=>e.un),jamAt=(x,z)=>{let m=1e9;for(const q of JAM.q)m=min(m,hypot(q[0]-x,q[1]-z));return m-JAM.hw-JAM.sw};
function jamsu(e){const W=e.hw+e.sw+.35,L=e.L,Y=s=>roadY(e,clamp(s,0,L)),wet=s=>{const p=at(e,s);return terr(p.x,p.z)<WL+1};
  const P=(s,o,y)=>{const p=off(e,clamp(s,0,L),o);return[p[0],y,p[1]]},face=(v,n,c,m='flat')=>{chunk(v[0][0],v[0][2]);B[m].poly(v,n,col(c))};
  let w0=L,w1=0;for(let s=0;s<L;s+=2)if(wet(s)){w0=min(w0,s);w1=max(w1,s)}w0-=8;w1+=8;
  for(let s=w0;s<w1;s+=4){const t=min(w1,s+4),a=Y(s),b=Y(t),p=at(e,(s+t)/2),I=W-1.3;
    for(const q of[-1,1]){const n=[-p.tz*q,0,p.tx*q];face([P(s,q*W,a-.55),P(t,q*W,b-.55),P(t,q*W,b+.24),P(s,q*W,a+.24)],n,0xd3cfc4);face([P(s,q*I,a-1.15),P(t,q*I,b-1.15),P(t,q*W,b-.55),P(s,q*W,a-.55)],[n[0]*.6,-.8,n[2]*.6],0xa9a598);
      // 난간: 낮은 기둥과 가로대 세 줄
      const m=off(e,(s+t)/2,q*(W-.2)),r0=P(s,q*(W-.2),0),r1=P(t,q*(W-.2),0),h=atan2(r1[0]-r0[0],r1[2]-r0[2]),l=hypot(r1[0]-r0[0],r1[2]-r0[2]),d=(b-a)/2;setP(m[0],(a+b)/2,m[1],h);for(const[y,z]of[[.5,.07],[.8,.07],[1.14,.12]])B.flat.poly([[0,y-d,-l/2],[0,y+d,l/2],[0,y+z+d,l/2],[0,y+z-d,-l/2]],[1,0,0],col(0xf0efe9)),B.flat.poly([[0,y-d,-l/2],[0,y+d,l/2],[0,y+z+d,l/2],[0,y+z-d,-l/2]],[-1,0,0],col(0xf0efe9));for(const k of[-1,1])B.flat.box(0,.2+k*d/2,k*l/4,.1,1,.1,0xe4e2da);addCol(0,0,.35,l+.1,1.5);XF=null}
    face([P(s,-I,a-1.15),P(t,-I,b-1.15),P(t,I,b-1.15),P(s,I,a-1.15)],[0,-1,0],0x8d8a80)}
  // 교각: 15m마다. 물이 흐르는 쪽으로 길쭉한 벽. 낙타봉 밑은 비워 뱃길을 낸다
  for(let k=-40;k<=40;k++){const s=L/2+(k+.5)*11;if(s<w0+4||s>w1-4)continue;if(abs(s-L/2)<12)continue;const p=at(e,s),y=Y(s)-1.1;setP(p.x,0,p.z,atan2(p.tx,p.tz));B.flat.box(0,y-.7,0,W*2-2.2,.7,1.8,0xc4c0b4);B.flat.box(0,WL-6,0,W*2-5,y-WL+5.4,1.2,0xaaa69a);for(const q of[-1,1])B.flat.geo(new T.CylinderGeometry(.6,.6,y-WL+5.4,12),q*(W-2.5),WL-6+(y-WL+5.4)/2,0,0xaaa69a);B.flat.box(0,WL-.2,0,W*2-3.6,.5,1.9,0x66705f);XF=null;for(const o of[-W,-4,4,W]){const c=off(e,s,o);PIERS.push([c[0],c[1]])}}
  // 산책로와 자전거길: 한쪽은 붉은 자전거길
  strip(e,e.j0+4,L-e.j1-4,e.hw+.25,e.hw+e.sw-.2,.2,'flat',0x9c4a3a);strip(e,e.j0+4,L-e.j1-4,e.hw+e.sw*.5-.05,e.hw+e.sw*.5+.05,.215,'flat',0xf2efe6);
  for(let s=w0;s<w1;s+=9)for(const q of[-1,1]){const p=off(e,s,q*(W-.1));setP(p[0],Y(s),p[1],atan2(p[2].tx,p[2].tz));B.neon.box(0,.1,0,.1,.12,2.2,0xffd9a0);XF=null}
}
