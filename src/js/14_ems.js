/* ---------------- FERITI, SANGUE, AMBULANZE, CARRI FUNEBRI, POMPIERI ---------------- */
let blood=[];
function bleed(x,y,max){const rg=mulberry((x*7+y*13)|0);blood.push({x,y,r:2,max,a:.9,t:gt,o:[0,1,2].map(()=>[(rg()-.5)*max*.7,(rg()-.5)*max*.5,.5+rg()*.5])});if(blood.length>60)blood.shift();}
function bloodUpd(dt){for(const b of blood){if(b.r<b.max)b.r=Math.min(b.max,b.r+dt*b.max/7);if(gt-b.t>150)b.a-=dt*.03;}if(blood.length&&blood[0].a<=0)blood=blood.filter(b=>b.a>0);}
function drawBlood(){for(const b of blood){if(!inView(b.x,b.y,50))continue;ctx.fillStyle=`rgba(110,6,12,${b.a})`;ctx.beginPath();ctx.ellipse(b.x,b.y,b.r,b.r*.72,.3,0,TAU);ctx.fill();
  for(const o of b.o){ctx.beginPath();ctx.ellipse(b.x+o[0]*b.r/b.max,b.y+o[1]*b.r/b.max,b.r*o[2]*.6,b.r*o[2]*.45,0,0,TAU);ctx.fill();}
  ctx.fillStyle=`rgba(200,60,60,${b.a*.25})`;ctx.beginPath();ctx.ellipse(b.x-b.r*.25,b.y-b.r*.2,b.r*.35,b.r*.2,.3,0,TAU);ctx.fill();}}
const isDown=p=>p.st==='down'||p.st==='hurt'||p.st==='dead';
/* sev: 0 svenuto (si rialza), 1 ferito (sanguina, serve l'ambulanza), 2 morto (serve il carro funebre) */
function injure(p,sev,vx,vy,src){if(p.kind==='fare'&&taxi.ped===p)taxiLost('Il cliente è scappato');
  if(p.st==='dead')return;if(p.st==='hurt'&&sev<2)sev=2;
  if(sev===0){if(p.st==='hurt')return;knock(p,vx,vy);return;}
  const was=p.st;p.st=sev===1?'hurt':'dead';p.t=0;p.vx=vx;p.vy=vy;p.a=Math.atan2(vy,vx)+Math.PI;p.lt=gt;p.bp=false;p.moving=false;p.aim=false;
  for(let k=0;k<7;k++){const a=Math.atan2(vy,vx)+rnd(-.8,.8),v=rnd(40,160);part({x:p.x,y:p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.2,.45),t:0,ty:'blood',s:rnd(1.5,3),dr:6});}
  sfxThump(p.x,p.y);if(src==='P'){S.st[sev===2?'morti':'feriti']=(S.st[sev===2?'morti':'feriti']||0)+1;}
  if(p.ems&&p.ems.kind==='amb'&&sev===2)p.ems.swap=true;
  if(was!=='hurt'&&p.kind==='cop'&&p.copCar&&p.copCar.ai)p.copCar.ai.cop=null;}
function bodyUpd(p,dt){if(p.inB!=null){pedMove(p,p.vx,p.vy,dt);if(!curI||curI.id!==p.inB){p.hidT=(p.hidT||0)+dt;if(p.hidT>8){removePed(p);return;}}}else{p.x+=p.vx*dt;p.y+=p.vy*dt;const r=circleWorld(p.x,p.y,7);if(r){p.x+=r.dx;p.y+=r.dy;}}const k=Math.exp(-5*dt);p.vx*=k;p.vy*=k;
  if(!p.bp&&Math.hypot(p.vx,p.vy)<25){p.bp=true;bleed(p.x,p.y,p.st==='dead'?27:18);}p.t+=dt;}
/* soccorsi */
const EMS=[];let emsT=2;
function spawnRoadNear(x,y,rmin,rmax,allowView){for(let k=0;k<40;k++){const a=R()*TAU,r=rnd(rmin,rmax),px0=x+Math.cos(a)*r,py0=y+Math.sin(a)*r,tx=Math.floor(px0/T),ty=Math.floor(py0/T);
    if(!inMap(tx,ty)||!isRoad(tx,ty)||isX(tx,ty))continue;const b=tBr[ti(tx,ty)];if(b>=0&&bridgeLocked(b))continue;
    const dir=laneDirAt(tx,ty);if(dir<0)continue;const lc=laneCoord(dir,tx,ty);if(lc==null)continue;const px=dir%2?lc:(tx+.5)*T,py=dir%2?(ty+.5)*T:lc;
    if(!allowView&&inView(px,py,70))continue;let clear=true;for(const c of cars)if(D2(c.x,c.y,px,py)<100*100){clear=false;break;}if(!clear)continue;return{x:px,y:py,dir};}return null;}
function emsUpd(dt){emsT-=dt;if(emsT<=0&&MODE!=='title'){emsT=1.5;dispatch();}
  for(let i=EMS.length-1;i>=0;i--){const e=EMS[i],c=e.c,t=e.tgt;
    if(c.gone||c.dead||c.drv==='P'){emsEnd(e,true);continue;}
    if(e.kind!=='fire'&&(t.gone||(e.kind==='amb'&&t.st!=='hurt'&&!e.done)||(e.kind==='hea'&&t.st!=='dead'&&!e.done))){if(e.st==='drive'){emsEnd(e,false);continue;}if(!e.done){e.done=true;e.st='back';}}
    if(e.kind==='fire'&&(t.gone||t.burn<=0)&&!e.done){if(e.st==='drive'){emsEnd(e,false);continue;}e.done=true;e.st='back';}
    if(e.st==='work'){const ready=e.crew.length&&e.crew.every(p=>p.phase==='work');if(ready){e.wt+=dt;if(e.wt>3.6)emsDone(e);}}
    if(e.st==='back'&&!e.crew.length)emsEnd(e,false);
    if(gt-e.t0>120)emsEnd(e,false);}}
function dispatch(){if(EMS.length>=4)return;const f=focus();
  for(const p of peds){if((p.st!=='hurt'&&p.st!=='dead')||p.inB!=null||p.ems||p.job||gt-p.lt<6||D2(p.x,p.y,f.x,f.y)>1400*1400)continue;startEMS(p.st==='hurt'?'amb':'hea',p);return;}
  for(const c of cars){if(!c.dead||!(c.burn>0)||c.ems||gt-c.wreckT<4||D2(c.x,c.y,f.x,f.y)>1400*1400)continue;startEMS('fire',c);return;}}
function startEMS(kind,tgt){const s=spawnRoadNear(tgt.x,tgt.y,650,1150,false);if(!s)return;const type={amb:'ambul',hea:'funebre',fire:'pompieri'}[kind];
  const c=mkCar(type,s.x,s.y,s.dir*Math.PI/2);c.drv='ai';c.siren=kind!=='hea';c.keep=true;
  const F=new Uint16Array(NTILE);bfs(F,Math.floor(tgt.x/T),Math.floor(tgt.y/T),0);
  const e={kind,c,tgt,st:'drive',crew:[],wt:0,t0:gt,done:false};c.ai={mode:'ems',F,stuck:0,rev:0};c.ems=e;tgt.ems=e;EMS.push(e);}
function navTo(c,dt,F,tx,ty,cruise){const d=Math.hypot(tx-c.x,ty-c.y),ai=c.ai;
  const g=(d<320&&los(c.x,c.y,tx,ty))?{x:tx,y:ty}:(fieldStep(F,c.x,c.y,3)||{x:tx,y:ty});
  const ad=Math.abs(steerTo(c,g.x,g.y,2.6));let vmax=cruise;if(ad>.9)vmax=Math.min(vmax,150);
  const ob=obstacleAhead(c,40+Math.max(0,c.vf)*.45,true);if(ob&&!(ob.o.gone))vmax=Math.min(vmax,Math.max(0,(ob.g-12)*1.6));
  c.hb=false;c.thr=clamp((vmax-c.vf)/50,-1,1);
  if(c.thr>.3&&Math.abs(c.vf)<12&&!ob){ai.stuck+=dt;if(ai.stuck>1.4){ai.rev=.8;ai.stuck=0;}}else ai.stuck=Math.max(0,ai.stuck-dt);
  if(ai.rev>0){ai.rev-=dt;c.thr=-1;c.steer=-c.steer;}return d;}
function aiEms(c,dt){const e=c.ems;if(!e||e.st!=='drive'){c.thr=0;c.hb=true;c.steer=0;return;}
  const t=e.tgt,d=Math.hypot(t.x-c.x,t.y-c.y);
  if(d<105||(d<200&&c.ai.stopT>1.2)){c.steer=0;c.thr=c.vf>8?-1:0;c.hb=true;if(Math.abs(c.vf)<12)emsArrive(e);return;}
  navTo(c,dt,c.ai.F,t.x,t.y,d<300?130:290);c.ai.stopT=Math.abs(c.vf)<10?(c.ai.stopT||0)+dt:0;}
function emsArrive(e){e.st='work';e.wt=0;const c=e.c,ca=Math.cos(c.a),sa=Math.sin(c.a);c.siren=e.kind!=='hea'&&e.kind!=='fire'?true:e.kind==='fire';
  for(let k=0;k<2;k++){const s=k?1:-1,p=mkPed(c.x+sa*s*(c.t.w/2+10)-ca*10,c.y-ca*s*(c.t.w/2+10)-sa*10,'crew');
    p.role=e.kind;p.e=e;p.phase='go';p.st='crew';const a=Math.atan2(c.y-e.tgt.y,c.x-e.tgt.x)+(k?.9:-.9);p.ox=Math.cos(a)*(e.kind==='fire'?70:16);p.oy=Math.sin(a)*(e.kind==='fire'?70:16);
    if(e.kind==='amb'){p.shirt='#f4f4f4';p.pants='#d83a3a';}else if(e.kind==='hea'){p.shirt='#1d1d22';p.pants='#1d1d22';}else{p.shirt='#c8261e';p.pants='#2b2b2b';p.hair='#f2c230';}
    p.sp=118;e.crew.push(p);}}
function crewUpd(p,dt){const e=p.e;if(!e||e.ended){p.kind='civ';p.st='walk';p.gx=null;return;}
  const t=e.tgt;let gx,gy;
  if(p.phase==='go'){gx=t.x+p.ox;gy=t.y+p.oy;if(D2(p.x,p.y,gx,gy)<14*14||p.stk>4){p.phase='work';p.stk=0;}}
  else if(p.phase==='work'){p.moving=false;p.a=Math.atan2(t.y-p.y,t.x-p.x);
    if(p.role==='fire'&&R()<dt*30){const a=p.a+rnd(-.15,.15),v=rnd(260,340);part({x:p.x+Math.cos(a)*10,y:p.y+Math.sin(a)*10,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.25,t:0,ty:'water',s:4,dr:1});}
    if(p.role==='amb'&&R()<dt*3){part({x:t.x+rnd(-4,4),y:t.y+rnd(-4,4),vx:0,vy:0,life:.12,t:0,ty:'flash',s:9});sfxZap(t.x,t.y);}
    if(e.done)p.phase='back';return;}
  else{gx=e.c.x;gy=e.c.y;if(D2(p.x,p.y,gx,gy)<34*34||p.stk>6){removePed(p);e.crew=e.crew.filter(q=>q!==p);return;}}
  const a=Math.atan2(gy-p.y,gx-p.x);p.a=a;p.moving=true;const ox=p.x,oy=p.y;pedMove(p,Math.cos(a)*p.sp,Math.sin(a)*p.sp,dt);p.ph+=dt*13;
  if(Math.hypot(p.x-ox,p.y-oy)<p.sp*dt*.3)p.stk=(p.stk||0)+dt;}
function emsDone(e){e.done=true;e.st='back';const t=e.tgt;
  if(e.kind==='amb'){if(t.st==='hurt'){t.st='walk';t.hp=100;t.gx=null;t.ems=null;floatText(t.x,t.y-24,'Rianimato','#5ee38a');}}
  else if(e.kind==='hea'){if(!t.gone){removePed(t);for(const p of e.crew)p.carry=true;}}
  else{t.burn=0;t.ems=null;}
  for(const p of e.crew)if(p.phase==='work')p.phase='back';}
function emsEnd(e,stolen){e.ended=true;const i=EMS.indexOf(e);if(i>=0)EMS.splice(i,1);if(e.tgt&&e.tgt.ems===e)e.tgt.ems=null;
  for(const p of e.crew){p.kind='civ';p.st=stolen?'flee':'walk';p.t=3;p.fx=e.c.x;p.fy=e.c.y;p.gx=null;}e.crew=[];
  const c=e.c;c.ems=null;if(!c.gone&&!c.dead&&c.drv==='ai'){policeCalm(c);c.siren=false;c.keep=false;}}
/* ---------------- ELICOTTERO E POSTI DI BLOCCO ---------------- */
let HELI=null,blockT=20;
function heliUpd(dt){const f=focus();
  if(WL.lvl>=4&&MODE==='play'&&!P.dead){if(!HELI){const a=R()*TAU;HELI={x:f.x+Math.cos(a)*1100,y:f.y+Math.sin(a)*1100,vx:0,vy:0,a:0,rot:0,spot:null,leave:0};}}
  else if(HELI&&!HELI.leave)HELI.leave=gt;
  if(!HELI)return;const h=HELI;h.rot+=dt*28;
  let tx=f.x+(P.car?P.car.vx*.6:0),ty=f.y+(P.car?P.car.vy*.6:0);if(WL.unseen>1){tx=WL.lx+Math.cos(gt*.6)*260;ty=WL.ly+Math.sin(gt*.6)*260;}if(h.leave){tx=h.x+(h.x-f.x);ty=h.y+(h.y-f.y);if(gt-h.leave>8){HELI=null;return;}}
  const dx=tx-h.x,dy=ty-h.y,d=Math.hypot(dx,dy)||1,mx=330;let ax=dx/d*380,ay=dy/d*380;if(d<120){ax=-h.vx*2;ay=-h.vy*2;}
  h.vx+=ax*dt;h.vy+=ay*dt;const v=Math.hypot(h.vx,h.vy);if(v>mx){h.vx*=mx/v;h.vy*=mx/v;}h.x+=h.vx*dt;h.y+=h.vy*dt;
  if(v>20)h.a+=angDiff(Math.atan2(h.vy,h.vx),h.a)*Math.min(1,dt*2);
  const sd=Math.hypot(f.x-h.x,f.y-h.y);h.spot=h.leave?null:{x:h.x+clamp(f.x-h.x,-160,160),y:h.y+clamp(f.y-h.y,-160,160)};h.sees=!h.leave&&sd<330&&!playerHidden();}
function drawHeli(){const h=HELI;if(!h||!inView(h.x,h.y,300))return;const[x,y,s]=persp(h.x,h.y,420);
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.save();ctx.translate(h.x+70,h.y+100);ctx.rotate(h.a);ctx.beginPath();ctx.ellipse(0,0,34,16,0,0,TAU);ctx.fill();ctx.fillRect(-70,-4,50,8);ctx.restore();
  if(h.spot&&ENV.dark<.3){ctx.fillStyle='rgba(255,255,230,.12)';ctx.beginPath();ctx.arc(h.spot.x,h.spot.y,150,0,TAU);ctx.fill();}
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(h.a);
  ctx.fillStyle='#24345a';ctx.fillRect(-78,-4,52,8);ctx.fillStyle='#e9edf2';ctx.fillRect(-84,-12,10,24);
  ctx.fillStyle='#eef1f5';ctx.beginPath();ctx.ellipse(0,0,36,17,0,0,TAU);ctx.fill();ctx.fillStyle='#24345a';ctx.beginPath();ctx.ellipse(-6,0,30,17,0,Math.PI*.5,Math.PI*1.5);ctx.fill();
  ctx.fillStyle='#1a2733';ctx.beginPath();ctx.ellipse(20,0,13,12,0,-1.3,1.3);ctx.fill();ctx.fillStyle='#ff3b3b';ctx.fillRect(-4,-17,6,4);ctx.fillStyle='#3b8bff';ctx.fillRect(-4,13,6,4);
  ctx.rotate(h.rot);ctx.strokeStyle='rgba(30,30,35,.85)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-72,0);ctx.lineTo(72,0);ctx.moveTo(0,-72);ctx.lineTo(0,72);ctx.stroke();
  ctx.fillStyle='rgba(40,40,45,.12)';ctx.beginPath();ctx.arc(0,0,74,0,TAU);ctx.fill();ctx.restore();}
function roadblockUpd(dt){if(WL.lvl<3||!P.car||MODE!=='play'||WL.unseen>1)return;blockT-=dt;if(blockT>0)return;blockT=rnd(18,28);
  const c=P.car,sp=cspd(c);if(sp<140)return;const ux=c.vx/sp,uy=c.vy/sp;
  for(let dd=720;dd<1100;dd+=64){const x=c.x+ux*dd,y=c.y+uy*dd,tx=Math.floor(x/T),ty=Math.floor(y/T);if(!isRoad(tx,ty)||isX(tx,ty)||tBr[ti(tx,ty)]>=0)continue;
    const i=ti(tx,ty),vert=tV[i]>=0;let cx,cy;if(vert){const rx=VR[tV[i]].x;cx=(rx+1)*T;cy=(ty+.5)*T;}else{const ry=HR[tH[i]].y;cx=(tx+.5)*T;cy=(ry+1)*T;}
    if(inView(cx,cy,40))return;
    for(const s of[-1,1]){const px=vert?cx+s*32:cx,py=vert?cy:cy+s*32,b=mkCar(WL.lvl>=4&&s>0?'blindato':'police',px,py,vert?0:Math.PI/2+(s>0?Math.PI:0));
      b.drv='ai';b.siren=true;b.ai={mode:'block',t:0,stuck:0,rev:0,cop:null,dep:0};b.hb=true;
      if(WL.lvl>=3){const cp=mkPed(px+(vert?0:s*-40),py+(vert?s*-40:0),'cop');cp.st='chase';cp.copCar=b;}}
    toast('Posto di blocco più avanti!',1600);return;}}
function aiBlock(c,dt){c.thr=0;c.hb=true;c.steer=0;c.ai.t+=dt;const f=focus();if(c.ai.t>22||(c.ai.t>3&&D2(c.x,c.y,f.x,f.y)>1000*1000)||WL.lvl<=0){if(WL.lvl>0)chaseAI(c);else policeCalm(c);}}
/* ---------------- LAVORI EXTRA: ambulanza e vigilante ---------------- */
const job={amb:{st:'idle',ped:null,dest:null,t:0,cool:3,done:0},vig:{st:'idle',car:null,cool:3,lvl:1,done:0}};
function jobsUpd(dt){const c=P.car,free=!MS||(MS.m.steps[MS.si].t==='rescue');
  // ambulanza: porta i feriti all'ospedale
  const A=job.amb;if(c&&c.type==='ambul'&&free&&MODE==='play'){
    if(A.st==='idle'){A.cool-=dt;if(A.cool<=0){let best=null,bd=1500*1500;for(const p of peds){if(p.st!=='hurt'||p.ems||p.job)continue;const d=D2(p.x,p.y,c.x,c.y);if(d<bd){bd=d;best=p;}}
        if(!best){const sp=sidewalkSpot(450,1100);if(sp){best=mkPed(sp.x,sp.y,'civ');injure(best,1,0,0);best.lt=gt;}}
        if(best){best.job=true;A.ped=best;A.st='pick';if(!MS)setObj('Soccorso: raggiungi il ferito');toast('Chiamata al 118: un ferito ti aspetta',1800);sfxBeep(0);}else A.cool=1;}}
    else if(A.st==='pick'){const p=A.ped;if(!p||p.gone||p.st!=='hurt'){jobAmbReset('Il ferito non c\'è più');return;}tg(p.x,p.y,'fare','#5ee38a');
      if(D2(c.x,c.y,p.x,p.y)<90*90&&cspd(c)<45){removePed(p);A.ped=null;const h=nearestSite('hospital');A.dest=h;A.d0=Math.hypot(h.x-c.x,h.y-c.y);A.t=A.d0/210+22;A.st='ride';if(!MS)setObj('Porta il ferito all\'ospedale');sfxDoor();}}
    else if(A.st==='ride'){A.t-=dt;showTimer(A.t);tg(A.dest.x,A.dest.y,'ring','#5ee38a');
      if(D2(c.x,c.y,A.dest.x,A.dest.y)<110*110&&cspd(c)<60){const pay=Math.round(200+A.d0*.12+Math.max(0,A.t)*6);addMoney(pay);floatText(c.x,c.y-30,'+ $ '+fmt(pay));A.done++;S.st.soccorsi=(S.st.soccorsi||0)+1;A.st='idle';A.cool=2.5;showTimer(null);if(!MS)setObj('');toast('Ferito salvato!',1500);}
      else if(A.t<=0)jobAmbReset('Troppo tardi: il ferito non ce l\'ha fatta');}}
  else if(A.st!=='idle')jobAmbReset(A.st==='ride'?'Il ferito è rimasto senza ambulanza':null);
  // vigilante: con un'auto della polizia ferma i criminali
  const V=job.vig;if(c&&c.type==='police'&&!MS&&WL.lvl===0&&MODE==='play'){
    if(V.st==='idle'){V.cool-=dt;if(V.cool<=0){const s=spawnRoadSpot(500,950);if(s){const t=mkCar(pick(['bestia','saetta','gang','pickup']),s.x,s.y,s.dir*Math.PI/2,'#1d1d22');trafficAI(t,s.dir,260);t.ai.panic=999;t.target=true;t.vig=true;t.keep=true;V.car=t;V.st='hunt';V.t=100;
        setObj(`Vigilante, livello ${V.lvl}: ferma l'auto dei criminali`);toast('Centrale: auto sospetta in fuga!',1600);sfxBeep(1);}else V.cool=1;}}
    else if(V.st==='hunt'){const t=V.car;V.t-=dt;showTimer(V.t);if(!t||t.gone){jobVigReset('Il sospetto è sparito');return;}tg(t.x,t.y,'kill','#ff4a4a');
      if(t.dead||t.hp<t.t.hp*.25||(!t.drv)){const pay=400*V.lvl;addMoney(pay);floatText(t.x,t.y-30,'+ $ '+fmt(pay));V.done++;V.lvl++;S.st.vig=(S.st.vig||0)+1;t.target=false;t.keep=false;V.car=null;V.st='idle';V.cool=3;showTimer(null);toast('Criminale fermato!',1500);}
      else if(V.t<=0||D2(t.x,t.y,c.x,c.y)>2000*2000)jobVigReset('Il sospetto è scappato');}}
  else if(V.st!=='idle')jobVigReset(null);}
function jobAmbReset(msg){const A=job.amb;if(A.ped){A.ped.job=false;}A.ped=null;A.st='idle';A.cool=4;showTimer(null);if(!MS)setObj('');if(msg)toast(msg,2000);}
function jobVigReset(msg){const V=job.vig;if(V.car&&!V.car.gone){V.car.target=false;V.car.keep=false;if(V.car.ai)V.car.ai.panic=0;}V.car=null;V.st='idle';V.cool=4;V.lvl=1;showTimer(null);if(!MS)setObj('');if(msg)toast(msg,2000);}
/* ---------------- ESPLOSIONI E GRANATE ---------------- */
function explosionAt(x,y,src,pw){pw=pw||1;part({x,y,vx:0,vy:0,life:.22,t:0,ty:'flash',s:150*pw});part({x,y,vx:0,vy:0,life:.5,t:0,ty:'ring',s:20,g:520*pw});
  for(let k=0;k<22*pw;k++){const a=R()*TAU,v=rnd(40,260)*pw;part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.4,.9),t:0,ty:'fire',s:rnd(10,22),dr:3});}
  for(let k=0;k<16;k++){const a=R()*TAU,v=rnd(20,120);part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(1.2,2.6),t:0,ty:'smoke',s:rnd(14,26),g:22,dr:1.5});}
  for(let k=0;k<10;k++){const a=R()*TAU,v=rnd(150,420);part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.5,1),t:0,ty:'debris',s:rnd(3,6),dr:2.5,r:R()*6});}
  scorch.push({x,y,r:40*pw+12,a:R()*TAU});if(scorch.length>24)scorch.shift();
  sfxBoom(x,y);const dp=Math.hypot(x-cam.x,y-cam.y);shakeCam(Math.max(0,26-dp/40));if(dp<600)vib(140);
  if(src==='P'){crime(.8,x,y);S.st.boom++;}
  const R0=150*pw;
  for(const o of cars){if(o.dead)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<R0&&d>1){const f=1-d/R0;carDamage(o,75*f,src);const a=Math.atan2(o.y-y,o.x-x);o.vx+=Math.cos(a)*320*f;o.vy+=Math.sin(a)*320*f;o.spin+=(R()-.5)*6*f;}}
  for(const p of peds){const d=Math.hypot(p.x-x,p.y-y);if(d<140*pw){const a=Math.atan2(p.y-y,p.x-x);injure(p,d<85*pw?2:1,Math.cos(a)*300,Math.sin(a)*300,src);if(src==='P'&&!p.enemy)crime(p.kind==='cop'?1:.3,x,y);}else if(d<420)scare(p,x,y);}
  for(const s of GASP){if(s.off)continue;const d=Math.hypot(s.x-x,s.y-y);if(d<120*pw&&d>4){s.off=true;s.offT=gt;setTimeout(()=>explosionAt(s.x,s.y,src,1.3),180);}}
  if(!P.car&&P.ped&&!P.dead){const d=Math.hypot(P.ped.x-x,P.ped.y-y);if(d<130*pw){hurtPlayer(70*(1-d/(130*pw)));const a=Math.atan2(P.ped.y-y,P.ped.x-x);knockPlayer(Math.cos(a)*260,Math.sin(a)*260);}}}
let GREN=[];
function throwGrenade(x,y,a,dist){const v=clamp(dist,120,380)/1.1;GREN.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,z:10,vz:260,t:1.6});sfxDoor();}
function grenUpd(dt){for(let i=GREN.length-1;i>=0;i--){const g=GREN[i];g.t-=dt;
    if(!g.car){g.vz-=700*dt;g.z+=g.vz*dt;let landed=false;if(g.z<=0){g.z=0;landed=g.vz<-40;g.vz=-g.vz*.35;g.vx*=.6;g.vy*=.6;}
      const nx=g.x+g.vx*dt,ny=g.y+g.vy*dt;let wall=false;if(map[ti(Math.floor(nx/T),Math.floor(g.y/T))]===BL){g.vx=-g.vx*.5;wall=true;}else g.x=nx;if(map[ti(Math.floor(g.x/T),Math.floor(ny/T))]===BL){g.vy=-g.vy*.5;wall=true;}else g.y=ny;
      if(g.imp){if(wall)landed=true;for(const c of cars)if(!c.dead&&c!==P.car&&D2(c.x,c.y,g.x,g.y)<(c.t.w/2+8)**2)g.hitCar=1;for(const q of peds)if(q.st!=='dead'&&!q.hench&&D2(q.x,q.y,g.x,g.y)<12*12)g.hitCar=1;}
      grenSpecial(g,landed);}else grenSpecial(g,false);
    if(g.t<=0){GREN.splice(i,1);if(!grenEnd(g))explosionAt(g.x,g.y,'P',g.imp?1.05:.9);}}}
function drawGren(){for(const g of GREN){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(g.x+3,g.y+4,5,0,TAU);ctx.fill();ctx.fillStyle=g.molo?'#6b8a3a':g.smoke?'#c9ced4':g.sticky?'#8a6a3a':g.imp?'#a8a050':'#3d5a2a';if(g.molo&&R()<.6)part({x:g.x,y:g.y-g.z*.3-5,vx:0,vy:-10,life:.15,t:0,ty:'fire',s:4,dr:1});ctx.beginPath();ctx.arc(g.x,g.y-g.z*.3,5+g.z*.01,0,TAU);ctx.fill();if((g.t*8|0)%2){ctx.fillStyle='#ff4a4a';ctx.beginPath();ctx.arc(g.x,g.y-g.z*.3,2,0,TAU);ctx.fill();}}}
