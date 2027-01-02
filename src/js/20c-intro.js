/* ───────── 인트로 ─────────
   시작하기를 누르면 나오는 1분짜리 예고편. 이어할 때는 짧게. 아무 키나 누르면 바로 게임으로 간다.
   장면은 모두 게임 안에서 찍는다. 한 줄 = [초, 하는 일]. 장면은 음악(music/epic.mp3, tools/sfx/score.py가 만든다)의 마디 IB에 맞춰 바뀐다 */
IN=null;const IB=2.397,INE=18*IB,INL=INE+4.6;
const inTx=(t,c='',s)=>{const e=$('intx');e.className=c;e.textContent='';if(t){if(s)e.append(mel('small','',s));e.append(mel('b','',t))}};
const inCd=(k,a,b,lf)=>{const e=$('incd');e.className='';e.textContent='';if(k==null)return;const m=mel('img'),d=mel('div','',b);m.src=$('mart').querySelectorAll('img')[k].src;m.alt='';d.prepend(mel('small','',a));e.append(m,d);void e.offsetWidth;e.className='on'+(lf?' lf':'')};
const inFl=()=>{const f=$('infl');f.className='';void f.offsetWidth;f.className='on'};
const IART={};{const l=[...$('mart').querySelectorAll('img')].map(i=>i.dataset.k);for(const k of['duo','boss','gun'])IART[k]=max(0,l.indexOf(k))}
/* 촬영용 차들: 길 e를 따라 정해진 빠르기로 달린다. 차 = [차, 가로 자리, 앞뒤 차이] */
let RIG=null;const RGC={};
const rgMk=()=>{const mk=(k,t,n,c)=>{RGC[k]=Array.from({length:n},()=>{const o=mkCar(t,P.x,P.z,0,c);o.role='show';o.drv='npc';o.g.visible=false;return o})};mk('bike','scooter',1);RGC.bike[0].drv=null;mk('cop','cop',touch?2:3);mk('boss','boss',touch?2:3,0x141416);mk('heli','heli',1,0xb23a2e)};
const rgHide=()=>{for(const k in RGC)for(const c of RGC[k]){c.y=-400;c.chase=0;c.g.visible=c.bm.visible=false;noNpc(c)}RIG=null};
const rgOff=()=>{for(const k in RGC){for(const c of RGC[k])rmCar(c);delete RGC[k]}RIG=null};
function rig(e,s,v,l){rgHide();RIG={e,s,v,l};rgStep(0)}
function rgStep(dt){const R=RIG;if(!R)return;R.s+=R.v*dt;const{e}=R;for(const[c,o,d]of R.l){const[x,z,p]=off(e,R.s+d,o+sin(R.s*.02+d)*.25);c.x=x;c.z=z;c.h=atan2(p.tx,p.tz);c.vf=R.v;c.y=hgt(x,z,roadY(e,clamp(R.s+d,0,e.L))+2);P.x=x;P.z=z;P.gy=c.y}
 const h=atan2(P.x-off(e,R.s-9,0)[0],P.z-off(e,R.s-9,0)[1]);for(const c of[...cars])if(c.role=='traffic'&&near(c)<170&&c.ai&&c.ai.e===e&&cos(c.h-R.l[0][0].h)>0)rmCar(c);
 for(const[c]of R.l){carDraw(c,dt);c.g.visible=true;if(c.bike){seat(P.b,c);P.b.g.visible=true}}}
// 달리는 차 기준 카메라: 앞(f) 왼쪽(l) 높이(y)
const rgCam=(c,f,l,y,F,L,Y,fov,tilt)=>{const S=sin(c.h),Q=cos(c.h),q=(a,b,h)=>[c.x+S*a+Q*b,c.y+h,c.z+Q*a-S*b];camTo(q(f,l,y),q(F,L,Y),fov,tilt)};
const shk=(t,a)=>[sin(t*31)*a,sin(t*23+1)*a];
// 장면 하나를 연다: 자리, 시각, 비, 카메라(초, 0~1)
function inSc(x,z,t,rn,d,f,me){IN.blk=0;IN.me=me;inTx('');inCd();rgHide();P.x=x;P.z=z;P.gy=hgt(x,z);P.y=0;tod=t;rain=rainT=rn;lensW=rn*.85;envT=0;chT=0;mFade=0;scan();for(const c of[...cars])if(c.role=='traffic'&&near(c)>215)rmCar(c);for(let i=0;i<(touch?4:9);i++)populate();const t0=IN.t;mShot=()=>{const u=IN.t-t0;f(u,min(1,u/d))};grade.key=null;grade.df=0}
const mv=(a,b,e)=>a.map((v,i)=>lerp(v,b[i],e)),io=t=>t*t*(3-2*t);
const pan=(x,z,t,rn,d,p0,p1,l0,l1,f0,f1)=>()=>inSc(x,z,t,rn,d,(u,e)=>{const k=lerp(e,io(e),.5);camTo(mv(p0,p1,k),mv(l0,l1,k),lerp(f0,f1,k))});
const RDJ=()=>E.find(e=>e.nm=='올림픽로'&&e.L>500)||E[0],RDB=()=>E.find(e=>e.nm=='반포대교'&&e.L>400)||E[0];
const rdSh=(rd,s,v,t,rn,d,l,f)=>()=>{const e=rd();const[x,z]=off(e,s,0);inSc(x,z,t,rn,d,f,1);rig(e,s,v,l().map(([c,o,a])=>[c,o,a]))};
const C_=(k,i=0)=>RGC[k][min(i,RGC[k].length-1)];
const SH={
 han:pan(-300,1330,6.45,0,2*IB,[-470,7,1330],[-235,44,1322],[-110,14,1385],[59,80,337],46,40),
 gwh:pan(-164,-300,8.3,0,2*IB,[SQX,2.2,-212],[SQX,44,-262],[SQX,16,-345],[SQX,22,-560],50,44),
 yeo:pan(-1000,1000,17.5,0,2*IB,[-820,10,930],[-905,58,905],[-1060,70,1180],[-1110,105,1170],50,44),
 lot:()=>inSc(2300,1430,16.8,0,2*IB,(u,e)=>{tod=16.8+e**1.4*5;if((IN.ev=(IN.ev||0)+1)%24==0)envT=0;camTo([lerp(2215,2260,e),lerp(70,104,e),lerp(1255,1275,e)],[2520,lerp(120,138,e),1436],lerp(50,42,e))}),
 // 비 오는 밤, 오토바이 옆에 선 주인공
 hero:k=>()=>{const e=RDJ(),q=spot(e,e.L*.45,1),c=C_('bike'),S=sin(q.h),Q=cos(q.h);inSc(q.x,q.z,22.2,1,IB,(u,v)=>{const b=P.b,hx=q.x,hz=q.z,hy=hgt(hx,hz);c.x=q.c[0]+Q*-.2;c.z=q.c[1]+S*.2;c.h=q.h;c.vf=0;c.y=hgt(c.x,c.z);carDraw(c,0);c.g.visible=true;b.g.scale.setScalar(1);b.g.position.set(hx,hy,hz);b.g.rotation.set(0,q.h+.5,0);pose(b,0,DT);b.g.visible=true;
   const w=(f,l,y)=>[hx+S*f+Q*l,hy+y,hz+Q*f-S*l];k?camTo(w(lerp(3.1,2.1,v),lerp(1.1,.7,v),1.5),w(0,0,1.56),lerp(34,27,v)):camTo(w(lerp(-6.5,-4.6,io(v)),lerp(1.2,.8,v),lerp(.5,1.9,io(v))),w(16,3,lerp(4,5,v)),46);grade.df=k?1:.3},1)},
 front:rdSh(RDJ,150,21,22.4,1,IB,()=>[[C_('bike'),2.6,0]],(u,e)=>{const[a,b]=shk(u,.02);rgCam(C_('bike'),lerp(8.5,3.6,io(e)),.9+a,.75+b,0,0,1.05,lerp(38,46,e),.03)}),
 side:rdSh(RDJ,215,24,22.4,1,IB,()=>[[C_('bike'),2.6,0]],(u,e)=>{const[a,b]=shk(u,.02);rgCam(C_('bike'),lerp(-2.4,.6,e),2.5+a,.5+b,lerp(.3,1.2,e),0,.8,58,-.05)}),
 cops:rdSh(RDJ,60,27,22.6,.5,IB,()=>RGC.cop.map((c,i)=>[c,[2.2,5.6,3.6][i],-i*8.5])
  ,(u,e)=>{const c=C_('cop'),g=RIG.e,p=off(g,60+27*IB*.62,g.hw+1);camTo([p[0],hgt(p[0],p[1],c.y+2)+.7,p[1]],[c.x,c.y+.9,c.z],lerp(30,48,e),.03)}),
 boss:rdSh(RDJ,120,15,22.6,0,IB,()=>RGC.boss.map((c,i)=>[c,[3.2,5.8,1.2][i],[0,-5,-9][i]]),(u,e)=>rgCam(C_('boss'),lerp(15,9,e),-1.6,.55,0,-.4,1,lerp(26,30,e),-.02)),
 heli:()=>inSc(-900,1060,21.3,0,IB,(u,e)=>{const c=C_('heli'),a=-900+u*26;c.x=a;c.z=1010;c.h=PI/2;c.y=78;c.st=.25;c.th=.5;c.vf=26;carDraw(c,DT);c.g.visible=true;camTo([a+lerp(17,11,e),74.5,1010-lerp(13,9,e)],[a-2,80,1012],44,.05)}),
 chase:rdSh(RDJ,210,24,22.7,.6,IB,()=>[[C_('bike'),3.4,0],...RGC.cop.map((c,i)=>[c,[2,5.4,3.6][i],[-13,-17,-25][i]])],(u,e)=>{const[a,b]=shk(u,.03);rgCam(C_('bike'),lerp(13,8,e),.5+a,1.1+b,-4,0,1,lerp(24,30,e))}),
 bridge:rdSh(RDB,120,27,20.9,0,IB,()=>[[C_('bike'),3.2,0]],(u,e)=>rgCam(C_('bike'),lerp(-34,-13,io(e)),lerp(-30,-8,io(e)),lerp(36,7,io(e)),22,0,1,46,.04)),
 face:rdSh(RDJ,300,24,22.7,1,IB,()=>[[C_('bike'),3,0]],(u,e)=>{const[a,b]=shk(u,.008);rgCam(C_('bike'),lerp(2.5,1.75,e),.45+a,1.62+b,0,0,1.5,lerp(32,24,e));grade.df=1}),
 // 로고 뒤의 도시: 남산 위를 천천히 돈다
 city:()=>{inSc(TWX,TWZ,20.8,0,12,(u,e)=>{const a=2.5+u*.035;camTo([TWX+sin(a)*330,150+u*4,TWZ+cos(a)*330],[TWX,96+u*2,TWZ],52)})}};
const inLg=()=>{SH.city();inTx('');inCd();$('inlg').className='on';inFl()},bk=(t,c)=>()=>{IN.blk=1;inCd();rgHide();inTx(t,c)};
const ILONG=()=>[[0,bk('')],[1.2,()=>{SH.han();mFade=1}],[1.9,()=>inTx('천만 명이 사는 도시','ep')],[2*IB,()=>{SH.gwh();inTx('육백 년을 버틴 도시','ep')}],[4*IB,()=>{SH.yeo();inTx('돈이 흐르는 도시','ep')}],[6*IB,()=>{SH.lot();inTx('잠들지 않는 도시','ep')}],
  [8*IB,()=>{SH.hero(0)();inTx('그리고 빚 2억 원을 진 배달 기사','ep')}],[9*IB,()=>{SH.hero(1)();inTx('오늘 밤, 가방 하나를 맡았다','ep')}],
  [10*IB,()=>{SH.front();inFl();inTx('강도현','pl','배달 기사')}],[11*IB,()=>SH.side()],[12*IB,()=>{SH.cops();inFl()}],[13*IB,()=>{SH.boss();inCd(IART.boss,'가방을 노리는 자','구도심 보스',1)}],[14*IB,()=>{SH.heli();inFl();inCd(IART.gun,'돈이면 뭐든 한다','용병대장')}],[15*IB,()=>SH.chase()],[16*IB,()=>{SH.bridge();inFl()}],[17*IB,()=>SH.face()],
  [INE,bk('')],[INE+.25,bk('이 가방','big')],[INE+1.25,bk('절대','big')],[INE+2.25,bk('열지','big')],[INE+3.25,bk('마','big')],[INE+4.2,bk('')],[INL,inLg],[INL+9.6,()=>{IN.out=1}],[INL+11,()=>introEnd()]],
 // 이어할 때: 절정 한 마디 전부터. 장면 네 개와 지금 할 임무, 로고
 ISHORT=s=>{const m=MIS[s.mi|0],n=m?[m.n,'pl',`${(s.mi|0)+1}번째 임무`]:['자유 행동','pl'];return[[0,bk('다시, 한성시','ep')],[IB,()=>{SH.front();inFl()}],[2*IB,()=>{SH.bridge();inTx(...n)}],[3*IB,()=>{SH.chase();inTx(...n)}],[4*IB,()=>{if(IN.m){IN.m();IN.m=bgIntro(INL)}inLg()}],[4*IB+4.6,()=>{IN.out=1}],[4*IB+5.6,()=>introEnd()]]};
// 음악 파일을 못 읽었을 때 대신 내는 소리: 낮은 현, 북. 로고에서 크게 한 번 친다
function inSong(L,hit){if(!ac||mute)return;const o=IN.g=ac.createGain();o.gain.value=.9;o.connect(mast);const t0=ac.currentTime+.06,Q=IB/4;
  for(let b=0;b*IB<hit-4;b++){const r=[55,55,43.65,49][b%4],T=t0+b*IB,k=min(1,.35+b*.07);note(r,T,IB*1.1,.2*k,'sawtooth',180+b*35,o);note(r*1.5,T,IB*1.1,.08*k,'sawtooth',400+b*30,o);note(r/2,T,IB,.24*k,'sine',200,o);note(46,T,1.2,.6*k,'sine',140,o);noise(T,.5,.3*k,300,'lowpass',o);if(b>9)for(let q=0;q<8;q++){noise(T+q*Q/2,.09,.12,1600,'bandpass',o);if(q%2==0)note(52,T+q*Q/2,.25,.4,'sine',160,o)}}
  if(hit>40)for(let i=0;i<4;i++){note(41,t0+INE+.25+i,.9,.8,'sine',140,o);noise(t0+INE+.25+i,.6,.4,900,'lowpass',o)}
  note(36,t0+hit,2.6,.9,'sine',120,o);noise(t0+hit,1.6,.45,800,'lowpass',o);for(const f of[110,164.8,220,277.2,329.6])note(f,t0+hit,4,.09,'sawtooth',1500,o)}
function introGo(s,o){if(IN)return;audio();const l=o?IOPEN():s?ISHORT(s):ILONG();IN={s,l,o,i:0,t:0,blk:1};$('menu').hidden=true;$('intro').hidden=false;$('inlg').className='';inTx('');inCd();rgMk();rgHide();if(!(IN.m=bgIntro(o?6*IB:s?9*IB:0)))inSong(0,o?5*IB:s?4*IB:INL)}
function introEnd(){if(!IN)return;const{s,g,m,o}=IN;IN=null;if(m)m();if(g){g.gain.setTargetAtTime(0,ac.currentTime,.12);setTimeout(()=>g.disconnect(),900)}rgOff();P.b.g.scale.setScalar(1);P.b.g.rotation.set(0,0,0);P.b.gt=null;if(P.b.hel)P.b.hel.visible=false;$('intro').hidden=true;inCd();inTx('');mShot=null;if(o){rain=rainT=0;menuScene(-1);$('menu').hidden=false;$('start').focus({preventScroll:true});return}begin(s,null,1)}
function introFrame(dt){if(IN.m&&ac.state=='running'){const t=ac.currentTime;IN.t+=max(0,t-(IN.a??t));IN.a=t}else IN.t+=min(dt,.1);while(IN&&IN.i<IN.l.length&&IN.t>=IN.l[IN.i][0])IN.l[IN.i++][1]();if(!IN)return;
  if(!IN.blk){if((popT-=dt)<0){popT=.35;populate()}ambient(dt);P.b.g.visible=false;rgStep(dt);if(mShot)mShot();drawFilm(dt)}mFade=IN.blk?1:IN.out?min(1,mFade+1.1*dt):clamp(mFade-1.6*dt,0,1);$('fade').style.opacity=mFade}
for(const n of['pointerdown','keydown'])addEventListener(n,e=>{if(!IN||IN.t<.4)return;if(e.type=='keydown'&&(e.repeat||e.key=='Tab'||e.ctrlKey||e.metaKey||e.altKey))return;e.preventDefault();e.stopImmediatePropagation();introEnd()},true);
/* 접속 오프닝: 화면을 한 번 누르면(그래야 브라우저가 소리를 허락한다) 15초 영상 뒤에 메뉴가 열린다 */
Object.assign(SH,{
 gate:()=>{const o=lmO('숭례문',IB,62,13,10,{v:.3,f0:46,f1:38}),[x,z]=lmP('숭례문');inSc(x,z,20.4,0,IB,u=>{if(!o.k){o.k=1;o.in()}o.f(min(1,u/IB))})},
 river:pan(-700,1120,20.4,0,IB,[-610,9,1085],[-690,20,1085],[-1000,62,1180],[-1040,80,1180],46,40),
 // 차들이 빛줄기처럼 흐르는 밤거리
 rush:()=>{const e=E.filter(e=>e.nm=='강남대로').sort((a,b)=>b.L-a.L)[0]||E[0],s=e.L*.5,[x,z,p]=off(e,s,0),y=roadY(e,s);inSc(x,z,20.8,0,IB,(u,v)=>{for(let i=0;i<3;i++)ambient(DT);camTo([x-p.tx*lerp(44,26,v),y+lerp(9,6,v),z-p.tz*lerp(44,26,v)],[x+p.tx*60,y+10,z+p.tz*60],lerp(54,46,v))})},
 peak:()=>{const[x,z]=lmP('63빌딩');inSc(x+60,z+40,19.1,0,IB/2,(u,e)=>{const a=.9+e*.3;camTo([x+sin(a)*lerp(130,95,e),lerp(250,225,e),z+cos(a)*lerp(130,95,e)],[x,195,z],44)})},
 dusk:pan(SQX,-240,18.9,0,IB/2,[SQX+26,26,-262],[SQX+10,20,-278],[SQX,14,-345],[SQX,16,-345],46,40),
 crown:()=>{const[x,z]=lmP('롯데월드타워');inSc(x-90,z-60,20.3,0,6,(u,e)=>{const a=3.9+u*.05;camTo([x+sin(a)*260,250+u*6,z+cos(a)*260],[x,265+u*3,z],54)})}});
const IOPEN=()=>[[0,bk('당신이 배달하는 것은','ep')],[IB,()=>{SH.gate();inTx('물건인가','ep')}],[2*IB,()=>{SH.river();inTx('비밀인가','ep')}],[3*IB,()=>SH.rush()],[4*IB,()=>{SH.peak();inFl()}],[4.5*IB,()=>SH.dusk()],[5*IB,()=>{SH.crown();$('inlg').className='on';inFl()}],[5*IB+3.4,()=>{IN.out=1}],[5*IB+4.4,()=>introEnd()]];
function openGate(){$('menu').hidden=true;const g=$('gate');g.firstChild.src=$('inlg').firstChild.src;g.hidden=false;const go=e=>{if(e.type=='keydown'&&(e.repeat||e.key=='Tab'||e.ctrlKey||e.metaKey||e.altKey))return;e.preventDefault();e.stopImmediatePropagation();for(const n of['pointerup','keydown'])removeEventListener(n,go,true);g.hidden=true;introGo(0,1)};for(const n of['pointerup','keydown'])addEventListener(n,go,true)}
