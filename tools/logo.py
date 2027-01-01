# 로고 만들기: python3 tools/logo.py → logo.svg, word.svg, icon.svg
# 글자는 글꼴을 쓰지 않고 여기서 직접 그린다
from math import hypot
from pathlib import Path
# 모서리를 굴린 다각형: (x, y, 반지름)
def rp(P, ox=0):
    n = len(P); d = ''
    for i, (x, y, r) in enumerate(P):
        a, b = P[i - 1], P[(i + 1) % n]; la = hypot(a[0] - x, a[1] - y); lb = hypot(b[0] - x, b[1] - y); r = min(r, la / 2, lb / 2)
        p = (x + (a[0] - x) / la * r, y + (a[1] - y) / la * r); q = (x + (b[0] - x) / lb * r, y + (b[1] - y) / lb * r)
        d += f"{'L' if i else 'M'}{p[0]+ox:.1f} {p[1]:.1f}" + (f"Q{x+ox:.1f} {y:.1f} {q[0]+ox:.1f} {q[1]:.1f}" if r else '')
    return d + 'z'
def slit(x, y, w, h, r=9): return [(x, y, r), (x + w, y, r), (x + w, y + h, r), (x, y + h, r)]
# 글자: (폭, 겉모양과 가는 틈). 둥근 블록 소문자, 기둥 51, 틈 18. 올려 뻗은 기둥과 끝만 비스듬히 자른다
CT = slit(51, -119, 18, 78, 7)
GL = {
 'p': (120, [[(0,-160,8),(120,-160,42),(120,0,42),(52,0,0),(52,36,0),(0,46,0)], CT]),
 'a': (120, [[(2,-160,30),(120,-160,42),(120,0,0),(0,0,36),(0,-99,32),(69,-99,0),(69,-119,6),(51,-119,6),(51,-112,0),(2,-112,0)], slit(51,-66,18,32,6)]),
 'n': (120, [[(0,-160,8),(120,-160,42),(120,0,0),(69,0,0),(69,-119,7),(51,-119,7),(51,0,0),(0,0,0)]]),
 'd': (120, [[(69,-198,0),(120,-212,0),(120,0,8),(0,0,42),(0,-160,42),(69,-160,0)], CT]),
 'o': (120, [[(0,-160,42),(120,-160,42),(120,0,42),(0,0,42)], CT]),
 'r': (98, [[(0,-160,8),(98,-160,36),(98,-88,0),(69,-96,0),(69,-119,6),(51,-119,6),(51,0,0),(0,0,0)]]),
 'h': (120, [[(0,-212,0),(51,-198,0),(51,-160,0),(120,-160,42),(120,0,0),(69,0,0),(69,-119,7),(51,-119,7),(51,0,0),(0,0,0)]]),
 's': (114, [[(0,-160,38),(114,-160,14),(108,-117,0),(53,-117,6),(53,-102,6),(114,-102,38),(114,0,38),(0,0,14),(6,-43,0),(61,-43,6),(61,-58,6),(0,-58,38)]]),
 'u': (120, [[(0,-160,0),(51,-160,0),(51,-41,7),(69,-41,7),(69,-160,0),(120,-160,0),(120,0,8),(0,0,42)]]),
 'g': (120, [[(0,-160,42),(120,-160,8),(120,46,42),(4,46,8),(10,10,0),(69,10,6),(69,0,0),(0,0,42)], CT]),
 'c': (110, [[(0,-160,42),(110,-160,38),(110,-94,0),(69,-100,0),(69,-119,7),(51,-119,7),(51,-41,7),(69,-41,7),(69,-60,0),(110,-66,0),(110,0,38),(0,0,42)]]),
 'i': (51, [slit(0,-160,51,160,0), [(0,-212,0),(51,-202,0),(51,-175,0),(0,-175,0)]]),
 't': (92, [[(0,-202,0),(51,-212,0),(51,-160,0),(92,-160,0),(88,-118,0),(51,-118,0),(51,-41,7),(92,-41,0),(92,0,10),(0,0,38)]]),
 'y': (120, [[(0,-160,0),(51,-160,0),(51,-41,7),(69,-41,7),(69,-160,0),(120,-160,0),(120,46,42),(4,46,8),(10,10,0),(69,10,6),(69,0,0),(0,0,42)]]),
}
def word(t, ox=0, oy=0, gap=8):
    d = ''; x = ox
    for c in t:
        w, S = GL[c]; d += ''.join(rp([(a, b + oy, r) for a, b, r in s], x) for s in S); x += w + gap
    return d, x - gap
ROOT = Path(__file__).resolve().parent.parent
INK = '#1a0b2b'
DEF = '<defs><linearGradient id="lgT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a49d8"/><stop offset=".38" stop-color="#a24be0"/><stop offset=".68" stop-color="#ff5fa2"/><stop offset="1" stop-color="#ffb25e"/></linearGradient></defs>'
# 글자 뒤에 서는 커다란 HS(한성). 안쪽에 남산서울타워와 도시 그림자
def bigHS(): # 장식 없는 굵은 블록, 모서리는 비스듬히 깎는다
    t, b = -520, 560
    h = [(-22,t),(176,t),(176,-58),(282,-58),(282,t),(462,t),(462,b),(282,b),(282,112),(176,112),(176,b),(12,b)]
    q = [(590,t),(976,t),(958,-334),(700,-334),(676,-310),(676,-82),(700,-58),(872,-58),(954,24),(954,478),(872,b),(480,b),(496,374),(752,374),(776,350),(776,136),(752,112),(584,112),(502,30),(502,-432)]
    return ''.join('M' + 'L'.join(f'{x} {y}' for x, y in l) + 'z' for l in (h, q))
TW = 'M-420 0Q-200 -40 -84 -150L-30 -190L-24 -560L-52 -600Q-92 -622 -98 -660V-730Q-92 -766 -52 -784V-812H-30V-846H-15L-7 -980L0 -1060L7 -980L15 -846H30V-812H52V-784Q92 -766 98 -730V-660Q92 -622 52 -600L24 -560L30 -190L84 -150Q200 -40 420 0z'
CITY = ''.join(f'M{x} 580V{560-h}h{w}V580z' for x, w, h in [(-30,50,150),(20,46,250),(66,40,120),(106,60,200),(260,50,130),(310,46,290),(356,50,170),(406,70,230),(490,60,110),(550,46,170),(596,60,90),(656,50,150),(706,60,110),(766,50,190),(816,46,330),(862,50,210),(912,70,270)])
def rows(L):
    return ''.join(word(t, x, y)[0] for t, x, y in L)
def block(d, sw): # 흰 글자와 하나로 붙은 굵은 테, 오른쪽 아래로 두께
    return f'<path d="{d}" transform="translate(9 11)" fill="{INK}" stroke="{INK}" stroke-width="{sw}"/><path d="{d}" fill="{INK}" stroke="{INK}" stroke-width="{sw}"/><path d="{d}" fill="#fff" fill-rule="evenodd"/>'
L3 = rows([('pandora', 0, 0), ('hansung', 64, 218), ('city', 268, 436)])
H = bigHS()
def emblem():
    return f'<clipPath id="lgH"><path d="{H}"/></clipPath><path d="{H}" fill="{INK}" stroke="{INK}" stroke-width="62" transform="translate(9 11)"/><path d="{H}" fill="url(#lgT)"/><g clip-path="url(#lgH)"><circle cx="800" cy="-428" r="58" fill="#ffe08a" opacity=".95"/><path transform="translate(82 20) scale(.5 .5)" d="{TW}" fill="{INK}"/><path d="M270 -190Q330 -300 400 -232Q450 -280 560 -214Q640 -250 700 -180V-20H270z" fill="{INK}" opacity=".55"/><path d="{CITY}" fill="{INK}" opacity=".92"/></g><path d="{H}" fill="none" stroke="#fff" stroke-width="9"/>'
logo = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-66 -578 1094 1206" role="img" aria-label="Pandora Hansung City">{DEF}<g stroke-linejoin="round">{emblem()}{block(L3,44)}</g></svg>'
W, w = word('pandora')
wm = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -224 {w+40:.0f} 286" role="img" aria-label="Pandora"><path d="{W}" fill="#fff" fill-rule="evenodd"/></svg>'
icon = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{DEF}<rect width="512" height="512" rx="104" fill="url(#lgT)"/><g stroke-linejoin="round" transform="translate(74 246) scale(.385 .36)"><path d="{H}" fill="{INK}" stroke="{INK}" stroke-width="84" transform="translate(12 14)"/><path d="{H}" fill="#fff"/></g></svg>'
for n, s in (('logo', logo), ('word', wm), ('icon', icon)): (ROOT / f'{n}.svg').write_text(s)
