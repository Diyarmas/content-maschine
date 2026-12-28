# jz.py <clip> <de> <en> <es> <pt> <fr> (je YYYY-MM-DDTHH:MM) : fertige create-Zeilen (blogId|Datum|info-JSON)
import sys,json;from post import info,LB
c=sys.argv[1]
for l,t in zip(('de','en','es','pt','fr'),sys.argv[2:]): print(LB[l],t+':00+01:00',json.dumps(info(c,l,t),ensure_ascii=False,separators=(',',':')))
