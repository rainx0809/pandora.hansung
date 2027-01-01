# Rocketbox(MIT) GLB → 게임 뼈대에 맞춘 몸과 머리 조각. extract.py 모델폴더 텍스처폴더 결과폴더
import json, struct, glob, sys, os
import numpy as np
from PIL import Image
G, TX, OUT = sys.argv[1:4]
BODY = {'Male_Adult_02':'ma','Male_Adult_03':'mb','Male_Adult_08':'mc','Male_Adult_09':'md','Male_Adult_10':'me','Male_Adult_17':'mf','Male_Adult_20':'mg','Business_Male_02':'mh','Business_Male_06':'mi','Police_Male_07':'mp','Construction_Male_07':'mv',
 'Female_Adult_03':'fa','Female_Adult_05':'fb','Female_Adult_08':'fc','Female_Adult_11':'fd','Female_Adult_12':'fe','Female_Adult_14':'ff','Business_Female_04':'fg','Sports_Female_02':'fh'}
HEAD = {'Male_Adult_09':'H1','Male_Adult_10':'H2','Business_Male_02':'H3','Female_Adult_03':'H4','Female_Adult_11':'H5','Sports_Female_02':'H6'}
CT = {5121:np.uint8, 5123:np.uint16, 5125:np.uint32, 5126:np.float32}; NC = {'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def quat(q):
    x,y,z,w = q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def arc(a, b): # a를 b로 돌리는 가장 짧은 회전
    a = a/np.linalg.norm(a); b = b/np.linalg.norm(b); v = np.cross(a,b); c = a@b; K = np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
def load(n):
    b = open(f'{G}/{n}.glb','rb').read(); L = struct.unpack('<I', b[12:16])[0]; g = json.loads(b[20:20+L]); B = b[28+L:]
    def acc(i):
        a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; t = CT[a['componentType']]; c = NC[a['type']]; o = v.get('byteOffset',0)+a.get('byteOffset',0); s = v.get('byteStride',0); z = np.dtype(t).itemsize*c
        if s and s != z: return np.array([np.frombuffer(B,t,c,o+k*s) for k in range(a['count'])])
        return np.frombuffer(B,t,a['count']*c,o).reshape(-1,c).copy()
    W = [None]*len(g['nodes']); par = {}
    def walk(i, M):
        q = g['nodes'][i]; m = np.eye(4); m[:3,:3] = quat(q.get('rotation',[0,0,0,1]))*np.array(q.get('scale',[1,1,1])); m[:3,3] = q.get('translation',[0,0,0]); W[i] = M@m
        for c in q.get('children',[]): par[c] = i; walk(c, W[i])
    for r in g['scenes'][0]['nodes']: walk(r, np.eye(4))
    sk = g['skins'][0]; J = sk['joints']; IB = acc(sk['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1); N = [g['nodes'][j]['name'] for j in J]; at = {g['nodes'][i].get('name',''):W[i][:3,3] for i in range(len(W))}
    return g, acc, W, J, IB, N, at
def grp(n, side): # 게임 뼈: 0 몸통 1 머리 2,3 팔 4,5 아래팔 6,7 넓적다리 8,9 종아리 (짝수가 왼쪽)
    s = 0 if ' L ' in n else 1
    if 'UpperArm' in n: return 2+s
    if 'Forearm' in n or 'Hand' in n or 'Finger' in n: return 4+s
    if 'Thigh' in n: return 6+s
    if 'Calf' in n or 'Foot' in n or 'Toe' in n: return 8+s
    return 0
os.makedirs(OUT, exist_ok=True); info = {}
for n in sorted(set(BODY)|set(HEAD)):
    g, acc, W, J, IB, N, at = load(n); P = lambda k: at['Bip01 '+k]
    hd = set(); par = {c:i for i,q in enumerate(g['nodes']) for c in q.get('children',[])}
    def under(j, name):
        while j is not None:
            if g['nodes'][j].get('name') == name: return True
            j = par.get(j)
        return False
    isH = [under(j,'Bip01 Head') for j in J]
    down = np.array([0,-1.,0]); R = {}; C = {}; T = {}
    S = .86/((P('L Thigh')+P('R Thigh'))[1]/2)  # 골반 높이를 게임에 맞춘다
    for s in 'LR':
        for a,b,c in ((f'{s} UpperArm',f'{s} Forearm',f'{s} Hand'),(f'{s} Thigh',f'{s} Calf',f'{s} Foot')):
            leg = 'Thigh' in a; A0,B0,C0 = P(a),P(b),P(c); d1 = down; d2 = down
            if leg: # 발은 그대로 땅을 보게 정강이까지만 편다
                C0 = C0.copy(); R[a] = arc(B0-A0,d1); R[b] = arc(C0-B0,d2)
            else: R[a] = arc(B0-A0,d1); R[b] = arc(C0-B0,d2)
            C[a] = A0; T[a] = A0; C[b] = B0; T[b] = A0+d1*np.linalg.norm(B0-A0); C[c] = C0; T[c] = T[b]+d2*np.linalg.norm(C0-B0); R[c] = np.eye(3) if leg else R[b]
    M = []
    for i,(j,nm) in enumerate(zip(J,N)):
        X = W[j]@IB[i]; k = nm.replace('Bip01 ',''); s = k[:1]; q = None
        if k[1:2] == ' ':
            r = k[2:]; q = f'{s} UpperArm' if r.startswith('UpperArm') else f'{s} Forearm' if r.startswith('Forearm') else f'{s} Hand' if r.startswith(('Hand','Finger')) else f'{s} Thigh' if r.startswith('Thigh') else f'{s} Calf' if r.startswith('Calf') else f'{s} Foot' if r.startswith(('Foot','Toe')) else None
        if q: m = np.eye(4); m[:3,:3] = R[q]; m[:3,3] = T[q]-R[q]@C[q]; X = m@X
        M.append(X)
    M = np.array(M); col = np.array([1 if isH[i] else grp(N[i],0) for i in range(len(J))])
    parts = {}
    for p in g['meshes'][0]['primitives']:
        a = p['attributes']; v = acc(a['POSITION']); nn = acc(a['NORMAL']); uv = acc(a['TEXCOORD_0']); w = acc(a['WEIGHTS_0']).astype(float); w /= w.sum(1,keepdims=True); jj = acc(a['JOINTS_0']).astype(int); ix = acc(p['indices']).reshape(-1,3)
        Mv = np.einsum('ij,ijkl->ikl', w, M[jj]); v2 = (np.einsum('ikl,il->ik', Mv, np.c_[v,np.ones(len(v))])[:,:3])*S; n2 = np.einsum('ikl,il->ik', Mv[:,:3,:3], nn); n2 /= np.linalg.norm(n2,axis=1,keepdims=True)+1e-9
        gw = np.zeros((len(v),10))
        for k in range(4): np.add.at(gw,(np.arange(len(v)),col[jj[:,k]]),w[:,k])
        parts[g['materials'][p['material']]['name'].split('_')[-1]] = (v2,n2,uv,gw,ix)
    jt = {k:(P(b)*S).tolist() for k,b in (('neck','Neck'),('head','Head'),('aL','L UpperArm'),('aR','R UpperArm'),('lL','L Thigh'),('lR','R Thigh'))}
    jt['el'] = float(np.linalg.norm(P('L Forearm')-P('L UpperArm'))*S); jt['kn'] = float(np.linalg.norm(P('L Calf')-P('L Thigh'))*S)
    tx = {os.path.basename(f).split('_')[1]:f for f in glob.glob(f'{TX}/*/{n}/Textures/*_color.tga')}
    def sub(part, mask): # 삼각형 고르기
        v,nn,uv,gw,ix = part; ix = ix[mask[ix].all(1)]; u,inv = np.unique(ix,return_inverse=True); return v[u],nn[u],uv[u],gw[u],inv.reshape(-1,3)
    def save(fn, L, jt): # L: [(조각, 칸)] 칸은 텍스처 종류
        o = [np.concatenate([p[k] for p,_ in L]) for k in range(4)]; off = 0; I = []; t = []
        for p,c in L: I.append(p[4]+off); off += len(p[0]); t.append(np.full(len(p[0]),c))
        np.savez(f'{OUT}/{fn}.npz', v=o[0], n=o[1], uv=o[2], w=o[3], i=np.concatenate(I), t=np.concatenate(t)); info[fn] = jt
    op = parts.get('opacity')
    if n in BODY:
        L = [(parts['body'],0)]
        save(BODY[n],L,jt); Image.open(tx['body']).convert('RGB').resize((1024,1024),Image.LANCZOS).save(f'{OUT}/{BODY[n]}.png')
        print(n,BODY[n],[len(p[4]) for p,_ in L],{k:np.round(v,3).tolist() for k,v in jt.items()},'y',parts['body'][0][:,1].min().round(3))
    if n in HEAD:
        L = [(parts['head'],0)]
        if op is not None: L.append((op,1)); Image.open(tx['opacity']).resize((512,512),Image.LANCZOS).save(f'{OUT}/{HEAD[n]}_o.png')
        save(HEAD[n],L,jt); Image.open(tx['head']).convert('RGB').resize((1024,1024),Image.LANCZOS).save(f'{OUT}/{HEAD[n]}.png'); h = parts['head'][0]; print('   ',HEAD[n],[len(p[4]) for p,_ in L],'머리',h.min(0).round(3),h.max(0).round(3))
json.dump(info, open(f'{OUT}/info.json','w'))
