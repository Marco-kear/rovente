/* ---------------- VITA QUOTIDIANA: fame, sete, energia, zaino, oggetti, case, lavori ----------------
   Si mangia, si beve e si dorme; nei negozi si comprano oggetti che si portano nello zaino;
   le case si comprano e servono per dormire e lasciare le cose; si può lavorare a turni. */
const ITEMS={
  panino:{n:'Panino',ic:'🥪',p:6,f:30,c:'cibo',d:'Prosciutto e formaggio'},pizza:{n:'Pizza al taglio',ic:'🍕',p:5,f:26,c:'cibo'},mela:{n:'Mela',ic:'🍎',p:1,f:8,s:4,c:'cibo'},
  banana:{n:'Banana',ic:'🍌',p:1,f:10,c:'cibo'},cioccolato:{n:'Cioccolato',ic:'🍫',p:3,f:12,e:6,c:'cibo'},cornetto:{n:'Cornetto',ic:'🥐',p:2,f:14,c:'cibo'},pane:{n:'Pagnotta',ic:'🍞',p:2,f:20,c:'cibo'},
  formaggio:{n:'Formaggio',ic:'🧀',p:5,f:24,c:'cibo'},gelato:{n:'Gelato',ic:'🍦',p:3,f:8,s:10,c:'cibo'},lasagna:{n:'Lasagna da asporto',ic:'🍝',p:9,f:46,c:'cibo'},
  pesce:{n:'Pesce fresco',ic:'🐟',p:0,sell:24,c:'pesca',d:'Lo comprano ristoranti, supermercati e il rifugio'},
  acqua:{n:'Acqua',ic:'💧',p:1,s:35,c:'bere'},succo:{n:'Succo di frutta',ic:'🧃',p:2,s:25,f:5,c:'bere'},bibita:{n:'Bibita',ic:'🥤',p:2,s:28,e:4,c:'bere'},
  caffe:{n:'Caffè da asporto',ic:'☕',p:2,s:6,e:22,c:'bere'},energy:{n:'Bevanda energetica',ic:'⚡',p:4,s:15,e:40,c:'bere'},latte:{n:'Latte',ic:'🥛',p:2,s:20,f:6,c:'bere'},
  bende:{n:'Bende',ic:'🩹',p:8,hp:20,c:'cura'},kit:{n:'Kit di pronto soccorso',ic:'💊',p:30,hp:60,c:'cura'},
  torcia:{n:'Torcia',ic:'🔦',p:12,tool:1,c:'attrezzi',d:'Di notte, a piedi, illumini la strada'},canna:{n:'Canna da pesca',ic:'🎣',p:25,tool:1,c:'attrezzi',d:'Vicino all’acqua compare PESCA'},
  ombrello:{n:'Ombrello',ic:'☂️',p:8,tool:1,c:'attrezzi',d:'Quando piove lo apri'},attrezzi:{n:'Cassetta degli attrezzi',ic:'🧰',p:30,tool:1,c:'attrezzi',d:'Vicino a un’auto rovinata compare RIPARA'},
  scarpe:{n:'Scarpe da corsa',ic:'👟',p:40,tool:1,c:'vestiti',d:'A piedi corri più veloce'},giacca:{n:'Giacca nuova',ic:'🧥',p:35,c:'vestiti',d:'Cambi aspetto: se ti cercano senza vederti, non ti riconoscono più'},
  occhiali:{n:'Occhiali da sole',ic:'🕶️',p:15,tool:1,c:'vestiti',d:'Stai benissimo'},fiori:{n:'Mazzo di fiori',ic:'💐',p:10,c:'regali',d:'Regalalo a qualcuno che passa'},
  libro:{n:'Romanzo',ic:'📖',p:12,e:12,c:'svago',d:'Leggi un’ora e ti riposi'},giornale:{n:'Giornale',ic:'📰',p:1,c:'svago',d:'Indica sul radar tre valigette nascoste'},
  gratta:{n:'Gratta e vinci',ic:'🎟️',p:5,c:'svago',d:'Forse vinci qualcosa'},telefono:{n:'Telefono',ic:'📱',p:120,tool:1,c:'elettronica',d:'Chiami un taxi che ti porta dove vuoi'},
  zainetto:{n:'Zainetto',ic:'🎒',p:25,bag:10,c:'zaini',d:'Porti fino a 10 oggetti'},zaino:{n:'Zaino',ic:'🎒',p:60,bag:16,c:'zaini',d:'Porti fino a 16 oggetti'},trekking:{n:'Zaino da montagna',ic:'🎒',p:120,bag:24,c:'zaini',d:'Porti fino a 24 oggetti'}};
/* servizi da consumare sul posto: [nome, prezzo, effetti] */
const SERV={bar:[['Caffè al banco',2,{e:22,s:5}],['Cappuccino e cornetto',4,{f:16,s:12,e:12}],['Spremuta d’arancia',3,{s:35}],['Tramezzino',4,{f:22}]],
  risto:[['Primo piatto',12,{f:45,s:5}],['Pranzo completo',22,{f:85,s:35,hp:15}],['Pizza margherita',9,{f:55}],['Acqua minerale',2,{s:40}]],
  gelateria:[['Coppetta di gelato',3,{f:8,s:14}]],cascina:[['Merenda in cascina',5,{f:35,s:20}]],ospedale:[['Visita e medicazione',100,{hp:100}]],
  hotel:[['Una notte in camera',60,{sleep:1}]],cinema:[['Biglietto del film',8,{film:1}]],palestra:[['Allenamento',10,{gym:1}]],castello:[['Visita al castello',5,{e:5,ok:'Bella vista dalle mura!'}]],terminal:[['Caffè al bar del terminal',3,{e:20,s:5}]]};
const STOCK={bar:['caffe','cornetto','panino','acqua','bibita','gratta','giornale'],risto:['pizza','lasagna','acqua'],super:['mela','banana','pane','formaggio','cioccolato','latte','acqua','succo','bibita','energy','panino','lasagna'],
  farmacia:['bende','kit','energy','acqua'],panetteria:['pane','cornetto','pizza'],gelateria:['gelato','acqua'],ferramenta:['torcia','attrezzi','canna','ombrello'],sport:['scarpe','zainetto','zaino','trekking','canna','acqua','energy'],
  moda:['giacca','occhiali','ombrello'],scarpe:['scarpe'],libreria:['libro','giornale'],edicola:['giornale','gratta','bibita','acqua','cioccolato'],elettronica:['telefono','torcia'],giocattoli:['cioccolato'],fiori:['fiori'],
  cascina:['formaggio','latte','mela','pane'],terminal:['panino','acqua','caffe','giornale'],hotel:['acqua','giornale']};
const BUYFISH={risto:1,super:1,cascina:1};
const JOBS={uffici:['Impiegato',26],super:['Cassiere',18],risto:['Cameriere',20],bar:['Barista',17],fabbrica:['Operaio',24],magazzino:['Magazziniere',20],cascina:['Bracciante',15],officina:['Meccanico',23],hotel:['Receptionist',19]};
/* stato */
const VT={warn:{},act:null,fishT:0,fish:null,newsT:0,sitP:null};
const invCount=()=>S.inv.reduce((a,q)=>a+q.n,0),invHas=id=>S.inv.some(q=>q.id===id&&q.n>0);
function invAdd(id,n){n=n||1;if(invCount()+n>S.bag){toast('Lo zaino è pieno',1500);return false;}const q=S.inv.find(q=>q.id===id);if(q)q.n+=n;else S.inv.push({id,n});hudBag();return true;}
function invTake(id,n){const q=S.inv.find(q=>q.id===id);if(!q||q.n<(n||1))return false;q.n-=n||1;if(q.n<=0)S.inv.splice(S.inv.indexOf(q),1);hudBag();return true;}
function needAdd(o){const N=S.need;if(o.f)N.f=clamp(N.f+o.f,0,100);if(o.s)N.s=clamp(N.s+o.s,0,100);if(o.e)N.e=clamp(N.e+o.e,0,100);if(o.hp){P.hp=Math.min(100,P.hp+o.hp);P.bleed=0;}hudNeeds(true);}
function homeMarks(){const out=[];for(const k of(S.homes||[]).concat(S.rent?[S.rent.id]:[])){const I=INTS[k];if(I&&I.doors[0])out.push({x:I.doors[0].ox,y:I.doors[0].oy});}return out;}
const owns=I=>!!(S.homes&&S.homes.includes(I.id)||S.rent&&S.rent.id===I.id);
/* tempo che passa (dormire, lavorare, film) */
function passHours(h,o){o=o||{};const N=S.need;ENV.tod+=h;let days=0;while(ENV.tod>=24){ENV.tod-=24;days++;}S.day=(S.day||1)+days;
  N.f=clamp(N.f-h*(o.f??3.2),0,100);N.s=clamp(N.s-h*(o.s??4.5),0,100);if(o.e!=null)N.e=clamp(N.e+o.e,0,100);
  if(WL.lvl>0&&h>=1)clearWanted();hudNeeds(true);save();}
function fadeDo(txt,fn){const f=$('fade');f.textContent=txt;f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>f.classList.remove('on'),450);},650);}
/* ---------------- interfaccia ---------------- */
function hudNeeds(force){const N=S.need;if(!N)return;for(const[k,id]of[['f','nF'],['s','nS'],['e','nE']]){const v=Math.round(N[k]),el=$(id);if(!el)continue;if(force||el._v!==v){el._v=v;el.querySelector('i').style.transform=`scaleX(${v/100})`;el.classList.toggle('low',v<22);}}}
function hudBag(){const el=$('bagN');if(el)el.textContent=`${invCount()}/${S.bag}`;if(P.ped)P.ped.bpk=S.bag>4?(S.bag>=24?'#5a6b3a':S.bag>=16?'#2f4f7f':'#d6453a'):null;}
function itemRow(id,price,btn,extra){const it=ITEMS[id];return`<div class="shopr"><span class="ic">${it.ic}</span><span class="nm"><b>${esc(it.n)}</b>${it.d?`<small>${esc(it.d)}</small>`:effTxt(it)}</span>${extra||''}<button class="btn" type="button" data-a="${btn}" data-id="${id}">${price!=null?'$ '+price:'Usa'}</button></div>`;}
function effTxt(o){const t=[];if(o.f)t.push('fame +'+o.f);if(o.s)t.push('sete +'+o.s);if(o.e)t.push('energia +'+o.e);if(o.hp)t.push('salute +'+o.hp);return t.length?`<small>${t.join(' · ')}</small>`:'';}
function shopFor(I){const s=I.use==='negozio'?I.sub:I.use;return{serv:SERV[s]||SERV[I.use]||[],stock:STOCK[s]||STOCK[I.use]||[],fish:BUYFISH[I.use]||I.bl[0].rifugio,job:JOBS[I.use]};}
function shopModal2(I){const sh=shopFor(I);let h=`<h2>${esc(I.name)}</h2><p class="sub">Contanti: <b>$ ${fmt(S.money)}</b> · Zaino ${invCount()}/${S.bag}</p><div class="shopl">`;
  sh.serv.forEach((v,k)=>{h+=`<div class="shopr"><span class="ic">${v[2].sleep?'🛏️':v[2].film?'🎬':v[2].gym?'🏋️':v[2].hp>50?'🩺':'🍽️'}</span><span class="nm"><b>${esc(v[0])}</b>${effTxt(v[2])}</span><button class="btn" type="button" data-a="serv" data-id="${k}">$ ${v[1]}</button></div>`;});
  for(const id of sh.stock)h+=itemRow(id,ITEMS[id].p,'buy');
  if(sh.fish&&invHas('pesce')){const q=S.inv.find(q=>q.id==='pesce');h+=`<div class="shopr"><span class="ic">🐟</span><span class="nm"><b>Vendi il pesce</b><small>${q.n} pesci, $ ${ITEMS.pesce.sell} l’uno</small></span><button class="btn" type="button" data-a="fish">Vendi</button></div>`;}
  if(sh.job)h+=`<div class="shopr"><span class="ic">💼</span><span class="nm"><b>Lavora un turno (4 ore)</b><small>${sh.job[0]}: $ ${sh.job[1]*4} · stanca e mette fame</small></span><button class="btn" type="button" data-a="job">Lavora</button></div>`;
  if(I.use==='banca')h+=`<div class="shopr"><span class="ic">🏦</span><span class="nm"><b>Conto in banca: $ ${fmt(S.bank||0)}</b><small>I soldi in banca non li perdi se ti arrestano o finisci all’ospedale</small></span><button class="btn" type="button" data-a="dep">Versa tutto</button><button class="btn sec" type="button" data-a="wd">Preleva</button></div>`;
  const acts=actsFor(I);acts.forEach((a,k)=>{h+=`<div class="shopr"><span class="ic">${a.ic}</span><span class="nm"><b>${esc(a.n)}</b><small>${esc(a.d)}</small></span><button class="btn" type="button" data-a="act" data-id="${k}">Vai</button></div>`;});
  h+=`</div><button class="btn wide" id="shX" type="button">Esci</button>`;openModal(h);$('shX').onclick=closeModal;
  $('mdc').querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a,id=b.dataset.id;
    if(a==='act'){acts[+id].fn();return;}
    if(a==='serv'){const v=sh.serv[+id];if(S.money<v[1]){toast('Non hai abbastanza soldi',1400);return;}addMoney(-v[1],true);sfxCash();const o=v[2];
      if(o.sleep){closeModal();S.st.sonni=(S.st.sonni||0)+1;fadeDo('Dormi…',()=>{const h=((31-ENV.tod)%24)||8;passHours(h,{e:100,f:1.2,s:1.5});P.hp=100;big('BUONGIORNO','#ffd23f','Hai dormito. Energia al massimo.');});return;}
      if(o.film){closeModal();fadeDo('Il film…',()=>{passHours(2,{e:12});toast('Bel film! Ti sei rilassato',1800);});return;}
      if(o.gym){closeModal();fadeDo('Allenamento…',()=>{passHours(1,{e:-18,f:6,s:9});S.fit=Math.min(10,(S.fit||0)+1);toast(`Forma fisica ${S.fit}/10: corri più veloce`,1800);});return;}
      S.st.serv=(S.st.serv||0)+1;needAdd(o);toast(o.ok||`${v[0]} · ${effTxt(o).replace(/<[^>]+>/g,'')}`,1700);shopModal2(I);return;}
    if(a==='buy'){const it=ITEMS[id];if(S.money<it.p){toast('Non hai abbastanza soldi',1400);return;}
      if(it.bag){if(S.bag>=it.bag){toast('Hai già uno zaino così grande',1400);return;}addMoney(-it.p,true);sfxCash();S.bag=it.bag;hudBag();toast(`${it.n}: ora porti ${it.bag} oggetti`,1800);shopModal2(I);return;}
      if(it.tool&&invHas(id)){toast('Ce l’hai già',1200);return;}if(!invAdd(id))return;addMoney(-it.p,true);sfxCash();shopModal2(I);return;}
    if(a==='fish'){const q=S.inv.find(q=>q.id==='pesce');const n=q.n;invTake('pesce',n);addMoney(n*ITEMS.pesce.sell);S.st.vpesce=(S.st.vpesce||0)+n;sfxCash();toast(`Venduti ${n} pesci`,1500);shopModal2(I);return;}
    if(a==='job'){closeModal();const j=sh.job;fadeDo(`Turno da ${j[0].toLowerCase()}…`,()=>{passHours(4,{e:-26,f:4.5,s:5.5});addMoney(j[1]*4);S.st.turni=(S.st.turni||0)+1;toast(`Turno finito: + $ ${j[1]*4}`,2000);});return;}
    if(a==='dep'){S.bank=(S.bank||0)+S.money;addMoney(-S.money,true);shopModal2(I);return;}
    if(a==='wd'){addMoney(S.bank||0);S.bank=0;shopModal2(I);return;}});}
function bagModal(){let h=`<h2>Zaino ${invCount()}/${S.bag}</h2><div class="needs3">${['f','s','e'].map(k=>`<span>${{f:'🍽️ Fame',s:'💧 Sete',e:'⚡ Energia'}[k]} <b>${Math.round(S.need[k])}</b></span>`).join('')}</div><div class="shopl">`;
  if(!S.inv.length)h+=`<p class="sub">Lo zaino è vuoto. Nei negozi compri cibo, bevande e oggetti utili: tocca il cerchio verde davanti al bancone.</p>`;
  for(const q of S.inv){const it=ITEMS[q.id];const usable=it.f||it.s||it.e||it.hp||['giacca','fiori','giornale','gratta','telefono','libro'].includes(q.id);
    h+=`<div class="shopr"><span class="ic">${it.ic}</span><span class="nm"><b>${esc(it.n)}${q.n>1?' × '+q.n:''}</b>${it.d?`<small>${esc(it.d)}</small>`:effTxt(it)}</span>${usable?`<button class="btn" type="button" data-a="use" data-id="${q.id}">Usa</button>`:''}<button class="btn sec" type="button" data-a="drop" data-id="${q.id}">Butta</button></div>`;}
  h+=`</div><button class="btn wide" id="bgX" type="button">Chiudi</button>`;openModal(h);$('bgX').onclick=closeModal;
  $('mdc').querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>{const id=b.dataset.id;if(b.dataset.a==='drop'){invTake(id);bagModal();return;}useItem(id);});}
function useItem(id){const it=ITEMS[id];
  if(it.f||it.s||it.e||it.hp){S.st.usati=(S.st.usati||0)+1;if(id==='libro'){closeModal();fadeDo('Leggi…',()=>{passHours(1,{e:12});invTake(id);});return;}invTake(id);needAdd(it);sfxCash&&0;toast(`${it.n}: ${effTxt(it).replace(/<[^>]+>/g,'')}`,1500);bagModal();return;}
  if(id==='giornale'){invTake(id);VT.newsT=gt+900;closeModal();toast('Il giornale parla di tre valigette: guarda il radar',2200);return;}
  if(id==='gratta'){invTake(id);const r=R(),w=r<.6?0:r<.85?5:r<.95?20:r<.99?100:1000;if(w){addMoney(w);sfxCash();}toast(w?`Hai vinto $ ${w}!`:'Niente, sarà per la prossima',1800);bagModal();return;}
  if(id==='giacca'){invTake(id);P.ped.shirt=pick(['#2f4f7f','#5c7a5a','#8c1c2c','#d8d4cc','#3e3e46','#b5873e']);closeModal();
    if(WL.lvl>0&&WL.unseen>.5){clearWanted();toast('Con la giacca nuova non ti riconoscono più',2200);}else toast('Giacca nuova!',1500);return;}
  if(id==='fiori'){let q=null,bd=80*80;for(const p of peds)if(p.kind==='civ'&&!isDown(p)&&D2(p.x,p.y,P.ped.x,P.ped.y)<bd){bd=D2(p.x,p.y,P.ped.x,P.ped.y);q=p;}closeModal();
    if(!q){toast('Non c’è nessuno a cui regalarli',1500);return;}invTake(id);q.st='wave';q.t=4;say(q,pick(['Per me? Grazie!','Che gentile!','Oh, che bei fiori!']),3);setTimeout(()=>{if(q.st==='wave')q.st='walk';},4000);return;}
  if(id==='telefono'){closeModal();taxiCall();return;}}
/* taxi chiamato col telefono: ti porta in un altro posto della mappa */
function taxiCall(){if(P.car){toast('Prima scendi dall’auto',1400);return;}const f=focus(),dests=[];
  for(const d of[D_BORGO,D_NEV,D_VALF,D_MARINA])dests.push({n:DIST[d].n,x:(DIST[d].VX[1]+1)*T,y:(DIST[d].HY[1]+1)*T});
  dests.push({n:'Il Porto',x:SITES.volpe.x,y:SITES.volpe.y},{n:'Centro',...X(1,2,3)},{n:'Le Colline',...X(2,1,2)},{n:'Lago Specchio',x:356*T,y:368*T},{n:'Faro dei Gabbiani',x:SITES.faro2?SITES.faro2.x:30*T,y:SITES.faro2?SITES.faro2.y:404*T});
  for(const m of homeMarks())dests.push({n:'Casa tua',x:m.x,y:m.y});
  let h=`<h2>📱 Chiama un taxi</h2><p class="sub">Ti viene a prendere e ti porta dove vuoi. Contanti: $ ${fmt(S.money)}</p><div class="shopl">`;
  dests.forEach((d,k)=>{const km=Math.hypot(d.x-f.x,d.y-f.y)/T,pr=Math.max(8,Math.round(km*.35));d.pr=pr;h+=`<div class="shopr"><span class="ic">🚕</span><span class="nm"><b>${esc(d.n)}</b><small>${Math.round(km*.06*10)/10} km</small></span><button class="btn" type="button" data-k="${k}">$ ${pr}</button></div>`;});
  h+=`</div><button class="btn wide" id="txX" type="button">Annulla</button>`;openModal(h);$('txX').onclick=closeModal;
  $('mdc').querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{const d=dests[+b.dataset.k];if(S.money<d.pr){toast('Non hai abbastanza soldi',1400);return;}closeModal();addMoney(-d.pr,true);
    fadeDo('In taxi…',()=>{const s=sidewalkNear(d.x,d.y);P.ped.inB=null;P.ped.x=s.x;P.ped.y=s.y;cam.x=s.x;cam.y=s.y;passHours(Math.min(2,Math.hypot(d.x-f.x,d.y-f.y)/T/180),{});clearChunks();});});}
function sidewalkNear(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);for(let r=0;r<8;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const t=tile(tx+dx,ty+dy);if(pedWalk(t)||t===G)return{x:(tx+dx+.5)*T,y:(ty+dy+.5)*T};}return{x,y};}
/* casa */
function homeModal(I){const mine=owns(I);
  if(!mine){openModal(`<h2>${esc(I.name)}</h2><p>Questa casa è in vendita: ${I.tiles.length} stanze tra ${esc(DIST[Math.max(0,distAt(I.bl[0].cx,I.bl[0].cy))].n)}.</p><p class="sub">Con una casa tua puoi dormire, lasciare le cose nel deposito e ritrovarla segnata sulla mappa.</p>
      <div class="row"><button class="btn sec" id="hN" type="button">No</button><button class="btn" id="hY" type="button">Compra · $ ${fmt(I.price)}</button></div>`);
    $('hN').onclick=closeModal;$('hY').onclick=()=>{if(S.money<I.price){toast('Non hai abbastanza soldi',1500);return;}addMoney(-I.price,true);sfxCash();S.homes.push(I.id);closeModal();big('CASA TUA','#5ee38a',I.name);save();};return;}
  const st=S.store[I.id]||(S.store[I.id]=[]);
  let h=`<h2>🏠 ${esc(I.name)}</h2><div class="row"><button class="btn" id="hS" type="button">🛏️ Dormi fino al mattino</button><button class="btn sec" id="hR" type="button">Riposa 2 ore</button></div><div class="row"><button class="btn sec" id="hW" type="button">👕 Guardaroba</button><button class="btn sec" id="hG" type="button">🚗 ${S.garage&&S.garage[I.id]?'Prendi l’auto':'Metti l’auto in garage'}</button>${S.homes.includes(I.id)?`<button class="btn sec" id="hV" type="button">Vendi $ ${fmt(Math.round((I.price||4000)*.8))}</button>`:''}</div><h2 style="margin-top:12px">Deposito</h2><div class="shopl">`;
  if(!st.length&&!S.inv.length)h+='<p class="sub">Il deposito è vuoto.</p>';
  for(const q of st)h+=`<div class="shopr"><span class="ic">${ITEMS[q.id].ic}</span><span class="nm"><b>${esc(ITEMS[q.id].n)} × ${q.n}</b><small>in casa</small></span><button class="btn" type="button" data-a="take" data-id="${q.id}">Prendi</button></div>`;
  for(const q of S.inv)h+=`<div class="shopr"><span class="ic">${ITEMS[q.id].ic}</span><span class="nm"><b>${esc(ITEMS[q.id].n)} × ${q.n}</b><small>nello zaino</small></span><button class="btn sec" type="button" data-a="put" data-id="${q.id}">Lascia</button></div>`;
  h+=`</div><button class="btn wide" id="hX" type="button">Chiudi</button>`;openModal(h);$('hX').onclick=closeModal;
  $('hS').onclick=()=>{closeModal();S.st.sonni=(S.st.sonni||0)+1;fadeDo('Dormi…',()=>{const h2=((31-ENV.tod)%24)||8;passHours(h2,{e:100,f:1.2,s:1.5});P.hp=100;big('BUONGIORNO','#ffd23f',`Giorno ${S.day}. Energia al massimo.`);});};
  $('hW').onclick=()=>clothesModal(false);$('hG').onclick=()=>{if(S.garage&&S.garage[I.id])garageTake(I);else{garageStore(I);homeModal(I);}};if($('hV'))$('hV').onclick=()=>{const v=Math.round((I.price||4000)*.8);S.homes=S.homes.filter(k=>k!==I.id);addMoney(v);sfxCash();closeModal();toast(`Casa venduta: + $ ${fmt(v)}`,2000);save();};
  $('hR').onclick=()=>{closeModal();fadeDo('Riposi…',()=>{passHours(2,{e:30});P.hp=Math.min(100,P.hp+20);});};
  $('mdc').querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>{const id=b.dataset.id;
    if(b.dataset.a==='take'){const q=st.find(q=>q.id===id);if(!invAdd(id,1))return;q.n--;if(q.n<=0)st.splice(st.indexOf(q),1);}
    else{invTake(id);const q=st.find(q=>q.id===id);if(q)q.n++;else st.push({id,n:1});}homeModal(I);});}
function homeSpots(I){if(!I.home)return;const c=I.furn.find(f=>f.k==='bed');if(!c)return;if(owns(I)){ctx.strokeStyle=`rgba(94,227,138,${.5+.3*Math.sin(gt*4)})`;ctx.lineWidth=3;ctx.strokeRect(c.x-4,c.y-4,c.w+8,c.h+8);}}
/* ---------------- azioni contestuali (pulsante in basso) ---------------- */
function nearWater(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(tile(tx+dx,ty+dy)!==WA)continue;const cx=clamp(x,(tx+dx)*T,(tx+dx+1)*T),cy=clamp(y,(ty+dy)*T,(ty+dy+1)*T);if(D2(x,y,cx,cy)<46*46)return{x:cx,y:cy};}return null;}
function findAct(){const p=P.ped;if(!p||P.car||P.dead||MODE!=='play')return null;
  if(VT.fish)return{k:'fishing',t:'TIRA SU'};
  let tq=null,tb=30*30;for(const q of peds){if(q.kind!=='civ'||isDown(q)||q.st==='flee'||q.st==='fight'||(q.inB??null)!==(p.inB??null)||q.staff&&q.inB!=null&&I_near(q))continue;const d=D2(q.x,q.y,p.x,p.y);if(d<tb){tb=d;tq=q;}}
  if(p.inB!=null){const I=INTS[p.inB];if(I.home&&!I.starter&&!owns(I))return{k:'buyhome',t:'VENDESI',I};if(I.home&&owns(I))return{k:'home',t:'CASA',I};
    if(I.cassa&&D2(p.x,p.y,I.cassa.x,I.cassa.y)<34*34){if(I.use==='armeria')return{k:'gun',t:'ARMERIA',I};const sh=shopFor(I);if(sh.serv.length||sh.stock.length||sh.job||I.use==='banca')return{k:'shop',t:I.use==='banca'?'BANCA':'COMPRA',I};}
    if(tq)return{k:'talk',t:'PARLA',p:tq};if(I.use==='casa'&&!I.home)return{k:'rent',t:S.rent&&S.rent.id===I.id?'CASA':'AFFITTA',I};if(actsFor(I).length||I.use==='banca')return{k:'shop',t:'ATTIVITÀ',I};return null;}
  if(tq)return{k:'talk',t:'PARLA',p:tq};
  for(const s of solids)if(s.k==='fount'&&D2(s.x,s.y,p.x,p.y)<(s.r+26)**2)return{k:'drink',t:'BEVI'};
  if(invHas('canna')){const w=nearWater(p.x,p.y);if(w)return{k:'fish',t:'PESCA',w};}
  if(invHas('attrezzi')){for(const c of cars)if(!c.dead&&!c.drv&&c.hp<c.t.hp*.8&&D2(c.x,c.y,p.x,p.y)<60*60)return{k:'fix',t:'RIPARA',c};}
  let bench=null;propsNear(p.x,p.y,q=>{if(q.t==='bench'&&!q.st&&D2(q.x,q.y,p.x,p.y)<30*30)bench=q;});if(bench)return{k:'sit',t:'SIEDITI',b:bench};
  return null;}
function doAct(){const a=VT.act;if(!a||modalOpen)return;const p=P.ped;
  if(a.k==='talk'){if(a.p.hench)crewModal(a.p);else talkModal(a.p);return;}
  if(a.k==='rent'){rentModal(a.I);return;}
  if(a.k==='shop')shopModal2(a.I);else if(a.k==='gun')shopModal();else if(a.k==='home'||a.k==='buyhome')homeModal(a.I);
  else if(a.k==='drink'){needAdd({s:100});toast('Acqua fresca della fontana',1300);}
  else if(a.k==='fish'){VT.fish={t:rnd(3.5,8),x:a.w.x,y:a.w.y,bite:0};p.a=Math.atan2(a.w.y-p.y,a.w.x-p.x);toast('Aspetta che abbocchi…',1500);}
  else if(a.k==='fishing'){const f=VT.fish;VT.fish=null;if(f.bite>0){if(invAdd('pesce')){S.st.pesci=(S.st.pesci||0)+1;toast('Preso! 🐟',1400);sfxCash();}}else toast('Troppo presto: è scappato',1400);}
  else if(a.k==='fix'){a.c.hp=Math.min(a.c.t.hp,a.c.hp+a.c.t.hp*.4);a.c.fire=0;toast('Auto rimessa in sesto',1400);sfxCp();}
  else if(a.k==='sit'){VT.sitP=a.b;p.x=a.b.x;p.y=a.b.y;p.a=a.b.a+Math.PI/2;toast('Ti siedi a riposare',1200);}}
/* ---------------- aggiornamento ---------------- */
let vitaT=0;
function vitaUpd(dt){if(MODE!=='play'||!S.need)return;const N=S.need,p=P.ped,hot=ENV.tod>11&&ENV.tod<18&&ENV.rain<.2?1.35:1;
  const run=!P.car&&p&&p.moving&&IN.jm>.72?1.7:1;
  N.f=Math.max(0,N.f-dt*100/(17*60));N.s=Math.max(0,N.s-dt*100/(11*60)*hot);N.e=Math.max(0,N.e-dt*100/(21*60)*run);
  if(VT.sitP){if(p.moving||P.car){VT.sitP=null;}else N.e=Math.min(100,N.e+dt*1.2);}
  if(N.f<=0||N.s<=0){P.hp-=dt*.9;if(P.hp<=0&&!P.dead)wasted();}
  for(const[k,t,m]of[['f',25,'Hai fame: mangia qualcosa'],['s',25,'Hai sete: bevi qualcosa'],['e',20,'Sei stanco: dormi o riposa'],['f',5,'Stai morendo di fame!'],['s',5,'Stai morendo di sete!']]){const key=k+t;if(N[k]<t&&!VT.warn[key]){VT.warn[key]=1;toast(m,2200);}else if(N[k]>t+10)VT.warn[key]=0;}
  if(VT.task&&D2(focus().x,focus().y,VT.task.x,VT.task.y)<70*70){addMoney(VT.task.pay);sfxCash();toast(`Pacco consegnato a ${VT.task.to}: + $ ${VT.task.pay}`,2000);S.st.lavoretti=(S.st.lavoretti||0)+1;VT.task=null;gpsClear();}
  // pesca: abbocca dopo un po', poi hai un secondo e mezzo per tirare
  if(VT.fish){const f=VT.fish;if(p.moving||P.car){VT.fish=null;}else{f.t-=dt;if(f.t<=0&&!f.bite){f.bite=1.6;vib(30);sfxCp();}else if(f.bite>0){f.bite-=dt;if(f.bite<=0){VT.fish=null;toast('Ha abboccato ed è scappato…',1400);}}}}
  // ombrello e torcia
  if(p){p.umb=ENV.rain>.25&&invHas('ombrello')&&p.inB==null?p.umb||'#2f4f7f':null;}
  vitaT-=dt;if(vitaT<=0){vitaT=.2;$('bN').hidden=!(P.car&&P.car.mod&&P.car.mod.nitro);const a=findAct();VT.act=a;const b=$('bX');if(b){b.hidden=!a;if(a)$('bXt').textContent=a.t;}hudNeeds();}}
function speedMul(){return(P.hp<35?.72:1)*(invHas('scarpe')?1.18:1)*(S.need&&S.need.e<=0?.62:1)*(1+(S.fit||0)*.015);}
function drawVita(){const f=VT.fish;if(f){const p=P.ped;ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x+Math.cos(p.a)*16,p.y+Math.sin(p.a)*16);ctx.lineTo(f.x,f.y+(f.bite>0?Math.sin(gt*30)*3:0));ctx.stroke();
    ctx.fillStyle='#e23b3b';ctx.beginPath();ctx.arc(f.x,f.y+(f.bite>0?Math.sin(gt*30)*3:Math.sin(gt*2)*1.2),3.5,0,TAU);ctx.fill();if(f.bite>0){ctx.strokeStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(f.x,f.y,6+((gt*20)%10),0,TAU);ctx.stroke();}}}
function radarExtra(dot){if(gt<VT.newsT){const f=focus();const c=pickups.filter(q=>q.kind==='case'&&!S.got.includes(q.id)).sort((a,b)=>D2(a.x,a.y,f.x,f.y)-D2(b.x,b.y,f.x,f.y)).slice(0,3);for(const q of c)dot(q.x,q.y,'#c9a227',4,true);}
  for(const m of homeMarks())dot(m.x,m.y,'#5ee38a',3.5,true);}
addEventListener('keydown',e=>{if(e.code==='KeyN'&&P.car)IN.N=true;if((e.code==='KeyX'||e.code==='KeyG')&&!modalOpen&&MODE==='play'){doAct();e.preventDefault();}if(e.code==='KeyI'&&!modalOpen&&MODE==='play'){bagModal();}});
function vitaStart(){if(!S.need)S.need={f:100,s:100,e:100};if(!S.inv)S.inv=[];if(!S.bag)S.bag=4;if(!S.store)S.store={};
  if(!Array.isArray(S.homes)){S.homes=[];const st=INTS.find(I=>I.starter);if(st&&S.started)S.homes.push(st.id);}
  applyLook();if(S.wp&&!GPS)gpsSet(S.wp[0],S.wp[1]);$('bX').onclick=()=>doAct();$('bN').onclick=()=>{IN.N=true;};$('bag').onclick=()=>{if(MODE==='play'&&!modalOpen)bagModal();};hudBag();hudNeeds(true);}
