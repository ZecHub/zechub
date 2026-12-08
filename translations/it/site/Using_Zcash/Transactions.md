<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Transazioni

ZEC è un asset digitale ampiamente utilizzato per i pagamenti, con solide funzionalità di privacy che lo rendono adatto a diverse transazioni, come pagare gli amici, fare acquisti o effettuare donazioni. Per massimizzare privacy e sicurezza, è essenziale capire come funzionano i diversi tipi di transazione all’interno di Zcash.

## In breve

- Zcash supporta due tipi di transazione: **schermate**, che mantengono privati i dettagli, e **trasparenti**, che li registrano pubblicamente.
- Gli indirizzi schermati iniziano con `u` o `z`. Gli indirizzi trasparenti iniziano con `t` e funzionano in modo molto simile a un indirizzo Bitcoin.
- A ogni pagamento, la scelta spetta a te. La privacy è un’opzione che Zcash ti offre, non un’impostazione che qualcun altro decide per te.
- I prelievi da un exchange sono il caso più comune in cui si perde privacy. Se l’exchange supporta solo prelievi trasparenti, schermare i fondi spetta a te una volta ricevuti.
- Le commissioni seguono [ZIP 317](https://zips.z.cash/zip-0317) e aumentano con le dimensioni della transazione. Le transazioni inviate da wallet che usano ancora la vecchia commissione fissa possono subire ritardi.
- La maggior parte delle transazioni di Zcash ha un’altezza di scadenza inferiore a [ZIP 203](https://zips.z.cash/zip-0203). Se una transazione scade prima di essere minata, non può essere confermata dopo tale altezza di scadenza e potrebbe essere necessario inviarla di nuovo.

## Quattro tipi di pagamento

Ogni Zcash payment rientra in uno di quattro tipi. Ciò che è visibile a chiunque osservi la blockchain dipende dal tipo di transazione che invii.

| Tipo | Percorso | Visibile sulla blockchain |
| --- | --- | --- |
| Schermata | Da schermato a schermato | Nulla su mittente, destinatario o importo |
| Schermatura | Da trasparente a schermato | Mittente e importo |
| Deschermatura | Da schermato a trasparente | Destinatario e importo |
| Trasparente | Da trasparente a trasparente | Mittente, destinatario e importo |

L’importo è visibile ogni volta che i fondi passano tra il lato trasparente e quello schermato, perché la rete deve contabilizzare il valore che entra o esce dal pool schermato. I memo esistono solo nei pagamenti che raggiungono un indirizzo schermato e sono crittografati.

## Transazioni schermate

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Una transazione schermata trasferisce ZEC tra indirizzi schermati. Gli indirizzi schermati iniziano con `u` (unified) o `z` (Sapling). Quando invii transazioni schermate, tu e le persone con cui effettui transazioni potete mantenere un livello di privacy impossibile sulle reti di pagamento pubbliche per impostazione predefinita.

Inviare una transazione schermata è più semplice se usi un wallet che supporta i pool schermati che intendi utilizzare. Prima di affidarti a un wallet per la privacy, verifica che supporti l’invio schermato, la ricezione schermata e il pool che intendi utilizzare. Quando prelevi ZEC da un exchange, verifica se l’exchange supporta prelievi schermati o trasparenti. Se supporta solo prelievi trasparenti, trasferisci i fondi in un wallet che supporta i pool schermati una volta ricevuti.

Usare transazioni schermate per inviare e ricevere fondi è il modo migliore per preservare la privacy e ridurre il rischio di divulgare dati di pagamento.
## Transazioni trasparenti

Le transazioni trasparenti funzionano in modo simile alle transazioni Bitcoin. I dettagli delle transazioni sono visibili pubblicamente sulla blockchain, compresi gli indirizzi trasparenti e i valori trasparenti. È consigliabile evitare le transazioni trasparenti quando la privacy è una priorità.

Gli indirizzi trasparenti sono comunque utili in alcune situazioni, soprattutto quando un exchange o un servizio non supporta gli indirizzi schermati. Se ricevi ZEC a un indirizzo trasparente, valuta di schermarlo prima di effettuare pagamenti successivi.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Un modo semplice per immaginarlo

Una transazione trasparente è come una cartolina. Il postino la consegna, ma chiunque la maneggi durante il tragitto può leggere il messaggio, vedere chi l'ha inviata e vedere chi la riceve.

Una transazione schermata è come una busta sigillata. Il servizio postale conferma comunque che una vera lettera, affrancata con un vero francobollo, è passata attraverso il sistema, e nessuno può falsificarla o inviare due volte la stessa lettera. Il contenuto della busta rimane privato tra mittente e destinatario.

L'aspetto importante è che Zcash ti permette di decidere quale inviare, pagamento per pagamento.

## Invio di un pagamento schermato

Le schermate esatte variano a seconda del wallet, ma i passaggi sono gli stessi:

1. **Verifica che il tuo wallet sia sincronizzato** e aggiornato.
2. **Incolla o scansiona l'indirizzo del destinatario.** Un indirizzo unificato o schermato mantiene privato il pagamento. Un indirizzo trasparente lo rende un pagamento di deschermatura.
3. **Inserisci l'importo** e, se vuoi, un memo crittografato.
4. **Controlla la commissione.** Il wallet la calcola per te.
5. **Invia**, poi controlla lo stato finché la transazione non viene confermata.

Per il primo pagamento, invia un piccolo importo e verifica che sia arrivato prima di inviarne altro.

## Commissioni di Zcash

Lascia che sia il tuo wallet a calcolare la commissione di rete e controllala prima dell'invio. Le commissioni si pagano in ZEC: **1 ZEC = 100,000,000 zatoshi**. Una commissione espressa in dollari statunitensi dipende anche dal tasso di cambio di ZEC.

### Perché due pagamenti possono avere commissioni diverse

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcola la commissione convenzionale in base alle **azioni logiche**, anziché come percentuale dell'importo inviato:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Le azioni logiche misurano i componenti della transazione. Per esempio, una transazione composta solo da Orchard usa il numero di azioni Orchard; una transazione composta solo da Sapling usa il valore maggiore tra il numero di spese e quello di output. I contributi dei diversi pool si sommano. I componenti trasparenti vengono calcolati in base alle dimensioni. Consulta ZIP 317 per la formula completa, che include Ironwood e i Sprout legacy.

Di conseguenza, spendere molte piccole note ricevute o usare più pool può costare più di un pagamento più semplice dello stesso valore. Il solo numero di destinatari non basta per calcolare la commissione: contano anche il resto e il padding.

Questi esempi partono da un numero di azioni logiche già calcolato:

| Azioni logiche | A 5,000 zatoshi per azione | A 1,000 zatoshi per azione |
| --- | --- | --- |
| 2 | 10,000 zatoshi / 0.0001 ZEC | 2,000 zatoshi / 0.00002 ZEC |
| 3 | 15,000 zatoshi / 0.00015 ZEC | 3,000 zatoshi / 0.00003 ZEC |
| 10 | 50,000 zatoshi / 0.0005 ZEC | 10,000 zatoshi / 0.0001 ZEC |

### Quale commissione marginale si applica

**Verificato l'11 novembre 2026:** ZIP 317 elenca la revisione 2 e [ZIP 2009](https://zips.z.cash/zip-2009) come proposte. Prima della revisione 2, la commissione marginale è di 5,000 zatoshi. La revisione 2 ne specifica 1,000, fissando un minimo di 2,000 zatoshi invece di 10,000.

La proposta specifica l'altezza **3,590,000** per Mainnet, prevista intorno al 19 novembre 2026, e l'altezza **4,465,026** per Testnet. Una stima basata sul calendario non è la condizione di attivazione. Per i wallet, l'altezza pertinente è quella del blocco in cui si prevede che la transazione venga minata; i nodi usano l'altezza del blocco successivo. Ricontrolla le specifiche collegate e le indicazioni sulla versione del tuo wallet man mano che procede la distribuzione.

Non forzare manualmente la commissione più bassa solo perché una proposta o una versione software la menziona. ZIP 2009 richiede che i nodi distribuiscano la nuova policy di relay prima che i wallet adottino la commissione; i nodi che usano i parametri precedenti possono rifiutarsi di inoltrare la transazione con commissione più bassa. Anche Testnet e Mainnet hanno altezze di attivazione diverse.

### Se la stima sembra errata

Verifica che il tuo wallet sia aggiornato e sincronizzato. Confronta separatamente la sua commissione di rete con l'addebito per il prelievo applicato dal servizio di invio: il preventivo del servizio non è la formula di ZIP 317. Per un pagamento in sospeso, usa [passaggi per la risoluzione dei problemi riportati di seguito](#troubleshooting-stuck-transactions) prima di inviarlo di nuovo.

ZIP 317 è una policy per wallet e nodi, non una regola di consenso che impone questa commissione esatta. Pagare la commissione convenzionale migliora la compatibilità con il relay, ma non garantisce un tempo di conferma.
## Risoluzione dei problemi relativi alle transazioni bloccate

Una transazione Zcash non è definitiva solo perché appare nel tuo portafoglio. Diventa definitiva per l’uso normale dopo essere stata inclusa in un blocco e aver ricevuto un numero sufficiente di conferme per la tua situazione. Gli exchange e i servizi possono richiedere più conferme di quelle mostrate per impostazione predefinita da un portafoglio.

La scadenza è un’**altezza del blocco**, non un conto alla rovescia fisso. Per un pagamento ordinario con un’altezza di scadenza diversa da zero, tale altezza è l’ultimo blocco in cui può essere incluso. Per esempio, un pagamento che scade all’altezza 3539 può essere incluso nel blocco 3539; il blocco 3540 è troppo tardi. Un’altezza di scadenza pari a 0 significa che un pagamento ordinario non ha scadenza. Vedi [ZIP 203](https://zips.z.cash/zip-0203).

Le impostazioni predefinite non sono scadenze universali. ZIP 203 specificava 40 blocchi dopo Blossom, circa 50 minuti con un intervallo obiettivo di 75 secondi. Da quando NU7 è stato attivato il 6 novembre 2026 (blocco 3,543,405), l’intervallo obiettivo è di 25 secondi e ZIP 218 raccomanda un valore predefinito di 120 blocchi, che corrisponde comunque a circa 50 minuti ([ZIP 218](https://zips.z.cash/zip-0218)). Le impostazioni dei portafogli e le implementazioni possono variare, e gli intervalli effettivi tra i blocchi sono variabili. Controlla l’altezza di scadenza della transazione specifica invece di basarti sui tempi per inviarla nuovamente.

La scadenza non annulla un pagamento già incluso in un blocco e non crea una transazione di rimborso. Se la transazione originale è scaduta senza essere stata inclusa in un blocco, non è mai stata regolata on-chain. Potrebbe essere necessario che il portafoglio si sincronizzi prima di mostrare nuovamente i fondi associati come spendibili.

Prima di inviare nuovamente, segui questo albero decisionale:

1. **Il tuo portafoglio mostra un ID transazione?**
   - Se no, il portafoglio potrebbe non aver ancora creato o trasmesso la transazione. Controlla lo stato di sincronizzazione, la connessione a Internet, la versione del portafoglio e gli eventuali messaggi di errore del portafoglio.
   - Se sì, copia l’ID transazione e continua.
2. **La transazione è confermata in un blocco?**
   - Se sì, attendi il numero di conferme richiesto dal tuo portafoglio, exchange, commerciante o servizio.
   - Se no, continua.
3. **La transazione non inclusa in un blocco ha superato la sua altezza di scadenza diversa da zero?**
   - Se no, non inviare ancora manualmente lo stesso pagamento. La transazione originale potrebbe essere ancora confermata.
   - Se sì, lascia che il portafoglio si sincronizzi e verifica che la transazione originale non sia stata inclusa in un blocco a quell’altezza o prima. Poi segui le indicazioni del portafoglio per creare una sostituzione, se necessario.
4. **La transazione appare su un server o explorer ma non su un altro?**
   - Consideralo un problema di visibilità sulla rete, non una prova che la transazione non sia riuscita. Nodi diversi possono avere visualizzazioni diverse della mempool.
   - Attendi, sincronizza nuovamente il portafoglio o passa a un altro server affidabile, se il portafoglio lo consente.
5. **La transazione è scomparsa dopo essere apparsa come confermata?**
   - Una breve riorganizzazione della chain può rimuovere temporaneamente una transazione dalla chain migliore.
   - Attendi altri blocchi. Se la transazione ricompare, continua ad attendere le conferme. Se non ricompare e in seguito scade, crea una nuova transazione.
6. **Il portafoglio ti chiede di inviare nuovamente la transazione?**
   - Segui le indicazioni attuali del portafoglio solo dopo aver verificato che la transazione precedente sia scaduta, non sia riuscita o non sia più valida.
   - Se hai dubbi, chiedi assistenza prima di inviare di nuovo.
## In sospeso, scadute, eliminate e rimosse da una riorganizzazione

- **In sospeso** significa che la transazione è stata creata o trasmessa, ma non è ancora stata inclusa in un blocco.
- **Scaduta** significa che l’altezza di scadenza della transazione è stata superata. In base a ZIP 203, una transazione con un’altezza di scadenza non può essere inclusa in un blocco dopo tale altezza.
- **Eliminata** significa che uno o più nodi non conservano più la transazione nella propria mempool. Può accadere per scadenza, commissioni basse, criteri della mempool, comportamento al riavvio o differenze di inoltro.
- **Rimossa da una riorganizzazione** significa che un blocco che in precedenza conteneva la transazione non fa più parte della catena migliore. La transazione potrebbe essere inclusa di nuovo in un blocco in seguito oppure tornare in sospeso, se è ancora valida.

## Quando non reinviare

Non reinviare immediatamente solo perché una transazione è in sospeso, lenta o assente da un explorer. Reinviarla troppo presto può creare confusione e, a seconda di come il wallet crea il nuovo pagamento, potrebbe comportare il rischio di pagare due volte.

Attendi o chiedi prima assistenza quando:

- La transazione ha un ID transazione e non è scaduta.
- Un server la mostra, mentre un altro no.
- È stata inclusa di recente in un blocco, ma ha perso conferme dopo una possibile riorganizzazione.
- Il servizio ricevente non ha ancora terminato il conteggio delle conferme.
- Il wallet è ancora in fase di sincronizzazione.

Di solito è più sicuro reinviare solo dopo che il wallet indica chiaramente che la transazione è scaduta o non è riuscita, oppure dopo che l’assistenza ha confermato che la transazione originale non può essere confermata.

## Verifiche che tutelano la privacy

Puoi verificare lo stato di base della transazione senza esporre più informazioni del necessario:

- Verifica che il wallet sia completamente sincronizzato.
- Verifica che l’app del wallet sia aggiornata.
- Verifica che la transazione abbia un ID transazione.
- Verifica se la transazione è confermata, in sospeso, scaduta o non riuscita.
- Verifica l’altezza del blocco attuale e confrontala con l’altezza di scadenza della transazione, se il wallet la mostra.
- Per le transazioni trasparenti, un explorer dei blocchi può mostrare la transazione pubblica, gli indirizzi, gli importi e le conferme.
- Per le transazioni schermate, un explorer dei blocchi può mostrare che esiste una transazione, ma non può mostrare i dettagli del mittente schermato, del destinatario, dell’importo o del memo.
## Cosa non condividere pubblicamente

Non pubblicare mai questi dati nelle chat pubbliche, sui social media o in un tracker dei problemi:

- Frase seed o frase di recupero
- Chiave di spesa, chiave privata o backup del portafoglio
- Full Viewing Key
- Screenshot che mostrano saldi, indirizzi completi, memo, codici QR o dettagli dell'account sull'exchange
- Documenti di identità o registri di recupero dell'account

Un ID transazione è pubblico sulla blockchain, ma può comunque collegare la tua richiesta di assistenza alla tua identità. Se la privacy è importante, condividilo solo tramite un canale di assistenza fidato.

## Di cosa hanno bisogno i team di assistenza

Quando chiedi aiuto all'assistenza di un portafoglio, di un exchange o di un servizio, condividi solo le informazioni strettamente necessarie:

- Nome del portafoglio o del servizio
- Versione dell'app e sistema operativo
- Se la transazione è schermata, trasparente o tra indirizzi schermati e trasparenti
- ID transazione, se ti senti a tuo agio a condividerlo
- Ora approssimativa dell'invio
- Se il portafoglio è completamente sincronizzato
- Stato attuale mostrato dal portafoglio
- Messaggio di errore esatto, rimuovendo i dati privati
- Screenshot con saldi, indirizzi, memo e dettagli dell'account nascosti

I team di assistenza non hanno bisogno della tua frase seed, chiave di spesa, chiave privata o chiave di visualizzazione completa.

## Errori comuni

- **Supporre che qualsiasi portafoglio che supporta ZEC possa inviarlo in modo privato.** Alcuni portafogli multi-coin supportano solo il lato trasparente di Zcash. Verifica i pool supportati dal portafoglio prima di affidarti a esso per la privacy. La pagina [Portafogli](https://zechub.wiki/using-zcash/wallets) elenca questa informazione per ciascuna opzione.
- **Prelevare verso un indirizzo trasparente e lasciare lì i fondi.** Il prelievo stesso è pubblico e anche ogni movimento successivo da quell'indirizzo rimane pubblico. Scherma i fondi non appena arrivano.
- **Considerare la privacy come qualcosa da attivare una volta sola.** Ogni transazione è una scelta separata. Inviare fondi in modo schermato oggi non annulla un pagamento trasparente effettuato la settimana scorsa.
- **Riutilizzare un indirizzo trasparente per tutto.** Poiché l'attività trasparente è visibile in modo permanente, un singolo indirizzo riutilizzato finisce per collegare pagamenti che non avevano motivo di essere associati.
- **Inviare con una commissione predefinita obsoleta.** I portafogli che non hanno adottato ZIP 317 potrebbero ancora inviare la vecchia commissione fissa, lasciando una transazione in attesa di conferma.
- **Inviare di nuovo prima della scadenza.** Una transazione in sospeso può ancora essere confermata fino alla scadenza. Controlla lo stato della scadenza prima di creare un altro pagamento.
## Nota

Tieni presente che il modo più sicuro di usare ZEC è utilizzare transazioni schermate ogni volta che il mittente, il destinatario, il wallet e il servizio le supportano tutti. Alcuni wallet ed exchange supportano [indirizzi unificati](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), che possono combinare più tipi di destinatari Zcash in un unico indirizzo.

## Risorse

- [ZIP 203: Scadenza delle transazioni](https://zips.z.cash/zip-0203)
- [ZIP 317: Meccanismo proporzionale delle commissioni di trasferimento](https://zips.z.cash/zip-0317)
- [ZIP di Zcash](https://zips.z.cash/)

## Pagine correlate

- [Portafogli](/using-zcash/wallets) - quali wallet supportano l’invio schermato e quali supportano solo transazioni trasparenti
- [Divulgazioni dei pagamenti](/zcash-tech/payment-disclosures) - come un mittente può dimostrare dettagli selezionati di un pagamento schermato
- [Pool schermati](/using-zcash/shielded-pools) - Sapling e Orchard, i pool in cui si trovano i tuoi fondi schermati
- [Memo](/using-zcash/memos) - messaggi cifrati che possono accompagnare una transazione schermata
- [Indirizzi degli exchange trasparenti](/using-zcash/transparent-exchange-addresses) - indirizzi TEX e perché gli exchange li usano
- [Exchange con custodia](/using-zcash/custodial-exchanges) - quali exchange supportano i prelievi schermati

## Convertitore da ZEC a ZAT