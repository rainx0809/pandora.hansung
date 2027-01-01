/* ───────── 서강대학교 정문 ─────────
   현판을 단 화강암 문기둥 넷과 철문, 가운데 차단기 섬, 남쪽에 경비초소(지도의 '정문경비초소' 자리)와 정문공원 담장.
   u: 문을 밖에서 안으로 볼 때 가로(+가 남쪽 공원), v: + 가 백범로 쪽 */
// 문 안팎의 넓은 진입로인가 (탑에서 잰 자리)
function sgIn(x,z){const a=x+25.5,b=z+12.2,S=-.882,K=-.471,u=a*K-b*S,v=a*S+b*K;return abs(u)<6.9&&v>-7.5&&v<14}
function sogangGate([ax,az]){const gx=ax-25.5,gz=az-12.2,ry=atan2(-.88,-.47),S=sin(ry),K=cos(ry),W=(u,v)=>[gx+u*K+v*S,gz-u*S+v*K];
  for(let u=-17;u<13;u+=.9)for(const v of[-1,0,1]){const q=gi(...W(u,v));if(!occ[q])occ[q]=3}
  for(let u=12;u<19;u+=.9)for(let v=-9;v<-4;v+=.9){const q=gi(...W(u,v));if(!occ[q])occ[q]=3}
  later(gx,gz,ry,hgt(gx,gz),()=>{const F=B.flat,y0=hgt(gx,gz),Y=(u,v=0)=>hgt(...W(u,v))-y0,st=0xcfc8ba,ca=0xe4dfd3,ba=0x8d877b,ir=0x22262a,mr=0x8c1c26;
    // 문기둥: 받침, 돌 줄눈, 갓돌, 등
    const pil=(u,h,b,v=0)=>{const y=Y(u,v);F.box(u,y-1.5,v,b+.5,2.1,b+.5,ba);F.box(u,y+.6,v,b,h-.6,b,st);for(let i=1;i*.85<h-.8;i++)F.box(u,y+.6+i*.85,v,b+.03,.045,b+.03,0xa9a294);F.box(u,y+h,v,b+.35,.22,b+.35,ca);F.box(u,y+h+.22,v,b+.6,.3,b+.6,st);F.box(u,y+h+.52,v,b*.7,.22,b*.7,ca);B.neon.box(u,y+h+.74,v,.55,.5,.55,0xffe9c0);F.box(u,y+h+1.24,v,.75,.1,.75,ir);addCol(u,v,b+.3,b+.3,h+1)};
    for(const s of[-1,1]){pil(s*8.1,5.4,1.7);pil(s*11.9,4.2,1.2)}
    // 철문: 활짝 열어 안쪽으로 접은 두 짝, 그리고 쪽문
    const leaf=(u,v,l,d,h)=>{const y=Y(u,v);for(let i=0;i<=l/.42;i++){const t=i*.42,x=d?u:u+t,z=d?v-t:v;F.box(x,y+.18,z,.06,h-.18+sin(t/l*PI)*.35,.06,ir);F.geo(SPH,x,y+h+.06+sin(t/l*PI)*.35,z,0xb08a3c,.07,.12,.07)}for(const q of[.3,1.2,h-.25])F.box(d?u:u+l/2,y+q,d?v-l/2:v,d?.08:l,.09,d?l:.08,ir);F.box(d?u:u+l/2,y+.3,d?v-l/2:v,d?.05:l,.9,d?l:.05,0x2c3136)};
    for(const s of[-1,1]){leaf(s*7.1,-1,5.6,1,2.9);addCol(s*7.1,-3.8,.25,5.6,3);leaf(s>0?9.1:-11.2,0,.9,0,2.3)}
    // 갈라진 진입로 사이를 아스팔트로 메운다
    {const X=XF;XF=null;for(let u=-7;u<7;u+=1.4)for(let v=-7;v<12;v+=1.25){const C=W(u+.7,v+.6);if(GK[gi(...C)])continue;const P=(a,b)=>{const[x,z]=W(a,b);return[x,hgt(x,z)+.16,z]};chunk(...C);B.flat.poly([P(u,v),P(u+1.4,v),P(u+1.4,v+1.25),P(u,v+1.25)],[0,1,0],col(0x4d5054))}XF=X}
    // 가운데 섬: 차단기 두 대와 안내판
    {const y=Y(0,-3);F.box(0,y-.6,-3,1.5,.85,7.4,0xb9b3a6);for(const z of[.55,-6.55])F.box(0,y+.25,z,1.1,.7,.12,0xe0b23a);for(const s of[-1,1]){const z=-3+s*1.5;F.box(s*.25,y+.25,z,.42,1.15,.5,0xe9e6df);F.box(s*.25,y+1.02,z+.26,.36,.14,.02,mr);const t=1.25,n=9,L=5;for(let i=0;i<n;i++){const a=i/n*L,b=(i+1)/n*L;F.poly([[s*.25+s*cos(t)*a*1,y+1.15+sin(t)*a-.06,z+.06],[s*.25+s*cos(t)*b,y+1.15+sin(t)*b-.06,z+.06],[s*.25+s*cos(t)*b,y+1.15+sin(t)*b+.08,z+.06],[s*.25+s*cos(t)*a,y+1.15+sin(t)*a+.08,z+.06]],[0,0,1],col(i%2?0xd8382c:0xf4f2ec));F.poly([[s*.25+s*cos(t)*a*1,y+1.15+sin(t)*a-.06,z-.02],[s*.25+s*cos(t)*b,y+1.15+sin(t)*b-.06,z-.02],[s*.25+s*cos(t)*b,y+1.15+sin(t)*b+.08,z-.02],[s*.25+s*cos(t)*a,y+1.15+sin(t)*a+.08,z-.02]],[0,0,-1],col(i%2?0xd8382c:0xf4f2ec))}}F.box(0,y+.25,-5.4,.34,1.5,.34,0x2b2f33);B.neon.box(0,y+1.3,-5.22,.24,.34,.04,0x7fd0ff);addCol(0,-3,1.3,7,1.6)}
    // 담장: 돌 밑단 위에 철책. 남쪽은 표지석 뒤로 물러나 돈다
    const wall=(u0,v0,u1,v1)=>{const l=hypot(u1-u0,v1-v0),n=Math.ceil(l/2.6),a=atan2(u1-u0,v1-v0);for(let i=0;i<n;i++){const t=(i+.5)/n,u=lerp(u0,u1,t),v=lerp(v0,v1,t),y=Y(u,v),w=l/n;const X=XF;const[x,z]=W(u,v);setP(x,y0+y,z,ry+a);B.flat.box(0,-1.5,0,.55,2.4,w+.02,st);B.flat.box(0,.9,0,.75,.14,w+.02,ca);for(let j=0;j<5;j++)B.flat.box(0,1.04,(j-2)*w/5,.06,1.15,.06,ir);for(const q of[1.25,2.05])B.flat.box(0,q,0,.07,.07,w,ir);if(i)B.flat.box(0,-1,-w/2,.6,3.35,.5,st);addCol(0,0,.6,w,2.4);XF=X}};
    wall(12.5,0,15,-2.4);wall(15,-2.4,27,-2.4);wall(-12.5,0,-16,-.4);
    // 경비초소
    {const u=15.3,v=-6.4,y=Y(u,v);F.box(u,y-1.5,v,4.2,1.75,3.4,ba);F.box(u,y+.25,v,3.8,.95,3,st);B.glassB.box(u,y+1.2,v,3.7,1.35,2.9,0x8fb0bd);for(const a of[-1,1])for(const b of[-1,1])F.box(u+a*1.85,y+.25,v+b*1.45,.18,2.35,.18,0x3a3f44);F.box(u,y+2.55,v,4.9,.3,4.1,0x3b3f44);F.box(u,y+2.85,v,4.5,.1,3.7,0x6f7478);B.neon.box(u,y+2.48,v,2.6,.06,1.8,0xfff0cf);F.box(u-1.92,y+.25,v+.3,.06,2.2,.95,0x4a5056);addCol(u,v,4,3.2,3)}
    // 현판과 간판
    const plate=(u,y,w,h,v,dr)=>{const[x,z]=W(u,v);label(w,h,x,y0+Y(u)+y,z,ry,dr,1)};
    plate(8.1,3.05,.95,3.5,.89,(g,w,h)=>{g.fillStyle='#17191b';g.fillRect(0,0,w,h);g.strokeStyle='#c9a24a';g.lineWidth=10;g.strokeRect(16,16,w-32,h-32);g.fillStyle='#f2dfae';g.font=`700 ${h*.155}px "Gowun Batang",${FONT}`;[...'서강대학교'].forEach((c,i)=>g.fillText(c,w/2,h*(.13+i*.185)))});
    plate(-8.1,3.05,.95,3.5,.89,(g,w,h)=>{g.fillStyle='#17191b';g.fillRect(0,0,w,h);g.strokeStyle='#c9a24a';g.lineWidth=10;g.strokeRect(16,16,w-32,h-32);g.save();g.translate(w/2,h/2);g.rotate(PI/2);g.fillStyle='#f2dfae';g.font=`700 ${w*.36}px ${FONT}`;g.fillText('SOGANG',0,-w*.19);g.fillText('UNIVERSITY',0,w*.21);g.restore()});
    plate(15.3,2.7,1.6,.3,-4.33,(g,w,h)=>{g.fillStyle='#3b3f44';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font=`700 ${h*.72}px ${FONT}`;g.fillText('정문 안내',w/2,h*.54)});
    // 담장 앞 보도와 맞닿은 터는 판석으로 깐다
    {const X=XF;XF=null;for(const[u0,u1]of[[-16,-7],[7,28]])for(let u=u0;u<u1;u+=1.5)for(let v=u>13?-2.2:-1;v<12;v+=1.5){const C=W(u+.75,v+.75);if(GK[gi(...C)]||occ[gi(...C)]==1||CRD.some(p=>p.some(q=>hypot(q[0]-C[0],q[1]-C[1])<q[2]+.5)))continue;const P=(a,b)=>{const[x,z]=W(a,b);return[x,hgt(x,z)+.1,z]};chunk(...C);B.walk.poly([P(u,v),P(u+1.5,v),P(u+1.5,v+1.5),P(u,v+1.5)],[0,1,0],col((Math.round(u/1.5)+Math.round(v/1.5))%2?0xb9b2a4:0xaea798),[[0,0],[1,0],[1,1],[0,1]])}XF=X}
    // 정문공원: 담장 안쪽 빈 땅을 잔디와 꽃밭으로
    {const X=XF;XF=null;for(let u=12.5;u<28;u+=1.5)for(let v=-3;v>-17;v-=1.5){const C=W(u+.75,v-.75);if(GK[gi(...C)]||CRD.some(p=>p.some(q=>hypot(q[0]-C[0],q[1]-C[1])<q[2]+1.3))||abs(u-15)<3.4&&abs(v+6.2)<3)continue;const P=(a,b)=>{const[x,z]=W(a,b);return[x,hgt(x,z)+.11,z]};chunk(...C);B.flat.poly([P(u,v),P(u+1.5,v),P(u+1.5,v-1.5),P(u,v-1.5)],[0,1,0],col((Math.round(u/1.5)+Math.round(v/1.5))%2?0x5f8f40:0x67974a));if(!touch&&v>-4.6&&u>18)for(let k=0;k<3;k++){const[x,z]=W(u+.3+k*.45,v-.5);B.flat.geo(SPH,x,hgt(x,z)+.3,z,[0xd8467a,0xf0c04a,0x4f8a3c,0xe8e4ee][(k+Math.round(u))%4],.26,.24,.26)}}XF=X}
  })}
