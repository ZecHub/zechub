<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Επεξεργασία σελίδας"/>
</a>

# Zallet

Το Zallet είναι ένα πορτοφόλι Zcash πλήρους κόμβου, γραμμένο σε Rust. Αντικαθιστά το πορτοφόλι που ήταν ενσωματωμένο στο `zcashd`. Αφού το `zcashd` έφτασε στη διακοπή υποστήριξης στις 18 Ιουλίου 2026, στο ύψος μπλοκ 3417100, οι λειτουργίες συναίνεσης και πορτοφολιού διαχωρίστηκαν: τα **Zebra** ή **Zakura** επικυρώνουν την αλυσίδα και το **Zallet** διαχειρίζεται τα κλειδιά, σαρώνει τις notes και παρέχει το JSON-RPC του πορτοφολιού.

Το Zallet βρίσκεται αυτήν τη στιγμή σε **beta**. Δεν έχει υποβληθεί σε πλήρη έλεγχο. Οι αλλαγές που δεν διατηρούν τη συμβατότητα μπορεί να απαιτήσουν τη διαγραφή και την εκ νέου δημιουργία του πορτοφολιού. Μην το χρησιμοποιείς για φύλαξη μεγάλων ποσών ZEC σε παραγωγικό περιβάλλον χωρίς να διαβάσεις τις προειδοποιήσεις ασφαλείας στο [Βιβλίο του Zallet](https://zcash.github.io/zallet/).

---

## Με λίγα λόγια

- Το Zallet είναι ένα **πορτοφόλι RPC πλήρους κόμβου**, όχι ένα light wallet για κινητά και όχι ένας κόμβος συναίνεσης.
- Αντικαθιστά το μέρος του πορτοφολιού του `zcashd`. Το μέρος του κόμβου είναι το [Zebra](/zcash-tech/zebra-full-node) ή το [Zakura](/zcash-tech/zakura-node).
- Είναι γραμμένο σε **Rust** και διατίθεται με διπλή άδεια χρήσης, MIT / Apache-2.0. Συντηρείται στο [zcash/zallet](https://github.com/zcash/zallet).
- Η πιο πρόσφατη δημοσιευμένη έκδοση είναι η **v0.1.0-beta.4** (2 Νοεμβρίου 2026). Ακολουθεί το [NU7](NU7.md) και χρειάζεται το `zebrad` **7.0.0 ή νεότερο**.
- Διαβάζει τα δεδομένα της αλυσίδας μέσω ενός backend, του **zebra**: το `ReadStateService` επικοινωνεί με τον κατάλογο κατάστασης ενός `zebrad` στον ίδιο host, καθώς και με το JSON-RPC του Zebra. Το backend Zaino αφαιρέθηκε στην έκδοση v0.1.0-beta.4.
- Παρέχει ένα υποσύνολο του JSON-RPC που είναι συμβατό με το **zcashd**. Ορισμένες μέθοδοι άλλαξαν, ενώ κάποιες παραλείφθηκαν σκόπιμα.
- Το υλικό κλειδιών κρυπτογραφείται πάντα με **age**. Το ιστορικό συναλλαγών, οι διευθύνσεις και τα viewing keys αποθηκεύονται χωρίς κρυπτογράφηση στο `wallet.db`.
- Περιλαμβάνει δύο εκτελέσιμα αρχεία σε ένα υπογεγραμμένο αρχείο: το `zallet` (εκκινητής) και το `zallet-zebra`. Χρησιμοποίησε **μόνο το Linux** για τον συγχρονισμό ενός πορτοφολιού: προς το παρόν δεν εκτελείται κανένα backend αλυσίδας σε macOS ή Windows.
- Το `zallet backup` (νέο στην έκδοση beta.4) δημιουργεί ένα συνεπές στιγμιότυπο ενός πορτοφολιού που εκτελείται ή είναι σταματημένο.
- Επίσημη τεκμηρίωση: [Βιβλίο του Zallet](https://zcash.github.io/zallet/).

---

## Γιατί υπάρχει το Zallet

Το `zcashd` συνδύαζε σε μία διεργασία έναν κόμβο συναίνεσης βασισμένο στο Bitcoin Core και ένα πορτοφόλι. Αυτή η αρχιτεκτονική έχει καταργηθεί.

| Ρόλος | Παλαιά στοίβα | Τρέχουσα στοίβα |
|------|-----------|---------------|
| Συναίνεση / P2P | `zcashd` | Zebra (`zebrad`) ή Zakura |
| Πορτοφόλι / κλειδιά / υπόλοιπα | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Ευρετήριο light client | `lightwalletd` | Zaino ή `lightwalletd` |

Ο διαχωρισμός του πορτοφολιού από τον κόμβο σημαίνει ότι:

- Μπορείς να αλλάξεις το λογισμικό του κόμβου (Zebra έναντι Zakura) χωρίς να μετακινήσεις τα κλειδιά.
- Η σάρωση του πορτοφολιού και η εξουσία δαπάνης ανήκουν σε μια διεργασία που μπορεί να ασφαλιστεί ξεχωριστά.
- Η σημασιολογία του RPC μπορεί να εξελιχθεί προς λογαριασμούς ZIP 32, Unified Addresses και PCZT, αντί να παραμείνει καθηλωμένη στις ιδιομορφίες του `zcashd`.

Το Zallet είναι το πορτοφόλι που προορίζεται για όσους διαχειρίζονταν προηγουμένως το `zcashd` ως hot wallet, backend ανταλλακτηρίου, faucet ή πορτοφόλι πληρωμών εξόρυξης.

---

## Κατάσταση

Το Zallet βρίσκεται σε **beta**. Το Zallet v0.1.0-beta.2 (28 Ιουλίου 2026) αναφέρεται ως συμβατό με Ironwood στον ιχνηλάτη πορτοφολιών του [Zcash Community Forum](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ούτε αυτός ο ιχνηλάτης ούτε το Βιβλίο του Zallet αναφέρουν το NU7.

Τι σημαίνει αυτό στην πράξη:

- Σε οποιαδήποτε έκδοση beta μπορεί να προκύψουν αλλαγές που δεν διατηρούν τη συμβατότητα. Ίσως χρειαστεί να διαγράψεις τον κατάλογο δεδομένων και να ξεκινήσεις από την αρχή.
- Δεν έχουν μεταφερθεί όλες οι RPC του πορτοφολιού `zcashd`.
- Η σημασιολογία ορισμένων μεταφερμένων μεθόδων διαφέρει από εκείνη του `zcashd`. Οι ενσωματώσεις πρέπει να διαβάσουν τη σελίδα [μεταβλημένης σημασιολογίας](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Τα crates βρίσκονται υπό ανάπτυξη και δεν έχουν υποβληθεί σε πλήρη έλεγχο.
- Το Zallet **δεν** είναι βιβλιοθήκη Rust. Δεν παρέχονται εγγυήσεις αν βασιστείς σε αυτό ως τέτοια.

Στείλε σχόλια στα [GitHub issues](https://github.com/zcash/zallet/issues/new) ή στο κανάλι `#wallet-dev` του [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Προβλέπεται να ακολουθήσει σταθερή έκδοση μόλις διαμορφωθεί η επιδιωκόμενη επιφάνεια RPC. Τότε, οι καλούντες θα πρέπει να μεταβούν στις μεθόδους του Zallet, συμπεριλαμβανομένων των τεκμηριωμένων σημασιολογικών διαφορών.

---

## Αρχιτεκτονική

Το Zallet είναι χωρισμένο σε χώρους εργασίας Cargo, ώστε κάθε backend αλυσίδας να μπορεί να παρακολουθεί το δικό του γράφημα εξαρτήσεων. Από την έκδοση v0.1.0-beta.4, διατίθεται μόνο το backend zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Και τα δύο εκτελέσιμα αρχεία ανοίγουν την ίδια `wallet.db`. Μέχρι και την έκδοση v0.1.0-beta.3 υπήρχε επίσης backend `zallet-zaino`. Αν το `zallet.toml` σου αναφέρει `backend = "zaino"`, άλλαξέ το σε `backend = "zebra"`. Η βάση δεδομένων του πορτοφολιού δεν χρειάζεται μετάβαση και μπορείς να διαγράψεις τον παλιό φάκελο `zaino` από τον κατάλογο δεδομένων.

Το backend zebra διαβάζει απευθείας τη βάση δεδομένων κατάστασης του `zebrad`, επομένως χρειάζεται ένα `zebrad` που έχει δημιουργηθεί με τη δυνατότητα `indexer` και τον κατάλογο κατάστασής του **στον ίδιο host**. Δεν υποστηρίζεται ρύθμιση όπου ένα Zallet σε ένα container επικοινωνεί μέσω δικτύου με ένα `zebrad` σε άλλο, μέχρι να προστεθεί backend που λειτουργεί αποκλειστικά μέσω δικτύου ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Τυπική ανάπτυξη:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Το Zallet είναι ένα **πορτοφόλι πλήρους κόμβου**: προϋποθέτει έναν τοπικό κόμβο που επικυρώνει. Δεν είναι light client. Για light wallets και διακομιστές compact block, δες τα [Zaino](/zcash-tech/zaino) και [Κόμβοι Lightwallet](/zcash-tech/lightwallet-nodes).

Η στοίβα compose [Z3](https://github.com/ZcashFoundation/z3) του Zcash Foundation εκτελεί μαζί τα Zebra + Zallet, με προαιρετικό αυτόνομο Zaino για εξωτερικά light clients. Οι προκαθορισμένες εικόνες της είναι παλαιότερες από το NU7 και την έκδοση beta.4 του Zallet: δες τη [Στοίβα Z3](Z3_Stack.md) πριν τη χρησιμοποιήσεις.

---

## Λογαριασμοί, διευθύνσεις και κλειδιά

Το Zallet βασίζεται σε λογαριασμούς ZIP 32, όχι στον μοναδικό έμμεσο λογαριασμό του `zcashd`.

- Ένα πορτοφόλι μπορεί να περιέχει **πολλαπλές μνημονικές φράσεις BIP 39**. Κάθε φράση είναι ανεξάρτητη ρίζα δαπάνης και αναγνωρίζεται από ένα **αποτύπωμα seed** (`zip32seedfp1…`).
- Οι **λογαριασμοί** παράγονται από ένα seed με δείκτη λογαριασμού ZIP 32. Σε ένα στιγμιότυπο Zallet, έχουν επίσης ένα τοπικό **UUID**. Το φορητό αναγνωριστικό ενός λογαριασμού είναι το `(seedfp, account index)`.
- Οι διευθύνσεις είναι **Unified Addresses ZIP 316**, που παράγονται με το `z_getaddressforaccount`. Ένας λογαριασμός μπορεί να έχει πολλές διαφοροποιημένες διευθύνσεις· οι θωρακισμένοι δέκτες δεν μπορούν να συσχετιστούν on-chain.
- Τα εισαγόμενα spending keys (`z_importkey`) και οι διευθύνσεις μόνο για παρακολούθηση (`z_importaddress`) γίνονται λογαριασμοί UUID που δεν καλύπτονται από καμία μνημονική φράση.
- Μπορείς να εξαγάγεις και να εισαγάγεις viewing keys (`z_exportviewingkey`, `z_importviewingkey`), συμπεριλαμβανομένων ενοποιημένων πλήρων viewing keys και incoming viewing keys.

Το `getnewaddress` δεν έχει υλοποιηθεί. Χρησιμοποίησε τα `z_getnewaccount` και `z_getaddressforaccount`.

Αν είναι ενεργοποιημένο το `keystore.require_backup` (η μορφή μετάβασης του `zcashd` του `walletrequirebackup`), το Zallet αρνείται να παράγει νέα εξουσία δαπάνης από μνημονική φράση της οποίας το αντίγραφο ασφαλείας δεν έχει επιβεβαιωθεί.

---

## Κρυπτογράφηση και αντίγραφα ασφαλείας

Το υλικό κλειδιών είναι **πάντα** κρυπτογραφημένο. Δεν υπάρχει λειτουργία χωρίς κρυπτογράφηση ούτε RPC `encryptwallet` — αυτή η μέθοδος `zcashd` δεν υποστηρίχθηκε ποτέ πλήρως.

- Κατά τη ρύθμιση δημιουργείται μια ταυτότητα **age**, με προεπιλεγμένη διαδρομή την `{datadir}/encryption-identity.txt`.
- Οι μνημονικές φράσεις και τα εισαγόμενα spending keys αποθηκεύονται ως κρυπτοκείμενα age στο `wallet.db`.
- Η υπόλοιπη βάση δεδομένων **δεν** είναι κρυπτογραφημένη. Το ιστορικό, οι διευθύνσεις και τα viewing keys είναι αναγνώσιμα αν κάποιος αποκτήσει το αρχείο.
- Η ταυτότητα μπορεί να προστατευτεί με φράση πρόσβασης (`generate-encryption-identity -p`). Ξεκλείδωσέ την με την RPC `walletpassphrase` και κλείδωσέ την με την `walletlock`.
- Αν χάσεις το αρχείο ταυτότητας ή τη φράση πρόσβασής του, τα spending keys δεν μπορούν να ανακτηθούν. Φρόντισε να κρατήσεις αντίγραφα ασφαλείας της ταυτότητας, κάθε μνημονικής φράσης και, χωριστά και κρυπτογραφημένο, οποιουδήποτε αντιγράφου `wallet.db` διατηρείς.

Η μη αυτόματη αντιγραφή του `wallet.db` ενώ εκτελείται το Zallet δεν είναι ασφαλής τρόπος δημιουργίας αντιγράφου ασφαλείας: η SQLite μπορεί να καταστραφεί. Από την έκδοση v0.1.0-beta.4, χρησιμοποίησε την εντολή [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Δημιουργεί ένα στιγμιότυπο με συνεπείς συναλλαγές και ελεγμένη ακεραιότητα, είτε το πορτοφόλι εκτελείται είτε είναι σταματημένο. Αν δώσεις έναν κατάλογο, ονομάζει το αρχείο `zallet-wallet-backup-<UTC time>.db` και δεν αντικαθιστά ποτέ υπάρχον αρχείο. Αν οι συνεχείς εγγραφές στο πορτοφόλι (για παράδειγμα, κατά τον αρχικό συγχρονισμό) επανεκκινούν συνεχώς την αντιγραφή, η διαδικασία τερματίζεται με σαφές σφάλμα μετά από δέκα λεπτά: δοκίμασε ξανά αργότερα ή σταμάτησε πρώτα το πορτοφόλι. Το αντίγραφο ασφαλείας **δεν** περιλαμβάνει το αρχείο ταυτότητας age. Δημιούργησε ένα αντίγραφο αυτού του αρχείου και αποθήκευσέ το χωριστά από τα αντίγραφα ασφαλείας της βάσης δεδομένων, επειδή όποιος έχει και τα δύο μπορεί να αποκρυπτογραφήσει τα κλειδιά.

---

## JSON-RPC

Το Zallet υλοποιεί ένα υποσύνολο των RPC πορτοφολιού του `zcashd` μέσω HTTP με Basic auth. Σύνδεσέ το στη loopback διεύθυνση. Για απομακρυσμένη χρήση, χρησιμοποίησε κρυπτογραφημένο tunnel. Το `rpc.allow_insecure_remote_bind` υπάρχει και δεν είναι ασφαλές.

Σημαντικές διαφορές από το `zcashd`:

- Τα πεδία υπολοίπου στο `getwalletinfo` είναι κενά. Χρησιμοποίησε τα `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Τα τέλη ακολουθούν το **ZIP 317**. Δεν υπάρχει `settxfee`.
- Η δημιουργία δαπανών μεταφέρεται σταδιακά στα **PCZT** (Partially Created Zcash Transactions, ZIP 374). Οι RPC PCZT προστέθηκαν στη σειρά beta.
- Ένα καθολικό **κλείδωμα συγχρονισμού** αποκλείει τις RPC υπολοίπου και δαπάνης όσο το πορτοφόλι αναπληρώνει το χαμένο έδαφος ή ανακάμπτει από αναδιοργάνωση (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Οι μέθοδοι που παραλείφθηκαν σκόπιμα περιλαμβάνουν τις `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` και `encryptwallet`. Οι αντικαταστάσεις παρατίθενται στο Βιβλίο του [Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Απαιτήσεις και γνωστά ζητήματα

Σύμφωνα με τη σελίδα του βιβλίου [Zebra για το Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Ταίριαξε τις εκδόσεις.** Το Zallet 0.1.0-beta.3 διαβάζει τη μορφή βάσης δεδομένων 28, την οποία γράφει το Zebra 6.x. Το Zebra 7.0.0 γράφει τη μορφή 29, επομένως το backend `zebra` της beta.3 δεν μπορεί να διαβάσει την κατάστασή του (ο οδηγός αναβάθμισης του Zebra αναφέρει ότι το backend `zaino` δεν επηρεάζεται). Το NU7 χρειάζεται το Zebra 7.0.0 ή νεότερο, επομένως έλεγξε τις σημειώσεις έκδοσης του Zallet για την υποστηριζόμενη έκδοση Zebra πριν αναβαθμίσεις οποιοδήποτε από τα δύο.
- **Ίδιο μηχάνημα.** Το Zallet διαβάζει απευθείας τον κατάλογο cache του zebrad, επομένως πρέπει να εκτελείται στο ίδιο μηχάνημα με το zebrad. Το απομακρυσμένο backend είναι μόνο πρόταση ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Δημιουργία του indexer.** Το zebrad πρέπει να έχει δημιουργηθεί με τη δυνατότητα `indexer`. Τα εκτελέσιμα αρχεία της έκδοσης και οι δημοσιευμένες εικόνες Docker δεν την περιλαμβάνουν. Χωρίς αυτήν, το Zallet εκκινεί, αλλά διαβάζει ένα κενό ευρετήριο συναλλαγών δαπάνης.
- **Κράτησε το indexer ιδιωτικό.** Η υπηρεσία gRPC του indexer δεν διαθέτει έλεγχο ταυτότητας. Σύνδεσέ την στη loopback διεύθυνση (το βιβλίο χρησιμοποιεί την 127.0.0.1:8230 και το JSON-RPC την 127.0.0.1:8232).
- **Backends.** Το βιβλίο αναφέρει ότι από την έκδοση που ακολουθεί την beta.3, το Zebra είναι το μοναδικό backend αλυσίδας του Zallet. Το backend Zaino που περιγράφεται παρακάτω αφορά την beta.3 και παλαιότερες εκδόσεις.

---

## Ξεκίνημα

Οι επίσημοι τρόποι εγκατάστασης (πακέτα Debian, Docker, εκτελέσιμα αρχεία έκδοσης) περιγράφονται στον [οδηγό εγκατάστασης](https://zcash.github.io/zallet/guide/installation/index.html). Τα αρχεία εκδόσεων ονομάζονται `zallet-v<version>-linux-<amd64|arm64>.tar.gz` και περιέχουν τα `zallet` και `zallet-zebra`. Οι εικόνες Docker δημοσιεύονται ως `zodlinc/zallet`.

Ελάχιστη ροή για τη δημιουργία νέου πορτοφολιού:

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

Ρύθμισε το `[indexer]` να συνδέεται στο τοπικό τελικό σημείο JSON-RPC του `zebrad` μέσω του `validator_address`. Είναι απαραίτητο και δεν έχει ως προεπιλογή το localhost. Το backend zebra χρειάζεται επίσης το `[indexer.read_state_service]` και ένα `zebrad` 7.0.0 ή νεότερο, δημιουργημένο με τη δυνατότητα `indexer`, του οποίου ο κατάλογος κατάστασης βρίσκεται στον ίδιο host, ώστε το Zallet να μπορεί να διαβάζει απευθείας την κατάσταση της αλυσίδας. Το `indexer.db_path` ρύθμιζε μόνο το καταργημένο backend Zaino: πλέον αγνοείται και εμφανίζεται προειδοποίηση.

Μπορείς να δημιουργήσεις αναπαραγώγιμες εικόνες με το [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, αποθήκη εικόνων containerd, GNU Make).

---

## Μετάβαση από το zcashd

Κράτησε τον παλιό κατάλογο δεδομένων του `zcashd` μέχρι να επιβεβαιώσεις τα υπόλοιπα και να δοκιμάσεις επιτυχώς την επαναφορά.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

Το `migrate-zcashd-wallet` είναι διαθέσιμο μόνο σε εκδόσεις που έχουν δημιουργηθεί με τη δυνατότητα `zcashd-import`. Για την ανάγνωση του `wallet.dat` χρειάζεται το `db_dump` από το **Berkeley DB 6.2**, την έκδοση που χρησιμοποιούσε το `zcashd`.

Σημειώσεις χειριστή με αναλυτικά βήματα: [Οδηγός μετάβασης: από το zcashd στο Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Πώς σχετίζεται το Zallet με άλλα λογισμικά

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Τι είναι | Πορτοφόλι RPC πλήρους κόμβου | Διακομιστής με προτεραιότητα στα θωρακισμένα | Πορτοφόλια τελικού χρήστη | Κόμβος συναίνεσης | Αντικατάσταση indexer / lightwalletd |
| Τι αντικαθιστά | Το πορτοφόλι του `zcashd` | Δεν είναι άμεσο αντίγραφο του `zcashd` | Εφαρμογές για κινητά / υπολογιστές | Τον κόμβο `zcashd` | Το `lightwalletd` |
| Χρειάζεται τοπικό κόμβο | Ναι | Ναι (το Zebra από προεπιλογή) | Όχι (light client) | Είναι ο ίδιος ο κόμβος | Ναι |
| Συμβατότητα με RPC του zcashd | Σχεδιάστηκε ως η συμβατή λύση | Μόνο ένα μικρό, επιλεγμένο υποσύνολο | Δεν εφαρμόζεται | Μερική / λειτουργία συμβατότητας Zakura | Διαφορετικό API |
| Μοντέλο φύλαξης | Ο χειριστής διαχειρίζεται τα κλειδιά στο `wallet.db` | Διακομιστής με δυνατότητα ανάκτησης μέσω seed | Κλειδιά στη συσκευή του χρήστη | Χωρίς πορτοφόλι | Χωρίς κλειδιά |

Τόσο το Zallet όσο και το **zecd** μπορούν να λειτουργούν μπροστά από το Zebra. Επίλεξε το Zallet όταν χρειάζεσαι την επιφάνεια πορτοφολιού του `z_*` και μια διαδρομή μετάβασης από το `wallet.dat`. Επίλεξε το zecd όταν θέλεις έναν διακομιστή με προτεραιότητα στα θωρακισμένα, ο οποίος ρητά *δεν* είναι αντίγραφο του `zcashd`.

Υπάρχει ένα ξεχωριστό καταναλωτικό προϊόν στο [zallet.io](https://www.zallet.io/) που χρησιμοποιεί το ίδιο όνομα. Αυτή η εφαρμογή δεν είναι το συγκεκριμένο έργο.

---

## Σχετικές σελίδες

- [Πλήρεις κόμβοι](/zcash-tech/full-nodes) — Zebra, Zakura και ο παροπλισμένος κόμβος `zcashd`
- [Zebra Πλήρης κόμβος](/zcash-tech/zebra-full-node) — το προεπιλεγμένο backend του κόμβου από το οποίο διαβάζει το Zallet
- [Zakura Κόμβος](/zcash-tech/zakura-node) — εναλλακτικός κόμβος επικύρωσης
- [Zaino](/zcash-tech/zaino) — indexer και διακομιστής light client (δεν είναι πλέον backend Zallet από την έκδοση beta.4)
- [Στοίβα Z3](Z3_Stack.md) — στοίβα compose Zebra + Zallet
- [zecd](/zcash-tech/zecd) — ένας ακόμη σχεδιασμός διακομιστή πορτοφολιού στο librustzcash
- [Zcash Συγχρονισμός πορτοφολιού](/zcash-tech/zcash-wallet-syncing) — πώς τα θωρακισμένα πορτοφόλια σαρώνουν την αλυσίδα
- [Viewing Keys](/zcash-tech/viewing-keys)

## Πόροι

- [Βιβλίο του Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet στο GitHub](https://github.com/zcash/zallet)
- [Εκδόσεις](https://github.com/zcash/zallet/releases) · [Καταγραφή αλλαγών v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Μεταβλημένη σημασιολογία JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub οδηγός μετάβασης](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Οδηγός Pi του Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (στοίβα compose Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
