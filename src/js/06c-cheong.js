
/* ───────── 청계천 ─────────
   세종로 옆 청계광장에서 시작해 종로 남쪽을 따라 동쪽으로 흐른다. 길보다 한 층 낮은 물길이라 땅 그물에 구멍을 내고
   돌벽과 산책로를 놓는다. 큰길과 만나면 다리 밑으로 들어간다. 여기서는 자리와 높이만 잡고 그림은 07-c-cheong.js */
const CRD=[],LOT={lb:[]},CGH=new Uint8Array(TW*TH),CGW=9,CGB=11.6,CGR=[],CGS=[],CGX=[];
{const O=LL(126.9785,37.5690),q=spline([...[[16,34],[60,31],[120,31],[190,36],[253,34],[330,27],[400,19],[470,10],[560,2],[640,-6],[720,-12]].map(p=>[O[0]+p[0],O[1]+p[1]]),...LP('127.0180,37.5695 127.0260,37.5715 127.0330,37.5690 127.0420,37.5640 127.0455,37.5590')],2)[0];
 const N=q.length,T=q.map((p,i)=>{const a=q[max(0,i-1)],b=q[min(N-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]});
 // o>0: 흐름의 오른쪽(남쪽)
 const pt=(i,o)=>[q[i][0]-T[i][1]*o,q[i][1]+T[i][0]*o];
 const ok=q.map((p,i)=>{for(let o=-13;o<=13;o+=2){const[x,z]=pt(i,o),k=gi(x,z);if(GK[k]||occ[k]==2||occ[k]==1)return 0}return hgt(...p)>2.4});
 for(let i=0;i<N;i++)if(ok[i]){let j=i;while(j<N&&ok[j])j++;if(j-i>=16)CGR.push([i+2,j-3]);i=j}
 const G=q.map((p,i)=>{let s=0;for(let k=-10;k<=10;k++)s+=hgt(...q[clamp(i+k,0,N-1)])/21;return s}),F=G.map(g=>max(g-5.4,WL+.8));
 // 계단: [구간 시작 표본, 쪽, 방향]. 구간의 두 끝과 가운데에 하나씩
 for(const[a,b]of CGR){const add=(i,s,d)=>{if(i>=a+1&&i<=b-1&&i+d*13>=a+1&&i+d*13<=b-1)CGS.push([i,s,d])};if(b-a>=40){add(a+5,1,1);add(b-5,-1,-1)}else if(b-a>18)add(a+3,1,1);for(let i=a+70;i<b-50;i+=70)add(i,(i/70|0)%2?1:-1,1)}
 // 걷는 다리: 이름난 돌다리와 나무다리
 for(const[a,b]of CGR)for(let i=a+22,n=0;i<b-12;i+=34,n++){if(CGS.some(([k,s,d])=>i>min(k-4,k+d*13)-4&&i<max(k+4,k+d*13)+4)){i-=28;continue}CGX.push([i,CGX.length%3])}
 const O0=q.map((p,i)=>i);
 const Y=(i,o)=>{for(const[k,s,d]of CGS){const u=(i-k)*d,v=o*s;if(v>4.9&&u>=-3.2&&u<=12.5){if(u<=0)return v<12.4?G[i]:null;if(v<9.4)return lerp(G[i],F[i],clamp(u/11,0,1))}}return abs(o)<=9.4?F[i]:null};
 for(const[a,b]of CGR)for(let i=a;i<=b;i++)for(let o=-22;o<=22;o+=.9){const[x,z]=pt(i,o),k=gi(x,z);if(GK[k])continue;const gx=k%GW*GC-MX,gz=floor(k/GW)*GC-MZ,u=(gx-q[i][0])*T[i][0]+(gz-q[i][1])*T[i][1],v=-(gx-q[i][0])*T[i][1]+(gz-q[i][1])*T[i][0];if(abs(u)>1.6)continue;if(!occ[k]||occ[k]==4)occ[k]=3;const y=Y(i,v);if(y!==null)GY[k]=y;else if(abs(v)<13)GY[k]=G[i]}
 for(const[i]of CGX)for(let o=-12.4;o<=12.4;o+=.8)for(let u=-3;u<=3;u+=.8){const[x,z]=pt(i,o),k=gi(x+T[i][0]*u,z+T[i][1]*u);if(!GK[k])deck.set(k,G[i]+.25+.5*cos(clamp(o/12,-1,1)*PI/2))}
 for(const[a,b]of CGR)for(let i=a;i<=b;i++)for(let o=-15;o<=15;o+=3){const[x,z]=pt(i,o);const ci=floor((x+MX)/TC),cj=floor((z+MZ)/TC),cx=(ci+.5)*TC-MX,cz=(cj+.5)*TC-MZ;if(hypot(cx-x,cz-z)<6&&abs(o)<13)CGH[ci+cj*TW]=1}
 CGR.q=q;CGR.T=T;CGR.G=G;CGR.F=F;CGR.pt=pt}
