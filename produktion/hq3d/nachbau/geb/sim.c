// Geburtstagsrennen: 366 Kugeln, echte 2D-Physik. sim suche <von> <bis>  |  sim aus <seed> <datei>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define NB 366
#define R 21.f
#define WIN 363
#define HZ 480
#define G 820.f
typedef struct{float x1,y1,x2,y2,r,e;int st;}Seg; typedef struct{float x,y,r,e,k;}Cir; typedef struct{float x,y,L,w,ph,r;int n;}Rot; typedef struct{float x,y,L,A,T,ph,r;}Sli;
static Seg S[200];static int nS;static Cir C[120];static int nC;static Rot Q[20];static int nQ;static Sli L[10];static int nL;
static float x[NB],y[NB],vx[NB],vy[NB],tout[NB];static int st[NB],al[NB],rk[NB];
static unsigned rs;static float rf(){rs^=rs<<13;rs^=rs>>17;rs^=rs<<5;return (rs&0xffffff)/16777216.f;}
static void seg(float a,float b,float c,float d,float r,float e,int s){S[nS++]=(Seg){a,b,c,d,r,e,s};}
static void wall(float X,float a,float b){seg(X,a,X,b,4,.35f,-1);}
static void cir(float a,float b,float r,float e,float k){C[nC++]=(Cir){a,b,r,e,k};}
#define P2 3150.f
#define P3 4760.f
#define P4 6220.f
#define G2 4310.f
#define G3 5940.f
#define ZI 7560.f
static void bau(float ph){nS=nC=nQ=nL=0;
 wall(0,-400,2420);wall(1080,-400,2420);
 for(int j=0;j<4;j++)for(int k=0;k<(j%2?6:7);k++)cir((j%2?165:90)+150*k,1290+135*j,15,.45f,0);
 Q[nQ++]=(Rot){270,1960,165,1.7f,ph,13,2};Q[nQ++]=(Rot){810,1960,165,-1.7f,ph*1.7f,13,2};
 for(int k=1;k<9;k++)seg(120*k,2215,120*k,2350,9,.35f,-1);
 seg(0,2420,160,2610,5,.3f,-1);seg(1080,2420,920,2610,5,.3f,-1);wall(160,2610,4080);wall(920,2610,4080);
 seg(160,P2,920,P2,8,.2f,2);
 cir(300,3350,46,.6f,330);cir(540,3350,46,.6f,330);cir(780,3350,46,.6f,330);cir(420,3510,46,.6f,330);cir(660,3510,46,.6f,330);cir(300,3670,46,.6f,330);cir(540,3670,46,.6f,330);cir(780,3670,46,.6f,330);
 L[nL++]=(Sli){540,3830,105,240,3.1f,ph,13};L[nL++]=(Sli){540,3965,105,240,2.5f,ph+2,13};
 seg(160,4080,430,4290,8,.25f,-1);seg(920,4080,650,4290,8,.25f,-1);
 seg(430,4290,260,4450,5,.3f,-1);seg(650,4290,820,4450,5,.3f,-1);wall(260,4450,5760);wall(820,4450,5760);
 seg(260,P3,820,P3,8,.2f,3);
 Q[nQ++]=(Rot){540,5010,185,2.3f,ph,14,2};
 for(int k=0;k<4;k++)cir(340+133.3f*k,5290,15,.5f,0);for(int k=0;k<3;k++)cir(406.7f+133.3f*k,5405,15,.5f,0);
 Q[nQ++]=(Rot){400,5590,92,-2.8f,ph,12,2};Q[nQ++]=(Rot){680,5590,92,2.8f,ph+.7f,12,2};
 seg(260,5760,460,5920,8,.25f,-1);seg(820,5760,620,5920,8,.25f,-1);
 seg(460,5920,330,6040,5,.3f,-1);seg(620,5920,750,6040,5,.3f,-1);wall(330,6040,ZI+500);wall(750,6040,ZI+500);
 seg(330,P4,750,P4,8,.2f,4);
 seg(330,6400,635,6480,8,.3f,-1);seg(750,6620,445,6700,8,.3f,-1);seg(330,6840,635,6920,8,.3f,-1);
 cir(540,7075,38,.6f,300);cir(430,7190,38,.6f,300);cir(650,7190,38,.6f,300);cir(540,7305,38,.6f,300);
}
static int HN=0;static short hd[NB];static int nxt[NB];static short head[60][420];
typedef struct{int ok,r2,r3,lead,n1;float ta[5],te[5],f1,f2,f3,T;int p[16];}Erg;
static FILE*fo;static int nEv;static FILE*fe;
static void ev(const char*a,float t,int i,float v){if(fe)fprintf(fe,"%s[\"%s\",%.3f,%d,%.1f]",nEv++?",":"",a,t,i,v);}
static inline void hit(int i,float nx,float ny,float pen,float e,float k,float wx,float wy,float t){ // normale zeigt zur Kugel
 x[i]+=nx*pen;y[i]+=ny*pen;float rvx=vx[i]-wx,rvy=vy[i]-wy,vn=rvx*nx+rvy*ny;if(vn<0){float ee=vn<-60?e:0;if(fe&&vn<-170)ev("h",t,i,-vn);float j=-(1+ee)*vn;if(k>0&&vn<-25)j+=k*.6f;vx[i]+=nx*j;vy[i]+=ny*j;float tx=-ny,ty=nx,vt=rvx*tx+rvy*ty;vx[i]-=tx*vt*.004f;vy[i]-=ty*vt*.004f;}}
static void seglin(int i,Seg*s,float wx,float wy,float om,float cx,float cy,float t){float dx=s->x2-s->x1,dy=s->y2-s->y1,l2=dx*dx+dy*dy,u=((x[i]-s->x1)*dx+(y[i]-s->y1)*dy)/l2;u=u<0?0:u>1?1:u;float px=s->x1+u*dx,py=s->y1+u*dy,ex=x[i]-px,ey=y[i]-py,d2=ex*ex+ey*ey,rr=R+s->r;if(d2<rr*rr&&d2>1e-6f){float d=sqrtf(d2);hit(i,ex/d,ey/d,rr-d,s->e,0,wx-om*(py-cy),wy+om*(px-cx),t);}}
static Erg lauf(unsigned seed){Erg E;memset(&E,0,sizeof E);rs=seed*2654435761u+12345;for(int i=0;i<8;i++)rf();bau(rf()*3.14159f);
 static const int ml[12]={31,29,31,30,31,30,31,31,30,31,30,31};int id=0;for(int m=0;m<12;m++)for(int d=0;d<ml[m];d++,id++){x[id]=(m%3)*346+53+(d%7)*47;y[id]=(m/3)*290+66+(d/7)*47;vx[id]=(rf()-.5f)*150;vy[id]=(rf()-.5f)*80;st[id]=1;al[id]=1;rk[id]=0;tout[id]=1e9;}
 float dt=1.f/HZ,t=0;int n2=0,n3=0,n4=0,n1=0,left=NB,done1=0;float open2=1e9,open3=1e9,open4=1e9,T0=2.3f;int lead=-1;E.te[1]=T0;ev("los",T0,0,0);
 for(long k=0;;k++){t=k*dt;if(fo&&k%8==0){for(int i=0;i<NB;i++){short a[2]={(short)lroundf(x[i]*4),(short)lroundf((y[i]-4000)*4)};fwrite(a,2,2,fo);}HN++;}
  if(t>75)return E;if(t<T0)continue;
  for(int i=0;i<NB;i++)if(al[i]){vy[i]+=G*dt;vx[i]*=1-.35f*dt;vy[i]*=1-.35f*dt;x[i]+=vx[i]*dt;y[i]+=vy[i]*dt;}
  // Raster
  static short cell[NB][2];memset(head,-1,sizeof head);for(int i=0;i<NB;i++)if(al[i]){int a=(int)(x[i]/44)+2,b=(int)((y[i]+300)/44);if(a<0)a=0;if(a>59)a=59;if(b<0)b=0;if(b>419)b=419;cell[i][0]=a;cell[i][1]=b;hd[i]=head[a][b];head[a][b]=i;}
  for(int it=0;it<2;it++)for(int i=0;i<NB;i++)if(al[i]){int a=cell[i][0],b=cell[i][1];for(int p=a>0?a-1:0;p<=a+1&&p<60;p++)for(int q=b>0?b-1:0;q<=b+1&&q<420;q++)for(int j=head[p][q];j>=0;j=hd[j])if(j>i){float dx=x[j]-x[i],dy=y[j]-y[i],d2=dx*dx+dy*dy;if(d2<4*R*R&&d2>1e-6f){float d=sqrtf(d2),nx=dx/d,ny=dy/d,pe=(2*R-d)*.5f;x[i]-=nx*pe;y[i]-=ny*pe;x[j]+=nx*pe;y[j]+=ny*pe;float vn=(vx[j]-vx[i])*nx+(vy[j]-vy[i])*ny;if(vn<0){float e=vn<-60?.3f:0;if(fe&&vn<-300)ev("k",t,i,-vn);float J=-(1+e)*vn*.5f;vx[i]-=nx*J;vy[i]-=ny*J;vx[j]+=nx*J;vy[j]+=ny*J;}}}}
  for(int i=0;i<NB;i++)if(al[i]){float Y=y[i];
   for(int s=0;s<nS;s++){Seg*q=&S[s];if(q->st==2&&t>=open2)continue;if(q->st==3&&t>=open3)continue;if(q->st==4&&t>=open4)continue;float a=q->y1<q->y2?q->y1:q->y2,b=q->y1<q->y2?q->y2:q->y1;if(Y<a-40||Y>b+40)continue;seglin(i,q,0,0,0,0,0,t);}
   for(int c=0;c<nC;c++){Cir*q=&C[c];float dy=Y-q->y;if(dy>80||dy<-80)continue;float dx=x[i]-q->x,rr=R+q->r,d2=dx*dx+dy*dy;if(d2<rr*rr&&d2>1e-6f){float d=sqrtf(d2);if(fe&&q->k>0)ev("b",t,c,i);hit(i,dx/d,dy/d,rr-d,q->e,q->k,0,0,t);}}
   for(int c=0;c<nQ;c++){Rot*q=&Q[c];if(fabsf(Y-q->y)>q->L+40)continue;for(int m=0;m<q->n;m++){float a=q->ph+q->w*(t-T0)+m*3.14159265f/q->n,cx=cosf(a)*q->L,sy=sinf(a)*q->L;Seg z={q->x-cx,q->y-sy,q->x+cx,q->y+sy,q->r,.35f,0};seglin(i,&z,0,0,q->w,q->x,q->y,t);}}
   for(int c=0;c<nL;c++){Sli*q=&L[c];if(fabsf(Y-q->y)>50)continue;float w=6.2831853f/q->T,o=q->x+q->A*sinf(w*(t-T0)+q->ph);Seg z={o-q->L,q->y,o+q->L,q->y,q->r,.35f,0};seglin(i,&z,q->A*w*cosf(w*(t-T0)+q->ph),0,0,0,0,t);}
   Y=y[i];
   if(st[i]==1&&Y>2330){int s=(int)(x[i]/120);if(s%2==0){al[i]=0;tout[i]=t;left--;ev("r1",t,i,x[i]);if(i==WIN&&!fo)return E;}else{st[i]=2;n1++;ev("w1",t,i,n1);}done1++;}
   else if(st[i]==2&&Y>G2){st[i]=3;rk[i]=++n2;ev("w2",t,i,n2);if(i==WIN)E.r2=n2;if(n2==40){E.ta[2]=t;for(int j=0;j<NB;j++)if(al[j]&&st[j]==2){al[j]=0;tout[j]=t;left--;}if(!al[WIN]&&!fo)return E;}}
   else if(st[i]==3&&Y>G3){st[i]=4;rk[i]=++n3;ev("w3",t,i,n3);if(i==WIN)E.r3=n3;if(n3==12){E.ta[3]=t;for(int j=0;j<NB;j++)if(al[j]&&st[j]==3){al[j]=0;tout[j]=t;left--;}if(!al[WIN]&&!fo)return E;}}
   else if(st[i]==4&&Y>ZI){st[i]=5;E.p[n4]=i;n4++;ev("z",t,i,n4);if(n4==1){E.f1=t;if(i!=WIN&&!fo)return E;}if(n4==2)E.f2=t;if(n4==3)E.f3=t;}
  }
  if(done1==NB&&open2>1e8){E.ta[1]=t;E.n1=n1;open2=t+1.5f;E.te[2]=open2;}
  if(n2==40&&open3>1e8){open3=t+1.7f;E.te[3]=open3;}if(n3==12&&open4>1e8){open4=t+1.9f;E.te[4]=open4;}
  if(t>open4+.5f&&k%48==0&&n4==0){int b=-1;for(int i=0;i<NB;i++)if(al[i]&&(b<0||y[i]>y[b]))b=i;if(b!=lead){lead=b;E.lead++;}}
  if(n4>=3&&t>E.f3+.6f){E.ok=E.p[0]==WIN;E.T=t;return E;}
  // Zeitgrenzen: haengende Laeufe verwerfen
  if(done1<NB&&t>T0+18)return E;if(open2<1e8&&n2<40&&t>open2+20)return E;if(open3<1e8&&n3<12&&t>open3+19)return E;if(open4<1e8&&n4<3&&t>open4+20)return E;
 }}
int main(int c,char**a){if(!strcmp(a[1],"suche")){int D[4]={0};for(unsigned s=atoi(a[2]);s<(unsigned)atoi(a[3]);s++){Erg e=lauf(s);if(e.r2)D[1]++;if(e.r3)D[2]++;if(e.ok){printf("%u n1=%d r2=%d r3=%d lead=%d los2=%.1f tor2=%.1f los3=%.1f tor3=%.1f los4=%.1f ziel=%.2f %.2f %.2f T=%.1f\n",s,e.n1,e.r2,e.r3,e.lead,e.te[2],e.ta[2],e.te[3],e.ta[3],e.te[4],e.f1,e.f2,e.f3,e.T);fflush(stdout);}}fprintf(stderr,"tor2 %d tor3 %d\n",D[1],D[2]);}
 else{char b[300];sprintf(b,"%s.bin",a[3]);fo=fopen(b,"wb");sprintf(b,"%s.json",a[3]);fe=fopen(b,"w");fprintf(fe,"{\"ev\":[");Erg e=lauf(atoi(a[2]));fprintf(fe,"],\"n\":%d,\"ok\":%d,\"n1\":%d,\"open\":[%f,%f,%f,%f],\"tor\":[%f,%f,%f],\"ziel\":[%f,%f,%f],\"p\":[%d,%d,%d],\"T\":%f",HN,e.ok,e.n1,e.te[1],e.te[2],e.te[3],e.te[4],e.ta[1],e.ta[2],e.ta[3],e.f1,e.f2,e.f3,e.p[0],e.p[1],e.p[2],e.T);
  fprintf(fe,",\"tout\":[");for(int i=0;i<NB;i++)fprintf(fe,"%s%.3f",i?",":"",tout[i]>1e8?999:tout[i]);fprintf(fe,"],\"seg\":[");for(int i=0;i<nS;i++)fprintf(fe,"%s[%g,%g,%g,%g,%g,%d]",i?",":"",S[i].x1,S[i].y1,S[i].x2,S[i].y2,S[i].r,S[i].st);fprintf(fe,"],\"cir\":[");for(int i=0;i<nC;i++)fprintf(fe,"%s[%g,%g,%g,%g]",i?",":"",C[i].x,C[i].y,C[i].r,C[i].k);fprintf(fe,"],\"rot\":[");for(int i=0;i<nQ;i++)fprintf(fe,"%s[%g,%g,%g,%g,%g,%g]",i?",":"",Q[i].x,Q[i].y,Q[i].L,Q[i].w,Q[i].ph,Q[i].r);fprintf(fe,"],\"sli\":[");for(int i=0;i<nL;i++)fprintf(fe,"%s[%g,%g,%g,%g,%g,%g,%g]",i?",":"",L[i].x,L[i].y,L[i].L,L[i].A,L[i].T,L[i].ph,L[i].r);fprintf(fe,"]}");fclose(fe);fclose(fo);printf("ok=%d T=%.1f n=%d\n",e.ok,e.T,HN);}}
