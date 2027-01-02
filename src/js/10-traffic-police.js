/* ───────── 교통과 경찰 ───────── */
const phase=()=>{const t=clockT%22;return t<9?1:t<11?2:t<20?3:4};
const greenAt=(n,i)=>n.e.length<3||n.rot||(n.g[i]?phase()==3:phase()==1);
function route(ax,az,bx,bz,ay=ax===P.x?P.gy:undefined,by=bx===P.x?P.gy:undefined){const A=nearRoad(ax,az,0,ay),Z=nearRoad(bx,bz,0,by);if(A.e===Z.e)return{p:[{e:A.e,d:Z.s>=A.s?1:-1}],s0:A.s,s1:Z.s,len:abs(A.s-Z.s)};
  // 올림픽대로는 두 방향이 나뉘어 있다: 마디(동쪽 방향)와 그 그림자 n.w(서쪽 방향)를 따로 센다
  const bt=n=>n===ND.olJ||n.e.length<3,W=n=>bt(n)||!n.e.some(i=>E[i].xp)?n:n.w=n.w||{e:n.e,o:n},D=new Map(),done=new Set(),put=(n,c,q,g)=>{if(!D.has(n)||c<D.get(n)[0])D.set(n,[c,q,g])},Ax=A.e.xp,Zx=Z.e.xp;
  if(!A.e.ow)put(Ax?W(A.e.a):A.e.a,A.s,null,{e:A.e,d:-1});put(A.e.rp=='wd'?W(A.e.b):A.e.b,A.e.L-A.s,null,{e:A.e,d:1});for(const l of A.e.lks||[])if(l[4]>0&&(l[3]-A.s)*l[2]>0)put(l[0],abs(l[3]-A.s),null,{e:A.e,d:l[2]});
  for(;;){let n=null,b=1e9;for(const[k,v]of D)if(!done.has(k)&&v[0]<b){b=v[0];n=k}if(!n)break;done.add(n);const o=n.o||n;
    if(o.lk&&o.lk[4]<0){const l=o.lk,N=l[5];put(N,b+(l[2]>0?l[1].L-l[3]:l[3])*.72,n,{e:l[1],d:l[2],s:l[3]});continue}
    for(const l of o.lk2||[])if(l[4]>0)put(l[0],b+(l[2]>0?l[3]:l[1].L-l[3])*.72,n,{e:l[1],d:l[2]});
    const mn=o.e.some(i=>E[i].xp)&&!bt(o);for(const i of o.e){const e=E[i],d=e.a===o?1:-1;if(e.ow&&d<0)continue;if(mn&&(e.xp?d>0==!!n.o:n.o?e.rp!='wu':e.rp!='rx'))continue;const m=d>0?e.b:e.a,g={e,d};if(o.lk)g.at=o.lk[3];put(e.xp?(d>0?m:W(m)):e.rp=='wd'?W(m):m,b+e.L*(e.hw==5?1.5:e.xp?.55:e.el?.72:1),n,g)}}
  const zb=Zx?W(Z.e.b):Z.e.b,cs=k=>D.has(k)?D.get(k)[0]:1e9,za=Z.e.rp=='wu'?W(Z.e.a):Z.e.a,u=cs(za)+Z.s,v=Z.e.ow?1e9:cs(zb)+Z.e.L-Z.s;let n=u<=v?za:zb;const l0={e:Z.e,d:u<=v?1:-1};if(Z.e.rp=='wd')l0.at=Z.e.wS;const p=[l0];for(;;){const[,q,g]=D.get(n);p.unshift({...g});if(!q)break;n=q}if(p.length>1&&p[0].e===p[1].e&&p[1].at==null&&p[1].s==null)p.shift();return{p,s0:A.s,s1:Z.s,len:min(u,v)}}
function routePts(r){const o=[];r.p.forEach((g,i)=>{const e=g.e;let a=i?g.s??(g.d>0?0:e.L):r.s0,b=i==r.p.length-1?r.s1:r.p[i+1].at??(g.d>0?e.L:0);const n=max(1,Math.ceil(abs(b-a)/12));for(let k=0;k<=n;k++){const p=at(e,lerp(a,b,k/n));o.push([p.x,p.z])}});return o}
const s0Of=n=>n.s??(n.d>0?0:n.e.L),remOf=a=>a.n&&a.n.at!=null?(a.n.at-a.s)*a.d:a.d>0?a.e.L-a.s:a.s;
const turnOf=(a,n)=>{const p=at(a.e,n.at??(a.d>0?a.e.L:0)),q=at(n.e,s0Of(n)),k=a.d*n.d;return atan2((p.tx*q.tz-p.tz*q.tx)*k,(p.tx*q.tx+p.tz*q.tz)*k)}; // + 우회전, - 좌회전
let DT=.016;
function setAI(c,e,d,s,q){if(e.ow)d=1;c.ai={e,d,s,q:q||null,n:null,l:floor(Math.random()*e.n),o:null};c.role='traffic'}
function nextE(a,c){const n=a.d>0?a.e.b:a.e.a;if(c&&c.ns){const e=NSZ.map(z=>z.e).find(e=>e!==a.e&&(e.a===n||e.b===n));return e?{e,d:e.a===n?1:-1}:{e:a.e,d:-a.d}}if(a.q){return a.q.shift()||null}if(n.lk&&a.e.rp=='wu')return{e:n.lk[1],d:n.lk[2],s:n.lk[3]};const mn=(a.e.xp||a.e.rp)&&n!==ND.olJ&&n.e.some(i=>E[i].xp),we=a.e.xp?a.d<0:a.e.rp=='wd';const o=[],p=at(a.e,a.d>0?a.e.L:0);for(const i of n.e){const e=E[i];if(e===a.e)continue;const d=e.a===n?1:-1;if(e.ow&&d<0)continue;if(mn){if(e.xp?d<0!=we:e.rp!=(we?'wu':'rx')||c&&a.l!=a.e.n-1||Math.random()<.5)continue;o.push({e,d});continue}const q=at(e,d>0?0:e.L),t=(p.tx*q.tx+p.tz*q.tz)*a.d*d;o.push({e,d});if(t>.7)o.push({e,d},{e,d});if(e.hw==5&&o.length>1&&Math.random()<.6)o.splice(o.length-1,1)}if(c&&BL[c.t]){const g=o.filter(q=>q.e.bz);if(g.length)return pick(g)}if(c&&(BL[c.t]||c.t=='truck')){const g=o.filter(q=>q.e.hw>=8&&abs(turnOf(a,q))<.6);if(g.length)return pick(g)}return o.length?pick(o):{e:a.e,d:-a.d}}
// 도로 곡선을 따라가는 목표점
function follow(a,c,look,lane){for(let k=0;k<2;k++){const p=at(a.e,a.s);a.s=clamp(a.s+clamp((c.x-p.x)*p.tx+(c.z-p.z)*p.tz,-4,4),0,a.e.L)}let rem=remOf(a);
  if(a.e.lks&&!a.q&&!a.n&&a.d)for(const l of a.e.lks){const r=(l[3]-a.s)*a.d;if(l[4]>0&&l[2]==a.d&&a.l==a.e.n-1&&r>20&&r<80&&a.lt!==l){a.lt=l;if(!BL[c.t]&&c.t!='kick'&&Math.random()<.4){a.n={e:l[6],d:1,at:l[3]};a.nl=0;rem=r}}}
  if(a.q&&!a.n&&a.q[0]&&a.q[0].at!=null)rem=(a.q[0].at-a.s)*a.d;
  if(!a.n&&rem<85){a.n=nextE(a,c);if(a.n&&a.l!=null){const t=turnOf(a,a.n),m=a.n.e.n-1;if(t>.55){a.wl=a.e.n-1;a.nl=m}else if(t<-.55){a.wl=a.e.bz&&!BL[c.t]?1:0;a.nl=0}else a.nl=min(a.l,m);if(a.n.e.bz)a.nl=BL[c.t]?0:max(1,a.nl);if(a.n.e.rp){a.wl=a.e.n-1;a.nl=0}else if(a.e.rp&&(a.n.e.xp||a.n.s!=null)){a.wl=null;a.nl=a.n.e.n-1}}}if(a.n&&rem<max(1.2+c.s.L*.1,min(10,a.n.e.hw*.65))){a.wl=null;a.e=a.n.e;a.d=a.n.d;a.s=s0Of(a.n);a.n=null;if(a.l!=null){a.l=a.nl??0;a.o=laneO(a.e,a.l)}rem=a.e.L}
  if(a.wl!=null&&(!isl(a.e,a.d,a.s,10,34)||(a.l==0)==(a.wl==0))){a.l=a.wl;a.wl=null}
  let e=a.e,d=a.d,s=a.s+d*look;if(look>rem&&a.n){e=a.n.e;d=a.n.d;s=s0Of(a.n)+d*(look-rem)}if(a.l==1&&isl(a.e,a.d,a.s))a.l=2;const T0=laneO(a.e,a.l);a.o=a.o==null?T0:a.o+clamp(T0-a.o,-1.9*DT,1.9*DT);const l=lane??(e===a.e&&d===a.d?a.o:laneO(e,a.nl)),q=off(e,s,d*l);return{x:q[0],z:q[1],rem,h:atan2(q[2].tx*d,q[2].tz*d)}}
// 앞길의 굽은 정도를 미리 보고, 접지력으로 돌 수 있는 속도까지 제때 줄인다
function curveV(a,c,g=5.2,bk=4.2){let v=99,ph=null,px=0,pz=0;const rem=remOf(a);for(let D=0;D<=78;D+=6){let e=a.e,d=a.d,s=a.s+d*D;if(D>rem){if(!a.n)break;e=a.n.e;d=a.n.d;s=s0Of(a.n)+d*(D-rem);if(s<0||s>e.L)break}const p=at(e,s),h=atan2(p.tx*d,p.tz*d);if(ph!=null){const k=abs(ang(h-ph))/6;if(k>.004)v=min(v,sqrt(g/k+2*bk*max(0,D-7)))}ph=h}return max(v,5.5)}
function aiDrive(c,dt){const a=c.ai,kk=c.t=='kick',t=follow(a,c,(kk?3.4:5)+abs(c.vf)*.42+(BS[c.t]?3:0),kk?c.walkway&&!a.e.br&&!a.e.el?a.e.hw+2.9:a.e.hw-.75:undefined),n=a.n&&a.n.at!=null?a.n.e.a:a.d>0?a.e.b:a.e.a,j=(a.n&&a.n.at!=null?0:a.d>0?a.e.j1:a.e.j0)+6.5+c.s.L/2;let want=a.fast||(a.e.xp?24:a.e.rp?14:a.e.el?17:a.e.hw==5?9:a.e.hw>=9?14:12);
  if(!a.n&&a.q&&t.rem<14){a.done=true;want=0}
  const stop=()=>{want=min(want,sqrt(max(0,t.rem-j)*7))};const red=!greenAt(n,a.e.i),tb=tailBite(c,a,n,t.rem,j,red);if(!a.q&&!a.run&&red&&!tb&&t.rem>j-3)stop();if(tailWait(c,dt))want=0;
  // 교차로 양보: 좌회전은 맞은편 차를 보내고, 안에 남은 차가 있으면 정지선에서 기다린다
  if(!a.run&&n.e.length>2&&!(a.n&&(a.e.xp||a.e.rp)&&(a.n.e.xp||a.n.e.rp))&&t.rem>j-2.5&&t.rem<j+16){const S0=sin(c.h),Q0=cos(c.h),lf=a.n&&turnOf(a,a.n)<-.5;let y=false;for(const o of cars){if(o===c||o.rot||abs(o.y-c.y)>4)continue;const u=o.x-n.x,v=o.z-n.z,d2=hypot(u,v);if(d2>46)continue;const k=cos(o.h-c.h),v0=abs(o.vf);if(d2<j-1&&k<.8&&((o.x-c.x)*S0+(o.z-c.z)*Q0)>0&&(k>-.8||lf)){y=true;break}if(lf&&k<-.6&&v0>2.5&&u*sin(o.h)+v*cos(o.h)<2&&!(o.ai&&o.ai.n&&turnOf(o.ai,o.ai.n)<-.5)){y=true;break}}if(y&&(c.yd=(c.yd||0)+dt)<9)stop();else if(!y)c.yd=0}else c.yd=0;
  // 버스는 정류장에 선다
  if(BL[c.t]&&(a.e.bz||c.ns&&a.e.sz)){const z=(a.e.bz||a.e.sz).find(z=>z.d==a.d),q=z&&(z.s-a.s)*a.d;if(z&&a.l==0&&q>-1&&q<30&&a.bs!==z){want=min(want,sqrt(max(0,q)*6));if(q<2.5&&abs(c.vf)<1&&busAtStop(c,z,dt))a.bs=z;else if(c.bt>0)want=0}}
  // 길가 정류장: 바깥 차로로 붙어 선다
  if(BL[c.t]&&c.bdr&&!c.ns&&a.e.cz){const z=a.e.cz.find(z=>z.d==a.d),q=z&&(z.s-a.s)*a.d;if(z&&q>-1&&q<46&&a.bs!==z){a.l=a.e.n-1;a.wl=null;if(q<30)want=min(want,sqrt(max(0,q)*6));if(q<2.5&&abs(c.vf)<1&&busAtStop(c,z,dt))a.bs=z;else if(c.bt>0)want=0}}
  if(a.n&&t.rem<20){const p=at(a.e,a.n.at??(a.d>0?a.e.L:0)),q=at(a.n.e,s0Of(a.n));if((p.tx*q.tx+p.tz*q.tz)*a.d*a.n.d<.75)want=min(want,7)}
  const e=ang(atan2(t.x-c.x,t.z-c.z)-c.h);if(abs(e)>.3)want=min(want,6.5);want=min(want,curveV(a,c));
  const S=sin(c.h),Q=cos(c.h),look=6+c.vf*1.5+c.s.L/2;let block=false;const chk=(x,z,w,r,vl=0)=>{const u=x-c.x,v=z-c.z,f=u*S+v*Q,l=abs(-u*Q+v*S);if(f>0&&f<look+r&&l<w){const g=f-c.s.L/2-r-2;want=min(want,g<0?0:sqrt(vl*vl+4.6*g));block=true}};
  for(const o of cars)if(o!==c&&!o.rot&&abs(o.y-c.y)<4&&abs(o.x-c.x)+abs(o.z-c.z)<30){const k=cos(o.h-c.h);chk(o.x,o.z,k<-.6?1.1:1.05+(o.s.w/2)*.75,o.s.L/2*abs(k)+.6,k>.5?max(0,o.vf*k-.5):0);
    // 서로 엇갈려 지나갈 때: 몇 초 뒤 자리가 겹치면 뒤에 닿을 쪽이 먼저 줄인다
    if(abs(k)<.88||o===P.car&&k>-.95){const x0=o.x-c.x,z0=o.z-c.z,f0=x0*S+z0*Q;if(f0>-1){const q=sqrt(max(0,1-k*k)),hw=(c.s.w+o.s.w*abs(k)+o.s.L*q)/2+.5,hl=(c.s.L+o.s.L*abs(k)+o.s.w*q)/2+.8,back=-(x0*sin(o.h)+z0*cos(o.h));for(let i=1;i<6;i++){const T1=i*.42,u=x0+(o.vx-c.vx)*T1,v=z0+(o.vz-c.vz)*T1;if(abs(u*S+v*Q)<hl&&abs(-u*Q+v*S)<hw){if(o===P.car||f0>back||abs(o.vf)<1&&f0>0)want=min(want,max(0,(i-2)*2));break}}}}}
  if(!a.e.el)for(const o of peds)if(o.b.g.visible&&!o.down)chk(o.x,o.z,1.3,.4);if(!P.car&&abs(P.gy-c.y)<4)chk(P.x,P.z,1.5,.4);
  if(block&&c.vf<.7){c.stuck+=dt;if(c.stuck>3&&near(c)<30&&!c.honk){c.honk=5;sfx.horn(.05,.35)}if(c.stuck>11){if(near(c)>42&&placeTraffic(c,80,185))return;want=2.2;if(c.stuck>13)c.stuck=4}}else if(!block)c.stuck=0;c.honk=max(0,(c.honk||0)-dt);
  // 앞이 느리면 옆 차로가 비었을 때 차로 변경
  if(block&&a.e.n>1&&!(BL[c.t]&&a.e.bz)&&!a.n&&want<9&&c.vf>1.5&&Math.random()<dt*1.4){const l=a.l+(a.l==0?1:a.l==a.e.n-1||Math.random()<.5?-1:1),m=laneO(a.e,l)-laneO(a.e,a.l);if(l>=(a.e.bz?1:0)&&l<a.e.n&&!cars.some(o=>{if(o===c)return false;const u=o.x-c.x,v=o.z-c.z,f=u*S+v*Q,k=-u*Q+v*S;return abs(k-m)<2.2&&f>-9-max(0,o.vf-c.vf)*2.5-o.s.L/2&&f<14+c.vf*.8+o.s.L/2})&&!(l==1&&isl(a.e,a.d,a.s,6,70)))a.l=l}
  if(kk){want=min(want,a.e.el?0:7);if(abs(c.vf)<.5&&(c.sl=(c.sl||0)+dt)>3){c.sl=0;c.walkway=!c.walkway}}
  if(a.push){want=max(want,6);c.daze=0}/* 거리 사건의 차는 막히면 밀고 나간다 */
  if(c.daze>0){c.daze-=dt;want=0}
  c.st=clamp(-e*2.4+(kk&&c.rider2?sin(clockT*2.7+c.r*9)*.13:0),-1,1);c.th=want>c.vf+.3?min(1,(want-c.vf)*.4):want<c.vf-.25?-min(1,(c.vf-want)*(block||want<.5?.95:.45)):0;if(want<.5&&c.vf<.4){c.th=0;c.vx*=.8;c.vz*=.8}c.hb=false}
const rr2=(a,b)=>a+Math.random()*(b-a);
// 주인공 주변 도로 표본
let NR=[],nrT=0,lateOn=0;function scan(){if(LATER.size&&lateOn)grow(230);NR=[];for(const e of E)for(let s=e.j0+9;s<e.L-e.j1-9;s+=9){const p=e.q[min(e.q.length-1,Math.round(s/e.ds))],d=hypot(p[0]-P.x,p[1]-P.z);if(d<230)NR.push([e,s,d])}}
const FLEET=['sedan','sedan','gran','gran','gen','hatch','casp','suv','suv','ev','ioniq','mini','taxi','taxi','taxi','truck','truck','scooter','scooter','scooter','kick','kick'];for(const k of MOREF)for(let i=MORE[k].S.f*2;i>0;i--)if(i>=1||Math.random()<i)FLEET.push(k);{const n=FLEET.length/22;for(const k of['taxi','taxi','taxi','scooter','scooter','kick','truck'])for(let i=1;i<n;i++)FLEET.push(k)}
function placeTraffic(c,lo=85,hi=185){c.ns=0;for(let n=0;n<40&&NR.length;n++){const[e,s,q]=pick(NR);if(q<lo||q>hi||BS[c.t]&&e.hw<8||e.hw==5&&Math.random()<.6)continue;if(Math.random()>(e.n+1)/5)continue;const d=e.ow||Math.random()<.5?1:-1,l0=BL[c.t]?(e.bz?0:e.n-1):BS[c.t]||c.t=='truck'||c.s.hv?e.n-1:floor(Math.random()*e.n),l1=e.bz&&!BL[c.t]?max(1,l0):l0,l=l1==1&&isl(e,d,s)?2:l1,[x,z,p]=off(e,s,d*laneO(e,l));if(cars.some(o=>o!==c&&hypot(o.x-x,o.z-z)<19+c.s.L/2))continue;Object.assign(c,{x,z,y:roadY(e,s),h:atan2(p.tx*d,p.tz*d),vx:p.tx*d*8,vz:p.tz*d*8,hp:c.s.hp,stuck:0,daze:0});setAI(c,e,d,s);c.ai.l=l;c.ai.o=laneO(e,l);return true}}
function newTraffic(lo){const t=pick(FLEET),c=mkCar(t,2280,-1725,0);c.drv='npc';if(t=='scooter'){const l=pick(LOOKS);c.rider=mkBody(l);c.rider.look=l}else if(t=='kick'){kickCrew(c,Math.random()<.62);c.walkway=Math.random()<.4}else c.rude=!BS[t]&&Math.random()<.18;if(BRTX[t])busFit(c,pick(BRTX[t]));if(!placeTraffic(c,lo))return rmCar(c);if(t=='kick'&&(c.ai.e.el||c.ai.e.xp))return rmCar(c);if(t=='kick')c.ai.run=Math.random()<.6?1:0}
function park(c){if(c.ill)return illPark(c);if(c.t=='kick')return kickPark(c);if(Math.random()<.68&&lotPark(c))return true;for(let n=0;n<40&&NR.length;n++){const[e,s0,q]=pick(NR);if(e.br||e.hw>8||e.hw==5||nearCur(e,s0,22)||q<(started?70:12)||q>185)continue;const s=s0+rr2(-3,3),d=Math.random()<.5?1:-1,[x,z,p]=off(e,s,d*(e.hw-1.15));if(cars.some(o=>o!==c&&hypot(o.x-x,o.z-z)<7))continue;Object.assign(c,{x,z,y:hgt(x,z),h:atan2(p.tx*d,p.tz*d),vx:0,vz:0,hp:c.s.hp});return true}}
let heat=0,wanted=0,seen=0,arrest=0;
function addHeat(v){if(P.down>0)return;const o=wanted;heat=min(5.6,heat+v);wanted=min(5,floor(heat));seen=0;if(wanted>o&&o==0)news('경찰이 출동했다')}
function copDrive(c,dt){const tx0=P.x,tz0=P.z,d=hypot(tx0-c.x,tz0-c.z);c.rt=(c.rt||0)-dt;let tx,tz,far=0;
  const clear=d<60&&abs(c.y-P.gy)<5&&los(c.x,c.z,tx0,tz0,c.y,P.gy)&&!inRiver(lerp(c.x,tx0,.5),lerp(c.z,tz0,.5));
  if(clear){const l=P.car?min(.8,d/40):0;tx=tx0+(P.car?P.car.vx*l:0);tz=tz0+(P.car?P.car.vz*l:0);c.sees=true;c.nav=null}
  else{c.sees=false;if(!c.nav||c.rt<=0&&!c.nav.n){const r=route(c.x,c.z,tx0,tz0,c.y,P.gy);c.nav={e:r.p[0].e,d:r.p[0].d,s:r.s0,q:r.p.slice(1),n:null,s1:r.s1};c.rt=2.2}
    const t=follow(c.nav,c,7+abs(c.vf)*.45,2.6);tx=t.x;tz=t.z;far=abs(ang(t.h-c.h));if(!c.nav.q.length&&!c.nav.n&&(c.nav.s-c.nav.s1)*c.nav.d>-4){tx=tx0;tz=tz0}}
  const e=ang(atan2(tx-c.x,tz-c.z)-c.h);let want=wanted>3?40:33;if(abs(e)>.5)want=10;else if(far>.45)want=14;if(c.nav&&!clear)want=min(want,curveV(c.nav,c,7,5.5));if(clear&&(!P.car||abs(P.car.vf)<3)&&d<16)want=d<8?0:6;
  if(c.rev>0){c.rev-=dt;c.th=-1;c.st=e>0?1:-1;return}
  if(want>3&&abs(c.vf)<1.2){c.stuck+=dt;if(c.stuck>1.3){c.stuck=0;c.rev=1.1;c.nav=null;if((c.jam=(c.jam||0)+1)>4&&d>60){c.jam=0;if(placeTraffic(c,70,150)){c.role='cop';c.ai=null}}}}else c.stuck=0;
  c.st=clamp(-e*2.4,-1,1);if(c.role=='hunter')want=min(want,c.ho||(opt.easy?22:25));c.th=want>c.vf?1:c.vf-want>3?-1:0;c.hb=abs(e)>1.1&&c.vf>12;if(want==0&&abs(c.vf)<2){c.vx*=.9;c.vz*=.9;c.th=0}
  if(c.role=='cop'&&c.hp>0&&!P.car&&d<17&&abs(c.vf)<4&&!c.out){c.out=mkPed('cop',c.x-cos(c.h)*1.7,c.z+sin(c.h)*1.7,L_COP);c.out.home=c;c.ds='R';c.dot=1.6;say3(c.out,pick(['거기 서!','손 들어 주세요!','잠깐 얘기 좀 합시다!']))}}
const NC=[0,1,2,3,4,6];let copT=0;
function police(dt){
  const cs=cars.filter(c=>c.role=='cop');copT-=dt;
  if(wanted&&cs.length<NC[wanted]&&copT<=0){copT=1.6;const c=mkCar(wanted>4&&Math.random()<.4?'apc':'cop',2280,-1725,0);c.drv='npc';if(placeTraffic(c,65,170)){c.role='cop';c.ai=null}else rmCar(c)}
  if(wanted){const s=cs.some(c=>c.sees)||peds.some(p=>p.role=='cop'&&hypot(p.x-P.x,p.z-P.z)<30);seen=s?0:seen+dt;if(seen>7){heat-=dt*.28;if(floor(heat)<wanted){wanted=max(0,floor(heat));if(!wanted){heat=0;news('추적을 따돌렸다')}}}}else heat=max(0,heat-dt*.03);
  let g=0;for(const p of[...peds])if(p.role=='cop'){const d=hypot(p.x-P.x,p.z-P.z);if(!wanted||d>70||P.car&&d>22){if(p.home)p.home.out=null;rmPed(p)}else if(d<2&&!p.down&&(!P.car||abs(P.car.vf)<2.5))g=1}
  if(!g&&P.car&&abs(P.car.vf)<2&&cs.filter(c=>hypot(c.x-P.x,c.z-P.z)<4+P.car.s.L/2).length)g=BS[P.car.t]?.18:.32;
  arrest=clamp(arrest+(g?dt*g*.55:-dt*.8),0,1);if(arrest>=1)busted();
  if(!wanted)for(const c of cs){if(near(c)>90){rmCar(c);continue}const r=nearRoad(c.x,c.z,0,c.y),p=at(r.e,r.s);c.nav=null;setAI(c,r.e,p.tx*sin(c.h)+p.tz*cos(c.h)>=0?1:-1,r.s)}
}


