# leben_plan.py : Fakten-Folge „Wie viele Tueren oeffnest du in deinem Leben?“ (29.12., Wunsch von Diyar). Rechnung 20 x 365 x 80 = 584.000. 20 am Tag und 80 Jahre sind ANNAHMEN und werden im Bild so genannt. Plan + Ton
import json,numpy as np
from klang import Spur
TA,TB,TC,TD,TE,D=3.3,7.9,11.4,16.6,20.9,25.6  # Tag, Jahr, Leben, Ergebnis, andere Annahmen, Ende
assert 20*365==7300 and 7300*80==584000 and 10*365*80==292000 and 40*365*80==1168000
json.dump(dict(ta=TA,tb=TB,tc=TC,td=TD,te=TE,d=D),open('/home/claude/hq/w/leben_1.json','w'))
s=Spur(D,21);s.bett(.6);s.pop(0,500,.25)
for k in range(3): s.klick(1.0+.75*k,880+110*k,.25)
for i in range(20): t=TA+(i+.6)*(TB-TA)/20;s.klick(t,520+22*i,.17);s.schlag(t,.13)
s.woosh(TB-.35,.5,.2);s.schlag(TB,.45);t=TB
while t<TC: s.klick(t,700+260*(t-TB)/(TC-TB),.10);t+=.16-.09*(t-TB)/(TC-TB)
s.woosh(TC-.35,.5,.22);s.schlag(TC,.5);t=TC
while t<TD-.6: s.klick(t,900+500*(t-TC)/(TD-TC),.07);t+=.055
for k in range(7): s.woosh(TC+k*.7,.8,.05+.02*k)
s.woosh(TD-.9,.9,.3);s.schlag(TD+.25,.8);s.fanfare(TD+.3,.2);s.woosh(TE-.2,.4,.16);s.pop(TE+.15,440,.2);s.pop(TE+.6,540,.2);s.pop(TE+1.1,640,.2)
s.aus('/home/claude/hq/w/leben_1_1.wav')
