/* ───────── 루프 ───────── */
const NT=touch?16:36,NP=touch?18:36,NK=touch?7:15;let chT=0,gT=0;let last=0,miniT=0,popT=0;
function populate(){scan();const t=cars.filter(c=>c.role=='traffic');for(const c of[...cars]){const d=near(c);if(c===P.car||mis&&mis.cars.includes(c))continue;if(c.role=='traffic'&&(d>215||c.hp<=0&&d>60||c.y<WL+.6))rmCar(c);else if(c.role=='parked'&&d>215)park(c);else if(c.role=='left'&&d>150)rmCar(c);else if(c.role=='cop'&&(d>330||c.hp<=0&&d>45||c.y<WL+.6))rmCar(c)}
  if(t.length<NT)newTraffic(started?80:12);for(const p of peds)if(p.role=='walk'&&!p.cz&&near(p)>125)placePed(p);if(peds.filter(p=>p.role=='walk'&&!p.cz).length>NP+6){const f=peds.filter(p=>p.role=='walk'&&!p.cz).sort((a,b)=>near(b)-near(a))[0];rmPed(f)}}
function sim(dt){DT=dt;clockT+=dt;tod=(tod+dt/(mis?150:30))%24;player(dt);
  for(const c of[...cars]){if(c.role=='traffic'||c.ai)aiDrive(c,dt);else if(c.role=='cop'){if(c.out){c.th=0;c.st=0;c.hb=true;c.sees=true}else copDrive(c,dt);if(c.hp<=0)c.sees=false}else if(c!==P.car){c.th=0;c.hb=c.role!='left'||abs(c.vf)<3}const n=dt>.02?2:1;for(let i=0;i<n;i++)carStep(c,dt/n)}
  carHits();for(const p of[...peds])pedStep(p,dt);if(started){police(dt);mission(dt)}slippers(dt);particles(dt);for(const c of cars)carDraw(c,dt);
  if((popT-=dt)<0){popT=.35;populate()}}
// 프레임이 떨어지면 해상도, 그래픽 단계, 후처리, 그림자 차례로 낮춘다. 낮춰도 빨라지지 않으면 되돌리고, 여유가 생기면 해상도를 올린다
const PF={n:0,s:.0167,lv:0,pre:0,bad:0,ok:0,base:1,cap:9,q:0};
function perf(dt){if(dt>.25||document.hidden)return;PF.s=lerp(PF.s,dt,.05);if(++PF.n<90)return;PF.n=0;const s=PF.s;
  if(PF.pre&&s>PF.pre*.96&&++PF.bad>1){PF.cap=max(0,PF.lv-2);PF.lv=PF.cap;PF.pre=0;PF.bad=0;return perfSet()}
  if(s>.0222&&PF.lv<min(6,PF.cap)){PF.pre=s;PF.lv++;PF.ok=0;return perfSet()}PF.pre=0;
  if(s<.0178&&PF.lv>0&&PF.lv<3&&++PF.ok>8){PF.ok=-24;PF.lv--;perfSet()}}
function perfSet(){const l=PF.lv;dpr=max(.6,PF.base*[1,.86,.74,.74,.64,.6,.6][l]);const q=l>2&&PF.q>1?PF.q-1:PF.q;if(q!=gfx.q){gfx.q=q;setQ()}if(l>4)postOn=false;else postOn=gfx.q>0;sun.castShadow=HQ&&gfx.q>0&&l<6;size()}
perf.reset=()=>{Object.assign(PF,{n:-60,s:.0167,lv:0,pre:0,bad:0,ok:0,cap:9,base:dpr,q:gfx.q})};
function frame(now){requestAnimationFrame(frame);let dt=(now-last)/1000;last=now;if(paused&&started)return;if(mg&&started){mgStep(clamp(dt,.001,.05));return}if(!started){menuFrame(clamp(dt,.001,.05));return}if(cutQ&&started){cutFrame(clamp(dt,.001,.05));return}if(cine&&started){cineStep(clamp(dt,.001,.05));return}if(started)perf(dt);
  dt=clamp(dt,.001,.05);step(dt)}
function step(dt){dt=tscale(dt);sim(dt);if(started){life(dt);action(dt);autoSave(dt)}moveCity(dt);staStep(dt);if(cutQ||cine)return;rainStep(dt);fountain();light();camera(dt);if(DTL)DTL.step();signStep();if(++gT%2==0)grow();if((chT-=dt)<0){chT=.3;cullChunks()}if(started){ui(dt);if((miniT-=dt)<0){miniT=.05;drawMap(miniG,380,1.55)}if(ac){engineSnd();music();score()}}syncInst();grassStep(dt);if(post&&postOn)post.draw(dt);else ren.render(scene,cam);if(snapQ&&shotM)takeSnap()}
lateOn=1;scan();setGfx();
for(let i=0;i<NP;i++){const p=mkPed('walk',0,0,LOOKS[i%LOOKS.length]);placePed(p)}
for(let i=0;i<NK;i++){const c=mkCar(['sedan','hatch','suv','gran','scooter','taxi','truck','ev','casp','gen','ioniq','mini','k5'][i%13],2200-i*8,-1725,0);c.role='parked';park(c)}
for(let i=0;i<NT;i++)newTraffic(14);
function begin(s,ch){if(started)return;endMenu();if(touch&&parent!==self)try{parent.full()}catch{}if(s)readS(s);started=true;paused=false;audio();$('hud').hidden=false;$('touch').hidden=!touch;$('radio').textContent=ST[radio];last=performance.now();P.h=cy=PL.start.h;if(s&&MIS[ch??S.mi]){[P.x,P.z]=MIS[ch??S.mi].at.p;P.x+=1;P.gy=hgt(P.x,P.z);scan()}
  if(ch!=null){if(ch>3)S.gun=1;startM(ch)}else if(!s)startM(0);else if(s.at)goBack(s.at);if(s)try{const p=cvs.requestPointerLock();if(!touch&&p&&p.catch)p.catch(()=>{})}catch{}}
$('load').hidden=true;showMenu(true);menuFrame.at=-1;menuScene(-1);
if(document.fonts)Promise.all([document.fonts.load('40px "Black Han Sans"','판도라한성시'+SIGNS.join('')),new Promise(r=>setTimeout(r,300))]).then(()=>{paintSigns();labels.forEach(l=>l.draw());for(const p of SGP)if(p.s){p.s.m=null;p.s=null}}).catch(()=>{});
if(HQ){MAT.glow.mul=beamM.mul=1;fixT(scene)}
window.game={SW,SLN,STN,ENT,swNext,swRoute,swLegs,linesAt,swEnter,swSet,swJump,swXfer,isUp,openFon,goOut,SGB,MSG,grow,sample(k,f){const n={villa:7,shop:7,grand:6,apt:4}[k],W={villa:15,shop:17,grand:36,apt:44}[k],H={villa:12,shop:24,grand:90,apt:66}[k],Y=700,X=P.x,Z=P.z;setP(X,Y,Z,0);B.walk.flat(0,0,10,W*n+60,60,0xb9b2a4,[[0,0],[80,0],[80,20],[0,20]]);for(let i=0;i<n;i++){seed=991+i*77+f*13;setP(X+(i-(n-1)/2)*W,Y,Z,i%2?.35:-.35);styK=i+(k=='grand'?f:0);k=='villa'?villa(11,10,12):k=='shop'?shop(13,12,18+i%3*3):k=='grand'?grand(24,20,84):aptHi(i%2?34:20,11,60);XF=null}styK=null;flush();return[X,Y,Z,W*n,H]},KTX,staStep,BOATS,RAILS,moveCity,LATER,chunks,PIERS,deckAt,terr,PF,perf,save,saveSlot,loadSlot,slot,snapAt,pause,get ev(){return ev},evGo,get bst(){return bst},set bst(v){bst=v},stunt,AIR,air,airIn,airOut,RM,DOORS,STP,ENT,SUB,BUSK,CROWD,STAL,goIn,goOut,lifeUse,wear,pick2,tourFly,get inR(){return inR},get use(){return use},drawMap,LL,guOf,openFon,closeFon,go2,dial,setWay,startShot,endShot,flip,threads,get way(){return way},get fon(){return fon},get photos(){return photos},snap(){snapQ=1},get food(){return food},get ring(){return ring},set ringT(v){ringT=v},dent,carDraw,leave,menuFrame,openPan,get menuBike(){return mBike},skip,opt,setOpt,play,outro,finale,cineStep,cutFrame,driveIn,get cine(){return cine},get stg(){return stg},grade,cinToggle,slowmo,set rain(v){rain=v},gfx,setGfx,POOLS,syncInst,follow,curveV,mkCar,carStep,rmCar,PL,LOC,TWR,shoot,strike,set heat(v){heat=v;wanted=floor(v)},advCut,mgPress,get cutQ(){return cutQ},get mg(){return mg},mgStep,get crew(){return crew},portrait,CAST,PLZ,LMK,MKX,MKZ,dRiv,dStr,ren,scene,cam,MIS,SP,E,ND,at,route,nearRoad,hgt,solid,off,inRiver,occ,set post(v){postOn=v},set cy(v){cy=v},set cp(v){cp=v},P,cars,peds,K,step,startM,enter,key,get mis(){return mis},get S(){return S},addHeat,set tod(v){tod=v},get wanted(){return wanted}};
requestAnimationFrame(t=>{last=t;frame(t)});
}
