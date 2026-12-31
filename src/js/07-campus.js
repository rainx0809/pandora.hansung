
 // ── 연세대학교 신촌캠퍼스 ──
 // 정문에서 백양로가 곧게 올라가고, 왼쪽은 공학관과 중앙도서관, 오른쪽은 백주년기념관과 학생회관과 대강당,
 // 끝에는 언더우드관, 스팀슨관, 아펜젤러관이 ㄷ자로 정원을 둘러싼다. (x: 백양로 가운데에서 동쪽, z: 남쪽)
 {const[c0,cz]=LL(126.9385,37.5625),cx=c0+22,Y=4.72;level(cx,cz-14,110,222,0,Y);
  for(let a=-54;a<=54;a+=1)for(let b=-125;b<=97;b+=1){const q=gi(cx+a,cz+b);if(!occ[q]||occ[q]==4)occ[q]=3}
  const at0=(x,z,ry,fn)=>{setP(cx+x,Y,cz+z,ry);fn();XF=null},h1=(i,k)=>hs2(i*1.37+k,k*2.11+i),ST=[0x7d7665,0x6c6758,0x877f6b,0x736e5f,0x625e50,0x7f7a6b],lime=0xd2c9b4,slate=0x45484d;
  // 돌을 한 장씩 쌓은 벽: 네 면. 창문은 그 위에 붙인다
  const ash=(w,h,d,x,y,z,sd)=>{box(x,y,z,w,h,d,0x5c574b);const f=(L,cx1,cz1,ry)=>{const nx=max(1,Math.round(L/1.25)),ny=max(1,Math.round(h/.56)),bw=L/nx,bh=h/ny,S=sin(ry),K=cos(ry);for(let j=0;j<ny;j++)for(let i=0;i<nx+(j%2);i++){const a0=max(0,(i-(j%2)/2)*bw)+.035,a1=min(L,(i+1-(j%2)/2)*bw)-.035;if(a1-a0<.1)continue;const m=(a0+a1)/2-L/2,r=h1(i+sd,j);B.flat.wall(cx1+m*K,y+j*bh+.03,cz1-m*S,a1-a0,bh-.06,ry,ST[floor(r*6)])}};f(w,x,z+d/2+.02,0);f(w,x,z-d/2-.02,PI);f(d,x+w/2+.02,z,PI/2);f(d,x-w/2-.02,z,-PI/2)};
  // 돌테를 두른 두 짝 창
  const win=(x,y,z,w,h,ry=0,lit=0)=>sub(x,z,ry,()=>{box(0,y-.18,.06,w+.5,.2,.34,lime);box(0,y+h,.06,w+.5,.24,.34,lime);for(const s of[-1,0,1])box(s*(w/2+.08),y,.05,s?.2:.13,h,.26,lime);if(lit)B.neon.wall(0,y,.07,w,h,0,0xffdca6);else B.flat.wall(0,y,.07,w,h,0,0x2c3a42);box(0,y+h*.6,.08,w,.07,.1,lime);for(const s of[-1,1])box(s*w/4,y,.08,.05,h,.08,0x4a4438)});
  // 담쟁이
  const ivy=(x,y,z,w,h,n,ry,sd)=>sub(x,z,ry,()=>{for(let i=0;i<n*2.2;i++){const u=h1(i,sd),v=h1(i+7,sd+3),lim=.35+.65*vn(u*5+sd,2.3);if(v>lim)continue;const s=.13+.2*h1(i+3,sd),a=(u-.5)*w,b=y+v*h;B.flat.poly([[a-s,b,.1],[a,b-s,.16],[a+s,b,.1],[a,b+s*.8,.13]],[0,.25,1],col([0x33481f,0x3f5726,0x2b3f1c,0x4a5524,0x6b3a22][floor(h1(i+1,sd)*4.6)]))}});
  const batt=(x,y,z,w,d,s=.7)=>{for(const g of[-1,1]){const n=Math.round(w/1.5),m=Math.round(d/1.5);for(let i=0;i<=n;i++)box(x-w/2+i*w/n,y,z+g*d/2,s,.85,.5,lime);for(let i=1;i<m;i++)box(x+g*w/2,y,z-d/2+i*d/m,.5,.85,s,lime)}box(x,y-.35,z,w+.6,.36,d+.6,lime)};
  const roof=(w,d,h,rh)=>{B.flat.prism([[-d/2-.6,h-.1],[0,h+rh],[d/2+.6,h-.1]],w+.3,slate);for(let k=1;k<6;k++)for(const s of[-1,1])box(0,h+rh*k/6-.08,s*(d/2+.6)*(1-k/6),w+.34,.07,.12,0x34373b);box(0,h+rh-.1,0,w+.4,.25,.4,0x5b5f64)};
  const porch=(z,w,h,k)=>{ash(w,h,2.6,0,0,z,k);box(0,0,z+1.36,w-1.5,h-.9,.1,lime);box(0,0,z+1.42,w-2.1,h-1.4,.1,0x3b2a1c);for(const s of[-1,1]){box(s*(w-2.2)/4,.1,z+1.5,(w-2.6)/2,h-1.7,.08,0x6b4426);B.neon.wall(s*(w-2.2)/4,h*.45,z+1.56,.7,1,0,0xffdca6);box(s*.22,1.2,z+1.58,.08,.3,.08,0xd9b35c)}batt(0,h+.35,z,w,2.6);for(let i=0;i<3;i++)box(0,-.1+i*.0,z+1.9+i*.5,w+1.2-i*.0,.42-i*.14,.6,0xb9b1a0)};

  // 바닥: 백양로 돌길, 가로 띠, 잔디 화단, 은행나무, 긴 의자, 등
  at0(0,0,0,()=>{B.walk.flat(0,.13,18,14,166,0xcfcac0,[[0,0],[5,0],[5,56],[0,56]]);for(let v=-62;v<=98;v+=8)B.mark.flat(0,.16,v,14,.5,0x8f8a82);for(const s of[-1,1]){B.mark.flat(s*6.6,.16,18,.35,166,0x77736b);
    for(let v=-52;v<76;v+=16)if(!(s>0&&v>-6&&v<12)){box(s*9.8,-.3,v,3.6,.62,11,0xb3aca0);B.flat.flat(s*9.8,.34,v,3.2,10.6,0x6f9a48);for(const g of[-1,1]){const[a,b]=xw(s*9.8,v+g*3.4);tree(a,b,1.25,0)}for(let i=0;i<14;i++)B.flat.geo(SPH,s*9.8+R1(-1.3,1.3),.5,v+R1(-5,5),[0xe9c23a,0xd9552f,0xf2f0ea,0x8a5fa8][i%4],.09,.09,.09);addCol(s*9.8,v,3.6,11,.35);box(s*7.6,.13,v,.5,.42,3.2,0x8a6242);box(s*7.6,.55,v,.6,.07,3.4,0xa67c55)}
    for(let v=-44;v<90;v+=16){cyl(.07,.1,4.2,s*7.5,.1,v,0x2f3438,'flat',8);box(s*7.1,4.2,v,1,.1,.24,0x2f3438);B.neon.box(s*6.9,4.12,v,.6,.06,.2,0xfff0cf);B.glow.flat(s*6.6,.2,v,7,7,0xffd9a0);addCol(s*7.5,v,.2,.2,4)}
    B.walk.flat(s*27,.1,-62,40,5,0xc4beb2,[[0,0],[14,0],[14,2],[0,2]])}
   // 백양누리 지하로 빛이 드는 유리 지붕
   for(const v of[42,-24]){box(0,.05,v,4.6,.5,9,0x9a958b);B.glass.box(0,.55,v,4.2,.5,8.6,0xbfe0ea,0,4);for(let i=0;i<5;i++)box(0,.55,v-4+i*2,4.3,.55,.1,0xe4e6e5);addCol(0,v,4.6,9,1.1)}
   // 언더우드관 앞 정원
   B.walk.flat(0,.12,-82,50,36,0xc9c2b2,[[0,0],[15,0],[15,11],[0,11]]);for(const s of[-1,1])for(const t of[-1,1]){box(s*8.6,-.3,-81+t*7.6,11.4,.58,10.6,0xb9b2a2);B.flat.flat(s*8.6,.3,-81+t*7.6,11,10.2,0x5f8f42);for(let i=0;i<10;i++)B.flat.geo(SPH,s*8.6+cos(i*.63)*3.2,.5,-81+t*7.6+sin(i*.63)*2.9,[0xd84a5a,0xe9c23a,0xf4f1ea][i%3],.12,.12,.12);for(let i=0;i<9;i++){B.flat.geo(SPH,s*(3.3+i*1.3),.6,-81+t*2.6,0x3f6a35,.7,.5,.5)}}
   // 언더우드 동상: 두 팔을 벌린 모습
   box(0,.1,-81,4.6,.4,4.6,0xb9b2a2);box(0,.5,-81,3.2,.4,3.2,0xa39c8c);box(0,.9,-81,1.9,2.3,1.9,0x8f8878);box(0,3.2,-81,2.2,.25,2.2,lime);const bz=0x4a5a44;for(const s of[-1,1]){box(s*.2,3.45,-81,.3,1.15,.34,bz);sub(s*.62,-80.7,s*.5,()=>box(0,5.2,0,.95,.24,.26,bz))}box(0,4.5,-81,.86,1.25,.5,bz);box(0,4.1,-81,.95,.6,.56,bz);B.paint.geo(SPH,0,6,-81,bz,.27,.33,.28);addCol(0,-81,3.2,3.2,6)});

  // 정문: 낮고 긴 돌기둥과 담장
  at0(0,0,0,()=>{B.walk.flat(0,.12,92,64,12,0xcfcac0,[[0,0],[20,0],[20,4],[0,4]]);for(const s of[-1,1]){ash(3.4,5.4,2.6,s*10.4,0,87,s*3+5);box(s*10.4,5.4,87,4,.4,3.2,lime);box(s*10.4,5.8,87,2.8,.3,2,lime);ash(2.2,3.8,2,s*17.4,0,87,s*5+9);box(s*17.4,3.8,87,2.7,.3,2.5,lime);addCol(s*10.4,87,3.4,2.6,6);addCol(s*17.4,87,2.2,2,4);ash(17,1.7,1,s*27.2,0,87,s*7+11);box(s*27.2,1.7,87,17.3,.22,1.4,lime);addCol(s*27.2,87,17,1,2);for(let i=0;i<6;i++){B.flat.geo(SPH,s*(20.5+i*2.7),1,85.4,0x4a7238,1.5,1.2,1)}B.neon.box(s*10.4,6.15,87,.5,.5,.5,0xffe2b0)}
   box(-10.4,2.6,88.36,2.7,1.5,.1,0x1d3f7a);plates.push([cx-10.4,Y+3.3,cz+88.5,0,'연세대학교','#1d3f7a']);
   box(5.2,.1,85,1.7,2.5,1.7,0xdfe2e2);B.flat.box(5.2,1.2,85,1.76,1.1,1.76,0x2c3a42);box(5.2,2.6,85,2.2,.2,2.2,0x1d3f7a);addCol(5.2,85,1.7,1.7,2.7)});
  // 독수리상: 날개를 펴고 솟는 모습
  at0(11.5,4,-PI/2,()=>{box(0,.1,0,6,.35,6,0xa8a194);ash(2,5.2,2,0,.45,0,31);box(0,5.65,0,2.5,.3,2.5,lime);const e=0x3f4238;B.paint.geo(SPH,0,7.3,0,e,.55,1.1,.6);B.paint.geo(SPH,0,8.55,.3,0xe5e2d8,.34,.36,.4);B.flat.geo(new T.ConeGeometry(.13,.42,8).rotateX(PI/2),0,8.5,.78,0xe0a52a);for(const s of[-1,1]){for(let k=0;k<7;k++)B.flat.poly([[s*.35,7.7-k*.13,-.1],[s*(1.2+k*.12),8.5-k*.18,-.25],[s*(3.3-k*.22),10.3-k*.72,-.55],[s*(1.1+k*.1),8.1-k*.2,-.25]],[0,.2,1],col(k%2?0x4d5145:e));for(let k=0;k<7;k++)B.flat.poly([[s*.35,7.7-k*.13,-.12],[s*(1.2+k*.12),8.5-k*.18,-.27],[s*(3.3-k*.22),10.3-k*.72,-.57],[s*(1.1+k*.1),8.1-k*.2,-.27]],[0,-.2,-1],col(0x353830));box(s*.25,5.95,.1,.16,.6,.16,0xe0a52a)}B.flat.prism([[-1.5,6.1],[-.2,7],[-.2,6.4]],.9,e);addCol(0,0,2.2,2.2,7);nameP('독수리상',2.4,1.15)});

  // 언더우드관: 3층 석조, 가운데 5층 탑
  at0(0,-110,0,()=>{const W=44,D=12,H=10.6;foot(W+4,D+5,0xa39c8c);ash(W,H,D,0,0,0,1);roof(W,D,H,4.6);box(0,.5,D/2+.1,W+.2,.3,.3,lime);box(0,H-.35,0,W+.5,.35,D+.5,lime);
   for(let i=0;i<14;i++){const a=-19.5+i*3;if(abs(a)<5.5||abs(a)>15.4)continue;for(let k=0;k<3;k++){win(a,1.2+k*3.2,D/2+.05,1.5,2,0,(i*5+k*3)%7==0);win(a,1.2+k*3.2,-D/2-.05,1.5,2,PI,(i+k)%5==0)}sub(a,D/2-1.4,0,()=>{if(i%2){box(0,H+.4,0,1.9,1.7,2,lime);B.flat.prism([[-1.2,0],[0,1.1],[1.2,0]],2.6,slate,0,0,H+2,0,PI/2);win(0,H+.8,1.02,.9,1,0,i%4==1)}})}
   for(const s of[-1,1]){sub(s*18.4,1.1,0,()=>{ash(7.4,H+.6,D+2.4,0,0,0,40+s);B.flat.prism([[-4.1,0],[0,4.8],[4.1,0]],D+3.2,slate,0,0,H+.5,0,PI/2);B.flat.poly([[-3.7,H+.6,D/2+1.24],[3.7,H+.6,D/2+1.24],[0,H+4.9,D/2+1.24]],[0,0,1],col(0x8d8776));win(0,H+1.2,D/2+1.25,1,1.6,0,s>0);for(let k=0;k<3;k++)win(0,1.1+k*3.3,D/2+1.25,3.4,2.3,0,k==1&&s<0);for(let k=0;k<3;k++)for(const z of[-3.5,0,3.5])win(s*3.75,1.2+k*3.2,z,1.4,2,s*PI/2,(k+z)%2==0);for(const g of[-1,1])ash(.9,7,1,g*3.7,0,D/2+1.4,50+g);addCol(0,0,7.4,D+2.4,16);ivy(0,0,D/2+1.3,7,9,360,0,s*3+4)});ivy(s*10.6,0,D/2+.1,9.5,8.5,420,0,s*5+9)}
   // 탑
   sub(0,1.4,0,()=>{const w=8.6,d=D+3,h=20;ash(w,h,d,0,0,0,70);batt(0,h+.4,0,w,d);for(const a of[-1,1])for(const b of[-1,1]){ash(1.5,h+1.6,1.5,a*w/2,0,b*d/2,80+a+b*2);batt(a*w/2,h+1.9,b*d/2,1.5,1.5,.45);box(a*w/2,h+2.2,b*d/2,.9,1,.9,lime)}for(const y of[6.4,10.4,14.6])box(0,y,0,w+.4,.28,d+.4,lime);
    box(0,6.9,d/2+.5,4.6,3.2,1.2,lime);for(let k=0;k<4;k++)B.flat.wall(-1.55+k*1.03,7.3,d/2+1.12,.86,2.4,0,0x2c3a42);batt(0,10.3,d/2+.5,4.6,1.2,.5);for(const x of[-1.7,1.7]){win(x,11.4,d/2+.05,1.5,2.4,0,x>0);win(x,15.6,d/2+.05,1.5,3,0,0)}for(const s of[-1,1])for(const z of[-3,2])for(const y of[11.4,15.6])win(s*(w/2+.05),y,z,1.5,2.6,s*PI/2,z>0);win(0,15.6,-d/2-.05,3,3,PI,1);porch(d/2+1.2,6.4,5.2,90);door('uni',0,d/2+3.6);cyl(.06,.09,5,0,h+.6,0,0xd9dde0);addCol(0,0,w,d,22);addCol(0,d/2+1.2,6.4,2.6,6);ivy(-3,6,d/2+.1,3,9,150,0,21);ivy(3,6,d/2+.1,3,7,120,0,27);nameP('언더우드관',5.75,d/2+3)});addCol(0,0,W,D,15);mapB.push([cx,cz-110,W,D,0])});
  // 스팀슨관(서쪽)과 아펜젤러관(동쪽)
  for(const s of[-1,1])at0(s*31,-82,-s*PI/2,()=>{const W=26,D=11,H=7.4;foot(W+3,D+4,0xa39c8c);ash(W,H,D,0,0,0,100+s*9);roof(W,D,H,4.4);box(0,H-.3,0,W+.5,.32,D+.5,lime);for(let i=0;i<8;i++){const a=-11+i*3.14;for(let k=0;k<2;k++){if(abs(a)>3)win(a,1.2+k*3.3,D/2+.05,1.5,2,0,(i+k*3)%4==0);win(a,1.2+k*3.3,-D/2-.05,1.5,2,PI,(i+k)%3==0)}if(abs(a)>3&&i%2)sub(a,D/2-1.5,0,()=>{box(0,H+.3,0,1.8,1.5,2,lime);B.flat.prism([[-1.15,0],[0,1],[1.15,0]],2.6,slate,0,0,H+1.75,0,PI/2);win(0,H+.6,1.02,.9,.9,0,i==5)})}for(const g of[-1,1])for(let k=0;k<2;k++)for(const z of[-2.6,2.6])win(g*(W/2+.05),1.2+k*3.3,z,1.6,2,g*PI/2,k);
   sub(0,D/2+.3,0,()=>{ash(5.4,H+2.6,1.6,0,0,0,120+s);batt(0,H+2.9,0,5.4,1.6);win(0,H-1.6,.85,2.6,2.6,0,1);porch(1.6,4.8,4.4,130+s);nameP(s<0?'스팀슨관':'아펜젤러관',5,3.3)});ivy(-8,0,D/2+.1,9,7,420,0,33+s);ivy(8,0,D/2+.1,9,6,300,0,39+s);addCol(0,0,W,D,12);addCol(0,D/2+1.2,5.4,4,10);mapB.push([cx+s*31,cz-82,D,W,0])});

  // 백양로 양쪽 건물. 앞면이 백양로를 본다
  const side1=(x,z,w,d,n,fn)=>at0(x,z,x<0?PI/2:-PI/2,()=>{foot(w+4,d+4,0xb9b2a4);fn(w,d);addCol(0,0,w,d,24);mapB.push([cx+x,cz+z,d,w,0]);nameP(n[0],n[1],n[2]);B.walk.flat(0,.12,d/2+5,8,9,0xc4beb2,[[0,0],[3,0],[3,3],[0,3]])});
  const slab=(w,d,ys,c)=>{for(const y of ys)box(0,y,0,w+.7,.5,d+.7,c)},gdoor=(z,w=6)=>{box(0,0,z+.5,w,3.4,1.2,0x59646b);B.neon.wall(0,.15,z+1.12,w-.8,2.8,0,0xfff0cf);for(let i=-1;i<2;i++)box(i*w/4,.1,z+1.15,.1,2.8,.1,0x3a4147);box(0,3.4,z+1.6,w+2,.3,3.4,0xe4e2da)};
  side1(-36,62,34,20,['공학원',16.2,10.8],(w,d)=>{B.glassB.box(0,0,0,w,19,d,0xa9c6d2,0,12);for(const s of[-1,1])B.brick.box(s*(w/2-4),0,0,8.4,21,d+.8,0xa8674e,0,12);slab(w,d,[19,20.6],0xcfcac0);for(let i=0;i<9;i++)box(-8+i*2,0,d/2+.4,.2,19,.6,0xd9dde0);gdoor(d/2)});
  side1(-37,27,30,18,['제1공학관',14.6,9.6],(w,d)=>{B.conc.box(0,0,0,w,17,d,0xd9cdb6,0,12);slab(w,d,[4,8,12,16.6],0xe9e1d0);for(let i=0;i<=10;i++)box(-w/2+i*w/10,0,d/2+.4,.6,17,.8,0xcbbfa8)});
  side1(-38,-10,36,20,['중앙도서관',17.6,10.9],(w,d)=>{B.conc.box(0,3.8,0,w,15,d,0xdcd3c0,0,12);B.glassB.box(0,0,0,w-3,3.9,d-3,0xb9d2dc,0,12);for(let i=0;i<=12;i++)box(-w/2+.6+i*(w-1.2)/12,0,d/2+.2,.9,18.8,1.2,0xefe8d8);slab(w,d,[3.7,18.8],0xf0eadc);box(0,19.3,-2,w-8,2.6,d-8,0xc9bfab);for(let i=0;i<4;i++)box(0,-.1+i*.0,d/2+1.8+i*.6,14,.5-i*.13,.8,0xc4bdaf);gdoor(d/2+.4,7);door('lib',0,d/2+3.4)});
  side1(-37,-41,24,17,['백양관',12.6,9],(w,d)=>{ash(w,13,d,0,0,0,160);slab(w,d,[12.8],lime);for(let i=0;i<7;i++)for(let k=0;k<3;k++)if(k||abs(i-3)>1)win(-9.6+i*3.2,1.3+k*4,d/2+.05,1.9,2.5,0,(i+k*2)%5==0);gdoor(d/2,5)});
  side1(37,62,36,24,['백주년기념관',13.6,13.4],(w,d)=>{B.conc.box(0,0,-1,w,13,d-2,0xd8d0c0,0,12);B.glassB.box(0,0,d/2-1.4,w-10,12,2,0xb9d4de,0,12);for(let i=0;i<9;i++){cyl(.6,.6,12.4,-15+i*3.75,0,d/2+1.4,0xefe9dc);addCol(-15+i*3.75,d/2+1.4,1.2,1.2,12)}box(0,12.4,.8,w+2.4,2,d+3.2,0xf0eadf);box(0,14.4,-3,w-10,4,d-10,0xc9c0ae);gdoor(d/2-.6,8)});
  side1(36,27,28,18,['학생회관',12.4,9.6],(w,d)=>{B.brick.box(0,0,0,w,14,d,0xb0755a,0,12);for(let k=1;k<4;k++){box(0,k*3.6-.3,d/2+1,w,.4,2.2,0xe9e2d4);box(0,k*3.6+.9,d/2+2,w,.1,.1,0x59646b);for(let i=0;i<=16;i++)box(-w/2+i*w/16,k*3.6,d/2+2,.06,.9,.06,0x59646b)}slab(w,d,[14],0xe9e2d4);[0xd8362f,0x1d3f7a,0xe9c23a].forEach((c,i)=>B.flat.wall(-9.4+i*9.4,4.6,d/2+2.12,5.4,1.4,0,c));gdoor(d/2,6);door('stu',0,d/2+3.4)});
  side1(37,-9,28,22,['대강당',10.6,11.9],(w,d)=>{ash(w,11.5,d,0,0,0,170);B.flat.prism([[-w/2-.6,0],[0,6.4],[w/2+.6,0]],d+1.4,slate,0,0,11.4,0,PI/2);B.flat.poly([[-w/2,11.4,d/2+.1],[w/2,11.4,d/2+.1],[0,17.6,d/2+.1]],[0,0,1],col(0x8d8776));win(0,12.2,d/2+.15,3,3,0,1);for(const s of[-1,1]){ash(3,14,3,s*(w/2-1),0,d/2,175+s);batt(s*(w/2-1),14.4,d/2,3,3)}for(let i=0;i<5;i++){const a=-7.2+i*3.6;box(a,0,d/2+.2,2.7,8.6,.4,lime);if(abs(a)<4){box(a,0,d/2+.42,1.9,3.6,.1,0x5a3a22);B.flat.wall(a,4.4,d/2+.45,1.9,3.6,0,0x2c3a42)}else B.flat.wall(a,1,d/2+.45,1.9,7,0,0x2c3a42)}for(let i=0;i<3;i++)box(0,0,d/2+1+i*.7,16,.45-i*.14,.9,0xb9b1a0)});
  side1(37,-42,26,20,['경영관',15.6,10.8],(w,d)=>{B.glassB.box(0,0,0,w,17,d,0xbcd6e0,0,12);slab(w,d,[4.2,8.4,12.6,16.8],0xe6dccb);for(let i=0;i<22;i++)box(-w/2+1+i*(w-2)/21,4.7,d/2+.5,.3,12,.5,0xb98f66);gdoor(d/2)});
  // 낮은 숲과 학생들
  for(let i=0;i<46;i++){const s=i%2?1:-1,a=s*(R1(15,53)),b=R1(-122,82),q=gi(cx+a,cz+b);if(solid(cx+a,cz+b,Y+1)||abs(b+62)<5||occ[q]!=3||[[36,62,17],[36,27,16],[36,-9,18],[36,-42,15],[31,-82,14]].some(([x,z,r])=>abs(abs(a)-x)<14&&abs(b-z)<r)||abs(b+110)<11&&abs(a)<26||abs(a)<24&&b<-60)continue;tree(cx+a,cz+b,R1(1,1.5),i%3?1:2)}
  CROWD.push({x:cx,z:cz+30,s:0,c:1,a:5,b:44,n:15},{x:cx,z:cz-74,s:0,c:1,a:20,b:10,n:9});LMK.push(['연세대학교',cx,cz+78],['언더우드관',cx,cz-92])}

 // ── 서울대학교 관악캠퍼스 ──
 // 공식 캠퍼스맵의 건물 외곽선(SNB), 바닥(SNG), 나무(SNT)를 제자리에 세운다. 지도 점 하나가 0.3m, 남쪽이 위.
 {const W0=0xe9e6dd,GB=new Uint8Array(400*808);
  {const A='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',V={};[...A].forEach((c,i)=>V[c]=i);let q=0;for(let i=0;i<SNG.length;i+=2){const a=V[SNG[i]],n=(a&7)<<6|V[SNG[i+1]];GB.fill(a>>3,q,q+n);q+=n}}
  // 바닥 종류: 0 풀 1 포장 2 벽돌 3 모래 4 물 5 숲 6 캠퍼스 밖
  const gb=(X,Y)=>{const a=floor(X/4)-15,b=floor(Y/4)-15;return a<0||b<0||a>399||b>807?6:GB[a+b*400]},gw=(x,z)=>gb(UIX(x),UIZ(z));
  for(let x=UX(1640);x<UX(50);x+=1)for(let z=UZ(3290);z<UZ(50);z+=1){const k=gw(x,z),q=gi(x,z);if(k!=6&&occ[q]!=1)occ[q]=k==0||k==5?4:3}
  const gd=(z,w=6,h=3)=>{box(0,-1.5,z+.4,w,h+1.5,1,0x4a5359);B.neon.wall(0,.15,z+.92,w-.8,h-.6,0,0xfff0cf);for(let i=-1;i<2;i++)box(i*w/4,.1,z+.95,.1,h-.6,.1,0x2f363b);box(0,h,z+1.7,w+1.6,.3,3.4,W0);for(const s of[-1,1])cyl(.12,.12,h+1,s*(w/2+.4),-1,z+3,0x8f979c)};
  const at0=(X,Y,ry,fn,y)=>{const x=UX(X),z=UZ(Y);setP(x,y??hgt(x,z),z,ry);fn();XF=null},mark=(X,Y,w,d,ry,k=3)=>{const x=UX(X),z=UZ(Y),S=sin(ry),K=cos(ry);for(let a=-w/2;a<=w/2;a+=1)for(let b=-d/2;b<=d/2;b+=1){const q=gi(x+a*K+b*S,z-a*S+b*K);if(occ[q]!=1)occ[q]=k}};

  // ── 건물 ── 외벽: q 콘크리트, r 벽돌, g 유리, k 석재, t 벽돌과 흰 띠, a 체육관, G 관정관, h 규장각, m 미술관
  const SK={q:['conc',[0xcfc8b8,0xc6bdaa,0xd8d1c2]],r:['brick',[0xa8694e,0x9c6048,0xb27a5e]],g:['glassB',[0xbcd3dc,0xa9c4cf,0xc9d9dc]],k:['tile',[0xdedacd,0xd3ccba,0xe2ddd0]],t:['brick',[0xb27a5e]],a:['conc',[0xd6d2c8]]},GOAL={62:[1165,1900],63:[1195,1850],1:[1050,2005],60:[1240,1975],71:[1130,2900]},IN={62:['lib'],63:['stu'],1:['uni','인문대 강의실']};
  const pin=(P,x,z)=>{let c=0;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c^=1}return c};
  let bi=0;const SPB=[];for(const[st,fl,no,nm,f]of SNB){const id=bi++;let P=[],cx=0,cz=0,A=0;for(let i=0;i<f.length;i+=2)P.push([UX(f[i]),UZ(f[i+1])]);
   P.forEach((a,i)=>{const b=P[(i+1)%P.length],c=a[0]*b[1]-b[0]*a[1];A+=c;cx+=(a[0]+b[0])*c;cz+=(a[1]+b[1])*c});cx/=3*A;cz/=3*A;if(A<0)P.reverse();P=P.map(p=>[p[0]-cx,p[1]-cz]);
   const S=P.map((a,i)=>{const b=P[(i+1)%P.length],dx=b[0]-a[0],dz=b[1]-a[1],L=hypot(dx,dz);return{a,b,L,nx:dz/L,nz:-dx/L,mx:(a[0]+b[0])/2,mz:(a[1]+b[1])/2}}).filter(s=>s.L>.4);
   for(const s of S)s.ry=atan2(s.nx,s.nz);const big=S.reduce((a,b)=>a.L>b.L?a:b);
   // 문은 벽돌 길이나 마당을 보는 벽에 낸다
   let D=null,ds=-1e9;for(const s of S){if(s.L<4)continue;const x=cx+s.mx+s.nx*4,z=cz+s.mz+s.nz*4,k=gw(x,z),q=GOAL[no];if(pin(P,s.mx+s.nx*4,s.mz+s.nz*4))continue;const v=q?-hypot(UX(q[0])-x,UZ(q[1])-z)+min(s.L,10):(k==2?9:k==1||k==3?6:0)+min(s.L,24)*.22-(occ[gi(x+s.nx*2,z+s.nz*2)]==1?5:0);if(v>ds){ds=v;D=s}}D=D||big;
   const Y=hgt(cx+D.mx+D.nx*2.5,cz+D.mz+D.nz*2.5),h=fl*3,ea=PI/2+big.ry,w=big.L,d=abs(A)/2/w;mapB.push([cx,cz,w,d,big.ry]);for(let x=-45;x<45;x+=1)for(let z=-45;z<45;z+=1)if(pin(P,x,z)){const q=gi(cx+x,cz+z);if(occ[q]!=1)occ[q]=3}
   if(IN[no]&&nm!==''&&!IN[no].on){IN[no].on=1;setP(cx+D.mx,Y,cz+D.mz,D.ry);door(IN[no][0],0,4.2,IN[no][1]);XF=null}
   if('Ghm'.includes(st)){SPB.push([st,cx,cz,big,d]);continue}
   // 이름표는 처음부터 달아 둔다
   if(nm||no&&!touch){setP(cx+D.mx,Y,cz+D.mz,D.ry);nm?nameP(no+'동 '+nm,4.3,1.35,'#1b2f6b'):nameP(no+'동',3.75,1.35,'#33475c ');XF=null}
   later(cx,cz,0,Y,()=>{const[mt,cs]=SK[st],hex=cs[id%cs.length],k=col(hex),wh=st=='g'?0xe4e9ea:0xe6dfd0,low=st=='a';
    for(const s of S){const{a,b,L}=s,n=[s.nx,0,s.nz];B.flat.poly([[a[0],-7,a[1]],[b[0],-7,b[1]],[b[0],.02,b[1]],[a[0],.02,a[1]]],n,col(0x9f998c));
     const v=[[b[0],0,b[1]],[a[0],0,a[1]],[a[0],h,a[1]],[b[0],h,b[1]]];if(L<3)B.flat.poly(v,n,k);else{const r=L>=9?Math.round(L/12)||1:Math.round(L/3)/4;B[mt].poly(v,n,k,[[0,0],[r,0],[r,h/12],[0,h/12]]);
      if(!touch&&L>=9)FACE.push({k:mt,x:cx+b[0],z:cz+b[1],tx:-(b[0]-a[0])/L,tz:-(b[1]-a[1])/L,nx:s.nx,nz:s.nz,a:s.ry,y:Y,w:L,h,low:true,shop:0,c:k})}
     sub(s.mx,s.mz,s.ry,()=>{addCol(0,-1,L,2,h+1);box(0,h-.1,-.05,L+.4,1.1,.5,wh);
      if(L>3){if(st=='q')for(let y=3;y<h;y+=3)box(0,y-.2,.16,L+.3,.34,.42,wh);else if(st=='t'||st=='k')for(let y=6;y<h;y+=6)box(0,y-.2,.12,L+.24,.4,.34,wh);else if(st=='g'){for(let y=3;y<h;y+=3)B.paint.box(0,y-.12,.06,L+.12,.24,.2,0xdfe6e8);const m=Math.round(L/1.5);for(let i=0;i<=m;i++)B.paint.box(-L/2+i*L/m,0,.08,.09,h,.18,0xcdd6d9)}
       if((st=='q'||st=='k')&&L>12&&s!==D)for(let i=0,m=Math.round(L/6);i<=m;i++)box(-L/2+i*L/m,-1,.26,.55,h+1,.62,hex)}})}
    const tr=T.ShapeUtils.triangulateShape(P.map(p=>new T.Vector2(p[0],p[1])),[]);for(const t of tr)B.flat.poly(t.map(i=>[P[i][0],h,P[i][1]]),[0,1,0],col(low?0x8fa3b0:0xb3afa4));
    // 옥상
    const rx=pin(P,0,0)?0:big.mx-big.nx*4,rz=pin(P,0,0)?0:big.mz-big.nz*4;if(!low)sub(rx,rz,ea,()=>{box(0,h,0,4.2,3,min(6,d*.6),wh);for(let i=0;i<3;i++)box(3.6,h,-2.6+i*1.9,1.1,1.2,1.1,0xb9bfc3);cyl(1.1,1.1,1.9,-3.6,h,0,0xe9c23a,'flat',12)});
    else sub(0,0,big.ry+PI/2,()=>B.paint.prism([[-w*.34,h],[-w*.2,h+4],[0,h+5.6],[w*.2,h+4],[w*.34,h]],d*.8,0x7e97a8));
    sub(D.mx,D.mz,D.ry,()=>{const g=min(D.L-.6,no==62||no==60?10:D.L>14?7:4.6);if(st!='g'&&D.L>12&&fl>3)B.glassB.box(0,3.6,.35,g,h-3.6,1.3,0xb9d0da,0,12);gd(0,g)})})}
  // 관정관: 양 끝 다리만 땅을 딛고 도서관 뒤에 떠 있는 긴 상자
  for(const[st,cx,cz,g,d]of SPB){const ry=g.ry,L=g.L,Y=hgt(cx,cz);
   if(st=='G'){const q=UX(1090)-cx,r=UZ(1810)-cz,f=sin(ry)*q+cos(ry)*r<0?ry+PI:ry;later(cx,cz,f,Y,()=>{const D=13,y=12.6,H=13.5,wh=0xe8ecee;for(const s of[-1,1]){B.glassB.box(s*(L/2-7),-3,0,13,y+3,D-1,0xa9c4cf,0,12);for(let i=0;i<6;i++)for(const q of[-1,1])box(s*(L/2-7)-6.4+i*2.56,-3,q*(D/2-.3),.4,y+3,.5,wh);addCol(s*(L/2-7),0,13,D,30);for(const q of[-1,1])for(let i=0;i<2;i++){const a=s*(L/2-14-i*9.6);beam(a,y+.2,a-s*9.6,y+H-.4,.55,.4,0xc3ccd1,q*(D/2+.45))}}
     B.glassB.box(0,y,0,L-1,H,D-1,0xbcd3dc,0,12);for(const k of[0,.333,.667,1])box(0,y-.35+k*H,0,L+.6,.7,D+.6,wh);const m=Math.round(L/1.5);for(let i=0;i<=m;i++)for(const q of[-1,1])box(-L/2+i*L/m,y,q*(D/2+.12),.16,H,.5,wh);for(const s of[-1,1])box(s*L/2,y,0,.8,H,D+.6,wh);
     for(let i=0;i<11;i++)B.neon.wall(-L/2+5+i*(L-10)/10,y+.5+(i*7%3)*4.5,D/2-.44,2.6,2.8,0,0xffe6b8);box(0,y+H,-1,L-14,3,D-5,0xcfd6d9);B.flat.flat(0,y+H+.4,4,L-18,2.6,0x6c9c47);for(let i=0;i<10;i++)B.flat.geo(SPH,-L/2+12+i*(L-24)/9,y+H+.8,4,0x4a7a3c,.9,.7,.8)});setP(cx,Y,cz,f);nameP('관정관',24.5,7.2,'#1b2f6b');XF=null}
   if(st=='h'){later(cx,cz,ry,Y,()=>{const w=min(L*1.25,28),e=17,c=0x3d4347;foot(w+5,e+7,0xb5afa2);box(0,-6,0,w+4,6.2,e+5,0x9f998c);B.conc.box(0,0,0,w,9,e,0xddd6c6,0,12);for(let i=0;i<7;i++){cyl(.42,.46,8.6,-w/2+1+i*(w-2)/6,0,e/2+1.5,0xcfc6b2);addCol(-w/2+1+i*(w-2)/6,e/2+1.5,.9,.9,8)}box(0,8.6,.8,w+2,1,e+4,0xa89c86);B.flat.prism([[-e/2-3,9.4],[-e/4,12],[0,15],[e/4,12],[e/2+4,9.4]],w+5,c);box(0,14.8,0,w+5.4,.6,.8,0x2c3135);gd(e/2,5);addCol(0,0,w,e,14);});setP(cx,Y,cz,ry);nameP('103동 규장각',7.2,10.6,'#1b2f6b');XF=null}
   if(st=='m'){later(cx,cz,ry,Y,()=>{const w=L,e=max(9,d);B.conc.box(0,-3,0,9,10,e-2,0xb9b6ae,0,12);const pr=[[-w/2,8.6],[w/2,3.4],[w/2,14.2],[-w/2,14.2]];for(const s of[-1,1])B.paint.poly(pr.map(([a,b])=>[a,b,s*e/2]),[0,0,s],col(0xc6d3d4));B.paint.poly([[-w/2,8.6,-e/2],[w/2,3.4,-e/2],[w/2,3.4,e/2],[-w/2,8.6,e/2]],[-.2,-1,0],col(0x9fadae));box(0,14.2,0,w+.2,.4,e+.2,0xdfe6e6);for(const s of[-1,1])B.paint.wall(s*w/2,s<0?8.6:3.4,0,e,s<0?5.6:10.8,s*PI/2,0xb7c6c8);
     for(let i=0;i<=26;i++){const a=-w/2+i*w/26,b=lerp(8.6,3.4,i/26);for(const s of[-1,1])box(a,b,s*(e/2+.05),.09,14.2-b,.14,0x8b999b)}for(let i=0;i<5;i++)for(const s of[-1,1])B.neon.wall(-9+i*4.6,10.4,s*(e/2+.09),2.8,1.6,s>0?0:PI,0xf2f6ee);gd(e/2-1.4,6);addCol(0,0,9,e,14);addCol(w/2-4,0,8,e,14)});setP(cx,Y,cz,ry);nameP('151동 미술관',12.2,max(9,d)/2+.3,'#1b2f6b');XF=null}}

  // ── 정문 '샤' ── ㅅ, ㄱ, ㄷ을 이은 은회색 강철 구조물. 발끝이 땅 위로 꺾여 눕고, 오른발에서 기둥이 솟는다 (밖에서 보는 쪽이 앞)
  {const X=1475,Y=2812,x=UX(X),z=UZ(Y),gy=24.4;level(x,z+2,46,34,0,gy);mark(X,Y,46,30,0);at0(X,Y,PI,()=>{const LT=0xd3d8db,MD=0xaab1b6,DK=0x7c858b;
    // 두꺼운 판 두 장 사이로 속이 들여다보이는 상자꼴 부재
    const quad=(p,z0,z1,c)=>{const k=col(c);B.paint.poly(p.map(q=>[q[0],q[1],z1]),[0,0,1],k);B.paint.poly(p.map(q=>[q[0],q[1],z0]),[0,0,-1],k);let mx=0,my=0;for(const q of p){mx+=q[0]/4;my+=q[1]/4}for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4];let nx=b[1]-a[1],ny=a[0]-b[0];const l=hypot(nx,ny)||1;if(nx*((a[0]+b[0])/2-mx)+ny*((a[1]+b[1])/2-my)<0){nx=-nx;ny=-ny}B.paint.poly([[a[0],a[1],z1],[b[0],b[1],z1],[b[0],b[1],z0],[a[0],a[1],z0]],[nx/l,ny/l,0],k)}},
     mem=(c0,c1,e0,e1)=>{quad([c0,c1,e1,e0],1.15,1.65,LT);quad([c0,c1,e1,e0],-1.65,-1.15,LT);const f=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];quad([f(c0,e0,.16),f(c1,e1,.16),f(e1,c1,.16),f(e0,c0,.16)],-1.15,1.15,DK);const L=hypot(c1[0]-c0[0],c1[1]-c0[1]),n=max(1,Math.round(L/2.4));for(let i=0;i<=n;i++){const t0=max(0,i/n-.05/L*2),t1=min(1,i/n+.05/L*2);quad([f(c0,c1,t0),f(c0,c1,t1),f(e0,e1,t1),f(e0,e1,t0)],-1.15,1.15,MD)}};
    for(const s of[-1,1]){mem([0,21.6],[s*14.6,2.2],[0,18.2],[s*13.1,0]);mem([s*14.6,2.2],[s*(s>0?21:19.4),2.2],[s*13.1,0],[s*(s>0?21:19.4),0]);addCol(s*16.4,0,9,3.6,2.4);for(let i=0;i<4;i++)addCol(s*(12-i*2.4),0,2.6,3.4,2+0*i);B.neon.box(s*17,.02,2.3,3,.12,.25,0xfff0d0);B.neon.box(s*17,.02,-2.3,3,.12,.25,0xfff0d0);B.glow.flat(s*13,.12,3,12,8,0xffe2b0)}
    mem([17.2,2.2],[17.2,25.4],[19.4,2.2],[19.4,25.4]);mem([12,25.4],[19.4,25.4],[12,23.2],[19.4,23.2]);mem([19.4,20],[23,20],[19.4,17.9],[23,17.9]);mem([19.4,15.4],[23,15.4],[19.4,13.3],[23,13.3]);addCol(18.3,0,2.6,3.6,26);
    // 아래에서 비추는 등
    for(const s of[-1,1])for(let i=0;i<7;i++){const t=(i+.5)/7;B.neon.box(s*lerp(.6,13.2,t),lerp(18,1.2,t)-.25,0,.5,.08,1.6,0xfff4de)}
    // 바닥의 학교 문장
    const cir=(r0,r1,y,c)=>{const k=col(c);for(let i=0;i<48;i++){const a=i/48*6.2832,b=(i+1)/48*6.2832,p=(r,t)=>[cos(t)*r,y,10+sin(t)*r];B.flat.poly(r0?[p(r0,a),p(r0,b),p(r1,b),p(r1,a)]:[[0,y,10],p(r1,b),p(r1,a)],[0,1,0],k)}};
    B.walk.flat(0,.05,1,46,32,0xaaa59b,[[0,0],[15,0],[15,10],[0,10]]);cir(0,6,.09,0xd8d3c6);cir(5.6,6,.11,0x1b2f6b);cir(4.2,4.4,.11,0x1b2f6b);for(let i=0;i<26;i++){const a=.5+i*.205;B.flat.box(cos(a)*3.5,.1,10+sin(a)*3.5,.62,.03,.24,0x1b2f6b,-a+.7)}for(const s of[-1,1])B.flat.poly([[0,.13,8.9],[s*2,.13,8.4],[s*2,.13,10.4],[0,.13,10.9]],[0,1,0],col(0x1b2f6b));B.flat.box(0,.1,11.2,.3,.04,2.4,0x1b2f6b,.7);B.flat.box(0,.1,11.2,.3,.04,2.4,0x1b2f6b,-.7);
    // 세모꼴 물길 '지식의 계단'과 의자
    for(let i=0;i<3;i++){const a=-21+i*.9,t=9-i*2.4,k=col([0xb9b2a4,0xc6c0b3,0xd3cdc0][i]),y=.25+i*.28,p=[[a,-9],[a+t,-9],[a,-9-t*.0+t]];B.flat.poly(p.map(q=>[q[0],y,q[1]]),[0,1,0],k);p.forEach((q,j)=>{const r=p[(j+1)%3],n=[r[1]-q[1],0,q[0]-r[0]],l=hypot(n[0],n[2]);B.flat.poly([[q[0],0,q[1]],[r[0],0,r[1]],[r[0],y,r[1]],[q[0],y,q[1]]],[n[0]/l,0,n[2]/l],k)});const w=.7;B.paint.poly([[a+w*.5,y+.03,-9+w*.5],[a+t-w*1.7,y+.03,-9+w*.5],[a+w*.5,y+.03,-9+t-w*1.7]],[0,1,0],col(0x5f97a8))}addCol(-18.5,-6.8,5,4.4,.8);
    for(let i=0;i<7;i++){box(-9+i*3,0,-12.5,1.5,.45,.7,0xa9a294);box(-9+i*3,.45,-12.5,1.5,.08,.7,0xa67c55)}
    box(-17,-.4,12.6,9,2.1,1,0xa9a294);box(-17,1.7,12.6,9.3,.2,1.3,0x7d776b);addCol(-17,12.6,9,1,2);sub(-17,12.6,0,()=>nameP('서울대학교',.85,.56,'#1b2f6b'))},gy);LMK.push(['서울대학교 정문',x,z-12])}

  // ── 대운동장 ──
  {const X=1310,Y=2595,ry=atan2(-.823,-.568),y=snuY(UZ(Y))+.2;level(UX(X),UZ(Y),76,50,ry,y);mark(X,Y,72,48,ry);at0(X,Y,ry,()=>{const el=(a,b,y,c)=>{for(let i=0;i<44;i++){const p=i/44*6.2832,q=(i+1)/44*6.2832,g=(t,r,s)=>Math.sign(t)*abs(t)**.8*r;B.flat.poly([[0,y,0],[g(cos(q),a),y,g(sin(q),b)],[g(cos(p),a),y,g(sin(p),b)]],[0,1,0],col(c))}};el(36.5,22.8,.06,0xb9b2a2);for(let k=0;k<5;k++){el(35.4-k*1.4,21.7-k*1.4,.08+k*.04,0xf0ece2);el(35.25-k*1.4,21.55-k*1.4,.1+k*.04,0xb2503a)}el(28,14.2,.3,0x5f9a45);for(let i=-5;i<=5;i+=2)B.flat.flat(i*3.9,.32,0,3.8,19,0x6fa850);B.mark.flat(0,.34,0,.25,20,0xf4f4f2);for(const s of[-1,1]){B.mark.flat(s*21,.34,0,.25,20,0xf4f4f2);B.mark.flat(0,.34,s*10,42,.25,0xf4f4f2);for(const q of[-1,1])box(s*21.3,.3,q*1.9,.12,1.8,.12,0xffffff);box(s*21.3,2.1,0,.12,.12,3.9,0xffffff)}
    const sd=-1;for(let i=0;i<6;i++)box(0,0,sd*(23.4+i*.95),44,.5+i*.5,1,i%2?0xc4beb1:0xaaa497);box(0,6,sd*27.4,20,.3,6,0xeef0ef);for(const s of[-1,1])cyl(.15,.15,6,s*9,0,sd*29.2,0x8f979c);addCol(0,sd*26.2,44,5,3);for(const a of[-1,1])for(const b of[-1,1]){cyl(.16,.24,16,a*35,0,b*23,0x8f979c);box(a*34.6,16,b*23,1,1.2,3,0x2f3438);B.neon.wall(a*34.05,16.1,b*23,2.7,1,-a*PI/2,0xfff6e0);addCol(a*35,b*23,.5,.5,16)}},y);LMK.push(['서울대 대운동장',UX(X),UZ(Y)])}

  // ── 자하연 ──
  {const X=1098,Y=2022,y=hgt(UX(X),UZ(Y));level(UX(X),UZ(Y),24,20,.35,y);mark(X,Y,22,17,.35);at0(X,Y,.35,()=>{const n=36,R=i=>{const a=i/n*6.2832,r=1+.13*sin(a*2+.6)+.07*sin(a*3);return[cos(a)*9.6*r,sin(a)*6.8*r]};for(let i=0;i<n;i++){const a=R(i),b=R(i+1);B.paint.poly([[0,.16,0],[b[0],.16,b[1]],[a[0],.16,a[1]]],[0,1,0],col(0x2c5a58));B.flat.geo(SPH,a[0]*1.05,.2,a[1]*1.05,[0x8d887c,0xa39d8f,0x777266][i%3],.7+.3*sin(i*7),.45,.6)}for(let i=0;i<14;i++)B.flat.flat(cos(i*2.4)*(3+i*.3),.19,sin(i*2.4)*(2+i*.25),.7,.7,0x5f8f4a);for(const[a,b]of[[-11,-6],[10.5,6.5],[-10,7]]){const[p,q]=xw(a,b);tree(p,q,1.35,0)}
    box(12.6,.02,0,5,.3,15,0x8a6242);for(let i=0;i<4;i++){box(12.6,.32,-5.4+i*3.6,2.2,.42,.5,0xa67c55)}cyl(.12,.12,1.6,0,.1,0,0xb9bec2);for(let i=0;i<8;i++)B.glass.box(cos(i*.785)*.6,.2,sin(i*.785)*.6,.12,2.2-.1*i,.12,0xdff2f6);addCol(0,0,17,11,.5);nameP('자하연',.5,8)},y);LMK.push(['자하연',UX(1125),UZ(2075)])}

  // ── 아크로폴리스 계단, 총장잔디 앞 깃대, 노천강당 ──
  for(const[X,Y,a,w,n]of[[1150,1872,.785,17,16],[1190,1742,.4,9,9]])for(let i=0;i<n;i++){const u=(i-n/2)*3.6,px=X+cos(a)*u,py=Y+sin(a)*u;at0(px,py,atan2(-cos(a),-sin(a)),()=>{box(0,-.5,0,w,.62,1.1,i%2?0xb7b0a2:0xc9c3b6)})}
  at0(1246,1962,PI/4,()=>{for(const[u,H,c]of[[0,13,0xf4f4f2],[-2.4,11,0x1b2f6b],[2.4,11,0xf4f4f2]]){cyl(.09,.13,H,u,0,0,0xd9dde0);B.flat.wall(u+1.2,H-1.8,0,2.3,1.5,0,c)}});
  at0(708,1700,0,()=>{for(let r=0;r<6;r++)for(let i=0;i<=16;i++){const a=PI*(.05+.9*i/16),R=5+r*1.15;box(cos(a)*R,-.6,-sin(a)*R,R*.19,.9+r*.32,1.1,r%2?0xc4beb1:0xb3ac9e,a+PI/2)}box(0,-.3,2.6,11,.8,5,0xa67c55);box(0,0,5.4,11,4,.5,0xd6cfc0);addCol(0,5.4,11,.6,4)});

  // ── 나무와 가로수, 학생들 ──
  for(let i=0;i<SNT.length;i+=2){const x=UX(SNT[i]),z=UZ(SNT[i+1]);if(occ[gi(x,z)]==4)tree(x,z,R1(.95,1.5),i%6?i/2%3:3,i%4==0)}
  for(const e of E)if(e.nm=='서울대순환로'||e.nm=='공대길')for(let s=e.j0+12;s<e.L-e.j1-12;s+=11)for(const q of[-1,1]){const[x,z]=off(e,s,q*(e.hw+3.3)),[a,b]=off(e,s,q*(e.hw+6.5));if(gw(a,b)<6&&[0,5].includes(gw(a,b))&&occ[gi(a,b)]==4)tree(x,z,1.15,0)}
  const cr=(X,Y,a,b,n)=>CROWD.push({x:UX(X),z:UZ(Y),s:0,c:1,a,b,n});cr(1130,2080,9,9,9);cr(1165,1905,9,6,12);cr(1190,1360,8,6,9);cr(1475,2790,14,6,10);cr(1100,2350,6,14,8);
  for(const[n,X,Y]of[['서울대학교',1180,1990],['중앙도서관 관정관',1155,1895],['서울대 공과대학',1190,1360],['서울대 301동',1094,510],['규장각',1250,2310],['서울대 미술관',1385,2740],['관악학생생활관',470,2230],['서울대 노천강당',708,1730]])LMK.push([n,UX(X),UZ(Y)]);

  // ── 바닥 ── 지도의 길과 잔디를 땅 위에 한 장으로 깐다. 가까이 갔을 때 한 번만 만든다
  let laid=0;const lay=()=>{if(laid)return;laid=1;const K=touch?2:4,W=400*K,H=808*K,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),im=g.createImageData(W,H),D=im.data,PL=[[88,112,54],[88,88,88],[140,103,88],[186,166,120],[58,96,110],[66,90,46]],w=new Float32Array(7),G=(a,b)=>GB[clamp(a,0,399)+clamp(b,0,807)*400];
    // 칸 경계를 둥글게 이어 붙인다
    for(let b=0;b<808;b++)for(let a=0;a<400;a++){const c=G(a,b);let same=true;for(let i=-2;i<3&&same;i++)for(let j=-2;j<3;j++)if(G(a+i,b+j)!=c){same=false;break}
     for(let v=0;v<K;v++)for(let u=0;u<K;u++){let k=c,cu=0;if(!same){w.fill(0);const px=(u+.5)/K-.5,py=(v+.5)/K-.5;for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const d=(i-px)**2+(j-py)**2;w[G(a+i,b+j)]+=exp(-d*.9)}let m=0,m2=0,k2=0;for(let i=0;i<7;i++)if(w[i]>m){m2=m;k2=k;m=w[i];k=i}else if(w[i]>m2){m2=w[i];k2=i}cu=k!=6&&k2!=6&&(m-m2)<.34&&(k==1||k==2)&&(k2==0||k2==5)}
      const o=((b*K+v)*W+a*K+u)*4;if(k==6){D[o]=88;D[o+1]=112;D[o+2]=54;D[o+3]=0;continue}const n=.9+.2*Math.random(),p=cu?[176,170,158]:PL[k];D[o]=p[0]*n;D[o+1]=p[1]*n;D[o+2]=p[2]*n;D[o+3]=255}}g.putImageData(im,0,0);
    const t=new T.CanvasTexture(cv);t.encoding=landT.encoding;t.anisotropy=landT.anisotropy;const p=[],uv=[],ix=[],i0=floor((UX(1660)+MX)/TC),i1=Math.ceil((UX(60)+MX)/TC),j0=floor((UZ(3292)+MZ)/TC),j1=min(TH-1,Math.ceil((UZ(60)+MZ)/TC)),N=i1-i0+1;
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i*TC-MX,z=j*TC-MZ;p.push(x,TY[i+j*TW]+.07,z);uv.push((UIX(x)/4-15)/400,1-(UIZ(z)/4-15)/808)}for(let j=0;j<j1-j0;j++)for(let i=0;i<i1-i0;i++){const q=i+j*N,x=(i+i0+.5)*TC-MX,z=(j+j0+.5)*TC-MZ;let on=0;for(const a of[-4,0,4])for(const b of[-4,0,4])if(gw(x+a,z+b)!=6)on=1;if(on)ix.push(q,q+N,q+1,q+1,q+N,q+N+1)}
    const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(p,3));s.setAttribute('uv',new T.Float32BufferAttribute(uv,2));s.setIndex(ix);s.computeVertexNormals();const m=M({map:t,roughness:.95,alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-.5,polygonOffsetUnits:-3});m.onBeforeCompile=h=>{h.uniforms.dtl={value:landT};h.fragmentShader='uniform sampler2D dtl;\n'+h.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=.55+.55*texture2D(dtl,vUv*vec2(90.,182.)).g;')};const o=new T.Mesh(s,m);o.receiveShadow=true;scene.add(o)};
  for(const[X,Y]of[[1475,2850],[1440,2400],[1400,1900],[1350,1300],[1300,700],[1200,300],[1100,2500],[1000,2000],[1000,1300],[600,2100],[430,2500],[430,3000],[700,1500]])later(UX(X),UZ(Y),0,24,lay)}
