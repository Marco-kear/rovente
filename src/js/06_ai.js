/* ---------------- TRAFFICO: corsie a destra, svolte agli incroci ---------------- */
const DIRS=D4; // 0 est, 1 sud, 2 ovest, 3 nord (angolo = dir*90°)
function laneCoord(dir,tx,ty){if(!inMap(tx,ty))return null;const i=ti(tx,ty);
  if(dir===1||dir===3){const k=tV[i];if(k<0)return null;return(VR[k].x+(dir===1?.5:1.5))*T;}
  const k=tH[i];if(k<0)return null;return(HR[k].y+(dir===0?1.5:.5))*T;}
function laneDirAt(tx,ty){const i=ti(tx,ty);if(tV[i]>=0&&tH[i]<0)return tx===VR[tV[i]].x?1:3;if(tH[i]>=0&&tV[i]<0)return ty===HR[tH[i]].y?2:0;return-1;}
function exitOK(p,nd){const tx=Math.floor(p.x/T),ty=Math.floor(p.y/T);if(!isRoad(tx,ty))return false;const b=tBr[ti(tx,ty)];if(b>=0&&bridgeLocked(b))return false;return laneCoord(nd,tx,ty)!=null;}
function trafficAI(c,dir,cruise){c.ai={mode:'traffic',dir,plan:[],ndir:dir,cruise:cruise||rnd(150,210),wait:0,stuck:0,rev:0,lost:0,panic:0,C:null,inX:false};c.drv=c.drv||'ai';}
function planTurn(c,nx,ny){const ai=c.ai,dir=ai.dir,i=ti(nx,ny),vx=VR[tV[i]].x,hy=HR[tH[i]].y,Cx=(vx+1)*T,Cy=(hy+1)*T,f=DIRS[dir],r=DIRS[(dir+1)%4];
  const P2=(u,v)=>({x:Cx+(f[0]*u+r[0]*v)*T,y:Cy+(f[1]*u+r[1]*v)*T});
  const opts=[];
  const st=P2(1.6,.5);if(exitOK(st,dir))opts.push({w:[P2(.9,.5),st],nd:dir,p:.5,v:999});
  const rt=P2(-.5,1.6);if(exitOK(rt,(dir+1)%4))opts.push({w:[P2(-.42,.56),P2(-.5,1.05),rt],nd:(dir+1)%4,p:.25,v:92});
  const lt=P2(.5,-1.6);if(exitOK(lt,(dir+3)%4))opts.push({w:[P2(.12,.5),P2(.5,-.05),P2(.5,-1),lt],nd:(dir+3)%4,p:.25,v:125});
  if(!opts.length){const ut=P2(-1.5,-.5);ai.plan=[P2(-.4,.4),P2(.4,0),P2(-.4,-.5),ut].map(p=>({x:p.x,y:p.y,v:70}));ai.ndir=(dir+2)%4;ai.C={x:Cx,y:Cy};return;}
  let tot=0;for(const o of opts)tot+=o.p;let r0=R()*tot,ch=opts[0];for(const o of opts){r0-=o.p;if(r0<=0){ch=o;break;}}
  if(ai.want!=null){const best=opts.find(o=>o.nd===ai.want);if(best)ch=best;}
  ai.plan=ch.w.map(p=>({x:p.x,y:p.y,v:ch.v}));ai.ndir=ch.nd;if(ch.nd!==dir){c.blinkS=ch.nd===(dir+1)%4?1:-1;c.blinkT=gt+4.5;}ai.C={x:Cx,y:Cy};ai.inX=false;ai.wait=0;ai.L=LIGHTS.get(ti(vx,hy))||null;}
function steerTo(c,x,y,k){const d=angDiff(Math.atan2(y-c.y,x-c.x),c.a);c.steer=clamp(d*(k||2.4),-1,1);return d;}
function obstacleAhead(c,look,skipDown){const ca=Math.cos(c.a),sa=Math.sin(c.a),hl=c.t.l/2,hw=c.t.w/2;let best=1e9,obj=null;
  const test=(x,y,hl2,hw2,o)=>{const dx=x-c.x,dy=y-c.y;if(Math.abs(dx)>look+hl+60||Math.abs(dy)>look+hl+60)return;const u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
    if(u>0&&Math.abs(v)<hw+hw2+5){const g=u-hl-hl2;if(g<look&&g<best){best=g;obj=o;}}};
  for(const o of cars)if(o!==c&&!o.gone)test(o.x,o.y,o.t.l/2,o.t.w/2,o);
  for(const p of peds)if(!(skipDown&&isDown(p)))test(p.x,p.y,6,6,p);
  if(P.ped&&!P.car&&!P.dead)test(P.ped.x,P.ped.y,6,6,P.ped);
  return obj?{g:best,o:obj}:null;}
function aiTraffic(c,dt){const ai=c.ai,tx=Math.floor(c.x/T),ty=Math.floor(c.y/T);
  if(ai.search){if(WL.lvl<=0){ai.search=false;c.siren=false;}else if(copSees(c.x,c.y,520)){chaseAI(c);return;}}let gx,gy,vmax=ai.cruise*(ai.panic>0?1.45:1);
  ai.panic=Math.max(0,ai.panic-dt);
  if(ai.plan.length){const w=ai.plan[0];gx=w.x;gy=w.y;vmax=Math.min(vmax,w.v);
    if(ai.C&&!ai.inX&&Math.abs(c.x-ai.C.x)<T*1.05&&Math.abs(c.y-ai.C.y)<T*1.05)ai.inX=true;
    if(ai.L&&!ai.inX&&!ai.flee&&ai.C){const dC=Math.hypot(c.x-ai.C.x,c.y-ai.C.y),ls=lightState(ai.L,ai.dir%2===1);if(ls===2||(ls===1&&dC>T*2.3))vmax=Math.min(vmax,Math.max(0,(dC-T*2.1)*1.4));}
    if(D2(c.x,c.y,w.x,w.y)<28*28){ai.plan.shift();if(!ai.plan.length){ai.dir=ai.ndir;ai.C=null;}}
    else if(ai.C&&!ai.inX&&ai.wait<2.5){ // precedenza: aspetta se l'incrocio è occupato
      const dd=Math.hypot(c.x-ai.C.x,c.y-ai.C.y);
      for(const o of cars){if(o===c||o.dead)continue;if(Math.abs(o.x-ai.C.x)<T*1.1&&Math.abs(o.y-ai.C.y)<T*1.1&&Math.abs(angDiff(o.a,c.a))>.5&&cspd(o)>8){if(dd<T*2.1){vmax=0;ai.wait+=dt;}break;}
        if(!ai.L&&o.ai&&o.ai.mode==='traffic'&&o.ai.C&&!o.ai.inX&&o.ai.C.x===ai.C.x&&o.ai.C.y===ai.C.y&&o.ai.dir===(ai.dir+3)%4&&dd<T*2.2){const od=Math.hypot(o.x-ai.C.x,o.y-ai.C.y);if(od<T*2.6&&od<dd+40){vmax=0;ai.wait+=dt;break;}}}}}
  if(!ai.plan.length){const f=DIRS[ai.dir];const lc=laneCoord(ai.dir,tx,ty);
    if(lc==null){ai.lost+=dt;const ld=inMap(tx,ty)?laneDirAt(tx,ty):-1;if(ld>=0)ai.dir=ld;gx=c.x+f[0]*90;gy=c.y+f[1]*90;vmax=Math.min(vmax,90);}
    else{ai.lost=0;if(f[0]){gx=c.x+f[0]*95;gy=lc;}else{gx=lc;gy=c.y+f[1]*95;}}
    const nx=tx+f[0],ny=ty+f[1];
    const n2x=nx+f[0],n2y=ny+f[1];
    if(!isX(tx,ty)&&!isX(nx,ny)&&isX(n2x,n2y))planTurn(c,n2x,n2y);
    else if(isX(nx,ny)&&!isX(tx,ty))planTurn(c,nx,ny);
    else if(!isRoad(nx,ny)&&isRoad(tx,ty)&&!isX(tx,ty)&&lc!=null){if(gridToRoad(c,tx,ty))return;ai.dir=(ai.dir+2)%4;}}
  const ob=obstacleAhead(c,40+Math.abs(c.vf)*.5);
  if(ob){const os=ob.o.vx!=null?Math.hypot(ob.o.vx,ob.o.vy):0;vmax=Math.min(vmax,Math.max(0,(ob.g-14)*1.6),ob.g<55?os:9e9);
    if(ob.g<45&&(ob.o===P.car||ob.o===P.ped)){ai.blk=(ai.blk||0)+dt;if(ai.blk>1.4&&gt-(ai.hornT||0)>3){ai.hornT=gt;sfxHorn(c.x,c.y);}}}else ai.blk=0;
  if(c.type==='bus'&&c.drv==='ai')vmax=busStop(c,dt,tx,ty,vmax);else if(parkCheck(c,dt))return;
  steerTo(c,gx,gy,2.6);
  const vf=c.vf;c.hb=false;
  if(vmax<4&&vf<20){c.thr=0;c.hb=true;}else c.thr=clamp((vmax-vf)/45,-1,1);
  if(c.thr>.3&&Math.abs(vf)<6&&!ob){ai.stuck+=dt;if(ai.stuck>4){ai.rev=.9;ai.stuck=0;}}else ai.stuck=Math.max(0,ai.stuck-dt);
  if(ai.rev>0){ai.rev-=dt;c.thr=-1;c.steer=-c.steer;}}
/* ---------------- RICERCATO: livello da 0 a 5 ---------------- */
const WL={heat:0,lvl:0,unseen:0,lx:0,ly:0,rep:null,seenT:0};
const WANT_N=[0,1,2,3,4,5];
const isCop=c=>c.type==='police'||c.type==='blindato';
function playerHidden(){return!P.car&&P.ped&&P.ped.inB!=null;}
/* la polizia ti vede solo da vicino e con la visuale libera (dentro un edificio non ti vede) */
function copSees(x,y,r){if(!inView(x,y,700)&&D2(x,y,cam.x,cam.y)>r*r*4)return false;const f=focus();if(SMOKES.length&&inSmoke(f.x,f.y)&&Math.hypot(f.x-x,f.y-y)>60)return false;const d=Math.hypot(f.x-x,f.y-y);if(playerHidden())return d<700&&intAt(x,y)===INTS[P.ped.inB]||d<40;if(d>r)return false;if(intAt(x,y))return false;return d<110||los(x,y,f.x,f.y);}
function anyCopSees(){for(const c of cars)if(isCop(c)&&c.drv&&!c.dead&&c.drv!=='P'&&copSees(c.x,c.y,c.ai&&c.ai.mode==='chase'?560:440))return true;
  for(const p of peds)if(p.kind==='cop'&&!isDown(p)&&copSees(p.x,p.y,380))return true;
  if(HELI&&!HELI.leave&&!playerHidden()){const f=focus();if(D2(HELI.x,HELI.y,f.x,f.y)<330*330)return true;}return false;}
function policeNear(x,y,r){for(const c of cars)if(isCop(c)&&c.drv&&c.drv!=='P'&&!c.dead&&D2(c.x,c.y,x,y)<r*r&&los(c.x,c.y,x,y))return true;for(const p of peds)if(p.kind==='cop'&&!isDown(p)&&D2(p.x,p.y,x,y)<r*r&&los(p.x,p.y,x,y))return true;return false;}
/* reato: conta solo se lo vede un poliziotto o se un testimone riesce a chiamare */
function crime(amt,x,y,always){if(MODE!=='play'||P.dead)return;
  if(always||policeNear(x,y,650)){addHeat(amt,x,y);return;}
  if(WL.rep){WL.rep.amt+=amt;return;}
  const cI=intAt(x,y),cid=cI?cI.id:null;let best=null,bd=460*460;for(const p of peds){if(p.kind!=='civ'||isDown(p)||(p.inB==null?null:p.inB)!==cid||p.st==='call')continue;const d=D2(p.x,p.y,x,y);if(d<bd&&los(p.x,p.y,x,y)){bd=d;best=p;}}
  if(!best)return;if(best.goal)lifeEnd(best);WL.rep={p:best,amt,x,y,t:gt+3.2};best.st='call';best.t=3.2;best.fx=x;best.fy=y;say(best,pick(['Pronto, polizia?!','Pronto? Venite subito!','Chiamo il 112!']),3);}
function reportUpd(){const r=WL.rep;if(!r)return;if(r.p.gone||isDown(r.p)||r.p.st!=='call'){WL.rep=null;if(!r.p.gone&&isDown(r.p))toast('Il testimone non ha fatto in tempo a chiamare',1600);return;}
  if(gt>=r.t){WL.rep=null;r.p.st='flee';r.p.t=3;addHeat(r.amt,r.x,r.y);}}
function addHeat(amt,x,y){const before=WL.lvl;WL.heat=Math.min(5.99,WL.heat+amt);WL.lvl=Math.floor(WL.heat);
  if(WL.lvl>0){const f=focus(),I=playerHidden()?INTS[P.ped.inB]:null,o=I&&I.doors[0];WL.lx=o?o.ox:f.x;WL.ly=o?o.oy:f.y;WL.unseen=0;fieldT=0;}
  if(WL.lvl>before){hudStars(true);if(before===0)toast('La polizia ti cerca! Fatti perdere di vista',2000);}}
function setWanted(n){WL.heat=Math.max(WL.heat,n+.3);WL.lvl=Math.floor(WL.heat);const f=focus(),I=playerHidden()?INTS[P.ped.inB]:null,o=I&&I.doors[0];WL.lx=o?o.ox:f.x;WL.ly=o?o.oy:f.y;WL.unseen=0;fieldT=0;hudStars(true);}
function clearWanted(){WL.heat=0;WL.lvl=0;WL.unseen=0;WL.rep=null;hudStars(false);for(const c of cars)if(c.ai&&(c.ai.mode==='chase'||c.ai.mode==='block'||c.ai.search))policeCalm(c);for(const p of peds)if(p.kind==='cop'&&p.st==='chase'){p.st='walk';p.gx=null;}}
function policeCalm(c){const tx=Math.floor(c.x/T),ty=Math.floor(c.y/T),ld=inMap(tx,ty)?laneDirAt(tx,ty):-1;trafficAI(c,ld>=0?ld:Math.round(((c.a%TAU)+TAU)%TAU/(Math.PI/2))%4,rnd(150,190));c.siren=false;}
const ESC_T=l=>6+l*2.2;
function wantedUpd(dt){reportUpd();if(WL.lvl<=0)return;const f=focus();
  if(anyCopSees()){WL.unseen=0;const I=playerHidden()?INTS[P.ped.inB]:null,o=I&&I.doors[0];WL.lx=o?o.ox:f.x;WL.ly=o?o.oy:f.y;}else WL.unseen+=dt;
  const blink=WL.unseen>1;if(blink!==WL.blink){WL.blink=blink;hudStars(blink);hudSearch();}
  if(WL.unseen>ESC_T(WL.lvl)){clearWanted();toast('Li hai seminati!',2000);S.st.fuga++;sfxCp();hudSearch();}}
/* mappa delle distanze verso il giocatore (per gli inseguimenti) */
const FD=new Uint16Array(NTILE),FQ=new Int32Array(NTILE);let fieldT=0,fieldFor=-1;
const passField=(x,y)=>!solidCar(x,y)&&map[ti(x,y)]!==TR;
function bfs(out,sx,sy,win){out.fill(65535);if(!inMap(sx,sy))return;
  if(!passField(sx,sy)){let f=null;for(let r=1;r<4&&!f;r++)for(let dy=-r;dy<=r&&!f;dy++)for(let dx=-r;dx<=r;dx++)if(inMap(sx+dx,sy+dy)&&passField(sx+dx,sy+dy)){f=[sx+dx,sy+dy];break;}if(!f)return;sx=f[0];sy=f[1];}
  const x0=win?Math.max(0,sx-win):0,x1=win?Math.min(MW-1,sx+win):MW-1,y0=win?Math.max(0,sy-win):0,y1=win?Math.min(MH-1,sy+win):MH-1;
  let h=0,t=0;out[ti(sx,sy)]=0;FQ[t++]=ti(sx,sy);
  while(h<t){const i=FQ[h++],x=i%MW,y=(i/MW)|0,d=out[i]+1;
    for(let k=0;k<4;k++){const nx=x+D4[k][0],ny=y+D4[k][1];if(nx<x0||ny<y0||nx>x1||ny>y1)continue;const j=ny*MW+nx;if(out[j]===65535&&passField(nx,ny)){out[j]=d;FQ[t++]=j;}}}}
function fieldStep(F,x,y,n){let tx=Math.floor(x/T),ty=Math.floor(y/T);if(!inMap(tx,ty)||F[ti(tx,ty)]===65535)return null;
  for(let k=0;k<n;k++){let bx=tx,by=ty,bd=F[ti(tx,ty)];
    for(const[dx,dy]of D8){const nx=tx+dx,ny=ty+dy;if(!inMap(nx,ny))continue;const nd=F[ti(nx,ny)];
      if(nd<bd){if(dx&&dy&&(F[ti(tx+dx,ty)]===65535||F[ti(tx,ty+dy)]===65535))continue;bd=nd;bx=nx;by=ny;}}
    if(bx===tx&&by===ty)break;tx=bx;ty=by;}
  return{x:(tx+.5)*T,y:(ty+.5)*T};}
function los(ax,ay,bx,by){const IA=intAt(ax,ay),IB=intAt(bx,by);if(IA||IB)return IA===IB;const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/24);for(let k=1;k<n;k++){const x=ax+(bx-ax)*k/n,y=ay+(by-ay)*k/n;if(map[ti(Math.floor(x/T),Math.floor(y/T))]===BL)return false;}return true;}
function focus(){if(MODE==='title'&&attract)return attract;if(P.car)return P.car;return P.ped;}
function chaseAI(c){c.ai={mode:'chase',stuck:0,rev:0,cop:null,dep:0};c.drv='ai';c.siren=true;}
function aiChase(c,dt){const ai=c.ai,f=focus(),pvx=P.car?P.car.vx:0,pvy=P.car?P.car.vy:0;
  const d=Math.hypot(f.x-c.x,f.y-c.y),sees=copSees(c.x,c.y,560);let gx,gy;
  if(sees){gx=f.x+pvx*.35;gy=f.y+pvy*.35;}
  else{const dl=Math.hypot(WL.lx-c.x,WL.ly-c.y);if(dl<170&&WL.unseen>1){policeCalm(c);c.siren=true;c.ai.search=true;c.ai.cruise=rnd(210,260);return;}
    const s=fieldStep(FD,c.x,c.y,3);if(s){gx=s.x;gy=s.y;}else{gx=WL.lx;gy=WL.ly;}}
  const ad=Math.abs(steerTo(c,gx,gy,2.8)),vf=c.vf;
  c.thr=ad>1.25&&vf>170?-.7:1;c.hb=ad>1.1&&vf>230;
  c.topK=WL.lvl>=4?1:.94;
  if(sees&&P.car&&!P.dead&&d<105&&cspd(P.car)<70){c.thr=vf>25?-1:0;c.hb=false;}
  if(sees&&!P.car&&!P.dead&&d<190){c.thr=vf>25?-1:0;c.hb=false;if(!ai.cop&&vf<60&&gt-ai.dep>2){ai.dep=gt;const cp=mkPed(c.x,c.y,'cop');const ca=Math.cos(c.a),sa=Math.sin(c.a);cp.x=c.x+sa*(c.t.w/2+10);cp.y=c.y-ca*(c.t.w/2+10);
    if(circleWorld(cp.x,cp.y,7,1)){cp.x=c.x-sa*(c.t.w/2+10);cp.y=c.y+ca*(c.t.w/2+10);}cp.st='chase';cp.copCar=c;ai.cop=cp;}}
  if(ai.cop&&(ai.cop.gone||ai.cop.st!=='chase'))ai.cop=null;
  if(c.thr>0&&cspd(c)<18){ai.stuck+=dt;if(ai.stuck>1.1){ai.rev=.85;ai.stuck=0;}}else ai.stuck=Math.max(0,ai.stuck-dt*.5);
  if(ai.rev>0){ai.rev-=dt;c.thr=-1;c.steer=-c.steer;c.hb=false;}}
function copChase(p,dt){if(WL.lvl<=0||P.dead){p.st='walk';p.gx=null;return;}
  const f=focus(),d=Math.hypot(f.x-p.x,f.y-p.y),sees=copSees(p.x,p.y,380);let gx=f.x,gy=f.y;
  if(!sees){gx=WL.lx;gy=WL.ly;if(Math.hypot(gx-p.x,gy-p.y)<40){p.moving=false;p.a+=dt;return;}const s=fieldStep(FD,p.x,p.y,2);if(s){gx=s.x;gy=s.y;}}
  else if(!(d<300&&los(p.x,p.y,f.x,f.y))){const s=fieldStep(FD,p.x,p.y,2);if(s){gx=s.x;gy=s.y;}}
  const a=Math.atan2(gy-p.y,gx-p.x);p.a=a;p.aim=false;
  if(sees&&WL.lvl>=3&&d<330&&d>40&&los(p.x,p.y,f.x,f.y)){p.shootT-=dt;p.aim=true;if(p.shootT<=0){p.shootT=rnd(1,1.5);const aa=Math.atan2(f.y-p.y,f.x-p.x)+rnd(-.15,.15);shoot(p.x+Math.cos(aa)*10,p.y+Math.sin(aa)*10,aa,{dmg:6,spd:1100},'cop');}
    if(d<200){p.moving=false;return;}}
  const sp=WL.lvl>=4?172:158;pedMove(p,Math.cos(a)*sp,Math.sin(a)*sp,dt);p.ph+=dt*16;
  if(!P.car&&!P.dead&&d<17&&P.ped.st!=='down'&&sees)busted();
  if(P.car&&d<60&&cspd(P.car)<25){P.bustT+=dt*1.5;}}
/* ---------------- GESTIONE: compaiono e spariscono attorno al giocatore ---------------- */
function spawnRoadSpot(rmin,rmax,ok){const f=focus();for(let k=0;k<30;k++){const a=R()*TAU,r=rnd(rmin,rmax),x=f.x+Math.cos(a)*r,y=f.y+Math.sin(a)*r,tx=Math.floor(x/T),ty=Math.floor(y/T);
    if(!inMap(tx,ty)||!isRoad(tx,ty)||isX(tx,ty))continue;const b=tBr[ti(tx,ty)];if(b>=0&&bridgeLocked(b))continue;
    const dir=laneDirAt(tx,ty);if(dir<0)continue;const lc=laneCoord(dir,tx,ty);if(lc==null)continue;
    const px=dir===1||dir===3?lc:(tx+.5)*T,py=dir===0||dir===2?lc:(ty+.5)*T;
    if(inView(px,py,70))continue;if(ok&&!ok(px,py))continue;let clear=true;for(const c of cars)if(D2(c.x,c.y,px,py)<110*110){clear=false;break;}if(!clear)continue;
    return{x:px,y:py,dir};}return null;}
function spawnTraffic(){const f=focus(),d=Math.max(0,distAt(f.x,f.y)),D=DIST[d];let n=0;
  if(RCH&&roadCarsNear(f)<(DIST[d].ext?9:6)&&R()<.8)spawnOnRoad(f,d);
  for(const c of cars)if(c.ai&&c.ai.mode==='traffic'&&!c.mis&&D2(c.x,c.y,f.x,f.y)<1500*1500)n++;
  if(n>=Math.round(D.cars*(1-ENV.dark*.3)))return;const s=spawnRoadSpot(700,1250);if(!s)return;
  let type=pick(TRAF[d]);if(R()<.07)type='police';
  const c=mkCar(type,s.x,s.y,s.dir*Math.PI/2);trafficAI(c,s.dir);const v=rnd(60,130);c.vx=Math.cos(c.a)*v;c.vy=Math.sin(c.a)*v;
  if(type==='police'&&WL.lvl>0)chaseAI(c);}
function spawnPolice(){if(WL.lvl<=0)return;const f=focus();let n=0;for(const c of cars)if(isCop(c)&&c.ai&&(c.ai.mode==='chase'||c.ai.search))n++;
  if(WL.unseen>.5)return;
  for(const c of cars)if(isCop(c)&&c.ai&&c.ai.mode==='traffic'&&!c.dead&&c.drv!=='P'&&n<WANT_N[WL.lvl]+1&&copSees(c.x,c.y,520)){chaseAI(c);n++;}
  if(n>=WANT_N[WL.lvl]||gt<(WL.spT||0))return;const s=spawnRoadSpot(850,1300);if(!s)return;WL.spT=gt+rnd(1.5,3);
  const c=mkCar(WL.lvl>=4&&R()<.4?'blindato':'police',s.x,s.y,s.dir*Math.PI/2);chaseAI(c);c.a=Math.atan2(f.y-s.y,f.x-s.x);}
function spawnPeds(){const f=focus(),d=Math.max(0,distAt(f.x,f.y));let n=0;for(const p of peds)if(p.kind==='civ'&&p.inB==null&&!p.staff&&D2(p.x,p.y,f.x,f.y)<1200*1200)n++;
  if(n>=Math.round(DIST[d].peds*(1-ENV.dark*.5)*(1-ENV.rain*.3)))return;
  if(R()<.35&&spawnFromDoor(f))return;
  for(let k=0;k<20;k++){const a=R()*TAU,r=rnd(520,1050),x=f.x+Math.cos(a)*r,y=f.y+Math.sin(a)*r,tx=Math.floor(x/T),ty=Math.floor(y/T);
    if(!inMap(tx,ty))continue;const tt=map[ti(tx,ty)];if(!(tt===SW||DIST[d].ext&&(tt===SD||tt===DT||tt===PZ||tt===G&&R()<.3)))continue;const px=(tx+.5)*T+rnd(-14,14),py=(ty+.5)*T+rnd(-14,14);if(inView(px,py,40))continue;mkPed(px,py,'civ');return;}}
function slotsUpd(){const f=focus();
  for(const s of slots){const d=D2(s.x,s.y,f.x,f.y);
    if(d<1300*1300){if(!s.st)s.st=s.always?1:R()<.5?1:2;if(s.st===1&&!s.car&&!inView(s.x,s.y,60)){let clear=true;for(const c of cars)if(D2(c.x,c.y,s.x,s.y)<50*50){clear=false;break;}
        if(clear){const c=mkCar(s.types?pick(s.types):pick(['pulce','berlina','berlina','saetta','bestia','pickup','furgone','pulce']),s.x,s.y,s.a+(s.fixA?0:R()<.5?Math.PI:0));c.parked=true;c.slot=s;s.car=c;}}}
    else if(d>1700*1700){if(s.car&&s.car.parked&&!s.car.keep&&!s.car.mis){removeCar(s.car);}s.st=0;}}}
function despawn(){const f=focus();
  for(let i=cars.length-1;i>=0;i--){const c=cars[i];if(c===P.car||c.mis)continue;const d=D2(c.x,c.y,f.x,f.y);
    const lim=c.keep?2600:c.dead?1800:c.type==='police'&&c.ai&&c.ai.mode==='chase'?2300:1650;
    if(d>lim*lim&&!inView(c.x,c.y,100)){removeCar(c);continue;}
    if(c.ai&&c.ai.mode==='traffic'&&c.ai.lost>4&&!inView(c.x,c.y,80))removeCar(c);}
  for(let i=peds.length-1;i>=0;i--){const p=peds[i];if(p.mis||p===taxi.ped||(curI&&p.inB===curI.id))continue;if(D2(p.x,p.y,f.x,f.y)>1500*1500&&!inView(p.x,p.y,60))removePed(p);else if(p.inB!=null&&p.staff&&(!curI||curI.id!==p.inB)&&gt-(INTS[p.inB].popT||0)>90)removePed(p);}}
