
/* ───────── 지하철 음악 ─────────
   이 게임을 위해 새로 지은 짧은 곡들. 음악 크기 설정을 따른다.
   up, dn 열차가 들어올 때 (양쪽 방향이 다르다) | go 타고 출발 | next 다음 역 | xfer 갈아타는 역 (국악풍) | end 종착역
   b: 한 박의 초, v: 음색, n: '음높이(미디 번호):박' 을 이어 쓴다. _ 는 쉼표. h: 화음이나 베이스를 같은 식으로 */
const SWT={
 up:{b:.17,v:'horn',n:'67:1 72:1 76:1 79:2 76:1 79:3 _:1 77:1 74:1 77:1 81:2 79:1 76:3 _:1 74:1 76:1 77:1 79:2 83:1 84:5',h:'48+64:10 53+69:8 55+71:7 48+64+67:5'},
 dn:{b:.19,v:'bell',n:'84:1 79:1 76:1 81:3 77:1 74:1 79:3 76:1 72:1 77:2 76:1 74:1 71:1 72:5',h:'57+64:6 53+65:5 55+62:7 48+64:5'},
 go:{b:.15,v:'bell',n:'72:1 76:1 79:1 84:2 83:1 86:1 84:4',h:'48+64:5 55+65:2 48+67:4'},
 next:{b:.2,v:'bell',n:'76:1 79:1 83:2 81:1 79:1 76:3',h:'52+67:4 48+64:5'},
 xfer:{b:.135,v:'pluck',dr:1,n:'69:2 72:1 74:2 76:1 79:3 76:2 74:1 76:2 79:1 81:2 79:1 76:3 74:3 72:2 74:1 76:2 72:1 69:3 67:2 69:1 72:2 74:1 72:1 69:1 67:1 69:6',h:'45:6 52:6 48:6 52:6 45:6 50:6 43:6 45:9'},
 end:{b:.24,v:'bell',n:'79:1 76:1 72:1 74:2 67:1 69:1 71:1 74:1 72:5',h:'48+64:3 53+65:3 55+65:3 48+64+67:5'}};
let swTG=null;
function swHush(f=.25){if(!swTG||!ac)return;const g=swTG,t=ac.currentTime;swTG=null;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,f/3);setTimeout(()=>g.disconnect(),f*1e3+400)}
function swDuck(){if(swTG&&ac)swTG.gain.setTargetAtTime(.35*opt.mus/100,ac.currentTime,.25)}
function swTune(k){if(!ac||mute)return;swHush(.15);const s=SWT[k],g=ac.createGain(),t0=ac.currentTime+.08,hz2=m=>440*2**((m-69)/12);g.gain.value=1.5*opt.mus/100;g.connect(mast);swTG=g;
 const V={
  horn:(f,t,d)=>{note(f,t,d*1.15+.12,.085,'sawtooth',1700,g);note(f*1.004,t,d+.1,.045,'square',1300,g);note(f*2,t,d*.7,.02,'sine',4000,g)},
  bell:(f,t,d)=>{note(f,t,d+.75,.12,'sine',6000,g);note(f*2,t,d*.6+.3,.035,'sine',7000,g);note(f*3.01,t,.16,.018,'sine',9000,g)},
  pluck:(f,t,d)=>{note(f,t,d*.8+.35,.13,'triangle',2600,g);note(f*2,t,.18,.045,'sawtooth',2200,g);if(d>.3)note(f*1.012,t+.1,d*.7,.03,'sine',2400,g)}};
 const go=(str,f)=>{let t=t0;for(const q of str.split(' ')){const[m,b]=q.split(':'),d=b*s.b;if(m!='_')f(m.split('+').map(Number),t,d);t+=d}return t};
 const end=go(s.n,(m,t,d)=>V[s.v](hz2(m[0]),t,d));
 go(s.h,(m,t,d)=>m.forEach((x,i)=>note(hz2(x),t,d+.25,i?.04:.075,'triangle',i?1100:700,g)));
 // 장구: 덩 – 덕 쿵 덕
 if(s.dr)for(let t=t0,i=0;t<end-s.b*6;t+=s.b,i++){const p=i%12;if(p==0||p==6||p==8){noise(t,.13,.22,170,'lowpass',g);note(86,t,.15,.13,'sine',400,g)}if(p==0||p==4||p==9||p==11)noise(t,.05,.07,2400,'bandpass',g)}
 return end-t0}
