// Quadrate-Rennen: 4 Quadrate prallen durch einen gewundenen Gang, dunkle Flaeche rueckt von hinten nach.
// ./sq seed0 seeds mode(0=Suche,1=Ausgabe)   Farben: 0 Blau 1 Gruen 2 Gelb 3 Rot
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define Q 23.f
typedef struct{float x,y,w,h;int d;float s0;}C; // d 0=rechts 1=runter 2=links
static C ce[]={{250,340,150,440,0,0},{400,340,490,140,0,0},{890,340,150,320,1,0},{440,520,450,140,2,0},{440,660,150,180,1,0},{590,700,300,140,0,0},{890,700,150,320,1,0},{40,880,850,140,2,0},{40,1020,150,180,1,0},{190,1060,700,140,0,0},{890,1060,150,320,1,0},{40,1240,850,140,2,0},{40,1380,150,180,1,0},{190,1420,710,140,0,0}};
#define NC 14
static float cham[4][4]={{40,340,190,100},{40,453,190,100},{40,566,190,100},{40,680,190,100}};
static float goal[4]={900,1420,140,140};
static float nis[3][4]={{640,480,90,0},{0,0,0,0},{0,0,0,0}};
// Nischen (Sackgassen): x,y,w,h, an Zelle
static float ni[4][5]={{610,840,90,0,5},{0,0,0,0,0},{0,0,0,0,0},{0,0,0,0,0}};
static float tot;
static unsigned z;static float R(){z=z*1664525u+1013904223u;return (z>>8)/16777216.f;}
typedef struct{float x,y,vx,vy;int al,free;float dt;int hit;}S;
typedef struct{float x,y,w,h,vx;int ax;}B;
static S s[4];static B b[7];static int nb;static float blk[4];static int hp[4];static float gate;static float front;
static int inr(float x,float y,const float*r){return x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3];}
static int freeP(float x,float y,int i){if(i>=0&&!s[i].free){if(inr(x,y,cham[i]))return 1;if(hp[i]>0||y<cham[i][1]||y>cham[i][1]+cham[i][3]||x<cham[i][0])return 0;if(x<=250)return 1;}for(int k=0;k<NC;k++)if(x>=ce[k].x&&x<=ce[k].x+ce[k].w&&y>=ce[k].y&&y<=ce[k].y+ce[k].h)return 1;if(inr(x,y,goal))return 1;if(i>=0&&s[i].free){if(hp[i]<=0&&x>=cham[i][0]&&x<=250&&y>=cham[i][1]&&y<=cham[i][1]+cham[i][3])return 1;}
 // Tor zwischen Reihe 5 und 6 (kurze Oeffnung im inneren Gang)
 if(gate>.5&&x>=560&&x<=680&&y>=1200&&y<=1240)return 1;return 0;}
static int ok(float x,float y,int i){for(int a=-1;a<=1;a++)for(int c=-1;c<=1;c++)if((a||c)&&!freeP(x+a*Q,y+c*Q,i))return 0;return 1;}
static int cell(float x,float y){int m=0;float bd=1e9;for(int k=0;k<NC;k++){float dx=fmaxf(fmaxf(ce[k].x-x,x-ce[k].x-ce[k].w),0),dy=fmaxf(fmaxf(ce[k].y-y,y-ce[k].y-ce[k].h),0);float d=dx+dy;if(d<bd){bd=d;m=k;}}return m;}
static float prog(float x,float y){if(x>=900&&y>=1420)return tot;int k=cell(x,y);C*c=&ce[k];float p=c->d==0?x-c->x:c->d==1?y-c->y:c->x+c->w-x;float L=c->d==1?c->h:c->w;return c->s0+fmaxf(0,fminf(L,p));}
static void init(unsigned sd){z=sd*2654435761u+7;tot=0;for(int k=0;k<NC;k++){ce[k].s0=tot;tot+=ce[k].d==1?ce[k].h:ce[k].w;}for(int i=0;i<4;i++){float a=(R()-.5)*1.6+(R()<.5?0:3.14159);s[i]=(S){cham[i][0]+50+R()*80,cham[i][1]+50,cosf(a),sinf(a)+.3f,1,0,0,0};hp[i]=9;}nb=0;float bx[7][5]={{560,350,56,74,0},{700,570,56,74,0},{700,710,56,74,0},{430,930,56,74,0},{420,1070,56,74,0},{330,1290,56,74,0},{520,1430,56,74,0}};for(int i=0;i<7;i++)b[nb++]=(B){bx[i][0],bx[i][1],bx[i][2],bx[i][3],0,0};gate=0;front=-60;}
#define SP 330.f
static int hits[4];
static void nrm(S*q){float v=hypotf(q->vx,q->vy);q->vx/=v;q->vy/=v;if(fabsf(q->vx)<.28f)q->vx=q->vx<0?-.28f:.28f;if(fabsf(q->vy)<.28f)q->vy=q->vy<0?-.28f:.28f;v=hypotf(q->vx,q->vy);q->vx/=v;q->vy/=v;}
static void jit(S*q,float bias){float a=(R()-.5f)*.7f,c=cosf(a),n=sinf(a),x=q->vx*c-q->vy*n;q->vy=q->vx*n+q->vy*c;q->vx=x;int k=cell(q->x,q->y);int d=ce[k].d;if((q->free||hp[(int)(q-s)]<=0)&&R()<bias){if(d==0)q->vx=fabsf(q->vx);if(d==1)q->vy=fabsf(q->vy);if(d==2)q->vx=-fabsf(q->vx);}nrm(q);}
static int hitB(float x,float y){for(int k=0;k<nb;k++)if(fabsf(x-b[k].x-b[k].w/2)<b[k].w/2+Q&&fabsf(y-b[k].y-b[k].h/2)<b[k].h/2+Q)return k;return -1;}
static int hitS(int i,float x,float y){for(int j=0;j<4;j++)if(j!=i&&s[j].al&&s[j].free==s[i].free&&fabsf(x-s[j].x)<2*Q&&fabsf(y-s[j].y)<2*Q)return j;return -1;}
static float vf(float t){return t<14?0:t<20?(t-14)/6*66:66+fmaxf(0,t-55)*.35f;}
static int run(unsigned sd,int out,float*W,int*win,float*dr,float sp){init(sd);float dt=1.f/240;FILE*f=0;if(out)f=fopen("/home/claude/hq/w/nb8.csv","w");*win=-1;int red=-1;*dr=0;
 for(int n=0;n<240*110;n++){float t=n*dt;gate+=((t>31&&t<35.5?1:0)-gate)*.03f;if(t>=35.5&&gate<.5)gate=fminf(gate,.49f);front+=vf(t)*dt;int hb=0;
  for(int k=0;k<nb;k++)if(fabsf(b[k].vx)>1){float nx=b[k].x+b[k].vx*dt;int bad=!freeP(nx-2,b[k].y+20,-1)||!freeP(nx+b[k].w+2,b[k].y+20,-1);for(int i=0;i<4&&!bad;i++)if(s[i].al&&fabsf(s[i].x-nx-b[k].w/2)<b[k].w/2+Q&&fabsf(s[i].y-b[k].y-b[k].h/2)<b[k].h/2+Q)bad=1;if(bad)b[k].vx=0;else b[k].x=nx;b[k].vx*=1-2.2f*dt;}
  for(int i=0;i<4;i++){S*q=&s[i];q->hit=0;if(!q->al)continue;float v=sp*dt;
   for(int e=0;e<2;e++){float nx=q->x+(e?0:q->vx*v),ny=q->y+(e?q->vy*v:0);int kb,ks,w=!ok(nx,ny,i);
     // Trennblock am Kammerausgang
     if(!e&&!q->free&&hp[i]>0&&nx+Q>228){w=1;hp[i]--;q->hit=2;if(hp[i]<=0)q->hit=3;}
     kb=hitB(nx,ny);ks=hitS(i,nx,ny);
     if(w||kb>=0||ks>=0){if(kb>=0&&!e)b[kb].vx+=q->vx*90;if(ks>=0){if(!e){float a=s[ks].vx;s[ks].vx=q->vx;q->vx=a;if(a*(s[ks].x-q->x)>0)q->vx=-q->vx;nrm(&s[ks]);}else{float a=s[ks].vy;s[ks].vy=q->vy;q->vy=a;if(a*(s[ks].y-q->y)>0)q->vy=-q->vy;nrm(&s[ks]);}}else{if(e)q->vy=-q->vy;else q->vx=-q->vx;}if(!q->hit)q->hit=1;jit(q,.32f);}else{q->x=nx;q->y=ny;}}
   if(!q->free&&q->x>250+Q){q->free=1;}
   if(q->free){float p=prog(q->x,q->y);if(p-Q<front){int k=cell(q->x,q->y),d=ce[k].d;if(d==0)q->vx=fabsf(q->vx);if(d==1)q->vy=fabsf(q->vy);if(d==2)q->vx=-fabsf(q->vx);nrm(q);if(front-(p-Q)>30){q->al=0;q->dt=t;}}
     if(inr(q->x,q->y,goal)&&*win<0){*win=i;*W=t;}}
   else if(front>60){q->al=0;q->dt=t;}}
  if(out&&n%8==0){fprintf(f,"%.4f,%.1f,%.3f",t,front,gate);for(int i=0;i<4;i++)fprintf(f,",%.2f,%.2f,%d,%d,%d",s[i].x,s[i].y,s[i].al,hp[i],s[i].hit);for(int k=0;k<nb;k++)fprintf(f,",%.2f",b[k].x);fprintf(f,"\n");}
  if(*win>=0){if(out)fclose(f);*dr=s[3].al?0:s[3].dt;return 1;}
  int al=0;for(int i=0;i<4;i++)al+=s[i].al;if(!al)break;}
 if(out)fclose(f);return 0;}
int main(int c,char**a){unsigned s0=atoi(a[1]);int n=atoi(a[2]);float W,dr;int win;if(atoi(a[3])){int r=run(s0,1,&W,&win,&dr,SP);printf("seed %u ok %d Sieger %d %.2f rot %.1f tot %.0f\n",s0,r,win,W,dr,tot);return 0;}
 int st[4]={0},nw=0;for(unsigned q=s0;q<s0+n;q++){if(!run(q,0,&W,&win,&dr,SP))continue;nw++;st[win]++;if(win==2&&dr>22&&dr<43&&s[0].al+s[1].al>=1&&fabsf(W-77.8)<1.2)printf("seed %u W %.2f rot raus %.1f blau %d %.1f gruen %d %.1f\n",q,W,dr,s[0].al,s[0].dt,s[1].al,s[1].dt);}printf("Siege %d: %d %d %d %d\n",nw,st[0],st[1],st[2],st[3]);}
