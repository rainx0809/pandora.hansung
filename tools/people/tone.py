# 피부 톤을 하나로 맞추고 webp와 조각 데이터를 내보낸다. tone.py 작업폴더
import sys, json, glob, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = sys.argv[1]; SKIN = np.array([214,168,137.])   # 밝은 얼굴 평균색
SHOW = set('mc md mg fa fc fd fe fg fh'.split())     # 손 말고도 맨살이 보이는 옷
def lin(a): return (a/255.)**2.2
def tri(npz, sel, size): # 고른 삼각형을 UV에 칠한 가면
    m = Image.new('L',(size,size)); d = ImageDraw.Draw(m); uv = npz['uv']%1.0001
    for t in npz['i'][sel(npz['w'])[npz['i']].all(1)]: d.polygon([tuple(uv[k]*size) for k in t], fill=255)
    return m
def like(a, c, tol): # 색이 살색과 얼마나 비슷한가 (밝기는 너그럽게)
    q = np.log(a+8); r = q-q.mean(2,keepdims=True); k = np.log(c+8); k = k-k.mean(); return np.clip(1.6-np.linalg.norm(r-k,axis=2)/tol,0,1)*np.clip((a.sum(2)-120)/120,0,1)
out = {}
for f in sorted(glob.glob(f'{D}/*.npz')):
    n = os.path.basename(f)[:-4]; z = np.load(f); im = Image.open(f'{D}/{n}.png').convert('RGB'); a = np.asarray(im).astype(float)
    if n[0] == 'H':
        h,w,_ = a.shape; c = a[int(h*.34):int(h*.42),int(w*.42):int(w*.58)].reshape(-1,3); c = np.median(c,0); k = like(a,c,.34)
    else:
        m = np.asarray(tri(z, lambda w: (w[:,4]+w[:,5])>.98, 1024)) > 0
        # 아래팔 끝 쪽 살색 화소의 중앙값
        q = a[m]; r = q[(q[:,0]>150)&(q[:,0]>q[:,2]*1.12)&(q[:,0]-q[:,2]<130)&(q[:,1]<q[:,0]*.93)]; c = np.median(r,0) if len(r)>200 else np.array([215,165,140.]); k = like(a,c,.2)
        if n not in SHOW: # 손만
            y = z['v'][:,1]; hm = np.asarray(tri({'uv':z['uv'],'i':z['i'],'w':np.c_[z['w'],y]}, lambda w: ((w[:,4]+w[:,5])>.9)&(w[:,10]<.86), 1024).filter(ImageFilter.MaxFilter(5)))/255.; k = k*hm
    k = np.asarray(Image.fromarray((k*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.5)))/255.
    g = np.broadcast_to(lin(SKIN)/lin(c),a.shape).copy()
    if n in SHOW: # 목둘레와 가슴은 팔과 밝기가 달라 따로 맞춘다
        b0 = np.asarray(tri(z, lambda w: w[:,0]>.9, 1024)) > 0; q = a[b0&(k>.6)]
        if len(q)>300: g[b0] = lin(SKIN)/lin(np.median(q,0))
    b = (np.clip(lin(a)*(1+(g-1)*k[...,None]),0,1)**(1/2.2)*255).astype('uint8'); im = Image.fromarray(b)
    print(n,'살색',c.round(),'면적',(k>.5).mean().round(3),'삼각형',len(z['i']),'uv',z['uv'].min(0).round(2),z['uv'].max(0).round(2))
    im = im.resize((512,512),Image.LANCZOS) if n[0]=='H' else im
    im.save(f'{D}/{n}.webp',quality=82 if n[0]=='H' else 76,method=6)
    if os.path.exists(f'{D}/{n}_o.png'): # 머리카락: 투명 가장자리에 검은 테가 생기지 않게 색을 번지게 한다
        o = Image.open(f'{D}/{n}_o.png').convert('RGBA'); r = np.asarray(o).astype(float); al = r[...,3:]/255; blur = lambda x: np.asarray(Image.fromarray(x.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(6))).astype(float)
        cc = blur(r[...,:3]*al)/np.maximum(blur(np.repeat(al*255,3,2))/255,.02); rgb = np.where(al>.5,r[...,:3],cc).clip(0,255); Image.fromarray(np.dstack([rgb,r[...,3]]).astype('uint8')).save(f'{D}/{n}_o.webp',quality=70,method=6,exact=True)
    w = z['w']; t = np.argsort(-w,1)[:,:4]; ww = np.take_along_axis(w,t,1); ww = ww/ww.sum(1,keepdims=True); q8 = np.round(ww*255).astype(int); q8[:,0] += 255-q8.sum(1)
    np.concatenate([z['v'],z['n'],z['uv']],1).astype('<f4').tofile(f'{D}/{n}.f32'); np.concatenate([t,q8],1).astype('u1').tofile(f'{D}/{n}.u8'); z['i'].astype('<u4').tofile(f'{D}/{n}.u32'); out[n] = {'nv':len(w),'hair':int((z['i']>=np.argmax(z['t']==1)).all(1).sum()) if (z['t']==1).any() else 0,'j':json.load(open(f'{D}/info.json'))[n]}
json.dump(out,open(f'{D}/out.json','w'))
