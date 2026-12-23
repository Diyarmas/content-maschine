import json,subprocess,numpy as np
W='/home/claude/hq/w/';A='/home/claude/hq/nb/'
al=json.load(open(A+'k0.json'));c=''.join(al['characters']);s=al['character_start_times_seconds'];e=al['character_end_times_seconds'];i=c.index('Kiste')
print(c,[(round(s[k],2),round(e[k],2)) for k in (0,i-2,i,len(c)-1)])
