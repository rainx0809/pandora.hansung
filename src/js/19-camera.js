/* ───────── 카메라 ───────── */
let fov0=62;function camera(dt){if(window.game.camFix)return window.game.camFix();if(!started){const t=clockT*.035;const[a,b]=LL(126.9935,37.5125);cam.position.set(a+sin(t)*90,78+sin(t*.7)*6,b);cam.lookAt(TWX+sin(t)*60,92,TWZ);sky.position.copy(cam.position);return}
  if(shotM)return shotCam();if(cinCam(dt))return;lookT+=dt;const c=P.car;if(c&&lookT>1){const b=c.vf<-2?c.h:c.h;cy+=ang(b-cy)*(1-exp(-(1.2+abs(c.vf)*(opt.easy?.17:.12))*dt));cp=lerp(cp,.24,1-exp(-1.5*dt))}
  const big1=c&&(BS[c.t]||c.rot),D1=c?(c.rot?17:big1?13:6.8+abs(c.vf)*.07):P.fly?6.5:4.4,Hh=P.fly?P.y+.35:c?(big1?3.2:1.5):1.62+P.y,sx=c?0:-.55*cos(cy),sz=c?0:.55*sin(cy);
  const tx=P.x+sx,tz=P.z+sz,ty=P.gy+Hh,cpv=cos(cp),dx=-sin(cy)*cpv,dy=sin(cp),dz=-cos(cy)*cpv;let d=SW.on?swCam(tx,ty,tz,dx,dy,dz,D1):D1;if(!SW.on)for(let s=.6;s<=D1;s+=.35)if(solid(tx+dx*s,tz+dz*s,ty+dy*s)){d=max(c?3.2:.7,s-.4);break}
  camD=d<camD?d:lerp(camD,d,1-exp(-4*dt));shake=max(0,shake-dt*2.2);const q=()=>(Math.random()-.5)*shake*.5;
  cam.position.set(tx+dx*camD+q(),max(hgt(tx+dx*camD,tz+dz*camD,ty)+.45,ty+dy*camD+q()),tz+dz*camD);{const t=tunTop(cam.position.x,cam.position.z,ty);if(t!==null)cam.position.y=min(cam.position.y,t)}if(indoor()&&!SW.on)cam.position.y=min(cam.position.y,P.gy+3.1);cam.lookAt(tx,ty+.15,tz);cam.fov=fov0=lerp(fov0,62+(c?min(16,abs(c.vf)*.42)+bstF*15:P.sp>5.5?6:0),1-exp(-4*dt));cam.updateProjectionMatrix();sky.position.copy(cam.position);camFx(dt)}

