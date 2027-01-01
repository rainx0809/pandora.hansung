/* ───────── 탈것 ───────── */
const SPEC={
  gran:{n:'혼다 어코드',L:4.88,w:1.86,acc:13.5,max:40,yaw:2.2,m:1.6,hp:120},gen:{n:'제네시스 G70',L:4.685,w:1.85,acc:15,max:43,yaw:2.3,m:1.7,hp:125},casp:{n:'타타 알트로즈',L:3.6,w:1.62,acc:11,max:33,yaw:2.7,m:1,hp:85},
  ev:{n:'테슬라 모델 Y',L:4.75,w:1.92,acc:19,max:43,yaw:2.5,m:1.8,hp:115},ioniq:{n:'현대 아이오닉 5',L:4.6,w:1.89,acc:17,max:41,yaw:2.5,m:1.7,hp:115},mini:{n:'미니 컨트리맨',L:3.85,w:1.73,acc:14,max:39,yaw:2.8,m:1.1,hp:90},
  sedan:{n:'기아 K5 (1세대)',L:4.6,w:1.86,acc:13,max:39,yaw:2.3,m:1.3,hp:100},hatch:{n:'대우 티코',L:3.5,w:1.6,acc:11,max:32,yaw:2.7,m:.9,hp:80},
  suv:{n:'폭스바겐 티구안',L:4.51,w:1.84,acc:12,max:37,yaw:2.1,m:1.7,hp:130},taxi:{n:'K5 택시',L:4.6,w:1.86,acc:13.5,max:40,yaw:2.4,m:1.3,hp:110},
  truck:{n:'마쓰다 타이탄 트럭',L:5.2,w:1.9,acc:9.5,max:31,yaw:2,m:2.2,hp:160},bus:{n:'시내버스',L:10.9,w:2.5,acc:8,max:29,yaw:1.35,m:6,hp:320},
  kick:{n:'전동킥보드',L:1.15,w:.5,acc:7,max:8.4,yaw:3,m:.3,hp:35},scooter:{n:'배달 스쿠터',L:1.9,w:.75,acc:15,max:33,yaw:3,m:.35,hp:60},cop:{n:'K5 순찰차',L:4.6,w:1.86,acc:15.5,max:42,yaw:2.5,m:1.5,hp:150},
  k5:{n:'기아 K5 (3세대)',L:4.7,w:1.88,acc:15,max:43,yaw:2.45,m:1.5,hp:220},cub:{n:'시티백 오토바이',L:1.9,w:.75,acc:17,max:37,yaw:3,m:.35,hp:160},van:{n:'쌍용 로디우스',L:5,w:1.98,acc:13,max:37,yaw:2.1,m:2,hp:150},tow:{n:'견인차',L:6,w:2.05,acc:12.5,max:37,yaw:2.1,m:3,hp:260},super:{n:'황금 벤츠 SL 65 AMG',L:4.5,w:2,acc:22,max:56,yaw:2.7,m:1.4,hp:170},apc:{n:'장갑차',L:6.4,w:2.6,acc:11,max:35,yaw:1.8,m:6,hp:500},heli:{n:'헬기',L:7,w:2.6,acc:10,max:46,yaw:1.5,m:4,hp:260},
  boss:{n:'회장님 벤츠 EQE',L:4.95,w:1.91,acc:12,max:38,yaw:2.2,m:1.6,hp:160},...Object.fromEntries(Object.entries(MORE).map(([k,v])=>[k,v.S])),...Object.fromEntries(Object.entries(GSK).map(([k,v])=>['g_'+k,{...v.S,gse:gxReal(k)?undefined:k}]))};
for(const k in RCAR){const d=rcDim(k);SPEC[k].L=d.h*2;SPEC[k].w=min(d.w*2,2.5)}
const CC=[0xf2f1ee,0xf2f1ee,0x1f2226,0x34383d,0x9a9fa3,0xc6c9c9,0x243a63,0x8e2b25,0x6a7f6a,0xd9b13a];
const geoCache={},rotG=(()=>{const b=new Batch();for(const a of[0,PI/2])b.box(0,0,0,10.5,.05,.32,0x24272a,a);b.box(0,-.1,0,.5,.2,.5,0x3a3d40);return b.build()})();
const XG={
 apc(b,l,c,s,h,w,li,GL){b.prism([[-h,.6],[-h,2.1],[-h+.3,2.45],[h-1.7,2.45],[h-.5,1.7],[h,1.1],[h-.3,.6]],w,c,.16);b.box(0,1.75,h-1.25,w*.72,.42,.7,GL);b.box(0,2.45,-.4,1.2,.4,1.2,c);b.box(0,2.6,.7,.14,.14,1.6,0x1d2022);for(const q of[-1,1]){b.box(q*(w/2),1.5,-.6,.06,.3,2.6,0xf2f2ee);l.box(q*.4,2.5,h-1.9,.5,.16,.3,q>0?0xff3a2a:0x3a6cff)}li(1)},
 heli(b,l,c,s,h,w,li,GL){b.geo(SPH,0,1.55,.6,c,1.25,1.15,2.1);b.geo(SPH,0,1.75,1.35,GL,1.08,.9,1.55);b.prism([[-6.2,2],[-6.2,2.35],[-.6,2.5],[-.6,1.2]],.7,c,.2);b.box(0,2,-6.1,.12,1.5,.7,c);b.box(0,2.1,-5.5,2.2,.08,.5,c);b.box(0,2.6,.2,.3,.45,.3,0x3a3d40);for(const q of[-1,1]){b.box(q*1.05,0,.4,.12,.12,3.8,0x2b2e31);for(const z of[-.6,1.3])b.box(q*.95,.1,z,.08,.7,.08,0x2b2e31)}l.box(0,.55,2.2,.3,.16,.2,0xfff4d0);l.box(0,2.75,-6.1,.14,.14,.14,0xff2a1c)}};
function carGeo(t,c){const key=t+c;if(geoCache[key])return geoCache[key];const b=new Batch(),l=new Batch(),s=SPEC[t],h=s.L/2,w=s.w,GL=0x1d2a35;
  const lights=(y,hw=.62)=>{for(const q of[-1,1]){l.box(q*(w/2-.27),y,h-.03,.42,.17,.1,0xfff4d0);l.box(q*(w/2-.25),y+.08,-h+.03,.42,.17,.1,0xff2a1c)}b.box(0,.42,h,.62,.16,.06,0xffffff);b.box(0,.5,-h,.62,.16,.06,0xffffff)};
  if(XG[t])XG[t](b,l,c,s,h,w,lights,GL);
  return geoCache[key]=[b.build(),l.build()]}
const cars=[];const beamM=new T.MeshBasicMaterial({map:glowT,color:0xffe6b0,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,fog:false}),beamG=new T.PlaneGeometry(7,17);beamG.rotateX(-PI/2);
const redM=new T.MeshBasicMaterial({color:0xff2222}),bluM=new T.MeshBasicMaterial({color:0x2255ff}),lampG=new T.BoxGeometry(.55,.16,.28);
function mkCar(t,x,z,h,c){const s=SPEC[t];c=c??(t=='taxi'?0xf28a1e:t=='cop'?0xf4f4f2:t=='bus'?0xe23a2e:t=='truck'?0x3c6fb4:t=='boss'?0x141416:t=='kick'?pick([0x7ac231,0x6a3fc4,0xf2c21a,0x1fa6a0]):t=='scooter'?pick([0xf2f1ee,0xe2b52c,0x2f8f8a]):({k5:0xe9e4d8,cub:0xa83a2c,van:0x15161a,tow:0xe8b52c,super:0xe0ae32,apc:0x2a3550,heli:0x39424c})[t]??pick(s.cl||CC));const bike=t=='scooter'||t=='cub'||t=='kick';
  const g=new T.Group(),bd=new T.Group();g.rotation.order='YXZ';g.add(bd);const body=new T.Group();bd.add(body);let steer,dr;if(bike){steer=new T.Group();steer.position.set(0,...s.H);steer.rotation.x=-s.rk;bd.add(steer)}const kb=cabin(t);if(kb){dr={};for(const[k,q]of[['L',1],['R',-1]]){const a=new T.Group(),e=new T.Group(),hx=q*(s.w/2-.05),hz=kb.d1+kb.oz;a.position.set(hx,0,hz);e.position.set(-hx,0,-hz);a.add(e);body.add(a);dr[k]=e}if(TXV[t])busLeaf({t,dr},body)}
  const wh=[],zz=BS[t]?wheelZ(t,s.L):bike?[s.zf,s.zr]:t=='truck'?[1.6,-1.5]:[s.L*.31,-s.L*.31];
  const rc=RCAR[t],tx=TXV[t],ax=tx?tx.ax:rc&&CARZ[rc[0]].ax;for(const q of t=='heli'||s.gse&&!s.wz?[]:bike?[0]:[-1,1])for(let k=0;k<(ax?ax.length:2);k++){const w=new T.Object3D();w.sd=q;if(tx){w.position.set(q*ax[k][0],tx.wr,ax[k][1]);w.scale.setScalar(tx.wr)}else if(rc)w.position.set(q*ax[k][0]*rc[2],CARZ[rc[0]].wr*rc[3],ax[k][1]*rc[1]);else w.position.set(q*(s.w/2-.12),BS[t]?.45:.34,zz[k]);if(BS[t]&&!tx)w.scale.setScalar(1.35);if(bike)w.position.y=s.R-.02;if(t=='apc'){w.scale.set(1.5,1.5,1.5);w.position.y=.5};w.rotation.order='YXZ';w.front=!k;if(bike){if(k)bd.add(w);else{w.position.sub(steer.position).applyAxisAngle(new T.Vector3(1,0,0),s.rk);steer.add(w)}}else g.add(w);wh.push(w)}
  const bm=new T.Mesh(beamG,beamM);bm.position.set(0,.09,s.L/2+7.5);bm.renderOrder=3;g.add(bm);
  let sir;if(t=='cop'){sir=[new T.Mesh(lampG,redM),new T.Mesh(lampG,bluM)];{const y=rc?rcDim(t).t+.1:1.6,z=rc?-.15:-.1;sir[0].position.set(-.35,y,z);sir[1].position.set(.35,y,z)};bd.add(...sir)}
  let rot;if(t=='heli'){rot=new T.Mesh(rotG,MAT.flat);rot.position.set(0,3.05,.2);bd.add(rot)}scene.add(g);const r=s.w/2+.08,n=BS[t]?4:bike?1:3,off=[];for(let i=0;i<n;i++)off.push(n==1?0:lerp(-s.L/2+r,s.L/2-r,i/(n-1)));
  const o={t,s,g,bd,body,steer,dr,da:0,dot:0,wh,bm,sir,rot,bike,col:c,x,z,y:hgt(x,z),vy:0,h,vx:0,vz:0,vf:0,th:0,st:0,hb:false,hp:s.hp,r,off,drv:null,ai:null,roll:0,stuck:0,w:0,ax:0,ay:0,gr:0,rpm:0,slip:0};cars.push(o);return o}
function rmCar(c){if(c.dgs)for(const g of c.dgs)g.dispose();dropSolo(c);dropRiders(c);noNpc(c);scene.remove(c.g);const i=cars.indexOf(c);if(i>=0)cars.splice(i,1)}
const roofAt=(x,z,y)=>{let m=max(hgt(x,z,y),WL+.6);for(const c of cellAt(x,z)){if(c.t>y+1.6||c.t<m||y<c.lo)continue;const dx=x-c.x,dz=z-c.z;if(abs(dx*c.c-dz*c.s)<c.a+1&&abs(dx*c.s+dz*c.c)<c.b+1)m=c.t}return m};
function heliStep(c,dt){const on=c===P.car&&c.hp>0,up=on?(K.Space?1:0)-(K.ShiftLeft||K.ShiftRight||joy.run?1:0):-.6;c.h-=c.st*c.s.yaw*dt;const v=c.th*c.s.max,k=1-exp(-.9*dt);c.vx=lerp(c.vx,sin(c.h)*v,k);c.vz=lerp(c.vz,cos(c.h)*v,k);c.vy=lerp(c.vy,up*(up>0?17:13),1-exp(-2*dt));c.x=clamp(c.x+c.vx*dt,-MX+20,MX-20);c.z=clamp(c.z+c.vz*dt,-MZ+20,MZ-20);const f=roofAt(c.x,c.z,c.y);c.y+=c.vy*dt;if(c.y<f){c.y=f;c.vy=max(0,c.vy);c.vx*=.9;c.vz*=.9}c.y=min(c.y,400);c.vf=c.vx*sin(c.h)+c.vz*cos(c.h);c.slip=0;const h=push(c,2.6,c.y+.6);if(h){const q=c.vx*h.x+c.vz*h.z;if(q<0){c.vx-=h.x*q*1.4;c.vz-=h.z*q*1.4;crash(c,-q)}}}
/* 차량 물리: 두 바퀴 축 모델. 타이어 미끄럼각에 따른 옆힘(마찰원), 앞뒤 하중 이동, 변속기와 엔진 회전수,
   공기저항, 경사, 노면별 마찰, 현가장치, 회전관성이 있는 충돌을 1/120초 단위로 계산한다. 단위는 m, kg, s. */
const G0=9.81,DRIVE={gran:'f',gen:'r',casp:'f',ev:'a',ioniq:'r',mini:'f',sedan:'f',hatch:'f',suv:'a',taxi:'r',truck:'r',bus:'r',kick:'r',scooter:'r',cub:'r',cop:'r',boss:'r',k5:'f',van:'f',tow:'r',super:'a',apc:'a',...Object.fromEntries(Object.entries(MORE).map(([k,v])=>[k,v.S.d])),...Object.fromEntries(Object.keys(GSK).map(k=>['g_'+k,'r']))};
for(const k in SPEC){const s=SPEC[k],bike=k=='scooter'||k=='cub'||k=='kick';s.kg=s.m*1000+(bike?-150:0);if(BS[k])s.kg=k=='mbus'?7000:k=='dbus'?14000:11000;s.wb=bike?1.3:BS[k]?s.L*.615:s.L*.6;s.a=s.wb*(DRIVE[k]=='f'?.44:.5);s.b=s.wb-s.a;s.hc=bike?.6:BS[k]?1.15:k=='truck'||k=='van'||k=='suv'||k=='tow'||k=='apc'||s.tall?.78:.54;s.I=s.kg*(s.L*s.L+s.w*s.w)/12*(bike?1.6:1.08);s.dl=BS[k]?.72:bike?.62:.6;s.grip=k=='super'||k=='lamb'||k=='p911'||k=='ferr'?1.12:bike?.92:BS[k]||k=='truck'||k=='tow'||k=='apc'?.82:.97;s.a0=s.acc*.46;s.dr=DRIVE[k]}
const GEAR=[.19,.34,.5,.68,.86,1.08];
const torque=r=>r<.12?.62:.62+.38*sin(clamp((r-.12)/.75,0,1.12)*PI*.62);          // 회전수(0~1)에 따른 구동력
const tyre=a=>sin(1.38*Math.atan(9.5*a-.35*(9.5*a-Math.atan(9.5*a))));               // 미끄럼각 → 옆힘 비율
const surfMu=(x,z,y)=>GK[gi(x,z)]||deckAt(x,z,y)!==null?1-.32*rainT:.56-.12*rainT;
function carStep(c,dt){if(c.t=='heli')return heliStep(c,dt);if(near(c)>420&&!c.ai)return;const n=max(1,Math.ceil(dt*(c.bike?150:120)-.01));for(let i=0;i<n;i++)carSub(c,dt/n);c.px=c.vx;c.pz=c.vz;
  // 벽 충돌: 닿은 점의 속도로 충격량을 구해 차를 밀고 돌린다
  const S=sin(c.h),Q=cos(c.h);for(const o of c.off){const p={x:c.x+S*o,z:c.z+Q*o},a=p.x,b=p.z,h=push(p,c.r,c.y+.4);if(!h)continue;c.x+=p.x-a;c.z+=p.z-b;if(arc(c)){easyWall(c,h,dt);continue}const rx=S*o-h.x*c.r,rz=Q*o-h.z*c.r,j=impulse(c,null,rx,rz,0,0,-h.x,-h.z,opt.easy&&c===P.car?.06:.18,opt.easy&&c===P.car?.12:.42);if(j&&opt.easy&&c===P.car)c.w*=.45;if(j)crash(c,j/c.s.kg,rx,rz)}
  c.x=clamp(c.x,-MX+14,MX-14);c.z=clamp(c.z,-MZ+14,MZ-14)}
/* 쉬운 운전: 운전 도움이 켜져 있으면 내 차(오토바이 제외)는 타이어 계산 대신 이 식으로 움직인다.
   핸들을 꺾은 만큼 바로 돌고 옆으로 밀리지 않는다. TURN이 클수록 빠른 속도에서도 잘 돈다 */
const TURN=15,arc=c=>opt.easy&&c===P.car&&!c.bike&&!c.rot;
function easySub(c,dt,u,v){const s=c.s,dead=c.hp<=0,th=dead?0:c.th,au=abs(u),sg=u<0?-1:1,top=s.max*.86,S=sin(c.h),Q=cos(c.h),big=s.kg>1900?.82:1,A=TURN*big*(1-.12*rainT)*(GK[gi(c.x,c.z)]||deckAt(c.x,c.z,c.y)!==null?1:.85);let a;
  if(th>0)a=u<-.5?13*th:s.a0*1.35*th*(1-(u/top)**2);else if(th<0)a=u>.6?-13*-th:u>-9?s.a0*1.1*th:0;else a=-sg*min(au*3,2.4);if(c.hb||dead)a=-sg*min(au*6,5);
  const e=1.4;a-=((hgt(c.x+e,c.z,c.y+.6)-hgt(c.x-e,c.z,c.y+.6))/(2*e)*S+(hgt(c.x,c.z+e,c.y+.6)-hgt(c.x,c.z-e,c.y+.6))/(2*e)*Q)*(!th&&au<1?0:3.5);
  const wm=min(au*.68/s.wb,A/max(au,1))*(c.hb?1.45:1);c.w=lerp(c.w||0,-c.st*wm*sg,1-exp(-(c.hb?6:11)*dt));c.de=lerp(c.de||0,-c.st*min(.55,Math.atan(s.wb*A/max(9,u*u))+.05),1-exp(-12*dt));
  const u1=u+(a+v*c.w)*dt,v1=(v-u*c.w*dt)*exp(-(c.hb?1.8:12)*dt);let g=0;while(g<5&&au>GEAR[g]*s.max*.9)g++;c.gr=g;c.rpm=lerp(c.rpm||0,clamp(au/(GEAR[g]*s.max)*.92+(au<4?abs(th)*.3:0),.13,1),1-exp(-10*dt));
  c.ws=0;c.lk=c.hb&&au>1;c.slip=max(abs(v)-1.8,0)+(c.hb&&au>5?1.5:0);return[u*u1<0&&!th?0:u1,au<.3?0:v1,a,u*c.w]}
// 벽에 스치면 벽을 따라 미끄러지고 차 머리도 벽과 나란해진다. 정면으로 박아도 핸들을 꺾으면 돌아 나온다
function easyWall(c,h,dt){const n=c.vx*h.x+c.vz*h.z;if(n>=0)return;c.vx-=h.x*n*1.04;c.vz-=h.z*n*1.04;c.w*=.5;let x=-h.z,z=h.x;if(x*sin(c.h)+z*cos(c.h)<0){x=-x;z=-z}const a=ang(atan2(x,z)-c.h);if(abs(a)<1.15)c.h+=a*min(1,dt*7);else if(c.th>0&&abs(c.st)>.3)c.h-=Math.sign(c.st)*1.6*dt;crash(c,-n*.5,-h.x*c.r,-h.z*c.r)}
function carSub(c,dt){const s=c.s,dead=c.hp<=0,th=dead?0:c.th,S=sin(c.h),Q=cos(c.h);let u=c.vx*S+c.vz*Q,v=c.vx*Q-c.vz*S;const au=abs(u),sg=u<0?-1:1;
  // 지면과 수직 운동
  const gy=hgt(c.x,c.z,c.y),air=c.y>gy+.08;if(gy-c.y>1.6&&hypot(c.vx,c.vz)>1){c.x-=c.vx*dt*1.5;c.z-=c.vz*dt*1.5;crash(c,hypot(c.vx,c.vz)*.8,S*2,Q*2);c.vx*=-.15;c.vz*=-.15;c.w*=.3;return}
  // 조향: 속도가 빠를수록 접지 한계에 맞춰 각도가 줄고, 핸들은 일정 속도로만 돌아간다
  const ez=opt.easy&&c===P.car,mu=surfMu(c.x,c.z,c.y)*s.grip*(ez?c.bike?1.5:1.32:1),lim=min(s.dl,Math.atan(s.wb*mu*G0*(c.hb?1.7:ez?1.05:1.12)/max(9,u*u))+.012);c.de=(c.de||0)+clamp(-c.st*lim-(c.de||0),-(ez?3.6:2.6)*dt,(ez?3.6:2.6)*dt);const de=c.de;
  let ax=0,ay=0;
  if(!air&&arc(c)){[u,v,ax,ay]=easySub(c,dt,u,v)}
  else if(!air){const W=s.kg*G0,tr=clamp(s.kg*(c.ax||0)*s.hc/s.wb,-W*.36,W*.36),Nf=W*s.b/s.wb-tr,Nr=W*s.a/s.wb+tr;
    // 자동 변속
    c.gr=c.gr||0;const top=g=>GEAR[g]*s.max;c.sh=max(0,(c.sh||0)-dt);if(!c.sh){if(c.gr<5&&au>top(c.gr)*(.62+.33*max(0,th))){c.gr++;c.sh=.16}else if(c.gr>0&&au<top(c.gr-1)*(.48+.24*max(0,th))){c.gr--;c.sh=.1}}
    c.rpm=lerp(c.rpm||0,clamp(au/top(c.gr)*.92+(au<4?abs(th)*.3:0),.13,1),1-exp(-14*dt));
    let drv=0,br=0;if(th>0){if(u<-.5)br=th;else drv=c.sh?0:s.kg*s.a0*2.1*(GEAR[0]/GEAR[c.gr])**.62*torque(c.rpm)*th*(au<s.max?1:0)}else if(th<0){if(u>.6)br=-th;else drv=au<9?s.kg*s.a0*1.3*th:0}
    else drv=-sg*min(au*s.kg*.9,s.kg*.55);                                              // 엔진 브레이크
    let Ff=0,Fr=0;if(s.dr=='f')Ff=drv;else if(s.dr=='r')Fr=drv;else{Ff=drv*.42;Fr=drv*.58}
    const lf=mu*Nf,lr=mu*Nr;c.ws=max(0,max(abs(Ff)/lf,abs(Fr)/lr)-1);Ff=clamp(Ff,-lf*.8,lf*.8);Fr=clamp(Fr,-lr*.8,lr*.8);
    if(br){Ff-=sg*lf*.96*br;Fr-=sg*lr*.9*br}if(c.hb||dead)Fr=-sg*lr*.86*min(1,au);
    const df=mu*Nf*(c.bike?1.05:1),dr=mu*Nr*(c.bike?1.12:1.04);const af=atan2(v+s.a*c.w,max(au,.5))-de*sg,ar=atan2(v-s.b*c.w,max(au,.5));
    let Yf=-tyre(af)*sqrt(max(0,df*df-min(Ff*Ff,df*df*.9))),Yr=-tyre(ar)*sqrt(max(0,dr*dr-min(Fr*Fr,dr*dr*.9)));if(c.hb&&au>2)Yr*=ez?.55:.42;
    const roll=(GK[gi(c.x,c.z)]?.013:.055)*W*min(1,au),drag=s.kg*s.a0*.42/(s.max*s.max)*1.15*u*au,cd=cos(de),sd=sin(de);
    // 경사: 지면 기울기만큼 중력이 끌어당긴다
    const e=1.4,gx=(hgt(c.x+e,c.z,c.y+.6)-hgt(c.x-e,c.z,c.y+.6))/(2*e),gz=(hgt(c.x,c.z+e,c.y+.6)-hgt(c.x,c.z-e,c.y+.6))/(2*e),sl=gx*S+gz*Q,sv=gx*Q-gz*S;
    let X=Ff*cd-Yf*sd+Fr-sg*roll-drag-W*sl*.92,Yy=Yf*cd+Ff*sd+Yr-W*sv*.35;let Mz=s.a*(Yf*cd+Ff*sd)-s.b*Yr;
    // 자세제어: 핸들이 가리키는 것보다 더 돌면 잡아 준다 (사이드 브레이크를 당기면 꺼진다)
    if(!c.hb&&au>4){const wr=clamp(u*Math.tan(de)/s.wb,-mu*G0/au,mu*G0/au);Mz-=(c.w-wr)*s.I*(c.bike?ez?10:7:ez?6:3.2)}
    if(!th&&au<.5&&abs(sl)<.6||c.hb&&au<.4){u*=exp(-12*dt);X=0}                       // 정차 유지
    ax=X/s.kg;ay=Yy/s.kg;const k=ss(1.2,4.5,au);                                       // 아주 느릴 때는 바퀴가 굴러가는 방향대로만 움직인다
    const u1=u+(ax+v*c.w*k)*dt,v1=v+(ay-u*c.w)*dt,w1=c.w+Mz/s.I*dt,wk=u1*Math.tan(de)/s.wb;u=u1;if(sg*u<0&&(br||!th))u=0;c.w=lerp(wk,w1,k);v=lerp(s.b*c.w,v1,k);c.slip=k*max(abs(v-s.b*c.w)-.25,0)+(c.hb&&au>3?1.5:0)+c.ws*2*(au<12?1:0)+(br>.9&&au>9?.8:0);c.lk=c.hb&&au>1}
  else{c.w*=exp(-.2*dt);c.slip=0}
  c.ax=lerp(c.ax||0,ax,1-exp(-18*dt));c.ay=lerp(c.ay||0,ay,1-exp(-14*dt));c.h+=c.w*dt;const S2=sin(c.h),Q2=cos(c.h);c.vf=u;c.vx=u*S2+v*Q2;c.vz=u*Q2-v*S2;c.x+=c.vx*dt;c.z+=c.vz*dt;
  // 낙하와 착지
  const v0=c.y,g2=hgt(c.x,c.z,c.y+.6);c.vy-=G0*1.15*dt;c.y+=c.vy*dt;if(c.y<=g2){const hit=-c.vy-max(0,(v0-g2)/dt*.0);if(air){c.hv=(c.hv||0)-min(3,-c.vy*.35);if(c.vy<-7)crash(c,(-c.vy-4)*1.1,0,0)}c.y=g2;c.vy=clamp((g2-v0)/dt,-9,6)}
  // 현가장치: 가속하면 들리고, 제동하면 숙이고, 돌면 바깥으로 기운다
  const sp=(k,d,t,p,q)=>{c[q]=(c[q]||0)+(k*(t-(c[p]||0))-d*(c[q]||0))*dt;c[p]=(c[p]||0)+c[q]*dt};const soft=c.t=='super'?.55:BS[c.t]||c.t=='van'||c.t=='suv'?1.5:1;sp(95,9,clamp(-c.ax*.0072*soft,-.09,.09),'pt','pv');sp(85,8,clamp(-c.ay*.0092*soft,-.13,.13),'rl','rv');sp(130,10,0,'hy','hv')}
// 닿은 점에서의 충격량 (e 반발, f 마찰). b가 없으면 고정된 벽
function impulse(a,b,ax,az,bx,bz,nx,nz,e,f){const va=[a.vx+(a.w||0)*az,a.vz-(a.w||0)*ax],vb=b?[b.vx+(b.w||0)*bz,b.vz-(b.w||0)*bx]:[0,0],rx=vb[0]-va[0],rz=vb[1]-va[1],vn=rx*nx+rz*nz;if(vn>=0)return 0;const ca=az*nx-ax*nz,cb=b?bz*nx-bx*nz:0,k=1/a.s.kg+ca*ca/a.s.I+(b?1/b.s.kg+cb*cb/b.s.I:0),j=-(1+(vn<-3?e:0))*vn/k;let tx=rx-vn*nx,tz=rz-vn*nz;const tl=hypot(tx,tz)||1;tx/=tl;tz/=tl;const jt=min(f*j,tl/(k*1.6)),Jx=nx*j-tx*jt,Jz=nz*j-tz*jt;
  a.vx-=Jx/a.s.kg;a.vz-=Jz/a.s.kg;a.w=clamp((a.w||0)-(az*Jx-ax*Jz)/a.s.I,-7,7);if(b){b.vx+=Jx/b.s.kg;b.vz+=Jz/b.s.kg;b.w=clamp((b.w||0)+(bz*Jx-bx*Jz)/b.s.I,-7,7)}return j}
// 찌그러짐: 부딪힌 곳 주변의 꼭짓점을 안쪽으로 민다
function dent(c,rx,rz,v){if(v<3.5||c.rot||near(c)>90)return;if(!c.dgs){const mp=new Map();c.dgs=carParts(c.t,c.col,2).map(p=>{if(p.s=='st')return p.g.clone();const g=new T.BufferGeometry();for(const k in p.g.attributes)g.setAttribute(k,p.g.attributes[k]);const a=p.g.attributes.position;if(!mp.has(a)){const q=a.clone();q.o=a.array;mp.set(a,q)}g.setAttribute('position',mp.get(a));g.setIndex(p.g.index);return g});c.dgs.a=[...mp.values()]}
  const S=sin(c.h),Q=cos(c.h),lx=rx*Q-rz*S,lz=rx*S+rz*Q,R=.75+min(.7,v*.04),D=min(.34,v*.022),l=hypot(lx,lz)||1;for(const p of c.dgs.a){const o=p.o;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),d=hypot(X-lx,(Y-.7)*.6,Z-lz);if(d>R)continue;const w=.6+.8*vn(X*5+c.col%97,Z*5+Y*4),k=(1-d/R)*D*w,nx=X-lx/l*k,nz=Z-lz/l*k,q=i*3;if(hypot(nx-o[q],nz-o[q+2])<.5)p.setXYZ(i,nx,Y-k*.25,nz)}p.needsUpdate=true}}
const undent=c=>{c.dgs=null;dropSolo(c)};
function crash(c,v,rx=0,rz=0){if(v<1.6)return;if(c.bike&&v>(c.s.stand?5.4:EJECT))thrown(c,v);if(rx||rz)dent(c,rx,rz,v);if(v<3)return;const mine=c===P.car,ez=mine&&opt.easy;c.hp-=(v-2.2)*(ez?.8:mine?1.5:1.15);if(v>5)for(let i=0;i<min(8,v*.6);i++)puff(c.x+rx,.8,c.z+rz,i%2?0xffc26a:0xb9bcc0,.35,rr2(-3,3),rr2(1,4),rr2(-3,3));if(c===P.car){shake=min(1,v/14);if(P.ej){}else if(v>(ez?11:8))hurt((v-(ez?10.5:7.5))*(ez?1:1.5));if(v>12&&!P.ej)slowmo(.45,.35);sfx.crash(v/16)}else if(near(c)<60)sfx.crash(v/36)}
function carHits(){for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){const a=cars[i],b=cars[j];if(abs(a.y-b.y)>2.6)continue;const D0=(a.s.L+b.s.L)/2+.6;if(abs(a.x-b.x)>D0||abs(a.z-b.z)>D0)continue;
  for(const p of a.off)for(const q of b.off){const sa=sin(a.h)*p,ca=cos(a.h)*p,sb=sin(b.h)*q,cb=cos(b.h)*q,dx=b.x+sb-a.x-sa,dz=b.z+cb-a.z-ca,d=hypot(dx,dz)||.01,o=a.r+b.r-d;if(o<=0)continue;
    const nx=dx/d,nz=dz/d,ma=a.s.kg,mb=b.s.kg,t=ma+mb;a.x-=nx*o*mb/t;a.z-=nz*o*mb/t;b.x+=nx*o*ma/t;b.z+=nz*o*ma/t;const ax=sa+nx*a.r,az=ca+nz*a.r,bx=sb-nx*b.r,bz=cb-nz*b.r,J=impulse(a,b,ax,az,bx,bz,nx,nz,.16,.38);if(!J)continue;for(const k of[a,b])if(arc(k))k.w*=.15;const da=J/ma,db=J/mb;crash(a,da,ax,az);crash(b,db,bx,bz);
    const sv=max(da,db);if(sv>2.5){a.daze=b.daze=1.4;const o2=a===P.car?b:b===P.car?a:null;if(o2){if(o2.role=='cop')addHeat(.6);else if(o2.ai&&o2.role!='prey'&&sv>4){addHeat(.2);say3(o2,pick(['아 내 범퍼!','운전 똑바로 해요!','블랙박스 다 찍혔어!','보험 불러요, 보험!']))}}}}}}
// 타이어 자국
const SKN=700,skP=new Float32Array(SKN*12),skG=new T.BufferGeometry();{const ix=[];for(let i=0;i<SKN;i++)ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);skG.setAttribute('position',new T.BufferAttribute(skP,3));skG.setIndex(ix)}const skM=new T.Mesh(skG,new T.MeshBasicMaterial({color:0x08080a,transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,...PO(-4)}));skM.frustumCulled=false;scene.add(skM);let ski=0;
function skid(c){const on=c.slip>1.4&&c.y<hgt(c.x,c.z,c.y)+.1&&(GK[gi(c.x,c.z)]||deckAt(c.x,c.z,c.y)!==null)&&near(c)<120,S=sin(c.h),Q=cos(c.h),b=c.s.b,h=c.s.w/2-.12,W=c.bike?[0]:[-1,1],now=W.map(q=>[c.x-S*b+Q*h*q,c.z-Q*b-S*h*q]);if(on&&c.sk)W.forEach((q,i)=>{const a=c.sk[i],e=now[i],dx=e[0]-a[0],dz=e[1]-a[1],l=hypot(dx,dz);if(l<.12||l>5)return;const px=-dz/l*.11,pz=dx/l*.11,ya=hgt(...a,c.y)+.06,ye=hgt(...e,c.y)+.06;skP.set([a[0]+px,ya,a[1]+pz,a[0]-px,ya,a[1]-pz,e[0]-px,ye,e[1]-pz,e[0]+px,ye,e[1]+pz],ski*12);ski=(ski+1)%SKN;skG.attributes.position.needsUpdate=true});c.sk=on?now:null;if(on&&c!==P.car&&Math.random()<.12)puff(now[0][0],.2,now[0][1],0xd8d8d8,.7)}
/* 문과 탄 사람. c.dot: 문을 열어 둘 시간, c.da: 문이 열린 각도 */
const noNpc=c=>{if(c.npc){scene.remove(c.npc.g);c.npc=null}};
function doorStep(c,dt){if(!c.dr)return;if(TXV[c.t])return busLeafStep(c,dt);const o=c.dot>0;if(o)c.dot-=dt;if(!o&&!c.da)return;c.da=lerp(c.da,o?1.12:-.06,1-exp(-(o?9:11)*dt));if(!o&&c.da<=0){c.da=0;if(c===P.car||near(c)<14)sfx.door()}const q=c.ds||'L';for(const k of['L','R'])c.dr[k].parent.rotation.y=(k=='L'?-1:1)*(k==q?c.da:0)}
function riders(c){const own=c===P.car,on=stg&&stg.a.size;if(own&&!on&&!P.fly){if(c.bike){P.b.g.visible=true;seat(P.b,c)}else if(cabin(c.t)){P.b.g.visible=true;seat(P.b,c);const e=P.en>0?ss(0,1,P.en):0;if(e){const g=P.b.g.position,v=TXV[c.t],sd=(c.s.w/2+.5)*(v?-1:1),fw=v?v.dz[0][0]:0,x=c.x+cos(c.h)*sd+sin(c.h)*fw,z=c.z-sin(c.h)*sd+cos(c.h)*fw,q=sin(e*PI)*.12;g.x=lerp(g.x,x,e);g.z=lerp(g.z,z,e);g.y=lerp(g.y,c.y,e)-q;const b=P.b,k=1-e;b.i.rotation.x=lerp(b.i.rotation.x,.05,e)+q*1.6;for(const n of['aL','aR','eL','eR','lL','lR','kL','kR'])b[n].rotation.x*=k}crew.slice(0,3).forEach((p,i)=>{if(cabin(c.t).S[i+1]&&near(p)<4){p.b.g.visible=true;seat(p.b,c,i+1)}})}else P.b.g.visible=false}
  const K=cabin(c.t);if(!K||own){noNpc(c);return}const d=hypot(c.x-cam.position.x,c.z-cam.position.z),v=d<LODD*(HQ?1:.7)&&c.g.visible&&c.hp>0&&(c.drv=='npc'||c.ai||c.role=='cop'&&!c.out);if(!v)return noNpc(c);if(!c.npc){c.look=c.look||(c.role=='cop'?L_COP:c.ai?L_THUG:pick(LOOKS));c.npc=mkBody(c.look)}seat(c.npc,c)}
// 두 관절을 풀어 손과 발을 목표에 닿게 한다
function ik(u,l,x,y,z,a,b,sg){const D=clamp(hypot(x,y,z),abs(a-b)+.02,a+b-.004),e=sg*Math.acos(clamp((D*D-a*a-b*b)/(2*a*b),-1,1)),vy=-a-b*cos(e),vz=-b*sin(e),s=Math.asin(clamp(-x/vy,-.9,.9)),cy=cos(s)*vy;u.rotation.set(atan2(z,y)-atan2(vz,cy),0,s);l.rotation.x=e}
const seQ=new T.Quaternion(),seV=new T.Vector3();
function seat(b,c,slot=0,add=0){const s=c.s,B=c.bike,K=cabin(c.t),k=B?1:.92,S=!B&&K.S[slot]||null,hx=B?0:S[0],hy=B?s.seat+.065:S[1],hz=B?s.hz-(slot==5?.25:0):S[2]+K.oz,rx=B&&s.stand?.04+add:B?.13+min(.2,abs(c.vf)*.007)+add:-(slot>1?.24:K.rec),C=cos(rx),N=sin(rx),w=b.w||1;
  c.g.updateMatrix();seQ.copy(c.g.quaternion).multiply(c.bd.quaternion);seV.set(hx,hy-.86*k*C,hz-.86*k*N).add(c.bd.position).applyQuaternion(c.bd.quaternion).applyQuaternion(c.g.quaternion).add(c.g.position);b.g.position.copy(seV);b.g.quaternion.copy(seQ);b.g.scale.setScalar(k);b.i.position.set(0,0,0);b.i.rotation.set(rx,0,0);b.b.rotation.y=0;if(b.fL)b.fL.rotation.x=b.fR.rotation.x=s.stand?-rx:.1;b.gt=null;b.helOn=B&&!s.stand;if(b.hel)b.hel.visible=b.helOn;
  const T1=(x,y,z,jx,jy)=>{const u=(y-hy)/k,v=(z-hz)/k;return[(x-hx)/k-jx,u*C+v*N+.86-jy,-u*N+v*C]};
  for(const q of[1,-1]){let g,f;if(B){const[gx,gy,gz]=s.hnd,y0=gy+.02-s.H[0],z0=gz-.03-s.H[1],a=c.sa||0,rc=cos(s.rk),rs=sin(s.rk),ly=y0*rc-z0*rs,lz=y0*rs+z0*rc,X=q*gx*cos(a)+lz*sin(a),Z=-q*gx*sin(a)+lz*cos(a);g=[X,s.H[0]+ly*rc+Z*rs,s.H[1]-ly*rs+Z*rc];f=[q*s.foot[0],s.foot[1],s.foot[2]];if(s.stand)f[2]=slot==5?-.4+(q>0?.07:0):q>0?.12:-.1;if(slot==5)g=[q*.17,hy+.2,hz+.3]}
    else if(!slot){const a=clamp((c.de||0)*2.2,-.9,.9),r=BS[c.t]?.22:.17,tl=BS[c.t]?1.1:.42,u=sin(a)*q*r;g=[K.sw[0]+q*cos(a)*r,K.sw[1]+u*cos(tl)+.01,K.sw[2]+K.oz-.02+u*sin(tl)];f=[hx+q*.11,K.fl+.03,hz+.62]}else{g=[hx+q*.1,hy+.12,hz+.27];f=[hx+q*.11,K.fl+.03,hz+(slot>1?.42:.55)]}
    const A=q>0?'L':'R',h=T1(...g,q*.222*w,1.345),e=T1(...f,q*.088*w,.86);ik(b['a'+A],b['e'+A],...h,.29,.315,-1);ik(b['l'+A],b['k'+A],...e,.41,.435,1)}}
function carDraw(c,dt){c.g.visible=near(c)<FAR*.8;const pS=sin(c.h),pQ=cos(c.h),pl=c.s.L*.36,pw=.8;c.g.position.set(c.x,c.y+.02,c.z);c.g.rotation.y=c.h;if(c.rot){c.g.rotation.x=0;c.g.rotation.z=0}else if(c.y-hgt(c.x,c.z,c.y)<.3){const k=1-exp(-14*dt);c.g.rotation.x=lerp(c.g.rotation.x,-atan2(hgt(c.x+pS*pl,c.z+pQ*pl,c.y+1)-hgt(c.x-pS*pl,c.z-pQ*pl,c.y+1),pl*2),k);c.g.rotation.z=lerp(c.g.rotation.z,atan2(hgt(c.x+pQ*pw,c.z-pS*pw,c.y+1)-hgt(c.x-pQ*pw,c.z+pS*pw,c.y+1),pw*2),k)}if(c.rot)c.rot.rotation.y+=dt*(c.drv||c.y>hgt(c.x,c.z)+1?26:0);const sc=c.bike;if(c.rot){c.roll=lerp(c.roll,c.st*.3,1-exp(-3*dt));c.bd.rotation.z=c.roll;c.bd.rotation.x=lerp(c.bd.rotation.x,c.th*.2,.1)}else if(sc){c.roll=lerp(c.roll,clamp(-Math.atan(c.vf*(c.w||0)/G0),...(c.s.stand?[-.26,.26]:[-.8,.8])),1-exp(-9*dt));c.bd.rotation.z=c.roll;c.body.rotation.x=(c.pt||0)*.35}else{c.bd.rotation.z=0;c.bd.rotation.x=(c.pt||0)*.5;c.bd.position.y=c.hy||0}if(c.fall){c.lay=lerp(c.lay||0,c.fall*1.36,1-exp(-7*dt));c.g.rotation.z=c.lay;c.g.position.y+=abs(c.lay)*.13;c.bd.rotation.z=0}else c.lay=0;skid(c);
  for(const w of c.wh){w.rotation.x+=(c.lk&&!w.front?0:c.vf+(c.ws||0)*6)*dt/(c.bike?c.s.R:.34);if(w.front&&!c.bike)w.rotation.y=c.de||0}if(c.steer){c.sa=lerp(c.sa||0,clamp((c.de||0)*1.15-(abs(c.vf)>4?c.roll*.1:0),-.6,.6),1-exp(-14*dt));c.steer.rotation.y=c.sa}doorStep(c,dt);busDoors(c,dt);
  if(c!==P.car)c.bm.visible=!c.rot&&night>.2&&!!c.drv&&c.hp>0;if(c.sir){const on=c.role=='cop'&&wanted>0||c.chase,k=(performance.now()/160|0)%2;c.sir[0].visible=!on||k;c.sir[1].visible=!on||!k}
  if(c.rider)seat(c.rider,c);if(c.rider2)seat(c.rider2,c,5);riders(c)
  if(c.hp<c.s.hp*.3&&Math.random()<dt*14&&near(c)<90)puff(c.x+sin(c.h)*c.s.L*.4,1.1,c.z+cos(c.h)*c.s.L*.4,c.hp<=0?0x2b2b2b:0x9a9a9a,1.2)}

