# swapinfo.py <datum> <lang> <neuclip> <textclip> [medienname] … : fertige Update-Daten (gleicher Termin, neues Video). Mehrere Vierergruppen moeglich, Medien = Clip.
import json,sys;sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d')
from texte_var import XV
S=json.load(open('/home/claude/voice/shas.json'));C=json.load(open('cov.json'));L=json.load(open('ledger.json'))
B={'de':'7925556','en':'8100147','es':'8382915','pt':'8441257','fr':'8586907'};K={'de':'knobelzeit','en':'riddletime','es':'horadeacertijos','pt':'horadacharada','fr':'lheuredesenigmes'};R='https://raw.githubusercontent.com/Diyarmas/content-maschine/'
a=sys.argv[1:];alt=a.pop(0)
for i in range(0,len(a),4):
    d,l,m,tx=a[i:i+4]
    for u,v in L.items():
        if v['t'][:10]==d and str(v['b'])==B[l] and str(v['n']).startswith(alt):
            t=XV[tx][l];H=t[3]+[K[l]];n=v['net'];f=f'stm_{m}_{l}.mp4'
            I={"videoThumbnailUrl":f"{R}{C[f'tb_{m}_{l}.jpg']}/tb_{m}_{l}.jpg","firstCommentText":t[2],"media":[f"{R}{S[f]}/{f}"],"providers":[{"network":p} for c,p in (('f','facebook'),('i','instagram'),('t','tiktok'),('y','youtube')) if c in n],"publicationDate":{"dateTime":v['t'][:16]+':00',"timezone":"Europe/Berlin"},"text":t[1]+'\n\n'+' '.join('#'+h for h in H),"instagramData":{"type":"REEL","isAiGenerated":True},"tiktokData":{"title":t[0],"isAigc":True}}
            if 'f' in n: I['facebookData']={"type":"REEL"}
            if 'y' in n: I['youtubeData']={"title":t[0],"type":"short","tags":H,"madeForKids":False,"isAiGeneratedContent":True}
            print(v['b'],v['id'],u);print(json.dumps(I,ensure_ascii=False))
