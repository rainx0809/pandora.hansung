"""인트로와 결말 음악 → music/epic.mp3
쓰는 법: python3 -I score.py free-sfx-library폴더 music/epic.mp3   (ffmpeg, numpy 필요)
바탕: soundkit의 orchestral-ending(CC0). 한 마디 2.397초. 20c-intro.js의 장면 전환이 이 마디에 맞춰져 있다
 0~10마디 점점 커짐 | 10~18마디 절정 | 멈추고 네 번 치기 | LOGO초부터 마지막 화음"""
import sys,subprocess,numpy as np
SR=44100;B=2.397;END=18*B;LOGO=END+4.6;TOT=LOGO+12.4
src,out=sys.argv[1:3]
def L(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{src}/sounds/{f}','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float);return x
mix=np.zeros((int(TOT*SR),2))
def put(x,t,g=1,peak=None):
    if peak:g=peak/abs(x).max()
    i=int(t*SR);k=0
    if i<0:k=-i;i=0
    y=x[k:k+len(mix)-i];mix[i:i+len(y)]+=y*g
def fade(x,a,b):
    x=x.copy();n=int(a*SR);m=int(b*SR)
    if n:x[:n]*=np.linspace(0,1,n)[:,None]
    if m:x[-m:]*=np.linspace(1,0,m)[:,None]**1.5
    return x
o=L('soundkit/music-beds/orchestral-ending.mp3');cut=lambda a,b:o[int(a*SR):int(b*SR)]
t0=.36+25*B
a=fade(cut(t0,t0+END+.35),1.2,.35);e=np.interp(np.arange(len(a))/SR,[0,9*B,10*B,END],[1.5,1.6,1.9,2.0]);put(a*e[:,None],0)
z=fade(cut(135.4-(TOT-LOGO)+1.6,137),.03,2.0);put(z,LOGO,2.0)
H='sfx-kit/cinematic-hits/cinematic-';K='soundkit/sfx/'
dm,db,sl,mt,th=[L(H+n+'.wav') for n in('drum-massive','drum-big','slam-massive','metal-massive','thunder-massive')]
put(th,.1,peak=.35)
for k in(2,4,6,8):put(db,k*B,peak=.42)
put(L(K+'cinematic-strings-riser.wav'),10*B-4.1,peak=.3);put(L('sfx-kit/risers-and-fallers/riser-4s-strong.wav'),10*B-4.1,peak=.3)
br=L(K+'cinematic-braam.wav');cr=L(K+'long-crash-cymbal.wav')
put(br,10*B-.05,peak=.5);put(cr,10*B,peak=.28);put(dm,10*B,peak=.7)
for k in range(11,18):
    put(dm if k%2 else sl,k*B,peak=.55);put(db,(k+.5)*B,peak=.3)
    if k>=14:
        for q in(.25,.75):put(db,(k+q)*B,peak=.25)
for q in range(8):put(db,(17+q/8)*B,peak=.2+.03*q)
for i in range(4):put([dm,sl,dm,mt][i],END+.25+i,peak=.8);put(db,END+.25+i,peak=.4)
put(L(K+'cinematic-dramatic-film-riser.wav')[-int(1.1*SR):],LOGO-1.1,peak=.35)
put(br,LOGO-.05,peak=.65);put(L(K+'aggressive-braam.wav'),LOGO,peak=.3);put(dm,LOGO,peak=.8);put(cr,LOGO,peak=.35);put(L(K+'cinematic-sub-drop.wav'),LOGO,peak=.4)
mix=fade(mix,0,1.2);mix=np.tanh(mix*1.05)*.93
p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','112k','-map_metadata','-1',out],input=mix.astype(np.float32).tobytes(),check=True)
r=np.sqrt((mix**2).mean(1));print('길이 %.2f LOGO %.2f END %.2f 최대 %.2f'%(TOT,LOGO,END,abs(mix).max()));print(' '.join('%d'%(100*np.sqrt((mix[i*SR:(i+1)*SR]**2).mean())) for i in range(int(TOT))))
