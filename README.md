# Città Rovente

Gioco d'azione per smartphone e computer in una città aperta vista dall'alto. Sei appena sbarcato a Città Rovente senza un soldo: rubi auto, fai lavori sporchi per tre contatti, semini la polizia e ti apri la strada dal porto fino alle colline.

Nome, città, personaggi, storia, grafica e musica sono originali.

## Giocare e installare

- **Tutti i dispositivi:** https://marco-kear.github.io/rovente/
- **iPhone e iPad:** aprilo in Safari, tocca *Condividi* e poi *Aggiungi alla schermata Home*. Si apre a schermo intero e funziona anche offline. Si gioca meglio col telefono in orizzontale.
- **Android:** https://marco-kear.github.io/rovente/android/ (download diretto dell'APK, sempre in orizzontale). In alternativa aprilo in Chrome e scegli *Installa app* dal menu.

## Cosa c'è nel gioco

- **Tre quartieri** divisi dal fiume e collegati dai ponti: il Porto (magazzini, container, moli e il faro), il Centro (grattacieli in prospettiva, piazze e giardini) e le Colline (villette, piscine, parco del lago). I ponti si aprono man mano che finisci i lavori.
- **15 lavori** per tre contatti: la Volpe al Bar del Molo, Nina Turbo al Garage Neon e il Dottore nella sua villa. Furti su ordinazione, consegne a tempo, auto da portare senza rovinarle, furgoni della banda dei Gabbiani da distruggere, giri a tempo, corse clandestine contro tre avversari, un colpo in banca e una fuga finale con quattro stelle.
- **Auto**: dieci modelli (Pulce, Berlina, Saetta, Bestia, Furgone, Pick-up, Taxi, Pattuglia, Camion e il furgone dei Gabbiani) con velocità, tenuta e resistenza diverse. Derapate col freno a mano, sgommate sull'asfalto, fumo quando sono messe male, fuoco ed esplosione quando sono distrutte.
- **Traffico e pedoni**: le auto tengono la destra, svoltano agli incroci, danno la precedenza e suonano il clacson; le persone camminano sui marciapiedi e scappano quando succede qualcosa.
- **Polizia** da una a cinque stelle: più stelle, più pattuglie; ti inseguono per le strade, ti chiudono, scendono a piedi e dalla terza stella sparano. Per far scendere le stelle bisogna sparire dalla loro vista; la carrozzeria ripara l'auto, la rivernicia e ti toglie la polizia di dosso.
- **Armi**: pugni, pistola e mitraglietta, con mira automatica sul bersaglio più vicino.
- **Altro**: corse in taxi con clienti a tempo, armerie (armi, giubbotto, kit medico), 24 valigette nascoste, soldi, salute e armi sparsi per la città, ospedale e arresto con le loro spese, radio con tre stazioni di musica generata al momento, radar, mappa completa, statistiche.

## Comandi

- **Touch:** joystick a sinistra (compare dove appoggi il pollice). In auto, nella modalità *Direzione* punti il joystick dove vuoi andare; nella modalità *Volante* il joystick sterza e a destra compaiono GAS, RETRO e FRENO. A destra ENTRA/ESCI e SPARA (a piedi) o FRENO A MANO (in auto). Si cambia nelle Impostazioni.
- **Tastiera:** WASD o frecce, Spazio freno a mano, E o Invio per entrare e uscire, F o Ctrl per sparare, Q cambia arma, R cambia stazione, M mappa, P o Esc pausa.

La partita si salva da sola nel browser del dispositivo.

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/` | sorgenti: `page.html`, `style.css` e il codice in `src/js/` (città, disegno, auto e persone, traffico e polizia, giocatore, missioni, audio, interfaccia, avvio) |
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
