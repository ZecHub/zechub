<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Processori Zcash Payment

Otto modi per accettare ZEC come esercente, a confronto. Ognuno è stato verificato sul sito e sull'API del provider il **29 luglio 2026**. Il supporto per le privacy coin cambia spesso, quindi controlla il sito del provider prima di integrarlo.

## Quale scegliere

Per avere il massimo della privacy e del controllo, usa **BTCPay Server**, un **CipherPay** che ospiti tu oppure **Zcash Payment Service**, se puoi aggiungere un po' di codice al tuo sito. Tutti e tre sono schermati, open source e non custodiscono fondi per te.

Per accettare pagamenti in un negozio anziché online, usa **Flexa**.

Per un gateway ospitato che accetta pagamenti trasparenti, usa **NOWPayments**. **Plisio** ha sospeso i pagamenti (vedi l'avviso datato nella relativa scheda qui sotto), quindi per ora non sceglierlo.

Un'avvertenza da tenere presente: un processore che supporta solo pagamenti trasparenti pubblica ogni importo e indirizzo sulla blockchain. Inoltre, con qualsiasi processore hosted non-custodial (senza custodia di terzi) consegni le tue chiavi di visualizzazione, così l'azienda può vedere i tuoi pagamenti, anche se non può spenderli. L'unico modo per evitarlo è ospitare il servizio tu.

**Avviso sul servizio ZGo, 29 luglio 2026.** Il backend di ZGo su api.zgo.cash ha restituito HTTP 503 su ogni endpoint durante la verifica di questa pagina. Il progetto non è abbandonato e il suo maintainer è stato attivo nella community questo mese, ma verifica che il servizio sia in funzione prima di farci affidamento.

## Confronto delle opzioni

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Come leggere le schede

- **Custodia** indica se il processore custodisce il tuo ZEC. Non-custodial significa che va in un portafoglio che controlli tu.
- **ZEC schermato** indica se puoi ricevere pagamenti nella pool schermata. Solo trasparente significa che importi e indirizzi sono pubblici sulla blockchain.
- **Hosting autonomo** indica se puoi eseguire il software tu, senza un'azienda in mezzo.
- La **commissione per l'esercente** esclude le commissioni di rete di Zcash, che qualcuno paga in ogni caso.

Se un provider non pubblica un dato, la scheda riporta "non dichiarato" o "non documentato" anziché fare supposizioni. Non significa che il dato sia pari a "no".

## [CipherPay](https://www.cipherpay.app)

*Accetta Zcash in pochi minuti, non-custodial, nessun dato dell'acquirente, nessun intermediario.*

Fornisci a CipherPay una chiave di visualizzazione di sola lettura, così i pagamenti arrivano direttamente al tuo portafoglio e il servizio non custodisce mai fondi. Usa un indirizzo nuovo per ogni fattura.

Solo Orchard. Non supporta Sapling né gli indirizzi trasparenti, anche se il README del repository menziona Sapling.

Costa l'1% per pagamento, ma è completamente gratuito se lo esegui tu. È interamente open source, come binario Rust con SQLite o come immagine Docker. Non è richiesto il KYC e gli acquirenti non hanno bisogno di un account.

Le integrazioni includono Shopify, WooCommerce, un'API REST, una pagina di pagamento hosted, link di pagamento e QR per i pagamenti di persona.

Ci sono due aspetti da valutare. È stato lanciato a febbraio 2026 e non ha audit di sicurezza pubblici. Inoltre, nel piano hosted l'operatore detiene le tue chiavi di visualizzazione, quindi può vedere i tuoi pagamenti. Ospitandolo tu eviti questo problema. Anche i pagamenti schermati sono definitivi: per un rimborso, l'acquirente deve fornirti un indirizzo.

**Ultima verifica:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server è un processore di pagamento in criptovalute open source che ospiti tu.*

L'opzione più solida per la custodia. Il backend del portafoglio è di sola lettura e non contiene seed né chiavi segrete, quindi neppure un server compromesso può spendere i tuoi fondi.

Solo pagamenti schermati, con supporto per Sapling, Orchard e gli indirizzi unificati. Non c'è un'opzione di ripiego trasparente, quindi non farci affidamento.

Per installarlo ti serve il fork btcpay-zcash di Docker sul branch feat/zec, oltre a una chiave di visualizzazione esportata da un portafoglio come Zkool o Zingo. Per impostazione predefinita si collega a un lightwalletd remoto, oppure puoi eseguire tu Zebra e lightwalletd.

Da tenere presente: il plugin usa un unico portafoglio Zcash per tutti i negozi su una stessa istanza, quindi non eseguirlo su un server condiviso. È in corso lo sviluppo dei portafogli per singolo negozio.

Il software non ha commissioni. Paghi le commissioni di rete di Zcash e i costi di hosting.

**Ultima verifica:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un processore Zcash payment gratuito che puoi ospitare tu per gli esercenti online, eseguito come container Docker o integrato come crate Rust.*

Un processore gratuito e open source (MIT) creato da Andrew Arnott, che lo usa già per pagamenti reali nella sua app.

Custodisce solo una chiave di visualizzazione in entrata (una UIVK). Può vedere l'arrivo dei pagamenti, ma non può spenderli, quindi neppure un server compromesso può trasferire i tuoi fondi. La chiave resta sul tuo server, quindi nessuna azienda vede i tuoi pagamenti.

Ogni checkout riceve un indirizzo unificato nuovo con i receiver Sapling e Orchard, senza receiver trasparente. I pagamenti arrivano direttamente al tuo portafoglio.

Non ci sono commissioni, account né limiti di utilizzo. Paghi le commissioni di rete di Zcash e i costi di hosting.

Puoi solo ospitarlo tu: come container Docker oppure come crate Rust all'interno di un'app che già esegui. Legge la chain da un server lightwalletd che scegli tu, quindi non ti serve un full node.

Per configurarlo serve del codice, non un plugin. Al checkout, il tuo sito chiede al servizio un indirizzo di pagamento e un codice QR; il servizio comunica al tuo sito l'arrivo del denaro tramite webhook firmati. È disponibile un client npm per i backend JavaScript e TypeScript, oltre a un [negozio demo](https://github.com/nerdcash/zcash-payment-demo-store) open source da cui prendere spunto. Non esiste un plugin per Shopify né per WooCommerce, quindi devi poter modificare il codice del tuo sito oppure rivolgerti a uno sviluppatore che possa farlo.

Aspetti da valutare. È un progetto recente: il repository è stato avviato a giugno 2026, il client npm è alla versione 0.1, non ci sono ancora release contrassegnate e non è stato pubblicato alcun audit di sicurezza. La sua API non dispone di un sistema di login, quindi tienila su una rete privata e non esporla mai a internet. Inoltre, come per ogni pagamento schermato, per un rimborso l'acquirente deve fornirti un indirizzo.

**Ultima verifica:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo è una piattaforma di pagamento elettronico che trasferisce i fondi direttamente dal tuo cliente a te, senza intermediari.*

Un registratore di cassa che esegui nel browser: un laptop, un tablet o un telefono diventa la cassa. È disponibile anche un plugin WooCommerce e un'API REST. È stato creato da Vergara Technologies e finanziato da Zcash Community Grants, anche per il passaggio da zcashd a Zebra.

I fondi passano direttamente dal cliente al tuo portafoglio, senza intermediari.

Supporta pagamenti schermati con Sapling e Orchard tramite indirizzi unificati e segue ZIP 321. Nessuna fonte aggiornata indica il supporto per gli indirizzi trasparenti, quindi questa pagina non afferma più che siano supportati.

Non puoi davvero ospitarlo tu. ZGo gestisce l'infrastruttura Zcash per te e non pubblica una guida alla distribuzione. Il codice sorgente è disponibile sul server Git del maintainer, anche se la copia di GitLab che si trova di solito è un mirror del 2022 non aggiornato.

Inoltre, non è gratuito. ZGo vende sessioni prepagate e richiede una sessione Pro per WooCommerce, ma al momento la pagina dei prezzi non è raggiungibile, quindi qui non indichiamo alcuna cifra.

**Ultima verifica:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa è una rete di pagamento che consente ai clienti di spendere asset digitali, tra cui Zcash, nei negozi fisici usando un portafoglio in autocustodia.*

Flexa non è un gateway di pagamento, quindi non è uno scambio con le altre opzioni qui elencate. Il cliente apre un portafoglio con supporto per Flexa, come Zodl, mostra un codice monouso e il negozio lo scansiona. Non c'è una fattura ZEC né un plugin e-commerce.

Il cliente mantiene i propri fondi fino al momento del pagamento. Tu, come esercente, non ricevi mai ZEC. Flexa ti paga nella valuta che scegli, quindi si occupa della parte relativa alle criptovalute.

L'annuncio di Flexa descrive l'integrazione con Zcash come un modo per pagare con ZEC schermato. Non è pubblicato da nessuna parte il tipo di indirizzo a cui riceve Flexa.

La commissione è dell'1% per pagamento, con conversione e custodia incluse senza costi aggiuntivi.

È disponibile negli Stati Uniti e, da luglio 2026, in 37 paesi e territori SEPA. Non è specificato se sia possibile spendere ZEC in particolare in Europa.

**Ultima verifica:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments è un gateway di pagamento in criptovalute che consente agli esercenti di accettare facilmente Zcash payments e donazioni.*

Non supporta i pagamenti schermati. La documentazione indica di impostare un indirizzo trasparente per Zcash, ed è l'unica moneta che ZEC evidenzia in questo modo. Ogni pagamento che ricevi è pubblico sulla blockchain.

È non-custodial per impostazione predefinita. Le FAQ dicono che non custodisce fondi né detiene chiavi private. È disponibile un saldo custodial (con custodia di terzi), quindi controlla le impostazioni del tuo account se vuoi esserne certo.

Le commissioni sono dello 0,5% per un pagamento diretto oppure dell'1% per pagamenti multivaluta, a tasso fisso o con "commissione a carico dell'utente", oltre alle commissioni di rete.

È disponibile in tutto il mondo, salvo dove la legge lo vieta. Non ti serve il KYC per iniziare ad accettare criptovalute, ma solo per prelevare valuta fiat.

**Ultima verifica:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio è un gateway di pagamento in criptovalute che ha dichiarato di supportare Zcash. L'elaborazione dei pagamenti è attualmente sospesa; vedi l'avviso datato qui sopra.*

> **Pagamenti sospesi — verifica del 12 novembre 2026.** La Plisio[pagina iniziale](https://plisio.net/) di Plisio dice che i pagamenti in entrata e in uscita sono temporaneamente sospesi mentre sono in corso i lavori di ripristino. Controlla con il provider prima di inviare fondi. La pagina specifica per Zcash restituisce attualmente 404; questo non dimostra che ZEC sia stata rimossa. I dettagli qui sotto su commissioni, custodia e supporto degli indirizzi sono stati verificati l'ultima volta il 29 luglio 2026 e non sono stati ricontrollati.

Consideralo custodial (con custodia di terzi). Il materiale promozionale di Plisio lo definisce non-custodial, ma le pagine di assistenza descrivono saldi custoditi sulla piattaforma, cold storage e una procedura di prelievo. Non è stato possibile confermare che sia non-custodial.

Plisio non specifica mai quali tipi di indirizzo Zcash usa, quindi considera gli indirizzi trasparenti finché qualcuno non conferma il contrario.

Il portafoglio è gratuito, il gateway e l'API costano lo 0,5% e il servizio White Label costa l'1,5%. White Label è una versione rimarchiata del servizio hosted, non un servizio che ospiti tu.

Non ti serve il KYC per ricevere pagamenti e non è pubblicato alcun elenco di paesi soggetti a restrizioni.

**Ultima verifica:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay è una piattaforma di pagamento in criptovalute che supporta Zcash payments.*

Binance rifiuta ZEC inviati da indirizzi schermati. È proprio per questo che sono stati creati gli indirizzi TEX.

È interamente custodial. I pagamenti si spostano off-chain tra i portafogli Binance Pay e ti serve un account Binance verificato.

I trasferimenti da portafoglio a portafoglio sono gratuiti; i pagamenti agli esercenti costano lo 0,8%, con un massimo di 5 USD, mentre gli esercenti Mini Program pagano l'1%.

Prima di farci affidamento, controlla che sia disponibile dove ti trovi. Binance Pay non è disponibile in alcuni paesi e settori; dal 2023 ZEC non è più disponibile per gli utenti in Francia, Spagna, Italia e Polonia, e il servizio nello SEE ha subito interruzioni per effetto di MiCA.

**Ultima verifica:** 2026-07-29

## Non accettano più ZEC

Entrambi erano elencati qui in precedenza. Gli elenchi aggiornati delle valute di ciascun provider sono stati controllati il 29 luglio 2026 e Zcash non compare più in nessuno dei due.

**CoinPayments** non include ZEC nell'elenco delle monete v2, nell'elenco legacy né nell'API delle valute aggiornate; inoltre, il suo articolo su Zcash ora reindirizza alla pagina iniziale.

**CoinGate** non include ZEC nella pagina delle valute supportate né nell'API pubblica. Non è stato annunciato alcun delisting, quindi non se ne conoscono il motivo e la data.

Se uno dei due riprenderà a supportare Zcash, aggiungilo di nuovo con una nuova data di verifica.

## Mantenere accurata questa pagina

Il supporto per le privacy coin cambia spesso, quindi questa pagina è accurata solo fino all'ultima verifica. Quando la controlli:

1. Controlla l'elenco delle valute o l'API del provider. Gli elenchi di terze parti non erano aggiornati per nessuno dei due processori rimossi qui sopra.
2. Controlla quali tipi di indirizzo Zcash sono supportati. "Supporta Zcash" di solito significa che sono supportati solo gli indirizzi trasparenti.
3. Aggiorna la data di verifica nella tabella e nella sezione del provider.
