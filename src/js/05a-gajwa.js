/* ───────── 가좌역 철길의 자리 ───────── (모양은 07-c-i-gajwa.js)
   수색로 바로 남쪽을 나란히 달리다가 홍제천을 건너 성산로 고가 밑으로 들어간다. 고가 교각(05b-bridge.js)이 철길을 피하도록 먼저 정한다.
   로컬 좌표: s 동쪽으로, x 수색로 쪽 + */
const GJ=(()=>{const p=ND.q0d,tx=.845,tz=.535,V=41,X0=p.x+.0-tx*159.5-tz*V,Z0=p.z-tz*159.5+tx*V,L=276,ds=1.5,n=L/ds;
 return{L,Y:5,hn:9.6,hs:18,e:{q:Array.from({length:n+1},(_,i)=>[X0+tx*i*ds,Z0+tz*i*ds]),ds,L,yp:Array(n+1).fill(5),hw:0,nm:'경의중앙선',j0:0,j1:0,a:{y:5},b:{y:5}},P:(s,x,y)=>[X0+tx*s+tz*x,y,Z0+tz*s-tx*x],loc:(x,z)=>[(x-X0)*tx+(z-Z0)*tz,(x-X0)*tz-(z-Z0)*tx],ry:atan2(tx,tz)}})();
const gjIn=(x,z,m=0)=>{const[s,a]=GJ.loc(x,z);return s>-m&&s<GJ.L+m&&a>-GJ.hs-m&&a<GJ.hn+m};
