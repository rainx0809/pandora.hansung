import json,sys
from math import *
out=sys.argv[1];E={}
for f in sys.argv[2:]:
    for e in json.load(open(f))['elements']:E[(e['type'],e['id'])]=e
N={k[1]:(v['lon'],v['lat']) for k,v in E.items() if k[0]=='node'}
m=lambda p:((p[0]-126.892)*88150,(37.579-p[1])*111000)
O=((800/1.65)-450,(1490/1.65)-700);t=atan(.75);c=(-cos(t),-sin(t));n=(-c[1],c[0]);S=.5
F=lambda p:(S*((p[0]-O[0])*c[0]+(p[1]-O[1])*c[1]),S*((p[0]-O[0])*n[0]+(p[1]-O[1])*n[1]))
KEY={691116428:'mbc',691116426:'mbcm',691116422:'mbcd',691116427:'mbch',691116425:'mbcl',691116486:'mall',691116451:'sbs',691116449:'ytn',691116450:'ytnb',691116453:'cj',691116454:'cjb',691116455:'pr',691116458:'donga',691116463:'dongb',691116447:'nrd',691116445:'nbiz',691116444:'nbizb',691116448:'pav',691116443:'coop',691116440:'sba',691116431:'magic',691116432:'gugak',691116434:'kgit',691116433:'kgitb',691117502:'lg',691117504:'savoy',691117506:'kea',691117513:'trutec',691117510:'pruA',691117516:'pruB',691120465:'dream',691120461:'woori',691120474:'klid',998568159:'parkm',691017071:'nh',690430801:'kbs',690430788:'sanhak',690430789:'splex',690430791:'cube',992072161:'jtbc',992339156:'ja',690430799:'ianm',690430794:'ian',690430796:'ian',690430798:'ian',691123451:'school'}
SKIP={690430805}
def simp(P,tol):
    P=P[:-1] if P[0]==P[-1] else P;ch=True
    while ch and len(P)>3:
        ch=False
        for i in range(len(P)):
            a,b,q=P[i-1],P[i],P[(i+1)%len(P)];l=hypot(q[0]-a[0],q[1]-a[1]) or 1
            if abs((q[0]-a[0])*(a[1]-b[1])-(a[0]-b[0])*(q[1]-a[1]))/l<tol:P=P[:i]+P[i+1:];ch=True;break
    return P
area=lambda P:abs(sum(P[i][0]*P[i-1][1]-P[i-1][0]*P[i][1] for i in range(len(P))))/2
def ok(x,y,g=0):
    if y>0:return y<163-g and x>-.5*y+7+g*.5 and x<400-.47*y-10
    return y>-166 and 6<x<262
B=[];G=[];D=set()
for (ty,i),e in sorted(E.items()):
    if ty!='way' or i in SKIP:continue
    g=e.get('tags',{});P=[F(m(N[q])) for q in e['nodes'] if q in N]
    if len(P)<4:continue
    x=sum(p[0] for p in P)/len(P);y=sum(p[1] for p in P)/len(P)
    if 'building' in g:
        A=area(P)/S/S;nm=g.get('name','');lv=int(float(g.get('building:levels') or (3 if x<0 else 4)))
        if not ok(x,y) or any(not ok(*p) for p in P) and x<0:continue
        k=KEY.get(i,'')
        if not k:
            if nm.endswith('동') and nm[:-1].isdigit():k='apt'
            elif x<-2 and y>0:
                if A<115:continue
                k='vil'
            elif A<300:continue
        Q=simp(P,.35);B.append([k,lv,round(float(g.get('height') or 0)),[round(v*10) for p in Q for v in p]])
        D.add(k)
    elif 'leisure' in g and g['leisure'] in('park','garden','pitch') or g.get('landuse') in('grass','forest','village_green'):
        if ok(x,y) and area(P)>25:G.append([1 if g.get('leisure')=='pitch' else 0]+[round(v*10) for p in simp(P,.3) for v in p])
print(len(B),len(G),sorted(set(KEY.values())-D));R=F((633/1.65-450,885/1.65-700));print('원형광장',R)
open(out,'w').write('/* 상암 DMC 건물 윤곽과 녹지: 실제 배치의 1/2 (오픈스트리트맵 © 기여자, ODbL). [이름표, 층, 높이, 윤곽 a,b ×10] */\nconst DMB='+json.dumps(B,separators=(',',':'),ensure_ascii=False)+',\n DMG='+json.dumps(G,separators=(',',':'))+';\n')
