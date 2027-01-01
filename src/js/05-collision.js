/* ───────── 충돌체 (회전 상자) ───────── */
const cells=new Map(),ck=(x,z)=>floor(x/24)+floor(z/24)*1000,NOC=[];
const cellAt=(x,z)=>cells.get(ck(x,z))||NOC;
let colUp=0; // 1이면 그 아래로는 지나다닐 수 있는 충돌체 (고가 난간, 가로등)
let noCol=0;function addCol(x,z,w,d,h=99){if(noCol)return;const X=XF||{x:0,y:0,z:0,s:0,c:1},K=X.k||1,o={x:X.x+x*X.c+z*X.s,z:X.z-x*X.s+z*X.c,a:w/2*K,b:d/2*K,s:X.s/K,c:X.c/K,t:X.y+h*K,lo:colUp?X.y-1.3:-1e9,nh:h==99},r=hypot(o.a,o.b)+4;const S=new Set();for(let i=floor((o.x-r)/24);i<=floor((o.x+r)/24);i++)for(let j=floor((o.z-r)/24);j<=floor((o.z+r)/24);j++)S.add(i+j*1000);for(const k of S){if(!cells.has(k))cells.set(k,[]);cells.get(k).push(o)}}
function push(o,r,y){let hit=null;for(const c of cellAt(o.x,o.z)){if(y>c.t||y<c.lo)continue;const dx=o.x-c.x,dz=o.z-c.z,u=dx*c.c-dz*c.s,v=dx*c.s+dz*c.c,nu=clamp(u,-c.a,c.a),nv=clamp(v,-c.b,c.b);let a=u-nu,b=v-nv,d=hypot(a,b);if(d>=r)continue;let k;if(d<1e-4){const p=c.a-abs(u),q=c.b-abs(v);if(p<q){a=Math.sign(u)||1;b=0;k=p+r}else{a=0;b=Math.sign(v)||1;k=q+r}}else{a/=d;b/=d;k=r-d}const nx=a*c.c+b*c.s,nz=-a*c.s+b*c.c;o.x+=nx*k;o.z+=nz*k;hit={x:nx,z:nz}}return hit}
function solid(x,z,y){for(const c of cellAt(x,z)){if(y>c.t||y<c.lo)continue;const dx=x-c.x,dz=z-c.z;if(abs(dx*c.c-dz*c.s)<c.a&&abs(dx*c.s+dz*c.c)<c.b)return true}return false}
function los(ax,az,bx,bz,ha,hb){const d=hypot(bx-ax,bz-az),n=Math.ceil(d/3),ya=(ha??hgt(ax,az))+1.7,yb=(hb??hgt(bx,bz))+1.7;for(let i=1;i<n;i++){const x=lerp(ax,bx,i/n),z=lerp(az,bz,i/n),y=lerp(ya,yb,i/n);if(solid(x,z,y)||hgt(x,z,y)>y)return false}return true}

