/* ───────── 루프 ───────── */
const NT=touch?17:40,NP=touch?18:36,NK=touch?7:15;let chT=0;let last=0,frames=0,slow=0,miniT=0,popT=0;
function populate(){scan();const t=cars.filter(c=>c.role=='traffic');for(const c of[...cars]){const d=near(c);if(c===P.car||mis&&mis.cars.includes(c))continue;if(c.role=='traffic'&&(d>215||c.hp<=0&&d>60||c.y<WL+.6))rmCar(c);else if(c.role=='parked'&&d>215)park(c);else if(c.role=='left'&&d>150)rmCar(c);else if(c.role=='cop'&&(d>330||c.hp<=0&&d>45||c.y<WL+.6))rmCar(c)}
  if(t.length<NT)newTraffic(started?80:12);for(const p of peds)if(p.role=='walk'&&near(p)>125)placePed(p);if(peds.filter(p=>p.role=='walk').length>NP+6){const f=peds.filter(p=>p.role=='walk').sort((a,b)=>near(b)-near(a))[0];rmPed(f)}}
function sim(dt){DT=dt;clockT+=dt;tod=(tod+dt/(mis?150:30))%24;player(dt);
  for(const c of[...cars]){if(c.role=='traffic'||c.ai)aiDrive(c,dt);else if(c.role=='cop'){if(c.out){c.th=0;c.st=0;c.hb=true;c.sees=true}else copDrive(c,dt);if(c.hp<=0)c.sees=false}else if(c!==P.car){c.th=0;c.hb=c.role!='left'||abs(c.vf)<3}const n=dt>.02?2:1;for(let i=0;i<n;i++)carStep(c,dt/n)}
  carHits();for(const p of[...peds])pedStep(p,dt);if(started){police(dt);mission(dt)}slippers(dt);particles(dt);for(const c of cars)carDraw(c,dt);
  if((popT-=dt)<0){popT=.35;populate()}}
function frame(now){requestAnimationFrame(frame);let dt=(now-last)/1000;last=now;if(paused&&started)return;if(mg&&started){mgStep(clamp(dt,.001,.05));return}if(cutQ&&started){cutFrame(clamp(dt,.001,.05));return}if(cine&&started){cineStep(clamp(dt,.001,.05));return}if(started&&++frames>40){slow=lerp(slow,dt,.03);if(slow>.03&&dpr>.7&&frames%90==0){if(gfx.q==2&&dpr<=1){gfx.q=1;gx0=1e9;row('gq','그래픽','보통 (자동)')}else{dpr=max(.7,dpr*.82);size();if(dpr<.85)postOn=false;if(dpr<.8)sun.castShadow=false}slow=.02}}
  dt=clamp(dt,.001,.05);step(dt)}
function step(dt){dt=tscale(dt);sim(dt);if(cutQ||cine)return;rainStep(dt);fountain();light();camera(dt);if((chT-=dt)<0){chT=.3;for(const c of chunks)c.g.visible=hypot(c.x-cam.position.x,c.z-cam.position.z)<(c.r||FAR+130)}if(started){ui(dt);if((miniT-=dt)<0){miniT=.05;drawMap(miniG,380,1.55)}if(ac){engineSnd();music();score()}}syncInst();grassStep(dt);if(post&&postOn)post.draw(dt);else ren.render(scene,cam)}
scan();setGfx();
for(let i=0;i<NP;i++){const p=mkPed('walk',0,0,LOOKS[i%LOOKS.length]);placePed(p)}
for(let i=0;i<NK;i++){const c=mkCar(['sedan','hatch','suv','sedan','scooter','taxi','truck'][i%7],-80-i*8,-80,0);c.role='parked';park(c)}
for(let i=0;i<NT;i++)newTraffic(14);
const sv=load();if(sv){$('start').textContent='이어서 하기';$('fresh').hidden=false}
function begin(s){if(s&&Array.isArray(s.tok)){s={...s,max:Math.max(s.max|0,s.mi|0)}}if(s){S={mi:s.mi|0,max:s.max|0,debt:s.debt??2e8,tok:Array.isArray(s.tok)?s.tok:[],gun:s.gun,rt:s.rt,fin:s.fin,end:s.end||{}};P.wpn=S.gun?1:0;P.money=+s.money||0}started=true;paused=false;audio();$('title').hidden=true;$('hud').hidden=false;$('touch').hidden=!touch;$('radio').textContent=ST[radio];last=performance.now();P.h=cy=PL.start.h;if(s&&MIS[S.mi]){[P.x,P.z]=MIS[S.mi].at.p;P.x+=1;P.gy=hgt(P.x,P.z);scan()}
  if(!s)startM(0);else try{const p=cvs.requestPointerLock();if(!touch&&p&&p.catch)p.catch(()=>{})}catch{}}
$('start').onclick=()=>begin(load());$('fresh').onclick=()=>{try{localStorage.removeItem(SK)}catch{}begin(null)};
$('start').disabled=false;$('tled').textContent='긴급 퀵  강남 → 인천항  수수료 300만 원';
if(document.fonts)Promise.all([document.fonts.load('40px "Black Han Sans"','판도라한성시'+SIGNS.join('')),new Promise(r=>setTimeout(r,300))]).then(()=>{paintSigns();labels.forEach(l=>l.draw())}).catch(()=>{});
if(HQ){MAT.glow.mul=beamM.mul=1;fixT(scene)}
window.game={skip,opt,setOpt,play,outro,finale,cineStep,cutFrame,driveIn,get cine(){return cine},get stg(){return stg},grade,cinToggle,slowmo,set rain(v){rain=v},gfx,setGfx,POOLS,syncInst,follow,curveV,mkCar,carStep,rmCar,PL,LOC,TWR,shoot,strike,set heat(v){heat=v;wanted=floor(v)},advCut,mgPress,get cutQ(){return cutQ},get mg(){return mg},mgStep,get crew(){return crew},portrait,CAST,PLZ,LMK,MKX,MKZ,dRiv,dStr,ren,scene,cam,MIS,SP,E,ND,route,nearRoad,hgt,solid,off,inRiver,occ,set post(v){postOn=v},set cy(v){cy=v},set cp(v){cp=v},P,cars,peds,K,step,startM,enter,key,get mis(){return mis},get S(){return S},addHeat,set tod(v){tod=v},get wanted(){return wanted}};
requestAnimationFrame(t=>{last=t;frame(t)});
}
