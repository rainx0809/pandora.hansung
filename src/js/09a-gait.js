/* ───────── 걸음 ─────────
   발은 땅에 닿은 순간의 자리에 박혀 있고 몸이 그 위를 지나간다. 다리는 발 자리에 맞춰 굽히고(ik), 발목이 발바닥을 땅에 붙인다.
   한 걸음: 디딤(발 고정, 끝에는 앞꿈치만 남기고 뒤꿈치를 든다) → 내딛기(들어서 다음 자리로) */
const fr1=x=>x-floor(x);
function gait(b,sp,dt){const g=b.g.position,h=b.g.rotation.y,S=sin(h),C=cos(h),G=b.gt||(b.gt={x:g.x,z:g.z,v:0,ux:0,uz:1,p:b.ph/6.2832,f:[{},{}]}),mx=g.x-G.x,mz=g.z-G.z,mv=hypot(mx,mz),real=dt>0?mv/dt:0;G.x=g.x;G.z=g.z;
  const wl=mv<.8&&sp>.05&&real>sp*.3&&real<sp*1.6+.4;G.v=lerp(G.v,wl?real:sp,1-exp(-18*dt));const v=G.v;
  {const k=1-exp(-9*dt);let x=0,z=1;if(wl){x=(mx*C-mz*S)/mv;z=(mx*S+mz*C)/mv}G.ux=lerp(G.ux,x,k);G.uz=lerp(G.uz,z,k)}
  const r=clamp((v-2)/3.2,0,1),w=ss(.1,.9,v),SL=min(.9,.27+.22*v),af=lerp(.45,.33,r),du=lerp(.63,.3,clamp((v-1.5)/5.5,0,1)),tilt=lerp(.02,.17,r),A=.86*sin(tilt),L1=b.fL?.3834:.41,L2=b.fL?.392:.355,nr=hypot(g.x-cam.position.x,g.z-cam.position.z)<(touch?10:22),lift=lerp(.07,.26,r)*w;
  if(v>.03)G.p=fr1(G.p+du*v/SL*dt);const gy=(x,z)=>nr?clamp(foot(g.x+x*C+z*S,g.z-x*S+z*C,g.y+.3)-g.y,-.32,.32):0,q=[];let lim=9;
  for(let i=0;i<2;i++){const F=G.f[i],sd=i?-1:1,ph=fr1(G.p+i*.5),ox=sd*lerp(.085,.05,r),cz=A*w+.12,tx=ox+G.ux*SL*af,tz=cz+G.uz*SL*af;let x,z,y,p;
    if(ph<du){const u=ph/du,ex=tx-G.ux*SL*u,ez=tz-G.uz*SL*u;if(!F.on){F.on=1;if(b===P.b&&v>.7&&started)stepS(v);F.wx=g.x+ex*C+ez*S;F.wz=g.z-ex*S+ez*C;F.y=gy(ex,ez)+g.y}
      if(wl){const a=F.wx-g.x,c=F.wz-g.z;x=a*C-c*S;z=a*S+c*C;if(hypot(x-ex,z-ez)>.42){x=ex;z=ez;F.on=0}}else{x=ex;z=ez;F.wx=g.x+x*C+z*S;F.wz=g.z-x*S+z*C}
      y=clamp(F.y-g.y,-.34,.34);p=ss(.55,1,u)*lerp(.6,1.12,r)*w-(1-ss(0,.14,u))*.16*(1-r)*w;F.x=x;F.z=z;F.l=y;F.p=p}
    else{F.on=0;const u=(ph-du)/(1-du),e=u*u*(3-2*u);if(F.x===undefined){F.x=ox;F.z=.12;F.l=0;F.p=0}x=lerp(F.x,tx,e);z=lerp(F.z,tz,e);y=lerp(F.l,gy(tx,tz),e)+lift*sin(PI*u**.75);p=F.p*(1-ss(0,.55,u))+lerp(0,.5,r)*w*sin(PI*min(1,u*1.5))-.16*(1-r)*w*ss(.6,1,u)}
    if(w<1){x=lerp(sd*.085,x,w);z=lerp(.12,z,w);y=lerp(gy(sd*.085,.1),y,w)}
    const a=max(0,p),ay=y+.085*cos(p)+.12*sin(a),az=z+.085*sin(p)-.12*cos(p);q.push([x,ay,az,p]);const dx=x-sd*.085,dz=az-A,D=(L1+L2)*.997;if(ph<du||ph>1-(1-du)*.12||w<1)lim=min(lim,ay+sqrt(max(.04,D*D-dx*dx-dz*dz))-.86*cos(tilt))}
  const cs=cos(4*PI*(G.p-du/2)),py=min(lim,lerp(-.012+.012*cs,-.022-.034*cs,r)*w),ct=cos(tilt),st=sin(tilt);b.i.position.y=py;b.i.rotation.x=tilt;
  for(let i=0;i<2;i++){const[x,ay,az,p]=q[i],sd=i?-1:1,U=i?b.lR:b.lL,N=i?b.kR:b.kL,F=i?b.fR:b.fL,y=ay-py-.86*ct,z=az-.86*st;ik(U,N,x-sd*.085,y*ct+z*st,-y*st+z*ct,L1,L2,1);if(F)F.rotation.x=p-tilt-U.rotation.x-N.rotation.x}
  b.ph=G.p*6.2832;return[cos(b.ph-.35),min(1,v/2)*lerp(.48,.85,r),r]}
