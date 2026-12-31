await new Promise(r=>setTimeout(r,60));
{
/* ───────── 기본 도구 ───────── */
const $=i=>document.getElementById(i),T=THREE,{sin,cos,abs,min,max,PI,hypot,floor,sqrt,atan2,exp}=Math;
const MX=2296,MZ=1740,DX=672,DZ=560;   // 도시 반폭 (동서, 남북)
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ang=a=>atan2(sin(a),cos(a));
let seed=20;const sr=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+sr()*(b-a),rp=a=>a[floor(sr()*a.length)],pick=a=>a[floor(Math.random()*a.length)];
const won=n=>'₩'+Math.round(n).toLocaleString('ko-KR');
const touch=matchMedia('(pointer:coarse)').matches;
const col=h=>new T.Color(h).convertSRGBToLinear();
// 설정: easy 운전 도움, cin 영화 연출
const opt={easy:true,cin:!matchMedia('(prefers-reduced-motion:reduce)').matches,vol:100,mus:100,sens:100,inv:false};try{Object.assign(opt,JSON.parse(localStorage.getItem('pandora-opt')||'{}'))}catch{}

