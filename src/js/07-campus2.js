
/* ═════ 경희대, 서강대, 한양대, 명지대, 국립중앙박물관, 국회 ═════  (07-buildings.js의 블록이 이어진다)
   건물 자리와 길은 03d-campus-maps.js의 실제 배치를 따른다. 여기서는 이름난 건물의 생김새를 짓는다.
   W(k,x,z): 실제 미터 좌표(가운데에서 동쪽, 남쪽)를 게임 위치로 */
{const GS=0xdfe8f8,stn=0xada593,std=0x8f8878,stl=0xbab2a0,gls=0x8fa9b4,mscale={KH:.38,SG:.38,HY:.32,MJ:.42,MU:.5,AS:.5};
 // 바깥선을 ry 방향으로 두른 네모
 const obb=(e,ry)=>{const S=sin(ry),K=cos(ry);let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of e[5]){const u=p[0]*K-p[1]*S,v=p[0]*S+p[1]*K;a=min(a,u);b=max(b,u);c=min(c,v);d=max(d,v)}const u=(a+b)/2,v=(c+d)/2;return{x:e[1]+u*K+v*S,z:e[2]-u*S+v*K,ry,W:b-a,D:d-c}};
 // 긴 벽에 맞추되 바라보는 쪽(hint)에 가까운 방향
 const face=(e,hint)=>{let r=e[3].ry,b=9;for(let i=0;i<4;i++){const q=e[3].ry+i*PI/2,d=abs(ang(q-hint));if(d<b){b=d;r=q}}return obb(e,r)};
 const put=(o,y,fn)=>later(o.x,o.z,o.ry,y,fn),yF=o=>hgt(o.x+sin(o.ry)*(o.D/2+3),o.z+cos(o.ry)*(o.D/2+3));
 const sign=(o,y,t,h,z)=>{setP(o.x,y,o.z,o.ry);nameP(t,h,o.D/2+z,'#2a3038');XF=null};
 // 창을 줄지어 낸다
 const rowW=(w,x,z,y,rows,rh,n,ww,hh,ry=0,c=gls,fr=stl)=>sub(x,z,ry,()=>{for(let r=0;r<rows;r++)for(let i=0;i<n;i++){const a=(i+.5)/n*w-w/2;box(a,y+r*rh-.12,.02,ww+.3,hh+.24,.16,fr);B.glassB.wall(a,y+r*rh,.12,ww,hh,0,c);if(!touch)box(a,y+r*rh,.12,.07,hh,.06,0x5b6266)}});
 const steps=(w,z,h,n,c=0xb3ac9d)=>{for(let i=0;i<n;i++)box(0,-2,z+(n-1-i)*.7,w,2+h*(i+1)/n,.72,c)};
 const arch=(w,h,x,y,z,ry,c,k=1.25)=>{const P=[[-w/2,0],[w/2,0],[w/2,h]];for(let i=1;i<7;i++){const t=i/6;P.push([w/2*cos(t*PI/2)**.8,h+sin(t*PI/2)*w/2*k])}for(let i=1;i<7;i++){const t=1-i/6;P.push([-w/2*cos(t*PI/2)**.8,h+sin(t*PI/2)*w/2*k])}const S=sin(ry),K=cos(ry);B.flat.poly(P.map(p=>[x+p[0]*K+S*.14,y+p[1],z-p[0]*S+K*.14]),[S,0,K],col(c))};
 const cren=(x,y,z,w,d,c,s=.8)=>{const n=max(2,Math.round(w/1.7)),m=max(2,Math.round(d/1.7));for(const g of[-1,1]){for(let i=0;i<=n;i++)box(x-w/2+i*w/n,y,z+g*d/2,s,1,.5,c);for(let i=1;i<m;i++)box(x+g*w/2,y,z-d/2+i*d/m,.5,1,s,c)}};
 // 기둥과 박공이 있는 돌집
 const classic=(W,D,H,n,o={})=>{const c=o.c||stn,pw=o.pw||W*.44,cz=D/2+2.6,ch=H-1.6,wn=max(2,Math.round((W-pw)/2/2.6)),fl=max(2,Math.round((H-2)/3.4));box(0,-6,0,W+1.4,7,D+1.4,std);B.gr.box(0,1,0,W,H-1,D,GS,0,3.2);box(0,H-.3,0,W+1.2,.7,D+1.2,stl);box(0,H+.4,0,W-.4,1,D-.4,c);box(0,H+1.4,0,W+.3,.25,D+.3,stl);
  for(const s of[-1,1]){rowW((W-pw)/2-.6,s*(W+pw)/4,D/2,2,fl,(H-2)/fl,wn,1.2,2);rowW(D-1,s*W/2,0,2,fl,(H-2)/fl,max(2,Math.round(D/3)),1.2,2,s*PI/2)}rowW(W-1,0,-D/2,2,fl,(H-2)/fl,Math.round(W/2.8),1.2,2,PI);
  steps(pw+3,D/2+4.7,1,4);box(0,-3,D/2+2,pw+2.4,4,5.2,std);for(let i=0;i<n;i++){const x=(i/(n-1)-.5)*(pw-1.4);box(x,1,cz+1,1.5,.4,1.5,stl);cyl(.52,.62,ch-1.2,x,1.4,cz+1,stl,'flat',14);box(x,ch+.05,cz+1,1.25,.3,1.25,stl);if(!touch)for(const a of[-1,1])for(const b of[-1,1])box(x+a*.45,ch-.6,cz+1+b*.45,.34,.7,.34,stl);box(x,ch+.35,cz+1,1.6,.35,1.6,stl)}
  box(0,H-.9,D/2+2,pw+1.2,1.7,5,c);box(0,H+.8,D/2+2,pw+2,.35,5.8,stl);if(!o.flat){side([[-pw/2-.9,H+1.1],[0,H+1.1+pw*.19],[pw/2+.9,H+1.1]],5.4,c,0,0,D/2+2);for(const s of[-1,1])beam(s*(pw/2+1.2),H+1.1,0,H+1.4+pw*.19,.4,5.9,stl,D/2+2);
   if(o.rel){cyl(1.1,1.1,.2,0,H+1.6,D/2+4.75,0xb5ae9c);for(let i=-4;i<5;i++)if(i)B.flat.geo(SPH,i*pw*.085,H+2.1+(4-abs(i))*.22*pw/16,D/2+4.8,0xb5ae9c,.42,.75-.05*abs(i),.3)}}
  for(let i=0;i<3;i++){const x=(i-1)*pw*.27;box(x,1,D/2+.12,2.6,H*.42,.3,stl);box(x,1,D/2+.3,2,H*.38,.1,0x5a4030);B.neon.wall(x,1+H*.22,D/2+.37,1.7,H*.13,0,0xffe2b0)}
  B.glow.flat(0,1.06,D/2+2.6,pw,5,0xffe6b8);addCol(0,0,W+1.2,D+1.2,H+1);addCol(0,D/2+1.4,pw+1,2.4,2)};
 const water=(s,A)=>{const P=[];for(let i=0;i<A.length;i+=2)P.push([s.ux(A[i]),s.uz(A[i+1])]);const y=max(...P.map(p=>hgt(...p)))+.12,V=P.map(p=>new T.Vector2(...p));for(const t of T.ShapeUtils.triangulateShape(V,[]))B.paint.poly(t.map(i=>[P[i][0],y,P[i][1]]),[0,1,0],col(0x2f5f6a));P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l>.3)box((p[0]+q[0])/2,y-1.2,(p[1]+q[1])/2,l+.3,1.45,.7,0x8f897b,-atan2(q[1]-p[1],q[0]-p[0]))})};
 const pitch=(g,A,f)=>{const P=[];for(let i=0;i<A.length;i+=2)P.push([A[i],A[i+1]]);let b=0,L=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l>L){L=l;b=i}});g.fillStyle=f;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();
  const p=P[b],q=P[(b+1)%P.length],a=atan2(q[1]-p[1],q[0]-p[0]),cx=P.reduce((s,p)=>s+p[0],0)/P.length,cy=P.reduce((s,p)=>s+p[1],0)/P.length;let w=0;for(const r of P)w=max(w,abs(-(r[0]-cx)*sin(a)+(r[1]-cy)*cos(a)));g.save();g.translate(cx,cy);g.rotate(a);const l=L*.44,h=w*.84;g.strokeStyle='#e8ece6';g.lineWidth=2;g.strokeRect(-l,-h,l*2,h*2);g.beginPath();g.moveTo(0,-h);g.lineTo(0,h);g.stroke();g.beginPath();g.arc(0,0,h*.3,0,7);g.stroke();for(const s of[-1,1])g.strokeRect(s>0?l-h*.45:-l,-h*.55,h*.45,h*1.1);g.restore()};
 const SOC='#3f6d3a';
 // 학교 안 차도: 아스팔트, 연석, 가운데 노란 점선, 과속방지턱. 점마다 너비가 다르다
 // 끊긴 길을 잇는 연결로 (캠퍼스 가운데에서 잰 게임 좌표)
 const CLK={HY:'-3,74 -18,88 -28,98 -31,101|-58,-91 -61,-88|86,-27 91,-22 95,-19|58,-53 61,-50|120,-5 105,-20 104,-21|0,-53 15,-68 17,-70',AS:'98,3 123,28 127,33 133,37'};
 const cRoads=(s,V)=>{const lk=(CLK[s.k]||'').split('|').filter(Boolean).map(t=>{const q=t.split(' ').map(v=>v.split(',').map(Number)),o=[];q.forEach((a,i)=>{const b=q[i+1];if(!b)return o.push([s.ox+a[0],s.oz+a[1],1.9]);const n=max(1,Math.round(hypot(b[0]-a[0],b[1]-a[1])/1.5));for(let j=0;j<n;j++)o.push([s.ox+lerp(a[0],b[0],j/n),s.oz+lerp(a[1],b[1],j/n),1.9])});return o}).concat((s.k=='MU'?[[[-172,1072],[-168,1050],[-170,1018],[-183,992],[-189,965],[-189,934]]]:[]).map(q=>/* 박물관: 서빙고로에서 서쪽 마당을 지나 전시동 앞까지 들어가는 찻길 */spline(q,1.5)[0].map(p=>[p[0],p[1],2.5]))),R=(V||[]).map(l=>{const p=[];for(let i=0;i<l.length;i+=3)p.push([s.ux(l[i]),s.uz(l[i+1]),l[i+2]*.3]);return p}).concat(lk).map(p=>{
   // 경계에서 끊긴 길은 가까운 큰길까지 잇는다
   for(const end of[0,1]){const q=end?p[p.length-1]:p[0];if(abs(s.d(q[0],q[1]))>7)continue;const r=nearRoad(q[0],q[1],e=>!e.br&&!e.el);if(r.d>r.e.hw+46)continue;const t=at(r.e,r.s),l=hypot(t.x-q[0],t.z-q[1])||1,dx=(t.x-q[0])/l,dz=(t.z-q[1])/l,o=p[end?p.length-2:1],b=[];if((q[0]-o[0])*dx+(q[1]-o[1])*dz<-.3*hypot(q[0]-o[0],q[1]-o[1]))continue;let ok=0;for(let v=1.5;v<l;v+=1.5){const x=q[0]+dx*v,z=q[1]+dz*v,k=gi(x,z);b.push([x,z,2.5]);if(GK[k]==2){ok=1;break}if(occ[k]==2||occ[k]==3&&v>6)break}if(ok)end?p.push(...b):p.unshift(...b.reverse())}return p}).map(p=>p.map((q,i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[...q,(b[0]-a[0])/l,(b[1]-a[1])/l]})).flatMap(p=>{/* 개천에 잠기는 토막은 뺀다 */const o=[[]];for(const q of p)inRiver(q[0],q[1])&&hgt(q[0],q[1])<1.6?o[o.length-1].length&&o.push([]):o[o.length-1].push(q);return o.filter(g=>g.length>3)});
  const onO=(x,z,me,m)=>R.some(p=>p!==me&&p.some(q=>abs(q[0]-x)<4&&abs(q[1]-z)<4&&hypot(q[0]-x,q[1]-z)<q[2]-m)),H=(x,z)=>hgt(x,z)+(GK[gi(x,z)]?.21:s.k=='MU'?.2:.13);CRD.push(...R);for(const p of R)rdw(p.map(q=>[q[0],q[1],q[2]]),s.k);
  for(const p of R){for(const q of p)for(let a=-q[2]-.4;a<=q[2]+.4;a+=.8){const k=gi(q[0]-q[4]*a,q[1]+q[3]*a);if(occ[k]!=1)occ[k]=3}
   for(let i0=0;i0<p.length-1;i0+=14){const L=p.slice(i0,i0+15),[X,Z]=L[0];later(X,Z,0,0,()=>{const pt=(q,o,y=0)=>{const x=q[0]-q[4]*o,z=q[1]+q[3]*o;return[x-X,H(x,z)+y,z-Z]},k=col(0x4d5054),yl=col(0xd9b23a);for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],n=i0+i;
     // 가로로 네 조각: 비탈에서도 땅에 붙는다
     if(solid((a[0]+b[0])/2,(a[1]+b[1])/2,H(a[0],a[1])+.5))continue;for(let c=0;c<4;c++){const u=c/2-1,v=u+.5;B.flat.poly([pt(a,a[2]*u),pt(a,a[2]*v),pt(b,b[2]*v),pt(b,b[2]*u)],[0,1,0],k)}
     for(const g of[-1,1]){const m=[(a[0]+b[0])/2-a[4]*g*a[2],(a[1]+b[1])/2+a[3]*g*a[2]];if(onO(m[0],m[1],p,-.15)||s.k=='SG'&&sgIn(m[0]-s.ux(106),m[1]-s.uz(242)))continue;const A=pt(a,g*a[2],.1),E=pt(b,g*b[2],.1),A2=pt(a,g*(a[2]+.3),.1),E2=pt(b,g*(b[2]+.3),.1),dn=q=>[q[0],q[1]-.3,q[2]],c=col(0xb4b0a6);B.flat.poly([A,A2,E2,E],[0,1,0],c);B.flat.poly([A,E,dn(E),dn(A)],[a[4]*g,0,-a[3]*g],c);B.flat.poly([A2,E2,dn(E2),dn(A2)],[-a[4]*g,0,a[3]*g],c)}
     if(min(a[2],b[2])>1.9&&n%2==0&&!onO(a[0],a[1],p,0))B.flat.poly([pt(a,-.07,.02),pt(a,.07,.02),pt(b,.07,.02),pt(b,-.07,.02)],[0,1,0],yl);
     if(n%34==17&&a[2]>1.5&&!onO(a[0],a[1],p,-2))for(let c=0;c<6;c++){const w=a[2]*2/6,o=-a[2]+c*w,q=[a[0]+a[3]*.55,a[1]+a[4]*.55,0,a[3],a[4]];B.flat.poly([pt(a,o,.05),pt(a,o+w,.05),pt(q,o+w,.05),pt(q,o,.05)],[0,1,0],c%2?yl:col(0xdfe1e0))}}})}}};
 // 캠퍼스 하나를 세운다. f: 특별한 건물(표식 -> 짓는 함수)
 const site=(k,o,f)=>{const s=SITE[k],m=s.m,cut=(x,z)=>{if(dRiv(x,z)<67)return 1;const r=nearRoad(x,z);return r.d<r.e.hw+r.e.sw+.6},W=(x,z)=>{const r=m.r*PI/180;return[s.ox+(x*cos(r)+z*sin(r))*mscale[k],s.oz+(-x*sin(r)+z*cos(r))*mscale[k]]};
  const Q=campus({UX:s.ux,UZ:s.uz,UIX:s.ix,UIZ:s.iz,CW:m.W,CH:m.H,CO:0,SG:m.G,BD:m.B,SP:'1234',tag:1,DM:[],GOAL:{},IN:{},x0:s.b[0],x1:s.b[1],z0:s.b[2],z1:s.b[3],cut,draw:g=>m.Q.forEach((q,i)=>pitch(g,q,(o.pf||[])[i]||SOC))}),A={};for(const n in m.A)A[n]=[s.ux(m.A[n][0]),s.uz(m.A[n][1])];
  cRoads(s,m.V);for(const e of Q.SPB)f[e[0]]&&f[e[0]](e,Q);
  for(const w of m.w)later(s.ux(w[0]),s.uz(w[1]),0,0,()=>{const X=XF;XF=null;water(s,w);XF=X});
  for(let i=0;i<m.T.length;i+=2){const x=s.ux(m.T[i]),z=s.uz(m.T[i+1]);if(occ[gi(x,z)]==4&&!(touch&&i%4)&&!(o.no&&o.no(x-s.ox,z-s.oz))&&!(o.clr||[]).some(([p,r])=>hypot(A[p][0]-x,A[p][1]-z)<r))tree(x,z,R1(.95,1.6),(o.tr||[0,1,2,0,3])[i/2%5],i%4==0)}
  for(let x=s.b[0]+25;x<s.b[1];x+=50)for(let z=s.b[2]+25;z<s.b[3];z+=50)if(s.d(x,z)<20)later(x,z,0,8,Q.lay);
  for(const[n,p]of o.lm)LMK.push([n,...A[p]]);for(const[p,a,b,n]of o.cr||[])CROWD.push({x:A[p][0],z:A[p][1],s:0,c:1,a,b,n});
  if(o.gate){const[n,p]=o.gate,[x,z]=A[p];let ry=o.gate[2];if(ry==null){const r=nearRoad(x,z,e=>!e.br&&!e.el),q=at(r.e,r.s);ry=atan2(q.x-x,q.z-z)}FRT.push([n,x,z,o.gate[3]||16,4,ry,hgt(x,z)])}return{A,W,Q,s}};

 // ── 경희대학교 ── 등용문에서 교시탑 로터리를 지나 본관까지, 돌로 지은 고딕 건물들
 {const gc=0xb4ad9d,gd2=0x8b867a,sl=0x5a6066,K0=()=>{};
  const tower=(x,z,w,h,c=gc,sp=0)=>{B.gr.box(x,-4,z,w,h+4,w,GS,0,3.2);for(let y=6;y<h;y+=5)box(x,y,z,w+.4,.3,w+.4,stl);for(let i=0;i<4;i++){const a=i*PI/2;for(let y=4;y<h-3;y+=5)for(const q of[-.24,.24])arch(w*.24,2,x+sin(a)*(w/2+.06)+cos(a)*q*w,y,z+cos(a)*(w/2+.06)-sin(a)*q*w,a,0x33424c)}box(x,h,z,w+.8,.5,w+.8,stl);cren(x,h+.5,z,w,w,gc);for(const a of[-1,1])for(const b of[-1,1]){box(x+a*w/2,h-3,z+b*w/2,1.1,5.4,1.1,stl);spire(x+a*w/2,h+2.4,z+b*w/2,.9,2.8,stl)}if(sp)spire(x,h+.4,z,w*.52,sp,sl,8)};
  const G=site('KH',{clr:[['gate',15],['obel',10],['main',17],['peace',15],['lib',13],['crown',13],['amph',22]],pf:['#b39a6c'],lm:[['경희대학교','obel'],['경희대 본관','main'],['평화의전당','peace'],['경희대 중앙도서관','lib'],['경희대 노천극장','amph'],['경희대 크라운관','crown']],gate:['경희대학교','gate',0,30],cr:[['obel',14,14,14],['main',16,8,12],['lib',12,8,10],['peace',12,8,8],['field',18,16,10]]},{
   1:e=>{const o=face(e,.24),Y=yF(o);put(o,Y,()=>classic(min(o.W,37),min(o.D,15),12.5,8,{pw:17,rel:1}));o.D=min(o.D,15);sign(o,Y,'경희대학교 본관',11.9,5);setP(o.x,Y,o.z,o.ry);door('uni',0,o.D/2+6);XF=null},
   // 평화의전당: 쌍탑과 장미창, 높은 박공, 벽마다 버팀벽
   2:e=>{const o=face(e,0),Y=yF(o),w=min(o.W,34),d=min(o.D,38);put(o,Y,()=>{const H=19;box(0,-7,0,w+4,8,d+3,std);B.gr.box(0,1,-1,w-8,H,d-4,GS,0,3.2);side([[-(w-8)/2-.8,H+.8],[0,H+9.5],[(w-8)/2+.8,H+.8]],d-3,sl,0,0,-1);side([[-(w-8)/2,H+.8],[0,H+9],[(w-8)/2,H+.8]],.8,gc,0,0,d/2-2.6);
     for(const s of[-1,1]){B.gr.box(s*(w/2-2.6),1,-2,5,H*.55,d-8,GS,0,3.2);for(let i=0;i<7;i++){const z=-d/2+5+i*(d-12)/6;box(s*(w/2-.2),-2,z,1.3,H*.62+2,1.2,stl);beam(s*(w/2-.2),H*.6,s*(w/2-4),H*.92,.8,.9,stl,z);spire(s*(w/2-.2),H*.62,z,.8,2.6,stl);if(i<6)arch(2.4,5,s*(w/2+.02),2.6,z+(d-12)/12,s*PI/2,0x3b4c58)}tower(s*(w/2-4),d/2-3,8,30,gc,9)}
     const z=d/2-2.1;cyl(4.2,4.2,.1,0,0,0,gc);sub(0,z,0,()=>{B.flat.geo(new T.CylinderGeometry(4.3,4.3,.5,28).rotateX(PI/2),0,H-1.6,0,stl);B.neon.geo(new T.CylinderGeometry(3.7,3.7,.56,28).rotateX(PI/2),0,H-1.6,0,0x6f86c0);for(let i=0;i<8;i++){const a=i*PI/8;beam(cos(a)*-3.8,H-1.6-sin(a)*3.8,cos(a)*3.8,H-1.6+sin(a)*3.8,.22,.1,stl,.32)}B.flat.geo(new T.CylinderGeometry(1,1,.7,16).rotateX(PI/2),0,H-1.6,0,stl)});
     for(let i=-1;i<2;i++){const h=i?4.2:5.6;box(i*4.6,1,d/2-1.7,3.8,h+3,1.2,stl);arch(3,h-1,i*4.6,1,d/2-1.05,0,0x4a3626);arch(2.2,h-1.8,i*4.6,1.2,d/2-1,0,0xb98a48)}steps(24,d/2+.5,1.2,6);B.glow.flat(0,.3,d/2+5,30,10,0xffe2b0);addCol(0,-1,w,d-2,30)});sign(o,Y,'평화의전당',8.2,-.2);setP(o.x,Y,o.z,o.ry);door('uni',0,o.D/2+5);XF=null},
   // 중앙도서관: 가운데 높은 탑
   3:e=>{const o=face(e,.1),Y=yF(o),w=min(o.W,42),d=min(o.D,24);put(o,Y,()=>{const H=13;box(0,-7,0,w+2,8,d+2,std);B.gr.box(0,1,0,w,H-1,d,GS,0,3.2);cren(0,H,0,w,d,stl);for(const s of[-1,1]){tower(s*(w/2-2.4),d/2-2,5,16);const n=5,L=w/2-8.6;for(let i=0;i<n;i++){const x=s*(5+L*(i+.5)/n);for(const y of[2.2,7.4])arch(1.6,2.7,x,y,d/2+.05,0,0x33424c);box(x+s*L/n/2,0,d/2+.4,.7,H,1,stl)}for(let i=0;i<5;i++)for(const y of[2.2,7.4])arch(1.6,2.7,s*(w/2+.05),y,-d/2+2+i*(d-7)/4,s*PI/2,0x33424c)}for(let i=0;i<12;i++)for(const y of[2.2,7.4])arch(1.6,2.7,(i-5.5)*(w-4)/12,y,-d/2-.05,PI,0x33424c);tower(0,d/2-1.6,9,27,gc,0);arch(4.6,3.8,0,1,d/2+3.02,0,stl);arch(3.6,3.3,0,1,d/2+3.06,0,0x4a3626);steps(12,d/2+3.8,1,4);B.glow.flat(0,.3,d/2+7,16,8,0xffe2b0);addCol(0,0,w,d,14);addCol(0,d/2,9,6,27)});sign(o,Y,'경희대 중앙도서관',8,3.3);setP(o.x,Y,o.z,o.ry);door('lib',0,o.D/2+6);XF=null},
   // 크라운관: 하얀 왕관
   4:e=>{const o=face(e,-PI/2),Y=yF(o);put(o,Y,()=>{const r=min(o.W,o.D)*.36,N=16,wh=0xd2cfc6,H=12;cyl(r+1.2,r+1.6,6,0,-5,0,std,'flat',32);cyl(r-1,r-1,H,0,1,0,0x86a2ae,'glassB',32);for(let i=0;i<N;i++){const a=i/N*6.2832,b=(i+1)/N*6.2832,m=(a+b)/2,p=(t,q,y)=>[sin(t)*q,y,cos(t)*q],k=col(wh),R0=r,R1_=r+2.6;B.flat.poly([p(a,R0,1),p(a+.05,R0,1),p(m,R1_+.2,H+5),p(a,R1_-.5,H-1)],p(m,1,0),k);B.flat.poly([p(b-.05,R0,1),p(b,R0,1),p(b,R1_-.5,H-1),p(m,R1_+.2,H+5)],p(m,1,0),k);B.flat.poly([p(a,R1_-.5,H-1),p(m,R1_+.2,H+5),p(m,R1_-.6,H+5),p(a,R1_-1.2,H-1)],p(m,-1,.4),k);B.flat.geo(SPH,...p(m,R1_,H+5.4),0xe2dfd6,.55,.55,.55);box(...p(a,R0+.2,0),.5,H*.6,.7,wh,a)}cyl(r+1,r+1,.7,0,H*.52,0,wh,'flat',32);dome(r-.6,0,H+.6,0,0xb9b6ac,.28);steps(12,r+1.6,1.4,7);box(0,1,r-.4,5,3.4,1,0x4b4038);B.neon.wall(0,1.2,r+.14,4.4,2.8,0,0xffe2b0);addCol(0,0,r*1.8,r*1.8,16)});sign(o,Y,'크라운관',5.4,-1)}});
  const{A,W}=G;
  // 등용문: 거친 돌로 쌓은 큰 무지개문과 작은 문, 여장 얹은 탑
  {const[x,z]=A.gate,y=hgt(x,z);later(x,z,0,y,()=>{const T1=(x,w,h)=>{B.gr.box(x,-3,0,w,h+3,w,0xe6e6ea,0,3.2);box(x,h,0,w+.6,.4,w+.6,stl);cren(x,h+.4,0,w,w,0xaaa598)};T1(-7.4,3,11);T1(7.4,3,11);T1(13.6,2,6.4);archK(12,2.2,9.6,[[0,4.6,3.4]]);sub(10.8,0,0,()=>archK(4,1.6,5,[[0,1.5,2]]));cren(0,9.6,0,12,2,0xaaa598);addCol(-7.4,0,3,3,11);addCol(7.4,0,3,3,11);addCol(13.6,0,2,2,6);box(0,8.2,1.2,6.4,1.1,.12,0x3c3a35);for(const s of[-1,1])B.neon.box(s*7.4,4,1.7,.4,.9,.4,0xffdca0);B.gr.box(-17,-3,0,16,4.6,.9,0xe6e6ea,0,3.2);addCol(-17,0,16,1,2)});setP(x,y,z,0);nameP('경희대학교',8.35,1.34,'#3c3a35');XF=null}
  // 교시탑: 로터리 가운데 흰 탑과 푸른 지구
  {const[x,z]=A.obel;later(x,z,0,hgt(x,z),()=>{cyl(5,5.2,.7,0,-.2,0,std,'flat',28);cyl(4.2,4.2,.3,0,.5,0,0x4f7a38,'flat',28);for(let i=0;i<14;i++){const a=i/14*6.28;B.flat.geo(SPH,cos(a)*3.6,1,sin(a)*3.6,[0xc44a50,0xd8b04a,0xc77fa0][i%3],.45,.35,.45)}box(0,.6,0,3,1.4,3,stn);for(const s of[-1,1])side([[s*.35,2],[s*1.2,2],[s*.5,13],[s*.12,13]],1,0xd2cfc6);B.paint.geo(SPH,0,14,0,0x3f78ae,1.25,1.25,1.25);B.flat.geo(new T.TorusGeometry(1.45,.09,6,28).rotateX(1.2),0,14,0,0xd8b45a);addCol(0,0,3.4,3.4,13)});CROWD.push({x:x+9,z,s:0,c:1,a:3,b:6,n:4})}
  // 본관 앞 분수
  {const[x,z]=W(-10,-22);later(x,z,0,hgt(x,z),()=>{const y=.2;cyl(7,7.2,.9,0,-.3,0,stl,'flat',32);cyl(6.5,6.5,.1,0,.55,0,0x3a6f80,'paint',32);cyl(.5,.8,2,0,.4,0,stl);cyl(2.4,1,.5,0,2.2,0,stl,'flat',20);for(let i=0;i<10;i++){const a=i/10*6.28;B.glassB.geo(SPH,cos(a)*2.6,1.7,sin(a)*2.6,0xd6e8ee,.14,1,.14)}B.glassB.geo(SPH,0,3.7,0,0xd6e8ee,.3,1.3,.3);addCol(0,0,12,12,1.4)})}
  // 노천극장: 반원 돌계단과 무대
  {const[x,z]=A.amph;later(x,z,0,hgt(x,z),()=>{for(let r=0;r<7;r++){const R=9+r*1.7,n=18;for(let i=0;i<n;i++){const a=PI*(.08+.84*(i+.5)/n);box(cos(a)*R,-3,-sin(a)*R+4,R*.155+.2,3.3+r*.55,1.75,r%2?0xb0a999:0xa49d8d,a-PI/2)}}box(0,-3,9,18,3.9,6,0x97907f);for(const s of[-1,0,1]){B.gr.box(s*6.6,.9,11.4,1.6,7,1.4,0xe6e6ea,0,3.2)}box(0,7.6,11.4,16,.9,1.8,stn);addCol(0,11.4,15,1.6,8)})}
 }

 // ── 서강대학교 ── 노고산 자락, 알바트로스탑이 선 정문과 김중업이 지은 본관
 {const G=site('SG',{clr:[['gate',12],['alba',11],['main',7],['lib',8]],pf:[SOC,'#3a6a86','#a2583c'],tr:[0,1,1,2,3],lm:[['서강대학교','alba'],['서강대 본관','main'],['서강대 로욜라도서관','lib'],['서강대 청년광장','yard']],gate:['서강대학교','gate'],cr:[['yard',12,6,14],['main',5,12,10],['lib',12,6,10],['field',12,8,10],['gonz',7,4,6]]},{
   // 본관: 흰 콘크리트 격자 차양이 벽 앞으로 튀어나온 긴 4층 건물
   1:e=>{const o=face(e,-PI/2-.1),Y=yF(o);o.D=min(o.D,12);const w=min(o.W,30),d=o.D;put(o,Y,()=>{const H=13.6,c=0xcfcabd;box(0,-6,0,w+.6,6.6,d+.6,std);B.brick.box(0,.6,0,w,H-.6,d,0x9a5f48,0,12);for(const s of[-1,1]){const z=s*d/2,ry=s>0?0:PI;B.glassB.wall(0,1,z+s*.06,w-1,H-1.6,ry,0x8aa3ae,[[0,0],[5,0],[5,1.2],[0,1.2]]);for(let f=0;f<5;f++)box(0,.8+f*3.2,z+s*.9,w,.28,1.8,c);const n=Math.round(w/1.9);for(let i=0;i<=n;i++)box(-w/2+i*w/n,.6,z+s*.95,.2,H-.6,1.7,c);if(!touch)for(let f=0;f<4;f++)for(let i=0;i<n;i++)if((i+f)%3==0)box(-w/2+(i+.5)*w/n,1.1+f*3.2,z+s*1.6,w/n,1,.1,[0xb9b4a6,0xa85f45,0xc7a55a][(i+f*2)%3])}box(0,H,0,w+1.4,.5,d+4,c);box(-w*.25,H+.5,0,6,3,5,c);box(0,0,d/2+3,9,.3,5,std);for(const s of[-1,1])box(s*3.6,0,d/2+4.6,.4,3.4,.4,c);box(0,3.4,d/2+3,9,.4,5,c);B.neon.wall(0,.4,d/2+.12,5,2.6,0,0xffeccb);addCol(0,0,w+.4,d+3.4,H)});sign(o,Y,'서강대학교 본관',3.6,5.6);setP(o.x,Y,o.z,o.ry);door('uni',0,o.D/2+7);XF=null},
   // 성이냐시오관: 부채꼴로 솟은 붉은 벽돌 성당과 십자가 탑
   2:e=>{const o=face(e,PI),Y=yF(o),w=min(o.W,22),d=min(o.D,22);put(o,Y,()=>{const c=0x9a5a44;box(0,-6,0,w+1,6.4,d+1,std);for(let i=0;i<7;i++){const x=(i-3)*w/7;B.brick.box(x,0,-abs(i-3)*.5,w/7+.05,9+(3-abs(i-3))*2.4,d-abs(i-3)*1.4,c,0,12);B.neon.wall(x+w/14-.2,1.5,d/2-abs(i-3)*1.2+.06,.26,7,0,0xd89a4a)}box(0,.2,d/2+1.6,w*.5,3.4,3,0xb9b2a2);B.neon.wall(0,.5,d/2+3.15,5,2.4,0,0xffe2b0);B.brick.box(-w/2-2,0,d/2-2,3,24,3,c,0,12);box(-w/2-2,24,d/2-2,.4,5,.4,0xd9dde0);box(-w/2-2,26.6,d/2-2,2.4,.4,.4,0xd9dde0);addCol(0,0,w,d,14);addCol(-w/2-2,d/2-2,3,3,24)});sign(o,Y,'성이냐시오관',4.1,3.3)}});
  const{A}=G;
  // 알바트로스탑: 두 날개를 세운 흰 탑
  {const[x,z]=A.alba;later(x,z,PI/2,hgt(x,z),()=>{cyl(5,5.3,.8,0,-.2,0,std,'flat',28);cyl(4.4,4.4,.12,0,.6,0,0x4f7a38,'flat',28);box(0,.5,0,3.4,1.5,2.4,0x77736a);for(const s of[-1,1])side([[s*.25,2],[s*1.5,2],[s*1.15,8],[s*2.6,15.5],[s*.5,11.5],[s*.18,6]],.9,0xcfccc3);B.flat.geo(SPH,0,12.6,0,0xb08a3c,.55,.55,.55);addCol(0,0,3.6,3,14)})}
  sogangGate(A.alba);
 }

 // ── 한양대학교 ── 지하철역에서 이어지는 애지문, 사자상, 돌기둥 본관
 {const G=site('HY',{clr:[['gate',14],['lion',15],['hist',12],['amph',17],['lib',8]],lm:[['한양대학교','lion'],['한양대 신본관','main'],['한양대 백남학술정보관','lib'],['한양대 노천극장','amph'],['한양대학교병원','hosp']],gate:['한양대학교','gate'],cr:[['gate',7,6,12],['lion',10,8,14],['lib',9,8,8],['field',10,10,8],['hosp',10,8,8]]},{
   1:e=>{const o=face(e,-1.2),Y=yF(o),w=min(o.W,24),d=min(o.D,11);o.D=d;put(o,Y,()=>classic(w,d,10.5,6,{c:0xb3ad9f,pw:13}));sign(o,Y,'역사관',9.9,5);setP(o.x,Y,o.z,o.ry);door('uni',0,d/2+6);XF=null},
   // 애지문: 철골과 유리로 된 역 출입문
   2:e=>{const o=face(e,PI/2),Y=yF(o);put(o,Y,()=>{for(const s of[-1,1])for(let i=0;i<4;i++){const z=-6+i*4;beam(s*6,0,s*4.6,6.4,.24,.24,0x6f7a82,z);beam(s*4.6,6.4,0,8.2,.24,.24,0x6f7a82,z);addCol(s*5.8,z,.7,.7,6)}for(const s of[-1,1])sub(0,0,0,()=>B.glassB.poly([[s*4.8,6.5,-7],[s*4.8,6.5,7],[0,8.4,7],[0,8.4,-7]],[s*.3,1,0],col(0xa9c8d4)));box(0,6,7.1,10,1.3,.3,0x1d5a94);B.glow.flat(0,.2,0,10,14,0xdff0ff)});setP(o.x,Y,o.z,o.ry);nameP('한양대학교 애지문',6.2,7.35,'#ffffff');XF=null}});
  const{A,W}=G;
  // 신본관 앞에 늘어선 높은 돌기둥
  {const e=[...SITE.HY.m.B].find(b=>b[3]=='신본관'),s=SITE.HY,P=[];for(let i=0;i<e[4].length;i+=2)P.push([s.ux(e[4][i]),s.uz(e[4][i+1])]);let b=null,[lx,lz]=A.lion;P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]),m=[(p[0]+q[0])/2,(p[1]+q[1])/2],v=l-hypot(m[0]-lx,m[1]-lz)*.6;if(l>8&&(!b||v>b.v))b={v,l,x:m[0],z:m[1],a:atan2(q[1]-p[1],q[0]-p[0])}});let ry=-b.a;if(sin(ry)*(lx-b.x)+cos(ry)*(lz-b.z)<0)ry+=PI;const x=b.x+sin(ry)*2.4,z=b.z+cos(ry)*2.4,y=hgt(x,z);later(x,z,ry,y,()=>{const w=min(b.l,20),n=8;box(0,-3,.4,w+2,3.5,5,std);steps(w,3.2,.5,3);for(let i=0;i<n;i++){const x=(i/(n-1)-.5)*(w-1.4);box(x,.5,1.4,1.5,.5,1.5,stl);cyl(.5,.6,14.6,x,1,1.4,stl,'flat',14);box(x,15.6,1.4,1.5,.5,1.5,stl);addCol(x,1.4,1.2,1.2,15)}box(0,16.1,.4,w+1.4,2,4.4,stn);box(0,18.1,.4,w+2,.4,5,stl);B.glow.flat(0,.6,.6,w,4,0xffe6b8)});setP(x,y,z,ry);nameP('한양대학교',16.6,2.75,'#1d4a7c');door('uni',0,6);XF=null}
  // 사자상: 화강암 받침 위에 앉은 청동 사자
  {const[x,z]=A.lion,r=nearRoad(x,z),q=at(r.e,r.s),ry=atan2(q.x-x,q.z-z),y=hgt(x,z);later(x,z,ry,y,()=>{const c=0x6b5a3a,d=0x544529;box(0,-2,0,5.4,2.4,7.4,std);box(0,.4,0,3.8,3,5.8,stn);box(0,3.4,0,4.2,.3,6.2,stl);B.paint.geo(SPH,0,5.2,-1.1,c,1.05,1.4,1.5);B.paint.geo(SPH,0,6,.6,c,.95,1.7,.95);B.paint.geo(SPH,0,7.6,.9,d,1.3,1.35,1.05);B.paint.geo(SPH,0,7.8,1.6,c,.78,.8,.7);B.paint.geo(SPH,0,7.45,2.2,c,.42,.36,.4);for(const s of[-1,1]){B.paint.box(s*.55,3.7,1.4,.5,2.4,.55,c);B.paint.box(s*.55,3.7,1.8,.56,.4,.9,c);B.paint.geo(SPH,s*.95,4.4,-1,c,.5,.85,1.1);B.paint.geo(SPH,s*.62,8.6,1.2,d,.24,.28,.16);B.flat.geo(SPH,s*.3,8,2.2,0x1a1612,.1,.1,.08)}addCol(0,0,4,6,8)});setP(x,y,z,ry);nameP('사랑의 실천',1.5,2.95,'#2a3038');XF=null}
  {const[x,z]=A.amph;later(x,z,PI*.9,hgt(x,z),()=>{for(let r=0;r<6;r++){const R=7+r*1.5,n=16;for(let i=0;i<n;i++){const a=PI*(.05+.9*(i+.5)/n);box(cos(a)*R,-3,-sin(a)*R+3,R*.18+.2,3.3+r*.5,1.55,r%2?0xb0a999:0xa49d8d,a-PI/2)}}box(0,-3,7,14,3.8,5,0x97907f);for(let i=-2;i<3;i++)cyl(.35,.4,6,i*3,.8,9,stl,'flat',12);box(0,6.8,9,14,.8,1.6,stl)})}
 }

 // ── 국립중앙박물관 ── 긴 화강암 벽 두 덩이를 한 지붕이 잇고, 가운데 열린마당 너머로 남산이 보인다. 앞에는 거울못과 청자정
 {const s_mu=[-236,74,806,1082],inAs2=(x,z)=>[[5,0],[-5,0],[0,5],[0,-5]].some(([a,b])=>occ[gi(x+a,z+b)]!=4);const G=site('MU',{no:(x,z)=>x>-52&&x<6&&z<60,tr:[1,0,1,2,1],lm:[['국립중앙박물관','plaza'],['국립한글박물관','han'],['거울못','pond']],gate:['국립중앙박물관','gate',null,24],cr:[['plaza',18,8,16],['stone',9,6,8],['gate',8,6,8],['pond',2,2,0]]},{
   1:()=>{},
   // 한글박물관: 은빛 띠를 층층이 쌓은 모양
   2:e=>{const o=face(e,0),Y=yF(o);put(o,Y,()=>{const w=o.W*.86,d=o.D*.86;for(let i=0;i<3;i++){const k=.86+i*.07,y=i*4.2;B.glassB.box(0,y,0,w*k-1.6,4.2,d*k-1.6,0x86a0aa,0,12);box(0,y+2.5,0,w*k,1.7,d*k,[0xa7a9a6,0xb1b3b0,0xbbbdb9][i])}box(0,12.6,0,w*.96,.5,d*.96,0x8f918e);box(0,-5,0,w,5.2,d,std);box(0,0,d/2-.6,7,3.2,1.4,0x3a4248);B.neon.wall(0,.3,d/2+.12,6,2.5,0,0xffeccb);addCol(0,0,w,d,13)});o.D*=.86;sign(o,Y,'국립한글박물관',3.5,.35)}});
  // 박물관이 훤히 보이게 둘레를 비운다. 북쪽과 동쪽은 실제로도 용산공원과 용산가족공원이다. 나무는 길에서 보이는 앞쪽(남쪽)을 비우고 심는다
  // 앞쪽 큰 나무는 넷에 셋을 뽑는다
  for(const L of TR)for(let i=L.length;i--;){const q=L[i];if(q[0]<-175||q[0]>10||q[1]<938||q[1]>1078||hs2(q[0],q[1])<.25)continue;L.splice(i,1);const c=cells.get(floor(q[0]/24)+floor(q[1]/24)*1000);if(c)for(let j=c.length;j--;)if(abs(c[j].x-q[0])<.05&&abs(c[j].z-q[1])<.05&&c[j].a<.4)c.splice(j,1)}
  {const x0=s_mu[0],x1=s_mu[1],z0=s_mu[2],z1=s_mu[3],L=[];for(let x=x0;x<x1;x+=GC)for(let z=z0;z<z1;z+=GC){const k=gi(x,z);if(!occ[k]&&!GK[k]){occ[k]=4;L.push([x,z])}}
   for(let i=0;i<(touch?70:150);i++){const[x,z]=L[floor(sr()*L.length)];if(z>930&&x<22||z>1040||inAs2(x,z))continue;tree(x,z,rr(.9,1.4),rp([0,1,1,2]))}}
  const{A,W,s}=G,Y=5,g1=0xaaa392,g2=0x989180,g3=0xbcb5a5,[cx,cz]=[s.ox,s.oz];
  const wall=(x0,x1,z0,z1,h)=>{const w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2;box(x,-5,z,w,h+5,d,g1);for(let y=1.4;y<h-.4;y+=touch?2.8:1.4){box(x,y,z,w+.08,.07,d+.08,g2)}if(!touch)for(let i=1,n=Math.round(w/3.2);i<n;i++){B.flat.wall(x0+i*w/n,0,z1+.05,.07,h,0,g2);B.flat.wall(x0+i*w/n,0,z0-.05,.07,h,PI,g2)}box(x,h,z,w+.3,.5,d+.3,g3);addCol(x,z,w,d,h)};
  setP(cx,Y,cz,0);BIG.push([cx+30,Y+15,cz+11.6,0,'국립중앙박물관','#3a362e',13]);XF=null;
  // 서쪽 덩이(기획전시관과 극장), 동쪽 덩이(상설전시관)
  for(const[q,fn]of[[-70,()=>{wall(-93,-47,-32,18,16);B.glassB.box(-55,0,18.1,12,11,.8,0x8fabb8,0,12);for(let i=0;i<7;i++)B.paint.box(-61+i*2,0,18.6,.14,11,.2,0xd9dee0);box(-55,4,20,13,.35,4,g3);B.neon.wall(-55,.3,18.6,5,3,0,0xffeccb);}],
   [45,()=>{wall(1,98,-28,11,17);
     // 으뜸홀: 유리로 싼 둥근 홀이 벽 앞으로 나온다
     B.glassB.geo(new T.CylinderGeometry(8,8,17.4,32,1,true),10,8.7,8,0x9ab6c2);for(let i=0;i<20;i++){const a=i/20*6.2832;box(10+sin(a)*8.05,0,8+cos(a)*8.05,.18,17.4,.18,0xd2d8da)}for(let y=3;y<17;y+=3.5)B.paint.geo(new T.TorusGeometry(8.1,.1,4,40).rotateX(PI/2),10,y,8,0xd2d8da);cyl(8.6,8.6,.7,10,17.2,8,g3,'flat',32);dome(6.6,10,17.9,8,0xa9c2cc,.32,'glassB');addCol(10,8,14,15,17);
     box(10,3.8,17,9,.4,5,g3);B.neon.wall(10,.3,16.1,5,3,0,0xffeccb);
     // 전시관을 따라 난 가늘고 긴 창
     for(let i=0;i<4;i++){box(30+i*17,3,11.1,11,1.3,.3,g2);B.glassB.wall(30+i*17,3.15,11.28,10.6,1,0,0x5f7884)}for(let i=0;i<5;i++)B.glassB.box(26+i*15,17.5,-9,9,1.6,16,0x9ab6c2);box(50,15.4,11.3,96,.25,.25,g3)}],
   // 열린마당: 남산을 보고 오르는 넓은 계단과 그 위를 덮는 큰 지붕
   [-23,()=>{const n=touch?10:17;for(let i=0;i<n;i++)box(-23,-2,15-i*20/n,46,2.15+3.4*(i+1)/n,20/n+.05,i%2?0xb0a999:0xa79f8f);box(-23,1.4,-15,46,2.1,20,0xaaa292);box(-23,14.4,-9,48.4,2.6,38,g1);box(-23,14.2,-9,47,.25,37,0x6f6a5e);for(let i=0;i<6;i++)for(let j=0;j<4;j++)B.neon.box(-42+i*7.6,14.1,-22+j*8,1.6,.12,.5,0xfff0cf);for(const x of[-34,-12])for(const z of[-24,4]){cyl(.8,.8,14,x,0,z,g3,'flat',16);addCol(x,z,1.6,1.6,14)}B.glow.flat(-23,3.7,-14,40,16,0xffe6b8)}]])later(cx+q,cz,0,Y,()=>{const X=XF;setP(cx,Y,cz,0);fn();XF=X});
  // 청자정: 푸른 청자 기와를 얹은 정자와 다리
  {const[x,z]=W(-70,140);later(x,z,0,Y,()=>{cyl(4.4,4.6,3.2,0,-2,0,0x9d9686,'flat',8);bayK(1.2,4.6,4.6,3.4,{f:-1,b:-1,s:-1,nx:3,nz:3,br:.5});roofK(5.2,8,8,2.8,0x5f9a90,{ov:1.4});box(0,1,8,2.2,.35,9,0x8f7a5a);for(const s of[-1,1]){box(s*1.05,1.9,8,.12,.12,9,0x6a4a34);for(let i=0;i<5;i++)box(s*1.05,1.2,4+i*2,.12,.8,.12,0x6a4a34)}});setP(x,Y,z,0);nameP('청자정',4.5,2.6);XF=null}
  // 석조물정원: 석탑 다섯 기, 그리고 종각
  {const[x,z]=A.stone;later(x,z,0,Y,()=>{for(let k=0;k<5;k++){const X=-12+k*6,Z=(k%2)*7-3,n=3+k%3*2,c=[0xaea797,0x9d9686,0xb8b1a1][k%3];box(X,-1,Z,3.4,1.6,3.4,c);box(X,.6,Z,2.6,1,2.6,c);for(let i=0;i<n;i++){const w=2.1-i*.2,y=1.6+i*1.15;box(X,y,Z,w*.72,.85,w*.72,c);B.flat.prism([[-w*.72,.85],[-w*.4,1.12],[w*.4,1.12],[w*.72,.85]],w*1.44,c,w*.32,X,y,Z)}spire(X,1.6+n*1.15,Z,.3,1.6,c,8);addCol(X,Z,2.8,2.8,5)}});const[a,b]=A.bell;later(a,b,0,Y,()=>{B.gr.box(0,-2,0,9,2.8,9,0xd0c8b6,0,3.2);bayK(.8,6.4,6.4,3.6,{f:-1,b:-1,s:-1,nx:3,nz:3});roofK(5.3,10,10,3.4,0x858c91,{gab:1,ov:1.6});B.paint.geo(new T.CylinderGeometry(.8,1.15,2.8,18),0,2.9,0,0x3f4a3c);addCol(0,0,3,3,4)})}
 }

 // ── 국회의사당 ── 넓은 돌기단 위에 팔각기둥 스물넷, 그 위에 청록빛 큰 돔
 {const c=0xa59d8b,k=0xb3ab99,d2=0x8f887a;const G=site('AS',{no:(x,z)=>{const u=x*.786-z*.618,v=x*.618+z*.786;return v>10&&abs(u)<(v<62?30:20)},lm:[['국회의사당','fount'],['국회도서관','lawn']],gate:['국회의사당','gate',.667,26],tr:[0,2,1,2,3],cr:[['fount',10,8,10],['lawn',16,12,10],['mem',5,8,5]]},{
   1:(e,Q)=>{const ry=.667,o=obb(e,ry),Y=5;o.x+=3.7;o.z+=4.7;skyAt(o.x,o.z,ry,Y,()=>{const w=62,d=42,y0=3.2,H=17;
     // 기단과 앞뒤 큰 계단
     B.gr.box(0,-5,0,w+16,5+y0,d+14,0xc9c2b2,0,3.2);box(0,y0-.2,0,w+17,.4,d+15,k);for(let i=0;i<9;i++)for(const s of[-1,1])box(0,-3,s*(d/2+7+(9-i)*.75),30,3+y0*(i+1)/9.5,.8,i%2?0xa39c8c:0xafa898);for(const s of[-1,1])for(const q of[-1,1])box(s*16,-3,q*(d/2+10.4),2,3+y0+.8,8,c);
     // 몸체: 유리와 세로 돌띠
     box(0,y0,0,w-9,H-.4,d-9,0x857e70);for(const s of[-1,1]){for(let i=0;i<14;i++){const x=(i-6.5)*3.7;if(abs(x)<6&&s>0)continue;B.glassB.wall(x,y0+1,s*(d/2-4.45),2.1,H-3,s>0?0:PI,0x6f8894,[[0,0],[.5,0],[.5,1.2],[0,1.2]])}for(let i=0;i<9;i++)B.glassB.wall(s*(w/2-4.45),y0+1,(i-4)*3.5,2,H-3,s*PI/2,0x6f8894,[[0,0],[.5,0],[.5,1.2],[0,1.2]])}
     for(let i=0;i<3;i++){box((i-1)*4.2,y0,d/2-4.3,3.4,7.6,.5,k);box((i-1)*4.2,y0,d/2-4,2.8,7,.2,0x4a3a2a);B.neon.wall((i-1)*4.2,y0+3.6,d/2-3.88,2.4,2.8,0,0xffe2b0)}
     // 앞뒤로 여덟, 옆으로 넷씩 선 팔각기둥
     const g=new T.CylinderGeometry(1.15,1.4,H-1.2,8).rotateY(PI/8),P=(x,z)=>{box(x,y0,z,3.2,.7,3.2,k);B.flat.geo(g,x,y0+.6+(H-1.2)/2,z,k);box(x,y0+H-.9,z,3.3,.9,3.3,k);addCol(x,z,2.4,2.4,H)};for(let i=0;i<8;i++)for(const s of[-1,1])P((i-3.5)*(w-4)/7,s*(d/2-1.6));for(let i=0;i<4;i++)for(const s of[-1,1])P(s*(w/2-2),(i-1.5)*(d-4)/5);
     // 넓고 두꺼운 지붕판
     box(0,y0+H,0,w+3,1,d+3,k);box(0,y0+H+1,0,w+1.6,3,d+1.6,c);for(let i=0;i<(touch?16:30);i++){const x=(i/(touch?15:29)-.5)*(w+.6);for(const s of[-1,1])box(x,y0+H+1.2,s*(d/2+.85),.7,2.6,.24,k)}box(0,y0+H+4,0,w+3,.8,d+3,k);box(0,y0+H+4.8,0,w-14,1.6,d-6,c);
     // 돔: 지름 64m, 테를 두른 북 위에 얹힌다
     const y=y0+H+6.4,R=16.6;cyl(R-.6,R-.2,3,0,y,0,k,'flat',48);for(let i=0;i<32;i++){const a=i/32*6.2832;box(sin(a)*(R-.3),y,cos(a)*(R-.3),.7,3,.6,c,a);B.neon.box(sin(a+.098)*(R-.42),y+.7,cos(a+.098)*(R-.42),1.5,1.5,.12,0xffe2b0,a+.098)}cyl(R+1.2,R+1.2,.9,0,y+3,0,0x6d8f82,'flat',48);cyl(R+.5,R+1,.7,0,y+3.9,0,0x5f8478,'flat',48);
     B.flat.geo(new T.SphereGeometry(R,40,14,0,6.2832,0,PI/2),0,y+4.6,0,0x5c8a7c,1,.66,1);for(let i=0;i<24;i++){const a=i/24*6.2832;for(let j=0;j<7;j++){const p=j/7*PI/2,q=(j+1)/7*PI/2,f=t=>[sin(a)*cos(t)*R*1.006,y+4.6+sin(t)*R*.668,cos(a)*cos(t)*R*1.006],u=f(p),v=f(q),e=.1*(1-j/9),K=cos(a),S=sin(a);B.flat.poly([[u[0]-K*e,u[1],u[2]+S*e],[u[0]+K*e,u[1],u[2]-S*e],[v[0]+K*e,v[1],v[2]-S*e],[v[0]-K*e,v[1],v[2]+S*e]],[S*cos(p),sin(p),K*cos(p)],col(0x7fa899))}}cyl(1.4,1.8,.8,0,y+4.4+R*.66,0,0x6d9385,'flat',20);
     B.glow.flat(0,.3,d/2+18,44,14,0xffe2b0);addCol(0,0,w+16,d+14,y0);addCol(0,0,w-9,d-9,y+4);for(const s of[-1,1])addCol(0,s*(d/2+10),30,6.4,2)});
}});
  const{A,W}=G,ry=.667;
  // 앞마당 평화와 번영의 상(분수)과 해태 한 쌍
  {const[x,z]=A.fount;later(x,z,ry,hgt(x,z),()=>{cyl(6,6.2,.9,0,-.3,0,k,'flat',32);cyl(5.5,5.5,.1,0,.55,0,0x3a6f80,'paint',32);cyl(1.2,1.6,2.4,0,.4,0,c,'flat',16);B.paint.geo(CYL,0,4.6,0,0x5f5a46,.4,1.8,.4);B.paint.geo(SPH,0,6.8,0,0x5f5a46,.4,.5,.4);for(const s of[-1,1])beam(s*.3,5.8,s*1.5,7.6,.26,.26,0x5f5a46);addCol(0,0,10,10,1.4)})}
  for(const q of[-1,1]){const[x,z]=A.gate,X=x+cos(ry)*q*11-sin(ry)*5,Z=z-sin(ry)*q*11-cos(ry)*5;later(X,Z,ry,hgt(X,Z),()=>{const h=0xb8b1a0;box(0,-2,0,3,3.6,4,0x8f887a);B.flat.geo(SPH,0,2.7,-.5,h,.85,1.1,1.2);B.flat.geo(SPH,0,3.6,.6,h,.8,1.2,.7);B.flat.geo(SPH,0,4.8,.9,h,.85,.8,.8);B.flat.geo(SPH,0,4.55,1.6,h,.5,.35,.35);for(const s of[-1,1]){box(s*.5,1.6,1,.4,1.6,.45,h);B.flat.geo(SPH,s*.36,5.05,1.55,0x4a453b,.14,.16,.1)}addCol(0,0,3,4,5)})}
  // 앞길 가로등과 깃대
  for(let i=0;i<8;i++)for(const q of[-1,1]){const[x,z]=W(84+i*13,107+i*16.5),X=x+cos(ry)*q*7,Z=z-sin(ry)*q*7;if(occ[gi(X,Z)]!=1)later(X,Z,ry,hgt(X,Z),()=>{cyl(.09,.13,5,0,-.2,0,0x3a4046);B.neon.geo(SPH,0,5,0,0xfff0cf,.36,.36,.36)})}
 }
}
