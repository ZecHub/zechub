<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>


# Transazioni

ZEC è un asset digitale ampiamente utilizzato per i pagamenti, con solide funzionalità di privacy che lo rendono adatto a diverse transazioni, come pagare gli amici, fare acquisti o donare. Per massimizzare privacy e sicurezza, è essenziale capire come funzionano i diversi tipi di transazioni all'interno di Zcash.

## In breve

- Zcash supporta due tipi di transazione: **schermate**, che mantengono privati i dettagli, e **trasparenti**, che li registrano pubblicamente.
- Gli indirizzi schermati iniziano con `u` o `z`. Gli indirizzi trasparenti iniziano con `t` e funzionano in modo simile a un indirizzo Bitcoin.
- La scelta spetta a te per ogni pagamento. La privacy è un'opzione che Zcash ti offre, non un'impostazione decisa da qualcun altro.
- Il prelievo da un exchange è il momento più comune in cui si perde privacy. Se l'exchange supporta solo prelievi trasparenti, schermi i fondi tu stesso una volta ricevuti.
- Le commissioni seguono [ZIP 317](https://zips.z.cash/zip-0317) e aumentano con le dimensioni della transazione. I portafogli che inviano ancora la vecchia commissione fissa possono subire ritardi nelle transazioni.
- La maggior parte delle transazioni di Zcash ha un'altezza di scadenza inferiore a [ZIP 203](https://zips.z.cash/zip-0203). Se una transazione scade prima di essere minata, non può essere confermata dopo tale altezza e potrebbe essere necessario inviarla di nuovo.

## Quattro tipi di pagamento

Ogni Zcash payment rientra in uno di quattro tipi. Ciò che può vedere chiunque osservi la chain dipende dal tipo che invii.

| Tipo | Percorso | Visibile on-chain |
| --- | --- | --- |
| Schermata | Da schermato a schermato | Nulla sul mittente, sul destinatario o sull'importo |
| Schermatura | Da trasparente a schermato | Mittente e importo |
| Deschermatura | Da schermato a trasparente | Destinatario e importo |
| Trasparente | Da trasparente a trasparente | Mittente, destinatario e importo |

L'importo è visibile ogni volta che i fondi passano tra il lato trasparente e quello schermato, perché la rete deve contabilizzare il valore che entra o esce dalla pool schermata. I memo esistono solo nei pagamenti che raggiungono un indirizzo schermato e sono crittografati.

## Transazioni schermate

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash spiegate: transazioni schermate di Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Una transazione schermata sposta ZEC tra indirizzi schermati. Gli indirizzi schermati iniziano con `u` (unificato) o `z` (Sapling). Quando invii transazioni schermate, tu e le persone con cui effettui transazioni potete mantenere un livello di privacy impossibile sulle reti di pagamento pubbliche per impostazione predefinita.

Inviare una transazione schermata è più semplice se usi un portafoglio che supporta le pool schermate che intendi utilizzare. Prima di affidarti a un portafoglio per la privacy, controlla che supporti l'invio schermato, la ricezione schermata e la pool che intendi utilizzare. Quando prelevi ZEC da un exchange, verifica se l'exchange supporta prelievi schermati o trasparenti. Se supporta solo prelievi trasparenti, sposta i fondi in un portafoglio che supporta le transazioni schermate una volta ricevuti.

Usare transazioni schermate per inviare e ricevere fondi è il modo migliore per preservare la privacy e ridurre il rischio di divulgare dati sui pagamenti.

## Transazioni trasparenti

Le transazioni trasparenti funzionano in modo simile alle transazioni Bitcoin. I dettagli della transazione sono visibili pubblicamente sulla blockchain, compresi gli indirizzi trasparenti e gli importi trasparenti. Le transazioni trasparenti vanno evitate quando la privacy è una priorità.

Gli indirizzi trasparenti sono comunque utili in alcune situazioni, soprattutto quando un exchange o un servizio non supporta indirizzi schermati. Se ricevi ZEC a un indirizzo trasparente, valuta di schermarlo prima di effettuare pagamenti successivi.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Scopri i portafogli schermati di Zcash!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Un modo semplice per immaginarlo

Una transazione trasparente è una cartolina. Il postino la consegna, ma chiunque la maneggi durante il tragitto può leggere il messaggio, vedere chi l'ha inviata e chi la riceve.

Una transazione schermata è una busta sigillata. Il servizio postale conferma comunque che una vera lettera, con un vero francobollo, è passata dal sistema, e nessuno può falsificarla o inviare la stessa lettera due volte. Il contenuto della busta resta tra mittente e destinatario.

L'aspetto importante è che Zcash ti permette di scegliere quale inviare, pagamento per pagamento.

## Inviare un pagamento schermato

Le schermate esatte variano da un portafoglio all'altro, ma i passaggi sono gli stessi:

1. **Controlla che il portafoglio sia sincronizzato** e aggiornato.
2. **Incolla o scansiona l'indirizzo del destinatario.** Un indirizzo unificato o schermato mantiene privato il pagamento. Un indirizzo trasparente rende il pagamento una deschermatura.
3. **Inserisci l'importo** e, se vuoi, un memo crittografato.
4. **Controlla la commissione.** La sceglie il portafoglio.
5. **Invia**, poi controlla lo stato fino alla conferma della transazione.

Per il primo pagamento, invia un piccolo importo e verifica che sia arrivato prima di inviarne altri.

## Commissioni di Zcash

Lascia che sia il tuo portafoglio a calcolare la commissione di rete e controllala prima di inviare. Le commissioni si pagano in ZEC: **1 ZEC = 100,000,000 zatoshi**. La commissione in dollari statunitensi dipende anche dal tasso di cambio di ZEC.

### Perché due pagamenti possono avere commissioni diverse

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcola la commissione convenzionale in base alle **azioni logiche**, anziché come percentuale dell'importo inviato:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Le azioni logiche misurano le componenti della transazione. Per esempio, una transazione composta solo da Orchard usa il numero di azioni Orchard; una transazione composta solo da Sapling usa il maggiore tra il numero di spese e quello degli output. I contributi delle diverse pool vengono sommati. Le componenti trasparenti usano un calcolo basato sulle dimensioni. Consulta ZIP 317 per la formula completa, inclusi Ironwood e i Sprout legacy.

Spendere molte note ricevute di piccolo importo o utilizzare diverse pool può quindi costare più di un pagamento più semplice dello stesso valore. Il solo numero di destinatari non basta per calcolare la commissione: contano anche il resto e il padding.

Questi esempi partono da un conteggio delle azioni logiche già calcolato:

| Azioni logiche | A 5,000 zatoshi per azione | A 1,000 zatoshi per azione |
| --- | --- | --- |
| 2 | 10,000 zatoshi / 0.0001 ZEC | 2,000 zatoshi / 0.00002 ZEC |
| 3 | 15,000 zatoshi / 0.00015 ZEC | 3,000 zatoshi / 0.00003 ZEC |
| 10 | 50,000 zatoshi / 0.0005 ZEC | 10,000 zatoshi / 0.0001 ZEC |

### Quale commissione marginale si applica

**Verificato il 19 novembre 2026:** su Mainnet, la revisione 2 di ZIP 317 ([ZIP 2009](https://zips.z.cash/zip-2009)) si applica a partire dal blocco **3,590,000**, minato il 19 novembre 2026. La commissione marginale è ora di **1,000 zatoshi** per azione logica, quindi una transazione minima paga 2,000 zatoshi (0.00002 ZEC) invece di 10,000 (0.0001 ZEC). Su Testnet si applica dal blocco 4,465,026, l'altezza NU7 di Testnet.

Per i portafogli, conta l'altezza del blocco in cui si prevede che la transazione venga minata; i nodi usano l'altezza del blocco successivo. I nodi hanno distribuito per primi la nuova policy di relay, come richiesto da ZIP 2009: la mempool di Zebra accetta 1,000 zatoshi per azione da [v6.4.0](https://github.com/ZcashFoundation/zebra/releases/tag/v6.4.0) e, da [v7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0), il suo RPC `getstandardfee` indica 1,000 quando il blocco successivo raggiunge l'altezza 3,590,000. [v7.2.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.2.0) (1 dicembre 2026) abbassa ulteriormente il limite minimo della mempool di Zebra, a 400 zatoshi per azione logica e almeno 800 per transazione, ma il suo `getstandardfee` continua a raccomandare 1,000, quindi i portafogli dovrebbero continuare a pagare 1,000. Il `getstandardfee` di Zakura raccomanda almeno 1,000 da [v1.8.4](https://github.com/zakura-core/zakura/releases/tag/v1.8.4). lightwalletd [v0.6.1](https://github.com/zcash/lightwalletd/releases/tag/v0.6.1) trasmette ai portafogli leggeri il valore del backend tramite una nuova chiamata `GetStandardFee`.

I portafogli cambiano secondo i propri programmi di rilascio. [Zkool 6.37.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.37.0) segue ZIP 2009, con una possibilità di modifica nelle impostazioni. Un portafoglio che paga ancora 5,000 zatoshi per azione paga più del dovuto, ma le sue transazioni vengono comunque inoltrate. Finché tutti i portafogli non saranno passati alla nuova commissione, questa può suggerire quale software è stato usato per creare una transazione; quindi aggiorna il portafoglio invece di impostare la commissione manualmente.

### Se la stima sembra errata

Controlla che il portafoglio sia aggiornato e sincronizzato. Confronta separatamente la commissione di rete con il costo di prelievo del servizio mittente: il preventivo del servizio non è la formula di ZIP 317. Per un pagamento in sospeso, segui i [passaggi per la risoluzione dei problemi qui sotto](#troubleshooting-stuck-transactions) prima di inviarlo di nuovo.

ZIP 317 è una policy per il portafoglio e per il nodo, non una regola di consenso che impone esattamente questa commissione. Pagare la commissione convenzionale migliora la compatibilità con il relay, ma non garantisce un tempo di conferma.

## Risolvere i problemi delle transazioni bloccate

Una transazione di Zcash non è definitiva solo perché appare nel portafoglio. Diventa definitiva per l'uso ordinario dopo essere stata minata in un blocco e aver ricevuto un numero sufficiente di conferme per la tua situazione. Exchange e servizi possono richiedere più conferme di quelle mostrate per impostazione predefinita dal portafoglio.

La scadenza è un'**altezza del blocco**, non un conto alla rovescia fisso. Per un pagamento ordinario con un'altezza di scadenza diversa da zero, tale altezza è l'ultimo blocco in cui può essere minato. Per esempio, un pagamento che scade all'altezza 3539 può essere incluso nel blocco 3539; il blocco 3540 è troppo tardi. Un'altezza di scadenza pari a 0 significa che un pagamento ordinario non scade. Consulta [ZIP 203](https://zips.z.cash/zip-0203).

Le scadenze predefinite non sono universali. ZIP 203 ha specificato 40 blocchi dopo Blossom, circa 50 minuti con un intervallo target di 75 secondi. Dal momento che NU7 è stato attivato il 6 novembre 2026 (blocco 3,543,405), l'intervallo target è di 25 secondi e ZIP 218 raccomanda un valore predefinito di 120 blocchi, che corrisponde ancora a circa 50 minuti ([ZIP 218](https://zips.z.cash/zip-0218)). Le impostazioni e le implementazioni dei portafogli possono variare e gli intervalli effettivi tra i blocchi variano. Controlla l'altezza di scadenza della transazione specifica invece di calcolare quando inviarla di nuovo.

La scadenza non annulla un pagamento già minato e non crea una transazione di rimborso. Se la transazione originale è scaduta senza essere minata, non è mai stata regolata on-chain. Potrebbe essere necessario sincronizzare il portafoglio prima che mostri di nuovo i fondi associati come spendibili.

Prima di inviare di nuovo, segui questo albero decisionale:

1. **Il portafoglio mostra un ID della transazione?**
   - Se no, il portafoglio potrebbe non aver ancora creato o trasmesso la transazione. Controlla lo stato della sincronizzazione, la connessione a Internet, la versione del portafoglio e gli eventuali messaggi di errore.
   - Se sì, copia l'ID della transazione e continua.
2. **La transazione è confermata in un blocco?**
   - Se sì, attendi il numero di conferme richiesto dal portafoglio, dall'exchange, dal commerciante o dal servizio.
   - Se no, continua.
3. **La transazione non minata ha superato la sua altezza di scadenza diversa da zero?**
   - Se no, non inviare ancora manualmente lo stesso pagamento. La transazione originale potrebbe ancora essere confermata.
   - Se sì, lascia che il portafoglio si sincronizzi e verifica che la transazione originale non sia stata minata a quell'altezza o prima. Poi, se necessario, segui le indicazioni del portafoglio per creare una transazione sostitutiva.
4. **La transazione appare su un server o block explorer ma non su un altro?**
   - Consideralo un problema di visibilità della rete, non una prova che la transazione sia fallita. I diversi nodi possono avere viste diverse della mempool.
   - Attendi, sincronizza di nuovo il portafoglio o passa a un altro server fidato, se il portafoglio lo supporta.
5. **La transazione è scomparsa dopo essere apparsa come confermata?**
   - Una breve riorganizzazione della chain può rimuovere temporaneamente una transazione dalla chain migliore.
   - Attendi altri blocchi. Se la transazione ricompare, continua ad attendere le conferme. Se non ricompare e in seguito scade, crea una nuova transazione.
6. **Il portafoglio ti chiede di inviare di nuovo la transazione?**
   - Segui le indicazioni aggiornate del portafoglio solo dopo aver verificato che la transazione precedente sia scaduta, fallita o non più valida.
   - Se hai dubbi, chiedi assistenza prima di inviarla di nuovo.

## In sospeso, scadute, eliminate e riorganizzate

- **In sospeso** significa che la transazione è stata creata o trasmessa, ma non è ancora stata minata in un blocco.
- **Scaduta** significa che l'altezza di scadenza della transazione è stata superata. Secondo ZIP 203, una transazione con un'altezza di scadenza non può essere minata dopo tale altezza.
- **Eliminata** significa che uno o più nodi non conservano più la transazione nella propria mempool. Può accadere per la scadenza, commissioni basse, policy della mempool, riavvii o differenze nel relay.
- **Riorganizzata** significa che un blocco che conteneva la transazione non fa più parte della chain migliore. La transazione potrebbe essere minata di nuovo in seguito oppure tornare in sospeso, se è ancora valida.

## Quando non inviare di nuovo

Non inviare subito di nuovo solo perché una transazione è in sospeso, è lenta o non compare in un block explorer. Inviarla di nuovo troppo presto può creare confusione e, a seconda di come il portafoglio crea il nuovo pagamento, rischi di pagare due volte.

Attendi o chiedi assistenza prima quando:

- La transazione ha un ID e non è scaduta.
- Un server la mostra mentre un altro no.
- È stata minata di recente, ma ha perso conferme dopo una possibile riorganizzazione.
- Il servizio ricevente non ha ancora finito di conteggiare le conferme.
- Il portafoglio si sta ancora sincronizzando.

Di solito è più sicuro inviare di nuovo solo dopo che il portafoglio contrassegna chiaramente la transazione come scaduta o fallita, oppure dopo che l'assistenza conferma che la transazione originale non può essere confermata.

## Controlli che tutelano la privacy

Puoi controllare lo stato di base della transazione senza esporre più informazioni del necessario:

- Controlla che il portafoglio sia completamente sincronizzato.
- Controlla che l'app del portafoglio sia aggiornata.
- Controlla che la transazione abbia un ID.
- Controlla se la transazione è confermata, in sospeso, scaduta o fallita.
- Se il portafoglio la mostra, controlla l'altezza attuale del blocco e confrontala con l'altezza di scadenza della transazione.
- Per le transazioni trasparenti, un block explorer può mostrare la transazione pubblica, gli indirizzi, gli importi e le conferme.
- Per le transazioni schermate, un block explorer può mostrare che esiste una transazione, ma non può mostrare il mittente, il destinatario, l'importo o i dettagli del memo schermati.

## Cosa non condividere pubblicamente

Non pubblicare mai questi dati in chat pubbliche, sui social media o in un issue tracker:

- Frase mnemonica o frase di recupero
- Chiavi di spesa, chiave privata o backup del portafoglio
- Full Viewing Key
- Screenshot che mostrano saldi, indirizzi completi, memo, codici QR o dettagli dell'account dell'exchange
- Documenti d'identità personali o registrazioni del recupero dell'account

Un ID della transazione è pubblico sulla chain, ma può comunque collegare la tua richiesta di assistenza alla tua identità. Se la privacy è importante, condividilo solo tramite un canale di assistenza fidato.

## Di quali informazioni ha bisogno l'assistenza

Quando chiedi aiuto all'assistenza di un portafoglio, di un exchange o di un servizio, condividi solo le informazioni strettamente necessarie:

- Nome del portafoglio o del servizio
- Versione dell'app e sistema operativo
- Se la transazione è schermata, trasparente o tra indirizzi schermati e trasparenti
- ID della transazione, se ti senti a tuo agio a condividerlo
- Ora approssimativa dell'invio
- Se il portafoglio è completamente sincronizzato
- Stato attuale mostrato dal portafoglio
- Messaggio di errore esatto, dopo aver rimosso i dati privati
- Screenshot con saldi, indirizzi, memo e dettagli dell'account nascosti

L'assistenza non ha bisogno della tua frase mnemonica, delle chiavi di spesa, della chiave privata o della Full Viewing Key.

## Errori comuni

- **Supporre che qualsiasi portafoglio che supporta ZEC possa inviarlo in modo privato.** Diversi portafogli multi-coin supportano solo il lato trasparente di Zcash. Controlla le pool supportate dal portafoglio prima di affidarti a esso per la privacy. La pagina [Portafogli](https://zechub.wiki/using-zcash/wallets) lo specifica per ciascuna opzione.
- **Prelevare verso un indirizzo trasparente e lasciare lì i fondi.** Il prelievo stesso è pubblico, e ogni movimento successivo da quell'indirizzo resta pubblico. Scherma i fondi una volta ricevuti.
- **Considerare la privacy come qualcosa da attivare una volta sola.** Ogni transazione è una scelta a sé. Inviare in modo schermato oggi non annulla un pagamento trasparente che hai fatto la settimana scorsa.
- **Riutilizzare un indirizzo trasparente per tutto.** Poiché l'attività trasparente è visibile in modo permanente, un singolo indirizzo riutilizzato collega gradualmente pagamenti che non avevano motivo di essere associati.
- **Inviare con una commissione predefinita non aggiornata.** I portafogli che non hanno adottato ZIP 317 possono ancora inviare la vecchia commissione fissa, lasciando la transazione in attesa di conferma.
- **Inviare di nuovo prima della scadenza.** Una transazione in sospeso può ancora essere confermata finché non scade. Controlla lo stato della scadenza prima di creare un altro pagamento.

## Nota

Ricorda che il modo più sicuro per usare ZEC è ricorrere a transazioni schermate ogni volta che mittente, destinatario, portafoglio e servizio le supportano. Alcuni portafogli ed exchange supportano [indirizzi unificati](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), che possono combinare diversi tipi di receiver Zcash in un unico indirizzo.

## Risorse

- [ZIP 203: scadenza delle transazioni](https://zips.z.cash/zip-0203)
- [ZIP 317: meccanismo proporzionale delle commissioni di trasferimento](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Pagine correlate

- [Portafogli](/using-zcash/wallets) - quali portafogli supportano l'invio schermato e quali sono solo trasparenti
- [Informazioni sui pagamenti](/zcash-tech/payment-disclosures) - come un mittente può dimostrare alcuni dettagli selezionati di un pagamento schermato
- [Pool schermate](/using-zcash/shielded-pools) - Sapling e Orchard, le pool in cui si trovano i tuoi fondi schermati
- [Memo](/using-zcash/memos) - messaggi crittografati che possono accompagnare una transazione schermata
- [Indirizzi trasparenti per gli exchange](/using-zcash/transparent-exchange-addresses) - indirizzi TEX e perché gli exchange li usano
- [Exchange custodial](/using-zcash/custodial-exchanges) - quali exchange supportano i prelievi schermati

## Convertitore da ZEC a ZAT
