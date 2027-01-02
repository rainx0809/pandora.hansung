/* ───────── 서울대 정문 둘레 ─────────  (거리 사진 석 장을 보고 만들었다)
   정문 앞길의 숲과 산자락, 밝은 돌 광장과 노송, 안쪽 삼거리와 정산소.
   (a, b)는 '샤' 구조물에서 잰 동쪽, 남쪽. 큰길은 북쪽에서 와서 구조물의 서쪽을 돌아 남쪽 삼거리로 간다 */
// 숲이 될 자리를 먼저 비우고 서쪽에 산자락을 돋운다 (도시 건물은 나중에 빈자리에만 선다)
function snuWood(a,b){return a>-150&&a<112&&b>-128&&b<112}
function snuHill(a,b){return 15*ss(-50,-92,a)*ss(-168,-118,a)*ss(118,70,b)*ss(-140,-86,b)}
function snuClear(){const x0=UX(1475),z0=UZ(2812),done=new Set(),R=new Map(),ok=(x,z)=>{const k=floor(x/8)+','+floor(z/8);let r=R.get(k);if(r===undefined){const q=nearRoad((floor(x/8)+.5)*8,(floor(z/8)+.5)*8);r=q.d-q.e.hw-q.e.sw;R.set(k,r)}return r};
 const H=(x,z)=>{const h=snuHill(x-x0,z-z0);return h>.01?h*clamp((ok(x,z)-7)/16,0,1):0};
 // 길까지의 거리를 부드럽게 잇는다
 const S=(x,z)=>{const u=x/8-.5,v=z/8-.5,i=floor(u),j=floor(v),p=(a,b)=>H((a+.5)*8,(b+.5)*8);return lerp(lerp(p(i,j),p(i+1,j),u-i),lerp(p(i,j+1),p(i+1,j+1),u-i),v-j)};
 for(let a=-170;a<114;a+=GC)for(let b=-142;b<120;b+=GC){const q=gi(x0+a,z0+b),x=q%GW*GC-MX,z=floor(q/GW)*GC-MZ;if(GK[q]||done.has(q))continue;done.add(q);const d=snuD(x,z);if(d<=0)continue;if(!occ[q]&&snuWood(x-x0,z-z0))occ[q]=4;GY[q]+=S(x,z)}
 for(let a=-170;a<-40;a+=TC)for(let b=-142;b<120;b+=TC){const i=Math.round((x0+a+MX)/TC),j=Math.round((z0+b+MZ)/TC);TY[i+j*TW]+=S(i*TC-MX,j*TC-MZ)}}
function snuGate(X,Z,gy,{box,cyl,beam}){const F=(a,b)=>[X+a,Z+b],Rd=(p,n)=>E.find(e=>e.nm==p&&(e.a.n+e.b.n).includes(n)),
  e0=E.find(e=>e.nm=='관악로'&&e.b.n=='서울대 정문'),e1=E.find(e=>e.nm=='관악로'&&e.a.n=='서울대 정문'),e3=E.find(e=>e.nm=='서울대순환로'&&e.b.n=='서울대 정문 안'),e2=E.find(e=>e.nm=='서울대순환로'&&e.a.n=='서울대 정문 안');if(!e0||!e1||!e3)return;
  const sd=(e,s)=>{const a=off(e,s,6),b=off(e,s,-6);return hypot(a[0]-X,a[1]-Z)<hypot(b[0]-X,b[1]-Z)?1:-1},i1=sd(e1,60),i0=sd(e0,e0.L-20),i3=sd(e3,e3.L-40),
   rx=(x,z,m)=>{const r=nearRoad(x,z);return r.d<r.e.hw+r.e.sw+m},bd=(x,z,m)=>mapB.some(([a,b,w,d,r])=>{const dx=x-a,dz=z-b;if(abs(dx)+abs(dz)>60)return 0;const S=sin(r),K=cos(r);return abs(dx*K-dz*S)<w/2+m&&abs(dx*S+dz*K)<d/2+m}),cr=(x,z,m)=>CRD.some(P=>P.some(q=>abs(q[0]-x)+abs(q[1]-z)<14&&hypot(q[0]-x,q[1]-z)<(q[2]||3)+m)),
   rp=(e,s,o,d=.16)=>{const q=clamp(s,.1,e.L-.1),[x,z]=off(e,q,o);return[x,roadY(e,q)+d,z]},
   // 길바닥에 그리는 네모: s0..s1, o0..o1
   mk=(e,s0,s1,o0,o1,c,d)=>{const p=[rp(e,s0,o0,d),rp(e,s1,o0,d),rp(e,s1,o1,d),rp(e,s0,o1,d)],n=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]);B.flat.poly(n>0?p.reverse():p,[0,1,0],col(c))},
   on=(e,s,o,fn,dr=0,y)=>{const[x,z,p]=off(e,s,o),g=hgt(x,z)+.05;later(x,z,atan2(p.tx,p.tz)+dr,y===undefined?g:y,()=>fn(g));return[x,z,atan2(p.tx,p.tz)+dr]},
   cl=(a,w,d,h)=>{setP(a[0],hgt(a[0],a[1]),a[1],a[2]);addCol(0,0,w,d,h);XF=null},wht=0xf1f0ea,yel=0xdba92c;
  // ── 밝은 돌 광장 ── 길 안쪽 고리를 채운다
  const inL=(a,b)=>{const[x,z]=F(a,b);return a>-34&&a<24&&b>-27&&b<30&&!GK[gi(x,z)]&&!(a>17&&b>9)&&!(a>4&&b<-26)},T2=2.4;
  for(let A=-36;A<24;A+=12)for(let C=-28;C<32;C+=12)later(...F(A+6,C+6),0,0,()=>{XF=null;chunk(...F(A+6,C+6));for(let a=A;a<A+12;a+=T2)for(let b=C;b<C+12;b+=T2){if(!inL(a+1.2,b+1.2))continue;const P=(u,v)=>{const[x,z]=F(u,v);return[x,hgt(x,z)+.09,z]};B.flat.poly([P(a,b),P(a,b+T2),P(a+T2,b+T2),P(a+T2,b)],[0,1,0],col([0x8a8b86,0x83847f,0x91928d][floor(hs2(a,b)*3)]),[[0,0],[0,.5],[.5,.5],[.5,0]])}});
  for(let a=-34;a<24;a+=1)for(let b=-27;b<30;b+=1){const q=gi(...F(a,b));if(inL(a,b)&&occ[q]!=1)occ[q]=3}
  // 광장과 차도를 가리던 가로수를 뽑는다
  for(const A of TR)for(let i=A.length;i--;){const t=A[i],a=t[0]-X,b=t[1]-Z;if(!(a>-31&&a<22&&b>-34&&b<32))continue;A.splice(i,1);const c=cells.get(floor(t[0]/24)+floor(t[1]/24)*1000);if(c)for(let j=c.length;j--;)if(abs(c[j].x-t[0])<.05&&abs(c[j].z-t[1])<.05&&c[j].a<.4)c.splice(j,1)}
  // ── 노송과 풀밭 ──
  {const a=13,b=-17.5,[x,z]=F(a,b),y=hgt(x,z);setP(x,y,z,0);addCol(0,0,1.3,1.3,10);XF=null;later(x,z,PI,y,()=>{const el=(r,q,h,c)=>{for(let i=0;i<24;i++){const t=i/24*6.2832,u=(i+1)/24*6.2832;B.flat.poly([[0,h,0],[cos(u)*r,h,sin(u)*q],[cos(t)*r,h,sin(t)*q]],[0,1,0],col(c))}};el(7.4,4.6,.13,0xaaa69b);el(7.1,4.3,.17,0x5f8c3c);box(.4,-.3,-.2,7.2,.58,4.6,0x6f7475);box(.4,.28,-.2,6.9,.04,4.3,0x7d8283);for(let i=0;i<18;i++){const t=i/18*6.2832;box(cos(t)*1.25,.3,sin(t)*1.25,.07,.85,.07,0x2b2f33)}B.flat.geo(SPH,-4.6,.25,2.2,0x8f8b80,.8,.45,.6);
    const br=0x5a4436,G=[0x2f5a2c,0x3a6a33,0x284e27],cl2=(x,y,z,r)=>{for(let k=0;k<(touch?3:6);k++){const t=k*2.3;B.flat.geo(SPH,x+cos(t)*r*.55*(k?1:0),y+(k%3)*.28,z+sin(t)*r*.55*(k?1:0),G[k%3],r*.72,r*.3,r*.66)}};
    beam(0,0,-.3,3.4,1.15,1.1,br);beam(-.3,3.3,.1,6.6,.9,.9,0x6f4e3c);beam(.1,6.5,-.9,9.6,.65,.65,0x7a5440);beam(-.1,5,4.6,7.1,.45,.45,0x6f4e3c);beam(4.5,7.1,7.6,6.5,.3,.3,0x7a5440);beam(0,6.2,-4.4,8.2,.42,.42,0x6f4e3c);beam(.1,7,3,9.4,.36,.36,0x7a5440);
    for(const[u,h,w,r]of[[-1,10.4,0,2.9],[-3.9,9.2,.8,2.3],[-5.4,8.4,-.8,2],[2.9,10,.6,2.6],[5,8.1,-.5,2.3],[7.8,6.9,.2,2.1],[6.4,7.4,1.5,1.7],[.6,9,2,2.2],[1,8.8,-2.2,2.2],[-2.2,8,-2,1.8]])cl2(u,h,w,r)})}
  // ── T자 등, 볼라드 ──
  const tl=(a,b,r,H=7)=>{const[x,z]=F(a,b);if(GK[gi(x,z)]==2)return;const y=hgt(x,z);setP(x,y,z,0);addCol(0,0,.4,.4,6);XF=null;later(x,z,r,y,()=>{box(0,0,0,.34,H,.24,0x4b525b);box(0,H,0,3.3,.2,.34,0x4b525b);for(const s of[-1,1])B.neon.box(s*1.25,H-.05,0,.7,.06,.26,0xfff2d8);box(0,H-1.9,.3,.5,.3,.6,0x9aa0a4);B.glow.flat(0,.16,0,9,9,0xffe6bd)})};
  for(const[a,b,r]of[[20,-21,0],[4,-22,0],[-9.5,-21.5,.6],[-20,-15.5,.9],[-27,-4,1.4],[-28,12,1.6],[-24,27,1.9]])tl(a,b,r);
  for(let s=17;s<e1.L-16;s+=3.1)if((s<46||s>78)){const[x,z]=off(e1,s,i1*(e1.hw+.7));if(GK[gi(x,z)]==2)continue;setP(x,hgt(x,z),z,0);addCol(0,0,.3,.3,1);XF=null;later(x,z,0,hgt(x,z)+.15,()=>{cyl(.13,.14,.95,0,0,0,0x34393f);for(const y of[.55,.75])cyl(.145,.145,.07,0,y,0,0xe8e8e4)})}
  for(let s=17;s<34;s+=3.4){const[x,z]=off(e1,s,-i1*(e1.hw+.7));setP(x,hgt(x,z),z,0);addCol(0,0,.3,.3,1);XF=null;later(x,z,0,hgt(x,z)+.15,()=>{cyl(.13,.14,.95,0,0,0,0x34393f);cyl(.145,.145,.07,0,.7,0,0xe8e8e4)})}
  // ── 정문 앞 길바닥 ── 두 줄 횡단보도, 노란 사다리꼴 중앙선, 흰 빗금
  {const[x,z]=off(e1,12,0);later(x,z,0,0,()=>{XF=null;chunk(x,z);for(let o=-e1.hw+.5;o<e1.hw-.4;o+=1.2){mk(e1,9.2,11.3,o,o+.62,wht);mk(e1,11.9,14,o+.3,o+.92,wht)}mk(e1,15.3,15.7,i1*.5,i1*(e1.hw-.3),wht);for(const o of[-.62,.5])mk(e1,1,8.4,o,o+.14,yel,.17);for(let s=1.6;s<8;s+=1.5)mk(e1,s,s+.18,-.55,.55,yel,.17);for(let s=17;s<30;s+=6)for(const o of[2,5]){mk(e1,s,s+1.5,i1*o-.07,i1*o+.07,wht);mk(e1,s+1.5,s+1.8,i1*o-.3,i1*o+.3,wht)}})}
  {const s0=e0.L-46,[x,z]=off(e0,s0+22,0);later(x,z,0,0,()=>{XF=null;chunk(x,z);for(const o of[-.62,.5])mk(e0,s0+18,e0.L-1,o,o+.14,yel,.17);for(let s=s0+18;s<e0.L-1;s+=1.7)mk(e0,s,s+.18,-.55,.55,yel,.17);for(let k=0;k<16;k++){const s=s0+k*1.5,w=lerp(.1,1.6,k/16);mk(e0,s,s+.22,-i0*(e0.hw-.35-w),-i0*(e0.hw-.35),wht);mk(e0,s,s+1.5,-i0*(e0.hw-.35-w),-i0*(e0.hw-.5-w),wht)}})
   for(let k=0;k<7;k++)on(e0,s0+12+k*1.9,-i0*(e0.hw-.45),()=>{cyl(.07,.1,.85,0,0,0,0xd4572a,'flat',8);cyl(.08,.08,.1,0,.6,0,0xf2f0ea,'flat',8)})}
  // ── 서쪽 길가 ── 버스 정류장과 매표소, 청록 담장 집
  {const o=-i1*(e1.hw+e1.sw+1.6),dr=i1>0?PI/2:-PI/2;
   cl(on(e1,24,o,()=>{box(0,-.3,0,6.4,.42,2.4,0x9a968c);box(0,2.5,0,6.6,.2,2.6,0x2f353b);for(const s of[-1,1])box(s*3.1,.1,-.9,.14,2.4,.14,0x2f353b);B.glass.box(0,.5,-1,6,1.8,.06,0xcfe2e6);box(0,.5,-.5,3.6,.1,.5,0x8a6848);B.neon.box(2.9,.5,.3,.1,1.7,1.2,0xdff0ea);{const[a,b]=xw(0,1.33);label(5,.34,a,XF.y+2.6,b,atan2(XF.s,XF.c),(g,w,h)=>{g.fillStyle='#2f353b';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font=`700 ${h*.66}px ${FONT}`;g.fillText('서울대학교 정문',w/2,h*.55)},1)}},dr),6.4,.8,2.5);
   cl(on(e1,33,o,()=>{box(0,-.3,0,4.6,.5,2.6,0x9a968c);box(0,.2,0,4.4,.7,2.4,0xe4e8e8);B.glassB.box(0,.9,0,4.3,1.5,2.3,0x8fb6ac);for(const x of[-2.1,-.7,.7,2.1])for(const q of[-1.15,1.15])box(x,.2,q,.14,2.3,.14,0xeef1f1);box(0,2.45,0,4.8,.35,2.9,0xf0f2f2)},dr),4.4,2.4,2.7);
   const oo=-i1*(e1.hw+e1.sw+6.2);cl(on(e1,44,oo,()=>{box(0,-1.5,0,13,4.7,5,0x3f9a92);box(0,3.2,0,13.6,.3,5.8,0x8fb8b2);for(let i=0;i<4;i++)B.glassB.wall(-4.6+i*3,1.1,2.52,1.7,1.2,0,0x4c6a72);box(5.2,.1,2.5,1.2,2.1,.1,0x7d8a8a)},dr),13,5,3.4)}
  // ── 안쪽 삼거리 ── 넓은 횡단보도, 유도 점선, 정산소
  {const L3=e3.L,[x,z]=off(e3,L3-17,0);later(x,z,0,0,()=>{XF=null;chunk(x,z);for(let o=-e3.hw+.4;o<e3.hw-.3;o+=1.15)mk(e3,L3-18.6,L3-14.6,o,o+.6,wht);const q=0x3f7fc8;mk(e3,L3-13.7,L3-13.5,-e3.hw+.3,e3.hw-.3,q);mk(e3,L3-20.4,L3-20,-e3.hw+.3,-.3,wht)});
   // 회전 차를 이끄는 점선
   const J=rp(e1,e1.L-16,-i1*2.2),K=rp(e3,L3-13,-2.4),K2=rp(e3,L3-13,2.4),J2=rp(e1,e1.L-16,i1*2.2),c=[e1.b.x,0,e1.b.z],arc=(P,Q,C)=>{for(let i=0;i<11;i++){const g=t=>[0,2].map(k=>(1-t)**2*P[k]+2*t*(1-t)*C[k]+t*t*Q[k]),a=g(i/11),b=g((i+.5)/11),l=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l*.11,nz=(b[0]-a[0])/l*.11,y=max(P[1],Q[1],hgt(a[0],a[1])+.2)+.01;B.flat.poly([[a[0]+nx,y,a[1]+nz],[b[0]+nx,y,b[1]+nz],[b[0]-nx,y,b[1]-nz],[a[0]-nx,y,a[1]-nz]],[0,1,0],col(wht))}};later(c[0],c[2],0,0,()=>{XF=null;chunk(c[0],c[2]);arc(J,K,c);arc(J2,K2,[lerp(c[0],X,.12),0,lerp(c[2],Z,.12)])});
   // 정산소: 길 가운데와 양옆, 차단기는 올라가 있다
   for(const[o,w]of[[0,1],[e3.hw+.9,.9],[-e3.hw-.9,.9]]){const a=on(e3,L3-34,o,()=>{box(0,-.3,0,w,.55,4.6,0xe0b02a);for(let i=0;i<5;i++)box(0,.02,-2+i*1,w+.02,.24,.45,0x232528);box(0,.25,0,w*.86,1,1.7,0xe6e9ea);B.glassB.box(0,1.25,0,w*.82,1,1.6,0x6f93a2);box(0,2.25,0,w+.5,.22,2.3,0x3b4a78);B.neon.box(0,1.95,1.75,w*.5,.3,.06,0x6fe08a);for(const s of o?[0]:[-1,1]){const q=s||(o>0?-1:1);box(q*w*.3,.25,-2,.3,1,.3,0xe0b02a);for(let i=0;i<7;i++)box(q*(w*.3+.12*i),1.2+i*.45,-2,.1,.46,.08,i%2?0xd8362c:0xf3f2ee)}});cl(a,w*.9,4.4,2.5)}
   for(const s of[L3-27,L3-41])later(...off(e3,s,0).slice(0,2),0,0,()=>{XF=null;chunk(...off(e3,s,0));for(let k=0;k<4;k++)for(const q of[-1,1])mk(e3,s+k*.9,s+k*.9+.4,q*.4,q*(e3.hw-.5),yel)});
   // 붉은 벽돌 보도
   later(...off(e3,L3-32,i3*8).slice(0,2),0,0,()=>{XF=null;chunk(...off(e3,L3-32,i3*8));for(let s=L3-48;s<L3-14;s+=1.4){const g=(t,o)=>{const[x,z]=off(e3,t,i3*o);return[x,hgt(x,z)+.33,z]};let p=[g(s,e3.hw+.5),g(s+1.42,e3.hw+.5),g(s+1.42,e3.hw+2.4),g(s,e3.hw+2.4)];const n=(p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]);if(n>0)p.reverse();B.walk.poly(p,[0,1,0],col(Math.round(s)%2?0xa9735f:0xb37e69),[[0,0],[.5,0],[.5,.6],[0,.6]])}});
   // 높은 조명탑과 안내판
   {const[a,b]=off(e1,e1.L-22,i1*(e1.hw+e1.sw+2.5)),y=hgt(a,b);setP(a,y,b,0);addCol(0,0,.5,.5,12);XF=null;later(a,b,.5,y,()=>{cyl(.12,.24,17,0,0,0,0xaab1b5,'flat',10);box(0,16.8,0,2.6,.14,.14,0x8b9296);for(const s of[-1.1,0,1.1]){box(s,16.9,.1,.7,.55,.5,0x6f767a);B.neon.box(s,16.95,.37,.55,.4,.05,0xfff6e0)}})}}
  // ── 숲 ── 정문 앞길 양쪽과 산자락, 광장과 미술관 사이
  {const st=touch?10:6.2;let n=0;const put=(x,z,s,k)=>{if(GK[gi(x,z)]||occ[gi(x,z)]==1||rx(x,z,1.8)||bd(x,z,2.6)||cr(x,z,1.6))return;tree(x,z,s,k,1);n++};
   for(let a=-148;a<112;a+=st)for(let b=-126;b<110;b+=st){const i=hs2(a,b),x=X+a+(i-.5)*st*.9,z=Z+b+(hs2(b,a)-.5)*st*.9,d=snuD(x,z),A=x-X,C=z-Z;if(inL(A,C)||A>-34&&A<24&&C>-30&&C<31)continue;const k=i<.13?2:1;if(d>1&&hs2(b,a*3)>.5&&!rx(x,z,26))continue;
    if(d>1){if(occ[gi(x,z)]==4)put(x,z,1.15+i*.75,k)}else if(A>22&&A<104&&C>-36&&C<27)put(x,z,1.4+i*.6,k);else if(A>-34&&A<12&&C>=31&&C<47&&i>.45)put(x,z,.85+i*.3,1)}
   // 삼거리 남동쪽 잔디의 둥근 떨기나무
   for(let s=e3.L-20;s>e3.L-62;s-=3.4){const o=-i3*(e3.hw+e3.sw+2.6+hs2(s,3)*3),[x,z]=off(e3,s,o);if(GK[gi(x,z)]||occ[gi(x,z)]==1||bd(x,z,1.5)||cr(x,z,1.5))continue;if(Math.round(s)%3==0)put(x,z,1.05,1);else later(x,z,0,hgt(x,z),()=>{for(let k=0;k<3;k++)B.flat.geo(SPH,(k-1)*.9,.5,(k%2)*.5,[0x3f7030,0x4c7f38,0x36632b][k],1.05,.8,.95)})}}
  CROWD.push({x:X+13,z:Z-11,s:0,c:1,a:5,b:2,n:5},{x:X-14,z:Z-16,s:0,c:1,a:7,b:3,n:5});
}
