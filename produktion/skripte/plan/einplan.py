# einplan.py plan   -> verteilt Briefings auf freie Slots (plan_brief.json)
# einplan.py zeig <clip…> -> druckt je Marke: blogId|date|info (braucht sha.json {clip:sha}); einplan.py ok <clip> <l> <id> <uuid> -> Ledger
import sys,json,datetime as D;sys.path.insert(0,'/home/claude/hq/jahr');sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d');import frei as F;from texte_brief import X,B
LB={'de':'7925556','en':'8100147','es':'8382915','pt':'8441257','fr':'8586907'};PF='/home/claude/hq/jahr/plan_brief.json'
# Wunschtag + welcher freie Slot des Tages (0=erster)
W=[('versteck','2026-12-28',0),('pingu','2026-12-29',0),('graben','2026-12-30',0),('schach','2027-01-01',0),('mall','2027-01-02',0),('kaffee','2027-01-03',0),('neuner','2027-01-06',0),('jacke','2027-01-07',0),('damen','2027-01-08',0),('sink','2027-01-09',0),('tuer','2027-01-10',0),('plus','2027-01-10',1),('saug','2027-01-11',0),('springer','2027-01-12',1),('flaschen','2027-01-13',0)]
if sys.argv[1]=='plan':
    P={};used={l:set() for l in LB}
    for c,d,i in W:
        for l,b in LB.items():
            t=D.date.fromisoformat(d)
            if l=='es' and c=='versteck': t=D.date(2026,12,27)
            k=0
            while True:
                fr=[s for s in F.frei(b,str(t)) if (str(t),s) not in used[l]]
                if fr: s=fr[min(i,len(fr)-1)] if k==0 and len(F.frei(b,str(t)))==len(fr) else fr[0];break
                t+=D.timedelta(1);k+=1
            used[l].add((str(t),s));P.setdefault(c,{})[l]=[str(t),s]
    json.dump(P,open(PF,'w'),indent=0);[print(c.ljust(9),' '.join(f"{l}:{v[l][0][5:]} {v[l][1]}" for l in LB)) for c,v in P.items()]
DAT={'springer':'brett_springer','damen':'brett_damen'}
if sys.argv[1]=='zeig':
    P=json.load(open(PF));S=json.load(open('/home/claude/hq/jahr/sha.json'))
    for c in sys.argv[2:]:
        for l,b in LB.items():
            d,s=P[c][l];a,t,f,h=X[c][l];h=h+[B[l]];dt=f'{d}T{s}:00';fn=DAT.get(c,c+'_x')
            i={"autoPublish":True,"draft":False,"firstCommentText":f,"media":[f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[c]}/stm_{fn}_{l}.mp4"],"providers":[{"network":n} for n in("facebook","instagram","youtube","tiktok")],"publicationDate":{"dateTime":dt,"timezone":"Europe/Berlin"},"text":t+"\n\n"+' '.join('#'+x for x in h),"facebookData":{"type":"REEL"},"instagramData":{"type":"REEL","showReelOnFeed":True,"isAiGenerated":True},"youtubeData":{"title":a,"type":"short","privacy":"public","tags":h,"madeForKids":False,"isAiGeneratedContent":True},"tiktokData":{"privacyOption":"PUBLIC_TO_EVERYONE","title":a,"isAigc":True}}
            print(b,dt+'+01:00',json.dumps(i,ensure_ascii=False,separators=(',',':')))
if sys.argv[1]=='ok':
    P=json.load(open(PF));c,l,i,u=sys.argv[2:6];L=json.load(open('/home/claude/hq/jahr/ledger.json'));L[u]=dict(b=LB[l],t='T'.join(P[c][l]),id=int(i),n='brief '+c,net='fity',draft=False,txt=c);json.dump(L,open('/home/claude/hq/jahr/ledger.json','w'),ensure_ascii=False,indent=0)
