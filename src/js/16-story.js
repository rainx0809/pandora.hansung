/* ───────── 임무 ───────── */
/* ═════ 등장인물: 이름, 겉모습(옷 s, 바지 p, 머리 h …)을 여기서 바꿉니다 ═════ */
const CAST={
  '강도현':L_ME,
  '박태식':{m:['mb','H1',{h:0x3b3836}],s:0x6b4a2e,p:0x2b2b2e,h:0x3b3a3a,beard:0x3b3a3a,tie:1},
  '제이':{m:['fe','H4',{h:0x9a7a4a,hs:1}],s:0x6a3fb0,p:0x1f2126,h:0xe6d28a,headset:1,long:1},
  '이건우':{m:['mh','H3',{h:0x8d8d8d,gl:1,c:0x1b1c20,a:0x1b1c20,p:0x1b1c20}],s:0x17181c,p:0x17181c,h:0xd8d8d8,tie:2,glasses:1},
  '최만석':{m:['mh','H1',{cap:0x1d2b52,cb:0x10131a,h:0x3a3a3a}],s:0x1d2b52,p:0x1a2440,h:0x222222,cap:0x1d2b52,tie:2,big:1},
  '교주':{m:['mi','H1',{p:0xe8e2d0,gl:1}],s:0xf6f0dc,p:0xf6f0dc,h:0x1a1a1a,long:1,tie:2,glasses:1},
  '피 흘리는 남자':{m:['mc','H3',{c:0x5a2a2a}],s:0x2a2d33,p:0x2a2d33,h:0x1a1614,tie:1},
  '사채업자':{m:['mf','H1',{c:0xa03440,a:0xa03440}],s:0xb03a48,p:0x222222,h:0x0f0d0c,big:1,tie:2},
  '구도심 보스':{m:['mb','H2',{c:0x23402f,a:0x23402f}],s:0x23402f,p:0x111111,h:0x111111,big:1,tie:2,beard:0x111111},
  '렉카 기사':{m:['mv','H3',{cap:0xc23a2c}],s:0xe8b52c,p:0x34373c,h:0x2a2320,cap:0xd6432f},
  '용병대장':{m:['mg','H1',{c:0x22252b,a:0x22252b,cap:0x15171a}],s:0x30343a,p:0x24272c,h:0x15110f,vest:0x15171a,cap:0x15171a,big:1},
  '뉴스 앵커':{m:['fg','H6',{c:0x2f5fa8,a:0x2f5fa8}],s:0x2f5fa8,p:0x222222,h:0x1a1412,long:1}};
const L_GANG=[{s:0x3a2a55,p:0x141416,h:0x0b0a0a,tie:2,big:1,m:['mh','H1',{c:0x34264e,a:0x34264e}]},{s:0x7a2b2b,p:0x1c1c1f,h:0x1a1412,m:['mf','H3',{c:0x7a2b2b,a:0x7a2b2b}]},{s:0x26323f,p:0x141416,h:0x2b211c,m:['mg','H2',{c:0x26323f,a:0x26323f}]}],L_MERC=[CAST['용병대장'],{s:0x3b4038,p:0x2a2d28,h:0x111111,m:['mg','H2',{c:0x3b4038,a:0x3b4038,cap:0x2a2d28}]}],L_CULT=[{s:0xf0ead2,p:0xe5dcc0,h:0x2a201a,m:['mi','H3',{p:0xe5dcc0}]},{s:0xe8dfb8,p:0xe5dcc0,h:0x111111,long:1,m:['ff','H5',{c:0xf0ead2,a:0xf0ead2,p:0xe5dcc0}]}];

/* ═════ 장소 ═════ */
const Q=(a,b,t,s=1)=>rd(a,b,t,s);
const PL={start:Q('ssa','nhn',.3),pick:Q('snn','gnm',.5),chg:Q('jgk','euc',.4),office:Q('eu3','cmr',.5),river:Q('ynr','wss',.5,-1),hq:Q('srk','ydp',.5,-1),tow:Q('ahn','snX',.5),ac1:Q('hdi','hjg',.4),ac2:Q('gdk','mpn',.5),jay:Q('hdi','sac',.75),pub:Q('gnm','yks',.5),port:Q('hjg','prt',.86),song:Q('prt','sdo',.9,-1),cult:Q('gjj','clt',.88),fence:Q('ttk','sgs',.5),yong:Q('smk','nsp',.5),tw:Q('jsd','jsl',.55),north:Q('jsn','gby',.4),land:Q('srg','sms',.5),nam:Q('nst','nto',.96),out:Q('hgs','djs',.6)};
const TWR=LMK.find(l=>l[0]=='롯데월드타워'),NM={v:'운동회 승합차'};

/* ═════ 이야기: 임무 이름, 대사, 보상을 여기서 바꿉니다 ═════
   cut 컷신 · get 탈것 · go 이동 · fight 전투 · loot 챙기기 · ram 들이받기 · race 경주 · shake 추격 따돌리기 · lose 수배 풀기 · hack 미니게임 · warp 실내 이동 · fly 헬기 · choice 선택 */
const D='강도현',TS='박태식',J='제이',LG='이건우',CM='최만석';
const MIS=[
{act:'프롤로그',n:'비 오는 날의 퀵서비스',at:PL.start,pay:3000000,tod:23,rain:1,steps:[
  {cut:[[D,'코인으로 날린 돈 2억. 남은 건 오토바이 한 대랑 배달 앱 알림음뿐.'],[D,'어? 강남에서 인천항, 긴급 퀵. 수수료가… 삼백만 원?'],[D,'이건 무조건 함정이거나, 무조건 인생 역전이다.']]},
  {t:'get',v:'cub',p:PL.start.c,h:PL.start.h,txt:'시내백 오토바이를 타세요'},
  {t:'go',p:PL.pick.c,txt:'강남역 근처에서 물건을 받으세요'},
  {cut:[['피 흘리는 남자','…퀵이지? 이 가방, 인천항. 절대 열지 마.'],[D,'저기요, 피 나시는데요. 병원부터 가셔야…'],['피 흘리는 남자','뒤 보지 말고 그냥 달려!'],[D,'뒤에 뭐가 있길… 총? 한국에서 총이요?!']]},
  {t:'go',p:PL.chg.c,hunt:2,ck:1,txt:'검은 승합차를 피해 한강을 건너 청계천으로 도망치세요',say:[[D,'수수료 삼백으로는 턱도 없잖아 이거!'],[D,'좁은 길로 가면 저 덩치는 못 따라온다.']]},
  {t:'shake',txt:'괴한들을 완전히 따돌리세요',hunt:2},
  {cut:[[D,'헉… 헉… 살았다. 도대체 뭐가 들었길래.'],[D,'돈다발. 그리고 USB 하나. 이름표가… 판도라?'],[D,'비자금 장부, 협박 영상, 국회의원, 연예인, 경찰 윗선까지… 이거 열면 안 되는 거 맞네.']]}]},
{act:'1막 밑바닥의 동맹',n:'흥신소의 전직 형사',at:PL.chg,pay:500000,tod:9,steps:[
  {cut:[[D,'뉴스에 내 얼굴이 왜 나와. 살인 용의자? 내가?'],[D,'경찰도 쫓고, 조폭도 쫓고. 일단 숨을 데부터.']]},
  {t:'lose',heat:2.4,txt:'경찰을 따돌리세요'},
  {t:'go',p:PL.office.p,foot:1,any:1,txt:'을지로 골목의 흥신소로 숨으세요'},
  {cut:[[TS,'문 닫았어. 불륜 조사는 다음 주에 와.'],[D,'아저씨, 저 좀 숨겨 주세요. 이 USB 때문에 죽게 생겼어요.'],[TS,'요즘 애들은 영업도 신박하게… 잠깐. 맨 위에 이 이름, 최만석?'],[TS,'내가 덮으라는 사건 안 덮었다고 내 옷을 벗긴 놈이야. 지금 한성시 경찰청장 자리를 노리고 있지.'],[D,'그럼… 숨겨 주시는 거예요?'],[TS,'아니. 같이 물어뜯자는 거지. 앉아, 꼬마.']]}]},
{act:'1막 밑바닥의 동맹',n:'과학 5호기의 질주',at:PL.office,pay:5000000,tod:15,crew:[TS],steps:[
  {cut:[[TS,'타. 과학 5호기다. 이 차가 지나가면 다들 알아서 비켜.'],[D,'…사고 날까 봐 피하는 거 아니에요?'],[TS,'그게 과학이지. 네 빚 문서 실은 사채업자 수금차가 종로에 떴다.']]},
  {t:'get',v:'k5',p:PL.office.c,h:PL.office.h,txt:'과학 5호기에 타세요'},
  {t:'ram',v:'boss',at:['jr3','jr5'],hp:62,ck:1,txt:'사채업자의 수금차를 들이받아 세우세요',say:[['사채업자','어떤 놈이야! 이거 할부 차야!']]},
  {t:'loot',ram:1,n:1,txt:'차에서 내려 빚 문서를 챙기세요'},
  {t:'go',p:PL.river.c,txt:'한강 둔치로 가서 문서를 태우세요',heat:1.4},
  {cut:[[D,'이억이 이렇게 잘 탈 줄이야.'],[TS,'잘 봐 둬. 네 인생에서 제일 비싼 불멍이다.'],[D,'태식 아저씨, 고구마 있어요?']]},{fn:()=>{S.debt=0;news('빚 2억이 사라졌다')}}]},
{act:'1막 밑바닥의 동맹',n:'인천항 밀수 작전',at:PL.office,pay:4000000,tod:1,crew:[TS],steps:[
  {cut:[[TS,'저쪽은 총이 있고 우리는 입만 있어. 오늘 인천항에서 밀수 총기가 나간다.'],[D,'그걸 저희가요?'],[TS,'신고하면 최만석이 먼저 듣는다. 우리가 압수하는 거야. 비공식으로.']]},
  {t:'go',p:PL.port.c,any:1,txt:'인천항 컨테이너 터미널로 가세요'},
  {t:'loot',pts:LOC.port.loot,guards:LOC.port.guard,look:L_GANG,ck:1,txt:'들키지 말고 무기 상자를 챙기세요',say:[[TS,'시야에 오래 걸리면 들킨다. 컨테이너 뒤로 붙어.']]},
  {fn:()=>{S.gun=1;P.wpn=1;news(touch?'권총 획득. 주먹 버튼으로 쏘고 무기 버튼으로 바꾼다':'권총 획득. 클릭이나 F로 쏘고 1, 2로 바꾼다')}},
  {t:'fight',p:LOC.port.c,n:5,gun:2,look:L_GANG,txt:'몰려온 밀수 조직을 제압하세요',say:[['밀수꾼','저 상자 우리 거야!'],[TS,'쏴! 아니 나 말고 저쪽!']]},
  {t:'lose',heat:2.3,txt:'항구를 빠져나가 경찰을 따돌리세요'}],end:[[TS,'초범치고는 손이 덜 떨리네.'],[D,'지금 온몸이 떨리는데요.']]},
{act:'1막 밑바닥의 동맹',n:'렉카 전쟁',at:PL.tow,pay:6000000,tod:11,crew:[TS],steps:[
  {cut:[[TS,'최만석 운전기사가 사고를 냈다. 블랙박스에 거래 장면이 찍혔어.'],[D,'그럼 경찰이 가져가겠네요?'],[TS,'아니. 이 바닥은 렉카가 제일 빨라. 그러니까 우리가 렉카다.']]},
  {t:'get',v:'tow',p:PL.tow.c,h:PL.tow.h,txt:'견인차에 타세요'},
  {t:'race',p:PL.ac1.c,ck:1,txt:'경쟁 렉카보다 먼저 홍대 사고 현장에 도착하세요',say:[['렉카 기사','형씨, 여기 우리 구역이야!']]},
  {t:'race',p:PL.ac2.c,ck:1,txt:'이번엔 마포! 진짜 사고 차량으로 가세요',say:[[D,'차종이 달라요! 이 차 아니에요!'],['렉카 기사','역주행은 기본 소양이지!']]},
  {t:'ram',v:'tow',at:['gdk','hyc'],hp:70,txt:'블랙박스를 빼돌린 경쟁 렉카를 세우세요',say:[['렉카 기사','보험사 부르셨어요? 제가 보험삽니다!']]},
  {t:'loot',ram:1,n:1,txt:'블랙박스를 챙기세요'}],end:[[TS,'견인비 청구서는 최만석 앞으로 달아 놔.']]},
{act:'1막 밑바닥의 동맹',n:'폐업한 PC방',at:PL.hq,pay:8000000,tod:21,crew:[TS],steps:[
  {cut:[[TS,'이 구역 보스가 네 목에 현상금을 걸었어.'],[D,'얼만데요?'],[TS,'…듣지 마. 자존심 상한다.']]},
  {t:'fight',p:PL.hq.p,n:6,gun:3,look:L_GANG,ck:1,txt:'구도심 조직을 제압하세요'},
  {t:'fight',p:PL.hq.p,n:4,gun:2,look:L_GANG,boss:'구도심 보스',ck:1,txt:'보스를 쓰러뜨리세요',say:[['구도심 보스','PC방 사장도 못 버틴 자리를 너희가?']]},
  {cut:[[D,'지하에 폐업한 PC방이 통째로 있네요. 라면 자판기도 살아 있고.'],[TS,'오늘부터 여기가 아지트다. USB 꽂아 봐.'],[D,'암호가… 열 번 틀리면 지워진대요. 아홉 번 틀렸어요.'],[TS,'너 혼자 몇 번을 한 거야?!']]}],end:[[TS,'컴퓨터 잘하는 놈이 필요해. 그것도 아주 막돼먹은 놈으로.']]},
{act:'2막 강남의 밤과 검은 돈',n:'퇴출된 렉카 방송인',at:PL.jay,pay:5000000,tod:20,crew:[TS],steps:[
  {cut:[[J,'안녕하세요 여러분, 떠벌티비에서 영구 정지당한 제이입니다!'],[D,'지금 카메라도 없는데 누구한테 말하는 거예요?'],[J,'습관이에요. 근데 저 뒤에 저분들, 제 구독자는 아닌 것 같죠?']]},
  {t:'fight',p:PL.jay.p,n:5,gun:1,look:L_GANG,ck:1,txt:'제이를 노리는 채권자들을 막으세요'},
  {t:'get',v:'k5',p:PL.jay.c,h:PL.jay.h,txt:'제이를 태우고 5호기에 타세요'},
  {t:'go',p:PL.hq.c,hunt:2,join:J,ck:1,txt:'추격을 뚫고 아지트로 가세요',say:[[J,'와 이거 조회수 각인데. 아, 채널이 없지.']]},
  {cut:[[TS,'백만 방송인에, 태성그룹 회장의 숨겨 둔 아들이라.'],[J,'버려 둔 아들이죠. 정확히 해 주세요.'],[J,'암호는 풀 수 있어요. 대신 장비값이 좀 들어요. 한… 몇십억?'],[D,'운전은 내가, 총은 아저씨가, 사고는 네가 치는 거지?'],[J,'완벽한 분업이네요.']]}]},
{act:'2막 강남의 밤과 검은 돈',n:'가짜 코인, 진짜 떡상',at:PL.pub,pay:0,tod:23,crew:[TS,J],steps:[
  {cut:[[J,'떡상코인. 백서는 떡볶이 레시피고 개발자는 저 혼자예요.'],[D,'나 코인으로 이억 날린 사람인데.'],[J,'이번엔 형이 날리는 쪽이 아니라 띄우는 쪽이에요. 꼭대기에서 파세요.']]},
  {t:'hack',kind:'coin',ck:1,txt:'최고점에서 파세요'},
  {cut:[[J,'환전은 이 홀덤펍 금고에 있어요. 현금으로.'],[TS,'들어가면 말은 내가 한다. 너희는 가방만 채워.']]},
  {t:'warp',p:LOC.pub.in,h:LOC.pub.h},
  {t:'loot',pts:LOC.pub.loot,guards:LOC.pub.guard,look:L_GANG,ck:1,txt:'경비의 눈을 피해 현금을 쓸어 담으세요',each:12000000},
  {t:'fight',p:LOC.pub.c,n:4,gun:2,look:L_GANG,tight:1,txt:'달려온 경비를 제압하세요'},
  {t:'warp',p:PL.pub.p,h:PL.pub.h},
  {t:'lose',heat:3.2,ck:1,txt:'강남을 빠져나가 경찰을 따돌리세요',say:[[D,'가방이 무거워서 못 뛰겠어! 이런 고민 처음이야!']]}],end:[[J,'떡상코인, 방금 영 원 됐어요. 완벽한 마무리죠.']]},
{act:'2막 강남의 밤과 검은 돈',n:'사이비의 성지',at:PL.fence,pay:20000000,tod:5,crew:[TS,J],steps:[
  {cut:[[TS,'태성그룹 비자금이 산속 구원의 전당으로 들어간다. 헌금이라는 이름으로.'],[J,'교주 차가 황금 벤츠 SL 65예요. 무소유를 가르치는 분인데.']]},
  {t:'go',p:PL.cult.c,any:1,txt:'산속 구원의 전당으로 가세요'},
  {t:'loot',pts:LOC.cult.loot,guards:LOC.cult.guard,look:L_CULT,ck:1,txt:'신도들을 피해 헌금 금고를 터세요',each:15000000},
  {t:'get',v:'super',p:LOC.cult.car,h:LOC.cult.carH,txt:'교주의 황금 벤츠 SL 65를 훔치세요',say:[['교주','그건 신께 바친 차다! 보험도 안 들었단 말이다!']]},
  {t:'go',p:PL.fence.c,hunt:3,keep:25,ck:1,txt:'광신도를 따돌리고 성수동 장물아비에게 넘기세요'}],end:[[D,'시트에 온열 기능이 있어. 나 이 종교 믿을까 봐.']]},
{act:'2막 강남의 밤과 검은 돈',n:'송도 유령 도시',at:PL.port,pay:30000000,tod:18,crew:[TS,J],steps:[
  {cut:[[J,'태성그룹 서버가 분양 안 된 송도 아파트에 있어요. 거기 가야 암호 열쇠를 얻어요.'],[TS,'빈집 수백 채에 경비가 백 명이라. 냄새가 나는데.']]},
  {t:'go',p:PL.song.c,any:1,txt:'송도 유령 단지로 가세요'},
  {t:'fight',p:LOC.song.c,n:6,gun:3,look:L_GANG,ck:1,wide:1,txt:'1차: 용역 경호원을 제압하세요'},
  {t:'fight',p:LOC.song.c,n:7,gun:5,look:L_MERC,ck:1,wide:1,txt:'2차: 경찰특공대를 막아 내세요',say:[[TS,'특공대다! 최만석이 직접 보냈어!'],[J,'업로드 칠십 퍼센트! 조금만 버텨요!']]},
  {t:'hack',kind:'code',ck:1,txt:'서버에서 암호 열쇠를 빼내세요'},
  {t:'lose',heat:4.2,ck:1,txt:'포위망을 뚫고 달아나세요'}],end:[[D,'제이, 아까 누구랑 통화한 거야?'],[J,'…어, 엄마요.']]},
{act:'2막 강남의 밤과 검은 돈',n:'배신',at:PL.hq,pay:0,tod:2,rain:1,crew:[TS],steps:[
  {cut:[[TS,'암호가 풀렸다고? 그런데 제이는 어디 갔어.'],[D,'메시지가 와 있어요. 미안하대요.'],[J,'(전화) 회장님, 원본은 가져왔어요. 이제… 아들로 봐 주시는 거죠?'],[LG,'(전화) 위치는?'],[TS,'엎드려!']]},
  {t:'fight',p:PL.hq.p,n:8,gun:6,look:L_MERC,boss:'용병대장',ck:1,txt:'아지트를 덮친 용병을 막으세요',say:[['용병대장','회장님 지시다. 흔적 남기지 마.']]},
  {cut:[[TS,'윽… 괜찮아. 스친 거야. 배를 스쳐서 그렇지.'],[D,'말하지 마요! 병원 가요!']]},
  {t:'get',v:'k5',p:PL.hq.c,h:PL.hq.h,txt:'태식을 태우세요'},
  {t:'go',p:SP.hosp.c,tm:9,keep:35,hunt:1,ck:1,txt:'늦기 전에 병원으로! 차를 험하게 몰지 마세요',say:[[TS,'5호기에… 피 묻히면… 세차비 청구한다…']]}],end:[[TS,'(병실) 그 녀석, 눈빛이 울고 있더라.'],[D,'다음에 보면 저도 울려 줄 거예요.']]},
{act:'3막 한성 타워의 주인',n:'버려진 패',at:PL.river,pay:0,tod:4,rain:1,crew:[TS],steps:[
  {cut:[[LG,'(회상) 넌 그냥 써먹고 버릴 패였어. 치워.'],[J,'…형. 아저씨. 저 갈 데가 여기밖에 없어요.'],[D,'너 때문에 아저씨가 죽을 뻔했어.'],[J,'알아요. 때려도 돼요. 근데 이거부터 봐요. 진짜 원본은 회장 펜트하우스 금고에 있어요.'],[TS,'무기명 채권 오천억이랑 같이 말이지.'],[D,'도망칠 데도 없잖아요. 그럼 제일 높은 데를 털죠.']]},
  {t:'choice',key:'rt',who:TS,q:'한성 스카이타워 123층. 어떻게 들어갈래?',o:[['A','헬기를 훔쳐 옥상으로 내려친다'],['B','청소부로 위장해 지하로 스며든다']]},
  {cut:[[J,'좋아요. 제가 보안망을 잡고, 아저씨가 화력, 형이 운전.'],[TS,'살아서 나오면 해장국은 내가 산다.']]}]},
{act:'3막 한성 타워의 주인',n:'한성 스카이타워',at:PL.yong,pay:0,tod:22,crew:[TS,J],steps:[
  {if:()=>S.rt!='B',t:'fight',p:LOC.pad,n:4,gun:3,look:L_MERC,ck:1,txt:'용산 헬기장의 경비를 제압하세요'},
  {if:()=>S.rt!='B',t:'get',v:'heli',p:LOC.pad,h:1.6,txt:'헬기에 타세요'},
  {if:()=>S.rt!='B',t:'fly',p:[TWR[1],TWR[2]],y:326,ck:1,txt:touch?'한성 스카이타워 옥상으로! 점프 버튼 상승, 달리기 버튼 하강':'한성 스카이타워 옥상으로! Space 상승, Shift 하강',say:[[TS,'너 헬기 면허 있어?'],[D,'배달 앱에 헬기는 없던데요.']]},
  {if:()=>S.rt!='B',cut:[[D,'꽉 잡아요! 유리창 깹니다!'],[J,'이거 진짜 조회수 천만 각인데!!']]},
  {if:()=>S.rt=='B',t:'go',p:PL.tw.c,any:1,txt:'잠실 한성 스카이타워로 가세요'},
  {if:()=>S.rt=='B',cut:[[TS,'청소부 셋이 총을 숨기고 대걸레를 드는 날이 올 줄이야.'],[J,'명찰에 이름 뭐라고 쓸까요?'],[D,'먼지. 털러 왔으니까.']]},
  {if:()=>S.rt=='B',t:'hack',kind:'code',ck:1,txt:'귀빈용 승강기를 해킹하세요'},
  {t:'warp',p:LOC.pent.in,h:LOC.pent.h},
  {t:'fight',p:LOC.pent.c,n:6,gun:5,look:L_MERC,boss:'용병대장',tight:1,ck:1,txt:'펜트하우스 경호대를 뚫으세요',say:[[LG,'여기까지 올라온 배달은 처음이군.']]},
  {t:'hack',kind:'code',hard:1,ck:1,txt:'회장의 비밀 금고를 여세요'},
  {cut:[[J,'열렸다. 무기명 채권 오천억. 그리고… 원본.'],[LG,'제이. 그걸 두고 오면 이번엔 진짜 아들로…'],[J,'회장님. 저 이제 구독 취소할게요.'],[TS,'감동은 나중에! 전 경찰 병력이 온다!']]},
  {t:'warp',p:PL.tw.p,h:PL.tw.h},
  {t:'get',v:'k5',p:PL.tw.c,h:PL.tw.h,ck:1,txt:'마지막 질주다. 과학 5호기에 타세요'},
  {t:'go',p:PL.north.c,heat:5.4,ck:1,txt:'잠실대교를 건너 강북으로 탈출하세요',say:[['경찰 무전','장갑차, 헬기, 전부 투입! 저 흰색 5호기 잡아!'],[TS,'봤지? 다들 비키잖아. 과학이라니까!']]},
  {cut:[[D,'…따돌렸다. 오천억이랑 원본이 전부 우리 손에 있어.'],[TS,'자, 운전대는 네가 잡았다. 어디로 갈 거냐.']]}]},
{act:'결말',n:'마지막 배달',at:PL.north,pay:0,tod:23,crew:[TS,J],steps:[
  {t:'choice',key:'fin',who:D,q:'가방 하나, 갈림길 셋.',o:[['A','돈을 혼자 챙긴다. 두 사람은 경찰에 넘긴다'],['B','셋이 함께 인천항으로 떠난다'],['C','돈을 버리고 원본을 온 도시에 뿌린다']]},
  {t:'get',v:'k5',p:PL.north.c,h:PL.north.h,ck:1,txt:'과학 5호기에 타세요'},
  {if:()=>S.fin=='A',solo:1,t:'go',p:PL.land.c,ck:1,txt:'혼자 강남으로 가세요',say:[[D,'…미안. 근데 나, 다시는 가난하기 싫어.'],[TS,'(전화) 도현아. 사이렌 소리가 왜 우리 쪽으로 오냐.']]},
  {if:()=>S.fin=='A',cut:[['뉴스 앵커','강도 혐의로 박 모 씨와 이 모 씨가 검거됐습니다. 한편 청년 사업가 강 모 대표는 강남 빌딩 세 채를 매입해…'],['뉴스 앵커','최만석 신임 경찰청장은 정의로운 도시를 약속했습니다.'],[D,'대표님이라고 불러. 배달은 이제 안 해.'],[D,'…비 오는 날엔 가끔 오토바이 소리가 들린다.']]},
  {if:()=>S.fin=='A',t:'end',k:'A',title:'서울의 늑대'},
  {if:()=>S.fin=='B',t:'go',p:PL.port.c,hunt:3,ck:1,txt:'인천항으로 달리세요. 밀항선이 기다린다'},
  {if:()=>S.fin=='B',t:'fight',p:LOC.port.c,n:8,gun:6,look:L_MERC,boss:'용병대장',ck:1,txt:'이건우의 마지막 병력을 막으세요',say:[[LG,'내 돈 가지고 어디를 가나.']]},
  {if:()=>S.fin=='B',cut:[[TS,'배 떠난다. 너희 먼저 타.'],[D,'아저씨는요?'],[TS,'누가 여기서 문은 닫아야지. 형사는 원래 마지막에 나가는 거야.'],[J,'아저씨!'],[TS,'5호기 키 가져가. 세차 자주 하고.'],[D,'(배 위에서, 항구의 불빛이 오래도록 꺼지지 않았다.)']]},
  {if:()=>S.fin=='B',t:'end',k:'B',title:'영원한 도주'},
  {if:()=>S.fin=='C',t:'go',p:PL.nam.c,heat:3.2,ck:1,txt:'남산 송신탑으로 올라가세요',say:[[J,'송신탑이면 도시 전체 화면을 잡을 수 있어요!'],[D,'오천억보다 비싼 생방송이네.']]},
  {if:()=>S.fin=='C',t:'hack',kind:'code',hard:1,ck:1,txt:'송신탑을 장악해 원본을 내보내세요'},
  {if:()=>S.fin=='C',fn:()=>{paintSigns(['속보','판도라 공개','생방송 중','전부 진짜','최만석','이건우','비자금 원본','공유하기']);heat=wanted=0}},
  {if:()=>S.fin=='C',cut:[[J,'안녕하세요 여러분, 제이입니다. 오늘은 광고 없이 갑니다.'],['뉴스 앵커','속보입니다! 지금 보시는 화면은… 어, 저희 사장님도 나오네요?'],[CM,'이, 이건 합성이야! 딥페이크라고!'],[J,'원본 검증 링크는 설명란에 있습니다.'],[TS,'하하. 십 년 묵은 체증이 내려가네.']]},
  {if:()=>S.fin=='C',t:'go',p:PL.out.c,ck:1,txt:'낡은 5호기로 유유히 도시를 빠져나가세요',say:[['라디오','이건우 회장과 최만석 청장이 동시에 체포됐습니다.'],['라디오','현장에서는 흰색 중형차가 목격됐으나, 모두가 알아서 비켜 줬다고 합니다.'],[D,'우리 이제 돈 없는데 어떡해요?'],[TS,'배달 앱 켜. 해장국값은 벌어야지.']]},
  {if:()=>S.fin=='C',t:'end',k:'C',title:'라이브 스트리밍'}]}];

/* ═════ 진행 장치 ═════ */
let mis=null,job=null,use=null,cutQ=null,crew=[],rain=0,rainT=0,shotT=0;
// 날씨: c 구름, f 안개, s 눈 (0에서 1). gloom은 햇빛이 가려진 정도
const wxC={c:0,f:0,s:0};let gloom=0;
const target=()=>{if(way&&way.u)return way;if(mis)return mis.tg||way;if(job)return job.p;if(ev)return ev.tg;if(way)return way;const m=MIS[S.mi];return m?m.at.p:null};
const markG=new T.CylinderGeometry(2.6,2.6,3.2,28,1,true),markM=new T.MeshBasicMaterial({color:0xe23a2e,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false,fog:false}),mark=new T.Mesh(markG,markM);
const arrow=new T.Mesh(new T.ConeGeometry(1,1.8,4),new T.MeshBasicMaterial({color:0xffc257,fog:false}));arrow.rotation.x=PI;scene.add(mark,arrow);
const boxG=(()=>{const b=new Batch();b.box(0,0,0,.9,.55,.6,0x3c4a35);b.box(0,.55,0,.94,.1,.64,0x2b3626);b.box(0,.25,.31,.2,.16,.04,0xd9b35c);return b.build()})();
// 얼굴 사진: 게임 속 인물을 그대로 찍는다
const pics={};function portrait(w){const l=CAST[w];if(!l)return null;if(pics[w])return pics[w];const sc=new T.Scene(),b=mkBody(l,2);scene.remove(b.g);b.aL.rotation.z=.1;b.aR.rotation.z=-.1;sc.add(b.g,new T.HemisphereLight(0xffffff,0x887766,1.1));const d=new T.DirectionalLight(0xffe2c0,1.6);d.position.set(1.5,2.5,3);sc.add(d);const cm=new T.PerspectiveCamera(24,1,.1,10);cm.position.set(.35,1.62,1.95);cm.lookAt(0,1.5,0);
  const N=224,rt=new T.WebGLRenderTarget(N,N),px=new Uint8Array(N*N*4),old=ren.getClearColor(new T.Color()),oa=ren.getClearAlpha();ren.setClearColor(0x232a38,1);ren.setRenderTarget(rt);ren.clear();ren.render(sc,cm);ren.readRenderTargetPixels(rt,0,0,N,N,px);ren.setRenderTarget(null);ren.setClearColor(old,oa);rt.dispose();
  return pics[w]=cv(N,N,g=>{const im=g.createImageData(N,N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(x+y*N)*4,j=(x+(N-1-y)*N)*4;for(let k=0;k<3;k++)im.data[i+k]=255*(px[j+k]/255)**.4545;im.data[i+3]=255}g.putImageData(im,0,0)}).toDataURL()}
// 컷신과 선택지
function cut(lines,cb,ch){cutQ={l:lines.slice(),cb,ch};for(const k in K)K[k]=false;$('cut').hidden=false;$('hud').classList.add('dim');$('touch').hidden=true;if(document.pointerLockElement)document.exitPointerLock();stage(lines);film(opt.cin);showCut()}
function showCut(){const q=cutQ,l=q.l[0],w=l?l[0]:q.ch.who,t=l?l[1]:q.ch.q,p=portrait(w);shot(w,l?t:'');const see=opt.cin&&stg&&stg.a.has(w)&&!away(w,l?t:'');$('cutimg').hidden=!p||see;if(p)$('cutimg').src=p;$('cutwho').textContent=w;$('cuttx').textContent=t;const o=$('cutop');o.textContent='';$('cutnx').hidden=!l;$('cutsk').hidden=!l||q.l.length<2;if(!l)for(const[k,x]of q.ch.o){const b=document.createElement('button');b.textContent=x;b.onclick=()=>{const f=q.cb;endCut();f(k)};o.append(b)}(l?$('cutnx'):o.firstChild).focus({preventScroll:true})}
function advCut(all){const q=cutQ;if(!q||!q.l.length)return;if(all)q.l=q.l.slice(-0,0);else q.l.shift();if(q.l.length||q.ch)return showCut();const f=q.cb;endCut();f()}
function endCut(){cutQ=null;unstage();film(cine);$('cut').hidden=true;$('hud').classList.remove('dim');$('touch').hidden=!touch;last=performance.now();lock()}
function lock(){try{const p=cvs.requestPointerLock();if(!touch&&p&&p.catch)p.catch(()=>{})}catch{}}
$('cutnx').onclick=()=>advCut();$('cutsk').onclick=()=>advCut(1);
// 미니게임: 코인 매도, 암호 맞추기
let mg=null;const mgx=$('mgc').getContext('2d');
function startMg(s){film(0);const hard=s.hard;mg=s.kind=='coin'?{k:'coin',t:0,v:1,h:[1],top:rr2(7,15),goal:5}:{k:'code',t:0,n:0,need:hard?5:4,x:0,d:1,w:hard?.13:.18,z:rr2(.2,.8),miss:0,sp:hard?1.25:.95};$('mg').hidden=false;$('mgt').textContent=mg.k=='coin'?'떡상코인: 5배를 넘긴 뒤, 폭락하기 전에 파세요':'바늘이 초록 칸에 들어올 때 누르세요';$('mgb').textContent=mg.k=='coin'?'지금 판다':'입력';if(document.pointerLockElement)document.exitPointerLock();$('touch').hidden=true;$('mgb').focus()}
function endMg(ok){const cb=mg&&mg.cb;mg=null;$('mg').hidden=true;$('touch').hidden=!touch;last=performance.now();lock();if(cb)return cb(ok);if(!mis)return;if(ok)nextS();else{hurt(6);startMg(mis.st)}}
function mgPress(){if(!mg)return;if(mg.k=='coin'){if(mg.v<mg.goal){news('아직 5배가 안 됐다');return}const v=Math.round(mg.v*4)*1000000;P.money+=v;big('떡상 매도',mg.v.toFixed(1)+'배, '+won(v));sfx.coin();endMg(1)}else{if(abs(mg.x-mg.z)<mg.w/2){mg.n++;sfx.coin();mg.z=rr2(.12,.88);mg.sp*=1.1;if(mg.n>=mg.need)endMg(1)}else{mg.n=max(0,mg.n-1);sfx.thud()}}}
$('mgb').onclick=mgPress;
function mgStep(dt){const g=mgx,W=600,H=240;g.fillStyle='#141821';g.fillRect(0,0,W,H);mg.t+=dt;if(mg.k=='coin'){mg.v=max(.4,mg.v*(1+dt*(.3+rr2(-1.6,1.75))));if(mg.t>2)mg.v+=dt*.55*mg.t/4;mg.h.push(mg.v);if(mg.h.length>200)mg.h.shift();g.strokeStyle='#2a3040';for(let i=1;i<5;i++){g.beginPath();g.moveTo(0,i*48);g.lineTo(W,i*48);g.stroke()}const m=max(6,...mg.h)*1.1;g.strokeStyle='#ffffff66';g.setLineDash([6,6]);g.beginPath();g.moveTo(0,H-5/m*H);g.lineTo(W,H-5/m*H);g.stroke();g.setLineDash([]);g.strokeStyle='#ff5a4a';g.lineWidth=4;g.beginPath();mg.h.forEach((v,i)=>g.lineTo(i*3,H-v/m*H));g.stroke();g.lineWidth=1;g.fillStyle='#ffc257';g.font=`44px ${FONT}`;g.fillText(mg.v.toFixed(1)+'배',18,54);if(mg.v>mg.top){news('폭락! 다시 띄우자');endMg(0)}}
  else{if(mg.cb&&mg.t>mg.lim)return endMg(0);mg.x+=mg.d*mg.sp*dt;if(mg.x>1||mg.x<0){mg.d*=-1;mg.x=clamp(mg.x,0,1)}g.fillStyle='#2a3040';g.fillRect(30,120,540,50);g.fillStyle='#4fae5a';g.fillRect(30+(mg.z-mg.w/2)*540,120,mg.w*540,50);g.fillStyle='#fff';g.fillRect(28+mg.x*540,106,5,78);for(let i=0;i<mg.need;i++){g.fillStyle=i<mg.n?'#ffc257':'#2a3040';g.fillRect(30+i*70,36,56,36)}}}
// 비
const RN=touch?500:1300,rg=new T.BufferGeometry(),rp0=new Float32Array(RN*6);rg.setAttribute('position',new T.BufferAttribute(rp0,3));const rainM=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xb9cbe0,transparent:true,opacity:.42,fog:false}));rainM.frustumCulled=false;rainM.visible=false;scene.add(rainM);const rd0=Array.from({length:RN},()=>[Math.random()*60-30,Math.random()*30,Math.random()*60-30]);
// 화면에 물방울: 비를 맞거나 물이 튀면 맺히고 그치면 마른다
let splT=0;function wetLens(dt){splT=max(0,splT-dt*.22);const f=PLZ.f,w=indoor()||aloft()||SW.on?0:max(rainT*.85,splT,hypot(cam.position.x-f[0],cam.position.z-f[1])<8?.7:0);lensW=lerp(lensW,w,1-exp(-(w>lensW?2.2:.5)*dt));if(lensW<.01)lensW=0;if(touch){const e=$('drops');e.style.opacity=min(1,lensW*1.1).toFixed(2);if(lensW&&!e.width2){e.width2=1;e.width=640;e.height=320;const g=e.getContext('2d');for(let i=0;i<70;i++){const x=hs2(i,3)*640,y=hs2(i,9)*320,r=2+hs2(i,5)**3*11,q=g.createRadialGradient(x-r*.25,y-r*.35,r*.1,x,y,r);q.addColorStop(0,'#ffffffb0');q.addColorStop(.35,'#ffffff18');q.addColorStop(.8,'#0a16241c');q.addColorStop(1,'#dff0ff70');g.fillStyle=q;g.beginPath();g.ellipse(x,y,r*.9,r,0,0,7);g.fill()}}}}
function rainStep(dt){rainT=lerp(rainT,rain,1-exp(-dt));wetLens(dt);rainM.visible=rainT>.05&&!indoor()&&!aloft();if(!rainM.visible)return;rainM.material.opacity=.42*rainT;const c=cam.position;rd0.forEach((d,i)=>{d[1]-=34*dt;if(d[1]<-8){d[1]+=30;d[0]=Math.random()*60-30;d[2]=Math.random()*60-30}const x=c.x+d[0],y=c.y+d[1]-6,z=c.z+d[2];rp0.set([x,y,z,x+.06,y+.9,z],i*6)});rg.attributes.position.needsUpdate=true}
// 지붕 있는 높은 층(전망층, 관제실)에 올라와 있는가
const aloft=()=>{if(P.car||cine)return false;const y=twAt(P.x,P.z);return y!==null&&abs(P.gy-y)<1.5};
const indoor=()=>P.x<-1800+HID[0]&&P.z<-1430+HID[1];
// 총
const trs=[],trG=new T.BoxGeometry(.05,.05,1),trM=new T.MeshBasicMaterial({color:0xffe49a,transparent:true,opacity:.9,fog:false});for(let i=0;i<14;i++){const m=new T.Mesh(trG,trM);m.visible=false;scene.add(m);trs.push({m,t:0})}let tri=0;
function tracer(a,b){const q=trs[tri=(tri+1)%14],l=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);q.m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);q.m.lookAt(b[0],b[1],b[2]);q.m.scale.z=l;q.m.visible=true;q.t=.06}
const foe=p=>p.role=='thug'&&p.hp>0;
function shoot(){if(P.fly||P.cd>0||P.down)return;if(P.mag<=0){P.cd=1.1;P.mag=12;news('재장전');sfx.door();return}P.cd=.24;P.mag--;P.act=.34;const f=cam.getWorldDirection(new T.Vector3()),o=cam.position;if(!P.car)P.h=atan2(f.x,f.z);let best=null,ba=touch?.2:.055;
  const tst=(x,y,z,r,q)=>{const dx=x-o.x,dy=y-o.y,dz=z-o.z,d=hypot(dx,dy,dz);if(d>90)return;const a=Math.acos(clamp((dx*f.x+dy*f.y+dz*f.z)/d,-1,1))-r/d;if(a<ba&&los(P.x,P.z,x,z)){ba=a;best=q}};
  for(const p of peds)if(p.role!='ally'&&!p.down&&p.hp>0)tst(p.x,hgt(p.x,p.z)+1.2,p.z,.4,{p});for(const c of cars)if(c!==P.car&&!best)tst(c.x,c.y+.9,c.z,1.1,{c});if(!best)for(const s of GST)if(abs(s.x-P.x)<100&&abs(s.z-P.z)<100&&!(s.off>clockT))for(const q of s.p)tst(q[0],s.y+1.2,q[1],.5,{g:[s,q]});
  const m=[P.x+sin(P.h)*.7,P.gy+1.35+P.y,P.z+cos(P.h)*.7],e=best?best.g?[best.g[1][0],best.g[0].y+1.2,best.g[1][1]]:best.p?[best.p.x,hgt(best.p.x,best.p.z)+1.25,best.p.z]:[best.c.x,best.c.y+.9,best.c.z]:[o.x+f.x*70,o.y+f.y*70,o.z+f.z*70];tracer(m,e);sfx.gun(.5);shake=max(shake,.12);
  if(best?.p){const p=best.p;p.alert=1;strike(p,p.role=='thug'?2:3,sin(P.h)*2,cos(P.h)*2)}else if(best?.g)gasBoom(...best.g);else if(best){best.c.hp-=9;best.c.daze=.5;puff(e[0],1.2,e[2],0xffd27a,.5)}
  for(const p of peds){if(p.role=='walk'&&p.st=='walk'&&near(p)<40){p.st='flee';p.t=5}if(p.role=='thug'&&near(p)<45)p.alert=1}if(!mis)addHeat(.16)}
function foeShot(x,y,z,d){if(shotT>0)return false;shotT=.36;const hit=Math.random()<clamp(.5-d*.008-(P.car?abs(P.car.vf)*.012:P.sp*.035),.08,.5);const a=hit?0:rr2(-1.4,1.4);tracer([x,y,z],[P.x+a,P.gy+1.1+(hit?0:rr2(0,1.3)),P.z+a]);sfx.gun(.25);if(hit){if(P.car){P.car.hp-=4;hurt(1.5)}else hurt(rr2(5,8))}return true}
// 적과 동료의 움직임
function thugStep(p,dt,d){let tx=0,tz=0,sp=0;p.lt=(p.lt||0)-dt;if(p.lt<=0){p.lt=.3;p.see=d<60&&los(p.x,p.z,P.x,P.z)}
  if(!p.alert){if(p.guard){p.h=p.h0+sin(clockT*.55+p.x)*1.15}else if(d<34)p.alert=1;return[0,0,0]}
  const dx=P.x-p.x,dz=P.z-p.z;
  if(p.gun){p.h+=ang(atan2(dx,dz)-p.h)*min(1,dt*7);if(d>(p.rg||17)||!p.see){tx=dx;tz=dz;sp=4.2;if(!p.see){const w=sin(clockT*.8+p.sp*9)*1.2,c=cos(w),s=sin(w);tx=dx*c+dz*s;tz=dz*c-dx*s}}else if(d<6){tx=-dx;tz=-dz;sp=3}else{tx=dz*p.cw;tz=-dx*p.cw;sp=1.3}p.t-=dt;if(p.t<=0&&p.see&&d<46){if(foeShot(p.x,hgt(p.x,p.z)+1.35,p.z,d)){p.t=rr2(1.1,2.3);p.act=.35}}}
  else{tx=dx;tz=dz;sp=d<1.5?0:5.2;if(!p.see&&d>4){const w=sin(clockT*.8+p.sp*9)*1.1,c=cos(w),s=sin(w);tx=dx*c+dz*s;tz=dz*c-dx*s}if(d<1.8&&!P.car){p.t-=dt;if(p.t<=0){p.t=1.1;p.act=.35;hurt(6);sfx.thud()}}}
  return[tx,tz,sp]}
function allyStep(p,dt,d){if(P.car||cutQ){p.x=P.x;p.z=P.z;p.hide=P.car;return[0,0,0]}p.hide=0;if(d>38){p.x=P.x-sin(cy)*2;p.z=P.z-cos(cy)*2}p.t-=dt;let f=null,fd=30;for(const q of peds)if(foe(q)&&q.alert&&!q.down){const e=hypot(q.x-p.x,q.z-p.z);if(e<fd){fd=e;f=q}}
  if(f&&S.gun){p.h+=ang(atan2(f.x-p.x,f.z-p.z)-p.h)*min(1,dt*8);if(p.t<=0&&los(p.x,p.z,f.x,f.z)){p.t=rr2(1.3,2.2);p.act=.35;tracer([p.x,hgt(p.x,p.z)+1.35,p.z],[f.x,hgt(f.x,f.z)+1.2,f.z]);sfx.gun(.2);if(Math.random()<.5)strike(f,1,0,0)}}else if(f&&fd<2&&p.t<=0){p.t=1;p.act=.35;strike(f,1,sin(p.h)*3,cos(p.h)*3)}
  const o=p.slot?1.9:-1.9,tx=P.x-sin(P.h)*2+cos(P.h)*o-p.x,tz=P.z-cos(P.h)*2-sin(P.h)*o-p.z,l=hypot(tx,tz);return l>1.6?[tx,tz,l>6?8:l>3?5:3]:[0,0,0]}
function addCrew(w){if(crew.some(p=>p.who==w))return;const p=mkPed('ally',P.x+1,P.z+1,CAST[w]);p.who=w;p.slot=crew.length;p.t=1;crew.push(p);p.gm=null}
const clrCrew=()=>{for(const p of crew)if(peds.includes(p))rmPed(p);crew=[]};
// 경찰 헬기
let ph=null;function copHeli(dt){if(wanted>=5&&!indoor()){if(!ph){ph=new T.Group();const[a,l]=carGeo('heli',0x1f4fc4);ph.add(new T.Mesh(a,MAT.paint),new T.Mesh(l,MAT.neon));ph.r=new T.Mesh(rotG,MAT.flat);ph.r.position.y=3.05;ph.add(ph.r);const c=new T.Mesh(new T.ConeGeometry(7,40,20,1,true),new T.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:.13,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));c.position.y=-20;ph.add(c);ph.position.set(P.x+80,P.gy+60,P.z);scene.add(ph);if(HQ)fixT(ph)}ph.visible=true;const a=clockT*.35,x=P.x+cos(a)*9,z=P.z+sin(a)*9,k=1-exp(-1.6*dt);ph.position.x=lerp(ph.position.x,x,k);ph.position.z=lerp(ph.position.z,z,k);ph.position.y=lerp(ph.position.y,P.gy+38,k);ph.rotation.y=P.h;ph.r.rotation.y+=dt*24}else if(ph)ph.visible=false}

/* 임무 시작, 실패, 재도전 */
function startM(k,ck){const m=MIS[k];job=null;way=null;ride=0;sayQ=[];sayT=0;clearM();mis={m,k,s:-1,cars:[],peds:[],tg:null,ck:null};unfly();S.mi=k;heat=wanted=0;P.hp=100;if(P.down)P.down=0;if(!ck){if(P.car&&abs(P.car.vf)<40)leave(true);if(m.tod!=null)tod=m.tod}if(!ck)wxC.c=wxC.f=wxC.s=0;rain=m.rain||0;for(const w of m.crew||[])addCrew(w);
  if(ck){if(P.car)leave(true);[P.x,P.z]=ck.p;P.gy=hgt(P.x,P.z);P.h=cy=ck.h;for(const w of ck.crew)addCrew(w);if(ck.car){const r=nearRoad(P.x,P.z,e=>!e.br),q=spot(r.e,r.s,r.r>=0?1:-1),c=mkCar(ck.car.t,...(ck.car.t=='heli'?LOC.pad:q.c),q.h,ck.car.c);c.mine=true;c.role='mission';mis.car=c;mis.cars.push(c);enter(c)}mis.s=ck.s-1;scan();return nextS()}
  scan();const q=mis;if(!opt.cin)big(m.n,m.act);intro(m,k,()=>mis===q&&nextS())}
function clearM(){clrCrew();rain=0;if(!mis)return;for(const p of mis.peds)if(peds.includes(p))rmPed(p);for(const b of mis.box||[])scene.remove(b.m);for(const c of mis.cars)if(c!==P.car){c.role='left';c.drv=null;c.ai=null;c.nav=null}mis=null}
function failM(why){if(job){job=null;news('콜이 취소됐다')}if(!mis)return;const k=mis.k,ck=mis.ck;clearM();heat=wanted=arrest=0;for(const c of cars.filter(c=>c.role=='cop'))rmCar(c);const home=()=>{if(indoor()){if(P.car)leave(true);[P.x,P.z]=MIS[k].at.p;P.gy=hgt(P.x,P.z)}P.hp=max(P.hp,60);P.down=0};
  cut([],o=>{if(o=='r')startM(k,ck);else if(o=='s'){home();[P.x,P.z]=MIS[k].at.p;P.gy=hgt(P.x,P.z);startM(k)}else home()},{who:D,q:'임무 실패: '+why,o:[...(ck?[['r','직전 지점부터 다시']]:[]),['s','임무 처음부터'],['x','나중에 하기']]})}
function doneM(){const m=mis.m,k=mis.k;P.money+=m.pay;for(const l of m.end||[])talk(...l);clearM();heat=wanted=0;S.mi=k+1;S.max=max(S.max||0,S.mi);save();if(!m.act.startsWith('결말')){outro();big('임무 완료',m.pay?'수입 '+won(m.pay):m.n);sfx.win()}}
function endStory(s){finale(()=>credits(s))}
function credits(s){S.end=S.end||{};S.end[s.k]=1;const n=Object.keys(S.end).length;doneM();S.mi=MIS.length;save();$('cr').hidden=false;$('crt').textContent=s.title;$('crn').textContent=`결말 ${s.k} · 본 결말 ${n}/3`;if(document.pointerLockElement)document.exitPointerLock();paused=true;$('touch').hidden=true;$('crb').focus()}
$('crb').onclick=()=>{$('fade').style.opacity=0;$('cr').hidden=true;paused=false;$('touch').hidden=!touch;last=performance.now();paintSigns();news('자유롭게 한성시를 돌아다닐 수 있다. 지도 화면에서 다른 결말을 골라 보자');lock()};
function mkFoe(x,z,look,gun,hp=3){const p=mkPed('thug',x,z,look);p.gun=gun;p.hp=hp;p.t=rr2(.5,1.6);if(gun)gunOn(p.b);mis.peds.push(p);return p}
const gunG=(()=>{const b=new Batch();b.box(0,0,0,.05,.3,.07,0x1b1c1f);b.box(0,-.05,.06,.05,.09,.16,0x2a2c30);return b.build()})();function gunOn(b){if(b.gn)return;b.gn=new T.Mesh(gunG,MAT.flat);b.gn.position.set(0,b.sk?-.47:-.62,b.sk?.045:.03);b.eR.add(b.gn)}
function nextS(){const q=mis;q.s++;q.wd=0;const s=q.m.steps[q.s];if(!s)return doneM();if(s.if&&!s.if())return nextS();q.st=s;q.warn=0;q.det=0;q.tg=s.p||null;q.hunt=s.hunt||0;q.far=0;if(!q.hunt)for(const c of q.cars)if(c.role=='hunter'){c.role='left';c.drv=null;c.nav=null}
  if(s.ck)q.ck={s:q.s,p:[P.x,P.z],h:P.h,crew:crew.map(p=>p.who),car:q.car&&P.car===q.car?{t:q.car.t,c:q.car.col}:null};
  if(s.solo)clrCrew();if(s.join)addCrew(s.join);if(s.say)for(const l of s.say)talk(...l);if(s.heat){heat=max(heat,s.heat);wanted=min(5,floor(heat));seen=0}
  if(s.fn){s.fn();return nextS()}if(s.cut)return cut(s.cut,()=>mis===q&&nextS());
  if(s.t=='choice')return cut([],k=>{S[s.key]=k;save();if(mis===q)nextS()},s);
  if(s.t=='end')return endStory(s);
  if(s.t=='warp'){if(P.car)leave(true);[P.x,P.z]=s.p;P.y=0;P.gy=hgt(P.x,P.z);P.h=cy=s.h;cp=.15;q.car=null;for(const p of crew){p.x=P.x;p.z=P.z}flash=.4;scan();for(const c of cars.filter(c=>c.role=='cop'))rmCar(c);return nextS()}
  if(s.t=='hack')return startMg(s);
  if(s.tm&&s.p)q.t=Math.round((route(P.x,P.z,...s.p).len/s.tm+45)*(opt.easy?1.2:1));else q.t=s.time||0;
  if(s.t=='get'){for(const c of cars.filter(c=>c!==P.car&&hypot(c.x-s.p[0],c.z-s.p[1])<9))rmCar(c);const c=mkCar(s.v,s.p[0],s.p[1],s.h,s.c);c.mine=true;c.role='mission';q.car=c;q.cars.push(c)}
  if(s.t=='fight'){const n=s.n+(s.boss?1:0),in0=s.tight;for(let i=0;i<n;i++){let x,z;for(let k=0;k<30;k++){const a=in0?rr2(-1,1):Math.random()*6.28,r=s.wide?rr2(14,34):rr2(8,18);if(in0){x=s.p[0]+a*11;z=s.p[1]+rr2(-6.5,3)}else{x=s.p[0]+cos(a)*r;z=s.p[1]+sin(a)*r}if(!solid(x,z,hgt(x,z)+1)&&!inRiver(x,z)&&hypot(x-P.x,z-P.z)>(in0?6:9))break}const b=s.boss&&i==n-1,p=mkFoe(x,z,b?CAST[s.boss]:pick(s.look),b||i<s.gun?1:0,b?14:3);p.name=b?s.boss:'';if(hypot(P.x-s.p[0],P.z-s.p[1])<60)p.alert=1}}
  if(s.guards&&!q.gd){q.gd=1;for(const[x,z,h]of s.guards){const p=mkFoe(x,z,pick(s.look),0);p.guard=1;p.h0=p.h=h}}
  if(s.t=='loot'){const L=s.ram?[[q.rx,q.rz]]:s.pts;q.box=L.map(([x,z])=>{const m=new T.Mesh(boxG,MAT.flat);m.castShadow=true;m.position.set(x,hgt(x,z)+.1,z);scene.add(m);return{m,x,z,on:1}})}
  if(s.t=='ram'){const e=E.find(e=>e.a===ND[s.at[0]]&&e.b===ND[s.at[1]]),[x,z,p]=off(e,e.L*.5,laneO(e,1)),c=mkCar(s.v,x,z,atan2(p.tx,p.tz),s.v=='tow'?0x3f8f5a:undefined);c.drv='npc';setAI(c,e,1,e.L*.5);c.ai.run=1;c.ai.fast=12.5;c.role='prey';c.hp=c.hp0=s.hp;q.boss=c;q.cars.push(c)}
  if(s.t=='race'){const r=route(P.x,P.z,...s.p),[x,z,p]=off(r.p[0].e,clamp(r.s0+r.p[0].d*10,4,r.p[0].e.L-4),r.p[0].d*2.4),c=mkCar('tow',x,z,atan2(p.tx*r.p[0].d,p.tz*r.p[0].d),0x3f8f5a);c.drv='npc';setAI(c,r.p[0].e,r.p[0].d,r.s0,r.p.slice(1));c.ai.fast=opt.easy?11.8:13;c.role='prey';q.boss=c;q.cars.push(c)}}
let huntT=0;
function hunters(q,dt){huntT-=dt;const hs=q.cars.filter(c=>c.role=='hunter'&&c.hp>0&&cars.includes(c));if(hs.length<q.hunt&&huntT<=0){huntT=3.5;const c=mkCar('van',2280,-1725,0,0x15161a);c.drv='npc';if(placeTraffic(c,55,140)){c.role='hunter';c.ai=null;q.cars.push(c)}else rmCar(c)}
  for(const c of hs){const d=near(c);if(d>210||c.y<WL+.6){if(placeTraffic(c,70,140)){c.role='hunter';c.ai=null;c.nav=null}}c.gt=(c.gt||2)-dt;if(d<32&&c.gt<=0&&los(c.x,c.z,P.x,P.z)){if(foeShot(c.x,c.y+1.3,c.z,d))c.gt=rr2(1.6,3)}}return hs}
function mission(dt){use=null;shotT-=dt;for(const q of trs)if(q.t>0&&(q.t-=dt)<=0)q.m.visible=false;copHeli(dt);const q=mis;let txt='';
  if(q){const s=q.st;txt=s.txt||'';const dp=s.p?hypot(s.p[0]-P.x,s.p[1]-P.z):0,hs=q.hunt?hunters(q,dt):[];
    const drive=['go','ram','race','fly','shake'].includes(s.t)&&q.car&&!s.any&&!s.foot;
    if(drive&&q.car.hp<=0){failM('차가 망가졌다');return}const out=drive&&P.car!==q.car;
    if(q.t){q.t-=dt;txt+=`\n남은 시간 ${max(0,Math.ceil(q.t))}초`;if(q.t<=0){failM('너무 늦었다');return}}
    if(s.keep&&q.car){const h=q.car.hp/q.car.s.hp*100;txt+=`\n차 상태 ${Math.round(h)}% (${s.keep}% 이상 유지)`;if(h<s.keep){failM('차가 버티지 못했다');return}}
    // 들킴 판정
    if(q.gd&&!q.alarm){let a=0;for(const p of q.peds)if(p.guard&&foe(p)&&!p.down){const d=near(p);if(p.alert)a=9;else if(d<15&&p.see&&abs(ang(atan2(P.x-p.x,P.z-p.z)-p.h))<.75)a=max(a,(16-d)/9*(P.sp>5?1.5:1))}q.det=clamp(q.det+(a?a*dt*.8:-dt*.35),0,1);if(q.det>0)txt+=`\n들킬 위험 ${Math.round(q.det*100)}%`;if(q.det>=1){q.alarm=1;news('들켰다!');for(const p of q.peds)if(p.guard)p.alert=1}}
    if(out){txt='차로 돌아가세요';q.tg=[q.car.x,q.car.z]}
    else if(s.t=='get'){q.tg=[q.car.x,q.car.z];if(P.car===q.car)return nextS()}
    else if(s.t=='fight'){const l=q.peds.filter(foe);txt+=`\n남은 적 ${l.length}명`;const b=l.find(p=>p.name);if(b)txt+=` · ${b.name} ${Math.ceil(b.hp/14*100)}%`;let n=null,nd=1e9;for(const p of l){const d=near(p);if(d<nd){nd=d;n=p}}q.tg=n?[n.x,n.z]:s.p;if(!l.length){if(!q.wd){q.wd=1;slowmo(.9,.22,1)}if(!(slowT>0))return nextS()}if(dp>150&&P.hp>0){q.far+=dt;if(q.far>12){failM('싸움에서 도망쳤다');return}}else q.far=0}
    else if(s.t=='loot'){const l=q.box.filter(b=>b.on);txt+=`\n남은 물건 ${l.length}개`;let n=null,nd=1e9;for(const b of l){b.m.rotation.y+=dt;const d=near(b);if(d<nd){nd=d;n=b}}if(n){q.tg=[n.x,n.z];if(nd<(s.ram?4.6:2.2)){if(P.car)txt+='\n차에서 내리세요';else use={txt:'챙기기',fn:()=>{n.on=0;scene.remove(n.m);sfx.coin();if(s.each)P.money+=s.each}}}}else return nextS()}
    else if(s.t=='lose'){q.tg=null;if(!wanted)return nextS()}
    else if(s.t=='shake'){q.tg=null;const m=min(999,...hs.map(near));txt+=`\n가장 가까운 추격자 ${m>900?'없음':Math.round(m)+'m'}`;q.far=m>75?q.far+dt:max(0,q.far-dt);if(!q.sh)q.sh=0;q.sh+=dt;if(q.far>3.5||q.sh>25&&m>45){q.hunt=0;return nextS()}}
    else if(s.t=='ram'){const b=q.boss,d=near(b);q.tg=[b.x,b.z];txt+=`\n상대 차 내구도 ${Math.max(0,Math.round(b.hp/b.hp0*100))}% · ${Math.round(d)}m`;if(b.hp<=0){q.rx=b.x-cos(b.h)*2.6;q.rz=b.z+sin(b.h)*2.6;b.ai=null;b.role='mission';b.drv=null;b.dead=1;slowmo(1.1,.25,1);return nextS()}q.far=d>230?q.far+dt:0;if(q.far>14){failM('목표를 놓쳤다');return}}
    else if(s.t=='race'){const b=q.boss,bd=hypot(b.x-s.p[0],b.z-s.p[1]);txt+=`\n나 ${Math.round(dp)}m · 경쟁 렉카 ${Math.round(bd)}m`;if(dp<13){sfx.coin();b.ai=null;b.role='left';b.drv=null;return nextS()}if(bd<12||b.ai&&b.ai.done){failM('경쟁 렉카가 먼저 도착했다');return}}
    else if(s.t=='fly'){const y=P.car?P.car.y:0;txt+=`\n고도 ${Math.round(y)}m / ${s.y}m · 거리 ${Math.round(dp)}m`;if(dp<24&&y>s.y-8)return nextS()}
    else if(s.t=='go'){q.tg=s.p;if(dp<(s.foot?3.2:9)&&!P.fly){if(s.foot&&P.car)txt+='\n차에서 내리세요';else if(abs(P.car?P.car.vf:0)<5){sfx.coin();return nextS()}else txt+='\n멈추세요'}}
  }else if(job){const p=job.p;job.t-=dt;txt=job.txt+`\n남은 시간 ${Math.ceil(job.t)}초 · ${won(job.pay)}`;if(P.car!==job.car){job=null;news('콜이 취소됐다')}else if(job.t<=0){job=null;news('늦었다. 콜 취소')}else if(hypot(p[0]-P.x,p[1]-P.z)<6&&abs(P.car.vf)<4){sfx.coin();if(job.pick){const o=job;newLeg(o);duo(o.who,pick(RIDE[o.who]))}else{P.money+=job.pay;news('운임 '+won(job.pay)+' 입금');const fd=job.car.t=='scooter';job=null;save();if(fd)duo('음식 시킨 손님',pick(HAND))}}}
  else{const m=MIS[S.mi];if(m){txt='시작 지점으로 가세요';const d=hypot(m.at.p[0]-P.x,m.at.p[1]-P.z);if(d<3&&!P.car&&!wanted)use={txt:`「${m.n}」 시작`,fn:()=>startM(S.mi)};else if(d<9)txt+=wanted?'\n경찰부터 따돌리세요':P.car?'\n차에서 내리세요':''}else txt='자유 행동 중';if(way)txt=`${way.n}\n${mTxt(navLen())} 남음`;if(ev)txt=ev.txt}
  if(!use)for(const s of SHOPS)if(hypot(s.x-P.x,s.z-P.z)<(s.r||(s.road?4.5:2.3))&&(s.road||!P.car)&&(!s.road||P.car)&&(!P.car||abs(P.car.vf)<3))use=s;
  if(!use)use=lifeUse(q);
  if(ev&&ev.u&&!mis&&!job)use=ev.u;if(P.fly)use=null;else if(!use&&!P.car&&!wanted&&!P.down&&!cutQ&&!cine&&(!q||q.st&&q.st.t=='go'&&!q.hunt)&&!nearCar()){const p=peds.find(canChat);if(p)use={txt:'말 걸기',fn:()=>chat(p)}}
  if(q&&q!==mis)return;const[a,b]=txt.split(/\n(.*)/s),o=$('obj');if(o.dataset.t!==txt){o.dataset.t=txt;o.textContent='';const i=document.createElement('i');const wy=!q&&!job&&(ev||way);i.textContent=q?q.m.n:job?'콜':ev&&wy?ev.n:wy?'길 안내':MIS[S.mi]?'다음 이야기':'한성시';o.append(i,!q&&!job&&!wy&&MIS[S.mi]?MIS[S.mi].n:a);if(b){const e=document.createElement('small');e.textContent=b;o.append(e)}}
  const t=target();mark.visible=!!t&&!((q?['ram','get','fight','fly'].includes(q.st.t):ev&&!job&&ev.k!='race'));arrow.visible=!!t;if(t){const small=!q&&!job&&!(ev&&ev.k=='race')||q&&(q.st.foot||q.st.t=='loot'),fly=q&&q.st.t=='fly',ty=fly?q.st.y+4:hgt(t[0],t[1]);mark.position.set(t[0],ty+1.6,t[1]);mark.scale.set(small?.6:1.4,1,small?.6:1.4);arrow.position.set(t[0],ty+(q&&q.st.t=='fight'?3.2:4.6)+sin(clockT*4)*.3,t[1]);arrow.rotation.y=clockT*2;const d=hypot(t[0]-P.x,t[1]-P.z);arrow.scale.setScalar(q&&q.st.t=='fight'?.35:clamp(d/50,.7,fly?9:3));if(d>50&&!fly)arrow.position.y+=d*.05}
  routeT-=dt;if(routeT<=0){routeT=.6;gps=t&&!indoor()&&hypot(t[0]-P.x,t[1]-P.z)>20&&!(q&&q.st.t=='fly')?routePts(route(P.x,P.z,...t)):[]}
  toks.forEach((m,i)=>{m.visible=!S.tok.includes(i);if(m.visible){m.rotation.y+=dt*2.4;if(hypot(m.position.x-P.x,m.position.z-P.z)<(P.car?2.4:1.2)&&P.gy<m.position.y+4){S.tok.push(i);P.money+=200000;news(`숨은 금화 ${S.tok.length}/20 (₩200,000)`);sfx.coin();if(S.tok.length==20){P.money+=10000000;big('금화 수집 완료','보너스 '+won(10000000))}save()}}})}
function rndCurb(lo,hi){let p;for(let n=0;n<200;n++){const e=pick(E);if(e.br||e.hw<6)continue;p=spot(e,rr2(e.j0+10,e.L-e.j1-10),Math.random()<.5?1:-1).c;const d=hypot(p[0]-P.x,p[1]-P.z);if(d>lo&&d<hi)break}return p}
function newLeg(o){o.pick=false;o.p=rndCurb(180,650);const d=route(P.x,P.z,...o.p).len;o.t=(18+d/8.5)*(opt.easy?1.2:1);o.pay=Math.round((12000+d*95)/1000)*1000;o.txt=o.who+'을 목적지까지'}
function call(){const c=P.car;if(mis)return news('지금은 임무 중이다');if(job){job=null;return news('콜을 취소했다')}if(!c||!(c.t=='taxi'||c.t=='scooter'))return news('택시나 배달 스쿠터를 타야 콜이 온다');
  if(c.t=='taxi'){job={car:c,who:pick(['야근한 회사원','등산객 어르신','늦은 수험생','공항 가는 손님']),pick:true,p:rndCurb(40,170),t:60,pay:0,txt:'손님을 태우러 가세요'}}else{job={car:c,who:'음식'};newLeg(job);job.txt=pick(['짜장면 두 그릇','족발 대자','떡볶이 세트','보쌈과 막국수'])+' 배달';job.t*=.85}sfx.bell()}

