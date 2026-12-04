/* ---------------- NAVIGATORE: tocchi la mappa, il percorso compare sul radar e una freccia ti guida ---------------- */
const GPSF=new Uint16Array(NTILE);let GPS=null,gpsT=0;
const gpsPass=i=>map[i]===RD||tRd[i]>0||map[i]===PK||map[i]===PD;
function gpsSet(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);GPSF.fill(65535);let st=null;
  for(let r=0;r<20&&!st;r++)for(let dy=-r;dy<=r&&!st;dy++)for(let dx=-r;dx<=r;dx++){const qx=tx+dx,qy=ty+dy;if(inMap(qx,qy)&&gpsPass(ti(qx,qy))){st=ti(qx,qy);break;}}
  if(st==null){toast('Lì non arriva nessuna strada',1500);return;}
  let h=0,t=0;GPSF[st]=0;FQ[t++]=st;while(h<t){const i=FQ[h++],x=i%MW,y=(i/MW)|0,d=GPSF[i]+1;for(let k=0;k<4;k++){const nx=x+D4[k][0],ny=y+D4[k][1];if(!inMap(nx,ny))continue;const j=ny*MW+nx;if(GPSF[j]===65535&&gpsPass(j)){GPSF[j]=d;FQ[t++]=j;}}}
  GPS={x,y,route:[]};S.wp=[x,y];gpsT=0;toast('Destinazione impostata',1300);}
function gpsClear(){GPS=null;S.wp=null;}
function gpsUpd(dt){if(!GPS||MODE!=='play')return;gpsT-=dt;if(gpsT>0)return;gpsT=.4;const f=focus();
  if(D2(f.x,f.y,GPS.x,GPS.y)<140*140){toast('Sei arrivato a destinazione',1800);gpsClear();return;}
  let tx=Math.floor(f.x/T),ty=Math.floor(f.y/T),best=null,bd=65535;
  for(let r=0;r<12&&best==null;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const qx=tx+dx,qy=ty+dy;if(!inMap(qx,qy))continue;const v=GPSF[ti(qx,qy)];if(v<bd){bd=v;best=[qx,qy];}}
  const route=[];if(best){let[x,y]=best;route.push({x:(x+.5)*T,y:(y+.5)*T});for(let k=0;k<160;k++){let nb=null,nv=GPSF[ti(x,y)];if(nv===0)break;for(const[dx,dy]of D4){const qx=x+dx,qy=y+dy;if(inMap(qx,qy)&&GPSF[ti(qx,qy)]<nv){nv=GPSF[ti(qx,qy)];nb=[qx,qy];}}if(!nb)break;[x,y]=nb;if(k%2)route.push({x:(x+.5)*T,y:(y+.5)*T});}}
  GPS.route=route;GPS.left=bd;}
function radarRoute(g,sz,K,tx,ty){if(!GPS||!GPS.route.length)return;g.strokeStyle='#c77dff';g.lineWidth=3;g.lineJoin='round';g.beginPath();GPS.route.forEach((p,k)=>{const x=sz/2+(p.x/T-tx)*K,y=sz/2+(p.y/T-ty)*K;k?g.lineTo(x,y):g.moveTo(x,y);});g.stroke();
  let dx=(GPS.x/T-tx)*K,dy=(GPS.y/T-ty)*K;const d=Math.hypot(dx,dy),lim=sz/2-7;if(d>lim){dx*=lim/d;dy*=lim/d;}g.fillStyle='#c77dff';g.beginPath();g.arc(sz/2+dx,sz/2+dy,4.5,0,TAU);g.fill();g.strokeStyle='#000';g.lineWidth=1;g.stroke();}
function drawGps(){if(!GPS||!GPS.route.length||MODE!=='play')return;const f=focus(),r=GPS.route,q=r[Math.min(r.length-1,4)],a=Math.atan2(q.y-f.y,q.x-f.x),R2=P.car?70:46;
  ctx.save();ctx.translate(f.x+Math.cos(a)*R2,f.y+Math.sin(a)*R2);ctx.rotate(a);ctx.fillStyle='rgba(199,125,255,.9)';ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-10);ctx.lineTo(-3,0);ctx.lineTo(-8,10);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  const km=(GPS.left||0)*T/1000*.06;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.font="400 20px 'Bebas Neue',sans-serif";ctx.textAlign='center';ctx.fillStyle='#e9d5ff';ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=4;const t=`➤ ${km<1?Math.round(km*1000)+' m':km.toFixed(1)+' km'}`;ctx.strokeText(t,W/2,26);ctx.fillText(t,W/2,26);ctx.restore();}
