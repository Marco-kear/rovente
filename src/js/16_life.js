/* ---------------- VITA IN CITTÀ: ognuno ha i suoi impegni ----------------
   Le persone vanno al bar, al ristorante e a fare la spesa (ed escono con le buste), tornano a casa,
   aspettano l'autobus e ci salgono, parcheggiano l'auto e vanno a piedi, riprendono l'auto parcheggiata,
   si siedono sulle panchine, chiacchierano, telefonano, si fermano a guardare un incidente e chiamano la polizia. */
const LIFE_ST={enemy:1,follow:1,board2:1,fight:1,goal:1,sit:1,wait:1,board:1,chat:1,gawk:1,call:1,hands:1,work:1,inside:1,lie:1};
let STOPS=[],BENCH=[];const STOPT=new Map();let DOORIDX=null;
function genLife(){STOPS=PROPS.filter(p=>p.t==='stop');BENCH=PROPS.filter(p=>p.t==='bench');
  for(const s of STOPS){const d=Math.round((((s.a%TAU)+TAU)%TAU)/(Math.PI/2))%4;s.d=d;s.n=0;const tx=Math.floor(s.x/T)+D4[d][0],ty=Math.floor(s.y/T)+D4[d][1];
    for(let k=-1;k<=1;k++){const ax=tx+(d%2===0?0:k),ay=ty+(d%2===0?k:0);if(inMap(ax,ay)&&isRoad(ax,ay))STOPT.set(ti(ax,ay),s);}}
  DOORIDX=[];for(let i=0;i<CXN*CYN;i++)DOORIDX.push([]);for(const o of DOORS){const cx=Math.floor(o.ox/CW),cy=Math.floor(o.oy/CW);if(cx>=0&&cy>=0&&cx<CXN&&cy<CYN)DOORIDX[cy*CXN+cx].push(o);}}
const OPEN={bar:[6,24.5],risto:[11.5,15.5,19,24],super:[8,21],negozio:[9,20],palestra:[7,22],banca:[8.5,17],cinema:[15,24.5],uffici:[8,19],hotel:[0,24],terminal:[0,24],casa:[0,24],chiesa:[7,19]};
function openNow(I){const o=OPEN[I.use];if(!o)return false;const h=ENV.tod;for(let k=0;k<o.length;k+=2)if(h>=o[k]&&h<o[k+1])return true;return false;}
function doorsNear(x,y,r,fn){const out=[],cx0=Math.floor((x-r)/CW),cx1=Math.floor((x+r)/CW),cy0=Math.floor((y-r)/CW),cy1=Math.floor((y+r)/CW);
  for(let cy=Math.max(0,cy0);cy<=Math.min(CYN-1,cy1);cy++)for(let cx=Math.max(0,cx0);cx<=Math.min(CXN-1,cx1);cx++)for(const o of DOORIDX[cy*CXN+cx]){if(D2(o.ox,o.oy,x,y)<r*r&&(!fn||fn(INTS[o.I],o)))out.push(o);}return out;}
/* percorso a piedi: marciapiedi e strisce preferiti, la strada si attraversa solo se serve */
const PWN=56,PDIST=new Float32Array(PWN*PWN),PPREV=new Int32Array(PWN*PWN),HP=[];
function pCostT(i){return tRd[i]?4.5:pCost(map[i]);}
function pCost(t){return t===SW||t===PZ||t===PD||t===SD||t===DK?1:t===PK||t===DT||t===VN?1.4:t===G||t===TR||t===FL?1.8:t===RK||t===NV?2.6:t===RD?4.5:0;}
function hpush(d,i){HP.push([d,i]);let k=HP.length-1;while(k>0){const q=(k-1)>>1;if(HP[q][0]<=HP[k][0])break;[HP[q],HP[k]]=[HP[k],HP[q]];k=q;}}
function hpop(){const top=HP[0],last=HP.pop();if(HP.length){HP[0]=last;let k=0;for(;;){const l=k*2+1,r=l+1;let m=k;if(l<HP.length&&HP[l][0]<HP[m][0])m=l;if(r<HP.length&&HP[r][0]<HP[m][0])m=r;if(m===k)break;[HP[m],HP[k]]=[HP[k],HP[m]];k=m;}}return top;}
function findPath(x0,y0,x1,y1){const sx=Math.floor(x0/T),sy=Math.floor(y0/T),gx=Math.floor(x1/T),gy=Math.floor(y1/T);
  if(Math.abs(sx-gx)>=PWN/2-2||Math.abs(sy-gy)>=PWN/2-2)return null;if(sx===gx&&sy===gy)return[{x:x1,y:y1}];
  const ox=Math.floor((sx+gx)/2)-PWN/2,oy=Math.floor((sy+gy)/2)-PWN/2,L=(x,y)=>(y-oy)*PWN+(x-ox);
  PDIST.fill(1e9);HP.length=0;const s=L(sx,sy),g=L(gx,gy);PDIST[s]=0;PPREV[s]=-1;hpush(0,s);let found=false,n=0;
  while(HP.length&&n<4000){const[d,i]=hpop();n++;if(d>PDIST[i])continue;if(i===g){found=true;break;}const x=i%PWN+ox,y=(i/PWN|0)+oy;
    for(let k=0;k<4;k++){const nx=x+D4[k][0],ny=y+D4[k][1];if(nx<ox||ny<oy||nx>=ox+PWN||ny>=oy+PWN||!inMap(nx,ny))continue;const c=pCostT(ti(nx,ny));if(!c)continue;
      const j=L(nx,ny),nd=d+c;if(nd<PDIST[j]){PDIST[j]=nd;PPREV[j]=i;hpush(nd,j);}}}
  if(!found)return null;const pts=[];let i=PPREV[g];while(i>=0&&i!==s){pts.push({x:(i%PWN+ox+.5)*T+rnd(-10,10),y:((i/PWN|0)+oy+.5)*T+rnd(-10,10)});i=PPREV[i];}
  pts.reverse();pts.push({x:x1,y:y1});return pts;}
function goTo(p,x,y,goal){const path=findPath(p.x,p.y,x,y);if(!path)return false;p.st='goal';p.goal=goal;p.path=path;p.pi=0;p.gT=0;p.blk=0;return true;}
function stepTo(p,x,y,sp,dt){const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy);if(d<1)return 0;p.a=Math.atan2(dy,dx);const v=Math.min(sp,d/dt);const hit=pedMove(p,dx/d*v,dy/d*v,dt);p.moving=true;p.ph+=dt*v*.11;
  if(hit){p.blk=(p.blk||0)+dt;}else p.blk=Math.max(0,(p.blk||0)-dt);return d;}
const say=(p,txt,dur)=>{p.say=txt;p.sayT=gt+(dur||2.5);};
const CHAT=['Hai visto che caldo oggi?','Il traffico è impossibile!','Dove vai di bello?','Domani dicono che piove.','Ci vediamo al bar più tardi?','Mio cugino ha comprato un taxi.','Questa città non dorme mai.',
  'Hai sentito la radio stamattina?','Che prezzi al mercato!','Stasera c’è il film al Cinema Astra.','Hanno aperto una pizzeria nuova.','Sono in ritardo, come sempre!','Bella giornata, vero?','Mi sa che ha ragione lei.'];
const PHONE=['Sì, sto arrivando!','No, non ho fretta...','Te lo richiamo dopo.','Ma dai! Davvero?','Pronto? Pronto?!','Compro io il pane.','Sono in centro, tra poco arrivo.'];
const GAWK=['Oddio!','Chiamate un’ambulanza!','Ho visto tutto!','Poverino...','Qualcuno lo aiuti!','Che disastro...','Non si muove!'];
/* sceglie cosa fare (chiamato quando una persona finisce un tratto di marciapiede) */
function lifePick(p){if(p.inB!=null||p.kind!=='civ'||p.fareP)return false;if(p.nextG==null)p.nextG=gt+rnd(3,14);if(gt<p.nextG)return false;p.nextG=gt+rnd(10,26);
  const h=ENV.tod,night=h<6.5||h>22.5;
  // curiosi intorno a feriti e incidenti
  for(const q of peds)if((q.st==='hurt'||q.st==='dead')&&q.inB==null&&(q.gawk||0)<5&&D2(q.x,q.y,p.x,p.y)<300*300&&R()<.75){const a=R()*TAU,r=rnd(36,56);
    if(goTo(p,q.x+Math.cos(a)*r,q.y+Math.sin(a)*r,{t:'gawk',q})){q.gawk=(q.gawk||0)+1;return true;}}
  // due chiacchiere con chi passa
  if(R()<.18){for(const q of peds){if(q===p||q.kind!=='civ'||q.st!=='walk'||q.inB!=null||q.mis||D2(q.x,q.y,p.x,p.y)>70*70)continue;const t=rnd(7,14);
      p.st=q.st='chat';p.mate=q;q.mate=p;p.t=q.t=t;p.chatT=q.chatT=gt+rnd(.3,1.5);return true;}}
  const r=R()*(night?.75:1);
  if(r<(night?.42:.12)){const ds=doorsNear(p.x,p.y,560,I=>I.use==='casa'||I.use==='hotel');if(ds.length){const o=pick(ds);if(goTo(p,o.ox,o.oy,{t:'home',o}))return true;}}
  if(r<.40){const ds=doorsNear(p.x,p.y,600,I=>SHOPUSE[I.use]&&I.use!=='ospedale'&&I.use!=='uffici'&&openNow(I));if(ds.length){const o=pick(ds);if(goTo(p,o.ox,o.oy,{t:'enter',o}))return true;}}
  else if(r<.53){let best=null,bd=520*520;for(const s of STOPS){const d=D2(s.x,s.y,p.x,p.y);if(d<bd&&s.n<5){bd=d;best=s;}}
    if(best){const ca=Math.cos(best.a),sa=Math.sin(best.a),l=rnd(-22,22);if(goTo(p,best.x-ca*14-sa*l,best.y-sa*14+ca*l,{t:'stop',s:best})){best.n++;return true;}}}
  else if(r<.62){let best=null,bd=450*450;for(const b of BENCH){const d=D2(b.x,b.y,p.x,p.y);if(d<bd&&!(b.occ&&!b.occ.gone&&b.occ.st==='sit')){bd=d;best=b;}}
    if(best&&goTo(p,best.x,best.y,{t:'bench',b:best})){best.occ=p;return true;}}
  else if(r<.72){let best=null,bd=430*430;for(const s of slots){const c=s.car;if(!c||!c.parked||c.drv||c.mis||c.keep||c.dead||c.gone||c.claim&&!c.claim.gone&&c.claim.goal&&c.claim.goal.c===c)continue;const d=D2(c.x,c.y,p.x,p.y);if(d<bd){bd=d;best=c;}}
    if(best){const sa=Math.sin(best.a),ca=Math.cos(best.a),o=best.t.w/2+12;let x=best.x+sa*o,y=best.y-ca*o;if(circleWorld(x,y,7)){x=best.x-sa*o;y=best.y+ca*o;}
      if(goTo(p,x,y,{t:'car',c:best})){best.claim=p;return true;}}}
  else if(r<.82){p.phone=gt+rnd(8,18);say(p,pick(PHONE),2.5);}
  return false;}
function lifeEnd(p){if(p.goal){const g=p.goal;if(g.t==='bench'&&g.b.occ===p)g.b.occ=null;if(g.t==='stop')g.s.n=Math.max(0,g.s.n-1);if(g.t==='car'&&g.c.claim===p)g.c.claim=null;if(g.t==='gawk'&&g.q)g.q.gawk=Math.max(0,(g.q.gawk||1)-1);}
  p.goal=null;p.path=null;p.st='walk';p.gx=null;p.moving=true;p.sit=false;}
function lifeUpd(p,dt){const g=p.goal;
  switch(p.st){
  case'follow':case'board2':if(p.hench){crewBrain(p,dt);return;}p.st='walk';return;
  case'fight':fightBrain(p,dt);return;
  case'enemy':enemyBrain(p,dt);return;
  case'goal':{p.gT+=dt;if(!p.path||p.gT>70){lifeEnd(p);return;}
    const w=p.path[p.pi],tile=map[ti(Math.floor(p.x/T),Math.floor(p.y/T))],sp=p.sp*(tile===RD?1.45:1);
    const d=stepTo(p,w.x,w.y,sp,dt);if(p.blk>1.2){p.blk=0;p.pi++;}
    if(d<12)p.pi++;if(p.pi<p.path.length)return;p.path=null;arrive(p);return;}
  case'gawk':{p.moving=false;const q=g&&g.q;if(!q||q.gone||!isDown(q)||(p.t-=dt)<=0){lifeEnd(p);return;}p.a=Math.atan2(q.y-p.y,q.x-p.x);
    if(R()<dt*.25&&!(p.sayT>gt))say(p,pick(GAWK),2.2);if(R()<dt*.05&&!p.phone)p.phone=gt+6;return;}
  case'sit':{p.moving=false;p.sit=true;if((p.t-=dt)<=0){lifeEnd(p);return;}if(R()<dt*.03&&!(p.phone>gt))p.phone=gt+rnd(6,12);return;}
  case'wait':{p.moving=false;const s=g.s;p.a=s.a;if((p.t-=dt)<=0){lifeEnd(p);return;}
    if(s.bus&&!s.bus.gone&&s.bus.ai&&s.bus.ai.halt>0&&D2(s.bus.x,s.bus.y,p.x,p.y)<170*170){p.st='board';p.bus=s.bus;p.t=6;}return;}
  case'board':{const b=p.bus;if(!b||b.gone||b.dead||!b.ai||b.drv==='P'||(p.t-=dt)<=0||!(b.ai.halt>0)&&cspd(b)>30){lifeEnd(p);return;}
    const d=stepTo(p,b.x,b.y,p.sp*1.5,dt);if(d<b.t.w/2+18){b.pass=(b.pass||0)+1;lifeEnd(p);removePed(p);}return;}
  case'chat':{p.moving=false;const q=p.mate;if(!q||q.gone||q.st!=='chat'||(p.t-=dt)<=0){p.mate=null;lifeEnd(p);return;}p.a=Math.atan2(q.y-p.y,q.x-p.x);
    if(gt>p.chatT){p.chatT=gt+rnd(3.5,5.5);q.chatT=gt+rnd(1.8,2.6);say(p,pick(CHAT),2.4);}return;}
  case'call':{p.moving=false;p.phone=gt+1;p.a=Math.atan2(p.fy-p.y,p.fx-p.x);if((p.t-=dt)<-1.5){p.st='flee';p.t=2;}return;}
  case'hands':{p.moving=false;p.hands=true;if((p.t-=dt)<=0){p.hands=false;p.st=p.staff?'work':'walk';}return;}
  case'work':{p.moving=false;if(p.spot&&D2(p.x,p.y,p.spot.x,p.spot.y)>16){stepTo(p,p.spot.x,p.spot.y,50,dt);return;}
    if(p.spot)p.a=p.spot.a;if(P.ped&&!P.car&&P.ped.inB===p.inB&&D2(P.ped.x,P.ped.y,p.x,p.y)<120*120)p.a=Math.atan2(P.ped.y-p.y,P.ped.x-p.x);return;}
  case'lie':{p.moving=false;p.sit=true;if(p.spot)p.a=p.spot.a;return;}
  case'inside':{insideUpd(p,dt);return;}}}
function arrive(p){const g=p.goal;if(!g){lifeEnd(p);return;}
  if(g.t==='enter'){const I=INTS[g.o.I];lifeEnd(p);enterInt(p,I,g.o);return;}
  if(g.t==='home'){lifeEnd(p);if(inView(p.x,p.y,40)){p.inB=g.o.I;p.st='inside';p.t=0;p.home=1;p.door=g.o;p.x=g.o.ix;p.y=g.o.iy;}else removePed(p);return;}
  if(g.t==='stop'){p.st='wait';p.t=rnd(45,100);p.moving=false;return;}
  if(g.t==='bench'){const b=g.b;p.x=b.x;p.y=b.y;p.st='sit';p.t=rnd(15,40);p.a=b.a+Math.PI/2;return;}
  if(g.t==='gawk'){p.st='gawk';p.t=rnd(14,30);return;}
  if(g.t==='car'){const c=g.c;if(c.claim===p&&c.parked&&!c.drv&&!c.gone&&!c.dead&&D2(c.x,c.y,p.x,p.y)<60*60){lifeEnd(p);removePed(p);carLeave(c);return;}lifeEnd(p);return;}
  lifeEnd(p);}
/* dentro i locali */
function enterInt(p,I,o){if(!I.gen)genInterior(I);p.inB=I.id;p.x=o.ix;p.y=o.iy;p.st='inside';p.door=o;p.leave=0;p.phone=0;p.home=0;
  const want=I.use==='bar'||I.use==='risto'||I.use==='cinema'||I.use==='chiesa'||I.use==='banca'?'seat':I.use==='super'||I.use==='negozio'||I.use==='palestra'||I.use==='armeria'||I.use==='terminal'?'shop':null;
  const free=I.spots.filter(s=>(!s.used||s.used.gone||s.used.inB!==I.id)&&(want?s.kind===want:s.kind!=='staff'&&s.kind!=='bed'));
  p.spot=free.length?pick(free):null;if(p.spot)p.spot.used=p;
  p.t={bar:rnd(14,30),risto:rnd(30,60),super:rnd(18,32),negozio:rnd(12,25),cinema:rnd(40,80),palestra:rnd(30,50),chiesa:rnd(20,40)}[I.use]||rnd(15,40);
  if((!curI||curI.id!==I.id)&&p.spot){p.x=p.spot.x;p.y=p.spot.y;}}
function insideUpd(p,dt){const I=INTS[p.inB];if(!I){p.inB=null;lifeEnd(p);return;}const vis=curI===I;
  if(p.home){if(!vis){removePed(p);return;}const sp=I.spots.find(s=>s.kind==='seat'||s.kind==='bed');p.home=0;p.spot=sp&&(!sp.used||sp.used.gone)?sp:null;if(p.spot)p.spot.used=p;p.t=rnd(30,80);}
  if(!vis){p.moving=false;p.t-=dt;if(p.t<=0)leaveHidden(p,I);return;}
  if(!p.leave){p.t-=dt;if(p.spot){const d=D2(p.x,p.y,p.spot.x,p.spot.y);if(d>14*14){stepTo(p,p.spot.x,p.spot.y,p.sp,dt);if(p.blk>2){p.x=p.spot.x;p.y=p.spot.y;p.blk=0;}return;}
      p.moving=false;p.a=p.spot.kind==='seat'||p.spot.kind==='bed'?p.spot.a:p.a;p.sit=p.spot.kind==='seat';
      if(p.spot.kind==='shop'&&R()<dt*.12){const o=I.spots.filter(s=>s.kind==='shop'&&(!s.used||s.used.gone||s.used.inB!==I.id));if(o.length){p.spot.used=null;p.spot=pick(o);p.spot.used=p;p.sit=false;}}}
    else{p.moving=false;}
    if(p.t<=0){p.sit=false;if(p.spot&&p.spot.used===p)p.spot.used=null;p.spot=null;p.leave=I.cassa&&(I.use==='super'||I.use==='negozio')?1:2;p.pay=0;}return;}
  if(p.leave===1){const d=stepTo(p,I.cassa.x,I.cassa.y,p.sp,dt);if(d<20||p.blk>2){p.moving=false;p.pay+=dt;if(p.pay>2){p.leave=2;p.bag=pick(['#f4f1ea','#e94e3c','#f2c230','#3fa35a']);}}return;}
  const o=p.door||I.doors[0];if(!o){removePed(p);return;}
  if(p.leave===2){const d=stepTo(p,o.ix,o.iy,p.sp,dt);if(d<12||p.blk>2.5){p.leave=3;if(p.blk>2.5){p.x=o.ix;p.y=o.iy;}p.blk=0;}return;}
  stepTo(p,o.ox,o.oy,p.sp,dt);if(p.inB==null){p.st='walk';p.gx=null;p.leave=0;p.nextG=gt+rnd(15,30);}else if(p.blk>2){p.x=o.ox;p.y=o.oy;p.inB=null;p.st='walk';p.gx=null;}}
function leaveHidden(p,I){if(p.spot&&p.spot.used===p)p.spot.used=null;p.spot=null;const o=p.door||I.doors[0];if(!o){removePed(p);return;}
  p.inB=null;p.x=o.ox;p.y=o.oy;p.a=o.d*Math.PI/2;p.st='walk';p.gx=null;p.sit=false;p.leave=0;p.nextG=gt+rnd(15,30);if(I.use==='super'||I.use==='negozio')p.bag=pick(['#f4f1ea','#e94e3c','#f2c230','#3fa35a']);}
function insideIdle(p,dt){if(p.staff){p.st=p.kind==='cop'?'idle':'work';p.moving=false;if(p.kind==='cop'&&WL.lvl>0&&MODE==='play'&&copSees(p.x,p.y,320)){p.st='chase';say(p,'Fermo! Polizia!',2);}return;}p.st='inside';p.leave=2;p.door=p.door||INTS[p.inB].doors[0];}
function fleeInside(p,dt){const I=INTS[p.inB];let o=null,bd=1e12;for(const d of I.doors){const q=D2(d.x,d.y,p.x,p.y);if(q<bd){bd=q;o=d;}}p.t-=dt;
  if(p.staff){p.moving=false;p.hands=true;if(p.t<=0){p.hands=false;p.st=p.kind==='cop'?'idle':'work';}return;}
  if(!o){p.moving=false;return;}const tx=D2(p.x,p.y,o.ix,o.iy)<20*20||p.fl2?o.ox:o.ix,ty=tx===o.ox?o.oy:o.iy;if(tx===o.ox)p.fl2=1;
  stepTo(p,tx,ty,150,dt);if(p.blk>1.5){p.x=o.ix;p.y=o.iy;p.blk=0;p.fl2=1;}if(p.inB==null){p.fl2=0;p.t=Math.max(p.t,2.5);p.fx=o.x;p.fy=o.y;}}
/* gente che esce dai portoni e dai negozi */
function spawnFromDoor(f){for(let k=0;k<6;k++){const a=R()*TAU,r=rnd(380,950),ds=doorsNear(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,260);if(!ds.length)continue;const o=pick(ds),I=INTS[o.I];
    if(I.use!=='casa'&&I.use!=='hotel'&&!openNow(I))continue;if(circleWorld(o.ox,o.oy,7))continue;const p=mkPed(o.ox,o.oy,'civ');p.a=o.d*Math.PI/2;p.dir=o.d;p.nextG=gt+rnd(10,25);
    if((I.use==='super'||I.use==='negozio')&&R()<.7)p.bag=pick(['#f4f1ea','#e94e3c','#f2c230','#3fa35a']);return true;}return false;}
/* AUTOBUS: si fermano alle fermate, la gente scende e sale */
function busStop(c,dt,tx,ty,vmax){const ai=c.ai;if(c.pass==null)c.pass=rndi(2,9);
  if(ai.halt>0){ai.halt-=dt;if(ai.halt<=0){ai.lastStop=gt;if(ai.stopAt)ai.stopAt.bus=null;ai.stopAt=null;}return 0;}
  if(gt-(ai.lastStop||0)<12)return vmax;const s=STOPT.get(ti(tx,ty));if(!s)return vmax;
  if(ai.skip===s)return vmax;if(!(s.n>0||c.pass>0&&R()<.6)){ai.skip=s;ai.lastStop=gt-6;return vmax;}
  const sx=s.x+Math.cos(s.a)*46,sy=s.y+Math.sin(s.a)*46,fwd=(sx-c.x)*Math.cos(c.a)+(sy-c.y)*Math.sin(c.a),dd=Math.hypot(sx-c.x,sy-c.y);
  if(dd>110)return vmax;if(fwd<-30){ai.skip=s;return vmax;}
  if(fwd<14||cspd(c)<12&&fwd<50){ai.halt=rnd(4,6);ai.stopAt=s;s.bus=c;ai.skip=s;busArrive(c,s);return 0;}
  return Math.min(vmax,Math.max(10,fwd*1.8));}
function busArrive(c,s){if(!inView(c.x,c.y,300))return;const n=Math.min(c.pass,rndi(0,3));c.pass-=n;
  for(let k=0;k<n;k++)setTimeout(()=>{if(c.gone)return;const ca=Math.cos(s.a),sa=Math.sin(s.a),p=mkPed(s.x-ca*4+(-sa)*rnd(-20,20),s.y-sa*4+ca*rnd(-20,20),'civ');p.a=s.a+Math.PI;p.nextG=gt+rnd(4,12);},600+k*700);}
/* AUTO: parcheggiano e ripartono */
const PARKABLE={pulce:1,berlina:1,saetta:1,pickup:1,furgone:1,jeep:1,bestia:1,limo:1};
function parkCheck(c,dt){const ai=c.ai;if(!PARKABLE[c.type]||c.mis||c.drv!=='ai'||ai.flee||ai.panic>0)return false;if(gt<(ai.pkT||(ai.pkT=gt+rnd(4,12))))return false;ai.pkT=gt+rnd(4,9);
  const f=focus();if(R()>.25||D2(c.x,c.y,f.x,f.y)>1100*1100)return false;
  let best=null,bd=300*300;for(const s of slots){if(s.car||!s.st)continue;const d=D2(s.x,s.y,c.x,c.y);if(d<bd&&los(c.x,c.y,s.x,s.y)){let free=true;for(const o of cars)if(o!==c&&D2(o.x,o.y,s.x,s.y)<46*46){free=false;break;}if(free){bd=d;best=s;}}}
  if(!best)return false;best.car=c;c.slot=best;c.ai={mode:'park',slot:best,t:0,stuck:0,rev:0,fin:0};return true;}
function backToTraffic(c){const tx=Math.floor(c.x/T),ty=Math.floor(c.y/T),ld=inMap(tx,ty)?laneDirAt(tx,ty):-1;trafficAI(c,ld>=0?ld:Math.round(((c.a%TAU)+TAU)%TAU/(Math.PI/2))%4,rnd(150,200));}
function aiPark(c,dt){const ai=c.ai,s=ai.slot;ai.t+=dt;
  if(s.car!==c||ai.t>14){if(s.car===c)s.car=null;c.slot=null;backToTraffic(c);return;}
  const d=Math.hypot(s.x-c.x,s.y-c.y);
  if(d<26||ai.fin){ai.fin=1;const k=Math.min(1,dt*2.5);c.x+=(s.x-c.x)*k;c.y+=(s.y-c.y)*k;const ta=Math.abs(angDiff(s.a,c.a))<Math.PI/2?s.a:s.a+Math.PI;c.a+=angDiff(ta,c.a)*k;c.vx*=.85;c.vy*=.85;c.thr=0;c.hb=true;c.steer=0;
    if(d<2.5){c.x=s.x;c.y=s.y;c.a=ta;c.vx=c.vy=0;c.parked=true;c.drv=null;c.ai=null;c.siren=false;parkedDriver(c);}return;}
  const ad=Math.abs(steerTo(c,s.x,s.y,2.6)),vmax=Math.min(85,d*1.3)*(ad>1?.5:1);c.hb=false;c.thr=clamp((vmax-c.vf)/40,-1,1);
  if(c.thr>.2&&cspd(c)<8){ai.stuck+=dt;if(ai.stuck>1.6){ai.rev=.8;ai.stuck=0;}}if(ai.rev>0){ai.rev-=dt;c.thr=-.8;c.steer=-c.steer;}}
function parkedDriver(c){const ca=Math.cos(c.a),sa=Math.sin(c.a),o=c.t.w/2+11;let x=c.x+sa*o,y=c.y-ca*o;if(circleWorld(x,y,7)){x=c.x-sa*o;y=c.y+ca*o;}if(circleWorld(x,y,7))return;
  const p=mkPed(x,y,'civ');p.nextG=gt+30;const ds=doorsNear(x,y,650,I=>SHOPUSE[I.use]&&I.use!=='uffici'&&openNow(I)||I.use==='casa');
  if(ds.length){const o=pick(ds);if(goTo(p,o.ox,o.oy,{t:INTS[o.I].use==='casa'?'home':'enter',o}))return;}p.st='walk';}
function carLeave(c){c.parked=false;c.claim=null;if(c.slot){c.slot.car=null;c.slot.st=2;c.slot=null;}c.drv='ai';
  const sx=Math.floor(c.x/T),sy=Math.floor(c.y/T),seen=new Map([[ti(sx,sy),-1]]),q=[[sx,sy]];let goal=null;
  for(let h=0;h<q.length&&h<300;h++){const[x,y]=q[h];if(isRoad(x,y)&&laneDirAt(x,y)>=0){goal=[x,y];break;}
    for(let k=0;k<4;k++){const nx=x+D4[k][0],ny=y+D4[k][1];if(!inMap(nx,ny)||solidCar(nx,ny)||seen.has(ti(nx,ny))||Math.abs(nx-sx)>7||Math.abs(ny-sy)>7)continue;seen.set(ti(nx,ny),ti(x,y));q.push([nx,ny]);}}
  if(!goal){backToTraffic(c);return;}const path=[];let i=ti(goal[0],goal[1]);while(i>=0){path.push({x:(i%MW+.5)*T,y:((i/MW|0)+.5)*T});i=seen.get(i);}path.reverse();path.shift();
  c.ai={mode:'leave',path,pi:0,t:0,stuck:0,rev:0};sfxHorn&&R()<.2&&sfxHorn(c.x,c.y);}
function aiLeave(c,dt){const ai=c.ai;ai.t+=dt;const w=ai.path[ai.pi];if(!w||ai.t>16){backToTraffic(c);return;}
  const d=Math.hypot(w.x-c.x,w.y-c.y);if(d<30){ai.pi++;if(ai.pi>=ai.path.length){backToTraffic(c);return;}}
  const ob=obstacleAhead(c,40);const ad=Math.abs(steerTo(c,w.x,w.y,2.6));let vmax=ad>1?35:75;if(ob)vmax=Math.min(vmax,Math.max(0,(ob.g-12)*1.5));c.hb=vmax<4&&c.vf<20;c.thr=c.hb?0:clamp((vmax-c.vf)/40,-1,1);
  if(c.thr>.2&&cspd(c)<8&&!ob){ai.stuck+=dt;if(ai.stuck>1.6){ai.rev=.8;ai.stuck=0;}}if(ai.rev>0){ai.rev-=dt;c.thr=-.8;c.steer=-c.steer;}}
/* aggiornamenti di contorno */
let lifeT=0;
function lifeWorld(dt){if((lifeT-=dt)>0)return;lifeT=1;for(const s of STOPS){s.n=0;if(s.bus&&(s.bus.gone||!s.bus.ai||!(s.bus.ai.halt>0)))s.bus=null;}
  for(const p of peds)if(p.goal&&p.goal.t==='stop'&&(p.st==='goal'||p.st==='wait'))p.goal.s.n++;}
/* fumetti */
function drawBubbles(){const f=focus();let n=0;ctx.font="700 13px 'Barlow Condensed',sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';
  const list=[];for(const p of peds)if(p.sayT>gt&&pedVis(p)&&inView(p.x,p.y,80))list.push(p);if(P.ped&&P.ped.sayT>gt)list.push(P.ped);
  list.sort((a,b)=>D2(a.x,a.y,f.x,f.y)-D2(b.x,b.y,f.x,f.y));
  for(const p of list){if(n++>6)break;const a=Math.min(1,(p.sayT-gt)*3),w=ctx.measureText(p.say).width+14,x=p.x,y=p.y-34;ctx.globalAlpha=a;
    ctx.fillStyle='rgba(255,255,255,.95)';rr(ctx,x-w/2,y-11,w,22,8);ctx.fill();ctx.beginPath();ctx.moveTo(x-5,y+10);ctx.lineTo(x+3,y+10);ctx.lineTo(x-2,y+18);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;rr(ctx,x-w/2,y-11,w,22,8);ctx.stroke();ctx.fillStyle='#1a1620';ctx.fillText(p.say,x,y+1);}
  ctx.globalAlpha=1;}
function pedVis(p){return p.inB==null||(curI!=null&&p.inB===curI.id);}
