<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# FROST deposito a garanzia 2 su 3

Un deposito a garanzia permette a due persone che non si fidano l'una dell'altra di concludere uno scambio: il denaro dell'acquirente resta bloccato finché l'accordo non viene rispettato, e una terza parte neutrale risolve le controversie. Con [FROST](FROST.md) questo funziona su Zcash come una normale transazione schermata.

## La configurazione

L'acquirente, il venditore e un arbitro creano un gruppo FROST con una soglia di 2 su 3. Ognuno detiene una quota della chiave che autorizza la spesa; nessuno detiene l'intera chiave. L'indirizzo del gruppo è un normale indirizzo schermato e i nuovi fondi inviati lì finiscono nella pool [Ironwood](Ironwood.md), attiva dal NU6.3. La pool Orchard non accetta più nuovi fondi ([ZIP 258](https://zips.z.cash/zip-0258)). L'acquirente paga all'indirizzo da un portafoglio che supporta Ironwood.

FROST suddivide solo la chiave che autorizza la spesa ([ZIP 312](https://zips.z.cash/zip-0312)). Le altre parti della chiave dietro l'indirizzo, `nk` e `rivk`, non vengono suddivise. [ZIP 2005](https://zips.z.cash/zip-2005) fa sì che il gruppo concordi in privato un segreto `sk` e le derivi da esso, mantenendo anche il percorso di recupero quantistico di Ironwood. Quindi ogni membro, compreso l'arbitro, detiene la chiave di visualizzazione completa del deposito a garanzia.

Usa un nuovo gruppo e un nuovo indirizzo per ogni accordo, così una quota e le relative chiavi di visualizzazione rivelano o spostano soltanto i fondi di un singolo accordo.

## Tre modalità di pagamento

| Caso | Chi firma | Risultato |
|---|---|---|
| L'accordo va a buon fine | acquirente + venditore | il venditore riceve il pagamento; l'arbitro non deve firmare |
| Controversia, il venditore non ha consegnato | acquirente + arbitro | l'acquirente viene rimborsato |
| Controversia, la consegna è comprovata | venditore + arbitro | il venditore riceve il pagamento |

Nessuna singola parte può spostare i fondi da sola, nemmeno l'arbitro.

## Cosa vede ogni parte

- **Acquirente e venditore:** con la chiave di visualizzazione completa del deposito a garanzia, vedono il deposito, l'eventuale memo, il saldo e il pagamento in uscita. Vedono anche la transazione (PCZT) che devono firmare.
- **Arbitro:** vede le stesse informazioni. La sua chiave di visualizzazione mostra il deposito, l'eventuale memo, il saldo e il pagamento in uscita, anche se non c'è alcuna controversia. In caso di controversia, vede anche le prove che le parti scelgono di inviargli. Non vede nulla degli altri fondi delle parti, perché l'indirizzo del deposito a garanzia è nuovo e viene usato per un solo accordo.
- **La chain:** un deposito schermato e un pagamento schermato. Una firma FROST viene verificata come una normale firma di autorizzazione alla spesa con un solo firmatario, quindi la chain non mostra che si trattava di un deposito a garanzia né che ci fosse una controversia. Se l'acquirente paga con fondi Orchard, l'importo che entra in Ironwood è pubblico ([ZIP 318](https://zips.z.cash/zip-0318), bozza; [ZecHub: Ironwood](Ironwood.md)).

## Quando firma l'arbitro

Solo dopo una controversia e solo per il pagamento che ha deciso. Prima di rilasciare la propria quota, chi firma con attenzione controlla la transazione stessa, non solo l'hash che gli viene chiesto di firmare:

1. Ricalcola il sighash dal PCZT e firma solo quell'hash. ZIP 312 richiede ai firmatari di verificare che l'hash corrisponda alla transazione.
2. L'indirizzo concordato riceve esattamente l'importo concordato.
3. La commissione è la commissione convenzionale [ZIP 317](https://zips.z.cash/zip-0317) per questa transazione.
4. Ogni nota spesa appartiene all'indirizzo del deposito a garanzia.
5. Non ci sono altri output, a parte il resto restituito all'indirizzo del deposito a garanzia.
6. La transazione ha un'altezza di scadenza, così una transazione firmata che non viene mai inclusa in un blocco smette di essere valida.

Rifiuta tutto il resto. La Zcash Foundation di `frost-client` mostra al firmatario solo il messaggio codificato in esadecimale da approvare ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)), quindi per questi controlli serve uno strumento che legga il PCZT.

Come opzione, l'arbitro può firmare la propria decisione (chi riceve il pagamento, quanto e perché) e inviarla solo all'acquirente e al venditore. Se il memo del pagamento contiene l'hash della decisione, il vincitore può in seguito collegare la decisione alla transazione. La decisione non viene pubblicata per impostazione predefinita, perché renderla pubblica rivelerebbe che c'è stata una controversia.

## Limiti da conoscere

- **Collusione:** due firmatari qualsiasi possono inviare i fondi ovunque. L'arbitro insieme a una delle parti può truffare l'altra. Scegli un arbitro che abbia qualcosa da perdere e mantieni gli accordi abbastanza piccoli da rientrare in quel livello di fiducia.
- **Generazione delle chiavi:** quando possibile, usa la generazione distribuita delle chiavi (DKG). Con un dealer fidato, il dealer vede tutte le quote.
- **Disponibilità:** se due parti spariscono, i fondi restano bloccati. Le note schermate non hanno script, quindi non esiste un rimborso con blocco temporale, come "dopo il blocco N solo l'acquirente può spendere". L'altezza di scadenza di una transazione ([ZIP 203](https://zips.z.cash/zip-0203)) rende non valida una transazione non inclusa in un blocco dopo tale altezza; non restituisce mai i fondi. Neanche il lock time è d'aiuto: vincola la transazione solo tramite i numeri di sequenza degli input trasparenti, quindi una transazione senza input trasparenti è definitiva qualunque sia il suo lock time (vedi `IsFinalTx` in [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) e `Transaction::lock_time` in [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Backup:** ogni parte salva una copia della propria quota di chiave, del pacchetto di chiavi pubbliche del gruppo e del materiale delle chiavi di visualizzazione: `sk` con ZIP 2005, oppure almeno la chiave di visualizzazione completa (`ak`, `nk`, `rivk`). Il pacchetto di chiavi pubbliche contiene solo la chiave del gruppo e le quote di verifica dei firmatari. `nk` e `rivk` non possono essere ricostruite da esso e, senza di loro, nessuno può trovare o spendere le note del deposito a garanzia. Oggi la chiave di visualizzazione completa basta per trovare e spendere le note, ma non conserva il percorso di recupero quantistico ZIP 2005, che richiede `sk` (o `qsk`). Se la chiave di visualizzazione deriva da `zcash-sign` (come nella demo predgeAI qui sotto), non può essere ricalcolata dalla chiave del gruppo, quindi fanne una copia di backup. La riparazione delle quote è una funzione delle librerie FROST di Zcash Foundation, non degli strumenti a riga di comando: `frost-core` ha un [repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) in cui due firmatari aiutano un terzo a ricostruire una quota persa, e la ciphersuite RedPallas in `reddsa`, usata dagli strumenti, la implementa ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` e `zcash-sign` non hanno un comando per farlo. Perdere due quote significa perdere i fondi.

## Implementazioni

- **[Zcash Foundation strumenti FROST](https://github.com/ZcashFoundation/frost-tools)** (MIT o Apache-2.0): strumenti dimostrativi a riga di comando: `frost-client` per generare chiavi e firmare, `frostd` per inoltrare messaggi tra i partecipanti e `zcash-sign` per aggiungere una firma FROST a un Orchard o a un Ironwood PCZT. La firma Ironwood (v6) è stata aggiunta in [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593). Su una rete in cui NU7 è attivo, come l'attuale testnet, `zcash-sign` di `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) non può firmare: le dipendenze fissate a versioni specifiche non conoscono il consensus branch id NU7 ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). La demo predgeAI qui sotto firma sulla testnet con quel commit e una [local patch](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) che la porta alla revisione `zcash-devtool` usata da librustzcash (`eb38d7a`). In quella build funziona solo `sign`, quindi le relative chiavi provengono ancora da `zcash-sign` non modificato. Nota: l'attuale generazione delle chiavi di `zcash-sign` non produce chiavi ZIP 2005 (`use_qsk`), quindi le note ricevute con tali chiavi perdono il percorso di recupero quantistico: costruisce la chiave di visualizzazione con il costruttore [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) di Orchard (vedi [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): un prototipo di firmatario FROST 2 su 3 per Ironwood con chiavi ZIP 2005 e un cofirmatario che controlla il PCZT stesso. Include una [draft QR protocol spec](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (avviata in [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) e [tamper cases](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (aggiunti in [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)): un formato in bozza che altri cofirmatari possono adottare per verificare che rifiutino PCZT manomessi. Finora sono stati integrati solo i casi di frost-zec. Prototipo: le quote di chiave e `sk` sono archiviati senza cifratura, quindi usalo solo per piccoli importi. Dichiarazione: frost-zec è scritto e mantenuto da Khadim (OpenPGP-Wallet). Predge, che esegue la demo predgeAI qui sotto, non ne è l'autore; il suo autore ha indicato Predge come responsabile della manutenzione dei casi di manomissione ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), e Predge ne sta preparando uno.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): una demo sulla testnet con dealer fidato di questo deposito a garanzia 2 su 3, con decisioni dell'arbitro firmate e un trasporto di messaggi fittizio. Nella demo l'arbitro è gestito da Predge. Non usare con fondi reali.

## Approfondimenti

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST e custodia con soglia](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: FROST per firme multiple di autorizzazione alla spesa](https://zips.z.cash/zip-0312)
- [ZIP 2005: Ironwood recuperabilità quantistica](https://zips.z.cash/zip-2005) (sezione "Utilizzo con FROST")
- [Zcash Foundation libro di FROST: Zcash dettagli tecnici](https://frost.zfnd.org/zcash/technical-details.html) (derivazione delle chiavi e backup)
