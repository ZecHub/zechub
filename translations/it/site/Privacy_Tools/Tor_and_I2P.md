<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor e I2P

Tor e I2P sono due reti che nascondono la provenienza del tuo traffico. Questa pagina spiega in cosa differiscono, come instradare un wallet Zcash tramite Tor e cosa non è possibile fare oggi con i nodi Zcash.

> **Risposta breve.** Tor è la scelta pratica per anonimizzare la connessione di un wallet o la navigazione. Nessun nodo Zcash attuale supporta I2P. Al momento non è supportato eseguire un nodo tramite Tor: zcashd ha terminato il supporto il 18 luglio 2026 e la funzionalità Tor di Zebra è ancora disabilitata a monte. Tor nasconde *dove ti trovi*, non *cosa fai sulla blockchain*, quindi le transazioni trasparenti restano pubbliche.

## Confronto tra Tor e I2P

| | Tor | I2P |
| --- | --- | --- |
| Cos'è | Una rete che instrada il tuo traffico attraverso tre relay | Una rete overlay peer-to-peer completamente crittografata |
| Raggiunge il web normale | Sì, e i servizi onion | No, è progettata per servizi all'interno di I2P (email, chat, torrent) |
| Supporto Zcash | I wallet possono connettersi tramite questa rete; vedi sotto | Nessun nodo Zcash attuale la supporta |
| Ideale per | Anonimizzare le connessioni dei wallet e la navigazione | Raggiungere siti e servizi senza rivelare il proprio indirizzo |

Per un confronto dettagliato, consulta [Confronto tra il progetto I2P e Tor](https://geti2p.net/en/comparison/tor) e [Pagina di Privacy Guides su Tor](https://www.privacyguides.org/en/tor/).

## Tor

[Tor](https://www.torproject.org/) è una rete proxy. Le applicazioni vi si connettono e il loro traffico viene instradato attraverso la rete Tor, che nasconde l'indirizzo IP dell'utente ai siti e ai server con cui comunica.

### Instradare un wallet mobile tramite Tor con Orbot

Orbot è una rete privata virtuale (VPN) gratuita, progettata per gli smartphone, che indirizza il traffico di tutte le applicazioni del dispositivo attraverso la rete Tor.

Segui queste istruzioni per instradare un wallet Zcash tramite Tor. Nota che YWallet, utilizzato nelle versioni precedenti di questa guida, non è più mantenuto e non seguirà la rete dopo Ironwood, quindi scegli un wallet mantenuto dalla pagina [Portafogli](/using-zcash/wallets).

<PointList>

<PointItem n="1" title="Install Orbot">

Scarica e installa*Orbot* dall'app store.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Dopo l'installazione, verrà visualizzato un messaggio di benvenuto. Prosegui fino alla schermata iniziale di *Orbot* e fai clic su *«Tor Enabled Apps».*

</PointItem>

<PointItem n="3" title="Select your wallet">

Verrà visualizzata una pagina con le applicazioni compatibili con Tor. Trova il tuo wallet Zcash nell'elenco e assicurati che sia selezionato.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

Apparirà una richiesta di connessione per configurare una VPN, che consentirà a *Orbot* di monitorare il traffico di rete. *Orbot* si inizializzerà dopo aver approvato questa autorizzazione.

</PointItem>

<PointItem n="5" title="Check the connection">

Controlla la barra delle applicazioni o la schermata iniziale di Orbot per verificare che Tor sia in esecuzione. La connessione è confermata quando vedi «Connected to the Tor network».

</PointItem>

</PointList>

*Nota: se Tor è bloccato dalla tua rete mobile, puoi usare un Bridge Server come metodo alternativo per connetterti.*

### Installare Tor su un computer

* Il browser Tor può essere scaricato dal sito web ufficiale; puoi accedere al link [qui](https://download.torproject.org/).

 Il modo più pratico per installare Tor è tramite il pacchetto Browser Bundle di Tor. Se preferisci un'installazione headless, puoi scegliere di installare separatamente il demone Tor.

*Nota: per impostazione predefinita, il bundle del browser Tor espone un listener SOCKS sulla porta tcp/9150 e il demone Tor espone il listener SOCKS sulla porta tcp/9050.*

* Consulta le istruzioni di installazione [istruzioni](https://support.torproject.org/little-t-tor/getting-started/installing/) specifiche per il tuo sistema operativo, fornite dal progetto Tor Project.
## I2P

[Progetto Internet Invisibile](https://geti2p.net/en/about/intro) nasconde agli osservatori il contenuto, la fonte e la destinazione dei messaggi.

### Installare I2P

Esistono due implementazioni. L’originale [Java I2P](https://geti2p.net/en/download) funziona su Windows, macOS, Linux e Android. [i2pd](https://i2pd.website/), scritto in C++, è più leggero ed è la scelta abituale su un server o una macchina poco potente.

Una volta avviato, I2P espone una console locale su `127.0.0.1:7657` e dei proxy su `127.0.0.1:4444` (HTTP) e `127.0.0.1:4447` (SOCKS). Al primo avvio, aspettati che occorrano diversi minuti: I2P deve creare tunnel attraverso la rete prima che qualcosa funzioni, e diventa più veloce più a lungo rimane online.

### I2P e Zcash

Tieni presente che **nessun nodo Zcash attuale comunica nativamente tramite I2P.** Zebra non supporta I2P, e nemmeno zcashd lo supportava. Se trovi una guida che afferma di eseguire un nodo Zcash tramite I2P, descrive qualcosa che il software non fa.

In questo caso, I2P è davvero utile per tutto ciò che riguarda il wallet: raggiungere un sito, un forum o un servizio senza rivelare il tuo indirizzo. Per anonimizzare la connessione del wallet stesso, oggi l’opzione pratica è Tor, di cui trattano le sezioni seguenti.

## Eseguire un nodo tramite Tor

Questa è la parte che è cambiata di più, e la risposta sincera è che al momento è più difficile di quanto non fosse.

**zcashd non esiste più.** Ha raggiunto la fine del supporto e si è fermato il 18 July 2026 al blocco 3,417,100. Non verrà riavviato, la sua pagina di download restituisce un 404 e il repository apt non è più disponibile. Qualsiasi istruzione che ti dica di eseguire `zcashd -proxy=127.0.0.1:9050` non è più applicabile a nulla.

**Nemmeno Zebra è ancora in grado di farlo.** Zebra è il nodo mantenuto, e il suo crate di rete contiene codice per connessioni isolate tramite Tor, ma la funzionalità è commentata in `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

La documentazione del crate lo dice altrettanto chiaramente: *«Le connessioni Tor sono attualmente disabilitate finché `arti-client` non aggiorna la dipendenza `x25519-dalek v1.2.0`.»* Anche la funzione `connect_isolated_tor` è commentata. Quindi oggi non esiste un modo supportato per eseguire un nodo Zcash tramite Tor.

Se hai bisogno di anonimato a livello di nodo ora, l’approccio praticabile consiste nel mettere l’intera macchina dietro Tor o una VPN a livello di sistema operativo, invece di configurare il nodo stesso. Questo protegge la posizione della tua rete senza fare affidamento su funzionalità del nodo che non sono state implementate.
## Cosa puoi ancora fare oggi

- **Instrada il tuo wallet tramite Tor** con Orbot su dispositivi mobili, come descritto sopra. È l’opzione pratica per la maggior parte delle persone e nasconde il tuo IP al server lightwalletd con cui comunica il tuo wallet
- **Usa Tor Browser** per gli esploratori di blocchi, i forum e qualsiasi altra attività in cui preferisci non essere associato a un indirizzo
- **Ricorda cosa Tor non nasconde.** Anonimizza la posizione della tua rete, non la tua attività on-chain. Inviare da un indirizzo trasparente resta un’azione pubblica, e il passaggio di valore tra pool schermati continua a rendere pubblico l’importo. Consulta [Pool schermati](/using-zcash/shielded-pools) per sapere cosa resta visibile

## Pagine correlate

- [VPN e DVPN](/privacy-tools/vpn-and-dvpn): alternative alle VPN e confronto
- [Browser web](/privacy-tools/web-browsers): come rafforzare la sicurezza del browser per la privacy di tutti i giorni
- [Arti](/privacy-tools/arti-tor): il client del progetto Tor Pro Rust
- [Messaggistica sicura](/privacy-tools/secure-messengers): strumenti di comunicazione privata
- [Cosa può vedere un block explorer](/zcash-tech/what-a-block-explorer-can-see): cosa protegge e cosa non protegge la privacy a livello di rete
- [Pool schermati](/using-zcash/shielded-pools): cosa resta visibile on-chain anche con l’anonimato a livello di rete