/* ───────── 사람 ───────── */
const TOR=new T.CylinderGeometry(.92,1,1,10);
const LOOKS=[{s:0xf4f1ea,p:0x23324f,h:0x1d1714,tie:1},{s:0xe95a9b,p:0x7a4a9a,h:0x4a3a34,perm:1},{s:0x2f9e8a,p:0x2c2c30,h:0x2a2320,cap:0xf2541b},{s:0xf0b429,p:0x3d4a68,h:0x15110f,long:1},{s:0x3b4f8c,p:0x8a8f98,h:0x191412,long:1},{s:0xe5e1d8,p:0x6f5a48,h:0x77706a},{s:0xb8402f,p:0x25282c,h:0x15110f},{s:0x7fae5a,p:0x54463a,h:0x3a2c24,perm:1},{s:0x202327,p:0x202327,h:0x0f0d0c,long:1},{s:0x8f7ad1,p:0xe0dccf,h:0x4b2f20,long:1}];
const L_ME={s:0x33363d,p:0x23262c,h:0x2a1c14,vest:0xe8702a},L_THUG={s:0x3a2a55,p:0x141416,h:0x0b0a0a,tie:2,big:1},L_COP={s:0x4a76c9,p:0x1c2740,h:0x15110f,cap:0x1c2740,vest:0xd8e23a};
const pg=new Map();
function personGeo(o){if(pg.has(o))return pg.get(o);const sk=0xeebf98,b=new Batch(),w=o.big?1.25:1;
  b.geo(TOR,0,1.1,0,o.vest||o.s,.235*w,.5,.145*w);b.geo(SPH,0,1.38,0,o.s,.25*w,.11,.145*w);b.geo(CYL,0,1.47,0,sk,.06,.12,.06);b.geo(SPH,0,1.64,0,sk,.125,.155,.135);
  b.geo(SPH,0,1.7,-.025,o.h,.137,.125,.14);if(o.long)b.geo(SPH,0,1.54,-.07,o.h,.14,.22,.09);if(o.perm)for(let i=0;i<7;i++)b.geo(SPH,cos(i*.9)*.1,1.74,sin(i*.9)*.1-.03,o.h,.075,.07,.075);
  if(o.cap){b.geo(CYL,0,1.77,-.01,o.cap,.145,.09,.15);b.box(0,1.735,.16,.2,.025,.14,0x181818)}
  b.box(-.045,1.655,.125,.025,.03,.02,0x16130f);b.box(.045,1.655,.125,.025,.03,.02,0x16130f);
  if(o.beard)b.geo(SPH,0,1.575,.03,o.beard,.105,.075,.115);if(o.glasses){for(const q of[-1,1])b.box(q*.05,1.64,.135,.075,.05,.02,0x15171a);b.box(0,1.66,.14,.04,.012,.02,0x15171a)}if(o.headset){b.geo(new T.TorusGeometry(.155,.02,6,16,PI),0,1.67,-.01,0x222428);for(const q of[-1,1])b.box(q*.15,1.6,-.03,.05,.1,.09,0xe23a5a)}
  if(o.tie)b.box(0,1.12,.14*w,.06,.32,.02,o.tie>1?0xe0b040:0xb3261b);
  b.geo(CYL,0,.88,0,o.p,.2*w,.14,.14*w);
  const a=new Batch();a.geo(CYL,0,-.14,0,o.s,.062*w,.3,.062*w);a.geo(CYL,0,-.4,0,o.glove?o.s:sk,.048,.26,.048);a.geo(SPH,0,-.56,0,o.glove?0xffffff:sk,.062,.07,.062);
  const l=new Batch();l.geo(CYL,0,-.21,0,o.p,.088*w,.44,.088*w);l.geo(CYL,0,-.6,0,o.p,.07,.4,.07);l.box(0,-.86,.05,.12,.09,.27,o.glove?0x2255bb:0x2a2522);
  const r=[b.build(),a.build(),l.build()];pg.set(o,r);return r}
function mkBody(look){const[b,a,l]=personGeo(look),g=new T.Group(),i=new T.Group(),m=x=>{const q=new T.Mesh(x,MAT.flat);q.castShadow=true;return q},o={g,i,b:m(b),aL:m(a),aR:m(a),lL:m(l),lR:m(l),ph:Math.random()*6};const w=look.big?1.25:1;
  o.aL.position.set(.29*w,1.38,0);o.aR.position.set(-.29*w,1.38,0);o.lL.position.set(.1*w,.86,0);o.lR.position.set(-.1*w,.86,0);i.add(o.b,o.aL,o.aR,o.lL,o.lR);g.add(i);scene.add(g);return o}
function pose(b,sp,dt,act=0,down=0){b.ph+=sp*dt*(sp>4?1.75:2.4);const k=min(1,sp/2)*(sp>4?.95:.55),s=sin(b.ph)*k;b.lL.rotation.x=s;b.lR.rotation.x=-s;b.aL.rotation.x=-s*.9;b.aR.rotation.x=act>0?-1.6*sin(min(1,act*3.4)*PI/2)-.2:s*.9;b.aL.rotation.z=.08;b.aR.rotation.z=-.08;b.i.position.y=abs(cos(b.ph))*k*.07+down*.16;b.i.rotation.x=lerp(sp>4?.13:0,-PI/2,down)}
function sitPose(b){b.lL.rotation.x=b.lR.rotation.x=-1.25;b.aL.rotation.x=b.aR.rotation.x=-1;b.i.rotation.x=.06;b.i.position.y=0}
const peds=[];
function mkPed(role,x,z,look){const o={role,x,z,h:0,b:mkBody(look),v:0,hp:role=='thug'?3:role=='cop'?4:1,st:'walk',t:0,down:0,vx:0,vz:0,y:0,sp:1.2+Math.random()*.7,cw:Math.random()<.5?1:-1,act:0};peds.push(o);return o}
function rmPed(p){scene.remove(p.b.g);const i=peds.indexOf(p);if(i>=0)peds.splice(i,1)}
const pedAt=p=>off(p.e,p.s,p.side*(p.e.hw+1.2+p.lat*1.9));
function placePed(p){p.lat=Math.random();for(let n=0;n<40&&NR.length;n++){const[e,s,d]=pick(NR);if(e.br||e.hw==5||d>120||d<38&&n<24&&started)continue;p.e=e;p.s=s;p.side=Math.random()<.5?1:-1;if(e===E[0]&&p.side>0&&Math.random()<.75)p.lat=1+Math.random()*13;const q=pedAt(p);p.x=q[0];p.z=q[1];p.st='walk';p.down=0;p.cr=0;return}}
const YELP=['아이고!','사람 살려!','뭐야 이 사람!','112 불러!','어머 어머!','아야야!'];
function knock(p,vx,vz,pw){p.st='down';p.t=2.6+Math.random();p.vx=vx;p.vz=vz;p.vy=min(5.5,pw*.42);p.tw=clamp(pw*.55,-9,9)*(Math.random()<.5?-1:1);p.tr=0;p.h=atan2(-vx,-vz);say3(p,pick(p.role=='thug'?['으악!','이 양반이!','산재 처리 되나요!']:p.role=='cop'?['지원 요청!','공무집행방해!']:YELP));if(near(p)<40)sfx.thud()}
function pedStep(p,dt){let tx=0,tz=0,sp=0;const px=P.x,pz=P.z,d=hypot(px-p.x,pz-p.z);
  if(p.st=='down'){p.t-=dt;p.x+=p.vx*dt;p.z+=p.vz*dt;{const g=p.y>.02?.15:3.4;p.vx*=exp(-g*dt);p.vz*=exp(-g*dt)}p.vy=(p.vy||0)-9.81*dt;p.y+=p.vy*dt;if(p.y<0){p.y=0;p.vy=p.vy<-2?-p.vy*.28:0;p.tw=(p.tw||0)*.4}p.tr=(p.tr||0)+(p.tw||0)*dt;push(p,.3,hgt(p.x,p.z)+.3);p.down=min(1,p.down+dt*5);if(p.t<=0){if(p.role=='thug'&&p.hp<=0){p.t=9;if(d>30)p.gone=true}else p.st=p.role=='walk'?'flee':'walk';p.t=7}}
  else{p.y=0;p.down=max(0,p.down-dt*2.4);
    if(p.role=='ally')[tx,tz,sp]=allyStep(p,dt,d);else if(p.role=='thug')[tx,tz,sp]=thugStep(p,dt,d);else if(p.role=='cop'){sp=6.1;tx=px-p.x;tz=pz-p.z;if(d<1.5)sp=0}
    else if(p.st=='flee'){p.t-=dt;sp=5;tx=p.x-px;tz=p.z-pz;if(p.t<=0){const r=nearRoad(p.x,p.z,e=>!e.br);p.e=r.e;p.s=r.s;p.side=r.r>=0?1:-1;p.lat=p.lat??Math.random();p.st='walk'}}
    else{if(!p.e){p.st='flee';p.t=0;return}const c=pedAt(p);tx=c[0]-p.x;tz=c[1]-p.z;sp=p.sp;if(p.cr){sp=1.9;if(p.cr==1){sp=0;p.h+=ang(p.fh-p.h)*min(1,dt*5);p.cw8=(p.cw8||0)+dt;const g=p.nd.g[p.e.i],k=phase()==(g?1:3)&&(g?9:20)-clockT%22>6;if(k){p.cr=2;p.side*=-1}else if(p.cw8>30){p.cr=0;p.cw8=0;p.s+=p.cw*4}}else if(hypot(tx,tz)<1.2){p.cr=0;p.cw8=0}}else if(hypot(tx,tz)<2.2){p.s+=p.cw*sp*1.3*dt;const E0=p.e,lo=p.s<E0.j0+3,hi=p.s>E0.L-E0.j1-3;if(lo||hi){const n=lo?E0.a:E0.b;p.s=lo?E0.j0+2.6:E0.L-E0.j1-2.6;p.cw=lo?1:-1;if(n.e.length>2&&!(p.lat>1)&&Math.random()<.6){p.nd=n;p.cr=1;const q=at(E0,p.s);p.fh=atan2(q.tz*p.side,-q.tx*p.side)}}}
      if(P.car&&abs(P.car.vf)>9&&d<11){p.st='flee';p.t=2.5;if(Math.random()<.3)say3(p,pick(['여기 인도예요!','미쳤나 봐!','조심해요!']))}}
    const l=hypot(tx,tz)||1;if(sp){p.h+=ang(atan2(tx,tz)-p.h)*min(1,dt*9);p.x+=tx/l*sp*dt;p.z+=tz/l*sp*dt}push(p,.3,hgt(p.x,p.z)+.3);
    if(p.role!='ally')for(const c of cars){const cx=c.x-p.x,cz=c.z-p.z;if(c.y>hgt(p.x,p.z)+2.5)continue;if(abs(cx)>c.s.L||abs(cz)>c.s.L)continue;for(const o of c.off){const dx=p.x-c.x-sin(c.h)*o,dz=p.z-c.z-cos(c.h)*o,q=hypot(dx,dz)||.01;if(q<c.r+.32){p.x+=dx/q*(c.r+.32-q);p.z+=dz/q*(c.r+.32-q);const v=(c.vx*dx+c.vz*dz)/q;if(v>4.5){knock(p,c.vx*.8+dx/q*2,c.vz*.8+dz/q*2,v);if(c===P.car){if(p.role=='thug')p.hp-=3;addHeat(p.role=='cop'?1:p.role=='thug'?0:.6)}}break}}}
  }
  p.x=clamp(p.x,-MX+9,MX-9);p.z=clamp(p.z,-MZ+9,MZ-9);p.act=max(0,p.act-dt);p.v=sp;
  const vis=!p.hide&&d<(touch?75:115);p.b.g.visible=vis;if(vis){p.b.g.position.set(p.x,p.y+foot(p.x,p.z),p.z);p.b.g.rotation.y=p.h;pose(p.b,sp,dt,p.act,p.down);if(p.st=='down'){const f=min(1,p.y*2+abs(p.tw||0)*.12),t=clockT*9;p.b.i.rotation.z=p.tr||0;p.b.aL.rotation.x=-1.2+sin(t)*f;p.b.aR.rotation.x=.6+cos(t*1.1)*f;p.b.lL.rotation.x=.35+sin(t*.9)*f*.7;p.b.lR.rotation.x=-.25+cos(t)*f*.7}else p.b.i.rotation.z=0}}

