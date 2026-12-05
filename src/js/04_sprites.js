/* ---------------- AUTO: modelli originali, disegnati dall'alto con il muso verso destra ---------------- */
const CT={
  pulce:{n:'Pulce',l:44,w:24,top:300,acc:270,hp:60,m:.8,grip:7.5,turn:3.3,cols:['#e94e3c','#3d8fd6','#f2c230','#7bc043','#efece4','#9b59b6','#f08bb0']},
  berlina:{n:'Berlina',l:54,w:26,top:350,acc:250,hp:80,m:1,grip:6.8,turn:2.95,cols:['#2f4f7f','#8c1c2c','#d8d4cc','#3e3e46','#5c7a5a','#b5873e','#6b4a8c']},
  saetta:{n:'Saetta',l:52,w:27,top:480,acc:390,hp:70,m:.9,grip:7.6,turn:3.15,cols:['#d0242b','#f2c230','#16a3a3','#1b1b22','#ff7a1a']},
  bestia:{n:'Bestia',l:57,w:28,top:440,acc:350,hp:95,m:1.15,grip:5.6,turn:2.8,cols:['#2c3e8f','#1d1d22','#ff8c1a','#6b1d1d','#2f7a4a']},
  furgone:{n:'Furgone',l:62,w:30,top:280,acc:190,hp:125,m:1.5,grip:6.2,turn:2.45,cols:['#eeece6','#8a9ba8','#c9b37a','#4f6d8a']},
  pickup:{n:'Pick-up',l:58,w:28,top:340,acc:255,hp:105,m:1.3,grip:6.1,turn:2.65,cols:['#a3472f','#3e5f8a','#d9c27a','#4a5a3a','#c2c6c9']},
  taxi:{n:'Taxi',l:54,w:26,top:355,acc:255,hp:85,m:1,grip:6.8,turn:2.95,cols:['#f6c21b']},
  police:{n:'Pattuglia',l:56,w:27,top:450,acc:345,hp:135,m:1.25,grip:7.2,turn:3.05,cols:['#f4f6fa']},
  camion:{n:'Camion',l:90,w:32,top:245,acc:145,hp:230,m:2.6,grip:6,turn:1.95,cols:['#c0392b','#2e86c1','#27ae60','#7f8c8d','#d4ac0d']},
  gang:{n:'Furgone dei Gabbiani',l:62,w:30,top:330,acc:235,hp:110,m:1.5,grip:6.2,turn:2.5,cols:['#2f9e44']},
  bus:{n:'Autobus',l:106,w:34,top:240,acc:125,hp:280,m:3.4,grip:6,turn:1.65,cols:['#e0a020','#d9483b','#2f7fbf','#3fa35a']},
  ambul:{n:'Ambulanza',l:64,w:30,top:370,acc:260,hp:150,m:1.6,grip:6.6,turn:2.6,cols:['#f4f6f8']},
  funebre:{n:'Carro funebre',l:68,w:27,top:330,acc:230,hp:120,m:1.6,grip:6.4,turn:2.5,cols:['#141418']},
  pompieri:{n:'Autopompa',l:86,w:32,top:290,acc:170,hp:280,m:2.8,grip:6.2,turn:1.9,cols:['#c8261e']},
  moto:{n:'Zanzara',l:30,w:12,top:470,acc:430,hp:45,m:.45,grip:8.5,turn:4.3,bike:1,cols:['#d0242b','#1b1b22','#f2c230','#2f7fbf','#efece4']},
  limo:{n:'Limousine',l:86,w:28,top:370,acc:230,hp:130,m:1.9,grip:6.4,turn:2.1,cols:['#141418','#efece4']},
  jeep:{n:'Sterrato',l:56,w:30,top:370,acc:290,hp:140,m:1.5,grip:6.8,turn:2.8,off:1,cols:['#4a5a3a','#c2a36b','#8a2b2b','#2c3e50']},
  gelati:{n:'Furgone dei gelati',l:58,w:28,top:250,acc:180,hp:100,m:1.4,grip:6.2,turn:2.5,cols:['#f7c6d9']},
  trattore:{n:'Trattore',l:42,w:26,top:175,acc:170,hp:130,m:1.7,grip:7.2,turn:2.7,off:1,cols:['#d6453a','#3fa35a','#2f7fbf','#f2c230']},
  camper:{n:'Camper',l:74,w:30,top:260,acc:160,hp:150,m:2,grip:6.2,turn:2.2,cols:['#f4f1ea','#e8e2d0']},
  blindato:{n:'Blindato',l:68,w:32,top:410,acc:300,hp:240,m:2.5,grip:6.8,turn:2.4,cols:['#1d2430']}};
const TRAF=[['pulce','berlina','berlina','furgone','furgone','pickup','camion','camion','moto','jeep','taxi','bus'],
  ['pulce','pulce','berlina','berlina','taxi','taxi','taxi','bus','bus','limo','moto','moto','saetta','furgone','gelati'],
  ['berlina','saetta','bestia','jeep','jeep','pickup','moto','limo','gelati','pulce'],
  ['camion','camion','camion','furgone','furgone','pickup','pickup','berlina','jeep','pulce'],
  ['pulce','pulce','berlina','berlina','berlina','bus','bus','taxi','moto','moto','furgone','gelati','pickup'],
  ['taxi','taxi','limo','limo','saetta','berlina','jeep','moto','bus','pulce']];
const TRAFFIC_T=['pulce','pulce','berlina','berlina','berlina','furgone','pickup','taxi','saetta','bestia','camion'];
const SPR=new Map(),SS=2.5;
function carSprite(type,col,wreck){const k=type+col+(wreck?'w':'');let s=SPR.get(k);if(s)return s;
  const t=CT[type],pad=6,c=document.createElement('canvas');c.width=Math.ceil((t.l+pad*2)*SS);c.height=Math.ceil((t.w+pad*2)*SS);
  const g=c.getContext('2d');g.scale(SS,SS);g.translate(pad+t.l/2,pad+t.w/2);drawCarBody(g,type,t,wreck?'#2b2724':col,wreck);
  s={c,w:t.l+pad*2,h:t.w+pad*2};SPR.set(k,s);return s;}
function glass(g,p){poly(g,p);g.fillStyle='#1a2733';g.fill();}
function drawCarBody(g,type,t,col,wreck){const L=t.l,Wd=t.w,hl=L/2,hw=Wd/2;
  if(t.boat){drawBoat(g,type,t,col,wreck);return;}if(t.fly){drawAir(g,type,t,col,wreck);return;}
  if(t.bike){drawBike(g,t,col,wreck);return;}
  if(type==='bus'||type==='pompieri'){drawBig(g,type,t,col,wreck);return;}
  if(type==='trattore'){drawTractor(g,t,col,wreck);return;}
  if(t.boat){drawBoat(g,type,t,col,wreck);return;}if(t.fly){drawAir(g,type,t,col,wreck);return;}
  const box=type==='furgone'||type==='gang'||type==='camion'||type==='ambul'||type==='gelati'||type==='blindato'||type==='camper';
  // ruote che spuntano
  g.fillStyle='#141414';for(const fx of[hl-10,-hl+9])for(const s of[-1,1]){rr(g,fx-5,s<0?-hw-1:hw-3,10,4,1.5);g.fill();}
  if(type==='camion'){const cab=L*.27;
    rr(g,-hl,-hw,L-cab-3,Wd,3);g.fillStyle=wreck?col:'#d9d6cf';g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.2;g.stroke();
    if(!wreck){g.fillStyle=rgba(col,.9);g.fillRect(-hl+3,-hw+3,L-cab-9,4);g.fillRect(-hl+3,hw-7,L-cab-9,4);}
    g.strokeStyle='rgba(0,0,0,.15)';g.beginPath();for(let k=-hl+8;k<hl-cab-4;k+=7){g.moveTo(k,-hw+2);g.lineTo(k,hw-2);}g.stroke();
    rr(g,hl-cab,-hw+1,cab,Wd-2,5);g.fillStyle=col;g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.stroke();
    if(!wreck)glass(g,[hl-cab*.42,-hw*.78,hl-4,-hw*.68,hl-4,hw*.68,hl-cab*.42,hw*.78]);
    g.fillStyle=wreck?'#111':'#fff6c8';g.fillRect(hl-2.5,-hw+3,2.5,5);g.fillRect(hl-2.5,hw-8,2.5,5);return;}
  rr(g,-hl,-hw,L,Wd,box?5:Wd*.34);g.fillStyle=col;g.fill();
  const gr=g.createLinearGradient(0,-hw,0,hw);gr.addColorStop(0,'rgba(0,0,0,.32)');gr.addColorStop(.25,'rgba(255,255,255,.14)');gr.addColorStop(.55,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.36)');
  g.fillStyle=gr;g.fill();g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1.2;g.stroke();
  if(wreck){g.fillStyle='rgba(0,0,0,.45)';for(let k=0;k<5;k++){g.beginPath();g.arc((k-2)*L*.18,(k%2?-1:1)*hw*.3,5+k%3*2,0,TAU);g.fill();}
    g.fillStyle='#0d0d0d';glass(g,[L*.06,-hw*.8,L*.22,-hw*.64,L*.22,hw*.64,L*.06,hw*.8]);return;}
  if(box){const fw=hl-L*.2;
    rr(g,-hl+2,-hw+2,fw+hl-6,Wd-4,3);g.fillStyle=shade(col,.1);g.fill();
    g.strokeStyle='rgba(0,0,0,.14)';g.lineWidth=1;g.beginPath();for(let k=-hl+7;k<fw-4;k+=6){g.moveTo(k,-hw+3);g.lineTo(k,hw-3);}g.stroke();
    glass(g,[fw,-hw*.8,hl-5,-hw*.66,hl-5,hw*.66,fw,hw*.8]);
    if(type==='ambul'){g.fillStyle='#e23b3b';g.fillRect(-hl+2,-hw+1,L-4,3);g.fillRect(-hl+2,hw-4,L-4,3);g.fillRect(-12,-3.5,22,7);g.fillRect(-4.5,-11,7,22);
      rr(g,fw-7,-hw*.75,5,hw*1.5,2);g.fillStyle='#2b2b2b';g.fill();}
    if(type==='camper'){g.fillStyle='#3a6ea5';g.fillRect(-hl+2,-hw+3,L-8,3);g.fillRect(-hl+2,hw-6,L-8,3);g.fillStyle='rgba(170,210,235,.7)';g.fillRect(-hl+10,-5,12,10);g.fillStyle='#c9ced4';g.fillRect(-6,-7,14,14);}
    if(type==='gelati'){g.fillStyle='#fff6e8';g.fillRect(-hl+2,-hw+1,L-4,3);g.fillRect(-hl+2,hw-4,L-4,3);g.fillStyle='#d9a066';g.beginPath();g.moveTo(-18,0);g.lineTo(2,-7);g.lineTo(2,7);g.closePath();g.fill();
      g.fillStyle='#ff9ec4';g.beginPath();g.arc(5,-3,6,0,TAU);g.fill();g.fillStyle='#fff3c4';g.beginPath();g.arc(6,4,5.5,0,TAU);g.fill();g.fillStyle='#8a5a3a';g.beginPath();g.arc(10,0,4,0,TAU);g.fill();}
    if(type==='blindato'){g.fillStyle='#eef1f3';g.fillRect(-hl+4,-hw+1,L-12,2.5);g.fillRect(-hl+4,hw-3.5,L-12,2.5);rr(g,fw-8,-hw*.75,5,hw*1.5,2);g.fillStyle='#2b2b2b';g.fill();
      g.fillStyle='rgba(255,255,255,.85)';g.font="800 7px 'Barlow Condensed',sans-serif";g.textAlign='center';g.textBaseline='middle';g.save();g.rotate(Math.PI/2);g.fillText('POLIZIA',0,10);g.restore();}
    if(type==='gang'){g.strokeStyle='#f4f4f0';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-14,-7);g.quadraticCurveTo(-7,-1,-2,3);g.quadraticCurveTo(3,-1,10,-7);g.stroke();g.lineCap='butt';}
  }else if(type==='pickup'){const cf=L*.05,cb=-L*.12;
    glass(g,[cf,-hw*.82,cf+L*.13,-hw*.66,cf+L*.13,hw*.66,cf,hw*.82]);rr(g,cb,-hw*.8,cf-cb,hw*1.6,3);g.fillStyle=shade(col,.12);g.fill();
    glass(g,[cb-4,-hw*.75,cb,-hw*.8,cb,hw*.8,cb-4,hw*.75]);
    rr(g,-hl+3,-hw+3,cb-6+hl-3,Wd-6,2);g.fillStyle=shade(col,-.4);g.fill();g.strokeStyle='rgba(0,0,0,.25)';g.beginPath();for(let k=-hl+8;k<cb-8;k+=6){g.moveTo(k,-hw+4);g.lineTo(k,hw-4);}g.stroke();
  }else{const sp=type==='saetta',mu=type==='bestia';
    const a1=sp?L*.0:L*.06,a2=sp?L*.2:L*.22,r0=sp?-L*.2:-L*.24,r1=sp?-L*.3:-L*.35;
    glass(g,[a1,-hw*.82,a2,-hw*.64,a2,hw*.64,a1,hw*.82]);
    g.fillStyle='rgba(255,255,255,.16)';poly(g,[a1+2,-hw*.6,a1+5,-hw*.6,a2-2,hw*.1,a2-5,hw*.1]);g.fill();
    rr(g,r0,-hw*.8,a1-r0,hw*1.6,4);g.fillStyle=shade(col,.1);g.fill();
    g.fillStyle='rgba(20,30,40,.85)';g.fillRect(r0+2,-hw*.9,a1-r0-4,2.4);g.fillRect(r0+2,hw*.9-2.4,a1-r0-4,2.4);
    glass(g,[r1,-hw*.7,r0,-hw*.8,r0,hw*.8,r1,hw*.7]);
    g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;g.beginPath();g.moveTo(a2+4,-hw*.55);g.lineTo(hl-6,-hw*.45);g.moveTo(a2+4,hw*.55);g.lineTo(hl-6,hw*.45);g.stroke();
    if(sp||mu){g.fillStyle=mu?'rgba(0,0,0,.55)':'rgba(255,255,255,.75)';g.fillRect(a2+2,-3.5,hl-a2-4,2.5);g.fillRect(a2+2,1,hl-a2-4,2.5);g.fillRect(-hl+3,-3.5,r1+hl-3,2.5);g.fillRect(-hl+3,1,r1+hl-3,2.5);}
    if(sp){g.fillStyle='#151515';g.fillRect(-hl-1,-hw+1,3.5,Wd-2);}
    if(type==='limo'){g.fillStyle='#1a2733';g.fillRect(r0-L*.2,-hw*.86,L*.18,2.4);g.fillRect(r0-L*.2,hw*.86-2.4,L*.18,2.4);rr(g,r0-L*.22,-hw*.8,L*.22,hw*1.6,4);g.fillStyle=shade(col,.08);g.fill();}
    if(type==='funebre'){rr(g,-hl+3,-hw*.82,(r0+hl)-3,hw*1.64,4);g.fillStyle='#2a1f33';g.fill();g.strokeStyle='#c9ced4';g.lineWidth=1.2;g.beginPath();g.moveTo(-hl+6,-hw*.6);g.quadraticCurveTo(-hl+L*.2,-hw*.2,r0-4,-hw*.6);g.moveTo(-hl+6,hw*.6);g.quadraticCurveTo(-hl+L*.2,hw*.2,r0-4,hw*.6);g.stroke();}
    if(type==='jeep'){g.fillStyle='#1a1a1a';g.beginPath();g.arc(-hl-2,0,6,0,TAU);g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.5;g.beginPath();for(let k=r0+3;k<a1-2;k+=5){g.moveTo(k,-hw*.7);g.lineTo(k,hw*.7);}g.stroke();}
    if(mu){g.fillStyle='#1a1a1a';rr(g,a2+6,-4,10,8,2);g.fill();}
    if(type==='taxi'){g.fillStyle='#fff';rr(g,(r0+a1)/2-4,-6,8,12,2);g.fill();g.fillStyle='#1a1a1a';g.fillRect((r0+a1)/2-1.5,-4,3,8);
      for(let k=0;k<8;k++){g.fillStyle=k%2?'#1a1a1a':'#fff';g.fillRect(-L*.2+k*3.4,-hw+.5,3.4,2);g.fillRect(-L*.2+k*3.4,hw-2.5,3.4,2);}}
    if(type==='police'){g.fillStyle='#24418f';g.fillRect(-L*.3,-hw+.5,L*.5,3.2);g.fillRect(-L*.3,hw-3.7,L*.5,3.2);g.fillStyle='#e23b3b';g.fillRect(-L*.3,-hw+3.7,L*.5,1.2);g.fillRect(-L*.3,hw-4.9,L*.5,1.2);
      rr(g,(r0+a1)/2-3,-hw*.74,6,hw*1.48,2);g.fillStyle='#2b2b2b';g.fill();}
    g.fillStyle=shade(col,-.2);g.fillRect(a1-1,-hw-2,3,2.5);g.fillRect(a1-1,hw-.5,3,2.5);}
  g.fillStyle='#fff6c8';rr(g,hl-3.5,-hw+2.5,3,5,1.5);g.fill();rr(g,hl-3.5,hw-7.5,3,5,1.5);g.fill();
  g.fillStyle='#d9262b';g.fillRect(-hl+.6,-hw+2.5,2.4,5);g.fillRect(-hl+.6,hw-7.5,2.4,5);}

function drawBike(g,t,col,wreck){const L=t.l,hl=L/2;g.fillStyle='#141414';rr(g,hl-9,-2.5,9,5,2.5);g.fill();rr(g,-hl,-2.5,9,5,2.5);g.fill();
  rr(g,-hl+5,-4.5,L-10,9,4);g.fillStyle=wreck?'#2b2724':col;g.fill();g.fillStyle='#1d1d1d';rr(g,-hl+7,-3,11,6,3);g.fill();
  g.strokeStyle='#888';g.lineWidth=1.6;g.beginPath();g.moveTo(hl-9,-6);g.lineTo(hl-9,6);g.stroke();if(!wreck){g.fillStyle='#fff6c8';g.beginPath();g.arc(hl-2,0,2,0,TAU);g.fill();}}
function drawBig(g,type,t,col,wreck){const L=t.l,Wd=t.w,hl=L/2,hw=Wd/2;g.fillStyle='#141414';for(const fx of[hl-14,-hl+12,-hl+28])for(const s of[-1,1]){rr(g,fx-6,s<0?-hw-1:hw-3,12,4,1.5);g.fill();}
  rr(g,-hl,-hw,L,Wd,5);g.fillStyle=wreck?'#2b2724':col;g.fill();g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1.2;g.stroke();if(wreck)return;
  if(type==='bus'){g.fillStyle='rgba(20,30,40,.85)';g.fillRect(-hl+6,-hw+1.5,L-16,4);g.fillRect(-hl+6,hw-5.5,L-16,4);glass(g,[hl-8,-hw*.8,hl-2,-hw*.7,hl-2,hw*.7,hl-8,hw*.8]);
    g.fillStyle='#eef1f3';rr(g,-hl+4,-hw+6,L-16,Wd-12,3);g.fill();g.fillStyle='#b9c0c6';g.fillRect(-12,-7,18,14);g.fillRect(-hl+14,-6,14,12);g.fillStyle=shade(col,-.1);g.fillRect(-hl+4,-2,L-16,4);}
  else{const cab=L*.24;rr(g,hl-cab,-hw+1,cab,Wd-2,5);g.fillStyle=shade(col,.08);g.fill();glass(g,[hl-cab*.45,-hw*.78,hl-4,-hw*.68,hl-4,hw*.68,hl-cab*.45,hw*.78]);
    g.fillStyle='#c9ced4';g.fillRect(-hl+6,-6,L-cab-10,3);g.fillRect(-hl+6,3,L-cab-10,3);g.fillStyle='#8a9096';for(let k=-hl+8;k<hl-cab-6;k+=7)g.fillRect(k,-6,2,12);
    g.fillStyle='#e9e4da';g.beginPath();g.arc(-hl+12,0,6,0,TAU);g.fill();rr(g,hl-cab-8,-hw*.7,5,hw*1.4,2);g.fillStyle='#2b2b2b';g.fill();}
  g.fillStyle='#fff6c8';g.fillRect(hl-2.5,-hw+3,2.5,5);g.fillRect(hl-2.5,hw-8,2.5,5);g.fillStyle='#d9262b';g.fillRect(-hl,-hw+3,2.4,5);g.fillRect(-hl,hw-8,2.4,5);}
/* ---------------- PERSONE: viste dall'alto, testa e spalle ---------------- */
const SHIRTS=['#d94f45','#3f7fd1','#e0b13a','#5aa86b','#9a5bc2','#e98a3b','#f1ede4','#2e3440','#c2456b','#47a3a3','#8a6a4a'],PANTS=['#2c3442','#4a4038','#1f2a44','#5b5f66','#7a5c3e','#3a3a3a'],HAIR=['#2a1d15','#5a3a22','#c9a25a','#111111','#8a4b2a','#b9b9b9','#d1763a'],SKIN=['#f1c7a3','#d9a27a','#a8714b','#6e4a32','#e8b48f','#c98e63'];
function drawPed(p){const g=ctx;g.save();g.translate(p.x,p.y);g.scale(1.2,1.2);
  if(isDown(p)){g.rotate(p.a);g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(2,3,14,8,0,0,TAU);g.fill();
    const br=p.st==='hurt'?1+Math.sin(gt*3+p.id)*.04:1,sp=p.st==='dead'?1.25:1;g.scale(1,br);
    g.fillStyle=p.pants;rr(g,-15,-6*sp,10,6,3);g.fill();rr(g,-15,1*sp,10,6,3);g.fill();g.fillStyle=p.shirt;rr(g,-6,-7,13,14,5);g.fill();
    g.fillStyle=p.skin;g.beginPath();g.arc(-1,-11*sp,3,0,TAU);g.arc(p.st==='dead'?4:-2,11*sp,3,0,TAU);g.fill();
    g.fillStyle=p.skin;g.beginPath();g.arc(11,0,5.2,0,TAU);g.fill();g.fillStyle=p.hair;g.beginPath();g.arc(11,0,5.5,Math.PI*.55,Math.PI*1.45);g.fill();
    if(p.st==='down'&&p.t>0&&p.kind!=='player'){g.rotate(-p.a);const a=gt*5;g.fillStyle='#ffe066';for(let k=0;k<3;k++){const q=a+k*TAU/3;star2(g,Math.cos(q)*10,-14+Math.sin(q)*4,3);}}
    g.restore();return;}
  g.rotate(p.a);const work=p.kind==='crew'&&p.phase==='work',w=Math.sin(p.ph)*(p.moving?1:0);
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(3,4,9,11,0,0,TAU);g.fill();
  if(!work){g.fillStyle=p.pants;g.beginPath();g.ellipse(w*6,-4,4,3,0,0,TAU);g.ellipse(-w*6,4,4,3,0,0,TAU);g.fill();}
  const aw=p.aim?0:w;
  if(p.aim){g.fillStyle='#222';g.fillRect(6,1.5,11,3);g.fillStyle=p.skin;g.beginPath();g.arc(8,3,2.6,0,TAU);g.fill();}
  else if(work){g.fillStyle=p.skin;g.beginPath();g.arc(9,-5,2.6,0,TAU);g.arc(9,5,2.6,0,TAU);g.fill();if(p.role==='fire'){g.fillStyle='#d6d1c4';g.fillRect(6,-2,14,4);}}
  else{g.fillStyle=p.skin;g.beginPath();g.arc(-aw*5,-9,2.6,0,TAU);g.arc(aw*5,9,2.6,0,TAU);g.fill();}
  if(p.sub==='man'&&!p.aim){g.fillStyle='#5a3a22';g.fillRect(aw*5-3,10,7,5);}
  if(p.bag&&!p.aim){g.fillStyle=p.bag;rr(g,aw*5-4,9,9,8,2);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke();g.fillStyle='#3fa35a';g.fillRect(aw*5-2,8,2,3);g.fillRect(aw*5+2,8,2,2);}
  if(p.hands){g.fillStyle=p.skin;g.beginPath();g.arc(-2,-10,2.8,0,TAU);g.arc(-2,10,2.8,0,TAU);g.fill();}
  if(p.sub==='old'){g.strokeStyle='#5a3a22';g.lineWidth=1.6;g.beginPath();g.moveTo(-aw*5,-9);g.lineTo(-aw*5+7,-12);g.stroke();}
  g.fillStyle=p.sub==='swim'?p.skin:p.shirt;g.beginPath();g.ellipse(0,0,5.5,9,0,0,TAU);g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1;g.stroke();
  if(p.sub==='swim'){g.fillStyle=p.shirt;g.fillRect(-3,-8,4,16);}
  if(p.bpk){g.fillStyle='rgba(0,0,0,.25)';rr(g,-10,-6.5,6,13,2);g.fill();g.fillStyle=p.bpk;rr(g,-9.5,-6,6,12,2);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-8.5,-5,4,2);}
  if(p.sub==='work'){g.fillStyle='#ffe066';g.fillRect(-1,-8,2,16);}
  if(p.role==='amb'){g.fillStyle='#e23b3b';g.fillRect(-2.5,-1,5,2);g.fillRect(-1,-2.5,2,5);}
  if(p.carry){g.fillStyle='#d9d4c6';g.fillRect(6,-8,18,16);g.fillStyle='#5a4a7a';g.fillRect(8,-6,14,12);}
  g.fillStyle=p.skin;g.beginPath();g.arc(1.5,0,4.6,0,TAU);g.fill();
  g.fillStyle=p.hair;g.beginPath();
  if(p.kind==='cop'){g.arc(0,0,5,0,TAU);g.fill();g.fillStyle='#10182c';g.fillRect(3,-4,3,8);}
  else if(p.sub==='work'||p.role==='fire'){g.fillStyle=p.role==='fire'?'#f2c230':'#ffd23f';g.arc(0,0,5.4,0,TAU);g.fill();g.fillStyle='rgba(0,0,0,.2)';g.fillRect(-1,-5,2,10);}
  else if(p.sub==='tour'||p.sub==='farm'||p.kind==='player'&&p.hat){g.fillStyle=p.hat;g.arc(0,0,7,0,TAU);g.fill();g.fillStyle=shadeAny(p.hat,-.2);g.beginPath();g.arc(0,0,4,0,TAU);g.fill();}
  else{g.arc(0,0,4.7,Math.PI*.55,Math.PI*1.45);g.fill();}
  if(p.phone>gt&&!p.aim){g.fillStyle='#14161c';g.fillRect(2,-8.5,5,3.4);g.fillStyle='#7fd0ff';g.fillRect(3,-8,3,2.2);}
  if(p.kind==='player'){g.strokeStyle='rgba(255,180,90,.9)';g.lineWidth=1.6;g.beginPath();g.arc(0,0,12.5,0,TAU);g.stroke();}
  if(p.umb&&ENV.rain>.25&&(p.kind==='civ'||p.kind==='player')&&p.inB==null&&!p.sit){g.rotate(-p.a);g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.arc(5,6,15,0,TAU);g.fill();
    for(let k=0;k<6;k++){g.fillStyle=k%2?p.umb:shadeAny(p.umb,.25);g.beginPath();g.moveTo(0,-2);g.arc(0,-2,15,k*TAU/6,(k+1)*TAU/6);g.closePath();g.fill();}}
  g.restore();}
function star2(g,x,y,r){g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}g.closePath();g.fill();}
function drawTractor(g,t,col,wreck){const hl=t.l/2,hw=t.w/2;g.fillStyle='#141414';rr(g,-hl+1,-hw-2,16,7,2);g.fill();rr(g,-hl+1,hw-5,16,7,2);g.fill();rr(g,hl-12,-hw+1,10,5,2);g.fill();rr(g,hl-12,hw-6,10,5,2);g.fill();
  g.fillStyle='rgba(255,255,255,.12)';for(let k=0;k<4;k++){g.fillRect(-hl+3+k*4,-hw-2,1.5,7);g.fillRect(-hl+3+k*4,hw-5,1.5,7);}
  rr(g,-4,-hw*.55,hl+2,hw*1.1,3);g.fillStyle=wreck?'#2b2724':col;g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.2;g.stroke();
  g.fillStyle='rgba(0,0,0,.25)';for(let k=2;k<hl-2;k+=4)g.fillRect(k,-hw*.45,1.4,hw*.9);
  rr(g,-hl+3,-hw*.7,16,hw*1.4,3);g.fillStyle=wreck?'#1a1a1a':'#2a2d33';g.fill();if(!wreck){g.fillStyle='rgba(170,210,235,.55)';g.fillRect(-hl+5,-hw*.55,12,hw*1.1);g.fillStyle=col;g.fillRect(-hl+3,-hw*.75,16,3);g.fillRect(-hl+3,hw*.75-3,16,3);}
  g.fillStyle='#444';g.beginPath();g.arc(hl-8,-4,2.5,0,TAU);g.fill();}
