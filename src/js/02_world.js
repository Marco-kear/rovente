/* ---------------- CITTÀ: tre quartieri divisi dal fiume, generati sempre uguali ---------------- */
const MW=640,MH=800,Y0=4,Y1=108;
const G=0,RD=1,SW=2,BL=3,WA=4,PK=5,PZ=6,DK=7,TR=8,PD=9,PO=10,DT=11,SD=12,VN=13,FL=14,RK=15,NV=16;
const NTILE=MW*MH;
const map=new Uint8Array(NTILE).fill(WA),tdis=new Uint8Array(NTILE).fill(255);
const tV=new Int16Array(NTILE).fill(-1),tH=new Int16Array(NTILE).fill(-1),tB=new Int16Array(NTILE).fill(-1),tTr=new Int32Array(NTILE).fill(-1);
const tBr=new Int16Array(NTILE).fill(-1),tS=new Uint8Array(NTILE),th=new Uint8Array(NTILE),tv=new Uint8Array(NTILE);
const VR=[],HR=[],BR=[],blds=[],trees=[],slots=[],SITES={},pickups=[];
const ti=(x,y)=>y*MW+x,inMap=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH,tile=(x,y)=>inMap(x,y)?map[y*MW+x]:WA;
const DIST=[
  {n:'Il Porto',x0:4,x1:47,y0:4,y1:108,VX:[5,18,31,44],HY:[5,18,31,44,57,70,83,96,105],st:0,peds:22,cars:13,col:'#ff9a2e'},
  {n:'Centro',x0:51,x1:94,y0:4,y1:108,VX:[52,62,72,81,91],HY:[5,18,31,44,57,70,83,96,105],st:1,peds:30,cars:16,col:'#ff3d7f'},
  {n:'Le Colline',x0:98,x1:140,y0:4,y1:108,VX:[99,112,125,137],HY:[5,22,44,62,83,105],st:2,peds:15,cars:10,col:'#5ee38a'},
  {n:'Zona Industriale',x0:4,x1:47,y0:112,y1:216,VX:[5,18,31,44],HY:[113,126,139,152,165,178,191,204,213],st:3,peds:14,cars:12,col:'#e9b22b'},
  {n:'Borgo Nuovo',x0:51,x1:94,y0:112,y1:216,VX:[52,62,72,81,91],HY:[113,126,139,152,165,178,191,204,213],st:4,peds:34,cars:16,col:'#4aa8ff'},
  {n:'Aeroporto e Marina',x0:98,x1:140,y0:112,y1:216,VX:[99,137],HY:[113,140,190,213],st:5,peds:16,cars:10,col:'#c77dff'}];
// luoghi speciali: un isolato intero (quartiere d, colonna i, riga j)
const SITEDEF=[
  {key:'volpe',d:0,i:0,j:1,k:'contact',n:'Bar del Molo',lab:'BAR DEL MOLO',roof:'#b8553c',h:70},
  {key:'officina',d:0,i:1,j:2,k:'garage',n:'Officina del Molo',lab:'OFFICINA',roof:'#55606b',h:60},
  {key:'osp0',d:0,i:2,j:0,k:'hospital',n:'Ospedale del Porto',lab:'OSPEDALE',roof:'#eef1f3',h:110},
  {key:'pol0',d:0,i:2,j:3,k:'police',n:'Commissariato del Porto',lab:'POLIZIA',roof:'#2a3f66',h:90},
  {key:'car0',d:0,i:0,j:5,k:'paint',n:'Carrozzeria Lampo',lab:'CARROZZERIA',roof:'#e0782f',h:56},
  {key:'arm0',d:0,i:1,j:6,k:'gun',n:'Armeria del Porto',lab:'ARMERIA',roof:'#3a3436',h:64},
  {key:'mag0',d:0,i:2,j:6,k:'garage',n:'Magazzino 9',lab:'MAGAZZINO 9',roof:'#6f7b5e',h:58},
  {key:'cont0',d:0,i:1,j:4,k:'containers',n:'Deposito container'},
  {key:'nina',d:1,i:1,j:1,k:'contact',n:'Garage Neon',lab:'GARAGE NEON',roof:'#3b2a5a',h:80},
  {key:'osp1',d:1,i:3,j:2,k:'hospital',n:'Ospedale Centrale',lab:'OSPEDALE',roof:'#eef1f3',h:150},
  {key:'pol1',d:1,i:0,j:4,k:'police',n:'Questura',lab:'POLIZIA',roof:'#2a3f66',h:120},
  {key:'car1',d:1,i:2,j:6,k:'paint',n:'Carrozzeria Lampo',lab:'CARROZZERIA',roof:'#e0782f',h:60},
  {key:'arm1',d:1,i:3,j:5,k:'gun',n:'Armeria Centrale',lab:'ARMERIA',roof:'#3a3436',h:90},
  {key:'piazza',d:1,i:2,j:3,k:'plaza',n:'Piazza Grande'},
  {key:'banca',d:1,i:1,j:5,k:'bank',n:'Banca Rovente',lab:'BANCA',roof:'#d9d2c3',h:140},
  {key:'covo',d:1,i:3,j:7,k:'garage',n:'Il Covo',lab:'',roof:'#4a4040',h:50},
  {key:'taxi',d:1,i:0,j:2,k:'taxi',n:'Stazione dei taxi',lab:'TAXI',roof:'#f6c21b',h:40},
  {key:'giardini',d:1,i:1,j:3,k:'park',n:'Giardini'},
  {key:'dott',d:2,i:1,j:1,k:'contact',n:'Villa del Dottore',lab:'VILLA',roof:'#7a4a3a',h:60},
  {key:'osp2',d:2,i:0,j:3,k:'hospital',n:'Clinica delle Colline',lab:'CLINICA',roof:'#eef1f3',h:80},
  {key:'pol2',d:2,i:2,j:2,k:'police',n:'Stazione di polizia',lab:'POLIZIA',roof:'#2a3f66',h:70},
  {key:'car2',d:2,i:2,j:4,k:'paint',n:'Carrozzeria Lampo',lab:'CARROZZERIA',roof:'#e0782f',h:50},
  {key:'arm2',d:2,i:0,j:0,k:'gun',n:'Armeria del Colle',lab:'ARMERIA',roof:'#3a3436',h:50},
  {key:'lago',d:2,i:1,j:3,k:'park',n:'Parco del Lago',pond:1},
  {key:'rim1',d:2,i:0,j:2,k:'garage',n:'Rimessa degli Olmi',lab:'RIMESSA',roof:'#8a5c3c',h:42},
  {key:'rim2',d:2,i:2,j:3,k:'garage',n:'Rimessa dei Pini',lab:'RIMESSA',roof:'#6f6a74',h:42},
  // luoghi nuovi della 2.0
  {key:'rottami',d:0,i:0,j:7,k:'scrap',n:'Rottamaio'},
  {key:'gas0',d:0,i:2,j:5,k:'gas',n:'Distributore del Porto'},
  {key:'duomo',d:1,i:2,j:4,k:'cathedral',n:'il Duomo'},
  {key:'mercato',d:1,i:0,j:6,k:'market',n:'il Mercato'},
  {key:'cantiere',d:1,i:3,j:3,k:'build',n:'il Cantiere'},
  {key:'gas1',d:1,i:1,j:7,k:'gas',n:'Distributore Centrale'},
  {key:'stadio',d:2,i:1,j:2,k:'stadium',n:'lo Stadio'},
  {key:'vigna',d:2,i:0,j:1,k:'vine',n:'i Vigneti'},
  {key:'vigna2',d:2,i:2,j:1,k:'vine',n:'i Vigneti'},
  {key:'gas2',d:2,i:1,j:4,k:'gas',n:'Distributore del Colle'},
  // quartieri del sud (3.0)
  {key:'osp3',d:3,i:2,j:1,k:'hospital',n:'Ospedale Sud',lab:'OSPEDALE',roof:'#eef1f3',h:100},
  {key:'pol3',d:3,i:0,j:3,k:'police',n:'Polizia Industriale',lab:'POLIZIA',roof:'#2a3f66',h:80},
  {key:'car3',d:3,i:1,j:5,k:'paint',n:'Carrozzeria Lampo',lab:'CARROZZERIA',roof:'#e0782f',h:56},
  {key:'arm3',d:3,i:2,j:6,k:'gun',n:'Armeria Sud',lab:'ARMERIA',roof:'#3a3436',h:60},
  {key:'gas3',d:3,i:0,j:6,k:'gas',n:'Distributore Industriale'},
  {key:'fabbrica',d:3,i:1,j:2,k:'factory',n:'la Fabbrica',lab:'FONDERIA ROVENTE',roof:'#7a5a4a',h:90},
  {key:'osp4',d:4,i:3,j:6,k:'hospital',n:'Policlinico del Borgo',lab:'OSPEDALE',roof:'#eef1f3',h:120},
  {key:'pol4',d:4,i:0,j:1,k:'police',n:'Commissariato del Borgo',lab:'POLIZIA',roof:'#2a3f66',h:90},
  {key:'car4',d:4,i:2,j:2,k:'paint',n:'Carrozzeria Lampo',lab:'CARROZZERIA',roof:'#e0782f',h:56},
  {key:'arm4',d:4,i:1,j:6,k:'gun',n:'Armeria del Borgo',lab:'ARMERIA',roof:'#3a3436',h:70},
  {key:'super',d:4,i:1,j:3,k:'super',n:'Supermercato Girasole',lab:'SUPERMERCATO GIRASOLE',roof:'#f2c230',h:60},
  {key:'cinema',d:4,i:3,j:3,k:'cinema',n:'Cinema Astra',lab:'CINEMA ASTRA',roof:'#6b2e5a',h:80},
  {key:'parco4',d:4,i:0,j:5,k:'park',n:'Parco del Borgo'},
  {key:'gas4',d:4,i:2,j:7,k:'gas',n:'Distributore del Borgo'},
  {key:'aeroporto',d:5,i:0,j:1,k:'airport',n:"l'Aeroporto"},
  {key:'marina',d:5,i:0,j:2,k:'marina',n:'la Marina'}];
const OVL=[],GASP=[],APT=[]; // oggetti alti sopra le auto (gru, navi, pensiline) e pompe di benzina
function bridgeLocked(k){return false;}
function solidCar(x,y){if(!inMap(x,y))return true;const i=y*MW+x,t=map[i];if(t===WA&&tRd[i])return false;if(t===BL||t===WA||t===PO)return true;const b=tBr[i];return b>=0&&x===BR[b].bx&&bridgeLocked(b);}
const isX=(x,y)=>inMap(x,y)&&tV[ti(x,y)]>=0&&tH[ti(x,y)]>=0;
const isRoad=(x,y)=>tile(x,y)===RD;
const pedWalk=t=>t===SW||t===PZ||t===PD||t===DK||t===PK||t===SD||t===DT;
function distAt(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);if(!inMap(tx,ty))return-1;const d=tdis[ti(tx,ty)];if(d!==255)return d;if(tx>=146||ty>=226)return regionOf(tx,ty);const s=ty>=110?3:0;if(tx<49)return s;if(tx<96)return s+1;return s+2;}
function X(d,i,j){const D=DIST[d];return{x:(D.VX[i]+1)*T,y:(D.HY[j]+1)*T};}
const ROOF_P=['#7d8b8f','#a3523a','#5f7f6e','#8c7a5b','#6c7480','#9b6a3f'],CONT=['#c0392b','#2e86c1','#e67e22','#27ae60','#8e44ad','#d4ac0d','#16a085','#c2456b'];
const TOWR=['#5d6f80','#3f5266','#7d8794','#4b5a5f','#8fa3b0','#6a6f7a'],GLASS=['#3f6683','#4f7a8c','#5a6f8f','#3e5f6e','#7a8fa3'];
const FLAT=['#9a6b52','#7b6f66','#b08d6e','#8f5f4a','#a07c64'],HOUSE=['#b5553a','#9c4a35','#c46a45','#6f6a74','#8a5c3c','#a8603f'];
function fillR(x0,y0,x1,y1,t){for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)map[ti(x,y)]=t;}
function addBld(x0,y0,x1,y1,h,st,roof,wall,o,rg){
  const b=Object.assign({id:blds.length,x0:x0*T,y0:y0*T,x1:x1*T,y1:y1*T,cx:(x0+x1)*T/2,cy:(y0+y1)*T/2,h:Math.round(h),st,roof,wall:wall||shade(roof,-.35),deco:[]},o||{});
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=ti(x,y);map[i]=BL;tB[i]=b.id;}
  if(rg)makeDeco(b,rg);blds.push(b);return b;}
function makeDeco(b,rg){const w=b.x1-b.x0,h=b.y1-b.y0,d=Math.max(0,distAt(b.cx,b.cy));
  if(b.st==='house'){if(rg()<.7)b.deco.push({t:'chim',x:b.x0+10+rg()*(w-30),y:b.y0+8+rg()*(h-26)});return;}
  if(b.st==='cont'||b.st==='faro')return;
  if(b.st==='ware'){const vert=h>w,n=Math.max(1,Math.floor((vert?h:w)/90));for(let k=0;k<n;k++){const t=(k+.5)/n;b.deco.push(vert?{t:'sky',x:b.x0+w*.3,y:b.y0+h*t-10,w:w*.4,h:20}:{t:'sky',x:b.x0+w*t-10,y:b.y0+h*.3,w:20,h:h*.4});}
    if(rg()<.3)b.deco.push({t:'sol',x:b.x0+12,y:b.y0+12,w:Math.min(90,w-24),h:Math.min(50,h-24)});return;}
  const big=w>=190&&h>=190;
  if(b.st==='tower'){const r=rg();if(big&&r<.35)b.deco.push({t:'heli',x:b.cx,y:b.cy,r:Math.min(w,h)*.3});
    else if(big&&r<.55)b.deco.push({t:'rpool',x:b.x0+w*.22,y:b.y0+h*.25,w:w*.5,h:h*.3});
    else if(r<.7)b.deco.push({t:'gar',x:b.x0+w*.15,y:b.y0+h*.18,w:w*.45,h:h*.4});
    else b.deco.push({t:'box',x:b.x0+w*(.2+rg()*.2),y:b.y0+h*(.2+rg()*.2),w:w*.35,h:h*.3});
    if(b.h>230)b.deco.push({t:'avi',x:b.x1-14,y:b.y0+14},{t:'avi',x:b.x0+14,y:b.y1-14});}
  if((b.st==='office'||b.st==='flat'||b.st==='tower')&&rg()<(d===1?.4:.16)&&w>=120){const sw=Math.min(w-30,150);b.deco.push({t:'sign',x:b.cx-sw/2,y:b.y1-46,w:sw,h:28,txt:pickr(rg,NEON),col:pickr(rg,['#ff3d7f','#4aa8ff','#5ee38a','#ffd23f','#ff7a1a','#c77dff'])});}
  if((b.st==='flat'||b.st==='office')&&rg()<.25)b.deco.push({t:'sol',x:b.x0+12,y:b.y0+12,w:Math.min(80,w*.45),h:Math.min(56,h*.35)});
  if(rg()<.3)b.deco.push({t:'ant',x:b.x1-22,y:b.y0+22});
  const n=Math.min(5,Math.floor(w*h/11000)+1);
  for(let k=0;k<n;k++){const r=rg();const dw=12+rg()*12,dh=10+rg()*10;let x=b.x0+10+rg()*(w-20-dw),y=b.y0+10+rg()*(h-20-dh);
    if(b.st==='special'&&Math.abs(x+dw/2-b.cx)<w*.3&&Math.abs(y+dh/2-b.cy)<h*.3)continue;
    if(b.deco.some(q=>q.w&&x<q.x+q.w&&x+dw>q.x&&y<q.y+q.h&&y+dh>q.y))continue;
    b.deco.push(r<.6?{t:'ac',x,y,w:dw,h:dh}:r<.85?{t:'vent',x:x+dw/2,y:y+dh/2,r:5+rg()*4}:{t:'tank',x:x+dw/2,y:y+dh/2,r:9+rg()*5});}}
/* oggetti solidi rotondi (fontane, pompe di benzina, cumuli di rottami): indice per casella */
const solids=[],SOLT=new Map();
function addSolid(k,x,y,r,o){const s=Object.assign({id:solids.length,k,x,y,r,off:false},o||{});solids.push(s);
  for(let ty=Math.floor((y-r)/T);ty<=Math.floor((y+r)/T);ty++)for(let tx=Math.floor((x-r)/T);tx<=Math.floor((x+r)/T);tx++){if(!inMap(tx,ty))continue;const i=ti(tx,ty);let l=SOLT.get(i);if(!l){l=[];SOLT.set(i,l);}l.push(s.id);}
  if(k==='pump')GASP.push(s);return s;}
function addTree(x,y,rg,v,r){const i=ti(x,y);map[i]=TR;tTr[i]=trees.length;trees.push({tx:x,ty:y,x:(x+.5)*T+(rg()-.5)*14,y:(y+.5)*T+(rg()-.5)*14,r:r||24+rg()*9,v:v==null?Math.floor(rg()*3):v});}
function split(x0,y0,x1,y1,mx,rg,out){const w=x1-x0,h=y1-y0;if((w<=mx&&h<=mx)||(w<6&&h<6)){out.push([x0,y0,x1,y1]);return;}
  if(w>=h){const s=x0+3+Math.floor(rg()*(w-5));split(x0,y0,s,y1,mx,rg,out);split(s,y0,x1,y1,mx,rg,out);}
  else{const s=y0+3+Math.floor(rg()*(h-5));split(x0,y0,x1,s,mx,rg,out);split(x0,s,x1,y1,mx,rg,out);}}
function parking(x0,y0,x1,y1){fillR(x0,y0,x1,y1,PK);
  for(let x=x0;x<x1;x++){tS[ti(x,y0)]=1;slots.push({x:(x+.5)*T,y:(y0+.5)*T,a:Math.PI/2,st:0,car:null});
    if(y1-y0>=2){tS[ti(x,y1-1)]=2;slots.push({x:(x+.5)*T,y:(y1-.5)*T,a:-Math.PI/2,st:0,car:null});}}}
function park(x0,y0,x1,y1,rg,dens){fillR(x0,y0,x1,y1,G);const w=x1-x0,h=y1-y0,mx=x0+(w>>1),my=y0+(h>>1);
  if(w>=5&&h>=5){for(let x=x0;x<x1;x++)map[ti(x,my)]=PZ;for(let y=y0;y<y1;y++)map[ti(mx,y)]=PZ;}
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(map[ti(x,y)]===G&&rg()<dens)addTree(x,y,rg);}
function leaf(st,x0,y0,x1,y1,rg){const w=x1-x0,h=y1-y0,r=rg();
  if(st===0){
    if(w*h>=16&&r<.36)addBld(x0,y0,x1,y1,44+rg()*26,'ware',pickr(rg,ROOF_P),'#6b6259',null,rg);
    else if(r<.55&&h>=3){fillR(x0,y0,x1,y1,DK);for(let x=x0;x+1<=x1;x+=2)for(let y=y0;y+2<=y1;y+=3)if(rg()<.8){const c=pickr(rg,CONT);addBld(x,y,x+1,y+2,rg()<.35?58:30,'cont',c,shade(c,-.3));}}
    else if(r<.78)addBld(x0,y0,x1,y1,80+rg()*55,'flat',pickr(rg,FLAT),'#7a4f3e',null,rg);
    else if(r<.92&&h>=2)parking(x0,y0,x1,y1);else fillR(x0,y0,x1,y1,DK);
  }else if(st===1){
    if(r<.6){if(w>=4&&h>=4&&rg()<.45){fillR(x0,y0,x1,y1,PZ);addTree(x0,y0,rg);addTree(x1-1,y1-1,rg);if(rg()<.5){addTree(x1-1,y0,rg);addTree(x0,y1-1,rg);}addBld(x0+1,y0+1,x1-1,y1-1,170+rg()*170,'tower',pickr(rg,TOWR),pickr(rg,GLASS),null,rg);}
      else addBld(x0,y0,x1,y1,140+rg()*150,'tower',pickr(rg,TOWR),pickr(rg,GLASS),null,rg);}
    else if(r<.8)addBld(x0,y0,x1,y1,90+rg()*60,'office',pickr(rg,FLAT),'#6e5a4e',null,rg);
    else if(r<.9){fillR(x0,y0,x1,y1,PZ);if(w>=3&&h>=3){addTree(x0,y0,rg);addTree(x1-1,y1-1,rg);}}
    else if(r<.96&&h>=2)parking(x0,y0,x1,y1);else park(x0,y0,x1,y1,rg,.35);
  }else if(st===3){ // zona industriale
    if(w*h>=20&&r<.4){const b=addBld(x0,y0,x1,y1,56+rg()*30,'ware',pickr(rg,['#8a8f96','#7d6b5a','#5f6b5e','#9a7a5a']),'#5d5650',{fact:1},rg);b.deco.push({t:'stack',x:b.x0+20+rg()*(b.x1-b.x0-40),y:b.y0+20+rg()*(b.y1-b.y0-40),r:12});}
    else if(r<.52&&w>=2&&h>=2){fillR(x0,y0,x1,y1,DT);for(let x=x0;x+1<x1;x+=2)for(let y=y0;y+1<y1;y+=2)if(rg()<.7)addBld(x,y,x+2,y+2,90+rg()*50,'silo','#c9ced4','#9aa0a6',{round:1});}
    else if(r<.7){fillR(x0,y0,x1,y1,DK);for(let x=x0;x+1<=x1;x+=2)for(let y=y0;y+2<=y1;y+=3)if(rg()<.6){const c=pickr(rg,CONT);addBld(x,y,x+1,y+2,rg()<.35?58:30,'cont',c,shade(c,-.3));}}
    else if(r<.85&&h>=2)parking(x0,y0,x1,y1);else fillR(x0,y0,x1,y1,DT);
  }else if(st===4){ // borgo nuovo: palazzi, negozi, ristoranti
    if(r<.55)addBld(x0,y0,x1,y1,85+rg()*60,'flat',pickr(rg,['#c9a27c','#b98c6a','#d8c2a0','#a8b3a0','#c7b1c9']),'#9a7a62',{shopFront:1},rg);
    else if(r<.72)addBld(x0,y0,x1,y1,44+rg()*20,'office',pickr(rg,['#e9e4da','#d6453a','#2f7fbf','#3fa35a']),'#8a8f96',{shopFront:1},rg);
    else if(r<.86&&h>=2)parking(x0,y0,x1,y1);else park(x0,y0,x1,y1,rg,.3);
  }else if(st===5){ // resort e marina
    if(r<.45)addBld(x0,y0,x1,y1,110+rg()*120,'tower','#f4f1ea','#c9e3ef',{hotel:1},rg);
    else if(r<.7){fillR(x0,y0,x1,y1,G);const hw=Math.min(4,w-1),hh=Math.min(3,h-1);addBld(x0,y0,x0+hw,y0+hh,40,'house',pickr(rg,HOUSE),'#e6d8c3',null,rg);
      for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(map[ti(x,y)]===G&&rg()<.3)addTree(x,y,rg);}
    else if(r<.85&&h>=2)parking(x0,y0,x1,y1);else park(x0,y0,x1,y1,rg,.3);
  }else if(st===6){ // paese: palazzine basse con i negozi sotto, case con l'orto
    if(r<.5)addBld(x0,y0,x1,y1,48+rg()*36,'flat',pickr(rg,['#d9a066','#c97b4a','#e3c08a','#b5654a','#e8d5b0','#c98f6b','#d4b483','#bf8d65']),pickr(rg,['#e8cfa8','#d9b38a','#c99a70']),{shopFront:1},rg);
    else if(r<.76&&w>=3&&h>=3){fillR(x0,y0,x1,y1,G);const hw=Math.min(3,w-1),hh=Math.min(3,h-1);addBld(x0,y0,x0+hw,y0+hh,34+rg()*12,'house',pickr(rg,['#a3523a','#b5653a','#9c5a3c','#8f4a35']),pickr(rg,['#efe0c0','#e3c08a','#f2d9b0']),null,rg);
      for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(map[ti(x,y)]===G){if(rg()<.25)addTree(x,y,rg,rg()<.4?7:undefined,18+rg()*6);else if(rg()<.5){map[ti(x,y)]=FL;tv[ti(x,y)]=1|(rg()<.5?8:0);}}}
    else if(r<.86&&h>=2)parking(x0,y0,x1,y1);else{fillR(x0,y0,x1,y1,PZ);addTree(x0,y0,rg,7,18);}
  }else if(st===7){ // paese di montagna: chalet in legno, alberghi, pini
    if(r<.42){fillR(x0,y0,x1,y1,G);const hw=Math.min(4,w),hh=Math.min(3,h);const b=addBld(x0,y0,x0+hw,y0+hh,40+rg()*16,'house',pickr(rg,['#4a3328','#5a3a2a','#3e2c24','#6b4a32']),pickr(rg,['#c9a87a','#b08a5a','#d8c0a0']),{chalet:1},rg);b.deco.push({t:'snow'});
      for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(map[ti(x,y)]===G&&rg()<.35)addTree(x,y,rg,6,18+rg()*6);}
    else if(r<.68)addBld(x0,y0,x1,y1,60+rg()*40,'flat',pickr(rg,['#6b4a32','#8a5a3a','#e8d5b0','#c9a87a']),'#5a3a2a',{shopFront:1,alp:1},rg).deco.push({t:'snow'});
    else if(r<.82&&h>=2)parking(x0,y0,x1,y1);else{fillR(x0,y0,x1,y1,PZ);addTree(x0,y0,rg,6,20);}
  }else if(st===8){ // paese di mare: case pastello, alberghi, gelaterie, palme
    if(r<.45)addBld(x0,y0,x1,y1,50+rg()*40,'flat',pickr(rg,['#f2c4b0','#bfe3e0','#f6e3a1','#d7c4f0','#f4f1ea','#ffd0a1','#c8e6c9']),'#f4f1ea',{shopFront:1},rg);
    else if(r<.62)addBld(x0,y0,x1,y1,90+rg()*60,'tower','#f4f1ea',pickr(rg,['#c9e3ef','#bfe3e0','#e0f0f8']),{hotel:1},rg);
    else if(r<.8&&h>=2)parking(x0,y0,x1,y1);else{fillR(x0,y0,x1,y1,PZ);for(let y=y0;y<y1;y+=2)for(let x=x0;x<x1;x+=2)if(rg()<.5)addTree(x,y,rg,5,22);}
  }else{
    if(r<.74&&w>=3&&h>=3){fillR(x0,y0,x1,y1,G);const hw=Math.min(3,w-1),hh=Math.min(3,h-1),hx=x0+Math.floor(rg()*(w-hw+1)),hy=y0+Math.floor(rg()*(h-hh+1));
      addBld(hx,hy,hx+hw,hy+hh,30+rg()*16,'house',pickr(rg,HOUSE),'#e6d8c3',null,rg);
      if(rg()<.4)for(let k=0;k<8;k++){const px=x0+Math.floor(rg()*(w-1)),py=y0+Math.floor(rg()*h);if(map[ti(px,py)]===G&&map[ti(px+1,py)]===G){map[ti(px,py)]=PO;map[ti(px+1,py)]=PO;break;}}
      for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(map[ti(x,y)]===G&&rg()<.28)addTree(x,y,rg);}
    else if(r<.94)park(x0,y0,x1,y1,rg,.33);else fillR(x0,y0,x1,y1,PZ);
  }}
function fillSite(s,x0,y0,x1,y1,rg){
  const pos={x:(x0+x1)/2*T,y:(y1-1)*T};
  if(s.k==='park'){park(x0,y0,x1,y1,rg,.3);if(s.pond){fillR(x0+2,y0+2,x1-2,y1-4,WA);for(let x=x0+2;x<x1-2;x++){map[ti(x,y1-4)]=PZ;}}fillR(x0,y1-2,x1,y1,PZ);}
  else if(s.k==='plaza'){fillR(x0,y0,x1,y1,PZ);addTree(x0,y0,rg);addTree(x1-1,y0,rg);addTree(x0,y1-1,rg);addTree(x1-1,y1-1,rg);pos.y=(y1-1)*T;
    addSolid('fount',(x0+x1)/2*T,(y0+y1-2)/2*T,52,{});}
  else if(s.k==='scrap'){fillR(x0,y0,x1,y1,DT);addBld(x0,y0,x0+3,y0+3,64,'crusher','#e9b22b','#6b5a2a');fillR(x1-5,y1-2,x1,y1,PD);pos.x=(x1-2.5)*T;
    for(let k=0;k<5;k++){const px=x0+3.6+k*1.05+rg()*.3,py=y0+.8+rg()*1.4;addSolid('wreck',px*T,py*T,22,{a:rg()*TAU,n:1+Math.floor(rg()*3),col:pickr(rg,['#5d4a3a','#4a5560','#6b3b30','#3e4a3a'])});}}
  else if(s.k==='cathedral'){fillR(x0,y0,x1,y1,PZ);const cx=Math.floor((x0+x1)/2),g={id:s.key};
    addBld(cx-1,y0+1,cx+2,y1-1,110,'church','#b5553a','#d9c7a8',{grp:g,ridge:'v'});
    addBld(x0,y0+3,x1,y0+5,110,'church','#b5553a','#d9c7a8',{grp:g,ridge:'h'});
    addBld(cx-1,y0+3,cx+2,y0+5,180,'dome','#6f9688','#d9c7a8',{grp:g,round:1});
    addBld(x0,y0+1,x0+1,y0+2,250,'bell','#a14a33','#d9c7a8',{grp:g});pos.y=(y1-.5)*T;}
  else if(s.k==='market'){fillR(x0,y0,x1,y1,PZ);const AW=[['#e94e3c','#fff3e6'],['#2f7fbf','#fff3e6'],['#3fa35a','#fff3e6'],['#f2c230','#7a4a20'],['#c2456b','#fff3e6']];
    for(let x=x0;x<x1;x+=2)for(let y=y0+1;y<y1-1;y+=2)if(rg()<.88){const a=pickr(rg,AW);addBld(x,y,x+1,y+1,24,'stall',a[0],'#7a5a3a',{aw:a[1]});}}
  else if(s.k==='build'){fillR(x0,y0,x1,y1,DT);addBld(x0+1,y0+1,x1-1,y1-3,150,'frame','#9aa0a6','#8a8f96');
    OVL.push({t:'tcrane',x:(x1-.5)*T,y:(y1-1.5)*T,h:380,len:330,a:rg()*TAU,sp:.12});
    for(let k=0;k<3;k++)addSolid('pile',(x0+1+k*1.6)*T,(y1-1.3)*T,16,{col:pickr(rg,['#c9b37a','#8a6a49','#9aa0a6'])});}
  else if(s.k==='gas'){const gy=Math.max(y0,y1-9);if(gy>y0)park(x0,y0,x1,gy,rg,.3);fillR(x0,gy,x1,y1,PD);
    addBld(x0,gy,x0+2,gy+2,42,'special','#2f9e8f','#c9ced4',{lab:'BAR',icon:'gas'},rg);
    const cx=(x0+x1+1)/2,cy=gy+(y1-gy)/2;OVL.push({t:'canopy',x0:(cx-2.3)*T,x1:(cx+2.3)*T,y0:(cy-1.2)*T,y1:(cy+1.2)*T,col:'#e23b3b'});
    for(const dx of[-1.2,0,1.2]){addSolid('pump',(cx+dx)*T,cy*T,10,{hp:30});}pos.x=cx*T;pos.y=(y1-.5)*T;}
  else if(s.k==='stadium'){fillR(x0,y0,x1,y1,PZ);addBld(x0+1,y0+1,x1-1,y1-1,72,'stadium','#8c8f96','#7a7f88');
    for(const[fx,fy]of[[x0+1,y0+1],[x1-1,y0+1],[x0+1,y1-1],[x1-1,y1-1]])OVL.push({t:'flood',x:fx*T,y:fy*T,h:200});}
  else if(s.k==='vine'){fillR(x0,y0,x1,y1,VN);const hx=rg()<.5?x0:x1-3,hy=y0+1;fillR(hx-0,hy-1,hx+3,hy+4,G);addBld(hx,hy,hx+3,hy+3,40,'house','#b5553a','#e6d8c3');
    for(let k=0;k<4;k++){const tx=hx+Math.floor(rg()*3),ty=hy+3;if(map[ti(tx,ty)]===G)addTree(tx,ty,rg);}}
  else if(s.k==='factory'){fillR(x0,y0,x1,y1,DT);const b=addBld(x0,y0,x1,y1-3,s.h,'ware',s.roof,'#5d5650',{fact:1,lab:s.lab,site:s.key},rg);
    b.deco.push({t:'stack',x:b.x0+40,y:b.y0+40,r:16},{t:'stack',x:b.x1-40,y:b.y0+40,r:16});fillR(x0,y1-3,x1,y1,PD);}
  else if(s.k==='super'||s.k==='cinema'){const top=Math.max(y0,y1-2-7);fillR(x0,y0,x1,y1,PK);fillR(x0,y1-2,x1,y1,PD);
    addBld(x0,top,x1,y1-2,s.h,'special',s.roof,'#c9ced4',{lab:s.lab,icon:s.k,site:s.key},rg);}
  else if(s.k==='airport'){fillR(x0,y0,x1,y1,PK);const rx=x0+17;fillR(rx,y0+2,rx+4,y1-2,PK);
    APT.push({x0:rx*T,x1:(rx+4)*T,y0:(y0+2)*T,y1:(y1-2)*T});
    addBld(x0,y0+14,x0+6,y0+30,70,'special','#e9e4da','#9aa0a6',{lab:'AEROPORTO',icon:'plane',site:s.key},rg);
    addBld(x0+7,y0+8,x0+8,y0+9,230,'tower','#3f6683','#4f7a8c',null,rg);
    for(let k=0;k<3;k++)addBld(x1-7,y0+4+k*12,x1-1,y0+12+k*12,60,'ware','#8a9096','#6b7078',null,rg);
    for(const[px,py,a]of[[x0+10,y0+16,0],[x0+10,y0+24,0],[x0+13,y0+38,Math.PI/2]]){OVL.push({t:'plane',x:px*T,y:py*T,a,s:1});for(let k=-1;k<=1;k++)addSolid('planeb',px*T+Math.cos(a)*k*70,py*T+Math.sin(a)*k*70,24,{});}
    pos.x=(x0+6.5)*T;pos.y=(y0+22)*T;}
  else if(s.k==='marina'){fillR(x0,y0,x1,y1,PZ);for(let k=0;k<4;k++){const bx=x0+2+k*8;addBld(bx,y0+2,bx+5,y0+6,50,'flat',pickr(rg,['#e9e4da','#2f7fbf','#f2c230','#d6453a']),'#c9ced4',{shopFront:1},rg);}
    for(let y=y0+9;y<y1-1;y+=3)for(let x=x0+2;x<x1-2;x+=6)addTree(x,y,rg);
    for(let k=0;k<6;k++)OVL.push({t:'boat',x:(141.6+(k%2)*1.1)*T,y:(y0+1+k*3)*T,a:Math.PI/2,col:pickr(rg,['#f4f1ea','#2f7fbf','#e9e4da','#d6453a'])});}
  else if(s.k==='containers'){fillR(x0,y0,x1,y1,DK);for(let x=x0;x+1<=x1;x+=2)for(let y=y0;y+2<=y1-3;y+=3){const c=pickr(rg,CONT);addBld(x,y,x+1,y+2,rg()<.4?58:30,'cont',c,shade(c,-.3));}fillR(x0,y1-2,x1,y1,PD);}
  else{const top=Math.max(y0,y1-2-7);if(top>y0){park(x0,y0,x1,top,rg,.35);}
    fillR(x0,y1-2,x1,y1,PD);
    addBld(x0,top,x1,y1-2,s.h,'special',s.roof,s.k==='hospital'?'#c9ced4':null,{lab:s.lab,icon:s.k,site:s.key},rg);}
  SITES[s.key]=Object.assign({key:s.key,n:s.n,k:s.k,d:s.d,r:60},pos);}
function randTile(d,types,rg,tries){const D=DIST[d];for(let k=0;k<(tries||400);k++){const x=D.x0+Math.floor(rg()*(D.x1-D.x0)),y=D.y0+Math.floor(rg()*(D.y1-D.y0));if(types.includes(map[ti(x,y)]))return{x,y};}return null;}
function gridDistrict(D,d){
    for(let y=D.y0;y<D.y1;y++)for(let x=D.x0;x<D.x1;x++){const i=ti(x,y);map[i]=SW;tdis[i]=d;}
    const ylo=D.HY[0],yhi=D.HY[D.HY.length-1]+2,xlo=D.VX[0],xhi=D.VX[D.VX.length-1]+2;
    for(const vx of D.VX){const k=VR.length;VR.push({x:vx,y0:ylo,y1:yhi,d});for(let y=ylo;y<yhi;y++)for(let x=vx;x<vx+2;x++){const i=ti(x,y);map[i]=RD;tV[i]=k;}}
    for(const hy of D.HY){const k=HR.length;HR.push({y:hy,x0:xlo,x1:xhi,d});for(let x=xlo;x<xhi;x++)for(let y=hy;y<hy+2;y++){const i=ti(x,y);map[i]=RD;tH[i]=k;}}}
function blocksDistrict(D,d){
    for(let i=0;i<D.VX.length-1;i++)for(let j=0;j<D.HY.length-1;j++){
      const x0=D.VX[i]+3,x1=D.VX[i+1]-1,y0=D.HY[j]+3,y1=D.HY[j+1]-1;
      const rg=mulberry(1000+d*7919+i*131+j*17);
      const s=SITEDEF.find(s=>s.d===d&&s.i===i&&s.j===j);
      if(s){fillSite(s,x0,y0,x1,y1,rg);continue;}
      const ts=typeof TOWNSITE!=='undefined'&&TOWNSITE.find(s=>s.d===d&&s.i===i&&s.j===j);
      if(ts){townSite(ts,x0,y0,x1,y1,rg,D);continue;}
      const out=[];split(x0,y0,x1,y1,[6,5,5,7,5,6,5,4,5][D.st],rg,out);
      for(const l of out)leaf(D.st,l[0],l[1],l[2],l[3],rg);}}
function genWorld(){
  DIST.forEach((D,d)=>{if(D.ext||D.town)return;gridDistrict(D,d);});
  for(const b of [{y:31,xa:46,xb:51},{y:70,xa:46,xb:51},{y:44,xa:93,xb:98},{y:83,xa:93,xb:98},{y:139,xa:46,xb:51},{y:178,xa:46,xb:51},{y:204,xa:46,xb:51},{y:113,xa:93,xb:98},{y:213,xa:93,xb:98},{y:113,xa:46,xb:51}]){
    const k=HR.length;HR.push({y:b.y,x0:b.xa,x1:b.xb+1,d:-1});b.bx=Math.floor((b.xa+b.xb+1)/2);b.need=0;
    for(let x=b.xa;x<=b.xb;x++)for(let y=b.y;y<b.y+2;y++){const i=ti(x,y);map[i]=RD;tH[i]=k;tBr[i]=BR.length;}
    BR.push(b);}
  for(const vx of[18,31,62,81,99,137]){const k=VR.length;VR.push({x:vx,y0:107,y1:113,d:-1});
    for(let y=107;y<113;y++)for(let x=vx;x<vx+2;x++){const i=ti(x,y);map[i]=RD;tV[i]=k;tBr[i]=BR.length;}
    BR.push({vert:1,x:vx,ya:107,yb:112,bx:-1,need:0});}
  // moli sul mare: il faro a ovest, il Molo Nord in alto
  fillR(0,22,4,26,DK);fillR(0,62,4,66,DK);fillR(36,0,40,4,DK);
  for(let y=22;y<26;y++)for(let x=0;x<4;x++)tdis[ti(x,y)]=0;for(let y=62;y<66;y++)for(let x=0;x<4;x++)tdis[ti(x,y)]=0;for(let y=0;y<4;y++)for(let x=36;x<40;x++)tdis[ti(x,y)]=0;
  addBld(0,23,2,25,150,'faro','#e8e2d8','#d9d2c6');
  SITES.faro={key:'faro',n:'il Faro',k:'pier',d:0,r:64,x:3*T,y:24*T};
  SITES.molonord={key:'molonord',n:'il Molo Nord',k:'pier',d:0,r:70,x:38*T,y:2*T};
  DIST.forEach((D,d)=>{if(D.ext||D.town)return;blocksDistrict(D,d);});
  genLand();
  // oggetti da raccogliere (sempre negli stessi posti)
  const rg=mulberry(4242);
  for(let d=0;d<DIST.length;d++){
    for(let k=0;k<(d<6?8:5);k++){const p=randTile(d,DIST[d].ext?[G,DT,SD,PZ,FL]:[SW,DK,PZ],rg);if(p)pickups.push({kind:'case',id:'c'+d+'_'+k,x:(p.x+.5)*T,y:(p.y+.5)*T,d});}
    for(let k=0;k<(d<6?6:3);k++){const p=randTile(d,DIST[d].ext?[DT,SD,PZ,G]:[SW],rg);if(p)pickups.push({kind:'cash',amt:[150,250,400,200,250,350][d]||300,x:(p.x+.5)*T,y:(p.y+.5)*T,d});}
    const o=SITES['osp'+d],po=SITES['pol'+d];
    if(o)pickups.push({kind:'health',x:o.x-T*1.4,y:o.y,d});if(po)pickups.push({kind:'armor',x:po.x+T*1.4,y:po.y,d});
    const w=d<6&&randTile(d,[SW],rg);if(w)pickups.push({kind:d===0?'pistola':'mitra',x:(w.x+.5)*T,y:(w.y+.5)*T,d});
    const w2=randTile(d,[SW,DK],rg);if(w2)pickups.push({kind:'pistola',x:(w2.x+.5)*T,y:(w2.y+.5)*T,d});}
  for(let y=Y0+2;y<Y1-2;y++)for(let x=140;x<142;x++){const i=ti(x,y);map[i]=SD;tdis[i]=2;}
  genExtras();genWeaponPickups(rg);
  pickups.forEach((p,i)=>{p.i=i;p.t=0;});
  // alberi coperti da altro (laghetto, piazzole): via
  const keep=trees.filter(t=>map[ti(t.tx,t.ty)]===TR);trees.length=0;tTr.fill(-1);
  for(const t of keep){tTr[ti(t.tx,t.ty)]=trees.length;trees.push(t);}
  for(let i=0;i<NTILE;i++)if(map[i]===TR&&tTr[i]<0)map[i]=G;
  uniqueLook();buildIndex();renderMini();genInteriors();genLife();genVehicles();
}
/* indice spaziale per pezzi (8x8 caselle): edifici (con l'ombra) e alberi */
const CXN=MW/CS,CYN=MH/CS,bldIdx=[],treeIdx=[];
function buildIndex(){for(let i=0;i<CXN*CYN;i++){bldIdx.push([]);treeIdx.push([]);}
  for(const b of blds){const sx=b.h*.16+8,sy=b.h*.22+8;const cx0=Math.floor(b.x0/CW),cx1=Math.floor((b.x1+sx)/CW),cy0=Math.floor(b.y0/CW),cy1=Math.floor((b.y1+sy)/CW);
    for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++)if(cx>=0&&cy>=0&&cx<CXN&&cy<CYN)bldIdx[cy*CXN+cx].push(b.id);}
  trees.forEach((t,i)=>{const cx=Math.floor(t.x/CW),cy=Math.floor(t.y/CW);treeIdx[cy*CXN+cx].push(i);});}
/* mappa in miniatura: un pixel per casella (radar e mappa completa) */
const mini=document.createElement('canvas');mini.width=MW;mini.height=MH;
const MINIC={[FL]:'#b8a24a',[RK]:'#7d7b78',[NV]:'#e4ebf2',[DT]:'#7a6248',[SD]:'#d9c28a',[VN]:'#556b2f',[G]:'#3e6b33',[RD]:'#55545c',[SW]:'#857d73',[WA]:'#1d4864',[PK]:'#4f4e55',[PZ]:'#8a6e55',[DK]:'#6b665f',[TR]:'#2c5427',[PD]:'#9a8a5c',[PO]:'#3aa7c4'};
function renderMini(){const g=mini.getContext('2d'),im=g.createImageData(MW,MH);
  for(let i=0;i<NTILE;i++){const t=map[i];let c=t===FL?CROPMINI[tv[i]&7]:MINIC[t];if(t===BL){const b=blds[tB[i]];c=b.st==='special'?b.roof:shade(b.roof,-.45);}
    if(t!==BL&&t!==WA&&t!==RD&&th[i]>40){const v=c[0]==='#'?hexRgb(c):c.match(/\d+/g).map(Number),k=Math.min(.35,(th[i]-40)/500);c=`rgb(${v[0]*(1-k)+235*k|0},${v[1]*(1-k)+238*k|0},${v[2]*(1-k)+245*k|0})`;}
    if(map[i]===RD&&tBr[i]>=0&&tdis[i]===255)c='#6d6c74';if(tRd[i])c=tRd[i]===2?'#8a8a92':'#6a6970';
    const v=c[0]==='#'?hexRgb(c):c.match(/\d+/g).map(Number);im.data[i*4]=v[0];im.data[i*4+1]=v[1];im.data[i*4+2]=v[2];im.data[i*4+3]=255;}
  g.putImageData(im,0,0);}
