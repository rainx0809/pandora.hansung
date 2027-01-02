
/* ───────── 휴대폰 ─────────
   P 키로 꺼낸다. 게임은 멈추지 않는다. 전화 대사, 메시지, 뉴스는 아래 표에서 바꿉니다.
   숫자는 이야기 진행도: 0 처음, 1 프롤로그 완료, 2 흥신소 임무 완료 … 15 결말을 본 뒤 */
/* 메시지: [진행도, 대화 상대, [내용 …]] 내용 앞의 '>'는 도현이 보낸 말 */
const SMS=[
 [0,'사채업자',['강도현 씨. 이번 달 이자가 안 들어왔네요?','>다음 주에 꼭 넣겠습니다','저번 주에도 다음 주였잖아. 빚 2억, 잊은 거 아니지?']],
 [1,'모르는 번호',['가방, 열었지.','>누구세요','열지 말라고 했잖아.']],
 [2,TS,['번호 저장해 둬. 이름은 흥신소 말고 세탁소로.','>세탁소요?','옷은 안 받아.']],
 [3,TS,['그날 고구마값은 네가 내는 거다.','>아저씨가 세 개 드셨잖아요','증거 있어?']],
 [3,'사채업자',['우리 문서 어디 갔어.','>전화 잘못 거셨어요','문자잖아!']],
 [4,TS,['그거 장난감 아니다. 애들 손 안 닿는 냉장고 위에 올려 둬.','>저 냉장고가 없는데요','…내일 하나 보내 줄게.']],
 [5,'렉카 기사',['형씨, 운전 좀 하던데. 우리 사무실 올 생각 없어요?','>역주행 안 하는 데로 갈래요','그런 렉카 회사는 없어요.']],
 [6,TS,['라면 자판기가 고장 났다. 네가 찼지?','>아저씨가 먼저 찼어요','그럼 비긴 걸로 하자.']],
 [7,J,['형! 장비 목록 보냈어요. 합쳐서 38억이에요.','>중고는?','그게 중고 가격이에요.']],
 [8,J,['우리 코인 검색어 1위였어요!','>진짜?','사기 부문에서요.']],
 [9,TS,['교주 차 시트, 몇 도까지 올라가더냐.','>천국까지요']],
 [10,J,['형. 제가 혹시 잘못해도 밥은 같이 먹을 거죠?','>또 뭘 부쉈는데','아니에요. 그냥요.']],
 [11,J,['미안해요.']],
 [11,TS,['병원 밥이 생각보다 괜찮다. 걱정 마라.','>말하지 말고 쉬세요','문자야. 말 안 했어.']],
 [12,J,['저 단톡방에 다시 넣어 주면 안 돼요?','>초대했다. 또 나가기만 해 봐','형 저 지금 우는 거 아니에요.']],
 [13,TS,['단골 해장국집에 세 자리 맡아 놨다. 늦지 마.','>누가 사는데요?','제일 부자인 놈이.']]];
const SMS_END={A:['한성구치소',['면회 신청이 거절되었습니다.','사유: 두 분 모두 만나기를 원하지 않음']],B:[J,['형, 아저씨 번호로 걸면 아직 신호가 가요.','>받을 때까지 걸어 봐','매일 걸고 있어요.']],C:[TS,['해장국값은 네가 내는 거다.','>저 돈 버렸잖아요, 어제','그러니까 배달 앱 켜라고.']]};
/* 도현이 걸었을 때. 진행도가 가장 가까운 줄을 쓴다 */
const TALKS={
 [TS]:[[2,'여보세요. 세탁소입니다.','…저예요, 아저씨.','알아. 연습한 거야.'],[4,'총은 냉장고 위에 있지?','베개 밑에 있는데요.','너 오늘부터 거실에서 자라.'],[6,'자판기 고쳤다. 이제 라면이 두 개씩 나와.','그건 고장 난 거예요.'],[8,'제이 녀석이 또 이상한 걸 샀다. 드론이래.','몇 대요?','묻지 마라.'],[11,'콜록. 배에 구멍 난 사람한테 전화하면 웃기지 마라.','안 웃겼는데요.','얼굴이 떠올랐어.'],[13,'떨리냐?','조금요.','정상이야. 안 떨리는 놈이 제일 먼저 다친다.']],
 [J]:[[7,'네, 백만 구독자 제이입니다!','정지됐잖아.','마음속 구독자요.'],[9,'형, 저 지금 완전 바빠요. 게임 때문에.','일은?','그것도 게임처럼 하고 있어요.'],[12,'형이 먼저 전화해 줄 줄은 몰랐어요.','끊는다.','아 잠깐만요, 잠깐만!'],[13,'보안망은 다 봐 뒀어요. 비밀번호가 회장님 생일이에요.','너무 쉬운데?','그 생일, 저만 챙겼거든요.']]};
const TALK_END={A:{[TS]:null,[J]:null},B:{[TS]:null,[J]:['형, 여기 별이 진짜 많아요.','아저씨도 봤으면 좋았겠다.','꼭 볼 거예요.']},C:{[TS]:['해장국집이다. 빨리 와라.','제가 사는 거예요?','당연하지.'],[J]:['형! 우리 영상 조회수 삼천만이에요!','광고 붙였어?','…아.']}};
/* 걸려 오는 전화: 진행도 → [거는 사람, 대사 …] */
const RINGS={2:[TS,'꼬마, 전화 받는 속도가 그게 뭐야.','누군지 몰라서 고민했어요.','사무실 앞으로 와. 네 빚 문서가 어디 있는지 알아냈다.'],5:[TS,'구도심 보스가 네 얼굴을 벽에 붙여 놨더라.','잘 나왔어요?','배달 앱 프로필 사진이던데. 조심히 와라.'],7:[J,'형, 코인으로 돈 벌어 본 적 있어요?','잃어 본 적은 있지.','그럼 오늘 처음이겠네요. 강남에서 봐요!'],9:[J,'형, 송도에 빈 아파트가 몇 채게요?','몰라. 무섭게 왜 그래.','저도 무서워서 전화했어요. 인천항에서 봐요.'],12:[TS,'용산에서 보자. 바람이 좀 분다.','헬기 뜨기엔 별로네요.','누가 헬기래? …헬기 맞다.']};
/* 뉴스: [진행도, 제목, 내용] */
const NEWS=[[0,'한성시 밤사이 많은 비','퀵서비스 기사들 안전 운전 당부. 강남대로 일부 정체.'],[1,'강남 한복판 총격, 용의자는 배달 기사?','경찰은 20대 강 모 씨를 쫓고 있다. 이웃들은 “늘 인사를 잘했다”고 전했다.'],[2,'종로 일대 검문 강화','최만석 치안감 “반드시 잡겠다”. 시민들은 출근길 정체를 호소.'],[3,'종로에서 수금차 들이받은 흰색 중형차','목격자 “피하려고 했는데 이미 다들 피해 있었다”.'],[4,'인천항 컨테이너 사이 심야 총성','당국은 “폭죽으로 추정”. 폭죽 업계는 부인.'],[5,'홍대 앞 견인차끼리 추격전','보험업계 “어느 쪽에 전화해야 할지 모르겠다”.'],[6,'구도심 폐업 PC방에 불 켜져','주민 “라면 냄새가 난다. 장사를 다시 하는 줄 알았다”.'],[7,'영구 정지 방송인 제이, 행방 묘연','채권자 모임 회원 수가 구독자 수를 넘어섰다.'],[8,'떡상코인, 하루 만에 0원','백서를 따라 만든 떡볶이는 맛있다는 평가.'],[9,'구원의 전당 헌금 사라져','교주 “무소유를 실천했을 뿐”. 차량 도난 신고는 따로 접수.'],[10,'송도 빈 아파트 단지에서 총격','분양 사무소 “그래도 관심이 늘어 다행”.'],[11,'태성그룹 “최근 사건과 무관”','이건우 회장은 질문을 받지 않고 자리를 떴다.'],[13,'한성 스카이타워 야간 개장 연기','건물 측은 “청소 문제”라고 설명했다.'],[14,'잠실대교 심야 통제','장갑차까지 동원된 추격전. 흰색 중형차는 유유히 사라졌다.']];
const NEWS_END={A:['최만석 신임 경찰청장 취임','청년 사업가 강 모 대표가 축하 화환을 보냈다.'],B:['정체불명의 배 한 척, 새벽 출항','항구에는 세차를 마친 흰색 중형차 한 대가 남아 있었다.'],C:['이건우 회장·최만석 청장 동시 체포','생방송 원본 공개. 제보자는 “광고는 없었다”고 밝혔다.']};

/* 상태 */
let fon=null,way=null,shotM=0,snapQ=0,pod=false,ring=null,ringT=14,food=0,ride=0,carOrd=null,lastMoney=null,noteT=0,mapV=null,fonT=0;const ledger=[],PK='pandora-photos';let photos=[];try{photos=JSON.parse(localStorage.getItem(PK)||'[]')}catch{}
const prog=()=>max(S.max|0,S.mi|0),stars=()=>S.end&&S.end[S.fin]&&S.mi>=MIS.length?S.fin:'';
const hhmm=(t=tod)=>String(floor(t)).padStart(2,'0')+':'+String(floor(t%1*6)*10).padStart(2,'0');
const savePh=()=>{while(photos.length)try{localStorage.setItem(PK,JSON.stringify(photos));return}catch{photos.pop()}try{localStorage.setItem(PK,'[]')}catch{}};
function threads(){const p=prog(),m=new Map(),add=(w,l)=>{if(!m.has(w))m.set(w,[]);m.get(w).push(...l)};for(const[k,w,l]of SMS)if(k<=p){const v=m.get(w);if(v)m.delete(w);m.set(w,[...(v||[]),...l])}const e=stars();if(e){const[w,l]=SMS_END[e],v=m.get(w);m.delete(w);m.set(w,[...(v||[]),...l])}return[...m].reverse()}
const unread=(w,l)=>max(0,l.length-((S.rd||{})[w]||0)),unreadAll=()=>threads().reduce((n,[w,l])=>n+(unread(w,l)?1:0),0);
const readAll=()=>{S.rd={};for(const[w,l]of threads())S.rd[w]=l.length};
function notify(w,t,fn){const n=$('pnote');n.textContent='';const im=face(w),d=mel('div');d.append(mel('b','',w),mel('span','',t));n.append(im,d);if(!touch)n.append(mel('kbd','','P'));n.onclick=()=>{hideNote();fn?fn():openFon()};n.fn=fn;n.hidden=false;noteT=7;sfx.msg()}
const hideNote=()=>{$('pnote').hidden=true;noteT=0;$('pnote').fn=null};
const HUES=['#7a5cff','#1f9d7a','#d9622b','#2f7de1','#c23b6b'];
function face(w){const p=CAST[w]&&portrait(w);if(p){const i=mel('img','fc');i.src=p;i.alt='';return i}const e=mel('span','fc',({'한성택시':'택','탁송 기사':'차','야식 배달':'밥','모르는 번호':'?','한성구치소':'구'})[w]||w[0]);e.style.background=HUES[w.length*3%5];return e}
/* 이야기 진행에 따라 새 메시지를 알린다 */
let seenP=-1;function fonStory(){const p=prog()*10+(stars()?1:0);if(seenP<0){seenP=p;if(!S.rd)readAll();return}if(p==seenP||mis||cutQ||cine)return;seenP=p;const u=threads().find(([w,l])=>unread(w,l));if(u){const l=u[1].slice(u[1].length-unread(...u));notify(u[0],l.find(t=>t[0]!='>'),()=>openFon('sms',u[0]))}}

/* 화면 */
const IC={call:['#2fb457','전화','M7 3l3 5-2 2c1 3 3 5 6 6l2-2 5 3c0 3-2 4-4 4C10 21 3 14 3 7c0-2 1-4 4-4z'],sms:['#2f7de1','메시지','M4 4h16a2 2 0 012 2v9a2 2 0 01-2 2h-9l-5 4v-4H4a2 2 0 01-2-2V6a2 2 0 012-2z'],map:['#e7e0cf','지도','M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7zm0 4.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5z'],job:['#e8702a','콜','M5 11l2-5h10l2 5 2 2v5h-3v2h-3v-2H9v2H6v-2H3v-5zm3-3l-1 3h10l-1-3z'],cam:['#3a3f4a','카메라','M8 5l1.500-2h5L16 5h4a2 2 0 012 2v11a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2zm4 3a4.500 4.500 0 100 9 4.500 4.500 0 000-9z'],pic:['#c23b6b','사진','M3 4h18v16H3zm3 13h12l-4-6-3 4-2-2zM8 7a1.700 1.700 0 100 3.400A1.700 1.700 0 008 7z'],mus:['#7a5cff','음악','M9 4l11-2v13a3 3 0 11-2-2.800V7l-7 1.300V18a3 3 0 11-2-2.800z'],bank:['#1f7f86','은행','M12 2l10 6v2H2V8zM4 11h3v7H4zm6.500 0h3v7h-3zM17 11h3v7h-3zM2 19h20v3H2z'],news:['#c0392b','뉴스','M3 4h15v14a2 2 0 003 0V8h1v11a3 3 0 01-3 3H5a2 2 0 01-2-2zm3 3v5h5V7zm7 0v2h3V7zm0 3v2h3v-2zm-7 4v2h10v-2zm0 3v2h10v-2z']};
const svg=d=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');s.setAttribute('viewBox','0 0 24 24');p.setAttribute('d',d);p.setAttribute('fill-rule','evenodd');s.append(p);return s};
const WALL=cv(300,620,g=>{const a=g.createLinearGradient(0,0,0,620);a.addColorStop(0,'#141a33');a.addColorStop(.55,'#40335a');a.addColorStop(.8,'#b5614a');a.addColorStop(1,'#e09a55');g.fillStyle=a;g.fillRect(0,0,300,620);let r=7;const R=()=>(r=r*16807%2147483647)/2147483647;for(const[y,c,w]of[[400,'#2d2a4c',34],[450,'#1d1d38',42],[510,'#10121f',54]])for(let x=-10;x<310;x+=w*(.6+R()*.5)){const h=40+R()*110,W=w*(.6+R()*.5);g.fillStyle=c;g.fillRect(x,y-h,W,620);g.fillStyle='#ffc257';for(let i=0;i<9;i++)if(R()<.55)g.fillRect(x+4+R()*(W-9),y-h+8+R()*h,2.500,3.500)}g.fillStyle='#10121f';g.beginPath();g.moveTo(206,470);g.lineTo(216,190);g.lineTo(222,150);g.lineTo(228,190);g.lineTo(240,470);g.fill();g.fillStyle='#ff4a36';g.fillRect(220.500,146,3,5)}).toDataURL('image/jpeg',.85);
const fb=(c,t,f)=>{const b=mel('button',c,t);b.onclick=()=>{sfx.tick();f()};return b};
const row=(im,t,s,f,x)=>{const b=fb('fr','',f),d=mel('div');d.append(mel('b','',t));if(s)d.append(mel('small','',s));b.append(...(im?[im]:[]),d);if(x!=null)b.append(typeof x=='string'?mel('em','',x):x);return b};
const canFon=()=>started&&!paused&&!cutQ&&!cine&&!mg&&!(P.down>0)&&!P.fly&&!ride&&$('cr').hidden;
function openFon(app,arg){if(!canFon())return;endShot();if(ring&&!app){const r=ring;ring=null;answer(r);return}const f=$('pnote').fn;hideNote();if(!app&&f){f();return}if(!fon){fon={st:[]};document.body.classList.add('fon');$('fon').hidden=false;for(const k of['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'])K[k]=false;if(document.pointerLockElement)document.exitPointerLock();sfx.tick();P.b.fon=true}go2(app||'home',arg)}
function closeFon(re=true){if(!fon)return;if(fon.call)endCall();fon=null;$('fon').hidden=true;document.body.classList.remove('fon');P.b.fon=false;if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();if(re)lock()}
function go2(app,arg,back){if(!fon)return;if(!back&&fon.app&&app!='home')fon.st.push([fon.app,fon.arg]);if(app=='home')fon.st=[];if(fon.call&&app!='live')endCall();fon.app=app;fon.arg=arg;draw2(true)}
function backFon(){if(!fon)return;if(fon.app=='home')return closeFon();const p=fon.st.pop();p&&p[0]!='live'?go2(p[0],p[1],1):go2('home')}
function draw2(foc){const b=$('fonb');b.textContent='';b.scrollTop=0;b.className='a-'+fon.app;mapV=fon.app=='map'?mapV:mapV&&{...mapV,g:null};$('fonscr').style.backgroundImage=fon.app=='home'?`url(${S.wp&&photos.find(p=>p.id==S.wp)?.src||WALL})`:'none';$('fonh').hidden=fon.app=='home'||fon.app=='live'||fon.app=='gram';$('font').textContent=APP[fon.app]&&APP[fon.app].t?(typeof APP[fon.app].t=='function'?APP[fon.app].t(fon.arg):APP[fon.app].t):'';(APP[fon.app].f||APP[fon.app])(b,fon.arg);if(foc&&!touch){const e=b.querySelector('[data-f]')||b.querySelector('button');if(e)e.focus({preventScroll:true})}}
const near2=l=>l.map(s=>[s,hypot(s.x-P.x,s.z-P.z)]).sort((a,b)=>a[1]-b[1])[0][0];
const dst=(x,z)=>mTxt(hypot(x-P.x,z-P.z));
const free1=w=>mis?w+'은 임무가 끝난 뒤에 됩니다':wanted?'경찰부터 따돌리세요':'';
function setWay(x,z,n){way=Object.assign([x,z],{n,u:mis?1:0});routeT=0;news(`${n}, 길 안내를 시작한다`);sfx.coin()}
const spots2=()=>{const f=i=>near2(SHOPS.filter(s=>s.i==i)),a=[],m=MIS[S.mi];if(m)a.push([`다음 이야기: ${m.n}`,...m.at.p]);const q=[['포장마차',f('식')],['정비소',f('차')],['주유소',f('유')],['아지트',f('집')]];for(const[n,s]of q)a.push([n,s.x,s.z]);const l=nearLot();if(l)a.push(['가까운 주차장',l.x,l.z]);for(const k of S.pk||[])a.push([`세워 둔 ${SPEC[k.t].n}`,k.x,k.z]);return a};
const near3=()=>LMK.slice().sort((a,b)=>hypot(a[1]-P.x,a[2]-P.z)-hypot(b[1]-P.x,b[2]-P.z));
const pay=(n,t)=>{if(P.money<n){news('돈이 모자란다');return false}P.money-=n;ledger.unshift([t,-n,hhmm()]);lastMoney=P.money;save();return true};
const APP={
 home(b){const t=mel('div','clk');t.append(mel('b','',hhmm()),mel('span','',`한성시 ${wxName()}`));b.append(t);const g=mel('div','apps');for(const k in IC){const[c,n,d]=IC[k],e=fb('app','',()=>k=='cam'?startShot():go2(k)),i=mel('i');i.style.background=c;if(k=='map')i.className='dk';i.append(svg(d));const u=k=='sms'?unreadAll():k=='gram'?igUn():0;if(u)i.append(mel('u','',u));e.append(i,mel('span','',n));g.append(e)}b.append(g)},
 call:{t:'전화',f(b){const p=prog(),e=stars();b.append(mel('h4','','연락처'));for(const[w,k,s]of[[TS,2,'흥신소 소장'],[J,7,'백만 구독자였던 방송인']])if(p>=k)b.append(row(face(w),w,s,()=>dial(w)));if(p<2)b.append(mel('p','nt','저장된 사람이 아직 없다.'));b.append(mel('h4','','생활 번호'));b.append(row(face('한성택시'),'한성택시','원하는 곳까지 바로 이동',()=>dial('한성택시')),row(face('탁송 기사'),'탁송 기사','내 탈것을 여기로 배달',()=>dial('탁송 기사')),row(face('야식 배달'),'야식 배달','체력 60 회복, ₩12,000',()=>dial('야식 배달')))}},
 live(b){const c=fon.call;if(!c)return go2('home');const f=face(c.w);b.append(f,mel('h3','',c.w),mel('small','cst',c.st));const l=mel('div','lines');l.id='cl';for(const[m,t]of c.done)l.append(mel('p',m?'me':'',t));b.append(l);const o=mel('div','ops');if(c.ops)for(const[t,s,fn]of c.ops)o.append(row(null,t,s,fn));b.append(o,fb('hang','끊기',()=>{endCall();go2('home')}));l.scrollTop=1e5},
 sms:{t:w=>w||'메시지',f(b,w){if(!w){for(const[n,l]of threads()){const u=unread(n,l),r=row(face(n),n,l[l.length-1].replace('>','나: '),()=>go2('sms',n),u?mel('u','','새 글'):null);b.append(r)}return}const l=(threads().find(q=>q[0]==w)||[0,[]])[1],d=mel('div','lines th');for(const t of l)d.append(mel('p',t[0]=='>'?'me':'',t.replace('>','')));b.append(d);S.rd=S.rd||{};S.rd[w]=l.length;save();if([TS,J].includes(w))b.append(fb('wide','전화하기',()=>dial(w)));b.scrollTop=1e5}},
 map:{t:'지도',f(b){mapUI(b,{w:600,h:640,go:()=>draw2()});for(const[n,x,z]of spots2())b.append(row(null,n,dst(x,z),()=>{setWay(x,z,n.replace(/^다음 이야기: /,''));draw2()}));b.append(mel('h4','',`명소 ${(S.lm||[]).length}/${LMK.length}`));for(const[n,x,z]of near3())b.append(row(null,n,dst(x,z),()=>{setWay(x,z,n);draw2()},(S.lm||[]).includes(n)?'가 봄':''))}},
 job:{t:'콜',f(b){const c=P.car,k=c&&(c.t=='taxi'||c.t=='scooter');b.append(mel('p','lead',job?job.txt:k?`${c.s.n}로 일감을 받을 수 있다.`:'택시나 배달 스쿠터를 타면 일감이 들어온다.'));if(job){b.append(mel('p','nt',`남은 시간 ${Math.ceil(job.t)}초, 운임 ${won(job.pay)}`));b.append(fb('wide red','콜 취소',()=>{call();draw2(true)}))}else if(k&&!mis)b.append(fb('wide','콜 받기',()=>{call();closeFon()}));else if(mis)b.append(mel('p','nt','임무 중에는 콜을 받을 수 없다.'))}},
 pic:{t:'사진',f(b,id){const p=photos.find(p=>p.id==id);if(p){const i=mel('img','full');i.src=p.src;i.alt=p.c;b.append(i,mel('p','lead',p.c),p.po?'':row(null,'인별그램에 올리기','',()=>go2('gram',{t:'up',id})),row(null,S.wp==id?'배경 화면 해제':'배경 화면으로','',()=>{S.wp=S.wp==id?0:id;save();news(S.wp?'배경 화면을 바꿨다':'배경 화면을 되돌렸다');draw2(true)}),row(null,'기기에 저장','',()=>{const a=mel('a');a.href=p.src;a.download=`hansung-${p.id}.jpg`;a.click()}),row(null,'삭제','',()=>{photos=photos.filter(q=>q!==p);savePh();backFon()}));return}if(!photos.length){b.append(mel('p','lead','아직 찍은 사진이 없다.'),fb('wide','카메라 열기',()=>startShot()));return}const g=mel('div','gal');for(const q of photos){const e=fb('','',()=>go2('pic',q.id)),i=mel('img');i.src=q.src;i.alt=q.c;e.append(i);g.append(e)}b.append(g,mel('p','nt',`최근 사진 ${photos.length}/8장`))}},
 mus:{t:'음악',f(b){b.append(mel('p','lead','걸을 때도 들을 수 있다.'));ST.forEach((n,i)=>{const on=i?radio==i&&(pod||P.car):!radio||!pod&&!P.car,e=row(null,i?n:'끄기','',()=>{radio=i;rS=0;pod=!!i;$('radio').textContent=ST[radio];draw2();const q=$('fonb').querySelectorAll('.fr')[i];if(q&&!touch)q.focus()},on?i?'듣는 중':'꺼짐':'');if(on){e.classList.add('on');e.dataset.f=1}b.append(e)})}},
 bank:{t:'한성은행',f(b){const d=mel('div','bal');d.append(mel('small','','도현의 통장'),mel('b','',won(P.money)),mel('span','',S.debt?`남은 빚 ${won(S.debt)}`:'빚 없음'));b.append(d,mel('h4','','오늘 거래'));if(!ledger.length)b.append(mel('p','nt','아직 거래가 없다.'));for(const[t,n,h]of ledger.slice(0,20)){const r=mel('div','led'),q=mel('div');q.append(mel('b','',t),mel('small','',h));r.append(q,mel('em',n>0?'in':'',(n>0?'+':'−')+won(abs(n))));b.append(r)}b.append(mel('p','nt',`숨은 금화 ${S.tok.length}/20`))}},
 news:{t:'한성뉴스',f(b){const e=stars(),l=NEWS.filter(n=>n[0]<=prog()).reverse().map(n=>n.slice(1));if(e)l.unshift(NEWS_END[e]);l.slice(0,8).forEach(([t,x],i)=>{const a=mel('article',i?'':'top');a.append(mel('b','',t),mel('p','',x));b.append(a)});const f=fb('end','처음으로',()=>{b.scrollTop=0});b.append(f)}}};
function fonMap(){if(mapV&&mapV.dr)mapV.dr()}

/* 통화 */
function dial(w){if(!fon)openFon('home');if(!fon)return;const c={w,st:'거는 중',done:[],q:[],t:1.7,ring:0};fon.call=null;fon.st=[];fon.call=c;c.next=()=>callStart(c);fon.app='live';draw2(true)}
function answer([w,...l]){openFon('home');if(!fon)return;const c=fon.call={w,st:'통화 중',done:[],q:l.map((t,i)=>[i%2,t]),t:.3};fon.app='live';draw2(true)}
const endCall=()=>{if(fon&&fon.call){fon.call=null;sfx.hang()}};
function callStart(c){c.st='통화 중';c.next=null;const say=(...l)=>{c.q=l.map((t,i)=>[i%2,t])},w=c.w,e=stars(),p=S.mi>=MIS.length?14:S.mi,off=t=>{c.st=t;c.q=[];c.bye=2.200};
  if(w=='한성택시'){const no=free1('택시');if(no)return say(`죄송합니다. ${no}.`),c.bye=3;say('한성택시입니다. 어디로 모실까요?');c.o2=()=>{const l=spots2().filter(q=>hypot(q[1]-P.x,q[2]-P.z)>60);if(way)l.unshift([way.n,way[0],way[1]]);for(const[n,x,z]of[['광화문광장',PLZ.f[0],PLZ.f[1]],['인천항',...PL.port.p],...near3()])if(hypot(x-P.x,z-P.z)>60)l.push([n,x,z]);return l.map(([n,x,z])=>{const f=4800+Math.round(hypot(x-P.x,z-P.z)*8/100)*100;return[n,`${dst(x,z)}, ${won(f)}`,()=>taxi(n,x,z,f)]})};return}
  if(w=='탁송 기사'){const s=mis&&mis.st;if(s&&!s.any&&s.t!='lose')return say('지금은 어렵겠는데요. 하시던 일부터 마치세요.'),c.bye=3;if(carOrd)return say('이미 가고 있어요! 조금만요.'),c.bye=3;say('네, 탁송입니다. 어떤 걸 가져다드릴까요?');c.o2=()=>[['시내백 오토바이','무료','cub',0],['배달 스쿠터','₩5,000','scooter',5000],...(prog()>=3?[['기아 K5','₩10,000','k5',10000]]:[]),['한성 택시','₩10,000','taxi',10000]].map(([n,s,t,f])=>[n,s,()=>{if(!pay(f,n+' 탁송'))return;carOrd={t,n,w:4};news(n+', 곧 도착한다');closeFon()}]);return}
  if(w=='야식 배달'){if(food)return say('출발했어요! 신호만 안 걸리면 금방이에요.'),c.bye=3;say('네, 24시 분식입니다! 뭐로 드릴까요?');c.o2=()=>[['김밥과 라면','체력 60, ₩12,000',60,12000],['모둠 도시락 특대','체력 100, ₩20,000',100,20000]].map(([n,s,h,f])=>[n,s,()=>{if(!pay(f,n))return;food={t:9,h,n};news('주문 완료. 조금 뒤에 도착한다');closeFon()}]);return}
  if(crew.some(q=>q.who==w)){say(w==TS?'나 네 옆에 있다.':'형, 저 옆에 있는데요?','아, 습관이 돼서요.');if(w==J)c.q[1][1]='아, 습관이 돼서.';c.bye=3;return}
  if(e){const l=TALK_END[e][w];return l?(say(...l),c.bye=3):off(e=='A'?'차단된 번호입니다':'신호는 가지만 받지 않는다')}
  if(w==J&&(p==10||p==11)||w==TS&&mis&&mis.k==10)return off('전화를 받지 않는다');
  const l=TALKS[w].filter(q=>q[0]<=max(p,TALKS[w][0][0])).pop();say(...l.slice(1));
  c.o2=()=>w==TS?[...(wanted?[['수배 좀 내려 주세요',won(30000*wanted),()=>{if(mis){c.q=[[0,'이번 건은 네가 직접 따돌려야 한다.']];c.ops=null;return}if(!pay(30000*wanted,'태식의 인맥'))return;heat=wanted=0;c.ops=null;c.q=[[0,'후배한테 말해 놨다. 당분간 얌전히 다녀.']];c.bye=3;sfx.coin()}]]:[]),...(MIS[S.mi]&&!mis?[['다음엔 어디로 가요?','길 안내 받기',()=>{const m=MIS[S.mi];setWay(...m.at.p,m.n);c.ops=null;c.q=[[0,'지도에 찍어 놨다. 늦지 마.']];c.bye=3}]]:[])]
   :[...(S.tok.length<20?[['숨은 금화 좀 찾아 줘','₩50,000',()=>{if(!pay(50000,'제이의 위성 사진'))return;const l=toks.map((m,i)=>[i,m.position]).filter(q=>!S.tok.includes(q[0])).sort((a,b)=>hypot(a[1].x-P.x,a[1].z-P.z)-hypot(b[1].x-P.x,b[1].z-P.z))[0];setWay(l[1].x,l[1].z,'숨은 금화');c.ops=null;c.q=[[0,'위성 사진으로 찾았어요. 지도에 찍었어요!']];c.bye=3}]]:[]),...(prog()<8||mis?[]:[['오늘 날씨 어때?','비를 내리거나 그치게 한다',()=>{rain=rain?0:1;if(opt.wx)setOpt({wx:rain?3:1});c.ops=null;c.q=[[0,rain?'구름 떼가 와요. 우산 챙기세요!':'이제 갤 거예요. 저 기상청도 뚫었거든요.']];c.bye=3}]])]}
function callStep(dt){const c=fon.call;if(!c)return;c.t-=dt;if(c.next){if((c.ring-=dt)<0){c.ring=1.500;sfx.ringO()}if(c.t<=0){c.next();c.t=.35;draw2()}return}if(c.t>0)return;if(c.q.length){const l=c.q.shift();c.done.push(l);c.t=.9+l[1].length*.06;sfx.voice(c.w,l[0],l[1].length);draw2();return}if(c.o2){c.ops=c.o2();c.o2=null;if(c.ops.length)return draw2(true);c.bye=2}if(!c.ops){c.bye=(c.bye??2.500)-dt;if(c.bye<=0){endCall();go2('home')}}}
function taxi(n,x,z,f){const no=free1('택시');if(no)return news(no);if(!pay(f,'한성택시, '+n))return;closeFon(false);if(P.car)leave(true);ride=1;const F=$('ridef');F.hidden=false;F.firstChild.textContent=n;void F.offsetWidth;F.classList.add('on');sfx.door();const ok=()=>ride&&!mis&&!cutQ&&!cine;
  setTimeout(()=>{if(ok()){const d=hypot(x-P.x,z-P.z),r=nearRoad(x,z,e=>!e.br),q=spot(r.e,clamp(r.s,2,r.e.L-2),r.r>=0?1:-1),p=hypot(q.p[0]-x,q.p[1]-z)<14?[x,z]:q.p;P.x=p[0]+.9;P.z=p[1]+.9;P.y=P.vy=0;P.mx=P.mz=0;P.gy=hgt(P.x,P.z);P.h=cy=q.h;tod=(tod+.15+d/2600)%24;way=way&&hypot(way[0]-P.x,way[1]-P.z)<40?null:way;scan();chT=0;popT=0;routeT=0;envT=0;arrest=0}},1100);
  setTimeout(()=>{F.classList.remove('on');sfx.door();ride=0;setTimeout(()=>F.hidden=true,500);if(started&&!paused)lock();news(n+' 근처에 도착했다')},2000)}
function deliver(o){const r=nearRoad(P.x,P.z,e=>!e.br&&e.hw>=5);let q=null;for(const s of[7,-7,12,-12,0,18,-18]){const a=spot(r.e,clamp(r.s+s,r.e.j0+4,r.e.L-r.e.j1-4),r.r>=0?1:-1);if(cars.some(c=>(c.role!='traffic'||c===P.car)&&hypot(c.x-a.c[0],c.z-a.c[1])<5.500)||solid(...a.c,hgt(...a.c)+1))continue;q=a;break}if(!q)return false;for(const c of[...cars])if(c.role=='traffic'&&c!==P.car&&hypot(c.x-q.c[0],c.z-q.c[1])<8)rmCar(c);for(const c of[...cars])if(c.ord&&c!==P.car&&!(mis&&mis.cars.includes(c)))rmCar(c);const c=mkCar(o.t,...q.c,q.h);c.mine=true;c.role='left';c.ord=1;sfx.horn();news(`${o.n}, 도착했다`);return true}

/* 카메라 */
function startShot(){if(P.car){news('차에서 내려야 찍을 수 있다');return}closeFon();shotM=1;document.body.classList.add('shot');$('shot').hidden=false;$('shotp').textContent=touch?'화면을 밀어 구도를 잡는다':'';sfx.tick()}
function endShot(){if(!shotM)return;shotM=0;document.body.classList.remove('shot');$('shot').hidden=true;P.b.g.visible=true}
const flip=()=>{shotM=shotM==1?2:1;sfx.tick()};
function shotCam(){const y=P.gy+P.y,pt=cp-.28;if(shotM==1){P.b.g.visible=false;cam.position.set(P.x,y+1.62,P.z);cam.lookAt(P.x+sin(cy)*cos(pt),y+1.62-sin(pt),P.z+cos(cy)*cos(pt));cam.fov=fov0=52}else{P.b.g.visible=true;P.h=cy;const b=P.b;b.g.rotation.y=cy;b.aR.rotation.x=-1.42;b.aR.rotation.z=-.12;b.eR.rotation.x=-.05;b.aL.rotation.z=.12;const x=P.x+sin(cy)*.98-cos(cy)*.2,z=P.z+cos(cy)*.98+sin(cy)*.2;cam.position.set(x,y+1.66+pt*.5,z);cam.lookAt(P.x+cos(cy)*.02,y+1.54,P.z);cam.fov=fov0=58}cam.updateProjectionMatrix();sky.position.copy(cam.position)}
function takeSnap(){snapQ=0;const s=ren.domElement,W=560,H=350,k=min(s.width/W,s.height/H),w=W*k,h=H*k,src=cv(W,H,g=>g.drawImage(s,(s.width-w)/2,(s.height-h)/2,w,h,0,0,W,H)).toDataURL('image/jpeg',.82);photos.unshift({id:Date.now(),src,c:`${$('rname').textContent}, ${hhmm()}`,...igMeta(shotM==2)});photos=photos.slice(0,8);savePh();const f=$('shotf');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');$('shotl').src=src;$('shotl').hidden=false;sfx.snap();for(const p of peds)if(p.role=='walk'&&p.st=='walk'&&near(p)<9&&Math.random()<.3)say3(p,pick(['저 나왔어요?','김치!','초상권이요!']))}
$('shotb').onclick=()=>snapQ=1;$('shotv').onclick=flip;$('shotx').onclick=()=>{endShot();lock()};$('shotl').onclick=()=>{endShot();openFon('gram',{t:'up',id:photos[0]&&!photos[0].po?photos[0].id:0})};

/* 매 순간 */
function fonStep(dt){igStep(dt);if(!canFon()){if(fon)closeFon(false);if(shotM)endShot();if(ring){ring=null;hideNote()}}
  if(shotM&&P.car)endShot();if(noteT>0&&!ring&&(noteT-=dt)<=0)hideNote();fonStory();
  if(way&&hypot(way[0]-P.x,way[1]-P.z)<(P.car?13:5)){news(`${way.n}, 도착`);way=null;routeT=0;sfx.coin();if(fon&&fon.app=='map')draw2()}
  if(lastMoney!=null&&P.money!=lastMoney){const d=P.money-lastMoney;ledger.unshift([d>0?'입금':'결제',d,hhmm()]);if(ledger.length>30)ledger.pop()}lastMoney=P.money;
  if(food&&!mg&&(food.t-=dt)<=0){P.hp=min(100,P.hp+food.h);news(`${food.n} 도착. 든든하다`);sfx.bell();food=0}
  if(carOrd&&(carOrd.w-=dt)<=0){if(P.car&&P.car.rot||!deliver(carOrd))carOrd.w=2.500;else carOrd=null}
  // 걸려 오는 전화
  if(!mis&&!job&&!wanted&&!fon&&!shotM&&RINGS[S.mi]&&!(S.cl||[]).includes(S.mi)&&S.mi==prog()){if((ringT-=dt)<=0&&!ring&&noteT<=0){S.cl=[...(S.cl||[]),S.mi];save();ring=RINGS[S.mi];ring.t=13;notify(ring[0],'전화가 왔다');}}else if(!ring)ringT=14;
  if(ring){ring.r=(ring.r||0)-dt;if(ring.r<=0){ring.r=2.200;sfx.ringI()}if((ring.t-=dt)<=0){ring=null;hideNote()}}
  if(!fon)return;callStep(dt);if(!fon)return;if((fonT-=dt)<0){fonT=.12;$('fonc').textContent=hhmm();if(fon.app=='map')fonMap();if(fon.app=='home'){const e=$('fonb').querySelector('.clk b');if(e)e.textContent=hhmm()}}}
/* 휴대폰을 든 손 */
const fonG=(()=>{const b=new Batch();b.box(0,-.085,0,.075,.16,.011,0x15171b);b.box(0,-.078,.006,.067,.146,.002,0x9fc4ff);return b.build()})();
function holdFon(b){const on=!!fon||shotM==2;if(!on){if(b.fm)b.fm.visible=false;return}if(!b.fm){b.fm=new T.Mesh(fonG,MAT.flat);b.fm.position.set(0,-.36,.045);b.fm.rotation.x=-1.250;b.eR.add(b.fm)}b.fm.visible=shotM!=2;if(fon){b.aR.rotation.x=-.62;b.aR.rotation.z=.16;b.eR.rotation.x=fon.call?-2.200:-1.300;if(b.gn)b.gn.visible=false}}
// 방향키로 고르고 Enter로 누른다
addEventListener('keydown',e=>{if(!fon||e.ctrlKey||e.metaKey||e.target.tagName=='INPUT'&&e.key!='Escape'&&e.key!='ArrowDown')return;const k=e.key,d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k];if(k=='Escape'||k=='Backspace'){e.preventDefault();e.stopImmediatePropagation();backFon();return}if(!d)return;e.preventDefault();e.stopImmediatePropagation();if(fon.app=='gram'&&igKey(k))return;const l=[...$('fon').querySelectorAll('button')].filter(b=>b.offsetParent),a=document.activeElement;if(!l.includes(a)){l[0]&&l[0].focus();return}const r=a.getBoundingClientRect(),cx=r.left+r.width/2,cy2=r.top+r.height/2;let b=null,bv=1e9;for(const q of l){if(q===a)continue;const s=q.getBoundingClientRect(),x=s.left+s.width/2-cx,y=s.top+s.height/2-cy2,f=x*d[0]+y*d[1],o=abs(x*d[1])+abs(y*d[0]);if(f<4)continue;const v=f+o*(d[1]?.6:3);if(v<bv){bv=v;b=q}}if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'});sfx.tick()}else if(d[1])($('fonb').querySelector('.gm')||$('fonb')).scrollTop+=d[1]*90},true);
addEventListener('keyup',e=>{if(fon&&e.code=='Space')e.preventDefault()},true);
$('fonbk').onclick=()=>{sfx.tick();backFon()};$('fonhm').onclick=()=>{sfx.tick();fon&&fon.app=='home'?closeFon():go2('home')};
