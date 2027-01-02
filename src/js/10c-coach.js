/* ───────── 터미널에 세워 둔 고속버스 ─────────
   07-c-express.js의 COA.st. 멀리 있는 차는 모양만 겹쳐 그리고, 다가가면 똑같은 자리에 진짜 차로 바꿔 놓아 탈 수 있다. COA.ring: 구내를 도는 두 대 */
const COT={};
function coaT(t){if(!COT[t]){const c=mkCar(t,2280,-1725,0);c.g.updateMatrixWorld(true);const I=new T.Matrix4().copy(c.g.matrixWorld).invert(),r=o=>new T.Matrix4().multiplyMatrices(I,o.matrixWorld);COT[t]={b:r(c.body),s:c.steer&&r(c.steer),w:c.wh.map(w=>[r(w),[wheelOf(c,w,0),wheelOf(c,w,1)]])};rmCar(c)}return COT[t]}
const coM=new T.Matrix4(),coN=new T.Matrix4(),coQ=new T.Object3D();
function coaPut(){if(!COA.c||abs(cam.position.x-COA.c[0])>420||abs(cam.position.z-COA.c[1])>420)return;
 for(const k of[...COA.st,...COA.mv||[]]){if(k.c||k.off||!inEye(k.x,k.y+1.5,k.z,8,30))continue;const d=hypot(k.x-cam.position.x,k.z-cam.position.z),hi=d<LODD?1:0,R=coaT(k.t);coQ.position.set(k.x,k.y,k.z);coQ.rotation.y=k.h;coQ.updateMatrix();
  coM.multiplyMatrices(coQ.matrix,R.b);for(const p of carParts(k.t,k.col,hi)){if(p.s=='st')continue;put3(pool(p.g,CM_[p.m],24,!noSh(p.m)),coM,p.m=='paint'?colOf(k.col):null)}
  if(d<240)for(const[m,w]of R.w){coN.multiplyMatrices(coQ.matrix,m);for(const q of w[hi?0:1])put3(pool(q.g,CM_[q.m],180),coN)}}}
let coT=0;
function coaStep(dt){if(!COA.c)return;const D=hypot(P.x-COA.c[0],P.z-COA.c[1]);if(D>300||inR)return;
 if(!COA.mv){const c=new T.CatmullRomCurve3(COA.ring.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal');c.arcLengthDivisions=400;COA.cv=c;COA.L=c.getLength();COA.mv=[0,.5].map((u,i)=>({t:'xbus',s:u*COA.L,v:0,w:0,lp:0,y:COA.y,x:0,z:0,h:0,col:[0xe07a1f,0x2f6fb0][i]}))}
 for(const k of COA.mv){const at=s=>COA.cv.getPointAt(((s/COA.L)%1+1)%1),a=at(k.s-3.4),b=at(k.s+3.4);k.x=(a.x+b.x)/2;k.z=(a.z+b.z)/2;k.h=atan2(b.x-a.x,b.z-a.z);const S=sin(k.h),C=cos(k.h);
  // 앞에 사람이나 차가 있으면 선다. 한 바퀴마다 승차장 앞에서 잠깐 멈춘다
  let stop=k.w>0;if(k.w>0)k.w-=dt;const q=Math.floor((k.s-26)/COA.L);if(q>k.lp){k.lp=q;k.w=9;if(D<90)sfx.door()}for(const o of[P.car||P,...cars,...COA.mv])if(o!==k){const dx=o.x-k.x,dz=o.z-k.z,f=dx*S+dz*C,r=abs(dx*C-dz*S);if(f>3&&f<13&&r<2.4)stop=1}
  k.v=lerp(k.v,stop?0:5,1-exp(-dt*(stop?4:.8)));k.s+=k.v*dt;
  const o=P.car||P,rr=P.car?1.3:.45,dx=o.x-k.x,dz=o.z-k.z;if(abs(o.y-k.y)<3.5){const f=dx*S+dz*C,r=dx*C-dz*S;if(abs(f)<5.9+rr&&abs(r)<1.25+rr){const e=(1.25+rr-abs(r))*Math.sign(r||1);o.x+=C*e;o.z-=S*e;if(P.car)P.car.vx*=.6,P.car.vz*=.6}}}
 if((coT-=dt)>0)return;coT=.15;let made=0;for(const k of COA.st){const d=hypot(k.x-P.x,k.z-P.z);if(k.c){const c=k.c,gone=!cars.includes(c),mv=gone||c===P.car||hypot(c.x-k.x,c.z-k.z)>.6||c.hp<c.s.hp-1||c.da>.01;if(mv)k.off=1;if(gone||mv&&d>130){k.c=null;if(!gone&&c!==P.car&&!c.mine&&hypot(c.x-P.x,c.z-P.z)>130)rmCar(c)}else if(!mv&&d>34){rmCar(c);k.c=null}continue}
  if(k.off){if(d>150)k.off=0;continue}if(d<24&&!made&&!cars.some(c=>hypot(c.x-k.x,c.z-k.z)<5)){made=1;const c=mkCar(k.t,k.x,k.z,k.h,k.col);c.y=k.y;c.role='coach';k.c=c}}}
