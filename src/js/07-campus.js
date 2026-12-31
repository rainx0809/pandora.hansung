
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
 // 정문 '샤'를 지나 올라가면 총장잔디, 행정관, 아크로폴리스, 중앙도서관이 한 줄로 놓이고, 관정관이 도서관 위를 가로지른다.
 // (x: 중심축에서 동쪽, z: 남쪽 산 방향)
 {const cx=SNU[0]-54.6,cz=SNU[1]+1652.8,Y=24.06,G=0xc9c4b8,W0=0xe9e6dd;
  const at0=(x,z,ry,fn,y=Y)=>{setP(cx+x,y,cz+z,ry);fn();XF=null};
  const lot=(x,z,w,d,ry,y,n,fn,sg)=>{level(cx+x,cz+z,w+8,d+8,ry,y);const S=sin(ry),K=cos(ry);for(let a=-w/2-3;a<=w/2+3;a+=1)for(let b=-d/2-3;b<=d/2+5;b+=1){const q=gi(cx+x+a*K+b*S,cz+z-a*S+b*K);if(occ[q]!=1)occ[q]=3}
   at0(x,z,ry,()=>{foot(w+3,d+3,0xb5afa2);fn(w,d);if(n)nameP(n,sg?sg[0]:6,sg?sg[1]:d/2+.6)},y+.06);mapB.push([cx+x,cz+z,w,d,ry])};
  for(let a=-50;a<=50;a++)for(let b=-18;b<=60;b++){const q=gi(cx+a,cz+b);if(occ[q]!=1)occ[q]=3}level(cx,cz+21,98,76,0,Y-.06);
  const slab=(w,d,ys,c,o=.6)=>{for(const y of ys)box(0,y,0,w+o,.45,d+o,c)},ribs=(w,d,h,n,c,k=.7)=>{for(let i=0;i<=n;i++)for(const s of[-1,1])box(-w/2+i*w/n,0,s*(d/2+.25),k,h,.9,c)},gd=(z,w=6,h=3.2)=>{box(0,0,z+.4,w,h,1,0x4a5359);B.neon.wall(0,.15,z+.92,w-.8,h-.6,0,0xfff0cf);for(let i=-1;i<2;i++)box(i*w/4,.1,z+.95,.1,h-.6,.1,0x2f363b);box(0,h,z+1.7,w+2.4,.35,3.8,W0);for(const s of[-1,1])cyl(.14,.14,h,s*(w/2+.8),0,z+3.2,0x8f979c)};

  // 정문: ㅅ, ㄱ, ㄷ 을 겹친 철 구조물
  {const e=E.find(e=>e.b===ND.gwa),s=e.L-84,[x,z,p]=off(e,s,0),h=atan2(-p.tx,-p.tz),y=roadY(e,s);setP(x,y,z,h);const c=0x8fa3b0;for(const q of[-1,1]){const o=q*.9;beam(0,17,-11.8,-1,1.2,.5,c,o);beam(0,17,11.8,-1,1.2,.5,c,o)}
   box(0,16.4,0,2.2,1.2,2.6,c);box(16,-1,0,1.4,19.5,2.2,c);box(13.4,17.4,0,6.6,1.1,2.2,c);box(18.4,8.4,0,4,1.1,2.2,c);box(18.4,12.2,0,4,1.1,2.2,c);for(let i=0;i<6;i++)for(const q of[-1,1])box(q*(2.2+i*1.75),13.6-i*2.6,0,.35,.35,2.2,0x748894);
   for(const q of[-12,12,16])addCol(q,0,2,2.6,18);B.neon.box(0,15.4,1.5,.9,.9,.1,0xe6f2ff);
   for(const q of[-1,1]){box(q*22,-.6,1,9,2.4,1.2,0xa9a294);box(q*22,1.8,1,9.3,.25,1.5,0x7d776b);addCol(q*22,1,9,1.2,2)}box(-22,.3,1.66,6.4,1.1,.1,0x1b2f6b);plates.push([XF.x-22*XF.c+1.75*XF.s,XF.y+.85,XF.z+22*XF.s+1.75*XF.c,h,'서울대학교','#1b2f6b']);XF=null;
   for(let a=-28;a<=28;a+=1)for(let b=-5;b<=5;b+=1){const q=gi(x+a*cos(h)+b*sin(h),z-a*sin(h)+b*cos(h));if(occ[q]!=1)occ[q]=3}LMK.push(['서울대학교 정문',x+sin(h)*9,z+cos(h)*9])}

  // 가운데 축의 바닥, 총장잔디
  at0(0,0,0,()=>{B.walk.flat(0,.05,20,96,74,0xc7c2b6,[[0,0],[32,0],[32,25],[0,25]]);
   box(0,-.2,-4,42,.55,18,0xb0a998);B.flat.flat(0,.37,-4,41,17,0x6c9c47);for(let i=-4;i<=4;i+=2)B.flat.flat(i*4.6,.385,-4,4.6,17,0x7bab52);cyl(.11,.14,12,0,.3,2.6,0xd9dde0);for(const s of[-1,1])cyl(.09,.12,10,s*2.4,.3,2.6,0xd9dde0);B.flat.wall(1.35,10.2,2.6,2.5,1.6,0,0xf4f4f2);B.flat.wall(-1.2,8.7,2.6,2.2,1.4,0,0x1b2f6b);
   for(const s of[-1,1])for(let i=0;i<4;i++){box(s*17.4,.37,-10.5+i*4.4,.5,.42,2.4,0x8a6242);box(s*17.4,.79,-10.5+i*4.4,.6,.07,2.6,0xa67c55)}
   for(const s of[-1,1])for(let v=-10;v<58;v+=17){cyl(.07,.1,4.4,s*24,.05,v,0x2f3438,'flat',8);box(s*23.6,4.4,v,1,.1,.24,0x2f3438);B.neon.box(s*23.4,4.32,v,.6,.06,.2,0xfff0cf);B.glow.flat(s*23,.12,v,7,7,0xffd9a0);addCol(s*24,v,.2,.2,4)}
   // 아크로폴리스: 도서관으로 오르는 넓은 계단과 잔디 비탈
   for(let i=0;i<5;i++)box(0,0,30.4+i*1.1,24,.12+i*.1,1.2,i%2?0xb7b0a2:0xc6c0b3);for(const s of[-1,1]){box(s*20,-.1,28,13,.5,10,0xb0a998);B.flat.flat(s*20,.42,28,12.4,9.4,0x6c9c47);for(let i=0;i<7;i++)B.flat.geo(SPH,s*20+cos(i)*4.6,.75,28+sin(i*1.8)*3.4,0x3f6a35,.7,.55,.7)}
   for(let r=1;r<5;r++)for(let i=0;i<16;i++){const a=i/16*6.283,b=a+.33;B.mark.poly([[cos(a)*r*1.4,.09,24+sin(a)*r*1.4*.8],[cos(b)*r*1.4,.09,24+sin(b)*r*1.4*.8],[cos(b)*(r*1.4-.25),.09,24+sin(b)*(r*1.4-.25)*.8],[cos(a)*(r*1.4-.25),.09,24+sin(a)*(r*1.4-.25)*.8]],[0,1,0],col(0x8f887a))}});

  // 행정관(60동): 세로 기둥이 촘촘한 회백색 본부
  at0(0,13,PI,()=>{const w=44,d=10,h=20;foot(w+3,d+3,0xb5afa2);B.conc.box(0,0,0,w,h,d,0xd6cebd,0,12);ribs(w,d,h,16,0xe9e2d2,.75);slab(w,d,[3.8,h-.4],0xefe9db,2);box(0,h,0,w+2.4,1.5,d+2.4,0xe3dccb);box(0,h+1.5,0,16,3,6,0xcfc7b5);gd(d/2+.4,10,3.5);addCol(0,0,w,d,24);nameP('행정관',4.7,d/2+3.3);mapB.push([cx,cz+13,w,d,0]);sub(0,-d/2,PI,()=>gd(.4,6,3))});

  // 중앙도서관(62동)과 그 위를 가로지르는 관정관
  at0(0,43,PI,()=>{const w=54,d=13,h=12.6;foot(w+3,d+3,0xb5afa2);B.brick.box(0,0,0,w,h,d,0xb98a6c,0,12);slab(w,d,[4,8,h],0xe6ded0,1.2);for(let i=0;i<=12;i++)box(-w/2+i*w/12,0,d/2+.3,.9,h,1,0xc79a7b);gd(d/2+.6,9,3.6);door('lib',0,d/2+3.6);addCol(0,0,w,d,14);nameP('중앙도서관',5.1,d/2+3.6);mapB.push([cx,cz+43,w,d,0]);
   // 관정관: 양 끝 다리만 땅을 딛고 도서관 위에 떠 있는 긴 상자
   const z=-8.6,L=88,D=12,y=15.4,H=11.4,wh=0xe8ecee;for(const s of[-1,1]){B.glassB.box(s*36,0,z,14,y,D-1,0xa9c4cf,0,12);for(let i=0;i<6;i++)for(const q of[-1,1])box(s*36-7+i*2.8,0,z+q*(D/2-.3),.4,y,.5,wh);addCol(s*36,z,14,D,30);
     // 메가트러스
     for(const q of[-1,1])for(let i=0;i<2;i++){const a=s*(29-i*9.6);beam(a,y+.2,a-s*9.6,y+H-.4,.55,.4,0xc3ccd1,z+q*(D/2+.45))}}
   B.glassB.box(0,y,z,L-1,H,D-1,0xbcd3dc,0,12);for(const k of[0,.333,.667,1])box(0,y-.35+k*H,z,L+.6,.7,D+.6,wh);for(let i=0;i<=58;i++)for(const q of[-1,1])box(-L/2+i*L/58,y,z+q*(D/2+.12),.16,H,.5,wh);for(const s of[-1,1])box(s*L/2,y,z,.8,H,D+.6,wh);
   for(let i=0;i<14;i++)B.neon.wall(-40+i*6.1,y+.5+(i*7%3)*3.8,z+D/2-.44,2.6,2.6,0,0xffe6b8);box(0,y+H,z-1,L-16,3.2,D-5,0xcfd6d9);B.flat.flat(0,y+H+.4,z+4,L-20,2.6,0x6c9c47);for(let i=0;i<12;i++)B.flat.geo(SPH,-32+i*5.8,y+H+.8,z+4,0x4a7a3c,.9,.7,.8);nameP('관정관',y+H-1.4,z+D/2+.6)});

  // 서쪽: 문화관, 학생회관, 자연과학대학, 체육관
  lot(-38,-2,24,18,PI/2,24,'문화관',(w,d)=>{B.brick.box(0,0,0,w,12,d,0xa4684f,0,12);B.brick.box(0,12,-3,w-7,6,d-7,0x96604a,0,12);slab(w,d,[12],0xddd3c2,1);box(0,18,-3,w-6,.6,d-6,0xddd3c2);for(let i=0;i<7;i++)box(-9+i*3,0,d/2+.5,1,11.6,1.2,0xc08468);gd(d/2+.8,9,3.6);addCol(0,0,w,d,19)},[9.4,9.9]);
  lot(-38,24,26,15,PI/2,24,'학생회관',(w,d)=>{B.conc.box(0,0,0,w,14.4,d,0xd9d2c4,0,12);slab(w,d,[3.4,7,10.6,14.4],0xb9654a,1.6);for(let i=0;i<4;i++)B.flat.wall(-9+i*6,4.4,d/2+.9,3.2,1.5,0,[0xd8362f,0x1b2f6b,0xe9c23a,0x2f7d4f][i]);gd(d/2+.4,7);door('stu',0,d/2+3.6);addCol(0,0,w,d,15)},[12.2,8.4]);
  lot(-68,-14,30,14,PI/2,23,'자연과학대학',(w,d)=>{B.tile.box(0,0,0,w,22,d,0xdedacd,0,12);slab(w,d,[22],0x9fb0a4,1);for(const s of[-1,1])box(s*(w/2-1.6),0,d/2+.4,3.4,24,1.4,0xb7624a);box(0,22,0,10,3,7,0xc9c4b8);gd(d/2);addCol(0,0,w,d,24)},[17.6,7.7]);
  lot(-66,-44,26,17,PI/2,21,'종합체육관',(w,d)=>{B.conc.box(0,0,0,w,9,d,0xd6d2c8,0,12);B.paint.prism([[-d/2-.8,9],[-d/4,12.4],[0,13.6],[d/4,12.4],[d/2+.8,9]],w+1.4,0x6f8fa6);gd(d/2,8);addCol(0,0,w,d,13)},[6.4,9.1]);
  // 대운동장
  level(cx-58,cz-80,62,46,0,18);for(let a=-32;a<=32;a++)for(let b=-24;b<=24;b++){const q=gi(cx-58+a,cz-80+b);if(occ[q]!=1)occ[q]=3}
  at0(-58,-80,0,()=>{const el=(a,b,y,c)=>{for(let i=0;i<40;i++){const p=i/40*6.2832,q=(i+1)/40*6.2832;B.flat.poly([[0,y,0],[cos(q)*a,y,sin(q)*b],[cos(p)*a,y,sin(p)*b]],[0,1,0],col(c))}};el(28.6,20.6,.06,0xb9b2a2);for(let k=0;k<5;k++){el(27.6-k*1.35,19.6-k*1.35,.08+k*.04,0xf0ece2);el(27.45-k*1.35,19.45-k*1.35,.1+k*.04,0xb2503a)}el(20.8,12.8,.3,0x5f9a45);for(let i=-3;i<=3;i+=2)B.flat.flat(i*4.4,.32,0,4.2,16,0x6fa850);B.mark.flat(0,.34,0,.25,17,0xf4f4f2);for(const s of[-1,1]){B.mark.flat(s*15.4,.34,0,.25,17,0xf4f4f2);B.mark.flat(0,.34,s*8.5,31,.25,0xf4f4f2);for(const q of[-1,1])box(s*15.6,.3,q*1.9,.12,1.8,.12,0xffffff);box(s*15.6,2.1,0,.12,.12,3.9,0xffffff)}
   for(let i=0;i<6;i++)box(0,0,-20.6-i*.95,34,.5+i*.5,1,i%2?0xc4beb1:0xaaa497);box(0,6,-24.6,18,.3,6,0xeef0ef);for(const s of[-1,1])cyl(.15,.15,6,s*8,0,-26.6,0x8f979c);addCol(0,-24,34,5,3);nameP('대운동장',4.4,-21.5);for(const a of[-1,1])for(const b of[-1,1]){cyl(.16,.24,14,a*29,0,b*19,0x8f979c);box(a*28.6,14,b*19,1,1.2,3,0x2f3438);B.neon.wall(a*28.05,14.1,b*19,2.7,1,-a*PI/2,0xfff6e0);addCol(a*29,b*19,.5,.5,14)}},18.06);LMK.push(['서울대 대운동장',cx-58,cz-80]);

  // 동쪽: 미술관, 사회대, 규장각, 인문대, 자하연
  lot(52,-90,26,16,-PI/2,20,'미술관',(w,d)=>{// 가운데 심만 땅에 닿고 양쪽이 들린 비스듬한 유리 상자
    B.conc.box(0,0,0,9,7,d-3,0xb9b6ae,0,12);const pr=[[-w/2,8.6],[w/2,3.4],[w/2,14.2],[-w/2,14.2]];for(const s of[-1,1])B.paint.poly((s>0?pr:[...pr].reverse()).map(([a,b])=>[a,b,s*d/2]),[0,0,s],col(0xc6d3d4));B.paint.poly([[-w/2,8.6,-d/2],[w/2,3.4,-d/2],[w/2,3.4,d/2],[-w/2,8.6,d/2]],[-.2,-1,0],col(0x9fadae));box(0,14.2,0,w+.2,.4,d+.2,0xdfe6e6);for(const s of[-1,1])B.paint.wall(s*w/2,s<0?8.6:3.4,0,d,s<0?5.6:10.8,s*PI/2,0xb7c6c8);
    for(let i=0;i<=26;i++){const a=-w/2+i*w/26,b=lerp(8.6,3.4,i/26);for(const s of[-1,1])box(a,b,s*(d/2+.05),.09,14.2-b,.14,0x8b999b)}for(let i=0;i<5;i++)for(const s of[-1,1])B.neon.wall(-9+i*4.6,10.4,s*(d/2+.09),2.8,1.6,s>0?0:PI,0xf2f6ee);gd(d/2-1.6,6,3);addCol(0,0,9,d,14);addCol(10,0,6,d,14)},[12.4,8.4]);
  lot(54,-54,30,16,-PI/2,22,'사회과학대학',(w,d)=>{B.brick.box(0,0,0,w,18,d,0xb27a5e,0,12);slab(w,d,[6,12,18],0xe3dccd,1);B.glassB.box(0,0,d/2+.6,7,20,1.6,0xb9d0da,0,12);addCol(0,0,w,d,19);gd(d/2+1.4)},[15,9.2]);
  lot(56,-22,24,14,-PI/2,24,'규장각',(w,d)=>{B.conc.box(0,0,0,w,9,d,0xddd6c6,0,12);for(let i=0;i<7;i++){cyl(.42,.46,8.6,-w/2+1+i*(w-2)/6,0,d/2+1.5,0xcfc6b2);addCol(-w/2+1+i*(w-2)/6,d/2+1.5,.9,.9,8)}box(0,8.6,.8,w+2,1,d+4,0xa89c86);const g=0x3d4347;B.flat.prism([[-d/2-3,9.4],[-d/4,12],[0,15],[d/4,12],[d/2+4,9.4]],w+5,g);box(0,14.8,0,w+5.4,.6,.8,0x2c3135);gd(d/2,5,3);addCol(0,0,w,d,14)},[7.2,9.6]);
  lot(58,10,30,12,-PI/2,24,'인문대학',(w,d)=>{B.conc.box(0,0,0,w,14.4,d,0xcfc8b8,0,12);slab(w,d,[3.6,7.2,10.8,14.4],0xe9e3d5,1.4);for(const s of[-1,1])box(s*(w/2-2),0,d/2+.5,3.8,16,1.2,0xb7624a);gd(d/2+.4);door('uni',0,d/2+3.6,'인문대 강의실');addCol(0,0,w,d,15)},[12,6.9]);
  lot(40,33,24,11,-PI/2,24,'인문대 신양관',(w,d)=>{B.brick.box(0,0,0,w,11,d,0xa86a50,0,12);slab(w,d,[11],0xe3dccd,1);B.glassB.box(6,0,d/2+.5,8,10,1.4,0xb9d0da,0,12);gd(d/2);addCol(0,0,w,d,12)},[8.8,6.2]);
  at0(34,8,0,()=>{const n=36,R=i=>{const a=i/n*6.2832,r=1+.13*sin(a*2+.6)+.07*sin(a*3);return[cos(a)*7.4*r,sin(a)*9.4*r]};for(let i=0;i<n;i++){const a=R(i),b=R(i+1);B.paint.poly([[0,.16,0],[b[0],.16,b[1]],[a[0],.16,a[1]]],[0,1,0],col(0x2c5a58));B.flat.geo(SPH,a[0]*1.05,.2,a[1]*1.05,[0x8d887c,0xa39d8f,0x777266][i%3],.7+.3*sin(i*7),.45,.6)}for(let i=0;i<14;i++)B.flat.flat(cos(i*2.4)*(2+i*.28),.19,sin(i*2.4)*(3+i*.3),.7,.7,0x5f8f4a);for(const[a,b]of[[-5.5,11],[6,-10.5],[-6.5,-9]]){const[p,q]=xw(a,b);tree(p,q,1.35,0)}for(const s of[-1,1]){box(s*9.6,.05,0,.5,.42,2.6,0x8a6242);box(s*9.6,.47,0,.6,.07,2.8,0xa67c55)}box(-3.4,.1,12.4,1.6,1.1,.5,0x8d887c);addCol(0,0,12,16,.5);nameP('자하연',.35,12.72)});LMK.push(['자하연',cx+34,cz+21]);

  // 길가 은행나무, 소나무 숲, 학생들
  {const e=E.find(e=>e.b===ND.gwa);for(let s=e.L-74;s<e.L-14;s+=8.5)for(const q of[-1,1]){const[x,z]=off(e,s,q*10.4);if(!occ[gi(x,z)]||occ[gi(x,z)]==3&&!solid(x,z,hgt(x,z)+1))tree(x,z,1.15,0)}}
  for(let i=0;i<150;i++){const a=R1(-92,86),b=R1(-104,60),q=gi(cx+a,cz+b);if(occ[q])continue;tree(cx+a,cz+b,R1(.9,1.5),i%3);occ[q]=4}
  for(let a=-94;a<=90;a+=2)for(let b=-106;b<=62;b+=2){const q=gi(cx+a,cz+b);if(!occ[q])occ[q]=4}
  CROWD.push({x:cx,z:cz-4,s:0,c:1,a:19,b:12,n:10},{x:cx,z:cz+27,s:0,c:1,a:20,b:5,n:12});LMK.push(['서울대학교',cx,cz-13],['중앙도서관 관정관',cx,cz+29])}
