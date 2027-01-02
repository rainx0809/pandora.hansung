/* ───────── 부스터, 묘기, 거리 사건 ─────────
   부스터(Shift)는 달리면 조금씩, 아슬아슬하게 스치거나 드리프트하거나 날아오르면 크게 찬다.
   묘기는 4초 안에 이어 가면 배수가 오르고, 세게 부딪히면 끊긴다. */
let bst=.6,bstF=0,bstOn=false,cmb=0,cmbT=0,stnT=0,drf=0,airT=0,lhp=0,lcar=null,lnT=0;
function stunt(n,pay,b){cmb=cmbT>0?min(5,cmb+1):1;cmbT=4;const w=Math.round(pay*cmb/100)*100;P.money+=w;bst=min(1,bst+b);const e=$('stn');e.hidden=true;void e.offsetWidth;e.hidden=false;e.children[0].textContent=n+(cmb>1?` ×${cmb}`:'');e.children[1].textContent='+'+won(w);stnT=1.5;sfx.tick()}
function action(dt){const c=P.car,H=hgt;if((stnT-=dt)<0)$('stn').hidden=true;if((cmbT-=dt)<0)cmb=0;
  if(c!==lcar){lcar=c;lhp=c?c.hp:0;drf=airT=0}
  const ok=c&&!c.rot&&c.hp>0&&!(P.en>0)&&!(P.down>0),key=K.ShiftLeft||K.ShiftRight||K.KeyB,S=c?sin(c.h):0,Q=c?cos(c.h):0;
  if(ok){const hit=lhp-c.hp;lhp=c.hp;if(hit>4){cmb=0;cmbT=0;for(const o of cars)o.nm=0;drf=0}
    const was=bstOn;bstOn=!!key&&bst>(was?0:.08)&&c.th>=0&&c.y<H(c.x,c.z)+.3;
    if(bstOn){bst=max(0,bst-dt*.3);if(!was){sfx.swish();shake=max(shake,.12)}if(c.vf<c.s.max*1.08){const a=(c.bike?8:11)*dt;c.vx+=S*a;c.vz+=Q*a}
      if(Math.random()<dt*40)for(const s of c.bike?[0]:[-1,1])puff(c.x-S*(c.s.L/2+.1)+Q*s*.5,.35,c.z-Q*(c.s.L/2+.1)-S*s*.5,Math.random()<.5?0x7fd0ff:0xffb347,.32,-S*3+c.vx*.7,.3,-Q*3+c.vz*.7)}
    else bst=min(1,bst+dt*(abs(c.vf)>8?.035:.012));
    // 드리프트
    if(c.slip>1.4&&abs(c.vf)>8&&abs(c.w||0)>.35)drf+=dt;else{if(drf>.6)stunt('드리프트',min(4000,drf*900),min(.4,drf*.2));drf=0}
    // 공중
    if(c.y>H(c.x,c.z)+.5)airT+=dt;else{if(airT>.45)stunt('날아오르기',min(6000,airT*1800),.3);airT=0}
    // 아슬아슬하게 스치기
    if(c.vf>12)for(const o of cars){if(o===c||o.rot||abs(o.x-c.x)+abs(o.z-c.z)>14)continue;const u=o.x-c.x,v=o.z-c.z,f=u*S+v*Q,k=abs(cos(o.h-c.h)),l=abs(u*Q-v*S)-(c.s.w+o.s.w*k+o.s.L*sqrt(max(0,1-k*k)))/2,rv=hypot(o.vx-c.vx,o.vz-c.vz);
      if(l<.85&&l>-.1&&abs(f)<2&&rv>11&&!(o.nc>clockT)&&!o.nm)o.nm=clockT+.35;else if(o.nm&&clockT>o.nm){o.nm=0;o.nc=clockT+5;stunt('아슬아슬',400,.14)}}
  }else{bstOn=false;drf=airT=0}
  bstF=lerp(bstF,bstOn?1:0,1-exp(-(bstOn?7:4)*dt));
  // 속도선
  const v=c&&!c.rot?abs(c.vf):0,o=opt.cin&&!cinV?clamp((v-24)/16,0,.45)+bstF*.55:0;$('lines').style.opacity=o.toFixed(2);if(o>.02&&(lnT-=dt)<0){lnT=.05;$('lines').style.setProperty('--a',(Math.random()*360|0)+'deg')}
  $('bst').firstChild.style.transform=`scaleX(${bst.toFixed(3)})`;$('bst').className=bstOn?'on':'';if(touch)$('bbt').classList.toggle('no',bst<.08);
  events(dt)}

/* 거리 사건: 돌아다니면 저절로 벌어진다. 무시해도 손해는 없다 */
let ev=null,evT=35;
const evFree=()=>opt.ev&&!mis&&!job&&!wanted&&!cutQ&&!cine&&!mg&&!fon&&!shotM&&!ride&&!P.fly&&!(P.down>0)&&!indoor()&&!(P.car&&P.car.rot);
function evEnd(win,t){const e=ev;ev=null;evT=rr2(45,80);routeT=0;if(!e)return;evClean(e);for(const c of e.cars)if(c!==P.car&&cars.includes(c)){c.chase=0;c.ai=null;c.drv=null;c.role='left'}if(e.ped&&e.ped.role=='thief')e.ped.role='walk';
  if(win){P.money+=e.pay;bst=1;big(t,won(e.pay));sfx.win();slowmo(.8,.3,1);save()}else if(t)news(t)}
const evCar=(t,r,i,col,fast,o)=>{const g=r.p[0],s=clamp(r.s0+g.d*o,3,g.e.L-3),l=min(g.e.n-1,i),[x,z,p]=off(g.e,s,g.d*laneO(g.e,l)),h=atan2(p.tx*g.d,p.tz*g.d);if(cars.some(q=>hypot(q.x-x,q.z-z)<5))return null;const c=mkCar(t,x,z,h,col);c.drv='npc';setAI(c,g.e,g.d,s,r.p.slice(1));c.ai.l=l;c.ai.run=c.ai.push=1;c.ai.fast=fast;c.role='prey';c.vx=sin(h)*9;c.vz=cos(h)*9;return c};
// 목적지까지 길이가 lo..hi 인 도로 위의 점
function evGoal(x,z,lo,hi){for(let n=0;n<60;n++){const e=pick(E);if(e.br||e.hw<8||e.L<40)continue;const p=at(e,e.L/2),d=hypot(p.x-x,p.z-z);if(d>lo*.6&&d<hi){const r=route(x,z,p.x,p.z);if(r&&r.len>lo&&r.len<hi*1.4&&r.p.length>1)return{p:[p.x,p.z],r}}}return null}
const EV={
  snatch(){if(!P.car)return;const c=mkCar('scooter',2280,-1725,0);c.drv='npc';if(!placeTraffic(c,35,80)){rmCar(c);return}c.ai.run=c.ai.push=1;c.ai.fast=opt.easy?14:17;c.role='prey';c.hp=min(c.hp,45);return{n:'날치기',cars:[c],a:c,t:75,pay:80000,say:'날치기다! 저 스쿠터 좀 잡아요!',f(e){const d=near(c);e.tg=[c.x,c.z];e.txt=`스쿠터를 들이받아 세우세요\n${Math.round(d)}m · ${Math.ceil(e.t)}초`;if(!cars.includes(c)||c.hp<=0||!c.ai||c.fall)return evEnd(1,'가방을 되찾았다');if(d>240)return evEnd(0,'날치기를 놓쳤다')}}},
  race(){const c0=P.car;if(!c0||c0.t=='bus')return;const g=evGoal(P.x,P.z,420,900);if(!g)return;const a=evCar(pick(['k5','super','gran',...MOREF.filter(k=>/p911|lamb|bimm|mod3|ev6/.test(k))]),g.r,1,pick([0xd42a2a,0xf2c230,0x7a3fd0]),opt.easy?17:21,7);if(!a)return;return{n:'거리 레이스',cars:[a],a,t:150,pay:120000,tg:g.p,say:'거기, 한판 붙을래? 먼저 도착하면 돈은 네 거다.',f(e){const d=hypot(g.p[0]-P.x,g.p[1]-P.z),b=hypot(g.p[0]-a.x,g.p[1]-a.z);e.txt=`상대보다 먼저 도착하세요\n나 ${Math.round(d)}m · 상대 ${Math.round(b)}m`;if(d<14)return evEnd(P.car,'레이스 승리');if(b<14||a.ai&&a.ai.done)return evEnd(0,'레이스에서 졌다. 다음엔 부스터를 아껴 두자');if(a.hp<=0||!cars.includes(a))return evEnd(1,'상대 차가 퍼졌다');if(!P.car&&(e.foot=(e.foot||0)+DT)>12)return evEnd(0,'레이스를 포기했다')}}},
  chase(){if(!P.car)return;const v=mkCar('sedan',2280,-1725,0);const ok=placeTraffic(v,50,95),x=v.x,z=v.z;rmCar(v);if(!ok)return;const g=evGoal(x,z,700,1500);if(!g)return;const a=evCar('k5',g.r,0,0x15161a,opt.easy?16:19,16);if(!a)return;a.hp=min(a.hp,60);const l=[a];for(const[i,o]of[[1,4],[0,-8]]){const p=evCar('cop',g.r,i,undefined,opt.easy?15.5:18,o);if(p){p.chase=1;l.push(p)}}return{n:'도주 차량',cars:l,a,t:110,pay:150000,say:'도주 차량 발견! 시민 여러분은 비켜 주십시오!',f(e){const d=near(a);e.tg=[a.x,a.z];e.txt=`도주 차량을 들이받으세요\n내구도 ${Math.max(0,Math.round(a.hp/60*100))}% · ${Math.round(d)}m`;if(a.hp<=0||!cars.includes(a))return evEnd(1,'현상금');if(d>260||a.ai&&a.ai.done)return evEnd(0,'도주 차량이 빠져나갔다')}}},
  thief(){if(P.car)return;const p=peds.filter(p=>p.role=='walk'&&p.st=='walk'&&!p.down&&near(p)>7&&near(p)<45).sort((a,b)=>near(a)-near(b))[0];if(!p)return;p.role='thief';p.cz=null;p.st='flee';p.t=60;return{n:'소매치기',cars:[],ped:p,a:p,t:45,pay:50000,say:'내 지갑! 저 사람 잡아요!',f(e){const d=near(p);e.tg=[p.x,p.z];e.txt=`소매치기를 따라잡아 때리세요\n${Math.round(d)}m · ${Math.ceil(e.t)}초`;if(p.st=='flee')p.t=60;if(!peds.includes(p))return evEnd(0,'소매치기를 놓쳤다');if(p.down>0||p.hp<=0){heat=min(heat,.9);wanted=min(wanted,floor(heat));return evEnd(1,'지갑을 되찾았다')}if(d>70)return evEnd(0,'소매치기를 놓쳤다')}}}};
// 사고에 끼어 못 움직이면 풀어 준다. 가까이서 보일 때는 앞을 막은 차만 치운다
function unjam(c,dt){if(!c.ai||c.hp<=0||abs(c.vf)>1.5||c.ai.done){c.jm=0;return}if((c.jm=(c.jm||0)+dt)<2)return;c.jm=0;for(const o of cars.filter(o=>o.role=='traffic'&&hypot(o.x-c.x,o.z-c.z)<9))placeTraffic(o,90,185);if(near(c)>45){const a=c.ai,s=clamp(a.s+a.d*9,2,a.e.L-2),[x,z,p]=off(a.e,s,a.d*laneO(a.e,a.l));a.s=s;Object.assign(c,{x,z,y:hgt(x,z),h:atan2(p.tx*a.d,p.tz*a.d),w:0,vx:p.tx*a.d*7,vz:p.tz*a.d*7})}}
let evL='';function evGo(k){if(ev)return false;const e=EV[k]();if(!e)return false;e.k=k;ev=e;e.txt=e.n;e.tg=e.tg||[e.a.x,e.a.z];evL=k;news(e.say);sfx.bell();routeT=0;return true}
/* 제안: 사건은 먼저 물어보고 시작한다. 답을 기다리는 동안 상대 차는 천천히 움직이고, 12초 안에 답이 없으면 지나간 것으로 친다 */
let evq=null;
function evAsk(k){if(ev||evq)return false;const e=EV[k]();if(!e)return false;e.k=k;evq={e,k,t:12};for(const c of e.cars)if(c.ai){c.ai.w0=[c.ai.fast,c.ai.run,c.ai.push];c.ai.fast=5;c.ai.run=c.ai.push=0}if(k=='thief'){e.ped.st='walk';e.ped.role='walk'}
  const o=$('evq');o.hidden=false;$('evn').textContent=e.n;$('evs').textContent=e.say;$('evp').textContent='보수 '+won(e.pay);for(const[i,q]of[['evy','Y'],['evx','N']])$(i).lastChild.textContent=touch?'':' '+q;sfx.bell();return true}
function evAns(yes,quiet){const q=evq;if(!q)return;evq=null;$('evq').hidden=true;const e=q.e,far=e.a&&e.a.x!==undefined&&near(e.a)>220;
  if(yes&&!far){for(const c of e.cars)if(c.ai&&c.ai.w0)[c.ai.fast,c.ai.run,c.ai.push]=c.ai.w0;if(q.k=='thief'){e.ped.role='thief';e.ped.cz=null;e.ped.st='flee';e.ped.t=60}ev=e;e.txt=e.n;e.tg=e.tg||[e.a.x,e.a.z];evL=q.k;routeT=0;sfx.tick();return}
  evClean(e);for(const c of e.cars)if(c!==P.car&&cars.includes(c)){c.chase=0;if(near(c)>70)rmCar(c);else if(c.ai&&q.k!='fire'){c.ai.run=c.ai.push=0;c.ai.fast=0;c.role='traffic'}else{c.ai=null;c.drv=null;c.role='left'}}
  evT=rr2(45,80);if(yes)news('그새 상황이 끝났다');else if(!quiet){sfx.tick();news('제안을 거절했다')}}
function events(dt){evSweep();if(evq){if(!evFree())return evAns(0,1);evq.t-=dt;$('evt').style.transform=`scaleX(${max(0,evq.t/12).toFixed(3)})`;if(evq.t<=0)evAns(0,1);return}if(ev){if(mis||job||P.down>0||indoor())return evEnd(0);ev.t-=dt;if(ev.t<=0)return evEnd(0,'시간이 다 됐다');for(const c of ev.cars)unjam(c,dt);ev.f(ev);return}
  if(!evFree())return;evT-=dt;if(evT>0)return;evT=6;evPick()}
