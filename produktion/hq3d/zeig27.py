import json,sys
for d in sys.argv[1:]:
  for l in ['de','en','es','pt','fr']:
    j=json.load(open(f'posts27/{d}_{l}.json'))
    print(d,l,j['media'][0].split('content-maschine/')[1] if l=='de' else '');print(j['youtubeData']['title'],'|',j['firstCommentText'],'|',j['youtubeData']['tags']);print(j['text'].split('\n')[0])
