/* ───────── 한강철교 ─────────
   노량진과 용산을 잇는 철교. 돌 교각 위에 둥근 트러스가 늘어서고, 노량진 쪽은 올림픽대로 위를 지난다.
   걸어서 오르는 길은 없고 전철만 지나간다. KRB: 두 끝, 길이, 방향, 교각 자리 */
const KRB=(()=>{const a=[-806,1394],b=[-540,912],L=hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/L,(b[1]-a[1])/L],at2=(s,o=0)=>[a[0]+t[0]*s-t[1]*o,a[1]+t[1]*s+t[0]*o];
  let xs=0,m=1e9;for(let s=0;s<L;s+=2){const p=at2(s),r=nearRoad(...p,e=>e.xp);if(r.d<m){m=r.d;xs=s}}
  const sp=31,P=[];for(let s=xs+20;s<L-6;s+=sp)P.push(s);P.unshift(xs-30);
  for(const s of P)for(const o of[-9,-3,3,9]){const p=at2(s,o);if(dRiv(...p)<72)PIERS.push(p)}
  return{a,b,L,t,at:at2,xs,P,y:15.4,ry:atan2(t[0],t[1])}})();
function railBridge(){const K=KRB,Y=K.y,W=10.4,gr=0x566a72,gr2=0x6f838b,st=0xa79f90,
   face=(v,n,c)=>{chunk(v[0][0],v[0][2]);B.flat.poly(v,n,col(c))},V=(s,o,y)=>{const p=K.at(s,o);return[p[0],y,p[1]]},
   bar=(s0,y0,s1,y1,o,w,c=gr)=>{const l=hypot(s1-s0,y1-y0)||1,d=[-(y1-y0)/l*w/2,(s1-s0)/l*w/2],q=(s,y,k,z)=>V(s+d[0]*k,o+z,y+d[1]*k),n=[-K.t[1],0,K.t[0]];
     for(const z of[-1,1])face([q(s0,y0,-1,z*w/2),q(s1,y1,-1,z*w/2),q(s1,y1,1,z*w/2),q(s0,y0,1,z*w/2)],n.map(k=>k*z),c);face([q(s0,y0,1,-w/2),q(s1,y1,1,-w/2),q(s1,y1,1,w/2),q(s0,y0,1,w/2)],[0,1,0],c);face([q(s0,y0,-1,-w/2),q(s1,y1,-1,-w/2),q(s1,y1,-1,w/2),q(s0,y0,-1,w/2)],[0,-1,0],c)};
  const E0=[-2,...K.P,K.L+2];
  for(let i=1;i<E0.length;i++){const a=E0[i-1],b=E0[i],l=b-a;
    for(const[o0,o1]of[[-W,-.8],[.8,W]]){face([V(a,o0,Y),V(b,o0,Y),V(b,o1,Y),V(a,o1,Y)],[0,1,0],0x7c766c);face([V(a,o0,Y-1.1),V(b,o0,Y-1.1),V(b,o1,Y-1.1),V(a,o1,Y-1.1)],[0,-1,0],0x4b585e);for(const o of[o0,o1])face([V(a,o,Y-1.1),V(b,o,Y-1.1),V(b,o,Y+.1),V(a,o,Y+.1)],[-K.t[1]*(o==o0?-1:1),0,K.t[0]*(o==o0?-1:1)],gr);
      const m=(o0+o1)/2;for(const r of[-3.1,-1.7,1.7,3.1])face([V(a,m+r-.08,Y+.12),V(b,m+r-.08,Y+.12),V(b,m+r+.08,Y+.12),V(a,m+r+.08,Y+.12)],[0,1,0],0xb9bcbc)}
    if(l<24)continue;const n=6,h=j=>Y+(j==0||j==n?0:4.6+2.6*sin(j/n*PI));
    for(const o of[-W,-.8,.8,W])for(let j=0;j<n;j++){const s0=a+1+(l-2)*j/n,s1=a+1+(l-2)*(j+1)/n;bar(s0,h(j),s1,h(j+1),o,.62,gr2);if(j)bar(s0,Y,s0,h(j),o,.4);if(j>0&&j<n-1)j<n/2?bar(s0,h(j),s1,Y,o,.36):bar(s0,Y,s1,h(j+1),o,.36)}
    for(const[o0,o1]of[[-W,-.8],[.8,W]])for(let j=1;j<n;j++){const s=a+1+(l-2)*j/n,y=h(j);face([V(s-.25,o0,y),V(s+.25,o0,y),V(s+.25,o1,y),V(s-.25,o1,y)],[0,1,0],gr2);face([V(s-.25,o0,y-.4),V(s+.25,o0,y-.4),V(s+.25,o1,y-.4),V(s-.25,o1,y-.4)],[0,-1,0],gr)}}
  for(const s of K.P){const p=K.at(s),g=min(terr(...p),WL+1)-5,wet=dRiv(...p)<72;setP(p[0],0,p[1],K.ry);const top=Y-1.1,b=wet?g:terr(...p)-2;B.flat.box(0,b,0,W*2-1,top-b-1,3,st);for(const q of[-1,1])B.flat.geo(new T.CylinderGeometry(1.5,1.8,top-b-1,14),q*(W-.5),(top+b-1)/2,0,st);B.flat.box(0,top-1,0,W*2+2.4,1,3.9,0xbfb8a9);addCol(0,0,W*2+2,3.4,top);XF=null}
  // 양 끝: 돌벽 둑과 굴 어귀
  for(const[s,d]of[[-9,-1],[K.L+9,1]]){const p=K.at(s);setP(p[0],0,p[1],K.ry);const g=terr(...p)-3;B.flat.box(0,g,0,W*2+2,Y-g,14,st);for(const q of[-1,0,1])B.flat.box(q*W,Y,0,1.2,6.4,14,0x8f887a);B.flat.box(0,Y+6.2,0,W*2+2.4,1.2,14.4,0xa79f90);for(const q of[-1,1])B.flat.box(q*W/2,Y,d*5,W-1,6.2,.4,0x1c1f21);addCol(0,0,W*2+2,14,Y+7);XF=null}
}
// 전철: 양 끝 굴에서 나와 반대쪽 굴로 들어간다
const KRT=[];function krStep(dt,X,Z,hid){const K=KRB,v=!hid&&hypot(K.at(K.L/2)[0]-X,K.at(K.L/2)[1]-Z)<900;
  if(!KRT.length){if(!v)return;const g=new T.BoxGeometry(2.9,3.1,15.2),M=c=>new T.MeshLambertMaterial({color:c}),w=M(0xdfe3e6),k=M(0x1b2530),c1=M(0x1f4fa8),c2=M(0xd9482e);for(const[o,d,s,c]of[[-5.6,1,40,c1],[5.6,-1,300,c2]]){const C=[];for(let i=0;i<8;i++){const a=new T.Group(),b=new T.Mesh(g,w),f=new T.Mesh(new T.BoxGeometry(2.96,.95,13.6),k),l=new T.Mesh(new T.BoxGeometry(2.97,.34,15.2),c);f.position.y=.5;l.position.y=-.75;a.add(b,f,l);a.rotation.y=K.ry;scene.add(a);C.push(a)}KRT.push({o,d,s,C})}}
  for(const t of KRT){if(v)t.s=(t.s+dt*17)%(K.L+560);t.C.forEach((c,i)=>{const s=t.s-i*16,on=v&&s>-8&&s<K.L+8;c.visible=on;if(on){const p=K.at(t.d>0?s:K.L-s,t.o);c.position.set(p[0],K.y+1.95,p[1])}})}}
