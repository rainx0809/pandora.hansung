/* ═════ 명소 앞마당 ═════
   건물에 이름표를 붙이지 않고 길가에 표지석을 세운다. 큰길에서 정문, 진입로, 표지석, 건물이 차례로 보이게 한다.
   FST: 이름 -> [표지 모양, 정문 모양, 영문]
   표지 r 자연석, g 화강암 판, p 세로 기둥판, h 기와 얹은 나무판 / 정문 s 돌기둥과 철문, k 홍살문, a 아치, 0 없음 */
const FST={},side=(p,t,c,x=0,y=0,z=0,m='flat')=>B[m].prism(p,t,c,0,x,y,z,PI/2);`국회의사당|g|s|NATIONAL ASSEMBLY
63빌딩|p|0|63 BUILDING
고려대학교|r|s|KOREA UNIVERSITY 1905
이화여대 ECC|g|s|EWHA WOMANS UNIVERSITY|이화여자대학교
동대문디자인플라자|g|0|DONGDAEMUN DESIGN PLAZA
명동성당|r|s|MYEONGDONG CATHEDRAL|천주교 서울대교구 주교좌 명동대성당
독립문|r|0|INDEPENDENCE GATE
창덕궁|h|k|CHANGDEOKGUNG PALACE
전쟁기념관|g|s|WAR MEMORIAL OF KOREA
국립중앙박물관|r|s|NATIONAL MUSEUM OF KOREA
예술의전당|g|s|SEOUL ARTS CENTER
무역센터|p|0|TRADE TOWER
봉은사|r|k|BONGEUNSA TEMPLE
롯데월드|p|a|LOTTE WORLD ADVENTURE
석촌호수|r|0|SEOKCHON LAKE
청계광장|r|0|CHEONGGYE PLAZA|청계천
서울남대문경찰서|g|0|SEOUL NAMDAEMUN POLICE STATION
세계평화의문|g|0|OLYMPIC PARK|올림픽공원
월드컵경기장|g|s|SEOUL WORLD CUP STADIUM|서울월드컵경기장
신촌 세브란스병원|p|0|SEVERANCE HOSPITAL|세브란스병원
서울시청|g|0|SEOUL CITY HALL|서울특별시청
서울스퀘어|p|0|SEOUL SQUARE
동묘|h|k|DONGMYO SHRINE
세종문화회관|g|0|SEJONG CENTER
보신각|h|0|BOSINGAK BELL PAVILION
종묘 정전|h|k|JONGMYO SHRINE|종묘
덕수궁|h|k|DEOKSUGUNG PALACE
북촌한옥마을|h|0|BUKCHON HANOK VILLAGE
은평한옥마을|h|k|EUNPYEONG HANOK VILLAGE
마로니에공원|r|0|MARRONNIER PARK
서대문형무소|g|s|SEODAEMUN PRISON HISTORY HALL|서대문형무소역사관
한양대학교|r|s|HANYANG UNIVERSITY
경희대학교|r|0|KYUNG HEE UNIVERSITY
서강대학교|r|s|SOGANG UNIVERSITY
명지대학교|r|s|MYONGJI UNIVERSITY|명지대학교 인문캠퍼스
건국대학교|r|s|KONKUK UNIVERSITY
건대 파란 컨테이너몰|p|0|COMMON GROUND
성수 붉은벽돌거리|r|0|SEONGSU BRICK STREET
이태원 이슬람사원|g|a|SEOUL CENTRAL MASJID|이슬람 서울중앙성원
한남 미술관|p|0|HANNAM MUSEUM OF ART
용산 큐브빌딩|p|0|YONGSAN CUBE
파크원|p|0|PARC1
LG트윈타워|p|0|LG TWIN TOWERS
여의도 국제금융타워|p|0|IFC YEOUIDO
코엑스|p|0|COEX
고속버스터미널|p|0|EXPRESS BUS TERMINAL
국립서울현충원|r|s|SEOUL NATIONAL CEMETERY
노량진 수산시장|p|a|NORYANGJIN FISH MARKET
영등포 타임광장|p|0|TIME SQUARE
목동 쌍둥이빌딩|p|0|MOKDONG TWIN TOWERS
고척돔|g|s|GOCHEOK SKY DOME|고척스카이돔
서울식물원|r|s|SEOUL BOTANIC PARK
서울과학기술대학교|r|s|SEOULTECH
노원 문화의거리|p|a|NOWON CULTURE STREET
창동 공연장|p|0|CHANGDONG ARENA
꿈의숲 전망대|r|s|DREAM FOREST|북서울꿈의숲
어린이대공원|r|a|CHILDREN'S GRAND PARK|서울어린이대공원
강서구청 광장|g|0|GANGSEO-GU OFFICE|강서구청
노원구청|g|0|NOWON-GU OFFICE
서울풍물시장|h|a|SEOUL FOLK FLEA MARKET
남산서울타워|r|0|N SEOUL TOWER
롯데월드타워|p|0|LOTTE WORLD TOWER`.split('\n').forEach(l=>{const a=l.split('|');FST[a[0]]=a.slice(1)});
// 돌에 새긴 글자: 아래쪽 밝은 결, 위쪽 그늘, 가운데 먹이나 금박
const carve=(t,e,c,hi='#ffffff66')=>(g,W,H)=>{const y=e?H*.42:H*.52,p=min(H*(e?.62:.8),W/([...t].reduce((a,q)=>a+(q==' '?.35:/[A-Z0-9]/.test(q)?.64:1),0)||1)*1.04),f=`${p}px 'Song Myung','Nanum Myeongjo','Noto Serif KR','Black Han Sans',serif`,L=(q,f,y,s)=>{g.font=f;g.lineJoin='round';g.fillStyle=g.strokeStyle=hi;g.lineWidth=p*.05;g.fillText(q,W/2+s,y+s*1.4,W*.95);g.fillStyle=g.strokeStyle=c;g.lineWidth=p*.045;g.strokeText(q,W/2,y,W*.95);g.fillText(q,W/2,y,W*.95)};L(t,f,y,2.5);if(e)L(e,`700 ${H*.15}px 'Noto Sans KR',sans-serif`,H*.86,1)};
const carveV=(t,e,c)=>(g,W,H)=>{const a=[...t.replace(/ /g,'')],p=min(W*.74,H*.9/a.length);g.font=`${p}px ${FONT}`;g.fillStyle=c;a.forEach((q,i)=>g.fillText(q,W/2,H*.5+(i-(a.length-1)/2)*p*1.04,W*.9))};
const sgN=new Set();function signStone(n,x,z,ry){const nw=!sgN.has(n);sgN.add(n);const S=FST[n]||['g','0',''],t=S[3]||n,y=hgt(x,z),k=S[0],C=[...t].length;setP(x,y,z,ry);const F=B.flat,g=(w,h,Y,Z,dr)=>nw&&label(w,h,x+Z*sin(ry),y+Y,z+Z*cos(ry),ry,dr,1,1);
 if(k=='r'){// 자연석: 옆으로 누운 큰 바위에 붓글씨를 새긴다
  const w=clamp(C*.95,5.2,8.6),R=new T.IcosahedronGeometry(1,2),p=R.attributes.position,rk=hs2(x,z)*9;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),q=1+.09*sin(a*4+rk)+.07*sin(b*5+rk*2)+.05*sin(c*7);p.setXYZ(i,Math.sign(a)*abs(a)**.72*q,Math.sign(b)*abs(b)**.7*(1+.1*sin(a*3+rk)),clamp(c*1.5,-.8,.8))}R.computeVertexNormals();if(!R.index)R.setIndex([...Array(p.count).keys()]);
  F.box(0,-1,0,w+2.6,1.35,3.4,0x8d8779);F.box(0,.3,0,w+1.9,.25,2.7,0xa39c8d);F.geo(R,0,2.05,0,0x8f8a80,w*.56,1.75,1);g(w*.9,1.9,2.05,.93,carve(t,S[2],'#17130f','#ffffff40'));for(const s of[-1,1])for(let i=0;i<3;i++)F.geo(SPH,s*(w/2+.5+i*.45),.55,.5-i*.5,[0x4f7a38,0x5d8a3f,0xb5486a][i],.55,.5,.5);addCol(0,0,w+2,2.6,3.6)}
 else if(k=='g'){// 화강암 판: 계단 받침 위에 다듬은 판, 금빛 글자
  const w=clamp(C*1.05,6.4,11);F.box(0,-1,0,w+2.4,1.3,3,0x7f7a70);F.box(0,.3,0,w+1.4,.35,2.2,0x999386);F.box(0,.65,0,w,2.6,1.1,0x4a4d52);F.box(0,3.25,0,w+.3,.22,1.4,0x8d887d);for(const s of[-1,1]){F.box(s*(w/2+.35),.65,0,.8,3.3,1.5,0x8d887d);F.box(s*(w/2+.35),3.95,0,1,.18,1.7,0xa39d91);B.neon.box(s*w*.3,.72,1.2,1.1,.1,.18,0xffe6b8)}F.box(0,.75,.57,w-.3,.06,.04,0xc9a24a);F.box(0,3.08,.57,w-.3,.06,.04,0xc9a24a);g(w*.94,2.2,1.95,.6,carve(t,S[2],'#e2bd62','#00000088'));for(let i=0;i<w+2;i++)F.geo(SPH,-w/2-.5+i,.35,1.75,i%2?0x5d8a3f:0x4f7a38,.55,.42,.42);addCol(0,0,w+1.6,2.2,4)}
 else if(k=='p'){// 세로 기둥판: 금속 틀에 빛나는 글자
  const h=clamp(C*1.15+2.2,6.5,11.5);F.box(0,-1,0,3.6,1.3,2.4,0x6d6a64);F.box(0,.3,0,2.5,h,.9,0x23282e);for(const s of[-1,1])F.box(s*1.3,.3,0,.16,h+.4,1.05,0xb9bec1);F.box(0,h+.3,0,2.9,.25,1.1,0xb9bec1);B.neon.box(0,h*.86+.55,.47,1.9,.05,.04,0xffd99a);B.neon.box(0,.5,.47,2.2,.12,.04,0x8fd0ff);for(const f of[1,-1])nw&&label(1.9,h*.8,x+f*.48*sin(ry),y+h*.45+.55,z+f*.48*cos(ry),ry+(f<0?PI:0),carveV(t,S[2],'#fff4dc'),1,1);g(2.1,.5,h-.12,.48,(G,W,H)=>{G.font=`700 ${H*.62}px 'Noto Sans KR',sans-serif`;G.fillStyle='#ffd99a';G.fillText(S[2],W/2,H*.52,W*.96)});addCol(0,0,3,1.4,h)}
 else{// 기와 얹은 나무 안내판
  const w=clamp(C*1.1,5.4,9);for(const s of[-1,1]){F.box(s*(w/2+.2),-1,0,.42,4.6,.42,0x6b3a24);F.box(s*(w/2+.2),-1,0,.8,1.4,.8,0x99938a)}F.box(0,1.15,0,w,2.1,.22,0x4a2c1c);F.box(0,1.02,0,w+.3,.16,.34,0x6b3a24);F.box(0,3.25,0,w+.6,.18,.4,0x6b3a24);F.prism([[-1.15,3.4],[0,4.35],[1.15,3.4]],w+1.8,0x3a4046);F.box(0,4.3,0,w+2,.2,.34,0x2c3136);for(let i=0;i<=w*1.6;i++)dt(-w/2-.8+i*(w+1.6)/(w*1.6),3.52,1.02,.16,.14,.3,0x2c3136);g(w*.92,1.9,2.2,.13,carve(t,S[2],'#f4e6c4','#00000099'));addCol(0,0,w+1,.9,4)}
 XF=null}
// 정문: 돌기둥 넷과 철 울타리, 홍살문, 색 아치
function signGate(n,x,z,ry,w,k){const y=hgt(x,z),F=B.flat;setP(x,y,z,ry);const yy=(u,v=0)=>{const[a,b]=xw(u,v);return hgt(a,b)-y};
 if(k=='s'){const c=0x9a9488,l=0xb3ac9d;for(const s of[-1,1]){for(const[u,h,b]of[[w/2,5.2,1.6],[w/2+4.6,4,1.2]]){const Y=yy(s*u);F.box(s*u,Y-1,0,b+.5,1.5,b+.5,0x7f796d);F.box(s*u,Y+.5,0,b,h-.5,b,c);for(let i=1;i<h-.6;i++)dt(s*u,Y+.5+i,0,b+.03,.05,b+.03,0x7f796d);F.box(s*u,Y+h,0,b+.5,.35,b+.5,l);F.box(s*u,Y+h+.35,0,b*.6,.3,b*.6,c);B.neon.geo(SPH,s*u,Y+h+1.05,0,0xfff0cf,.42,.42,.42);addCol(s*u,0,b,b,h+1)}
   for(let i=0;i<5;i++){const u=w/2+6.6+i*2.8,Y=yy(s*u);F.box(s*u,Y-1,0,2.8,1.9,.6,c);F.box(s*u,Y+.9,0,2.85,.12,.75,l);for(let j=0;j<5;j++)F.box(s*(u-1.1+j*.55),Y+1,0,.07,1.5,.07,0x23282b);F.box(s*u,Y+2.2,0,2.8,.07,.09,0x23282b);if(i%2)F.box(s*(u+1.4),Y,0,.5,2.8,.7,c)}addCol(s*(w/2+12.2),0,14,.7,2.6);
   {const Y=yy(s*w/2);for(let j=0;j<7;j++)F.box(s*(w/2-.9),Y+.2,-.7-j*.55,.07,2.9-j*.06,.07,0x23282b);for(const q of[.5,2.6])F.box(s*(w/2-.9),Y+q,-2.4,.09,.09,3.8,0x23282b)}}}
 else if(k=='k'){const c=0xa03a2c;for(const s of[-1,1]){const Y=yy(s*w/2);F.box(s*w/2,Y-1,0,1.1,1.6,1.1,0x9a9488);F.geo(CYL,s*w/2,Y+3.9,0,c,.32,6.8,.32);addCol(s*w/2,0,.9,.9,7)}for(const Y of[5.6,6.9])F.box(0,Y,0,w+1.6,.24,.3,c);for(let i=0;i<=w*1.8;i++)F.box(-w/2+i/1.8,5.5,0,.09,2.7+(abs(i/1.8-w/2)<.8?.7:0),.09,c);B.paint.geo(SPH,0,8.6,0,0xd8a93a,.5,.5,.16)}
 else if(k=='a'){const N=18,cs=[0xc94a3a,0xd9a33a,0x3a8a5a,0x3a6fae];for(let r=0;r<2;r++)for(let i=0;i<N;i++){const a=i/N*PI,b=(i+1)/N*PI,q=w/2+.4+r*.9,A=[-cos(a)*q,4+sin(a)*(3+r*.8)],D=[-cos(b)*q,4+sin(b)*(3+r*.8)];sub((A[0]+D[0])/2,0,0,()=>side([[A[0],A[1]],[D[0],D[1]],[D[0]*1.06,D[1]+.7],[A[0]*1.06,A[1]+.7]].map(p=>[p[0]-(A[0]+D[0])/2,p[1]]),.7,cs[(i+r)%4],0,0,0,'paint'));if(i%2)B.neon.geo(SPH,A[0],A[1]+.35,.45,0xffe9b0,.16,.16,.16)}for(const s of[-1,1]){F.box(s*(w/2+.7),-1,0,1.9,5.2,1.2,0x8d887d);addCol(s*(w/2+.7),0,1.9,1.2,5)}}
 XF=null}
// 앞을 큰길까지 비우고 진입로를 깐 뒤 정문과 표지석을 세운다
function frontage(){const lt=LMK.find(l=>l[0]=='롯데월드타워');if(lt){const r=nearRoad(lt[1],lt[2],e=>!e.br),p=at(r.e,r.s),a=Math.round(atan2(p.x-lt[1],p.z-lt[2])/(PI/2))*PI/2;FRT.push(['롯데월드타워',lt[1],lt[2],46,46,a,hgt(lt[1],lt[2])])}
 const BF={국회의사당:1,'63빌딩':1,국립중앙박물관:1,월드컵경기장:1,고려대학교:1,전쟁기념관:1,예술의전당:1};
 for(const[n,x,z,w,d,ry,y]of FRT){const S=sin(ry),K=cos(ry),W2=(u,v)=>[x+u*K+v*S,z-u*S+v*K],oc=(u,v)=>occ[gi(...W2(u,v))];let D=0;for(let v=d/2;v<d/2+120;v+=.8)if(GK[gi(...W2(0,v))]){D=v;break}
  const ok=D>0,V=ok?D:d/2+14,W=w*(BF[n]?1.25:.9),G=[],put=(u,v)=>{const q=gi(...W2(u,v));if(!occ[q]){occ[q]=3;return 1}};
  // 표지석 자리: 진입로 옆 길가부터 살핀다
  const st=FST[n],gt=st&&ok&&V-d/2>7?st[1]:'0',pw=min(9,w*.3),fit=(u,v,a,b)=>{for(let i=-a;i<=a;i+=1.2)for(let j=-b;j<=b;j+=1.2)if(oc(u+i,v+j)||GK[gi(...W2(u+i,v+j))])return 0;return 1};let sp=null;
  if(st){const hw=st[0]=='p'?2:5.2,U=pw/2+(gt=='s'?0:1)+hw+1;for(const v of[V-2.2,V-3,V-4.5,V-6,V-9,d/2+3.4,d/2+2.6]){for(const u of[U,-U,U+5,-U-5,U+12,-U-12,U+20,-U-20])if(v>d/2+1.8&&fit(u,v,hw,1.6)){sp=[u,v];break}if(sp)break}
   if(!sp)for(let r=0;r<w*.75+14&&!sp;r+=3)for(const s of[-1,1])for(let v=V+6;v>-d/2;v-=2)if(fit(s*r,v,hw,1.5)){sp=[s*r,v];break}}
  // 표지석과 정문을 가리는 가로수는 뽑는다
  {const cut=(u0,u1,v0,v1)=>{for(const L of TR)for(let i=L.length;i--;){const t=L[i],X=t[0]-x,Z=t[1]-z,u=X*K-Z*S,v=X*S+Z*K;if(u>u0&&u<u1&&v>v0&&v<v1){L.splice(i,1);const c=cells.get(floor(t[0]/24)+floor(t[1]/24)*1000);if(c)for(let j=c.length;j--;)if(abs(c[j].x-t[0])<.05&&abs(c[j].z-t[1])<.05&&c[j].a<.4)c.splice(j,1)}}};if(sp)cut(sp[0]-9,sp[0]+9,sp[1]-1,V+9);if(ok)cut(-pw/2-3,pw/2+3,d/2,V+9)}
  if(st&&!sp)console.warn('표지석 자리 없음',n);
  if(sp){const[a,b]=W2(...sp);for(let i=-5;i<=5;i+=1.2)for(let j=-2;j<=2;j+=1.2)put(sp[0]+i,sp[1]+j);later(a,b,ry,hgt(a,b),()=>signStone(n,a,b,ry))}
  // 진입로
  if(ok&&V-d/2>3){const N=Math.ceil((V-d/2)/2.4);let fr=1;for(let i=0;i<N;i++){const v0=lerp(d/2-1,V+.6,i/N),v1=lerp(d/2-1,V+.6,(i+1)/N),vm=(v0+v1)/2,[cx,cz]=W2(0,vm);if(i&&oc(0,vm)&&oc(0,vm)!=3){fr=0;break}const P=(u,v)=>{const[a,b]=W2(u,v);return[a,hgt(a,b)+.17,b]};XF=null;chunk(cx,cz);const a=pw/2;B.walk.poly([P(-a,v0),P(a,v0),P(a,v1),P(-a,v1)],[0,1,0],col(i%2?0xb9b2a4:0xaea798),[[0,v0/4],[pw/4,v0/4],[pw/4,v1/4],[0,v1/4]]);for(const s of[-1,1])B.flat.poly([P(s*a,v0),P(s*(a+.35),v0),P(s*(a+.35),v1),P(s*a,v1)].map(p=>[p[0],p[1]+.05,p[2]]),[0,1,0],col(0x8a8478));if(i%3==1&&i<N-1)for(const s of[-1,1]){const[lx,lz]=W2(s*(a+1.1),vm);if(!GK[gi(lx,lz)]){setP(lx,hgt(lx,lz),lz,ry);B.flat.box(0,0,0,.16,.9,.16,0x3a3f44);B.neon.box(0,.9,0,.24,.2,.24,0xffe6b8);XF=null}}}
   if(fr&&V-d/2>17&&st&&st[1]=='s')for(const s of[-1,1])for(let i=1;i<N-1;i++){const v0=lerp(d/2,V-6,i/N),v1=lerp(d/2,V-6,(i+1)/N),a=pw/2+1.8,b=min(W/2-3,a+w*.36);if(oc(s*b,v1)||oc(s*a,v1)||oc(s*b,v0))continue;if(sp&&s*sp[0]>a-6&&s*sp[0]<b+6&&sp[1]>v0-3&&sp[1]<v1+3)continue;const P=(u,v)=>{const[a,b]=W2(u,v);return[a,hgt(a,b)+.12,b]},[cx,cz]=W2(s*a,v0);XF=null;chunk(cx,cz);for(let q=0;q<3;q++){const u0=lerp(a,b,q/3),u1=lerp(a,b,(q+1)/3);B.flat.poly([P(s*u0,v0),P(s*u1,v0),P(s*u1,v1),P(s*u0,v1)],[0,1,0],col((i+q)%2?0x5c8a3e:0x64934a))}}
   if(fr&&gt!='0'){const gv=V-(gt=='s'&&V-d/2>13?7:gt=='s'&&V-d/2>10?5.4:2.2),[a,b]=W2(0,gv);let q=1;for(const s of[-1,1])if(GK[gi(...W2(s*(pw/2+1),gv))])q=0;if(q)later(a,b,ry,hgt(a,b),()=>signGate(n,a,b,ry,pw+1.6,gt))}}
  for(let v=d/2-1;v<V+1;v+=1.7)for(let u=-W/2;u<=W/2;u+=1.7)put(u,v);
  if(n!='서강대학교')/* 정문 앞 진입로에는 나무를 세우지 않는다 */for(let i=0;i<W/10;i++)for(const q of[-1,1]){const u=q*(W/2-2.5),v=d/2+4+i*9;if(v>V-4)break;const[a,b]=W2(u,v);if(occ[gi(a,b)]==3&&!(sp&&abs(sp[0]-u)<8&&abs(sp[1]-v)<5))tree(a,b,1,i%2)}}
 XF=null}
