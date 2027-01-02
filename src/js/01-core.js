await new Promise(r=>setTimeout(r,60));
{
/* ───────── 기본 도구 ───────── */
const $=i=>document.getElementById(i),T=THREE,{sin,cos,abs,min,max,PI,hypot,floor,sqrt,atan2,exp}=Math;
const VER='9.98';   // 게임 버전: 올릴 때마다 바꾼다. 메뉴 아래에 표시된다
const MX=4088,MZ=3328,DX=377,DZ=820;   // 도시 반폭 (동서, 남북)과 가운데 맞춤. 축척은 약 1:4.3
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ang=a=>atan2(sin(a),cos(a));
let seed=20;const sr=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+sr()*(b-a),rp=a=>a[floor(sr()*a.length)],pick=a=>a[floor(Math.random()*a.length)];
const won=n=>'₩'+Math.round(n).toLocaleString('ko-KR');
const touch=matchMedia('(pointer:coarse)').matches;
const col=h=>new T.Color(h).convertSRGBToLinear();
// 설정: easy 운전 도움, cin 영화 연출
// 끌기: 손가락은 touch 이벤트로 받는다. 눕힌 안쪽 창에서는 pointer 이벤트의 좌표가 틀릴 수 있다
const grab=(el,down,move,up)=>{let id=null;const T1=(e,f,z)=>{for(const t of e.changedTouches)if(t.identifier===id){if(z)id=null;f(t)}},on=(n,f)=>el.addEventListener(n,f,{passive:true});
  on('touchstart',e=>{if(id==null){id=e.changedTouches[0].identifier;down(e.changedTouches[0])}});on('touchmove',e=>T1(e,move));on('touchend',e=>T1(e,up,1));on('touchcancel',e=>T1(e,up,1));
  let on2=false;on('pointerdown',e=>{if(e.pointerType!='touch'){on2=true;try{el.setPointerCapture(e.pointerId)}catch{}down(e)}});on('pointermove',e=>{if(on2)move(e)});for(const n of['pointerup','pointercancel'])on(n,e=>{if(on2){on2=false;up(e)}})};
const opt={easy:true,ev:true,cin:!matchMedia('(prefers-reduced-motion:reduce)').matches,vol:100,mus:100,fx:100,sens:100,inv:false,m3:1,tm:0,wx:0};try{Object.assign(opt,JSON.parse(localStorage.getItem('pandora-opt')||'{}'))}catch{}

