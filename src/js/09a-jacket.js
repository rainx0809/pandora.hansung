/* ───────── 과잠 옷 모형 ─────────
   몸 모형의 겉면을 재서 그보다 조금 큰 야구점퍼를 짜고, 몸과 같은 뼈에 붙인다.
   그림 한 장: 위쪽은 몸통을 편 것(양 끝이 앞 여밈, 가운데가 등), 아래쪽은 소매 */
const JKG=new Map(),JKM=new Map();
function jkGeo(bd){if(JKG.has(bd))return JKG.get(bd);const B=pdec(bd),J=B.j,p=[],u=[],si=[],sw=[],ix=[],NA=touch?16:30,TWO=PI*2;
 const main=i=>{let b=0,m=-1;for(let c=0;c<4;c++)if(B.sw[i*4+c]>m){m=B.sw[i*4+c];b=B.si[i*4+c]}return b},T0=[],AR=[[],[]];
 for(let i=0;i<B.n;i++){const b=main(i),x=B.p[i*3],y=B.p[i*3+1];if((b==0||b==6||b==7||(b==2||b==3)&&abs(x)<J.aL[0]-.015)&&y>.78&&y<1.53)T0.push(i);if(b==2||b==4)AR[0].push(i);if(b==3||b==5)AR[1].push(i)}
 const near=(L,x,y,z)=>{let m=1e9,k=L[0];for(const i of L){const d=(B.p[i*3]-x)**2+(B.p[i*3+1]-y)**2*1.4+(B.p[i*3+2]-z)**2;if(d<m){m=d;k=i}}return k};
 // 고리마다 각도별 바깥 반지름을 잰 뒤 고르게 편다
 const ring=(L,y,h,cx,cz,of,n,sm=3)=>{const r=new Float32Array(n);for(const i of L){if(abs(B.p[i*3+1]-y)>h)continue;const dx=B.p[i*3]-cx,dz=B.p[i*3+2]-cz,d=hypot(dx,dz),a=((atan2(dx,dz)/TWO+1)%1)*n,k=Math.round(a)%n;for(const q of[-1,0,1]){const j=(k+q+n)%n;r[j]=max(r[j],d*(q?.985:1))}}let any=max(...r);if(!any)any=.06;for(let t=0;t<n;t++)if(!r[t]){let a=1;while(a<n&&!r[(t+a)%n]&&!r[(t-a+n)%n])a++;r[t]=r[(t+a)%n]||r[(t-a+n)%n]||any}for(let q=0;q<sm;q++){const o=r.slice();for(let t=0;t<n;t++)r[t]=max(o[t]*.55+(o[(t+1)%n]+o[(t+n-1)%n])*.225,o[t]*.96)}return r.map(v=>v+of)};
 const sheet=(L,rows,n)=>{const o=p.length/3;for(const R of rows)for(let j=0;j<=n;j++){const a=j/n*TWO,r=R.r[j%n],x=R.cx+sin(a)*r,z=R.cz+cos(a)*r,y=R.y+(R.dy?R.dy(a):0);p.push(x,y,z);u.push(j/n,1-R.v);const k=near(L,x,y,z);for(let c=0;c<4;c++){si.push(B.si[k*4+c]);sw.push(B.sw[k*4+c])}}for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){const q=o+i*(n+1)+j,m=q+n+1;ix.push(q,q+1,m,q+1,m+1,m)}};
 // 몸통: 아래 골지, 부푼 몸판, 어깨, 선 골지 깃
 const cz=.0,fm=bd[0]=='f',dk=fm?-.045:0,top=1.445,T1=(y,of,v,h=.026)=>({cx:0,cz,y,r:ring(T0,y,h,0,cz,of,NA),v}),rows=[],V=y=>lerp(.555,.03,clamp((y-.93)/(top-.93),0,1));
 rows.push(T1(fm?.842:.868,.012,.625));rows.push(T1(fm?.885:.9,.017,.585));rows.push(T1(.925,.018,.56));for(const[y,o]of touch?[[.96,.024],[1.05,.021],[1.18,.017],[1.3,.015],[1.36,.014],[1.41,.013]]:[[.942,.024],[.975,.027],[1.03,.023],[1.1,.019],[1.17,.017],[1.24,.016],[1.3,.015],[1.34,.015],[1.375,.014],[1.405,.013],[1.43,.011]])rows.push(T1(y+dk*clamp((y-.95)/.45,0,1),o,V(y)));
 {const c=ring(T0,1.452+dk,.02,0,cz,.01,NA,5).map(v=>min(v,fm?.074:.086));const dy=a=>-.022*max(0,cos(a))**2;rows.push({cx:0,cz:-.004,y:1.443+dk,r:c,v:.03,dy},{cx:0,cz:-.004,y:1.446+dk,r:c.map(v=>v+.004),v:.56,dy},{cx:0,cz:-.008,y:1.472+dk,r:c.map(v=>v*.94+.004),v:.622,dy:a=>-.034*max(0,cos(a))**2})}
 sheet(T0,rows,NA);
 // 소매: 어깨에서 손목까지, 팔꿈치와 손목 위가 조금 부푼다
 AR.forEach((L,s)=>{const S=s?J.aR:J.aL,n=touch?10:16,yb=S[1]-J.el,ye=yb-J.el*.8,rs=[],C=y=>{let x=0,z=0,c=0;for(const i of L)if(abs(B.p[i*3+1]-y)<.03){x+=B.p[i*3];z+=B.p[i*3+2];c++}return c?[x/c,z/c]:[S[0],S[2]]},f=touch?[0,.14,.3,.5,.62,.8,.9]:[0,.07,.14,.24,.34,.44,.52,.6,.7,.8,.87,.905];const Y=t=>lerp(S[1]+.035,ye,t);
  {const[x,z]=C(Y(.06));rs.push({cx:x*.97,cz:z,y:S[1]+.05,r:new Float32Array(n).fill(.018),v:.645})}
  for(const t of f){const y=Y(t),[x,z]=C(y);rs.push({cx:x,cz:z,y,r:ring(L,y,.026,x,z,t<.1?.011:t>.9?.012:.011+.006*sin(t*9)**2*(t>.3?1:.3)+(t>.75?.005:0),n,4),v:lerp(.65,.9,t/.905)})}
  for(const[t,o,v]of[[.925,.009,.915],[.97,.007,.955],[1,.006,.99]]){const y=Y(t),[x,z]=C(y);rs.push({cx:x,cz:z,y,r:ring(L,y,.022,x,z,o,n,5).map(q=>min(q,.052)),v})}
  rs.reverse();sheet(L,rs,n)});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));g.setIndex(ix);g.computeVertexNormals();
 // 이음매의 법선을 맞춘다
 {const P=g.attributes.position,N=g.attributes.normal,M=new Map();for(let i=0;i<P.count;i++){const k=P.getX(i).toFixed(4)+P.getY(i).toFixed(4)+P.getZ(i).toFixed(4);if(M.has(k)){const j=M.get(k),x=N.getX(i)+N.getX(j),y=N.getY(i)+N.getY(j),z=N.getZ(i)+N.getZ(j),l=hypot(x,y,z)||1;N.setXYZ(i,x/l,y/l,z/l);N.setXYZ(j,x/l,y/l,z/l)}else M.set(k,i)}}
 g.boundingSphere=new T.Sphere(new T.Vector3(0,.9,0),1.5);JKG.set(bd,g);return g}
const JKF='"Arial Black","Archivo Black",Impact,'+"sans-serif";
function jkMat(v,dept){const key=v[0]+dept;if(JKM.has(key))return JKM.get(key);const S=1024,hx=c=>'#'+c.toString(16).padStart(6,'0'),sh=(c,k)=>'#'+[c>>16,c>>8&255,c&255].map(q=>clamp(q*k|0,0,255).toString(16).padStart(2,'0')).join(''),[,bc,sc,tc,ch,nm]=v;
 const c=cv(S,S,g=>{const rib=(y,h)=>{g.fillStyle=hx(bc);g.fillRect(0,y,S,h);for(let x=0;x<S;x+=7){g.fillStyle=sh(bc,.62);g.fillRect(x,y,2.5,h);g.fillStyle=sh(bc,1.28);g.fillRect(x+3.5,y,1.5,h)}g.fillStyle=hx(tc);for(const t of[.28,.58]){g.globalAlpha=.95;g.fillRect(0,y+h*t,S,h*.14)}g.globalAlpha=1};
  // 몸판: 멜턴 울
  g.fillStyle=hx(bc);g.fillRect(0,0,S,600);for(let i=0;i<9000;i++){g.fillStyle=i%2?'#ffffff0d':'#00000016';g.fillRect(hs2(i,1)*S,hs2(i,2)*600,1+hs2(i,3)*3,1.5)}
  {const q=g.createLinearGradient(0,470,0,575);q.addColorStop(0,'#0000');q.addColorStop(1,'#0006');g.fillStyle=q;g.fillRect(0,470,S,105)}
  for(const x of[256,768]){g.strokeStyle='#0005';g.lineWidth=3;g.beginPath();g.moveTo(x,250);g.lineTo(x,570);g.stroke()}
  rib(570,66);
  // 앞 여밈과 똑딱단추
  for(const x of[0,S]){g.fillStyle=sh(bc,.72);g.fillRect(x-24,0,48,570);g.fillStyle='#0008';g.fillRect(x-25,0,2,570);g.fillRect(x+23,0,2,570);g.fillRect(x-1.5,0,3,570);for(let i=0;i<6;i++){const y=64+i*92;g.fillStyle='#0007';g.beginPath();g.arc(x+1,y+2,13,0,7);g.fill();g.fillStyle=hx(tc);g.beginPath();g.arc(x,y,12,0,7);g.fill();g.strokeStyle='#0004';g.lineWidth=2;g.beginPath();g.arc(x,y,7,0,7);g.stroke()}}
  // 비스듬한 가죽 주머니 입구
  for(const s of[-1,1]){g.save();g.translate(s>0?132:S-132,430);g.rotate(s*.32);g.fillStyle='#0008';g.fillRect(-11,-56,26,116);g.fillStyle=hx(sc);g.fillRect(-10,-56,20,112);g.strokeStyle='#0004';g.lineWidth=2;g.strokeRect(-6,-52,12,104);g.restore()}
  // 보풀 글자: 테두리 펠트 위에 도톰한 글자
  g.textAlign='center';g.textBaseline='middle';const pat=(t,x,y,px,rot=0,w=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.font=`900 ${px}px ${JKF}`;if(w){const m=g.measureText(t).width;if(m>w)g.scale(w/m,1)}g.lineJoin='round';g.strokeStyle='#0006';g.lineWidth=px*.2;g.strokeText(t,2,4);g.strokeStyle=sh(bc,.55);g.lineWidth=px*.17;g.strokeText(t,0,0);g.fillStyle=hx(tc);g.fillText(t,0,0);g.restore()};
  pat(ch,104,205,92);g.font=`800 19px ${JKF}`;g.fillStyle=hx(tc);g.fillText(dept,S-108,205);
  {const n=nm.length,px=clamp(330/n,42,74),st=min(px*.95,270/n),R=380;[...nm].forEach((q,i)=>{const a=(i-(n-1)/2)*st/R;pat(q,512+sin(a)*R,140+R*(1-cos(a)),px,a)})}
  pat('UNIV.',512,212,34);pat(ch,512,312,138);pat(dept,512,424,36,0,300);
  // 소매: 크림색 가죽, 잔주름과 봉제선
  g.fillStyle=hx(sc);g.fillRect(0,640,S,300);for(let i=0;i<70;i++){const x=hs2(i,5)*S,y=650+hs2(i,6)*270,l=40+hs2(i,7)*120;g.strokeStyle=i%2?'#0000000f':'#ffffff22';g.lineWidth=4+hs2(i,8)*7;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y+14*(hs2(i,9)-.5),x+l,y+6);g.stroke()}g.fillStyle='#0003';g.fillRect(0,655,S,3);g.fillRect(508,640,3,290);
  {const q=g.createLinearGradient(0,870,0,930);q.addColorStop(0,'#0000');q.addColorStop(1,'#0004');g.fillStyle=q;g.fillRect(0,870,S,60)}rib(930,94)});
 const m=M({map:tex(c),roughness:.78,envMapIntensity:.5,side:T.DoubleSide,skinning:true});JKM.set(key,m);return m}
