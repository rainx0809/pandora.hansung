/* ═════ 한국외국어대학교 서울캠퍼스 ═════  (07-buildings.js의 블록이 이어진다)
   건물 윤곽, 층수, 길, 운동장, 잔디밭은 OpenStreetMap의 실제 좌표를 0.44배로 옮겼다. 이문로에서 정문으로 들어오면
   왼쪽이 사이버관, 오른쪽이 대운동장이고 길 끝에 본관과 역사기념관이 있다 */
{const{Sc,CP,L,gx,gz,ux,uz,W,inP}=HU,H=(x,z)=>hgt(x,z),FH=2.6;
 const A4=P=>[min(...P.map(p=>p[0])),max(...P.map(p=>p[0])),min(...P.map(p=>p[1])),max(...P.map(p=>p[1]))];
 const mkP=(P,v)=>{const[a,b,c,d]=A4(P);for(let x=gx(a);x<=gx(b);x++)for(let z=gz(c);z<=gz(d);z++)if(inP(P,ux(x),uz(z))){const k=gi(x,z);if(!GK[k]&&(v==1||occ[k]!=1))occ[k]=v}};
 mkP(CP,4);
 const mkA=P=>{const[a,b,c,d]=A4(P);for(let x=gx(a);x<=gx(b);x++)for(let z=gz(c);z<=gz(d);z++)if(inP(P,ux(x),uz(z))){const k=gi(x,z);if(!GK[k]&&!occ[k])occ[k]=4}};
 const strip=(P,w,c,m='flat',lift=.1)=>{const q=[];for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[e,f]=P[i+1],n=max(1,Math.round(hypot(e-a,f-b)*Sc/2));for(let k=0;k<n+(i==P.length-2?1:0);k++)q.push([lerp(a,e,k/n),lerp(b,f,k/n)])}
   const T1=q.map((p,i)=>{const a=q[max(0,i-1)],b=q[min(q.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]}),pt=(i,o)=>{const x=gx(q[i][0]-T1[i][1]*o),z=gz(q[i][1]+T1[i][0]*o);return[x,terr(x,z)+lift,z]},N=w>3?2:1;
   for(let i0=0;i0<q.length-1;i0+=14)later(...W(...q[i0]),0,0,()=>{XF=null;chunk(...W(...q[i0]));for(let i=i0;i<min(q.length-1,i0+14);i++){if(GK[gi(...W(...q[i]))]&&GK[gi(...W(...q[i+1]))])continue;for(let k=0;k<N;k++){const a=-w+2*w*k/N,b=-w+2*w*(k+1)/N;B[m].poly([pt(i,a),pt(i,b),pt(i+1,b),pt(i+1,a)],[0,1,0],col(c),[[a/6,i*.5],[b/6,i*.5],[b/6,i*.5+.5],[a/6,i*.5+.5]])}}});
   for(const[a,b]of q)for(let o=-w;o<=w;o+=2){const k=gi(gx(a+o*.8),gz(b+o*.8));if(!GK[k]&&occ[k]!=1)occ[k]=3}},
  yard=(P,c,m='walk',lift=.07,s=4)=>{const[a0,a1,b0,b1]=A4(P),cx=gx((a0+a1)/2),cz=gz((b0+b1)/2);later(cx,cz,0,0,()=>{XF=null;chunk(cx,cz);for(let a=a0;a<a1;a+=s)for(let b=b0;b<b1;b+=s)if(inP(P,a+s/2,b+s/2)&&!GK[gi(gx(a+s/2),gz(b+s/2))]){const p=(u,v)=>[gx(u),terr(gx(u),gz(v))+lift,gz(v)];B[m].poly([p(a,b),p(a,b+s),p(a+s,b+s),p(a+s,b)],[0,1,0],col(typeof c=='function'?c(a,b):c),[[a/7,b/7],[a/7,(b+s)/7],[(a+s)/7,(b+s)/7],[(a+s)/7,b/7]])}});mkP(P,m=='flat'?4:3)};
 const edges=(P,fn)=>{let A=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]});P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l<.2)return;const nx=(q[1]-p[1])/l*Math.sign(A),nz=-(q[0]-p[0])/l*Math.sign(A);fn((p[0]+q[0])/2,(p[1]+q[1])/2,atan2(nx,nz),l*Sc,i)})};
 const roof=(P,y,c)=>{const V2=P.map(p=>new T.Vector2(gx(p[0]),gz(p[1])));for(const t of T.ShapeUtils.triangulateShape(V2,[]))B.flat.poly(t.map(i=>[V2[i].x,y,V2[i].y]),[0,1,0],col(c))};
 const lawn=(a,b)=>[0x46552a,0x4c5a2b,0x3f4d26][floor(hs2(floor(a/8),floor(b/8))*3)];
 const sign=(x,y,z,ry,t,s=1)=>later(x,z,0,0,()=>label((t.length>6?4.2:t.length>3?3:2)*s,.62*s,x+sin(ry)*.1,y,z+cos(ry)*.1,ry,(g,a,b)=>{g.fillStyle='#0e2c4c';g.fillRect(0,0,a,b);g.fillStyle='#fff';g.font=`800 ${b*.62}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,a/2,b*.54,a*.94)},1));
 const shr=(x,y,z,l,w,n)=>{if(touch)n=Math.ceil(n/3);for(let i=0;i<n;i++){const a=(hs2(x+i,z)-.5)*l,b=(hs2(z+i*3,x)-.5)*w,q=.22+hs2(i,x+z)*.22;B.flat.geo(SPH,x+a,y+q*.3,z+b,[0x36481c,0x2f4620,0x3f5522][i%3],q*1.2,q*.8,q)}};
 const ac=(x,y,z,n)=>{for(let i=0;i<n;i++){box(x+i*1.3,y,z,1,.95,.7,0x9ba6ad);box(x+i*1.3,y+.2,z+.36,.6,.55,.03,0x6a767e)}};
 /* 건물 하나. c 벽, t 벽 재료, g 유리, st 창 모양(b 띠창, p 세로 기둥, w 낱창, c 유리벽, v 세로 살), e 현관 [[a,b,이름]], r 지붕 위 기계실 */
 const bld=(P,F,{c=0xa59f92,t='flat',g=0x7d95a3,st='b',e=[],c2=0x8d8a82,rc=0x8a8e8c,fh=FH,r=1,base=0x6d6c68}={})=>{const ys=[];for(const p of P)ys.push(terr(...W(...p)));const y=max(...ys)+.15,lo=min(...ys)-1.5,h=F*fh;mkP(P,1);const[a0,a1,b0,b1]=A4(P),cx=(a0+a1)/2,cz=(b0+b1)/2,[x,z]=W(cx,cz);
  const En=[],L0=[];edges(P,(a,b,ry,l,i)=>L0.push([a,b,ry,l,i]));for(const q of e){let m=1e9,B0=null;for(const w of L0){const k=w[3]/Sc/2,dx=cos(w[2]),dz=-sin(w[2]),u=clamp((q[0]-w[0])*dx+(q[1]-w[1])*dz,-max(0,k-5),max(0,k-5)),d=hypot(w[0]+dx*u-q[0],w[1]+dz*u-q[1])-(k>6?3:0);if(d<m){m=d;B0=[w[0]+dx*u,w[1]+dz*u,w[2],w[4],u*Sc,q[2]]}}En.push(B0)}
  // 지도에는 외벽을 따라 작은 네모들로
  edges(P,(a,b,ry,l)=>{const d=3.2;mapB.push([gx(a)-sin(ry)*d/2,gz(b)-cos(ry)*d/2,l,d,ry]);setP(gx(a),y,gz(b),ry);const k=l>4?l:l;addCol(0,-.8,k,1.7,h+.6);XF=null});
  later(x,z,0,y,()=>{XF=null;chunk(x,z);roof(P,y+h+.25,rc);edges(P,(a,b,ry,l,i)=>{setP(gx(a),y,gz(b),ry);if(t=='brick')B.brick.noF=1;box(0,lo-y,-.2,l+.3,y-lo+.45,.6,base);
    const n=max(1,Math.round(l/(st=='w'?1.9:2.3))),s=l/n;
    if(st=='c'){B.glassB.wall(0,.4,0,l+.02,h-.1,0,g,[[0,0],[l/6,0],[l/6,h/5.2],[0,h/5.2]]);for(let f=1;f<=F;f++)box(0,f*fh+.12,.05,l+.1,.26,.14,c);if(l>1.5)for(let k=0;k<=n;k++)box(-l/2+k*s,.4,.04,.1,h,.14,c2)}
    else{wall1(t,l+.02,.3,h+.3,c);if(l>1.3)for(let f=0;f<F;f++){const Y=.35+f*fh;if(f==0){B.glassB.wall(0,Y+.25,.04,l-.5,1.9,0,0x50616b,[[0,0],[l/6,0],[l/6,.5],[0,.5]]);continue}
       if(st=='w'){for(let k=0;k<n;k++){const q=-l/2+(k+.5)*s;B.glassB.wall(q,Y+.75,.05,s*.62,1.35,0,g);if(!touch)box(q,Y+.66,.08,s*.68,.1,.16,c2)}}
       else{B.glassB.wall(0,Y+.8,.05,l-.4,1.4,0,g,[[0,0],[l/5,0],[l/5,.5],[0,.5]]);if(!touch||st=='b')box(0,Y+.68,.1,l-.2,.12,.2,c2)}}
     if(st=='p'&&l>1.3)for(let k=0;k<=n;k++)box(-l/2+k*s,.3,.12,.42,h,.5,c2);if(st=='v'&&l>1.3)for(let k=0;k<=(touch?n:n*2);k++)box(-l/2+k*l/(touch?n:n*2),2.9,.3,.14,h-2.9,.55,c2);if(st=='b'&&l>4&&!touch)for(let k=1;k<n;k+=2)box(-l/2+k*s,.3,.06,.24,h,.16,c)}
    box(0,h+.1,.05,l+.4,.85,.6,c2);XF=null});
   if(r){const w=min(7,(a1-a0)*Sc*.3),d=min(5,(b1-b0)*Sc*.3);for(const[a,b]of[[cx,cz],[lerp(a0,a1,.25),lerp(b0,b1,.75)],[lerp(a0,a1,.75),lerp(b0,b1,.25)],[lerp(a0,a1,.5),lerp(b0,b1,.85)]])if([[-1,-1],[1,-1],[1,1],[-1,1]].every(q=>inP(P,a+q[0]*w/2/Sc,b+q[1]*d/2/Sc))){setP(gx(a),y+h+.25,gz(b),0);box(0,0,0,w,2.3,d,c);box(0,2.3,0,w+.3,.2,d+.3,c2);ac(-w/2+.6,2.5,0,min(4,floor(w/1.4)));XF=null;break}}
   for(const[a,b,ry]of En){setP(gx(a),y,gz(b),ry);box(0,lo-y,1.5,5.4,y-lo+.28,3.2,0x8a8d88);for(let k=1;k<4;k++)if(.28-k*.28>lo-y)box(0,lo-y,3.1+k*.4,5.4,y-lo+.28-k*.28,.42,0x94968f);box(0,2.9,1.5,5.8,.35,3.3,c2);for(const q of[-1,1])box(q*2.5,.25,2.7,.3,2.7,.3,c2);B.neon.wall(0,.35,.3,4.2,2.3,0,0xffeccb);for(const q of[-1.05,0,1.05])box(q,.35,.34,.08,2.3,.06,0x3a4146);B.glow.flat(0,.4,3.4,8,4,0xfff0cf);XF=null}});
  for(const[a,b,ry,,,nm]of En)if(nm){const X=gx(a)+sin(ry)*3.2,Z=gz(b)+cos(ry)*3.2;sign(X,y+3.08,Z,ry,nm);for(let u=-3;u<=3;u+=2)for(let v=1;v<7;v+=2){const k=gi(gx(a)+cos(ry)*u+sin(ry)*v,gz(b)-sin(ry)*u+cos(ry)*v);if(occ[k]!=1&&!GK[k])occ[k]=3}}
  return{y,h,x,z,En}};
 const wall1=(m,w,y0,y1,c)=>B[m].wall(0,y0,0,w,y1-y0,0,c);
 // ── 길: 정문에서 본관 앞까지의 찻길, 안쪽 길, 걷는 길 ──
 const as=0x55585a,pv=0x8d8a80;
 yard([[98,84],[126,84],[126,62],[116,60],[88,48],[44,26],[30,18],[20,24],[30,42],[62,60]],0x93908a);
 yard([[-28,30],[-17,27],[2,16],[18,26],[14,46],[-8,48],[-30,46]],pv);yard([[-64,-30],[-35,-30],[-31,-6],[-31,30],[-62,30],[-62,-5]],pv);yard([[-128,-32],[-112,-33],[-96,-36],[-90,-36],[-88,6],[-94,4],[-106,6],[-128,7]],0x9a8f7c);yard([[-60,46],[-10,46],[-4,104],[-45,112],[-100,110],[-100,45],[-62,45]],pv);
 strip([[130,83],[112,74],[34,34],[26,30],[1,16],[-13,7]],7,as);strip([[-13,7],[-16,-35],[-18,-76],[-19,-101],[-21,-115]],5.4,as);strip([[-21,-115],[-46,-116],[-77,-114],[-75,-68],[-48,-74],[-18,-76]],4.6,as);strip([[26,30],[-12,31],[-11,49],[-8,106],[-45,108]],5,as,'flat',.12);strip([[-8,106],[23,104]],4,as);strip([[66,-57],[-3,-96],[-19,-87]],4.4,as);strip([[18,-100],[1,-110],[-19,-101]],4,as);
 strip([[112,74],[34,34]],.35,0xbc9530,'flat',.15);
 for(const P of[[[45,-68],[39,-56],[10,0],[4,12]],[[39,-56],[-10,-32]],[[1,-42],[10,0]],[[23,22],[37,29],[80,50],[114,68]],[[-37,50],[-11,49]],[[-41,108],[-50,118],[-40,130],[-35,163],[-10,163],[14,165],[31,171]],[[24,114],[50,126],[51,131],[31,171]],[[56,197],[113,91]],[[45,77],[57,91]],[[155,10],[126,66]],[[-76,-61],[-136,-57]]])strip(P,2.2,0x9c968a,'walk',.09);
 // 미네르바 동산(세모난 잔디 언덕), 잔디광장, 인문관 앞 잔디
 const hillP=[[-11,-75],[-6,-2],[0,6],[6,4],[34,-48],[35,-51]];yard(hillP,lawn,'flat',.1,3);yard([[-71,-112],[-69,-79],[-25,-83],[-25,-113]],lawn,'flat',.08);yard([[-30,-3],[-29,26],[-20,26],[-22,1]],lawn,'flat',.09,3);
 yard([[-56,57],[-54,102],[-16,100],[-14,52],[-50,52]],lawn,'flat',.11,3);for(const P of[[[-58,55],[-32,82],[-15,100]],[[-43,102],[-32,82],[-14,58]]])strip(P,1.5,0xa9a294,'walk',.15);
 // ── 건물 ──
 const main=bld([[-129,8],[-108,6],[-107,9],[-100,9],[-100,6],[-96,3],[-93,6],[-93,8],[-86,8],[-88,-37],[-96,-37],[-98,-34],[-102,-37],[-111,-36],[-111,-34],[-130,-33],[-131,-40],[-135,-40],[-135,-50],[-132,-52],[-113,-53],[-113,-56],[-98,-57],[-98,-54],[-73,-55],[-73,-50],[-69,-50],[-64,11],[-66,20],[-128,24]],12,{c:0x8c867a,c2:0xb0aa9d,st:'p',g:0x5f7a8c,rc:0x8e9290,e:[[-64,-18,'본관'],[-88,-14,0]]});
 bld([[-156,-68],[-154,-65],[-150,-62],[-128,-63],[-113,-65],[-121,-145],[-135,-140],[-147,-134],[-157,-118],[-159,-102]],6,{c:0x908b81,c2:0x918b7e,st:'b',e:[[-116,-95,'인문과학관']]});
 bld([[-101,-121],[-75,-122],[-46,-124],[-48,-147],[-103,-143]],6,{c:0x878073,c2:0xaaa496,st:'w',e:[[-75,-121,'교수학습개발원']]});
 bld([[-44,-120],[-16,-121],[4,-122],[3,-132],[-9,-131],[-9,-135],[-45,-134]],5,{c:0x7a4a38,t:'brick',c2:0xa39a8b,st:'w',e:[[-30,-120,'외국어연수평가원']]});
 bld([[69,-70],[39,-88],[36,-87],[31,-89],[27,-91],[25,-94],[23,-97],[23,-106],[24,-109],[27,-112],[30,-114],[37,-115],[43,-114],[46,-112],[82,-92]],6,{c:0x8c877d,c2:0xaeb3b5,st:'c',g:0x86a5b2,e:[[52,-80,'국제관']]});
 const old=bld([[-57,-62],[-57,-34],[-36,-34],[-37,-62]],3,{c:0x8d8676,c2:0xb3ab9a,st:'p',rc:0x7d7568,base:0x8b8474,e:[[-36,-48,'역사기념관']],fh:2.9});
 bld([[-126,44],[-125,66],[-102,65],[-103,43]],8,{c:0x7d4d3a,t:'brick',c2:0xa79d8c,st:'w',e:[[-102,55,'법학관']]});
 bld([[-154,102],[-145,101],[-144,135],[-131,134],[-132,103],[-102,102],[-103,82],[-134,83],[-136,33],[-141,34],[-141,29],[-156,30]],9,{c:0x868176,c2:0x7f8b92,st:'w',e:[[-102,92,'학생회관 · 국제학사']],fh:2.5});
 bld([[-120,134],[-122,113],[-62,109],[-61,130]],5,{c:0x79493a,t:'brick',c2:0xa79d8c,st:'b',e:[[-90,111,'사회과학관']]});
 const lib=bld([[-35,119],[26,115],[28,157],[-32,161]],6,{c:0x939798,c2:0xb5bbbd,st:'v',g:0x5d7c8a,rc:0x6b7f55,e:[[-5,116,'스마트도서관']]});
 bld([[32,174],[60,188],[86,137],[58,123]],6,{c:0x80523f,t:'brick',c2:0xa79d8c,st:'w',e:[[46,148,'교수회관']]});
 const cy=bld([[68,70],[60,85],[80,96],[65,125],[84,135],[108,90]],8,{c:0x889094,c2:0xaab3b8,st:'c',g:0x7d9fb2,e:[[86,79,'사이버관']]});
 bld([[4,188],[5,200],[14,200],[25,206],[31,194],[18,187]],4,{c:0x867f71,c2:0x86806f,st:'w',e:[[12,182,'교수연구동']]});
 const gl=bld([[194,43],[182,67],[179,72],[190,77],[207,52],[206,49]],16,{c:0x828b90,c2:0xa7b0b5,st:'c',g:0x80a2b5,e:[[185,75,0]],fh:2.5});
 bld([[151,-1],[158,3],[168,-17],[161,-20]],4,{c:0x8f8779,c2:0xa59d8e,st:'w',e:[[156,-8,'지식출판원']]});
 bld([[125,-12],[141,-3],[148,-16],[143,-19],[146,-25],[138,-30],[141,-36],[125,-46],[129,-53],[114,-62],[112,-59],[93,-70],[82,-52],[111,-36],[108,-30],[129,-18]],6,{c:0x8b8476,c2:0xaea797,st:'p',e:[[104,-41,'대학원']]});
 // 본관: 꼭대기 유리 라운지, 이름, 태극기 게양대
 later(main.x,main.z,0,main.y+main.h,()=>{XF=null;chunk(main.x,main.z);setP(...[gx(-82),main.y+main.h+.3,gz(-16)],0);B.glassB.box(0,0,0,6.5,2.6,24,0x5b7f92,0,12);box(0,2.6,0,7.4,.35,25,0xb0aa9d);XF=null});
 BIG.push([gx(-66)+.9,main.y+main.h-1.5,gz(-20),PI/2-.08,'한국외국어대학교','#f4f6f8',9]);BIG.push([gx(-98),main.y+main.h-1.5,gz(23)+.9,-.07,'HUFS','#f4f6f8',9]);
 {const[a,b]=W(171,49);BIG.push([gx(199)+1,gl.y+gl.h-2,gz(65)+.7,1.0,'HUFS 글로벌홀','#eef4f8',6]);BIG.push([gx(97)+1,cy.y+cy.h-1.4,gz(111)+.7,1.08,'사이버한국외국어대학교','#f4f6f8',7])}
 LMK.push(['한국외국어대학교',...W(8,20)],['한국외대 스마트도서관',...W(-4,106)],['한국외대 대운동장',...W(74,6)]);
 setP(gx(lib.En[0][0]),lib.y,gz(lib.En[0][1]),lib.En[0][2]);door('lib',0,3.6);XF=null;setP(gx(main.En[0][0]),main.y,gz(main.En[0][1]),main.En[0][2]);door('uni',0,3.6);XF=null;
 {const[a,b]=W(-98,92);STAL.push([a+3,b+3,'학생식당 뚝배기불고기 (₩5,000, 체력 60)',5000,60]);const[c,d]=W(52,64);STAL.push([c,d,'사이버관 카페 아메리카노 (₩2,500, 체력 20)',2500,20])}
 // ── 대운동장: 인조잔디와 붉은 트랙, 농구장 ──
 {const A=[51,-35],u=atan2(81,46),[x,z]=W(74,5.5),ang=-atan2(39,76),L2=86*Sc*1.13,W2=52*Sc*1.06;
  // 땅 기울기에 맞춰 그림을 덮는다
  const tx1=tex(cv(1152,704,g=>{const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};g.clearRect(0,0,1152,704);g.fillStyle='#7a3526';rr(2,2,1148,700,92);g.fill();g.strokeStyle='#e9e2d8';g.lineWidth=3;for(const q of[8,27,46,65]){rr(q,q,1152-2*q,704-2*q,92-q*.6);g.stroke()}
   g.save();rr(70,70,1012,564,48);g.clip();for(let i=0;i<14;i++){g.fillStyle=i%2?'#264f20':'#2f5e27';g.fillRect(70+i*72.3,70,72.6,564)}g.restore();g.strokeStyle='#f4f6f0';g.lineWidth=5;const r=(a,b,c,d)=>g.strokeRect(a,b,c,d);r(92,92,968,520);g.beginPath();g.moveTo(576,92);g.lineTo(576,612);g.stroke();g.beginPath();g.arc(576,352,80,0,7);g.stroke();for(const s of[0,1]){r(s?910:92,212,150,280);r(s?1004:92,280,56,144)}g.fillStyle='#ffffffdd';g.font=`900 78px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('HUFS',576,356)}));
  const pg=new T.PlaneGeometry(L2,W2,24,14);pg.rotateX(-PI/2);{const p=pg.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getZ(i);p.setY(i,terr(x+a*cos(ang)+b*sin(ang),z-a*sin(ang)+b*cos(ang))+.16)}pg.computeVertexNormals()}const m=new T.Mesh(pg,M({map:tx1,roughness:.95,alphaTest:.5}));m.position.set(x,0,z);m.rotation.y=ang;m.receiveShadow=true;scene.add(m);chunks.push({g:m,x,z,r:420});
  for(let a=-L2/2;a<=L2/2;a++)for(let b=-W2/2;b<=W2/2;b++){const k=gi(x+a*cos(ang)+b*sin(ang),z-a*sin(ang)+b*cos(ang));if(occ[k]!=1&&!GK[k])occ[k]=3}
  later(x,z,ang,0,()=>{for(const s of[-1,1]){const[gx1,gz1]=xw(s*(L2*.42),0);XF.y=hgt(gx1,gz1);sub(s*L2*.42,0,s>0?-PI/2:PI/2,()=>{for(const q of[-1,1])box(q*1.7,0,0,.1,1.7,.1,0xb1bbc3);box(0,1.65,0,3.5,.1,.1,0xb1bbc3);for(let i=0;i<5;i++)box(-1.5+i*.75,0,-.7,.03,1.4,.03,0xa2aeb7);addCol(0,-.2,3.5,.6,1.6)});for(const q of[-1,1]){const[a,b]=xw(s*(L2/2-1),q*(W2/2+.9));if(occ[gi(a,b)]==1||GK[gi(a,b)])continue;XF.y=hgt(a,b);cyl(.12,.18,11,s*(L2/2-1),0,q*(W2/2+.9),0x6a7176);for(const e of[-.6,.6])for(const f of[0,.7])B.neon.box(s*(L2/2-1)+e,10.2+f,q*(W2/2+.7),.9,.5,.2,0xfff6df);addCol(s*(L2/2-1),q*(W2/2+.9),.4,.4,5)}}XF.y=0;
   // 본관 쪽 돌계단 관람석
   });CROWD.push({x,z,s:sin(ang),c:cos(ang),a:26,b:12,n:touch?5:11});
  const st=[[20,2],[39,-36]];{const[a,b]=st[0],[c,d]=st[1],l=hypot(c-a,d-b)*Sc,r=atan2(.86,.5),[X,Z]=W((a+c)/2+1,(b+d)/2+1);later(X,Z,atan2(d-b,c-a)*-1,0,()=>{const[q0,q1]=[0,0];XF.y=hgt(X,Z);for(let k=0;k<3;k++)box(0,-.6,-.5-k*.75,l,.9+k*.36,.76,k%2?0x8f8d84:0x9a978d);addCol(0,-1.3,l,2,1.1)})}}
 {const[x,z]=W(123,35),ang=-atan2(32,-16);later(x,z,ang,0,()=>{for(let i=-8;i<8;i++)for(let j=-4;j<4;j++){const p=(a,b)=>{const[X,Z]=xw(a*.98,b*.98);return[a*.98,terr(X,Z)+.13,b*.98]};B.flat.poly([p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)],[0,1,0],col(abs(i+.5)>4.5&&abs(j+.5)<2?0x8a4432:0x2f5a52))}for(const s of[-1,1])sub(s*7.4,0,s>0?-PI/2:PI/2,()=>{const[a,b]=xw(0,0),y=hgt(a,b)-XF.y;box(0,y,-.7,.2,3.2,.2,0x23406a);box(0,y+2.9,-.2,.14,.14,1.1,0x23406a);box(0,y+2.3,.35,1.8,1.2,.08,0xb1bbc3);B.flat.geo(new T.TorusGeometry(.28,.04,5,14).rotateX(PI/2),0,y+2.5,.72,0xcb5829)})});mkP([[122,15],[106,47],[124,56],[140,24]],3);CROWD.push({x,z,s:sin(ang),c:cos(ang),a:10,b:5,n:5})}
 // ── 정문: 돌기둥과 이름판, 경비실, 차단기 ──
 {const ry=atan2(64,36)*1,[x,z]=W(121,79),q=atan2(18,9);const[gxx,gzz]=W(112,74);
  const r0=atan2(112-34,74-34);later(gxx,gzz,r0,0,()=>{const put=(a,b,fn)=>{const[X,Z]=xw(a,b);XF.y=hgt(X,Z);sub(a,b,0,fn);XF.y=0};
    for(const s of[-1,1])put(s*5.2,0,()=>{B.gr.box(0,-.8,0,1.7,5.2,1.7,0x9a958a,0,3.2);box(0,4.4,0,2.1,.35,2.1,0xaaa596);box(0,-.6,0,2.2,1,2.2,0x7f7b71);B.neon.box(0,4.75,0,.6,.5,.6,0xfff0cf);addCol(0,0,1.9,1.9,5)});
    put(9.4,.1,()=>{B.gr.box(0,-.9,0,6.4,2.7,.9,0x8d887d,0,3.2);box(0,1.8,0,6.7,.2,1.1,0xaaa596);addCol(0,0,6.4,1,2)});
    put(0,-1.5,()=>{box(0,-.3,0,.5,1.2,1.8,0x8a8d88);for(const s of[-1,1]){box(s*.5,.2,0,.3,1,.3,0xb5862a);box(s*2.5,1,0,3.8,.1,.1,0xb9c0c4);for(let k=0;k<4;k++)box(s*(1.2+k*.95),1,.01,.45,.11,.11,0xb03a2a)}})});
  const s=r0,c0=cos(s),s0=sin(s),pX=gxx+c0*9.4+s0*.62,pZ=gzz-s0*9.4+c0*.62;later(pX,pZ,0,0,()=>label(5.9,1.25,pX,hgt(pX,pZ)+.85,pZ,s,(g,a,b)=>{g.fillStyle='#8d887d';g.fillRect(0,0,a,b);g.fillStyle='#0e2c4c';g.textAlign='center';g.textBaseline='middle';g.font=`900 ${b*.44}px ${FONT}`;g.fillText('한국외국어대학교',a/2,b*.34,a*.94);g.font=`700 ${b*.2}px ${FONT}`;g.fillText('HANKUK UNIVERSITY OF FOREIGN STUDIES',a/2,b*.77,a*.94)},1));
  // 경비실
  const[ex,ez]=W(110,55);later(ex,ez,-.5,H(ex,ez),()=>{box(0,-.8,0,6,1,3,0x77756f);box(0,.2,0,5.4,2.6,2.5,0x9b9484);B.glassB.box(0,1,0,5.5,1.2,2.6,0x54707e);box(0,2.8,0,6.2,.3,3.3,0xaea797);addCol(0,0,5.6,2.7,3)});mkP([[103,49],[100,56],[114,62],[119,55]],1);sign(ex,H(ex,ez)+2.55,ez+1.6,-.5,'경비실',.8)}
 // ── 나무와 가로등, 조각, 의자 ──
 const put=(a,b,k,s=1)=>{const[x,z]=W(a,b),q=gi(x,z);if(occ[q]==1||GK[q])return;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(occ[gi(x+i*1.6,z+j*1.6)]==1)return;tree(x,z,s,k,k==3?1:0)};
 for(const[a,b,c,d,n,k]of[[122,92,40,48,8,0],[96,44,40,15,6,0],[-25,-8,-29,-74,6,1],[-5,-10,-9,-72,6,1],[40,-45,10,8,5,0],[-58,49,-12,49,4,0],[-60,58,-58,104,4,1],[-4,56,0,100,4,0],[-66,-78,-28,-82,4,3],[-70,-112,-28,-116,4,1],[-164,-50,-170,40,6,1],[60,-62,12,-90,5,1],[-28,166,22,170,5,3],[150,36,142,48,2,1],[62,190,126,70,7,0],[178,-36,90,-86,7,1],[80,-98,-20,-142,7,1],[-160,140,-60,133,6,1]])for(let i=0;i<n;i++)put(lerp(a,c,i/(n-1))+hs2(i,a)*2,lerp(b,d,i/(n-1))+hs2(i,b)*2,k,.8+hs2(a+i,b)*.35);
 for(const[a,b,k]of[[0,-30,2],[8,-38,3],[14,-48,2],[-3,-52,1],[20,-44,0],[3,-14,3],[-48,-98,2],[-36,-92,3],[-60,-104,1],[-108,-20,1],[-104,-6,3]])put(a,b,k,.95);
 {const[x,z]=W(-56,-20);later(x,z,PI/2,H(x,z),()=>{for(const q of[-2,0,2]){cyl(.05,.07,8,q,0,0,0xaab4ba);cyl(.2,.25,.3,q,-.05,0,0x8a8d88)}B.paint.box(-.75,6.8,0,1.4,.9,.03,0xb9bec0);B.paint.geo(SPH,-.75,7.3,0,0xa8323a,.2,.2,.03);B.paint.box(1.25,6.8,0,1.4,.9,.03,0x0e2c4c);B.paint.box(-2.75,6.8,0,1.4,.9,.03,0x2f6a4a);addCol(0,0,4.4,.5,3)})}
 for(const[a,b,ry]of[[-40,40,0],[-24,44,0],[-6,54,1.5],[-52,66,1.5],[-52,84,1.5],[-48,-22,1.5],[16,10,.5],[30,-42,1],[-110,-14,0],[-100,-12,0],[40,110,.4]]){const[x,z]=W(a,b),q=gi(x,z);if(occ[q]==1||GK[q])continue;later(x,z,ry,H(x,z),()=>{box(0,.35,0,2.2,.12,.6,0x6d4a30);for(const s of[-.8,.8])box(s,-.1,0,.15,.5,.5,0x4a4f52);addCol(0,0,2.2,.6,.5)})}
 for(const[a,b]of[[92,74],[70,62],[46,50],[22,38],[86,48],[62,37],[-21,20],[-24,-12],[-25,-44],[-26,-70],[-16,64],[-16,88],[-62,38],[-62,70],[-60,98],[8,-4],[20,-24],[-46,122],[36,112],[-80,-72],[-8,-90],[28,-66]]){const[x,z]=W(a,b),q=gi(x,z);if(occ[q]==1||GK[q])continue;later(x,z,hs2(a,b)*3,H(x,z),()=>{box(0,-.3,0,.13,4.3,.13,0x23282c);box(0,4,0,1.3,.08,.08,0x23282c);for(const s of[-1,1])B.neon.box(s*.6,3.8,0,.32,.22,.32,0xffe9c0);if(hs2(a,b)>.4)box(.42,2,0,.6,1.5,.05,0x0e2c4c);addCol(0,0,.35,.35,4)})}
 // 주차장
 {const[x,z]=W(38,-70);later(x,z,-.5,0,()=>{for(let k=0;k<5;k++){const[a,b]=xw(-6.5+k*2.9,0);if(occ[gi(a,b)]==1)continue;XF.y=hgt(a,b);pcar(-6.5+k*2.9,0,k%2?0:PI);XF.y=0}})}
 // 학교 담: 천장산로와 남쪽 골목을 따라
 for(const P of[[[172,-42],[122,-66],[68,-101],[-3,-138],[-29,-145],[-82,-151],[-106,-149]],[[-164,-102],[-160,-55],[-161,-17],[-165,4],[-173,48],[-166,78],[-154,140]],[[-38,172],[-15,169],[12,168],[41,179],[60,190],[92,132]]])for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[c,d]=P[i+1],l=hypot(c-a,d-b)*Sc,n=max(1,Math.round(l/5)),ry=-atan2(d-b,c-a);for(let k=0;k<n;k++){const[x,z]=W(lerp(a,c,(k+.5)/n),lerp(b,d,(k+.5)/n)),q=gi(x,z);if(occ[q]==1||GK[q])continue;later(x,z,ry,terr(x,z),()=>{box(0,-1,0,l/n+.05,1.9,.3,0x857c6c);box(0,.9,0,l/n+.05,.12,.42,0x9c9484);if(!touch)for(let j=0;j<4;j++)box((j-1.5)*l/n/4,1,0,.05,.8,.05,0x3a4146);box(0,1.75,0,l/n,.06,.06,0x3a4146);addCol(0,0,l/n,.4,1.8)})}}
 CROWD.push({x:gx(-36),z:gz(76),s:0,c:1,a:14,b:18,n:touch?6:12},{x:gx(-30),z:gz(38),s:0,c:1,a:20,b:6,n:touch?4:8},{x:gx(-48),z:gz(-10),s:0,c:1,a:8,b:12,n:touch?4:7});
 // ── 캠퍼스 밖 ──
 for(const P of L){strip(P,4.4,0x5a5c5c,'flat',.09)}
 // 래미안라그란데(북쪽과 북동쪽), 민족통일 아파트(남쪽)
 for(const[a,b,ry,f]of HU.A){const[x,z]=W(a,b),w=f>17?15:10,d=f>17?11:9;let ok=0;for(const q of[0,1,-1,2,-2,3,-3]){const X=x+q*2.5,Z=z-abs(q);if(!free(X,Z,w+1,d+1,ry))continue;const g=free(X,Z,w+1,d+1,ry);claim(X,Z,w,d,ry);mapB.push([X,Z,w,d,ry]);later(X,Z,ry,g[1]-.2,()=>{box(0,-3,0,w+.6,3.1,d+.6,0x77756f);aptHi(w,d,f*2.6)});ok=1;break}}
 mkA([[-22,-165],[22,-142],[95,-98],[140,-72],[178,-50],[214,-100],[222,-170],[205,-250],[40,-250],[-10,-215]]);
 for(let i=0;i<46;i++){const a=lerp(-20,205,hs2(i,31)),b=lerp(-245,-95,hs2(i,37)),[x,z]=W(a,b),k=gi(x,z);if(occ[k]==4)tree(x,z,.75+hs2(i,5)*.3,i%4?1:2,0)}
}
