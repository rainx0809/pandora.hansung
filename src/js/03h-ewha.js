/* ───────── 이화여대 땅 모양 ─────────
   정문에서 본관 쪽으로 올라가는 언덕과, 그 한가운데를 가른 ECC 골짜기. 자리와 방향은 OpenStreetMap의 윤곽, 높이는 어림이다
   EWV: 골짜기 좌표. t는 정문 쪽 끝에서 본관 쪽으로, v + 가 동쪽 */
const EWV=window.EWVG=(()=>{const D=UNID.ewha,S=D.s,C=D.c[0],W=(a,b)=>[D.X+a*S,D.Z+b*S],A=W(-107,169),B=W(25,-16),L=hypot(B[0]-A[0],B[1]-A[1]),tx=(B[0]-A[0])/L,tz=(B[1]-A[1])/L,HW=4.7,ST=21,
 bx=[D.X-380*S,D.X+280*S,D.Z-410*S,D.Z+250*S],
 d=(a,b)=>{let m=1e9,c=-1;for(let i=0,j=C.length-1;i<C.length;j=i++){const[x,y]=C[j],u=C[i][0]-x,v=C[i][1]-y,t=max(0,min(1,((a-x)*u+(b-y)*v)/(u*u+v*v||1)));m=min(m,hypot(a-x-u*t,b-y-v*t));if(C[i][1]>b!=y>b&&a<u*(b-y)/v+x)c=-c}return m*c*S},
 s=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)},
 at=(x,z)=>{const u=x-A[0],v=z-A[1];return[u*tx+v*tz,-u*tz+v*tx]},pt=(t,v)=>[A[0]+tx*t-tz*v,A[1]+tz*t+tx*v],
 hill=b=>4.5+7.6*(1-s(-25,172,b))+1.6*(1-s(-330,-110,b)),
 Y0=4.5,YT=hill(-16),fl=t=>t<L-ST?Y0-1.7*s(0,L-ST-8,t):Y0-1.7+(YT-Y0+1.7)*min(1,(t-L+ST)/ST);
 return{D,W,L,HW,ST,tx,tz,Y0,YT,fl,at,pt,A,d,hill,bx,in:(x,z,m=0)=>{const[t,v]=at(x,z);return t>-1&&t<L+1&&abs(v)<HW+m}}})(),
 ewY=(x,z,h)=>{const q=EWV.bx;if(x<q[0]||x>q[1]||z<q[2]||z>q[3])return h;const D=UNID.ewha,a=(x-D.X)/D.s,b=(z-D.Z)/D.s,d=EWV.d(a,b);if(d<=0)return h;const t=min(1,d/27);return h+(EWV.hill(b)-h)*t*t*(3-2*t)};
