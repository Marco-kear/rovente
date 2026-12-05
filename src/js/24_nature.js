/* ---------------- ORME, TRACCE DI PNEUMATICI, ERBA E CESPUGLI CHE SI PIEGANO ---------------- */
const PRINTS=[],SOFT={[G]:.16,[FL]:.2,[SD]:.32,[NV]:.4,[DT]:.3,[VN]:.2,[TR]:.16};let pAcc=0,pSide=1,plx=0,ply=0;
function softAt(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);if(!inMap(tx,ty))return 0;const i=ti(tx,ty);if(tRd[i])return 0;return SOFT[map[i]]||0;}
function printsUpd(dt){const p=P.ped;if(p&&!P.car&&!p.swim&&p.inB==null){const d=Math.hypot(p.x-plx,p.y-ply);if(d<60){pAcc+=d;if(pAcc>19){pAcc=0;const s=softAt(p.x,p.y);if(s){pSide=-pSide;const a=p.a;PRINTS.push({k:0,x:p.x-Math.sin(a)*4*pSide,y:p.y+Math.cos(a)*4*pSide,a,t:gt,s});}}}plx=p.x;ply=p.y;}
  for(const c of cars){if(c.t.fly&&c.z>0||c.t.boat||c.dead)continue;const sp=cspd(c);if(sp<40||!inView(c.x,c.y,200))continue;c.tAcc=(c.tAcc||0)+sp*dt;if(c.tAcc>24){c.tAcc=0;const s=softAt(c.x,c.y);if(s)PRINTS.push({k:1,x:c.x,y:c.y,a:c.a,w:c.t.w/2-3,t:gt,s:s*.9});}}
  if(PRINTS.length>420)PRINTS.splice(0,PRINTS.length-420);}
function drawPrints(){for(const q of PRINTS){if(!inView(q.x,q.y,30))continue;const k=1-(gt-q.t)/50;if(k<=0)continue;ctx.globalAlpha=q.s*k;ctx.fillStyle=q.s>.3?'#7a8aa0':'#3a2a1a';ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a);
  if(q.k===0){ctx.beginPath();ctx.ellipse(0,0,4,2.2,0,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(4.5,0,1.6,0,TAU);ctx.fill();}else{ctx.fillRect(-6,-q.w-2,12,4);ctx.fillRect(-6,q.w-2,12,4);}ctx.restore();}ctx.globalAlpha=1;}
/* erba: ciuffi che ondeggiano col vento e si piegano quando passa qualcuno; cespugli che tremano */
function drawGrass(){if(ZOOM<.5)return;const tx0=Math.max(0,Math.floor(view.x0/T)),tx1=Math.min(MW-1,Math.floor(view.x1/T)),ty0=Math.max(0,Math.floor(view.y0/T)),ty1=Math.min(MH-1,Math.floor(view.y1/T));
  const mv=[];if(P.ped&&!P.car)mv.push(P.ped);for(const p of peds)if(!isDown(p)&&p.moving&&inView(p.x,p.y,40)&&mv.length<30)mv.push(p);for(const c of cars)if(inView(c.x,c.y,60)&&!(c.z>5))mv.push(c);
  const wind=gt*1.6,bend=(x,y)=>{let bx=Math.sin(wind+x*.013+y*.007)*1.6,by=Math.cos(wind*.8+y*.011)*.8;for(const m of mv){const dx=x-m.x,dy=y-m.y,d2=dx*dx+dy*dy,r=m.t?m.t.l/2+10:20;if(d2<r*r){const d=Math.sqrt(d2)||1,f=(1-d/r)*7;bx+=dx/d*f;by+=dy/d*f;}}return[bx,by];};
  ctx.lineCap='round';const P1=new Path2D(),P2=new Path2D(),B=[];
  for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){const i=ti(tx,ty);if(map[i]!==G||tRd[i])continue;const X=tx*T,Y=ty*T;
    for(let k=0;k<3;k++){const x=X+hsh(tx,ty,k*3+1)*T,y=Y+hsh(tx,ty,k*3+2)*T,[bx,by]=bend(x,y),P0=k%2?P1:P2;for(let j=-1;j<=1;j++){P0.moveTo(x+j*2.2,y+1);P0.lineTo(x+j*3.2+bx,y-5+by);}}
    if(hsh(tx,ty,40)<.07)B.push([X+hsh(tx,ty,41)*T*.6+T*.2,Y+hsh(tx,ty,42)*T*.6+T*.2,10+hsh(tx,ty,43)*6]);}
  ctx.lineWidth=1.6;ctx.strokeStyle='rgba(40,90,30,.75)';ctx.stroke(P1);ctx.strokeStyle='rgba(120,170,70,.7)';ctx.stroke(P2);
  for(const[x,y,r]of B){let sx=0,sy=0;for(const m of mv){const d2=D2(x,y,m.x,m.y),rr2=r+(m.t?m.t.l/2:10);if(d2<rr2*rr2){sx=Math.sin(gt*28)*3;sy=Math.cos(gt*23)*3;if(R()<.05)part({x:x+rnd(-r,r),y:y+rnd(-r,r),vx:rnd(-30,30),vy:rnd(-30,30),life:.6,t:0,ty:'blood',s:1.5,dr:2,leaf:1});}}
    ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.arc(x+4,y+5,r,0,TAU);ctx.fill();for(let k=0;k<5;k++){const a=k*1.26;ctx.fillStyle=k%2?'#3f7d34':'#4f9443';ctx.beginPath();ctx.arc(x+sx+Math.cos(a)*r*.45,y+sy+Math.sin(a)*r*.45,r*.62,0,TAU);ctx.fill();}}}
