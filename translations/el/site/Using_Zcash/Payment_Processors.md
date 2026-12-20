<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Επεξεργασία σελίδας"/>
</a>

# Επεξεργαστές Zcash Payment

Οκτώ τρόποι να δέχεσαι ZEC ως έμπορος, συγκριμένοι δίπλα δίπλα. Ο καθένας ελέγχθηκε στον ιστότοπο και στο API του ίδιου του παρόχου στις **29 Ιουλίου 2026**. Η υποστήριξη για νομίσματα ιδιωτικότητας αλλάζει συχνά, γι’ αυτό επιβεβαίωσε τα στοιχεία στον ιστότοπο του παρόχου πριν από την ενσωμάτωση.

## Ποιο να επιλέξεις

Για τη μέγιστη ιδιωτικότητα και τον έλεγχο, χρησιμοποίησε το **BTCPay Server**, ένα self-hosted **CipherPay** ή το **Zcash Payment Service**, αν μπορείς να προσθέσεις λίγο κώδικα στον ιστότοπό σου. Και οι τρεις επιλογές είναι θωρακισμένες, ανοικτού κώδικα και δεν κρατούν κεφάλαια για λογαριασμό σου.

Για να δέχεσαι πληρωμές σε κατάστημα αντί για ηλεκτρονικά, χρησιμοποίησε το **Flexa**.

Για μια φιλοξενούμενη πύλη όπου οι διαφανείς πληρωμές είναι αποδεκτές, χρησιμοποίησε το **NOWPayments**. Το **Plisio** έχει αναστείλει τις πληρωμές (δες την ειδοποίηση με ημερομηνία στην καταχώρισή του παρακάτω), οπότε μην το επιλέξεις προς το παρόν.

Μια σημαντική επισήμανση που αξίζει να επαναλάβουμε: ένας επεξεργαστής που υποστηρίζει μόνο διαφανείς πληρωμές δημοσιεύει κάθε ποσό πληρωμής και διεύθυνση στο blockchain. Και με οποιονδήποτε φιλοξενούμενο μη custodial επεξεργαστή παραχωρείς το viewing key σου, ώστε η εταιρεία να μπορεί να βλέπει τις πληρωμές σου, παρόλο που δεν μπορεί να τις δαπανήσει. Η αυτοφιλοξενία είναι ο μόνος τρόπος να το αποφύγεις.

**ZGo προειδοποίηση υπηρεσίας, 29 Ιουλίου 2026.** Το backend του ZGo στο api.zgo.cash επέστρεφε HTTP 503 σε κάθε endpoint κατά τον έλεγχο αυτής της σελίδας. Το έργο δεν έχει εγκαταλειφθεί και ο συντηρητής του ήταν ενεργός στην κοινότητα αυτόν τον μήνα, αλλά επιβεβαίωσε ότι η υπηρεσία λειτουργεί πριν βασιστείς σε αυτή.

## Σύγκριση των επιλογών

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Πώς να διαβάσεις τις κάρτες

- **Θεματοφυλακή** είναι το αν ο επεξεργαστής κρατά το ZEC σου. Μη custodial σημαίνει ότι πηγαίνει σε πορτοφόλι που ελέγχεις εσύ.
- **Θωρακισμένο ZEC** είναι το αν μπορείς να πληρωθείς στο θωρακισμένο pool. Μόνο διαφανές σημαίνει ότι το ποσό και οι διευθύνσεις είναι δημόσια στο blockchain.
- **Αυτοφιλοξενία** είναι το αν μπορείς να εκτελείς το λογισμικό μόνος σου, χωρίς εταιρεία να μεσολαβεί.
- **Τέλη εμπόρου** δεν περιλαμβάνουν τα τέλη δικτύου του Zcash, τα οποία πληρώνει κάποιος σε κάθε περίπτωση.

Όταν ένας πάροχος δεν δημοσιεύει κάποια πληροφορία, η καταχώριση λέει «δεν αναφέρεται» ή «δεν τεκμηριώνεται» αντί να κάνει εικασίες. Αυτό δεν σημαίνει το ίδιο με το «όχι».

## [CipherPay](https://www.cipherpay.app)

*Δέξου Zcash σε λίγα λεπτά, μη custodial, χωρίς δεδομένα αγοραστή, χωρίς μεσάζοντα.*

Δίνεις στο CipherPay ένα κλειδί μόνο για προβολή, ώστε οι πληρωμές να πηγαίνουν απευθείας στο δικό σου πορτοφόλι και να μη διακρατεί ποτέ κεφάλαια. Χρησιμοποιεί νέα διεύθυνση για κάθε τιμολόγιο.

Μόνο Orchard. Δεν υποστηρίζει Sapling ή διαφανείς διευθύνσεις, παρόλο που το README του αποθετηρίου αναφέρει το Sapling.

Κοστίζει 1% ανά πληρωμή και τίποτα απολύτως αν το εκτελείς μόνος σου. Όλο το λογισμικό είναι ανοικτού κώδικα, ως δυαδικό αρχείο Rust με SQLite ή ως εικόνα Docker. Δεν απαιτείται KYC και οι αγοραστές δεν χρειάζονται λογαριασμό.

Οι ενσωματώσεις καλύπτουν τα Shopify, WooCommerce, ένα REST API, φιλοξενούμενη ολοκλήρωση αγοράς, συνδέσμους πληρωμής και QR για πληρωμές με φυσική παρουσία.

Υπάρχουν δύο πράγματα που πρέπει να σταθμίσεις. Ξεκίνησε τον Φεβρουάριο του 2026 και δεν έχει δημοσιευμένο έλεγχο ασφαλείας. Επιπλέον, στο φιλοξενούμενο πακέτο ο διαχειριστής κρατά το viewing key σου, άρα μπορεί να βλέπει τις πληρωμές σου. Η αυτοφιλοξενία το αποτρέπει. Οι θωρακισμένες πληρωμές είναι επίσης οριστικές, οπότε για επιστροφή χρημάτων ο αγοραστής πρέπει να σου δώσει μια διεύθυνση.

**Τελευταία επαλήθευση:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*Το BTCPay Server είναι ένας επεξεργαστής πληρωμών κρυπτονομισμάτων ανοικτού κώδικα, για αυτοφιλοξενία.*

Η ισχυρότερη επιλογή ως προς τη θεματοφυλακή. Το backend του πορτοφολιού του είναι μόνο για προβολή και δεν κρατά seed ή μυστικό κλειδί, οπότε ακόμη κι αν παραβιαστεί ο διακομιστής δεν μπορεί να δαπανήσει τα χρήματά σου.

Υποστηρίζει μόνο θωρακισμένες διευθύνσεις, συγκεκριμένα τις Sapling, Orchard και τις ενοποιημένες διευθύνσεις. Δεν υπάρχει διαφανής εναλλακτική, οπότε μην βασιστείς σε αυτή.

Για να το εγκαταστήσεις χρειάζεσαι το fork btcpay-zcash Docker στον κλάδο feat/zec, καθώς και ένα viewing key που έχεις εξαγάγει από πορτοφόλι όπως το Zkool ή το Zingo. Από προεπιλογή συνδέεται σε απομακρυσμένο lightwalletd, ή μπορείς να εκτελείς μόνος σου τα Zebra και lightwalletd.

Υπάρχει ένας περιορισμός που πρέπει να γνωρίζεις: το πρόσθετο χρησιμοποιεί ένα μόνο πορτοφόλι Zcash για κάθε κατάστημα σε μια εγκατάσταση, γι’ αυτό μην το εκτελείς σε κοινόχρηστο διακομιστή. Η υποστήριξη για ξεχωριστά πορτοφόλια ανά κατάστημα είναι υπό ανάπτυξη.

Το ίδιο το λογισμικό δεν έχει τέλη. Πληρώνεις τα τέλη δικτύου του Zcash και ό,τι κοστίζει η φιλοξενία σου.

**Τελευταία επαλήθευση:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Ένας δωρεάν, αυτοφιλοξενούμενος επεξεργαστής Zcash payment για διαδικτυακούς εμπόρους, που εκτελείται ως container Docker ή ενσωματώνεται ως crate Rust.*

Ένας δωρεάν επεξεργαστής ανοικτού κώδικα (MIT), κατασκευασμένος από τον Andrew Arnott, ο οποίος τον χρησιμοποιεί ήδη για πραγματικές πληρωμές στη δική του εφαρμογή.

Κρατά μόνο ένα incoming viewing key (UIVK). Μπορεί να βλέπει τις πληρωμές να φτάνουν, αλλά δεν μπορεί να τις δαπανήσει, οπότε ακόμη κι αν παραβιαστεί ο διακομιστής δεν μπορεί να μετακινήσει τα κεφάλαιά σου. Το κλειδί παραμένει στον δικό σου διακομιστή, άρα καμία εταιρεία δεν βλέπει τις πληρωμές σου.

Κάθε ολοκλήρωση αγοράς λαμβάνει μια νέα ενοποιημένη διεύθυνση με δέκτες Sapling και Orchard, χωρίς διαφανή δέκτη. Οι πληρωμές πηγαίνουν απευθείας στο δικό σου πορτοφόλι.

Δεν έχει τέλη, λογαριασμό ή χρέωση βάσει χρήσης. Πληρώνεις τα τέλη δικτύου του Zcash και τη φιλοξενία σου.

Είναι διαθέσιμο μόνο για αυτοφιλοξενία: ένα container Docker ή ένα crate Rust μέσα σε εφαρμογή που ήδη εκτελείς. Διαβάζει την αλυσίδα από διακομιστή lightwalletd της επιλογής σου, οπότε δεν χρειάζεσαι πλήρη κόμβο.

Η ρύθμισή του απαιτεί κώδικα, όχι πρόσθετο. Στο ταμείο, ο ιστότοπός σου ζητά από την υπηρεσία μια διεύθυνση πληρωμής και έναν κωδικό QR, και η υπηρεσία ενημερώνει τον ιστότοπό σου όταν φτάσουν τα χρήματα μέσω υπογεγραμμένων webhooks. Υπάρχει npm client για backend JavaScript και TypeScript, καθώς και ένα κατάστημα [επίδειξης ανοικτού κώδικα](https://github.com/nerdcash/zcash-payment-demo-store) από το οποίο μπορείς να πάρεις ιδέες. Δεν υπάρχει πρόσθετο Shopify ή WooCommerce, οπότε πρέπει να ελέγχεις τον κώδικα του ιστότοπού σου ή να έχεις προγραμματιστή που τον ελέγχει.

Υπάρχουν πράγματα που πρέπει να σταθμίσεις. Είναι καινούργιο: το αποθετήριο ξεκίνησε τον Ιούνιο του 2026, το npm client είναι στην έκδοση 0.1, δεν υπάρχουν ακόμη εκδόσεις με ετικέτα και δεν έχει δημοσιευτεί έλεγχος ασφαλείας. Το API του δεν έχει δική του σύνδεση, γι’ αυτό κράτησέ το σε ιδιωτικό δίκτυο και μην το ανοίξεις ποτέ στο διαδίκτυο. Και όπως συμβαίνει με κάθε θωρακισμένη πληρωμή, για επιστροφή χρημάτων ο αγοραστής πρέπει να σου δώσει μια διεύθυνση.

**Τελευταία επαλήθευση:** 2026-11-01

## [ZGo](https://zgo.cash/)

*Το ZGo είναι μια ηλεκτρονική πλατφόρμα πληρωμών που λειτουργεί απευθείας μεταξύ του πελάτη σου και εσένα, χωρίς να εμπλέκονται τρίτοι.*

Ένα ταμείο που εκτελείς σε πρόγραμμα περιήγησης, ώστε ένας φορητός υπολογιστής, ένα tablet ή ένα τηλέφωνο να γίνεται το σημείο πληρωμής. Υπάρχει επίσης πρόσθετο WooCommerce και REST API. Κατασκευάστηκε από τη Vergara Technologies και χρηματοδοτήθηκε από το Zcash Community Grants, συμπεριλαμβανομένης της μετάβασης από το zcashd στο Zebra.

Τα κεφάλαια πηγαίνουν από τον πελάτη απευθείας στο πορτοφόλι σου, χωρίς κανέναν ενδιάμεσο.

Είναι θωρακισμένο και υποστηρίζει τα Sapling και Orchard μέσω ενοποιημένων διευθύνσεων, ενώ ακολουθεί το ZIP 321. Καμία τρέχουσα πηγή δεν αναφέρει υποστήριξη για διαφανείς διευθύνσεις, γι’ αυτό αυτή η σελίδα δεν ισχυρίζεται πλέον ότι τις υποστηρίζει.

Δεν μπορείς ουσιαστικά να το φιλοξενήσεις μόνος σου. Το ZGo εκτελεί την υποδομή Zcash για λογαριασμό σου και δεν δημοσιεύει οδηγό εγκατάστασης. Ο πηγαίος κώδικας είναι δημόσιος στον διακομιστή Git του συντηρητή, αν και το αντίγραφο GitLab που συνήθως βρίσκει ο κόσμος είναι ένα παρωχημένο mirror του 2022.

Δεν είναι δωρεάν. Το ZGo πουλά προπληρωμένες συνεδρίες και χρειάζεσαι συνεδρία Pro για WooCommerce, αλλά η σελίδα τιμών δεν είναι προς το παρόν προσβάσιμη, οπότε δεν παραθέτουμε ποσό εδώ.

**Τελευταία επαλήθευση:** 2026-07-29

## [Flexa](https://flexa.co/)

*Το Flexa είναι ένα δίκτυο πληρωμών που επιτρέπει στους πελάτες να δαπανούν ψηφιακά περιουσιακά στοιχεία, μεταξύ των οποίων και Zcash, σε καταστήματα λιανικής από πορτοφόλι αυτοθεματοφυλακής.*

Το Flexa δεν είναι πύλη ολοκλήρωσης αγοράς, οπότε δεν αποτελεί swap για τις υπόλοιπες επιλογές εδώ. Ο πελάτης ανοίγει ένα πορτοφόλι με δυνατότητα Flexa, όπως το Zodl, εμφανίζει έναν κωδικό μίας χρήσης και το κατάστημα τον σαρώνει. Δεν υπάρχει τιμολόγιο ZEC ούτε πρόσθετο ηλεκτρονικού εμπορίου.

Ο πελάτης κρατά τα δικά του νομίσματα μέχρι τη στιγμή που πληρώνει. Εσύ, ως έμπορος, δεν λαμβάνεις ποτέ ZEC. Το Flexa εκκαθαρίζει την πληρωμή στο νόμισμα που επιλέγεις, οπότε εκείνο διαχειρίζεται το κομμάτι των κρυπτονομισμάτων.

Η ανακοίνωση του ίδιου του Flexa περιγράφει την ενσωμάτωση Zcash ως πληρωμή με θωρακισμένο ZEC. Δεν δημοσιεύεται πουθενά ο τύπος διεύθυνσης στον οποίο λαμβάνει πληρωμές το Flexa.

Το τέλος είναι 1% ανά πληρωμή, με μετατροπή και θεματοφυλακή χωρίς επιπλέον χρέωση.

Λειτουργεί στις Ηνωμένες Πολιτείες και, από τον Ιούλιο του 2026, σε 37 χώρες και εδάφη SEPA. Δεν αναφέρεται αν μπορείς να δαπανήσεις το ZEC συγκεκριμένα στην Ευρώπη.

**Τελευταία επαλήθευση:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*Το NOWPayments είναι μια πύλη πληρωμών κρυπτονομισμάτων που επιτρέπει στους εμπόρους να δέχονται εύκολα Zcash payments και δωρεές.*

Δεν υποστηρίζει θωρακισμένες πληρωμές. Η τεκμηρίωσή τους λέει να ορίσεις διαφανή διεύθυνση για το Zcash, και το ZEC είναι το μόνο νόμισμα που αναφέρουν ρητά γι’ αυτόν τον σκοπό. Κάθε πληρωμή που λαμβάνεις είναι δημόσια στο blockchain.

Είναι μη custodial από προεπιλογή. Οι συχνές ερωτήσεις τους λένε ότι δεν αποθηκεύουν κεφάλαια και δεν κρατούν ποτέ ιδιωτικά κλειδιά. Υπάρχει προαιρετικό υπόλοιπο θεματοφυλακής, γι’ αυτό έλεγξε τις ρυθμίσεις του λογαριασμού σου αν θέλεις να είσαι βέβαιος.

Τα τέλη είναι 0,5% για απευθείας πληρωμή ή 1% για πληρωμές πολλαπλών νομισμάτων, σταθερής ισοτιμίας ή με «πληρωμή τελών από τον χρήστη», συν τα τέλη δικτύου.

Διατίθεται παγκοσμίως, εκτός από εκεί όπου απαγορεύεται από τον νόμο. Δεν χρειάζεσαι KYC για να αρχίσεις να δέχεσαι κρυπτονομίσματα, μόνο για να κάνεις ανάληψη fiat.

**Τελευταία επαλήθευση:** 2026-07-29

## [Plisio](https://plisio.net/)

*Το Plisio είναι μια πύλη πληρωμών κρυπτονομισμάτων που έχει αναφέρει υποστήριξη για το Zcash. Η επεξεργασία πληρωμών έχει ανασταλεί προς το παρόν· δες την ειδοποίηση με ημερομηνία παραπάνω.*

> **Οι πληρωμές έχουν ανασταλεί — έλεγχος στις 12 Νοεμβρίου 2026.** Η Plisio [αρχική σελίδα](https://plisio.net/) αναφέρει ότι οι εισερχόμενες και εξερχόμενες πληρωμές έχουν ανασταλεί προσωρινά, όσο γίνονται εργασίες αποκατάστασης. Επικοινώνησε με τον πάροχο πριν στείλεις κεφάλαια. Η σελίδα της ειδικά για το Zcash επιστρέφει αυτήν τη στιγμή 404· αυτό δεν αποδεικνύει ότι το ZEC έχει αφαιρεθεί από τη λίστα. Τα παρακάτω στοιχεία για τα τέλη, τη θεματοφυλακή και την υποστήριξη διευθύνσεων εξετάστηκαν τελευταία φορά στις 29 Ιουλίου 2026 και δεν έχουν επαληθευτεί ξανά.

Να θεωρείς ότι παρέχει θεματοφυλακή. Το μάρκετινγκ του Plisio το αποκαλεί μη custodial, αλλά οι δικές του σελίδες βοήθειας περιγράφουν υπόλοιπα που διατηρούνται στην πλατφόρμα, ψυχρή αποθήκευση και διαδικασία ανάληψης. Ο ισχυρισμός περί μη custodial λειτουργίας δεν κατέστη δυνατό να επιβεβαιωθεί.

Το Plisio δεν αναφέρει ποτέ ποιους τύπους διευθύνσεων Zcash χρησιμοποιεί, οπότε υπέθεσε ότι είναι διαφανείς μέχρι κάποιος να επιβεβαιώσει το αντίθετο.

Το πορτοφόλι είναι δωρεάν, η πύλη και το API κοστίζουν 0,5%, ενώ το White Label κοστίζει 1,5%. Το White Label είναι μετονομασμένη έκδοση της φιλοξενούμενης υπηρεσίας τους, όχι αυτοφιλοξενία.

Δεν χρειάζεσαι KYC για να λάβεις πληρωμές και δεν δημοσιεύεται κατάλογος χωρών με περιορισμούς.

**Τελευταία επαλήθευση:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Το Binance Pay είναι μια πλατφόρμα πληρωμών κρυπτονομισμάτων που υποστηρίζει το Zcash payments.*

Το Binance απορρίπτει το ZEC που αποστέλλεται από θωρακισμένες διευθύνσεις. Αυτή η απόρριψη είναι ο λόγος που δημιουργήθηκαν οι διευθύνσεις TEX.

Είναι πλήρως custodial. Οι πληρωμές μεταφέρονται off-chain μεταξύ πορτοφολιών Binance Pay και χρειάζεσαι επαληθευμένο λογαριασμό Binance.

Οι μεταφορές από πορτοφόλι σε πορτοφόλι είναι δωρεάν, οι πληρωμές προς εμπόρους κοστίζουν 0,8% με ανώτατο όριο 5 USD και οι έμποροι Mini Program πληρώνουν 1%.

Έλεγξε τη διαθεσιμότητα στην περιοχή σου πριν βασιστείς σε αυτό. Το Binance Pay δεν προσφέρεται σε ορισμένες χώρες και κλάδους, το ZEC έχει αφαιρεθεί από τη λίστα για χρήστες στη Γαλλία, την Ισπανία, την Ιταλία και την Πολωνία από το 2023, και η υπηρεσία στον ΕΟΧ έχει διαταραχθεί στο πλαίσιο του MiCA.

**Τελευταία επαλήθευση:** 2026-07-29

## Δεν δέχονται πλέον ZEC

Και οι δύο αυτές υπηρεσίες εμφανίζονταν παλαιότερα εδώ. Ο ενημερωμένος κατάλογος νομισμάτων κάθε παρόχου ελέγχθηκε στις 29 Ιουλίου 2026 και το Zcash έχει αφαιρεθεί και από τους δύο.

**CoinPayments** δεν αναφέρει το ZEC στον κατάλογο νομισμάτων v2, στον παλαιότερο κατάλογο ή στο API ζωντανών νομισμάτων του, ενώ το άρθρο Zcash ανακατευθύνει πλέον στην αρχική σελίδα.

**CoinGate** δεν αναφέρει το ZEC στη σελίδα υποστηριζόμενων νομισμάτων ή στο δημόσιο API του. Δεν ανακοινώθηκε αφαίρεση από τη λίστα, οπότε ο λόγος και η ημερομηνία είναι άγνωστα.

Αν κάποια από τις δύο το Zcash ξαναφέρει, πρόσθεσέ το πάλι με νέα ημερομηνία επαλήθευσης.

## Διατήρηση της ακρίβειας αυτής της σελίδας

Η υποστήριξη νομισμάτων ιδιωτικότητας αλλάζει, επομένως η ακρίβεια αυτής της σελίδας εξαρτάται από τον τελευταίο έλεγχο. Όταν την ελέγχεις:

1. Έλεγξε τον κατάλογο νομισμάτων ή το API του ίδιου του παρόχου. Οι κατάλογοι τρίτων ήταν παρωχημένοι και για τους δύο επεξεργαστές που αφαιρέθηκαν παραπάνω.
2. Έλεγξε ποιους τύπους διευθύνσεων Zcash υποστηρίζει. Η ένδειξη «Υποστηρίζει Zcash» συνήθως σημαίνει ότι υποστηρίζει μόνο διαφανείς διευθύνσεις.
3. Ενημέρωσε την ημερομηνία επαλήθευσης στον πίνακα και στην ενότητα του συγκεκριμένου παρόχου.
