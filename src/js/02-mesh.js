/* ───────── 메시 묶음 ───────── */
const SPH=new T.SphereGeometry(1,10,8),CYL=new T.CylinderGeometry(1,1,1,9);
const FACE=[];let shopN=0; // 벽면 목록: 가까운 건물에 창틀 같은 부품을 붙일 때 쓴다
let XF=null,XK=1; // 건물 배치용 지역 좌표. XK: 명소를 통째로 키우는 배율 (s, c에는 이미 곱해져 있다)
const fract2=v=>v-floor(v);
class Batch{
  constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[];this.kd=0;this.k=[]} // kd: 면의 종류. 0 그냥, 1 벽, 3 창 (03b-facade.js의 wallPatch)
  poly(v,n,k,uv){ // 볼록 다각형, 방향 자동 보정
    const a=v[0],b=v[1],c=v[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2];
    const d=(uy*wz-uz*wy)*n[0]+(uz*wx-ux*wz)*n[1]+(ux*wy-uy*wx)*n[2],s=this.p.length/3;
    v.forEach((q,j)=>{if(XF){const X=XF;this.p.push(X.x+q[0]*X.c+q[2]*X.s,X.y+q[1]*(X.k||1),X.z-q[0]*X.s+q[2]*X.c);const e=1/(X.k||1);this.n.push((n[0]*X.c+n[2]*X.s)*e,n[1],(-n[0]*X.s+n[2]*X.c)*e)}else{this.p.push(q[0],q[1],q[2]);this.n.push(n[0],n[1],n[2])}if(k.r===undefined)this.c.push(...k[j]);else this.c.push(k.r,k.g,k.b);this.u.push(...(uv?uv[j]:[0,0]));this.k.push(this.kd)});
    for(let j=1;j<v.length-1;j++)d<0?this.i.push(s,s+j+1,s+j):this.i.push(s,s+j,s+j+1);
  }
  box(x,y,z,w,h,d,hex,ry=0,us=0){
    const k=col(hex),a=w/2,b=d/2,S=sin(ry),Q=cos(ry),P=(px,py,pz)=>[x+px*Q+pz*S,y+py,z-px*S+pz*Q],M=(nx,ny,nz)=>[nx*Q+nz*S,ny,-nx*S+nz*Q];
    if(us&&!touch&&this.fk&&XF&&h>2.9&&!this.noF){const X=XF,K=X.k||1,o=ry+atan2(X.s,X.c);for(let i=0;i<4;i++){const an=o+[0,PI,PI/2,-PI/2][i],nx=sin(an),nz=cos(an),tx=nz,tz=-nx,W=(i<2?w:d)*K,D=(i<2?d:w)/2*K,cx=X.x+x*X.c+z*X.s,cz=X.z-x*X.s+z*X.c;if(W<2.5)continue;FACE.push({k:this.fk,x:cx+nx*D-tx*W/2,z:cz+nz*D-tz*W/2,tx,tz,nx,nz,a:an,y:X.y+y*K,w:W,h:h*K,low:y<1,shop:i==0&&shopN&&y<1?shopN:0,c:k})}}
    if(this.wl&&h>2.3&&(w>2.6||d>2.6)&&w>.5&&d>.5)this.kd=1;
    const U=q=>us?[[0,0],[Math.round(q/us)||1,0],[Math.round(q/us)||1,h/us],[0,h/us]]:null;
    this.poly([P(-a,0,b),P(a,0,b),P(a,h,b),P(-a,h,b)],M(0,0,1),k,U(w));
    this.poly([P(a,0,-b),P(-a,0,-b),P(-a,h,-b),P(a,h,-b)],M(0,0,-1),k,U(w));
    this.poly([P(a,0,b),P(a,0,-b),P(a,h,-b),P(a,h,b)],M(1,0,0),k,U(d));
    this.poly([P(-a,0,-b),P(-a,0,b),P(-a,h,b),P(-a,h,-b)],M(-1,0,0),k,U(d));
    this.kd=0;this.poly([P(-a,h,b),P(a,h,b),P(a,h,-b),P(-a,h,-b)],[0,1,0],k);
  }
  // 방 안이 들여다보이는 창. 꼭짓점 색에 창 안 좌표(가로 48m, 세로 48m까지)와 방 번호를 담는다
  win(x,y,z,w,h,ry){const S=sin(ry),Q=cos(ry),a=w/2,o=h<2?.75:.12,r=fract2(x*.37+y*.71+z*.13+(XF?XF.x*.17+XF.z*.29:0)),c=(u,v)=>[u/48,(v+o)/48,r];this.kd=3;this.poly([[x-a*Q,y,z+a*S],[x+a*Q,y,z-a*S],[x+a*Q,y+h,z-a*S],[x-a*Q,y+h,z+a*S]],[S,0,Q],[c(0,0),c(w,0),c(w,h),c(0,h)]);this.kd=0}
  flat(x,y,z,w,d,hex,uv){const a=w/2,b=d/2;this.poly([[x-a,y,z+b],[x+a,y,z+b],[x+a,y,z-b],[x-a,y,z-b]],[0,1,0],col(hex),uv||[[0,0],[1,0],[1,1],[0,1]])}
  wall(x,y,z,w,h,ry,hex,uv){const S=sin(ry),Q=cos(ry),a=w/2;this.poly([[x-a*Q,y,z+a*S],[x+a*Q,y,z-a*S],[x+a*Q,y+h,z-a*S],[x-a*Q,y+h,z+a*S]],[S,0,Q],col(hex),uv||[[0,0],[1,0],[1,1],[0,1]])}
  // [z,y] 단면을 x 방향으로 밀어낸 도형
  prism(pts,w,hex,inset=0,ox=0,oy=0,oz=0,ry=0){
    const k=col(hex),ys=pts.map(p=>p[1]),y0=min(...ys),y1=max(...ys),H=y=>w/2-inset*(y-y0)/(y1-y0||1),S=sin(ry),Q=cos(ry);
    const P=(x,y,z)=>[ox+x*Q+z*S,oy+y,oz-x*S+z*Q],M=(x,y,z)=>[x*Q+z*S,y,-x*S+z*Q];
    let cz=0,cy=0;pts.forEach(p=>{cz+=p[0]/pts.length;cy+=p[1]/pts.length});
    for(const s of[-1,1]){const tri=T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[]);for(const t of tri)this.poly(t.map(i=>P(s*H(pts[i][1]),pts[i][1],pts[i][0])),M(s,0,0),k)}
    pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];let nz=q[1]-p[1],ny=p[0]-q[0];const l=hypot(nz,ny)||1;nz/=l;ny/=l;
      if(nz*((p[0]+q[0])/2-cz)+ny*((p[1]+q[1])/2-cy)<0){nz=-nz;ny=-ny}
      this.poly([P(-H(p[1]),p[1],p[0]),P(H(p[1]),p[1],p[0]),P(H(q[1]),q[1],q[0]),P(-H(q[1]),q[1],q[0])],M(0,ny,nz),k)});
  }
  geo(g,x,y,z,hex,sx=1,sy=1,sz=1){const k=col(hex),s=this.p.length/3,p=g.attributes.position,n=g.attributes.normal;
    const X=XF||{x:0,y:0,z:0,s:0,c:1},K=X.k||1;for(let i=0;i<p.count;i++){const a=x+p.getX(i)*sx,b=z+p.getZ(i)*sz,na=n.getX(i),nb=n.getZ(i);this.p.push(X.x+a*X.c+b*X.s,X.y+(y+p.getY(i)*sy)*K,X.z-a*X.s+b*X.c);this.n.push((na*X.c+nb*X.s)/K,n.getY(i),(-na*X.s+nb*X.c)/K);this.c.push(k.r,k.g,k.b);this.u.push(0,0);this.k.push(0)}
    for(const i of g.index.array)this.i.push(s+i)}
  // 큰 도시 묶음용: 자료를 절반 크기로 줄이고, 그래픽카드로 보낸 뒤에는 비운다
  pack(noUV){const g=new T.BufferGeometry(),n=this.p.length/3,free=function(){this.array=new this.array.constructor(0)},il=(A,src,k,w)=>{const a=new A(n*4);if(w)for(let i=0;i<n;i++)a[i*4+3]=w[i];for(let i=0;i<n;i++)for(let j=0;j<3;j++)a[i*4+j]=clamp(src[i*3+j],-1,1)*k;const b=new T.InterleavedBuffer(a,4);b.onUpload(free);if(w)g.setAttribute('aK',new T.InterleavedBufferAttribute(b,1,3,true));return new T.InterleavedBufferAttribute(b,3,0,true)},P=new T.Float32BufferAttribute(this.p,3),I=new T.BufferAttribute(n>65535?new Uint32Array(this.i):new Uint16Array(this.i),1);g.setAttribute('position',P);g.setAttribute('normal',il(Int8Array,this.n,127,this.wl&&this.k));g.setAttribute('color',il(Uint16Array,this.c,65535));if(!noUV){const U=new T.Float32BufferAttribute(this.u,2);U.onUpload(free);g.setAttribute('uv',U)}g.setIndex(I);g.computeBoundingSphere();P.onUpload(free);I.onUpload(free);this.p=this.n=this.u=this.c=this.i=this.k=null;return g}
  build(){const g=new T.BufferGeometry(),f=(n,a,s)=>g.setAttribute(n,new T.Float32BufferAttribute(a,s));f('position',this.p,3);f('normal',this.n,3);f('uv',this.u,2);f('color',this.c,3);g.setIndex(this.i);return g}
}

