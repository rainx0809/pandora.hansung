/* ───────── 경적과 전조등 ─────────
   경적: H를 누르고 있는 동안 울린다. 차마다 소리가 다르다
   전조등: L을 누를 때마다 자동, 끔, 하향등, 상향등 차례로 바뀐다 */
// [두 음의 높이, 파형, 크기]
const HRN={big:[233,294,'sawtooth',.17],truck:[262,330,'sawtooth',.15],small:[494,587,'square',.07],bike:[620,784,'square',.055],lux:[349,440,'sawtooth',.11],car:[415,523,'sawtooth',.1]};
const hrnOf=c=>c.bike?'bike':BS[c.t]||['fire','dump','mixr','tank','trac','apc'].includes(c.t)?'big':['truck','ptop','parc','ivec','food','ladd','tow','acad','ambu','star'].includes(c.t)?'truck':['hatch','dama','ray','spak','smrt','beet','pony','ptax'].includes(c.t)?'small':['rolls','boss','g90','ecla','gen','super','lamb','p911','c8','db11','gwag'].includes(c.t)?'lux':'car';
const HSAY=['네, 비킵니다!','알았어요, 알았어!','거참 성격 급하시네','빵빵대지 마세요!','먼저 가세요'];
let hrn,hrnT=0,hrnR=0,hrnK=false;
const bell=A(t=>{for(const d of[0,.14]){note(2100,t+d,.35,.1,'sine',6000);note(3180,t+d,.25,.05,'sine',8000)}});
function hornHit(c){const S=sin(c.h),Q=cos(c.h);for(const p of peds)if(p.role=='walk'&&p.st=='walk'&&near(p)<14&&Math.random()<.5){p.st='flee';p.t=2}
 // 앞을 막은 차는 출발을 서두르거나 옆 차로로 비켜 준다
 for(const o of cars){if(o===c||o.role!='traffic'||o.drv!='npc')continue;const x=o.x-c.x,z=o.z-c.z,f=x*S+z*Q,l=abs(x*Q-z*S);if(near(o)<16)o.stuck=max(o.stuck,6);if(f>2&&f<30&&l<2.6&&!(o.yl>clockT)){o.yl=clockT+6;const a=o.ai;if(a&&a.l!=null&&a.e.n>1&&!BL[o.t]&&Math.random()<.75){const m=a.e.bz?1:0,n=a.l>m?a.l-1:a.l+1;if(n<a.e.n&&n>=m)a.wl=n}if(Math.random()<.5)say3(o,pick(HSAY))}}}
function hornStep(dt){const c=P.car,can=c&&!c.rot&&c.hp>0&&!paused&&!cutQ&&!cine&&!mg,dn=!!K.KeyH&&can;if(dn&&!hrnK){hrnT=.2;hrnR=0;if(c.t=='kick')bell()}hrnK=dn;hrnT=max(0,hrnT-dt);const on=can&&(dn||hrnT>0);if(on&&(hrnR-=dt)<=0){hrnR=.9;hornHit(c)}
 if(!ac)return;if(!hrn){if(!on)return;const g=ac.createGain(),f=ac.createBiquadFilter(),a=ac.createOscillator(),b=ac.createOscillator();g.gain.value=0;f.type='lowpass';f.frequency.value=2600;a.connect(f);b.connect(f);f.connect(g);g.connect(mast);a.start();b.start();hrn={g,a,b}}
 const t=ac.currentTime;if(on&&c.t!='kick'&&!mute){const[p,q,w,v]=HRN[hrnOf(c)];if(hrn.w!=w)hrn.a.type=hrn.b.type=hrn.w=w;hrn.a.frequency.setTargetAtTime(p,t,.004);hrn.b.frequency.setTargetAtTime(q,t,.004);hrn.g.gain.cancelScheduledValues(t);hrn.g.gain.setTargetAtTime(v,t,.008);/* 화면이 멈추면 저절로 그친다 */hrn.g.gain.setTargetAtTime(0,t+.25,.03)}else hrn.g.gain.setTargetAtTime(0,t,.025)}
// 전조등
const LMN=['자동','끔','하향등','상향등'];let lamp=0,dzT=0;
const lampOn=c=>!c||c.rot||c.hp<=0?0:lamp==3?2:lamp==2||!lamp&&(night>.15||rainT>.45)?1:0;
function lampKey(){if(!P.car||P.car.rot)return;lamp=(lamp+1)%4;sfx.clk();news('전조등: '+LMN[lamp]);lampHud()}
function lampHud(){const n=lampOn(P.car),e=$('lmp'),s=n?(n>1?'상향등':'하향등'):'';if(e.dataset.s!==s){e.dataset.s=s;e.textContent=s;e.className=n>1?'hi':''}const b=document.querySelector('#touch [data-k=KeyL]');if(b)b.classList.toggle('m',!!n)}
const beamO=beamM.clone(),hlG=new T.PlaneGeometry(1,1),hlM=new T.MeshBasicMaterial({map:glowT,color:0xfff2d0,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}),hlP=[-1,1].map(()=>{const m=new T.Mesh(hlG,hlM);m.renderOrder=4;m.visible=false;return m});if(HQ)beamO.mul=1;fixT({traverse:f=>[beamO,hlM].forEach(material=>f({material}))});
let hlC=null;function lampStep(dt){const c=P.car,n=lampOn(c);if(hlC&&hlC!==c){hlC.bm.material=beamM;hlC.bm.scale.set(1,1,1);hlC.bm.position.z=hlC.s.L/2+7.5;for(const m of hlP){m.visible=false;if(m.parent)m.parent.remove(m)}hlC=null}lampHud();if(!c||c.rot)return;
 if(hlC!==c){hlC=c;c.bm.material=beamO;hlP.forEach((m,i)=>{const b=c.bike;m.position.set(b?0:(i*2-1)*(c.s.w/2-.3),b?c.s.H[0]-.14:BS[c.t]?.78:.68,b?c.s.H[1]+.16:c.s.L/2+.02);c.bd.add(m)})}
 const q=max(.3,night);c.bm.visible=n>0;c.bm.scale.set(n>1?1.35:1,1,n>1?2.1:1);c.bm.position.z=c.s.L/2+(n>1?17:7.5);beamO.opacity=q*(n>1?.75:.5);if(HQ)beamO.color.setRGB(.42,.37,.28).multiplyScalar(n>1?1.5:1);hlP.forEach((m,i)=>{m.visible=n>0&&!(c.bike&&i);m.scale.setScalar(n>1?.85:.5)});hlM.opacity=n>1?1:.75;
 // 마주 오는 차에 상향등을 비추면 눈부셔한다
 if(n>1&&night>.3&&(dzT-=dt)<0){dzT=.5;const S=sin(c.h),Q=cos(c.h),o=cars.find(o=>{if(o===c||o.role!='traffic'||o.drv!='npc'||cos(o.h-c.h)>-.7)return;const x=o.x-c.x,z=o.z-c.z,f=x*S+z*Q;return f>6&&f<38&&abs(x*Q-z*S)<9});if(o&&Math.random()<.5){dzT=7;say3(o,pick(['아우, 눈부셔!','상향등 좀 꺼요!','앞이 안 보이잖아!']));if(near(o)<40)sfx.horn(.05,.3)}}}
