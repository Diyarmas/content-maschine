# „40 Hooks“ (Herr Brandt): eigene Formulierungen, Aufbau und Reihenfolge wie die Vorlage. (Anzeige, gesprochen)
TITEL='40 HOOKS, DIE HÄNGEN BLEIBEN:'
KOPF='Hier sind 40 Hooks, die hängen bleiben.'
P=['Der dickste Fehler bei..','Das verrät dir niemand..','Ich lag komplett falsch.','Das weiß ich erst jetzt.','Lass die Finger von..','Das kostet..','Das fragen mich alle.','Tu das nie.','Genau deshalb..','Wetten, dass du..',
'Nur drei Sätze..','Jetzt mal ehrlich.','Ehe du das nächste Mal..','Für alle Anfänger.','Das war teuer.','Unbeliebte Meinung:','Mein größter Reinfall.','So läuft das meistens.','Heute mach ich es anders.','Das machen alle.',
'Kein Mensch braucht..','Vergiss..','Alles über..','Daran erkennst du..','Das sagt keiner.','Gestern schrieb mir einer..','Spar dir das.','Bitte mach das nicht.','Klingt verrückt, aber..','Ich sage Nein zu..',
'Jemand wollte..','Stell dir mal vor..','Daran liegt es nicht..','Es gibt zwei Wege..','Hättest du das gewusst?','Nie wieder..','Eine kurze Frage:','In einem Satz:','Bevor du weiterwischst..']
CTA='Speichert euch die ab und folgt Knobelzeit. Ciao!'
SCHLUSS=['Hook Nr. 40 steht','in der Beschreibung 👇']
def sprich():
    o=[KOPF]
    for p in P: o.append(p.replace('..','...').replace(':','.') if not p.endswith('..') else p[:-2]+'.')
    return ' '.join(o+[CTA])
if __name__=='__main__': s=sprich();print(len(s));print(s)
