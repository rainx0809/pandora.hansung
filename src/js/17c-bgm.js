/* ───────── 메뉴와 인트로 음악 ─────────
   music/menu.mp3   Thug Street (KarateStudios, CC0). 85박 32마디를 이어 돌린다. 앞뒤 0.2초는 이음새용 여분
   music/intro.mp3  50 Over The Speed Limit (HoliznaCC0, CC0). 네 마디 뒤에 비트가 터진다
   파일을 못 읽으면 예전처럼 합성한 소리를 낸다 */
let IN=null,bgG=null,bgOn=0,bgS='';const BG={},BGL=32*240/85;
if(location.protocol!='file:')for(const k of['menu','intro'])(async()=>{try{const r=await fetch(`music/${k}.mp3`);if(!r.ok)return;const b=await r.arrayBuffer(),C=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=new C(2,1,touch?32000:44100);BG[k]=await new Promise((y,n)=>{const p=c.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)})}catch{}})();
// 첫 화면과 일시정지 화면에서 흐른다. 멈출 때는 작아지다 쉬고, 다시 열면 이어서 나온다
function bgm(){const el=$('mnow');if(!ac||ac.state!='running'){const t=!started&&BG.menu&&opt.vol&&opt.mus?'♪ 화면을 누르면 음악이 나옵니다':'';if(t!=bgS)el.textContent=bgS=t;return}
  const want=BG.menu&&!IN&&!$('menu').hidden&&(!started||paused)&&!document.hidden;
  if(want&&!bgG){bgG=ac.createGain();bgG.gain.value=0;const s=ac.createBufferSource();s.buffer=BG.menu;s.loop=true;s.loopStart=.2;s.loopEnd=.2+BGL;s.connect(bgG);bgG.connect(mast);s.start(0,.2+bgOn%BGL);bgG.src=s;bgG.t0=ac.currentTime-bgOn}
  if(bgG){if(want)bgG.gain.setTargetAtTime(mute?0:(started?.6:1)*opt.mus/100,ac.currentTime,.25);else{const g=bgG,t=ac.currentTime;bgOn=(t-g.t0)%BGL;g.gain.setTargetAtTime(0,t,.12);g.src.stop(t+.8);bgG=null}}
  const t=want&&!started&&!mute&&opt.mus?'♪ Thug Street · KarateStudios':'';if(t!=bgS)el.textContent=bgS=t}
// 인트로 음악을 at초부터 튼다. 끄는 함수를 돌려주고, 파일이 없으면 null
function bgIntro(at){if(!ac||!BG.intro)return null;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=BG.intro;g.gain.value=mute?0:1.15*opt.mus/100;s.connect(g);g.connect(mast);s.start(ac.currentTime,at);return()=>{g.gain.setTargetAtTime(0,ac.currentTime,.35);s.stop(ac.currentTime+2.2)}}
