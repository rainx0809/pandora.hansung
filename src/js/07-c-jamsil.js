/* ═════ 잠실종합운동장 ═════  (07-buildings.js의 블록이 이어진다)
   건물 윤곽과 놓인 차례는 실제와 같다(03h-jamsil-map.js). 윤곽은 모두 0.33배, 건물 사이는 게임 땅에 맞춰 더 좁혔다.
   종합운동장 사거리에서 본 진입로, 주경기장 이름 아치, 매표소, 야구장 바깥벽은 사용자가 준 사진을 보고 만들었다.
   자리는 JSP(127.0745, 37.5138)에서 잰 거리 (x 동쪽, z 남쪽) */
{const Sc=.33,Y=ND.jhp.y+.05,X0=JSP[0],Z0=JSP[1],F=(...a)=>B.flat.box(...a),W=(x,z)=>[X0+x,Z0+z],
  on=(x,z,fn,ry=0)=>{setP(X0+x,Y,Z0+z,ry);fn();XF=null},
  bbx=P=>{const a=P.map(p=>p[0]),b=P.map(p=>p[1]);return[(min(...a)+max(...a))/2,(min(...b)+max(...b))/2]},
  loc=(P,c=bbx(P))=>P.map(p=>[(p[0]-c[0])*Sc,(p[1]-c[1])*Sc]),
  // 점 네 개짜리 면. h: 바라보는 쪽 (위, 바깥, 안) 어림
  quad=(v,h,c,m='flat',uv)=>{const a=v[0],b=v[1],d=v[3],p=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];const l=hypot(...n)||1,s=n[0]*h[0]+n[1]*h[1]+n[2]*h[2]<0?-1:1;B[m].poly(v,n.map(k=>k/l*s),col(c),uv||v.map(()=>[0,0]))},
  cap=(P,y,c,m='flat')=>{for(const t of T.ShapeUtils.triangulateShape(P.map(p=>new T.Vector2(...p)),[]))B[m].poly(t.map(i=>[P[i][0],y,P[i][1]]),[0,1,0],col(c),t.map(i=>[P[i][0]/8,P[i][1]/8]))},
  // 중심에서 a 쪽으로 윤곽까지의 거리
  ray=(P,a)=>{const C=cos(a),S=sin(a);let r=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dz=q[1]-p[1],D=C*dz-S*dx;if(abs(D)<1e-9)return;const t=(p[0]*dz-p[1]*dx)/D,u=(p[0]*S-p[1]*C)/D;if(t>0&&u>=-.001&&u<=1.001)r=max(r,t)});return r},
  // 둥근 관중석. N칸으로 나눈 안팎 반지름 표
  bowl=(O,I,N)=>{const ro=[],ri=[];for(let i=0;i<N;i++){const a=i/N*6.2832;ro.push(ray(O,a));ri.push(ray(I,a))}
   const pt=(i,r,y)=>{const a=i/N*6.2832;return[cos(a)*r,y,sin(a)*r]},k=i=>(i+N)%N,
    // 한 칸의 띠: t는 안(0)에서 바깥(1), d는 거기서 더 나간 거리
    band=(i,t0,d0,y0,t1,d1,y1,c,side,m,u)=>{const r=(j,t,d)=>lerp(ri[k(j)],ro[k(j)],t)+d,f=(y,j)=>typeof y=='function'?y(k(j)):y,a=(i+.5)/N*6.2832,h=side=='up'?[0,1,0]:side=='dn'?[0,-1,0]:side=='out'?[cos(a),.05,sin(a)]:[-cos(a),.05,-sin(a)];
     quad([pt(i,r(i,t0,d0),f(y0,i)),pt(i+1,r(i+1,t0,d0),f(y0,i+1)),pt(i+1,r(i+1,t1,d1),f(y1,i+1)),pt(i,r(i,t1,d1),f(y1,i))],h,c,m,u&&[[i*u,0],[i*u+u,0],[i*u+u,1],[i*u,1]])};
   return{ro,ri,pt,k,band,N}},
  // 계단식 좌석 한 단
  seats=(b,i,t0,y0,t1,y1,n,c,d1=0)=>{for(let j=0;j<n;j++){const a=lerp(t0,t1,j/n),e=lerp(t0,t1,(j+1)/n),f=q=>g=>lerp(typeof y0=='function'?y0(g):y0,typeof y1=='function'?y1(g):y1,q),q=j%2?c:(c>>16&255)*.86<<16|(c>>8&255)*.86<<8|(c&255)*.86;b.band(i,a,d1*j/n,f(j/n),a,d1*j/n,f((j+1)/n),dim(q,.74),'in');b.band(i,a,d1*j/n,f((j+1)/n),e,d1*(j+1)/n,f((j+1)/n),q,'up')}},
  dim=(c,k)=>(c>>16&255)*k<<16|(c>>8&255)*k<<8|(c&255)*k,
  wallC=(b,i,t0,t1,h)=>{const a=(i+.5)/b.N*6.2832,r0=lerp(b.ri[i],b.ro[i],t0),r1=lerp(b.ri[i],b.ro[i],t1),r=(r0+r1)/2;sub(cos(a)*r,sin(a)*r,-a,()=>addCol(0,0,r1-r0,2*PI*r1/b.N+.3,h))},
  txl=(t,w,h,x,y,z,ry,bg,fg,f=.72,al)=>LBQ.push(()=>label(w,h,X0+x,Y+y,Z0+z,ry,(g,a,b)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,a,b)}else g.clearRect(0,0,a,b);g.fillStyle=fg;g.font=`900 ${b*f}px ${FONT}`;g.fillText(t,a/2,b*.54,a*.94)},1,al));

 // ── 땅 고르기와 바닥 ── 길 쪽 경계는 길을 따라간다
 const RX=24,own=(x,z)=>!GK[gi(...W(x,z))];
 level(X0+26,Z0+2,230,154,0,Y);
 for(let x=-87;x<140;x+=6)for(let z=-74;z<84;z+=6){const f=[-3,0,3].every(a=>[-3,0,3].every(b=>own(x+a,z+b))),G=x>128||z<-66&&x>-34&&(x<-4||x>34);on(x,z,()=>{if(f)return G?B.flat.flat(0,.1,0,6.03,6.03,0x6b9148):B.walk.flat(0,.1,0,6.03,6.03,0xb7b0a4,[[0,0],[1.5,0],[1.5,1.5],[0,1.5]]);
   // 길과 맞닿는 곳은 한 칸씩, 광장 높이에서 보도 높이로 비스듬히 이어 틈을 없앤다
   for(let a=-3;a<3;a++)for(let b=-3;b<3;b++){const C=[[a,b],[a+1,b],[a+1,b+1],[a,b+1]],q=C.map(c=>gi(...W(x+c[0],z+c[1])));if(q.some(k=>GK[k]==2))continue;const u=q.every(k=>GK[k]);B.walk.poly(C.map((c,i)=>[c[0],GK[q[i]]?GY[q[i]]-Y+(u?-.012:.012):.1,c[1]]),[0,1,0],col(0xb7b0a4),C.map(c=>[c[0]/4,c[1]/4]))}})}
 const AS=0x4b4d50;

 // ═══ 주경기장 ═══ 바깥으로 벌어지며 올라가는 기둥과 둥근 처마
 const MC=[14,-33];
 on(...MC,()=>{const c=bbx(JSM.MO),O=loc(JSM.MO,c),I=loc(JSM.MI,c);LMK.push(['올림픽주경기장',XF.x+6,XF.z+46]);CROWD.push({x:XF.x+4,z:XF.z+46,s:0,c:1,a:20,b:2,n:10});
  later(XF.x,XF.z,0,Y,()=>{const N=80,b=bowl(O,I,N),H=15.5,w0=0xe9e7e0,w1=0xd3d0c7,gate=i=>[20,21,0,40,59,60].includes(i);
   // 안쪽 반지름을 실제보다 조금 좁혀 관중석을 두텁게
   for(let i=0;i<N;i++)b.ri[i]=max(b.ri[i]-4.5,b.ro[i]*.7);
   cap([...Array(N).keys()].map(i=>{const p=b.pt(i,b.ri[i]+.2,0);return[p[0],p[2]]}),.16,0x7d9a62);
   for(let i=0;i<N;i++){const g=gate(i),s=[0x3f6fb0,0x3f6fb0,0xd9dcdf,0x2f8f6a,0xd9a53a][floor(i/8)%5];
    if(!g){b.band(i,0,0,0,0,0,1.3,0xe4e1d8,'in');seats(b,i,0,1.3,.42,6.2,6,s);wallC(b,i,0,.86,H)}
    b.band(i,.42,0,g?5:6.2,.42,0,8,0x5b6064,'in');seats(b,i,.42,8,.92,H-.6,7,s);b.band(i,.42,0,5,.9,0,5,0x8f8d86,'dn');
    // 바깥: 유리와 그늘진 복도, 휘어 오르는 흰 기둥
    if(!g)b.band(i,.8,0,0,.8,0,5,i%4?0x8a8c8b:0x4a6a78,'out');b.band(i,.8,0,5,.9,0,10,0x6d7275,'out');b.band(i,.9,0,10,1,0,H,0x8f9394,'out');
    for(const[t,d,y,h]of[[.84,.1,4.8,.8],[.91,.1,9.6,.8]])b.band(i,t,d,y,t,d+.25,y+h,w0,'out');
    b.band(i,1,0,H-1.2,1,.55,H+1.3,w0,'out');
    // 처마: 바깥에서 안으로 살짝 들리는 지붕
    b.band(i,1,.55,H+1.3,.62,0,H+3.4,i%2?w0:0xdedbd2,'up');b.band(i,.62,0,H+3.4,.3,0,H+3,i%2?0xf1efe8:w0,'up');b.band(i,1,.4,H+.9,.3,0,H+2.5,w1,'dn');b.band(i,.3,0,H+2.5,.3,0,H+3,w0,'in');
    {const a=i/N*6.2832,R=j=>lerp(b.ri[i],b.ro[i],j),Q=[[.86,0],[.865,4],[.89,8],[.94,12],[1,H+.6]],n=[-sin(a)*.28,cos(a)*.28];for(let j=1;j<Q.length;j++){const[p,y0]=Q[j-1],[q,y1]=Q[j],P=(t,y,d,s)=>[cos(a)*(R(t)+d)+n[0]*s,y,sin(a)*(R(t)+d)+n[1]*s];for(const s of[-1,1])quad([P(p,y0,-.4,s),P(p,y0,1.1,s),P(q,y1,.8,s),P(q,y1,-.4,s)],[n[0]*s,0,n[1]*s],w1);quad([P(p,y0,1.1,-1),P(p,y0,1.1,1),P(q,y1,.8,1),P(q,y1,.8,-1)],[cos(a),0,sin(a)],0xf4f2ec)}}
    if(i%4==0){const p=b.pt(i,lerp(b.ri[i],b.ro[i],.32),H+2.3);B.neon.box(p[0],p[1],p[2],.9,.16,.9,0xfff6dc)}}
   // 트랙 줄과 잔디. 실제처럼 조금 기울었다
   sub(0,0,.12,()=>{const L=19,R=12.6,el=(r,y,c)=>{const P=[];for(let i=0;i<40;i++){const a=i/40*6.2832;P.push([cos(a)*r,sin(a)*r+(sin(a)>0?1:-1)*(L-4)])}cap(P,y,c)};for(let j=0;j<7;j++)el(R+3.5-j*.5,.18+j*.004,j%2?0xb4523c:0xe9ddd2);el(R-.1,.215,0x5f9a45);for(let i=-3;i<=3;i+=2)B.flat.flat(0,.225,i*3.375,18,3.3,0x6faa50);
     for(const[x,z,w,d]of[[-9,0,.16,27],[9,0,.16,27],[0,-13.5,18,.16],[0,13.5,18,.16],[0,0,18,.16]])B.mark.flat(x,.25,z,w,d,0xf4f4f2);for(const s of[-1,1]){for(const e of[-1.8,1.8])F(e,.2,s*13.6,.12,1.9,.12,0xffffff);F(0,2,s*13.6,3.7,.12,.12,0xffffff);B.mark.flat(0,.25,s*10.2,7.6,.14,0xf4f4f2);for(const e of[-1,1])B.mark.flat(e*3.8,.25,s*11.9,.14,3.4,0xf4f4f2)}});
   // 전광판과 성화대
   {const p=b.pt(62,b.ri[62]+2,0);sub(p[0],p[2],0,()=>{F(0,10.5,0,13,6,.8,0x16181c);B.media.wall(0,11,.45,12,5,0,0x20ff60,[[0,0],[1.5,0],[1.5,.6],[0,.6]])})}
   {const p=b.pt(56,b.ro[56]+1.5,0);sub(p[0],p[2],0,()=>{B.flat.geo(new T.CylinderGeometry(.5,.9,24,12),0,12,0,0xeceae3);B.flat.geo(new T.CylinderGeometry(2,.7,1.9,16),0,24.9,0,0xc9a24e);B.neon.geo(new T.ConeGeometry(1.1,2.8,10),0,27,0,0xff9a2e);addCol(0,0,1.8,1.8,24)})}
   B.glow.flat(0,.3,0,46,46,0xfff0cf)})});
 // 남쪽 들머리 이름판
 txl('올림픽주경기장',15,1.9,MC[0]+6,8.2,MC[1]+47,0,'#1f2a5a','#ffffff');txl('SEOUL OLYMPIC STADIUM',11,.8,MC[0]+6,7.1,MC[1]+47,0,'#1f2a5a','#ffd66a');

 // ═══ 야구장 ═══ 홈은 북쪽, 외야는 길 쪽. 흰 띠를 두른 바깥벽과 조명탑 여섯
 const BC=[-26,41];
 on(...BC,()=>{const c=bbx(JSM.BO),O=loc(JSM.BO,c),I=loc(JSM.BI,c),hm=[(-226-c[0])*Sc,(138-c[1])*Sc];LMK.push(['잠실야구장',XF.x+38,XF.z-14]);CROWD.push({x:XF.x+36,z:XF.z+6,s:0,c:1,a:2,b:15,n:12});
  later(XF.x,XF.z,0,Y,()=>{const N=72,b=bowl(O,I,N),w0=0xdcdcd6,w1=0xbdbcb5,dk=0x4b5054,A=i=>(i+.5)/N*360,ho=i=>{const a=i/N*360,d=abs((a-98+540)%360-180);return lerp(11.5,16.5,ss(50,95,d))},gate=i=>[1,2,34,35,53,54].includes(i);
   for(let i=0;i<N;i++)b.ri[i]=min(b.ri[i],b.ro[i]-5.5);
   cap([...Array(N).keys()].map(i=>{const p=b.pt(i,b.ri[i]+.2,0);return[p[0],p[2]]}),.16,0x5c9444);
   for(let i=0;i<N;i++){const g=gate(i),d=abs((A(i)-98+540)%360-180),out=d<52,lo=out?0x3f8a5a:d>150?0x2f5fae:d>112?0xc23a34:d>80?0xe0782e:0xc23a34,up=out?0x3f8a5a:0x27366a,m=j=>ho(j)*.46;
    if(!g){b.band(i,0,0,0,0,0,out?1.6:1.1,0x2c5a46,'in');if(out){seats(b,i,0,1.6,.94,ho,9,lo)}else seats(b,i,0,1.1,.46,m,5,lo);wallC(b,i,0,.93,ho(i))}
    if(!out||g){b.band(i,.46,0,m,.46,0,j=>m(j)+2,dk,'in');seats(b,i,.46,j=>m(j)+2,.95,ho,6,up);b.band(i,.46,0,m,.93,0,m,0x8f8d86,'dn')}
    // 바깥벽: 흰 벽과 통로, 위로 갈수록 나오는 흰 띠 셋
    if(!g){b.band(i,.9,0,0,.9,0,j=>ho(j)*.24,w0,'out');if(i%2)b.band(i,.9,.04,.4,.9,.04,2.7,[0x3b4a52,0x6a4438,0x3b4a52,0x2f5f7a][i%4],'out')}
    b.band(i,.9,0,j=>ho(j)*.24,.93,0,j=>ho(j)*.9,0x454b50,'out');
    for(const[y,h,e]of[[.24,.11,.25],[.5,.12,.75],[.78,.25,1.35]]){b.band(i,.93,e,j=>ho(j)*y,.93,e+h*2.2,j=>ho(j)*(y+h),w0,'out');b.band(i,.9,0,j=>ho(j)*y,.93,e,j=>ho(j)*y,w1,'dn');b.band(i,.93,e+h*2.2,j=>ho(j)*(y+h),.9,0,j=>ho(j)*(y+h),w1,'up')}
    b.band(i,.95,0,ho,.95,0,j=>ho(j)*1.03,w0,'in');
    if(i%2==0){const a=i/N*6.2832,R=lerp(b.ri[i],b.ro[i],.93),h=ho(i);for(const s of[-1,1]){const P=(r,y)=>[cos(a)*r-sin(a)*.2*s,y,sin(a)*r+cos(a)*.2*s];quad([P(R-.8,h*.2),P(R+.5,h*.2),P(R+2.2,h*.8),P(R-.8,h*.8)],[-sin(a)*s,0,cos(a)*s],w1)}const P=(r,y,s)=>[cos(a)*r-sin(a)*.2*s,y,sin(a)*r+cos(a)*.2*s];quad([P(R+.5,h*.2,-1),P(R+.5,h*.2,1),P(R+2.2,h*.8,1),P(R+2.2,h*.8,-1)],[cos(a),0,sin(a)],0xffffff)}
    // 지붕 둘레 난간
    {const p=b.pt(i,lerp(b.ri[i],b.ro[i],.97)+1,ho(i)*1.03);sub(p[0],p[2],-(i/N*6.2832)-PI/2,()=>{const L=2*PI*b.ro[i]/N;dt(0,p[1]+.9,0,L+.2,.07,.07,0x8a97a0);dt(0,p[1],0,.07,.95,.07,0x8a97a0)})}}
   // 홈 뒤 지붕
   for(let i=46;i<62;i++){b.band(i,.95,.5,j=>ho(j)+2.4,.5,0,j=>ho(j)+3.6,0xe9e7e0,'up');b.band(i,.95,.5,j=>ho(j)+2.1,.5,0,j=>ho(j)+3.3,0xc9c6bd,'dn');b.band(i,.5,0,j=>ho(j)+3.3,.5,0,j=>ho(j)+3.6,0xf4f2ec,'in');b.band(i,.95,.5,j=>ho(j)*1.03,.95,.5,j=>ho(j)+2.4,0xd3d0c7,'out')}
   // 그라운드: 흙 다이아몬드, 파울선, 투수판. 1루와 3루 쪽 선이 실제 방향
   {const U=[-.85,.527],V=[.527,.85],P=(a,e)=>[hm[0]+U[0]*a+V[0]*e,hm[1]+U[1]*a+V[1]*e],pl=(q,y,c)=>cap(q,y,c),DT=0xa9693f,arc=[];
    for(let i=0;i<=14;i++){const a=i/14*PI/2;arc.push(P(5.9+cos(a)*8.8-2.4,5.9+sin(a)*8.8-2.4))}pl([P(-1.6,-1.6),P(12,-1.2),...arc,P(-1.2,12)],.18,DT);pl([P(1.6,1.6),P(8,1.6),P(8,8),P(1.6,8)],.2,0x62a04a);
    const ci=(x,z,r,y,c)=>{const q=[];for(let i=0;i<18;i++)q.push([x+cos(i/18*6.2832)*r,z+sin(i/18*6.2832)*r]);pl(q,y,c)};ci(...P(4.5,4.5),1.3,.22,DT);ci(...hm,2,.215,DT);
    for(const k of[0,1]){const E=k?P(-.0,21):P(21,0),D=k?V:U,n=[-D[1]*.09,D[0]*.09];quad([[hm[0]-n[0],.24,hm[1]-n[1]],[E[0]-n[0],.24,E[1]-n[1]],[E[0]+n[0],.24,E[1]+n[1]],[hm[0]+n[0],.24,hm[1]+n[1]]],[0,1,0],0xf6f6f2,'mark')}
    for(const q of[[0,0],[9,0],[9,9],[0,9],[4.5,4.5]]){const[x,z]=P(...q);F(x,.2,z,.5,.1,.5,0xffffff,.55)}}
   // 전광판 (외야 가운데)
   {const i=20,p=b.pt(i,b.ro[i]-3,0);sub(p[0],p[2],PI-.14,()=>{for(const s of[-5,5])F(s,0,0,.9,13,.9,0x6d7275);F(0,11.5,0,17,8,1.2,0x1a1d22);B.media.wall(-3.6,12.4,.65,8,6,0,0x60ff90,[[0,0],[1,0],[1,.75],[0,.75]]);F(0,19.5,0,17.4,.7,1.5,0xe4e1d8)})}
   // 조명탑: 격자 다리 둘에 비스듬히 얹은 커다란 등판
   for(const i of[3,15,26,42,52,64]){const a=i/N*6.2832,r=lerp(b.ri[i],b.ro[i],.95),h=ho(i);sub(cos(a)*r,sin(a)*r,-a-PI/2,()=>{const Hh=h+11.5,c=0xb9c0c4;for(const s of[-2.6,2.6]){for(const e of[-.55,.55])for(const f of[-.55,.55])F(s+e,h*.8,f,.15,Hh-h*.8,.15,c);for(let y=h;y<Hh;y+=1.3){F(s,y,.55,1.2,.1,.1,c);F(s,y,-.55,1.2,.1,.1,c);for(const e of[-.55,.55])F(s+e,y,0,.1,.1,1.2,c)}}
     for(let y=h+2;y<Hh-1;y+=3)F(0,y,0,5.2,.14,.14,c);
     for(let k=0;k<5;k++){F(0,Hh+k*.85,.4-k*.16,12.5,.14,.3,0xcfd4d6);for(let j=0;j<11;j++){F(-5.6+j*1.12,Hh+.14+k*.85,.35-k*.16,.72,.6,.3,0xdfe3e4);B.neon.wall(-5.6+j*1.12,Hh+.2+k*.85,.52-k*.16,.56,.46,0,0xf6f8ff)}}for(const s of[-6.2,0,6.2])F(s,Hh,0,.16,4.4,.5,c);B.blink.box(0,Hh+4.6,0,.3,.5,.3,0xff3a2a)})}
   B.glow.flat(0,.3,0,40,40,0xfff6dc)})});
 {const x=BC[0]+34.6,z=BC[1]-3;txl('잠실야구장',8,2,x+.25,13.2,z,PI/2,0,'#1f2a5a',.84,1);txl('오늘 경기  두선 베이스 : 헬지 트위스',5.6,.8,x-.9,3.4,z+6,PI/2,'#f4f4f0','#c23a34')}

 // ═══ 나머지 경기장 ═══
 const wallP=(P,y0,y1,c,m,ck)=>P.forEach((p,i)=>{const q=P[(i+1)%P.length],l=hypot(q[0]-p[0],q[1]-p[1]),n=[q[1]-p[1],0,-(q[0]-p[0])],mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2,s=mx*n[0]+mz*n[2]<0?-1:1;quad([[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]],n.map(k=>k*s),c,m,[[0,y0/12],[l/12,y0/12],[l/12,y1/12],[0,y1/12]]);if(ck)sub(mx,mz,atan2(-(q[1]-p[1]),q[0]-p[0]),()=>addCol(0,0,l,1,y1))});
 // 둥근 체육관: 세로 기둥과 낮은 돔
 const dome=(key,x,z,h,rise,cR,nm,LN)=>on(x,z,()=>{const P=loc(JSM[key]);LMK.push([nm,XF.x+LN[0],XF.z+LN[1]]);later(XF.x,XF.z,0,Y,()=>{const N=48,r=i=>ray(P,(i%N)/N*6.2832),p=(i,k,y)=>[cos(i/N*6.2832)*r(i)*k,y,sin(i/N*6.2832)*r(i)*k];
   for(let i=0;i<N;i++){const a=(i+.5)/N*6.2832,o=[cos(a),0,sin(a)];quad([p(i,.93,0),p(i+1,.93,0),p(i+1,.93,h*.42),p(i,.93,h*.42)],o,i%3?0x6f8a94:0x4a5256);quad([p(i,.93,h*.42),p(i+1,.93,h*.42),p(i+1,1,h*.5),p(i,1,h*.5)],[o[0]*.2,-1,o[2]*.2],0xbdb9ae);quad([p(i,1,h*.5),p(i+1,1,h*.5),p(i+1,1.02,h),p(i,1.02,h)],o,0xe6e2d8);
    const K=[[1.02,h],[.82,h+rise*.5],[.5,h+rise*.85],[.16,h+rise]];for(let j=1;j<4;j++)quad([p(i,...K[j-1]),p(i+1,...K[j-1]),p(i+1,...K[j]),p(i,...K[j])],[0,1,0],i%4==0?0xf1efe8:cR);
    if(i%2==0){const q=p(i,.99,0);sub(q[0],q[2],-i/N*6.2832,()=>F(0,0,0,.9,h+.5,.5,0xf1efe8))}}
   B.flat.geo(new T.CylinderGeometry(r(0)*.16,r(0)*.17,.9,24),0,h+rise+.3,0,0xe6e2d8);for(let i=0;i<8;i++){const a=i/8*6.2832;sub(0,0,a,()=>addCol(0,0,r(0)*1.75,r(0)*.74,h+rise*.5))}B.glow.flat(0,.25,r(12)+3,20,9,0xfff0cf)})});
 dome('GYM',101,-49,11,5,0x8fa6b0,'잠실실내체육관',[0,24]);dome('STU',59,43,8.5,4,0x5f8f86,'잠실학생체육관',[0,18]);
 txl('잠실실내체육관',9,1.3,101,7.9,-27.6,0,'#1f2a5a','#fff');txl('학생체육관',5.5,1.1,59,6.3,58.9,0,'#1f2a5a','#fff');
 // 수영장, 보조수영장, 체조관
 const pool=(key,x,z,h,c,cr,rise)=>on(x,z,()=>later(XF.x,XF.z,0,Y,()=>{const P=loc(JSM[key]),x0=min(...P.map(p=>p[0])),x1=max(...P.map(p=>p[0])),z0=min(...P.map(p=>p[1])),z1=max(...P.map(p=>p[1]));wallP(P,0,h*.35,0x7f9aa2,'glassB',1);wallP(P,h*.35,h,c,'flat');wallP(P.map(p=>[p[0]*1.02,p[1]*1.02]),h-.6,h+.3,0xf1efe8,'flat');cap(P,h,0xbdb9ae);
   const w=(x1-x0)*.7,d=(z1-z0)*.52;B.flat.prism([[-d/2,h],[-d*.18,h+rise],[d*.18,h+rise],[d/2,h]],w,cr,0,0,0,0);for(let i=0;i<=6;i++)B.flat.prism([[-d/2-.2,h],[-d*.18,h+rise+.25],[d*.18,h+rise+.25],[d/2+.2,h]],.35,0xf1efe8,0,-w/2+i*w/6,0,0)}));
 pool('POOL',106,-5,8,0xe2ddd0,0x4f86a8,3.2);pool('POO2',108,24,5.5,0xd9d4c8,0x6f9fb4,1.8);pool('GYN',126,38,6.5,0xc9bfae,0x8d9296,1.4);
 LMK.push(['잠실실내수영장',...W(84,13)]);txl('잠실실내수영장',8,1.2,100,5.4,9.3,.12,'#1f4f8a','#fff');
 // 보조경기장
 on(-60,-46,()=>{const c=bbx(JSM.AO),O=loc(JSM.AO,c),I=loc(JSM.AI,c),k=(P,f)=>{const m=bbx(P);return P.map(p=>[m[0]+(p[0]-m[0])*f,m[1]+(p[1]-m[1])*f])};const OO=k(O,.96);cap(OO,.17,0xb4523c);for(let j=1;j<5;j++){cap(k(OO,1-j*.045),.17+j*.014,0xe9ddd2);cap(k(OO,1-j*.045-.007),.177+j*.014,0xb4523c)}cap(I,.27,0x5f9a45);const m=bbx(I);I.forEach((p,i)=>{const q=I[(i+1)%4],l=hypot(q[0]-p[0],q[1]-p[1]);sub((p[0]+q[0])/2,(p[1]+q[1])/2,atan2(-(q[1]-p[1]),q[0]-p[0]),()=>{B.mark.flat(0,.3,0,l,.14,0xf4f4f2);if(i%2){for(const s of[-1.8,1.8])F(s,.2,0,.12,2,.12,0xffffff);F(0,2.1,0,3.7,.12,.12,0xffffff)}})});
  O.forEach((p,i)=>{if(i%2)return;const q=O[(i+2)%O.length];sub((p[0]+q[0])/2,(p[1]+q[1])/2,atan2(-(q[1]-p[1]),q[0]-p[0]),()=>{const l=hypot(q[0]-p[0],q[1]-p[1]);if(l<14)for(const y of[.5,1.1])dt(0,y,0,l,.06,.06,0x5f8f76)})})});
 LMK.push(['잠실 보조경기장',...W(-46,-18)]);

 // ═══ 진입로 ═══ 사거리에서 북쪽으로. 이 아래는 사진 그대로
 // 차도와 보도, 횡단보도, 신호등은 도로망의 '운동장길'이 그린다 (04-geography.js). 여기서는 주차장으로 꺾이는 샛길만 잇는다
 const zE=75,HWd=7.8;
 {const Q=spline([[20,18.5],[8,16.2],[-8.2,8],[-22,1.2],[-40,-3.5],[-60,-5],[-72,-2],[-76.5,7],[-76.5,12]].map(p=>W(...p)),1.5)[0].map(p=>[p[0]-X0,p[1]-Z0]),h=i=>i<6?.215:.2,w=i=>i<7?lerp(6.5,3,ss(0,7,i)):3;on(0,0,()=>{let pr=null;Q.forEach((p,i)=>{const a=Q[max(0,i-1)],b=Q[min(Q.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l,(b[0]-a[0])/l],v=[-1,1].map(s=>[p[0]+n[0]*w(i)*s,h(i),p[1]+n[1]*w(i)*s]);if(pr){const q=[pr[0],pr[1],v[1],v[0]];B.road.poly(q,[0,1,0],new T.Color(.5,0,.5),q.map(k=>[k[0]/8,k[2]/8]));if(i>7)for(const s of[0,1])quad([pr[s],v[s],[v[s][0],v[s][1]+.03,v[s][2]+.22],[pr[s][0],pr[s][1]+.03,pr[s][2]+.22]],[0,1,0],0xd9d5cc)}pr=v})})}
 on(RX,0,()=>{
  for(const s of[-1,1]){for(let z=zE-10;z>34;z-=3.4){F(s*(HWd-.1),.2,z,.14,.95,.14,0xe8642a);F(s*(HWd-.1),.75,z,.16,.14,.16,0xf4f4f0)}}
  // 이름 아치: 남색 몸통에 빨간 윗줄과 금빛 테, 가지처럼 갈라진 흰 쇠기둥
  const zg=zE-20,Hg=6.1;F(0,Hg,zg,25,2.5,1,0x20264e);F(0,Hg+2.5,zg,25.4,.4,1.2,0xc22c34);F(0,Hg+2.37,zg,25.2,.14,1.12,0xe0b03a);F(0,Hg-.12,zg,25.2,.14,1.1,0xe0b03a);B.neon.box(0,Hg-.16,zg,20,.05,.3,0xfff0cf);
  for(const s of[-1,1]){const x=s*(HWd+1.4);F(x,.1,zg,1.5,.5,1.5,0x9a968c);for(const a of[-.45,.45])for(const b of[-.35,.35])F(x+a,.5,zg+b,.14,3.4,.14,0xeef0f0);for(const a of[-1,1])for(const b of[-.35,.35])for(let k=0;k<5;k++)F(x+a*(.45+k*.42),3.8+k*.5,zg+b,.42,.52,.13,0xeef0f0);F(x,.9,zg+.5,1,2.9,.12,s<0?0xc22c34:0x24367c);B.flat.geo(new T.CylinderGeometry(.28,.28,.06,16),x,3.2,zg+.6,0xffffff);addCol(x,zg,1.5,1.5,4)}
  // 매표소: 흰 물결 지붕과 요금소 다섯, 차단기
  const zt=zE-34;for(let i=0;i<4;i++){const x=-5.7+i*3.8;for(let k=0;k<8;k++){const a=k/8*PI,b=(k+1)/8*PI,y=t=>4+sin(t)*.95,X=t=>x-cos(t)*1.9;quad([[X(a),y(a),zt+2.2],[X(b),y(b),zt+2.2],[X(b),y(b),zt-2.2],[X(a),y(a),zt-2.2]],[0,1,0],0xf1f1ec);quad([[X(a),y(a)-.1,zt+2.2],[X(b),y(b)-.1,zt+2.2],[X(b),y(b)-.1,zt-2.2],[X(a),y(a)-.1,zt-2.2]],[0,-1,0],0xd3d2cb);quad([[X(a),y(a)-.28,zt+2.22],[X(b),y(b)-.28,zt+2.22],[X(b),y(b),zt+2.22],[X(a),y(a),zt+2.22]],[0,0,1],0xffffff)}}
  for(let i=0;i<5;i++){const x=-7.6+i*3.8;F(x,.1,zt,.22,4,.22,0xe4e5e0);F(x,.1,zt,.7,.24,4.6,0xe8b52c);addCol(x,zt,.6,2.6,3);if(i&&i<4){F(x,.34,zt,.62,1.1,1.7,0x35506a);B.glass.box(x,1.44,zt,.58,1.1,1.6,0xbfd8e0,0,12);F(x,2.54,zt,.8,.16,1.9,0xe4e5e0);for(let k=0;k<5;k++)F(x+.2+k*.04,1.1+k*.5,zt+1.9,.12,.5,.1,k%2?0xf4f4f0:0xd8342c)}}
 });
 {const z=zE-20+.56;txl('올림픽주경기장',10,2,RX+.6,7.38,z,0,'#20264e','#ffffff',.86);txl('OLYMPIC STADIUM',6,1.1,RX+8.9,7.38,z,0,'#20264e','#ffffff',.74);txl('서울종합운동장',5.4,1.1,RX-9.2,7.38,z,0,'#20264e','#ffffff',.74);
  LBQ.push(()=>label(1.5,1.5,X0+RX-5.6,Y+7.38,Z0+z,0,(g,a,b)=>{g.fillStyle='#20264e';g.fillRect(0,0,a,b);g.lineWidth=a*.13;[['#e0443a',0],['#f2c23a',2.1],['#3f8fe0',4.2]].forEach(([c,r])=>{g.strokeStyle=c;g.beginPath();g.arc(a/2,b/2,a*.3,r,r+1.7);g.stroke()})},1));txl('올림픽주경기장  OLYMPIC STADIUM',17,1.9,RX,7.38,zE-20.56,PI,'#20264e','#ffffff',.7)}
 // 왼쪽: 유리 승강기 탑, 매점, 매표 창구. 오른쪽: 바리케이드, 고깔, 7번 출구
 on(RX-14.2,zE-9.5,()=>{F(0,.1,0,3.1,.3,3.1,0x6d7275);B.glass.box(0,.4,0,2.7,4.4,2.7,0x6fa394,0,12);for(const a of[-1,1])for(const b of[-1,1])F(a*1.4,.1,b*1.4,.18,5,.18,0x39423f);F(0,2.6,0,2.95,.16,2.95,0x39423f);F(0,4.9,0,3.5,.4,3.5,0x4b5250);addCol(0,0,3,3,5);});txl('종합운동장역 승강기',3.2,.5,RX-14.2,4.55,zE-9.5+1.8,0,'#2a5a4c','#fff',.7);
 for(const[z,t,c]of[[zE-17,'야구장 매표소',0x2c3a66],[zE-27,'운동장 매점',0x3b4a52]])on(RX-14,z,()=>{F(0,.1,0,7.5,2.8,2.6,0xe9e7e0);F(0,2.9,.4,8.1,.25,3.8,c);B.lit.wall(0,1.1,1.33,6.4,1.3,0,0xffffff,lUV(0));for(let i=0;i<5;i++)F(-3+i*1.5,1.05,1.36,.1,1.4,.1,0x3a3f43);F(0,1,1.55,6.6,.1,.5,0xb9bec2);nameP(t,3.35,2.35);addCol(0,0,7.5,2.6,3)},PI/2);
 for(let j=0;j<2;j++)for(let i=0;i<5;i++)on(RX+12+i*2.15,zE-7.5+j*1.5-i*.3,()=>{for(let k=0;k<6;k++)F(-.92+k*.37,1,0,.37,.15,.12,k%2?0xe8b52c:0x1c1c1e);F(0,.45,0,1.9,.07,.07,0xe8b52c);for(const s of[-.85,.85])for(const e of[-1,1])for(let k=0;k<4;k++)F(s,.12+k*.23,e*(.42-k*.11),.09,.25,.13,k%2?0xe8b52c:0x1c1c1e);addCol(0,0,2,.7,1.1)},-.25+i*.06);
 for(let i=0;i<8;i++)on(RX+12.3+i*.15,zE-12-i*2.6,()=>{F(0,.1,0,.48,.06,.48,0x2a2a2c);B.flat.geo(new T.ConeGeometry(.2,.8,10),0,.55,0,0xee5a3a);B.flat.geo(new T.CylinderGeometry(.1,.14,.16,10),0,.6,0,0xf6f6f2)});
 on(RX+15,zE-15,()=>{for(const s of[-1,1]){B.glass.box(s*1.5,.1,0,.12,1.35,5.6,0xb8d0d4,0,12);F(s*1.5,1.42,0,.16,.1,5.6,0xc9cfd2);for(const q of[-2.4,2.6])F(s*1.5,.1,q,.14,3,.14,0x8f979c)}F(0,3.05,.3,3.9,.2,7,0xd3d6d4);F(0,.13,.2,2.7,.05,5.2,0x15181a);for(let i=0;i<6;i++)F(0,.15,2.4-i*.8,2.6,.05,.3,0x6d7174);nameP('종합운동장역 7',3.15,3.9,'#00a44a');addCol(0,-1,3.4,4.6,3)});
 // 가로수: 짙은 초록 은행나무 두 줄
 for(let z=zE-13;z>20;z-=6.5){tree(...W(RX+20,z),1.35,1);tree(...W(RX+12.6,z-3),1.1,1)}
 for(const[x,z]of[[RX-19,zE-4],[RX-13.6,zE-34],[66,56],[76,55],[86,54],[96,53],[106,52],[66,48],[120,54],[84,40],[92,38],[-44,-10],[-36,-14],[-52,6],[-84,-12],[-82,-20],[-34,-72],[-28,-66]])if(own(x,z))tree(...W(x,z),1.25,1);
 // 야구장 앞 길가와 동쪽 숲
 for(let x=-62;x<-12;x+=8.5){let z=60;while(own(x,z)&&z<95)z++;if(z-2.2>BC[1]+33)tree(...W(x,z-1.5),1,1)}
 for(let i=0;i<44;i++){const x=130+hs2(i,3)*10,z=-72+i*3.05;if(z<58&&!(z>26&&z<50)&&own(x+2,z+2))tree(...W(x+2,z),1.1,i%5==2?2:1)}for(let i=0;i<9;i++)tree(...W(40+i*8,-74),1,1);
 // 서쪽 주차장
 {const st=[];for(const x of[-83,-70])for(let z=10;z<70;z+=2.9){if(hypot(x-BC[0],z-BC[1])<37.5)continue;on(x,z,()=>B.mark.flat(0,.24,0,5,.12,0xf4f4f0));if(hs2(x,z)<.6)st.push([X0+x,Z0+z+1.45,PI/2])}on(-76.5,41,()=>{const q=[[-9.5,.2,31],[9.5,.2,31],[9.5,.2,-31],[-9.5,.2,-31]];B.road.poly(q,[0,1,0],new T.Color(.5,0,.5),q.map(k=>[k[0]/8,k[2]/8]))});if(st.length)PKD.push({x:X0-77,z:Z0+39,st})}
}
