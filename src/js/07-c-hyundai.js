/* ───────── 현대자동차그룹 양재 본사 ─────────  (07-buildings.js의 블록이 이어진다)
   21층 쌍둥이 탑(동관 현대, 서관 기아)과 둘을 잇는 1층 로비, 8층 주차동. 윤곽과 높이는 OpenStreetMap(가로 배율 .62, 높이 108m를 88m로).
   실제처럼 양재 네거리 남서쪽에 길을 바라보고 선다. 외벽과 로비 생김새는 어림이다. 로비의 전시차는 HQC에 적고 21-loop.js가 가까울 때 세운다
   u: 서쪽 +, v: 길 쪽 + */
{const RY=atan2(-.275,-.961),J=E.find(e=>e.nm=='태봉로'),JN=J.q.reduce((m,q)=>E.filter(e=>e!==J&&e.nm=='양재대로').some(e=>e.q.some(r=>hypot(r[0]-q[0],r[1]-q[1])<1))?q:m,J.q[J.q.length-1]),X=JN[0]-.961*75+.275*56,Z=JN[1]+.275*75+.961*56,C=cos(RY),S=sin(RY),W=(u,v)=>[X+u*C+v*S,Z-u*S+v*C];
 const rn=nearRoad(...W(0,50),e=>e.nm=='태봉로'),Y=roadY(rn.e,rn.s)+.28,H0=10.5,F=21;
 level(...W(17,2),132,80,RY,Y);
 const lt=(u,v,ry,fn,y=Y)=>{const[x,z]=W(u,v);later(x,z,RY+ry,y,fn)},cl=(u,v,w,d,h,y=0,up=0)=>{const[x,z]=W(u,v);setP(x,Y+y,z,RY);colUp=up;addCol(0,0,w,d,h);colUp=0;XF=null},
  mk=(u0,u1,v0,v1,o)=>{for(let u=u0;u<=u1;u++)for(let v=v0;v<=v1;v++){const k=gi(...W(u,v));if(!GK[k])occ[k]=o}},mp=(u0,u1,v0,v1)=>mapB.push([...W((u0+u1)/2,(v0+v1)/2),u1-u0,v1-v0,RY]);
 // 아래에서 올려다보는 면 (box는 밑면이 없다)
 const dn=(m,x,y,z,w,d,c)=>B[m].poly([[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],[0,-1,0],col(c),[[0,0],[w/4,0],[w/4,d/4],[0,d/4]]);
 const GR=0x9b9c98,GR2=0x85888a,GL=0x6f93a8;
 mk(-50,84,-36,46,3);mk(-43,42,-17,19,1);mk(46,78,-26,4,1);mp(-42,41,-16,18);mp(46,78,-26,4);
 // ── 마당 ──
 lt(0,0,0,()=>{XF=null;for(let u=-50;u<84;u+=4)for(let v=-36;v<46;v+=4){const P=[[u,v],[u,v+4],[u+4,v+4],[u+4,v]].map(p=>W(...p));if(P.some(p=>GK[gi(...p)]))continue;chunk(...P[0]);const dr=v>=28&&v<36||u>=78&&v>-30;B[dr?'flat':'walk'].poly(P.map(([x,z])=>[x,Y+.06,z]),[0,1,0],col(dr?0x56585a:(floor(u/4)+floor(v/4))&1?0x8a8a85:0x7f8079),[[u/3.2,v/3.2],[u/3.2,(v+4)/3.2],[(u+4)/3.2,(v+4)/3.2],[(u+4)/3.2,v/3.2]])}});
 // ── 탑 ──
 const logoH=(g,x,y,s,c)=>{g.save();g.translate(x,y);g.strokeStyle=c;g.lineWidth=s*.1;g.beginPath();g.ellipse(0,0,s*.95,s*.52,-.06,0,7);g.stroke();g.lineWidth=s*.17;g.beginPath();g.moveTo(-s*.42,s*.38);g.lineTo(-s*.2,-s*.38);g.moveTo(s*.2,s*.38);g.lineTo(s*.42,-s*.38);g.moveTo(-s*.33,s*.1);g.quadraticCurveTo(0,-s*.02,s*.33,-s*.12);g.stroke();g.restore()},
  logoK=(g,x,y,s,c)=>{g.save();g.translate(x,y);g.strokeStyle=c;g.lineWidth=s*.16;g.lineJoin=g.lineCap='butt';const L=p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0]*s,q[1]*s):g.moveTo(q[0]*s,q[1]*s));g.stroke()};L([[-1.25,.45],[-1.25,-.45]]);L([[-.62,-.45],[-1.17,.02],[-.55,.45],[.0,-.45],[0,.45]]);L([[0,.45],[.62,-.42],[1.2,.45]]);g.restore()};
 const tower=(u0,u1,v0,v1,h,sg)=>{const w=u1-u0,d=v1-v0,cu=(u0+u1)/2,cv0=(v0+v1)/2,fh=(h-H0)/(F-3);cl(cu,cv0,w,d,h-H0+5,H0,1);
  lt(cu,cv0,0,()=>{for(let s=0;s<4;s++)sub(0,0,s*PI/2,()=>{const l=s%2?d:w,o=(s%2?w:d)/2,hh=h-H0;
    B.glassB.wall(0,H0,o,l,hh,0,GL,[[0,0],[l/7,0],[l/7,hh/7.2],[0,hh/7.2]]);
    for(let f=0;f<=F-3;f++)box(0,H0+f*fh-.35,o+.06,l,f%6==0?1.1:.62,.22,f%6==0?GR:GR2);
    // 모서리와 가운데의 돌 기둥, 그 사이 세로 살
    for(const e of[-1,1]){box(e*(l/2-1.1),H0,o+.1,2.3,hh,.5,GR);box(e*l*.17,H0,o+.1,1.1,hh,.5,GR)}
    const n=Math.round(l/(touch?3.4:1.7));for(let k=1;k<n;k++)box(-l/2+k*l/n,H0,o+.05,.12,hh,.24,0x77838b);
    // 꼭대기: 한 단 들어간 유리 왕관과 이름
    box(0,h,o-1.2,l-2.4,4.6,.5,0x3d4a54);box(0,h-.4,o+.15,l+.6,.9,.9,GR);box(0,h+4.6,o-1.1,l-2,.5,.8,GR);});
   B.flat.box(0,h-.2,0,w-1,.3,d-1,0x777b7c);box(-w*.2,h,-d*.1,8,3.4,7,0x8a8e8f);B.flat.geo(new T.CylinderGeometry(5,5,.3,24),w*.2,h+3.5,0,0x62686b);box(w*.2,h,0,7,3.4,7,0x8a8e8f)});
  // 이름: 앞뒤와 바깥 옆면
  for(const[v,r,l]of[[v1-.9,0,w],[v0+.9,PI,w]]){const[x,z]=W(cu,v);later(x,z,0,0,()=>label(l*.62,4.1,x+sin(RY+r)*.05,Y+h+2.35,z+cos(RY+r)*.05,RY+r,(g,a,b)=>{g.fillStyle='#35424c';g.fillRect(0,0,a,b);if(sg=='H'){logoH(g,a*.15,b*.5,b*.72,'#e9eef2');g.fillStyle='#f4f7f9';g.font=`900 ${b*.66}px Arial,${FONT}`;g.fillText('HYUNDAI',a*.62,b*.54,a*.68)}else logoK(g,a*.5,b*.5,b*.72,'#f4f7f9')},1))}};
 tower(-41,-3,-15,13,90,'H');tower(6,40,-14,12,86,'K');
 // ── 로비: 두 탑을 잇는 길고 높은 유리 홀. 문 세 곳으로 걸어서도 차로도 드나든다 ──
 const DR=[[-22,7],[1.5,7],[23,7]],U0=-42,U1=41,V0=-16,V1=18;
 {const seg=[];let a=U0;for(const[c,w]of DR){seg.push([a,c-w/2]);a=c+w/2}seg.push([a,U1]);
  for(const[p,q]of seg){cl((p+q)/2,V1,q-p,.5,H0);lt((p+q)/2,V1,0,()=>{const l=q-p;B.clr.wall(0,.1,0,l,H0-.3,0,0xbfd6de);B.clr.wall(0,.1,0,l,H0-.3,PI,0xbfd6de);const n=Math.round(l/3);for(let k=0;k<=n;k++)box(-l/2+k*l/n,0,0,.2,H0,.34,0xa5abae);for(const y of[0,3.4,6.9])box(0,y,0,l,.18,.3,0x8f979b)})}
  for(const[c,w]of DR)lt(c,V1,0,()=>{B.clr.wall(0,3.9,0,w,H0-4.1,0,0xbfd6de);box(0,3.7,1.7,w+1.6,.35,4.4,GR);dn('neon',0,3.68,1.7,w,3.6,0xfff0d2);for(const s of[-1,1])box(s*(w/2+.1),0,0,.35,H0,.5,GR)});
  // 양옆과 뒷벽
  for(const[u,v,l,r]of[[U0,1,V1-V0,-PI/2],[U1,1,V1-V0,PI/2],[-.5,V0,U1-U0,PI]]){lt(u,v,r,()=>{B.glassB.wall(0,0,.1,l,H0,0,GL,[[0,0],[l/7,0],[l/7,1.5],[0,1.5]]);B.flat.wall(0,0,-.1,l,H0,PI,0x9c9a92);const n=Math.round(l/5.5);for(let k=0;k<=n;k++)box(-l/2+k*l/n,0,.12,.9,H0,.5,GR);box(0,0,.14,l,.9,.5,GR2)});if(r==PI)cl(u,v,l,.6,H0);else cl(u,v,.6,l,H0)}
  cl(-.5,1,U1-U0,V1-V0,1.4,H0,1);
  lt(-.5,1,0,()=>{const w=U1-U0,d=V1-V0;box(0,H0,0,w+1.6,1.3,d+1.6,GR);dn('flat',0,H0-.04,0,w-.4,d-.4,0xa9a79f);box(0,H0+1.3,0,w+.6,.15,d+.6,0x6f7476);
   // 바닥: 밝은 돌과, 두 회사를 잇는 가운데 통로
   B.flat.box(0,-.2,0,w-.4,.32,d-.4,0x8a877e);B.flat.box(0,.1,3.4,w-1,.035,4.2,0x5a5f62);
   for(let k=0;k<(touch?7:13);k++)for(const z of[-9,0,8.5])dn('neon',(k-(touch?3:6))*(touch?11.5:6.2),H0-.1,z,touch?6:3.6,1,0xfff3dc);
   for(let x=-36;x<=36;x+=12)for(const z of[-6.5,10.5]){B.flat.geo(CYL,x,H0/2,z,0x9c9a92,.52,H0,.52);B.flat.geo(CYL,x,.25,z,0x55585a,.62,.5,.62)}});
  for(let x=-36;x<=36;x+=12)for(const z of[-6.5,10.5])cl(x-.5,z+1,1,1,H0)}
 // 승강기 벽, 안내 데스크, 벽 글씨
 for(const[u,w,n,c,sg]of[[-22,26,'HYUNDAI MOTOR COMPANY','#0c2c54','H'],[23,22,'KIA CORPORATION','#1b1f22','K']]){cl(u,-12.4,w,4.4,H0);cl(u,-5.6,6.6,1.3,1.2);
  lt(u,-12.4,0,()=>{B.flat.box(0,0,0,w,H0-.3,4.4,0x8b867b);for(let k=-2;k<=2;k++){box(k*4,0,2.24,2.5,3,.1,0x4d5357);box(k*4,.1,2.3,2.1,2.7,.06,0xa7adb0);box(k*4,.1,2.34,.05,2.7,.03,0x565c60);B.neon.box(k*4,3.15,2.3,.7,.25,.05,0xffb34a)}
   sub(0,6.8,0,()=>{B.paint.box(0,0,0,6.4,1.1,1.1,0xc3c0b6);B.paint.box(0,1.1,0,6.7,.08,1.3,0x3a3f42);B.neon.box(0,.12,.58,6.2,.06,.03,0x9fd4ff);for(const s of[-1.6,1.6]){box(s,1.18,-.1,.6,.42,.05,0x15191c);B.flat.geo(SPH,s,1.45,-.9,0xc9a184,.15,.19,.16);B.flat.geo(SPH,s,1.02,-.9,sg=='H'?0x1c3354:0x2a2d30,.27,.34,.18);B.flat.geo(SPH,s,1.53,-.96,0x17130f,.165,.15,.17)}})});
  const[x,z]=W(u,-10.05);later(x,z,0,0,()=>label(w*.8,2.6,x,Y+6.2,z,RY,(g,a,b)=>{g.fillStyle='#7f7a6f';g.fillRect(0,0,a,b);if(sg=='H')logoH(g,a*.14,b*.5,b*.56,c);else logoK(g,a*.15,b*.5,b*.42,c);g.fillStyle=c;g.font=`800 ${b*.36}px Arial,${FONT}`;g.fillText(n,a*.62,b*.52,a*.68)},1))}
 // 전시대: [u, v, 방향, 회사]. 차는 21-loop.js의 hqStep이 세운다
 for(const[u,v,r,k]of[[-35,2,.5,0],[-28,13,-.5,0],[-15.5,13,.5,0],[-9,2,-.6,0],[-17,1,.35,0],[10.5,2,.6,1],[16.5,13.3,-.45,1],[29.5,13,.5,1],[35,2,-.5,1]]){const[x,z]=W(u,v);HQC.push({x,z,y:Y,h:RY+r,k});lt(u,v,0,()=>{B.paint.geo(new T.CylinderGeometry(3.1,3.1,.05,36),0,.14,0,k?0x2c3033:0x2f3d4c);B.neon.geo(new T.TorusGeometry(3.12,.03,5,40).rotateX(PI/2),0,.16,0,k?0xff8a6a:0x8fd0ff)});lt(u+2.9,v+2.4,0,()=>{box(0,0,0,.08,1.1,.08,0x3a3f42);box(0,1.05,.02,.5,.36,.05,0x15191c);B.neon.box(0,1.08,.05,.44,.3,.01,k?0xffc9b8:0xbfe4ff)})}
 // 카페와 소파
 for(const s of[-1,1])for(const q of[0,1]){lt(1.5+s*(3.4+q*.2),-8-q*3.4,0,()=>{box(0,.1,0,2.4,.42,1,0x4b5258);box(0,.5,-.42,2.4,.5,.2,0x40474c);});cl(1.5+s*(3.4+q*.2),-8-q*3.4,2.4,1,.7)}
 lt(1.5,-13.4,0,()=>{B.paint.box(0,0,0,7,1.15,1.2,0x6b4a30);box(0,1.15,0,7.2,.08,1.4,0x2e2a26);B.neon.box(0,2.6,-1.3,6,1.1,.1,0xffe2b0)});cl(1.5,-13.4,7,1.3,1.3);{const[x,z]=W(1.5,-10.6);STAL.push([x,z,'본사 로비 카페 아메리카노 (₩3,500, 체력 30)',3500,30])}
 // ── 주차동: 8층 ──
 {const u0=46,u1=78,v0=-26,v1=4,cu=62,cv1=-11,w=32,d=30;cl(cu,cv1,w,d,25);lt(cu,cv1,0,()=>{for(let f=0;f<=8;f++){box(0,f*3-.2,0,w,.45,d,GR);if(f<8)for(let s=0;s<4;s++)sub(0,0,s*PI/2,()=>{const l=s%2?d:w,o=(s%2?w:d)/2;box(0,f*3+.25,o-.15,l,.95,.18,s%2?0x8b9093:0x95999a);for(let k=0;k<=5;k++)box(-l/2+k*l/5,f*3,o-.3,.6,3,.6,GR2);if(!touch&&f<7)for(let k=0;k<5;k++)if(hs2(k+f*7,s)>.35)B.paint.box(-l/2+(k+.5)*l/5,f*3+.7,o-3,1.8,1,3.6,[0xb9bcbd,0x2b2e31,0x6d7478,0x2e466e,0x8b2c28][(k*3+f+s)%5])})}B.flat.box(0,.2,0,w-1,24,d-8,0x23272a);box(-w*.3,24,0,5,3.2,6,GR);box(0,0,d/2+.1,9,3.1,.3,0x15181a);B.neon.box(0,3.2,d/2+.15,8,.5,.12,0x6fb6ff)});const[x,z]=W(cu,v1+.25);BIG.push([x,Y+21.5,z,RY,'P  주차동','#dfeaf2',9])}
 // ── 앞마당: 이름돌, 깃대, 회차로 화단 ──
 {const u=1.5,v=25;lt(u,v,0,()=>{B.gr.box(0,-.3,0,13,.7,2.6,0x77746c,0,3.2);B.flat.box(0,.4,0,11.5,1.9,.7,0x8c8c86)});cl(u,v,13,2.6,2.3);const[x,z]=W(u,v+.37);later(x,z,0,0,()=>label(11,1.5,x,Y+1.38,z,RY,(g,a,b)=>{g.fillStyle='#8c8c86';g.fillRect(0,0,a,b);g.fillStyle='#0c2c54';g.font=`900 ${b*.5}px ${FONT}`;g.fillText('현대자동차그룹',a*.3,b*.54,a*.5);g.font=`800 ${b*.3}px Arial,${FONT}`;g.fillText('HYUNDAI MOTOR GROUP',a*.77,b*.55,a*.42)},1))}
 for(let i=0;i<3;i++){const u=-7+i*3.2-4.5;lt(u,25.5,0,()=>{cyl(.07,.11,12,0,0,0,0xb2b8bb);if(i==1)flagKR(1.5,11,0,.9);else{B.flat.box(1.4,10.7,0,2.6,1.7,.05,i?0x1d2226:0x0c2c54);B.flat.box(1.4,10.7,0,1.4,.34,.07,0xdfe4e7)}B.gr.box(0,-.2,0,1,.6,1,0x85827a,0,3.2)});cl(u,25.5,.6,.6,8)}
 for(const[u,v]of[[-46,24],[-38,24],[-30,24],[30,24],[38,24],[44,22],[-47,10],[-47,-2],[-47,-14],[-40,-24],[-26,-24],[-12,-24],[4,-24],[18,-24],[32,-24],[-46,40],[-30,40],[-14,40],[14,40],[30,40],[46,40],[62,24],[72,24],[62,14]]){const[x,z]=W(u,v),k=gi(x,z);if(GK[k]||occ[k]==1)continue;lt(u,v,0,()=>{B.gr.box(0,-.2,0,2.6,.6,2.6,0x85827a,0,3.2);B.flat.box(0,.38,0,2.3,.06,2.3,0x4b6a34)});tree(x,z,.95,[0,1,0,2][abs(u*3+v|0)%4],1)}
 for(const u of[-26,-18,19,27])lt(u,22.6,0,()=>{box(0,.35,0,2.4,.12,.7,0x6d4a30);for(const s of[-.9,.9])box(s,0,0,.12,.4,.6,0x3c4245)});
 for(const u of[-40,-20,-6,10,24,42])lt(u,37.5,0,()=>{cyl(.07,.1,5,0,0,0,0x3a4146);B.neon.box(0,4.9,.5,.3,.1,1.1,0xfff0d0)});
 {const[x,z]=W(-10,24);CROWD.push({x,z,s:S,c:C,a:26,b:3,n:touch?4:8})}{const[x,z]=W(0,6);CROWD.push({x,z,s:S,c:C,a:30,b:2,n:touch?4:8})}
 LMK.push(['현대자동차 본사',...W(-22,21)],['기아 본사',...W(23,21)]);
}
