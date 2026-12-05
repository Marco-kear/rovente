/* ---------------- PERSONE: si parla con tutti, ci si scontra, si assumono scagnozzi ----------------
   Ogni passante ha un nome, un mestiere e un umore. Ci si può parlare: chiedere la strada, un lavoretto,
   offrire da bere, minacciare, insultare o, se è un tipo tosto, assumerlo. Gli scagnozzi ti seguono a piedi,
   salgono in auto se ci sono posti e sparano a chi ti attacca. */
const MESTIERI=['commessa','muratore','studente','pensionato','infermiera','cuoco','postino','impiegata','meccanico','fornaio','idraulico','barista','pescatore','insegnante','giardiniere','tassista','avvocato','parrucchiera','elettricista','musicista','pittore','contadino','ragioniere','fattorino'];
const SEATS={moto:2,pulce:2,saetta:2,bestia:2,berlina:4,taxi:4,police:4,limo:6,bus:20,furgone:3,gang:4,pickup:3,jeep:4,camper:4,camion:2,trattore:1,ambul:3,funebre:2,pompieri:4,blindato:4,gelati:2};
const seatsOf=c=>c.t.seats||SEATS[c.type]||4;
function ident(p){if(p.nm)return p;const h=hsh(p.id,7,3);p.nm=NOMI[Math.floor(h*NOMI.length)]+' '+COGN[Math.floor(hsh(p.id,8,3)*COGN.length)];p.job=MESTIERI[Math.floor(hsh(p.id,9,3)*MESTIERI.length)];
  p.mood=hsh(p.id,10,3);p.tough=p.sub!=='old'&&p.sub!=='tour'&&p.sub!=='swim'&&hsh(p.id,11,3)<.22;if(p.tough)p.job=pick(['buttafuori','ex pugile','camionista','guardia giurata','tipo losco']);return p;}
const HELLO=[['Buongiorno!','Salve, tutto bene?','Ciao! Bella giornata.'],['Mh. Ciao.','Ho fretta, scusa.','Cosa vuoi?'],['Ehi, amico!','Ciao bello, come va?','Oh, finalmente qualcuno simpatico!']];
const DEST=[['un bar','bar'],['un ristorante','risto'],['un supermercato','super'],['un negozio di sport','negozio','sport'],['una farmacia','negozio','farmacia'],['un hotel','hotel'],['l’ospedale','ospedale'],['una casa in vendita','casa','vendita'],['una banca','banca'],['una palestra','palestra']];
function talkModal(p){ident(p);S.st.chat=(S.st.chat||0)+1;const prev=p.st;if(p.goal)lifeEnd(p);p.st='wave';p.a=Math.atan2(P.ped.y-p.y,P.ped.x-p.x);p.t=30;const mood=p.mood<.25?1:p.mood>.75?2:0;
  const crew=S.crew||[],can=p.tough&&!p.hench&&crew.length<3,armed=P.weap!=='pugni'&&P.weap!=='granate';
  const opts=[['hi','👋 Saluta'],['dir','🧭 Chiedi la strada'],['job','📦 Chiedi un lavoretto'],['drink','🍷 Offri da bere ($5)'],can?['hire',`🕶️ Assumi (${fmt(250)} $ + 60 $ al giorno)`]:null,armed?['rob','🔫 Minaccia e fatti dare i soldi']:['insult','😠 Insulta'],['bye','Ciao!']].filter(Boolean);
  const h=`<h2>${esc(p.nm)}</h2><p class="sub">${esc(p.job)}${p.tough?' · sembra uno tosto':''}</p><p class="quote">«${esc(pick(HELLO[mood]))}»</p><div class="shopl">${opts.map(o=>`<button class="btn sec wide" type="button" data-o="${o[0]}" style="text-align:left">${o[1]}</button>`).join('')}</div>`;
  openModal(h,{onClose:()=>{if(p.st==='wave')p.st='walk';}});
  $('mdc').querySelectorAll('button[data-o]').forEach(b=>b.onclick=()=>{const o=b.dataset.o;
    if(o==='bye'){closeModal();return;}
    if(o==='hi'){closeModal();say(p,pick(mood===1?['Sì, ciao.','Buona giornata.']:['Ciao, a presto!','Buona giornata anche a te!','Ci si vede!']),2.5);return;}
    if(o==='dir'){$('mdc').innerHTML=`<h2>Dove vuoi andare?</h2><div class="shopl">${DEST.map((d,k)=>`<button class="btn sec wide" type="button" data-k="${k}">${esc(d[0])}</button>`).join('')}</div><button class="btn wide" id="dX" type="button">Lascia stare</button>`;
      $('dX').onclick=closeModal;$('mdc').querySelectorAll('button[data-k]').forEach(q=>q.onclick=()=>{const d=DEST[+q.dataset.k];let best=null,bd=1e18;for(const I of INTS){if(I.use!==d[1]||!I.doors.length)continue;if(d[2]==='vendita'&&!(I.home&&!I.starter&&!owns(I)))continue;if(d[2]&&d[2]!=='vendita'&&I.sub!==d[2])continue;const o2=I.doors[0],dd=D2(o2.ox,o2.oy,p.x,p.y);if(dd<bd){bd=dd;best=o2;}}
        closeModal();if(!best){say(p,'Mah, non saprei proprio.',2.5);return;}gpsSet(best.ox,best.oy);gpsT=0;say(p,pick(['È da quella parte, segui la strada!','Facile: guarda il navigatore.','Non è lontano, di là.']),3);});return;}
    if(o==='job'){closeModal();if(VT.task){say(p,'Prima finisci quello che stai facendo!',2.5);return;}const ds=doorsNear(p.x,p.y,1700,I=>I.use!=='magazzino'&&I.use!=='fabbrica').filter(q=>D2(q.ox,q.oy,p.x,p.y)>500*500);
      if(!ds.length||R()<.25){say(p,'Mi dispiace, oggi niente.',2.5);return;}const o2=pick(ds),I=INTS[o2.I],pay=Math.round(15+Math.sqrt(D2(o2.ox,o2.oy,p.x,p.y))/40);
      VT.task={x:o2.ox,y:o2.oy,pay,to:I.name,from:p.nm};gpsSet(o2.ox,o2.oy);say(p,`Porta questo pacco a ${I.name}, ti danno ${pay} $.`,3.5);toast(`Consegna a ${I.name}: segui il navigatore`,2200);return;}
    if(o==='drink'){closeModal();if(S.money<5){say(p,'Grazie, ma non hai un soldo!',2.5);return;}addMoney(-5,true);p.mood=Math.min(1,p.mood+.3);
      if(R()<.5){VT.newsT=gt+600;say(p,'Ti dico una cosa: ho visto delle valigette in giro… guarda il radar.',3.5);}else say(p,pick(['Salute! Sei a posto, tu.','Grazie! Se ti serve una mano chiedi in giro di me.','Alla tua!']),3);return;}
    if(o==='hire'){closeModal();if(S.money<250){say(p,'Senza soldi non lavoro.',2.5);return;}addMoney(-250,true);hireCrew(p);return;}
    if(o==='rob'){closeModal();if(p.tough&&R()<.5){say(p,'Ah sì? Vediamo!',2);p.st='fight';p.t=20;return;}const amt=rndi(10,90);addMoney(amt);p.st='hands';p.t=3;say(p,'Prendi tutto, non sparare!',2.5);crime(.8,p.x,p.y);return;}
    if(o==='insult'){closeModal();if(p.tough||p.mood<.3){say(p,pick(['Come ti permetti?!','Adesso ti sistemo io!']),2);p.st='fight';p.t=20;}else{say(p,pick(['Maleducato!','Ma vai a quel paese!','Che cafone…']),2.5);p.st='flee';p.t=2;p.fx=P.ped.x;p.fy=P.ped.y;}return;}});}
/* scagnozzi */
function hireCrew(p){if(!S.crew)S.crew=[];const c={nm:p.nm,shirt:p.shirt,pants:p.pants,hair:p.hair,skin:p.skin,hp:100};S.crew.push(c);p.hench=c;p.st='follow';p.goal=null;p.kind='civ';p.mis=null;
  say(p,pick(['Conta su di me, capo.','D’accordo, ti guardo le spalle.','Andiamo.']),3);toast(`${p.nm} lavora per te (paga 60 $ al giorno)`,2200);save();}
function crewPeds(){return peds.filter(p=>p.hench&&!p.gone);}
function crewSpawn(){if(!S.crew||!S.crew.length||P.car||MODE!=='play')return;const have=crewPeds();for(const c of S.crew){if(have.some(p=>p.hench===c))continue;if(P.car&&P.car.pax&&P.car.pax.includes(c))continue;
  const a=R()*TAU,x=P.ped.x+Math.cos(a)*40,y=P.ped.y+Math.sin(a)*40;if(circleWorld(x,y,7))continue;const p=mkPed(x,y,'civ');Object.assign(p,{shirt:c.shirt,pants:c.pants,hair:c.hair,skin:c.skin,nm:c.nm,hench:c,st:'follow',hp:c.hp});p.inB=P.ped.inB;}}
function crewEnter(car){car.pax=car.pax||[];for(const p of crewPeds()){if(D2(p.x,p.y,car.x,car.y)<320*320){p.st='board2';p.car=car;}}}
function crewExit(car){if(!car.pax||!car.pax.length)return;const ca=Math.cos(car.a),sa=Math.sin(car.a);car.pax.forEach((c,k)=>{const o=car.t.w/2+14+k*12,x=car.x-sa*o,y=car.y+ca*o;const p=mkPed(x,y,'civ');Object.assign(p,{shirt:c.shirt,pants:c.pants,hair:c.hair,skin:c.skin,nm:c.nm,hench:c,st:'follow',hp:c.hp});});car.pax=[];}
let crewT=0,payDay=null;
function crewUpd2(dt){if(MODE!=='play')return;crewT-=dt;if(crewT<=0){crewT=1;crewHealth();
    if(S.crew&&S.crew.length){if(!P.car&&crewPeds().length<S.crew.length)crewSpawn();for(const p of crewPeds())if(D2(p.x,p.y,focus().x,focus().y)>1100*1100&&!P.car){p.x=P.ped.x+rnd(-40,40);p.y=P.ped.y+rnd(-40,40);p.inB=P.ped.inB;}
      const day=S.day||1;if(payDay==null)payDay=day;if(day!==payDay&&ENV.tod>8){payDay=day;const cost=S.crew.length*60;if(S.money+(S.bank||0)>=cost){addMoney(-cost,true);toast(`Paga degli scagnozzi: ${cost} $`,1800);}else{toast('Non puoi pagare: gli scagnozzi se ne vanno',2200);for(const p of crewPeds()){p.hench=null;p.st='walk';}S.crew=[];}}}}}
function crewBrain(p,dt){const f=P.ped,c=p.hench;if(p.hp<c.hp)c.hp=p.hp;
  if(p.st==='board2'){const car=p.car;if(!car||car.gone||car!==P.car){p.st='follow';return;}car.pax=car.pax||[];if(car.pax.length>=seatsOf(car)-1){p.st='follow';if(!p.sayNo){p.sayNo=1;say(p,'Non c’è posto per me!',2.5);}return;}
    const d=stepTo(p,car.x,car.y,175,dt);if(d<car.t.w/2+16){car.pax.push(c);removePed(p);}return;}
  // bersaglio: chi ti attacca, i poliziotti che ti inseguono e ti vedono
  let tg=null,bd=380*380;for(const q of peds){if(q===p||isDown(q)||q.hench)continue;const hostile=q.st==='fight'||q.st==='chase'&&q.kind==='cop'&&WL.lvl>0||q.enemy;if(!hostile)continue;const d=D2(q.x,q.y,p.x,p.y);if(d<bd&&los(p.x,p.y,q.x,q.y)){bd=d;tg=q;}}
  if(tg){p.a=Math.atan2(tg.y-p.y,tg.x-p.x);p.aim=true;p.moving=false;p.shootT=(p.shootT||0)-dt;if(p.shootT<=0){p.shootT=rnd(.5,.9);const a=p.a+rnd(-.08,.08);shoot(p.x+Math.cos(a)*12,p.y+Math.sin(a)*12,a,WEAP.pistola,'P');}return;}
  p.aim=false;if(P.car){p.moving=false;return;}const k=crewPeds().indexOf(p),ang=f.a+Math.PI+(k-1)*.7,tx=f.x+Math.cos(ang)*38,ty=f.y+Math.sin(ang)*38,d=Math.hypot(tx-p.x,ty-p.y);
  if(d>26){stepTo(p,tx,ty,d>200?210:Math.min(185,40+d*1.4),dt);if(p.blk>2){p.x=tx;p.y=ty;p.blk=0;}}else{p.moving=false;p.a=f.a;}}
/* chi litiga con te */
function fightBrain(p,dt){const f=P.ped;if(P.car||P.dead||(p.t-=dt)<=0){p.st='walk';p.gx=null;return;}const d=Math.hypot(f.x-p.x,f.y-p.y);p.a=Math.atan2(f.y-p.y,f.x-p.x);
  if(d>20){stepTo(p,f.x,f.y,150,dt);return;}p.moving=false;p.pT=(p.pT||0)-dt;if(p.pT<=0){p.pT=rnd(.7,1.1);p.aimT=.2;sfxPunch();hurtPlayer(rnd(4,8));if(R()<.15)knockPlayer(Math.cos(p.a)*120,Math.sin(p.a)*120);}}
/* correndo contro qualcuno lo butti a terra */
function bumpPeds(dt){const p=P.ped;if(P.car||!p||p.st==='down'||!p.moving||IN.jm<.72&&!(IN.keys.up||IN.keys.down||IN.keys.left||IN.keys.right))return;
  for(const q of peds){if(isDown(q)||q.hench||(q.inB??null)!==(p.inB??null))continue;if(D2(q.x,q.y,p.x,p.y)<15*15){const a=Math.atan2(q.y-p.y,q.x-p.x);knock(q,Math.cos(a)*170,Math.sin(a)*170);q.t=Math.min(q.t,2.5);sfxThump(q.x,q.y);
      if(q.kind==='cop')crime(.6,q.x,q.y,true);else{crime(.12,q.x,q.y);if(R()<.4)setTimeout(()=>say(q,pick(['Ehi! Guarda dove vai!','Ahia!','Ma sei impazzito?']),2.5),800);}break;}}}
/* passeggeri visibili nell'auto */
function drawPax(c){if(!c.pax||!c.pax.length)return;const k=c.t.l/2,w=c.t.w/2;const S2=[[k*.1,w*.42],[-k*.35,-w*.42],[-k*.35,w*.42],[-k*.7,0],[-k*.7,-w*.4],[-k*.7,w*.4]];
  ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);c.pax.forEach((q,i)=>{const s=S2[i%S2.length];ctx.fillStyle=q.skin;ctx.beginPath();ctx.arc(s[0],s[1],4.2,0,TAU);ctx.fill();ctx.fillStyle=q.hair;ctx.beginPath();ctx.arc(s[0]-.5,s[1],4.4,Math.PI*.55,Math.PI*1.45);ctx.fill();});ctx.restore();}
function I_near(q){return false;}
function crewModal(p){openModal(`<h2>${esc(p.nm)}</h2><p class="sub">Scagnozzo · salute ${Math.round(p.hp)}</p><p class="quote">«${esc(pick(['Dimmi, capo.','Sono qui.','Chi devo sistemare?']))}»</p>
  <div class="row"><button class="btn sec" id="cF" type="button">Licenzia</button><button class="btn" id="cO" type="button">Andiamo</button></div>`);$('cO').onclick=closeModal;
  $('cF').onclick=()=>{closeModal();S.crew=(S.crew||[]).filter(c=>c!==p.hench);p.hench=null;p.st='walk';p.gx=null;say(p,'Come vuoi. Ciao.',2.5);save();};}
function crewHealth(){if(!S.crew)return;for(const p of peds){if(!p.hench)continue;if(p.st==='dead'){S.crew=S.crew.filter(c=>c!==p.hench);toast(`${p.nm} è morto`,2200);p.hench=null;}else if(!isDown(p)&&p.st!=='follow'&&p.st!=='board2')p.st='follow';}}
