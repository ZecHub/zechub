# Zingo Labs

**Zingo Labs** è un team open source che sviluppa software Zcash per wallet e infrastrutture. Realizza il wallet **Zingo** per dispositivi mobili e desktop, la libreria per wallet **Zingolib** e **Zaino**, un indicizzatore che fornisce dati a wallet ed esploratori di blocchi da un nodo Zebra.

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## In breve

| | |
|---|---|
| **Prodotti** | wallet Zingo (dispositivi mobili e desktop), Zingolib, Zaino, zingo-cli |
| **Altri progetti** | Lavoro sullo stack Z3, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **Finanziamenti** | Zcash Community Grants e altri finanziamenti dell’ecosistema |
| **Collabora con** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Wallet Zingo

Zingo è un wallet Zcash per Android, iOS e desktop. È basato su Zingolib e include una rubrica, memo schermati e diverse lingue. I download sono disponibili su [zingolabs.org](https://zingolabs.org/).

- **Ironwood.** Zingo ha rilasciato il supporto a Ironwood quando l’aggiornamento della rete è stato attivato il 28 luglio 2026. I fondi inviati vengono depositati in Ironwood e il resto rimane in Orchard. Il rilascio per iOS è stato ritardato durante la revisione di Apple. Zingo ha dichiarato che quella versione non includeva ancora la privacy della mixnet Nym.
- **Zingo 3.0 (31 ottobre).** L’app mobile ha aggiunto il supporto a NU7 e una scheda Swap con quotazioni, depositi, monitoraggio in tempo reale e cronologia, collegata a SwapKit Explorer. Ha anche ridisegnato le schermate principali.

Per un confronto con altri wallet, consulta [Elenco dei wallet](/wallets). Scarica sempre l’app dal sito ufficiale o dalle pagine ufficiali degli store e leggi le note di rilascio prima di aggiornare.

## Zingolib e zingo-cli

**Zingolib** è la libreria Rust alla base di Zingo. Espone le funzioni del wallet ad altre app, mentre **zingo-cli** è un wallet leggero a riga di comando che comunica con un indicizzatore come Zaino. Consulta [Tutorial di Zingolib e Zaino](/guides/zingolib-and-zaino-tutorial).

## Zaino

**Zaino** è un indicizzatore Rust per la blockchain Zcash. Legge i dati della chain da un validatore [Zebra](/zcash-tech/zebra-full-node) e fornisce dati a wallet, esploratori e altri client, compresi quelli relativi alla chain finalizzata e al mempool. Fa parte di [stack Z3](/zcash-tech/z3-stack) ed è la soluzione sostitutiva di lightwalletd, il cui supporto è terminato il 18 luglio 2026. Consulta [Zaino](/zcash-tech/zaino).

Zaino è stato finanziato tramite Zcash Community Grants. Una sovvenzione di manutenzione della durata di un anno, proposta a maggio 2026, è stata rinviata a giugno 2026 fino a quando Zaino non sarà pronto per l’uso in produzione. Consulta le note di rilascio del progetto per verificarne lo stato attuale.

## Altri progetti

| ProProgetto | Descrizione |
|---|---|
| Z3 | L’iniziativa per sostituire zcashd con Zebra, Zaino e Zallet. Il team Zingo afferma di dedicarvi la maggior parte del proprio tempo di sviluppo Rust |
| ZeWIF | Un formato di interscambio per wallet, sviluppato con Blockchain Commons |
| ZExCavator | Un progetto di recupero di vecchi file di wallet, avviato da James Katz insieme alla community Zcash Brasil. È un lavoro in corso. Per il recupero, consulta [Recupero dei fondi](/using-zcash/recovering-funds) |
| Chasqui | Un progetto che raccoglie e perfeziona statistiche Zcash |
| zcash-local-net | Strumenti per avviare e gestire nodi Zcash, indicizzatori e client leggeri per i test d’integrazione |

## Hackfest a Roma

Un finanziamento Zcash Community Grants approvato a febbraio 2026 ha coperto una hackfest Zingo Labs di due settimane a Roma a maggio. Secondo il post di aggiornamento, i partecipanti hanno integrato la mixnet Nym in Zingolib, in modo che i wallet basati su Zingolib possano inviare transazioni alla rete tramite Nym, e hanno partecipato al Zcash Dev Summit, a ZKProof e a Eurocrypt.

## Pagine correlate

- [Zaino](/zcash-tech/zaino): l’indicizzatore nel dettaglio
- [stack Z3](/zcash-tech/z3-stack): Zebra, Zaino e Zallet
- [Fondazione Zcash](/zcash-organizations/zcash-foundation): gestisce Zebra e collabora con Zingo Labs su Zaino
- [Sovvenzioni della comunità Zcash](/zcash-organizations/zcash-community-grants): finanzia progetti Zingo Labs
- [Recupero dei fondi](/using-zcash/recovering-funds): strumenti per vecchi wallet

## Fonti

- [Ironwood in Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833), Zcash Community Forum, 28 luglio 2026
- [Rilascio di Zingo 3.0.0](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs: Zcash da chiunque, per tutti](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), Zcash Community Forum
- [Hackfest di Zingo Labs, proposta di finanziamento](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) e [Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849), Zcash Community Forum