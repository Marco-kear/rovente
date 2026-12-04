/* ---------------- INTERNI DEGLI EDIFICI: si entra a piedi dalle porte ---------------- */
const INTS=[],tInt=new Int16Array(NTILE).fill(-1),DOORS=[];
const NOENT={cont:1,crusher:1,faro:1,stall:1,silo:1};
const NAMES={bar:['Bar Aurora','Caffè del Molo','Bar Sport','Caffè Lampo','Bar Zenit','Caffè Centrale'],
  risto:['Trattoria del Faro','Pizzeria La Brace','Osteria dei Gabbiani','Ristorante Il Gambero','Trattoria Nonna Rosa','Pizzeria Forno Caldo'],
  super:['Market Fiordaliso','Alimentari Sole','Minimarket Arcobaleno','Market Primavera'],
  negozio:['Moda Rovente','Elettronica Volt','Ferramenta Bullone','Libreria Pagina','Fiori Petalo','Scarpe Passo','Giocattoli Trottola'],
  palestra:['Palestra Titano','Palestra Fenice'],uffici:['Uffici','Agenzia Orizzonte','Studio Associato','Assicurazioni Scudo'],hotel:['Hotel Aurora','Grand Hotel Marina','Hotel Belvedere'],
  casa:['Appartamenti'],magazzino:['Magazzino'],fabbrica:['Fonderia'],cinema:['Cinema Astra'],chiesa:['Il Duomo'],stadio:['Lo Stadio'],cantiere:['Cantiere'],terminal:['Aeroporto']};
const USE_LAB={bar:'BAR',risto:'RISTORANTE',super:'SUPERMERCATO',negozio:'NEGOZIO',palestra:'PALESTRA',uffici:'UFFICI',hotel:'HOTEL',casa:'',magazzino:'MAGAZZINO',fabbrica:'FABBRICA',cinema:'CINEMA',chiesa:'',stadio:'STADIO',
  ospedale:'OSPEDALE',polizia:'POLIZIA',armeria:'ARMERIA',banca:'BANCA',officina:'OFFICINA',villa:'',cantiere:'',terminal:'PARTENZE'};
const SHOPUSE={bar:1,risto:1,super:1,negozio:1,palestra:1,banca:1,cinema:1,hotel:1,uffici:1,ospedale:1,terminal:1};
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function wpick(rg,list){let t=0;for(const[,w]of list)t+=w;let r=rg()*t;for(const[v,w]of list){r-=w;if(r<=0)return v;}return list[0][0];}
function useOf(b,rg){const d=Math.max(0,distAt(b.cx,b.cy));
  if(b.st==='special'){const k=b.icon,site=b.site;if(site==='volpe')return'bar';if(site==='nina')return'officina';if(site==='dott')return'villa';if(site==='mag0')return'magazzino';
    return{hospital:'ospedale',police:'polizia',paint:'officina',gun:'armeria',bank:'banca',garage:'officina',taxi:'uffici',super:'super',cinema:'cinema',gas:'bar',plane:'terminal'}[k]||'uffici';}
  if(b.st==='ware')return b.fact?'fabbrica':d===4&&rg()<.4?'super':'magazzino';
  if(b.st==='flat')return wpick(rg,b.shopFront?[['casa',20],['bar',20],['negozio',25],['risto',25],['super',10],['palestra',5]]:[['casa',45],['bar',15],['negozio',18],['risto',15],['super',5],['palestra',2]]);
  if(b.st==='office')return wpick(rg,[['uffici',45],['risto',18],['negozio',20],['palestra',10],['bar',7]]);
  if(b.st==='tower')return b.hotel?'hotel':wpick(rg,[['uffici',65],['negozio',15],['risto',12],['hotel',8]]);
  if(b.st==='house')return'casa';if(b.st==='church'||b.st==='dome'||b.st==='bell')return'chiesa';if(b.st==='stadium')return'stadio';if(b.st==='frame')return'cantiere';return'casa';}
function genInteriors(){const rg=mulberry(31337),groups=new Map();
  for(const b of blds){if(NOENT[b.st])continue;const k=b.grp?'g'+b.grp.id:b.id;let I=groups.get(k);if(!I){I={id:INTS.length,bl:[],tiles:[],doors:[],gen:false,occ:[],rob:-1e9};groups.set(k,I);INTS.push(I);}I.bl.push(b);}
  for(const I of INTS){const b0=I.bl[0];I.use=useOf(b0,rg);const sd=b0.site&&SITEDEF.find(s=>s.key===b0.site),sn=sd&&sd.n.replace(/^(la |il |lo |l')/,'');I.name=sn?sn.charAt(0).toUpperCase()+sn.slice(1):pickr(rg,NAMES[I.use]||['Edificio']);
    let x0=1e9,y0=1e9,x1=-1,y1=-1;for(const b of I.bl){b.int=I.id;for(let y=b.y0/T;y<b.y1/T;y++)for(let x=b.x0/T;x<b.x1/T;x++){const i=ti(x,y);if(tInt[i]===-1){tInt[i]=I.id;I.tiles.push(i);}x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1);}}
    I.x0=x0;I.y0=y0;I.x1=x1;I.y1=y1;I.seed=(x0*131+y0*17)|0;
    // porte: lato verso il marciapiede, al centro del lato
    const cand=[];for(const i of I.tiles){const x=i%MW,y=(i/MW)|0;for(let d=0;d<4;d++){const nx=x+D4[d][0],ny=y+D4[d][1];if(!inMap(nx,ny)||tInt[ti(nx,ny)]===I.id)continue;const t=map[ti(nx,ny)];
      if(!(pedWalk(t)||t===G))continue;const sc=(t===SW||t===PD?3:t===PZ?2.4:t===PK?2:1)-(d%2===0?Math.abs(y+.5-(y0+y1)/2):Math.abs(x+.5-(x0+x1)/2))*.25;cand.push({x,y,d,sc});}}
    cand.sort((a,b)=>b.sc-a.sc);const used=new Set();
    for(const c of cand){if(I.doors.length>=(I.tiles.length>=24?2:1))break;if(used.has(c.d))continue;used.add(c.d);
      const ex=(c.x+.5+D4[c.d][0]*.5)*T,ey=(c.y+.5+D4[c.d][1]*.5)*T;const door={I:I.id,tx:c.x,ty:c.y,d:c.d,x:ex,y:ey,ox:ex+D4[c.d][0]*22,oy:ey+D4[c.d][1]*22,ix:ex-D4[c.d][0]*26,iy:ey-D4[c.d][1]*26};I.doors.push(door);DOORS.push(door);}
    // muri perimetrali (con le aperture delle porte)
    I.walls=[];const th=6;
    for(const i of I.tiles){const x=i%MW,y=(i/MW)|0;for(let d=0;d<4;d++){const nx=x+D4[d][0],ny=y+D4[d][1];if(inMap(nx,ny)&&tInt[ti(nx,ny)]===I.id)continue;
      const isDoor=I.doors.some(o=>o.tx===x&&o.ty===y&&o.d===d),X=x*T,Y=y*T;
      const seg=(a,b2)=>{if(d===0)I.walls.push([X+T-th,Y+a,th,b2-a]);else if(d===2)I.walls.push([X,Y+a,th,b2-a]);else if(d===1)I.walls.push([X+a,Y+T-th,b2-a,th]);else I.walls.push([X+a,Y,b2-a,th]);};
      if(isDoor){seg(0,10);seg(54,T);}else seg(0,T);}}}
  for(const I of INTS)I.cols=I.walls.slice();}
function inI(I,x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);return inMap(tx,ty)&&tInt[ti(tx,ty)]===I.id;}
function rectIn(I,x,y,w,h,m){m=m==null?8:m;return inI(I,x-m,y-m)&&inI(I,x+w+m,y-m)&&inI(I,x-m,y+h+m)&&inI(I,x+w+m,y+h+m)&&inI(I,x+w/2,y+h/2);}
/* arredamento per tipo di locale (sempre uguale per lo stesso edificio) */
const FLOOR={bar:['#8a6a49','w'],risto:['#a8835a','w'],super:['#d9d4c6','t'],negozio:['#cfc6b6','t'],palestra:['#4a5560','r'],uffici:['#b9b2a6','c'],hotel:['#7a3040','r'],casa:['#a07850','w'],magazzino:['#8a8f96','c'],fabbrica:['#7a7f88','c'],
  cinema:['#5a2230','r'],chiesa:['#c9bda6','t'],stadio:['#4a9c42','g'],ospedale:['#e3ebe6','t'],polizia:['#9aa3ad','t'],armeria:['#5d5650','c'],banca:['#d6cfc0','t'],officina:['#6b6f76','c'],villa:['#c2a77a','w'],cantiere:['#8a6e4e','c'],terminal:['#d9dde2','t']};
function genInterior(I){if(I.gen)return;I.gen=true;const rg=mulberry(I.seed+77),F=[],S2=[],X0=I.x0*T,Y0=I.y0*T,X1=I.x1*T,Y1=I.y1*T,u=I.use;
  const add=(k,x,y,w,h,col,o)=>{if(!rectIn(I,x,y,w,h,o&&o.m!=null?o.m:8))return null;const f=Object.assign({k,x,y,w,h,col,solid:true},o||{});F.push(f);return f;};
  const circ=(k,x,y,r,col,o)=>{if(!inI(I,x-r-6,y)||!inI(I,x+r+6,y)||!inI(I,x,y-r-6)||!inI(I,x,y+r+6))return null;const f=Object.assign({k,x:x-r,y:y-r,w:r*2,h:r*2,r,col,circle:1,solid:true},o||{});F.push(f);return f;};
  const spot=(x,y,a,kind)=>{if(inI(I,x,y))S2.push({x,y,a,kind,used:null});};
  const door=I.doors[0],dd=door?door.d:1,far=[X0,Y0,X1,Y1];
  // il bancone sta sul lato opposto alla porta
  const back=dd===1?{x:X0+20,y:Y0+40,w:X1-X0-40,h:16,ax:0,ay:1}:dd===3?{x:X0+20,y:Y1-56,w:X1-X0-40,h:16,ax:0,ay:-1}:dd===0?{x:X0+40,y:Y0+20,w:16,h:Y1-Y0-40,ax:1,ay:0}:{x:X1-56,y:Y0+20,w:16,h:Y1-Y0-40,ax:-1,ay:0};
  const counter=(col,len)=>{let c=null;for(let k=0;k<4&&!c;k++){const L=len?Math.min(len,(back.w>back.h?back.w:back.h)):(back.w>back.h?back.w:back.h)*(.7-k*.12);const cx=back.w>back.h?back.x+back.w/2-L/2:back.x,cy=back.w>back.h?back.y:back.y+back.h/2-L/2;
      c=add('counter',cx,cy,back.w>back.h?L:16,back.w>back.h?16:L,col,{m:6});}
    if(c){const sx=c.x+c.w/2-back.ax*22,sy=c.y+c.h/2-back.ay*22;spot(sx,sy,Math.atan2(back.ay,back.ax),'staff');I.cassa={x:c.x+c.w/2+back.ax*26,y:c.y+c.h/2+back.ay*26};}return c;};
  const grid=(step,fn)=>{for(let y=Y0+step;y<Y1-step/2;y+=step)for(let x=X0+step;x<X1-step/2;x+=step)fn(x,y);};
  const nearDoor=(x,y)=>I.doors.some(o=>D2(x,y,o.x,o.y)<70*70);
  if(u==='bar'||u==='risto'||u==='villa'){counter(u==='villa'?'#6b4a3a':'#5a3a22');
    grid(u==='risto'?78:70,(x,y)=>{if(nearDoor(x,y)||(I.cassa&&D2(x,y,I.cassa.x,I.cassa.y)<60*60))return;const t=circ('table',x,y,u==='risto'?15:12,u==='risto'?'#f4f1ea':'#7a5a3a');if(t){for(let k=0;k<(u==='risto'?4:3);k++){const a=k*TAU/(u==='risto'?4:3)+.4;circ('chair',x+Math.cos(a)*25,y+Math.sin(a)*25,6,'#5a3a22',{solid:false});spot(x+Math.cos(a)*25,y+Math.sin(a)*25,a+Math.PI,'seat');}}});
    if(u==='risto'){add('stove',X0+12,Y0+12,40,22,'#8a8f96');}}
  else if(u==='super'||u==='negozio'||u==='armeria'||u==='terminal'){counter(u==='armeria'?'#2a2522':'#d6453a',u==='super'?90:null);
    const sh=u==='super'?['#e94e3c','#f2c230','#3fa35a','#2f7fbf','#ff9a2e','#c2456b']:u==='negozio'?['#c9a0ff','#4aa8ff','#ffd23f','#ff7a6b']:u==='terminal'?['#5d636b']:['#3a3436'];
    const vert=dd%2===1,span=vert?Y1-Y0:X1-X0,len=span-135,st0=dd===3||dd===2?50:85;for(let k=0;k<12;k++){const along=vert?X0+36+k*54:Y0+36+k*54;if(along>(vert?X1-36:Y1-36))break;
      const x=vert?along:X0+st0,y=vert?Y0+st0:along;if(len<36)continue;
      const r=add('shelf',vert?x:x,vert?y:y,vert?16:len,vert?len:16,pickr(rg,sh),{stripes:u==='super'});if(r){spot(vert?x+26:x+len/2,vert?y+len/2:y+26,vert?Math.PI:-Math.PI/2,'shop');}}}
  else if(u==='casa'){const mx=(X0+X1)/2,my=(Y0+Y1)/2,w=X1-X0,h=Y1-Y0;
    if(w>=180&&h>=180){I.cols.push([mx-3,Y0,6,h*.35],[mx-3,Y0+h*.35+50,6,h*.65-50],[X0,my-3,w*.35,6],[X0+w*.35+50,my-3,w*.65-50,6]);I.part=[[mx-3,Y0,6,h*.35],[mx-3,Y0+h*.35+50,6,h*.65-50],[X0,my-3,w*.35,6],[X0+w*.35+50,my-3,w*.65-50,6]];}
    add('bed',X0+16,Y0+16,46,64,'#e9e1cf',{pillow:1});spot(X0+40,Y0+48,0,'bed');add('sofa',X1-90,Y1-40,70,24,'#7a3040');spot(X1-55,Y1-52,-Math.PI/2,'seat');add('tv',X1-80,Y1-120,50,8,'#1a1a1a',{solid:false});
    add('ktable',X0+30,Y1-80,40,40,'#a07850');spot(X0+50,Y1-92,Math.PI/2,'seat');add('kitchen',X1-80,Y0+14,66,20,'#c9ced4');circ('plant',X1-24,Y1-24,9,'#3fa35a');}
  else if(u==='uffici'||u==='hotel'||u==='banca'||u==='polizia'||u==='ospedale'){counter(u==='banca'?'#b89a4a':u==='ospedale'?'#eef1f3':'#5d636b',120);
    if(u==='ospedale')grid(64,(x,y)=>{if(nearDoor(x,y))return;if(add('bed',x-14,y-22,28,44,'#f4f4f4',{pillow:1}))spot(x,y,0,'bed');});
    else if(u==='polizia'){grid(70,(x,y)=>{if(nearDoor(x,y))return;if(add('desk',x-18,y-10,36,20,'#7a6a5a'))spot(x,y+18,-Math.PI/2,'seat');});}
    else if(u==='banca'){circ('vault',X0+44,Y0+44,26,'#9aa0a6');grid(80,(x,y)=>{if(nearDoor(x,y))return;circ('seatw',x,y,8,'#2f7fbf',{solid:false});spot(x,y,0,'seat');});}
    else{grid(64,(x,y)=>{if(nearDoor(x,y)||(I.cassa&&D2(x,y,I.cassa.x,I.cassa.y)<50*50))return;if(u==='hotel'){if(circ('sofa2',x,y,13,'#c9a77a'))spot(x+20,y,Math.PI,'seat');}else if(add('desk',x-18,y-10,36,20,'#c9b9a0',{pc:1}))spot(x,y+18,-Math.PI/2,'seat');});
      circ('lift',X0+24,Y1-24,14,'#8a8f96',{solid:false});}}
  else if(u==='palestra'){grid(64,(x,y)=>{if(nearDoor(x,y))return;if(add('gym',x-16,y-8,32,16,'#2b2b2b'))spot(x,y+16,-Math.PI/2,'shop');});}
  else if(u==='cinema'){add('screen',X0+20,Y0+12,X1-X0-40,8,'#f4f4f4',{solid:false});for(let y=Y0+70;y<Y1-60;y+=34)for(let x=X0+30;x<X1-30;x+=20){if(nearDoor(x,y))continue;circ('cseat',x,y,7,'#a8203a',{solid:false});spot(x,y,-Math.PI/2,'seat');}}
  else if(u==='chiesa'){for(let y=Y0+90;y<Y1-50;y+=40){const r=add('pew',X0+40,y,X1-X0-80,12,'#6b4a3a');if(r){for(let x=X0+50;x<X1-50;x+=40)spot(x,y+20,-Math.PI/2,'seat');}}add('altar',(X0+X1)/2-40,Y0+28,80,24,'#e9e1cf');}
  else if(u==='magazzino'||u==='fabbrica'||u==='officina'||u==='cantiere'){
    if(u==='officina'){add('lift',X0+30,Y0+30,70,40,'#f2c230',{car:1});add('bench',X1-80,Y0+14,66,18,'#5d636b');spot(X0+65,Y0+82,-Math.PI/2,'staff');}
    else grid(u==='fabbrica'?96:80,(x,y)=>{if(nearDoor(x,y))return;if(u==='fabbrica'){if(add('machine',x-26,y-18,52,36,'#c9a227',{stripes:1}))spot(x,y+30,-Math.PI/2,'staff');}else add('rack',x-28,y-8,56,16,'#d6453a',{boxes:1});});}
  else if(u==='stadio'){const m=26;for(const r of[[X0+8,Y0+8,X1-X0-16,m-10],[X0+8,Y1-m+2,X1-X0-16,m-10]])add('stand',...r,'#9a9ea6',{m:2});}
  I.furn=F;I.spots=S2;for(const f of F)if(f.solid)I.cols.push(f.circle?{c:1,x:f.x+f.r,y:f.y+f.r,r:f.r}:[f.x,f.y,f.w,f.h]);}
/* collisioni dei pedoni con muri e mobili */
function collideInt(I,x,y,r,acc){for(const w of I.cols){if(w.c){let dx=x+acc.px-w.x,dy=y+acc.py-w.y,d=Math.hypot(dx,dy),rr2=r+w.r;if(d<rr2&&d>1e-3){dx/=d;dy/=d;const p=rr2-d;acc.px+=dx*p;acc.py+=dy*p;if(p>acc.pen){acc.pen=p;acc.nx=dx;acc.ny=dy;}acc.hit=true;}continue;}
  const cx=x+acc.px,cy=y+acc.py,qx=clamp(cx,w[0],w[0]+w[2]),qy=clamp(cy,w[1],w[1]+w[3]);let dx=cx-qx,dy=cy-qy,d=Math.hypot(dx,dy);if(d>=r)continue;
  if(d<1e-3){const l=cx-w[0],rt=w[0]+w[2]-cx,u=cy-w[1],dn=w[1]+w[3]-cy,m=Math.min(l,rt,u,dn);if(m===l){dx=-1;dy=0;d=-l;}else if(m===rt){dx=1;dy=0;d=-rt;}else if(m===u){dx=0;dy=-1;d=-u;}else{dx=0;dy=1;d=-dn;}}else{dx/=d;dy/=d;}
  const p=r-d;acc.px+=dx*p;acc.py+=dy*p;if(p>acc.pen){acc.pen=p;acc.nx=dx;acc.ny=dy;}acc.hit=true;}}
function intAt(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);if(!inMap(tx,ty))return null;const k=tInt[ti(tx,ty)];return k>=0?INTS[k]:null;}
function pointInIntWall(I,x,y){for(const w of I.cols){if(w.c){if(D2(x,y,w.x,w.y)<w.r*w.r)return true;continue;}if(x>=w[0]&&x<=w[0]+w[2]&&y>=w[1]&&y<=w[1]+w[3])return true;}return false;}
/* disegno: pavimento, muri, mobili del locale in cui ti trovi; insegne e zerbini delle porte */
let curI=null;
function drawDoors(){for(const o of DOORS){if(!inView(o.x,o.y,60))continue;const I=INTS[o.I],ang=o.d*Math.PI/2;ctx.save();ctx.translate(o.x,o.y);ctx.rotate(ang+Math.PI/2);
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-21,-4,42,5);ctx.fillStyle='#2a1d18';ctx.fillRect(-20,-3,40,4);ctx.fillStyle=I.use==='casa'?'#7a4a2a':'#c9e3ef';ctx.fillRect(-18,-2.5,17,2.5);ctx.fillRect(1,-2.5,17,2.5);
  ctx.fillStyle=I.use==='risto'||I.use==='bar'?'#8a2b2b':'#4a4f57';rr(ctx,-15,-15,30,10,2);ctx.fill();ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(-13,-13,26,2);ctx.restore();
  const lab=USE_LAB[I.use];if(lab&&I.bl[0].st!=='special'){const tx=o.ox+D4[o.d][0]*12,ty=o.oy+D4[o.d][1]*12;ctx.font="800 12px 'Barlow Condensed',sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText(I.name).width+10;
    ctx.fillStyle='rgba(20,15,22,.78)';rr(ctx,tx-w/2,ty-8,w,16,4);ctx.fill();ctx.fillStyle=I.use==='risto'?'#ffb27a':I.use==='bar'?'#ffd23f':I.use==='super'?'#5ee38a':'#fff3e6';ctx.fillText(I.name,tx,ty+1);}}}
function drawInterior(I){if(!I.gen)genInterior(I);const fl=FLOOR[I.use]||['#b9b2a6','c'];
  for(const i of I.tiles){const x=(i%MW)*T,y=((i/MW)|0)*T;ctx.fillStyle=fl[0];ctx.fillRect(x,y,T+.5,T+.5);
    if(fl[1]==='w'){ctx.fillStyle='rgba(0,0,0,.08)';for(let k=0;k<4;k++)ctx.fillRect(x,y+k*16,T,1.5);}
    else if(fl[1]==='t'){ctx.fillStyle='rgba(0,0,0,.06)';ctx.fillRect(x+31,y,2,T);ctx.fillRect(x,y+31,T,2);if(((i%MW)+((i/MW)|0))%2){ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(x,y,32,32);ctx.fillRect(x+32,y+32,32,32);}}
    else if(fl[1]==='r'){ctx.fillStyle='rgba(255,255,255,.04)';ctx.fillRect(x+8,y+8,T-16,T-16);}
    else if(fl[1]==='g'){ctx.fillStyle=(i%2)?'rgba(255,255,255,.05)':'rgba(0,0,0,.04)';ctx.fillRect(x,y,T,T);}
    else{ctx.fillStyle='rgba(0,0,0,.05)';ctx.fillRect(x+rnd(0,1),y,T,1);}}
  for(const f of I.furn)drawFurn(f);
  ctx.fillStyle='#2e2a30';for(const w of I.walls)ctx.fillRect(w[0],w[1],w[2],w[3]);if(I.part)for(const w of I.part)ctx.fillRect(w[0],w[1],w[2],w[3]);
  for(const o of I.doors){ctx.fillStyle='rgba(255,210,63,.5)';const ex=o.x,ey=o.y;if(o.d%2===0)ctx.fillRect(ex-3,ey-22,6,44);else ctx.fillRect(ex-22,ey-3,44,6);}
  if(I.cassa&&SHOPUSE[I.use]){const pul=.5+.5*Math.sin(gt*4);ctx.strokeStyle=`rgba(94,227,138,${.5+pul*.4})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(I.cassa.x,I.cassa.y,18,0,TAU);ctx.stroke();}}
function drawFurn(f){const c=ctx;
  if(f.circle){const x=f.x+f.r,y=f.y+f.r;c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.arc(x+3,y+4,f.r,0,TAU);c.fill();c.fillStyle=f.col;c.beginPath();c.arc(x,y,f.r,0,TAU);c.fill();
    if(f.k==='table'){c.fillStyle='rgba(0,0,0,.12)';c.beginPath();c.arc(x,y,f.r*.6,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-3,y-2,2.5,0,TAU);c.fill();}
    else if(f.k==='plant'){c.fillStyle='#2f6b2a';for(let k=0;k<5;k++){c.beginPath();c.arc(x+Math.cos(k*1.3)*5,y+Math.sin(k*1.3)*5,5,0,TAU);c.fill();}}
    else if(f.k==='vault'){c.strokeStyle='#5d636b';c.lineWidth=4;c.beginPath();c.arc(x,y,f.r*.7,0,TAU);c.stroke();c.beginPath();c.moveTo(x-10,y);c.lineTo(x+10,y);c.moveTo(x,y-10);c.lineTo(x,y+10);c.stroke();}
    return;}
  c.fillStyle='rgba(0,0,0,.22)';c.fillRect(f.x+3,f.y+4,f.w,f.h);c.fillStyle=f.col;c.fillRect(f.x,f.y,f.w,f.h);
  if(f.stripes){const v=f.h>f.w;const rg=mulberry((f.x*3+f.y)|0);for(let k=0;k<(v?f.h:f.w)/8;k++){c.fillStyle=pickr(rg,['#e94e3c','#f2c230','#3fa35a','#2f7fbf','#fff3e6','#ff9a2e']);if(v)c.fillRect(f.x+2,f.y+k*8+1,f.w-4,6);else c.fillRect(f.x+k*8+1,f.y+2,6,f.h-4);}}
  if(f.pillow){c.fillStyle='#fff';c.fillRect(f.x+4,f.y+4,f.w-8,12);c.fillStyle='rgba(60,90,160,.6)';c.fillRect(f.x+2,f.y+f.h*.45,f.w-4,f.h*.55-2);}
  if(f.pc){c.fillStyle='#1a1a1a';c.fillRect(f.x+f.w/2-7,f.y+2,14,4);}
  if(f.boxes){c.fillStyle='#b98c5a';for(let k=0;k<f.w/14;k++)c.fillRect(f.x+2+k*14,f.y+2,12,f.h-4);}
  if(f.car){const s=carSprite('berlina','#4a5560',false);c.save();c.translate(f.x+f.w/2,f.y+f.h/2);c.drawImage(s.c,-s.w/2,-s.h/2,s.w,s.h);c.restore();}
  if(f.k==='counter'){c.fillStyle='rgba(255,255,255,.18)';c.fillRect(f.x,f.y,f.w,3);}
  c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=1;c.strokeRect(f.x,f.y,f.w,f.h);}
function dimOutside(I){setView(true);ctx.save();ctx.beginPath();ctx.rect(view.x0-50,view.y0-50,view.x1-view.x0+100,view.y1-view.y0+100);for(const i of I.tiles){ctx.rect((i%MW)*T,((i/MW)|0)*T,T,T);}ctx.fillStyle='rgba(8,6,12,.55)';ctx.fill('evenodd');ctx.restore();}
/* persone dentro: personale e clienti quando entri tu */
function populate(I){if(!I.gen)genInterior(I);if(I.popT&&gt-I.popT<60)return;I.popT=gt;const hr=ENV.tod;
  const busy=I.use==='risto'?(hr>12&&hr<15||hr>19&&hr<23?.6:.25):I.use==='bar'?.4:I.use==='super'?.45:I.use==='casa'?.5:.3;
  let cust=0,staffN=0;const maxC=clamp(Math.round(I.tiles.length*.7),2,14);
  for(const s of shuffle(I.spots.slice())){if(s.kind==='staff'){if(++staffN>3)continue;}else if(cust>=maxC)continue;if(s.used&&!s.used.gone&&s.used.inB===I.id)continue;const staff=s.kind==='staff';if(!staff&&R()>busy)continue;if(!staff)cust++;const p=mkPed(s.x,s.y,'civ');p.inB=I.id;p.spot=s;s.used=p;p.a=s.a;p.door=pick(I.doors);
    p.st=staff?'work':s.kind==='bed'?'lie':'inside';p.t=rnd(10,60);p.sit=s.kind==='seat'||s.kind==='bed';if(staff){p.staff=true;if(I.use==='ospedale'){p.shirt='#f4f4f4';}else if(I.use==='polizia'){p.kind='cop';p.shirt='#25407a';p.pants='#1b2440';p.hair='#1b2440';p.st='idle';}else p.shirt=pick(['#fff3e6','#2b2f3a','#d83a3a']);}}}
const GREET={bar:['Buongiorno! Un caffè?','Cosa le servo?'],risto:['Benvenuto! Un tavolo per uno?','Oggi c’è la pasta fresca!'],super:['Buongiorno!','Cassa libera qui!'],negozio:['Posso aiutarla?','Buongiorno, dia pure un’occhiata.'],
  ospedale:['Si accomodi, arriva il dottore.'],polizia:['Desidera sporgere denuncia?'],banca:['Buongiorno, ha il numerino?'],hotel:['Benvenuto, desidera una camera?'],armeria:['Cerchi qualcosa di potente?'],uffici:['Ha un appuntamento?'],terminal:['Il volo è in ritardo, mi spiace.'],palestra:['Prima volta da noi?'],cinema:['Il film è appena iniziato!']};
const BUY={bar:['Caffè e cornetto',6,15],risto:['Un piatto di pasta',22,45],super:['Un po’ di spesa',15,30],ospedale:['Visita e medicazione',100,100],hotel:['Una notte in camera',60,100],negozio:['Una maglietta nuova',30,0],palestra:['Un allenamento',10,10],cinema:['Un biglietto',8,5],terminal:['Un panino',8,10]};
let buyT=0,lastI=null;
function interiorUpd(dt){const p=P.ped,I=!P.car&&p&&p.inB!=null?INTS[p.inB]:null;
  if(I!==curI){if(I){populate(I);const st=peds.find(q=>q.inB===I.id&&q.staff);if(st){const g=GREET[I.use];if(g)say(st,pick(g),3);}if(I.bl[0].st!=='special'||I.use!=='armeria')toast(I.name,1400);}curI=I;}
  if(!I||MODE!=='play')return;
  // acquisti al bancone
  if(I.cassa&&D2(p.x,p.y,I.cassa.x,I.cassa.y)<26*26&&gt>buyT){buyT=gt+12;
    if(I.use==='armeria'){shopModal();return;}const b=BUY[I.use];if(!b)return;
    if(S.money<b[1]){toast(`${b[0]}: servono $ ${b[1]}`,1600);return;}addMoney(-b[1],true);sfxCash();P.hp=Math.min(100,P.hp+b[2]);
    if(I.use==='hotel'){ENV.tod=8;clearWanted();P.hp=100;big('BUONGIORNO','#ffd23f','Hai dormito fino alle 8. Salute al massimo.');save();}
    else toast(`${b[0]}: $ ${b[1]}${b[2]?' · salute +'+b[2]:''}`,1800);}
  // rapina: con un'arma in mano vicino al bancone
  if(P.weap!=='pugni'&&P.weap!=='granate'&&I.cassa&&SHOPUSE[I.use]&&I.use!=='ospedale'&&I.use!=='polizia'&&gt-I.rob>240){const st=peds.find(q=>q.inB===I.id&&q.staff&&!isDown(q));
    if(st&&D2(p.x,p.y,st.x,st.y)<110*110&&(IN.A||IN.keys.fire||p.aimT>0)){I.rob=gt;st.st='hands';st.t=4;say(st,pick(['Non sparare! Prendi tutto!','Calma, calma! Ecco i soldi!']),3);
      const amt=I.use==='banca'?rndi(1500,3000):rndi(150,600);setTimeout(()=>{if(MODE!=='play')return;addMoney(amt);floatText(p.x,p.y-30,'+ $ '+fmt(amt));toast('Rapina riuscita! Ora sparisci',2000);addHeat(I.use==='banca'?3:2,p.x,p.y);
        for(const q of peds)if(q.inB===I.id&&!q.staff){q.st='flee';q.t=4;q.fx=p.x;q.fy=p.y;}},1800);}}}
