/* ---------------- AMBIENTE VIVO ----------------
   Ombre delle nuvole che scorrono col vento, stormi in volo, piccioni nelle piazze che si alzano quando passi,
   farfalle di giorno e lucciole di notte in campagna, neve in montagna, fumo dai comignoli, foglie che cadono,
   schiuma e riflessi sull'acqua, onde di vento sui campi di grano. */
const AMB={birds:[],pig:[],bugs:[],flakes:[],birdT:8,pigT:0,bugT:0,leafT:0,smkT:0,snow:0};
const CLOUD=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),rg=mulberry(991);
  for(let k=0;k<16;k++){const x=70+rg()*116,y=70+rg()*116,r=38+rg()*52,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(20,24,34,.42)');gr.addColorStop(.6,'rgba(20,24,34,.22)');gr.addColorStop(1,'rgba(20,24,34,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}return c;})();
const WIND={x:22,y:9};
function dayK(){return Math.max(0,1-ENV.dark*1.4);}
/* ---------------- aggiornamento ---------------- */
function ambientUpd(dt){if(MODE==='title'&&!attract)return;const f=focus(),day=dayK(),ins=!!curI;
  // stormi che attraversano il cielo
  AMB.birdT-=dt;if(AMB.birdT<=0&&day>.3&&ENV.rain<.4&&!ins){AMB.birdT=rnd(14,30);const a=R()*TAU,n=rndi(5,10),sx=f.x-Math.cos(a)*900,sy=f.y-Math.sin(a)*700,sp=rnd(110,160);
    for(let k=0;k<n;k++){const row=Math.ceil(k/2),side=k%2?1:-1;AMB.birds.push({x:sx-Math.cos(a)*row*26+Math.cos(a+Math.PI/2)*side*row*20,y:sy-Math.sin(a)*row*26+Math.sin(a+Math.PI/2)*side*row*20,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,z:rnd(150,230),ph:R()*6,t:14});}}
  for(let i=AMB.birds.length-1;i>=0;i--){const b=AMB.birds[i];b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.ph+=dt*9;if(b.t<=0)AMB.birds.splice(i,1);}
  // piccioni nelle piazze
  AMB.pigT-=dt;if(AMB.pigT<=0){AMB.pigT=.5;if(day>.3&&!ins&&AMB.pig.length<14){for(let k=0;k<6;k++){const x=rnd(view.x0-150,view.x1+150),y=rnd(view.y0-150,view.y1+150);if(D2(x,y,f.x,f.y)<240*240)continue;
        const t=tile(Math.floor(x/T),Math.floor(y/T));if(t!==PZ&&!(t===SW&&R()<.15))continue;const n=rndi(2,5);for(let j=0;j<n;j++)AMB.pig.push({x:x+rnd(-26,26),y:y+rnd(-26,26),a:R()*TAU,st:0,t:rnd(0,3),z:0,vx:0,vy:0,col:pick(['#8b8f98','#9aa0a8','#6e727b','#b9b2a6'])});break;}}
    for(let i=AMB.pig.length-1;i>=0;i--){const p=AMB.pig[i];if(D2(p.x,p.y,f.x,f.y)>1400*1400)AMB.pig.splice(i,1);}}
  for(let i=AMB.pig.length-1;i>=0;i--){const p=AMB.pig[i];
    if(p.st===0){p.t-=dt;if(p.t<=0){p.t=rnd(.6,2.2);p.a+=rnd(-1.4,1.4);p.walk=rnd(.2,.7);}if(p.walk>0){p.walk-=dt;const nx=p.x+Math.cos(p.a)*22*dt,ny=p.y+Math.sin(p.a)*22*dt,t=tile(Math.floor(nx/T),Math.floor(ny/T));if(t===PZ||t===SW){p.x=nx;p.y=ny;}else p.a+=Math.PI;}
      let scared=false;const pd=P.car||P.ped;if(pd&&D2(pd.x,pd.y,p.x,p.y)<(P.car?130:70)**2)scared=true;
      if(!scared)for(const c of cars)if(cspd(c)>60&&D2(c.x,c.y,p.x,p.y)<90*90){scared=true;break;}
      if(scared){for(const q of AMB.pig)if(q.st===0&&D2(q.x,q.y,p.x,p.y)<90*90){q.st=1;const a=Math.atan2(q.y-(pd?pd.y:q.y-1),q.x-(pd?pd.x:q.x))+rnd(-.6,.6);q.vx=Math.cos(a)*rnd(150,220);q.vy=Math.sin(a)*rnd(150,220);q.a=a;q.t=2.6;}if(R()<.5)sfxPing&&0;}}
    else{p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z=Math.min(160,p.z+dt*90);if(p.t<=0)AMB.pig.splice(i,1);}}
  // farfalle di giorno, lucciole di notte, in campagna e nei parchi
  AMB.bugT-=dt;if(AMB.bugT<=0){AMB.bugT=.4;const night=ENV.dark>.55,want=ins||ENV.rain>.3?0:night?26:day>.6?10:0;
    for(let i=AMB.bugs.length-1;i>=0;i--){const b=AMB.bugs[i];if(b.night!==night||!inView(b.x,b.y,300))AMB.bugs.splice(i,1);}
    for(let k=0;k<4&&AMB.bugs.length<want;k++){const x=rnd(view.x0,view.x1),y=rnd(view.y0,view.y1),t=tile(Math.floor(x/T),Math.floor(y/T));if(t!==G&&t!==FL&&t!==TR&&t!==VN)continue;
      AMB.bugs.push({x,y,a:R()*TAU,night,ph:R()*6,col:night?null:pick(['#fff6e0','#ffd23f','#ff8fb3','#8fd3ff','#f4a14a'])});}}
  for(const b of AMB.bugs){b.a+=rnd(-3,3)*dt;const sp=b.night?14:38;b.x+=Math.cos(b.a)*sp*dt;b.y+=Math.sin(b.a)*sp*dt;b.ph+=dt*(b.night?2:16);}
  // neve: sui monti, sopra una certa quota
  const tx=Math.floor(f.x/T),ty=Math.floor(f.y/T);let snowy=0;if(inMap(tx,ty)&&!ins){const h=th[ti(tx,ty)];snowy=clamp((h-150)/80,0,1);if(tile(tx,ty)===NV||tile(tx+6,ty)===NV||tile(tx-6,ty)===NV)snowy=Math.max(snowy,.7);}
  AMB.snow+=(snowy*(S&&S.set&&S.set.meteo===0?0:1)-AMB.snow)*Math.min(1,dt*.6);
  // fumo dai comignoli (sera, mattino, montagna) e foglie che cadono
  AMB.smkT-=dt;if(AMB.smkT<=0&&!ins){AMB.smkT=.35;const cold=ENV.tod<9||ENV.tod>17||snowy>.2;if(cold)for(const b of visibleBlds()){if(b.st!=='house'||(b.id%3)!==0)continue;const cx=b.x0+(b.x1-b.x0)*.72,cy=b.y0+(b.y1-b.y0)*.3;if(!inView(cx,cy,40))continue;
        part({x:cx+rnd(-2,2),y:cy,vx:WIND.x*.6+rnd(-4,4),vy:-14+WIND.y*.3,life:rnd(2.2,3.4),t:0,ty:'hsmoke',s:4,g:9,dr:.25});}}
  AMB.leafT-=dt;if(AMB.leafT<=0&&!ins){AMB.leafT=rnd(.25,.6);const cx0=Math.floor(view.x0/CW),cy0=Math.floor(view.y0/CW),cx=cx0+rndi(0,Math.max(0,Math.floor((view.x1-view.x0)/CW))),cy=cy0+rndi(0,Math.max(0,Math.floor((view.y1-view.y0)/CW)));
    if(cx>=0&&cy>=0&&cx<CXN&&cy<CYN){const L=treeIdx[cy*CXN+cx];if(L&&L.length){const tr=trees[pick(L)];if(tr&&inView(tr.x,tr.y,20))part({x:tr.x+rnd(-tr.r,tr.r)*.6,y:tr.y+rnd(-tr.r,tr.r)*.6,vx:WIND.x+rnd(-10,10),vy:WIND.y+rnd(4,14),life:rnd(2.5,4),t:0,ty:'leaf',s:3,r:R()*6,col:pick(['#c98a2a','#8aa83a','#b5562a','#d6b24a','#6b8a2a']),dr:.3});}}}}
/* ---------------- disegno: suolo (sotto le persone) ---------------- */
function drawAmbientGround(){if(curI)return;const day=dayK(),x0=Math.max(0,Math.floor(view.x0/T)),x1=Math.min(MW-1,Math.floor(view.x1/T)),y0=Math.max(0,Math.floor(view.y0/T)),y1=Math.min(MH-1,Math.floor(view.y1/T));
  if((x1-x0)*(y1-y0)>1400)return;const g=ctx;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*MW+x,t=map[i],X=x*T,Y=y*T;
    if(t===WA&&!tRd[i]){
      // schiuma che va e viene lungo le rive
      for(let d=0;d<4;d++){const n=tile(x+D4[d][0],y+D4[d][1]);if(n===WA||n===BL&&false)continue;if(n===RD&&tBr[ti(x+D4[d][0],y+D4[d][1])]>=0)continue;
        const w=5+3*Math.sin(gt*1.6+x*.7+y*.9),a=.18+.14*Math.sin(gt*1.6+x*.7+y*.9+1);g.fillStyle=`rgba(235,248,255,${a})`;
        if(d===0)g.fillRect(X+T-w,Y,w,T);else if(d===2)g.fillRect(X,Y,w,T);else if(d===1)g.fillRect(X,Y+T-w,T,w);else g.fillRect(X,Y,T,w);}
      // riflessi del sole
      if(day>.2){const h=hsh(x,y,77);for(let k=0;k<2;k++){const s=Math.sin(gt*(1.3+h)+h*40+k*2.1);if(s>.86){const px=X+hsh(x,y,78+k)*T,py=Y+hsh(x,y,80+k)*T,r=(s-.86)*30;g.fillStyle=`rgba(255,255,240,${(s-.86)*6*day})`;g.fillRect(px-r,py-.8,r*2,1.6);g.fillRect(px-.8,py-r*.6,1.6,r*1.2);}}}}
    else if(t===FL){const a=.075*Math.max(0,Math.sin((X+Y*.45)/170-gt*1.5));if(a>.005){g.fillStyle=`rgba(255,248,205,${a})`;g.fillRect(X,Y,T,T);}}}
  // piccioni a terra (in volo vengono disegnati sopra)
  for(const p of AMB.pig){if(p.st!==0||!inView(p.x,p.y,20))continue;g.save();g.translate(p.x,p.y);g.rotate(p.a);const bob=p.walk>0?Math.sin(gt*20)*1.2:0;
    g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(1,2,5,3,0,0,TAU);g.fill();g.fillStyle=p.col;g.beginPath();g.ellipse(0,0,5,3.2,0,0,TAU);g.fill();g.fillStyle='#5d636b';g.beginPath();g.arc(4.5+bob,0,2,0,TAU);g.fill();g.fillStyle='#4a8a6a';g.fillRect(2.5,-1,1.5,2);g.restore();}}
/* ---------------- disegno: cielo (sopra tutto) ---------------- */
function drawAmbientTop(){const day=dayK(),g=ctx;
  if(!curI){
    // ombre delle nuvole
    const ca=.9*day*(1-ENV.rain*.6);if(ca>.03&&S&&S.set&&S.set.q!=='lo'){const C=1700,ox=gt*WIND.x,oy=gt*WIND.y;const cx0=Math.floor((view.x0-ox-1400)/C),cx1=Math.floor((view.x1-ox+200)/C),cy0=Math.floor((view.y0-oy-1400)/C),cy1=Math.floor((view.y1-oy+200)/C);
      g.globalAlpha=ca;for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++){if(hsh(cx,cy,41)>.5)continue;const s=900+hsh(cx,cy,42)*900,x=cx*C+hsh(cx,cy,43)*C*.5+ox,y=cy*C+hsh(cx,cy,44)*C*.5+oy;
        if(x+s<view.x0||y+s<view.y0||x>view.x1||y>view.y1)continue;g.drawImage(CLOUD,x,y,s,s*.8);}g.globalAlpha=1;}
    // piccioni e stormi in volo, con l'ombra a terra
    for(const p of AMB.pig){if(p.st!==1||!inView(p.x,p.y,60))continue;const fl=Math.sin(gt*30)*3,sc=1+p.z/200;g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(p.x+p.z*.3,p.y+p.z*.4,4,2.5,0,0,TAU);g.fill();
      g.save();g.translate(p.x,p.y-p.z*.1);g.rotate(p.a);g.scale(sc,sc);g.fillStyle=p.col;g.beginPath();g.ellipse(0,0,5,3,0,0,TAU);g.fill();g.beginPath();g.moveTo(-1,0);g.lineTo(-3,-7-fl);g.lineTo(2,-1);g.moveTo(-1,0);g.lineTo(-3,7+fl);g.lineTo(2,1);g.fill();g.restore();}
    for(const b of AMB.birds){if(!inView(b.x,b.y,80))continue;const fl=Math.sin(b.ph)*4;g.fillStyle=`rgba(0,0,0,${.12*day})`;g.beginPath();g.ellipse(b.x+b.z*.3,b.y+b.z*.4,5,2,0,0,TAU);g.fill();
      g.save();g.translate(b.x,b.y-b.z*.1);g.rotate(Math.atan2(b.vy,b.vx));g.strokeStyle='#2b2d33';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(-6,-8-fl);g.quadraticCurveTo(-1,-3,2,0);g.quadraticCurveTo(-1,3,-6,8+fl);g.stroke();g.lineCap='butt';g.restore();}
    // farfalle e lucciole
    for(const b of AMB.bugs){if(!inView(b.x,b.y,20))continue;if(b.night){const a=.5+.5*Math.sin(b.ph);if(a<.15)continue;g.globalCompositeOperation='lighter';g.globalAlpha=a*Math.min(1,ENV.dark*1.4);g.drawImage(GLOW.gold,b.x-7,b.y-7,14,14);g.fillStyle='#fffbd0';g.fillRect(b.x-1,b.y-1,2,2);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
      else{const w=Math.abs(Math.sin(b.ph))*4+1;g.fillStyle=b.col;g.save();g.translate(b.x,b.y);g.rotate(b.a);g.beginPath();g.ellipse(0,-w*.6,2.6,w*.6,0,0,TAU);g.ellipse(0,w*.6,2.6,w*.6,0,0,TAU);g.fill();g.fillStyle='#2b2b2b';g.fillRect(-2,-.6,4,1.2);g.restore();}}}
  // luci rosse lampeggianti sui palazzi alti (di notte o col brutto tempo)
  if(!curI&&(ENV.dark>.25||ENV.rain>.4)&&(gt*1.2%1)<.55){g.globalCompositeOperation='lighter';g.globalAlpha=.85;for(const b of visibleBlds()){if(b.h<110||b.round)continue;const s=CAMH/(CAMH-b.h);
      for(const[px,py]of[[b.x0+6,b.y0+6],[b.x1-6,b.y1-6]]){const x=cam.x+(px-cam.x)*s,y=cam.y+(py-cam.y)*s;g.drawImage(GLOW.red,x-9,y-9,18,18);g.fillStyle='#ffd0d0';g.fillRect(x-1.2,y-1.2,2.4,2.4);}}
    g.globalAlpha=1;g.globalCompositeOperation='source-over';}
  // neve (in coordinate dello schermo)
  if(AMB.snow>.03&&!curI){ctx.setTransform(DPR,0,0,DPR,0,0);const n=Math.floor(160*AMB.snow);while(AMB.flakes.length<160)AMB.flakes.push({x:Math.random(),y:Math.random(),v:rnd(.04,.12),s:rnd(1,2.6),p:R()*6});
    g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<n;i++){const d=AMB.flakes[i];d.y+=d.v*lastRdt;d.x+=(Math.sin(gt+d.p)*.02+.01)*lastRdt;if(d.y>1){d.y-=1;d.x=Math.random();}if(d.x>1)d.x-=1;g.fillRect(d.x*W,d.y*H,d.s,d.s);}
    g.fillStyle=`rgba(225,235,250,${.08*AMB.snow})`;g.fillRect(0,0,W,H);setView(true);}}
