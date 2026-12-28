<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Nym Anonimato tramite mixnet per Zcash

I pool schermati di Zcash nascondono on-chain gli importi, i mittenti e i destinatari. Non nascondono il percorso di rete tra un wallet e il server lightwallet. La mixnet di Nym aggiunge questa protezione mancante a livello di rete. Secondo l’annuncio di Nym, l’integrazione è attiva nei wallet in produzione (Zingo, Zkool).

> **Fonte:** [Come Nym aggiunge anonimato ai wallet Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 ottobre 2026).

## Cosa viene protetto

Nym suddivide i pacchetti delle transazioni (in genere 7–15 KB di dati di spesa e prove ZK) in pacchetti Sphinx e li instrada attraverso la mixnet. Questo:

- Nasconde l’indirizzo IP del mittente al server lightwallet
- Mescola il traffico con quello degli altri utenti di Nym
- Profornisce circa 17 bit di entropia con le impostazioni predefinite, con un insieme di anonimato dichiarato superiore a 100,000 utenti

I pagamenti e le richieste di prezzo in Zingo v7 seguono questo percorso per impostazione predefinita.

## Cosa non viene protetto

La sincronizzazione della chain, le query dei nullifier, il recupero delle transazioni e il traffico del mempool utilizzano attualmente la normale connessione all’indexer. Anche i metadati a livello di dispositivo o applicazione che non transitano nei pacchetti mescolati non rientrano nell’ambito di Nym.

Se il tuo modello di minaccia richiede di nascondere il traffico di sincronizzazione, combina un wallet con mixnet nativa e NymVPN a livello di sistema. Vedi [Nym VPN](/guides/nym-vpn).

## Wallet

| Wallet | Stato | Note |
| --- | --- | --- |
| Zingo v7 | Attiva, predefinita | `makers run-cli` include `nym-proxy`. La sessione inizia offline; `--online`, `--remember-online` o `--server` concede il consenso. |
| Zkool | Attiva | Integrazione nativa della mixnet. |
| Altri | Tramite NymVPN | Instrada il wallet attraverso la modalità Mixnet a livello di sistema. |

I dettagli di configurazione per il percorso a livello di wallet sono in [Instradare il traffico del portafoglio Zcash attraverso la mixnet Nym](/guides/nym-mixnet-wallet-setup).

## Compromessi in termini di velocità

| Percorso | Ritardo relativo | Mescolamento | Nota |
| --- | --- | --- | --- |
| Clearnet | 1× | Nessuno | Baseline |
| Tor | ~3.7× | Nessuno (flussi FIFO) | Un avversario globale può comunque correlare il traffico |
| Mixnet Nym | ~12.5× (~3.4 s per broadcast) | Sì | La più lenta, ma offre la protezione più forte |

La crescita della base di utenti condivisa di Nym aumenta l’anonimato in modo più efficace rispetto all’aggiunta di ulteriore ritardo.

## Buone pratiche a livello applicativo: nym-swizzle-zcash

La protezione a livello di rete non basta. Anche con una mixnet o una VPN perfetta, un server lightwallet può comunque collegare le sessioni osservando i pattern a livello applicativo:

- Concatenazione dei punti di ripresa: i client riprendono la sincronizzazione esattamente da `previous end + 1`, quindi il server può concatenare le sessioni basandosi solo sull’altezza del blocco.
- Sincronizzazione prima dell’invio: i wallet si sincronizzano subito prima di trasmettere, consentendo al server di attribuire una transazione alla sessione di sincronizzazione precedente.

Il crate [6](https://nym.com/docs/developers/swizzle/zcash) implementa una policy di buone pratiche specifica per Zcash che affronta entrambi i problemi. Riunisce le primitive generali di `nym-swizzle` in una policy consapevole della chain per i client light.

### Intervalli di sincronizzazione quantizzati

Le richieste vengono estese a una griglia comune all’intera rete, con celle della durata di un giorno. L’inizio viene arrotondato per difetto e la fine per eccesso. Gli intervalli sono deterministici, ascendenti e disgiunti. I controlli delle riorganizzazioni restano all’interno dell’intervallo esteso, così da non rivelare il punto esatto di ripresa. L’anonimato deriva dalle collisioni (molti wallet che generano gli stessi limiti), non dal rumore.

### Broadcast disaccoppiati

L’invio delle transazioni viene ritardato secondo una distribuzione esponenziale (media di 144 blocchi ≈ 3 ore, limite massimo di 576 blocchi ≈ 12 ore), in linea con la pianificazione dei trasferimenti di ZIP 318. I ritardi superano la durata tipica dei processi, quindi le pianificazioni vengono salvate. La transazione viene costruita solo al momento dell’invio, usando una testa aggiornata. La sincronizzazione e il broadcast dovrebbero usare server diversi.

Il crate espone i trait `BlockSource` e `TxBroadcaster`, compila per `wasm32-unknown-unknown` e non ha uno stack di rete proprio. Consulta [Documentazione Nym](https://nym.com/docs/developers/swizzle/zcash) per l’API completa e gli esempi.

## Fonti

- [Come Nym aggiunge anonimato ai wallet Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 ottobre 2026
- [nym-swizzle-zcash: Policy di igiene per i client leggeri di Zcash](https://nym.com/docs/developers/swizzle/zcash) — Documentazione di Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Instrada il traffico del portafoglio Zcash attraverso la mixnet Nym](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub