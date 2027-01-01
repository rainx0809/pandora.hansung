
/* ───────── 인트로 ─────────
   시작하기를 누르면 나오는 짧은 영상. 처음 시작할 때는 길게, 이어할 때는 짧게. 아무 키나 누르면 바로 게임으로 간다.
   한 줄 = [박자, 하는 일]. 한 박자는 60/140초, 음악(music/intro.mp3)의 박자와 같다 */
IN=null;const IB=60/140;
const inTx=(t,c='')=>{const e=$('intx');e.className=c;e.textContent='';if(t)e.append(mel('b','',t))};
const inCd=(k,a,b,lf)=>{const e=$('incd');e.className='';e.textContent='';if(k==null)return;const m=mel('img'),d=mel('div','',b);m.src=$('mart').querySelectorAll('img')[k].src;m.alt='';d.prepend(mel('small','',a));e.append(m,d);void e.offsetWidth;e.className='on'+(lf?' lf':'')};
const inGo=(i,v=.07)=>()=>{inTx('');inCd();sceneAt(TOUR0[i],v)},inFl=()=>{const f=$('infl');f.className='';void f.offsetWidth;f.className='on'},inLg=()=>{inTx('');inCd();mShot=null;IN.blk=1;$('inlg').className='on';inFl()};
const ILONG=()=>[[0,()=>{IN.blk=1;inTx('코인으로 날린 돈, 2억.')}],[7.5,()=>inTx('그리고 수상한 퀵 하나.')],[14.5,()=>inTx('')],[16,()=>{IN.blk=0;inGo(0,.05)();inFl();inTx('한성시','pl')}],
  [24,()=>{inGo(touch?2:1,.09)()}],[25,()=>inCd(IART.duo,'배달 기사','강도현')],[32,()=>{inGo(3,-.08)()}],[33,()=>inCd(IART.boss,'가방을 노리는 자','구도심 보스',1)],[40,()=>{inGo(touch?4:2,.08)()}],[41,()=>inCd(IART.gun,'돈이면 뭐든 한다','용병대장')],
  [48,()=>{IN.blk=1;inCd();inTx('이 가방','big')}],[50,()=>inTx('절대','big')],[52,()=>inTx('열지','big')],[54,()=>inTx('마','big')],[56,inLg],[65,()=>introEnd()]],
 // 이어할 때: 비트가 터지기 한 마디 전부터. 풍경 세 곳과 지금 할 임무, 로고
 ISHORT=s=>{const m=MIS[s.mi|0],q=touch?[0,2,4]:[0,1,2,3,4,5].sort(()=>Math.random()-.5).slice(0,3);return[[0,()=>{IN.blk=1;inTx('다시, 한성시.')}],[4,()=>{IN.blk=0;inGo(q[0],.06)();inFl()}],[12,()=>{inGo(q[1],-.07)();inTx(m?`${(s.mi|0)+1}. ${m.n}`:'자유 행동','pl')}],[20,inGo(q[2],.08)],[26,inLg],[34,()=>introEnd()]]};
// 음악 파일을 못 읽었을 때 대신 내는 소리: 낮은 현, 북, 째깍 소리. 로고에서 크게 한 번 친다
function inSong(L,hit){if(!ac||mute)return;const o=IN.g=ac.createGain();o.gain.value=.9;o.connect(mast);const t0=ac.currentTime+.06,T=b=>t0+b*IB,long=L>10;
  for(let b=0;b<hit;b+=4){const r=[55,55,43.65,49][(b/4|0)%4];note(r,T(b),IB*4.2,.2,'sawtooth',long&&b<5?180:420,o);note(r*1.5,T(b),IB*4.2,.07,'sawtooth',600,o);note(r/2,T(b),IB*4,.24,'sine',200,o)}
  for(let b=long?5:0;b<hit-(long?4:0);b+=.5){const k=b%4;if(k==0||k==2.5){note(52,T(b),.28,.55,'sine',160,o);noise(T(b),.05,.16,900,'lowpass',o)}if(k==2)noise(T(b),.2,.2,1800,'bandpass',o);noise(T(b),.035,.05,7000,'highpass',o);const n=[220,261.6,329.6,261.6,246.9,329.6,392,329.6][(b*2|0)%8];if(b>=(long?10:0))note(n,T(b),.24,.05,'triangle',1800,o)}
  if(long)for(let b=28;b<32;b++){note(41,T(b),.5,.7,'sine',140,o);noise(T(b),.3,.35,1400,'lowpass',o)}noise(T(hit-2),IB*2,.1,3000,'highpass',o);
  note(36,T(hit),2.6,.9,'sine',120,o);noise(T(hit),1.6,.45,800,'lowpass',o);for(const f of[110,164.8,220,277.2,329.6])note(f,T(hit),2.8,.09,'sawtooth',1500,o)}
const IART={};{const l=[...$('mart').querySelectorAll('img')].map(i=>i.dataset.k);for(const k of['duo','boss','gun'])IART[k]=max(0,l.indexOf(k))}
function introGo(s){if(IN)return;audio();const l=s?ISHORT(s):ILONG();IN={s,l,i:0,t:0,blk:1};$('menu').hidden=true;$('intro').hidden=false;$('inlg').className='';inTx('');inCd();if(!(IN.m=bgIntro(s?3*240/140:0)))inSong(l[l.length-1][0],s?26:56)}
function introEnd(){if(!IN)return;const{s,g,m}=IN;IN=null;if(m)m();if(g){g.gain.setTargetAtTime(0,ac.currentTime,.12);setTimeout(()=>g.disconnect(),900)}$('intro').hidden=true;inCd();inTx('');mShot=null;begin(s,null,1)}
function introFrame(dt){if(IN.m&&ac.state=='running'){const t=ac.currentTime;IN.t+=max(0,t-(IN.a??t));IN.a=t}else IN.t+=min(dt,.1);while(IN&&IN.i<IN.l.length&&IN.t>=IN.l[IN.i][0]*IB)IN.l[IN.i++][1]();if(!IN)return;
  if(!IN.blk){if((popT-=dt)<0){popT=.35;populate()}ambient(dt);P.b.g.visible=false;if(mShot)mShot(mT);drawFilm(dt)}mFade=IN.blk?1:clamp(mFade-3*dt,0,1);$('fade').style.opacity=mFade}
for(const n of['pointerdown','keydown'])addEventListener(n,e=>{if(!IN||IN.t<.4)return;if(e.type=='keydown'&&(e.repeat||e.key=='Tab'||e.ctrlKey||e.metaKey||e.altKey))return;e.preventDefault();e.stopImmediatePropagation();introEnd()},true);
