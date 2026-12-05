/* ---------------- HUD ---------------- */
const IC={
  fire:'<path fill="currentColor" d="M12 2a1 1 0 0 1 1 1v1.06A8 8 0 0 1 19.94 11H21a1 1 0 1 1 0 2h-1.06A8 8 0 0 1 13 19.94V21a1 1 0 1 1-2 0v-1.06A8 8 0 0 1 4.06 13H3a1 1 0 1 1 0-2h1.06A8 8 0 0 1 11 4.06V3a1 1 0 0 1 1-1zm0 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>',
  fist:'<path fill="currentColor" d="M7 6a2 2 0 0 1 3.5-1.3A2 2 0 0 1 14 5a2 2 0 0 1 3 1.7V8a2 2 0 0 1 3 1.7V14a7 7 0 0 1-7 7h-1a7 7 0 0 1-6.6-4.7l-1-3A2 2 0 0 1 6 10.6V6zm2 0v5h1V6a.5.5 0 0 0-1 0zm3-1v6h1V5a.5.5 0 0 0-1 0zm3 1.7V11h1V6.7a.5.5 0 0 0-1 0z"/>',
  pistola:'<path fill="currentColor" d="M3 7h16l2 1v3h-3l-1 1h-4l-1.4 1.4.9 4.6H8.6l-.9-5L5 11H3z"/>',
  mitra:'<path fill="currentColor" d="M2 8h18l2 1v2h-4v1.5h-2.5L14 14l1 5h-3l-1-4.5-1.5-1H7v3H5v-3.5L2 11z"/>',
  fucile:'<path fill="currentColor" d="M1 9h17l4 1v2H11l-1 1h-2l-1.6 6H3.6L5 12.5 1 12z"/>',
  granate:'<path fill="currentColor" d="M10 3h4v2h2l1 2-1.4.8A7 7 0 1 1 7 7.6V5h3zm2 6a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>',
  gas:'<path fill="currentColor" d="M12 4l7 8h-4.5v8h-5v-8H5z"/>',
  hb:'<path fill="currentColor" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 3.2a5.8 5.8 0 1 1 0 11.6 5.8 5.8 0 0 1 0-11.6zM11 8v5h2V8zm0 6.5v2h2v-2z"/>'};
let hudCache={};
function hudMoney(delta){const el=$('money');el.textContent='$ '+fmt(S.money);if(delta){el.className='num '+(delta>0?'up':'down');clearTimeout(hudMoney.t);hudMoney.t=setTimeout(()=>el.className='num',700);}}
function hudBars(){const h=Math.round(P.hp),a=Math.round(P.armor);if(hudCache.h!==h){hudCache.h=h;$('hpb').firstChild.style.transform=`scaleX(${h/100})`;}
  if(hudCache.a!==a){hudCache.a=a;$('arb').hidden=a<=0;$('arb').firstChild.style.transform=`scaleX(${a/100})`;}}
function hudWeapon(){const w=P.weap;$('wpnI').innerHTML=w==='pugni'?IC.fist:IC[w];$('wpnN').textContent=w==='pugni'?'Pugni':WEAP[w].melee?WEAP[w].n:`${WEAP[w].n} · ${P.ammo[w]}`;updButtons();}
function hudStars(flash){const el=$('stars');let h='';for(let i=0;i<5;i++){const on=i<WL.lvl;h+=`<svg viewBox="0 0 24 24" class="${on?'on':''}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="${on?'#ffd23f':'rgba(255,255,255,.14)'}" stroke="${on?'#7a4b00':'rgba(0,0,0,.4)'}" stroke-width="1.2"/></svg>`;}
  el.innerHTML=h;el.classList.toggle('flash',!!flash&&WL.lvl>0);if(typeof hudSearch==='function')hudSearch();}
function hudSearch(){const el=$('srch');const on=WL.lvl>0&&WL.unseen>1;el.hidden=!on;}
function hudRadio(){const b=$('radio');b.hidden=!(P.car&&S.set.mus&&MODE==='play');$('radioN').textContent=rad.st<STATIONS.length?STATIONS[rad.st].n:'Radio spenta';}
const SUN='<path fill="currentColor" d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm-1-5h2v3h-2zm0 17h2v3h-2zM2 11h3v2H2zm17 0h3v2h-3zM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4zm12.1 12.1 1.4-1.4 2.1 2.1-1.4 1.4zM4.2 18.4l2.1-2.1 1.4 1.4-2.1 2.1zM16.3 6.3l2.1-2.1 1.4 1.4-2.1 2.1z"/>',MOON='<path fill="currentColor" d="M14.5 2.5A9.5 9.5 0 1 0 21.5 17 8 8 0 0 1 14.5 2.5z"/>',RAINI='<path fill="currentColor" d="M7 15a5 5 0 1 1 1.6-9.7A6 6 0 0 1 20 9.5 3.5 3.5 0 0 1 18 15zm1 2h2l-1.5 4h-2zm5 0h2l-1.5 4h-2z"/>';
let envLast='';function hudEnv(){const ck=clockStr(),ic=ENV.rain>.3?'r':ENV.dark>.5?'m':'s',k=ck+ic;if(k!==envLast){envLast=k;$('clockT').textContent=ck;$('clockI').innerHTML=ic==='r'?RAINI:ic==='m'?MOON:SUN;}
  const sp=$('speed');if(P.car&&MODE==='play'){const v=Math.round(cspd(P.car)*.45);if(sp.hidden)sp.hidden=false;if(sp._v!==v){sp._v=v;sp.innerHTML=v+'<small>km/h</small>';}}else if(!sp.hidden)sp.hidden=true;}
let toastT=0;function toast(msg,ms){const el=$('toast');el.textContent=msg;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),ms||2000);}
let bigT=0;function big(t,col,sub){$('bigT').textContent=t;$('bigT').style.color=col||'#ffd23f';$('bigS').textContent=sub||'';$('big').classList.add('on');clearTimeout(bigT);bigT=setTimeout(bigOff,2800);}
function bigOff(){$('big').classList.remove('on');}
let objLast='';function setObj(t,hint){if(t===objLast)return;objLast=t;$('obj').hidden=!t;$('objT').textContent=t;$('obj').style.borderLeftColor=hint?'#ff7a1a':'';}
let tmrLast=null;function showTimer(t){const el=$('tmr');if(t==null){if(tmrLast!==null){el.hidden=true;tmrLast=null;}return;}
  const s=Math.max(0,Math.ceil(t));if(s===tmrLast)return;tmrLast=s;el.hidden=false;el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');el.classList.toggle('low',s<=10);if(s<=5&&s>0)sfxBeep(0);}
let cnT=0;function showCarName(n){const el=$('cname');el.textContent=n;el.classList.add('on');clearTimeout(cnT);cnT=setTimeout(()=>el.classList.remove('on'),1800);}
function updButtons(){const inCar=!!P.car,wheel=S.set.ctrl==='wheel';document.body.classList.toggle('incar',inCar);document.body.classList.toggle('wheel',wheel);
  $('bBt').textContent=inCar?'ESCI':'ENTRA';
  let ai,at;if(inCar){if(P.car.t.fly){ai=IC.hb;at=P.car.t.fly==='heli'?'SCENDI':'ATTERRA';}else if(wheel){ai=IC.gas;at='GAS';}else{ai=IC.hb;at='FRENO';}}else if(P.weap==='pugni'){ai=IC.fist;at='PUGNO';}else{ai=IC.fire;at='SPARA';}
  $('bAi').innerHTML=ai;$('bAt').textContent=at;$('bC').hidden=!(inCar&&wheel);$('bD').hidden=!(inCar&&wheel);hudRadio();}
/* radar */
const rc=$('radar'),rx=rc.getContext('2d');
function radarDraw(){const sz=122,px=Math.round(sz*DPR);if(rc.width!==px){rc.width=rc.height=px;}
  rx.setTransform(DPR,0,0,DPR,0,0);rx.clearRect(0,0,sz,sz);rx.save();rx.beginPath();rx.arc(sz/2,sz/2,sz/2,0,TAU);rx.clip();
  rx.fillStyle='#1d4864';rx.fillRect(0,0,sz,sz);const f=MODE==='title'&&attract?attract:focus(),K=2.7,tx=f.x/T,ty=f.y/T;
  rx.imageSmoothingEnabled=false;rx.drawImage(mini,sz/2-tx*K,sz/2-ty*K,MW*K,MH*K);radarRoute(rx,sz,K,tx,ty);
  BR.forEach((b,k)=>{if(bridgeLocked(k)){rx.fillStyle='#ff4a4a';rx.fillRect(sz/2+(b.bx-tx)*K,sz/2+(b.y-ty)*K,K,K*2);}});
  const dot=(x,y,col,r,edge)=>{let dx=(x/T-tx)*K,dy=(y/T-ty)*K;const d=Math.hypot(dx,dy),lim=sz/2-6;if(d>lim){if(!edge)return;dx*=lim/d;dy*=lim/d;}
    rx.fillStyle=col;rx.beginPath();rx.arc(sz/2+dx,sz/2+dy,r,0,TAU);rx.fill();rx.strokeStyle='rgba(0,0,0,.6)';rx.lineWidth=1;rx.stroke();};
  if(MODE==='play'){radarExtra(dot);for(const k in SITES){const s=SITES[k];if(s.k==='paint')dot(s.x,s.y,'#ff9a2e',3);else if(s.k==='gun')dot(s.x,s.y,'#ff4a4a',3);}
    for(const c of cars){if(c.type==='police'&&c.ai&&c.ai.mode==='chase'&&!c.dead)dot(c.x,c.y,(gt*4|0)%2?'#ff3b3b':'#3b8bff',3);}
    for(const t of TG){if(t.kind==='cp2')continue;dot(t.x,t.y,t.col,t.kind==='contact'?5:4.5,true);}}
  rx.restore();
  rx.save();rx.translate(sz/2,sz/2);rx.rotate(P.car?P.car.a:(P.ped?P.ped.a:0));rx.fillStyle='#fff';rx.beginPath();rx.moveTo(7,0);rx.lineTo(-5,-5);rx.lineTo(-2,0);rx.lineTo(-5,5);rx.closePath();rx.fill();rx.strokeStyle='#000';rx.lineWidth=1;rx.stroke();rx.restore();
  rx.strokeStyle='rgba(255,255,255,.35)';rx.lineWidth=1;rx.beginPath();rx.arc(sz/2,sz/2,sz/2-.5,0,TAU);rx.stroke();
  rx.fillStyle='rgba(255,255,255,.85)';rx.font="400 13px 'Bebas Neue',sans-serif";rx.textAlign='center';rx.fillText('N',sz/2,12);}
/* ---------------- FINESTRE ---------------- */
let modalOpen=false,modalOnClose=null;
function openModal(html,o){$('mdc').innerHTML=html;$('mdc').className='card'+(o&&o.wide?' wide2':'');$('md').hidden=false;modalOpen=true;modalOnClose=o&&o.onClose||null;IN.A=IN.B=IN.C=IN.D=false;IN.jm=0;IN.jx=IN.jy=0;joyReset();
  const b=$('mdc').querySelector('button');if(b&&!(o&&o.nofocus))setTimeout(()=>{try{b.focus({preventScroll:true});}catch(e){}},50);}
function closeModal(){$('md').hidden=true;modalOpen=false;const f=modalOnClose;modalOnClose=null;if(f)f();}
$('md').addEventListener('pointerdown',e=>{if(e.target.id==='md'&&!$('mdc').querySelector('[data-nodismiss]'))closeModal();});
const SHOP=[{k:'pistola',n:'Pistola',d:'24 colpi',p:400,ic:IC.pistola,f(){P.ammo.pistola+=24;if(P.weap==='pugni')P.weap='pistola';}},
  {k:'mitra',n:'Mitraglietta',d:'90 colpi, spara a raffica',p:1800,ic:IC.mitra,f(){P.ammo.mitra+=90;P.weap='mitra';}},
  {k:'fucile',n:'Fucile a pompa',d:'18 colpi, rosa larga a corta distanza',p:1200,ic:IC.fucile,f(){P.ammo.fucile+=18;P.weap='fucile';}},
  {k:'granate',n:'Granate',d:'5 granate, si lanciano verso il bersaglio',p:900,ic:IC.granate,f(){P.ammo.granate+=5;if(P.weap==='pugni')P.weap='granate';}},
  {k:'armor',n:'Giubbotto antiproiettile',d:'assorbe gran parte dei danni',p:600,ic:'<path fill="currentColor" d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z"/>',f(){P.armor=100;}},
  {k:'med',n:'Kit medico',d:'salute al massimo',p:250,ic:'<path fill="currentColor" d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',f(){P.hp=100;}}];
function pauseModal(){if(MODE!=='play')return;sfxDoor();
  openModal(`<h2>Pausa</h2><div class="list">
  <button class="btn wide" id="pR" type="button">Riprendi</button>
  <button class="btn sec wide" id="pM" type="button">Mappa della città</button>
  <button class="btn sec wide" id="pJ" type="button">Lavori e statistiche</button>
  <button class="btn sec wide" id="pS" type="button">Impostazioni</button>
  <button class="btn sec wide" id="pH" type="button">Comandi</button>${MS?`<button class="btn sec wide" id="pQ" type="button">Missione: cosa devo fare?</button>`:''}</div><p class="sub" style="margin-top:10px">La partita si salva da sola.</p>`);
  $('pR').onclick=closeModal;$('pM').onclick=mapModal;$('pJ').onclick=statsModal;$('pS').onclick=settingsModal;$('pH').onclick=()=>helpModal(pauseModal);if($('pQ'))$('pQ').onclick=missionHelp;}
/* aiuto sulla missione in corso: cosa fare adesso, e vie d'uscita se ci si blocca */
const SAFE_SKIP={enter:1,stat:1,chk:1,gps:1,say:1,pay:1,recruit:1,pickup:1};
function missionHelp(){if(!MS){closeModal();return;}const s=MS.m.steps[MS.si],w=WHO[MS.m.who];
  const tips={enter:'Segui la freccia gialla fino alla porta indicata ed entra camminando.',stat:'Dentro al locale vai sul cerchio verde davanti al bancone: compare il pulsante verde in basso (COMPRA, CASA, PARLA…). Toccalo e scegli la voce indicata.',
    chk:'Vai sul cerchio verde davanti al bancone e tocca il pulsante verde in basso; nel menu scegli quello che chiede la missione.',gps:'Tocca il radar in alto a destra: si apre la mappa. Tocca il punto giallo: comparirà la strada viola da seguire.',
    getcar:'Avvicinati a un’auto e tocca ENTRA.',goto:'Segui la freccia gialla o il percorso viola sul radar.',deliver:'Porta il mezzo dentro al cerchio giallo e rallenta.',tail:'Resta tra 20 e 100 metri dal mezzo: né troppo vicino né troppo lontano.',
    kill:'I nemici sono segnati in rosso. Compra un’arma in armeria se non ne hai, e tieniti al riparo.',cp:'Passa dentro i cerchi gialli, uno dopo l’altro.'};
  openModal(`<div class="who"><div class="av" style="background:${w.col}">${w.ini}</div><div><b>${esc(MS.m.t)}</b><span>passo ${MS.si+1} di ${MS.m.steps.length}</span></div></div>
  <p class="quote">${esc(objHint||s.msg||'')}</p><p class="sub">${esc(tips[s.t]||'Segui la freccia gialla e l’obiettivo scritto in alto.')}</p>
  <div class="list"><button class="btn wide" id="qB" type="button">Ho capito</button><button class="btn sec wide" id="qR" type="button">Ricomincia la missione</button>${SAFE_SKIP[s.t]?`<button class="btn sec wide" id="qS" type="button">Salta questo passaggio</button>`:''}${MS.m.tut?`<button class="btn sec wide" id="qT" type="button">Salta tutta la missione</button>`:''}</div>`);
  $('qB').onclick=closeModal;$('qR').onclick=()=>{const i=MS.i;closeModal();missionCleanup();MS=null;setObj('');showTimer(null);if(P.car&&P.car.mis)exitCar();startMission(i);};
  if($('qS'))$('qS').onclick=()=>{closeModal();if(s.t==='chk'&&s.k==='rent'&&!S.rent){const I=PT('u:apt').I;if(I)S.rent={id:I.id,cost:rentPrice(I),due:(S.day||1)+7};}if(s.t==='chk'&&s.k==='bag10'&&S.bag<10)S.bag=10;if(s.t==='recruit')hireCrew(MS.st.p);toast('Passaggio saltato',1400);nextStep();};
  if($('qT'))$('qT').onclick=()=>{closeModal();const m=MS.m;missionCleanup();MS=null;setObj('');showTimer(null);campAdvance(m,Math.round(m.rew*.5),true);};}
let MAPV=null;
function mapModal(){openModal(`<div class="mapw"><div id="mapbox" style="position:relative;overflow:hidden;touch-action:none;border-radius:10px"><canvas id="mapc" style="display:block"></canvas>
  <div style="position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px"><button class="btn sec" id="mZi" type="button" style="padding:4px 12px">+</button><button class="btn sec" id="mZo" type="button" style="padding:4px 12px">−</button><button class="btn sec" id="mZc" type="button" style="padding:4px 8px">◎</button></div></div>
  <div class="mapside"><h2>Città Rovente e dintorni</h2><div class="legend"><span><i style="background:#fff"></i>Tu</span><span><i style="background:#ffd23f"></i>Obiettivo</span><span><i style="background:#ff9a2e"></i>Carrozzeria</span><span><i style="background:#ff4a4a"></i>Armeria</span><span><i style="background:#e8edf2"></i>Ospedale</span><span><i style="background:#3b6fd6"></i>Polizia</span><span><i style="background:#5ee38a"></i>Casa tua</span><span><i style="background:#c77dff"></i>Destinazione</span></div><p class="sub" style="font-size:12px">Tocca un punto della mappa per farti guidare.</p><button class="btn sec wide" id="mGc" type="button">Cancella destinazione</button><button class="btn wide" id="mX" type="button">Chiudi</button></div></div>`,{wide:true,onClose:()=>{}});
  $('mX').onclick=()=>{closeModal();pauseModal();};
  const land=innerWidth>innerHeight,cw=$('mdc').clientWidth-36,aw=land?cw-190:cw,ah=land?innerHeight-70:innerHeight-300;
  const w=Math.round(Math.max(200,aw)),h=Math.round(Math.max(200,ah)),c=$('mapc');c.style.width=w+'px';c.style.height=h+'px';c.width=Math.round(w*DPR);c.height=Math.round(h*DPR);
  const fit=Math.min(w/MW,h/MH),f=focus();if(!MAPV)MAPV={k:Math.max(fit,Math.min(4,fit*5)),cx:f.x/T,cy:f.y/T};MAPV.k=Math.max(fit,Math.min(MAPV.k,12));
  const draw=()=>{const g=c.getContext('2d'),K=MAPV.k;MAPV.cx=clamp(MAPV.cx,w/2/K,Math.max(w/2/K,MW-w/2/K));MAPV.cy=clamp(MAPV.cy,h/2/K,Math.max(h/2/K,MH-h/2/K));
    const ox=MW*K<w?(w-MW*K)/2:w/2-MAPV.cx*K,oy=MH*K<h?(h-MH*K)/2:h/2-MAPV.cy*K;MAPV.ox=ox;MAPV.oy=oy;const X=x=>ox+x/T*K,Y=y=>oy+y/T*K;
    g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='#1d4864';g.fillRect(0,0,w,h);g.imageSmoothingEnabled=K<2;g.drawImage(mini,ox,oy,MW*K,MH*K);
    DIST.forEach(D=>{const nm=D.n.toUpperCase(),fs=Math.min(26,(D.x1-D.x0)*K/(nm.length*.55));if(fs<9)return;g.font=`400 ${fs}px 'Bebas Neue',sans-serif`;g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.7)';
      const lx=ox+(D.x0+D.x1)/2*K,ly=oy+(D.town?D.y0-1:D.y0+5)*K+fs*.4;g.strokeText(nm,lx,ly);g.fillStyle=D.col;g.fillText(nm,lx,ly);});
    const dot=(x,y,col,r)=>{g.fillStyle=col;g.beginPath();g.arc(X(x),Y(y),r,0,TAU);g.fill();g.strokeStyle='#000';g.lineWidth=1.2;g.stroke();};
    for(const k in SITES){const s=SITES[k];const col={paint:'#ff9a2e',gun:'#ff4a4a',hospital:'#e8edf2',police:'#3b6fd6'}[s.k];if(col)dot(s.x,s.y,col,Math.max(3,Math.min(7,K*.9)));}
    if(typeof homeMarks==='function')for(const m of homeMarks())dot(m.x,m.y,'#5ee38a',Math.max(3.5,Math.min(7,K)));
    for(const t of TG){if(t.kind==='cp2')continue;dot(t.x,t.y,t.col,Math.max(5,Math.min(9,K*1.2)));if(t.kind==='contact'&&K>1.2){g.fillStyle='#1a0d06';g.font=`400 ${Math.max(9,Math.min(14,K*1.6))}px 'Bebas Neue',sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t.lab,X(t.x),Y(t.y)+1);g.textBaseline='alphabetic';}}
    if(GPS){g.strokeStyle='#c77dff';g.lineWidth=3;g.beginPath();GPS.route.forEach((p,k)=>k?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y)));g.stroke();dot(GPS.x,GPS.y,'#c77dff',7);}
    const ff=focus();g.save();g.translate(X(ff.x),Y(ff.y));g.rotate(P.car?P.car.a:P.ped.a);g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=1.5;g.beginPath();g.moveTo(9,0);g.lineTo(-6,-6);g.lineTo(-2,0);g.lineTo(-6,6);g.closePath();g.fill();g.stroke();g.restore();};
  draw();const zoom=f2=>{MAPV.k=Math.max(fit,Math.min(12,MAPV.k*f2));draw();};$('mZi').onclick=()=>zoom(1.6);$('mZo').onclick=()=>zoom(1/1.6);$('mZc').onclick=()=>{const q=focus();MAPV.cx=q.x/T;MAPV.cy=q.y/T;MAPV.k=Math.max(MAPV.k,4);draw();};
  let drag=null;c.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,m:0};c.setPointerCapture(e.pointerId);};c.onpointermove=e=>{if(!drag)return;drag.m+=Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y);MAPV.cx-=(e.clientX-drag.x)/MAPV.k;MAPV.cy-=(e.clientY-drag.y)/MAPV.k;drag.x=e.clientX;drag.y=e.clientY;draw();};
  c.onpointerup=e=>{if(drag&&drag.m<8){const r=c.getBoundingClientRect(),wx=(e.clientX-r.left-MAPV.ox)/MAPV.k*T,wy=(e.clientY-r.top-MAPV.oy)/MAPV.k*T;if(wx>0&&wy>0&&wx<MW*T&&wy<MH*T){gpsSet(wx,wy);gpsT=0;gpsUpd(1);draw();}}drag=null;};$('mGc').onclick=()=>{gpsClear();draw();};
  c.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.25:.8);};}
function statsModal(){const st=S.st,nc=pickups.filter(p=>p.kind==='case').length,tot=CAMP.length,cur=S.cmp|0;
  let ml='';for(let c=1;c<CHAP.length;c++){const list=CAMP.map((m,i)=>[m,i]).filter(q=>q[0].ch===c);if(!list.length)continue;const w=WHO[list[0][0].who];
    ml+=`<div style="font-weight:800;color:${w.col};margin-top:6px">Capitolo ${c} · ${esc(CHAP[c])}</div>`+list.map(([m,i])=>`<div class="${i<cur?'ok':i===cur?'cur':'lock'}"><i></i>${esc(m.t)} <small style="opacity:.6">· ${esc(WHO[m.who].n)}</small></div>`).join('');}
  const hh=Math.floor(st.time/3600),mm=Math.floor(st.time%3600/60);
  openModal(`<h2>Storia</h2><div class="mlist">${ml}</div><h2>Statistiche</h2><div class="stats">
  <span>Missioni fatte</span><b>${Math.min(cur,tot)} su ${tot}</b><span>Valigette trovate</span><b>${S.got.length} su ${nc}</b>
  <span>Auto rubate</span><b>${fmt(st.cars)}</b><span>Pedoni investiti</span><b>${fmt(st.peds)}</b><span>Fughe riuscite</span><b>${fmt(st.fuga)}</b>
  <span>Arresti</span><b>${fmt(st.arr)}</b><span>Volte in ospedale</span><b>${fmt(st.osp)}</b><span>Corse in taxi</span><b>${fmt(st.taxi)}</b>
  <span>Feriti soccorsi</span><b>${fmt(st.soccorsi||0)}</b><span>Criminali fermati</span><b>${fmt(st.vig||0)}</b><span>Salti</span><b>${fmt(st.salti||0)} · rampe ${S.jumps.length} su ${RAMPS.length}</b><span>Lampioni abbattuti</span><b>${fmt(st.lampioni||0)}</b>
  <span>Esplosioni</span><b>${fmt(st.boom)}</b><span>Chilometri guidati</span><b>${(st.km).toFixed(1).replace('.',',')}</b><span>Tempo di gioco</span><b>${hh} h ${mm} min</b></div>
  <button class="btn wide" id="sX" type="button">Indietro</button>`);$('sX').onclick=pauseModal;}
function seg(id,opts,val){return`<div class="seg" id="${id}">${opts.map(([v,l])=>`<button type="button" data-v="${v}" class="${String(val)===String(v)?'on':''}">${l}</button>`).join('')}</div>`;}
function settingsModal(back){openModal(`<h2>Impostazioni</h2>
  <div class="tog"><span>Guida</span>${seg('sCtrl',[['dir','Direzione'],['wheel','Volante']],S.set.ctrl)}</div>
  <p class="sub" style="margin:6px 0 4px">Direzione: punta il joystick dove vuoi andare. Volante: il joystick sterza, GAS e RETRO a destra.</p>
  <div class="tog"><span>Radio in auto</span>${seg('sMus',[[1,'Sì'],[0,'No']],S.set.mus)}</div>
  <div class="tog"><span>Effetti sonori</span>${seg('sSfx',[[1,'Sì'],[0,'No']],S.set.sfx)}</div>
  <div class="tog"><span>Vibrazione</span>${seg('sVib',[[1,'Sì'],[0,'No']],S.set.vib)}</div>
  <div class="tog"><span>Grafica</span>${seg('sQ',[['hi','Nitida'],['lo','Leggera']],S.set.q)}</div>
  <div class="tog"><span>Giorno e notte</span>${seg('sCy',[[1,'Sì'],[0,'Sempre giorno']],S.set.cycle)}</div>
  <div class="tog"><span>Pioggia</span>${seg('sMe',[[1,'Sì'],[0,'No']],S.set.meteo)}</div>
  <div class="row"><button class="btn red" id="sReset" type="button">Ricomincia</button><button class="btn" id="sX" type="button">Fatto</button></div>`);
  const bind=(id,k,num)=>$(id).querySelectorAll('button').forEach(b=>b.onclick=()=>{S.set[k]=num?+b.dataset.v:b.dataset.v;$(id).querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));applySettings();save();});
  bind('sCtrl','ctrl');bind('sMus','mus',1);bind('sSfx','sfx',1);bind('sVib','vib',1);bind('sQ','q');bind('sCy','cycle',1);bind('sMe','meteo',1);
  $('sX').onclick=()=>{closeModal();if(MODE==='play')pauseModal();};
  $('sReset').onclick=()=>{openModal(`<h2>Ricominciare?</h2><p>Perdi soldi, lavori fatti e valigette. Non si torna indietro.</p><div class="row"><button class="btn sec" id="rN" type="button">No</button><button class="btn red" id="rY" type="button">Sì, da capo</button></div>`);
    $('rN').onclick=()=>settingsModal();$('rY').onclick=()=>{try{localStorage.removeItem(SKEY);}catch(e){}location.reload();};};}
function applySettings(){QDPR=S.set.q==='lo'?1.25:2;resize();if(SG)SG.gain.value=S.set.sfx?1:0;if(!S.set.mus)radioOff();else if(P.car)radioOn();updButtons();}
function helpModal(back){const touch=!document.body.classList.contains('desk');
  openModal(`<h2>Comandi</h2>${touch?`<div class="keys"><kbd>Joystick</kbd><span>a sinistra: cammini; in auto punti la direzione (o sterzi, in modalità Volante)</span>
  <kbd>ENTRA / ESCI</kbd><span>sali sull'auto più vicina, anche se c'è qualcuno al volante</span><kbd>SPARA / PUGNO</kbd><span>a piedi; mira da sola sul bersaglio più vicino</span>
  <kbd>FRENO</kbd><span>in auto: freno a mano per le derapate</span><kbd>Arma e radio</kbd><span>tocca l’arma in alto per scegliere tra quelle che hai; tocca la radio per cambiare stazione</span><kbd>Radar</kbd><span>toccalo per aprire la mappa</span></div>`:''}
  <div class="keys"><kbd>WASD / frecce</kbd><span>muoversi e guidare</span><kbd>Spazio</kbd><span>freno a mano</span><kbd>E / Invio</kbd><span>entra, esci</span><kbd>F / Ctrl</kbd><span>spara</span><kbd>Q</kbd><span>cambia arma (o tocca l’arma in alto)</span><kbd>R</kbd><span>cambia stazione radio</span><kbd>X</kbd><span>azione: parla, compra, dormi, bevi, pesca, gioca</span><kbd>N</kbd><span>nitro (se montato)</span><kbd>I</kbd><span>zaino</span><kbd>M</kbd><span>mappa</span><kbd>P / Esc</kbd><span>pausa</span></div>
  <p class="sub"><b>Missioni.</b> L’obiettivo è sempre scritto in alto, e la freccia gialla ti porta dove serve. Se non sai cosa fare tocca la scritta dell’obiettivo: si apre l’aiuto, da cui puoi anche ricominciare la missione o saltare un passaggio. Le missioni arrivano per telefono (se l’hai rimandata, tocca la scritta in alto) o dai contatti segnati sulla mappa con una lettera: entra nel cerchio per parlarci. La mappa si apre toccando il radar: tocca un punto per farti guidare. Le missioni di prova si possono saltare; dopo tre tentativi falliti puoi saltare anche le altre, con metà paga.</p>
  <p class="sub"><b>Polizia.</b> Gli agenti ti vedono solo se hanno la visuale libera. Quando ti perdono di vista le stelle lampeggiano e vanno a cercarti dove ti hanno visto l'ultima volta: gira dietro agli edifici o entra in un locale e resta nascosto qualche secondo, e le stelle spariscono. Un reato senza testimoni resta impunito; se un passante ti vede, chiama la polizia (e se lo fermi prima, niente stelle). La carrozzeria ripara l'auto e ti toglie la polizia di dosso.</p>
  <p class="sub"><b>Vita di tutti i giorni.</b> Sotto la salute ci sono fame, sete ed energia: scendono col tempo, e se fame o sete arrivano a zero perdi salute. Mangi e bevi nei bar, nei ristoranti e nei negozi (o con quello che hai nello zaino), alle fontane bevi gratis, dormi a casa tua o in hotel. Quando puoi fare qualcosa compare un pulsante verde in basso. Lo zaino (in alto a sinistra) tiene gli oggetti: zaini più grandi nei negozi di sport. Negli appartamenti dei condomini si va in affitto; le case con il cartello VENDESI si comprano. Nei locali puoi anche lavorare a turni, in banca versare i soldi, con la canna pescare vicino all'acqua e col telefono chiamare un taxi.</p>
  <p class="sub"><b>Volare e navigare.</b> Elicottero: il joystick (o le frecce) lo sposta e sale da solo; tieni premuto SCENDI (o Spazio) per atterrare. Aereo: accelera sulla pista finché decolla, il joystick sterza; ATTERRA lo fa scendere: tocca terra piano e su un terreno piatto. Se scendi in volo apri il paracadute. Le barche si guidano come le auto; in acqua nuoti, ma consumi energia.</p>
  <p class="sub"><b>Edifici.</b> A piedi puoi entrare da ogni porta: bar e ristoranti (salute), supermercati e negozi, ospedale (cure), hotel (dormi fino al mattino e la polizia ti perde), armeria, banca, uffici, case. Fermati sul cerchio verde davanti al bancone per comprare; con un'arma in mano puoi tentare una rapina.</p>
  <button class="btn wide" id="hX" type="button">Ho capito</button>`);$('hX').onclick=()=>{closeModal();if(back)back();};}
function introModal(){openModal(`<div class="who"><div class="av" style="background:#e0b46b">G</div><div><b>Benvenuto a Città Rovente</b><span>una città, quattro paesi, campagna, montagna, lago, mare e un’isola</span></div></div>
  <p class="quote">Sei arrivato con il traghetto della sera, con una valigia e pochi spiccioli. Lo zio Gino ti aspetta al Bar del Molo.</p>
  <p>Le prime missioni ti insegnano a vivere qui: mangiare, trovare casa, dormire, lavorare, comprare, guidare, parlare con la gente. Poi arrivano i lavori veri… e i debiti con il Corvo. Le missioni arrivano per telefono o dai contatti segnati sulla mappa con una lettera; l’obiettivo è sempre scritto in alto.</p>
  <button class="btn wide" id="iGo" type="button">Si parte</button>`,{onClose:()=>{}});$('iGo').onclick=()=>{closeModal();S.intro=1;ring.t=1.5;save();};}
function endingModal(){const st=S.st;openModal(`<h2>Città Rovente è tua</h2><p class="quote">«Il Corvo non vola più. Nessuno ti chiederà altri soldi. Resta pure sull’isola finché vuoi… ma qualcosa mi dice che tornerai in città.» Il Capitano</p>
  <p>Hai finito la storia. La città resta aperta: compra case, elabora auto, cerca le valigette che mancano, lavora, gioca nei bar o semina la polizia per sport.</p>
  <div class="stats"><span>Soldi</span><b>$ ${fmt(S.money)}</b><span>Valigette</span><b>${S.got.length} su ${pickups.filter(p=>p.kind==='case').length}</b><span>Auto rubate</span><b>${fmt(st.cars)}</b></div>
  <button class="btn wide" id="eX" type="button">Continua a giocare</button>`);$('eX').onclick=closeModal;sfxWin();}
/* ---------------- COMANDI: joystick, pulsanti, tastiera ---------------- */
const jb=$('jb'),jk=$('jk');let joyId=null,jox=0,joy=0;
function joyReset(){joyId=null;IN.jx=IN.jy=IN.jm=0;jb.classList.remove('on');jk.style.transform='';const r=$('jz').getBoundingClientRect();jb.style.left=(r.left+Math.min(110,r.width*.4))+'px';jb.style.top=(innerHeight-120-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sab'))||0))+'px';}
$('jz').addEventListener('pointerdown',e=>{if(joyId!==null||modalOpen)return;e.preventDefault();joyId=e.pointerId;try{$('jz').setPointerCapture(e.pointerId);}catch(_){}jox=e.clientX;joy=e.clientY;jb.style.left=jox+'px';jb.style.top=joy+'px';jb.classList.add('on');IN.jx=IN.jy=IN.jm=0;initAudio();desk(false);});
$('jz').addEventListener('pointermove',e=>{if(e.pointerId!==joyId)return;let dx=e.clientX-jox,dy=e.clientY-joy;const d=Math.hypot(dx,dy),R0=56;
  if(d>R0*1.6){jox+=dx*(1-R0*1.6/d);joy+=dy*(1-R0*1.6/d);jb.style.left=jox+'px';jb.style.top=joy+'px';dx=e.clientX-jox;dy=e.clientY-joy;}
  const dd=Math.hypot(dx,dy),k=dd>R0?R0/dd:1;jk.style.transform=`translate(${dx*k}px,${dy*k}px)`;IN.jm=Math.min(1,dd/R0);IN.jx=dd?dx/dd*IN.jm:0;IN.jy=dd?dy/dd*IN.jm:0;});
for(const ev of['pointerup','pointercancel','lostpointercapture'])$('jz').addEventListener(ev,e=>{if(e.pointerId===joyId)joyReset();});
document.querySelectorAll('.cb').forEach(b=>{const k=b.dataset.b;
  b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(_){}IN[k]=true;b.classList.add('on');if(k==='B')IN.bPress=true;initAudio();desk(false);});
  for(const ev of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{IN[k]=false;b.classList.remove('on');});
  b.addEventListener('contextmenu',e=>e.preventDefault());});
$('wpn').onclick=()=>{if(MODE==='play'&&!modalOpen)weaponPicker();};$('radarW').onclick=()=>{if(MODE==='play'&&!modalOpen)mapModal();};$('obj').onclick=()=>{if(MODE!=='play'||modalOpen)return;if(MS){missionHelp();return;}if(curM()&&curM().at!=='site')phoneRing();};$('radio').onclick=()=>{radioNext();toast(rad.st<STATIONS.length?STATIONS[rad.st].n:'Radio spenta',1200);};
$('pause').onclick=()=>{if(!modalOpen)pauseModal();};
function cycleWeapon(){const list=['pugni'].concat(Object.keys(WEAP).filter(w=>w!=='pugni'&&P.ammo[w]>0));const i=list.indexOf(P.weap);P.weap=list[(i+1)%list.length];hudWeapon();sfxDoor();}
const KEYMAP={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'hb',KeyF:'fire',ControlLeft:'fire',ControlRight:'fire',ShiftLeft:'walk'};
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT')return;const k=KEYMAP[e.code];
  if(modalOpen){if(e.code==='Escape'){e.preventDefault();closeModal();}return;}
  if(k){IN.keys[k]=true;e.preventDefault();desk(true);initAudio();if(k==='hb'&&!P.car)IN.keys.fire=true;return;}
  if(e.repeat)return;
  if(e.code==='KeyE'||e.code==='Enter'){if(MODE==='title'){$('tPlay').click();return;}IN.bPress=true;desk(true);}
  else if(e.code==='KeyQ')cycleWeapon();else if(e.code==='KeyR'&&P.car)$('radio').click();else if(e.code==='KeyM'&&MODE==='play')mapModal();else if(e.code==='KeyP'||e.code==='Escape')pauseModal();});
addEventListener('keyup',e=>{const k=KEYMAP[e.code];if(k){IN.keys[k]=false;if(k==='hb')IN.keys.fire=false;}});
addEventListener('blur',()=>{IN.keys={};IN.A=IN.B=IN.C=IN.D=false;joyReset();});
function desk(on){if(document.body.classList.contains('desk')!==on)document.body.classList.toggle('desk',on);}
/* ---------------- AGGIORNAMENTI: all'apertura, se c'è una versione nuova, la propone ---------------- */
const GAME_VER='6.1',GAME_NEWS=[
  'Ogni posto dove si lavora, si compra o si usa un servizio ha ora un bancone raggiungibile con il cerchio verde (prima magazzini, fabbriche e officine non lo avevano e la missione del primo stipendio si bloccava)',
  'Dentro al locale giusto una freccia verde ti porta al bancone e l’obiettivo ti dice cosa toccare',
  'Tocca la scritta dell’obiettivo in alto: si apre l’aiuto della missione, da cui puoi ricominciarla o saltare un passaggio se ti blocchi',
  'Il poligono di tiro si apre anche dal bancone dell’armeria; la slot machine conta come partita giocata',
  'Se finisci una missione davanti al contatto, ti propone subito la successiva',
  'Corretti la posizione del castello nell’ultimo capitolo e un raro blocco audio',
  'Tutte le 53 missioni provate da capo a fondo usando i pulsanti veri del gioco, e controllati uno per uno i 439 locali con bancone'];
const SITE='https://marco-kear.github.io/rovente/';
function verN(v){const p=String(v).split('.').map(Number);return(p[0]||0)*1e6+(p[1]||0)*1e3+(p[2]||0);}
let updInfo=null,updLast=0;
function verURL(){if(window.__verURL)return window.__verURL;const h=location.hostname;if(h==='marco-kear.github.io')return'./version.json';if(h==='appassets.balistica')return SITE+'version.json';return null;}
async function updCheck(){const u=verURL();if(!u||Date.now()-updLast<6e5)return;updLast=Date.now();
  try{const r=await fetch(u+(u.includes('?')?'&':'?')+'t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const j=await r.json();
    if(j&&j.v&&verN(j.v)>verN(GAME_VER)){updInfo=j;let later='';try{later=sessionStorage.getItem('rov_later')||'';}catch(e){}if(later!==String(j.v))whenFree(modalUpdate);}}catch(e){}}
function whenFree(fn){const t=setInterval(()=>{if(!modalOpen&&MODE!=='dead'&&!MS){clearInterval(t);fn();}},1500);}
function modalUpdate(){const j=updInfo;if(!j)return;
  openModal(`<h2>Aggiornamento disponibile</h2><p>È pronta la versione <b>${esc(j.v)}</b> (tu hai la ${GAME_VER}).</p>
  ${(j.notes||[]).length?`<ul class="news">${j.notes.slice(0,8).map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}
  <p class="sub">La partita è salvata: dopo l'aggiornamento riprendi da dove eri.</p><button class="btn wide" id="uGo" type="button" data-nodismiss>Aggiorna ora</button><div style="height:8px"></div><button class="btn sec wide" id="uLater" type="button">Più tardi</button>`);
  $('uGo').onclick=doUpdate;$('uLater').onclick=()=>{try{sessionStorage.setItem('rov_later',String(j.v));}catch(e){}closeModal();};}
async function doUpdate(){save();const b=$('uGo');if(b){b.disabled=true;b.textContent='Aggiorno…';}
  if(location.hostname==='appassets.balistica'){location.replace('https://appassets.balistica/index.html');return;}
  try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));}catch(e){}
  try{const r=await navigator.serviceWorker.getRegistration();if(r)await r.update();}catch(e){}
  location.replace(location.pathname+'?v='+encodeURIComponent(updInfo.v));}
function modalNews(){openModal(`<h2>Novità della versione ${GAME_VER}</h2><ul class="news">${GAME_NEWS.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><button class="btn wide" id="nOk" type="button">Si riparte</button>`);$('nOk').onclick=closeModal;}
