
/* ───────── 버스와 정류장 사람들 ─────────
   중앙버스전용차로를 달리는 파랑·초록·빨강 버스. 정류장에서 뒷문으로 내리고, 줄 선 사람들이 앞문으로 한 명씩 카드를 찍고 탄다.
   BRT: 번호, 행선지, 차 색(간선 파랑, 지선 초록, 광역 빨강). BSAY: 말풍선 */
const BRT=[['271','홍대입구역',0x2a5fb0],['604','신촌',0x2a5fb0,'ebus'],['472','강남역',0x2a5fb0,'ebus'],['143','종로2가',0x2a5fb0],['7016','광화문',0x4a9a3f],['5714','이대입구',0x4a9a3f,'ebus'],['3412','잠실역',0x4a9a3f],['9401','서울역',0xc9352b,'dbus'],['M7106','광화문',0xc9352b,'dbus']],
 BRTX={mbus:[['마포09','홍대입구'],['관악02','한성대'],['종로11','삼청동']],tbus:[['관광','한성투어'],['전세','단풍놀이'],['통근','판도라전자']],gbus:[['6001','김포공항'],['6702','김포공항']]};
const BSAY={in:['삑— 승차입니다','삑— 환승입니다','삑— 잔액이 부족합니다','감사합니다'],out:['삑— 하차입니다','아저씨 내려요!','휴, 살았다'],wait:['곧 도착이라더니…','전광판은 3분째 1분 전','앉아서 가고 싶다','이번엔 타야 하는데','버스 온다! 카드 꺼내'],bus:['다음 차 타세요, 만차예요','뒤로 좀 들어가 주세요','꽉 잡으세요, 출발합니다','내리실 분 벨 눌러 주세요']};
const BLED=new Map(),ledM=(a,b)=>{const k=a+b;if(!BLED.has(k))BLED.set(k,new T.MeshBasicMaterial({map:tex(cv(256,64,g=>{g.fillStyle='#0d0f12';g.fillRect(0,0,256,64);g.textBaseline='middle';g.fillStyle='#ffb52e';g.font="700 44px 'Noto Sans KR','Noto Sans CJK KR',sans-serif";g.textAlign='left';g.fillText(a,8,35,b?112:240);if(b){g.fillStyle='#eaf2ff';g.font="700 30px 'Noto Sans KR','Noto Sans CJK KR',sans-serif";g.textAlign='right';g.fillText(b,250,35,124)}}))}));return BLED.get(k)};
const ledF=new T.PlaneGeometry(1.7,.4),ledS=new T.PlaneGeometry(1.3,.32),drG=new T.BoxGeometry(.05,1.95,1),drM=new T.MeshBasicMaterial({color:0xe9d9b0}),drE=new T.BoxGeometry(.06,1.95,.5);
// 번호판과, 정류장에서 열리는 문
function busFit(c,r){c.rt0=r;const add=(g,m,x,y,z,ry)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.rotation.y=ry;c.bd.add(q);return q};const sg=BODY[c.t].sg-.02;add(ledF,ledM(r[0],r[1]),0,sg,c.s.L/2+.03,0);add(ledS,ledM(r[0],''),0,sg,-c.s.L/2-.03,PI);add(ledS,ledM(r[0],''),-c.s.w/2-.03,sg-.1,c.s.L*.279,-PI/2);c.bdr=[[4.42,.95],[-.25,1.2]].map(([z,w])=>{const o=[add(drG,drM,-c.s.w/2-.005,1.42,z,0)];o[0].scale.z=w;for(const s of[-1,1])o.push(add(drE,CM_.trim||MAT.flat,-c.s.w/2-.05,1.42,z+s*(w/2+.2),0));for(const m of o)m.visible=false;return o})}
function newBus(lo=90){const c0=NR.filter(([e,,q])=>(e.bz||e.cz&&e.cz.length)&&q>lo&&q<205);if(!c0.length)return;const r=pick(BRT),c=mkCar(r[3]||'bus',2280,-1725,0,r[2]);c.drv='npc';for(let n=0;n<20;n++){const[e,s]=pick(c0),d=Math.random()<.5?1:-1,[x,z,p]=off(e,s,d*laneO(e,e.bz?0:e.n-1));if(s<e.j0+12||s>e.L-e.j1-12||cars.some(o=>o!==c&&hypot(o.x-x,o.z-z)<17))continue;Object.assign(c,{x,z,y:roadY(e,s),h:atan2(p.tx*d,p.tz*d),vx:p.tx*d*8,vz:p.tz*d*8,hp:c.s.hp,stuck:0,daze:0});setAI(c,e,d,s);c.ai.l=e.bz?0:e.n-1;c.ai.o=laneO(e,c.ai.l);busFit(c,r);return c}rmCar(c)}
// 정류장 자리: k번째 줄 선 자리, 앞문, 뒷문
const stopP=(z,s,o)=>off(z.e,z.s+z.d*s,z.d*((z.o||laneO(z.e,1))+o)),edgeO=z=>-min(3,z.e.lw-.25)/2;
const qSpot=(z,k)=>stopP(z,3.4-k*.95-(k>3?.4:0),edgeO(z)+.6+(k%5==3?.25:0));
function busWait(z,k){const[x,y]=qSpot(z,k),p=mkPed('bus',x,y,pick(LOOKS));p.bz=z;p.m='q';p.st='walk';p.h=faceL(z);p.sp=1.3+Math.random()*.4;return p}
const faceL=z=>{const a=stopP(z,0,0),b=stopP(z,0,-2);return atan2(b[0]-a[0],b[1]-a[1])};
const BPD=[];// 정류장 사람: 화면 밖에서만 나타나고 사라진다
let bsT=0;function busStops(dt){for(const p of[...peds])if(p.role=='bus'&&p.gone)rmPed(p);if((bsT-=dt)>0)return;bsT=.4;const nb=cars.filter(c=>BL[c.t]&&c.role=='traffic'&&!c.ns);if(nb.length<(touch?2:4))newBus(started?90:20);
 nsBus();btDraw(.4);for(const c of[...CBS,{z:NSZ},{z:CUR}])for(const z of c.z){const q=at(z.e,z.s),d=hypot(q.x-P.x,q.z-P.z);z.w=peds.filter(p=>p.role=='bus'&&p.bz===z&&p.m=='q');if(d>130){for(const p of peds.filter(p=>p.bz===z))rmPed(p);z.in=0;continue}if(d>105)continue;const n=touch?3:7;if(!z.in||d>40&&z.w.length<n-2&&!inEye(q.x,q.y+1,q.z,9,0)){z.in=1;z.w=z.w||[];while(z.w.length<n)z.w.push(busWait(z,z.w.length))}else if(z.w.length<n&&Math.random()<.12){/* 새 손님은 승강장 끝에서 걸어온다 */const p=busWait(z,0),[x,y]=stopP(z,-15.5,0);p.x=x;p.z=y;z.w.push(p)}if(z.w.length&&d<30&&Math.random()<.05)say3(pick(z.w),pick(BSAY.wait))}}
// 멈춘 버스: 문을 열고, 내린 뒤 태운다. 다 타면 출발
function busAtStop(c,z,dt){c.bt=(c.bt||0)+dt;c.dw=c.dw??floor(rr2(1,touch?2.5:4));if(c.bo==null){c.bo=0;c.bmax=floor(rr2(2,touch?3:6));if(near(c)<40)sfx.psd()}c.bdT=.3;
 const T0=c.bt;if(T0>.9&&c.dw>0&&(c.nx=(c.nx||0)-dt)<0){c.dw--;c.nx=.85;const[x,y]=stopP(z,-.25,edgeO(z)-.2);if(near(c)<100){const p=mkPed('bus',x,y,pick(LOOKS));p.bz=z;p.m='a';p.st='walk';p.sp=1.5+Math.random()*.5;p.h=faceL(z)+PI;p.ao=rr2(.2,1);if(Math.random()<.3)say3(p,pick(BSAY.out))}}
 const w=(z.w||[]).filter(p=>p.m=='q'&&p.st=='walk'),on=peds.some(p=>p.bz===z&&p.m=='b');if(T0>1.4&&c.bo<c.bmax&&!on&&w.length&&(c.cdb=(c.cdb||0)-dt)<0){const p=w[0];p.m='b';p.bus=c;c.bo++;c.cdb=.35;z.w=z.w.filter(o=>o!==p)}
 if(T0>5&&!on&&c.dw<=0&&(c.bo>=c.bmax||!w.length)||T0>15){if(w.length>1&&near(c)<30)say3(c,pick(BSAY.bus));c.bt=0;c.dw=c.bo=null;c.nx=0;return true}return false}
function busPed(p,dt){const z=p.bz;if(p.m=='q'){const k=max(0,(z.w||[]).indexOf(p)),[x,y]=qSpot(z,k),u=x-p.x,v=y-p.z,l=hypot(u,v);if(l>(p.sp0?.5:.16)){p.sp0=0;return[u,v,min(p.sp,max(.5,l*2))]}p.sp0=1;p.h+=ang(faceL(z)+sin(clockT*.3+x)*.35-p.h)*min(1,dt*4);return[0,0,0]}
 if(p.m=='b'){const b=p.bus;if(!cars.includes(b)||b.bt<=0||b.bt==null){p.m='q';return[0,0,0]}const[x,y]=stopP(z,4.35,edgeO(z)+.45),[a,c]=stopP(z,4.35,edgeO(z)-.75),r=p.dr1?[a,c]:[x,y],u=r[0]-p.x,v=r[1]-p.z,l=hypot(u,v);if(l<.28){if(p.dr1){if(near(p)<22){sfx.tap();if(Math.random()<.4)say3(b,pick(BSAY.in))}p.gone=true}p.dr1=1}return[u,v,1.7]}
 // 내린 사람: 승강장을 따라 걸어 끝에서 갈 길을 간다
 const s=p.a1?-15.6:-1.2,[x,y]=stopP(z,s,p.a1?p.ao:.5),u=x-p.x,v=y-p.z;if(hypot(u,v)<.4){if(!p.a1)p.a1=1;else if(near(p)>45||!inEye(p.x,p.fy||0,p.z,1,8)){p.gone=true}else return[0,0,0]}return[u,v,p.sp]}
function busDoors(c,dt){if(!c.bdr)return;const o=(c.bdT=(c.bdT||0)-dt)>0;if(o!==c.bdo){c.bdo=o;for(const a of c.bdr)for(const m of a)m.visible=o}}

// 남산순환 01번: 산 아래에서 정상까지 오르내리는 노란 버스. 가까이 있을 때만 다닌다
function nsBus(){const d=hypot(P.x-TWX,P.z-TWZ),l=cars.filter(c=>c.ns);if(d>380||indoor()){for(const c of l)if(c!==P.car)rmCar(c);return}if(l.length)return;
 for(const z of[NSZ[1],NSZ[0]])for(const s of[z.e.L*.5,z.e.L*.25,z.e.L*.75]){const o=laneO(z.e,0),[x,y,p]=off(z.e,s,o);if(hypot(x-P.x,y-P.z)<85||inEye(x,hgt(x,y)+1.5,y,5,0)||cars.some(c=>hypot(c.x-x,c.z-y)<17))continue;const c=mkCar('bus',x,y,atan2(p.tx,p.tz),0xf2c230);c.drv='npc';c.y=roadY(z.e,s);setAI(c,z.e,1,s);c.ai.l=0;c.ai.o=o;c.ns=1;busFit(c,['01','남산서울타워']);return}}
