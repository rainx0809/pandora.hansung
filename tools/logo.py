# 로고 만들기: python3 tools/logo.py → logo.svg, word.svg, icon.svg
# 글자 윤곽은 tools/logo-glyphs.json (오픈 라이선스 글꼴에서 뽑은 것, 이름은 그 안에)
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
GL = json.loads(Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / 'tools/logo-glyphs.json').read_text())
INK = '#1a0b2b'
DEF = '<defs><linearGradient id="lgT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a49d8"/><stop offset=".38" stop-color="#a24be0"/><stop offset=".68" stop-color="#ff5fa2"/><stop offset="1" stop-color="#ffb25e"/></linearGradient></defs>'
# 글자 뒤에 서는 커다란 HS(한성): 안쪽에 남산서울타워와 도시 그림자
HS = GL['HS']
TW = 'M-420 0Q-200 -40 -84 -150L-30 -190L-24 -560L-52 -600Q-92 -622 -98 -660V-730Q-92 -766 -52 -784V-812H-30V-846H-15L-7 -980L0 -1060L7 -980L15 -846H30V-812H52V-784Q92 -766 98 -730V-660Q92 -622 52 -600L24 -560L30 -190L84 -150Q200 -40 420 0z'
CITY = ''.join(f'M{x} 900V{560-h}h{w}V900z' for x, w, h in [(-30,50,150),(20,46,250),(66,40,120),(106,66,200),(172,96,150),(260,50,130),(310,46,290),(356,50,170),(406,70,230),(490,60,110),(550,46,170),(596,60,90),(656,50,150),(706,60,110),(766,50,190),(816,46,330),(862,50,210),(912,110,270)])
def mv(d, sx, sy, ox, oy): # 윤곽을 늘리고 옮긴다
    o = ''
    for c, a in re.findall(r'([MLQCHVZ])([^MLQCHVZ]*)', d):
        v = [float(n) for n in re.findall(r'-?[\d.]+', a)]
        o += c + ' '.join(f'{n*sx+ox:.1f}' if c == 'H' or c != 'V' and not k % 2 else f'{n*sy+oy:.1f}' for k, n in enumerate(v))
    return o
def word(t, x0, x1, y, h, gap=10): # 기준선 y, 소문자 높이 h로 x0에서 x1까지 꽉 채운다
    W = sum(GL[c][0] for c in t) + gap * (len(t) - 1); k = (x1 - x0) / W; d = ''; x = x0
    for c in t: d += mv(GL[c][1], k, h / 160, x, y); x += (GL[c][0] + gap) * k
    return d
def block(d, sw): # 흰 글자와 하나로 붙은 굵은 테, 오른쪽 아래로 두께
    return f'<path d="{d}" transform="translate(9 11)" fill="{INK}" stroke="{INK}" stroke-width="{sw}"/><path d="{d}" fill="{INK}" stroke="{INK}" stroke-width="{sw}"/><path d="{d}" fill="#fff"/>'
L3 = word('pandora', -50, 930, -10, 160) + word('hansung', 10, 1020, 212, 160) + word('city', 260, 800, 434, 160)
H = HS
def emblem():
    return f'<clipPath id="lgH"><path d="{H}"/></clipPath><path d="{H}" fill="{INK}" stroke="{INK}" stroke-width="62" transform="translate(9 11)"/><path d="{H}" fill="url(#lgT)"/><g clip-path="url(#lgH)"><circle cx="800" cy="-428" r="58" fill="#ffe08a" opacity=".95"/><path transform="translate(106 30) scale(.46 .49)" d="{TW}" fill="{INK}"/><path d="M200 -190Q330 -300 420 -225Q520 -290 640 -200Q760 -260 1020 -170V0H200z" fill="{INK}" opacity=".55"/><path d="{CITY}" fill="{INK}" opacity=".92"/></g><path d="{H}" fill="none" stroke="#fff" stroke-width="9"/>'
logo = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-106 -586 1186 1264" role="img" aria-label="Pandora Hansung City">{DEF}<g stroke-linejoin="round">{emblem()}{block(L3,44)}</g></svg>'
W, w = word('pandora', 0, 880, 0, 160), 880
wm = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -250 {w+32:.0f} 320" role="img" aria-label="Pandora"><path d="{W}" fill="#fff"/></svg>'
icon = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{DEF}<rect width="512" height="512" rx="104" fill="url(#lgT)"/><g stroke-linejoin="round" transform="translate(76 242) scale(.37 .32)"><path d="{H}" fill="{INK}" stroke="{INK}" stroke-width="84" transform="translate(12 14)"/><path d="{H}" fill="#fff"/></g></svg>'
for n, s in (('logo', logo), ('word', wm), ('icon', icon)): (ROOT / f'{n}.svg').write_text(s)
