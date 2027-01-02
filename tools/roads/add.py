"""손으로 정한 길을 도로망에 넣는다. python3 -I add.py exp.json 길목록.json [--write]
길목록: {"nodes":{키:[이름,x,z]|[이름,"a-b 도로이름"(그 길의 x,z와 가장 가까운 곳을 나눔),x,z]}, "edges":[[a,b,폭,이름,[[x,z]...],매끈]]}"""
import json, sys, math
G = json.load(open(sys.argv[1])); R = json.load(open(sys.argv[2])); LG = G['LG']; A0, B0 = 126.74, 37.38; dist = math.dist
def LL(a, b):
    i = (a - A0) / .01; j = (b - B0) / .01; I = min(max(int(i), 0), len(LG) - 2); J = min(max(int(j), 0), len(LG[0]) - 2); u = i - I; v = j - J
    return tuple((LG[I][J][k] * (1 - u) + LG[I + 1][J][k] * u) * (1 - v) + (LG[I][J + 1][k] * (1 - u) + LG[I + 1][J + 1][k] * u) * v for k in (0, 1))
def inv(x, z):
    a, b = 126.98, 37.55
    for _ in range(90): u, v = LL(a, b); a += (x - u) / 20371 * .7; b -= (z - v) / 25612 * .7
    return a, b
f = lambda p: '%.5f,%.5f' % inv(*p); P = __file__.rsplit('/', 1)[0] + '/../../src/js/04-geography.js'; T = open(P).read().split('\n')
i = next(i for i, l in enumerate(T) if l.startswith('const E=`')); i0, i1 = T[i].index('`') + 1, T[i].index('`.split('); old = T[i][i0:i1].split('|'); assert len(old) == len(G['E'])
j = next(i for i, l in enumerate(T) if l.startswith('const ND={};`')); nd = ''; pos = {k: tuple(v) for k, v in G['N'].items()}; cut = {}
for k, v in R['nodes'].items():
    assert k not in pos, k
    if len(v) == 3: pos[k] = tuple(v[1:])
    else:
        e = next(n for n, e in enumerate(G['E']) if (e['a'] + '-' + e['b'] + ' ' + e['nm']) == v[1]); q = G['E'][e]['q']
        b = min(((dist((a[0] + (c[0] - a[0]) * t / 10, a[1] + (c[1] - a[1]) * t / 10), v[2:]), n + t / 10) for n, (a, c) in enumerate(zip(q, q[1:])) for t in range(11))); n = int(b[1]); t = b[1] - n
        if n >= len(q) - 1: n -= 1; t = 1
        pos[k] = (q[n][0] + (q[n + 1][0] - q[n][0]) * t, q[n][1] + (q[n + 1][1] - q[n][1]) * t); cut.setdefault(e, []).append((b[1], k)); print(k, '거리', round(b[0], 1), [round(c) for c in pos[k]])
    nd += '%s %s %s|' % (k, v[0], f(pos[k]))
out = []
for n, t in enumerate(old):
    if n not in cut: out.append(t); continue
    g = t.split(' '); q = G['E'][n]['q']; a = g[0]; s = 0
    for u, k in sorted(cut[n]) + [(len(q) - 1, g[1])]:
        A, B = pos[a], pos[k]; m = [p for w, p in enumerate(q) if s < w < u and dist(p, A) > 14 and dist(p, B) > 14]; L = dist(A, B)
        w = max([abs((B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0])) / L for p in m] or [0]); m = m[::4] if w > .5 else []
        out.append(' '.join([a, k, g[2], g[3]] + [f(p) for p in m])); a = k; s = u
for a, b, h, nm, via in R['edges']: assert a in pos and b in pos, (a, b); out.append(' '.join([a, b, '%g' % h, nm] + [f(p) for p in via]))
T[i] = T[i][:i0] + '|'.join(out) + T[i][i1:]; a = T[j].index('`') + 1; T[j] = T[j][:a] + nd + T[j][a:]
if '--write' in sys.argv: open(P, 'w').write('\n'.join(T)); print('씀', len(out))
