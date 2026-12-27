# l3gen.py: weitere Folgen „Nur einer lebt“ -> lebt3_extra.json {folge:[welt,figur,reihe,spalte,zeit,herz]}
import json,random,os
F=dict(dino='12359',donut='1235789',eule='1345678',kaefer='1356789',kaktus='1234689',kater='169',kuerbis='1346789',planet='13579',robo='1245679',schnecke='024569',spuk='0245679',tasse='1245789',haus='0259',pilz='246',falter='58',schnee='25')
rd=random.Random(41);E={};pl=[(r,c) for r in 'ABCD' for c in range(1,6)];q=[]
for w,s in F.items():
    for i in s:
        if not q: q=pl[:];rd.shuffle(q)
        r,c=q.pop();E[f'{w}{i}']=[w,int(i),r,c,round(rd.uniform(.29,.33),2),round(rd.uniform(1.3,2.4),1)]
json.dump(E,open(os.path.dirname(os.path.abspath(__file__))+'/lebt3_extra.json','w'));print(len(E));print(' · '.join(f'{k} {v[2]}{v[3]}' for k,v in E.items()))
