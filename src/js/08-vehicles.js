/* ───────── 탈것 ───────── */
const SPEC={
  sedan:{n:'중형 세단',L:4.6,w:1.86,acc:13,max:39,yaw:2.3,m:1.3,hp:100},hatch:{n:'경차',L:3.5,w:1.6,acc:11,max:32,yaw:2.7,m:.9,hp:80},
  suv:{n:'SUV',L:4.7,w:1.95,acc:12,max:37,yaw:2.1,m:1.7,hp:130},taxi:{n:'한성 택시',L:4.6,w:1.86,acc:13.5,max:40,yaw:2.4,m:1.3,hp:110},
  truck:{n:'1톤 트럭',L:5.2,w:1.9,acc:9.5,max:31,yaw:2,m:2.2,hp:160},bus:{n:'104번 버스',L:10.4,w:2.5,acc:8,max:29,yaw:1.35,m:6,hp:320},
  scooter:{n:'배달 스쿠터',L:1.9,w:.75,acc:15,max:33,yaw:3,m:.35,hp:60},cop:{n:'순찰차',L:4.6,w:1.86,acc:15.5,max:42,yaw:2.5,m:1.5,hp:150},
  k5:{n:'기운차 과학 5호기',L:4.7,w:1.88,acc:15,max:43,yaw:2.45,m:1.5,hp:220},cub:{n:'시내백 오토바이',L:1.9,w:.75,acc:17,max:37,yaw:3,m:.35,hp:160},van:{n:'운동회 승합차',L:5,w:1.98,acc:13,max:37,yaw:2.1,m:2,hp:150},tow:{n:'견인차',L:6,w:2.05,acc:12.5,max:37,yaw:2.1,m:3,hp:260},super:{n:'황금 금수저 GT',L:4.5,w:2,acc:22,max:56,yaw:2.7,m:1.4,hp:170},apc:{n:'장갑차',L:6.4,w:2.6,acc:11,max:35,yaw:1.8,m:6,hp:500},heli:{n:'헬기',L:7,w:2.6,acc:10,max:46,yaw:1.5,m:4,hp:260},
  boss:{n:'수금차',L:5,w:1.95,acc:12,max:38,yaw:2.2,m:1.6,hp:160}};
const CC=[0xf2f1ee,0xf2f1ee,0x1f2226,0x34383d,0x9a9fa3,0xc6c9c9,0x243a63,0x8e2b25,0x6a7f6a,0xd9b13a];
const wheelG=(()=>{const b=new Batch(),g=new T.CylinderGeometry(.34,.34,.24,14);g.rotateZ(PI/2);b.geo(g,0,0,0,0x1b1b1d);const h=new T.CylinderGeometry(.19,.19,.26,8);h.rotateZ(PI/2);b.geo(h,0,0,0,0xbfc3c6);return b.build()})();
const geoCache={},rotG=(()=>{const b=new Batch();for(const a of[0,PI/2])b.box(0,0,0,10.5,.05,.32,0x24272a,a);b.box(0,-.1,0,.5,.2,.5,0x3a3d40);return b.build()})();
const XG={van(b,l,c,s,h,w,li,GL){b.prism([[-h,.35],[-h,1.75],[-h+.2,1.95],[h-1.5,1.95],[h-.55,1.15],[h,.95],[h,.35]],w,c,.06);b.prism([[-h+.35,1.15],[-h+.45,1.8],[h-1.55,1.8],[h-.75,1.15]],w+.03,GL,.09);b.box(0,1.95,-.4,w*.7,.05,3,0x2a2c30);li(.7)},
 tow(b,l,c,s,h,w,li,GL){b.prism([[h-2,.4],[h-2,2.1],[h-.9,2.1],[h-.12,1.25],[h,1],[h,.4]],w,c,.06);b.prism([[h-1.6,1.3],[h-1.55,1.95],[h-.88,1.95],[h-.22,1.3]],w+.02,GL,.08);b.box(0,.55,-1,w,.25,4,0x3a3d40);b.prism([[-1.6,.8],[-1.2,.8],[-2.9,2.5],[-3.1,2.35]],.5,0xd6432f);b.box(0,1,-2.95,.12,1.35,.12,0x222222);b.box(0,.5,-3,1.5,.14,.3,0x222222);for(const q of[-1,1]){l.box(q*.6,2.12,h-1.6,.5,.2,.3,0xffa524);b.box(q*(w/2-.1),.8,-1,.2,.4,3.6,0xf2f0ea)}li(.7)},
 super(b,l,c,s,h,w,li,GL){b.prism([[-h,.32],[-h,.78],[-h+.35,.92],[.1,.84],[h-.5,.55],[h,.4],[h,.26]],w,c,.05);b.prism([[-h+.7,.88],[-.55,1.12],[.05,1.1],[h*.56,.7]],w-.3,GL,.24);b.box(0,1.05,-h+.2,w*.95,.06,.42,c);for(const q of[-1,1]){b.box(q*.75,.88,-h+.25,.08,.2,.2,0x1a1a1a);b.box(q*(w/2),.42,-.5,.06,.24,.9,0x1a1a1a);l.box(q*.7,.5,h-.42,.34,.08,.2,0xfffbe6);l.box(q*.62,.68,-h+.0,.5,.07,.06,0xff2a1c)}},
 apc(b,l,c,s,h,w,li,GL){b.prism([[-h,.6],[-h,2.1],[-h+.3,2.45],[h-1.7,2.45],[h-.5,1.7],[h,1.1],[h-.3,.6]],w,c,.16);b.box(0,1.75,h-1.25,w*.72,.42,.7,GL);b.box(0,2.45,-.4,1.2,.4,1.2,c);b.box(0,2.6,.7,.14,.14,1.6,0x1d2022);for(const q of[-1,1]){b.box(q*(w/2),1.5,-.6,.06,.3,2.6,0xf2f2ee);l.box(q*.4,2.5,h-1.9,.5,.16,.3,q>0?0xff3a2a:0x3a6cff)}li(1)},
 heli(b,l,c,s,h,w,li,GL){b.geo(SPH,0,1.55,.6,c,1.25,1.15,2.1);b.geo(SPH,0,1.75,1.35,GL,1.08,.9,1.55);b.prism([[-6.2,2],[-6.2,2.35],[-.6,2.5],[-.6,1.2]],.7,c,.2);b.box(0,2,-6.1,.12,1.5,.7,c);b.box(0,2.1,-5.5,2.2,.08,.5,c);b.box(0,2.6,.2,.3,.45,.3,0x3a3d40);for(const q of[-1,1]){b.box(q*1.05,0,.4,.12,.12,3.8,0x2b2e31);for(const z of[-.6,1.3])b.box(q*.95,.1,z,.08,.7,.08,0x2b2e31)}l.box(0,.55,2.2,.3,.16,.2,0xfff4d0);l.box(0,2.75,-6.1,.14,.14,.14,0xff2a1c)}};
function carGeo(t,c){const key=t+c;if(geoCache[key])return geoCache[key];const b=new Batch(),l=new Batch(),s=SPEC[t],h=s.L/2,w=s.w,GL=0x1d2a35;
  const lights=(y,hw=.62)=>{for(const q of[-1,1]){l.box(q*(w/2-.27),y,h-.03,.42,.17,.1,0xfff4d0);l.box(q*(w/2-.25),y+.08,-h+.03,.42,.17,.1,0xff2a1c)}b.box(0,.42,h,.62,.16,.06,0xffffff);b.box(0,.5,-h,.62,.16,.06,0xffffff)};
  if(['sedan','taxi','cop','boss','hatch','suv','k5'].includes(t)){
    const k=t=='suv'?.22:t=='hatch'?.1:0,r=t=='hatch'||t=='suv'?-h+.15:-h+.75;
    b.prism([[-h,.3],[-h,.82+k],[-h+.25,.98+k],[h*.42,.96+k],[h-.25,.76+k],[h,.6+k],[h,.3]],w,c,.05);
    b.prism([[r,.96+k],[r+.45,1.46+k*1.6],[h*.1,1.46+k*1.6],[h*.46,.95+k]],w-.12,GL,.2);b.prism([[r+.42,1.45+k*1.6],[r+.5,1.52+k*1.6],[h*.08,1.52+k*1.6],[h*.14,1.45+k*1.6]],w-.5,c);
    for(const q of[-1,1]){b.box(q*(w/2+.06),.98+k,h*.36,.16,.14,.2,c);b.prism([[-.28,.95+k],[-.2,1.47+k*1.6],[-.08,1.47+k*1.6],[-.12,.95+k]],.06,c,0,q*(w/2-.13));}
    b.box(0,.28,0,w*.98,.12,s.L-.1,0x222427);lights(.66+k*.8);for(const q of[-1,1]){for(const z of[s.L*.31,-s.L*.31]){const g=new T.CylinderGeometry(.43,.43,.06,16);g.rotateZ(PI/2);b.geo(g,q*(w/2-.012),.4,z,0x141416)}for(const z of[-.32,.75])b.box(q*(w/2-.015),.42,z,.04,.5+k,.02,0x222222);for(const z of[-.1,.98-.35])b.box(q*(w/2+.005),.82+k,z-.45,.03,.035,.2,0xb9bcbe);b.box(q*(w/2),.36,0,.05,.09,s.L*.5,0x2a2c2f)}b.box(0,.42,h+.01,w*.7,.2,.05,0x1a1c1f);b.box(0,.7+k*.6,h-.05,w*.42,.12,.1,0x1a1c1f);
    if(t=='taxi'){l.box(0,1.52,-.35,.8,.2,.26,0xffe07a);b.box(0,.62,0,w+.02,.12,s.L*.7,0x2a2a2a)}
    if(t=='cop'){b.box(0,.6,0,w+.03,.2,s.L*.86,0x1f4fc4);b.box(0,1.52,-.3,1.3,.06,.3,0x222222)}
    if(t=='boss'){l.box(0,.62,h+.01,.9,.05,.05,0xffd98a)}
  }
  if(t=='truck'){b.prism([[h-1.7,.4],[h-1.7,1.95],[h-.75,1.95],[h-.1,1.15],[h,.9],[h,.4]],w,c,.06);b.prism([[h-1.35,1.2],[h-1.3,1.8],[h-.72,1.8],[h-.2,1.2]],w+.02,GL,.08);b.box(0,.55,-.9,w,.16,3.4,0x55595d);for(const q of[-1,1])b.box(q*(w/2-.04),.7,-.9,.08,.42,3.4,c);b.box(0,.7,-h+.05,w,.42,.08,c);for(let i=0;i<5;i++)b.box((i%2?.4:-.4),.71,-2+i*.6,.75,.6,.55,[0xb98a52,0x7aa04a,0xd8c9a0][i%3]);lights(.62)}
  if(t=='bus'){b.prism([[-h,.35],[-h,3],[-h+.2,3.15],[h-.3,3.15],[h,2.8],[h,.35]],w,c,.04);b.box(0,1.25,0,w+.03,1.15,s.L-.9,GL);b.box(0,1.2,h-.02,w-.3,1.35,.1,GL);b.box(0,1.3,-h+.02,w-.5,.9,.1,GL);for(let i=0;i<6;i++)b.box(0,1.25,-h+1.2+i*1.6,w+.06,1.15,.14,c);l.box(0,2.72,h-.02,1.7,.3,.1,0xd2f34c);b.box(0,.75,0,w+.05,.18,s.L-.4,0xffffff);b.box(0,3.15,-1.5,1.7,.3,3,0xd8d5cd);lights(.7)}
  if(t=='k5'){b.box(w*.2,.985,h*.55,.5,.01,.7,0xc9b9a0);b.box(-w/2-.01,.5,.4,.03,.22,.9,0x9a9084);b.box(0,1.53,-.9,.05,.5,.05,0x222222)}
  if(XG[t])XG[t](b,l,c,s,h,w,lights,GL);
  if(t=='scooter'||t=='cub'){b.box(0,.42,-.15,.34,.2,1,c);b.box(0,.6,-.35,.34,.28,.75,c);b.box(0,.86,-.3,.32,.1,.75,0x1d1d1f);b.prism([[.38,.4],[.6,1.05],[.74,1.05],[.62,.4]],.4,c);b.box(0,1.1,.62,.62,.07,.08,0x222222);b.box(0,.3,.72,.1,.6,.1,0x777777);b.box(0,.92,-.74,.52,.5,.5,0xe23a2e);l.box(0,.9,.76,.2,.16,.06,0xfff4d0);l.box(0,.72,-.98,.22,.1,.05,0xff2a1c)}
  return geoCache[key]=[b.build(),l.build()]}
const cars=[];const beamM=new T.MeshBasicMaterial({map:glowT,color:0xffe6b0,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,fog:false}),beamG=new T.PlaneGeometry(7,17);beamG.rotateX(-PI/2);
const redM=new T.MeshBasicMaterial({color:0xff2222}),bluM=new T.MeshBasicMaterial({color:0x2255ff}),lampG=new T.BoxGeometry(.55,.16,.28);
function mkCar(t,x,z,h,c){const s=SPEC[t];c=c??(t=='taxi'?0xf28a1e:t=='cop'?0xf4f4f2:t=='bus'?0xe23a2e:t=='truck'?0x3c6fb4:t=='boss'?0x141416:t=='scooter'?pick([0xf2f1ee,0xe2b52c,0x2f8f8a]):({k5:0xe9e4d8,cub:0xa83a2c,van:0x15161a,tow:0xe8b52c,super:0xe0ae32,apc:0x2a3550,heli:0x39424c})[t]??pick(CC));const bike=t=='scooter'||t=='cub';
  const g=new T.Group(),bd=new T.Group();g.rotation.order='YXZ';const[a,l]=carGeo(t,c),m=new T.Mesh(a,MAT.paint);m.castShadow=true;bd.add(m,new T.Mesh(l,MAT.neon));g.add(bd);
  const wh=[],zz=t=='bus'?[3.4,-3]:bike?[.72,-.62]:t=='truck'?[1.6,-1.5]:[s.L*.31,-s.L*.31];
  for(const q of t=='heli'?[]:bike?[0]:[-1,1])for(const k of[0,1]){const w=new T.Mesh(wheelG,MAT.flat);w.position.set(q*(s.w/2-.12),t=='bus'?.45:.34,zz[k]);if(t=='bus')w.scale.setScalar(1.35);if(bike)w.scale.set(.5,.9,.9);if(t=='apc'){w.scale.set(1.5,1.5,1.5);w.position.y=.5};w.rotation.order='YXZ';w.front=!k;g.add(w);wh.push(w)}
  const bm=new T.Mesh(beamG,beamM);bm.position.set(0,.09,s.L/2+7.5);bm.renderOrder=3;g.add(bm);
  let sir;if(t=='cop'){sir=[new T.Mesh(lampG,redM),new T.Mesh(lampG,bluM)];sir[0].position.set(-.35,1.65,-.3);sir[1].position.set(.35,1.65,-.3);bd.add(...sir)}
  let rot;if(t=='heli'){rot=new T.Mesh(rotG,MAT.flat);rot.position.set(0,3.05,.2);bd.add(rot)}scene.add(g);const r=s.w/2+.08,n=t=='bus'?4:bike?1:2,off=[];for(let i=0;i<n;i++)off.push(n==1?0:lerp(-s.L/2+r,s.L/2-r,i/(n-1)));
  const o={t,s,g,bd,wh,bm,sir,rot,bike,col:c,x,z,y:hgt(x,z),vy:0,h,vx:0,vz:0,vf:0,th:0,st:0,hb:false,hp:s.hp,r,off,drv:null,ai:null,roll:0,stuck:0,w:0,ax:0,ay:0,gr:0,rpm:0,slip:0};cars.push(o);return o}
function rmCar(c){if(c.dg)c.dg.dispose();if(c.rider)scene.remove(c.rider.g);scene.remove(c.g);const i=cars.indexOf(c);if(i>=0)cars.splice(i,1)}
const roofAt=(x,z,y)=>{let m=max(hgt(x,z),WL+.6);for(const c of cellAt(x,z)){if(c.t>y+1.6||c.t<m)continue;const dx=x-c.x,dz=z-c.z;if(abs(dx*c.c-dz*c.s)<c.a+1&&abs(dx*c.s+dz*c.c)<c.b+1)m=c.t}return m};
function heliStep(c,dt){const on=c===P.car&&c.hp>0,up=on?(K.Space?1:0)-(K.ShiftLeft||K.ShiftRight||joy.run?1:0):-.6;c.h-=c.st*c.s.yaw*dt;const v=c.th*c.s.max,k=1-exp(-.9*dt);c.vx=lerp(c.vx,sin(c.h)*v,k);c.vz=lerp(c.vz,cos(c.h)*v,k);c.vy=lerp(c.vy,up*(up>0?17:13),1-exp(-2*dt));c.x=clamp(c.x+c.vx*dt,-MX+20,MX-20);c.z=clamp(c.z+c.vz*dt,-MZ+20,MZ-20);const f=roofAt(c.x,c.z,c.y);c.y+=c.vy*dt;if(c.y<f){c.y=f;c.vy=max(0,c.vy);c.vx*=.9;c.vz*=.9}c.y=min(c.y,330);c.vf=c.vx*sin(c.h)+c.vz*cos(c.h);c.slip=0;const h=push(c,2.6,c.y+.6);if(h){const q=c.vx*h.x+c.vz*h.z;if(q<0){c.vx-=h.x*q*1.4;c.vz-=h.z*q*1.4;crash(c,-q)}}}
/* 차량 물리: 두 바퀴 축 모델. 타이어 미끄럼각에 따른 옆힘(마찰원), 앞뒤 하중 이동, 변속기와 엔진 회전수,
   공기저항, 경사, 노면별 마찰, 현가장치, 회전관성이 있는 충돌을 1/120초 단위로 계산한다. 단위는 m, kg, s. */
const G0=9.81,DRIVE={sedan:'f',hatch:'f',suv:'a',taxi:'r',truck:'r',bus:'r',scooter:'r',cub:'r',cop:'r',boss:'r',k5:'f',van:'f',tow:'r',super:'a',apc:'a'};
for(const k in SPEC){const s=SPEC[k],bike=k=='scooter'||k=='cub';s.kg=s.m*1000+(bike?-150:0);if(k=='bus')s.kg=11000;s.wb=bike?1.3:k=='bus'?6.4:s.L*.6;s.a=s.wb*(DRIVE[k]=='f'?.44:.5);s.b=s.wb-s.a;s.hc=bike?.6:k=='bus'?1.15:k=='truck'||k=='van'||k=='suv'||k=='tow'||k=='apc'?.78:.54;s.I=s.kg*(s.L*s.L+s.w*s.w)/12*(bike?1.6:1.08);s.dl=k=='bus'?.72:bike?.62:.6;s.grip=k=='super'?1.12:bike?.92:k=='bus'||k=='truck'||k=='tow'||k=='apc'?.82:.97;s.a0=s.acc*.46;s.dr=DRIVE[k]}
const GEAR=[.19,.34,.5,.68,.86,1.08];
const torque=r=>r<.12?.62:.62+.38*sin(clamp((r-.12)/.75,0,1.12)*PI*.62);          // 회전수(0~1)에 따른 구동력
const tyre=a=>sin(1.38*Math.atan(9.5*a-.35*(9.5*a-Math.atan(9.5*a))));               // 미끄럼각 → 옆힘 비율
const surfMu=(x,z)=>GK[gi(x,z)]?1-.32*rainT:.56-.12*rainT;
function carStep(c,dt){if(c.t=='heli')return heliStep(c,dt);if(near(c)>420&&!c.ai)return;const n=max(1,Math.ceil(dt*(c.bike?150:120)-.01));for(let i=0;i<n;i++)carSub(c,dt/n);
  // 벽 충돌: 닿은 점의 속도로 충격량을 구해 차를 밀고 돌린다
  const S=sin(c.h),Q=cos(c.h);for(const o of c.off){const p={x:c.x+S*o,z:c.z+Q*o},a=p.x,b=p.z,h=push(p,c.r,c.y+.4);if(!h)continue;c.x+=p.x-a;c.z+=p.z-b;const rx=S*o-h.x*c.r,rz=Q*o-h.z*c.r,j=impulse(c,null,rx,rz,0,0,-h.x,-h.z,.18,.42);if(j)crash(c,j/c.s.kg,rx,rz)}
  c.x=clamp(c.x,-MX+14,MX-14);c.z=clamp(c.z,-MZ+14,MZ-14)}
function carSub(c,dt){const s=c.s,dead=c.hp<=0,th=dead?0:c.th,S=sin(c.h),Q=cos(c.h);let u=c.vx*S+c.vz*Q,v=c.vx*Q-c.vz*S;const au=abs(u),sg=u<0?-1:1;
  // 지면과 수직 운동
  const gy=hgt(c.x,c.z),air=c.y>gy+.08;if(gy-c.y>1.6&&hypot(c.vx,c.vz)>1){c.x-=c.vx*dt*1.5;c.z-=c.vz*dt*1.5;crash(c,hypot(c.vx,c.vz)*.8,S*2,Q*2);c.vx*=-.15;c.vz*=-.15;c.w*=.3;return}
  // 조향: 속도가 빠를수록 접지 한계에 맞춰 각도가 줄고, 핸들은 일정 속도로만 돌아간다
  const mu=surfMu(c.x,c.z)*s.grip,lim=min(s.dl,Math.atan(s.wb*mu*G0*(c.hb?1.7:1.12)/max(9,u*u))+.012);c.de=(c.de||0)+clamp(-c.st*lim-(c.de||0),-2.6*dt,2.6*dt);const de=c.de;
  let ax=0,ay=0;
  if(!air){const W=s.kg*G0,tr=clamp(s.kg*(c.ax||0)*s.hc/s.wb,-W*.36,W*.36),Nf=W*s.b/s.wb-tr,Nr=W*s.a/s.wb+tr;
    // 자동 변속
    c.gr=c.gr||0;const top=g=>GEAR[g]*s.max;c.sh=max(0,(c.sh||0)-dt);if(!c.sh){if(c.gr<5&&au>top(c.gr)*(.62+.33*max(0,th))){c.gr++;c.sh=.16}else if(c.gr>0&&au<top(c.gr-1)*(.48+.24*max(0,th))){c.gr--;c.sh=.1}}
    c.rpm=lerp(c.rpm||0,clamp(au/top(c.gr)*.92+(au<4?abs(th)*.3:0),.13,1),1-exp(-14*dt));
    let drv=0,br=0;if(th>0){if(u<-.5)br=th;else drv=c.sh?0:s.kg*s.a0*2.1*(GEAR[0]/GEAR[c.gr])**.62*torque(c.rpm)*th*(au<s.max?1:0)}else if(th<0){if(u>.6)br=-th;else drv=au<9?s.kg*s.a0*1.3*th:0}
    else drv=-sg*min(au*s.kg*.9,s.kg*.55);                                              // 엔진 브레이크
    let Ff=0,Fr=0;if(s.dr=='f')Ff=drv;else if(s.dr=='r')Fr=drv;else{Ff=drv*.42;Fr=drv*.58}
    const lf=mu*Nf,lr=mu*Nr;c.ws=max(0,max(abs(Ff)/lf,abs(Fr)/lr)-1);Ff=clamp(Ff,-lf*.8,lf*.8);Fr=clamp(Fr,-lr*.8,lr*.8);
    if(br){Ff-=sg*lf*.96*br;Fr-=sg*lr*.9*br}if(c.hb||dead)Fr=-sg*lr*.86*min(1,au);
    const df=mu*Nf*(c.bike?1.05:1),dr=mu*Nr*(c.bike?1.12:1.04);const af=atan2(v+s.a*c.w,max(au,.5))-de*sg,ar=atan2(v-s.b*c.w,max(au,.5));
    let Yf=-tyre(af)*sqrt(max(0,df*df-min(Ff*Ff,df*df*.9))),Yr=-tyre(ar)*sqrt(max(0,dr*dr-min(Fr*Fr,dr*dr*.9)));if(c.hb&&au>2)Yr*=.42;
    const roll=(GK[gi(c.x,c.z)]?.013:.055)*W*min(1,au),drag=s.kg*s.a0*.42/(s.max*s.max)*1.15*u*au,cd=cos(de),sd=sin(de);
    // 경사: 지면 기울기만큼 중력이 끌어당긴다
    const e=1.4,gx=(hgt(c.x+e,c.z)-hgt(c.x-e,c.z))/(2*e),gz=(hgt(c.x,c.z+e)-hgt(c.x,c.z-e))/(2*e),sl=gx*S+gz*Q,sv=gx*Q-gz*S;
    let X=Ff*cd-Yf*sd+Fr-sg*roll-drag-W*sl*.92,Yy=Yf*cd+Ff*sd+Yr-W*sv*.35;let Mz=s.a*(Yf*cd+Ff*sd)-s.b*Yr;
    // 자세제어: 핸들이 가리키는 것보다 더 돌면 잡아 준다 (사이드 브레이크를 당기면 꺼진다)
    if(!c.hb&&au>4){const wr=clamp(u*Math.tan(de)/s.wb,-mu*G0/au,mu*G0/au);Mz-=(c.w-wr)*s.I*(c.bike?7:3.2)}
    if(!th&&au<.5&&abs(sl)<.6||c.hb&&au<.4){u*=exp(-12*dt);X=0}                       // 정차 유지
    ax=X/s.kg;ay=Yy/s.kg;const k=ss(1.2,4.5,au);                                       // 아주 느릴 때는 바퀴가 굴러가는 방향대로만 움직인다
    const u1=u+(ax+v*c.w*k)*dt,v1=v+(ay-u*c.w)*dt,w1=c.w+Mz/s.I*dt,wk=u1*Math.tan(de)/s.wb;u=u1;if(sg*u<0&&(br||!th))u=0;c.w=lerp(wk,w1,k);v=lerp(s.b*c.w,v1,k);c.slip=k*max(abs(v-s.b*c.w)-.25,0)+(c.hb&&au>3?1.5:0)+c.ws*2*(au<12?1:0)+(br>.9&&au>9?.8:0);c.lk=c.hb&&au>1}
  else{c.w*=exp(-.2*dt);c.slip=0}
  c.ax=lerp(c.ax||0,ax,1-exp(-18*dt));c.ay=lerp(c.ay||0,ay,1-exp(-14*dt));c.h+=c.w*dt;const S2=sin(c.h),Q2=cos(c.h);c.vf=u;c.vx=u*S2+v*Q2;c.vz=u*Q2-v*S2;c.x+=c.vx*dt;c.z+=c.vz*dt;
  // 낙하와 착지
  const v0=c.y,g2=hgt(c.x,c.z);c.vy-=G0*1.15*dt;c.y+=c.vy*dt;if(c.y<=g2){const hit=-c.vy-max(0,(v0-g2)/dt*.0);if(air){c.hv=(c.hv||0)-min(3,-c.vy*.35);if(c.vy<-7)crash(c,(-c.vy-4)*1.1,0,0)}c.y=g2;c.vy=clamp((g2-v0)/dt,-9,6)}
  // 현가장치: 가속하면 들리고, 제동하면 숙이고, 돌면 바깥으로 기운다
  const sp=(k,d,t,p,q)=>{c[q]=(c[q]||0)+(k*(t-(c[p]||0))-d*(c[q]||0))*dt;c[p]=(c[p]||0)+c[q]*dt};const soft=c.t=='super'?.55:c.t=='bus'||c.t=='van'||c.t=='suv'?1.5:1;sp(95,9,clamp(-c.ax*.0072*soft,-.09,.09),'pt','pv');sp(85,8,clamp(-c.ay*.0092*soft,-.13,.13),'rl','rv');sp(130,10,0,'hy','hv')}
// 닿은 점에서의 충격량 (e 반발, f 마찰). b가 없으면 고정된 벽
function impulse(a,b,ax,az,bx,bz,nx,nz,e,f){const va=[a.vx+(a.w||0)*az,a.vz-(a.w||0)*ax],vb=b?[b.vx+(b.w||0)*bz,b.vz-(b.w||0)*bx]:[0,0],rx=vb[0]-va[0],rz=vb[1]-va[1],vn=rx*nx+rz*nz;if(vn>=0)return 0;const ca=az*nx-ax*nz,cb=b?bz*nx-bx*nz:0,k=1/a.s.kg+ca*ca/a.s.I+(b?1/b.s.kg+cb*cb/b.s.I:0),j=-(1+(vn<-3?e:0))*vn/k;let tx=rx-vn*nx,tz=rz-vn*nz;const tl=hypot(tx,tz)||1;tx/=tl;tz/=tl;const jt=min(f*j,tl/(k*1.6)),Jx=nx*j-tx*jt,Jz=nz*j-tz*jt;
  a.vx-=Jx/a.s.kg;a.vz-=Jz/a.s.kg;a.w=clamp((a.w||0)-(az*Jx-ax*Jz)/a.s.I,-7,7);if(b){b.vx+=Jx/b.s.kg;b.vz+=Jz/b.s.kg;b.w=clamp((b.w||0)+(bz*Jx-bx*Jz)/b.s.I,-7,7)}return j}
// 찌그러짐: 부딪힌 곳 주변의 꼭짓점을 안쪽으로 민다
function dent(c,rx,rz,v){if(v<3.5||c.rot||near(c)>90)return;const m=c.bd.children[0];if(!c.dg){c.dg=m.geometry.clone();c.dg.o=c.dg.attributes.position.array.slice();m.geometry=c.dg}const S=sin(c.h),Q=cos(c.h),lx=rx*Q-rz*S,lz=rx*S+rz*Q,p=c.dg.attributes.position,o=c.dg.o,R=.75+min(.7,v*.04),D=min(.34,v*.022);for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),d=hypot(X-lx,(Y-.7)*.6,Z-lz);if(d>R)continue;const k=(1-d/R)*D*(.6+.8*hs2(i,c.col%97)),l=hypot(lx,lz)||1,nx=X-lx/l*k,nz=Z-lz/l*k,q=i*3;if(hypot(nx-o[q],nz-o[q+2])<.5)p.setXYZ(i,nx,Y-k*.25,nz)}p.needsUpdate=true}
const undent=c=>{if(!c.dg)return;c.bd.children[0].geometry=carGeo(c.t,c.col)[0];c.dg.dispose();c.dg=null};
function crash(c,v,rx=0,rz=0){if(v<1.6)return;if(rx||rz)dent(c,rx,rz,v);if(v<3)return;c.hp-=(v-2.2)*(c===P.car?1.5:1.15);if(v>5)for(let i=0;i<min(8,v*.6);i++)puff(c.x+rx,.8,c.z+rz,i%2?0xffc26a:0xb9bcc0,.35,rr2(-3,3),rr2(1,4),rr2(-3,3));if(c===P.car){shake=min(1,v/14);if(v>8)hurt((v-7.5)*1.5);sfx.crash(v/16)}else if(near(c)<60)sfx.crash(v/36)}
function carHits(){for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){const a=cars[i],b=cars[j];if(abs(a.y-b.y)>2.6)continue;const D0=(a.s.L+b.s.L)/2+.6;if(abs(a.x-b.x)>D0||abs(a.z-b.z)>D0)continue;
  for(const p of a.off)for(const q of b.off){const sa=sin(a.h)*p,ca=cos(a.h)*p,sb=sin(b.h)*q,cb=cos(b.h)*q,dx=b.x+sb-a.x-sa,dz=b.z+cb-a.z-ca,d=hypot(dx,dz)||.01,o=a.r+b.r-d;if(o<=0)continue;
    const nx=dx/d,nz=dz/d,ma=a.s.kg,mb=b.s.kg,t=ma+mb;a.x-=nx*o*mb/t;a.z-=nz*o*mb/t;b.x+=nx*o*ma/t;b.z+=nz*o*ma/t;const ax=sa+nx*a.r,az=ca+nz*a.r,bx=sb-nx*b.r,bz=cb-nz*b.r,J=impulse(a,b,ax,az,bx,bz,nx,nz,.16,.38);if(!J)continue;const da=J/ma,db=J/mb;crash(a,da,ax,az);crash(b,db,bx,bz);
    const sv=max(da,db);if(sv>2.5){a.daze=b.daze=1.4;const o2=a===P.car?b:b===P.car?a:null;if(o2){if(o2.role=='cop')addHeat(.6);else if(o2.ai&&sv>4){addHeat(.2);say3(o2,pick(['아 내 범퍼!','운전 똑바로 해요!','블랙박스 다 찍혔어!','보험 불러요, 보험!']))}}}}}}
// 타이어 자국
const SKN=700,skP=new Float32Array(SKN*12),skG=new T.BufferGeometry();{const ix=[];for(let i=0;i<SKN;i++)ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);skG.setAttribute('position',new T.BufferAttribute(skP,3));skG.setIndex(ix)}const skM=new T.Mesh(skG,new T.MeshBasicMaterial({color:0x08080a,transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,...PO(-4)}));skM.frustumCulled=false;scene.add(skM);let ski=0;
function skid(c){const on=c.slip>1.4&&c.y<hgt(c.x,c.z)+.1&&GK[gi(c.x,c.z)]&&near(c)<120,S=sin(c.h),Q=cos(c.h),b=c.s.b,h=c.s.w/2-.12,W=c.bike?[0]:[-1,1],now=W.map(q=>[c.x-S*b+Q*h*q,c.z-Q*b-S*h*q]);if(on&&c.sk)W.forEach((q,i)=>{const a=c.sk[i],e=now[i],dx=e[0]-a[0],dz=e[1]-a[1],l=hypot(dx,dz);if(l<.12||l>5)return;const px=-dz/l*.11,pz=dx/l*.11,ya=hgt(...a)+.06,ye=hgt(...e)+.06;skP.set([a[0]+px,ya,a[1]+pz,a[0]-px,ya,a[1]-pz,e[0]-px,ye,e[1]-pz,e[0]+px,ye,e[1]+pz],ski*12);ski=(ski+1)%SKN;skG.attributes.position.needsUpdate=true});c.sk=on?now:null;if(on&&c!==P.car&&Math.random()<.12)puff(now[0][0],.2,now[0][1],0xd8d8d8,.7)}
function carDraw(c,dt){c.g.visible=near(c)<FAR*.8;const pS=sin(c.h),pQ=cos(c.h),pl=c.s.L*.36,pw=.8;c.g.position.set(c.x,c.y+.02,c.z);c.g.rotation.y=c.h;if(c.rot){c.g.rotation.x=0;c.g.rotation.z=0}else if(c.y-hgt(c.x,c.z)<.3){const k=1-exp(-14*dt);c.g.rotation.x=lerp(c.g.rotation.x,-atan2(hgt(c.x+pS*pl,c.z+pQ*pl)-hgt(c.x-pS*pl,c.z-pQ*pl),pl*2),k);c.g.rotation.z=lerp(c.g.rotation.z,atan2(hgt(c.x+pQ*pw,c.z-pS*pw)-hgt(c.x-pQ*pw,c.z+pS*pw),pw*2),k)}if(c.rot)c.rot.rotation.y+=dt*(c.drv||c.y>hgt(c.x,c.z)+1?26:0);const sc=c.bike;if(c.rot){c.roll=lerp(c.roll,c.st*.3,1-exp(-3*dt));c.bd.rotation.z=c.roll;c.bd.rotation.x=lerp(c.bd.rotation.x,c.th*.2,.1)}else if(sc){c.roll=lerp(c.roll,clamp(-Math.atan(c.vf*(c.w||0)/G0),-.8,.8),1-exp(-9*dt));c.bd.rotation.z=c.roll;c.bd.rotation.x=(c.pt||0)*.7}else{c.bd.rotation.z=c.rl||0;c.bd.rotation.x=c.pt||0;c.bd.position.y=c.hy||0}skid(c);
  for(const w of c.wh){w.rotation.x+=(c.lk&&!w.front?0:c.vf+(c.ws||0)*6)*dt/.34;if(w.front)w.rotation.y=c.de||0}
  c.bm.visible=!c.rot&&night>.2&&!!c.drv&&c.hp>0;if(c.sir){const on=c.role=='cop'&&wanted>0,k=(performance.now()/160|0)%2;c.sir[0].visible=!on||k;c.sir[1].visible=!on||!k}
  if(c.rider){const g=c.rider.g;g.position.set(c.x-sin(c.h)*.25,c.y+.3,c.z-cos(c.h)*.25);g.rotation.y=c.h;g.rotation.z=c.roll;sitPose(c.rider)}
  if(c.hp<c.s.hp*.3&&Math.random()<dt*14&&near(c)<90)puff(c.x+sin(c.h)*c.s.L*.4,1.1,c.z+cos(c.h)*c.s.L*.4,c.hp<=0?0x2b2b2b:0x9a9a9a,1.2)}

