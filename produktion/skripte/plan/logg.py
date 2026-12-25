# logg.py <clip> <l1zeit id uuid>… : Sprachen in Reihenfolge; Eingabe: clip lang zeit id uuid (je 5) – schreibt via ok.py
import sys,subprocess
LB={'de':'7925556','en':'8100147','es':'8382915','pt':'8441257','fr':'8586907'};A=sys.argv[1:];d=A.pop(0) # Tag
O=[]
for c,l,t,i,u in zip(A[::5],A[1::5],A[2::5],A[3::5],A[4::5]): O+=[c,f'{d}T{t}',LB[l],i,u]
r=subprocess.run(["python3","/home/claude/hq/jahr/ok.py",*O],capture_output=True,text=True);print(r.stdout.strip(),r.stderr[-300:])
