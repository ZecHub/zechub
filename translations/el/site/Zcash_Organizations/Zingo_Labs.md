# Zingo Labs

Η **Zingo Labs** είναι μια ομάδα ανοικτού κώδικα που αναπτύσσει λογισμικό Zcash για πορτοφόλια και υποδομές. Δημιουργεί το πορτοφόλι **Zingo** για κινητές συσκευές και υπολογιστές, τη βιβλιοθήκη πορτοφολιού **Zingolib** και το **Zaino**, ένα εργαλείο ευρετηρίασης που εξυπηρετεί πορτοφόλια και block explorers από έναν κόμβο Zebra.

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## Με μια ματιά

| | |
|---|---|
| **Προϊόντα** | Πορτοφόλι Zingo (κινητές συσκευές και υπολογιστές), Zingolib, Zaino, zingo-cli |
| **Άλλα έργα** | Εργασίες για τη στοίβα Z3, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **Χρηματοδότηση** | Zcash Community Grants και άλλη χρηματοδότηση από το οικοσύστημα |
| **Συνεργάζεται με** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Πορτοφόλι Zingo

Το Zingo είναι ένα πορτοφόλι Zcash για Android, iOS και υπολογιστές. Είναι βασισμένο στο Zingolib και διαθέτει βιβλίο διευθύνσεων, θωρακισμένα σημειώματα και υποστήριξη για πολλές γλώσσες. Μπορείς να κατεβάσεις την εφαρμογή από το [zingolabs.org](https://zingolabs.org/).

- **Ironwood.** Το Zingo πρόσθεσε υποστήριξη για Ironwood όταν ενεργοποιήθηκε η αναβάθμιση δικτύου στις 28 Ιουλίου 2026. Τα χρήματα που στέλνεις καταλήγουν στο Ironwood, ενώ τα ρέστα παραμένουν στο Orchard. Η κυκλοφορία της έκδοσης iOS καθυστέρησε λόγω του ελέγχου της Apple. Το Zingo ανέφερε ότι αυτή η έκδοση δεν περιλάμβανε ακόμη την ιδιωτικότητα mixnet του Nym.
- **Zingo 3.0 (31 Οκτωβρίου).** Η εφαρμογή για κινητές συσκευές πρόσθεσε υποστήριξη για το NU7 και μια καρτέλα Swap με προσφορές, καταθέσεις, ζωντανή παρακολούθηση και ιστορικό, συνδεδεμένη με το SwapKit Explorer. Ανασχεδιάστηκαν επίσης οι κύριες οθόνες.

Για να δεις πώς συγκρίνεται με άλλα πορτοφόλια, δες τη [λίστα πορτοφολιών](/wallets). Να κατεβάζεις πάντα την εφαρμογή από τον επίσημο ιστότοπο ή τα επίσημα καταστήματα εφαρμογών και να διαβάζεις τις σημειώσεις έκδοσης πριν την ενημερώσεις.

## Zingolib και zingo-cli

Το **Zingolib** είναι η βιβλιοθήκη Rust πίσω από το Zingo. Παρέχει λειτουργίες πορτοφολιού σε άλλες εφαρμογές, ενώ το **zingo-cli** είναι ένα light wallet γραμμής εντολών που επικοινωνεί με ένα εργαλείο ευρετηρίασης, όπως το Zaino. Δες το [Zingolib και τον Zaino οδηγό](/guides/zingolib-and-zaino-tutorial).

## Zaino

Το **Zaino** είναι ένα εργαλείο ευρετηρίασης Rust για το blockchain του Zcash. Διαβάζει δεδομένα αλυσίδας από έναν επικυρωτή [Zebra](/zcash-tech/zebra-full-node) και εξυπηρετεί πορτοφόλια, explorers και άλλα προγράμματα-πελάτες, συμπεριλαμβανομένων των δεδομένων της οριστικοποιημένης αλυσίδας και του mempool. Αποτελεί μέρος της [στοίβας Z3](/zcash-tech/z3-stack) και είναι η λύση αντικατάστασης του lightwalletd, καθώς η υποστήριξη του zcashd έληξε στις 18 Ιουλίου 2026. Δες τα [Zaino](/zcash-tech/zaino).

Η χρηματοδότηση του Zaino έχει προέλθει μέσω του Zcash Community Grants. Μια επιχορήγηση συντήρησης διάρκειας ενός έτους, που προτάθηκε τον Μάιο του 2026, αναβλήθηκε τον Ιούνιο του 2026 μέχρι να είναι έτοιμο το Zaino για παραγωγική χρήση. Έλεγξε τις σημειώσεις έκδοσης του έργου για να δεις την τρέχουσα κατάστασή του.

## Άλλα έργα

| Έργο | Τι είναι |
|---|---|
| Z3 | Η προσπάθεια αντικατάστασης του zcashd με τα Zebra, Zaino και Zallet. Η ομάδα του Zingo αναφέρει ότι αφιερώνει σε αυτό το μεγαλύτερο μέρος του χρόνου ανάπτυξης Rust |
| ZeWIF | Μια μορφή ανταλλαγής δεδομένων πορτοφολιών, που αναπτύχθηκε σε συνεργασία με το Blockchain Commons |
| ZExCavator | Ένα έργο ανάκτησης παλιών αρχείων πορτοφολιού, το οποίο ξεκίνησε ο James Katz με την κοινότητα Zcash Brasil. Οι εργασίες συνεχίζονται. Για ανάκτηση, δες την ενότητα [Ανάκτηση χρημάτων](/using-zcash/recovering-funds) |
| Chasqui | Ένα έργο που συγκεντρώνει και βελτιώνει στατιστικά στοιχεία για το Zcash |
| zcash-local-net | Εργαλεία για την εκκίνηση και τη διαχείριση κόμβων Zcash, εργαλείων ευρετηρίασης και light clients για δοκιμές ενσωμάτωσης |

## Hackfest στη Ρώμη

Μια επιχορήγηση Zcash Community Grants που εγκρίθηκε τον Φεβρουάριο του 2026 κάλυψε τα έξοδα ενός hackfest Zingo Labs διάρκειας δύο εβδομάδων στη Ρώμη τον Μάιο. Σύμφωνα με τη δημοσίευση απολογισμού, οι συμμετέχοντες ενσωμάτωσαν το mixnet Nym στο Zingolib, ώστε τα πορτοφόλια που βασίζονται στο Zingolib να μπορούν να στέλνουν συναλλαγές στο δίκτυο μέσω του Nym, και παρακολούθησαν το Zcash Dev Summit, το ZKProof και το Eurocrypt.

## Σχετικές σελίδες

- [Zaino](/zcash-tech/zaino): λεπτομέρειες για το εργαλείο ευρετηρίασης
- [Στοίβα Z3](/zcash-tech/z3-stack): Zebra, Zaino και Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation): συντηρεί το Zebra και συνεργάζεται με το Zingo Labs για το Zaino
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): χρηματοδοτεί έργα Zingo Labs
- [Ανάκτηση χρημάτων](/using-zcash/recovering-funds): εργαλεία για παλιά πορτοφόλια

## Πηγές

- [Ironwood στο Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833), Zcash Community Forum, 28 Ιουλίου 2026
- [Zingo έκδοση 3.0.0](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs: Zcash από όλους και για όλους](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), Zcash Community Forum
- [Zingo Labs Hackfest, Πρόταση επιχορήγησης](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) και [Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849), Zcash Community Forum
