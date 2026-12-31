
/* ───────── 메뉴 ─────────
   메인 메뉴와 일시정지가 같은 틀을 쓴다. 왼쪽은 항목, 오른쪽은 펼친 내용. 메인 메뉴 뒤로는 거리 장면이 움직인다 */
const mel=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let mPan='',mBike=null,mSee=-1,mSeeT=0,mShot=null,mT=0,mFade=1;
const DOCS=touch?[['걷기',[['조이스틱','이동'],['화면 밀기','시점'],['행동','타기, 대화, 이용'],['공격','주먹, 사격'],['무기','맨손과 권총 바꾸기'],['휴대폰','전화, 메시지, 지도, 카메라']]],['운전',[['조이스틱','핸들'],['가속 / 브레이크','속도 조절, 후진'],['드리프트','사이드 브레이크'],['부스터','누르는 동안 빠르게'],['시네마','영화 시점'],['콜','택시와 스쿠터 일감'],['라디오','방송 바꾸기']]],['헬기',[['점프','상승'],['달리기','하강']]]]
 :[['걷기',[['W A S D','이동'],['마우스','시점'],['E','타기, 대화, 이용'],['Shift','달리기'],['Space','점프'],['클릭 / F','주먹, 사격'],['1 / 2','맨손, 권총'],['Q','헬멧 던지기'],['P','휴대폰'],['↑ ↓ Enter','휴대폰 고르기']]],['운전',[['W / S','가속, 브레이크'],['A / D','핸들'],['Space','드리프트'],['Shift','부스터'],['C','시네마 시점'],['H','경적'],['R','라디오'],['T','택시와 스쿠터 콜'],['E','내리기']]],['헬기와 화면',[['Space','헬기 상승'],['Shift','헬기 하강'],['M / Esc','메뉴']]]];
const saveOpt=()=>{try{localStorage.setItem('pandora-opt',JSON.stringify(opt))}catch{}};
function setOpt(s){Object.assign(opt,s);saveOpt();mute=!opt.vol;if(ac)mast.gain.setTargetAtTime(.55*opt.vol/100,ac.currentTime,.03);menuSync()}
// 설정: [이름, 설명, 종류, 값 읽기, 값 쓰기, 선택지]
const SETS=[['게임',[['운전 도움','쉽고 안 미끄러지는 운전. 끄면 사실적인 물리','sw',()=>opt.easy,v=>setOpt({easy:v})],['영화 연출','장면 카메라, 슬로 모션, 배경 음악','sw',()=>opt.cin,v=>setOpt({cin:v})],['거리 사건','돌아다닐 때 날치기, 레이스, 추격전이 벌어집니다','sw',()=>opt.ev,v=>setOpt({ev:v})]]],
 ['화면',[...(HQ?[['그래픽','버벅거리면 낮춰 보세요','ch',()=>gfx.q,v=>setGfx({q:v}),['낮음','보통','높음','최상']],['모션 블러','빠르게 달릴 때 번지는 효과','sw',()=>gfx.mb,v=>setGfx({mb:v})]]:[]),['시점 감도','화면이 돌아가는 빠르기','rg',()=>opt.sens,v=>setOpt({sens:v}),[30,250]],['위아래 반전','시점의 위아래를 뒤집습니다','sw',()=>opt.inv,v=>setOpt({inv:v})]]],
 ['소리',[['전체 소리','','rg',()=>opt.vol,v=>setOpt({vol:v}),[0,100]],['음악','라디오와 배경 음악','rg',()=>opt.mus,v=>setOpt({mus:v}),[0,100]]]]];
const syncs=[];const menuSync=()=>syncs.forEach(f=>f());
const PANEL={
 map(b){mapUI(b,{w:1500,h:900,big:1,go:()=>{const y=b.scrollTop;openPan('map',false);b.scrollTop=y}})},
 // 저장 칸: 지우기, 덮어쓰기, 불러오기는 한 번 더 눌러야 실행된다
 sav(b){const at=t=>new Date(t).toLocaleString('ko-KR',{month:'long',day:'numeric',hour:'numeric',minute:'2-digit'}),pt=t=>t>=3600?`${floor(t/3600)}시간 ${floor(t%3600/60)}분`:`${max(1,floor((t||0)/60))}분`,re=(m,i)=>{const y=b.scrollTop;openPan('sav',false);b.scrollTop=y;$('svm').textContent=m;const e=b.querySelectorAll('.slot')[i-1];const f=e&&e.querySelector('button');if(f)f.focus({preventScroll:true})};
  for(let i=1;i<=SLOTS;i++){const s=slot(i),e=mel('div','slot'),t=mel('div','tx'),g=mel('div','bs');if(s&&s.th&&/^data:image\/jpeg/.test(s.th)){const m=mel('img');m.src=s.th;m.alt='';e.append(m)}else e.append(mel('span','no',i));
   if(s){const a=s.at||{},m=MIS[s.mi|0];t.append(mel('b','',m?`${(s.mi|0)+1}. ${m.n}`:'자유 행동'),mel('small','',`${a.nm||'한성시'}${a.tod!=null?`, ${String(floor(a.tod)).padStart(2,'0')}시`:''} · ${won(+s.money||0)}`),mel('small','',`${s.when?at(s.when):''} · 놀이 시간 ${pt(s.pt)}`))}else t.append(mel('b','','빈 칸'));
   const btn=(n,ask,f,c)=>{const q=mel('button',c||'',n);q.setAttribute('aria-label',`${i}번 칸 ${n}`);let on=0;q.onclick=()=>{sfx.tick();if(ask&&!on){on=1;q.textContent=ask;q.classList.add('sure');setTimeout(()=>{on=0;q.textContent=n;q.classList.remove('sure')},3500);return}f()};g.append(q)};
   if(started)btn('저장',s?'덮어쓸까요?':'',()=>re(saveSlot(i)?`${i}번 칸에 저장했습니다.`:'저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.',i),'pri');if(s){btn('불러오기',started?'불러올까요?':'',()=>loadSlot(i),started?'':'pri');btn('삭제','지울까요?',()=>{try{localStorage.removeItem(slotK(i))}catch{}re(`${i}번 칸을 비웠습니다.`,i)})}e.append(t,g);b.append(e)}
  const m=mel('p','note');m.id='svm';m.setAttribute('role','status');b.append(m,mel('p','note','놀이 중에는 45초마다, 그리고 메뉴를 열 때 저절로 저장됩니다. 임무 중에 저장하면 임무의 마지막 저장 지점부터 이어집니다. 저장은 이 브라우저에만 남습니다.'))},
 story(b){const s=started?S:load()||{mi:0,max:0};let act='';MIS.forEach((m,i)=>{if(m.act!=act){act=m.act;b.append(mel('h3','',act))}const open=i<=max(s.max|0,s.mi|0),e=mel('button','ch'+(i==s.mi?' now':''));e.disabled=!open;const t=mel('div');t.append(mel('b','',open?m.n:'아직 잠긴 이야기'));if(open)t.append(mel('small','',`${nearRoad(...m.at.p).e.nm||'한성시'}, ${String(m.tod??0).padStart(2,'0')}시${m.rain?', 비':''}`));e.append(mel('span','no',i+1),t,mel('em','',!open?'':i==s.mi?'진행 중':'다시 하기'));e.onclick=()=>playCh(i);if(!started&&open)e.onfocus=()=>{mSee=i;mSeeT=.22};b.append(e)});const n=Object.keys(s.end||{}).length;b.append(mel('p','note',`본 결말 ${n}/3 · 숨은 금화 ${(s.tok||[]).length}/20`))},
 set(b){for(const[h,rs]of SETS){b.append(mel('h3','',h));for(const[n,d,k,get,put,o]of rs){const e=mel(k=='rg'?'label':'button','row'),t=mel('div'),v=mel('span',k);t.append(mel('b','',n));if(d)t.append(mel('small','',d));e.append(t,v);let f;
    if(k=='sw'){e.setAttribute('role','switch');v.append(mel('i'));f=()=>e.setAttribute('aria-checked',!!get());e.onclick=()=>{put(!get());sfx.tick()};e.adj=()=>e.click()}
    else if(k=='ch'){const q=o.map(x=>mel('i','',x));v.append(...q);f=()=>{q.forEach((x,i)=>x.className=i==get()?'on':'');e.setAttribute('aria-label',n+' '+o[get()])};q.forEach((x,i)=>x.onclick=a=>{a.stopPropagation();put(i);sfx.tick()});e.onclick=()=>put((get()+1)%o.length);e.adj=a=>put(clamp(get()+a,0,o.length-1))}
    else{const r=mel('input'),u=mel('output');r.type='range';[r.min,r.max]=o;r.step=5;v.append(r,u);f=()=>{r.value=get();u.textContent=get();r.style.setProperty('--p',(get()-o[0])/(o[1]-o[0])*100+'%')};r.oninput=()=>put(+r.value);r.onchange=()=>sfx.coin()}
    syncs.push(f);f();b.append(e)}}},
 keys(b){for(const[h,l]of DOCS){b.append(mel('h3','',h));const g=mel('dl');for(const[k,t]of l){const a=mel('dt');k.split(/( \/ | )/).forEach(q=>{if(!q.trim())return;q.trim()=='/'?a.append(' / '):touch?a.append(q+' '):a.append(mel('kbd','',q))});g.append(a,mel('dd','',t))}b.append(g)}},
 fresh(b){ask(b,'저장된 이야기를 지우고 처음부터 시작할까요? 돈과 숨은 금화도 사라집니다. 직접 저장한 칸은 남습니다.','지우고 시작',()=>{try{localStorage.removeItem(SK)}catch{}begin(null)})},
 home(b){ask(b,mis?'처음 화면으로 나갈까요? 진행 중인 임무는 마지막 저장 지점부터 이어집니다.':'처음 화면으로 나갈까요? 지금까지의 진행은 저장됩니다.','나가기',()=>{save();location.reload()})}};
function ask(b,t,y,f){b.append(mel('p','ask',t));const g=mel('div','yn'),a=mel('button','',y),c=mel('button','','취소');a.onclick=f;c.onclick=()=>openPan('');g.append(c,a);b.append(g)}
const PT={map:'지도',sav:'저장과 불러오기',story:'이야기',set:'설정',keys:'조작법',fresh:'새로 시작',home:'처음 화면으로'};
function openPan(k,foc=true){const was=mPan;mPan=k;syncs.length=0;const p=$('mp'),b=$('mpb');b.textContent='';p.hidden=!k;$('menu').classList.toggle('open',!!k);for(const e of $('mnav').children)e.dataset.p&&e.setAttribute('aria-expanded',e.dataset.p==k);if(!started&&k!='story'){mSee=-1;mSeeT=.01}
  if(!k){const e=[...$('mnav').children].find(e=>e.dataset.p==was)||$('mnav').firstChild;if(e&&foc)e.focus({preventScroll:true});return}
  $('mph').textContent=PT[k];p.className='p-'+k;PANEL[k](b);b.scrollTop=0;if(k=='story'){const n=b.querySelector('.now');if(n)b.scrollTop=max(0,n.offsetTop-b.clientHeight/2)}if(foc){const e=k=='story'?b.querySelector('.now')||b.querySelector('button'):b.querySelector('button,input');if(e)e.focus({preventScroll:true})}}
function nav(items){const n=$('mnav');n.textContent='';for(const[id,t,sub,f,p]of items){const e=mel('button');e.id=id;e.append(mel('b','',t));if(sub)e.append(mel('small','',sub));if(p){e.dataset.p=p;e.setAttribute('aria-expanded','false')}e.onclick=()=>{sfx.tick();p?openPan(mPan==p?'':p):f()};n.append(e)}}
function showMenu(title){const m=$('menu');m.hidden=false;m.className=title?'title':'pause';$('mtt').textContent=title?'판도라':'일시정지';$('msub').textContent=title?'이 가방, 절대 열지 마.':`${$('rname').textContent||'한성시'}, ${$('clock').textContent}`;if(title){const s=load(),q=s&&MIS[s.mi|0];nav([['start',s?'이어하기':'시작하기',s?q?`${(s.mi|0)+1}. ${q.n}`:'자유 행동':'긴급 퀵, 강남에서 인천항까지',()=>begin(load())],...(s?[['fresh','새로 시작','',0,'fresh'],['mst','이야기','',0,'story']]:[]),...(anySlot()?[['msv','불러오기','',0,'sav']]:[]),['mse','설정','',0,'set'],['mke','조작법','',0,'keys']]);$('minfo').textContent=s?won(+s.money||0):''}
  else{nav([['resume','계속하기',mis?mis.m.n:'자유 행동',()=>pause(false)],['mma','지도','',0,'map'],['msv','저장과 불러오기','',0,'sav'],['mst','이야기','',0,'story'],['mse','설정','',0,'set'],['mke','조작법','',0,'keys'],['mho','처음 화면으로','',0,'home']]);$('minfo').textContent=won(P.money)+(S.debt?` · 남은 빚 ${won(S.debt)}`:' · 빚 청산 완료')}
  openPan('',false);$('mnav').firstChild.focus({preventScroll:true})}
function pause(v){if(cutQ||cine||mg||!$('cr').hidden)return;if(v&&started&&!paused)save();paused=v;$('touch').hidden=!touch||v;if(v){if(document.pointerLockElement)document.exitPointerLock();showMenu(false);if(innerWidth>860&&innerHeight>480){openPan('map',false)}engineSnd();music();score()}else{$('menu').hidden=true;last=performance.now();lock()}}
function playCh(i){if(!started)return begin(load(),i);$('menu').hidden=true;pause(false);if(P.car)leave(true);unfly();[P.x,P.z]=MIS[i].at.p;P.gy=hgt(P.x,P.z);if(i>3)S.gun=1;startM(i)}
for(const n of['pointerdown','keydown'])addEventListener(n,()=>{if(!started)audio()},{once:true});
$('ver').textContent='버전 '+VER;
$('mini').onclick=()=>{if(started&&!paused&&!SW.on){pause(true);openPan('map')}};
$('mback').onclick=()=>openPan('');
// 방향키, Enter, Esc로도 고를 수 있다
$('menu').addEventListener('pointerover',e=>{if(e.pointerType=='mouse'){const b=e.target.closest('#mnav button,.ch,.row');if(b&&!b.disabled&&b.tagName=='BUTTON'&&document.activeElement!==b)b.focus({preventScroll:true})}});
addEventListener('keydown',e=>{if($('menu').hidden||e.ctrlKey||e.metaKey)return;const a=document.activeElement,inP=$('mp').contains(a),k=e.key,go=k=='ArrowDown'?1:k=='ArrowUp'?-1:0;
  if(k=='Escape'&&(mPan&&!started||mPan&&!['map'].includes(mPan)&&inP)){e.preventDefault();e.stopImmediatePropagation();openPan('');return}
  if(go){const l=[...(inP?$('mpb'):$('mnav')).querySelectorAll('button:not(:disabled),input')];if(!l.length)return;e.preventDefault();const i=l.indexOf(a),n=l[i<0?0:(i+go+l.length)%l.length];n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});sfx.tick()}
  else if(k=='ArrowRight'||k=='ArrowLeft'){const d=k=='ArrowRight'?1:-1;if(a&&a.adj){e.preventDefault();a.adj(d)}else if(a&&a.type=='range')return;else if(d<0&&inP){e.preventDefault();const n=$('mnav').querySelector('[aria-expanded=true]');n&&n.focus()}else if(d>0&&!inP){e.preventDefault();if(a&&a.dataset.p&&mPan!=a.dataset.p)openPan(a.dataset.p);else{const n=$('mpb').querySelector('button:not(:disabled),input');n&&n.focus({preventScroll:true})}}}},true);

/* 메인 메뉴 뒤의 장면 */
function menuScene(i){mFade=1;chT=0;mShot=null;const m=MIS[i],q=i<0?PL.start:null;P.fly=null;if(m){[P.x,P.z]=m.at.p;P.h=m.at.h;tod=m.tod??17.9;rain=rainT=m.rain||0}else{[P.x,P.z]=q.c;P.h=q.h;tod=21.4;rain=rainT=1}P.gy=foot(P.x,P.z);P.y=0;envT=0;scan();
  for(const c of[...cars])if(c.role=='traffic'&&(near(c)>215||near(c)<14))rmCar(c);for(const p of peds)if(p.role=='walk'&&near(p)>110)placePed(p);
  if(m){if(mBike){rmCar(mBike);mBike=null}const[a,k]=openSky(24,11,2,.5);mShot=t=>{const b=a+sin(t*.05)*.25,r=24*k;camTo([P.x+sin(b)*r,P.gy+2+11*k,P.z+cos(b)*r],[P.x+cos(b)*4*(innerWidth>innerHeight),P.gy+2,P.z-sin(b)*4*(innerWidth>innerHeight)],42);grade.df=0;grade.key=null};return}
  if(!mBike){for(const c of[...cars])if(hypot(c.x-P.x,c.z-P.z)<9)rmCar(c);mBike=mkCar('cub',P.x,P.z,P.h);mBike.role='menu';mBike.drv='me'}
  const c=mBike,S1=sin(c.h),Q1=cos(c.h),sd=Math.sign((PL.start.p[0]-c.x)*Q1-(PL.start.p[1]-c.z)*S1)||1,o=[];for(const[f,s]of[[3.5,1.5],[3.2,2],[3.8,.9],[2.6,2.6],[3.5,-1.4]]){const p=[c.x+S1*f+Q1*s*sd,c.y+.95,c.z+Q1*f-S1*s*sd];o.push([sight([c.x,c.y+1.3,c.z],p,c,false),p])}o.sort((a,b)=>b[0]-a[0]);const p=o[0][1];
  mShot=t=>{const L=innerWidth>innerHeight,dx=c.x-p[0],dz=c.z-p[2],l=hypot(dx,dz),k=L?(innerWidth>1000?.27:.3)*l*.65*innerWidth/innerHeight:0,w=sin(t*.16),x=p[0]+dz/l*w*.22,z=p[2]-dx/l*w*.22;camTo([x,p[1]+sin(t*.11)*.06,z],[c.x+dz/l*k,c.y+(L?1.08:1.02),c.z-dx/l*k],L?41:60);grade.fd=l-.1;grade.df=.42;grade.key=[c.x+(p[0]-c.x)*.8+dz/l*2.4,c.y+2.6,c.z+(p[2]-c.z)*.8-dx/l*2.4,c.x,c.y+1.2,c.z]}}
function menuFrame(dt){mT+=dt;if(mSeeT>0&&(mSeeT-=dt)<=0&&(mSee!==menuFrame.at)){menuFrame.at=mSee;menuScene(mSee)}if((popT-=dt)<0){popT=.35;populate()}ambient(dt);const c=mBike,b=P.b;b.g.visible=true;
  if(c){c.th=0;c.st=0;c.vx=c.vz=0;c.y=hgt(c.x,c.z);c.rpm=.13;carDraw(c,dt);seat(b,c,0,sin(mT*1.1)*.018)}
  else{b.g.position.set(P.x,P.gy,P.z);b.g.rotation.set(0,P.h,0);pose(b,0,dt)}
  if(mShot)mShot(mT);mFade=max(0,mFade-dt*1.7);$('fade').style.opacity=mFade;drawFilm(dt)}
function endMenu(){$('menu').hidden=true;$('fade').style.opacity=0;if(mBike){rmCar(mBike);mBike=null}grade.df=0;grade.key=null;tod=17.9;rain=rainT=0;envT=0;P.b.g.visible=true;[P.x,P.z]=START;P.gy=hgt(...START);scan()}
