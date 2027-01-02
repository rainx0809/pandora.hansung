/* ───────── 63빌딩 ─────────
   실제 평면(OpenStreetMap): 60×26m 판이 249m까지 곧게 서고, 넓은 두 면에 8.5m씩 치마가 덧붙어 40층 언저리까지 오목하게 휘어 올라간다.
   짧은 두 면에는 세로 심이 튀어나와 있다. 옆 별관은 반투명 이중유리로 감싼 미술관. 정면이 +z, 높이는 여의도 다른 탑과 같은 비율(0.83)
   T63: 전망층 자리 {x,z,s,c,y}. 04의 twAt이 바닥으로 쓴다 */
const H63=207,F63=198.6,X63=-13;
function b63(){const H=H63,F=F63,W=44,X=X63,hw=W/2,D=y=>9.5+6.3*(1-min(1,y/(H*.6)))**1.75,G=[0xffecb8,0xffe2a0,0xfff3cf,0xf7d78e,0xffe9b0],dk=0xb99a62,fr=0xd9bd80,ws=0xf1eee6,R=(i,j)=>hs2(i*1.7+3,j*2.3+1);
 const face=(m,x0,x1,y0,y1,s,o,c)=>{const a=D(y0)+o,b=D(y1)+o,n=[0,(a-b)/(y1-y0),s],L=hypot(n[1],1),q=s>0?[[x0,y0,a],[x1,y0,a],[x1,y1,b],[x0,y1,b]]:[[x1,y0,-a],[x0,y0,-a],[x0,y1,-b],[x1,y1,-b]],u=(x1-x0)/8;B[m].poly(q.map(p=>[p[0]+X,p[1],p[2]]),n.map(v=>v/L),col(c),[[x0/8,y0/12],[x0/8+u,y0/12],[x0/8+u,y1/12],[x0/8,y1/12]])};
 // 짧은 면: z0..z1 사이를 아래위 폭에 맞춘 조각
 const end=(m,f0,f1,y0,y1,s,o,c)=>{const p=(f,y)=>[X+s*(hw+o),y,f(D(y))],q=s>0?[p(f1,y0),p(f0,y0),p(f0,y1),p(f1,y1)]:[p(f0,y0),p(f1,y0),p(f1,y1),p(f0,y1)];B[m].poly(q,[s,0,0],col(c),q.map(v=>[v[2]/8,v[1]/12]))};
 const ys=[6.6];while(ys[ys.length-1]<H-.1)ys.push(min(H,ys[ys.length-1]+(ys.length<16?8.35:9.9)));
 // 금빛 유리판: 판마다 비치는 빛이 조금씩 다르다
 const nc=touch?4:8;for(let j=0;j<ys.length-1;j++)for(const s of[1,-1]){for(let i=0;i<nc;i++)face('glass',-hw+W*i/nc,-hw+W*(i+1)/nc,ys[j],ys[j+1],s,0,G[floor(R(i+(s>0?0:20),j)*5)]);end('glass',d=>-d,d=>-4.4,ys[j],ys[j+1],s,0,G[floor(R(j,s+40)*5)]);end('glass',d=>4.4,d=>d,ys[j],ys[j+1],s,0,G[floor(R(j,s+50)*5)])}
 // 층마다 가로줄, 창 사이 세로 살. 휘는 아래쪽은 잘게 나눈다
 for(let y=9.9,k=0;y<H-1;y+=touch?6.6:3.3,k++)for(const s of[1,-1]){face('paint',-hw,hw,y,y+.42,s,.07,dk);end('paint',d=>-d-.06,d=>-4.4,y,y+.42,s,.07,dk);end('paint',d=>4.4,d=>d+.06,y,y+.42,s,.07,dk)}
 const mv=[6.6,17,29,42,57,74,94,H*.6,H],nm=touch?8:16;for(let i=0;i<=nm;i++){const x=-hw+W*i/nm,w=i%4?.13:.24;for(let j=0;j<mv.length-1;j++)for(const s of[1,-1])face('paint',max(-hw,x-w),min(hw,x+w),mv[j],mv[j+1],s,.13,i%4?fr:0xe0b258)}
 for(const s of[1,-1]){for(let j=0;j<mv.length-1;j++)for(const q of[-1,1]){const f=k=>d=>q*(d-k);end('paint',q>0?f(.45):f(0),q>0?f(0):f(.45),mv[j],mv[j+1],s,.12,0xe0b258);if(!touch){const g=d=>q*(4.4+(d-4.4)*.5);end('paint',d=>g(d)-.12,d=>g(d)+.12,mv[j],mv[j+1],s,.12,fr)}}
  // 세로 심과 양옆의 어두운 홈
  for(const q of[-1,1])B.paint.box(X+s*(hw+.1),6.6,q*4,.5,H-6.6,.8,0x3b2a14);B.glass.box(X+s*(hw+.9),0,0,2,H+1.5,7.2,0xf0cf88,0,12);for(let y=9.9;y<H;y+=touch?6.6:3.3)B.paint.box(X+s*(hw+.9),y,0,2.16,.34,7.3,dk);for(const q of[-1,0,1])B.paint.box(X+s*(hw+1.92),6.6,q*2.4,.12,H-6,.2,fr);B.paint.box(X+s*(hw+.9),H+1.5,0,2.3,.5,7.5,0xc9973f)}
 // 아래 세 층: 돌기둥과 로비 유리
 {const d=D(3)*2;B.flat.box(X,-5,0,W+3,5.3,d+3.2,0x8f8b82);B.glassB.box(X,.3,0,W-1.2,6.3,d-2.6,0x7f8f8e,0,12);B.neon.box(X,5.7,0,W-1.6,.25,d-2.4,0xffdf9a);for(const s of[1,-1])for(let i=0;i<=8;i++)B.flat.box(X-hw+.7+i*(W-1.4)/8,.3,s*(D(4)-.55),1.3,6.4,1.5,0xa39684);for(const s of[-1,1])for(const q of[-1,0,1])B.flat.box(X+s*(hw-.5),.3,q*9,1.3,6.4,1.4,0xa39684);B.flat.box(X,6.3,0,W+.5,.75,D(6)*2+.5,0xb3a691)}
 // 지붕: 흰 기계실, 헬기장, 안테나
 {B.flat.flat(X,H+.02,0,W,19,0x7d7a72);for(const s of[1,-1]){B.paint.box(X,H-.2,s*9.3,W+.3,1.3,.5,0xe0b258);B.paint.box(X+s*(hw-.1),H-.2,0,.5,1.3,19,0xe0b258)}B.flat.box(X,H,0,W*.72,3.4,10.5,ws);B.flat.box(X-8,H+3.4,0,12,1.4,8,0xd8d5cc);const a=XF;XF={...a,x:a.x+(X+8)*a.c,z:a.z-(X+8)*a.s};heli(H+6.2,5.4);XF=a;for(const[x,h]of[[-14,19],[-11.5,11]]){B.paint.box(X+x,H+3.4,0,.55,h*.5,.55,0xf0efea);B.paint.box(X+x,H+3.4+h*.5,0,.3,h*.5,.3,0xd6402f);B.blink.box(X+x,H+3.4+h,0,.7,.9,.7,0xff3a2a)}for(const s of[-1,1])for(const q of[-1,1])B.blink.box(X+s*(hw-.6),H+1.2,q*8.9,.6,.6,.6,0xff3a2a)}
 // 밤 조명: 꼭대기 띠와 모서리를 따라 오르는 금빛 줄
 for(const s of[1,-1]){B.neon.box(X,H-1.1,s*9.66,W-1,.35,.08,0xffc860);for(let j=0;j<mv.length-1;j++)for(const q of[-1,1])face('neon',q>0?hw-.16:-hw,q>0?hw:-hw+.16,mv[j],mv[j+1],s,.2,0xffb648)}
 // ── 전망층: 안에서는 바깥 유리가 보이지 않아 서울이 훤히 보인다 ──
 {B.flat.box(X,F-.5,0,W-.5,.5,18.4,0x4a3f36);for(let i=-5;i<=5;i++)for(let j=-2;j<=2;j++)B.flat.flat(X+i*3.9,F+.012,j*3.55,3.82,3.48,(i+j)&1?0x77695a:0x6a5d50);const y1=H-3.1;B.flat.box(X,y1,0,W-.5,.3,18.4,0xcfc9bd);B.flat.poly([[X-hw+.3,y1-.01,-9.1],[X+hw-.3,y1-.01,-9.1],[X+hw-.3,y1-.01,9.1],[X-hw+.3,y1-.01,9.1]],[0,-1,0],col(0xb9b3a7));
  for(const s of[1,-1]){for(let i=0;i<=8;i++)B.flat.box(X-hw+.35+i*(W-.7)/8,F,s*9,.22,y1-F,.24,0x6b5330);B.flat.box(X,F,s*8.95,W-.6,.5,.35,0x8a7250);B.flat.box(X,F+1.05,s*8.6,W-1.4,.07,.09,0xd8b46a);for(let i=0;i<=16;i++)B.flat.box(X-hw+.8+i*(W-1.6)/16,F,s*8.6,.05,1.05,.05,0xb9bec2);B.neon.box(X,y1-.14,s*7.9,W-3,.1,.18,0xffe3ae);for(const q of[-1,1]){B.flat.box(X+s*(hw-.35),F,q*9,.3,y1-F,.3,0x6b5330);B.flat.box(X+s*(hw-.35),F,q*4.2,.22,y1-F,.22,0x6b5330)}B.flat.box(X+s*(hw-.4),F,0,.4,y1-F,7.6,0x84694a);B.flat.box(X+s*(hw-.75),F+1.05,0,.09,.07,17,0xd8b46a)}
  // 가운데 승강기 심과 그림
  B.flat.box(X,F,0,15,y1-F,4.6,0xe6e1d6);for(const s of[1,-1]){for(const x of[-2.2,2.2]){B.flat.box(X+x,F,s*2.34,1.9,2.5,.08,0x9a7c46);B.flat.box(X+x,F,s*2.4,.05,2.5,.05,0x4a3a20);B.neon.box(X+x,F+2.7,s*2.36,.6,.2,.05,0xffb02e)}for(const x of[-5.9,5.9]){B.flat.box(X+x,F+.9,s*2.35,2.3,1.9,.08,0x2a2622);for(let k=0;k<7;k++)B.paint.box(X+x-.8+hs2(k,x)*1.6,F+1.05+hs2(k,x+3)*1.1,s*2.41,.3+hs2(k,9)*.5,.25+hs2(k,8)*.4,.02,[0xc24a2a,0x2f6fa8,0xe0b040,0x3a7a5a,0xd8d2c4,0x6a3f7a,0xd98a4a][k])}}
  // 망원경과 긴 의자
  for(const s of[1,-1])for(const x of[-16,-6,6,16]){B.flat.box(X+x,F,s*7.5,.34,.08,.34,0x3a4046);B.flat.box(X+x,F,s*7.5,.1,1.15,.1,0x3a4046);B.paint.box(X+x,F+1.15,s*7.55,.34,.28,.62,0x1f5f8a);for(const q of[-.09,.09])B.paint.box(X+x+q,F+1.2,s*7.95,.12,.14,.3,0xd9dcdd);if(abs(x)>6)B.flat.box(X+x-s*3.4,F,s*5,2.6,.45,.7,0x8a5f3a)}}
 // ── 별관: 아래는 물러난 유리, 위는 기와 골처럼 물결치는 반투명 이중유리 띠 ──
 {const cx=25,w=20,d=41,h0=4.3,h1=12.6,gl=0x6d8f9e,n=touch?3:5;B.flat.box(cx,-5,0,w+1,5.3,d+1,0x8f8b82);B.glassB.box(cx,.3,0,w-2.2,h0,d-2.2,0x8fa3a8,0,12);for(const s of[1,-1]){for(let i=0;i<=5;i++)B.flat.box(cx-w/2+1.2+i*(w-2.4)/5,.3,s*(d/2-1),.28,h0,.3,0xd9dad6);for(let i=0;i<=10;i++)B.flat.box(cx+s*(w/2-1),.3,-d/2+1.2+i*(d-2.4)/10,.3,h0,.28,0xd9dad6)}
  B.flat.box(cx,h0,0,w+.3,.35,d+.3,0xe4e4df);B.flat.box(cx,h1,0,w+.3,.5,d+.3,0xe4e4df);B.neon.box(cx,h0+.36,0,w-.5,h1-h0-.4,d-.5,0x93a8ae);B.neon.box(cx,h0-.06,0,w-.3,.08,d-.3,0xfff2d4);
  const flute=(x,z,ry,L)=>{const k=Math.round(L/1.7),b=L/k,S=sin(ry),C=cos(ry);for(let i=0;i<k;i++)for(let t=0;t<n;t++){const a0=-1.15+2.3*t/n,a1=-1.15+2.3*(t+1)/n,f=a=>[-L/2+(i+.5)*b+sin(a)/sin(1.15)*b*.47,(cos(a)-cos(1.15))*.8+.12],p=f(a0),q=f(a1),m=(a0+a1)/2,V=(p,y)=>[x+p[0]*C+p[1]*S,y,z-p[0]*S+p[1]*C];B.paint.poly([V(p,h0+.35),V(q,h0+.35),V(q,h1),V(p,h1)],[sin(m)*C+cos(m)*S,0,-sin(m)*S+cos(m)*C],col([gl,0x7c9fae,0x61828f][(i+t)%3]))}};
  flute(cx,d/2,0,w);flute(cx,-d/2,PI,w);flute(cx+w/2,0,PI/2,d);flute(cx-w/2,0,-PI/2,d);
  // 옥상 정원과 식당
  B.flat.flat(cx,h1+.52,0,w-.6,d-.6,0x9a8468);B.flat.flat(cx-4,h1+.55,6,8,20,0x5f7d3c);B.glassB.box(cx+3,h1+.5,-9,11,3.6,15,0x9db4b8,0,12);B.flat.box(cx+3,h1+4.1,-9,13,.4,17,0xe4e4df);B.neon.box(cx+3,h1+3.9,-9,10.6,.12,14.6,0xffe9c0);for(let i=0;i<(touch?8:20);i++)B.flat.geo(SPH,cx-7.4+hs2(i,2)*6.6,h1+.7,-3+hs2(i,6)*18.4,[0x4b6a2e,0x5f7f38,0x7a8a42][i%3],.55,.5,.55);for(const q of[1,-1]){B.flat.box(cx,h1+1.35,q*(d/2-.1),w,.08,.08,0xb9bec2);B.flat.box(cx+q*(w/2-.1),h1+1.35,0,.08,.08,d,0xb9bec2)}for(let i=0;i<4;i++){B.flat.box(cx+6,h1+.5,3+i*4,.07,2.2,.07,0xe4e4df);B.flat.geo(new T.ConeGeometry(1.3,.5,8),cx+6,h1+2.9,3+i*4,i%2?0xe2dccd:0xc98f3a)}
  // 본관과 잇는 갈색 대리석 홀, 모서리의 둥근 유리
  B.flat.box(12,-5,-1,6.4,5.3,26,0x8f8b82);B.gr.box(12,.3,-2,6.2,9,23,0x6d5440,0,3.2);B.flat.box(12,9.3,-2,6.6,.5,23.4,0x8a7056);B.glassB.geo?B.glassB.geo(new T.CylinderGeometry(3.3,3.3,9.6,touch?14:26),12,5.1,10.4,0x8fb0b4):0;B.flat.geo(new T.CylinderGeometry(3.6,3.6,.5,26),12,10,10.4,0xd9c08a);for(let i=0;i<9;i++){const a=-1.5+i*.375;B.flat.box(12+sin(a)*3.35,.3,10.4+cos(a)*3.35,.12,9.5,.12,0xc9973f)}
  // 미술관 입구
  B.flat.box(cx,3.5,d/2+1.2,9,.35,4,0xe4e4df);B.neon.wall(cx,.3,d/2-.95,7,3.1,0,0xfff0d2);for(let i=-2;i<=2;i++)B.flat.box(cx+i*1.75,.3,d/2-.9,.08,3.1,.08,0x3a4146);addCol(cx,0,w,d,h1+1);addCol(12,-1,6.6,26,10)}
 // 본관 현관: 금빛 차양과 회전문, 계단
 {const z=D(2);B.paint.box(X,5.1,z+2.6,17,.5,6.4,0xc9973f);B.neon.box(X,5.02,z+2.6,15.6,.08,5.4,0xffe6b0);for(const s of[-1,1])B.flat.box(X+s*7.8,.1,z+5,.7,5.1,.7,0xa39684);B.neon.wall(X,.3,z-.1,12,4.4,0,0xffe9c0);for(let i=-3;i<=3;i++)B.flat.box(X+i*2,.3,z,.1,4.4,.12,0x6b5330);B.glow.flat(X,.33,z+5,24,12,0xffd9a0);for(const s of[-1,1]){B.glassB.box(X+s*3,.3,z+.5,2.2,3,1.9,0xa9bcbd,0,12);B.flat.box(X+s*3,3.3,z+.5,2.5,.3,2.2,0xc9973f)}}
 // 충돌: 치마, 판, 전망층 난간과 승강기 심
 addCol(X,0,W,D(2)*2,70);addCol(X,0,W+3,20,F-2.5);{colUp=1;const a=XF;XF={...a,y:a.y+F};for(const s of[1,-1]){addCol(X,s*9.1,W,1.2,3.4);addCol(X+s*(hw-.3),0,1.2,19,3.4);for(const x of[-16,-6,6,16]){addCol(X+x,s*7.6,.5,.7,1.3);if(abs(x)>6)addCol(X+x-s*3.4,s*5,2.6,.7,.5)}}addCol(X,0,15,4.6,4.8);XF={...a,y:a.y+F+5.2};addCol(X,0,W,20,10);XF=a;colUp=0}
 // 글씨
 const at2=(u,v)=>[XF.x+u*XF.c+v*XF.s,XF.z-u*XF.s+v*XF.c],ry=atan2(XF.s,XF.c);for(const s of[1,-1]){const[a,b]=at2(X,s*9.95);BIG.push([a,XF.y+H-7.5,b,ry+(s>0?0:PI),'63','#fff6da',13])}{const[a,b]=at2(X,D(2)+5.95);BIG.push([a,XF.y+6.3,b,ry,'63 SQUARE','#5a3f14',11]);const[c,e]=at2(25,21.9);BIG.push([c,XF.y+h1b(),e,ry,'퐁피듀센터 한성','#22262a',13])}}
const h1b=()=>4.95;
// 승강기로 전망층에 오르내린다
function t63Use(){if(!T63)return null;const a=P.x-T63.x,b=P.z-T63.z;if(abs(a)>60||abs(b)>60)return null;const u=a*T63.c-b*T63.s,v=a*T63.s+b*T63.c,go=(U,V2,y,t)=>()=>{sfx.door();P.x=T63.x+U*T63.c+V2*T63.s;P.z=T63.z-U*T63.s+V2*T63.c;P.gy=y??hgt(P.x,P.z);P.y=0;P.vy=0;P.h=cy=atan2(T63.s,T63.c);cp=.1;lookT=-3;chT=0;if(t)news(t);sfx.bell&&sfx.bell()};
 if(P.gy>150)return abs(u)<4&&abs(v)<4.4?{txt:'승강기로 내려가기',fn:go(0,20.5)}:null;return abs(u)<7&&v>15&&v<21?{txt:'63빌딩 전망층 올라가기',fn:go(0,4.2,T63.y,'63빌딩 60층 전망층')}:null}
function t63Step(dt){if(!T63)return;const on=hypot(P.x-T63.x,P.z-T63.z)<40&&P.gy>150&&!inR;if(on&&!T63.p){T63.p=[];for(const[i,[u,v,h]]of[[-11,7.3,0],[-9.9,7.4,.3],[11,7.3,0],[13,-7.3,PI],[-12,-7.3,PI],[2,-7.2,PI]].slice(0,touch?3:6).entries()){const b=mkBody(LOOKS[(i*5+3)%LOOKS.length]);b.g.position.set(T63.x+u*T63.c+v*T63.s,T63.y,T63.z-u*T63.s+v*T63.c);b.g.rotation.y=atan2(T63.s,T63.c)+h;b.q=i;XB.push(b);T63.p.push(b)}}if(T63.p)for(const b of T63.p){b.g.visible=on;if(on){pose(b,0,dt);b.b.rotation.y=sin(clockT*.5+b.q*2)*.4}}}
