/* ---------------- GIORNO E NOTTE, PIOGGIA, LUCI ---------------- */
const ENV={tod:18.2,rain:0,rainT:0,wT:150,flash:0,thT:0};
function envUpd(dt){if(S.set.cycle)ENV.tod=(ENV.tod+dt/30)%24;else ENV.tod=12.5;
  if(S.set.meteo){ENV.wT-=dt;if(ENV.wT<=0){ENV.rainT=ENV.rainT>0?0:(R()<.5?rnd(.55,1):0);ENV.wT=ENV.rainT>0?rnd(70,130):rnd(140,260);}}else ENV.rainT=0;
  ENV.rain+=(ENV.rainT-ENV.rain)*Math.min(1,dt*.12);if(ENV.rain<.01)ENV.rain=0;
  if(ENV.rain>.65&&R()<dt*.025&&MODE!=='title'){ENV.flash=1;ENV.thT=gt+rnd(.6,2.2);}
  if(ENV.thT&&gt>ENV.thT){ENV.thT=0;sfxThunder();}
  ENV.flash=Math.max(0,ENV.flash-dt*2.5);
  const h=ENV.tod;let d=0;if(h>=20.5||h<4.5)d=1;else if(h>=18.3)d=(h-18.3)/2.2;else if(h<6.5)d=(6.5-h)/2;
  ENV.dark=d;NA=Math.min(.78,d*.66+ENV.rain*.16);
  const dusk=h>16.5&&h<20.5?Math.sin((h-16.5)/4*Math.PI):0;ENV.dusk=dusk;
  const r=Math.round(lerp(lerp(14,40,dusk*(1-d)),10,d)),g=Math.round(lerp(lerp(18,22,dusk),12,d)),b=Math.round(lerp(lerp(40,46,dusk),36,d));
  NCOL=`rgba(${r},${g},${b},${NA})`;}
function clockStr(){const h=Math.floor(ENV.tod),m=Math.floor((ENV.tod-h)*60/10)*10;return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');}
/* mappa delle luci a mezza risoluzione: buio con dei buchi dove ci sono luci */
const LM=document.createElement('canvas'),lg=LM.getContext('2d');
function mkLightSpr(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.45,'rgba(0,0,0,.75)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return c;}
function mkCone(){const c=document.createElement('canvas');c.width=256;c.height=160;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,256,0);gr.addColorStop(0,'rgba(0,0,0,.95)');gr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gr;g.beginPath();g.moveTo(0,70);g.lineTo(256,0);g.lineTo(256,160);g.lineTo(0,90);g.closePath();g.fill();return c;}
const LSPR=mkLightSpr(),CONE=mkCone();
function lightPass(){if(NA<=.01)return;const k=.5,w=Math.ceil(W*k),h=Math.ceil(H*k);if(LM.width!==w||LM.height!==h){LM.width=w;LM.height=h;}
  lg.globalCompositeOperation='source-over';lg.clearRect(0,0,w,h);lg.fillStyle=NCOL;lg.fillRect(0,0,w,h);
  const z=ZOOM*k,sx=x=>(x-cam.x)*z+w/2,sy=y=>(y-cam.y)*z+h/2;
  lg.globalCompositeOperation='destination-out';
  const L=(x,y,r,a)=>{if(x<view.x0-r||x>view.x1+r||y<view.y0-r||y>view.y1+r)return;lg.globalAlpha=a;const R2=r*z;lg.drawImage(LSPR,sx(x)-R2,sy(y)-R2,R2*2,R2*2);};
  const dk=ENV.dark;
  if(dk>.05){
    const cx0=Math.max(0,Math.floor(view.x0/CW)-1),cx1=Math.min(CXN-1,Math.floor(view.x1/CW)+1),cy0=Math.max(0,Math.floor(view.y0/CW)-1),cy1=Math.min(CYN-1,Math.floor(view.y1/CW)+1);
    for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++)for(const p of propIdx[cy*CXN+cx]){if(p.st)continue;if(p.t==='lamp')L(p.x+Math.cos(p.a)*16,p.y+Math.sin(p.a)*16,150,.85);else if(p.t==='sem')L(p.x,p.y,40,.5);else if(p.t==='stop')L(p.x,p.y,60,.6);}
    for(const o of OVL){if(o.t==='flood')L(o.x+(o.x<(o.cx||o.x)?1:1)*0,o.y,420,.8);else if(o.t==='canopy')L(o.cx,o.cy,190,.9);else if(o.t==='ship')L(o.x,o.y,120,.5);}
    for(const b of blds)if(b.st==='special'&&inView(b.cx,b.cy,300))L(b.cx,b.y1+20,160,.6);
    if(P.ped&&!P.car){L(P.ped.x,P.ped.y,70,.5);if(invHas('torcia'))L(P.ped.x+Math.cos(P.ped.a)*110,P.ped.y+Math.sin(P.ped.a)*110,190,.85);}
    if(curI)for(const i of curI.tiles)L((i%MW+.5)*T,((i/MW|0)+.5)*T,72,1);
    for(const o of DOORS)if(inView(o.ox,o.oy,80))L(o.ox,o.oy,46,.45);
    for(const c of cars){if(c.dead||!c.drv||!inView(c.x,c.y,320))continue;const ca=Math.cos(c.a),sa=Math.sin(c.a),fx=c.x+ca*c.t.l/2,fy=c.y+sa*c.t.l/2,len=(c.t.bike?240:300)*z;
      lg.globalAlpha=.9;lg.save();lg.translate(sx(fx),sy(fy));lg.rotate(c.a);lg.drawImage(CONE,0,-len*.32,len,len*.64);lg.restore();L(c.x,c.y,c.t.l*.9,.35);}}
  for(const p of parts){if(p.ty==='fire')L(p.x,p.y,p.s*5,.5);else if(p.ty==='flash')L(p.x,p.y,p.s*2.5,.9);}
  for(const c of cars)if(c.dead&&c.burn>0)L(c.x,c.y,140,.7);
  if(HELI&&HELI.spot)L(HELI.spot.x,HELI.spot.y,170,.95);
  lg.globalAlpha=1;lg.globalCompositeOperation='source-over';
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.drawImage(LM,0,0,W,H);setView(true);}
/* luci colorate sopra al buio: fari, stop, sirene, lampadine, semafori */
function glowPass(){const dk=ENV.dark;ctx.globalCompositeOperation='lighter';
  for(const c of cars){if(c.dead||!inView(c.x,c.y,80))continue;const ca=Math.cos(c.a),sa=Math.sin(c.a),hl=c.t.l/2,hw=c.t.w/2,px=-sa,py=ca;
    const brake=c.drv&&(c.thr<0&&c.vf>10||c.hb);
    if(brake||(dk>.3&&c.drv)){ctx.globalAlpha=brake?.85:.45;for(const s of c.t.bike?[0]:[-1,1]){const x=c.x-ca*(hl+2)+px*s*(hw-4),y=c.y-sa*(hl+2)+py*s*(hw-4);ctx.drawImage(GLOW.red,x-9,y-9,18,18);}}
    if(dk>.3&&c.drv){ctx.globalAlpha=.8;for(const s of c.t.bike?[0]:[-1,1]){const x=c.x+ca*(hl+1)+px*s*(hw-5),y=c.y+sa*(hl+1)+py*s*(hw-5);ctx.drawImage(GLOW.white,x-10,y-10,20,20);}}
    if(c.siren&&c.drv){const ph=(gt*7|0)%2,amb=c.type==='ambul'||c.type==='pompieri',A=amb?GLOW.red:GLOW.blue,B=amb?GLOW.white:GLOW.red,x0=-c.t.l*.09;
      for(const s of[-1,1]){const x=c.x+ca*x0+px*s*hw*.8,y=c.y+sa*x0+py*s*hw*.8;ctx.globalAlpha=.95;const g=(s>0)===!!ph?A:B;ctx.drawImage(g,x-14,y-14,28,28);}
      ctx.globalAlpha=.22+dk*.3;ctx.drawImage(ph?A:B,c.x-60,c.y-60,120,120);}}
  if(dk>.05){ctx.globalAlpha=dk;
    const cx0=Math.max(0,Math.floor(view.x0/CW)),cx1=Math.min(CXN-1,Math.floor(view.x1/CW)),cy0=Math.max(0,Math.floor(view.y0/CW)),cy1=Math.min(CYN-1,Math.floor(view.y1/CW));
    for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++)for(const p of propIdx[cy*CXN+cx]){if(p.st||!p.hx||!inView(p.x,p.y,40))continue;
      if(p.t==='lamp'){ctx.globalAlpha=dk*.9;ctx.drawImage(GLOW.lamp,p.hx-16,p.hy-16,32,32);ctx.globalAlpha=dk*.18;ctx.drawImage(GLOW.lamp,p.x+Math.cos(p.a)*16-110,p.y+Math.sin(p.a)*16-110,220,220);}
      else if(p.t==='sem'){ctx.globalAlpha=dk*.8;ctx.drawImage(p.sv===0||p.sh===0?GLOW.green:p.sv===1||p.sh===1?GLOW.gold:GLOW.red,p.hx-10,p.hy-10,20,20);}}
    for(const o of OVL)if(o.t==='flood'&&o.hx&&inView(o.x,o.y,200)){ctx.globalAlpha=dk;ctx.drawImage(GLOW.white,o.hx-30,o.hy-30,60,60);}}
  ctx.globalAlpha=1;
  for(const p of parts){if(!inView(p.x,p.y,60))continue;const k=p.t/p.life;
    if(p.ty==='fire'){ctx.globalAlpha=1-k;const s=p.s*(1.4-k*.6)*2;ctx.drawImage(GLOW.fire,p.x-s/2,p.y-s/2,s,s);}
    else if(p.ty==='flash'){ctx.globalAlpha=1-k;const s=p.s*2;ctx.drawImage(GLOW.white,p.x-s/2,p.y-s/2,s,s);}}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}
/* pioggia sullo schermo */
const RAIN=[];for(let i=0;i<170;i++)RAIN.push({x:Math.random(),y:Math.random(),l:.6+Math.random()*.6,v:.8+Math.random()*.5});
function rainPass(dt){const r=ENV.rain;if(r<=.02)return;ctx.setTransform(DPR,0,0,DPR,0,0);ctx.strokeStyle=`rgba(200,220,255,${.32*r})`;ctx.lineWidth=1.2;ctx.beginPath();
  const n=Math.floor(RAIN.length*r);for(let i=0;i<n;i++){const d=RAIN[i];d.y+=dt*d.v*1.6;d.x-=dt*d.v*.25;if(d.y>1){d.y-=1;d.x=Math.random()*1.1;}if(d.x<0)d.x+=1.1;
    const x=d.x*W,y=d.y*H,L=d.l*24;ctx.moveTo(x,y);ctx.lineTo(x+L*.18,y-L);}ctx.stroke();
  setView(true);for(let i=0;i<6*r;i++){const x=rnd(view.x0,view.x1),y=rnd(view.y0,view.y1);part({x,y,vx:0,vy:0,life:.3,t:0,ty:'ring2',s:2,g:30});}}
function screenFx(){ctx.setTransform(DPR,0,0,DPR,0,0);
  if(ENV.dusk>.02&&ENV.dark<.9){ctx.fillStyle=`rgba(255,120,50,${.11*ENV.dusk*(1-ENV.dark)})`;ctx.fillRect(0,0,W,H);}
  if(ENV.rain>.02){ctx.fillStyle=`rgba(60,80,110,${.1*ENV.rain})`;ctx.fillRect(0,0,W,H);}
  if(ENV.flash>0){ctx.fillStyle=`rgba(235,240,255,${ENV.flash*.55})`;ctx.fillRect(0,0,W,H);}}
