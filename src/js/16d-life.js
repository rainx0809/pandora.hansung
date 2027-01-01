
/* ───────── 거리의 생활 ─────────
   들어가는 가게, 지하철, 버스, 노점, 거리 공연, 공항. 가게와 역의 위치는 07-city.js에 있다 */
let inR=null,inB=null,czT=0,jetG=null,trainG=null,buT=0,buS=0;const zoneP=new Map(),shows=[];
const czAt=c=>{const u=(Math.random()*2-1)*c.a,v=(Math.random()*2-1)*c.b;return[c.x+u*c.c+v*c.s,c.z-u*c.s+v*c.c]};
// 화면을 닫았다 열며 자리를 옮긴다
function hop(n,x,z,h,then,ms=550){if(ride)return;ride=1;const F=$('ridef');F.hidden=false;F.firstChild.textContent=n;void F.offsetWidth;F.classList.add('on');sfx.door();
  setTimeout(()=>{if(P.car)leave(true);P.x=x;P.z=z;P.y=P.vy=P.mx=P.mz=0;P.gy=hgt(x,z);P.h=cy=h;cp=.12;for(const p of crew){p.x=x+rr2(-1,1);p.z=z+rr2(-1,1)}scan();chT=popT=routeT=envT=arrest=0;if(then)then()},ms);setTimeout(()=>{F.classList.remove('on');ride=0;setTimeout(()=>{if(!ride)F.hidden=true},500)},ms+350)}
const clearRoom=()=>{swClose();if(inR)for(const b of inR.b){XB.splice(XB.indexOf(b),1);scene.remove(b.g)}inR=null};
function goIn(k,back){const R=RM[k];if(!R)return;if(!back)back=[P.x,P.z,P.h+PI];hop(k=='sub'?stN(S.sub):DN[k],...R.in,R.h??PI,()=>{clearRoom();inR={k,back,b:(R.npc||[]).map(([x,z,l,h])=>{const b=mkBody(LOOKS[l]);b.g.position.set(x,hgt(x,z)+.17,z);b.g.rotation.y=h;XB.push(b);return b})};if(k=='sub')swEnter(S.sub)})}
function goOut(){if(!inR)return;const b=inR.back;hop('거리로',...b,()=>clearRoom())}
// 옷
function wear(i){const l=WEAR[i];if(!l)return;S.fit=i;const o=P.b;scene.remove(o.g);P.b=mkBody(l,1);P.b.g.position.copy(o.g.position);P.b.g.rotation.y=P.h}
const food2=(n,p,h,run)=>()=>{if(P.hp>=100&&!run)return news('배가 부르다');if(!pay(p,n))return;P.hp=min(100,P.hp+h);sfx.coin();news(pick(['잘 먹었다','속이 든든하다','이 맛에 일한다']));save()};
function game2(t,b,o,cb){film(0);mg={k:'code',t:0,n:0,need:5,x:0,d:1,w:.15,z:rr2(.2,.8),miss:0,sp:1,lim:26,...o,cb:ok=>{cb(ok);save()}};$('mg').hidden=false;$('mgt').textContent=t;$('mgb').textContent=b;if(document.pointerLockElement)document.exitPointerLock();$('touch').hidden=true;$('mgb').focus()}
const ACT={drink:food2('시원한 음료',2000,15),gim:food2('삼각김밥',1500,20),cup:food2('컵라면',1800,35),coffee:food2('아메리카노',4500,30),cake:food2('딸기 케이크',6500,50),gukbap:food2('돼지국밥',9000,100),jeon:food2('파전과 식혜',12000,100),jja:food2('짜계치',6000,70),
  lotto(){if(!pay(5000,'즉석 복권'))return;const r=Math.random(),w=r<.01?1000000:r<.06?50000:r<.2?20000:r<.45?5000:0;if(w){P.money+=w;big(w>=1000000?'1등 당첨':'당첨',won(w));sfx.win()}else{news('꽝. 다음 기회에');sfx.thud()}save()},
  rest(){tod=(tod+1)%24;P.hp=min(100,P.hp+20);news('창밖을 보며 한 시간을 보냈다');save()},
  pc(){if(!pay(3000,'PC방 한 판'))return;game2('랭크전: 바늘이 초록 칸에 올 때 공격하세요 (26초)','공격',{need:6,w:.13,sp:1.15},ok=>{if(ok){P.money+=15000;big('승리','상금 ₩15,000');sfx.win()}else news('졌다. 팀운이 없었다')})},
  song(){if(!pay(1000,'코인노래방'))return;const m=S.fit;game2('박자에 맞춰 노래하세요: 초록 칸에서 누르기 (24초)','부르기',{need:6,w:.17,sp:.95,lim:24},ok=>{const s=ok?rr2(92,100)|0:rr2(38,70)|0;big(s+'점',ok?'가수 해도 되겠다':'옆방에서 벽을 친다');ok?sfx.win():sfx.thud();if(ok)P.hp=min(100,P.hp+10)})},
  
  dosi:food2('기차 도시락',9500,80),plat:()=>staPlat(),busan:()=>staBusan(),substa(){const b=inR&&inR.back;if(pay(1500,'지하철')){S.sub='서울역';goIn('sub',b)}},
  haksik:food2('학생 식당 백반',4500,70),
  lect(){tod=(tod+1)%24;P.hp=min(100,P.hp+10);news(pick(['교수님 말씀이 자장가였다','뭔가 배운 것 같은 기분이 든다','출석은 불렀다. 그걸로 됐다','나도 대학 다녔으면 어땠을까']));save()},
  book(){tod=(tod+1)%24;P.hp=min(100,P.hp+20);news(pick(['추리소설 한 권을 다 읽었다','시집을 읽다가 잠깐 졸았다','서울 옛날 지도를 한참 들여다봤다']));save()},
  study(){game2('졸음을 참고 공부하기: 초록 칸에서 누르기 (26초)','집중',{need:6,w:.14,sp:1.05},ok=>{tod=(tod+2)%24;if(ok){P.money+=20000;big('A+','장학금 ₩20,000');sfx.win()}else news('책상에 엎드려 잠들었다')})},
  tour(){if(!pay(50000,'유람 비행'))return;const b=inR&&inR.back;if(b){[P.x,P.z,P.h]=b;P.gy=hgt(P.x,P.z);clearRoom();scan();chT=envT=0}tourFly()}};
// 벽 두께에 걸린 문은 앞으로 조금 옮긴다
for(const d of DOORS)for(let i=0;i<8&&solid(d.x,d.z,hgt(d.x,d.z)+1);i++){d.x+=sin(d.h)*.4;d.z+=cos(d.h)*.4}
const EXTRA={plat:['대합실로 올라가기',()=>staUp()],photo:['네컷사진 찍기 (₩4,000)',()=>{if(!pay(4000,'네컷사진'))return;sfx.coin();startShot();flip()}],
  old:['구제 옷 뽑기 (₩8,000)',()=>{if(!pay(8000,'동묘 구제 옷'))return;const i=1+floor(Math.random()*(WEAR.length-1));wear(i);sfx.coin();news(`${WEAR[i].n}, 나한테 딱 맞는다`);save()}],
  junk:['골동품 하나 고르기 (₩10,000)',()=>{if(!pay(10000,'동묘 골동품'))return;const[n,v]=pick([['깨진 라디오',0],['가짜 도자기',2000],['옛날 동전',12000],['낡은 필름 카메라',28000],['진품 자개함',90000]]);P.money+=v;big(n,v?`감정가 ${won(v)}`:'고물값도 안 나온다');v>10000?sfx.win():sfx.thud();save()}],
  fly:['한성시 유람 비행 (₩50,000)',()=>{if(pay(50000,'유람 비행'))tourFly()}]};
// 지금 자리에서 할 수 있는 일
function lifeUse(q){if(P.car||P.fly||P.down||ride||cutQ||cine)return null;
  if(inR&&indoor()){if(inR.k=='sub')return swUse();const R=RM[inR.k];if(hypot(P.x-R.out[0],P.z-R.out[1])<1.5)return{txt:'나가기',fn:goOut};let b=null,bd=1.7;for(const p of R.pt){const d=hypot(P.x-p[0],P.z-p[1]);if(d<bd){bd=d;b=p}}if(b){const a=b[3];return{txt:a=='busan'&&atYs()?b[2].replace('부산','목포').replace('59,800','52,800'):b[2],fn:a.startsWith('wear')?()=>{const i=+a.slice(4),l=WEAR[i];if(S.fit==i)return news('이미 입고 있다');S.wr=S.wr||{};if(l.f&&!S.wr[i]){if(!pay(l.f,l.n))return;S.wr[i]=1}wear(i);sfx.coin();news(`${l.n}, 갈아입었다`);save()}:ACT[a]}}return null}
  if(indoor())return null;const at2=(l,r)=>{let b=null,d=r;for(const s of l){const x=s.x??s[0],e=abs(x-P.x);if(e>d)continue;const f=hypot(e,(s.z??s[1])-P.z);if(f<d){d=f;b=s}}return b},busy=wanted||q&&!(q.st&&q.st.t=='go'&&!q.hunt);
  let s=at2(DOORS,1.8);if(s){const e=EXTRA[s.k];if(e)return busy?null:{txt:e[0],fn:e[1]};return{txt:busy?`${s.n||DN[s.k]} (지금은 들어갈 수 없다)`:`${s.n||DN[s.k]} 들어가기`,fn:()=>busy?news(wanted?'경찰부터 따돌리자':'하던 일부터 끝내자'):goIn(s.k,[s.x,s.z,s.h??P.h+PI])}}
  if(s=at2(entL,2.6))return{txt:`${stN(s.k)} 타러 가기 (₩1,500)`,fn:()=>{const no=busy?wanted?'경찰부터 따돌리자':'하던 일부터 끝내자':free1('지하철');if(no)return news(no);if(!pay(1500,'지하철'))return;sfx.tap();S.sub=s.k;goIn('sub',[s.x,s.z,s.h])}};
  if(s=at2(STP,3.2))return{txt:`버스 타기 (${s.n})`,fn:()=>{busAt=s;openFon('bus')}};
  if(s=at2(STAL,2))return{txt:s[2],fn:food2(s[2].replace(/ [(].*/,''),s[3],s[4])};
  if(s=at2(BUSK,5.5))return{txt:'공연에 돈 넣기 (₩1,000)',fn:()=>{if(!pay(1000,'거리 공연'))return;sfx.coin();news(pick(['고맙습니다! 한 곡 더 갑니다!','감사합니다, 좋은 밤 되세요!','형님 최고!']));s.ch=4}};return null}
const entL=Object.values(ENT);let busAt=null;
/* 지하철은 16g-subway.js. 여기는 철교 위를 달리는 먼 전동차 */
function mkTrain(sep,lc){if(sep){const G=new T.Group();for(let c=0;c<RC;c++)G.add(trainCar([c],0,c==RC-1,lc));scene.add(G);return G}const g=trainCar([0,1,2,3],1,1);scene.add(g);return g}
function trainCar(cs,k,head,lc=0x22a34a){const g=new T.Group(),p=new Batch(),n=new Batch(),f=new Batch();for(const c of cs){const x=k?-30+c*20:0;p.box(x,.35,0,19.4,2.9,2.9,0xc9ced1);p.box(x,3.25,0,19,.3,2.4,0x8f979c);f.box(x,.1,0,18,.3,2.3,0x24272b);for(const s of[-1,1]){p.box(x,1.05,s*1.46,19.3,.35,.03,lc);p.box(x,2.75,s*1.46,19.3,.3,.03,lc);for(let i=0;i<4;i++){const a=x-7.2+i*4.8;n.wall(a+2.4,1.6,s*1.47,2.4,1.05,s>0?0:PI,0xdff0ff);n.wall(a,.55,s*1.475,1.35,2.15,s>0?0:PI,0xbfd8e6);f.box(a,.45,s*1.47,.05,2.3,.04,0x3a4046)}}f.box(x+9.9,.4,0,.6,2.6,1.6,0x24272b)}if(head){const X=k?39.75:9.75;for(const q of[-1,1])n.wall(X+.02,1.9,q*.9,.5,.3,PI/2,0xffffff);n.wall(X+.02,2.2,0,1.2,.8,PI/2,0x24303a)}for(const[b,m]of[[p,MAT.paint],[n,MAT.neon],[f,MAT.flat]]){const q=new T.Mesh(b.build(),m);q.castShadow=m!==MAT.neon;g.add(q)}return g}
const chip=c=>{const i=mel('i','ln');i.style.background=c;return i};
IC.metro=['#22a34a','지하철','M6 3h12a3 3 0 013 3v9a3 3 0 01-3 3l2 3h-3l-1-2H8l-1 2H4l2-3a3 3 0 01-3-3V6a3 3 0 013-3zm0 3v5h12V6zm1.5 7a1.500 1.500 0 100 3 1.500 1.500 0 000-3zm9 0a1.500 1.500 0 100 3 1.500 1.500 0 000-3z'];
IC.bus=['#2f6fe0','버스','M5 3h14a2 2 0 012 2v13h-2v3h-3v-3H8v3H5v-3H3V5a2 2 0 012-2zm0 3v6h14V6zm2 8a1.500 1.500 0 100 3 1.500 1.500 0 000-3zm10 0a1.500 1.500 0 100 3 1.500 1.500 0 000-3z'];
/* 버스 */
APP.bus={t:'버스',f(b){const on=busAt&&hypot(busAt.x-P.x,busAt.z-P.z)<7;b.append(mel('p','lead',on?`${busAt.n} 정류장. 어디까지 갈까? (₩1,500)`:'정류장을 고르면 길을 안내한다.'));const seen=new Set();for(const s of [...STP].sort((p,q)=>hypot(p.x-P.x,p.z-P.z)-hypot(q.x-P.x,q.z-P.z))){if(seen.has(s.n)||on&&s.n==busAt.n)continue;seen.add(s.n);b.append(row(null,s.n,dst(s.x,s.z),()=>{if(!on){setWay(s.x,s.z,s.n+' 정류장');return closeFon()}const no=free1('버스');if(no)return news(no);if(!pay(1500,'시내버스'))return;closeFon(false);const d=hypot(s.x-P.x,s.z-P.z);hop(s.n,s.x,s.z,P.h,()=>{tod=(tod+.1+d/3000)%24;news(`${s.n}에서 내렸다`)},1100)}))}}};
/* 공항: 활주로에서 뜨는 비행기와 유람 비행 */
function jetAt(t){const q=jetA0(t);q[0]+=GMP[0];q[2]+=GMP[1];return q}
function jetA0(t){if(t<8)return[-2262,5,70,0,0];const u=min(1,(t-8)/11),z=70-u*u*330;if(t<19)return[-2262,5,z,0,0];const v=t-19;return[-2262-v*v*.5,5+v*v*.9+v*2,-260-v*62,min(.24,v*.09),min(.3,v*.03)]}
function putJet(x,y,z,p,r,h=0){jetG=jetG||new T.Group().add(...mkJet());if(!jetG.parent)scene.add(jetG);jetG.rotation.order='YXZ';jetG.position.set(x,y,z);jetG.rotation.set(p,h,r);jetG.visible=true}
function tourFly(){const R=LP('126.795,37.575 126.850,37.572 126.900,37.549 126.935,37.531 126.965,37.516 127.000,37.512 127.035,37.532 127.065,37.527 127.100,37.516').map(([x,z])=>new T.Vector3(x,0,z)),C=new T.CatmullRomCurve3(R),pt=t=>{const p=C.getPoint(clamp(t,0,1)),q=C.getPoint(clamp(t+.01,0,1));p.y=130+30*sin(t*5);return[p,atan2(-(q.x-p.x),-(q.z-p.z))]};
  const S0=(a,b,o,l,f)=>({d:5,f(t){const u=lerp(a,b,t),[p,h]=pt(u),c=cos(h),s=sin(h),w=(x,y,z)=>[p.x+x*c+z*s,p.y+y,p.z-x*s+z*c];putJet(p.x,p.y-4,p.z,0,.05*sin(t*3),h);camTo(w(...o),w(...l),f)}});film(1);for(const j of AIR.j)if(j.m&&j.st!='gate')j.m.visible=false;
  play([{d:4.2,fi:.5,f(t){putJet(...jetAt(13+t*9));camTo([-2215+GMP[0],9,20+GMP[1]],[jetG.position.x,jetG.position.y+6,jetG.position.z],34)}},S0(.1,.36,[24,9,30],[0,0,-30],46),S0(.36,.62,[-5,2,-1],[-60,-28,-50],56),{...S0(.62,.96,[-26,16,26],[10,-20,-90],50),fo:.8}],()=>{tod=(tod+1)%24;jetG.visible=false;P.hp=100;news('하늘에서 본 한성시는 조용했다');save()},{card:['유람 비행','한성시 상공','김포에서 잠실까지']})}
function mkJet(k=0){const o=B,x=XF,out=[],bt=(f,...m)=>{const b={};for(const k of m)b[k]=new Batch();B=b;XF={x:0,y:0,z:0,s:0,c:1};f();for(const k of m){const q=new T.Mesh(b[k].build(),MAT[k]);q.castShadow=k!='neon';out.push(q)}};bt(()=>jetB(...LIV[k]),'paint','flat');bt(jetGear,'flat');bt(()=>{B.neon.box(-16.9,4.1,4.9,.3,.16,.4,0xff3a2a);B.neon.box(16.9,4.1,4.9,.3,.16,.4,0x2aff6a);B.neon.box(0,5.4,21.2,.2,.2,.3,0xffffff)},'neon');bt(()=>{for(const s of[-1,1])B.neon.box(s*17.5,6.4,6.4,.26,.26,.26,0xffffff);B.neon.box(0,6.05,0,.3,.2,.3,0xff2a20)},'neon');B=o;XF=x;return out}
/* 사람이 모이는 곳과 거리 공연 */
function life(dt){if((czT-=dt)<0){czT=.6;for(const c of CROWD){const d=hypot(c.x-P.x,c.z-P.z),l=zoneP.get(c);if(d<95&&!l){const a=[];for(let i=0;i<(touch?c.n*.45:c.n);i++){const[x,z]=czAt(c);if(solid(x,z,hgt(x,z)+1))continue;const p=mkPed('walk',x,z,lookFor(x,z));p.cz=c;p.h=Math.random()*6;a.push(p)}zoneP.set(c,a)}else if(d>135&&l){for(const p of l)if(peds.includes(p))rmPed(p);zoneP.delete(c)}}
    for(const s of BUSK){const d=hypot(s.x-P.x,s.z-P.z);if(d<85&&!s.b){s.b=[];const n=s.k?5:2,w=(u,v)=>[s.x+u*cos(s.h)+v*sin(s.h),s.z-u*sin(s.h)+v*cos(s.h)];for(let i=0;i<n;i++){const b=mkBody(s.k?DANCE[i%2]:LOOKS[i?6:4]),[x,z]=s.k?w((i-2)*1.15,i%2?-.9:0):w(i*1.5-.7,0);b.g.position.set(x,hgt(x,z)+s.y,z);b.g.rotation.y=s.h;b.q=i;XB.push(b);s.b.push(b)}for(let i=0;i<(touch?4:9);i++){const a=(i/8-.5)*2,b=mkBody(LOOKS[(i*3+1)%10]),[x,z]=w(a*4.4,4.6-abs(a)*1.3+i%2*.8);b.g.position.set(x,hgt(x,z)+.16,z);b.g.rotation.y=s.h+PI+a*.6;b.aud=1;XB.push(b);s.b.push(b)}}else if(d>120&&s.b){for(const b of s.b){XB.splice(XB.indexOf(b),1);scene.remove(b.g)}s.b=null}}
    }
  swStep(dt);if(!cine){if(jetG)jetG.visible=false;air(dt);if(inR&&inR.k=='air'&&(brdT-=dt)<0){brdT=1.5;brdL.draw()}}
  const T1=clockT*2*PI*(112/60)/2;if(inR)for(const b of inR.b){pose(b,0,dt);b.b.rotation.y=sin(clockT*.6)*.2}
  let bs=null,bd=60;for(const s of BUSK)if(s.b){const d=hypot(s.x-P.x,s.z-P.z);if(d<bd){bd=d;bs=s}s.ch=max(0,(s.ch||0)-dt);for(const b of s.b){pose(b,0,dt);const u=sin(T1+(b.q||0)*.05),v=abs(sin(T1));if(b.aud){b.i.position.y+=v*(s.ch?.09:.025);b.aL.rotation.x=b.aR.rotation.x=-1.25;b.eL.rotation.x=b.eR.rotation.x=-.9;b.aL.rotation.z=-.25-u*.2;b.aR.rotation.z=.25+u*.2;if(s.ch){b.aL.rotation.x=b.aR.rotation.x=-2.7;b.eL.rotation.x=b.eR.rotation.x=-.2}}
        else if(s.k){const f=floor(T1/PI/4)%4,w=sin(T1*.5);b.i.position.y=v*.05-.03;b.b.rotation.y=w*.35;b.lL.rotation.x=-max(0,u)*.55;b.kL.rotation.x=max(0,u)*.9;b.lR.rotation.x=-max(0,-u)*.55;b.kR.rotation.x=max(0,-u)*.9;b.aL.rotation.x=[-2.6,-1.4,-.4,-1.6][f]+u*.5;b.aR.rotation.x=[-.5,-1.4,-2.6,-1.6][f]-u*.5;b.aL.rotation.z=[.2,.9,.4,-.3][f]*(1+w*.3);b.aR.rotation.z=-[.4,.9,.2,-.3][f]*(1+w*.3);b.eL.rotation.x=[-.2,-1,-1.2,-1.8][f];b.eR.rotation.x=[-1.2,-1,-.2,-1.8][f];b.i.rotation.y=f==3?T1%6.283*.5:0}
        else if(b.q){b.aL.rotation.x=-.7;b.eL.rotation.x=-1.5;b.aL.rotation.z=-.35;b.aR.rotation.x=-.45;b.eR.rotation.x=-1.25+u*.25;b.aR.rotation.z=.2;b.b.rotation.x=.06+v*.03}else{b.aR.rotation.x=-1.25;b.eR.rotation.x=-1.75;b.aR.rotation.z=.25;b.aL.rotation.x=-.5+u*.3;b.aL.rotation.z=.4;b.b.rotation.y=u*.12}}}
  if(bs&&ac&&!mute&&!paused&&!cutQ&&!cine){if(buT<ac.currentTime)buT=ac.currentTime+.05;const v=opt.mus/100*clamp(1-bd/60,0,1)**1.6;while(buT<ac.currentTime+.18){const s=buS++%64,t=buT,r=[0,-4,3,-2][s>>4];if(bs.k){if(s%4==0)note(58,t,.13,.5*v,'sine');if(s%8==4)noise(t,.1,.22*v,1900,'bandpass');if(s%2)noise(t,.03,.06*v,7000,'highpass');if(s%4==2)note(hz(r-12),t,.12,.16*v,'sawtooth',900);if([0,3,6,10,12].includes(s%16))note(hz(r+PEN[(s*5+(s>>4))%6]),t,.16,.09*v,'square',2400)}else{if(s%4==0)for(const k of[0,4,7])note(hz(r+k-12),t+k*.006,.7,.07*v,'triangle',2200);if([0,3,4,7,10,12].includes(s%16))note(hz(r+PEN[(s*3+(s>>3))%6]),t,.34,.1*v,'sine')}buT+=60/112/4}}}
const DANCE=[{s:0x1c1d22,p:0xe9e6df,h:0x2a1c14,cap:0xff4a7a},{s:0xf4f4f2,p:0x1c1d22,h:0x15110f}];const pick2=pick;
