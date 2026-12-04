/* ---------------- ARREDO URBANO, SEMAFORI, RAMPE, NAVI E GRU ---------------- */
const PROPS=[],RAMPS=[],LIGHTS=new Map(),LIGHTL=[];let propIdx=null;
const NEON=['CAFFÈ LAMPO','PIZZA ROVENTE','HOTEL AURORA','CINEMA ASTRA','BAR ZENIT','RADIO ROVENTE','GELATI NUVOLA','PALESTRA TITANO','DISCO FARO','PASTA FRESCA','TEATRO LUNA','SALA GIOCHI'];
function addProp(t,x,y,a,o){const p=Object.assign({t,x,y,a:a||0,st:0,id:PROPS.length},o||{});PROPS.push(p);return p;}
function genExtras(){const rg=mulberry(9191);
  // lampioni, idranti, cestini e fermate lungo i marciapiedi
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){if(map[ti(tx,ty)]!==SW)continue;
    for(let d=0;d<4;d++){const nx=tx+D4[d][0],ny=ty+D4[d][1];if(!isRoad(nx,ny)||isX(nx,ny))continue;if(tBr[ti(nx,ny)]>=0)continue;
      const along=d%2===0?ty:tx,a=d*Math.PI/2,cx=(tx+.5)*T+D4[d][0]*22,cy=(ty+.5)*T+D4[d][1]*22,px=-D4[d][1],py=D4[d][0];
      if(along%3===0)addProp('lamp',cx,cy,a);
      else if(along%11===5)addProp('hyd',cx+px*14,cy+py*14,a);
      else if(along%17===8&&rg()<.4)addProp('stop',cx-D4[d][0]*6,cy-D4[d][1]*6,a);
      else if(along%7===2&&rg()<.35)addProp('bin',(tx+.5)*T-D4[d][0]*20,(ty+.5)*T-D4[d][1]*20,a);
      break;}}
  // panchine nei parchi e nelle piazze
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const t=map[ti(tx,ty)];if(t!==PZ)continue;let g=-1;for(let d=0;d<4;d++)if(tile(tx+D4[d][0],ty+D4[d][1])===G)g=d;
    if(g>=0&&rg()<.25)addProp('bench',(tx+.5)*T+D4[g][0]*20,(ty+.5)*T+D4[g][1]*20,g*Math.PI/2+Math.PI/2);}
  // asciugamani e ombrelloni in spiaggia
  for(let ty=Y0+2;ty<Y1-2;ty++){if(rg()<.45){const x=(140+.3+rg()*1.4)*T,y=(ty+rg())*T,c=pickr(rg,['#e94e3c','#2f7fbf','#f2c230','#3fa35a','#c2456b','#ff7a1a']);
    addProp('towel',x,y+20,rg()*.6-.3,{col:pickr(rg,['#f4f1ea','#ff9a2e','#4aa8ff','#ff3d7f'])});OVL.push({t:'umb',x,y,r:24,col:c});}}
  // semafori: incroci con quattro uscite
  for(const v of VR)for(const h of HR){if(h.d!==v.d||h.nl||v.nl)continue;const vx=v.x,hy=h.y;if(hy<v.y0||hy+2>v.y1||vx<h.x0||vx+2>h.x1)continue;
    const ex=[isRoad(vx+2,hy),isRoad(vx,hy+2),isRoad(vx-1,hy),isRoad(vx,hy-1)];if(!ex.every(Boolean))continue;
    const L={C:{x:(vx+1)*T,y:(hy+1)*T},ph:((vx*7+hy*13)%18)};LIGHTS.set(ti(vx,hy),L);LIGHTL.push(L);
    addProp('sem',vx*T-9,hy*T-9,0,{L});addProp('sem',(vx+2)*T+9,(hy+2)*T+9,Math.PI,{L});}
  // rampe per i salti: a metà dei rettilinei più lunghi
  DIST.forEach((D,d)=>{const cand=[];
    VR.forEach(v=>{if(v.d!==d)return;for(let j=0;j<D.HY.length-1;j++){const a=D.HY[j]+2,b=D.HY[j+1];if(b-a>=8)cand.push({vx:v.x,y:Math.floor((a+b)/2)});}});
    HR.forEach(h=>{if(h.d!==d)return;for(let i=0;i<D.VX.length-1;i++){const a=D.VX[i]+2,b=D.VX[i+1];if(b-a>=9)cand.push({hy:h.y,x:Math.floor((a+b)/2)});}});
    const r2=mulberry(500+d);for(let k=0;k<4&&cand.length;k++){const c=cand.splice(Math.floor(r2()*cand.length),1)[0];
      if(c.vx!=null)RAMPS.push({id:'r'+d+'_'+k,x:(c.vx+1)*T,y:(c.y+.5)*T,a:r2()<.5?Math.PI/2:-Math.PI/2,d});
      else RAMPS.push({id:'r'+d+'_'+k,x:(c.x+.5)*T,y:(c.hy+1)*T,a:r2()<.5?0:Math.PI,d});}});
  // navi e gru del porto, traghetto
  OVL.push({t:'ship',x:2*T,y:37*T,l:12*T,w:2.3*T,a:Math.PI/2,h:70,col:'#2e4a6b',seed:3});
  OVL.push({t:'ship',x:2*T,y:80*T,l:14*T,w:2.4*T,a:-Math.PI/2,h:80,col:'#6b2e2e',seed:7});
  OVL.push({t:'ship',x:21*T,y:1.7*T,l:10*T,w:2.2*T,a:0,h:60,col:'#e8e2d8',seed:11,ferry:1});
  OVL.push({t:'ship',x:72*T,y:110*T,l:13*T,w:2.3*T,a:Math.PI,h:70,col:'#2f5d3a',seed:5});
  const c0=SITES.cont0;if(c0)OVL.push({t:'gantry',x0:20.4*T,x1:30.6*T,yA:60.4*T,yB:66.6*T,h:150});
  OVL.push({t:'pcrane',x:2*T,y:63.5*T,h:190});
  // indice per pezzi
  propIdx=[];for(let i=0;i<CXN*CYN;i++)propIdx.push([]);
  for(const p of PROPS){const cx=clamp(Math.floor(p.x/CW),0,CXN-1),cy=clamp(Math.floor(p.y/CW),0,CYN-1);propIdx[cy*CXN+cx].push(p);}
  for(const o of OVL){if(o.x0!=null){o.cx=(o.x0+o.x1)/2;o.cy=o.y0!=null?(o.y0+o.y1)/2:(o.yA+o.yB)/2;o.rad=Math.hypot(o.x1-o.x0,(o.y1||o.yB)-(o.y0||o.yA))/2+80;}else{o.cx=o.x;o.cy=o.y;o.rad=(o.l||o.len||60)/2+(o.len||0)/2+120;}}}
function lightState(L,axisV){const t=(gt+L.ph)%18;if(axisV)return t<7.5?0:t<9?1:2;return t>=9&&t<16.5?0:t>=16.5?1:2;}
function propsNear(x,y,fn){const cx=Math.floor(x/CW),cy=Math.floor(y/CW);for(let j=cy-1;j<=cy+1;j++)for(let i=cx-1;i<=cx+1;i++){if(i<0||j<0||i>=CXN||j>=CYN)continue;for(const p of propIdx[j*CXN+i])fn(p);}}
const KNOCK={lamp:1,hyd:1,bin:1,bench:1,stop:1,sem:1};
function carProps(c){if(c.z>0||c.dead)return;const sp=cspd(c);if(sp<45)return;const r=c.t.l/2+4;
  propsNear(c.x,c.y,p=>{if(p.st||!KNOCK[p.t])return;const dx=p.x-c.x,dy=p.y-c.y;if(dx*dx+dy*dy>r*r)return;const ca=Math.cos(c.a),sa=Math.sin(c.a),u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
    if(Math.abs(u)>c.t.l/2+3||Math.abs(v)>c.t.w/2+4)return;
    p.st=1;p.fa=Math.atan2(c.vy,c.vx)+(R()-.5)*.6;p.kt=gt;const k=p.t==='lamp'||p.t==='sem'||p.t==='stop'?.84:.94;c.vx*=k;c.vy*=k;sparks(p.x,p.y,5);sfxClang(p.x,p.y,p.t);
    if(p.t==='hyd')p.spray=gt+16;if(c.drv==='P'){shakeCam(4);if(p.t==='lamp'||p.t==='sem')S.st.lampioni=(S.st.lampioni||0)+1;}});}
let propT=0;function propsUpd(dt){propT-=dt;
  for(const o of OVL)if(o.t==='tcrane')o.a+=o.sp*dt*(Math.sin(gt*.05+o.cx)>0?1:-1);
  // getti d'acqua degli idranti rotti
  for(const p of PROPS)if(p.spray&&p.spray>gt&&inView(p.x,p.y,80)&&R()<dt*40){const a=-Math.PI/2+rnd(-.5,.5);part({x:p.x,y:p.y,vx:Math.cos(a)*rnd(40,110),vy:Math.sin(a)*rnd(40,110),life:rnd(.5,.9),t:0,ty:'water',s:rnd(3,6),g:6,dr:1});}
  if(propT>0)return;propT=2;const f=focus();
  for(const p of PROPS)if(p.st&&D2(p.x,p.y,f.x,f.y)>1700*1700&&!inView(p.x,p.y,80)){p.st=0;p.spray=0;}
  for(const s of solids)if(s.off&&s.k==='pump'&&gt-s.offT>90&&D2(s.x,s.y,f.x,f.y)>1600*1600){s.off=false;s.hp=30;}}
/* rampe: le auto in velocità nella direzione giusta decollano */
function rampCheck(c){if(c.z>0||c.dead)return;const sp=cspd(c);if(sp<90)return;
  for(const r of RAMPS){const dx=c.x-r.x,dy=c.y-r.y;if(Math.abs(dx)>T*1.3||Math.abs(dy)>T*1.3)continue;const ca=Math.cos(r.a),sa=Math.sin(r.a),u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
    if(Math.abs(u)>T*.5||Math.abs(v)>T)continue;const va=Math.atan2(c.vy,c.vx);
    if(Math.abs(angDiff(va,r.a))<.75&&sp>170){c.z=1;c.vz=Math.min(390,sp*.78);c.jx=c.x;c.jy=c.y;c.jr=r;sfxRamp(c.x,c.y);}
    else if(Math.abs(angDiff(va,r.a+Math.PI))<1.2){c.z=1;c.vz=Math.min(140,sp*.3);c.jr=null;}
    return;}}
/* ---------------- DISEGNO ---------------- */
function drawRamps(){for(const r of RAMPS){if(!inView(r.x,r.y,90))continue;ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a);
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(-T*.5+6,-T+6,T,T*2);
  const g=ctx.createLinearGradient(-T*.5,0,T*.5,0);g.addColorStop(0,'#6a6f78');g.addColorStop(1,'#c9ced4');ctx.fillStyle=g;ctx.fillRect(-T*.5,-T,T,T*2);
  ctx.fillStyle='#f2c230';for(let k=0;k<5;k++){const y=-T+8+k*24;ctx.beginPath();ctx.moveTo(-14,y);ctx.lineTo(6,y+8);ctx.lineTo(-14,y+16);ctx.lineTo(-6,y+8);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#1a1a1a';ctx.fillRect(T*.5-5,-T,5,T*2);ctx.restore();}}
function drawGroundProps(){const cx0=Math.max(0,Math.floor(view.x0/CW)),cx1=Math.min(CXN-1,Math.floor(view.x1/CW)),cy0=Math.max(0,Math.floor(view.y0/CW)),cy1=Math.min(CYN-1,Math.floor(view.y1/CW));
  for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++)for(const p of propIdx[cy*CXN+cx]){if(!inView(p.x,p.y,40))continue;
    if(p.t==='hyd'){if(p.st){ctx.fillStyle='#7a1d1d';ctx.beginPath();ctx.arc(p.x,p.y,4,0,TAU);ctx.fill();continue;}ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(p.x+2,p.y+3,6,0,TAU);ctx.fill();ctx.fillStyle='#d83a3a';ctx.beginPath();ctx.arc(p.x,p.y,5.5,0,TAU);ctx.fill();ctx.fillStyle='#f2c230';ctx.beginPath();ctx.arc(p.x,p.y,2.4,0,TAU);ctx.fill();}
    else if(p.t==='bin'){ctx.save();ctx.translate(p.x,p.y);if(p.st){ctx.rotate(p.fa);ctx.fillStyle='#2e5a3a';rr(ctx,-9,-5,18,10,3);ctx.fill();ctx.fillStyle='#bdb5a6';for(let k=0;k<4;k++)ctx.fillRect(10+k*5,(k%2?-4:3),4,3);}else{ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.arc(2,3,7,0,TAU);ctx.fill();ctx.fillStyle='#2e5a3a';ctx.beginPath();ctx.arc(0,0,6.5,0,TAU);ctx.fill();ctx.fillStyle='#1d3a26';ctx.beginPath();ctx.arc(0,0,4,0,TAU);ctx.fill();}ctx.restore();}
    else if(p.t==='bench'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.st?p.a+(p.fa||0)*.4:p.a);ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(-13,-3,28,10);ctx.fillStyle='#8a5a32';ctx.fillRect(-14,-5,28,9);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-14,-1,28,1.2);ctx.fillRect(-14,2,28,1.2);ctx.fillStyle='#333';ctx.fillRect(-14,-6,28,2);ctx.restore();}
    else if(p.t==='towel'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.col;ctx.fillRect(-8,-16,16,32);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(-8,-6,16,4);ctx.restore();}
    else if(p.t==='stop'&&p.st){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.fa);ctx.fillStyle='rgba(160,200,230,.5)';ctx.fillRect(-26,-6,52,12);ctx.restore();}
    else if((p.t==='lamp'||p.t==='sem')&&p.st){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.fa);ctx.strokeStyle='#3b3f46';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(48,0);ctx.stroke();ctx.fillStyle=p.t==='lamp'?'#d8d2c0':'#222';ctx.fillRect(44,-4,10,8);ctx.restore();}}}
function drawSolids(){for(const s of solids){if(!inView(s.x,s.y,s.r+40))continue;
  if(s.k==='fount'){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(s.x+4,s.y+6,s.r,0,TAU);ctx.fill();ctx.fillStyle='#d9cdb8';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);ctx.fill();ctx.fillStyle='#4aa3c9';ctx.beginPath();ctx.arc(s.x,s.y,s.r-7,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;for(let k=0;k<3;k++){const rr2=((gt*14+k*12)%(s.r-12))+6;ctx.globalAlpha=1-rr2/(s.r-8);ctx.beginPath();ctx.arc(s.x,s.y,rr2,0,TAU);ctx.stroke();}ctx.globalAlpha=1;
    ctx.fillStyle='#c9bda6';ctx.beginPath();ctx.arc(s.x,s.y,10,0,TAU);ctx.fill();ctx.fillStyle='rgba(220,245,255,.9)';ctx.beginPath();ctx.arc(s.x,s.y,5+Math.sin(gt*8)*1.5,0,TAU);ctx.fill();
    if(inView(s.x,s.y,0)&&R()<.5)part({x:s.x,y:s.y,vx:rnd(-50,50),vy:rnd(-50,50),life:.5,t:0,ty:'water',s:3,dr:1});}
  else if(s.k==='pump'){if(s.off){ctx.fillStyle='#1a1614';ctx.beginPath();ctx.arc(s.x,s.y,9,0,TAU);ctx.fill();continue;}ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(s.x-7,s.y-9,16,20);ctx.fillStyle='#e9e4da';rr(ctx,s.x-8,s.y-11,16,20,3);ctx.fill();ctx.fillStyle='#e23b3b';ctx.fillRect(s.x-8,s.y-11,16,6);ctx.fillStyle='#222';ctx.fillRect(s.x-4,s.y-2,8,5);}
  else if(s.k==='wreck'){for(let k=0;k<s.n;k++){const sp=carSprite(k%2?'berlina':'pulce',s.col,true);ctx.save();ctx.translate(s.x+k*3,s.y-k*4);ctx.rotate(s.a+k*.5);ctx.drawImage(sp.c,-sp.w/2,-sp.h/2,sp.w,sp.h);ctx.restore();}}
  else if(drawSolid2(s)){}
  else if(s.k==='pile'){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(s.x+3,s.y+4,s.r+2,s.r*.8,0,0,TAU);ctx.fill();ctx.fillStyle=s.col;for(let k=0;k<4;k++){ctx.fillRect(s.x-s.r+k*3,s.y-s.r*.6+k*4,s.r*2-k*6,5);}}}}
/* oggetti alti, sopra le auto: lampioni, semafori, ombrelloni, pensiline, navi, gru */
function persp(x,y,h){const s=CAMH/(CAMH-h);return[cam.x+(x-cam.x)*s,cam.y+(y-cam.y)*s,s];}
function drawTallProps(){const cx0=Math.max(0,Math.floor(view.x0/CW)),cx1=Math.min(CXN-1,Math.floor(view.x1/CW)),cy0=Math.max(0,Math.floor(view.y0/CW)),cy1=Math.min(CYN-1,Math.floor(view.y1/CW));
  ctx.lineCap='round';
  for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++)for(const p of propIdx[cy*CXN+cx]){if(p.st||!inView(p.x,p.y,60))continue;
    if(p.t==='lamp'){const[hx,hy]=persp(p.x,p.y,80);const ex=hx+Math.cos(p.a)*16,ey=hy+Math.sin(p.a)*16;
      ctx.fillStyle='#2e3238';ctx.beginPath();ctx.arc(p.x,p.y,3.2,0,TAU);ctx.fill();ctx.strokeStyle='#545a63';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(ex,ey);ctx.stroke();
      ctx.fillStyle='#3b4047';ctx.beginPath();ctx.arc(hx,hy,2.4,0,TAU);ctx.fill();ctx.fillStyle=ENV.dark>.3?'#fff1c8':'#cfc8b4';ctx.beginPath();ctx.ellipse(ex,ey,6,4,p.a,0,TAU);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.stroke();p.hx=ex;p.hy=ey;}
    else if(p.t==='sem'){const[hx,hy]=persp(p.x,p.y,70);ctx.strokeStyle='#3b3f46';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(hx,hy);ctx.stroke();
      ctx.fillStyle='#1c1c1f';rr(ctx,hx-7,hy-7,14,14,3);ctx.fill();const sv=lightState(p.L,true),sh=lightState(p.L,false),col=s=>s===0?'#3df07a':s===1?'#ffc43d':'#ff3b3b';
      ctx.fillStyle=col(sv);ctx.beginPath();ctx.arc(hx,hy-3,2.6,0,TAU);ctx.fill();ctx.fillStyle=col(sh);ctx.beginPath();ctx.arc(hx,hy+3,2.6,0,TAU);ctx.fill();p.hx=hx;p.hy=hy;p.sv=sv;p.sh=sh;}
    else if(p.t==='stop'){const[hx,hy,s]=persp(p.x,p.y,40);ctx.save();ctx.translate(hx,hy);ctx.rotate(p.a+Math.PI/2);ctx.fillStyle='rgba(150,195,225,.55)';ctx.fillRect(-28*s,-8*s,56*s,16*s);ctx.strokeStyle='#4a4f57';ctx.lineWidth=2;ctx.strokeRect(-28*s,-8*s,56*s,16*s);ctx.fillStyle='#ffd23f';ctx.fillRect(22*s,-11*s,7*s,5*s);ctx.restore();}}
  ctx.lineCap='butt';
  for(const o of OVL){if(!inView(o.cx,o.cy,o.rad))continue;drawOvl(o);}}
function drawOvl(o){if(o.t==='wind'||o.t==='wheel'||o.t==='lift'){drawOvl2(o);return;}
  if(o.t==='umb'){const[x,y,s]=persp(o.x,o.y,45);const r=o.r*s;ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.arc(o.x+6,o.y+8,o.r,0,TAU);ctx.fill();
    for(let k=0;k<8;k++){ctx.fillStyle=k%2?o.col:'#f4f1ea';ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,r,k*TAU/8,(k+1)*TAU/8);ctx.closePath();ctx.fill();}ctx.fillStyle='#555';ctx.beginPath();ctx.arc(x,y,2,0,TAU);ctx.fill();}
  else if(o.t==='canopy'){const f=focus(),under=f.x>o.x0&&f.x<o.x1&&f.y>o.y0&&f.y<o.y1;const s=CAMH/(CAMH-70),q=(x,y)=>[cam.x+(x-cam.x)*s,cam.y+(y-cam.y)*s];
    const[a,b]=q(o.x0,o.y0),[c,d]=q(o.x1,o.y1);ctx.globalAlpha=under?.35:.95;ctx.fillStyle='#eef1f3';ctx.fillRect(a,b,c-a,d-b);ctx.fillStyle=o.col;ctx.fillRect(a,b,c-a,10*s);ctx.fillRect(a,d-10*s,c-a,10*s);
    ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=2;ctx.strokeRect(a,b,c-a,d-b);ctx.globalAlpha=1;}
  else if(o.t==='flood'){const[x,y]=persp(o.x,o.y,o.h);ctx.strokeStyle='#5d636b';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='#e8e4d8';ctx.fillRect(x-9,y-6,18,12);o.hx=x;o.hy=y;}
  else if(o.t==='ship')drawShip(o);
  else if(o.t==='plane'){ctx.save();ctx.translate(o.x+18,o.y+26);ctx.rotate(o.a);ctx.fillStyle='rgba(0,0,0,.22)';drawPlaneShape(1);ctx.restore();const[x,y,s]=persp(o.x,o.y,40);ctx.save();ctx.translate(x,y);ctx.rotate(o.a);ctx.scale(s,s);ctx.fillStyle='#eef1f3';drawPlaneShape(0);ctx.restore();}
  else if(o.t==='boat'){const[x,y,s]=persp(o.x,o.y,18);ctx.save();ctx.translate(x,y);ctx.rotate(o.a+Math.sin(gt+o.x)*.03);ctx.scale(s,s);ctx.fillStyle='rgba(0,10,20,.25)';ctx.beginPath();ctx.ellipse(6,8,40,15,0,0,TAU);ctx.fill();
    ctx.fillStyle=o.col;ctx.beginPath();ctx.moveTo(-38,-13);ctx.lineTo(22,-13);ctx.quadraticCurveTo(44,0,22,13);ctx.lineTo(-38,13);ctx.closePath();ctx.fill();ctx.fillStyle='#c9a77a';ctx.fillRect(-32,-9,40,18);ctx.fillStyle='#eef1f3';rr(ctx,-14,-8,20,16,4);ctx.fill();ctx.fillStyle='#2a3440';ctx.fillRect(2,-6,4,12);ctx.restore();}
  else if(o.t==='tcrane'){const[bx,by,s]=persp(o.x,o.y,o.h);ctx.strokeStyle='#d9a21b';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(bx,by);ctx.stroke();
    ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(o.x+30,o.y+40);ctx.lineTo(o.x+30+Math.cos(o.a)*o.len,o.y+40+Math.sin(o.a)*o.len);ctx.stroke();
    const ca=Math.cos(o.a),sa=Math.sin(o.a),L=o.len*s,Lb=o.len*.3*s;ctx.save();ctx.translate(bx,by);ctx.rotate(o.a);ctx.fillStyle='#f2b51e';ctx.fillRect(-Lb,-5*s,L+Lb,10*s);
    ctx.strokeStyle='rgba(90,60,0,.6)';ctx.lineWidth=1.5;ctx.beginPath();for(let k=-Lb;k<L;k+=12*s){ctx.moveTo(k,-5*s);ctx.lineTo(k+6*s,5*s);}ctx.stroke();ctx.fillStyle='#5d636b';ctx.fillRect(-Lb,-9*s,24*s,18*s);
    const tp=(Math.sin(gt*.3+o.x)*.4+.55)*L;ctx.fillStyle='#333';ctx.fillRect(tp-4*s,-7*s,8*s,14*s);ctx.fillStyle='#8a8f96';ctx.fillRect(tp-10*s,10*s,20*s,10*s);ctx.restore();}
  else if(o.t==='gantry'){const k=(Math.sin(gt*.12)*.5+.5),y=o.yA+(o.yB-o.yA)*k,[ax,ay,s]=persp(o.x0,y,o.h),[bx,by]=persp(o.x1,y,o.h);
    ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(o.x0+30,y+30,o.x1-o.x0,22);ctx.strokeStyle='#c0392b';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(o.x0,y-20);ctx.lineTo(ax,ay-20*s);ctx.moveTo(o.x0,y+20);ctx.lineTo(ax,ay+20*s);ctx.moveTo(o.x1,y-20);ctx.lineTo(bx,by-20*s);ctx.moveTo(o.x1,y+20);ctx.lineTo(bx,by+20*s);ctx.stroke();
    ctx.fillStyle='#d6453a';ctx.fillRect(ax,ay-22*s,bx-ax,44*s);ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1.5;ctx.beginPath();for(let x=ax;x<bx;x+=14*s){ctx.moveTo(x,ay-22*s);ctx.lineTo(x+7*s,ay+22*s);}ctx.stroke();
    const tx=ax+(bx-ax)*(Math.sin(gt*.4)*.4+.5);ctx.fillStyle='#2b2b2b';ctx.fillRect(tx-14*s,ay-26*s,28*s,52*s);}
  else if(o.t==='pcrane'){const[x,y,s]=persp(o.x,o.y,o.h);ctx.strokeStyle='#2f7fbf';ctx.lineWidth=7;ctx.beginPath();for(const[dx,dy]of[[-50,-60],[50,-60],[-50,60],[50,60]]){ctx.moveTo(o.x+dx,o.y+dy);ctx.lineTo(x+dx*s,y+dy*s);}ctx.stroke();
    ctx.fillStyle='#3a8fd0';ctx.fillRect(x-60*s,y-70*s,120*s,140*s);ctx.fillStyle='#2b6aa0';ctx.fillRect(x-14*s,y-260*s,28*s,330*s);ctx.fillStyle='#f2c230';ctx.fillRect(x-24*s,y-30*s,48*s,30*s);}}
function drawPlaneShape(sh){const c=ctx;c.beginPath();c.ellipse(0,0,95,13,0,0,TAU);c.fill();c.beginPath();c.moveTo(10,-12);c.lineTo(-20,-95);c.lineTo(-38,-95);c.lineTo(-18,-12);c.closePath();c.fill();c.beginPath();c.moveTo(10,12);c.lineTo(-20,95);c.lineTo(-38,95);c.lineTo(-18,12);c.closePath();c.fill();
  c.beginPath();c.moveTo(-70,-8);c.lineTo(-92,-36);c.lineTo(-100,-36);c.lineTo(-88,-6);c.closePath();c.fill();c.beginPath();c.moveTo(-70,8);c.lineTo(-92,36);c.lineTo(-100,36);c.lineTo(-88,6);c.closePath();c.fill();
  if(!sh){c.fillStyle='#2f7fbf';c.fillRect(-80,-3,150,6);c.fillStyle='#1a2733';c.beginPath();c.ellipse(84,0,9,8,0,-1.2,1.2);c.fill();c.fillStyle='#8a9096';for(const s of[-1,1]){c.beginPath();c.ellipse(-12,s*46,12,6,0,0,TAU);c.fill();}c.fillStyle='#d83a3a';c.fillRect(-100,-3,12,6);}}
function drawRunway(){for(const a of APT){if(a.x1<view.x0||a.x0>view.x1||a.y1<view.y0||a.y0>view.y1)continue;ctx.fillStyle='#2e3036';ctx.fillRect(a.x0,a.y0,a.x1-a.x0,a.y1-a.y0);
  const cx=(a.x0+a.x1)/2;ctx.fillStyle='#f4f1ea';for(let y=a.y0+260;y<a.y1-260;y+=110)ctx.fillRect(cx-4,y,8,60);
  for(const[y,dir]of[[a.y0+30,1],[a.y1-30,-1]]){for(let k=0;k<8;k++)ctx.fillRect(a.x0+16+k*28,y-(dir>0?0:90),14,90);ctx.font="400 60px 'Bebas Neue',sans-serif";ctx.textAlign='center';ctx.save();ctx.translate(cx,y+dir*160);if(dir<0)ctx.rotate(Math.PI);ctx.fillText(dir>0?'36':'18',0,20);ctx.restore();}
  ctx.fillStyle='#f4f1ea';ctx.fillRect(a.x0+6,a.y0,4,a.y1-a.y0);ctx.fillRect(a.x1-10,a.y0,4,a.y1-a.y0);
  ctx.strokeStyle='#f2c230';ctx.lineWidth=4;ctx.setLineDash([20,14]);ctx.beginPath();ctx.moveTo(a.x0-120,a.y0+200);ctx.lineTo(a.x0-120,a.y1-200);ctx.moveTo(a.x0-120,a.y0+600);ctx.lineTo(a.x0,a.y0+600);ctx.moveTo(a.x0-120,a.y1-600);ctx.lineTo(a.x0,a.y1-600);ctx.stroke();ctx.setLineDash([]);
  if(ENV.dark>.2){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=ENV.dark*.9;for(let y=a.y0;y<a.y1;y+=80){ctx.drawImage(GLOW.white,a.x0-6,y-6,12,12);ctx.drawImage(GLOW.white,a.x1-6,y-6,12,12);}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}}}
function drawShip(o){const[x,y,s]=persp(o.x,o.y,o.h),rg=mulberry(o.seed);ctx.save();
  ctx.translate(o.x+10,o.y+14);ctx.rotate(o.a);ctx.fillStyle='rgba(0,10,20,.3)';ctx.beginPath();ctx.ellipse(0,0,o.l/2,o.w/2,0,0,TAU);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(x,y);ctx.rotate(o.a);ctx.scale(s,s);const L=o.l/2,Wd=o.w/2;
  ctx.fillStyle=o.col;ctx.beginPath();ctx.moveTo(-L,-Wd);ctx.lineTo(L-Wd*1.6,-Wd);ctx.quadraticCurveTo(L+Wd*.3,0,L-Wd*1.6,Wd);ctx.lineTo(-L,Wd);ctx.closePath();ctx.fill();
  ctx.fillStyle=o.ferry?'#c9c3b8':'#8a5a3a';ctx.fillRect(-L+8,-Wd+8,o.l-Wd*2.2,o.w-16);
  if(o.ferry){ctx.fillStyle='#f4f1ea';rr(ctx,-L*.6,-Wd*.8,L*1.1,Wd*1.6,14);ctx.fill();ctx.fillStyle='#2f7fbf';for(let k=0;k<12;k++)ctx.fillRect(-L*.55+k*L*.09,-Wd*.7,L*.05,6),ctx.fillRect(-L*.55+k*L*.09,Wd*.7-6,L*.05,6);ctx.fillStyle='#d83a3a';ctx.beginPath();ctx.arc(L*.2,0,14,0,TAU);ctx.fill();}
  else{for(let x2=-L+20;x2<L-Wd*2.2;x2+=34)for(let y2=-Wd+14;y2<Wd-20;y2+=26){if(rg()<.85){ctx.fillStyle=pickr(rg,CONT);ctx.fillRect(x2,y2,30,22);ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(x2,y2+18,30,4);}}
    ctx.fillStyle='#eef1f3';ctx.fillRect(-L+4,-Wd*.85,46,Wd*1.7);ctx.fillStyle='#2a3440';ctx.fillRect(-L+30,-Wd*.7,10,Wd*1.4);ctx.fillStyle='#d83a3a';ctx.fillRect(-L+12,-6,12,12);}
  ctx.restore();o.lx=x;o.ly=y;}
/* ---------------- OGGETTI DELL'ENTROTERRA: pale eoliche, ruota panoramica, seggiovie, balle di fieno, tende ---------------- */
function drawSolid2(s){
  if(s.k==='hay'){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(s.x+4,s.y+5,s.r,0,TAU);ctx.fill();ctx.fillStyle='#d9b54c';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);ctx.fill();
    ctx.strokeStyle='rgba(120,90,30,.55)';ctx.lineWidth=1.5;ctx.beginPath();for(let k=0;k<3;k++)ctx.arc(s.x,s.y,s.r*(.3+k*.25),k,k+4.5);ctx.stroke();return true;}
  if(s.k==='tent'){ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(s.x-12,s.y-9,28,22);ctx.fillStyle=s.col;poly(ctx,[s.x-14,s.y-11,s.x+14,s.y-11,s.x+14,s.y+11,s.x-14,s.y+11]);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(s.x-14,s.y-11,28,11);ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(s.x-14,s.y);ctx.lineTo(s.x+14,s.y);ctx.stroke();return true;}
  if(s.k==='pole'||s.k==='wheelb')return true;
  return false;}
function drawOvl2(o){ctx.lineCap='round';
  if(o.t==='wind'){const[tx,ty,s]=persp(o.x,o.y,o.h);ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(o.x+6,o.y+8);ctx.lineTo(o.x+60,o.y+90);ctx.stroke();
    ctx.strokeStyle='#dfe3e6';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(tx,ty);ctx.stroke();ctx.strokeStyle='#b9c0c6';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(o.x+2,o.y);ctx.lineTo(tx+2,ty);ctx.stroke();
    const ph=gt*o.sp,px=Math.cos(o.a+Math.PI/2),py=Math.sin(o.a+Math.PI/2),L=110;ctx.strokeStyle='#f4f6f8';ctx.lineWidth=6;
    for(let k=0;k<3;k++){const q=ph+k*TAU/3,hz=Math.cos(q)*L,vt=Math.sin(q)*L,[bx,by]=persp(o.x+px*hz,o.y+py*hz,o.h+vt);ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(bx,by);ctx.stroke();}
    ctx.fillStyle='#c9ced4';ctx.beginPath();ctx.arc(tx,ty,7*s,0,TAU);ctx.fill();return;}
  if(o.t==='wheel'){const ax=1,ay=0,r=o.r,hc=r+30,N=14,ph=gt*.15,pts=[];
    for(let k=0;k<N;k++){const q=ph+k/N*TAU;pts.push(persp(o.x+ax*Math.cos(q)*r,o.y+ay*Math.cos(q)*r,hc+Math.sin(q)*r));}
    const[cx,cy]=persp(o.x,o.y,hc);ctx.strokeStyle='#8a8f96';ctx.lineWidth=6;for(const dx of[-40,40]){ctx.beginPath();ctx.moveTo(o.x+dx,o.y+20);ctx.lineTo(cx,cy);ctx.stroke();}
    ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=2;for(const p of pts){ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(p[0],p[1]);ctx.stroke();}
    ctx.strokeStyle='#ff4f8b';ctx.lineWidth=5;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke();
    const col=['#ffd23f','#4aa8ff','#5ee38a','#ff7a1a','#c77dff','#ff3d7f'];pts.forEach((p,k)=>{ctx.fillStyle=col[k%col.length];ctx.fillRect(p[0]-9,p[1]-6,18,14);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(p[0]-9,p[1]+5,18,3);});
    if(NA>.2){ctx.fillStyle=`rgba(255,220,120,${NA*.8})`;for(const p of pts){ctx.beginPath();ctx.arc(p[0],p[1]-8,3,0,TAU);ctx.fill();}}
    ctx.fillStyle='#5d636b';ctx.beginPath();ctx.arc(cx,cy,10,0,TAU);ctx.fill();return;}
  if(o.t==='lift'){const L=Math.hypot(o.x1-o.x0,o.y1-o.y0),n=Math.max(2,Math.round(L/320)),P=(t,h)=>persp(o.x0+(o.x1-o.x0)*t,o.y0+(o.y1-o.y0)*t,h);
    ctx.strokeStyle='#6b7078';ctx.lineWidth=5;for(let k=0;k<=n;k++){const t=k/n,gx=o.x0+(o.x1-o.x0)*t,gy=o.y0+(o.y1-o.y0)*t,[tx,ty]=P(t,o.h);ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(tx,ty);ctx.stroke();}
    const a=P(0,o.h),b=P(1,o.h),nx=-(o.y1-o.y0)/L*10,ny=(o.x1-o.x0)/L*10;ctx.strokeStyle='#2b2d33';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(a[0]+nx,a[1]+ny);ctx.lineTo(b[0]+nx,b[1]+ny);ctx.moveTo(a[0]-nx,a[1]-ny);ctx.lineTo(b[0]-nx,b[1]-ny);ctx.stroke();
    const m=Math.round(L/90);for(let k=0;k<m;k++){const up=k%2,t0=((gt*.012*(up?1:-1)+k/m)%1+1)%1,[cx,cy]=P(t0,o.h-12);ctx.fillStyle=up?'#e23b3b':'#2f7fbf';ctx.fillRect(cx+(up?nx:-nx)-7,cy+(up?ny:-ny)-5,14,10);
      if(up){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(cx+nx-3,cy+ny,2.5,0,TAU);ctx.arc(cx+nx+3,cy+ny,2.5,0,TAU);ctx.fill();}}}}
