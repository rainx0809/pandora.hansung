
/* ───────── 인트로 ─────────
   시작하기를 누르면 나오는 짧은 영상. 처음 시작할 때는 길게, 이어할 때는 짧게. 아무 키나 누르면 바로 게임으로 간다.
   한 줄 = [박자, 하는 일]. 한 박자는 0.6초 */
let IN=null;const IB=.6;
const inTx=(t,c='')=>{const e=$('intx');e.className=c;e.textContent='';if(t)e.append(mel('b','',t))};
const inCd=(k,a,b,lf)=>{const e=$('incd');e.className='';e.textContent='';if(k==null)return;const m=mel('img'),d=mel('div','',b);m.src=$('mart').querySelectorAll('img')[k].src;m.alt='';d.prepend(mel('small','',a));e.append(m,d);void e.offsetWidth;e.className='on'+(lf?' lf':'')};
const inGo=(i,v=.07)=>()=>{inTx('');inCd();sceneAt(TOUR0[i],v)},inFl=()=>{const f=$('infl');f.className='';void f.offsetWidth;f.className='on'},inLg=()=>{inTx('');inCd();mShot=null;IN.blk=1;$('inlg').className='on';inFl()};
const ILONG=()=>[[0,()=>{IN.blk=1;inTx('코인으로 날린 돈, 2억.')}],[2.6,()=>inTx('그리고 수상한 퀵 하나.')],[5.2,()=>{IN.blk=0;inGo(0,.05)();inTx('한성시','pl')}],
  [10,()=>{inGo(touch?2:1,.09)()}],[11.4,()=>inCd(IART.duo,'배달 기사','강도현')],[16,()=>{inGo(3,-.08)()}],[17.4,()=>inCd(IART.boss,'가방을 노리는 자','구도심 보스',1)],[22,()=>{inGo(touch?4:2,.08)()}],[23.4,()=>inCd(IART.gun,'돈이면 뭐든 한다','용병대장')],
  [28,()=>{IN.blk=1;inCd();inTx('이 가방','big')}],[29,()=>inTx('절대','big')],[30,()=>inTx('열지','big')],[31,()=>inTx('마','big')],[32,inLg],[37.5,()=>introEnd()]],
 ISHORT=s=>[[0,()=>{IN.blk=0;inGo(touch?pick([0,2]):floor(Math.random()*6),.06)();const m=MIS[s.mi|0];inTx(m?`${(s.mi|0)+1}. ${m.n}`:'한성시','pl')}],[4.6,inLg],[8,()=>introEnd()]];
// 배경 음악: 낮은 현, 북, 째깍 소리. 로고에서 크게 한 번 친다
function inSong(L,hit){if(!ac||mute)return;const o=IN.g=ac.createGain();o.gain.value=.9;o.connect(mast);const t0=ac.currentTime+.06,T=b=>t0+b*IB,long=L>10;
  for(let b=0;b<hit;b+=4){const r=[55,55,43.65,49][(b/4|0)%4];note(r,T(b),IB*4.2,.2,'sawtooth',long&&b<5?180:420,o);note(r*1.5,T(b),IB*4.2,.07,'sawtooth',600,o);note(r/2,T(b),IB*4,.24,'sine',200,o)}
  for(let b=long?5:0;b<hit-(long?4:0);b+=.5){const k=b%4;if(k==0||k==2.5){note(52,T(b),.28,.55,'sine',160,o);noise(T(b),.05,.16,900,'lowpass',o)}if(k==2)noise(T(b),.2,.2,1800,'bandpass',o);noise(T(b),.035,.05,7000,'highpass',o);const n=[220,261.6,329.6,261.6,246.9,329.6,392,329.6][(b*2|0)%8];if(b>=(long?10:0))note(n,T(b),.24,.05,'triangle',1800,o)}
  if(long)for(let b=28;b<32;b++){note(41,T(b),.5,.7,'sine',140,o);noise(T(b),.3,.35,1400,'lowpass',o)}noise(T(hit-2),IB*2,.1,3000,'highpass',o);
  note(36,T(hit),2.6,.9,'sine',120,o);noise(T(hit),1.6,.45,800,'lowpass',o);for(const f of[110,164.8,220,277.2,329.6])note(f,T(hit),2.8,.09,'sawtooth',1500,o)}
const IART={};{const l=[...$('mart').querySelectorAll('img')].map(i=>i.dataset.k);for(const k of['duo','boss','gun'])IART[k]=max(0,l.indexOf(k))}
function introGo(s){if(IN)return;audio();const l=s?ISHORT(s):ILONG();IN={s,l,i:0,t:0,blk:1};$('menu').hidden=true;$('intro').hidden=false;$('inlg').className='';inTx('');inCd();inSong(l[l.length-1][0],s?4.6:32)}
function introEnd(){if(!IN)return;const{s,g}=IN;IN=null;if(g){g.gain.setTargetAtTime(0,ac.currentTime,.12);setTimeout(()=>g.disconnect(),900)}$('intro').hidden=true;inCd();inTx('');mShot=null;begin(s,null,1)}
function introFrame(dt){IN.t+=min(dt,.1);while(IN&&IN.i<IN.l.length&&IN.t>=IN.l[IN.i][0]*IB)IN.l[IN.i++][1]();if(!IN)return;
  if(!IN.blk){if((popT-=dt)<0){popT=.35;populate()}ambient(dt);P.b.g.visible=false;if(mShot)mShot(mT);drawFilm(dt)}mFade=IN.blk?1:clamp(mFade-3*dt,0,1);$('fade').style.opacity=mFade}
for(const n of['pointerdown','keydown'])addEventListener(n,e=>{if(!IN||IN.t<.4)return;if(e.type=='keydown'&&(e.repeat||e.key=='Tab'||e.ctrlKey||e.metaKey||e.altKey))return;e.preventDefault();e.stopImmediatePropagation();introEnd()},true);
