import json,subprocess,sys,os
H=os.path.dirname(os.path.abspath(__file__));P=json.load(open(H+'/spender_plan.json'))
subprocess.run(['gcc','-O3','-march=native','-ffast-math','-o','/tmp/spen',H+'/spender_sim.c','-lm'],check=True)
for k in sys.argv[1:]:
    p=P[k]
    for s in(0,1):
        r=subprocess.run(['/tmp/spen',str(s),f'/home/claude/hq/w/sp_{k}_{s}.bin',str(p['H']),str(p['r']),str(p['A']),str(p['M']),str(p['RE']),str(round(p['D']*30))]+[str(x) for x in p['RT']],capture_output=True,text=True).stderr.strip().split('\n');print(k,s,' / '.join(r[-6:]))
