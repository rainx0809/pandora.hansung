/* ───────── 저장 ───────── */
let S={mi:0,max:0,debt:200000000,tok:[]};const SK='pandora-hanseong-1';
const load=()=>{try{return JSON.parse(localStorage.getItem(SK))}catch{return null}};
// 저절로 저장되는 칸 하나와 직접 저장하는 칸 셋. at에는 지금 자리, 시각, 타던 차, 임무의 마지막 지점이 들어간다
const SLOTS=3,slotK=i=>SK+'-slot'+i,slot=i=>{try{return JSON.parse(localStorage.getItem(slotK(i)))}catch{return null}},anySlot=()=>{for(let i=1;i<=SLOTS;i++)if(slot(i))return true;return false};
function snapAt(){const c=P.car,b=inR&&indoor()&&inR.back,fly=c&&c.rot;return{v:2,y:b?undefined:+P.gy.toFixed(2),x:+(b?b[0]:P.x).toFixed(2),z:+(b?b[1]:P.z).toFixed(2),h:+(b?b[2]:P.h).toFixed(3),tod:+tod.toFixed(3),hp:Math.round(max(20,P.hp)),wpn:P.wpn,heat:mis?0:+heat.toFixed(2),rain:mis?0:rain,car:c&&!fly?{t:c.t,c:c.col,hp:Math.round(c.hp)}:null,m:mis?{k:mis.k,ck:mis.ck}:null,way:way?[way[0],way[1],way.n]:null,nm:$('rname').textContent||'한성시'}}
let saveT=0,savedT=0;
function save(show){S.money=P.money;if(started&&!(P.down>0)&&!P.fly&&!cine&&P.hp>0)S.at=snapAt();S.when=Date.now();try{localStorage.setItem(SK,JSON.stringify(S));if(show){savedT=1.6;$('svd').hidden=false}return true}catch{return false}}
// 45초마다 저절로 저장한다
function autoSave(dt){S.pt=(S.pt||0)+dt;if(savedT>0&&(savedT-=dt)<=0)$('svd').hidden=true;if((saveT+=dt)<45||P.down>0||P.fly||cutQ||cine||mg||ride)return;saveT=0;save(true)}
const thumb=()=>{try{if(post&&postOn)post.draw(0);else ren.render(scene,cam);const c=document.createElement('canvas'),s=ren.domElement,k=min(s.width/16,s.height/9);c.width=192;c.height=108;c.getContext('2d').drawImage(s,(s.width-k*16)/2,(s.height-k*9)/2,k*16,k*9,0,0,192,108);return c.toDataURL('image/jpeg',.72)}catch{return''}};
const saveSlot=i=>{save();try{localStorage.setItem(slotK(i),JSON.stringify({...S,th:thumb()}));return true}catch{return false}};
function readS(s){S={mi:s.mi|0,max:max(s.max|0,s.mi|0),debt:s.debt??2e8,tok:Array.isArray(s.tok)?[...s.tok]:[],gun:s.gun,rt:s.rt,fin:s.fin,end:s.end||{},rd:s.rd,gr:s.gr&&Array.isArray(s.gr.p)&&s.gr.d?s.gr:null,cl:s.cl,wp:s.wp,lm:s.lm,fit:s.fit|0,wr:s.wr,pk:Array.isArray(s.pk)?s.pk.slice(-3):[],pt:+s.pt||0};P.wpn=S.gun?1:0;P.money=+s.money||0;if(S.fit||started)wear(S.fit)}
// 저장한 자리로 돌아간다
function goBack(a){let old=a.v!==2;if(old){/* 맵을 키우기 전(2.0)에 저장한 자리를 옮긴다 */const q=LL((a.x-672)/13581+127.0035,37.533-(a.z-560)/17075);a={...a,x:q[0],z:q[1],y:undefined,way:null,m:a.m&&{k:a.m.k,ck:null}}}tod=+a.tod||tod;P.hp=clamp(+a.hp||100,20,100);P.wpn=S.gun?a.wpn|0:0;P.y=P.vy=P.mx=P.mz=P.sp=0;let x=clamp(+a.x||0,-MX+14,MX-14),z=clamp(+a.z||0,-MZ+14,MZ-14),h=+a.h||0;
  if(old||!a.car&&solid(x,z,hgt(x,z)+1)||inRiver(x,z)&&hgt(x,z)<wlAt(x,z)+.6||x<-1800+HID[0]&&z<-1430+HID[1]){const r=nearRoad(x,z,e=>!e.br),q=spot(r.e,clamp(r.s,2,r.e.L-2),r.r>=0?1:-1);[x,z]=q.p}
  P.x=x;P.z=z;P.gy=hgt(x,z,a.y);P.h=cy=h;cp=.2;scan();const m=a.m;if(m&&MIS[m.k]){if(!m.ck){[P.x,P.z]=MIS[m.k].at.p;P.gy=hgt(P.x,P.z);scan()}return startM(m.k,m.ck||undefined)}
  if(a.car&&SPEC[a.car.t]){for(const c of[...cars])if(hypot(c.x-x,c.z-z)<6)rmCar(c);const c=mkCar(a.car.t,x,z,h,a.car.c);c.y=hgt(x,z,a.y);c.mine=true;c.hp=clamp(+a.car.hp||c.s.hp,c.s.hp*.2,c.s.hp);enter(c)}
  rain=+a.rain||0;heat=+a.heat||0;wanted=min(5,floor(heat));if(a.way){way=[a.way[0],a.way[1]];way.n=a.way[2]}routeT=0}
// 놀던 중에 다른 칸을 불러온다
function loadSlot(i){const s=slot(i);if(!s)return;const q={...s};delete q.th;if(!started){try{localStorage.setItem(SK,JSON.stringify(q))}catch{}return begin(q)}
  if(fon)closeFon(false);if(ev)evEnd(0);job=null;way=null;sayQ=[];sayT=0;unfly();if(P.car){const c=P.car;leave(true);rmCar(c)}clearRoom();clearM();heat=wanted=arrest=0;P.down=0;for(const c of cars.filter(c=>c.role=='cop'))rmCar(c);
  readS(q);lastMoney=P.money;chT=popT=envT=0;pause(false);if(q.at)goBack(q.at);else{const m=MIS[S.mi];[P.x,P.z]=m?m.at.p:START;P.gy=hgt(P.x,P.z);scan()}S.at=q.at;save();news('저장한 곳에서 다시 시작한다')}
