# Domande frequenti

Un elenco delle domande più comuni su Zcash. Per la risoluzione dei problemi del client Zcash, consulta [guida ufficiale alla risoluzione dei problemi](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Risposte rapide

<FaqGlance items='[{"label":"Buy ZEC","text":"On exchanges, DEXs or swap platforms.","href":"#how-can-i-acquire-zcash"},{"label":"Privacy","text":"Shielded transactions hide sender, amount and recipient.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retired. Run Zebra, Zaino and Zallet instead.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Live since 28 July 2026. Shielded funds may need to move.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Le basi

<FaqItem q="What is Zcash?">

Zcash è una valuta digitale con transazioni rapide e riservate e commissioni basse. La privacy è la caratteristica centrale di Zcash. È stata pioniera nell’uso delle prove a conoscenza zero per cifrare tutte le transazioni.

Sono disponibili diversi wallet per pagamenti istantanei, da dispositivi mobili, sicuri e privati: [Portafogli](/using-zcash/wallets)

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

Puoi acquistare ZEC su [exchange custodial](/using-zcash/custodial-exchanges), [exchange decentralizzati](/using-zcash/dex) o [piattaforme di scambio centralizzate](/using-zcash/centralized-swaps).

Puoi anche acquistare Zcash peer-to-peer o ottenerlo tramite mining.

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

Zcash è fondamentalmente più privata di Bitcoin o Ethereum. Offre tempi di blocco rapidi (25 secondi da quando NU7 è stata attivata a novembre 2026, rispetto ai precedenti 75 secondi), commissioni basse e aggiornamenti regolari.

Gli utenti possono scegliere tra transazioni **trasparenti** o **schermate**. Per maggiori informazioni, consulta [Un ecosistema schermato](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**Sì.** Zcash cifra i dati del mittente, dell’importo e del destinatario per le transazioni schermate.

Zcash **non**:

- Cifra le transazioni multisignature (integrazione con FROST in attesa)
- Non Pro protegge dalle correlazioni con le transazioni trasparenti
- Nasconde gli indirizzi IP

Per approfondire: [Un ecosistema schermato](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

Il protocollo è governato dal processo delle **proposte di miglioramento Zcash Pro (ZIP)**. Chiunque può inviare una bozza di ZIP. La community discute le bozze e gli editor di ZIP le accettano o le respingono:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Le decisioni vengono inserite nelle specifiche e ratificate on-chain quando la rete le adotta.

</FaqItem>

## Invio e ricezione

<FaqItem q="Where is my Transaction?">

Per prima cosa, leggi [la nostra guida agli esploratori di blocchi](/guides/blockchain-explorers). Poi controlla [Esploratore dei blocchi di Zcash](https://mainnet.zcashexplorer.app).

Non esiste una scadenza fissa di 25 minuti né un timer di rimborso automatico. Controlla l’altezza di scadenza registrata dal tuo wallet e verifica se il pagamento originale è stato minato. Se è scaduto senza essere minato, non è stato regolato on-chain; la scadenza non crea una transazione di rimborso. Attendi che il wallet si sincronizzi prima di seguire le istruzioni per riprovare. Vedi [risoluzione dei problemi delle transazioni](/using-zcash/transactions#troubleshooting-stuck-transactions) e [ZIP 203](https://zips.z.cash/zip-0203).

**Motivi comuni per cui una transazione potrebbe non comparire:**

- Perdita di connettività
- Commissione della transazione troppo bassa
- Sovraccarico della rete
- Troppi input trasparenti (dimensione eccessiva)

**Suggerimenti per riuscire:**

- Usa una connessione stabile
- Paga la commissione standard (o una più alta per dare priorità)
- Attendi e riprova più tardi
- Usa meno input per mantenere piccola la transazione

</FaqItem>

## Software e aggiornamenti

<FaqItem q="zcashd stopped working, what do I run now?">

zcashd è ritirato. La versione 6.20.0 si è arrestata da sola al blocco 3417100 il 18 luglio 2026 e non ha mai supportato Ironwood (NU6.3), quindi non esiste una versione successiva a cui aggiornare.

Usa invece lo stack Z3. Tre programmi suddividono il lavoro che zcashd svolgeva da solo:

- **[Zebra](/zcash-tech/zebra-full-node)** convalida la chain
- **[Zaino](/zcash-tech/zaino)** la indicizza e fornisce i dati al wallet
- **[Zallet](/zcash-tech/zallet)** custodisce i tuoi fondi

[Zakura](/zcash-tech/zakura-node) è un nodo completo alternativo. Esegue anche zcashd al suo interno, il che è utile se altro software si aspetta ancora la vecchia interfaccia.

Inizia con il [guida alla migrazione](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

Zallet migra un `wallet.dat` esistente, così mantieni i tuoi fondi e i tuoi indirizzi.

Prima fai un backup di `wallet.dat`, poi segui [guida alla migrazione](/guides/migration-guide-zcashd-to-zebrad-zallet). Conserva quel backup finché non avrai verificato il tuo saldo in Zallet.

Il [Riferimento rapido di Zallet](/using-zcash/zallet-quick-reference-guide) illustra i comandi di uso quotidiano una volta completato il passaggio.

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

Ironwood è l’aggiornamento di rete NU6.3, attivo sulla mainnet dal blocco 3,428,143 del 28 luglio 2026. Aggiunge un pool schermato basato su un circuito corretto e sigilla il vecchio pool [Orchard](/using-zcash/shielded-pools), così chiunque può verificare che non sia stato contraffatto alcun ZEC.

**Se detieni fondi schermati, potrebbe essere necessario spostarli.** Il valore esce da Orchard solo tramite [il tornello](/zcash-tech/the-turnstile) e i wallet gestiscono il trasferimento in momenti diversi e in modi diversi. Prima di spostare manualmente qualsiasi cosa, chiedi al fornitore del tuo wallet.

Leggi [Ironwood](/zcash-tech/ironwood) per sapere cosa è cambiato e perché.

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)** è il sostituto diretto di zcashd ed è il nodo previsto dalla guida alla migrazione. Sceglilo, a meno che tu non abbia un motivo per non farlo.

**[Zakura](/zcash-tech/zakura-node)** è una seconda implementazione pensata per la scalabilità, con sincronizzazione più rapida e potatura nativa dei blocchi. Sceglila se ti servono queste funzionalità o se dipendi da software che comunica ancora con zcashd.

Entrambi convalidano la stessa chain, quindi si tratta di una scelta operativa, non di consenso.

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

Consulta [Biblioteca Zcash](/glossary-and-faqs/zcash-library). Copre il software per nodi e wallet, i pool schermati e i numeri di ZIP che ricorrono più spesso.

</FaqItem>

## Alcuni luoghi comuni

| Luogo comune | Risposta corretta |
| --- | --- |
| Zcash è una moneta centralizzata? | No. Un accordo sui marchi impedisce a Zcash Foundation o ECC di agire contro il consenso della community. La governance è dimostrabilmente decentralizzata (vedi [Rapporto di Messari](https://messari.io/report/decentralizing-zcash)). I sondaggi della community, ZecHub e l’A/V Club Zcash Foundation consentono tutti un’ampia partecipazione. |
| Zcash ha una backdoor? | No. Né Zcash né alcun software crittografico che abbiamo sviluppato contiene una backdoor, e non ne conterrà mai. |
| Zcash è controllata da una società? | Non è corretto. Pur collaborando con aziende per la ricerca, Zcash rimane impegnata nella decentralizzazione. Diverse organizzazioni autonome lavorano insieme per promuovere l’autocustodia e i diritti alla privacy. |
| Zcash offre una privacy limitata rispetto ad altre monete orientate alla privacy | No. La privacy in stile Monero/Grin si basa su esche (che possono essere aggirate). Zcash cifra tutti i dati delle transazioni schermate, così che ogni transazione nel pool sia indistinguibile dalle altre. Vedi [Non abbastanza privato?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**Ultimo aggiornamento:** ottobre 2026
**Vuoi contribuire?** [Modifica questa pagina su GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)