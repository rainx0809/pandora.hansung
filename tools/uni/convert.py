"""대학교 캠퍼스 자료 만들기: uni.json(OpenStreetMap에서 뽑은 윤곽) + fit.json(게임 안 자리와 배율) → src/js/03e-uni-map.js
쓰는 법: python3 convert.py uni.json fit.json 결과.js"""
import json,sys,math,re
U=json.load(open(sys.argv[1]));F=json.load(open(sys.argv[2]))
# 정문 쪽 어림 자리, 층수를 모르는 건물의 어림 층수
HINT=dict(kw=(20,30),snue=(-14,112),dgu=(200,160),ssw=(-130,-40),hsu=(-66,-157),smwu=(-62,24),csu=(-5,-73),ssu=(-262,10),cau=(185,-285),sju=(68,188),ddwu=(-170,70),uos=(-398,-22),ku=(-428,-105),ewha=(-122,205))
LV={'행정관':4,'상허기념관(박물관)':3,'예술문화관':9,'교육과학관':5,'제2학생회관':2,'일우헌':4,'실내 운동장':2,'공예관':3,'도정궁 경원당':1,'건국대학교병원':13,'화도관':5,'누리관':5,'대학본부':5,'도서관':5,'인문관':5,'연구강의동':8,'에듀웰 센터':6,'중앙도서관':5,'체육관':2,'정각원':1,'동국대종각':1,'수정관(C동)':7,'수정관(B동)':7,'수정관(A동)':7,'과학관':5,'지선관':5,'종합관':7,'신관':6,'제2종합관':6,'100주년기념관':12,'교수연구동':10,'블루미르홀':12,'대양홀':4,'세종초등학교':4,'대양AI센터':12,'충무관':8,'율곡관':6,'진관홀':6,'학생회관':6,'한경직기념관':4,'베어드홀':5,'조만식기념관':7,'글로벌브레인홀':6,'레지던스홀':12,'전산관':5,'창신관':4,'21세기관':7,'미래관':7,'법학관':6,'정보기술관':7,'과학기술관':7,'시대융합관':8,'100주년 기념관':6,'경농관':2,'서울시립대학교박물관':2,'자작마루':2,'배봉관':5,'숭인관':7,'백주년기념관':6,'본관':5,'카페쎄리오':1,'카페보니애':1,'자동화온실':1,'서울시립대학교 관리소':1,'한국기독교박물관':3,'봅스트홀':7}
def inp(P,x,y):
    c=False;j=len(P)-1
    for i in range(len(P)):
        a,b=P[i];d,e=P[j]
        if (b>y)!=(e>y) and x<(d-a)*(y-b)/(e-b)+a:c=not c
        j=i
    return c
area=lambda P:abs(sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P))))/2
cen=lambda p:(sum(a for a,_ in p)/len(p),sum(b for _,b in p)/len(p))
def sd(p,a,b):
    l=(b[0]-a[0])**2+(b[1]-a[1])**2;t=max(0,min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/l)) if l else 0
    q=(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);return math.hypot(p[0]-q[0],p[1]-q[1]),q
def grid(P):
    a=[p[0] for p in P];b=[p[1] for p in P];n=9
    return [(x,y) for i in range(n) for j in range(n) for x,y in [(min(a)+(max(a)-min(a))*(i+.5)/n,min(b)+(max(b)-min(b))*(j+.5)/n)] if inp(P,x,y)]
I=lambda P:[[round(a),round(b)] for a,b in P]
O={}
for k,u in U.items():
    s,X,Z=F[k];B=[]
    for b in sorted(u['b'],key=lambda b:(b[2]=='',-area(b[0]))):
        g=grid(b[0])
        if not g or area(b[0])*s*s<13:continue
        if any(sum(inp(c[0],*q) for q in g)>.3*len(g) for c in B):continue
        B.append(b)
    R=[r for r in u['r']];pts=[p for c,r in R if c for p in r] or [p for c in u['cp'] for p in c]
    D=[]
    for P,lv,nm,ty in B:
        n=re.sub(r'(?<=관)\([^)]*\)|\(.*?\)$','',nm).strip().replace('광운대학교 ','') if not nm.startswith('수정관') else nm
        n=dict([('80th Anniversary Building','80주년기념관'),('MediaCenter','미디어센터'),('사회과학관.경영관','사회과학관 · 경영관'),('동해문화예술관 대극장','동해문화예술관')]).get(n,n)
        f=LV.get(nm,LV.get(n)) if not lv else lv
        if not f:f=5 if area(P)>1400 else 4 if area(P)>350 else 2
        sg=1 if sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(len(P)))>0 else -1;best=None
        for i in range(len(P)):
            a,b=P[i-1],P[i];l=math.hypot(b[0]-a[0],b[1]-a[1])
            if l*s<5.5:continue
            m=((a[0]+b[0])/2,(a[1]+b[1])/2);nx,ny=(b[1]-a[1])/l*sg,-(b[0]-a[0])/l*sg;o=(m[0]+nx*9/s*.46,m[1]+ny*9/s*.46)
            if any(inp(c[0],*o) for c in B):continue
            d=min(math.hypot(o[0]-p[0],o[1]-p[1]) for p in pts)-min(l,30)*.35+(0 if any(inp(c,*o) for c in u['cp']) else 60)
            if best is None or d<best[0]:best=(d,m)
        D.append([I(P),f,n,I([best[1]])[0] if best else 0])
    # 길이 경계를 지나는 곳 = 문
    ex=[]
    for c,r in R:
        for a,b in zip(r,r[1:]):
            i1,i2=(any(inp(q,*p) for q in u['cp']) for p in (a,b))
            if i1!=i2:
                lo,hi=(a,b) if i1 else (b,a)
                for _ in range(20):
                    m=((lo[0]+hi[0])/2,(lo[1]+hi[1])/2)
                    if any(inp(q,*m) for q in u['cp']):lo=m
                    else:hi=m
                ex.append([c,lo])
    h=HINT[k];cand=[(math.hypot(p[0]-h[0],p[1]-h[1])-(c>=3)*25,p) for c,p in ex];g=min(cand)[1] if cand and min(cand)[0]<70 else h
    e=min((sd(g,c[i-1],c[i])+(c,i) for c in u['cp'] for i in range(len(c))),key=lambda q:q[0]);c,i=e[2],e[3];a,b=c[i-1],c[i];l=math.hypot(b[0]-a[0],b[1]-a[1]);nx,ny=(b[1]-a[1])/l,-(b[0]-a[0])/l;g=e[1]
    if any(inp(q,g[0]+nx*3,g[1]+ny*3) for q in u['cp']):nx,ny=-nx,-ny
    # 정문에서 가장 가까운 안쪽 길까지 이어 준다(건물을 지나지 않는 것 중에서)
    q=sorted((math.hypot(p[0]-g[0],p[1]-g[1]),p) for c,l in R for p in l if c)
    for d,p in q[:40]:
        if d<5:break
        if not any(inp(c[0],g[0]+(p[0]-g[0])*t/12,g[1]+(p[1]-g[1])*t/12) for c in B for t in range(13)):R.append([3,[g,p]]);break
    O[k]={'s':s,'X':X,'Z':Z,'c':[I(c) for c in u['cp']],'b':D,'r':[[c,I(r)] for c,r in R],'a':[[z,I(p),n,sp] for z,p,n,sp in u['a']],'g':[round(g[0]),round(g[1]),round(nx,2),round(ny,2)],'x':[I([p])[0] for _,p in ex]}
    print(k,s,'건물',len(D),'문',O[k]['g'],'나가는 길',len(ex))
t=json.dumps(O,ensure_ascii=False,separators=(',',':'))
open(sys.argv[3],'w').write('/* ───────── 대학교 14곳 배치 자료 ─────────\n   © OpenStreetMap contributors, ODbL 1.0. 캠퍼스 가운데에서 잰 실제 미터(동쪽 +, 남쪽 +). tools/uni/convert.py가 만든 파일이니 손으로 고치지 않습니다.\n   s 배율, X Z 게임 자리, c 경계, b 건물 [윤곽, 층수, 이름, 현관], r 길 [등급, 점], a 잔디·운동장·연못, g 정문 [자리, 바깥 방향], x 길이 경계를 지나는 곳 */\nconst UNID='+t+';\n')
