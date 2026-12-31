/* ───────── 화면 표시 ───────── */
let sayQ=[],sayT=0,newsT=0,bigT=0;
const talk=(w,t)=>sayQ.push([w,t]);
function news(t){sayQ=sayQ.filter(q=>q[0]);sayQ.unshift(['',t]);sayT=0}
function big(t,s){$('big').hidden=true;void $('hud').offsetWidth;$('big').hidden=false;$('big').children[0].textContent=t;$('big').children[1].textContent=s;bigT=3.4}
const bubs=[];function say3(o,t){if(near(o)>45)return;let b=bubs.find(b=>b.t<=0);if(!b){if(bubs.length>6)return;const e=document.createElement('div');e.className='bub';$('bubs').append(e);bubs.push(b={e})}b.o=o;b.t=2;b.e.textContent=t;b.e.hidden=false}
const V=new T.Vector3();let rnT=0;
function ui(dt){fonStep(dt);sayT-=dt;if(sayT<=0){const q=sayQ.shift();$('say').textContent='';if(q){if(q[0]){const b=document.createElement('b');b.textContent=q[0];$('say').append(b)}$('say').className=q[0]?'':'n';const m=document.createElement('span');m.textContent=q[1];$('say').append(m);sayT=1.4+q[1].length*.075}else sayT=.1}
  if(bigT>0&&(bigT-=dt)<=0)$('big').hidden=true;$('say').classList.toggle('x',bigT>0);flash=max(0,flash-dt);$('flash').style.opacity=flash;
  for(const b of bubs){if(b.t<=0)continue;b.t-=dt;V.set(b.o.x,hgt(b.o.x,b.o.z)+2.3,b.o.z).project(cam);if(b.t<=0||V.z>1){b.e.hidden=true;continue}b.e.hidden=false;b.e.style.transform=`translate(-50%,-100%) translate(${(V.x+1)/2*innerWidth}px,${(1-V.y)/2*innerHeight}px)`}
  $('money').textContent=won(P.money);$('hp').style.width=max(0,P.hp)+'%';$('hp').className=P.hp<35?'low':'';$('cross').hidden=!(P.wpn&&S.gun);document.body.classList.toggle('car',!!P.car&&!P.car.rot);$('ammo').textContent=P.wpn&&S.gun?P.mag+' / 12':'';const c=P.car;$('car').hidden=$('spd').hidden=!c;if(c){$('cname').textContent=c.s.n;$('chp').style.width=max(0,c.hp/c.s.hp*100)+'%';$('chp').className=c.hp<c.s.hp*.35?'low':'';{const f=clamp(abs(c.vf)/(c.s.max*1.05),0,1);$('arc').style.strokeDasharray=f*100+' 200';$('spd').className=f>.86?'hot':''}$('kmh').textContent=Math.round(abs(c.vf)*3.6)}
  if((rnT-=dt)<0){rnT=.5;const r=nearRoad(P.x,P.z);$('rname').textContent=GK[gi(P.x,P.z)]==1&&PLZ.some(q=>hypot(q[0]-P.x,q[1]-P.z)<2)?'광화문광장':(lmAt=LMK.find(l=>hypot(l[1]-P.x,l[2]-P.z)<34))?(lmSee(),lmAt[0]):(r.d<r.e.hw+14?r.e.nm:'골목길')+' · '+guOf(P.x,P.z)}
  $('clock').textContent=String(floor(tod)).padStart(2,'0')+':'+String(floor(tod%1*6)*10).padStart(2,'0');[...$('heat').children].forEach((e,i)=>e.className=i<wanted?'on':'');$('heat').className=(wanted?'on ':'')+(seen>7?'cool':'');
  let h='';if(arrest>.08)h='붙잡히는 중! 도망쳐요';else if(use)h=(touch?'':'[E] ')+use.txt;else if(!c&&!P.fly&&nearCar())h=(touch?'':'[E] ')+nearCar().s.n+' 타기';$('hint').hidden=!h;if(touch){const b=$('actb'),t=h&&arrest<=.08?use?/들어가기/.test(use.txt)?'들어가기':/^버스 타기/.test(use.txt)?'타기':'행동':'타기':'행동',on=t!='행동'||!!use;if(b.textContent!=t)b.textContent=t;b.classList.toggle('go',on)}if($('hint').dataset.t!=h){$('hint').dataset.t=h;const k=h.startsWith('[E] ');$('hint').textContent=k?h.slice(4):h;if(k){const b=document.createElement('kbd');b.textContent='E';$('hint').prepend(b)}}}
// 명소에 처음 가면 기록하고 구경값을 준다
let lmAt=null;function lmSee(){const n=lmAt[0];if(mis||cutQ||cine||wanted||(S.lm||[]).includes(n))return;S.lm=[...(S.lm||[]),n];P.money+=50000;news(`명소 ${S.lm.length}/${LMK.length} ${n} (₩50,000)`);sfx.coin();save()}
let gps=[],routeT=0;
function drawMap(g,S,sc,full){const cx=S/2,t=target();g.save();const K2=full&&full.k||g.canvas.width/(2*MX);g.fillStyle='#6f9568';g.fillRect(0,0,g.canvas.width,g.canvas.height);
  if(full&&full.k){g.translate(g.canvas.width/2,g.canvas.height/2);g.scale(K2,K2);g.translate(-full.x,-full.z)}else if(full){g.scale(K2,K2);g.translate(MX,MZ)}else{g.translate(cx,S*.6);g.scale(sc,sc);g.rotate(cy-PI);g.translate(-P.x,-P.z)}
  g.drawImage(mapC,-MX,-MZ,2*MX,2*MZ);const u=full?1/K2:1/sc;if(full){g.font=`${(full.k?22:13.5)*u}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=4*u;g.strokeStyle='#fffc';g.fillStyle='#3a332b';for(const k in ND){const n=ND[k];if(n.e.length<(full.k&&full.k<1?4:3))continue;g.strokeText(n.n,n.x,n.z);g.fillText(n.n,n.x,n.z)}g.strokeText('광화문광장',PLZ.f[0]-48,PLZ.f[1]-40);g.fillText('광화문광장',PLZ.f[0]-48,PLZ.f[1]-40)}
  if(full&&(!full.k||full.k<.7)){g.font=`${30*u}px ${FONT}`;g.fillStyle='#1d4f9a88';for(const[n,x,z]of GU)g.fillText(n,x,z)}if(full){g.font=`${(full.k?21:12.5)*u}px ${FONT}`;g.fillStyle='#8a2f6b';for(const l of LMK){g.beginPath();g.arc(l[1],l[2],5*u,0,7);g.fill();g.strokeText(l[0],l[1],l[2]-14*u);g.fillText(l[0],l[1],l[2]-14*u)}}
  if(t&&gps.length){g.strokeStyle='#e23a2e';g.lineWidth=7*u;g.lineJoin='round';g.beginPath();g.moveTo(P.x,P.z);for(const n of gps)g.lineTo(n[0],n[1]);g.lineTo(t[0],t[1]);g.stroke()}
  const dot=(x,z,c,r,tx)=>{let px=x,pz=z;if(!full){const d=hypot(x-P.x,z-P.z),m=S*.52/sc;if(d>m){if(!tx||tx!='!')return;px=P.x+(x-P.x)/d*m*.8;pz=P.z+(z-P.z)/d*m*.8}}g.save();g.translate(px,pz);if(!full)g.rotate(PI-cy);g.fillStyle='#fff';g.beginPath();g.arc(0,0,(r+3)*u,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(0,0,r*u,0,7);g.fill();if(tx){g.fillStyle='#fff';g.font=`${r*1.35*u}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(tx,0,.5*u)}g.restore()};
  for(const s of SHOPS)dot(s.x,s.z,s.c,full?12:10,s.i);
  for(const c of cars)if(c.role=='cop'&&wanted)dot(c.x,c.z,'#2456e0',8);for(const c of cars)if(c.role=='hunter')dot(c.x,c.z,'#15161a',8);else if(c.role=='prey')dot(c.x,c.z,'#e8b52c',9);for(const p of peds)if(foe(p))dot(p.x,p.z,'#5a1fa8',7);
  if(t)dot(t[0],t[1],'#e23a2e',full?18:13,'!');
  g.translate(P.x,P.z);g.rotate(PI-P.h);g.scale(u,u);g.fillStyle='#16130f';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(0,-16);g.lineTo(11,12);g.lineTo(0,6);g.lineTo(-11,12);g.closePath();g.stroke();g.fill();g.restore()}
const miniG=$('mini').getContext('2d');

