// Vorlage 20: Seil-Arena, echte Regeln. gcc -O3 -march=native -ffast-math seil_sim.c -lm. ./a.out <startseed> <anzahl> -> beste Laeufe; ./a.out x <seed> -> JSON
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define FPS 30
#define SUB 4
#define MX 400
typedef unsigned long long u64;static u64 S;static double rn(){S^=S<<13;S^=S>>7;S^=S<<17;return (S>>11)*(1.0/9007199254740992.0);}
typedef struct{double x,y,vx,vy;int n,al;double ax[MX],ay[MX];int id[MX];}B;static B b[3];
static double sp0,rad,acc;static int cnt[FPS*60][3];static double pos[FPS*60][6];typedef struct{int f,k,b,id;double x,y;}EV;static EV ev[20000];static int ne;
static int run(u64 seed,int rec,int*F,int*order){S=seed*2654435761ULL+88172645463325252ULL;for(int i=0;i<20;i++)rn();sp0=1.0+rn()*.7;rad=.105+rn()*.03;acc=.0+rn()*.012;ne=0;int id=0;double a0[3]={2.4+.5*rn(),.35+.5*rn(),-1.57+.5*(rn()-.5)};
 for(int i=0;i<3;i++){double p[3]={2.45,.69,-1.571};b[i].x=.52*cos(p[i]);b[i].y=.52*sin(p[i]);double a=rn()*6.283;b[i].vx=cos(a);b[i].vy=sin(a);b[i].al=1;b[i].n=30;for(int j=0;j<30;j++){double w=j/30.*6.2832+i*.07;b[i].ax[j]=cos(w);b[i].ay[j]=sin(w);b[i].id[j]=id;if(rec)ev[ne++]=(EV){0,0,i,id,cos(w),sin(w)};id++;}}
 int no=0;for(int f=0;f<FPS*50;f++){for(int i=0;i<3;i++){cnt[f][i]=b[i].al?b[i].n:0;pos[f][2*i]=b[i].x;pos[f][2*i+1]=b[i].y;}
  if(no==2){*F=f;return 1;}
  for(int u=0;u<SUB;u++){double sp=(sp0+acc*f/30.)/(FPS*SUB);if(f<14)sp=0;else if(f<30)sp*=(f-14)/16.;
   for(int i=0;i<3;i++)if(b[i].al){B*q=&b[i];q->x+=q->vx*sp;q->y+=q->vy*sp;double d=hypot(q->x,q->y),L=1-rad;if(d>L){double nx=q->x/d,ny=q->y/d,v=q->vx*nx+q->vy*ny;if(v>0){q->vx-=2*v*nx;q->vy-=2*v*ny;double j=(rn()-.5)*.5,c=cos(j),s=sin(j),vx=q->vx*c-q->vy*s,vy=q->vx*s+q->vy*c;if(vx*nx+vy*ny<-.12){q->vx=vx;q->vy=vy;}q->x=nx*L;q->y=ny*L;if(q->n<MX){q->ax[q->n]=nx;q->ay[q->n]=ny;q->id[q->n]=id;q->n++;if(rec)ev[ne++]=(EV){f,0,i,id,nx,ny};id++;}}}}
   for(int i=0;i<3;i++)for(int j=i+1;j<3;j++)if(b[i].al&&b[j].al){double dx=b[j].x-b[i].x,dy=b[j].y-b[i].y,d=hypot(dx,dy);if(d<2*rad&&d>1e-9){dx/=d;dy/=d;double v=(b[i].vx-b[j].vx)*dx+(b[i].vy-b[j].vy)*dy;if(v>0){b[i].vx-=v*dx;b[i].vy-=v*dy;b[j].vx+=v*dx;b[j].vy+=v*dy;for(int k=0;k<2;k++){B*q=&b[k?j:i];double h=hypot(q->vx,q->vy);if(h<.05){double a=rn()*6.283;q->vx=cos(a);q->vy=sin(a);}else{q->vx/=h;q->vy/=h;}}}double p=(2*rad-d)/2;b[i].x-=dx*p;b[i].y-=dy*p;b[j].x+=dx*p;b[j].y+=dy*p;}}
   if(f>=14)for(int i=0;i<3;i++)if(b[i].al)for(int j=0;j<3;j++)if(j!=i&&b[j].al){B*q=&b[i];for(int k=q->n-1;k>=0;k--){double X=q->ax[k]-q->x,Y=q->ay[k]-q->y,px=b[j].x-q->x,py=b[j].y-q->y,l=X*X+Y*Y,t=(px*X+py*Y)/l;if(t<0)t=0;if(t>1)t=1;double dx=px-t*X,dy=py-t*Y;if(t*sqrt(l)>rad*1.02&&dx*dx+dy*dy<rad*rad*.80){if(rec)ev[ne++]=(EV){f,1,i,q->id[k],q->x+t*X,q->y+t*Y};q->n--;q->ax[k]=q->ax[q->n];q->ay[k]=q->ay[q->n];q->id[k]=q->id[q->n];if(q->n==0)break;}}}
   for(int i=0;i<3;i++)if(b[i].al&&b[i].n==0){int al=b[0].al+b[1].al+b[2].al;if(al==1)break;b[i].al=0;order[no++]=i;if(rec)ev[ne++]=(EV){f,2,i,0,b[i].x,b[i].y};if(no==2)break;}
  }}return 0;}
int main(int c,char**v){int F,o[3];if(v[1][0]=='x'){u64 s=strtoull(v[2],0,10);if(!run(s,1,&F,o))return 1;int w=3-o[0]-o[1];printf("{\"rad\":%.4f,\"F\":%d,\"out\":[%d,%d],\"win\":%d,\"p\":[",rad,F,o[0],o[1],w);for(int f=0;f<=F;f++)for(int k=0;k<6;k++)printf("%s%.3f",f+k?",":"",pos[f][k]);printf("],\"e\":[");for(int i=0;i<ne;i++)printf("%s[%d,%d,%d,%d,%.3f,%.3f]",i?",":"",ev[i].f,ev[i].k,ev[i].b,ev[i].id,ev[i].x,ev[i].y);printf("]}\n");return 0;}
 u64 a=strtoull(v[1],0,10);long n=atol(v[2]);for(long q=0;q<n;q++){u64 s=a+q;if(!run(s,0,&F,o)||F<26*30||F>42*30)continue;int w=3-o[0]-o[1],l=o[0],m=o[1];if(cnt[F][w]>3)continue;int e=0,mn=99,lead=0,sw=0,ls=-1,fe=0;for(int f=0;f<=F;f++){if(cnt[f][w]<mn){mn=cnt[f][w];}if(cnt[f][w]<=2&&f<F*.55)e++;if(!cnt[f][l]&&!fe)fe=f;if(cnt[f][l]>cnt[f][w]&&cnt[f][l]>cnt[f][m])lead++;int k=cnt[f][w]>cnt[f][m]?1:cnt[f][w]<cnt[f][m]?0:ls;if(k!=ls){sw++;ls=k;}}
  int f1=0;while(f1<F&&cnt[f1][w]>2)f1++;double sc=0;sc+=(cnt[F][w]==1)*4;sc+=fmin(e/30.,6)*.5;sc+=lead/(double)fe*6;sc+=(f1<240)*3;sc+=fmin(sw,14)*.25;sc-=(fe<300)*5;sc+=(cnt[30][0]+cnt[30][1]+cnt[30][2]>80)*1;sc-=fabs(fe/(double)F-.5)*4;if(sc>10.5)printf("%.2f %llu F%.1f raus1 %.1fs win%d end%d frueh%.1fs lead%.2f wechsel%d sp%.2f\n",sc,s,F/30.,fe/30.,w,cnt[F][w],f1/30.,lead/(double)fe,sw,sp0);}}
