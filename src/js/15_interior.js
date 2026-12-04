/* ---------------- INTERNI DEGLI EDIFICI: si entra a piedi dalle porte ---------------- */
const INTS=[],tInt=new Int16Array(NTILE).fill(-1),DOORS=[];
const NOENT={cont:1,crusher:1,faro:1,stall:1,silo:1,bell:1};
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
  if(b.rifugio)return'risto';if(b.camp)return'uffici';if(b.lido)return'bar';if(b.motel)return'hotel';if(b.barn)return'fienile';if(b.farm)return'cascina';if(b.st==='castle')return'castello';
  if(b.chalet)return rg()<.25?'hotel':'casa';if(b.alp)return wpick(rg,[['negozio',35],['risto',25],['bar',20],['hotel',20]]);if(b.hotel)return'hotel';
  if(b.st==='ware')return b.fact?'fabbrica':d===4&&rg()<.4?'super':'magazzino';
  if(b.st==='flat')return wpick(rg,b.shopFront?[['casa',20],['bar',20],['negozio',25],['risto',25],['super',10],['palestra',5]]:[['casa',45],['bar',15],['negozio',18],['risto',15],['super',5],['palestra',2]]);
  if(b.st==='office')return wpick(rg,[['uffici',45],['risto',18],['negozio',20],['palestra',10],['bar',7]]);
  if(b.st==='tower')return b.hotel?'hotel':wpick(rg,[['uffici',65],['negozio',15],['risto',12],['hotel',8]]);
  if(b.st==='house')return'casa';if(b.st==='church'||b.st==='dome'||b.st==='bell')return'chiesa';if(b.st==='stadium')return'stadio';if(b.st==='frame')return'cantiere';return'casa';}
function genInteriors(){const rg=mulberry(31337),groups=new Map();
  for(const b of blds){if(NOENT[b.st]||b.st==='castle'&&!b.keep)continue;const k=b.grp?'g'+b.grp.id:b.id;let I=groups.get(k);if(!I){I={id:INTS.length,bl:[],tiles:[],doors:[],gen:false,occ:[],rob:-1e9};groups.set(k,I);INTS.push(I);}I.bl.push(b);}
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
  for(const I of INTS)I.cols=I.walls.slice();nameInteriors();}
function inI(I,x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);return inMap(tx,ty)&&tInt[ti(tx,ty)]===I.id;}
function rectIn(I,x,y,w,h,m){m=m==null?8:m;return inI(I,x-m,y-m)&&inI(I,x+w+m,y-m)&&inI(I,x-m,y+h+m)&&inI(I,x+w+m,y+h+m)&&inI(I,x+w/2,y+h/2);}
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
  if(I.home&&o===I.doors[0]){const mine=typeof owns==='function'&&S&&S.homes&&owns(I),tx=o.ox+D4[o.d][0]*12,ty=o.oy+D4[o.d][1]*12;if(mine||!I.starter){ctx.font="800 12px 'Barlow Condensed',sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';const t=mine?'CASA TUA':'VENDESI $ '+fmt(I.price),w=ctx.measureText(t).width+10;ctx.fillStyle=mine?'rgba(20,70,40,.85)':'rgba(140,20,20,.85)';rr(ctx,tx-w/2,ty-8,w,16,4);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(t,tx,ty+1);}continue;}
  const lab=USE_LAB[I.use]||(I.use==='negozio'?SUBNAME[I.sub]:'');if(lab&&I.bl[0].st!=='special'){const tx=o.ox+D4[o.d][0]*12,ty=o.oy+D4[o.d][1]*12;ctx.font="800 12px 'Barlow Condensed',sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText(I.name).width+10;
    ctx.fillStyle='rgba(20,15,22,.78)';rr(ctx,tx-w/2,ty-8,w,16,4);ctx.fill();ctx.fillStyle=I.use==='risto'?'#ffb27a':I.use==='bar'?'#ffd23f':I.use==='super'?'#5ee38a':'#fff3e6';ctx.fillText(I.name,tx,ty+1);}}}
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
  // rapina: con un'arma in mano vicino al bancone
  if(P.weap!=='pugni'&&P.weap!=='granate'&&I.cassa&&SHOPUSE[I.use]&&I.use!=='ospedale'&&I.use!=='polizia'&&gt-I.rob>240){const st=peds.find(q=>q.inB===I.id&&q.staff&&!isDown(q));
    if(st&&D2(p.x,p.y,st.x,st.y)<110*110&&(IN.A||IN.keys.fire||p.aimT>0)){I.rob=gt;st.st='hands';st.t=4;say(st,pick(['Non sparare! Prendi tutto!','Calma, calma! Ecco i soldi!']),3);
      const amt=I.use==='banca'?rndi(1500,3000):rndi(150,600);setTimeout(()=>{if(MODE!=='play')return;addMoney(amt);floatText(p.x,p.y-30,'+ $ '+fmt(amt));toast('Rapina riuscita! Ora sparisci',2000);addHeat(I.use==='banca'?3:2,p.x,p.y);
        for(const q of peds)if(q.inB===I.id&&!q.staff){q.st='flee';q.t=4;q.fx=p.x;q.fy=p.y;}},1800);}}}
