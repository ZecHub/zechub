[![Modifica pagina](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# Dispositivi hardware 2FA

La sicurezza dei dati e la privacy sono questioni fondamentali sia per le persone che per le aziende. Gli attacchi informatici e le violazioni dei dati sono sempre più frequenti ed è essenziale adottare misure proattive per proteggere i dati sensibili e tutelare la propria privacy. Una di queste misure consiste nell'utilizzare chiavi di sicurezza hardware, che forniscono un ulteriore livello di protezione per i dispositivi e i dati.

## Cos'è una chiave hardware

Una chiave di sicurezza hardware è un dispositivo fisico utilizzato per l'autenticazione a due fattori (2FA), che protegge i tuoi account e dispositivi. Funziona insieme al nome utente e alla password per garantire che solo gli utenti autorizzati possano accedere ai tuoi account e dati.

Sono disponibili in varie forme, come chiavette USB, schede NFC o dispositivi Bluetooth.

![Esempio di chiave di sicurezza hardware](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## Come funziona

Devi attivare la 2FA tramite chiavi di sicurezza hardware sul sito web o sulla piattaforma che supporta questa tecnologia, ad esempio gli exchange Binance e Coinbase.

Con chiavi di sicurezza hardware come YubiKey, basta inserire la chiave hardware nella porta USB o Type-C del computer desktop/portatile o dello smartphone: la chiave completerà la verifica per te.

## Perché usarne una

Se utilizzata con FIDO U2F o FIDO2/WebAuthn, una chiave di sicurezza hardware autentica firmando una nuova challenge, anziché generare un codice da digitare. Il servizio conserva una chiave pubblica, mentre la chiave privata rimane sull'autenticatore. Le credenziali sono circoscritte al servizio e il browser verifica l'identità della parte richiedente per contrastare il phishing. Questi vantaggi descrivono l'autenticazione FIDO, non tutti i metodi supportati da una chiave multi-protocollo. Verifica che il servizio, il browser, il dispositivo e il tipo di connessione supportino il metodo che intendi utilizzare. Vedi [Introduzione di Yubico a WebAuthn](https://developers.yubico.com/WebAuthn/) e [Guida per sviluppatori FIDO2/WebAuthn](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/).

## Prima dell'acquisto

### Compatibilità

No, le chiavi di sicurezza hardware sono disponibili in molti formati e potrebbero non essere compatibili con tutti i dispositivi e sistemi operativi. Prima di acquistare una chiave, assicurati che sia compatibile con il tuo dispositivo e sistema operativo.

![Formati delle chiavi di sicurezza hardware](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### Una chiave, molti account

Sì, una singola chiave di sicurezza hardware può essere utilizzata per proteggere più account su diversi siti web e servizi.

### Se perdi la chiave

Se perdi la chiave di sicurezza hardware, rischi di non poter più accedere ai tuoi account. È consigliabile avere una chiave di riserva o un metodo di autenticazione alternativo per evitare questa situazione.

## Confronto tra tre chiavi

Ecco alcuni esempi di dispositivi hardware 2FA disponibili sul mercato.

| Chiave | Connessione | Standard | Da sapere |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A (USB-C con adattatore) o NFC | FIDO U2F e molti servizi | Compatta, resistente e impermeabile |
| Thetis Fido U2F | USB, design pieghevole | Solo FIDO U2F | Miglior rapporto qualità-prezzo; niente Bluetooth, UAF o OTP |
| CryptoTrust OnlyKey | USB con tastierino integrato | FIDO2 U2F, Yubico OTP, TOTP | Memorizza 24 account OTP, password e nomi utente; l'interfaccia è poco pratica |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Prodotta da Yubico, co-sviluppatrice dello standard di autenticazione aperto FIDO U2F utilizzato da molte chiavi di sicurezza, la YubiKey 5 NFC è una scelta sicura per proteggere i tuoi dispositivi. Come suggerisce il nome, funziona tramite USB A (o USB C con un adattatore) oppure NFC.

È compatibile fin da subito con molti servizi, tra cui Google Chrome, Facebook, Dropbox, LastPass, 1Password e altri. La YubiKey 5 è compatta, resistente e leggera; è anche impermeabile.

Puoi configurare la YubiKey come secondo fattore U2F senza problemi, seguendo le istruzioni del servizio e inserendo la chiave nella porta USB quando richiesto. Toccare o premere il cerchio dorato sulla chiave la registrerà: la volta successiva che accederai, inserisci la password, collega la chiave e toccala.

### Chiave di sicurezza Thetis Fido U2F

![Thetis Fido U2F, chiave di sicurezza](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

Se cerchi una chiave di sicurezza conveniente, questo modello Thetis dovrebbe essere tra le tue opzioni. Non ha Bluetooth integrato (disponibile su un modello più costoso) e supporta solo lo standard FIDO U2F, quindi non è compatibile con UAF o OTP. Tuttavia, permette di accedere in modo sicuro ai siti web se utilizzi Chrome o Opera come browser su Windows, macOS o Linux.

Questa chiave di sicurezza economica ha un pratico design compatto e pieghevole, con un involucro in alluminio rotante che protegge il connettore da eventuali danni durante il trasporto. È disponibile in tre colori accattivanti: nero, oro e argento.

L'involucro in plastica è solido e relativamente resistente, ma è meglio evitare di metterla nella borsa insieme a oggetti pesanti. Il foro sulla chiave è piccolo, quindi le possibilità di attaccarvi portachiavi o cordini sono limitate.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

Come suggerisce il nome, OnlyKey offre alcune interessanti funzionalità che mancano alle alternative. Grazie al tastierino integrato, che può aggirare i keylogger installati sui computer, protegge gli account online anche se un computer o un sito web viene compromesso. Supporta vari metodi 2FA, tra cui FIDO 2 U2F, Yubico OTP e TOTP.

Sebbene non sia il miglior gestore di password per un uso comune, OnlyKey può memorizzare su una singola chiave 24 account OTP, 24 password e 24 nomi utente/URL. Questa funzionalità è molto utile se non vuoi ricordare molte password e preferisci affidare questo compito alla chiave.

Offre funzionalità come il backup crittografato, l'autodistruzione (che cancella il dispositivo dopo un determinato numero di tentativi errati) e la possibilità di aggiornare il firmware per accedere a nuove funzionalità. Il lato negativo è che la sua interfaccia utente è tutt'altro che ideale.

## Aggiungere una chiave al tuo account Google

Ora che sai cosa sono le chiavi hardware 2FA e come funzionano, ecco come collegare la tua chiave al tuo account Google.

<PointList>

<PointItem n="1" title="Log into your Gmail account and click on Manage Your Google Account">

![Account Google - Gestisci account](/content-images/995fc955-791a-4456-9218-7e5964da48b5-31c64640b2.webp)

</PointItem>

<PointItem n="2" title="Click on Security">

![Impostazioni di sicurezza di Google](/content-images/246db235-6596-41ff-bd7a-f8ee4f80962b-340193c2c3.webp)

</PointItem>

<PointItem n="3" title="Click on 2-Step Verification">

![Schermata di verifica in due passaggi](/content-images/19cd202a-1a70-47e6-a02a-aa24f6e199fa-a9fcb911ce.webp)

</PointItem>

<PointItem n="4" title="Select Show More Options">

![Mostra altre opzioni](/content-images/2ade9531-1cf6-48e8-b9a8-178d41a4cd30-b1e9ea1400.webp)

</PointItem>

<PointItem n="5" title="Now select Security Key and then click on Advance">



</PointItem>

<PointItem n="6" title="Connect your 2FA security key">



</PointItem>

<PointItem n="7" title="Write the name you want for the device and click Done">



</PointItem>

</PointList>