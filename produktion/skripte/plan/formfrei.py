# formfrei.py <von> <bis> [--n 4] : welche Formate passen an Tagen mit freiem 5. Platz (de en es pt fr)
import sys
v,b=sys.argv[1:3];sys.argv=['platz5.py',v,b,'xx_1']
exec(open('platz5.py').read().split("if __name__=='__main__':")[0])
FM='echo_90 leben_9 kiste_zz oder_zz fehlt_zz folge_zz fakt_zz stoppwas_zz eins_zz regen_zz zweimal_zz blind_zz mix_zz vier_90 goldjagd_90 errate_90 wandel5_zz lebt3_zz pick3w_zz bahn_90 balken_90 blase_90 springer_90 handy_z gemaelde_9 raus_zz huepf_zz pruef4_zz lampen_2 klangjagd_2 seil_z'.split()
for d in T5:
    LS=[l for l in B if len([x for x in P[l] if x.date()==d])==4]
    if LS: print(d.strftime('%d.%m'),''.join(l+' ' for l in LS),'|',' '.join(f.split('_')[0]+(('' if len(r)==len(LS) else ':'+'/'.join(r))) for f in FM if (r:=[l for l in LS if frei(l,f,d)])))
