<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Επεξεργαστές Zcash Payment

Οκτώ τρόποι να δέχεσαι ZEC ως έμπορος, σε σύγκριση δίπλα-δίπλα. Ελέγχθηκε ο καθένας με βάση τον ιστότοπο και το API του παρόχου στις **29 Ιουλίου 2026**. Η υποστήριξη για νομίσματα ιδιωτικότητας αλλάζει συχνά, οπότε επιβεβαίωσε τις πληροφορίες στον ιστότοπο του παρόχου πριν από την ενσωμάτωση.

## Ποιο να επιλέξεις

Για τη μέγιστη ιδιωτικότητα και τον έλεγχο, χρησιμοποίησε το **BTCPay Server**, ένα αυτοφιλοξενούμενο **CipherPay** ή το **Zcash Payment Service**, αν μπορείς να προσθέσεις λίγο κώδικα στον ιστότοπό σου. Και τα τρία είναι θωρακισμένα, ανοιχτού κώδικα και δεν κρατούν κεφάλαια για λογαριασμό σου.

Για να δέχεσαι πληρωμές σε κατάστημα αντί για ηλεκτρονικά, χρησιμοποίησε το **Flexa**.

Για μια φιλοξενούμενη πύλη πληρωμών, όπου οι διαφανείς πληρωμές είναι αποδεκτές, χρησιμοποίησε το **NOWPayments**. Το **Plisio** έχει αναστείλει τις πληρωμές (δες την ειδοποίηση με ημερομηνία στην παρακάτω καταχώρισή του), οπότε μην το επιλέξεις προς το παρόν.

Μια σημαντική προειδοποίηση που αξίζει να επαναλάβουμε: ένας επεξεργαστής που υποστηρίζει μόνο διαφανείς πληρωμές δημοσιεύει κάθε ποσό πληρωμής και διεύθυνση στο blockchain. Και με οποιονδήποτε φιλοξενούμενο, μη custodial επεξεργαστή, παραδίδεις το viewing key σου, οπότε η εταιρεία μπορεί να βλέπει τις πληρωμές σου, παρόλο που δεν μπορεί να τις ξοδέψει. Η αυτοφιλοξενία είναι ο μόνος τρόπος να το αποφύγεις.

**Προειδοποίηση για την υπηρεσία ZGo, 29 Ιουλίου 2026.** Το backend ZGo στο api.zgo.cash επέστρεψε HTTP 503 σε κάθε endpoint κατά τον έλεγχο αυτής της σελίδας. Το έργο δεν έχει εγκαταλειφθεί και ο συντηρητής του ήταν ενεργός στην κοινότητα αυτόν τον μήνα, αλλά επιβεβαίωσε ότι η υπηρεσία λειτουργεί πριν βασιστείς σε αυτήν.

## Σύγκριση των επιλογών

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### Πώς να διαβάσεις τις κάρτες

- **Φύλαξη** είναι το αν ο επεξεργαστής κρατά το ZEC σου. Μη custodial σημαίνει ότι μεταφέρεται σε πορτοφόλι που ελέγχεις εσύ.
- **Θωρακισμένο ZEC** είναι το αν μπορείς να πληρωθείς στο θωρακισμένο pool. «Μόνο διαφανές» σημαίνει ότι το ποσό και οι διευθύνσεις είναι δημόσια στο blockchain.
- **Αυτοφιλοξενία** είναι το αν μπορείς να εκτελείς το λογισμικό μόνος σου, χωρίς εταιρεία στη μέση.
- **Τέλη εμπόρου** δεν περιλαμβάνουν τα τέλη δικτύου του Zcash, τα οποία καταβάλλει κάποιος σε κάθε περίπτωση.

Όταν ένας πάροχος δεν δημοσιεύει κάποια πληροφορία, η καταχώριση λέει «δεν αναφέρεται» ή «δεν τεκμηριώνεται», αντί να κάνει υποθέσεις. Αυτό δεν σημαίνει το ίδιο με το «όχι».

## [CipherPay](https://www.cipherpay.app)

*Δέξου Zcash σε λίγα λεπτά, χωρίς θεματοφύλακα, χωρίς δεδομένα αγοραστή, χωρίς μεσάζοντα.*

Δίνεις στο CipherPay ένα κλειδί μόνο για προβολή, ώστε οι πληρωμές να πηγαίνουν κατευθείαν στο δικό σου πορτοφόλι και να μην κρατά ποτέ κεφάλαια. Χρησιμοποιεί νέα διεύθυνση για κάθε τιμολόγιο.

Μόνο Orchard. Δεν υπάρχει Sapling ούτε υποστήριξη για διαφανείς διευθύνσεις, παρόλο που το README του αποθετηρίου αναφέρει το Sapling.

Κοστίζει 1% ανά πληρωμή και δεν χρεώνει τίποτα αν το εκτελείς εσύ. Όλο το λογισμικό είναι ανοιχτού κώδικα, ως δυαδικό αρχείο Rust με SQLite ή ως εικόνα Docker. Δεν απαιτείται KYC και οι αγοραστές δεν χρειάζονται λογαριασμό.

Οι ενσωματώσεις περιλαμβάνουν τα Shopify, WooCommerce, ένα REST API, φιλοξενούμενη ολοκλήρωση αγοράς, συνδέσμους πληρωμής και QR για πληρωμές με φυσική παρουσία.

Υπάρχουν δύο πράγματα που πρέπει να λάβεις υπόψη. Κυκλοφόρησε τον Φεβρουάριο του 2026 και δεν έχει δημοσιευμένο έλεγχο ασφαλείας. Επίσης, στο φιλοξενούμενο πρόγραμμα, ο πάροχος κρατά το viewing key σου, οπότε μπορεί να βλέπει τις πληρωμές σου. Η αυτοφιλοξενία το αποτρέπει. Οι θωρακισμένες πληρωμές είναι επίσης οριστικές, επομένως για επιστροφή χρημάτων ο αγοραστής πρέπει να σου δώσει μια διεύθυνση.

**Τελευταία επαλήθευση:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*Το BTCPay Server είναι ένας επεξεργαστής πληρωμών κρυπτονομισμάτων ανοιχτού κώδικα, που φιλοξενείται από εσένα.*

Η ισχυρότερη επιλογή όσον αφορά τη φύλαξη. Το backend του πορτοφολιού είναι μόνο για προβολή και δεν κρατά seed ή μυστικό κλειδί, οπότε ακόμη κι αν παραβιαστεί ο διακομιστής, δεν μπορεί να ξοδέψει τα χρήματά σου.

Υποστηρίζει μόνο θωρακισμένες πληρωμές, με κάλυψη των Sapling, Orchard και των ενοποιημένων διευθύνσεων. Δεν υπάρχει εναλλακτική λύση για διαφανείς διευθύνσεις, οπότε μην υπολογίζεις σε αυτήν.

Για να το εγκαταστήσεις, χρειάζεσαι το fork Docker btcpay-zcash στον κλάδο feat/zec, καθώς και ένα viewing key που έχεις εξαγάγει από πορτοφόλι όπως το Zkool ή το Zingo. Από προεπιλογή, επικοινωνεί με έναν απομακρυσμένο lightwalletd ή μπορείς να εκτελείς μόνος σου τα Zebra και lightwalletd.

Ένας περιορισμός που πρέπει να γνωρίζεις: το πρόσθετο χρησιμοποιεί ένα μόνο πορτοφόλι Zcash για κάθε κατάστημα σε μια εγκατάσταση, οπότε μην το εκτελείς σε κοινόχρηστο διακομιστή. Η υποστήριξη για ξεχωριστά πορτοφόλια ανά κατάστημα είναι υπό ανάπτυξη.

Το ίδιο το λογισμικό δεν έχει χρέωση. Πληρώνεις τα τέλη δικτύου του Zcash και ό,τι κοστίζει η φιλοξενία σου.

**Τελευταία επαλήθευση:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ένας δωρεάν, αυτοφιλοξενούμενος επεξεργαστής Zcash payment για διαδικτυακούς εμπόρους, που εκτελείται ως κοντέινερ Docker ή ενσωματώνεται ως crate Rust.*

Ένας δωρεάν επεξεργαστής ανοιχτού κώδικα (MIT), που δημιούργησε ο Andrew Arnott και χρησιμοποιεί ήδη για πραγματικές πληρωμές στη δική του εφαρμογή.

Κρατά μόνο ένα εισερχόμενο viewing key (UIVK). Μπορεί να βλέπει τις πληρωμές όταν φτάνουν, αλλά δεν μπορεί να τις ξοδέψει, επομένως ακόμη κι αν παραβιαστεί ο διακομιστής, δεν μπορεί να μετακινήσει τα κεφάλαιά σου. Το κλειδί παραμένει στον δικό σου διακομιστή, οπότε καμία εταιρεία δεν βλέπει τις πληρωμές σου.

Κάθε ολοκλήρωση αγοράς λαμβάνει μια νέα ενοποιημένη διεύθυνση με δέκτες Sapling και Orchard, χωρίς διαφανή δέκτη. Οι πληρωμές πηγαίνουν κατευθείαν στο δικό σου πορτοφόλι.

Δεν υπάρχει χρέωση, λογαριασμός ή μετρητής χρήσης. Πληρώνεις τα τέλη δικτύου του Zcash και τη φιλοξενία σου.

Είναι διαθέσιμο μόνο για αυτοφιλοξενία: ένα κοντέινερ Docker ή ένα crate Rust μέσα σε εφαρμογή που ήδη εκτελείς. Διαβάζει την αλυσίδα από έναν διακομιστή lightwalletd της επιλογής σου, οπότε δεν χρειάζεσαι πλήρη κόμβο.

Η ρύθμισή του απαιτεί κώδικα, όχι πρόσθετο. Στο ταμείο, ο ιστότοπός σου ζητά από την υπηρεσία διεύθυνση πληρωμής και κωδικό QR, και η υπηρεσία ενημερώνει τον ιστότοπό σου όταν φτάσουν τα χρήματα μέσω υπογεγραμμένων webhooks. Υπάρχει npm client για backend JavaScript και TypeScript, καθώς και ένα κατάστημα [demo](https://github.com/nerdcash/zcash-payment-demo-store) ανοιχτού κώδικα, από το οποίο μπορείς να αντλήσεις ιδέες. Δεν υπάρχει πρόσθετο για Shopify ή WooCommerce, οπότε χρειάζεσαι πρόσβαση στον κώδικα του ιστότοπού σου ή έναν προγραμματιστή που έχει πρόσβαση.

Πράγματα που πρέπει να λάβεις υπόψη. Είναι νέο: το αποθετήριο ξεκίνησε τον Ιούνιο του 2026, ο npm client βρίσκεται στην έκδοση 0.1, δεν υπάρχουν ακόμη εκδόσεις με ετικέτα και δεν έχει δημοσιευτεί έλεγχος ασφαλείας. Το API του δεν έχει δική του σύνδεση, οπότε κράτησέ το σε ιδιωτικό δίκτυο και μην το εκθέσεις ποτέ στο διαδίκτυο. Και, όπως συμβαίνει με κάθε θωρακισμένη πληρωμή, για επιστροφή χρημάτων ο αγοραστής πρέπει να σου δώσει μια διεύθυνση.

**Τελευταία επαλήθευση:** 2026-11-01

## [ZGo](https://zgo.cash/)

*Το ZGo είναι μια ηλεκτρονική πλατφόρμα πληρωμών που μεταφέρει τα χρήματα απευθείας από τον πελάτη σε εσένα, χωρίς εμπλοκή τρίτων.*

Ένα ταμείο που εκτελείς σε πρόγραμμα περιήγησης, ώστε ένας φορητός υπολογιστής, tablet ή τηλέφωνο να γίνεται το σημείο ολοκλήρωσης αγοράς. Υπάρχει επίσης πρόσθετο WooCommerce και REST API. Δημιουργήθηκε από τη Vergara Technologies και χρηματοδοτήθηκε από το Zcash Community Grants, συμπεριλαμβανομένης της μετάβασης από το zcashd στο Zebra.

Τα κεφάλαια πηγαίνουν από τον πελάτη κατευθείαν στο πορτοφόλι σου, χωρίς κανέναν ενδιάμεσο.

Είναι θωρακισμένο, με κάλυψη των Sapling και Orchard μέσω ενοποιημένων διευθύνσεων, και ακολουθεί το ZIP 321. Καμία τρέχουσα πηγή δεν αναφέρει ότι υποστηρίζει διαφανείς διευθύνσεις, οπότε αυτή η σελίδα δεν ισχυρίζεται πλέον ότι τις υποστηρίζει.

Δεν μπορείς πραγματικά να το φιλοξενήσεις μόνος σου. Το ZGo εκτελεί την υποδομή Zcash για λογαριασμό σου και δεν δημοσιεύει οδηγό ανάπτυξης. Ο πηγαίος κώδικας είναι δημόσιος στον δικό του διακομιστή Git του συντηρητή, αν και το αντίγραφο GitLab που βρίσκει συνήθως ο κόσμος είναι ένα παλιό mirror του 2022.

Δεν είναι δωρεάν. Το ZGo πουλά προπληρωμένες συνεδρίες και απαιτεί συνεδρία Pro για το WooCommerce, αλλά η σελίδα τιμολόγησης δεν είναι προς το παρόν προσβάσιμη, οπότε δεν αναφέρεται εδώ κάποιο ποσό.

**Τελευταία επαλήθευση:** 2026-07-29

## [Flexa](https://flexa.co/)

*Το Flexa είναι ένα δίκτυο πληρωμών που επιτρέπει στους πελάτες να ξοδεύουν ψηφιακά περιουσιακά στοιχεία, μεταξύ των οποίων και Zcash, σε καταστήματα λιανικής από ένα πορτοφόλι αυτοφύλαξης.*

Το Flexa δεν είναι πύλη πληρωμών για ολοκλήρωση αγοράς, επομένως δεν αποτελεί swap για τις άλλες επιλογές εδώ. Ο πελάτης ανοίγει ένα πορτοφόλι με δυνατότητα Flexa, όπως το Zodl, εμφανίζει έναν κωδικό μίας χρήσης και το κατάστημα τον σαρώνει. Δεν υπάρχει τιμολόγιο ZEC ούτε πρόσθετο ηλεκτρονικού εμπορίου.

Ο πελάτης κρατά τα δικά του νομίσματα μέχρι τη στιγμή που πληρώνει. Εσύ, ως έμπορος, δεν λαμβάνεις ποτέ ZEC. Το Flexa σε πληρώνει στο νόμισμα που επιλέγεις, οπότε η διαχείριση του σκέλους των κρυπτονομισμάτων γίνεται από αυτό.

Η ανακοίνωση του ίδιου του Flexa περιγράφει την ενσωμάτωση Zcash ως πληρωμή με θωρακισμένο ZEC. Δεν δημοσιεύεται πουθενά ο τύπος διεύθυνσης στον οποίο καταλήγει το Flexa.

Το τέλος είναι 1% ανά πληρωμή, με τη μετατροπή και τη φύλαξη να περιλαμβάνονται χωρίς επιπλέον χρέωση.

Λειτουργεί στις Ηνωμένες Πολιτείες και, από τον Ιούλιο του 2026, σε 37 χώρες και περιοχές SEPA. Δεν αναφέρεται αν μπορείς να ξοδέψεις το ZEC συγκεκριμένα στην Ευρώπη.

**Τελευταία επαλήθευση:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*Το NOWPayments είναι μια πύλη πληρωμών κρυπτονομισμάτων που επιτρέπει στους εμπόρους να δέχονται εύκολα Zcash payments και δωρεές.*

Δεν υποστηρίζει θωρακισμένες πληρωμές. Η τεκμηρίωσή τους σε καθοδηγεί να ορίσεις μια διαφανή διεύθυνση για το Zcash, και το ZEC είναι το μόνο νόμισμα που ξεχωρίζουν με αυτόν τον τρόπο. Κάθε πληρωμή που λαμβάνεις είναι δημόσια στο blockchain.

Είναι μη custodial από προεπιλογή. Οι συχνές ερωτήσεις τους αναφέρουν ότι δεν αποθηκεύουν κεφάλαια και δεν κρατούν ποτέ ιδιωτικά κλειδιά. Υπάρχει προαιρετικό υπόλοιπο φύλαξης, οπότε έλεγξε τις ρυθμίσεις του λογαριασμού σου αν θέλεις να είσαι βέβαιος.

Τα τέλη είναι 0,5% για απευθείας πληρωμή ή 1% για πληρωμές πολλαπλών νομισμάτων, σταθερής ισοτιμίας ή με «πληρωμή τελών από τον χρήστη», επιπλέον των τελών δικτύου.

Διατίθεται παγκοσμίως, εκτός όπου απαγορεύεται από τον νόμο. Δεν χρειάζεσαι KYC για να αρχίσεις να δέχεσαι κρυπτονομίσματα, μόνο για να κάνεις ανάληψη σε νόμισμα fiat.

**Τελευταία επαλήθευση:** 2026-07-29

## [Plisio](https://plisio.net/)

*Το Plisio είναι μια πύλη πληρωμών κρυπτονομισμάτων που έχει αναφέρει υποστήριξη για το Zcash. Η επεξεργασία πληρωμών έχει ανασταλεί προς το παρόν· δες την παραπάνω ειδοποίηση με ημερομηνία.*

> **Οι πληρωμές έχουν ανασταλεί — έλεγχος στις 12 Νοεμβρίου 2026.** Η Plisio[αρχική σελίδα](https://plisio.net/) αναφέρει ότι οι εισερχόμενες και εξερχόμενες πληρωμές έχουν ανασταλεί προσωρινά όσο εκτελούνται εργασίες αποκατάστασης. Επικοινώνησε με τον πάροχο πριν στείλεις κεφάλαια. Η σελίδα του για το Zcash επιστρέφει προς το παρόν 404· αυτό δεν αποδεικνύει ότι το ZEC έχει αφαιρεθεί από τη λίστα. Οι λεπτομέρειες για τα τέλη, τη φύλαξη και την υποστήριξη διευθύνσεων παρακάτω ελέγχθηκαν τελευταία φορά στις 29 Ιουλίου 2026 και δεν έχουν επαληθευτεί ξανά.

Θεώρησέ το custodial. Το μάρκετινγκ της Plisio το αποκαλεί μη custodial, αλλά οι δικές της σελίδες βοήθειας περιγράφουν υπόλοιπα που διατηρούνται στην πλατφόρμα, ψυχρή αποθήκευση και διαδικασία ανάληψης. Ο ισχυρισμός ότι δεν είναι custodial δεν μπόρεσε να επιβεβαιωθεί.

Το Plisio δεν αναφέρει ποτέ ποιους τύπους διευθύνσεων Zcash χρησιμοποιεί, επομένως υπέθεσε ότι είναι διαφανείς, μέχρι να επιβεβαιωθεί το αντίθετο.

Το πορτοφόλι είναι δωρεάν, η πύλη και το API κοστίζουν 0,5%, ενώ το White Label κοστίζει 1,5%. Το White Label είναι μετονομασμένη έκδοση της φιλοξενούμενης υπηρεσίας τους, όχι αυτοφιλοξενία.

Δεν χρειάζεσαι KYC για να λάβεις πληρωμές και δεν δημοσιεύεται κατάλογος χωρών με περιορισμούς.

**Τελευταία επαλήθευση:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Το Binance Pay είναι μια πλατφόρμα πληρωμών κρυπτονομισμάτων που υποστηρίζει το Zcash payments.*

Το Binance απορρίπτει το ZEC που αποστέλλεται από θωρακισμένες διευθύνσεις. Αυτή η απόρριψης ήταν ο λόγος που δημιουργήθηκαν οι διευθύνσεις TEX.

Είναι πλήρως custodial. Οι πληρωμές μεταφέρονται off-chain μεταξύ πορτοφολιών Binance Pay και χρειάζεσαι επαληθευμένο λογαριασμό Binance.

Οι μεταφορές από πορτοφόλι σε πορτοφόλι είναι δωρεάν, οι πληρωμές προς εμπόρους κοστίζουν 0,8% με ανώτατο όριο 5 USD, ενώ οι έμποροι Mini Program πληρώνουν 1%.

Έλεγξε αν είναι διαθέσιμο εκεί όπου βρίσκεσαι πριν βασιστείς σε αυτό. Το Binance Pay δεν προσφέρεται σε ορισμένες χώρες και κλάδους, το ZEC έχει αφαιρεθεί από τη λίστα για χρήστες στη Γαλλία, την Ισπανία, την Ιταλία και την Πολωνία από το 2023, ενώ η υπηρεσία στον ΕΟΧ έχει διαταραχθεί λόγω του MiCA.

**Τελευταία επαλήθευση:** 2026-07-29

## Δεν δέχονται πλέον ZEC

Και οι δύο αυτές υπηρεσίες περιλαμβάνονταν παλαιότερα εδώ. Ελέγχθηκε ο τρέχων κατάλογος νομισμάτων κάθε παρόχου στις 29 Ιουλίου 2026 και το Zcash δεν υπάρχει πλέον σε κανέναν από τους δύο.

**CoinPayments** δεν περιλαμβάνει το ZEC στη λίστα νομισμάτων v2, στην παλαιότερη λίστα του ή στο ενεργό API νομισμάτων, ενώ το άρθρο Zcash πλέον ανακατευθύνει στην αρχική σελίδα.

**CoinGate** δεν περιλαμβάνει το ZEC στη σελίδα υποστηριζόμενων νομισμάτων ή στο δημόσιο API του. Δεν ανακοινώθηκε αφαίρεση από τη λίστα, οπότε ο λόγος και η ημερομηνία είναι άγνωστα.

Αν οποιοδήποτε από τα δύο επαναφέρει το Zcash, πρόσθεσέ το ξανά με νέα επαληθευμένη ημερομηνία.

## Πώς να διατηρείς αυτή τη σελίδα ακριβή

Η υποστήριξη για νομίσματα ιδιωτικότητας αλλάζει, οπότε η ακρίβεια αυτής της σελίδας εξαρτάται από το πότε ελέγχθηκε τελευταία φορά. Όταν την ελέγχεις:

1. Έλεγξε τον κατάλογο νομισμάτων ή το API του ίδιου του παρόχου. Οι κατάλογοι τρίτων ήταν παρωχημένοι και για τους δύο επεξεργαστές που αφαιρέθηκαν παραπάνω.
2. Έλεγξε ποιους τύπους διευθύνσεων Zcash υποστηρίζει. Το «υποστηρίζει Zcash» συνήθως σημαίνει ότι υποστηρίζει μόνο διαφανείς διευθύνσεις.
3. Ενημέρωσε την ημερομηνία επαλήθευσης στον πίνακα και στην ενότητα του συγκεκριμένου παρόχου.
