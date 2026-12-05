/* ---------------- ARSENALE COMPLETO: armi bianche, pistole, mitra, fucili, armi pesanti, da lancio ----------------
   Lanciarazzi (con aggancio sui mezzi), lanciagranate, lanciafiamme, minigun, balestra, taser, pistola lanciarazzi,
   molotov, bombe adesive, fumogeni e fuochi d'artificio. L'armeria le divide per categoria; toccando l'arma in alto
   si apre l'elenco di quelle che hai. */
Object.assign(WEAP,{
  tirapugni:{n:'Tirapugni',melee:1,dmg:28,rate:.3,reach:20,cat:'bianche'},manganello:{n:'Manganello',melee:1,dmg:24,rate:.45,reach:26,knock:1,cat:'bianche'},
  chiave:{n:'Chiave inglese',melee:1,dmg:32,rate:.5,reach:24,cat:'bianche'},piedeporco:{n:'Piede di porco',melee:1,dmg:38,rate:.55,reach:28,cat:'bianche'},
  golf:{n:'Mazza da golf',melee:1,dmg:30,rate:.55,reach:32,knock:1,cat:'bianche'},machete:{n:'Machete',melee:1,dmg:52,rate:.45,reach:28,cat:'bianche'},
  ascia:{n:'Ascia',melee:1,dmg:64,rate:.75,reach:28,cat:'bianche'},katana:{n:'Katana',melee:1,dmg:72,rate:.5,reach:34,cat:'bianche'},
  pesante:{n:'Pistola pesante',dmg:55,rate:.45,spd:1500,spr:.03,cat:'pistole'},automatica:{n:'Pistola automatica',dmg:17,rate:.07,spd:1300,spr:.12,cat:'pistole'},
  epoca:{n:'Pistola d’epoca',dmg:40,rate:.42,spd:1350,spr:.03,cat:'pistole'},taser:{n:'Taser',dmg:0,rate:.9,spd:900,spr:.02,life:.2,taser:1,cat:'pistole'},
  segnali:{n:'Pistola lanciarazzi',dmg:20,rate:1,spd:700,spr:.02,life:.7,flare:1,cat:'pistole'},
  tattico:{n:'Mitra tattico',dmg:16,rate:.07,spd:1450,spr:.07,cat:'mitra'},tamburo:{n:'Mitra a tamburo',dmg:19,rate:.08,spd:1350,spr:.1,cat:'mitra'},
  difesa:{n:'Mitra da difesa',dmg:15,rate:.055,spd:1500,spr:.08,cat:'mitra'},
  canne:{n:'Canne mozze',dmg:22,rate:.8,spd:1000,spr:.42,pel:10,life:.17,cat:'pompa'},autofucile:{n:'Fucile automatico',dmg:15,rate:.26,spd:1150,spr:.22,pel:7,life:.24,cat:'pompa'},
  combat:{n:'Fucile da combattimento',dmg:18,rate:.45,spd:1200,spr:.17,pel:8,life:.3,cat:'pompa'},
  carabina:{n:'Carabina',dmg:26,rate:.12,spd:1800,spr:.04,life:.55,cat:'fucili'},bullpup:{n:'Fucile bullpup',dmg:25,rate:.1,spd:1800,spr:.035,life:.55,cat:'fucili'},
  battaglia:{n:'Fucile da battaglia',dmg:38,rate:.18,spd:1900,spr:.03,life:.6,cat:'fucili'},caccia:{n:'Fucile da caccia',dmg:90,rate:1,spd:2300,spr:.01,life:.8,range:700,cat:'fucili'},
  antimat:{n:'Fucile anti-materiale',dmg:260,rate:1.8,spd:2900,spr:.003,life:1,range:1000,cat:'fucili'},
  mitragliatrice:{n:'Mitragliatrice',dmg:22,rate:.07,spd:1600,spr:.08,life:.6,cat:'pesanti'},minigun:{n:'Minigun',dmg:16,rate:.035,spd:1600,spr:.1,life:.55,spin:1,cat:'pesanti'},
  lanciarazzi:{n:'Lanciarazzi',rate:1.3,rocket:1,range:900,cat:'pesanti'},lanciagranate:{n:'Lanciagranate',rate:.75,gl:1,range:520,cat:'pesanti'},
  lanciafiamme:{n:'Lanciafiamme',rate:.05,flame:1,range:150,cat:'pesanti'},balestra:{n:'Balestra',dmg:110,rate:1.1,spd:1000,spr:.01,life:.6,quiet:1,bolt:1,cat:'pesanti'},
  fuochi:{n:'Lanciafuochi d’artificio',rate:.8,fw:1,range:600,cat:'pesanti'},
  molotov:{n:'Molotov',rate:.9,thr:1,molo:1,cat:'lancio'},adesive:{n:'Bombe adesive',rate:.9,thr:1,sticky:1,cat:'lancio'},fumogeni:{n:'Fumogeni',rate:.9,thr:1,smoke:1,cat:'lancio'}});
for(const[k,c]of[['coltello','bianche'],['mazza','bianche'],['pistola','pistole'],['revolver','pistole'],['silenziata','pistole'],['mitra','mitra'],['micro','mitra'],['fucile','pompa'],['doppietta','pompa'],['assalto','fucili'],['cecchino','fucili'],['granate','lancio']])WEAP[k].cat=c;
const ICP={blade:'M3 14l11-9 3 1-9 11H5z',club:'M4 20l-1-1 11-12 3 3-11 11zM15 6l3-3 3 3-3 3z',pistol:'M3 7h16l2 1v3h-3l-1 1h-4l-1.4 1.4.9 4.6H8.6l-.9-5L5 11H3z',
  smg:'M2 8h18l2 1v2h-4v1.5h-2.5L14 14l1 5h-3l-1-4.5-1.5-1H7v3H5v-3.5L2 11z',shot:'M1 9h17l4 1v2H11l-1 1h-2l-1.6 6H3.6L5 12.5 1 12z',rifle:'M1 8h19l3 1v2h-6l-1 2h-3l1 5h-3l-1-5H8l-2 2H3v-3l-2-1z',
  sniper:'M1 10h22v2H12l-1 1H8l-2 5H3l1.5-5H1zM8 6h6v3H8z'};
Object.assign(IC,{
  tirapugni:'<path fill="currentColor" d="M4 9h16v6H4zm2 1.5v3h2v-3zm4 0v3h2v-3zm4 0v3h2v-3zM7 15h10l-2 4H9z"/>',manganello:'<path fill="currentColor" d="M3 19l2 2 13-13-2-2zM15 5l2-2 4 4-2 2zM6 14l4 4-1 1-4-4z"/>',
  chiave:'<path fill="currentColor" d="M15 3a5 5 0 0 0-4.6 6.9L3 17.3 6.7 21l7.4-7.4A5 5 0 0 0 21 9l-3 1-2-2 1-3zM6.5 18a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>',
  piedeporco:'<path fill="currentColor" d="M18 2l3 1-1 3-1-1-12 15-2-2L17 4z"/>',golf:'<path fill="currentColor" d="M17 2h2L8 18l2 1-1 3-6-2 1-3 2 .5z"/>',
  machete:'<path fill="currentColor" d="M2 16l14-12c3-1 5 1 5 3L7 20l-2-1-3 2-1-1 2-3z"/>',ascia:'<path fill="currentColor" d="M13 2c4 0 8 3 8 8l-5-1-2-2zM14 7l2 2L5 21l-2-2z"/>',
  katana:'<path fill="currentColor" d="M21 2L8 15l1 1L22 3zM7 15l2 2-1 1-1-1-3 3-1-1 3-3-1-1z"/>',
  pesante:'<path fill="currentColor" d="'+ICP.pistol+'M14 5h5v2h-5z"/>',automatica:'<path fill="currentColor" d="'+ICP.pistol+'M9 13h3v7H9z"/>',epoca:'<path fill="currentColor" d="M2 8h15l3 1v2h-5l-2 2 1 6H10l-1-6-2-1H2z"/>',
  taser:'<path fill="#ffd23f" d="M3 8h13l2 2v2h-6l-1.5 1.5L11 19H7.5l-1-6L5 12H3z"/><path fill="#4aa8ff" d="M18 6l4-2-3 4 3 1-5 3 2-3z"/>',
  segnali:'<path fill="#ff7a1a" d="M3 7h12l2-1h3v5h-4l-2 1h-2l-1 1.5.8 5.5H8l-1-6-1.5-1H3z"/>',
  tattico:'<path fill="currentColor" d="'+ICP.smg+'M18 6h3v2h-3z"/>',tamburo:'<path fill="currentColor" d="'+ICP.smg+'"/><circle cx="9" cy="15" r="3" fill="currentColor"/>',difesa:'<path fill="currentColor" d="M4 9h15l3 1v2h-5l-1 2 1 5h-3l-1-5H9v2H7v-2l-3-2z"/>',
  canne:'<path fill="currentColor" d="M5 9h12v2H5zm0 2.5h12V13h-4l-1 1-1.6 5H8l1.5-5.5H5z"/>',autofucile:'<path fill="currentColor" d="'+ICP.shot+'M9 13h3v4H9z"/>',combat:'<path fill="currentColor" d="'+ICP.shot+'M3 7h8v2H3z"/>',
  carabina:'<path fill="currentColor" d="'+ICP.rifle+'"/>',bullpup:'<path fill="currentColor" d="M3 8h16l3 1v2h-5v2h-4l1 5H10l-1-5H6l-3-3z"/>',battaglia:'<path fill="currentColor" d="'+ICP.rifle+'M9 4h5v3H9z"/>',
  caccia:'<path fill="currentColor" d="M1 10h22v1.6H11l-1 1.4H8l-2.2 5.5H3L5 12.5H1z"/>',antimat:'<path fill="currentColor" d="'+ICP.sniper+'M18 12l2 6h-2l-1-5z"/>',
  mitragliatrice:'<path fill="currentColor" d="M1 9h20l2 1v2h-8l-1 1h-3l1 5H9l-1-5H6l-2 2-3-1zM8 12l-2 7h2l2-6z"/>',
  minigun:'<path fill="currentColor" d="M2 8h12v8H2zm12 1h9v1.6h-9zm0 2.2h9v1.6h-9zm0 2.2h9V15h-9zM5 16h4l1 4H6z"/>',
  lanciarazzi:'<path fill="currentColor" d="M1 9h18v5H1zm18-.5l4 3-4 3zM6 14h3l1 5H7zM12 6h3v3h-3z"/>',lanciagranate:'<path fill="currentColor" d="M2 8h14l3 1v5h-3l-2 1-1 5h-3l1-5-2-1H6l-1 2H3v-3l-1-1zm14 1v4h3V9z"/><circle cx="10" cy="11" r="2.5" fill="currentColor"/>',
  lanciafiamme:'<path fill="currentColor" d="M2 10h13v3H2zm2-4h4v4H4z"/><path fill="#ff7a1a" d="M15 9c3 0 6 1 8 2.5-2 1.5-5 2.5-8 2.5z"/>',
  balestra:'<path fill="currentColor" d="M3 11h18v2H3zM12 3c-4 2-6 5-6 9s2 7 6 9l.5-1.5C9.5 18 8 15 8 12s1.5-6 4.5-7.5z"/><path fill="currentColor" d="M20 10l3 2-3 2z"/>',
  fuochi:'<path fill="currentColor" d="M2 10h14v4H2zm14-1l4 3-4 3z"/><path fill="#ff3d7f" d="M19 3l1 2 2 .5-1.5 1.5.5 2-2-1-2 1 .5-2L16 5.5 18 5z"/>',
  molotov:'<path fill="currentColor" d="M10 8h4v2c3 1 4 3 4 6v5H6v-5c0-3 1-5 4-6z"/><path fill="#ff7a1a" d="M12 1c1 2 3 3 2 6h-4c-1-2 1-4 2-6z"/>',
  adesive:'<path fill="currentColor" d="M4 7h16v10H4z"/><path fill="#ff4a4a" d="M15 9h3v3h-3z"/><path fill="#ffd23f" d="M6 9h7v1.5H6zm0 3h7v1.5H6z"/>',
  fumogeni:'<path fill="currentColor" d="M8 8h8v14H8z"/><path fill="#c9ced4" d="M12 1c3 0 5 2 5 4s-2 3-5 3-5-1-5-3 2-4 5-4z"/>'});
GUNS=Object.keys(WEAP).filter(k=>WEAP[k].spd&&!WEAP[k].taser&&!WEAP[k].flare);
/* armeria: categorie e prezzi */
const CATS=[['bianche','🔪 Bianche'],['pistole','🔫 Pistole'],['mitra','💥 Mitra'],['pompa','🎯 A pompa'],['fucili','🎯 Fucili'],['pesanti','🚀 Pesanti'],['lancio','💣 Da lancio'],['prot','🛡️ Protezioni']];
const PRICE={coltello:[120],mazza:[90],tirapugni:[60],manganello:[110],chiave:[70],piedeporco:[130],golf:[160],machete:[260],ascia:[320],katana:[750],
  pistola:[400,24],revolver:[650,18],silenziata:[950,30],pesante:[900,21],automatica:[1300,60],epoca:[700,20],taser:[500,8],segnali:[350,6],
  mitra:[1800,90],micro:[1500,120],tattico:[2200,120],tamburo:[2600,100],difesa:[2400,150],
  fucile:[1200,18],doppietta:[900,14],canne:[800,12],autofucile:[2900,40],combat:[2400,30],
  assalto:[3200,120],carabina:[3000,120],bullpup:[3600,140],battaglia:[4200,100],cecchino:[2800,12],caccia:[1900,15],antimat:[7500,8],
  mitragliatrice:[6500,250],minigun:[12000,500],lanciarazzi:[8000,6],lanciagranate:[6000,12],lanciafiamme:[5000,300],balestra:[1600,12],fuochi:[400,10],
  granate:[900,5],molotov:[500,5],adesive:[1400,4],fumogeni:[300,4]};
function buyWeapon(k){const pr=PRICE[k],W=WEAP[k];if(S.money<pr[0]){toast('Non hai abbastanza soldi',1300);return false;}addMoney(-pr[0],true);sfxCash();
  if(W.melee){P.ammo[k]=1;}else{let n=pr[1];if(S.wmods&&S.wmods[k]&&S.wmods[k].ext)n=Math.round(n*1.5);P.ammo[k]=(P.ammo[k]||0)+n;}P.weap=k;hudWeapon();save();return true;}
function shopModal(cat){cat=cat||shopModal.cat||'pistole';shopModal.cat=cat;let h=`<h2>Armeria</h2><p class="sub">Paghi in contanti, nessuna domanda. Hai <b style="color:var(--gold)">$ ${fmt(S.money)}</b>.</p>
  <div class="seg" id="wCat" style="flex-wrap:wrap;margin-bottom:8px">${CATS.map(c=>`<button type="button" data-c="${c[0]}" class="${c[0]===cat?'on':''}">${c[1]}</button>`).join('')}</div><div class="list">`;
  if(cat==='prot'){h+=SHOP.filter(s=>s.k==='armor'||s.k==='med').map(s=>`<button class="opt" type="button" data-p="${s.k}" ${S.money<s.p?'disabled':''}><span class="ic"><svg viewBox="0 0 24 24" width="22" height="22">${s.ic}</svg></span><span><b>${s.n}</b><span>${s.d}</span></span><span class="pr">$ ${fmt(s.p)}</span></button>`).join('');}
  else for(const k in WEAP){const W=WEAP[k];if(W.cat!==cat||!PRICE[k])continue;const pr=PRICE[k],have=P.ammo[k]>0;
    h+=`<button class="opt" type="button" data-k="${k}" ${S.money<pr[0]?'disabled':''}><span class="ic"><svg viewBox="0 0 24 24" width="22" height="22" style="color:#ff9a2e">${IC[k]||IC.pistola}</svg></span><span><b>${esc(W.n)}</b><span>${W.melee?(have?'ce l’hai già':'arma da mano'):`${pr[1]} colpi${have?` · ne hai ${P.ammo[k]}`:''}`}${wDesc(W)}</span></span><span class="pr">$ ${fmt(pr[0])}</span></button>`;}
  h+=`</div><div class="row"><button class="btn sec" id="shP" type="button">🎯 Poligono di tiro ($ 10)</button><button class="btn sec" id="shM" type="button">Accessori armi</button><button class="btn sec" id="shX" type="button">Esci</button></div>`;
  openModal(h);$('shM').onclick=wmodsModal;$('shX').onclick=closeModal;
  $('shP').onclick=()=>{if(S.money<10){toast('Non hai abbastanza soldi',1300);return;}addMoney(-10,true);S.st.poligono=(S.st.poligono||0)+1;openMini(gShoot(40),r=>{if(r>0)addMoney(r);});};
  $('wCat').querySelectorAll('button').forEach(b=>b.onclick=()=>shopModal(b.dataset.c));
  $('mdc').querySelectorAll('.opt[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(WEAP[k].melee&&P.ammo[k]>0){P.weap=k;hudWeapon();closeModal();return;}if(buyWeapon(k))shopModal(cat);});
  $('mdc').querySelectorAll('.opt[data-p]').forEach(b=>b.onclick=()=>{const s=SHOP.find(q=>q.k===b.dataset.p);if(S.money<s.p)return;addMoney(-s.p,true);s.f();sfxCash();hudBars&&hudBars();save();shopModal('prot');});}
function wDesc(W){return W.rocket?' · esplode, aggancia i mezzi':W.gl?' · granate a impatto':W.flame?' · brucia tutto, corto raggio':W.taser?' · stordisce senza uccidere':W.flare?' · incendia':W.molo?' · fiamme a terra':W.sticky?' · si attacca alle auto':W.smoke?' · nube che ti nasconde':W.fw?' · per far festa':W.quiet?' · silenziosa':W.spin?' · deve girare prima di sparare':W.pel?' · rosa di pallini':W.range>=700?' · tiro lunghissimo':'';}
/* selezione rapida: tocca l'arma in alto */
function weaponPicker(){const own=['pugni'].concat(Object.keys(WEAP).filter(w=>w!=='pugni'&&P.ammo[w]>0));
  let h=`<h2>Le tue armi</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:6px">`;
  for(const w of own){const W=WEAP[w];h+=`<button class="opt" type="button" data-w="${w}" style="flex-direction:column;align-items:center;gap:2px;padding:8px 4px;${w===P.weap?'border-color:var(--gold)':''}"><svg viewBox="0 0 24 24" width="26" height="26" style="color:${(S.wmods||{})[w]&&S.wmods[w].tint?'#d4ac0d':'#ff9a2e'}">${w==='pugni'?IC.fist:IC[w]||IC.pistola}</svg><b style="font-size:14px;text-align:center">${esc(W.n)}</b><span style="font-size:12px;opacity:.7">${W.melee||w==='pugni'?'—':P.ammo[w]}</span></button>`;}
  h+=`</div><button class="btn wide" id="wpX" type="button" style="margin-top:8px">Chiudi</button>`;openModal(h);$('wpX').onclick=closeModal;
  $('mdc').querySelectorAll('button[data-w]').forEach(b=>b.onclick=()=>{P.weap=b.dataset.w;hudWeapon();sfxDoor();closeModal();});}
/* ---------------- proiettili speciali ---------------- */
const ROCK=[],FIRES=[],SMOKES=[];
function fireSpecial(w,W,a,tg){const p=P.ped,x=p.x+Math.cos(a)*16,y=p.y+Math.sin(a)*16;
  if(W.rocket||W.fw){let lock=null;if(W.rocket){let bd=1e18;for(const c of cars){if(c.dead||c===P.car||c.drv==='P')continue;const dx=c.x-p.x,dy=c.y-p.y;let d=dx*dx+dy*dy;if(d>900*900)continue;if(Math.abs(angDiff(Math.atan2(dy,dx),a))>.5)continue;if(c.target||c.t.fly&&c.z>20)d*=.2;if(d<bd){bd=d;lock=c;}}}
    ROCK.push({x,y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,a,life:W.fw?.9:2.2,lock,fw:W.fw,own:'P'});part({x,y,vx:0,vy:0,life:.08,t:0,ty:'flash',s:26});sfxBoom(x,y);shakeCam(3);
    for(let k=0;k<6;k++)part({x:p.x-Math.cos(a)*14,y:p.y-Math.sin(a)*14,vx:-Math.cos(a)*rnd(60,160)+rnd(-30,30),vy:-Math.sin(a)*rnd(60,160)+rnd(-30,30),life:rnd(.6,1.2),t:0,ty:'smoke',s:8,g:20,dr:2});
    if(W.rocket)crime(.6,x,y);return;}
  if(W.gl){const d=tg?Math.hypot(tg.x-p.x,tg.y-p.y):320;GREN.push({x,y,vx:Math.cos(a)*clamp(d,120,520)*1.25,vy:Math.sin(a)*clamp(d,120,520)*1.25,z:12,vz:150,t:3,imp:1});sfxShot(.8,x,y);part({x,y,vx:0,vy:0,life:.06,t:0,ty:'flash',s:18});crime(.4,x,y);return;}
  if(W.flame){const ca=Math.cos(a),sa=Math.sin(a);for(let k=0;k<3;k++){const aa=a+rnd(-.18,.18),v=rnd(260,380);part({x:x+ca*4,y:y+sa*4,vx:Math.cos(aa)*v,vy:Math.sin(aa)*v,life:rnd(.3,.45),t:0,ty:'fire',s:rnd(7,12),dr:3.5});}
    if(R()<.3)sfxShot(.25,x,y);flameHit(p.x,p.y,a,150);if(R()<.04){const d=rnd(80,140);fireAt(p.x+ca*d,p.y+sa*d,26,4);}crime(.08,x,y);return;}
  if(W.taser||W.flare){const b={x,y,px:x,py:y,vx:Math.cos(a)*W.spd,vy:Math.sin(a)*W.spd,life:W.life,dmg:W.dmg,own:'P',inB:p.inB,stun:W.taser?1:0,fx:W.flare?(bx,by)=>fireAt(bx,by,22,5):null,col:W.taser?'#7fd0ff':'#ff7a1a'};buls.push(b);
    if(W.taser)sfxPing(x,y);else{sfxShot(.6,x,y);crime(.3,x,y);}return;}
  if(W.molo||W.sticky||W.smoke){const d=tg?Math.hypot(tg.x-p.x,tg.y-p.y):260,v=clamp(d,120,380)/1.1;GREN.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,z:10,vz:260,t:W.sticky?3.2:2.2,molo:W.molo,sticky:W.sticky,smoke:W.smoke});sfxDoor();return;}}
function flameHit(x,y,a,rg){const ca=Math.cos(a),sa=Math.sin(a);
  for(const q of peds){if(q.hench||q.st==='dead')continue;const dx=q.x-x,dy=q.y-y,u=dx*ca+dy*sa,v=-dx*sa+dy*ca;if(u>0&&u<rg&&Math.abs(v)<18+u*.25){q.burnT=gt+2.5;if(R()<.12)injure(q,q.st==='hurt'?2:1,ca*60,sa*60,'P');else if(q.st!=='hurt')scare(q,x,y);if(!q.enemy)crime(q.kind==='cop'?.4:.15,q.x,q.y,q.kind==='cop');}}
  for(const c of cars){if(c.dead||c===P.car)continue;const dx=c.x-x,dy=c.y-y,u=dx*ca+dy*sa,v=-dx*sa+dy*ca;if(u>0&&u<rg+c.t.l/2&&Math.abs(v)<20+u*.25+c.t.w/2){carDamage(c,1.2,'P');if(R()<.01&&c.fire<=0){c.fire=3;}}}}
function fireAt(x,y,r,t){if(tile(Math.floor(x/T),Math.floor(y/T))===WA)return;FIRES.push({x,y,r,t,t0:t});if(FIRES.length>30)FIRES.shift();}
function smokeAt(x,y){SMOKES.push({x,y,t:14});if(SMOKES.length>8)SMOKES.shift();}
function inSmoke(x,y){for(const s of SMOKES)if(s.t>1&&D2(s.x,s.y,x,y)<120*120)return true;return false;}
function rockUpd(dt){for(let i=ROCK.length-1;i>=0;i--){const r=ROCK[i];r.life-=dt;
    if(r.lock&&!r.lock.dead&&!r.lock.gone){const ta=Math.atan2(r.lock.y-r.y,r.lock.x-r.x);r.a+=clamp(angDiff(ta,r.a),-2.6*dt,2.6*dt);}
    const sp=Math.min(980,Math.hypot(r.vx,r.vy)+700*dt);r.vx=Math.cos(r.a)*sp;r.vy=Math.sin(r.a)*sp;
    let hit=null;const n=Math.ceil(sp*dt/12);for(let k=0;k<n&&!hit;k++){r.x+=r.vx*dt/n;r.y+=r.vy*dt/n;const tx=Math.floor(r.x/T),ty=Math.floor(r.y/T);if(!inMap(tx,ty)||map[ti(tx,ty)]===BL){hit='w';break;}
      for(const c of cars){if(c.dead||c===P.car)continue;if(D2(c.x,c.y,r.x,r.y)<(c.t.fly?42:c.t.w/2+10)**2){hit=c;break;}}
      if(!hit&&!r.fw)for(const q of peds){if(q.st==='dead'||q.hench)continue;if(D2(q.x,q.y,r.x,r.y)<14*14){hit=q;break;}}}
    if(R()<.9)part({x:r.x-Math.cos(r.a)*10,y:r.y-Math.sin(r.a)*10,vx:rnd(-12,12),vy:rnd(-12,12),life:rnd(.7,1.4),t:0,ty:'smoke',s:6,g:18,dr:1.2,a0:.4});
    if(R()<.6)part({x:r.x-Math.cos(r.a)*9,y:r.y-Math.sin(r.a)*9,vx:-r.vx*.1,vy:-r.vy*.1,life:.12,t:0,ty:'fire',s:6,dr:2});
    if(hit||r.life<=0){ROCK.splice(i,1);if(r.fw){fwBurst(r.x,r.y);continue;}if(hit&&hit!=='w'&&hit.t&&hit.t.hp){carDamage(hit,hit.t.fly?110:200,'P');if(hit.hp<=0&&!hit.dead)explode(hit);}explosionAt(r.x,r.y,'P',1.25);}}
  for(let i=FIRES.length-1;i>=0;i--){const f=FIRES[i];f.t-=dt;if(f.t<=0){FIRES.splice(i,1);continue;}const k=Math.min(1,f.t/1.2);
    if(inView(f.x,f.y,80)&&R()<dt*f.r*.9)part({x:f.x+rnd(-f.r,f.r)*.8,y:f.y+rnd(-f.r,f.r)*.8,vx:rnd(-10,10),vy:rnd(-30,-5),life:rnd(.3,.6),t:0,ty:'fire',s:rnd(6,11)*k,dr:1});
    if(R()<dt*3)part({x:f.x+rnd(-f.r,f.r)*.5,y:f.y,vx:rnd(-8,8),vy:-20,life:1.4,t:0,ty:'smoke',s:8,g:16,dr:.6,a0:.3});
    for(const q of peds){if(q.st==='dead'||q.hench)continue;if(D2(q.x,q.y,f.x,f.y)<f.r*f.r){q.burnT=gt+2;if(R()<dt*1.2)injure(q,q.st==='hurt'?2:1,0,0,'P');else if(q.st!=='hurt'&&!q.enemy)scare(q,f.x,f.y);}}
    for(const c of cars)if(!c.dead&&D2(c.x,c.y,f.x,f.y)<(f.r+c.t.w/2)**2){carDamage(c,dt*14,'P');}
    if(!P.car&&P.ped&&!P.dead&&D2(P.ped.x,P.ped.y,f.x,f.y)<f.r*f.r)hurtPlayer(dt*16);}
  for(let i=SMOKES.length-1;i>=0;i--){const s=SMOKES[i];s.t-=dt;if(s.t<=0){SMOKES.splice(i,1);continue;}if(inView(s.x,s.y,140)&&R()<dt*16)part({x:s.x+rnd(-70,70),y:s.y+rnd(-70,70),vx:rnd(-14,14),vy:rnd(-14,14),life:rnd(2,3.4),t:0,ty:'hsmoke',s:rnd(22,38),g:10,dr:.4});}
  // chi brucia corre via
  for(const q of peds)if(q.burnT>gt&&!isDown(q)&&R()<dt*12)part({x:q.x+rnd(-4,4),y:q.y+rnd(-4,4),vx:0,vy:-20,life:.35,t:0,ty:'fire',s:6,dr:1});}
function fwBurst(x,y){const cols=['#ff3d7f','#ffd23f','#5ee38a','#4aa8ff','#c77dff','#ff7a1a'],c=pick(cols);for(let k=0;k<46;k++){const a=k/46*TAU+rnd(-.05,.05),v=rnd(140,300);part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.8,1.3),t:0,ty:'cspark',col:R()<.2?pick(cols):c,dr:1.6});}
  part({x,y,vx:0,vy:0,life:.2,t:0,ty:'flash',s:70});sfxPing(x,y);setTimeout(()=>sfxBoom&&sfxShot(.4,x,y),120);}
function drawRockets(){for(const r of ROCK){ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a);ctx.fillStyle=r.fw?'#ff3d7f':'#4a5a3a';ctx.fillRect(-9,-2.6,16,5.2);ctx.fillStyle=r.fw?'#ffd23f':'#c9ced4';ctx.beginPath();ctx.moveTo(7,-2.6);ctx.lineTo(12,0);ctx.lineTo(7,2.6);ctx.fill();ctx.fillStyle='#2b2b2b';ctx.fillRect(-10,-4,3,8);ctx.restore();}
  for(const g of GREN){if(!g.car)continue;g.x=g.car.x+g.ox;g.y=g.car.y+g.oy;}}
/* granate speciali: impatto, molotov, adesive, fumogeni */
function grenSpecial(g,landed){if(g.imp&&(landed||g.hitCar)){g.t=0;return;}
  if(g.molo&&landed){g.t=0;g.fire=1;return;}
  if(g.sticky&&!g.car){for(const c of cars){if(c.dead||c===P.car)continue;if(D2(c.x,c.y,g.x,g.y)<(c.t.l/2+6)**2){g.car=c;g.ox=g.x-c.x;g.oy=g.y-c.y;g.vx=g.vy=0;g.z=0;sfxPing(g.x,g.y);break;}}}
  if(g.car){g.x=g.car.x+g.ox;g.y=g.car.y+g.oy;g.vx=g.vy=0;g.z=0;g.vz=0;}}
function grenEnd(g){if(g.fire){fireAt(g.x,g.y,55,7);sfxBoom(g.x,g.y);part({x:g.x,y:g.y,vx:0,vy:0,life:.2,t:0,ty:'flash',s:60});crime(.5,g.x,g.y);return true;}
  if(g.smoke){smokeAt(g.x,g.y);sfxDoor();return true;}return false;}
/* armi nascoste in giro per la mappa */
function genWeaponPickups(rg){for(const[w,d]of[['automatica',0],['taser',1],['golf',2],['lanciagranate',3],['lanciafiamme',3],['molotov',4],['tattico',5],['ascia',D_CAMP],['katana',D_NEV],['minigun',D_MONTI],['balestra',D_BOSCO],['fuochi',D_MARINA],['antimat',D_COLLI],['machete',D_COSTA],['lanciarazzi',D_ISL],['carabina',D_BORGO],['canne',D_VALF],['adesive',D_ISOLA]]){
  const D=DIST[d],p=randTile(d,D.ext?[G,DT,SD,PZ]:[SW,PZ,DK],rg,800);if(p)pickups.push({kind:'weap',w,x:(p.x+.5)*T,y:(p.y+.5)*T,d});}}
