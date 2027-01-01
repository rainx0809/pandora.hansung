/* ───────── 계류장에서 일하는 차들 ─────────
   수하물 견인차, 지게차, 급유차, 기내식차, 램프버스, 안내차가 정해진 길을 돌고, 비행기나 사람이 앞에 있으면 선다.
   견인차는 비행기가 뒤로 나갈 때 밀어 준다. 출입문은 다가가면 열린다 */
const GSE={v:[],p:[],g:null,rad:null,in:0};
function gseMesh(t,parts=['paint','flat','neon','glassB']){const C=GSE.c||(GSE.c={});if(!C[t]){const o=B,x=XF,b={};for(const k of parts)b[k]=new Batch();B=b;XF={x:0,y:0,z:0,s:0,c:1};GSEB[t]();C[t]=parts.filter(k=>b[k].p.length).map(k=>[b[k].build(),k]);B=o;XF=x}const g=new T.Group();for(const[q,k]of C[t]){const m=new T.Mesh(q,MAT[k]);m.castShadow=k!='neon';g.add(m)}GSE.g.add(g);return g}
function gseInit(){GSE.g=new T.Group();scene.add(GSE.g);const cv2=p=>{const c=new T.CatmullRomCurve3(p.map(([x,z])=>new T.Vector3(AFX+x,0,AFZ+z)),true,'centripetal');c.arcLengthDivisions=800;c.L=c.getLength();return c};
 const A=cv2([[25.8,140],[25.8,90],[25.8,30],[25.8,-30],[25.8,-90],[25.8,-126],[25.4,-131],[24,-133],[22.6,-131],[22.2,-126],[22.2,-90],[22.2,-30],[22.2,30],[22.2,90],[22.2,140],[22.6,145],[24,147],[25.4,145]]),R=cv2([[25.8,120],[25.8,0],[25.8,-122],[22,-131],[10,-133],[-18,-133],[-27,-129],[-31,-120],[-31,-60],[-31,0],[-31,60],[-31,126],[-27,138],[-14,143],[12,143],[22,138],[25.8,130]]),K1=cv2([[-7,158.5],[6,158.5],[16,158.5],[18.6,162],[18.6,170],[15,175.6],[6,176.5],[-6,175.6],[-9,170],[-9,162]]),K2=cv2([[30,162.6],[44,162.6],[48,165],[48,173],[44,176.6],[30,176.6],[26.4,173],[26.4,165]]);
 const add=(t,p,s,v,o={})=>GSE.v.push({t,p,s:s*p.L,v:0,mx:v,w:0,l:{fuel:4.6,food:4.2,bus:6.4}[t]||2.2,m:gseMesh(t),tr:(o.tr||[]).map(k=>gseMesh(k)),st:o.st||0,ns:0,lf:t=='fork'?gseMesh('lift'):null,ly:0});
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
function gse(dt){if(!AIR.j.length)return;const ax=P.x-AFX,az=P.z-AFZ,near=abs(ax)<(touch?330:620)&&abs(az)<(touch?480:800)&&!inR;if(!GSE.g){if(!near)return;gseInit()}GSE.g.visible=near;if(!near)return;
 const o=P.car||P,ow=P.car?P.car.s.L/2:.4,gy=P.gy||0,ps=(x,z,r)=>{if(gy>8||P.car&&P.car.rot)return;const a=o.x-x,b=o.z-z,d=hypot(a,b),R=r+(P.car?P.car.s.w*.55:.35);if(d<R&&d>.01){o.x+=a/d*(R-d);o.z+=b/d*(R-d);if(P.car){P.car.vx*=.9;P.car.vz*=.9}}};
 const put=(m,c,s)=>{const u=((s/c.L)%1+1)%1,p=c.getPointAt(u),t=c.getTangentAt(u);m.position.set(p.x,5.1,p.z);m.rotation.y=atan2(-t.x,-t.z);return t};
 for(const e of GSE.v){const t=put(e.m,e.p,e.s),x=e.m.position.x,z=e.m.position.z,ah=(a,b,D,W)=>{const u=a-x,v=b-z,f=u*t.x+v*t.z;return f>0&&f<D&&abs(u*t.z-v*t.x)<W};let st=e.w>0;e.w-=dt;
  if(!st&&gy<8&&ah(o.x,o.z,e.l+5+ow,1.8+ow*.3)){st=true;if(!e.hk||clockT-e.hk>4){e.hk=clockT;if(P.car||hypot(o.x-x,o.z-z)<7)sfx.hornAt?sfx.hornAt(x,z):0}}
  if(!st)for(const q of GSE.v){if(q===e)continue;if(ah(q.m.position.x,q.m.position.z,e.l+q.l+3,2)){st=true;break}for(const r of q.tr)if(ah(r.position.x,r.position.z,e.l+5,2)){st=true;break}if(st)break}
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
