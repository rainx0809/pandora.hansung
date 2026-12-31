await new Promise(r=>setTimeout(r,60));
{
/* ───────── 기본 도구 ───────── */
const $=i=>document.getElementById(i),T=THREE,{sin,cos,abs,min,max,PI,hypot,floor,sqrt,atan2,exp}=Math;
const MX=1624,MZ=1180;   // 도시 반폭 (동서, 남북)
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ang=a=>atan2(sin(a),cos(a));
let seed=20;const sr=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+sr()*(b-a),rp=a=>a[floor(sr()*a.length)],pick=a=>a[floor(Math.random()*a.length)];
const won=n=>'₩'+Math.round(n).toLocaleString('ko-KR');
const touch=matchMedia('(pointer:coarse)').matches;
const col=h=>new T.Color(h).convertSRGBToLinear();
const KEYS=[['WASD','이동 · 운전'],['마우스','시점'],['E','타기 · 내리기 · 대화'],['Shift','달리기'],['Space','점프 · 드리프트'],['F · 클릭','주먹 · 사격'],['1 · 2','맨손 · 권총'],['Q','헬멧 던지기'],['T','택시·스쿠터 콜'],['H','경적'],['R','라디오'],['C','시네마 시점'],['M','지도 · 일시정지']];
// 설정: easy 운전 도움, cin 영화 연출
const opt={easy:true,cin:!matchMedia('(prefers-reduced-motion:reduce)').matches};try{Object.assign(opt,JSON.parse(localStorage.getItem('pandora-opt')||'{}'))}catch{}
$('keys').innerHTML=$('keys2').innerHTML=touch?'왼쪽 조이스틱으로 움직이고 핸들을 돌립니다. 차에서는 오른쪽 가속과 브레이크를 쓰고, 화면을 밀면 시점이 돌아갑니다.':KEYS.map(k=>`<span><kbd>${k[0]}</kbd>${k[1]}</span>`).join('');

