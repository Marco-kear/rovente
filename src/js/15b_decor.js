/* ---------------- INTERNI: nomi unici, arredi ricchi, disegno dettagliato ----------------
   Ogni locale ha un nome che non si ripete, una tavolozza di colori sua, finestre, quadri, tappeti
   e un arredamento disegnato a mano in base a cosa è (e, per i negozi, a cosa vende). */
const COGN=['Rossi','Bianchi','Esposito','Romano','Colombo','Ricci','Marino','Greco','Bruno','Gallo','Conti','De Luca','Mancini','Costa','Giordano','Rizzo','Lombardi','Moretti','Barbieri','Fontana','Santoro','Mariani','Rinaldi','Caruso','Ferri','Galli','Leone','Longo','Gentile','Martinelli','Vitale','Serra','Coppola','De Santis','Marchetti','Parisi','Villa','Conte','Ferraro','Fabbri','Bianco','Marini','Grasso','Valentini','Sala','Gatti','Pellegrini','Palumbo','Sanna','Farina','Rizzi','Cattaneo','Morelli','Amato','Silvestri','Mazza','Testa','Grassi','Carbone','Giuliani','Benedetti','Barone','Caputo','Montanari','Guerra','Palmieri','Bernardi','Fiore','De Rosa','Ferrante','Orlando','Neri','Bellini','Zanetti','Pace','Ruggiero','Basile','Donati','Riva','Bassi','Cirillo','Sartori','Piras','Bonetti','Fumagalli','Mele'];
const NOMI=['Mario','Gino','Rosa','Pina','Tonino','Lucia','Beppe','Nino','Franca','Ugo','Carla','Dino','Marisa','Enzo','Gina','Peppe','Lina','Aldo','Teresa','Bruno','Nella','Sandro','Iole','Gigi','Ada','Romolo','Elsa','Tino','Wanda','Ettore','Nando','Rita','Zeno','Ornella','Furio'];
const PAROLE=['Aurora','Stella','Lampo','Zenit','Smeraldo','Corallo','Girasole','Nuvola','Riviera','Primavera','Eden','Paradiso','Belvedere','Arcobaleno','Luna','Sole','Vela','Ancora','Faro','Gabbiano','Delfino','Rondine','Quercia','Ulivo','Glicine','Mimosa','Ginestra','Lanterna','Bussola','Zefiro','Maestrale','Scirocco','Cometa','Orsa','Pineta','Sorgente','Torre','Ponte','Fontana','Portico','Mulino','Vigna','Collina','Scoglio','Onda','Conchiglia','Ciliegio','Melograno','Fenice','Aquila','Volpe','Lupo','Cervo','Cigno','Tulipano','Papavero','Brezza','Rugiada','Topazio','Ambra','Perla','Opale','Rubino','Zaffiro','Granato','Cristallo','Diamante'];
const SANTI=['San Rocco','Santa Lucia','San Martino','Santa Rita','San Biagio','Santa Chiara','San Cristoforo','Sant’Anna','San Vito','Santa Marta','San Defendente','San Giorgio'];
const SUBS=['moda','elettronica','ferramenta','libreria','fiori','scarpe','giocattoli','farmacia','panetteria','gelateria','sport','edicola'];
const SUBNAME={moda:'abbigliamento',elettronica:'elettronica',ferramenta:'ferramenta',libreria:'libreria',fiori:'fiorista',scarpe:'calzature',giocattoli:'giocattoli',farmacia:'farmacia',panetteria:'forno',gelateria:'gelateria',sport:'articoli sportivi',edicola:'edicola'};
const NAMED=new Set();
function uname(rg,gen){for(let k=0;k<30;k++){const n=gen();if(!NAMED.has(n)){NAMED.add(n);return n;}}let n=gen(),i=2;while(NAMED.has(n+' '+i))i++;NAMED.add(n+' '+i);return n+' '+i;}
function genName(I,rg){const P=a=>pickr(rg,a),c=()=>P(COGN),w=()=>P(PAROLE),f=()=>P(NOMI);
  switch(I.use){
  case'bar':return uname(rg,()=>P(['Bar ','Caffè ','Caffetteria ','Bar ','Bar Pasticceria '])+P([w(),w(),c(),'da '+f(),'del Corso','della Piazza','Sport','Centrale']));
  case'risto':return uname(rg,()=>{const k=P(['Trattoria','Osteria','Ristorante','Pizzeria','Taverna','Locanda','Pizzeria']);return k+' '+P(['da '+f(),'da '+f(),w(),'Il '+P(['Gambero','Pozzo','Tegame','Forno','Carro','Cortile','Pergolato','Camino']),'La '+P(['Brace','Pergola','Botte','Macina','Corte','Rustica','Lanterna'])]);});
  case'super':return uname(rg,()=>P(['Market ','Supermercato ','Alimentari ','Minimarket ','Bottega '])+P([w(),c(),w()]));
  case'negozio':{const s=I.sub;return uname(rg,()=>s==='moda'?P(['Boutique ','Moda ','Atelier '])+P([w(),c()]):s==='elettronica'?P(['Elettronica ','Tecno ','Digitale '])+P(['Volt','Ohm','Pixel','Circuito','Byte','Antenna','Diodo','Onda']):
      s==='ferramenta'?'Ferramenta '+c():s==='libreria'?P(['Libreria ','Libri ','La Pagina di '])+P([w(),c()]):s==='fiori'?P(['Fiori ','Fioreria ','Il Giardino di '])+P([f(),w()]):s==='scarpe'?'Calzature '+c():
      s==='giocattoli'?P(['Giocattoli ','Il Paese dei Balocchi ','Trottola '])+P([w(),c()]):s==='farmacia'?'Farmacia '+P([c(),w(),'Centrale','del Corso']):s==='panetteria'?P(['Forno ','Panificio ','Pasticceria '])+P([c(),f()]):
      s==='gelateria'?'Gelateria '+P([w(),f(),'del Molo','Artigiana']):s==='sport'?P(['Sport ','Atletica ','Outdoor '])+P([w(),c()]):'Edicola '+P([w(),c(),'del Corso']));}
  case'uffici':return uname(rg,()=>P(['Studio Legale ','Agenzia ','Assicurazioni ','Studio Tecnico ','Immobiliare ','Studio Notarile ','Agenzia Viaggi '])+P([c(),w()]));
  case'hotel':return uname(rg,()=>P(['Hotel ','Albergo ','Pensione ','Hotel ','Residence '])+P([w(),w(),'Bellavista','Miramonti','Miramare','delle Rose','Centrale']));
  case'palestra':return uname(rg,()=>'Palestra '+P(['Titano','Fenice','Ercole','Atlante','Olimpo','Spartaco','Achille','Vulcano','Leonida']));
  case'casa':return I.home?uname(rg,()=>'Casa '+c()):uname(rg,()=>P(['Condominio ','Palazzina ','Residenza '])+w());
  case'villa':return uname(rg,()=>'Villa '+P([w(),c()]));
  case'magazzino':return uname(rg,()=>P(['Magazzino ','Deposito ','Logistica '])+c());
  case'fabbrica':return uname(rg,()=>P(['Fonderia ','Officine ','Manifattura ','Cartiera ','Vetreria '])+c());
  case'officina':return uname(rg,()=>'Autofficina '+c());
  case'cascina':return uname(rg,()=>'Cascina '+P([w(),c(),'Bella','Nuova','Vecchia']));
  case'fienile':return uname(rg,()=>'Stalla '+c());
  case'chiesa':return uname(rg,()=>'Chiesa di '+P(SANTI));
  default:return uname(rg,()=>(I.use.charAt(0).toUpperCase()+I.use.slice(1))+' '+c());}}
const PALW=['#f2e8d5','#e8d9c0','#dfe8e4','#e9e1f0','#f4e4d4','#dde6ef','#efe6c8','#e6d3c3','#d7e3d0','#f0dede','#e4e0d8'];
const PALA=['#c0392b','#2e86c1','#27ae60','#8e44ad','#d4ac0d','#16a085','#c2456b','#e67e22','#3f6683','#7a3a2a','#2f6b2a','#b5653a'];
function nameInteriors(){const rg=mulberry(6060);
  for(const I of INTS){const b0=I.bl[0];I.sub=I.use==='negozio'?pickr(rg,SUBS):null;
    I.pal={wall:pickr(rg,PALW),acc:pickr(rg,PALA),acc2:pickr(rg,PALA),wood:pickr(rg,['#8a6a49','#a07850','#6b4a32','#b58e62','#7a5a3a']),cloth:pickr(rg,['#c0392b','#2e86c1','#27ae60','#f4f1ea','#d4ac0d','#8e44ad']),rug:pickr(rg,['#7a3040','#2f4f7f','#5a6b3a','#8a5a2a','#4a3a6a','#a0522d'])};
    const sk=b0.site||b0.grp&&b0.grp.id,sd=sk&&SITEDEF.find(s=>s.key===sk);
    if(sd){const sn=sd.n.replace(/^(la |il |lo |l')/,'');I.name=sn.charAt(0).toUpperCase()+sn.slice(1);NAMED.add(I.name);}
    else if(b0.lab&&b0.st!=='special'){I.name=b0.lab.toLowerCase().replace(/(^|\s)\S/g,m=>m.toUpperCase()).replace(/ (Di|Del|Della|Dei) /g,m=>m.toLowerCase());NAMED.add(I.name);}
    else{if(I.use==='casa'&&I.tiles.length<=12)I.home=1;I.name=genName(I,rg);}
    if(!b0.site&&(I.home||I.use==='villa'||b0.chalet&&I.use==='casa')){I.home=1;const d=Math.max(0,distAt(b0.cx,b0.cy));I.price=Math.round((6000+I.tiles.length*1600)*([1,1.6,2.2,.9,1.2,1.8,.8,1,1.3,1.6,1,1.2,1,1.5,.9][d]||1)/500)*500;}}
  // casa di partenza: la più vicina al Bar del Molo
  let best=null,bd=1e18;const v=SITES.volpe;for(const I of INTS)if(I.home&&I.doors.length){const o=I.doors[0],d=D2(o.ox,o.oy,v.x,v.y);if(d<bd){bd=d;best=I;}}if(best){best.starter=1;best.price=0;}}
/* ---------------- ARREDAMENTO ---------------- */
const FLOOR={bar:['#8a6a49','w'],risto:['#a8835a','w'],super:['#d9d4c6','t'],negozio:['#cfc6b6','t'],palestra:['#4a5560','r'],uffici:['#b9b2a6','c'],hotel:['#7a3040','r'],casa:['#a07850','w'],magazzino:['#8a8f96','c'],fabbrica:['#7a7f88','c'],
  cinema:['#5a2230','r'],chiesa:['#c9bda6','m'],stadio:['#4a9c42','g'],ospedale:['#e3ebe6','t'],polizia:['#9aa3ad','t'],armeria:['#5d5650','c'],banca:['#d6cfc0','m'],officina:['#6b6f76','c'],villa:['#e8e0d0','m'],cantiere:['#8a6e4e','c'],terminal:['#d9dde2','t'],
  cascina:['#a8582f','k'],fienile:['#9a7a4a','h'],castello:['#8f897d','s']};
function genInterior(I){if(I.gen)return;I.gen=true;const rg=mulberry(I.seed+77),F=[],S2=[],RUG=[],X0=I.x0*T,Y0=I.y0*T,X1=I.x1*T,Y1=I.y1*T,u=I.use,pal=I.pal||{wall:'#eee',acc:'#c0392b',acc2:'#2e86c1',wood:'#8a6a49',cloth:'#c0392b',rug:'#7a3040'};
  const add=(k,x,y,w,h,col,o)=>{if(!rectIn(I,x,y,w,h,o&&o.m!=null?o.m:8))return null;for(const q of F)if(q.solid!==false&&(!o||o.solid!==false)&&x<q.x+q.w&&x+w>q.x&&y<q.y+q.h&&y+h>q.y)return null;const f=Object.assign({k,x,y,w,h,col,solid:true},o||{});F.push(f);return f;};
  const circ=(k,x,y,r,col,o)=>{if(!inI(I,x-r-6,y)||!inI(I,x+r+6,y)||!inI(I,x,y-r-6)||!inI(I,x,y+r+6))return null;const f=Object.assign({k,x:x-r,y:y-r,w:r*2,h:r*2,r,col,circle:1,solid:true},o||{});F.push(f);return f;};
  const spot=(x,y,a,kind)=>{if(inI(I,x,y))S2.push({x,y,a,kind,used:null});};
  const door=I.doors[0],dd=door?door.d:1,nearDoor=(x,y,r)=>I.doors.some(o=>D2(x,y,o.ix,o.iy)<(r||74)**2);
  const back=dd===1?{x:X0+20,y:Y0+40,w:X1-X0-40,h:16,ax:0,ay:1}:dd===3?{x:X0+20,y:Y1-56,w:X1-X0-40,h:16,ax:0,ay:-1}:dd===0?{x:X0+40,y:Y0+20,w:16,h:Y1-Y0-40,ax:1,ay:0}:{x:X1-56,y:Y0+20,w:16,h:Y1-Y0-40,ax:-1,ay:0};
  const horiz=back.w>back.h;
  const counter=(col,len,deco)=>{let c=null;for(let k=0;k<4&&!c;k++){const L=len?Math.min(len,horiz?back.w:back.h):(horiz?back.w:back.h)*(.7-k*.12);const cx=horiz?back.x+back.w/2-L/2:back.x,cy=horiz?back.y:back.y+back.h/2-L/2;
      c=add('counter',cx,cy,horiz?L:16,horiz?16:L,col,{m:6,deco:deco||[]});}
    if(c){const sx=c.x+c.w/2-back.ax*22,sy=c.y+c.h/2-back.ay*22;spot(sx,sy,Math.atan2(back.ay,back.ax),'staff');I.cassa={x:c.x+c.w/2+back.ax*26,y:c.y+c.h/2+back.ay*26};}return c;};
  const grid=(step,fn,mx,my)=>{for(let y=Y0+(my||step);y<Y1-step/2;y+=step)for(let x=X0+(mx||step);x<X1-step/2;x+=step)fn(x,y);};
  const okCassa=(x,y,r)=>!I.cassa||D2(x,y,I.cassa.x,I.cassa.y)>(r||60)**2;
  // lungo le pareti (escluse le porte): strisce profonde D
  const strips=D=>{const out=[];for(const i of I.tiles){const x=i%MW,y=(i/MW)|0,X=x*T,Y=y*T;for(let d=0;d<4;d++){const nx=x+D4[d][0],ny=y+D4[d][1];if(inMap(nx,ny)&&tInt[ti(nx,ny)]===I.id)continue;if(I.doors.some(o=>o.tx===x&&o.ty===y&&o.d===d))continue;
      out.push(d===0?{x:X+T-8-D,y:Y+6,w:D,h:T-12,d}:d===2?{x:X+8,y:Y+6,w:D,h:T-12,d}:d===1?{x:X+6,y:Y+T-8-D,w:T-12,h:D,d}:{x:X+6,y:Y+8,w:T-12,h:D,d});}}return out;};
  const onWalls=(D,fn,p)=>{for(const s of strips(D))if(rg()<(p==null?1:p)&&!nearDoor(s.x+s.w/2,s.y+s.h/2,60))fn(s);};
  const faceIn=s=>[Math.PI,-Math.PI/2,0,Math.PI/2][s.d];
  // finestre e quadri sulle pareti
  I.wins=[];I.pics=[];for(const i of I.tiles){const x=i%MW,y=(i/MW)|0;for(let d=0;d<4;d++){const nx=x+D4[d][0],ny=y+D4[d][1];if(inMap(nx,ny)&&tInt[ti(nx,ny)]===I.id)continue;if(I.doors.some(o=>o.tx===x&&o.ty===y&&o.d===d))continue;
    const open=!inMap(nx,ny)||map[ti(nx,ny)]!==BL;if(open&&(x+y)%2===0)I.wins.push({x,y,d});else if(rg()<.3)I.pics.push({x,y,d,c:pickr(rg,PALA),c2:pickr(rg,PALW),k:Math.floor(rg()*4)});}}
  const plants=n=>{let k=0;for(const[cx,cy]of[[X0+22,Y0+22],[X1-22,Y0+22],[X0+22,Y1-22],[X1-22,Y1-22]])if(k<n&&!nearDoor(cx,cy,50)&&circ('plant',cx,cy,9,pickr(rg,['#3fa35a','#2f7a3a','#5aa043']),{v:Math.floor(rg()*3)}))k++;};
  const seats=(x,y,n,r,tr)=>{for(let k=0;k<n;k++){const a=k*TAU/n+(n===4?Math.PI/4:.4);const cx=x+Math.cos(a)*r,cy=y+Math.sin(a)*r;F.push({k:'chair',x:cx-7,y:cy-7,w:14,h:14,col:pal.wood,a:a+Math.PI,solid:false});spot(cx,cy,a+Math.PI,'seat');}};
  if(u==='bar'||u==='risto'||u==='cascina'){const c=counter(u==='bar'?shade(pal.wood,-.2):pal.wood,null,u==='bar'?['espresso','register','cups']:['register','bread']);
    if(c&&u==='bar'){onWalls(14,s=>{if(Math.abs(s.d-dd)===2)add('bottles',s.x,s.y,s.w,s.h,'#3a2a22',{m:2});},1);
      const n=Math.floor((horiz?c.w:c.h)/30);for(let k=0;k<n;k++){const sx=horiz?c.x+15+k*30:c.x+c.w/2+back.ax*24,sy=horiz?c.y+c.h/2+back.ay*24:c.y+15+k*30;if(okCassa(sx,sy,24)){F.push({k:'stool',x:sx-7,y:sy-7,w:14,h:14,col:pal.acc,solid:false});spot(sx,sy,Math.atan2(-back.ay,-back.ax),'seat');}}}
    if(u!=='bar')onWalls(22,s=>{if(Math.abs(s.d-dd)===2&&rg()<.7)add(rg()<.5?'kitchen':'stove',s.x,s.y,s.w,s.h,'#c9ced4',{m:2});},1);
    const big=(X1-X0)*(Y1-Y0)>5*T*T;if(u==='bar'&&big){const px=X0+(X1-X0)*.3,py=Y0+(Y1-Y0)*.5;add('pool',px-40,py-22,80,44,'#2f7a3a',{m:20});}
    grid(u==='bar'?70:80,(x,y)=>{if(nearDoor(x,y)||!okCassa(x,y,70))return;const sq=u!=='bar'&&rg()<.6;const t=sq?add('tableq',x-15,y-15,30,30,u==='bar'?pal.wood:pal.cloth,{plates:4,cand:rg()<.5}):circ('table',x,y,u==='bar'?12:15,u==='bar'?pal.wood:'#f4f1ea',{plates:u==='bar'?2:3});if(t)seats(x,y,sq?4:u==='bar'?3:4,sq?26:24);});
    if(u==='cascina'||I.bl[0].rifugio){onWalls(20,s=>{if(!I.fire&&s.d===dd)return;if(!I.fire&&add('fireplace',s.x,s.y,s.w,s.h,'#6b5a4a',{m:2}))I.fire=1;},1);}
    onWalls(8,s=>{if(rg()<.15)F.push({k:'shelfw',x:s.x,y:s.y,w:s.w,h:s.h,col:pal.wood,solid:false});},1);plants(2);
    if(u==='bar')onWalls(6,s=>{if(!I.dart&&rg()<.3){I.dart=1;F.push({k:'dart',x:s.x+s.w/2-8,y:s.y+s.h/2-8,w:16,h:16,solid:false});}});}
  else if(u==='super'){const n=I.doors.length;const cz=dd%2===1;
    for(let k=0;k<3;k++){const ox=door?door.ix:X0+40,oy=door?door.iy:Y0+40;const x=cz?ox+(k-1)*70+30:ox-D4[dd][0]*80,y=cz?oy-D4[dd][1]*80:oy+(k-1)*70+30;
      const c=add('checkout',x-(cz?10:26),y-(cz?26:10),cz?20:52,cz?52:20,'#5d636b',{m:4,dir:cz});if(c){spot(x-(cz?18:0),y-(cz?0:18),cz?0:Math.PI/2,'staff');if(!I.cassa)I.cassa={x:x+(cz?20:0),y:y+(cz?0:20)};}}
    const vert=dd%2===1,span=vert?Y1-Y0:X1-X0,len=span-170;for(let k=0;k<14;k++){const along=vert?X0+40+k*58:Y0+40+k*58;if(along>(vert?X1-40:Y1-40))break;
      const x=vert?along:X0+(dd===2?130:40),y=vert?Y0+(dd===3?130:40):along;if(len<40)continue;const r=add('shelf',x,y,vert?18:len,vert?len:18,'#e8e4da',{prod:1,seed:k*31+I.id});if(r)spot(vert?x+28:x+len/2,vert?y+len/2:y+28,vert?Math.PI:-Math.PI/2,'shop');}
    onWalls(18,s=>{if(s.d!==dd&&rg()<.6)add('fridge',s.x,s.y,s.w,s.h,'#dfe8ef',{m:2});},1);
    for(let k=0;k<4;k++){const ox=door?door.ix+(rg()-.5)*90:X0+60,oy=door?door.iy+(rg()-.5)*90:Y0+60;if(!nearDoor(ox,oy,34))add('crate',ox-12,oy-9,24,18,'#b58e62',{m:4,fruit:pickr(rg,['#e94e3c','#f2c230','#3fa35a','#ff7a1a','#7a3aa0'])});}
    F.push({k:'carts',x:(door?door.ix:X0+40)+(dd%2?40:-14),y:(door?door.iy:Y0+40)+(dd%2?-10:40),w:30,h:20,solid:false});}
  else if(u==='negozio'||u==='armeria'||u==='terminal'){const s=I.sub;const c=counter(u==='armeria'?'#2a2522':s==='farmacia'?'#f4f4f4':pal.wood,90,s==='farmacia'?['register','cross']:s==='gelateria'||s==='panetteria'?['register','vetrina']:['register']);
    const wallK=u==='armeria'?'guns':s==='libreria'?'books':s==='ferramenta'?'tools':s==='scarpe'?'shoes':s==='farmacia'?'meds':s==='panetteria'?'bread':s==='elettronica'?'tech':s==='giocattoli'?'toys':s==='fiori'?'flowerw':s==='moda'?'clothesw':s==='edicola'?'mags':s==='sport'?'sportw':'shelfw';
    onWalls(16,q=>{if(Math.abs(q.d-dd)!==0||rg()<.4)add(wallK,q.x,q.y,q.w,q.h,pal.wood,{m:2,seed:q.x+q.y});},1);
    grid(78,(x,y)=>{if(nearDoor(x,y,64)||!okCassa(x,y,58))return;let f=null;
      if(s==='moda')f=circ('rack',x,y,18,'#9aa0a6',{seed:x+y});else if(s==='elettronica')f=add('techtable',x-26,y-14,52,28,'#e8e4da');else if(s==='fiori')f=circ('buckets',x,y,17,'#5d636b',{seed:x*3+y});
      else if(s==='gelateria'){f=circ('table',x,y,11,'#f4f1ea',{plates:2});if(f)seats(x,y,2,22);}else if(s==='libreria'||s==='edicola')f=add('books',x-28,y-9,56,18,pal.wood,{seed:x+y*7});else if(s==='sport')f=rg()<.5?add('bike',x-24,y-10,48,20,pal.acc):circ('balls',x,y,15,'#5d636b');
      else if(s==='giocattoli')f=circ('toytrain',x,y,22,'#c9b090');else if(u==='terminal'){f=add('seatrow',x-34,y-9,68,18,'#4a5560');if(f)for(let k=0;k<4;k++)spot(x-27+k*18,y+16,-Math.PI/2,'seat');}
      else f=add(wallK==='shelfw'?'display':wallK,x-26,y-9,52,18,pal.wood,{seed:x+y});if(f&&u!=='terminal')spot(x,y+30,-Math.PI/2,'shop');});
    if(s==='moda')onWalls(10,q=>{if(!I.mirror&&rg()<.3){I.mirror=1;F.push({k:'mirror',x:q.x,y:q.y,w:q.w,h:q.h,solid:false});}});
    if(u==='terminal')onWalls(10,q=>{if(!I.board){I.board=1;F.push({k:'board',x:q.x,y:q.y,w:q.w,h:q.h,solid:false});}});plants(2);}
  else if(u==='casa'||u==='villa'||u==='fienile'&&false){const mx=(X0+X1)/2,my=(Y0+Y1)/2,w=X1-X0,h=Y1-Y0;
    if(w>=180&&h>=180){const P=[[mx-3,Y0,6,h*.35],[mx-3,Y0+h*.35+50,6,h*.65-50],[X0,my-3,w*.35,6],[X0+w*.35+50,my-3,w*.65-50,6]];I.cols.push(...P);I.part=P;}
    RUG.push({x:X1-140,y:Y1-130,w:110,h:80,c:pal.rug});
    add('bed',X0+16,Y0+16,48,66,pal.cloth,{pillow:1});spot(X0+40,Y0+50,0,'bed');add('nightst',X0+68,Y0+16,18,18,pal.wood);add('wardrobe',X0+16,Y0+96,14,60,pal.wood,{m:2});
    add('sofa',X1-120,Y1-46,90,26,pal.acc);spot(X1-75,Y1-58,-Math.PI/2,'seat');add('ctable',X1-104,Y1-104,52,26,pal.wood,{solid:false});add('tv',X1-110,Y1-140,64,10,'#1a1a1a',{solid:false});
    add('ktable',X0+30,Y1-86,46,40,pal.wood,{plates:2});spot(X0+53,Y1-98,Math.PI/2,'seat');add('kitchen',X1-96,Y0+14,80,22,'#d9dde2');add('fridge',X1-30,Y0+40,22,22,'#eef1f3',{m:2});
    add('bath',X0+w*.38+6,Y0+12,40,22,'#f4f4f4');add('toilet',X0+w*.38+52,Y0+12,16,18,'#f4f4f4');add('bookcase',X1-24,Y0+80,14,60,pal.wood,{m:2,seed:I.id});plants(2);if(u==='villa')add('piano',X0+40,my+30,60,40,'#141418',{m:10});}
  else if(u==='uffici'||u==='hotel'||u==='banca'||u==='polizia'||u==='ospedale'){counter(u==='banca'?'#b89a4a':u==='ospedale'?'#eef1f3':u==='hotel'?pal.wood:'#5d636b',140,u==='hotel'?['bell','register']:['pc']);
    if(u==='ospedale'){grid(70,(x,y)=>{if(nearDoor(x,y)||!okCassa(x,y))return;if(add('hbed',x-15,y-24,30,48,'#f4f4f4',{pillow:1})){spot(x,y,0,'bed');F.push({k:'monitor',x:x+18,y:y-22,w:10,h:12,solid:false});F.push({k:'curtain',x:x-30,y:y-28,w:4,h:56,solid:false});}});F.push({k:'wheel',x:(door?door.ix:X0)+30,y:(door?door.iy:Y0)+30,w:20,h:20,solid:false});}
    else if(u==='polizia'){grid(74,(x,y)=>{if(nearDoor(x,y)||!okCassa(x,y))return;if(add('desk',x-20,y-11,40,22,'#7a6a5a',{pc:1}))spot(x,y+20,-Math.PI/2,'seat');});onWalls(30,q=>{if(q.d!==dd&&(I.cells||0)<2&&rg()<.4){I.cells=(I.cells||0)+1;F.push({k:'cell',x:q.x,y:q.y,w:q.w,h:q.h,solid:true});}});onWalls(12,q=>{if(rg()<.3)add('locker',q.x,q.y,q.w,q.h,'#5d6b7a',{m:2});});}
    else if(u==='banca'){circ('vault',X0+48,Y0+48,28,'#9aa0a6');grid(80,(x,y)=>{if(nearDoor(x,y)||!okCassa(x,y))return;if(rg()<.5){F.push({k:'rope',x:x-30,y:y-4,w:60,h:8,solid:false});}else{F.push({k:'seatw',x:x-8,y:y-8,w:16,h:16,col:pal.acc,solid:false});spot(x,y,0,'seat');}});}
    else if(u==='hotel'){RUG.push({x:(X0+X1)/2-90,y:(Y0+Y1)/2-60,w:180,h:120,c:pal.rug});grid(82,(x,y)=>{if(nearDoor(x,y)||!okCassa(x,y))return;if(circ('armch',x,y,14,pal.acc))spot(x+22,y,Math.PI,'seat');});F.push({k:'lift',x:X0+12,y:Y1-40,w:40,h:28,solid:false});add('luggage',X1-60,Y0+60,24,36,'#c9a227',{m:4});}
    else{grid(70,(x,y)=>{if(nearDoor(x,y)||!okCassa(x,y,50))return;if(add('desk',x-20,y-11,40,22,pal.wood,{pc:1,cub:1}))spot(x,y+20,-Math.PI/2,'seat');});onWalls(14,q=>{if(rg()<.25)add(rg()<.5?'printer':'cooler',q.x,q.y,Math.min(q.w,28),Math.min(q.h,28),'#d9dde2',{m:2});});}
    plants(3);}
  else if(u==='palestra'){onWalls(26,q=>{if(rg()<.6&&add('tread',q.x,q.y,q.w,q.h,'#2b2b2b',{m:2}))spot(q.x+q.w/2,q.y+q.h/2,faceIn(q),'shop');});grid(76,(x,y)=>{if(nearDoor(x,y))return;if(rg()<.5){if(add('wbench',x-24,y-8,48,16,'#2b2b2b'))spot(x,y,0,'shop');}else F.push({k:'mat',x:x-28,y:y-16,w:56,h:32,col:pal.acc,solid:false});});}
  else if(u==='cinema'){F.push({k:'screen',x:X0+20,y:Y0+10,w:X1-X0-40,h:10,solid:false});for(let y=Y0+70;y<Y1-70;y+=34)for(let x=X0+32;x<X1-32;x+=20){if(nearDoor(x,y)||Math.abs(x-(X0+X1)/2)<14)continue;F.push({k:'cseat',x:x-8,y:y-8,w:16,h:16,col:'#a8203a',solid:false});spot(x,y,-Math.PI/2,'seat');}
    RUG.push({x:(X0+X1)/2-14,y:Y0+60,w:28,h:Y1-Y0-80,c:'#7a1a2a'});if(door)add('popcorn',door.ix-40,door.iy-40,30,20,'#e94e3c',{m:4});}
  else if(u==='chiesa'){RUG.push({x:(X0+X1)/2-16,y:Y0+60,w:32,h:Y1-Y0-70,c:'#8a1a2a'});for(let y=Y0+90;y<Y1-50;y+=40){for(const side of[-1,1]){const x0=side<0?X0+40:(X0+X1)/2+24,w=(X1-X0)/2-64;const r=add('pew',x0,y,w,12,pal.wood,{m:4});if(r)for(let x=x0+10;x<x0+w-6;x+=34)spot(x,y+20,-Math.PI/2,'seat');}}
    add('altar',(X0+X1)/2-44,Y0+28,88,24,'#e9e1cf',{cand:1});for(const dx of[-70,70])circ('candle',(X0+X1)/2+dx,Y0+40,6,'#f4e9c8');}
  else if(u==='magazzino'||u==='fabbrica'||u==='officina'||u==='cantiere'||u==='fienile'){
    if(u==='officina'){add('carlift',X0+30,Y0+30,76,44,'#f2c230',{car:1});if(X1-X0>260)add('carlift',X0+130,Y0+30,76,44,'#f2c230',{car:1});onWalls(18,q=>{if(rg()<.5)add(rg()<.5?'tools':'tires',q.x,q.y,q.w,q.h,'#5d636b',{m:2,seed:q.x});});spot(X0+68,Y0+90,-Math.PI/2,'staff');}
    else if(u==='fienile'){grid(70,(x,y)=>{if(nearDoor(x,y))return;if(rg()<.5)add('haystack',x-22,y-16,44,32,'#d9b54c');else if(add('stall',x-26,y-20,52,40,pal.wood,{cow:rg()<.8,cc:pickr(rg,['#f4f1ea','#5a3a2a','#2b2b2b'])}))spot(x,y+28,-Math.PI/2,'staff');});}
    else grid(u==='fabbrica'?100:84,(x,y)=>{if(nearDoor(x,y))return;if(u==='fabbrica'){if(rg()<.5){if(add('machine',x-28,y-20,56,40,'#c9a227'))spot(x,y+32,-Math.PI/2,'staff');}else add('conveyor',x-40,y-10,80,20,'#3a3d44');}else if(rg()<.85)add('rack',x-30,y-9,60,18,'#d6453a',{boxes:1,seed:x+y});else add('forklift',x-14,y-20,28,40,'#f2c230');});
    if(u!=='fienile')onWalls(16,q=>{if(rg()<.2)circ('barrel',q.x+q.w/2,q.y+q.h/2,8,pickr(rg,['#2e86c1','#c0392b','#27ae60']));});}
  else if(u==='castello'){RUG.push({x:X0+20,y:Y0+20,w:X1-X0-40,h:Y1-Y0-40,c:'#7a1a2a'});add('throne',(X0+X1)/2-14,Y0+18,28,26,'#c9a227',{m:4});F.push({k:'chand',x:(X0+X1)/2-20,y:(Y0+Y1)/2-20,w:40,h:40,solid:false});
    for(const[ax,ay]of[[X0+14,Y1-30],[X1-30,Y1-30]])add('armor',ax,ay,16,16,'#9aa0a6',{m:2});}
  else if(u==='stadio'){const m=26;for(const r of[[X0+8,Y0+8,X1-X0-16,m-10],[X0+8,Y1-m+2,X1-X0-16,m-10]])add('stand',...r,'#9a9ea6',{m:2});}
  // ogni posto dove si compra, si lavora o si usa un servizio deve avere un bancone raggiungibile: se manca, una scrivania vicino all'ingresso
  if(!I.cassa&&door&&deskUse(I)){const cand=[];for(let y=Y0+30;y<Y1-20;y+=16)for(let x=X0+30;x<X1-20;x+=16){const d=Math.hypot(x-door.ix,y-door.iy);if(d>=70&&d<=230)cand.push([d,x,y]);}cand.sort((a,b)=>a[0]-b[0]);
    for(const[,x,y]of cand){const f=add('desk',x-20,y-11,40,22,'#7a6a5a',{pc:1,m:6});if(!f)continue;const vx=door.ix-x,vy=door.iy-y,l=Math.hypot(vx,vy)||1,cx=x+vx/l*30,cy=y+vy/l*30;
      if(inI(I,cx,cy)&&!F.some(q=>q!==f&&q.solid&&cx>q.x-8&&cx<q.x+q.w+8&&cy>q.y-8&&cy<q.y+q.h+8)){I.cassa={x:cx,y:cy};spot(x-vx/l*24,y-vy/l*24,Math.atan2(vy,vx),'staff');break;}F.pop();}
    if(!I.cassa)I.cassa={x:door.ix+(door.ix-door.ox)*.6,y:door.iy+(door.iy-door.oy)*.6};}
  I.furn=F;I.spots=S2;I.rugs=RUG;for(const f of F)if(f.solid)I.cols.push(f.circle?{c:1,x:f.x+f.r,y:f.y+f.r,r:f.r}:[f.x,f.y,f.w,f.h]);I.cv=null;
  // il bancone deve essere raggiungibile a piedi dalla porta: prima si prova a spostare il punto davanti al bancone, poi si tolgono i mobili che chiudono il passaggio
  const rebuild=()=>{I.cols=I.walls.slice();if(I.part)I.cols.push(...I.part);for(const f of F)if(f.solid)I.cols.push(f.circle?{c:1,x:f.x+f.r,y:f.y+f.r,r:f.r}:[f.x,f.y,f.w,f.h]);};
  const okPt=(x,y)=>{if(!inI(I,x,y))return false;const acc={px:0,py:0,pen:0,nx:0,ny:0,hit:false};collideInt(I,x,y,8,acc);return acc.pen<1&&intReach(I,door.ix,door.iy,x,y);};
  if(I.cassa&&door&&!okPt(I.cassa.x,I.cassa.y)){const cf=F.find(f=>(f.k==='counter'||f.k==='checkout'||f.k==='desk')&&Math.hypot(f.x+f.w/2-I.cassa.x,f.y+f.h/2-I.cassa.y)<70);let moved=false;
    if(cf){const cx=cf.x+cf.w/2,cy=cf.y+cf.h/2;for(const r of[Math.max(cf.w,cf.h)/2+16,Math.max(cf.w,cf.h)/2+26,40])for(let a=0;a<16&&!moved;a++){const x=cx+Math.cos(a*TAU/16)*r,y=cy+Math.sin(a*TAU/16)*r;if(okPt(x,y)){I.cassa={x,y};moved=true;}}
      if(!moved){F.splice(F.indexOf(cf),1);rebuild();}}
    if(!moved){const mx=(X0+X1)/2,my=(Y0+Y1)/2;for(const[x,y]of[[mx,my],[door.ix+(mx-door.ix)*.5,door.iy+(my-door.iy)*.5],[door.ix,door.iy]])if(okPt(x,y)){I.cassa={x,y};moved=true;break;}}
    if(!moved)I.cassa={x:door.ix,y:door.iy};}
  if(I.cassa&&door)for(let k=0;k<8&&!intReach(I,door.ix,door.iy,I.cassa.x,I.cassa.y);k++){const ax=door.ix,ay=door.iy,bx=I.cassa.x,by=I.cassa.y,L=Math.hypot(bx-ax,by-ay)||1;let best=null,bd=1e9;
    for(const f of F){if(!f.solid||f.k==='counter'||f.k==='checkout'||(f.k==='desk'&&Math.hypot(f.x+f.w/2-bx,f.y+f.h/2-by)<40))continue;const fx=f.x+f.w/2,fy=f.y+f.h/2,t=clamp(((fx-ax)*(bx-ax)+(fy-ay)*(by-ay))/(L*L),0,1),d=Math.hypot(ax+(bx-ax)*t-fx,ay+(by-ay)*t-fy)-Math.max(f.w,f.h)/2;if(d<bd){bd=d;best=f;}}
    if(!best)break;F.splice(F.indexOf(best),1);rebuild();}}
function intReach(I,ax,ay,bx,by){const S6=6,X0=I.x0*T,Y0=I.y0*T,W=Math.ceil((I.x1-I.x0)*T/S6),H=Math.ceil((I.y1-I.y0)*T/S6),seen=new Uint8Array(W*H),q=[];
  const free=(x,y)=>{if(!inI(I,x,y))return false;const acc={px:0,py:0,pen:0,nx:0,ny:0,hit:false};collideInt(I,x,y,7,acc);return acc.pen<1.5;};
  let sx=Math.floor((ax-X0)/S6),sy=Math.floor((ay-Y0)/S6),ok=false;for(let r=0;r<6&&!ok;r++)for(let dy=-r;dy<=r&&!ok;dy++)for(let dx=-r;dx<=r;dx++){const cx=sx+dx,cy=sy+dy;if(cx<0||cy<0||cx>=W||cy>=H)continue;if(free(X0+cx*S6+3,Y0+cy*S6+3)){sx=cx;sy=cy;ok=true;break;}}
  if(!ok)return false;const tx=Math.floor((bx-X0)/S6),ty=Math.floor((by-Y0)/S6);seen[sy*W+sx]=1;q.push(sx,sy);
  while(q.length){const cy=q.pop(),cx=q.pop();if(Math.abs(cx-tx)<=3&&Math.abs(cy-ty)<=3)return true;for(const[dx,dy]of D4){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=H||seen[ny*W+nx])continue;seen[ny*W+nx]=1;if(free(X0+nx*S6+3,Y0+ny*S6+3))q.push(nx,ny);}}return false;}
/* ---------------- DISEGNO ---------------- */
const IQ=2.2;
function drawInterior(I){if(!I.gen)genInterior(I);if(!I.cv)I.cv=renderInterior(I);const X0=I.x0*T,Y0=I.y0*T;ctx.drawImage(I.cv,X0-2,Y0-2,(I.x1-I.x0)*T+4,(I.y1-I.y0)*T+4);
  for(const f of I.furn)animFurn(f,I);
  for(const o of I.doors){ctx.fillStyle='rgba(255,210,63,.5)';if(o.d%2===0)ctx.fillRect(o.x-3,o.y-22,6,44);else ctx.fillRect(o.x-22,o.y-3,44,6);}
  if(I.cassa&&deskUse(I)){const pul=.5+.5*Math.sin(gt*4);ctx.strokeStyle=`rgba(94,227,138,${.5+pul*.4})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(I.cassa.x,I.cassa.y,18,0,TAU);ctx.stroke();}
  if(typeof homeSpots==='function')homeSpots(I);}
function renderInterior(I){const X0=I.x0*T-2,Y0=I.y0*T-2,W=(I.x1-I.x0)*T+4,H=(I.y1-I.y0)*T+4,c=document.createElement('canvas');c.width=Math.ceil(W*IQ);c.height=Math.ceil(H*IQ);
  const g=c.getContext('2d');g.setTransform(IQ,0,0,IQ,-X0*IQ,-Y0*IQ);{
  const fl=FLOOR[I.use]||['#b9b2a6','c'],rg=mulberry(I.id*13+5),pal=I.pal;
  for(const i of I.tiles){const x=(i%MW)*T,y=((i/MW)|0)*T,tx=i%MW,ty=(i/MW)|0;g.fillStyle=fl[0];g.fillRect(x,y,T+.5,T+.5);const p=fl[1];
    if(p==='w'){for(let k=0;k<4;k++){g.fillStyle=k%2?'rgba(0,0,0,.06)':'rgba(255,255,255,.05)';const off=((tx*3+ty*5+k*7)%4)*16;g.fillRect(x,y+k*16,T,16);g.fillStyle='rgba(0,0,0,.14)';g.fillRect(x,y+k*16,T,1.2);g.fillRect(x+off,y+k*16,1.2,16);}}
    else if(p==='t'){g.fillStyle='rgba(0,0,0,.07)';for(let k=0;k<=T;k+=21.33){g.fillRect(x+k,y,1.3,T);g.fillRect(x,y+k,T,1.3);}if((tx+ty)%2){g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x,y,T,T);}}
    else if(p==='m'){g.fillStyle=(tx+ty)%2?'rgba(255,255,255,.12)':'rgba(0,0,0,.05)';g.fillRect(x,y,T,T);g.strokeStyle='rgba(120,110,100,.22)';g.lineWidth=1;g.beginPath();let px=x+rg()*T,py=y;g.moveTo(px,py);for(let k=0;k<4;k++){px+=(rg()-.5)*30;py+=T/4;g.lineTo(px,py);}g.stroke();}
    else if(p==='r'){g.fillStyle='rgba(255,255,255,.05)';g.fillRect(x+6,y+6,T-12,T-12);g.fillStyle='rgba(0,0,0,.06)';for(let k=0;k<6;k++)g.fillRect(x+rg()*T,y+rg()*T,3,3);}
    else if(p==='k'){g.fillStyle='rgba(0,0,0,.12)';for(let k=0;k<=T;k+=32){g.fillRect(x+k,y,1.5,T);g.fillRect(x,y+k,T,1.5);}g.fillStyle='rgba(255,220,180,.08)';g.fillRect(x+2,y+2,28,28);}
    else if(p==='h'){g.fillStyle='rgba(230,200,120,.4)';for(let k=0;k<16;k++){g.fillRect(x+rg()*T,y+rg()*T,6+rg()*8,1.5);}}
    else if(p==='s'){g.fillStyle='rgba(0,0,0,.1)';for(let k=0;k<4;k++)for(let j=0;j<4;j++){if((k+j+tx)%3)continue;g.fillRect(x+j*16+1,y+k*16+1,14,14);}g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=1;for(let k=0;k<=T;k+=16){g.beginPath();g.moveTo(x,y+k);g.lineTo(x+T,y+k);g.stroke();}}
    else if(p==='g'){g.fillStyle=(tx%2)?'rgba(255,255,255,.05)':'rgba(0,0,0,.04)';g.fillRect(x,y,T,T);}
    else{g.fillStyle='rgba(0,0,0,.05)';for(let k=0;k<5;k++)g.fillRect(x+rg()*T,y+rg()*T,6+rg()*10,1.5);g.fillStyle='rgba(0,0,0,.06)';g.fillRect(x+31,y,1.5,T);}}
  for(const r of I.rugs){g.fillStyle=r.c;rr(g,r.x,r.y,r.w,r.h,4);g.fill();g.strokeStyle='rgba(255,230,180,.45)';g.lineWidth=3;rr(g,r.x+6,r.y+6,r.w-12,r.h-12,3);g.stroke();g.fillStyle='rgba(255,230,180,.25)';for(let k=12;k<r.w-12;k+=14)for(let j=12;j<r.h-12;j+=14)if((k+j)%28===12)g.fillRect(r.x+k,r.y+j,4,4);
    g.fillStyle='rgba(255,240,210,.6)';for(let k=4;k<r.w;k+=5){g.fillRect(r.x+k,r.y-3,1.5,3);g.fillRect(r.x+k,r.y+r.h,1.5,3);}}
  for(const f of I.furn)if(f.k==='chair'||f.k==='stool'||f.k==='cseat'||f.k==='mat'||f.k==='rope')drawFurn(f,I,g);
  for(const f of I.furn)if(!(f.k==='chair'||f.k==='stool'||f.k==='cseat'||f.k==='mat'||f.k==='rope'))drawFurn(f,I,g);
  // muri con spessore, finestre e quadri
  const wc=shade(pal.wall,-.55);g.fillStyle=wc;for(const w of I.walls)g.fillRect(w[0],w[1],w[2],w[3]);if(I.part){g.fillStyle=shade(pal.wall,-.35);for(const w of I.part)g.fillRect(w[0],w[1],w[2],w[3]);}
  g.fillStyle=pal.wall;for(const w of I.walls){if(w[2]>w[3])g.fillRect(w[0],w[1]+(w[1]%T<T/2?w[3]-2:0),w[2],2);else g.fillRect(w[0]+(w[0]%T<T/2?w[2]-2:0),w[1],2,w[3]);}
  for(const o of I.wins){const X=o.x*T,Y=o.y*T,d=o.d;const r=d===0?[X+T-7,Y+14,7,36]:d===2?[X,Y+14,7,36]:d===1?[X+14,Y+T-7,36,7]:[X+14,Y,36,7];g.fillStyle='#bfe3f5';g.fillRect(...r);g.fillStyle='rgba(255,255,255,.7)';
    if(r[2]>r[3])g.fillRect(r[0]+4,r[1]+2,10,2);else g.fillRect(r[0]+2,r[1]+4,2,10);g.strokeStyle=shade(pal.wall,-.2);g.lineWidth=1.5;g.strokeRect(r[0],r[1],r[2],r[3]);g.beginPath();if(r[2]>r[3]){g.moveTo(r[0]+r[2]/2,r[1]);g.lineTo(r[0]+r[2]/2,r[1]+r[3]);}else{g.moveTo(r[0],r[1]+r[3]/2);g.lineTo(r[0]+r[2],r[1]+r[3]/2);}g.stroke();
    g.fillStyle='rgba(255,250,220,.08)';const L=d===0?[X+T-40,Y+10,33,44]:d===2?[X+7,Y+10,33,44]:d===1?[X+10,Y+T-40,44,33]:[X+10,Y+7,44,33];g.fillRect(...L);}
  for(const o of I.pics){const X=o.x*T,Y=o.y*T,d=o.d;const r=d===0?[X+T-12,Y+20,5,24]:d===2?[X+7,Y+20,5,24]:d===1?[X+20,Y+T-12,24,5]:[X+20,Y+7,24,5];g.fillStyle='#c9a227';g.fillRect(r[0]-1,r[1]-1,r[2]+2,r[3]+2);g.fillStyle=o.c;g.fillRect(...r);g.fillStyle=o.c2;g.fillRect(r[0]+r[2]*.3,r[1]+r[3]*.3,r[2]*.4,r[3]*.4);}
  }return c;}
function prodRow(g,x,y,w,h,seed){const rg=mulberry(seed|0),C=['#e94e3c','#f2c230','#3fa35a','#2f7fbf','#ff9a2e','#c2456b','#fff3e6','#8e44ad','#16a085','#d35400'];const v=h>w;
  for(let k=0;k<(v?h:w)-3;k+=5){g.fillStyle=pickr(rg,C);v?g.fillRect(x+2,y+k+1,w-4,4):g.fillRect(x+k+1,y+2,4,h-4);}}
function drawFurn(f,I,G2){const g=G2||ctx,x=f.x,y=f.y,w=f.w,h=f.h,cx=x+w/2,cy=y+h/2,k=f.k;
  const sh=()=>{g.fillStyle='rgba(0,0,0,.22)';if(f.circle){g.beginPath();g.arc(cx+3,cy+4,f.r,0,TAU);g.fill();}else g.fillRect(x+3,y+4,w,h);};
  const box=(c,b)=>{g.fillStyle=c;g.fillRect(x,y,w,h);g.strokeStyle=b||'rgba(0,0,0,.35)';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1);};
  const disc=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(cx,cy,r,0,TAU);g.fill();};
  switch(k){
  case'chair':case'stool':case'cseat':case'seatw':{g.save();g.translate(cx,cy);g.rotate(f.a||0);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(-5,-5,13,13);g.fillStyle=f.col;if(k==='stool'){g.beginPath();g.arc(0,0,6,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.arc(-1,-1,3,0,TAU);g.fill();}
    else{rr(g,-6,-6,12,12,2);g.fill();g.fillStyle=shade(f.col,-.3);g.fillRect(-7,-6,3,12);if(k==='cseat'){g.fillStyle=shade(f.col,-.4);g.fillRect(-7,-7,14,2);g.fillRect(-7,5,14,2);}}g.restore();return;}
  case'counter':{sh();box(f.col);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x,y,w,3);g.fillStyle='rgba(0,0,0,.15)';for(let q=12;q<(w>h?w:h);q+=24)w>h?g.fillRect(x+q,y+3,1,h-3):g.fillRect(x+3,y+q,w-3,1);
    let off=10;for(const d of f.deco||[]){const px=w>h?x+off:cx,py=w>h?cy:y+off;off+=26;
      if(d==='espresso'){g.fillStyle='#c9ced4';g.fillRect(px-8,py-6,16,12);g.fillStyle='#2b2b2b';g.fillRect(px-6,py-4,4,3);g.fillRect(px+2,py-4,4,3);g.fillStyle='#e94e3c';g.beginPath();g.arc(px,py+3,1.5,0,TAU);g.fill();}
      else if(d==='register'){g.fillStyle='#2b2d33';g.fillRect(px-7,py-5,14,10);g.fillStyle='#5ee38a';g.fillRect(px-5,py-4,10,3);g.fillStyle='#c9ced4';for(let a=0;a<3;a++)g.fillRect(px-5+a*4,py,3,3);}
      else if(d==='cups'){for(let a=0;a<4;a++){g.fillStyle='#f4f4f4';g.beginPath();g.arc(px-6+a*4,py,2,0,TAU);g.fill();}}
      else if(d==='bread'){g.fillStyle='#c98f4a';g.beginPath();g.ellipse(px,py,7,4,.3,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.fillRect(px-3,py-1,6,1);}
      else if(d==='bell'){g.fillStyle='#d4ac0d';g.beginPath();g.arc(px,py,4,0,TAU);g.fill();}
      else if(d==='pc'){g.fillStyle='#1a1a1a';g.fillRect(px-8,py-5,16,10);g.fillStyle='#4aa8ff';g.fillRect(px-6,py-3,12,6);}
      else if(d==='cross'){g.fillStyle='#27ae60';g.fillRect(px-2,py-6,4,12);g.fillRect(px-6,py-2,12,4);}
      else if(d==='vetrina'){g.fillStyle='rgba(190,230,245,.6)';g.fillRect(px-10,py-6,20,12);for(let a=0;a<4;a++){g.fillStyle=pickr(mulberry(a+px|0),['#f2c4b0','#ffd23f','#c98f4a','#ff9ec4','#a0522d']);g.beginPath();g.arc(px-7+a*5,py,2.5,0,TAU);g.fill();}}}return;}
  case'bottles':{box('#3a2a22');const rg=mulberry(x*3+y|0);const v=h>w;for(let q=3;q<(v?h:w)-3;q+=5){g.fillStyle=pickr(rg,['#3fa35a','#8a3a2a','#d4ac0d','#bfe3f5','#5a2a5a','#c0392b']);v?g.fillRect(x+3,y+q,w-6,3):g.fillRect(x+q,y+3,3,h-6);}return;}
  case'table':{sh();disc(f.r,f.col);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();g.arc(cx,cy,f.r,0,TAU);g.stroke();for(let q=0;q<(f.plates||0);q++){const a=q*TAU/f.plates+.4,px=cx+Math.cos(a)*f.r*.55,py=cy+Math.sin(a)*f.r*.55;g.fillStyle='#fff';g.beginPath();g.arc(px,py,3.5,0,TAU);g.fill();g.fillStyle='#e9c46a';g.beginPath();g.arc(px,py,1.8,0,TAU);g.fill();}
    g.fillStyle='rgba(190,230,245,.8)';g.beginPath();g.arc(cx,cy,2,0,TAU);g.fill();return;}
  case'tableq':{sh();box(f.col);if(f.col!=='#f4f1ea'){g.fillStyle='rgba(255,255,255,.55)';for(let a=0;a<w;a+=6)for(let b=0;b<h;b+=6)if(((a+b)/6)%2===0)g.fillRect(x+a,y+b,6,6);}
    for(const[a,b]of[[.28,.28],[.72,.28],[.28,.72],[.72,.72]]){g.fillStyle='#fff';g.beginPath();g.arc(x+w*a,y+h*b,4,0,TAU);g.fill();g.fillStyle='#e76f51';g.beginPath();g.arc(x+w*a,y+h*b,2,0,TAU);g.fill();}
    if(f.cand){g.fillStyle='#f4e9c8';g.beginPath();g.arc(cx,cy,2,0,TAU);g.fill();}return;}
  case'pool':{sh();g.fillStyle='#5a3a22';g.fillRect(x-4,y-4,w+8,h+8);g.fillStyle=f.col;g.fillRect(x,y,w,h);g.fillStyle='#111';for(const[a,b]of[[0,0],[w/2,0],[w,0],[0,h],[w/2,h],[w,h]]){g.beginPath();g.arc(x+a,y+b,3,0,TAU);g.fill();}
    const C=['#f2c230','#2f7fbf','#e94e3c','#6b2e8a','#ff7a1a','#27ae60','#8a1a1a','#111'];C.forEach((c,q)=>{g.fillStyle=c;g.beginPath();g.arc(x+w*.6+(q%3)*4,y+h*.35+Math.floor(q/3)*4,2,0,TAU);g.fill();});g.fillStyle='#fff';g.beginPath();g.arc(x+w*.25,y+h*.5,2,0,TAU);g.fill();return;}
  case'kitchen':case'stove':{sh();box('#d9dde2');g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,y+(h>w?0:h-3),w,3);const v=h>w,L=v?h:w;for(let q=8;q<L-8;q+=28){const px=v?cx:x+q+8,py=v?y+q+8:cy;
      if((q/28|0)%2===0){g.fillStyle='#2b2b2b';g.fillRect(px-9,py-7,18,14);g.strokeStyle='#888';g.lineWidth=1;for(const[a,b]of[[-4,-3],[4,-3],[-4,3],[4,3]]){g.beginPath();g.arc(px+a,py+b,2.5,0,TAU);g.stroke();}}
      else{g.fillStyle='#bfc6cc';g.fillRect(px-8,py-6,16,12);g.fillStyle='#9aa3ab';g.fillRect(px-6,py-4,12,8);g.fillStyle='#c9ced4';g.fillRect(px-1,py-7,2,4);}}return;}
  case'fridge':{sh();box(f.col,'rgba(0,0,0,.3)');g.fillStyle='rgba(120,180,220,.35)';g.fillRect(x+2,y+2,w-4,h-4);if(I&&I.use==='super'){prodRow(g,x+3,y+3,w-6,h-6,x+y);g.fillStyle='rgba(200,235,255,.35)';g.fillRect(x+2,y+2,w-4,h-4);}g.fillStyle='#9aa0a6';g.fillRect(x+w-5,y+3,2,6);return;}
  case'shelf':{sh();box('#c9ced4');prodRow(g,x+1,y+1,w-2,h-2,f.seed);g.fillStyle='rgba(0,0,0,.15)';h>w?g.fillRect(cx-.5,y,1,h):g.fillRect(x,cy-.5,w,1);return;}
  case'checkout':{sh();box('#5d636b');g.fillStyle='#2b2b2b';f.dir?g.fillRect(x+3,y+4,w-6,h*.55):g.fillRect(x+4,y+3,w*.55,h-6);g.fillStyle='rgba(255,255,255,.2)';for(let q=0;q<6;q++)f.dir?g.fillRect(x+3,y+6+q*5,w-6,1):g.fillRect(x+6+q*5,y+3,1,h-6);
    g.fillStyle='#1a1a1a';g.fillRect(f.dir?cx-5:x+w-14,f.dir?y+h-14:cy-5,10,10);g.fillStyle='#5ee38a';g.fillRect(f.dir?cx-3:x+w-12,f.dir?y+h-12:cy-3,6,3);return;}
  case'crate':{sh();box(f.col);g.strokeStyle='rgba(0,0,0,.3)';g.beginPath();g.moveTo(x,cy);g.lineTo(x+w,cy);g.stroke();for(let q=0;q<7;q++){g.fillStyle=q%3?f.fruit:shade(f.fruit,.2);g.beginPath();g.arc(x+4+(q%4)*5.5,y+4+Math.floor(q/4)*8,3,0,TAU);g.fill();}return;}
  case'carts':{for(let q=0;q<3;q++){g.strokeStyle='#9aa0a6';g.lineWidth=1.5;g.strokeRect(x+q*4,y+q*2,22,14);g.beginPath();for(let a=4;a<22;a+=4){g.moveTo(x+q*4+a,y+q*2);g.lineTo(x+q*4+a,y+q*2+14);}g.stroke();}return;}
  case'bed':case'hbed':{sh();box(k==='hbed'?'#e9eef2':shade(f.col,-.4));g.fillStyle=k==='hbed'?'#f4f4f4':f.col;g.fillRect(x+2,y+h*.32,w-4,h*.66);g.fillStyle='rgba(255,255,255,.25)';for(let q=0;q<4;q++)g.fillRect(x+2,y+h*.32+q*h*.16,w-4,2);
    g.fillStyle='#fff';rr(g,x+4,y+4,w/2-6,h*.22,3);g.fill();if(w>36){rr(g,x+w/2+2,y+4,w/2-6,h*.22,3);g.fill();}return;}
  case'nightst':{sh();box(f.col);g.fillStyle='#ffe9a8';g.beginPath();g.arc(cx,cy,4,0,TAU);g.fill();return;}
  case'wardrobe':case'bookcase':case'shelfw':case'books':{sh();box(f.col);if(k==='wardrobe'){g.fillStyle='rgba(0,0,0,.25)';h>w?g.fillRect(x,cy,w,1):g.fillRect(cx,y,1,h);return;}
    const rg=mulberry((f.seed||x+y)|0),v=h>w;for(let q=2;q<(v?h:w)-2;q+=3.5){g.fillStyle=pickr(rg,['#c0392b','#2e86c1','#27ae60','#d4ac0d','#8e44ad','#f4f1ea','#1d1d22','#e67e22']);const t=2+rg()*(v?w-6:h-6);v?g.fillRect(x+2,y+q,t,2.6):g.fillRect(x+q,y+2,2.6,t);}return;}
  case'sofa':case'armch':{sh();if(f.circle){disc(f.r,f.col);disc(f.r*.6,shade(f.col,.15));return;}box(shade(f.col,-.25));g.fillStyle=f.col;rr(g,x+5,y+5,w-10,h-7,3);g.fill();g.fillStyle='rgba(255,255,255,.15)';for(let q=1;q<3;q++)g.fillRect(x+q*w/3,y+6,1.5,h-9);return;}
  case'ctable':{box(f.col);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x+3,y+3,w-6,3);g.fillStyle='#e94e3c';g.fillRect(cx-5,cy-3,10,6);return;}
  case'tv':{box('#111');g.fillStyle='#1d2a3a';g.fillRect(x+2,y+2,w-4,h-4);return;}
  case'ktable':{sh();box(f.col);g.fillStyle='#fff';g.beginPath();g.arc(x+12,cy,4,0,TAU);g.arc(x+w-12,cy,4,0,TAU);g.fill();g.fillStyle='#3fa35a';g.beginPath();g.arc(cx,cy,4,0,TAU);g.fill();return;}
  case'bath':{sh();box('#f4f4f4');g.fillStyle='#bfe3f5';rr(g,x+4,y+4,w-8,h-8,6);g.fill();g.fillStyle='#9aa0a6';g.fillRect(x+w-8,cy-2,4,4);return;}
  case'toilet':{sh();g.fillStyle='#f4f4f4';g.fillRect(x+2,y,w-4,6);g.beginPath();g.ellipse(cx,y+11,6,7,0,0,TAU);g.fill();g.fillStyle='#bfe3f5';g.beginPath();g.ellipse(cx,y+11,3.5,4.5,0,0,TAU);g.fill();return;}
  case'piano':{sh();box('#141418');g.fillStyle='#f4f4f4';g.fillRect(x+4,y+h-12,w-8,8);g.fillStyle='#111';for(let q=x+6;q<x+w-6;q+=6)g.fillRect(q,y+h-12,2,5);return;}
  case'plant':{sh();disc(f.r,'#8a5a3a');for(let q=0;q<6;q++){const a=q*1.05+f.v;g.fillStyle=q%2?f.col:shade(f.col,.2);g.beginPath();g.arc(cx+Math.cos(a)*5,cy+Math.sin(a)*5,6,0,TAU);g.fill();}return;}
  case'fireplace':{sh();box('#6b5a4a');g.fillStyle='#2a1d18';g.fillRect(x+w*.2,y+h*.2,w*.6,h*.6);return;}
  case'dart':{disc(8,'#1a1a1a');disc(6,'#c0392b');disc(4,'#f4f1ea');disc(1.6,'#27ae60');return;}
  case'rack':{if(f.circle){sh();g.strokeStyle='#9aa0a6';g.lineWidth=2;g.beginPath();g.arc(cx,cy,f.r,0,TAU);g.stroke();const rg=mulberry(f.seed|0);for(let q=0;q<14;q++){const a=q/14*TAU;g.fillStyle=pickr(rg,['#c0392b','#2e86c1','#f4f1ea','#1d1d22','#d4ac0d','#c2456b','#27ae60']);g.save();g.translate(cx+Math.cos(a)*f.r,cy+Math.sin(a)*f.r);g.rotate(a);g.fillRect(-2,-5,5,10);g.restore();}return;}
    sh();box('#d6453a');const rg=mulberry((f.seed||x)|0);for(let q=3;q<w-6;q+=11){g.fillStyle=pickr(rg,['#b98c5a','#a8784a','#c9a070']);g.fillRect(x+q,y+2,9,h-4);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x+q,y+h/2,9,1);}return;}
  case'techtable':{sh();box('#e8e4da');for(let q=0;q<3;q++){g.fillStyle='#1a1a1a';g.fillRect(x+5+q*16,y+6,12,16);g.fillStyle=['#4aa8ff','#5ee38a','#ffd23f'][q];g.fillRect(x+6+q*16,y+7,10,13);}return;}
  case'tech':case'tools':case'meds':case'toys':case'shoes':case'guns':case'flowerw':case'clothesw':case'mags':case'sportw':case'bread':case'display':{sh();box(k==='meds'?'#f4f4f4':k==='tools'?'#c9b090':f.col);const rg=mulberry((f.seed||x+y)|0),v=h>w,L=v?h:w;
    for(let q=4;q<L-4;q+=(k==='shoes'?9:k==='guns'?14:6)){const px=v?cx:x+q,py=v?y+q:cy;
      if(k==='tools'){g.strokeStyle=pickr(rg,['#5d636b','#c0392b','#2b2b2b']);g.lineWidth=2;g.beginPath();g.moveTo(px-3,py-3);g.lineTo(px+3,py+3);g.stroke();}
      else if(k==='shoes'){g.fillStyle=pickr(rg,['#1d1d22','#8a5a3a','#c0392b','#f4f1ea','#2e86c1']);g.beginPath();g.ellipse(px-2,py,3,1.8,0,0,TAU);g.ellipse(px+2,py,3,1.8,0,0,TAU);g.fill();}
      else if(k==='guns'){g.fillStyle='#1a1a1a';g.fillRect(px-5,py-1.5,10,3);g.fillRect(px-5,py,3,4);}
      else if(k==='flowerw'){g.fillStyle='#3f7a2a';g.beginPath();g.arc(px,py,3.5,0,TAU);g.fill();g.fillStyle=pickr(rg,['#e94e3c','#ffd23f','#ff9ec4','#f4f1ea','#9b59b6']);g.beginPath();g.arc(px,py,2,0,TAU);g.fill();}
      else if(k==='bread'){g.fillStyle=pickr(rg,['#c98f4a','#b5763a','#e0b070']);g.beginPath();g.ellipse(px,py,3,2.2,.4,0,TAU);g.fill();}
      else if(k==='meds'){g.fillStyle=pickr(rg,['#27ae60','#2e86c1','#f4f1ea','#e94e3c','#d4ac0d']);g.fillRect(px-2,py-3,4,6);}
      else if(k==='tech'){g.fillStyle='#1a1a1a';g.fillRect(px-2.5,py-3.5,5,7);g.fillStyle=pickr(rg,['#4aa8ff','#5ee38a','#ff9ec4']);g.fillRect(px-1.8,py-2.8,3.6,5);}
      else{g.fillStyle=pickr(rg,['#e94e3c','#f2c230','#3fa35a','#2f7fbf','#ff9a2e','#c2456b','#f4f1ea','#8e44ad']);g.fillRect(px-2.2,py-2.5,4.4,5);}}return;}
  case'mirror':{g.fillStyle='#bfe3f5';g.fillRect(x,y,w,h);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(x+1,y+1,w*.4,h*.3);return;}
  case'buckets':{sh();const rg=mulberry(f.seed|0);for(let q=0;q<7;q++){const a=q/7*TAU,px=cx+Math.cos(a)*f.r*.6,py=cy+Math.sin(a)*f.r*.6;g.fillStyle='#5d636b';g.beginPath();g.arc(px,py,5,0,TAU);g.fill();g.fillStyle=pickr(rg,['#e94e3c','#ffd23f','#ff9ec4','#f4f1ea','#9b59b6','#ff7a1a']);for(let j=0;j<4;j++){g.beginPath();g.arc(px+(rg()-.5)*6,py+(rg()-.5)*6,2,0,TAU);g.fill();}}return;}
  case'bike':{sh();g.strokeStyle='#1a1a1a';g.lineWidth=2;g.beginPath();g.arc(x+8,cy,7,0,TAU);g.arc(x+w-8,cy,7,0,TAU);g.stroke();g.strokeStyle=f.col;g.lineWidth=3;g.beginPath();g.moveTo(x+8,cy);g.lineTo(cx,cy-2);g.lineTo(x+w-8,cy);g.stroke();return;}
  case'balls':{sh();disc(f.r,'#5d636b');const C=['#f4f1ea','#e94e3c','#f2c230','#2f7fbf','#ff7a1a'];for(let q=0;q<6;q++){g.fillStyle=C[q%5];g.beginPath();g.arc(cx+Math.cos(q)*f.r*.5,cy+Math.sin(q)*f.r*.5,4.5,0,TAU);g.fill();}return;}
  case'toytrain':{g.strokeStyle='#8a6a49';g.lineWidth=3;g.beginPath();g.arc(cx,cy,f.r,0,TAU);g.stroke();return;}
  case'seatrow':{sh();box('#3a3f4a');for(let q=0;q<4;q++){g.fillStyle='#4f6d8a';rr(g,x+3+q*16,y+3,13,h-6,3);g.fill();}return;}
  case'board':{box('#1a1a1a');g.fillStyle='#ffd23f';for(let q=3;q<(w>h?w:h)-3;q+=6)w>h?g.fillRect(x+q,y+2,3,h-4):g.fillRect(x+2,y+q,w-4,3);return;}
  case'desk':{sh();box(f.col);if(f.cub){g.fillStyle='rgba(120,130,140,.85)';g.fillRect(x-4,y-6,w+8,4);g.fillRect(x-4,y-6,4,h+6);}
    if(f.pc){g.fillStyle='#1a1a1a';g.fillRect(cx-8,y+2,16,6);g.fillStyle='#2b2d33';g.fillRect(cx-7,y+h-8,14,5);g.fillStyle='#f4f4f4';g.fillRect(x+3,y+h-9,7,6);}g.fillStyle='#2b2b2b';g.beginPath();g.arc(cx,y+h+9,6,0,TAU);g.fill();return;}
  case'printer':case'cooler':{sh();box('#d9dde2');if(k==='cooler'){g.fillStyle='#4aa8ff';g.beginPath();g.arc(cx,cy,Math.min(w,h)/3,0,TAU);g.fill();}else{g.fillStyle='#2b2b2b';g.fillRect(x+3,y+3,w-6,4);}return;}
  case'locker':{sh();box('#5d6b7a');g.strokeStyle='rgba(0,0,0,.35)';const v=h>w;for(let q=8;q<(v?h:w);q+=10){g.beginPath();v?(g.moveTo(x,y+q),g.lineTo(x+w,y+q)):(g.moveTo(x+q,y),g.lineTo(x+q,y+h));g.stroke();}return;}
  case'cell':{g.fillStyle='rgba(40,40,46,.35)';g.fillRect(x,y,w,h);g.strokeStyle='#2b2b2b';g.lineWidth=2;const v=h>w;g.beginPath();for(let q=0;q<=(v?h:w);q+=6){v?(g.moveTo(x+(f.x%T<T/2?w:0),y+q),g.lineTo(x+(f.x%T<T/2?w:0)+(f.x%T<T/2?-4:4),y+q)):(g.moveTo(x+q,y+(f.y%T<T/2?h:0)),g.lineTo(x+q,y+(f.y%T<T/2?h:0)+(f.y%T<T/2?-4:4)));}g.stroke();g.strokeRect(x,y,w,h);g.fillStyle='#9aa0a6';g.fillRect(x+3,y+3,10,6);return;}
  case'vault':{sh();disc(f.r,'#9aa0a6');g.strokeStyle='#5d636b';g.lineWidth=4;g.beginPath();g.arc(cx,cy,f.r*.7,0,TAU);g.stroke();g.beginPath();g.moveTo(cx-10,cy);g.lineTo(cx+10,cy);g.moveTo(cx,cy-10);g.lineTo(cx,cy+10);g.stroke();return;}
  case'rope':{g.fillStyle='#c9a227';g.beginPath();g.arc(x+3,cy,3,0,TAU);g.arc(x+w-3,cy,3,0,TAU);g.fill();g.strokeStyle='#8a1a2a';g.lineWidth=2;g.beginPath();g.moveTo(x+3,cy);g.quadraticCurveTo(cx,cy+5,x+w-3,cy);g.stroke();return;}
  case'lift':{box('#9aa0a6');g.fillStyle='#c9ced4';g.fillRect(x+2,y+2,w/2-3,h-4);g.fillRect(cx+1,y+2,w/2-3,h-4);return;}
  case'luggage':{sh();box('#c9a227');g.fillStyle='#2e86c1';g.fillRect(x+3,y+4,w-6,10);g.fillStyle='#c0392b';g.fillRect(x+3,y+18,w-6,10);return;}
  case'monitor':{box('#1a1a1a');return;}
  case'curtain':{g.fillStyle='rgba(120,190,200,.55)';g.fillRect(x,y,w,h);return;}
  case'wheel':{g.strokeStyle='#2b2b2b';g.lineWidth=2;g.beginPath();g.arc(x+4,y+h,4,0,TAU);g.arc(x+w-4,y+h,4,0,TAU);g.stroke();g.fillStyle='#2e86c1';g.fillRect(x+2,y+4,w-4,h-6);return;}
  case'tread':{sh();box('#2b2b2b');g.fillStyle='#4a4f57';const v=h>w;v?g.fillRect(x+4,y+6,w-8,h-12):g.fillRect(x+6,y+4,w-12,h-8);g.fillStyle='#4aa8ff';v?g.fillRect(cx-3,y+1,6,4):g.fillRect(x+1,cy-3,4,6);return;}
  case'wbench':{sh();box('#2b2b2b');g.fillStyle='#9aa0a6';g.fillRect(x-8,cy-1,w+16,2);g.fillStyle='#1a1a1a';g.fillRect(x-10,cy-6,5,12);g.fillRect(x+w+5,cy-6,5,12);return;}
  case'mat':{g.fillStyle=f.col;g.globalAlpha=.75;rr(g,x,y,w,h,4);g.fill();g.globalAlpha=1;return;}
  case'screen':{box('#f4f4f4');return;}
  case'popcorn':{sh();box('#e94e3c');g.fillStyle='#fff3c4';g.fillRect(x+3,y+3,w-6,h-6);g.fillStyle='#f2c230';for(let q=0;q<10;q++){g.beginPath();g.arc(x+5+(q*7)%(w-8),y+5+(q*5)%(h-8),2,0,TAU);g.fill();}return;}
  case'pew':{sh();box(f.col);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,y,w,3);return;}
  case'altar':{sh();box('#e9e1cf');g.fillStyle='#c9a227';g.fillRect(x+4,y+4,w-8,4);g.fillStyle='#8a1a2a';g.fillRect(x+w*.35,y,w*.3,h);g.fillStyle='#c9a227';g.fillRect(cx-1.5,y+h*.25,3,h*.5);g.fillRect(cx-5,y+h*.38,10,3);return;}
  case'candle':{disc(f.r,'#c9a227');disc(f.r*.5,'#f4e9c8');return;}
  case'carlift':{sh();box('#3a3d44');g.fillStyle=f.col;g.fillRect(x,y,6,h);g.fillRect(x+w-6,y,6,h);if(f.car){const s=carSprite(pickr(mulberry(x|0),['berlina','pulce','saetta','pickup']),pickr(mulberry(y|0),['#2f4f7f','#8c1c2c','#d8d4cc','#5c7a5a']),false);g.drawImage(s.c,cx-s.w/2,cy-s.h/2,s.w,s.h);}return;}
  case'tires':{sh();for(let q=0;q<(w>h?w:h)/14;q++){const px=w>h?x+7+q*14:cx,py=w>h?cy:y+7+q*14;g.fillStyle='#1a1a1a';g.beginPath();g.arc(px,py,6,0,TAU);g.fill();g.fillStyle='#5d636b';g.beginPath();g.arc(px,py,2.5,0,TAU);g.fill();}return;}
  case'machine':{sh();box('#c9a227');g.fillStyle='#2b2b2b';for(let q=0;q<w;q+=12)g.fillRect(x+q,y,6,4);g.fillStyle='#5d636b';g.fillRect(x+8,y+10,w-16,h-20);g.fillStyle='#e94e3c';g.beginPath();g.arc(x+w-8,y+h-8,3,0,TAU);g.fill();return;}
  case'conveyor':{sh();box('#3a3d44');return;}
  case'forklift':{sh();box('#f2c230');g.fillStyle='#2b2b2b';g.fillRect(x+4,y+4,w-8,14);g.fillStyle='#9aa0a6';g.fillRect(x+6,y+h,4,8);g.fillRect(x+w-10,y+h,4,8);return;}
  case'barrel':{sh();disc(f.r,f.col);g.strokeStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(cx,cy,f.r*.6,0,TAU);g.stroke();return;}
  case'haystack':{sh();box('#d9b54c');g.fillStyle='rgba(120,90,30,.35)';for(let q=4;q<w;q+=8)g.fillRect(x+q,y+2,2,h-4);return;}
  case'stall':{g.strokeStyle=f.col;g.lineWidth=3;g.strokeRect(x,y,w,h);g.fillStyle='rgba(217,181,76,.5)';g.fillRect(x+2,y+2,w-4,h-4);if(f.cow){g.fillStyle=f.cc;g.beginPath();g.ellipse(cx,cy,16,9,0,0,TAU);g.fill();g.fillStyle=f.cc==='#f4f1ea'?'#2b2b2b':'#f4f1ea';g.beginPath();g.arc(cx-4,cy-2,4,0,TAU);g.fill();g.fillStyle=f.cc;g.beginPath();g.arc(cx+17,cy,6,0,TAU);g.fill();}return;}
  case'throne':{sh();box('#8a1a2a');g.fillStyle=f.col;g.fillRect(x,y,w,5);g.fillRect(x,y,4,h);g.fillRect(x+w-4,y,4,h);return;}
  case'chand':{g.strokeStyle='#c9a227';g.lineWidth=2;g.beginPath();g.arc(cx,cy,14,0,TAU);g.stroke();for(let q=0;q<8;q++){g.fillStyle='#fff3c4';g.beginPath();g.arc(cx+Math.cos(q*.785)*14,cy+Math.sin(q*.785)*14,2.5,0,TAU);g.fill();}return;}
  case'armor':{sh();disc(8,'#9aa0a6');disc(4,'#5d636b');return;}
  case'stand':{box('#9a9ea6');return;}
  default:{sh();box(f.col||'#999');}}}
function animFurn(f,I){const g=ctx;
  if(f.k==='screen'){const t=gt*.6,hue=(t*40)%360;g.fillStyle=`hsl(${hue},60%,55%)`;g.fillRect(f.x+4,f.y+2,f.w-8,f.h-4);g.fillStyle=`hsl(${(hue+120)%360},70%,60%)`;g.fillRect(f.x+4+((Math.sin(t)*.5+.5)*(f.w-40)),f.y+2,30,f.h-4);}
  else if(f.k==='conveyor'){g.fillStyle='rgba(255,255,255,.18)';const o=(gt*30)%12;for(let q=o;q<f.w-2;q+=12)g.fillRect(f.x+q,f.y+2,2,f.h-4);g.fillStyle='#b98c5a';const bx=f.x+((gt*30)%(f.w-14));g.fillRect(bx,f.y+3,12,f.h-6);}
  else if(f.k==='monitor'){g.strokeStyle='#5ee38a';g.lineWidth=1;g.beginPath();for(let q=0;q<8;q++){const yy=f.y+6+(q===4?-4:0)*(Math.sin(gt*6)>0?1:0);g.lineTo(f.x+1+q,yy);}g.stroke();}
  else if(f.k==='tv'){g.fillStyle=`rgba(${120+Math.sin(gt*3)*60|0},${140+Math.sin(gt*2.3)*60|0},220,.6)`;g.fillRect(f.x+2,f.y+2,f.w-4,f.h-4);}
  else if(f.k==='fireplace'||f.k==='candle'||f.k==='altar'&&f.cand){const cx=f.x+f.w/2,cy=f.y+f.h/2,r=f.k==='fireplace'?Math.min(f.w,f.h)*.3:3;for(let q=0;q<3;q++){g.fillStyle=['rgba(255,120,30,.8)','rgba(255,200,60,.8)','rgba(255,240,180,.9)'][q];g.beginPath();g.arc(cx+Math.sin(gt*9+q)*1.5,cy+Math.cos(gt*7+q)*1.5,r*(1-q*.28)*(.85+.15*Math.sin(gt*13+q)),0,TAU);g.fill();}}
  else if(f.k==='desk'&&f.pc){g.fillStyle=Math.sin(gt*2+f.x)>-.6?'#4aa8ff':'#5ee38a';g.fillRect(f.x+f.w/2-7,f.y+3,14,4);}}

/* posti con un bancone: si compra, si mangia, si lavora, si versa in banca, si comprano armi */
function deskUse(I){const u=I.use;if(u==='banca'||u==='armeria'||JOBS[u]||SERV[u])return true;const sh=shopFor(I);return!!(sh.stock.length||sh.serv.length||sh.job);}
