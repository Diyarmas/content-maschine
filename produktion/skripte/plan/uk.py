# uk.py <uuid>=<Zeit> … : wie umzug.py, aber kompakt (ein Feld je Zeile zum Abtippen der JSON)
import subprocess,sys,json
o=subprocess.run(['python3','umzug.py']+sys.argv[1:],capture_output=True,text=True).stdout.strip().split('\n')
for a in range(0,len(o),2):
    i=json.loads(o[a+1]);tk=i.get('tiktokData',{});yt=i.get('youtubeData',{})
    print(o[a],i['publicationDate']['dateTime'][:16],'|',i.get('firstCommentText'),'|',i['media'][0].split('/')[-1],'|',i['text'].replace('\n','\\n'),'|',yt.get('title'),yt.get('tags'),'' if tk.get('title')==yt.get('title') else tk,'|',''.join(p['network'][0] for p in i['providers']),{k:v for k,v in i.items() if k not in('firstCommentText','media','text','facebookData','instagramData','youtubeData','tiktokData','providers','publicationDate','videoThumbnailUrl')},i['videoThumbnailUrl'].split('/')[5][:8],'eigen' if tk.get('commercialContentOwnBrand') else '')
