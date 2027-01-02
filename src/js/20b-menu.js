
/* ───────── 메뉴 ─────────
   첫 화면은 왼쪽 항목, 일시정지는 위쪽 탭. 첫 화면은 만화 표지였다가 한성시 풍경 영상으로 바뀐다 */
const mel=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let mPan='',mSee=-1,mSeeT=0,mShot=null,mT=0,mFade=1;
const DOCS=touch?[['걷기',[['조이스틱','이동'],['화면 밀기','시점'],['행동','타기, 대화, 이용'],['공격','주먹, 사격'],['무기','맨손과 권총 바꾸기'],['휴대폰','전화, 메시지, 지도, 카메라']]],['운전',[['조이스틱','핸들'],['가속 / 브레이크','속도 조절, 후진'],['드리프트','사이드 브레이크'],['부스터','누르는 동안 빠르게'],['시네마','영화 시점'],['콜','택시와 스쿠터 일감'],['라디오','방송 바꾸기']]],['헬기',[['점프','상승'],['달리기','하강']]]]
 :[['걷기',[['W A S D','이동'],['마우스','시점'],['E','타기, 대화, 이용'],['Shift','달리기'],['Space','점프'],['클릭 / F','주먹, 사격'],['1 / 2','맨손, 권총'],['Q','헬멧 던지기'],['Y / N','거리 사건 수락, 거절'],['P','휴대폰'],['V','지도 2D, 3D'],['↑ ↓ Enter','휴대폰 고르기']]],['운전',[['W / S','가속, 브레이크'],['A / D','핸들'],['Space','드리프트'],['Shift','부스터'],['C','시네마 시점'],['H','경적, 누르면 길게'],['L','전조등'],['X','지게차 지게발 올리고 내리기'],['R','라디오'],['T','택시와 스쿠터 콜'],['E','내리기']]],['헬기와 화면',[['Space','헬기 상승'],['Shift','헬기 하강'],['M / Esc','메뉴']]]];
const saveOpt=()=>{try{localStorage.setItem('pandora-opt',JSON.stringify(opt))}catch{}};
function setOpt(s){Object.assign(opt,s);saveOpt();mute=!opt.vol;if(ac){mast.gain.setTargetAtTime(.55*opt.vol/100,ac.currentTime,.03);fxB.gain.setTargetAtTime(opt.fx/100,ac.currentTime,.03)}menuSync();M3.sync()}
// 설정: [이름, 설명, 종류, 값 읽기, 값 쓰기, 선택지]
const SETS=[['게임',[['운전 도움','쉽고 안 미끄러지는 운전. 끄면 사실적인 물리','sw',()=>opt.easy,v=>setOpt({easy:v})],['영화 연출','장면 카메라, 슬로 모션, 배경 음악','sw',()=>opt.cin,v=>setOpt({cin:v})],['거리 사건','돌아다닐 때 날치기, 레이스, 추격전이 벌어집니다','sw',()=>opt.ev,v=>setOpt({ev:v})]]],
 ['시간과 날씨',[['시간','고르면 그 시간에 머뭅니다. 자동이면 시간이 흐르고, 임무는 이야기의 시간을 따릅니다','ch',()=>opt.tm|0,v=>setSky({tm:v}),['자동',...TMS.map(t=>t[0])]],['날씨','기본은 맑은 날씨이고, 임무는 이야기의 날씨를 따릅니다','ch',()=>opt.wx|0,v=>setSky({wx:v}),WXS]]],
 ['화면',[['구석 지도','돌아다닐 때 보이는 지도','ch',()=>opt.m3|0,v=>setOpt({m3:v}),['2D','3D','3D 크게']],...(HQ?[['그래픽','버벅거리면 낮춰 보세요','ch',()=>gfx.q,v=>setGfx({q:v}),['낮음','보통','높음','최상']],['모션 블러','빠르게 달릴 때 번지는 효과','sw',()=>gfx.mb,v=>setGfx({mb:v})]]:[]),['시점 감도','화면이 돌아가는 빠르기','rg',()=>opt.sens,v=>setOpt({sens:v}),[30,250]],['위아래 반전','시점의 위아래를 뒤집습니다','sw',()=>opt.inv,v=>setOpt({inv:v})]]],
 ['소리',[['전체 소리','','rg',()=>opt.vol,v=>setOpt({vol:v}),[0,100]],['음악','라디오와 배경 음악','rg',()=>opt.mus,v=>setOpt({mus:v}),[0,100]],['효과음','차, 발소리, 비와 새소리 같은 주변 소리','rg',()=>opt.fx,v=>setOpt({fx:v}),[0,100]]]]];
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
    else if(k=='ch'){if(o.length>4)e.classList.add('many');const q=o.map(x=>mel('i','',x));v.append(...q);f=()=>{q.forEach((x,i)=>x.className=i==get()?'on':'');e.setAttribute('aria-label',n+' '+o[get()])};q.forEach((x,i)=>x.onclick=a=>{a.stopPropagation();put(i);sfx.tick()});e.onclick=()=>put((get()+1)%o.length);e.adj=a=>put(clamp(get()+a,0,o.length-1))}
    else{const r=mel('input'),u=mel('output');r.type='range';[r.min,r.max]=o;r.step=5;v.append(r,u);f=()=>{r.value=get();u.textContent=get();r.style.setProperty('--p',(get()-o[0])/(o[1]-o[0])*100+'%')};r.oninput=()=>put(+r.value);r.onchange=()=>sfx.coin()}
    syncs.push(f);f();b.append(e)}}},
 keys(b){for(const[h,l]of DOCS){b.append(mel('h3','',h));const g=mel('dl');for(const[k,t]of l){const a=mel('dt');k.split(/( \/ | )/).forEach(q=>{if(!q.trim())return;q.trim()=='/'?a.append(' / '):touch?a.append(q+' '):a.append(mel('kbd','',q))});g.append(a,mel('dd','',t))}b.append(g)}},
 // 기록: 얼마나 했는지 막대로
 rec(b){const s=S,done=min(MIS.length,s.fin?MIS.length:s.mi|0),tk=(s.tok||[]).length,en=Object.keys(s.end||{}).length,db=clamp(1-s.debt/2e8,0,1),wr=1+Object.keys(s.wr||{}).length,all=(done/MIS.length*.6+tk/20*.2+en/3*.1+db*.1)*100,p=mel('div','pct',all.toFixed(1)+'%');p.append(mel('small','','전체 진행'));b.append(p);
  for(const[n,v,q]of[['이야기',`${done}/${MIS.length}`,done/MIS.length],['빚 갚기',s.debt?`${won(s.debt)} 남음`:'청산 완료',db],['숨은 금화',`${tk}/20`,tk/20],['본 결말',`${en}/3`,en/3],['체력',`${Math.round(P.hp)}%`,P.hp/100],['가진 돈',won(P.money)],['놀이 시간',`${floor((s.pt||0)/3600)}시간 ${floor((s.pt||0)%3600/60)}분`]]){const e=mel('div','st');e.append(mel('b','',n),mel('span','',v));if(q!=null){const i=mel('i');i.style.setProperty('--p',clamp(q,0,1)*100+'%');e.append(i)}b.append(e)}},
 fresh(b){ask(b,'저장된 이야기를 지우고 처음부터 시작할까요? 돈과 숨은 금화도 사라집니다. 직접 저장한 칸은 남습니다.','지우고 시작',()=>{try{localStorage.removeItem(SK)}catch{}begin(null)})},
 home(b){ask(b,mis?'처음 화면으로 나갈까요? 진행 중인 임무는 마지막 저장 지점부터 이어집니다.':'처음 화면으로 나갈까요? 지금까지의 진행은 저장됩니다.','나가기',()=>{save();location.reload()})}};
function ask(b,t,y,f){b.append(mel('p','ask',t));const g=mel('div','yn'),a=mel('button','',y),c=mel('button','','취소');a.onclick=f;c.onclick=()=>openPan(started?'map':'');g.append(c,a);b.append(g)}
const PT={rec:'기록',map:'지도',sav:'저장과 불러오기',story:'이야기',set:'설정',keys:'조작법',fresh:'새로 시작',home:'처음 화면으로'};
function openPan(k,foc=true){const was=mPan;mPan=k;syncs.length=0;const p=$('mp'),b=$('mpb');b.textContent='';p.hidden=!k;$('menu').classList.toggle('open',!!k);for(const e of $('mnav').children)e.dataset.p&&e.setAttribute('aria-expanded',e.dataset.p==k);if(!started&&k!='story'){mSee=-1;mSeeT=.01}
  if(!k){const e=[...$('mnav').children].find(e=>e.dataset.p==was)||$('mnav').firstChild;if(e&&foc)e.focus({preventScroll:true});return}
  $('mph').textContent=PT[k];p.className='p-'+k;PANEL[k](b);b.scrollTop=0;if(k=='story'){const n=b.querySelector('.now');if(n)b.scrollTop=max(0,n.offsetTop-b.clientHeight/2)}if(foc){const e=k=='story'?b.querySelector('.now')||b.querySelector('button'):b.querySelector('button,input');if(e)e.focus({preventScroll:true})}}
function nav(items){const n=$('mnav');n.textContent='';for(const[id,t,sub,f,p]of items){const e=mel('button');e.id=id;e.append(mel('b','',t));if(sub)e.append(mel('small','',sub));if(p){e.dataset.p=p;e.setAttribute('aria-expanded','false')}e.onclick=()=>{sfx.tick();p?openPan(mPan==p&&!started?'':p,!started):f()};n.append(e)}}
function showMenu(title){const m=$('menu');m.hidden=false;m.className=title?'title cover':'pause';$('mtt').textContent=title?'판도라':'판도라: 한성시';$('msub').textContent=title?'한성시':'';$('mtag').textContent=title?'이 가방, 절대 열지 마.':'';const w=$('mwho'),h=$('mhelp');w.textContent='';h.textContent='';for(const[k,t]of title?[['↑↓','고르기'],['Enter','결정'],['Esc','뒤로']]:[['Q E','탭 이동'],['↑↓','고르기'],['Enter','결정'],['Esc','게임으로']])h.append(mel('kbd','',k),t);if(!title)w.append(mel('b','','강도현'),mel('span','',`${$('rname').textContent||'한성시'}, ${$('clock').textContent}`),mel('em','',' '+won(P.money)));if(title){const s=load(),q=s&&MIS[s.mi|0];nav([['start',s?'이어하기':'시작하기',s?q?`${(s.mi|0)+1}. ${q.n}`:'자유 행동':'긴급 퀵, 강남에서 인천항까지',()=>begin(load())],...(s?[['fresh','새로 시작','',0,'fresh'],['mst','이야기','',0,'story']]:[]),...(anySlot()?[['msv','불러오기','',0,'sav']]:[]),['mse','설정','',0,'set'],['mke','조작법','',0,'keys']]);$('minfo').textContent=s?won(+s.money||0):''}
  else{nav([['resume','계속하기','',()=>pause(false)],['mma','지도','',0,'map'],['mst','이야기','',0,'story'],['mrc','기록','',0,'rec'],['msv','저장','',0,'sav'],['mse','설정','',0,'set'],['mke','조작법','',0,'keys'],['mho','나가기','',0,'home']]);$('minfo').textContent=(mis?mis.m.n:'자유 행동')+(S.debt?` · 남은 빚 ${won(S.debt)}`:' · 빚 청산 완료')}
  if(!title){openPan('map',false);$('mma').focus({preventScroll:true});return}openPan('',false);$('mnav').firstChild.focus({preventScroll:true})}
function pause(v){if(cutQ||cine||mg||!$('cr').hidden)return;if(v&&started&&!paused)save();paused=v;$('touch').hidden=!touch||v;if(v){if(document.pointerLockElement)document.exitPointerLock();showMenu(false);engineSnd();music();score()}else{$('menu').hidden=true;last=performance.now();lock()}}
function playCh(i){if(!started)return begin(load(),i);$('menu').hidden=true;pause(false);if(P.car)leave(true);unfly();[P.x,P.z]=MIS[i].at.p;P.gy=hgt(P.x,P.z);if(i>3)S.gun=1;startM(i)}
// 브라우저는 누르기 전까지 소리를 막는다. 휴대폰은 손을 뗄 때 풀린다
for(const n of['pointerdown','pointerup','click','keydown'])addEventListener(n,()=>{if(!started&&!(ac&&ac.state=='running'))audio()},true);
setInterval(bgm,120);
$('ver').textContent='버전 '+VER;
$('mini').onclick=()=>{if(started&&!paused&&!SW.on){pause(true);openPan('map')}};
$('mback').onclick=()=>openPan('');
const tabGo=d=>{const l=[...$('mnav').children].filter(e=>e.dataset.p),i=l.findIndex(e=>e.dataset.p==mPan),n=l[(i+d+l.length)%l.length];sfx.tick();openPan(n.dataset.p,false);n.focus({preventScroll:true});n.scrollIntoView({block:'nearest',inline:'nearest'})};
// 방향키, Enter, Esc로도 고를 수 있다
$('menu').addEventListener('pointerover',e=>{if(e.pointerType=='mouse'){const b=e.target.closest('#mnav button,.ch,.row');if(b&&!b.disabled&&b.tagName=='BUTTON'&&document.activeElement!==b)b.focus({preventScroll:true})}});
addEventListener('keydown',e=>{if($('menu').hidden||e.ctrlKey||e.metaKey)return;const a=document.activeElement,inP=$('mp').contains(a),k=e.key,go=k=='ArrowDown'?1:k=='ArrowUp'?-1:0;
  if(started&&(e.code=='KeyQ'||e.code=='KeyE')&&!(a&&a.type=='search')){e.preventDefault();e.stopImmediatePropagation();return tabGo(e.code=='KeyE'?1:-1)}
  if(started&&!inP&&(k=='ArrowRight'||k=='ArrowLeft')){e.preventDefault();return tabGo(k=='ArrowRight'?1:-1)}
  if(started&&!inP&&go){e.preventDefault();const n=$('mpb').querySelector('button:not(:disabled),input');if(go>0&&n)n.focus({preventScroll:true});return}
  if(k=='Escape'&&mPan&&!started){e.preventDefault();e.stopImmediatePropagation();openPan('');return}
  if(go){const l=[...(inP?$('mpb'):$('mnav')).querySelectorAll('button:not(:disabled),input')];if(!l.length)return;e.preventDefault();const i=l.indexOf(a);if(started&&i==0&&go<0){const t=$('mnav').querySelector('[aria-expanded=true]');t&&t.focus();return}const n=l[i<0?0:(i+go+l.length)%l.length];n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});sfx.tick()}
  else if(k=='ArrowRight'||k=='ArrowLeft'){const d=k=='ArrowRight'?1:-1;if(a&&a.adj){e.preventDefault();a.adj(d)}else if(a&&a.type=='range')return;else if(d<0&&inP){e.preventDefault();const n=$('mnav').querySelector('[aria-expanded=true]');n&&n.focus()}else if(d>0&&!inP){e.preventDefault();if(a&&a.dataset.p&&mPan!=a.dataset.p)openPan(a.dataset.p);else{const n=$('mpb').querySelector('button:not(:disabled),input');n&&n.focus({preventScroll:true})}}}},true);

/* 메인 메뉴 뒤의 장면 */
// 도시 풍경: [이름, 동네, 가운데, 둘레 거리, 눈높이, 보는 높이, 시각, 화각]
const lmP=n=>{const l=LMK.find(l=>l[0]==n);return[l[1],l[2]]};
const TOUR0=[['남산서울타워','중구',()=>[TWX,TWZ],250,70,74,17.7,52],['반포대교','서초구',()=>LL(126.9965,37.5150),170,46,6,18.3,50],['광화문','종로구',()=>[SQX,SQZ],82,30,8,17.2,48],['롯데월드타워','송파구',()=>lmP('롯데월드타워'),330,120,130,20.3,54],['용산역','용산구',()=>YG.W(-4,30),100,46,12,18.2,48],['한강','영등포구',()=>LL(126.9330,37.5290),230,70,14,20.6,52]],TOUR=TOUR0.filter((t,i)=>!touch||i<3);
let mTour=-1,mTT=0,mT0=0;const mCap=(a,b)=>{const e=$('mloc');e.textContent='';if(a)e.append(mel('small','',b),a)};
const cover=v=>$('menu').classList.toggle('cover',v);
function tourScene(){sceneAt(TOUR[mTour]);mCap(TOUR[mTour][0],TOUR[mTour][1])}
function sceneAt(def,v=.036){mFade=1;chT=0;const[,,at0,r,h,l,t,fv]=def;[P.x,P.z]=at0();P.gy=hgt(P.x,P.z);P.y=0;P.h=mTour*1.3;tod=t;rain=rainT=0;envT=0;scan();for(const c of[...cars])if(c.role=='traffic'&&near(c)>215)rmCar(c);
 const[a,k]=openSky(r,h,l,.25),y=P.gy,x=P.x,z=P.z,L=innerWidth>innerHeight;mT0=mT;mShot=t=>{const u=t-mT0,b=a-v*5.5+u*v,q=r*max(.55,k)*(1.06-u*.011),m=L?q*.22:0;camTo([x+sin(b)*q,y+h*(1.12-u*.016),z+cos(b)*q],[x+cos(b)*-m,y+l,z+sin(b)*m],fv);grade.df=0;grade.key=null}}
function menuScene(i){cover(i<0);mTT=0;mCap('','');P.fly=null;const m=MIS[i];if(!m){mTour=0;return tourScene()}
  mTour=-1;mFade=1;chT=0;mShot=null;[P.x,P.z]=m.at.p;P.h=m.at.h;tod=m.tod??17.9;rain=rainT=m.rain||0;P.gy=foot(P.x,P.z);P.y=0;envT=0;scan();
  for(const c of[...cars])if(c.role=='traffic'&&(near(c)>215||near(c)<14))rmCar(c);for(const p of peds)if(p.role=='walk'&&near(p)>110)placePed(p);
  const[a,k]=openSky(24,11,2,.5);mShot=t=>{const b=a+sin(t*.05)*.25,r=24*k;camTo([P.x+sin(b)*r,P.gy+2+11*k,P.z+cos(b)*r],[P.x+cos(b)*4*(innerWidth>innerHeight),P.gy+2,P.z-sin(b)*4*(innerWidth>innerHeight)],42);grade.df=0;grade.key=null}}
function menuFrame(dt){mT+=dt;if(IN)return introFrame(dt);if(mSeeT>0&&(mSeeT-=dt)<=0&&(mSee!==menuFrame.at)){menuFrame.at=mSee;menuScene(mSee)}// 열어 둔 창이 없으면 11초마다 다음 장면으로
  let out=0;const cv=$('menu').classList.contains('cover');if(cv&&mSee<0&&mTT>12&&!mPan){cover(false);mTT=0;mT0=mT}if(mSee<0&&!mPan&&!matchMedia('(prefers-reduced-motion:reduce)').matches){mTT+=dt;if(mTT>10.4&&!$('menu').classList.contains('cover')){out=1;if(mFade>=1&&mTT>11){mTT=0;if(mTour+1<TOUR.length){mTour++;tourScene()}else menuScene(-1);out=0}}}
  if((popT-=dt)<0){popT=.35;populate()}ambient(dt);const b=P.b;b.g.visible=mTour<0;
  b.g.position.set(P.x,P.gy,P.z);b.g.rotation.set(0,P.h,0);pose(b,0,dt);
  if(mShot)mShot(mT);mFade=clamp(mFade+(out?2:-1.7)*dt,0,1);$('fade').style.opacity=mFade;/* 표지가 덮고 있을 때는 그리지 않아 가볍다 */if(!cv||mTT<1||mTT>9)drawFilm(dt)}
function endMenu(){$('menu').hidden=true;$('fade').style.opacity=0;grade.df=0;grade.key=null;tod=17.9;rain=rainT=0;envT=0;P.b.g.visible=true;[P.x,P.z]=START;P.gy=hgt(...START);scan()}
