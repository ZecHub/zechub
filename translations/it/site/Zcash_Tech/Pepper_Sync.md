<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Sync è il motore di sincronizzazione del wallet Zingo, realizzato da Zingo Labs e pubblicato come crate pepper-sync Rust. Trova i tuoi fondi e le tue transazioni schermati scansionando i blocchi, ma non legge la blockchain dall’inizio alla fine. Scansiona in ordine di priorità, così ciò che serve per spendere viene gestito per primo.

<FaqGlance items='[{"label":"Scanning","text":"Non-linear: block ranges carry a priority, highest first"},{"label":"Spend before sync","text":"Yes, for notes that have already been scanned"},{"label":"Pause and resume","text":"Yes. Sync can be paused, resumed or stopped"},{"label":"Crate","text":"pepper-sync on docs.rs, MIT license","href":"https://docs.rs/pepper-sync"}]' />

> **In breve:** Pepper Sync scansiona per primi i blocchi più importanti, ti permette di spendere le note che ha già trovato e può essere messo in pausa e ripreso. La documentazione del crate non fornisce dati sulla velocità, e nemmeno questa pagina. Ultima verifica: novembre 2026.

## Come funziona

Un wallet deve controllare ogni blocco per individuare pagamenti ai propri indirizzi. Pepper Sync esegue questa operazione in sei passaggi, descritti nella documentazione del crate:

1. **Imposta gli intervalli.** Il wallet tiene traccia di intervalli di blocchi. Inizia con un intervallo dall’ultima altezza più uno fino all’altezza della blockchain, quindi divide e unisce gli intervalli man mano che procede.
2. **Controlla le riorganizzazioni.** Il motore verifica nuovamente i primi 10 blocchi successivi all’ultima altezza scansionata. Se la continuità viene meno, controlla i blocchi precedenti e rimuove i dati del wallet che non sono più sulla blockchain.
3. **Sceglie in base alla priorità.** Gli intervalli sono classificati come punta della catena, verifica, nota trovata, storico, scansionato. Viene sempre scansionato per primo l’intervallo con la priorità più alta.
4. **Recupera e decifra.** Un loader trasmette i blocchi compatti in batch entro un budget di output, mantenendo costante l’uso della memoria. I thread di lavoro tentano di decifrare le note e creano transazioni in parallelo.
5. **Scansiona per shard.** I dati dei sottoalberi forniti dal server inizializzano gli alberi delle note del wallet. La scansione è organizzata per shard, così gli output decifrati possono diventare spendibili prima.
6. **Rileva le spese.** Le mappe di nullifier e outpoint rivelano quando le tue note vengono spese. Quando ne viene individuata una, i blocchi circostanti passano alla priorità «nota trovata».

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Simplified flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Mostra il flusso dettagliato</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Detailed flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Una sincronizzazione lineare più datata è come leggere un lungo libro dalla prima pagina prima di poter dire qualcosa al riguardo. Pepper Sync tiene traccia delle pagine già lette, legge per prime le parti che determinano cosa puoi spendere e ti permette di agire su quelle prima di arrivare all’ultima pagina.

## Impostazioni

- **Livello di prestazioni.** Basso, Medium, Alto o Massimo. Determina quanti output vengono caricati alla volta e quanto può crescere la mappa dei nullifier. Con i livelli Basso e Medium, la mappa contiene solo la punta della catena.
- **Individuazione degli indirizzi trasparenti.** Un limite di gap e gli ambiti degli indirizzi (esterno, interno e di rimborso o effimero) determinano fin dove il motore cerca gli indirizzi trasparenti.

## Privacy

Il tentativo di decifrare avviene sul tuo dispositivo, quindi le tue chiavi restano con te. La sincronizzazione comunica comunque con un server di light wallet, che può vedere il tuo indirizzo IP e gli orari della tua attività, anche se non può leggere gli importi schermati o i memo. [Nodi lightwallet](/zcash-tech/lightwallet-nodes) spiega questo aspetto e come ridurre il rischio.

## Domande frequenti

<FaqItem q="Can I spend before the sync finishes?">

Sì, per le note già scansionate. I fondi negli intervalli ancora in attesa di scansione non sono ancora disponibili.

</FaqItem>

<FaqItem q="What happens if I close the app or lose my connection?">

Sync non ricomincia da capo. Il motore può essere messo in pausa e ripreso, e il wallet tiene traccia degli intervalli di blocchi che ha scansionato.

</FaqItem>

<FaqItem q="How long does the first sync take?">

Dipende dal dispositivo, dalla connessione, dal server e dall’età del wallet. La documentazione del crate non fornisce dati sulla velocità di elaborazione e questa pagina non contiene benchmark, quindi non c’è un dato da citare.

</FaqItem>

<FaqItem q="Is Pepper Sync a wallet?">

No. È il motore integrato in Zingo. Installi Zingo e Pepper Sync viene eseguito in background.

</FaqItem>

<FaqItem q="Does faster scanning change what the server can see?">

No. Pepper Sync cambia l’ordine in cui vengono scansionati i blocchi, non ciò che il server apprende sulla tua connessione.

</FaqItem>

## Per iniziare

1. Scarica Zingo dai canali ufficiali [Zingo Labs](https://github.com/zingolabs).
2. Crea un wallet o ripristinane uno dalla frase seed. Zingo Labs ha un [Video di Zingo 2.0](https://www.youtube.com/watch?v=FREwMzf_LlM).
3. Lascia completare la prima sincronizzazione. Puoi seguirne l’avanzamento nell’app, come in questo [Post di Zingo Labs](https://x.com/ZingoLabs/status/1961871338441724191).
4. Invia e ricevi ZEC schermati una volta che le tue note sono state scansionate.

## Pagine correlate

- [Sincronizzazione del portafoglio Zcash](/zcash-tech/zcash-wallet-syncing): come funziona la sincronizzazione dei wallet nell’ecosistema Zcash
- [Nodi Lightwallet](/zcash-tech/lightwallet-nodes): i server con cui si sincronizza un light wallet come Zingo
- [Zaino](/zcash-tech/zaino): l’indexer sviluppato dal team Zingo
- [Portafogli](/using-zcash/wallets): la directory dei wallet Zcash

## Approfondimenti

- [documentazione del crate pepper-sync](https://docs.rs/pepper-sync)
- [Repository di codice di Zingo Labs](https://github.com/zingolabs)
- [Zingo Labs su X](https://twitter.com/ZingoLabs)
- [Forum della community di Zcash](https://forum.zcashcommunity.com/)