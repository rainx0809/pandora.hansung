
/* ───────── 건물 겉면 ─────────
   창 안쪽 방을 시선 방향으로 따라가 그린다. 벽에는 빗물 자국과 먼지를 얹는다. 벽의 uv 1칸 = 12m, 방 하나 = 3m */
const fogN='varying vec3 vWp;varying vec3 vWn;\n',facV=s=>{s.vertexShader=fogN+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;vWn=mat3(modelMatrix)*normal;')};
// 방 안: q 칸 번호, f 칸 안 위치(0~1), d 시선(칸 단위), 반환 rgb 색, a 밝기
const ROOM=`vec3 hue(float h){return clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);}
vec4 roomC(vec2 id,vec2 f,vec3 d,float sd){float h=gh(id+sd),h2=gh(id*1.7+sd+3.1),h3=gh(id.yx*2.3+sd+7.7);vec3 e=vec3(d.x,d.y,max(d.z,.02));
 vec3 tt=vec3((step(0.,e.x)-f.x)/(abs(e.x)<1e-4?1e-4:e.x),(step(0.,e.y)-f.y)/(abs(e.y)<1e-4?1e-4:e.y),1./e.z);float t=min(tt.x,min(tt.y,tt.z));vec3 p=vec3(f,0.)+e*t;
 vec3 wl=mix(vec3(.72,.68,.6),mix(vec3(.55,.62,.66),vec3(.75,.55,.42),h2),h3*.6),c;float sh=1.-.45*p.z;
 if(t==tt.z){c=wl;float w=abs(p.x-.3-h*.4);if(p.y<.34&&w<.24+.1*h2)c=mix(vec3(.2,.13,.08),vec3(.3,.32,.36),h3)*(.8+.3*step(.5,fract(p.x*9.)));else if(p.y>.45&&p.y<.72&&abs(p.x-.72+h2*.4)<.1)c=hue(h3)*.4+.1;if(h>.45&&abs(p.x-.62)<.055+.02*step(p.y,.42)&&p.y<.5)c=mix(vec3(.12),hue(h2*3.)*.45,step(p.y,.42));else if(h>.45&&length(vec2(p.x-.62,(p.y-.55)))<.04)c=vec3(.5,.34,.25);}
 else if(t==tt.y){if(e.y>0.){c=vec3(.8);float l=step(abs(p.x-.5),.18)*step(abs(p.z-.45),.12);c+=l*3.;sh=1.;}else c=mix(vec3(.34,.22,.13),vec3(.4,.4,.42),step(.5,h3))*(.85+.2*step(.5,fract(p.x*6.)));}
 else{c=wl*.8;if(p.y>.2&&p.y<.7&&abs(p.z-.5)<.18)c=mix(vec3(.4),hue(h+.3),.35)*.3+.1;}
 return vec4(c*sh*(.72+.5*p.y),step(.5,gh(id*3.1+sd*1.3+5.)));}
`;
function facPatch(m,n){const gl=n==8;m.onBeforeCompile=s=>{facV(s);s.uniforms.rainU=rU;s.uniforms.skA=skyU.a;s.uniforms.skB=skyU.b;s.fragmentShader=fogN+'uniform float rainU;'+GN_+ROOM+REFL+s.fragmentShader
  .replace('#include <map_fragment>',`#include <map_fragment>
  float fds=length(vViewPosition),gm=1.-smoothstep(.16,.3,texture2D(roughnessMap,vUv).g),fk=1.-smoothstep(${gl?'110.,210.':'80.,170.'},fds),wm=0.;vec3 rmE=vec3(0.);vec3 fN=normalize(vWn);
  {vec3 fT=vec3(fN.z,0.,-fN.x);float tl=length(fT.xz);if(tl>.5&&fk>.01){fT/=tl;float g=texture2D(roughnessMap,vUv).g;wm=(1.-smoothstep(.16,.3,g))*fk;
   vec3 V=normalize(vWp-cameraPosition);vec2 q=vUv*4.,id=floor(q),f=fract(q);float sd=floor(dot(fN.xz,vec2(3.,7.))*4.)+floor(vColor.r*37.+vColor.b*91.);vec3 d=vec3(dot(V,fT)/3.,V.y/3.,-dot(V,fN)/4.2);
   if(wm>.01){vec4 r=roomC(id,f,d,sd);float h=gh(id+sd+11.),h2=gh(id+sd+17.),cw=${gl?'0.':'.08+.3*h*h'},fd=.86+.14*sin(q.x*75.);vec3 cc=mix(vec3(.75,.7,.6),mix(vec3(.55,.52,.48),hue(h2),.22)*.75+.12,step(.6,h));
    vec2 pf=f+d.xy*(.05/max(d.z,.02));float cu=max(step(pf.x,.16+cw),step(1.-.16-cw*.8,pf.x))*step(.35,h2);${gl?'cu=step(1.-h*h*.75,pf.y)*step(.45,h2);cc=vec3(.62);fd=.82+.18*step(.35,fract(pf.y*22.));':''}
    r.rgb=mix(r.rgb,cc*fd,cu*.92);vec3 lp=mix(vec3(1.,.72,.4),vec3(.85,.93,1.),step(${gl?'.35':'.7'},gh(id+sd+23.)));rmE=r.rgb*lp*(r.a*1.25+.03);diffuseColor.rgb=mix(diffuseColor.rgb,${gl?'mix(r.rgb*.6,vColor*1.05,.78)':'r.rgb*.34+vec3(.015,.02,.025)'},wm);}
   float wall=1.-smoothstep(.16,.3,g)*0.-wm;float al=dot(vWp,fT);float st=gn(vec2(al*2.3,vWp.y*.11))*.6+gn(vec2(al*7.,vWp.y*.35))*.4,bl=gn(vec2(al,vWp.y)*.13+sd);float wl=1.-wm;
   ${gl?'diffuseColor.rgb*=mix(1.,.9+.2*gh(floor(vUv*8.)+sd),1.-wm*.6);':`diffuseColor.rgb*=mix(1.,(.8+.34*bl)*(1.-.3*smoothstep(.55,.85,st))*(.95+.1*gn(vec2(al,vWp.y)*13.)),wl*fk);
   vec2 pj=abs(fract(vec2(q.x*.5,q.y)+vec2(0.,.03))-.5);`}
   diffuseColor.rgb*=mix(1.,.72,rainU*wl);}}`)
  .replace('#include <emissivemap_fragment>',`vec3 em0=emissiveMapTexelToLinear(texture2D(emissiveMap,vUv)).rgb;totalEmissiveRadiance*=mix(em0,rmE*${gl?'.8':'1.3'},wm);`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.05,wm);')
  .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,${gl?'.72':'.1'},wm);`)
  .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>\nif(gm>.01&&abs(fN.y)<.5){vec3 tl=vec3(gh(floor(vUv*8.)+3.)-.5,gh(floor(vUv*8.)+9.)-.5,gh(floor(vUv*8.)+15.)-.5)*.022;radiance=cityR(radiance,reflect(normalize(vWp-cameraPosition),normalize(fN+tl)),vWp,gm)*${gl?'1.':'mix(1.,.8,gm)'};}`)};m.customProgramCacheKey=()=>'fac'+n;return m}
/* 유리에 비친 하늘과 건너편 건물. 하늘 밝기는 주변광 그대로 쓰므로 밤낮을 따로 챙기지 않아도 된다 */
const REFL=`uniform vec3 skA,skB;vec3 cityR(vec3 rad,vec3 R,vec3 wp,float a){vec3 o=rad;float e=R.y/max(length(R.xz),.02);rad=mix(skB,skA,smoothstep(.02,1.1,e))*.42;float az=atan(R.x,R.z)*7.+dot(wp.xz,vec2(.011,-.013)),y=e+wp.y*.0032;
 float i=floor(az),h1=.01+.17*gh(vec2(i,1.)),j=floor(az*1.7+.4),h2=.03+.4*gh(vec2(j,5.))*gh(vec2(j,8.)),b=max(h1,h2);float s=smoothstep(b-.012,b+.012,y);
 vec2 w=fract(vec2(az*(h1>h2?9.:11.),y*34.));float wn=step(.3,w.x)*step(.35,w.y);vec3 bc=mix(vec3(1.25,1.15,1.),vec3(.62,.76,.9),gh(vec2(h1>h2?i:j,13.)))*(.72+.25*gh(vec2(i,j)))*(1.-.45*wn);
 vec2 q=R.xz/max(R.y+.12,.08);float cl=smoothstep(.45,.8,gn(q*1.1)*.65+gn(q*3.1+7.)*.35)*smoothstep(.02,.3,e);float l=dot(rad,vec3(.3,.6,.1));
 return mix(o,mix(vec3(l)*bc*.62,mix(rad,vec3(l)*1.35,cl*.7),s),a);}
`;
/* 무늬 없는 벽에 석재 이음매, 미장 결, 빗물 자국을 넣고, 창에는 방을 그린다. 종류는 꼭짓점마다 aK로 온다 */
function wallPatch(m){m.onBeforeCompile=s=>{facV(s);s.uniforms.rainU=rU;s.uniforms.skA=skyU.a;s.uniforms.skB=skyU.b;s.uniforms.nU={get value(){return MAT.tile.emissiveIntensity}};s.vertexShader='attribute float aK;varying float vK;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=aK*127.;');
 s.fragmentShader=fogN+'varying float vK;uniform float rainU,nU;'+GN_+ROOM+REFL+s.fragmentShader.replace('#include <color_fragment>',`float wm=0.,wr=0.;vec3 rmE=vec3(0.),fN=normalize(vWn);
 if(vK>2.5&&vK<3.5){vec3 fT=normalize(vec3(fN.z,0.,-fN.x)),V=normalize(vWp-cameraPosition);vec2 q=vColor.xy*vec2(16.,16.),id=floor(q),f=fract(q);float sd=floor(vColor.b*97.),fds=length(vViewPosition),fk=1.-smoothstep(90.,170.,fds);wm=1.;
  vec3 c=vec3(.07,.085,.1);if(fk>.01){vec3 d=vec3(dot(V,fT)/3.,V.y/3.,-dot(V,fN)/4.2);vec4 r=roomC(id,f,d,sd);float h=gh(id+sd+11.),h2=gh(id+sd+17.);vec2 pf=f+d.xy*(.05/max(d.z,.02));
   float cu=max(step(pf.x,.1+.3*h*h),step(1.-.1-.25*h*h,pf.x))*step(.3,h2);if(h2>.82)cu=step(.35+.5*h,pf.y);vec3 cc=mix(vec3(.78,.74,.66),mix(vec3(.55,.52,.48),hue(h2),.2)*.75+.12,step(.6,h));
   r.rgb=mix(r.rgb,cc*(.84+.16*sin(h2>.82?pf.y*120.:q.x*75.)),cu*.94);rmE=r.rgb*mix(vec3(1.,.74,.44),vec3(.85,.93,1.),step(.7,gh(id+sd+23.)))*(r.a*1.25+.03)*fk;c=mix(c,r.rgb*.36+vec3(.015,.02,.025),fk);}
  diffuseColor.rgb=c;}
 else{
 #include <color_fragment>
  if(vK>.5&&vK<1.5&&abs(fN.y)<.4){float fds=length(vViewPosition),fk=1.-smoothstep(70.,190.,fds);if(fk>.01){vec3 fT=normalize(vec3(fN.z,0.,-fN.x));vec2 p=vec2(dot(vWp,fT),vWp.y);
   float cs=floor(dot(vColor.rgb,vec3(91.,57.,33.))*3.),k=gh(vec2(cs,2.)),L=dot(diffuseColor.rgb,vec3(.33));vec2 sz=k<.4?vec2(1.2,.6):k<.75?vec2(.9,1.5):vec2(2.4,3.);vec2 g=p/sz;if(k<.4)g.x+=.5*mod(floor(g.y),2.);
   vec2 i=floor(g),f=abs(fract(g)-.5)*sz,fw=fwidth(p)*1.1,jn=smoothstep(sz*.5-vec2(.018)-fw,sz*.5-vec2(.004),f)*clamp(.03/max(fw,vec2(.0001)),vec2(0.),vec2(1.));float j=max(jn.x,jn.y),pl=gh(i+cs)-.5;
   float st=gn(vec2(p.x*2.1,p.y*.1))*.6+gn(vec2(p.x*6.3,p.y*.3))*.4,bl=gn(p*.14+cs),gr=gn(p*17.)*.5+gn(p*41.)*.5;
   float sh=(1.+pl*.1)*(.86+.24*bl)*(1.-.24*smoothstep(.56,.85,st))*(.95+.1*gr*(1.-smoothstep(12.,40.,fds)))*(1.-.38*j);
   diffuseColor.rgb*=mix(1.,sh,fk);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.03,1.,.94),bl*fk);wr=(k<.4?-.22:-.05)*fk*(1.-j)+pl*.1*fk;diffuseColor.rgb*=mix(1.,.74,rainU);}}}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=wm>.5?.05:clamp(roughnessFactor+wr-rainU*.3*step(.5,vK),.1,1.);')
 .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=rmE*1.5*nU;')
 .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>\nif(wm>.5)radiance=cityR(radiance,reflect(normalize(vWp-cameraPosition),fN),vWp,1.)*.8;`)};m.customProgramCacheKey=()=>'wallp';return m}
/* 가게 유리 너머: 진열대, 조명, 손님 */
function shopPatch(m){m.onBeforeCompile=s=>{facV(s);s.fragmentShader=fogN+GN_+ROOM+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float fds=length(vViewPosition),fk=1.-smoothstep(55.,120.,fds),wm=0.;vec3 rmE=vec3(0.);vec3 fN=normalize(vWn);
 {vec3 fT=normalize(vec3(fN.z,0.,-fN.x));vec2 q=vUv*vec2(2.,4.),k2=floor(q),f=fract(q);float k=k2.x+k2.y*2.,sd=floor(dot(vWp,fT)/4.4)+k*3.+floor(vWp.y/9.);
  float gy=step(.135,f.y)*step(f.y,.935),gx=step(.03,f.x)*step(f.x,.612),dr=step(.648,f.x)*step(f.x,.965)*step(.03,f.y)*step(f.y,.935);
  float mu=1.-step(abs(f.x-.32),.007)*gx;wm=max(gy*gx*mu,dr*(1.-step(abs(f.x-.665),.006)))*fk;
  if(wm>.01){vec3 V=normalize(vWp-cameraPosition);vec3 e=vec3(dot(V,fT)/4.4,V.y/3.,max(-dot(V,fN)/5.5,.02));
   vec3 tt=vec3((step(0.,e.x)-f.x)/(abs(e.x)<1e-4?1e-4:e.x),(step(0.,e.y)-f.y)/(abs(e.y)<1e-4?1e-4:e.y),1./e.z);float t=min(tt.x,min(tt.y,tt.z));vec3 p=vec3(f,0.)+e*t;float ty=mod(k,2.),h=gh(vec2(sd,3.)),h2=gh(vec2(sd,9.));
   vec3 wl=mix(vec3(.85,.8,.7),hue(h)*.35+.4,.35*h2),c;
   if(t==tt.y){if(e.y>0.){c=vec3(.75);c+=3.5*step(abs(fract(p.x*3.)-.5),.09)*step(abs(fract(p.z*2.)-.5),.32);}else{vec2 g=fract(p.xz*vec2(6.,7.));c=mix(vec3(.5,.48,.45),vec3(.3,.2,.13),1.-ty)*(.75+.25*step(.04,min(g.x,g.y)));}}
   else{vec2 w=t==tt.z?p.xy*vec2(1.,1.):vec2(p.z*1.2,p.y);if(ty>.5){vec2 g=vec2(w.x*26.,w.y*6.5),i=floor(g),r=fract(g);float hh=gh(i+sd);c=step(.12,r.y)*step(r.y,.35+.6*gh(i+sd+4.))*step(.08,r.x)>.5?mix(vec3(.5),hue(hh),.75)*(.2+.35*gh(i+sd+6.)):wl*.22;if(r.y<.1)c=vec3(.8);if(w.y>.86)c=hue(h)*.6+.2;}
     else{c=wl*.85;if(w.y<.34)c=vec3(.3,.19,.11)*(.85+.25*step(.5,fract(w.x*14.)));vec2 g=vec2(w.x*5.,(w.y-.52)*4.),i=floor(g),r=fract(g);if(i.y==0.&&gh(i+sd)>.35&&r.x>.15&&r.x<.85&&r.y>.1&&r.y<.85)c=hue(gh(i+sd+2.))*.45+.25;}}
   // 가운데 진열대와 손님, 매달린 등
   float tp=.42/e.z;if(tp<t){vec3 o=vec3(f,0.)+e*tp;if(ty>.5){if(o.y<.42&&fract(o.x*1.6+h)<.62){vec2 g=vec2(o.x*30.,o.y*8.),i=floor(g),r=fract(g);c=r.y<.14?vec3(.82):hue(gh(i+sd+8.))*.6*step(.1,r.x)+.1;}}else{float tb=fract(o.x*2.+h);if(abs(o.y-.25)<.015&&abs(tb-.5)<.3)c=vec3(.4,.24,.13);else if(o.y<.25&&abs(tb-.5)<.025)c=vec3(.12);if(abs(tb-.5)<.003&&o.y>.75)c=vec3(.1);if(length(vec2((tb-.5)*2.2,o.y-.72))<.05)c=vec3(3.,2.3,1.3);}
     float px=.2+.6*h2,bx=abs(o.x-px);if(h>.3){if(o.y<.5&&bx<.05)c=o.y<.28?vec3(.1,.11,.15):hue(h*5.)*.5+.08;if(length(vec2((o.x-px)*1.4,o.y-.55))<.042)c=o.y>.565?vec3(.06):vec3(.62,.42,.31);}}
   c*=(1.-.3*p.z);rmE=c*mix(vec3(1.,.86,.66),vec3(.93,.97,1.),ty);diffuseColor.rgb=mix(diffuseColor.rgb,c*.16,wm);}}`)
 .replace('#include <emissivemap_fragment>','totalEmissiveRadiance=mix(totalEmissiveRadiance*emissiveMapTexelToLinear(texture2D(emissiveMap,vUv)).rgb,rmE*(.2+totalEmissiveRadiance.r*.55),wm);')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.04,wm);')};m.customProgramCacheKey=()=>'shopf';return m}
if(HQ){for(const k of['tile','brick','conc','apt'])facPatch(MAT[k],4);for(const k of['glass','glassB'])facPatch(MAT[k],8);shopPatch(MAT.sf);wallPatch(MAT.flat)}
