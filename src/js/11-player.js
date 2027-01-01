/* ───────── 주인공 ───────── */
const START=rd('ssa','nhn',.24,1).p;
const P={x:START[0],z:START[1],y:0,vy:0,h:0,hp:100,car:null,mag:12,wpn:0,b:mkBody(L_ME,1),act:0,down:0,gy:hgt(...START),money:30000,cd:0,sp:0};
const near=o=>hypot(o.x-P.x,o.z-P.z);
let shake=0,flash=0,cy=0,cp=.28,camD=5,lookT=9,clockT=0,tod=17.9,night=0,started=false,paused=true,mute=false;
const K={},joy={x:0,y:0};
function hurt(v){if(P.down>0||!started||cutQ||cine)return;P.hp-=v;flash=min(.6,flash+v/50);P.rest=6;if(P.hp<=0)faint()}
function respawn(q,fee,t,s){P.down=2.4;big(t,s);failM(t=='탈진'?'병원에 실려 갔다':'경찰서에 다녀왔다');setTimeout(()=>{if(P.car)leave(true);const f=min(P.money,fee);P.money-=f;unfly();[P.x,P.z]=q.p;P.hp=100;heat=wanted=arrest=0;P.down=0;P.h=0;P.gy=hgt(P.x,P.z);scan();for(const c of cars.filter(c=>c.role=='cop'))rmCar(c);tod=(tod+3)%24;save()},2300)}
function lostM(t,w){P.hp=0;arrest=0;P.down=2.2;big(t,mis.m.n);const q=mis;setTimeout(()=>{P.hp=100;P.down=0;if(mis===q)failM(w)},1900)}
function faint(){slowmo(1.6,.3,1);if(mis)return lostM('탈진','도현이 쓰러졌다');P.hp=0;respawn(SP.sev||SP.hosp,50000,'탈진','신촌 세브란스병원 응급실에서 눈을 뜬다. 진료비 최대 5만 원')}
function busted(){if(mis)return lostM('검거','경찰에 붙잡혔다');arrest=0;respawn(SP.police,80000,'훈방 조치','반성문 한 장, 범칙금 최대 8만 원')}
function enter(c){if(c.gsE)c=gseTake(c.gsE);takeCar(c);if(c.drv=='npc'){const p=mkPed('walk',c.x-cos(c.h)*-1.9,c.z+sin(c.h)*-1.9,c.look||pick(LOOKS));p.st='flee';p.t=5;say3(p,pick(['내 차! 내 차!','할부도 안 끝났는데!','도둑이야!','어어? 어어어?']));addHeat(c.role=='cop'?1.6:1.05);if(c.out){rmPed(c.out);c.out=null}dropRiders(c)}
  else if(!c.mine&&Math.random()<.3){addHeat(.5);say3(c,'삐용! 삐용!')}
  c.fall=0;c.drv='me';c.ai=null;c.role='me';c.mine=true;c.stuck=0;P.car=c;c.hb=false;P.b.g.visible=!!c.bike||!!c.dr;noNpc(c);P.b.g.rotation.set(0,c.h,0);if(c.dr){P.en=1;c.ds='L';c.dot=TXV[c.t]?1.1:.62}sfx.door();lookT=9;if(c.t=='super')say3(P,'시트가 금실이야…');else if(c.t=='kick')say3(P,pick(['헬멧… 없는데?','최고 시속 30, 충분하지','이거 면허 필요한 거 맞지?']));else if((c.t=='taxi'||c.t=='scooter')&&!mis)news(touch?'콜 버튼을 누르면 일감을 받는다':'T를 누르면 콜을 받는다')}
function leave(force){const c=P.car;if(!c)return;if(!force&&c.rot&&c.y>hgt(c.x,c.z)+2.5){news('땅에 내려앉은 뒤 내리세요');return}if(!force&&abs(c.vf)>9){news('속도를 줄이고 내리세요');return}const V=TXV[c.t],fw=V?V.dz[0][0]:0,ls=V?[-1,1]:[1,-1];for(const s of ls){const o={x:c.x+cos(c.h)*(c.r+.7)*s+sin(c.h)*fw,z:c.z-sin(c.h)*(c.r+.7)*s+cos(c.h)*fw};if(!solid(o.x,o.z,hgt(o.x,o.z)+1)||s==ls[1]){P.x=o.x;P.z=o.z;break}}if(touch)K.KeyW=K.KeyS=false;if(c.dr&&!force){c.ds=(P.x-c.x)*cos(c.h)-(P.z-c.z)*sin(c.h)>0?'L':'R';c.dot=V?1.4:.75;P.ex=1;P.exc=c}P.en=0;c.th=c.st=0;c.hb=false;c.drv=null;c.role='left';P.car=null;P.h=c.h;P.y=0;P.b.g.visible=true;P.b.g.rotation.z=0;sfx.door();if(!force)keepCar(c)}
function nearCar(){let b=null,bd=touch?3.4:2.3;for(const c of cars)for(const o of c.off){const d=hypot(c.x+sin(c.h)*o-P.x,c.z+cos(c.h)*o-P.z)-c.r;if(d<bd&&c.hp>0){bd=d;b=c}}return b||gseNear()}
const slip=[];const slG=(()=>{const b=new Batch();b.geo(SPH,0,.1,0,0xe8702a,.17,.15,.19);b.box(0,.05,.13,.24,.1,.1,0x1b1d20);return b.build()})(); // 헬멧
function punch(){if(P.fly)return;if(P.wpn&&S.gun)return shoot();if(P.car||P.cd>0||P.down)return;P.cd=.38;P.act=.32;let hit=null,bd=2.1;for(const p of peds){const d=near(p);if(p.role=='ally'||p.down>.4||d>bd)continue;if(abs(ang(atan2(p.x-P.x,p.z-P.z)-P.h))<1.2){bd=d;hit=p}}if(hit){P.h=atan2(hit.x-P.x,hit.z-P.z);strike(hit,1,sin(P.h)*4,cos(P.h)*4)}else sfx.swish()}
function strike(p,n,vx,vz){p.hp-=n;p.alert=1;if(p.role=='walk')addHeat(.5);if(p.role=='cop')addHeat(1);if(p.role=='walk'||p.hp<=0)knock(p,vx,vz,7);else{p.x+=vx*.12;p.z+=vz*.12;p.t=.9;sfx.thud();puff(p.x,1.3,p.z,0xffffff,.5)}}
function toss(){if(P.fly||P.car||P.cd>0||P.down)return;P.cd=.6;P.act=.32;P.h=cy;const m=new T.Mesh(slG,MAT.flat);scene.add(m);slip.push({m,x:P.x,y:P.gy+1.5,z:P.z,vx:sin(cy)*24,vz:cos(cy)*24,vy:2.5,t:1.6});sfx.swish()}
function slippers(dt){for(const s of[...slip]){s.t-=dt;s.vy-=9.81*dt;s.x+=s.vx*dt;s.z+=s.vz*dt;s.y+=s.vy*dt;const fl=hgt(s.x,s.z)+.2;if(s.y<fl){s.y=fl;s.vx*=.7;s.vz*=.7;s.vy=s.vy<-1.5?-s.vy*.42:0}s.m.position.set(s.x,s.y,s.z);s.m.rotation.x+=dt*18*(s.y>fl);s.m.rotation.y+=dt*9*(s.y>fl);
  if(s.y>fl+.05)for(const p of peds)if(!p.down&&p.role!='ally'&&hypot(p.x-s.x,p.z-s.z)<.8){strike(p,1.5,s.vx*.2,s.vz*.2);s.vx*=-.2;s.vz*=-.2;s.hit=1;break}
  if(solid(s.x,s.z,s.y)){s.vx*=-.3;s.vz*=-.3}if(s.t<=0){scene.remove(s.m);slip.splice(slip.indexOf(s),1)}}}
const inp=()=>{let x=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+joy.x,y=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)+joy.y;return[clamp(x,-1,1),clamp(y,-1,1)]};
// 운전 입력과 운전 도움: 핸들을 놓으면 차선을 따라가고, 급커브에서는 가속을 조금 덜어 준다
function driveIn(c,dt){let[ix,iy]=inp();const ez=opt.easy&&!c.rot;if(touch&&!c.rot){iy=(K.KeyW?1:0)-(K.KeyS?1:0);ix=clamp(joy.x,-1,1);ix=Math.sign(ix)*abs(ix)**(c.bike?1.9:1.5)}const bk=ez&&c.bike,rx=abs(ix);if(bk)ix*=lerp(1,.62,clamp((c.vf-10)/20,0,1));c.hb=!!K.Space;let st=ix,th=iy;
  if(ez&&!c.hb&&c.vf>5){const r=nearRoad(c.x,c.z,0,c.y),e=r.e;if(r.d<e.hw+2.5){const p=at(e,r.s),d=p.tx*sin(c.h)+p.tz*cos(c.h)>0?1:-1,L=6+c.vf*.5,rem=d>0?e.L-r.s:r.s,w=e.hw-c.r-.7,q=off(e,r.s+d*min(L,rem),clamp(r.r,-w,w)),a=ang(atan2(q[0]-c.x,q[1]-c.z)-c.h);
      if(rem>L*.7&&abs(a)<.75){const m=bk?1:.7,help=clamp(-a*(bk?3.2:2.6),-m,m),k=bk?1-rx*(help*ix<0?.92:.5):rx>.08?(help*ix<0?0:.5):1;st=clamp(ix+help*k,-1,1)}
      if(th>0){let v=99;for(let D=8;D<c.vf*1.6&&D<rem-6;D+=6){const m=at(e,r.s+d*D),n=at(e,r.s+d*(D+6)),k=abs(ang(atan2(n.tx,n.tz)-atan2(m.tx,m.tz)))/6;if(k>.006)v=min(v,sqrt(10/k+9*D))}if(c.vf>v)th=bk&&c.vf>v*1.15?-.35:0}}
    // 앞차에 너무 빨리 다가가면 살짝 제동한다
    if(th>=0){const S=sin(c.h),Q=cos(c.h);for(const o of cars){if(o===c||!bk&&o.role!='traffic'||abs(o.y-c.y)>4||abs(o.x-c.x)+abs(o.z-c.z)>60)continue;const u=o.x-c.x,w=o.z-c.z,f=u*S+w*Q-o.s.L/2-1,l=abs(u*Q-w*S),cl=c.vf-(o.vx*S+o.vz*Q);if(f>0&&l<o.s.w/2+.45&&cl>4&&f<cl*cl/14+2){th=-.8;break}}}
    if(bk){if(th>0&&abs(ix)>.6&&c.vf>15)th=min(th,.35)}
    // 자동차는 핸들을 오래 꺾고 있으면 돌 수 있는 속도까지 알아서 줄인다
    else if(rx>.6){c.tn=(c.tn||0)+dt;if(c.vf>14&&c.tn>.25)th=min(th,-min(.6,(c.vf-14)*.08))}else c.tn=0}
  c.th=th;c.st=lerp(c.st,st,1-exp(-(ez?bk?ix?lerp(9,3,clamp((c.vf-7)/12,0,1)):9:ix?8:9:ix?6:10)*dt))}
/* 오토바이에서 튕겨 나가기: EJECT(m/s)보다 세게 부딪히면 부딪히기 직전 속도로 사람이 날아간다.
   P.y는 날아가는 동안 땅에서 허리까지의 높이, a는 앞으로 도는 각도 */
const EJECT=9;
function thrown(c,v){const vx=c.px||0,vz=c.pz||0;if(c===P.car){if(!P.ej&&!(P.down>0)&&!cutQ&&!cine)P.ej={c,v,vx,vz}}
  else if(c.rider){const r=c.rider;c.rider=null;scene.remove(r.g);const p=mkPed('walk',c.x,c.z,r.look||LOOKS[0]);knock(p,vx*.8,vz*.8,v);p.y=1;p.vy=min(8,3+v*.22);p.tw=(Math.random()<.5?-1:1)*rr2(5,9);p.t=3.2;if(c.rider2){const r=c.rider2;c.rider2=null;scene.remove(r.g);const p=mkPed('walk',c.x-sin(c.h)*.5,c.z-cos(c.h)*.5,r.look||LOOKS[1]);knock(p,vx*.6+rr2(-2,2),vz*.6+rr2(-2,2),v);p.y=1;p.vy=min(8,3.6+v*.2);p.tw=rr2(5,9);p.t=3.4;setTimeout(()=>say3(p,'내가 꽉 잡으랬지!'),900)}c.ai=null;c.drv=null;c.role='left';c.fall=Math.random()<.5?1:-1;c.w=c.fall*4}}
function eject(){const{c,v,vx,vz}=P.ej;P.ej=null;if(c!==P.car)return;const l=hypot(vx,vz)||1,h=l>2?atan2(vx,vz):c.h;c.th=c.st=0;c.hb=false;c.drv=null;c.role='left';c.fall=Math.random()<.5?1:-1;c.w=c.fall*4;if(touch)K.KeyW=K.KeyS=false;P.car=null;P.x=c.x;P.z=c.z;P.gy=foot(P.x,P.z,c.y+1);P.y=max(1.15,c.y-P.gy+1.15);P.h=h;P.b.g.visible=true;
  P.fly={vx:vx*.55,vz:vz*.55,vy:min(8.5,3.2+v*.24),a:.2,w:rr2(4.5,7.5),r:0,rw:rr2(-2.5,2.5),t:0,g:0};const d=(v-EJECT)*(opt.easy?1.1:2)+6;hurt(opt.easy?min(d,max(0,P.hp-12)):d);shake=1;slowmo(1.3,.28,1);say3(P,pick(['으아아악!','헬멧 사길 잘했다아!','아이고 허리야!']));sfx.crash(1);for(let i=0;i<10;i++)puff(c.x,.8,c.z,i%2?0xffc26a:0xd0d0d0,.5,rr2(-4,4),rr2(1,5),rr2(-4,4))}
function unfly(){P.ej=null;if(!P.fly)return;P.fly=null;P.y=P.vy=0;P.mx=P.mz=P.sp=0;const b=P.b;b.i.position.z=0;b.i.rotation.set(0,0,0);b.lL.rotation.z=b.lR.rotation.z=0}
function flyStep(dt){const f=P.fly,b=P.b;f.t+=dt;f.vy-=9.81*dt;P.x=clamp(P.x+f.vx*dt,-MX+12,MX-12);P.z=clamp(P.z+f.vz*dt,-MZ+12,MZ-12);P.y+=f.vy*dt;
  const g=foot(P.x,P.z,P.gy+P.y);P.y+=P.gy-g;P.gy=g;const n=push(P,.35,P.gy+P.y);if(n){const q=f.vx*n.x+f.vz*n.z;if(q<0){f.vx-=n.x*q*1.3;f.vz-=n.z*q*1.3;f.w*=-.5;if(q<-5){sfx.thud();shake=max(shake,.4)}}}
  if(inRiver(P.x,P.z)&&P.gy+P.y<wlAt(P.x,P.z)+.6){splash(P.x,P.z);unfly();return dunk()}
  const lie=.15;if(P.y<=lie){P.y=lie;if(f.vy<-2.4){f.vy*=-.32;f.w*=.55;sfx.thud();shake=max(shake,.35);for(let i=0;i<5;i++)puff(P.x,.2,P.z,0xcfc8bc,.6)}else f.vy=0;f.g=1}
  const up=P.y>lie+.05,k=exp(-(up?.12:3.4)*dt);f.vx*=k;f.vz*=k;const sp=hypot(f.vx,f.vz);if(!up){f.w*=exp(-5*dt);f.rw*=exp(-3*dt);const to=PI/2+Math.round((f.a-PI/2)/PI)*PI;f.a=lerp(f.a,to,1-exp(-9*dt));f.st=sp<1?(f.st||0)+dt:0}f.a+=f.w*dt;f.r+=f.rw*dt;
  let y=P.y,a=f.a,r=f.r,z=1;if(f.st>.9&&!(P.down>0)){const e=ss(0,.85,f.st-.9);if(f.a0==null)f.a0=ang(f.a);a=f.a0*(1-e);r=ang(f.r)*(1-e);y=lerp(lie,.9,e);z=1-e;if(f.st>1.8)return unfly()}
  pose(b,0,dt);b.g.position.set(P.x,P.gy+y,P.z);b.g.rotation.set(0,P.h,0);b.i.rotation.set(a,0,r);b.i.position.set(sin(r)*.9,-cos(a)*cos(r)*.9,-sin(a)*cos(r)*.9);
  const t=clockT*11,s=up?1:min(1,sp*.12);b.aL.rotation.x=(-1.5+sin(t)*.9*s)*z;b.aR.rotation.x=(-1.1+cos(t*1.1)*.9*s)*z;b.aL.rotation.z=.07+.6*z;b.aR.rotation.z=-.07-.6*z;b.eL.rotation.x=-.5*z;b.eR.rotation.x=-.7*z;b.lL.rotation.x=(.3+sin(t*.9)*.7*s)*z;b.lR.rotation.x=(-.35+cos(t)*.7*s)*z;b.kL.rotation.x=.6*z;b.kR.rotation.x=.4*z}
function player(dt){if(P.ej&&!(P.down>0))eject();if(P.fly){P.cd-=dt;P.act=0;P.down=P.down>0?max(.01,P.down-dt):P.down;return flyStep(dt)}P.cd-=dt;P.act=max(0,P.act-dt);if(P.down>0){P.down=max(.01,P.down-dt);if(P.car){P.car.th=0;P.car.hb=true}else pose(P.b,0,dt,0,1);return}
  const[ix,iy]=inp();P.rest=(P.rest||0)-dt;if(P.rest<0&&P.hp<60)P.hp=min(60,P.hp+dt*4);
  if(P.car){const c=P.car;driveIn(c,dt);P.x=c.x;P.z=c.z;P.h=c.h;P.gy=c.y;if(P.en>0){P.en=max(0,P.en-dt/.6);c.th=0}
    if(c.hp<=0&&!c.dead){c.dead=1;news('차가 퍼졌다. 내려서 다른 차를 찾자');sfx.crash(1)}
    if(c.slip>1.4&&Math.random()<dt*min(40,c.slip*12))for(const s of[-1,1])puff(c.x-sin(c.h)*c.s.L*.3+cos(c.h)*s*.8,.3,c.z-cos(c.h)*c.s.L*.3-sin(c.h)*s*.8,0xdedede,.8);
    if(!c.rot&&inRiver(c.x,c.z)&&c.y<wlAt(c.x,c.z)+.8){splash(c.x,c.z);leave(true);rmCar(c);dunk()}return}
  const m=min(1,hypot(ix,iy)),run=K.ShiftLeft||K.ShiftRight||joy.run;let sp=m*(run?7.4:4);P.sp=lerp(P.sp,sp,1-exp(-10*dt));
  if(m>.1){const a=cy+atan2(-ix,iy);P.h+=ang(a-P.h)*min(1,dt*11);P.ma=a;const up=hgt(P.x+sin(a)*.7,P.z+cos(a)*.7)-hgt(P.x,P.z),k=up>1.1?0:1-clamp(up,0,.8)*.7;P.k=k}{const a=P.ma??P.h,k=m>.1?(P.k??1):0,gr=P.y>0?.9:m>.1?9:12,q=1-exp(-gr*dt);P.mx=lerp(P.mx||0,sin(a)*sp*k,q);P.mz=lerp(P.mz||0,cos(a)*sp*k,q);P.x+=P.mx*dt;P.z+=P.mz*dt}
  if(K.Space&&P.y<=0){P.vy=4.4;P.y=.01}if(P.y>0){P.vy-=9.81*dt;P.y+=P.vy*dt;if(P.y<=0){P.y=0;if(P.vy<-8){hurt((-P.vy-7)*7);shake=.4;sfx.thud()}P.vy=0}}
  P.x=clamp(P.x,-MX+12,MX-12);P.z=clamp(P.z,-MZ+12,MZ-12);push(P,.34,P.gy+P.y+.25);
  for(const c of cars)for(const o of c.off){const dx=P.x-c.x-sin(c.h)*o,dz=P.z-c.z-cos(c.h)*o,q=hypot(dx,dz)||.01;if(q<c.r+.34&&P.y<1.2&&c.y<P.gy+2.4){P.x+=dx/q*(c.r+.34-q);P.z+=dz/q*(c.r+.34-q);const v=(c.vx*dx+c.vz*dz)/q;if(v>5&&!(P.inv>0)){P.inv=1;hurt(v*2.2);P.x+=dx/q;P.z+=dz/q;P.vy=4;P.y=.1;sfx.thud()}}}P.inv=(P.inv||0)-dt;
  if(inRiver(P.x,P.z,P.gy+P.y)){splash(P.x,P.z);dunk()}
  {const f=foot(P.x,P.z,P.gy+P.y+.3);if(P.gy-f>.55){P.y+=P.gy-f;P.gy=f;if(P.vy>0||P.y<.02)P.vy=min(P.vy,0)}P.gy=lerp(P.gy,f,1-exp(-22*dt))}P.b.g.position.set(P.x,P.y+P.gy,P.z);P.b.g.rotation.set(0,P.h,0);P.b.air=P.y>.02;pose(P.b,P.y>.02?1.5:P.sp,dt,P.act);if(P.ex>0){P.ex=max(0,P.ex-dt/.45);const e=ss(0,1,P.ex),c=P.exc,g=P.b.g.position;g.x=lerp(g.x,c.x,e*.8);g.z=lerp(g.z,c.z,e*.8);g.y-=sin(e*PI)*.1;P.b.i.rotation.x+=sin(e*PI)*.5}const gn=!!(P.wpn&&S.gun);if(gn)gunOn(P.b);if(P.b.gn)P.b.gn.visible=gn;holdFon(P.b)}
function dunk(){hurt(12);const r=nearRoad(P.x,P.z,e=>!e.br),q=spot(r.e,r.s,r.r>=0?1:-1);[P.x,P.z]=q.p;P.gy=hgt(P.x,P.z);P.vy=0;P.y=0;say3(P,'어푸! 물 차가워!');heat*=.5;wanted=floor(heat)}

