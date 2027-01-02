/* ───────── 큰 연출 ─────────
   막이 바뀔 때의 도시 영상과 막 제목, 임무를 여는 세 가지 카메라, 명소 발견, 수배 단계 상승, 결말 영상 */
// 명소 하나를 도는 카메라: 가리는 것이 가장 적은 방향을 골라 돈다
function orb(d,x,z,r,h,lh,o={}){let a,k;return{d,in(){chT=0;const y=hgt(x,z);let b=-1;for(let i=0;i<24;i++){const q=(o.a??.6)+i*.262*(i%2?1:-1),p=[x+sin(q)*r,max(y+h,hgt(x+sin(q)*r,z+cos(q)*r)+2),z+cos(q)*r],v=abs(p[0])>MX-10||abs(p[2])>MZ-10||solid(p[0],p[2],p[1])?0:sight([x+sin(q)*r*.2,y+lh,z+cos(q)*r*.2],p,null,false);if(v>b+.02){b=v;a=q}if(v>=1)break}k=max(.45,b);if(o.go)o.go()},f(t){const y=hgt(x,z),b=a+(o.v??.35)*(t-.5),q=r*k*lerp(1.12,.92,t);if(o.tod)tod=lerp(...o.tod,t);camTo([x+sin(b)*q,y+lerp(h*(o.h0??.8),h,eo(t)),z+cos(b)*q],[x,y+lh,z],lerp(o.f0??50,o.f1??42,t))},...o.s}}
const lmO=(n,d,r,h,lh,o)=>{const l=LMK.find(l=>l[0]==n);return l?orb(d,l[1],l[2],r,h,lh,o):null};
const CHP={'1막':()=>[lmO('흥인지문',2.6,58,14,9,{a:2.4}),lmO('보신각',2.4,46,10,7)],'2막':()=>[lmO('코엑스',2.6,120,60,30,{v:.3}),lmO('롯데월드타워',2.4,230,60,130,{v:.25,h0:.3})],'3막':()=>[lmO('63빌딩',2.6,190,50,100,{h0:.2}),lmO('롯데월드타워',2.6,210,190,170,{v:.5})],'결말':()=>[lmO('남산서울타워',2.8,190,90,90,{v:.4}),lmO('광화문',2.6,70,16,14,{a:PI})]};
function chap(a,b){const e=$('chap');e.hidden=true;e.children[0].textContent=a;e.children[1].textContent=b;void e.offsetWidth;e.hidden=false;if(!smp('brm',.55))boom();smp('hit',.6,.9)}
function chapIn(m,k){const c=CHP[m.act.split(' ')[0]];if(!c||k&&MIS[k-1]&&MIS[k-1].act==m.act)return[];const l=c().filter(Boolean);if(!l.length)return[];const i0=l[0].in;l[0].fi=.8;l[0].in=()=>{i0();chap(m.act.split(' ')[0],m.act.split(' ').slice(1).join(' ')||m.n)};const z=l[l.length-1],i1=z.in;if(l.length>1)z.in=()=>{i1();smp('who',.35)};z.fo=.45;return l}
// 임무를 여는 카메라: 내려앉기, 길에서 다가가기, 높은 데서 휘감아 내리기. 마지막은 주인공을 낮게 올려다본다
function openCam(k){const q=k%3;if(q==1){let a,v;return{d:3.2,in(){[a,v]=openSky(20,1.6,1.4,.1)},f(t){const e=eo(t),r=lerp(20,5.5,e)*v,b=a+.12*(t-.5);camTo([P.x+sin(b)*r,P.gy+lerp(.5,1.3,e),P.z+cos(b)*r],[P.x,P.gy+lerp(3,1.3,e),P.z],lerp(52,38,e))}}}return q==2?crane(70,85,13,4,3.6,{spin:1.3,f0:50,f1:38}):crane(62,54,20,10,3.4,{spin:.35})}
function heroShot(){let a,v;return{d:2,in(){smp('hit',.5,1.1);const t=sight([P.x,P.gy+1.3,P.z],[P.x+sin(P.h+.45)*3,P.gy+.5,P.z+cos(P.h+.45)*3],null,false);if(t>=1){a=P.h+.45;v=1}else[a,v]=openSky(3.2,.4,1.3,.2)},f(t){const r=lerp(3.4,2.5,eo(t))*max(.5,v);camTo([P.x+sin(a+t*.12)*r,P.gy+lerp(.45,.9,t),P.z+cos(a+t*.12)*r],[P.x,P.gy+1.35,P.z],lerp(40,34,t));grade.df=.7},fo:.25}}
// 명소 발견: 처음 간 곳의 이름을 크게 띄운다 (기록과 상금은 13-hud.js의 lmSee)
let fdS=0;function findLm(n,k,all){const e=$('find');e.hidden=true;e.children[0].textContent='명소 발견';e.children[1].textContent=n;e.children[2].textContent=`${k} / ${all}   ₩50,000`;void e.offsetWidth;e.hidden=false;fdS=4.6;smp('shm',.3);if(k==all){big('한성의 발자국','모든 명소를 찾았다');P.money+=10000000;smp('win',.5)}}
// 수배 단계가 오르면 화면 가장자리가 빨갛고 파랗게 번쩍인다
let wvO=0;function wantFx(){if(wanted==wvO)return;const up=wanted>wvO;wvO=wanted;if(!up||!opt.cin||cutQ||cine)return;const e=$('wvf');e.className='';void e.offsetWidth;e.className='on';smp('hit',.25+wanted*.07,1.15);if(wanted>=3){smp('brm',.3,1.1);slowmo(.45,.5)}}
function grandStep(dt){if(fdS>0&&(fdS-=dt)<=0)$('find').hidden=true;wantFx()}
// 결말: 밤이 걷히고 도시에 아침이 온다. 음악은 인트로의 절정에서 마지막 화음까지
let fnM=null;function finale(cb){if(!opt.cin)return cb();rain=0;fnM=bgIntro(10*2.397);if(!fnM)boom();const T=[3.6,6.9];
 play([crane(9,1.5,26,12,4.8,{f0:36,f1:44,spin:.6}),lmO('남산서울타워',4.8,230,120,85,{v:.4,tod:[T[0],5.4]}),lmO('국회의사당',4.8,120,50,18,{v:.3,tod:[5.4,6.1]}),lmO('롯데월드타워',4.8,260,130,140,{v:.35,tod:[6.1,6.6]}),{...crane(30,26,90,92,4.8,{f0:44,f1:54,spin:.4}),fo:1.4}].filter(Boolean),()=>{$('fade').style.opacity=0;if(fnM){fnM();fnM=bgIntro(18*2.397+4.6)}cb()})}
