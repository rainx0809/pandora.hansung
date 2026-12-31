/* ───────── 서울역 열차 ─────────
   KTX 세 편이 굴에서 나와 승강장에 섰다가 다시 떠난다. 승강장 오르내리기와 부산 당일치기도 여기 있다 */
const KTX=[],KZ0=-76,KZ1=156,KC=21;
function ktxInit(){const n=touch?3:5;[-46.5,-64.5,-82.5].forEach((x,i)=>KTX.push({x,d:i%2?1:-1,st:'in',t:-[2,20,40][i],T:18,n,g:null,z:999,v:0,ht:0}))}
function ktxCar(c,n){const g=new T.Group(),p=new Batch(),f=new Batch(),l=new Batch();ktx(p,f,l,n,0,c);for(const[b,m]of[[p,MAT.paint],[f,MAT.flat],[l,MAT.neon]])if(b.i.length){const q=new T.Mesh(b.build(),m);q.castShadow=m!==MAT.neon;g.add(q)}return g}
function staStep(dt){if(!KTX.length)ktxInit();const[sx,sz]=STA0,cx=cam.position.x-sx+65,cz=cam.position.z-sz-40,near=!indoor()&&hypot(cx,cz)<(touch?380:650);
 for(const k of KTX){k.t+=dt;const R=KC+k.n*9.8+(k.d>0?-KZ0:KZ1-2*KC)+24;
  if(k.st=='in'){const u=clamp(k.t/k.T,0,1);k.o=-R*(1-u)**2;k.v=k.t<0?0:2*R*(1-u)/k.T;if(u>=1){k.st='stop';k.t=0;if(near&&hypot(P.x-sx-k.x,P.z-sz-KC)<60)sfx.bell()}}
  else if(k.st=='stop'){k.o=0;k.v=0;if(k.t>15){k.st='out';k.t=0}}
  else{const R2=(k.d>0?KZ1-KC:KC-KZ0)+k.n*9.8+24,u=k.t/17;k.o=R2*u*u;k.v=2*R2*u/17;if(u>=1){k.st='in';k.t=-10-Math.random()*22;k.o=-R}}
  if(near&&!k.g){k.g=new T.Group();for(let c=0;c<k.n;c++)k.g.add(ktxCar(c,k.n));scene.add(k.g)}if(!k.g)continue;const on=near&&!(k.st=='in'&&k.t<0);k.g.visible=on;k.z=KC+k.o*k.d;if(!on)continue;
  k.g.position.set(sx+k.x,STAY,sz+k.z);for(let c=0;c<k.n;c++){const m=k.g.children[c],z=(c-(k.n-1)/2)*19.6;m.position.z=z;m.visible=k.z+z>KZ0-11&&k.z+z<KZ1+11}
  // 사람이 치이거나 막힌다
  if(started&&!P.car&&!cine){const u=P.x-sx-k.x,w=P.z-sz-k.z;if(abs(u)<1.85&&abs(w)<k.n*9.8&&P.y+(P.gy-STAY)<3.6){const s=u<0?-1:1;P.x+=s*(1.86-abs(u));if(k.v>4&&k.ht<clockT){k.ht=clockT+1.5;hurt(min(60,k.v*3));shake=.6;sfx.thud()}}}}}
const staPt=(x,z)=>[STA0[0]+x,STA0[1]+z],staBack=()=>[...staPt(-24,53),PI/2];
function staPlat(){const no=free1('기차');if(no)return news(no);hop('승강장',...staPt(-70,27),0,()=>{clearRoom();news('KTX가 들어오면 뒤로 물러서세요')})}
function staUp(){goIn('sta',staBack())}
function staBusan(){const no=free1('기차');if(no)return news(no);if(!pay(59800,'부산행 KTX'))return;const back=()=>hop('부산에 다녀오는 길',...staBack(),()=>{tod=(tod+7)%24;P.hp=100;news(pick(['해운대 바다를 보고 왔다. 마음이 한결 가볍다','자갈치시장에서 회 한 접시 먹고 돌아왔다','광안대교 불빛이 아직 눈에 선하다']));save()},1300);
 hop('승강장',...staPt(-70,30),0,()=>{clearRoom();if(!opt.cin)return back();const k=KTX[1]||(ktxInit(),KTX[1]);k.st='stop';k.t=0;const[x,z]=staPt(-70,0),y=STAY;play([{d:2.6,in(){sfx.bell()},f(t){camTo([x+1.6,y+2.7,z+40-t*5],[x+4,y+2.2,z+8],50)}},{d:4.6,fo:.7,in(){k.st='out';k.t=3},f(t){camTo([x+1.4,y+2.4,z+52],[x+5,y+2.6,z+66+t*20],54)}}],back)})}
{const[x,z]=staPt(-20.6,39);label(17,3.6,x,STAY+22.4,z,PI/2,(g,W,H)=>{g.fillStyle='#1b2f6b';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font=`${H*.6}px ${FONT}`;g.fillText('서울역',W*.36,H*.54);g.font=`${H*.26}px ${FONT}`;g.fillText('SEOUL STATION',W*.76,H*.54,W*.4)},1);
 const R=RM.sta,a=R.in[0],b=R.in[1]-10.4;label(12,3,a+10.2,R.y+5.8,b-11.7+.1,0,(g,W,H)=>{g.fillStyle='#0f141b';g.fillRect(0,0,W,H);const t=(s,x,y,c,q=.13)=>{g.fillStyle=c;g.font=`${H*q}px ${FONT}`;g.textAlign='left';g.fillText(s,W*x,H*y)};t('KTX 출발',.03,.13,'#ffd257',.16);[['07:00','부산','3','타는 중'],['07:20','동대구','5','곧 도착'],['07:41','강릉','9','정시'],['08:02','부산','3','정시']].forEach((r,i)=>r.forEach((s,j)=>t(s,[.03,.26,.55,.72][j],.35+i*.17,j==3?['#7fe08a','#ffd257','#9fb3c8','#9fb3c8'][i]:'#f4f4f2')))},1)
 ;label(8,.75,a-12,R.y+3.55,b-10.46,0,fillT('#1b4f9c','#fff','승차권 사는 곳'),1);label(6,.75,a+10.2,R.y+3.5,b-11.58,0,fillT('#1b4f9c','#fff','타는 곳  3 · 5 · 9'),1);label(5,.6,a-19.5,R.y+3,b+10.53,PI,fillT('#5a2f22','#fff','카페 한 모금'),1);label(6,.6,a+19,R.y+3,b+10.53,PI,fillT('#2f8f6b','#fff','기차 도시락'),1)}
// 고속열차: 유선형 앞머리 둘과 객차. 레일 높이 0.35, z 방향으로 놓인다. p 칠, f 무광, n 빛
function ktx(p,f,n,cars,rev,only){const L=19.6,W=0xe4e8ea,BL=0x1c4f9e,DK=0x1c2530,tot=cars*L;for(let c=0;c<cars;c++){if(only!=null&&c!=only)continue;const z=only!=null?0:(c-(cars-1)/2)*L,end=c==0?-1:c==cars-1?1:0;
  // 단면 여덟 점을 이어 몸통을 만든다
  const sec=(t)=>{const k=1-t*t*.62,h=lerp(3.75,1.55,t**1.7),w=1.45*(1-.42*t*t);return[[w*.86,.55],[w,1],[w,h*.62],[w*.8,h*.93],[w*.35,h+.02],[-w*.35,h+.02],[-w*.8,h*.93],[-w,h*.62],[-w,1],[-w*.86,.55]]},st=end?[[-9.7,0],[2.2,0],[4,.18],[5.6,.4],[7.2,.62],[8.6,.82],[9.7,1]]:[[-9.7,0],[9.7,0]];
  for(let i=0;i<st.length-1;i++){const A=sec(st[i][1]),C=sec(st[i+1][1]),d=end||1,za=z+st[i][0]*d,zb=z+st[i+1][0]*d;for(let j=0;j<A.length-1;j++){const a=A[j],b=A[j+1],q=[[a[0],a[1],za],[b[0],b[1],za],[C[j+1][0],C[j+1][1],zb],[C[j][0],C[j][1],zb]];let nx=b[1]-a[1],ny=a[0]-b[0];const l=hypot(nx,ny)||1,nose=st[i+1][1]>.3,slope=st[i+1][1]>0?.45*d:0;p.poly(q,[nx/l,ny/l,slope],col(j==0||j==8?BL:nose&&(j==3||j==4||j==5)&&st[i+1][1]<.7?DK:j==1||j==7?W:nose?BL:0xd3d9dd))}
   if(st[i+1][1]==1){const d2=C.map(q=>[q[0],q[1],zb]);p.poly(d2,[0,0,d],col(BL))}}
  f.box(0,.18,z-(end||0)*1,2.3,.5,16,DK);for(const s of[-1,1]){for(const b of[-7,6.2])for(const k of[-.9,.9])f.geo(new T.CylinderGeometry(.42,.42,.2,14).rotateZ(PI/2),s*.75,.5,z+b*(end||1)+k,0x2a2e32);const x=s*1.462,ry=s*PI/2;p.wall(x,1.0,z-(end||0)*3.6,end?12.2:19.2,.34,ry,BL);p.wall(x+s*.004,1.92,z-(end||0)*3.9,end?11.4:18,.82,ry,DK);for(let i=0;i<(end?5:8);i++)n.wall(x+s*.01,2,z-(end||0)*3.9+(i-(end?2:3.5))*2.2,1.5,.62,ry,0xdfe9ee);for(const b of end?[-8.6]:[-8.7,8.7]){p.wall(x+s*.008,.72,z+b*(end||1),1,2.1,ry,0xc9d1d6);n.wall(x+s*.014,1.95,z+b*(end||1),.45,.7,ry,0xdfe9ee)}}
  if(end){const e=z+9.3*end;for(const s of[-1,1])n.box(s*.55,1.02,e,.34,.12,.3,end>0==!!rev?0xffffff:0xff5a4a)}else{f.box(0,.8,z+9.8,2.2,2.6,.5,DK);if(c%3==1){f.box(0,3.75,z,1.4,.3,3,0x8a9398);beam2(f,z)}}}
 function beam2(f,z){f.box(0,4.4,z,.08,.08,1.2,0x3a4046);f.box(0,5.98,z,1.7,.07,.12,0x3a4046);f.poly([[-.04,4.05,z-.8],[.04,4.05,z-.8],[.04,5.98,z],[-.04,5.98,z]],[0,1,-.4],col(0x3a4046));f.poly([[.04,4.05,z-.8],[-.04,4.05,z-.8],[-.04,5.98,z],[.04,5.98,z]],[0,-1,.4],col(0x3a4046))}}
