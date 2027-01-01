/* ═════ 상암 디지털미디어시티 ═════  (07-buildings.js의 블록이 이어진다)
   길과 건물의 자리는 실제 배치를 따른다 (오픈스트리트맵 © 기여자, ODbL). 이름은 패러디.
   네거리(송도)를 원점으로 큰길을 따라 서북쪽이 a, 철길 쪽이 b. 실제 거리의 약 0.5배(a), 0.36배(b) */
{const O=ND.sdo,W0=ND.nji,Al=hypot(W0.x-O.x,W0.z-O.z),Ax=(W0.x-O.x)/Al,Az=(W0.z-O.z)/Al,Bx=-Az,Bz=Ax,Y=4.3,
  P=(a,b)=>[O.x+a*Ax+b*Bx,O.z+a*Az+b*Bz],ryF=(fa,fb)=>atan2(fa*Ax+fb*Bx,fa*Az+fb*Bz),
  F=(a,b,fa,fb,fn)=>{const[x,z]=P(a,b);setP(x,Y,z,ryF(fa,fb));fn();XF=null},
  inN=(a,b)=>b>0&&a>-.507*b&&a<346&&b<(a<181?178-.118*a:156-.68*(a-181)),inS=(a,b)=>b<=0&&b>-138&&a>-.07*-b&&a<252,
  own=(a,b)=>{if(!inN(a,b)&&!inS(a,b))return 0;const[x,z]=P(a,b),q=gi(x,z);return!occ[q]};
 const scr=(x,y,z,w,h,i)=>{B.flat.box(x,y-.3,z-.2,w+.6,h+.6,.4,0x16181c);B.media.wall(x,y,z+.05,w,h,0,(i%4)*0x400000+0x20ff20+i*37,[[0,0],[w/8,0],[w/8,h/8],[0,h/8]])},dish=(x,y,z,r=1.6)=>{B.flat.box(x,y,z,.3,1.4,.3,0x8f979c);const g=new T.SphereGeometry(1,16,6,0,6.2832,0,1);g.rotateX(.9);B.flat.geo(g,x,y+1.2,z-r*.4,0xd6d8d8,r,r,r);dt(x,y+1.7,z+r*.35,.08,.08,r,0x6f767a)},mast=(x,y,z,h)=>{for(let i=0;i<floor(h/2.4);i++){const r=.75-i*.04,c=i%2?0xe8e4dc:0xd6432f;for(const a of[-1,1])for(const b of[-1,1])B.flat.box(x+a*r,y+i*2.4,z+b*r,.14,2.4,.14,c);B.flat.box(x,y+i*2.4,z,r*2,.12,r*2,c)}B.blink.box(x,y+h,z,.5,.8,.5,0xff3a2a)},
  slab=(x,z,w,h,d,c,m='glassB',n=12)=>{B[m].box(x,0,z,w,h,d,c,0,n);B.flat.box(x,h,z,w+.4,1,d+.4,0xb5b8b8);addCol(x,z,w,d,h)},lobby=(x,z,w)=>{B.lit.wall(x,.2,z+.08,w,4,0,0xffffff,lUV(1));B.flat.box(x,4.4,z+1.4,w+1,.35,3,0x3a4046);B.glow.flat(x,.24,z+6,w+6,10,0xeaf6ff)};
 // 땅을 평평하게 고르고 보도를 깐다. 둘레는 큰길 높이에 맞춰 비스듬히 잇는다
 {const T0=[];for(let a=-90;a<346;a+=5)for(let b=-138;b<180;b+=5){let n=0;for(const i of[-2,0,2])for(const j of[-2,0,2])if(own(a+i,b+j))n++;if(n)T0.push([a,b,n])}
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
 const DS=[[50,8],[50,148]],PZ=[[207,8],[196,34],[178,58],[160,72],[132,72],[100,66],[50,60]];
 ped(DS,6.5,0xc9b9a4);ped(PZ,4.5,0xbfae9c);ped([[132,72],[165,72],[165,84]],4,0xbfae9c);ped([[54,-9],[54,-136]],3.6,0xbdb0a0);
 car([[97,8],[97,145]],4.3);car([[97,-9],[97,-137]],4.3);car([[245,8],[245,88]],3.4);car([[8,80],[43,84]],2.6);car([[101,98],[134,104]],2.6);car([[103,-50],[248,-50]],3);car([[103,-94],[248,-94]],3);car([[150,-9],[150,-136]],3);car([[201,-9],[201,-136]],3);
 // 디지털미디어 거리 바닥의 빛줄기
 for(let b=14;b<144;b+=6)F(50+(b/6&1?1.6:-1.6),b,0,1,()=>B.neon.box(0,.17,0,.16,.05,4.4,0x7fd8ff));
 const site=(a,b,w,d,fa,fb,fn)=>{const[x,z]=P(a,b),r=ryF(fa,fb);claim(x,z,w,d,r);later(x,z,r,Y,()=>{B.flat.box(0,-5,0,w+1,5.15,d+1,0x9a938a);fn()});return[x,z]},
  big=(a,b,fa,fb,u,k,h,t,c,m)=>{const[x,z]=P(a,b),r=ryF(fa,fb),S=sin(r),K=cos(r);BIG.push([x+u*K+k*S,Y+h,z-u*S+k*K,r,t,c,m])},
  lmk=(n,a,b)=>LMK.push([n,...P(a,b)]);
 // 이름 없는 사무동까지 모두 다르게: 외벽 여섯 갈래
 const offc=(a,b,w,d,h,fa,fb,st,c,n,nc)=>{site(a,b,w,d,fa,fb,()=>{const D=d-1,g=[0x8fb2c4,0x7f9cb0,0xa6c2cc,0x6f8a98,0x9fb8c2,0x88a8a4][st],hz=w/2,f=h/4;
   if(st==0){slab(0,0,w,h,D,g);for(let i=0;i<=w/2.4;i++)for(const s of[-1,1])B.flat.box(-hz+i*w/floor(w/2.4),5,s*(D/2+.2),.28,h-5,.6,c)}
   else if(st==1){slab(0,0,w,h,D,g);for(let i=1;i<f;i++)B.flat.box(0,i*4,0,w+.9,.9,D+.9,c)}
   else if(st==2){slab(0,0,w-3,h,D,g);for(const s of[-1,1])B.conc.box(s*(hz-.9),0,0,1.8,h+2,D+.8,c,0,12);B.flat.box(0,h,0,w,2,D+.8,c);for(let i=2;i<f;i+=2)dt(0,i*4,D/2+.15,w-3,.25,.3,c)}
   else if(st==3){slab(-w*.22,-.4,w*.54,h,D-.8,g);slab(w*.26,.3,w*.46,h*.8,D-.6,0xb7c7cc);B.conc.box(.1,0,0,1.6,h+3,D+.4,c,0,12);for(let i=1;i<f*.8;i++)dt(w*.26,i*4,D/2+.2,w*.46,.3,.3,c)}
   else if(st==4){B.conc.box(0,0,0,w,h,D,c,0,12);B.flat.box(0,h,0,w+.5,1.2,D+.5,0xb5b0a6);addCol(0,0,w,D,h);for(let i=0;i<w/4-1;i++)B.glassB.box(-hz+2.6+i*4,5,D/2,2,h-8,.5,g,0,12)}
   else{slab(0,-1,w,h*.55,D-2,g);slab(-w*.08,-1.4,w*.82,h*.8,D-3,g);slab(-w*.15,-1.8,w*.66,h,D-4,g);for(let i=1;i<f*.55;i++)dt(0,i*4,D/2-.9,w,.35,.3,c)}
   lobby(0,D/2+.15,w*.62);B.flat.box(w*.18,h+1,-D*.15,w*.3,3,D*.36,0x8b9196);if(h>60)B.blink.box(w*.18,h+4,-D*.15,.5,.9,.5,0xff3a2a);if(n&&h<20)nameP(n,6.1,D/2+.4)});
  if(n){if(h>=20)big(a,b,fa,fb,0,d/2+.1,h-4.5,n,nc||'#ffffff',min(w*.8,16));lmk(n,a+fa*(d/2+4),b+fb*(d/2+4))}};
 // ── 방송국 ── 디지털미디어 거리 서쪽 줄: CJ, YTN, SBS
 site(70,42,26,24,-1,0,()=>{slab(0,0,30,44,18,0x4f5a66);for(let f=1;f<10;f++)B.flat.box(0,f*4.3,0,30.5,.7,18.5,0x3a424a);scr(-5,13,9.3,16,20,3);for(const[a,c]of[[0,0xe8432f],[1,0xf2b230],[2,0x2f8fe0]])B.neon.box(7.5+a*2.4,13,9.3,1.4,20,.2,c);lobby(0,9.1,22);dish(-9,45,0)});big(70,42,-1,0,-4,9.4,39,'CZ ENM','#ffffff',14);lmk('CZ ENM',56,42);
 offc(70,20,26,13,17,0,-1,1,0xd9dcdc,'CZ 탤런트 스튜디오');
 site(71,74,24,20,-1,0,()=>{slab(0,-1,22,66,17,0x7f9cb0);for(const s of[-1,1])B.conc.box(s*11.6,0,-1,1.8,70,17.6,0xb9b9b4,0,12);B.flat.box(0,66,-1,25,2.4,18,0xb9b9b4);for(let f=2;f<16;f++)B.flat.box(0,f*4.2,7.7,21,.3,.5,0xc9cccc);scr(0,12,8,18,11,1);B.neon.box(0,10.4,8.1,18,1.1,.1,0xd8262a);lobby(0,7.6,12);mast(0,68.4,-3,19);dish(-7,68,1);dish(7,68,1)});big(71,74,-1,0,0,8.2,57,'YTM 24시간 뉴스','#ff5a5a',18);lmk('YTM 뉴스퀘어',57,74);
 site(70,106,24,24,-1,0,()=>{const h=60;B.glassB.box(0,0,0,19,46,19,0x86b8d8,0,12);B.glassB.box(-2.5,46,-1,13.4,8,16,0x86b8d8,0,12);side([[-9.5,46],[9.5,46],[4,61],[-9.5,53]],15,0x7aa6c0,0,0,-2);B.glass.box(3,0,10,11,34,2.4,0xa8d4e8,0,12);side([[-2.5,34],[8.5,34],[8.5,46]],2.4,0x9cc4d8,0,0,10);for(const s of[-1,1]){beam(s*10,0,s*8.8,h-2,.35,.4,0xe0e4e4,10.2);beam(-s*10,6,s*9.4,40,.3,.3,0xd0d6d8,10.55)}for(let f=1;f<13;f++)dt(0,f*4.4,10.6-max(0,f-5)*.55,19.4-f*.1,.14,.2,0xdfe8ec);addCol(0,0,20,20,h);lobby(0,11.6,13);dish(-4,h-9,-4)});big(70,106,-1,0,0,9.4,44,'SBZ','#ffffff',12);lmk('SBZ 프리즘타워',56,106);
 offc(71,134,26,16,16,-1,0,2,0xe2ded4,'DMC 공개 스튜디오');
 // 동쪽 줄: 문화공원과 홍보관, 동아디지털미디어센터
 offc(27,20,18,11,10,1,0,1,0xe9e4da,'DMC 홍보관');
 F(26,42,0,1,()=>{B.walk.flat(0,.17,0,30,26,0x6f9a4e,[[0,0],[7,0],[7,6],[0,6]]);B.flat.flat(0,.19,0,3,26,0xd8cdb8);B.flat.flat(0,.19,0,30,3,0xd8cdb8);const g=new T.CylinderGeometry(4,4.2,.6,28);B.flat.geo(g,0,.3,0,0xbdb5a6);B.flat.geo(new T.CylinderGeometry(3.5,3.5,.1,28),0,.62,0,0x6fb6cf);addCol(0,0,6,6,.6)});for(let i=0;i<16;i++){const q=i%8,s=i<8?-1:1;tree(...P(13.5+q*3.6,42+s*(6+(q*7%5)*1.2)),1,[0,1,2][i%3])}lmk('DMC 문화공원',26,42);
 offc(26,67,24,22,67,1,0,3,0xe6e2d8,'동와 디지털미디어센터','#ff8a5a');offc(28,100,22,24,50,1,0,0,0xd6dadc,'디엠씨 타워','#9fd0ff');
 offc(-16,98,30,26,39,-.9,-.45,5,0xd8d4ca,'파크앰','#8ff0b0');offc(-2,72,18,20,34,-.9,-.45,4,0xc9b8a2);offc(8,42,8,14,18,-.9,-.45,1,0xd2cabd);
 offc(31,135,24,18,56,0,1,2,0xdedad0,'중소기업 타워','#ffffff');offc(3,137,22,18,64,0,1,1,0xcfd6da,'한생 상암사옥','#ffd66e');offc(-26,139,24,18,46,0,1,4,0xd8c9b4);offc(-50,143,16,16,34,0,1,0,0xb9c4c8);offc(0,118,20,11,22,0,-1,3,0xd8d2c6);
 // ── 누리꿈스퀘어: 두 탑 사이를 낮은 동이 잇는다 ──
 site(118,42,24,20,0,-1,()=>{slab(0,0,20,54,17,0x94b0bc);for(const s of[-1,1])B.flat.box(s*10.3,0,0,.9,56,17.8,0xd6dadb);B.flat.box(0,54,0,21.6,2,17.8,0xd6dadb);for(let f=1;f<13;f++)dt(0,f*4.2,8.7,20,.3,.4,0xc9ced0);lobby(0,8.6,13)});big(118,42,0,-1,0,8.9,48,'누리꿈 연구개발타워','#8ff0d8',17);
 site(166,38,22,20,0,-1,()=>{slab(0,0,19,78,16,0x7f9fb4);for(const s of[-1,1])B.flat.box(s*9.8,0,0,.9,81,17,0xe0e4e4);B.flat.box(0,78,0,20.6,3,17,0xe0e4e4);for(let f=1;f<19;f++)dt(0,f*4.1,8.2,19,.25,.35,0xc9ced0);for(let i=-2;i<3;i++)B.flat.box(i*3.6,5,8.3,.3,73,.4,0xd6dadb);lobby(0,8.1,12)});big(166,38,0,-1,0,8.6,72,'누리꿈 비즈니스타워','#8ff0d8',17);
 site(142,40,24,16,0,-1,()=>{slab(0,0,24,18,15,0xa8c4cc);for(let f=1;f<5;f++)B.flat.box(0,f*3.8,0,24.6,.5,15.6,0xe0e4e4);scr(0,7,8,12,7,2);lobby(0,7.6,16);B.glassB.box(0,18,0,24,4,5,0xb8d0d8,0,8)});offc(126,60,26,11,18,0,1,1,0xdfe3e3,'디지털 파빌리온');offc(120,20,26,12,14,0,-1,2,0xd9d2c4,'누리꿈 스퀘어');offc(158,18,26,13,16,0,-1,1,0xdedad0);offc(185,24,12,18,26,0,-1,4,0xcdbfae);lmk('누리꿈스퀘어',142,28);
 // ── MBC: 방송센터, 경영센터, 미디어센터, 공개홀이 문화광장을 둘러싼다 ──
 site(183,98,46,20,0,-1,()=>{const F=0xd9dcdc;slab(-14,0,17,56,17,0x8fb2c4);slab(14,1,17,40,15,0xa6c2cc);slab(0,-2,12,15,14,0x9fb8c2);for(const[x,z,w,h,d]of[[-14,0,17,56,17],[14,1,17,40,15]]){for(const s of[-1,1])B.flat.box(x+s*(w/2+.5),0,z,1.1,h+1.6,d+1.6,F);B.flat.box(x,h+.6,z,w+2.1,1.4,d+1.6,F);for(let f=1;f<h/4;f++)dt(x,f*4,z+d/2+.1,w,.2,.3,F)}for(let i=0;i<3;i++)B.flat.box(-14+i*0,16+i*14,9.2,18.2,1.3,1.6,F);B.flat.box(0,15,0,46,1.4,19,F);B.flat.box(0,27,1,12,5,9,0x7f9aa6);B.glassB.box(0,27.6,1,12.2,3.8,9.2,0x9fc4d2,0,8);scr(14,20,9,13,8,0);lobby(0,5.4,11);lobby(-14,8.6,12);lobby(14,8.6,12);dish(-17,57,-3,2.2);dish(-11,57,-4);mast(-14,57,-5,14)});big(183,98,0,-1,-14,9.2,49,'MBG 문하방송','#6fc2ff',15);big(183,98,0,-1,14,9.4,34,'MBG','#ffffff',11);lmk('MBG 문하방송',176,82);
 offc(171,121,22,13,58,0,1,2,0xe2e4e2,'MBG 경영센터','#6fc2ff');offc(119,130,24,18,58,-1,0,2,0xe2e4e2,'MBG 미디어센터','#6fc2ff');
 site(146,117,20,22,0,-1,()=>{cyl(9.4,10,15,0,0,0,0xcfc8ba,'conc',36);cyl(9.8,9.8,1.2,0,15,0,0xe9e5dc);for(let i=0;i<24;i++){const a=i/24*6.2832;B.flat.box(cos(a)*9.9,0,sin(a)*9.9,.35,15,.35,0xb0a898,-a)}B.neon.geo(new T.TorusGeometry(10,.1,4,44).rotateX(PI/2),0,14.2,0,0x6fc2ff);B.lit.wall(0,.2,10.1,8,4,0,0xffffff,lUV(1));B.flat.box(0,4.4,11,9,.35,3,0x3a4046);addCol(0,0,17,17,15);nameP('MBG 공개홀',6.2,10.4)});
 offc(120,86,26,17,13,1,0,1,0xe9e6de,'MBG 몰');offc(121,109,24,12,34,1,0,4,0xd2c6b4);
 // ── 서쪽: 54길 둘레 ──
 offc(191,70,16,15,16,-.5,-.85,4,0xc9a88a,'한국영화박물관');offc(211,71,19,17,55,0,-1,0,0xe3e6e6,'서울경제진흥원','#ffffff');offc(225,25,22,20,79,0,-1,3,0xdfe2e2,'케이짓센터','#8fd0ff');offc(219,49,26,15,34,1,0,1,0xd9d2c6);offc(232,73,16,18,58,1,0,2,0xdad6cc,'디지털 매직스페이스','#ff9ad0');offc(224,92,26,9,54,0,-1,4,0xe4ddd0,'상암 푸르지우시티','#8affc0');
 offc(264,26,26,22,50,0,-1,5,0xd6d9da,'엘쥐 유플라스','#ff5aa8');offc(262,51,24,16,44,-1,0,1,0xd8cfc0,'전자회관','#ffffff');offc(285,48,15,14,43,0,-1,0,0xcdd6da,'트루택','#9fd0ff');offc(290,24,20,18,53,0,-1,2,0xdcd4c6,'드림타워','#ffd66e');offc(312,22,16,15,53,0,-1,3,0xcbb9a4,'사보위시티','#ffffff');offc(331,18,16,9,26,0,-1,1,0xd6d2c8);offc(305,42,12,9,18,0,1,4,0xcdbba4);offc(257,68,16,8,20,0,1,2,0xd2cbbe);
 // ── 큰길 남쪽: 이안 상암, 중앙일보, JTBC, KBS미디어센터, 에스플렉스 ──
 offc(34,-22,34,14,10,0,1,1,0xe6dfd2,'이얀 센트럴몰');for(const[a,b]of[[24,-41],[42,-41],[77,-24]])(()=>{const[x,z]=P(a,b),r=ryF(0,1);claim(x,z,15,13,r);later(x,z,r,Y,()=>aptHi(15,12,93))})();lmk('이얀 상암',34,-12);
 site(32,-66,28,18,-1,0,()=>{slab(2,0,18,76,15,0x8aa2ae);slab(-11,1,8,18,14,0xa8b8bc);for(const s of[-1,1])B.flat.box(2+s*9.3,0,0,.9,78,15.8,0xd2d6d6);B.flat.box(2,76,0,19.6,2,15.8,0xd2d6d6);for(let f=1;f<18;f++)dt(2,f*4.2,7.7,18,.3,.4,0xc9ccca);scr(2,9,7.9,14,9,0);lobby(2,7.6,13);dish(-2,78,-2,2);mast(7,78,-3,13);dish(-11,18,0)});big(32,-66,-1,0,2,7.9,70,'KBZ 미디어센터','#9fd0ff',16);lmk('KBZ 미디어센터',46,-66);
 site(80,-58,20,20,-1,0,()=>{slab(0,0,19,66,18,0x6f8490);for(let i=0;i<=8;i++)for(const s of[-1,1])B.flat.box(-9.5+i*2.375,5,s*9.3,.5,61,.7,0xe2e0da);B.flat.box(0,66,0,20.4,2,19.4,0xe2e0da);lobby(0,9.2,13)});big(80,-58,-1,0,0,9.7,60,'중안일보','#ffffff',13);lmk('중안일보',66,-58);
 site(80,-85,27,20,-1,0,()=>{slab(0,0,26,48,18,0x5f7480);for(let i=0;i<=10;i++)B.flat.box(-13+i*2.6,5,9.3,.45,43,.8,0xd9d9d4);for(let f=0;f<=10;f++)B.flat.box(0,5+f*4.3,9.3,26.4,.4,.7,0xd9d9d4);scr(-4,22,10,14,8.4,2);lobby(0,9.2,20);dish(6,49,0,2);dish(0,49,-3)});big(80,-85,-1,0,0,10.1,41,'JTBS','#ff9a3a',11);lmk('JTBS',66,-85);
 offc(32,-91,20,20,65,1,0,0,0xd9d4c8,'산학협력연구센터','#ffffff');offc(80,-119,26,24,80,-1,0,3,0xd8dcdc,'디지털큐브','#7fe0ff');
 site(32,-121,30,28,1,0,()=>{slab(-6,-2,17,80,20,0x7c98ac);for(let f=1;f<19;f++)B.flat.box(-6,f*4.1,-2,17.8,.55,20.8,f%3?0xc9ced0:0xe8eaea);side([[-14.5,80],[2.5,80],[2.5,88]],20,0x6a8698,0,0,-2);slab(9,-2,12,42,18,0x9fb4bc);scr(9,16,7.3,10,16,3);cyl(5.4,6,9,4,0,9,0xb0a898,'conc',28);B.neon.geo(new T.TorusGeometry(5.6,.1,4,40).rotateX(PI/2),4,8.5,9,0xff9ad0);addCol(4,9,9,9,9);lobby(-7,8.2,10);mast(9,42,-5,12);dish(6,42,-2)});big(32,-121,1,0,-6,8.3,74,'에스플랙스 센터','#ffd66e',14);big(32,-121,1,0,9,7.5,36,'TBZ','#ffffff',8);lmk('에스플랙스 센터',49,-121);
 // ── 상암동 먹자골목: 낮은 가게가 빽빽한 뒷동네 ──
 {let i=0;const row=(a0,a1,b,fb,d=10)=>{for(let a=a0;a<a1-5;){const w=min(a1-a,8+(i*5%4)*1.1),h=3*(2+(i*7%4));i++;const[x,z]=P(a+w/2,b),r=ryF(0,fb);claim(x,z,w-.2,d,r);const k=i%3==0;later(x,z,r,Y+.1,()=>k?shop(w-.4,d,h,{k:1}):shop(w-.4,d,h,{}));a+=w}};
  for(const[p,q]of[[104,145],[155,196],[206,247]]){row(p,q,-17,1);row(p,q,-39,-1);row(p,q,-28,1,8);row(p,q,-60,1);row(p,q,-71.5,-1);row(p,q,-83,-1);row(p,q,-104,1);row(p,q,-115,-1);row(p,q,-127,-1)}
  for(let b=-56;b>-90;b-=17)CROWD.push({x:P(150,b)[0],z:P(150,b)[1],s:Bx,c:Bz,a:2,b:7,n:5});lmk('상암동 먹자골목',150,-50)}
 // ── 문화광장의 조형물: 네모틀을 사이에 두고 손끝을 맞댄 두 거인 ──
 F(144,88,0,1,()=>{const R=0xd8262a;for(const s of[-1,1])B.paint.box(s*4.2,.1,0,.9,9.3,.9,R);B.paint.box(0,8.5,0,9.3,.9,.9,R);B.paint.box(0,.1,0,9.3,.7,.9,R);for(const s of[-1,1])addCol(s*4.2,0,.9,.9,9);const S=0x7f9ab0,ball=(x,y,z,a,b,c)=>B.paint.geo(SPB2,x,y,z,S,a,b,c),bar=(p,q,r)=>{const d=new T.Vector3(q[0]-p[0],q[1]-p[1],q[2]-p[2]),l=d.length(),g=new T.CylinderGeometry(r,r*.86,l,12);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())));B.paint.geo(g,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,S);ball(...q,r,r,r)};
  for(const s of[-1,1]){const x=s*7.6;bar([x,4.4,0],[x-s*.5,2.3,1],.52);bar([x-s*.5,2.3,1],[x-s*.2,.3,1],.42);bar([x,4.4,0],[x+s*1.5,2.4,-.8],.52);bar([x+s*1.5,2.4,-.8],[x+s*3,.4,-.8],.42);bar([x,4.3,0],[x-s*.7,7,0],.85);ball(x-s*1.1,8.35,0,.62,.8,.62);bar([x-s*.8,6.8,.6],[x-s*3.4,6.1,.5],.36);bar([x-s*3.4,6.1,.5],[x-s*7.3,5.2,0],.27);bar([x-s*.4,6.8,-.7],[x+s*1.6,5.2,-1],.36);bar([x+s*1.6,5.2,-1],[x+s*1.2,3.6,-.4],.28);addCol(x,0,2.4,2.4,8)}B.glow.flat(0,.26,0,30,16,0xfff0cf)});
 // 광장과 거리: 나무, 긴 의자, 등, 조각, 중계차, 사람들
 for(let b=14;b<146;b+=9)for(const s of[-1,1]){if(abs(b-60)<6||abs(b-84)<4&&s<0)continue;tree(...P(50+s*4.9,b),1,(b/9|0)%2*2)}
 for(let b=18;b<140;b+=18)F(50,b,1,0,()=>{B.flat.box(0,.12,0,3.4,.5,.9,0x8a6a4a);addCol(0,0,3.4,.9,.6)});
 for(let b=22;b<146;b+=18)for(const s of[-1,1])F(50+s*5.9,b,-s,0,()=>{B.flat.box(0,.1,0,.16,5.4,.16,0x3a3f44);B.neon.box(0,5.3,.5,.3,.12,1.3,0xfff0cf);B.neon.box(0,1,.09,.1,3.4,.03,0x7fd8ff);B.glow.flat(0,.22,1,9,9,0xfff0cf);addCol(0,0,.2,.2,5)});
 // 빛기둥 조각: 거리 어귀 두 곳
 for(const b of[11,100])F(50,b,0,b>50?1:-1,()=>{for(let i=0;i<5;i++){B.flat.box(-2.4+i*1.2,.1,0,.5,3+((i*3)%5)*.7,.5,0x2b3036);B.neon.box(-2.4+i*1.2,.4,.27,.36,2.5+((i*3)%5)*.7,.04,[0xff5a8a,0x7fd8ff,0xffd66e,0x8ff0b0,0xb58aff][i])}addCol(0,0,5.6,.7,3)});
 for(const[a,b]of[[103.6,16],[103.6,40],[103.6,64],[90.4,28],[90.4,60],[90.4,92],[103.6,124],[90.4,-20],[90.4,-46],[90.4,-72],[103.6,-30],[103.6,-72],[90.4,-102],[250,16],[250,40],[240.2,38],[240.2,60],[136,-10],[170,-10],[136,82],[158,98],[136,100],[170,80],[200,50],[186,44],[150,66],[176,68]]){const[x,z]=P(a,b);if(occ[gi(x,z)]==3&&!mapB.some(m=>{const u=x-m[0],v=z-m[1],S=sin(m[4]||0),K=cos(m[4]||0);return abs(u*K-v*S)<m[2]/2+1&&abs(u*S+v*K)<m[3]/2+1}))tree(x,z,1.1,abs(a+b|0)%3)}
 for(const[a,b,fa,fb,c]of[[139,80,1,.2,0x2f6fb0],[88,78,0,1,0xc9302a],[88,110,0,1,0x35404a],[57,-52,0,1,0xe07a2a]])F(a,b,fa,fb,()=>{B.paint.box(0,.5,0,2.4,2.7,7,0xd9dcdc);B.paint.box(0,1.1,0,2.46,.7,6.6,c);B.flat.box(0,1.7,3.5,2,1,.08,0x1a2026);for(const s of[-1,1])for(const q of[-1,1])B.flat.box(s*1.05,.05,q*2.3,.35,.9,.9,0x15171a);dish(0,3.2,-1.6,1.3);addCol(0,0,2.5,7,4)});
 // 안길 어귀를 막는 가로수는 뽑는다
 for(const[a,b,R]of[[97,8,6],[97,-9,6],[245,8,5],[150,-9,5],[201,-9,5],[50,8,5],[54,-9,4],[207,8,5],[8,80,5],[97,147,6],[245,92,5]]){const[x,z]=P(a,b),c=Math.sign(b)||1;for(const D of TR)for(let i=D.length;i--;){const t=D[i],u=t[0]-x,v=t[1]-z,A=u*Ax+v*Az,B2=u*Bx+v*Bz;if(abs(A)<R&&abs(B2)<8||a==8&&hypot(u,v)<7){D.splice(i,1);const q=cells.get(floor(t[0]/24)+floor(t[1]/24)*1000);if(q)for(let j=q.length;j--;)if(abs(q[j].x-t[0])<.05&&abs(q[j].z-t[1])<.05&&q[j].a<.4)q.splice(j,1)}}}
 // 들머리 돌판
 for(const[a,b]of[[43,10],[61,-11]])F(a,b,0,b>0?-1:1,()=>{B.flat.box(0,0,0,9.2,.6,1.6,0x8d867b);B.flat.box(0,.6,0,8.6,2.1,.9,0x2c3136);addCol(0,0,9.2,1.6,2.6);nameP('디지털미디어시티',1.65,.48,'#2c3136')});
 for(const[a,b,A,Bb,n]of[[50,34,3,20,9],[50,76,3,18,9],[50,118,3,20,7],[146,88,10,7,9],[97+7,60,1.5,24,5],[54,-70,2.4,26,7],[26,42,8,5,5]]){const[x,z]=P(a,b);CROWD.push({x,z,s:-Az,c:-Bz*-1,a:A,b:Bb,n:touch?Math.ceil(n/2):n})}
 lmk('상암 디지털미디어시티',50,60)}
