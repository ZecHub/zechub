# Zcash conservazione a freddo con Cupcake e LeekWallet

## In breve

- Usa un telefono offline dedicato con Cupcake e un secondo dispositivo con Cake Wallet per una configurazione basata solo su QR.
- Crea LeekWallet Zcash come progetto testnet. L'app complementare Android si abbina via USB o Bluetooth e offre la firma QR sperimentale.
- Esegui il backup offline delle parole di recupero e prova un ripristino prima di affidarti a una delle due configurazioni.

La conservazione a freddo mantiene le chiavi che possono spendere i tuoi ZEC su un dispositivo separato. Un portafoglio online controlla il saldo e prepara le transazioni. Esamina e approva ogni spesa sul dispositivo di firma prima che il portafoglio online possa trasmetterla.

| Dispositivo di firma | App complementare online | Quale configurazione usare |
| --- | --- | --- |
| Cupcake su un telefono Android dedicato o iPhone | Cake Wallet su Android, iPhone o iPad | Una configurazione basata solo su QR con un telefono di riserva. Richiede Cupcake 1.2.0 e Cake Wallet 6.5.4 o versioni successive. [Versioni supportate](https://docs.cakewallet.com/cupcake/zcash) |
| LeekWallet Zcash su una scheda CAM ESP32-S3 | Il fork Android di LeekWallet Zcash | Una versione sperimentale per imparare e usare la testnet. La configurazione documentata si abbina via USB o Bluetooth prima di provare la firma QR. |

L'app complementare riceve una chiave di visualizzazione per trovare le tue transazioni e generare indirizzi di ricezione. Chiunque ottenga questa chiave può scoprire l'attività del tuo portafoglio. Condividi un indirizzo di ricezione con chi effettua il pagamento. Mantieni privati il QR di abbinamento e la chiave di visualizzazione. [Zcash chiavi di visualizzazione unificate](https://zips.z.cash/zip-0316)

## Configura Cupcake

### Crea il portafoglio sul telefono offline

1. Installa Cupcake dal sito ufficiale su un telefono dedicato, con una fotocamera funzionante e un sistema operativo supportato. Installa Cake Wallet su un altro dispositivo. Dopo aver installato Cupcake, rimuovi la SIM del dispositivo di firma, se presente, attiva la modalità aereo e verifica che Wi-Fi e Bluetooth siano disattivati. Da questo momento, mantieni il telefono offline. [Cupcake download](https://cupcakewallet.com/) · [Cake Wallet versioni](https://github.com/cake-tech/cake_wallet/releases)
2. In Cupcake, seleziona **Zcash (ZEC)** e scegli **Crea nuovo portafoglio**. Imposta un PIN o una password e annota nell'ordine le 12 parole di recupero visualizzate. Completa la verifica del backup nell'app. Conserva le parole offline in un luogo sicuro. Una foto, una nota sul cloud o una copia in chat mettono le tue chiavi di spesa su un sistema online. [Cupcake configurazione](https://docs.cakewallet.com/cupcake/getting-started)
3. Lascia disattivata l'impostazione della passphrase del seed, a meno che tu non abbia un piano per eseguirne il backup e recuperarla. Se la attivi, per il recupero servirà la passphrase esatta, incluse le maiuscole, oltre alle parole. Il PIN del dispositivo sblocca l'app. Annota la data approssimativa di creazione insieme alle informazioni di recupero, così potrai impostare in seguito una data di scansione adeguata. [Cupcake opzioni Zcash](https://docs.cakewallet.com/cupcake/zcash)

### Collega Cake Wallet e ricevi ZEC

1. Nel menu di Cupcake, apri **Collega a Cake Wallet**. Sul dispositivo online, vai a **Portafogli → Ripristina portafoglio → App Cupcake** e scansiona il QR di abbinamento direttamente dal telefono offline. In questo modo importi la chiave di visualizzazione. Inserisci le parole di recupero solo sul dispositivo di firma offline. [Cupcake passaggi di abbinamento](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2. Imposta la data di ripristino alcuni giorni prima della creazione del portafoglio. Se hai ripristinato un portafoglio esistente su Cupcake, usa una data precedente alla sua prima transazione. Una data troppo recente può escludere fondi più vecchi. Lasciare l'altezza a zero richiede molto più tempo. Attendi che Cake Wallet si sincronizzi. [Cupcake data di scansione](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3. Apri **Ricevi** nell'account Cupcake abbinato su Cake Wallet. Usa **Schermato** per chi invia da un indirizzo compatibile con Ironwood. Usa **Unificato** se chi invia ha bisogno dell'opzione schermata compatibile e verifica che il suo portafoglio possa inviare fondi a quell'indirizzo. **Pubblico** è un indirizzo trasparente. Prima di inviare, confronta l'intera destinazione nell'app di invio con l'indirizzo dell'account abbinato. Inizia con un piccolo deposito che puoi permetterti di spendere per una prova e attendi la conferma. [Cupcake tipi di indirizzo](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### Invia un importo di prova

1. Quando Cake Wallet ha terminato la sincronizzazione, prepara un piccolo invio verso un indirizzo che controlli. Controlla l'indirizzo, l'importo e la commissione di rete. La schermata di conferma dell'invio su Cake Wallet apre un QR animato che Cupcake deve scansionare.
2. Usa lo scanner di Cupcake per leggere l'intera animazione. Nella schermata di conferma di Cupcake, confronta la destinazione con l'indirizzo a cui intendevi pagare. Controlla l'importo e la commissione prima di firmare. Annulla se qualcosa non corrisponde.
3. In Cake Wallet, usa **Scansiona codice QR** per leggere l'animazione firmata da Cupcake. Cake Wallet trasmette la transazione al termine della scansione. Controlla che sia stata confermata in Cake Wallet e verifica che i fondi siano arrivati nel portafoglio di destinazione. [Cupcake guida all'invio](https://docs.cakewallet.com/cupcake/zcash#send-zec)

Se ricevi su un indirizzo pubblico, Cake Wallet mostra quei fondi separatamente. Apri l'avviso relativo ai fondi non schermati e avvia la schermatura. Controlla l'auto-trasferimento e la commissione su Cupcake, firma e poi scansiona la risposta in Cake Wallet. Attendi la conferma prima di spendere dal saldo schermato. [Cupcake guida alla schermatura](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## Crea un LeekWallet per la testnet

LeekWallet è un dispositivo di firma fai-da-te senza audit indipendente. Il firmware `v0.1.0` lascia disattivate la crittografia della memoria flash e l'avvio sicuro. Chi ha accesso fisico alla scheda può esporne la memoria flash e, in questo scenario, il PIN offre una protezione limitata. Usa un seed di prova nuovo e non conservare risparmi su questa versione. Le versioni di ottobre dell'app complementare sono precedenti all'aggiornamento di rete NU7. Prima di tentare una prova on-chain, controlla le note di compatibilità per verificare che sia disponibile un'app complementare aggiornata. Se hai solo l'app complementare di ottobre, inizia con il simulatore. [Stato del progetto](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7 note di compatibilità](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### Assembla, verifica e inizializza il dispositivo di firma

1. Per la versione originale OLED, usa la scheda CAM ESP32-S3-N16R8 con la fotocamera OV5640 e un display SH1107 da 1.5 pollici 128 × 128 I²C OLED, un encoder rotativo EC11 e un pulsante Annulla. Segui la tabella dei pin per la scheda specifica e alimenta i moduli a 3.3 V. Scollega la scheda prima di modificare i collegamenti. [OLED collegamenti della scheda](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2. Verifica il firmware per quella scheda e quel display. Controlla la firma nell'elenco dei checksum delle versioni, poi confronta il download con il relativo hash firmato. Collega via USB la scheda vuota e segui le istruzioni del progetto per il flashing. L'immagine di provisioning cancella i portafogli salvati. Se la scheda è già in uso, verifica il backup di recupero e segui le istruzioni di aggiornamento per quella scheda specifica. [Guida alla verifica delle versioni](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [Immagini di provisioning e aggiornamento](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3. Dopo il flashing, scollega la scheda dal computer. Quando usi il QR, alimentala con una fonte indipendente. Seleziona **Nuovo portafoglio** sulla scheda, genera un seed nuovo e annotalo offline. Imposta un PIN se usi l'opzione del portafoglio salvato. Per tutto questo esercizio, mantieni la scheda e l'app complementare sulla testnet. [Panoramica del firmware](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### Abbina l'app complementare testnet e controlla un invio

1. Usa l'app Android **LeekWallet Zcash (testnet)** a 64 bit dal fork ZODL del progetto. La prerelease `3.17.0-leek.2` risolve un problema di abbinamento in `leek.1`. Verifica l'app usando le informazioni firmate sulla versione dell'app complementare. [Android versioni](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [Guida alla verifica dell'app](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. Aggiungi **LeekWallet** come portafoglio hardware nell'app complementare. Scegli un cavo USB On-The-Go o Bluetooth per la configurazione, controlla che le sei cifre corrispondano su entrambi gli schermi, poi approva sulla scheda. L'app complementare importa un account di sola visualizzazione con la relativa altezza iniziale di scansione. [Android istruzioni di abbinamento](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. Nella schermata Ricevi del portafoglio collegato, seleziona **Verifica sul dispositivo** mentre i dispositivi sono collegati e confronta l'indirizzo visualizzato sulla scheda con quello sul telefono. Per una prova con una versione compatibile con la rete, usa monete testnet (TAZ). Attendi che l'app complementare abbia terminato la sincronizzazione. [LeekWallet verifica dell'indirizzo di ricezione](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. Per la firma QR sperimentale, scollega il cavo USB per i dati e lascia Bluetooth disattivato. Dall'account LeekWallet abbinato, prepara un invio di prova e scegli QR nella schermata di firma. Tieni fermo il telefono affinché la fotocamera della scheda possa leggere la transazione non firmata animata. Controlla ogni output sulla scheda prima di accettare. Scansiona con il telefono il QR di risposta della scheda. L'app complementare applica le firme, genera la prova della transazione e la trasmette. Controlla il portafoglio testnet di destinazione prima di provare un altro invio. [LeekWallet flusso di firma](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [Android supporto QR](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

Se le versioni a tua disposizione non possono inviare sulla testnet, esplora il flusso con la scheda simulata del progetto e le relative chiavi di prova pubbliche. Non inserire mai parole di recupero reali nei simulatori, nelle app complementari o nei browser. [LeekWallet simulatore](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## Verifica il recupero prima di affidarti alla conservazione a freddo

Annota quale dispositivo di firma e quale rete hai usato, la data di creazione del portafoglio o l'altezza del blocco e l'account, se il dispositivo di firma ne usa più di uno. Su un dispositivo di firma offline di riserva, fai una prova di ripristino dalle parole e dall'eventuale passphrase. Prima di depositare altri fondi, verifica che venga ricreato lo stesso account. Se perdi solo il dispositivo online, ricrea l'app complementare abbinandola di nuovo al dispositivo di firma e ripetendo la scansione dalla data originale del portafoglio. Non cancellare l'unico dispositivo di firma funzionante per provare il recupero.

*Le procedure in questa guida si basano sulle note di rilascio, sulla documentazione del progetto e sull'esame del codice sorgente.*

## Pagine correlate

- [Zcash portafogli](/using-zcash/wallets)
- [Firma schermata a freddo](/zcash-tech/shielded-cold-signing)
