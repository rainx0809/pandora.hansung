/* 길가 버스 정류장 세우기 (그림과 쉼터는 05e-busstop.js). 지하철 입구를 피하고 앞을 가리는 가로수는 뽑는다 */
{let k=0;for(let i=CUR.length;i--;){const z=CUR[i],e=z.e,pos=(s,o)=>off(e,z.s+z.d*s,z.d*(e.hw+o)),[x,y,p]=pos(-2.2,3.2);
  const bad=abs(x)>MX-60||abs(y)>MZ-60||inAs(x,y,e,1)||Object.values(ENT).some(q=>hypot(q.x-x,q.z-y)<15)||LMK.some(l=>hypot(l[1]-x,l[2]-y)<7);
  if(bad){CUR.splice(i,1);e.cz=e.cz.filter(q=>q!==z);continue}
  for(const D of TR)for(let j=D.length;j--;){const t=D[j],u=t[0]-x,v=t[1]-y,a=abs(u*p.tx+v*p.tz),b=abs(-u*p.tz+v*p.tx);if(a<8.5&&b<4){D.splice(j,1);const q=cells.get(floor(t[0]/24)+floor(t[1]/24)*1000);if(q)for(let m=q.length;m--;)if(abs(q[m].x-t[0])<.05&&abs(q[m].z-t[1])<.05&&q[m].a<.4)q.splice(m,1)}}
  const h=atan2(p.tz*z.d,-p.tx*z.d),Y=roadY(e,z.s-z.d*2.2)+.18,w=pos(0,1.4);STP.push({n:z.n,x:w[0],z:w[1]});const K=k++;
  later(x,y,h,Y,()=>{busShelter(5.4,-.75,1.9,z.n,K%5);const[a,b]=pos(5.6,1.1),X=XF,u=a-X.x,v=b-X.z;busPole(u*X.c-v*X.s,u*X.s+v*X.c,z.n);// 휴지통
   B.flat.box(-3.6,0,-.2,.5,.95,.5,0x3f464c);B.flat.box(-3.6,.95,-.2,.56,.06,.56,0x8f979c)})}}
