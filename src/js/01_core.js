'use strict';
/* CITTÀ ROVENTE — gioco d'azione in una città aperta vista dall'alto.
   Tutto è disegnato col canvas: la città è generata da un seme fisso (sempre la stessa),
   con auto, pedoni, polizia, missioni, negozi e radio sintetizzata. */
const T=64,CS=8,CW=CS*T,TAU=Math.PI*2;
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const angDiff=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;else if(d<-Math.PI)d+=TAU;return d;};
const D2=(ax,ay,bx,by)=>{const dx=ax-bx,dy=ay-by;return dx*dx+dy*dy;};
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const R=Math.random,rnd=(a,b)=>a+(b-a)*R(),rndi=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)];
const pickr=(rg,a)=>a[Math.floor(rg()*a.length)];
const fmt=n=>Math.round(n).toLocaleString('it-IT');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function hexRgb(h){const c=parseInt(h.slice(1),16);return[c>>16,c>>8&255,c&255];}
function shade(h,f){let[r,g,b]=hexRgb(h);if(f<0){r*=1+f;g*=1+f;b*=1+f;}else{r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f;}return`rgb(${r|0},${g|0},${b|0})`;}
function rgba(h,a){const[r,g,b]=hexRgb(h);return`rgba(${r},${g},${b},${a})`;}
const D4=[[1,0],[0,1],[-1,0],[0,-1]];
const D8=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];
const cv=$('cv'),ctx=cv.getContext('2d');
let W=innerWidth,H=innerHeight,DPR=1,QDPR=2,Z0=.6,ZOOM=.6,RS=1;
let gt=0,frameNo=0,S=null;
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function poly(g,p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();}
