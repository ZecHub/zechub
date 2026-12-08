[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Πρωτόκολλο Namada

Το Namada είναι ένα blockchain Layer 1 με συναίνεση απόδειξης συμμετοχής, σχεδιασμένο για ιδιωτικότητα ανεξάρτητη από τα περιουσιακά στοιχεία και διαλειτουργική μεταξύ αλυσίδων. Κάθε περιουσιακό στοιχείο που φτάνει στο Namada, είτε είναι ανταλλάξιμο είτε όχι, μπορεί να μεταφερθεί μέσω ενός κοινόχρηστου θωρακισμένου pool που χρησιμοποιεί μια βελτιωμένη εκδοχή του σχεδιασμού Sapling του Zcash.

> **Κατάσταση.** Το mainnet του Namada ξεκίνησε τον Δεκέμβριο του 2024. Η συμμαχία με το Zcash που περιγράφεται παρακάτω ξεκίνησε ως πρόταση το 2023. Το θωρακισμένο airdrop ZEC–NAM εξακολουθούσε να εξειδικεύεται σε συζητήσεις στο Zcash Community Forum το 2025 και το 2026, και δεν έχει επιβεβαιωθεί ότι η γέφυρα Zcash–Namada είναι ενεργή. Έλεγξε το [forum](https://forum.zcashcommunity.com) και το [namada.net](https://namada.net/blog) πριν βασιστείς σε οποιοδήποτε από τα δύο.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Πώς λειτουργεί η ιδιωτικότητά του

Το Namada χρησιμοποιεί το **Multi-Asset Shielded Pool (MASP)**, μια βελτιωμένη εκδοχή του κυκλώματος Sapling του Zcash. Όλα τα υποστηριζόμενα περιουσιακά στοιχεία, συμπεριλαμβανομένων των NFT που έχουν γεφυρωθεί από το ETH, του ATOM και του NAM, μοιράζονται το ίδιο θωρακισμένο σύνολο, οπότε μια θωρακισμένη μεταφορά φαίνεται ίδια ό,τι κι αν μεταφέρει.

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **Ένα κοινόχρηστο σύνολο.** Η ιδιωτικότητα δεν διαχωρίζεται ανάμεσα στα περιουσιακά στοιχεία. Ένα token με μικρό όγκο έχει την ίδια προστασία με ένα token με μεγάλο όγκο, ενώ περισσότεροι χρήστες βελτιώνουν το σύνολο για όλους.
- **zk-SNARKs για όλα τα token.** Το Namada μεταφέρει ιδιωτικά εγγενή και μη εγγενή, ανταλλάξιμα και μη ανταλλάξιμα token με zk-SNARKs, όπως κάνει το Zcash για το ZEC.
- **Ανταμοιβές για το θωρακισμένο σύνολο.** Το ενημερωμένο κύκλωμα MASP περιλαμβάνει ένα κύκλωμα Convert που ανταμείβει όσους διατηρούν θωρακισμένα περιουσιακά στοιχεία. Το Namada αντιμετωπίζει το θωρακισμένο σύνολο ως δημόσιο αγαθό που δεν είναι αποκλειστικό και δεν είναι ανταγωνιστικό, και οι ανταμοιβές χρηματοδοτούν την ιδιωτικότητα ως τέτοιο αγαθό.

Διάβασε περισσότερα στην [εισαγωγή του πρωτοκόλλου](https://namada.net/blog/what-is-namada) του Namada.

## Σύνδεση με άλλες αλυσίδες

- **IBC.** Το Namada συνδέεται με κάθε αλυσίδα γρήγορης οριστικοποίησης που υποστηρίζει το πρωτόκολλο Inter-Blockchain Communication.
- **Γέφυρα Ethereum.** Μια αμφίδρομη γέφυρα χωρίς ανάγκη εμπιστοσύνης αποτελεί μέρος του ίδιου του πρωτοκόλλου και όχι ένα ξεχωριστό σύστημα. Οι επικυρωτές του Namada τη λειτουργούν παράλληλα με το βασικό λογισμικό και ενεργούν ως αναμεταδότες για μεταφορές προς το Namada. Για τις μεταφορές προς το Ethereum χρησιμοποιούνται εξωτερικοί αναμεταδότες, οι οποίοι δεν έχουν ευθύνη για την επικύρωση ή την ασφάλεια της γέφυρας.
- **Ασφάλεια.** Η γέφυρα επιβάλλει ελέγχους ροής σε κάθε σύνδεση, ενώ οι εσφαλμένες μεταφορές Ethereum αντιμετωπίζονται ως παράπτωμα που μπορεί να οδηγήσει σε slashing.

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## Ταχύτητα και τέλη

Το Namada συνδυάζει γρήγορη δημιουργία αποδείξεων με σύγχρονη συναίνεση Byzantine Fault Tolerant (BFT). Οι φθηνότερες αποδείξεις επιτρέπουν τη γρήγορη επαλήθευση των θωρακισμένων μεταφορών, ενώ η συναίνεση BFT εξασφαλίζει την οριστικοποίηση: μόλις επιβεβαιωθεί μια συναλλαγή, είναι μη αναστρέψιμη, γεγονός που εξαλείφει τον κίνδυνο διπλής δαπάνης ή επαναφοράς. Το έργο αναφέρει ότι έτσι επιτυγχάνονται χαμηλά τέλη και γρήγορη επιβεβαίωση.

## Namada και Zcash

Στο [RFC για μια στρατηγική συμμαχία](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash), η ομάδα του Namada πρότεινε τρία πράγματα που αφορούν τα δύο περιουσιακά στοιχεία, τις δύο αλυσίδες και τις δύο κοινότητες:

1. **Ένα pool επιχορηγήσεων** για τη χρηματοδότηση έργων που ωφελούν τόσο το Zcash όσο και το Namada.
2. **Ένα airdrop NAM** για τους κατόχους ZEC.
3. **Μια γέφυρα με ελαχιστοποιημένη ανάγκη εμπιστοσύνης** ανάμεσα στο Zcash και το Namada. Έπειτα, οι κάτοχοι ZEC (Zolders) θα μπορούσαν να χρησιμοποιούν το ZEC στο Namada και μέσω αυτού να έχουν πρόσβαση στα ευρύτερα οικοσυστήματα Cosmos και Ethereum.

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

Η συζήτηση συνεχίζεται στο [ZcashCommunity Forum](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372).

## Σύνδεσμοι

- [Ιστότοπος του Namada](https://namada.net/)
- [Ιστολόγιο του Namada](https://namada.net/blog)
- [Τεκμηρίωση του Namada](https://docs.namada.net/)
- [Επίσημο βίντεο: στρατηγική συμμαχία Namada–Zcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)
