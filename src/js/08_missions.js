/* ---------------- STORIA E MISSIONI ----------------
   Una sola storia in sette capitoli. Le prime missioni insegnano a vivere in città (mangiare, affittare casa,
   dormire, lavorare, comprare, guidare, parlare, giocare, la banca, i vestiti); poi il lavoro onesto,
   i debiti con il Corvo e, un passo alla volta, il crimine. Le missioni arrivano per telefono o dai contatti
   segnati sulla mappa. Ogni passo ha un controllo che evita i blocchi. */
const WHO={
  zio:{key:'zio',n:'Zio Gino',ini:'G',col:'#e0b46b',role:'tuo zio, pescatore in pensione'},
  rosa:{key:'rosa',n:'Rosa Bellini',ini:'R',col:'#ff7a1a',role:'titolare di Consegne Lampo',site:'mercato'},
  volpe:{key:'volpe',n:'La Volpe',ini:'V',col:'#ff9a2e',role:'contrabbandiere del porto',site:'volpe',d:0},
  nina:{key:'nina',n:'Nina Turbo',ini:'N',col:'#ff3d7f',role:'pilota e meccanica del Centro',site:'nina',d:1},
  dott:{key:'dott',n:'Il Dottore',ini:'D',col:'#5ee38a',role:'collezionista sulle colline',site:'dott',d:2},
  capitano:{key:'capitano',n:'Il Capitano',ini:'C',col:'#4fd0e0',role:'barche e aerei, nessuna domanda',site:'u:capitano'},
  corvo:{key:'corvo',n:'Un uomo del Corvo',ini:'?',col:'#5a5f6b',role:'i Gabbiani lavorano per lui'},
  lettera:{key:'lettera',n:'Una lettera',ini:'✉',col:'#c9c2b2',role:'senza mittente'}};
const CONTACTS=WHO;
const CHAP=['','Nuovo in città','Lavoro onesto','I debiti','Il Centro','Le Colline','Mare e cielo','Il Corvo'];
const CPS={d1a:()=>[X(1,2,2),X(1,4,3),X(1,4,6),X(1,1,7),X(1,0,4),X(1,2,1)],
  d1r:()=>[X(1,3,2),X(1,4,4),X(1,3,7),X(1,0,8),X(1,0,3),X(1,2,2)],
  d2r:()=>[X(2,3,2),X(2,3,5),X(2,1,5),X(2,0,3),X(2,0,0),X(2,2,0),X(2,2,2)],
  air:()=>[{x:300*T,y:690*T},{x:150*T,y:560*T},{x:200*T,y:420*T},{x:322*T,y:347*T},{x:420*T,y:300*T},{x:458*T,y:160*T}],
  mare:()=>[[60,618],[26,612],[9,560],[8,500],[9,450]].map(q=>waterNear(q[0]*T,q[1]*T)).concat([PT('w:faro2')])};
const CAMP=[
/* ---- 1 · NUOVO IN CITTÀ ---- */
{ch:1,who:'zio',at:'start',tut:1,t:'Il traghetto della sera',give:40,rew:400,
  b:"Eccoti, finalmente! Sono qui al Bar del Molo, a due passi dal traghetto. Usa il joystick a sinistra per camminare e segui la freccia gialla: vieni dentro, che ti offro la cena. Intanto ti ho messo 40 $ in tasca.",
  steps:[{t:'enter',site:'volpe',msg:'Entra nel Bar del Molo: segui la freccia gialla'},
    {t:'stat',k:'serv',n:1,u:'eat',msg:'Fermati sul cerchio verde davanti al bancone, tocca COMPRA e prendi da mangiare o da bere'},
    {t:'say',who:'zio',txt:"Vedi le tre barre sotto la salute? Fame, sete ed energia. Scendono col tempo: se fame o sete arrivano a zero, perdi salute. Si mangia nei bar, nei ristoranti e nei negozi; alle fontane si beve gratis. Tieni anche questi 400 $: domani cerca casa."}]},
{ch:1,who:'zio',at:'phone',tut:1,t:'Un tetto sulla testa',give:300,rew:150,
  b:"Non puoi dormire sul molo! Ti presto 300 $ per la prima settimana d'affitto. Apri la mappa toccando il radar in alto a destra (o col tasto M) e tocca il condominio segnato in giallo: comparirà la strada da seguire.",
  steps:[{t:'gps',u:'apt',skip:'rent',msg:'Apri la mappa (tocca il radar) e tocca il punto giallo per impostare la destinazione'},
    {t:'enter',u:'apt',skip:'rent',msg:'Segui la linea viola fino al condominio ed entra dalla porta'},
    {t:'chk',k:'rent',u:'apt',msg:'Dentro, tocca il pulsante AFFITTA e prendi l’appartamento'},
    {t:'say',who:'zio',txt:"Casa tua! È segnata in verde sulla mappa e sul radar. L'affitto si paga da solo ogni settimana: tieni sempre qualche soldo da parte, o ti sfrattano. Se un giorno vorrai, le case con il cartello VENDESI si comprano."}]},
{ch:1,who:'zio',at:'phone',tut:1,t:'La prima notte',rew:100,
  b:"Hai una faccia distrutta. Torna nel tuo appartamento e dormi fino al mattino: quando sei dentro casa compare il pulsante CASA. Dormendo l'energia torna al massimo, e anche la salute.",
  steps:[{t:'enter',site:'home',msg:'Torna a casa: è il punto verde sulla mappa'},
    {t:'stat',k:'sonni',n:1,msg:'Tocca CASA e scegli «Dormi fino al mattino»'}]},
{ch:1,who:'zio',at:'phone',tut:1,t:'Il primo stipendio',rew:120,
  b:"Buongiorno! Qui si lavora a turni: supermercati, bar, ristoranti, uffici, fabbriche, magazzini, officine e hotel cercano sempre qualcuno. Entra, vai al bancone e scegli «Lavora un turno»: quattro ore, pagate subito.",
  steps:[{t:'enter',u:'job',hint:'jobT',msg:'Entra in un posto di lavoro: supermercato, bar, ristorante, ufficio…'},
    {t:'stat',k:'turni',n:1,u:'job',hint:'jobT',msg:'Sul cerchio verde davanti al bancone tocca COMPRA e scegli «Lavora un turno»'},
    {t:'say',who:'zio',txt:"Lavorare stanca e mette fame: tienilo d'occhio. Ogni posto paga in modo diverso; gli uffici pagano meglio. Più avanti troverai lavori pagati molto di più… e meno onesti."}]},
{ch:1,who:'zio',at:'phone',tut:1,t:'Zaino in spalla',rew:150,
  b:"Senza zaino in tasca ci stanno quattro cose. Nei negozi di sport vendono zainetti e zaini da montagna. Poi comprati qualcosa da mangiare o da bere e consumalo per strada, quando ti serve.",
  steps:[{t:'enter',u:'sport',skip:'bag10',msg:'Entra in un negozio di sport'},
    {t:'chk',k:'bag10',u:'sport',msg:'Al bancone compra uno Zainetto'},
    {t:'chk',k:'food',u:'eat',msg:'Compra qualcosa da mangiare o da bere da tenere nello zaino'},
    {t:'stat',k:'usati',n:1,msg:'Apri lo zaino (in alto a sinistra o tasto I) e tocca «Usa»'}]},
{ch:1,who:'zio',at:'phone',tut:1,t:'Quattro chiacchiere',rew:180,
  b:"Qui la gente parla volentieri. Avvicinati a un passante e tocca PARLA: ti dice chi è e che lavoro fa. Puoi chiedere la strada o un lavoretto: spesso c'è un pacco da consegnare, pagato bene.",
  steps:[{t:'stat',k:'chat',n:2,msg:'Avvicinati a due passanti e tocca PARLA'},
    {t:'stat',k:'lavoretti',n:1,msg:'Parla con un passante, chiedi «un lavoretto» e consegna il pacco seguendo il navigatore'}]},
{ch:1,who:'zio',at:'phone',tut:1,t:'Al volante',rew:200,
  b:"Ora impara a guidare in città. Le auto parcheggiate si possono prendere… ma se qualcuno ti vede chiama la polizia: le stelle in alto dicono quanto ti cercano. Prendi un'auto e vai al distributore, poi all'officina del molo.",
  steps:[{t:'getcar',msg:"Prendi un'auto parcheggiata: avvicinati e tocca ENTRA"},
    {t:'goto',site:'gas0',inCar:true,msg:'Guida fino al Distributore del Porto'},
    {t:'goto',site:'officina',inCar:true,msg:'Ora vai all’Officina del Molo'},
    {t:'say',who:'zio',txt:"In officina puoi elaborare l'auto: motore, blindatura, nitro, neon. Se la polizia ti cerca, la Carrozzeria Lampo ti cambia colore e perdono le tracce; anche nasconderti dietro un palazzo o dentro un locale funziona."}]},
{ch:1,who:'zio',at:'phone',tut:1,t:'Serata al bar',rew:150,
  b:"Stasera si gioca! Nei bar ci sono biliardo, freccette, carte e slot. Altrove trovi altro: poligono in armeria, rigori allo stadio, allenamento in palestra, mungitura nelle stalle. Dentro tocca COMPRA o ATTIVITÀ.",
  steps:[{t:'enter',u:'bar',msg:'Entra in un bar'},{t:'stat',k:'giochi',n:1,u:'bar',msg:'Gioca a qualcosa: biliardo, freccette, slot o blackjack'}]},
{ch:1,who:'zio',at:'phone',tut:1,t:'Il conto in banca',rew:200,
  b:"Chi gira con troppi contanti rischia: se finisci all'ospedale o in cella li perdi. In banca no. La Banca Rovente è in Centro: segui il navigatore, a piedi, in auto o in taxi.",
  steps:[{t:'enter',site:'banca',msg:'Vai alla Banca Rovente, in Centro, ed entra'},{t:'chk',k:'bank',u:'bank',msg:'Allo sportello tocca BANCA e versa i soldi'}]},
{ch:1,who:'zio',at:'phone',tut:1,t:'Vestito della domenica',rew:250,
  b:"Domani ti presento una persona per un lavoro serio: vestiti bene! Nei negozi di moda compri maglie, pantaloni e cappelli. Quello che compri resta nel guardaroba di casa.",
  steps:[{t:'enter',u:'moda',msg:'Entra in un negozio di moda'},{t:'chk',k:'ward',u:'moda',msg:'Tocca ATTIVITÀ e compra un capo da indossare'},
    {t:'say',who:'zio',txt:"Elegante! Rosa Bellini, la titolare di Consegne Lampo, ti aspetta al Mercato, in Centro: la trovi sulla mappa con la R arancione. Fai il bravo."}]},
/* ---- 2 · LAVORO ONESTO ---- */
{ch:2,who:'rosa',at:'site',t:'Consegne Lampo',rew:600,
  b:"Così sei il nipote di Gino. Bene: il furgone giallo è qui fuori. Quattro consegne nel Centro, senza fretta ma senza perdere tempo: fermati accanto a ogni punto verde. Poi riportami il furgone.",
  steps:[{t:'getcar',site:'mercato',car:'furgone',col:'#f2c230',msg:'Sali sul furgone giallo'},{t:'drops',n:4,d:1,msg:'Consegna i pacchi: fermati sui punti verdi'},
    {t:'deliver',site:'mercato',msg:'Riporta il furgone al Mercato'}]},
{ch:2,who:'rosa',at:'phone',t:'Il tassista',rew:700,
  b:"Un amico tassista oggi è malato. Prendi il suo taxi alla stazione e fai tre corse: i soldi dei clienti tienili tu. Da oggi, ogni volta che sali su un taxi, puoi lavorare quando vuoi.",
  steps:[{t:'getcar',site:'taxi',car:'taxi',msg:'Prendi il taxi alla stazione dei taxi'},{t:'fare',n:3,msg:'Accompagna i clienti'}]},
{ch:2,who:'rosa',at:'phone',t:'Pesce fresco',rew:500,
  b:"Il ristorante di mio cugino vuole pesce fresco. Compra una canna in ferramenta, pesca due pesci (vicino all'acqua compare PESCA: quando abbocca, tira su) e vendili a un ristorante o a un supermercato.",
  steps:[{t:'enter',u:'ferr',skip:'canna',msg:'Entra in una ferramenta'},{t:'chk',k:'canna',u:'ferr',msg:'Compra la canna da pesca'},
    {t:'stat',k:'pesci',n:2,site:'faro',msg:'In riva all’acqua tocca PESCA; quando il galleggiante si agita, tira su'},
    {t:'stat',k:'vpesce',n:1,u:'fish',msg:'Vendi il pesce a un ristorante o a un supermercato'}]},
{ch:2,who:'rosa',at:'phone',t:'Sirene',rew:800,
  b:"L'ospedale cerca autisti per le emergenze. Prendi l'ambulanza all'Ospedale del Porto e porta due feriti all'ospedale. Con la sirena accesa il traffico si sposta.",
  steps:[{t:'getcar',site:'osp0',car:'ambul',msg:"Prendi l'ambulanza all'Ospedale del Porto"},{t:'rescue',n:2,msg:"Porta i feriti all'ospedale"}]},
{ch:2,who:'rosa',at:'phone',t:'Frutta per la montagna',rew:900,
  b:"Un camion di frutta deve arrivare a Nevalta, in montagna. Prendi l'autostrada, quella grigia e larga a quattro corsie: è la più veloce. Sui tornanti vai piano, che la frutta si ammacca!",
  steps:[{t:'getcar',site:'mercato',car:'camion',msg:'Sali sul camion al Mercato'},{t:'goto',site:'d:9',inCar:true,gps:1,fragile:.75,msg:'Porta il camion a Nevalta, in montagna: segui il navigatore'}]},
{ch:2,who:'rosa',at:'phone',t:'Pacco per l’isola',rew:900,
  b:"Un cliente di Porto Smeraldo, sull'Isola Smeralda, aspetta un pacco. Ritiralo al Mercato e portaglielo: c'è il ponte sul mare dell'autostrada, oppure il volo dall'aeroporto. Col telefono puoi chiamare un taxi.",
  steps:[{t:'pickup',site:'mercato',msg:'Ritira il pacco al Mercato'},{t:'goto',site:'d:15',gps:1,msg:'Porta il pacco a Porto Smeraldo, sull’isola'}]},
{ch:2,who:'rosa',at:'phone',t:'Il motoscafo',rew:1000,
  b:"Ultimo lavoro della settimana: al porticciolo dell'isola c'è il motoscafo della ditta. Portalo davanti alla spiaggia di Marina Chiara. In acqua si guida come un'auto, ma frena molto meno!",
  steps:[{t:'getveh',cat:'boat',type:'motoscafo',near:'isl',msg:'Sali sul motoscafo al porticciolo dell’isola'},{t:'goto',site:'w:13',veh:'boat',gps:0,msg:'Porta il motoscafo a Marina Chiara'}],
  after:{who:'lettera',txt:"«Ti ricordi il prestito per il viaggio? L'ha comprato il Corvo. Con gli interessi sono 3.000 $. Il Corvo non aspetta.» Un lavoro onesto non basta. Al Bar del Molo la Volpe cerca gente sveglia: lavori veloci, pagati bene, senza domande."}},
/* ---- 3 · I DEBITI ---- */
{ch:3,who:'volpe',at:'site',t:'Benvenuto al porto',rew:1000,
  b:"Il Corvo, eh? Brutta gente. Se vuoi pagarlo, ti servono soldi veri. Lavoretto facile: prendi un'auto, una qualsiasi, e portala all'Officina del Molo. I ragazzi la smontano in un'ora.",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'deliver',site:'officina',msg:"Porta l'auto all'Officina del Molo"}]},
{ch:3,who:'volpe',at:'site',t:'Pacco che scotta',rew:1200,
  b:"Al Magazzino 9 c'è un pacco per me. Non chiedere cosa c'è dentro. Ritiralo e portalo al Faro prima che parta la barca: hai poco tempo.",
  steps:[{t:'pickup',site:'mag0',msg:'Ritira il pacco al Magazzino 9'},{t:'goto',site:'faro',time:95,msg:'Porta il pacco al Faro'}]},
{ch:3,who:'volpe',at:'site',t:'Rottame d’oro',rew:1500,
  b:"Davanti al Magazzino 9 c'è una Berlina grigia con documenti che devono sparire. Qualcuno ti vedrà, è sicuro: seminali, oppure passa dalla Carrozzeria Lampo che ti cambia colore. Poi falla schiacciare dalla pressa del Rottamaio.",
  steps:[{t:'steal',site:'mag0',car:'berlina',col:'#8a9096',msg:'Prendi la Berlina grigia al Magazzino 9'},{t:'heat',w:2},
    {t:'crush',site:'rottami',clean:true,msg:'Semina la polizia e porta l’auto nella pressa del Rottamaio'}]},
{ch:3,who:'volpe',at:'site',t:'La prima rata',rew:300,
  b:"Il Corvo vuole la prima rata: 1.500 $. Il suo uomo ti aspetta al Faro. Se non hai abbastanza contanti, prelevali in banca. Fidati: con quella gente è meglio pagare.",
  steps:[{t:'pay',site:'faro',amt:1500,msg:'Porta 1.500 $ all’uomo del Corvo, al Faro'},
    {t:'say',who:'corvo',txt:"«Bravo ragazzo. Il resto entro un mese. Salutami lo zio… finché può ancora pescare.»"}]},
{ch:3,who:'volpe',at:'site',t:'Ferro',give:450,rew:800,
  b:"Hai sentito come parlano? Ti serve una pistola. All'Armeria del Porto compri armi e munizioni; al poligono ti alleni. Ti regalo i soldi per la prima.",
  steps:[{t:'enter',site:'arm0',msg:'Entra nell’Armeria del Porto'},{t:'chk',k:'gun',u:'arm',msg:'Al bancone tocca ARMERIA e compra un’arma da fuoco'},
    {t:'stat',k:'poligono',n:1,u:'arm',msg:'Al bancone tocca ARMERIA e scegli «Poligono di tiro»'}]},
{ch:3,who:'volpe',at:'site',t:'L’ombra',rew:1800,
  b:"Un furgone dei Gabbiani, gli uomini del Corvo, gira qui intorno. Voglio sapere dove scarica. Seguilo, ma resta a distanza: se ti vede, addio.",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'tail',car:'gang',dest:'cont0',msg:'Segui il furgone verde senza farti vedere'}]},
{ch:3,who:'volpe',at:'site',t:'Gabbiani in volo',rew:2200,
  b:"I Gabbiani fanno affari nel mio porto senza chiedere permesso. Tre furgoni verdi girano qui intorno. Voglio vederli bruciare.",
  steps:[{t:'destroy',d:0,n:3,msg:'Distruggi i furgoni dei Gabbiani'}]},
{ch:3,who:'volpe',at:'site',t:'Il guardaspalle',rew:1200,
  b:"Da solo non vai lontano. Fuori dal bar c'è Bruno, ex pugile: cerca lavoro. Parlaci e assumilo. Ti segue, sale in auto con te se c'è posto e spara a chi ti attacca. Si paga ogni giorno.",
  steps:[{t:'recruit',site:'volpe',msg:'Parla con Bruno e assumilo'}]},
{ch:3,who:'volpe',at:'site',t:'Il deposito',rew:3000,
  b:"Ora so dove scaricano: il deposito container. Ci sono sei Gabbiani armati di guardia. Porta Bruno e ripulisci il posto. Le armi giuste le trovi in armeria.",
  steps:[{t:'kill',site:'cont0',n:6,w:['pistola','pistola','mitra'],msg:'Elimina i Gabbiani al deposito container'}]},
{ch:3,who:'volpe',at:'site',t:'Consegna esplosiva',rew:3500,
  b:"Ho riempito un furgone di sorprese per i Gabbiani. Piccolo dettaglio: una volta attivata la bomba, se scendi sotto i 60 all'ora salta tutto. Portalo al deposito, poi scendi e corri.",
  steps:[{t:'getcar',site:'officina',car:'furgone',msg:"Sali sul furgone all'Officina del Molo"},{t:'bomb',site:'cont0',spd:135,msg:'Porta il furgone al deposito container'},{t:'leave',r:260,time:9,msg:'Scendi e allontanati!'}]},
{ch:3,who:'volpe',at:'site',t:'Il carico di mezzanotte',rew:5000,
  b:"Ultimo favore, poi ti presento gente in Centro. Al deposito c'è un camion pieno di merce del Corvo. Portalo al Molo Nord. Appena lo tocchi scatta l'allarme.",
  steps:[{t:'steal',site:'cont0',car:'camion',msg:'Prendi il camion al deposito container'},{t:'heat',w:3},{t:'goto',site:'molonord',inCar:true,time:140,msg:'Porta il camion al Molo Nord'}],
  after:{who:'volpe',txt:"«Hai stoffa. Nina Turbo, al Garage Neon in Centro, cerca un pilota. Dille che ti mando io.»"}},
/* ---- 4 · IL CENTRO ---- */
{ch:4,who:'nina',at:'site',t:'Giro di prova',rew:2500,
  b:"Quindi sei tu quello del porto. Vediamo come guidi: sei punti del Centro in poco più di un minuto. Se ci metti di più, torna a pescare.",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'cp',pts:'d1a',time:85,msg:'Passa da tutti i punti'}]},
{ch:4,who:'nina',at:'site',t:'Sotto il cofano',give:1500,rew:1000,
  b:"Con un'auto di serie non vinci niente. Portane una all'Officina del Molo e montale il motore potenziato o il nitro. Ti anticipo 1.500 $.",
  steps:[{t:'chk',k:'tune',site:'officina',msg:'Lascia un’auto davanti all’Officina del Molo, entra e tocca ATTIVITÀ → Elabora l’auto'}]},
{ch:4,who:'nina',at:'site',t:'La Saetta rossa',rew:3500,
  b:"In Piazza Grande è parcheggiata una Saetta rossa. È del mio ex socio, che mi deve dei soldi. Portamela al garage senza un graffio. Va bene, con pochi graffi.",
  steps:[{t:'steal',site:'piazza',car:'saetta',col:'#d0242b',msg:'Prendi la Saetta rossa in Piazza Grande'},{t:'deliver',site:'nina',minHp:.5,msg:'Portala al Garage Neon senza rovinarla'}]},
{ch:4,who:'nina',at:'site',t:'Salto nel vuoto',rew:2500,
  b:"In città qualcuno ha piazzato delle rampe sulle strade. Fammi vedere un bel salto e torna intero: le frecce gialle sull'asfalto dicono da che parte prenderle.",
  steps:[{t:'getcar',msg:"Prendi un'auto veloce"},{t:'jump',msg:'Fai un salto da una rampa'}]},
{ch:4,who:'nina',at:'site',t:'Fermalo!',rew:4000,
  b:"Un tizio mi ha soffiato il motore nuovo e scappa su una Bestia nera. Fermalo prima che sparisca: come, lo decidi tu.",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'chase',car:'bestia',col:'#1d1d22',msg:'Ferma la Bestia nera'}]},
{ch:4,who:'nina',at:'site',t:'Corsa clandestina',rew:5000,
  b:"Stanotte si corre: tre piloti, sei traguardi, niente regole. Vinci e sei dei nostri. Ti aspetto davanti al garage con un'auto veloce.",
  steps:[{t:'getcar',msg:"Prendi un'auto veloce"},{t:'goto',site:'nina',inCar:true,msg:'Vai alla partenza davanti al Garage Neon'},{t:'race',pts:'d1r',msg:'Arriva primo'}]},
{ch:4,who:'nina',at:'site',t:'Buste sparse',rew:4500,
  b:"Il mio allibratore ha perso sei buste di contanti in giro per il Centro. Recuperale prima che le trovi qualcun altro: hai due minuti e mezzo.",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'collect',n:6,time:160,d:1,msg:'Raccogli le buste di contanti'}]},
{ch:4,who:'nina',at:'site',t:'Il colpo',rew:10000,
  b:"Due amici escono dalla Banca Rovente con borse molto pesanti. Tu li carichi, semini la polizia e li porti al Covo. Facile, no?",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'goto',site:'banca',inCar:true,msg:'Vai alla Banca Rovente'},{t:'wait',site:'banca',s:4,msg:'Aspetta i complici'},{t:'heat',w:3},{t:'goto',site:'covo',inCar:true,clean:true,msg:'Semina la polizia e porta i complici al Covo'}],
  after:{who:'nina',txt:"«Niente male, pilota. Il Dottore, sulle Colline, ha sentito parlare di te. Paga bene e odia il Corvo quanto noi.»"}},
/* ---- 5 · LE COLLINE ---- */
{ch:5,who:'dott',at:'site',t:'Collezione d’epoca',rew:6000,
  b:"Colleziono automobili, sa? Mi mancano due pezzi: una Bestia blu e una Saetta gialla. Sono nelle rimesse qui intorno. Me le porti in villa, con garbo.",
  steps:[{t:'steal',site:'rim1',car:'bestia',col:'#2c3e8f',msg:'Prendi la Bestia blu alla Rimessa degli Olmi'},{t:'deliver',site:'dott',msg:'Portala alla villa'},{t:'steal',site:'rim2',car:'saetta',col:'#f2c230',msg:'Prendi la Saetta gialla alla Rimessa dei Pini'},{t:'deliver',site:'dott',msg:'Portala alla villa'}]},
{ch:5,who:'dott',at:'site',t:'Fragile',rew:5000,
  b:"Al Parco del Lago un amico le darà una cassa di bottiglie molto antiche. Guidi piano, per carità. Se si rompono, si rompe anche il nostro accordo.",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'pickup',site:'lago',inCar:true,msg:'Ritira la cassa al Parco del Lago'},{t:'goto',site:'dott',inCar:true,fragile:.35,time:125,msg:'Porta la cassa alla villa senza urti'}]},
{ch:5,who:'dott',at:'site',t:'Il gelataio',rew:4500,
  b:"Al Parco del Lago è parcheggiato un furgone dei gelati con una musichetta che mi tormenta. Lo voglio nella mia collezione, musica compresa.",
  steps:[{t:'steal',site:'lago',car:'gelati',msg:'Prendi il furgone dei gelati al Parco del Lago'},{t:'heat',w:1},{t:'deliver',site:'dott',clean:true,msg:'Semina la polizia e porta il furgone alla villa'}]},
{ch:5,who:'dott',at:'site',t:'Gara in collina',rew:7000,
  b:"Le strade delle colline sono le mie preferite. Tre giovanotti pensano di essere più veloci di lei. Mi faccia vedere che si sbagliano.",
  steps:[{t:'getcar',msg:"Prendi un'auto veloce"},{t:'goto',site:'dott',inCar:true,msg:'Vai alla partenza davanti alla villa'},{t:'race',pts:'d2r',msg:'Arriva primo'}]},
{ch:5,who:'dott',at:'site',t:'Incontro segreto',rew:6500,
  b:"Una limousine bianca sta andando a un incontro allo Stadio. Voglio sapere con chi. La segua da lontano: quella gente è molto attenta.",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'tail',car:'limo',col:'#efece4',dest:'stadio',msg:'Segui la limousine bianca senza farti vedere'}]},
{ch:5,who:'dott',at:'site',t:'I Gabbiani tornano',rew:8000,
  b:"Quei Gabbiani sono arrivati anche qui, con i loro furgoni verdi. Quattro, per la precisione. Non mi piacciono. Ci pensi lei.",
  steps:[{t:'destroy',d:2,n:4,msg:'Distruggi i furgoni dei Gabbiani'}]},
{ch:5,who:'dott',at:'site',t:'Il buon samaritano',rew:7000,
  b:"Mi serve una buona azione, per la reputazione. Prenda un'ambulanza alla Clinica delle Colline e porti tre feriti all'ospedale. Con delicatezza.",
  steps:[{t:'getcar',site:'osp2',car:'ambul',msg:"Prendi l'ambulanza alla Clinica delle Colline"},{t:'rescue',n:3,msg:"Porta i feriti all'ospedale"}]},
{ch:5,who:'dott',at:'site',t:'Occhio di falco',give:2800,rew:9000,
  b:"Il Corvo ha mandato cinque uomini nei miei vigneti. Si compri un fucile di precisione, glielo pago io, e li tolga di mezzo da lontano: da vicino sono pericolosi.",
  steps:[{t:'chk',k:'sniper',u:'arm',msg:'Compra un fucile di precisione in armeria'},{t:'kill',site:'vigna',n:5,w:['mitra','pistola','fucile'],msg:'Elimina gli uomini del Corvo nei vigneti'}],
  after:{who:'dott',txt:"«Il Corvo ha amici anche al mare. Cerchi il Capitano a Marina Chiara, sulla costa: ha barche, aerei e nessuna simpatia per i Gabbiani.»"}},
/* ---- 6 · MARE E CIELO ---- */
{ch:6,who:'capitano',at:'site',t:'Lupo di mare',rew:6000,
  b:"Il Dottore dice che sai guidare. In acqua è un'altra storia. Prendi il motoscafo qui davanti e fammi vedere come passi tra le boe fino al Faro dei Gabbiani.",
  steps:[{t:'getveh',cat:'boat',type:'motoscafo',near:'w:13',msg:'Sali sul motoscafo davanti a Marina Chiara'},{t:'cp',pts:'mare',time:170,veh:'boat',msg:'Passa tra le boe fino al Faro dei Gabbiani'}]},
{ch:6,who:'capitano',at:'site',t:'Il battesimo dell’aria',rew:8000,
  b:"Ti insegno a volare. All'aeroporto c'è un elicottero: il joystick lo sposta e sale da solo, tieni premuto SCENDI per abbassarti. Atterra sulla pista dell'Isola Smeralda. Piano!",
  steps:[{t:'getveh',cat:'heli',near:'aeroporto',msg:'Sali sull’elicottero all’aeroporto'},{t:'goto',site:'isl',veh:'heli',land:1,msg:'Atterra sulla pista dell’Isola Smeralda (tieni premuto SCENDI)'}]},
{ch:6,who:'capitano',at:'site',t:'Contrabbando in quota',rew:9000,
  b:"Sull'isola c'è il mio aereo. Passa dentro gli anelli sopra la costa e il lago, fino ai monti: i miei amici lanciano giù la merce. Poi atterra all'aeroporto. Accelera sulla pista finché decolla.",
  steps:[{t:'getveh',cat:'plane',near:'isl',msg:'Sali sull’aereo sulla pista dell’isola'},{t:'cp',pts:'air',time:260,veh:'plane',msg:'Vola dentro gli anelli'},{t:'goto',site:'pista',veh:'plane',land:1,msg:'Atterra sulla pista dell’aeroporto: allineati e tieni premuto ATTERRA'}]},
{ch:6,who:'capitano',at:'site',t:'Lo yacht del Corvo',rew:10000,
  b:"Il Corvo tiene uno yacht al porticciolo dell'isola. Rubalo e portalo davanti a Marina Chiara: la guardia costiera ti verrà dietro, tu non fermarti.",
  steps:[{t:'getveh',cat:'boat',type:'yacht',near:'isl',steal:1,msg:'Ruba lo yacht al porticciolo dell’isola'},{t:'heat',w:3},{t:'goto',site:'w:13',veh:'boat',msg:'Porta lo yacht a Marina Chiara'}]},
{ch:6,who:'capitano',at:'site',t:'Pioggia di fuoco',rew:12000,
  b:"Un elicottero del Corvo spia i miei traffici sopra la costa. Ti ho preso un lanciarazzi con sei razzi: abbattilo. Spara quando è a tiro, e occhio: ha un mitragliere.",
  ammo:{lanciarazzi:6},
  steps:[{t:'heli',site:'d:13',msg:'Abbatti l’elicottero del Corvo'}],
  after:{who:'capitano',txt:"«Il Corvo si nasconde a Borgoalto, tra le colline. Ha paura, adesso. È il momento di chiudere i conti: la Volpe ti chiamerà.»"}},
/* ---- 7 · IL CORVO ---- */
{ch:7,who:'volpe',at:'phone',t:'La talpa',rew:12000,
  b:"Uno dei miei fa il doppio gioco con il Corvo. Lo aspettano a Borgoalto, tra le colline: vai là, e quando parte con la sua berlina nera seguilo fino al covo dei Gabbiani. Poi entra e fai pulizia.",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'goto',site:'d:7',inCar:true,gps:1,msg:'Vai a Borgoalto: la talpa parte da lì'},{t:'tail',car:'berlina',col:'#1d1d22',dest:'tana',msg:'Segui la berlina nera senza farti vedere'},{t:'kill',site:'tail',n:6,w:['mitra','fucile','pistola','assalto'],msg:'Elimina i Gabbiani al covo'}]},
{ch:7,who:'volpe',at:'phone',t:'Le mura del castello',rew:15000,
  b:"Il Corvo si è chiuso nel castello sulle colline, con otto uomini e un giubbotto ciascuno. Comprati qualcosa di pesante in armeria e porta i tuoi ragazzi.",
  steps:[{t:'kill',site:'castle',n:8,armor:1,w:['assalto','mitra','fucile','cecchino'],msg:'Assalta il castello: elimina gli uomini del Corvo'}]},
{ch:7,who:'volpe',at:'phone',t:'Resa dei conti',rew:20000,
  b:"Il Corvo è scappato dal retro su una limousine blindata nera e corre verso il suo yacht, a Porto Smeraldo. Fermalo prima che ci arrivi. Con un lanciarazzi è più facile.",
  steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'chase',car:'limo',col:'#14141a',hp:3,dest:'d:15',msg:'Ferma la limousine del Corvo prima che arrivi all’isola'},{t:'heat',w:4}]},
{ch:7,who:'capitano',at:'phone',hot:1,t:'L’ultimo traghetto',rew:30000,
  b:"Tutta la polizia ti cerca. Raggiungi Porto Smeraldo, sull'isola: ti nascondo io finché si calmano le acque. In auto, in barca o in volo: basta che arrivi.",
  steps:[{t:'goto',site:'d:15',gps:1,msg:'Raggiungi Porto Smeraldo, sull’Isola Smeralda'}]}];
/* ---------------- luoghi delle missioni ---------------- */
/* campo di guida che resta sulle strade (anche quelle curve e i ponti): chi viene seguito non taglia per i campi */
const passRoad=(x,y)=>{const i=y*MW+x,t=map[i];return(t===RD||t===PK||t===PD||t===DK||tRd[i]>0)&&!solidCar(x,y);};
function roadField(tx,ty,cx,cy){const F=new Uint16Array(NTILE);F.fill(65535);let sx=Math.floor(tx/T),sy=Math.floor(ty/T),ok=false;
  for(let r=0;r<14&&!ok;r++)for(let dy=-r;dy<=r&&!ok;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;if(inMap(sx+dx,sy+dy)&&passRoad(sx+dx,sy+dy)){sx+=dx;sy+=dy;ok=true;break;}}
  if(ok){let h=0,t=0;F[ti(sx,sy)]=0;FQ[t++]=ti(sx,sy);while(h<t){const i=FQ[h++],x=i%MW,y=(i/MW)|0,d=F[i]+1;for(let k=0;k<4;k++){const nx=x+D4[k][0],ny=y+D4[k][1];if(!inMap(nx,ny))continue;const j=ny*MW+nx;if(F[j]===65535&&passRoad(nx,ny)){F[j]=d;FQ[t++]=j;}}}}
  const cxT=Math.floor(cx/T),cyT=Math.floor(cy/T);let reach=false;for(let dy=-2;dy<=2&&!reach;dy++)for(let dx=-2;dx<=2;dx++)if(inMap(cxT+dx,cyT+dy)&&F[ti(cxT+dx,cyT+dy)]!==65535){reach=true;break;}
  if(!reach)bfs(F,Math.floor(tx/T),Math.floor(ty/T),0);return F;}
function misSpawn(f,rmin,rmax){const sp=spawnRoadNear(f.x,f.y,rmin,rmax,true)||spawnRoadSpot(rmin,rmax+300);if(sp)return sp;
  for(let k=0;k<60;k++){const a=R()*TAU,r=rnd(rmin,rmax),q=reachPt(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r);if(circleWorld(q.x,q.y,16)||inView(q.x,q.y,30))continue;return{x:q.x,y:q.y,dir:((Math.round(a/(Math.PI/2))%4)+4)%4,free:1};}
  const q=reachPt(f.x+rmin,f.y);return{x:q.x,y:q.y,dir:0,free:1};}
const UT={apt:I=>I.use==='casa'&&!I.home,eat:I=>!!(SERV[I.use]&&['bar','risto','gelateria','cascina','terminal'].includes(I.use)),bar:I=>I.use==='bar',
  job:I=>!!JOBS[I.use],jobT:I=>['super','bar','risto','uffici','hotel'].includes(I.use),sport:I=>I.use==='negozio'&&I.sub==='sport',moda:I=>I.use==='negozio'&&I.sub==='moda',ferr:I=>I.use==='negozio'&&I.sub==='ferramenta',
  bank:I=>I.use==='banca',cascina:I=>I.use==='cascina'||I.use==='fienile',arm:I=>I.use==='armeria',fish:I=>!!BUYFISH[I.use],hotel:I=>I.use==='hotel',
  capitano:I=>I.use==='bar'&&distAt(I.bl[0].cx,I.bl[0].cy)===D_MARINA};
const ptCache={};
function nearestInt(test,x,y,extra){let best=null,bd=1e18;for(const I of INTS){if(!I.doors.length||!test(I)||extra&&!extra(I))continue;const o=I.doors[0],d=D2(o.ox,o.oy,x,y);if(d<bd){bd=d;best=I;}}return best;}
function waterNear(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);for(let r=0;r<60;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const X2=tx+dx,Y2=ty+dy;if(!inMap(X2,Y2)||map[ti(X2,Y2)]!==WA||tRd[ti(X2,Y2)])continue;
  let deep=0;for(const d of D8)if(tile(X2+d[0]*2,Y2+d[1]*2)===WA)deep++;if(deep>=6)return{x:(X2+.5)*T,y:(Y2+.5)*T};}return{x,y};}
function reachPt(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);for(let r=0;r<12;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const X2=tx+dx,Y2=ty+dy;if(!inMap(X2,Y2))continue;const t=map[ti(X2,Y2)];
  if((t===RD||t===PK||t===PD||t===DK||t===PZ||tRd[ti(X2,Y2)])&&!solidCar(X2,Y2)){let ok=0;for(const d of D4)if(inMap(X2+d[0],Y2+d[1])&&!solidCar(X2+d[0],Y2+d[1]))ok++;if(ok>=2)return{x:(X2+.5)*T,y:(Y2+.5)*T};}}return{x,y};}
function distCenter(d){const D=DIST[d];if(D.VX&&D.VX.length>1)return{x:(D.VX[1]+1)*T,y:(D.HY[1]+1)*T};return reachPt((D.x0+D.x1)/2*T,(D.y0+D.y1)/2*T);}
function PT(k,from){const f=from||focus();
  if(k&&typeof k==='object')return k;
  if(SITES[k]){const s=SITES[k];return{x:s.x,y:s.y,r:s.r||60,n:s.n};}
  if(k==='home'){const m=(S.rent&&INTS[S.rent.id])||(S.homes||[]).map(i=>INTS[i]).find(Boolean);if(m&&m.doors[0])return{x:m.doors[0].ox,y:m.doors[0].oy,r:50,n:'casa tua',I:m};
    const h=nearestInt(UT.hotel,f.x,f.y);return h?{x:h.doors[0].ox,y:h.doors[0].oy,r:50,n:h.name,I:h}:{x:f.x,y:f.y,r:50};}
  if(k==='tail'&&MS&&MS.tailEnd)return MS.tailEnd;
  if(k==='tana'){let best=null,bs=1e18;for(const I of INTS){if(!I.doors.length||!UT.cascina(I))continue;const o=I.doors[0],d=Math.hypot(o.ox-f.x,o.oy-f.y);if(d<2000||d>6500)continue;const sc=Math.abs(d-3300);if(sc<bs){bs=sc;best=I;}}
    if(best)return{x:best.doors[0].ox,y:best.doors[0].oy,r:120,n:'il covo',I:best};}
  if(ptCache[k])return ptCache[k];
  let p=null;
  if(k.startsWith('u:')){const u=k.slice(2),test=UT[u];let extra=null;if(u==='apt'){const cash=Math.max(S.money,300);extra=I=>rentPrice(I)<=cash;}
    const I=nearestInt(test,f.x,f.y,extra)||nearestInt(test,f.x,f.y);if(I)return{x:I.doors[0].ox,y:I.doors[0].oy,r:50,n:I.name,I};return{x:f.x,y:f.y,r:50};}
  if(k.startsWith('d:')){const c=distCenter(+k.slice(2));p={x:c.x,y:c.y,r:110,n:DIST[+k.slice(2)].n};}
  else if(k.startsWith('w:')){const q=k.slice(2),c=/^\d+$/.test(q)?distCenter(+q):SITES[q];const w=waterNear(c.x,c.y);p={x:w.x,y:w.y,r:120,n:'in acqua'};}
  else if(k==='isl'){const B=APT.find(q=>q.isl);p={x:(B.x0+B.x1)/2,y:(B.y0+B.y1)/2,r:Math.max(B.x1-B.x0,B.y1-B.y0)/2+150,n:'la pista dell’isola'};}
  else if(k==='pista'){const B=APT[0];p={x:(B.x0+B.x1)/2,y:(B.y0+B.y1)/2,r:Math.max(B.x1-B.x0,B.y1-B.y0)/2+150,n:'la pista dell’aeroporto'};}
  else if(k==='castle'){const b=blds.find(b=>b.st==='castle'&&b.keep)||blds.find(b=>b.st==='castle');p=b?Object.assign(reachPt(b.cx,b.y1+2*T),{r:150,n:'il castello'}):distCenter(D_BORGO);}
  if(p){ptCache[k]=p;return p;}
  return{x:f.x,y:f.y,r:60};}
/* ---------------- stato della campagna ---------------- */
let MS=null,FREEZE=0;const TG=[];let objHint='';
const ring={t:0,off:0,shown:0};
function tg(x,y,kind,col){TG.push({x,y,kind:kind||'ring',col:col||'#ffd23f'});}
function curM(){return CAMP[S.cmp|0]||null;}
function giverPt(m){const w=WHO[m.who];if(m.at!=='site'||!w.site)return null;return PT(w.site,{x:0,y:0});}
function startMission(i){if(i==null)i=S.cmp|0;const m=CAMP[i];if(!m)return;closeModal();
  MS={i,m,si:-1,st:null,car:null,ents:[]};P.pkg=false;ring.off=0;
  if(m.give){addMoney(m.give);toast(`${WHO[m.who].n} ti dà $ ${fmt(m.give)}`,2200);}
  if(m.ammo)for(const k in m.ammo){P.ammo[k]=(P.ammo[k]||0)+m.ammo[k];P.weap=k;hudWeapon();}
  const first=CAMP.findIndex(q=>q.ch===m.ch)===i;if(first&&!m.tut)big(`CAPITOLO ${m.ch}`,'#ffd23f',CHAP[m.ch]);
  nextStep();sfxMission();if(i===0)setTimeout(()=>toast('Se non sai cosa fare, tocca la scritta dell’obiettivo in alto',4200),3500);}
function nextStep(){$('obj').classList.remove('tap');MS.si++;if(MS.si>=MS.m.steps.length){missionPass();return;}const s=MS.m.steps[MS.si];MS.st={};objHint='';setObj(s.msg||'');showTimer(null);
  if(s.skip&&CHK[s.skip]&&CHK[s.skip].ok({})){nextStep();return;}
  const h=STEP[s.t];if(h.init)h.init(s,MS.st);if(s.gps){const p=PT(s.site||('u:'+s.u));gpsSet(p.x,p.y);}}
function missionUpd(dt){TG.length=0;
  if(MS&&MODE==='play'){const s=MS.m.steps[MS.si];objHint='';const r=STEP[s.t].upd(s,MS.st,dt);
    if(MS){if(r===1)nextStep();else if(typeof r==='string')missionFail(r);else setObj((objHint?objHint:s.msg)||'',!!objHint);}}
  if(!MS&&MODE==='play')offerUpd(dt);}
/* chi ti cerca: segnale sulla mappa (contatti) o telefonata */
function offerUpd(dt){const m=curM();if(!m){setObj('');return;}const w=WHO[m.who];
  if(m.at==='site'){$('obj').classList.remove('tap');const p=giverPt(m);TG.push({x:p.x,y:p.y,kind:'contact',col:w.col,lab:w.ini,side:true});setObj(`${w.n} ti aspetta: segui la lettera ${w.ini} sulla mappa`);
    // se sei già lì (per esempio hai appena finito un lavoro davanti al suo locale), ti chiama lui
    ring.t-=dt;if(ring.t<=0&&siteInside()===GIVSITE&&!modalOpen&&!P.dead&&WL.lvl===0){ring.t=75;briefing(m,S.cmp|0,false);}return;}
  if(m.at==='start'&&!S.intro)return;
  ring.t-=dt;setObj(`📞 ${w.n} vuole parlarti: tocca qui`);$('obj').classList.add('tap');
  if(ring.t<=0&&!modalOpen&&!P.dead&&(WL.lvl===0||m.hot)&&!(P.car&&cspd(P.car)>260&&!m.hot)){ring.t=ring.off>0?75:6;ring.off++;phoneRing();}}
function phoneRing(){const m=curM();if(!m||MS||modalOpen||MODE!=='play')return;sfxBeep(1);vib(80);briefing(m,S.cmp|0,true);}
function briefing(m,i,phone){
  const w=WHO[m.who],fails=(S.cfail&&S.cfail[i])||0,canSkip=m.tut||fails>=3;
  openModal(`<div class="who"><div class="av" style="background:${w.col}">${w.ini}</div><div><b>${phone?'📞 ':''}${esc(w.n)}</b><span>${esc(w.role)} · capitolo ${m.ch}: ${esc(CHAP[m.ch])}</span></div></div>
  <h2>${esc(m.t)}</h2><p class="quote">«${esc(m.b)}»</p><p>Paga: <span class="rew">$ ${fmt(m.rew)}</span>${m.give?` · anticipo $ ${fmt(m.give)}`:''}</p>
  <div class="row"><button class="btn sec" id="mNo" type="button">Più tardi</button>${canSkip?`<button class="btn sec" id="mSk" type="button">${m.tut?'Salta':'Salta (metà paga)'}</button>`:''}${m.tut&&(S.mi||[]).some(v=>v>0)?`<button class="btn sec" id="mSa" type="button">Salta tutto il capitolo 1</button>`:''}<button class="btn" id="mYes" type="button">${phone?'Va bene':'Accetto'}</button></div>`);
  $('mNo').onclick=()=>{closeModal();ring.t=75;};$('mYes').onclick=()=>{closeModal();startMission(i);};
  if($('mSa'))$('mSa').onclick=()=>{closeModal();const k=CAMP.findIndex(q=>q.ch===2);S.cmp=k;ring.t=3;toast('Capitolo 1 saltato',1800);save();};
  if($('mSk'))$('mSk').onclick=()=>{closeModal();if(m.give)addMoney(m.give);if(m.ammo)for(const k in m.ammo)P.ammo[k]=(P.ammo[k]||0)+m.ammo[k];campAdvance(m,m.tut?Math.round(m.rew*.5):Math.round(m.rew*.5),true);};}
function campAdvance(m,rew,skipped){const i=S.cmp|0;S.cmp=i+1;S.st.miss++;if(rew)addMoney(rew);ring.t=7;ring.off=0;
  if(!skipped){big('MISSIONE COMPIUTA','#ffd23f','+ $ '+fmt(rew));sfxWin();}else toast('Missione saltata'+(rew?`: + $ ${fmt(rew)}`:''),2000);
  if(m.ch===1&&S.cmp>=CAMP.findIndex(q=>q.ch===2)&&!S.homes.length&&!S.rent){}
  const nx=CAMP[S.cmp];
  if(m.after)setTimeout(()=>{if(MODE==='play')dlg(m.after.who,m.after.txt);},skipped?300:2600);
  if(nx&&nx.ch!==m.ch)setTimeout(()=>{if(MODE==='play'&&!MS){big(`CAPITOLO ${nx.ch}`,'#ffd23f',CHAP[nx.ch]);}},m.after?6500:3200);
  if(!nx&&!S.done){S.done=1;setTimeout(endingModal,3600);}
  save();}
function dlg(who,txt,cb){const w=WHO[who]||WHO.zio;openModal(`<div class="who"><div class="av" style="background:${w.col}">${w.ini}</div><div><b>${esc(w.n)}</b><span>${esc(w.role)}</span></div></div><p class="quote">${esc(txt)}</p><button class="btn wide" id="dlO" type="button">Continua</button>`,{onClose:cb||null});$('dlO').onclick=closeModal;}
function missionCleanup(){if(!MS)return;for(const c of cars)if(c.mis===MS){c.mis=null;c.target=false;if(c.ai&&c.ai.mode==='race')policeCalm(c);if(c.ai&&c.ai.mode==='heli')c.drv=null;if(c.parked&&c!==P.car&&!inView(c.x,c.y,50))c.keep=false;}
  for(const p of peds)if(p.mis===MS){p.mis=null;if(p.enemy&&!isDown(p)){p.enemy=0;p.st='walk';p.aim=false;}}FREEZE=0;}
function missionPass(){const m=MS.m;missionCleanup();MS=null;siteIn=siteInside();setObj('');showTimer(null);P.pkg=false;gpsClear();campAdvance(m,m.rew,false);}
function missionFail(why,silent){if(!MS)return;const i=MS.i;missionCleanup();MS=null;setObj('');showTimer(null);P.pkg=false;S.cfail=S.cfail||{};S.cfail[i]=(S.cfail[i]||0)+1;ring.t=12;ring.off=1;
  if(!silent){big('MISSIONE FALLITA','#ff4a4a',why);sfxFail();}else toast('Missione fallita: '+why.toLowerCase(),3000);
  if(S.cfail[i]===3)setTimeout(()=>toast('Puoi saltare questa missione dal contatto, con metà paga',3200),3500);save();}
function placeMisCar(type,site,col){const p=PT(site);const c=mkCar(type,p.x,p.y-8,type==='camion'?0:-Math.PI/2+(R()-.5)*.3,col);
  if(type==='camion')c.a=0;c.parked=true;c.mis=MS;c.keep=true;
  for(const o of cars)if(o!==c&&!o.mis&&D2(o.x,o.y,c.x,c.y)<90*90&&o!==P.car)removeCar(o);
  const r=circleWorld(c.x,c.y,c.t.w/2);if(r){const q=reachPt(c.x,c.y);c.x=q.x;c.y=q.y;}return c;}
const near=(s,r)=>{const f=focus(),p=PT(s);return D2(f.x,f.y,p.x,p.y)<(r||p.r)**2;};
const vehOk=(v,c)=>!v?true:!c?false:v==='boat'?!!c.t.boat:v==='heli'?c.t.fly==='heli':v==='plane'?c.t.fly==='plane':v==='fly'?!!c.t.fly:true;
const VEHN={boat:'una barca',heli:'l’elicottero',plane:'l’aereo',fly:'un velivolo'};
/* controlli di stato per i passi di tutorial */
const CHK={rent:{ok:()=>!!S.rent},bag10:{ok:()=>S.bag>=10},food:{ok:()=>S.inv.some(q=>{const it=ITEMS[q.id];return it&&(it.f||it.s)&&!it.tool;})},
  bank:{init:st=>{st.b=S.bank||0;},ok:st=>(S.bank||0)>(st.b??1e12)},ward:{init:st=>{st.b=(S.ward||[]).length;},ok:st=>(S.ward||[]).length>(st.b??1e9)},
  canna:{ok:()=>invHas('canna')},gun:{ok:()=>GUNS.some(w=>P.ammo[w]>0)},crew:{ok:()=>(S.crew||[]).length>0},
  tune:{ok:()=>[P.car,P.lastCar].some(c=>c&&c.mod&&(c.mod.eng||c.mod.nitro||c.mod.arm))},sniper:{ok:()=>(P.ammo.cecchino||0)+(P.ammo.antimat||0)+(P.ammo.caccia||0)>0},
  rocket:{ok:()=>(P.ammo.lanciarazzi||0)>0}};
function hintPlace(s,st){if(!s.u&&!s.site)return;const inside=P.ped&&P.ped.inB!=null?INTS[P.ped.inB]:null;if(inside&&s.u&&UT[s.u](inside)){if(inside.cassa&&D2(P.ped.x,P.ped.y,inside.cassa.x,inside.cassa.y)>34*34){tg(inside.cassa.x,inside.cassa.y,'ring','#5ee38a');objHint='Vai sul cerchio verde davanti al bancone';}return;}
  st.pT=(st.pT||0)-1/30;if(!st.p||st.pT<=0){st.pT=3;st.p=PT(s.site||('u:'+(s.hint||s.u)));}tg(st.p.x,st.p.y);}
const STEP={
  enter:{upd(s,st){const p=P.ped;if(P.car){if(!st.p){st.p=PT(s.site||('u:'+(s.hint||s.u)));}tg(st.p.x,st.p.y);objHint='Scendi dall’auto ed entra a piedi';return 0;}
      const I=p.inB!=null?INTS[p.inB]:null;
      if(I){if(s.site==='home'&&owns(I))return 1;if(s.site==='home'&&!S.rent&&!(S.homes||[]).length&&I.use==='hotel')return 1;
        if(s.site&&s.site!=='home'&&I.bl.some(b=>b.site===s.site))return 1;if(s.u&&UT[s.u](I))return 1;}
      st.pT=(st.pT||0)-1/30;if(!st.p||st.pT<=0){st.pT=2;st.p=PT(s.site||('u:'+(s.hint||s.u)));if(!st.gps&&D2(st.p.x,st.p.y,focus().x,focus().y)>700*700){st.gps=1;gpsSet(st.p.x,st.p.y);}}
      tg(st.p.x,st.p.y);if(st.p.n)objHint=`${s.msg} · ${st.p.n}`;return 0;}},
  stat:{init(s,st){st.b=S.st[s.k]||0;},upd(s,st){const n=(S.st[s.k]||0)-st.b;if(n>=s.n)return 1;hintPlace(s,st);if(s.n>1)objHint=`${s.msg}: ${n} su ${s.n}`;return 0;}},
  chk:{init(s,st){const c=CHK[s.k];if(c.init)c.init(st);},upd(s,st){if(CHK[s.k].ok(st))return 1;hintPlace(s,st);
      if(s.k==='bank'&&S.money<=0)objHint='Ti servono contanti da versare: lavora o fai un lavoretto';return 0;}},
  gps:{init(s,st){st.g=GPS;},upd(s,st){if(GPS&&GPS!==st.g)return 1;if(!st.p)st.p=PT('u:'+s.u);tg(st.p.x,st.p.y);return 0;}},
  say:{upd(s,st){if(st.done)return 1;if(st.open||modalOpen)return 0;st.open=1;dlg(s.who,s.txt,()=>{st.done=1;});return 0;}},
  pay:{upd(s,st){const p=PT(s.site);tg(p.x,p.y);if(S.money<s.amt){objHint=`Ti servono $ ${fmt(s.amt)} in contanti: lavora o preleva in banca`;return 0;}
      if(near(s.site)&&!modalOpen&&!(P.car&&cspd(P.car)>40)){addMoney(-s.amt,true);sfxCash();floatText(p.x,p.y-30,'- $ '+fmt(s.amt),'#ff4a4a');return 1;}return 0;}},
  recruit:{init(s,st){const p0=PT(s.site),q=sidewalkNear(p0.x+40,p0.y+50);const p=mkPed(q.x,q.y,'civ');p.mis=MS;p.st='wave';p.t=1e9;p.tough=true;p.nm='Bruno Ferri';p.job='ex pugile';p.mood=.8;p.shirt='#1d1d22';p.pants='#2b2f3a';p.hair='#2b2b2b';p.sub=null;p.umb=null;st.p=p;st.b=(S.crew||[]).length;},
    upd(s,st){if((S.crew||[]).length>st.b)return 1;const p=st.p;if(p.gone||p.st==='dead')return'Bruno non c’è più';if(p.st!=='wave'&&!p.hench&&!isDown(p)){p.st='wave';p.t=1e9;}tg(p.x,p.y,'fare','#5ee38a');
      if(S.money<250)objHint='Assumere Bruno costa 250 $: procurati i soldi';return 0;}},
  drops:{init(s,st){st.k=[];const f=focus();for(let tries=0;tries<600&&st.k.length<s.n;tries++){const p=randTile(s.d,[SW],R,60);if(!p)continue;let road=false;for(const d of D4)if(isRoad(p.x+d[0],p.y+d[1]))road=true;if(!road)continue;
        const x=(p.x+.5)*T,y=(p.y+.5)*T,d=Math.hypot(x-f.x,y-f.y);if(d<300||d>1700)continue;if(st.k.some(q=>D2(q.x,q.y,x,y)<350*350))continue;st.k.push({x,y,got:0});}},
    upd(s,st){const c=MS.car;if(!c||c.dead||c.gone)return'Il furgone è andato distrutto';if(P.car!==c){tg(c.x,c.y,'car');objHint='Torna sul furgone';return 0;}let n=0;
      for(const q of st.k){if(q.got){n++;continue;}TG.push({x:q.x,y:q.y,kind:'pkg',col:'#5ee38a'});if(D2(c.x,c.y,q.x,q.y)<95*95&&cspd(c)<70){q.got=1;n++;sfxCash();floatText(q.x,q.y-20,'Consegnato!','#5ee38a');}}
      objHint=`${s.msg}: ${n} su ${st.k.length}`;return n>=st.k.length?1:0;}},
  getveh:{init(s,st){if(P.car&&vehOk(s.cat,P.car)&&(!s.type||P.car.type===s.type)){st.c=P.car;return;}const base=PT(s.near||'aeroporto');let best=null,bd=1e18;
      for(const sl of slots){if(!sl.types)continue;const ok=sl.types.some(t=>vehOk(s.cat,{t:CT[t]}));if(!ok)continue;const d=D2(sl.x,sl.y,base.x,base.y);if(d<bd){bd=d;best=sl;}}
      const type=s.type||(s.cat==='boat'?'motoscafo':s.cat==='heli'?'elicottero':'aereo');let x=base.x,y=base.y,a=0;if(best){x=best.x;y=best.y;a=best.a;if(best.car&&best.car!==P.car)removeCar(best.car);}
      for(const o of cars)if(o!==P.car&&D2(o.x,o.y,x,y)<(CT[type].l+30)**2)removeCar(o);
      const c=mkCar(type,x,y,a);c.parked=true;c.keep=true;c.mis=MS;if(s.steal)c.target=true;st.c=c;},
    upd(s,st){const c=st.c;if(c.dead||c.gone)return'Il mezzo è andato distrutto';if(P.car===c||P.car&&vehOk(s.cat,P.car)&&(!s.type||P.car.type===s.type)){MS.car=P.car;return 1;}tg(c.x,c.y,'car');return 0;}},
  getcar:{init(s,st){if(s.site)st.car=placeMisCar(s.car,s.site,s.col);},
    upd(s,st){if(st.car){if(st.car.dead)return"L'auto è andata distrutta";if(P.car!==st.car)tg(st.car.x,st.car.y,'car');}
      if(P.car&&!P.car.t.fly&&!P.car.t.boat&&(!s.car||P.car.type===s.car)&&(!st.car||P.car===st.car)){MS.car=P.car;return 1;}
      if(s.car&&P.car&&P.car.type!==s.car)objHint='Questa non va bene: '+s.msg.toLowerCase();return 0;}},
  steal:{init(s,st){st.car=placeMisCar(s.car,s.site,s.col);},
    upd(s,st){const c=st.car;if(c.dead||c.gone)return"L'auto è andata distrutta";if(P.car===c){MS.car=c;return 1;}tg(c.x,c.y,'car');return 0;}},
  deliver:{upd(s,st){const c=MS.car,p=PT(s.site);if(!c||c.dead||c.gone)return"L'auto è andata distrutta";
      if(s.minHp&&c.hp<c.t.hp*s.minHp)return"L'auto è troppo rovinata";
      if(P.car!==c){tg(c.x,c.y,'car');objHint="Torna sull'auto";return 0;}
      tg(p.x,p.y);if(s.minHp)objHint=`${s.msg} (danni: ${Math.round((1-c.hp/c.t.hp)*100)}% su ${Math.round((1-s.minHp)*100)}%)`;
      if(s.clean&&WL.lvl>0)objHint='Prima semina la polizia, poi entra';
      if(near(s.site)&&cspd(c)<80&&!(s.clean&&WL.lvl>0)){exitCar();c.mis=null;removeCar(c);MS.car=null;floatText(p.x,p.y-30,'Consegnata!','#ffd23f');return 1;}return 0;}},
  pickup:{upd(s,st){const p=PT(s.site);tg(p.x,p.y);if(s.inCar&&!P.car){objHint="Ti serve un'auto";return 0;}
      if(near(s.site)){P.pkg=true;sfxPick();floatText(p.x,p.y-30,'Preso!','#ffd23f');return 1;}return 0;}},
  goto:{init(s,st){if(s.time)st.t=s.time;},
    upd(s,st,dt){const p=PT(s.site);
      if(s.time){st.t-=dt;showTimer(st.t);if(st.t<=0)return'Tempo scaduto';}
      if(s.fragile&&P.car){if(st.c!==P.car){st.c=P.car;st.h0=P.car.hp;}const lost=(st.h0-P.car.hp)/P.car.t.hp;if(lost>s.fragile)return s.ch||'Il carico si è rovinato';
        objHint=`${s.msg} (carico: ${Math.max(0,Math.round(100-lost/s.fragile*100))}%)`;}
      tg(p.x,p.y);
      if(s.inCar&&!P.car){objHint="Ti serve un'auto";return 0;}
      if(s.veh&&!vehOk(s.veh,P.car)){objHint=`Ti serve ${VEHN[s.veh]}`;if(MS.car&&!MS.car.dead&&!MS.car.gone)tg(MS.car.x,MS.car.y,'car');return 0;}
      if(s.clean&&WL.lvl>0)objHint='Prima semina la polizia';
      const r=p.r*(s.veh==='boat'?1.6:1);
      if(near(s.site,r)&&(!s.clean||WL.lvl===0)){if(s.land&&P.car&&(P.car.z>1||cspd(P.car)>90)){objHint=P.car.t.fly==='heli'?'Ci sei: tieni premuto SCENDI per atterrare':'Ci sei: rallenta e tocca terra';return 0;}P.pkg=false;return 1;}return 0;}},
  heat:{init(s){setWanted(Math.max(WL.lvl,s.w));},upd(){return 1;}},
  wait:{init(s,st){st.t=s.s;},upd(s,st,dt){const p=PT(s.site);tg(p.x,p.y);
      if(near(s.site,p.r+20)&&P.car){st.t-=dt;showTimer(st.t);if(st.t<=0){toast('I complici sono saliti!',1500);sfxDoor();return 1;}}else{objHint=P.car?'Entra nel cerchio e resta fermo':'Ti serve un’auto: entra nel cerchio in macchina e resta fermo';showTimer(null);}return 0;}},
  destroy:{init(s,st){st.list=[];const f=focus();const D=DIST[s.d];
      for(let k=0;k<s.n;k++){let sp=null;for(let tries=0;tries<300&&!sp;tries++){const x=D.x0+Math.floor(R()*(D.x1-D.x0)),y=Y0+Math.floor(R()*(Y1-Y0));
          if(!isRoad(x,y)||isX(x,y)||tBr[ti(x,y)]>=0)continue;const dir=laneDirAt(x,y);if(dir<0)continue;const lc=laneCoord(dir,x,y),px=dir%2?lc:(x+.5)*T,py=dir%2?(y+.5)*T:lc;
          if(D2(px,py,f.x,f.y)<600*600||inView(px,py,60))continue;if(st.list.some(c=>D2(c.x,c.y,px,py)<900*900))continue;sp={x:px,y:py,dir};}
        if(!sp){const q=spawnRoadSpot(500,1400);if(q)sp=q;}
        if(!sp)continue;const c=mkCar('gang',sp.x,sp.y,sp.dir*Math.PI/2);trafficAI(c,sp.dir,rnd(170,215));c.mis=MS;c.target=true;c.keep=true;st.list.push(c);}
      st.n=st.list.length;},
    upd(s,st){let alive=0;for(const c of st.list){if(c.gone){if(!c.dead)continue;}if(!c.dead){alive++;tg(c.x,c.y,'kill','#ff4a4a');if(c.ai&&c.hp<c.t.hp)c.ai.panic=2;}}
      objHint=`${s.msg}: ${st.n-alive} su ${st.n}`;if(alive===0)return 1;return 0;}},
  cp:{init(s,st){st.k=0;st.t=s.time;st.pts=CPS[s.pts]();},
    upd(s,st,dt){const ok=s.veh?vehOk(s.veh,P.car):!!P.car;if(!ok)objHint=s.veh?`Ti serve ${VEHN[s.veh]}`:"Ti serve un'auto";
      st.t-=dt;showTimer(st.t);if(st.t<=0)return'Tempo scaduto';
      const p=st.pts[st.k];tg(p.x,p.y,s.veh==='plane'||s.veh==='heli'?'cp':'cp');if(st.pts[st.k+1])TG.push({x:st.pts[st.k+1].x,y:st.pts[st.k+1].y,kind:'cp2',col:'#ffd23f'});
      if(ok)objHint=`${s.msg}: ${st.k} su ${st.pts.length}`;
      const f=focus(),rr=s.veh==='plane'?190:s.veh==='boat'?150:115;if(ok&&D2(f.x,f.y,p.x,p.y)<rr*rr){st.k++;sfxCp();if(st.k>=st.pts.length)return 1;}return 0;}},
  race:{init(s,st){st.k=0;st.pts=CPS[s.pts]();st.F=st.pts.map(p=>{const F=new Uint16Array(NTILE);bfs(F,Math.floor(p.x/T),Math.floor(p.y/T),0);return F;});
      st.cd=3.6;FREEZE=1;st.riv=[];const c0=P.car,ca=Math.cos(c0.a),sa=Math.sin(c0.a);
      const offs=[[0,-60],[-80,0],[-80,-60],[-160,0],[-160,-60],[80,-60],[0,60],[-80,60]];
      const cols=['#16a3a3','#ff7a1a','#9b59b6'],types=['saetta','bestia','saetta'];
      for(const[u,v]of offs){if(st.riv.length>=3)break;const x=c0.x+ca*u-sa*v,y=c0.y+sa*u+ca*v;let ok=true;
        for(let k=-1;k<=1;k++)if(circleWorld(x+ca*k*14,y+sa*k*14,15))ok=false;for(const o of cars)if(o!==c0&&D2(o.x,o.y,x,y)<55*55)ok=false;if(!ok)continue;
        const i=st.riv.length,r=mkCar(types[i],x,y,c0.a,cols[i]);r.mis=MS;r.keep=true;r.drv='ai';r.ai={mode:'race',k:0,stuck:0,rev:0,F:st.F,pts:st.pts,hold:true};st.riv.push(r);}
      for(const o of cars)if(!o.mis&&o!==c0&&D2(o.x,o.y,c0.x,c0.y)<200*200&&o.ai&&o.ai.mode==='traffic')removeCar(o);},
    upd(s,st,dt){
      if(st.cd>0){const before=Math.ceil(st.cd);st.cd-=dt;const now=Math.ceil(st.cd);if(P.car){P.car.vx*=.8;P.car.vy*=.8;}
        if(now!==before||!st.shown){st.shown=1;if(now>0){big(String(now),'#ffd23f','');sfxBeep(0);}else{big('VIA!','#5ee38a','');sfxBeep(1);FREEZE=0;for(const r of st.riv)r.ai.hold=false;setTimeout(bigOff,700);}}
        return 0;}
      if(!P.car)objHint="Risali in macchina!";
      const p=st.pts[st.k];if(p){tg(p.x,p.y,'cp');if(st.pts[st.k+1])TG.push({x:st.pts[st.k+1].x,y:st.pts[st.k+1].y,kind:'cp2',col:'#ffd23f'});}
      const f=focus();if(P.car&&p&&D2(f.x,f.y,p.x,p.y)<115*115){st.k++;sfxCp();}
      let pos=1;const myD=p?Math.hypot(f.x-p.x,f.y-p.y):0;
      for(const r of st.riv){if(r.dead||r.gone)continue;TG.push({x:r.x,y:r.y,kind:'rival',col:'#4aa8ff'});if(r.ai.k>st.k||(r.ai.k===st.k&&p&&Math.hypot(r.x-p.x,r.y-p.y)<myD))pos++;
        const ahead=r.ai.k-st.k;r.topK=ahead>=2?.82:ahead>=1?.92:ahead<=-2?1.12:ahead<=-1?1.04:.98;
        if(r.ai.k>=st.pts.length&&st.k<st.pts.length)return`Sei arrivato ${pos}°`;}
      objHint=`${s.msg} · traguardo ${Math.min(st.k+1,st.pts.length)} su ${st.pts.length} · ${pos}° posto`;
      if(st.k>=st.pts.length)return 1;return 0;}},
  crush:{upd(s,st,dt){const c=MS.car,p=PT(s.site);if(st.t!=null){st.t-=dt;if(st.t<=0){removeCar(c);MS.car=null;floatText(p.x,p.y-30,'Schiacciata!','#ffd23f');return 1;}return 0;}
      if(!c||c.dead||c.gone)return"L'auto è andata distrutta";if(P.car!==c){tg(c.x,c.y,'car');objHint="Torna sull'auto";return 0;}tg(p.x,p.y);
      if(s.clean&&WL.lvl>0){objHint='Prima semina la polizia (o passa dalla Carrozzeria Lampo)';return 0;}
      if(near(s.site)&&cspd(c)<80){exitCar();c.x=p.x;c.y=p.y;c.vx=c.vy=0;c.crush=gt;st.t=2.4;sfxCrush(p.x,p.y);toast('La pressa fa il suo lavoro…',2000);}return 0;}},
  /* pedinamento: la meta è un punto raggiungibile; se il mezzo si incastra, si sblocca da solo */
  tail:{init(s,st){const f=focus(),sp=misSpawn(f,300,520),c=mkCar(s.car,sp.x,sp.y,sp.dir*Math.PI/2,s.col);c.drv='ai';c.mis=MS;c.keep=true;
      const p0=PT(s.dest),p=reachPt(p0.x,p0.y),F=roadField(p.x,p.y,c.x,c.y);
      c.ai={mode:'goto',F,tx:p.x,ty:p.y,cruise:s.v||185,stuck:0,rev:0};st.c=c;st.far=0;st.close=0;st.slow=0;st.end=p;st.d0=Math.hypot(p.x-c.x,p.y-c.y);},
    upd(s,st,dt){const c=st.c;if(c.dead||c.gone)return"L'auto che seguivi è distrutta";if(P.car===c)return'Dovevi solo seguirla!';tg(c.x,c.y,'car','#4aa8ff');
      const f=focus(),d=Math.hypot(f.x-c.x,f.y-c.y),m=Math.round(d/8),de=Math.hypot(st.end.x-c.x,st.end.y-c.y);
      if(c.ai.arrived||de<170){c.ai.arrived=true;MS.tailEnd={x:c.x,y:c.y,r:150,n:'il covo'};toast('Ecco dove andava. Lavoro fatto.',2000);return 1;}
      // anti-blocco: fermo troppo a lungo
      if(cspd(c)<14){st.slow+=dt;if(st.slow>4&&de<650){c.ai.arrived=true;MS.tailEnd={x:c.x,y:c.y,r:150,n:'il covo'};toast('Si è fermato qui. Lavoro fatto.',2000);return 1;}
        if(st.slow>5&&!st.rv){st.rv=1;c.ai.rev=1.1;}
        if(st.slow>9){const vis=inView(c.x,c.y,80),q=fieldStep(c.ai.F,c.x,c.y,vis?2:6);if(q){c.x=q.x;c.y=q.y;const q2=fieldStep(c.ai.F,c.x,c.y,2)||{x:c.ai.tx,y:c.ai.ty};c.a=Math.atan2(q2.y-c.y,q2.x-c.x);c.vx=c.vy=0;c.ai.rev=0;c.ai.stuck=0;}
          for(const o of cars)if(o!==c&&o!==P.car&&!o.mis&&!o.drv&&D2(o.x,o.y,c.x,c.y)<70*70&&!inView(o.x,o.y,20))removeCar(o);st.slow=0;st.rv=0;}}else{st.slow=Math.max(0,st.slow-dt);if(st.slow<1)st.rv=0;}
      if(!P.car){objHint=`Prendi un'auto, non perderla! (${m} m)`;}
      if(d>800){st.far+=dt;objHint=`La stai perdendo! (${m} m)`;if(st.far>8)return"L'hai persa di vista";}else st.far=0;
      if(d<130){st.close+=dt;objHint=`Troppo vicino, ti vede! (${m} m)`;if(st.close>2.5)return'Ti hanno visto';}else st.close=Math.max(0,st.close-dt*.5);
      if(!objHint)objHint=`${s.msg} (${m} m)`;return 0;}},
  bomb:{init(s,st){st.arm=false;st.low=0;st.out=0;},
    upd(s,st,dt){const c=MS.car,p=PT(s.site);if(!c||c.dead||c.gone)return'Il furgone è saltato in aria';const kmh=Math.round(cspd(c)*.45),lim=Math.round(s.spd*.45);tg(p.x,p.y);
      if(P.car!==c){if(st.arm){st.out+=dt;objHint=`Torna sul furgone! ${Math.max(0,3-st.out).toFixed(1)}`;if(st.out>3){explode(c);return'Il furgone è esploso';}}else{tg(c.x,c.y,'car');objHint='Torna sul furgone';}return 0;}
      st.out=0;const dd=Math.hypot(p.x-c.x,p.y-c.y);
      if(!st.arm){if(cspd(c)>s.spd){st.arm=true;toast(`Bomba attiva! Non scendere sotto i ${lim} km/h`,2400);sfxBeep(1);}objHint=`Supera i ${lim} km/h per attivare la bomba`;return 0;}
      if(dd<p.r*1.8){objHint='Ci sei: fermati qui';return cspd(c)<60?1:0;}
      if(dd<420){st.low=0;objHint=`Puoi rallentare, sei quasi arrivato (${kmh} km/h)`;return 0;}
      if(cspd(c)<s.spd){st.low+=dt;objHint=`ACCELERA! ${kmh} km/h su ${lim} · ${Math.max(0,2.5-st.low).toFixed(1)}`;if((st.low*4|0)!==((st.low-dt)*4|0))sfxBeep(0);if(st.low>2.5){explode(c);return'Sei andato troppo piano';}}
      else{st.low=Math.max(0,st.low-dt*2);objHint=`${s.msg} · ${kmh} km/h (minimo ${lim})`;}return 0;}},
  leave:{init(s,st){st.t=s.time;},upd(s,st,dt){const c=MS.car;if(!c||c.gone||c.dead)return 1;st.t-=dt;showTimer(st.t);
      if(P.car===c)objHint='Scendi subito dal furgone!';else{const f=focus(),d=Math.hypot(f.x-c.x,f.y-c.y);objHint=`Allontanati! ${Math.round(d/8)} m su ${Math.round(s.r/8)}`;if(d>s.r){explode(c);return 1;}}
      if(st.t<=0){explode(c);return MS?1:0;}return 0;}},
  chase:{init(s,st){const f=focus(),sp=misSpawn(f,380,620),c=mkCar(s.car,sp.x,sp.y,sp.dir*Math.PI/2,s.col);
      if(s.hp){c.hp*=s.hp;c.maxHp=c.hp;}
      if(s.dest||sp.free){const p0=PT(s.dest||'d:0'),p=reachPt(p0.x,p0.y),F=roadField(p.x,p.y,c.x,c.y);c.drv='ai';c.ai={mode:'goto',F,tx:p.x,ty:p.y,cruise:250,stuck:0,rev:0};st.dest=p;}
      else{trafficAI(c,sp.dir,275);c.ai.panic=999;c.ai.flee=true;}c.topK=.93;c.mis=MS;c.target=true;c.keep=true;st.c=c;st.far=0;},
    upd(s,st,dt){const c=st.c,mx=c.maxHp||c.t.hp;if(c.gone)return'È scappato';if(st.dest&&c.ai&&c.ai.arrived&&!c.dead&&c.drv)return'È arrivato a destinazione: è scappato';if(c.dead||c.hp<mx*.2||P.car===c||!c.drv){if(!c.dead&&c.drv==='ai'){const p=ejectDriver(c,false);p.st='flee';}return 1;}
      tg(c.x,c.y,'kill','#ff4a4a');const f=focus(),d=Math.hypot(f.x-c.x,f.y-c.y);
      if(d>1500){st.far+=dt;objHint=`Sta scappando! ${Math.round(d/8)} m`;if(st.far>7)return'È scappato';}else st.far=0;
      if(!objHint)objHint=`${s.msg}: rovinala o falla esplodere (${Math.round(c.hp/mx*100)}%)`;return 0;}},
  collect:{init(s,st){st.t=s.time;st.items=[];const f=focus();
      for(let k=0;k<400&&st.items.length<s.n;k++){const p=randTile(s.d,[SW,PZ],R,60);if(!p)continue;const x=(p.x+.5)*T,y=(p.y+.5)*T,d=Math.hypot(x-f.x,y-f.y);if(d<350||d>1800)continue;if(st.items.some(q=>D2(q.x,q.y,x,y)<380*380))continue;st.items.push({x,y,got:false});}},
    upd(s,st,dt){st.t-=dt;showTimer(st.t);if(st.t<=0)return'Tempo scaduto';const f=focus();let n=0;
      for(const it of st.items){if(it.got){n++;continue;}TG.push({x:it.x,y:it.y,kind:'pkg',col:'#5ee38a'});if(D2(f.x,f.y,it.x,it.y)<50*50){it.got=true;n++;sfxCash();floatText(it.x,it.y-20,'Busta!','#5ee38a');}}
      objHint=`${s.msg}: ${n} su ${st.items.length}`;return n>=st.items.length?1:0;}},
  jump:{init(s,st){st.base=jumpCount;},upd(s,st){if(jumpCount>st.base)return 1;const f=focus();let best=null,bd=1e18;
      for(const r of RAMPS){const d=D2(r.x,r.y,f.x,f.y);if(d<bd){bd=d;best=r;}}if(best)tg(best.x-Math.cos(best.a)*T*3,best.y-Math.sin(best.a)*T*3,'ring');
      if(!P.car)objHint="Ti serve un'auto";return 0;}},
  rescue:{init(s,st){st.base=job.amb.done;job.amb.cool=1;},upd(s,st){if(!P.car||P.car.type!=='ambul'){objHint="Torna sull'ambulanza";if(MS.car&&!MS.car.gone)tg(MS.car.x,MS.car.y,'car');return 0;}
      const n=job.amb.done-st.base;objHint=`${s.msg}: ${n} su ${s.n}`;return n>=s.n?1:0;}},
  fare:{init(s,st){st.base=taxi.done;taxi.cool=1;},upd(s,st){if(!P.car||P.car.type!=='taxi'){objHint='Torna su un taxi';if(MS.car&&!MS.car.gone)tg(MS.car.x,MS.car.y,'car');return 0;}
      const n=taxi.done-st.base;objHint=`${s.msg}: ${n} su ${s.n}`;return n>=s.n?1:0;}},
  /* scontro a fuoco: nemici armati che fanno la guardia e poi attaccano */
  kill:{init(s,st){const p0=PT(s.site);st.c=p0;st.list=[];for(let k=0;k<s.n;k++){let q=null;for(let tr=0;tr<80&&!q;tr++){const a=R()*TAU,r=rnd(30,190),x=p0.x+Math.cos(a)*r,y=p0.y+Math.sin(a)*r,t=tile(Math.floor(x/T),Math.floor(y/T));
          if(t===BL||t===WA||t===TR||circleWorld(x,y,8))continue;if(st.list.some(e=>D2(e.x,e.y,x,y)<26*26))continue;q={x,y};}if(!q)q=sidewalkNear(p0.x,p0.y);
        const e=mkPed(q.x,q.y,'gang');Object.assign(e,{enemy:1,st:'enemy',mis:MS,hx:q.x,hy:q.y,weap:s.w[k%s.w.length],hp:s.armor?170:100,shirt:'#2f5a3a',pants:'#1d1d22',hair:'#1b1b1b',alert:0,sp:rnd(70,90)});
        if(s.armor)e.vest=1;st.list.push(e);}st.n=st.list.length;},
    upd(s,st){let alive=0;for(const e of st.list){if(e.gone&&e.st!=='dead')continue;if(e.st==='dead'||e.st==='hurt'||e.gone)continue;alive++;tg(e.x,e.y,'kill','#ff4a4a');}
      const f=focus();if(D2(f.x,f.y,st.c.x,st.c.y)>480*480&&alive===st.n)tg(st.c.x,st.c.y);
      objHint=`${s.msg}: ${st.n-alive} su ${st.n}`;return alive===0?1:0;}},
  /* elicottero nemico da abbattere */
  heli:{init(s,st){const p0=PT(s.site),a=R()*TAU,c=mkCar('elicottero',p0.x+Math.cos(a)*600,p0.y+Math.sin(a)*600,0,'#1d1d22');c.drv='ai';c.z=230;c.tzH=230;c.mis=MS;c.target=true;c.keep=true;c.hp=c.t.hp*1.6;c.maxHp=c.hp;
      c.ai={mode:'heli',cx:p0.x,cy:p0.y,a,fireT:3};st.c=c;},
    upd(s,st){const c=st.c;if(c.dead){if(!st.t){st.t=gt;toast('Colpito! Sta precipitando',1800);}return gt-st.t>2.2?1:0;}if(c.gone)return'È volato via';tg(c.x,c.y,'kill','#ff4a4a');
      objHint=`${s.msg} (${Math.round(c.hp/c.maxHp*100)}%)${P.ammo.lanciarazzi>0?'':' · compra razzi in armeria'}`;return 0;}}};
function aiGoto(c,dt){const ai=c.ai;const d=Math.hypot(ai.tx-c.x,ai.ty-c.y);if(d<150||ai.arrived){ai.arrived=true;c.steer=0;c.thr=c.vf>8?-1:0;c.hb=true;return;}
  if(!c.mis){navTo(c,dt,ai.F,ai.tx,ai.ty,d<320?130:ai.cruise);return;}
  // guida da missione: tiene la destra e non resta fermo per sempre dietro a un ostacolo
  let g=(d<320&&los(c.x,c.y,ai.tx,ai.ty))?{x:ai.tx,y:ai.ty}:(fieldStep(ai.F,c.x,c.y,3)||{x:ai.tx,y:ai.ty});
  if(d>320){const dx=g.x-c.x,dy=g.y-c.y,l=Math.hypot(dx,dy)||1;g={x:g.x-dy/l*24,y:g.y+dx/l*24};}
  const ad=Math.abs(steerTo(c,g.x,g.y,2.6));let vmax=d<320?130:ai.cruise;if(ad>.9)vmax=Math.min(vmax,150);
  const ob=obstacleAhead(c,40+Math.max(0,c.vf)*.45,true);
  if(ob&&!ob.o.gone&&!(ai.push>0)){vmax=Math.min(vmax,Math.max(0,(ob.g-12)*1.6));ai.blockT=(ai.blockT||0)+dt;if(ai.blockT>2.4){ai.push=1.5;ai.blockT=0;if(gt-(ai.hornT||0)>2){ai.hornT=gt;sfxHorn(c.x,c.y);}}}else ai.blockT=Math.max(0,(ai.blockT||0)-dt);
  if(ai.push>0)ai.push-=dt;c.hb=false;c.thr=clamp((vmax-c.vf)/50,-1,1);
  if(c.thr>.3&&Math.abs(c.vf)<12&&!(ob&&!(ai.push>0))){ai.stuck+=dt;if(ai.stuck>1.4){ai.rev=.8;ai.stuck=0;}}else ai.stuck=Math.max(0,ai.stuck-dt);
  if(ai.rev>0){ai.rev-=dt;c.thr=-1;c.steer=-c.steer;}}
function aiRace(c,dt){const ai=c.ai;if(ai.hold||ai.k>=ai.pts.length){c.thr=0;c.hb=true;c.steer=0;return;}
  const p=ai.pts[ai.k];if(D2(c.x,c.y,p.x,p.y)<115*115){ai.k++;if(ai.k>=ai.pts.length){c.thr=0;return;}}
  const q=ai.pts[ai.k];let g=null;if(D2(c.x,c.y,q.x,q.y)<420*420&&los(c.x,c.y,q.x,q.y))g=q;else g=fieldStep(ai.F[ai.k],c.x,c.y,3)||q;
  const ad=Math.abs(steerTo(c,g.x,g.y,2.8)),vf=c.vf;c.thr=ad>1.15&&vf>190?-.6:1;c.hb=ad>1&&vf>240;
  const ob=obstacleAhead(c,60+vf*.25);if(ob&&ob.g<30&&!ob.o.mis){c.steer=clamp(c.steer+(R()<.5?.6:-.6),-1,1);}
  if(c.thr>0&&cspd(c)<18){ai.stuck+=dt;if(ai.stuck>1){ai.rev=.8;ai.stuck=0;}}else ai.stuck=Math.max(0,ai.stuck-dt*.5);
  if(ai.rev>0){ai.rev-=dt;c.thr=-1;c.steer=-c.steer;c.hb=false;}}
/* elicottero nemico: gira intorno alla zona, si avvicina e il mitragliere spara */
function aiHeli(c,dt){const ai=c.ai,f=focus();if(!c.drv)return;const d=Math.hypot(f.x-c.x,f.y-c.y);let tx,ty;
  if(d<1400){ai.a+=dt*.35;tx=f.x+Math.cos(ai.a)*330;ty=f.y+Math.sin(ai.a)*330;}else{ai.a+=dt*.2;tx=ai.cx+Math.cos(ai.a)*500;ty=ai.cy+Math.sin(ai.a)*500;}
  const dx=tx-c.x,dy=ty-c.y,l=Math.hypot(dx,dy)||1,k=Math.min(1,l/220);c.ix=dx/l*k*.55;c.iy=dy/l*k*.55;c.thr=1;c.down=false;
  ai.fireT-=dt;if(d<520&&!P.dead&&ai.fireT<=0){ai.fireT=.16;if((gt*.6|0)%2===0){const a=Math.atan2(f.y-c.y,f.x-c.x)+rnd(-.12,.12);shoot(c.x+Math.cos(a)*30,c.y+Math.sin(a)*30,a,{dmg:7,spd:1300,life:.5},'E',true);if(R()<.3)sfxShot(.5,c.x,c.y);}}}
/* nemici a piedi */
function enemyBrain(p,dt){if(P.dead){p.moving=false;p.aim=false;return;}const f=P.car?P.car:P.ped,d=Math.hypot(f.x-p.x,f.y-p.y),see=d<520&&los(p.x,p.y,f.x,f.y)&&(P.car||P.ped.inB==null||P.ped.inB===p.inB);
  if(!p.alert){if(see&&d<380||p.hp<(p.vest?170:100)){p.alert=1;say(p,pick(['Eccolo!','È lui, sparate!','Fermo lì!','Ci attaccano!']),2);for(const q of peds)if(q.enemy&&q.mis===p.mis&&D2(q.x,q.y,p.x,p.y)<400*400)q.alert=1;}
    else{p.moving=true;p.t=(p.t||0)-dt;if(p.t<=0||p.gx==null){p.t=rnd(2,5);p.gx=p.hx+rnd(-60,60);p.gy=p.hy+rnd(-60,60);}const dd=stepTo(p,p.gx,p.gy,38,dt);if(dd<8||p.blk>1){p.moving=false;p.gx=null;}return;}}
  // il bersaglio più vicino: tu o uno dei tuoi
  let tx=f.x,ty=f.y,td=d;for(const q of peds){if(!q.hench||isDown(q))continue;const dq=Math.hypot(q.x-p.x,q.y-p.y);if(dq<td&&dq<300&&los(p.x,p.y,q.x,q.y)){td=dq;tx=q.x;ty=q.y;}}
  const vis=td<560&&los(p.x,p.y,tx,ty);p.a=Math.atan2(ty-p.y,tx-p.x);
  if(vis){p.aim=true;const want=p.weap==='fucile'?110:p.weap==='cecchino'?420:220;
    if(td>want+60){p.moving=true;stepTo(p,tx,ty,p.sp,dt);}else if(td<want-80){p.moving=true;const r=stepTo(p,p.x-(tx-p.x),p.y-(ty-p.y),p.sp*.7,dt);}
    else{p.moving=true;const sx=-Math.sin(p.a)*(p.id%2?1:-1),sy=Math.cos(p.a)*(p.id%2?1:-1);if(pedMove(p,sx*45,sy*45,dt))p.id++;p.a=Math.atan2(ty-p.y,tx-p.x);}
    p.shootT=(p.shootT==null?rnd(.6,1.6):p.shootT)-dt;if(p.shootT<=0){const W=WEAP[p.weap]||WEAP.pistola,auto=p.weap==='mitra'||p.weap==='assalto';p.shootT=(auto?1.5:p.weap==='cecchino'?2.6:1.1)+rnd(.2,.9);
      const burst=auto?3:1,dmg=p.weap==='cecchino'?22:auto?5:p.weap==='fucile'?4:8;for(let k=0;k<burst;k++)setTimeout(()=>{if(isDown(p)||p.gone||P.dead)return;const a=Math.atan2(ty-p.y,tx-p.x)+rnd(-.1,.1)*(1+td/260);
        if(W.pel){for(let j=0;j<5;j++)shoot(p.x+Math.cos(a)*12,p.y+Math.sin(a)*12,a+rnd(-W.spr,W.spr),{dmg,spd:W.spd,life:W.life},'E',j>0);}else shoot(p.x+Math.cos(a)*12,p.y+Math.sin(a)*12,a,{dmg,spd:W.spd||1300,life:W.life||.45},'E');},k*120);}}
  else{p.aim=false;if(td<900){p.moving=true;const dd=stepTo(p,tx,ty,p.sp,dt);if(p.blk>1.4){p.blk=0;p.hx=p.x;p.hy=p.y;p.gx=p.x+rnd(-80,80);p.gy=p.y+rnd(-80,80);}}else p.moving=false;}}
/* ---------------- TAXI ---------------- */
const taxi={st:'idle',ped:null,dest:null,t:0,cool:3,done:0,d0:0};
function sidewalkSpot(rmin,rmax){const f=focus();for(let k=0;k<60;k++){const a=R()*TAU,r=rnd(rmin,rmax),x=f.x+Math.cos(a)*r,y=f.y+Math.sin(a)*r,tx=Math.floor(x/T),ty=Math.floor(y/T);
  if(!inMap(tx,ty)||map[ti(tx,ty)]!==SW)continue;
  let road=false;for(const[dx,dy]of D4)if(isRoad(tx+dx,ty+dy))road=true;if(!road)continue;return{x:(tx+.5)*T,y:(ty+.5)*T};}return null;}
function taxiUpd(dt){const inTaxi=P.car&&P.car.type==='taxi'&&MODE==='play';
  const allowed=inTaxi&&(!MS||MS.m.steps[MS.si].t==='fare');
  if(!allowed){if(taxi.st==='pickup'&&taxi.ped){taxi.ped.st='walk';taxi.ped.kind='civ';taxi.ped=null;}if(taxi.st!=='idle'){taxi.st='idle';if(!MS){showTimer(null);setObj('');}}return;}
  const c=P.car;
  if(taxi.st==='idle'){taxi.cool-=dt;if(taxi.cool<=0){const sp=sidewalkSpot(380,900);if(sp){const p=mkPed(sp.x,sp.y,'fare');p.st='wave';taxi.ped=p;taxi.st='pickup';if(!MS)setObj('Vai a prendere il cliente (freccia verde)');toast('Un cliente ti chiama!',1600);sfxBeep(0);}else taxi.cool=1;}}
  else if(taxi.st==='pickup'){const p=taxi.ped;if(!p||p.gone||isDown(p)){taxiLost('Il cliente è sparito');return;}
    tg(p.x,p.y,'fare','#5ee38a');if(D2(c.x,c.y,p.x,p.y)<95*95&&cspd(c)<50){removePed(p);taxi.ped=null;const dst=sidewalkSpot(1100,2600)||sidewalkSpot(600,1500);if(!dst){taxi.st='idle';return;}
      taxi.dest=dst;taxi.d0=Math.hypot(dst.x-c.x,dst.y-c.y);taxi.t=taxi.d0/220+15;taxi.st='ride';sfxDoor();if(!MS)setObj('Porta il cliente a destinazione');toast(pick(['«Di corsa, per favore!»','«Mi porti lì, svelto!»','«Ho fretta, capo!»','«Vada pure, conosco la strada... più o meno»']),1800);}}
  else if(taxi.st==='ride'){taxi.t-=dt;showTimer(taxi.t);tg(taxi.dest.x,taxi.dest.y,'ring','#5ee38a');
    if(D2(c.x,c.y,taxi.dest.x,taxi.dest.y)<100*100&&cspd(c)<60){const pay=Math.round(60+taxi.d0*.1+Math.max(0,taxi.t)*6);addMoney(pay);floatText(c.x,c.y-30,'+ $ '+fmt(pay));taxi.done++;S.st.taxi++;taxi.st='idle';taxi.cool=2.5;if(!MS){showTimer(null);setObj('');}sfxDoor();}
    else if(taxi.t<=0)taxiLost('Troppo lento: il cliente è sceso');}}
function taxiLost(msg){if(taxi.ped&&!taxi.ped.gone){taxi.ped.kind='civ';taxi.ped.st='flee';taxi.ped.t=2;taxi.ped.fx=taxi.ped.x;taxi.ped.fy=taxi.ped.y+1;}taxi.ped=null;taxi.st='idle';taxi.cool=4;if(!MS){showTimer(null);setObj('');}if(msg)toast(msg,2000);}
/* ---------------- LUOGHI: contatti, carrozzeria, armeria ---------------- */
let siteIn=null;const GIVSITE={k:'contact',giver:1};
function siteInside(){const f=focus();const m=!MS&&curM();if(m&&m.at==='site'){const p=giverPt(m);if(p&&D2(f.x,f.y,p.x,p.y)<(p.r||60)**2*(p.I?1.6:1))return GIVSITE;}
  for(const k in SITES){const s=SITES[k];if(s.k!=='paint'&&s.k!=='gun')continue;if(D2(f.x,f.y,s.x,s.y)<s.r*s.r)return s;}return null;}
function sitesUpd(){const inside=siteInside();if(inside!==siteIn){siteIn=inside;if(inside)enterSite(inside);}}
function enterSite(s){
  if(s.k==='contact'){if(MS||modalOpen)return;const m=curM();if(m){ring.t=75;briefing(m,S.cmp|0,false);}}
  else if(s.k==='paint'){if(!P.car){toast("In carrozzeria si entra con un'auto",1800);return;}const cost=400;
    if(S.money<cost){toast('Riparazione e vernice: servono $ '+fmt(cost),2000);return;}
    const c=P.car,cols=c.t.cols.filter(x=>x!==c.col);addMoney(-cost,true);c.hp=c.t.hp;c.fire=0;if(cols.length)c.col=pick(cols);
    const was=WL.lvl>0;clearWanted();big('COME NUOVA','#ff9a2e',was?'Riparata e riverniciata: la polizia non ti riconosce più':'Riparata e riverniciata');sfxSpray();}
  else if(s.k==='gun'){shopModal();}}
/* ---------------- OGGETTI DA RACCOGLIERE ---------------- */
function pickupsUpd(){const f=focus();
  for(const p of pickups){if(p.kind==='case'&&S.got.includes(p.id))continue;if(p.t>gt)continue;if(D2(f.x,f.y,p.x,p.y)>38*38)continue;
    if(p.kind==='case'){S.got.push(p.id);addMoney(1000);toast(`Valigetta trovata: ${S.got.length} su ${pickups.filter(q=>q.kind==='case').length}`,2200);sfxPick();save();}
    else if(p.kind==='cash'){addMoney(p.amt);floatText(p.x,p.y-20,'+ $ '+fmt(p.amt));p.t=gt+120;}
    else if(p.kind==='health'){if(P.hp>=100)continue;P.hp=100;p.t=gt+60;sfxPick();toast('Salute al massimo',1200);}
    else if(p.kind==='armor'){if(P.armor>=100)continue;P.armor=100;p.t=gt+60;sfxPick();toast('Giubbotto antiproiettile',1200);}
    else if(p.kind==='weap'){if(P.car)continue;const W=WEAP[p.w];P.ammo[p.w]=(P.ammo[p.w]||0)+(W.melee?1:PRICE[p.w][1]);P.weap=p.w;p.t=gt+600;sfxPick();toast(W.n+' trovata!',1800);hudWeapon();}
    else if(p.kind==='pistola'||p.kind==='mitra'){if(P.car)continue;P.ammo[p.kind]+=p.kind==='pistola'?24:90;if(P.weap==='pugni')P.weap=p.kind;p.t=gt+80;sfxPick();toast(WEAP[p.kind].n+' presa',1200);hudWeapon();}}}
