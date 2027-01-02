
/* ═════ 홍제천 그림 ═════  (07-buildings.js의 블록이 이어진다) 자리와 높이는 06d-hongje.js */
{const{q,T:TT,F,X,N,K}=HJ,V=(i,v)=>HJ.pt(i,v*K[i]),hy=(i,v)=>{const[x,z]=V(i,v);return HJ.Y({i,v},terr(x,z))},ix=(x,z)=>{let b=1e9,k=0;q.forEach((p,i)=>{const d=(p[0]-x)**2+(p[1]-z)**2;if(d<b){b=d;k=i}});return k},
  fl=i=>atan2(-TT[i][1],TT[i][0]), // 지역 x: 흐르는 쪽, z: 흐름의 오른쪽
  quad=(m,i,j,a,b,ya,yb,c,uv)=>{const p=(k,v,y)=>{const[x,z]=V(k,v);return[x,y(k,v),z]};B[m].poly([p(i,a,ya),p(i,b,ya),p(j,b,yb||ya),p(j,a,yb||ya)],[0,1,0],col(c),uv)},
  IW=ix(-1014,-440),WM=IW+21,PK=ix(-1156,-243),top=(i,v)=>{const[x,z]=V(i,v),k=gi(x,z);return GK[k]||und.has(k)||abs(v)>9&&abs((bgAt(x,z)||{v:99}).v)<15.5},nearX=(i,r)=>X.some(c=>abs(c.i-i)*2<r),FB=ix(-1290,-211),cliff=(i,s)=>s<0&&i>IW-15&&i<IW+15,mill=(i,s)=>s<0&&i>=IW+15&&i<WM+7;
 // 계단: 다리 옆과 공원, 폭포 앞
 const HS=[[IW+2,1],[WM+9,-1],[PK,1],[PK-22,-1],[PK+16,1]];X.forEach((c,n)=>{for(const[d,s]of[[17,1],[-17,-1]]){const i=c.i+d;if(i>6&&i<N-20&&!bgAt(...V(i,s*12))&&!cliff(i,s)&&!mill(i,s)&&!HS.some(h=>h[1]==s&&abs(h[0]-i)<9))HS.push([i,s])}});
 const gap=(i,s)=>HS.some(h=>h[1]==s&&abs(h[0]-i)<1.3)||abs(i-FB)<2;
 for(const[i,s]of HS){for(let v=8;v<15;v+=.8)for(const d of[-.6,0,.6]){const k=gi(...V(clamp(i+d,0,N-1)|0,s*v));if(occ[k]==4)occ[k]=3}
  const[x,z]=V(i,s*11.2),d=atan2(-TT[i][1]*s,TT[i][0]*s);later(x,z,d,0,()=>{const a=hy(i,s*8.2),b=hy(i,s*14),L=5.9*K[i],n=touch?8:13;for(let k=0;k<n;k++){const t=(k+.5)/n,y=lerp(a,b,(k+1)/n)+.04;B.gr.box(0,y-1,-L/2+t*L,2.8,1,L/n+.03,0xd6d1c5,0,3.2)}for(const e of[-1,1]){B.flat.box(e*1.5,a-.4,-L/2,.28,1.4,.28,0xb8b2a6);B.flat.box(e*1.5,b-.4,L/2,.28,1.5,.28,0xb8b2a6);sub(e*1.5,0,PI/2,()=>{beam(L/2,a+.95,-L/2,b+1.05,.07,.07,0x454c50);beam(L/2,a+.5,-L/2,b+.6,.05,.05,0x454c50)})}})}
 for(let A=0;A<N-1;A+=12){const Z=min(N-1,A+12),m=(A+Z)>>1;later(q[m][0],q[m][1],0,0,()=>{XF=null;chunk(...q[m]);const f=i=>HJ.fy(i);
  for(let k=A;k<Z;k+=2){const l=min(Z,k+2),u=k*.6,w=l*.6;
   quad('paint',k,l,-4.35,4.35,i=>max(f(i)-.13,WL+.03),0,0x3b6468);
   // 여울: 돌을 넘는 흰 물살
   if(hs2(k,3)>.62||F[k]-F[l]>.25)for(let n=0;n<4;n++){const o=(hs2(k,n)-.5)*6.6,[x,z]=V(k,o);B.paint.box(x,max(f(k)-.125,WL+.04),z,.9+hs2(n,k),.03,.13,0xdfecec,fl(k)+hs2(n,k)*.3)}
   for(const s of[-1,1]){if(cliff(k,s))continue;
    // 물가의 큰 돌
    for(let n=0;n<(touch?1:3);n++){const r=hs2(k*1.7+n,s*5+n),[x,z]=V(k,s*(4.1+r*.9));if(r>.25)B.flat.geo(SPH,x,f(k)-.05,z,[0x8b857a,0x9a9488,0x767168][n],.35+r*.5,.28+r*.2,.45+r*.3)}
    if(!mill(k,s)){ // 자전거길(오른쪽)과 산책로(왼쪽)
     const P=i=>f(i)+.34;if(s>0){quad('flat',k,l,5.4,8,P,0,0x6d3a34);quad('flat',k,l,6.62,6.74,i=>P(i)+.02,0,(k/2)%3?0xf1e6c8:0x6d3a34);for(const v of[5.4,7.9])quad('flat',k,l,v,v+.1,i=>P(i)+.02,0,0xf3f1ea)}else{quad('walk',k,l,-8,-5.4,P,0,0xc2b59c,[[u/2,0],[u/2,1.3],[w/2,1.3],[w/2,0]])}
     quad('flat',k,l,s*5.25,s*5.4,i=>f(i)+.36,0,0xa9a397);quad('flat',k,l,s*8,s*8.15,i=>f(i)+.36,0,0xa9a397);
     // 둔치 아래쪽 자연석 두 단
     if(!HS.some(h=>h[1]==s&&abs(h[0]-k)<3)&&!touch)for(let n=0;n<2;n++){const[x,z]=V(k+n,s*8.7);B.flat.box(x,hy(k,s*8.7)-.3,z,1.86,.85+hs2(k,n)*.25,.9,[0x8f8a7e,0x807a6e,0x9c968a][(k+n)%3],fl(k)+(hs2(n,k)-.5)*.2)}}
    // 윗길: 난간, 보도, 벚나무, 등
    const t0=top(k,s*14),t1=top(l,s*14),t2=top(k,s*16.6)||top(l,s*16.6);if(t0||t1)continue;
    const Y=(i,v)=>hy(i,v)+.12,g=gap(k,s)||gap(k+1,s);if(!t2)quad('walk',k,l,s*14.1,s*16.7,Y,0,0xb98f78,[[u/2,0],[u/2,1.3],[w/2,1.3],[w/2,0]]);
    if(!g&&!(s>0&&abs(k-IW)<14)){const[a,b]=V(k,s*13.9),[c,d]=V(l,s*13.9),y=hy(k,s*13.9),y2=hy(l,s*13.9),r=atan2(-(d-b),c-a),L=hypot(c-a,d-b);B.flat.box(a,y-.3,b,.1,1.4,.1,0x3f5a4c,r);for(const h of[.42,.72,1.04])B.flat.box((a+c)/2,(y+y2)/2+h,(b+d)/2,L+.04,h>1?.09:.05,h>1?.1:.05,h>1?0x6f4f34:0x3f5a4c,r);setP((a+c)/2,(y+y2)/2,(b+d)/2,r);colUp=1;addCol(0,0,L+.1,.3,1.2);colUp=0;XF=null}
    if(k%12==4&&!t2&&!nearX(k,26)){const[x,z]=V(k,s*14.4),y=hy(k,s*14.4);B.flat.box(x,y,z,.13,4.6,.13,0x33403a);const[a,b]=V(k,s*13.5);B.flat.box((x+a)/2,y+4.5,(z+b)/2,.1,.08,hypot(x-a,z-b),0x33403a,fl(k));B.neon.box(a,y+4.35,b,.5,.14,.3,0xffe6b8,fl(k));const[c,d]=V(k,s*9);B.glow.flat(c,hy(k,s*7)+.4,d,11,11,0xffd79a)}
    if(k%24==10&&!t2&&!nearX(k,26)&&!g){const[x,z]=V(k,s*16);sub2(x,hy(k,s*16)+.12,z,fl(k)+(s>0?PI:0),bn)}}
   // 오리와 왜가리
   if(k%34==20&&!nearX(k,20)){const[x,z]=V(k,hs2(k,1)*3-1.5),y=max(f(k)-.1,WL+.05);for(let n=0;n<4;n++)duck(x+hs2(n,k)*2.4,y,z+hs2(k,n)*2.4-n*.3,hs2(n,k+1)*6,n)}
   if(k%90==56){const[x,z]=V(k,3.9);heron(x,f(k)-.1,z,hs2(k,8)*6)}}
  // 징검다리
  })}
 function sub2(x,y,z,r,fn){setP(x,y,z,r);fn();XF=null}
 function bn(){for(const e of[-.8,.8])B.flat.box(e,0,0,.1,.45,.5,0x3a4043);for(let i=0;i<3;i++)B.flat.box(0,.45,-.18+i*.18,2,.05,.15,0xa9774a);for(let i=0;i<2;i++)B.flat.box(0,.68+i*.2,-.3,2,.14,.05,0xa9774a);addCol(0,0,2,.6,.9)}
 function duck(x,y,z,r,n){const c=n%2?0x8a6f52:0x7f8a80,S=sin(r),C=cos(r);B.flat.geo(SPH,x,y+.1,z,c,.17,.13,.28);B.flat.geo(SPH,x+S*.24,y+.33,z+C*.24,n%2?0x8a6f52:0x1f5a3c,.09,.1,.1);B.flat.box(x+S*.36,y+.3,z+C*.36,.06,.03,.13,0xe0a83a,r)}
 function heron(x,y,z,r){const S=sin(r),C=cos(r);for(const e of[-.07,.07])B.flat.box(x+C*e,y,z-S*e,.03,.75,.03,0x5a5a4a);B.flat.geo(SPH,x,y+.9,z,0xb4bcc2,.17,.18,.36);B.flat.box(x+S*.3,y+.98,z+C*.3,.08,.6,.08,0xdfe4e6);B.flat.geo(SPH,x+S*.34,y+1.62,z+C*.34,0xe8ecee,.07,.07,.13);B.flat.box(x+S*.56,y+1.58,z+C*.56,.03,.04,.34,0xd9a23a,r)}
 for(let i=34;i<N-60;i+=37)if(!nearX(i,16)&&abs(i-IW)>16&&abs(i-FB)>6&&abs(i-WM)>7){for(let o=-4;o<=4;o+=.5){const[x,z]=V(i,o);GY[gi(x,z)]=HJ.fy(i)+.1}const[x,z]=q[i];later(x,z,fl(i),HJ.fy(i),()=>{for(let k=-4;k<=4;k++)B.gr.box((hs2(k,i)-.5)*.3,-.7,k*.98*K[i],1.25,.84,.74,0xdad5c9,hs2(i,k)*.3,3.2)})}
 // 벚나무와 버드나무
 for(let i=5;i<N-12;i+=touch?8:4)for(const s of[-1,1]){if(cliff(i,s)||HS.some(h=>h[1]==s&&abs(h[0]-i)<3)||top(i,s*16)||nearX(i,20)||s>0&&abs(i-IW)<13)continue;const[x,z]=V(i,s*15.5);if((i/4|0)%6==3){const[a,b]=V(i,s*9.9);tree(a,b,.7,3,1)}else tree(x,z,.92,i%3==0?2:1,1)}
 // 길이 건너는 다리 밑: 등과 벽화, 난간의 다리 이름
 const NM=['백련교','홍연교','홍남교','연가교','중동교','홍제천교'];X.forEach((c,n)=>{const e=c.e,p=at(e,c.s),y=roadY(e,c.s),i=c.i,t=TT[i],cr=max(.5,abs(t[0]*p.tz-t[1]*p.tx)),d=(e.hw+4.62)/cr;later(p.x,p.z,fl(i),0,()=>{for(const v of[-6.7,6.7])for(let u=-d+1.5;u<d-1;u+=3.4)B.neon.box(u,y-1.24,v*K[i],1.6,.07,.2,0xfff0d0);for(const v of[-8.9,8.9])for(let u=-d+2;u<d-1;u+=5)B.flat.box(u,hy(i,v)-1,v*K[i],.9,y-hy(i,v),.9,0xb9b4a8)});
   for(const s of[-1,1]){const u=p.x+t[0]*d*s,w=p.z+t[1]*d*s,ry=atan2(p.tz,-p.tx)+(((p.tz)*t[0]*s+(-p.tx)*t[1]*s)>0?0:PI),ox=sin(ry),oz=cos(ry);plates.push([u+ox*.35,y+.35,w+oz*.35,ry,NM[n]||'홍제천교','#35684f'])}});
 // 걷는 다리: 붉은 쇠 무지개다리
 {const i=FB,o=14.6,y0=hy(i,-14.5),y1=hy(i,14.5),Yd=v=>lerp(y0,y1,(v+o)/2/o)+.15+.9*cos(clamp(v/o,-1,1)*PI/2);for(let v=-o;v<=o;v+=.7)for(let u=-1.9;u<=1.9;u+=.6){const[x,z]=V(i,v),k=gi(x+TT[i][0]*u,z+TT[i][1]*u);if(!GK[k])deck.set(k,Yd(v)+.05)}
  const[x,z]=q[i];later(x,z,fl(i),0,()=>{const k=K[i],n=14;for(let j=0;j<n;j++){const a=-o+j*2*o/n,b=a+2*o/n;sub(0,0,-PI/2,()=>{beam(a*k,Yd(a),b*k,Yd(b),.3,3.5,0xa8774c);for(const s of[-1,1]){const r=v=>Yd(v)+.25+2.9*cos(v/o*PI/2);beam(a*k,r(a),b*k,r(b),.28,.28,0xb8402f,s*1.85);beam(a*k,Yd(a)+1.05,b*k,Yd(b)+1.05,.08,.08,0xb8402f,s*1.8);beam(a*k,Yd(a)-.35,b*k,Yd(b)-.35,.4,.22,0x8f3226,s*1.7);if(j)box(a*k,Yd(a),s*1.82,.08,2.9*cos(a/o*PI/2)+.3,.08,0xb8402f)}})}for(const v of[-o,o])box(0,hy(i,v)-5,v*k,4.4,5.3,1.6,0x9d988d)});
  setP(x,0,z,fl(i));for(const s of[-1,1]){XF.y=min(y0,y1);colUp=1;addCol(s*1.95,0,.25,2*o*K[i],2.6);colUp=0}XF=null}
 /* 홍제천 인공폭포: 안산 자락 바위벽에서 세 줄기가 떨어진다 */
 {const R=[],nu=touch?15:25,nv=touch?7:11,H0=21,cl=(a,b)=>{const u=lerp(-29,29,a/nu),i=clamp(IW+u/2,0,N-1.001),h=(H0-abs(u/29)**3*12)*(.86+.2*vn(u*.13,3)),y=b/nv*h,bulge=(vn(u*.34+9,y*.38)-.5)*2.6+(vn(u*.9,y*.9+40)-.5)*.9,o=-(4.6*K[IW]+y*.34+(b==0?0:bulge*.8));const k=floor(i),p=q[k],t=TT[k],s=(i-k)*2;return[p[0]+t[0]*s-t[1]*o,F[IW]-.7+y,p[1]+t[1]*s+t[0]*o]};
  for(let a=0;a<=nu;a++){R.push([]);for(let b=0;b<=nv;b++)R[a].push(cl(a,b))}
  later(...V(IW,-6),0,0,()=>{XF=null;chunk(...V(IW,-6));const tri=(A,Q,C,c)=>{const u=[Q[0]-A[0],Q[1]-A[1],Q[2]-A[2]],v=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=hypot(...n)||1,s=n[0]*TT[IW][1]*-1+n[2]*TT[IW][0]<0?-1:1;B.flat.poly([A,Q,C],n.map(x=>x/l*s),col(c))};
   const cs=[0x6a665e,0x7a756b,0x59564f,0x827d73,0x625f57];for(let a=0;a<nu;a++)for(let b=0;b<nv;b++){const p=R[a][b],r=R[a+1][b],s=R[a+1][b+1],t=R[a][b+1],c=cs[floor(hs2(a,b)*5)];if(hs2(a,b+4)>.5){tri(p,r,s,c);tri(p,s,t,cs[(b+a)%5])}else{tri(p,r,t,c);tri(r,s,t,cs[(a*2+b)%5])}}
   // 바위 위 땅을 잇는 지붕
   for(let a=0;a<nu;a++){const p=R[a][nv],r=R[a+1][nv],bk=w=>{const u=lerp(-29,29,w/nu),[x,z]=V(clamp(Math.round(IW+u/2),0,N-1),-27);return[x,max(terr(x,z)+.1,R[w][nv][1]-5),z]};const A=bk(a),C=bk(a+1);B.flat.poly([p,r,C,A],[0,1,0],col(0x5f7f3c))}
   for(let a=0;a<=nu;a++){const p=R[a][nv];B.flat.geo(SPH,p[0]+1.2,p[1]+.2,p[2],[0x4d7434,0x628a42,0x7a8f46][a%3],1.5,1,1.5);if(hs2(a,2)>.45){const t=R[a][floor(hs2(a,7)*nv)];B.flat.geo(SPH,t[0],t[1],t[2],0x557a38,.8,.55,.8)}}
   for(let n=0;n<(touch?8:22);n++){const u=hs2(n,1)*2-1,i=clamp(Math.round(IW+u*13),0,N-1),[x,z]=V(i,-3.4-hs2(n,4)*1.6);B.flat.geo(SPH,x,F[i]-.1,z,cs[n%5],.5+hs2(n,2)*.8,.4+hs2(n,3)*.5,.6+hs2(n,5)*.6)}});
  for(let i=IW-14;i<IW+14;i+=3){const[x,z]=V(clamp(i,0,N-1),-8);setP(x,F[clamp(i,0,N-1)],z,fl(clamp(i,0,N-1)));addCol(0,0,7,4.6,12);XF=null}
  for(let n=0;n<(touch?5:11);n++){const[x,z]=V(clamp(IW-13+n*2.6|0,0,N-1),-22-hs2(n,9)*4);tree(x,z,1.05,n%3?0:1,1)}
  // 물줄기
  const t=tex(cv(128,256,g=>{for(let i=0;i<150;i++){const x=Math.random()*128,w=1+Math.random()*5,a=.15+Math.random()*.5,y=Math.random()*256,h=50+Math.random()*190;for(const d of[0,-256]){const r=g.createLinearGradient(0,y+d,0,y+d+h);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(.5,`rgba(240,250,255,${a})`);r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(x,y+d,w,h)}}}),1),p=[],uv=[],id=[],f=[];
  for(const[a0,a1]of[[.26,.33],[.44,.6],[.7,.76]]){const A=a0*nu,Z=a1*nu,n=6,o=p.length/3;for(let b=0;b<=nv;b++)for(let k=0;k<=n;k++){const a=lerp(A,Z,k/n),i=min(nu-1,floor(a)),s=R[i][b],e=R[i+1][b],w=a-i,ou=.42+.25*(1-b/nv);p.push(lerp(s[0],e[0],w)+TT[IW][1]*-ou,lerp(s[1],e[1],w)+(b==nv?.15:0),lerp(s[2],e[2],w)+TT[IW][0]*ou);uv.push(k/n*(a1-a0)*7,b/nv*1.5)}for(let b=0;b<nv;b++)for(let k=0;k<n;k++){const v=o+k+b*(n+1);id.push(v,v+1,v+n+1,v+1,v+n+2,v+n+1)}const m=R[Math.round((A+Z)/2)][0];f.push([m[0]-1.5,0,m[2]])}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();const fm=M({map:t,transparent:true,roughness:.35,depthWrite:false,side:T.DoubleSide,emissive:0x6f8a94,emissiveIntensity:.35}),G=new T.Group();G.add(new T.Mesh(g,fm));
  // 물레방아
  const b=new Batch(),wc=col(0x6a4a30),wd=col(0x8a6440);for(const s of[-.55,.55]){const r=new T.TorusGeometry(2.25,.11,5,26);b.geo(r,0,0,s,0x6a4a30);b.geo(new T.TorusGeometry(1.5,.07,5,20),0,0,s,0x6a4a30)}b.geo(new T.CylinderGeometry(.2,.2,2.6,8).rotateX(PI/2),0,0,0,0x4a3322);for(let i=0;i<14;i++){const a=i/14*6.2832;for(const s of[-.55,.55]){if(i%2==0){const h=new T.BoxGeometry(.12,2.2,.1);h.translate(0,1.1,0);h.rotateZ(a);b.geo(h,0,0,s,0x7a5638)}}const h=new T.BoxGeometry(.07,.75,1.15);h.translate(0,2.05,0);h.rotateZ(a);b.geo(h,0,0,0,0x8a6440)}
  const wh=new T.Mesh(b.build(),M({vertexColors:true,roughness:.9}));{const[x,z]=V(WM,-4.1);const h=new T.Group();h.position.set(x,F[WM]+1.85,z);h.rotation.y=fl(WM);h.add(wh);wh.castShadow=HQ;G.add(h)}scene.add(G);
  HJ.fx={g:G,t,wh,x:q[IW][0],z:q[IW][1],f};
  {const[x,z]=V(WM,-7);later(x,z,fl(WM),F[WM]+.25,()=>{box(0,-.6,0,5.6,.9,3.9,0x9c9484);B.flat.box(0,.3,0,4.6,2.5,3.1,0xd9c8a2);for(const a of[-2.3,0,2.3])for(const s of[-1.55,1.55])box(a,.3,s,.2,2.5,.2,0x5f432c);for(let i=0;i<4;i++)side([[-2.7+i*.35,2.7+i*.5],[2.7-i*.35,2.7+i*.5],[2.3-i*.45,3.3+i*.5],[-2.3+i*.45,3.3+i*.5]],6.2-i*.3,[0xb08a4c,0xa37e43,0xb8935a,0x8f6e3a][i]);box(0,.3,1.56,1.1,1.9,.06,0x5f432c);for(const s of[-1,1])box(s*1.5,1.2,1.57,.9,.8,.06,0x3a2a1c);box(0,1.5,2.3,.3,.3,1.6,0x4a3322);addCol(0,0,4.8,3.3,4);nameP('물레방아',3.2,1.75,'#5a3a22')});}
  {const[x,z]=V(IW,-5);LMK.push(['홍제천 인공폭포',...V(IW,10)])}
  // 폭포마당: 건너편 전망 데크와 카페
  const[cx,cz]=V(IW,26.5),ry=atan2(q[IW][0]-cx,q[IW][1]-cz),Y=hy(IW,16);level(cx,cz,42,17,ry,Y);claim(cx,cz,42,17.5,ry);
  later(cx,cz,ry,Y,()=>{box(0,-7,-.2,42,7.08,17.1,0x8a857b);B.walk.flat(0,.14,0,42,17.5,0xc9b79c,[[0,0],[12,0],[12,5],[0,5]]);for(let i=0;i<14;i++)box(0,.15,3.4+i*.38,40,.06,.34,i%2?0xa87c52:0xb58a5e);
   for(const s of[-1,1]){box(s*12,.2,8.4,15,.06,.08,0x3a4246);for(let i=0;i<=6;i++)box(s*12-7.5+i*2.5,.2,8.4,.08,1.1,.08,0x3a4246);box(s*12,1.22,8.4,15.1,.1,.12,0x7a5636);B.glassB.box(s*12,.3,8.4,15,.85,.03,0xa8c8d2,0,12);addCol(s*12,8.4,15,.3,1.3)}
   sub(-9,-4.6,0,()=>{box(0,-3,0,15,3.2,7,0xb5aea1);B.flat.box(0,.2,-.4,14.4,3.5,6,0xefeae0);B.glassB.box(0,.5,2.7,13.6,2.8,.15,0x9fc0cc,0,12);for(let i=0;i<=6;i++)box(-6.9+i*2.3,.2,2.8,.14,3.4,.2,0x6a4a32);box(0,3.7,.6,15.8,.35,8.6,0x6a4a32);box(0,4.05,.6,15.2,.12,8,0x7f8f6a);for(let i=-3;i<4;i++)B.neon.geo(SPH,i*2,3.2,3.4,0xffdf9a,.16,.2,.16);B.neon.wall(0,.6,2.6,13,2.5,0,0xffe2b0);addCol(0,-.4,14.6,6.2,4.4);nameP('카페 폭포',4.7,3.1,'#3c5a3c')});
   {const[a,b]=xw(-9,-.4);STAL.push([a,b,'폭포 보며 아메리카노 (₩4,000, 체력 35)',4000,35],)}
   for(let i=0;i<5;i++){const x=-13+i*6.2+(i>2?3:0);cyl(.6,.6,.06,x,.78,1.6,0xe9e4da);box(x,.15,1.6,.09,2.5,.09,0x8f9498);B.flat.geo(new T.ConeGeometry(1.7,.6,8),x,2.9,1.6,[0xe9e2d0,0x3f7f6a,0xc8553a][i%3]);for(const s of[-1,1])box(x+s*1.05,.15,1.6,.45,.5,.45,0x9a6a40)}
   box(14,-.3,-3,6.4,.9,1.3,0x8f887b);B.gr.box(14,.5,-3,5.6,2,.8,0xbfb8aa,0,3.2);});
  {setP(cx,Y,cz,ry);const[a,b]=xw(14,-2.55);plates.push([a,Y+1.55,b,ry,'홍제천 인공폭포','#2f5f73']);CROWD.push({x:xw(3,5.6)[0],z:xw(3,5.6)[1],s:cos(ry),c:-sin(ry),a:16,b:2,n:touch?6:12});XF=null}
  for(const u of[-19,-5.5,6,19]){setP(cx,Y,cz,ry);const[a,b]=xw(u,-7.6);XF=null;tree(a,b,.95,1,1)}}
 /* 홍제천 명지공원: 명지대 쪽 둔치 위 잔디, 놀이터, 운동 기구 */
 {const i=PK,[x,z]=V(i,31.5),ry=fl(i)+PI,Y=3.9,w=72,d=27;level(x,z,w,d,ry,Y);claim(x,z,w,d,ry);setP(x,Y,z,ry);const X0=XF;for(let a=-w/2;a<=w/2;a+=1)for(let b=-d/2;b<=d/2;b+=1){XF=X0;const k=gi(...xw(a,b));if(!GK[k]&&occ[k]<4)occ[k]=abs(b-3)<1.9||abs(a+12)<6.4&&b<1||abs(a-22)<9&&b<1||abs(a)<1.8?3:4;if(!GK[k])GY[k]=Y}XF=null;
  later(x,z,ry,Y,()=>{const P=(a,b,c,e,h=.1,k=0xc8b795)=>B.walk.flat(a,h,b,c,e,k,[[0,0],[c/3.2,0],[c/3.2,e/3.2],[0,e/3.2]]);B.flat.flat(0,.05,0,w,d,0x6c9648);P(0,3,w,3.4);P(0,0,3.2,d,.11);
   // 놀이터
   B.flat.flat(-12,.12,-6.4,12.4,12.6,0xc77a4e);B.flat.flat(-12,.13,-6.4,8,8,0x3f9a8a);sub(-13.5,-7,0,()=>{for(const a of[-1.2,1.2])for(const b of[-1.2,1.2])box(a,.1,b,.16,3.9,.16,0x2f6fb8);box(0,1.5,0,2.6,.14,2.6,0xf2c23a);spire(0,4,0,2.1,1.5,0xe2503a);for(const s of[-1,1])box(0,2.3,s*1.25,2.4,.1,.08,0xe2503a);sub(0,0,0,()=>{beam(1.3,1.55,4.6,.35,.1,1.1,0xf2c23a);for(const s of[-1,1])beam(1.3,1.8,4.6,.6,.4,.07,0xe2503a,s*.55)});for(let k=0;k<5;k++)box(-1.5-k*.32,.1,0,.34,1.35-k*.28,1.4,0x58b0a0);addCol(0,0,3,3,3)});
   sub(-8,-10.8,0,()=>{for(const a of[-2.3,2.3])for(const s of[-1,1])sub(a,0,PI/2,()=>beam(s*.95,0,0,2.7,.11,.11,0xe2503a));box(0,2.65,0,4.8,.12,.12,0x2f6fb8);for(const a of[-1.1,1.1]){for(const s of[-.24,.24])box(a+s,.55,0,.03,2.1,.03,0x8a9094);box(a,.5,0,.62,.07,.3,0x2a2e32)}addCol(0,0,5,.6,2.6)});
   // 운동 기구 마당
   B.flat.flat(22,.12,-6.4,17,12.6,0x7f9a8c);[[0,0x3a7fc0],[4,0xe08a2f],[8,0x3a9a6a],[12,0xc8453a]].forEach(([a,c],n)=>sub(16+a,-6+n%2*-3,0,()=>{box(0,.1,0,1.2,.12,1.2,0x4a5054);box(0,.1,0,.16,2.1,.16,c);if(n%2){for(const s of[-1,1]){B.flat.geo(new T.TorusGeometry(.42,.05,5,18),s*.5,1.65,.1,c);}}else{box(0,1.5,0,1.3,.1,.1,c);for(const s of[-.45,.45]){box(s,.35,0,.1,1.2,.1,0xb9bec2);box(s,.3,0,.28,.06,.6,0x2a2e32)}}addCol(0,0,1,1,2)}));
   // 정자
   sub(-28,-6,0,()=>{box(0,-.3,0,6.2,.75,6.2,0xb9b2a4);for(const a of[-2.5,2.5])for(const b of[-2.5,2.5])box(a,.45,b,.28,3,.28,0x8a4a32);box(0,.45,0,5.4,.12,5.4,0xa9774a);spire(0,3.4,0,5,2.1,0x4a4f52);B.flat.geo(SPH,0,5.6,0,0x6a6f72,.3,.4,.3);for(const s of[-1,1])box(s*2.5,3.1,0,.2,.35,5.2,0x3f7f6a);addCol(-2.5,-2.5,.4,.4);addCol(2.5,-2.5,.4,.4);addCol(-2.5,2.5,.4,.4);addCol(2.5,2.5,.4,.4)});
   for(const a of[-31,-20,-6,8,15,29])sub(a,6,0,bn);for(const[a,b]of[[-34,8],[-14,8.5],[14,8.5],[33,8]]){box(a,0,b,.13,4,.13,0x33403a);B.neon.geo(SPH,a,4.15,b,0xffe6b8,.3,.3,.3);B.glow.flat(a,.2,b,12,12,0xffd79a)}
   // 꽃밭
   for(let n=0;n<(touch?30:90);n++){const a=4+hs2(n,2)*8,b=7+hs2(n,6)*4;B.flat.geo(SPH,a,.25,b,[0xe87aa0,0xf2d04a,0xffffff,0xb48ae0][n%4],.14,.16,.14)}
   sub(33.6,-9,-PI/2,()=>{box(0,-.3,0,6,3.3,3.6,0xcfc6b2);box(0,3,0,6.8,.25,4.4,0x5a4a3c);for(const s of[-1,1])box(s*1.5,0,1.82,1,2.1,.06,s>0?0xc8556a:0x3a6fa8);addCol(0,0,6,3.6,3.3)})});
  setP(x,Y,z,ry);{const[a,b]=xw(3.6,-12.4);later(a,b,ry+PI,Y,()=>{B.gr.box(0,-.4,0,5.4,2,.7,0xbfb8aa,0,3.2);nameP('홍제천 명지공원',.95,.4,'#35684f')})}const tr=[];for(let a=-34;a<=34;a+=touch?11:6.5)tr.push([a,11.6],[a+2,-12.2]);for(const[a,b]of[[6,-4],[9,-8],[-22,-10],[-2.8,-9],[-22,8]])tr.push([a,b]);for(const[a,b]of tr)if(abs(a)>2.6&&abs(a-3.6)>3.5&&!(a>29&&b<0)){XF=X0;const[m,n]=xw(a,b);XF=null;tree(m,n,.95,(a*3|0)%4==0?0:1,1)}XF=X0;const c=(a,b,l,w,n)=>{const[m,k]=xw(a,b);CROWD.push({x:m,z:k,s:cos(ry),c:-sin(ry),a:l,b:w,n})};c(0,3,32,1.2,touch?5:10);c(-12,-2.4,5,1.4,4);XF=null;LMK.push(['홍제천 명지공원',x,z])}
 for(const[i,v,n]of[[PK-8,6.7,6],[PK+4,-6.7,6],[FB+14,6.7,5],[FB+40,-6.7,5],[WM+14,6.7,5]]){if(nearX(i,44))continue;const[x,z]=V(i,v);CROWD.push({x,z,s:TT[i][0],c:TT[i][1],a:15,b:.8,n:touch?3:n})}
 LMK.push(['홍제천',...V(FB-8,15.4)]);}
