/* ───────── 주유소 ─────────
   큰길가 빈터에 놓는다. 들머리 둘, 주유기 섬 둘과 지붕, 사무실, 자동 세차기, 가격 표지탑.
   GST: {x,z,ry,y,b 상표,p:[[x,z]...] 주유기,f:[x,z] 지붕 아래,w:[x,z] 세차기}. 기름 넣기와 폭발은 14b-gas.js */
const GST=[],GBR=[['SG에너지','SG Energy',0xe23a2a,'#e23a2a','#fff',0xf39a1e],['GX칼텍스','GX Caltaek',0x0b8f86,'#0b8f86','#fff',0x8fd14a],['에스-오잉','S-OING',0xf2c21a,'#f2c21a','#15703a',0x1c8a4a],['현도오일뱅크','HYEONDO OILBANK',0x1f56b8,'#1f56b8','#fff',0xf2f4f6],['안알뜰주유소','비싼 데는 이유가 있다',0xf4f1ea,'#f4f1ea','#d8432f',0xd8432f]];
function gasStations(){const W=27,D=19,MT=[];
 const mt=b=>{if(MT[b])return MT[b];const[n,en,,c,i]=GBR[b],F=(g,t,x,y,s,k,al='center',mw)=>{g.fillStyle=k;g.font=`800 ${s}px 'Noto Sans KR','Noto Sans CJK KR',sans-serif`;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)},mk=(w,h,W,H,f)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex(cv(W,H,f))}));
  const q=[1698,1742,1689,1705,2190][b];return MT[b]=[mk(7.4,.92,1024,128,g=>{g.fillStyle=c;g.fillRect(0,0,1024,128);F(g,n,512,68,92,i,'center',980)}),mk(2.5,5,384,768,g=>{g.fillStyle=c;g.fillRect(0,0,384,768);F(g,n,192,84,70,i,'center',350);F(g,en,192,150,28,i,'center',350);g.fillStyle='#14161a';g.fillRect(20,200,344,548);[['휘발유',q],['경유',q-118],['고급',q+312],['세차','10,000']].forEach(([t,p],k)=>{F(g,t,42,272+k*136,42,'#fff','left',118);F(g,p.toLocaleString(),344,272+k*136,66,k==3?'#ffd23c':'#ff6a3c','right',172)})})]};
 const draw=(b,ln,c1,c2)=>{const pm=(c1+c2)/2,pw=c2-c1-7;const[,,c,,,ct]=GBR[b],F=B.flat,wt=0xf1f2f0,dn=(m,x,z,w,d,y,k)=>B[m].poly([[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],[0,-1,0],col(k)),X=3.6;
  F.box(0,-3,0,W,3.06,D,0x8d9092);for(const c of[c1,c2])F.box(c,-1.2,D/2+ln/2,6.6,1.29,ln+.4,0x6a6d70);F.flat(0,.075,X+4.1,W-2,.14,0xf2c21a);F.flat(0,.075,X-4.1,15,.14,0xf2c21a);
  for(const s of[-1,1])for(const z of[X+5,X-3]){F.flat(s*8.6,.08,z,1.9,.18,0xf4f4f2)}
  // 둘레 턱과 담
  const wl=(x,z,w,d,h,k=0xb9bcbc)=>{F.box(x,-1,z,w,1+h,d,k);addCol(x,z,w,d,h+.1)};wl(0,-D/2,W,.3,2);for(const s of[-1,1]){wl(s*W/2,-3.5,.3,12,1.3);const e=s<0?-W/2:c2+3.5,f=s<0?c1-3.5:W/2;if(f-e>.5)wl((e+f)/2,D/2-.4,f-e,.8,.34)}wl(pm,D/2-.5,pw,.9,.34);for(let i=0;i<pw/1.14-.6;i++)if(abs(i*1.14+.7-pw/2)>1.6)F.geo(SPH,pm-pw/2+.7+i*1.14,.55,D/2-.5,i%2?0x4f8a3f:0x5f9a48,.62,.42,.4);
  // 지붕: 상표 색 띠, 밑면의 등
  const ch=5.1;F.box(0,ch,X,18.4,.95,9.4,wt);F.box(0,ch+.2,X,18.5,.55,9.5,c);F.box(0,ch+.06,X,18.52,.12,9.52,ct);dn('flat',0,X,18.4,9.4,ch-.01,0xe6e8e8);for(const s of[-1,0,1])for(const z of[-2.6,2.6]){dn('neon',s*6,X+z,2.2,.8,ch-.03,0xfff6dc);B.glow.flat(s*6,.12,X+z,8,7,0xfff0cf)}
  // 주유기 섬: 기둥, 주유기 둘, 소화기, 볼라드
  for(const s of[-1,1]){const x=s*4.7;F.box(x,0,X,5.4,.24,1.25,0xd9dad6);F.box(x,0,X,5.5,.14,1.35,0xf2c21a);addCol(x,X,5.4,1.25,.4);F.box(x,.2,X,.5,ch-.2,.5,wt);addCol(x,X,.5,.5,ch);
   for(const u of[-1.35,1.35]){const a=x+u;F.box(a,.24,X,.95,1.75,.62,wt);F.box(a,1.99,X,1.05,.36,.7,c);F.box(a,.24,X,.98,.42,.65,c);addCol(a,X,.95,.65,2.3);for(const q of[-1,1]){B.neon.box(a,1.32,X+q*.32,.62,.42,.02,0x9fe0c8);for(const k of[-1,1]){F.box(a+k*.28,.82,X+q*.36,.14,.36,.1,k>0?0x2a2c30:0x2f8a4a);tube2(a+k*.28,X+q*.4)}}}
   F.geo(SPH,x-.45,.5,X,0xd8342a,.11,.3,.11);for(const k of[-1,1])F.box(x+k*2.55,.24,X,.13,.8,.13,0xf2c21a)}
  // 사무실: 편의점처럼 환한 유리 앞면
  F.box(-6.4,0,-6.9,11,3.3,4.4,0xe8e6df);F.box(-6.4,3.3,-6.9,11.3,.3,4.8,c);addCol(-6.4,-6.9,11,4.4,3.7);B.neon.wall(-7.4,.5,-4.68,7,2.1,0,0xfff1cc);for(let i=0;i<6;i++)F.box(-10.9+i*1.4,.5,-4.64,.07,2.1,.07,0x33383c);F.box(-2.6,0,-4.66,1.3,2.5,.07,0x6f98aa);F.box(-1.15,0,-4.3,.9,1.8,.7,0xd2342c);addCol(-1.15,-4.3,.9,.7,1.8);B.neon.box(-1.15,.75,-3.94,.7,.85,.02,0xeaf6ff);for(let i=0;i<3;i++)F.box(-11+i*.75,.06,-4.1,.6,.5+i%2*.2,.5,[0x2f6fb5,0xe8e8e2,0xe0a32a][i]);
  // 자동 세차기: 문틀과 파란 솔
  {const x=8.4,z=-5.3,d=7.6;for(const s of[-1,1]){F.box(x+s*2.55,0,z,.4,3.5,d,0xdfe6ea);addCol(x+s*2.55,z,.4,d,3.5);for(let k=0;k<3;k++)F.box(x+s*2.02,.15,z+2-k*2,.62,2.5,.62,k%2?0xd8403a:0x2f78c4)}F.box(x,3.3,z,5.5,.5,d,wt);dn('flat',x,z,5.1,d,3.29,0xb9c6ce);F.box(x,0,z-d/2+.1,5,3.3,.2,0x9fb2bc);addCol(x,z-d/2+.1,5,.3,3.4);F.box(x,2.5,z-.5,4.6,.6,.6,0x2f78c4);F.box(x,3.35,z+d/2+.03,4.4,.42,.06,c);F.flat(x,.085,z,4.6,d-.4,0x5f7078);B.neon.box(x-1.9,2.95,z+d/2+.05,.3,.3,.06,0x4aff7a)}
  // 가격 표지탑
  F.box(pm,0,D/2-.5,2.7,7.2,.5,0xd9dcdc);F.box(pm,7.2,D/2-.5,2.8,.3,.6,c);addCol(pm,D/2-.5,2.7,.5,7.4);B.glow.flat(pm,.12,D/2,6,5,0xffe0b0)};
 const tube2=(x,z)=>{for(let k=0;k<4;k++)B.flat.box(x,.42+abs(k-1.5)*.1,z,.045,.2,.045,0x1b1d20)};
 const ok=e=>!((e.xp||e.rp)||e.br||e.el||e.hw<6||e.hw==5),put=(e,s,q)=>{const rd=e.hw+e.sw,[x,z,p]=off(e,s,q*(rd+.9+D/2)),ry=atan2(p.tz*q,-p.tx*q),f=free(x,z,W+1,D+1,ry);if(!f||f[1]-f[0]>2.4||hill(x,z)>5)return 0;const S=sin(ry),K=cos(ry),W2=(u,v)=>[x+u*K+v*S,z-u*S+v*K],ln=e.sw+.9;
  // 가로수와 가로등 사이로 들머리 두 곳을 찾는다
  const op=c=>{for(let u=-3;u<=3;u+=1)for(let v=D/2-.5;v<D/2+ln+1;v+=.5){const[a,b]=W2(c+u,v);if(solid(a,b,hgt(a,b)+.8))return 0}for(const v of[D/2+1,D/2+ln]){const[a,b]=W2(c,v);if(cellAt(a,b).some(o=>hypot(o.x-a,o.z-b)<2.9&&max(o.a,o.b)<1))return 0}return 1},L=[9.8,9,8.2,7.4,6.6,5.8],c1=L.find(c=>op(-c)),c2=c1&&L.find(op);if(!c2)return 0;
  {const[a,b]=W2(0,D/2+ln/2);for(const k in ENT)if(hypot(ENT[k].x-a,ENT[k].z-b)<16)return 0;if(STP.some(t=>hypot(t.x-a,t.z-b)<15))return 0}
  const y=max(.8,roadY(e,s)+.16),b=GST.length%5;level(x,z,W+1,D+1,ry,y);claim(x,z,W,D,ry);later(x,z,ry,y,()=>draw(b,ln,-c1,c2));
  GST.push({x,z,ry,y,b,p:[-6.05,-3.35,3.35,6.05].map(u=>W2(u,3.6)),f:W2(0,3.6),w:W2(8.4,-4.6)});{const[a,c]=W2(-4.7,.9);PKD.push({x:a,z:c,st:[[a,c,ry+PI/2]]})}{const[a,c]=W2(-4,-3.1);CROWD.push({x:a,z:c,s:S,c:K,a:3.4,b:.7,n:2})}
  const g=new T.Group(),[A,C]=mt(b),ad=(m,u,h,v,r=0)=>{const[i,j]=W2(u,v);m=m.clone();m.position.set(i,y+h,j);m.rotation.y=ry+r;g.add(m)};ad(A,c2>c1?-5:5,5.58,8.37);ad(A,0,5.58,-1.17,PI);ad(C,(c2-c1)/2,4.5,D/2-.23);ad(C,(c2-c1)/2,4.5,D/2-.77,PI);scene.add(g);chunks.push({g,x,z,r:300});return 1};
 const far=(x,z,r)=>!GST.some(l=>hypot(l.x-x,l.z-z)<r);
 for(const hw of[9,6])for(const e of E)if(ok(e)&&e.hw>=hw)for(let s=e.j0+20;s<e.L-e.j1-20;s+=3){const p=at(e,s);if(!far(p.x,p.z,430))continue;for(const q of[1,-1])if(put(e,s,q))break}}
