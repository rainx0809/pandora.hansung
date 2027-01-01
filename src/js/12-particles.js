/* ───────── 입자 ───────── */
const PN=140,pm=new T.InstancedMesh(new T.IcosahedronGeometry(.3,HQ?2:0),new T.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:HQ?.32:.55,depthWrite:false}),PN),parts=[];pm.frustumCulled=false;scene.add(pm);for(let i=0;i<PN;i++){parts.push({t:0});pm.setColorAt(i,col(0xffffff))}let pi=0;
function puff(x,y,z,c,s=1,vx=0,vy=1.2,vz=0){const p=parts[pi];pm.setColorAt(pi,col(c));pm.instanceColor.needsUpdate=true;pi=(pi+1)%PN;Object.assign(p,{x,y:y+max(hgt(x,z),WL),z,s,vx:vx+rr2(-.6,.6),vy,vz:vz+rr2(-.6,.6),t:1})}
const splash=(x,z)=>{if(hypot(x-cam.position.x,z-cam.position.z)<16)splT=1;for(let i=0;i<26;i++)puff(x,.2,z,0xcdeaf5,1.4,rr2(-5,5),rr2(4,10),rr2(-5,5));sfx.splash()};
const mm=new T.Matrix4();function particles(dt){parts.forEach((p,i)=>{if(p.t>0){p.t-=dt*.9;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}const s=p.t>0?p.s*(1.7-p.t)*min(1,p.t*3):0;mm.makeScale(s,s,s);mm.setPosition(p.x||0,p.y||0,p.z||0);pm.setMatrixAt(i,mm)});pm.instanceMatrix.needsUpdate=true}

// 바닥분수
const JN=11,JD=16,jet=new T.InstancedMesh(new T.IcosahedronGeometry(.13,0),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}),JN*JD);jet.frustumCulled=false;scene.add(jet);
// 반포대교 무지개 물줄기
const BF=E.find(e=>e.nm=='반포대교'),BN=34,BD=9,bfn=new T.InstancedMesh(jet.geometry,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}),BN*2*BD);bfn.frustumCulled=false;scene.add(bfn);{const c=new T.Color();for(let j=0;j<BN*2;j++)for(let i=0;i<BD;i++)bfn.setColorAt(j*BD+i,c.setHSL((j%BN)/BN*.85,.75,.6))}
function bridgeRain(){const m=at(BF,BF.L/2);bfn.visible=night>.3&&hypot(P.x-m.x,P.z-m.z)<330;if(!bfn.visible)return;for(let j=0;j<BN*2;j++){const s=BF.L*(.24+.52*(j%BN)/BN),q=j<BN?1:-1,p=at(BF,s),y=roadY(BF,s);for(let i=0;i<BD;i++){const t=(i/BD+clockT*.55+j*.013)%1,o=q*(BF.hw+2.6+t*11),k=.9+t*1.8;mm.makeScale(k,k*2,k);mm.setPosition(p.x-p.tz*o,y+.3+3*t-13*t*t,p.z+p.tx*o);bfn.setMatrixAt(j*BD+i,mm)}}bfn.instanceMatrix.needsUpdate=true}
function fountain(){bridgeRain();const[fx,fz]=PLZ.f;jet.visible=hypot(P.x-fx,P.z-fz)<170;if(!jet.visible)return;const h0=lerp(1,.75,night);jet.material.color.setHSL((clockT*.03)%1,night*.7,lerp(.92,.68,night));for(let j=0;j<JN;j++){const a=j/(JN-1)*6.2832,c=j==JN-1,x=fx+(c?0:cos(a)*4.2),z=fz+(c?0:sin(a)*3.2),H=(c?5.2:2.6+1.3*sin(clockT*1.4+j*1.25))*h0;for(let i=0;i<JD;i++){const t=(i/JD+clockT*.85)%1,y=4*H*t*(1-t),s=.6+t*1.1;mm.makeScale(s,s*1.5,s);mm.setPosition(x+(c?sin(i*9)*.5*t:-cos(a)*t*1.1),5.2+y,z+(c?cos(i*7)*.5*t:-sin(a)*t*.9));jet.setMatrixAt(j*JD+i,mm)}}jet.instanceMatrix.needsUpdate=true}

