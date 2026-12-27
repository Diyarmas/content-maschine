#include <stdio.h>
#include <stdlib.h>
#include <string.h>
// robuste Felder: erlaubte Wege (Reihe/Spalte/Schraege, je erste Figur in jeder Richtung) UND typische Fehlgriffe (raeumlich naechste Figur, auch schraeg; jede benachbarte Figur) muessen auf demselben Ziel enden
static unsigned long long s=88172645463325252ULL;static inline unsigned r(){s^=s<<13;s^=s>>7;s^=s<<17;return s>>32;}
int C,R;double ax,ay;int f[20];
static int row(int p,int k,int dx,int dy){int x=p%C+dx,y=p/C+dy;while(x>=0&&x<C&&y>=0&&y<R){if(f[y*C+x]==k)return y*C+x;x+=dx;y+=dy;}return -1;}
static int near(int p,int k){double b=1e9;int m=0;double d[20];for(int q=0;q<20;q++)if(f[q]==k){double x=(q%C-p%C)*ax,y=(q/C-p/C)*ay;d[q]=x*x+y*y;if(d[q]<b)b=d[q];}for(int q=0;q<20;q++)if(f[q]==k&&d[q]<=b*1.25)m|=1<<q;for(int q=0;q<20;q++)if(f[q]==k&&abs(q%C-p%C)<=1&&abs(q/C-p/C)<=1)m|=1<<q;return m;}
int main(int c,char**v){s^=atoll(v[1])*2654435761ULL;C=atoi(v[2]);R=20/C;int X=atoi(v[3]);ax=C==4?246:196;ay=C==4?222:286;for(int i=0;i<20;i++)f[i]=i/5;long n=0;int g=0;for(;n<600000000&&g<X;n++){for(int i=19;i>0;i--){int j=r()%(i+1),t=f[i];f[i]=f[j];f[j]=t;}
 int a=0,ok=1;int strikt1=0;for(int p=0;p<20&&ok;p++)if(f[p]==0){int q1=row(p,1,-1,0),q2=row(p,1,1,0);if(q1<0&&q2<0){ok=0;break;}if(q1>=0)a|=1<<q1,strikt1|=1<<q1;if(q2>=0)a|=1<<q2,strikt1|=1<<q2;a|=near(p,1);}if(!ok)continue;
 int b=0,st2=0;for(int p=0;p<20&&ok;p++)if(a>>p&1){int q1=row(p,2,0,-1),q2=row(p,2,0,1);if(q1<0&&q2<0){ok=0;break;}if(q1>=0){b|=1<<q1;if(strikt1>>p&1)st2|=1<<q1;}if(q2>=0){b|=1<<q2;if(strikt1>>p&1)st2|=1<<q2;}b|=near(p,2);}if(!ok)continue;
 int d=0;for(int p=0;p<20&&ok;p++)if(b>>p&1){int m=0;for(int i=-1;i<2;i+=2)for(int j=-1;j<2;j+=2){int q=row(p,3,i,j);if(q>=0)m|=1<<q;}if(!m){ok=0;break;}d|=m|near(p,3);if(d&(d-1))ok=0;}if(!ok||!d||(d&(d-1)))continue;
 if(__builtin_popcount(strikt1)<3||__builtin_popcount(st2)<2)continue;int z=__builtin_ctz(d);g++;for(int i=0;i<20;i++)putchar("DKGR"[f[i]]);printf(" %c%d K%d G%d n%ld\n",'A'+z%C,z/C+1,__builtin_popcount(strikt1),__builtin_popcount(st2),n);fflush(stdout);}
 fprintf(stderr,"n %ld g %d\n",n,g);}
