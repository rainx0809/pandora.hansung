/* ───────── 남영동 거리와 민주화운동기념관 ─────────  (07-buildings.js의 블록이 이어진다. 선로와 역은 07-c-0namyeong.js)
   옛 남영동 대공분실: 검은 벽돌 7층, ㄱ자, 5층만 좁고 긴 창. 뒷문으로 들어가면 5층 조사실을 볼 수 있다(07-city.js의 'dem').
   자리는 OpenStreetMap을 게임의 좁은 블록에 맞춰 눌렀다. 새 전시관(M1)과 마당, 담은 어림이다. x 동쪽, z 남쪽 */
{const{e,Y,S0,S1,S2,B1,P}=NYG,K=campKit({Sc:1,gx:a=>a,gz:a=>a,ux:a=>a,uz:a=>a,W:(a,b)=>[a,b],inP:HU.inP},{FH:2.8,sc:'#2b3138'}),R4=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]],
  lt=(x,z,ry,fn,y)=>later(x,z,ry,y??hgt(x,z),fn),st=(x,y,z,w,h,d,c,r)=>B.flat.box(x,y,z,w,h,d,c,r),res=(a,b,c,d,o=3)=>{for(let x=a;x<=b;x++)for(let z=c;z<=d;z++){const k=gi(x,z);if(!GK[k]&&occ[k]!=1)occ[k]=o}},
  tx=(x,y,z,w,h,ry,fn,lit=1)=>later(x,z,0,0,()=>label(w,h,x+sin(ry)*.04,y,z+cos(ry)*.04,ry,fn,lit,1)),
  tt=(s,bg,fg='#fff',k=.62)=>(g,a,b)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,a,b)}g.fillStyle=fg;g.font=`900 ${b*k}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,a/2,b*.54,a*.95)};
 // ── 철교 이름판과 높이 제한 표지 ──
 {const m=(B1[0]+B1[1])/2,p=at(e,m);for(const q of[-1,1]){const ry=atan2(p.tz*q,-p.tx*q),w=(o,y)=>{const a=P(m+o,q*11.62,0);return[a[0],Y+y,a[2]]},T1=(o,y,w2,h,f)=>{const v=w(o,y);tx(v[0],v[1],v[2],w2,h,ry,f)};
   T1(0,.5,7.4,2.1,(g,a,b)=>{g.fillStyle='#1b2346';g.fillRect(0,0,a,b);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`900 ${b*.36}px ${FONT}`;g.fillText('남 영 역',a/2,b*.27);g.font=`700 ${b*.17}px ${FONT}`;g.fillText('(민주화운동기념관)',a/2,b*.55,a*.9);g.fillText('Namyeong Station  →',a/2,b*.8,a*.9)});
   for(const o of[-6.2,6.2])T1(o*q,.6,1.7,1.7,(g,a,b)=>{g.fillStyle='#d8262c';g.beginPath();g.arc(a/2,b/2,a*.49,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(a/2,b/2,a*.38,0,7);g.fill();g.fillStyle='#14161a';g.font=`900 ${b*.32}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('3.8m',a/2,b*.53,a*.68)})}
  const d=P(S0-.3,0,0),p0=at(e,S0);tx(d[0],Y-1.55,d[2],4,.85,atan2(-p0.tx,-p0.tz),tt('1호선 남영역  타는 곳','#1b4f9c'));
  // 승강장 역명판
  for(const s of[S1+8,S1+24,S1+40])if(s<S2-3){const a=P(s,0,0),h=at(e,s);for(const q of[-1,1])tx(a[0]+h.tz*.17*q,Y+3.5,a[2]-h.tx*.17*q,2.6,.75,atan2(h.tz*q,-h.tx*q),(g,a,b)=>{g.fillStyle='#fff';g.fillRect(0,0,a,b);g.fillStyle='#1b4f9c';g.fillRect(0,b*.74,a,b*.26);g.fillStyle='#14161a';g.textAlign='center';g.textBaseline='middle';g.font=`900 ${b*.42}px ${FONT}`;g.fillText('남영',a/2,b*.34);g.fillStyle='#fff';g.font=`700 ${b*.18}px ${FONT}`;g.fillText('서울역  ←  Namyeong 134  →  용산',a/2,b*.88,a*.94)})}}
 // ── 민주화운동기념관 (옛 대공분실) ──
 // 모습은 사용자가 준 사진을 따랐다: 막힌 벽이 많은 짙은 회색 벽돌 탑, 하얀 테 돌출창, 5층의 좁은 창 줄, 동쪽 끝면의 네 층 높이로 파인 자리, 철길 쪽 2층 별관
 // 철길이 한강대로 옆으로 온 뒤, 기념관은 통째로 180도 돌려 철길 서쪽에 붙였다(사진처럼 별관 뒤로 철길이 지난다). 아래 좌표는 돌리기 전 값이고 _M,_N이 돌리는 중심의 두 배
 {const _M=-571,_N=1220,_s=setP,_g=gi,_h=hgt,_c=chunk,_l=level,_t=tree,_lt=lt,_tx=tx,_r=res,RXF=()=>({x:_M,y:0,z:_N,s:0,c:-1,k:1});
 {const setP=(x,y,z,r)=>_s(_M-x,y,_N-z,r+PI),gi=(x,z)=>_g(_M-x,_N-z),hgt=(x,z)=>_h(_M-x,_N-z),chunk=(x,z)=>_c(_M-x,_N-z),level=(x,z,...a)=>_l(_M-x,_N-z,...a),tree=(x,z,...a)=>_t(_M-x,_N-z,...a),lt=(x,z,r,f,y)=>_lt(_M-x,_N-z,r+PI,f,y??hgt(x,z)),tx=(x,y,z,w,h,r,f,l)=>_tx(_M-x,y,_N-z,w,h,r+PI,f,l),res=(a,b,c,d,o)=>_r(_M-b,_M-a,_N-d,_N-c,o);
 {const X0=-292,X1=-268,Z0=583,Z1=637,y=hgt(-280,605)+.05;level((X0+X1)/2,(Z0+Z1)/2,X1-X0,Z1-Z0,0,y);res(X0,X1,Z0,Z1);const F=7,fh=2.95,H=F*fh+.9,BK=0x4b4e53,BK2=0x2c2e31,WH=0xdfe3e4,A=[-290.5,-270.5,586.5,596],W=[-290.5,-283,596,613],DR=[-286.6,617.6,3.9];
  for(const[a,b,c,d,h]of[[...A,H],[...W,6.6]]){for(let x=a;x<=b;x++)for(let z=c;z<=d;z++)occ[gi(x,z)]=1;mapB.push([_M-(a+b)/2,_N-(c+d)/2,b-a,d-c,0]);setP((a+b)/2,y,(c+d)/2,0);addCol(0,0,b-a,d-c,h);XF=null}
  for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)if(hypot(x,z)<4)occ[gi(DR[0]+x,DR[1]+z)]=1;setP(DR[0],y,DR[1],0);addCol(0,0,6.6,6.6,6);XF=null;
  lt(-280.5,600,0,()=>{XF=null;
    const bw=(a,b,c,d,z=0,k=BK)=>B.bk.wall((a+b)/2,c,z,b-a,d-c,0,k,[[a/1.76,c/1.76],[b/1.76,c/1.76],[b/1.76,d/1.76],[a/1.76,d/1.76]]),
     // 하얀 테를 두른 돌출창
     bay=(u,v,w=1.2,h=1.55)=>{st(u,v,.22,w,.12,.5,WH);st(u,v+h,.22,w,.12,.5,WH);for(const q of[-1,1])st(u+q*(w/2-.05),v,.22,.1,h+.1,.5,WH);B.glassB.wall(u,v+.1,.3,w-.2,h-.1,0,0x6f8692,[[0,0],[.2,0],[.2,.3],[0,.3]]);st(u,v+.1,.32,.06,h-.1,.05,WH)},
     slit=(u,v,w=.24,h=1.45,f=1)=>{if(f)for(const q of[-1,1])st(u+q*(w/2+.04),v-.05,.03,.07,h+.1,.1,0x8d9396);B.flat.wall(u,v,.03,w,h,0,0x15181b);B.glassB.wall(u,v+.05,.045,w*.7,h-.1,0,0x6d818c,[[0,0],[.05,0],[.05,.3],[0,.3]])},
     // 깊게 파인 자리: 안벽, 옆벽, 천장
     hole=(a,b,h,dp)=>{bw(a,b,0,h,-dp,0x3a3d42);for(const[u,n]of[[a,1],[b,-1]])B.bk.poly(n>0?[[u,0,0],[u,0,-dp],[u,h,-dp],[u,h,0]]:[[u,0,-dp],[u,0,0],[u,h,0],[u,h,-dp]],[n,0,0],col(0x4a4e54),[[0,0],[dp/1.76,0],[dp/1.76,h/1.76],[0,h/1.76]]);B.flat.poly([[a,h,-dp],[b,h,-dp],[b,h,0],[a,h,0]],[0,-1,0],col(0x24262a));st((a+b)/2,h-.1,.02,b-a+.1,.16,.12,WH)},
     // 군데군데 밝은 벽돌
     fleck=(l,a,b,n,sk)=>{for(let i=0;i<(touch?n>>2:n);i++){const u=(hs2(i,sk)-.5)*(l-.6),v=lerp(a,b,hs2(i,sk+5));B.flat.wall(u,Math.round(v/.11)*.11,.012,.22+hs2(i,sk+2)*.15,.065,0,[0x85857c,0x74777a,0x97927f][i%3])}},
     face=(x,z,ry,f)=>{setP(x,y,z,ry);f();XF=null};
    // 남쪽 긴 면 (u: 서 -10 → 동 10)
    face(-280.5,596,0,()=>{const a=-2.1,b=.9,h=8.2;bw(-10,a,-.8,H);bw(b,10,-.8,H);bw(a,b,h,H);hole(a,b,h,1.6);B.neon.wall(-.6,.1,-1.55,2,2.4,0,0xe8dcc0);for(const q of[-1.65,-.6,.45])st(q,.1,-1.5,.08,2.5,.08,0x24272a);st(-.6,2.6,-1.45,2.6,.3,.2,WH);
     for(const f of[5,6]){for(let i=0;i<7;i++)bay(-8.3+i*2.35,f*fh+.75);slit(8.6,f*fh+.75,.16,1.3)}
     for(let i=0;i<22;i++)slit(-9+i*.84,4*fh+.75,.17,1.5,0);
     for(const u of[-8.6,-7.3,-5.4,-4.1,1.9,3.2,5.1,7.4])bay(u,3*fh+.7);for(const[u,f]of[[4.1,2],[7.4,2],[3,1],[5.1,1],[7.4,1],[3,0],[7.4,0]])bay(u,f*fh+.8+(f==1?-.35:0));fleck(20,9,14.5,170,3);fleck(20,1,8,40,13)});
    // 동쪽 끝면: 거의 막힌 벽, 네 층 높이로 파인 자리, 네모난 깊은 창, 좁은 창 넷
    face(-270.5,591.25,PI/2,()=>{const a=-2.2,b=2.5,h=11.3,c=-.45,d=.95,v=13,t=14.4;bw(-4.75,a,-.8,H);bw(b,4.75,-.8,H);bw(a,b,h,v);bw(a,c,v,t);bw(d,b,v,t);bw(a,b,t,H);hole(a,b,h,2.3);
     XF.y+=v;bw(c,d,0,t-v,-.6,0x17191b);for(const[u,n]of[[c,1],[d,-1]])B.flat.poly(n>0?[[u,0,0],[u,0,-.6],[u,1.4,-.6],[u,1.4,0]]:[[u,0,-.6],[u,0,0],[u,1.4,0],[u,1.4,-.6]],[n,0,0],col(0x44484d));st(.25,-.05,0,1.5,.08,.1,0x6b7075);B.flat.poly([[c,1.4,-.6],[d,1.4,-.6],[d,1.4,0],[c,1.4,0]],[0,-1,0],col(0x2c2f33));B.flat.poly([[c,0,0],[d,0,0],[d,0,-.6],[c,0,-.6]],[0,1,0],col(0x5a5f64));B.glassB.wall(.25,.2,-.55,1,1,0,0x56676f,[[0,0],[.2,0],[.2,.2],[0,.2]]);XF.y-=v;
     st(.15,8.6,-.9,4.7,2.6,1.6,0x33363b);st(.15,8.55,-.12,4.7,.14,.14,WH);for(let k=0;k<4;k++)st(1.6,1.6+k*1.8,-2.25,.9,1,.06,0x5c6a72);st(.15,0,-2.2,2,2.4,.1,0x3f474a);
     for(const f of[5,6])for(const u of[-1.95,2.3])slit(u,f*fh+.75,.3,1.5);fleck(9.5,9.5,15.5,130,23);fleck(9.5,1,9,20,33)});
    // 북쪽 면과 뒷문, 서쪽 면
    face(-280.5,586.5,PI,()=>{bw(-10,10,-.8,H);for(const f of[1,2,3,5,6])for(let i=0;i<8;i++)bay(-8.3+i*2.3,f*fh+.75);for(let i=0;i<22;i++)slit(-9+i*.84,4*fh+.75,.17,1.5,0);fleck(20,9,14.5,120,43);st(7,0,.15,1.5,2.35,.3,0x55595e);st(7,.05,.32,1.15,2.15,.06,0x5a6a5c);B.neon.box(7,2.5,.5,.3,.14,.3,0xffdca0)});
    face(-290.5,591.25,-PI/2,()=>{bw(-4.75,4.75,-.8,H);for(const f of[2,3,5,6])for(const u of[-2,2])slit(u,f*fh+.75,.3,1.5)});
    // 지붕: 낮은 턱, 동쪽 끝의 승강기탑, 안테나, 실외기
    setP(-280.5,y,591.25,0);B.flat.flat(0,H-.35,0,20,9.5,0x55575a);for(const q of[-1,1]){st(0,H-.4,q*4.68,20.1,.5,.2,0x3a3d41);st(q*9.93,H-.4,0,.2,.5,9.5,0x3a3d41)}B.bk.box(5.8,H-.4,-1.6,5,2.5,5,BK);st(5.8,H+2.1,-1.6,5.2,.16,5.2,0x3a3d41);st(6.5,H-.35,2.6,1.1,.8,.5,0xdfe3e4);B.flat.geo(CYL,2.4,H+2.4,-1,0x4a4f53,.05,5.4,.05);st(9.2,H,4.2,.08,.9,.08,0x8a9094);XF=null;
    // 2층 별관: 세로로 좁은 창이 늘어선 낮은 벽돌 건물. 마당 쪽은 동쪽 면
    face(-283,604.5,PI/2,()=>{bw(-8.5,-3,-.8,6.4);bw(3.2,8.5,-.8,6.4);bw(-3,3.2,2.7,6.4);hole(-3,3.2,2.7,1.3);B.glassB.wall(.1,.3,-1.25,5.8,2.2,0,0x53656e,[[0,0],[1,0],[1,.4],[0,.4]]);for(let i=0;i<11;i++)slit(-7.9+i*1.22,3.9,.26,1.3);st(6.9,3.9,.02,1.4,1.3,.1,0x1b1e21);for(let i=0;i<4;i++)slit(-7.9+i*1.22,.9,.26,1.3);for(let i=0;i<3;i++)slit(4.5+i*1.2,.9,.26,1.3);st(0,6.3,0,17.2,.18,.34,0x8f9498)});
    face(-286.75,613,0,()=>{bw(-3.75,3.75,-.8,6.4);for(const u of[-2,0,2])slit(u,3.9,.26,1.3)});face(-290.5,604.5,-PI/2,()=>bw(-8.5,8.5,-.8,6.4));
    setP(-286.75,y,604.5,0);B.flat.flat(0,6.3,0,7.5,17,0x8b8d8c);B.bk.box(-1,6.3,-2,5,1.1,11,BK);st(-1,7.4,-2,5.2,.14,11.2,0xa5a9aa);XF=null;
    // 둥근 2층 건물과 지붕의 물탱크
    setP(DR[0],y,DR[1],0);for(let k=0;k<16;k++)sub(sin(k*PI/8)*3.82,cos(k*PI/8)*3.82,k*PI/8,()=>{bw(-.78,.78,-.8,5.4);B.glassB.wall(0,3,.03,1.5,1.1,0,0x4f626b,[[0,0],[.3,0],[.3,.2],[0,.2]]);st(0,2.85,.06,1.6,.14,.2,0x7d8285);st(0,5.35,.05,1.62,.2,.34,0x8f9498)});B.flat.geo(CYL,0,5.4,0,0x6b6f70,3.8,.1,3.8);B.flat.geo(CYL,-.6,6.3,-.4,0xd8d2bd,1.1,1.5,1.1);B.flat.geo(SPH,-.6,7.05,-.4,0xe2ddca,1.1,.35,1.1);XF=null});
  DOORS.push({k:'dem',n:'옛 대공분실 뒷문 (5층으로 올라가는 나선 계단)',x:_M+287.5,z:_N-584.8,h:0});DOORS.push({k:'dem',n:'민주화운동기념관',x:_M+281.1,z:_N-597.2,h:PI});
  // 새 전시관 M1: 낮고 긴 벽돌 건물과 잔디 지붕
  {const a=-289,b=-273,c=623,d=635;for(let x=a;x<=b;x++)for(let z=c;z<=d;z++)occ[gi(x,z)]=1;mapB.push([_M-(a+b)/2,_N-(c+d)/2,b-a,d-c,0]);setP((a+b)/2,y,(c+d)/2,0);addCol(0,0,b-a,d-c,6.6);XF=null;lt((a+b)/2,(c+d)/2,0,()=>{for(const[x,z,ry,l]of[[0,-6,PI,16],[8,0,PI/2,12],[0,6,0,16],[-8,0,-PI/2,12]])sub(x,z,ry,()=>{B.bk.wall(0,-.5,0,l,6.9,0,0x8a5a48,[[0,0],[l/1.76,0],[l/1.76,3.9],[0,3.9]]);if(ry!=-PI/2)B.glassB.wall(0,.1,.05,l-3,3,0,0x6d8a94,[[0,0],[l/5,0],[l/5,.6],[0,.6]]);for(let k=-3;k<=3;k++)st(k*(l-3)/6,0,.1,.18,3.2,.16,0x3a3734);st(0,3.15,.15,l+.1,.3,.35,0x3a3734);for(let k=0;k<7;k++)st(-l/2+1.5+k*(l-3)/6,3.9,.08,.5,1.9,.14,0x6f4536);st(0,6.3,0,l+.2,.35,.5,0x5f3a2e)});B.flat.flat(0,6.45,0,15.6,11.6,0x4c5a2b)},y);tx(-272.95,y+5.4,629,8,.9,PI/2,tt('민주화운동기념관 M1','#2b2422'))}
  // 마당: 아스팔트, 둥근 관목을 심은 마른 잔디 섬, 노란 선, 주차 칸
  lt(-276,606,0,()=>{XF=RXF();for(let x=X0;x<X1;x+=3)for(let z=Z0;z<Z1;z+=3){chunk(x,z);B.walk.poly([[x,y+.05,z],[x,y+.05,z+3],[x+3,y+.05,z+3],[x+3,y+.05,z]],[0,1,0],col(0x4b4d4f),[[x/40,z/40],[x/40,z/40+.05],[x/40+.05,z/40+.05],[x/40+.05,z/40]])}
   const ov=(r,h,c)=>{const q=[];for(let k=0;k<24;k++){const a=-k*PI/12;q.push([-276+cos(a)*4.2*r,y+h,611.5+sin(a)*5.2*r])}chunk(-276,611);B.flat.poly(q,[0,1,0],col(c))};ov(1.06,.14,0x9a9890);ov(1,.2,0x8f7c56);
   for(let k=0;k<9;k++){const a=k*2.4,r=k?.78:0,g=.55+hs2(k,4)*.35;B.flat.geo(SPH,-276+cos(a)*4.2*r,y+.2+g*.6,611.5+sin(a)*5.2*r,[0x33451f,0x2b3d1c,0x41521f][k%3],g*1.25,g,g*1.15)}
   for(let k=0;k<14;k++){const a=-.3-k*.16,b=a-.16,Q=(a,r)=>[-276+cos(a)*4.2*r,y+.08,611.5+sin(a)*5.2*r];B.mark.poly([Q(a,1.3),Q(a,1.27),Q(b,1.27),Q(b,1.3)].reverse(),[0,1,0],col(0xd8a52a),[[0,0],[1,0],[1,1],[0,1]])}
   for(let k=0;k<4;k++)B.mark.flat(-281.8+k*2.3,y+.08,601.3,.1,3.4,0xe8e8e4);B.mark.flat(-278.35,y+.08,603,7,.1,0xe8e8e4);B.flat.flat(-280.6,y+.075,601.3,2.2,3.3,0x3f74b0);
   for(let k=0;k<3;k++)B.flat.box(-273.6+k*.25,y-.1,597+k*.55,5-k*.5,.42-k*.1,.55,0x9a9c9c)},y);
  const wa=(x,z,l,ry)=>{const n=max(1,Math.round(l/6)),s=l/n;for(let i=0;i<n;i++){const u=-l/2+(i+.5)*s,a=x+u*cos(ry),b=z-u*sin(ry);if(GK[gi(a,b)]==2)continue;setP(a,y,b,ry);addCol(0,0,s,.4,2.6);XF=null;lt(a,b,ry,()=>{B.bk.box(0,-1,0,s,3.2,.35,0x4b4e53);st(0,2.2,0,s+.05,.16,.5,0x6b6660)},y)}};
  wa(-280,Z0,24,0);wa(X1,593,20,PI/2);wa(X1,623.5,27,PI/2);wa(-280,Z1,24,0);
  lt(X1,606.5,PI/2,()=>{for(const q of[-3.6,3.6])B.bk.box(q,0,0,.9,3.4,.9,0x33302e);st(0,3.4,0,8.4,.35,1.1,0x3a3734);for(const q of[-3.1,3.1])for(let k=0;k<5;k++)st(q,.1,-.3-k*.3,.06,2.4,.24,0x2f3a34)},y);for(const q of[-3.6,3.6]){setP(X1,y,606.5-q,PI/2);addCol(0,0,.9,.9,3.4);XF=null}
  tx(X1+.52,y+1.9,602.4,2.4,1,PI/2,(g,a,b)=>{g.fillStyle='#efe9dc';g.fillRect(0,0,a,b);g.fillStyle='#2b2422';g.textAlign='center';g.textBaseline='middle';g.font=`900 ${b*.3}px ${FONT}`;g.fillText('민주화운동기념관',a/2,b*.36,a*.92);g.font=`700 ${b*.17}px ${FONT}`;g.fillText('옛 남영동 대공분실',a/2,b*.72,a*.9)});
  for(const[x,z,k]of[[-269.6,599,1],[-269.8,617.5,1],[-270.5,621,0],[-279,621.5,2]])tree(x,z,1,k);{setP(-276,y,611.5,0);addCol(0,0,5.6,7.4,.9);XF=null}
  CROWD.push({x:_M+274.5,z:_N-603.5,s:0,c:1,a:4,b:1.6,n:touch?3:6});LMK.push(['민주화운동기념관 (옛 남영동 대공분실)',_M+264.5,_N-606.5])}}}
 // 기념관 앞 골목 (철길 반대쪽)
 K.strip([[-307,577],[-307,606],[-307,646]],1.9,0x55575a,'flat',.1);
 // ── 거리의 건물들 ── [윤곽, 층, 모양, 가게 이름과 문 쪽]
 const sh=(a,b,c,d,F,o,nm,ex,ez)=>{const Q=R4(a,b,c,d);for(const p of Q)if(GK[gi(...p)])return;if(occ[gi((a+b)/2,(c+d)/2)]==1)return;K.bld(Q,F,{...o,e:nm?[[ex,ez,nm]]:[]})};
 sh(-319,-310,583.5,593,2,{c:0xa88f78,st:'b'},'스타박스 남영',-307,588);sh(-319,-310,612.5,622,2,{c:0x8a5240,st:'w'},'별진화로구이',-307,617);sh(-319,-310,624,633,3,{c:0xa39c8e,st:'b'},'문화카페산장',-307,628);sh(-319.5,-310,599,610,3,{c:0x77838a,st:'c',g:0x6f8c9a},'파리바겟뜨',-307,604);
 // 골목 안 먹자골목
 sh(-199,-186,582.5,592,2,{c:0x9a5a3a,st:'w'},'피기 남영본점',-183,587);sh(-164,-153,582.5,592,3,{c:0x6f7f86,st:'b'},'해물점 남영직영점',-168,587);sh(-163,-152,595,604,2,{c:0xa88a5a,st:'w'},'연희시오 남영점',-167,600);sh(-198,-187,551,561,3,{c:0x7c3f35,st:'w'},'뼈탄집',-184,556);sh(-164,-153,551,561,3,{c:0xa09a8c,st:'b'},'화이트락',-168,556);sh(-199,-187,596,606,3,{c:0x5f6f58,st:'w'},'난로연 남영점',-183,601);
 // 남영삼거리 남서쪽: 더프라임타워와 디아뜨센트럴
 sh(-352,-338.5,589,602,31,{c:0x4f6f8f,st:'c',g:0x4a7fb0,c2:0x36506a},'더프라임타워',-345,584);sh(-334,-320.5,598,611,15,{c:0x8f9296,st:'p',g:0x5f6f7c,c2:0xa5a8aa},'디아뜨센트럴',-328,594);LMK.push(['남영삼거리',-334,566]);
 // 삼거리의 하얀 공사 가림막, 담쟁이 옹벽, 안내 깃발
 {const y=hgt(-325,586);for(let i=0;i<6;i++){const x=-335+i*3;if(GK[gi(x,585)]==2)continue;lt(x,585.5,0,()=>{st(0,0,0,3,2.7,.1,0xdad8d4);for(let k=0;k<5;k++)st(-1.2+k*.6,.05,.07,.05,2.6,.04,0xb9b7b2);st(0,2.7,0,3.05,.1,.14,0x8f9296);if(i%2)st(1.4,0,.5,.5,.9,.5,0xd8582a)},y);setP(x,y,585.5,0);addCol(0,0,3,.25,2.7);XF=null}
  for(let i=0;i<4;i++)lt(-333+i*4.4,583.6,0,()=>{B.flat.prism([[-.9,0],[-.6,.8],[.6,.8],[.9,0]],.5,i%2?0xe8e4da:0xd8582a)},y)}
 {const n=touch?60:190;for(let j=0;j<4;j++)later(...[P(S0+6+j*12,-11.6,0)].map(p=>[p[0],p[2]])[0],0,0,()=>{XF=null;for(let i=0;i<n/4;i++){const s=S0+1+j*12+hs2(i,j)*12,g=3.6,h=hs2(i,j+9),p=P(s,-11.35,0);B.flat.geo(SPH,p[0],g+h*h*(Y+1-g)+(1-h)*.6+h*1.2,p[2],[0x35561f,0x426a26,0x2c4a1b,0x507a2c][i%4],.35+hs2(i,3)*.25,.55+hs2(i,7)*.5,.8+hs2(i,5)*.6)}})}
 // 노면: 노란 빗금과 분홍 유도선
 {const ry=(x,z)=>{const r=nearRoad(x,z,e=>!e.el);return roadY(r.e,r.s)+.045},q=(a,b,w,c)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz),X=-dz/l*w/2,Z=dx/l*w/2,V=[[a[0]+X,a[1]+Z],[b[0]+X,b[1]+Z],[b[0]-X,b[1]-Z],[a[0]-X,a[1]-Z]].map(p=>[p[0],ry(...p),p[1]]);chunk(a[0],a[1]);B.mark.poly(V,[0,1,0],col(c),[[0,0],[1,0],[1,1],[0,1]])};
  later(-326,566,0,0,()=>{XF=null;const A=[-334,571.5],C=[-318,564.6];q(A,C,.16,0xe0b020);q([-334,573.4],[-318,566.5],.16,0xe0b020);for(let i=0;i<14;i++){const t=(i+.5)/14,x=lerp(A[0],C[0],t),z=lerp(A[1],C[1],t);q([x,z],[x+.9,z+1.5],.16,0xe0b020)}for(let i=0;i<6;i++)q([-346+i*4.6,575-i*.75],[-343.2+i*4.6,574.6-i*.75],.55,0xe07f95)})}
 // 남영역 잉어빵
 {const x=-289.5,z=580.8,y=hgt(x,z);lt(x,z,PI,()=>{st(0,0,0,2.6,.95,1.3,0xc8402e);st(0,.95,0,2.7,.08,1.4,0xd9dcdb);for(let k=0;k<9;k++)st(-.9+k%3*.35,1.03,-.3+(k/3|0)*.3,.26,.1,.14,0xb0702c);for(const q of[-1.25,1.25])st(q,0,-.6,.08,2.4,.08,0x8a9196);st(0,2.4,0,3,.12,2,0xe8a030)},y);setP(x,y,z,0);addCol(0,0,2.6,1.3,1.2);XF=null;tx(x,y+2.2,z-.98,2.6,.45,PI,tt('남영역 잉어빵','#c8402e'));STAL.push([x,z-1.9,'잉어빵 세 마리 (₩2,000, 체력 20)',2000,20])}
 // ── 용산기지 담장과 숲 ──
 {const X0=-121,X1=-62,Z0=480,Z1=636,T0=[];for(let x=X0;x<X1;x++)for(let z=Z0;z<Z1;z++){const k=gi(x,z);if(!GK[k]&&!occ[k])occ[k]=4}
  for(let z=Z0;z<Z1;z+=5){if(GK[gi(X0,z+2.5)])continue;const y=hgt(X0,z+2.5);setP(X0,y,z+2.5,PI/2);addCol(0,0,5,.4,3);XF=null;lt(X0,z+2.5,PI/2,()=>{B.bk.box(0,-1.5,0,5,4,.35,0x8a5a46);st(0,2.5,0,5,.18,.5,0xa09a8c);for(const h of[2.95,3.2])st(0,h,0,5,.03,.03,0x3a4046);st(-2.5,2.5,0,.06,.9,.06,0x3a4046)},y)}
  for(let i=0,n=0;i<1400&&n<(touch?70:210);i++){const x=lerp(X0+4,X1,hs2(i,61)),z=lerp(Z0,Z1,hs2(i,67));if(occ[gi(x,z)]!=4||occ[gi(x+3,z)]!=4||occ[gi(x-3,z)]!=4)continue;n++;tree(x,z,1+hs2(i,3)*.7,[0,1,3,0,2][i%5],0)}}
}
