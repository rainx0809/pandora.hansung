/* ───────── 조작 ───────── */
function key(k){if(cine){if(k=='Space'||k=='KeyE'||k=='Escape'||k=='Enter')if(!cine.live)skip();return}if(mg){if(k=='Space')mgPress();return}if(cutQ){if(k=='Space'||k=='KeyE')advCut();return}if(!started||paused&&k!='Escape'&&k!='KeyM')return;if(evq&&(k=='KeyY'||k=='KeyN')){evAns(k=='KeyY');return}
  if(shotM&&!paused){if(k=='KeyF')flip();else if(k=='Enter')snapQ=1;else if(k=='KeyP'||k=='Escape'){endShot();if(k=='KeyP')openFon('home');else lock()}return}if(k=='KeyP')return fon?closeFon():openFon();
  if(k=='Escape'||k=='KeyM')return pause(!paused);if(P.down>0||P.fly)return;
  if(k=='KeyE'){if(use)use.fn();else if(P.car)leave();else{const c=nearCar();if(c)enter(c)}}
  if(k=='KeyF'&&!P.car||k=='KeyF'&&P.wpn)punch();if(k=='Digit1')P.wpn=0;if(k=='Digit2'||k=='KeyG'){if(S.gun)P.wpn=k=='KeyG'?1-P.wpn:1;else news('아직 총이 없다')}if(k=='KeyV')M3.next();if(k=='KeyC')cinToggle();if(k=='KeyQ')toss();if(k=='KeyT')call();if(k=='KeyR'&&P.car){radio=(radio+1)%4;rS=0;$('radio').textContent=ST[radio]}
  if(k=='KeyL')lampKey();if(k=='KeyX')forkKey()}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey)return;if(started&&['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code)&&!paused)e.preventDefault();if(!e.repeat){K[e.code]=true;key(e.code)}});addEventListener('keyup',e=>K[e.code]=false);addEventListener('blur',()=>{for(const k in K)K[k]=false});
const cvs=$('v');let drag=null;const look=(x,y)=>{const k=opt.sens/100;cy-=x*.0026*k;cp=clamp(cp+y*.0022*k*(opt.inv?-1:1),-.25,1.1);lookT=0};
cvs.addEventListener('pointerdown',e=>{if(cine){if(!cine.live)skip();return}if(!started||paused)return;if(e.pointerType=='mouse'){if(fon){closeFon();return}if(document.pointerLockElement){if(e.button==0){if(shotM)snapQ=1;else punch()}return}try{const p=cvs.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch{}}if(e.pointerType!='touch')drag={id:e.pointerId,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(document.pointerLockElement){look(e.movementX,e.movementY);return}if(drag&&drag.id==e.pointerId){look(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY}});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(drag&&drag.id==e.pointerId)drag=null});
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement&&fon)document.exitPointerLock();/* 휴대폰을 연 뒤에 늦게 걸린 잠금 */if(!document.pointerLockElement&&started&&!paused&&document.hasFocus())lookT=0});
if(touch){document.body.classList.add('touch');
  // 화면에 뜬 안내 글자도 버튼처럼 눌린다
  $('hint').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();key('KeyE')});
  // 옆에 있는 차를 톡 눌러도 탄다
  let tp=null,ld=null;grab(cvs,e=>{tp=[e.clientX,e.clientY,performance.now()];ld=started&&!paused&&!cine?[e.clientX,e.clientY]:null},e=>{if(ld){look((e.clientX-ld[0])*2.2,(e.clientY-ld[1])*2.2);ld=[e.clientX,e.clientY]}},e=>{const q=tp;tp=ld=null;if(!q||!started||paused||cutQ||cine||mg||fon||shotM||P.car||P.fly||P.down>0||performance.now()-q[2]>350||hypot(e.clientX-q[0],e.clientY-q[1])>14)return;const c=nearCar();if(!c)return;const v=new T.Vector3(c.x,(c.y||0)+.8,c.z).project(cam);if(v.z<1&&hypot((v.x*.5+.5)*innerWidth-e.clientX,(.5-v.y*.5)*innerHeight-e.clientY)<min(innerWidth,innerHeight)*.42)enter(c)});
 const j=$('joy'),n=j.firstElementChild;const mv=e=>{const r=j.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width*.38),y=(e.clientY-r.top-r.height/2)/(r.width*.38);const l=hypot(x,y);if(l>1){x/=l;y/=l}joy.x=abs(x)<.12?0:x;joy.y=abs(y)<.12?0:-y;n.style.transform=`translate(${x*40}px,${y*40}px)`};
  grab(j,mv,mv,()=>{joy.x=joy.y=0;n.style.transform=''});
  document.querySelectorAll('#touch [data-k]').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();if(k=='ShiftLeft'){joy.run=!joy.run;b.classList.toggle('m',joy.run);return}K[k]=true;key(k)});for(const q of['pointerup','pointercancel','pointerleave'])b.addEventListener(q,()=>{if(k!='ShiftLeft')K[k]=false})})}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started)save();if(document.hidden&&started&&!paused&&!cutQ&&!mg&&!cine)pause(true)});


for(const[i,y]of[['evy',1],['evx',0]])$(i).addEventListener(touch?'pointerdown':'click',e=>{e.preventDefault();e.stopPropagation();evAns(y)});
