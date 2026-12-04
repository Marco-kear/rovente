/* ---------------- ANIMALI: mucche al pascolo, pecore in montagna, gabbiani sulla costa, anatre sul lago ---------------- */
const ANIM=[];let animT=0;
function animalsUpd(dt){const f=focus();animT-=dt;
  if(animT<=0){animT=.6;for(let i=ANIM.length-1;i>=0;i--)if(D2(ANIM[i].x,ANIM[i].y,f.x,f.y)>1400*1400)ANIM.splice(i,1);
    if(ANIM.length<18){const a=R()*TAU,r=rnd(350,950),x=f.x+Math.cos(a)*r,y=f.y+Math.sin(a)*r,tx=Math.floor(x/T),ty=Math.floor(y/T);if(inMap(tx,ty)){const t=map[ti(tx,ty)],v=tv[ti(tx,ty)];
      let k=null;if(t===G&&v===2)k='cow';else if(t===G&&v===1)k='sheep';else if((t===SD||t===DK||t===WA&&(ty>=226||tx<8))&&R()<.6)k='gull';else if(t===WA&&distAt(x,y)===D_BOSCO)k='duck';
      if(k){const n=k==='cow'?rndi(2,4):k==='sheep'?rndi(3,6):k==='duck'?rndi(2,4):rndi(1,3);for(let q=0;q<n;q++)ANIM.push({k,x:x+rnd(-50,50),y:y+rnd(-50,50),a:R()*TAU,sp:0,t:rnd(1,5),ph:R()*6,hx:x,hy:y,down:0,col:k==='cow'?pick(['#f4f1ea','#5a3a2a','#2b2b2b']):k==='sheep'?pick(['#f2efe6','#e8e2d0','#3a3330']):null});}}}}
  for(const n of ANIM){n.ph+=dt*(n.sp>40?14:5);if(n.down>0){n.down-=dt;continue;}
    const danger=(P.car&&D2(P.car.x,P.car.y,n.x,n.y)<140*140&&cspd(P.car)>40)||(!P.car&&P.ped&&D2(P.ped.x,P.ped.y,n.x,n.y)<(n.k==='gull'?90:60)**2);
    if(n.k==='gull'){if(danger||n.fly){n.fly=(n.fly||0)>0?n.fly-dt:6;n.a+=Math.sin(gt+n.ph)*dt;n.sp=150;}else{n.sp=0;n.t-=dt;if(n.t<=0){n.t=rnd(2,6);n.fly=rnd(3,8);}}n.x+=Math.cos(n.a)*n.sp*dt;n.y+=Math.sin(n.a)*n.sp*dt;continue;}
    n.t-=dt;if(danger){const ox=P.car?P.car.x:P.ped.x,oy=P.car?P.car.y:P.ped.y;n.a=Math.atan2(n.y-oy,n.x-ox)+rnd(-.3,.3);n.sp=n.k==='cow'?95:n.k==='duck'?60:120;n.t=1.5;}
    else if(n.t<=0){n.t=rnd(2,7);n.sp=R()<.55?0:n.k==='cow'?18:n.k==='duck'?22:30;n.a=D2(n.x,n.y,n.hx,n.hy)>220*220?Math.atan2(n.hy-n.y,n.hx-n.x):n.a+rnd(-1.2,1.2);}
    const nx=n.x+Math.cos(n.a)*n.sp*dt,ny=n.y+Math.sin(n.a)*n.sp*dt,tt=tile(Math.floor(nx/T),Math.floor(ny/T)),ok=n.k==='duck'?tt===WA:!(tt===WA||tt===BL||tt===RD&&!danger);
    if(ok){n.x=nx;n.y=ny;}else{n.a+=Math.PI*.7;n.t=.5;}
    for(const c of cars){if(cspd(c)<60||c.z>0)continue;const d2=D2(c.x,c.y,n.x,n.y);if(d2<(c.t.l/2+10)**2){n.down=2.5;n.x+=c.vx*.08;n.y+=c.vy*.08;c.vx*=.85;c.vy*=.85;sfxThump(n.x,n.y);break;}}}}
function drawAnimals(fly){for(const n of ANIM){if((n.k==='gull')!==fly||!inView(n.x,n.y,40))continue;const g=ctx;g.save();g.translate(n.x,n.y);g.rotate(n.a);
  if(n.down>0)g.rotate(Math.PI/2);
  if(n.k==='cow'){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(4,5,22,12,0,0,TAU);g.fill();g.fillStyle=n.col;g.beginPath();g.ellipse(0,0,20,11,0,0,TAU);g.fill();
    g.fillStyle=n.col==='#f4f1ea'?'#2b2b2b':'#f4f1ea';g.beginPath();g.ellipse(-6,-3,6,4,.4,0,TAU);g.ellipse(6,4,5,3,-.3,0,TAU);g.fill();g.fillStyle=n.col;g.beginPath();g.ellipse(22,0,7,6,0,0,TAU);g.fill();
    g.fillStyle='#e9a0a0';g.beginPath();g.ellipse(27,0,3,4,0,0,TAU);g.fill();g.fillStyle='#d9cdb8';g.fillRect(19,-8,3,4);g.fillRect(19,4,3,4);g.strokeStyle='#2b2b2b';g.lineWidth=2;g.beginPath();g.moveTo(-20,0);g.lineTo(-25,Math.sin(n.ph)*3);g.stroke();}
  else if(n.k==='sheep'){g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.arc(3,4,11,0,TAU);g.fill();g.fillStyle=n.col;for(let k=0;k<7;k++){g.beginPath();g.arc(Math.cos(k)*5-2,Math.sin(k)*5,5.5,0,TAU);g.fill();}g.fillStyle='#2b2520';g.beginPath();g.ellipse(9,0,4.5,3.5,0,0,TAU);g.fill();}
  else if(n.k==='duck'){g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.2;g.beginPath();g.arc(0,0,10+Math.sin(gt*3+n.ph)*2,0,TAU);g.stroke();g.fillStyle='#8a6a49';g.beginPath();g.ellipse(0,0,7,4.5,0,0,TAU);g.fill();g.fillStyle='#2f7a3a';g.beginPath();g.arc(6,0,3,0,TAU);g.fill();g.fillStyle='#f2a640';g.fillRect(8,-1,3,2);}
  else{const s=n.sp>0?1.2:1,fl=n.sp>0?Math.sin(n.ph)*.6:0;g.fillStyle='rgba(0,0,0,.15)';if(n.sp>0){g.beginPath();g.ellipse(30,40,8,3,0,0,TAU);g.fill();}g.scale(s,s);g.fillStyle='#f4f4f4';g.beginPath();g.ellipse(0,0,6,2.5,0,0,TAU);g.fill();
    g.fillStyle='#b9c0c6';g.beginPath();g.moveTo(-1,0);g.lineTo(-4,-10*Math.cos(fl));g.lineTo(2,-1);g.moveTo(-1,0);g.lineTo(-4,10*Math.cos(fl));g.lineTo(2,1);g.fill();g.fillStyle='#f2c230';g.fillRect(5.5,-.6,2.5,1.2);}
  g.restore();}}
