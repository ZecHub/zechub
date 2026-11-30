<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Guida per l'utente di Keystone Zodl (precedentemente Zashi)

> Conserva ZEC schermati in cold storage: abbina un portafoglio hardware Keystone all'app Zodl (precedentemente Zashi, con nuovo brand da febbraio 2026) e firma le transazioni tramite codici QR.

## In breve

* Keystone 3 Pro (o Keystone 3) con il firmware Cypherpunk funziona come dispositivo di firma air-gapped per Zodl, così ZEC schermati possono restare in cold storage.
* Dall'aggiornamento NU7 (5 novembre 2026), Keystone richiede il firmware **3.2.2 o successivo** per firmare le transazioni Zcash. Se lo hai configurato prima, aggiorna il dispositivo prima del prossimo invio.
* Prima di iniziare: batteria oltre il 20%, cavo USB (o scheda MicroSD FAT32) per aggiornare il firmware e app Zodl sul telefono.
* Verifica prima il dispositivo sul sito web di Keystone. In questo modo controlli che non sia stato manomesso durante il trasporto.
* Crea il portafoglio su Keystone e annota offline la frase mnemonica di 24 parole. Non viene mai inserita in Zodl.
* Connetti: su Keystone tocca "..." > Connetti portafoglio software > Zodl, poi in Zodl tocca Connetti portafoglio hardware e scansiona il codice QR.
* Zodl prepara ogni transazione; tu la approvi e la firmi sullo schermo di Keystone, scansionando i codici QR in entrambe le direzioni.

## Spiegazione di base

Un portafoglio hardware conserva le tue chiavi di spesa su un dispositivo separato che non si connette mai a internet. Keystone è air-gapped: comunica con il telefono solo tramite codici QR, non via Bluetooth o USB.

In questa configurazione, Zodl è il lato "di osservazione". Si sincronizza con la rete di Zcash, mostra il tuo saldo schermato e prepara le transazioni. Keystone conserva la frase mnemonica e firma. Un telefono compromesso può vedere il tuo saldo, ma non può trasferire fondi senza la tua approvazione su Keystone.

Aggiornare l'app sul telefono non è sufficiente dopo un aggiornamento di rete: anche Keystone deve firmare per uno specifico aggiornamento. Dopo l'attivazione di NU7 il 5 novembre 2026, gli utenti hanno segnalato che i loro Keystone non potevano più firmare transazioni Zcash ([keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)). Il firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 novembre 2026, Web3 e Cypherpunk) ha risolto il problema spostando il codice Zcash del dispositivo nelle librerie della release NU7. Il firmware Cypherpunk dispone inoltre della verifica degli indirizzi schermati Zcash dalla versione 3.1.4 (ottobre 2026): il dispositivo controlla se un indirizzo unificato appartiene al proprio portafoglio.

I passaggi seguenti illustrano come preparare il dispositivo, verificarlo, aggiornare il firmware, creare il portafoglio e connetterlo a Zodl.

## Panoramica

Guida di Twitter:  => [Zodl (precedentemente Zashi) x Integrazione del portafoglio hardware Keystone Twitter Guida](https://x.com/zashi_app/status/1869793574880973144) 

Questa integrazione segna un'evoluzione significativa dell'usabilità di Zcash, perché consente di conservare in cold storage ZEC schermati. In passato, la community di Zcash ha subito battute d'arresto con altre piattaforme di portafogli hardware, ma Keystone si è rivelato un partner collaborativo, pronto a superare i limiti e innovare insieme a Electric Coin Company. Il team di Keystone ha ricevuto un finanziamento ZCG per sostenere la propria parte del lavoro.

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

Livello della batteria: assicurati che il tuo dispositivo Keystone abbia una carica superiore al 20%.

Cavo USB o scheda SD:

- Cavo USB per l'aggiornamento del firmware (incluso).
- Scheda MicroSD (inferiore a 1 TB) per gli aggiornamenti (da acquistare separatamente).

Accedi al sito web ufficiale di Keystone per la verifica e l'aggiornamento del firmware.

Configura l'app Zodl sul tuo dispositivo mobile.

## [Guida passo passo(Keystone Dispositivo)](https://keyst.one/get-started) 


**Scegli la lingua**

- **Verifica del dispositivo (tramite QR):** è fondamentale per rilevare eventuali manomissioni durante il trasporto, prevenire attacchi alla supply chain e garantire la sicurezza del firmware installato.
  - Visita la pagina di verifica del dispositivo sul sito web di Keystone.
  - Fai clic su Scansiona codice QR sul sito web ufficiale.
  - Usa la fotocamera di Keystone per scansionare il codice QR mostrato sul sito web.
  - Sullo schermo di Keystone apparirà un codice di verifica.
  - Inserisci questo codice sul sito web per completare la procedura di verifica.

- **Aggiornamento del firmware:**
  - Per Zcash, installa la versione 3.2.2 o successiva. I firmware meno recenti non possono firmare transazioni da NU7 (vedi sopra).
  - Aggiornamento tramite scheda MicroSD
    - Assicurati che il tuo portafoglio Keystone abbia almeno il 20% di carica della batteria.
    - Inserisci la scheda SD nel tuo computer e formattala come FAT32.
    - Scarica l'ultima versione del firmware Cypherpunk dalla pagina di aggiornamento del firmware [Keystone](https://keyst.one/firmware) e salva il file keystone3.bin nella directory principale della scheda MicroSD.
    - Inserisci la scheda SD con il firmware nel tuo portafoglio Keystone.
    - Accedi all'opzione "Aggiorna" sul tuo portafoglio Keystone, quindi segui le istruzioni sullo schermo per avviare il processo di aggiornamento.
  - **Aggiornamento tramite cavo USB**
    - Se la versione del tuo firmware è precedente alla 1.0.4, dovrai eseguire l'aggiornamento iniziale usando una scheda MicroSD prima di poter procedere con gli aggiornamenti via USB.
    - Assicurati che il tuo portafoglio Keystone abbia almeno il 20% di carica della batteria.
    - Tocca "via USB" e usa il cavo USB per collegare il tuo portafoglio Keystone al computer. Tocca [Approve] per concedere al tuo portafoglio Keystone l'accesso USB, poiché altrimenti potrebbe consentire solo la ricarica.
    - Apri il browser web del tuo computer e vai alla pagina di aggiornamento del firmware [Keystone](https://keyst.one/firmware)
    - Nella pagina di aggiornamento, fai clic sul pulsante "Installa aggiornamento" e segui le istruzioni fornite per installare il firmware più recente.
- **Crea portafoglio:**
    - Password sicura: scegli un PIN o una password robusta per proteggere il tuo portafoglio.
    - Dai un nome al tuo portafoglio (facoltativo): facoltativamente, assegna un nome al tuo portafoglio per identificarlo facilmente oppure salta questo passaggio.
    - Seleziona "Crea nuovo portafoglio" se stai configurando un portafoglio per la prima volta.
    - Il tuo dispositivo genererà una frase mnemonica di 24 parole.
    - Annota questa frase mnemonica e conservala in modo sicuro.
    - Conferma la frase mnemonica verificando le parole nell'ordine corretto mostrato sullo schermo.
- **Collega il portafoglio Zodl + Keystone:**
    - Sul dispositivo Keystone: tocca … nella pagina principale
    - Tocca "Collega portafoglio software" e scegli Zodl. Verrà visualizzato il codice QR per collegarti a Zodl.
    - Nell'app Zodl: tocca il menu a discesa Zodl (in alto a sinistra dello schermo)
    - Tocca "Collega portafoglio hardware"
    - Tocca "Pronto per la scansione"
    - Scansiona il codice QR visualizzato sul dispositivo Keystone
    - Nell'app Zodl: conferma l'account del portafoglio Keystone toccando l'account visualizzato
    - Tocca "Collega" nella parte inferiore dello schermo

## Ulteriore assistenza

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
