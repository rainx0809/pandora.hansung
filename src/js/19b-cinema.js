
/* ───────── 영화 연출 ─────────
   컷신 카메라와 배우 배치, 임무 시작과 끝 장면, 슬로 모션, 시네마 시점 */
let cine=null,slowT=0,slowK=1,slowV=1,slowCd=0,stg=null,cinV=null,roll=0,lastShot='';const introS=new Set(),H3=new T.Vector3();
const film=v=>document.body.classList.toggle('film',!!v);
const grade={k:0,sat:1,fd:10,df:0,key:null};       // 화면 색감: 강도, 채도, 초점 거리, 흐림, 얼굴 조명
// 순간을 늘린다 (d초 동안 k배속)
function slowmo(d,k,force){if(!opt.cin||!started||cutQ||!force&&slowCd>0)return;slowT=d;slowK=k;slowCd=d+5}
function tscale(dt){slowT-=dt;slowCd-=dt;slowV=lerp(slowV,slowT>0?slowK:1,1-exp(-(slowT>0?16:5)*dt));return dt*slowV}
// 시선이 얼마나 뚫려 있는지 (0~1). 벽, 차, 사람을 모두 본다
function sight(a,b,skip,people=true){const d=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=max(1,Math.ceil(d/.3));for(let i=1;i<=n;i++){const t=i/n,x=lerp(a[0],b[0],t),y=lerp(a[1],b[1],t),z=lerp(a[2],b[2],t);if(y<hgt(x,z)+.25||solid(x,z,y))return(i-1)/n;if(people&&d<30){for(const c of cars)if(c!==skip&&y<c.y+2&&abs(c.x-x)<6&&abs(c.z-z)<6)for(const o of c.off)if(hypot(c.x+sin(c.h)*o-x,c.z+cos(c.h)*o-z)<c.r+.25)return(i-1)/n;for(const p of peds)if(p!==skip&&!p.hide&&hypot(p.x-x,p.z-z)<.42&&hypot(p.x-a[0],p.z-a[2])>.6&&y<hgt(p.x,p.z)+1.95)return(i-1)/n}}return 1}
function camTo(p,l,fov=40,tilt=0){cam.position.set(p[0],max(p[1],hgt(p[0],p[2])+.3),p[2]);cam.lookAt(l[0],l[1],l[2]);if(tilt)cam.rotateZ(tilt);cam.fov=fov;cam.updateProjectionMatrix();sky.position.copy(cam.position);grade.fd=cam.position.distanceTo(H3.set(...l))}
// 화면이 멈춘 듯 보이지 않게, 연출 중에도 거리의 차와 사람은 움직인다
function ambient(dt){DT=dt;clockT+=dt;for(const c of cars)if(c.role=='traffic'&&c.ai){aiDrive(c,dt);carStep(c,dt);carDraw(c,dt)}for(const p of peds)if(p.role=='walk')pedStep(p,dt);particles(dt);rainStep(dt);fountain();life(dt)}
function drawFilm(dt){light();if(DTL)DTL.step();if(headL&&grade.key&&night>.1){const[x,y,z,a,b,c]=grade.key;headL.position.set(x,y,z);headL.target.position.set(a,b,c);headL.intensity=night*1.1}
  if((chT-=dt)<0){chT=.2;for(const c of chunks)c.g.visible=hypot(c.x-cam.position.x,c.z-cam.position.z)<(c.r||FAR+130)}syncInst();if(ac){engineSnd();music();score()}if(post&&postOn)post.draw(dt);else ren.render(scene,cam)}

/* 이어지는 장면들: shots = [{d:초, f:(진행 0~1, 초)=>…, in:시작할 때}] , live면 세상이 느리게 계속 움직인다 */
function play(shots,cb,o={}){cine={q:shots,i:-1,t:1e9,cb,live:o.live||0,card:o.card};film(1);$('skip').textContent=touch?'화면을 누르면 건너뜁니다':'Space 건너뛰기';$('skip').hidden=!!o.live;if(o.card)card(...o.card)}
function card(a,b,c){const e=$('card');e.hidden=true;[...e.children].forEach((n,i)=>n.textContent=[a,b,c][i]||'');void e.offsetWidth;e.hidden=false}
function skip(){const c=cine;if(!c)return;cine=null;film(cutQ);$('card').hidden=$('skip').hidden=true;$('fade').style.opacity=0;grade.df=0;grade.key=null;if(c.cb)c.cb();lookT=9}
function cineStep(dt){const c=cine;c.t+=dt;if(c.i<0||c.t>=c.q[c.i].d){c.i++;c.t=0;if(c.i>=c.q.length)return skip();if(c.q[c.i].in)c.q[c.i].in();chT=0}const s=c.q[c.i];if(c.live){sim(dt*c.live);rainStep(dt*c.live);ui(dt);if(cine!==c)return}else{ambient(dt);if(!P.car)pose(P.b,0,dt)}s.f(min(1,c.t/s.d),c.t);$('fade').style.opacity=clamp(max(s.fi?1-c.t/s.fi:0,s.fo?1-(s.d-c.t)/s.fo:0),0,1);drawFilm(dt)}
const eo=t=>1-(1-t)**2.2;
// 주인공 위의 하늘이 뚫린 방향을 찾는다
function openSky(r,h,l,w=0){let b=0,bv=-1;for(let i=0;i<20;i++){const a=P.h+PI+i*.314*(i%2?1:-1),v=min(...[-.5,0,.5].map(q=>sight([P.x,P.gy+l,P.z],[P.x+sin(a+q*w)*r,P.gy+h,P.z+cos(a+q*w)*r],null,false)));if(v>bv+.02){bv=v;b=a}if(v>=1)break}return[b,max(.25,bv)]}
function crane(r0,h0,r1,h1,d,o={}){let a,k;return{d,in(){[a,k]=openSky(max(r0,r1),max(h0,h1),2,o.spin??.25)},f(t){const e=eo(t),r=lerp(r0,r1,e)*k,h=lerp(h0,h1,e)*k,b=a+(o.spin??.25)*(t-.5);camTo([P.x+sin(b)*r,P.gy+2+h,P.z+cos(b)*r],[P.x,P.gy+1.4,P.z],lerp(o.f0??44,o.f1??36,e))},...o}}
// 임무를 여는 장면
function intro(m,k,cb){if(!opt.cin||introS.has(k))return cb();introS.add(k);const rn=nearRoad(P.x,P.z).e.nm||'한성시',hh=String(floor(tod)).padStart(2,'0'),mm2=String(floor(tod%1*6)*10).padStart(2,'0');boom();
  const Q=[];if(!k){const[a,b]=LL(126.9935,37.5125);Q.push({d:4.2,fi:1.6,f(t){camTo([a-70+t*60,34+t*10,b],[TWX+30,58,TWZ],38)},in(){card('한성시','비밀은 비를 타고','강도현, 배달 경력 3년. 남은 빚 2억 원')}})}
  Q.push(crane(62,54,20,10,3.4,{in2:1,fi:k?.7:0}));const c0=Q[Q.length-1],i0=c0.in;c0.in=()=>{i0();card(m.act,m.n,`${rn} · ${hh}:${mm2}`)};
  play(Q,cb)}
// 임무를 닫는 장면: 느려진 세상을 한 바퀴 돌며 마무리
function outro(){if(!opt.cin||P.down||P.fly||indoor())return;let a0;const c=P.car,R=c?c.rot?16:7.5:4.2;play([{d:2.7,in(){a0=(c?c.h:P.h)+.5;let b=-1;for(const q of[.5,-.5,1.3,-1.3,2.4,-2.4,PI]){const a=(c?c.h:P.h)+q,v=sight([P.x,P.gy+1.4,P.z],[P.x+sin(a)*R,P.gy+1.2,P.z+cos(a)*R],c);if(v>b+.05){b=v;a0=a}}},f(t){const a=a0+t*.35,l=[P.x,P.gy+(c?1:1.35),P.z];let p=[P.x+sin(a)*R,P.gy+(c?.9:1.1),P.z+cos(a)*R];const v=sight(l,p,c,false);if(v<1)p=p.map((q,i)=>lerp(l[i],q,max(.2,v-.1)));camTo(p,l,lerp(46,36,eo(t)),.03);grade.df=.6}}],null,{live:.3})}
// 결말
function finale(cb){if(!opt.cin)return cb();boom();play([crane(9,1.5,26,12,4,{f0:36,f1:44,spin:.6}),{...crane(30,26,90,92,4.5,{f0:44,f1:52,spin:.4}),fo:1.2}],()=>{$('fade').style.opacity=0;cb()})}

/* 컷신: 배우를 세우고, 대사마다 카메라를 바꾼다 */
const FAR_W=['뉴스 앵커','라디오','경찰 무전'];
const away=(w,t)=>FAR_W.includes(w)||/^\((전화|회상)/.test(t||'');
function stage(lines){const c=P.car,s=stg={a:new Map(),tmp:[],n:0,air:c&&c.y>hgt(c.x,c.z)+4,x:P.x,z:P.z,h:P.h,t:0};if(!opt.cin||s.air)return;
  const free=(x,z)=>!solid(x,z,hgt(x,z)+1)&&abs(hgt(x,z)-P.gy)<1.2&&!inRiver(x,z)&&!cars.some(k=>k.off.some(o=>hypot(k.x+sin(k.h)*o-x,k.z+cos(k.h)*o-z)<k.r+.5));
  if(guest)s.g=guest;if(c){let ok=0;for(const[d,l]of[[1.1,0],[-1.1,0],[1.6,.8],[-1.6,.8],[0,c.s.L/2+1.3],[0,-c.s.L/2-1.3]]){const x=c.x+cos(c.h)*(c.r+abs(d)*.8)*Math.sign(d)+sin(c.h)*l,z=c.z-sin(c.h)*(c.r+abs(d)*.8)*Math.sign(d)+cos(c.h)*l;if(free(x,z)){s.x=x;s.z=z;s.h=atan2(x-c.x,z-c.z);ok=1;break}}if(!ok){s.air=1;return}}
  const who=[...new Set(lines.filter(l=>l[0]!='강도현'&&!away(...l)&&CAST[l[0]]).map(l=>l[0]))];for(const p of crew)if(!who.includes(p.who))who.push(p.who);
  // 가장 트인 쪽을 보고 선다
  let bh=s.h,bs=-1;for(let i=0;i<16;i++){const h=s.h+i*.3927*(i%2?1:-1)*.5;let v=0;for(const r of[1.6,2.6,3.6,4.8])for(const q of[-.45,0,.45])if(free(s.x+sin(h+q)*r,s.z+cos(h+q)*r))v++;v-=i*.05;if(v>bs){bs=v;bh=h}}if(s.g)bh=atan2(s.g.x-s.x,s.g.z-s.z);s.h=bh;
  const me={x:s.x,z:s.z,h:bh,b:P.b,w:'강도현'};s.a.set('강도현',me);P.b.g.visible=true;
  who.forEach((w,i)=>{let p=s.g&&s.g.who==w?s.g:crew.find(p=>p.who==w);if(!p){p=mkPed('actor',s.x,s.z,CAST[w]);p.who=w;s.tmp.push(p)}const o=who.length==1?0:(i-(who.length-1)/2)*.95,r=p===s.g?clamp(hypot(p.x-s.x,p.z-s.z),1.35,1.9):1.75;p.hide=0;p.down=0;p.st='walk';p.x=s.x+sin(bh+o)*r;p.z=s.z+cos(bh+o)*r;push(p,.3,hgt(p.x,p.z)+.3);p.h=atan2(s.x-p.x,s.z-p.z);s.a.set(w,{p,b:p.b,w,get x(){return p.x},get z(){return p.z},get h(){return p.h},set h(v){p.h=v}})})}
const headOf=a=>[a.x,foot(a.x,a.z)+1.6,a.z];
function shot(w,t){const s=stg;if(!s||!opt.cin)return;s.n++;s.t=0;s.who=w;const S=away(w,t)?null:s.a.get(w),n=s.n;
  if(!S){const c=P.car;if(s.air&&c){const a=n*2.1;s.f=t=>{const b=a+t*.05;camTo([c.x+sin(b)*13,c.y+1+(n%3)*2,c.z+cos(b)*13],[c.x,c.y+1.5,c.z],44)};s.df=0;return}
    // 화면 밖 목소리: 도시 전경
    const L=[[TWX,46,TWZ,120,.4],[TWR[1],90,TWR[2],190,2.2],[SQX,14,SQZ,105,.2]][n%3],y0=hgt(L[0],L[2]);let a=L[4],av=-1;for(let i=0;i<24;i++){const b=L[4]+i*.262,p=[L[0]+sin(b)*L[3],y0+L[1]*.75,L[2]+cos(b)*L[3]],v=abs(p[0])>MX-10||abs(p[2])>MZ-10||solid(...[p[0],p[2],p[1]])?0:sight(p,[lerp(p[0],L[0],.7),lerp(p[1],y0+L[1],.7),lerp(p[2],L[2],.7)],null,false);if(v>av){av=v;a=b}if(v>=1)break}s.f=t=>{const b=a+t*.01;camTo([L[0]+sin(b)*L[3],hgt(L[0],L[2])+L[1]*.75,L[2]+cos(b)*L[3]],[L[0],hgt(L[0],L[2])+L[1],L[2]],42)};s.df=0;s.key=null;chT=0;if(w=='강도현'||s.a.size<2||FAR_W.includes(w))return;}
  const A=S||s.a.get('강도현');if(!A)return;const O=[...s.a.values()].filter(q=>q!==A),L=O.find(q=>q.w==s.prev)||O[0],hd=headOf(A),base=L?atan2(L.x-A.x,L.z-A.z):A.h;s.prev=w;if(S&&L)A.h=base;
  const at2=(p,a,r,y)=>[p.x+sin(a)*r,foot(p.x,p.z)+y,p.z+cos(a)*r],C=[];
  for(const q of n%2?[1,-1]:[-1,1]){const cl={k:'c',p:at2(A,base+q*.52,1.35,1.62),l:hd,f:34,z:-3},ov=L&&{k:'o',p:at2(L,base+q*.42,.95,1.72),l:hd,f:36,z:-2},lo={k:'l',p:at2(A,base+q*.75,2.3,.75),l:[hd[0],hd[1]-.12,hd[2]],f:38,z:-3},wd={k:'w',p:at2(A,base+q*1.25,L?4.6:4,1.9),l:L?[(A.x+L.x)/2,hd[1]-.35,(A.z+L.z)/2]:[hd[0],hd[1]-.35,hd[2]],f:42,z:-4};
    const o=n==1?[wd,lo,ov,cl]:[[cl,ov,lo,wd],[ov,cl,wd,lo],[lo,cl,ov,wd],[cl,wd,ov,lo]][n%4];o.forEach((c,i)=>c&&C.push([c,i+(c.k==lastShot?1.5:0)+(q==1?0:.3)]))}
  let best=null,bv=-1e9;for(const[c,i]of C){const v=sight(c.l,c.p,A.p),sc=(v>=1?6:v*3)-i;if(sc>bv){bv=sc;best=c;best.v=v}}lastShot=best.k;let p=best.p;if(best.v<1)p=p.map((q,i)=>lerp(best.l[i],q,max(.35,best.v-.08)));
  const l=best.l,d=[l[0]-p[0],l[1]-p[1],l[2]-p[2]];s.f=t=>{const e=min(1,t/9),h=sin(t*.9)*.004,g=cos(t*.7)*.005;camTo([p[0]+d[0]*e*.1+h,p[1]+d[1]*e*.1+g,p[2]+d[2]*e*.1],l,best.f+best.z*e)};s.df=best.k=='w'?.35:1;const kx=base+(best.k=='w'?.6:-.7);s.key=[A.x+sin(kx)*3.4,hd[1]+1.5,A.z+cos(kx)*3.4,hd[0],hd[1]-.2,hd[2]]}
function cutFrame(dt){const s=stg;if(s&&opt.cin&&!s.air)for(const p of peds)if(p.role=='walk')p.hide=hypot(p.x-s.x,p.z-s.z)<6.5;ambient(dt);if(!opt.cin||!s||!s.f){camera(dt);drawFilm(dt);return}s.t+=dt;const tx=$('cuttx').textContent;for(const a of s.a.values()){const b=a.b;a.dh=a.dh==null?a.h:a.dh+ang(a.h-a.dh)*min(1,dt*7);b.g.visible=true;b.g.position.set(a.x,foot(a.x,a.z),a.z);b.g.rotation.set(0,a.dh,0);pose(b,0,dt);gesture(a,a.w==s.who&&s.t<1.2+tx.length*.09,tx,dt)}
  s.f(s.t);grade.df=s.df||0;grade.key=s.key;drawFilm(dt)}
function unstage(){const s=stg;stg=null;grade.df=0;grade.key=null;if(!s)return;for(const a of s.a.values())a.b.i.rotation.z=0;for(const p of peds)if(p.role=='walk')p.hide=0;for(const p of s.tmp)rmPed(p);P.b.g.visible=!P.car||!!P.car.bike||!!P.car.dr;lookT=9;chT=0;if(!P.car){P.b.g.position.set(P.x,P.gy+P.y,P.z);if(s.a.size>1)P.h=s.h}}
// 대사에 맞춘 몸짓: 묻기, 외치기, 망설이기, 설명하기. 듣는 사람은 고개를 끄덕이고 자세를 바꾼다
//  값: [오른팔, 오른팔꿈치, 오른팔 벌림, 왼팔, 왼팔꿈치, 왼팔 벌림, 숙임, 좌우 기울임, 몸통 비틀기]
function gesture(a,talk,t,dt){const b=a.b,n=a.w.length,q=clockT*3+n*1.7,s=sin(q),r=sin(q*.37+n);let g;
  if(!talk)g=[-.06+r*.04,-.24,-.09,-.05-r*.04,-.24,.09,.03+max(0,sin(q*.62))*.07,r*.022,r*.05];
  else if(/[?？]\)?$/.test(t))g=[-.5-.08*s,-1.25-.12*s,-.42,-.5+.08*s,-1.25+.12*s,.42,.07,.05+.02*s,r*.08];
  else if(/!\)?$/.test(t))g=[-1.02-.34*sin(q*1.7),-1.05-.4*sin(q*1.7+.6),-.16,-.3-.12*s,-.8,.2,.1+.04*sin(q*1.7),.02*s,-.16+.1*s];
  else if(/…/.test(t))g=[-.34,-1.5,.12,-.3,-1.45,-.12,.15+.02*s,.04*r,.06*r];
  else g=[-.55-.24*s,-1.05-.32*sin(q*1.3),-.14,-.16-.12*sin(q*.7),-.6-.2*sin(q*.7),.12,.04+.02*s,.015*r,.1*sin(q*.5)];
  const v=a.gv=a.gv||g.map((x,i)=>i<6?0:x),k=1-exp(-6*dt);for(let i=0;i<9;i++)v[i]=lerp(v[i],g[i],k);b.aR.rotation.x=v[0];b.eR.rotation.x=v[1];b.aR.rotation.z=v[2];b.aL.rotation.x=v[3];b.eL.rotation.x=v[4];b.aL.rotation.z=v[5];b.i.rotation.x=v[6];b.i.rotation.z=v[7];b.b.rotation.y=v[8]}

/* 달리는 차를 길가와 바퀴 옆에서 찍는 시네마 시점 (C) */
function cinCam(dt){const c=P.car;if(!cinV)return false;if(!c){cinV=null;film(0);return false}cinV.t-=dt;const v=cinV,l=[c.x,c.y+.9,c.z],bad=()=>{if(v.k)return false;if(!v.p)return true;const p=v.p;return hypot(p[0]-c.x,p[2]-c.z)>75||sight(l,p,c,false)<1};v.b=bad()?(v.b||0)+dt:0;
  if(v.t<=0||v.b>.35){v.n=(v.n||0)+1;v.b=0;v.k=v.n%3==0?1+(v.n/3|0)%2:0;v.t=v.k?4.5:7;if(!v.k){let ok=0;for(let i=0;i<14&&!ok;i++){const u=max(8,abs(c.vf)*1.7+rr2(4,10)),sd=(i%2?1:-1)*rr2(4,9),x=c.x+sin(c.h)*u+cos(c.h)*sd,z=c.z+cos(c.h)*u-sin(c.h)*sd,p=[x,max(hgt(x,z),c.y-1)+(i%3?rr2(.6,1.6):rr2(4,7)),z];if(sight(l,p,c,false)>=1){v.p=p;ok=1}}if(!ok){v.k=1;v.t=3}}}
  if(v.k){const S=sin(c.h),Q=cos(c.h),sd=v.n%2?1:-1,f=v.k==1?-c.s.L*.25:c.s.L/2+3.2,w=v.k==1?c.s.w/2+1.1:1.2,b=v.k==1?c.s.L*2:0;let p=[c.x+S*f+Q*w*sd,c.y+(v.k==1?.65:.75),c.z+Q*f-S*w*sd];const g=sight(l,p,c,false);if(g<1)p=p.map((q,i)=>lerp(l[i],q,g*.9));camTo(p,[c.x+S*b,c.y+.7,c.z+Q*b],v.k==1?66:52,.02*sd)}
  else{const d=hypot(v.p[0]-c.x,v.p[1]-c.y,v.p[2]-c.z);camTo(v.p,l,clamp(2*Math.atan(3.6/max(d,1))*57.3,14,62),.015)}grade.df=.4;cy=c.h;return true}
function cinToggle(){if(!P.car)return;cinV=cinV?null:{t:0,n:0};film(cinV);if(!cinV)grade.df=0}
// 주행 카메라에 얹는 손맛: 추격 중 흔들림, 코너에서 기울기, 슬로 모션 때 조이기
function camFx(dt){grade.sat=lerp(grade.sat,P.down>0&&P.hp<=0?.12:1,1-exp(-4*dt));const c=P.car;if(!opt.cin){roll=0;return}const ch=c&&(wanted||mis&&mis.hunt),a=c?min(1,abs(c.vf)/30)*(ch?1:.35):0,t=clockT;roll=lerp(roll,c&&!c.rot?clamp((c.w||0)*c.vf*.0022,-.05,.05):0,1-exp(-4*dt));cam.rotateZ(roll+sin(t*2.3)*.0035*a);cam.rotateX((sin(t*3.1)+sin(t*7.3)*.5)*.0024*a);cam.rotateY((cos(t*2.7)+sin(t*6.1)*.5)*.0024*a);
  if(c&&!c.rot&&c.y>hgt(c.x,c.z)+1.5&&abs(c.vf)>13)slowmo(.8,.45);if(slowV<.95){cam.fov-=14*(1-slowV);cam.updateProjectionMatrix()}}
