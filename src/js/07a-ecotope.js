/* ───────── 풀: 생태 구역(에코토프)별 식생 ─────────
   땅의 조건(물과의 거리, 높이, 나무 그늘, 길과의 거리)으로 구역을 나누고, 그 구역에 실제로 나는 풀만 섞어 심는다.
   같은 풀끼리 모여 나도록 종마다 다른 무늬(vn)로 자리를 다툰다. 주인공 둘레에만 심고 바람에 흔든다 */
const ECO={ // 구역: [빽빽함, {풀: 비중}]
  shore:[.62,{reed:1.1,silver:.55,cattail:.5,sedge:.2}],            // 물가: 갈대, 물억새, 부들
  flood:[.8,{turf:1,clover:.62,silver:.5,fount:.42,fox:.4,daisy:.4}], // 강 둔치: 잔디, 토끼풀, 억새, 수크령, 강아지풀, 개망초
  stream:[.7,{fount:.8,silver:.75,reed:.35,sedge:.6,daisy:.3}],     // 도심 하천
  wood:[.5,{sedge:1,fern:.75,lirio:.35,azal:.3}],                   // 숲 바닥: 그늘사초, 고사리, 맥문동, 진달래
  edge:[.62,{silver:.55,fox:.6,daisy:.6,azal:.42,sedge:.6,lirio:.3}], // 숲 가장자리와 산길 옆
  ridge:[.55,{silver:1,sedge:.6,azal:.5,daisy:.3}],                 // 볕 드는 능선
  park:[.97,{turf:1.5,clover:.42,dand:.34}],                        // 공원, 고궁, 교정
  bed:[.9,{lirio:1,turf:.5}],                                       // 나무 밑 화단
  verge:[.5,{fox:.8,dand:.62,clover:.6,turf:.7,daisy:.3}]};         // 길가
let gx0=1e9,gz0=1e9;const windU={value:0},FLORA={};
function wind(m,k){m.onBeforeCompile=s=>{s.uniforms.wt=windU;s.vertexShader='uniform float wt;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat wp=wt*1.7+instanceMatrix[3].x*.35+instanceMatrix[3].z*.27;transformed.xz+=vec2(sin(wp)+.4*sin(wp*2.7),cos(wp*.8))*${k};\n#endif`);if(HQ)s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>',SSL);if(m.leaf)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;').replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.directSpecular*=.06;reflectedLight.indirectSpecular*=.3;')};m.customProgramCacheKey=()=>'wind'+k+!!m.leaf;return m}
{const C=h=>h.map(col),
 // 잎 하나: 밑동에서 휘어 오르는 띠
 blade=(b,x,z,a,h,w,ln,[c0,c1],y0=0,dr=0)=>{const s=b.p.length/3,dx=cos(a),dz=sin(a),N=3;for(let i=0;i<=N;i++){const t=i/N,o=ln*t*t,y=y0+h*(t-dr*t*t),W=w*(1-t*t*.96);for(const q of[-1,1]){b.p.push(x+dx*o-dz*W*q,y,z+dz*o+dx*W*q);b.n.push(0,1,0);b.u.push(0,0);const k=c0.clone().lerp(c1,t);b.c.push(k.r,k.g,k.b)}if(i)b.i.push(s+i*2-2,s+i*2-1,s+i*2+1,s+i*2-2,s+i*2+1,s+i*2)}return[x+dx*ln,y0+h*(1-dr),z+dz*ln]},
 // 이삭과 꽃: 십자로 세운 마름모
 head=(b,x,y,z,h,w,c,c2=c)=>{for(const[ax,az]of[[1,0],[0,1]]){const s=b.p.length/3;for(const[u,v,k]of[[0,0,c],[w,h*.35,c],[0,h,c2],[-w,h*.35,c]]){b.p.push(x+ax*u,y+v,z+az*u);b.n.push(0,1,0);b.u.push(0,0);b.c.push(k.r,k.g,k.b)}b.i.push(s,s+1,s+2,s,s+2,s+3)}},
 // 갈대와 억새의 술: 가는 가닥이 한쪽으로 늘어진다
 plume=(b,x,y,z,a,h,n,sp,c,c2)=>{for(let i=0;i<n;i++){const t=i/n;blade(b,x,z,a+(i%2?1:-1)*(.5+.5*t),h*(.55-.2*t),.0075,sp*(1-t*.5),[c,c2],y+h*t*.62,.35)}blade(b,x,z,a,h,.009,sp*.5,[c,c2],y,.1)},
 disc=(b,x,y,z,r,c,m)=>{const s=b.p.length/3;b.p.push(x,y+.006,z);b.n.push(0,1,0);b.u.push(0,0);b.c.push(m.r,m.g,m.b);for(let i=0;i<6;i++){const a=i*1.047;b.p.push(x+cos(a)*r,y,z+sin(a)*r);b.n.push(0,1,0);b.u.push(0,0);b.c.push(c.r,c.g,c.b);b.i.push(s,s+1+i,s+1+(i+1)%6)}},
 each=(n,f,r=1)=>{for(let i=0;i<n;i++){const a=i*2.4+.3,q=sqrt((i+.5)/n)*r;f(cos(a)*q,sin(a)*q,a,i)}},
 G={
  turf(b){const c=C([0x4b6b2a,0x8cae4e]);each(7,(x,z,a,i)=>blade(b,x,z,a+1,.1+.035*(i%3),.016,.05,c),.3)},
  reed(b){const c=C([0x5f7436,0xa3a95a]),s=C([0x7d7a45,0xb9a56a]),p=col(0x8a6a48),p2=col(0xc9ab82);each(5,(x,z,a,i)=>{const h=1.65+.18*(i%4),e=blade(b,x,z,a,h,.013,.16,s);for(let k=0;k<4;k++)blade(b,x,z,a+k*1.7,.42,.024,.42,c,.4+k*.33,.35);plume(b,e[0],e[1]-.1,e[2],a,.4,9,.13,p,p2)},.3)},
  silver(b){const c=C([0x5c7434,0xb0b265]),p=col(0xcfc4ae),p2=col(0xf3eee2);each(13,(x,z,a,i)=>blade(b,x,z,a,.82+.1*(i%3),.014,.5,c,0,.22),.14);each(4,(x,z,a,i)=>{const e=blade(b,x,z,a,1.2+.1*i,.008,.24,c);plume(b,e[0],e[1]-.06,e[2],a,.32,8,.12,p,p2)},.1)},
  cattail(b){const c=C([0x55703a,0x93a758]),p=col(0x5b3a22);each(7,(x,z,a,i)=>blade(b,x,z,a,1.25+.1*(i%3),.018,.18,c),.14);each(3,(x,z,a)=>{const e=blade(b,x,z,a,1.38,.009,.05,c);b.geo(CYL,e[0],e[1]-.06,e[2],0x5b3a22,.024,.2,.024);head(b,e[0],e[1]+.03,e[2],.12,.006,p)},.1)},
  fox(b){const c=C([0x54772c,0x9cbb58]),p=col(0x9cb060),p2=col(0xd6d59a);each(6,(x,z,a,i)=>{blade(b,x,z,a+2,.24,.014,.16,c,0,.2);const e=blade(b,x,z,a,.4+.06*(i%3),.006,.13,c,0,.08);head(b,e[0],e[1]-.02,e[2],.095,.02,p,p2)},.16)},
  fount(b){const c=C([0x4f7034,0xa4b45c]),p=col(0x6d4a68),p2=col(0xcaa9ab);each(15,(x,z,a,i)=>blade(b,x,z,a,.56+.06*(i%3),.009,.42,c,0,.34),.1);each(6,(x,z,a,i)=>{const e=blade(b,x,z,a,.7+.04*i,.006,.28,c,0,.06);head(b,e[0],e[1]-.03,e[2],.17,.02,p,p2)},.08)},
  clover(b){const c=col(0x4f8038),m=col(0x86ad66),w=col(0xf2eee6),w2=col(0xe6cdd0);each(13,(x,z,a,i)=>{for(const k of[0,2.1,4.2])disc(b,x+cos(a+k)*.022,.06+.012*(i%3),z+sin(a+k)*.022,.022,c,m)},.36);each(3,(x,z,a)=>{blade(b,x,z,a,.11,.004,.01,[c,m]);head(b,x,.095,z,.045,.02,w2,w)},.28)},
  daisy(b){const c=C([0x567a38,0x8fae5c]),w=col(0xf7f5f0),y=col(0xe9b82e);each(5,(x,z,a,i)=>{const h=.5+.07*(i%3);blade(b,x,z,a,h,.006,.05,c);for(let k=0;k<3;k++){blade(b,x,z,a+k*2,.1,.014,.1,c,.1+k*.11,.1);const r=k?.07:0,q=a+k*2.2;disc(b,x+cos(a)*.05+cos(q)*r,h-.03*k,z+sin(a)*.05+sin(q)*r,.021,w,y)}},.17)},
  dand(b){const c=C([0x4d7630,0x83a84c]),y=col(0xf3c71c),y2=col(0xffe04a),w=col(0xf1f1ee);each(9,(x,z,a,i)=>blade(b,0,0,a,.07,.017,.15,c,0,.3),.1);disc(b,.02,.13,.01,.026,y,y2);blade(b,.02,.01,0,.13,.004,0,c);blade(b,-.05,.04,0,.17,.004,0,c);head(b,-.05,.155,.04,.05,.025,w)},
  sedge(b){const c=C([0x3c5a2b,0x86a052]);each(19,(x,z,a,i)=>blade(b,x,z,a,.27+.05*(i%3),.008,.3,c,0,.5),.07)},
  fern(b){const c=C([0x35602c,0x79a548]);for(let k=0;k<6;k++){const a=k*1.05,L=.44+.06*(k%3);for(let i=1;i<8;i++){const t=i/8,x=cos(a)*L*t,z=sin(a)*L*t,y=.42*(t*1.5-t*t*.9),w=.14*(1-t*.85);for(const q of[-1,1])blade(b,x,z,a+q*1.25,.012,.019,w,c,y,0)}blade(b,0,0,a,.25,.006,L,c)}},
  lirio(b){const c=C([0x27472a,0x4f7a3e]),p=col(0x7a5aa8),p2=col(0xa98bd0);each(15,(x,z,a,i)=>blade(b,x,z,a,.26+.03*(i%3),.011,.2,c,0,.3),.09);each(3,(x,z,a)=>{const e=blade(b,x,z,a,.28,.005,.03,c);head(b,e[0],e[1]-.06,e[2],.17,.017,p,p2)},.07)},
  azal(b){const c=col(0x4d6b38),c2=col(0x7c9a50),s=C([0x6a5340,0x7d6a52]),p=col(0xd9609c),p2=col(0xf29cc2);each(6,(x,z,a,i)=>{const e=blade(b,x,z,a,.6+.1*(i%3),.011,.34,s);for(let k=0;k<7;k++){const u=k*2.4,r=.05+.022*k;disc(b,e[0]+cos(u)*r,e[1]-.16+.045*k,e[2]+sin(u)*r,.05,k%2?p:c,k%2?p2:c2)}},.16)}},
 // 풀: [PC에 심는 최대 수, 키 들쭉날쭉, 그림자처럼 어두운 정도]
 CAP={turf:5200,reed:420,silver:620,cattail:150,fox:620,fount:330,clover:620,daisy:420,dand:320,sedge:1500,fern:420,lirio:620,azal:170};
 for(const k in G){const b=new Batch();G[k](b);const m=wind(M({vertexColors:true,roughness:.9,side:T.DoubleSide,envMapIntensity:.3}),k=='turf'||k=='clover'||k=='dand'?'.06*transformed.y':k=='reed'||k=='silver'||k=='cattail'?'.075*transformed.y*transformed.y*.7':'.14*transformed.y*transformed.y');m.leaf=1;const n=HQ?CAP[k]:Math.ceil(CAP[k]*.13),I=new T.InstancedMesh(b.build(),m,n);I.setColorAt(0,col(0xffffff));I.count=0;I.frustumCulled=false;I.receiveShadow=HQ;scene.add(I);FLORA[k]={m:I,n,c:0}}}
const isGreen=(x,z)=>{if(SP.sev&&abs(x-SP.sev.p[0])<50&&z-SP.sev.p[1]>-20&&z-SP.sev.p[1]<12)return false;const q=gi(x,z);if(GK[q]||occ[q]&&occ[q]!=4)return false;const y=GY[q];if(y<.7)return y>WL+.55&&!occ[q]&&dRiv(x,z)<112;return occ[q]==4||dRiv(x,z)<104&&y<3.2||y>13||dis(x,z)=='a'};
// 나무 밑 (8m 칸)
let TSH=null;const shade=(x,z)=>{if(!TSH){TSH=new Set();for(const l of TR)for(const t of l)TSH.add(Math.round(t[0]/5)+Math.round(t[1]/5)*9973)}return TSH.has(Math.round(x/5)+Math.round(z/5)*9973)};
const ecoM=new Map();
function ecoAt(x,z){const i=floor(x/3),j=floor(z/3),k=i+j*99991;let e=ecoM.get(k);if(e!==undefined)return e;if(ecoM.size>60000)ecoM.clear();x=(i+.5)*3;z=(j+.5)*3;const near1=(r,f)=>{for(let n=0;n<8;n++)if(f(x+cos(n*.785)*r,z+sin(n*.785)*r))return true;return false},y=hgt(x,z),rv=dRiv(x,z),rd=near1(4,(a,b)=>GK[gi(a,b)]);
  if(rv<116&&y<3.2)e=y<WL+2.3||near1(9,(a,b)=>inRiver(a,b))?'shore':rd?'verge':'flood';else if(dStr(x,z)<24)e='stream';else if(hjAt(x,z)){const v=abs(hjAt(x,z).v);e=v<6?'stream':v>13?'verge':'park'}
  else if(y>13&&occ[gi(x,z)]!=4||y>24)e=near1(9,(a,b)=>GK[gi(a,b)])?'edge':y>70&&vn(x*.02,z*.02)>.55?'ridge':'wood';else e=rd?'verge':shade(x,z)?'bed':'park';ecoM.set(k,e);return e}
function grassStep(dt){windU.value+=dt;const on=touch||gfx.q>0;for(const k in FLORA)FLORA[k].m.visible=on&&FLORA[k].c>0;if(!on||hypot(P.x-gx0,P.z-gz0)<(touch?4:7))return;gx0=P.x;gz0=P.z;
  const X=grassStep.X,q=grassStep.q,U=grassStep.U,v=grassStep.v,s=grassStep.s,k=grassStep.k,R=touch?15:gfx.q>1?40:26,st=touch?1:.8;for(const a in FLORA)FLORA[a].c=0;
  for(let i=Math.ceil((P.x-R)/st);i*st<P.x+R;i++)for(let j=Math.ceil((P.z-R)/st);j*st<P.z+R;j++){const a=hs2(i,j),c=hs2(j,i),x=(i+a-.5)*st,z=(j+c-.5)*st;if((x-P.x)**2+(z-P.z)**2>R*R||!isGreen(x,z))continue;const E1=ECO[ecoAt(x,z)];if(hs2(i+7,j-3)>E1[0])continue;
    let b=null,bs=0,n=0;for(const f in E1[1]){n+=17.3;const w=E1[1][f]*(.25+vn(x*.16+n,z*.16-n*2))*(.75+.5*hs2(i+n|0,j));if(w>bs){bs=w;b=f}}
    const F=FLORA[b];if(F.c>=F.n)continue;const e=.8+a*.45,lo=b=='turf'&&E1===ECO.park?.8:1;q.setFromAxisAngle(U,a*40);X.compose(v.set(x,hgt(x,z)-.02,z),q,s.set(e,e*lo*(.82+hs2(i+3,j)*.42),e));F.m.setMatrixAt(F.c,X);F.m.setColorAt(F.c,k.setRGB(.82+c*.36,.88+a*.22,.8));F.c++}
  for(const a in FLORA){const F=FLORA[a];F.m.count=F.c;F.m.visible=F.c>0;F.m.instanceMatrix.needsUpdate=true;if(F.m.instanceColor)F.m.instanceColor.needsUpdate=true}}
Object.assign(grassStep,{X:new T.Matrix4(),q:new T.Quaternion(),U:new T.Vector3(0,1,0),v:new T.Vector3(),s:new T.Vector3(),k:new T.Color()});
