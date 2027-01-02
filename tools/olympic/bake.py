"""올림픽공원 윤곽 → src/js/03h-olympic-map.js   python3 -I tools/olympic/bake.py 지도폴더
   지도폴더: OpenStreetMap map.json 조각 (127.110,37.512 ~ 127.133,37.527)
   게임의 올림픽로와 위례성대로가 실제보다 좁은 각으로 만나므로, 자리는 두 길을 축으로 옮기고 건물 모양은 그대로 둔다"""
import json,glob,sys,math
N={};W={};R={}
for f in sorted(glob.glob(sys.argv[1]+'/m?.json')):
    for e in json.load(open(f))['elements']:(N if e['type']=='node' else W if e['type']=='way' else R)[e['id']]=e
p=lambda i:((N[i]['lon']-127.1210)*88200,(37.5190-N[i]['lat'])*111000)
def g(q):
    x,y=q[0]+690,q[1]-170;D=.905*-.926-.377*.425;a=(x*-.926-.377*y)/D;b=(.905*y-.425*x)/D
    return(2706+a*.212*.9997+b*.25*.386,1277-a*.212*.026-b*.25*.922)
TH=math.radians(-13)
def sim(P,s):   # 모양은 그대로, 가운데만 옮긴다
    cx=sum(q[0] for q in P)/len(P);cy=sum(q[1] for q in P)/len(P);o=g((cx,cy));c,n=math.cos(TH),math.sin(TH)
    return[(o[0]+s*((x-cx)*c-(y-cy)*n),o[1]+s*((x-cx)*n+(y-cy)*c)) for x,y in P]
def dp(P,e):
    if len(P)<3:return P
    a,b=P[0],P[-1];l=math.dist(a,b);m,k=0,0
    for i in range(1,len(P)-1):
        q=P[i];d=abs((b[0]-a[0])*(a[1]-q[1])-(a[0]-q[0])*(b[1]-a[1]))/l if l else math.dist(a,q)
        if d>m:m,k=d,i
    return dp(P[:k+1],e)[:-1]+dp(P[k:],e) if m>e else[a,b]
pts=lambda w:[p(i) for i in W[w]['nodes'] if i in N]
ring=lambda w,e=.5:dp([g(q) for q in pts(w)][:-1],e)
rel=lambda r,k='outer':[m['ref'] for m in R[r]['members'] if m['role']==k and m['ref'] in W]
def join(ws):
    L=[W[w]['nodes'][:] for w in ws];o=L.pop(0)
    while L:
        for i,l in enumerate(L):
            if l[0]==o[-1]:o+=l[1:];L.pop(i);break
            if l[-1]==o[-1]:o+=l[::-1][1:];L.pop(i);break
        else:break
    return dp([g(p(i)) for i in o if i in N][:-1],.5)
r1=lambda P:[round(v,1) for q in P for v in q]
O={}
O['lake']=[r1(join(rel(6968154))),r1(ring(222074696))]
st=[g(q) for q in pts(222074695)];O['stream']=r1([q for q in dp(st,.4) if 2770<q[0]<3080 and q[1]<1290])
O['hill']=[r1(ring(w)) for w in(473351009,473351010,473349866)]
O['lawn']=r1(ring(469354406));O['plaza']=r1(ring(473971980))
O['dome']=[[n,*[round(v,1) for v in g((x,y))],round(d/2*.255,1)] for n,x,y,d in(('수영경기장',495,-214,128),('KSPO 돔',574,-28,136),('핸드볼경기장',475,181,105),('올림픽홀',580,471,78))]
B=[]
for w,n,f in((682920471,'올림픽파크텔',18),(76425931,'서울올림픽기념관',14),(415026027,'한성백제박물관',3),(75956850,'몽촌역사관',2),(75956852,'우리금융아트홀',5),(75956849,'올림픽컨벤션센터',4),(76425872,'88호수 수변카페',2),(75542641,'올림픽공원 안내센터',2),(75542630,'평화의광장 상가',2),(75542627,'평화의광장 상가',2),(75542631,'평화의광장 상가',2),(76425878,'만남의광장',2),(76425881,'만남의광장',2),(76425884,'만남의광장',2),(76425916,'소마미술관',2),(76425921,'소마미술관',2),(474102648,'백제학연구소',1)):
    B.append([n,f,r1(dp(sim(pts(w)[:-1],.27),.35))])
O['bld']=B
inside=lambda q:2706<q[0]<3075 and 990<q[1]<1290
P=[];V=[]
for w in W.values():
    h=w.get('tags',{}).get('highway')
    if h not in('footway','path','cycleway','pedestrian','steps','service','unclassified'):continue
    q=[p(i) for i in w['nodes'] if i in N]
    if len(q)<2 or not all(-560<a[0]<790 and -700<a[1]<700 for a in q):continue
    G=[g(a) for a in q];L=sum(math.dist(a,b) for a,b in zip(G,G[1:]))
    if L<5 or not all(inside(a) for a in G):continue
    (V if h in('service','unclassified') else P).append(r1(dp(G,.45)))
O['path']=P;O['road']=V
O['spot']={n:[round(v,1) for v in g(q)] for n,q in dict(나홀로나무=(-55,-415),엄지손가락=(726,202),장미광장=(585,675),김구묘=(-44,-83),무대=(336,-3),움집터=(310,-153),벨로드롬=(204,228),평화의문=(-455,64),테니스장=(686,489),음악분수=(392,-270)).items()}
print({k:len(v) for k,v in O.items()},O['spot'],O['dome'],O['stream'][:6],sum(len(a) for a in P)//2)
open('src/js/03h-olympic-map.js','w').write('/* 올림픽공원 윤곽 (OpenStreetMap). tools/olympic/bake.py가 만든다. 손으로 고치지 않는다 */\nconst OLY='+json.dumps(O,ensure_ascii=False,separators=(',',':')).replace('.0,',',').replace('.0]',']')+';\n')
