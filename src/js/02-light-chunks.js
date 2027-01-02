/* ───────── 빛 셰이더 조각 ─────────
   부드러운 그림자: 가리는 물체와 멀수록 경계가 넓게 번진다 (PCSS). 흐린 날은 더 번진다.
   피부와 잎 투과: 빛이 살갗과 잎 속을 지나 붉고 푸르게 배어 나온다 */
if(!matchMedia('(pointer:coarse)').matches){const k='shadowmap_pars_fragment',t=T.ShaderChunk[k],a=t.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),b=t.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',a);
 if(a>0&&b>a)T.ShaderChunk[k]=t.slice(0,a)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
  // shadowRadius는 깊이 차이 1에 해당하는 번짐 너비(그림자맵 좌표)
  vec3 sA=dFdx(shadowCoord.xyz),sB=dFdy(shadowCoord.xyz);float sD=sA.x*sB.y-sA.y*sB.x;vec2 sG=abs(sD)<1e-12?vec2(0.):clamp(vec2(sB.y*sA.z-sA.y*sB.z,sA.x*sB.z-sB.x*sA.z)/sD,-1.6,1.6);
  float sT=1./shadowMapSize.x,sN=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,sS=0.,sC=0.;vec2 sU=shadowCoord.xy;
  for(int i=0;i<9;i++){float r=sqrt(float(i)/8.),g=float(i)*2.39996+sN;vec2 o=vec2(cos(g),sin(g))*r*.0045;float d=unpackRGBAToDepth(texture2D(shadowMap,sU+o));if(d<shadowCoord.z+dot(o,sG)-.0002-.0006*r){sS+=d;sC+=1.;}}
  if(sC>.5){float w=clamp((shadowCoord.z-sS/sC)*shadowRadius,sT*1.3,.0062);shadow=0.;
   for(int i=0;i<16;i++){float r=sqrt((float(i)+.5)/16.),g=float(i)*2.39996+sN;vec2 o=vec2(cos(g),sin(g))*r*w;shadow+=texture2DCompare(shadowMap,sU+o,shadowCoord.z+dot(o,sG)-.0002-.0006*r*w/.0062);}shadow/=16.;}
 `+t.slice(b)}
// 살갗: 그늘 경계로 붉은 빛이 번지고, 귀와 콧날은 뒤에서 온 빛이 비친다
const SSK=`#include <lights_fragment_begin>
#if NUM_DIR_LIGHTS > 0
{vec3 q=diffuseColor.rgb;float m=smoothstep(.22,.5,(q.r-q.b)/max(q.r,.01))*step(q.g,q.r)*step(q.b,q.g)*smoothstep(.02,.1,q.r)*(vUv.x>.667?1.:.18);
 if(m>.01){vec3 L=directionalLights[0].direction,C=directionalLights[0].color;float n=dot(geometry.normal,L),s=mix(.3,1.,clamp(directLight.color.g/max(C.g,.001),0.,1.));
  /* 속으로 들어간 만큼 겉빛은 준다 */reflectedLight.directDiffuse*=1.-m*vec3(.3,.36,.4);vec3 w=clamp((n+vec3(.5,.18,.1))/(1.+vec3(.5,.18,.1)),0.,1.)-clamp(n,0.,1.);reflectedLight.directDiffuse+=q*C*max(w,0.)*m*s*.42;
  float b=pow(clamp(dot(geometry.viewDir,-L),0.,1.),3.)*pow(1.-abs(dot(geometry.normal,geometry.viewDir)),2.);reflectedLight.directDiffuse+=q*C*vec3(1.,.22,.1)*b*m*s;}}
#endif
`;
// 잎: 해를 마주 보면 잎이 안에서부터 밝아진다
const SSL=`#include <lights_fragment_begin>
#if NUM_DIR_LIGHTS > 0
{vec3 L=directionalLights[0].direction,C=directionalLights[0].color;float s=mix(.25,1.,clamp(directLight.color.g/max(C.g,.001),0.,1.)),b=pow(clamp(dot(geometry.viewDir,-normalize(L+geometry.normal*.3)),0.,1.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*C*vec3(1.05,1.15,.4)*b*s*.8;}
#endif
`;
const skinSS=m=>{if(!touch){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>',SSK)};m.customProgramCacheKey=()=>'skinSS'}return m};
