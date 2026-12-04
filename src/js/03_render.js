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
      g.fillStyle='rgba(8,28,44,.5)';edgeStrip(g,X,Y,d,9);g.fillStyle='rgba(200,236,250,.4)';edgeStrip(g,X,Y,d,2,9);}return;}
  }
  if(t===RD){const br=isBridgeWater(i);
    g.fillStyle=br?'#4b4e57':'#383b44';
    if(br)g.fillRect(X,Y+(tile(x,y-1)===WA?4:0),T,T-(tile(x,y-1)===WA?4:0)-(tile(x,y+1)===WA?4:0));else g.fillRect(X,Y,T,T);
    speck(g,X,Y,rg,7,'rgba(255,255,255,.035)','rgba(0,0,0,.09)');
    const v=tV[i]>=0,h=tH[i]>=0;g.fillStyle='#e6e0d0';
    if(v&&!h){if(x===VR[tV[i]].x)g.fillRect(X+T-2,Y+16,4,32);if(isX(x,y+1))zebraV(g,X,Y+T-27);if(isX(x,y-1))zebraV(g,X,Y+5);}
    else if(h&&!v){if(y===HR[tH[i]].y)g.fillRect(X+16,Y+T-2,32,4);if(isX(x+1,y))zebraH(g,X+T-27,Y);if(isX(x-1,y))zebraH(g,X+5,Y);}
    else{g.fillStyle='rgba(0,0,0,.05)';g.fillRect(X,Y,T,T);}
    if(br){for(const[dy,yy]of[[-1,Y],[1,Y+T-7]])if(tile(x,y+dy)===WA){g.fillStyle='#9aa2aa';g.fillRect(X,yy,T,7);g.fillStyle='#5d646b';for(let k=0;k<4;k++)g.fillRect(X+k*16+2,yy-1,5,9);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(X,yy+1,T,1.5);}}
    return;}
  if(t===SW){g.fillStyle='#b4ab9d';g.fillRect(X,Y,T,T);g.fillStyle='rgba(0,0,0,.07)';g.fillRect(X+31,Y,1.5,T);g.fillRect(X,Y+31,T,1.5);g.fillRect(X,Y,T,1.2);g.fillRect(X,Y,1.2,T);
    speck(g,X,Y,rg,4,'rgba(255,255,255,.08)','rgba(60,40,30,.08)');
    for(let d=0;d<4;d++){const n=tile(x+D4[d][0],y+D4[d][1]);if(n===RD){g.fillStyle='#857d71';edgeStrip(g,X,Y,d,6);g.fillStyle='#d8cfc1';edgeStrip(g,X,Y,d,2,6);}}
    return;}
  if(t===G||t===TR){g.fillStyle='#5a9142';g.fillRect(X,Y,T,T);for(let k=0;k<12;k++){g.fillStyle=rg()<.5?'rgba(30,70,20,.22)':'rgba(170,220,120,.14)';g.beginPath();g.arc(X+rg()*T,Y+rg()*T,2+rg()*4,0,TAU);g.fill();}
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
}
function renderChunk(cx,cy){
  const c=document.createElement('canvas'),px=Math.round(CW*RS);c.width=c.height=px;
  const g=c.getContext('2d');g.setTransform(RS,0,0,RS,-cx*CW*RS,-cy*CW*RS);
  const tx0=cx*CS,ty0=cy*CS;
  for(let y=ty0;y<ty0+CS;y++)for(let x=tx0;x<tx0+CS;x++)drawTile(g,x,y);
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
function setView(){const hw=W/2/ZOOM,hh=H/2/ZOOM;let sx=0,sy=0;if(cam.shake>0){sx=(R()-.5)*cam.shake;sy=(R()-.5)*cam.shake;}
  view.x0=cam.x-hw;view.x1=cam.x+hw;view.y0=cam.y-hh;view.y1=cam.y+hh;
  ctx.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,DPR*(W/2-(cam.x+sx)*ZOOM),DPR*(H/2-(cam.y+sy)*ZOOM));}
const inView=(x,y,m)=>x>view.x0-m&&x<view.x1+m&&y>view.y0-m&&y<view.y1+m;
function drawGround(){
  ctx.fillStyle='#27658b';ctx.fillRect(view.x0-10,view.y0-10,view.x1-view.x0+20,view.y1-view.y0+20);
  const cx0=Math.max(0,Math.floor(view.x0/CW)),cx1=Math.min(CXN-1,Math.floor(view.x1/CW)),cy0=Math.max(0,Math.floor(view.y0/CW)),cy1=Math.min(CYN-1,Math.floor(view.y1/CW));
  for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++){const c=getChunk(cx,cy);
    if(c)ctx.drawImage(c,cx*CW,cy*CW,CW+.75,CW+.75);else{ctx.fillStyle='#3a3540';ctx.fillRect(cx*CW,cy*CW,CW,CW);}}}

/* ---------------- EDIFICI IN PROSPETTIVA: il tetto si allarga attorno alla camera ---------------- */
const CAMH=1500;let bstamp=1;const bseen=new Uint32Array(4096);
function visibleBlds(){bstamp++;const out=[],m=2;
  const cx0=Math.max(0,Math.floor(view.x0/CW)-1),cx1=Math.min(CXN-1,Math.floor(view.x1/CW)+1),cy0=Math.max(0,Math.floor(view.y0/CW)-1),cy1=Math.min(CYN-1,Math.floor(view.y1/CW)+1);
  for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++)for(const id of bldIdx[cy*CXN+cx]){if(bseen[id]===bstamp)continue;bseen[id]=bstamp;const b=blds[id];
    const s=CAMH/(CAMH-b.h),rx0=cam.x+(b.x0-cam.x)*s,rx1=cam.x+(b.x1-cam.x)*s,ry0=cam.y+(b.y0-cam.y)*s,ry1=cam.y+(b.y1-cam.y)*s;
    if(Math.max(b.x1,rx1)<view.x0-m||Math.min(b.x0,rx0)>view.x1+m||Math.max(b.y1,ry1)<view.y0-m||Math.min(b.y0,ry0)>view.y1+m)continue;out.push(b);}
  for(const b of out)b._d=D2(b.cx,b.cy,cam.x,cam.y);out.sort((a,b)=>b._d-a._d);return out;}
const WALLF={s:.08,e:-.12,w:-.3,n:-.45};
function drawWall(b,ax,ay,bx,by,s,f){const cx=cam.x,cy=cam.y;
  const rax=cx+(ax-cx)*s,ray=cy+(ay-cy)*s,rbx=cx+(bx-cx)*s,rby=cy+(by-cy)*s;
  ctx.fillStyle=shadeAny(b.wall,f);poly(ctx,[ax,ay,bx,by,rbx,rby,rax,ray]);ctx.fill();
  const st=b.st;if(st==='cont'||st==='faro')return;
  ctx.beginPath();
  const nf=st==='house'?1:Math.max(1,Math.round(b.h/32));
  for(let k=1;k<nf;k++){const sk=CAMH/(CAMH-b.h*k/nf);ctx.moveTo(cx+(ax-cx)*sk,cy+(ay-cy)*sk);ctx.lineTo(cx+(bx-cx)*sk,cy+(by-cy)*sk);}
  const len=Math.hypot(bx-ax,by-ay),step=st==='ware'?10:st==='house'?40:st==='tower'?16:22,nm=Math.floor(len/step);
  for(let k=1;k<nm;k++){const t=k/nm,px=ax+(bx-ax)*t,py=ay+(by-ay)*t;ctx.moveTo(px,py);ctx.lineTo(cx+(px-cx)*s,cy+(py-cy)*s);}
  ctx.strokeStyle=st==='tower'?'rgba(190,225,255,.16)':st==='ware'?'rgba(0,0,0,.14)':'rgba(0,0,0,.2)';ctx.lineWidth=st==='tower'?1.6:1.2;ctx.stroke();
  // linea di base scura
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();}
const _sh=new Map();
function shadeAny(c,f){const k=c+f;let v=_sh.get(k);if(v)return v;if(c[0]==='#')v=shade(c,f);else{const m=c.match(/\d+/g).map(Number);const h='#'+m.slice(0,3).map(n=>n.toString(16).padStart(2,'0')).join('');v=shade(h,f);}_sh.set(k,v);return v;}
function drawBld(b){const cx=cam.x,cy=cam.y,s=CAMH/(CAMH-b.h);
  if(cy<b.y0)drawWall(b,b.x0,b.y0,b.x1,b.y0,s,WALLF.n);
  if(cy>b.y1)drawWall(b,b.x0,b.y1,b.x1,b.y1,s,WALLF.s);
  if(cx<b.x0)drawWall(b,b.x0,b.y0,b.x0,b.y1,s,WALLF.w);
  if(cx>b.x1)drawWall(b,b.x1,b.y0,b.x1,b.y1,s,WALLF.e);
  ctx.save();ctx.translate(cx*(1-s),cy*(1-s));ctx.scale(s,s);drawRoof(b);ctx.restore();}
function drawRoof(b){const x0=b.x0,y0=b.y0,w=b.x1-b.x0,h=b.y1-b.y0,st=b.st;
  if(st==='faro'){const r=w/2;ctx.fillStyle='#e9e3d8';ctx.beginPath();ctx.arc(b.cx,b.cy,r,0,TAU);ctx.fill();ctx.fillStyle='#c8383a';ctx.beginPath();ctx.arc(b.cx,b.cy,r*.72,0,TAU);ctx.fill();ctx.fillStyle='#e9e3d8';ctx.beginPath();ctx.arc(b.cx,b.cy,r*.48,0,TAU);ctx.fill();
    const a=gt*1.6;ctx.fillStyle='rgba(255,236,150,.22)';ctx.beginPath();ctx.moveTo(b.cx,b.cy);ctx.arc(b.cx,b.cy,r*6,a-.18,a+.18);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffe58a';ctx.beginPath();ctx.arc(b.cx,b.cy,r*.28,0,TAU);ctx.fill();return;}
  ctx.fillStyle=b.roof;ctx.fillRect(x0,y0,w,h);
  if(st==='house'){const hor=w>=h;ctx.fillStyle='rgba(255,255,255,.14)';if(hor)ctx.fillRect(x0,y0,w,h/2);else ctx.fillRect(x0,y0,w/2,h);
    ctx.strokeStyle='rgba(0,0,0,.16)';ctx.lineWidth=1.2;ctx.beginPath();if(hor)for(let k=8;k<w;k+=9){ctx.moveTo(x0+k,y0+2);ctx.lineTo(x0+k,y0+h-2);}else for(let k=8;k<h;k+=9){ctx.moveTo(x0+2,y0+k);ctx.lineTo(x0+w-2,y0+k);}ctx.stroke();
    ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;ctx.beginPath();if(hor){ctx.moveTo(x0+4,b.cy);ctx.lineTo(x0+w-4,b.cy);}else{ctx.moveTo(b.cx,y0+4);ctx.lineTo(b.cx,y0+h-4);}ctx.stroke();
    ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=2;ctx.strokeRect(x0+1,y0+1,w-2,h-2);return;}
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
      ctx.fillStyle='#f4f4f4';const q=d.r*.42;ctx.fillRect(d.x-q,d.y-q,q*.4,q*2);ctx.fillRect(d.x+q*.6,d.y-q,q*.4,q*2);ctx.fillRect(d.x-q,d.y-q*.2,q*2,q*.4);}}
  if(st==='special')roofSign(b,x0,y0,w,h);}
function roofSign(b,x0,y0,w,h){const k=b.icon,cx=b.cx,cy=b.cy;
  if(k==='hospital'){const q=Math.min(w,h)*.2;ctx.fillStyle='#e23b3b';ctx.fillRect(cx-q,cy-q*.36-14,q*2,q*.72);ctx.fillRect(cx-q*.36,cy-q-14,q*.72,q*2);}
  else if(k==='police'){star(cx,cy-16,Math.min(w,h)*.17,'#f2c230');}
  else if(k==='paint'){ctx.fillStyle='#fff3e6';ctx.beginPath();ctx.arc(cx,cy-12,18,0,TAU);ctx.fill();ctx.fillStyle='#e0782f';rr(ctx,cx-7,cy-26,14,24,4);ctx.fill();ctx.fillStyle='#1a1a1a';ctx.fillRect(cx-3,cy-32,6,6);}
  else if(k==='gun'){ctx.strokeStyle='#ff4a4a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy-12,16,0,TAU);ctx.moveTo(cx-24,cy-12);ctx.lineTo(cx+24,cy-12);ctx.moveTo(cx,cy-36);ctx.lineTo(cx,cy+12);ctx.stroke();}
  else if(k==='bank'){ctx.fillStyle='#b89a4a';ctx.font="400 46px 'Bebas Neue',Impact,sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('€',cx,cy-12);}
  else if(k==='contact'){const c=CONTACTS[b.site];if(c){ctx.fillStyle=c.col;ctx.beginPath();ctx.arc(cx,cy-12,22,0,TAU);ctx.fill();ctx.fillStyle='#1a0d06';ctx.font="400 34px 'Bebas Neue',Impact,sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c.ini,cx,cy-10);}}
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
