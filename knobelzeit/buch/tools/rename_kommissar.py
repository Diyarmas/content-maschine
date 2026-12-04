import sys,re,glob
M={'en':('Bradley','BRADLEY'),'es':('Bermúdez','BERMÚDEZ'),'pt':('Barbosa','BARBOSA'),'fr':('Bernard','BERNARD')}
for l in sys.argv[1:]:
    a,A=M[l];tot=0
    fs=[f'/home/claude/bk_{l}/data/{x}' for x in ('cases_final.json','sol_final.json','tips.json')]+glob.glob(f'/home/claude/bk_{l}/src/*.js')+[f'/home/claude/bk/lang/cover_{l}.json',f'/home/claude/bk/lang/{l}.json']
    for f in fs:
        try:t=open(f,encoding='utf8').read()
        except FileNotFoundError:continue
        n=len(re.findall(r'\bBrandt\b|\bBRANDT\b',t))
        t2=re.sub(r'\bBrandt\b',a,t);t2=re.sub(r'\bBRANDT\b',A,t2)
        if n:open(f,'w',encoding='utf8').write(t2);tot+=n;print(l,f.split('/')[-1],n)
    print(l,'total',tot)
