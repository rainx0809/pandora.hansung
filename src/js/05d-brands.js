/* ───────── 상표 패러디 ─────────
   '이름|영문이나 작은 글씨|바탕|글씨|표식|갈래' 한 줄이 간판 하나. 바탕이 -면 글자만 뜬다.
   갈래: s 가게, b 은행과 통신, c 큰 회사(빌딩 꼭대기), a 아파트, h 현수막 */
const BRD=`서울바게트|SEOUL BAGUETTE|#1d3f8f|#fff|tower|s
뚜레주루룩|TOUT LES JOURUK|#1f5a3c|#f2e2b8|leaf|s
스타박스 커피|STARBOX COFFEE|#0f5a3f|#fff|star|s
이디냐 커피|EDINYA COFFEE|#22356f|#fff|cup|s
메가톤 커피|MEGATON COFFEE|#ffd400|#3a2410|cup|s
빽도다방|BBAEKDO COFFEE|#ffe14a|#1b3f8f|cup|s
투덜플레이스|A TUDEOL PLACE|#2a2726|#f0e6d8|dot|s
컴포트 커피|COMFORT COFFEE|#ffcf1f|#2a2320|cup|s
GS52|편의점 24시|#1477c9|#fff|bar3|s
CUU|편한 유유자적|#6a2c91|#c6f03a|bar3|s
세븐투일레븐|7-to-ELEVEN|#0d7a4a|#fff|bar3|s
이맛트24|emat24|#3b3b3d|#ffc915|dot|s
맥도나도|McDonado|#c4161c|#ffc72c|hill|s
버거퀸|BURGER QUEEN|#f3e6d0|#b8301c|bun|s
놋데리아|NOTTERIA|#e0201b|#fff|bun|s
파파스터치|PAPA'S TOUCH|#f7c21a|#7a1f16|hand|s
교동촌치킨|KYODONGCHON|#7a1a1f|#f4d58a|wing|s
비비큐티 치킨|BBCUTIE|#cf1126|#fff|wing|s
비에이치시원|bhcwon|#ffb81c|#b01217|wing|s
베스킨라면스32|BR32|#f06aa8|#2a4fa0|cone|s
덩킨도넛|DEONGKIN'|#f5821f|#fff|ring|s
썰빙|SSULBING|#e9f2f4|#5a3a2a|hill|s
꽁차|KKONG CHA|#a3182f|#fff|cup|s
분죽|BUNJUK|#4a2f1c|#f2ddb0|cup|s
한술도시락|HANSUL|#f6d21c|#c0201a|dot|s
헌마을식당|24시 열탄불고기|#1f7a3f|#ffe34d|leaf|s
명륜진짜갈비|무한 리필|#1c1a19|#e8b24a|wing|s
올리브올드|OLIVE OLD|#a9cf3a|#1c1c1c|leaf|s
다없소|DAEOPSO|#d8232a|#fff|dot|s
유니끌로|UNIKKLO|#d6001c|#fff|bar3|s
유신사 스탠다드|YUSINSA|#111|#fff|dot|s
나이스키|NICEKEY|#f2f2ef|#111|wing|s
교모문고|KYOMO BOOKS|#1d4a35|#fff|leaf|s
다보여안경|안경 · 콘택트렌즈|#0c56a8|#fff|ring|s
CGB|영화 보러 가자|#2b2b2e|#f0424b|star|s
메가방스|MEGABANGS|#3a2070|#fff|star|s
궁민은행|KD Bank|#6a5a4a|#ffc20e|star|b
신난은행|Sinnan Bank|#0a46c8|#fff|ring|b
너희은행|NURI BANK|#0a6fc2|#fff|hill|b
두나은행|DUNA BANK|#0f8a7c|#fff|hand|b
뇽협|NYONGHYUP|#0a8f4d|#ffd83a|leaf|b
카카와뱅크|kakawa bank|#ffe300|#1b1b1b|dot|b
SQ텔레콤|SQ telecom|#e8341c|#fff|wing|b
KTX모바일|kt랑 다름|#1a1a1c|#f0322c|bar3|b
유마이너스|LG U-|#e0218a|#fff|bar3|b
저마트|jeomart|#ffcc00|#1c1c1c|dot|s
홈마이너스|Homeminus|#d9232e|#fff|bar3|s
바이마트|BYE-MART|#e3141d|#fff|hand|s
사성전자|SASUNG|-|#2f6bff|oval|c
현도자동차|HYEONDO|-|#3f8fd0|oval|c
헬지전자|HELG|-|#e0305a|ring|c
에스게이|SGay→|-|#f0502a|wing|c
기야자동차|GIYA|-|#e8e8ea|bar3|c
네이봐|NEIBWA|-|#23d160|bar3|c
쿠광|COOGWANG|-|#e8583a|dot|c
한와생명|HANWA LIFE|-|#ff8a2a|ring|c
내미안|NAEMIAN|-|#23645a|leaf|a
자니|JANI xi|-|#2a4a5a|wing|a
힐스테이크|HILLSTEAK|-|#7a2a34|hill|a
푸르지요|PRUGIYO|-|#2f6a3a|leaf|a
경축 재개발 조합 설립|주민 여러분 감사합니다|#f4f2ea|#c81e1e|x|h
쓰레기 버리지 마시오|CCTV 녹화 중|#f7e04a|#c81e1e|x|h
급매 · 전세 · 월세|영끌부동산 02-000-0000|#f4f2ea|#1b3fae|x|h
주민 노래자랑 대회|이번 주 토요일 근린공원|#2a8f5a|#fff|x|h`.replace('SGay→','SGEI').split('\n').map(l=>l.split('|'));
const brC=cv(HQ?2048:1024,HQ?2048:1024,()=>{});
function paintBr(){const g=brC.getContext('2d'),K=brC.width/2048;g.setTransform(K,0,0,K,0,0);g.clearRect(0,0,2048,2048);g.textBaseline='middle';BRD.forEach(([n,e,b,f,m,t],i)=>{const x=i%4*512,y=floor(i/4)*128;g.save();g.translate(x,y);g.beginPath();g.rect(0,0,512,128);g.clip();if(b!='-'){g.fillStyle=b;g.fillRect(0,0,512,128);const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'#ffffff22');q.addColorStop(.5,'#ffffff00');q.addColorStop(1,'#00000022');g.fillStyle=q;g.fillRect(0,0,512,128)}g.fillStyle=g.strokeStyle=f;g.lineJoin=g.lineCap='round';
 // 표식은 단순한 도형으로 새로 그린다
 if(m!='x'){g.save();g.translate(64,64);g.lineWidth=11;const D={tower(){g.beginPath();g.moveTo(0,-42);g.lineTo(9,-4);g.lineTo(30,40);g.lineTo(12,40);g.quadraticCurveTo(0,12,-12,40);g.lineTo(-30,40);g.lineTo(-9,-4);g.fill()},leaf(){g.rotate(.6);g.beginPath();g.ellipse(0,0,20,40,0,0,7);g.fill()},star(){g.beginPath();for(let k=0;k<10;k++){const a=k*PI/5-PI/2,r=k%2?17:42;g.lineTo(cos(a)*r,sin(a)*r)}g.fill()},cup(){g.fillRect(-26,-22,44,48);g.beginPath();g.arc(20,0,14,-1.4,1.4);g.stroke();g.fillRect(-30,34,54,7)},dot(){g.beginPath();g.arc(0,0,36,0,7);g.fill()},bar3(){for(let k=0;k<3;k++)g.fillRect(-36,-32+k*24,72-k*14,15)},hill(){g.beginPath();g.moveTo(-40,34);g.quadraticCurveTo(-20,-60,0,18);g.quadraticCurveTo(20,-60,40,34);g.stroke()},bun(){g.beginPath();g.arc(0,-4,36,PI,0);g.fill();g.fillRect(-36,4,72,9);g.fillRect(-32,20,64,15)},hand(){g.beginPath();g.arc(0,12,24,0,7);g.fill();for(let k=0;k<4;k++)g.fillRect(-25+k*13,-40+abs(k-1.5)*6,10,44)},wing(){g.beginPath();g.moveTo(-42,24);g.quadraticCurveTo(4,30,42,-34);g.quadraticCurveTo(26,30,-10,38);g.fill()},cone(){g.beginPath();g.arc(0,-14,25,0,7);g.fill();g.beginPath();g.moveTo(-20,10);g.lineTo(20,10);g.lineTo(0,46);g.fill()},ring(){g.beginPath();g.arc(0,0,30,0,7);g.stroke()},oval(){g.beginPath();g.ellipse(0,0,46,26,-.15,0,7);g.lineWidth=8;g.stroke();g.beginPath();g.arc(0,0,9,0,7);g.fill()}};D[m]();g.restore()}
 const X=m=='x'?256:312,W=m=='x'?470:376;g.textAlign='center';g.font=`${t=='h'?62:70}px ${FONT}`;g.fillText(n,X,54,W);g.globalAlpha=.9;g.font=`700 24px 'Noto Sans KR','Noto Sans CJK KR',sans-serif`;g.fillText(e,X,107,W);g.restore()})}
paintBr();const brT=tex(brC);MAT.br=M({vertexColors:true,map:brT,emissiveMap:brT,emissive:0xffffff,emissiveIntensity:.1,roughness:.5,alphaTest:.4});LODR.br=720;
const BRK={};BRD.forEach((b,i)=>(BRK[b[5]]=BRK[b[5]]||[]).push(i));
const brUV=(i,sq)=>{const e=.0008,u=i%4/4+e,v=1-floor(i/4)/16-e,w=(sq?1/16:.25)-e*2,h=1/16-e*2;return[[u,v-h],[u+w,v-h],[u+w,v],[u,v]]};
const brP=k=>{const l=BRK[k];return l[floor(sr()*l.length)]},brBg=i=>parseInt(BRD[i][2].slice(1).replace(/^(.)(.)(.)$/,'$1$1$2$2$3$3'),16);
// 가게 간판: 폭 전체에 상표 색 띠를 두르고 가운데에 상표
function brSign(i,x,y,z,w,h,ry=0){const c=brBg(i),W=min(w-.1,h*4);sub(x,z,ry,()=>{B.flat.box(0,y,-.09,w,h,.24,c);B.br.wall(0,y+.02,.045,W,h-.04,0,0xffffff,brUV(i))})}
// 동네 간판: 상자 틀, 바탕색 띠, 가운데 그림. 글자가 옆으로 늘어나지 않게 3:1을 지킨다
const hxC=c=>parseInt(c.slice(1).replace(/^(.)(.)(.)$/,'$1$1$2$2$3$3'),16);
function hSign(i,x,y,z,w,h){const s=SHP[i],c=hxC(s[2]),W=min(w,h*3),e=(w-W)/2,ty=s[4];B.flat.box(x,y,z-.11,w,h,.26,c);B.hs.wall(x,y,z+.035,W,h,0,0xffffff,hUV(i));if(ty=='m'&&e>.15)for(const q of[-1,1]){B.flat.box(x+q*(W/2+e/2),y,z+.015,e,h*.076,.03,hxC(s[7]));B.flat.box(x+q*(W/2+e/2),y+h*.97,z+.015,e,h*.03,.03,hxC(s[7]))}for(const q of[0,1])dt(x,y+q*h-.03,z-.02,w+.1,.07,.36,ty=='w'?0x3a2616:0xaeb3b5);for(const q of[-1,1])dt(x+q*(w/2+.02),y,z-.02,.07,h,.36,ty=='w'?0x3a2616:0xaeb3b5);if(e>1.1&&ty!='n'){const a=hxC(s[7]);for(const q of[-1,1])dt(x+q*(W/2+e/2),y+h*.2,z+.05,min(e*.5,h*.5),h*.6,.05,ty=='p'?a:ty=='m'?a:hxC(s[3]))}}
// 튀어나온 네모 간판
function brSq(i,x,y,z,s=1.1){B.flat.box(x,y-.04,z,.2,s+.08,s+.08,0xd9dcdd);for(const q of[-1,1])B.br.wall(x+q*.115,y,z,s,s,q*PI/2,0xffffff,brUV(i,1));dt(x,y+s*.5,z-s*.7,.06,.06,s*.6,LWR.mt)}
