# MetaMask Zcash Snap Οδηγός ενσωμάτωσης

Χρησιμοποίησε ιδιωτικές, θωρακισμένες ZEC μέσα από το MetaMask. Το Zcash Snap, που δημιουργήθηκε από το ChainSafe, ελέγχθηκε από τη Hacken και περιλαμβάνεται στον επίσημο κατάλογο Snaps του MetaMask, προσθέτει λογαριασμούς Zcash στο υπάρχον πορτοφόλι σου. Δεν χρειάζεσαι ξεχωριστό λογισμικό Zcash.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="Πώς να χρησιμοποιήσεις το ZEC στο Metamask"></iframe>
</div>

## Πριν ξεκινήσεις

- **Το MetaMask σε υπολογιστή.** Η επέκταση για Chrome, Edge ή Firefox, με την [πιο πρόσφατη έκδοση](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en), ώστε να υποστηρίζονται τα Snaps.
- **Ένα αντίγραφο ασφαλείας της φράσης ανάκτησής σου.** Το Snap παράγει τα κλειδιά Zcash από τον λογαριασμό σου στο MetaMask.
- **Σταθερή σύνδεση.** Το πορτοφόλι πρέπει να συγχρονιστεί με το δίκτυο Zcash.
- **Κεφάλαια.** ETH για swap με ZEC ή ZEC που έχεις αποσύρει από ανταλλακτήριο.

> **Προστάτευσε τη φράση ανάκτησής σου.** Ελέγχει τόσο τα ETH σου όσο και τα ZEC σου.

## 1. Εγκατάσταση του Zcash Snap

1. Άνοιξε τον [MetaMask Κατάλογο Snaps](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Βρες το **Θωρακισμένο πορτοφόλι Zcash** (που εμφανίζεται επίσης ως **WebZjs Zcash Snap**), το οποίο έχει δημοσιεύσει το ChainSafe.
3. Πάτησε **Add to MetaMask**.
4. Έλεγξε και ενέκρινε τα δικαιώματα: **Manage Zcash accounts** και **Store data on your device**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Προσθήκη του δικτύου (προαιρετικά)

Η προσθήκη δικτύου είναι προαιρετική. Παρέχει λεπτομέρειες για το δίκτυο MetaMask και συνδέσμους block explorer. Στο MetaMask, επίλεξε **Add network** και συμπλήρωσε τις παρακάτω τιμές.

**BNB Smart Chain**

| Πεδίο | Τιμή |
| --- | --- |
| Όνομα | BNB Smart Chain |
| RPC URL | `https://bsc-dataseed.binance.org` |
| ID αλυσίδας | 56 |
| Σύμβολο | BNB |
| Block explorer | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Πεδίο | Τιμή |
| --- | --- |
| Όνομα | Zcash Mainnet |
| RPC URL | `https://zjs.zec.rocks` |
| Σύμβολο | ZEC |

Το `https://zjs.zec.rocks` είναι ένας διακομιστής lightwalletd συμβατός με WebZjs (gRPC-web), τον οποίο διαχειρίζεται το zec.rocks (@emersonian). Για το testnet, χρησιμοποίησε το `https://zjs.zec.rocks/testnet`. Αν φιλοξενείς ο ίδιος το web πορτοφόλι WebZjs, όρισε αυτήν την τιμή ως `LIGHTWALLETD_PROXY`.

## 3. Σύνδεση με το πορτοφόλι WebZjs

1. Πήγαινε στο [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Πάτησε **Connect MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Έγκρινε τη σύνδεση στο MetaMask.
4. Έλεγξε τη σύνοψη του λογαριασμού σου, όπου εμφανίζονται η ενοποιημένη διεύθυνσή σου και η διαφανής διεύθυνσή σου.
5. Περίμενε να ολοκληρωθεί ο συγχρονισμός προτού χρησιμοποιήσεις το πορτοφόλι.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Χρηματοδότηση του πορτοφολιού σου

- **Κάνε swap ETH με ZEC.** Χρησιμοποίησε μια υπηρεσία όπως το LeoDex και στείλε τα ZEC στη θωρακισμένη διεύθυνσή σου.
- **Κάνε ανάληψη από ανταλλακτήριο.** Στείλε τα ZEC που αγόρασες στη θωρακισμένη διεύθυνσή σου WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Διατήρησε τη θωράκιση.** Χρησιμοποίησε τη θωρακισμένη διεύθυνσή σου για πλήρη ιδιωτικότητα.

## 5. Αποστολή και λήψη ZEC

1. Στο WebZjs, άνοιξε την επιλογή **Transfer Balance**.
2. Πληκτρολόγησε τη **θωρακισμένη διεύθυνση παραλήπτη** και το **ποσό**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Επιβεβαίωσε τη συναλλαγή υπογράφοντάς την στο MetaMask.

Τα κεφάλαια που έλαβες εμφανίζονται στο WebZjs μόλις επιβεβαιωθεί η συναλλαγή.

## 6. Επαλήθευση και αντιμετώπιση προβλημάτων

Το MetaMask δεν εμφανίζει απευθείας το ZEC, γι’ αυτό έλεγξε το **WebZjs** για να δεις το ενημερωμένο υπόλοιπό σου. Αν κάτι πάει στραβά:

- Βεβαιώσου ότι εγκατέστησες το επίσημο ChainSafe Snap.
- Έλεγξε ότι οι ρυθμίσεις δικτύου είναι σωστές.
- Έλεγξε ότι η μορφή της διεύθυνσης είναι σωστή.
- Συνδέσου ξανά με το **Connect Snap**, αν χρειάζεται.

> **Συμβουλή ασφαλείας.** Εγκατάστησε μόνο το ελεγμένο ChainSafe Snap και έλεγξε τα δικαιώματά του προτού τα εγκρίνεις.

## 7. Έλεγχος των στοιχείων της διεύθυνσής σου

1. Άνοιξε την ενότητα **Receive**. Η ενοποιημένη διεύθυνσή σου εμφανίζεται από προεπιλογή.
2. Αντέγραψέ την και επικόλλησέ την στη γραμμή αναζήτησης του [ZecBlock](https://zecblock.com).
3. Ο explorer εμφανίζει κάθε στοιχείο της ενοποιημένης διεύθυνσης: τις διευθύνσεις **Orchard**, **Sapling** και **Transparent**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Χρήσιμες πληροφορίες

- Οι αποδείξεις θωρακισμένων συναλλαγών μπορεί να χρειαστούν λίγο χρόνο. Το WebAssembly εκτελεί τον υπολογισμό στο πρόγραμμα περιήγησής σου.
- Η ανάκτηση είναι απλή: εγκατέστησε το MetaMask και το Snap και, στη συνέχεια, εισήγαγε την υπάρχουσα φράση ανάκτησής σου.
- Το Snap χρησιμοποιεί από προεπιλογή θωρακισμένες διευθύνσεις ZEC. Οι διαφανείς διευθύνσεις δεν αποτελούν βασικό του χαρακτηριστικό.
- Χρησιμοποίησε το [zecblock.com](https://zecblock.com) για να επιβεβαιώσεις συναλλαγές.
