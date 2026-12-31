
/* ───────── 오토바이 모형 ─────────
   단위 m, 앞이 +z. 핸들과 앞바퀴는 조향축(H, rk)을 따라 함께 꺾인다 (실제 제품을 본뜨지 않은 자체 디자인)
   seat: 시트 높이, foot: 발판, hnd: 손잡이, R: 바퀴 반지름, w: 타이어 반폭 */
Object.assign(SPEC.cub,{rk:.47,H:[.95,.27],R:.3,tw:.047,zf:.68,zr:-.6,seat:.79,hz:-.24,foot:[.17,.29,.1],hnd:[.31,1.03,.13]});
Object.assign(SPEC.scooter,{rk:.43,H:[.92,.31],R:.24,tw:.062,zf:.66,zr:-.6,seat:.78,hz:-.27,foot:[.13,.325,.17],hnd:[.31,1.0,.14]});
const pw=(v,e)=>Math.sign(v)*abs(v)**e;
function solidG(R,n){const p=[],ix=[];for(const r of R)for(const v of r)p.push(...v);for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,c=a+n+1;ix.push(a,c,a+1,a+1,c,c+1)}
  let V=0;for(let i=0;i<ix.length;i+=3){const[a,b,c]=[0,1,2].map(k=>p.slice(ix[i+k]*3,ix[i+k]*3+3));V+=a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0])}if(V<0)for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]];
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const N=g.attributes.normal;for(let i=0;i<R.length;i++){const a=i*(n+1),b=a+n,v=[0,1,2].map(k=>N.array[a*3+k]+N.array[b*3+k]),l=hypot(...v)||1;for(const q of[a,b])N.setXYZ(q,v[0]/l,v[1]/l,v[2]/l)}return g}
// 옆모습 곡선을 따라 단면을 이어 붙인 덩어리. 점: [z, y, 반폭, 반두께]
function sweep(b,P,hex,o={}){const n=o.n||(o.lo?8:22),sub=o.lo?2:6,e=o.e||.75,Q=[],g=j=>P[clamp(j,0,P.length-1)];for(let i=0;i<P.length-1;i++)for(let k=0;k<sub+(i==P.length-2);k++){const t=k/sub;Q.push([0,1,2,3].map(c=>{const A=g(i-1)[c],B=g(i)[c],C=g(i+1)[c],D=g(i+2)[c];return .5*(2*B+(C-A)*t+(2*A-5*B+4*C-D)*t*t+(3*B-A-3*C+D)*t*t*t)}))}
  const R=[],ring=(q,tz,ty,k)=>{const r=[];for(let j=0;j<=n;j++){const a=j/n*6.2832,x=pw(cos(a),e)*q[2]*k,u=pw(sin(a),e)*q[3]*k;r.push([(o.ox||0)+x,q[1]+tz*u,q[0]-ty*u])}return r};Q.forEach((q,i)=>{const a=Q[max(0,i-1)],c=Q[min(Q.length-1,i+1)],l=hypot(c[0]-a[0],c[1]-a[1])||1,tz=(c[0]-a[0])/l,ty=(c[1]-a[1])/l;if(!i)R.push(ring(q,tz,ty,0),ring(q,tz,ty,.9));R.push(ring(q,tz,ty,1));if(i==Q.length-1)R.push(ring(q,tz,ty,.9),ring(q,tz,ty,0))});b.geo(solidG(R,n),0,0,0,hex)}
// 얇은 판 (앞뒤 두 겹)
function plate(b,f,nu,nv,hex,th=.008){const mk=()=>{const p=[],ix=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)p.push(...f(i/nu,j/nv*2-1));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,c=a+nv+1;ix.push(a,c,a+1,a+1,c,c+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};
  for(const s of[1,-1]){const g=mk(),p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){p.setXYZ(i,p.getX(i)+n.getX(i)*s*th/2,p.getY(i)+n.getY(i)*s*th/2,p.getZ(i)+n.getZ(i)*s*th/2);if(s<0)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i))}if(s<0){const x=g.index.array;for(let i=0;i<x.length;i+=3)[x[i],x[i+1]]=[x[i+1],x[i]]}b.geo(g,0,0,0,hex)}}
const fender=(b,cy,cz,R,a0,a1,w,dr,hex,lo)=>plate(b,(u,v)=>{const a=lerp(a0,a1,u),k=v*1.35,t=min(1,min(u,1-u)*7),r=R-dr*(1-cos(k))/.78;return[w*sin(k)/.976*(.75+.25*t),cy+cos(a)*r,cz+sin(a)*r]},lo?8:26,lo?4:12,hex);
const pipe=(b,p,r,hex,lo,seg)=>{const q=p.map(v=>new T.Vector3(...v)),c=new T.CatmullRomCurve3(q);b.geo(new T.TubeGeometry(c,seg||(lo?3:max(6,p.length*6)),r,lo?4:10),0,0,0,hex)};
const xcyl=(b,x,y,z,r,w,hex,n=22)=>{const g=new T.CylinderGeometry(r,r,w,n);g.rotateZ(PI/2);b.geo(g,x,y,z,hex)},zcyl=(b,x,y,z,r,r2,d,hex,n=22)=>{const g=new T.CylinderGeometry(r,r2,d,n);g.rotateX(PI/2);b.geo(g,x,y,z,hex)};
function bikeParts(t,hi){const s=SPEC[t],lo=!hi,cub=t=='cub',BT={},bt=k=>BT[k]||(BT[k]=new Batch()),P=bt('paint'),V=bt('vpaint'),b=bt('trim'),c=bt('chrome'),m=bt('rim'),l=bt('light'),SP=bt('st:paint'),SV=bt('st:vpaint'),SB=bt('st:trim'),SC=bt('st:chrome'),SL=bt('st:light'),o={lo},dk=0x17181b,rub=0x101113,wy=s.R-.02,{zf,zr}=s,TA=Math.tan(s.rk),axZ=y=>s.H[1]+(s.H[0]-y)*TA;
  if(cub){
    // 뼈대와 몸통
    sweep(P,[[.27,.9,.05,.055],[.25,.72,.06,.07],[.14,.56,.075,.075],[-.02,.52,.09,.085],[-.2,.58,.115,.12],[-.42,.645,.12,.095],[-.66,.685,.085,.055],[-.8,.7,.045,.03]],0xffffff,o);
    // 다리 가리개
    plate(V,(u,v)=>{const y=lerp(.9,.33,u),W=lerp(.13,.27,ss(0,.5,u))*(1-.12*ss(.75,1,u));return[v*W,y-.03*v*v*(1-u),.345+.03*sin(u*PI)-.05*u-.17*v*v*(.5+.5*u)]},lo?5:18,lo?6:18,0xf0eadb,.012);
    for(const q of[-1,1]){if(hi)pipe(c,[[q*.12,.89,.32],[q*.25,.62,.235],[q*.235,.36,.15]],.006,0xd8dcdf);rb(V,q*.118,.6,-.3,.03,.17,.27,0xf0eadb,.12);if(hi)xcyl(c,q*.136,.6,-.3,.022,.006,0xd8dcdf)}
    // 엔진: 누운 단기통, 냉각핀
    xcyl(m,0,.33,-.06,.115,.2,0x8d9398,lo?8:26);xcyl(m,0,.33,-.2,.09,.2,0x7d8388,lo?8:24);xcyl(c,.105,.33,-.06,.08,.02,0xcfd4d7,lo?8:24);xcyl(c,-.105,.33,-.2,.065,.02,0xcfd4d7,lo?8:24);rb(m,0,.35,.1,.12,.12,.14,0x6a7075);if(hi)for(let i=0;i<8;i++)rb(m,0,.355,.05+i*.021,.165,.165,.008,0x9aa0a5);rb(m,0,.36,.235,.14,.13,.05,0xb4babe);
    pipe(c,[[-.05,.31,.22],[-.1,.23,.2],[-.13,.21,.05],[-.14,.23,-.2]],.017,0xc9a878,lo);
    // 체인 덮개, 뒷다리, 완충기
    rb(b,.1,.3,-.4,.025,.09,.46,dk);for(const q of[-1,1])pipe(m,[[q*.075,.34,-.18],[q*.085,wy,zr]],.017,0x3a3d41,lo)}
  else{
    // 앞 가리개, 발판, 뒤 몸통
    sweep(P,[[.36,.27,.17,.045],[.37,.42,.205,.05],[.36,.62,.215,.05],[.33,.8,.17,.055],[.3,.93,.09,.05]],0xffffff,{...o,e:.7});sweep(b,[[.27,.3,.16,.03],[.285,.5,.18,.03],[.27,.7,.16,.035],[.26,.84,.09,.03]],0x26282b,{...o,e:.7});
    rb(P,0,.265,.1,.36,.09,.52,0xffffff);rb(b,0,.312,.1,.32,.02,.46,0x1c1d20);if(hi)for(let i=0;i<7;i++)b.box(0,.321,-.06+i*.055,.27,.005,.02,0x0c0d0e);
    sweep(P,[[-.08,.36,.13,.1],[-.14,.5,.165,.14],[-.36,.58,.18,.15],[-.62,.65,.155,.09],[-.82,.7,.09,.05],[-.88,.72,.05,.03]],0xffffff,o);
    for(const q of[-1,1]){if(hi)sweep(V,[[-.2,.6,.012,.03],[-.45,.64,.014,.032],[-.74,.69,.012,.014]],0xf4f4f0,{...o,ox:q*.172});rb(V,q*.13,.66,.385,.075,.05,.05,0xe08a1a)}
    // 엔진과 변속기 덮개
    rb(m,.12,.27,-.4,.1,.17,.52,0x5d6267);xcyl(c,.172,.27,-.22,.07,.012,0xb9bfc3,lo?8:24);xcyl(m,.172,.255,-.6,.075,.014,0x8a9095,lo?8:24);rb(m,-.03,.3,-.3,.18,.18,.24,0x4a4e53)}
  // 공통: 배기통, 뒤 완충기, 스탠드, 발판
  const mx=-.17,my=cub?.26:.27;zcyl(c,mx,my,-.5,.042,.05,.46,cub?0xd4d8db:0x55595d,lo?8:22);zcyl(b,mx,my,-.745,.026,.036,.05,rub,lo?6:16);if(hi){plate(c,(u,v)=>{const a=v*.9+PI;return[mx+cos(a)*.056,my+sin(a)*.056+.004,-.36-u*.26]},4,8,0xeceff0,.004);zcyl(c,mx,my,-.27,.02,.04,.04,0xb9bfc3)}
  for(const q of cub?[-1,1]:[1]){const x=q*(cub?.118:.16),A=[x,cub?.62:.58,zr+.17],B=[x*.95,wy+.03,zr+.0];pipe(c,[A,B],.012,0xd8dcdf,lo,2);if(hi){const p=[],N=9;for(let i=0;i<=N*8;i++){const u=i/(N*8),a=u*N*6.2832,k=.12+u*.66;p.push([lerp(A[0],B[0],k)+cos(a)*.026,lerp(A[1],B[1],k),lerp(A[2],B[2],k)+sin(a)*.026])}pipe(b,p,.0055,cub?0xc9ced1:0xc03028,0,N*12)}rb(b,A[0],A[1],A[2],.05,.07,.06,dk)}
  if(cub)for(const q of[-1,1]){pipe(c,[[q*.06,.27,.1],[q*.2,.27,.1]],.01,0x9aa1a5,lo,2);xcyl(b,q*.175,.275,.1,.02,.11,rub,lo?6:14);if(hi){pipe(c,[[q*.11,.3,0],[q*.13,.29,.14],[q*.15,.3,.2]],.007,0xc9ced1);xcyl(b,q*.16,.302,.2,.012,.05,rub)}}
  pipe(m,[[.07,.22,-.02],[.16,.05,-.1]],.011,0x3a3d41,lo,2);
  // 시트
  const sy=s.seat;sweep(b,cub?[[.03,sy-.075,.07,.03],[-.03,sy-.055,.115,.05],[-.2,sy-.05,.14,.052],[-.42,sy-.045,.145,.055],[-.55,sy-.05,.12,.04]]:[[.0,sy-.1,.08,.03],[-.06,sy-.065,.13,.055],[-.25,sy-.06,.155,.06],[-.45,sy-.05,.16,.06],[-.6,sy-.05,.12,.04]],cub?0x2e211b:0x1b1c1f,o);if(hi)for(const q of[-1,1])pipe(V,[[q*.1,sy-.06,.0],[q*.137,sy-.052,-.2],[q*.143,sy-.047,-.42],[q*.115,sy-.05,-.55]],.0045,0xe8e2d2);
  // 짐대와 배달통
  const by=sy+.02,bz=-.76;for(const q of[-1,1]){pipe(c,[[q*.1,sy-.09,-.48],[q*.14,by-.01,-.56],[q*.14,by-.01,-.96]],.009,0xc9ced1,lo);if(hi)pipe(c,[[q*.14,by-.01,-.94],[q*.09,.7,-.72]],.007,0xc9ced1)}for(let i=0;i<(lo?1:4);i++)c.box(0,by-.018,-.58-i*.12,.28,.012,.018,0xc9ced1);
  const bc=cub?0xb92419:0x1f2125,bw=.44,bh=.4,bd=.42;rb(V,0,by+bh/2,bz,bw,bh,bd,bc);rb(V,0,by+bh-.03,bz,bw+.025,.09,bd+.025,cub?0x8f1a12:0x141518);for(const q of[-1,1]){for(const e of[-1,1])if(hi)rb(b,q*(bw/2-.012),by+bh/2,bz+e*(bd/2-.012),.045,bh*.96,.045,dk);if(hi)rb(c,q*.11,by+bh-.075,bz-bd/2-.016,.05,.07,.014,0xd3d8db)}
  if(cub){const S=bt('sign'),k=col(0xffffff),y0=by+.05,y1=by+.3;for(const q of[-1,1]){const x=q*(bw/2+.004),a=bz-.165,e=bz+.165;S.poly([[x,y0,q>0?e:a],[x,y0,q>0?a:e],[x,y1,q>0?a:e],[x,y1,q>0?e:a]],[q,0,0],k,[[0,0],[1,0],[1,1],[0,1]])}const z=bz-bd/2-.004;S.poly([[.17,y0,z],[-.17,y0,z],[-.17,y1,z],[.17,y1,z]],[0,0,-1],k,[[0,0],[1,0],[1,1],[0,1]])}
  else for(const q of[-1,1])b.box(q*(bw/2+.002),by+.12,bz,.004,.045,.34,0xe8e2d2);
  // 뒤 흙받기, 꼬리등, 깜빡이, 번호판
  fender(cub?P:b,wy,zr,s.R+.045,cub?.55:.2,-2.0,cub?.075:.08,.05,cub?0xffffff:dk,lo);const tz=cub?-.9:-.93,ty=cub?.655:.69;rb(l,0,ty,tz,.11,.06,.05,0xff2a1c);rb(b,0,ty,tz+.03,.13,.08,.05,dk);for(const q of[-1,1]){pipe(c,[[q*.05,ty,tz+.04],[q*.15,ty,tz+.03]],.007,0xb9bfc3,lo,2);rb(V,q*.17,ty,tz+.025,.06,.05,.055,0xe08a1a)}rb(V,0,ty-.14,tz-.01,.19,.13,.01,0xf3f4f1,.12);if(hi)for(let i=0;i<4;i++)b.box(-.06+i*.04,ty-.165,tz-.024+.004,.022,.05,.004,0x1f3f7a);b.box(0,ty-.09,tz+.0,.03,.08,.02,dk);

  // ── 여기부터 핸들과 함께 꺾이는 부분 ──
  for(const q of[-1,1]){const x=q*(cub?.082:.09),a=y=>[x,y,axZ(y)+ (cub?.02:.0)];pipe(SB,[a(.8),a(.52)],.024,cub?dk:0x2a2c30,lo,2);const e=[x,wy,zf];pipe(SC,[a(.55),e],.017,0xd4d8db,lo,2);if(hi)for(let i=0;i<5;i++){const g=new T.TorusGeometry(.025,.005,5,14);g.rotateX(PI/2-s.rk);const p=a(.55-i*.017);SB.geo(g,...p,rub)}rb(SC,x,wy,zf,.04,.06,.06,0x8d9398)}
  rb(SP,0,.78,axZ(.78)+.01,.21,.07,.075,0xffffff);fender(SP,wy,zf,s.R+.032,.62,-1.75,s.tw+.03,.055,0xffffff,lo);if(hi)for(const q of[-1,1])pipe(SC,[[q*(s.tw+.022),wy+s.R*.86,zf+.02],[q*.08,wy+.04,zf]],.005,0xc9ced1,0,3);
  // 계기판과 전조등
  const hy=1.0,hz=axZ(1.0);if(cub){sweep(SP,[[hz-.05,1.0,.055,.05],[hz+.02,1.0,.1,.085],[hz+.09,.99,.105,.095],[hz+.14,.985,.1,.092]],0xffffff,{...o,e:.95});zcyl(SC,0,.985,hz+.146,.092,.097,.024,0xe3e7e9,lo?10:30);zcyl(SB,0,.985,hz+.153,.08,.08,.02,0x9fa6aa,lo?10:26);const g=new T.SphereGeometry(1,lo?8:24,lo?5:12);SL.geo(g,0,.985,hz+.155,0xfff4d0,.076,.076,.026)}
  else{sweep(SP,[[hz-.08,1.0,.1,.035],[hz-.02,1.01,.16,.06],[hz+.06,.99,.15,.075],[hz+.12,.96,.1,.055]],0xffffff,o);rb(SL,0,.965,hz+.125,.17,.07,.05,0xfff4d0);rb(SB,0,.965,hz+.112,.2,.095,.05,dk);plate(bt('st:glass'),(u,v)=>[v*lerp(.13,.07,u),1.05+u*.16,hz+.07-u*.09-.05*v*v],lo?2:8,lo?2:10,0xffffff,.004)}
  const dl=new T.CylinderGeometry(.05,.05,.012,lo?8:26);dl.rotateX(-.35);SB.geo(dl,0,cub?1.085:1.07,hz-.03,rub);const df=new T.CylinderGeometry(.043,.043,.004,lo?8:26);df.rotateX(-.35);SV.geo(df,0,cub?1.092:1.077,hz-.032,0xf3efe2);if(hi){const n=new T.BoxGeometry(.004,.002,.036);n.translate(0,.004,-.012);n.rotateY(.7);n.rotateX(-.35);SB.geo(n,0,cub?1.093:1.078,hz-.032,0xd8301f)}
  // 핸들, 손잡이, 레버, 거울, 깜빡이
  const[gx,gy,gz]=s.hnd;pipe(SC,[[-gx-.05,gy,gz-.02],[-gx+.07,gy,gz+.01],[-.1,gy-.01,hz-.0],[.1,gy-.01,hz-.0],[gx-.07,gy,gz+.01],[gx+.05,gy,gz-.02]],.0115,0xd8dcdf,lo,lo?5:30);
  for(const q of[-1,1]){const g=new T.CylinderGeometry(.018,.018,.12,lo?6:14);g.rotateZ(PI/2);SB.geo(g,q*gx,gy,gz-.005,rub);if(hi){xcyl(SC,q*(gx+.066),gy,gz-.012,.02,.012,0xd8dcdf,14);pipe(SC,[[q*(gx-.09),gy-.005,gz+.035],[q*(gx-.02),gy-.012,gz+.062],[q*(gx+.055),gy-.015,gz+.05]],.0055,0xe3e7e9)}rb(SB,q*(gx-.085),gy,gz+.012,.05,.045,.05,dk);
    pipe(SC,[[q*(gx-.09),gy+.02,gz+.015],[q*(gx-.07),gy+.12,gz+.045],[q*(gx+.0),gy+.2,gz+.035]],.005,0xc9ced1,lo);const mr=[q*(gx+.03),gy+.215,gz+.03];if(cub){zcyl(SB,mr[0],mr[1],mr[2]+.006,.05,.044,.018,dk,lo?8:24);zcyl(SC,mr[0],mr[1],mr[2]-.005,.045,.045,.005,0xe9eef1,lo?8:24)}else{rb(SB,mr[0],mr[1],mr[2]+.006,.13,.08,.03,dk);rb(SC,mr[0],mr[1],mr[2]-.01,.11,.062,.008,0xe9eef1)}
    if(cub){pipe(SC,[[q*.08,.93,hz+.05],[q*.15,.93,hz+.05]],.006,0xb9bfc3,lo,2);rb(SV,q*.17,.93,hz+.05,.055,.055,.06,0xe08a1a)}
    if(hi)pipe(SB,[[q*(gx-.1),gy-.01,gz+.03],[q*.16,gy-.04,hz+.07],[q*.07,.86,hz+.09],[q*.05,.74,axZ(.74)+.05]],.0045,rub)}
  const inv=new T.Matrix4().makeRotationX(s.rk).multiply(new T.Matrix4().makeTranslation(0,-s.H[0],-s.H[1])),r=[];for(const k in BT)if(BT[k].i.length){const st=k.startsWith('st:'),g=BT[k].build();if(st)g.applyMatrix4(inv);r.push({m:st?k.slice(3):k,s:st?'st':'',g})}return r}
// 오토바이 바퀴: 시내백은 가는 살, 스쿠터는 통짜 휠
function bikeWheel(t,hi){const s=SPEC[t],n=hi?44:14,R=s.R,w=s.tw,r0=R*(t=='cub'?.8:.7),lat=p=>{const g=new T.LatheGeometry(p.map(v=>new T.Vector2(...v)),n);g.rotateZ(PI/2);return g},y=new Batch(),m=new Batch(),d=R-r0;
  y.geo(lat([[r0,-w*.62],[r0+d*.3,-w*.95],[r0+d*.62,-w],[r0+d*.85,-w*.72],[R-.002,-w*.3],[R,0],[R-.002,w*.3],[r0+d*.85,w*.72],[r0+d*.62,w],[r0+d*.3,w*.95],[r0,w*.62]]),0,0,0,0x18181a);
  if(hi)for(let i=0;i<44;i++){const a=i/44*6.2832,q=i%2?1:-1,g=new T.BoxGeometry(w*.8,.006,.012);g.rotateY(q*.5);g.translate(q*w*.42,R-.003,0);g.rotateX(a);y.geo(g,0,0,0,0x0b0b0c)}
  m.geo(lat([[r0-.004,-w*.66],[r0+.008,-w*.6],[r0-.012,-w*.3],[r0-.014,w*.3],[r0+.008,w*.6],[r0-.004,w*.66]]),0,0,0,0xd4d9dc);m.geo(lat([[r0-.004,w*.66],[r0-.02,w*.3],[r0-.02,-w*.3],[r0-.004,-w*.66]]),0,0,0,0xaab0b4);
  xcyl(m,0,0,0,t=='cub'?.058:.05,w*1.5,0x8d9398,n);xcyl(m,0,0,0,t=='cub'?.066:.056,w*.9,0xb4babe,n);xcyl(m,0,0,0,.014,w*3.4,0x6a7075,hi?12:6);
  if(t=='cub'){const N=hi?36:12;for(let i=0;i<N;i++){const a=i/N*6.2832,q=i%2?1:-1,tw=(i%4<2?1:-1)*.42,A=[q*w*.62,cos(a)*.055,sin(a)*.055],B=[q*w*.1,cos(a+tw)*(r0-.01),sin(a+tw)*(r0-.01)],v=new T.Vector3(B[0]-A[0],B[1]-A[1],B[2]-A[2]),L=v.length(),g=new T.CylinderGeometry(hi?.0022:.005,hi?.0022:.005,L,hi?5:3,1,true);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())));m.geo(g,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2,0xe3e7e9)}}
  else for(let i=0;i<5;i++){const a=i/5*6.2832,g=RB.clone();g.scale(w*.8,r0-.03,.045);g.translate(0,(r0+.04)/2,0);g.rotateX(a);m.geo(g,0,0,0,0xc3c9cd)}
  if(hi&&t!='cub'){xcyl(m,w*1.15,0,0,.09,.004,0xb9bfc3,30);xcyl(m,w*1.15,0,0,.05,.012,0x55595d,20)}return[y.build(),m.build()]}
const BWH={cub:[bikeWheel('cub',1),bikeWheel('cub',0)],scooter:[bikeWheel('scooter',1),bikeWheel('scooter',0)]};
// 헬멧
const HELM=(()=>{const b=new Batch(),g=new T.SphereGeometry(1,26,14,0,6.2832,0,1.78);g.scale(.152,.172,.172);g.rotateX(-.5);b.geo(g,0,1.672,-.004,0xe8702a);const r=new T.TorusGeometry(.148,.0075,6,36);r.scale(1,1.12,1);r.rotateX(PI/2-.5+.2);b.geo(r,0,1.664,-.008,0x1b1d20);for(let i=0;i<14;i++){const a=-.15+i*.13;b.geo(SPH,0,1.672+sin(a+.45)*.173,-.004+cos(a+.45)*.173,0xf4f1ea,.018,.012,.012)}const p=new T.SphereGeometry(1,16,8);p.scale(.095,.009,.06);p.rotateX(.12);b.geo(p,0,1.735,.158,0x1b1d20);return b.build()})();
fixT({traverse:f=>f({material:[CM_.glass]})});
