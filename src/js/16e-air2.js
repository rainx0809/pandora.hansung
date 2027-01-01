/* ───────── 계류장에서 일하는 차들 ─────────
   수하물 견인차, 지게차, 급유차, 기내식차, 램프버스, 안내차가 정해진 길을 돌고, 비행기나 사람이 앞에 있으면 선다.
   견인차는 비행기가 뒤로 나갈 때 밀어 준다. 출입문은 다가가면 열린다 */
const GSE={v:[],p:[],pal:[],g:null,rad:null,in:0};
function gseMesh(t,parts=['paint','flat','neon','glassB','gl']){const C=GSE.c||(GSE.c={});if(!C[t]){const o=B,x=XF,b={};for(const k of parts)b[k]=new Batch();B=b;XF={x:0,y:0,z:0,s:0,c:1};GSEB[t]();C[t]=parts.filter(k=>b[k].p.length).map(k=>[b[k].build(),k]);B=o;XF=x}const g=new T.Group();for(const[q,k]of C[t]){const m=new T.Mesh(q,k=='gl'?CM_.glass:MAT[k]);m.castShadow=k!='neon'&&k!='gl';if(k=='gl')m.renderOrder=2;g.add(m)}GSE.g.add(g);return g}
function gseInit(){GSE.g=new T.Group();scene.add(GSE.g);const cv2=p=>{const c=new T.CatmullRomCurve3(p.map(([x,z])=>new T.Vector3(AFX+x,0,AFZ+z)),true,'centripetal');c.arcLengthDivisions=800;c.L=c.getLength();return c};
 const A=cv2([[25.8,140],[25.8,90],[25.8,30],[25.8,-30],[25.8,-90],[25.8,-126],[25.4,-131],[24,-133],[22.6,-131],[22.2,-126],[22.2,-90],[22.2,-30],[22.2,30],[22.2,90],[22.2,140],[22.6,145],[24,147],[25.4,145]]),R=cv2([[25.8,120],[25.8,0],[25.8,-122],[22,-131],[10,-133],[-18,-133],[-27,-129],[-31,-120],[-31,-60],[-31,0],[-31,60],[-31,126],[-27,138],[-14,143],[12,143],[22,138],[25.8,130]]),K1=cv2([[-7,158.5],[6,158.5],[16,158.5],[18.6,162],[18.6,170],[15,175.6],[6,176.5],[-6,175.6],[-9,170],[-9,162]]),K2=cv2([[30,162.6],[44,162.6],[48,165],[48,173],[44,176.6],[30,176.6],[26.4,173],[26.4,165]]);
 const add=(t,p,s,v,o={})=>GSE.v.push({t,p,s:s*p.L,v:0,mx:v,w:0,l:{fuel:4.6,food:4.2,bus:6.4}[t]||2.2,m:gseMesh(t),tr:(o.tr||[]).map(k=>gseMesh(k)),st:o.st||0,ns:0,lf:t=='fork'?gseMesh('lift').add(Object.assign(gseMesh('pal'),{})):null,ly:0});
 add('tug',A,.02,5.5,{tr:['cart','cart','cart'],st:38});add('fork',K1,.1,2.6,{st:17});add('fork',K2,.3,2.4,{st:13});add('fol',R,.4,9);add('fuel',A,.3,6,{st:60});if(!touch){add('tug',A,.55,5.5,{tr:['dolly','dolly'],st:45});add('fork',K1,.6,2.6,{st:21});add('bus',A,.78,7,{st:80});add('food',R,.9,6,{st:90})}
 for(const j of AIR.j)GSE.p.push({j,m:gseMesh('push'),x:0,z:0,h:0});
 // 출입문 문짝
 for(const a of AGT){const o=B,x=XF,b={flat:new Batch()};B=b;XF={x:0,y:0,z:0,s:0,c:1};for(const y of[.15,1.5,2.7])b.flat.box(0,y,0,.1,.12,10,0x2f6fb5);for(let i=0;i<=25;i++)b.flat.box(0,.2,-5+i*.4,.05,2.55,.05,i%25?0xdfe5e2:0x2f6fb5);for(let i=0;i<5;i++)b.flat.box(.08,1.15,-3.6+i*1.8,.03,.5,.9,i%2?0xf4f4f0:0xd6402f);B=o;XF=x;a.m=new T.Mesh(b.flat.build(),MAT.flat);a.m.castShadow=true;a.m.position.set(a.x,5.12,a.z);scene.add(a.m)}
 // 도는 레이더
 {const o=B,x=XF,b={flat:new Batch()};B=b;XF={x:0,y:0,z:0,s:0,c:1};b.flat.box(0,0,0,.5,1,.5,0x8f979c);for(let i=-4;i<=4;i++)b.flat.box(i*.8,1+abs(i)*.03,i*i*.05,.78,1.7,.12,0xe8641e);B=o;XF=x;GSE.rad=new T.Mesh(b.flat.build(),MAT.flat);GSE.rad.position.set(AFX+41.5,5.1+12.3,AFZ-194);scene.add(GSE.rad)}
 // 글씨
 const S=(w,h,x,y,z,ry,bg,L)=>label(w,h,AFX+x,y,AFZ+z,ry,(g,W,H)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(7,7,W-14,H-14)}for(const[t,u,v,s,c]of L){g.fillStyle=c||'#fff';g.font=`800 ${H*s}px 'Noto Sans KR','Noto Sans CJK KR',sans-serif`;g.fillText(t,W*u,H*v,W*.92)}},1,!bg);
 S(6.4,1.4,67.6,10.85,-127.6,PI,'#1d5fae',[['3층 출발  Departures ↑',.5,.52,.42]]);S(6.4,1.4,67.6,11.65,137.6,0,'#1d5fae',[['일방통행 · 진입 금지',.5,.52,.42]]);S(6.4,1.4,67.6,11.65,137.4,PI,'#1d5fae',[['나가는 길  Exit ↙',.5,.52,.42]]);
 for(const a of AGT)S(3.6,1.5,56.3,7.5,a.z-AFZ-7.2,PI/2,'#d6402f',[['공항 보호구역',.5,.34,.34],[`차량 출입문 ${a.n} · RESTRICTED AREA`,.5,.72,.15]]);
 S(20,3,10,17.2,-168.6,0,'',[['한성항공 정비고',.5,.5,.72,'#123f8c']]);S(20,2.3,22,13.95,185.74,PI,'',[['화물청사  CARGO',.5,.5,.8,'#ffffff']]);S(8,1,47,10.75,-183.2,0,'',[['공항소방대',.5,.5,.85,'#b0231b']]);
 for(const[z,t]of[[-100,'A1'],[4,'A'],[140,'A4']])S(1.7,.9,-58.6,5.75,z,PI/2,'#15171a',[[t,.5,.54,.7,'#ffd21e']])}
function gse(dt){if(!AIR.j.length)return;twStep(dt);if(GSE.g)gseDrive(dt);const ax=P.x-AFX,az=P.z-AFZ,near=abs(ax)<(touch?330:620)&&abs(az)<(touch?480:800)&&!inR;if(!GSE.g){if(!near)return;gseInit()}GSE.g.visible=near;if(!near)return;
 const o=P.car||P,ow=P.car?P.car.s.L/2:.4,gy=P.gy||0,ps=(x,z,r)=>{if(gy>8||P.car&&P.car.rot)return;const a=o.x-x,b=o.z-z,d=hypot(a,b),R=r+(P.car?P.car.s.w*.55:.35);if(d<R&&d>.01){o.x+=a/d*(R-d);o.z+=b/d*(R-d);if(P.car){P.car.vx*=.9;P.car.vz*=.9}}};
 const put=(m,c,s)=>{const u=((s/c.L)%1+1)%1,p=c.getPointAt(u),t=c.getTangentAt(u);m.position.set(p.x,5.1,p.z);m.rotation.y=atan2(-t.x,-t.z);return t};
 GSE.dt=dt;gsePark();for(const e of GSE.v){if(e.out){gseBack(e);continue}const t=put(e.m,e.p,e.s),x=e.m.position.x,z=e.m.position.z,ah=(a,b,D,W)=>{const u=a-x,v=b-z,f=u*t.x+v*t.z;return f>0&&f<D&&abs(u*t.z-v*t.x)<W};let st=e.w>0;e.w-=dt;
  if(!st&&!P.car&&gy<8&&abs((o.x-x)*t.x+(o.z-z)*t.z)<e.l&&abs((o.x-x)*t.z-(o.z-z)*t.x)<3.6)st=true;if(!st&&cars.some(q=>q!==P.car&&abs(q.x-x)<16&&ah(q.x,q.z,e.l+q.s.L/2+2,1.9)))st=true;if(!st&&gy<8&&ah(o.x,o.z,e.l+5+ow,1.8+ow*.3)){st=true;if(!e.hk||clockT-e.hk>4){e.hk=clockT;if(P.car||hypot(o.x-x,o.z-z)<7)sfx.hornAt?sfx.hornAt(x,z):0}}
  if(!st)for(const q of GSE.v){if(q===e||q.out)continue;if(ah(q.m.position.x,q.m.position.z,e.l+q.l+3,2)){st=true;break}for(const r of q.tr)if(ah(r.position.x,r.position.z,e.l+5,2)){st=true;break}if(st)break}
  if(!st)for(const j of AIR.j)if((airG(j))&&j.v+(j.st=='push'?1:0)>.3&&ah(j.x+GMP[0],j.z+GMP[1],44,26)){st=true;break}
  if(e.st&&(e.ns-=e.v*dt)<-e.st){e.ns=0;e.w=e.t=='fork'?4.5:7}
  e.v+=clamp((st?0:e.mx)-e.v,-6*dt,2*dt);e.s+=e.v*dt;let s=e.s-2.9;for(const r of e.tr){put(r,e.p,s);ps(r.position.x,r.position.z,1.3);s-=3.5}
  if(e.lf){e.ly+=clamp((e.w>0?(e.w>2.2?1.5:.25):.25)-e.ly,-.8*dt,.8*dt);e.lf.position.copy(e.m.position);e.lf.position.y+=e.ly;e.lf.rotation.y=e.m.rotation.y}
  if(e.l>4)for(const k of[-.6,0,.6])ps(x+t.x*e.l*k,z+t.z*e.l*k,1.5);else ps(x,z,1.25)}
 // 비행기를 미는 견인차
 for(const k of GSE.p){const j=k.j,[a,b]=airF(j);if(j.st=='gate'||j.st=='push'&&!j.w){if(j.st=='push'||k.on==2||hypot(k.x-j.x-GMP[0]-a*22.6,k.z-j.z-GMP[1]-b*22.6)>70||!k.x){k.x=j.x+GMP[0]+a*22.6;k.z=j.z+GMP[1]+b*22.6;k.h=j.h;k.on=j.st=='push'?1:2}else{k.bk=1}}else if(j.st=='push'||j.st=='out')k.bk=1;
  if(k.bk){const c=airIn[j.g].getPointAt(1),tx=c.x+GMP[0]+22.6,tz=c.z+GMP[1],d=hypot(tx-k.x,tz-k.z),w=min(d,6.5*dt);if(d<.05){k.bk=0;k.on=2;k.h=-PI/2}else{k.x+=(tx-k.x)/d*w;k.z+=(tz-k.z)/d*w;k.h+=clamp(ang(atan2(-(tx-k.x),-(tz-k.z))-k.h),-1.6*dt,1.6*dt)}}
  k.m.position.set(k.x,5.1,k.z);k.m.rotation.y=k.h;ps(k.x,k.z,2)}
 // 출입문
 for(const a of AGT){const d=hypot(P.x-a.x,P.z-a.z),w=d<(P.car?24:11)&&gy<8?1:0;if(w&&a.k==0){sfx.tap&&sfx.tap();if(!GSE.in){GSE.in=1;news('공항 보호구역 출입문이 열렸다. 비행기와 작업차를 조심하자')}}a.k=clamp(a.k+(w?dt:-dt)/2,0,1);const e=a.k*a.k*(3-2*a.k);a.m.position.z=a.z-e*9.6;for(const c of a.o)c.t=a.k>.55?-1e9:a.t}
 if(GSE.rad)GSE.rad.rotation.y=clockT*1.3}

/* 작업차 타기. 돌아다니는 차는 일꾼이 내려 주고, 세워 둔 차는 그대로 탄다 */
const gseAng=()=>P.x-AFX>-140&&P.x-AFX<140&&abs(P.z-AFZ)<360;
function gseNear(){if(!GSE.g||!GSE.g.visible||P.gy>8)return null;let b=null,d=touch?3.2:2.3;for(const e of GSE.v){if(e.out)continue;const m=e.m.position,S=sin(e.m.rotation.y),C=cos(e.m.rotation.y),K=GSK[e.t].S;for(const o of[-.34,0,.34]){const q=hypot(m.x+S*K.L*o-P.x,m.z+C*K.L*o-P.z)-K.w/2;if(q<d){d=q;b={gsE:e,s:SPEC['g_'+e.t],x:m.x,y:5.1,z:m.z,h:0,hp:1}}}}return b}
function gseTake(e){const m=e.m.position,h=e.m.rotation.y+PI,c=mkCar('g_'+e.t,m.x,m.z,h);c.y=5.1;c.role='left';c.mine=true;e.out=c;e.m.visible=false;if(e.lf){e.lf.visible=false;c.ly=e.ly;c.lv=1;c.pal=gsePal(m.x,m.z,h)}c.tr=e.tr.map(t=>({m:t}));const p=mkPed('walk',m.x-cos(h)*2.2,m.z+sin(h)*2.2,pick(LOOKS));p.h=h;say3(p,pick(['어어, 면허는 있으신 거죠?','딱 한 바퀴만입니다!','살살 몰아 주세요, 비행기 옆이에요!','그거 반납하셔야 돼요!']));return c}
function gseBack(e){const c=e.out,u=e.p.getPointAt(((e.s/e.p.L)%1+1)%1);if(cars.includes(c)||hypot(u.x-P.x,u.z-P.z)<70)return;e.out=null;e.m.visible=true;if(e.lf)e.lf.visible=true;for(const t of e.tr)t.visible=true;e.v=0}
const gsePal=(x,z,h)=>{const m=gseMesh('pal');m.position.set(x,5.1,z);m.rotation.y=h;const p={m};GSE.pal.push(p);return p};
// 세워 둔 차: 가까이 가면 놓고, 멀어지면 거둔다
function gsePark(){if(!GSE.pal.n){GSE.pal.n=1;for(let i=0;i<6;i++)gsePal(AFX+27+i%3*2.4,AFZ+(i<3?146.5:149),i*.06)}if((GSE.pt=(GSE.pt||0)-GSE.dt)>0)return;GSE.pt=.4;const R=touch?95:170;for(const k of GPK){const x=AFX+k[1],z=AFZ+k[2],d=hypot(x-P.x,z-P.z);if(k.c&&(!cars.includes(k.c)||k.c===P.car||k.c.mine))k.c=null;if(k.c){if(d>R+40){rmCar(k.c);k.c=null}continue}if(d>R||k.was&&d<60||cars.some(c=>hypot(c.x-x,c.z-z)<3.4))continue;const c=mkCar(k[0]=='fire'?'fire':'g_'+k[0],x,z,k[3]+PI);c.y=5.1;c.role='gse';k.c=c;k.was=1}}
// 지게발: X를 누를 때마다 바닥, 가운데, 위. 내려놓은 짐 앞에서 올리면 짐을 든다
function forkKey(){const c=P.car;if(!c||c.s.gse!='fork')return;c.lv=((c.lv||0)+1)%3;sfx.clk();if(c.lv==1&&!c.pal){const x=c.x+sin(c.h)*1.6,z=c.z+cos(c.h)*1.6,p=GSE.pal.find(p=>!cars.some(o=>o.pal===p)&&hypot(p.m.position.x-x,p.m.position.z-z)<1.15);if(p){c.pal=p;sfx.thud();news('짐을 들었다. X를 두 번 더 누르면 내려놓는다')}}}
function gseDrive(dt){const f=P.car&&P.car.s.gse=='fork';if(GSE.fk!==f){GSE.fk=f;document.body.classList.toggle('fork',!!f);if(f)news(touch?'지게발 버튼으로 짐을 들고 내린다':'X를 누르면 지게발이 오르내린다')}
 for(const c of cars){if(!c.s.gse)continue;
  if(c.s.gse=='fork'){if(!c.lf){c.lf=new T.Group();for(const p of gseParts('lift')){const m=new T.Mesh(p.g,CM_[p.m]);m.castShadow=true;c.lf.add(m)}c.bd.add(c.lf)}const w=[.02,.55,1.55][c.lv||0];c.ly=(c.ly||0)+clamp(w-(c.ly||0),-.9*dt,.9*dt);c.lf.position.y=c.ly;
   if(c.pal){const q=c.pal.m,a=1.56;q.position.set(c.x+sin(c.h)*a,c.y+c.ly+.14,c.z+cos(c.h)*a);q.rotation.y=c.h;if(!c.lv&&c.ly<.04){q.position.y=hgt(q.position.x,q.position.z)+.1;c.pal=null;sfx.thud()}}}
  // 끌려가는 수레
  if(c.tr){let ax=c.x-sin(c.h)*1.6,az=c.z-cos(c.h)*1.6;for(const t of c.tr){const m=t.m;m.visible=true;if(t.h==null){t.x=m.position.x;t.z=m.position.z;t.h=1}const D=2.1,a=ax-t.x,b=az-t.z,d=hypot(a,b)||1;if(d>D||d<D-.3){t.x=ax-a/d*D;t.z=az-b/d*D}const h=atan2(a,b);m.position.set(t.x,hgt(t.x,t.z,c.y+1)+.06,t.z);m.rotation.y=h+PI;ax=t.x-sin(h)*1.5;az=t.z-cos(h)*1.5}}}
 // 떠난 차가 끌던 수레는 함께 거둔다
 for(const e of GSE.v)if(e.out&&!cars.includes(e.out))for(const t of e.tr)t.visible=false}
/* 관제탑: 승강기, 관제사, 유리 */
{const H=CTW[2],g=new T.CylinderGeometry(9.22,8.24,3.55,24,1,true),m=new T.Mesh(g,Object.assign(CM_.glass.clone(),{side:T.DoubleSide,color:new T.Color(0x1c6a86),opacity:.34}));m.position.set(AFX+CTW[0],5+H+.85+1.775,AFZ+CTW[1]);m.rotation.y=0;m.renderOrder=3;scene.add(m);GSE.tg=m}
function twUse(){const x=P.x-AFX-CTW[0],z=P.z-AFZ-CTW[1];if(abs(x)>20||abs(z)>20)return null;const go=(u,v,y,h,t)=>()=>{sfx.door();P.x=AFX+CTW[0]+u;P.z=AFZ+CTW[1]+v;P.gy=y;P.y=0;P.vy=0;P.h=cy=h;cp=.1;lookT=-3;if(t)news(t);sfx.bell&&sfx.bell()};if(P.gy>50)return hypot(x,z-1.9)<1.3?{txt:'승강기로 내려가기',fn:go(12.6,0,hgt(P.x,P.z),PI/2)}:null;return hypot(x-10.4,z)<2.6?{txt:'관제탑 올라가기',fn:go(0,3,5.12+CTW[2],-PI/2,'지상 60m, 김포공항 관제실')}:null}
function twStep(dt){const d=hypot(P.x-AFX-CTW[0],P.z-AFZ-CTW[1]),on=d<140&&!inR;if(on&&!GSE.tw){GSE.tw=[];for(let i=0;i<(touch?3:6);i++){const a=[1,3,5,8,10,12][i]/14*6.2832,b=mkBody(LOOKS[(i*3+2)%LOOKS.length]);b.g.position.set(AFX+CTW[0]+sin(a)*(5.35-i%2*.35),5.14+CTW[2],AFZ+CTW[1]+cos(a)*(5.35-i%2*.35));b.g.rotation.y=a;b.q=i;XB.push(b);GSE.tw.push(b)}}if(GSE.tw)for(const b of GSE.tw){b.g.visible=on;if(on){pose(b,0,dt);b.b.rotation.y=sin(clockT*.5+b.q*2)*.5}}}
