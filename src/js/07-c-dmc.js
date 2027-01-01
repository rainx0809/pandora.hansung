/* ═════ 상암 디지털미디어시티 ═════  (07-buildings.js의 블록이 이어진다)
   길과 건물의 자리는 실제 배치를 따른다 (오픈스트리트맵 © 기여자, ODbL). 이름은 패러디.
   네거리(송도)를 원점으로 큰길을 따라 서북쪽이 a, 철길 쪽이 b. 윤곽·간격·녹지는 03f-dmc-map.js의 실제 값(모두 1/2)이고, 지도에 없는 건물은 짓지 않는다 */
{const O=ND.sdo,W0=ND.nji,Al=hypot(W0.x-O.x,W0.z-O.z),Ax=(W0.x-O.x)/Al,Az=(W0.z-O.z)/Al,Bx=-Az,Bz=Ax,Y=4.3,
  P=(a,b)=>[O.x+a*Ax+b*Bx,O.z+a*Az+b*Bz],ryF=(fa,fb)=>atan2(fa*Ax+fb*Bx,fa*Az+fb*Bz),
  F=(a,b,fa,fb,fn)=>{const[x,z]=P(a,b);setP(x,Y,z,ryF(fa,fb));fn();XF=null},
  inN=(a,b)=>b>0&&b<172&&a>-.507*b&&a<404-.45*b,inS=(a,b)=>b<=0&&b>-166&&a>.07*b&&a<262,
  own=(a,b)=>{if(!inN(a,b)&&!inS(a,b))return 0;const[x,z]=P(a,b),q=gi(x,z);return!occ[q]};
 const scr=(x,y,z,w,h,i)=>{B.flat.box(x,y-.3,z-.2,w+.6,h+.6,.4,0x16181c);B.media.wall(x,y,z+.05,w,h,0,(i%4)*0x400000+0x20ff20+i*37,[[0,0],[w/8,0],[w/8,h/8],[0,h/8]])},dish=(x,y,z,r=1.6)=>{B.flat.box(x,y,z,.3,1.4,.3,0x8f979c);const g=new T.SphereGeometry(1,16,6,0,6.2832,0,1);g.rotateX(.9);B.flat.geo(g,x,y+1.2,z-r*.4,0xd6d8d8,r,r,r);dt(x,y+1.7,z+r*.35,.08,.08,r,0x6f767a)},mast=(x,y,z,h)=>{for(let i=0;i<floor(h/2.4);i++){const r=.75-i*.04,c=i%2?0xe8e4dc:0xd6432f;for(const a of[-1,1])for(const b of[-1,1])B.flat.box(x+a*r,y+i*2.4,z+b*r,.14,2.4,.14,c);B.flat.box(x,y+i*2.4,z,r*2,.12,r*2,c)}B.blink.box(x,y+h,z,.5,.8,.5,0xff3a2a)},
  lobby=(x,z,w)=>{B.lit.wall(x,.2,z+.08,w,4,0,0xffffff,lUV(1));B.flat.box(x,4.4,z+1.4,w+1,.35,3,0x3a4046);B.glow.flat(x,.24,z+6,w+6,10,0xeaf6ff)};
 // 땅을 평평하게 고르고 보도를 깐다. 둘레는 큰길 높이에 맞춰 비스듬히 잇는다
 {const T0=[];for(let a=-90;a<406;a+=5)for(let b=-166;b<180;b+=5){let n=0;for(const i of[-2,0,2])for(const j of[-2,0,2])if(own(a+i,b+j))n++;if(n)T0.push([a,b,n])}
  for(const[a,b,n]of T0)if(n==9){const[x,z]=P(a,b);level(x,z,5.2,5.2,ryF(0,1),Y)}
  const q4=(a,b,h)=>{const v=[[-h,-h],[h,-h],[h,h],[-h,h]].map(([i,j])=>{const[x,z]=P(a+i,b+j);return[x,hgt(x,z)+.12,z]}),t=((floor(a/40)+floor(b/40))&1)?0xb4ab9e:0xa79f93;chunk(v[0][0],v[0][2]);B.walk.poly(v,[0,1,0],col(t),[[-h,-h],[h,-h],[h,h],[-h,h]].map(([i,j])=>[(a+i)/4,(b+j)/4]))};
  // 큰길 보도와 맞닿는 가장자리: 보도 밑까지 이어 깐다
  const edg=(a,b)=>{if(!inN(a,b)&&!inS(a,b))return 0;if(own(a,b))return 1;const[x,z]=P(a,b),r=nearRoad(x,z,e=>!e.br);return r.d>r.e.hw+1.6&&r.d<r.e.hw+9};
  const use=[];for(const[a,b,n]of T0){if(n==9)q4(a,b,2.5);else for(const i of[-2,-1,0,1,2])for(const j of[-2,-1,0,1,2])if(edg(a+i,b+j)){const[x,z]=P(a+i,b+j),y=hgt(x,z)-.3,u=floor((x+MX)/TC),v=floor((z+MZ)/TC);for(const k of[u+v*TW,u+1+v*TW,u+(v+1)*TW,u+1+(v+1)*TW])TY[k]=min(TY[k],y);q4(a+i,b+j,.55)}use.push([a,b])}
  // 지은 뒤에 남의 건물이 끼어들지 않게 땅을 모두 맡아 둔다
  for(const[a,b]of use)for(let i=-2.5;i<=2.5;i+=1)for(let j=-2.5;j<=2.5;j+=1)if(own(a+i,b+j)){const[x,z]=P(a+i,b+j);occ[gi(x,z)]=3}}
 // 안길. 가운데 줄과 가장자리 줄
 const way=(pts,o0,o1,y,m,c,dash)=>{for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c1,d1]=pts[i],l=hypot(c1-a,d1-b),u=(c1-a)/l,v=(d1-b)/l,e0=i>1?-min(2,abs(o1)*.4):0,st=dash?6:5;for(let t=e0;t<l-.1;t+=st){const e=min(l,t+(dash||st)),q=(t,o)=>{const[x,z]=P(a+u*t-v*o,b+v*t+u*o);return[x,hgt(x,z)+y,z]},k=q(t,0);chunk(k[0],k[2]);B[m].poly([q(t,o0),q(e,o0),q(e,o1),q(t,o1)],[0,1,0],col(c),[[o0/4,t/4],[o0/4,e/4],[o1/4,e/4],[o1/4,t/4]])}}};
 const car=(pts,h)=>{way(pts,-h-1.6,h+1.6,.135,'walk',0xc4bcae);way(pts,-h,h,.17,'flat',0x54575b);way(pts,-.09,.09,.2,'flat',0xf0b52c,3);for(const s of[-1,1])way(pts,s*(h-.35)-.07,s*(h-.35)+.07,.2,'flat',0xeeeae0)};
 const ped=(pts,h,c)=>{way(pts,-h,h,.15,'walk',c);for(const s of[-1,1])way(pts,s*h-.2,s*h+.2,.17,'flat',0x6f6a62)};
 const DS=[[48,8],[47.5,161]],PZ=[[1,26],[50,55],[96,75],[163,93],[206,8]];
 // 길: 상암산로(a 100), 54길(248), 56길(302), 걷는 길은 디지털미디어 거리와 비스듬한 광장 길
 ped(DS,5.5,0xc9b9a4);ped(PZ,3.6,0xbfae9c);ped([[163,93],[245,102]],3.4,0xbfae9c);ped([[163,93],[128,166]],3.6,0xbfae9c);ped([[178,58],[245,59.5]],2,0xbfae9c);ped([[2,30],[0,150]],3,0xbdb0a0);ped([[57.2,-9],[57.2,-58],[55,-85],[56,-162]],2.3,0xbdb0a0);
 car([[100,8],[100,164]],4.3);car([[100,-9],[100,-164]],4.3);car([[248,8],[248,162]],2.6);car([[302,8],[302,162]],2.2);car([[17,-51],[94,-51]],2.4);car([[106,-163],[196,-118],[228,-84],[240,-70],[261,-68]],2.2);
 for(let b=14;b<158;b+=6)F(48+(b/6&1?1.6:-1.6),b,0,1,()=>B.neon.box(0,.17,0,.16,.05,4.4,0x7fd8ff));
 const lmk=(n,a,b)=>LMK.push([n,...P(a,b)]),tri=Q=>T.ShapeUtils.triangulateShape(Q.map(q=>new T.Vector2(q[0],q[1])),[]),
  inP=(Q,a,b)=>{let c=0;for(let i=0,j=Q.length-1;i<Q.length;j=i++)if(Q[i][1]>b!=Q[j][1]>b&&a<(Q[j][0]-Q[i][0])*(b-Q[i][1])/(Q[j][1]-Q[i][1])+Q[i][0])c^=1;return c},
  pts=(l,k=0)=>{const o=[];for(let i=k;i<l.length;i+=2)o.push([l[i]/10,l[i+1]/10]);return o},BP=[];
 // 윤곽을 세운다. hf: 높이 또는 점마다의 높이
 const ext=(Q,y0,hf,m,c,roof,n=12)=>{const H=typeof hf=='function'?hf:()=>hf,sg=Q.reduce((s,q,i)=>{const p=Q[(i+1)%Q.length];return s+q[0]*p[1]-p[0]*q[1]},0)>0?1:-1,k=col(c),W=(q,y)=>{const[x,z]=P(...q);return[x,Y+y,z]};Q.forEach((q,i)=>{const p=Q[(i+1)%Q.length],l=hypot(p[0]-q[0],p[1]-q[1]);if(l<.05)return;const na=(p[1]-q[1])/l*sg,nb=-(p[0]-q[0])/l*sg,u=l<9?l/n:Math.round(l/n)||1,h0=H(...q),h1=H(...p);B[m].poly([W(q,y0),W(p,y0),W(p,h1),W(q,h0)],[na*Ax+nb*Bx,0,na*Az+nb*Bz],k,[[0,y0/n],[u,y0/n],[u,h1/n],[0,h0/n]])});if(roof!=null)for(const t of tri(Q))B.flat.poly(t.map(i=>W(Q[i],H(...Q[i]))),[0,1,0],col(roof))};
 // 윤곽을 따라가는 충돌 상자와 지도 자리
 const solidP=(Q,h)=>{let L=0,t=0;Q.forEach((q,i)=>{const p=Q[(i+1)%Q.length],l=hypot(p[0]-q[0],p[1]-q[1]);if(l>L){L=l;t=atan2(p[1]-q[1],p[0]-q[0])}});const C=cos(t),S=sin(t),R=Q.map(([a,b])=>[a*C+b*S,-a*S+b*C]),v0=min(...R.map(q=>q[1])),v1=max(...R.map(q=>q[1])),n=Math.ceil((v1-v0)/4),s=(v1-v0)/n,out=[];for(let i=0;i<n;i++){const v=v0+(i+.5)*s,X=[];R.forEach((q,k)=>{const p=R[(k+1)%R.length];if(q[1]>v!=p[1]>v)X.push(q[0]+(p[0]-q[0])*(v-q[1])/(p[1]-q[1]))});X.sort((a,b)=>a-b);for(let k=0;k+1<X.length;k+=2){const o=out.find(o=>abs(o[0]-X[k])<.7&&abs(o[1]-X[k+1])<.7&&abs(o[3]-v0-i*s)<.01);if(o)o[3]+=s;else out.push([X[k],X[k+1],v0+i*s,v0+(i+1)*s])}}
  return out.map(([a,b,c,d])=>{const u=(a+b)/2,v=(c+d)/2,w=b-a,e=d-c,[x,z]=P(u*C-v*S,u*S+v*C);return[x,z,w,e,ryF(-S,C),h]})};
 /* 이름난 건물. f 정면(E W N S), s 외벽(0 가로띠 1 세로살 2 격자 3 돌벽 4 통유리), g 유리색, c 띠색, n 이름, k 글자색, x 앞면 장식, r 지붕 장식 */
 const V={E:[-1,0],W:[1,0],N:[0,1],S:[0,-1]},ant=(y,l=14)=>()=>{mast(0,y,0,l);dish(-5,y,1,1.9);dish(5,y,-1)},
 DI={mbc:{f:'E',s:2,g:0x9fbccb,c:0xe6e9e8,n:'MBG 문하방송',k:'#6fc2ff',w:17,h:44,x:(L,h)=>{scr(0,13,.6,15,18,0);for(const s of[-1,1])B.flat.box(s*(L/2-.5),0,.3,1.4,h+2,1.4,0xf0f2f1);B.flat.box(0,h,.3,L,2,1.4,0xf0f2f1)},r:h=>ant(h)},
  mbcm:{f:'S',s:2,g:0x8fb2c4,c:0xe2e4e2,n:'MBG 경영센터',k:'#6fc2ff',w:15},mbcd:{f:'S',s:2,g:0x8fb2c4,c:0xe2e4e2,n:'MBG 미디어센터',k:'#6fc2ff',w:15},mbcl:{f:'S',s:0,g:0xa6c2cc,c:0xe6e4dc},mbch:{f:'E',s:3,g:0xb0c4cc,c:0xd8d2c4,t:'MBG 공개홀'},mall:{f:'N',s:0,g:0xb8d4dc,c:0xf0ece2,t:'MBG 몰'},
  sbs:{f:'E',s:4,g:0x86b8d8,c:0xdfe8ec,n:'SBZ',k:'#ffffff',w:12,h:60,hf:h=>(a,b)=>h*(.74+.26*(b-110)/26),x:(L,h)=>{for(const s of[-1,1])beam(s*(L/2-.6),0,.5,h*.72,.35,.4,0xe0e4e4,.5)},nh:.62,l:'SBZ 프리즘타워'},
  ytn:{f:'E',s:1,g:0x7f9cb0,c:0xd0d2ce,n:'YTM 24시간 뉴스',k:'#ff5a5a',w:16,x:(L,h)=>{scr(0,11,.7,13,8,1);B.neon.box(0,9.6,.9,13,1,.1,0xd8262a)},r:h=>ant(h,16),l:'YTM 뉴스퀘어'},ytnb:{f:'E',s:0,g:0x9fb8c2,c:0xd9dcdc},
  cj:{f:'S',s:0,g:0x7a8a98,c:0x5a646e,n:'CZ ENM',k:'#ffffff',w:14,l:'CZ ENM 센터'},cjb:{f:'E',s:0,g:0x5a6672,c:0x8a9096,x:L=>{scr(-4,5,.6,12,7,3);for(const[a,c]of[[0,0xe8432f],[1,0xf2b230],[2,0x2f8fe0]])B.neon.box(4.5+a*1.8,5,.6,1.1,7,.2,c)}},
  pr:{f:'N',s:4,g:0xa8c8d0,c:0xe9e4da,t:'DMC 홍보관'},donga:{f:'W',s:3,g:0x8aa6b4,c:0xe6e2d8,n:'동와 디지털미디어센터',k:'#ff8a5a',w:17},dongb:{f:'W',s:0,g:0x9fb8c2,c:0xe6e2d8},
  nrd:{f:'E',s:0,g:0x94b0bc,c:0xd6dadb,n:'누리꿈 연구개발타워',k:'#2a8a70',w:17},nbiz:{f:'S',s:1,g:0x7f9fb4,c:0xe0e4e4,n:'누리꿈 비즈니스타워',k:'#2a8a70',w:17,l:'누리꿈스퀘어'},nbizb:{f:'S',s:0,g:0x8faab6,c:0xd6dadb},pav:{f:'N',s:4,g:0xa8c4cc,c:0xdfe3e3,t:'디지털 파빌리온'},coop:{f:'W',s:0,g:0xa6bcc4,c:0xd9d2c4,t:'공동제작센터'},
  sba:{f:'S',s:1,g:0x8fb2c4,c:0xe3e6e6,n:'서울경제진흥원',k:'#2f5fb8',w:15},magic:{f:'E',s:2,g:0x9ab4be,c:0xdad6cc,n:'디지털 매직스페이스',k:'#c03a7a',w:16},gugak:{f:'W',s:3,g:0x90a8b0,c:0xcbb9a4,n:'국악 방성',k:'#8a5a2a',w:11},kgit:{f:'S',s:1,g:0x7a9ab0,c:0xdfe2e2,n:'케이짓센터',k:'#2f6fd0',w:13},kgitb:{f:'N',s:0,g:0x90acb8,c:0xdfe2e2},
  lg:{f:'S',s:4,g:0x8aa4b2,c:0xd6d9da,n:'엘쥐 유플라스',k:'#e0307a',w:16},savoy:{f:'N',s:3,g:0x8fa4ae,c:0xcbb9a4,n:'사보위시티',k:'#7a4a2a',w:12},kea:{f:'E',s:0,g:0x88a8a4,c:0xd8cfc0,n:'전자회관',k:'#2a4a7a',w:11},trutec:{f:'E',s:4,g:0x6f93a8,c:0xcdd6da,n:'트루택',k:'#ffffff',w:9},pruA:{f:'S',s:3,g:0x8fa8b0,c:0xe4ddd0,n:'상암 푸르지우시티',k:'#2a8a5a',w:15},pruB:{f:'S',s:3,g:0x8fa8b0,c:0xe4ddd0},
  dream:{f:'E',s:2,g:0x88a0ac,c:0xdcd4c6,n:'드림타워',k:'#b07a1a',w:11},woori:{f:'S',s:1,g:0x7f9cb0,c:0xd6d2c8},klid:{f:'S',s:3,g:0x8fa8b0,c:0xd9d4c8,n:'한국지역정보개발원',k:'#2f4f8a',w:15},parkm:{f:'E',s:2,g:0x90aab4,c:0xd8d4ca,n:'파크앰',k:'#2a8a4a',w:11},nh:{f:'W',s:3,g:0x9fb0a8,c:0xd8d2c4,t:'상암 첨단주차타워'},
  kbs:{f:'E',s:0,g:0x8aa2ae,c:0xd2d6d6,n:'KBZ 미디어센터',k:'#2f5fb8',w:16,r:h=>ant(h,13)},sanhak:{f:'W',s:1,g:0x8fb2c4,c:0xd9d4c8,n:'산학협력연구센터',k:'#3a5a7a',w:15},splex:{f:'W',s:0,g:0x7c98ac,c:0xe0e4e4,n:'에스플랙스 센터 TBZ',k:'#b0461a',w:17,x:()=>scr(0,8,.6,12,14,3),r:h=>ant(h,12),l:'에스플랙스 센터'},cube:{f:'E',s:3,g:0x86a0ac,c:0xd8dcdc,n:'디지털큐브',k:'#1f7f9f',w:13},jtbc:{f:'E',s:2,g:0x5f7480,c:0xd9d9d4,n:'JTBS',k:'#ff9a3a',w:11,x:()=>scr(0,10,.7,11,13,2),r:h=>()=>{dish(-5,h,0,2);dish(4,h,-1)},l:'JTBS'},ja:{f:'E',s:1,g:0x6f8490,c:0xe2e0da,n:'중안일보',k:'#22262b',w:12,l:'중안일보'},
  ianm:{f:'N',s:0,g:0xb0c4c8,c:0xe6dfd2,t:'이얀 센트럴몰'},school:{f:'S',s:3,g:0x9ab0b8,c:0xe0cdb0,t:'상암중학교'}},
 SH={pr:[0,2.5]},PAL=[[0x9fb8c2,0xd9d2c6],[0x8fa9b5,0xdedad0],[0x93b0b6,0xcdbfae],[0xa2b6bc,0xe2ded4]];
 DMB.forEach(([k,lv,rh,q],ix)=>{const Q=pts(q),s0=SH[k]||(k=='ian'&&q[0]<270?[5,0]:0);if(s0)for(const p of Q){p[0]+=s0[0];p[1]+=s0[1]}if(k=='ianm')for(const p of Q)p[0]=max(p[0],14);const ca=Q.reduce((s,p)=>s+p[0],0)/Q.length,cb=Q.reduce((s,p)=>s+p[1],0)/Q.length,a0=min(...Q.map(p=>p[0])),a1=max(...Q.map(p=>p[0])),b0=min(...Q.map(p=>p[1])),b1=max(...Q.map(p=>p[1])),[x,z]=P(ca,cb);
  // 아파트는 시내 아파트와 같은 모양으로
  if(k=='ian'||k=='apt'){const w=clamp(a1-a0,11,18),d=clamp(b1-b0,10,13),r=ryF(0,-1);claim(x,z,w,d,r);BP.push([[a0,b0],[a1,b0],[a1,b1],[a0,b1]]);later(x,z,r,Y,()=>aptHi(w,d,(rh||lv*3)*.72));return}
  BP.push(Q);const D=DI[k]||{s:k=='vil'?5:ix%4==1?3:0,g:PAL[ix%4][0],c:PAL[ix%4][1],f:'S'},h=D.h||max(k=='vil'?min(lv,4)*2.9:lv*2.95,4.4),H=D.hf?D.hf(h):h,S=solidP(Q,h);if(lv<=5&&k!='vil')for(const p of Q){p[0]=ca+(p[0]-ca)*.99;p[1]=cb+(p[1]-cb)*.99}
  for(const[X,Z,w,d,r]of S)claim(X,Z,w,d,r);const fv=V[D.f];
  if(D.l)lmk(D.l,ca+fv[0]*((a1-a0)/2+5),cb+fv[1]*((b1-b0)/2+5));
  const ed=[];
   const sg=Q.reduce((s,q,i)=>{const p=Q[(i+1)%Q.length];return s+q[0]*p[1]-p[0]*q[1]},0)>0?1:-1;let best=-1e9,fe=null;const hp=(a,b)=>typeof H=='function'?H(a,b):H;
   Q.forEach((q,i)=>{const p=Q[(i+1)%Q.length],L=hypot(p[0]-q[0],p[1]-q[1]);if(L<1.2)return;const na=(p[1]-q[1])/L*sg,nb=-(p[0]-q[0])/L*sg,ma=(p[0]+q[0])/2,mb=(p[1]+q[1])/2,[X,Z]=P(ma,mb),t=min(hp(...q),hp(...p)),o=na*fv[0]+nb*fv[1],e={X,Z,r:ryF(na,nb),L,t,ma,mb,na,nb};ed.push(e);if(o>.6){const sc=L*o+.6*(ma*fv[0]+mb*fv[1]);if(sc>best){best=sc;fe=e}}});const e=fe;
  if(e&&k!='vil'){setP(e.X,Y,e.Z,e.r);if(D.t)nameP(D.t,6.2>e.t-.5?e.t-.6:6.2,.75,'#2c3f52');if(D.n)BIG.push([XF.x+.75*XF.s,Y+(D.nh?h*D.nh:e.t-4.2),XF.z+.75*XF.c,e.r,D.n,D.s==3?D.k:{'#6fc2ff':1,'#ff5a5a':1,'#ff9a3a':1}[D.k]?D.k:'#ffffff',min(D.w,e.L*.94)]);XF=null}
  later(x,z,0,Y,()=>{XF=null;for(const[X,Z,w,d,r]of S){setP(X,Y,Z,r);addCol(0,0,w,d,h);XF=null}
   ext(Q,-5,.3,'flat',0x9a938a);const st=D.s;ext(Q,.3,H,k=='vil'?(ix%3?'brick':'conc'):st==3?'conc':st==4?'glassB':'glassB',k=='vil'?[0xc08a6a,0xd8cfc0,0xb8775a][ix%3]:st==3?D.c:D.g,0xb9bab4);
   ed.forEach(({X,Z,r,L,t},i)=>{setP(X,Y,Z,r);const C=D.c,F=B.flat;F.box(0,t-.1,0,L+.3,1,.5,k=='vil'?0xcfc8ba:C);
    if(st==0)for(let y=4;y<t-2;y+=touch?8:4)F.box(0,y,.06,L+.2,.8,.3,C);
    else if(st==1){const n=max(1,Math.round(L/2.6));for(let j=0;j<=n;j++)F.box(-L/2+j*L/n,4.4,.12,.26,t-4.4,.45,C);F.box(0,4,.1,L+.2,.6,.5,C)}
    else if(st==2){const n=max(1,Math.round(L/5));for(let j=0;j<=n;j++)F.box(-L/2+j*L/n,0,.1,.6,t,.5,C);for(let y=8;y<t-2;y+=touch?12:8)F.box(0,y,.1,L+.2,.55,.45,C)}
    else if(st==4){for(let y=4;y<t-1;y+=touch?8:4)dt(0,y,.08,L,.14,.2,C);for(const s of[-1,1])F.box(s*(L/2),0,0,.35,t,.35,C)}
    else if(st==5&&i==0)F.box(0,t+.9,-1.4,1.8,1.1,1.5,0x2f6fb0);XF=null});
   if(k=='vil'||!e)return;setP(e.X,Y,e.Z,e.r);if(D.x)D.x(e.L,e.t);lobby(0,.25,min(e.L*.6,15));XF=null;
   // 옥상 기계실과 안테나. 안테나는 윤곽 안쪽에 세운다
   if(D.hf||!inP(Q,ca,cb))return;setP(x,Y,z,e.r);B.flat.box(0,h,0,min(7,(a1-a0)*.3),2.6,min(5,(b1-b0)*.3),0x9aa0a2);if(D.r)D.r(h+2.6)();else if(lv>11)B.blink.box(0,h+3,0,.5,.9,.5,0xff3a2a);XF=null})});
 // 녹지와 운동장. 큰길 보도는 비켜 둔다
 const gr=[...DMG.map(g=>[g[0],pts(g,1).map(([a,b])=>[a,abs(b)<12.8?(b<0?-12.8:12.8):b])]),[0,[[107,-15],[190,-15],[190,-36],[107,-36]]],[0,[[7,96],[40,96],[40,134],[6,134]]],[0,[[-4,34],[-3,86],[-36,86],[-14,34]]],[0,[[112,-163],[196,-125],[228,-92],[259,-76],[259,-163]]],[0,[[188,142],[242,142],[242,158],[188,158]]],[0,[[107,-46],[226,-63],[222,-84],[192,-112],[108,-155]]]];
 const hit=(a,b,m=1)=>BP.some(Q=>[[0,0],[m,0],[-m,0],[0,m],[0,-m]].some(o=>inP(Q,a+o[0],b+o[1]))),road=(a,b,m=0)=>abs(a-100)<6.3+m||abs(a-248)<4.6+m||abs(a-302)<4.2+m;
 for(const[t,Q]of gr){for(const f of tri(Q)){const v=f.map(i=>Q[i]),N=Math.ceil(max(...v.map((p,i)=>hypot(p[0]-v[(i+1)%3][0],p[1]-v[(i+1)%3][1])))/8),pt=(i,j)=>{const u=i/N,w=j/N,a=v[0][0]+(v[1][0]-v[0][0])*u+(v[2][0]-v[0][0])*w,b=v[0][1]+(v[1][1]-v[0][1])*u+(v[2][1]-v[0][1])*w,[x,z]=P(a,b);return[x,hgt(x,z)+.15,z,a/3,b/3]},put=l=>{chunk(l[0][0],l[0][2]);B.walk.poly(l.map(p=>p.slice(0,3)),[0,1,0],col(t?0xb98a5a:0x6f9a4e),l.map(p=>[p[3],p[4]]))};for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){put([pt(i,j),pt(i+1,j),pt(i,j+1)]);if(i+j<N-1)put([pt(i+1,j),pt(i+1,j+1),pt(i,j+1)])}}
  if(t)continue;const a0=min(...Q.map(p=>p[0])),a1=max(...Q.map(p=>p[0])),b0=min(...Q.map(p=>p[1])),b1=max(...Q.map(p=>p[1]));let n=0;for(let a=a0+2;a<a1;a+=7)for(let b=b0+2;b<b1;b+=7){const u=a+(n*5%4)-1.5,w=b+(n*3%4)-1.5;n++;if(inP(Q,u,w)&&!hit(u,w,2.4)&&!road(u,w,1)&&(inN(u,w)||inS(u,w))&&occ[gi(...P(u,w))]==3)tree(...P(u,w),1+(n%3)*.15,n%5==0?2:n%2)}}
 // 길가 나무
 for(const[a,s]of[[93.3,1],[106.7,1],[242.9,0],[253.2,0],[297.5,0],[306.6,0]])for(let b=s?-150:22;b<158;b+=13){if(abs(b)<15||hit(a,b,1.6)||occ[gi(...P(a,b))]!=3)continue;if(PZ.some((p,i)=>i&&abs(a-(p[0]+PZ[i-1][0])/2)<5&&abs(b-(p[1]+PZ[i-1][1])/2)<5))continue;tree(...P(a,b),1,(b/13|0)&1?0:1)}
 // 문화광장: 둥근 마당
 F(150.5,116.3,0,1,()=>{const g=(r,y,c)=>B.flat.geo(new T.CylinderGeometry(r,r,.06,40),0,y,0,c);g(12.5,.17,0x8f8a82);g(11.8,.2,0xcfc6b6);g(7.5,.23,0xb5a999);g(7,.26,0xd8cfc0)});lmk('MBG 문화광장',150,103);lmk('DMC 문화공원',28,30);
 // ── 문화광장의 조형물: 네모틀을 사이에 두고 손끝을 맞댄 두 거인 ──
 F(150.5,116.3,.45,-1,()=>{const R=0xd8262a;for(const s of[-1,1])B.paint.box(s*4.2,.1,0,.9,9.3,.9,R);B.paint.box(0,8.5,0,9.3,.9,.9,R);B.paint.box(0,.1,0,9.3,.7,.9,R);for(const s of[-1,1])addCol(s*4.2,0,.9,.9,9);const S=0x7f9ab0,ball=(x,y,z,a,b,c)=>B.paint.geo(SPB2,x,y,z,S,a,b,c),bar=(p,q,r)=>{const d=new T.Vector3(q[0]-p[0],q[1]-p[1],q[2]-p[2]),l=d.length(),g=new T.CylinderGeometry(r,r*.86,l,12);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())));B.paint.geo(g,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,S);ball(...q,r,r,r)};
  for(const s of[-1,1]){const x=s*7.6;bar([x,4.4,0],[x-s*.5,2.3,1],.52);bar([x-s*.5,2.3,1],[x-s*.2,.3,1],.42);bar([x,4.4,0],[x+s*1.5,2.4,-.8],.52);bar([x+s*1.5,2.4,-.8],[x+s*3,.4,-.8],.42);bar([x,4.3,0],[x-s*.7,7,0],.85);ball(x-s*1.1,8.35,0,.62,.8,.62);bar([x-s*.8,6.8,.6],[x-s*3.4,6.1,.5],.36);bar([x-s*3.4,6.1,.5],[x-s*7.3,5.2,0],.27);bar([x-s*.4,6.8,-.7],[x+s*1.6,5.2,-1],.36);bar([x+s*1.6,5.2,-1],[x+s*1.2,3.6,-.4],.28);addCol(x,0,2.4,2.4,8)}B.glow.flat(0,.26,0,30,16,0xfff0cf)});
 // 거리: 나무, 긴 의자, 등, 조각, 중계차, 사람들
 for(let b=16;b<158;b+=13)for(const s of[-1,1])if(abs(b-54)>6&&!hit(48+s*4.4,b,1.2))tree(...P(48+s*4.4,b),.95,(b/13|0)%2*2);
 for(let b=22;b<150;b+=24)F(48,b,1,0,()=>{B.flat.box(0,.12,0,3.4,.5,.9,0x8a6a4a);addCol(0,0,3.4,.9,.6)});
 for(let b=23;b<156;b+=22)for(const s of[-1,1])if(!hit(48+s*5.3,b,.6))F(48+s*5.3,b,-s,0,()=>{B.flat.box(0,.1,0,.16,5.4,.16,0x3a3f44);B.neon.box(0,5.3,.5,.3,.12,1.3,0xfff0cf);B.neon.box(0,1,.09,.1,3.4,.03,0x7fd8ff);B.glow.flat(0,.22,1,9,9,0xfff0cf);addCol(0,0,.2,.2,5)});
 F(48,12,0,-1,()=>{for(let i=0;i<5;i++){B.flat.box(-2.4+i*1.2,.1,0,.5,3+((i*3)%5)*.7,.5,0x2b3036);B.neon.box(-2.4+i*1.2,.4,.27,.36,2.5+((i*3)%5)*.7,.04,[0xff5a8a,0x7fd8ff,0xffd66e,0x8ff0b0,0xb58aff][i])}addCol(0,0,5.6,.7,3)});
 for(const[a,b,fa,fb,c]of[[166,121,1,.3,0x2f6fb0],[54,118,0,1,0x35404a],[55,-96,0,1,0xe07a2a]])if(!hit(a,b,2))F(a,b,fa,fb,()=>{B.paint.box(0,.5,0,2.4,2.7,7,0xd9dcdc);B.paint.box(0,1.1,0,2.46,.7,6.6,c);B.flat.box(0,1.7,3.5,2,1,.08,0x1a2026);for(const s of[-1,1])for(const q of[-1,1])B.flat.box(s*1.05,.05,q*2.3,.35,.9,.9,0x15171a);dish(0,3.2,-1.6,1.3);addCol(0,0,2.5,7,4)});
 // 안길 어귀를 막는 가로수는 뽑는다
 for(const[a,b,R]of[[48,8,5],[57,-9,4],[100,8,6],[100,-9,6],[248,8,5],[302,8,5],[100,166,6],[47.5,164,5],[248,164,5],[302,164,5],[206,8,4]]){const[x,z]=P(a,b),c=Math.sign(b)||1;for(const D of TR)for(let i=D.length;i--;){const t=D[i],u=t[0]-x,v=t[1]-z,A=u*Ax+v*Az,B2=u*Bx+v*Bz;if(abs(A)<R&&abs(B2)<8){D.splice(i,1);const q=cells.get(floor(t[0]/24)+floor(t[1]/24)*1000);if(q)for(let j=q.length;j--;)if(abs(q[j].x-t[0])<.05&&abs(q[j].z-t[1])<.05&&q[j].a<.4)q.splice(j,1)}}}
 // 들머리 돌판
 for(const[a,b]of[[36.5,12.5],[66,-12]])F(a,b,0,b>0?-1:1,()=>{B.flat.box(0,0,0,9.2,.6,1.6,0x8d867b);B.flat.box(0,.6,0,8.6,2.1,.9,0x2c3136);addCol(0,0,9.2,1.6,2.6);nameP('디지털미디어시티',1.65,.48,'#2c3136')});
 for(const[a,b,A,Bb,n]of[[48,34,3,20,8],[48,78,3,18,8],[48,125,3,20,7],[150,104,10,6,9],[107,40,1.5,20,4],[56,-50,2.4,26,6],[30,34,8,5,5],[205,30,2,12,4]]){const[x,z]=P(a,b);CROWD.push({x,z,s:-Az,c:-Bz*-1,a:A,b:Bb,n:touch?Math.ceil(n/2):n})}
 lmk('상암 디지털미디어시티',48,58)}
