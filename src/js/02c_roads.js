/* ---------------- STRADE CURVE E AUTOSTRADA ----------------
   Fuori dalla città e dai paesi le strade non seguono la griglia: sono nastri d'asfalto curvi (statali a due corsie)
   e un'autostrada ad anello a quattro corsie con lo spartitraffico, collegati alle strade a griglia negli innesti.
   Il traffico le percorre tenendo la destra, rallenta in curva, sorpassa in autostrada e agli incroci sceglie dove andare. */
const tRd=new Uint8Array(NTILE),RNODES={},ROADS=[],STUBAT=new Map();let RCH=null;
const RW={s:128,a:240};
function rnode(k,x,y,dir,ox,oy){RNODES[k]={k,x:x*T,y:y*T,dir,ox:ox||0,oy:oy||0,links:[]};}
function hstub(k,y,xa,xb,east){landRoad(false,y,xa,xb);if(east){rnode(k,xb,y+1,2,1,0);STUBAT.set(ti(xb-1,y),k);STUBAT.set(ti(xb-1,y+1),k);}else{rnode(k,xa,y+1,0,-1,0);STUBAT.set(ti(xa,y),k);STUBAT.set(ti(xa,y+1),k);}}
function vstub(k,x,ya,yb,south){landRoad(true,x,ya,yb);if(south){rnode(k,x+1,yb,3,0,1);STUBAT.set(ti(x,yb-1),k);STUBAT.set(ti(x+1,yb-1),k);}else{rnode(k,x+1,ya,1,0,-1);STUBAT.set(ti(x,ya),k);STUBAT.set(ti(x+1,ya),k);}}
function catmull(A,step){const out=[];for(let i=0;i<A.length-1;i++){const p0=A[i-1]||A[i],p1=A[i],p2=A[i+1],p3=A[i+2]||A[i+1],n=Math.max(1,Math.ceil(Math.hypot(p2.x-p1.x,p2.y-p1.y)/step));
    for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;out.push({x:.5*((2*p1.x)+(-p0.x+p2.x)*t+(2*p0.x-5*p1.x+4*p2.x-p3.x)*t2+(-p0.x+3*p1.x-3*p2.x+p3.x)*t3),y:.5*((2*p1.y)+(-p0.y+p2.y)*t+(2*p0.y-5*p1.y+4*p2.y-p3.y)*t2+(-p0.y+3*p1.y-3*p2.y+p3.y)*t3)});}}
  out.push({x:A[A.length-1].x,y:A[A.length-1].y});return out;}
function addRoad(kind,a,b,via,wig){const A=RNODES[a],B=RNODES[b],rg=mulberry(ROADS.length*97+13);
  const anc=[{x:A.x,y:A.y,fix:1}];if(A.ox||A.oy)anc.push({x:A.x+A.ox*3*T,y:A.y+A.oy*3*T,fix:1});for(const v of via)anc.push({x:v[0]*T,y:v[1]*T});
  if(B.ox||B.oy)anc.push({x:B.x+B.ox*3*T,y:B.y+B.oy*3*T,fix:1});anc.push({x:B.x,y:B.y,fix:1});
  const W2=(wig==null?(kind==='a'?.4:1.4):wig)*T,pts=[anc[0]];
  for(let i=0;i<anc.length-1;i++){const p=anc[i],q=anc[i+1],L=Math.hypot(q.x-p.x,q.y-p.y)||1,nx=-(q.y-p.y)/L,ny=(q.x-p.x)/L,n=p.fix&&q.fix?1:Math.max(1,Math.round(L/(11*T)));
    for(let k=1;k<n;k++){const t=k/n,w=(rg()-.5)*2*W2;pts.push({x:p.x+(q.x-p.x)*t+nx*w,y:p.y+(q.y-p.y)*t+ny*w});}pts.push(q);}
  const P2=catmull(pts,24);
  const cl=[0];for(let i=1;i<P2.length;i++)cl.push(cl[i-1]+Math.hypot(P2[i].x-P2[i-1].x,P2[i].y-P2[i-1].y));
  const R={id:ROADS.length,kind,a,b,pts:P2,cl,len:cl[cl.length-1],W:RW[kind]};ROADS.push(R);A.links.push(R.id);B.links.push(R.id);
  const hw=R.W/2+18,fl=kind==='a'?2:1;for(const p of P2){const tx0=Math.floor((p.x-hw)/T),tx1=Math.floor((p.x+hw)/T),ty0=Math.floor((p.y-hw)/T),ty1=Math.floor((p.y+hw)/T);
    for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){if(!inMap(tx,ty))continue;if(D2((tx+.5)*T,(ty+.5)*T,p.x,p.y)>hw*hw)continue;const i=ti(tx,ty);if(map[i]===BL||map[i]===RD)continue;
      tRd[i]=Math.max(tRd[i],fl);if(map[i]===TR)map[i]=G;if(map[i]===WA)tBr[i]=-2;else if(tdis[i]===255)tdis[i]=regionOf(tx,ty)&255;}}
  return R;}
function roadIndex(){RCH=[];for(let i=0;i<CXN*CYN;i++)RCH.push([]);for(const R of ROADS){const seen=new Set();for(const p of R.pts){const m=R.W/2+30;
    for(const[dx,dy]of[[-m,-m],[m,-m],[-m,m],[m,m],[0,0]]){const cx=Math.floor((p.x+dx)/CW),cy=Math.floor((p.y+dy)/CW);if(cx<0||cy<0||cx>=CXN||cy>=CYN)continue;const k=cy*CXN+cx;if(!seen.has(k)){seen.add(k);RCH[k].push(R.id);}}}}}
/* rete stradale */
function genRoads(){
  hstub('C22',22,139,152,1);hstub('C44',44,139,152,1);hstub('C105',105,139,152,1);hstub('C140',140,139,152,1);hstub('C190',190,139,152,1);
  vstub('S31',31,215,236,1);vstub('S72',72,215,236,1);vstub('S137',137,215,236,1);
  hstub('BW',105,235,239,0);hstub('BE',105,289,293,1);vstub('BS',262,123,127,1);vstub('BN',262,85,89,0);
  hstub('NW',158,429,433,0);vstub('NS',446,176,180,1);
  vstub('VN',446,497,501,0);hstub('VW',520,417,421,0);hstub('VE',520,471,475,1);
  hstub('MW',592,67,71,0);hstub('ME',592,129,133,1);vstub('MN',97,565,569,0);
  vstub('IN',DIST[D_ISOLA].VX[1],DIST[D_ISOLA].HY[0]-4,DIST[D_ISOLA].HY[0],0);
  for(const[k,x,y]of[['J1',190,56],['J2',300,26],['J3',478,140],['J4',560,300],['J5',520,470],['J6',330,588],['J7',196,584],['J8',92,452],['J9',112,300],['J12',178,262],['J10',255,212],['J11',440,440],['J13',318,316],['J14',600,470],['J15',560,150]])rnode(k,x,y);
  // autostrada ad anello (A1) e diramazione sul mare verso l'isola
  addRoad('a','J1','J2',[[240,36]]);addRoad('a','J2','J15',[[360,40],[420,70],[500,110]]);addRoad('a','J15','J3',[]);addRoad('a','J15','J4',[[590,210],[585,260]]);addRoad('a','J4','J14',[[610,380]]);addRoad('a','J14','J5',[]);
  addRoad('a','J5','J6',[[470,540],[400,575]]);addRoad('a','J6','J7',[[260,592]]);addRoad('a','J7','J8',[[150,560],[110,515]]);addRoad('a','J8','J9',[[80,380]]);addRoad('a','J9','J12',[[150,280]]);addRoad('a','J12','J1',[[200,200],[205,120]]);
  addRoad('a','J7','IN',[[205,640],[218,672]],.15);
  // statali e innesti
  addRoad('s','C44','J1',[[170,48]]);addRoad('s','C105','BW',[[185,100],[212,112]]);addRoad('s','C22','BN',[[195,26],[232,48],[252,66]]);
  addRoad('s','BE','NW',[[330,118],[370,132],[402,150]]);addRoad('s','NS','J3',[[460,170]]);addRoad('s','BS','J10',[[268,170]]);addRoad('s','J10','J13',[[268,250],[292,290]]);
  addRoad('s','J13','J11',[[370,330],[392,365],[422,400]]);addRoad('s','J11','VN',[[444,470]]);addRoad('s','J11','J5',[[480,452]]);addRoad('s','C140','J10',[[176,160],[212,186]]);
  addRoad('s','C190','J12',[[168,215]]);addRoad('s','S137','J12',[[156,250]]);addRoad('s','S72','J9',[[86,268]]);addRoad('s','S31','J8',[[28,292],[34,360],[58,420]]);
  addRoad('s','J8','MN',[[86,505]]);addRoad('s','J8','MW',[[46,512],[52,560]]);addRoad('s','ME','J7',[[160,592]]);addRoad('s','VW','J6',[[380,548]]);addRoad('s','VE','J14',[[530,515],[570,500]]);
  addRoad('s','J13','J9',[[260,310],[200,300],[150,302]]);addRoad('s','J4','J3',[[530,230],[500,180]]);
  roadIndex();}
/* ---------------- disegno nei pezzi di terreno ---------------- */
function polyOff(g,P,i0,i1,off){g.beginPath();for(let i=i0;i<=i1;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],L=Math.hypot(b.x-a.x,b.y-a.y)||1,nx=-(b.y-a.y)/L,ny=(b.x-a.x)/L,x=P[i].x+nx*off,y=P[i].y+ny*off;i===i0?g.moveTo(x,y):g.lineTo(x,y);}}
function drawRoadsChunk(g,cx,cy){if(!RCH)return;const ids=RCH[cy*CXN+cx];if(!ids.length)return;const X0=cx*CW-150,Y0=cy*CW-150,X1=X0+CW+300,Y1=Y0+CW+300;
  const parts=[];for(const id of ids){const R=ROADS[id],P=R.pts;let i0=-1,i1=-1;for(let i=0;i<P.length;i++){const p=P[i];if(p.x>X0&&p.x<X1&&p.y>Y0&&p.y<Y1){if(i0<0)i0=i;i1=i;}}if(i0<0)continue;parts.push({R,i0:Math.max(0,i0-1),i1:Math.min(P.length-1,i1+1)});}
  g.lineJoin='round';g.lineCap='round';
  for(const q of parts){const P=q.R.pts;let w0=-1;for(let i=q.i0;i<=q.i1+1;i++){const wet=i<=q.i1&&tile(Math.floor(P[i].x/T),Math.floor(P[i].y/T))===WA;if(wet&&w0<0)w0=i;if(!wet&&w0>=0){const a=Math.max(q.i0,w0-1),b=Math.min(q.i1,i);g.strokeStyle='rgba(0,20,40,.35)';g.lineWidth=q.R.W+40;polyOff(g,P,a,b,8);g.stroke();
        for(const s of[-1,1]){g.strokeStyle='#8f979f';g.lineWidth=7;polyOff(g,P,a,b,s*(q.R.W/2+8));g.stroke();}w0=-1;}}}
  for(const q of parts){g.strokeStyle=q.R.kind==='a'?'#7a7569':'#857f70';g.lineWidth=q.R.W+16;polyOff(g,q.R.pts,q.i0,q.i1,0);g.stroke();}
  for(const q of parts){g.strokeStyle=q.R.kind==='a'?'#3f4249':'#3a3d45';g.lineWidth=q.R.W;polyOff(g,q.R.pts,q.i0,q.i1,0);g.stroke();}
  for(const n of Object.values(RNODES))if(n.dir==null&&n.x>X0&&n.x<X1&&n.y>Y0&&n.y<Y1){let w=0;for(const id of n.links)w=Math.max(w,ROADS[id].W);g.fillStyle='#3a3d45';g.beginPath();g.arc(n.x,n.y,w/2+6,0,TAU);g.fill();}
  for(const q of parts){const R=q.R,P=R.pts,h=R.W/2;g.setLineDash([]);g.strokeStyle='rgba(236,231,218,.85)';g.lineWidth=2.6;for(const s of[-1,1]){polyOff(g,P,q.i0,q.i1,s*(h-6));g.stroke();}
    const per=R.kind==='a'?52:44;g.setLineDash(R.kind==='a'?[30,22]:[24,20]);g.lineDashOffset=R.cl[q.i0]%per;
    if(R.kind==='a'){for(const s of[-1,1]){polyOff(g,P,q.i0,q.i1,s*64);g.stroke();}g.setLineDash([]);g.strokeStyle='#6b6f76';g.lineWidth=14;polyOff(g,P,q.i0,q.i1,0);g.stroke();g.strokeStyle='#d0d5da';g.lineWidth=2;for(const s of[-1,1]){polyOff(g,P,q.i0,q.i1,s*5);g.stroke();}}
    else{polyOff(g,P,q.i0,q.i1,0);g.stroke();}g.setLineDash([]);}}
/* ---------------- guida sulle strade curve ---------------- */
function rPos(R,s){s=clamp(s,0,R.len);const cl=R.cl;let lo=0,hi=cl.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(cl[m]<=s)lo=m;else hi=m;}const a=R.pts[lo],b=R.pts[hi],L=cl[hi]-cl[lo]||1,t=(s-cl[lo])/L;return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,dx:(b.x-a.x)/L,dy:(b.y-a.y)/L};}
function rProj(R,x,y,s0){let best=s0,bd=1e18;for(let s=s0-90;s<=s0+90;s+=9){const p=rPos(R,s),d=D2(x,y,p.x,p.y);if(d<bd){bd=d;best=s;}}return clamp(best,0,R.len);}
const laneOff=(R,lane)=>R.kind==='a'?(lane?92:36):32;
function laneFree(c,R,lane){for(const o of cars){if(o===c||!o.ai||o.ai.mode!=='road'||o.ai.r!==R.id||o.ai.dir!==c.ai.dir||o.ai.lane!==lane)continue;if(Math.abs(o.ai.s-c.ai.s)<170)return false;}if(P.car&&P.car!==c&&D2(P.car.x,P.car.y,c.x,c.y)<170*170)return false;return true;}
function roadAI(c,r,dir,s,lane,cruise){c.ai={mode:'road',r,dir,s,lane:lane||0,cruise:cruise||rnd(170,230),stuck:0,rev:0,lcT:0,blk:0,panic:0};c.drv=c.drv||'ai';}
function roadPick(node,fromId,c){const opt=node.links.filter(id=>id!==fromId);if(!opt.length)return null;const from=fromId!=null?ROADS[fromId]:null;let tot=0;const w=opt.map(id=>{const k=from&&ROADS[id].kind===from.kind?3:1;tot+=k;return k;});
  let r=R()*tot;for(let i=0;i<opt.length;i++){r-=w[i];if(r<=0)return opt[i];}return opt[0];}
function enterRoad(c,id,node){const R2=ROADS[id],dir=R2.a===node.k?1:-1,p=rPos(R2,dir>0?60:R2.len-60),d=angDiff(Math.atan2(p.y-c.y,p.x-c.x),c.a);roadAI(c,id,dir,dir>0?0:R2.len,R2.kind==='a'?1:0,R2.kind==='a'?rnd(270,340):rnd(170,230));if(Math.abs(d)>.3){c.blinkS=d>0?1:-1;c.blinkT=gt+2;}}
function gridToRoad(c,tx,ty){const k=STUBAT.get(ti(tx,ty));if(!k)return false;const n=RNODES[k];if((n.dir+2)%4!==c.ai.dir)return false;const id=roadPick(n,null,c);if(id==null)return false;enterRoad(c,id,n);return true;}
function aiRoad(c,dt){const ai=c.ai,R=ROADS[ai.r];ai.s=rProj(R,c.x,c.y,ai.s);ai.panic=Math.max(0,(ai.panic||0)-dt);
  const end=ai.dir>0?R.len-ai.s:ai.s;
  if(end<22){const n=RNODES[ai.dir>0?R.b:R.a];if(n.dir!=null){trafficAI(c,n.dir,Math.min(ai.cruise,200));return;}const id=roadPick(n,R.id,c);if(id==null){ai.dir=-ai.dir;}else{enterRoad(c,id,n);return;}}
  const sp=Math.abs(c.vf),look=44+sp*.42,p=rPos(R,ai.s+ai.dir*look),q=rPos(R,ai.s),txd=p.dx*ai.dir,tyd=p.dy*ai.dir,off=laneOff(R,ai.lane);
  const gx=p.x-tyd*off,gy=p.y+txd*off,p2=rPos(R,ai.s+ai.dir*(110+sp*.7));
  const ang=Math.abs(angDiff(Math.atan2(p2.dy,p2.dx),Math.atan2(q.dy,q.dx)));let vmax=ai.cruise*(ai.panic>0?1.3:1)*(1-Math.min(.62,ang*.8));
  if(end<170)vmax=Math.min(vmax,Math.max(55,end*1.1));
  // incroci: passa un flusso alla volta (chi arriva dalla stessa strada e direzione passa di seguito)
  const jn=RNODES[ai.dir>0?R.b:R.a];if(jn.dir==null&&jn.links.length>2&&end<(R.kind==='a'?300:180)){const mine=jn.hold&&jn.hold.r===R.id&&jn.hold.d===ai.dir;let busy=false;
    for(const o of cars){if(o===c||o.dead)continue;if(D2(o.x,o.y,jn.x,jn.y)<85*85&&!(o.ai&&o.ai.mode==='road'&&o.ai.r===R.id&&o.ai.dir===ai.dir)){busy=true;break;}}
    if(!busy&&(!jn.hold||jn.hold.until<gt||mine))jn.hold={r:R.id,d:ai.dir,until:gt+1.6};else if(end>70)vmax=Math.min(vmax,Math.max(0,(end-105)*1.3));}
  const ob=obstacleAhead(c,42+sp*.6);
  if(ob){const os=ob.o.vx!=null?Math.hypot(ob.o.vx,ob.o.vy):0;
    if(R.kind==='a'&&ob.g<150&&os<ai.cruise*.82&&gt>ai.lcT&&ob.o.ai!==undefined&&laneFree(c,R,1-ai.lane)){c.blinkS=ai.lane?-1:1;ai.lane=1-ai.lane;ai.lcT=gt+4;c.blinkT=gt+1.5;}
    else vmax=Math.min(vmax,Math.max(0,(ob.g-16)*1.5),ob.g<60?os:9e9);
    if(ob.g<45&&(ob.o===P.car||ob.o===P.ped)){ai.blk+=dt;if(ai.blk>1.6&&gt-(ai.hornT||0)>3){ai.hornT=gt;sfxHorn(c.x,c.y);}}}
  else{ai.blk=0;if(R.kind==='a'&&ai.lane===0&&gt>ai.lcT&&laneFree(c,R,1)){ai.lane=1;ai.lcT=gt+5;c.blinkS=1;c.blinkT=gt+1.5;}}
  steerTo(c,gx,gy,2.3);const vf=c.vf;c.hb=false;if(vmax<4&&vf<20){c.thr=0;c.hb=true;}else c.thr=clamp((vmax-vf)/50,-1,1);
  if(c.thr>.3&&Math.abs(vf)<6&&!ob){ai.stuck+=dt;if(ai.stuck>3.5){ai.rev=.8;ai.stuck=0;}}else ai.stuck=Math.max(0,ai.stuck-dt);
  if(ai.rev>0){ai.rev-=dt;c.thr=-.7;c.steer=-c.steer;}}
function roadCarsNear(f){let n=0;for(const c of cars)if(c.ai&&c.ai.mode==='road'&&D2(c.x,c.y,f.x,f.y)<1500*1500)n++;return n;}
function nearRoads(f,r){const out=new Set(),cx=Math.floor(f.x/CW),cy=Math.floor(f.y/CW),k=Math.ceil(r/CW);for(let j=cy-k;j<=cy+k;j++)for(let i=cx-k;i<=cx+k;i++){if(i<0||j<0||i>=CXN||j>=CYN)continue;for(const id of RCH[j*CXN+i])out.add(id);}return[...out];}
function spawnOnRoad(f,d){const ids=nearRoads(f,1300);if(!ids.length)return false;
  for(let k=0;k<10;k++){const Q=ROADS[pick(ids)],s=rnd(0,Q.len),p=rPos(Q,s),dd=D2(p.x,p.y,f.x,f.y);if(dd<650*650||dd>1300*1300||inView(p.x,p.y,80))continue;
    const dir=R()<.5?1:-1,lane=Q.kind==='a'?(R()<.7?1:0):0,off=laneOff(Q,lane),tx=p.dx*dir,ty=p.dy*dir,x=p.x-ty*off,y=p.y+tx*off;let ok=true;for(const c of cars)if(D2(c.x,c.y,x,y)<130*130){ok=false;break;}if(!ok)continue;
    let type=pick(TRAF[Math.max(0,d)]||TRAF[0]);if(Q.kind==='a'&&(type==='trattore'||type==='bus'))type=pick(['berlina','saetta','camion','furgone','limo','bestia','camper']);if(R()<.05)type='police';
    const c=mkCar(type,x,y,Math.atan2(ty,tx));roadAI(c,Q.id,dir,s,lane,Q.kind==='a'?rnd(270,340):rnd(170,230));const v=rnd(100,190);c.vx=tx*v;c.vy=ty*v;if(type==='police'&&WL.lvl>0)chaseAI(c);return true;}return false;}
