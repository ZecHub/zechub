# Arti: ο client Tor στο Rust

Το Arti είναι η επανεγγραφή του client Tor του έργου Tor σε Rust. Είναι σχεδιασμένο ώστε να είναι αρθρωτό, ενσωματώσιμο και έτοιμο για παραγωγή, με τα ίδια πρωτόκολλα ανωνυμίας όπως η υλοποίηση σε C και με ασφάλεια μνήμης χάρη στη γλώσσα.

> **Κατάσταση.** Η πιο πρόσφατη έκδοση είναι η Arti 2.6.0 (1 Σεπτεμβρίου 2026), σύμφωνα με την ανακοίνωση του έργου [Tor](https://blog.torproject.org/arti_2_6_0_released/). Ο έλεγχος συμφόρησης και η κρυπτογράφηση Counter Galois Onion είναι πλέον πάντα ενεργά. Η εκτέλεση του Arti ως **relay** είναι ακόμη υπό ανάπτυξη, επομένως προς το παρόν είναι μόνο client. **Δεν υπάρχουν επίσημα έτοιμα προς χρήση εκτελέσιμα αρχεία**: το δημιουργείς από τον πηγαίο κώδικα, όπως περιγράφεται παρακάτω.

## Εγκατάσταση και εκτέλεση του Arti ως SOCKS proxy

<PointList>

<PointItem n="1" title="Εγκατάσταση του Rust">

Εγκατάστησε μια λειτουργική αλυσίδα εργαλείων Rust από τον ιστότοπο του [Rust](https://www.rust-lang.org/) (στα Windows, χρησιμοποίησε τα [rustup](https://rustup.rs/) και τα Visual Studio Build Tools) και έπειτα έλεγξέ την:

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

<PointItem n="3" title="Δημιουργία του εκτελέσιμου αρχείου">

```sh
cargo build -p arti --release
```

Το εκτελέσιμο αρχείο δημιουργείται στη θέση `target/release/arti`.

</PointItem>

<PointItem n="4" title="Εκκίνηση του SOCKS proxy">

```sh
./target/release/arti proxy -p 9150
```

Αυτό εκκινεί το Arti ως SOCKS5 proxy στη θύρα 9150, την ίδια θύρα που χρησιμοποιεί το πρόγραμμα περιήγησης Tor.

</PointItem>

<PointItem n="5" title="Ρύθμιση των εφαρμογών σου για χρήση του proxy">

Στις ρυθμίσεις proxy του προγράμματος περιήγησης ή άλλης εφαρμογής σου, όρισε το SOCKS5 proxy σε `localhost:9150`. Έπειτα, η κίνηση από αυτή την εφαρμογή περνά από το δίκτυο Tor.

</PointItem>

</PointList>

## Πώς λειτουργεί

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

Η εφαρμογή επικοινωνεί με το Arti μέσω SOCKS5 και το Arti επικοινωνεί με το δίκτυο Tor, οπότε η κίνησή σου ανωνυμοποιείται κατά την έξοδο.

## Συνεισφορά

Ο κώδικας βρίσκεται στο αποθετήριο [Arti GitLab](https://gitlab.torproject.org/tpo/core/arti). Η βάση κώδικα εξακολουθεί να αλλάζει, οπότε περίμενε αναδιαμορφώσεις καθώς προστίθενται λειτουργίες.

1. Κάνε fork το αποθετήριο στο GitLab (χρειάζεσαι λογαριασμό).
2. Πρόσθεσε το fork σου ως remote, αντικαθιστώντας το `_name_` με το όνομα χρήστη σου στο GitLab:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. Άνοιξε ένα merge request από το fork σου στη διεύθυνση `https://gitlab.torproject.org/_name_/arti/-/merge_requests`.

Κατά την αναθεώρηση, πρόσθεσε νέα commits αντί να κάνεις rebase και squash· χρησιμοποίησε commits `fixup!` ή `squash!`, αν χρειάζεται, ώστε να μπορούν να συγχωνευτούν αυτόματα αργότερα.
