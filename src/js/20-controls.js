/* ───────── 조작 ───────── */
function key(k){if(mg){if(k=='Space')mgPress();return}if(cutQ){if(k=='Space'||k=='KeyE')advCut();return}if(!started||paused&&k!='Escape'&&k!='KeyM')return;
  if(k=='Escape'||k=='KeyM')return pause(!paused);if(P.down>0)return;
  if(k=='KeyE'){if(use)use.fn();else if(P.car)leave();else{const c=nearCar();if(c)enter(c)}}
  if(k=='KeyF'&&!P.car||k=='KeyF'&&P.wpn)punch();if(k=='Digit1')P.wpn=0;if(k=='Digit2'||k=='KeyG'){if(S.gun)P.wpn=k=='KeyG'?1-P.wpn:1;else news('아직 총이 없다')}if(k=='KeyQ')toss();if(k=='KeyT')call();if(k=='KeyR'&&P.car){radio=(radio+1)%4;rS=0;$('radio').textContent=ST[radio]}
  if(k=='KeyH'&&P.car){sfx.horn();for(const p of peds)if(p.role=='walk'&&p.st=='walk'&&near(p)<14&&Math.random()<.5){p.st='flee';p.t=2}for(const c of cars)if(near(c)<16)c.stuck=max(c.stuck,6)}}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey)return;if(started&&['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code)&&!paused)e.preventDefault();if(!e.repeat){K[e.code]=true;key(e.code)}});addEventListener('keyup',e=>K[e.code]=false);addEventListener('blur',()=>{for(const k in K)K[k]=false});
const cvs=$('v');let drag=null;const look=(x,y)=>{cy-=x*.0026;cp=clamp(cp+y*.0022,-.25,1.1);lookT=0};
cvs.addEventListener('pointerdown',e=>{if(!started||paused)return;if(e.pointerType=='mouse'){if(document.pointerLockElement){if(e.button==0)punch();return}try{const p=cvs.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch{}}drag={id:e.pointerId,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(document.pointerLockElement){look(e.movementX,e.movementY);return}if(drag&&drag.id==e.pointerId){const k=e.pointerType=='touch'?2.2:1;look((e.clientX-drag.x)*k,(e.clientY-drag.y)*k);drag.x=e.clientX;drag.y=e.clientY}});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(drag&&drag.id==e.pointerId)drag=null});
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&started&&!paused&&document.hasFocus())lookT=0});
if(touch){document.body.classList.add('touch');const j=$('joy'),n=j.firstElementChild;let id=null;const mv=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/52,y=(e.clientY-r.top-r.height/2)/52;const l=hypot(x,y);if(l>1){x/=l;y/=l}joy.x=abs(x)<.12?0:x;joy.y=abs(y)<.12?0:-y;n.style.transform=`translate(${x*40}px,${y*40}px)`};
  j.addEventListener('pointerdown',e=>{id=e.pointerId;j.setPointerCapture(id);mv(e)});j.addEventListener('pointermove',e=>{if(e.pointerId==id)mv(e)});for(const q of['pointerup','pointercancel'])j.addEventListener(q,()=>{id=null;joy.x=joy.y=0;n.style.transform=''});
  document.querySelectorAll('#touch [data-k]').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();if(k=='ShiftLeft'){joy.run=!joy.run;b.classList.toggle('m',joy.run);return}K[k]=true;key(k)});for(const q of['pointerup','pointercancel','pointerleave'])b.addEventListener(q,()=>{if(k!='ShiftLeft')K[k]=false})})}
function pause(v){if(cutQ||mg||!$('cr').hidden)return;paused=v;if(v)chapters();$('pause').hidden=!v;$('touch').hidden=!touch||v;if(v){if(document.pointerLockElement)document.exitPointerLock();drawMap(fullG,1400,1,true);$('pinfo').textContent=S.debt?`남은 빚 ${won(S.debt)}`:'빚 청산 완료';$('ptok').textContent=`이야기 ${min(S.mi,MIS.length)}/${MIS.length} · 결말 ${Object.keys(S.end||{}).length}/3 · 숨은 금화 ${S.tok.length}/20`;$('resume').focus();engineSnd();music()}else last=performance.now()}
function chapters(){const e=$('chs');e.textContent='';MIS.forEach((m,i)=>{const b=document.createElement('button');b.textContent=i<=(S.max||0)?m.n:'???';b.disabled=i>(S.max||0);if(i==S.mi)b.className='on';b.onclick=()=>{pause(false);if(P.car)leave(true);[P.x,P.z]=m.at.p;P.gy=hgt(P.x,P.z);if(i>3)S.gun=1;startM(i)};e.append(b)})}
$('resume').onclick=()=>pause(false);$('snd').onclick=()=>{mute=!mute;$('snd').textContent=mute?'소리 켜기':'소리 끄기'};
$('gq').onclick=()=>setGfx({q:(gfx.q+2)%3});$('gm').onclick=()=>setGfx({mb:!gfx.mb});if(!HQ)$('gm').hidden=$('gq').hidden=true;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!paused&&!cutQ&&!mg)pause(true)});

