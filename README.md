# Città Rovente

Gioco d'azione per smartphone e computer in una città aperta vista dall'alto. Sei appena sbarcato a Città Rovente senza un soldo: rubi auto, fai lavori sporchi per tre contatti, semini la polizia e ti apri la strada in una città di sei quartieri, dove ogni edificio si può visitare e ogni passante ha la sua giornata.

Nome, città, personaggi, storia, grafica e musica sono originali. Nelle impostazioni si possono togliere il ciclo giorno/notte e la pioggia, e scegliere la grafica leggera per i telefoni meno potenti.

## Giocare e installare

- **Tutti i dispositivi:** https://marco-kear.github.io/rovente/
- **iPhone e iPad:** aprilo in Safari, tocca *Condividi* e poi *Aggiungi alla schermata Home*. Si apre a schermo intero e funziona anche offline. Si gioca meglio col telefono in orizzontale.
- **Android:** https://marco-kear.github.io/rovente/android/ (download diretto dell'APK, sempre in orizzontale). In alternativa aprilo in Chrome e scegli *Installa app* dal menu.

## Cosa c'è nel gioco (versione 3.0)

- **Sei quartieri**, tutti aperti da subito. A nord del canale, divisi dal fiume:
  - **il Porto**: magazzini, container con la gru a portale, navi ormeggiate, il faro, il rottamaio con la pressa;
  - **il Centro**: grattacieli in prospettiva con insegne al neon, Duomo con la cupola, Piazza Grande con la fontana, mercato, cantiere con la gru a torre;
  - **le Colline**: villette con piscina, vigneti, stadio, parco del lago e spiaggia con gli ombrelloni.

  A sud del canale, oltre i ponti:
  - **la Zona Industriale**: fonderia con le ciminiere fumanti, silos, magazzini;
  - **Borgo Nuovo**: palazzine con i negozi al piano terra, il supermercato, il Cinema Astra, il parco;
  - **l'Aeroporto e la Marina**: pista con gli aerei, terminal, barche ormeggiate.
- **Tutti gli edifici si visitano** entrando a piedi dalle porte: bar, ristoranti, supermercati, negozi, ospedali, commissariati, hotel, banca, cinema, Duomo, palestra, uffici, case, magazzini e fabbriche, ognuno arredato a modo suo e con il suo personale. Al bancone si compra (il cibo cura, all'ospedale ti medicano, in hotel dormi fino al mattino e la polizia ti perde); con un'arma in mano si tenta una rapina.
- **Giorno e notte** (un giorno dura 12 minuti): di sera si accendono fari, lampioni, finestre e insegne. **Pioggia e temporali**: strade più scivolose, lampi e tuoni, ombrelli aperti.
- **24 lavori** per tre contatti (la Volpe, Nina Turbo, il Dottore): furti su ordinazione, consegne a tempo, la pressa del rottamaio, pedinamenti senza farsi vedere, un furgone che esplode se rallenti, inseguimenti, buste di soldi da raccogliere, salti dalle rampe, corse clandestine, una rapina, soccorsi in ambulanza e la fuga finale.
- **Feriti e soccorsi**: chi viene investito o colpito resta a terra e sanguina. Arriva l'ambulanza e i soccorritori lo rianimano; per chi non ce l'ha fatta arriva il carro funebre; le auto in fiamme le spengono i pompieri.
- **Mezzi**: 19 modelli tra auto, furgoni, camion, autobus, moto, limousine, fuoristrada, taxi, furgone dei gelati con la sua musichetta, ambulanza, carro funebre, autopompa, pattuglia e blindato della polizia. Derapate, sgommate, fumo e fuoco; rampe per i salti (con premio la prima volta); fuori strada si va più piano, tranne col fuoristrada.
- **Città viva**: traffico che tiene la destra e si ferma ai semafori; pedoni di ogni tipo (operai al porto, impiegati, turisti, anziani, chi fa jogging) con le loro giornate: vanno al bar, al ristorante e a fare la spesa (ed escono con le buste), tornano a casa, aspettano l'autobus alla fermata e ci salgono, parcheggiano l'auto e proseguono a piedi, riprendono l'auto parcheggiata, si siedono sulle panchine, chiacchierano, telefonano, si fermano a guardare gli incidenti e chiamano la polizia se ti vedono. Gli autobus si fermano alle fermate. Lampioni, idranti (con lo spruzzo d'acqua), panchine e cestini da abbattere; distributori di benzina che esplodono.
- **Polizia** da una a cinque stelle, che si può seminare: gli agenti ti vedono solo se hanno la visuale libera; quando ti perdono di vista le stelle lampeggiano e ti cercano dove ti hanno visto l'ultima volta, e se resti nascosto qualche secondo (dietro gli edifici o dentro un locale) le perdi tutte. Un reato senza testimoni resta impunito. Pattuglie che ti chiudono, agenti a piedi, posti di blocco dalla terza stella, blindati ed elicottero con il faro dalla quarta. La carrozzeria ripara l'auto e ti toglie la polizia di dosso.
- **Armi**: pugni, pistola, mitraglietta, fucile a pompa e granate, con mira automatica.
- **Lavori extra**: taxi, ambulanza (porti i feriti all'ospedale) e vigilante con l'auto della polizia.
- **Altro**: armerie, 24 valigette nascoste, radio con tre stazioni di musica generata al momento, radar, mappa, orologio, tachimetro, statistiche.

## Comandi

- **Touch:** joystick a sinistra (compare dove appoggi il pollice). In auto, nella modalità *Direzione* punti il joystick dove vuoi andare; nella modalità *Volante* il joystick sterza e a destra compaiono GAS, RETRO e FRENO. A destra ENTRA/ESCI e SPARA (a piedi) o FRENO A MANO (in auto). Si cambia nelle Impostazioni.
- **Tastiera:** WASD o frecce, Spazio freno a mano, E o Invio per entrare e uscire, F o Ctrl per sparare, Q cambia arma, R cambia stazione, M mappa, P o Esc pausa.

La partita si salva da sola nel browser del dispositivo.

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/` | sorgenti: `page.html`, `style.css` e il codice in `src/js/` (città, disegno, auto e persone, traffico e polizia, giocatore, missioni, audio, interfaccia, luci, soccorsi, interni degli edifici, vita delle persone, avvio) |
| `build.py` | unisce i sorgenti in `index.html` |
| `index.html` | il gioco: un unico file HTML con canvas e JavaScript |
| `pwa/` | crea la versione web installabile: caratteri in locale, icona, manifest e service worker |
| `android/` | crea l'APK firmato e la pagina di download, senza Android SDK |
| `docs/` | sito pubblicato da GitHub Pages |

## Aggiornare il sito

```bash
pip install pillow cryptography
python3 build.py                                                     # src/ -> index.html
python3 pwa/make_pwa.py                                              # sito in docs/
python3 android/build_apk.py <chiave.p12> <password> <versionCode> <versionName>   # docs/android/
```

Il service worker cambia versione da solo quando cambiano i contenuti. Per far comparire nel gioco la finestra **Aggiornamento disponibile**, a ogni uscita alza `GAME_VER` in `src/js/10_ui.js` e scrivi le novità in `GAME_NEWS`: `make_pwa.py` le copia in `docs/version.json`, che il gioco legge (senza cache) all'apertura e quando torna in primo piano.

## App Android

L'APK riusa lo stesso contenitore Android di Balistica e Lavanderia (`android/base/`: una WebView a schermo intero, sorgente in `MainActivity.java`). `build_apk.py` cambia nome del pacchetto (`com.marcokear.rovente`), nome dell'app, versione, orientamento (sempre in orizzontale) e icone, inserisce il gioco con i caratteri, allinea il file e lo firma con lo schema APK v2 (Android 7 o successivo).

La pagina iniziale dell'app è `android/bootstrap.html`: apre il gioco dal sito con `?app=1`, così l'app riceve gli aggiornamenti come il sito (dopo la prima apertura il service worker lo rende giocabile anche offline). Se alla prima apertura manca la rete si gioca la copia inclusa nell'app (`game.html`).

La chiave di firma non è nel repository (`android/make_key.py` l'ha creata una volta sola). Per pubblicare un aggiornamento installabile sopra la versione precedente serve **la stessa chiave** e un `versionCode` più alto: 2, 3 e così via.
