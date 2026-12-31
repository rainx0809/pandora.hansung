/* ───────── 고해상도 모형과 인스턴싱 ───────── */
// 같은 모형은 한 번의 그리기 호출로 묶어 그린다 (GPU instancing)
const POOL=new Map(),POOLS=[];
function pool(geo,mat,cap=48,shadow=true){let q=POOL.get(geo);if(!q){q=new Map();POOL.set(geo,q)}let p=q.get(mat);if(!p){p={geo,mat,cap,n:0,shadow};mkPool(p);q.set(mat,p);POOLS.push(p)}return p}
function mkPool(p){const o=p.mesh,m=new T.InstancedMesh(p.geo,p.mat,p.cap);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.castShadow=p.shadow;m.receiveShadow=p.shadow;if(o){m.instanceMatrix.array.set(o.instanceMatrix.array);if(o.instanceColor){m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(p.cap*3),3);m.instanceColor.array.set(o.instanceColor.array)}scene.remove(o);o.dispose()}p.mesh=m;scene.add(m)}
function put3(p,mx,c){if(p.n>=p.cap){p.cap*=2;mkPool(p)}p.mesh.setMatrixAt(p.n,mx);if(c)p.mesh.setColorAt(p.n,c);p.n++}
const poolStart=()=>{for(const p of POOLS)p.n=0},poolEnd=()=>{for(const p of POOLS){p.mesh.count=p.n;p.mesh.visible=p.n>0;if(p.n){p.mesh.instanceMatrix.needsUpdate=true;if(p.mesh.instanceColor)p.mesh.instanceColor.needsUpdate=true}}};

// 물리 기반 재질 (PBR): 클리어코트 도장, 유리, 고무, 크롬, 옷감
const phys=(a,b)=>HQ?new T.MeshPhysicalMaterial({envMapIntensity:1,...a}):M(b||{color:a.color??0xffffff,vertexColors:!!a.vertexColors});
const flakeT=HQ?nrm(speck(256,'#808080',9000),.35):null,clothT=HQ?nrm(cv(128,128,g=>{g.fillStyle='#808080';g.fillRect(0,0,128,128);for(let y=0;y<32;y++)for(let x=0;x<32;x++){g.fillStyle=(x+y)%2?'#b8b8b8':'#4c4c4c';g.fillRect(x*4,y*4,3,3)}}),.9):null;if(flakeT)flakeT.repeat.set(9,9);if(clothT)clothT.repeat.set(9,9);
const paintO={roughness:.36,metalness:.42,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.15};
const CM_={paint:phys({...paintO}),glass:phys({color:0x18222a,roughness:.045,metalness:.55,envMapIntensity:1.5}),dark:M({color:col(0x17191c),roughness:.55}),trim:M({vertexColors:true,roughness:.62}),chrome:M({vertexColors:true,roughness:.16,metalness:.95,envMapIntensity:1.4}),light:MAT.neon,vpaint:MAT.paint,tyre:M({vertexColors:true,roughness:.93}),rim:M({vertexColors:true,roughness:.24,metalness:.9,envMapIntensity:1.3}),cloth:M({vertexColors:true,roughness:.84,...(clothT?{normalMap:clothT,normalScale:new T.Vector2(.22,.22)}:{})})};
// 주인공과 주인공의 차는 opacity로 표시해 모션 블러에서 또렷하게 남긴다
const OWN={};for(const k in CM_)OWN[k]=Object.assign(CM_[k].clone(),{opacity:.5});
const paintC=new Map(),paintFor=(c,own)=>{const k=c+(own?'o':'');if(!paintC.has(k)){const m=(own?OWN:CM_).paint.clone();m.color=col(c);paintC.set(k,m)}return paintC.get(k)};

/* 곡면 만들기: 단면을 이어 붙인다 */
const crv=p=>z=>{if(z<=p[0][0])return p[0][1];const n=p.length;if(z>=p[n-1][0])return p[n-1][1];let i=0;while(p[i+1][0]<z)i++;const[a,b]=[p[i],p[i+1]],d=b[0]-a[0],t=(z-a[0])/d,s=(b[1]-a[1])/d,pr=i?(a[1]-p[i-1][1])/(a[0]-p[i-1][0]):s,nx=i<n-2?(p[i+2][1]-b[1])/(p[i+2][0]-b[0]):s,ms=(u,v)=>u*v<=0?0:2*u*v/(u+v),m0=ms(pr,s)*d,m1=ms(s,nx)*d;return a[1]*(1+2*t)*(1-t)**2+m0*t*(1-t)**2+b[1]*t*t*(3-2*t)+m1*t*t*(t-1)};
const splinePts=(p,n)=>{const q=[p[0],...p,p[p.length-1]],o=[];for(let k=0;k<=n;k++){const f=k/n*(p.length-1),i=min(p.length-2,floor(f)),t=f-i,[a,b,c,d]=[q[i],q[i+1],q[i+2],q[i+3]];o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}return o};
class Shell{constructor(){this.p=[];this.c=[];this.ix={paint:[],glass:[],light:[],dark:[]};this.n=null}
  grid(rows,cls){const s=this.p.length/3,m=rows[0].length;for(const r of rows)for(const v of r){this.p.push(...v);v[2]>0?this.c.push(1.9,1.8,1.55):this.c.push(1.7,.05,.03)}
    // 바깥을 보도록 방향을 정한다
    const R=rows.length>>1,K=m>>1,a=rows[R][K],b=rows[R+1>=rows.length?R-1:R+1][K],c=rows[R][K+1],sg=R+1>=rows.length?-1:1,u=b.map((x,i)=>(x-a[i])*sg),v=c.map((x,i)=>x-a[i]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],out=this.out,f=N[0]*(a[0]-out[0])+N[1]*(a[1]-out[1])+N[2]*(a[2]-out[2])<0;
    for(let i=0;i<rows.length-1;i++)for(let j=0;j<m-1;j++){const q=s+i*m+j,A=rows[i][j],D=rows[i+1][j+1],k=this.ix[cls((A[0]+D[0])/2,(A[1]+D[1])/2,(A[2]+D[2])/2,j/(m-1))];f?k.push(q,q+1,q+m,q+1,q+m+1,q+m):k.push(q,q+m,q+1,q+1,q+m,q+m+1)}}
  parts(){const P=new T.Float32BufferAttribute(this.p,3),C=new T.Float32BufferAttribute(this.c,3),U=new T.Float32BufferAttribute(new Float32Array(this.p.length/3*2).map((_,i)=>i%2?this.p[(i>>1)*3+1]:this.p[(i>>1)*3]+this.p[(i>>1)*3+2]),2),all=new T.BufferGeometry();all.setAttribute('position',P);all.setIndex([].concat(...Object.values(this.ix)));all.computeVertexNormals();const o=[];for(const k in this.ix)if(this.ix[k].length){const g=new T.BufferGeometry();g.setAttribute('position',P);g.setAttribute('normal',all.attributes.normal);g.setAttribute('uv',U);g.setAttribute('color',C);g.setIndex(this.ix[k]);o.push({m:k,g})}return o}}
// 차종별 옆모습. 길이는 z/h, 높이는 m 단위 (실제 차를 본뜨지 않은 자체 디자인)
const BODY={
  sedan:{belt:[[-1,.8],[-.9,.94],[-.55,.98],[0,.94],[.4,.93],[.72,.86],[.93,.74],[1,.62]],roof:[[-.8,.95],[-.46,1.36],[-.16,1.46],[.1,1.45],[.32,1.27],[.56,.93]],A:.13,C:-.42,pil:[[-.03,.02]],g0:.86,gt:.64,y0:.24},
  hatch:{belt:[[-1,.9],[-.93,1.0],[-.4,1.02],[.2,1],[.55,.97],[.85,.86],[1,.68]],roof:[[-.97,1.0],[-.82,1.44],[-.3,1.56],[.1,1.54],[.4,1.32],[.66,.98]],A:.13,C:-.78,pil:[[-.12,-.06],[-.72,-.6]],g0:.74,gt:.6,y0:.25},
  suv:{belt:[[-1,1.04],[-.95,1.14],[-.4,1.15],[.2,1.13],[.55,1.1],[.86,1],[1,.82]],roof:[[-.98,1.13],[-.86,1.66],[-.3,1.8],[.08,1.78],[.32,1.56],[.56,1.11]],A:.1,C:-.82,pil:[[-.08,-.03],[-.62,-.55]],g0:.9,gt:.7,y0:.34},
  van:{belt:[[-1,1.05],[-.96,1.12],[0,1.12],[.5,1.1],[.72,1.06],[.9,.96],[1,.76]],roof:[[-.985,1.1],[-.93,1.86],[-.4,1.95],[.25,1.93],[.52,1.68],[.78,1.05]],A:.28,C:-.92,pil:[[.12,.17],[-.38,-.33]],g0:.93,gt:.8,y0:.28},
  super:{belt:[[-1,.74],[-.9,.86],[-.5,.84],[0,.72],[.4,.68],[.75,.6],[.94,.48],[1,.4]],roof:[[-.78,.83],[-.4,1.05],[-.1,1.12],[.12,1.08],[.35,.9],[.58,.64]],A:.05,C:-.25,pil:[[-.34,-.2]],g0:.8,gt:.52,y0:.16},
  bus:{belt:[[-1,1.18],[-.97,1.24],[.97,1.24],[1,1.16]],roof:[[-.995,1.22],[-.97,2.9],[-.9,3.08],[.9,3.08],[.965,2.9],[.992,1.22]],A:.93,C:-.95,pil:[-.72,-.42,-.12,.18,.48,.76].map(z=>[z-.012,z+.012]),g0:1.2,gt:1.15,y0:.34}};
Object.assign(BODY,{taxi:BODY.sedan,cop:BODY.sedan,k5:BODY.sedan,boss:BODY.sedan});
const wheelZ=(t,L)=>t=='bus'?[3.4,-3]:[L*.31,-L*.31];
function loft(t,hi){const B0=BODY[t],s=SPEC[t],h=s.L/2,hw=s.w/2,sh=new Shell(),belt=z=>bf(z/h),bf=crv(B0.belt),rf=crv(B0.roof),wz=wheelZ(t,s.L),wr=t=='bus'?.46:.34,R=wr*1.24,yw=t=='bus'?.45:.34,NU=hi?15:6;sh.out=[0,.7,0];
  const W=z=>{const e=(abs(z)-(h-.5))/.7;return hw*(e>0?sqrt(1-e*e*(t=='bus'?.25:.85)):1)*(1-.035*(z/h)**2)};
  const low=z=>{let y=B0.y0+.1*ss(h-.5,h,abs(z));for(const a of wz){const d=abs(z-a);if(d<R)y=max(y,yw+sqrt(R*R-d*d))}return y};
  const sec=z=>{const w=W(z),yb=belt(z),yl=min(low(z),yb-.09),d=yb-yl,flare=wz.some(a=>abs(z-a)<R*1.25)?.018:0;return splinePts([[w*.925+flare,yl],[w*.985+flare,yl+d*.3],[w,yl+d*.6],[w*.972,yb-.075],[w*.89,yb-.006],[w*.5,yb+.02],[0,yb+.028]],NU)};
  const zs=new Set();for(let i=0,n=hi?46:14;i<=n;i++)zs.add(-h+s.L*i/n);for(const a of wz)for(let i=0,n=hi?14:5;i<=n;i++)zs.add(a+R*-cos(i/n*PI)*1.0001);if(hi)for(const e of[-1,1])for(let i=1;i<9;i++)zs.add(e*(h-i*.03));const Z=[...zs].filter(z=>z>=-h&&z<=h).sort((a,b)=>a-b).filter((z,i,a)=>!i||z-a[i-1]>.012||i==a.length-1);
  const ly=bf(.97)-(t=='bus'?.38:.05),ry=bf(-.97)-(t=='bus'?.25:.12);
  sh.grid(Z.map(z=>{const q=sec(z);return[...q.map(p=>[p[0],p[1],z]),...q.slice(0,-1).reverse().map(p=>[-p[0],p[1],z])]}),(x,y)=>y<B0.y0+.07?'dark':'paint');
  // 앞뒤 마감면
  for(const e of[1,-1]){const q=sec(e*h),yl=q[0][1],yt=q[NU][1],ym=(yl+yt)/2,nb=hi?12:4,ring=[...q,...q.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];for(let i=1;i<=nb;i++)ring.push([lerp(-q[0][0],q[0][0],i/nb),yl]);const nr=hi?22:6,rows=[];for(let i=0;i<=nr;i++){const k=1-i/nr;rows.push(ring.map(p=>[p[0]*k,ym+(p[1]-ym)*k,e*(h+.075*(1-k**3))]))}
    sh.grid(rows,()=>'paint');
    // 램프와 그릴, 흡기구는 마감면을 따라 휘는 별도 조각
    const H=(yt-yl)/2,xw=q[0][0]*1.04,at=(x,y,o)=>{const k=min(1,(abs(x/xw)**5+abs((y-ym)/H)**5)**.2);return[x,y,e*(h+.075*(1-k**3)+o)]},patch=(x0,x1,y0,y1,kind,o=.008,rd=.35)=>{const a=hi?14:4,c=hi?8:3,R=[];for(let i=0;i<=c;i++){const r=[];for(let j=0;j<=a;j++){const u=j/a*2-1,v=i/c*2-1,m=sqrt(1-rd*v*v),n=sqrt(1-rd*u*u);r.push(at((x0+x1)/2+(x1-x0)/2*u*m,(y0+y1)/2+(y1-y0)/2*v*n,o))}R.push(r)}sh.grid(R,()=>kind)};
    const big=t=='bus',sp=t=='super',L=e>0?ly:ry,lh=big?.12:sp?.045:e>0?.07:.062;for(const g of[-1,1]){const a=hw*(e>0?.5:sp?.3:.46),b=min(xw*.965,hw*.84);patch(g>0?a-.02:-b-.02,g>0?b+.02:-a+.02,L-lh-.016,L+lh+.016,'dark',.005);patch(g>0?a:-b,g>0?b:-a,L-lh,L+lh,'light',.012)}
    if(e>0){patch(-hw*.42,hw*.42,ly-.055,ly+.05,'dark',.007,.1);patch(-hw*.6,hw*.6,yl+.03,yl+.15,'dark',.006,.15)}else patch(-hw*.66,hw*.66,yl+.02,yl+.11,'dark',.006,.12)}
  // 유리와 지붕
  const z0=B0.roof[0][0]*h,z1=B0.roof[B0.roof.length-1][0]*h,H=max(...B0.roof.map(p=>p[1]))-.95,nz=hi?44:14,G=[];for(let i=0;i<=nz;i++){const z=lerp(z0,z1,i/nz),yb=belt(z)-.02,r=max(rf(z/h),yb+.02),d=r-yb,f=clamp(d/H,0,1),a=B0.g0*(t=='bus'?1:min(1,W(z)/hw*1.0)),g=lerp(a*.96,B0.gt,f**.7);const q=splinePts([[a,yb-.02],[lerp(a,g,.48),yb+d*.42],[lerp(a,g,.9),yb+d*.8],[g*.93,yb+d*.95],[g*.55,r+.008],[0,r+.018]],NU);G.push([...q.map(p=>[p[0],p[1],z]),...q.slice(0,-1).reverse().map(p=>[-p[0],p[1],z])])}
  sh.grid(G,(x,y,z)=>{const u=z/h,yb=belt(z),r=rf(u),f=(y-yb)/(r-yb||1),g=B0.gt*.9;if(u>B0.A)return abs(x)<lerp(B0.g0,B0.gt,clamp((y-yb)/H,0,1))*.9&&y>yb+.015?'glass':'paint';if(u<B0.C)return abs(x)<g*.88&&y>yb+.03&&y<yb+H*.93?(t=='van'&&0?'paint':'glass'):'paint';if(f>.1&&f<.84&&abs(x)>g*.72)return B0.pil.some(p=>u>p[0]&&u<p[1])?'dark':'glass';return'paint'});
  // 세부 부품
  const b=new Batch(),c=new Batch(),l=new Batch(),dk=0x15171a,sx=(z,y)=>{const q=sec(z);for(let i=1;i<q.length;i++)if(q[i][1]>=y)return lerp(q[i-1][0],q[i][0],(y-q[i-1][1])/(q[i][1]-q[i-1][1]||1));return q[0][0]};
  b.box(0,B0.y0-.03,0,s.w*.8,.12,s.L*.93,dk);const cyl=new T.CylinderGeometry(R*.97,R*.97,s.w*.86,hi?20:8,1,true);cyl.rotateZ(PI/2);for(const a of wz)b.geo(cyl,0,yw,a,0x0b0c0d);
  c.box(0,ly-.24,h+.085,.52,.115,.02,0xe9ebec);c.box(0,ry-.2,-h-.085,.52,.115,.02,0xe9ebec);
  if(hi&&t!='bus'){for(const q of[-1,1]){const mz=lerp(z1,B0.A*h,.42),my=belt(mz)+.09;b.geo(SPH,q*(hw+.1),my,mz,dk,.1,.075,.07);c.box(q*(hw+.1),my-.05,mz-.066,.15,.1,.012,0xcfd6da);b.box(q*(hw-.02),my-.05,mz,.14,.03,.05,dk);
      for(const u of B0.pil[0]?[B0.A+.24,B0.pil[0][0]+.02,-.44].filter(v=>v>-.75):[]){let p=null;const zz=u*h;for(let i=0;i<=8;i++){const y=lerp(low(zz)+.05,belt(zz)-.05,i/8),x=sx(zz,y)+.0025;if(p)b.poly([[q*p[0],p[1],zz-.007],[q*p[0],p[1],zz+.007],[q*x,y,zz+.007],[q*x,y,zz-.007]],[q,0,0],col(0x08090a));p=[x,y]}}
      for(const u of[.06,-.36])c.box(q*(sx(u*h,belt(u*h)-.13)+.012),belt(u*h)-.145,u*h,.022,.026,.19,0xc9ced1);let p=null;for(let i=0;i<=16;i++){const z=lerp(-.62*h,B0.A*h+.1,i/16),x=min(sx(z,belt(z)-.08),W(z))-.045,y=belt(z)+.004;if(p)c.poly([[q*p[0],p[1],p[2]],[q*x,y,z],[q*(x-.012),y+.017,z],[q*(p[0]-.012),p[1]+.017,p[2]]],[q*.8,.6,0],col(0xd5dadd));p=[x,y,z]}}
    for(let i=0;i<5;i++)c.box(0,ly-.045+i*.022,h+.072,hw*.8,.006,.02,0x8f979c);for(const q of[-1,1]){b.box(q*.26,belt(z1)+.035,z1-.06,.5,.012,.02,dk,q*.25);c.geo(CYL,q*hw*.55,B0.y0+.11,-h+.0,0x9aa1a5,.038,.12,.038)}b.box(0,B0.y0+.1,h-.02,hw*1.2,.03,.1,dk)}
  const top=max(...B0.roof.map(p=>p[1]));
  if(t=='taxi'){l.box(0,top+.02,-.1,.72,.17,.24,0xffe07a);b.box(0,top,-.1,.8,.04,.3,dk)}
  if(t=='cop'){for(const q of[-1,1])for(let i=0;i<12;i++){const a=lerp(-h*.8,h*.72,i/12),e=lerp(-h*.8,h*.72,(i+1)/12);b.poly([[q*(sx(a,.62)+.006),.56,a],[q*(sx(e,.62)+.006),.56,e],[q*(sx(e,.76)+.006),.76,e],[q*(sx(a,.76)+.006),.76,a]],[q,0,0],col(0x1f4fc4))}b.box(0,top+.02,-.1,1.25,.05,.3,dk)}
  if(t=='k5'){b.box(-hw-.004,.5,.35,.012,.2,.85,0x8d8478);b.box(0,top+.01,-.75,.03,.42,.03,dk)}
  if(t=='super'){b.box(0,1.02,-h+.2,s.w*.94,.035,.34,dk);for(const q of[-1,1]){b.box(q*.72,.84,-h+.24,.05,.2,.16,dk);b.box(q*(hw-.02),.36,-.45,.08,.22,.75,dk)}}
  if(t=='bus'){l.box(0,2.74,h+.0,1.7,.26,.06,0xd2f34c);b.box(0,3.08,-1.5,1.7,.28,3,0xd8d5cd);for(const q of[-1,1]){b.geo(SPH,q*1.38,2.35,h-.05,dk,.09,.24,.08);b.box(q*1.21,.72,0,.06,.16,s.L*.92,0xffffff)}}
  const o=sh.parts();for(const[m,g]of[['trim',b],['chrome',c],['light',l]])if(g.i.length)o.push({m,g:g.build()});return o}
const partC={};
function carParts(t,c,hi){if(BODY[t]){const k=t+hi;return partC[k]||(partC[k]=loft(t,hi))}const k=t+c;return partC[k]||(partC[k]=carGeo(t,c).map((g,i)=>({m:i?'light':'vpaint',g})))}
// 바퀴: 타이어 단면을 돌리고 휠 살, 디스크, 볼트를 붙인다
function wheelGeo(hi){const n=hi?40:14,lat=(p,k)=>{const g=new T.LatheGeometry(p.map(v=>new T.Vector2(...v)),n);g.rotateZ(PI/2);return g},t=new Batch(),r=new Batch();t.geo(lat([[.225,-.105],[.27,-.122],[.318,-.115],[.336,-.09],[.341,-.04],[.341,.04],[.336,.09],[.318,.115],[.27,.122],[.225,.105]]),0,0,0,0x1a1a1c);
  if(hi)for(let i=0;i<40;i++){const a=i/40*6.2832;t.box(0,cos(a)*.336-.004,sin(a)*.336,.19,.012,.018,0x101012)}
  r.geo(lat([[.225,-.1],[.232,-.09],[.215,-.06],[.205,.06],[.232,.09],[.225,.1]]),0,0,0,0xc7ccd0);r.geo(new T.CylinderGeometry(.15,.15,.03,n).rotateZ(PI/2),0,0,0,0x6f7579);for(const q of[-1,1]){r.geo(new T.CylinderGeometry(.055,.06,.03,n).rotateZ(PI/2),q*.075,0,0,0xd9dde0);const N=hi?10:5;for(let i=0;i<N;i++){const a=i/N*6.2832,S=sin(a),K=cos(a),w=hi?.02:.035;const v=(d,s,x)=>[q*x,K*d-S*s,S*d+K*s];r.poly([v(.04,-w*1.5,.088),v(.04,w*1.5,.088),v(.212,w,.094),v(.212,-w,.094)],[q,0,0],col(0xd4d9dc));for(const e of[-1,1])r.poly([v(.04,e*w*1.5,.088),v(.212,e*w,.094),v(.212,e*w,.055),v(.04,e*w*1.5,.055)],[0,-S*e,K*e],col(0x9da3a7))}}return[t.build(),r.build()]}
const WHG=[wheelGeo(1),wheelGeo(0)];
// 내 차나 찌그러진 차는 따로 그린다
function dropSolo(c){if(!c.solo)return;c.bd.remove(c.solo);for(const w of c.wh)w.clear();c.solo=null}
function setSolo(c,own){if(c.solo&&c.solo.own===own&&c.solo.dg===c.dgs)return;dropSolo(c);const g=new T.Group(),K=own?OWN:CM_;g.own=own;g.dg=c.dgs;carParts(c.t,c.col,1).forEach((p,i)=>{const m=new T.Mesh(c.dgs?c.dgs[i]:p.g,p.m=='paint'?paintFor(c.col,own):K[p.m]);m.castShadow=p.m!='light';m.receiveShadow=true;g.add(m)});c.solo=g;c.bd.add(g);if(own)for(const w of c.wh)WHG[0].forEach((q,i)=>{const m=new T.Mesh(q,OWN[i?'rim':'tyre']);m.castShadow=true;w.add(m)})}
const colC=new Map(),colOf=c=>{if(!colC.has(c))colC.set(c,col(c));return colC.get(c)},LODD=HQ?38:18;
function syncInst(){poolStart();for(const c of cars){const own=c===P.car;if(own||c.dgs)setSolo(c,own);else if(c.solo)dropSolo(c);if(!c.g.visible)continue;c.g.updateMatrixWorld(true);const d=hypot(c.x-cam.position.x,c.z-cam.position.z),hi=HQ&&d<LODD?1:0;if(!c.solo)for(const p of carParts(c.t,c.col,hi))put3(pool(p.g,CM_[p.m],24,p.m!='light'),c.bd.matrixWorld,p.m=='paint'?colOf(c.col):null);if(!own&&d<260)for(const w of c.wh)WHG[hi?0:1].forEach((g,i)=>put3(pool(g,CM_[i?'rim':'tyre'],180),w.matrixWorld));if(c.rider&&d<130)putBody(c.rider)}
  for(const p of peds)if(p.b.g.visible)putBody(p.b);poolEnd()}
function putBody(b){b.g.updateMatrixWorld(true);for(const[n,g]of b.li)put3(pool(g,CM_.cloth,24),n.matrixWorld)}
/* 풀잎: 주인공 둘레의 녹지에만 심고 바람에 흔든다 */
let grass=null,gx0=1e9,gz0=1e9;const windU={value:0},GN=HQ?7500:0;
function wind(m,k){m.onBeforeCompile=s=>{s.uniforms.wt=windU;s.vertexShader='uniform float wt;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat wp=wt*1.7+instanceMatrix[3].x*.35+instanceMatrix[3].z*.27;transformed.xz+=vec2(sin(wp)+.4*sin(wp*2.7),cos(wp*.8))*${k};\n#endif`);if(m.leaf)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;')};m.customProgramCacheKey=()=>'wind'+k+!!m.leaf;return m}
if(GN){const b=new Batch(),A=[0x3f5f24,0x86a84a].map(col);for(let i=0;i<5;i++){const a=i*1.26,x=cos(a)*.13,z=sin(a)*.13,w=.022,h=.2+.09*(i%3),dx=cos(a+1)*.09,dz=sin(a+1)*.09,s=b.p.length/3;for(const[u,y,q]of[[-w,0,0],[w,0,0],[w*.7,h*.55,.4],[-w*.7,h*.55,.4],[0,h,1]]){b.p.push(x+u*cos(a+1.5)+dx*q,y,z+u*sin(a+1.5)+dz*q);b.n.push(0,1,0);b.u.push(0,0);const k=A[0].clone().lerp(A[1],q);b.c.push(k.r,k.g,k.b)}b.i.push(s,s+1,s+2,s,s+2,s+3,s+3,s+2,s+4)}
  const m=wind(M({vertexColors:true,roughness:.9,side:T.DoubleSide,envMapIntensity:.3}),'.05*transformed.y*4.');m.leaf=1;grass=new T.InstancedMesh(b.build(),m,GN);grass.frustumCulled=false;grass.receiveShadow=true;scene.add(grass)}
const isGreen=(x,z)=>{const q=gi(x,z);if(GK[q]||occ[q]&&occ[q]!=4)return false;const y=GY[q];if(y<.7)return false;return occ[q]==4||dRiv(x,z)<104&&y<3.2||y>13||dis(x,z)=='a'};
function grassStep(dt){windU.value+=dt;if(!grass)return;grass.visible=gfx.q>0;if(!grass.visible||hypot(P.x-gx0,P.z-gz0)<7)return;gx0=P.x;gz0=P.z;let n=0;const X=new T.Matrix4(),q=new T.Quaternion(),U=new T.Vector3(0,1,0),v=new T.Vector3(),s=new T.Vector3(),R=gfx.q>1?40:26,st=.82,k=new T.Color();for(let i=Math.ceil((P.x-R)/st);i*st<P.x+R&&n<GN;i++)for(let j=Math.ceil((P.z-R)/st);j*st<P.z+R&&n<GN;j++){const a=hs2(i,j),x=(i+a-.5)*st,z=(j+hs2(j,i)-.5)*st;if((x-P.x)**2+(z-P.z)**2>R*R||!isGreen(x,z))continue;const e=.7+a*.8;q.setFromAxisAngle(U,a*40);X.compose(v.set(x,hgt(x,z)-.02,z),q,s.set(e,e*(.8+hs2(i+3,j)*.6),e));grass.setMatrixAt(n,X);grass.setColorAt(n,k.setRGB(.8+a*.5,.85+a*.3,.7));n++}grass.count=n;grass.instanceMatrix.needsUpdate=true;if(grass.instanceColor)grass.instanceColor.needsUpdate=true}
// 그래픽 설정: 2 높음, 1 보통, 0 낮음
const gfx={q:2,mb:!matchMedia('(prefers-reduced-motion:reduce)').matches};try{Object.assign(gfx,JSON.parse(localStorage.getItem('pandora-gfx')||'{}'))}catch{}
function setGfx(s){const old=gfx.q;if(s){Object.assign(gfx,s);try{localStorage.setItem('pandora-gfx',JSON.stringify(gfx))}catch{}}dpr=min(devicePixelRatio||1,touch?1.4:[.8,1,1.6][gfx.q]);postOn=gfx.q>0;sun.castShadow=HQ&&gfx.q>0;size();gx0=1e9;$('gq').textContent='그래픽: '+['낮음','보통','높음'][gfx.q];$('gm').textContent='모션 블러: '+(gfx.mb?'켬':'끔')}
let postOn=true;

