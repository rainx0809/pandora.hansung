
 // ═════ 서울역 ═════
 // 붉은 벽돌 옛 역사, 선로 위에 뜬 유리 역사, 승강장 셋과 선로 여섯, 광장. 동쪽(한강대로)을 바라본다. (x: 동, z: 남)
 {const[sx,sz]=STA0,Y=STAY,Q=touch?2:1,h1=(i,k)=>hs2(i*1.37+k,k*2.11+i),GR=0xc4baa6,GR2=0xb3a993,SL=0x474c50,GN=0x4d8672,GN2=0x3f7463,pcS=[0xe8402f,0xf2c230,0x2f8fd0,0x3f9a5c,0xf08a3a],BR=[0x9a4a38,0x8c4131,0xa65440,0x934534,0x7f3a2c,0x9f5140];
  const at0=(x,z,ry,fn)=>{setP(sx+x,Y,sz+z,ry);fn();XF=null},lt=(x,z,ry,fn)=>later(sx+x,sz+z,ry,Y,fn);
  for(let x=-101;x<=13;x++)for(let z=-94;z<=180;z++){const q=gi(sx+x,sz+z);if((x<-40||z>-44&&z<74)&&occ[q]!=1)occ[q]=3}
  mapB.push([sx-27,sz-14,20,52,0],[sx-64,sz+39,68,46,0]);

  // ── 옛 역사 ──
  // 벽돌을 한 장씩 쌓은 벽 한 면. 가운데가 (x,z), 바깥이 +z
  const bw=(x,y,z,w,h,ry,sd,hole)=>sub(x,z,ry,()=>{B.flat.wall(0,y,0,w,h,0,0x6b4a3e);const nx=max(1,Math.round(w/1.05/Q)),ny=max(1,Math.round(h/.4/Q)),bx=w/nx,by=h/ny;for(let j=0;j<ny;j++)for(let i=0;i<nx+j%2;i++){const a=max(0,(i-(j%2)/2)*bx)+.03,b=min(w,(i+1-(j%2)/2)*bx)-.03;if(b-a<.08||hole&&hole((a+b)/2-w/2,y+(j+.5)*by))continue;B.flat.wall((a+b)/2-w/2,y+j*by+.025,.03,b-a,by-.05,0,BR[floor(h1(i+sd,j)*6)])}});
  const blk=(w,h,d,x,z,sd,y=0)=>{box(x,y,z,w-.1,h,d-.1,0x6b4a3e);bw(x,y,z+d/2,w,h,0,sd);bw(x,y,z-d/2,w,h,PI,sd+3);bw(x+w/2,y,z,d,h,PI/2,sd+7);bw(x-w/2,y,z,d,h,-PI/2,sd+11)};
  // 모서리 돌, 돌림띠
  const quo=(x,z,y0,y1,s=1.05)=>{for(let y=y0,i=0;y<y1-.2;y+=.8,i++)box(x,y,z,s+(i%2?.24:0),.74,s+(i%2?0:.24),i%2?GR:GR2)},band=(w,d,x,z,y,h=.36,o=.22,c=GR)=>box(x,y,z,w+o*2,h,d+o*2,c);
  // 돌테 두른 세로 창. arch면 위가 둥글다
  const wn=(x,y,z,w,h,ry,arch,lit)=>sub(x,z,ry,()=>{box(0,y-.24,.12,w+.7,.24,.42,GR);for(const s of[-1,1])box(s*(w/2+.14),y,.08,.28,h,.3,GR);if(lit)B.neon.wall(0,y,.09,w,h,0,0x7a5a30);else B.flat.wall(0,y,.09,w,h,0,0x24323a);box(0,y,.12,.07,h,.07,0xd9d2c2);for(let k=1;k<floor(h/.75);k++)box(0,y+k*.75,.12,w,.06,.07,0xd9d2c2);
   if(arch){const r=w/2,n=10;for(let i=0;i<n;i++){const a=PI*i/n,b=PI*(i+1)/n,p=(R,t,zz)=>[cos(t)*R,y+h+sin(t)*R,zz];B.flat.poly([[0,y+h,.09],p(r,a,.09),p(r,b,.09)],[0,0,1],col(0x24323a));B.flat.poly([p(r,a,.2),p(r+.32,a,.2),p(r+.32,b,.2),p(r,b,.2)],[0,0,1],col(i%2?GR:GR2))}box(0,y+h+r-.05,.16,.34,.5,.34,GR)}else{box(0,y+h,.1,w+.7,.34,.36,GR);box(0,y+h+.05,.16,.36,.46,.4,GR2)}});
  // 가운데 큰 반원창: 돌 문살 둘로 나뉜 목욕탕 창
  const big=(x,y,z,r,ry)=>sub(x,z,ry,()=>{const n=26,p=(R,t,zz)=>[cos(t)*R,y+sin(t)*R,zz];for(let i=0;i<n;i++){const a=PI*i/n,b=PI*(i+1)/n;B.flat.poly([[0,y,.1],p(r,a,.1),p(r,b,.1)],[0,0,1],col(0x26353e));for(const[r0,r1,zz,c]of[[r,r+.75,.42,i%2?GR:GR2],[r+.75,r+1,.56,0xd2c9b6]]){B.flat.poly([p(r0,a,zz),p(r1,a,zz),p(r1,b,zz),p(r0,b,zz)],[0,0,1],col(c));B.flat.poly([p(r0,a,zz),p(r0,b,zz),p(r0,b,.05),p(r0,a,.05)],[0,-1,0],col(0x8f866f))}}
    for(const s of[-1,1])box(s*r*.36,y,.26,.62,r*.93,.42,GR);for(let k=1;k<5;k++){const h=k*r/5,w=sqrt(max(0,r*r-h*h));box(0,y+h,.16,w*2,.1,.1,0xd9d2c2)}for(let k=-7;k<8;k++){const X=k*r/8;box(X,y,.15,.07,sqrt(r*r-X*X),.08,0xd9d2c2)}box(0,y-.5,.3,r*2+2.4,.5,.8,GR);box(0,y+r+.4,.5,.9,1.5,.7,GR2);for(let k=0;k<3;k++)B.neon.wall((k-1)*r*.62,y+.3,.115,r*.4,r*.3,0,0x6a4f2c)});
  const rib=(r,x,y,z,k,c,c2,n)=>{dome(r,x,y,z,c,k);for(let i=0;i<n;i++){const a=i/n*6.2832;for(let j=0;j<7;j++){const t=j/7*1.45,u=(j+1)/7*1.45,p=(t,o)=>[x+cos(a+o)*cos(t)*(r+.09),y+sin(t)*(r+.09)*k,z+sin(a+o)*cos(t)*(r+.09)],w=.035;B.flat.poly([p(t,-w),p(t,w),p(u,w),p(u,-w)],[cos(a)*cos(t),sin(t),sin(a)*cos(t)],col(c2))}}};
  const mans=(w,d,x,z,y,h)=>{const i=1.5,a=[[-w/2-.4,-d/2-.4],[w/2+.4,-d/2-.4],[w/2+.4,d/2+.4],[-w/2-.4,d/2+.4]],b=[[-w/2+i,-d/2+i],[w/2-i,-d/2+i],[w/2-i,d/2-i],[-w/2+i,d/2-i]];for(let k=0;k<4;k++){const q=(k+1)%4,n=[[0,.5,-1],[1,.5,0],[0,.5,1],[-1,.5,0]][k];for(let r=0;r<6;r++){const f=(m,t)=>[x+lerp(a[m][0],b[m][0],t),y+h*t,z+lerp(a[m][1],b[m][1],t)];B.flat.poly([f(k,r/6),f(q,r/6),f(q,(r+1)/6),f(k,(r+1)/6)],n,col(r%2?SL:0x3e4347))}}B.flat.poly(b.map(p=>[x+p[0],y+h,z+p[1]]).reverse(),[0,1,0],col(0x5a6064));box(x,y+h-.05,z,w-i*2+.3,.22,.3,GN)};
  const OX=-27.5,OZ=-14;at0(OX,OZ,PI/2,()=>{for(const a of[-25.5,25.5])for(const b of[-7,9])box(a,-3,b,1,3,1,GR2);door('sta',0,14.2,'옛 서울역 대합실');nameP('문화역서울 284',4.62,13.35,'#33475c ')});
  lt(OX,OZ,PI/2,()=>{box(0,-4,0,55,4.5,21,0xa79d8a);box(0,-4,3,21,4.62,21.6,0xa79d8a);
   for(const s of[-1,1]){
    // 날개채
    const x=s*15.2;blk(13,9.4,15,x,-.5,s*5+20);box(x,.45,-.5,13.2,1.1,15.3,GR2);for(const y of[4.7,8.9])band(13,15,x,-.5,y,y>8?.6:.4,y>8?.5:.2);mans(13,15,x,-.5,9.5,4.4);
    for(let i=0;i<4;i++){const a=x-4.6+i*3.05;wn(a,1.9,7.02,1.35,2.1,0,0,i==1);wn(a,5.6,7.02,1.35,2.3,0,1,(i+s)%3==0);wn(a,1.9,-8.02,1.35,2.1,PI,0,0);wn(a,5.6,-8.02,1.35,2.3,PI,1,i==2)}
    for(const i of[-1,0,1])sub(x+i*4,5.9,0,()=>{box(0,10.1,0,1.9,1.7,2.3,GR);B.flat.wall(0,10.35,1.17,1.15,1.15,0,0x24323a);box(0,10.35,1.19,.07,1.15,.06,0xd9d2c2);B.flat.prism([[-1.3,0],[-.7,.75],[0,1],[.7,.75],[1.3,0]],2.7,GN,0,0,11.8,0,PI/2)});
    // 끝채: 박공과 둥근 창
    const e=s*24.4;blk(6,10.4,18,e,0,s*9+40);box(e,.45,0,6.3,1.1,18.3,GR2);for(const a of[-1,1])for(const b of[-1,1])quo(e+a*2.75,b*8.75,1.5,10.4);band(6,18,e,0,4.7,.4,.2);band(6,18,e,0,10,.7,.55);
    for(const f of[1,-1]){wn(e,1.9,f*9.02,1.9,2.2,f>0?0:PI,0,s>0);wn(e,5.7,f*9.02,1.9,2.4,f>0?0:PI,1,0);sub(e,f*9.05,f>0?0:PI,()=>{B.flat.prism([[-3.5,0],[0,2.7],[3.5,0]],1,GR,0,0,10.7,-.3,PI/2);B.flat.poly([[-2.5,11,.23],[2.5,11,.23],[0,12.8,.23]],[0,0,1],col(BR[0]));cyl(.42,.42,.2,0,11.5,.2,GR)})}
    for(let i=0;i<4;i++)for(const y of[1.9,5.7])wn(s*27.42,y,-6+i*4,1.35,2.2,s*PI/2,y>3,(i+y)%3==0);mans(6,18,e,0,10.7,3.4);
    for(const[a,b]of[[x-4,-4],[x+4,-4]]){box(a,12,b,1.1,3.6,1.1,BR[1]);box(a,15.5,b,1.4,.4,1.4,GR)}
    addCol(x,-.5,13,15,14);addCol(e,0,6,18,14)}
   // 가운데채
   const W=17.4,D=20.4,H=15.4,z0=2;blk(W,H,D,0,z0,70);box(0,.45,z0,W+.4,1.3,D+.4,GR2);for(let y=2.6;y<H-3;y+=1.6)for(const s of[-1,1]){box(s*(W/2-1.4),y,z0+D/2+.08,2.6,.42,.2,GR);box(s*(W/2+.08),y,z0+D/2-1.4,.2,.42,2.6,GR)}
   for(const a of[-1,1])for(const b of[-1,1])quo(a*(W/2-.4),z0+b*(D/2-.4),1.7,H-.6,1.2);band(W,D,0,z0,H-1,.5,.35);band(W,D,0,z0,H-.4,.7,.75);
   big(0,6.9,z0+D/2+.02,5.4,0);big(0,6.9,z0-D/2-.02,5.4,PI);
   // 앞 박공
   sub(0,z0+D/2-.6,0,()=>{B.flat.prism([[-6.6,0],[-5.4,1.4],[0,3.7],[5.4,1.4],[6.6,0]],1.6,GR,0,0,H+.2,0,PI/2);B.flat.poly([[-4.6,H+.6,.83],[4.6,H+.6,.83],[4.2,H+1.5,.83],[0,H+3.2,.83],[-4.2,H+1.5,.83]],[0,0,1],col(BR[1]));B.flat.geo(new T.CylinderGeometry(.8,.8,.3,20).rotateX(PI/2),0,H+1.7,.85,GR);box(0,H+3.6,0,1,1.2,1.7,GR2)});
   // 네 귀퉁이 작은 탑
   for(const a of[-1,1])for(const b of[-1,1])sub(a*(W/2-1.4),z0+b*(D/2-1.4),0,()=>{blk(2.7,3.4,2.7,0,0,90+a+b*2,H+.2);for(const i of[-1,1])for(const j of[-1,1])box(i*1.25,H+.2,j*1.25,.5,3.4,.5,GR);for(let k=0;k<4;k++)sub(0,0,k*PI/2,()=>{box(0,H+.9,1.38,1.1,1.9,.1,GR);B.flat.wall(0,H+1.05,1.45,.8,1.6,0,0x26353e)});box(0,H+3.6,0,3.5,.45,3.5,GR);cyl(1.25,1.4,.6,0,H+4,0,GR,'flat',16);rib(1.35,0,H+4.6,0,1.15,GN,GN2,8);cyl(.1,.22,1.1,0,H+6.1,0,GN2,'flat',8);B.flat.geo(SPH,0,H+7.3,0,GN2,.2,.2,.2)});
   // 큰 돔
   box(0,H+.2,z0,13,1.6,13,GR2);cyl(6.5,6.9,.7,0,H+1.8,z0,GR,'flat',40);cyl(5.9,5.9,2.6,0,H+2.5,z0,BR[0],'flat',40);for(let i=0;i<16;i++){const a=i/16*6.2832,S=sin(a),K=cos(a);sub(S*5.95,z0+K*5.95,a,()=>{B.flat.geo(new T.CylinderGeometry(.72,.72,.2,18).rotateX(PI/2),0,H+3.8,0,GR);B.flat.geo(new T.CylinderGeometry(.5,.5,.24,18).rotateX(PI/2),0,H+3.8,.02,0x26353e)});sub(sin(a+.196)*6,z0+cos(a+.196)*6,a+.196,()=>box(0,H+2.5,0,.5,2.6,.3,GR))}
   cyl(6.6,6.3,.55,0,H+5.1,z0,GR,'flat',40);rib(6.3,0,H+5.6,z0,.86,GN,GN2,24);cyl(1.3,1.6,.5,0,H+10.8,z0,GN2,'flat',20);for(let i=0;i<8;i++){const a=i*PI/4;box(cos(a)*.95,H+11.2,z0+sin(a)*.95,.2,1.5,.2,0xd2c9b6)}cyl(1.25,1.25,.25,0,H+12.7,z0,GN2,'flat',20);rib(1.15,0,H+12.9,z0,1.1,GN,GN2,8);cyl(.05,.12,2.4,0,H+14.1,z0,GN2,'flat',8);
   // 옆면 창
   for(const s of[-1,1])for(const z of[z0+7.2])for(const y of[1.9,7])wn(s*(W/2+.03),y,z,1.5,2.6,s*PI/2,1,0);
   // 현관 처마, 문, 큰 시계
   const zf=z0+D/2;box(0,-1,zf+2,16,1.2,5,0xb5ab97);for(let i=0;i<4;i++)box(0,-1.2,zf+4.7+i*.5,17,1.25-i*.22,.55,0xbeb4a0);for(const s of[-1,1])for(const x of[2.4,6.4]){box(s*x,.2,zf+3.2,.9,3.9,.9,GR);box(s*x,.2,zf+3.2,1.15,.6,1.15,GR2);box(s*x,3.8,zf+3.2,1.2,.35,1.2,GR2);addCol(s*x,zf+3.2,.9,.9,4)}box(0,4.1,zf+2,15.6,1.1,4,GR);box(0,5.15,zf+2,16.2,.28,4.6,GR2);box(0,5.4,zf+2,15.4,.1,3.8,GN2);
   for(let i=-1;i<2;i++){B.neon.wall(i*4.4,.3,zf+.12,2.7,3.3,0,0x9a7038);for(const k of[-.67,.67])box(i*4.4+k,.3,zf+.16,1.2,3.3,.08,0x4a2f1e);for(const k of[-.67,.67])B.neon.wall(i*4.4+k,1.5,zf+.22,.8,1.7,0,0xc99a58);box(i*4.4,3.6,zf+.2,3.3,.35,.4,GR)}
   sub(0,zf+3.6,0,()=>{box(0,5.4,0,2.9,.5,1.1,GR);B.flat.geo(new T.CylinderGeometry(1.32,1.32,.7,32).rotateX(PI/2),0,7.1,0,0x3a3228);B.neon.geo(new T.CylinderGeometry(1.14,1.14,.74,32).rotateX(PI/2),0,7.1,0,0xf6efdc);for(const f of[1,-1])sub(0,0,f>0?0:PI,()=>{for(let i=0;i<12;i++){const a=i*PI/6;B.flat.box(sin(a)*.95,7.1+cos(a)*.95-.08,.39,.07,.16,.02,0x1c1c1e)}box(0,7.05,.4,.08,.75,.03,0x1c1c1e);box(.26,7.06,.41,.6,.08,.03,0x1c1c1e)});for(const s of[-1,1])box(s*1.35,5.8,0,.5,.8,.7,GR2)});
   addCol(0,z0,W,D,H+2);addCol(0,z0,11,11,H+10)});

  // ── KTX 역사 ── 앞면은 땅까지 내려오는 유리벽, 뒤는 선로 위로 다리처럼 걸친다
  const HX=-63,HZ=39;at0(-29,HZ,PI/2,()=>{for(const a of[-14,0,14])door('sta',a,4.4,'서울역 대합실');0});
  lt(HX,HZ,PI/2,()=>{const L=46,z1=34,z2=-35,wh=0xe6e9ea,st=0xb9c1c5,FY=8.4,rf=z=>{const t=(z-z2)/(z1+9-z2);return 17+9.5*t*t+1.6*sin(t*PI)};
   box(0,FY-1.4,-2.4,L,1.4,65,0xb4b8b8);for(let i=0;i<9;i++)box(-L/2+3+i*5,FY-2.2,-2.4,.6,.9,65,0x8f979b);
   // 앞 홀
   box(0,-4,31.6,L,4.15,5.2,0xaaa598);B.neon.wall(0,.4,28.4,L-2,5.6,0,0x8a7a58);
   const n=touch?16:31;for(let i=0;i<n;i++){const x=-L/2+i*L/(n-1),t=rf(z1);box(x,0,z1,.16,t,.42,wh);if(i%5==0){box(x,0,z1-1.6,.5,t,.5,st);for(let y=4;y<t-1;y+=4)box(x,y,z1-.8,.12,.12,1.6,st)}}
   B.glassB.poly([[-L/2,0,z1-.05],[L/2,0,z1-.05],[L/2,rf(z1),z1-.05],[-L/2,rf(z1),z1-.05]],[0,0,1],col(0x9fc6d6),[[0,0],[L/12,0],[L/12,rf(z1)/12],[0,rf(z1)/12]]);for(let y=2.9;y<rf(z1)-1;y+=1.9)box(0,y,z1+.08,L,.12,.24,wh);
   for(const s of[-1,1]){const m=touch?8:14;for(let i=0;i<m;i++){const a=lerp(z2,z1,i/m),b=lerp(z2,z1,(i+1)/m),y=a<27?FY:0;B.glassB.poly(s>0?[[L/2,y,b],[L/2,y,a],[L/2,rf(a),a],[L/2,rf(b),b]]:[[-L/2,y,a],[-L/2,y,b],[-L/2,rf(b),b],[-L/2,rf(a),a]],[s,0,0],col(0xa6c8d4),[[a/12,y/12],[b/12,y/12],[b/12,rf(b)/12],[a/12,rf(a)/12]]);box(s*(L/2+.08),y,a,.3,rf(a)-y,.22,wh)}for(let y=FY+2.6;y<17;y+=2.6)box(s*(L/2+.1),y,(z1+z2)/2,.2,.12,z1-z2,wh);box(s*(L/2-.2),FY-1.6,-2.4,.9,1.9,65,wh)}
   B.glassB.poly([[L/2,FY,z2],[-L/2,FY,z2],[-L/2,rf(z2),z2],[L/2,rf(z2),z2]],[0,0,-1],col(0xa6c8d4),[[0,.7],[L/12,.7],[L/12,rf(z2)/12],[0,rf(z2)/12]]);
   // 물결치듯 앞으로 솟는 지붕
   const m=touch?12:24,ez=z1+9;for(let i=0;i<m;i++){const a=lerp(z2-3,ez,i/m),b=lerp(z2-3,ez,(i+1)/m),A=rf(a),C=rf(b),w=L/2+2.4,q=(o,y0)=>[[-w,A+y0,a],[-w,C+y0,b],[w,C+y0,b],[w,A+y0,a]];const sl=(C-A)/(b-a);B.paint.poly(q(0,.95),[0,1,-sl],col(i%2?0xd3d9dc:0xc9d0d4));B.flat.poly(q(0,0).reverse(),[0,-1,sl],col(0xe9ebea));for(const s of[-1,1])B.paint.poly([[s*w,A,a],[s*w,C,b],[s*w,C+.95,b],[s*w,A+.95,a]],[s,0,0],col(0xf0f2f3));
     if(i%2==0&&i>1&&i<m-4)B.glassB.poly([[-L*.3,A+1,a],[-L*.3,C+1,b],[L*.3,C+1,b],[L*.3,A+1,a]],[0,1,-sl],col(0x8fb4c4),[[0,0],[0,.25],[2.3,.25],[2.3,0]])}box(0,rf(ez)-.05,ez,L+4.8,1.05,.35,0xf4f6f6);B.neon.box(0,rf(ez)-.2,ez-.3,L+4,.14,.2,0xdff0ff);
   for(let i=0;i<10;i++){const x=-L/2+2.5+i*(L-5)/9;sub(x,0,PI/2,()=>{beam(-z1+.2,rf(z1)-6,-ez+1,rf(ez-1)-.2,.34,.3,wh,0);beam(-z1+.2,rf(z1)-3,-ez+4,rf(ez-4)-.2,.22,.24,st,0)})}
   // 앞 기둥, 회전문, 처마, 에스컬레이터, 전광판
   for(let i=0;i<5;i++){const x=-18+i*9;cyl(.5,.62,rf(ez-3),x,0,ez-3,wh,'flat',18);addCol(x,ez-3,1.2,1.2,20)}
   for(const x of[-14,0,14]){box(x,3.6,z1+1.7,8,.35,3.6,wh);B.neon.box(x,3.5,z1+1.7,7,.08,.3,0xffffff);box(x,3.95,z1+3.2,7.6,.8,.2,0x1b4f9c);for(const s of[-1,1]){cyl(1.2,1.2,2.9,x+s*1.9,.1,z1+.5,0xbfe0ea,'glass',20);cyl(1.25,1.25,.35,x+s*1.9,3,z1+.5,0x3a4046,'flat',20);box(x+s*1.9,.1,z1+.5,2.3,2.8,.06,0x8f979c)}}
   for(const x of[-7,7])sub(x,30.6,0,()=>{for(let i=0;i<22;i++)box(-5+i*.46,-.6,0,.48,.9+i*.38,1.5,i%2?0x4a5054:0x5b6266);for(const s of[-1,1])beam(-5,1.1,5.1,9.5,.7,.08,0xa9c6d0,s*.85)});
   box(0,11.4,28.6,16,3.6,.3,0x10151b);for(let i=0;i<5;i++)for(let k=0;k<4;k++)B.neon.box(-6+k*4,11.8+i*.62,28.8,[2.4,3,1.6,2.6][k],.26,.04,[0xffc257,0xf4f4f2,0x7fe0a0,0xffc257][(i+k)%4]);
   // 옆 벽돌: 표 파는 곳과 가게가 든 아래층
   for(const s of[-1,1])box(s*(L/2-2),0,25.6,4,FY,6,0xc9c5bb);
   // 승강장 쪽 다리 기둥
   for(const z of[11,-7,-25])for(const x of[-18,-6,6,18]){cyl(.55,.55,FY-2,x,0,z,0xb9bfc1,'flat',14);addCol(x,z,1.1,1.1,FY)}
   addCol(0,31,L,7,24);{const X=XF;setP(X.x,X.y+FY+.4,X.z,PI/2);colUp=1;addCol(0,-5,L,66,16);colUp=0;XF=X}box(-L/2+6,rf(-10)+.8,-14,7,2.4,9,st);box(L/2-6,rf(-10)+.8,-14,7,2.4,9,st)});

  // ── 선로와 승강장 ──
  const PZ0=-76,PZ1=156,SG=58,TR=[-46.5,-57.5,-64.5,-75.5,-82.5,-93.5];
  for(let z=PZ0;z<PZ1;z+=SG){const zc=z+SG/2;lt(-70,zc,0,()=>{B.flat.flat(0,.1,0,59,SG,0x6f675c);if(!touch)for(let i=0;i<260;i++)B.flat.box(-29+58*h1(i,z),.08,-SG/2+SG*h1(i+5,z+3),.35,.12,.3,[0x837a6c,0x5e574d,0x968d7d][i%3],i);for(const x of TR){const X=x+70;B.flat.flat(X,.13,0,3.4,SG,0x857b6b);for(let i=0;i<(touch?34:68);i++)box(X,.1,-SG/2+(i+.5)*SG/(touch?34:68),2.5,.14,.26,0x9a948a);for(const s of[-1,1]){box(X+s*.72,.2,0,.14,.16,SG,0x6a4a38);B.paint.box(X+s*.72,.35,0,.08,.04,SG,0xc9d1d6)}B.flat.box(X,6.1,0,.05,.05,SG,0x2a2c2e);B.flat.box(X,7,0,.05,.05,SG,0x2a2c2e);for(let i=0;i<11;i++)box(X,6.1,-26.5+i*5.3,.03,.9,.03,0x2a2c2e)}
     // 전차선 문틀
     if(zc<0||zc>70)for(const g of[-12,13]){for(const q of[-29,29]){box(q,0,g,.4,8.2,.4,0x8a9398);addCol(q,g,.5,.5,8)}box(0,7.7,g,58.6,.25,.25,0x8a9398);box(0,8.3,g,58.6,.2,.2,0x8a9398);for(let i=0;i<24;i++)beam(-29+i*2.42,i%2?7.8:8.4,-29+(i+1)*2.42,i%2?8.4:7.8,.1,.1,0x8a9398,g)}
     // 울타리와 옹벽
     for(let i=0;i<23;i++)box(-29.8,0,-SG/2+i*2.6,.12,2,.12,0x55704f);box(-29.8,1.9,0,.08,.08,SG,0x55704f);box(-29.8,.9,0,.05,.9,SG,0x7d9a74);addCol(-29.8,0,.4,SG,2.4)})}
  for(const px of[-52,-70,-88]){for(let k=0;k<4;k++){const zc=-42+k*42;lt(px,zc,0,()=>{box(0,-1,0,7,1.95,42,0xaaa59a);B.walk.flat(0,.97,0,6.6,42,0xc9c4ba,[[0,0],[2,0],[2,13],[0,13]]);for(const s of[-1,1]){B.tac.flat(s*2.7,.99,0,.5,42,0xffffff,[[0,0],[.8,0],[.8,70],[0,70]]);box(s*3.4,.9,0,.25,.1,42,0xe9e6dd)}
     // 나비꼴 지붕. 역사 밑에는 없다
     const cov=zc<0||zc>70;for(let i=0;i<4;i++){const z=-15.5+i*10.4;if(cov){cyl(.2,.24,4.4,0,.95,z,0xdfe3e4,'flat',12);for(const s of[-1,1])beam(0,4.6,s*3.6,5.6,.22,.22,0xdfe3e4,z);addCol(0,z,.5,.5,6)}box(0,1.4,z+4.6,.5,.08,2.6,0xa67c4e);box(0,1.45,z+4.6,.08,.5,2.6,0xa67c4e);for(const q of[-1,1])box(0,.95,z+4.6+q,.4,.45,.08,0x3a4046);addCol(0,z+4.6,.6,2.6,1.6)}
     if(cov){for(const s of[-1,1])B.paint.poly(s>0?[[0,5.2,-21],[0,5.2,21],[4.1,6.1,21],[4.1,6.1,-21]]:[[-4.1,6.1,-21],[-4.1,6.1,21],[0,5.2,21],[0,5.2,-21]],[-s*.2,1,0],col(0xa9b8bf));for(const s of[-1,1])B.flat.poly(s>0?[[4.1,5.95,-21],[4.1,5.95,21],[0,5.05,21],[0,5.05,-21]]:[[0,5.05,-21],[0,5.05,21],[-4.1,5.95,21],[-4.1,5.95,-21]],[0,-1,0],col(0xe3e6e6));B.neon.box(0,4.9,0,.2,.08,40,0xf4f8ff)}
     box(0,3.4,2,3.4,.9,.25,0x1b4f9c);for(const f of[-1,1]){B.neon.box(-.9,3.7,2+f*.14,.5,.4,.03,0xffffff);B.neon.box(.5,3.72,2+f*.14,1.6,.3,.03,0xffc257)}for(const s of[-1,1])box(s*1.4,4.2,2,.06,1.1,.06,0x3a4046);box(1.4,.95,-9,.9,1.9,.8,0xd8362f);B.neon.wall(1.4,1.3,-8.58,.7,1.2,0,0xdff0ff);addCol(1.4,-9,.9,.8,2)})}}
  for(const px of[-52,-70,-88])for(let x=-2;x<=2;x++)for(let z=-62;z<=82;z++){let ok=1;for(let i=-4;i<5;i+=2)for(let j=-4;j<5;j+=2)if((deck.get(gi(sx+px+x+i,sz+z+j))||0)>Y+2)ok=0;if(ok)deck.set(gi(sx+px+x,sz+z),Y+.93)}
  // 고가 밑 승강장 끝은 막아 둔다
  for(const px of[-52,-70,-88])lt(px,79,0,()=>{for(let i=0;i<=6;i++)box(-3+i,.95,0,.08,1.2,.08,0xc9d1d6);for(const y of[1.4,2.05])box(0,y,0,6.2,.08,.08,0xe0b52f);addCol(0,0,7,.5,2.4)});
  // 양 끝 굴 문
  for(const[z,f]of[[PZ0-2,1],[PZ1+2,-1]])lt(-70,z,f>0?0:PI,()=>{box(0,-3,-9,62,13,18,0xa39d91);box(0,9.6,-8.8,63,.8,19,0xb9b3a6);B.flat.flat(0,10.45,-9,60,17,0x5c7d3c);for(const x of TR)B.flat.wall((x+70)*f,0,.05,5.2,7.4,0,0x0b0c0e);for(let i=-3;i<=3;i++)box(i*10,-1,.3,1,10.4,.9,0xb3ada0);for(let i=0;i<16;i++)B.flat.geo(SPH,-29+i*3.9,10.4,-3,[0x4a7238,0x5a8442,0x3f6a35][i%3],1.8,.9,1.4);addCol(0,-9,62,18,11)});
  for(const[a,b]of[[-74,13],[63,156]]){const m=(a+b)/2,l=b-a;lt(-40.6,m,0,()=>{const n=Math.round(l/2.5);for(let i=0;i<=n;i++)box(0,0,-l/2+i*l/n,.12,2,.12,0x55704f);for(const y of[.15,1,1.9])box(0,y,0,.07,.07,l,0x55704f);if(!touch)for(let i=0;i<l*3;i++)box(0,.2,-l/2+i/3,.03,1.7,.03,0x7d9a74);addCol(0,0,.4,l,2.4)})}
  for(const px of[-52,-70,-88])DOORS.push({k:'plat',n:'승강장',x:sx+px,z:sz+30,h:0});
  // 서 있는 열차
  for(const[i,z]of[[1,4],[3,-6],[5,22]])lt(TR[i],z,0,()=>ktx(B.paint,B.flat,B.neon,touch?4:7,i%2));

  // ── 역 광장 ──
  at0(-10,37,0,()=>{0});
  for(let z=-46;z<78;z+=2){let a=null;const put=b=>{if(a==null)return;setP(sx,Y,sz+z,0);const w=b-a,u=a/3,v=z/3;B.walk.flat((a+b)/2,.1,0,w,2,abs((z+200)%12)<2?0x9d9588:0xc2bbad,[[u,v],[u+w/3,v],[u+w/3,v+.667],[u,v+.667]]);XF=null;a=null};for(let x=-36;x<=15;x+=1){const o=x<14&&!(x<-16&&z<14)&&x>(z<14?-17:-32)&&![-1,1].some(k=>[-1,1].some(j=>GK[gi(sx+x+k,sz+z+j)]==1&&occ[gi(sx+x+k,sz+z+j)]==1&&x+k<0))&&!(GK[gi(sx+x,sz+z)]);if(o&&a==null)a=x;if(!o)put(x)}put(14)}
  // 강우규 의사 동상
  lt(-6,20,PI/2,()=>{box(0,-.5,0,4.4,.8,4.4,0xb3ab9c);box(0,.3,0,3.2,.35,3.2,0x9d9586);box(0,.6,0,1.7,2.5,1.7,0x6f6a60);box(0,3.1,0,2,.22,2,0x8a8478);const b=0x4c5648;B.paint.geo(new T.ConeGeometry(.62,2.3,14),0,4.5,0,b);box(0,4.6,0,.72,.9,.44,b);for(const s of[-1,1])sub(s*.5,.1,s*.2,()=>box(0,4.3,0,.24,1.1,.28,b));B.paint.geo(SPH,0,5.85,0,b,.23,.29,.25);cyl(.36,.36,.05,0,6,0,b,'flat',16);cyl(.2,.22,.3,0,6.03,0,b,'flat',14);addCol(0,0,3.2,3.2,6)});
  at0(-6,20,PI/2,()=>nameP('강우규 의사 동상',1.5,1.62,'#33475c '));
  at0(1,40,PI/2,()=>{box(0,-.5,0,8.4,1.1,1.6,0x9d9586);box(0,.6,0,7.6,1.7,.7,0x5b574f);addCol(0,0,8.4,1.6,2.3);nameP('서울역 광장',.95,.4,'#1b2f6b')});
  for(const[x,z]of[[-2,28],[-12,28],[-2,52],[-12,52],[-22,57]]){at0(x,z,0,()=>{box(0,-.4,0,3.4,.9,3.4,0xa8a192);B.flat.flat(0,.52,0,3,3,0x5c7d3c);addCol(0,0,3.4,3.4,.6);bench(0,2.4);bench(0,-2.4,PI)});tree(sx+x,sz+z,1.25,x%4?0:2)}
  for(let i=0;i<5;i++)at0(3,24.5+i*2.6,0,()=>{cyl(.06,.09,9,0,0,0,0xd9dde0,'flat',8);B.flat.wall(0,7.3,.9,1.7,1.2,PI/2,[0xf4f4f2,0x1b4f9c,0xf4f4f2,0x2f9a5c,0xf4f4f2][i]);B.flat.wall(0,7.3,.9,1.7,1.2,-PI/2,[0xf4f4f2,0x1b4f9c,0xf4f4f2,0x2f9a5c,0xf4f4f2][i]);addCol(0,0,.2,.2,8)});
  for(const z of[20,34,48,60])at0(-19,z,0,()=>{cyl(.09,.13,7,0,0,0,0x3a4046,'flat',10);for(const s of[-1,1]){box(s*.9,6.9,0,1.8,.1,.24,0x3a4046);B.neon.box(s*1.4,6.82,0,.8,.06,.22,0xfff0cf)}B.glow.flat(0,.16,0,11,11,0xffd9a0);addCol(0,0,.3,.3,6)});
  // 택시 타는 곳, 가판대
  at0(5,57,PI/2,()=>{box(0,2.7,0,9,.18,2.4,0xe9ecec);for(const s of[-1,1])for(const q of[-1,1])cyl(.07,.07,2.7,s*4,0,q*.9,0x8f979c,'flat',8);B.neon.box(0,2.95,1.1,4,.5,.15,0xffc257);B.glass.box(0,.2,-1,8.4,2.2,.06,0xbfe0ea)});
  for(const z of[45,49.5])at0(-20,z,PI/2,()=>{box(0,0,0,3.2,2.5,2,0x2f5f8a);box(0,2.5,.4,3.6,.18,3,0xe9ecec);B.neon.wall(0,1.05,1.02,2.6,1.1,0,0xffe2b0);box(0,.95,1.2,2.8,.08,.5,0xb98f66);for(let i=0;i<8;i++)box(-1.1+i*.31,1.04,1.2,.22,.26,.26,pcS[i%5]);addCol(0,0,3.2,2.2,2.6)});
  STAL.push([sx-18.2,sz+45,'호두과자 (₩4,000, 체력 40)',4000,40],[sx-18.2,sz+49.5,'어묵 국물과 꼬치 (₩3,000, 체력 35)',3000,35]);
  CROWD.push({x:sx-12,z:sz+38,s:0,c:1,a:8,b:18,n:18},{x:sx-9,z:sz-14,s:0,c:1,a:3,b:14,n:6});
  LMK.push(['서울역',sx-14,sz+38],['문화역서울284',sx-11,sz-14]);}

