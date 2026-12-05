/* ---------------- STORIA: prima una vita normale, poi i debiti, poi la Volpe e il crimine ---------------- */
const STORY=[['Mangia o bevi qualcosa in un bar o in un ristorante',()=>(S.st.serv||0)>=1,100],['Parla con tre persone per strada',()=>(S.st.chat||0)>=3,100],
  ['Fai un turno di lavoro (uffici, negozi, ristoranti, fabbriche…)',()=>(S.st.turni||0)>=1,150],['Compra uno zainetto in un negozio di sport',()=>S.bag>=10,100],
  ['Dormi a casa tua (è segnata in verde sulla mappa)',()=>(S.st.sonni||0)>=1,100],['Fai una consegna per un passante o pesca un pesce',()=>(S.st.lavoretti||0)+(S.st.pesci||0)>=1,150],
  ['Metti da parte 1.000 $ tra contanti e banca',()=>S.money+(S.bank||0)>=1000,200]];
const storyOK=()=>(S.story||0)>=STORY.length||S.mi[0]>0||S.unlock>0;
let storyT=0;
function storyUpd(dt){if(MODE!=='play'||storyOK()&&S.storyMsg)return;storyT-=dt;if(storyT>0)return;storyT=1;S.story=S.story||0;
  if(S.story<STORY.length){const g=STORY[S.story];if(g[1]()){addMoney(g[2]);sfxCp();big('OBIETTIVO','#5ee38a',`${g[0]} · + $ ${g[2]}`);S.story++;save();}}
  if(S.story>=STORY.length&&!S.storyMsg){S.storyMsg=1;save();setTimeout(()=>{openModal(`<h2>Una lettera</h2><p class="quote">«Ti ricordi il prestito per il traghetto? Con gli interessi adesso sono 3.000 $. Il Corvo non aspetta.»</p><p>Un lavoro onesto non basta a pagare. Al Bar del Molo la Volpe cerca gente sveglia: lavori veloci, pagati bene, senza troppe domande. Da qui la tua strada cambia.</p><button class="btn wide" id="stO" type="button">Vado dalla Volpe</button>`);$('stO').onclick=closeModal;},1200);return;}
  if(!MS&&S.story<STORY.length)setObj(`Capitolo 1 · Una vita nuova (${S.story+1}/${STORY.length}): ${STORY[S.story][0]}`);}
