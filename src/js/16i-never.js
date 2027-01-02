/* ───────── NEVER 검색 ─────────
   휴대폰 앱. 게임 안의 명소, 역, 가게, 자동차, 인물을 실제로 찾아 주고, 나머지는 농담으로 답한다
   글은 아래 표에서 바꾼다. 앞의 숫자 k는 이야기 진행도라 그 전에는 나오지 않는다 */
IC.nev=['#08a94e','NEVER','M4 3h5l6 9V3h5v18h-5L9 12v9H4z'];
/* 인물: [k, 찾는 말, 인물표 이름, 직업, 소개, [[항목, 내용] …]] */
const NVP=[[0,'강도현 도현 quick_dohyun 나','강도현','퀵서비스 기사',()=>wanted?`현재 수배 ${wanted}단계. 이 검색 기록은 경찰도 봅니다.`:'배달을 늦게 한 적은 있어도 안 한 적은 없다고 한다.',[['별명','번개콜 꼴찌'],['팔로워',()=>igNum(igS().fo)+'명'],['빚',()=>S.debt?won(S.debt):'없음 (축하합니다)']]],
 [0,'사채업자 박실장 긍정대부','사채업자','긍정대부 실장','“고객님의 내일을 담보로 오늘을 드립니다.” 후기 전부 별 다섯 개, 전부 같은 날 작성.',[['취미','전화'],['특기','또 전화']]],
 [1,'최만석 치안감 경찰','최만석','한성경찰청 치안감','민생 치안의 상징. 단, 본인 민생이 가장 잘 챙겨진다는 평.',[['좌우명','증거는 만드는 것'],['차량','관용차 (세차 매일)']]],
 [2,'박태식 태식 세탁소','박태식','태식 세탁소 대표','옷은 안 받는 세탁소를 운영한다. 과거는 묻지 말 것.',[['전직','비공개'],['리뷰','별 1.2 “옷을 안 받아요”']]],
 [6,'제이 렉카방송 유튜버 jay','제이','인터넷 방송인','누적 정지 14회. 부계정으로 본계정의 근황을 보도하는 유일한 언론인.',[['구독자','정지 중'],['최근','부계 15호 준비']]],
 [8,'교주 구원의전당 사이비','교주','구원의 전당 대표','무소유를 가르치며 금색 승용차를 탄다.',[['계좌','프로필 참조'],['차량','황금 벤츠']]],
 [11,'이건우 회장 태성','이건우','기업인','연관 검색어를 지우는 데만 연 12억 원을 쓴다는 소문은 사실이 아니라고 회사 측이 12억 원을 들여 밝혔다.',[['차량','롤스로이스 팬텀'],['취미','눈높이 맞추기']]]];
/* 지식아웃: [찾는 말, 질문, 답, 답한 사람] */
const NVQ=[['빚 사채 이자 대출 2억','빚이 2억인데 어떻게 해야 하나요','저도 2억인데 같이 답변 기다려 봅니다. 채택해 주시면 내공으로 이자 내겠습니다.','물신 등급 · 파산전문가'],['여자친구 남자친구 연애 고백 이별 헤어 자니','전 여친이 새벽에 “자니?”라고 보냈어요','안녕하세요, 답변드립니다. 주무세요.','태양신 · 3번 이혼함'],['배고 밥 점심 저녁 메뉴 추천 뭐먹','오늘 점심 뭐 먹을까요','제육 아니면 돈가스입니다. 이건 추천이 아니라 헌법입니다.','식물신 · 김 부장'],['퇴사 회사 부장 월급','퇴사하고 싶은데 부장님이 이 글을 볼까요','내일 9시 회의실로 오세요.','익명 (부장)'],['로또 복권 번호 코인 떡상 주식','다음 주 로또 번호 알려 주세요','1, 2, 3, 4, 5, 6입니다. 안 맞으면 제 탓이 아니라 다음 주가 아닌 겁니다.','미래에서 옴'],['키 크는 다이어트 살 운동 헬스','하루 만에 10kg 빼는 법','체중계를 반대로 들고 서세요. 병원에서는 권하지 않습니다.','오운완 3년 차'],['숙제 수학 공부 시험 수능 과제','초등 3학년 문제인데 급해요 ㅠㅠ','초등 3학년 맞으신가요? 이거 공업수학인데요.','수학과 15학번'],['경찰 수배 도망 별','수배가 떴는데 어디로 가야 하나요','골목에 숨거나 수리점에서 도색하세요. 경찰서로 가시면 가장 빨리 끝납니다.','현직 아님'],['네비 내비 길 운전 면허 주차','장롱면허 10년인데 강남 운전 가능할까요','가능합니다. 돌아오는 게 문제입니다.','택시 30년'],['귀신 무서 꿈 해몽','돼지꿈을 꿨는데 돼지가 저를 혼냈어요','점심에 제육 드셨죠?','해몽박사'],['날씨 비 우산','우산을 안 가져왔는데 비가 와요','가져오면 안 옵니다. 내일부터 가져오세요.','기상청 아님']];
/* 사전: [낱말, 뜻, 보기] */
const NVD=[['판도라','절대 열지 말라는 상자를 기어이 여는 사람. 또는 그 상자.','“퀵인데요, 이거 열어 봐도 돼요?”'],['퀵서비스','물건보다 기사가 먼저 도착하는 일.','“5분 안에 갑니다.” (출발 전)'],['갓생','새벽 네 시에 일어나 갓생이라고 글을 올리고 다시 자는 것.','“오늘부터 갓생 산다.” 3일째 쓰는 중'],['무소유','남이 아무것도 갖지 않은 상태.','“무소유 하시고 저에게 보내세요.”'],['붕어빵','붕어가 들어 있지 않으나 아무도 항의하지 않는 음식.','“두바이 쫀득 붕어빵”'],['한성시','어느 나라의 수도와 아주 비슷하게 생긴 도시.','“한성은 만원이다.”'],['월세','월급이 잠시 들렀다 가는 곳.','“월세 냈더니 월초다.”'],['야근','저녁이 있는 삶. 단, 회사에.','“저녁 드시고 하세요.”'],['네이버','저희는 모르는 회사입니다. 초록색은 우연입니다.','“NEVER 말고 그거.”'],['구글','외래어. 구구절절한 글의 준말.',''],['제육','점심의 다른 말.','“오늘도 제육?” “오늘은 돈가스.”']];
/* 블로그: [제목, 본문] {q}는 검색어 */
const NVB=[['{q} 솔직 후기 (feat. 비 오는 날)','안녕하세요 이웃님들~^^ 오늘은 {q}에 대해 알아보았는데요! 결론부터 말씀드리면 저도 잘 모르겠습니다. 이상으로 {q}에 대해 알아보았습니다. 도움이 되셨다면 공감 꾹!'],['{q} 총정리, 이것만 보세요 (TOP 7)','많은 분들이 {q}에 대해 궁금해하시는데요. {q}란 {q}를 말합니다. 아래로 내리시면 {q}가 나옵니다. 조금만 더 내려 주세요.'],['[내돈내산] {q} 다녀왔어요♥','※ 이 글은 업체로부터 소정의 붕어빵을 제공받아 내 돈처럼 작성했습니다.'],['{q} 남편 직업 나이 키 학력 인스타','{q} 님의 남편은 아직 알려진 바가 없습니다. {q} 님의 키도 알려진 바가 없습니다. 사실 {q} 님이 사람인지도 확인되지 않았습니다.'],['{q} 안 가 본 사람이 쓰는 후기','사진은 다음에 올릴게요. (2019년에 쓴 글입니다)']];
/* 파워링크: [이름, 글, 누르면] */
const NVAD=[['긍정대부','무서류 무방문 무자비! 3분이면 내일이 사라집니다',()=>news('“고객님, 이미 저희 고객님이세요 ^^”')],['월천 김 대표','{q}로 월 천 버는 법, 지금 ₩990,000',()=>news('강의가 어제 마감됐다. 내일 또 마감된다')],['번개콜','{q}도 퀵으로 보내세요. 사람 빼고 다 됩니다',()=>go2('job')],['구원의 전당','{q} 때문에 힘드십니까? 헌금하시면 저희가 편안해집니다',()=>news('눌렀더니 계좌번호만 크게 나왔다')],['강 모 씨 전문 변호사','승소율 100% (1건 중 1건, 본인 사건)',()=>news('상담 예약이 3년 뒤까지 찼다')]];
/* 실시간 검색어: [k, 말] 진행에 따라 위에서부터 섞인다 */
const NVR=[[12,'이건우 롤스로이스'],[9,'교주'],[7,'제이 근황'],[5,'렉카'],[4,'떡상코인'],[3,'흰색 중형차'],[1,'강남 배달 기사'],[1,'최만석'],[0,'두바이 쫀득 붕어빵'],[0,'빌라 챌린지'],[0,'별마당도서관'],[0,'람보르기니'],[0,'점심 메뉴 추천'],[0,'퇴사'],[0,'남산서울타워'],[0,'갓생'],[0,'한성대학교'],[0,'로또 번호']];
const nvN=s=>s.toLowerCase().replace(/[\s·,.?!'"“”]/g,''),nvHis=[];let nvS=0;
const nvHot=()=>{const l=NVR.filter(r=>r[0]<=prog()).map(r=>r[1]);if(wanted)l.unshift('강남대로 추격전');if(rainT>.4)l.unshift('우산');if(igS().fo>=1000)l.splice(2,0,'퀵 기사 인별');return[...new Set(l)].slice(0,10)};
const nvGo=q=>{q=q.trim().slice(0,30);if(!q)return;const i=nvHis.indexOf(q);if(i>=0)nvHis.splice(i,1);nvHis.unshift(q);nvHis.length=min(nvHis.length,6);go2('nev',{q},fon.app=='nev'&&fon.arg&&fon.arg.q?1:0)};
const nvKm=(x,z)=>{const d=hypot(x-P.x,z-P.z)*4.3;return d<950?Math.round(d/10)*10+'m':(d/1000).toFixed(1)+'km'};
// 장소: 명소, 지하철역, 대학, 그리고 가까운 가게
const NVK=[[/주유|기름/,s=>s.i=='유','주유소'],[/수리|정비|도색|카센터/,s=>/수리/.test(s.txt||''),'자동차 수리점'],[/편의점|도시락|라면|맛집|밥|배고|점심|저녁|식당|포장마차/,s=>s.i=='식','먹을 곳'],[/집|아지트|숙소/,s=>s.i=='집','아지트'],[/주차/,0,'주차장'],[/화장실/,1,'화장실']];
function nvPlace(q){const o=[],add=(n,x,z,t)=>{if(!o.some(p=>p[0]==n))o.push([n,x,z,t])};for(const[r,f,n]of NVK)if(r.test(q)){if(f===1){const l=entL.slice().sort((a,b)=>hypot(a.x-P.x,a.z-P.z)-hypot(b.x-P.x,b.z-P.z))[0];if(l)add(stN(l.k)+' 화장실',l.x,l.z,'가장 가까운 지하철역. 휴지는 없을 수 있음');continue}(f?SHOPS.filter(s=>!s.hid&&f(s)):PKL).slice().sort((a,b)=>hypot(a.x-P.x,a.z-P.z)-hypot(b.x-P.x,b.z-P.z)).slice(0,3).forEach((s,i)=>add(`${n} ${i+1}`,s.x,s.z,typeof s.txt=='string'?s.txt:'가까운 순서'))}
 const L=[...LMK.map(l=>[l[0],l[1],l[2],'명소']),...entL.map(e=>[stN(e.k),e.x,e.z,'지하철역'])],s=nvN(q).replace(/(가는길|가는법|위치|어디|맛집|근처)$/,'');if(s.length>1)L.filter(l=>{const n=nvN(l[0]);return n.includes(s)||n.length>2&&s.includes(n)}).sort((a,b)=>abs(nvN(a[0]).length-s.length)-abs(nvN(b[0]).length-s.length)).slice(0,5).forEach(l=>add(...l));return o.slice(0,5)}
const nvCar=q=>{const s=nvN(q);if(s.length<2)return[];const h=[];for(const k in SPEC){const n=nvN(SPEC[k].n);if((n.includes(s)||s.includes(n))&&!h.some(c=>c.n==SPEC[k].n))h.push(SPEC[k])}return h.slice(0,3)};
// 더하기, 빼기, 곱하기, 나누기만 아는 계산기
function nvCalc(q){const t=q.replace(/\s|,/g,'').replace(/[x×]/gi,'*').replace(/÷/g,'/').replace(/=$/,'');if(!/^-?\d+(\.\d+)?([-+*/]\d+(\.\d+)?)+$/.test(t))return null;const T=t.match(/^-?\d+(\.\d+)?|[-+*/]|\d+(\.\d+)?/g),A=[+T[0]];for(let i=1;i<T.length;i+=2){const n=+T[i+1];if(T[i]=='*')A.push(A.pop()*n);else if(T[i]=='/')A.push(A.pop()/n);else A.push(T[i]=='-'?-n:n)}return A.reduce((a,b)=>a+b,0)}
// 자동 완성 후보
const nvAll=()=>[...LMK.map(l=>l[0]),...new Set(Object.values(SPEC).map(s=>s.n)),...NVP.filter(p=>p[0]<=prog()).map(p=>p[2]),...NVD.map(d=>d[0]),...entL.map(e=>stN(e.k)),'날씨','주유소','주차장','수리점','점심 메뉴 추천','화장실','로또 번호'];
const nvHint=v=>{const s=nvN(v);if(!s)return[];const a=[...new Set(nvAll())].filter(n=>nvN(n).includes(s));return a.sort((a,b)=>nvN(b).startsWith(s)-nvN(a).startsWith(s)||a.length-b.length).slice(0,5)};
function nvBar(b,q){const f=mel('div','nb'),i=mel('input'),l=mel('div','nh'),go=fb('ng','',()=>nvGo(i.value));i.type='search';i.value=q||'';i.placeholder='검색어를 입력하세요';i.setAttribute('aria-label','NEVER 검색');i.enterKeyHint='search';i.maxLength=30;go.setAttribute('aria-label','검색');go.append(svg(IGV.find));
 i.onkeydown=e=>{if(e.key=='Escape')return;e.stopPropagation();if(e.key=='Enter'&&!e.isComposing){e.preventDefault();nvGo(i.value)}};i.onkeyup=e=>e.stopPropagation();i.oninput=()=>{l.textContent='';for(const h of nvHint(i.value))l.append(fb('',h,()=>nvGo(h)))};f.append(i,go);b.append(f,l);return i}
const nvSec=(b,t,...c)=>{const s=mel('section','ns');if(t)s.append(mel('h4','',t));s.append(...c.filter(x=>x));b.append(s);return s};
const nvTx=(s,q)=>s.replaceAll('{q}',q),nvV=v=>typeof v=='function'?v():v;
function nvHome(m){m.append(mel('b','nl','NEVER'),mel('p','nc','절대 못 찾는 게 없다. 가끔 있다.'));nvBar(m);const c=mel('div','nq');for(const t of['날씨','주유소','점심 메뉴 추천','수리점','화장실'])c.append(fb('',t,()=>nvGo(t)));m.append(c);if(nvHis.length){const h=mel('div','nq');nvHis.forEach(t=>h.append(fb('',t,()=>nvGo(t))));nvSec(m,'최근 검색어',h)}
 const o=mel('ol','nr');nvHot().forEach((t,i)=>{const e=mel('li'),b=fb('','',()=>nvGo(t));b.append(mel('b','',i+1),mel('span','',t),mel('i','',['▲','NEW','–','▼'][(i*7+floor(tod))%4]));e.append(b);o.append(e)});nvSec(m,`실시간 급상승 검색어 (${hhmm()})`,o);
 const n=NEWS.filter(n=>n[0]<=prog()).slice(-3).reverse().map(n=>fb('nw',n[1],()=>go2('news')));nvSec(m,'뉴스 구독',...n,mel('p','nt','댓글 창은 평화를 위해 닫았습니다'))}
function nvFind(m,q){const s=nvN(q);nvBar(m,q);let hit=0;const t0=(.01+hs2(q.length,s.charCodeAt(0)||1)*.4).toFixed(2);
 const c=nvCalc(q);if(c!=null){hit++;nvSec(m,'계산기',mel('b','nx',isFinite(c)?String(+c.toFixed(6)):'0으로는 못 나눕니다'),mel('p','nt','암산하셨어도 됐습니다'))}
 if(/날씨|기온|우산|비오|비와/.test(s)){hit++;nvSec(m,'한성시 날씨',mel('b','nx',rainT>.4?'비':'맑음'),mel('p','',rainT>.4?'우산을 안 가져온 분들이 많아 비가 옵니다.':'우산을 가져오신 분들 덕분에 맑습니다.'),mel('p','nt',`체감: ${tod>19||tod<6?'이불 밖은 위험':'출근하기 아까운 날씨'}`))}
 if(/몇시|시간|시계/.test(s)){hit++;nvSec(m,'지금 시각',mel('b','nx',hhmm()),mel('p','nt','이자 내기 좋은 시간입니다'))}
 if(/^(never|네버)$/.test(s)){hit++;nvSec(m,'NEVER',mel('p','','NEVER에서 NEVER를 찾으셨습니다. 여기입니다. 이미 와 계십니다.'))}
 for(const p of NVP)if(p[0]<=prog()&&s.length>0&&(nvN(p[2])==s||s.length>1&&p[1].split(' ').some(w=>w==s||w.length>1&&s.includes(nvN(w))))){hit++;const h=mel('div','np'),d=mel('div');d.append(mel('b','',p[2]),mel('small','',p[3]));h.append(face(p[2]),d);const t=mel('dl');for(const[k,v]of p[5])t.append(mel('dt','',k),mel('dd','',nvV(v)));nvSec(m,'인물 정보',h,mel('p','',nvV(p[4])),t);break}
 const P0=nvPlace(q);if(P0.length){hit++;nvSec(m,'플레이스',...P0.map(([n,x,z,t])=>row(null,n,`${t} · ${nvKm(x,z)}`,()=>setWay(x,z,n),'길 안내')))}
 const C=nvCar(q);if(C.length){hit++;nvSec(m,'자동차',...C.map(c=>{const d=mel('div','nk');d.append(mel('b','',c.n),mel('p','',`최고 속도 ${Math.round(c.max*3.6)}km/h · 무게 ${(c.kg/1000).toFixed(1)}t · 길이 ${c.L.toFixed(1)}m`),mel('p','nt','오너 평점 4.9 (오너 본인 작성)'));return d}))}
 const D=NVD.find(d=>s.includes(nvN(d[0])));if(D){hit++;const e=nvSec(m,'어학사전',mel('b','',D[0]),mel('p','',D[1]));if(D[2])e.append(mel('p','nt','보기) '+D[2]))}
 const Q=NVQ.find(k=>k[0].split(' ').some(w=>s.includes(w)))||(hit?null:['',`${q} 아시는 분 계신가요`,'저도 궁금해서 들어왔습니다. 답변은 아니지만 내공 냠냠.','내공 사냥꾼']);if(Q&&Q[0])hit++;if(Q){nvSec(m,'지식아웃',mel('b','','Q. '+Q[1]),mel('p','','A. '+Q[2]),mel('p','nt',Q[3]))}
 const A=NVAD[(s.charCodeAt(0)+s.length)%NVAD.length],A2=NVAD[(s.charCodeAt(0)+s.length+2)%NVAD.length];nvSec(m,'파워링크 (광고)',...[A,A2].map(a=>row(null,a[0],nvTx(a[1],q),a[2],'광고')));
 const k=(s.length*3+s.charCodeAt(0))%NVB.length,bl=[NVB[k],NVB[(k+2)%NVB.length]].map(b=>{const d=mel('div','nk');d.append(mel('b','',nvTx(b[0],q)),mel('p','',nvTx(b[1],q)));return d});nvSec(m,'블로그',...bl);
 const g=IGP.find(p=>p[1]<=prog()&&nvN(p[4]+p[5]+p[2]).includes(s)&&s.length>1);if(g)nvSec(m,IGN,row(null,g[2],g[5],()=>go2('gram',{t:'post',id:g[0]}),'보기'));
 if(!hit){const h=nvHot()[floor(hs2(s.length,7)*5)],e=mel('section','ns no0');e.append(mel('b','',`‘${q}’에 대한 정확한 결과는 NEVER 없습니다.`),fb('',`혹시 ‘${h}’을(를) 찾으셨나요? 찾으신 걸로 하겠습니다.`,()=>nvGo(h)));m.insertBefore(e,m.children[2])}
 const r=mel('div','nq');[`${q} 가격`,`${q} 환불`,nvHot()[nvS++%5]].forEach(t=>r.append(fb('',t,()=>nvGo(t))));nvSec(m,'연관 검색어',r);m.append(mel('p','nt',`결과를 ${t0}초 만에 찾았습니다. 쓸모는 보장하지 않습니다.`))}
APP.nev={t:'NEVER',f(b,a){igLoad();if(a&&a.q)nvFind(b,a.q);else nvHome(b)}};
