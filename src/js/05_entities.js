/* ---------------- ENTITÀ: auto, persone, proiettili, effetti ---------------- */
const IN={jx:0,jy:0,jm:0,A:false,B:false,C:false,D:false,bPress:false,keys:{}};
let cars=[],peds=[],buls=[],parts=[],scorch=[],carId=1,pedId=1;
const P={ped:null,car:null,hp:100,armor:0,weap:'pugni',ammo:{pistola:0,mitra:0},fireT:0,dead:0,bustT:0,pkg:false};
const WEAP={pugni:{n:'Pugni'},pistola:{n:'Pistola',dmg:34,rate:.32,spd:1300,spr:.035},mitra:{n:'Mitraglietta',dmg:17,rate:.085,spd:1400,spr:.09}};
function mkCar(type,x,y,a,col){const t=CT[type];const c={id:carId++,type,t,x,y,a,vx:0,vy:0,spin:0,vf:0,slip:0,hp:t.hp,col:col||pick(t.cols),steer:0,thr:0,hb:false,drv:null,ai:null,fire:0,dead:false,slot:null,keep:false,mis:null,lastCrash:0,lastHit:null,sk:null,born:gt,smokeT:0};cars.push(c);return c;}
function removeCar(c){const i=cars.indexOf(c);if(i>=0){cars[i]=cars[cars.length-1];cars.pop();}if(c.slot){c.slot.car=null;c.slot=null;}c.gone=true;}
const cspd=c=>Math.hypot(c.vx,c.vy);
function circleWorld(x,y,r){let px=0,py=0,pen=0,nx=0,ny=0,hit=false;
  const tx0=Math.floor((x-r)/T),tx1=Math.floor((x+r)/T),ty0=Math.floor((y-r)/T),ty1=Math.floor((y+r)/T);
  for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){const cx=x+px,cy=y+py;
    if(solidCar(tx,ty)){const qx=clamp(cx,tx*T,tx*T+T),qy=clamp(cy,ty*T,ty*T+T);let dx=cx-qx,dy=cy-qy,d=Math.hypot(dx,dy);if(d>=r)continue;
      if(d<1e-3){const l=cx-tx*T,rt=tx*T+T-cx,u=cy-ty*T,dn=ty*T+T-cy,m=Math.min(l,rt,u,dn);
        if(m===l){dx=-1;dy=0;d=-l;}else if(m===rt){dx=1;dy=0;d=-rt;}else if(m===u){dx=0;dy=-1;d=-u;}else{dx=0;dy=1;d=-dn;}}
      else{dx/=d;dy/=d;}
      const p=r-d;px+=dx*p;py+=dy*p;if(p>pen){pen=p;nx=dx;ny=dy;}hit=true;}
    else if(inMap(tx,ty)&&map[ti(tx,ty)]===TR){const tr=trees[tTr[ti(tx,ty)]];if(!tr)continue;let dx=cx-tr.x,dy=cy-tr.y,d=Math.hypot(dx,dy);const rr2=r+9;
      if(d<rr2&&d>1e-3){dx/=d;dy/=d;const p=rr2-d;px+=dx*p;py+=dy*p;if(p>pen){pen=p;nx=dx;ny=dy;}hit=true;}}}
  return hit?{dx:px,dy:py,nx,ny,pen}:null;}
function carStep(c,dt){const t=c.t,ca=Math.cos(c.a),sa=Math.sin(c.a);
  let vf=c.vx*ca+c.vy*sa,vr=-c.vx*sa+c.vy*ca;
  if(c.dead||!c.drv){vf*=Math.exp(-(c.dead?3.5:2.4)*dt);vr*=Math.exp(-6*dt);c.steer=0;c.hb=false;}
  else{const thr=c.thr,top=t.top*(c.topK||1);
    if(thr>0){if(vf<0)vf+=Math.min(-vf,650*thr*dt);else if(vf<top)vf+=t.acc*thr*dt*(1-vf/top*.5);}
    else if(thr<0){if(vf>5)vf-=Math.min(vf,640*-thr*dt);else if(vf>-top*.38)vf+=t.acc*.75*thr*dt;}
    else vf-=Math.sign(vf)*Math.min(Math.abs(vf),70*dt);
    vf-=vf*.1*dt;
    if(c.hb)vf-=Math.sign(vf)*Math.min(Math.abs(vf),170*dt);
    vr-=vr*Math.min(1,(c.hb?t.grip*.16:t.grip)*dt);}
  const sp=Math.abs(vf),steerF=Math.min(1,sp/80)*(1-Math.min(.42,sp/t.top*.42));
  c.a+=(c.steer*t.turn*steerF*(vf<0?-1:1)*(c.hb?1.45:1)+c.spin)*dt;c.spin*=Math.exp(-4*dt);
  c.vx=ca*vf-sa*vr;c.vy=sa*vf+ca*vr;c.x+=c.vx*dt;c.y+=c.vy*dt;c.vf=vf;c.slip=Math.abs(vr);
  carWorld(c);}
function carWorld(c){const ca=Math.cos(c.a),sa=Math.sin(c.a),r=c.t.w/2,off=c.t.l/2-r;let best=null;
  for(let k=-1;k<=1;k++){const o=k*off,res=circleWorld(c.x+ca*o,c.y+sa*o,r);if(res){c.x+=res.dx;c.y+=res.dy;if(!best||res.pen>best.pen){best=res;best.o=o;}}}
  if(!best)return;const nx=best.nx,ny=best.ny,vn=c.vx*nx+c.vy*ny;if(vn>=0)return;
  const j=-1.3*vn;c.vx+=nx*j;c.vy+=ny*j;c.vx*=.94;c.vy*=.94;c.spin+=best.o*(ca*ny-sa*nx)*j*.0006;
  const imp=-vn;if(imp>80)carDamage(c,(imp-80)*.08,c.drv==='P'?'P':null);
  if(imp>55&&gt-c.lastCrash>.25){c.lastCrash=gt;const px=c.x+ca*best.o-nx*r,py=c.y+sa*best.o-ny*r;sfxCrash(imp,px,py);sparks(px,py,Math.min(9,imp/45));
    if(c.drv==='P'){shakeCam(imp*.025);vib(imp>220?50:20);}}}
function carPairs(){const n=cars.length;for(let i=0;i<n;i++){const a=cars[i];for(let j=i+1;j<n;j++){const b=cars[j],dx=b.x-a.x,dy=b.y-a.y,rr2=(a.t.l+b.t.l)/2;if(dx*dx+dy*dy<rr2*rr2)carPair(a,b);}}}
function carPair(a,b){const ca=Math.cos(a.a),sa=Math.sin(a.a),cb=Math.cos(b.a),sb=Math.sin(b.a),ra=a.t.w/2,rb=b.t.w/2,oa=a.t.l/2-ra,ob=b.t.l/2-rb;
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
  if(imp>45&&gt-Math.max(a.lastCrash,b.lastCrash)>.2){a.lastCrash=b.lastCrash=gt;const px=(a.x+b.x)/2,py=(a.y+b.y)/2;sfxCrash(imp,px,py);sparks(px,py,Math.min(10,imp/40));
    if(a.drv==='P'||b.drv==='P'){shakeCam(imp*.03);vib(imp>200?60:25);const pa=a.drv==='P',va=a.vx*nx+a.vy*ny,vb=-(b.vx*nx+b.vy*ny),pAgg=pa?va>vb*.8:vb>va*.8;carHitByPlayer(pa?b:a,imp,pAgg);}}}
function carHitByPlayer(o,imp,agg){if(agg)o.lastHit='P';if(o.type==='police'&&imp>55&&agg)crime(.7,o.x,o.y,true);
  if(o.ai&&o.ai.mode==='traffic'){o.ai.panic=3;if(gt-(o.ai.hornT||0)>2){o.ai.hornT=gt;sfxHorn(o.x,o.y);}}}
function carDamage(c,d,src){if(c.dead||d<=0)return;c.hp-=d;if(src)c.lastHit=src;
  if(c.hp<=0&&c.fire<=0){c.hp=0;c.fire=3+R()*1.4;if(c.drv&&c.drv!=='P')ejectDriver(c,true);if(c.drv==='P'){toast("L'auto va a fuoco! Scendi subito!",2500);}}}
function explode(c){c.dead=true;c.fire=0;c.hp=0;c.thr=0;
  const x=c.x,y=c.y;part({x,y,vx:0,vy:0,life:.22,t:0,ty:'flash',s:150});part({x,y,vx:0,vy:0,life:.5,t:0,ty:'ring',s:20,g:520});
  for(let k=0;k<22;k++){const a=R()*TAU,v=rnd(40,260);part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.4,.9),t:0,ty:'fire',s:rnd(10,22),dr:3});}
  for(let k=0;k<16;k++){const a=R()*TAU,v=rnd(20,120);part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(1.2,2.6),t:0,ty:'smoke',s:rnd(14,26),g:22,dr:1.5});}
  for(let k=0;k<10;k++){const a=R()*TAU,v=rnd(150,420);part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(.5,1),t:0,ty:'debris',s:rnd(3,6),dr:2.5,r:R()*6});}
  scorch.push({x,y,r:c.t.l*.75,a:R()*TAU});if(scorch.length>24)scorch.shift();
  sfxBoom(x,y);const dp=Math.hypot(x-cam.x,y-cam.y);shakeCam(Math.max(0,26-dp/40));if(dp<600)vib(140);
  if(c.lastHit==='P'||c.drv==='P'){crime(.8,x,y);S.st.boom++;}
  if(c.drv==='P'){P.car=null;c.drv=null;P.ped.inCar=false;P.ped.x=x;P.ped.y=y;wasted('La tua auto è saltata in aria');}
  c.drv=null;
  for(const o of cars){if(o===c||o.dead)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<150){const f=1-d/150;carDamage(o,75*f,c.lastHit);const a=Math.atan2(o.y-y,o.x-x);o.vx+=Math.cos(a)*320*f;o.vy+=Math.sin(a)*320*f;o.spin+=(R()-.5)*6*f;}}
  for(const p of peds){const d=Math.hypot(p.x-x,p.y-y);if(d<140){const a=Math.atan2(p.y-y,p.x-x);knock(p,Math.cos(a)*300,Math.sin(a)*300);}else if(d<420)scare(p,x,y);}
  if(!P.car&&P.ped&&!P.dead){const d=Math.hypot(P.ped.x-x,P.ped.y-y);if(d<130){hurtPlayer(70*(1-d/130));const a=Math.atan2(P.ped.y-y,P.ped.x-x);knockPlayer(Math.cos(a)*260,Math.sin(a)*260);}}
  c.wreckT=gt;}
function carFx(c,dt){
  if(c.fire>0){c.fire-=dt;if(R()<dt*30){const ca=Math.cos(c.a),sa=Math.sin(c.a),o=c.t.l*.3;part({x:c.x+ca*o+rnd(-6,6),y:c.y+sa*o+rnd(-6,6),vx:rnd(-20,20),vy:rnd(-20,20),life:rnd(.3,.6),t:0,ty:'fire',s:rnd(8,14),dr:1});}
    if(R()<dt*10)part({x:c.x,y:c.y,vx:rnd(-15,15),vy:rnd(-15,15),life:rnd(1,1.8),t:0,ty:'smoke',s:12,g:18,dr:1});
    if(c.fire<=0)explode(c);return;}
  if(c.dead){if(R()<dt*2)part({x:c.x+rnd(-8,8),y:c.y+rnd(-8,8),vx:rnd(-8,8),vy:rnd(-8,8),life:2,t:0,ty:'smoke',s:8,g:12,dr:.5,a0:.25});return;}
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
  if(kind!=='player')peds.push(p);return p;}
function removePed(p){const i=peds.indexOf(p);if(i>=0){peds[i]=peds[peds.length-1];peds.pop();}p.gone=true;}
function knock(p,vx,vy){if(p.kind==='fare'&&taxi.ped===p){taxiLost('Il cliente è scappato');}
  p.st='down';p.t=rnd(4,6.5);p.vx=vx;p.vy=vy;p.a=Math.atan2(vy,vx)+Math.PI;sfxThump(p.x,p.y);}
function scare(p,x,y){if(p.st==='down'||p.kind==='cop'||p.st==='chase'||p.kind==='fare')return;p.st='flee';p.t=rnd(3,5);p.fx=x;p.fy=y;}
function alarmPeds(x,y,r){for(const p of peds)if(D2(p.x,p.y,x,y)<r*r)scare(p,x,y);}
function pedMove(p,vx,vy,dt){p.x+=vx*dt;p.y+=vy*dt;const r=circleWorld(p.x,p.y,7);if(r){p.x+=r.dx;p.y+=r.dy;return true;}return false;}
function pedUpd(p,dt){
  if(p.st==='down'){p.t-=dt;pedMove(p,p.vx,p.vy,dt);const k=Math.exp(-5*dt);p.vx*=k;p.vy*=k;
    if(p.t<=0){if(p.kind==='cop'&&WL.lvl>0){p.st='chase';}else{p.st='flee';p.t=rnd(3,5);p.fx=p.x-p.vx;p.fy=p.y-p.vy;}}return;}
  p.moving=true;
  if(p.st==='flee'){p.t-=dt;let a=Math.atan2(p.y-p.fy,p.x-p.fx)+Math.sin(gt*3+p.id)*.4;const sp=150;
    if(pedMove(p,Math.cos(a)*sp,Math.sin(a)*sp,dt))p.fx+=rnd(-80,80),p.fy+=rnd(-80,80);
    p.a=a;p.ph+=dt*14;if(p.t<=0){p.st='walk';p.gx=null;}return;}
  if(p.st==='chase'){copChase(p,dt);return;}
  if(p.st==='wave'){p.moving=false;if(P.ped)p.a=Math.atan2(P.ped.y-p.y,P.ped.x-p.x);return;}
  if(p.st==='idle'){p.moving=false;return;}
  // camminata sui marciapiedi
  if(p.gx==null||D2(p.x,p.y,p.gx,p.gy)<25)pedNext(p);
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
  for(const c of cars){const sp=Math.hypot(c.vx,c.vy);if(sp<20)continue;const ca=Math.cos(c.a),sa=Math.sin(c.a),hl=c.t.l/2,hw=c.t.w/2,rr2=(hl+60)*(hl+60);
    for(const p of peds){const dx=p.x-c.x,dy=p.y-c.y;if(dx*dx+dy*dy>rr2)continue;const u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
      if(Math.abs(u)<hl+6&&Math.abs(v)<hw+6)hitPed(p,c,sp,u,v);
      else if(sp>130&&u>0&&u<hl+sp*.45&&Math.abs(v)<hw+22&&p.st==='walk'&&p.kind!=='cop'&&!p.dodged){p.dodged=true;if(R()<.6){p.st='flee';p.t=.9;p.fx=p.x-(v>0?-sa:sa)*-60;p.fy=p.y;const s=v>=0?1:-1;p.fx=p.x+sa*s*80;p.fy=p.y-ca*s*80;}}}
    if(pp&&!P.car&&!P.dead&&c.drv!=='P'){const dx=pp.x-c.x,dy=pp.y-c.y;if(dx*dx+dy*dy<rr2){const u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
      if(Math.abs(u)<hl+5&&Math.abs(v)<hw+5){if(sp>80&&pp.st!=='down'){hurtPlayer(sp*.09);knockPlayer(c.vx*.7,c.vy*.7);}else{const s=v>=0?1:-1;pp.x+=-sa*s*3;pp.y+=ca*s*3;}}}}}}
function hitPed(p,c,sp,u,v){
  if(p.st==='down'){p.vx+=c.vx*.2;p.vy+=c.vy*.2;return;}
  if(sp>90){const s=v>=0?1:-1,ca=Math.cos(c.a),sa=Math.sin(c.a);knock(p,c.vx*.75-sa*s*60,c.vy*.75+ca*s*60);c.vx*=.93;c.vy*=.93;
    if(c.drv==='P'){crime(p.kind==='cop'?1.2:.5,p.x,p.y,p.kind==='cop');S.st.peds++;vib(20);}}
  else{const s=v>=0?1:-1,ca=Math.cos(c.a),sa=Math.sin(c.a);p.x+=-sa*s*4;p.y+=ca*s*4;if(p.st==='walk'&&p.kind!=='cop'){p.st='flee';p.t=1.5;p.fx=c.x;p.fy=c.y;}}}
function ejectDriver(c,burning){const ca=Math.cos(c.a),sa=Math.sin(c.a),o=c.t.w/2+12;
  let x=c.x+sa*o,y=c.y-ca*o;if(circleWorld(x,y,7)){x=c.x-sa*o;y=c.y+ca*o;}
  const p=mkPed(x,y,c.type==='police'?'cop':'civ');
  if(c.type==='police'){p.copCar=c;p.st=WL.lvl>0?'chase':'walk';}else{p.st='flee';p.t=rnd(3,5);p.fx=c.x;p.fy=c.y;}
  if(c.mis)p.mis=c.mis;
  c.drv=null;if(c.ai)c.ai=null;return p;}
/* ---------------- PROIETTILI ---------------- */
function shoot(x,y,a,w,own){buls.push({x,y,px:x,py:y,vx:Math.cos(a)*w.spd,vy:Math.sin(a)*w.spd,life:.42,dmg:w.dmg,own});
  part({x:x+Math.cos(a)*6,y:y+Math.sin(a)*6,vx:0,vy:0,life:.06,t:0,ty:'flash',s:16});sfxShot(own==='P'?1:.55,x,y);alarmPeds(x,y,340);
  if(own==='P'){let cop=false;for(const c of cars)if(c.type==='police'&&!c.dead&&c.drv&&D2(c.x,c.y,x,y)<650*650){cop=true;break;}if(cop)crime(.2,x,y,true);}}
function bulUpd(dt){for(let i=buls.length-1;i>=0;i--){const b=buls[i];b.life-=dt;b.px=b.x;b.py=b.y;let hit=false;
  const steps=Math.ceil(Math.hypot(b.vx,b.vy)*dt/10),sx=b.vx*dt/steps,sy=b.vy*dt/steps;
  for(let s=0;s<steps&&!hit;s++){b.x+=sx;b.y+=sy;const tx=Math.floor(b.x/T),ty=Math.floor(b.y/T);
    if(!inMap(tx,ty)||map[ti(tx,ty)]===BL){hit=true;sparks(b.x-sx,b.y-sy,3);break;}
    for(const c of cars){if(c.drv==='P'&&b.own==='P')continue;if(Math.abs(c.x-b.x)>48||Math.abs(c.y-b.y)>48)continue;
      const dx=b.x-c.x,dy=b.y-c.y,ca=Math.cos(c.a),sa=Math.sin(c.a),u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
      if(Math.abs(u)<c.t.l/2&&Math.abs(v)<c.t.w/2){hit=true;carDamage(c,b.dmg*.45,b.own==='P'?'P':null);sparks(b.x,b.y,4);sfxPing(b.x,b.y);
        if(b.own==='P'){if(c.type==='police'&&c.drv)crime(.5,c.x,c.y,true);if(c.ai&&c.ai.mode==='traffic')c.ai.panic=4;}break;}}
    if(hit)break;
    for(const p of peds){if(p.st==='down')continue;if(Math.abs(p.x-b.x)<9&&Math.abs(p.y-b.y)<9){hit=true;p.hp-=b.dmg;knock(p,b.vx*.09,b.vy*.09);if(p.hp<=0)p.t+=6;
      if(b.own==='P')crime(p.kind==='cop'?1.1:.45,p.x,p.y,p.kind==='cop');break;}}
    if(hit)break;
    if(b.own!=='P'&&!P.car&&P.ped&&!P.dead&&Math.abs(P.ped.x-b.x)<9&&Math.abs(P.ped.y-b.y)<9){hit=true;hurtPlayer(b.dmg);}}
  if(hit||b.life<=0){buls[i]=buls[buls.length-1];buls.pop();}}}
