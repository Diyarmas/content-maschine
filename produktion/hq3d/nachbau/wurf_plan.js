// Idealer schiefer Wurf: Reichweite = v^2/g * sin(2a). R45 = 820 px, X0/Y0 Abwurf = Landehoehe
export const X0=150,Y0=1215,RM=820,D=16;const rad=Math.PI/180;
export const W=[...Array(33)].map((_,i)=>({a:Math.round(10+i*2.5),t:.12+i*.335}));export const N=W.length;
export const TF=a=>1.05*Math.sin(a*rad); // Flugzeit ~ sin(a)
export const punkt=(a,u)=>{const x=RM*Math.sin(2*a*rad)*u,h=RM/2*Math.sin(a*rad)**2;return [X0+x,Y0-4*h*u*(1-u)];};
export const landung=i=>({t:W[i].t+TF(W[i].a),x:X0+RM*Math.sin(2*W[i].a*rad)});
