// Vorlage 24: Kugeln in zwei Zylindern. PBD-Kugelphysik, schreibt Positionen (int16, 1/200) je Frame. gcc -O3 -march=native -ffast-math
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define N 2200
#define FRM 900
static float x[N],y[N],z[N],px[N],py[N],pz[N],slp[N];static int st[N];static unsigned rs=12345;static float rn(){rs=rs*1664525u+1013904223u;return (rs>>8)/16777216.f;}
static int head[40][120][40],nx[N];
int main(int c,char**v){int side=atoi(v[1]);float r=atof(v[4]),CR=1.02f,H=atof(v[3]);int AD=atoi(v[5]),MU=atoi(v[6]),RE=atoi(v[7]),FR=atoi(v[8]);(void)FRM;int full=0;float cap=.60f*3.27f*H/(4.19f*r*r*r);rs+=side*77;FILE*f=fopen(v[2],"wb");
 // Freigabeplan: Zeit, bis zu welcher Gesamtzahl
 float RT[16]={0};for(int i=1;i<=RE;i++)RT[i]=atof(v[8+i]);RT[RE+1]=99;int n=0;int PW[16];PW[0]=1;for(int i=1;i<16;i++)PW[i]=i<=RE?PW[i-1]*MU:0;
 for(int i=0;i<N;i++)st[i]=0;
 for(int fr=0;fr<FR;fr++){float t=fr/30.f;int R=0;while(R<RE&&t>=RT[R+1])R++;float dur=R>=RE-2?1.25f:.8f;if(R==RE)dur=1.9f;float u=R?(t-RT[R])/dur:0;if(u>1)u=1;int a=side?(R?PW[R-1]:0):AD*(R?R-1:0),b=side?PW[R]:AD*R;if(side&&!R){b=t>.05f?1:0;u=1;}
  int T=a+(int)((b-a)*u+.5f);
  for(int s=0;s<6;s++){while(n<T){float w=rn()*6.283f,q=(.5f-(r>.2f?.35f:0))*sqrtf(rn());x[n]=q*cosf(w);z[n]=q*sinf(w);y[n]=H+.95f+rn()*.3f;px[n]=x[n]+(rn()-.5f)*.012f;pz[n]=z[n]+(rn()-.5f)*.012f;py[n]=y[n]+.05f;st[n]=1;n++;if(rn()<.22f)break;}
   if(!full){int q=0;for(int i=0;i<n;i++)q+=st[i]==1;if(q>cap*.9f)full=1;}
   float h=1/180.f;for(int i=0;i<n;i++){float vx=(x[i]-px[i])*.9985f,vy=(y[i]-py[i])*.9985f,vz=(z[i]-pz[i])*.9985f;float m=.11f;float l=sqrtf(vx*vx+vy*vy+vz*vz);if(l>m){vx*=m/l;vy*=m/l;vz*=m/l;}px[i]=x[i];py[i]=y[i];pz[i]=z[i];x[i]+=vx;if(y[i]>H&&vy>.012f)vy=.012f;if(st[i]==2&&y[i]>-.6f&&z[i]<1.7f)z[i]+=.0045f;y[i]+=vy-9.8f*.95f*h*h;z[i]+=vz;}
   for(int it=0;it<5;it++){memset(head,-1,sizeof head);float g=2*r*1.02f;for(int i=0;i<n;i++){int a1=(int)((x[i]+4.4f)/g),b1=(int)((y[i]+.4f)/g),c1=(int)((z[i]+4.4f)/g);if(a1<0)a1=0;if(a1>39)a1=39;if(b1<0)b1=0;if(b1>119)b1=119;if(c1<0)c1=0;if(c1>39)c1=39;nx[i]=head[a1][b1][c1];head[a1][b1][c1]=i;}
    for(int A=0;A<40;A++)for(int B=0;B<120;B++)for(int C=0;C<40;C++)for(int i=head[A][B][C];i>=0;i=nx[i])for(int da=-1;da<2;da++)for(int db=-1;db<2;db++)for(int dc=-1;dc<2;dc++){int a1=A+da,b1=B+db,c1=C+dc;if(a1<0||b1<0||c1<0||a1>39||b1>119||c1>39)continue;for(int j=head[a1][b1][c1];j>=0;j=nx[j])if(j<i){float dx=x[i]-x[j],dy=y[i]-y[j],dz=z[i]-z[j],d2=dx*dx+dy*dy+dz*dz;if(d2<4*r*r&&d2>1e-9f){float d=sqrtf(d2),p=(2*r-d)*.48f/d;x[i]+=dx*p;y[i]+=dy*p;z[i]+=dz*p;x[j]-=dx*p;y[j]-=dy*p;z[j]-=dz*p;}}}
    for(int i=0;i<n;i++){float q=sqrtf(x[i]*x[i]+z[i]*z[i]);float ox=px[i],oz=pz[i],oq=sqrtf(ox*ox+oz*oz);
     int in=st[i]==1;if(full&&in&&y[i]>H&&q>CR+r*.1f)st[i]=2,in=0; // ueber den Rand
     if(in){if(q>CR-r&&(!full||y[i]<H-r*.15f)){x[i]*=(CR-r)/q;z[i]*=(CR-r)/q;}if(y[i]<r)y[i]=r;if(y[i]>H+1.25f)y[i]=H+1.25f;}
     else{if(y[i]<H&&q<CR+.05f+r){float k=(CR+.05f+r)/(q+1e-6f);x[i]*=k;z[i]*=k;}if(y[i]<-1.0f+r){y[i]=-1.0f+r;px[i]+=(x[i]-px[i])*.08f;pz[i]+=(z[i]-pz[i])*.08f;}
      // Block unter dem Zylinder (Breite 1.3), Seitenwaende
      if(y[i]<r&&fabsf(x[i])<1.28f+r&&fabsf(z[i])<1.28f+r){if(y[i]>-.12f)y[i]=r;else{float ex=1.28f+r-fabsf(x[i]),ez=1.28f+r-fabsf(z[i]);if(ex<ez)x[i]+=x[i]>0?ex:-ex;else z[i]+=z[i]>0?ez:-ez;}}
      if(z[i]<-1.9f)z[i]=-1.9f;if(z[i]>4.2f)z[i]=4.2f;float ho=z[i]>1.5f?3.2f:0;float lo=side?-1.62f-ho:-3.2f,hi=side?3.2f:1.62f+ho;if(x[i]<lo+r)x[i]=lo+r;if(x[i]>hi-r)x[i]=hi-r;}}}
   for(int i=0;i<n;i++){float dx=x[i]-px[i],dy=y[i]-py[i],dz=z[i]-pz[i];if(dx*dx+dy*dy+dz*dz<2.5e-6f){px[i]=x[i]-dx*.5f;py[i]=y[i]-dy*.5f;pz[i]=z[i]-dz*.5f;}}
  }
  short h2=(short)n;fwrite(&h2,2,1,f);for(int i=0;i<n;i++){short q[3]={(short)(x[i]*2000),(short)(y[i]*2000),(short)(z[i]*2000)};fwrite(q,2,3,f);}
  if(fr%60==0||fr==FR-1){float my=0;int out=0;for(int i=0;i<n;i++){if(st[i]==1&&y[i]>my&&y[i]<H+1)my=y[i];out+=st[i]==2;}fprintf(stderr,"%.1f n%d hoehe%.2f raus%d\n",t,n,my,out);}
 }fclose(f);}
