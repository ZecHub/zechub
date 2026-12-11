<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>


# Transazioni

ZEC è un asset digitale ampiamente usato per i pagamenti, con solide funzionalità di privacy che lo rendono adatto a varie transazioni, come pagare gli amici, fare acquisti o donare. Per massimizzare privacy e sicurezza, è essenziale capire come funzionano i diversi tipi di transazione all'interno di Zcash.

## In breve

- Zcash supporta due tipi di transazione: **schermate**, che mantengono privati i dettagli, e **trasparenti**, che li registrano pubblicamente.
- Gli indirizzi schermati iniziano con `u` o `z`. Gli indirizzi trasparenti iniziano con `t` e funzionano in modo simile a un indirizzo Bitcoin.
- La scelta è tua per ogni pagamento. La privacy è un'opzione che Zcash ti offre, non un'impostazione decisa da qualcun altro.
- Prelevare da un exchange è il caso più comune in cui si perde privacy. Se l'exchange supporta solo prelievi trasparenti, schermali tu una volta ricevuti.
- Le commissioni seguono [ZIP 317](https://zips.z.cash/zip-0317) e aumentano con la dimensione della transazione. I portafogli che inviano ancora la vecchia commissione fissa possono subire ritardi nelle transazioni.
- La maggior parte delle transazioni di Zcash ha un'altezza di scadenza inferiore a [ZIP 203](https://zips.z.cash/zip-0203). Se una transazione scade prima di essere sottoposta a mining, non può essere confermata dopo quell'altezza e potrebbe dover essere inviata di nuovo.

## Quattro tipi di pagamento

Ogni Zcash payment rientra in uno di quattro tipi. Ciò che chiunque osservi la chain può vedere dipende dal tipo che invii.

| Tipo | Percorso | Visibile on-chain |
| --- | --- | --- |
| Schermata | Da schermata a schermata | Nulla sul mittente, sul destinatario o sull'importo |
| Schermatura | Da trasparente a schermata | Mittente e importo |
| Desechermatura | Da schermata a trasparente | Destinatario e importo |
| Trasparente | Da trasparente a trasparente | Mittente, destinatario e importo |

L'importo è visibile ogni volta che i fondi passano tra il lato trasparente e quello schermato, perché la rete deve contabilizzare il valore che entra o esce dalla pool schermata. I memo esistono solo nei pagamenti che raggiungono un indirizzo schermato e sono crittografati.

## Transazioni schermate

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash spiegate: transazioni schermate Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Una transazione schermata trasferisce ZEC tra indirizzi schermati. Gli indirizzi schermati iniziano con `u` (unificato) o `z` (Sapling). Quando invii transazioni schermate, tu e le persone con cui fai transazioni potete mantenere un livello di privacy impossibile sulle reti di pagamento pubbliche per impostazione predefinita.

Inviare una transazione schermata è più semplice se usi un portafoglio che supporta le pool schermate che intendi usare. Prima di affidarti a un portafoglio per la privacy, verifica che supporti l'invio schermato, la ricezione schermata e la pool che intendi usare. Quando prelevi ZEC da un exchange, verifica se supporta prelievi schermati o trasparenti. Se supporta solo prelievi trasparenti, trasferisci i fondi in un portafoglio che supporta le transazioni schermate dopo averli ricevuti.

Usare transazioni schermate per inviare e ricevere fondi è il modo migliore per preservare la privacy e ridurre il rischio di divulgare dati di pagamento.

## Transazioni trasparenti

Le transazioni trasparenti funzionano in modo simile alle transazioni Bitcoin. I dettagli della transazione sono visibili pubblicamente sulla blockchain, compresi gli indirizzi trasparenti e gli importi trasparenti. Le transazioni trasparenti andrebbero evitate quando la privacy è una priorità.

Gli indirizzi trasparenti sono comunque utili in alcune situazioni, soprattutto quando un exchange o un servizio non supporta gli indirizzi schermati. Se ricevi ZEC a un indirizzo trasparente, valuta di schermarlo prima di effettuare pagamenti successivi.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Impara a usare i portafogli schermati Zcash!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Un modo semplice per immaginarlo

Una transazione trasparente è una cartolina. Il postino la consegna, ma chiunque la maneggi lungo il percorso può leggere il messaggio, vedere chi l'ha inviata e chi la riceve.

Una transazione schermata è una busta sigillata. Il servizio postale conferma comunque che una lettera vera, affrancata correttamente, è passata dal sistema, e nessuno può falsificarla o inviare la stessa lettera due volte. Il contenuto della busta resta tra mittente e destinatario.

La cosa importante è che Zcash ti lascia decidere quale inviare, pagamento per pagamento.

## Inviare un pagamento schermato

Le schermate esatte variano da un portafoglio all'altro, ma i passaggi sono gli stessi:

1. **Verifica che il tuo portafoglio sia sincronizzato** e aggiornato.
2. **Incolla o scansiona l'indirizzo del destinatario.** Un indirizzo unificato o schermato mantiene privato il pagamento. Un indirizzo trasparente rende il pagamento una deschermatura.
3. **Inserisci l'importo** e, se vuoi, un memo crittografato.
4. **Controlla la commissione.** Il portafoglio la sceglie per te.
5. **Invia**, poi controlla lo stato finché la transazione non viene confermata.

Per il primo pagamento, invia un piccolo importo e verifica che sia arrivato prima di inviarne altro.

## Commissioni di Zcash

Lascia che sia il tuo portafoglio a calcolare la commissione di rete e controllala prima dell'invio. Le commissioni si pagano in ZEC: **1 ZEC = 100.000.000 zatoshi**. Il valore della commissione in dollari USA dipende anche dal tasso di cambio di ZEC.

### Perché due pagamenti possono avere commissioni diverse

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) calcola la commissione convenzionale in base alle **azioni logiche**, anziché come percentuale dell'importo inviato:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Le azioni logiche misurano i componenti della transazione. Per esempio, una transazione composta solo da Orchard usa il numero delle sue azioni Orchard; una transazione composta solo da Sapling usa il maggiore tra il numero di spese e di output. I contributi delle diverse pool vengono sommati. I componenti trasparenti usano un calcolo basato sulla dimensione. Consulta ZIP 317 per la formula completa, inclusi Ironwood e i Sprout legacy.

Spendere molte note ricevute di piccolo valore o usare più pool può quindi costare di più di un pagamento più semplice dello stesso valore. Il solo numero di destinatari non basta per calcolare la commissione: contano anche il resto e il padding.

Questi esempi partono da un conteggio di azioni logiche già calcolato:

| Azioni logiche | A 5.000 zatoshi per azione | A 1.000 zatoshi per azione |
| --- | --- | --- |
| 2 | 10.000 zatoshi / 0,0001 ZEC | 2.000 zatoshi / 0,00002 ZEC |
| 3 | 15.000 zatoshi / 0,00015 ZEC | 3.000 zatoshi / 0,00003 ZEC |
| 10 | 50.000 zatoshi / 0,0005 ZEC | 10.000 zatoshi / 0,0001 ZEC |

### Quale commissione marginale si applica

**Verificato l'11 novembre 2026:** ZIP 317 elenca la revisione 2 e [ZIP 2009](https://zips.z.cash/zip-2009) come proposte. Prima della revisione 2, la commissione marginale è di 5.000 zatoshi. La revisione 2 ne specifica 1.000, portando il minimo a 2.000 zatoshi invece di 10.000.

La proposta specifica l'altezza **3.590.000** per Mainnet, prevista intorno al 19 novembre 2026, e l'altezza **4.465.026** per Testnet. Una stima di calendario non è la condizione di attivazione. Per i portafogli, l'altezza rilevante è quella del blocco in cui si prevede che la transazione venga sottoposta a mining; i nodi usano l'altezza del blocco successivo. Ricontrolla le specifiche collegate e le indicazioni sulla versione del tuo portafoglio man mano che la distribuzione procede.

Non forzare manualmente la commissione più bassa solo perché una proposta o una versione software la menziona. ZIP 2009 richiede che i nodi distribuiscano la nuova relay policy prima che i portafogli adottino la commissione: i nodi che usano i vecchi parametri possono rifiutarsi di inoltrare la transazione con commissione più bassa. Testnet e Mainnet hanno inoltre altezze di attivazione diverse.

### Se la stima sembra sbagliata

Verifica che il tuo portafoglio sia aggiornato e sincronizzato. Confronta separatamente la sua commissione di rete con il costo di prelievo del servizio di invio: il preventivo del servizio non è la formula di ZIP 317. Per un pagamento in sospeso, segui i [passaggi di risoluzione dei problemi qui sotto](#troubleshooting-stuck-transactions) prima di inviarlo di nuovo.

ZIP 317 è una policy per portafogli e nodi, non una regola di consenso che impone questa commissione esatta. Pagare la commissione convenzionale migliora la compatibilità di inoltro, ma non garantisce un tempo di conferma.

## Risolvere i problemi delle transazioni bloccate

Una transazione Zcash non è definitiva solo perché appare nel tuo portafoglio. Diventa definitiva per l'uso ordinario dopo essere stata inclusa in un blocco e aver ricevuto un numero di conferme sufficiente per la tua situazione. Exchange e servizi possono richiedere più conferme di quelle mostrate per impostazione predefinita dal portafoglio.

La scadenza è un'**altezza del blocco**, non un conto alla rovescia fisso. Per un pagamento ordinario con altezza di scadenza diversa da zero, quell'altezza è l'ultimo blocco in cui può essere inclusa. Per esempio, un pagamento che scade all'altezza 3539 può essere incluso nel blocco 3539; il blocco 3540 è troppo tardi. Un'altezza di scadenza pari a 0 significa che un pagamento ordinario non scade. Consulta [ZIP 203](https://zips.z.cash/zip-0203).

I valori predefiniti non sono scadenze universali. ZIP 203 specificava 40 blocchi dopo Blossom, circa 50 minuti con un intervallo obiettivo di 75 secondi. Da quando NU7 è stato attivato il 6 novembre 2026 (blocco 3.543.405), l'intervallo obiettivo è di 25 secondi e ZIP 218 raccomanda un valore predefinito di 120 blocchi, ancora circa 50 minuti ([ZIP 218](https://zips.z.cash/zip-0218)). Le impostazioni e le implementazioni dei portafogli possono variare, e gli intervalli effettivi tra i blocchi sono variabili. Controlla l'altezza di scadenza della transazione specifica invece di calcolare quando inviarla di nuovo.

La scadenza non annulla un pagamento già incluso in un blocco e non crea una transazione di rimborso. Se la transazione originale è scaduta senza essere inclusa in un blocco, non è mai stata regolata on-chain. Il portafoglio potrebbe dover sincronizzarsi prima di mostrare di nuovo come spendibili i fondi associati.

Prima di inviare di nuovo, segui questo albero decisionale:

1. **Il tuo portafoglio mostra un ID della transazione?**
   - Se no, il portafoglio potrebbe non aver ancora creato o trasmesso la transazione. Controlla lo stato di sincronizzazione, la connessione a Internet, la versione del portafoglio e gli eventuali messaggi di errore.
   - Se sì, copia l'ID della transazione e continua.
2. **La transazione è stata confermata in un blocco?**
   - Se sì, attendi il numero di conferme richiesto dal portafoglio, dall'exchange, dall'esercente o dal servizio.
   - Se no, continua.
3. **La transazione non inclusa in un blocco ha superato la sua altezza di scadenza diversa da zero?**
   - Se no, non inviare manualmente di nuovo lo stesso pagamento. La transazione originale potrebbe ancora essere confermata.
   - Se sì, lascia che il portafoglio si sincronizzi e verifica che la transazione originale non sia stata inclusa a quell'altezza o prima. Poi segui le indicazioni del portafoglio per creare una sostituzione, se necessario.
4. **La transazione appare su un server o Block Explorer ma non su un altro?**
   - Consideralo un problema di visibilità della rete, non una prova che la transazione sia fallita. Nodi diversi possono avere viste diverse della mempool.
   - Attendi, sincronizza di nuovo il portafoglio o passa a un altro server fidato, se il portafoglio lo supporta.
5. **La transazione è scomparsa dopo essere apparsa confermata?**
   - Una breve riorganizzazione della chain può rimuovere temporaneamente una transazione dalla chain migliore.
   - Attendi altri blocchi. Se la transazione riappare, continua ad attendere le conferme. Se non riappare e poi scade, crea una nuova transazione.
6. **Il portafoglio ti chiede di inviare di nuovo?**
   - Segui le indicazioni aggiornate del portafoglio solo dopo aver verificato che la transazione precedente sia scaduta, non sia riuscita o non sia più valida.
   - Se hai dubbi, chiedi assistenza prima di inviare di nuovo.

## In sospeso, scadute, eliminate e riorganizzate

- **In sospeso** significa che la transazione è stata creata o trasmessa, ma non è ancora stata inclusa in un blocco.
- **Scaduta** significa che l'altezza di scadenza della transazione è stata superata. In base a ZIP 203, una transazione con un'altezza di scadenza non può essere inclusa in un blocco dopo tale altezza.
- **Eliminata** significa che uno o più nodi non mantengono più la transazione nella propria mempool. Può succedere per via della scadenza, di commissioni basse, della policy della mempool, del comportamento dopo un riavvio o di differenze nell'inoltro.
- **Riorganizzata** significa che un blocco che conteneva la transazione non fa più parte della chain migliore. La transazione potrebbe essere inclusa in un blocco in seguito oppure tornare in sospeso, se è ancora valida.

## Quando non inviare di nuovo

Non inviare subito di nuovo solo perché una transazione è in sospeso, lenta o assente da un Block Explorer. Inviarla di nuovo troppo presto può creare confusione e, a seconda di come il portafoglio crea il nuovo pagamento, potrebbe comportare il rischio di pagare due volte.

Attendi o chiedi assistenza prima se:

- La transazione ha un ID e non è scaduta.
- Un server la mostra, mentre un altro no.
- È stata inclusa di recente in un blocco ma ha perso conferme dopo una possibile riorganizzazione.
- Il servizio di destinazione non ha ancora finito di conteggiare le conferme.
- Il portafoglio è ancora in fase di sincronizzazione.

Di solito è più sicuro inviare di nuovo solo dopo che il portafoglio ha contrassegnato chiaramente la transazione come scaduta o non riuscita, oppure dopo che l'assistenza ha confermato che la transazione originale non può essere confermata.

## Controlli che tutelano la privacy

Puoi controllare lo stato di base della transazione senza esporre più informazioni del necessario:

- Verifica che il portafoglio sia completamente sincronizzato.
- Verifica che l'app del portafoglio sia aggiornata.
- Verifica che la transazione abbia un ID.
- Verifica se la transazione è confermata, in sospeso, scaduta o non riuscita.
- Controlla l'altezza attuale del blocco e confrontala con l'altezza di scadenza della transazione, se il portafoglio la mostra.
- Per le transazioni trasparenti, un Block Explorer può mostrare la transazione pubblica, gli indirizzi, gli importi e le conferme.
- Per le transazioni schermate, un Block Explorer può mostrare che esiste una transazione, ma non può mostrare i dettagli schermati del mittente, del destinatario, dell'importo o del memo.

## Cosa non condividere pubblicamente

Non pubblicare mai queste informazioni in chat pubbliche, sui social media o in un sistema di tracciamento dei problemi:

- Frase mnemonica o frase di recupero
- Chiavi di spesa, chiave privata o backup del portafoglio
- Full Viewing Key
- Screenshot che mostrano saldi, indirizzi completi, memo, codici QR o dettagli dell'account sull'exchange
- Documenti d'identità personali o informazioni per il recupero dell'account

Un ID della transazione è pubblico sulla chain, ma può comunque collegare la tua richiesta di assistenza alla tua identità. Se la privacy è importante, condividilo solo con un canale di assistenza fidato.

## Cosa serve ai team di assistenza

Quando chiedi aiuto all'assistenza di un portafoglio, exchange o servizio, condividi solo le informazioni minime utili:

- Nome del portafoglio o del servizio
- Versione dell'app e sistema operativo
- Se la transazione è schermata, trasparente o avviene tra indirizzi schermati e trasparenti
- ID della transazione, se ti senti a tuo agio a condividerlo
- Ora approssimativa dell'invio
- Se il portafoglio è completamente sincronizzato
- Stato attuale mostrato dal portafoglio
- Messaggio di errore esatto, dopo aver rimosso i dati privati
- Screenshot con saldi, indirizzi, memo e dettagli dell'account nascosti

I team di assistenza non hanno bisogno della tua frase mnemonica, delle chiavi di spesa, della chiave privata o della Full Viewing Key.

## Errori comuni

- **Supporre che qualsiasi portafoglio che elenca ZEC possa inviarli in modo privato.** Molti portafogli multi-coin supportano solo il lato trasparente di Zcash. Controlla le pool supportate dal portafoglio prima di affidarti a esso per la privacy. La pagina [Portafogli](https://zechub.wiki/using-zcash/wallets) elenca queste informazioni per ogni opzione.
- **Prelevare a un indirizzo trasparente e lasciarvi i fondi.** Il prelievo è pubblico e anche ogni movimento successivo da quell'indirizzo rimane pubblico. Scherma i fondi una volta ricevuti.
- **Trattare la privacy come qualcosa da attivare una volta sola.** Ogni transazione è una scelta separata. Inviare in modo schermato oggi non annulla un pagamento trasparente fatto la settimana scorsa.
- **Riutilizzare un indirizzo trasparente per tutto.** Poiché l'attività trasparente è visibile per sempre, un singolo indirizzo riutilizzato collega gradualmente pagamenti che non avevano motivo di essere associati.
- **Inviare con una commissione predefinita obsoleta.** I portafogli che non hanno adottato ZIP 317 potrebbero ancora inviare la vecchia commissione fissa, lasciando la transazione in attesa di conferma.
- **Inviare di nuovo prima della scadenza.** Una transazione in sospeso può ancora essere confermata finché non scade. Controlla lo stato della scadenza prima di creare un altro pagamento.

## Nota

Tieni presente che il modo più sicuro di usare ZEC è effettuare transazioni schermate ogni volta che mittente, destinatario, portafoglio e servizio le supportano. Alcuni portafogli ed exchange supportano [indirizzi unificati](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20ecosystem%20of%20Zcash.), che possono combinare più tipi di ricevitore Zcash in un unico indirizzo.

## Risorse

- [ZIP 203: scadenza delle transazioni](https://zips.z.cash/zip-0203)
- [ZIP 317: meccanismo di commissione di trasferimento proporzionale](https://zips.z.cash/zip-0317)
- [Zcash ZIP](https://zips.z.cash/)

## Pagine correlate

- [Portafogli](/using-zcash/wallets) - quali portafogli supportano l'invio schermato e quali sono solo trasparenti
- [Informative sui pagamenti](/zcash-tech/payment-disclosures) - come un mittente può dimostrare dettagli selezionati di un singolo pagamento schermato
- [Pool schermate](/using-zcash/shielded-pools) - Sapling e Orchard, le pool in cui si trovano i tuoi fondi schermati
- [Memo](/using-zcash/memos) - messaggi crittografati che possono accompagnare una transazione schermata
- [Indirizzi trasparenti degli exchange](/using-zcash/transparent-exchange-addresses) - indirizzi TEX e perché gli exchange li usano
- [Exchange custodial](/using-zcash/custodial-exchanges) - quali exchange supportano i prelievi schermati

## Convertitore da ZEC a ZAT
