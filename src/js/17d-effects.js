/* ───────── 녹음 효과음과 주변 소리 ─────────
   sfx.js(tools/sfx/pack.py가 만든다)의 녹음을 처음 소리를 켤 때 받는다. 못 받으면 17-sound.js의 합성음을 쓴다.
   발소리는 09a-gait.js에서 발이 땅에 닿는 순간 stepS가 낸다. 나머지는 effSnd가 engineSnd와 함께 돌며 맞춘다 */
const FXB={},FXL=new Set(['city','rain','watr']);let fxLd=0;
// 이어 돌릴 소리는 mp3 앞 여백을 자르고 앞뒤를 겹쳐 이음새를 없앤다
function loopBuf(b){const r=b.sampleRate,x=b.getChannelData(0),s=floor(r*.06),c=floor(r*.5),n=x.length-s*2-c,o=ac.createBuffer(1,n,r),y=o.getChannelData(0);for(let i=0;i<n;i++){const k=i/c;y[i]=k<1?x[s+i]*sin(k*PI/2)+x[s+n+i]*cos(k*PI/2):x[s+i]}return o}
function fxLoad(){if(fxLd||!ac)return;fxLd=1;const e=document.createElement('script');e.src='sfx.js?v='+VER;e.onerror=()=>{fxLd=0};e.onload=async()=>{for(const k in SFXZ)for(const s of SFXZ[k])try{const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<u.length;i++)u[i]=t.charCodeAt(i);const b=await new Promise((y,n)=>{const p=ac.decodeAudioData(u.buffer,y,n);if(p&&p.catch)p.catch(n)});(FXB[k]||(FXB[k]=[])).push(FXL.has(k)?loopBuf(b):b)}catch{}window.SFXZ=null};document.head.append(e)}
const fxN={};
// 녹음 하나를 낸다: 이름, 크기, 빠르기, 좌우(-1~1), 늦추기. 아직 못 받았으면 false
function smp(k,v=1,r=1,pan=0,at=0){const l=FXB[k];if(!l||!ac||mute)return false;fxN[k]=(fxN[k]||0)+1;let i=floor(Math.random()*l.length);if(l.length>1&&i==l.last)i=(i+1)%l.length;l.last=i;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=l[i];s.playbackRate.value=r;g.gain.value=v;s.connect(g);let o=g;if(pan&&ac.createStereoPanner){o=ac.createStereoPanner();o.pan.value=clamp(pan,-1,1);g.connect(o)}o.connect(fxB);s.start(ac.currentTime+at);return true}
const rv=(a=.94,b=1.06)=>rr2(a,b),panOf=(x,z)=>{const a=x-cam.position.x,b=z-cam.position.z,d=hypot(a,b)||1,e=cam.matrixWorld.elements;return clamp((a*e[0]+b*e[2])/d,-1,1)*min(1,d/4)};
// 합성음 대신 녹음으로
{const sw=(k,f)=>{const o=sfx[k];sfx[k]=(...a)=>{if(ac&&!mute&&!f(...a))o(...a)}};
 sw('door',()=>smp('door',.5,rv()));sw('coin',()=>smp('coin',.5,rv()));sw('splash',()=>smp('spl',.7,rv(.85,1)));sw('thud',()=>smp('pun',.6,rv(.9,1.1)));
 sw('win',()=>smp('win',.45));
 sw('crash',v=>{v=min(1,v);if(!smp('met',.25+.6*v,rv(.75,.95)))return false;smp('land',.3+.5*v,.7);if(v>.45)smp('gls',.5*v,rv());return true})}
// 발소리: 땅에 따라 다르고 비가 오면 철벅인다
let stT=0;function stepS(v){if(!ac||paused||P.car||P.fly||P.y>.02||cine&&!cine.live)return;const t=ac.currentTime;if(t-stT<.14)return;stT=t;const g=clamp(.1+v*.045,.12,.42),k=indoor()?'wd':P.gy<hgt(P.x,P.z)+.4&&!GK[gi(P.x,P.z)]&&isGreen(P.x,P.z)?'gr':'st';smp(k,g*(k=='gr'?.9:1),rv(.92,1.08));if(k!='wd'&&rainT>.3)smp('wt',g*1.5*rainT,rv())}
// 새, 귀뚜라미, 횡단보도 알림, 시동은 합성한다
function chirp(f,t,d,v,to,pan){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.25);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);let q=g;if(ac.createStereoPanner){q=ac.createStereoPanner();q.pan.value=pan;g.connect(q)}q.connect(fxB);o.start(t);o.stop(t+d+.02)}
function bird(v){const t=ac.currentTime+.05,p=rr2(-.9,.9),k=Math.random();fxN.bird=(fxN.bird||0)+1;if(k<.6){const n=floor(rr2(2,7)),f=rr2(3600,4700);for(let i=0;i<n;i++)chirp(f*rv(),t+i*rr2(.11,.17),.07,v,f*rr2(.7,.85),p)}else if(k<.85){const f=rr2(2600,3300);for(let i=0;i<3;i++)chirp(f*(1+i*.08),t+i*.2,.16,v*.8,f*(1.25-i*.1),p)}else for(let i=0,n=floor(rr2(3,6));i<n;i++)for(let j=0;j<3;j++)chirp(1900*rv(),t+i*.19+j*.035,.03,v*.9,1300,p)}
function cricket(v){const t=ac.currentTime+.05,f=rr2(4100,4700),p=rr2(-.9,.9),n=floor(rr2(3,8));fxN.cricket=(fxN.cricket||0)+1;for(let i=0;i<n;i++)for(let j=0;j<3;j++)chirp(f,t+i*.34+j*.045,.035,v,f*.99,p)}
const ELEC=new Set(['ev','ioniq','ev6','mod3','tayc','kick']);
function starter(c){if(c.bike&&c.t=='kick'||c.rot)return;const t=ac.currentTime+.45;fxN.start=(fxN.start||0)+1;if(ELEC.has(c.t)){note(660,t,.3,.05,'sine');note(990,t+.14,.5,.05,'sine');return}const b=BS[c.t]||c.s.kg>3000?.7:1;for(let i=0;i<5;i++){noise(t+i*.1/b,.075,.2,620*b,'bandpass');note(58*b*(1+i*.03),t+i*.1/b,.08,.11,'sawtooth',420)}noise(t+.52/b,.5,.3,240);note(74*b,t+.52/b,.55,.17,'sawtooth',380)}
// 늘 깔리는 소리: 멀리 도로, 비, 물, 바람
const bed={};function bedOn(k){if(bed[k])return bed[k];const b=k=='wind'?nb:FXB[k]&&FXB[k][0];if(!b)return null;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=k=='wind'?420:k=='city'?1500:9000;g.gain.value=0;s.connect(f);f.connect(g);g.connect(fxB);s.start(0,Math.random()*b.duration);return bed[k]={s,f,g,v:0}}
function bedV(k,v,cut,tc=.5){const b=v>.002?bedOn(k):bed[k];if(!b)return;b.v=v;b.g.gain.setTargetAtTime(v,ac.currentTime,tc);if(cut)b.f.frequency.setTargetAtTime(cut,ac.currentTime,tc)}
let efT=0,efQ=0,efC=null,efY=0,efV=0,efW=0,efG=0,efR=99,birT=3,thT=9,cwT=0,cwP=[],cwN=0;
function effSnd(){if(!ac||!fxB)return;const t=ac.currentTime,dt=clamp(t-efT,0,.1);efT=t;const film=cutQ||cine&&!cine.live,on=started&&!paused&&!mute&&!document.hidden,c=P.car;
 if(!on){for(const k in bed)bedV(k,0,0,.1);efC=c;return}
 const X=c?c.x:P.x,Z=c?c.z:P.z,sv=c?abs(c.vf):0,hi=max(0,(c?c.y:P.gy+P.y)-hgt(X,Z)),q=film?.45:1,box=c&&!c.bike&&!c.rot?.65:1,ins=indoor()||SW.on;
 if((efQ-=dt)<=0){efQ=.3;let w=99;for(const r of[0,9,20,36])for(let i=0;i<(r?8:1)&&w>98;i++)if(inRiver(X+cos(i*.785)*r,Z+sin(i*.785)*r))w=r;efW=ins?0:clamp(1-w/44,0,1)*(hi>12?.3:1);let g=0;for(let i=0;i<6;i++)if(isGreen(X+cos(i*1.05)*9,Z+sin(i*1.05)*9))g++;efG=ins?0:g/6;efR=nearRoad(X,Z).d;
  const day=clamp(1-night*1.1,0,1),busy=lerp(.45,1,day)*(tod<5?.6:1);bedV('city',ins?0:q*box*.6*busy*clamp(1-hi/160,.25,1)*lerp(1,.45,clamp((efR-12)/90,0,1)),lerp(2600,700,clamp((efR-8)/90,0,1)));
  bedV('rain',ins?0:q*.85*rainT,c&&!c.bike?1500:9000);bedV('watr',q*box*.42*efW);bedV('wind',ins?0:q*(.05+.3*clamp((sv-16)/40,0,1)+.28*clamp(hi/60,0,1)+.05*efG)*(.75+.25*sin(t*.7)*sin(t*.23)),260+sv*16+min(500,hi*5));
  cwP=ins||c&&sv>6?[]:XWK.filter(p=>hypot(p[0]-X,p[1]-Z)<26)}
 if(film){efC=c;return}
 if(c!==efC){if(c&&c.hp>0&&abs(c.vf)<1)starter(c);efC=c}
 if(!c&&!P.fly){if(efY>.02&&P.y<=0&&efV<-2){smp(efV<-7?'pun':'land',clamp(-efV*.06,.12,.6),rv());stT=t}else if(efY<=0&&P.y>0&&P.vy>3)noise(t,.12,.1,700,'bandpass');efV=P.vy;efY=P.y}else efY=0;
 // 새는 낮에, 귀뚜라미는 밤에 풀숲 가까이에서 운다. 비가 오면 조용하다
 if((birT-=dt)<0){const k=efG*(1-rainT)*(c?box*(sv>12?0:.5):1);if(k<.15)birT=1.5;else if(night<.45){bird(.035*k);birT=rr2(1.2,5)}else{cricket(.014*k);birT=rr2(.6,2.2)}}
 if(rainT>.6&&!SW.on&&(thT-=dt)<0){thT=rr2(18,45);smp('thn',ins?.2:rr2(.3,.75),rv(.8,1),rr2(-.5,.5))}
 // 보행 신호가 초록이면 삑삑, 끝나 갈 때는 빨라진다
 if(cwP.length&&t>cwT){const p=phase();let b=null,bd=26;for(const w of cwP){if(p!=(w[2]?1:3))continue;const d=hypot(w[0]-X,w[1]-Z);if(d<bd){bd=d;b=w}}const l=(p==1?9:20)-clockT%22;cwT=t+(b?l<4?.26:.52:.2);if(b){cwN++;const v=.05*(1-bd/26)**1.5*box;note(l<4?1180:1040,t+.01,.1,v,'sine',5000)}}
 // 옆을 스치는 차
 for(const o of cars){if(o===c||o.rot)continue;const d=near(o),e=o.pd??99;o.pd=d;if(d<11&&d>e&&!o.pa){o.pa=1;const r=abs(o.vf-(c&&cos(o.h-c.h)>0?c.vf:-sv));if(r>9&&!ins){fxN.pass=(fxN.pass||0)+1;pass(clamp(r/30,.3,1)*(1-d/16)*box,panOf(o.x,o.z),o.s.kg>3000)}}else if(d>16)o.pa=0}}
function pass(v,p,big){const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;f.type='bandpass';f.Q.value=.7;f.frequency.setValueAtTime(big?620:1050,t);f.frequency.exponentialRampToValueAtTime(big?200:380,t+.7);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3*v,t+.09);g.gain.exponentialRampToValueAtTime(.0008,t+.85);s.connect(f);f.connect(g);let o=g;if(ac.createStereoPanner){o=ac.createStereoPanner();o.pan.value=p;g.connect(o)}o.connect(fxB);s.start(t,Math.random()*.5);s.stop(t+.9)}
// 메뉴와 휴대폰 단추
document.addEventListener('click',e=>{if(ac&&!mute&&e.target.closest&&e.target.closest('#menu button,#fon button,#cutop button')){const t=ac.currentTime;fxN.ui=(fxN.ui||0)+1;noise(t,.025,.09,2600,'bandpass');note(880,t,.05,.03,'sine')}},true);
