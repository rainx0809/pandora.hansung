/* ═════ 홍대입구역 앞 양화로 ═════  (07-buildings.js의 블록이 이어진다)
   동교동삼거리에서 합정 쪽으로 본 거리. 건물의 차례, 층수는 실제를 따르고(오픈스트리트맵 © 기여자, ODbL) 모양은 사용자가 준 사진을 보고 만들었다.
   남동쪽: 모퉁이 상가, 스타박스 상가, AK, LC타워 (그 뒤는 07-c-hongdae.js의 와이즈파쿠부터)
   북서쪽: 벽돌 병원, 3번 출구와 경의선숲길 어귀, 홍익인간 오피스텔부터 L8 호텔 너머까지. 그 뒤로 동교동 골목 한 줄
   (u, v): 07-c-hongdae.js와 같은 축. u + 가 합정 쪽, v + 가 홍익대 쪽 */
{const H=ND.hdi,TX=-.761,TZ=.649,NX=.649,NZ=.761,RN=atan2(NX,NZ),P=(u,v)=>[H.x+u*TX+v*NX,H.z+u*TZ+v*NZ],
  e1=E.find(e=>e.nm=='양화로'&&e.a===H),e0=E.find(e=>e.nm=='양화로'&&e.b===H),yh=E.find(e=>e.nm=='연희로'&&(e.a===H||e.b===H)),
  GL=0xa9b2b9,ST0=0xb7b1a6,DK=0x2c3034,F=(...a)=>B.flat.box(...a),
  // 벽에 붙는 유리 상자 (윗면 난간 없이)
  gls=(m,x,y,z,w,h,d,c)=>{B[m].noF=1;B[m].box(x,y,z,w,h,d,c,0,12);B[m].noF=0},
  // 입체 글자 간판. 지금 기준점에서 (x, 높이, z)에 ry만큼 돌려 단다
  sign=(t,x,y,z,w,c,ry=0)=>{const[m,n]=xw(x,z);BIG.push([m,XF.y+y,n,atan2(XF.s,XF.c)+ry,t,c,w])},
  scr=(x,y,z,w,h,i,ry=0)=>sub(x,z,ry,()=>{F(0,y-.3,-.15,w+.6,h+.6,.3,0x16181c);B.media.wall(0,y,.03,w,h,0,(i%4)*0x400000+0x20ff20+i*37,[[0,0],[w/8,0],[w/8,h/8],[0,h/8]])}),
  front=(w,z,y=.15,h=3.9)=>{const n=max(2,Math.round(w/4.4));for(let i=0;i<n;i++)B.sf.wall(-w/2+(i+.5)*w/n,y,z,w/n-.3,h,0,0xffffff,sUV([0,5,4,2][i%4]));for(let i=0;i<=n;i++)F(-w/2+i*w/n,y,z+.05,.3,h,.3,DK)},
  brd=n=>BRD.findIndex(b=>b[0].startsWith(n)),
  // 길가 자리를 잡고 later로 짓는다. fn은 멀리서 지을 때, now는 간판과 문처럼 바로 놓는 것
  seat=(e,s0,side,w,d,fn,now,gap=2)=>{const at2=s=>{const[x,z,p]=off(e,s,side*(e.hw+e.sw+gap+d/2));return[s,x,z,atan2(p.tz*side,-p.tx*side)]},q=[0,1,-1,2,-2,3,-3].map(k=>at2(s0+k)).find(q=>free(q[1],q[2],w,d,q[3]));
   if(!q){console.warn('홍대입구 자리 없음',e.nm,s0);return 0}const[s,x,z,ry]=q,y=roadY(e,s)+.12;claim(x,z,w,d,ry);level(x,z,w,d,ry,y);later(x,z,ry,y,()=>{F(0,-6,0,w,6.05,d,0x8d867b);fn(w,d);B.glow.flat(0,.2,d/2+3,w+4,10,0xffe2b0)});if(now){setP(x,y,z,ry);now(w,d);XF=null}return[x,z,ry,y]};
 // ── 보도 포장: 북서쪽 앞줄과 뒷골목 아래 맨땅, 남동쪽 AK 앞 광장 ──
 {const own=(x,z)=>{const q=gi(x,z);return!GK[q]&&!occ[q]},pv=(x,z,ry,y,l,c)=>{level(x,z,l,l,ry,y);setP(x,y,z,ry);B.walk.flat(0,.1,0,l+.04,l+.04,c,[[0,0],[l/4,0],[l/4,l/4],[0,l/4]]);XF=null},
   all=(x,z,r)=>[[0,0],[r,r],[r,-r],[-r,r],[-r,-r],[r,0],[-r,0],[0,r],[0,-r]].every(([a,b])=>own(x+a,z+b)),
   cell=(pt,ry,a,b,c)=>{const[x,z,y]=pt(a,b,0);if(all(x,z,3.4))pv(x,z,ry,y,6,c);else for(const i of[-2,0,2])for(const j of[-2,0,2]){const[X,Z,Y]=pt(a+i,b+j);if(own(X,Z))pv(X,Z,ry,Y,2,c)}};
  for(let s=-3;s<232;s+=6)for(let o=20;o<66;o+=6)cell((s,o)=>{const[x,z]=off(e1,max(0,s),o),p=at(e1,max(0,s)),k=min(0,s);return[x+k*p.tx,z+k*p.tz,roadY(e1,clamp(s,0,e1.L))+.02]},RN,s,o,0xa39d92);
  for(let u=-34;u<22;u+=6)for(let v=15;v<56;v+=6)cell((u,v)=>[...P(u,v),H.y+.14],RN,u,v,0xaaa498)}

 // ═══ 남동쪽 ═══
 // 길게 이어진 창 띠를 두른 타일 상가 (모퉁이와 스타박스 건물)
 const ribbon=(w,d,fl,c,o={})=>{const h=4.6+(fl-1)*3.5;F(0,0,-.1,w,h,d-.2,c);for(const q of[[0,d/2,w,0],[w/2,0,d,PI/2],[-w/2,0,d,-PI/2],[0,-d/2,w,PI]])sub(q[0],q[1],q[3],()=>{const W=q[2];
    for(let f=1;f<fl;f++){const y=4.6+(f-1)*3.5+1,n=max(3,Math.round((W-1.4)/1.7));pane(0,y,.06,W-1.4,1.9,0,0x3a5468);for(let i=0;i<=n;i++)F(-(W-1.4)/2+i*(W-1.4)/n,y,.08,.09,1.9,.12,0xd5dadb);for(const g of[y-.1,y+1.9])F(0,g,.1,W-1.2,.12,.22,0xd0cabf);if(!touch)for(let j=1;j<3;j++)dt(0,y+1.9+j*.5,.03,W-.1,.04,.05,0x8d877c)}
    if(!touch)for(let i=1;i<W/1.5;i++)dt(-W/2+i*1.5,4.5,.03,.04,h-4.5,.05,0x938d82)});
   F(0,h,0,w+.3,.5,d+.2,0xcac4b8);for(const s of[-1,1]){F(s*w/2,h+.5,0,.12,.9,d,0x8d9296);F(0,h+.5,s*d/2,w,.9,.12,0x8d9296)}F(-w*.2,h+.5,-d*.15,w*.34,2.6,d*.36,0xa9a69d);for(let i=0;i<5;i++)F(w*.1+i*.8,h+.5,d*.2,.09,3.2+hs2(i,w)*1.5,.09,0xc9cfd2);F(w*.28,h+.5,-d*.2,1.8,1.5,1.2,0xc3c8ca);addCol(0,0,w,d,h+1);front(w-.4,d/2+.05);return h};
 // 모퉁이: 24시간 나무 그늘 카페
 seat(e0,e0.L-53.5,-1,17,12,(w,d)=>{ribbon(w,d,5,0xb2aca0);F(0,4.1,d/2+.55,w,.3,1.2,DK);B.neon.box(0,4.02,d/2+1.1,w-.4,.07,.07,0xffd37a);for(let i=0;i<4;i++)brSq(brd(['나이스키','카카와','다보여','비비큐'][i]),w/2-.5,5.4+i*2.3,d/2+.95,1.7)},
  (w,d)=>{sign('24 ALWAYS OPEN',-3,6.6,d/2+.35,6,'#ffd21f');sign('각자나무 카페',2.5,5.2,d/2+.45,6.4,'#ffffff');door('pc',-4,d/2+1.3);nameP('24시 각자나무',3.2,d/2+.4)});
 // 스타박스가 있는 병원 건물
 seat(e0,e0.L-36,-1,15.5,11,(w,d)=>{const h=ribbon(w,d,5,0xbab4a8);F(0,3.6,d/2+.3,w,.5,.7,0xe9e6df);gls('glassB',0,4.5,d/2+.15,w-1.2,2.9,.5,0xb7c8c6);brSign(brd('스타박스'),0,7.3,d/2+.62,9,1.15);F(0,11.3,d/2+.2,w,1.35,.4,0x26282b);for(let i=0;i<4;i++)brSq(brd(['베스킨','다보여','유마이너스','꽁차'][i]),-w/2+.3,6+i*2.5,d/2+.95,1.7);doorway(d);F(-w*.3,h+.5,d/2-1,5,1.7,.25,0x1d3f8f)},
  (w,d)=>{sign('봄눈피우네 의원',0,11.95,d/2+.5,9,'#f2e2c0');sign('하이모자 가발',-.5,17.4,d/2+.35,8,'#f4f4f2');door('cafe',0,d/2+1.3);nameP(DN.cafe,3.2,d/2+.75,DC.cafe)});
 // AK: 다섯 층 쇼핑몰 위로 회백색 판을 두른 탑. 삼거리 쪽 옆면은 어긋난 발코니, 길 쪽은 유리
 {const W=24,D=29,[x,z]=P(22,21+D/2),ry=RN+PI,Y=roadY(e1,22)+.12,TH=70,PH=21;level(x,z,W+2,D+2,ry,Y);claim(x,z,W,D,ry);
  later(x,z,ry,Y,()=>{const f=D/2,C2=0xa9b6c1,C3=0x8f9ca7;F(0,-6,0,W,6.05,D,0x8d867b);
   // 기단
   F(0,0,-.3,W,PH,D-.6,GL);for(let i=0;i<=16;i++)F(-W/2+i*W/16,9,f-.15,.28,PH-9,.5,0xc3cbd1);gls('glassB',0,5.6,f-.2,W-.8,3.4,.7,0x9fb4c2);F(0,5,f+1.1,W+.4,.5,3.4,DK);B.neon.box(0,4.92,f+2.75,W,.08,.08,0xffffff);front(W-1,f+.06,.15,4.7);F(0,PH,0,W+.5,.7,D,0xc3cbd1);
   for(const s of[-1,1])for(let j=0;j<6;j++){F(s*(W/2+.05),2.6+j*3.1,-.3,.12,.12,D-1,C3);if(j)for(let i=0;i<5;i++){if(s<0&&i>2&&j>1)continue;fw(s*(W/2+.05),3.4+j*3.1,-f+3.4+i*5.2,3.4,1.2,s*PI/2,3,C3,0)}}
   // 모퉁이 위 상자: 큰 화면과 이름
   F(-5.2,8.6,f+.7,13.4,15.4,2.6,0xe6eaec);scr(-5.2,9.6,f+2.2,11.4,9,1);scr(-W/2-.2,9.6,f-6.2,10,9,2,-PI/2);
   // 탑: 안쪽 몸통
   const w=21,d=22,z0=-2,y0=PH+.7,h=TH-y0;F(.6,y0,z0,w,h,d,C2);
   for(let y=y0+2.9;y<TH;y+=2.9){F(.6,y,z0,w+.12,.07,d+.12,C3)}
   // 길 쪽 유리벽
   gls('glassB',1.6,y0,z0+d/2+.25,w-3.4,h-1.6,.9,0x8fb0c8);for(let i=0;i<=11;i++)F(1.6-(w-3.4)/2+i*(w-3.4)/11,y0,z0+d/2+.78,.13,h-1.4,.22,0xe3e9ec);for(let y=y0+2.9;y<TH-1;y+=2.9)F(1.6,y,z0+d/2+.76,w-3.4,.34,.16,0xdde4e8);
   // 옆면: 세로로 파인 어두운 줄과 어긋난 발코니
   for(const s of[-1,1]){const X=.6+s*w/2;gls('glass',X,y0,z0+3.4,.5,h-1,3.2,0x6f8596);F(X+s*.1,y0,z0+1.5,.6,h,.35,0xdde4e8);F(X+s*.1,y0,z0+5.3,.6,h,.35,0xdde4e8);
    let k=0;for(let y=y0+3;y<TH-5;y+=5.8,k++){const Z=z0+(k%2?-3.2:-4.6);F(X+s*.02,y,Z,.3,2.3,7.4,0x1f262c);F(X+s*.75,y-.45,Z,1.7,.5,7.8,0xe3e8eb);B.flat.poly([[X+s*1.6,y+.05,Z-3.9],[X+s*1.6,y+1.05,Z-3.9],[X+s*1.6,y+1.05,Z+3.9],[X+s*1.6,y+.05,Z+3.9]],[s,0,0],col(0x6c7a84));for(let i=0;i<3;i++)fw(X+s*.19,y+.2,Z-2.3+i*2.3,1.7,1.8,s*PI/2,1,DK,(i+k)%3==0);B.neon.box(X+s*.8,y-.5,Z,1.2,.05,6.6,0xffe9c0)}
    for(let y=y0+4;y<TH-3;y+=5.8)for(let i=0;i<2;i++)if(hs2(y,i+s*3)<.7)F(X+s*.06,y,z0+7+i*2,.14,.55,1.5,0x33434e)}
   for(let y=y0+1.2;y<TH-2;y+=2.9)for(let i=0;i<4;i++)fw(.6-w/2+2.8+i*5.2,y,z0-d/2-.02,3,1.3,PI,2,C3,(floor(y)+i)%4==0);
   // 꼭대기
   F(.6,TH,z0,w+.5,1.1,d+.5,0xdde4e8);F(.6,TH+1.1,z0-2,w*.7,4.2,d*.55,0xb2bdc6);for(let i=0;i<7;i++)F(.6-w*.3+i*w*.1,TH+1.1,z0+6.5,.16,2.6,.16,0x8d979e);B.blink.box(5,TH+5.4,z0-2,.5,1,.5,0xff3a2a);for(let i=0;i<6;i++)B.flat.geo(SPH,-9+i*3.6,PH+1.3,f-2.2,LWR.gn[i%3],1,1,.9);
   B.glow.flat(-3,.2,f+6,34,16,0xfff0cf);addCol(0,0,W,D,PH+1);addCol(.6,z0,w,d,TH)});
  setP(x,Y,z,ry);const f=D/2;sign('AK PLAJA',-5.2,21.4,f+2.3,11,'#33383d');sign('AK PLAJA',-W/2-.35,20.3,f-6.2,9.5,'#33383d',-PI/2);sign('AK& 홍대',1.6,TH-3.2,f-3.2,13,'#ffffff');sign('홀리데이 아웃',-10.3,TH-3.4,-5.6,11,'#2f6bff',-PI/2);sign('AK PLAJA',0,18.5,-f-.3,12,'#33383d',PI);
  nameP('경의선 · 공항철도 홍대입구역',5.9,f+2.95,'#0f7a9a');door('wear',-6,f+1.6);XF=null;LMK.push(['AK플라쟈 홍대',x,z]);CROWD.push({x:P(14,17)[0],z:P(14,17)[1],s:sin(RN),c:cos(RN),a:9,b:1.2,n:9})}
 // LC타워: 좁고 높은 콘크리트 판과 영화관
 {const W=10.4,D=22,[x,z]=P(40.2,20.4+D/2),ry=RN+PI,Y=roadY(e1,40)+.12,TH=58;level(x,z,W+1,D+1,ry,Y);claim(x,z,W,D,ry);
  later(x,z,ry,Y,()=>{const f=D/2;F(0,-6,0,W,6.05,D,0x8d867b);F(-.9,0,0,W-1.8,TH,D,0xb5ada3);F(W/2-1,0,-.6,2,TH+3.5,D-1.2,0x6f6b68);for(let y=5;y<TH+3;y+=.9)dt(W/2-1,y,f-1.15,2.05,.12,.12,0x3f3d3c);
   gls('glassB',-.9,5,f+.05,W-3,20,.5,0x8fa9b4);for(let i=0;i<=4;i++)F(-.9-(W-3)/2+i*(W-3)/4,5,f+.35,.14,20,.2,0xd5dadb);for(let y=8;y<25;y+=3.2)F(-.9,y,f+.33,W-3,.3,.16,0xd5dadb);
   // 삼거리 쪽 넓은 벽의 마름모 무늬
   const X=-W/2-.02;for(let i=0;i<6;i++){const a=f-4-(i%2)*4.4,b=TH-20-i*4.6,r=1.9;B.flat.poly([[X,b-r*1.5,a],[X,b,a+r],[X,b+r*1.5,a],[X,b,a-r]],[-1,0,0],col(i%3?0xc9c2b8:0x9d958b))}for(let y=6;y<TH-4;y+=3.2)fw(X,y,-f+3,2.6,1.3,-PI/2,2,DK,0);for(let y=6;y<TH-4;y+=3.2){fw(-.9,y,-f-.02,5,1.4,PI,3,DK,0);fw(W/2+.02,y,-4,7,1.4,PI/2,4,DK,0)}
   for(let y=29;y<TH-12;y+=3.2)fw(-.9,y,f+.02,W-4,1.7,0,4,DK,floor(y)%3==0);F(0,TH,0,W,1,D,0x8d867c);F(0,TH+1,-3,6,3,7,0x8d9296);front(W-.6,f+.06,.15,4.4);F(0,4.7,f+1,W,.4,2.2,DK);B.neon.box(0,4.6,f+2,W-.4,.07,.07,0xff5a4a);addCol(0,0,W,D,TH)});
  setP(x,Y,z,ry);const f=D/2;sign('LC TOWER',-.9,TH-4,f+.3,7.6,'#3a3634');sign('CGB',-.9,TH-8,f+.35,6.4,'#e0262e');sign('LC TOWER',-W/2-.3,TH-4,f-5.5,8.5,'#3a3634',-PI/2);sign('CGB',-W/2-.35,TH-8.4,f-5.5,7,'#e0262e',-PI/2);nameP('CGB 홍대',5.4,f+2.2,'#c4161c');XF=null}

 // ═══ 북서쪽 ═══
 // 지하철 출입구: 유리 난간과 지붕
 const exit=(n,x,z,ry,y)=>{free(x,z,4.4,8,ry,1);setP(x,y,z,ry);for(const s of[-1,1]){B.glass.box(s*1.5,.1,0,.12,1.35,5.6,0xb8d0d4,0,12);F(s*1.5,1.42,0,.16,.1,5.6,0xc9cfd2);for(const q of[-2.4,2.6])F(s*1.5,.1,q,.14,3,.14,0xb9bfc3)}F(0,3,.3,3.6,.2,6.6,0xd9dcdd);F(0,.13,.2,2.7,.05,5.2,0x15181a);for(let i=0;i<6;i++)F(0,.15,2.4-i*.8,2.6,.05,.3,0x6d7174);B.neon.box(0,2.95,.3,2.6,.05,5,0xf2f8ff);nameP('홍대입구역 '+n,3.1,3.72,'#00a44a');addCol(0,-1,3.4,4.6,3);XF=null};
 exit('4',...P(6.4,25.4),RN+PI,H.y+.14);
 // 벽돌 병원: 가로 골이 진 잿빛 벽돌 이층
 seat(e1,4,1,11.5,12,(w,d)=>{const h=9,c=0x77685f;B.brick.noF=1;B.brick.box(0,0,0,w,h,d,0xb39a8c,0,12);B.brick.noF=0;for(const q of[[0,d/2,w,0],[w/2,0,d,PI/2],[-w/2,0,d,-PI/2],[0,-d/2,w,PI]])sub(q[0],q[1],q[3],()=>{F(0,4.3,.05,q[2]+.1,h-4.3,.2,c);if(!touch)for(let y=4.6;y<h;y+=.34)dt(0,y,.17,q[2],.1,.06,0x5d5049);for(let i=0;i<3;i++){F((i-1)*q[2]*.3,5.3,.2,.9,2.5,.1,0x2b3238);F((i-1)*q[2]*.3+.5,5.2,.3,.14,2.7,.4,0x9a8a7e)}});
   F(0,h,0,w+.3,.4,d+.3,0x5d5049);front(w-.3,d/2+.18,.12,3.6);F(0,3.8,d/2+.4,w,.45,.7,0x3a322e);F(-w/2+2.2,.2,d/2+1.1,.3,6.6,1.5,0x1d4f9f);B.neon.box(-w/2+2.2,6.9,d/2+1.1,.34,.08,1.5,0xffffff);brSq(brd('올리브올드'),w/2-.3,4.4,d/2+1,1.5);F(-w*.2,h+.4,-1,3,1.6,3,0x8d9296);addCol(0,0,w,d,h)},
  (w,d)=>{sign('프렌드닥터 내과',0,8,d/2+.4,9,'#e9edf2');sign('프렌드닥터 내과',w/2+.4,8,0,9,'#e9edf2',PI/2);sign('밝은약국',0,4.9,d/2+.5,4.5,'#ff4a5a')});
 {const[x,z]=off(e1,13.6,e1.hw+e1.sw+4.8);exit('3',x,z,RN,roadY(e1,13.6)+.1)}
 // 홍익인간 오피스텔: 베이지 돌벽, 붉은 벽돌 줄, 청록 유리 모서리, 비스듬한 지붕 갓
 seat(e1,30,1,24,16.5,(w,d)=>{const h=50,be=0xc6b8a0,rd=0xa85a44,gr=0x6fa79c,f=d/2;F(0,0,0,w-3,h,d-.6,be);
   for(const s of[-1,1])for(const t of[-1,1]){const H1=t>0?h-3:h-6;gls('glassB',s*(w/2-2.2),5,t*(f-2.2),4.4,H1-5,4.4,gr);for(let y=5;y<=H1;y+=1.6)F(s*(w/2-2.2),y,t*(f-2.2),4.6,.16,4.6,0x9cc0b6);F(s*(w/2-2.2),H1,t*(f-2.2),4.8,.6,4.8,0x5b7f78)}
   // 길 쪽과 뒤쪽: 네모 창이 바둑판으로
   for(const t of[0,PI])sub(0,t?-f+.3:f-.3,t,()=>{const n=7,W=w-9.2;for(let y=5.4;y<h-2;y+=3.1)for(let i=0;i<n;i++)fw(-W/2+(i+.5)*W/n,y,.02,W/n-.75,1.9,0,1,0x6a6259,(floor(y)*3+i*5)%7==0);for(let i=0;i<=n;i++)F(-W/2+i*W/n,5,.15,.42,h-5,.4,be);for(let y=4.9;y<h;y+=3.1)F(0,y,.1,W,.35,.3,0xb7a991)});
   // 옆면: 돌벽 가운데 붉은 줄과 층마다 난간 창
   for(const s of[-1,1])sub(s*(w/2-1.5),0,s*PI/2,()=>{F(0,0,.3,8.4,h+1.5,.9,be);F(0,4,.5,3.9,h+1,1,rd);for(let y=5.4;y<h-1;y+=3.1){fw(0,y,1.02,2.9,2,0,2,DK,floor(y)%5==0);F(0,y-.25,1.35,3.2,.16,.7,0xd6cbb8);for(let i=0;i<7;i++)dt(-1.4+i*.47,y-.1,1.66,.05,.85,.05,0x3a3f43);dt(0,y+.75,1.66,3,.07,.07,0x3a3f43)}
     if(!touch)for(let y=4;y<h;y+=3.1)for(const q of[-1,1])dt(q*3.1,y,.77,2.2,.05,.05,0xa89a84)});
   // 붉은 벽돌 승강기탑과 비스듬한 지붕 갓, 첨탑
   F(0,h,0,w-3,.9,d-.6,0xb7a991);F(0,h,-1,7,8,7,rd);for(const s of[-1,1])F(s*3.6,h,-1,.5,8.5,7.4,be);B.flat.poly([[-7,h+6.6,5],[7,h+9.8,5],[7,h+9.8,-6],[-7,h+6.6,-6]],[-.2,1,0],col(0x8d9aa0));B.flat.poly([[-7,h+6.2,5],[7,h+9.4,5],[7,h+9.4,-6],[-7,h+6.2,-6]],[.2,-1,0],col(0x6c777d));B.flat.poly([[-7,h+6.2,5],[7,h+9.4,5],[7,h+9.8,5],[-7,h+6.6,5]],[0,0,1],col(0xdfe4e6));B.flat.geo(new T.CylinderGeometry(.06,.35,11,8),0,h+13,-1,0xc9cfd2);B.blink.box(0,h+18.6,-1,.4,.8,.4,0xff3a2a);
   // 아래 상가
   F(0,4.3,f+.4,w,.55,1.7,0x8d7c68);front(w-1,f+.1,.12,4);for(let i=0;i<5;i++){const q=brd(['올리브올드','이디냐','CUU','버거퀸','교모문고'][i]);brSign(q,-w/2+2.9+i*4.55,5,f+.75,4.1,1.3)}
   scr(w/2+.1,6,f-4.2,6.5,9.5,3,PI/2);addCol(0,0,w,d,h)},
  (w,d)=>{sign('효송 홍익인간',w/2+.1,47.6,0,9.5,'#2f6bff',PI/2);sign('효송 홍익인간',0,47.4,d/2+.4,12,'#2f6bff');sign('홍익인간',-w/2-.1,47.6,0,7.5,'#2f6bff',-PI/2);door('conv',0,d/2+1.3)});
 // 그다음부터: [거리, 너비, 깊이, 높이, 이름, 글자색, 모양]
 const tile=(c,g)=>(w,d,h)=>{B.conc.noF=1;B.conc.box(0,4.6,0,w,h-4.6,d,c,0,12);B.conc.noF=0;F(0,0,0,w-.2,4.6,d-.4,0x6f675d);gls('glassB',w*.24,7,d/2,w*.36,h-9,1.5,g);for(let y=7;y<h-2;y+=3)F(w*.24,y,d/2,w*.36+.2,.22,1.7,0xe3e6e4);for(const s of[-1,1])F(s*w/2,4.6,0,.5,h-3.6,d+.4,0xd3cdc0);for(let y=10.6;y<h;y+=9)F(0,y,0,w+.3,.35,d+.3,0xd3cdc0);F(0,h,0,w+.6,1.1,d+.6,0xcbc5b8);F(-w*.15,h+1.1,-d*.15,w*.5,3.6,d*.45,0xa39e94);F(0,4.4,d/2+.7,w,.35,1.6,DK);front(w-.5,d/2+.06);addCol(0,0,w,d,h);brSign(brP('s'),-w*.2,5,d/2+.3,w*.5,1.4)},
  curt=(c,m)=>(w,d,h)=>{gls('glassB',0,5,0,w-.4,h-5,d-.4,c);const n=Math.round(w/1.5),k=Math.round(d/1.8);for(let i=0;i<=n;i++)for(const s of[-1,1])F(-w/2+.2+i*(w-.4)/n,5,s*(d/2-.15),.12,h-5,.32,m);for(let i=1;i<k;i++)for(const s of[-1,1])F(s*(w/2-.15),5,-d/2+i*d/k,.32,h-5,.12,m);for(let y=5;y<h;y+=3.2)F(0,y,0,w,.5,d,m);F(0,0,0,w-.6,5,d-.8,0x4b5054);F(0,h,0,w+.3,1.3,d+.3,m);F(w*.1,h+1.3,-d*.1,w*.5,3.4,d*.5,0x8d9296);F(0,4.6,d/2+.8,w,.4,2,DK);B.neon.box(0,4.55,d/2+1.7,w-.5,.06,.06,0xffffff);front(w-.9,d/2-.3,.12,4.2);addCol(0,0,w,d,h)},
  hotel=(w,d,h)=>{F(0,0,0,w,h,d,0x33363b);for(const t of[0,PI])sub(0,t?-d/2:d/2,t,()=>{const n=8;for(let y=9;y<h-4;y+=3.1)for(let i=0;i<n;i++){const x=-w/2+(i+.5)*w/n;fw(x,y,.03,w/n-.7,2.1,0,1,0x8d8a80,(floor(y)+i*3)%5==0);if((i*7+floor(y/3.1)*3)%11==0)F(x,y-.3,.1,w/n-.1,2.8,.22,0xf2b92a)}});for(const s of[-1,1])for(let y=9;y<h-4;y+=3.1)for(let i=0;i<4;i++)fw(s*(w/2+.02),y,-d/2+2.4+i*3.7,1.7,1.9,s*PI/2,1,0x8d8a80,0);gls('glassB',0,.1,d/2+.3,w-1,7.4,.8,0xc9d6d2);F(0,7.6,d/2+1.2,w+.3,.6,3.2,0xf2b92a);gls('glassB',0,h,0,w-2,4,d-3,0xbcd0d8);F(0,h+4,0,w-.5,.6,d-1.5,0x23262a);B.neon.box(0,h+.1,d/2-.9,w-1,.12,.12,0xffc94a);front(w-2,d/2+.75,.12,4);addCol(0,0,w,d,h+4)},
  low=(w,d,h)=>{shop(w,d,h,{k:1})},
  LN=[[49.5,12,15,58,'마젤란','#ffffff',tile(0xd8cdb8,0x9fc0c8)],[63,13,15,18,'사성플라쟈','#2f6bff',curt(0xa9c4d6,0xe3e7e9)],[76.6,10.5,15,52,'뇽협은행','#ffd83a',curt(0x7f9fb4,0xb9c1c6)],[90.4,13.5,13.5,44,'춘전빌딩','#ffffff',tile(0xbcb4a8,0x8fb0b8)],[105.6,13.5,15,62,'파라다이스뗄','#ffffff',tile(0xcfa98c,0x86aeb0)],
   // 143에서 171까지는 카센터(07-buildings.js의 garage)
   [128,18,15,62,'L8 HOTEL','#ffc94a',hotel],[180.5,14,15,58,'서교타워','#ffffff',tile(0xe0dacd,0x93b6c4)],[196,13,15,18,'','',low],[210,12,15,38,'KTB산업은행','#0a46c8',curt(0xa5bccb,0xcfd4d6)],[224,12,14,42,'','',null]];
 for(const[s,w,d,h,n,c,k]of LN)seat(e1,s,1,w,d,(w,d)=>k?k(w,d,h):grand(w-1,d-1,h),n&&((w,d)=>{sign(n,0,h-3.2,d/2+.5,min(w*.86,11),c);sign(n,w/2+.45,h-3.2,0,9,c,PI/2)}));

 // ── 동교동 골목: 앞줄 뒤를 나란히 지나는 좁은 길 ──
 {const A=17,Z=226,O=50,h=2.5,q=(s,o,y)=>{const[x,z]=off(e1,s,o);return[x,roadY(e1,s)+y,z]},R=(s0,s1,o0,o1,y,c,m='flat')=>{for(let s=s0;s<s1;s+=6){const t=min(s1,s+6),a=q(s,o0,y);chunk(a[0],a[2]);B[m].poly([a,q(t,o0,y),q(t,o1,y),q(s,o1,y)],[0,1,0],col(c),[[s/4,o0/4],[t/4,o0/4],[t/4,o1/4],[s/4,o1/4]])}};
  const keep=(s0,s1,o0,o1)=>{for(let s=s0;s<=s1;s+=.9)for(let o=o0;o<=o1;o+=.9){const[x,z]=off(e1,s,o),k=gi(x,z);if(!occ[k])occ[k]=3}};
  R(A,Z,O-h,O+h,.16,0x3a3c3f);for(const o of[O-h+.25,O+h-.25])R(A,Z,o-.07,o+.07,.2,0xe9e2d2);R(113.6,117.4,e1.hw+e1.sw,O-h,.16,0x3a3c3f);keep(A,Z,O-h,O+h);keep(113.6,117.4,19,O-h);
  for(const[side,o0]of[[-1,O-h-.5],[1,O+h+.5]]){let s=A+1,i=0;while(s<Z-7){const w=[9.5,8,11,7.5][(i*3+(side>0?1:0))%4],d=side<0?10:[10.5,12,9][i%3],m=s+w/2,[x,z,p]=off(e1,m,o0+side*d/2),ry=atan2(p.tz*side,-p.tx*side),y=roadY(e1,m)+.1;i++;
    if(!free(x,z,w,d,ry)){s+=1.5;continue}claim(x,z,w,d,ry);level(x,z,w,d,ry,y);const H1=3*[3,2,4,5,3,4][i%6];later(x,z,ry,y,()=>{shop(w-.3,d,H1,{k:1})});s+=w+.3}}
  for(let s=A+5;s<Z;s+=17){const a=q(s,O,0);setP(...a,RN);bulbsY(s);XF=null}
  function bulbsY(s){for(let i=0;i<=8;i++){const t=i/8;B.neon.box(lerp(-1.5,1.5,t),5.6-sin(t*PI)*.7,lerp(-h,h,t),.14,.17,.14,[0xffe2a0,0xffc46a,0xffe2a0,0xff8a5a][i%4])}}
  const[cx,cz]=off(e1,70,O);CROWD.push({x:cx,z:cz,s:sin(RN),c:cos(RN),a:34,b:1.4,n:10})}

 // ── 연남동 경의선숲길: 3번 출구 옆에서 북서쪽으로 ──
 {const a=[H.x-30,H.z-34],b=[H.x-96,H.z-178],ry=atan2(b[0]-a[0],b[1]-a[1]),L=hypot(b[0]-a[0],b[1]-a[1]),n=8,l=L/n,pt=i=>{const t=(i+.5)/n;return[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]};
  // 겹치는 칸끼리 서로 막지 않게 빈자리를 먼저 모두 살핀다
  const ok=[...Array(n).keys()].map(i=>!!free(...pt(i),16,l-1,ry));
  for(let i=0;i<n;i++){if(!ok[i])continue;const[x,z]=pt(i);free(x,z,17,l+.6,ry,1);const y=hgt(x,z);level(x,z,16,l+1,ry,y);setP(x,y,z,ry);F(0,-3,0,17,3.1,l+.2,0x9d978b);B.flat.flat(0,.14,0,16.4,l+.2,0x6f9a4a);B.walk.flat(3.4,.17,0,3.4,l+.2,0xc4b39a,[[0,0],[1,0],[1,l/4],[0,l/4]]);B.paint.flat(-2.4,.17,0,1.8,l+.2,0x4f8a94);for(const s of[-1,1])dt(-2.4+s*1.05,.1,0,.3,.22,l+.2,0x8f887b);bench(6,l*.2,-PI/2);for(let k=0;k<3;k++)F(-6+k*.9,.16,-l*.2+k*1.7,1.3,.04,1.3,[0xd8432f,0x3a7fc0,0xe0c23a][k]);if(!i)nameP('연남동 경의선숲길',2.4,l*-.45,'#3a6a4a');XF=null;
   for(const s of[-1,1])for(const q of[-.3,.25])tree(x+cos(ry)*s*7+sin(ry)*l*q,z-sin(ry)*s*7+cos(ry)*l*q,1.05,s>0?1:0);if(i%2)CROWD.push({x,z,s:sin(ry),c:cos(ry),a:6,b:l*.8,n:7});if(i==3)LMK.push(['연남동 경의선숲길',x,z])}}
 // ── 경의선 책거리: AK 뒤로 이어지는 옛 철길 공원 ──
 {const U=13.5,V0=54,l=12,W0=11,ry=atan2(-NZ,NX),y=H.y+.1,N=[];for(let i=0;i<9;i++){const[x,z]=P(U,V0+l*(i+.5));if(!free(x,z,l-.5,W0,ry))break;N.push([x,z])}
  N.forEach(([x,z],i)=>{free(x,z,l,W0+1,ry,1);level(x,z,l+1,W0+1,ry,y);setP(x,y,z,ry);B.walk.flat(0,.13,0,l+.05,W0+1,0xb59a80,[[0,0],[3,0],[3,3],[0,3]]);for(const s of[-1,1])F(0,.12,s*.72,l,.12,.1,0x6f6a66);for(let k=0;k<5;k++)dt(-l/2+1.2+k*2.4,.1,0,.3,.1,2.2,0x5a4636);
   // 객차처럼 생긴 책방과 책 더미
   if(i%2==0){const c=[0xc2503a,0x3a7a8a,0xd0a040,0x4a7a4a,0x8a4a7a][i/2];box(0,.1,-3.7,7,3,3.2,c);for(const q of[-1,1])box(q*3.3,.1,-2.05,.3,3,.1,0xe4ded0);B.lit.wall(0,.5,-2.07,5.4,2,0,0xffffff,lUV(0));box(0,3.1,-3.7,7.3,.2,3.6,0x3a3f43);addCol(0,-3.7,7,3.2,3)}
   else{for(let k=0;k<4;k++)box(k*.08,.1+k*.42,3.8,2.2-k*.2,.4,1.5,[0xd8432f,0xe9dcc0,0x2f6f9a,0xe0a53a][(k+i)%4],k*.18);addCol(0,3.8,2.2,1.6,1.8);bench(-3.6,4.6,PI)}if(i==1)nameP('경의선 책거리',3.4,-4.6,'#3a6a4a');XF=null;
   for(const s of[-1,1])tree(x+cos(ry)*5*(i%2?1:-1)+sin(ry)*s*5,z-sin(ry)*5*(i%2?1:-1)+cos(ry)*s*5,.9,i%2?1:0,0)});
  if(N.length){const m=N[N.length>>1];LMK.push(['경의선 책거리',...m]);CROWD.push({x:m[0],z:m[1],s:sin(ry),c:cos(ry),a:l*N.length*.42,b:2.6,n:12})}}

 // ── 노면 색깔 유도선: 합정 쪽에서 와서 연희로로 좌회전하는 차로를 분홍으로, 삼거리를 지나는 쪽은 초록으로 ──
 {const line=(Q,c)=>{const p=[];for(let i=0;i<=40;i++){const t=i/40,a=(1-t)**3,b=3*t*(1-t)**2,d=3*t*t*(1-t),e=t**3;p.push([0,1].map(k=>Q[0][k]*a+Q[1][k]*b+Q[2][k]*d+Q[3][k]*e))}for(let i=0;i<40;i++){if(i%4==3)continue;const[x0,z0]=p[i],[x1,z1]=p[i+1],L=hypot(x1-x0,z1-z0),n=[-(z1-z0)/L*.19,(x1-x0)/L*.19],v=(x,z,s)=>[x+n[0]*s,hgt(x+n[0]*s,z+n[1]*s)+.06,z+n[1]*s];chunk(x0,z0);B.mark.poly([v(x0,z0,-1),v(x1,z1,-1),v(x1,z1,1),v(x0,z0,1)],[0,1,0],col(c))}},
   P2=(e,s,o)=>off(e,s,o).slice(0,2),F1=yh.a===H,yS=d=>F1?d:yh.L-d,lw=e1.lw;
  line([P2(e1,40,-(.3+lw*1.5)),P2(e1,12,-(.3+lw*1.5)),P2(yh,yS(6),(F1?1:-1)*2.6),P2(yh,yS(26),(F1?1:-1)*2.6)],0xe88aa4);
  line([P2(e1,40,-(.3+lw*2.5)),P2(e1,10,-(.3+lw*2.5)),P2(e0,e0.L-10,-(.3+lw*2.5)),P2(e0,e0.L-38,-(.3+lw*2.5))],0x5fb483)}
}
