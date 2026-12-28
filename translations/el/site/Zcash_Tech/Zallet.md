<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Επεξεργασία σελίδας"/>
</a>

# Zallet

Το Zallet είναι ένα πορτοφόλι πλήρους κόμβου Zcash γραμμένο σε Rust. Αντικαθιστά το πορτοφόλι που ήταν ενσωματωμένο στο `zcashd`. Αφού το `zcashd` έφτασε στη διακοπή υποστήριξης στις 18 Ιουλίου 2026, στο ύψος μπλοκ 3417100, οι λειτουργίες συναίνεσης και πορτοφολιού διαχωρίστηκαν: τα **Zebra** ή **Zakura** επικυρώνουν την αλυσίδα και το **Zallet** διατηρεί τα κλειδιά, σαρώνει note και παρέχει το JSON-RPC του πορτοφολιού.

Το Zallet βρίσκεται αυτήν τη στιγμή σε **beta**. Δεν έχει ελεγχθεί πλήρως. Οι αλλαγές που δεν διατηρούν τη συμβατότητα μπορεί να απαιτήσουν διαγραφή και εκ νέου δημιουργία του πορτοφολιού. Μην το χρησιμοποιείς για φύλαξη μεγάλων ποσών ZEC σε περιβάλλον παραγωγής χωρίς να διαβάσεις τις προειδοποιήσεις ασφαλείας στο [Βιβλίο του Zallet](https://zcash.github.io/zallet/).

---

## Με λίγα λόγια

- Το Zallet είναι ένα **πορτοφόλι RPC πλήρους κόμβου**, όχι ένα light wallet για κινητά ούτε ένας κόμβος συναίνεσης.
- Αντικαθιστά το κομμάτι του πορτοφολιού στο `zcashd`. Το κομμάτι του κόμβου είναι το [Zebra](/zcash-tech/zebra-full-node) ή το [Zakura](/zcash-tech/zakura-node).
- Είναι γραμμένο σε **Rust** και διατίθεται με διπλή άδεια MIT / Apache-2.0. Συντηρείται στο [zcash/zallet](https://github.com/zcash/zallet).
- Τελευταία δημοσιευμένη έκδοση: **v0.1.0-beta.4** (2 Νοεμβρίου 2026). Ακολουθεί το [NU7](NU7.md) και χρειάζεται το `zebrad` **7.0.0 ή νεότερη έκδοση**.
- Διαβάζει δεδομένα αλυσίδας μέσω ενός backend, του **zebra**: `ReadStateService` στον κατάλογο κατάστασης ενός `zebrad` στον ίδιο υπολογιστή, καθώς και το JSON-RPC του Zebra. Το backend Zaino αφαιρέθηκε στην έκδοση v0.1.0-beta.4.
- Παρέχει ένα υποσύνολο **JSON-RPC συμβατό με το zcashd**. Ορισμένες μέθοδοι έχουν αλλάξει και άλλες παραλείφθηκαν σκόπιμα.
- Το υλικό κλειδιών κρυπτογραφείται πάντα με **age**. Το ιστορικό συναλλαγών, οι διευθύνσεις και τα viewing key αποθηκεύονται χωρίς κρυπτογράφηση στο `wallet.db`.
- Περιλαμβάνει δύο εκτελέσιμα αρχεία σε ένα υπογεγραμμένο αρχείο: το `zallet` (εκκινητής) και το `zallet-zebra`. **Μόνο το Linux** για συγχρονισμό πορτοφολιού: δεν εκτελείται ακόμη backend αλυσίδας σε macOS ή Windows.
- Το `zallet backup` (νέο στην έκδοση beta.4) δημιουργεί συνεπές στιγμιότυπο ενός πορτοφολιού που εκτελείται ή είναι σταματημένο.
- Επίσημη τεκμηρίωση: [Βιβλίο του Zallet](https://zcash.github.io/zallet/).

---

## Γιατί υπάρχει το Zallet

Το `zcashd` συνδύαζε σε μία διεργασία έναν κόμβο συναίνεσης βασισμένο στο Bitcoin Core και ένα πορτοφόλι. Αυτός ο σχεδιασμός έχει καταργηθεί.

| Ρόλος | Παλιά στοίβα | Τρέχουσα στοίβα |
|------|-----------|---------------|
| Συναίνεση / P2P | `zcashd` | Zebra (`zebrad`) ή Zakura |
| Πορτοφόλι / κλειδιά / υπόλοιπα | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Ευρετηριαστής light client | `lightwalletd` | Zaino ή `lightwalletd` |

Ο διαχωρισμός του πορτοφολιού από τον κόμβο σημαίνει ότι:

- Μπορείς να αλλάξεις το λογισμικό κόμβου (Zebra ή Zakura) χωρίς να μετακινήσεις τα κλειδιά.
- Η σάρωση του πορτοφολιού και η εξουσία δαπάνης βρίσκονται σε διεργασία που μπορεί να ασφαλιστεί ξεχωριστά.
- Η σημασιολογία RPC μπορεί να εξελίσσεται προς τους 32 λογαριασμούς του ZIP, τις Unified Addresses και τα PCZT, αντί να παραμένει παγωμένη στις ιδιορρυθμίες του `zcashd`.

Το Zallet είναι το πορτοφόλι για τους χειριστές που προηγουμένως εκτελούσαν το `zcashd` ως hot wallet, backend ανταλλακτηρίου, faucet ή πορτοφόλι πληρωμών εξόρυξης.

---

## Κατάσταση

Το Zallet είναι σε **beta**.

Στην πράξη, αυτό σημαίνει ότι:

- Αλλαγές που δεν διατηρούν τη συμβατότητα μπορούν να γίνουν σε οποιαδήποτε beta. Ίσως χρειαστεί να διαγράψεις τον κατάλογο δεδομένων και να ξεκινήσεις ξανά.
- Δεν έχουν μεταφερθεί όλα τα RPC πορτοφολιού του `zcashd`.
- Η σημασιολογία ορισμένων μεταφερμένων μεθόδων διαφέρει από εκείνη του `zcashd`. Οι ενσωματώσεις πρέπει να διαβάσουν τη [σελίδα αλλαγών στη σημασιολογία](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Τα crates βρίσκονται υπό ανάπτυξη και δεν έχουν ελεγχθεί πλήρως.
- Το Zallet **δεν** είναι βιβλιοθήκη Rust. Δεν υπάρχουν εγγυήσεις αν βασιστείς σε αυτό ως τέτοια.

Στείλε σχόλια στα [GitHub ζητήματα](https://github.com/zcash/zallet/issues/new) ή στο κανάλι `#wallet-dev` του [Zcash Έρευνας και Ανάπτυξης Discord](https://discord.gg/xpzPR53xtU).

Σχεδιάζεται μια σταθερή έκδοση αργότερα, όταν θα υπάρχει η προβλεπόμενη επιφάνεια RPC. Τότε, οι εφαρμογές θα πρέπει να μεταβούν στις μεθόδους του Zallet, συμπεριλαμβανομένων των τεκμηριωμένων σημασιολογικών διαφορών.

---

## Αρχιτεκτονική

Το Zallet χωρίζεται σε χώρους εργασίας Cargo, ώστε κάθε backend αλυσίδας να μπορεί να παρακολουθεί το δικό του γράφημα εξαρτήσεων. Από την έκδοση v0.1.0-beta.4 περιλαμβάνεται μόνο το backend zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Και τα δύο εκτελέσιμα αρχεία ανοίγουν το ίδιο `wallet.db`. Μέχρι την έκδοση v0.1.0-beta.3 υπήρχε επίσης backend `zallet-zaino`. Αν το `zallet.toml` σου αναφέρει `backend = "zaino"`, άλλαξέ το σε `backend = "zebra"`. Η βάση δεδομένων του πορτοφολιού δεν χρειάζεται μετάβαση και μπορείς να διαγράψεις τον παλιό φάκελο `zaino` από τον κατάλογο δεδομένων.

Το backend zebra διαβάζει απευθείας τη βάση δεδομένων κατάστασης του `zebrad`, επομένως χρειάζεται ένα `zebrad` που έχει δημιουργηθεί με τη δυνατότητα `indexer` και τον κατάλογο κατάστασής του **στον ίδιο υπολογιστή**. Δεν υποστηρίζεται ρύθμιση όπου ένα Zallet σε ένα container επικοινωνεί μέσω δικτύου με ένα `zebrad` σε άλλο, μέχρι να προστεθεί backend που λειτουργεί μόνο μέσω δικτύου ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Το Zallet είναι ένα **πορτοφόλι πλήρους κόμβου**: χρειάζεται έναν τοπικό κόμβο επικύρωσης. Δεν είναι light client. Για light wallet και διακομιστές compact block, δες τα [Zaino](/zcash-tech/zaino) και [Κόμβοι Lightwallet](/zcash-tech/lightwallet-nodes).

Η στοίβα compose Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) εκτελεί μαζί τα Zebra + Zallet, με προαιρετικό αυτόνομο Zaino για εξωτερικούς light client. Οι σταθερές εκδόσεις των images της είναι παλαιότερες από τα NU7 και Zallet beta.4: δες τη σελίδα [Στοίβα Z3](Z3_Stack.md) πριν τη χρησιμοποιήσεις.

---

## Λογαριασμοί, διευθύνσεις και κλειδιά

Το Zallet βασίζεται στους λογαριασμούς ZIP 32 και όχι στον μοναδικό έμμεσο λογαριασμό του `zcashd`.

- Ένα πορτοφόλι μπορεί να περιέχει **πολλαπλές μνημονικές φράσεις BIP 39**. Κάθε φράση είναι ανεξάρτητη ρίζα δαπανών, που αναγνωρίζεται από ένα **αποτύπωμα seed** (`zip32seedfp1…`).
- Οι **λογαριασμοί** παράγονται από ένα seed με δείκτη λογαριασμού ZIP 32. Μέσα σε μία εγκατάσταση Zallet, έχουν επίσης ένα τοπικό **UUID**. Η φορητή ταυτότητα ενός λογαριασμού είναι `(seedfp, account index)`.
- Οι διευθύνσεις είναι **Unified Addresses ZIP 316**, που παράγονται με το `z_getaddressforaccount`. Ένας λογαριασμός μπορεί να έχει πολλές διαφοροποιημένες διευθύνσεις· οι θωρακισμένοι δέκτες δεν είναι συσχετίσιμοι on-chain.
- Τα εισαγόμενα spending key (`z_importkey`) και οι διευθύνσεις μόνο για παρακολούθηση (`z_importaddress`) γίνονται λογαριασμοί UUID που δεν καλύπτονται από καμία μνημονική φράση.
- Μπορείς να εξάγεις και να εισαγάγεις viewing key (`z_exportviewingkey`, `z_importviewingkey`), συμπεριλαμβανομένων των ενοποιημένων full viewing key και incoming viewing key.

Το `getnewaddress` δεν έχει υλοποιηθεί. Χρησιμοποίησε τα `z_getnewaccount` και `z_getaddressforaccount`.

Αν είναι ενεργοποιημένο το `keystore.require_backup` (η μεταφερμένη μορφή του `zcashd` `walletrequirebackup`), το Zallet αρνείται να παράγει νέα εξουσία δαπανών από μνημονική φράση της οποίας δεν έχει επιβεβαιωθεί το αντίγραφο ασφαλείας.

---

## Κρυπτογράφηση και αντίγραφα ασφαλείας

Το υλικό κλειδιών είναι **πάντα** κρυπτογραφημένο. Δεν υπάρχει μη κρυπτογραφημένη λειτουργία ούτε RPC `encryptwallet` — αυτή η μέθοδος `zcashd` δεν υποστηρίχθηκε ποτέ πλήρως.

- Η αρχική ρύθμιση δημιουργεί μια ταυτότητα **age**, με προεπιλεγμένη διαδρομή `{datadir}/encryption-identity.txt`.
- Οι μνημονικές φράσεις και τα εισαγόμενα spending key αποθηκεύονται ως κρυπτοκείμενα age στο `wallet.db`.
- Η υπόλοιπη βάση δεδομένων **δεν** είναι κρυπτογραφημένη. Το ιστορικό, οι διευθύνσεις και τα viewing key είναι αναγνώσιμα αν κάποιος αποκτήσει το αρχείο.
- Μπορείς να προστατεύσεις την ταυτότητα με φράση πρόσβασης (`generate-encryption-identity -p`). Ξεκλείδωσέ την με το RPC `walletpassphrase` και κλείδωσέ την με το `walletlock`.
- Αν χάσεις το αρχείο ταυτότητας ή τη φράση πρόσβασής του, τα spending key δεν ανακτώνται. Δημιούργησε αντίγραφα ασφαλείας της ταυτότητας, κάθε μνημονικής φράσης και, ξεχωριστά και κρυπτογραφημένα, κάθε αντιγράφου `wallet.db` που διατηρείς.

Η χειροκίνητη αντιγραφή του `wallet.db` ενώ εκτελείται το Zallet δεν είναι ασφαλής δημιουργία αντιγράφου ασφαλείας: η SQLite μπορεί να αλλοιωθεί. Από την έκδοση v0.1.0-beta.4, χρησιμοποίησε την εντολή [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Δημιουργεί ένα στιγμιότυπο με συνεπείς συναλλαγές και ελεγμένη ακεραιότητα, είτε το πορτοφόλι εκτελείται είτε είναι σταματημένο. Αν ορίσεις έναν κατάλογο, ονομάζει το αρχείο `zallet-wallet-backup-<UTC time>.db` και δεν αντικαθιστά ποτέ υπάρχον αρχείο. Αν οι συνεχείς εγγραφές του πορτοφολιού (για παράδειγμα, κατά τον αρχικό συγχρονισμό) επανεκκινούν συνεχώς την αντιγραφή, η διαδικασία διακόπτεται με σαφές μήνυμα σφάλματος μετά από δέκα λεπτά: δοκίμασε ξανά αργότερα ή σταμάτησε πρώτα το πορτοφόλι. Το αντίγραφο ασφαλείας **δεν** περιλαμβάνει το αρχείο ταυτότητας age. Δημιούργησε αντίγραφο αυτού του αρχείου μία φορά και φύλαξέ το χωριστά από τα αντίγραφα ασφαλείας της βάσης δεδομένων, επειδή όποιος έχει και τα δύο μπορεί να αποκρυπτογραφήσει τα κλειδιά.

---

## JSON-RPC

Το Zallet υλοποιεί ένα υποσύνολο των RPC πορτοφολιού του `zcashd` μέσω HTTP με βασική αυθεντικοποίηση. Κάνε τη σύνδεση να ακούει στη loopback. Για απομακρυσμένη χρήση, πέρασε μέσα από κρυπτογραφημένη σήραγγα. Υπάρχει το `rpc.allow_insecure_remote_bind` και δεν είναι ασφαλές.

Σημαντικές διαφορές από το `zcashd`:

- Τα πεδία υπολοίπου στο `getwalletinfo` είναι κενά. Χρησιμοποίησε τα `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Τα τέλη ακολουθούν το **ZIP 317**. Δεν υπάρχει `settxfee`.
- Η δημιουργία δαπανών μεταφέρεται σταδιακά στα **PCZT** (Partially Created Zcash Transactions, ZIP 374). Τα RPC PCZT προστέθηκαν στη σειρά beta.
- Ένα καθολικό **κλείδωμα συγχρονισμού** εμποδίζει τα RPC υπολοίπου και δαπανών όσο το πορτοφόλι αναπληρώνει τα δεδομένα του ή ανακάμπτει από αναδιοργάνωση (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Οι μέθοδοι που παραλείφθηκαν σκόπιμα περιλαμβάνουν τα `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` και `encryptwallet`. Οι αντικαταστάσεις αναφέρονται στο [Βιβλίο του Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Απαιτήσεις και γνωστά προβλήματα

Από τη σελίδα του βιβλίου [Zebra σχετικά με το Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Ταίριαξε τις εκδόσεις.** Το Zallet 0.1.0-beta.4 ακολουθεί το NU7 και το backend `zebra` του απαιτεί το zebrad 7.0.0 ή νεότερη έκδοση ([σημειώσεις έκδοσης](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Οι παλαιότερες beta (0.1.0-beta.3) διαβάζουν τη μορφή βάσης δεδομένων 28 που γράφει το Zebra 6.x και δεν μπορούν να διαβάσουν την κατάσταση μορφής 29 που γράφει το Zebra 7.0.0.
- **Ίδιος υπολογιστής.** Το Zallet διαβάζει απευθείας τον κατάλογο cache του zebrad, επομένως πρέπει να εκτελείται στον ίδιο υπολογιστή με το zebrad. Ένα απομακρυσμένο backend είναι μόνο πρόταση ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Δημιουργία του ευρετηριαστή.** Το zebrad πρέπει να έχει δημιουργηθεί με τη δυνατότητα `indexer`. Τα εκτελέσιμα αρχεία εκδόσεων και τα δημοσιευμένα images Docker δεν την περιλαμβάνουν. Χωρίς αυτήν, το Zallet ξεκινά αλλά διαβάζει ένα κενό ευρετήριο συναλλαγών δαπανών.
- **Διατήρησε τον ευρετηριαστή ιδιωτικό.** Η υπηρεσία gRPC του ευρετηριαστή δεν έχει αυθεντικοποίηση. Κάνε τη σύνδεσή της να ακούει στη loopback (το βιβλίο χρησιμοποιεί 127.0.0.1:8230, με JSON-RPC στο 127.0.0.1:8232).
- **Backends.** Από την έκδοση 0.1.0-beta.4, το Zebra είναι το μοναδικό backend αλυσίδας του Zallet. Το backend Zaino αφαιρέθηκε.

---

## Ξεκίνημα

Οι επίσημες μέθοδοι εγκατάστασης (πακέτα Debian, Docker, εκτελέσιμα αρχεία εκδόσεων) περιγράφονται στον [οδηγό εγκατάστασης](https://zcash.github.io/zallet/guide/installation/index.html). Τα αρχεία εκδόσεων ονομάζονται `zallet-v<version>-linux-<amd64|arm64>.tar.gz` και περιέχουν τα `zallet` και `zallet-zebra`. Τα images Docker δημοσιεύονται ως `zodlinc/zallet`.

Ελάχιστη διαδικασία δημιουργίας νέου πορτοφολιού:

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

Κατεύθυνε το `[indexer]` στο τοπικό τελικό σημείο JSON-RPC του `zebrad` με το `validator_address`. Είναι υποχρεωτικό και δεν έχει ως προεπιλογή το localhost. Το backend zebra χρειάζεται επίσης το `[indexer.read_state_service]` και ένα `zebrad` 7.0.0 ή νεότερο, δημιουργημένο με τη δυνατότητα `indexer`, με τον κατάλογο κατάστασής του στον ίδιο υπολογιστή, ώστε το Zallet να μπορεί να διαβάζει απευθείας την κατάσταση της αλυσίδας. Το `indexer.db_path` ρύθμιζε μόνο το καταργημένο backend Zaino· πλέον αγνοείται και εμφανίζεται προειδοποίηση.

Μπορείς να δημιουργήσεις αναπαραγώγιμα images με τα [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, αποθήκευση images containerd, GNU Make).

---

## Μετάβαση από το zcashd

Κράτησε τον παλιό κατάλογο δεδομένων του `zcashd` μέχρι να επιβεβαιώσεις τα υπόλοιπα και να δοκιμάσεις την επαναφορά.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

Το `migrate-zcashd-wallet` υπάρχει μόνο σε εκδόσεις που έχουν δημιουργηθεί με τη δυνατότητα `zcashd-import`. Για να διαβάσεις το `wallet.dat` χρειάζεσαι το `db_dump` από το **Berkeley DB 6.2**, την έκδοση που χρησιμοποιούσε το `zcashd`.

Βήμα προς βήμα σημειώσεις για χειριστές: [Οδηγός μετάβασης: zcashd σε Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Πώς σχετίζεται το Zallet με άλλο λογισμικό

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Τι είναι | Πορτοφόλι RPC πλήρους κόμβου | Διακομιστής με προτεραιότητα στα θωρακισμένα | Πορτοφόλια τελικών χρηστών | Κόμβος συναίνεσης | Ευρετηριαστής / αντικατάσταση του lightwalletd |
| Τι αντικαθιστά | Πορτοφόλι του `zcashd` | Δεν είναι άμεσο αντίγραφο του `zcashd` | Εφαρμογές κινητού/υπολογιστή | Κόμβος του `zcashd` | `lightwalletd` |
| Χρειάζεται τοπικό κόμβο | Ναι | Ναι (το Zebra από προεπιλογή) | Όχι (light client) | Είναι ο ίδιος ο κόμβος | Ναι |
| Συμβατότητα RPC του zcashd | Σχεδιάστηκε ως διαδρομή συμβατότητας | Μόνο ένα μικρό, επιλεγμένο υποσύνολο | Δεν εφαρμόζεται | Μερική / λειτουργία συμβατότητας Zakura | Διαφορετικό API |
| Μοντέλο φύλαξης | Ο χειριστής διατηρεί τα κλειδιά στο `wallet.db` | Διακομιστής με seed για ανάκτηση | Κλειδιά στη συσκευή του χρήστη | Χωρίς πορτοφόλι | Χωρίς κλειδιά |

Τα Zallet και **zecd** μπορούν και τα δύο να τοποθετηθούν μπροστά από το Zebra. Επίλεξε το Zallet όταν χρειάζεσαι την επιφάνεια πορτοφολιού του `z_*` και μια διαδρομή μετάβασης από το `wallet.dat`. Επίλεξε το zecd όταν θέλεις έναν διακομιστή με προτεραιότητα στα θωρακισμένα, ο οποίος δεν είναι ρητά αντίγραφο του `zcashd`.

---

## Σχετικές σελίδες

- [Πλήρεις κόμβοι](/zcash-tech/full-nodes) — Zebra, Zakura και ο καταργημένος κόμβος `zcashd`
- [Πλήρης κόμβος Zebra](/zcash-tech/zebra-full-node) — το προεπιλεγμένο backend που διαβάζει ο κόμβος του Zallet
- [Κόμβος Zakura](/zcash-tech/zakura-node) — εναλλακτικός κόμβος επικύρωσης
- [Zaino](/zcash-tech/zaino) — ευρετηριαστής και διακομιστής light client (δεν είναι πλέον backend Zallet από την beta.4)
- [Στοίβα Z3](Z3_Stack.md) — στοίβα compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — άλλος σχεδιασμός διακομιστή πορτοφολιού στο librustzcash
- [Zcash Συγχρονισμός πορτοφολιών](/zcash-tech/zcash-wallet-syncing) — πώς τα θωρακισμένα πορτοφόλια σαρώνουν την αλυσίδα
- [Κλειδιά προβολής](/zcash-tech/viewing-keys)

## Πόροι

- [Βιβλίο του Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet στο GitHub](https://github.com/zcash/zallet)
- [Εκδόσεις](https://github.com/zcash/zallet/releases) · [αρχείο αλλαγών v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Αλλαγές στη σημασιολογία JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Οδηγός μετάβασης ZecHub](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Οδηγός Pi για το ZecHub Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (στοίβα compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Έρευνας και Ανάπτυξης Zcash Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
