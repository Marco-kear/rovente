/* ---------------- AUDIO: tutto sintetizzato (motore, sirene, colpi, radio con musica originale generata) ---------------- */
let AC=null,MG=null,SG=null,RG=null,NB=null,eng=null,sir=null;
function initAudio(){if(AC){if(AC.state==='suspended')AC.resume();return;}
  try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return;}
  MG=AC.createGain();MG.gain.value=.9;MG.connect(AC.destination);
  SG=AC.createGain();SG.gain.value=S&&S.set.sfx?1:0;SG.connect(MG);
  RG=AC.createGain();RG.gain.value=0;RG.connect(MG);
  NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  // motore: due oscillatori filtrati
  const o1=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o1.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=700;g.gain.value=0;
  o1.connect(f);o2.connect(f);f.connect(g);g.connect(SG);o1.start();o2.start();eng={o1,o2,f,g};
  // sirena
  const so=AC.createOscillator(),sg=AC.createGain();so.type='triangle';so.frequency.value=700;sg.gain.value=0;so.connect(sg);sg.connect(SG);so.start();sir={o:so,g:sg};
  const rs=AC.createBufferSource();rs.buffer=NB;rs.loop=true;const rf=AC.createBiquadFilter();rf.type='highpass';rf.frequency.value=2200;const rg2=AC.createGain();rg2.gain.value=0;rs.connect(rf);rf.connect(rg2);rg2.connect(SG);rs.start();
  const hs=AC.createBufferSource();hs.buffer=NB;hs.loop=true;const hf=AC.createBiquadFilter();hf.type='lowpass';hf.frequency.value=260;const hg=AC.createGain();hg.gain.value=0;const hm=AC.createGain();hm.gain.value=.5;
  const lfo=AC.createOscillator();lfo.frequency.value=13;const lg2=AC.createGain();lg2.gain.value=.5;lfo.connect(lg2);lg2.connect(hm.gain);hs.connect(hf);hf.connect(hm);hm.connect(hg);hg.connect(SG);hs.start();lfo.start();
  amb={rain:rg2,heli:hg};
  radioInit();}
let amb=null;
function sfxVol(x,y,base){if(!AC||!S.set.sfx)return 0;const d=Math.hypot(x-cam.x,y-cam.y);return base*clamp(1-d/1400,0,1);}
function noise(v,dur,ft,f0,f1,q){if(!AC||!(v>.003))return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;f.type=ft;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(SG);s.start(t,Math.random()*.5);s.stop(t+dur+.05);}
function tone(v,f0,f1,dur,type,delay){if(!AC||!(v>.003))return;const t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(SG);o.start(t);o.stop(t+dur+.05);}
function sfxCrash(imp,x,y){const v=sfxVol(x,y,Math.min(.55,imp/700));noise(v,.28,'bandpass',900,250,.8);tone(v*.6,120,50,.2,'triangle');}
function sfxShot(k,x,y){const v=sfxVol(x,y,.32*k);noise(v,.09,'highpass',1800,600);tone(v*.8,160,60,.08,'square');}
function sfxBoom(x,y){const v=sfxVol(x,y,.8);noise(v,1.4,'lowpass',1200,60,.7);tone(v*.7,90,30,.9,'sine');}
function sfxThump(x,y){tone(sfxVol(x,y,.25),140,60,.12,'sine');}
function sfxPunch(){noise(S.set.sfx?.18:0,.07,'lowpass',600,200);}
function sfxPing(x,y){tone(sfxVol(x,y,.08),2400,1400,.08,'square');}
function sfxHorn(x,y){const v=sfxVol(x,y,.12);tone(v,392,0,.35,'square');tone(v,494,0,.35,'square');}
function sfxDoor(){tone(S.set.sfx?.12:0,220,120,.08,'square');noise(S.set.sfx?.08:0,.05,'lowpass',900);}
function sfxPick(){tone(S.set.sfx?.16:0,880,0,.12,'square');tone(S.set.sfx?.16:0,1320,0,.16,'square',.08);}
function sfxCash(){tone(S.set.sfx?.13:0,1568,0,.1,'square');tone(S.set.sfx?.13:0,2093,0,.18,'square',.07);}
function sfxCp(){tone(S.set.sfx?.18:0,988,0,.1,'square');tone(S.set.sfx?.18:0,1480,0,.2,'square',.09);}
function sfxBeep(go){tone(S.set.sfx?.2:0,go?1046:523,0,go?.5:.22,'square');}
function sfxMission(){[523,659,784].forEach((f,i)=>tone(S.set.sfx?.13:0,f,0,.25,'triangle',i*.1));}
function sfxWin(){[523,659,784,1046,784,1046].forEach((f,i)=>tone(S.set.sfx?.14:0,f,0,.3,'square',i*.11));}
function sfxFail(){[392,330,262].forEach((f,i)=>tone(S.set.sfx?.15:0,f,0,.35,'sawtooth',i*.18));}
function sfxDown(){tone(S.set.sfx?.2:0,330,80,1.2,'sawtooth');}
function sfxSpray(){noise(S.set.sfx?.25:0,.9,'highpass',3000,5000);}
function sfxClang(x,y,t){const v=sfxVol(x,y,.22);tone(v,t==='hyd'?180:420,t==='hyd'?90:260,.35,'square');noise(v*.7,.2,'highpass',2500,1200);}
function sfxRamp(x,y){tone(sfxVol(x,y,.2),220,440,.25,'sawtooth');}
function sfxSplash(x,y){noise(sfxVol(x,y,.5),1,'lowpass',2500,200,.6);}
function sfxThunder(){if(!AC||!S.set.sfx)return;noise(.6,2.6,'lowpass',400,40,.5);tone(.25,60,30,2,'sine');}
function sfxZap(x,y){tone(sfxVol(x,y,.08),300,1800,.18,'square');}
function sfxCrush(x,y){const v=sfxVol(x,y,.5);noise(v,1.6,'lowpass',600,80,.8);[0,.4,.8,1.2].forEach(d=>tone(v*.5,90,50,.25,'square',d));}
let skidT=0;function sfxSkid(s){if(gt<skidT)return;skidT=gt+.12;noise(S.set.sfx?Math.min(.1,s/2500):0,.14,'bandpass',1500,1300,4);}
function audioUpd(){try{audioUpd0();}catch(e){}}
function audioUpd0(){if(!AC)return;const t=AC.currentTime;
  const c=P.car,on=c&&MODE==='play'&&!c.dead;
  if(on){const sp=Math.abs(c.vf)||0,gear=sp/120,ph=gear-Math.floor(gear),f=48+ph*70+Math.floor(gear)*10+Math.abs(c.thr)*14;
    eng.o1.frequency.setTargetAtTime(f,t,.05);eng.o2.frequency.setTargetAtTime(f*.5,t,.05);eng.f.frequency.setTargetAtTime(500+sp*3,t,.1);eng.g.gain.setTargetAtTime(.035+Math.abs(c.thr)*.03,t,.08);}
  else eng.g.gain.setTargetAtTime(0,t,.1);
  let near=1e9;if(MODE==='play')for(const o of cars)if(o.siren&&!o.dead&&o.drv){const d=Math.hypot(o.x-cam.x,o.y-cam.y);if(d<near)near=d;}
  const sv=near<1300?.05*(1-near/1300):0;sir.g.gain.setTargetAtTime(S.set.sfx?sv:0,t,.1);sir.o.frequency.setTargetAtTime((gt*1.3)%1<.5?660:880,t,.02);
  if(amb){amb.rain.gain.setTargetAtTime(S.set.sfx?ENV.rain*.05:0,t,.5);const hd=HELI?Math.hypot(HELI.x-cam.x,HELI.y-cam.y):1e9;amb.heli.gain.setTargetAtTime(S.set.sfx&&hd<1400?.35*(1-hd/1400):0,t,.3);}}
/* ---------------- RADIO: tre stazioni con brani generati al momento ---------------- */
const STATIONS=[
  {n:'Radio Rovente',bpm:104,root:57,prog:[[0,3,7],[-4,0,3],[3,7,10],[-2,2,5]],bass:'saw',lead:'square',sw:0,kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,1]},
  {n:'Molo Funk',bpm:112,root:52,prog:[[0,4,7,10],[5,9,12,15],[0,4,7,10],[7,11,14,17]],bass:'square',lead:'tri',sw:.12,kick:[1,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],hat:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]},
  {n:'Notte Lenta',bpm:76,root:50,prog:[[0,3,7,10],[5,8,12,15],[-2,2,5,9],[3,7,10,14]],bass:'sine',lead:'sine',sw:.18,kick:[1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]}];
let rad={on:false,st:0,step:0,next:0,timer:null,mel:[]};
const mtof=m=>440*Math.pow(2,(m-69)/12);
function radioInit(){rad.timer=setInterval(radioTick,40);}
function radioOn(){if(!S.set.mus&&!(P.car&&P.car.type==='gelati'))return;rad.on=true;if(AC)RG.gain.setTargetAtTime(.5,AC.currentTime,.4);hudRadio();}
function radioOff(){rad.on=false;if(AC)RG.gain.setTargetAtTime(0,AC.currentTime,.25);hudRadio();}
function radioNext(){rad.st=(rad.st+1)%(STATIONS.length+1);S.set.radio=rad.st;if(rad.st===STATIONS.length){if(AC)RG.gain.setTargetAtTime(0,AC.currentTime,.2);}else if(rad.on&&AC)RG.gain.setTargetAtTime(.5,AC.currentTime,.2);rad.step=0;makeMelody();hudRadio();}
function makeMelody(){const r=mulberry(Math.floor(Math.random()*1e9));rad.mel=[];const sc=rad.st===0?[0,3,5,7,10,12,15]:rad.st===1?[0,2,4,7,9,12,14]:[0,3,5,7,10,12];
  for(let i=0;i<64;i++)rad.mel.push(r()<(rad.st===2?.3:.45)?sc[Math.floor(r()*sc.length)]:null);}
function rnote(t,f,dur,type,v,cut){const o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();o.type=type==='saw'?'sawtooth':type==='tri'?'triangle':type;o.frequency.value=f;fl.type='lowpass';fl.frequency.setValueAtTime(cut||2200,t);fl.frequency.exponentialRampToValueAtTime(Math.max(200,(cut||2200)*.3),t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(fl);fl.connect(g);g.connect(RG);o.start(t);o.stop(t+dur+.05);}
function rnoise(t,dur,v,hp){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;f.type=hp?'highpass':'bandpass';f.frequency.value=hp?7000:1800;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(RG);s.start(t,Math.random()*.5);s.stop(t+dur+.05);}
const JINGLE=[0,4,7,12,11,7,9,7,4,5,7,null,2,5,9,7,4,null,0,4,7,9,12,9,7,4,2,4,0,null,null,null];
function radioTick(){if(!AC||!rad.on||document.hidden)return;
  if(P.car&&P.car.type==='gelati'){const spb=60/132/2;if(rad.next<AC.currentTime)rad.next=AC.currentTime+.05;
    while(rad.next<AC.currentTime+.2){const n=JINGLE[rad.step%JINGLE.length];if(n!=null){rnote(rad.next,mtof(79+n),.5,'tri',.09,6000);rnote(rad.next,mtof(91+n),.25,'sine',.03,6000);}rad.next+=spb;rad.step++;}return;}
  if(rad.st>=STATIONS.length)return;const st=STATIONS[rad.st];if(!rad.mel.length)makeMelody();
  const spb=60/st.bpm/4;if(rad.next<AC.currentTime)rad.next=AC.currentTime+.05;
  while(rad.next<AC.currentTime+.2){const i=rad.step%16,bar=Math.floor(rad.step/16)%4,t=rad.next+(i%2?st.sw*spb:0),ch=st.prog[bar];
    if(st.kick[i]){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.14);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(RG);o.start(t);o.stop(t+.25);}
    if(st.snare[i])rnoise(t,.16,.25,false);if(st.hat[i])rnoise(t,.04,i%4===2?.09:.05,true);
    if(i%2===0){const bn=st.root-12+ch[0]+(i%8===6?12:0);rnote(t,mtof(bn),spb*1.8,st.bass,.16,rad.st===1?1400:700);}
    if(i===0||(rad.st===0&&i===8))for(const n of ch)rnote(t,mtof(st.root+12+n),spb*(rad.st===2?14:7),rad.st===2?'tri':'saw',.035,1800);
    const m=rad.mel[(rad.step+bar*16)%64];if(m!=null&&(rad.st!==1||i%2===0))rnote(t,mtof(st.root+24+m+(ch[0]<0?ch[0]+12:ch[0])%12-(ch[0]%12)),spb*(rad.st===2?3:1.6),st.lead,rad.st===2?.07:.05,3000);
    rad.next+=spb;rad.step++;if(rad.step%64===0&&Math.random()<.5)makeMelody();}}
function vib(ms){if(S&&S.set.vib&&navigator.vibrate)try{navigator.vibrate(ms);}catch(e){}}
