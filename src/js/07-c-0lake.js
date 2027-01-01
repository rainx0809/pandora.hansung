/* ───────── 일감호 ─────────  (07-buildings.js의 블록이 이어진다)
   건국대학교 한가운데의 인공 호수. 물가와 가운데 섬 와우도는 실제 윤곽(03e-uni-map.js, OpenStreetMap)이고 깊이와 물 높이는 어림이다.
   땅을 실제로 파고 한강과 같은 물을 깐다. 빠지면 한강처럼 밖으로 나온다 */
{const D=UNID.ku,S=D.s,w=P=>P.map(p=>[D.X+p[0]*S,D.Z+p[1]*S]),A=w(D.a.find(a=>a[0]=='water')[1]),I=w(D.a.find(a=>a[0]=='island')[1]),inP=HU.inP,
 seg=(P,x,z)=>{let m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[j],u=P[i][0]-a,v=P[i][1]-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1);m=min(m,hypot(x-a-u*t,z-b-v*t))}return m},
 // 물가까지의 거리. 물 안이 +
 dO=(x,z)=>seg(A,x,z)*(inP(A,x,z)?1:-1),dI=(x,z)=>seg(I,x,z)*(inP(I,x,z)?-1:1),d=(x,z)=>min(dO(x,z),dI(x,z));
 const X0=min(...A.map(p=>p[0])),X1=max(...A.map(p=>p[0])),Z0=min(...A.map(p=>p[1])),Z1=max(...A.map(p=>p[1]));
 const hs=A.map(p=>terr(...p)).sort((a,b)=>a-b),Y0=hs[hs.length>>1]+.1,y=Y0-.7;
 const near=(x,z)=>x>X0-9&&x<X1+9&&z>Z0-9&&z<Z1+9;
 // 둘레 땅을 고르게: 길에서 가까운 곳은 그대로 둔다
 const nr=(x,z)=>{for(let a=-8;a<=8;a+=4)for(let b=-8;b<=8;b+=4)if(GK[gi(x+a,z+b)])return 1;return 0},fl=(x,z,h)=>lerp(Y0,h,ss(7,24,-dO(x,z)));
 for(let j=floor((Z0-26+MZ)/TC);j<=(Z1+26+MZ)/TC;j++)for(let i=floor((X0-26+MX)/TC);i<=(X1+26+MX)/TC;i++){const x=i*TC-MX,z=j*TC-MZ,q=i+j*TW;if(!nr(x,z))TY[q]=fl(x,z,TY[q]);if(near(x+TC/2,z+TC/2)){let n=0;for(const e of[0,.25,.5,.75,1])for(const f of[0,.25,.5,.75,1])if(inP(A,x+e*TC,z+f*TC))n=1;if(n)CGH[q]=3}}
 const J=(x,z)=>{const o=dO(x,z);if(o<=0)return terr(x,z);const i=dI(x,z);return i<=0?Y0-.35+ss(0,4,-i)*1.1:max(lerp(Y0,Y0-2.9,ss(0,1.6,o)),lerp(Y0-.35,Y0-2.9,ss(0,2.6,i)))};
 // 홍예교: 학생회관 앞 물목을 건너는 돌다리. 2m 칸의 높이를 올려 걸어서 건넌다
 const[a,b]=w([[0.5,3.5],[-6.5,37.5]]),BL=hypot(b[0]-a[0],b[1]-a[1]),bx=(b[0]-a[0])/BL,bz=(b[1]-a[1])/BL,BW=1.7,up=s=>Y0+.12+1.5*sin(clamp(s/BL,0,1)*PI),on=(x,z)=>{const s=(x-a[0])*bx+(z-a[1])*bz,o=-(x-a[0])*bz+(z-a[1])*bx;return[s,o]};
 for(let x=X0-26;x<X1+26;x+=GC)for(let z=Z0-26;z<Z1+26;z+=GC){const k=gi(x,z),X=k%GW*GC-MX,Z=floor(k/GW)*GC-MZ;if(GK[k])continue;const[s,o]=on(X,Z);if(s>-1.5&&s<BL+1.5&&abs(o)<BW+1.3){GY[k]=up(s);occ[k]=3;continue}const t=dO(X,Z);if(t<=0){if(t>-24)GY[k]=terr(X,Z);if(t>-3&&occ[k]!=1)occ[k]=3}else{GY[k]=J(X,Z);occ[k]=dI(X,Z)<-1?4:3}}
 // 물가: 돌 축대와 낮은 나무 말뚝 울타리. 다리 어귀는 비운다
 A.forEach((p,i)=>{const q=A[(i+1)%A.length],l=hypot(q[0]-p[0],q[1]-p[1]),n=max(1,Math.round(l/5)),r=-atan2(q[1]-p[1],q[0]-p[0]);for(let k=0;k<n;k++){const x=lerp(p[0],q[0],(k+.5)/n),z=lerp(p[1],q[1],(k+.5)/n),[s,o]=on(x,z),br=s>-3&&s<BL+3&&abs(o)<BW+.6;
  later(x,z,r,Y0,()=>{const L=l/n;B.gr.box(0,-2.4,0,L+.25,2.55,.5,0x7f7b70,0,3.2);if(br)return;const m=touch?2:4;for(let j=0;j<m;j++)box((j+.5)*L/m-L/2,.1,0,.13,.75,.13,0x5b4632);for(const h of[.42,.72])box(0,h,0,L+.05,.05,.05,0x8a7454)});
  if(!br){setP(x,Y0,z,r);addCol(0,0,l/n,.3,.85);XF=null}}});
 // 와우도: 나무가 우거진 섬. 왜가리가 앉는다
 {const c=[I.reduce((s,p)=>s+p[0],0)/I.length,I.reduce((s,p)=>s+p[1],0)/I.length];for(let i=0;i<(touch?7:13);i++){const t=i*2.4,r=sqrt((i+.4)/13)*4.1,x=c[0]+cos(t)*r*1.15,z=c[1]+sin(t)*r*.9;if(dI(x,z)<-.5)tree(x,z,.75+hs2(i,3)*.35,[1,2,0,1,3][i%5],0)}
  for(let i=0;i<I.length*2;i++){const p=I[i>>1],q=I[((i>>1)+1)%I.length],x=lerp(p[0],q[0],i%2/2),z=lerp(p[1],q[1],i%2/2);later(x,z,0,y,()=>{for(let k=0;k<2;k++)B.flat.geo(SPH,hs2(i,k)-.5,-.1,hs2(k,i)-.5,[0x7d776b,0x8b857a,0x6e695f][(i+k)%3],.5+hs2(i,k+4)*.4,.4,.5)})}}
 const bird=(x,z,r,c,s=1)=>later(x,z,r,y,()=>{B.flat.geo(SPH,0,.12*s,0,c,.19*s,.15*s,.34*s);B.flat.geo(CYL,0,.38*s,.28*s,c,.05*s,.4*s,.05*s);B.flat.geo(SPH,0,.6*s,.33*s,c==0xd9dad6?c:0x2c3a30,.08*s,.09*s,.12*s);box(0,.55*s,.46*s,.05*s,.04*s,.14*s,0xd98a35)});
 for(let i=0,n=0;i<90&&n<(touch?7:16);i++){const x=lerp(X0,X1,hs2(i,31)),z=lerp(Z0,Z1,hs2(i,47));if(d(x,z)>2.2){bird(x,z,hs2(i,5)*6.3,n%4==0?0xd9dad6:n%2?0x7c6a50:0x8b8c86,n%4==0?1.4:1);n++}}
 // 연잎
 for(let i=0,n=0;i<300&&n<(touch?26:80);i++){const x=lerp(X0,X1,hs2(i,71)),z=lerp(Z0,Z1,hs2(i,93)),t=dO(x,z);if(t>.9&&t<4.5&&vn(x*.09,z*.09)>.5){n++;later(x,z,hs2(i,2)*6,y+.02,()=>B.flat.geo(new T.CylinderGeometry(.55,.55,.03,9),0,0,0,[0x4f7a3a,0x5d8742,0x466e36][i%3],.7+hs2(i,8)*.5,1,.7+hs2(i,8)*.5))}}
 // 다리
 later((a[0]+b[0])/2,(a[1]+b[1])/2,atan2(bx,bz),0,()=>{const n=12,c=0xa39b89,h=BL/2;
  for(let i=0;i<n;i++){const s0=i/n*BL,s1=(i+1)/n*BL,y0=up(s0),y1=up(s1),z0=s0-h,z1=s1-h;
   B.walk.poly([[-BW,y0,z0],[-BW,y1,z1],[BW,y1,z1],[BW,y0,z0]],[0,1,0],col(0x9c9484),[[0,s0/3],[0,s1/3],[1,s1/3],[1,s0/3]]);
   // 옆면: 홍예 구멍 위만 막는다
   const ar=s=>{const u=(s-BL/2)/(BL*.34);return abs(u)<1?y-.3+sqrt(1-u*u)*1.75:y-1.6};for(const e of[-1,1]){const x=e*(BW+.12),q=[[x,ar(s0),z0],[x,ar(s1),z1],[x,y1+.1,z1],[x,y0+.1,z0]];B.gr.poly(e>0?q.reverse():q,[e,0,0],col(c),[[0,0],[.3,0],[.3,.5],[0,.5]]);B.gr.poly([[x-e*.05,ar(s0),z0],[x-e*.05,ar(s1),z1],[x-e*.05,y1,z1],[x-e*.05,y0,z0]],[-e,0,0],col(0x7d766a),[[0,0],[.3,0],[.3,.5],[0,.5]]);beam2L(e*BW,y0+.95,z0,y1+.95,z1);if(i%2==0){box(e*BW,y0,z0,.24,1.1,.24,0xb0a895);box(e*BW,y0+1.1,z0,.32,.14,.32,0x9a927f)}box(e*BW,min(y0,y1)+.1,(z0+z1)/2,.1,.5,BL/n,0xa8a08d)}
   B.gr.poly([[BW,ar(s0),z0],[BW,ar(s1),z1],[-BW,ar(s1),z1],[-BW,ar(s0),z0]],[0,-1,0],col(0x6f695e),[[0,0],[0,.3],[1,.3],[1,0]])}});
 function beam2L(x,y0,z0,y1,z1){B.gr.poly([[x-.12,y0,z0],[x-.12,y1,z1],[x+.12,y1,z1],[x+.12,y0,z0]],[0,1,0],col(0xb3ab98),[[0,0],[0,.3],[.1,.3],[.1,0]]);for(const e of[-1,1]){const q=[[x+e*.12,y0-.14,z0],[x+e*.12,y1-.14,z1],[x+e*.12,y1,z1],[x+e*.12,y0,z0]];B.gr.poly(e>0?q.reverse():q,[e,0,0],col(0xa39b88),[[0,0],[.3,0],[.3,.1],[0,.1]])}}
 for(const e of[-1,1])for(let i=0;i<3;i++){const s=(i+.5)*BL/3;setP(a[0]+bx*s-bz*e*(BW+.1),up(s),a[1]+bz*s+bx*e*(BW+.1),atan2(bx,bz));addCol(0,0,.3,BL/3,1);XF=null}
 LAKE={near:(x,z)=>x>X0-9&&x<X1+9&&z>Z0-9&&z<Z1+9,d,J,y,Y0,W:(u,v)=>w([[u,v]])[0],
  mesh(m0){const s=new T.Shape(A.map(p=>new T.Vector2(p[0],-p[1]))),t=new T.DataTexture(new Uint8Array([118,0,0,255]),1,1,T.RGBAFormat);t.needsUpdate=true;const m=m0.clone();m.uniforms={...m0.uniforms,dt:{value:t}};m.fragmentShader=m0.fragmentShader.replace('mix(1.,.38,','mix(.34,.16,')/* 바람이 적은 호수라 물결이 잔잔하다 */;const g=new T.Mesh(new T.ShapeGeometry(s),m);g.rotation.x=-PI/2;g.position.y=y;g.updateMatrix();g.matrixAutoUpdate=false;scene.add(g);chunks.push({g,x:(X0+X1)/2,z:(Z0+Z1)/2,r:FAR+110})},
  map(g){const f=(P,c)=>{g.fillStyle=c;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()};f(A,'#68b2d6');f(I,'#a5cc86')}}}
