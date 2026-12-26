#!/usr/bin/env python3
"""notiz.py trend "<thema>" <netz> <belegt|vermutung> "<quelle-url>" "<relevanz>"  |  empf "<text>" "<grund>" "<prognose>"  |  ergebnis <nr> "<status>" "<ergebnis>"  |  liste"""
import sys;from intel import db;import datetime as D
c=db();a=sys.argv[1:];J=D.datetime.now().strftime('%Y-%m-%d %H:%M')
if a[0]=='trend': c.execute('INSERT INTO trends(zeit,thema,netz,belegt,quelle,relevanz) VALUES(?,?,?,?,?,?)',(J,*a[1:6]))
elif a[0]=='empf': c.execute('INSERT INTO empfehlungen(zeit,text,grund,prognose,status,ergebnis) VALUES(?,?,?,?,?,?)',(J,*a[1:4],'offen',''))
elif a[0]=='ergebnis': c.execute('UPDATE empfehlungen SET status=?,ergebnis=? WHERE nr=?',(a[2],f'{J}: {a[3]}',int(a[1])))
elif a[0]=='liste':
    for t in('empfehlungen','trends'):
        for r in c.execute(f'SELECT * FROM {t}'): print(dict(r))
c.commit()
