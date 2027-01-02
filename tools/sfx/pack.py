"""효과음 녹음 → sfx.js (창에 SFXZ={이름:[소리 여러 벌, mp3 base64]}로 담는다)
쓰는 법: python3 -I pack.py 소리폴더 결과파일   (ffmpeg 필요)
소리폴더: https://github.com/Robj1925/free-sfx-library 의 sounds (모두 CC0)"""
import sys,subprocess,base64,json,os
L='lavender-cc0-sounds/';K=L+'kenney_impactsounds/Audio/';R=L+'100-cc0-sfx-2/sfx100v2_';W=L+'40-cc0-water-splash-slime-sfx/';B=L+'75-cc0-breaking-falling-hit-sfx/bfh1_'
P={ # 이름: (파일들, 길이 한도, 필터, 비트율)
'st':([K+f'footstep_concrete_00{i}.ogg' for i in range(5)],.3,'highpass=f=70',48),
'gr':([K+f'footstep_grass_00{i}.ogg' for i in range(5)],.4,'highpass=f=70',48),
'wd':([K+f'footstep_wood_00{i}.ogg' for i in range(4)],.3,'highpass=f=60',48),
'wt':([R+f'footstep_wet_0{i}.ogg' for i in (1,2,3)],.5,'highpass=f=70',48),
'land':([K+f'impactSoft_heavy_00{i}.ogg' for i in (0,2)],.5,'highpass=f=40',48),
'pun':([K+f'impactPunch_heavy_00{i}.ogg' for i in (0,1,2,3)],.5,'highpass=f=40',48),
'met':([B+f'metal_hit_0{i}.ogg' for i in (2,4,5,6)],.6,'highpass=f=40',56),
'gls':([B+f'glass_breaking_0{i}.ogg' for i in (1,4,6)],.95,'highpass=f=100',56),
'door':([R+'door_03.ogg',R+'door_01.ogg'],.6,'highpass=f=40',48),
'spl':([W+f'splash_0{i}.ogg' for i in (2,4,6)],1.1,'highpass=f=50',48),
'coin':([L+'kenney_rpgaudio/Audio/handleCoins.ogg'],.8,'highpass=f=200',56),
'thn':([R+'thunder_01.ogg'],5.2,'highpass=f=30',48),
'hit':(['sfx-kit/cinematic-hits/cinematic-drum-massive.wav','sfx-kit/cinematic-hits/cinematic-slam-massive.wav'],3,'highpass=f=25',56),
'brm':(['soundkit/sfx/cinematic-braam.wav'],2.3,'highpass=f=25',64),
'rsr':(['soundkit/sfx/orchestral-tension-riser.wav'],2.1,'highpass=f=40',56),
'who':(['soundkit/sfx/sliding-trailer-whoosh.wav'],1.5,'highpass=f=40',56),
'shm':(['soundkit/sfx/crystalline-shimmer-sting.wav'],3.5,'highpass=f=80',56),
'win':(['soundkit/sfx/victory-fanfare-sting.wav'],4.9,'highpass=f=40',64),
'city':([R+'loop_highway.ogg'],17,'highpass=f=60',56),
'rain':([W+'loop_rain.ogg'],7,'highpass=f=100',64),
'watr':([R+'loop_water_02.ogg'],9,'highpass=f=80',56)}
def peak(f,fl):
    import array
    a=array.array('f',subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','32000','-af',fl,'-f','f32le','-'],capture_output=True,check=True).stdout)
    return max(map(abs,a))
def main(src,out):
    o={};n=0
    for k,(fs,d,fl,br) in P.items():
        o[k]=[]
        for f in fs:
            p=os.path.join(src,f);g=.85/peak(p,fl)
            b=subprocess.run(['ffmpeg','-v','error','-i',p,'-t',str(d),'-ac','1','-ar','32000','-af',f'{fl},volume={g:.4f}','-c:a','libmp3lame','-b:a',f'{br}k','-write_xing','0','-map_metadata','-1','-f','mp3','-'],capture_output=True,check=True).stdout
            o[k].append(base64.b64encode(b).decode());n+=1
    open(out,'w').write('/* 효과음 녹음. 모두 CC0. tools/sfx/pack.py가 만든다 */\nwindow.SFXZ='+json.dumps(o,separators=(',',':'))+';\n')
    print(n,'개',os.path.getsize(out)//1000,'KB')
main(*sys.argv[1:3])
