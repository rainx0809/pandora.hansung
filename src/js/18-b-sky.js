/* ───────── 시간과 날씨 고르기 ─────────
   설정에서 고른 시간(opt.tm)과 날씨(opt.wx)를 지킨다. 0은 자동, 기본.
   고른 것은 임무 중에도 지킨다. 자동과 기본이면 임무는 이야기의 시간과 날씨를 쓴다. 컷신은 늘 이야기를 따른다 */
const TMS=[['아침',8],['낮',13],['노을',18.2],['밤',22]],WXS=['기본','맑음','흐림','비','안개','눈'];
let skySnap=true;
function setSky(o){const w=opt.wx;setOpt(o);skySnap=true;envT=0;if(w&&!opt.wx)rain=mis?mis.m.rain||0:0;
  // 메뉴를 연 채로도 바로 보이게 한 장 그린다
  if(started&&paused&&!cutQ&&!cine){skyStep(.001);rainT=rain;rainStep(.001);light();if(post&&postOn)post.draw(.016);else ren.render(scene,cam)}}
const wxName=()=>rainT>.4?'비':wxC.s>.4?'눈':wxC.f>.4?'안개':wxC.c>.4?'흐림':tod>19||tod<6?'맑은 밤':'맑음';
// 눈: 비와 같은 자리를 천천히 떨어진다
const SN=touch?1000:5200,sg0=new T.BufferGeometry(),sp0=new Float32Array(SN*3);sg0.setAttribute('position',new T.BufferAttribute(sp0,3));
const snowM=new T.Points(sg0,new T.PointsMaterial({map:tex((()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');const q=g.createRadialGradient(16,16,1,16,16,15);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ffffffc0');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,32,32);return c})()),color:0xffffff,size:.15,transparent:true,depthWrite:false,fog:false}));
snowM.frustumCulled=false;snowM.visible=false;scene.add(snowM);const sd0=Array.from({length:SN},()=>[Math.random()*50,Math.random()*26,Math.random()*50,Math.random()*6.28]);
function skyStep(dt){const fr=started,w=fr?opt.wx|0:0,k=1-exp(-dt*1.2),t=TMS[(opt.tm|0)-1];
  if(fr&&t){const d=((t[1]-tod+36)%24)-12;if(skySnap)tod=t[1];else tod=(tod+clamp(d,-4*dt,4*dt)+24)%24}
  if(w)rain=w==3?1:0;
  const C={c:w==2?1:0,f:w==4?1:0,s:w==5?1:0};for(const n in C)wxC[n]=skySnap||abs(C[n]-wxC[n])<.004?C[n]:lerp(wxC[n],C[n],k);if(started)skySnap=false;
  snowM.visible=wxC.s>.05&&!indoor()&&!aloft()&&!SW.on;if(!snowM.visible)return;
  // 알갱이는 세상에 붙어 있고 보는 곳 둘레 30m 안에서 되풀이된다
  const c=cam.position,wr=(v,o,n)=>o+((v-o)%n+n)%n;snowM.material.opacity=.9*wxC.s;snowM.material.color.setScalar(lerp(1,.55,night));
  sd0.forEach((d,i)=>{d[1]-=(1.9+(i%5)*.22)*dt;d[0]+=(.5+sin(clockT*.9+d[3])*.6)*dt;d[2]+=cos(clockT*.7+d[3])*.5*dt;sp0[i*3]=wr(d[0],c.x-15,30);sp0[i*3+1]=wr(d[1],c.y-7,18);sp0[i*3+2]=wr(d[2],c.z-15,30)});sg0.attributes.position.needsUpdate=true}
