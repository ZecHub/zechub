<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zcash Payment Processori

Otto modi per accettare ZEC come esercente, messi a confronto. Ognuno è stato verificato sul sito e sull'API del provider il **29 luglio 2026**. Il supporto per le privacy coin cambia spesso, quindi controlla il sito del provider prima di integrare il servizio.

## Quale scegliere

Per avere più privacy e controllo, usa **BTCPay Server**, un **CipherPay** self-hosted o **Zcash Payment Service** se puoi aggiungere un po' di codice al tuo sito. Tutti e tre sono schermati, open source e non custodiscono fondi per te.

Per accettare pagamenti in un negozio invece che online, usa **Flexa**.

Per un gateway ospitato, se accetti pagamenti trasparenti, usa **NOWPayments**. **Plisio** ha sospeso i pagamenti (vedi l'avviso datato nella relativa sezione qui sotto), quindi per ora non sceglierlo.

Un'avvertenza da ribadire: un processore che supporta solo pagamenti trasparenti pubblica ogni importo e indirizzo di pagamento sulla blockchain. Inoltre, con qualsiasi processore non-custodial ospitato, gli consegni le tue chiavi di visualizzazione, così l'azienda può vedere i tuoi pagamenti anche se non può spenderli. L'unico modo per evitarlo è ospitarlo autonomamente.

**Avviso sul servizio ZGo, 29 luglio 2026.** Il backend di ZGo su api.zgo.cash ha restituito HTTP 503 su ogni endpoint durante la verifica di questa pagina. Il progetto non è abbandonato e il suo responsabile è stato attivo nella community questo mese, ma controlla che il servizio sia in funzione prima di farci affidamento.

## Confronto delle opzioni

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Come leggere le schede

- **Custodia** indica se il processore detiene il tuo ZEC. Non-custodial significa che viene inviato a un portafoglio che controlli tu.
- **ZEC schermato** indica se puoi ricevere pagamenti nella pool schermata. Solo trasparente significa che importi e indirizzi sono pubblici sulla blockchain.
- **Self-host** indica se puoi eseguire il software autonomamente, senza aziende intermediarie.
- La **commissione per l'esercente** non include le commissioni di rete di Zcash, che qualcuno paga in ogni caso.

Se un provider non pubblica un'informazione, la voce dice "non dichiarato" o "non documentato" invece di fare supposizioni. Non significa che la risposta sia "no".

## [CipherPay](https://www.cipherpay.app)

*Accetta Zcash in pochi minuti, non-custodial, nessun dato dell'acquirente, nessun intermediario.*

Dai a CipherPay una chiave di visualizzazione in sola lettura, così i pagamenti arrivano direttamente al tuo portafoglio e il servizio non detiene mai fondi. Usa un nuovo indirizzo per ogni fattura.

Solo Orchard. Non supporta Sapling né gli indirizzi trasparenti, anche se il README del repository menziona Sapling.

Costa l'1% per pagamento e non costa nulla se lo esegui autonomamente. È interamente open source, come binario Rust con SQLite oppure come immagine Docker. Non è richiesto il KYC e gli acquirenti non hanno bisogno di un account.

Le integrazioni includono Shopify, WooCommerce, un'API REST, il checkout ospitato, i link di pagamento e i QR per i pagamenti di persona.

Ci sono due aspetti da valutare. È stato lanciato a febbraio 2026 e non ha audit di sicurezza pubblici. Inoltre, nel piano ospitato, l'operatore detiene le tue chiavi di visualizzazione e può vedere i tuoi pagamenti. L'hosting autonomo elimina questo problema. Anche i pagamenti schermati sono definitivi, quindi per un rimborso l'acquirente deve fornirti un indirizzo.

**Ultima verifica:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server è un processore di pagamento in criptovalute open source e self-hosted.*

È l'opzione migliore per quanto riguarda la custodia. Il backend del portafoglio è in sola lettura e non detiene seed o chiavi segrete, quindi anche un server compromesso non può spendere i tuoi fondi.

Supporta solo pagamenti schermati, tramite Sapling, Orchard e indirizzi unificati. Non c'è un'opzione trasparente, quindi non farci affidamento.

Per installarlo ti serve il fork btcpay-zcash Docker sul branch feat/zec, oltre a una chiave di visualizzazione esportata da un portafoglio come Zkool o Zingo. Per impostazione predefinita comunica con un lightwalletd remoto, oppure puoi eseguire Zebra e lightwalletd autonomamente.

C'è una limitazione da conoscere: il plugin usa un unico portafoglio Zcash per ogni negozio su un'istanza, quindi non eseguirlo su un server condiviso. Sono in corso i lavori per aggiungere portafogli separati per ogni negozio.

Il software non prevede commissioni. Paghi le commissioni di rete di Zcash e i costi di hosting.

**Ultima verifica:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un processore Zcash payment gratuito e self-hosted per gli esercenti online, eseguibile come container Docker o integrabile come crate Rust.*

Un processore gratuito e open source (MIT) realizzato da Andrew Arnott, che già lo usa per pagamenti reali nella sua app.

Detiene solo una chiave di visualizzazione in entrata (una UIVK). Può vedere i pagamenti in arrivo, ma non può spenderli; quindi, anche se un server viene compromesso, non può spostare i tuoi fondi. La chiave resta sul tuo server, così nessuna azienda può vedere i tuoi pagamenti.

Ogni checkout riceve un nuovo indirizzo unificato con ricevitori Sapling e Orchard, senza un ricevitore trasparente. I pagamenti arrivano direttamente al tuo portafoglio.

Non ci sono commissioni, account né limiti di utilizzo. Paghi le commissioni di rete di Zcash e i costi di hosting.

È solo self-hosted: un container Docker oppure una crate Rust all'interno di un'app che già esegui. Legge la chain da un server lightwalletd a tua scelta, quindi non ti serve un full node.

Per configurarlo serve codice, non un plugin. Al checkout, il tuo sito chiede al servizio un indirizzo di pagamento e un codice QR; il servizio avvisa il tuo sito quando arriva il denaro tramite webhook firmati. C'è un client npm per i backend JavaScript e TypeScript, oltre a un [negozio demo](https://github.com/nerdcash/zcash-payment-demo-store) open source da cui partire. Non c'è un plugin Shopify o WooCommerce, quindi devi poter modificare il codice del tuo sito oppure rivolgerti a uno sviluppatore che possa farlo.

Ci sono alcuni aspetti da valutare. È un progetto nuovo: il repository è stato creato a giugno 2026, il client npm è alla versione 0.1, non ci sono ancora release con tag e non è stato pubblicato alcun audit di sicurezza. La sua API non ha un proprio sistema di accesso, quindi tienila su una rete privata e non esporla mai a Internet. Inoltre, come per qualsiasi pagamento schermato, per un rimborso l'acquirente deve fornirti un indirizzo.

**Ultima verifica:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo è una piattaforma di pagamento elettronico che consente al tuo cliente di pagare direttamente a te, senza intermediari.*

Un registratore di cassa da usare nel browser, che trasforma un laptop, un tablet o un telefono in una postazione per i pagamenti. C'è anche un plugin WooCommerce e un'API REST. È stato creato da Vergara Technologies e finanziato da Zcash Community Grants, anche per il passaggio da zcashd a Zebra.

I fondi passano direttamente dal cliente al tuo portafoglio, senza intermediari.

Supporta pagamenti schermati tramite Sapling e Orchard con indirizzi unificati e segue ZIP 321. Nessuna fonte aggiornata indica il supporto per gli indirizzi trasparenti, quindi questa pagina non lo afferma più.

Non puoi davvero ospitarlo autonomamente. ZGo gestisce per te l'infrastruttura Zcash e non pubblica una guida alla distribuzione. Il codice è disponibile pubblicamente sul server Git dello stesso responsabile, anche se la copia GitLab che si trova di solito è un mirror del 2022 ormai obsoleto.

Inoltre, non è gratuito. ZGo vende sessioni prepagate e richiede una sessione Pro per WooCommerce, ma al momento la pagina dei prezzi non è raggiungibile, quindi qui non è indicato alcun importo.

**Ultima verifica:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa è una rete di pagamenti che consente ai clienti di spendere asset digitali, incluso Zcash, nei punti vendita usando un portafoglio con autocustodia.*

Flexa non è un gateway di checkout, quindi non è un'alternativa equivalente agli altri servizi qui elencati. Il cliente apre un portafoglio compatibile con Flexa, come Zodl, mostra un codice monouso e il negozio lo scansiona. Non c'è una fattura ZEC né un plugin per l'e-commerce.

Il cliente mantiene i propri fondi fino al momento del pagamento. Tu, come esercente, non ricevi mai ZEC. Flexa ti paga nella valuta che scegli, quindi si occupa della parte relativa alle criptovalute.

L'annuncio di Flexa descrive l'integrazione con Zcash come un modo per pagare con ZEC schermati. Non è stato pubblicato da nessuna parte il tipo di indirizzo a cui Flexa invia i fondi.

La commissione è dell'1% per pagamento, con conversione e custodia incluse senza costi aggiuntivi.

È disponibile negli Stati Uniti e, da luglio 2026, in 37 paesi e territori SEPA. Non è specificato se in Europa si possa spendere ZEC in particolare.

**Ultima verifica:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments è un gateway di pagamento in criptovalute che consente agli esercenti di accettare facilmente Zcash payments e donazioni.*

Non supporta pagamenti schermati. La documentazione indica di impostare un indirizzo trasparente per Zcash, ed è l'unica moneta che ZEC segnala in modo specifico a questo scopo. Ogni pagamento che ricevi è pubblico sulla blockchain.

È non-custodial per impostazione predefinita. Le FAQ dicono che non detengono fondi e non hanno mai le chiavi private. È disponibile un saldo custodial opzionale, quindi controlla le impostazioni del tuo account se vuoi esserne certo.

La commissione è dello 0,5% per un pagamento diretto o dell'1% per pagamenti multivaluta, a tasso fisso o con "commissione pagata dall'utente", oltre alle commissioni di rete.

È disponibile a livello globale, tranne dove la legge lo vieta. Non serve il KYC per iniziare ad accettare criptovalute, ma solo per prelevare valuta fiat.

**Ultima verifica:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio è un gateway di pagamento in criptovalute che ha indicato il supporto per Zcash. L'elaborazione dei pagamenti è attualmente sospesa; vedi l'avviso datato qui sopra.*

> **Pagamenti sospesi — verifica del 12 novembre 2026.** Plisio: la [homepage](https://plisio.net/) indica che i pagamenti in entrata e in uscita sono temporaneamente sospesi mentre sono in corso i lavori di ripristino. Verifica con il provider prima di inviare fondi. La pagina specifica per Zcash al momento restituisce un errore 404; questo non dimostra che ZEC sia stato rimosso dall'elenco. I dettagli su commissioni, custodia e supporto degli indirizzi riportati sotto sono stati verificati l'ultima volta il 29 luglio 2026 e non sono stati ricontrollati.

Consideralo custodial. Il materiale promozionale di Plisio lo definisce non-custodial, ma le pagine di assistenza descrivono saldi detenuti sulla piattaforma, cold storage e una procedura di prelievo. Non è stato possibile confermare che sia non-custodial.

Plisio non specifica mai quali tipi di indirizzo Zcash usa, quindi supponi che siano trasparenti finché qualcuno non conferma il contrario.

Il portafoglio è gratuito, il gateway e l'API costano lo 0,5% e White Label costa l'1%. White Label è una versione rimarchiata del loro servizio ospitato, non un servizio self-hosted.

Non serve il KYC per ricevere pagamenti e non è stato pubblicato un elenco di paesi con restrizioni.

**Ultima verifica:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay è una piattaforma di pagamento in criptovalute che supporta Zcash payments.*

Binance rifiuta i pagamenti in ZEC inviati da indirizzi schermati. È proprio per questo che sono stati creati gli indirizzi TEX.

È interamente custodial. I pagamenti si spostano off-chain tra i portafogli di Binance Pay e ti serve un account Binance verificato.

I trasferimenti da portafoglio a portafoglio sono gratuiti, i pagamenti agli esercenti costano lo 0,8% fino a un massimo di 5 USD e gli esercenti Mini Program pagano l'1%.

Controlla la disponibilità nel tuo paese prima di farci affidamento. Binance Pay non è disponibile in alcuni paesi e settori, ZEC è stato rimosso dalla lista per gli utenti in Francia, Spagna, Italia e Polonia dal 2023 e il servizio nel SEE ha subito interruzioni in base al regolamento MiCA.

**Ultima verifica:** 2026-07-29

## Non accetta più ZEC

Entrambi erano elencati qui in precedenza. Le liste di valute aggiornate dei due provider sono state controllate il 29 luglio 2026 e Zcash non compare più in nessuna delle due.

**CoinPayments** non include ZEC nella lista di monete v2, nella lista legacy o nell'API delle valute attuali; inoltre, il suo articolo Zcash ora reindirizza alla homepage.

**CoinGate** non include ZEC nella pagina delle valute supportate né nell'API pubblica. Non è stato annunciato alcun ritiro, quindi la ragione e la data sono sconosciute.

Se uno dei due torna ad accettare Zcash, aggiungilo di nuovo con una nuova data di verifica.

## Mantenere aggiornata questa pagina

Il supporto per le privacy coin cambia, quindi l'accuratezza di questa pagina dipende da quando è stata verificata l'ultima volta. Quando la rivedi:

1. Controlla la lista di valute o l'API del provider. Per entrambi i processori rimossi qui sopra, le liste di terze parti erano obsolete.
2. Controlla quali tipi di indirizzo Zcash sono supportati. "Supporta Zcash" di solito significa che accetta solo indirizzi trasparenti.
3. Aggiorna la data di verifica nella tabella e nella sezione del provider.
