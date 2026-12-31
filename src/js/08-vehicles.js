/* ───────── 탈것 ───────── */
const SPEC={
  sedan:{n:'중형 세단',L:4.6,w:1.86,acc:13,max:39,yaw:2.3,m:1.3,hp:100},hatch:{n:'경차',L:3.5,w:1.6,acc:11,max:32,yaw:2.7,m:.9,hp:80},
  suv:{n:'SUV',L:4.7,w:1.95,acc:12,max:37,yaw:2.1,m:1.7,hp:130},taxi:{n:'한성 택시',L:4.6,w:1.86,acc:13.5,max:40,yaw:2.4,m:1.3,hp:110},
  truck:{n:'1톤 트럭',L:5.2,w:1.9,acc:9.5,max:31,yaw:2,m:2.2,hp:160},bus:{n:'104번 버스',L:10.4,w:2.5,acc:8,max:29,yaw:1.35,m:6,hp:320},
  scooter:{n:'배달 스쿠터',L:1.9,w:.75,acc:15,max:33,yaw:3,m:.35,hp:60},cop:{n:'순찰차',L:4.6,w:1.86,acc:15.5,max:42,yaw:2.5,m:1.5,hp:150},
  k5:{n:'기운차 과학 5호기',L:4.7,w:1.88,acc:15,max:43,yaw:2.45,m:1.5,hp:220},cub:{n:'시내백 오토바이',L:1.9,w:.75,acc:16,max:35,yaw:3,m:.35,hp:110},van:{n:'운동회 승합차',L:5,w:1.98,acc:13,max:37,yaw:2.1,m:2,hp:150},tow:{n:'견인차',L:6,w:2.05,acc:12.5,max:37,yaw:2.1,m:3,hp:260},super:{n:'황금 금수저 GT',L:4.5,w:2,acc:22,max:56,yaw:2.7,m:1.4,hp:170},apc:{n:'장갑차',L:6.4,w:2.6,acc:11,max:35,yaw:1.8,m:6,hp:500},heli:{n:'헬기',L:7,w:2.6,acc:10,max:46,yaw:1.5,m:4,hp:260},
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
  const o={t,s,g,bd,wh,bm,sir,rot,bike,col:c,x,z,y:hgt(x,z),vy:0,h,vx:0,vz:0,vf:0,th:0,st:0,hb:false,hp:s.hp,r,off,drv:null,ai:null,roll:0,stuck:0,spin:0};cars.push(o);return o}
function rmCar(c){if(c.rider)scene.remove(c.rider.g);scene.remove(c.g);const i=cars.indexOf(c);if(i>=0)cars.splice(i,1)}
const roofAt=(x,z,y)=>{let m=max(hgt(x,z),WL+.6);for(const c of cellAt(x,z)){if(c.t>y+1.6||c.t<m)continue;const dx=x-c.x,dz=z-c.z;if(abs(dx*c.c-dz*c.s)<c.a+1&&abs(dx*c.s+dz*c.c)<c.b+1)m=c.t}return m};
function heliStep(c,dt){const on=c===P.car&&c.hp>0,up=on?(K.Space?1:0)-(K.ShiftLeft||K.ShiftRight||joy.run?1:0):-.6;c.h-=c.st*c.s.yaw*dt;const v=c.th*c.s.max,k=1-exp(-.9*dt);c.vx=lerp(c.vx,sin(c.h)*v,k);c.vz=lerp(c.vz,cos(c.h)*v,k);c.vy=lerp(c.vy,up*(up>0?17:13),1-exp(-2*dt));c.x=clamp(c.x+c.vx*dt,-MX+20,MX-20);c.z=clamp(c.z+c.vz*dt,-MZ+20,MZ-20);const f=roofAt(c.x,c.z,c.y);c.y+=c.vy*dt;if(c.y<f){c.y=f;c.vy=max(0,c.vy);c.vx*=.9;c.vz*=.9}c.y=min(c.y,330);c.vf=c.vx*sin(c.h)+c.vz*cos(c.h);c.slip=0;const h=push(c,2.6,c.y+.6);if(h){const q=c.vx*h.x+c.vz*h.z;if(q<0){c.vx-=h.x*q*1.4;c.vz-=h.z*q*1.4;crash(c,-q)}}}
function carStep(c,dt){if(c.t=='heli')return heliStep(c,dt);const s=c.s,dead=c.hp<=0;let th=dead?0:c.th;
  const sp0=c.vx*sin(c.h)+c.vz*cos(c.h);c.h-=c.st*s.yaw*clamp(sp0/7,-1,1)*(c.hb?1.4:1)/(1+abs(sp0)*.02)*dt+c.spin*dt;c.spin*=exp(-5*dt);
  const S=sin(c.h),Q=cos(c.h);let f=c.vx*S+c.vz*Q,l=-c.vx*Q+c.vz*S;
  if(th>0)f+=(f<0?24:s.acc*max(0,1-f/s.max))*th*dt;else if(th<0){if(f>.4)f=max(0,f+26*th*dt);else f=max(-10,f+s.acc*.7*th*dt)}
  f-=f*(th?.12:.7)*dt;if(c.hb)f-=Math.sign(f)*min(abs(f),9*dt);if(!th&&abs(f)<.25)f=0;
  l*=exp(-(c.hb?1.7:7.5)*dt);c.slip=abs(l);c.vf=f;c.vx=f*S-l*Q;c.vz=f*Q+l*S;c.x+=c.vx*dt;c.z+=c.vz*dt;
  c.x=clamp(c.x,-MX+14,MX-14);c.z=clamp(c.z,-MZ+14,MZ-14);const gy=hgt(c.x,c.z);if(gy-c.y>2.2){c.x-=c.vx*dt*1.2;c.z-=c.vz*dt*1.2;c.vx*=-.2;c.vz*=-.2}else{const v0=c.y;c.vy-=22*dt;c.y+=c.vy*dt;if(c.y<=gy){if(c.vy<-9&&c===P.car){crash(c,-c.vy);shake=.5}c.y=gy;c.vy=clamp((gy-v0)/dt,-12,7)}}if(!GK[gi(c.x,c.z)]&&abs(f)>13){c.vx*=1-dt*.9;c.vz*=1-dt*.9}
  for(const o of c.off){const p={x:c.x+S*o,z:c.z+Q*o},a=p.x,b=p.z,h=push(p,c.r,c.y+.4);if(h){c.x+=p.x-a;c.z+=p.z-b;const v=c.vx*h.x+c.vz*h.z;if(v<0){c.vx-=h.x*v*1.25;c.vz-=h.z*v*1.25;c.vx*=.96;c.vz*=.96;crash(c,-v);c.spin+=clamp((h.x*Q-h.z*S)*Math.sign(o)*v*.05,-1.5,1.5)*-1}}}
}
function crash(c,v){if(v<4)return;c.hp-=(v-3)*(c===P.car?1.1:.7);if(c===P.car){shake=min(1,v/22);if(v>14)hurt((v-13)*1.1);sfx.crash(v/25)}else if(near(c)<50)sfx.crash(v/50)}
function carHits(){for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){const a=cars[i],b=cars[j];if(abs(a.y-b.y)>2.6)continue;const D0=(a.s.L+b.s.L)/2+.6;if(abs(a.x-b.x)>D0||abs(a.z-b.z)>D0)continue;
  for(const p of a.off)for(const q of b.off){const dx=b.x+sin(b.h)*q-a.x-sin(a.h)*p,dz=b.z+cos(b.h)*q-a.z-cos(a.h)*p,d=hypot(dx,dz)||.01,o=a.r+b.r-d;if(o<=0)continue;
    const nx=dx/d,nz=dz/d,ma=a.s.m,mb=b.s.m,t=ma+mb;a.x-=nx*o*mb/t;a.z-=nz*o*mb/t;b.x+=nx*o*ma/t;b.z+=nz*o*ma/t;
    const v=(b.vx-a.vx)*nx+(b.vz-a.vz)*nz;if(v<0){const J=-1.3*v/(1/ma+1/mb);a.vx-=nx*J/ma;a.vz-=nz*J/ma;b.vx+=nx*J/mb;b.vz+=nz*J/mb;const sv=-v;crash(a,sv*mb/t*1.4);crash(b,sv*ma/t*1.4);
      b.spin+=clamp((nx*cos(b.h)-nz*sin(b.h))*Math.sign(q||1)*sv*.06,-2,2);if(sv>5){a.daze=b.daze=1.2;const o2=a===P.car?b:b===P.car?a:null;if(o2){if(o2.role=='cop')addHeat(.6);else if(o2.ai&&sv>8){addHeat(.2);say3(o2,pick(['아 내 범퍼!','운전 똑바로 해요!','블랙박스 다 찍혔어!','보험 불러요, 보험!']))}}}}}}}
function carDraw(c,dt){c.g.visible=near(c)<FAR*.8;const pS=sin(c.h),pQ=cos(c.h),pl=c.s.L*.36,pw=.8;c.g.position.set(c.x,c.y+.02,c.z);c.g.rotation.y=c.h;if(c.rot){c.g.rotation.x=0;c.g.rotation.z=0}else if(c.y-hgt(c.x,c.z)<.3){const k=1-exp(-14*dt);c.g.rotation.x=lerp(c.g.rotation.x,-atan2(hgt(c.x+pS*pl,c.z+pQ*pl)-hgt(c.x-pS*pl,c.z-pQ*pl),pl*2),k);c.g.rotation.z=lerp(c.g.rotation.z,atan2(hgt(c.x+pQ*pw,c.z-pS*pw)-hgt(c.x-pQ*pw,c.z+pS*pw),pw*2),k)}if(c.rot)c.rot.rotation.y+=dt*(c.drv||c.y>hgt(c.x,c.z)+1?26:0);const sc=c.bike;c.roll=lerp(c.roll,clamp(c.st*c.vf*(sc?-.022:.004),-.5,.5),1-exp(-8*dt));c.bd.rotation.z=-c.roll*(sc?-1:1);c.bd.rotation.x=lerp(c.bd.rotation.x,c.rot?c.th*.2:sc?0:-c.th*.012*(abs(c.vf)>1?1:0),.1);
  for(const w of c.wh){w.rotation.x+=c.vf*dt/.34;if(w.front)w.rotation.y=-c.st*.45}
  c.bm.visible=!c.rot&&night>.2&&!!c.drv&&c.hp>0;if(c.sir){const on=c.role=='cop'&&wanted>0,k=(performance.now()/160|0)%2;c.sir[0].visible=!on||k;c.sir[1].visible=!on||!k}
  if(c.rider){const g=c.rider.g;g.position.set(c.x-sin(c.h)*.25,c.y+.3,c.z-cos(c.h)*.25);g.rotation.y=c.h;g.rotation.z=-c.roll*-1;sitPose(c.rider)}
  if(c.hp<c.s.hp*.3&&Math.random()<dt*14&&near(c)<90)puff(c.x+sin(c.h)*c.s.L*.4,1.1,c.z+cos(c.h)*c.s.L*.4,c.hp<=0?0x2b2b2b:0x9a9a9a,1.2)}

