# w27.py <von> <bis> [sprachen] : kompakte Zeilen fuer die 17-Uhr-Posts aus posts27/ (nur Tage, an denen der Platz frei ist)
import json,glob,os,sys,re,datetime as D
L=json.load(open('/home/claude/hq/jahr/ledger.json'));C=json.load(open('/home/claude/hq/jahr/cov.json'))
B=dict(de='7925556',en='8100147',es='8382915',pt='8441257',fr='8586907')
T={(v['b'],v['t'][:16]) for v in L.values()}
VT={'murmel':[None,
 dict(de='Am Anfang nur Farben, am Ende ein Bild 🎱 Mit jeder Runde fallen doppelt so viele Murmeln. Ab welcher Zahl hast du es erkannt? 👇',en='Just colors at first, a picture at the end 🎱 Each round drops twice as many marbles. At which number did you see it? 👇',es='Al principio solo colores, al final una imagen 🎱 En cada ronda cae el doble de canicas. ¿En qué número la reconociste? 👇',pt='No início só cores, no fim uma imagem 🎱 A cada ronda cai o dobro dos berlindes. Em que número a reconheceste? 👇',fr='Au début des couleurs, à la fin une image 🎱 À chaque tour, deux fois plus de billes tombent. À quel nombre tu l’as reconnue ? 👇'),
 dict(de='1, 2, 4, 8 … und plötzlich siehst du es 👀 Wer erkennt das Bild mit den wenigsten Murmeln? Schreib deine Zahl, bevor du die anderen liest 👇',en='1, 2, 4, 8 … and suddenly you see it 👀 Who spots the picture with the fewest marbles? Write your number before reading the others 👇',es='1, 2, 4, 8… y de pronto lo ves 👀 ¿Quién reconoce la imagen con menos canicas? Escribe tu número antes de leer los demás 👇',pt='1, 2, 4, 8… e de repente vês 👀 Quem reconhece a imagem com menos berlindes? Escreve o teu número antes de leres os outros 👇',fr='1, 2, 4, 8… et soudain tu la vois 👀 Qui reconnaît l’image avec le moins de billes ? Écris ton nombre avant de lire les autres 👇')],
'schnitt':[None,
 dict(de='Ein Messer, ein Bild, sehr viele Schnitte 🔪 Die Teile werden immer kleiner. Wann hat es bei dir Klick gemacht? 👇',en='One knife, one picture, a lot of cuts 🔪 The pieces get smaller and smaller. When did it click for you? 👇',es='Un cuchillo, una imagen y muchísimos cortes 🔪 Las piezas son cada vez más pequeñas. ¿Cuándo lo descubriste? 👇',pt='Uma faca, uma imagem e muitos cortes 🔪 As peças ficam cada vez mais pequenas. Quando é que percebeste? 👇',fr='Un couteau, une image et beaucoup de coupes 🔪 Les morceaux sont de plus en plus petits. Tu as trouvé à quel moment ? 👇'),
 dict(de='Augen zusammenkneifen hilft wirklich 😏 Versuch es mal: Wer erkennt mit den wenigsten Schnitten, was hier liegt? 👇',en='Squinting really helps 😏 Try it: who can tell what this is with the fewest cuts? 👇',es='Entrecerrar los ojos ayuda de verdad 😏 Pruébalo: ¿quién descubre qué es con menos cortes? 👇',pt='Semicerrar os olhos ajuda mesmo 😏 Experimenta: quem descobre o que é com menos cortes? 👇',fr='Plisser les yeux, ça aide vraiment 😏 Essaie : qui devine ce que c’est avec le moins de coupes ? 👇')]}
from collections import Counter
NR=Counter()
for p in sorted(glob.glob('/home/claude/content-maschine/produktion/hq3d/posts27/2027-*.json')):
    d,l=os.path.basename(p)[:-5].split('_')
    q=json.load(open(p));fa=q['media'][0].split('neu_')[-1].split('_')[0];nv=NR[l,fa]%3;NR[l,fa]+=1
    if l=='de' and fa=='seil': continue
    if not sys.argv[1]<=d<=sys.argv[2] or (len(sys.argv)>3 and l not in sys.argv[3]): continue
    t=q['publicationDate']['dateTime'][:16]
    if (B[l],t) in T: print('BELEGT',l,t);continue
    if VT.get(fa) and VT[fa][nv]: q['text']=VT[fa][nv][l]+'\n\n'+q['text'].split('\n\n')[-1]
    q['text']=q['text'].replace('#heuredesenigmes','#lheuredesenigmes');t=t.replace('17:30','17:00')
    m=q['media'][0].split('content-maschine/')[1];c=re.sub(r'neu_|\.mp4','',m.split('/')[1]);k='tb_'+c+'.jpg'
    print(B[l],t,m,'|',q['firstCommentText'],'|',q['text'].replace('\n\n',' // '),'|',q['youtubeData']['title'],'| TB',C.get(k,'FEHLT'))
