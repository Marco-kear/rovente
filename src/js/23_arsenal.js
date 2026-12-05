/* ---------------- ARMI, ACCESSORI, ELABORAZIONI, VESTITI, CASE IN AFFITTO, FERITE ---------------- */
Object.assign(WEAP,{coltello:{n:'Coltello',melee:1,dmg:46,rate:.42,reach:24},mazza:{n:'Mazza da baseball',melee:1,dmg:30,rate:.6,reach:30,knock:1},
  revolver:{n:'Revolver',dmg:62,rate:.62,spd:1500,spr:.02},silenziata:{n:'Pistola silenziata',dmg:30,rate:.3,spd:1300,spr:.03,quiet:1},
  micro:{n:'Mitraglietta compatta',dmg:13,rate:.06,spd:1300,spr:.13},assalto:{n:'Fucile d’assalto',dmg:24,rate:.11,spd:1750,spr:.045,life:.55},
  cecchino:{n:'Fucile di precisione',dmg:130,rate:1.3,spd:2700,spr:.004,life:.9,range:900},doppietta:{n:'Doppietta',dmg:20,rate:1,spd:1100,spr:.3,pel:9,life:.22}});
Object.assign(IC,{coltello:'<path fill="currentColor" d="M3 14l11-9 3 1-9 11H5z"/>',mazza:'<path fill="currentColor" d="M4 20l-1-1 11-12 3 3-11 11zM15 6l3-3 3 3-3 3z"/>',
  revolver:'<path fill="currentColor" d="M3 7h13l2 1h3v3h-5l-1 1h-3l-1.2 1.2 1 5H8.5l-1-5L5 11H3z"/>',silenziata:'<path fill="currentColor" d="M1 8h22v3h-9l-1 1h-3l-1.4 1.4.9 4.6H6.6l-.9-5L3 11H1z"/>',
  micro:'<path fill="currentColor" d="M4 8h14l2 1v2h-4v2h-2l-1 1 1 5h-3l-1-5-1-1H8v3H6v-3L4 11z"/>',assalto:'<path fill="currentColor" d="M1 8h19l3 1v2h-6l-1 2h-3l1 5h-3l-1-5H8l-2 2H3v-3l-2-1z"/>',
  cecchino:'<path fill="currentColor" d="M1 10h22v2H12l-1 1H8l-2 5H3l1.5-5H1zM8 6h6v3H8z"/>',doppietta:'<path fill="currentColor" d="M1 8h21v1.5H1zm0 2.5h21V12H11l-1 1H8l-1.6 6H3.6L5 12.5H1z"/>'});
SHOP.splice(4,0,{k:'coltello',n:'Coltello',d:'in mano, silenzioso',p:120,ic:IC.coltello,f(){P.ammo.coltello=1;P.weap='coltello';}},{k:'mazza',n:'Mazza da baseball',d:'butta a terra chi colpisci',p:90,ic:IC.mazza,f(){P.ammo.mazza=1;P.weap='mazza';}},
  {k:'revolver',n:'Revolver',d:'18 colpi pesanti',p:650,ic:IC.revolver,f(){P.ammo.revolver+=18;P.weap='revolver';}},{k:'silenziata',n:'Pistola silenziata',d:'30 colpi: non ti sente nessuno',p:950,ic:IC.silenziata,f(){P.ammo.silenziata+=30;P.weap='silenziata';}},
  {k:'micro',n:'Mitraglietta compatta',d:'120 colpi',p:1500,ic:IC.micro,f(){P.ammo.micro+=120;P.weap='micro';}},{k:'assalto',n:'Fucile d’assalto',d:'120 colpi, preciso e potente',p:3200,ic:IC.assalto,f(){P.ammo.assalto+=120;P.weap='assalto';}},
  {k:'cecchino',n:'Fucile di precisione',d:'12 colpi, mira lontanissimo',p:2800,ic:IC.cecchino,f(){P.ammo.cecchino+=12;P.weap='cecchino';}},{k:'doppietta',n:'Doppietta',d:'14 cartucce, devastante da vicino',p:900,ic:IC.doppietta,f(){P.ammo.doppietta+=14;P.weap='doppietta';}});
const WMODS=[['sil','Silenziatore',700,'nessuno sente gli spari'],['scope','Mirino',500,'più preciso e mira più lontano'],['ext','Caricatore esteso',400,'munizioni +50% a ogni acquisto'],['tint','Verniciatura oro',300,'brilla quando la impugni']];
let GUNS=['pistola','revolver','silenziata','micro','mitra','assalto','cecchino','fucile','doppietta'];
function effW(w){const W=WEAP[w],m=(S.wmods||{})[w]||{};if(!m.sil&&!m.scope)return W;return Object.assign({},W,{quiet:W.quiet||m.sil,spr:(W.spr||0)*(m.scope?.45:1),range:(W.range||440)*(m.scope?1.4:1)});}
function wmodsModal(){const own=GUNS.filter(w=>P.ammo[w]>0);let h=`<h2>Accessori armi</h2><p class="sub">Contanti $ ${fmt(S.money)}</p><div class="shopl">`;if(!own.length)h+='<p class="sub">Prima compra un’arma da fuoco.</p>';
  for(const w of own){const m=(S.wmods||{})[w]||{};h+=`<div class="shopr"><span class="ic"><svg viewBox="0 0 24 24" width="22" height="22" style="color:${m.tint?'#d4ac0d':'#ff9a2e'}">${IC[w]}</svg></span><span class="nm"><b>${esc(WEAP[w].n)}</b><small>${WMODS.filter(q=>m[q[0]]).map(q=>q[1]).join(' · ')||'nessun accessorio'}</small></span></div>`;
    for(const q of WMODS)if(!m[q[0]])h+=`<div class="shopr" style="margin-left:24px"><span class="ic">🔧</span><span class="nm"><b>${q[1]}</b><small>${q[3]}</small></span><button class="btn" type="button" data-w="${w}" data-m="${q[0]}" data-p="${q[2]}">$ ${q[2]}</button></div>`;}
  h+=`</div><button class="btn wide" id="wmX" type="button">Indietro</button>`;openModal(h);$('wmX').onclick=()=>shopModal();
  $('mdc').querySelectorAll('button[data-w]').forEach(b=>b.onclick=()=>{const p=+b.dataset.p;if(S.money<p){toast('Non hai abbastanza soldi',1300);return;}addMoney(-p,true);sfxCash();S.wmods=S.wmods||{};(S.wmods[b.dataset.w]=S.wmods[b.dataset.w]||{})[b.dataset.m]=1;wmodsModal();});}
function meleeHit(W){const p=P.ped,ca=Math.cos(p.a),sa=Math.sin(p.a);P.fireT=W.rate;p.aimT=.2;sfxPunch();
  for(const q of peds){if(isDown(q)||q.kind==='crew'||q.hench||(q.inB??null)!==(p.inB??null))continue;const dx=q.x-p.x,dy=q.y-p.y,u=dx*ca+dy*sa,v=-dx*sa+dy*ca;if(u>0&&u<W.reach&&Math.abs(v)<15){
      q.hp-=W.dmg;if(W.knock||q.hp>0){knock(q,ca*200,sa*200);if(q.hp<=40)injure(q,1,ca*120,sa*120,'P');}else injure(q,q.hp<=-30?2:1,ca*120,sa*120,'P');crime(q.kind==='cop'?1.1:q.enemy?.08:.4,q.x,q.y,q.kind==='cop');return;}}
  for(const c of cars){if(c.dead)continue;const dx=c.x-p.x,dy=c.y-p.y;if(dx*dx+dy*dy<(c.t.l/2+16)**2&&dx*ca+dy*sa>0){carDamage(c,W.melee&&W.knock?4:2,'P');sfxThump(c.x,c.y);return;}}}
/* ---------------- officina: elaborazioni dell'auto, verniciatura, garage ---------------- */
const PAINTS=['#d0242b','#f2c230','#16a3a3','#1b1b22','#ff7a1a','#2f4f7f','#5c7a5a','#f4f6f8','#8e44ad','#c2456b','#b5873e','#3e3e46'];
function tuneModal(){const c=P.lastCar;if(!c||c.dead||c.gone||D2(c.x,c.y,P.ped.x,P.ped.y)>600*600||c.t.fly||c.t.boat){openModal(`<h2>Officina</h2><p>Porta qui un’auto (lasciala qui davanti) e potrai elaborarla.</p><button class="btn wide" id="tuX" type="button">Va bene</button>`);$('tuX').onclick=closeModal;return;}
  const m=c.mod||(c.mod={eng:0,arm:0,nitro:0,neon:null});const row=(ic,n,d,k,p)=>`<div class="shopr"><span class="ic">${ic}</span><span class="nm"><b>${n}</b><small>${d}</small></span>${p!=null?`<button class="btn" type="button" data-k="${k}" data-p="${p}">$ ${fmt(p)}</button>`:'<small>fatto</small>'}</div>`;
  let h=`<h2>Elabora: ${esc(c.t.n)}</h2><p class="sub">Contanti $ ${fmt(S.money)}</p><div class="shopl">`;
  h+=row('⚙️',`Motore livello ${m.eng+1}`,'più velocità e accelerazione','eng',m.eng<3?[1500,3000,5500][m.eng]:null);h+=row('🛡️',`Blindatura livello ${m.arm+1}`,'la carrozzeria regge molti più colpi','arm',m.arm<2?[2000,4500][m.arm]:null);
  h+=row('🔥','Nitro','spinta extra: tasto N o pulsante NITRO','nitro',m.nitro?null:2500);h+=row('🔧','Riparazione','carrozzeria come nuova','fix',c.hp<c.t.hp?Math.round((c.t.hp-c.hp)*4+40):null);
  h+=`<div class="shopr"><span class="ic">🎨</span><span class="nm"><b>Verniciatura</b><small>$ 300</small></span></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px 40px">${PAINTS.map(p=>`<button type="button" data-paint="${p}" style="width:30px;height:30px;border-radius:50%;border:2px solid #fff;background:${p}"></button>`).join('')}</div>`;
  h+=`<div class="shopr"><span class="ic">💡</span><span class="nm"><b>Neon sotto l’auto</b><small>$ 800</small></span></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px 40px">${['#ff3d7f','#4aa8ff','#5ee38a','#ffd23f','#c77dff'].map(p=>`<button type="button" data-neon="${p}" style="width:30px;height:30px;border-radius:8px;border:2px solid #fff;background:${p}"></button>`).join('')}</div>`;
  h+=`</div><button class="btn wide" id="tuX" type="button">Fatto</button>`;openModal(h);$('tuX').onclick=closeModal;const pay=p=>{if(S.money<p){toast('Non hai abbastanza soldi',1300);return false;}addMoney(-p,true);sfxCash();return true;};
  $('mdc').querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(!pay(+b.dataset.p))return;if(k==='eng')m.eng++;else if(k==='arm')m.arm++;else if(k==='nitro')m.nitro=1;else if(k==='fix'){c.hp=c.t.hp;c.fire=0;}tuneModal();});
  $('mdc').querySelectorAll('button[data-paint]').forEach(b=>b.onclick=()=>{if(!pay(300))return;c.col=b.dataset.paint;if(WL.lvl>0&&WL.unseen>.5){clearWanted();toast('Auto riverniciata: non ti riconoscono più',1800);}tuneModal();});
  $('mdc').querySelectorAll('button[data-neon]').forEach(b=>b.onclick=()=>{if(!pay(800))return;m.neon=b.dataset.neon;tuneModal();});}
function nitroUpd(dt){const c=P.car;if(!c||!c.mod||!c.mod.nitro)return;c.nT=Math.max(0,(c.nT||0)-dt);c.nCd=Math.max(0,(c.nCd||0)-dt);
  if((IN.keys.nitro||IN.N)&&!c.nT&&!c.nCd){c.nT=2.5;c.nCd=12;sfxCp();toast('NITRO!',800);IN.N=false;}
  if(c.nT>0){const ca=Math.cos(c.a),sa=Math.sin(c.a);c.vx+=ca*520*dt;c.vy+=sa*520*dt;if(R()<.7)part({x:c.x-ca*c.t.l/2,y:c.y-sa*c.t.l/2,vx:-ca*120,vy:-sa*120,life:.25,t:0,ty:'fire',s:7,dr:2});}}
function drawNeon(c){if(!c.mod||!c.mod.neon||c.dead)return;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.globalAlpha=.35+.15*Math.sin(gt*5);ctx.fillStyle=c.mod.neon;rr(ctx,-c.t.l/2-6,-c.t.w/2-6,c.t.l+12,c.t.w+12,10);ctx.fill();ctx.restore();ctx.globalAlpha=1;}
/* ---------------- vestiti e guardaroba ---------------- */
const CLOTH={shirt:['#ff7a1a','#2f4f7f','#d6453a','#3fa35a','#f4f1ea','#1d1d22','#c77dff','#f2c230','#4aa8ff','#8a5a3a','#ff3d7f','#16a3a3'],pants:['#2b2f3a','#3a4a6a','#8a7a5a','#1d1d22','#d8d4cc','#5a3a2a'],hat:['#d9b54c','#1d1d22','#c0392b','#f4f1ea','#2f7fbf'],hair:['#1d140f','#6b4a32','#c9a227','#d8d8d8','#a0522d','#2b2b2b']};
const CLN={shirt:'Maglia',pants:'Pantaloni',hat:'Cappello',hair:'Taglio e colore'},CLP={shirt:35,pants:45,hat:25,hair:30};
function applyLook(){const L=S.look;if(!L||!P.ped)return;const p=P.ped;if(L.shirt)p.shirt=L.shirt;if(L.pants)p.pants=L.pants;if(L.hair)p.hair=L.hair;p.hat=L.hat||null;}
function clothesModal(shop){const W=S.ward||(S.ward=[]);let h=`<h2>${shop?'Vestiti':'Guardaroba'}</h2><p class="sub">${shop?`Compri e indossi subito; quello che compri resta nel guardaroba di casa. Contanti $ ${fmt(S.money)}`:'Scegli cosa indossare'}</p>`;
  for(const k of['shirt','pants','hat','hair']){const list=shop?CLOTH[k]:W.filter(q=>q.k===k).map(q=>q.c);if(!list.length&&!shop)continue;if(k==='hair'&&!shop)continue;
    h+=`<div style="margin:6px 0 2px;font-weight:800">${CLN[k]}${shop?` · $ ${CLP[k]}`:''}</div><div style="display:flex;flex-wrap:wrap;gap:6px">${list.map(c=>`<button type="button" data-k="${k}" data-c="${c}" style="width:34px;height:34px;border-radius:${k==='hat'?'50%':'8px'};border:2px solid ${S.look&&S.look[k]===c?'#ffd23f':'#fff'};background:${c}"></button>`).join('')}${k==='hat'?'<button class="btn sec" type="button" data-k="hat" data-c="" style="padding:4px 10px">senza</button>':''}</div>`;}
  h+=`<button class="btn wide" id="clX" type="button" style="margin-top:10px">Fatto</button>`;openModal(h);$('clX').onclick=closeModal;
  $('mdc').querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,c=b.dataset.c;S.look=S.look||{};
    if(shop&&c&&!W.some(q=>q.k===k&&q.c===c)){if(S.money<CLP[k]){toast('Non hai abbastanza soldi',1300);return;}addMoney(-CLP[k],true);sfxCash();if(k!=='hair')W.push({k,c});}
    S.look[k]=c||null;applyLook();if(WL.lvl>0&&WL.unseen>.5&&shop){clearWanted();toast('Vestito diverso: non ti riconoscono',1600);}save();clothesModal(shop);});}
/* ---------------- affitti, vendite, garage, spese ---------------- */
function rentPrice(I){const d=Math.max(0,distAt(I.bl[0].cx,I.bl[0].cy));return Math.round((120+I.tiles.length*6)*([1,1.5,2,.8,1,1.6,.7,.9,1.1,1.4,.9,1,.9,1.3,.8,1.2,1][d]||1)/10)*10;}
function rentModal(I){const rp=rentPrice(I),mine=S.rent&&S.rent.id===I.id;if(mine){homeModal(I);return;}
  openModal(`<h2>${esc(I.name)}</h2><p>Appartamento in affitto: <b>$ ${rp} a settimana</b> (7 giorni di gioco). Paghi subito la prima settimana; poi l’affitto si paga da solo.</p><p class="sub">${S.rent?'Lasci l’appartamento che hai in affitto adesso.':'Puoi dormirci, usare il deposito e il guardaroba.'}</p>
    <div class="row"><button class="btn sec" id="rN" type="button">No</button><button class="btn" id="rY" type="button">Affitta</button></div>`);$('rN').onclick=closeModal;
  $('rY').onclick=()=>{if(S.money<rp){toast('Non hai abbastanza soldi',1400);return;}addMoney(-rp,true);sfxCash();S.rent={id:I.id,cost:rp,due:(S.day||1)+7};closeModal();big('APPARTAMENTO','#5ee38a',I.name);save();};}
let lastDay=null;
function moneyDay(){const d=S.day||1;if(lastDay==null){lastDay=d;return;}if(d===lastDay)return;lastDay=d;let spent=0;const pay=a=>{if(S.money>=a){addMoney(-a,true);}else if((S.bank||0)+S.money>=a){S.bank-=a-S.money;addMoney(-S.money,true);}else return false;spent+=a;return true;};
  const bills=(S.homes||[]).length*15;if(bills)pay(bills);
  if(S.rent&&d>=S.rent.due){if(pay(S.rent.cost)){S.rent.due+=7;toast(`Affitto pagato: $ ${S.rent.cost}`,1800);}else{toast('Non hai pagato l’affitto: ti hanno sfrattato',2400);S.rent=null;}}
  if(spent)setTimeout(()=>toast(`Spese di casa del giorno ${d}: $ ${spent}`,2000),2500);save();}
function garageStore(I){const c=P.lastCar;if(!c||c.dead||c.gone||D2(c.x,c.y,I.doors[0].ox,I.doors[0].oy)>500*500||c.t.fly||c.t.boat){toast('Lascia l’auto davanti a casa',1500);return;}
  S.garage=S.garage||{};S.garage[I.id]={type:c.type,col:c.col,mod:c.mod||null};removeCar(c);toast('Auto in garage',1400);save();}
function garageTake(I){const g=S.garage&&S.garage[I.id];if(!g)return;const o=I.doors[0];const c=mkCar(g.type,o.ox+D4[o.d][0]*50,o.oy+D4[o.d][1]*50,o.d*Math.PI/2+Math.PI/2,g.col);c.mod=g.mod;c.keep=true;P.lastCar=c;delete S.garage[I.id];closeModal();toast('La tua auto è qui fuori',1500);save();}
/* ---------------- ferite: sanguinamento e zoppia ---------------- */
let bleedT=0;
function woundUpd(dt){if(MODE!=='play'||P.dead)return;if(P.bleed>0){P.bleed-=dt;bleedT-=dt;if(bleedT<=0){bleedT=1.4;P.hp-=.8;if(!P.car)bleed(P.ped.x+rnd(-4,4),P.ped.y+rnd(-4,4),5);if(P.hp<=0)wasted('Sei morto dissanguato');}}
  if(P.hp<35&&!VT.limpW){VT.limpW=1;toast('Sei ferito: zoppichi e perdi sangue. Bende, kit o ospedale',2400);}else if(P.hp>50)VT.limpW=0;}
