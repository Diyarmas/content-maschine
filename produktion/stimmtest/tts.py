import json,os,sys,urllib.request
key=os.environ.get('ELEVEN_KEY') or open('/home/claude/.secrets/eleven').read().strip()
txt=open(sys.argv[1]).read().strip();stab=float(sys.argv[2]);style=float(sys.argv[3]);out=sys.argv[4]
body=json.dumps({'text':txt,'model_id':'eleven_v3','language_code':'de','voice_settings':{'stability':stab,'similarity_boost':0.8,'style':style}}).encode()
r=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/NBqeXKdZHweef6y0B67V?output_format=mp3_44100_128',data=body,headers={'xi-api-key':key,'Content-Type':'application/json'})
open(out,'wb').write(urllib.request.urlopen(r,timeout=300).read());print('ok',out)
