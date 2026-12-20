<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Keystone Zodl (in precedenza Zashi) Guida per l'utente

> Tieni gli ZEC schermati in cold storage: abbina un portafoglio hardware Keystone a Zodl (in precedenza Zashi, rinominata a febbraio 2026) e firma le transazioni tramite QR code.

## In breve

* Keystone 3 Pro (o Keystone 3) con il firmware Cypherpunk funziona come dispositivo di firma air-gapped per Zodl, così gli ZEC schermati possono restare in cold storage.
* Dall'aggiornamento di rete NU7 (5 novembre 2026), il dispositivo Keystone richiede il firmware **3.2.2 o successivo** per firmare le transazioni Zcash. Se lo hai configurato prima di allora, aggiorna il dispositivo prima del prossimo invio.
* Prima di iniziare: batteria oltre il 20%, cavo USB (o scheda MicroSD FAT32) per gli aggiornamenti del firmware e app Zodl sul telefono.
* Verifica prima il dispositivo sul sito web di Keystone. In questo modo controlli che non sia stato manomesso durante il trasporto.
* Crea il portafoglio su Keystone e annota offline la frase mnemonica di 24 parole. Non inserirla mai in Zodl.
* Connettiti: in Keystone tocca "..." > Connetti portafoglio software > Zodl, poi in Zodl tocca Connetti portafoglio hardware e scansiona il QR.
* Zodl prepara ogni transazione; approvala e firmala sullo schermo di Keystone scansionando i QR code avanti e indietro.

## Spiegazione principale

Un portafoglio hardware conserva le chiavi di spesa su un dispositivo separato che non si connette mai a internet. Keystone è air-gapped: comunica con il telefono solo tramite QR code, non via Bluetooth o USB.

In questa configurazione, Zodl svolge la funzione di "osservatore". Si sincronizza con la rete Zcash, mostra il tuo saldo schermato e prepara le transazioni. Keystone conserva la frase mnemonica e firma. Un telefono compromesso può vedere il tuo saldo, ma non può spostare i fondi senza l'approvazione sul dispositivo Keystone.

Dopo un aggiornamento di rete non basta aggiornare l'app del telefono: anche Keystone deve firmare per uno specifico aggiornamento. Dopo l'attivazione di NU7 il 5 novembre 2026, gli utenti hanno segnalato che i loro dispositivi Keystone non riuscivano più a firmare le transazioni Zcash ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). Il firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 novembre 2026, Web3 e Cypherpunk) ha risolto il problema spostando il codice Zcash del dispositivo nelle librerie di rilascio NU7. Il firmware Cypherpunk supporta anche la verifica Zcash degli indirizzi schermati dalla versione 3.1.4 (ottobre 2026): il dispositivo controlla se un indirizzo unificato appartiene al suo portafoglio.

I passaggi qui sotto illustrano come preparare e verificare il dispositivo, aggiornare il firmware, creare il portafoglio e connetterlo a Zodl.

## Panoramica

Guida di Twitter:  => [Zodl (in precedenza Zashi) x Integrazione del portafoglio hardware Keystone TwitterGuida](https://x.com/zashi_app/status/1869793574880973144) 

Questa integrazione segna un'evoluzione significativa nell'usabilità di Zcash, consentendo di conservare in cold storage gli ZEC schermati. In passato la community di Zcash ha subito battute d'arresto con altre piattaforme di portafogli hardware, ma Keystone si è dimostrata un partner collaborativo, pronto a superare i limiti e innovare insieme a Electric Coin Company. Il team Keystone ha ricevuto un finanziamento ZCG per sostenere la propria parte del lavoro.

## Tutorial Keystone X Zodl

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Tutorial Keystone X Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Preparazione
[Ordina e ricevi il tuo Keystone 3 Pro o Keystone 3](https://keyst.one) 

Livello della batteria: assicurati che il dispositivo keystone abbia un livello di carica superiore al 20%.

Cavo USB o scheda SD:

- Cavo USB per l'aggiornamento del firmware (incluso).
- Scheda MicroSD (inferiore a 1 TB) per gli aggiornamenti (da acquistare separatamente).

Accesso al sito ufficiale di Keystones per la verifica e l'aggiornamento del firmware.

Configurazione dell'app Zodl sul dispositivo mobile.

## [Guida passo passo (Keystone dispositivo)](https://keyst.one/get-started) 


**Scegli la lingua**

- **Verifica del dispositivo (tramite QR):** la verifica del dispositivo è fondamentale per rilevare eventuali manomissioni durante il trasporto, prevenire attacchi alla supply chain e garantire la sicurezza del firmware installato.
  - Visita la pagina di verifica del dispositivo sul sito web di Keystone.
  - Sul sito ufficiale, fai clic su Scansiona codice QR.
  - Usa la fotocamera di Keystone per scansionare il codice QR mostrato sul sito web.
  - Sullo schermo di Keystone apparirà un codice di verifica.
  - Inserisci questo codice sul sito web per completare la verifica.

- **Aggiornamento del firmware:**
  - Per Zcash, installa la versione 3.2.2 o successiva. I firmware precedenti non possono firmare transazioni da NU7 (vedi sopra).
  - Aggiorna tramite scheda MicroSD
    - Assicurati che il portafoglio Keystone abbia almeno il 20% di carica.
    - Inserisci la scheda SD nel computer e formattala come FAT32.
    - Scarica l'ultima versione del firmware Cypherpunk dalla pagina di aggiornamento del firmware di [Keystone](https://keyst.one/firmware) e salva il file keystone3.bin nella directory principale della scheda MicroSD.
    - Inserisci la scheda SD con il firmware nel portafoglio Keystone.
    - Apri l'opzione "Aggiorna" sul portafoglio Keystone, poi segui le istruzioni sullo schermo per avviare l'aggiornamento.
  - **Aggiorna tramite cavo USB**
    - Se la versione del firmware è precedente alla 1.0.4, prima di procedere con gli aggiornamenti via USB dovrai eseguire l'aggiornamento iniziale usando una scheda MicroSD.
    - Assicurati che il portafoglio Keystone abbia almeno il 20% di carica.
    - Tocca Via USB e usa il cavo USB per collegare il portafoglio Keystone al computer. Tocca [Approva] per consentire al portafoglio Keystone di accedere via USB, altrimenti potrebbe consentire solo la ricarica.
    - Apri il browser web del computer e vai alla pagina di aggiornamento del firmware di [Keystone](https://keyst.one/firmware)
    - Nella pagina di aggiornamento, fai clic sul pulsante Installa aggiornamento e segui le istruzioni per installare il firmware più recente.
- **Crea un portafoglio:**
    - Password sicura: scegli un PIN o una password robusti per proteggere il portafoglio.
    - Dai un nome al portafoglio (facoltativo): se vuoi, assegnagli un nome per identificarlo facilmente oppure salta questo passaggio.
    - Seleziona Crea nuovo portafoglio se lo stai configurando per la prima volta.
    - Il dispositivo genererà una frase mnemonica di 24 parole.
    - Annotala e conservala in un luogo sicuro.
    - Conferma la frase mnemonica verificando che le parole siano nell'ordine corretto, come mostrato sullo schermo.
- **Connetti il portafoglio Zodl + Keystone:**
    - Sul dispositivo Keystone: tocca … nella pagina principale.
    - Tocca Connetti portafoglio software e scegli Zodl. Apparirà il QR code per connetterti a Zodl.
    - Nell'app Zodl: tocca il menu a discesa Zodl (in alto a sinistra dello schermo).
    - Tocca Connetti portafoglio hardware.
    - Tocca Pronto per la scansione.
    - Scansiona il QR mostrato sul dispositivo Keystone.
    - Nell'app Zodl: conferma il conto del portafoglio Keystone toccando il conto visualizzato.
    - Tocca Connetti in fondo allo schermo.


## Assistenza aggiuntiva

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Connetti il portafoglio hardware Keystone a Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Firma una transazione in uscita con Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
