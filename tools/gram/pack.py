"""인별그램 사진을 gram.js 하나로 묶는다: python3 tools/gram/pack.py 사진폴더
폴더 안 사진의 이름(확장자 뺀 것)이 게임에서 쓰는 이름이 된다. 세로 4:5로 잘라 400x500 webp로 담는다."""
import sys, glob, os, io, base64, json
from PIL import Image
out = {}
for f in sorted(glob.glob(os.path.join(sys.argv[1], '*'))):
    i = Image.open(f).convert('RGB'); w, h = i.size
    if w / h > .8: t = h * 4 // 5; x = (w - t) // 2; i = i.crop((x, 0, x + t, h))
    else: t = w * 5 // 4; y = (h - t) // 2; i = i.crop((0, y, w, y + t))
    b = io.BytesIO(); i.resize((400, 500), Image.LANCZOS).save(b, 'WEBP', quality=74, method=6)
    out[os.path.splitext(os.path.basename(f))[0]] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'gram.js')
open(p, 'w').write('window.GRAM=' + json.dumps(out, separators=(',', ':')) + ';\n')
print(len(out), '장', os.path.getsize(p) // 1024, 'KB')
