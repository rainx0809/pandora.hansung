"""실제 도로(OpenStreetMap)에서 게임에 빠진 길을 골라 기존 도로망에 잇는다.
python3 -I plan.py 자료폴더 : 자료폴더에 exp.json(게임에서 뽑은 도로, 높이, 비워 둘 자리)과 rel/*.json(버스 노선의 도로)이 있어야 한다.
결과 new.json: 새 교차로 N, 새 길 E, 나눌 길 S (a b -> 나누는 점들)"""
import json, glob, sys, math, heapq, collections
D = sys.argv[1]; D_SRC = __file__.rsplit('/', 1)[0] + '/../../src/js'; G = json.load(open(D + '/exp.json')); W, H = G['W'], G['H']; CS = 6; X0, Z0 = -4086, -3324
LG = G['LG']; A0, B0 = 126.74, 37.38; dist = math.dist
def LL(a, b):
    i = (a - A0) / .01; j = (b - B0) / .01; I = min(max(int(i), 0), len(LG) - 2); J = min(max(int(j), 0), len(LG[0]) - 2); u = i - I; v = j - J
    return tuple((LG[I][J][k] * (1 - u) + LG[I + 1][J][k] * u) * (1 - v) + (LG[I][J + 1][k] * (1 - u) + LG[I + 1][J + 1][k] * u) * v for k in (0, 1))
def inv(x, z):
    a, b = 126.98, 37.55
    for _ in range(90):
        u, v = LL(a, b); a += (x - u) / 20371 * .7; b -= (z - v) / 25612 * .7
    return a, b
def cell(x, z): return int((x - X0) // CS), int((z - Z0) // CS)
def occ(x, z):
    i, j = cell(x, z); return G['o'][i + j * W] if 0 <= i < W and 0 <= j < H else 9
def hgt(x, z):
    i, j = cell(x, z); return G['h'][i + j * W] / 10 if 0 <= i < W and 0 <= j < H else 0
# ── 실제 길 모으기 ──
N, WY = {}, {}
BAD = {'강변북로', '올림픽대로', '내부순환로', '북부간선도로', '동부간선도로', '서부간선도로', '경부고속도로', '노들로', '제2자유로', '자유로', '서울양양고속도로', '수도권제1순환고속도로', '서울춘천고속도로', '청계천로', '한남대로'}
for f in glob.glob(D + '/rel/*.json'):
    for e in json.load(open(f)).get('elements', []):
        if e['type'] == 'node' and 'lon' in e: N[e['id']] = LL(e['lon'], e['lat'])
        elif e['type'] == 'way':
            t = e.get('tags') or {}; h = t.get('highway', '')
            if h in ('trunk', 'primary', 'secondary', 'tertiary', 'residential', 'unclassified') and not t.get('tunnel') and t.get('name') and t['name'] not in BAD and not any(k in t['name'] for k in ('대교', '고가', '지하차도', '터널', '고속')): WY[e['id']] = (t['name'], h, e.get('nodes', []))
RK = {'trunk': 0, 'primary': 0, 'secondary': 1, 'tertiary': 2, 'residential': 3, 'unclassified': 3}
by = collections.defaultdict(list)
for n, h, ns in WY.values():
    P = [N[i] for i in ns if i in N]
    if len(P) > 1: by[n].append((h, P))
def chains(ws):  # 이름이 같은 길 조각을 이어 가장 긴 줄기를 차례로 뽑는다
    V = []; adj = collections.defaultdict(list)
    def vid(p):
        for i, q in enumerate(V):
            if dist(p, q) < 9: return i
        V.append(p); return len(V) - 1
    for h, P in ws:
        a = vid(P[0])
        for p, q in zip(P, P[1:]):
            n = max(1, int(dist(p, q) / 30))
            for k in range(1, n + 1):
                b = vid((p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n))
                if a != b: w = dist(V[a], V[b]); adj[a].append((b, w)); adj[b].append((a, w))
                a = b
    used = set(); out = []
    def far(s):
        d = {s: 0}; pr = {}; Q = [(0, s)]; 
        while Q:
            c, u = heapq.heappop(Q)
            if c > d[u]: continue
            for v, w in adj[u]:
                if v not in used and c + w < d.get(v, 1e9): d[v] = c + w; pr[v] = u; heapq.heappush(Q, (c + w, v))
        t = max(d, key=d.get); return t, d[t], pr
    for _ in range(8):
        best = None; seen = set()
        for s in list(adj):
            if s in used or s in seen: continue
            t, _, pr = far(s); seen |= set(pr) | {s}; u, L, pr = far(t)
            if not best or L > best[0]: best = (L, t, u, pr)
        if not best or best[0] < 70: break
        L, t, u, pr = best; c = [u]
        while c[-1] != t: c.append(pr[c[-1]])
        used |= set(c); out.append([V[i] for i in c])
    return out
def resample(P, s=10):
    o = [P[0]]; r = 0
    for a, b in zip(P, P[1:]):
        L = dist(a, b)
        if L < 1e-6: continue
        d = s - r
        while d <= L: o.append((a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L)); d += s
        r = L - (d - s)
    if dist(o[-1], P[-1]) > 2: o.append(P[-1])
    return o
def smooth(P, n=2):
    for _ in range(n): P = [P[0]] + [tuple((P[i - 1][k] + 2 * P[i][k] + P[i + 1][k]) / 4 for k in (0, 1)) for i in range(1, len(P) - 1)] + [P[-1]]
    return P
# ── 지금 도로망 ──
ED = []; ND = {k: tuple(v) for k, v in G['N'].items()}; CK = 24; HS = collections.defaultdict(list); EL = collections.defaultdict(list)
def add_edge(e):
    e['i'] = len(ED); ED.append(e); s = 0; q = e['q']; e['s'] = [0]
    for a, b in zip(q, q[1:]): s += dist(a, b); e['s'].append(s)
    e['L'] = s
    for k, (x, z) in enumerate(q): (EL if e.get('el') else HS)[(int(x // CK), int(z // CK))].append((x, z, e['i'], k))
for e in G['E']: add_edge(dict(e))
def near(x, z, T=HS, r=3, skip=None):
    m = (1e9, None, 0); i, j = int(x // CK), int(z // CK)
    for a in range(-r, r + 1):
        for b in range(-r, r + 1):
            for u, v, e, k in T.get((i + a, j + b), ()):
                d = math.hypot(u - x, v - z)
                if d < m[0] and e != skip: m = (d, e, k)
    return m
# 게임 코드가 이름이나 교차로 짝으로 직접 가리키는 길은 나누지 않는다
import re
SRC = ''.join(open(f).read() for f in sorted(glob.glob(D_SRC + '/*.js')) if '04b' not in f)
PAIR = set(re.findall(r"['\[]([a-z0-9]{2,4})','([a-z0-9]{2,4})'", SRC)) | set(re.findall(r"ND\.(\w+)&&e\.b===?ND\.(\w+)", SRC))
NMS = set(re.findall(r"e\.nm===?'([^']+)'", SRC)) | {'양재대로'}
for e in ED: e['keep'] = (e['a'], e['b']) in PAIR or (e['b'], e['a']) in PAIR or e['nm'] in NMS
print('안 나누는 길', sum(e['keep'] for e in ED))
SPL = collections.defaultdict(list); deg = collections.Counter()
for e in ED: deg[e['a']] += 1; deg[e['b']] += 1
NEW = {}; cnt = [0]; OUT = []
def newnode(x, z, nm):
    cnt[0] += 1; k = 'q' + '0123456789abcdefghijklmnopqrstuvwxyz'[cnt[0] // 36] + '0123456789abcdefghijklmnopqrstuvwxyz'[cnt[0] % 36]; ND[k] = (x, z); NEW[k] = (nm, x, z); return k
def dirs(k):  # 교차로에서 나가는 방향들
    o = []
    for e in ED:
        if e.get('dead'): continue
        for end, q in ((e['a'], e['q']), (e['b'], e['q'][::-1])):
            if end == k: p = next((p for p in q if dist(p, q[0]) > 16), q[-1]); o.append(math.atan2(p[0] - q[0][0], p[1] - q[0][1]))
    return o
def adiff(a, b): return abs((a - b + math.pi) % (2 * math.pi) - math.pi)
def attach(p, nx, nm, dry):  # 길 끝 p(다음 점 nx)를 도로망에 붙인다 → 교차로 이름
    d, ei, k = near(*p)
    if ei is None or d > 62: return None
    e = ED[ei]; s = e['s'][k]; best = None
    for end, r in ((e['a'], s), (e['b'], e['L'] - s)):
        if r < 46 and (best is None or r < best[1]): best = (end, r)
    c = e['q'][k]
    def ok(c, ds):
        a = math.atan2(nx[0] - c[0], nx[1] - c[1]); return all(adiff(a, b) > .6 for b in ds)
    if best:
        k0 = best[0]
        if dist(ND[k0], p) < 75 and deg[k0] < 5 and ok(ND[k0], dirs(k0)): return k0
        if best[1] < 30: return None
    if e.get('keep') or e.get('br') or e.get('un') or e.get('tn') or e.get('el'): return None
    q = e['q']; t = math.atan2(q[min(k + 3, len(q) - 1)][0] - q[max(0, k - 3)][0], q[min(k + 3, len(q) - 1)][1] - q[max(0, k - 3)][1])
    if not ok(c, [t, t + math.pi]): return None
    if dry: return ('split', ei, k)
    n = newnode(c[0], c[1], nm); deg[n] += 2; e['dead'] = 1
    for T in (HS,):
        for key in {(int(x // CK), int(z // CK)) for x, z in q}: T[key] = [v for v in T[key] if v[2] != ei]
    for a, b, g in ((e['a'], n, q[:k + 1]), (n, e['b'], q[k:])): add_edge({**{x: e[x] for x in ('nm', 'hw', 'el', 'br', 'un', 'tn', 'bz', 'keep') if x in e}, 'a': a, 'b': b, 'q': g, 'new': e.get('new', 0), 'o': e.get('o', (e['a'], e['b'])), 'root': e.get('root', ei)})
    return n
SAME = collections.defaultdict(list)
for e in G['E']: SAME[e['nm']] += e['q'][::2]
def twin(n, p): return any(abs(x - p[0]) < 150 and abs(z - p[1]) < 150 for x, z in SAME.get(n, ()))
def blocked(p):
    x, z = p
    if abs(x) > 3980 or abs(z) > 3220: return 'edge'
    if hgt(x, z) < 1.4: return 'water'
    if hgt(x, z) > 30: return 'hill'
    for a, b in ((0, 0), (9, 0), (-9, 0), (0, 9), (0, -9), (6, 6), (-6, 6), (6, -6), (-6, -6)):
        if occ(x + a, z + b) in (3, 4): return 'site'
    d = near(x, z, EL, 1)
    if d[0] < 21:
        e = ED[d[1]]; s = e['s'][d[2]]
        if not (e['u0'] + 40 < s < e['u1'] - 40): return 'ramp'
    return None
why = collections.Counter(); cand = []
for n, ws in by.items():
    r = min(RK[h] for h, _ in ws)
    for c in chains(ws): cand.append((r, n, smooth(resample(c))))
cand.sort(key=lambda c: (c[0], -len(c[2])))
SEP = 33
for rnd in range(3):
    for r, n, P in cand:
        if r == 3 and (rnd < 1 or len(P) < 14): continue
        free = [near(*p, r=2)[0] > SEP and not blocked(p) and not twin(n, p) for p in P]; i = 0
        while i < len(P):
            if not free[i]: i += 1; continue
            j = i
            while j + 1 < len(P) and free[j + 1]: j += 1
            run = P[i:j + 1]; i = j + 1
            if (len(run) - 1) * 10 < 50: why['짧음'] += 1; continue
            if any(abs(hgt(*a) - hgt(*b)) > 2.2 for a, b in zip(run, run[1:])): why['가파름'] += 1; continue
            # 양 끝을 잇는다. 한쪽이 못 이어지면 조금씩 물러난다
            ends = []
            for side in (0, 1):
                R = run if side == 0 else run[::-1]; f = None
                for cut in range(0, min(5, len(R) - 5)):
                    t = attach(R[cut], R[cut + 2], n, 1)
                    if t: f = cut; break
                ends.append(f)
            if ends == [None, None] or None in ends and len(run) < 15: why['못 이음'] += 1; continue
            Lr = (len(run) - 1) * 10
            if Lr < 70 or Lr > 1.7 * dist(run[0], run[-1]): why['꼬임'] += 1; continue
            m = sum(min(near(*p)[0], 90) for p in run) / len(run)
            if m < 42: why['너무 붙음'] += 1; continue
            a, b = (0 if v is None else v for v in ends); R = run[a:len(run) - b]
            if len(R) < 5: continue
            # 끝에서 교차로까지의 짧은 구간도 비어 있어야 한다
            if None not in ends:
                ta, tb = attach(R[0], R[2], n, 1), attach(R[-1], R[-3], n, 1)
                if ta == tb or ta[0] == tb[0] == 'split' and ta[1] == tb[1] and abs(ta[2] - tb[2]) < 20: why['고리'] += 1; continue
            ka = attach(R[0], R[2], n, 0) if ends[0] is not None else newnode(*R[0], n)
            kb = attach(R[-1], R[-3], n, 0) if ends[1] is not None else newnode(*R[-1], n)
            if not ka or not kb or ka == kb: why['어긋남'] += 1; continue
            if None in ends: why['막다른 끝'] += 1
            A, B = ND[ka], ND[kb]; q = [A] + [p for p in R if dist(p, A) > 16 and dist(p, B) > 16] + [B]; q = smooth(resample(q, 8), 3); q[0] = A; q[-1] = B
            hw = 7.2 if r == 0 else 6.2 if r < 3 else 5.5
            e = {'a': ka, 'b': kb, 'nm': n, 'hw': hw, 'q': q, 'el': False, 'br': False, 'un': False, 'tn': 0, 'bz': False, 'new': 1}; e['o'] = None; e['root'] = -1; add_edge(e); deg[ka] += 1; deg[kb] += 1; why['만듦'] += 1
def line(e):  # 게임 도로 글 한 줄
    q = e['q']; A, B = q[0], q[-1]; L = dist(A, B) or 1
    if max(abs((B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0])) / L for p in q) < .5: P = []
    else:
        R = resample(q, 26)[1:-1]
        if R and dist(R[-1], B) < 14: R = R[:-1]
        P = ['%.5f,%.5f' % inv(*p) for p in R]
    return ' '.join([e['a'], e['b'], '%g' % e['h'], e['nm']] + P)
if '--write' in sys.argv:
    p = D_SRC + '/04-geography.js'; T = open(p).read().split('\n'); i = next(i for i, l in enumerate(T) if l.startswith('const E=`')); i0, i1 = T[i].index('`') + 1, T[i].index('`.split(')
    old = T[i][i0:i1].split('|'); assert len(old) == len(G['E']); out = []
    for k, t in enumerate(old):
        g = t.split(' '); assert (g[0], g[1]) == (G['E'][k]['a'], G['E'][k]['b'])
        ps = [e for e in ED if e.get('root', e['i']) == k and not e.get('dead')]
        if len(ps) == 1 and ps[0]['i'] == k: out.append(t); continue
        for e in ps: e['h'] = float(g[2]); out.append(line(e))
    for e in ED:
        if e.get('new') and not e.get('dead'): e['h'] = e['hw']; out.append(line(e))
    T[i] = T[i][:i0] + '|'.join(out) + T[i][i1:]
    j = next(i for i, l in enumerate(T) if l.startswith('const ND={};`')); a = T[j].index('`') + 1
    T[j] = T[j][:a] + ''.join('%s %s %.5f,%.5f|' % (k, v[0], *inv(v[1], v[2])) for k, v in NEW.items()) + T[j][a:]; open(p, 'w').write('\n'.join(T)); print('길', len(out))
print(why); L = collections.Counter(); 
for e in ED:
    if e.get('new') and not e.get('dead'): L[e['nm']] += e['L']
print('새 길', len(L), '이름', int(sum(L.values())), '길이', sum(1 for e in ED if e.get('new') and not e.get('dead')), '조각, 나눈 옛 길', len({e['o'] for e in ED if e.get('o') and not e.get('dead')}), '교차로', len(NEW))
json.dump({'E': [{k: e[k] for k in ('a', 'b', 'nm', 'hw', 'q', 'new', 'o', 'br', 'el') if k in e} for e in ED if not e.get('dead') and (e.get('new') or e.get('o'))], 'N': NEW, 'LL': {k: inv(v[1], v[2]) for k, v in NEW.items()}}, open(D + '/new.json', 'w'), ensure_ascii=False)
if len(sys.argv) > 2 and sys.argv[2] != '--write':
    from PIL import Image, ImageDraw, ImageFont
    im = Image.new('RGB', (W * 2, H * 2)); px = im.load(); C = {0: (238, 238, 238), 1: (238, 238, 238), 3: (205, 185, 150), 4: (150, 200, 140)}
    for j in range(H):
        for i in range(W):
            h = G['h'][i + j * W] / 10; c = (140, 180, 230) if h < 1.4 else C.get(G['o'][i + j * W], (238,) * 3)
            if h > 14 and c[0] == 238: c = (170, 205, 160)
            for a in (0, 1):
                for b in (0, 1): px[i * 2 + a, j * 2 + b] = c
    d = ImageDraw.Draw(im); p = lambda q: ((q[0] - X0) / 3, (q[1] - Z0) / 3); ft = ImageFont.truetype('/usr/share/fonts/opentype/unifont/unifont.otf', 16)
    for e in ED:
        if not e.get('dead'): d.line([p(q) for q in e['q']], fill=(220, 40, 40) if e.get('new') else (190, 120, 200) if e.get('el') else (110, 110, 110), width=max(3, int(e['hw'] * .7)))
    for e in ED:
        if e.get('new') and not e.get('dead') and e['L'] > 90: d.text(p(e['q'][len(e['q']) // 2]), e['nm'], font=ft, fill='black', stroke_width=2, stroke_fill='white')
    im.save(sys.argv[2])
