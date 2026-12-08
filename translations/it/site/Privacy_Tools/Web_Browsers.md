<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Web_Browsers.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>


# Browser web

## In breve

* Brave, il browser Mullvad e il browser Tor sono i browser incentrati sulla privacy trattati in questa pagina.
* Quando scegli un browser, controlla la resistenza al fingerprinting, HTTPS, la protezione dai cookie di tracciamento e il tracciamento dei link.
* Chrome, Firefox, Edge e Brave proteggono le connessioni HTTPS con lo scambio di chiavi ibrido post-quantistico (ML-KEM) per impostazione predefinita.
* Brave Wallet supporta le transazioni schermate di ZEC su desktop dalla versione 1.77 (aprile 2025).

## Spiegazione essenziale

### Browser incentrati sulla privacy

1. **Brave:** Uno dei browser più noti e sicuri oggi sul mercato. Blocca gli annunci e i tracker invasivi per la privacy. Blocca l'archiviazione di dati di terze parti. 

2. **Mullvad:** Un browser web incentrato sulla privacy, sviluppato in collaborazione tra la VPN Mullvad e il progetto Tor. È progettato per ridurre al minimo il tracciamento e il fingerprinting

3. **Tor:** Questo browser blocca plugin come Flash, RealPlayer, QuickTime e altri: possono essere manipolati per rivelare il tuo indirizzo IP. Ti sconsigliamo di installare componenti aggiuntivi o plugin in Tor Browser


### Quali aspetti di sicurezza considerare quando scegli un browser web?

Quando scegli un browser web, tieni presenti alcuni aspetti: vulnerabilità di sicurezza e exploit vengono individuati regolarmente. Alcuni browser consentono di risalire alla tua identità in qualche modo, ma esistono browser che ti permettono di navigare in forma anonima, come il browser [Tor](https://download.torproject.org/). 

**Fingerprinting**: Se vuoi mantenere private informazioni come i software installati sul tuo dispositivo, la configurazione hardware e altro, valuta un browser web che supporti una funzione di resistenza al fingerprinting. 

**Test HTTPS**: Un altro aspetto di sicurezza da considerare quando scegli un browser web è il protocollo HTTPS Test, che aiuta a crittografare le connessioni ai siti web e nasconde cookie, URL e altri tipi di metadati sensibili. Con HTTPS, la connessione è crittografata e nessuna terza parte sulla rete può leggere i contenuti trasferiti tra il server e il tuo browser. 

**Protezione dai cookie di tracciamento**: Inoltre, gran parte delle pagine web sul World Wide Web contiene tracker di terze parti nascosti; questi tracker leggono e scrivono cookie nel tuo browser. Questi cookie possono costituire una minaccia, perché possono essere usati per tracciare la tua navigazione tra i siti web. Per impedire questo tracciamento, scegli un browser web che blocchi i cookie di navigazione sconosciuti.

**Test di navigazione**: Mentre passi da una pagina web all'altra, incontrerai molti link (alcuni sono link interni, mentre altri rimandano a un altro sito web). Quando fai clic su questi link, alcune API del browser permettono al primo sito di comunicare con il secondo. Per risolvere il problema, scegli un browser web che impedisca ai siti di condividere dati di tracciamento quando fai clic su un link. Quando scegli il browser che ti sembra adatto alle tue esigenze, assicurati che offra solide funzioni per la privacy e funzioni essenziali come il blocco degli annunci integrato e simili. Inoltre, molti di questi browser web supportano estensioni e componenti aggiuntivi, che a volte possono comportare rischi per la sicurezza; assicurati sempre di installarli da un ecosistema sicuro o da fonti attendibili.

### Crittografia post-quantistica nei browser

Ogni connessione HTTPS inizia con uno scambio di chiavi. Un computer quantistico abbastanza potente potrebbe violare lo scambio di chiavi classico, e il traffico registrato oggi potrebbe essere decifrato in futuro.

Oggi i principali browser aggiungono a questo passaggio un algoritmo post-quantistico chiamato ML-KEM. Lo combinano con lo scambio classico X25519, così un attaccante dovrebbe violare entrambi. Chrome ha attivato per impostazione predefinita ML-KEM ibrido nella versione 131 in 2024. Anche Firefox, Edge e Brave lo usano per impostazione predefinita nelle versioni attuali.

Puoi controllare il tuo browser su [Cloudflare Radar](https://radar.cloudflare.com/post-quantum). La pagina mostra quale scambio di chiavi è stato usato dalla tua connessione.

Questa protezione copre la connessione tra il tuo browser e il sito web. Oggi i certificati dei siti web usano firme classiche. I certificati post-quantistici sono in fase di test, e Chrome e Cloudflare stanno lavorando ai certificati Merkle Tree.
 
### Integrazione del portafoglio di Brave Browser Zcash

> **Aggiornamento:** Brave Wallet ha aggiunto le transazioni schermate di ZEC su desktop nella versione 1.77, rilasciata il 2 aprile 2025 ([annuncioBrave](https://brave.com/blog/shielded-zcash/)). Consulta [Wallets](/using-zcash/wallets) per l'elenco aggiornato delle funzionalità.

Il browser Brave sta aprendo la strada all'ecosistema web3. Come? Ora è possibile usare oltre 2 milioni di domini unstoppable per mostrare siti web decentralizzati. Grazie alle solide funzioni di sicurezza di Brave Browser, puoi esplorare Internet senza essere tracciato. Brave e Zcash uniscono le forze per portare nuovi strumenti per la privacy nell'ecosistema Web3. Per offrire maggiori vantaggi, Brave si integrerebbe rapidamente con il protocollo Zcash tramite il portafoglio crypto integrato di Brave, rivoluzionando le transazioni crypto. Questa integrazione permetterebbe agli utenti di conservare, inviare e ricevere ZEC in modo semplice e sicuro, oltre ad altre criptovalute. La collaborazione tra il browser web Brave e Zcash cambierebbe davvero le regole del gioco, dando agli utenti un maggiore controllo sulla loro attività Web3. 

Un altro aspetto interessante dell'integrazione tra il browser Brave e Zcash è la funzione di messaggistica privata e decentralizzata; Brave, ECC e il team della Filecoin Foundation stanno aprendo la strada a una funzione incentrata sulla privacy nel browser Brave. Questa collaborazione mira a offrire messaggi privati e la trasmissione di contenuti multimediali tramite il protocollo Zcash. In questo, il file system InterPlanetary (IPFS) svolgerà un ruolo essenziale nell'offrire una capacità di archiviazione sicura per i contenuti crittografati.

## Aspetto visivo / analogia

Navigare sul web è come camminare in un centro commerciale. I tracker sono addetti ai negozi che ti seguono da un negozio all'altro e annotano tutto ciò che guardi. Un browser per la privacy ti mette al riparo sotto un cappuccio, in mezzo alla folla. Gli addetti vedono che qualcuno è entrato, ma non possono capire che sei tu.

HTTPS è un tubo sigillato tra te e ogni negozio. L'HTTPS post-quantistico aggiunge un secondo sigillo di un nuovo tipo, così un futuro computer quantistico dovrà violarli entrambi.

## Errori comuni

- **Confondere la modalità privata o in incognito con l'anonimato.** La modalità privata cancella la cronologia locale. Il tuo indirizzo IP resta visibile ai siti web e alla tua rete. Tor Browser lo nasconde.
- **Aggiungere estensioni a Tor Browser.** Componenti aggiuntivi e plugin possono rivelare il tuo indirizzo IP e rendere più facile identificare il tuo browser tramite fingerprinting.
- **Installare estensioni da fonti sconosciute.** Usa store ufficiali e sviluppatori attendibili.
- **Pensare che HTTPS nasconda tutto.** HTTPS crittografa i contenuti di una pagina. Anche i cookie e il fingerprinting funzionano su HTTPS.
- **Aspettarsi che l'HTTPS post-quantistico protegga il tuo ZEC.** Protegge la connessione del browser. Le transazioni Zcash si basano sulla crittografia propria di Zcash. Consulta [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum).
- **Interpretare la sezione Brave e Zcash come un piano futuro.** Le transazioni schermate di ZEC in Brave Wallet sono state introdotte in 2025. Consulta [Wallets](/using-zcash/wallets) per le funzionalità attuali.

## Pagine correlate

- [Tor e I2P](/privacy-tools/tor-and-i2p): nascondono il tuo indirizzo IP e i metadati di rete.
- [VPN e dVPN](/privacy-tools/vpn-and-dvpn): crittografano il traffico tra il tuo dispositivo e la rete.
- [Secure Messengers](/privacy-tools/secure-messengers): chat crittografate end-to-end e memo Zcash.
- [Wallets](/using-zcash/wallets): Brave Wallet e altri portafogli che supportano ZEC.
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum): cosa protegge oggi Zcash dagli attacchi quantistici.
