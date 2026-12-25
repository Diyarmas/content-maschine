import json,os;H=os.path.dirname(os.path.abspath(__file__));L=['de','en','es','pt','fr'];N=['Leo','Mia','Tom','Emma']
T=dict(
kuchen=['🍰',"Jemand hat den Kuchen gegessen!","Someone ate the cake!","¡Alguien se comió el pastel!","Alguém comeu o bolo!","Quelqu'un a mangé le gâteau !"],
vase=['🏺',"Jemand hat die Vase zerbrochen!","Someone broke the vase!","¡Alguien rompió el jarrón!","Alguém partiu o vaso!","Quelqu'un a cassé le vase !"],
fahrrad=['🚲',"Jemand hat das Fahrrad genommen!","Someone took the bike!","¡Alguien se llevó la bicicleta!","Alguém levou a bicicleta!","Quelqu'un a pris le vélo !"],
kekse=['🍪',"Jemand hat alle Kekse gemopst!","Someone stole all the cookies!","¡Alguien robó todas las galletas!","Alguém roubou as bolachas todas!","Quelqu'un a piqué tous les biscuits !"],
schluessel=['🔑',"Jemand hat den Schlüssel versteckt!","Someone hid the key!","¡Alguien escondió la llave!","Alguém escondeu a chave!","Quelqu'un a caché la clé !"],
torte=['🎂',"Jemand hat die Geburtstagstorte angebissen!","Someone took a bite of the birthday cake!","¡Alguien mordió la tarta de cumpleaños!","Alguém mordeu o bolo de anos!","Quelqu'un a croqué le gâteau d'anniversaire !"],
fenster=['🪟',"Jemand hat das Fenster zerbrochen!","Someone broke the window!","¡Alguien rompió la ventana!","Alguém partiu a janela!","Quelqu'un a cassé la fenêtre !"],
schatz=['💎',"Jemand hat den Diamanten genommen!","Someone took the diamond!","¡Alguien se llevó el diamante!","Alguém levou o diamante!","Quelqu'un a pris le diamant !"],
pizza=['🍕',"Jemand hat das letzte Stück Pizza gegessen!","Someone ate the last slice of pizza!","¡Alguien se comió el último trozo de pizza!","Alguém comeu a última fatia de pizza!","Quelqu'un a mangé la dernière part de pizza !"],
kissen=['🪶',"Jemand hat das Kissen zerrissen!","Someone ripped the pillow!","¡Alguien rompió la almohada!","Alguém rasgou a almofada!","Quelqu'un a déchiré l'oreiller !"])
S={}
for k,v in T.items(): S['l_t_'+k]={l:[v[i+1]] for i,l in enumerate(L)}
S['l_regel']=dict(de=["Nur einer sagt die Wahrheit.","Nur einer lügt."],en=["Only one is telling the truth.","Only one is lying."],es=["Solo uno dice la verdad.","Solo uno miente."],pt=["Só um diz a verdade.","Só um mente."],fr=["Un seul dit la vérité.","Un seul ment."])
S['l_sagt']=dict(de=[f"{n} sagt:" for n in N],en=[f"{n} says:" for n in N],es=[f"{n} dice:" for n in N],pt=[f"{n} diz:" for n in N],fr=[f"{n} dit :" for n in N])
S['l_ich']=dict(de=["Ich war es nicht!"],en=["It wasn't me!"],es=["¡Yo no fui!"],pt=["Não fui eu!"],fr=["Ce n'est pas moi !"])
S['l_war']=dict(de=[f"{n} war es!" for n in N],en=[f"It was {n}!" for n in N],es=[f"¡Fue {n}!" for n in N],pt=[f"Foi {'o' if n in('Leo','Tom') else 'a'} {n}!" for n in N],fr=[f"C'est {n} !" for n in N])
S['l_nicht']=dict(de=[f"{n} war es nicht!" for n in N],en=[f"It wasn't {n}!" for n in N],es=[f"¡No fue {n}!" for n in N],pt=[f"Não foi {'o' if n in('Leo','Tom') else 'a'} {n}!" for n in N],fr=[f"Ce n'est pas {n} !" for n in N])
S['l_luegt']=dict(de=[f"{n} lügt!" for n in N],en=[f"{n} is lying!" for n in N],es=[f"¡{n} miente!" for n in N],pt=[f"{'O' if n in('Leo','Tom') else 'A'} {n} está a mentir!" for n in N],fr=[f"{n} ment !" for n in N])
S['l_frage']=dict(de=["Wer war es?"],en=["Who did it?"],es=["¿Quién fue?"],pt=["Quem foi?"],fr=["Qui a fait ça ?"])
S['l_loes']=dict(de=[f"Es war {n}!" for n in N],en=[f"{n} did it!" for n in N],es=[f"¡Ha sido {n}!" for n in N],pt=[f"Foi mesmo {'o' if n in('Leo','Tom') else 'a'} {n}!" for n in N],fr=[f"C'était {n} !" for n in N])
S['l_grund']=dict(de=["Nur dann sagt genau einer die Wahrheit.","Nur dann lügt genau einer."],en=["Only then exactly one tells the truth.","Only then exactly one is lying."],es=["Solo así uno solo dice la verdad.","Solo así miente uno solo."],pt=["Só assim apenas um diz a verdade.","Só assim apenas um mente."],fr=["C'est le seul cas où un seul dit la vérité.","C'est le seul cas où un seul ment."])
S['l_ende']=dict(de=["Hattest du es?"],en=["Did you get it?"],es=["¿Lo acertaste?"],pt=["Acertaste?"],fr=["Tu avais trouvé ?"])
json.dump(S,open(H+'/../../stimmen_luegner.json','w'),ensure_ascii=False,indent=1);json.dump(dict(S=S,E={k:v[0] for k,v in T.items()}),open(H+'/luegner_texte.json','w'),ensure_ascii=False);print(sum(len(a) for q in S.values() for x in q.values() for a in x),'Zeichen')
