# neutral PT substitutions applied to every PT chunk
import re
SUB=[("Porque é que","Por que razão"),("porque é que","por que razão"),("Como é que ","Como "),("como é que ","como "),("O que é que","O que"),
("casa de banho","toalete"),("talão","recibo"),("arrefecer","esfriar"),("tejadilho","teto"),("mealheiro","cofre"),("geleira","caixa térmica"),
("gelataria","sorveteria"),("gelado","sorvete"),("Gelado","Sorvete"),("insuflável","de plástico"),("cá dentro","aqui dentro"),("espreita","olha"),
("partiu a jarra","quebrou a jarra"),("partem jarras","quebram jarras"),("O postal","O cartão-postal"),("o postal","o cartão-postal"),("um postal","um cartão-postal"),("Postais","Cartões-postais"),
("chove a cântaros","chove muito"),("a pingar","pingando"),("telemóvel","telefone"),("autocarro","ônibus")]
def fix(d):
    for k,v in d.items():
        for a,b in SUB: v=v.replace(a,b)
        if re.search(r'\b(está|estava|estive|estão|esteve|anda|andou|estou) a [a-z]+r\b',v): print('PROG?',k,v[:90])
        d[k]=v
    return d
