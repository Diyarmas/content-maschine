// ssp_suche.c: Stein(0) Papier(1) Schere(2) Schwarm-Simulation; sucht Startwerte mit „Clutch“ (letztes Exemplar dreht alles). gcc -O3 -march=native -ffast-math -o /tmp/ssp ssp_suche.c -lm ; /tmp/ssp suche <sieger> <von> <bis> | /tmp/ssp aus <sieger> <seed>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define N 105
#define HZ 60
#ifndef KQ
#define KQ .21f
#define KW .09f
#endif
static float X[N],Y[N],VX[N],VY[N],W[N];static int A[N];static float CD[N];static unsigned s;static float R(){s^=s<<13;s^=s>>17;s^=s<<5;return (s>>8)/16777216.f;}
static const float BX=10.0f,BY=11.4f,RD=.30f; // Arena in Einheiten (1 E = 100 px)
static void start(unsigned q){s=q*2654435761u+7;if(!s)s=1;float cx[3]={2.6f,7.6f,5.4f},cy[3]={2.8f,3.2f,8.8f};for(int i=0;i<N;i++){int a=i/35;float w=R()*6.283f,r=1.75f*sqrtf(R());A[i]=a;X[i]=cx[a]+r*cosf(w);Y[i]=cy[a]+r*sinf(w);VX[i]=VY[i]=0;CD[i]=0;W[i]=R()*6.283f;}for(int k=0;k<60;k++)for(int i=0;i<N;i++)for(int j=i+1;j<N;j++){float dx=X[j]-X[i],dy=Y[j]-Y[i],d=dx*dx+dy*dy;if(d<.26f&&d>1e-6f){d=sqrtf(d);float p=(.51f-d)*.5f;dx/=d;dy/=d;X[i]-=dx*p;Y[i]-=dy*p;X[j]+=dx*p;Y[j]+=dy*p;}}}
static int schritt(int *neu){int n=0;const float dt=1.f/HZ;static float FX[N],FY[N];int zz[3]={0};for(int i=0;i<N;i++)zz[A[i]]++;
 for(int i=0;i<N;i++){int be=(A[i]+2)%3,fe=(A[i]+1)%3;/* schlaegt be, wird geschlagen von fe */float bd=1e9f,fd=1e9f;int bi=-1,fi=-1;float cx=0,cy=0;int nc=0;for(int j=0;j<N;j++)if(j!=i){float dx=X[j]-X[i],dy=Y[j]-Y[i],d=dx*dx+dy*dy;if(A[j]==be&&d<bd){bd=d;bi=j;}else if(A[j]==fe&&d<fd){fd=d;fi=j;}else if(A[j]==A[i]&&d<2.2f){cx+=dx;cy+=dy;nc++;}}
  float fx=0,fy=0;W[i]+=(R()-.5f)*.55f;if(bi>=0){float d=sqrtf(bd)+1e-4f;fx+=(X[bi]-X[i])/d*3.4f;fy+=(Y[bi]-Y[i])/d*3.4f;}if(fi>=0&&fd<4.4f){float d=sqrtf(fd)+1e-4f,k=(3.3f*(1.25f-d/2.1f)+.6f)*(zz[A[i]]<5?1.9f:1.f);fx-=(X[fi]-X[i])/d*k;fy-=(Y[fi]-Y[i])/d*k;}if(nc){fx+=cx/nc*.7f;fy+=cy/nc*.7f;}fx+=cosf(W[i])*1.3f;fy+=sinf(W[i])*1.3f;
  float m=.9f;if(X[i]<m)fx+=(m-X[i])*4;if(X[i]>BX-m)fx-=(X[i]-BX+m)*4;if(Y[i]<m)fy+=(m-Y[i])*4;if(Y[i]>BY-m)fy-=(Y[i]-BY+m)*4;FX[i]=fx;FY[i]=fy;}
 for(int i=0;i<N;i++){VX[i]+=(FX[i]-VX[i]*1.9f)*dt;VY[i]+=(FY[i]-VY[i]*1.9f)*dt;float v=hypotf(VX[i],VY[i]);{float vm=zz[A[i]]<5?2.5f:2.1f;if(v>vm){VX[i]*=vm/v;VY[i]*=vm/v;}}CD[i]-=dt;X[i]+=VX[i]*dt;Y[i]+=VY[i]*dt;if(X[i]<RD)X[i]=RD;if(X[i]>BX-RD)X[i]=BX-RD;if(Y[i]<RD)Y[i]=RD;if(Y[i]>BY-RD)Y[i]=BY-RD;}
 for(int i=0;i<N;i++)for(int j=i+1;j<N;j++){float dx=X[j]-X[i],dy=Y[j]-Y[i],d=dx*dx+dy*dy;if(d<.27f){d=sqrtf(d)+1e-5f;if(A[i]!=A[j]){int w=(A[i]+2)%3==A[j]?i:j,q=w==i?j:i;if(CD[w]<=0&&CD[q]<=0){A[q]=A[w];CD[q]=KQ;CD[w]=KW;neu[n++]=q;}}float p=(.52f-d)*.25f;dx/=d;dy/=d;X[i]-=dx*p;Y[i]-=dy*p;X[j]+=dx*p;Y[j]+=dy*p;}}
 return n;}
int main(int c,char**v){int neu[N*N];if(!strcmp(v[1],"suche")){unsigned a=atoi(v[2]),b=atoi(v[3]);for(unsigned q=a;q<b;q++){start(q);int ma[3]={0};for(int f=0;f<HZ*27;f++){schritt(neu);int z[3]={0};for(int i=0;i<N;i++)z[A[i]]++;for(int k=0;k<3;k++)if(z[k]>ma[k])ma[k]=z[k];int e=-1;for(int k=0;k<3;k++)if(!z[k])e=k;if(e>=0){int S=(e+2)%3;if(f>HZ*12&&z[S]==1){int t2=f;while(z[S]<N&&f<HZ*60){schritt(neu);f++;z[S]=0;for(int i=0;i<N;i++)z[S]+=A[i]==S;}printf("sieger %d seed %u clutch %.1f ende +%.1f max %d %d %d\n",S,q,t2/(float)HZ,(f-t2)/(float)HZ,ma[0],ma[1],ma[2]);fflush(stdout);}break;}}}return 0;}
 // Ausgabe: je Bild (60/s) N*(x,y,winkel) int16 + art byte
 start(atoi(v[2]));float wi[N];for(int i=0;i<N;i++)wi[i]=(i*37%63)*.1f;FILE*o=fopen(v[3],"wb");for(int f=0;f<HZ*(c>4?atoi(v[4]):34);f++){for(int i=0;i<N;i++){float zw=atan2f(VY[i],VX[i]),d=remainderf(zw-wi[i],6.2831853f);float sp=hypotf(VX[i],VY[i]);wi[i]+=d*fminf(1,.09f*sp);short q[3]={X[i]*3000,Y[i]*2800,remainderf(wi[i],6.2831853f)*10000};fwrite(q,2,3,o);}for(int i=0;i<N;i++){unsigned char k=A[i];fwrite(&k,1,1,o);}unsigned char nul=0;fwrite(&nul,1,1,o);schritt(neu);}fclose(o);return 0;}
