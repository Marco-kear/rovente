/* ---------------- L'ENTROTERRA: campagna, paesi, montagna, lago, costa ----------------
   Oltre il canale la mappa continua: dieci volte la città. Rilievi da un rumore frattale,
   neve e rocce sui monti, boschi, campi coltivati a lotti, un fiume che scende al lago e al mare,
   paesi con la loro piazza, cascine lungo le statali, spiagge, scogliere e un faro. */
DIST.push(
  {n:'Campagna di Levante',ext:1,x0:150,x1:330,y0:4,y1:230,st:6,peds:4,cars:7,col:'#d6e66b',VX:[],HY:[]},
  {n:'Borgoalto',town:1,x0:238,x1:290,y0:88,y1:124,VX:[239,250,262,275,287],HY:[89,97,105,113,121],st:6,peds:22,cars:9,col:'#ffb26b'},
  {n:'Monti della Brina',ext:1,x0:330,x1:636,y0:4,y1:300,st:7,peds:3,cars:4,col:'#e8f1ff',VX:[],HY:[]},
  {n:'Nevalta',town:1,x0:432,x1:466,y0:146,y1:176,VX:[433,446,456,464],HY:[147,158,168,174],st:7,peds:16,cars:6,col:'#9fd3ff'},
  {n:'Bosco del Lago',ext:1,x0:230,x1:430,y0:260,y1:430,st:6,peds:4,cars:5,col:'#7fd67a',VX:[],HY:[]},
  {n:'Valfiorita',town:1,x0:420,x1:472,y0:500,y1:540,VX:[421,433,446,459,469],HY:[501,510,520,529,537],st:6,peds:20,cars:8,col:'#ff8fb3'},
  {n:'Colli del Sole',ext:1,x0:330,x1:636,y0:300,y1:630,st:6,peds:3,cars:6,col:'#ffd23f',VX:[],HY:[]},
  {n:'Marina Chiara',town:1,x0:70,x1:130,y0:568,y1:600,VX:[71,84,97,110,127],HY:[569,580,592,598],st:8,peds:26,cars:9,col:'#5ee3e0'},
  {n:'Costa dei Gabbiani',ext:1,x0:8,x1:250,y0:232,y1:630,st:6,peds:4,cars:6,col:'#ffa94d',VX:[],HY:[]},
  {n:'Porto Smeraldo',town:1,x0:232,x1:276,y0:712,y1:740,VX:[233,244,255,266,274],HY:[713,722,731,738],st:8,peds:20,cars:5,col:'#4fe0b0'},
  {n:'Isola Smeralda',ext:1,isl:1,x0:180,x1:345,y0:682,y1:775,st:8,peds:5,cars:3,col:'#4fe0b0',VX:[],HY:[]});
const D_CAMP=6,D_BORGO=7,D_MONTI=8,D_NEV=9,D_BOSCO=10,D_VALF=11,D_COLLI=12,D_MARINA=13,D_COSTA=14,D_ISOLA=15,D_ISL=16;
const CROPMINI=['#c9a83c','#5f8f3a','#7a5a3a','#b9a62a','#7d6aa8','#4f7f2a','#5a8a3a','#556b2f'];
/* rumore */
function hsh(x,y,s){let h=(x*374761393+y*668265263+s*1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;}
function vn(x,y,s){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const a=hsh(ix,iy,s),b=hsh(ix+1,iy,s),c=hsh(ix,iy+1,s),d=hsh(ix+1,iy+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function fbm(x,y,s,o){let t=0,a=.5,f=1,n=0;for(let k=0;k<(o||4);k++){t+=vn(x*f,y*f,s+k*17)*a;n+=a;a*=.5;f*=2.03;}return t/n;}
/* geografia */
const coastW=y=>6+7*vn(y/38,3.3,11)+4*vn(y/11,7.7,12),coastS=x=>604+10*vn(x/45,1.1,13)+5*vn(x/13,2.2,14);
const inIsland=(x,y)=>{const n=.8+.4*vn(x/9,y/9,91);return((x-262)/78)**2+((y-728)/44)**2<n*n;};
const isSea=(x,y)=>x>=MW-1||y>=MH-1||!inIsland(x,y)&&((y>=230&&x<coastW(y))||y>coastS(x));
function mtnMask(x,y){let m=1-Math.hypot(x-458,(y-92)*1.1)/250;m=Math.max(m,1-Math.hypot(x-600,(y-250)*.9)/230);if(x>560)m=Math.max(m,.55-(y-120)/700);return clamp(m,0,1);}
function hillMask(x,y){return clamp(1-Math.hypot(x-430,y-520)/170,0,1)*.9+clamp(1-Math.hypot(x-120,y-420)/90,0,1)*.6+clamp(1-Math.hypot(x-275,y-725)/45,0,1)*.7;}
function heightAt(x,y){const m=mtnMask(x,y),base=fbm(x/48,y/48,21,4),ridge=1-Math.abs(fbm(x/26,y/26,31,4)*2-1);
  return clamp(.08+.25*base+m*(.4+.6*ridge)*1.12+hillMask(x,y)*.22*fbm(x/18,y/18,41,3),0,1);}
const LAKES=[{x:322,y:347,rx:30,ry:21,k:'specchio'},{x:403,y:199,rx:8,ry:6},{x:205,y:160,rx:4,ry:3},{x:300,y:42,rx:4,ry:3},{x:190,y:470,rx:5,ry:4},{x:470,y:300,rx:6,ry:4}];
const RIVER=[[403,205],[388,236],[370,268],[350,300],[334,330],[322,347],[306,372],[286,410],[270,452],[252,500],[236,552],[228,600],[224,640]];
function inLake(x,y){for(const l of LAKES){const n=.82+.36*vn(x/7,y/7,l.x);if(((x-l.x)/l.rx)**2+((y-l.y)/l.ry)**2<n*n)return l;}return null;}
function regionOf(x,y){if(x<146&&y<226)return-1;
  for(const d of[D_BORGO,D_NEV,D_VALF,D_MARINA,D_ISOLA]){const D=DIST[d];if(x>=D.x0&&x<D.x1&&y>=D.y0&&y<D.y1)return d;}
  if(y>=660)return D_ISL;if(y<262&&x>=330||mtnMask(x,y)>.45)return D_MONTI;if(y<232)return D_CAMP;if(x>=330&&y>=430)return D_COLLI;if(x>=228&&y<430)return D_BOSCO;return D_COSTA;}
/* strade di campagna: tratti rettilinei a due corsie, ponti dove passano sull'acqua */
function landRoad(vert,c,a,b){const k=vert?VR.length:HR.length,seg=vert?{x:c,y0:a,y1:b,d:-1,nl:1}:{y:c,x0:a,x1:b,d:-1,nl:1};let bi=-1;
  for(let p=a;p<b;p++)for(let q=c;q<c+2;q++){const x=vert?q:p,y=vert?p:q;if(!inMap(x,y))continue;const i=ti(x,y);if(map[i]===BL)continue;
    if(vert?tV[i]>=0:tH[i]>=0)continue;
    if(map[i]===WA){if(bi<0){bi=BR.length;BR.push(vert?{vert:1,x:c,ya:a,yb:b,bx:-1,need:0}:{y:c,xa:a,xb:b,bx:-1,need:0});}tBr[i]=bi;}
    else if(map[i]!==RD)tdis[i]=tdis[i]===255?regionOf(x,y)&255:tdis[i];
    map[i]=RD;if(vert)tV[i]=k;else tH[i]=k;}
  (vert?VR:HR).push(seg);}
const LROADS_OLD={H:[[22,139,354],[62,139,264],[105,139,448],[140,139,172],[190,139,172],[232,24,448],[330,24,448],[430,24,448],[520,24,448],[592,24,448]],
  V:[[24,232,594],[170,22,594],[262,22,594],[352,22,594],[446,22,594],[31,215,234],[72,215,234],[137,215,234]]};
/* luoghi speciali dei paesi */
const TOWNSITE=[{d:D_BORGO,i:1,j:1,k:'piazza'},{d:D_BORGO,i:2,j:2,k:'piazza'},{d:D_BORGO,i:3,j:0,k:'parco'},{d:D_VALF,i:1,j:1,k:'piazza'},{d:D_VALF,i:2,j:2,k:'mercato'},{d:D_VALF,i:0,j:3,k:'parco'},
  {d:D_NEV,i:0,j:0,k:'piazza'},{d:D_NEV,i:2,j:1,k:'parco'},{d:D_MARINA,i:1,j:2,k:'piazza'},{d:D_MARINA,i:3,j:0,k:'parco'}];
function townSite(s,x0,y0,x1,y1,rg,D){
  if(s.k==='piazza'){fillR(x0,y0,x1,y1,PZ);const w=x1-x0,h=y1-y0;const g={id:'ch'+s.d};
    if(w>=6&&h>=4){const cx=x0+Math.floor(w/2)-1;addBld(cx,y0,cx+3,y0+Math.min(4,h-1),90,'church',pickr(rg,['#b5553a','#a14a33','#c06a45']),'#e2d3b8',{grp:g,ridge:'v',town:1},rg);addBld(cx+3,y0,cx+4,y0+1,170,'bell','#a14a33','#d9c7a8',{grp:g});}
    addSolid('fount',(x0+x1)/2*T,(y1-1)*T,30,{});for(const[tx,ty]of[[x0,y1-1],[x1-1,y1-1]])addTree(tx,ty,rg,D.st===8?5:D.st===7?3:7,20);}
  else if(s.k==='parco')park(x0,y0,x1,y1,rg,.35);
  else if(s.k==='mercato'){fillR(x0,y0,x1,y1,PZ);const AW=[['#e94e3c','#fff3e6'],['#2f7fbf','#fff3e6'],['#3fa35a','#fff3e6'],['#f2c230','#7a4a20']];
    for(let x=x0;x<x1;x+=2)for(let y=y0+1;y<y1-1;y+=2)if(rg()<.85){const a=pickr(rg,AW);addBld(x,y,x+1,y+1,24,'stall',a[0],'#7a5a3a',{aw:a[1]});}}}
/* ricerca di uno spazio libero vicino a una strada */
const LANDOK=t=>t===G||t===TR||t===FL||t===VN||t===RK||t===NV;
const isRdT=(x,y)=>tile(x,y)===RD||inMap(x,y)&&tRd[ti(x,y)]>0;
function freeRect(x0,y0,w,h,okSand){for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){if(!inMap(x,y))return false;const t=map[ti(x,y)];if(!(LANDOK(t)||okSand&&t===SD)||tRd[ti(x,y)])return false;}return true;}
function nearRoadSpot(x,y,w,h,rad,okSand){for(let r=0;r<=rad;r+=1)for(let k=0;k<16;k++){const a=k/16*TAU,px=Math.round(x+Math.cos(a)*r),py=Math.round(y+Math.sin(a)*r);
    if(!freeRect(px,py,w,h,okSand))continue;let road=false;for(let q=-1;q<=w&&!road;q++)if(isRdT(px+q,py-1)||isRdT(px+q,py+h))road=true;for(let q=0;q<h&&!road;q++)if(isRdT(px-1,py+q)||isRdT(px+w,py+q))road=true;
    if(road)return{x:px,y:py};}return null;}
function clearTo(x0,y0,x1,y1,t){fillR(x0,y0,x1,y1,t);}
const typedSlot=(x,y,a,types)=>{slots.push({x:(x+.5)*T,y:(y+.5)*T,a,st:0,car:null,types});tS[ti(x,y)]=1;};
/* ---------------- generazione ---------------- */
function genLand(){const rg=mulberry(777);
  TRAF.push(['trattore','pickup','furgone','berlina','pulce','camion','jeep','trattore','moto'],['pulce','berlina','furgone','moto','pickup','bus','taxi'],
    ['jeep','pickup','camion','pulce','jeep','camper'],['jeep','pulce','camper','bus','pickup'],['berlina','camper','jeep','pickup','moto','pulce'],
    ['pulce','berlina','furgone','moto','bus','pickup'],['trattore','pickup','berlina','camion','furgone','saetta'],['pulce','moto','berlina','gelati','bus','taxi','camper','saetta'],
    ['pickup','camper','berlina','moto','trattore','furgone'],['pulce','moto','berlina','gelati','taxi'],['pulce','moto','jeep','pickup']);
  // 1) terreno naturale
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(x<150&&y<230)continue;const i=ti(x,y);
    if(isSea(x,y)){map[i]=WA;continue;}
    const h=heightAt(x,y),m=mtnMask(x,y);th[i]=Math.round(h*255);tdis[i]=regionOf(x,y)&255;
    const nearI=y>660&&(isSea(x+3,y)||isSea(x-3,y)||isSea(x,y+3)||isSea(x,y-3)),nearW=y>=230&&y<660&&x<coastW(y)+3,nearS=y<660&&y>coastS(x)-5,cliff=(nearW&&y>372&&y<436)||(nearS&&x>292&&x<372)||(nearI&&x>310);
    if(nearW||nearS||nearI){map[i]=cliff?RK:SD;if(cliff)th[i]=Math.max(th[i],120);continue;}
    if(inLake(x,y)){map[i]=WA;tdis[i]=255;continue;}
    if(h>.8){map[i]=NV;continue;}
    if(h>.64){map[i]=RK;if(h<.69&&hsh(x,y,5)<.18)addTree(x,y,rg,6,20+rg()*6),tv[i]=3;continue;}
    if(m>.12&&h>.44){if(hsh(x,y,6)<.58){addTree(x,y,rg,h>.58?6:3,19+rg()*8);tv[i]=h>.58?2:1;}else{map[i]=G;tv[i]=1;}continue;}
    const F=fbm(x/34,y/34,51,3),inB=x>=228&&x<430&&y>=256&&y<430,reg=tdis[i];
    if(F>(inB?.47:.63)){if(hsh(x,y,7)<.6)addTree(x,y,rg,hsh(x,y,8)<.25?3:undefined);else map[i]=G;continue;}
    // campi irregolari: celle di Voronoi con siepi e strade bianche sui bordi
    const cx0=Math.floor(x/10),cy0=Math.floor(y/9);let d1=1e9,d2=1e9,pc=0;
    for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){const qx=cx0+k,qy=cy0+j,sx=qx*10+hsh(qx,qy,77)*10,sy=qy*9+hsh(qx,qy,78)*9,dd=(x+.5-sx)**2+(y+.5-sy)**2;if(dd<d1){d2=d1;d1=dd;pc=qx*7919+qy;}else if(dd<d2)d2=dd;}
    const px=pc,py=0,pid=hsh(pc,3,71),edge=Math.sqrt(d2)-Math.sqrt(d1)<.9;
    if(edge){const track=hsh(pc,5,74)<.18;map[i]=track?DT:G;if(!track&&hsh(x,y,9)<.3)addTree(x,y,rg,reg===D_COSTA||reg===D_COLLI?(hsh(x,y,11)<.5?7:undefined):undefined,18+rg()*6);continue;}
    let crop=Math.floor(pid*12);if(crop>=10)crop=10;if(crop===4&&reg===D_CAMP)crop=1;if(reg===D_COLLI&&crop<5&&hsh(px,py,73)<.5)crop=3;if(reg===D_COSTA&&(crop===5||crop===7))crop=9;if(reg===D_COSTA&&crop===9)crop=8+(hsh(px,py,75)<.5?1:0);if(crop===7)crop=6;if(crop===9)crop=8;
    if(crop<=5){map[i]=FL;tv[i]=crop|(hsh(px,py,72)<.5?8:0);}
    else if(crop===6){map[i]=G;tv[i]=2;} // pascolo
    else if(crop===8&&reg!==D_COSTA){map[i]=VN;}
    else if(crop===8){if(((x+y)&1)===0&&y%2===0)addTree(x,y,rg,4,15+rg()*4);else{map[i]=G;tv[i]=0;}} // uliveto
    else{map[i]=G;tv[i]=0;if(hsh(x,y,10)<.04)addTree(x,y,rg);}}
  // 2) il fiume
  for(let k=0;k<RIVER.length-1;k++){const[a,b]=[RIVER[k],RIVER[k+1]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1]))*2;
    for(let s=0;s<=n;s++){const t=s/n,wob=(vn(k*9+t*3,0,81)-.5)*6,cx=a[0]+(b[0]-a[0])*t+wob,cy=a[1]+(b[1]-a[1])*t,r=1.7+t*.3+k*.05;
      for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){if(!inMap(x,y)||x<150&&y<230)continue;if((x-cx)**2+(y-cy)**2<=r*r){const i=ti(x,y);if(map[i]!==WA){map[i]=WA;tdis[i]=255;}}}}}
  // spiaggia del lago (riva sud) e del lago di montagna
  for(const l of LAKES)for(let y=Math.floor(l.y-l.ry-3);y<l.y+l.ry+4;y++)for(let x=Math.floor(l.x-l.rx-3);x<l.x+l.rx+4;x++){if(!inMap(x,y))continue;const i=ti(x,y);if(map[i]===WA)continue;
    let w=false;for(const d of D4)if(tile(x+d[0],y+d[1])===WA)w=true;if(w&&(l.k==='specchio'?y>l.y+2:hsh(x,y,3)<.5))map[i]=l.k==='specchio'?SD:map[i]===NV?NV:G;}
  // 3) i paesi
  for(const d of[D_BORGO,D_NEV,D_VALF,D_MARINA,D_ISOLA]){const D=DIST[d];for(let y=D.y0-1;y<=D.y1;y++)for(let x=D.x0-1;x<=D.x1;x++)if(inMap(x,y)&&map[ti(x,y)]===WA)map[ti(x,y)]=G;gridDistrict(D,d);blocksDistrict(D,d);}
  // 4) le strade statali e i ponti
  genRoads();
  // 5) cascine lungo le strade di campagna
  const farmAt=(x,y)=>{const s=nearRoadSpot(x,y,8,7,6);if(!s)return;const{x:fx,y:fy}=s;clearTo(fx,fy,fx+8,fy+7,DT);
    const hc=pickr(rg,['#e3c08a','#d9a066','#efe0c0','#c98f6b','#e8d5b0','#d7b48a']);
    addBld(fx,fy,fx+3,fy+3,38+rg()*10,'house',pickr(rg,['#a3523a','#b5653a','#8f4a35','#9c5a3c']),hc,{farm:1},rg);
    addBld(fx+4,fy,fx+8,fy+3,44,'house',pickr(rg,['#7a3a2a','#8a8f96','#6b3328']),'#a0442e',{barn:1},rg);
    if(rg()<.7)addBld(fx+6,fy+4,fx+8,fy+6,80+rg()*30,'silo',pickr(rg,['#c9ced4','#d9d4c8','#a8b0b8']),'#9aa0a6',{round:1});
    for(let k=0;k<3;k++)addSolid('hay',(fx+.8+k*1.1)*T,(fy+5.2+rg()*.6)*T,14,{});typedSlot(fx+3,fy+5,0,['trattore','pickup','trattore','furgone']);};
  for(const R of ROADS){if(R.kind!=='s')continue;for(let k=20;k<R.pts.length-20;k+=26+Math.floor(rg()*14)){const p=R.pts[k],x=Math.floor(p.x/T),y=Math.floor(p.y/T),r=regionOf(x,y);
    if(r===D_CAMP||r===D_COLLI||r===D_COSTA||r===D_BOSCO&&rg()<.4||r===D_ISL){const q=R.pts[k+1],nx=-(q.y-p.y),ny=q.x-p.x,L=Math.hypot(nx,ny)||1,sd=rg()<.5?1:-1;farmAt(Math.round(x+nx/L*sd*6)-4,Math.round(y+ny/L*sd*6)-3);}}}
  // 6) chalet in montagna, rifugio, lago di montagna, impianti di risalita
  for(let k=0;k<40;k++){const R=pick2(rg,ROADS),p=R.pts[Math.floor(rg()*R.pts.length)],ax=Math.floor(p.x/T),ay=Math.floor(p.y/T);if(regionOf(ax,ay)!==D_MONTI)continue;const s=nearRoadSpot(ax+(rg()<.5?-5:3),ay,3,3,6);if(!s)continue;
    const b=addBld(s.x,s.y,s.x+3,s.y+3,40+rg()*14,'house',pickr(rg,['#4a3328','#5a3a2a','#3e2c24','#6b4a32']),pickr(rg,['#c9a87a','#b08a5a','#d8c0a0']),{chalet:1},rg);if(th[ti(s.x,s.y)]>150)b.deco.push({t:'snow'});}
  {const s=nearRoadSpot(372,134,5,4,10);if(s){const b=addBld(s.x,s.y,s.x+5,s.y+4,48,'house','#4a3328','#c9a87a',{chalet:1,rifugio:1,lab:'RIFUGIO DELLA BRINA'},rg);b.deco.push({t:'snow'});}}
  OVL.push({t:'lift',x0:(447)*T,y0:144*T,x1:486*T,y1:96*T,h:120},{t:'lift',x0:458*T,y0:146*T,x1:495*T,y1:132*T,h:110});
  // 7) Lago Specchio: campeggio, pontile, barche
  {const s=nearRoadSpot(400,372,10,6,14,true);if(s){clearTo(s.x,s.y,s.x+10,s.y+6,G);addBld(s.x,s.y,s.x+3,s.y+2,30,'house','#3fa35a','#e8d5b0',{camp:1,lab:'CAMPEGGIO'},rg);
    for(let k=0;k<7;k++)addSolid('tent',(s.x+4+(k%4)*1.5)*T,(s.y+1+Math.floor(k/4)*2.5)*T,16,{col:pickr(rg,['#e94e3c','#2f7fbf','#f2c230','#3fa35a','#ff7a1a'])});}}
  for(let x=330;x<336;x++)for(let y=360;y<372;y++){if(inMap(x,y)&&map[ti(x,y)]===WA&&x<333){map[ti(x,y)]=DK;}}
  for(let k=0;k<5;k++)OVL.push({t:'boat',x:(326+k*2.2)*T,y:(352+(k%2)*3)*T,a:rg()*TAU,col:pickr(rg,['#f4f1ea','#2f7fbf','#d6453a','#f2c230'])});
  // 8) costa: faro sulla scogliera, lidi, ruota panoramica a Marina Chiara
  {const fy=404,fx=Math.round(coastW(fy))+2;clearTo(fx,fy,fx+4,fy+4,RK);addBld(fx+1,fy+1,fx+3,fy+3,150,'faro','#e8e2d8','#d9d2c6');SITES.faro2={key:'faro2',n:'il Faro dei Gabbiani',k:'pier',d:D_COSTA,r:64,x:(fx+2)*T,y:(fy+4)*T};}
  for(let x=30;x<240;x+=3){const cy=Math.floor(coastS(x))-2;if(x>292&&x<372)continue;for(let k=0;k<2;k++){const y=cy-k;if(tile(x,y)!==SD||rg()<.35)continue;
      OVL.push({t:'umb',x:(x+.5)*T,y:(y+.3)*T,r:22,col:pickr(rg,['#e94e3c','#2f7fbf','#f2c230','#3fa35a','#c2456b','#ff7a1a'])});addProp('towel',(x+.5)*T,(y+.7)*T,rg()*.6-.3,{col:pickr(rg,['#f4f1ea','#ff9a2e','#4aa8ff','#ff3d7f'])});}}
  for(let x=40;x<230;x+=24){if(x>286&&x<376)continue;for(let k=0;k<6;k++){const y=Math.floor(coastS(x))-5+k;if(freeRect(x,y,3,2,true)&&tile(x,y+2)===SD){addBld(x,y,x+3,y+2,26,'house',pickr(rg,['#2f7fbf','#e94e3c','#f2c230','#3fa35a','#ff7a1a']),'#f4f1ea',{lido:1},rg);break;}}}
  OVL.push({t:'wheel',x:134*T,y:(Math.floor(coastS(134))-4)*T,r:150,h:40,l:300});
  {const wx=134,wy=Math.floor(coastS(134))-4;for(let y=wy-3;y<wy+3;y++)for(let x=wx-3;x<wx+3;x++)if(inMap(x,y)&&map[ti(x,y)]!==WA&&map[ti(x,y)]!==RD)map[ti(x,y)]=PZ;addSolid('wheelb',wx*T,wy*T,30,{});}
  {for(let x=290;x<318;x++)for(let y=722;y<727;y++)if(inMap(x,y)&&map[ti(x,y)]!==WA)map[ti(x,y)]=PK;APT.push({x0:290*T,x1:318*T,y0:722*T,y1:727*T,isl:1});
   let py=741;while(py<MH-2&&tile(247,py)!==WA)py++;ISLPORT.y=py;for(let y=py-3;y<py+5;y++)for(let x=246;x<249;x++)if(inMap(x,y)&&(map[ti(x,y)]===WA||map[ti(x,y)]===SD||map[ti(x,y)]===G))map[ti(x,y)]=DK;for(let k=0;k<4;k++)OVL.push({t:'boat',x:(243+k%2*8)*T,y:(py+1+k)*T,a:Math.PI/2,col:pickr(rg,['#f4f1ea','#2f7fbf','#d6453a'])});
   for(let x=200;x<330;x+=4){for(let y=690;y<770;y++){if(tile(x,y)===SD&&tile(x,y+1)===WA&&rg()<.5){OVL.push({t:'umb',x:(x+.5)*T,y:(y-.3)*T,r:22,col:pickr(rg,['#e94e3c','#2f7fbf','#f2c230','#3fa35a'])});break;}}}}
  // 9) colli: pale eoliche, castello, distributori, motel
  for(let k=0;k<26;k++){const x=345+Math.floor(rg()*270),y=330+Math.floor(rg()*270),t=tile(x,y);if((t===G||t===FL)&&th[ti(x,y)]>70){OVL.push({t:'wind',x:(x+.5)*T,y:(y+.5)*T,h:260,a:rg()*TAU,sp:.8+rg()*.6,l:240});addSolid('pole',(x+.5)*T,(y+.5)*T,10,{});}}
  {const s=nearRoadSpot(462,452,8,8,16);if(s){clearTo(s.x,s.y,s.x+8,s.y+8,G);const g={id:'castle'};
    addBld(s.x,s.y,s.x+8,s.y+1,70,'castle','#9a9488','#8a8478',{grp:g,lab:'CASTELLO DI ROCCASOLE'},rg);addBld(s.x,s.y+7,s.x+8,s.y+8,70,'castle','#9a9488','#8a8478',{grp:g},rg);
    addBld(s.x,s.y+1,s.x+1,s.y+7,70,'castle','#9a9488','#8a8478',{grp:g},rg);addBld(s.x+7,s.y+1,s.x+8,s.y+7,70,'castle','#9a9488','#8a8478',{grp:g},rg);
    addBld(s.x+3,s.y+3,s.x+5,s.y+5,140,'castle','#8a8478','#7a7468',{grp:g,keep:1},rg);}}
  const gasAt=(x,y,key,n)=>{const s=nearRoadSpot(x,y,7,6,10);if(!s)return;fillSite({key,k:'gas',n,d:regionOf(x,y)},s.x,s.y,s.x+7,s.y+6,rg);};
  gasAt(206,140,'gasl1','Area di servizio Levante');gasAt(268,252,'gasl2','Distributore del Bosco');gasAt(520,480,'gasl3','Area di servizio dei Colli');gasAt(160,590,'gasl4','Distributore del Lungomare');gasAt(372,130,'gasl5','Distributore del Passo');gasAt(96,380,'gasl6','Area di servizio Ponente');
  {const s=nearRoadSpot(160,300,7,5,12);if(s){clearTo(s.x,s.y,s.x+7,s.y+5,PK);addBld(s.x,s.y,s.x+7,s.y+2,40,'flat','#e9e4da','#c9ced4',{motel:1,lab:'MOTEL LUNA'},rg);for(let x=s.x;x<s.x+7;x++)typedSlot(x,s.y+4,-Math.PI/2,['berlina','camper','pickup','camion','pulce']);}}
  // 10) sentieri sterrati verso il bosco e i monti
  for(let k=0;k<90;k++){let x=Math.floor(150+rg()*480),y=Math.floor(10+rg()*760);if(!tRd[ti(x,y)])continue;let dir=Math.floor(rg()*4);
    for(let s=0;s<60;s++){x+=D4[dir][0];y+=D4[dir][1];if(!inMap(x,y))break;const t=map[ti(x,y)];if((t===RD||tRd[ti(x,y)])&&s>2||!(LANDOK(t)||t===RD||t===DT))break;if(t!==RD&&!tRd[ti(x,y)]){map[ti(x,y)]=DT;}if(rg()<.15)dir=(dir+(rg()<.5?1:3))%4;}}
  // regioni per le strade e il resto
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(x<146&&y<226)continue;const i=ti(x,y);if(tdis[i]===255&&map[i]!==WA&&tBr[i]<0)tdis[i]=regionOf(x,y)&255;}
  // case sparse lungo le statali, ai margini dei paesi
  for(const R of ROADS){if(R.kind!=='s')continue;for(let k=8;k<R.pts.length-8;k+=9){if(rg()>.18)continue;const p=R.pts[k],x=Math.floor(p.x/T),y=Math.floor(p.y/T);const s2=nearRoadSpot(x+(rg()<.5?-4:2),y,3,3,4);if(!s2)continue;fillR(s2.x,s2.y,s2.x+3,s2.y+3,G);addBld(s2.x,s2.y,s2.x+2,s2.y+2,30+rg()*10,'house',pickr(rg,['#a3523a','#b5653a','#9c5a3c','#7d8b8f','#c06a45']),pickr(rg,['#efe0c0','#e3c08a','#f2d9b0','#e8e2d8']),null,rg);if(rg()<.6)addTree(s2.x+2,s2.y+2,rg);}}}
const ISLPORT={x:247,y:760};
function pick2(rg,a){return a[Math.floor(rg()*a.length)];}
/* ogni edificio diverso dagli altri: tinta del tetto spostata di poco e dettagli sul tetto scelti a caso */
function hexHsl(h){let[r,g,b]=hexRgb(h).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let H=0,S2=0;if(mx!==mn){const d=mx-mn;S2=l>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;H/=6;}return[H,S2,l];}
function hslHex(h,s,l){const f=n=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))));};return'#'+[f(0),f(8),f(4)].map(v=>v.toString(16).padStart(2,'0')).join('');}
function uniqueLook(){const rg=mulberry(8080);for(const b of blds){if(b.st==='cont'||b.st==='stall'||b.st==='faro'||b.site)continue;
  if(typeof b.roof==='string'&&b.roof[0]==='#'){const[h,s,l]=hexHsl(b.roof);b.roof=hslHex((h+(hsh(b.id,1,5)-.5)*.07+1)%1,clamp(s+(hsh(b.id,2,5)-.5)*.16,0,1),clamp(l+(hsh(b.id,3,5)-.5)*.12,.08,.95));}
  const w=b.x1-b.x0,h=b.y1-b.y0;if(b.st==='flat'||b.st==='office'||b.st==='tower'||b.st==='ware'){
    if(rg()<.22)b.deco.push({t:'flag',x:b.x0+12+rg()*(w-24),y:b.y0+14+rg()*(h-28),col:pickr(rg,['#c0392b','#2e86c1','#27ae60','#f2c230','#8e44ad','#f4f1ea'])});
    if(rg()<.3&&w>100)b.deco.push({t:'sky2',x:b.x0+w*(.15+rg()*.4),y:b.y0+h*(.15+rg()*.4),w:22+rg()*20,h:16+rg()*14});
    if((b.st==='flat')&&rg()<.4)b.deco.push({t:'pots',x:b.x0+10,y:b.y1-12,n:Math.max(2,Math.floor((w-20)/12))});}}}
