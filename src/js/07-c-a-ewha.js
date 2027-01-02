/* ───────── 이화여대 ─────────  (07-buildings.js의 블록이 이어진다)
   건물 윤곽과 길은 다른 대학교와 같이 07-c-unis.js가 놓는다. 여기서는 땅을 가른 ECC 골짜기를 실제로 파고
   유리 벽과 큰 계단을 세운다. 본관과 대강당의 돌 지붕, 정문의 배꽃 담도 여기서 만든다 */
const EWX=(()=>{const{L,HW,ST,tx,tz,YT,fl,at,pt}=EWV,ry=atan2(tx,tz),WT=3.6,tp=(t,v)=>terr(...pt(t,v));
 // ── 골짜기 땅 ──
 {const q=EWV.bx;for(let x=q[0];x<q[1];x+=GC)for(let z=q[2];z<q[3];z+=GC){const k=gi(x,z),X=k%GW*GC-MX,Z=floor(k/GW)*GC-MZ,[t,v]=at(X,Z);if(!GK[k]&&t>-1&&t<L&&abs(v)<HW+.9)GY[k]=fl(max(0,t))}
  for(let j=0;j<TH-1;j++)for(let i=0;i<TW-1;i++){const x=i*TC-MX,z=j*TC-MZ;if(x<q[0]||x>q[1]||z<q[2]||z>q[3])continue;let n=0;for(let a=0;a<5;a++)for(let b=0;b<5;b++)if(EWV.in(x+a*TC/4,z+b*TC/4,1.8))n=1;if(n)CGH[i+j*TW]=3}
  LKS.push({near:(x,z)=>EWV.in(x,z,14),d:()=>-99,y:-99,Y0:0,J:(x,z)=>{const[t,v]=at(x,z);return t>=-.6&&t<L&&abs(v)<HW+1.6?fl(max(0,t))-(t>L-ST?.35:0):terr(x,z)},map(g){g.fillStyle='#dcd6c8';g.beginPath();[[0,-HW],[L,-HW],[L,HW],[0,HW]].forEach((p,i)=>{const q=pt(...p);i?g.lineTo(...q):g.moveTo(...q)});g.fill()}})}
 const V=(t,v,y)=>{const p=pt(t,v);return[p[0],y,p[1]]},
 // 법선 쪽에서 보이게 점 차례를 맞춰 그린다
 PG=(m,p,N,c,uv)=>{const[a,b,d]=p,u=[0,1,2].map(i=>b[i]-a[i]),w=[0,1,2].map(i=>d[i]-a[i]);if((u[1]*w[2]-u[2]*w[1])*N[0]+(u[2]*w[0]-u[0]*w[2])*N[1]+(u[0]*w[1]-u[1]*w[0])*N[2]<0){p=[...p].reverse();uv=uv&&[...uv].reverse()}B[m].poly(p,N,c,uv)},
 // 바닥과 벽
 valley=()=>{const SG=3,n=Math.ceil((L-1)/SG);
  for(let i=0;i<n;i++){const t0=1+i*(L-1)/n,t1=1+(i+1)*(L-1)/n,m=(t0+t1)/2,c=pt(m,0);chunk(...c);XF=null;
   // 돌바닥
   if(t0<L-ST+.1){const e=min(t1,L-ST+.1);for(let k=0;k<4;k++){const a=-HW+k*HW/2,b=a+HW/2;PG('walk',[V(t0,a,fl(t0)+.05),V(t0,b,fl(t0)+.05),V(e,b,fl(e)+.05),V(e,a,fl(e)+.05)],[0,1,0],col((i+k)%2?0xb9b4a8:0xaca79b),[[a/3,t0/3],[b/3,t0/3],[b/3,e/3],[a/3,e/3]])}}
   for(const q of[-1,1]){const a=q*HW,b=q*(HW+WT),N=[tz*q,0,-tx*q],f0=fl(t0)-.5,f1=fl(t1)-.5,y0=tp(t0,b)+.16,y1=tp(t1,b)+.16;
    if(max(y0-f0,y1-f1)>.7){PG('glassB',[V(t0,a,f0),V(t1,a,f1),V(t1,a,y1),V(t0,a,y0)],N,col(0x7f9ba6),[[t0/6,0],[t1/6,0],[t1/6,(y1-f1)/5.2],[t0/6,(y0-f0)/5.2]]);
     // 층 바닥선과 안쪽 불빛
     for(let h=2.5;h<y1-f1-.9;h+=2.5){const o=q*(HW-.05);PG('flat',[V(t0,o,f0+h),V(t1,o,f1+h),V(t1,o,f1+h+.24),V(t0,o,f0+h+.24)],N,col(0xc4c9ca));PG('neon',[V(t0,o,f0+h-.14),V(t1,o,f1+h-.14),V(t1,o,f1+h-.06),V(t0,o,f0+h-.06)],N,col(0xffe6b6))}
     // 세로 쇠날개
     const fn=touch?1:2;for(let k=0;k<fn;k++){const t=lerp(t0,t1,(k+.5)/fn),f=fl(t)-.4,p=pt(t,q*(HW-.16)),h=tp(t,b)+.16-f;if(h<1)continue;setP(p[0],f,p[1],ry);B.flat.box(0,0,0,.26,h+.2,.045,0xaeb7bb);XF=null}}
    // 벽 위 난간길
    PG('flat',[V(t0,a,y0),V(t1,a,y1),V(t1,b,y1),V(t0,b,y0)],[0,1,0],col(0xb7b3a8),[[0,t0/4],[0,t1/4],[1,t1/4],[1,t0/4]]);PG('flat',[V(t0,a,y0-.34),V(t1,a,y1-.34),V(t1,a,y1+.12),V(t0,a,y0+.12)],N,col(0xdfe2e0));
    {const o=q*(HW+.25);for(const h of[.5,1])PG('flat',[V(t0,o,y0+h),V(t1,o,y1+h),V(t1,o,y1+h+.07),V(t0,o,y0+h+.07)],N,col(0xaeb6b9));const p=pt(t0,o);setP(p[0],y0,p[1],ry);B.flat.box(0,0,0,.06,1.06,.06,0xaeb6b9);XF=null}
    const w=pt(m,q*(HW+WT/2)),gy=fl(m)-.5;setP(w[0],gy,w[1],ry);addCol(0,0,WT,t1-t0+.3,(y0+y1)/2-gy+1.1);XF=null;
    for(let t=t0;t<t1;t+=.9)for(let o=HW+.5;o<HW+WT;o+=.9){const k=gi(...pt(t,q*o));if(!GK[k])occ[k]=1}
    for(let t=t0;t<t1;t+=.9)for(let o=0;o<HW-.2;o+=.9){const k=gi(...pt(t,q*o));if(!GK[k]&&occ[k]!=1)occ[k]=3}
    // 지붕 정원: 걷는 길과 줄지어 심은 풀
    const u0=q*(HW+WT),u1=q*(HW+WT+2.2),yy=(t,v)=>tp(t,v)+.1;if(!GK[gi(...pt(m,u1))]&&occ[gi(...pt(m,u1))]!=1){PG('walk',[V(t0,u0,yy(t0,u0)),V(t1,u0,yy(t1,u0)),V(t1,u1,yy(t1,u1)),V(t0,u1,yy(t0,u1))],[0,1,0],col(0xa59c8b),[[0,t0/3],[0,t1/3],[.7,t1/3],[.7,t0/3]]);for(let o=HW+WT;o<HW+WT+2;o+=1){const k=gi(...pt(m,q*o));if(!GK[k]&&occ[k]!=1)occ[k]=3}
     if(i%3==1){const p=pt(m,q*(HW+WT+4)),k=gi(...p);if(!GK[k]&&occ[k]!=1&&occ[k]!=3){setP(p[0],hgt(...p),p[1],ry);for(let j=0;j<(touch?3:7);j++)B.flat.geo(SPH,(hs2(i,j)-.5)*1.8,.25,(hs2(j,i)-.5)*2.6,[0x36481c,0x4d5f2a,0x6a5a7a][(i+j)%3],.45,.35,.45);XF=null}}}}}
  // 큰 계단
  {const Yb=fl(L-ST),ns=Math.round((YT-Yb)/.3),c=pt(L-ST/2,0);chunk(...c);for(let i=0;i<ns;i++){const t=L-ST+(i+.5)*ST/ns,y=Yb+(i+1)*(YT-Yb)/ns,p=pt(t,0);setP(p[0],y,p[1],ry);B.flat.box(0,-1.1,0,HW*2,1.1,ST/ns+.03,i%2?0xbdb8ac:0xb2ada1);XF=null}
   for(const o of[-HW/3,HW/3])for(let i=0;i<8;i++){const t=L-ST+(i+.5)*ST/8,p=pt(t,o),sl=atan2(YT-Yb,ST);setP(p[0],fl(t)+.1,p[1],ry);B.flat.box(0,0,0,.06,1,.06,0xc9ced0);B.flat.geo(new T.BoxGeometry(.06,.06,ST/8/cos(sl)+.04).rotateX(-sl),0,1,0,0xc9ced0);XF=null}}
  // 정문 쪽 끝의 낮은 담과 이름, 가로등, 긴 의자
  for(const q of[-1,1]){for(let i=0;i<5;i++){const p=pt(8+i*10,q*(HW-1.1));if(8+i*10>L-ST-2)break;setP(p[0],fl(8+i*10),p[1],ry);B.flat.box(0,.35,0,.6,.1,2.2,0x8a6a48);for(const z of[-.8,.8])B.flat.box(0,0,z,.5,.36,.1,0x6d7376);addCol(0,0,.6,2.2,.5);B.neon.box(0,.02,2.2,.16,.06,.16,0xfff0cc);XF=null}}
  // 드나드는 문: 양쪽 두 개씩
  for(const[t,q]of[[L*.34,-1],[L*.34,1],[L*.6,-1],[L*.6,1]]){const p=pt(t,q*(HW-.1)),y=fl(t);setP(p[0],y,p[1],ry+(q>0?-PI/2:PI/2));B.flat.box(0,0,0,4.4,2.7,.16,0x2a3136);B.neon.wall(0,.1,.1,3.9,2.2,0,0xffeccb);for(const x of[-1.3,0,1.3])B.flat.box(x,0,.13,.08,2.4,.06,0x30373b);B.flat.box(0,2.6,.5,5,.14,1.2,0xd3d8da);B.glow.flat(0,.1,1.8,4.5,3,0xfff0cf);door('uni',0,1.3);XF=null;BIG.push([p[0]-tz*-q*.25,y+3.1,p[1]+tx*-q*.25,ry+(q>0?-PI/2:PI/2),'ECC','#f4f6f8',1.5])}
  for(const q of[-1,1])for(let t=10;t<L-4;t+=9){const p=pt(t,q*(HW+WT+3));mapB.push([p[0],p[1],6,9,ry])}
  {const p=pt(L*.3,0);LMK.push(['이화여대 ECC',...p]);CROWD.push({x:p[0],z:p[1],s:tx,c:tz,a:3,b:14,n:touch?4:10});const q=pt(L+4,0);CROWD.push({x:q[0],z:q[1],s:tz,c:-tx,a:8,b:2,n:touch?2:5});const r=pt(L*.5,0);STAL.push([r[0],r[1],'ECC 카페 샌드위치와 커피 (₩6,000, 체력 55)',6000,55])}},
 // 네모난 건물의 긴 쪽 방향과 크기
 obb=P=>{let q=[1,0],l=0;P.forEach((p,i)=>{const k=P[(i+1)%P.length],d=hypot(k[0]-p[0],k[1]-p[1]);if(d>l){l=d;q=[(k[0]-p[0])/d,(k[1]-p[1])/d]}});const sz=(x,y)=>{const t=P.map(p=>p[0]*x+p[1]*y);return[min(...t),max(...t)]},u=sz(...q),v=sz(-q[1],q[0]),a=(u[0]+u[1])/2,b=(v[0]+v[1])/2,S=EWV.D.s;return{x:EWV.D.X+(q[0]*a-q[1]*b)*S,z:EWV.D.Z+(q[1]*a+q[0]*b)*S,w:(u[1]-u[0])*S,d:(v[1]-v[0])*S,r:-atan2(q[1],q[0])}},
 AR=(a,h,y,x=0)=>{const o=[[x-a/2,y],[x+a/2,y]],n=touch?3:5;for(let i=0;i<=n;i++){const t=i/n*PI/3;o.push([x-a/2+a*cos(t),y+h+a*sin(t)])}for(let i=n-1;i>=0;i--){const t=i/n*PI/3;o.push([x+a/2-a*cos(t),y+h+a*sin(t)])}return o},PZ=(v,t,c)=>B.flat.prism(v,t,c,0,0,0,0,PI/2),
 ST1=0xb5ad98,GR=0x8b8576,SL=0x3b4544,
 // 뾰족지붕: 슬레이트, 양 끝 박공, 지붕창, 굴뚝
 hat=(P,r,rh,dm)=>{const o=obb(P),w=o.w+.9,d=o.d+.9,y=r.y+r.h+.55;later(o.x,o.z,o.r,y,()=>{const N=[rh,d/2],l=hypot(...N),n=touch?4:9;for(const q of[-1,1])for(let i=0;i<n;i++){const f=i/n,g=(i+1)/n,c=i%2?SL:0x424d4b,z0=q*d/2*(1-f),z1=q*d/2*(1-g);B.flat.poly([[-w/2,rh*f,z0],[w/2,rh*f,z0],[w/2,rh*g,z1],[-w/2,rh*g,z1]],[0,N[1]/l,q*N[0]/l],col(c))}
   B.flat.prism([[-d/2+.4,0],[d/2-.4,0],[0,rh-.35]],w-.5,GR);B.flat.box(0,rh-.1,0,w+.1,.24,.3,0x59635f);
   for(const q of[-1,1]){const k=max(1,floor(w/dm));for(let i=0;i<k;i++){const x=((i+.5)/k-.5)*w*.86;B.flat.box(x,rh*.18,q*d*.3,1.5,rh*.34,d*.16,GR);B.flat.prism([[-.95,rh*.5],[.95,rh*.5],[0,rh*.5+1]],d*.24,SL,0,x,0,q*d*.28,PI/2);B.glassB.box(x,rh*.24,q*(d*.38+.02),.8,rh*.24,.06,0x50616b)}}
   for(const x of[-w*.3,w*.3]){B.gr.box(x,rh*.5,0,1,rh*.5+1.5,.9,GR,0,2);B.flat.box(x,rh+1.5,0,1.2,.2,1.1,ST1)}});return o},
 // 벽면 돌 장식: 현관 위 박공과 뾰족 아치, 벽 버팀돌
 porch=(r,w,h)=>{const e=r.En[0];if(!e)return;const S=EWV.D.s;later(EWV.D.X+e[0]*S,EWV.D.Z+e[1]*S,e[2],r.y,()=>{B.gr.box(0,-1.5,.55,w,h+1.5,1,GR,0,2);PZ([[-w/2-.3,h],[w/2+.3,h],[0,h+w*.55]],1.5,ST1);for(let i=2;i>=0;i--)PZ(AR(2.5+i*.6,2.2,.2),2.3+(2-i)*.25,i%2?GR:ST1);PZ(AR(2.4,2.2,.2),3.1,0x2a1c14);B.neon.box(0,2.5,1.57,1.9,.06,.05,0xffe2b0);
   for(const q of[-1,1]){if(w>6){const x=q*(w/2-1.1);PZ(AR(1.3,h*.45,h*.28,x),2.2,ST1);PZ(AR(.95,h*.42,h*.3,x),2.3,0x39505c)}B.gr.box(q*(w/2),-1.5,.8,.8,h*.9+1.5,1.5,0x7b7567,0,2);B.flat.geo(new T.ConeGeometry(.55,1.8,4).rotateY(PI/4),q*w/2,h*.9+.9,.8,ST1)}
   PZ(AR(1.6,h*.28,h*.58),2.2,ST1);PZ(AR(1.2,h*.26,h*.6),2.3,0x39505c);B.flat.box(0,h+w*.55-.1,.6,.18,1.5,.18,ST1);B.flat.box(0,h+w*.55+.75,.6,.8,.18,.18,ST1)})};
 // ── 정문 ── 사용자가 준 사진대로: 초록 찻길과 과속방지턱, 양쪽 콘크리트 벽, 현수막, 유리 경비실, 높은 돌문틀
 // 정문 좌표: x + 가 동쪽(들어갈 때 오른쪽), z + 가 바깥(남쪽)
 const gate=()=>{const D=EWV.D,S=D.s,[ga,gb,nx,nz]=D.g,X0=D.X+ga*S,Z0=D.Z+gb*S,gr=atan2(nx,nz),cs=cos(gr),sn=sin(gr),w=(x,z)=>[X0+x*cs+z*sn,Z0-x*sn+z*cs],Y=terr(X0,Z0),
  CO=0x737a7f,CD=0x5b6165,CL=0x878e92,GN=0x2f7a5c,GW2=0xe9ebe6,BK=0x26292b,YL=0xe3b33c,
  // 바닥 높이: 큰길과 맞닿은 곳은 길 높이를 따른다
  gy=(x,z)=>{const q=w(x,z);return GK[gi(...q)]?max(hgt(...q),terr(...q)):terr(...q)},
  fl2=(x0,x1,z0,z1,c,up,m='flat',st=2)=>{for(let a=x0;a<x1-.01;a+=st)for(let b=z0;b<z1-.01;b+=st){const e=min(a+st,x1),f=min(b+st,z1),Q=[[a,b],[a,f],[e,f],[e,b]].map(q=>{const r=w(...q);return[r[0],gy(...q)+up,r[1]]});PG(m,Q,[0,1,0],col(typeof c=='function'?c(a,b):c),[[a/3.2,b/3.2],[a/3.2,f/3.2],[e/3.2,f/3.2],[e/3.2,b/3.2]])}},
  bar=(pts,c,up=.24)=>PG('flat',pts.map(q=>{const r=w(...q);return[r[0],gy(...q)+up,r[1]]}),[0,1,0],col(c)),
  at3=(x,z,r,fn)=>{const q=w(x,z);setP(q[0],gy(x,z),q[1],gr+r);fn();XF=null},bx=(x,z,W,H,T2,c,o={})=>at3(x,z,o.r||0,()=>{B[o.m||'flat'].box(0,(o.y||0)-(o.y?0:.8),0,W,H+(o.y?0:.8),T2,c);if(!o.n)addCol(0,0,W,T2,H)}),
  lb=(x,y,z,r,W,H,dr)=>{const q=w(x,z),h=gy(x,z);later(q[0],q[1],0,0,()=>label(W,H,q[0],h+y,q[1],gr+r,dr,1))},txt=(g,t,x,y,s,c,wt=800,al='center',mw)=>{g.fillStyle=c;g.font=`${wt} ${s}px ${FONT}`;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
  // 둘레 정리: 나무를 뽑고 걷는 바닥으로 잡는다
  for(const Q of TR)for(let i=Q.length;i--;){const a=Q[i][0]-X0,b=Q[i][1]-Z0,x=a*cs-b*sn,z=a*sn+b*cs;if(x<-12||x>25||z<-15||z>7)continue;const t=Q[i];Q.splice(i,1);for(let n=0;n<9;n++){const c=cells.get(floor(t[0]/24)+n%3-1+(floor(t[1]/24)+floor(n/3)-1)*1000);if(c)for(let j=c.length;j--;)if(abs(c[j].x-t[0])<.05&&abs(c[j].z-t[1])<.05&&c[j].a<.4)c.splice(j,1)}}
  for(let x=-9;x<=12.5;x+=.9)for(let z=-13;z<=4.5;z+=.9){const k=gi(...w(x,z));if(!GK[k]&&occ[k]!=1)occ[k]=3}
  chunk(X0,Z0);XF=null;
  // 밝은 돌바닥, 초록 찻길
  const tile=(a,b)=>[0x787e81,0x82888a,0x6f7679][floor(hs2(a*3+40,b*3+60)*3)];
  fl2(-9,-3.5,-13,3.4,tile,.16,'flat',1.4);fl2(3.5,12.9,-13,3.4,tile,.16,'flat',1.4);fl2(-3.5,3.5,-13,3,GN,.185);
  for(const q of[-1,1]){bar([[q*3.5,-13],[q*3.5,3],[q*3.72,3],[q*3.72,-13]],0x8f908c,.27);bar([[q*3.05,-13],[q*3.05,2.6],[q*3.17,2.6],[q*3.17,-13]],0xe9e9e2)}
  for(let z=-13;z<2.4;z+=1.5)bar([[-.07,z],[-.07,z+(z>-8?1.5:.9)],[.07,z+(z>-8?1.5:.9)],[.07,z]],YL);
  // 빗물받이, 횡단보도
  fl2(-3.5,3.5,3,3.5,0x4c4f50,.2);{const h=hgt(...w(0,6))+.2;for(let i=0;i<7;i++){const x=-3.6+i*1.06,Q=[[x,5.3],[x,7.9],[x+.56,7.9],[x+.56,5.3]];if(GK[gi(...w(x+.28,6.8))])PG('flat',Q.map(q=>{const r=w(...q);return[r[0],max(h,hgt(...r)+.2),r[1]]}),[0,1,0],col(0xeeeee8))}}
  // 과속방지턱: 노랑과 검정 / 노랑과 흰 빗금
  for(let i=0;i<12;i++){const x=-3+i*.5;bar([[x,-1.15],[x,-.55],[x+.5,-.55],[x+.5,-1.15]],i%2?0x2e3030:YL,.27)}
  for(const[z0,z1]of[[1,1.6],[-6.4,-5.9]])for(let i=0;i<8;i++){const x=-3+i*.75;bar([[x,z0],[x+.25,z1],[x+.63,z1],[x+.38,z0]],YL);bar([[x+.38,z0],[x+.63,z1],[min(3,x+1),z1],[x+.75,z0]],0xeeeee4)}
  // 바닥 글씨 상자와 화살표
  for(const q of[-1,1]){bar([[q*1.55-1.05,-.25],[q*1.55-1.05,.75],[q*1.55+1.05,.75],[q*1.55+1.05,-.25]],YL,.235);const p=w(q*1.55,.25),h=gy(q*1.55,.25);later(p[0],p[1],0,0,()=>{label(1.94,.86,p[0],h+.262,p[1],0,(g,a,b)=>{g.fillStyle='#2f7a5c';g.fillRect(0,0,a,b);txt(g,q<0?'천천히':'서행',a/2,b*.54,b*.74,'#f1e6b0',900)},1);const m=labels[labels.length-1];m.rotation.set(-PI/2,0,gr);m.updateMatrix()})
   const ar=(x,z,d)=>{bar([[x-.09,z-d*1.1],[x-.09,z],[x+.09,z],[x+.09,z-d*1.1]],0xeeeee8);bar([[x-.38,z],[x,z+d*.75],[x+.01,z+d*.75],[x+.38,z]],0xeeeee8)};ar(q*1.55,-3.3,q<0?1:-1)}
  for(let i=0;i<4;i++)at3(0,-.1-i*.9+(i>1?-.6:0),0,()=>{B.flat.geo(CYL,0,.62,0,BK,.09,.9,.09);for(const y of[.45,.75])B.flat.geo(CYL,0,y,0,YL,.1,.14,.1);addCol(0,0,.2,.2,.9)});
  // ── 왼쪽(서): 안으로 낮아지는 긴 벽, 초록 걸개, 배꽃을 붙인 흰 판 ──
  bx(-7.9,2.1,1.5,5.6,1.2,CO);for(let i=0;i<5;i++)bx(-7.9,.2-i*2.6-.0,.6,5-i*.42,2.6,i%2?CO:0x7a8186);for(let y=1.1;y<5.4;y+=1.1)at3(-7.9,2.1,0,()=>B.flat.box(0,y,0,1.53,.035,1.23,CD));
  lb(-7.56,2.95,.25,PI/2,2.3,4.1,(g,a,b)=>{g.fillStyle='#1f5a46';g.fillRect(0,0,a,b);g.strokeStyle='#4f9a7c';g.lineWidth=a*.09;g.beginPath();g.arc(a*.5,b*.58,a*.24,0,7);g.stroke();g.beginPath();g.arc(a*.62,b*.7,a*.15,0,7);g.stroke();txt(g,'EWHA THE WORLD',a/2,b*.07,a*.105,'#fff');txt(g,'EWHA THE FUTURE',a/2,b*.125,a*.105,'#fff');txt(g,'1886',a*.5,b*.3,a*.16,'#d9e8d8');for(let i=0;i<7;i++){g.fillStyle='#bcd6c8';g.fillRect(a*.14,b*(.86+i*.016),a*(.3+.3*hs2(i,3)),b*.005)}});
  at3(-7.55,-3.9,PI/2,()=>{B.flat.box(0,.7,0,4.2,3,.08,0xdfe0da);for(let i=0;i<(touch?7:20);i++){const a=(hs2(i,3)-.5)*3.8,b=.95+hs2(i,8)*2.5,R=.13+hs2(i,5)*.08;for(let k=0;k<5;k++){const t=k*PI*.4+i;B.flat.geo(SPH,a+cos(t)*R*.8,b+sin(t)*R*.8,.06,0xf7f6f0,R*.6,R*.6,.05)}B.flat.geo(SPH,a,b,.09,0xd9c36a,R*.3,R*.3,.04)}});
  // 흰 쇠문: 낮은 돌기둥 사이에 접혀 있다
  const leaf=(x,z,r,W)=>at3(x,z,r,()=>{for(const y of[.12,1.05,2])B.flat.box(0,y,0,W,.08,.07,GW2);const n=Math.round(W/.2);for(let i=0;i<=n;i++)B.flat.box(-W/2+i*W/n,.12,0,.045,1.9+.25*sin(i/n*PI),.045,GW2);for(let i=0;i<3;i++)B.flat.geo(new T.TorusGeometry(.2,.03,4,12),-W/3+i*W/3,1.55,0,GW2);addCol(0,0,W,.2,2.1)});
  for(const q of[-1,1]){bx(q*4.45,1.6,.85,2.5,.85,CL);at3(q*4.45,1.6,0,()=>{B.flat.box(0,2.5,0,.95,.1,.95,CO);B.flat.box(0,1.2,0,.87,.03,.87,CD)});leaf(q*4.3,-.1,PI/2,2.5)}
  // ── 걸침 현수막 ──
  for(const x of[-4.9,5.1])at3(x,-3.2,0,()=>{B.flat.geo(CYL,0,2.9,0,0x6d7477,.07,5.8,.07);addCol(0,0,.25,.25,5)});at3(.1,-3.2,0,()=>{B.flat.box(0,4.15,-.05,9.9,1.55,.05,0x246049);for(const y of[4.15,5.7])B.flat.box(0,y,-.05,10,.05,.07,0x6d7477)});
  for(const[z,r]of[[-3.15,0],[-3.3,PI]])lb(.1,4.93,z,r,9.8,1.5,(g,a,b)=>{g.fillStyle='#2b6d54';g.fillRect(0,0,a,b);txt(g,'EWHA',a*.1,b*.4,b*.36,'#fff',900);txt(g,'THE WORLD · THE FUTURE',a*.1,b*.7,b*.11,'#d5e6dc',700,'center',a*.17);txt(g,'이화여자대학교에 오신 것을 환영합니다',a*.56,b*.42,b*.33,'#fff',800,'center',a*.66);txt(g,'EWHA WOMANS UNIVERSITY',a*.56,b*.75,b*.15,'#d5e6dc',700)});
  // ── 오른쪽(동): 찻길 쪽(서)을 보고 길게 선 벽 ── 안쪽부터 굵은 벽, 유리 경비실, 이름 벽, 쇠문, 높은 기둥. 여기서 x는 정문 좌표의 z와 같다
  const FX=9.6,side=(x,d,W,H,T2,c,m='flat',y=-.8)=>{B[m].box(x,y,-d-T2/2,W,H-y,T2,c);if(y<0)addCol(x,-d-T2/2,W,T2,H)},jt=(x,d,W,H,T2)=>{for(let y=1;y<H-.3;y+=1)B.flat.box(x,y,-d-T2/2,W+.03,.03,T2+.03,CD)};
  at3(FX,0,-PI/2,()=>{
   side(-6.2,-.25,1.9,5.2,3.4,CO);jt(-6.2,-.25,1.9,5.2,3.4);
   // 경비실: 밝은 안이 비치는 유리와 창살
   side(-3.8,.1,2.9,3.1,2.9,0x6d8f93,'glassB');B.flat.box(-3.8,2.75,-.2,2.9,.55,.7,CL);B.flat.box(-3.8,2,.0,2.9,.7,.05,0x9fb9b4);B.neon.box(-3.8,2.62,.02,2.7,.05,.06,0xfff0cf);for(const x of[-5.2,-4.5,-3.8,-3.1,-2.4])B.flat.box(x,0,.02,.07,2.75,.09,0xc9ced0);for(const y of[.05,1.95])B.flat.box(-3.8,y,.02,2.9,.07,.09,0xc9ced0);B.flat.box(-4.62,1,.1,.05,.5,.06,0xe5e8e8);
   side(-2.1,-.35,.55,4.9,.7,CL);jt(-2.1,-.35,.55,4.9,.7);
   // 이름 벽과 학교 표식
   side(-.35,.15,3,4,.6,CO);jt(-.35,.15,3,4,.6);B.flat.geo(new T.TorusGeometry(.27,.04,6,18),.1,3.2,-.1,0x4f5456);for(let k=0;k<5;k++)B.flat.geo(SPH,.1+cos(k*PI*.4+PI/2)*.13,3.2+sin(k*PI*.4+PI/2)*.13,-.1,0x4f5456,.085,.085,.04);
   // 높은 기둥과 수평으로 누운 보
   side(3,-.2,1.1,7,2,CO);jt(3,-.2,1.1,7,2);B.flat.box(-.3,5.7,-.95,5.6,1.3,1.1,CO);B.flat.box(-.3,6.33,-.95,5.62,.03,1.13,CD);
   // 비치는 금속 처마
   B.flat.box(-4.35,5.2,.35,5.9,.2,5.4,0x59605f);B.glassB.box(-4.35,5.1,.35,5.7,.1,5.2,0x59666a);B.flat.box(-4.35,5.38,.35,5.5,.06,5,0x8b9394);
   side(1.25,-.25,.55,2.4,.6,CL)});
  leaf(FX,2,-PI/2,1);
  lb(FX-.13,2.35,.1,-PI/2,1.7,.75,(g,a,b)=>{g.fillStyle='#737a7f';g.fillRect(0,0,a,b);g.fillStyle='#9aa1a4';g.fillRect(a*.02,b*.04,a*.96,b*.4);txt(g,'이 화 여 자 대 학 교',a/2,b*.25,b*.25,'#2c3634',900);txt(g,'EWHA WOMANS',a/2,b*.62,b*.19,'#23292a',700);txt(g,'UNIVERSITY',a/2,b*.85,b*.19,'#23292a',700)});
  // 배수로와 검은 깔판, 문 레일
  bar([[3.9,-2.2],[3.9,-1.6],[9.3,-1.6],[9.3,-2.2]],0x3a3d3e,.19);bar([[4.9,1.35],[4.9,1.55],[9.3,1.55],[9.3,1.35]],0x55504a,.19);
  // 화단 벽과 네모나게 깎은 나무
  bx(14.4,3,5.6,1.4,.4,CL);bx(14.4,2,5.4,1.1,1.6,0x6d6a55);at3(14.4,2,0,()=>{B.flat.box(0,1.1,0,5,.9,1.3,0x2c5226);for(let i=0;i<(touch?8:26);i++)B.flat.geo(SPH,(hs2(i,1)-.5)*4.8,1.5+hs2(i,2)*.5,(hs2(i,6)-.5)*1.1,[0x2f5a24,0x3a692c,0x274d1e][i%3],.5,.35,.42)});
  // 말뚝, 고깔, 세움판, 노란 점자 길
  for(const x of[-6.2,5.8,7.4,9])at3(x,2.9,0,()=>{B.paint.geo(CYL,0,.45,0,0xaab0b2,.13,.9,.13);addCol(0,0,.28,.28,.9)});
  for(const[x,z]of[[6.6,4.2],[10.2,4.2],[8.6,2.3]])at3(x,z,0,()=>{B.flat.box(0,0,0,.6,.06,.6,BK);B.flat.geo(new T.ConeGeometry(.2,.9,8),0,.5,0,BK);for(const y of[.35,.6])B.flat.geo(new T.CylinderGeometry(.13,.16,.1,8),0,y,0,YL)});
  for(const[x,z,c]of[[4.5,2.9,'#3d8a68'],[4.1,-.9+.0,'#e3a13c'],[8.3,1,'#8a6fb0']]){at3(x,z,0,()=>B.flat.box(0,.1,0,.72,1.15,.1,0xe8e8e2));lb(x,.7,z+.06,0,.66,1.02,(g,a,b)=>{g.fillStyle='#f4f4ef';g.fillRect(0,0,a,b);g.fillStyle=c;g.fillRect(0,0,a,b*.2);g.strokeStyle='#c2382f';g.lineWidth=a*.07;g.beginPath();g.arc(a/2,b*.55,a*.25,0,7);g.moveTo(a*.33,b*.44);g.lineTo(a*.67,b*.66);g.stroke();txt(g,'출입 안내',a/2,b*.1,b*.11,'#fff');txt(g,'이륜차 진입금지',a/2,b*.87,b*.085,'#333')})}
  for(let z=-7;z<3;z+=1)bar([[6.6,z],[6.6,z+1],[6.94,z+1],[6.94,z]],YL,.2);bar([[6.6,3],[6.6,3.36],[11,3.36],[11,3]],YL,.2);
  // 안쪽의 V자 등기둥
  for(const q of[-1,1])for(const r of[-1,1])at3(q<0?-6.2:4.4,q<0?-9.3:-5.6,0,()=>{beamV(0,0,r*1.1,7.6);addCol(0,0,.3,.3,2)});
  {const q=w(7.6,-2);CROWD.push({x:q[0],z:q[1],s:sn,c:cs,a:1.3,b:3.5,n:touch?3:7})}},
 beamV=(x0,y0,dx,h)=>{const l=hypot(dx,h);B.flat.geo(new T.CylinderGeometry(.04,.07,l,6).rotateZ(-atan2(dx,h)),x0+dx/2,y0+h/2,0,0xb9bfc1);B.neon.geo(SPH,x0+dx,y0+h,0,0xfff3d6,.1,.1,.1)};
 return K=>{valley();const D=EWV.D,S=D.s,BB=K.BB,Pof=n=>(D.b.find(b=>b[2]==n)||[])[0];
  // 골짜기에 떨어진 나무는 뺀다
  for(const Q of TR)for(let i=Q.length;i--;)if(EWV.in(Q[i][0],Q[i][1],WT+2.5))Q.splice(i,1);
  for(const[n,rh,dm,w,h]of[['본관',5.2,4.5,7.5,9],['대강당',6.5,7,10,12.5],['대학원별관',3,4,0,0],['체육관 A동',3.2,5,0,0]]){const P=Pof(n),r=BB[n];if(!P||!r)continue;hat(P,r,rh,dm);if(w)porch(r,w,h)}
  // 대강당 앞 큰 돌계단
  {const r=BB.대강당,e=r&&r.En[0];if(e){const x0=D.X+e[0]*S,z0=D.Z+e[1]*S,s=sin(e[2]),c=cos(e[2]);for(let k=0;k<16;k++){const q=3.2+k*.62,x=x0+s*q,z=z0+c*q,i=gi(x,z);if(GK[i]||k>2&&occ[i]==1)break;const y=max(terr(x,z)+.08,r.y-.1-k*.24);later(x,z,e[2],y,()=>{B.gr.box(0,-1.2,0,11,1.2,.66,k%2?0x9a9484:0xa39d8d,0,2)})}}}
  gate()
  XF=null}})();
