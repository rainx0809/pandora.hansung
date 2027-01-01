/* ───────── 홍지문터널 ─────────
   내부순환로가 언덕 밑을 지나는 자리. 말굽 모양 굴에 타일 벽, 두 줄 천장등, 제트팬을 달고 양쪽에 콘크리트 입구를 세운다.
   땅 격자는 굴이 지나는 칸만 뚫고(tunHole) 잘게 나눈 조각으로 굴 바깥만 다시 메운다(tunPatch) */
const TNW=10.35,TNH=3.3,TNR=4.5,tnX=a=>[TNW*cos(a),TNH+TNR*sin(a)]; // 반폭, 벽 높이, 천장 둥근 부분
const TNN=[];
function tunnel(e,P3,Y,w,rod,face){const[T0,T1]=e.tn,N=14,D=HQ?4:8,pr=[[TNW,-.3],[TNW,1.1],[TNW,TNH]];for(let i=1;i<=N;i++)pr.push(tnX(i/N*PI));pr.push([-TNW,1.1],[-TNW,-.3]);
  const col2=(i,n)=>i==0||i==n-2?0x6f7376:i==1||i==n-3?0xe9e4d4:0x8f8d86;
  const lin=(s,t,k,o,hex)=>{for(let i=0;i<pr.length-1;i++){const a=pr[i],b=pr[i+1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-2.5,f=q=>[q[0]*(1+o/TNW),q[1]+(q[1]>TNH?o:0)],A=f(a),Q=f(b),u=P3(s,A[0],Y(s)+A[1]),v=P3(t,A[0],Y(t)+A[1]),x=P3(t,Q[0],Y(t)+Q[1]),y=P3(s,Q[0],Y(s)+Q[1]),c=P3((s+t)/2,0,0),m=P3((s+t)/2,mx,0),l=hypot(mx,my)||1;const n=[(m[0]-c[0])/(abs(mx)||1)*abs(mx)/l*-k,-my/l*k,(m[2]-c[2])/(abs(mx)||1)*abs(mx)/l*-k];face([u,v,x,y],n,hex??col2(i,pr.length))}};
  for(let s=T0;s<T1-.01;s+=D){const t=min(T1,s+D);lin(s,t,1,0);if(s<T0+22||t>T1-22)lin(s,t,-1,.55,0xa5a198);
    for(const q of[-1,1]){const a=P3(s,q*(TNW-.04),Y(s)+2.9),b=P3(t,q*(TNW-.04),Y(t)+2.9);rod(a,b,.05,.16,0xd8a52c)}}
  // 벽 충돌체
  for(const q of[-1,1])for(let s=T0;s<T1-1;s+=6){const t=min(T1,s+6),m=P3((s+t)/2,q*(w+2.25),0),p=P3(s,q*(w+2.25),0),r=P3(t,q*(w+2.25),0);setP(m[0],Y((s+t)/2),m[2],atan2(r[0]-p[0],r[2]-p[2]));colUp=1;addCol(0,0,.4,6.4,7.3);colUp=0;XF=null}
  // 천장등, 제트팬, 소화전과 비상구 등
  for(let s=T0+1.5;s<T1-3;s+=5)for(const q of[-1,1]){const[x,y]=tnX(q>0?1.02:PI-1.02),a=P3(s,x*.985,Y(s)+y-.14),b=P3(s+3.4,x*.985,Y(s+3.4)+y-.14);rod(a,b,.62,.16,0x565a5d);a[1]-=.1;b[1]-=.1;rod(a,b,.46,.05,0xffd9a0,'neon')}
  for(const s of[T0+30,(T0+T1)/2,T1-30])for(const q of[-1,1]){const p=P3(s,q*2.3,0);setP(p[0],Y(s)+6.55,p[2],at(e,s).tx==0?0:atan2(at(e,s).tx,at(e,s).tz));const c=new T.CylinderGeometry(.62,.62,3.4,16);c.rotateX(PI/2);B.flat.geo(c,0,0,0,0x8e9599);for(const z of[-1.72,1.72]){const k=new T.CylinderGeometry(.5,.5,.05,16);k.rotateX(PI/2);B.flat.geo(k,0,0,z,0x1d2022)}for(const z of[-1,1])B.flat.box(0,.55,z,.12,.75,.12,0x6b7074);XF=null}
  for(let s=T0+18;s<T1-10;s+=26)for(const q of[-1,1]){const a=P3(s,q*(TNW-.1),Y(s)+1.5),b=P3(s+.9,q*(TNW-.1),Y(s+.9)+1.5);rod(a,b,.1,1.1,0xb8281e);const c=P3(s+2,q*(TNW-.12),Y(s)+2.45),d=P3(s+3.1,q*(TNW-.12),Y(s)+2.45);rod(c,d,.1,.42,0x2fd06a,'neon')}
  // 입구: 굴 모양으로 뚫린 벽, 갓돌, 이름, 옆 옹벽
  for(const[s,k]of[[T0,-1],[T1,1]]){const p=at(e,s),y=Y(s),h=atan2(p.tx*k,p.tz*k);setP(p.x,y,p.z,h);const H=12.2,HW=18,F=B.conc||B.flat,nz=[0,0,1],c=col(0xbdb8ac),z=.35;const A=[];for(let i=0;i<=N;i++)A.push(tnX(i/N*PI));
    const pl=(v,n,hex,m='flat')=>B[m].poly(v,n,col(hex));
    for(const q of[-1,1])pl([[q*TNW,-3,z],[q*HW,-3,z],[q*HW,TNH,z],[q*TNW,TNH,z]],nz,0xbdb8ac);
    for(let i=0;i<N;i++){const a=A[i],b=A[i+1],ou=v=>{const x=clamp(v[0]*1.8,-HW,HW);return[x,abs(v[0])>TNW*.999?TNH:lerp(TNH,H,min(1,(v[1]-TNH)/TNR*2.1))]},oa=ou(a),ob=ou(b);pl([[a[0],a[1],z],[oa[0],oa[1],z],[ob[0],ob[1],z],[b[0],b[1],z]],nz,0xbdb8ac)}
    for(const q of[-1,1])pl([[q*HW,TNH,z-.02],[q*HW,H,z-.02],[q*TNW*.6,H,z-.02],[q*TNW*.9,TNH+.4,z-.02]],nz,0xbdb8ac);
    // 굴 둘레 테
    for(let i=0;i<N;i++){const a=A[i],b=A[i+1],f=v=>[v[0]*1.075,TNH+(v[1]-TNH)*1.15];const A2=f(a),B2=f(b);pl([[a[0],a[1],z+.3],[A2[0],A2[1],z+.3],[B2[0],B2[1],z+.3],[b[0],b[1],z+.3]],nz,0xe2ddd0);const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-TNH,l=hypot(mx,my);pl([[a[0],a[1],z+.3],[b[0],b[1],z+.3],[b[0],b[1],-.1],[a[0],a[1],-.1]],[-mx/l,-my/l,0],0x9a968b);pl([[A2[0],A2[1],z+.3],[B2[0],B2[1],z+.3],[B2[0],B2[1],0],[A2[0],A2[1],0]],[mx/l,my/l,0],0xcfc9bb)}
    for(const q of[-1,1])B.flat.box(q*(TNW*1.0375),-.3,z+.15,TNW*.075,TNH+.3,.3,0xe2ddd0);
    B.flat.box(0,H,-.2,HW*2+.8,.7,1.5,0xe2ddd0);B.flat.box(0,-3,-.75,HW*2,.2,.5,0x8f8b80);
    pl([[-HW,-3,-1.1],[HW,-3,-1.1],[HW,H,-1.1],[-HW,H,-1.1]].map(v=>v[1]<0?[v[0],TNH+TNR+.6,v[2]]:v),[0,0,-1],0xa5a198);
    for(const q of[-1,1])B.flat.box(q*(HW-.35),-3,-4.4,.7,H+3,8.8,0xb2ada1);
    for(const x of[-15.2,-12.8,12.8,15.2])B.flat.box(x,-.4,z+.06,.28,H-.8,.14,0xa9a498);
    addCol((HW+TNW)/2,-1,HW-TNW-.1,2.6,H);addCol(-(HW+TNW)/2,-1,HW-TNW-.1,2.6,H);
    // 앞에 걸린 차로 신호와 높이 제한
    for(const q of[-1,1])for(const u of[1.95,5.75]){B.flat.box(q*u,6.1,z+.5,.95,.95,.16,0x15181a);B.neon.box(q*u,6.42,z+.6,.5,.3,.06,q>0?0x3df07a:0xff4030)}
    const u=(a,b,c)=>[p.x+p.tx*k*c+p.tz*k*a,y+b,p.z+p.tz*k*c-p.tx*k*a];const n=u(0,10.35,.62);XF=null;
    TNN.push([n[0],n[1],n[2],h])}
}
// 굴이 지나는 땅 칸인가
const tunIn=(x,z,m=0)=>{const e=TUN;if(!e)return 0;const a=e.q[0|(e.tn[0]/e.ds)],b=e.q[0|(e.tn[1]/e.ds)];if(hypot(x-(a[0]+b[0])/2,z-(a[1]+b[1])/2)>84)return 0;let bd=1e9,s=0;for(let t=e.tn[0]-16;t<=e.tn[1]+16;t+=4){const p=at(e,t),d=(p.x-x)**2+(p.z-z)**2;if(d<bd){bd=d;s=t}}for(let k=0;k<2;k++){const p=at(e,s);s+=(x-p.x)*p.tx+(z-p.z)*p.tz}const p=at(e,s),o=abs((x-p.x)*-p.tz+(z-p.z)*p.tx);return o<TNW+m&&s>e.tn[0]-14-m&&s<e.tn[1]+14+m?{o,y:roadY(e,s)}:0};
function tunHole(i,j){if(!TUN)return false;const x=(i+.5)*TC-MX,z=(j+.5)*TC-MZ,t=tunIn(x,z,7);if(!t)return false;const q=i+j*TW,h=[TY[q],TY[q+1],TY[q+TW],TY[q+TW+1]];return max(...h)>t.y-.9&&min(...h)<t.y+9}
function tunPatch(g,mt){if(!TUN)return;const p=[],c=[],u=[],n=[],ix=[],C=g.attributes.color.array,G=HQ?16:8,a=TUN.q[0|(TUN.tn[0]/TUN.ds)],b=TUN.q[0|(TUN.tn[1]/TUN.ds)],ci=floor(((a[0]+b[0])/2+MX)/TC),cj=floor(((a[1]+b[1])/2+MZ)/TC);
  for(let j=cj-12;j<=cj+12;j++)for(let i=ci-12;i<=ci+12;i++){if(!tunHole(i,j))continue;const q=i+j*TW,o=p.length/3;for(let J=0;J<=G;J++)for(let I=0;I<=G;I++){const f=I/G,h=J/G,x=(i+f)*TC-MX,z=(j+h)*TC-MZ;p.push(x,terr(x,z),z);u.push(x/9,z/9);const e=.6,v=[terr(x-e,z)-terr(x+e,z),2*e,terr(x,z-e)-terr(x,z+e)],l=hypot(...v);n.push(v[0]/l,v[1]/l,v[2]/l);for(let k=0;k<3;k++)c.push(lerp(lerp(C[q*3+k],C[q*3+3+k],f),lerp(C[(q+TW)*3+k],C[(q+TW)*3+3+k],f),h))}
    for(let J=0;J<G;J++)for(let I=0;I<G;I++){const x=(i+(I+.5)/G)*TC-MX,z=(j+(J+.5)/G)*TC-MZ,t=tunIn(x,z,.25),y=terr(x,z);if(t&&y>t.y-1&&y<t.y+TNH+TNR*sqrt(max(0,1-(t.o/(TNW+.3))**2))+.35)continue;const v=o+I+J*(G+1);ix.push(v,v+G+1,v+1,v+1,v+G+1,v+G+2)}}
  const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(p,3));h.setAttribute('normal',new T.Float32BufferAttribute(n,3));h.setAttribute('color',new T.Float32BufferAttribute(c,3));h.setAttribute('uv',new T.Float32BufferAttribute(u,2));h.setIndex(ix);const m=new T.Mesh(h,mt);m.receiveShadow=true;m.matrixAutoUpdate=false;scene.add(m);chunks.push({g:m,x:(ci+.5)*TC-MX,z:(cj+.5)*TC-MZ,r:FAR+110})}
