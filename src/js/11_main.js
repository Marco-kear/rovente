/* ---------------- DISEGNO DEL MONDO ---------------- */
function glowSpr(col){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(.35,col.replace(/[\d.]+\)$/,'.45)'));gr.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));g.fillStyle=gr;g.fillRect(0,0,64,64);return c;}
const GLOW={lamp:glowSpr('rgba(255,205,130,1)'),red:glowSpr('rgba(255,50,50,1)'),blue:glowSpr('rgba(60,130,255,1)'),fire:glowSpr('rgba(255,150,40,1)'),white:glowSpr('rgba(255,250,230,1)'),gold:glowSpr('rgba(255,210,63,1)'),green:glowSpr('rgba(94,227,138,1)')};
function drawSkids(){ctx.lineWidth=4.5;ctx.lineCap='round';ctx.strokeStyle='rgba(18,16,20,.32)';ctx.beginPath();
  for(let i=0;i<SKN;i++){const o=i*5;if(!skd[o+4])continue;const x=skd[o],y=skd[o+1];if(x<view.x0-20||x>view.x1+20||y<view.y0-20||y>view.y1+20)continue;ctx.moveTo(x,y);ctx.lineTo(skd[o+2],skd[o+3]);}ctx.stroke();ctx.lineCap='butt';
  for(const s of scorch){if(!inView(s.x,s.y,80))continue;ctx.save();ctx.translate(s.x,s.y);ctx.rotate(s.a);ctx.fillStyle='rgba(15,10,8,.45)';ctx.beginPath();ctx.ellipse(0,0,s.r,s.r*.7,0,0,TAU);ctx.fill();ctx.restore();}}
function drawCar(c){const s=carSprite(c.type,c.col,c.dead),z=c.z||0,sc=1+z/320;let kx=1,ky=1;
  if(c.crush!=null){const k=Math.min(1,(gt-c.crush)/2);kx=1-k*.62;ky=1-k*.35;}
  if(c.sink){const k=Math.min(1,(gt-c.sink)/1.5);ctx.globalAlpha=1-k;kx=ky=1-k*.3;}
  ctx.save();ctx.translate(c.x+4+z*.25,c.y+6+z*.35);ctx.rotate(c.a);ctx.fillStyle=`rgba(0,0,0,${.3-Math.min(.15,z/1000)})`;rr(ctx,-c.t.l/2*kx,-c.t.w/2*ky,c.t.l*kx,c.t.w*ky,c.t.bike?5:6);ctx.fill();ctx.restore();
  drawNeon(c);ctx.save();ctx.translate(c.x,c.y-z*.15);ctx.rotate(c.a);ctx.scale(sc*kx,sc*ky);ctx.drawImage(s.c,-s.w/2,-s.h/2,s.w,s.h);
  if(c.drv&&!c.dead&&!c.t.bike&&!c.t.boat&&!c.t.fly){const hl=c.t.l/2,hw=c.t.w/2,br=c.thr<-.15||c.hb&&Math.abs(c.vf||0)>3;if(br||NA>.3){ctx.fillStyle=br?'#ff2a2a':'rgba(200,30,30,.75)';ctx.fillRect(-hl+.3,-hw+2,2.6,4.5);ctx.fillRect(-hl+.3,hw-6.5,2.6,4.5);}
    if(c.blinkT>gt&&c.blinkS&&((gt*3.4)|0)%2){ctx.fillStyle='#ffb020';const sy=c.blinkS>0?hw-2.5:-hw+2.5;ctx.beginPath();ctx.arc(hl-3,sy,2.3,0,TAU);ctx.arc(-hl+3,sy,2.3,0,TAU);ctx.fill();}}
  if(c.t.bike&&c.drv){const pp=c.drv==='P'?P.ped:null;ctx.fillStyle=pp?pp.shirt:(c.rc||(c.rc=pick(SHIRTS)));ctx.beginPath();ctx.ellipse(-2,0,6,8,0,0,TAU);ctx.fill();ctx.fillStyle=pp?'#1a1a1a':(c.hc||(c.hc=pick(['#d83a3a','#f4f4f4','#1a1a1a','#2f7fbf'])));ctx.beginPath();ctx.arc(1,0,4.8,0,TAU);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(2,-1.5,1.8,0,TAU);ctx.fill();ctx.fillStyle=pp?pp.skin:'#e2a57e';ctx.beginPath();ctx.arc(8,-5,2.2,0,TAU);ctx.arc(8,5,2.2,0,TAU);ctx.fill();}
  ctx.restore();ctx.globalAlpha=1;drawRotor(c);if(c===P.car)drawPax(c);}
function drawParts(top){for(const p of parts){if(!inView(p.x,p.y,60))continue;const k=p.t/p.life;
  if(top!==(p.ty==='text'||p.ty==='hsmoke'||p.ty==='cspark'||p.ty==='leaf')||p.ty==='fire'||p.ty==='flash')continue;
  if(p.ty==='smoke'){ctx.fillStyle=`rgba(60,58,62,${(p.a0||.45)*(1-k)})`;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,TAU);ctx.fill();}
  else if(p.ty==='water'){ctx.fillStyle=`rgba(190,230,255,${.75*(1-k)})`;ctx.beginPath();ctx.arc(p.x,p.y,p.s*(1+k),0,TAU);ctx.fill();}
  else if(p.ty==='blood'){ctx.fillStyle=`rgba(130,8,14,${1-k*.5})`;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,TAU);ctx.fill();}
  else if(p.ty==='hsmoke'){ctx.fillStyle=`rgba(90,88,92,${.4*(1-k)})`;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,TAU);ctx.fill();}
  else if(p.ty==='ring2'){ctx.strokeStyle=`rgba(210,230,255,${.5*(1-k)})`;ctx.lineWidth=1;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,TAU);ctx.stroke();}
  else if(p.ty==='ring'){ctx.strokeStyle=`rgba(255,200,120,${1-k})`;ctx.lineWidth=6*(1-k)+1;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,TAU);ctx.stroke();}
  else if(p.ty==='leaf'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r*.15);ctx.globalAlpha=Math.min(1,(1-k)*2.5);ctx.fillStyle=p.col;ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.55,0,0,TAU);ctx.fill();ctx.restore();ctx.globalAlpha=1;}
  else if(p.ty==='cspark'){ctx.strokeStyle=p.col;ctx.globalAlpha=1-k;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.05,p.y-p.vy*.05);ctx.stroke();ctx.globalAlpha=1;}
  else if(p.ty==='spark'){ctx.strokeStyle=`rgba(255,220,120,${1-k})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.03,p.y-p.vy*.03);ctx.stroke();}
  else if(p.ty==='debris'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle='#2a2522';ctx.fillRect(-p.s,-p.s*.6,p.s*2,p.s*1.2);ctx.restore();}
  else if(p.ty==='text'){ctx.globalAlpha=1-k*k;ctx.font="400 26px 'Bebas Neue',Impact,sans-serif";ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.7)';ctx.strokeText(p.txt,p.x,p.y);ctx.fillStyle=p.col;ctx.fillText(p.txt,p.x,p.y);ctx.globalAlpha=1;}}}
function drawBullets(){ctx.lineCap='round';for(const b of buls){ctx.strokeStyle=b.col||(b.bolt?'#8a6a49':'rgba(255,236,160,.95)');ctx.lineWidth=b.bolt?3:2.4;ctx.beginPath();ctx.moveTo(b.bolt?b.x-b.vx*.025:b.px,b.bolt?b.y-b.vy*.025:b.py);ctx.lineTo(b.x,b.y);ctx.stroke();}ctx.lineCap='butt';drawRockets();}
function ringAt(x,y,r,col,a){ctx.strokeStyle=rgba(col,a);ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();ctx.fillStyle=rgba(col,a*.18);ctx.fill();}
function drawGroundMarks(){const pul=.5+.5*Math.sin(gt*4);
  for(const k in SITES){const s=SITES[k];if(!inView(s.x,s.y,80))continue;
    if(s.k==='paint'||s.k==='gun'){const col=s.k==='paint'?'#ff9a2e':'#ff4a4a';ctx.setLineDash([10,8]);ringAt(s.x,s.y,40,col,.6);ctx.setLineDash([]);
      ctx.fillStyle=rgba(col,.9);ctx.font="800 15px 'Barlow Condensed',sans-serif";ctx.textAlign='center';ctx.fillText(s.k==='paint'?'CARROZZERIA':'ARMERIA',s.x,s.y+5);}}
  for(const t of TG){if(!inView(t.x,t.y,140))continue;
    if(t.kind==='ring'||t.kind==='contact'||t.kind==='fare'||t.kind==='pkg'){const r=(t.kind==='fare'||t.kind==='pkg'?28:46)+pul*6;ringAt(t.x,t.y,r,t.col,.85);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.35+pul*.2;ctx.drawImage(t.col==='#5ee38a'?GLOW.green:GLOW.gold,t.x-r*1.4,t.y-r*1.4,r*2.8,r*2.8);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      if(t.kind==='contact'){ctx.fillStyle=t.col;ctx.beginPath();ctx.arc(t.x,t.y,20,0,TAU);ctx.fill();ctx.fillStyle='#1a0d06';ctx.font="400 28px 'Bebas Neue',Impact,sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t.lab,t.x,t.y+2);ctx.textBaseline='alphabetic';}}
    else if(t.kind==='cp'){ctx.setLineDash([18,12]);ctx.lineDashOffset=-gt*40;ringAt(t.x,t.y,100,'#ffd23f',.9);ctx.setLineDash([]);}
    else if(t.kind==='cp2'){ctx.setLineDash([10,14]);ringAt(t.x,t.y,80,'#ffd23f',.35);ctx.setLineDash([]);}
    else if(t.kind==='car'||t.kind==='kill'){ringAt(t.x,t.y,42+pul*6,t.col,.8);}}}
function drawFloatMarks(){const b=Math.sin(gt*5)*7;
  for(const t of TG){if(t.kind==='cp2'||!inView(t.x,t.y,120))continue;const col=t.col,y=t.y-(t.kind==='contact'?62:t.kind==='rival'?34:58)+b;
    ctx.fillStyle=col;ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=3;ctx.beginPath();const s=t.kind==='rival'?8:14;ctx.moveTo(t.x-s,y-s*1.1);ctx.lineTo(t.x+s,y-s*1.1);ctx.lineTo(t.x,y+s*.6);ctx.closePath();ctx.stroke();ctx.fill();}}
function drawPickups(){const b=Math.sin(gt*3)*3;
  for(const p of pickups){if(p.kind==='case'&&S.got.includes(p.id))continue;if(p.t>gt||!inView(p.x,p.y,40))continue;const x=p.x,y=p.y+b;
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.55;ctx.drawImage(p.kind==='case'?GLOW.gold:p.kind==='cash'?GLOW.green:p.kind==='health'?GLOW.red:p.kind==='armor'?GLOW.blue:GLOW.fire,x-26,y-26,52,52);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    ctx.save();ctx.translate(x,y);
    if(p.kind==='case'){ctx.fillStyle='#6b4524';rr(ctx,-12,-8,24,17,3);ctx.fill();ctx.strokeStyle='#3a240f';ctx.lineWidth=2;ctx.stroke();ctx.strokeRect(-4,-12,8,5);ctx.fillStyle='#ffd23f';ctx.fillRect(-2,-1,4,3);}
    else if(p.kind==='cash'){ctx.fillStyle='#3f9e5a';ctx.fillRect(-12,-7,24,14);ctx.fillStyle='#bff0c9';ctx.beginPath();ctx.arc(0,0,4.5,0,TAU);ctx.fill();ctx.strokeStyle='#1f5e30';ctx.lineWidth=1.5;ctx.strokeRect(-12,-7,24,14);}
    else if(p.kind==='health'){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,12,0,TAU);ctx.fill();ctx.fillStyle='#e23b3b';ctx.fillRect(-7,-2.5,14,5);ctx.fillRect(-2.5,-7,5,14);}
    else if(p.kind==='armor'){ctx.fillStyle='#3d7bd9';ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(10,-8);ctx.lineTo(9,3);ctx.quadraticCurveTo(6,10,0,13);ctx.quadraticCurveTo(-6,10,-9,3);ctx.lineTo(-10,-8);ctx.closePath();ctx.fill();ctx.strokeStyle='#cfe3ff';ctx.lineWidth=1.5;ctx.stroke();}
    else{ctx.fillStyle='#2a2522';ctx.beginPath();ctx.arc(0,0,13,0,TAU);ctx.fill();ctx.strokeStyle='#ff7a1a';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ff9a2e';ctx.scale(.85,.85);ctx.translate(-12,-12);ctx.fill(new Path2D((p.kind==='weap'?IC[p.w]||IC.pistola:p.kind==='mitra'?IC.mitra:IC.pistola).match(/d="([^"]+)"/)[1]));}
    ctx.restore();}}
function drawBarriers(){for(let k=0;k<BR.length;k++){const b=BR[k],x=b.bx*T+T/2,y0=b.y*T,y1=(b.y+2)*T;if(!inView(x,(y0+y1)/2,140))continue;
  if(bridgeLocked(k)){ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-4,y0+6,14,y1-y0);for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#f4f1ea':'#d83a3a';ctx.fillRect(x-7,y0+i*16,14,16);}
    ctx.fillStyle='#2a2522';ctx.fillRect(x+12,y0+40,6,48);ctx.fillStyle='#f2c230';rr(ctx,x+2,y0+44,58,26,4);ctx.fill();ctx.fillStyle='#1a1a1a';ctx.font="800 17px 'Barlow Condensed',sans-serif";ctx.textAlign='center';ctx.fillText('CHIUSO',x+31,y0+63);}
  else{ctx.fillStyle='#d83a3a';ctx.fillRect(x-6,y0-4,12,12);ctx.fillRect(x-6,y1-8,12,12);}}}
function drawEdgeArrow(){let best=null,bd=1e18;const f=focus();
  for(const t of TG){if(t.kind==='cp2'||t.kind==='rival')continue;const d=D2(t.x,t.y,f.x,f.y);const pr=t.kind==='contact'?1:0;if(MS&&pr)continue;if(d<bd){bd=d;best=t;}}
  if(!best)return;const sx=(best.x-cam.x)*ZOOM+W/2,sy=(best.y-cam.y)*ZOOM+H/2,m=46;if(sx>16&&sx<W-16&&sy>16&&sy<H-16)return;
  const a=Math.atan2(sy-H/2,sx-W/2),hw=W/2-m,hh=H/2-m-30,k=Math.min(hw/Math.abs(Math.cos(a)||1e-6),hh/Math.abs(Math.sin(a)||1e-6)),x=W/2+Math.cos(a)*k,y=H/2+20+Math.sin(a)*k;
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=best.col;ctx.strokeStyle='rgba(0,0,0,.65)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(-10,-14);ctx.lineTo(-4,0);ctx.lineTo(-10,14);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
  ctx.font="400 18px 'Bebas Neue',sans-serif";ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.7)';const txt=Math.round(Math.sqrt(bd)/8)+' m';const tx=x-Math.cos(a)*30,ty=y-Math.sin(a)*30+6;ctx.strokeText(txt,tx,ty);ctx.fillStyle='#fff';ctx.fillText(txt,tx,ty);}
let lastRdt=.016;
function render(){frameNo++;ckBudget=frameNo<4?60:3;setView();
  drawGround();drawAmbientGround();drawRunway();drawSkids();drawRamps();drawGroundMarks();drawGroundProps();drawDoors();if(curI)drawInterior(curI);drawPickups();
  drawPrints();drawBlood();drawGrass();for(const p of peds)if(isDown(p)&&pedVis(p)&&inView(p.x,p.y,30))drawPed(p);
  if(P.ped&&!P.ped.inCar&&MODE!=='title'&&P.ped.st==='down')drawPed(P.ped);
  drawSolids();
  for(const c of cars)if(!(c.z>0)&&inView(c.x,c.y,60))drawCar(c);
  for(const p of peds)if(!isDown(p)&&pedVis(p)&&inView(p.x,p.y,30))drawPed(p);
  if(P.ped&&!P.ped.inCar&&MODE!=='title'&&P.ped.st!=='down'){if(P.ped.swim)drawSwimmer(P.ped);else drawPed(P.ped);if(VT.chute)drawChute(P.ped);}
  drawAnimals(false);if(MODE!=='title'){drawVita();drawGps();}
  for(const c of cars)if(c.z>0&&c.z<=40&&inView(c.x,c.y,90))drawCar(c);
  drawBullets();drawGren();drawParts(false);drawTrees();drawTallProps();
  lightPass();glowPass();
  for(const b of visibleBlds())if(!curI||b.int!==curI.id)drawBld(b);
  for(const c of cars)if(c.z>40&&inView(c.x,c.y,260))drawCar(c);
  if(curI)dimOutside(curI);
  drawBarriers();drawAnimals(true);drawHeli();drawFloatMarks();drawParts(true);drawBubbles();drawAmbientTop();
  if(!curI)rainPass(lastRdt);screenFx();
  ctx.setTransform(DPR,0,0,DPR,0,0);if(MODE==='play')drawEdgeArrow();
  if(MODE!=='title'||attract)radarDraw();}
/* ---------------- AGGIORNAMENTO DEL MONDO ---------------- */
let mgrT=0,saveT=0;
function bustCheck(dt){if(!P.car||WL.lvl===0||P.dead){P.bustT=Math.max(0,P.bustT-dt);return;}
  let touch=false;for(const c of cars){if(c.type!=='police'||!c.ai||c.ai.mode!=='chase'||c.dead)continue;const r=c.t.l/2+P.car.t.l/2+8;if(D2(c.x,c.y,P.car.x,P.car.y)<r*r){touch=true;break;}}
  if(touch&&cspd(P.car)<60)P.bustT+=dt;else P.bustT=Math.max(0,P.bustT-dt*.4);
  if(P.bustT>1.7){P.bustT=0;busted();}}
function update(dt){gt+=dt;if(!isFinite(cam.x)||!isFinite(cam.y)||P.ped&&!isFinite(P.ped.x))frameErr(new Error('coordinate non valide'));
  if(MODE==='dead'&&P.car){P.car.thr=0;P.car.hb=true;P.car.steer=0;}
  if(MODE==='play'&&!P.dead){if(P.car){if(FREEZE){P.car.thr=0;P.car.hb=true;P.car.steer=0;IN.bPress=false;}else playerDrive(P.car,dt);}else playerFoot(dt);}
  if(MODE==='title'&&(!attract||attract.gone||attract.dead||!attract.ai)){attract=null;for(const c of cars)if(c.ai&&c.ai.mode==='traffic'&&!c.dead){attract=c;break;}}
  for(const c of cars){if(c===P.car||c.dead||!c.ai)continue;const m=c.ai.mode;if(m==='traffic')aiTraffic(c,dt);else if(m==='chase')aiChase(c,dt);else if(m==='race')aiRace(c,dt);else if(m==='ems')aiEms(c,dt);else if(m==='block')aiBlock(c,dt);else if(m==='goto')aiGoto(c,dt);else if(m==='road')aiRoad(c,dt);else if(m==='park')aiPark(c,dt);else if(m==='leave')aiLeave(c,dt);else if(m==='heli')aiHeli(c,dt);}
  const n=dt>.025?3:2,h=dt/n;for(let s=0;s<n;s++){for(const c of cars)carStep(c,h);carPairs();}
  carPeds();for(const c of cars){carFx(c,dt);skidCar(c);rampCheck(c);carProps(c);}
  for(let i=peds.length-1;i>=0;i--){const p=peds[i];if(p)pedUpd(p,dt);}
  lifeWorld(dt);animalsUpd(dt);bulUpd(dt);partsUpd(dt);grenUpd(dt);rockUpd(dt);ambientUpd(dt);bloodUpd(dt);envUpd(dt);propsUpd(dt);emsUpd(dt);heliUpd(dt);
  mgrT-=dt;if(mgrT<=0){mgrT=.25;spawnTraffic();spawnPeds();slotsUpd();despawn();if(MODE==='play')spawnPolice();}
  if(MODE==='play'){fieldT-=dt;if(WL.lvl>0&&fieldT<=0){fieldT=.4;bfs(FD,Math.floor(WL.lx/T),Math.floor(WL.ly/T),46);}
    wantedUpd(dt);interiorUpd(dt);vitaUpd(dt);gpsUpd(dt);crewUpd2(dt);swimUpd(dt);nitroUpd(dt);moneyDay();woundUpd(dt);printsUpd(dt);storyUpd(dt);if(!P.dead&&!P.car)bumpPeds(dt);bustCheck(dt);missionUpd(dt);taxiUpd(dt);jobsUpd(dt);roadblockUpd(dt);sitesUpd();pickupsUpd();hudEnv();
    S.st.time+=dt;if(P.car)S.st.km+=cspd(P.car)*dt/8000;
    saveT-=dt;if(saveT<=0){saveT=15;save();}}
  if(P.car){P.ped.x=P.car.x;P.ped.y=P.car.y;}
  camUpd(dt);audioUpd();
  if(MODE==='play')hudBars();}
/* ---------------- SALVATAGGIO ---------------- */
const SKEY='rovente_v1';
function defSave(){return{v:1,need:{f:100,s:100,e:100},inv:[],bag:4,homes:null,store:{},fit:0,bank:0,day:1,money:0,unlock:0,mi:[0,0,0],got:[],ammo:{pistola:0,mitra:0},weap:'pugni',hp:100,armor:0,pos:null,
  st:{cars:0,peds:0,fuga:0,miss:0,arr:0,osp:0,taxi:0,boom:0,km:0,time:0,feriti:0,morti:0,soccorsi:0,vig:0,salti:0,lampioni:0},set:{ctrl:'dir',mus:1,sfx:1,vib:1,radio:0,q:'hi',cycle:1,meteo:1},intro:0,done:0,lastVer:null,started:0,tod:18.2,jumps:[],mv:2,cmp:0};}
const OLDMAP=[0,1,3,5,7,8];
function loadSave(){try{const j=JSON.parse(localStorage.getItem(SKEY));if(j&&j.v===1){if(!j.mv){j.mi=(j.mi||[0,0,0]).map(v=>OLDMAP[Math.min(5,v|0)]);j.mv=2;}const d=defSave();return Object.assign(d,j,{st:Object.assign(d.st,j.st||{}),set:Object.assign(d.set,j.set||{}),ammo:Object.assign(d.ammo,j.ammo||{})});}}catch(e){}return defSave();}
function save(){if(!S)return;S.tod=ENV.tod;S.hp=Math.round(P.hp);S.armor=Math.round(P.armor);S.ammo=Object.assign({},P.ammo);S.weap=P.weap;S.set.radio=rad.st;
  if(MODE==='play'&&!P.dead&&P.ped){const f=focus();S.pos=[Math.round(f.x),Math.round(f.y)];}
  try{localStorage.setItem(SKEY,JSON.stringify(S));}catch(e){}}
/* ---------------- AVVIO ---------------- */
function resize(){DPR=Math.min(QDPR,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
  Z0=clamp(Math.min(W,H)/600,.48,1.15);if(Math.max(W,H)>1400)Z0=Math.max(Z0,Math.min(W,H)/760);
  const rs=DPR*Z0>=1.3?1.25:1;if(rs!==RS){RS=rs;clearChunks();}CKMAX=RS>1?26:34;joyReset();}
addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{try{if(AC){if(document.hidden)AC.suspend();else AC.resume();}}catch(e){}if(document.hidden){save();if(MODE==='play'&&!modalOpen)pauseModal();}else updCheck();});
addEventListener('pagehide',save);
function startPlay(){initAudio();$('title').hidden=true;$('hud').hidden=false;MODE='play';attract=null;
  for(let i=cars.length-1;i>=0;i--)removeCar(cars[i]);peds.length=0;
  vitaStart();const p=P.ped;p.inB=null;let pos=S.pos,ok=false;if(pos){const tx=Math.floor(pos[0]/T),ty=Math.floor(pos[1]/T);ok=inMap(tx,ty)&&!solidCar(tx,ty)&&map[ti(tx,ty)]!==TR&&map[ti(tx,ty)]!==BL&&map[ti(tx,ty)]!==WA;}
  if(ok){p.x=pos[0];p.y=pos[1];}else{const s=SITES.volpe;p.x=s.x+T*1.2;p.y=s.y+T*2.2;}
  P.hp=S.hp||100;P.armor=S.armor||0;P.ammo=Object.assign({pistola:0,mitra:0,fucile:0,granate:0,coltello:0,mazza:0,revolver:0,silenziata:0,micro:0,assalto:0,cecchino:0,doppietta:0},S.ammo);for(const k in P.ammo)P.ammo[k]|=0;ENV.tod=S.tod!=null?S.tod:18.2;P.weap=S.weap&&(S.weap==='pugni'||P.ammo[S.weap]>0)?S.weap:'pugni';
  cam.x=p.x;cam.y=p.y;ZOOM=Z0;rad.st=S.set.radio|0;S.started=1;
  hudMoney();hudStars();hudWeapon();updButtons();setObj('');
  if(!S.intro)introModal();else{const from=S.lastVer;if(from&&from!==GAME_VER)modalNews();}
  S.lastVer=GAME_VER;save();setTimeout(updCheck,2500);}
function boot(){S=loadSave();ENV.tod=S.tod!=null?S.tod:18.2;genWorld();P.ped=newPlayerPed(0,0);QDPR=S.set.q==='lo'?1.25:2;resize();
  if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!('ontouchstart' in window))desk(true);
  const s=SITES.volpe;cam.x=s.x;cam.y=s.y;ZOOM=Z0;P.ped.x=s.x;P.ped.y=s.y+T*2;
  // città che si muove dietro al titolo
  for(let k=0;k<60;k++){mgrT=0;update(.05);}
  $('tVer').textContent='Versione '+GAME_VER+' · partita salvata sul dispositivo';
  if(S.started){$('tPlay').textContent='Continua';$('tNew').hidden=false;}
  $('tPlay').onclick=startPlay;$('tHelp').onclick=()=>helpModal();
  $('tNew').onclick=()=>{openModal(`<h2>Nuova partita?</h2><p>Perdi soldi, lavori fatti e valigette della partita salvata.</p><div class="row"><button class="btn sec" id="nN" type="button">No</button><button class="btn red" id="nY" type="button">Sì, da capo</button></div>`);
    $('nN').onclick=closeModal;$('nY').onclick=()=>{const set=S.set;S=defSave();S.set=set;closeModal();startPlay();};};
  let last=performance.now(),ema=16,slow=0;
  function frame(t){const ft=t-last;last=t;const dt=Math.min(.05,ft/1000);lastRdt=modalOpen?0:dt;
    try{if(!modalOpen)update(dt);else if(MODE==='title')update(dt*.5);}catch(e){frameErr(e);}
    try{render();}catch(e){frameErr(e);}
    ema=ema*.95+ft*.05;if(ema>26&&QDPR>1){slow+=ft;if(slow>4000){QDPR=Math.max(1,QDPR-.5);resize();slow=0;}}else slow=0;
    requestAnimationFrame(frame);}
  requestAnimationFrame(frame);
  window.__G={mkPed,fakeJump:()=>{jumpCount++;},ENV,EMS,job,RAMPS,PROPS,OVL,solids,blds,injure,HELI:()=>HELI,IN,P,S:()=>S,cars,peds,SITES,CAMP,PT,WHO,startMission:i=>startMission(i),setWanted,clearWanted,MS:()=>MS,WL,taxi,X,update,render,TG,focus,enterCar,exitCar,startPlay,BR,mkCar,explode,removeCar,mode:()=>MODE,cam,pickups,briefing,CONTACTS,INTS,DOORS,curI:()=>curI,STOPS:()=>STOPS,BENCH:()=>BENCH,slots,crime,anyCopSees,intAt,map,tInt,los,goTo,findPath,FD,copSees,HELIo:()=>HELI,playerHidden,trees,VT,useItem,invAdd,shopModal2,homeModal,doAct,findAct,DIST,th,tv,taxiCall,gps:(x,y)=>gpsSet(x,y),GPSo:()=>GPS,ROADS,tRd,hireCrew,genInterior,UT,WEAP,collideInt,inI,shopFor,actsFor,deskUse,placeMisCar,reachPt,passField:(x,y)=>passField(x,y),bfs,STEP,get ISL(){return ISLPORT.y}};}


/* se qualcosa va storto in un fotogramma, il gioco continua: si rimette a posto la camera e chi ha coordinate non valide */
let errN=0;function frameErr(e){errN++;if(errN<5)console.error(e);
  if(!isFinite(cam.x)||!isFinite(cam.y)){const o=P.car||P.ped;if(o&&isFinite(o.x)&&isFinite(o.y)){cam.x=o.x;cam.y=o.y;}else{const s=SITES.volpe;cam.x=s.x;cam.y=s.y;}}
  if(P.ped&&(!isFinite(P.ped.x)||!isFinite(P.ped.y))){P.ped.x=cam.x;P.ped.y=cam.y;}
  for(const p of peds)if(!isFinite(p.x)||!isFinite(p.y)){p.x=cam.x;p.y=cam.y;p.vx=p.vy=0;}
  try{ctx.setTransform(1,0,0,1,0,0);}catch(_){}}
