
/* ───────── 김포공항 비행기 ─────────
   비행기마다 착륙, 활주, 지상 이동, 탑승구, 후진, 이륙, 시내 상공 통과를 되풀이한다.
   활주로는 한 번에 한 대만 쓰고, 땅에서는 앞이 막히면 선다. */
const LIV=[[0x123f8c,0x74b9e4,0x123f8c],[0xe8641e,0xf6f6f4,0xe8641e],[0x2f9a4a,0xf4f5f6,0xb9d432],[0x23408e,0xf4f5f6,0xc8313a]]; // 꼬리, 몸통, 띠
const AX=-2262,TX=-2226,GX=-2186,GZ=[-193,-151,-109,-67],AIR={j:[],rw:null,snd:null};
const airC=p=>{const c=new T.CatmullRomCurve3(p.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');c.arcLengthDivisions=600;c.L=c.getLength();return c};
const airIn=GZ.map(z=>airC([[AX,-262],[AX,-284],[AX+5,-301],[AX+18,-309],[TX-5,-301],[TX,-284],[TX,(z-34-284)/2],[TX,z-34],[TX+3,z-14],[TX+13,z-3],[TX+24,z],[GX-6,z],[GX,z]]));
const PB=62,airOut=GZ.map((z,g)=>{const p=airIn[g].getPointAt(1-PB/airIn[g].L);return airC([[p.x,p.z],[TX,p.z+14],[TX,z+20],[TX,(z+62)/2],[TX,34],[TX+-4,51],[TX-18,60],[AX+4,51],[AX,36],[AX,22]])});
function airOn(j,c,s){const u=clamp(s/c.L,0,1),p=c.getPointAt(u),t=c.getTangentAt(u);j.x=p.x;j.z=p.z;j.y=5.12;j.h=atan2(-t.x,-t.z);j.p=j.r=0}
const airF=j=>[-sin(j.h),-cos(j.h)],airG=j=>j.st=='in'||j.st=='push'||j.st=='out';
function airStop(j){const[a,b]=airF(j),hit=(x,z,D,W)=>{const u=x-j.x,v=z-j.z,f=u*a+v*b;return f>0&&f<D&&abs(u*b-v*a)<W};for(const o of AIR.j)if(o!==j&&airG(o)&&(hit(o.x,o.z,47,15)||o.st=='push'&&hit(TX,GZ[o.g]-36,47,15)))return true;return hit(P.x-GMP[0],P.z-GMP[1],32,7)&&P.y<8}
function airInit(){for(let g=0;g<(touch?3:4);g++){const j={g,st:'gate',T:[9,48,0,75][g],x:0,y:5,z:0,h:0,p:0,r:0,v:0,s:0};if(g==2){j.st='away';j.T=4}else airOn(j,airIn[g],airIn[g].L);AIR.j.push(j)}}
function airStep(j,dt){j.T-=dt;const A=AIR,I=airIn[j.g],O=airOut[j.g];
 if(j.st=='away'){if(j.T<0&&!A.rw){A.rw=j;j.st='fin';j.d=1150;j.v=64}}
 else if(j.st=='fin'){j.d-=j.v*dt;const d=max(0,j.d);j.x=AX;j.z=50+d;j.h=0;j.y=5.12+(d<70?d*d*.0006:d*.085-3);j.p=d<90?.1:.05;j.r=sin(clockT*.7+j.g)*.018*min(1,d/200);if(j.d<=0){j.st='roll';j.y=5.12;for(const s of[-1,1])for(let i=0;i<5;i++)puff(GMP[0]+AX+s*2.5,.3,GMP[1]+52+i,0xd9dcdc,2.2)}}
 else if(j.st=='roll'){j.z-=j.v*dt;j.v=sqrt(max(81,81+2*6.4*(j.z+262)));j.p=max(0,j.p-dt*.05);j.r=0;if(j.z<=-262){j.st='in';j.s=0;j.v=9}}
 else if(j.st=='in'){const rem=I.L-j.s,w=airStop(j)&&rem>14?0:min(11,sqrt(2*.9*rem)+.25);j.v+=clamp(w-j.v,-5*dt,2*dt);j.s+=max(0,j.v)*dt;airOn(j,I,j.s);if(A.rw===j&&j.x>TX-4)A.rw=null;if(j.s>=I.L-.05){j.st='gate';j.v=0;j.T=32+Math.random()*38}}
 else if(j.st=='gate'){airOn(j,I,I.L);if(j.T<0){const z=GZ[j.g]-22;if(A.j.some(o=>o!==j&&airG(o)&&o.z<z+78)||hypot(P.x-GMP[0]-j.x+18,P.z-GMP[1]-j.z)<24)j.T=2;else{j.st='push';j.s=0}}}
 else if(j.st=='push'){j.s=min(PB,j.s+dt*min(3,.4+j.s*.4));airOn(j,I,I.L-j.s);j.v=0;if(j.s>=PB){if(!j.w)j.w=3.5;if((j.w-=dt)<=0){j.w=0;j.st='out';j.s=0}}}
 else if(j.st=='out'){const z0=j.x>TX-1&&j.z>26&&A.rw!==j;if(z0&&!A.rw)A.rw=j;const w=airStop(j)||z0&&A.rw!==j?0:min(10,sqrt(2*(O.L-j.s))+.3);j.v+=clamp(w-j.v,-5*dt,2*dt);j.s+=max(0,j.v)*dt;airOn(j,O,j.s);if(j.s>=O.L-.05){j.st='to';j.v=0;j.T=2.5}}
 else if(j.st=='to'){if(j.T<0){j.v+=9*dt;j.z-=j.v*dt;if(j.v>52)j.p=min(.17,j.p+dt*.14);if(j.v>60){j.st='up';j.vy=0;j.u=0}}}
 else if(j.st=='up'){j.u+=dt;j.v=min(88,j.v+4*dt);const cr=clamp((250-j.y)/40,0,1);j.vy+=clamp(17*cr-j.vy,-3*dt,6*dt);j.y+=j.vy*dt;j.p+=clamp((.02+.2*cr)-j.p,-.05*dt,.06*dt);const t=j.z<-560?-PI/2-.32:0,e=ang(t-j.h),w=clamp(e*.6,-.13,.13);j.w1=(j.w1||0)+clamp(w-(j.w1||0),-.06*dt,.06*dt);j.h+=j.w1*dt;j.r=j.w1*3.4;const[a,b]=airF(j);j.x+=a*j.v*dt;j.z+=b*j.v*dt;if(j.y>50&&A.rw===j)A.rw=null;if(j.x>MX+500||j.u>90){j.st='away';j.T=6+Math.random()*26;j.w1=0}}}
// 사람과 차가 기체를 뚫고 지나가지 못하게 민다
function airHit(j,dt){const c=P.car,o=c||P;if(c&&c.rot||j.y>9||!c&&P.y>6)return;const[a,b]=airF(j),u=o.x-GMP[0]-j.x,v=o.z-GMP[1]-j.z,f=u*a+v*b,l=u*b-v*a,R=2.3+(c?c.s.w/2:.4);if(abs(f)>19||abs(l)>R)return;const s=l<0?-1:1,k=(R-abs(l))*s;o.x+=b*k;o.z-=a*k;if(c){const q=(c.vx*b-c.vz*a)*s;if(q<0){c.vx-=b*q*s;c.vz+=a*q*s}}if(j.v>5&&(j.ht||0)<clockT){j.ht=clockT+1.5;hurt(min(45,j.v))}}
function air(dt){if(!AIR.j.length)airInit();if(inR){for(const j of AIR.j){airStep(j,dt);if(j.m)j.m.visible=false}airSnd(0);return}let loud=0,pit=0;const far=touch?750:1500;
 for(const j of AIR.j){airStep(j,dt);const d=hypot(j.x+GMP[0]-P.x,j.z+GMP[1]-P.z,j.y-(P.gy||0)),on=j.st!='away'&&d<far;if(on&&!j.m){j.m=new T.Group().add(...mkJet(j.g));j.m.rotation.order='YXZ';scene.add(j.m)}if(!j.m)continue;j.m.visible=on;if(!on)continue;
  j.m.position.set(j.x+GMP[0],j.y,j.z+GMP[1]);j.m.rotation.set(j.p,j.h,j.r);const k=j.m.children;k[2].visible=j.y<45;k[4].visible=(clockT+j.g*.37)%1.1<.12;const sh=d<220;for(let i=0;i<3;i++)k[i].castShadow=sh;airHit(j,dt);
  const w={to:j.T<0?1:.45,up:.85,fin:.55,roll:.8,in:.16,out:.16,push:.08,gate:.03}[j.st],q=w*clamp(1-d/650,0,1)**2.2;if(q>loud){loud=q;pit=w}}
 airSnd(loud,pit)}
function airSnd(v,w=0){if(!ac)return;let s=AIR.snd;if(!s){if(!v)return;s=AIR.snd={};const n=ac.createBufferSource();n.buffer=nb;n.loop=true;s.f=ac.createBiquadFilter();s.f.type='lowpass';s.g=ac.createGain();s.g.gain.value=0;s.o=ac.createOscillator();s.o.type='sawtooth';s.og=ac.createGain();s.og.gain.value=.035;n.connect(s.f);s.f.connect(s.g);s.o.connect(s.og);s.og.connect(s.g);s.g.connect(mast);n.start();s.o.start()}const t=ac.currentTime;s.g.gain.setTargetAtTime(mute||paused||cutQ||cine?0:.7*v,t,.25);s.f.frequency.setTargetAtTime(260+900*w,t,.3);s.o.frequency.setTargetAtTime(500+900*w,t,.4)}
/* 김포공항 출발 안내판: 실제로 움직이는 비행기의 상태를 보여 준다 */
let brdL=null,brdT=0;{const R=RM.air,x=(R.in[0]),z=R.in[1]-(20/2-1.6);label(13,3.3,x,R.y+5.1,z-9.6,0,(g,W,H)=>{g.fillStyle='#0f141b';g.fillRect(0,0,W,H);const t=(a,x,y,c,s=.12,al='left')=>{g.fillStyle=c;g.font=`${H*s}px ${FONT}`;g.textAlign=al;g.textBaseline='middle';g.fillText(a,W*x,H*y)};t('출발 · 도착',.03,.11,'#ffd257',.14);['항공편','행선지','탑승구','상태'].forEach((a,i)=>t(a,[.03,.28,.55,.72][i],.27,'#7f93a8',.09));const S={away:['비행 중','#7f93a8'],fin:['착륙 중','#59c8ff'],roll:['착륙','#59c8ff'],in:['도착','#7fe08a'],gate:['탑승 중','#7fe08a'],push:['출발','#ffd257'],out:['활주로 이동','#ffd257'],to:['이륙','#ff8a5c'],up:['이륙','#ff8a5c']};['제주','부산','여수','도쿄'].forEach((c,i)=>{const y=.42+i*.155,j=AIR.j.find(j=>j.g==i),s=S[j?j.st:'away'];t(['한성 107','주황 224','초록 315','남산 508'][i],.03,y,'#f4f4f2');t(c,.28,y,'#f4f4f2');t(i+1+'번',.55,y,'#f4f4f2');t(s[0],.72,y,s[1])})},1);brdL=labels[labels.length-1]}
