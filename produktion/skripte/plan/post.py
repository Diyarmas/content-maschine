# post.py <clip> <lang> <YYYY-MM-DDTHH:MM>  -> "blogId date info-JSON" ; Texte aus texte_brief.X / texte_var.XV / texte_retro.XR, Medium aus sha.json {clip:[sha,dateimuster mit {l}]}
import sys,json;sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d')
from texte_brief import X,B;from texte_var import XV;from texte_reihe import XR
LB={'de':'7925556','en':'8100147','es':'8382915','pt':'8441257','fr':'8586907'}
def info(c,l,t,X_=None):
    S=json.load(open('/home/claude/hq/jahr/sha.json'));q=(XV.get(c) or XR.get(c) or X.get(c))[l];a,b,f,h=q;h=h+[B[l]];s,m=S.get(c) or ['x','stm_'+c+'_{l}.mp4'];s=json.load(open('/home/claude/voice/shas.json')).get(m.format(l=l),s)
    import os;C=json.load(open('/home/claude/hq/jahr/cov.json')) if os.path.exists('/home/claude/hq/jahr/cov.json') else {};tb=f'tb_{c}_{l}.jpg';TB={'videoThumbnailUrl':f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{C[tb]}/{tb}'} if tb in C else {}
    return {**TB,"autoPublish":True,"draft":False,"firstCommentText":f,"media":[f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{s}/{m.format(l=l)}"],"providers":[{"network":n} for n in("facebook","instagram","youtube","tiktok")],"publicationDate":{"dateTime":t+':00',"timezone":"Europe/Berlin"},"text":b+"\n\n"+' '.join('#'+x for x in h),"facebookData":{"type":"REEL"},"instagramData":{"type":"REEL","showReelOnFeed":True,"isAiGenerated":True},"youtubeData":{"title":a,"type":"short","privacy":"public","tags":h,"madeForKids":False,"isAiGeneratedContent":True},"tiktokData":{"privacyOption":"PUBLIC_TO_EVERYONE","title":a,"isAigc":True}}
if __name__=='__main__':
    A=sys.argv[1:]
    for c,l,t in zip(A[::3],A[1::3],A[2::3]): print(LB[l],t+':00+01:00',json.dumps(info(c,l,t),ensure_ascii=False,separators=(',',':')))
