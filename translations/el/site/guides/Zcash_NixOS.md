<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Επεξεργασία σελίδας"/>
</a>

# Εκτέλεση υπηρεσιών Zcash σε NixOS (zcash.nix)

Το [zcash.nix](https://github.com/cypherpunktech/zcash.nix) είναι ένα σύνολο πακέτων Nix και modules NixOS για τη στοίβα κόμβων Zcash, που δημοσιεύεται από το [Cypherpunk](https://cypherpunk.com/) με την άδεια MIT. Κάθε πακέτο δημιουργείται από ένα καρφιτσωμένο upstream tag ή commit και κάθε υπηρεσία εκτελείται ως sandboxed μονάδα systemd. Σε NixOS, ένας πλήρης κόμβος με έναν indexer δίπλα του απαιτεί λίγες γραμμές ρυθμίσεων αντί για χειροκίνητη δημιουργία, λογαριασμό χρήστη και χειρόγραφο αρχείο υπηρεσίας.

## Με λίγα λόγια

* Ένα flake σου παρέχει τα `zebrad`, Zakura, Zaino, Zinder, lightwalletd, lightwalletd-rs, Zallet, Ztreamer και zpay, δημιουργημένα από καρφιτσωμένο πηγαίο κώδικα για τα `x86_64-linux`, `aarch64-linux` και `aarch64-darwin`.
* Σε NixOS, το `services.zcash.<service>.<name>` δηλώνει ένα instance: τη δική του μονάδα systemd `<service>-<name>`, τον δικό του κατάλογο κατάστασης `/var/lib/<service>-<name>` και τον δικό του χρήστη. Ένας κόμβος Mainnet και ένας κόμβος Testnet μπορούν να εκτελούνται παράλληλα.
* Οι μονάδες έχουν το ίδιο είδος sandboxing systemd με τον οδηγό [Θωρακισμένος Zebra πλήρης κόμβος](/guides/hardened-zebrad), γραμμένο μία φορά για κάθε υπηρεσία. Το RPC παραμένει στο localhost με cookie authentication και το `openFirewall` ανοίγει μόνο τη θύρα peer-to-peer.
* Ένας indexer μπορεί να ακολουθεί έναν κόμβο στον ίδιο host: ξεκινά αφού απαντήσει το RPC του κόμβου και διαβάζει το cookie του κόμβου μέσω systemd, ώστε οι δύο να διατηρούν ξεχωριστούς χρήστες.
* Ένα προαιρετικό binary cache εξοικονομεί ώρες compilation. Η χρήση του σημαίνει ότι εμπιστεύεσαι το CI του έργου. Χωρίς αυτό, όλα δημιουργούνται από τον πηγαίο κώδικα.

## Τι πακετάρει

Εκδόσεις καρφιτσωμένες στο `main` στις 18 Νοεμβρίου 2026. Το έργο τις ενημερώνει καθώς κυκλοφορούν upstream εκδόσεις (μόνο στις 17 Νοεμβρίου: Zebra 7.1.0, Zakura 1.8.9, Zinder 0.16.4), επομένως έλεγξε τα [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) για τα τρέχοντα pins.

| Πακέτο | Τι είναι | Καρφιτσωμένο | Binaries |
| --- | --- | --- | --- |
| `zakura` | Πλήρης κόμβος [Zakura](/zcash-tech/zakura-node) | 1.8.9 | `zakurad`, `zakura-prune-state`, `zakura-rollback-state` |
| `zebra` | Ο κόμβος Zcash Foundation του [Zebra](/zcash-tech/zebra-full-node) | 7.1.0 | `zebrad` |
| `zaino` | Ο indexer και light-wallet server του Zingo Labs ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Ο alpha indexer του Zcash Foundation ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`, `zinder-projector`, `zinder-query`, `zinder-compat-lightwalletd` |
| `ztreamer` | Light-wallet server με ενσωματωμένο κόμβο Zakura | unstable snapshot (17 Νοεμβρίου 2026) | `ztreamerd` |
| `lightwalletd` | Ο Go light-client server ([κόμβοι Lightwallet](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Ένας light-client server Rust | 0.2.0 | `lightwalletd-rs` |
| `zallet` | Το πορτοφόλι RPC που αντικαθιστά το πορτοφόλι του zcashd | 0.1.0-beta.3 | `zallet` |
| `zpay` | Διευκολυντής πληρωμών για x402 και MPP | unstable snapshot (21 Ιουλίου 2026) | `zpay-runtime`, `zspend-runtime` |

Δεν υπάρχει πακέτο zcashd: το zcashd έχει αποσυρθεί (δες [Πλήρεις κόμβοι](/zcash-tech/full-nodes)).

## Δοκίμασε ένα binary χωρίς εγκατάσταση

Με εγκατεστημένο το Nix (με ενεργοποιημένα flakes), οποιοδήποτε πακέτο εκτελείται απευθείας από το αποθετήριο:

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## Εκτέλεση κόμβου σε NixOS

Πρόσθεσε το flake ως input και εισήγαγε το module του στο system flake σου:

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

Ένας κόμβος Mainnet Zebra, με το RPC του στο localhost:

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

Αυτό δημιουργεί τη μονάδα `zebra-mainnet` με την κατάστασή της στο `/var/lib/zebra-mainnet`. Το `settings` εγγράφεται ως το δικό TOML αρχείο του κόμβου, επομένως κάθε επιλογή από το βιβλίο [Zebra](https://zebra.zfnd.org) λειτουργεί εκεί. Το Zakura λειτουργεί με τον ίδιο τρόπο υπό το `services.zcash.zakura.<name>`. Για έναν κόμβο Testnet δίπλα του, πρόσθεσε ένα δεύτερο instance με το `settings.network.network = "Testnet"` και διαφορετική θύρα RPC.

Τα `sudo systemctl status zebra-mainnet` και `journalctl -u zebra-mainnet -f` δείχνουν τι κάνει.

## Πρόσθεσε έναν indexer για light wallets

Ένας κόμβος από μόνος του δεν εξυπηρετεί light wallets (δες [κόμβοι Lightwallet](/zcash-tech/lightwallet-nodes)). Το Zaino μπορεί να ακολουθήσει τον παραπάνω κόμβο:

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

Με ορισμένο το `node`, η μονάδα Zaino ξεκινά μόλις απαντήσει το RPC του κόμβου, επανεκκινείται όταν επανεκκινείται ο κόμβος και κάνει authentication με το RPC cookie του κόμβου, το οποίο το systemd παραδίδει ως credential. Τα lightwalletd και lightwalletd-rs έχουν τα δικά τους modules (`services.zcash.lightwalletd.<name>`, `services.zcash.lightwalletd-rs.<name>`). Δεν θα δημιουργηθούν χωρίς πιστοποιητικό και κλειδί TLS (`tls.certFile`, `tls.keyFile`). Η επιλογή `insecureNoTLS` υπάρχει, αλλά η τεκμηρίωσή της προειδοποιεί ότι τα πορτοφόλια στέλνουν τα μοτίβα ερωτημάτων των viewing key τους μέσω αυτής της σύνδεσης, επομένως χρησιμοποίησέ την μόνο πίσω από reverse proxy που τερματίζει TLS στον ίδιο host ή σε δοκιμή.

Η πλήρης λίστα επιλογών βρίσκεται στα [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md).

## Επιλογές που αξίζει να γνωρίζεις

* Το **`services.zcash.binaryCache.enable`** προσθέτει το `cypherpunktech.cachix.org` ως substituter. Χωρίς αυτό, το Zebra μόνο του μπορεί να χρειαστεί μισή ώρα ή περισσότερο για compilation. Το module το προσθέτει μέσω του `nix.settings` επειδή το `nixConfig` του ίδιου του flake αγνοείται σιωπηρά για χρήστες που το Nix δεν εμπιστεύεται. Είναι απενεργοποιημένο από προεπιλογή, επομένως η εισαγωγή του module δεν προσθέτει ποτέ από μόνη της μια ρίζα εμπιστοσύνης.
* Το **`zakura.<name>.snapshot.enable`** επαναφέρει ένα δημοσιευμένο snapshot κατάστασης αλυσίδας αντί να συγχρονίζεται από το genesis. Ένας κόμβος που επαναφέρεται με αυτόν τον τρόπο εμπιστεύεται τον εκδότη του snapshot για το ιστορικό που περιέχει· ένας κόμβος που συγχρονίζεται από το δίκτυο το ελέγχει. Η λήψη βρίσκεται δίπλα στην κατάσταση πριν αποσυμπιεστεί, επομένως ο δίσκος χρειάζεται χώρο και για τα δύο ταυτόχρονα.
* Το **`zakura.<name>.watchdog.enable`** επανεκκινεί έναν κόμβο που εκτελείται αλλά έχει σταματήσει να ακολουθεί την αλυσίδα. Κάνει polling στο health endpoint `/ready`, επομένως πρέπει να οριστεί το `settings.health.listen_addr`, και ενεργεί μόνο αφού ο κόμβος είναι έτοιμος μία φορά, ώστε ένας κόμβος που συγχρονίζεται από το genesis να μην επανεκκινείται σε βρόχο. Το `watchdog.stallAfter` (προεπιλογή 1800 δευτερόλεπτα) ορίζει για πόσο χρόνο πρέπει πρώτα να αποτυγχάνει το `/ready`.
* Το **`services.zcash.zallet.acceptBetaRisk`** πρέπει να οριστεί σε `true` προτού δημιουργηθεί καθόλου το module Zallet. Το Zallet είναι beta λογισμικό που διατηρεί spending keys και το upstream συμβουλεύει να μην το χρησιμοποιείς για σημαντικά κεφάλαια.
* **`user`**: από προεπιλογή κάθε instance εκτελείται ως systemd `DynamicUser`. Όρισε σταθερό χρήστη μόνο όταν κάποια άλλη υπηρεσία πρέπει να διαβάζει τα αρχεία του instance.
* Αν απενεργοποιήσεις το cookie authentication ενώ το RPC ακούει σε διεύθυνση εκτός loopback, το build προειδοποιεί ότι το RPC δεν έχει authentication και είναι προσβάσιμο από το δίκτυο.

## Τι καλύπτει η θωράκιση

Κάθε υπηρεσία μοιράζεται ένα block θωράκισης ([`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)), με σχόλιο που εξηγεί κάθε γραμμή. Με λίγα λόγια: η υπηρεσία μπορεί να γράφει μόνο στον δικό της κατάλογο κατάστασης, τα `/home` και `/root` είναι αόρατα, ξεκινά χωρίς capabilities και δεν μπορεί να αποκτήσει καμία, οι ρυθμίσεις kernel, τα modules και τα logs είναι εκτός ορίων και μπορεί να ανοίγει μόνο IPv4 και IPv6 sockets. Κάθε module εκκινείται επίσης σε VM test στο CI.

## Τι εμπιστεύεσαι

Το [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) του έργου είναι ασυνήθιστα άμεσο σχετικά με αυτό και αξίζει να το διαβάσεις πριν εκτελέσεις έναν κόμβο από αυτό:

* **Καρφιτσωμένο, όχι ελεγμένο.** Κάθε πακέτο καρφιτσώνει ένα tag ή commit και το hash του δέντρου πηγαίου κώδικά του, μαζί με το hash των vendored dependencies του, ώστε ένα tag που μετακινήθηκε ή ένα tarball που άλλαξε να αποτυγχάνει στο build αντί να δημιουργεί κάτι διαφορετικό. Η πακετοποίηση δεν ελέγχει τον upstream κώδικα.
* **Τα υπογεγραμμένα upstream tags ελέγχονται όπου υπάρχουν.** Σήμερα αυτά είναι τα Zinder και lightwalletd-rs· τα άλλα upstreams υπογράφουν binaries ή τίποτα, επομένως για αυτά το pinning αποδεικνύει ότι η πηγή δεν άλλαξε ποτέ μετά το pinning, όχι ότι προήλθε από τον maintainer.
* **Γνωστά ευάλωτα dependencies καταγράφονται, δεν διορθώνονται.** Οι καθημερινές εκτελέσεις `cargo-audit` και `govulncheck` αναφέρουν advisories στο lockfile κάθε upstream. Τα αποδεκτά, με αιτιολογίες και ημερομηνίες ελέγχου, βρίσκονται στα [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt).
* **Τα upstream test suites δεν εκτελούνται** (χρειάζονται ενεργούς peers και κατάσταση αλυσίδας). Κάθε binary εκτελείται μία φορά και κάθε module εκκινείται σε VM.
* **Το binary cache παρέχει ό,τι δημιούργησε το CI.** Μόνο το CI σε pushes προς το `main` μπορεί να γράφει σε αυτό· τα pull requests και τα forks δεν μπορούν. Ένα cached binary δεν έχει απαραίτητα περάσει το smoke test του. Για να ελέγξεις ένα χωρίς να εμπιστευτείς το cache, δημιούργησέ το ξανά τοπικά (`nix build --rebuild`) και σύγκρινέ το.
* **Πού να αναφέρεις.** Ένα πρόβλημα πακετοποίησης πηγαίνει σε security advisory στο αποθετήριο zcash.nix. Μια ευπάθεια στο Zebra, το Zallet, το Zaino ή άλλο πακεταρισμένο έργο πηγαίνει upstream, όχι στο zcash.nix.

## Συνηθισμένα λάθη

* **Αναμένεις ότι το `nixConfig` θα ενεργοποιήσει το cache.** Για έναν μη έμπιστο χρήστη Nix, το `--accept-flake-config` αγνοείται σιωπηρά και το πρώτο σημάδι είναι ένα πολύ μεγάλο compile. Χρησιμοποίησε το `services.zcash.binaryCache.enable` (ή το δικό σου `nix.settings`) αντί γι’ αυτό.
* **Εκτελείς μόνο έναν κόμβο και αναμένεις να συνδεθούν light wallets.** Πρόσθεσε το Zaino, τον adapter lightwalletd του Zinder ή το lightwalletd δίπλα του.
* **Εκθέτεις το RPC για να λύσεις πρόβλημα σύνδεσης.** Διατήρησε το RPC στο `127.0.0.1` και εκτέλεσε indexers στον ίδιο host με ορισμένο το `node`. Το `openFirewall` σκόπιμα δεν ανοίγει ποτέ τη θύρα RPC.
* **Ενεργοποιείς το watchdog χωρίς health address.** Το module σταματά με σφάλμα έως ότου οριστεί το `settings.health.listen_addr`.
* **Αντιμετωπίζεις μια καρφιτσωμένη έκδοση ως σύσταση.** Το Zinder είναι alpha, το Zallet είναι beta και το Ztreamer είναι unreleased snapshot. Το pinning τα κάνει αναπαραγώγιμα, όχι σταθερά.

## Σχετικές σελίδες

* [Πλήρεις κόμβοι](/zcash-tech/full-nodes) - τι κάνει ένας πλήρης κόμβος και ποιες υλοποιήσεις υπάρχουν
* [Θωρακισμένος Zebra πλήρης κόμβος](/guides/hardened-zebrad) - το ίδιο είδος sandbox systemd, ρυθμισμένο χειροκίνητα σε Ubuntu
* [κόμβος Zakura](/zcash-tech/zakura-node) - η δεύτερη υλοποίηση κόμβου, fork του Zebra
* [Zaino](/zcash-tech/zaino) και [Zinder](/zcash-tech/zinder) - οι indexers που μπορεί να εκτελέσει το zcash.nix δίπλα σε έναν κόμβο
* [Κόμβοι Lightwallet](/zcash-tech/lightwallet-nodes) - οι servers που ρωτούν τα light wallets
* [Οδηγός μετεγκατάστασης: zcashd σε zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - μετάβαση από το αποσυρμένο zcashd

## Πού μπορώ να μάθω περισσότερα;

* [zcash.nix στο GitHub](https://github.com/cypherpunktech/zcash.nix) - README, CONTRIBUTING και SECURITY
* [Όλες οι επιλογές NixOS](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [Εγχειρίδιο NixOS: flakes και modules](https://nixos.org/manual/nixos/stable/)
