/* ───────── 도로표지 ─────────
   방향표지(초록 큰 판), 도로명판(파랑), 규제·지시 표지(속도, 주차금지, 횡단보도 …).
   큰 판의 글씨는 가까운 몇 개만 그때그때 그린다 (SGB 자리 → SGP 판). 세우는 일은 07-fill.js가 부른다. */
const SGF="'Noto Sans KR','Noto Sans CJK KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
// 한글 지명을 로마자로
const roma=t=>{const S=[['대로','-daero'],['로','-ro'],['길','-gil'],['대교',' Bridge'],['공원',' Park'],['공항',' Airport'],['역',' Stn.']];let e='';for(const[a,b]of S)if(t.length>a.length+1&&t.endsWith(a)){e=b;t=t.slice(0,-a.length);break}
  const I='g kk n d tt r m b pp s ss  j jj ch k t p h'.split(' '),V='a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i'.split(' '),F=' k k k n n n t l k m l l l p l m p p t t ng t t k t p t'.split(' '),L={1:'g',2:'kk',4:'n',7:'d',8:'r',16:'m',17:'b',19:'s',20:'ss',21:'ng',22:'j',23:'ch'};let o='';
  const c=[...t].map(k=>{const u=k.charCodeAt(0)-0xac00;return u>=0&&u<11172?[floor(u/588),floor(u%588/28),u%28]:k});
  c.forEach((k,i)=>{if(typeof k=='string'){o+=k;return}const n=c[i+1],p=c[i-1];let a=I[k[0]],f=F[k[2]]||'';if(p&&typeof p!='string'&&k[0]==5){if(p[2]==8||p[2]==4)a='l';else if([16,21,1,17].includes(p[2]))a='n'}
    if(n&&typeof n!='string'&&k[2]){if(n[0]==11)f=L[k[2]]||f;else if([2,6].includes(n[0])||n[0]==5&&(k[2]==1||k[2]==17))f=f=='k'?'ng':f=='t'?'n':f=='p'?'m':f;else if(n[0]==5&&k[2]==4)f='l'}o+=a+V[k[1]]+f});
  return o.charAt(0).toUpperCase()+o.slice(1)+e};
const rrect=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
// 도로명판: 한 장에 모든 도로 이름
const RNL=[...new Set(E.map(e=>e.nm).filter(Boolean))],RNI=new Map(RNL.map((n,i)=>[n,i])),rnC=cv(1024,1024,g=>{const k=.5;g.scale(k,k);g.textBaseline='middle';RNL.forEach((n,i)=>{const x=i%6*341,y=floor(i/6)*60;if(y>1990)return;g.beginPath();g.moveTo(x+3,y+3);g.lineTo(x+306,y+3);g.lineTo(x+336,y+29);g.lineTo(x+306,y+56);g.lineTo(x+3,y+56);g.closePath();g.fillStyle='#fff';g.fill();g.beginPath();g.moveTo(x+6,y+6);g.lineTo(x+304,y+6);g.lineTo(x+331,y+29);g.lineTo(x+304,y+53);g.lineTo(x+6,y+53);g.closePath();g.fillStyle='#1c4f9c';g.fill();g.fillStyle='#fff';g.textAlign='left';g.font=`bold 32px ${SGF}`;g.fillText(n,x+16,y+22,190);g.font=`bold 15px ${SGF}`;g.fillText(roma(n),x+17,y+44,200);g.textAlign='right';g.font=`bold 24px ${SGF}`;g.fillText('1→'+(i*37%180+24),x+306,y+31,84)})});
const rnUV=i=>{const u=i%6*341/2048,v=1-floor(i/6)*60/2048;return[[u,v-59/2048],[u+339/2048,v-59/2048],[u+339/2048,v],[u,v]]};
// 작은 표지 여덟 가지: 50, 30, 주차금지, 유턴금지, 횡단보도, 양보, 직진·우회전, 단속 카메라
const rsC=cv(1024,512,g=>{g.textAlign='center';g.textBaseline='middle';const at=(i,f)=>{g.save();g.translate(i%4*256+128,floor(i/4)*256+128);g.lineCap=g.lineJoin='round';f();g.restore()},disc=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill()},ring=c=>{disc(122,'#f4f4f0');disc(117,'#c8201c');disc(90,c)},arr=(x,y,a,s=1)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-34*s);g.lineTo(30*s,8*s);g.lineTo(-30*s,8*s);g.fill();g.restore()};
  ['50','30'].forEach((t,i)=>at(i,()=>{ring('#fbfbf7');g.fillStyle='#16181b';g.font=`bold 122px ${SGF}`;g.fillText(t,0,6,150)}));
  at(2,()=>{ring('#1f56a8');g.strokeStyle='#c8201c';g.lineWidth=25;g.beginPath();g.moveTo(-70,-70);g.lineTo(70,70);g.stroke()});
  at(3,()=>{ring('#fbfbf7');g.strokeStyle=g.fillStyle='#16181b';g.lineWidth=20;g.beginPath();g.moveTo(34,56);g.lineTo(34,-14);g.arc(0,-14,34,0,PI,true);g.lineTo(-34,18);g.stroke();arr(-34,34,PI,.95);g.strokeStyle='#c8201c';g.lineWidth=20;g.beginPath();g.moveTo(-64,-64);g.lineTo(64,64);g.stroke()});
  at(4,()=>{const p=k=>{g.beginPath();g.moveTo(0,-118*k);g.lineTo(116*k,-34*k);g.lineTo(100*k,112*k);g.lineTo(-100*k,112*k);g.lineTo(-116*k,-34*k);g.closePath();g.fill()};g.fillStyle='#f4f4f0';p(1);g.fillStyle='#1f56a8';p(.94);g.fillStyle='#f4f4f0';g.beginPath();g.moveTo(0,-82);g.lineTo(78,72);g.lineTo(-78,72);g.fill();g.fillStyle=g.strokeStyle='#16181b';g.beginPath();g.arc(4,-24,11,0,7);g.fill();g.lineWidth=13;g.beginPath();g.moveTo(2,-6);g.lineTo(-2,26);g.lineTo(-20,58);g.moveTo(-2,26);g.lineTo(18,58);g.moveTo(0,2);g.lineTo(-20,18);g.moveTo(2,2);g.lineTo(22,14);g.stroke()});
  at(5,()=>{const p=(k,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(-118*k,-92*k-8);g.lineTo(118*k,-92*k-8);g.lineTo(0,112*k-8);g.closePath();g.fill()};p(1,'#c8201c');p(.68,'#fbfbf7');g.fillStyle='#16181b';g.font=`bold 42px ${SGF}`;g.fillText('양보',0,-34)});
  at(6,()=>{disc(122,'#f4f4f0');disc(116,'#1f56a8');g.fillStyle=g.strokeStyle='#f4f4f0';g.lineWidth=22;g.beginPath();g.moveTo(-16,74);g.lineTo(-16,-30);g.moveTo(-16,30);g.lineTo(34,30);g.lineTo(34,24);g.stroke();arr(-16,-46,0);arr(52,28,PI/2,.8)});
  at(7,()=>{rrect(g,-118,-92,236,184,18);g.fillStyle='#f4f4f0';g.fill();rrect(g,-111,-85,222,170,13);g.fillStyle='#1f56a8';g.fill();g.fillStyle='#f4f4f0';rrect(g,-74,-56,96,56,8);g.fill();g.beginPath();g.moveTo(26,-42);g.lineTo(66,-60);g.lineTo(66,4);g.lineTo(26,-14);g.fill();disc(0,'#fff');g.font=`bold 40px ${SGF}`;g.fillText('과속단속',0,46,196)})});
const rsUV=i=>{const u=i%4/4,v=1-floor(i/4)/2;return[[u,v-.5],[u+.25,v-.5],[u+.25,v],[u,v]]};
// 고속화도로 표지 열여섯 칸: 80, 40, 진입금지, 이륜차·보행 금지, 자동차전용도로, 합류, 높이제한, 88, 갈매기, 안전거리, 미끄럼, 갓길, 과속단속, 100m 앞, 지하차도 전조등, 합류 양보
const xsC=cv(1024,1024,g=>{g.textAlign='center';g.textBaseline='middle';const K='#16181b',R_='#c8201c',W_='#fbfbf7',Y_='#f6c21c',at=(i,f)=>{g.save();g.translate(i%4*256+128,floor(i/4)*256+128);g.lineCap=g.lineJoin='round';f();g.restore()},disc=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill()},ring=(c=W_)=>{disc(122,'#f4f4f0');disc(117,R_);disc(90,c)},tx=(t,y,s,c=K,m=200)=>{g.fillStyle=c;g.font=`bold ${s}px ${SGF}`;g.fillText(t,0,y,m)},ln=(w,...p)=>{g.lineWidth=w;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()},
   tri=()=>{for(const[k,c]of[[1,R_],[.74,Y_]]){g.fillStyle=c;g.beginPath();g.moveTo(0,-112*k+8);g.lineTo(122*k,96*k+8);g.lineTo(-122*k,96*k+8);g.closePath();g.fill()}g.strokeStyle=g.fillStyle=K},rc=(c,w=238,h=200)=>{rrect(g,-w/2,-h/2,w,h,18);g.fillStyle='#f4f4f0';g.fill();rrect(g,-w/2+8,-h/2+8,w-16,h-16,12);g.fillStyle=c;g.fill()},car=(c,y=0,k=1)=>{g.fillStyle=c;rrect(g,-62*k,y-8*k,124*k,40*k,10*k);g.fill();g.beginPath();g.moveTo(-42*k,y-6*k);g.lineTo(-28*k,y-42*k);g.lineTo(28*k,y-42*k);g.lineTo(42*k,y-6*k);g.fill();g.fillRect(-54*k,y+28*k,22*k,18*k);g.fillRect(32*k,y+28*k,22*k,18*k)};
  ['80','40'].forEach((t,i)=>at(i,()=>{ring();tx(t,6,122,K,150)}));
  at(2,()=>{disc(122,'#f4f4f0');disc(116,R_);g.fillStyle='#fff';g.fillRect(-82,-22,164,44);tx('진입금지',-58,36,'#fff',150)});
  at(3,()=>{ring();g.strokeStyle=g.fillStyle=K;g.lineWidth=10;for(const x of[-40,40]){g.beginPath();g.arc(x,30,22,0,7);g.stroke()}ln(12,[-40,30],[-10,2],[24,2],[40,30]);ln(10,[24,2],[14,-30],[34,-34]);g.beginPath();g.arc(-4,-48,13,0,7);g.fill();ln(14,[-6,-34],[-16,0]);g.strokeStyle=R_;ln(18,[-62,-62],[62,62])});
  at(4,()=>{disc(122,'#f4f4f0');disc(116,'#1f56a8');car('#fff',-8,1.05);tx('자동차전용',66,32,'#fff',140)});
  at(5,()=>{tri();ln(20,[0,84],[0,-28]);ln(18,[46,80],[40,44],[4,16]);g.beginPath();g.moveTo(0,-62);g.lineTo(26,-18);g.lineTo(-26,-18);g.fill()});
  at(6,()=>{ring();tx('4.5m',4,64,K,150);g.fillStyle=K;for(const s of[-1,1]){g.beginPath();g.moveTo(0,s*44);g.lineTo(24,s*78);g.lineTo(-24,s*78);g.fill()}});
  at(7,()=>{g.beginPath();g.moveTo(-96,-96);g.quadraticCurveTo(0,-124,96,-96);g.lineTo(96,20);g.quadraticCurveTo(84,92,0,120);g.quadraticCurveTo(-84,92,-96,20);g.closePath();g.fillStyle='#f4f4f0';g.fill();g.save();g.scale(.91,.91);g.fillStyle='#1f6fb4';g.fill();g.beginPath();g.moveTo(-96,-96);g.quadraticCurveTo(0,-124,96,-96);g.lineTo(96,20);g.quadraticCurveTo(84,92,0,120);g.quadraticCurveTo(-84,92,-96,20);g.closePath();g.fill();g.restore();tx('올림픽대로',-62,30,'#fff',150);tx('88',22,112,'#fff',150)});
  at(8,()=>{g.fillStyle=Y_;g.fillRect(-120,-120,240,240);g.strokeStyle=K;g.lineJoin='miter';g.lineCap='butt';ln(58,[-44,-112],[52,0],[-44,112])});
  at(9,()=>{rc(Y_);tx('안전거리',-36,52,K,210);tx('확보',34,58,K,210)});
  at(10,()=>{tri();car(K,-4,.62);g.lineWidth=9;for(const x of[-28,28]){g.beginPath();g.moveTo(x,34);g.bezierCurveTo(x+22,48,x-22,60,x,80);g.stroke()}});
  at(11,()=>{rc('#fbfbf7');tx('갓길 주정차',-38,42,K,210);tx('금 지',30,62,R_,210)});
  at(12,()=>{rc('#1f56a8');g.fillStyle='#fff';rrect(g,-72,-66,92,54,8);g.fill();g.beginPath();g.moveTo(26,-52);g.lineTo(66,-70);g.lineTo(66,-8);g.lineTo(26,-26);g.fill();tx('과속단속',18,42,'#fff');tx('80 km/h',62,40,'#ffd84a')});
  at(13,()=>{rc('#1f56a8',150,238);tx('100',-50,60,'#fff',130);g.strokeStyle='#fff';ln(6,[-50,-8],[50,-8]);tx('m 앞',46,50,'#fff',120)});
  at(14,()=>{rc(Y_);tx('터널·지하차도',-36,36,K,216);tx('전조등 켜기',32,44,K,212)});
  at(15,()=>{rc(Y_);tx('합류 주의',-34,50,K,210);tx('양보 운전',34,50,K,210)})});
{const t=tex(xsC);MAT.xs=M({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.2,roughness:.45,alphaTest:.5});LODR.xs=300}
const xsUV=i=>{const u=i%4/4,v=1-floor(i/4)/4;return[[u,v-.25],[u+.25,v-.25],[u+.25,v],[u,v]]};
{const rnT=tex(rnC),rsT=tex(rsC),m=t=>M({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.16,roughness:.45,alphaTest:.5});MAT.rn=m(rnT);MAT.rs=m(rsT);LODR.rn=190;LODR.rs=230}
// 기둥에 단 작은 표지. (x,z)에 서서 ry 쪽을 본다
const GVM=0x8b9296,MSG=[];
function miniSign(x,y,z,ry,ks){MSG.push([x,y,z,ry,ks[0]]);chunk(x,z);setP(x,y,z,ry);B.flat.geo(CYL,0,1.6,0,GVM,.045,3.3,.045);B.flat.box(0,-.02,0,.3,.1,.3,0x6d7377);ks.forEach((k,i)=>{const Y=2.35-i*.78;B.rs.wall(0,Y,.075,.76,.76,0,0xffffff,rsUV(k));B.flat.geo(CYL,0,Y+.38,.03,GVM,.04,.12,.04);if(HQ){B.flat.box(0,Y+.2,.045,.3,.05,.03,GVM);B.flat.box(0,Y+.5,.045,.3,.05,.03,GVM)}});XF=null}
// 네거리 모퉁이의 도로명판. L: [이름, 판이 뻗는 방향]
function nameSign(x,y,z,L){MSG.push([x,y,z,L[0][1]-PI/2,9]);chunk(x,z);setP(x,y,z,0);B.flat.geo(CYL,0,1.75,0,GVM,.05,3.5,.05);B.flat.geo(SPH,0,3.52,0,GVM,.08,.08,.08);B.flat.box(0,-.02,0,.32,.1,.32,0x6d7377);L.forEach(([n,h],i)=>{const k=RNI.get(n);if(k==null||k>197)return;const Y=3.02-i*.42;sub(0,0,h-PI/2,()=>{B.flat.box(1.02,Y+.05,0,1.75,.24,.03,0xc9ced1);for(const s of[1,-1])B.rn.wall(1.06,Y,s*.022,2,.35,s>0?0:PI,0xffffff,rnUV(k));B.flat.box(0,Y+.08,0,.14,.18,.14,0x6d7377)})});XF=null}
/* 방향표지: 기둥, 두 가닥 팔, 테두리와 뒤판은 도시 묶음에 넣고 글씨 판만 따로 */
const SGB=[],SGP=[];
function guideSign(x,y,z,ry,W,o){const H=W*.42,cx=-W/2-1.3,y0=5.55;chunk(x,z);setP(x,y,z,ry);const F=B.flat;F.box(0,-.1,0,.8,.35,.8,0x8d887e);for(const a of[-1,1])for(const b of[-1,1])F.box(a*.28,.25,b*.28,.07,.12,.07,0x4b5156);F.geo(CYL,0,4.3,0,GVM,.17,8.6,.17);F.geo(SPH,0,8.6,0,GVM,.18,.1,.18);
  for(const q of[.24,.76]){F.box(cx/2-W/4,y0+H*q,-.16,-cx+W/2,.17,.17,GVM);F.box(-.02,y0+H*q-.09,-.02,.5,.34,.46,0x6d7377)}for(let i=0;i<3;i++)F.box(-.25-i*.33,y0+H*.24+.1,-.16,.06,H*.52,.06,GVM);for(const q of[-.36,0,.36])F.box(cx+q*W,y0+.1,-.06,.1,H-.2,.09,0xa9b0b4);F.box(cx,y0,0,W,H,.05,0x9aa1a5);F.box(cx,y0-.03,.01,W+.06,.05,.09,0xc9ced1);F.box(cx,y0+H-.02,.01,W+.06,.05,.09,0xc9ced1);addCol(0,0,.4,.4,7);
  const S=sin(ry),Q=cos(ry);SGB.push({x:x+cx*Q+.04*S,y:y+y0+H/2,z:z-cx*S+.04*Q,h:ry,W,H,o,m:null});XF=null}
// 판 그림: 갈림길 모양 화살표와 지명(한글, 로마자), 아래에는 교차하는 길 이름
function drawGuide(g,W,H,o){const P='#0a5638';g.fillStyle=P;g.fillRect(0,0,W,H);const r=g.createLinearGradient(0,0,0,H);r.addColorStop(0,'#ffffff14');r.addColorStop(1,'#00000022');g.fillStyle=r;g.fillRect(0,0,W,H);g.strokeStyle='#f6f7f4';g.lineWidth=H*.016;rrect(g,H*.032,H*.032,W-H*.064,H-H*.064,H*.07);g.stroke();
  const by=H*.93,cx=W/2,cy=H*(o.u?.7:.6),w=H*.075,up=H*.41;g.strokeStyle=g.fillStyle='#f6f7f4';g.lineWidth=w;g.lineCap='butt';g.lineJoin='round';const head=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-w*1.75);g.lineTo(w*1.4,w*.5);g.lineTo(-w*1.4,w*.5);g.fill();g.restore()};
  g.beginPath();g.moveTo(cx,by);g.lineTo(cx,o.u?up+w:cy);g.stroke();if(o.u)head(cx,up+w*.9,0);for(const[t,s]of[[o.l,-1],[o.r,1]])if(t){g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+s*W*.105,cy);g.stroke();head(cx+s*W*.115,cy,s*PI/2)}
  g.textAlign='center';g.textBaseline='middle';const nm=(t,x,y,m,k=1)=>{g.fillStyle='#f6f7f4';g.font=`bold ${H*.2*k}px ${SGF}`;g.fillText(t,x,y,m);g.font=`bold ${H*.088*k}px ${SGF}`;g.fillText(roma(t),x,y+H*.158*k,m)};
  if(o.u)nm(o.u,cx,H*.155,W*.5,.93);if(o.l)nm(o.l,W*.19,cy-H*.05,W*.3);if(o.r)nm(o.r,W*.81,cy-H*.05,W*.3);
  if(o.n){const x=W*.045,y=H*.085,q=min(W*.21,H*.13*o.n.length*.82+H*.1);rrect(g,x,y,q,H*.155,H*.03);g.fillStyle='#f6f7f4';g.fill();rrect(g,x+H*.012,y+H*.012,q-H*.024,H*.131,H*.022);g.fillStyle='#1c4f9c';g.fill();g.fillStyle='#fff';g.font=`bold ${H*.1}px ${SGF}`;g.fillText(o.n,x+q/2,y+H*.083,q-H*.05)}
  if(o.d){g.textAlign='right';g.fillStyle='#f6f7f4';g.font=`bold ${H*.115}px ${SGF}`;g.fillText(o.d+'m',W*.955,H*.165)}}
let sgT=0;function signStep(){if(++sgT%6)return;const X=cam.position.x,Z=cam.position.z,L=[];for(const s of SGB){const dx=X-s.x,dz=Z-s.z,d=hypot(dx,dz);if(d<240&&dx*sin(s.h)+dz*cos(s.h)>0)L.push([d,s])}L.sort((a,b)=>a[0]-b[0]);const N=HQ?12:6,K=new Set(L.slice(0,N).map(q=>q[1]));for(const p of SGP)if(p.s&&!K.has(p.s)){p.s.m=null;p.s=null;p.m.visible=false}
  let n=0;for(const[,s]of L.slice(0,N)){if(s.m||n++>1)continue;let p=SGP.find(p=>!p.s);if(!p){const c=cv(HQ?1024:512,HQ?430:215,()=>{}),t=tex(c),m=new T.Mesh(new T.PlaneGeometry(1,1),M({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.2,roughness:.5}));scene.add(m);p={c,t,m};SGP.push(p)}p.s=s;s.m=p;(s.o.f||drawGuide)(p.c.getContext('2d'),p.c.width,p.c.height,s.o);p.t.needsUpdate=true;p.m.position.set(s.x,s.y,s.z);p.m.rotation.y=s.h;p.m.scale.set(s.W-.06,s.H-.06,1);p.m.visible=true}}
function placeSigns(){const TG=new Map(),tk=(x,z)=>floor(x/3)+floor(z/3)*99991;for(const l of TR)for(const t of l){const k=tk(t[0],t[1]),c=TG.get(k);c?c.push(t):TG.set(k,[t])} // 나무 찾기용 3m 격자
 const trAt=(a,b)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const c=TG.get(tk(a+i*3,b+j*3));if(c&&c.some(t=>abs(t[0]-a)+abs(t[1]-b)<2.6))return true}return false};
 for(const e of E)for(const f of[0,1]){const n=f?e.b:e.a,dr=f?1:-1,J=f?e.j1:e.j0,S=j=>f?e.L-j:j;if(n.e.length<3||n.rot)continue;
  const it=[];{const[,,p]=off(e,S(J+24),0),h=atan2(p.tx*dr,p.tz*dr);for(const k of n.e){if(k==e.i)continue;const o=E[k],F=o.a===n,q=at(o,F?14:o.L-14);it.push([ang(atan2(q.x-n.x,q.z-n.z)-h),(F?o.b:o.a).n,o.nm])}}
  const pk=(c,m)=>it.filter(q=>abs(q[0]-c)<m).sort((a,b)=>abs(a[0]-c)-abs(b[0]-c))[0],u=pk(0,.62),l=it.filter(q=>q!==u&&q[0]>0).sort((a,b)=>abs(a[0]-1.57)-abs(b[0]-1.57))[0],r=it.filter(q=>q!==u&&q[0]<0).sort((a,b)=>abs(a[0]+1.57)-abs(b[0]+1.57))[0],cr=(l||r||[])[2];
  if(e.hw>=8&&e.L>=90&&(HQ||e.hw>=10)){const s=S(J+24),[x,z,p]=off(e,s,dr*(e.hw+.6));guideSign(x,roadY(e,s),z,atan2(p.tx*dr,p.tz*dr)+PI,e.n>3?7.8:5.8,{u:u&&u[1],l:l&&l[1],r:r&&r[1],n:cr&&cr!=e.nm?cr:e.nm,d:e.n>3?Math.round((J+24)/10)*10||10:0})}
  if(e.br||e.el||(e.xp||e.rp)||e.hw<6)continue;
  // 모퉁이 도로명판
  {const s=S(J+1.2),[x,z,p]=off(e,s,-dr*(e.hw+1.5));if(!inAs(x,z,e,.6)){const q=(l||r);nameSign(x,roadY(e,s)+.12,z,[[e.nm,atan2(p.tx*dr,p.tz*dr)+PI],...(q&&q[2]&&q[2]!=e.nm?[[q[2],atan2(p.tx*dr,p.tz*dr)+(l?1:-1)*PI/2+PI]]:[])])}}
  if(!HQ&&e.hw<8||e.L<70)continue;
  const ms=(s0,k)=>{let s=s0;for(const q of[0,2.5,-2.5,4.5,-4.5]){const[a,b]=off(e,s0+q,dr*(e.hw+.75));if(!trAt(a,b)){s=s0+q;break}}const[x,z,p]=off(e,s,dr*(e.hw+.75));if(!inAs(x,z,e,1))miniSign(x,roadY(e,s)+.1,z,atan2(p.tx*dr,p.tz*dr)+PI,k)};
  ms(S(J+11),[4]);const o=f?e.j0:e.j1;ms(S(e.L-o-15.5),[e.hw>=9?0:1,...(e.hw>=10&&e.i%3==0?[7]:[])]);if(e.L>130)ms(S(e.L*.5+3),e.hw>=9&&e.i%2?[3,2]:[2])}}

/* 지하철 입구 기둥 (실물 사진을 보고 만들었다): 모서리가 둥근 짙은 회색 기둥에 노란 전동차 표시, 출입구 번호, 세로로 쓴 역 이름, 영문, 노선 동그라미.
   SBC: 역 번호를 이어 세는 기준 [첫 역, 번호, 방향]. 확실한 노선만 적었다 */
const sbN=new Set(),SBF="'Noto Sans KR','Noto Sans CJK KR',sans-serif",SBC={'2호선':['시청',201,1],'3호선':['종로3가',329,1],'4호선':['서울역',426,1],'5호선':['광화문',533,1],'6호선':['합정',622,1],'7호선':['도봉산',710,1]},SBA={서울역:'A01',공덕:'A02',홍대입구:'A03',디지털미디어시티:'A04',김포공항:'A05'},SB1={서울역:133,시청:132,종각:131,종로3가:130,종로5가:129,동대문:128,동묘앞:127,신설동:126,제기동:125,청량리:124};
const sbCode=(l,k)=>{if(/공항/.test(l.n))return SBA[k]||'';if(l.n=='1호선')return SB1[k]||'';if(l.n=='경의중앙선'&&k=='홍대입구')return'K314';const a=SBC[l.n];if(!a)return'';const i=l.l.indexOf(k),j=l.l.indexOf(a[0]);return i<0||j<0?'':a[1]+(i-j)*a[2]};
function subPole(k,ls){for(const s of[-1,1])B.flat.box(s*1.06,0,3.32,.36,2.72,.36,0x3a3b3e);const X=XF,W=1.02,D=.46,H=5.4,px=2.05,pz=3.3,nm=stN(k).replace(/역$/,'')||k,nM=k=='서울역'?'서울역':nm,ex=1+floor(hs2(k.length*7+k.charCodeAt(0)%97,k.charCodeAt(k.length-1)%89)*8),L=ls.slice(0,4),en=(STN[k].en||'').replace(/University|Univ\.?/,'Univ.');
 // 몸통: 둥근 모서리, 옆면은 금속
 {const r=.13,q=[];for(const[cx,cz,a0]of[[W/2-r,D/2-r,0],[-W/2+r,D/2-r,PI/2],[-W/2+r,-D/2+r,PI],[W/2-r,-D/2+r,PI*1.5]])for(let i=0;i<=(touch?2:5);i++){const a=a0+i/(touch?2:5)*PI/2;q.push([cx+cos(a)*r,cz+sin(a)*r])}
  for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],l=hypot(b[0]-a[0],b[1]-a[1])||1,N=[(b[1]-a[1])/l,0,-(b[0]-a[0])/l];B.paint.poly([[px+a[0],0,pz+a[1]],[px+a[0],H,pz+a[1]],[px+b[0],H,pz+b[1]],[px+b[0],0,pz+b[1]]].reverse(),N,col(abs(N[2])>.98?0x2c2d30:0x74706a))}
  B.flat.poly(q.map(([a,b])=>[px+a,H,pz+b]).reverse(),[0,1,0],col(0x55524d))}
 B.flat.box(px,-.1,pz,W+.24,.2,D+.24,0x6d7073);B.flat.box(px,H,pz,W-.1,.05,D-.1,0x8d8982);addCol(px,pz,W+.1,D+.1,5.4);
 if(sbN.has(k))return;sbN.add(k);const ry=atan2(X.s,X.c),at=(x,z)=>[X.x+x*X.c+z*X.s,X.z-x*X.s+z*X.c];
 const face=(g,w,h)=>{const u=w/200,Y='#f6a81c',tx=(t,y,p,c='#f2f2f0',f=700,mw=184)=>{g.fillStyle=c;g.font=`${f} ${p*u}px ${SBF}`;g.fillText(t,w/2,y*u,mw*u)};g.fillStyle='#2c2d30';g.fillRect(0,0,w,h);g.fillStyle='#ffffff0a';g.fillRect(0,0,3*u,h);g.fillRect(w-3*u,0,3*u,h);g.textAlign='center';g.textBaseline='middle';
  // 노란 바탕 전동차: M 글자와 선로
  g.fillStyle=Y;g.fillRect(24*u,14*u,152*u,104*u);const K='#26272a';g.strokeStyle=g.fillStyle=K;g.lineWidth=7*u;g.beginPath();g.roundRect(62*u,26*u,76*u,56*u,15*u);g.stroke();g.font=`900 ${30*u}px Arial,${SBF}`;g.fillText('M',w/2,46*u);g.fillRect(64*u,60*u,72*u,5*u);for(const q of[80,120]){g.beginPath();g.arc(q*u,72*u,4.5*u,0,7);g.fill()}g.lineWidth=5*u;for(const q of[-1,1]){g.beginPath();g.moveTo((100+q*22)*u,84*u);g.lineTo((100+q*46)*u,110*u);g.stroke()}for(const[y,a]of[[92,34],[104,46]]){g.fillRect((100-a)*u,y*u,a*2*u,4.5*u)}
  tx(ex,168,92,Y,900);tx('출입구',222,30,Y,800);tx('Entrance',251,23,Y,600);
  // 세로 역 이름
  const n=L.length,cr=min(74,(h/u-16-272-44-min(82,120)*[...nM].length)/n/2-4,n>3?48:74)<38?40:min(74,(h/u-332-82*[...nM].length)/n/2-4),y1=h/u-16-n*(cr*2+8),T=[...nM],y0=272,eh=34,p=min(82,(y1-eh-y0-10)/T.length);T.forEach((c,i)=>tx(c,y0+p*(i+.5),min(78,p*.95),'#f4f4f2',800));tx(en,y0+p*T.length+eh*.62,25,'#e8e8e6',600);
  // 노선 동그라미
  const yy=max(y1,y0+p*T.length+eh+6);L.forEach((l,i)=>{const y=yy+cr+i*(cr*2+8),c=sbCode(l,k),t=l.n.replace(/^경의중앙선$/,'경의·중앙').replace(/^수인분당선$/,'수인·분당').replace(/공항철도.*/,'공항철도').replace(/ .*방면/,'');g.fillStyle=l.c;g.beginPath();g.arc(w/2,y*u,cr*u,0,7);g.fill();g.strokeStyle='#f2f2f0';g.lineWidth=4*u;g.stroke();if(c)tx(c,y-cr*.34,cr*.56,'#fff',700,cr*1.5);tx(t,y+(c?cr*.24:0),cr*(t.length>4?.5:t.length>3?.54:.66),'#fff',800,cr*1.78)})};
 // 계단 앞기둥: 짙은 바탕에 흰 세로 글씨
 const sd=(g,w,h)=>{g.fillStyle='#2c2d30';g.fillRect(0,0,w,h);g.fillStyle='#f4f4f2';g.textAlign='center';g.textBaseline='middle';const T=[...nM],p=min(w*1.02,h*.94/T.length);T.forEach((c,i)=>{g.font=`800 ${min(w*.8,p*.92)}px ${SBF}`;g.fillText(c,w/2,h/2+(i-(T.length-1)/2)*p)})};
 for(const s of[1,-1]){const[a,b]=at(px,pz+s*(D/2+.012));label(W-.26,H-.24,a,X.y+H/2,b,ry+(s>0?0:PI),face,1)}
 for(const s of[-1,1]){const[a,b]=at(s*1.06,3.505);label(.3,1.45,a,X.y+1.95,b,ry,sd,1)}}
