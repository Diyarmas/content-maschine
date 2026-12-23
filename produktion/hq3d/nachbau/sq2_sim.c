// Quadrate-Rennen allgemein: ./sq2 kurs.txt seed0 n modus out.csv   (Kurs: siehe sq2_kurse.py)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define Q 24.f
#define MC 40
typedef struct{float x,y,w,h;int d;float s0,len;}C;static C ce[MC];static int nc;static float goal[4],tot;
typedef struct{float x,y,w,h,vx,vy;int hor;}B;static B b0[20],b[20];static int nb;static float pil[40][3];static int np;
static int N;static float SP,FV,T0,ACC,GATE,BIAS;
static unsigned z;static float R(){z=z*1664525u+1013904223u;return (z>>8)/16777216.f;}
typedef struct{float x,y,vx,vy;int al;float dt;int hit;}S;static S s[8];static float front;static float gx;static int gd;static float gp;static int open_;
static int freeP(float x,float y){int in=0;for(int k=0;k<nc;k++)if(x>=ce[k].x&&x<=ce[k].x+ce[k].w&&y>=ce[k].y&&y<=ce[k].y+ce[k].h){in=1;break;}if(!in)return 0;for(int k=0;k<np;k++)if(fabsf(x-pil[k][0])<pil[k][2]&&fabsf(y-pil[k][1])<pil[k][2])return 0;return 1;}
static int ok(float x,float y){for(int a=-1;a<=1;a++)for(int c=-1;c<=1;c++)if((a||c)&&!freeP(x+a*Q,y+c*Q))return 0;for(int k=0;k<np;k++)if(fabsf(x-pil[k][0])<pil[k][2]+Q&&fabsf(y-pil[k][1])<pil[k][2]+Q)return 0;return 1;}
static int cell(float x,float y){int m=0;float bd=1e9;for(int k=0;k<nc;k++){float dx=fmaxf(fmaxf(ce[k].x-x,x-ce[k].x-ce[k].w),0),dy=fmaxf(fmaxf(ce[k].y-y,y-ce[k].y-ce[k].h),0),d=dx+dy;if(d<bd){bd=d;m=k;}}return m;}
static float prog(float x,float y){int k=cell(x,y);C*c=&ce[k];float p=c->d==0?x-c->x:c->d==1?y-c->y:c->d==2?c->x+c->w-x:c->y+c->h-y;return c->s0+fmaxf(0,fminf(c->len,p));}
static void fwd(S*q,int d){if(d==0)q->vx=fabsf(q->vx);if(d==1)q->vy=fabsf(q->vy);if(d==2)q->vx=-fabsf(q->vx);if(d==3)q->vy=-fabsf(q->vy);}
static void nrm(S*q){float v=hypotf(q->vx,q->vy)+1e-6;q->vx/=v;q->vy/=v;if(fabsf(q->vx)<.28f)q->vx=q->vx<0?-.28f:.28f;if(fabsf(q->vy)<.28f)q->vy=q->vy<0?-.28f:.28f;v=hypotf(q->vx,q->vy);q->vx/=v;q->vy/=v;}
static void jit(S*q){float a=(R()-.5f)*.7f,c=cosf(a),n=sinf(a),x=q->vx*c-q->vy*n;q->vy=q->vx*n+q->vy*c;q->vx=x;if(R()<BIAS)fwd(q,ce[cell(q->x,q->y)].d);nrm(q);}
static int hitB(float x,float y){for(int k=0;k<nb;k++)if(fabsf(x-b[k].x-b[k].w/2)<b[k].w/2+Q&&fabsf(y-b[k].y-b[k].h/2)<b[k].h/2+Q)return k;return -1;}
static int hitS(int i,float x,float y){for(int j=0;j<N;j++)if(j!=i&&s[j].al&&fabsf(x-s[j].x)<2*Q&&fabsf(y-s[j].y)<2*Q)return j;return -1;}
static int run(unsigned sd,const char*out,float*W,int*win){z=sd*2654435761u+7;for(int i=0;i<4;i++)R();memcpy(b,b0,sizeof b);
 // Startaufstellung: im ersten Gang vor dem Tor, gemischt
 int ord[8];for(int i=0;i<N;i++)ord[i]=i;for(int i=N-1;i>0;i--){int j=R()*(i+1);int t=ord[i];ord[i]=ord[j];ord[j]=t;}
 C*c0=&ce[0];for(int k=0;k<N;k++){int i=ord[k];float a=R()*6.283f,u=30+(k/2)*64+Q-4,w=(k%2?.72f:.28f);S*q=&s[i];q->x=c0->d==0?c0->x+u:c0->d==2?c0->x+c0->w-u:c0->x+c0->w*w;q->y=c0->d==1?c0->y+u:c0->d==3?c0->y+c0->h-u:c0->y+c0->h*w;q->vx=cosf(a);q->vy=sinf(a);q->al=1;q->dt=0;q->hit=0;nrm(q);}
 float gl=30+((N+1)/2)*64+18;front=-80;float dt=1.f/240;FILE*f=out?fopen(out,"w"):0;*win=-1;
 for(int n=0;n<240*140;n++){float t=n*dt;front+=(t<T0?0:FV*fminf(1,(t-T0)/4)+ACC*fmaxf(0,t-T0-20))*dt;int go=t>=GATE;
  for(int k=0;k<nb;k++){B*q=&b[k];if(fabsf(q->vx)+fabsf(q->vy)<1)continue;float nx=q->x+q->vx*dt,ny=q->y+q->vy*dt;int bad=!freeP(nx-2,ny-2)||!freeP(nx+q->w+2,ny-2)||!freeP(nx-2,ny+q->h+2)||!freeP(nx+q->w+2,ny+q->h+2);for(int i=0;i<N&&!bad;i++)if(s[i].al&&fabsf(s[i].x-nx-q->w/2)<q->w/2+Q&&fabsf(s[i].y-ny-q->h/2)<q->h/2+Q)bad=1;if(bad)q->vx=q->vy=0;else{q->x=nx;q->y=ny;}q->vx*=1-2.2f*dt;q->vy*=1-2.2f*dt;}
  for(int i=0;i<N;i++){S*q=&s[i];q->hit=0;if(!q->al)continue;float v=SP*dt;for(int e=0;e<2;e++){float nx=q->x+(e?0:q->vx*v),ny=q->y+(e?q->vy*v:0);int w=!ok(nx,ny);if(!go){float p=prog(nx,ny)+Q;if(cell(nx,ny)==0&&p>gl)w=1;}int kb=hitB(nx,ny),ks=hitS(i,nx,ny);
     if(w||kb>=0||ks>=0){if(kb>=0){if(b[kb].hor&&!e)b[kb].vx+=q->vx*110;if(!b[kb].hor&&e)b[kb].vy+=q->vy*110;}if(ks>=0){float*a=e?&q->vy:&q->vx,*g=e?&s[ks].vy:&s[ks].vx,r=e?s[ks].y-q->y:s[ks].x-q->x,t2=*g;*g=*a;*a=t2;if(t2*r>0)*a=-t2;nrm(&s[ks]);}else{if(e)q->vy=-q->vy;else q->vx=-q->vx;}q->hit=1;jit(q);}else{q->x=nx;q->y=ny;}}
   float p=prog(q->x,q->y);if(p-Q<front){fwd(q,ce[cell(q->x,q->y)].d);nrm(q);if(front-(p-Q)>30){q->al=0;q->dt=t;}}
   if(q->al&&q->x>goal[0]&&q->x<goal[0]+goal[2]&&q->y>goal[1]&&q->y<goal[1]+goal[3]&&*win<0){*win=i;*W=t;}}
  if(f&&n%8==0){fprintf(f,"%.4f,%.1f,%d",t,front,go);for(int i=0;i<N;i++)fprintf(f,",%.2f,%.2f,%d,%d",s[i].x,s[i].y,s[i].al,s[i].hit);for(int k=0;k<nb;k++)fprintf(f,",%.2f,%.2f",b[k].x,b[k].y);fprintf(f,"\n");for(int i=0;i<N;i++)s[i].hit=0;}
  if(*win>=0){if(f)fclose(f);return 1;}int al=0;for(int i=0;i<N;i++)al+=s[i].al;if(!al)break;}
 if(f)fclose(f);return 0;}
int main(int c,char**a){FILE*f=fopen(a[1],"r");fscanf(f,"%d %f %f %f %f %f %f",&N,&SP,&FV,&T0,&ACC,&GATE,&BIAS);fscanf(f,"%d",&nc);for(int i=0;i<nc;i++){fscanf(f,"%f %f %f %f %d",&ce[i].x,&ce[i].y,&ce[i].w,&ce[i].h,&ce[i].d);ce[i].len=ce[i].d%2?ce[i].h:ce[i].w;ce[i].s0=tot;tot+=ce[i].len;}for(int i=0;i<4;i++)fscanf(f,"%f",&goal[i]);fscanf(f,"%d",&nb);for(int i=0;i<nb;i++)fscanf(f,"%f %f %f %f %d",&b0[i].x,&b0[i].y,&b0[i].w,&b0[i].h,&b0[i].hor);fscanf(f,"%d",&np);for(int i=0;i<np;i++)fscanf(f,"%f %f %f",&pil[i][0],&pil[i][1],&pil[i][2]);
 unsigned s0=atoi(a[2]);int n=atoi(a[3]);float W;int win;if(atoi(a[4])){int r=run(s0,a[5],&W,&win);printf("ok %d Sieger %d Zeit %.1f Strecke %.0f\n",r,win,W,tot);return 0;}
 int nw=0,st[8]={0};for(unsigned q=s0;q<s0+n;q++){if(!run(q,0,&W,&win))continue;nw++;st[win]++;int al=0;float best=-1,l1=0;for(int i=0;i<N;i++)if(i!=win&&s[i].al){al++;float p=prog(s[i].x,s[i].y);if(p>best)best=p;}for(int i=0;i<N;i++)if(!s[i].al&&(l1==0||s[i].dt<l1))l1=s[i].dt;printf("%u %d %.1f %d %.0f %.1f\n",q,win,W,al,tot-best,l1);}
 fprintf(stderr,"Laenge %.0f Siege %d/%d:",tot,nw,n);for(int i=0;i<N;i++)fprintf(stderr," %d",st[i]);fprintf(stderr,"\n");}
