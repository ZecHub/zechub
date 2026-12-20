<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Επεξεργασία σελίδας"/>
</a>

# Zallet

Το Zallet είναι ένα πορτοφόλι Zcash πλήρους κόμβου, γραμμένο σε Rust. Αντικαθιστά το πορτοφόλι που ήταν ενσωματωμένο στο `zcashd`. Αφού το `zcashd` έφτασε στο τέλος της υποστήριξής του στις 18 Ιουλίου 2026, στο ύψος μπλοκ 3417100, οι λειτουργίες συναίνεσης και πορτοφολιού διαχωρίστηκαν: τα **Zebra** ή **Zakura** επικυρώνουν την αλυσίδα και το **Zallet** διατηρεί κλειδιά, σαρώνει notes και παρέχει το JSON-RPC του πορτοφολιού.

Το Zallet βρίσκεται αυτήν τη στιγμή σε **beta**. Δεν έχει ελεγχθεί πλήρως. Οι αλλαγές που δεν είναι συμβατές μπορεί να απαιτήσουν τη διαγραφή και την εκ νέου δημιουργία του πορτοφολιού. Μην το χρησιμοποιείς για θεματοφυλακή παραγωγής μεγάλων ποσών ZEC χωρίς να διαβάσεις τις προειδοποιήσεις ασφαλείας στο [Βιβλίο του Zallet](https://zcash.github.io/zallet/).

---

## Με λίγα λόγια

- Το Zallet είναι ένα **πορτοφόλι RPC πλήρους κόμβου**, όχι ένα mobile light wallet και όχι ένας κόμβος συναίνεσης.
- Αντικαθιστά το μέρος του πορτοφολιού του `zcashd`. Το μέρος του κόμβου είναι το [Zebra](/zcash-tech/zebra-full-node) ή το [Zakura](/zcash-tech/zakura-node).
- Γραμμένο σε **Rust**, με διπλή άδεια χρήσης MIT / Apache-2.0, συντηρείται στο [zcash/zallet](https://github.com/zcash/zallet).
- Τελευταία δημοσιευμένη έκδοση: **v0.1.0-beta.4** (2 Νοεμβρίου 2026). Ακολουθεί τα [NU7](NU7.md) και χρειάζεται το `zebrad` **7.0.0 ή νεότερο**.
- Διαβάζει δεδομένα της αλυσίδας μέσω ενός backend, του **zebra**: `ReadStateService` στον κατάλογο κατάστασης ενός `zebrad` στον ίδιο υπολογιστή, καθώς και το JSON-RPC του Zebra. Το backend Zaino αφαιρέθηκε στην έκδοση v0.1.0-beta.4.
- Παρέχει ένα υποσύνολο του JSON-RPC που είναι συμβατό με το **zcashd**. Ορισμένες μέθοδοι άλλαξαν, ενώ ορισμένες παραλείφθηκαν σκόπιμα.
- Το υλικό των κλειδιών κρυπτογραφείται πάντα με **age**. Το ιστορικό συναλλαγών, οι διευθύνσεις και τα viewing keys αποθηκεύονται χωρίς κρυπτογράφηση στο `wallet.db`.
- Περιλαμβάνει δύο δυαδικά αρχεία σε ένα υπογεγραμμένο αρχείο: το `zallet` (εκκινητής) και το `zallet-zebra`. **Μόνο Linux** για συγχρονισμό πορτοφολιού: δεν εκτελείται backend αλυσίδας ακόμη σε macOS ή Windows.
- Το `zallet backup` (νέο στην beta.4) δημιουργεί ένα συνεπές στιγμιότυπο ενός πορτοφολιού που εκτελείται ή είναι σταματημένο.
- Επίσημη τεκμηρίωση: [Το Βιβλίο του Zallet](https://zcash.github.io/zallet/).

---

## Γιατί υπάρχει το Zallet

Το `zcashd` συνδύαζε έναν κόμβο συναίνεσης βασισμένο στο Bitcoin Core και ένα πορτοφόλι σε μία διεργασία. Αυτός ο σχεδιασμός έχει καταργηθεί.

| Ρόλος | Παλιά στοίβα | Τρέχουσα στοίβα |
|------|-----------|---------------|
| Συναίνεση / P2P | `zcashd` | Zebra (`zebrad`) ή Zakura |
| Πορτοφόλι / κλειδιά / υπόλοιπα | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Ευρετήριο light client | `lightwalletd` | Zaino ή `lightwalletd` |

Ο διαχωρισμός του πορτοφολιού από τον κόμβο σημαίνει ότι:

- Μπορείς να αλλάξεις το λογισμικό του κόμβου (Zebra έναντι Zakura) χωρίς να μετακινήσεις τα κλειδιά.
- Η σάρωση του πορτοφολιού και η εξουσία δαπάνης βρίσκονται σε μια διεργασία που μπορεί να ασφαλιστεί ξεχωριστά.
- Η σημασιολογία του RPC μπορεί να εξελιχθεί προς τους 32 λογαριασμούς του ZIP, τις Unified Addresses και τα PCZT, αντί να παραμείνει παγωμένη στις ιδιαιτερότητες του `zcashd`.

Το Zallet είναι το πορτοφόλι που προορίζεται για χειριστές που προηγουμένως χρησιμοποιούσαν το `zcashd` ως hot wallet, backend ανταλλακτηρίου, faucet ή πορτοφόλι πληρωμών εξόρυξης.

---

## Κατάσταση

Το Zallet βρίσκεται σε **beta**. Το Zallet v0.1.0-beta.2 (28 Ιουλίου 2026) καταγράφεται ως συμβατό με το Ironwood στον ανιχνευτή πορτοφολιών του [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ούτε αυτός ο ανιχνευτής ούτε το Βιβλίο του Zallet αναφέρουν το NU7.

Τι σημαίνει αυτό στην πράξη:

- Σε οποιαδήποτε beta μπορεί να προκύψουν αλλαγές που δεν είναι συμβατές. Ίσως χρειαστεί να διαγράψεις τον κατάλογο δεδομένων και να ξεκινήσεις ξανά.
- Δεν έχουν μεταφερθεί όλες οι RPC του πορτοφολιού `zcashd`.
- Η σημασιολογία ορισμένων μεθόδων που έχουν μεταφερθεί διαφέρει από το `zcashd`. Οι ενσωματώσεις πρέπει να διαβάσουν τη σελίδα [αλλαγές στη σημασιολογία](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Τα crates βρίσκονται υπό ανάπτυξη και δεν έχουν ελεγχθεί πλήρως.
- Το Zallet **δεν** είναι βιβλιοθήκη Rust. Δεν υπάρχουν εγγυήσεις αν βασιστείς σε αυτό ως τέτοια.

Στείλε σχόλια στα [GitHub issues](https://github.com/zcash/zallet/issues/new) ή στο κανάλι `#wallet-dev` του [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Έχει προγραμματιστεί μια μεταγενέστερη σταθερή φάση, όταν θα υπάρχουν οι προβλεπόμενες RPC. Τότε, οι καλούντες θα πρέπει να μεταβούν στις μεθόδους του Zallet, συμπεριλαμβανομένων των τεκμηριωμένων σημασιολογικών διαφορών.

---

## Αρχιτεκτονική

Το Zallet είναι χωρισμένο σε workspaces του Cargo, ώστε κάθε backend αλυσίδας να μπορεί να παρακολουθεί το δικό του γράφημα εξαρτήσεων. Από την έκδοση v0.1.0-beta.4, διατίθεται μόνο το backend zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Και τα δύο δυαδικά αρχεία ανοίγουν το ίδιο `wallet.db`. Μέχρι την έκδοση v0.1.0-beta.3 υπήρχε επίσης ένα backend `zallet-zaino`. Αν το `zallet.toml` σου αναφέρει `backend = "zaino"`, άλλαξέ το σε `backend = "zebra"`. Η βάση δεδομένων του πορτοφολιού δεν χρειάζεται μετάβαση και μπορείς να διαγράψεις τον παλιό φάκελο `zaino` από τον κατάλογο δεδομένων.

Το backend zebra διαβάζει απευθείας τη βάση δεδομένων κατάστασης του `zebrad`, επομένως χρειάζεται ένα `zebrad` που έχει δημιουργηθεί με τη λειτουργία `indexer` και τον κατάλογο κατάστασής του **στον ίδιο υπολογιστή**. Δεν υπάρχει υποστηριζόμενη ρύθμιση όπου ένα Zallet σε ένα κοντέινερ επικοινωνεί μέσω δικτύου με ένα `zebrad` σε άλλο, μέχρι να κυκλοφορήσει ένα backend μόνο για δίκτυο ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Τυπική εγκατάσταση:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Το Zallet είναι ένα **πορτοφόλι πλήρους κόμβου**: περιμένει να έχεις έναν τοπικό κόμβο επικύρωσης. Δεν είναι light client. Για light wallet και διακομιστές compact-block, δες τα [Zaino](/zcash-tech/zaino) και [Κόμβοι Lightwallet](/zcash-tech/lightwallet-nodes).

Η στοίβα compose [Z3](https://github.com/ZcashFoundation/z3) του Zcash Foundation εκτελεί μαζί το Zebra + το Zallet, με προαιρετικό αυτόνομο Zaino για εξωτερικά light client. Οι καρφιτσωμένες εικόνες του είναι παλαιότερες από το NU7 και την έκδοση Zallet beta.4: δες τη στοίβα [Z3](Z3_Stack.md) πριν τη χρησιμοποιήσεις.

---

## Λογαριασμοί, διευθύνσεις και κλειδιά

Το Zallet βασίζεται σε λογαριασμούς 32 του ZIP, όχι στον έναν έμμεσο λογαριασμό του `zcashd`.

- Ένα πορτοφόλι μπορεί να περιέχει **πολλαπλές μνημονικές φράσεις BIP 39**. Κάθε μνημονική φράση είναι ανεξάρτητη ρίζα δαπάνης, με αναγνωριστικό ένα **αποτύπωμα seed** (`zip32seedfp1…`).
- Οι **λογαριασμοί** παράγονται από ένα seed με δείκτη λογαριασμού 32 του ZIP. Μέσα σε μία παρουσία του Zallet έχουν επίσης ένα τοπικό **UUID**. Η φορητή ταυτότητα ενός λογαριασμού είναι το `(seedfp, account index)`.
- Οι διευθύνσεις είναι **Unified Addresses 316 του ZIP**, που παράγονται με το `z_getaddressforaccount`. Ένας λογαριασμός μπορεί να έχει πολλές διαφοροποιημένες διευθύνσεις· οι θωρακισμένοι δέκτες δεν μπορούν να συσχετιστούν on-chain.
- Τα εισαγόμενα spending keys (`z_importkey`) και οι διευθύνσεις μόνο για παρακολούθηση (`z_importaddress`) γίνονται λογαριασμοί UUID που δεν καλύπτονται από καμία μνημονική φράση.
- Μπορείς να εξαγάγεις και να εισαγάγεις viewing keys (`z_exportviewingkey`, `z_importviewingkey`), συμπεριλαμβανομένων των ενοποιημένων full viewing keys και incoming viewing keys.

Το `getnewaddress` δεν έχει υλοποιηθεί. Χρησιμοποίησε τα `z_getnewaccount` και `z_getaddressforaccount`.

Αν είναι ενεργοποιημένο το `keystore.require_backup` (η μορφή μετά τη μετάβαση του `zcashd``walletrequirebackup`), το Zallet αρνείται να παραγάγει νέα εξουσία δαπάνης από μνημονική φράση της οποίας το αντίγραφο ασφαλείας δεν έχει επιβεβαιωθεί.

---

## Κρυπτογράφηση και αντίγραφα ασφαλείας

Το υλικό των κλειδιών είναι **πάντα** κρυπτογραφημένο. Δεν υπάρχει μη κρυπτογραφημένη λειτουργία και δεν υπάρχει RPC `encryptwallet` — αυτή η μέθοδος `zcashd` δεν υποστηρίχθηκε ποτέ πλήρως.

- Κατά τη ρύθμιση δημιουργείται μια ταυτότητα **age**, με προεπιλεγμένη διαδρομή `{datadir}/encryption-identity.txt`.
- Οι μνημονικές φράσεις και τα εισαγόμενα spending keys αποθηκεύονται ως κρυπτοκείμενα age στο `wallet.db`.
- Η υπόλοιπη βάση δεδομένων **δεν** είναι κρυπτογραφημένη. Το ιστορικό, οι διευθύνσεις και τα viewing keys είναι αναγνώσιμα αν κάποιος αποκτήσει το αρχείο.
- Μπορείς να προστατεύσεις την ταυτότητα με φράση πρόσβασης (`generate-encryption-identity -p`). Ξεκλείδωσέ την με το RPC `walletpassphrase` και κλείδωσέ την με το `walletlock`.
- Αν χάσεις το αρχείο ταυτότητας ή τη φράση πρόσβασής του, δεν θα μπορείς να ανακτήσεις τα spending keys. Κράτησε αντίγραφα ασφαλείας της ταυτότητας, κάθε μνημονικής φράσης και, ξεχωριστά και κρυπτογραφημένο, οποιουδήποτε αντιγράφου `wallet.db` διατηρείς.

Η χειροκίνητη αντιγραφή του `wallet.db` ενώ εκτελείται το Zallet δεν είναι ασφαλής μέθοδος δημιουργίας αντιγράφου ασφαλείας: η SQLite μπορεί να καταστραφεί. Από την έκδοση v0.1.0-beta.4, χρησιμοποίησε την εντολή [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Δημιουργεί ένα συνεπές ως προς τις συναλλαγές στιγμιότυπο, με ελεγμένη ακεραιότητα, ενός πορτοφολιού που εκτελείται ή είναι σταματημένο. Αν του δώσεις έναν κατάλογο, ονομάζει το αρχείο `zallet-wallet-backup-<UTC time>.db` και δεν αντικαθιστά ποτέ υπάρχον αρχείο. Αν οι συνεχείς εγγραφές στο πορτοφόλι (για παράδειγμα κατά τον αρχικό συγχρονισμό) επανεκκινούν συνεχώς την αντιγραφή, σταματά και εμφανίζει μήνυμα σφάλματος μετά από 10 λεπτά: δοκίμασε ξανά αργότερα ή σταμάτησε πρώτα το πορτοφόλι. Το αντίγραφο ασφαλείας **δεν** περιλαμβάνει το αρχείο ταυτότητας age. Κράτησε αντίγραφο αυτού του αρχείου και φύλαξέ το χωριστά από τα αντίγραφα ασφαλείας της βάσης δεδομένων, γιατί όποιος έχει και τα δύο μπορεί να αποκρυπτογραφήσει τα κλειδιά.

---

## JSON-RPC

Το Zallet υλοποιεί ένα υποσύνολο των RPC πορτοφολιού του `zcashd` μέσω HTTP με Basic auth. Κάνε bind στη loopback. Για απομακρυσμένη χρήση, χρησιμοποίησε κρυπτογραφημένο tunnel. Υπάρχει το `rpc.allow_insecure_remote_bind` και δεν είναι ασφαλές.

Σημαντικές διαφορές από το `zcashd`:

- Τα πεδία υπολοίπου στο `getwalletinfo` είναι κενά. Χρησιμοποίησε τα `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Τα τέλη ακολουθούν το **ZIP 317**. Δεν υπάρχει `settxfee`.
- Η δημιουργία συναλλαγών δαπάνης μεταφέρεται στα **PCZT** (Partially Created Zcash Transactions, ZIP 374). RPC PCZT προστέθηκαν στη σειρά beta.
- Ένα καθολικό **κλείδωμα συγχρονισμού** αποκλείει τα RPC υπολοίπου και δαπάνης όσο το πορτοφόλι συγχρονίζεται ή ανακάμπτει από αναδιοργάνωση (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Στις μεθόδους που παραλείφθηκαν σκόπιμα περιλαμβάνονται τα `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` και `encryptwallet`. Οι αντικαταστάσεις αναφέρονται στο Βιβλίο του [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Απαιτήσεις και γνωστά ζητήματα

Από τη σελίδα βιβλίου [Zebra για το Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Ταίριαξε τις εκδόσεις.** Το Zallet 0.1.0-beta.3 διαβάζει μορφή βάσης δεδομένων 28, την οποία γράφει το Zebra 6.x. Το Zebra 7.0.0 γράφει τη μορφή 29, επομένως το backend `zebra` της beta.3 δεν μπορεί να διαβάσει την κατάστασή του (ο οδηγός αναβάθμισης του Zebra αναφέρει ότι το backend `zaino` δεν επηρεάζεται). Το NU7 χρειάζεται το Zebra 7.0.0 ή νεότερο, επομένως έλεγξε τις σημειώσεις έκδοσης του Zallet για την υποστηριζόμενη έκδοση Zebra προτού αναβαθμίσεις οποιοδήποτε από τα δύο.
- **Ίδιος υπολογιστής.** Το Zallet διαβάζει απευθείας τον κατάλογο cache του zebrad, επομένως πρέπει να εκτελείται στον ίδιο υπολογιστή με το zebrad. Ένα απομακρυσμένο backend είναι μόνο πρόταση ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Δημιουργία ευρετηριαστή.** Το zebrad πρέπει να έχει δημιουργηθεί με τη λειτουργία `indexer`. Τα δυαδικά αρχεία έκδοσης και οι δημοσιευμένες εικόνες Docker δεν την περιλαμβάνουν. Χωρίς αυτήν, το Zallet ξεκινά, αλλά διαβάζει ένα κενό ευρετήριο συναλλαγών δαπάνης.
- **Κράτησε τον ευρετηριαστή ιδιωτικό.** Η υπηρεσία gRPC του ευρετηριαστή δεν διαθέτει έλεγχο ταυτότητας. Κάνε bind στη loopback (το βιβλίο χρησιμοποιεί 127.0.0.1:8230, με JSON-RPC στο 127.0.0.1:8232).
- **Backends.** Το βιβλίο αναφέρει ότι από την έκδοση μετά την beta.3, το Zebra είναι το μόνο backend αλυσίδας του Zallet. Το backend Zaino που περιγράφεται παρακάτω αφορά την beta.3 και παλαιότερες εκδόσεις.

---

## Ξεκινώντας

Οι επίσημοι τρόποι εγκατάστασης (πακέτα Debian, Docker, δυαδικά αρχεία έκδοσης) βρίσκονται στον [οδηγό εγκατάστασης](https://zcash.github.io/zallet/guide/installation/index.html). Τα αρχεία έκδοσης ονομάζονται `zallet-v<version>-linux-<amd64|arm64>.tar.gz` και περιέχουν τα `zallet` και `zallet-zebra`. Οι εικόνες Docker δημοσιεύονται ως `zodlinc/zallet`.

Ελάχιστη ροή δημιουργίας νέου πορτοφολιού:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Όρισε στο `[indexer]` το τοπικό endpoint JSON-RPC του `zebrad` με το `validator_address`. Είναι απαραίτητο και δεν έχει προεπιλεγμένη τιμή το localhost. Το backend zebra χρειάζεται επίσης το `[indexer.read_state_service]` και ένα `zebrad` 7.0.0 ή νεότερο, που έχει δημιουργηθεί με τη λειτουργία `indexer` και του οποίου ο κατάλογος κατάστασης βρίσκεται στον ίδιο υπολογιστή, ώστε το Zallet να μπορεί να διαβάζει απευθείας την κατάσταση της αλυσίδας. Το `indexer.db_path` ρύθμιζε μόνο το καταργημένο backend Zaino: τώρα αγνοείται και εμφανίζεται προειδοποίηση.

Μπορείς να δημιουργήσεις αναπαραγώγιμες εικόνες με το [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, αποθήκη εικόνων containerd, GNU Make).

---

## Μετάβαση από το zcashd

Κράτησε τον παλιό κατάλογο δεδομένων `zcashd` μέχρι να επιβεβαιώσεις τα υπόλοιπα και να δοκιμάσεις την επαναφορά.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

Το `migrate-zcashd-wallet` υπάρχει μόνο σε εκδόσεις που έχουν δημιουργηθεί με τη λειτουργία `zcashd-import`. Για την ανάγνωση του `wallet.dat` χρειάζεται το `db_dump` από την Berkeley DB 6.2, την έκδοση που χρησιμοποιούσε το `zcashd`.

Βήμα προς βήμα σημειώσεις για χειριστές: [Οδηγός μετάβασης: από το zcashd στο Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Πώς σχετίζεται το Zallet με άλλο λογισμικό

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Τι είναι | Πορτοφόλι RPC πλήρους κόμβου | Διακομιστής με προτεραιότητα στα θωρακισμένα | Πορτοφόλια τελικών χρηστών | Κόμβος συναίνεσης | Ευρετηριαστής / αντικατάσταση του lightwalletd |
| Τι αντικαθιστά | Το πορτοφόλι του `zcashd` | Δεν είναι άμεσος κλώνος του `zcashd` | Mobile/desktop εφαρμογές | Κόμβος `zcashd` | `lightwalletd` |
| Χρειάζεται τοπικό κόμβο | Ναι | Ναι (Zebra από προεπιλογή) | Όχι (light client) | Είναι ο ίδιος ο κόμβος | Ναι |
| Συμβατότητα RPC του zcashd | Σχεδιάστηκε ως τρόπος συμβατότητας | Μόνο ένα μικρό, επιλεγμένο υποσύνολο | Δεν εφαρμόζεται | Μερική / λειτουργία συμβατότητας Zakura | Διαφορετικό API |
| Μοντέλο θεματοφυλακής | Ο χειριστής έχει τα κλειδιά στο `wallet.db` | Διακομιστής με ανάκτηση από seed | Κλειδιά στη συσκευή του χρήστη | Δεν έχει πορτοφόλι | Δεν έχει κλειδιά |

Τα Zallet και **zecd** μπορούν και τα δύο να λειτουργούν μπροστά από το Zebra. Επίλεξε το Zallet όταν χρειάζεσαι τη διεπαφή πορτοφολιού του `z_*` και έναν τρόπο μετάβασης από το `wallet.dat`. Επίλεξε το zecd όταν θέλεις έναν διακομιστή με προτεραιότητα στα θωρακισμένα, που ρητά δεν είναι κλώνος του `zcashd`.

Υπάρχει ξεχωριστό καταναλωτικό προϊόν στο [zallet.io](https://www.zallet.io/) που χρησιμοποιεί το ίδιο όνομα. Αυτή η εφαρμογή δεν είναι το συγκεκριμένο έργο.

---

## Σχετικές σελίδες

- [Πλήρεις κόμβοι](/zcash-tech/full-nodes) — τα Zebra, Zakura και ο παλιός κόμβος `zcashd`
- [Zebra Πλήρης κόμβος](/zcash-tech/zebra-full-node) — ο κόμβος από τον οποίο διαβάζει το προεπιλεγμένο backend του Zallet
- [Zakura Κόμβος](/zcash-tech/zakura-node) — εναλλακτικός κόμβος επικύρωσης
- [Zaino](/zcash-tech/zaino) — ευρετηριαστής και διακομιστής light client (δεν είναι πλέον backend Zallet από την beta.4)
- [Στοίβα Z3](Z3_Stack.md) — στοίβα compose των Zebra + Zallet
- [zecd](/zcash-tech/zecd) — άλλη σχεδίαση διακομιστή πορτοφολιού σε librustzcash
- [Zcash Συγχρονισμός πορτοφολιού](/zcash-tech/zcash-wallet-syncing) — πώς τα θωρακισμένα πορτοφόλια σαρώνουν την αλυσίδα
- [Viewing Keys](/zcash-tech/viewing-keys)

## Πόροι

- [Το Zallet βιβλίο](https://zcash.github.io/zallet/)
- [zcash/zallet στο GitHub](https://github.com/zcash/zallet)
- [Κυκλοφορίες](https://github.com/zcash/zallet/releases) · [αρχείο αλλαγών v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [τροποποιημένη σημασιολογία JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub οδηγός μετάβασης](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry οδηγός Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet στοίβα compose)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
