/* ───────── 캠퍼스 짓는 틀 ─────────  (07-buildings.js의 블록이 이어진다)
   한국외대(07-c-hufs.js)와 대학교 12곳(07-c-unis.js)이 같이 쓴다. U: {Sc 배율, gx gz 실제 미터 → 게임 자리, ux uz 거꾸로, W, inP}
   FH 층 높이, sc 건물 이름판 색 */
function campKit({Sc,gx,gz,ux,uz,W,inP},{FH=2.6,sc='#0e2c4c',nm}={}){
 const A4=P=>[min(...P.map(p=>p[0])),max(...P.map(p=>p[0])),min(...P.map(p=>p[1])),max(...P.map(p=>p[1]))];
 const mkP=(P,v)=>{const[a,b,c,d]=A4(P);for(let x=gx(a);x<=gx(b);x++)for(let z=gz(c);z<=gz(d);z++)if(inP(P,ux(x),uz(z))){const k=gi(x,z);if(!GK[k]&&(v==1||occ[k]!=1))occ[k]=v}};
 const mkA=P=>{const[a,b,c,d]=A4(P);for(let x=gx(a);x<=gx(b);x++)for(let z=gz(c);z<=gz(d);z++)if(inP(P,ux(x),uz(z))){const k=gi(x,z);if(!GK[k]&&!occ[k])occ[k]=4}};
 const strip=(P,w,c,m='flat',lift=.1)=>{const q=[];for(let i=0;i<P.length-1;i++){const[a,b]=P[i],[e,f]=P[i+1],n=max(1,Math.round(hypot(e-a,f-b)*Sc/2));for(let k=0;k<n+(i==P.length-2?1:0);k++)q.push([lerp(a,e,k/n),lerp(b,f,k/n)])}
   const T1=q.map((p,i)=>{const a=q[max(0,i-1)],b=q[min(q.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]}),pt=(i,o)=>{const x=gx(q[i][0]-T1[i][1]*o),z=gz(q[i][1]+T1[i][0]*o);return[x,terr(x,z)+lift,z]},N=w>3?2:1;
   if(asph(c)&&m=='flat'&&w*Sc>1)rdw(q.map(p=>[...W(...p),w*Sc]),nm||sc);for(let i0=0;i0<q.length-1;i0+=14)later(...W(...q[i0]),0,0,()=>{XF=null;chunk(...W(...q[i0]));for(let i=i0;i<min(q.length-1,i0+14);i++){if(GK[gi(...W(...q[i]))]&&GK[gi(...W(...q[i+1]))])continue;for(let k=0;k<N;k++){const a=-w+2*w*k/N,b=-w+2*w*(k+1)/N;B[m].poly([pt(i,a),pt(i,b),pt(i+1,b),pt(i+1,a)],[0,1,0],col(c),[[a/6,i*.5],[b/6,i*.5],[b/6,i*.5+.5],[a/6,i*.5+.5]])}}});
   for(const[a,b]of q)for(let o=-w;o<=w;o+=2){const k=gi(gx(a+o*.8),gz(b+o*.8));if(!GK[k]&&occ[k]!=1)occ[k]=3}},
  yard=(P,c,m='walk',lift=.07,s=4)=>{const[a0,a1,b0,b1]=A4(P),cx=gx((a0+a1)/2),cz=gz((b0+b1)/2);later(cx,cz,0,0,()=>{XF=null;chunk(cx,cz);for(let a=a0;a<a1;a+=s)for(let b=b0;b<b1;b+=s)if(inP(P,a+s/2,b+s/2)&&!GK[gi(gx(a+s/2),gz(b+s/2))]){const p=(u,v)=>[gx(u),terr(gx(u),gz(v))+lift,gz(v)];B[m].poly([p(a,b),p(a,b+s),p(a+s,b+s),p(a+s,b)],[0,1,0],col(typeof c=='function'?c(a,b):c),[[a/7,b/7],[a/7,(b+s)/7],[(a+s)/7,(b+s)/7],[(a+s)/7,b/7]])}});mkP(P,m=='flat'?4:3)};
 const edges=(P,fn)=>{let A=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]});P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l<.2)return;const nx=(q[1]-p[1])/l*Math.sign(A),nz=-(q[0]-p[0])/l*Math.sign(A);fn((p[0]+q[0])/2,(p[1]+q[1])/2,atan2(nx,nz),l*Sc,i)})};
 const roof=(P,y,c)=>{const V2=P.map(p=>new T.Vector2(gx(p[0]),gz(p[1])));for(const t of T.ShapeUtils.triangulateShape(V2,[]))B.flat.poly(t.map(i=>[V2[i].x,y,V2[i].y]),[0,1,0],col(c))};
 const lawn=(a,b)=>[0x46552a,0x4c5a2b,0x3f4d26][floor(hs2(floor(a/8),floor(b/8))*3)];
 const sign=(x,y,z,ry,t,s=1)=>later(x,z,0,0,()=>label((t.length>6?4.2:t.length>3?3:2)*s,.62*s,x+sin(ry)*.1,y,z+cos(ry)*.1,ry,(g,a,b)=>{g.fillStyle=sc;g.fillRect(0,0,a,b);g.fillStyle='#fff';g.font=`800 ${b*.62}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,a/2,b*.54,a*.94)},1));
 const shr=(x,y,z,l,w,n)=>{if(touch)n=Math.ceil(n/3);for(let i=0;i<n;i++){const a=(hs2(x+i,z)-.5)*l,b=(hs2(z+i*3,x)-.5)*w,q=.22+hs2(i,x+z)*.22;B.flat.geo(SPH,x+a,y+q*.3,z+b,[0x36481c,0x2f4620,0x3f5522][i%3],q*1.2,q*.8,q)}};
 const ac=(x,y,z,n)=>{for(let i=0;i<n;i++){box(x+i*1.3,y,z,1,.95,.7,0x9ba6ad);box(x+i*1.3,y+.2,z+.36,.6,.55,.03,0x6a767e)}};
 /* 건물 하나. c 벽, t 벽 재료, g 유리, st 창 모양(b 띠창, p 세로 기둥, w 낱창, c 유리벽, v 세로 살), e 현관 [[a,b,이름]], r 지붕 위 기계실 */
 const bld=(P,F,{c=0xa59f92,t='flat',g=0x7d95a3,st='b',e=[],c2=0x8d8a82,rc=0x8a8e8c,fh=FH,r=1,base=0x6d6c68}={})=>{const ys=[];for(const p of P)ys.push(terr(...W(...p)));const y=max(...ys)+.15,lo=min(...ys)-1.5,h=F*fh;mkP(P,1);const[a0,a1,b0,b1]=A4(P),cx=(a0+a1)/2,cz=(b0+b1)/2,[x,z]=W(cx,cz);
  const En=[],L0=[];edges(P,(a,b,ry,l,i)=>L0.push([a,b,ry,l,i]));for(const q of e){let m=1e9,B0=null;for(const w of L0){const k=w[3]/Sc/2,dx=cos(w[2]),dz=-sin(w[2]),u=clamp((q[0]-w[0])*dx+(q[1]-w[1])*dz,-max(0,k-5),max(0,k-5)),d=hypot(w[0]+dx*u-q[0],w[1]+dz*u-q[1])-(k>6?3:0);if(d<m){m=d;B0=[w[0]+dx*u,w[1]+dz*u,w[2],w[4],u*Sc,q[2]]}}En.push(B0)}
  // 지도에는 외벽을 따라 작은 네모들로
  edges(P,(a,b,ry,l)=>{const d=3.2;mapB.push([gx(a)-sin(ry)*d/2,gz(b)-cos(ry)*d/2,l,d,ry]);setP(gx(a),y,gz(b),ry);const k=l>4?l:l;addCol(0,-.8,k,1.7,h+.6);XF=null});
  later(x,z,0,y,()=>{XF=null;chunk(x,z);roof(P,y+h+.25,rc);edges(P,(a,b,ry,l,i)=>{setP(gx(a),y,gz(b),ry);if(t=='brick')B.brick.noF=1;box(0,lo-y,-.2,l+.3,y-lo+.45,.6,base);
    const n=max(1,Math.round(l/(st=='w'?1.9:2.3))),s=l/n;
    if(st=='c'){B.glassB.wall(0,.4,0,l+.02,h-.1,0,g,[[0,0],[l/6,0],[l/6,h/5.2],[0,h/5.2]]);for(let f=1;f<=F;f++)box(0,f*fh+.12,.05,l+.1,.26,.14,c);if(l>1.5)for(let k=0;k<=n;k++)box(-l/2+k*s,.4,.04,.1,h,.14,c2)}
    else{wall1(t,l+.02,.3,h+.3,c);if(l>1.3)for(let f=0;f<F;f++){const Y=.35+f*fh;if(f==0){B.glassB.wall(0,Y+.25,.04,l-.5,1.9,0,0x50616b,[[0,0],[l/6,0],[l/6,.5],[0,.5]]);continue}
       if(st=='w'){for(let k=0;k<n;k++){const q=-l/2+(k+.5)*s;B.glassB.wall(q,Y+.75,.05,s*.62,1.35,0,g);if(!touch)box(q,Y+.66,.08,s*.68,.1,.16,c2)}}
       else{B.glassB.wall(0,Y+.8,.05,l-.4,1.4,0,g,[[0,0],[l/5,0],[l/5,.5],[0,.5]]);if(!touch||st=='b')box(0,Y+.68,.1,l-.2,.12,.2,c2)}}
     if(st=='p'&&l>1.3)for(let k=0;k<=n;k++)box(-l/2+k*s,.3,.12,.42,h,.5,c2);if(st=='v'&&l>1.3)for(let k=0;k<=(touch?n:n*2);k++)box(-l/2+k*l/(touch?n:n*2),2.9,.3,.14,h-2.9,.55,c2);if(st=='b'&&l>4&&!touch)for(let k=1;k<n;k+=2)box(-l/2+k*s,.3,.06,.24,h,.16,c)}
    box(0,h+.1,.05,l+.4,.85,.6,c2);XF=null});
   if(r){const w=min(7,(a1-a0)*Sc*.3),d=min(5,(b1-b0)*Sc*.3);for(const[a,b]of[[cx,cz],[lerp(a0,a1,.25),lerp(b0,b1,.75)],[lerp(a0,a1,.75),lerp(b0,b1,.25)],[lerp(a0,a1,.5),lerp(b0,b1,.85)]])if([[-1,-1],[1,-1],[1,1],[-1,1]].every(q=>inP(P,a+q[0]*w/2/Sc,b+q[1]*d/2/Sc))){setP(gx(a),y+h+.25,gz(b),0);box(0,0,0,w,2.3,d,c);box(0,2.3,0,w+.3,.2,d+.3,c2);ac(-w/2+.6,2.5,0,min(4,floor(w/1.4)));XF=null;break}}
   for(const[a,b,ry]of En){setP(gx(a),y,gz(b),ry);box(0,lo-y,1.5,5.4,y-lo+.28,3.2,0x8a8d88);for(let k=1;k<4;k++)if(.28-k*.28>lo-y)box(0,lo-y,3.1+k*.4,5.4,y-lo+.28-k*.28,.42,0x94968f);box(0,2.9,1.5,5.8,.35,3.3,c2);for(const q of[-1,1])box(q*2.5,.25,2.7,.3,2.7,.3,c2);B.neon.wall(0,.35,.3,4.2,2.3,0,0xffeccb);for(const q of[-1.05,0,1.05])box(q,.35,.34,.08,2.3,.06,0x3a4146);B.glow.flat(0,.4,3.4,8,4,0xfff0cf);XF=null}});
  for(const[a,b,ry,,,nm]of En)if(nm){const X=gx(a)+sin(ry)*3.2,Z=gz(b)+cos(ry)*3.2;sign(X,y+3.08,Z,ry,nm);for(let u=-3;u<=3;u+=2)for(let v=1;v<7;v+=2){const k=gi(gx(a)+cos(ry)*u+sin(ry)*v,gz(b)-sin(ry)*u+cos(ry)*v);if(occ[k]!=1&&!GK[k])occ[k]=3}}
  return{y,h,x,z,En}};
 const wall1=(m,w,y0,y1,c)=>B[m].wall(0,y0,0,w,y1-y0,0,c);
 return{A4,mkP,mkA,strip,yard,edges,roof,lawn,sign,shr,ac,bld,wall1}}
