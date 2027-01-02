/* 주차장 표지와, 칸에 세워지는 차들 */
{const pl=(w,h,W,H,f)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex(cv(W,H,g=>f(g,W,H)))})),F=(g,t,x,y,s,c)=>{g.fillStyle=c;g.font=`800 ${s}px 'Noto Sans KR','Noto Sans CJK KR',sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)};
 const A=pl(1.9,3.2,256,431,(g,W,H)=>{g.fillStyle='#1f56b8';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=7;g.strokeRect(10,10,W-20,H-20);F(g,'P',W/2,128,200,'#fff');F(g,'공영주차장',W/2,262,44,'#fff');g.fillStyle='#fff';g.fillRect(24,298,W-48,108);F(g,'1회 주차',W/2,326,34,'#1f56b8');F(g,'₩2,000',W/2,374,48,'#c22a22')});
 for(const l of PKL){const g=new T.Group(),S=sin(l.ry),K=cos(l.ry),at=(u,v)=>[l.x+u*K+v*S,l.z-u*S+v*K];for(const s of[1,-1]){const[a,b]=at(-l.w/2+1,l.d/2+.5+s*.12),m=A.clone();m.position.set(a,l.y+4,b);m.rotation.y=l.ry+(s>0?0:PI);g.add(m)}scene.add(g);chunks.push({g,x:l.x,z:l.z,r:260});}}
// 가까운 주차장의 빈칸에 세운다
function lotPark(c){if(c.s.L>5.4||c.bike)return false;const l=PKL.concat(PKD).filter(l=>{const d=hypot(l.x-P.x,l.z-P.z);return d<185&&d>(started?62:0)}).sort((a,b)=>hypot(a.x-P.x,a.z-P.z)-hypot(b.x-P.x,b.z-P.z)).slice(0,3);if(!l.length)return false;for(let k=0;k<12;k++){const[x,z,h,y,f]=pick(pick(l).st);if(started&&near({x,z})<(y?26:34))continue;if(cars.some(o=>o!==c&&hypot(o.x-x,o.z-z)<2.3))continue;Object.assign(c,{x:x+rr2(-.12,.12),z:z+rr2(-.15,.15),y:hgt(x,z,y),h:h+(!f&&Math.random()<.35?PI:0)+rr2(-.03,.03),vx:0,vz:0,hp:c.s.hp});return true}return false}
/* 주차장에 세운 내 차는 그대로 남는다 (세 대까지) */
function keepCar(c){const l=pkAt(c.x,c.z);if(!l||mis||wanted||c.rot||c.role!='left'||c.hp<=0)return;S.pk=(S.pk||[]).slice(-2);const k={t:c.t,c:c.col,hp:Math.round(c.hp),x:+c.x.toFixed(2),z:+c.z.toFixed(2),h:+c.h.toFixed(3),n:l.n};S.pk.push(k);c.kept=k;if(P.money>=2000)pay(2000,l.n);news(`${l.n}에 세웠다. 나중에 와도 그대로 있다`);save()}
function keptStep(){for(const c of[...cars])if(c.kept&&c!==P.car&&(!(S.pk||[]).includes(c.kept)||c.hp<=0||near(c)>215)){if(c.hp<=0)S.pk=(S.pk||[]).filter(k=>k!==c.kept);rmCar(c)}
 for(const k of S.pk||[]){if(!SPEC[k.t]||hypot(k.x-P.x,k.z-P.z)>170||cars.some(c=>c.kept===k))continue;for(const o of[...cars])if(o.role=='parked'&&hypot(o.x-k.x,o.z-k.z)<2.4)park(o);const c=mkCar(k.t,k.x,k.z,k.h,k.c);c.y=hgt(k.x,k.z);c.role='left';c.mine=true;c.kept=k;c.hp=k.hp}}
const takeCar=c=>{if(!c.kept)return;S.pk=(S.pk||[]).filter(k=>k!==c.kept);c.kept=null;save()};
// 본사 로비의 전시차: 가까이 가면 세운다. 몰고 나가면 그 자리는 멀리 갔다 올 때까지 비어 있다
function hqStep(){if(!HQC.length)return;const d=hypot(HQC[0].x-P.x,HQC[0].z-P.z);if(d>190){for(const q of HQC){if(q.c&&q.c!==P.car&&cars.includes(q.c)&&near(q.c)>150)rmCar(q.c);q.c=null}return}
 if(d>120)return;const R=[/^(현대|제네시스)/,/^기아/],L=hqStep.L||(hqStep.L=R.map(r=>Object.keys(SPEC).filter(k=>r.test(SPEC[k].n)&&SPEC[k].L<5.1&&!SPEC[k].bike)));HQC.forEach((q,i)=>{if(q.c||touch&&i%2)return;const l=L[q.k],c=mkCar(l[(i*(q.k?1:1)+(q.k?0:0))%l.length],q.x,q.z,q.h);c.y=hgt(q.x,q.z);c.role='left';q.c=c})}
const nearLot=()=>PKL.slice().sort((a,b)=>hypot(a.x-P.x,a.z-P.z)-hypot(b.x-P.x,b.z-P.z))[0];

// 쿠팡 물류센터의 배송차: 자리는 CPC (07-c-coupang.js). 가까이 가면 몇 대씩 세운다
let cpBox=null;
function cpTruck(c){if(!cpBox){const tx=(w,h,f)=>new T.MeshLambertMaterial({map:tex(cv(w,h,g=>{g.fillStyle='#f4f5f5';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';f(g,w,h)}))}),nm=(g,x,y,s)=>{g.font=`900 ${s}px ${FONT}`;g.textAlign='left';const a=g.measureText('쿠').width;g.fillStyle='#6b2a1c';g.fillText('쿠',x-a,y);g.fillStyle='#d8342a';g.fillText('팡',x,y);g.textAlign='center'},
   side=tx(512,256,(g,w,h)=>{g.fillStyle='#2f9fd8';g.fillRect(0,h*.84,w,h*.16);nm(g,w*.5,h*.36,h*.42);g.fillStyle='#2b3a46';g.font=`800 ${h*.17}px ${FONT}`;g.fillText('로켓배송',w*.5,h*.69)}),back=tx(256,256,(g,w,h)=>{nm(g,w*.5,h*.34,h*.3);g.strokeStyle='#9aa2a6';g.lineWidth=5;g.strokeRect(8,8,w-16,h-16);g.beginPath();g.moveTo(w/2,8);g.lineTo(w/2,h-8);g.stroke()}),pl=new T.MeshLambertMaterial({color:0xf4f5f5});
   cpBox=new T.Mesh(new T.BoxGeometry(1,1,1),[side,side,pl,pl,pl,back])}
 const m=cpBox.clone(),s=c.s;m.scale.set(s.w+.06,1.95,s.L*.66);m.position.set(0,1.7,-s.L*.16);c.bd.add(m);return c}
function cpStep(){if(!CPC.length)return;const d=hypot(CPC[0].x-P.x,CPC[0].z-P.z);if(d>230){for(const q of CPC)if(q.c){if(q.c!==P.car&&!q.c.kept&&cars.includes(q.c)&&near(q.c)>150)rmCar(q.c);q.c=null}return}
 let on=0;for(const q of CPC){if(q.c&&!cars.includes(q.c))q.c=null;if(q.c)on++}const R=touch?55:95,M=touch?10:26;
 const L=CPC.map(q=>[hypot(q.x-P.x,q.z-P.z,(q.y-P.gy)*2.5),q]).sort((a,b)=>a[0]-b[0]);for(const[e,q]of L.slice().reverse())if(q.c&&q.c!==P.car&&!q.c.mine&&e>R*1.25){rmCar(q.c);q.c=null;on--}
 let n=0;for(const[e,q]of L){if(e>R||on>=M||n>2)break;if(q.c||q.u&&q.u>clockT||cars.some(c=>hypot(c.x-q.x,c.z-q.z)<3&&abs(c.y-q.y)<2))continue;const c=q[4]=='c'?mkCar(pick(PKC),q.x,q.z,q.h):mkCar('truck',q.x,q.z,q.h,q[4]=='k'?0xf4f4f2:pick([0x3c6fb4,0xf2f1ee,0x4a7f5a]));if(q[4]=='k'){cpTruck(c);c.cp=1}c.y=q.y;c.role='left';q.c=c;on++;n++}}
