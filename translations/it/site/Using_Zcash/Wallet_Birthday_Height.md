<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Altezza di nascita del portafoglio

> Il blocco da cui il tuo portafoglio inizia a cercare quando ricostruisce il saldo. Annotalo accanto alla frase di recupero.

Cosa imparerai: che cos'è un'altezza di nascita, perché i portafogli schermati ne hanno bisogno, cosa succede se è troppo avanti o troppo indietro e come trovarla, stimarla o correggerla in ZODL, Zkool, zingo-cli e Zallet.

L'altezza di nascita di un portafoglio è il numero di un blocco: il punto della chain da cui il portafoglio cerca le proprie transazioni. [ZIP 326](https://zips.z.cash/zip-0326) la definisce come un limite inferiore, noto al portafoglio, del primo blocco in cui l'account avrebbe potuto ricevere fondi. Quando crei un portafoglio, l'app registra l'altezza di nascita per te. Quando ne ripristini uno da una frase di recupero o da una chiavi di visualizzazione, di solito devi inserirla di nuovo, perché la frase non la contiene.

Perché è importante. Se l'altezza di nascita è troppo avanti, il portafoglio ripristinato mostra un saldo troppo basso o pari a zero, anche se i fondi sono al sicuro sulla chain. Se è molto indietro, un ripristino che potrebbe richiedere minuti può richiedere ore. Annotare il numero quando fai il backup della frase richiede pochi secondi ed evita entrambi i problemi.

## In breve

- L'altezza di nascita è il blocco da cui il portafoglio inizia la scansione. Deve essere uguale o inferiore al blocco della prima transazione del portafoglio.
- Troppo avanti: i pagamenti ricevuti prima di quell'altezza non vengono trovati e il saldo sembra errato. I fondi sono ancora lì; ripristina o esegui una nuova scansione da un'altezza precedente.
- Troppo indietro: non viene perso nulla, ma la prima sincronizzazione richiede più tempo.
- La frase di recupero non la include. ZODL la mostra nella schermata della frase di recupero, Zkool la chiama "Birth Height", zingo-cli usa `--birthday` e Zallet ha bisogno di un `birthday_height` per recuperare gli account.
- Se non la conosci, scegli un'altezza che sai essere precedente: la stima basata sul mese di ZODL, lo strumento [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) sul wiki o l'altezza di un aggiornamento di rete avvenuto prima che iniziassi.

## Analogia visiva

Immagina di chiedere a un ufficio postale di trovare ogni lettera che ti è mai stata inviata. Le buste non riportano nomi all'esterno, quindi l'impiegato deve provare la tua chiave su ogni busta nel registro. Se dici "inizia dal giorno in cui mi sono trasferito", la ricerca è rapida e completa. Se dici "inizia dal mese scorso", le lettere più vecchie non vengono mai controllate. Se dici "inizia dal giorno in cui è stato inaugurato l'edificio", non viene perso nulla, ma la ricerca richiede molto più tempo.

## Perché i portafogli schermati hanno bisogno di un punto di partenza

I pagamenti schermati sono crittografati per il destinatario e nulla sulla chain indica a chi appartengono gli output. Un portafoglio trova i propri fondi tramite la decifratura per tentativi: prova a decifrare ogni output schermato con le proprie chiavi di visualizzazione e conserva quelli che riesce a decifrare ([ZIP 307](https://zips.z.cash/zip-0307)). Un light client deve anche scaricare quei dati da un server light wallet per ogni blocco che scansiona, quindi la scansione richiede banda oltre che tempo.

L'altezza di nascita indica al portafoglio da dove può iniziare in sicurezza. La documentazione di Zkool spiega che salta i blocchi precedenti all'altezza di nascita, perché prima di quel punto potrebbero esserci milioni di transazioni da controllare. Il portafoglio conserva anche lo stato dell'albero dei commitment delle note così com'era nel blocco immediatamente precedente all'altezza di nascita, in modo da poter costruire i percorsi Merkle necessari per spendere le note trovate in seguito. Nelle librerie per portafogli Zcash, lo stato dell'albero fa parte del record dell'altezza di nascita ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Una frase di recupero non può contenere l'altezza di nascita. Una frase [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) codifica solo entropia casuale e un checksum, quindi l'altezza di nascita deve essere registrata a parte. ZODL descrive il backup come le 24 parole insieme a un'altezza di blocco facoltativa, l'altezza di nascita del portafoglio ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).

## Troppo avanti o troppo indietro

| Altezza di nascita inserita | Cosa succede | Cosa fare |
|---|---|---|
| Uguale o poco precedente alla prima transazione | Viene trovato tutto e la sincronizzazione è il più breve possibile | Nulla |
| Molto precedente alla prima transazione | Viene trovato tutto, ma la prima sincronizzazione richiede più tempo e usa più dati | Nulla, oppure aspetta |
| Successiva alla prima transazione | I fondi ricevuti prima dell'altezza di nascita non vengono trovati, quindi il saldo e la cronologia sono errati | Ripristina o esegui una nuova scansione da un'altezza precedente (vedi sotto) |

ZIP 326 osserva che tradizionalmente è stato sicuro usare un'altezza di nascita prudenzialmente anticipata. La guida di Zkool lo spiega anche dal punto di vista dell'utente: il valore non deve essere esatto, ma deve essere inferiore alla vera altezza di nascita.

I fondi che non compaiono a causa di un'altezza di nascita troppo avanti non sono persi. Sono ancora sulla chain e sempre sotto il controllo delle tue chiavi; semplicemente, il portafoglio non ha mai cercato in quei blocchi.

I portafogli usano anche l'altezza di nascita per decidere quali pool scansionare. ZIP 326, che è ancora una bozza, dice ai portafogli di non scansionare affatto la pool Orchard per un account la cui altezza di nascita è successiva all'aggiornamento Ironwood (NU6.3, blocco 3,428,143), perché un account creato dopo quell'aggiornamento non può ricevere fondi nella pool Orchard.

## Trovare l'altezza di nascita

- **ZODL.** L'altezza di nascita è mostrata nella schermata di backup della frase di recupero ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Puoi aprire quella schermata in qualsiasi momento dal menu "...": Altro > Impostazioni avanzate > Zodl Frase di recupero ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Ogni account ha un'altezza di nascita, che puoi vedere e modificare nella pagina di modifica dell'account ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** Il comando `birthday` la mostra, mentre `recovery_info` stampa la frase mnemonica insieme all'altezza di nascita e al numero di account ([zingo-cli commands](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** La guida al backup ti chiede di annotare, per ogni account, l'impronta digitale del seed, l'indice dell'account ZIP 32, il nome dell'account e l'altezza di nascita ([Zallet book](https://zcash.github.io/zallet/guide/backup.html)).
- **Altri portafogli.** Cerca nelle schermate di backup o delle impostazioni le diciture "birthday", "birth height" o un'altezza di blocco. Se il portafoglio non ne mostra nessuna, annota la data in cui l'hai creato.
- **Strumento del wiki.** Lo strumento [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) stima un'altezza a partire da una data che inserisci.

## Se non la conosci

1. Trova la prima data in cui il portafoglio avrebbe potuto ricevere ZEC: il primo prelievo da un exchange, un vecchio pagamento o il giorno in cui hai installato l'app.
2. Usa lo strumento [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) sul wiki: inserisci una data approssimativa e otterrai l'altezza di un blocco.
3. In ZODL, durante il ripristino usa **Stima altezza del blocco** e scegli l'anno e il mese in cui hai iniziato a usare il portafoglio ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Altrimenti, usa l'altezza di un aggiornamento di rete avvenuto prima di quella data. Va bene qualsiasi blocco precedente alla tua prima transazione; queste altezze sono facili da trovare:

| Aggiornamento | Altezza del blocco | Data (UTC) |
|---|---|---|
| Sapling | 419,200 | 29 ottobre 2018 |
| Canopy | 1,046,400 | 18 novembre 2020 |
| NU5 | 1,687,104 | 31 maggio 2022 |
| NU6 | 2,726,400 | 23 novembre 2024 |
| NU6.1 | 3,146,400 | 24 novembre 2025 |
| Ironwood (NU6.3) | 3,428,143 | 28 luglio 2026 |
| NU7 | 3,543,405 | 6 novembre 2026 |

Le altezze provengono dal ZIP di ciascun aggiornamento e la pagina [Network Upgrades](../start-here/network-upgrades) le elenca tutte. Per avvicinarti, fai il conto a ritroso da un'altezza nota: da Blossom, a dicembre 2019, l'intervallo obiettivo è di 75 secondi per blocco, circa 1,152 blocchi al giorno ([ZIP 208](https://zips.z.cash/zip-0208)); da NU7 è di 25 secondi, circa 3,456 al giorno ([ZIP 218](https://zips.z.cash/zip-0218)). I tempi effettivi dei blocchi variano, quindi arrotonda abbondantemente verso i blocchi precedenti.

5. Se non hai proprio idea, l'altezza di attivazione di Sapling, 419,200, è abbastanza anticipata per i fondi schermati di qualsiasi portafoglio ripristinato da una frase di recupero. Le chiavi schermate derivate da un seed ([ZIP 32](https://zips.z.cash/zip-0032)) iniziano con Sapling, perché la derivazione del seed specificata un tempo per Sprout non è mai stata usata. Scansionare da lì richiede però molto tempo su un telefono. zingo-cli accetta anche `--birthday 0` per scansionare dall'inizio della chain, ma il suo README avverte che è lento. Gli indirizzi trasparenti esistono dal lancio e anche un portafoglio zcashd può essere più vecchio di Sapling; il libro di Zallet lo fa presente quando spiega come la sua migrazione zcashd sceglie un'altezza di nascita.

## Correggere un'altezza di nascita troppo avanti

- **ZODL.** Esegui di nuovo il ripristino con un'altezza di nascita precedente. Assicurati di aver fatto il backup della frase di recupero, ripristina l'app dal menu "..." (Altro > Impostazioni avanzate > Ripristina Zodl), quindi esegui il ripristino con l'altezza precedente. L'articolo di supporto di ZODL sulla nuova scansione di un account Keystone usa questi passaggi ([ZODL support](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone con ZODL.** Se abbini un Keystone che contiene già ZEC a una nuova installazione di ZODL, ZODL mostra solo i fondi del Keystone dal momento dell'abbinamento. La soluzione alternativa descritta nello stesso articolo: ripristina, usa un'altezza di nascita abbastanza anticipata da coprire il periodo in cui hai iniziato a depositare su Keystone, passa subito il telefono alla modalità aereo, abbina il Keystone, quindi disattiva la modalità aereo e lascia che si sincronizzi.
- **Zkool.** Cambia l'altezza di nascita nella pagina di modifica dell'account. Zkool cancella quindi i dati di sincronizzazione dell'account e si sincronizza di nuovo a partire dalla nuova altezza; i tuoi fondi non vengono persi ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` cancella i dati della chain e si sincronizza di nuovo a partire dall'altezza di nascita memorizzata. Per usare un'altezza di nascita precedente, esegui il ripristino in un nuovo `--data-dir` con un `--birthday` più basso, perché il ripristino in una directory che contiene già un portafoglio non riesce ([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Spostare un portafoglio zcashd su Zallet

Quando Zallet migra un portafoglio zcashd, stima l'altezza di nascita dalle transazioni del portafoglio. Il libro di Zallet avverte che se zebrad non ha sincronizzato i blocchi che contengono quelle transazioni, in alcuni casi la migrazione può scegliere, senza segnalare errori, un'altezza di nascita successiva alla cronologia del portafoglio, per esempio se l'attività più remota risale a prima di Overwinter. Lascia che zebrad raggiunga la punta della chain prima di migrare ([Zallet book](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). La [guida alla migrazione](../guides/migration-guide-zcashd-to-zebrad-zallet) spiega il resto del trasferimento.

## Conservare l'altezza insieme al backup

- Annota l'altezza di nascita accanto alla frase di recupero, insieme al nome dell'app del portafoglio. ZODL considera le 24 parole e l'altezza del blocco come un unico backup.
- Se aggiungi account in seguito, annota l'altezza di nascita per ciascuno. Zallet ne registra una per account e Zkool ne conserva una per account.
- L'altezza di nascita è solo il numero di un blocco. Non può permettere di spendere fondi o rivelare informazioni, oltre a suggerire quando è stato creato il portafoglio, ma serve per ripristinarlo: conservala insieme alla frase.

## Errori comuni

- Ripristinare un vecchio portafoglio senza inserire un'altezza di nascita. Zkool, per esempio, usa l'altezza attuale se durante il ripristino lasci vuoto il campo (prima ti chiede di confermare), quindi tutti i dati precedenti vengono saltati.
- Stimare un'altezza di nascita da una data e arrotondare nella direzione sbagliata. Arrotonda sempre verso un blocco precedente, mai verso uno successivo.
- Dare per scontato che un saldo pari a zero dopo il ripristino significhi che i fondi sono spariti. Controlla prima l'altezza di nascita.
- Partire dal blocco 0 o da Sapling su un telefono quando sai più o meno quando hai iniziato. Funziona, ma la sincronizzazione può richiedere molto più tempo del necessario.
- Annotare la frase di recupero ma non l'altezza di nascita.

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Birthday height | Il blocco da cui il portafoglio inizia la scansione; deve essere uguale o inferiore al blocco della prima transazione del portafoglio |
| Block height | Il numero di un blocco nella chain, contando dal blocco genesis, che è il blocco 0 |
| Trial decryption | Provare a decifrare ogni output schermato con le tue chiavi per vedere quali sono tuoi |
| Rescan | Cancellare i dati sincronizzati del portafoglio e scansionare di nuovo la chain a partire da un'altezza scelta |
| Note commitment tree | Il registro on-chain delle note schermate; un portafoglio ha bisogno del suo stato per dimostrare, quando spende, che una nota esiste |

## Domande frequenti

L'altezza di nascita fa parte della mia frase di recupero? No. Una frase BIP 39 codifica solo dati casuali e un checksum. Annota separatamente l'altezza di nascita.

Ho ripristinato il portafoglio e il saldo è zero. I miei fondi sono spariti? Non necessariamente. Se l'altezza di nascita che hai inserito è successiva ai pagamenti che hai ricevuto, il portafoglio non ha mai scansionato quei blocchi. Ripristina o esegui una nuova scansione da un'altezza precedente, come descritto sopra.

Anche un portafoglio di sola visualizzazione ha bisogno di un'altezza di nascita? Sì. Zkool chiede un'altezza di nascita quando ripristini un account da una chiave e zingo-cli ha bisogno di `--birthday` con `--viewkey`. Vedi [Chiavi di visualizzazione](../zcash-tech/viewing-keys).

È un problema se la mia altezza di nascita è molto anticipata? Solo per il tempo e i dati. Non viene perso nulla.

Qualcuno può usare la mia altezza di nascita contro di me? Da sola è solo il numero di un blocco. Non dà accesso ai fondi o alle transazioni; al massimo suggerisce quando hai iniziato a usare il portafoglio.

## Verifica la tua comprensione

Ripristini un portafoglio che hai usato per la prima volta a marzo 2024 e inserisci l'altezza NU6, 2,726,400, come altezza di nascita. Cosa vedrai?

<details>
<summary>Risposta</summary>

NU6 è stato attivato a novembre 2024, dopo i tuoi primi pagamenti, quindi tutto ciò che hai ricevuto prima del blocco 2,726,400 non comparirà nel saldo e nella cronologia. L'altezza NU5, 1,687,104 (maggio 2022), sarebbe stata una scelta sicura. Esegui di nuovo il ripristino usando quell'altezza o un'altra precedente a marzo 2024.
</details>

### Risorse

- [ZIP 326: NU6.3 Conseguenze per i portafogli](https://zips.z.cash/zip-0326), la definizione dell'altezza di nascita e le regole di scansione delle pool Orchard e Ironwood (bozza)
- [ZIP 307: Protocollo light client per il rilevamento dei pagamenti](https://zips.z.cash/zip-0307)
- [ZIP 32: Portafogli deterministici gerarchici schermati](https://zips.z.cash/zip-0032)
- [BIP 39: Codice mnemonico per generare chiavi deterministiche](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL support: Backup della frase di recupero di Zodl](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL support: Ripristino del portafoglio di Zodl](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL support: Nuova scansione di un portafoglio Keystone esistente](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool docs: Gestione account](https://hhanh00.github.io/zkool2/guide/accounts.html) e [Modifica di un account](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet book: Backup](https://zcash.github.io/zallet/guide/backup.html) e [Migrazione di un portafoglio zcashd](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) in zcash_client_backend
- Altezze di attivazione: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- Strumento [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) sul wiki di ZecHub

### Vedi anche

[Zcash Sincronizzazione del portafoglio](../zcash-tech/zcash-wallet-syncing)

[Recuperare i fondi](../using-zcash/recovering-funds)

[Frasi mnemoniche del seed](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Chiavi di visualizzazione](../zcash-tech/viewing-keys)

[Aggiornamenti di rete](../start-here/network-upgrades)

[Portafogli](../using-zcash/wallets)

[Strumento Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday)
