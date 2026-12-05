/* ---------------- ACQUA E CIELO: nuoto, barche, elicotteri, aerei, paracadute ---------------- */
Object.assign(CT,{
  gommone:{n:'Gommone',l:44,w:22,top:300,acc:220,hp:60,m:.7,grip:2.4,turn:2.7,boat:1,seats:4,cols:['#5d636b','#e8742a','#2b2b2b']},
  motoscafo:{n:'Motoscafo',l:62,w:24,top:540,acc:340,hp:90,m:1,grip:2.2,turn:2.4,boat:1,seats:4,cols:['#f4f6f8','#d6453a','#2f7fbf','#141418']},
  acquascooter:{n:'Moto d’acqua',l:30,w:13,top:470,acc:430,hp:40,m:.4,grip:2.8,turn:3.6,boat:1,seats:2,cols:['#f2c230','#2f7fbf','#e94e3c','#5ee38a']},
  vela:{n:'Barca a vela',l:70,w:24,top:250,acc:110,hp:120,m:1.6,grip:1.8,turn:1.9,boat:1,seats:6,cols:['#f4f1ea','#2f4f7f','#8a1a2a']},
  yacht:{n:'Yacht',l:132,w:40,top:290,acc:95,hp:420,m:4,grip:1.6,turn:1.35,boat:1,seats:10,cols:['#f4f6f8','#e8e4da']},
  elicottero:{n:'Elicottero',l:66,w:22,top:520,acc:300,hp:160,m:1.8,grip:4,turn:2,fly:'heli',seats:4,cols:['#d6453a','#2f4f7f','#f2c230','#1d1d22','#f4f6f8']},
  aereo:{n:'Aereo da turismo',l:70,w:84,top:880,acc:230,hp:170,m:1.8,grip:4,turn:1.25,fly:'plane',seats:4,cols:['#f4f6f8','#d6453a','#2f7fbf','#f2c230']}});
let BOATW=false,SWIMOK=false;
/* ---------------- volo ---------------- */
function flyInput(c,dt){const k=IN.keys,key=k.up||k.down||k.left||k.right;c.down=!!(k.hb||IN.A||IN.D);
  if(c.t.fly==='heli'){let ix=0,iy=0;if(key){ix=(k.right?1:0)-(k.left?1:0);iy=(k.down?1:0)-(k.up?1:0);const l=Math.hypot(ix,iy);if(l){ix/=l;iy/=l;}}else if(IN.jm>.15){ix=IN.jx;iy=IN.jy;const l=Math.min(1,Math.hypot(ix,iy)*1.15);const L=Math.hypot(ix,iy)||1;ix=ix/L*l;iy=iy/L*l;}
    c.ix=ix;c.iy=iy;c.thr=Math.hypot(ix,iy);return;}
  if(key){c.steer=(k.right?1:0)-(k.left?1:0);c.thr=(k.up?1:0)-(k.down?.8:0);}
  else if(IN.jm>.15){const tgt=Math.atan2(IN.jy,IN.jx),d=angDiff(tgt,c.a);c.steer=clamp(d*2,-1,1);c.thr=Math.min(1,IN.jm*1.2);}else{c.steer=0;c.thr=c.z>5?.55:0;}}
function airCrash(c){if(c.dead)return;c.z=0;c.vz=0;explode(c);shakeCam(18);if(c.drv==='P'){toast('Schianto!',1600);}}
function landOK(x,y){const t=tile(Math.floor(x/T),Math.floor(y/T));return!(t===BL||t===WA&&!tRd[ti(Math.floor(x/T),Math.floor(y/T))]||t===TR||t===PO);}
function flyStep(c,dt){const t=c.t,P0=c.drv==='P';if(!(c.ix===c.ix&&c.ix!=null))c.ix=0;if(!(c.iy===c.iy&&c.iy!=null))c.iy=0;if(!isFinite(c.thr))c.thr=0;c.rot=(c.rot||0)+dt*(c.z>1||c.thr>.05?34:c.rot%TAU>.2?6:0);c.z=c.z||0;c.vz=c.vz||0;
  if(c.dead){if(c.z>0){c.z=Math.max(0,c.z-240*dt);}c.vx*=Math.exp(-2*dt);c.vy*=Math.exp(-2*dt);c.x+=c.vx*dt;c.y+=c.vy*dt;return;}
  if(!c.drv){if(c.z>0){c.vz-=420*dt;c.z+=c.vz*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.z<=0){c.z=0;airCrash(c);}return;}c.vx*=Math.exp(-4*dt);c.vy*=Math.exp(-4*dt);c.x+=c.vx*dt;c.y+=c.vy*dt;carWorld(c);return;}
  if(t.fly==='heli'){const air=c.z>2,tz=c.down?0:(c.thr>.05||air?(c.tzH||260):0);c.z+=clamp(tz-c.z,-140*dt,(c.z<40?90:150)*dt);
    const k=Math.min(1,dt*(air?1.2:0));c.vx+=(c.ix*t.top-c.vx)*k;c.vy+=(c.iy*t.top-c.vy)*k;if(!air){c.vx*=Math.exp(-6*dt);c.vy*=Math.exp(-6*dt);}
    const sp=Math.hypot(c.vx,c.vy);if(sp>20)c.a+=angDiff(Math.atan2(c.vy,c.vx),c.a)*Math.min(1,dt*2.4);c.x+=c.vx*dt;c.y+=c.vy*dt;c.vf=sp;
    if(c.z<55){AIR=true;const r=circleWorld(c.x,c.y,c.t.w/2);AIR=false;if(r){c.x+=r.dx;c.y+=r.dy;const vn=c.vx*r.nx+c.vy*r.ny;if(vn<-200){carDamage(c,-vn*.1,'P');}if(vn<0){c.vx-=r.nx*vn*1.4;c.vy-=r.ny*vn*1.4;}}}
    if(c.z<=0&&c.down&&!landOK(c.x,c.y)){c.z=Math.min(30,c.z+30*dt);if(tile(Math.floor(c.x/T),Math.floor(c.y/T))===WA&&P0&&!c.wwarn){c.wwarn=gt;toast('Non si atterra in acqua: spostati sulla terra',1800);}}
    if(c.z<=0){c.z=0;}return;}
  // aereo
  const ca=Math.cos(c.a),sa=Math.sin(c.a);let vf=c.vx*ca+c.vy*sa;const air=c.z>1;
  vf+=(c.thr>0?t.acc*c.thr:c.thr*360)*dt-vf*(air?.06:.22)*dt;if(air&&c.down&&vf>300)vf+=(300-vf)*Math.min(1,dt*1.1);if(!air&&c.thr<=0)vf-=Math.sign(vf)*Math.min(Math.abs(vf),90*dt);vf=clamp(vf,-60,t.top);
  const tr=air?t.turn:t.turn*Math.min(1,Math.abs(vf)/120)*.8;c.a+=c.steer*tr*dt;
  if(!air){if(vf>330&&!c.down){c.z=3;c.vz=70;}else{const tx=Math.floor(c.x/T),ty=Math.floor(c.y/T);if(tile(tx,ty)===WA&&!tRd[ti(tx,ty)]){sinkCar(c);return;}}}
  else{let tz=c.down?0:vf>300?430:vf>230?c.z:0;if(vf<200)tz=0;c.vz+=(clamp((tz-c.z)*.8,-180,140)-c.vz)*Math.min(1,dt*1.5);c.z+=c.vz*dt;
    if(c.z<70){const tl=tile(Math.floor(c.x/T),Math.floor(c.y/T));if(tl===BL&&c.z<40){airCrash(c);return;}}
    if(c.z<=0){c.z=0;c.vz=0;if(vf>470||!landOK(c.x,c.y)){airCrash(c);return;}if(P0)toast('Atterrato',1200);}}
  c.vx=Math.cos(c.a)*vf;c.vy=Math.sin(c.a)*vf;c.x+=c.vx*dt;c.y+=c.vy*dt;c.vf=vf;if(!air&&c.z===0){carWorld(c);}
  if(c.x<0||c.y<0||c.x>MW*T||c.y>MH*T){c.x=clamp(c.x,10,MW*T-10);c.y=clamp(c.y,10,MH*T-10);c.a+=Math.PI;}}
/* ---------------- disegno ---------------- */
function drawBoat(g,type,t,col,wreck){const hl=t.l/2,hw=t.w/2;
  if(type==='gommone'){g.fillStyle=wreck?'#2b2724':col;rr(g,-hl,-hw,t.l,t.w,hw);g.fill();g.fillStyle='#3a3d44';rr(g,-hl+5,-hw+5,t.l-12,t.w-10,hw-5);g.fill();g.fillStyle='#1a1a1a';g.fillRect(-hl-3,-4,7,8);g.fillStyle='#c9ced4';g.fillRect(-2,-hw+6,8,t.w-12);return;}
  g.fillStyle=wreck?'#2b2724':col;g.beginPath();g.moveTo(hl,0);g.quadraticCurveTo(hl*.55,-hw,-hl*.2,-hw);g.lineTo(-hl,-hw*.85);g.lineTo(-hl,hw*.85);g.lineTo(-hl*.2,hw);g.quadraticCurveTo(hl*.55,hw,hl,0);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.3;g.stroke();if(wreck)return;
  if(type==='motoscafo'){g.fillStyle='#2f7fbf';g.fillRect(-hl*.8,-hw*.9,hl*1.3,2.5);g.fillRect(-hl*.8,hw*.9-2.5,hl*1.3,2.5);g.fillStyle='rgba(30,45,60,.85)';g.beginPath();g.moveTo(hl*.25,-hw*.7);g.lineTo(hl*.4,0);g.lineTo(hl*.25,hw*.7);g.lineTo(hl*.1,hw*.7);g.lineTo(hl*.1,-hw*.7);g.fill();
    g.fillStyle='#e8d5b0';g.fillRect(-hl*.6,-hw*.6,hl*.6,hw*1.2);g.fillStyle='#1a1a1a';g.fillRect(-hl-4,-4,6,8);}
  else if(type==='acquascooter'){g.fillStyle='#1a1a1a';g.fillRect(-hl*.5,-3,hl*.9,6);g.fillStyle='#c9ced4';g.fillRect(hl*.35,-hw*.7,3,hw*1.4);}
  else if(type==='vela'){g.fillStyle='#b58e62';g.fillRect(-hl*.8,-hw*.7,hl*1.4,hw*1.4);g.strokeStyle='#5d636b';g.lineWidth=2;g.beginPath();g.moveTo(hl*.2,0);g.lineTo(-hl*.75,0);g.stroke();
    g.fillStyle='rgba(250,250,245,.95)';g.beginPath();g.moveTo(hl*.2,0);g.quadraticCurveTo(-hl*.25,-hw*1.9,-hl*.75,-1);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.25)';g.stroke();g.fillStyle='#1a1a1a';g.beginPath();g.arc(hl*.2,0,2.5,0,TAU);g.fill();}
  else if(type==='yacht'){g.fillStyle='#b58e62';g.fillRect(-hl*.9,-hw*.7,hl*.6,hw*1.4);g.fillStyle='#e8e4da';rr(g,-hl*.3,-hw*.6,hl*.9,hw*1.2,6);g.fill();g.fillStyle='rgba(30,45,60,.85)';g.fillRect(hl*.4,-hw*.5,6,hw);for(let k=0;k<4;k++)g.fillRect(-hl*.2+k*14,-hw*.62,8,3),g.fillRect(-hl*.2+k*14,hw*.62-3,8,3);
    g.fillStyle='#d9dde2';rr(g,-hl*.1,-hw*.35,hl*.45,hw*.7,4);g.fill();g.fillStyle='#4cc3dc';g.fillRect(-hl*.85,-hw*.4,14,hw*.8);}}
function drawAir(g,type,t,col,wreck){const c=wreck?'#2b2724':col;
  if(t.fly==='heli'){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-14,-13,30,3);g.fillRect(-14,10,30,3);g.fillStyle=c;g.beginPath();g.ellipse(6,0,18,11,0,0,TAU);g.fill();g.fillRect(-34,-2.5,36,5);g.fillRect(-36,-8,5,16);
    g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.2;g.beginPath();g.ellipse(6,0,18,11,0,0,TAU);g.stroke();if(!wreck){g.fillStyle='rgba(30,45,60,.85)';g.beginPath();g.ellipse(14,0,9,8.5,0,-1.3,1.3);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-4,-9,12,3);}return;}
  g.fillStyle='rgba(0,0,0,.2)';g.fillRect(-4,-40,16,80);g.fillStyle=c;rr(g,-4,-42,15,84,4);g.fill();g.beginPath();g.ellipse(4,0,35,6.5,0,0,TAU);g.fill();g.fillRect(-35,-15,8,30);
  g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.2;g.strokeRect(-4,-42,15,84);if(!wreck){g.fillStyle='#d6453a';g.fillRect(-2,-42,11,5);g.fillRect(-2,37,11,5);g.fillStyle='rgba(30,45,60,.85)';g.beginPath();g.ellipse(16,0,7,4.5,0,0,TAU);g.fill();g.fillStyle='#5d636b';g.fillRect(36,-1.5,4,3);}}
function drawRotor(c){if(!c.t.fly||c.dead)return;const z=c.z||0,sc=1+z/320;ctx.save();ctx.translate(c.x,c.y-z*.15);ctx.rotate(c.a);ctx.scale(sc,sc);
  if(c.t.fly==='heli'){const a=c.rot||0;ctx.fillStyle='rgba(40,40,46,.55)';for(let k=0;k<2;k++){ctx.save();ctx.translate(6,0);ctx.rotate(a+k*Math.PI/2);ctx.fillRect(-46,-2.2,92,4.4);ctx.restore();}if((c.rot||0)%TAU>.01&&(c.z>1||c.thr>.05)){ctx.strokeStyle='rgba(200,200,210,.18)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(6,0,46,0,TAU);ctx.stroke();}
    ctx.fillStyle='#1a1a1a';ctx.beginPath();ctx.arc(6,0,3.5,0,TAU);ctx.fill();ctx.save();ctx.translate(-36,0);ctx.rotate(a*1.7);ctx.fillRect(-1,-8,2,16);ctx.restore();}
  else{const a=c.rot||0;ctx.fillStyle='rgba(40,40,46,.6)';ctx.save();ctx.translate(39,0);ctx.scale(.35,1);ctx.rotate(a);ctx.fillRect(-2,-11,4,22);ctx.restore();}
  ctx.restore();}
/* ---------------- nuoto e paracadute ---------------- */
function swimUpd(dt){const p=P.ped;if(P.car||!p)return;const tx=Math.floor(p.x/T),ty=Math.floor(p.y/T),w=tile(tx,ty)===WA&&!tRd[ti(tx,ty)];
  if(w&&!p.swim){p.swim=1;sfxSplash(p.x,p.y);toast('Stai nuotando: occhio all’energia',1500);}else if(!w&&p.swim){p.swim=0;}
  if(p.swim){S.need.e=Math.max(0,S.need.e-dt*1.4);if(S.need.e<=0){P.hp-=dt*6;if(P.hp<=0&&!P.dead)wasted('Sei annegato');}if(p.moving&&R()<dt*6)part({x:p.x-Math.cos(p.a)*8,y:p.y-Math.sin(p.a)*8,vx:0,vy:0,life:.8,t:0,ty:'water',s:4,dr:0});}
  if(VT.chute){VT.chute.t-=dt;if(VT.chute.t<=0){VT.chute=null;toast('Atterrato col paracadute',1300);}}}
function drawSwimmer(p){const g=ctx;g.save();g.translate(p.x,p.y);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,11+Math.sin(gt*4)*1.5,0,TAU);g.stroke();g.rotate(p.a);const s=Math.sin(gt*7)*(p.moving?1:.2);
  g.fillStyle=p.skin;g.beginPath();g.arc(4+s*6,-8,2.8,0,TAU);g.arc(4-s*6,8,2.8,0,TAU);g.fill();g.fillStyle=p.shirt;g.globalAlpha=.55;g.beginPath();g.ellipse(-3,0,6,7,0,0,TAU);g.fill();g.globalAlpha=1;g.fillStyle=p.skin;g.beginPath();g.arc(2,0,4.8,0,TAU);g.fill();g.fillStyle=p.hair;g.beginPath();g.arc(1.5,0,5,Math.PI*.55,Math.PI*1.45);g.fill();g.restore();}
function drawChute(p){const g=ctx,k=VT.chute.t/2.6,h=60+k*200,[x,y]=[p.x,p.y-h*.15],s=1+h/400;g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.arc(10,14,20,0,TAU);g.fill();
  for(let i=0;i<6;i++){g.fillStyle=i%2?'#ff7a1a':'#f4f1ea';g.beginPath();g.moveTo(0,0);g.arc(0,0,22,i*TAU/6,(i+1)*TAU/6);g.closePath();g.fill();}g.strokeStyle='rgba(0,0,0,.4)';g.beginPath();g.arc(0,0,22,0,TAU);g.stroke();g.restore();}
/* ---------------- ormeggi, piste e piazzole ---------------- */
function boatSlots(cx,cy,r,n,types){const rg=mulberry(cx*7+cy),got=[];for(let k=0;k<400&&got.length<n;k++){const x=Math.round(cx+(rg()-.5)*2*r),y=Math.round(cy+(rg()-.5)*2*r);if(!inMap(x,y)||map[ti(x,y)]!==WA||tRd[ti(x,y)])continue;
    let shore=false,deep=0;for(const d of D4){const t=tile(x+d[0],y+d[1]);if(t!==WA)shore=true;else deep++;}if(!shore||deep<2)continue;if(got.some(q=>Math.abs(q[0]-x)+Math.abs(q[1]-y)<3))continue;got.push([x,y]);
    let a=0;for(let d=0;d<4;d++)if(tile(x+D4[d][0],y+D4[d][1])===WA&&tile(x-D4[d][0],y-D4[d][1])!==WA)a=d*Math.PI/2;slots.push({x:(x+.5)*T,y:(y+.5)*T,a,st:1,always:1,car:null,types,boat:1});}}
function airSlot(x,y,a,types){slots.push({x:x*T,y:y*T,a,st:1,always:1,fixA:1,car:null,types});}
function genVehicles(){
  boatSlots(142,160,30,6,['motoscafo','vela','yacht','gommone']);boatSlots(2,50,30,5,['gommone','motoscafo','acquascooter']);boatSlots(333,365,10,4,['gommone','vela','acquascooter']);
  boatSlots(247,ISLPORT.y+3,10,5,['motoscafo','yacht','acquascooter','vela']);boatSlots(110,612,16,4,['acquascooter','gommone','motoscafo']);boatSlots(403,199,6,2,['gommone']);boatSlots(20,404,14,2,['gommone']);
  const A=APT[0];if(A){airSlot((A.x0+A.x1)/2/T,A.y0/T+3,Math.PI/2,['aereo']);airSlot(A.x0/T-3,A.y0/T+6,0,['elicottero']);airSlot(A.x0/T-3,A.y0/T+10,0,['elicottero']);}
  const B=APT.find(q=>q.isl);if(B){airSlot(B.x0/T+2,(B.y0+B.y1)/2/T,0,['aereo']);airSlot(B.x0/T+8,B.y1/T+2,0,['elicottero']);}
  for(const[x,y]of[[136,602],[452,184],[384,140],[262,128]]){const s=nearRoadSpot(x,y,2,2,8,true);if(s){fillR(s.x,s.y,s.x+2,s.y+2,PZ);airSlot(s.x+1,s.y+1,0,['elicottero']);}}}
