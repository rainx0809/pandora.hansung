# 로고 만들기: python3 tools/logo.py → logo.svg, word.svg, icon.svg
# 글자 윤곽은 tools/logo-glyphs.json (오픈 라이선스 글꼴에서 뽑은 것, 이름은 그 안에)
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
GL = json.loads(Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / 'tools/logo-glyphs.json').read_text())
INK = '#1a0b2b'
DEF = '<defs><linearGradient id="lgT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a49d8"/><stop offset=".38" stop-color="#a24be0"/><stop offset=".68" stop-color="#ff5fa2"/><stop offset="1" stop-color="#ffb25e"/></linearGradient></defs>'
# 글자 뒤에 서는 커다란 HS(한성): New Rocker 글꼴(SIL OFL)의 윤곽을 늘린 것. 안쪽에 남산서울타워와 도시 그림자
HS = 'M208 -529Q195 -508 185 -474Q176 -440 170 -400Q165 -361 162 -318Q159 -275 159 -236V-52Q189 -46 220 -46Q252 -45 286 -45Q310 -45 330 -46Q350 -48 376 -51V-259Q376 -330 370 -387Q364 -445 346 -514Q378 -505 412 -505Q450 -505 489 -513Q528 -520 569 -529Q545 -505 532 -468Q519 -432 512 -388Q505 -345 504 -300Q503 -255 503 -216Q503 -182 504 -150Q506 -117 511 -88Q516 -58 524 -33Q533 -9 546 7Q530 54 517 123Q504 193 504 262Q504 300 506 335Q507 371 512 402Q517 433 526 458Q535 484 550 500Q509 524 488 563Q466 602 452 640Q448 621 437 600Q427 579 412 560Q398 542 381 526Q364 510 345 500Q357 479 363 447Q369 414 372 374Q375 333 376 287Q376 240 376 193V132Q350 127 331 125Q312 123 291 123Q251 123 220 126Q189 129 161 135V211Q161 304 172 387Q182 471 217 550Q177 540 146 536Q114 533 90 533Q50 533 21 537Q-8 542 -37 549Q-19 530 -3 500Q13 469 25 431Q36 394 43 352Q50 310 50 268Q50 194 39 124Q28 54 5 7Q30 -68 39 -130Q49 -193 49 -259Q49 -300 46 -346Q14 -359 -13 -403Q-40 -446 -46 -530Q-9 -517 23 -511Q55 -505 83 -505Q117 -505 146 -513Q176 -521 208 -529ZM749 -370Q735 -330 728 -285Q722 -240 722 -192Q722 -153 726 -114Q729 -75 735 -36Q757 -46 780 -53Q804 -59 832 -63Q861 -67 897 -70Q934 -73 981 -75Q978 -22 975 48Q973 118 973 196Q973 270 977 345Q981 419 992 488Q946 488 904 509Q861 531 835 570Q816 553 793 534Q769 516 736 501Q704 487 660 475Q616 464 557 460Q577 423 589 384Q601 344 601 300Q601 285 600 271Q599 258 597 243Q609 243 631 259Q653 274 683 298Q713 323 751 354Q789 386 833 418Q841 384 846 327Q851 270 851 210Q851 157 846 113Q842 68 832 50Q808 52 779 58Q750 63 719 71Q688 79 657 89Q626 98 597 109Q603 52 607 -12Q612 -77 612 -145Q612 -222 602 -293Q592 -365 564 -421Q573 -420 589 -416Q604 -412 627 -412Q678 -412 713 -439Q749 -465 774 -530Q787 -517 806 -502Q825 -487 847 -475Q870 -463 896 -455Q921 -448 949 -448Q966 -448 983 -453Q1000 -457 1016 -464Q998 -393 968 -344Q938 -296 902 -296Q889 -296 870 -302Q850 -308 828 -318Q806 -328 785 -342Q764 -355 749 -370Z'
TW = 'M-420 0Q-200 -40 -84 -150L-30 -190L-24 -560L-52 -600Q-92 -622 -98 -660V-730Q-92 -766 -52 -784V-812H-30V-846H-15L-7 -980L0 -1060L7 -980L15 -846H30V-812H52V-784Q92 -766 98 -730V-660Q92 -622 52 -600L24 -560L30 -190L84 -150Q200 -40 420 0z'
CITY = ''.join(f'M{x} 700V{560-h}h{w}V700z' for x, w, h in [(-30,50,150),(20,46,250),(66,40,120),(106,66,200),(172,90,90),(260,50,130),(310,46,290),(356,50,170),(406,70,230),(490,60,110),(550,46,170),(596,60,90),(656,50,150),(706,60,110),(766,50,190),(816,46,330),(862,50,210),(912,110,270)])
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
L3 = word('pandora', -20, 900, -10, 172) + word('hansung', 40, 1000, 216, 172) + word('city', 262, 770, 442, 172)
H = HS
def emblem():
    return f'<clipPath id="lgH"><path d="{H}"/></clipPath><path d="{H}" fill="{INK}" stroke="{INK}" stroke-width="62" transform="translate(9 11)"/><path d="{H}" fill="url(#lgT)"/><g clip-path="url(#lgH)"><circle cx="800" cy="-428" r="58" fill="#ffe08a" opacity=".95"/><path transform="translate(106 30) scale(.46 .49)" d="{TW}" fill="{INK}"/><path d="M270 -190Q330 -300 400 -232Q450 -280 560 -214Q640 -250 700 -180V-20H270z" fill="{INK}" opacity=".55"/><path d="{CITY}" fill="{INK}" opacity=".92"/></g><path d="{H}" fill="none" stroke="#fff" stroke-width="9"/>'
logo = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -590 1176 1300" role="img" aria-label="Pandora Hansung City">{DEF}<g stroke-linejoin="round">{emblem()}{block(L3,44)}</g></svg>'
W, w = word('pandora', 0, 880, 0, 160), 880
wm = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -250 {w+32:.0f} 320" role="img" aria-label="Pandora"><path d="{W}" fill="#fff"/></svg>'
icon = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{DEF}<rect width="512" height="512" rx="104" fill="url(#lgT)"/><g stroke-linejoin="round" transform="translate(74 246) scale(.385 .36)"><path d="{H}" fill="{INK}" stroke="{INK}" stroke-width="84" transform="translate(12 14)"/><path d="{H}" fill="#fff"/></g></svg>'
for n, s in (('logo', logo), ('word', wm), ('icon', icon)): (ROOT / f'{n}.svg').write_text(s)
