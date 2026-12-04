/* ---------------- CONTATTI E MISSIONI (storia originale) ---------------- */
const CONTACTS={
  volpe:{key:'volpe',n:'La Volpe',ini:'V',col:'#ff9a2e',d:0,role:'contrabbandiere del porto'},
  nina:{key:'nina',n:'Nina Turbo',ini:'N',col:'#ff3d7f',d:1,role:'pilota e meccanica del Centro'},
  dott:{key:'dott',n:'Il Dottore',ini:'D',col:'#5ee38a',d:2,role:'collezionista sulle colline'}};
const CBYD=['volpe','nina','dott'];
const CPS={d1a:()=>[X(1,2,2),X(1,4,3),X(1,4,6),X(1,1,7),X(1,0,4),X(1,2,1)],
  d1r:()=>[X(1,3,2),X(1,4,4),X(1,3,7),X(1,0,8),X(1,0,3),X(1,2,2)],
  d2r:()=>[X(2,3,2),X(2,3,5),X(2,1,5),X(2,0,3),X(2,0,0),X(2,2,0),X(2,2,2)]};
const MIS=[[
  {t:'Benvenuto al porto',rew:1500,b:"Sei appena sceso dal traghetto e già ti guardi in giro. Mi piace. Ho un lavoretto facile: prendi un'auto, una qualsiasi, e portala all'Officina del Molo. I ragazzi la smontano in un'ora.",
    steps:[{t:'getcar',msg:"Prendi un'auto: avvicinati e tocca ENTRA"},{t:'deliver',site:'officina',msg:"Porta l'auto all'Officina del Molo"}]},
  {t:'Pacco che scotta',rew:2500,b:"Al Magazzino 9 c'è un pacco per me. Non chiedere cosa c'è dentro. Ritiralo e portalo al Faro prima che parta la barca: hai poco tempo.",
    steps:[{t:'pickup',site:'mag0',msg:'Ritira il pacco al Magazzino 9'},{t:'goto',site:'faro',time:85,msg:'Porta il pacco al Faro'}]},
  {t:"Rottame d'oro",rew:3000,b:"Davanti al Magazzino 9 c'è una Berlina grigia. Nel cruscotto ci sono documenti che qualcuno vuole far sparire, insieme all'auto. Portala al Rottamaio e falla schiacciare dalla pressa.",
    steps:[{t:'steal',site:'mag0',car:'berlina',col:'#8a9096',msg:'Prendi la Berlina grigia al Magazzino 9'},{t:'crush',site:'rottami',msg:'Portala nella pressa del Rottamaio'}]},
  {t:'Auto civetta',rew:4000,b:"Davanti al Commissariato del Porto c'è una pattuglia parcheggiata. Un cliente la vuole, sirena compresa. Prendila, semina i colleghi e portala in officina.",
    steps:[{t:'steal',site:'pol0',car:'police',msg:'Ruba la pattuglia davanti al Commissariato'},{t:'heat',w:2},{t:'deliver',site:'officina',clean:true,msg:'Semina la polizia e porta la pattuglia in officina'}]},
  {t:"L'ombra",rew:4500,b:"Un furgone dei Gabbiani sta girando qui intorno. Voglio sapere dove scarica. Seguilo, ma resta a distanza: se ti vede, scappa e addio.",
    steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'tail',car:'gang',dest:'cont0',msg:'Segui il furgone verde senza farti vedere'}]},
  {t:'Gabbiani in volo',rew:5000,b:"I Gabbiani, quelli dei furgoni verdi, fanno affari nel mio porto senza chiedere permesso. Tre furgoni girano qui intorno. Voglio vederli bruciare.",
    steps:[{t:'destroy',d:0,n:3,msg:'Distruggi i furgoni dei Gabbiani'}]},
  {t:'Consegna esplosiva',rew:6000,b:"Ho riempito un furgone di sorprese per il deposito dei Gabbiani. Piccolo dettaglio: una volta attivata, se scendi sotto i 60 all'ora salta tutto. Portalo lì, poi scendi e corri.",
    steps:[{t:'getcar',site:'officina',car:'furgone',msg:"Sali sul furgone all'Officina del Molo"},{t:'bomb',site:'cont0',spd:135,msg:'Porta il furgone al deposito container'},{t:'leave',r:260,time:9,msg:'Scendi e allontanati!'}]},
  {t:'Il carico di mezzanotte',rew:8000,b:"Ultimo favore, poi ti presento gente in Centro. Al deposito container c'è un camion pieno di merce che non esiste. Portalo al Molo Nord. Appena lo tocchi scatta l'allarme.",
    steps:[{t:'steal',site:'cont0',car:'camion',msg:'Prendi il camion al deposito container'},{t:'heat',w:3},{t:'goto',site:'molonord',inCar:true,time:130,msg:'Porta il camion al Molo Nord'}]}],
 [{t:'Giro di prova',rew:3000,b:"Quindi sei tu quello del porto. Vediamo come guidi: sei punti del Centro in poco più di un minuto. Se ci metti di più, torna a pescare.",
    steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'cp',pts:'d1a',time:80,msg:'Passa da tutti i punti'}]},
  {t:'La Saetta rossa',rew:5000,b:"In Piazza Grande è parcheggiata una Saetta rossa. È del mio ex socio, che mi deve dei soldi. Portamela al garage senza un graffio. Va bene, con pochi graffi.",
    steps:[{t:'steal',site:'piazza',car:'saetta',col:'#d0242b',msg:'Prendi la Saetta rossa in Piazza Grande'},{t:'deliver',site:'nina',minHp:.5,msg:'Portala al Garage Neon senza rovinarla'}]},
  {t:'Salto nel vuoto',rew:3500,b:"In città qualcuno ha piazzato delle rampe sulle strade. Fammi vedere un bel salto e torna intero: le frecce gialle sull'asfalto indicano da che parte prenderle.",
    steps:[{t:'getcar',msg:"Prendi un'auto veloce"},{t:'jump',msg:'Fai un salto da una rampa'}]},
  {t:'Taxi abusivo',rew:4000,b:"Mi servono contanti puliti. Alla stazione dei taxi ce n'è uno libero: fai tre corse e i soldi dei clienti tienili pure. Il resto te lo do io.",
    steps:[{t:'getcar',site:'taxi',car:'taxi',msg:'Prendi il taxi alla stazione'},{t:'fare',n:3,msg:'Accompagna i clienti'}]},
  {t:'Fermalo!',rew:6000,b:"Un tizio mi ha soffiato il motore nuovo e scappa su una Bestia nera. Fermalo prima che sparisca: come, lo decidi tu.",
    steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'chase',car:'bestia',col:'#1d1d22',msg:'Ferma la Bestia nera'}]},
  {t:'Corsa clandestina',rew:7000,b:"Stanotte si corre: tre piloti, sei traguardi, niente regole. Vinci e sei dei nostri. Ti aspetto davanti al garage con un'auto veloce.",
    steps:[{t:'getcar',msg:"Prendi un'auto veloce"},{t:'goto',site:'nina',inCar:true,msg:'Vai alla partenza davanti al Garage Neon'},{t:'race',pts:'d1r',msg:'Arriva primo'}]},
  {t:'Buste sparse',rew:6500,b:"Il mio allibratore ha perso sei buste di contanti in giro per il Centro. Recuperale prima che le trovi qualcun altro: hai due minuti e mezzo.",
    steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'collect',n:6,time:150,d:1,msg:'Raccogli le buste di contanti'}]},
  {t:'Il colpo',rew:12000,b:"Due amici escono dalla Banca Rovente con borse molto pesanti. Tu li carichi, semini la polizia e li porti al Covo. Facile, no?",
    steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'goto',site:'banca',inCar:true,msg:'Vai alla Banca Rovente'},{t:'wait',site:'banca',s:4,msg:'Aspetta i complici'},{t:'heat',w:3},{t:'goto',site:'covo',inCar:true,clean:true,msg:'Semina la polizia e porta i complici al Covo'}]}],
 [{t:"Collezione d'epoca",rew:8000,b:"Colleziono automobili, sa? Mi mancano due pezzi: una Bestia blu e una Saetta gialla. Sono nelle rimesse qui intorno. Me le porti in villa, con garbo.",
    steps:[{t:'steal',site:'rim1',car:'bestia',col:'#2c3e8f',msg:'Prendi la Bestia blu alla Rimessa degli Olmi'},{t:'deliver',site:'dott',msg:'Portala alla villa'},{t:'steal',site:'rim2',car:'saetta',col:'#f2c230',msg:'Prendi la Saetta gialla alla Rimessa dei Pini'},{t:'deliver',site:'dott',msg:'Portala alla villa'}]},
  {t:'Fragile',rew:7000,b:"Al Parco del Lago un amico le darà una cassa di bottiglie molto antiche. Guidi piano, per carità. Se si rompono, si rompe anche il nostro accordo.",
    steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'pickup',site:'lago',inCar:true,msg:'Ritira la cassa al Parco del Lago'},{t:'goto',site:'dott',inCar:true,fragile:.35,time:115,msg:'Porta la cassa alla villa senza urti'}]},
  {t:'Il gelataio',rew:6000,b:"Al Parco del Lago è parcheggiato un furgone dei gelati con una musichetta che mi tormenta. Lo voglio nella mia collezione, musica compresa. Lo porti in villa.",
    steps:[{t:'steal',site:'lago',car:'gelati',msg:'Prendi il furgone dei gelati al Parco del Lago'},{t:'heat',w:1},{t:'deliver',site:'dott',clean:true,msg:'Semina la polizia e porta il furgone alla villa'}]},
  {t:'Gara in collina',rew:9000,b:"Le strade delle colline sono le mie preferite. Tre giovanotti pensano di essere più veloci di lei. Mi faccia vedere che si sbagliano.",
    steps:[{t:'getcar',msg:"Prendi un'auto veloce"},{t:'goto',site:'dott',inCar:true,msg:'Vai alla partenza davanti alla villa'},{t:'race',pts:'d2r',msg:'Arriva primo'}]},
  {t:'Incontro segreto',rew:8000,b:"Una limousine bianca sta andando a un incontro allo Stadio. Voglio sapere con chi. La segua da lontano: quella gente è molto attenta.",
    steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'tail',car:'limo',col:'#efece4',dest:'stadio',msg:'Segui la limousine bianca senza farti vedere'}]},
  {t:'I Gabbiani tornano',rew:10000,b:"Quei Gabbiani sono arrivati anche qui, con i loro furgoni verdi. Quattro, per la precisione. Non mi piacciono. Ci pensi lei.",
    steps:[{t:'destroy',d:2,n:4,msg:'Distruggi i furgoni dei Gabbiani'}]},
  {t:'Il buon samaritano',rew:9000,b:"Mi serve una buona azione, per la reputazione. Prenda un'ambulanza alla Clinica delle Colline e porti tre feriti all'ospedale. Con delicatezza.",
    steps:[{t:'getcar',site:'osp2',car:'ambul',msg:"Prendi l'ambulanza alla Clinica delle Colline"},{t:'rescue',n:3,msg:"Porta i feriti all'ospedale"}]},
  {t:'Gran finale',rew:25000,b:"Mi spiace dirglielo: ormai tutta la polizia della città conosce la sua faccia. Ho una barca al Molo Nord, dall'altra parte della città. Ci arrivi e sarà ricco.",
    steps:[{t:'getcar',msg:"Prendi un'auto"},{t:'heat',w:4},{t:'goto',site:'molonord',inCar:true,msg:'Raggiungi il Molo Nord, al porto'}]}]];
let MS=null,FREEZE=0;const TG=[];let objHint='';
function tg(x,y,kind,col){TG.push({x,y,kind:kind||'ring',col:col||'#ffd23f'});}
function startMission(d,i){const m=MIS[d][i];MS={d,i,m,si:-1,st:null,car:null,ents:[]};P.pkg=false;nextStep();sfxMission();}
function nextStep(){MS.si++;if(MS.si>=MS.m.steps.length){missionPass();return;}const s=MS.m.steps[MS.si];MS.st={};objHint='';setObj(s.msg||'');showTimer(null);const h=STEP[s.t];if(h.init)h.init(s,MS.st);}
function missionUpd(dt){TG.length=0;
  if(MS&&MODE==='play'){const s=MS.m.steps[MS.si];objHint='';const r=STEP[s.t].upd(s,MS.st,dt);
    if(MS){if(r===1)nextStep();else if(typeof r==='string')missionFail(r);else setObj((objHint?objHint:s.msg)||'',!!objHint);}}
  if(!MS)for(let d=0;d<=Math.min(2,S.unlock);d++){if(S.mi[d]<MIS[d].length){const c=SITES[CBYD[d]];TG.push({x:c.x,y:c.y,kind:'contact',col:CONTACTS[CBYD[d]].col,lab:CONTACTS[CBYD[d]].ini,radarOnly:false,side:true});}}}
function missionCleanup(){if(!MS)return;for(const c of cars)if(c.mis===MS){c.mis=null;c.target=false;if(c.ai&&c.ai.mode==='race')policeCalm(c);if(c.parked&&c!==P.car&&!inView(c.x,c.y,50))c.keep=false;}
  for(const p of peds)if(p.mis===MS)p.mis=null;FREEZE=0;}
function missionPass(){const m=MS.m,d=MS.d;missionCleanup();MS=null;siteIn=siteInside();setObj('');showTimer(null);P.pkg=false;
  S.mi[d]++;S.st.miss++;addMoney(m.rew);big('MISSIONE COMPIUTA','#ffd23f','+ $ '+fmt(m.rew));sfxWin();
  if(S.mi[d]>=MIS[d].length){
    if(d<2&&S.unlock<d+1){S.unlock=d+1;clearChunks();renderMini();setTimeout(()=>{toast(d===0?'Il ponte per il Centro è aperto! Nina Turbo ti aspetta al Garage Neon.':'I ponti per le Colline sono aperti! Il Dottore ti aspetta nella sua villa.',5000);sfxMission();},3200);}
    if(d===2&&!S.done){S.done=1;setTimeout(endingModal,3600);}}
  save();}
function missionFail(why,silent){if(!MS)return;missionCleanup();MS=null;setObj('');showTimer(null);P.pkg=false;if(!silent){big('MISSIONE FALLITA','#ff4a4a',why);sfxFail();}else toast('Missione fallita: '+why.toLowerCase(),3000);}
function placeMisCar(type,site,col){const p=SITES[site];const c=mkCar(type,p.x,p.y-8,type==='camion'?0:-Math.PI/2+(R()-.5)*.3,col);
  if(type==='camion')c.a=0;c.parked=true;c.mis=MS;c.keep=true;
  for(const o of cars)if(o!==c&&!o.mis&&D2(o.x,o.y,c.x,c.y)<90*90&&o!==P.car)removeCar(o);return c;}
const near=(s,r)=>{const f=focus(),p=SITES[s];return D2(f.x,f.y,p.x,p.y)<(r||p.r)**2;};
const STEP={
  getcar:{init(s,st){if(s.site)st.car=placeMisCar(s.car,s.site,s.col);},
    upd(s,st){if(st.car){if(st.car.dead)return"L'auto è andata distrutta";if(P.car!==st.car)tg(st.car.x,st.car.y,'car');}
      if(P.car&&(!s.car||P.car.type===s.car)&&(!st.car||P.car===st.car)){MS.car=P.car;return 1;}
      if(s.car&&P.car&&P.car.type!==s.car)objHint='Questa non va bene: '+s.msg.toLowerCase();return 0;}},
  steal:{init(s,st){st.car=placeMisCar(s.car,s.site,s.col);},
    upd(s,st){const c=st.car;if(c.dead||c.gone)return"L'auto è andata distrutta";if(P.car===c){MS.car=c;return 1;}tg(c.x,c.y,'car');return 0;}},
  deliver:{upd(s,st){const c=MS.car,p=SITES[s.site];if(!c||c.dead||c.gone)return"L'auto è andata distrutta";
      if(s.minHp&&c.hp<c.t.hp*s.minHp)return"L'auto è troppo rovinata";
      if(P.car!==c){tg(c.x,c.y,'car');objHint="Torna sull'auto";return 0;}
      tg(p.x,p.y);if(s.minHp)objHint=`${s.msg} (danni: ${Math.round((1-c.hp/c.t.hp)*100)}% su ${Math.round((1-s.minHp)*100)}%)`;
      if(s.clean&&WL.lvl>0)objHint='Prima semina la polizia, poi entra';
      if(near(s.site)&&cspd(c)<80&&!(s.clean&&WL.lvl>0)){exitCar();c.mis=null;removeCar(c);MS.car=null;floatText(p.x,p.y-30,'Consegnata!','#ffd23f');return 1;}return 0;}},
  pickup:{upd(s,st){const p=SITES[s.site];tg(p.x,p.y);if(s.inCar&&!P.car){objHint="Ti serve un'auto";return 0;}
      if(near(s.site)){P.pkg=true;sfxPick();floatText(p.x,p.y-30,'Preso!','#ffd23f');return 1;}return 0;}},
  goto:{init(s,st){if(s.time)st.t=s.time;},
    upd(s,st,dt){const p=SITES[s.site];
      if(s.time){st.t-=dt;showTimer(st.t);if(st.t<=0)return'Tempo scaduto';}
      if(s.fragile&&P.car){if(st.c!==P.car){st.c=P.car;st.h0=P.car.hp;}const lost=(st.h0-P.car.hp)/P.car.t.hp;if(lost>s.fragile)return'La cassa si è rotta';
        objHint=`${s.msg} (cassa: ${Math.max(0,Math.round(100-lost/s.fragile*100))}%)`;}
      tg(p.x,p.y);
      if(s.inCar&&!P.car){objHint="Ti serve un'auto";return 0;}
      if(s.clean&&WL.lvl>0)objHint='Prima semina la polizia';
      if(near(s.site)&&(!s.clean||WL.lvl===0)){P.pkg=false;return 1;}return 0;}},
  heat:{init(s){setWanted(s.w);},upd(){return 1;}},
  wait:{init(s,st){st.t=s.s;},upd(s,st,dt){const p=SITES[s.site];tg(p.x,p.y);
      if(near(s.site,p.r+20)&&P.car){st.t-=dt;showTimer(st.t);if(st.t<=0){toast('I complici sono saliti!',1500);sfxDoor();return 1;}}else{objHint='Resta fermo nel cerchio';showTimer(null);}return 0;}},
  destroy:{init(s,st){st.list=[];const f=focus();const D=DIST[s.d];
      for(let k=0;k<s.n;k++){let sp=null;for(let tries=0;tries<200&&!sp;tries++){const x=D.x0+Math.floor(R()*(D.x1-D.x0)),y=Y0+Math.floor(R()*(Y1-Y0));
          if(!isRoad(x,y)||isX(x,y)||tBr[ti(x,y)]>=0)continue;const dir=laneDirAt(x,y);if(dir<0)continue;const lc=laneCoord(dir,x,y),px=dir%2?lc:(x+.5)*T,py=dir%2?(y+.5)*T:lc;
          if(D2(px,py,f.x,f.y)<600*600||inView(px,py,60))continue;if(st.list.some(c=>D2(c.x,c.y,px,py)<900*900))continue;sp={x:px,y:py,dir};}
        if(!sp)continue;const c=mkCar('gang',sp.x,sp.y,sp.dir*Math.PI/2);trafficAI(c,sp.dir,rnd(170,215));c.mis=MS;c.target=true;c.keep=true;st.list.push(c);}
      st.n=st.list.length;},
    upd(s,st){let alive=0;for(const c of st.list){if(c.gone)continue;if(!c.dead){alive++;tg(c.x,c.y,'kill','#ff4a4a');if(c.ai&&c.hp<c.t.hp)c.ai.panic=2;}}
      objHint=`${s.msg}: ${st.n-alive} su ${st.n}`;if(alive===0)return 1;return 0;}},
  cp:{init(s,st){st.k=0;st.t=s.time;st.pts=CPS[s.pts]();},
    upd(s,st,dt){if(!P.car){objHint="Ti serve un'auto";}
      st.t-=dt;showTimer(st.t);if(st.t<=0)return'Tempo scaduto';
      const p=st.pts[st.k];tg(p.x,p.y,'cp');if(st.pts[st.k+1])TG.push({x:st.pts[st.k+1].x,y:st.pts[st.k+1].y,kind:'cp2',col:'#ffd23f'});
      objHint=`${s.msg}: ${st.k} su ${st.pts.length}`;
      const f=focus();if(P.car&&D2(f.x,f.y,p.x,p.y)<115*115){st.k++;sfxCp();if(st.k>=st.pts.length)return 1;}return 0;}},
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
  crush:{upd(s,st,dt){const c=MS.car,p=SITES[s.site];if(st.t!=null){st.t-=dt;if(st.t<=0){removeCar(c);MS.car=null;floatText(p.x,p.y-30,'Schiacciata!','#ffd23f');return 1;}return 0;}
      if(!c||c.dead||c.gone)return"L'auto è andata distrutta";if(P.car!==c){tg(c.x,c.y,'car');objHint="Torna sull'auto";return 0;}tg(p.x,p.y);
      if(near(s.site)&&cspd(c)<80){exitCar();c.x=p.x;c.y=p.y;c.vx=c.vy=0;c.crush=gt;st.t=2.4;sfxCrush(p.x,p.y);toast('La pressa fa il suo lavoro…',2000);}return 0;}},
  tail:{init(s,st){const f=focus(),sp=spawnRoadNear(f.x,f.y,300,520,true)||spawnRoadSpot(450,800),c=mkCar(s.car,sp.x,sp.y,sp.dir*Math.PI/2,s.col);c.drv='ai';c.mis=MS;c.keep=true;
      const p=SITES[s.dest],F=new Uint16Array(NTILE);bfs(F,Math.floor(p.x/T),Math.floor(p.y/T),0);c.ai={mode:'goto',F,tx:p.x,ty:p.y,cruise:s.v||195,stuck:0,rev:0};st.c=c;st.far=0;st.close=0;},
    upd(s,st,dt){const c=st.c;if(c.dead||c.gone)return"L'auto che seguivi è distrutta";if(P.car===c)return'Dovevi solo seguirla!';tg(c.x,c.y,'car','#4aa8ff');
      const f=focus(),d=Math.hypot(f.x-c.x,f.y-c.y),m=Math.round(d/8);if(c.ai.arrived){toast('Ecco dove andava. Lavoro fatto.',2000);return 1;}
      if(!P.car){objHint=`Prendi un'auto, non perderla! (${m} m)`;}
      if(d>780){st.far+=dt;objHint=`La stai perdendo! (${m} m)`;if(st.far>7)return"L'hai persa di vista";}else st.far=0;
      if(d<130){st.close+=dt;objHint=`Troppo vicino, ti vede! (${m} m)`;if(st.close>2.5)return'Ti hanno visto';}else st.close=Math.max(0,st.close-dt*.5);
      if(!objHint)objHint=`${s.msg} (${m} m)`;return 0;}},
  bomb:{init(s,st){st.arm=false;st.low=0;st.out=0;},
    upd(s,st,dt){const c=MS.car,p=SITES[s.site];if(!c||c.dead||c.gone)return'Il furgone è saltato in aria';const kmh=Math.round(cspd(c)*.45),lim=Math.round(s.spd*.45);tg(p.x,p.y);
      if(P.car!==c){if(st.arm){st.out+=dt;objHint=`Torna sul furgone! ${Math.max(0,3-st.out).toFixed(1)}`;if(st.out>3){explode(c);return'Il furgone è esploso';}}else{tg(c.x,c.y,'car');objHint='Torna sul furgone';}return 0;}
      st.out=0;const dd=Math.hypot(p.x-c.x,p.y-c.y);
      if(!st.arm){if(cspd(c)>s.spd){st.arm=true;toast(`Bomba attiva! Non scendere sotto i ${lim} km/h`,2400);sfxBeep(1);}objHint=`Supera i ${lim} km/h per attivare la bomba`;return 0;}
      if(dd<p.r*1.6){objHint='Ci sei: fermati qui';return cspd(c)<60?1:0;}
      if(dd<380){st.low=0;objHint=`Puoi rallentare, sei quasi arrivato (${kmh} km/h)`;return 0;}
      if(cspd(c)<s.spd){st.low+=dt;objHint=`ACCELERA! ${kmh} km/h su ${lim} · ${Math.max(0,2.5-st.low).toFixed(1)}`;if((st.low*4|0)!==((st.low-dt)*4|0))sfxBeep(0);if(st.low>2.5){explode(c);return'Sei andato troppo piano';}}
      else{st.low=Math.max(0,st.low-dt*2);objHint=`${s.msg} · ${kmh} km/h (minimo ${lim})`;}return 0;}},
  leave:{init(s,st){st.t=s.time;},upd(s,st,dt){const c=MS.car;if(!c||c.gone||c.dead)return 1;st.t-=dt;showTimer(st.t);
      if(P.car===c)objHint='Scendi subito dal furgone!';else{const f=focus(),d=Math.hypot(f.x-c.x,f.y-c.y);objHint=`Allontanati! ${Math.round(d/8)} m su ${Math.round(s.r/8)}`;if(d>s.r){explode(c);return 1;}}
      if(st.t<=0){explode(c);return MS?1:0;}return 0;}},
  chase:{init(s,st){const f=focus(),sp=spawnRoadNear(f.x,f.y,380,620,true)||spawnRoadSpot(450,800),c=mkCar(s.car,sp.x,sp.y,sp.dir*Math.PI/2,s.col);
      trafficAI(c,sp.dir,275);c.ai.panic=999;c.ai.flee=true;c.topK=.93;c.mis=MS;c.target=true;c.keep=true;st.c=c;st.far=0;},
    upd(s,st,dt){const c=st.c;if(c.gone)return'È scappato';if(c.dead||c.hp<c.t.hp*.2||P.car===c||!c.drv){if(!c.dead&&c.drv==='ai'){const p=ejectDriver(c,false);p.st='flee';}return 1;}
      tg(c.x,c.y,'kill','#ff4a4a');const f=focus(),d=Math.hypot(f.x-c.x,f.y-c.y);
      if(d>1500){st.far+=dt;objHint=`Sta scappando! ${Math.round(d/8)} m`;if(st.far>6)return'È scappato';}else st.far=0;
      if(!objHint)objHint=`${s.msg}: rovinala o falla esplodere (${Math.round(c.hp/c.t.hp*100)}%)`;return 0;}},
  collect:{init(s,st){st.t=s.time;st.items=[];const f=focus();
      for(let k=0;k<400&&st.items.length<s.n;k++){const p=randTile(s.d,[SW,PZ],R,60);if(!p)continue;const x=(p.x+.5)*T,y=(p.y+.5)*T,d=Math.hypot(x-f.x,y-f.y);if(d<350||d>1800)continue;if(st.items.some(q=>D2(q.x,q.y,x,y)<380*380))continue;st.items.push({x,y,got:false});}},
    upd(s,st,dt){st.t-=dt;showTimer(st.t);if(st.t<=0)return'Tempo scaduto';const f=focus();let n=0;
      for(const it of st.items){if(it.got){n++;continue;}TG.push({x:it.x,y:it.y,kind:'pkg',col:'#5ee38a'});if(D2(f.x,f.y,it.x,it.y)<50*50){it.got=true;n++;sfxCash();floatText(it.x,it.y-20,'Busta!','#5ee38a');}}
      objHint=`${s.msg}: ${n} su ${st.items.length}`;return n>=st.items.length?1:0;}},
  jump:{init(s,st){st.base=jumpCount;},upd(s,st){if(jumpCount>st.base)return 1;const f=focus();let best=null,bd=1e18;
      for(const r of RAMPS){if(r.d>S.unlock)continue;const d=D2(r.x,r.y,f.x,f.y);if(d<bd){bd=d;best=r;}}if(best)tg(best.x-Math.cos(best.a)*T*3,best.y-Math.sin(best.a)*T*3,'ring');
      if(!P.car)objHint="Ti serve un'auto";return 0;}},
  rescue:{init(s,st){st.base=job.amb.done;job.amb.cool=1;},upd(s,st){if(!P.car||P.car.type!=='ambul'){objHint="Torna sull'ambulanza";return 0;}
      const n=job.amb.done-st.base;objHint=`${s.msg}: ${n} su ${s.n}`;return n>=s.n?1:0;}},
  fare:{init(s,st){st.base=taxi.done;taxi.cool=1;},upd(s,st){if(!P.car||P.car.type!=='taxi'){objHint='Torna su un taxi';return 0;}
      const n=taxi.done-st.base;objHint=`${s.msg}: ${n} su ${s.n}`;return n>=s.n?1:0;}}};
function aiGoto(c,dt){const ai=c.ai;const d=Math.hypot(ai.tx-c.x,ai.ty-c.y);if(d<120||ai.arrived){ai.arrived=true;c.steer=0;c.thr=c.vf>8?-1:0;c.hb=true;return;}navTo(c,dt,ai.F,ai.tx,ai.ty,d<300?130:ai.cruise);}
function aiRace(c,dt){const ai=c.ai;if(ai.hold||ai.k>=ai.pts.length){c.thr=0;c.hb=true;c.steer=0;return;}
  const p=ai.pts[ai.k];if(D2(c.x,c.y,p.x,p.y)<115*115){ai.k++;if(ai.k>=ai.pts.length){c.thr=0;return;}}
  const q=ai.pts[ai.k];let g=null;if(D2(c.x,c.y,q.x,q.y)<420*420&&los(c.x,c.y,q.x,q.y))g=q;else g=fieldStep(ai.F[ai.k],c.x,c.y,3)||q;
  const ad=Math.abs(steerTo(c,g.x,g.y,2.8)),vf=c.vf;c.thr=ad>1.15&&vf>190?-.6:1;c.hb=ad>1&&vf>240;
  const ob=obstacleAhead(c,60+vf*.25);if(ob&&ob.g<30&&!ob.o.mis){c.steer=clamp(c.steer+(R()<.5?.6:-.6),-1,1);}
  if(c.thr>0&&cspd(c)<18){ai.stuck+=dt;if(ai.stuck>1){ai.rev=.8;ai.stuck=0;}}else ai.stuck=Math.max(0,ai.stuck-dt*.5);
  if(ai.rev>0){ai.rev-=dt;c.thr=-1;c.steer=-c.steer;c.hb=false;}}
/* ---------------- TAXI ---------------- */
const taxi={st:'idle',ped:null,dest:null,t:0,cool:3,done:0,d0:0};
function sidewalkSpot(rmin,rmax){const f=focus();for(let k=0;k<60;k++){const a=R()*TAU,r=rnd(rmin,rmax),x=f.x+Math.cos(a)*r,y=f.y+Math.sin(a)*r,tx=Math.floor(x/T),ty=Math.floor(y/T);
  if(!inMap(tx,ty)||map[ti(tx,ty)]!==SW)continue;const d=tdis[ti(tx,ty)];if(d>S.unlock)continue;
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
let siteIn=null;
function siteInside(){const f=focus();for(const k in SITES){const s=SITES[k];if(s.d>S.unlock)continue;if(s.k!=='contact'&&s.k!=='paint'&&s.k!=='gun')continue;if(D2(f.x,f.y,s.x,s.y)<s.r*s.r)return s;}return null;}
function sitesUpd(){const inside=siteInside();if(inside!==siteIn){siteIn=inside;if(inside)enterSite(inside);}}
function enterSite(s){
  if(s.k==='contact'){const c=CONTACTS[s.key];if(MS){toast(c.n+': «Prima finisci quello che stai facendo.»',2200);return;}
    const i=S.mi[c.d];if(i>=MIS[c.d].length){toast(c.n+': «Per ora niente. Goditi la città.»',2400);return;}briefing(c,i);}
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
    else if(p.kind==='pistola'||p.kind==='mitra'){if(P.car)continue;P.ammo[p.kind]+=p.kind==='pistola'?24:90;if(P.weap==='pugni')P.weap=p.kind;p.t=gt+80;sfxPick();toast(WEAP[p.kind].n+' presa',1200);hudWeapon();}}}
