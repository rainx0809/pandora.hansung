/* ───────── 고해상도 모형과 인스턴싱 ───────── */
// 같은 모형은 한 번의 그리기 호출로 묶어 그린다 (GPU instancing)
const POOL=new Map(),POOLS=[];
function pool(geo,mat,cap=48,shadow=true){let q=POOL.get(geo);if(!q){q=new Map();POOL.set(geo,q)}let p=q.get(mat);if(!p){p={geo,mat,cap,n:0,shadow};mkPool(p);q.set(mat,p);POOLS.push(p)}return p}
function mkPool(p){const o=p.mesh,m=new T.InstancedMesh(p.geo,p.mat,p.cap);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.castShadow=p.shadow;m.receiveShadow=p.shadow;if(p.mat.transparent)m.renderOrder=2;if(o){m.instanceMatrix.array.set(o.instanceMatrix.array);if(o.instanceColor){m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(p.cap*3),3);m.instanceColor.array.set(o.instanceColor.array)}scene.remove(o);o.dispose()}p.mesh=m;scene.add(m)}
function put3(p,mx,c){if(p.n>=p.cap){p.cap*=2;mkPool(p)}p.mesh.setMatrixAt(p.n,mx);if(c)p.mesh.setColorAt(p.n,c);p.n++}
const poolStart=()=>{for(const p of POOLS)p.n=0},poolEnd=()=>{for(const p of POOLS){p.mesh.count=p.n;p.mesh.visible=p.n>0;if(p.n){p.mesh.instanceMatrix.needsUpdate=true;if(p.mesh.instanceColor)p.mesh.instanceColor.needsUpdate=true}}};

// 물리 기반 재질 (PBR): 클리어코트 도장, 유리, 고무, 크롬, 옷감
const phys=(a,b)=>HQ?new T.MeshPhysicalMaterial({envMapIntensity:1,...a}):M(b||{color:a.color??0xffffff,vertexColors:!!a.vertexColors});
const flakeT=HQ?nrm(speck(256,'#808080',9000),.35):null,clothT=HQ?nrm(cv(128,128,g=>{g.fillStyle='#808080';g.fillRect(0,0,128,128);for(let y=0;y<32;y++)for(let x=0;x<32;x++){g.fillStyle=(x+y)%2?'#b8b8b8':'#4c4c4c';g.fillRect(x*4,y*4,3,3)}}),.9):null;if(flakeT)flakeT.repeat.set(9,9);if(clothT)clothT.repeat.set(9,9);
const boxT=cv(256,192,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,192);g.fillStyle='#c9291f';g.fillRect(0,0,256,192);g.fillStyle='#fff';g.fillRect(0,128,256,10);g.beginPath();[[46,28],[20,78],[38,78],[28,114],[62,62],[42,62],[58,28]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fillStyle='#ffd23c';g.fill();g.fillStyle='#fff';g.font="900 54px 'Black Han Sans','Noto Sans KR','Noto Sans CJK KR',sans-serif";g.textBaseline='middle';g.fillText('한성퀵',72,74);g.font="700 24px 'Noto Sans KR','Noto Sans CJK KR',sans-serif";g.fillText('24시간 전 지역 배달',22,162)});
const paintO={roughness:.36,metalness:.42,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.15};
const CM_={paint:phys({...paintO}),gdark:phys({color:0x18222a,roughness:.045,metalness:.55,envMapIntensity:1.5}),glass:phys({color:0x0d1519,roughness:.03,metalness:.1,envMapIntensity:1.25,transparent:true,opacity:.13,depthWrite:false},{color:0x20313a,transparent:true,opacity:.22,depthWrite:false}),liner:M({color:col(0x8a857b),roughness:.92,envMapIntensity:.5,emissive:col(0x1d1b18)}),sign:M({map:tex(boxT),roughness:.45}),dark:M({color:col(0x17191c),roughness:.55}),trim:M({vertexColors:true,roughness:.62}),chrome:M({vertexColors:true,roughness:.16,metalness:.95,envMapIntensity:1.4}),light:MAT.neon,vpaint:MAT.paint,tyre:M({vertexColors:true,roughness:.93}),rim:M({vertexColors:true,roughness:.24,metalness:.9,envMapIntensity:1.3}),cloth:M({vertexColors:true,roughness:.84,...(clothT?{normalMap:clothT,normalScale:new T.Vector2(.22,.22)}:{})})};
// 주인공과 주인공의 차는 opacity로 표시해 모션 블러에서 또렷하게 남긴다
const OWN={};for(const k in CM_)OWN[k]=CM_[k].transparent?CM_[k]:Object.assign(CM_[k].clone(),{opacity:.5});
const paintC=new Map(),paintFor=(c,own)=>{const k=c+(own?'o':'');if(!paintC.has(k)){const m=(own?OWN:CM_).paint.clone();m.color=col(c);paintC.set(k,m)}return paintC.get(k)};

/* 곡면 만들기: 단면을 이어 붙인다 */
const crv=p=>z=>{if(z<=p[0][0])return p[0][1];const n=p.length;if(z>=p[n-1][0])return p[n-1][1];let i=0;while(p[i+1][0]<z)i++;const[a,b]=[p[i],p[i+1]],d=b[0]-a[0],t=(z-a[0])/d,s=(b[1]-a[1])/d,pr=i?(a[1]-p[i-1][1])/(a[0]-p[i-1][0]):s,nx=i<n-2?(p[i+2][1]-b[1])/(p[i+2][0]-b[0]):s,ms=(u,v)=>u*v<=0?0:2*u*v/(u+v),m0=ms(pr,s)*d,m1=ms(s,nx)*d;return a[1]*(1+2*t)*(1-t)**2+m0*t*(1-t)**2+b[1]*t*t*(3-2*t)+m1*t*t*(t-1)};
const splinePts=(p,n)=>{const q=[p[0],...p,p[p.length-1]],o=[];for(let k=0;k<=n;k++){const f=k/n*(p.length-1),i=min(p.length-2,floor(f)),t=f-i,[a,b,c,d]=[q[i],q[i+1],q[i+2],q[i+3]];o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}return o};
class Shell{constructor(){this.p=[];this.c=[];this.ix={};this.n=null}
  grid(rows,cls){const s=this.p.length/3,m=rows[0].length;for(const r of rows)for(const v of r){this.p.push(...v);v[2]>0?this.c.push(1.9,1.8,1.55):this.c.push(1.7,.05,.03)}
    // 바깥을 보도록 방향을 정한다
    const R=rows.length>>1,K=m>>1,a=rows[R][K],b=rows[R+1>=rows.length?R-1:R+1][K],c=rows[R][K+1],sg=R+1>=rows.length?-1:1,u=b.map((x,i)=>(x-a[i])*sg),v=c.map((x,i)=>x-a[i]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],out=this.out,f=N[0]*(a[0]-out[0])+N[1]*(a[1]-out[1])+N[2]*(a[2]-out[2])<0;
    for(let i=0;i<rows.length-1;i++)for(let j=0;j<m-1;j++){const q=s+i*m+j,A=rows[i][j],D=rows[i+1][j+1],ks=cls((A[0]+D[0])/2,(A[1]+D[1])/2,(A[2]+D[2])/2,j);if(ks)ks.forEach((n,o)=>{const k=this.ix[n]||(this.ix[n]=[]);f==!o?k.push(q,q+1,q+m,q+1,q+m+1,q+m):k.push(q,q+m,q+1,q+1,q+m,q+m+1)})}}
  parts(sp){const P=new T.Float32BufferAttribute(this.p,3),C=new T.Float32BufferAttribute(this.c,3),U=new T.Float32BufferAttribute(new Float32Array(this.p.length/3*2).map((_,i)=>i%2?this.p[(i>>1)*3+1]:this.p[(i>>1)*3]+this.p[(i>>1)*3+2]),2),all=new T.BufferGeometry();all.setAttribute('position',P);all.setIndex([].concat(...Object.entries(this.ix).filter(e=>!e[0].includes('liner')).map(e=>e[1])));all.computeVertexNormals();const o=[],M={};for(const k in this.ix){const[a,m]=k.includes(':')?k.split(':'):['',k],q=sp?k:m;(M[q]||(M[q]={m,s:sp?a:'',i:[]})).i.push(...this.ix[k])}for(const e of Object.values(M)){const g=new T.BufferGeometry();g.setAttribute('position',P);g.setAttribute('normal',all.attributes.normal);g.setAttribute('uv',U);g.setAttribute('color',C);g.setIndex(e.i);o.push({m:e.m,s:e.s,g})}return o}}
/* 차종별 모양. 실제 차종의 비례를 따르되 이름, 엠블럼, 세부는 바꿨다. 길이는 z/h, 높이는 m
   fr, re: 앞과 뒤 얼굴. [안쪽, 바깥쪽, 아래, 위, 재질, 둥글기] 가로는 0~1(음수면 가운데 한 장), 세로는 램프 높이 기준 m
   bars: 그릴 살 [폭, 아래, 개수, 간격, 세로살이면 1] · sq: 작을수록 앞뒤가 각지다 · cl: 아래쪽 검은 몰딩 · br: 검은 지붕 · bk: 뒷좌석 위치 */
const BODY={
  // 쏘나타풍: 매끈한 지붕선, 앞을 가로지르는 가는 빛 띠
  sedan:{belt:[[-1,.82],[-.92,.95],[-.55,.98],[0,.94],[.4,.92],[.72,.85],[.93,.73],[1,.63]],roof:[[-.86,.96],[-.5,1.33],[-.16,1.46],[.1,1.45],[.33,1.26],[.6,.92]],A:.13,C:-.42,pil:[[-.03,.02]],g0:.86,gt:.64,y0:.24,sq:.5,bk:-.92,
    fr:[[-1,1,.018,.034,'light'],[-.62,.62,-.17,-.035,'dark',.2],[.66,1,-.13,-.03,'dark'],[.7,.95,-.1,-.055,'light']],re:[[-1,1,.03,.048,'light'],[.55,1,-.05,.03,'dark'],[.86,.98,-.06,.045,'light'],[.55,.98,-.02,0,'light']]},
  // 그랜저풍: 길고 각진 차체, 한 줄 램프, 넓은 그릴
  gran:{belt:[[-1,.88],[-.95,.98],[-.5,1],[0,.97],[.45,.96],[.8,.9],[.95,.8],[1,.7]],roof:[[-.76,.98],[-.5,1.38],[-.15,1.48],[.1,1.46],[.3,1.28],[.5,.95]],A:.12,C:-.46,pil:[[-.04,.01],[-.41,-.385]],g0:.87,gt:.66,y0:.24,sq:.42,bk:-.98,
    fr:[[-1,1,.02,.04,'light'],[-.74,.74,-.24,-.03,'dark',.1],[.78,1,-.21,-.06,'dark'],[.82,.96,-.18,-.09,'light']],bars:[1.05,-.21,7,.026],re:[[-1,1,.0,.026,'light'],[-.98,.98,-.16,-.1,'dark',.1]]},
  // 제네시스 G80풍: 방패 그릴과 두 줄 램프, 긴 보닛
  gen:{belt:[[-1,.82],[-.94,.94],[-.5,.98],[0,.95],[.45,.94],[.78,.88],[.95,.77],[1,.67]],roof:[[-.88,.95],[-.52,1.34],[-.18,1.46],[.05,1.45],[.25,1.27],[.47,.94]],A:.07,C:-.44,pil:[[-.08,-.03]],g0:.86,gt:.64,y0:.24,sq:.5,bk:-1,
    fr:[[-.47,.47,-.26,.055,'chrome',.5],[-.44,.44,-.245,.042,'dark',.5],[.5,1,.012,.03,'light'],[.5,1,-.036,-.018,'light'],[.55,.98,-.24,-.17,'dark']],bars:[.5,-.18,6,.036],re:[[.42,1,.03,.05,'light'],[.42,1,-.03,-.01,'light'],[-.8,.8,-.2,-.14,'dark',.1]]},
  // K5풍: 낮은 패스트백, 번개 모양 주간등, 점선 후미등
  k5:{belt:[[-1,.86],[-.94,.98],[-.55,.99],[0,.94],[.4,.92],[.72,.85],[.93,.74],[1,.64]],roof:[[-.92,.98],[-.55,1.28],[-.18,1.44],[.09,1.43],[.33,1.23],[.59,.92]],A:.12,C:-.44,pil:[[-.03,.02]],g0:.86,gt:.63,y0:.22,sq:.5,bk:-.92,
    fr:[[-.58,.58,-.055,.025,'dark',.1],[.54,1,-.055,.04,'dark'],[.58,.76,.005,.028,'light'],[.72,.8,-.035,.02,'light'],[.76,.98,-.045,-.022,'light'],[-.8,.8,-.24,-.13,'dark',.2]],bars:[.62,-.035,3,.02],re:[[-1,1,.0,.055,'dark',.1],...[-.78,-.6,-.42,-.24,-.06,.12,.3,.48,.66].map(x=>[x,x+.11,.018,.036,'light',.1,1]),[.86,1,-.03,.045,'light']]},
  // 대형 독일 세단풍: 크롬 세로 그릴
  boss:{belt:[[-1,.8],[-.94,.94],[-.5,.99],[0,.97],[.45,.96],[.78,.9],[.95,.79],[1,.68]],roof:[[-.78,.95],[-.5,1.36],[-.16,1.48],[.08,1.47],[.28,1.29],[.49,.95]],A:.1,C:-.46,pil:[[-.05,0]],g0:.87,gt:.65,y0:.24,sq:.46,bk:-.98,
    fr:[[-.52,.52,-.2,.05,'chrome',.35],[-.48,.48,-.18,.035,'dark',.35],[.58,1,-.045,.045,'dark'],[.62,.98,.012,.032,'light'],[.66,.8,-.035,.0,'light'],[-.9,.9,-.27,-.22,'dark',.1]],bars:[.6,-.15,4,.042],re:[[.4,1,-.035,.04,'dark'],[.44,.98,-.02,.028,'light'],[-.4,.4,.02,.032,'chrome',.1]]},
  // 모닝풍: 동글동글한 경차
  hatch:{belt:[[-1,.9],[-.93,1.0],[-.4,1.02],[.2,1],[.55,.97],[.85,.87],[1,.7]],roof:[[-.97,1.0],[-.84,1.42],[-.3,1.53],[.1,1.51],[.4,1.3],[.68,.98]],A:.13,C:-.78,pil:[[-.12,-.06],[-.72,-.6]],g0:.74,gt:.6,y0:.25,sq:.5,bk:-.78,
    fr:[[.5,1,-.055,.06,'dark',.5],[.56,.96,-.03,.045,'light',.5],[-.48,.48,-.02,.02,'dark',.2],[-.7,.7,-.25,-.1,'dark',.5]],re:[[.62,1,-.1,.08,'dark',.4],[.67,.97,-.08,.06,'light',.5]]},
  // 캐스퍼풍: 네모난 경형 SUV, 아래쪽 둥근 램프
  casp:{belt:[[-1,1.02],[-.96,1.1],[0,1.09],[.5,1.07],[.86,1.01],[1,.88]],roof:[[-.985,1.09],[-.93,1.54],[-.3,1.63],[.2,1.61],[.42,1.45],[.62,1.06]],A:.24,C:-.86,pil:[[-.1,-.04],[-.7,-.62]],g0:.75,gt:.61,y0:.3,sq:.32,cl:.17,rail:1,bk:-.78,
    fr:[[-.98,.98,-.21,-.04,'dark',.2],[.6,.94,-.2,-.05,'chrome',.5],[.64,.9,-.19,-.06,'light',.5],[.5,1,.02,.045,'light']],re:[[.62,.98,-.2,-.05,'dark',.5],[.67,.93,-.18,-.07,'light',.5],[-1,1,.0,.05,'dark',.1],[.3,.96,.015,.035,'light']]},
  // 싼타페풍: 상자 같은 차체, H 모양 램프
  suv:{belt:[[-1,1.1],[-.97,1.18],[0,1.16],[.5,1.14],[.88,1.08],[1,.93]],roof:[[-.985,1.17],[-.93,1.72],[-.3,1.82],[.1,1.8],[.32,1.58],[.54,1.13]],A:.13,C:-.84,pil:[[-.08,-.03],[-.62,-.55]],g0:.9,gt:.74,y0:.34,sq:.28,cl:.16,rail:1,bk:-.95,
    fr:[[-1,1,-.09,.06,'dark',.1],[.6,.68,-.075,.05,'light'],[.88,.96,-.075,.05,'light'],[.62,.94,-.022,.0,'light'],[-.5,.5,-.022,-.008,'light',.1],[-.86,.86,-.3,-.2,'dark',.15]],re:[[-1,1,-.36,-.24,'dark',.1],[.6,.68,-.35,-.25,'light'],[.88,.96,-.35,-.25,'light'],[.62,.94,-.31,-.29,'light'],[-.5,.5,-.305,-.295,'light',.1]]},
  // 테슬라풍: 그릴 없는 매끈한 앞, 유리 지붕
  ev:{belt:[[-1,.94],[-.94,1.05],[-.4,1.06],[.1,1.03],[.55,.96],[.85,.82],[1,.64]],roof:[[-.95,1.06],[-.62,1.41],[-.16,1.6],[.1,1.58],[.38,1.3],[.7,.93]],A:.14,C:-.5,pil:[[-.06,-.01]],g0:.88,gt:.65,y0:.26,sq:.52,br:1,bk:-.95,
    fr:[[.6,1,-.035,.04,'dark',.5],[.66,.97,-.015,.028,'light',.4],[-.75,.75,-.25,-.18,'dark',.3]],re:[[.5,1,-.045,.045,'dark',.4],[.54,.98,.012,.032,'light'],[.88,.98,-.035,.03,'light'],[-.85,.85,-.32,-.2,'dark',.2]]},
  // 아이오닉 5풍: 네모 점 램프
  ioniq:{belt:[[-1,.98],[-.96,1.05],[0,1.03],[.5,1],[.86,.92],[1,.78]],roof:[[-.94,1.05],[-.74,1.42],[-.26,1.58],[.12,1.56],[.38,1.32],[.67,.97]],A:.15,C:-.58,pil:[[-.07,-.02]],g0:.87,gt:.66,y0:.27,sq:.36,bk:-.95,
    fr:[[-1,1,-.055,.045,'dark',.1],[.62,.76,-.035,.028,'light',.05],[.81,.95,-.035,.028,'light',.05],[-.5,.5,.022,.032,'light',.1],[-.8,.8,-.27,-.18,'dark',.1]],re:[[-1,1,-.045,.045,'dark',.1],...[.1,.27,.44,.61,.78].map(x=>[x,x+.12,-.028,.026,'light',.05])]},
  // 미니풍: 동그란 눈, 검은 지붕
  mini:{belt:[[-1,.94],[-.95,1.01],[0,.99],[.5,.97],[.86,.91],[1,.78]],roof:[[-.97,1.0],[-.89,1.37],[-.2,1.43],[.16,1.41],[.31,1.29],[.48,.96]],A:.14,C:-.82,pil:[[-.16,-.12],[-.76,-.68]],g0:.8,gt:.66,y0:.23,sq:.42,br:1,cl:.12,bk:-.74,
    fr:[[.52,.98,-.13,.06,'chrome',.5],[.56,.94,-.115,.045,'light',.5],[-.46,.46,-.22,.01,'chrome',.45],[-.43,.43,-.205,-.005,'dark',.45]],bars:[.56,-.17,4,.036],re:[[.62,.98,-.12,.06,'chrome',.3],[.66,.94,-.105,.045,'light',.3]]},
  van:{belt:[[-1,1.05],[-.96,1.12],[0,1.12],[.5,1.1],[.72,1.06],[.9,.96],[1,.76]],roof:[[-.985,1.1],[-.93,1.86],[-.4,1.95],[.25,1.93],[.52,1.68],[.78,1.05]],A:.28,C:-.92,pil:[[.12,.17],[-.38,-.33]],g0:.93,gt:.8,y0:.28,sq:.4,bk:-.55, // 카니발풍
    fr:[[-.72,.72,-.18,.04,'dark',.1],[.72,1,-.2,.06,'dark'],[.76,.97,.02,.045,'light'],[.89,.97,-.17,.04,'light'],[-.85,.85,-.38,-.28,'dark',.15]],bars:[1.05,-.15,6,.034],re:[[-1,1,.01,.035,'light'],[.86,1,-.2,.03,'light']]},
  super:{fr:[[.5,1,-.012,.022,'light',.1],[.72,.8,-.06,.03,'light',.1],[.36,1,-.2,-.07,'dark',.3],[-.3,.3,-.2,-.13,'dark',.1]],re:[[.4,1,-.0,.022,'light',.1],[.62,.7,-.05,.05,'light',.1],[-.95,.95,-.3,-.1,'dark',.15]],belt:[[-1,.76],[-.9,.86],[-.5,.84],[0,.76],[.35,.73],[.62,.72],[.8,.64],[.94,.52],[1,.45]],roof:[[-.84,.83],[-.4,1.05],[-.08,1.13],[.12,1.09],[.38,.92],[.66,.71]],A:.05,C:-.25,pil:[[-.34,-.2]],g0:.8,gt:.52,y0:.16},
  bus:{belt:[[-1,1.18],[-.97,1.24],[.97,1.24],[1,1.16]],roof:[[-.995,1.22],[-.97,2.9],[-.9,3.08],[.9,3.08],[.965,2.9],[.992,1.22]],A:.93,C:-.95,pil:[-.72,-.42,-.12,.18,.48,.76].map(z=>[z-.012,z+.012]),g0:1.2,gt:1.15,y0:.34}};
Object.assign(BODY,{taxi:BODY.sedan,cop:BODY.sedan});
// 운전석만 이 방식으로 만들고 짐칸은 따로 붙이는 차 (L: 운전석 길이, oz: 앞뒤 위치, wz: 바퀴 위치)
const CAB={belt:[[-1,1.14],[0,1.13],[.5,1.1],[.88,1.0],[1,.86]],roof:[[-.99,1.12],[-.965,1.8],[-.8,1.97],[.05,1.98],[.4,1.88],[.93,1.02]],A:.36,C:-9,pil:[[-.66,-.58]],g0:.9,gt:.76,y0:.4,sq:.25,door:[-.58,.6],hip:.98,cab:1};
BODY.truck={...CAB,L:1.8,oz:1.7,wz:[-.1]};BODY.tow={...CAB,L:1.95,oz:2.02,wz:[-.16]};BODY.bus.door=[.768,.915];BODY.bus.hip=1.22;BODY.bus.sg=2.74;BODY.bus.sq=.25;
// BS: 버스 모양인 차, BL: 중앙차로 정류장에 서는 노선버스
const BS={bus:1,ebus:1,dbus:1,mbus:1,tbus:1,gbus:1},BL={bus:1,ebus:1,dbus:1};
const wheelZ=(t,L)=>BODY[t].wz||(BS[t]?[L*.327,-L*.288]:[L*.31,-L*.31]);
// 실내 배치: 문, 좌석, 운전대 위치. 모형과 사람 자세가 함께 쓴다
const cabC={};
function cabin(t){if(cabC[t])return cabC[t];const B=BODY[t];if(!B)return null;const s=SPEC[t],h=(B.L||s.L)/2,oz=B.oz||0,top=max(...B.roof.map(p=>p[1])),z0=B.roof[0][0]*h,z1=B.roof[B.roof.length-1][0]*h,wf=wheelZ(t,s.L)[0],d0=B.door?B.door[0]*h:t=='super'?B.pil[0][1]*h:(B.pil[0][0]+B.pil[0][1])/2*h,d1=B.door?B.door[1]*h:min(wf-.44,z1-.04),rec=t=='super'?.42:B.hip?.08:.2,hy=B.hip||top-.08-.865*cos(rec),hz=BS[t]?d0+.12:d0+.3,x=BS[t]?min(.72,s.w*.29):s.w*.215,fl=BS[t]?.72:min(B.y0+.09,hy-.11);
  const S=[[x,hy,hz],[-x,hy,hz]];const back=B.bk||0;if(back)S.push([x,hy+.02,back],[-x,hy+.02,back]);if(BS[t])S.length=1;
  return cabC[t]={h,oz,top,z0,z1,d0,d1,rec,hy,hz,x,fl,S,back,sw:[x,hy+.27,hz+.4]}}
// 모서리가 둥근 상자
const RB=(()=>{const mk=n=>{const g=new T.SphereGeometry(1,n,n*.75|0),p=g.attributes.position,f=v=>Math.sign(v)*abs(v)**.36;for(let i=0;i<p.count;i++)p.setXYZ(i,f(p.getX(i))*.5,f(p.getY(i))*.5,f(p.getZ(i))*.5);g.computeVertexNormals();return g};return mk(20)})();
function rb(b,x,y,z,w,h,d,hex,rx=0,ry=0){const g=RB.clone();g.scale(w,h,d);if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);b.geo(g,x,y,z,hex)}
function loft(t,hi){const B0=BODY[t],s=SPEC[t],K=cabin(t),h=K.h,hw=s.w/2,sh=new Shell(),bf=crv(B0.belt),belt=z=>bf(z/h),rf=crv(B0.roof),wz=wheelZ(t,s.L),big=BS[t],wr=big?.46:.34,R=wr*1.24,yw=big?.45:.34,NU=hi?18:6,k4=NU*4/6,jd=hi?2:0,{z0,z1,d0,d1}=K,cut=hi;sh.out=[0,.7,0];
  const BT={},bt=k=>BT[k]||(BT[k]=new Batch()),side=q=>q>0?'L:':'R:',inD=z=>z>d0&&z<d1;
  const W=z=>{const e=(abs(z)-(h-.5))/.7;return hw*(e>0?sqrt(1-e*e*(B0.sq||.85)):1)*(1-.035*(z/h)**2)};
  const low=z=>{let y=B0.y0+(B0.cab&&z<0?0:.1*ss(h-.5,h,abs(z)));for(const a of wz){const d=abs(z-a);if(d<R)y=max(y,yw+sqrt(R*R-d*d))}return y};
  const sec=z=>{const w=W(z),yb=belt(z),yl=min(low(z),yb-.09),d=yb-yl,flare=wz.some(a=>abs(z-a)<R*1.25)?.018:0;return splinePts([[w*.925+flare,yl],[w*.985+flare,yl+d*.3],[w,yl+d*.6],[w*.972,yb-.075],[w*.89,yb-.006],[w*.5,yb+.02],[0,yb+.028]],NU)};
  // 꼭 지나야 하는 선(문, 기둥, 유리 경계)을 지키며 z를 고른다
  const pick1=(want,key)=>{const k=[...new Set(key)].sort((a,b)=>a-b);return[...k,...want.filter(z=>k.every(q=>abs(q-z)>.014))].sort((a,b)=>a-b).filter((z,i,a)=>!i||z-a[i-1]>.004)};
  const zs=[];for(let i=1,n=hi?46:14;i<n;i++)zs.push(-h+2*h*i/n);for(const a of wz)for(let i=0,n=hi?14:5;i<=n;i++){const z=a+R*-cos(i/n*PI)*1.0001;if(abs(z)<h)zs.push(z)}if(hi)for(const e of[-1,1])for(let i=1;i<9;i++)zs.push(e*(h-i*.03));const Z=pick1(zs,cut?[-h,h,d0,d1,z0,z1]:[-h,h]);
  const ly=B0.cab?.74:bf(.97)-(big?.38:.05),ry=bf(-.97)-(big?.25:.12),mir=q=>[...q,...q.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];
  sh.grid(Z.map(z=>mir(sec(z)).map(p=>[p[0],p[1],z])),(x,y,z,j)=>{const i=j<NU?j:2*NU-1-j,cab=cut&&z>z0&&z<z1;if(cab&&i>=k4)return null;const k=y<B0.y0+(B0.cl||.07)?'dark':'paint';if(cut&&inD(z)&&i>=jd&&i<k4)return[side(x)+k,side(x)+'liner'];return cab?[k,'liner']:[k]});
  // 앞뒤 마감면
  for(const e of[1,-1]){const q=sec(e*h),yl=q[0][1],yt=q[NU][1],ym=(yl+yt)/2,nb=hi?12:4,ring=mir(q);for(let i=1;i<=nb;i++)ring.push([lerp(-q[0][0],q[0][0],i/nb),yl]);const nr=hi?22:6,rows=[],bl=B0.cab&&e<0?.01:.075;for(let i=0;i<=nr;i++){const k=1-i/nr;rows.push(ring.map(p=>[p[0]*k,ym+(p[1]-ym)*k,e*(h+bl*(1-k**3))]))}
    sh.grid(rows,()=>['paint']);if(B0.cab&&e<0)continue;
    // 램프와 그릴, 흡기구는 마감면을 따라 휘는 별도 조각
    const H=(yt-yl)/2,xw=q[0][0]*1.04,at=(x,y,o)=>{const k=min(1,(abs(x/xw)**5+abs((y-ym)/H)**5)**.2);return[x,y,e*(h+.075*(1-k**3)+o)]},patch=(x0,x1,y0,y1,kind,o=.008,rd=.35)=>{const a=hi?14:4,c=hi?8:3,R=[];for(let i=0;i<=c;i++){const r=[];for(let j=0;j<=a;j++){const u=j/a*2-1,v=i/c*2-1,m=sqrt(1-rd*v*v),n=sqrt(1-rd*u*u);r.push(at((x0+x1)/2+(x1-x0)/2*u*m,(y0+y1)/2+(y1-y0)/2*v*n,o))}R.push(r)}sh.grid(R,()=>[kind])};
    const L=e>0?ly:ry,FC=B0[e>0?'fr':'re'];if(FC){const xm=min(xw*.965,hw*.84);for(const[f0,f1,y0,y1,k,rd=.35,one]of FC)for(const g of f0<0||one?[1]:[1,-1]){const o={dark:.006,chrome:.004,light:.012}[k];patch(g>0?f0*xm:-f1*xm,g>0?f1*xm:-f0*xm,max(yl+.015,L+y0),L+y1,k,k=='dark'&&FC.some(q=>q[4]=='chrome'&&q[0]<=f0&&q[1]>=f1)?.008:o,rd)}continue}const sp=t=='super',lh=big?.12:sp?.045:B0.cab?.085:e>0?.07:.062;for(const g of[-1,1]){const a=hw*(e>0?.5:sp?.3:.46),b=min(xw*.965,hw*.84);patch(g>0?a-.02:-b-.02,g>0?b+.02:-a+.02,L-lh-.016,L+lh+.016,'dark',.005);patch(g>0?a:-b,g>0?b:-a,L-lh,L+lh,'light',.012)}
    if(e>0){patch(-hw*.42,hw*.42,ly-.055,ly+.05,'dark',.007,.1);patch(-hw*.6,hw*.6,yl+.03,yl+.15,'dark',.006,.15)}else patch(-hw*.66,hw*.66,yl+.02,yl+.11,'dark',.006,.12)}
  // 유리와 지붕. 단면을 창틀 아래, 옆 유리, 지붕 기둥, 지붕(앞뒤 유리) 네 띠로 나눈다
  const H=K.top-.95,TB=[0,.22,1.95,3.05,5],NB=hi?[1,6,3,8]:[1,2,1,2],TT=[0];NB.forEach((n,b)=>{for(let i=1;i<=n;i++)TT.push(lerp(TB[b],TB[b+1],i/n))});const NG=TT.length-1,bandE=[NB[0],NB[0]+NB[1],NB[0]+NB[1]+NB[2]],band=i=>i<bandE[0]?0:i<bandE[1]?1:i<bandE[2]?2:3;
  const gsec=z=>{const yb=belt(z)-.02,r=max(rf(z/h),yb+.02),d=r-yb,f=clamp(d/H,0,1),a=B0.g0*(big?1:min(1,W(z)/hw)),g=lerp(a*.96,B0.gt,f**.7),q=[[a,yb-.02],[lerp(a,g,.48),yb+d*.42],[lerp(a,g,.9),yb+d*.8],[g*.93,yb+d*.95],[g*.55,r+.008],[0,r+.018]],Q=[q[0],...q,q[5]];return TT.map(T0=>{const i=min(4,floor(T0)),u=T0-i,[A,B,C,D]=[Q[i],Q[i+1],Q[i+2],Q[i+3]];return[0,1].map(j=>.5*(2*B[j]+(C[j]-A[j])*u+(2*A[j]-5*B[j]+4*C[j]-D[j])*u*u+(3*B[j]-A[j]-3*C[j]+D[j])*u*u*u))})};
  let zq=B0.A*h;while(zq<z1&&(rf(zq/h)-belt(zq))/H>.34)zq+=.01;const zA=B0.A*h,zC=max(B0.C*h,z0),gl=hi?'glass':'gdark',want=[];for(let i=0,n=hi?40:12;i<=n;i++)want.push(lerp(z0,z1,i/n));for(const[a,b]of[[z0,min(z0+.5,zC+.1)],[max(zA-.05,z1-.5),z1]])for(let i=0,n=hi?12:4;i<=n;i++)want.push(lerp(a,b,i/n));
  const zr=lerp(z0,zC,.05),pl=B0.pil.flat().map(v=>v*h),GZ=pick1(want.filter(z=>z>=z0&&z<=z1),[z0,z1,zA,zq,...(zC>z0?[zC,zr]:[]),...(hi?[d0,d1,...pl]:[])]);
  sh.grid(GZ.map(z=>mir(gsec(z)).map(p=>[p[0],p[1],z])),(x,y,z,j)=>{const i=j<NG?j:2*NG-1-j,b=band(i),u=z/h;let k='paint';if(b==3){if(z>zA)k=gl;else if(z<zC&&z>zr)k=gl;else if(B0.br)k='gdark'}else if(b==1){if(z<zq&&z>zC+.02&&!(B0.cab&&z<pl[0]))k=hi&&B0.pil.some(p=>u>p[0]&&u<p[1])||!hi&&B0.pil.some(p=>abs(u-(p[0]+p[1])/2)<.03)?'dark':gl}else if(!b)k='dark';const g=k==gl;if(cut&&b<2&&inD(z))return g?[side(x)+k]:[side(x)+k,side(x)+'liner'];return g||!cut?[k]:[k,'liner']});
  // 세부 부품
  const b=bt('trim'),c=bt('chrome'),l=bt('light'),dk=0x15171a,sx=(z,y)=>{const q=sec(z);for(let i=1;i<q.length;i++)if(q[i][1]>=y)return lerp(q[i-1][0],q[i][0],(y-q[i-1][1])/(q[i][1]-q[i-1][1]||1));return q[0][0]};
  b.box(0,B0.y0-.03,0,s.w*.8,.12,2*h*.93,dk);for(const a of wz){const r=min(R*.97,belt(a)-.035-yw),cyl=new T.CylinderGeometry(r,r,s.w*.86,hi?20:8,1,true);cyl.rotateZ(PI/2);b.geo(cyl,0,yw,a,0x0b0c0d)}
  c.box(0,ly-.24,h+.085,.52,.115,.02,0xe9ebec);if(!B0.cab)c.box(0,ry-.2,-h-.085,.52,.115,.02,0xe9ebec);
  // 문을 가로지르는 띠는 문과 함께 움직이도록 끊어 붙인다
  const strip=(a,e,yf,hex,k,o=.006)=>{const zz=pick1(Array.from({length:hi?25:9},(_,i)=>lerp(a,e,i/(hi?24:8))),[a,e,...(cut?[d0,d1].filter(z=>z>a&&z<e):[])]);for(const q of[-1,1])for(let i=0;i<zz.length-1;i++){const A=zz[i],E=zz[i+1],m=(A+E)/2,[y0,y1]=yf(A),[y2,y3]=yf(E);bt((cut&&inD(m)?side(q):'')+k).poly([[q*(sx(A,y0)+o),y0,A],[q*(sx(E,y2)+o),y2,E],[q*(sx(E,y3)+o),y3,E],[q*(sx(A,y1)+o),y1,A]],[q,0,0],col(hex))}};
  if(hi){for(const q of[-1,1]){const D=bt(side(q)+'trim'),DC=bt(side(q)+'chrome'),mz=big?h-.05:min(d1-.1,zq-.02),my=belt(mz)+.1;
      if(big)b.geo(SPH,q*1.38,2.35,mz,dk,.09,.24,.08);else{rb(D,q*(hw+.11),my,mz,.2,.13,.11,B0.cab?dk:0x1b1d21);DC.box(q*(hw+.11),my-.045,mz-.058,.16,.09,.006,0xdfe6ea);D.box(q*(hw-.02),my-.05,mz,.16,.03,.05,dk)}
      const seam=(Z0,ya)=>{let p=null;for(let i=0;i<=12;i++){const y=lerp(ya,belt(Z0)-.02,i/12),x=sx(Z0,y)+.0025;if(p)b.poly([[q*p[0],p[1],Z0-.005],[q*p[0],p[1],Z0+.005],[q*x,y,Z0+.005],[q*x,y,Z0-.005]],[q,0,0],col(0x08090a));p=[x,y]}};seam(d0,sec(d0)[jd][1]);seam(d1,sec(d1)[jd][1]);if(K.back&&t!='van'){const e=max(-.44*h,-1.0);seam(e,low(e)+.05)}
      const hz=d0+.17,hd=(Z0,k)=>{const y=belt(Z0)-.15;rb(bt(k),q*(sx(Z0,y)+.014),y,Z0,.03,.03,.2,t=='super'?dk:0xd3d8db)};hd(hz,side(q)+'chrome');if(K.back&&t!='van')hd(max(-.44*h,-1)+.17,'chrome')}
    if(!big&&!B0.cab)strip(max(-.62*h,z0),min(zA+.1,z1),z=>[belt(z)-.03,belt(z)-.012],0xd5dadd,'chrome',.004);
    if(B0.bars){const[w,y,n,st]=B0.bars;for(let i=0;i<n;i++)c.box(0,ly+y+i*st,h+.074,hw*w,.007,.02,0x8f979c)}else if(!B0.fr)for(let i=0;i<5;i++)c.box(0,ly-.045+i*.022,h+.072,hw*.8,.006,.02,0x8f979c);if(B0.rail)for(const q of[-1,1])for(let i=0;i<10;i++){const a=lerp(-.78,.06,i/10)*h,e=lerp(-.78,.06,(i+1)/10)*h,y0=rf(a/h)-.005,y1=rf(e/h)-.005,x=B0.gt-.1;c.poly([[q*x-.02,y0+.05,a],[q*x+.02,y0+.05,a],[q*x+.02,y1+.05,e],[q*x-.02,y1+.05,e]],[0,1,0],col(0xb9c0c4));for(const r of[-1,1])c.poly([[q*x+r*.02,y0+.02,a],[q*x+r*.02,y1+.02,e],[q*x+r*.02,y1+.05,e],[q*x+r*.02,y0+.05,a]],[r,0,0],col(0x9aa1a5));if(i%4==0)c.box(q*x,y0-.03,a,.04,.07,.06,0x8f979c)}for(const q of[-1,1]){b.box(q*.26,belt(z1)+.035,z1-.06,.5,.012,.02,dk,q*.25);if(!B0.cab)c.geo(CYL,q*hw*.55,B0.y0+.11,-h+.0,0x9aa1a5,.038,.12,.038)}b.box(0,B0.y0+.1,h-.02,hw*1.2,.03,.1,dk);
    interior(t,K,bt,{sec,gsec,belt,low,jd,k4,bandE,hw,W})}
  const top=K.top;
  if(t=='taxi'){rb(l,0,top+.1,-.1,.72,.17,.24,0xffe07a);b.box(0,top,-.1,.8,.04,.3,dk)}
  if(t=='cop'){strip(-h*.8,h*.72,()=>[.56,.76],0x1f4fc4,'trim');b.box(0,top+.02,-.1,1.25,.05,.3,dk)}
  if(t=='k5'){b.box(0,top+.01,-.75,.03,.42,.03,dk);strip(d0-.75,d0-.05,()=>[.52,.72],0x8d8478,'trim',.004)}
  if(t=='super'){b.box(0,1.02,-h+.2,s.w*.94,.035,.34,dk);for(const q of[-1,1]){b.box(q*.72,.84,-h+.24,.05,.2,.16,dk);rb(b,q*(hw-.03),.5,-.72,.09,.24,.42,dk)}}
  if(big){l.box(0,B0.sg,h+.0,1.7,.26,.06,0xd2f34c);if(t!='ebus')rb(b,0,top+.12,-h*.29,1.7,.28,h*.58,0xd8d5cd);strip(-h*.93,h*.93,()=>[1.05,1.13],0xffffff,'trim')}
  // 짐칸
  if(B0.cab){const X=-K.oz,P=bt('paint');b.box(0,.5,X-1,s.w*.55,.16,t=='tow'?4:3.5,0x33373b);if(MORE[t]);else if(t=='truck'){b.box(0,.66,X-.9,s.w,.08,3.4,0x6b6f73);for(let i=0;i<9;i++)b.box(0,.74,X-2.45+i*.38,s.w-.1,.012,.05,0x4c5054);for(const q of[-1,1]){P.box(q*(hw-.025),.72,X-.9,.05,.42,3.4,0xffffff);for(let i=0;i<5;i++)c.box(q*(hw+.006),.7,X-2.5+i*.8,.02,.44,.05,0x9aa1a5);b.box(q*(hw-.12),.36,X-1.5,.3,.02,1.1,0x26292c);l.box(q*.72,.5,X-2.6,.3,.12,.04,0xff2a1c)}P.box(0,.72,X-2.57,s.w,.42,.05,0xffffff);P.box(0,.72,X+.78,s.w,.62,.05,0xffffff);c.box(0,.52,X-2.61,.5,.12,.02,0xe9ebec);
      for(let i=0;i<6;i++){const q=i%2?.42:-.42,z=X-2.1+(i>>1)*.8,H0=[.6,.45,.7,.55,.62,.4][i],C=[0xb98a52,0xc79a60,0xa87c48][i%3];b.box(q,.76,z,.76,H0,.7,C);b.box(q,.76+H0-.004,z,.07,.008,.68,0xd8c9a0)}}
    else{P.box(0,.62,X-1.0,s.w*.96,.34,3.7,0xffffff);b.box(0,.96,X-1,s.w*.9,.02,3.6,0x55595d);b.prism([[X-1.4,.95],[X-.9,.95],[X-2.7,2.5],[X-2.9,2.38]],.42,0xd6432f);for(const q of[-1,1]){b.prism([[X-2.4,.95],[X-2.2,.95],[X-1.95,1.75],[X-2.1,1.75]],.08,0x2b2e31,0,q*.3);c.geo(CYL,q*.55,1.3,X+.55,0xb9c0c4,.09,.36,.09);rb(l,q*.5,2.08,.1,.5,.17,.28,0xffa524);b.box(q*(hw-.03),.5,X-1,.02,.1,3.6,0xf2f0ea);l.box(q*.75,.66,X-2.88,.26,.12,.04,0xff2a1c)}b.box(0,1,X-2.85,.05,1.4,.05,0x222222);rb(b,0,.98,X-2.88,.16,.2,.1,0xe0b040);rb(b,0,.62,X-2.95,1.6,.14,.2,0x222222);b.box(0,2,.1,1.5,.03,.32,dk)}}
  {const x=MORE[t]&&MORE[t].X;if(x){K.wz0=wz[0];EXT[x]({b,c,l,P:bt('paint'),K,h,w:hw,X:-K.oz,t:top,ly,rib:([p,q],k=0x15171a)=>strip(-h*.93,h*.4,()=>[p,q],k,'trim',.005)})}}
  // 문을 나눈 묶음과 합친 묶음. 문이 닫힌 차는 합친 것으로 한 번에 그린다
  if(K.oz){for(let i=2;i<sh.p.length;i+=3)sh.p[i]+=K.oz;for(const k in BT){const p=BT[k].p;for(let i=2;i<p.length;i+=3)p[i]+=K.oz}}
  const out=sp=>{const M={};for(const k in BT){const[a,m]=k.includes(':')?k.split(':'):['',k],q=sp?k:m,g=M[q]||(M[q]={m,s:sp?a:'',b:new Batch()}),o=g.b.p.length/3;for(const f of['p','n','u','c'])for(const v of BT[k][f])g.b[f].push(v);for(const i of BT[k].i)g.b.i.push(i+o)}return[...sh.parts(sp),...Object.values(M).filter(g=>g.b.i.length).map(g=>({m:g.m,s:g.s,g:g.b.build()}))]};
  return hi?{1:out(0),2:out(1)}:{0:out(0)}}
/* 실내: 바닥, 앞 패널, 계기판, 운전대, 좌석, 문 안쪽 */
const INT={taxi:[0x6b5a48,0x2a2724],super:[0x8e1f1c,0x16161a],boss:[0x3a1512,0x121214],van:[0x4b5058,0x24272b],bus:[0x2f6f8a,0x4a4e54],cop:[0x24272d,0x1b1d21],truck:[0x4d4a45,0x2b2d30],tow:[0x4d4a45,0x2b2d30],k5:[0x8a8378,0x3a3734],gran:[0x7a5a40,0x2a2522],gen:[0x8a4a2c,0x201d1c],ev:[0xe6e4df,0x1c1d20],ioniq:[0xb9b8b2,0x44474c],mini:[0x3a2a22,0x1c1a1a],casp:[0x6a6f5a,0x2c2f2c]};
function interior(t,K,bt,G){const[sc,dc]=INT[t]||[0x5a5550,0x26282c],b=bt('trim'),c=bt('chrome'),l=bt('light'),{h,z0,z1,d0,d1,hy,hz,x,fl,S,back,sw,rec}=K,w=G.hw*1.7,car=0x1e2023,big=BS[t],zR=z0+(big?.1:.02),dz=hz+.56;
  b.box(0,fl-.03,(zR+z1)/2,w,.03,z1-zR,car);b.poly([[-w/2,fl,z1-.12],[w/2,fl,z1-.12],[w/2,G.belt(z1),z1],[-w/2,G.belt(z1),z1]],[0,0,-1],col(car));b.poly([[-w/2,fl,zR],[w/2,fl,zR],[w/2,G.belt(zR)-.02,zR],[-w/2,G.belt(zR)-.02,zR]],[0,0,1],col(dc));
  // 앞 패널
  const dy=min(G.belt(dz)+.0,hy+.4),dw=min(w,G.W(min(z1,h-.1))*1.72);b.prism([[dz+.02,dy-.2],[dz-.03,dy-.1],[dz+.04,dy],[z1-.02,G.belt(z1)-.01],[z1-.02,fl],[dz+.22,fl]],dw,dc);b.box(0,dy-.1,dz-.035,dw*.94,.014,.02,0x9aa1a5);
  rb(b,x,dy+.035,dz+.08,.36,.11,.2,dc);l.box(x,dy-.012,dz-.026,.27,.07,.006,0x15414c);for(const q of[-1,1]){const g=new T.TorusGeometry(.03,.004,5,18);l.geo(g,x+q*.07,dy+.024,dz-.03,0xbfe9ff);l.box(x+q*.07,dy+.02,dz-.033,.005,.028,.004,0xff5a2a,0)}
  if(!big){rb(b,0,dy-.02,dz-.03,.27,.17,.04,0x0c0d0f);l.box(0,dy-.085,dz-.056,.23,.13,.006,0x1d5f86);l.box(-.04,dy-.05,dz-.061,.08,.05,.003,0x7fd0e8);l.box(.07,dy-.06,dz-.061,.04,.07,.003,0xe8b24a);for(const q of[-1,1])rb(b,q*dw*.43,dy-.06,dz-.03,.1,.07,.03,0x0c0d0f);
    if(!BODY[t].cab||1){rb(b,0,fl+.12,hz+.1,.2,.26,.95,dc);c.geo(CYL,0,fl+.31,hz+.34,0xb9bec2,.008,.07,.008);rb(b,0,fl+.4,hz+.34,.05,.07,.05,0x101113)}}
  // 운전대
  const tl=big?1.1:.42,wh=new T.TorusGeometry(big?.23:.175,.015,8,28);wh.rotateX(tl-0);b.geo(wh,...sw,0x141518);const hub=RB.clone();hub.scale(.13,.1,.05);hub.rotateX(tl);b.geo(hub,...sw,0x1b1c20);for(const a of[0,PI,PI*1.5]){const g=new T.BoxGeometry(.13,.028,.014);g.translate(.1,0,0);g.rotateZ(a);g.rotateX(tl);b.geo(g,...sw,0x33363b)}const cl=new T.CylinderGeometry(.03,.035,.3,10);cl.rotateX(PI/2+tl*.6);b.geo(cl,sw[0],sw[1]-.05,sw[2]+.15,0x141518);
  // 좌석
  const seat=(X,Y,Z,W=.5,r=rec)=>{rb(b,X,Y-.09,Z+.13,W,.15,.54,sc,-.08);for(const q of[-1,1]){rb(b,X+q*W*.43,Y-.06,Z+.13,.09,.15,.48,dc,-.08);rb(b,X+q*W*.42,Y+.26-.0,Z-.16-r*.3,.09,.5,.16,dc,-r)}rb(b,X,Y+.24,Z-.18-r*.28,W*.92,.62,.13,sc,-r);rb(b,X,Y+.63,Z-.2-r*.7,.25,.17,.1,sc,-r);for(const q of[-1,1])c.geo(CYL,X+q*.05,Y+.53,Z-.195-r*.6,0x9aa1a5,.006,.05,.006);b.box(X,fl,Z+.1,W*.8,max(.02,Y-.16-fl),.4,car)};
  seat(x,hy,hz);if(big){for(let i=0;i<14;i++){const z=d0-.9-i*.78;if(z<z0+.5)break;if(abs(z+h*.577)<.6)continue;for(const q of[-1,1]){if(q<0&&i>3&&i<6)continue;seat(q*w*.184,BODY[t].sy||1.2,z,.78,.12)}}for(const q of[-1,1])for(const z of[.68*h,.23*h,-.23*h,-.69*h])l&&c.geo(CYL,q*.36,1.85,z,0xe8b23a,.018,1.1,.018)}
  else seat(-x,hy,hz);if(back){const W=w*.86;rb(b,0,hy-.08,back+.12,W,.16,.56,sc,-.06);rb(b,0,hy+.22,back-.2,W,.6,.15,sc,-.24);for(const q of[-1,0,1])rb(b,q*x*1.05,hy+.57,back-.31,.24,.14,.09,sc,-.24);if(back-.3>z0+.2)b.box(0,G.belt(z0)-.05,(back-.34+z0)/2,w*.9,.03,back-.34-z0,dc)}
  if(!big){rb(b,0,K.top-.13,min(BODY[t].A*h+.05,z1-.35),.24,.065,.03,0x0f1012);c.box(0,K.top-.158,min(BODY[t].A*h+.05,z1-.35)-.017,.21,.05,.003,0xdfe6ea)}
  // 문 안쪽과 문틀
  const at=(z,i,q,o)=>{const p=G.sec(z)[i];return[q*(p[0]-o),p[1],z]},zz=[0,.25,.5,.75,1].map(f=>lerp(d0,d1,f)),T0=.075;
  for(const q of[-1,1]){const D=bt((q>0?'L:':'R:')+'trim'),DC=bt((q>0?'L:':'R:')+'chrome'),k1=col(dc),k2=col(sc),k0=col(car);
    for(let a=0;a<4;a++)for(let i=G.jd;i<G.k4;i++)D.poly([at(zz[a],i,q,T0),at(zz[a+1],i,q,T0),at(zz[a+1],i+1,q,T0),at(zz[a],i+1,q,T0)],[-q,0,0],i>G.k4*.45&&i<G.k4*.75?k2:k1);
    for(const[z,n]of[[d0,-1],[d1,1]]){for(let i=G.jd;i<G.k4;i++){const v=[at(z,i,q,0),at(z,i,q,T0),at(z,i+1,q,T0),at(z,i+1,q,0)];D.poly(v,[0,0,n],k1);b.poly(v,[0,0,-n],k0)}const g=G.gsec(z);for(let i=0;i<G.bandE[1];i++){const v=[[q*g[i][0],g[i][1],z],[q*(g[i][0]-.05),g[i][1],z],[q*(g[i+1][0]-.05),g[i+1][1],z],[q*g[i+1][0],g[i+1][1],z]];b.poly(v,[0,0,-n],k0)}}
    for(let a=0;a<4;a++){for(const[i,n]of[[G.jd,-1],[G.k4,1]]){const v=[at(zz[a],i,q,0),at(zz[a+1],i,q,0),at(zz[a+1],i,q,T0),at(zz[a],i,q,T0)];D.poly(v,[0,n,0],k1);if(n<0)b.poly([at(zz[a],i,q,-.002),at(zz[a+1],i,q,-.002),at(zz[a+1],i,q,.16),at(zz[a],i,q,.16)],[0,1,0],k0)}}
    const zm=lerp(d0,d1,.4),p=G.sec(zm)[floor(G.k4*.6)];rb(D,q*(p[0]-.12),p[1]-.02,zm,.09,.06,.42,dc);rb(DC,q*(p[0]-.09),p[1]+.09,zm+.2,.02,.03,.11,0xd3d8db)}}
const partC={};
// mode 0: 멀리 있는 차, 1: 가까운 차, 2: 문을 따로 움직이는 차
function carParts(t,c,hi){if(BODY[t]){const k=t+(hi?1:0),o=partC[k]||(partC[k]=loft(t,hi?1:0));return o[hi]}if(SPEC[t].rk){const k=t+(hi?1:0);return partC[k]||(partC[k]=t=='kick'?kickParts(hi):bikeParts(t,hi?1:0))}const k=t+c;return partC[k]||(partC[k]=carGeo(t,c).map((g,i)=>({m:i?'light':'vpaint',s:'',g})))}
// 바퀴: 타이어 단면을 돌리고 휠 살, 디스크, 볼트를 붙인다
function wheelGeo(hi){const n=hi?40:14,lat=(p,k)=>{const g=new T.LatheGeometry(p.map(v=>new T.Vector2(...v)),n);g.rotateZ(PI/2);return g},t=new Batch(),r=new Batch();t.geo(lat([[.225,-.105],[.27,-.122],[.318,-.115],[.336,-.09],[.341,-.04],[.341,.04],[.336,.09],[.318,.115],[.27,.122],[.225,.105]]),0,0,0,0x1a1a1c);
  if(hi)for(let i=0;i<40;i++){const a=i/40*6.2832;t.box(0,cos(a)*.336-.004,sin(a)*.336,.19,.012,.018,0x101012)}
  r.geo(lat([[.225,-.1],[.232,-.09],[.215,-.06],[.205,.06],[.232,.09],[.225,.1]]),0,0,0,0xc7ccd0);r.geo(new T.CylinderGeometry(.15,.15,.03,n).rotateZ(PI/2),0,0,0,0x6f7579);for(const q of[-1,1]){r.geo(new T.CylinderGeometry(.055,.06,.03,n).rotateZ(PI/2),q*.075,0,0,0xd9dde0);const N=hi?10:5;for(let i=0;i<N;i++){const a=i/N*6.2832,S=sin(a),K=cos(a),w=hi?.02:.035;const v=(d,s,x)=>[q*x,K*d-S*s,S*d+K*s];r.poly([v(.04,-w*1.5,.088),v(.04,w*1.5,.088),v(.212,w,.094),v(.212,-w,.094)],[q,0,0],col(0xd4d9dc));for(const e of[-1,1])r.poly([v(.04,e*w*1.5,.088),v(.212,e*w,.094),v(.212,e*w,.055),v(.04,e*w*1.5,.055)],[0,-S*e,K*e],col(0x9da3a7))}}return[t.build(),r.build()]}
const WHG=[wheelGeo(1),wheelGeo(0)];
// 내 차나 찌그러진 차는 따로 그린다
const noSh=m=>m=='light'||m=='glass'||m=='liner';
function dropSolo(c){if(!c.solo)return;for(const m of c.solo.ms)m.parent.remove(m);c.solo=null}
function setSolo(c,own){if(c.solo&&c.solo.own===own&&c.solo.dg===c.dgs)return;dropSolo(c);const K=own?OWN:CM_,ms=[],add=(o,g,mt,sh)=>{const m=new T.Mesh(g,mt);m.castShadow=sh;m.receiveShadow=true;if(mt.transparent)m.renderOrder=2;o.add(m);ms.push(m)};
  carParts(c.t,c.col,2).forEach((p,i)=>add(p.s=='st'?c.steer:p.s?c.dr[p.s]:c.body,c.dgs?c.dgs[i]:p.g,p.m=='paint'?paintFor(c.col,own):K[p.m],!noSh(p.m)));if(own)for(const w of c.wh)(c.bike?BWH[c.t]:WHG)[0].forEach((q,i)=>add(w,q,OWN[i?'rim':'tyre'],true));c.solo={own,dg:c.dgs,ms}}
const colC=new Map(),colOf=c=>{if(!colC.has(c))colC.set(c,col(c));return colC.get(c)},LODD=HQ?56:32; // 이 거리 안의 차는 실내와 투명한 유리까지 그린다
// 화면 밖의 차와 사람은 그리지 않는다. 가까운 것은 그림자가 보이므로 남긴다
const frM=new T.Matrix4(),frF=new T.Frustum(),frS=new T.Sphere();const inEye=(x,y,z,r,n)=>{const d=hypot(x-cam.position.x,z-cam.position.z);if(d<n)return true;frS.center.set(x,y,z);frS.radius=r;return frF.intersectsSphere(frS)};
function syncInst(){cam.updateMatrixWorld();frM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);frF.setFromProjectionMatrix(frM);poolStart();skinStart();for(const c of cars){const own=c===P.car;if(own||c.dgs||c.da>.002)setSolo(c,own);else if(c.solo)dropSolo(c);if(!c.g.visible)continue;if(!own&&!inEye(c.x,c.y+1,c.z,c.s.L*.7+1,26))continue;c.g.updateMatrixWorld(true);const d=hypot(c.x-cam.position.x,c.z-cam.position.z),hi=d<LODD?1:0;if(!c.solo)for(const p of carParts(c.t,c.col,hi))put3(pool(p.g,CM_[p.m],24,!noSh(p.m)),(p.s=='st'?c.steer:c.body).matrixWorld,p.m=='paint'?colOf(c.col):null);if(!own&&d<260)for(const w of c.wh)(c.bike?BWH[c.t]:WHG)[hi?0:1].forEach((g,i)=>put3(pool(g,CM_[i?'rim':'tyre'],180),w.matrixWorld));if(c.rider&&d<130)putBody(c.rider);if(c.rider2&&d<130)putBody(c.rider2);if(c.npc)putBody(c.npc)}
  for(const p of peds)if(p.b.g.visible)putBody(p.b);for(const b of XB)if(b.g.visible)putBody(b);poolEnd()}
function skinPut(b,d){skinShow(b,d);if(b.helOn){b.g.updateMatrixWorld(true);put3(pool(HELM,CM_.vpaint,8),b.hp.matrixWorld)}}
function putBody(b){const q=b.g.parent===scene?b.g.position:null;if(q){if(!inEye(q.x,q.y+1,q.z,1.4,16))return;const d=hypot(q.x-cam.position.x,q.z-cam.position.z);if(d>(touch?90:150))return;if(b.sk)return skinPut(b,d);if(d>(touch?20:34)&&!b.helOn&&abs(b.i.rotation.x)<.25&&abs(b.lL.rotation.x)<.9&&b.kL.rotation.x<1.1){b.g.updateMatrixWorld(true);const s=b.lL.rotation.x;put3(pool(farGeo(b.look)[s>.14?0:s<-.14?2:1],CM_.cloth,24),b.i.matrixWorld);return}}if(b.sk){b.g.getWorldPosition(putBody.v);return skinPut(b,putBody.v.distanceTo(cam.position))}b.g.updateMatrixWorld(true);for(const[n,g]of b.li)put3(pool(g,CM_.cloth,24),n.matrixWorld);if(b.helOn)put3(pool(HELM,CM_.vpaint,8),b.b.matrixWorld)}
putBody.v=new T.Vector3();
/* 풀잎: 주인공 둘레의 녹지에만 심고 바람에 흔든다 */
let grass=null,gx0=1e9,gz0=1e9;const windU={value:0},GN=HQ?7500:0;
function wind(m,k){m.onBeforeCompile=s=>{s.uniforms.wt=windU;s.vertexShader='uniform float wt;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat wp=wt*1.7+instanceMatrix[3].x*.35+instanceMatrix[3].z*.27;transformed.xz+=vec2(sin(wp)+.4*sin(wp*2.7),cos(wp*.8))*${k};\n#endif`);if(m.leaf)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;').replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.directSpecular*=.06;reflectedLight.indirectSpecular*=.3;')};m.customProgramCacheKey=()=>'wind'+k+!!m.leaf;return m}
if(GN){const b=new Batch(),A=[0x3f5f24,0x86a84a].map(col);for(let i=0;i<5;i++){const a=i*1.26,x=cos(a)*.13,z=sin(a)*.13,w=.022,h=.2+.09*(i%3),dx=cos(a+1)*.09,dz=sin(a+1)*.09,s=b.p.length/3;for(const[u,y,q]of[[-w,0,0],[w,0,0],[w*.7,h*.55,.4],[-w*.7,h*.55,.4],[0,h,1]]){b.p.push(x+u*cos(a+1.5)+dx*q,y,z+u*sin(a+1.5)+dz*q);b.n.push(0,1,0);b.u.push(0,0);const k=A[0].clone().lerp(A[1],q);b.c.push(k.r,k.g,k.b)}b.i.push(s,s+1,s+2,s,s+2,s+3,s+3,s+2,s+4)}
  const m=wind(M({vertexColors:true,roughness:.9,side:T.DoubleSide,envMapIntensity:.3}),'.05*transformed.y*4.');m.leaf=1;grass=new T.InstancedMesh(b.build(),m,GN);grass.frustumCulled=false;grass.receiveShadow=true;scene.add(grass)}
const isGreen=(x,z)=>{if(SP.sev&&abs(x-SP.sev.p[0])<50&&z-SP.sev.p[1]>-20&&z-SP.sev.p[1]<12)return false;const q=gi(x,z);if(GK[q]||occ[q]&&occ[q]!=4)return false;const y=GY[q];if(y<.7)return false;return occ[q]==4||dRiv(x,z)<104&&y<3.2||y>13||dis(x,z)=='a'};
function grassStep(dt){windU.value+=dt;if(!grass)return;grass.visible=gfx.q>0;if(!grass.visible||hypot(P.x-gx0,P.z-gz0)<7)return;gx0=P.x;gz0=P.z;let n=0;const X=new T.Matrix4(),q=new T.Quaternion(),U=new T.Vector3(0,1,0),v=new T.Vector3(),s=new T.Vector3(),R=gfx.q>1?40:26,st=.82,k=new T.Color();for(let i=Math.ceil((P.x-R)/st);i*st<P.x+R&&n<GN;i++)for(let j=Math.ceil((P.z-R)/st);j*st<P.z+R&&n<GN;j++){const a=hs2(i,j),x=(i+a-.5)*st,z=(j+hs2(j,i)-.5)*st;if((x-P.x)**2+(z-P.z)**2>R*R||!isGreen(x,z))continue;const e=.7+a*.8;q.setFromAxisAngle(U,a*40);X.compose(v.set(x,hgt(x,z)-.02,z),q,s.set(e,e*(.8+hs2(i+3,j)*.6),e));grass.setMatrixAt(n,X);grass.setColorAt(n,k.setRGB(.8+a*.5,.85+a*.3,.7));n++}grass.count=n;grass.instanceMatrix.needsUpdate=true;if(grass.instanceColor)grass.instanceColor.needsUpdate=true}
// 그래픽 설정: 2 높음, 1 보통, 0 낮음
const gfx={q:3,mb:!matchMedia('(prefers-reduced-motion:reduce)').matches};try{Object.assign(gfx,JSON.parse(localStorage.getItem('pandora-gfx')||'{}'));if(!gfx.v){gfx.q=3;gfx.v=2}}catch{}
function setGfx(s){const old=gfx.q;if(s){Object.assign(gfx,s);try{localStorage.setItem('pandora-gfx',JSON.stringify(gfx))}catch{}}dpr=min(devicePixelRatio||1,touch?1.4:[.8,1,1.35,1.75][gfx.q]);setQ();size();perf.reset();menuSync()}
// 단계에 따라 그림자 넓이와 부품 거리를 바꾼다
function setQ(){postOn=gfx.q>0;sun.castShadow=HQ&&gfx.q>0;gx0=1e9;if(DTL)DTL.x=1e9;const R=gfx.q>2?100:72,m=!HQ?1024:gfx.q>2&&ren.capabilities.maxTextureSize>=8192?6144:4096,c=sun.shadow.camera;if(c.right!=R||sun.shadow.mapSize.x!=m){Object.assign(c,{left:-R,right:R,top:R,bottom:-R});c.updateProjectionMatrix();sun.shadow.mapSize.set(m,m);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}}
let postOn=true;

