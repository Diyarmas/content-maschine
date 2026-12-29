# kurz5.py <plan.json> <clip…> : knappe Ausgabe zum Anlegen (Titelbild-/Video-Commit je Clip, dann je Sprache Datum | Titel | Text | Kommentar | Tags); warnt bei fehlendem Titelbild und gleichem Text in der Naehe
import subprocess,json,sys,re
o=subprocess.run(['python3','neu5.py','0','999',sys.argv[1]],capture_output=True,text=True).stdout.split('\n');W=set(sys.argv[2:]);D={}
for k,z in enumerate(o):
    if z.startswith('!!'):
        if not W or z.split()[3] in W: print(z)
    if z.startswith('{'):
        b,t,c=o[k-1].split() if not o[k-1].startswith('!!') else o[k-2].split()
        if not W or c in W: D.setdefault(c,[]).append((b,t,json.loads(z)))
for c,L in D.items():
    i=L[0][2];g=lambda u:u.split('/')[5] if u else 'KEIN TITELBILD'
    print('##',c,'TB',g(i.get('videoThumbnailUrl')),'MP4',g(i['media'][0]))
    for b,t,i in L: print(b,t,'|',i['youtubeData']['title'],'|',i['text'].replace('\n\n',' // '),'|',i['firstCommentText'],'|',i['youtubeData']['tags'])
