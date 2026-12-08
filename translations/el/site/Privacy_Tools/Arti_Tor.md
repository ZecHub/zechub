# Arti: ο client Tor στο Rust

Το Arti είναι η επανεγγραφή του client Tor στο Rust από το Project Tor. Έχει σχεδιαστεί ώστε να είναι αρθρωτό, ενσωματώσιμο και έτοιμο για παραγωγική χρήση, με τα ίδια πρωτόκολλα ανωνυμίας όπως η υλοποίηση σε C, καθώς και με ασφάλεια μνήμης χάρη στη γλώσσα.

> **Κατάσταση.** Η πιο πρόσφατη έκδοση είναι η Arti 2.6.0 (1 Σεπτεμβρίου 2026), σύμφωνα με την ανακοίνωση του Project [Tor](https://blog.torproject.org/arti_2_6_0_released/). Ο έλεγχος συμφόρησης και η κρυπτογράφηση Counter Galois Onion είναι πλέον πάντα ενεργά. Η λειτουργία του Arti ως **relay** βρίσκεται ακόμη υπό ανάπτυξη, επομένως προς το παρόν είναι μόνο client. **Δεν υπάρχουν επίσημα προμεταγλωττισμένα δυαδικά αρχεία**: το δημιουργείς από τον πηγαίο κώδικα, όπως περιγράφεται παρακάτω.

## Εγκατάσταση και εκτέλεση του Arti ως διακομιστή μεσολάβησης SOCKS

<PointList>

<PointItem n="1" title="Εγκατάσταση του Rust">

Εγκατάστησε μια λειτουργική αλυσίδα εργαλείων Rust από τον ιστότοπο [Rust](https://www.rust-lang.org/) (στα Windows, χρησιμοποίησε τα [rustup](https://rustup.rs/) και τα Visual Studio Build Tools) και, στη συνέχεια, έλεγξέ την:

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Κλωνοποίηση του αποθετηρίου Arti">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="Δημιουργία του δυαδικού αρχείου">

```sh
cargo build -p arti --release
```

Το δυαδικό αρχείο δημιουργείται στη διαδρομή `target/release/arti`.

</PointItem>

<PointItem n="4" title="Εκκίνηση του διακομιστή μεσολάβησης SOCKS">

```sh
./target/release/arti proxy -p 9150
```

Έτσι, το Arti ξεκινά ως διακομιστής μεσολάβησης SOCKS5 στη θύρα 9150, την ίδια θύρα που χρησιμοποιεί ο Tor Browser.

</PointItem>

<PointItem n="5" title="Ρύθμιση των εφαρμογών σου ώστε να το χρησιμοποιούν">

Στις ρυθμίσεις διακομιστή μεσολάβησης του browser ή άλλης εφαρμογής σου, όρισε τον διακομιστή μεσολάβησης SOCKS5 σε `localhost:9150`. Στη συνέχεια, η κίνηση από αυτή την εφαρμογή περνά μέσω του δικτύου Tor.

</PointItem>

</PointList>

## Πώς λειτουργεί

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Η εφαρμογή επικοινωνεί με το Arti μέσω SOCKS5, ενώ το Arti επικοινωνεί με το δίκτυο Tor, ώστε η κίνησή σου να ανωνυμοποιείται κατά την έξοδό της.

## Συνεισφορά

Ο κώδικας βρίσκεται στο αποθετήριο GitLab του [Arti](https://gitlab.torproject.org/tpo/core/arti). Η βάση κώδικα εξακολουθεί να αλλάζει, επομένως να περιμένεις αναδιαμορφώσεις καθώς προστίθενται λειτουργίες.

1. Κάνε fork του αποθετηρίου στο GitLab (χρειάζεσαι λογαριασμό).
2. Πρόσθεσε το fork σου ως remote, αντικαθιστώντας το `_name_` με το όνομα χρήστη σου στο GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Άνοιξε ένα merge request από το fork σου στο `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Κατά τη διάρκεια της αξιολόγησης, πρόσθετε νέα commits αντί να κάνεις rebase και squash· χρησιμοποίησε commits `fixup!` ή `squash!`, αν χρειάζεται, ώστε να μπορούν να γίνουν αυτόματα squash αργότερα.
