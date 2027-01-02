// ───────── 남산서울타워 전망층 오르내리기 ─────────
// 입구는 타워 앞(+z), 승강기는 가운데 기둥의 네 면. 전망층 자리 NTW {x,z,s,c,y}
function ntUse(){if(!NTW)return null;const a=P.x-NTW.x,b=P.z-NTW.z,d=hypot(a,b);if(d>40)return null;const u=a*NTW.c-b*NTW.s,v=a*NTW.s+b*NTW.c,go=(V2,y,t,h)=>()=>{sfx.door();P.x=NTW.x+V2*NTW.s;P.z=NTW.z+V2*NTW.c;P.gy=y??hgt(P.x,P.z);P.y=0;P.vy=0;P.h=cy=atan2(NTW.s,NTW.c);cp=.1;lookT=-3;chT=0;if(t)news(t);sfx.bell&&sfx.bell()};
 if(P.gy>NTW.y-3)return d<6.8&&min(abs(u),abs(v))<1.7?{txt:'승강기로 내려가기',fn:go(25.5)}:null;return abs(u)<7&&v>15&&v<28?{txt:'남산서울타워 전망대 올라가기',fn:go(7.2,NTW.y,'남산서울타워 전망대')}:null}
// 전망층에서 창밖을 보는 사람들
function ntStep(dt){if(!NTW)return;const on=hypot(P.x-NTW.x,P.z-NTW.z)<30&&P.gy>NTW.y-3&&!inR;if(on&&!NTW.p){NTW.p=[];for(const[i,[a,r,h]]of[[.5,11.1,0],[.56,11.1,.3],[2.4,11,0],[3.7,11.1,-.2],[4.6,8,2.2],[5.5,11,0],[1.5,8.4,PI]].slice(0,touch?4:7).entries()){const b=mkBody(LOOKS[(i*7+4)%LOOKS.length]);b.g.position.set(NTW.x+sin(a)*r,NTW.y,NTW.z+cos(a)*r);b.g.rotation.y=a+h;b.q=i;XB.push(b);NTW.p.push(b)}}if(NTW.p)for(const b of NTW.p){b.g.visible=on;if(on){pose(b,0,dt);b.b.rotation.y=sin(clockT*.5+b.q*2)*.4}}}
