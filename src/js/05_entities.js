/* ---------------- ENTITÀ: auto, persone, proiettili, effetti ---------------- */
const IN={jx:0,jy:0,jm:0,A:false,B:false,C:false,D:false,bPress:false,keys:{}};
let cars=[],peds=[],buls=[],parts=[],scorch=[],carId=1,pedId=1;
const P={ped:null,car:null,hp:100,armor:0,weap:'pugni',ammo:{pistola:0,mitra:0,fucile:0,granate:0},fireT:0,dead:0,bustT:0,pkg:false};
const WEAP={pugni:{n:'Pugni'},pistola:{n:'Pistola',dmg:34,rate:.32,spd:1300,spr:.035},mitra:{n:'Mitraglietta',dmg:17,rate:.085,spd:1400,spr:.09},fucile:{n:'Fucile',dmg:16,rate:.8,spd:1200,spr:.2,pel:6,life:.26},granate:{n:'Granate',rate:.9,thr:1}};
function mkCar(type,x,y,a,col){const t=CT[type];const c={id:carId++,type,t,x,y,a,vx:0,vy:0,spin:0,vf:0,slip:0,hp:t.hp,col:col||pick(t.cols),steer:0,thr:0,hb:false,drv:null,ai:null,fire:0,dead:false,slot:null,keep:false,mis:null,lastCrash:0,lastHit:null,sk:null,born:gt,smokeT:0};cars.push(c);return c;}
function removeCar(c){const i=cars.indexOf(c);if(i>=0){cars[i]=cars[cars.length-1];cars.pop();}if(c.slot){c.slot.car=null;c.slot=null;}c.gone=true;}
const cspd=c=>Math.hypot(c.vx,c.vy);
let cwStamp=0,lastSolid=null,AIR=false;
function circleWorld(x,y,r){let px=0,py=0,pen=0,nx=0,ny=0,hit=false;cwStamp++;lastSolid=null;
  const tx0=Math.floor((x-r)/T),tx1=Math.floor((x+r)/T),ty0=Math.floor((y-r)/T),ty1=Math.floor((y+r)/T);
  for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){const cx=x+px,cy=y+py;
    if(AIR?map[ti(clamp(tx,0,MW-1),clamp(ty,0,MH-1))]===BL||!inMap(tx,ty):BOATW?(!inMap(tx,ty)||map[ti(tx,ty)]!==WA):SWIMOK&&inMap(tx,ty)&&map[ti(tx,ty)]===WA?false:solidCar(tx,ty)){const qx=clamp(cx,tx*T,tx*T+T),qy=clamp(cy,ty*T,ty*T+T);let dx=cx-qx,dy=cy-qy,d=Math.hypot(dx,dy);if(d>=r)continue;
      if(d<1e-3){const l=cx-tx*T,rt=tx*T+T-cx,u=cy-ty*T,dn=ty*T+T-cy,m=Math.min(l,rt,u,dn);
        if(m===l){dx=-1;dy=0;d=-l;}else if(m===rt){dx=1;dy=0;d=-rt;}else if(m===u){dx=0;dy=-1;d=-u;}else{dx=0;dy=1;d=-dn;}}
      else{dx/=d;dy/=d;}
      const p=r-d;px+=dx*p;py+=dy*p;if(p>pen){pen=p;nx=dx;ny=dy;}hit=true;}
    else if(inMap(tx,ty)&&!AIR&&!BOATW){const ii=ti(tx,ty);
      if(map[ii]===TR){const tr=trees[tTr[ii]];if(tr){let dx=cx-tr.x,dy=cy-tr.y,d=Math.hypot(dx,dy);const rr2=r+9;
        if(d<rr2&&d>1e-3){dx/=d;dy/=d;const p=rr2-d;px+=dx*p;py+=dy*p;if(p>pen){pen=p;nx=dx;ny=dy;}hit=true;}}}
      const sl=SOLT.get(ii);if(sl)for(const id of sl){const so=solids[id];if(so.off||so._st===cwStamp)continue;so._st=cwStamp;const qx=x+px,qy=y+py;let dx=qx-so.x,dy=qy-so.y,d=Math.hypot(dx,dy);const rr2=r+so.r;
        if(d<rr2&&d>1e-3){dx/=d;dy/=d;const p=rr2-d;px+=dx*p;py+=dy*p;if(p>pen){pen=p;nx=dx;ny=dy;}hit=true;lastSolid=so;}}}}
  return hit?{dx:px,dy:py,nx,ny,pen}:null;}
const ROUGH={[G]:1,[TR]:1,[DT]:1,[SD]:1,[VN]:1,[FL]:1,[RK]:1,[NV]:1};
function carStep(c,dt){carStep0(c,dt);if(!(isFinite(c.x)&&isFinite(c.y)&&isFinite(c.vx)&&isFinite(c.vy)&&isFinite(c.a))){c.x=c.lx??c.x;c.y=c.ly??c.y;if(!isFinite(c.x)||!isFinite(c.y)){c.x=cam.x;c.y=cam.y;}c.vx=c.vy=0;c.vf=0;c.spin=0;if(!isFinite(c.a))c.a=0;if(!isFinite(c.z))c.z=0;c.vz=0;c.ix=c.iy=0;}else{c.lx=c.x;c.ly=c.y;}}
function carStep0(c,dt){if(c.t.fly){flyStep(c,dt);return;}const t=c.t,ca=Math.cos(c.a),sa=Math.sin(c.a);
  if(c.crush!=null){c.vx=c.vy=0;return;}
  if(c.z>0){c.vz-=700*dt;c.z+=c.vz*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.a+=c.spin*dt*.3;carWorld(c);if(c.z<=0)carLand(c);return;}
  let vf=c.vx*ca+c.vy*sa,vr=-c.vx*sa+c.vy*ca;
  const tt=map[ti(Math.floor(c.x/T),Math.floor(c.y/T))],rough=ROUGH[tt]&&!t.off&&!tRd[ti(Math.floor(c.x/T),Math.floor(c.y/T))],wet=(ENV.rain>.3?.8:1)*(tt===NV?.55:1);
  if(c.dead||!c.drv){vf*=Math.exp(-(c.dead?3.5:2.4)*dt);vr*=Math.exp(-6*dt);c.steer=0;c.hb=false;}
  else{const thr=c.thr,top=t.top*(c.topK||1)*(rough?.7:1)*(c.mod?1+c.mod.eng*.08:1)*(c.nT>0?1.25:1);
    if(thr>0){if(vf<0)vf+=Math.min(-vf,650*thr*dt);else if(vf<top)vf+=t.acc*(c.mod?1+c.mod.eng*.12:1)*thr*dt*(1-vf/top*.5);}
    else if(thr<0){if(vf>5)vf-=Math.min(vf,640*-thr*dt);else if(vf>-top*.38)vf+=t.acc*.75*thr*dt;}
    else vf-=Math.sign(vf)*Math.min(Math.abs(vf),70*dt);
    vf-=vf*(rough?.6:.1)*dt;
    if(c.hb)vf-=Math.sign(vf)*Math.min(Math.abs(vf),170*dt);
    vr-=vr*Math.min(1,(c.hb?t.grip*.16:t.grip*wet*(rough?.8:1))*dt);}
  const sp=Math.abs(vf),steerF=Math.min(1,sp/80)*(1-Math.min(.42,sp/t.top*.42));
  c.a+=(c.steer*t.turn*steerF*(vf<0?-1:1)*(c.hb?1.45:1)+c.spin)*dt;c.spin*=Math.exp(-4*dt);
  c.vx=ca*vf-sa*vr;c.vy=sa*vf+ca*vr;c.x+=c.vx*dt;c.y+=c.vy*dt;c.vf=vf;c.slip=Math.abs(vr);
  carWorld(c);}

function carLand(c){const vz=c.vz;c.z=0;c.vz=0;const tx=Math.floor(c.x/T),ty=Math.floor(c.y/T),w=tile(tx,ty)===WA&&!(isRoad(tx,ty));
  if(w){sinkCar(c);return;}
  sparks(c.x,c.y,6);sfxCrash(Math.min(300,-vz),c.x,c.y);if(-vz>320)carDamage(c,(-vz-320)*.06,c.drv==='P'?'P':null);
  if(c.drv==='P'&&c.jr){const d=Math.round(Math.hypot(c.x-c.jx,c.y-c.jy)/8);if(d>12){let bonus=Math.round(d*12);const first=!S.jumps.includes(c.jr.id);if(first){S.jumps.push(c.jr.id);bonus+=500;}
      addMoney(bonus);big('SALTO!','#ffd23f',`${d} metri · + $ ${fmt(bonus)}${first?` · salto ${S.jumps.length} su ${RAMPS.length}`:''}`);S.st.salti=(S.st.salti||0)+1;jumpCount++;shakeCam(10);save();}}
  c.jr=null;}
let jumpCount=0;
function sinkCar(c){c.dead=true;c.sink=gt;c.burn=0;for(let k=0;k<20;k++){const a=R()*TAU,v=rnd(40,200);part({x:c.x,y:c.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.4,.9),t:0,ty:'water',s:rnd(4,8),dr:2});}
  sfxSplash(c.x,c.y);if(c.drv==='P'){P.car=null;c.drv=null;P.ped.inCar=false;P.ped.x=c.x;P.ped.y=c.y;wasted('Sei finito in acqua');}c.drv=null;setTimeout(()=>removeCar(c),1600);}
function carWorld(c){const ca=Math.cos(c.a),sa=Math.sin(c.a),r=Math.min(c.t.w,c.t.l)/2,off=Math.max(0,c.t.l/2-r);let best=null;AIR=c.z>0&&!c.t.fly;BOATW=!!c.t.boat;
  for(let k=-1;k<=1;k++){const o=k*off,res=circleWorld(c.x+ca*o,c.y+sa*o,r);if(res){c.x+=res.dx;c.y+=res.dy;if(!best||res.pen>best.pen){best=res;best.o=o;}}}
  AIR=false;BOATW=false;if(!best)return;const nx=best.nx,ny=best.ny,vn=c.vx*nx+c.vy*ny;if(vn>=0)return;
  if(lastSolid&&lastSolid.k==='pump'&&-vn>150&&!lastSolid.off){lastSolid.off=true;lastSolid.offT=gt;explosionAt(lastSolid.x,lastSolid.y,c.drv==='P'?'P':null,1.3);}
  if(c.z>0){c.z=Math.min(c.z,1);c.vz=Math.min(c.vz,0);}
  const j=-1.3*vn;c.vx+=nx*j;c.vy+=ny*j;c.vx*=.94;c.vy*=.94;c.spin+=best.o*(ca*ny-sa*nx)*j*.0006;
  const imp=-vn;if(imp>80)carDamage(c,(imp-80)*.08,c.drv==='P'?'P':null);if(c.t.bike&&imp>140)bikeFall(c);
  if(imp>55&&gt-c.lastCrash>.25){c.lastCrash=gt;const px=c.x+ca*best.o-nx*r,py=c.y+sa*best.o-ny*r;sfxCrash(imp,px,py);sparks(px,py,Math.min(9,imp/45));
    if(c.drv==='P'){shakeCam(imp*.025);vib(imp>220?50:20);}}}
function carPairs(){const n=cars.length;for(let i=0;i<n;i++){const a=cars[i];if((a.z||0)>20)continue;for(let j=i+1;j<n;j++){const b=cars[j];if((b.z||0)>20)continue;const dx=b.x-a.x,dy=b.y-a.y,rr2=(a.t.l+b.t.l)/2;if(dx*dx+dy*dy<rr2*rr2)carPair(a,b);}}}
function bikeFall(c){if(!c.drv)return;if(c.drv==='P'){const vx=c.vx,vy=c.vy;exitCar();knockPlayer(vx*.7,vy*.7);hurtPlayer(12);toast('Sei caduto dalla moto!',1400);}else{const p=ejectDriver(c,false);injure(p,R()<.5?0:1,c.vx*.6,c.vy*.6);}c.vx*=.5;c.vy*=.5;}
function carPair(a,b){if((a.z>0)!==(b.z>0)||a.crush!=null||b.crush!=null)return;const ca=Math.cos(a.a),sa=Math.sin(a.a),cb=Math.cos(b.a),sb=Math.sin(b.a),ra=a.t.w/2,rb=b.t.w/2,oa=a.t.l/2-ra,ob=b.t.l/2-rb;
  let best=0,nx=0,ny=0,boa=0,bob=0;
  for(let i=-1;i<=1;i++){const ax=a.x+ca*oa*i,ay=a.y+sa*oa*i;for(let j=-1;j<=1;j++){const bx=b.x+cb*ob*j,by=b.y+sb*ob*j,dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy),p=ra+rb-d;if(p>best&&d>1e-3){best=p;nx=dx/d;ny=dy/d;boa=oa*i;bob=ob*j;}}}
  if(best<=0)return;
  const ma=a.t.m*(a.drv?1:1.6),mb=b.t.m*(b.drv?1:1.6),tm=ma+mb;
  a.x-=nx*best*mb/tm;a.y-=ny*best*mb/tm;b.x+=nx*best*ma/tm;b.y+=ny*best*ma/tm;
  const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vn>=0)return;
  const j=-1.3*vn/(1/ma+1/mb);a.vx-=nx*j/ma;a.vy-=ny*j/ma;b.vx+=nx*j/mb;b.vy+=ny*j/mb;
  a.spin-=boa*(ca*ny-sa*nx)*j/ma*.0005;b.spin+=bob*(cb*ny-sb*nx)*j/mb*.0005;
  const imp=-vn;
  if(imp>70){carDamage(a,(imp-70)*.075*mb/ma,b.drv==='P'?'P':null);carDamage(b,(imp-70)*.075*ma/mb,a.drv==='P'?'P':null);}
  if(imp>120){if(a.t.bike)bikeFall(a);if(b.t.bike)bikeFall(b);}
  if(imp>45&&gt-Math.max(a.lastCrash,b.lastCrash)>.2){a.lastCrash=b.lastCrash=gt;const px=(a.x+b.x)/2,py=(a.y+b.y)/2;sfxCrash(imp,px,py);sparks(px,py,Math.min(10,imp/40));
    if(a.drv==='P'||b.drv==='P'){shakeCam(imp*.03);vib(imp>200?60:25);const pa=a.drv==='P',va=a.vx*nx+a.vy*ny,vb=-(b.vx*nx+b.vy*ny),pAgg=pa?va>vb*.8:vb>va*.8;carHitByPlayer(pa?b:a,imp,pAgg);}}}
function carHitByPlayer(o,imp,agg){if(agg)o.lastHit='P';if(o.type==='police'&&imp>55&&agg)crime(.7,o.x,o.y,true);
  if(o.ai&&o.ai.mode==='traffic'){o.ai.panic=3;if(gt-(o.ai.hornT||0)>2){o.ai.hornT=gt;sfxHorn(o.x,o.y);}}}
function carDamage(c,d,src){if(c.dead||d<=0)return;c.hp-=d*(c.mod&&c.mod.arm?1-c.mod.arm*.3:1);if(src)c.lastHit=src;
  if(c.hp<=0&&c.fire<=0){c.hp=0;c.fire=3+R()*1.4;if(c.drv&&c.drv!=='P')ejectDriver(c,true);if(c.drv==='P'){toast("L'auto va a fuoco! Scendi subito!",2500);}}}
function explode(c){c.dead=true;c.fire=0;c.hp=0;c.thr=0;c.burn=24+R()*8;c.wreckT=gt;
  const src=c.lastHit==='P'||c.drv==='P'?'P':null;
  if(c.drv==='P'){P.car=null;c.drv=null;P.ped.inCar=false;P.ped.x=c.x;P.ped.y=c.y;wasted('La tua auto è saltata in aria');}
  c.drv=null;explosionAt(c.x,c.y,MODE==='play'?src:null,1);c.ems=null;}
function carFx(c,dt){
  if(c.fire>0){c.fire-=dt;if(R()<dt*30){const ca=Math.cos(c.a),sa=Math.sin(c.a),o=c.t.l*.3;part({x:c.x+ca*o+rnd(-6,6),y:c.y+sa*o+rnd(-6,6),vx:rnd(-20,20),vy:rnd(-20,20),life:rnd(.3,.6),t:0,ty:'fire',s:rnd(8,14),dr:1});}
    if(R()<dt*10)part({x:c.x,y:c.y,vx:rnd(-15,15),vy:rnd(-15,15),life:rnd(1,1.8),t:0,ty:'smoke',s:12,g:18,dr:1});
    if(c.fire<=0)explode(c);return;}
  if(c.dead){if(c.burn>0){c.burn-=dt;if(inView(c.x,c.y,120)){if(R()<dt*22)part({x:c.x+rnd(-c.t.l*.3,c.t.l*.3),y:c.y+rnd(-8,8),vx:rnd(-12,12),vy:rnd(-12,12),life:rnd(.4,.8),t:0,ty:'fire',s:rnd(8,14),dr:1});
      if(R()<dt*8)part({x:c.x,y:c.y,vx:rnd(-15,15),vy:rnd(-15,15),life:rnd(1.4,2.4),t:0,ty:'smoke',s:12,g:22,dr:1,a0:.5});}}
    else if(R()<dt*2)part({x:c.x+rnd(-8,8),y:c.y+rnd(-8,8),vx:rnd(-8,8),vy:rnd(-8,8),life:2,t:0,ty:'smoke',s:8,g:12,dr:.5,a0:.25});return;}
  if(c.hp<c.t.hp*.35){c.smokeT-=dt;if(c.smokeT<=0){c.smokeT=c.hp<c.t.hp*.15?.05:.12;const ca=Math.cos(c.a),sa=Math.sin(c.a),o=c.t.l*.32;part({x:c.x+ca*o,y:c.y+sa*o,vx:c.vx*.3+rnd(-10,10),vy:c.vy*.3+rnd(-10,10),life:rnd(.8,1.4),t:0,ty:'smoke',s:7,g:16,dr:1.2,a0:c.hp<c.t.hp*.15?.55:.35});}}}
/* sgommate */
const SKN=900,skd=new Float32Array(SKN*5);let skI=0;
function skidCar(c){const want=c.drv&&!c.dead&&(c.slip>70||(c.hb&&Math.abs(c.vf)>70)||(c.thr<0&&c.vf>150));
  const ca=Math.cos(c.a),sa=Math.sin(c.a),bx=c.x-ca*(c.t.l/2-9),by=c.y-sa*(c.t.l/2-9),w=c.t.w/2-4;
  const p=[bx-sa*w,by+ca*w,bx+sa*w,by-ca*w];
  if(want&&c.sk&&inView(bx,by,200)){for(let k=0;k<2;k++){const o=skI*5;skd[o]=c.sk[k*2];skd[o+1]=c.sk[k*2+1];skd[o+2]=p[k*2];skd[o+3]=p[k*2+1];skd[o+4]=1;skI=(skI+1)%SKN;}
    if(c.drv==='P'&&c.slip>120)sfxSkid(c.slip);}
  c.sk=want?p:null;}
/* effetti */
function part(o){if(parts.length<520)parts.push(o);}
function sparks(x,y,n){for(let k=0;k<n;k++){const a=R()*TAU,v=rnd(80,260);part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.15,.35),t:0,ty:'spark',s:2,dr:4});}}
function floatText(x,y,txt,col){part({x,y,vx:0,vy:-40,life:1.3,t:0,ty:'text',txt,col:col||'#5ee38a',s:0,dr:.5});}
function partsUpd(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.t+=dt;if(p.t>=p.life){parts[i]=parts[parts.length-1];parts.pop();continue;}
  p.x+=p.vx*dt;p.y+=p.vy*dt;const k=Math.exp(-(p.dr||0)*dt);p.vx*=k;p.vy*=k;if(p.g)p.s+=p.g*dt;if(p.r!=null)p.r+=dt*8;}}
/* ---------------- PERSONE ---------------- */
function mkPed(x,y,kind){const p={id:pedId++,x,y,a:R()*TAU,vx:0,vy:0,kind,st:'walk',t:0,dir:rndi(0,3),sp:rnd(40,62),hp:100,ph:R()*6,off:rnd(-16,16),
  shirt:pick(SHIRTS),pants:pick(PANTS),hair:pick(HAIR),skin:pick(SKIN),gx:null,gy:null,moving:true,fx:0,fy:0,shootT:0};
  if(kind==='cop'){p.shirt='#25407a';p.pants='#1b2440';p.hair='#1b2440';}
  if(kind==='civ'){const d=Math.max(0,distAt(x,y)),r=R();
    const tt=map[ti(Math.floor(x/T),Math.floor(y/T))];
    if(tt===SD&&r<.7){p.sub='swim';p.shirt=pick(['#ff3d7f','#4aa8ff','#ffd23f','#5ee38a','#ff7a1a']);p.pants=p.shirt;p.sp=rnd(28,40);}
    else if((d===D_MONTI||d===D_NEV||d===D_BOSCO)&&r<.45){p.sub='hike';p.shirt=pick(['#d6453a','#2f7fbf','#f2c230','#3fa35a']);p.pants='#4a4f57';p.bpk=pick(['#3a6ea5','#d6453a','#5a6b3a']);}
    else if((d===D_CAMP||d===D_COLLI||d===D_COSTA)&&r<.4){p.sub='farm';p.hat='#d9b54c';p.shirt=pick(['#5a7fa5','#8a5a3a','#6b8a4a']);p.pants='#3a4a6a';p.sp=rnd(30,44);}
    else if(d===0&&r<.3){p.sub='work';p.shirt='#ff8c1a';p.pants='#2c3e50';}
    else if(d===1&&r<.22){p.sub='man';p.shirt=pick(['#2b2f3a','#3a3f4a','#4a3a30']);p.pants=p.shirt;p.sp=rnd(55,70);}
    else if(r<.36&&d>0){p.sub='tour';p.hat=pick(['#f2c230','#ff7a1a','#e8e2d8','#4aa8ff']);p.sp=rnd(32,45);}
    else if(r<.48){p.sub='old';p.hair='#d8d8d8';p.sp=rnd(24,34);}
    else if(r<.56&&d===2){p.sub='jog';p.shirt=pick(['#ff3d7f','#5ee38a','#4aa8ff']);p.pants='#222';p.sp=rnd(95,115);}
    if(R()<.65)p.umb=pick(['#d83a3a','#2f7fbf','#1d1d22','#f2c230','#3fa35a','#c2456b']);}
  if(kind!=='player')peds.push(p);return p;}
function removePed(p){const i=peds.indexOf(p);if(i>=0){peds[i]=peds[peds.length-1];peds.pop();}p.gone=true;}
function knock(p,vx,vy){if(p.kind==='fare'&&taxi.ped===p){taxiLost('Il cliente è scappato');}
  if(p.goal)lifeEnd(p);p.sit=false;p.st='down';p.t=rnd(4,6.5);p.vx=vx;p.vy=vy;p.a=Math.atan2(vy,vx)+Math.PI;sfxThump(p.x,p.y);}
function scare(p,x,y){if(isDown(p)||p.kind==='crew'||p.kind==='cop'||p.st==='chase'||p.kind==='fare'||p.st==='call')return;if(p.goal)lifeEnd(p);p.sit=false;p.st='flee';p.t=rnd(3,5);p.fx=x;p.fy=y;}
function alarmPeds(x,y,r){for(const p of peds)if(D2(p.x,p.y,x,y)<r*r)scare(p,x,y);}
function pedMove(p,vx,vy,dt){const ox=p.x,oy=p.y;p.x+=vx*dt;p.y+=vy*dt;SWIMOK=p.kind==='player';
  if(p.inB!=null){const I=INTS[p.inB],acc={px:0,py:0,pen:0,nx:0,ny:0,hit:false};collideInt(I,p.x,p.y,7,acc);p.x+=acc.px;p.y+=acc.py;
    if(!inI(I,p.x,p.y)){const t=map[ti(Math.floor(p.x/T),Math.floor(p.y/T))];if(t===BL||t===WA){p.x=ox;p.y=oy;return true;}p.inB=null;if(p.onExit)p.onExit(p,I);}
    return acc.hit;}
  const r=circleWorld(p.x,p.y,7);SWIMOK=false;if(r){
    if(r.nx||r.ny){const I=intAt(p.x-r.nx*12,p.y-r.ny*12);if(I&&(p.kind==='player'||p.wantI===I.id||(p.kind==='cop'&&p.st==='chase'))){for(const o of I.doors){const n=D4[o.d],sx=(p.x-o.x)*n[0]+(p.y-o.y)*n[1],lat=Math.abs((p.x-o.x)*-n[1]+(p.y-o.y)*n[0]);
      if(sx>-2&&sx<14&&lat<20&&vx*n[0]+vy*n[1]<0){p.inB=I.id;p.x=o.x-n[0]*10;p.y=o.y-n[1]*10;if(p.onEnter)p.onEnter(p,I,o);return false;}}}}
    p.x+=r.dx;p.y+=r.dy;return true;}return false;}
function pedUpd(p,dt){
  if(p.st==='hurt'||p.st==='dead'){bodyUpd(p,dt);return;}
  if(p.kind==='crew'&&p.st!=='flee'&&p.st!=='walk'){crewUpd(p,dt);return;}
  if(p.st==='down'){p.t-=dt;pedMove(p,p.vx,p.vy,dt);const k=Math.exp(-5*dt);p.vx*=k;p.vy*=k;
    if(p.t<=0){if(p.kind==='cop'&&WL.lvl>0){p.st='chase';}else{p.st='flee';p.t=rnd(3,5);p.fx=p.x-p.vx;p.fy=p.y-p.vy;}}return;}
  p.moving=true;
  if(p.st==='flee'&&p.inB!=null){fleeInside(p,dt);return;}
  if(p.st==='flee'){p.t-=dt;let a=Math.atan2(p.y-p.fy,p.x-p.fx)+Math.sin(gt*3+p.id)*.4;const sp=150;
    if(pedMove(p,Math.cos(a)*sp,Math.sin(a)*sp,dt))p.fx+=rnd(-80,80),p.fy+=rnd(-80,80);
    p.a=a;p.ph+=dt*14;if(p.t<=0){p.st='walk';p.gx=null;}return;}
  if(p.st==='chase'){copChase(p,dt);return;}
  if(LIFE_ST[p.st]){lifeUpd(p,dt);return;}
  if(p.inB!=null){insideIdle(p,dt);return;}
  if(p.st==='wave'){p.moving=false;if(P.ped)p.a=Math.atan2(P.ped.y-p.y,P.ped.x-p.x);return;}
  if(p.st==='idle'){p.moving=false;return;}
  // camminata sui marciapiedi
  if(p.gx==null||D2(p.x,p.y,p.gx,p.gy)<25){if(p.kind==='civ'&&!p.mis&&lifePick(p))return;pedNext(p);}
  const dx=p.gx-p.x,dy=p.gy-p.y,d=Math.hypot(dx,dy)||1;p.a=Math.atan2(dy,dx);
  if(pedMove(p,dx/d*p.sp,dy/d*p.sp,dt)){p.blk=(p.blk||0)+dt;if(p.blk>1.5){p.blk=0;p.dir=(p.dir+2)%4;p.gx=null;}}
  p.ph+=dt*p.sp*.11;}
function pedNext(p){const tx=Math.floor(p.x/T),ty=Math.floor(p.y/T);
  if(!pedWalk(tile(tx,ty))){let best=null,bd=1e9;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){if(pedWalk(tile(tx+dx,ty+dy))){const d=dx*dx+dy*dy;if(d<bd){bd=d;best=[tx+dx,ty+dy];}}}
    if(best){p.gx=(best[0]+.5)*T;p.gy=(best[1]+.5)*T;}else{p.gx=p.x+rnd(-40,40);p.gy=p.y+rnd(-40,40);}return;}
  const opts=[];for(let d=0;d<4;d++){if(d===(p.dir+2)%4)continue;if(pedWalk(tile(tx+D4[d][0],ty+D4[d][1])))opts.push(d);}
  let nd;if(!opts.length)nd=(p.dir+2)%4;else if(opts.includes(p.dir)&&R()<.72)nd=p.dir;else nd=pick(opts);
  p.dir=nd;const nx=tx+D4[nd][0],ny=ty+D4[nd][1];const o=pedWalk(tile(nx,ny))?p.off:0;
  p.gx=(nx+.5)*T-D4[nd][1]*o;p.gy=(ny+.5)*T+D4[nd][0]*o;}
function carPeds(){const pp=P.ped;
  for(const c of cars){const sp=Math.hypot(c.vx,c.vy);if(sp<20||c.z>0)continue;const ca=Math.cos(c.a),sa=Math.sin(c.a),hl=c.t.l/2,hw=c.t.w/2,rr2=(hl+60)*(hl+60);
    for(const p of peds){const dx=p.x-c.x,dy=p.y-c.y;if(dx*dx+dy*dy>rr2)continue;const u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
      if(Math.abs(u)<hl+6&&Math.abs(v)<hw+6)hitPed(p,c,sp,u,v);
      else if(sp>130&&u>0&&u<hl+sp*.45&&Math.abs(v)<hw+22&&p.st==='walk'&&p.kind!=='cop'&&!p.dodged){p.dodged=true;if(R()<.6){p.st='flee';p.t=.9;p.fx=p.x-(v>0?-sa:sa)*-60;p.fy=p.y;const s=v>=0?1:-1;p.fx=p.x+sa*s*80;p.fy=p.y-ca*s*80;}}}
    if(pp&&!P.car&&!P.dead&&c.drv!=='P'){const dx=pp.x-c.x,dy=pp.y-c.y;if(dx*dx+dy*dy<rr2){const u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
      if(Math.abs(u)<hl+5&&Math.abs(v)<hw+5){if(sp>80&&pp.st!=='down'&&c.z<=0){hurtPlayer(sp*.09);knockPlayer(c.vx*.7,c.vy*.7);}else{const s=v>=0?1:-1;pp.x+=-sa*s*3;pp.y+=ca*s*3;}}}}}}
function hitPed(p,c,sp,u,v){if(c.z>0)return;
  if(isDown(p)){p.vx+=c.vx*.2;p.vy+=c.vy*.2;if(sp>110&&p.st!=='dead'&&p.st!=='down')injure(p,2,c.vx*.3,c.vy*.3,c.drv==='P'?'P':null);return;}
  if(sp>90){const s=v>=0?1:-1,ca=Math.cos(c.a),sa=Math.sin(c.a),vx=c.vx*.75-sa*s*60,vy=c.vy*.75+ca*s*60;
    injure(p,sp>330?2:sp>165?1:0,vx,vy,c.drv==='P'?'P':null);c.vx*=.93;c.vy*=.93;
    if(c.drv==='P'){crime(p.kind==='cop'?1.2:sp>165?.7:.5,p.x,p.y,p.kind==='cop');S.st.peds++;vib(20);}}
  else{const s=v>=0?1:-1,ca=Math.cos(c.a),sa=Math.sin(c.a);p.x+=-sa*s*4;p.y+=ca*s*4;if(p.st==='walk'&&p.kind!=='cop'){p.st='flee';p.t=1.5;p.fx=c.x;p.fy=c.y;}}}
function ejectDriver(c,burning){const ca=Math.cos(c.a),sa=Math.sin(c.a),o=c.t.w/2+12;
  let x=c.x+sa*o,y=c.y-ca*o;if(circleWorld(x,y,7)){x=c.x-sa*o;y=c.y+ca*o;}
  const p=mkPed(x,y,c.type==='police'?'cop':'civ');
  if(c.type==='police'){p.copCar=c;p.st=WL.lvl>0?'chase':'walk';}else{p.st='flee';p.t=rnd(3,5);p.fx=c.x;p.fy=c.y;}
  if(c.mis)p.mis=c.mis;
  c.drv=null;if(c.ai)c.ai=null;return p;}
/* ---------------- PROIETTILI ---------------- */
function shoot(x,y,a,w,own,quiet){const bI=intAt(x,y);buls.push({x,y,px:x,py:y,vx:Math.cos(a)*w.spd,vy:Math.sin(a)*w.spd,life:w.life||.42,dmg:w.dmg,own,inB:bI?bI.id:null,bolt:w.bolt});if(quiet)return;
  part({x:x+Math.cos(a)*6,y:y+Math.sin(a)*6,vx:0,vy:0,life:.06,t:0,ty:'flash',s:16});sfxShot(own==='P'?1:.55,x,y);alarmPeds(x,y,340);
  if(own==='P')crime(bI?.15:.2,x,y);}
function bulUpd(dt){for(let i=buls.length-1;i>=0;i--){const b=buls[i];b.life-=dt;b.px=b.x;b.py=b.y;let hit=false;
  const steps=Math.ceil(Math.hypot(b.vx,b.vy)*dt/10),sx=b.vx*dt/steps,sy=b.vy*dt/steps;
  for(let s=0;s<steps&&!hit;s++){b.x+=sx;b.y+=sy;const tx=Math.floor(b.x/T),ty=Math.floor(b.y/T);
    if(b.inB!=null){const I=INTS[b.inB];if(!inI(I,b.x,b.y)){if(map[ti(tx,ty)]===BL){hit=true;sparks(b.x-sx,b.y-sy,3);break;}b.inB=null;}
      else{if(pointInIntWall(I,b.x,b.y)){hit=true;sparks(b.x-sx,b.y-sy,3);break;}
        for(const p of peds){if(p.inB!==b.inB||p.st==='dead')continue;if(Math.abs(p.x-b.x)<9&&Math.abs(p.y-b.y)<9){hit=true;if(b.stun){knock(p,b.vx*.05,b.vy*.05);p.t=6;break;}p.hp-=b.dmg;injure(p,p.hp<=0?2:1,b.vx*.09,b.vy*.09,b.own==='P'?'P':null);if(b.own==='P')crime(p.kind==='cop'?1.1:p.enemy?.08:.45,p.x,p.y,p.kind==='cop');break;}}
        if(!hit&&b.own!=='P'&&!P.car&&P.ped&&P.ped.inB===b.inB&&Math.abs(P.ped.x-b.x)<9&&Math.abs(P.ped.y-b.y)<9){hit=true;hurtPlayer(b.dmg);}
        if(hit)break;continue;}}
    if(!inMap(tx,ty)||map[ti(tx,ty)]===BL){hit=true;sparks(b.x-sx,b.y-sy,3);break;}
    {const sl=SOLT.get(ti(tx,ty));if(sl)for(const id of sl){const so=solids[id];if(so.off||so.k==='wreck'||so.k==='pile')continue;if(D2(b.x,b.y,so.x,so.y)<so.r*so.r){hit=true;sparks(b.x,b.y,3);if(so.k==='pump'){so.hp-=b.dmg;if(so.hp<=0){so.off=true;so.offT=gt;explosionAt(so.x,so.y,b.own==='P'?'P':null,1.3);}}break;}}if(hit)break;}
    for(const c of cars){if(c.drv==='P'&&b.own==='P')continue;if(Math.abs(c.x-b.x)>48||Math.abs(c.y-b.y)>48)continue;
      const dx=b.x-c.x,dy=b.y-c.y,ca=Math.cos(c.a),sa=Math.sin(c.a),u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
      if(Math.abs(u)<c.t.l/2&&Math.abs(v)<c.t.w/2){hit=true;carDamage(c,b.dmg*.45,b.own==='P'?'P':null);sparks(b.x,b.y,4);sfxPing(b.x,b.y);
        if(b.own==='P'){if(c.type==='police'&&c.drv)crime(.5,c.x,c.y,true);if(c.ai&&c.ai.mode==='traffic')c.ai.panic=4;}break;}}
    if(hit)break;
    for(const p of peds){if(p.st==='dead'||p.kind==='crew'||p.inB!=null)continue;if(Math.abs(p.x-b.x)<(isDown(p)?12:9)&&Math.abs(p.y-b.y)<(isDown(p)?12:9)){hit=true;if(b.stun){knock(p,b.vx*.05,b.vy*.05);p.t=6;if(p.kind==='cop')crime(.6,p.x,p.y,true);break;}p.hp-=b.dmg;injure(p,p.hp<=0?2:1,b.vx*.09,b.vy*.09,b.own==='P'?'P':null);
      if(b.own==='P')crime(p.kind==='cop'?1.1:p.enemy?.08:.45,p.x,p.y,p.kind==='cop');break;}}
    if(hit)break;
    if(b.own!=='P'&&!P.car&&P.ped&&!P.dead&&P.ped.inB==null&&Math.abs(P.ped.x-b.x)<9&&Math.abs(P.ped.y-b.y)<9){hit=true;hurtPlayer(b.dmg);}
    if(b.own==='E'&&P.car&&!P.dead&&Math.abs(P.car.x-b.x)<P.car.t.l/2&&Math.abs(P.car.y-b.y)<P.car.t.l/2){hit=true;carDamage(P.car,b.dmg*.35,null);sparks(b.x,b.y,3);if(R()<.15)hurtPlayer(b.dmg*.3);}}
  if(hit||b.life<=0){if(b.fx)b.fx(b.x,b.y);buls[i]=buls[buls.length-1];buls.pop();}}}
