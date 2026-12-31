
/* ───────── 가까운 건물의 입체 부품 ─────────
   창틀, 창턱, 실외기, 방범창, 화분, 배관, 처마 띠를 주인공 둘레의 건물에만 실제 모양으로 붙인다.
   벽면 정보(FACE)는 지을 때 Batch.box가 모아 둔다 */
const DTL=(()=>{if(!HQ)return null;const X=new T.Matrix4(),q=new T.Quaternion(),U=new T.Vector3(0,1,0),v=new T.Vector3(),s=new T.Vector3(),cc=new T.Color(),cell=new Map(),CC2=48;
 for(const f of FACE){const k=floor((f.x+f.tx*f.w/2)/CC2)+','+floor((f.z+f.tz*f.w/2)/CC2);if(!cell.has(k))cell.set(k,[]);cell.get(k).push(f)}
 const mk=fn=>{const b=new Batch(),o=XF;XF=null;fn(b);XF=o;return b.build()},W=(x0,x1,y0,y1,m)=>mk(b=>{const w=x1-x0,h=y1-y0,x=(x0+x1)/2,c=0xffffff;for(const s of[-1,1])b.box(x+s*w/2,y0,.04,.09,h,.14,c);b.box(x,y1-.02,.05,w+.16,.1,.17,c);b.box(x,y0-.1,.09,w+.3,.11,.26,0xcfc9bd);for(let i=1;i<m;i++)b.box(x0+w*i/m,y0,.01,.055,h,.07,c);b.box(x,y0+h*.02,.01,w,.05,.07,c)});
 // 자리마다 칸의 가운데(0)를 기준으로 그린다
 const G={tile:W(-.94,.94,.75,2.3,2),conc:W(-1.42,1.42,.75,2.2,3),apt:mk(b=>{const g=W;for(const x of[-1.36,-.68,0,.68,1.36])b.box(x,.7,.02,.06,1.78,.09,0xf4f4f2);b.box(0,2.46,.06,2.86,.1,.2,0xffffff);b.box(0,.56,.13,3,.16,.34,0xd9d5cb);b.box(0,1.5,.22,2.7,.045,.045,0xc9cfd2);for(let i=0;i<9;i++)b.box(-1.3+i*.325,.7,.22,.025,.8,.025,0xc9cfd2)}),
  glass:mk(b=>{for(const x of[-1.5,0])b.box(x,0,.05,.07,3,.17,0xd5dce0);b.box(0,-.05,.04,3,.1,.12,0xb9c2c8)}),
  ac:mk(b=>{b.box(0,0,.3,.86,.62,.4,0xe3e2dc);b.geo(new T.CylinderGeometry(.24,.24,.03,16).rotateX(PI/2),-.1,.31,.505,0x3a3d40);b.geo(new T.TorusGeometry(.24,.018,5,18),-.1,.31,.52,0xf2f1ec);for(let i=0;i<4;i++)b.box(-.1,.13+i*.12,.52,.46,.012,.012,0xd9d8d2);b.box(0,-.05,.26,.9,.05,.5,0x6d7073);for(const s of[-1,1])b.box(s*.38,-.28,.12,.04,.26,.04,0x6d7073);b.box(.36,.5,.1,.05,.05,.3,0xd9d8d2)}),
  gril:mk(b=>{for(let i=0;i<9;i++)b.box(-.92+i*.23,.78,.17,.028,1.46,.028,0xb9bfc3);for(const y of[.8,1.5,2.22])b.box(0,y,.17,1.94,.035,.035,0xb9bfc3)}),
  pot:mk(b=>{for(let i=0;i<4;i++){b.geo(new T.CylinderGeometry(.11,.08,.17,8),-.6+i*.4,.86,.2,0xa8552f);b.geo(new T.SphereGeometry(1,7,6),-.6+i*.4,1.05,.2,[0x4f8a3f,0x6d9a4c,0xc24a6a,0x4f8a3f][i],.16,.17,.14)}}),
  pipe:mk(b=>{b.geo(new T.CylinderGeometry(.06,.06,1,7),0,.5,.1,0xffffff)}),clip:mk(b=>b.box(0,0,.08,.2,.06,.16,0x9aa1a5)),
  band:mk(b=>{b.box(0,0,.06,1,.16,.14,0xffffff);b.box(0,.16,.1,1,.07,.22,0xffffff)}),corn:mk(b=>{b.box(0,-.5,.12,1,.16,.26,0xffffff);b.box(0,-.34,.18,1,.34,.38,0xffffff);b.box(0,0,.12,1,.12,.26,0xe0dcd2)}),
  meter:mk(b=>{b.box(0,1,.12,.5,.7,.2,0xb9bfb8);b.box(0,1.1,.225,.36,.42,.02,0x55606a);b.box(0,1.7,.1,.05,2.4,.05,0x4b5156)}),
  frame:mk(b=>{b.box(0,3.02,.1,1,.1,.2,0x2a2826);b.box(0,.02,.09,1,.13,.18,0x6d675d)}),post:mk(b=>b.box(0,.05,.07,.1,3,.16,0x2f2c2a))},N={tile:2600,conc:1500,apt:2200,glass:3000,ac:520,gril:420,pot:260,pipe:420,clip:900,band:900,corn:340,meter:80,frame:260,post:700},I={},mt=M({vertexColors:true,roughness:.62,envMapIntensity:.7});
 for(const k in G){const m=I[k]=new T.InstancedMesh(G[k],mt,N[k]);m.setColorAt(0,cc.set(0xffffff));m.count=0;m.frustumCulled=false;m.castShadow=!['clip','gril'].includes(k);m.receiveShadow=true;scene.add(m)}
 const put=(k,f,u,y,c,sx=1,sy=1,o=0)=>{const m=I[k];if(m.count>=N[k])return;q.setFromAxisAngle(U,f.a);X.compose(v.set(f.x+f.tx*u+f.nx*o,f.y+y,f.z+f.tz*u+f.nz*o),q,s.set(sx,sy,1));m.setMatrixAt(m.count,X);m.setColorAt(m.count,c||cc.set(0xffffff));m.count++};
 const FR=[0xf4f4f2,0x2a2c2e,0x6b4a35,0xb9bfc3,0xf4f4f2].map(col),PC=[0xd9d5cb,0x8f979c,0xb9a48e].map(col),WH=col(0xffffff),st={g:I,x:1e9,z:1e9,on:true};
 st.step=()=>{scene.farM.visible=!indoor();scene.farM.position.set(cam.position.x,0,cam.position.z);const R=gfx.q>2?120:gfx.q>1?80:0,vis=R>0&&!indoor();for(const k in I)I[k].visible=vis;if(!vis){st.x=1e9;return}const cx=cam.position.x,cz=cam.position.z;if(hypot(cx-st.x,cz-st.z)<12)return;st.x=cx;st.z=cz;for(const k in I)I[k].count=0;const L=[],n=Math.ceil(R/CC2)+1,a0=floor(cx/CC2),b0=floor(cz/CC2);
  for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const l=cell.get(a0+a+','+(b0+b));if(l)for(const f of l){const mx=f.x+f.tx*f.w/2-cx,mz=f.z+f.tz*f.w/2-cz,d=hypot(mx,mz)-f.w/2;if(d>R||-(mx*f.nx+mz*f.nz)<-14)continue;if(f.ok==null){const X0=f.x+f.tx*f.w/2,Z0=f.z+f.tz*f.w/2;f.ok=[.2,.5,.8].filter(t=>occ[gi(f.x+f.tx*f.w*t+f.nx*2.3,f.z+f.tz*f.w*t+f.nz*2.3)]!=3).length>1||f.y>hgt(X0,Z0)+6}if(f.ok)L.push([d,f])}}
  L.sort((a,b)=>a[0]-b[0]);for(const[d,f]of L){const gl=f.k[0]=='g',nu=(Math.round(f.w/12)||1)*4,cw=f.w/nu,rows=floor(f.h/3+.01),h=hs2(f.x,f.z),fc=FR[floor(h*5)],sx=cw/3,top=min(rows,Math.ceil((R*.62)/3)),w=f.k=='brick'?'tile':gl?'glass':f.k,far=d>R*.55;
   if(gl){if(d<R*.75)for(let j=f.low?1:0;j<min(top,20);j++)for(let i=0;i<nu;i++)put('glass',f,(i+.5)*cw,j*3,null,sx);continue}
   for(let j=f.low&&f.shop?1:0;j<top;j++){for(let i=0;i<nu;i++){const u=(i+.5)*cw,y=j*3,r=hs2(f.x+i*3.1,f.z+j*7.7);put(w,f,u,y,fc,sx);if(far)continue;if(f.k!='apt'){if(r<.17)put('ac',f,u+.3*cw/3,y+.02,null);else if(r<.3&&j<=2&&w=='tile')put('gril',f,u,y,null,sx);else if(r>.95)put('pot',f,u,y,null)}else if(r<.12)put('ac',f,u,y-.1,null);else if(r>.9)put('pot',f,u,y,null)}
    if(j&&w!='apt'&&!far&&h<.62)put('band',f,f.w/2,j*3-.12,f.c,f.w)}
   if(w!='apt')put('corn',f,f.w/2,f.h,f.c,f.w+.5);if(!far){const pc=PC[floor(h*3)];for(const e of h<.5?[.16]:[.16,f.w-.16]){put('pipe',f,e,-2,pc,1,f.h+2);for(let y=1.4;y<f.h;y+=2.7)put('clip',f,e,y,null)}if(h>.72&&!f.shop&&f.low)put('meter',f,min(1,f.w*.12),0,null);
    if(f.shop){const n=f.shop;put('frame',f,f.w/2,.1,null,f.w);for(let i=0;i<=n;i++)put('post',f,f.w*i/n,.1,null)}}}
  for(const k in I){I[k].instanceMatrix.needsUpdate=true;if(I[k].instanceColor)I[k].instanceColor.needsUpdate=true}};// 나중에 지은 건물의 벽면을 넣고 뺀다
 st.add=(c,l)=>{c.fk=new Set();for(const f of l){const k=floor((f.x+f.tx*f.w/2)/CC2)+','+floor((f.z+f.tz*f.w/2)/CC2);if(!cell.has(k))cell.set(k,[]);cell.get(k).push(f);f.lt=c;c.fk.add(k)}if(hypot(c.x-st.x,c.z-st.z)<300)st.x=1e9};st.del=c=>{for(const k of c.fk)cell.set(k,cell.get(k).filter(f=>f.lt!==c))};return st})();
