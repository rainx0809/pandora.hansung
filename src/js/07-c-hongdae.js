/* ═════ 홍대 ═════  (07-buildings.js의 블록이 이어진다)
   길과 큰 건물의 자리는 실제 배치를 따른다 (오픈스트리트맵 © 기여자, ODbL).
   양화로를 따라 가는 축이 u(합정 쪽이 +), 정문 쪽으로 들어가는 축이 v. 실제 거리의 약 0.29배이고, 서교동 쪽 끝은 조금 더 줄였다.
   HST: 이름 반너비 갈래 점들. 갈래 A 찻길, R 레드로드, B 골목 */
{const HC=[ND.hdi.x,ND.hdi.z],TX=-.761,TZ=.649,NX=.649,NZ=.761,HY=5,RN=atan2(NX,NZ),RT=atan2(TX,TZ);
 const P=(u,v)=>[HC[0]+u*TX+v*NX,HC[1]+u*TZ+v*NZ],F2=([x,z],ry,fn,y=HY)=>{setP(x,y,z,ry);fn();XF=null},F=(u,v,ry,fn,y)=>F2(P(u,v),ry,fn,y);
 const HST=`홍익로 5 A 135,19 135,117|와우산로 4.2 A 205,163 182,147 161,124 134,118 104,126 81,148 44,169 26,175|잔다리로 3.6 A 205,19 205,78 190,112 182,147|걷고싶은거리 4.6 R 36,56 48,51 57,46.5 69,46.5 91,46 106,46.5 122,50 135,51|주차장골목 4.6 R 135,52 161,63 177,83 205,125|클럽거리 2.1 B 143,119 165,107 177,83 205,49|역앞길 2.3 B 91,19 91,46|양화로18길 2.1 B 48,19 48,51|양화로16길 2.1 B 177,19 177,40 165,66|홍익로5길 2 B 135,36 153,37 205,37|와우산로23길 2.1 B 91,46 104,58 116,70 115,105 119,122|와우산로27길 2.1 B 69,47 50,131 44,169|와우산로29가길 2.1 B 115,105 95,111 89,116 72,136 47,147|와우산로29길 2.1 B 36,56 33,66 26,175|홍익로2길 2 B 66,61 87,66 113,72`.split('|').map(t=>{const[n,h,k,...p]=t.split(' ');return{n,h:+h,k,p:p.map(q=>q.split(',').map(Number))}});
 // 0.5m 칸의 평면도. 1 길, 2 건물, 3 마당
 const U0=14,U1=220,V0=18,V1=212,gw=(U1-U0)*2,gh=(V1-V0)*2,g=new Uint8Array(gw*gh),gk=(u,v)=>u<U0||u>=U1||v<V0||v>=V1?-1:floor((u-U0)*2)+floor((v-V0)*2)*gw;
 const inA=(u,v)=>u>22&&v<(u<86?180:u<190?204:168);
 for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const u=U0+i/2+.25,v=V0+j/2+.25,[x,z]=P(u,v);if(!inA(u,v)||occ[gi(x,z)])g[i+j*gw]=9}
 for(const s of HST){s.L=0;for(let i=1;i<s.p.length;i++){const[a,b]=s.p[i-1],[c,d]=s.p[i],l=hypot(c-a,d-b),m=s.h+(s.k=='A'?2.2:.5);s.L+=l;for(let t=0;t<=l;t+=.4){const u=lerp(a,c,t/l),v=lerp(b,d,t/l);for(let e=-m;e<=m;e+=.4)for(let f=-m;f<=m;f+=.4)if(e*e+f*f<=m*m){const q=gk(u+e,v+f);if(q>=0&&g[q]<2)g[q]=1}}}}
 // uv에서 (nu,nv)를 바라보는 각
 const fac=(a,b)=>atan2(a*TX+b*NX,a*TZ+b*NZ);
 const cells=(u,v,w,d,a,b,f)=>{for(let i=-w/2;i<=w/2;i+=.45)for(let j=-d/2;j<=d/2;j+=.45){const q=gk(u+b*i+a*j,v-a*i+b*j);if(f(q)===0)return 0}return 1},
  can=(u,v,w,d,a,b)=>cells(u,v,w,d,a,b,q=>q<0||g[q]?0:1),put=(u,v,w,d,a,b,k=2)=>cells(u,v,w,d,a,b,q=>{if(q>=0&&g[q]!=9)g[q]=k});
 // 바닥: 빈 칸을 평평하게 고르고 보도를 깐다
 {const own=(u,v)=>{const q=gk(u,v);return q>=0&&g[q]!=9};for(let u=U0+5;u<U1;u+=10)for(let v=V0+5;v<V1;v+=10){let n=0,m=0;for(let a=-4.5;a<5;a+=1.5)for(let b=-4.5;b<5;b+=1.5){m++;if(own(u+a,v+b))n++}if(!n)continue;const[x,z]=P(u,v);if(n==m){level(x,z,10.4,10.4,RN,HY);F(u,v,RN,()=>B.walk.flat(0,.12,0,10.02,10.02,0xa09a8f,[[0,0],[2.5,0],[2.5,2.5],[0,2.5]]))}else for(let a=-4;a<5;a+=2)for(let b=-4;b<5;b+=2)if(own(u+a,v+b)){const[X,Z]=P(u+a,v+b);level(X,Z,2,2,RN,HY);F(u+a,v+b,RN,()=>B.walk.flat(0,.115,0,2.05,2.05,0xa09a8f,[[0,0],[.5,0],[.5,.5],[0,.5]]))}}}
 // 길바닥
 const RED=0xc2402f,AS=0x55585c,strip2=(p,o0,o1,y,m,c,t0=0,t1=1e9,gap=0,dash=0)=>{let run=0;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c1,d1]=p[i],l=hypot(c1-a,d1-b),du=(c1-a)/l,dv=(d1-b)/l,ex=gap?0:min(1.6,abs(o1)*.4),st=gap?gap:8;for(let t=gap?0:-ex;t<l+(gap?0:ex)-.1;t+=st){const e=gap?min(l,t+dash):min(l+ex,t+st);if(run+t<t0||run+e>t1)continue;const q=(t,o)=>{const[x,z]=P(a+du*t-dv*o,b+dv*t+du*o);return[x,HY+y,z]},k=col(c);chunk(q(t,0)[0],q(t,0)[2]);B[m].poly([q(t,o0),q(e,o0),q(e,o1),q(t,o1)],[0,1,0],k,[[o0/4,(run+t)/4],[o0/4,(run+e)/4],[o1/4,(run+e)/4],[o1/4,(run+t)/4]])}run+=l}};
 HST.forEach((s,i)=>{const y=.15+i*.003;if(s.k=='A'){strip2(s.p,-s.h-2,s.h+2,.135,'walk',0xb9b0a2);strip2(s.p,-s.h+.3,s.h-.3,y+.02,'flat',AS);strip2(s.p,-.1,.1,y+.05,'flat',0xf0b52c,0,1e9,5,2.6)}
  else if(s.k=='R'){strip2(s.p,-s.h,s.h,y,'walk',RED);strip2(s.p,-.18,.18,y+.03,'flat',0xf0e4d2,0,1e9,9,5);for(const q of[-1,1])strip2(s.p,q*s.h-.16,q*s.h+.16,y+.03,'flat',0xe9dccb)}
  else strip2(s.p,-s.h,s.h,y-.01,'walk',s.n=='클럽거리'?0x6a4a78:0x77757a)});
 // 정문 앞과 걷고싶은거리 어귀 건널목
 for(const v of[24,48,112])for(let i=0;i<9;i++)F(131+i,v,RN,()=>B.flat.flat(0,.27,0,.5,3,0xece6d8));
 // ── 이름난 건물: 실제 자리 ──
 const big=(n,u,v,w,d,h,fu,fv,c,m)=>{const ry=fac(fu,fv);put(u,v,w+1,d+1,fu,fv);const[x,z]=P(u,v);claim(x,z,w,d,ry);later(x,z,ry,HY+.1,()=>grand(w,d,h));if(n)BIG.push([x+(d/2+.3)*sin(ry),HY+min(h-3,15),z+(d/2+.3)*cos(ry),ry,n,c||'#ffffff',m||w*.8]);return[x,z]};
 // 양화로 어귀의 AK와 LC타워 자리는 비워 둔다 (07-c-hongdae2.js에서 짓는다)
 put(23,37,24,34,0,-1);put(40.2,32,11.4,24,0,-1);
 big('와이즈파쿠',61,27,11,13,44,0,-1,'#ff5a8a');big('엘쥐팰리스',76,26,17,12,58,0,-1,'#ffffff');big('머큐리 앰배서더',113,26.5,18,13,62,0,-1,'#ffd36a');big('H-CUBE',149,27,13,13,40,0,-1,'#59c8ff');
 big('서교 프루지오',123.4,85,26,9,55,1,0,'#8affc0',18);
 // 라이즈 호텔: 청동빛 세로 살
 {const[x,z]=P(165,27);put(165,27,16,15,0,-1);claim(x,z,15,14,RN+PI);later(x,z,RN+PI,HY,()=>{B.glassB.box(0,0,0,15,9,13.5,0x9fb0b8,0,12);B.conc.box(0,9,0,15,52,13,0x5d4a42,0,12);for(let i=0;i<7;i++)B.flat.box(-7.2+i*2.4,9,6.7,.45,52,.5,0x3a2f2b);B.flat.box(0,61,0,16,1.4,14,0x3a2f2b);B.neon.box(0,9,7,15,.2,.1,0xffc46a);B.flat.box(0,62.4,-2,8,3,6,0x8d9296);addCol(0,0,15,13.5,60)});BIG.push([x+7.1*sin(RN+PI),HY+56,z+7.1*cos(RN+PI),RN+PI,'RICE 라이스 호텔','#ffc46a',13]);LMK.push(['라이스 호텔',x,z])}
 // 상상이상마당: 주차장골목 끝
 const SN=[.832,-.555],SR=fac(-SN[0],-SN[1]),SU=[201.3+SN[0]*13,118.2+SN[1]*13],SM=P(...SU);put(...SU,21,15,-SN[0],-SN[1]);
 {const[x,z]=SM,ry=SR;claim(x,z,20,14,ry);later(x,z,ry,HY,()=>{B.flat.box(0,-5,0,20,5.2,14,0x8d867b);B.glassB.box(0,0,0,19,27,12,0xb8c8cc,0,12);B.flat.box(0,27,0,19.6,1,13,0xb9b5ab);// 물결처럼 뚫린 콘크리트 껍질
   for(let j=0;j<9;j++)for(let i=0;i<=24;i++){const a=i/24,x0=-9.6+a*19.2,ph=j*.8,f=t=>1.6+j*3+sin(t*7+ph)*.75,y0=f(a),y1=f(min(1,a+1/24)),t=.34+.2*sin(a*9+ph*2);if(i<24)B.flat.poly([[x0,y0-t,6.7],[x0+.82,y1-t,6.7],[x0+.82,y1+t,6.7],[x0,y0+t,6.7]],[0,0,1],col(0xc6c1b6))}for(let i=0;i<=8;i++){const x0=-9.6+i*2.4;for(let j=0;j<9;j++)B.flat.poly([[x0-.2+sin(j)*.5,1.4+j*3,6.72],[x0+.2+sin(j)*.5,1.4+j*3,6.72],[x0+.2+sin(j+1)*.5,4.4+j*3,6.72],[x0-.2+sin(j+1)*.5,4.4+j*3,6.72]],[0,0,1],col(0xb9b4a8))}
   B.lit.wall(0,.2,6.1,17,3.2,0,0xffffff,lUV(1));B.glow.flat(0,.25,9,20,8,0xffd9a0);addCol(0,0,19.4,13.4,28)});F2(SM,ry,()=>nameP('상상이상마당',4.6,7.3,'#b0342a'));LMK.push(['상상이상마당',x,z])}
 // 서교초등학교: 걷고싶은거리 뒤 넓은 운동장
 {const u=84,v=84,[x,z]=P(u,v);put(u,v,36,30,0,1,3);const[a,b]=P(u,v-9.5);claim(a,b,34,9,RN);later(a,b,RN,HY,()=>{B.flat.box(0,-4,0,34,4.2,9,0x8d867b);B.brick.box(0,0,0,34,12,8.6,0xb0664a,0,12);for(let f=0;f<4;f++){B.flat.box(0,f*3+2.7,4.35,34.2,.3,.3,0xe4ddcc);for(let i=0;i<11;i++)fw(-15+i*3,f*3+.8,4.3,2.3,1.6,0,3,0xe4ddcc,(i+f)%3==0)}entr(0,4.3,0xe4ddcc,0xffe6c0);roofL(34,8.6,12,{t:1,c:0xbdb6a8});addCol(0,0,34,9,12)});
  F(u,v+4.5,RN,()=>{B.flat.flat(0,.2,0,33,17,0xc9a877);for(let i=0;i<40;i++){const p=i/40*6.2832,q=(i+1)/40*6.2832,f=(t,r)=>[cos(t)*13*r,.24,sin(t)*6.4*r];B.flat.poly([f(p,1),f(q,1),f(q,.97),f(p,.97)],[0,1,0],col(0xf4efe4))}for(const s of[-1,1]){for(const e of[-1.8,1.8])box(s*14,.1,e,.12,2.2,.12,0xffffff);box(s*14,2.3,0,.12,.12,3.7,0xffffff)}box(13,.1,-4,.14,8,.14,0xd9dde0);B.paint.box(13.9,6.9,-4,1.7,1.1,.05,0xffffff);addCol(13,-4,.4,.4,8)});F(u,v-5,RN,()=>nameP('서교초등학교',3.9,.4,'#1b2f6b'));for(let i=0;i<8;i++)tree(...P(u-16+i*4.6,v+14.2),.9,1);CROWD.push({x,z,s:sin(RN),c:cos(RN),a:12,b:5,n:5});LMK.push(['서교초등학교',x,z])}
 // 정문: 홍익로가 끝나는 곳에 가운데가 크게 뚫린 홍문관
 const HG=[133,131];put(HG[0],HG[1],50,16,0,-1);put(HG[0],162,98,48,0,-1,3);
 {const[x,z]=P(HG[0],HG[1]),ry=RN+PI;claim(x,z,46,15,ry);later(x,z,ry,HY,()=>{const c=0xb9b1a2,D=14;for(const[a,w]of[[-14.6,16.8],[16.6,12.8]]){B.flat.box(a,-5,0,w,5.2,D,0x8d867b);B.conc.box(a,0,0,w,50,D,c,0,12);addCol(a,0,w,D,50);for(const s of[-1,1])for(let i=0;i<=5;i++)B.flat.box(a-w/2+i*w/5,.2,s*(D/2+.2),.45,50,.5,0x968e7f);for(let k=0;k<6;k++)B.neon.box(a+(a<0?1:-1)*(w/2+.05),2+k*3.1,0,.08,.16,D-1,0xffe2b0)}
    B.conc.box(2,22,0,16.4,28,D,c,0,12);B.flat.box(2,21.4,0,16.4,.7,D+.4,0x7c7469);for(const s of[-1,1])for(let i=0;i<=4;i++)B.flat.box(-5.9+i*4,22,s*(D/2+.2),.45,28,.5,0x968e7f);B.flat.box(0,50,0,47,1.6,D+1.2,0x8d867b);for(const s of[-1,1])B.flat.box(s*16,51.6,-1,9,3.4,8,0x8d9296);B.neon.box(0,49.8,D/2+.4,46,.2,.1,0xffd9a0);for(let i=0;i<4;i++)B.flat.box(2,.02+i*.02,D/2+1.5+i*1.4,15,.12,.7,0xd3cdbf);B.glow.flat(2,.25,D/2+4,22,14,0xffd9a0)});
  F(HG[0]-2,HG[1],ry,()=>nameP('홍익대학교',20.1,7.7));LMK.push(['홍익대학교',x,z])}
 // 교정: 문헌관, 인문사회관, 도서관, 체육관과 대운동장, 기숙사
 for(const[n,u,v,w,d,h,c]of[['문헌관',150,166,16,11,48,0xb0a999],['인문사회관',133,190,34,12,21,0x9c5a46],['중앙도서관',166,178,16,14,18,0xb0a999],['제1공학관',108,176,22,14,24,0x9c5a46],['학생회관',146,179,12,8,15,0x9c5a46],['조형관',100,193,20,10,18,0xa39d8f]]){const[x,z]=P(u,v);claim(x,z,w,d,RN+PI);later(x,z,RN+PI,HY,()=>{B.flat.box(0,-5,0,w,5.2,d,0x8d867b);B[c==0x9c5a46?'brick':'conc'].box(0,0,0,w,h,d,c,0,12);for(let f=1;f<h/3;f++)B.flat.box(0,f*3-.15,0,w+.2,.25,d+.2,0xbdb6a8);B.flat.box(0,h,0,w+.6,.8,d+.6,0xbdb6a8);for(let i=0;i<=w/4;i++)B.flat.box(-w/2+i*4,.2,d/2+.15,.5,h,.4,0xbdb6a8);entr(0,d/2,0xbdb6a8,0xffe6c0);roofL(w,d,h+.8,{t:1,c:0xbdb6a8});addCol(0,0,w,d,h)});F2([x,z],RN+PI,()=>nameP(n,4.3,d/2+.6,'#1b2f6b'))}
 F(112,154,RN,()=>{B.flat.flat(0,.2,0,38,24,0xb2503a);B.flat.flat(0,.22,0,31,18,0x5f9a45);for(let i=-2;i<=2;i+=2)B.flat.flat(i*5.2,.235,0,5.2,18,0x6fa850);for(const q of[-1,1]){B.mark.flat(q*15,.25,0,.2,18,0xf4f4f2);B.mark.flat(0,.25,q*9,30,.2,0xf4f4f2);box(q*15.2,.2,0,.12,2.4,5,0xf4f4f2)}B.mark.flat(0,.25,0,.2,18,0xf4f4f2)});
 F(146,148,RN,()=>{B.flat.geo(new T.TorusGeometry(2,.35,10,30),0,3,0,0xc23a30);B.flat.box(0,.1,0,3,.9,1.6,0x55595d);lawn(3,6,18,8);addCol(0,0,3,1.6,2)});for(let i=0;i<14;i++)tree(...P(i<7?137+i*1.2+(i%2)*14:95+(i-7)*13,i<7?144+i*4:203),1,i%2);
 // 홍익문화공원 놀이터: 정문 건너 세모난 터
 const PK=[157,114.5,RN];put(PK[0],PK[1],17,9,0,1,3);
 F(PK[0],PK[1],PK[2],()=>{B.flat.flat(0,.17,0,22,17,0x9a7a56);for(const s of[-1,1])box(s*10.8,.1,0,.5,.5,17,0x8f897f);box(0,.1,-8.3,22,.5,.5,0x8f897f);sub(-5,-2,.3,()=>{for(const a of[-1,1])for(const b of[-1,1])box(a,.1,b,.14,3,.14,0x3a7fc0);box(0,1.6,0,2.2,.14,2.2,0xe0a53a);B.flat.prism([[-1.4,3],[0,4],[1.4,3]],2.6,0xd8432f);B.flat.poly([[-.5,1.6,1.1],[.5,1.6,1.1],[.5,.2,3.8],[-.5,.2,3.8]],[0,.8,.5],col(0xf2c230))});sub(4,-3,0,()=>{for(const s of[-1.8,1.8])for(const q of[-.7,.7])beam(s*1,2.6,s*1+q*.01,.1,.12,.12,0x3a9a6a,q);box(0,2.6,0,3.8,.12,.12,0x3a9a6a);for(const s of[-.8,.8]){for(const q of[-.25,.25])box(s+q,.7,0,.03,1.9,.03,0x55595d);box(s,.66,0,.6,.06,.3,0x2b2f33)}});for(const s of[-7,-2,3,8])bench(s,6.4,PI);for(let i=0;i<4;i++)parasol(-8+i*5,3.4,[0xff4a7a,0x59c8ff,0xffc257,0x7dff9a][i])});
 // ── 길을 따라 늘어선 가게 ──
 let hn=0,dk=0;const DK=['wear','cafe','song','food','pc','conv'],C4=[0xff4a7a,0x59c8ff,0xffc257,0x7dff9a];
 // 지하철 출입구 자리를 먼저 비운다
 const EX=[['9',86.5,23.5,1,0],['8',53,23.5,-1,0]];for(const[,u,v]of EX)put(u,v,4.6,8,0,1,3);
 const line=(p,h0,sd,o)=>{let hold=0;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],l=hypot(c-a,d-b),du=(c-a)/l,dv=(d-b)/l,nu=-dv*sd,nv=du*sd;let t=hold;while(t<l-3){let ok=0;for(const w of o.w){for(const q of o.d){const m=t+w/2,u=a+du*m+nu*(h0+q/2),v=b+dv*m+nv*(h0+q/2);if(m>l+2)continue;if(!can(u,v,w-.3,q-.3,-nu,-nv))continue;put(u,v,w,q,-nu,-nv);const h=3*Math.round(R1(o.h[0],o.h[1])),ry=fac(-nu,-nv),[x,z]=P(u,v);claim(x,z,w,q,ry);
    let dr=null;if(o.door&&w>7.5&&(hn%2==0||dk==0)&&dk<12){dr=DK[dk++%6];setP(x,HY+.12,z,ry);door(dr,0,q/2+1.2);nameP(DN[dr],4.42,q/2+.4,DC[dr]);XF=null}
    const k=hn++,ne=R1(),rf=R1(),R=o.k=='R';later(x,z,ry,HY+.12,()=>{shop(w-.2,q,h,{k:1});if(dr)doorway(q);const f=q/2;if(ne<(R?.7:.35))for(const e of[-1,1])B.neon.box(e*(w/2-.2),3.7,f+.3,.07,h-4,.07,C4[k%4]);if(rf<.35&&w>7){const Y=XF.y;XF.y+=h+.2;for(let i=0;i<3;i++)parasol(-w/3+i*w/3,f-2,C4[(i+k)%3]);XF.y=Y;bulbs(-w/2+.4,h+2.6,f-.4,w/2-.4,h+2.6,f-.4,9,[0xffe2a0,...C4],.5)}});
    t+=w+.25;ok=1;break}if(ok)break}if(!ok)t+=1}hold=max(0,t-l)}};
 line([[46,0],[203,0]],19.8,1,{w:[12,10,8],d:[13,11,9],h:[7,13]});
 const OR=['걷고싶은거리','주차장골목','홍익로','와우산로','클럽거리','잔다리로','역앞길','와우산로23길','양화로16길','양화로18길','와우산로27길','홍익로5길','와우산로29길','와우산로29가길','홍익로2길'];
 for(const n of OR){const s=HST.find(s=>s.n==n),k=s.k,o=k=='R'?{w:[10,8.5,7,5.6],d:[10.5,9,7.5,6],h:[3,6],door:1,k}:k=='A'?{w:[11,9,7.5,6],d:[11,9,7,5.5],h:[3,7],door:n=='홍익로',k}:{w:[9,7.5,6,5],d:[10,8,6.5,5],h:[2,5],door:n=='클럽거리',k};for(const q of[1,-1])line(s.p,s.h+(k=='A'?2.3:.6),q,o)}
 // 남은 안마당: 나무와 화단
 {let n=0;for(let u=26;u<216;u+=5.5)for(let v=22;v<200;v+=5.5){const a=u+R1(-1,1),b=v+R1(-1,1);if(!can(a,b,3.2,3.2,0,1))continue;put(a,b,3,3,0,1,3);if(n++%3==2)F(a,b,RN,()=>{box(0,.1,0,2.6,.5,1,0x9d9688);for(const q of[-.8,0,.8])B.flat.geo(SPH,q,.8,0,LWR.gn[n%3],.55,.5,.5)});else tree(...P(a,b),.85,n%2)}}
 // 지하철 9번, 8번 출구
 for(const[n,u,v,s]of EX)F(u,v,RN+PI,()=>{for(const s of[-1,1]){B.glass.box(s*1.5,.15,0,.12,1.3,5.6,0xb8d0d4,0,12);B.flat.box(s*1.5,1.4,0,.16,.1,5.6,0xc9cfd2)}B.flat.box(0,3,.3,3.6,.2,6.6,0xd9dcdd);for(const s of[-1,1])for(const q of[-2.4,2.6])B.flat.box(s*1.5,.1,q,.14,3,.14,0xb9bfc3);B.flat.box(0,.13,.2,2.7,.05,5.2,0x15181a);for(let i=0;i<6;i++)B.flat.box(0,.15,2.4-i*.8,2.6,.05,.3,0x6d7174);B.neon.box(0,2.95,.3,2.6,.05,5,0xf2f8ff);nameP('홍대입구역 '+n,3.1,3.72,'#00a44a');addCol(0,-1,3.4,4.6,3)});
 const arch=(u,v,ry,w,t,c)=>F(u,v,ry,()=>{for(const s of[-1,1]){box(s*w/2,0,0,.6,6.6,.6,0x2a2c30);B.neon.box(s*w/2,.3,.34,.1,6,.05,0xff4a5a);addCol(s*w/2,0,.6,.6)}box(0,6.4,0,w+.6,1.5,.5,0x2a2c30);const a=atan2(XF.s,XF.c);for(const s of[1,-1])BIG.push([XF.x+s*.32*XF.s,XF.y+7.15,XF.z+s*.32*XF.c,a+(s<0?PI:0),t,c,w*.9])});
 const ST=n=>HST.find(s=>s.n==n),on=(s,d,o=0)=>{let i=1,[a,b]=s.p[0],[c,e]=s.p[1],l;for(;;){[a,b]=s.p[i-1];[c,e]=s.p[i];l=hypot(c-a,e-b);if(d<=l||i==s.p.length-1)break;d-=l;i++}const du=(c-a)/l,dv=(e-b)/l;return[a+du*d-dv*o,b+dv*d+du*o,fac(du,dv)]},onF=(s,d,o,r,fn)=>{const[u,v,a]=on(s,d,o);F(u,v,a+r,fn)};
 const W=ST('걷고싶은거리'),K=ST('주차장골목'),CB=ST('클럽거리');
 {const at2=(s,d,w,t,c)=>{const[u,v,a]=on(s,d);arch(u,v,a,w,t,c)};at2(W,W.L-9,10.4,'홍대 걷고싶은거리','#ff5a6a');at2(W,4,10.4,'RED ROAD R2','#ffd36a');at2(K,8,10.4,'RED ROAD R4','#ffd36a');at2(K,K.L-5,10.4,'RED ROAD R6','#ffd36a');at2(CB,4,5,'클럽거리','#c27aff');arch(135,27,RN+PI,15,'홍익로 · HONGIK-RO','#59c8ff')}
 // 거리 살림: 전구, 버스킹, 노점, 주차장골목의 차, 네컷사진
 for(const s of[W,K])for(let d=7;d<s.L-6;d+=7.4)onF(s,d,0,0,()=>bulbs(-4.8,6.3,-1.5,4.8,6.3,1.5,11,[0xffe2a0,0xffe2a0,0xff4a7a,0x59c8ff],1.1));
 for(let d=8;d<CB.L-4;d+=6)onF(CB,d,0,0,()=>bulbs(-2.4,5.4,-1,2.4,5.4,1,7,[0xc27aff,0xff4a7a,0x59c8ff],.6));
 [[25,1],[54,0],[80,1]].forEach(([d,k])=>onF(W,d,-2.6,PI/2,()=>{box(0,.1,-.6,5,.36,2.4,0x2a2c33);B.neon.box(0,.4,.62,5,.07,.06,0xff4a7a);for(const q of[-1,1])box(q*2.1,.46,-1.4,.7,1.5,.6,0x15161a);addCol(0,-.6,5,2.4,.4);const[m,n]=xw(0,-.5);BUSK.push({x:m,z:n,h:atan2(XF.s,XF.c),y:.36,k});B.glow.flat(0,.26,2.4,10,8,k?0x59c8ff:0xff7a9a)}));
 [[34,'떡볶이 한 접시 (₩5,000)',5000,45,0xe0453a,W],[66,'붕어빵 세 개 (₩3,000)',3000,30,0xe0a53a,W],[30,'닭꼬치 (₩4,000)',4000,40,0x3a7fc0,K]].forEach(([d,t,p,h,c,s])=>{const[u,v,a]=on(s,d,3);F(u,v,a-PI/2,()=>stall(0,0,0,c,t,p,h))});
 for(let i=0;i<6;i++)onF(K,40+i*7.2,0,0,()=>{pcar(0,0,0);addCol(0,0,1.9,4.2,1.4);for(const s of[-1,1])B.flat.box(0,.24,s*2.9,2.4,.02,.1,0xf2efe6)});
 onF(W,44,-3,PI/2,()=>{box(0,.1,0,2.4,2.5,1.4,0xe9e2e6);B.neon.box(0,2.2,.73,2.2,.4,.06,0xff7ac0);box(0,.2,.72,1.1,1.9,.04,0x8a5fc0);addCol(0,0,2.4,1.4,2.6);door('photo',0,1.5)});
 for(let i=0;i<8;i++)for(const s of[-1,1])if(abs(28+i*12-51)>7)tree(...P(135+s*6.2,28+i*12),.8,1,0);
 {const c=(s,d,a,b,n)=>{const[u,v,r]=on(s,d),[x,z]=P(u,v);CROWD.push({x,z,s:sin(r),c:cos(r),a:b,b:a,n})};c(W,26,20,3.6,18);c(W,72,20,3.6,18);c(K,22,16,3.4,14);c(K,62,16,3,8);c(CB,24,20,1.5,9);c(ST('홍익로'),50,40,6.4,12);const[x,z]=P(133,121);CROWD.push({x,z,s:sin(RN),c:cos(RN),a:16,b:2,n:6})}
 LMK.push(['홍대 걷고 싶은 거리',...P(69,46.5)]);
 // 남은 자리는 다른 건물이 들어서지 않게 막는다
 for(let u=U0;u<U1;u+=1)for(let v=V0;v<V1;v+=1){const q=gk(u,v);if(g[q]==9)continue;const k=gi(...P(u,v));if(!occ[k])occ[k]=3}}
