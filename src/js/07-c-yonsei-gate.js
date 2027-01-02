/* ───────── 연세대학교 정문 ─────────  (07-buildings.js의 블록이 이어진다)
   사용자가 준 사진대로: 밝은 돌판에 짙은 빗금을 넣은 넓은 마당, 높이가 다른 화강암 벽기둥 넷, 금빛 글씨 이름돌,
   굽은 소나무 숲, 휘어진 짙은 돌계단 의자, 말뚝과 노란 점자 길. 좌표는 정문에서 x + 동쪽, z + 남쪽(성산로) */
{const X0=YX(YSA.gate[0]),Z0=YZ(YSA.gate[1]),w=(x,z)=>[X0+x,Z0+z],ok=(x,z)=>GK[gi(X0+x,Z0+z)]!=2,gy=(x,z)=>{const q=w(x,z);return hgt(...q)+(GK[gi(...q)]==1?.24:.1)},
 P3=(pts,c,up)=>B.flat.poly(pts.map(([x,z])=>[X0+x,gy(x,z)+up,Z0+z]),[0,1,0],col(c)),
 quad=(x0,x1,z0,z1,c,up)=>{const Q=[[x0,z0],[x0,z1],[x1,z1],[x1,z0]];if(Q.every(q=>ok(...q)))P3(Q,c,up)},
 put=(x,z,r,fn)=>{const q=w(x,z);setP(q[0],hgt(...q)+.08,q[1],r);fn();XF=null},bx=(x,y,z,W,H,D,c,m='flat')=>B[m].box(x,y,z,W,H,D,c),
 G1=0x8d918f,G2=0x6b6f6e,DK=0x35393b,YL=0xc98f22,R=29,Z1=-21,Z2=12;
 // 둘레 정리
 for(const Q of TR)for(let i=Q.length;i--;){const t=Q[i],x=t[0]-X0,z=t[1]-Z0;if(x<-34||x>34||z<Z1-1||z>9)continue;Q.splice(i,1);for(let n=0;n<9;n++){const c=cells.get(floor(t[0]/24)+n%3-1+(floor(t[1]/24)+floor(n/3)-1)*1000);if(c)for(let j=c.length;j--;)if(abs(c[j].x-t[0])<.05&&abs(c[j].z-t[1])<.05&&c[j].a<.4)c.splice(j,1)}}
 // 마당이 벌어지는 모양: 안쪽은 좁고 길가로 갈수록 넓다
 const wid=z=>z<-13?15:min(R,15+(z+13)*1.35);
 const PG0=(p,q)=>B.flat.poly(q>0?p:[...p].reverse(),[-.3*q,0,.95*q],col(0xa3a8a5));
 window.YGZ=(x,z)=>(x-=X0,z-=Z0,z>Z1-1&&z<9&&abs(x)<wid(z)+1.5); // 나중에 심는 나무가 마당에 서지 않게 (07-fill.js)
 chunk(X0,Z0);XF=null;
 for(let z=Z1;z<Z2;z+=2)for(let x=-30;x<30;x+=2){if(abs(x+1)>wid(z+1))continue;{const c=[0x757168,0x7e7a70,0x6f6b62,0x79756b][floor(hs2(x+70,z+70)*4)];if(z<-1)quad(x,x+2,z,z+2,c,0);else for(let a=0;a<4;a++)for(let b=0;b<4;b++)quad(x+a*.5,x+a*.5+.5,z+b*.5,z+b*.5+.5,c,0)};const k=gi(X0+x+1,Z0+z+1);if(!GK[k]&&occ[k]!=1)occ[k]=3}
 // 짙은 빗금
 {const seg=(x,z,a,l,W)=>{const c=cos(a),s=sin(a),n=Math.ceil(l/1.5);for(let i=0;i<n;i++){const f=i*l/n,g=(i+1)*l/n,Q=[[x+c*f-s*W/2,z+s*f+c*W/2],[x+c*g-s*W/2,z+s*g+c*W/2],[x+c*g+s*W/2,z+s*g-c*W/2],[x+c*f+s*W/2,z+s*f-c*W/2]];if(Q.every(q=>abs(q[0])<wid(q[1])-.6&&q[1]>Z1&&q[1]<Z2-.2&&ok(...q)))P3(Q,0x33383a,.03)}};
  for(let i=0;i<(touch?34:60);i++)seg((hs2(i,11)-.5)*54,Z1+hs2(i,12)*(Z2-Z1),[.62,-.55,.3,1.25][i%4],3+hs2(i,13)*5,.42+hs2(i,14)*.5)}
 // 노란 점자 길
 for(let x=-28;x<28;x+=1.5)quad(x,x+1.5,2,2.36,YL,.04);for(let z=-20;z<2;z+=1.5)quad(-2.4,-2.04,z,min(2,z+1.5),YL,.04);for(let z=2.4;z<6.4;z+=1)quad(-9.6,-8,z,z+1,YL,.04);for(let x=-15;x<-5;x+=1)quad(x,x+1,6.1,6.9,YL,.04);
 // 화강암 벽기둥 넷: 판석 몸통, 거친 짙은 돌 띠
 const pier=(x,z,W,H,D,st,op)=>put(x,z,0,()=>{bx(0,-1,0,W,H+1,D,G1);for(let y=1.1;y<H-.3;y+=1.15)bx(0,y,0,W+.03,.03,D+.03,G2);bx(W*.18*-st,0,0,.035,H,D+.03,G2);bx(0,H,0,W+.08,.1,D+.08,0xa3a7a4);
  const sx=st*(W/2-.5);for(const q of[-1,1])for(let y=0,i=0;y<H-.3;y+=.3,i++)bx(sx,y,q*(D/2+.04+hs2(i,x+40)*.07),.8,.27,.16,[DK,0x414648,0x2c3032][i%3]);
  if(op)bx(-sx*.7,0,D/2+.02,.8,1.9,.1,0x23282b);addCol(0,0,W,D,H)});
 pier(-15.4,-12.5,3.6,4,1.3,-1);pier(-8.6,-13.4,4,5.6,1.3,-1,1);pier(7.9,-12.8,2.5,6,2.2,-1);pier(15.6,-11.8,2.9,4.9,1.8,1);
 // 이름돌
 put(-21.5,-7.2,.12,()=>{bx(0,-1,0,6.6,3.1,.8,0x9ba19f);bx(0,2.1,0,6.7,.09,.9,0xb0b5b2);bx(0,-.4,.3,7.4,.7,1.6,G2);B.paint.geo(new T.CylinderGeometry(.5,.5,.08,18).rotateX(PI/2),-2.3,1.2,.42,0xc79a35);B.paint.geo(new T.CylinderGeometry(.38,.38,.1,18).rotateX(PI/2),-2.3,1.2,.43,0x8f6a1e);addCol(0,0,7.2,1.3,2.2)});
 {const[x,z]=w(-21.5,-7.2),y=hgt(x,z)+.08,a=.12;later(x,z,0,0,()=>label(4,1,x+.75*cos(a)+.43*sin(a),y+1.2,z-.75*sin(a)+.43*cos(a),a,(g,W,H)=>{g.fillStyle='#9ba19f';g.fillRect(0,0,W,H);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#8a6415';g.font=`900 ${H*.62}px ${FONT}`;g.fillText('연세대학교',W/2,H*.4,W*.94);g.font=`700 ${H*.2}px ${FONT}`;g.fillText('YONSEI UNIVERSITY',W/2,H*.84,W*.9)},1))}
 // 휘어진 짙은 돌계단 의자: 마당 가장자리를 따라 세 단
 for(const q of[-1,1])for(let i=0;i<12;i++){const z=-11+i*1.15,x=q*(wid(z)+.5);if(GK[gi(...w(x,z))]||q<0&&z>-10&&z<-4.4)continue;const a=-q*atan2(1.35,1);put(x,z,-a+0,()=>{for(let k=0;k<3;k++){bx(q*(k*.7+.35),-.5,0,.72,.5+(k+1)*.3,2.1,k%2?0x4c5153:0x3f4446);bx(q*(k*.7+.35),(k+1)*.3-.02,0,.74,.05,2.12,0x6e7476)}addCol(q*1,0,2.2,2,.95)})}
 // 굽은 소나무
 const pine=(x,z,H,n)=>{const q=w(x,z),k=gi(...q);if(GK[k]||occ[k]==1||solid(q[0],q[1],hgt(...q)+.5))return;put(x,z,hs2(n,1)*6.28,()=>{let a=0,y=-.3,bn=(hs2(n,2)-.5)*.5;const m=4,h=H/m;for(let i=0;i<m;i++){const t=bn*(i%2?-1:1)*1.3+(i==1?.18:0),dx=sin(t)*h,r=.27-.045*i;B.flat.geo(new T.CylinderGeometry(r-.045,r,h*1.06,7).rotateZ(-t),a+dx/2,y+cos(t)*h/2,0,i<2?0x4a3a2e:0x6e4630);a+=dx;y+=cos(t)*h;
    if(i>1)for(const s of[-1,1]){const L=1.3+hs2(n,i+s+3)*.8;B.flat.geo(new T.CylinderGeometry(.05,.1,L*1.2,5).rotateZ(-s*1.05),a+s*L*.5,y-.1,s*.2,0x6e4630)}}
   const N=touch?8:17;for(let i=0;i<N;i++){const t=i*2.4,r=i?1+hs2(n,i+20)*1.5:0,yy=y+.55-r*.5+hs2(n,i+40)*.8;B.flat.geo(SPH,a+cos(t)*r,yy,sin(t)*r,[0x1b331a,0x24421f,0x162b18,0x2d4e25][(i+n)%4],.85+hs2(i,n)*.35,.34,.75+hs2(n,i)*.35)}addCol(0,0,.55,.55,4)})};
 let n=0;for(const[x,z]of[[-19,-16.5],[-20.5,-11.5],[-25,-15],[-27,-10],[-31,-13.5],[-32.5,-7],[19,-15.5],[21.5,-11],[25.5,-15.5],[27,-9.5],[31.5,-12.5],[32.5,-6]])pine(x,z,6.6+hs2(n,9)*2.2,++n);
 // 소나무 아래 키 작은 나무
 for(const q of[-1,1])for(let i=0;i<(touch?10:24);i++){const z=-15+hs2(i,31)*15,x=q*(wid(z)+3.4+hs2(i,32)*5),k=gi(...w(x,z));if(GK[k]||occ[k]==1||occ[k]==3)continue;put(x,z,i,()=>B.flat.geo(SPH,0,.3,0,[0x33552a,0x446a34,0x56783a][i%3],.9,.5,.8))}
 // 오른쪽 언덕 정원: 줄지은 낮은 나무, 비스듬한 흰 담, 안내판, 파라솔
 for(let r=0;r<4;r++)for(let i=0;i<(touch?8:18);i++){const x=18.5+i*1.15+hs2(i,r+50)*.5,z=-20.5+r*3.1+i*.16,k=gi(...w(x,z));if(x<wid(z)+2.9||GK[k]||occ[k]==1||occ[k]==3)continue;put(x,z,i,()=>B.flat.geo(SPH,0,.28,0,[0x3d6330,0x4f7a3b,0x64904a,0x2f5328][(i+r)%4],.95,.5+hs2(i,r)*.25,.8))}
 {const a=w(18,-14.2),b=w(25,-16.4),ya=hgt(...a),yb=hgt(...b);if(occ[gi(...b)]!=1)later(...a,0,0,()=>{for(const q of[1,-1])PG0([[a[0],ya-.5,a[1]],[b[0],yb-.5,b[1]],[b[0],yb+.5,b[1]],[a[0],ya+2.3,a[1]]],q)})}
 for(const[x,z,c]of[[26.5,-2.2,0x3f9a92],[30.5,-.4,0x2f7f78]])if(!GK[gi(...w(x,z))])put(x,z,0,()=>{B.flat.box(0,0,0,.07,2.5,.07,0xd9d9d4);B.flat.geo(new T.CylinderGeometry(.08,1.8,.65,8),0,2.6,0,c);addCol(0,0,.2,.2,2.4)});
 // 짙은 말뚝과 흰 띠, 등기둥
 for(let i=0;i<9;i++){const x=-17+i*3.1;let z=7.4;while(z>2.8&&![[0,1.6],[1.4,.8],[-1.4,.8],[0,0]].every(q=>ok(x+q[0],z+q[1])))z-=.6;if(z<2.9)continue;put(x,z,0,()=>{B.flat.geo(CYL,0,.5,0,0x3c4144,.12,1,.12);for(const y of[.68,.82,.94])B.flat.geo(CYL,0,y,0,0xe8e8e2,.127,.06,.127);addCol(0,0,.26,.26,1)})}
 for(const[x,z]of[[-12.2,-3],[21.5,-6]])put(x,z,0,()=>{B.flat.geo(CYL,0,3.2,0,0x8b9295,.08,6.4,.08);bx(.5,6.3,0,1.3,.1,.26,0x8b9295);B.neon.box(.7,6.22,0,.8,.05,.2,0xfff0cf);addCol(0,0,.2,.2,5)});
 // 안쪽 안내판
 put(11.3,-14.5,0,()=>{bx(0,0,0,1.5,2.2,.14,0x24486e);bx(0,.3,.02,1.3,1.5,.14,0xdfe6ec);addCol(0,0,1.5,.3,2.2)})}
