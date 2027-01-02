"""북한산 지형과 등산로 굽기 → src/js/03g-bukhan-map.js
   python3 -I tools/mountain/bake.py 고도타일폴더 지도폴더
   고도타일폴더: s3.amazonaws.com/elevation-tiles-prod/terrarium/14/X_Y.png (공개 고도 자료, 빨강*256+초록+파랑/256-32768)
   지도폴더: OpenStreetMap map.json 조각과, 여러 봉우리 사이를 길 그물의 최단 경로로 이은 routes.json
   게임 좌표: x=(경도-127.0035)*20371+377, z=(37.533-위도)*25612+820, 높이 1 = 실제 4.33m"""
import sys,json,math,base64,glob
from PIL import Image
D,M=sys.argv[1:3];Z=14;C={}
def px(X,Y):
    k=(X//256,Y//256)
    if k not in C:C[k]=Image.open(f'{D}/{k[0]}_{k[1]}.png').convert('RGB').load()
    r,g,b=C[k][X%256,Y%256];return r*256+g+b/256-32768
def ele(lo,la):
    X=(lo+180)/360*2**Z*256-.5;Y=(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*2**Z*256-.5;i=int(X);j=int(Y);u=X-i;v=Y-j
    return (px(i,j)*(1-u)+px(i+1,j)*u)*(1-v)+(px(i,j+1)*(1-u)+px(i+1,j+1)*u)*v
LO=lambda x:(x-377)/20371+127.0035
LA=lambda z:37.533-(z-820)/25612
gx=lambda lo:(lo-127.0035)*20371+377
gz=lambda la:(37.533-la)*25612+820
PK=[('백운대',126.97800,37.65863,836),('인수봉',126.98018,37.66022,811),('만경대',126.97975,37.65626,800),('노적봉',126.97732,37.65341,718),('원효봉',126.96481,37.65755,510),('영봉',126.98803,37.66373,597),('의상봉',126.96057,37.64817,502),('나한봉',126.96937,37.63413,683),('문수봉',126.97163,37.63243,728),('보현봉',126.97422,37.62858,722),('승가봉',126.96300,37.62902,573),('사모바위',126.95960,37.62810,556),('비봉',126.95625,37.62561,560),('향로봉',126.95117,37.62511,527),('족두리봉',126.94296,37.61796,367),('형제봉',126.98254,37.61981,458)]
x0,z0,st,w,h=-1008,-3328,16,95,138;H=[]
for j in range(h):
    for i in range(w):
        x=x0+i*st;z=z0+j*st;a=[ele(LO(x+u),LA(z+v)) for u in(-5,0,5) for v in(-5,0,5)];H.append(sum(a)/9)
for n,lo,la,e in PK:   # 격자에 뭉개진 꼭대기를 실제 높이로
    x=gx(lo);z=gz(la);I=(x-x0)/st;J=(z-z0)/st;i=int(I);j=int(J);u=I-i;v=J-j;q=i+j*w
    c=(H[q]*(1-u)+H[q+1]*u)*(1-v)+(H[q+w]*(1-u)+H[q+w+1]*u)*v;print(n,round(x),round(z),e,round(c))
    for J2 in range(j-2,j+4):
        for I2 in range(i-2,i+4):
            d=math.hypot(I2-I,J2-J);H[I2+J2*w]+=(e-c)*math.exp(-(d/1.5)**2)*1.15
b=bytes(max(0,min(255,round((e-45)/3.2))) for e in H);print(max(H),max(b))
def smooth(P):
    o=[P[0]];acc=0;R=[]   # 2.2마다 다시 찍고 다듬는다
    for a,c in zip(P,P[1:]):
        l=math.dist(a,c);t=2.2-acc
        while t<=l:R.append((a[0]+(c[0]-a[0])*t/l,a[1]+(c[1]-a[1])*t/l));t+=2.2
        acc=l-(t-2.2)
    R=[P[0]]+R+[P[-1]]
    for _ in range(2):R=[R[0]]+[tuple((R[i-1][k]+2*R[i][k]+R[i+1][k])/4 for k in(0,1)) for i in range(1,len(R)-1)]+[R[-1]]
    return R
seen=set();T=[]
for n,P in json.load(open(M+'/routes.json')):
    Q=smooth([(gx(a),gz(c)) for a,c in P]);r=[];k=0
    # 앞 코스와 겹치는 데는 다시 깔지 않는다
    for p in Q:
        c=(round(p[0]/3),round(p[1]/3));dup=any((c[0]+a,c[1]+d) in seen for a in(-1,0,1) for d in(-1,0,1))
        if dup:
            if len(r)>3:T.append([n,r+[p]])
            r=[p]
        else:r.append(p)
    if len(r)>3:T.append([n,r])
    for p in Q:seen.add((round(p[0]/3),round(p[1]/3)))
N={};G=[]
for f in sorted(glob.glob(M+'/m?.json')):
    E=json.load(open(f))['elements']
    for e in E:
        if e['type']=='node':N[e['id']]=(gx(e['lon']),gz(e['lat']))
    for e in E:
        n=e.get('tags',{}).get('name','').split(' (')[0]
        if e['type']=='way' and n in('대남문','대성문','보국문','대동문','동장대','중성문','대서문','북한산대피소','백운산장','노적사','중흥사') and n not in [g[0] for g in G]:
            q=[N[i] for i in e['nodes'][:4]];l=[math.dist(q[0],q[1]),math.dist(q[1],q[2])];a,c=(q[0],q[1]) if l[0]>l[1] else (q[1],q[2])
            G.append([n,round(sum(p[0] for p in q)/4,1),round(sum(p[1] for p in q)/4,1),round(-math.atan2(c[1]-a[1],c[0]-a[0]),2)])
print(len(T),sum(len(t[1]) for t in T),G)
open('src/js/03g-bukhan-map.js','w').write('/* 북한산 지형(실제 고도)과 등산로(OpenStreetMap). tools/mountain/bake.py가 만든다. 손으로 고치지 않는다 */\n'
 +f"const BKM={{x:{x0},z:{z0},s:{st},w:{w},h:{h},d:Uint8Array.from(atob('{base64.b64encode(b).decode()}'),c=>c.charCodeAt(0))}},\n BKP="+json.dumps([[n,round(gx(a)),round(gz(c)),e] for n,a,c,e in PK],ensure_ascii=False,separators=(',',':'))
 +",\n BKG="+json.dumps(G,ensure_ascii=False,separators=(',',':'))+",\n BKT="+json.dumps([[n,[round(v) if 0 else round(v*2)/2 for p in r[::3]+([r[-1]] if (len(r)-1)%3 else []) for v in p]] for n,r in T],ensure_ascii=False,separators=(',',':')).replace('.0','')+";\n")
