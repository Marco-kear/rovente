/* ---------------- MINIGIOCHI: biliardo, freccette, slot, blackjack, tiro a segno, rigori, mattoncini, ritmo ----------------
   Si giocano in una finestra con un piccolo campo 320x200: dito o mouse. Alla fine danno soldi, forma fisica o altro. */
let MGM=null;
function openMini(game,onEnd){const h=`<h2>${esc(game.title)}</h2><p class="sub" id="mgS">${esc(game.help||'')}</p><canvas id="mgc" style="height:min(58vh,400px);max-width:100%;aspect-ratio:16/10;display:block;margin:6px auto;border-radius:10px;touch-action:none;background:#111"></canvas><div class="row"><button class="btn sec" id="mgX" type="button">Esci</button><button class="btn" id="mgA" type="button" hidden>Ancora</button></div>`;
  openModal(h,{wide:true,onClose:()=>{MGM=null;}});const c=$('mgc');c.width=640;c.height=400;const g=c.getContext('2d');MGM={game,g,c,onEnd,last:performance.now(),over:false};game.init();
  const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*320,(e.clientY-r.top)/r.height*200];};
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);if(!MGM.over&&game.down)game.down(...pos(e));};c.onpointermove=e=>{if(!MGM.over&&game.move)game.move(...pos(e));};c.onpointerup=e=>{if(!MGM.over&&game.up)game.up(...pos(e));};
  $('mgX').onclick=()=>{if(MGM&&!MGM.over&&game.quit)game.quit();closeModal();};$('mgA').onclick=()=>{closeModal();setTimeout(()=>openMini(game.again?game.again():game,onEnd),50);};
  const loop=t=>{if(!MGM||MGM.game!==game)return;if(!c.isConnected){MGM=null;return;}const dt=Math.min(.05,(t-MGM.last)/1000);MGM.last=t;if(!MGM.over)game.update(dt);g.setTransform(2,0,0,2,0,0);game.draw(g);
    if(MGM.over){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,70,320,60);g.fillStyle='#ffd23f';g.font="400 24px 'Bebas Neue',sans-serif";g.textAlign='center';g.fillText(MGM.msg,160,100);g.fillStyle='#fff';g.font="700 12px 'Barlow Condensed',sans-serif";g.fillText(MGM.sub||'',160,118);}
    requestAnimationFrame(loop);};requestAnimationFrame(loop);}
function miniEnd(msg,sub,res){if(!MGM||MGM.over)return;MGM.over=true;MGM.msg=msg;MGM.sub=sub;const mA=$('mgA');if(mA)mA.hidden=false;S.st.giochi=(S.st.giochi||0)+1;if(MGM.onEnd)MGM.onEnd(res);save();}
const txt=(g,s,x,y,sz,col,al)=>{g.fillStyle=col||'#fff';g.font=`700 ${sz||12}px 'Barlow Condensed',sans-serif`;g.textAlign=al||'left';g.fillText(s,x,y);};
/* BILIARDO: imbuca tutte le palle in 8 tiri */
function gPool(bet){const G={title:'Biliardo',help:`Trascina indietro dalla bianca per tirare. Imbuca le 6 palle in 8 tiri. Posta $ ${bet}.`,init(){const C=['#f2c230','#2f7fbf','#e94e3c','#6b2e8a','#ff7a1a','#27ae60'];
      this.b=[{x:80,y:100,c:'#fff',vx:0,vy:0,on:1}];let k=0;for(let i=0;i<3;i++)for(let j=0;j<=i;j++)this.b.push({x:200+i*13,y:100+(j-i/2)*13,c:C[k++],vx:0,vy:0,on:1});this.shots=0;this.pot=0;this.aim=null;
      this.P=[[22,22],[160,18],[298,22],[22,178],[160,182],[298,178]];},
    moving(){return this.b.some(q=>q.on&&Math.hypot(q.vx,q.vy)>2);},
    down(x,y){const w=this.b[0];if(!this.moving()&&Math.hypot(x-w.x,y-w.y)<26)this.aim={x,y};},move(x,y){if(this.aim){this.aim.x=x;this.aim.y=y;}},
    up(){if(!this.aim)return;const w=this.b[0],dx=w.x-this.aim.x,dy=w.y-this.aim.y,p=Math.min(90,Math.hypot(dx,dy));if(p>6){const L=Math.hypot(dx,dy);w.vx=dx/L*p*7;w.vy=dy/L*p*7;this.shots++;sfxPunch();}this.aim=null;},
    update(dt){for(let s=0;s<4;s++){const h=dt/4;for(const q of this.b){if(!q.on)continue;q.x+=q.vx*h;q.y+=q.vy*h;const f=Math.exp(-1.1*h);q.vx*=f;q.vy*=f;
        if(q.x<26||q.x>294){q.vx*=-.9;q.x=clamp(q.x,26,294);}if(q.y<26||q.y>174){q.vy*=-.9;q.y=clamp(q.y,26,174);}
        for(const p of this.P)if(Math.hypot(q.x-p[0],q.y-p[1])<11){if(q===this.b[0]){q.x=80;q.y=100;q.vx=q.vy=0;}else{q.on=0;this.pot++;sfxCash();}}}
        for(let i=0;i<this.b.length;i++)for(let j=i+1;j<this.b.length;j++){const a=this.b[i],c=this.b[j];if(!a.on||!c.on)continue;const dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy);if(d<12&&d>0){const nx=dx/d,ny=dy/d,p=(a.vx-c.vx)*nx+(a.vy-c.vy)*ny;if(p>0){a.vx-=p*nx;a.vy-=p*ny;c.vx+=p*nx;c.vy+=p*ny;}const o=(12-d)/2;a.x-=nx*o;a.y-=ny*o;c.x+=nx*o;c.y+=ny*o;}}}
      if(!this.moving()){if(this.pot>=6)miniEnd('Tutte dentro!',`Vinci $ ${bet*3}`,bet*3);else if(this.shots>=8)miniEnd('Tiri finiti',`Imbucate ${this.pot}: ${this.pot>=4?'vinci $ '+bet:'hai perso la posta'}`,this.pot>=4?bet:-bet);}},
    draw(g){g.fillStyle='#5a3a22';g.fillRect(0,0,320,200);g.fillStyle='#2f7a3a';g.fillRect(16,16,288,168);g.fillStyle='rgba(255,255,255,.06)';g.fillRect(16,16,288,84);for(const p of this.P){g.fillStyle='#111';g.beginPath();g.arc(p[0],p[1],10,0,TAU);g.fill();}
      for(const q of this.b)if(q.on){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.arc(q.x+1.5,q.y+2,6,0,TAU);g.fill();g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,6,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(q.x-2,q.y-2,1.8,0,TAU);g.fill();}
      if(this.aim){const w=this.b[0],dx=w.x-this.aim.x,dy=w.y-this.aim.y;g.strokeStyle='rgba(255,255,255,.6)';g.setLineDash([4,4]);g.beginPath();g.moveTo(w.x,w.y);g.lineTo(w.x+dx*3,w.y+dy*3);g.stroke();g.setLineDash([]);g.strokeStyle='#c9a26a';g.lineWidth=3;g.beginPath();g.moveTo(this.aim.x,this.aim.y);g.lineTo(this.aim.x-dx*1.5,this.aim.y-dy*1.5);g.stroke();g.lineWidth=1;}
      txt(g,`Tiri ${this.shots}/8 · imbucate ${this.pot}/6`,20,12,11,'#ffd9b8');}};return G;}
/* FRECCETTE: 5 tiri, il mirino oscilla; servono 150 punti */
function gDarts(bet){const G={title:'Freccette',help:`Tocca per tirare quando il mirino è sul centro. 5 freccette, servono 150 punti. Posta $ ${bet}.`,init(){this.t=0;this.n=0;this.sc=0;this.hits=[];},
    down(){if(this.n>=5)return;const p=this.pos();const d=Math.hypot(p[0]-160,p[1]-100);const s=d<5?50:d<12?25:d<70?Math.max(1,Math.round(20-d/4))*(d>38&&d<44?3:d>62&&d<70?2:1):0;this.sc+=s;this.n++;this.hits.push([p[0],p[1],s]);sfxPunch();
      if(this.n>=5)setTimeout(()=>miniEnd(`${this.sc} punti`,this.sc>=150?`Vinci $ ${bet*2}`:'Hai perso la posta',this.sc>=150?bet*2:-bet),500);},
    pos(){const t=this.t,k=1+this.n*.25;return[160+Math.sin(t*2.1*k)*58+Math.sin(t*5.3)*8,100+Math.sin(t*1.7*k+1)*58+Math.cos(t*4.1)*8];},update(dt){this.t+=dt;},
    draw(g){g.fillStyle='#3a2a22';g.fillRect(0,0,320,200);const R2=[80,70,62,44,38,12,5];const C=['#1a1a1a','#c0392b','#f4f1ea','#1a1a1a','#27ae60','#27ae60','#c0392b'];R2.forEach((r,k)=>{g.fillStyle=C[k];g.beginPath();g.arc(160,100,r,0,TAU);g.fill();});
      g.strokeStyle='rgba(255,255,255,.25)';for(let k=0;k<20;k++){const a=k/20*TAU;g.beginPath();g.moveTo(160,100);g.lineTo(160+Math.cos(a)*70,100+Math.sin(a)*70);g.stroke();}
      for(const h of this.hits){g.fillStyle='#ffd23f';g.beginPath();g.arc(h[0],h[1],2.5,0,TAU);g.fill();}const p=this.pos();g.strokeStyle='#5ee3ff';g.lineWidth=1.5;g.beginPath();g.arc(p[0],p[1],7,0,TAU);g.moveTo(p[0]-11,p[1]);g.lineTo(p[0]+11,p[1]);g.moveTo(p[0],p[1]-11);g.lineTo(p[0],p[1]+11);g.stroke();
      txt(g,`Punti ${this.sc} · freccette ${5-this.n}`,8,14,12,'#ffd9b8');}};return G;}
/* SLOT MACHINE */
function gSlot(bet){const SY=['🍒','🍋','🔔','⭐','7️⃣','🍀'],G={title:'Slot machine',help:`Tocca per tirare la leva ($ ${bet} a giro). Tre uguali vincono; due uguali rendono la posta.`,
    init(){this.r=[0,1,2].map(()=>Math.floor(R()*6));this.spin=0;this.st=[0,0,0];this.won=0;this.played=0;},down(){if(this.spin>0||MGM.over)return;if(S.money<bet){toast('Non hai abbastanza soldi',1200);return;}addMoney(-bet,true);this.played+=bet;this.spin=1.6;this.st=[.6,1.1,1.6];sfxCp();},
    update(dt){if(this.spin<=0)return;this.spin-=dt;for(let k=0;k<3;k++){if(this.st[k]>0){this.st[k]-=dt;this.r[k]=Math.floor(R()*6);}}
      if(this.spin<=0){const[a,b,c]=this.r;let w=0;if(a===b&&b===c)w=bet*(a===4?50:a===3?15:8);else if(a===b||b===c||a===c)w=bet;if(w){addMoney(w);sfxCash();}this.won+=w;this.msg=w?`+ $ ${w}`:'Niente';if(!this.counted){this.counted=1;S.st.giochi=(S.st.giochi||0)+1;}}},
    quit(){},draw(g){g.fillStyle='#2a1030';g.fillRect(0,0,320,200);g.fillStyle='#c0392b';rr(g,40,30,240,130,14);g.fill();g.fillStyle='#f4f1ea';for(let k=0;k<3;k++){rr(g,60+k*70,55,60,70,8);g.fill();}
      g.font='38px sans-serif';g.textAlign='center';for(let k=0;k<3;k++)g.fillText(SY[this.r[k]],90+k*70,104);txt(g,this.msg||'Tocca per giocare',160,150,16,'#ffd23f','center');txt(g,`Giocati $ ${this.played} · vinti $ ${this.won}`,160,190,11,'#ffd9b8','center');}};return G;}
/* BLACKJACK */
function gBJ(bet){const G={title:'Blackjack',help:`Arriva più vicino a 21 del banco senza sballare. Posta $ ${bet}.`,init(){const d=[];for(let s=0;s<4;s++)for(let v=1;v<=13;v++)d.push(v);this.d=shuffle(d);this.p=[this.d.pop(),this.d.pop()];this.b=[this.d.pop(),this.d.pop()];this.end=false;},
    val(h){let v=0,a=0;for(const c of h){v+=Math.min(10,c);if(c===1)a++;}while(a--&&v+10<=21)v+=10;return v;},
    down(x,y){if(this.end)return;if(x<160){this.p.push(this.d.pop());sfxPunch();if(this.val(this.p)>21)this.finish();}else this.finish();},
    finish(){this.end=true;while(this.val(this.b)<17)this.b.push(this.d.pop());const p=this.val(this.p),b=this.val(this.b);const win=p<=21&&(b>21||p>b),tie=p<=21&&p===b;
      setTimeout(()=>miniEnd(win?'Hai vinto!':tie?'Pareggio':'Ha vinto il banco',`Tu ${p} · banco ${b}`,win?bet:tie?0:-bet),400);},update(){},
    card(g,x,y,v,hid){g.fillStyle=hid?'#2f4f7f':'#f4f1ea';rr(g,x,y,30,42,4);g.fill();if(!hid)txt(g,['A','2','3','4','5','6','7','8','9','10','J','Q','K'][v-1],x+15,y+27,16,v%2?'#c0392b':'#1a1a1a','center');},
    draw(g){g.fillStyle='#1f5a34';g.fillRect(0,0,320,200);txt(g,'Banco',12,16,11,'#cfe');this.b.forEach((c,k)=>this.card(g,12+k*34,22,c,!this.end&&k===1));txt(g,`Tu: ${this.val(this.p)}`,12,108,11,'#cfe');this.p.forEach((c,k)=>this.card(g,12+k*34,114,c,false));
      if(!this.end){g.fillStyle='rgba(255,255,255,.15)';rr(g,190,120,56,34,8);g.fill();rr(g,252,120,56,34,8);g.fill();txt(g,'CARTA',218,142,12,'#fff','center');txt(g,'STO',280,142,12,'#fff','center');txt(g,'tocca a sinistra per carta, a destra per stare',160,194,9,'#cfe','center');}}};
  G.down=function(x,y){if(this.end)return;if(x<249&&x>150&&y>110){this.p.push(this.d.pop());sfxPunch();if(this.val(this.p)>21)this.finish();}else if(x>=249&&y>110)this.finish();};return G;}
/* TIRO A SEGNO */
function gShoot(prize){const G={title:'Tiro a segno',help:'Tocca i bersagli prima che spariscano: 25 secondi.',init(){this.t=25;this.sc=0;this.tg=[];this.sp=0;},
    down(x,y){for(const q of this.tg)if(!q.hit&&Math.hypot(x-q.x,y-q.y)<q.r){q.hit=1;this.sc+=q.r<10?3:1;sfxPing(0,0);return;}sfxShot(.3,0,0);},
    update(dt){this.t-=dt;this.sp-=dt;if(this.sp<=0){this.sp=rnd(.35,.8);this.tg.push({x:rnd(30,290),y:rnd(40,180),r:R()<.25?8:14,l:rnd(1,1.8)});}for(const q of this.tg)q.l-=dt;this.tg=this.tg.filter(q=>q.l>0&&!q.hit);
      if(this.t<=0)miniEnd(`${this.sc} punti`,this.sc>=25?`Premio $ ${prize}`:'Riprova!',this.sc>=25?prize:0);},
    draw(g){g.fillStyle='#2b2d33';g.fillRect(0,0,320,200);g.fillStyle='#4a4f57';for(let k=0;k<6;k++)g.fillRect(0,30+k*30,320,2);for(const q of this.tg){for(let k=3;k>0;k--){g.fillStyle=k%2?'#c0392b':'#f4f1ea';g.beginPath();g.arc(q.x,q.y,q.r*k/3,0,TAU);g.fill();}}
      txt(g,`Punti ${this.sc} · ${Math.ceil(this.t)} s`,8,16,13,'#ffd23f');}};return G;}
/* RIGORI */
function gPen(bet){const G={title:'Rigori',help:`5 tiri: tocca la porta dove vuoi tirare. Il portiere si tuffa. Servono 3 gol. Posta $ ${bet}.`,init(){this.n=0;this.g=0;this.k=null;this.gk=160;this.gt=0;},
    down(x,y){if(this.k||this.n>=5||y>120)return;this.k={x:clamp(x,70,250),y:clamp(y,30,95),t:0};this.gt=R()<.45?this.k.x+rnd(-20,20):rnd(80,240);sfxPunch();},
    update(dt){this.gk+=(this.gt-this.gk)*Math.min(1,dt*(this.k?5:1));if(!this.k){this.gt=160+Math.sin(performance.now()/500)*40;return;}this.k.t+=dt;
      if(this.k.t>.5){const save=Math.abs(this.gk-this.k.x)<26;if(!save){this.g++;sfxCash();}this.n++;this.last=save?'Parata!':'GOL!';this.k=null;if(this.n>=5)setTimeout(()=>miniEnd(`${this.g} gol su 5`,this.g>=3?`Vinci $ ${bet*2}`:'Hai perso la posta',this.g>=3?bet*2:-bet),400);}},
    draw(g){g.fillStyle='#3f8f3a';g.fillRect(0,0,320,200);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(60,20,200,85);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1;for(let k=70;k<260;k+=12){g.beginPath();g.moveTo(k,20);g.lineTo(k,105);g.stroke();}
      g.fillStyle='#ffd23f';g.fillRect(this.gk-14,60,28,40);g.fillStyle='#e2a57e';g.beginPath();g.arc(this.gk,54,7,0,TAU);g.fill();const b=this.k?{x:160+(this.k.x-160)*Math.min(1,this.k.t*2),y:170+(this.k.y-170)*Math.min(1,this.k.t*2)}:{x:160,y:170};
      g.fillStyle='#fff';g.beginPath();g.arc(b.x,b.y,6,0,TAU);g.fill();txt(g,`Gol ${this.g} · tiri ${5-this.n}${this.last?' · '+this.last:''}`,8,195,12,'#fff');}};return G;}
/* MATTONCINI (sala giochi) */
function gBrick(){const G={title:'Mattoncini',help:'Trascina la racchetta. Ogni mattoncino vale 1 $.',init(){this.px=160;this.b={x:160,y:150,vx:110,vy:-140};this.br=[];for(let r=0;r<5;r++)for(let c=0;c<10;c++)this.br.push({x:12+c*30,y:24+r*12,on:1,col:['#e94e3c','#ff7a1a','#f2c230','#5ee38a','#4aa8ff'][r]});this.sc=0;this.lives=3;},
    move(x){this.px=clamp(x,24,296);},down(x){this.px=clamp(x,24,296);},
    update(dt){const b=this.b;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<4||b.x>316)b.vx*=-1;if(b.y<4)b.vy*=-1;if(b.y>178&&b.y<186&&Math.abs(b.x-this.px)<26&&b.vy>0){b.vy=-Math.abs(b.vy)*1.02;b.vx+=(b.x-this.px)*4;}
      if(b.y>205){this.lives--;Object.assign(b,{x:160,y:150,vx:110,vy:-140});if(this.lives<=0)miniEnd(`${this.sc} mattoncini`,`Vinci $ ${this.sc}`,this.sc);}
      for(const q of this.br)if(q.on&&b.x>q.x&&b.x<q.x+28&&b.y>q.y&&b.y<q.y+10){q.on=0;b.vy*=-1;this.sc++;sfxPing(0,0);break;}if(this.br.every(q=>!q.on))miniEnd('Livello finito!',`Vinci $ ${this.sc+30}`,this.sc+30);},
    draw(g){g.fillStyle='#0d0b18';g.fillRect(0,0,320,200);for(const q of this.br)if(q.on){g.fillStyle=q.col;g.fillRect(q.x,q.y,28,10);}g.fillStyle='#fff';g.fillRect(this.px-24,180,48,6);g.beginPath();g.arc(this.b.x,this.b.y,4,0,TAU);g.fill();txt(g,`$ ${this.sc} · vite ${this.lives}`,8,196,11,'#ffd23f');}};return G;}
/* RITMO: tocca quando la barra è nella zona verde (palestra, mungitura, cassa) */
function gRhythm(title,help,n,onScore){const G={title,help,init(){this.t=0;this.n=0;this.ok=0;this.p=0;this.z=rnd(.3,.7);this.fb='';},
    down(){if(this.n>=n)return;const hit=Math.abs(this.p-this.z)<.08;this.n++;if(hit){this.ok++;sfxCp();this.fb='Bene!';}else{this.fb='Mancato';sfxPunch();}this.z=rnd(.15,.85);
      if(this.n>=n)setTimeout(()=>miniEnd(`${this.ok} su ${n}`,onScore(this.ok,n),this.ok/n),300);},
    update(dt){this.t+=dt*(1+this.n*.06);this.p=(Math.sin(this.t*2.6)+1)/2;},
    draw(g){g.fillStyle='#1d1a24';g.fillRect(0,0,320,200);g.fillStyle='#3a3d44';g.fillRect(30,90,260,20);g.fillStyle='#27ae60';g.fillRect(30+(this.z-.08)*260,90,.16*260,20);g.fillStyle='#ffd23f';g.fillRect(30+this.p*260-2,82,4,36);
      txt(g,`${this.ok} giusti · ${n-this.n} rimasti`,160,60,14,'#fff','center');txt(g,this.fb,160,145,16,this.fb==='Bene!'?'#5ee38a':'#ff7a6b','center');}};return G;}
/* ---------------- dove si gioca ---------------- */
function playBet(make,label,bet){if(S.money<bet){toast('Non hai abbastanza soldi per la posta',1400);return;}openMini(make(bet),res=>{if(typeof res==='number'&&res!==0){addMoney(res,res<0);if(res>0)sfxCash();}});}
function actsFor(I){const u=I.use,s=I.sub,A=[];const add=(ic,n,d,fn)=>A.push({ic,n,d,fn});
  if(u==='bar'||I.bl[0].lido){add('🎱','Biliardo','posta $ 20, tre volte tanto se le imbuchi tutte',()=>playBet(gPool,'',20));add('🎯','Freccette','posta $ 10',()=>playBet(gDarts,'',10));add('🎰','Slot machine','$ 5 a giro',()=>openMini(gSlot(5)));add('🃏','Blackjack con gli amici','posta $ 25',()=>playBet(gBJ,'',25));}
  if(u==='hotel')add('🃏','Blackjack al bar dell’hotel','posta $ 50',()=>playBet(gBJ,'',50));
  if(u==='negozio'&&s==='giocattoli'){add('🕹️','Mattoncini (cabinato)','$ 2 a partita',()=>{if(S.money<2)return;addMoney(-2,true);openMini(gBrick(),r=>{if(r>0)addMoney(r);});});add('🎰','Slot machine','$ 5 a giro',()=>openMini(gSlot(5)));}
  if(u==='officina')add('🔧','Elabora l’auto','motore, blindatura, nitro, vernice, neon',tuneModal);
  if(u==='negozio'&&s==='moda')add('👕','Vestiti e accessori','maglie, pantaloni, cappelli: restano nel guardaroba',()=>clothesModal(true));
  if(u==='negozio'&&s==='scarpe')add('💈','Barbiere accanto','taglio e colore dei capelli',()=>clothesModal(true));
  if(u==='armeria')add('🎯','Poligono di tiro','$ 10, premio $ 40',()=>{if(S.money<10)return;addMoney(-10,true);S.st.poligono=(S.st.poligono||0)+1;openMini(gShoot(40),r=>{if(r>0)addMoney(r);});});
  if(u==='stadio'){add('⚽','Sfida ai rigori','posta $ 30',()=>playBet(gPen,'',30));add('🏟️','Guarda la partita','2 ore, $ 15',()=>{if(S.money<15)return;addMoney(-15,true);closeModal();fadeDo('La partita…',()=>{passHours(2,{e:10});const w=R()<.5;toast(w?'Ha vinto la squadra di casa! Che festa':'Pareggio, che noia',2000);});});}
  if(u==='palestra')add('🏋️','Allenamento a ritmo','$ 10: più ritmo, più forma',()=>{if(S.money<10)return;addMoney(-10,true);openMini(gRhythm('Allenamento','Tocca quando la barra è nel verde',10,(ok)=>ok>=6?'Forma fisica +1':'Poco ritmo, niente miglioramenti'),r=>{passHours(1,{e:-15,f:5,s:8});if(r>=.6){S.fit=Math.min(10,(S.fit||0)+1);toast(`Forma fisica ${S.fit}/10`,1500);}});});
  if(u==='fienile')add('🥛','Mungitura','tocca a ritmo: latte da vendere',()=>openMini(gRhythm('Mungitura','Tocca quando la barra è nel verde',8,ok=>`${ok} secchi di latte: + $ ${ok*6}`),r=>{passHours(1,{e:-8});addMoney(Math.round(r*8)*6);}));
  if(u==='super')add('🛒','Turno alla cassa (a ritmo)','paga in base agli articoli passati',()=>openMini(gRhythm('Cassa','Passa gli articoli quando la barra è nel verde',12,ok=>`${ok} articoli: + $ ${20+ok*5}`),r=>{passHours(2,{e:-12,f:2,s:3});addMoney(20+Math.round(r*12)*5);}));
  if(u==='chiesa'){add('🕯️','Accendi una candela','$ 1: un momento di pace',()=>{if(S.money<1)return;addMoney(-1,true);needAdd({e:8});toast('Ti senti più sereno',1500);});if(WL.lvl>0)add('🙏','Confessati','un’offerta di $ 50 e la polizia smette di cercarti',()=>{if(S.money<50)return;addMoney(-50,true);clearWanted();closeModal();toast('Il prete ti assolve. Nessuno ti cerca più.',2200);});}
  if(u==='polizia'&&WL.lvl>0)add('💶','Paga la multa',`$ ${WL.lvl*300}: niente più stelle`,()=>{const c=WL.lvl*300;if(S.money<c){toast('Non hai abbastanza soldi',1400);return;}addMoney(-c,true);clearWanted();closeModal();toast('Multa pagata: sei a posto',1800);});
  if(u==='terminal'){add('✈️','Volo per l’Isola Smeralda','$ 80, 1 ora',()=>flyTo(DIST[D_ISOLA],80));add('✈️','Volo per la città','$ 80',()=>flyTo({VX:[0,72],HY:[0,105]},80));}
  if(u==='uffici'&&I.bl[0].camp)add('⛺','Notte in tenda','$ 15: dormi fino al mattino',()=>{if(S.money<15)return;addMoney(-15,true);closeModal();fadeDo('Dormi in tenda…',()=>{passHours(((31-ENV.tod)%24)||8,{e:90,f:1.4,s:1.8});});});
  if(I.bl[0].lido)add('⛱️','Ombrellone e lettino','$ 12: due ore al sole',()=>{if(S.money<12)return;addMoney(-12,true);closeModal();fadeDo('Al mare…',()=>passHours(2,{e:25,s:6}));});
  return A;}
function flyTo(D,cost){if(S.money<cost){toast('Non hai abbastanza soldi',1400);return;}addMoney(-cost,true);closeModal();fadeDo('In volo…',()=>{const x=(D.VX[1]+1)*T,y=(D.HY[1]+1)*T,s=sidewalkNear(x,y);P.ped.inB=null;P.ped.x=s.x;P.ped.y=s.y;cam.x=s.x;cam.y=s.y;passHours(1,{});clearChunks();});}
