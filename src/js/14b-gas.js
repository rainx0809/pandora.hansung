/* ───────── 주유소에서 하는 일 ─────────
   기름을 가득 넣으면 3분 동안 부스터가 빨리 찬다. 세차기에서는 때와 찌그러진 곳이 펴진다.
   주유기를 세게 들이받거나 총으로 쏘면 터진다 */
for(const s of GST){const n=GBR[s.b][0];
 SHOPS.push({x:s.f[0],z:s.f[1],r:8.6,i:'유',c:'#d8432f',txt:`${n} 가득 넣기 (₩50,000)`,road:true,fn:()=>{const c=P.car;if(!c)return news('차를 타고 오세요');if(s.off>clockT)return news('주유기가 망가졌다. 수리 중');if(["ebus","mod3","ev6","cybr","ev","ioniq","kick"].includes(c.t))return news('전기로 가는 차다. 직원이 고개를 젓는다');if(c.gas>150)return news('이미 가득하다');if(P.money<50000)return news('돈이 모자란다');P.money-=50000;c.gas=180;bst=1;news(pick(['가득 채웠다. 3분 동안 부스터가 빨리 찬다','사은품으로 휴지를 받았다. 3분 동안 부스터가 빨리 찬다','기름값 보고 눈물이 났다. 3분 동안 부스터가 빨리 찬다']));sfx.coin();save()}});
 SHOPS.push({x:s.w[0],z:s.w[1],r:2.9,hid:1,i:'유',c:'#2f78c4',txt:'자동 세차 (₩10,000)',road:true,fn:()=>{const c=P.car;if(!c)return;if(P.money<10000)return news('돈이 모자란다');P.money-=10000;undent(c);c.hp=min(c.s.hp,c.hp+c.s.hp*.15);for(let i=0;i<26;i++)puff(c.x+rr2(-1.6,1.6),rr2(.6,2.4),c.z+rr2(-2.4,2.4),i%3?0xe8f4ff:0x9fd0f0,.5,rr2(-1,1),rr2(.5,2),rr2(-1,1));sfx.splash?sfx.splash():sfx.swish();news('반짝반짝하다');save()}})}
function gasBoom(s,[x,z]){if(s.off>clockT)return;s.off=clockT+60;s.at=[x,z];boom();shake=1;for(let i=0;i<46;i++)puff(x+rr2(-2,2),rr2(.5,4),z+rr2(-2,2),[0xffc23a,0xff7a1e,0xe8401a,0x2a2624][i%4],rr2(.9,2),rr2(-9,9),rr2(3,12),rr2(-9,9));
 for(const c of[...cars]){const d=hypot(c.x-x,c.z-z);if(d<13&&c.hp>0){const k=1-d/13;c.hp-=c.s.hp*k*(c===P.car?.55:1.1);c.vx+=(c.x-x)/max(d,1)*k*15;c.vz+=(c.z-z)/max(d,1)*k*15;c.daze=1.5}}
 for(const p of peds){const d=hypot(p.x-x,p.z-z);if(d<9&&p.role!='ally')strike(p,3,(p.x-x)/max(d,.5)*7,(p.z-z)/max(d,.5)*7);else if(d<45&&p.role=='walk'){p.st='flee';p.t=7}}
 const d=hypot(P.x-x,P.z-z);if(d<11)hurt((P.car?22:58)*(1-d/11));if(!mis)addHeat(1.1);news('주유소가 터졌다!')}
let gasV=0,gasT=0;
function gasStep(dt){const c=P.car,v=c?hypot(c.vx,c.vz):0;if(c&&c.gas>0){c.gas-=dt;if(!bstOn)bst=min(1,bst+dt*.13)}
 for(const s of GST){if(abs(s.x-P.x)>70||abs(s.z-P.z)>70)continue;if(c&&gasV-v>5.5&&!c.rot){const q=s.p.find(q=>hypot(q[0]-c.x,q[1]-c.z)<3.9);if(q)gasBoom(s,q)}if(s.off>clockT&&(gasT-=dt)<0){gasT=.12;puff(s.at[0]+rr2(-.6,.6),1.4,s.at[1]+rr2(-.6,.6),pick([0x33302e,0x4a4644,0xff8a2a]),1.6,rr2(-.5,.5),rr2(2.5,4.5),rr2(-.5,.5))}}gasV=v}
