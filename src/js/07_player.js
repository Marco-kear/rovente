/* ---------------- GIOCATORE ---------------- */
let MODE='title'; // title | play | dead
function newPlayerPed(x,y){const p=mkPed(x,y,'player');p.shirt='#ff7a1a';p.pants='#2b2f3a';p.hair='#1d140f';p.skin='#e2a57e';p.st='walk';p.moving=false;p.a=-Math.PI/2;return p;}
function playerDrive(c,dt){const k=IN.keys;if(c.t.fly){flyInput(c,dt);if(IN.bPress){IN.bPress=false;exitCar();}return;}
  if(k.up||k.down||k.left||k.right||k.hb){c.steer=(k.right?1:0)-(k.left?1:0);c.thr=(k.up?1:0)-(k.down?1:0);c.hb=!!k.hb;}
  else if(S.set.ctrl==='wheel'){c.steer=IN.jm>.12?clamp(IN.jx*1.3,-1,1):0;c.thr=(IN.A?1:0)-(IN.C?1:0);c.hb=IN.D;}
  else if(IN.jm>.18){const tgt=Math.atan2(IN.jy,IN.jx),d=angDiff(tgt,c.a),vf=c.vf,m=Math.min(1,IN.jm*1.15);
    // si va sempre avanti verso il joystick; se l'auto è bloccata contro qualcosa fa da sola una breve retromarcia
    if(c.pRev>0){c.pRev-=dt;c.thr=-1;c.steer=-clamp(d*2,-1,1);}
    else{c.steer=clamp(d*2.4,-1,1);c.thr=Math.abs(d)>1.6&&vf>210?-.55:m*(1-Math.min(.4,Math.abs(d)*.18));
      if(c.thr>0&&Math.abs(vf)<14){c.pStuck=(c.pStuck||0)+dt;if(c.pStuck>.45){c.pStuck=0;c.pRev=.75;}}else c.pStuck=0;}
    c.hb=IN.A;}
  else{c.steer=0;c.thr=0;c.hb=IN.A;}
  if(IN.bPress){IN.bPress=false;exitCar();}}
function playerFoot(dt){const p=P.ped;
  if(p.st==='down'){p.t-=dt;pedMove(p,p.vx,p.vy,dt);const kk=Math.exp(-5*dt);p.vx*=kk;p.vy*=kk;if(p.t<=0)p.st='walk';return;}
  const k=IN.keys;let mx=IN.jx,my=IN.jy,m=IN.jm;
  if(k.up||k.down||k.left||k.right){mx=(k.right?1:0)-(k.left?1:0);my=(k.down?1:0)-(k.up?1:0);m=Math.hypot(mx,my)?1:0;if(m){const l=Math.hypot(mx,my);mx/=l;my/=l;}if(k.walk)m=.5;}
  if(VT.sitP)m=m<.3?0:m;const sp=(m<.08?0:m>.72?195:60+150*m)*speedMul()*(p.swim?.45:1)*(VT.chute?.35:1);
  if(sp>0){p.a=Math.atan2(my,mx);const l=Math.hypot(mx,my)||1;pedMove(p,mx/l*sp,my/l*sp,dt);}
  p.moving=sp>0;p.ph+=dt*sp*.1;
  P.fireT-=dt;if(p.aimT>0){p.aimT-=dt;p.aim=true;}else p.aim=false;
  if((IN.A||k.fire)&&P.fireT<=0&&!p.swim&&!VT.chute)playerFire();
  if(IN.bPress){IN.bPress=false;tryEnter();}}
function playerFire(){const p=P.ped,w=P.weap;const W0=WEAP[w];if(W0&&W0.melee){if(!P.ammo[w]){P.weap='pugni';hudWeapon();return;}meleeHit(W0);return;}
  if(w==='pugni'){P.fireT=.4;const ca=Math.cos(p.a),sa=Math.sin(p.a);let hit=false;
    for(const q of peds){if(isDown(q)||q.kind==='crew')continue;const dx=q.x-p.x,dy=q.y-p.y,u=dx*ca+dy*sa,v=-dx*sa+dy*ca;if(u>0&&u<26&&Math.abs(v)<14){knock(q,ca*150,sa*150);q.t=Math.min(q.t,3.5);hit=true;crime(q.kind==='cop'?1:.3,q.x,q.y,q.kind==='cop');break;}}
    if(!hit)for(const c of cars){if(c.dead)continue;const dx=c.x-p.x,dy=c.y-p.y;if(dx*dx+dy*dy<(c.t.l/2+16)**2&&dx*ca+dy*sa>0){carDamage(c,1,'P');sfxThump(c.x,c.y);hit=true;break;}}
    sfxPunch();p.aimT=.15;return;}
  if(P.ammo[w]<=0){P.weap='pugni';hudWeapon();toast('Munizioni finite');return;}
  const W=effW(w);if(W.spin){P.spin=gt-(P.lastF||0)<.25?(P.spin||0)+W.rate:0;P.lastF=gt;if(P.spin<.5){P.fireT=W.rate;if(R()<.3)sfxPing(p.x,p.y);p.aimT=.3;return;}}P.fireT=W.rate;P.ammo[w]--;hudWeapon();
  let a=p.a;const tg=findTarget(p,W.thr?380:W.range||440,.6);if(tg)a=Math.atan2(tg.y-p.y,tg.x-p.x);p.a=a;p.aimT=.5;
  if(W.rocket||W.gl||W.flame||W.taser||W.flare||W.fw||W.molo||W.sticky||W.smoke){fireSpecial(w,W,a,tg);return;}
  if(W.thr){throwGrenade(p.x+Math.cos(a)*12,p.y+Math.sin(a)*12,a,tg?Math.hypot(tg.x-p.x,tg.y-p.y):260);return;}
  if(W.pel){for(let k=0;k<W.pel;k++)shoot(p.x+Math.cos(a)*14,p.y+Math.sin(a)*14,a+rnd(-W.spr,W.spr),W,'P',k>0||W.quiet);return;}
  shoot(p.x+Math.cos(a)*14,p.y+Math.sin(a)*14,a+rnd(-W.spr,W.spr),W,'P',W.quiet);if(W.quiet)sfxPing(p.x,p.y);}
function findTarget(p,range,cone){let best=null,bs=1e9;const ca=Math.cos(p.a),sa=Math.sin(p.a);
  const consider=(x,y,mult)=>{const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy);if(d>range||d<4)return;const da=Math.abs(angDiff(Math.atan2(dy,dx),p.a));if(da>cone)return;
    if(!los(p.x,p.y,x,y))return;const s=d*(1+da)*mult;if(s<bs){bs=s;best={x,y};}};
  for(const q of peds){if(isDown(q))continue;if(q.kind==='cop'&&WL.lvl>0)consider(q.x,q.y,.7);else if(q.mis)consider(q.x,q.y,.6);}
  for(const c of cars){if(c.dead||c===P.car)continue;if(c.target&&c.mis)consider(c.x,c.y,.5);else if(c.type==='police'&&c.drv&&WL.lvl>0)consider(c.x,c.y,.9);}
  return best;}
function tryEnter(){const p=P.ped;let best=null,bd=1e9;
  for(const c of cars){if(c.dead||c.fire>0)continue;const d=Math.hypot(c.x-p.x,c.y-p.y)-c.t.l/2;if(d<36&&d<bd){bd=d;best=c;}}
  if(!best){toast('Nessuna auto qui vicino',1200);return;}enterCar(best);}
function enterCar(c){
  if(c.drv==='ai'){const d=ejectDriver(c,false);if(c.type==='police'){crime(1.2,c.x,c.y,true);}else crime(.45,c.x,c.y);if(d.kind==='civ'&&R()<.5)toast(pick(['«Ehi! La mia macchina!»','«Al ladro!»','«Ma sei matto?»']),1300);}
  if((c.type==='police'||c.type==='blindato')&&!c.drv&&!c.mis)crime(.6,c.x,c.y);
  if(c.ems&&!c.mis){const e=c.ems;emsEnd(e,true);}
  if(!c.mis)S.st.cars++;
  c.drv='P';c.ai=null;c.parked=false;c.ix=0;c.iy=0;c.thr=0;c.steer=0;c.down=false;c.keep=true;c.siren=false;if(c.slot){c.slot.car=null;c.slot.st=2;c.slot=null;}
  P.car=c;P.ped.inCar=true;crewEnter(c);showCarName(c.t.n);sfxDoor();updButtons();radioOn();if(c.type==='taxi')toast('Taxi: cerca i clienti con la freccia verde',2200);else if(c.type==='ambul')toast('Ambulanza: porta i feriti all\'ospedale',2200);else if(c.type==='police'&&WL.lvl===0)toast('Pattuglia: ferma i criminali segnati in rosso',2200);else if(c.type==='gelati')toast('Furgone dei gelati: musica inclusa',1800);}
function exitCar(){const c=P.car;if(!c)return;const sp=cspd(c),ca=Math.cos(c.a),sa=Math.sin(c.a);
  const spots=[[sa*(c.t.w/2+12),-ca*(c.t.w/2+12)],[-sa*(c.t.w/2+12),ca*(c.t.w/2+12)],[ca*(c.t.l/2+12),sa*(c.t.l/2+12)],[-ca*(c.t.l/2+12),-sa*(c.t.l/2+12)]];
  let pos=null;for(const s of spots){const x=c.x+s[0],y=c.y+s[1];if(!circleWorld(x,y,7)){pos=[x,y];break;}}
  if(!pos)pos=[c.x+spots[0][0],c.y+spots[0][1]];
  const p=P.ped;p.x=pos[0];p.y=pos[1];p.a=c.a;p.inCar=false;p.st='walk';if(c.t.fly&&c.z>30){p.x=c.x;p.y=c.y;VT.chute={t:2.6};toast('Ti sei lanciato col paracadute!',1600);}else if(c.t.boat){p.x=c.x+Math.sin(c.a)*(c.t.w/2+10);p.y=c.y-Math.cos(c.a)*(c.t.w/2+10);}
  c.drv=null;c.thr=0;c.steer=0;c.hb=false;P.car=null;P.lastCar=c;sfxDoor();updButtons();radioOff();crewExit(c);
  if(sp>150&&!c.t.fly&&!c.t.boat){hurtPlayer((sp-150)*.07);knockPlayer(c.vx*.6,c.vy*.6);}
  if(taxi.st==='ride')taxiLost('Il cliente è sceso dal taxi');}
function knockPlayer(vx,vy){const p=P.ped;if(P.car)return;p.st='down';p.t=1.1;p.vx=vx;p.vy=vy;p.a=Math.atan2(vy,vx)+Math.PI;}
function hurtPlayer(d){if(P.dead||MODE!=='play')return;if(d>=5)P.bleed=Math.max(P.bleed||0,14);if(P.armor>0){const a=Math.min(P.armor,d*.7);P.armor-=a;d-=a;}P.hp-=d;
  const fx=$('fx');fx.classList.add('hit');setTimeout(()=>fx.classList.remove('hit'),90);vib(30);
  if(P.hp<=0){P.hp=0;wasted('Sei finito a terra');}}
function nearestSite(kind){const f=focus();let best=null,bd=1e18;for(const k in SITES){const s=SITES[k];if(s.k!==kind)continue;const d=D2(s.x,s.y,f.x,f.y);if(d<bd){bd=d;best=s;}}return best;}
function wasted(why){if(P.dead)return;P.dead=1;MODE='dead';const fee=Math.min(S.money,800);
  big('OSPEDALE','#ff4a4a',`${why}. Spese mediche: $ ${fmt(fee)}`);sfxDown();missionFail('Sei finito in ospedale',true);
  setTimeout(()=>respawn(nearestSite('hospital'),fee,'osp'),3200);}
function busted(){if(P.dead)return;P.dead=1;MODE='dead';const fee=Math.min(S.money,300+WL.lvl*350);
  big('ARRESTATO','#4aa8ff',`Multa e avvocato: $ ${fmt(fee)}. Le armi restano alla polizia.`);sfxDown();missionFail('Ti hanno arrestato',true);
  setTimeout(()=>respawn(nearestSite('police'),fee,'arr'),3200);}
function respawn(site,fee,kind){addMoney(-fee,true);S.st[kind]++;
  if(P.car){P.car.drv=null;P.car=null;}P.ped.inB=null;clearWanted();
  for(let i=cars.length-1;i>=0;i--){const c=cars[i];if(c.type==='police'&&c.ai&&c.ai.mode!=='traffic')removeCar(c);}
  for(let i=peds.length-1;i>=0;i--)if(peds[i].kind==='cop')removePed(peds[i]);
  for(const k in P.ammo)P.ammo[k]=0;P.weap='pugni';P.hp=100;P.armor=0;P.pkg=false;VT.fish=null;VT.sitP=null;if(S.need){S.need.f=Math.max(S.need.f,60);S.need.s=Math.max(S.need.s,60);S.need.e=Math.max(S.need.e,50);}
  const p=P.ped;p.x=site.x;p.y=site.y+T*1.3;p.st='walk';p.inCar=false;p.a=Math.PI/2;cam.x=p.x;cam.y=p.y;
  P.dead=0;MODE='play';bigOff();updButtons();hudWeapon();radioOff();save();}
function addMoney(n,quiet){S.money=Math.max(0,Math.round(S.money+n));hudMoney(n);if(n>0&&!quiet)sfxCash();}
/* ---------------- CAMERA ---------------- */
function camUpd(dt){let f,vx=0,vy=0;
  if(MODE==='title'&&attract){f=attract;vx=attract.vx;vy=attract.vy;}else{f=focus();if(P.car){vx=P.car.vx;vy=P.car.vy;}}
  const look=P.car||MODE==='title'?.55:0,lx=clamp(vx*look,-320,320),ly=clamp(vy*look,-320,320);
  cam.lx+=(lx-cam.lx)*Math.min(1,dt*2.2);cam.ly+=(ly-cam.ly)*Math.min(1,dt*2.2);
  const tx=f.x+cam.lx,ty=f.y+cam.ly;cam.x+=(tx-cam.x)*Math.min(1,dt*5);cam.y+=(ty-cam.y)*Math.min(1,dt*5);
  const sp=Math.hypot(vx,vy),fz=P.car&&P.car.t.fly&&MODE==='play'?1-Math.min(.5,(P.car.z||0)/500):1,zin=fz*(MODE!=='title'&&!P.car&&P.ped&&P.ped.inB!=null?1.75:!P.car&&MODE==='play'?1.12:1),zt=Z0*zin*(1-.3*Math.min(1,sp/460));ZOOM+=(zt-ZOOM)*Math.min(1,dt*1.5);
  cam.shake=Math.max(0,cam.shake-dt*40);}
function shakeCam(n){cam.shake=Math.min(30,Math.max(cam.shake,n));}
let attract=null;
