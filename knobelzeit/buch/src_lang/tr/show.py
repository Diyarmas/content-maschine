import json,sys
it=json.load(open('/home/claude/tr/items.json'))
a,b=int(sys.argv[1]),int(sys.argv[2])
for i in range(a,min(b,len(it))):
    p,v=it[i];print(i,'/'.join(map(str,p[:2]+p[-1:])) if p[0]!='c' else p[1],'|',v)
