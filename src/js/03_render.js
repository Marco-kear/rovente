/* ---------------- DISEGNO DEL TERRENO: pezzi 8x8 caselle preparati una volta e tenuti in memoria ---------------- */
const CK=new Map();let ckBudget=0,CKMAX=32;
function edgeStrip(g,X,Y,dir,w,inset){const o=inset||0;if(dir===0)g.fillRect(X+T-w-o,Y,w,T);else if(dir===1)g.fillRect(X,Y+T-w-o,T,w);else if(dir===2)g.fillRect(X+o,Y,w,T);else g.fillRect(X,Y+o,T,w);}
function zebraV(g,X,y0){g.fillStyle='rgba(236,231,218,.88)';for(let k=0;k<5;k++)g.fillRect(X+5+k*11.6,y0,6.6,22);}
function zebraH(g,x0,Y){g.fillStyle='rgba(236,231,218,.88)';for(let k=0;k<5;k++)g.fillRect(x0,Y+5+k*11.6,22,6.6);}
function speck(g,X,Y,rg,n,a,b){for(let k=0;k<n;k++){g.fillStyle=rg()<.5?a:b;g.fillRect(X+rg()*T,Y+rg()*T,1.5+rg()*3.5,1.5+rg()*2.5);}}
const isBridgeWater=i=>tBr[i]>=0&&tdis[i]===255;
function drawTile(g,x,y){
  const t=tile(x,y),X=x*T,Y=y*T,i=ti(x,y),rg=mulberry(x*92821+y*68917+7);
  if(t===WA||isBridgeWater(i)){
    g.fillStyle='#27658b';g.fillRect(X,Y,T,T);
    g.strokeStyle='rgba(150,210,240,.2)';g.lineWidth=2;
    for(let k=0;k<3;k++){const px=X+rg()*T,py=Y+rg()*T;g.beginPath();g.arc(px,py,6+rg()*7,Math.PI*1.15,Math.PI*1.85);g.stroke();}
    if(t===WA){for(let d=0;d<4;d++){const nx=x+D4[d][0],ny=y+D4[d][1];if(!inMap(nx,ny))continue;const n=map[ti(nx,ny)];if(n===WA||isBridgeWater(ti(nx,ny)))continue;
      if(n===SD||n===G||n===FL){g.fillStyle='rgba(80,190,200,.32)';edgeStrip(g,X,Y,d,26);g.fillStyle='rgba(150,226,226,.35)';edgeStrip(g,X,Y,d,11);g.fillStyle='rgba(225,245,250,.45)';edgeStrip(g,X,Y,d,3);continue;}
      g.fillStyle='rgba(8,28,44,.5)';edgeStrip(g,X,Y,d,9);g.fillStyle='rgba(200,236,250,.4)';edgeStrip(g,X,Y,d,2,9);}return;}
  }
  if(t===RD){const br=isBridgeWater(i);
    g.fillStyle=br?'#4b4e57':'#383b44';
    if(br){const l=tile(x-1,y)===WA?4:0,r2=tile(x+1,y)===WA?4:0,u=tile(x,y-1)===WA?4:0,d=tile(x,y+1)===WA?4:0;g.fillRect(X+l,Y+u,T-l-r2,T-u-d);}else g.fillRect(X,Y,T,T);
    speck(g,X,Y,rg,7,'rgba(255,255,255,.035)','rgba(0,0,0,.09)');
    if(!br){const q=rg();if(q<.06){g.fillStyle='#3e414a';g.fillRect(X+rg()*30+4,Y+rg()*30+4,22+rg()*14,14+rg()*16);}
      else if(q<.13){g.fillStyle='rgba(10,8,14,.22)';g.beginPath();g.ellipse(X+16+rg()*32,Y+16+rg()*32,6+rg()*8,4+rg()*5,rg()*3,0,TAU);g.fill();}
      else if(q<.17){const mx=X+18+rg()*28,my=Y+18+rg()*28;g.fillStyle='#2b2d33';g.beginPath();g.arc(mx,my,8,0,TAU);g.fill();g.strokeStyle='#4f535c';g.lineWidth=1.5;g.beginPath();g.arc(mx,my,8,0,TAU);g.moveTo(mx-6,my);g.lineTo(mx+6,my);g.moveTo(mx,my-6);g.lineTo(mx,my+6);g.stroke();}}
    const v=tV[i]>=0,h=tH[i]>=0;g.fillStyle='#e6e0d0';
    if(v&&!h){if(x===VR[tV[i]].x)g.fillRect(X+T-2,Y+16,4,32);if(isX(x,y+1))zebraV(g,X,Y+T-27);if(isX(x,y-1))zebraV(g,X,Y+5);}
    else if(h&&!v){if(y===HR[tH[i]].y)g.fillRect(X+16,Y+T-2,32,4);if(isX(x+1,y))zebraH(g,X+T-27,Y);if(isX(x-1,y))zebraH(g,X+5,Y);}
    else{g.fillStyle='rgba(0,0,0,.05)';g.fillRect(X,Y,T,T);}
    if(br){for(const[dx,xx]of[[-1,X],[1,X+T-7]])if(tile(x+dx,y)===WA){g.fillStyle='#9aa2aa';g.fillRect(xx,Y,7,T);g.fillStyle='#5d646b';for(let k=0;k<4;k++)g.fillRect(xx-1,Y+k*16+2,9,5);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(xx+1,Y,1.5,T);}
      for(const[dy,yy]of[[-1,Y],[1,Y+T-7]])if(tile(x,y+dy)===WA){g.fillStyle='#9aa2aa';g.fillRect(X,yy,T,7);g.fillStyle='#5d646b';for(let k=0;k<4;k++)g.fillRect(X+k*16+2,yy-1,5,9);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(X,yy+1,T,1.5);}}
    return;}
  if(t===SW){g.fillStyle='#b4ab9d';g.fillRect(X,Y,T,T);g.fillStyle='rgba(0,0,0,.07)';g.fillRect(X+31,Y,1.5,T);g.fillRect(X,Y+31,T,1.5);g.fillRect(X,Y,T,1.2);g.fillRect(X,Y,1.2,T);
    speck(g,X,Y,rg,4,'rgba(255,255,255,.08)','rgba(60,40,30,.08)');
    for(let d=0;d<4;d++){const n=tile(x+D4[d][0],y+D4[d][1]);if(n===RD){g.fillStyle='#857d71';edgeStrip(g,X,Y,d,6);g.fillStyle='#d8cfc1';edgeStrip(g,X,Y,d,2,6);
      if(rg()<.08){g.fillStyle='#3d3a36';const gx=d===0?X+T-15:d===2?X+7:X+20,gy=d===1?Y+T-15:d===3?Y+7:Y+20;g.fillRect(gx,gy,d%2?20:8,d%2?8:20);}}}
    return;}
  if(landTile(g,x,y,t,X,Y,i,rg))return;
  if(t===G||t===TR){g.fillStyle='#5a9142';g.fillRect(X,Y,T,T);for(let k=0;k<12;k++){g.fillStyle=rg()<.5?'rgba(30,70,20,.22)':'rgba(170,220,120,.14)';g.beginPath();g.arc(X+rg()*T,Y+rg()*T,2+rg()*4,0,TAU);g.fill();}
    if(rg()<(tdis[i]===2?.3:.12)){const fc=pickr(rg,['#fff6e0','#ffd23f','#ff8fb3','#c9a0ff','#ff6b4a']);g.fillStyle=fc;for(let k=0;k<6;k++){g.beginPath();g.arc(X+rg()*T,Y+rg()*T,1.8,0,TAU);g.fill();}}
    for(let d=0;d<4;d++){const n=tile(x+D4[d][0],y+D4[d][1]);if(n===SW||n===PZ){g.fillStyle='rgba(40,60,20,.35)';edgeStrip(g,X,Y,d,2);}}
    if(t===TR){const tr=trees[tTr[i]];if(tr){g.fillStyle='rgba(10,30,10,.3)';g.beginPath();g.arc(tr.x+9,tr.y+12,tr.r*.95,0,TAU);g.fill();g.fillStyle='#5a3d26';g.beginPath();g.arc(tr.x,tr.y,5,0,TAU);g.fill();}}
    return;}
  if(t===PK){g.fillStyle='#44474f';g.fillRect(X,Y,T,T);speck(g,X,Y,rg,6,'rgba(255,255,255,.04)','rgba(0,0,0,.1)');
    if(tS[i]){g.fillStyle='rgba(230,225,210,.75)';const top=tS[i]===1;g.fillRect(X,top?Y+4:Y+14,3,T-18);if(tS[ti(x+1,y)]!==tS[i])g.fillRect(X+T-3,top?Y+4:Y+14,3,T-18);}
    for(let d=0;d<4;d++){const n=tile(x+D4[d][0],y+D4[d][1]);if(n!==PK&&n!==RD){g.fillStyle='rgba(0,0,0,.18)';edgeStrip(g,X,Y,d,3);}}
    return;}
  if(t===PZ){g.fillStyle='#c09872';g.fillRect(X,Y,T,T);for(let k=0;k<4;k++){g.fillStyle=rg()<.5?'rgba(255,240,220,.1)':'rgba(90,50,20,.08)';g.fillRect(X+(k&1)*32+1,Y+(k>>1)*32+1,30,30);}
    g.fillStyle='rgba(80,45,20,.12)';g.fillRect(X+31,Y,2,T);g.fillRect(X,Y+31,T,2);return;}
  if(t===DK){const pier=x<4||y<4;g.fillStyle=pier?'#8b6a49':'#8a857c';g.fillRect(X,Y,T,T);
    if(pier){g.fillStyle='rgba(40,25,10,.3)';for(let k=0;k<6;k++)(y<4?g.fillRect(X+k*10.7,Y,1.5,T):g.fillRect(X,Y+k*10.7,T,1.5));}
    else speck(g,X,Y,rg,6,'rgba(255,255,255,.05)','rgba(0,0,0,.08)');
    for(let d=0;d<4;d++){const n=tile(x+D4[d][0],y+D4[d][1]);if(n===WA){g.fillStyle='#f0b62a';edgeStrip(g,X,Y,d,6);g.fillStyle='#2a2522';for(let k=0;k<4;k++){if(d===0||d===2)g.fillRect(d===0?X+T-6:X,Y+k*16,6,8);else g.fillRect(X+k*16,d===1?Y+T-6:Y,8,6);}}}
    return;}
  if(t===PD){g.fillStyle='#a09a8f';g.fillRect(X,Y,T,T);speck(g,X,Y,rg,5,'rgba(255,255,255,.06)','rgba(0,0,0,.07)');
    for(let d=0;d<4;d++){const n=tile(x+D4[d][0],y+D4[d][1]);if(n!==PD){g.fillStyle='#e9b22b';edgeStrip(g,X,Y,d,5);}}return;}
  if(t===PO){g.fillStyle='#55c6dc';g.fillRect(X,Y,T,T);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.5;for(let k=0;k<3;k++){g.beginPath();g.moveTo(X+rg()*T,Y+rg()*T);g.lineTo(X+rg()*T,Y+rg()*T);g.stroke();}
    for(let d=0;d<4;d++)if(tile(x+D4[d][0],y+D4[d][1])!==PO){g.fillStyle='#eef3f2';edgeStrip(g,X,Y,d,6);}return;}
  if(t===BL){g.fillStyle='#24212a';g.fillRect(X,Y,T,T);return;}
  if(t===DT){g.fillStyle='#8a6e4e';g.fillRect(X,Y,T,T);for(let k=0;k<14;k++){g.fillStyle=rg()<.5?'rgba(60,40,20,.25)':'rgba(220,190,150,.15)';g.beginPath();g.arc(X+rg()*T,Y+rg()*T,1.5+rg()*4,0,TAU);g.fill();}
    g.strokeStyle='rgba(50,30,15,.25)';g.lineWidth=3;g.beginPath();g.moveTo(X,Y+20+rg()*20);g.lineTo(X+T,Y+20+rg()*20);g.stroke();
    for(let d=0;d<4;d++){const n=tile(x+D4[d][0],y+D4[d][1]);if(n===SW||n===RD){g.fillStyle='#d6d1c4';edgeStrip(g,X,Y,d,3);g.fillStyle='#e9762b';for(let k=0;k<4;k++)(d%2?g.fillRect(X+k*16+2,d===1?Y+T-3:Y,8,3):g.fillRect(d===0?X+T-3:X,Y+k*16+2,3,8));}}return;}
  if(t===SD){g.fillStyle='#e3cc92';g.fillRect(X,Y,T,T);for(let k=0;k<16;k++){g.fillStyle=rg()<.5?'rgba(160,120,60,.18)':'rgba(255,250,220,.3)';g.fillRect(X+rg()*T,Y+rg()*T,2,2);}
    for(let d=0;d<4;d++)if(tile(x+D4[d][0],y+D4[d][1])===WA){g.fillStyle='rgba(150,110,50,.2)';edgeStrip(g,X,Y,d,22);g.fillStyle='rgba(150,110,50,.15)';edgeStrip(g,X,Y,d,11);
      for(let k=0;k<3;k++){g.fillStyle=pickr(rg,['#f6efe4','#f2c9c0','#e8dccb']);g.beginPath();g.arc(X+8+rg()*48,Y+8+rg()*48,1.6,0,TAU);g.fill();}}
    if(rg()<.05){g.fillStyle='rgba(120,90,40,.25)';g.beginPath();g.ellipse(X+20+rg()*24,Y+20+rg()*24,9,6,rg()*3,0,TAU);g.fill();g.fillStyle='rgba(255,250,230,.5)';g.beginPath();g.ellipse(X+20+rg()*24,Y+20+rg()*24,5,3,rg()*3,0,TAU);g.fill();}
    for(let d=0;d<4;d++)if(tile(x+D4[d][0],y+D4[d][1])===WA){g.fillStyle='rgba(255,255,255,.55)';g.beginPath();for(let k=0;k<=8;k++){const o=4-Math.sin(k+x+y)*3,q=k*8;
      if(d===0)g.lineTo(X+T-o,Y+q);else if(d===2)g.lineTo(X+o,Y+q);else if(d===1)g.lineTo(X+q,Y+T-o);else g.lineTo(X+q,Y+o);}
      if(d===0){g.lineTo(X+T,Y+T);g.lineTo(X+T,Y);}else if(d===2){g.lineTo(X,Y+T);g.lineTo(X,Y);}else if(d===1){g.lineTo(X+T,Y+T);g.lineTo(X,Y+T);}else{g.lineTo(X+T,Y);g.lineTo(X,Y);}g.fill();}
    hillShade(g,x,y,X,Y);return;}
  if(t===VN){g.fillStyle='#7a5c3a';g.fillRect(X,Y,T,T);for(let k=0;k<4;k++){const cx=X+8+k*16;g.fillStyle='#4f7a2a';g.fillRect(cx-5,Y,10,T);for(let j=0;j<6;j++){g.fillStyle=rg()<.5?'#6a9a3a':'#3d6420';g.beginPath();g.arc(cx+(rg()-.5)*8,Y+j*11+5,4,0,TAU);g.fill();}
      if(rg()<.4){g.fillStyle='#5b2a6b';g.beginPath();g.arc(cx+3,Y+rg()*T,2.5,0,TAU);g.fill();}}return;}
}
function renderChunk(cx,cy){
  const c=document.createElement('canvas'),px=Math.round(CW*RS);c.width=c.height=px;
  const g=c.getContext('2d');g.setTransform(RS,0,0,RS,-cx*CW*RS,-cy*CW*RS);
  const tx0=cx*CS,ty0=cy*CS;
  for(let y=ty0;y<ty0+CS;y++)for(let x=tx0;x<tx0+CS;x++)drawTile(g,x,y);
  drawRoadsChunk(g,cx,cy);
  g.fillStyle='rgba(14,6,26,.3)';
  for(const id of bldIdx[cy*CXN+cx]){const b=blds[id],sx=b.h*.16,sy=b.h*.22;
    poly(g,[b.x0,b.y0,b.x1,b.y0,b.x1+sx,b.y0+sy,b.x1+sx,b.y1+sy,b.x0+sx,b.y1+sy,b.x0,b.y1]);g.fill();}
  return c;}
function getChunk(cx,cy){const k=cy*CXN+cx;let e=CK.get(k);if(e){e.u=frameNo;return e.c;}
  if(ckBudget<=0)return null;ckBudget--;e={c:renderChunk(cx,cy),u:frameNo};CK.set(k,e);
  if(CK.size>CKMAX){let ok=null,ou=1e9;for(const[kk,v]of CK)if(v.u<ou&&v.u<frameNo){ou=v.u;ok=kk;}if(ok!=null){const v=CK.get(ok);v.c.width=v.c.height=0;CK.delete(ok);}}
  return e.c;}
function clearChunks(){for(const v of CK.values())v.c.width=v.c.height=0;CK.clear();}

/* ---------------- CAMERA ---------------- */
const cam={x:0,y:0,lx:0,ly:0,shake:0};
const view={x0:0,y0:0,x1:0,y1:0};
let shx=0,shy=0;
function setView(keep){if(!keep){const hw=W/2/ZOOM,hh=H/2/ZOOM;shx=0;shy=0;if(cam.shake>0){shx=(R()-.5)*cam.shake;shy=(R()-.5)*cam.shake;}
  view.x0=cam.x-hw;view.x1=cam.x+hw;view.y0=cam.y-hh;view.y1=cam.y+hh;}
  ctx.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,DPR*(W/2-(cam.x+shx)*ZOOM),DPR*(H/2-(cam.y+shy)*ZOOM));}
const inView=(x,y,m)=>x>view.x0-m&&x<view.x1+m&&y>view.y0-m&&y<view.y1+m;
function drawGround(){
  ctx.fillStyle='#27658b';ctx.fillRect(view.x0-10,view.y0-10,view.x1-view.x0+20,view.y1-view.y0+20);
  const cx0=Math.max(0,Math.floor(view.x0/CW)),cx1=Math.min(CXN-1,Math.floor(view.x1/CW)),cy0=Math.max(0,Math.floor(view.y0/CW)),cy1=Math.min(CYN-1,Math.floor(view.y1/CW));
  for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++){const c=getChunk(cx,cy);
    if(c)ctx.drawImage(c,cx*CW,cy*CW,CW+.75,CW+.75);else{ctx.fillStyle='#3a3540';ctx.fillRect(cx*CW,cy*CW,CW,CW);}}}

/* ---------------- EDIFICI IN PROSPETTIVA: il tetto si allarga attorno alla camera ---------------- */
const CAMH=1500;let bstamp=1;const bseen=new Uint32Array(65536);
let NA=0,NCOL='rgba(10,12,34,0)'; // buio della notte, impostato dal ciclo giorno/notte
function visibleBlds(){bstamp++;const out=[],m=2;
  const cx0=Math.max(0,Math.floor(view.x0/CW)-1),cx1=Math.min(CXN-1,Math.floor(view.x1/CW)+1),cy0=Math.max(0,Math.floor(view.y0/CW)-1),cy1=Math.min(CYN-1,Math.floor(view.y1/CW)+1);
  for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++)for(const id of bldIdx[cy*CXN+cx]){if(bseen[id]===bstamp)continue;bseen[id]=bstamp;const b=blds[id];
    const s=CAMH/(CAMH-b.h),rx0=cam.x+(b.x0-cam.x)*s,rx1=cam.x+(b.x1-cam.x)*s,ry0=cam.y+(b.y0-cam.y)*s,ry1=cam.y+(b.y1-cam.y)*s;
    if(Math.max(b.x1,rx1)<view.x0-m||Math.min(b.x0,rx0)>view.x1+m||Math.max(b.y1,ry1)<view.y0-m||Math.min(b.y0,ry0)>view.y1+m)continue;out.push(b);}
  for(const b of out){b._d=D2(b.cx,b.cy,cam.x,cam.y);if(b.grp)b.grp._d=1e18;}
  for(const b of out)if(b.grp)b.grp._d=Math.min(b.grp._d,b._d);
  const key=b=>b.grp?b.grp._d:b._d;
  out.sort((a,b)=>a.grp&&a.grp===b.grp?a.h-b.h:key(b)-key(a));return out;}
const WALLF={s:.08,e:-.12,w:-.3,n:-.45};
const WIN={flat:1,office:1,tower:1,special:1,church:0,house:1,bell:0};
function hash4(a,b,c,d){let h=(a*73856093)^(b*19349663)^(c*83492791)^(d*2654435761);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;}
function drawWall(b,ax,ay,bx,by,s,f,wi){const cx=cam.x,cy=cam.y;
  const rax=cx+(ax-cx)*s,ray=cy+(ay-cy)*s,rbx=cx+(bx-cx)*s,rby=cy+(by-cy)*s,st=b.st;
  poly(ctx,[ax,ay,bx,by,rbx,rby,rax,ray]);
  if(st==='frame'){ctx.fillStyle='rgba(120,125,132,.35)';ctx.fill();}else{ctx.fillStyle=shadeAny(b.wall,f);ctx.fill();}
  if(NA>0&&st!=='frame'){ctx.fillStyle=NCOL;ctx.fill();}
  if(st==='cont'||st==='faro')return;
  if(st==='stall'){ctx.fillStyle=b.aw;ctx.globalAlpha=.6;ctx.fill();ctx.globalAlpha=1;return;}
  ctx.beginPath();
  const nf=st==='house'||st==='church'?1:Math.max(1,Math.round(b.h/32)),len=Math.hypot(bx-ax,by-ay),step=st==='ware'?10:st==='house'?40:st==='tower'?16:st==='frame'?32:22,nm=Math.max(1,Math.floor(len/step));
  for(let k=1;k<nf;k++){const sk=CAMH/(CAMH-b.h*k/nf);ctx.moveTo(cx+(ax-cx)*sk,cy+(ay-cy)*sk);ctx.lineTo(cx+(bx-cx)*sk,cy+(by-cy)*sk);}
  for(let k=1;k<nm;k++){const t=k/nm,px=ax+(bx-ax)*t,py=ay+(by-ay)*t;ctx.moveTo(px,py);ctx.lineTo(cx+(px-cx)*s,cy+(py-cy)*s);}
  ctx.strokeStyle=st==='frame'?'#5d636b':st==='tower'?'rgba(190,225,255,.16)':st==='ware'?'rgba(0,0,0,.14)':'rgba(0,0,0,.2)';ctx.lineWidth=st==='frame'?3:st==='tower'?1.6:1.2;ctx.stroke();
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();
  // finestre accese di notte
  if(NA>.18&&WIN[st]&&nf*nm<420){ctx.beginPath();let n=0;const fr=st==='house'?.55:.32;
    for(let k=0;k<nf;k++){const h1=b.h*(k+.28)/nf,h2=b.h*(k+.72)/nf,s1=CAMH/(CAMH-h1),s2=CAMH/(CAMH-h2);
      for(let j=0;j<nm;j++){if(hash4(b.id,wi,k,j)>fr)continue;const t1=(j+.22)/nm,t2=(j+.78)/nm,p1x=ax+(bx-ax)*t1,p1y=ay+(by-ay)*t1,p2x=ax+(bx-ax)*t2,p2y=ay+(by-ay)*t2;
        ctx.moveTo(cx+(p1x-cx)*s1,cy+(p1y-cy)*s1);ctx.lineTo(cx+(p2x-cx)*s1,cy+(p2y-cy)*s1);ctx.lineTo(cx+(p2x-cx)*s2,cy+(p2y-cy)*s2);ctx.lineTo(cx+(p1x-cx)*s2,cy+(p1y-cy)*s2);ctx.closePath();n++;}}
    if(n){ctx.fillStyle=`rgba(255,214,140,${Math.min(1,NA*1.3)})`;ctx.fill();}}}
const _sh=new Map();
function shadeAny(c,f){const k=c+f;let v=_sh.get(k);if(v)return v;if(c[0]==='#')v=shade(c,f);else{const m=c.match(/\d+/g).map(Number);const h='#'+m.slice(0,3).map(n=>n.toString(16).padStart(2,'0')).join('');v=shade(h,f);}_sh.set(k,v);return v;}
function drawRound(b){const cx=cam.x,cy=cam.y,w=b.x1-b.x0,h=b.y1-b.y0,dome=b.st==='dome',r=dome?Math.min(w,h)/2*1.18:w/2,n=12,top=dome?b.h*.62:b.h;
  for(let k=0;k<=n;k++){const hk=top*k/n,s=CAMH/(CAMH-hk),x=cx+(b.cx-cx)*s,y=cy+(b.cy-cy)*s;ctx.fillStyle=shadeAny(b.wall,-.4+k/n*.35);ctx.beginPath();ctx.arc(x,y,r*s,0,TAU);ctx.fill();}
  if(NA>0){const s=CAMH/(CAMH-top);ctx.fillStyle=NCOL;ctx.beginPath();ctx.arc(cx+(b.cx-cx)*s,cy+(b.cy-cy)*s,r*s,0,TAU);ctx.fill();}
  const s=CAMH/(CAMH-b.h);ctx.save();ctx.translate(cx*(1-s),cy*(1-s));ctx.scale(s,s);
  if(dome){const st=CAMH/(CAMH-top),k=st/s;
    const gr=ctx.createRadialGradient(b.cx-r*.35,b.cy-r*.35,r*.1,b.cx,b.cy,r*k);gr.addColorStop(0,'#a9cbbd');gr.addColorStop(1,b.roof);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(b.cx,b.cy,r*k*.98,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(30,50,45,.45)';ctx.lineWidth=2;ctx.beginPath();for(let a=0;a<TAU;a+=TAU/12){ctx.moveTo(b.cx+Math.cos(a)*14,b.cy+Math.sin(a)*14);ctx.lineTo(b.cx+Math.cos(a)*r*k*.95,b.cy+Math.sin(a)*r*k*.95);}ctx.stroke();
    ctx.fillStyle='#e9e1cf';ctx.beginPath();ctx.arc(b.cx,b.cy,15,0,TAU);ctx.fill();ctx.fillStyle='#d4af37';ctx.beginPath();ctx.arc(b.cx,b.cy,6,0,TAU);ctx.fill();
    if(NA>0){ctx.fillStyle=NCOL;ctx.beginPath();ctx.arc(b.cx,b.cy,r*k,0,TAU);ctx.fill();}}
  else{drawRoof(b);}
  ctx.restore();}
function drawBld(b){const cx=cam.x,cy=cam.y,s=CAMH/(CAMH-b.h);
  if(b.round||b.st==='faro'){drawRound(b);return;}
  if(cy<b.y0)drawWall(b,b.x0,b.y0,b.x1,b.y0,s,WALLF.n,0);
  if(cy>b.y1)drawWall(b,b.x0,b.y1,b.x1,b.y1,s,WALLF.s,1);
  if(cx<b.x0)drawWall(b,b.x0,b.y0,b.x0,b.y1,s,WALLF.w,2);
  if(cx>b.x1)drawWall(b,b.x1,b.y0,b.x1,b.y1,s,WALLF.e,3);
  ctx.save();ctx.translate(cx*(1-s),cy*(1-s));ctx.scale(s,s);drawRoof(b);
  if(NA>0&&b.st!=='faro'){ctx.fillStyle=NCOL;ctx.fillRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0);roofLights(b);}
  ctx.restore();}
function pitched(b,x0,y0,w,h,hor){ctx.fillStyle='rgba(255,255,255,.14)';if(hor)ctx.fillRect(x0,y0,w,h/2);else ctx.fillRect(x0,y0,w/2,h);
  ctx.strokeStyle='rgba(0,0,0,.16)';ctx.lineWidth=1.2;ctx.beginPath();if(hor)for(let k=8;k<w;k+=9){ctx.moveTo(x0+k,y0+2);ctx.lineTo(x0+k,y0+h-2);}else for(let k=8;k<h;k+=9){ctx.moveTo(x0+2,y0+k);ctx.lineTo(x0+w-2,y0+k);}ctx.stroke();
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;ctx.beginPath();if(hor){ctx.moveTo(x0+4,b.cy);ctx.lineTo(x0+w-4,b.cy);}else{ctx.moveTo(b.cx,y0+4);ctx.lineTo(b.cx,y0+h-4);}ctx.stroke();
  ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=2;ctx.strokeRect(x0+1,y0+1,w-2,h-2);}
function drawRoof(b){const x0=b.x0,y0=b.y0,w=b.x1-b.x0,h=b.y1-b.y0,st=b.st;
  if(st==='faro'){const r=w/2;ctx.fillStyle='#e9e3d8';ctx.beginPath();ctx.arc(b.cx,b.cy,r,0,TAU);ctx.fill();ctx.fillStyle='#c8383a';ctx.beginPath();ctx.arc(b.cx,b.cy,r*.72,0,TAU);ctx.fill();ctx.fillStyle='#e9e3d8';ctx.beginPath();ctx.arc(b.cx,b.cy,r*.48,0,TAU);ctx.fill();
    const a=gt*1.6;ctx.fillStyle=`rgba(255,236,150,${.22+NA*.4})`;ctx.beginPath();ctx.moveTo(b.cx,b.cy);ctx.arc(b.cx,b.cy,r*(6+NA*6),a-.18,a+.18);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffe58a';ctx.beginPath();ctx.arc(b.cx,b.cy,r*.28,0,TAU);ctx.fill();return;}
  if(st==='silo'){ctx.fillStyle=b.roof;ctx.beginPath();ctx.arc(b.cx,b.cy,w/2,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=2;for(let k=1;k<4;k++){ctx.beginPath();ctx.arc(b.cx,b.cy,w/2*k/4,0,TAU);ctx.stroke();}
    ctx.fillStyle='#5d636b';ctx.beginPath();ctx.arc(b.cx,b.cy,7,0,TAU);ctx.fill();return;}
  ctx.fillStyle=b.roof;ctx.fillRect(x0,y0,w,h);
  if(st==='house'){pitched(b,x0,y0,w,h,w>=h);if(b.barn){ctx.fillStyle='rgba(255,255,255,.1)';for(let k=6;k<(w>=h?w:h);k+=14)w>=h?ctx.fillRect(x0+k,y0+2,3,h-4):ctx.fillRect(x0+2,y0+k,w-4,3);}if(b.lido){const n=6;for(let k=0;k<n;k++){if(k%2){ctx.fillStyle='#f4f1ea';ctx.fillRect(x0+k*w/n,y0,w/n,h);}}}
    for(const d of b.deco)if(d.t==='chim'){ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(d.x+3,d.y+4,10,10);ctx.fillStyle='#6b4a3a';ctx.fillRect(d.x,d.y,10,10);ctx.fillStyle='#2a2020';ctx.fillRect(d.x+2,d.y+2,6,6);}roofExtra(b);return;}
  if(st==='church'){pitched(b,x0,y0,w,h,b.ridge==='h');return;}
  if(st==='castle'){drawCastle(b,x0,y0,w,h);return;}
  if(st==='bell'){ctx.fillStyle='rgba(255,255,255,.18)';poly(ctx,[x0,y0,x0+w,y0,b.cx,b.cy]);ctx.fill();ctx.fillStyle='rgba(0,0,0,.25)';poly(ctx,[x0,y0+h,x0+w,y0+h,b.cx,b.cy]);ctx.fill();ctx.fillStyle='rgba(0,0,0,.12)';poly(ctx,[x0+w,y0,x0+w,y0+h,b.cx,b.cy]);ctx.fill();return;}
  if(st==='stall'){const n=6;for(let k=0;k<n;k++){ctx.fillStyle=k%2?b.aw:b.roof;ctx.fillRect(x0+k*w/n,y0,w/n,h);}ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(x0,y0+h-6,w,6);return;}
  if(st==='frame'){ctx.fillStyle='rgba(60,62,68,.85)';ctx.fillRect(x0,y0,w,h);ctx.fillStyle='#a8aeb5';ctx.fillRect(x0,y0,w*.55,h);ctx.strokeStyle='#5d636b';ctx.lineWidth=3;ctx.beginPath();for(let k=0;k<=w;k+=32){ctx.moveTo(x0+k,y0);ctx.lineTo(x0+k,y0+h);}for(let k=0;k<=h;k+=32){ctx.moveTo(x0,y0+k);ctx.lineTo(x0+w,y0+k);}ctx.stroke();
    ctx.strokeStyle='rgba(200,120,40,.6)';ctx.lineWidth=1;ctx.beginPath();for(let k=4;k<w*.55;k+=8){ctx.moveTo(x0+k,y0);ctx.lineTo(x0+k,y0+h);}ctx.stroke();return;}
  if(st==='crusher'){ctx.fillStyle='#2a2522';for(let k=-h;k<w;k+=22){ctx.beginPath();ctx.moveTo(x0+k,y0);ctx.lineTo(x0+k+11,y0);ctx.lineTo(x0+k+11+h,y0+h);ctx.lineTo(x0+k+h,y0+h);ctx.closePath();ctx.save();ctx.beginPath();ctx.rect(x0,y0,w,h);ctx.clip();ctx.fill();ctx.restore();}
    ctx.fillStyle='#5d636b';ctx.fillRect(x0+w*.2,y0+h*.2,w*.6,h*.6);ctx.strokeStyle='#1a1a1a';ctx.lineWidth=3;ctx.strokeRect(x0+w*.2,y0+h*.2,w*.6,h*.6);ctx.fillStyle='#fff';ctx.font="800 18px 'Barlow Condensed',sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('PRESSA',b.cx,b.cy);return;}
  if(st==='stadium'){const m=26;ctx.fillStyle='#9a9ea6';ctx.fillRect(x0,y0,w,h);ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=1.5;ctx.beginPath();for(let k=4;k<m;k+=5){ctx.rect(x0+k,y0+k,w-2*k,h-2*k);}ctx.stroke();
    const sc=['#d83a3a','#2f7fbf','#f2c230','#3fa35a'];for(let k=0;k<4;k++){ctx.fillStyle=rgba(sc[k],.55);if(k<2)ctx.fillRect(x0+m*.2+k*(w-m*.4)/2,y0+2,(w-m*.4)/2,m-4);else ctx.fillRect(x0+m*.2+(k-2)*(w-m*.4)/2,y0+h-m+2,(w-m*.4)/2,m-4);}
    const fx=x0+m,fy=y0+m,fw=w-2*m,fh=h-2*m;for(let k=0;k<8;k++){ctx.fillStyle=k%2?'#3f8f3a':'#4a9c42';ctx.fillRect(fx,fy+k*fh/8,fw,fh/8);}
    ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2;ctx.strokeRect(fx+8,fy+8,fw-16,fh-16);ctx.beginPath();ctx.moveTo(fx+8,fy+fh/2);ctx.lineTo(fx+fw-8,fy+fh/2);ctx.stroke();ctx.beginPath();ctx.arc(fx+fw/2,fy+fh/2,Math.min(fw,fh)*.12,0,TAU);ctx.stroke();
    ctx.strokeRect(fx+fw/2-fw*.18,fy+8,fw*.36,fh*.12);ctx.strokeRect(fx+fw/2-fw*.18,fy+fh-8-fh*.12,fw*.36,fh*.12);return;}
  if(st==='cont'){ctx.strokeStyle='rgba(0,0,0,.22)';ctx.lineWidth=1.5;ctx.beginPath();const vert=h>w;if(vert)for(let k=5;k<h;k+=6){ctx.moveTo(x0+3,y0+k);ctx.lineTo(x0+w-3,y0+k);}else for(let k=5;k<w;k+=6){ctx.moveTo(x0+k,y0+3);ctx.lineTo(x0+k,y0+h-3);}ctx.stroke();
    ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=2;ctx.strokeRect(x0+1,y0+1,w-2,h-2);return;}
  if(st==='ware'){ctx.strokeStyle='rgba(0,0,0,.13)';ctx.lineWidth=1.4;ctx.beginPath();const vert=h>w;if(vert)for(let k=4;k<w;k+=8){ctx.moveTo(x0+k,y0);ctx.lineTo(x0+k,y0+h);}else for(let k=4;k<h;k+=8){ctx.moveTo(x0,y0+k);ctx.lineTo(x0+w,y0+k);}ctx.stroke();}
  else{ctx.fillStyle='rgba(255,255,255,.07)';ctx.fillRect(x0+6,y0+6,w-12,h-12);}
  ctx.strokeStyle=st==='tower'?'rgba(220,235,250,.35)':'rgba(255,255,255,.22)';ctx.lineWidth=4;ctx.strokeRect(x0+2,y0+2,w-4,h-4);
  for(const d of b.deco){
    if(d.t==='ac'){ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(d.x+3,d.y+4,d.w,d.h);ctx.fillStyle='#c9cdd1';ctx.fillRect(d.x,d.y,d.w,d.h);ctx.fillStyle='#8d949a';ctx.beginPath();ctx.arc(d.x+d.w/2,d.y+d.h/2,Math.min(d.w,d.h)*.32,0,TAU);ctx.fill();}
    else if(d.t==='vent'){ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.arc(d.x+2,d.y+3,d.r,0,TAU);ctx.fill();ctx.fillStyle='#9aa1a8';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,TAU);ctx.fill();ctx.fillStyle='#5f666d';ctx.beginPath();ctx.arc(d.x,d.y,d.r*.45,0,TAU);ctx.fill();}
    else if(d.t==='tank'){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(d.x+4,d.y+5,d.r,0,TAU);ctx.fill();ctx.fillStyle='#7a6a5a';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1.5;ctx.stroke();}
    else if(d.t==='sky'){ctx.fillStyle='rgba(170,210,235,.55)';ctx.fillRect(d.x,d.y,d.w,d.h);ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=1.5;ctx.strokeRect(d.x,d.y,d.w,d.h);}
    else if(d.t==='box'){ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(d.x+5,d.y+6,d.w,d.h);ctx.fillStyle=shadeAny(b.roof,.12);ctx.fillRect(d.x,d.y,d.w,d.h);ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=2;ctx.strokeRect(d.x,d.y,d.w,d.h);}
    else if(d.t==='heli'){ctx.fillStyle='#3d4148';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,TAU);ctx.fill();ctx.strokeStyle='#f2c230';ctx.lineWidth=3;ctx.beginPath();ctx.arc(d.x,d.y,d.r-5,0,TAU);ctx.stroke();
      ctx.fillStyle='#f4f4f4';const q=d.r*.42;ctx.fillRect(d.x-q,d.y-q,q*.4,q*2);ctx.fillRect(d.x+q*.6,d.y-q,q*.4,q*2);ctx.fillRect(d.x-q,d.y-q*.2,q*2,q*.4);}
    else if(d.t==='sol'){ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(d.x+3,d.y+4,d.w,d.h);ctx.fillStyle='#24406a';ctx.fillRect(d.x,d.y,d.w,d.h);ctx.strokeStyle='rgba(170,200,240,.5)';ctx.lineWidth=1;ctx.beginPath();for(let k=d.x+8;k<d.x+d.w;k+=8){ctx.moveTo(k,d.y);ctx.lineTo(k,d.y+d.h);}for(let k=d.y+10;k<d.y+d.h;k+=10){ctx.moveTo(d.x,k);ctx.lineTo(d.x+d.w,k);}ctx.stroke();}
    else if(d.t==='gar'){ctx.fillStyle='#4f7a34';ctx.fillRect(d.x,d.y,d.w,d.h);ctx.fillStyle='#6a9c45';for(let k=0;k<8;k++){ctx.beginPath();ctx.arc(d.x+6+((k*37)%Math.max(1,d.w-12)),d.y+6+((k*53)%Math.max(1,d.h-12)),5,0,TAU);ctx.fill();}ctx.strokeStyle='#8a6a49';ctx.lineWidth=3;ctx.strokeRect(d.x,d.y,d.w,d.h);}
    else if(d.t==='rpool'){ctx.fillStyle='#eef3f2';ctx.fillRect(d.x-5,d.y-5,d.w+10,d.h+10);ctx.fillStyle='#4cc3dc';ctx.fillRect(d.x,d.y,d.w,d.h);ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(d.x+4,d.y+d.h*.3);ctx.lineTo(d.x+d.w-4,d.y+d.h*.5);ctx.stroke();}
    else if(d.t==='ant'){ctx.strokeStyle='#3b3f46';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(d.x-12,d.y);ctx.lineTo(d.x+12,d.y);ctx.moveTo(d.x,d.y-12);ctx.lineTo(d.x,d.y+12);ctx.moveTo(d.x-8,d.y-8);ctx.lineTo(d.x+8,d.y+8);ctx.stroke();}
    else if(d.t==='sign'){ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(d.x+4,d.y+6,d.w,d.h);ctx.fillStyle='#1d1a22';ctx.fillRect(d.x,d.y,d.w,d.h);ctx.strokeStyle='#555';ctx.lineWidth=2;ctx.strokeRect(d.x,d.y,d.w,d.h);signText(d,.85);}
    else if(d.t==='avi'){ctx.fillStyle='#5d636b';ctx.beginPath();ctx.arc(d.x,d.y,5,0,TAU);ctx.fill();}
    else if(d.t==='stack'){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(d.x+5,d.y+6,d.r,0,TAU);ctx.fill();ctx.fillStyle='#7a6a5a';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,TAU);ctx.fill();ctx.fillStyle='#d8d2c6';ctx.fillRect(d.x-d.r,d.y-3,d.r*2,3);ctx.fillStyle='#1d1a18';ctx.beginPath();ctx.arc(d.x,d.y,d.r*.6,0,TAU);ctx.fill();
      if(R()<.12){const s=CAMH/(CAMH-b.h),px=cam.x+(d.x-cam.x)*s,py=cam.y+(d.y-cam.y)*s;part({x:px,y:py,vx:rnd(15,35),vy:rnd(-25,-5),life:rnd(2.5,4),t:0,ty:'hsmoke',s:8,g:14,dr:.2});}}}
  roofExtra(b);if(st==='special')roofSign(b,x0,y0,w,h);}
function signText(d,a){ctx.save();ctx.globalAlpha=a;const fs=Math.min(d.h*.7,d.w/(d.txt.length*.5));ctx.font=`800 ${fs}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=d.col;ctx.fillText(d.txt,d.x+d.w/2,d.y+d.h/2+1);ctx.restore();}
function roofLights(b){for(const d of b.deco){
    if(d.t==='sign'){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=NA*.55;ctx.drawImage(glowOf(d.col),d.x-20,d.y-30,d.w+40,d.h+60);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';signText(d,Math.min(1,.4+NA));}
    else if(d.t==='avi'&&(gt*1.2|0)%2){ctx.globalCompositeOperation='lighter';ctx.drawImage(GLOW.red,d.x-16,d.y-16,32,32);ctx.globalCompositeOperation='source-over';}
    else if(d.t==='heli'){ctx.fillStyle=`rgba(120,255,140,${NA})`;for(let k=0;k<8;k++){const a=k*TAU/8;ctx.beginPath();ctx.arc(d.x+Math.cos(a)*(d.r-4),d.y+Math.sin(a)*(d.r-4),2.5,0,TAU);ctx.fill();}}
    else if(d.t==='rpool'){ctx.fillStyle=`rgba(80,220,255,${NA*.6})`;ctx.fillRect(d.x,d.y,d.w,d.h);}}
  if(b.st==='special'&&b.lab){ctx.globalAlpha=NA;const w=b.x1-b.x0,fs=Math.min(30,w/(b.lab.length*.46));ctx.font=`800 ${fs}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=b.icon==='hospital'?'#ff5a5a':'#ffe9c8';ctx.fillText(b.lab,b.cx,b.cy+22);ctx.globalAlpha=1;}
  if(b.st==='stadium'&&NA>0){ctx.fillStyle=`rgba(200,255,190,${NA*.35})`;ctx.fillRect(b.x0+26,b.y0+26,b.x1-b.x0-52,b.y1-b.y0-52);}}
const _glows=new Map();function glowOf(col){let g=_glows.get(col);if(!g){const[r,gg,b]=hexRgb(col);g=glowSpr(`rgba(${r},${gg},${b},1)`);_glows.set(col,g);}return g;}
function roofSign(b,x0,y0,w,h){const k=b.icon,cx=b.cx,cy=b.cy;
  if(k==='hospital'){const q=Math.min(w,h)*.2;ctx.fillStyle='#e23b3b';ctx.fillRect(cx-q,cy-q*.36-14,q*2,q*.72);ctx.fillRect(cx-q*.36,cy-q-14,q*.72,q*2);}
  else if(k==='police'){star(cx,cy-16,Math.min(w,h)*.17,'#f2c230');}
  else if(k==='paint'){ctx.fillStyle='#fff3e6';ctx.beginPath();ctx.arc(cx,cy-12,18,0,TAU);ctx.fill();ctx.fillStyle='#e0782f';rr(ctx,cx-7,cy-26,14,24,4);ctx.fill();ctx.fillStyle='#1a1a1a';ctx.fillRect(cx-3,cy-32,6,6);}
  else if(k==='gun'){ctx.strokeStyle='#ff4a4a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy-12,16,0,TAU);ctx.moveTo(cx-24,cy-12);ctx.lineTo(cx+24,cy-12);ctx.moveTo(cx,cy-36);ctx.lineTo(cx,cy+12);ctx.stroke();}
  else if(k==='bank'){ctx.fillStyle='#b89a4a';ctx.font="400 46px 'Bebas Neue',Impact,sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('€',cx,cy-12);}
  else if(k==='contact'){const c=CONTACTS[b.site];if(c){ctx.fillStyle=c.col;ctx.beginPath();ctx.arc(cx,cy-12,22,0,TAU);ctx.fill();ctx.fillStyle='#1a0d06';ctx.font="400 34px 'Bebas Neue',Impact,sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c.ini,cx,cy-10);}}
  else if(k==='gas'){ctx.fillStyle='#fff6e8';rr(ctx,cx-9,cy-30,18,26,3);ctx.fill();ctx.fillStyle='#2f9e8f';ctx.fillRect(cx-6,cy-27,12,8);ctx.strokeStyle='#fff6e8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+9,cy-20);ctx.lineTo(cx+15,cy-14);ctx.lineTo(cx+15,cy-4);ctx.stroke();}
  else if(k==='plane'){ctx.fillStyle='#2f7fbf';ctx.save();ctx.translate(cx,cy-14);ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(-22,-4);ctx.lineTo(-22,4);ctx.closePath();ctx.fill();ctx.fillRect(-4,-22,8,44);ctx.fillRect(-22,-10,5,20);ctx.restore();}
  else if(k==='super'){ctx.strokeStyle='#1a1a1a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx-24,cy-32);ctx.lineTo(cx-16,cy-32);ctx.lineTo(cx-8,cy-8);ctx.lineTo(cx+18,cy-8);ctx.lineTo(cx+22,cy-24);ctx.lineTo(cx-12,cy-24);ctx.stroke();ctx.fillStyle='#1a1a1a';ctx.beginPath();ctx.arc(cx-6,cy-2,4,0,TAU);ctx.arc(cx+14,cy-2,4,0,TAU);ctx.fill();}
  else if(k==='cinema'){ctx.fillStyle='#1a1a1a';ctx.fillRect(cx-26,cy-30,52,30);ctx.fillStyle='#ffd23f';for(let i=0;i<6;i++){ctx.fillRect(cx-24+i*9,cy-28,5,4);ctx.fillRect(cx-24+i*9,cy-6,5,4);}}
  else if(k==='taxi'){ctx.fillStyle='#1a1a1a';for(let i=0;i<6;i++)ctx.fillRect(x0+8+i*((w-16)/6),cy-20+(i%2)*8,(w-16)/12,8);}
  if(b.lab){const fs=Math.min(30,w/(b.lab.length*.46));ctx.font=`800 ${fs}px 'Barlow Condensed',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.55)';ctx.strokeText(b.lab,cx,cy+22);ctx.fillStyle=k==='hospital'?'#e23b3b':'#fff6e8';ctx.fillText(b.lab,cx,cy+22);}}
function star(cx,cy,r,col){ctx.fillStyle=col;ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr2=k%2?r*.45:r;ctx.lineTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2);}ctx.closePath();ctx.fill();}
/* chiome degli alberi (un po' in prospettiva) */
const TREE_SPR=[0,1,2].map(v=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');const rg=mulberry(77+v*13);
  const base=['#2f6b2a','#3a7a2c','#2d5f35'][v],hi=['#5aa043','#6db04a','#4f9450'][v];
  g.fillStyle=shade(base,-.25);g.beginPath();g.arc(48,48,44,0,TAU);g.fill();
  for(let k=0;k<9;k++){const a=rg()*TAU,d=rg()*22;g.fillStyle=base;g.beginPath();g.arc(48+Math.cos(a)*d,48+Math.sin(a)*d,18+rg()*10,0,TAU);g.fill();}
  for(let k=0;k<7;k++){const a=rg()*TAU,d=rg()*18;g.fillStyle=hi;g.beginPath();g.arc(40+Math.cos(a)*d,40+Math.sin(a)*d,8+rg()*7,0,TAU);g.fill();}
  return c;});
function drawTrees(){const s=CAMH/(CAMH-55);
  const cx0=Math.max(0,Math.floor(view.x0/CW)),cx1=Math.min(CXN-1,Math.floor(view.x1/CW)),cy0=Math.max(0,Math.floor(view.y0/CW)),cy1=Math.min(CYN-1,Math.floor(view.y1/CW));
  for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++)for(const i of treeIdx[cy*CXN+cx]){const t=trees[i];if(!inView(t.x,t.y,60))continue;
    const x=cam.x+(t.x-cam.x)*s,y=cam.y+(t.y-cam.y)*s,r=t.r*s*1.04;ctx.drawImage(TREE_SPR[t.v],x-r,y-r,r*2,r*2);}}
/* ---------------- TERRENI DELL'ENTROTERRA ---------------- */
function hillShade(g,x,y,X,Y){const i=ti(x,y),h=th[i];if(h<8)return;
  const a=th[ti(Math.min(MW-1,x+1),y)],b=th[ti(Math.max(0,x-1),y)],c=th[ti(x,Math.min(MH-1,y+1))],d=th[ti(x,Math.max(0,y-1))];
  const s=((a-b)+(c-d))*.02;if(s>0){g.fillStyle=`rgba(255,248,228,${Math.min(.28,s)})`;}else{g.fillStyle=`rgba(18,22,44,${Math.min(.42,-s)})`;}g.fillRect(X,Y,T,T);
  if(h>50){const band=h>>4;g.strokeStyle='rgba(60,45,30,.18)';g.lineWidth=1.4;g.beginPath();if((a>>4)!==band&&a>8){g.moveTo(X+T,Y);g.lineTo(X+T,Y+T);}if((c>>4)!==band&&c>8){g.moveTo(X,Y+T);g.lineTo(X+T,Y+T);}g.stroke();}}
const CROP=[['#cdb05a','#b49440','#e8d38a'],['#5e8f3a','#3f6e26','#7fb050'],['#8a6240','#6b4a2e','#a37a52'],['#4f7f2a','#f2c230','#6b3d1a'],['#7d8a4a','#8e6bbf','#b79be0'],['#6f9a32','#4f7a22','#c9b04a']];
function landTile(g,x,y,t,X,Y,i,rg){const v=tv[i];
  if(t===FL){const C=CROP[v&7]||CROP[0],vert=!!(v&8);g.fillStyle=C[0];g.fillRect(X,Y,T,T);const c=v&7;
    if(c===3){g.fillStyle='rgba(30,60,20,.35)';for(let k=0;k<T;k+=8)vert?g.fillRect(X+k+2,Y,3,T):g.fillRect(X,Y+k+2,T,3);for(let a=4;a<T;a+=10)for(let b=4;b<T;b+=10){const px=X+(vert?a:b)+rg()*2,py=Y+(vert?b:a)+rg()*2;g.fillStyle=C[1];g.beginPath();g.arc(px,py,3.6,0,TAU);g.fill();g.fillStyle=C[2];g.beginPath();g.arc(px,py,1.5,0,TAU);g.fill();}}
    else if(c===4){g.fillStyle='rgba(90,70,40,.35)';for(let k=0;k<T;k+=10)vert?g.fillRect(X+k,Y,3,T):g.fillRect(X,Y+k,T,3);for(let k=5;k<T;k+=10){g.fillStyle=C[1];vert?rr(g,X+k-1,Y+1,6,T-2,3):rr(g,X+1,Y+k-1,T-2,6,3);g.fill();g.fillStyle=C[2];for(let j=0;j<6;j++){const q=rg()*T;vert?g.fillRect(X+k,Y+q,2,2):g.fillRect(X+q,Y+k,2,2);}}}
    else{for(let k=0;k<T;k+=(c===2?6:8)){g.fillStyle=C[1];vert?g.fillRect(X+k,Y,c===2?2:3,T):g.fillRect(X,Y+k,T,c===2?2:3);}
      for(let k=0;k<(c===1||c===5?18:10);k++){g.fillStyle=c===1||c===5?C[2]:'rgba(255,240,200,.25)';const px=X+rg()*T,py=Y+rg()*T;if(c===1){g.beginPath();g.arc(px,py,2.6,0,TAU);g.fill();}else g.fillRect(px,py,c===5?2:2.5,c===5?4:1.5);}}
    hillShade(g,x,y,X,Y);return true;}
  if(t===RK){g.fillStyle=y>=230&&x<40||y>590?'#7d7a74':'#8e8b85';g.fillRect(X,Y,T,T);for(let k=0;k<6;k++){g.fillStyle=rg()<.5?'rgba(40,38,36,.22)':'rgba(255,255,250,.16)';g.beginPath();g.ellipse(X+rg()*T,Y+rg()*T,4+rg()*10,3+rg()*6,rg()*3,0,TAU);g.fill();}
    g.strokeStyle='rgba(30,28,26,.3)';g.lineWidth=1.2;g.beginPath();for(let k=0;k<2;k++){let px=X+rg()*T,py=Y+rg()*T;g.moveTo(px,py);for(let j=0;j<3;j++){px+=(rg()-.5)*24;py+=(rg()-.5)*24;g.lineTo(px,py);}}g.stroke();
    for(let k=0;k<4;k++){g.fillStyle='#6e6b66';g.beginPath();g.arc(X+rg()*T,Y+rg()*T,1.5+rg()*2.5,0,TAU);g.fill();}hillShade(g,x,y,X,Y);return true;}
  if(t===NV){g.fillStyle='#eef3f8';g.fillRect(X,Y,T,T);for(let k=0;k<5;k++){g.fillStyle='rgba(150,175,210,.18)';g.beginPath();g.ellipse(X+rg()*T,Y+rg()*T,6+rg()*14,4+rg()*8,rg()*3,0,TAU);g.fill();}
    for(let k=0;k<8;k++){g.fillStyle='rgba(255,255,255,.9)';g.fillRect(X+rg()*T,Y+rg()*T,1.5,1.5);}hillShade(g,x,y,X,Y);return true;}
  if((t===G||t===TR)&&(th[i]>0||v)){const base=t===TR?(v===1?'#4c7a37':v===2?'#e9eff5':v===3?'#8a8781':'#5a9142'):v===1?'#7aa44c':v===2?'#6a9a44':'#5f9645';
    g.fillStyle=base;g.fillRect(X,Y,T,T);const snow=t===TR&&v===2,rock=t===TR&&v===3;
    for(let k=0;k<10;k++){g.fillStyle=snow?'rgba(150,175,210,.2)':rock?'rgba(40,38,36,.2)':rg()<.5?'rgba(30,70,20,.22)':'rgba(190,225,130,.14)';g.beginPath();g.arc(X+rg()*T,Y+rg()*T,2+rg()*4,0,TAU);g.fill();}
    if(t===G&&v===1&&rg()<.5){for(let k=0;k<7;k++){g.fillStyle=pickr(rg,['#ffffff','#c9a0ff','#ffe066','#ff9ec4']);g.beginPath();g.arc(X+rg()*T,Y+rg()*T,1.6,0,TAU);g.fill();}}
    if(t===G&&v===2&&rg()<.35){g.fillStyle='rgba(90,70,40,.35)';g.beginPath();g.ellipse(X+rg()*T,Y+rg()*T,4,3,0,0,TAU);g.fill();}
    if(t===G&&!v&&rg()<.12){const fc=pickr(rg,['#fff6e0','#ffd23f','#ff6b4a','#c9a0ff']);g.fillStyle=fc;for(let k=0;k<6;k++){g.beginPath();g.arc(X+rg()*T,Y+rg()*T,1.8,0,TAU);g.fill();}}
    if(t===TR){const tr=trees[tTr[i]];if(tr){g.fillStyle='rgba(10,30,10,.3)';g.beginPath();g.arc(tr.x+9,tr.y+12,tr.r*.95,0,TAU);g.fill();}}
    hillShade(g,x,y,X,Y);return true;}
  return false;}
/* alberi: latifoglie (0-2), pino (3), ulivo (4), palma (5), abete innevato (6), cipresso (7) */
(function(){const mk=(fn)=>{const c=document.createElement('canvas');c.width=c.height=96;fn(c.getContext('2d'));return c;};
  TREE_SPR[3]=mk(g=>{g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.arc(48,48,44,0,TAU);g.fill();for(let r=0;r<4;r++){const R2=42-r*10;g.fillStyle=['#1f4d2b','#285e33','#30703c','#3d8247'][r];g.beginPath();for(let k=0;k<16;k++){const a=k/16*TAU,q=k%2?R2*.72:R2;g.lineTo(48+Math.cos(a+r*.2)*q,48+Math.sin(a+r*.2)*q);}g.closePath();g.fill();}g.fillStyle='#5a9a5a';g.beginPath();g.arc(44,44,4,0,TAU);g.fill();});
  TREE_SPR[4]=mk(g=>{const rg=mulberry(404);g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.arc(48,48,40,0,TAU);g.fill();for(let k=0;k<14;k++){const a=rg()*TAU,d=rg()*20;g.fillStyle=rg()<.5?'#7d8f6a':'#93a37f';g.beginPath();g.arc(48+Math.cos(a)*d,48+Math.sin(a)*d,10+rg()*8,0,TAU);g.fill();}for(let k=0;k<20;k++){g.fillStyle='#c9d4b8';g.fillRect(30+rg()*36,30+rg()*36,2,2);}});
  TREE_SPR[5]=mk(g=>{g.strokeStyle='#3f8a3a';g.lineCap='round';for(let k=0;k<8;k++){const a=k/8*TAU+.2;g.lineWidth=7;g.beginPath();g.moveTo(48,48);g.quadraticCurveTo(48+Math.cos(a+.3)*26,48+Math.sin(a+.3)*26,48+Math.cos(a)*44,48+Math.sin(a)*44);g.stroke();g.strokeStyle=k%2?'#4f9e45':'#3f8a3a';}g.fillStyle='#8a6a3a';g.beginPath();g.arc(48,48,6,0,TAU);g.fill();});
  TREE_SPR[6]=mk(g=>{for(let r=0;r<4;r++){const R2=42-r*10;g.fillStyle=['#24502f','#2d5f38','#e8eef4','#f6f9fc'][r];g.beginPath();for(let k=0;k<16;k++){const a=k/16*TAU+r*.3,q=k%2?R2*.7:R2;g.lineTo(48+Math.cos(a)*q,48+Math.sin(a)*q);}g.closePath();g.fill();}});
  TREE_SPR[7]=mk(g=>{g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(52,52,22,22,0,0,TAU);g.fill();g.fillStyle='#24502a';g.beginPath();g.arc(48,48,22,0,TAU);g.fill();g.fillStyle='#2f6534';g.beginPath();g.arc(45,45,15,0,TAU);g.fill();g.fillStyle='#3f7d44';g.beginPath();g.arc(43,43,7,0,TAU);g.fill();});})();
function roofExtra(b){for(const d of b.deco){if(d.t==='snow'){const x0=b.x0,y0=b.y0,w=b.x1-b.x0,h=b.y1-b.y0,rg=mulberry(b.id*7+3);ctx.fillStyle='rgba(246,249,252,.92)';ctx.beginPath();
      ctx.moveTo(x0+3,y0+3);for(let k=0;k<=8;k++)ctx.lineTo(x0+3+(w-6)*k/8,y0+3+rg()*h*.18);ctx.lineTo(x0+w-3,y0+h-3);for(let k=8;k>=0;k--)ctx.lineTo(x0+3+(w-6)*k/8,y0+h-3-rg()*h*.18);ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(170,190,220,.35)';ctx.fillRect(x0+w*.48,y0+4,w*.04,h-8);}
    else if(d.t==='sky2'){ctx.fillStyle='rgba(170,210,235,.6)';ctx.fillRect(d.x,d.y,d.w,d.h);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1;ctx.strokeRect(d.x,d.y,d.w,d.h);ctx.beginPath();ctx.moveTo(d.x+d.w/2,d.y);ctx.lineTo(d.x+d.w/2,d.y+d.h);ctx.stroke();}
    else if(d.t==='flag'){ctx.strokeStyle='#5d636b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x,d.y-2);ctx.stroke();ctx.fillStyle=d.col;ctx.fillRect(d.x,d.y-12,14+Math.sin(gt*4+d.x)*2,9);}
    else if(d.t==='pots'){for(let k=0;k<d.n;k++){ctx.fillStyle='#b5653a';ctx.beginPath();ctx.arc(d.x+k*12,d.y,4,0,TAU);ctx.fill();ctx.fillStyle=k%2?'#e94e3c':'#3fa35a';ctx.beginPath();ctx.arc(d.x+k*12,d.y-1,3.5,0,TAU);ctx.fill();}}}}
function drawCastle(b,x0,y0,w,h){ctx.fillStyle='#a49e92';ctx.fillRect(x0,y0,w,h);const rg=mulberry(b.id);for(let k=0;k<w*h/600;k++){ctx.fillStyle=rg()<.5?'rgba(0,0,0,.1)':'rgba(255,255,255,.1)';ctx.fillRect(x0+rg()*(w-10),y0+rg()*(h-6),10,6);}
  ctx.fillStyle='#8a8478';const m=9;for(let k=0;k<w;k+=m*2){ctx.fillRect(x0+k,y0,m,5);ctx.fillRect(x0+k,y0+h-5,m,5);}for(let k=0;k<h;k+=m*2){ctx.fillRect(x0,y0+k,5,m);ctx.fillRect(x0+w-5,y0+k,5,m);}
  if(b.keep){ctx.fillStyle='#5d574d';ctx.fillRect(x0+w*.3,y0+h*.3,w*.4,h*.4);ctx.fillStyle='#c8383a';ctx.fillRect(b.cx,b.cy-16,14+Math.sin(gt*3)*2,9);ctx.fillStyle='#3a342c';ctx.fillRect(b.cx-1,b.cy-16,2,18);}
  ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=2;ctx.strokeRect(x0+1,y0+1,w-2,h-2);}
