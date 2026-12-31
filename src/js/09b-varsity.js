/* ───────── 과잠 ─────────
   대학교 근처의 학생은 그 학교 과잠을 입는다. 몸통 색, 소매 색, 줄무늬 색, 가슴 글자, 등판 글자, 등장 범위 */
const VAR=[['연세대',0x1f3f8f,0xe4e0d4,0xf2f0ea,'Y','YONSEI',185],['서울대',0x1b2747,0xcfcabd,0xe6e2d6,'S','SNU',260],['고려대',0x7f1a2c,0xe0d8c4,0xefe9da,'K','KOREA',150],['이화여',0x0f5c46,0xe4e0d4,0xefece2,'E','EWHA',105],['홍익대',0x1d2b55,0xb9bcc2,0xe8e8e4,'H','HONGIK',125],['한양대',0x1d5a94,0xe2dfd6,0xf0eee8,'H','HYU',120],['건국대',0x17573a,0xdcd6c4,0xece8da,'K','KONKUK',120],['서울과학기술대',0x23364f,0xc9423a,0xeceae2,'S','ST',120]];
const F35={S:'74717',K:'55655',E:'74747',H:'55755',O:'75557',N:'57775',I:'72227',W:'55775',A:'25755',U:'55557',Y:'55222',R:'65655',G:'74557',T:'72222'};
const VLOOK=new Map(),UNI=VAR.flatMap(v=>{const l=LMK.filter(l=>l[0].startsWith(v[0])&&/대학교|ECC/.test(l[0]))[0];if(!l)return[];const k=[[0x2a3348,0x1a1412,0],[0x2b2c30,0x3a2418,1],[0x7a7466,0x17110e,1],[0x3c4a66,0x4a3524,0]].map(([p,h,long],i)=>({s:v[1],p,h,long,vj:v,glasses:i==0||i==2,glove:0}));for(const o of k)VLOOK.set(o,v);return[{x:l[1],z:l[2],r:v[6],k}]});
// 그 자리에 어울리는 옷: 대학 근처면 절반 넘게 과잠
const lookFor=(x,z,d)=>{let b=null,m=1;for(const u of UNI){const q=hypot(u.x-x,u.z-z)/u.r;if(q<m){m=q;b=u}}return b&&Math.random()<.72-.3*m?b.k[floor(Math.random()*b.k.length)]:d||LOOKS[floor(Math.random()*LOOKS.length)]};
function relook(p){if(p.role!='walk'||p.cz)return;const l=lookFor(p.x,p.z,LOOKS.includes(p.look)?p.look:null);if(l===p.look)return;const o=p.b,n=mkBody(l);n.g.position.copy(o.g.position);n.g.rotation.copy(o.g.rotation);scene.remove(o.g);p.b=n;p.look=l}
