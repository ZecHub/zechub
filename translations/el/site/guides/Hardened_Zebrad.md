# Σκληρυμένος Zebra πλήρης κόμβος

- Χρησιμοποιεί έναν αποκλειστικό, μη προνομιούχο χρήστη και sandboxing του systemd σε επίπεδο πυρήνα (ίδιος βαθμός απομόνωσης με το Docker).  
- Το RPC είναι διαθέσιμο μόνο στο localhost και χρησιμοποιεί έλεγχο ταυτότητας με ασφαλές cookie (προεπιλεγμένη και συνιστώμενη ρύθμιση).  
- Στο NixOS, το [zcash.nix](/guides/zcash-nixos) ρυθμίζει μια εξίσου απομονωμένη υπηρεσία `zebrad` με λίγες γραμμές διαμόρφωσης.  

---

## Προαπαιτούμενα

- οποιαδήποτε διανομή βασισμένη στο Ubuntu
- εγκατεστημένη η αλυσίδα εργαλείων Rust (`rustup` + `cargo`)
- Τουλάχιστον 300 GB ελεύθερου χώρου στον δίσκο (διαμέρισμα `/var`)

---

## Αρχική ρύθμιση (εκτέλεσέ την ως κανονικός χρήστης)

### 1. Ενημέρωσε το σύστημα και εγκατέστησε τις εξαρτήσεις δημιουργίας

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Ενημέρωσε το Rust και εγκατέστησε την πιο πρόσφατη έκδοση του zebrad

NU8 ενεργοποιήθηκε στο Mainnet στο μπλοκ 3.685.000 στις 17 Δεκεμβρίου 2026. Μόνο το Zebra 8.0.0 και οι νεότερες εκδόσεις ακολουθούν την αλυσίδα μετά από αυτό το ύψος· μια έκδοση 7.x ή παλαιότερη του `zebrad` παραμένει στους παλιούς κανόνες. Για τη δημιουργία απαιτείται το Rust 1.91 ή νεότερο, το οποίο εγκαθιστά το `rustup update`.

Αν αναβαθμίζεις έναν υπάρχοντα κόμβο από το Zebra 7.x, σταμάτησε το `zebrad` και οτιδήποτε διαβάζει απευθείας την κατάστασή του (όπως το Zaino ή το Zallet) και, στη συνέχεια, δημιούργησε αντίγραφο ασφαλείας του `/var/lib/zebrad/state/v29`. Το Zebra 8 μεταφέρει τα δεδομένα στη μορφή βάσης δεδομένων v30 κατά την πρώτη εκκίνηση (χωρίς επανασυγχρονισμό), και μετά από αυτό η έκδοση 7.x δεν μπορεί να τα διαβάσει. Η απευθείας αναβάθμιση από την έκδοση 6.x απαιτεί πλήρη επανασυγχρονισμό.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

Το `cargo install --locked --force zebrad` ανακτά πάντα την πιο πρόσφατη δημοσιευμένη έκδοση από το crates.io (χωρίς καρφίτσωμα έκδοσης). Εκτέλεσε ξανά τις ίδιες εντολές αργότερα για αναβάθμιση.

### Δημιούργησε αποκλειστικό μη προνομιούχο χρήστη zebra

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Δημιούργησε ασφαλή κατάλογο δεδομένων

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

Το `/var/lib/zebrad-rpc` περιέχει το cookie ελέγχου ταυτότητας RPC. Η παρακάτω υπηρεσία μπορεί να γράφει μόνο σε αυτούς τους δύο καταλόγους, και το systemd αρνείται να την εκκινήσει αν λείπει οποιοσδήποτε από τους δύο.

### Δημιούργησε ασφαλή διαμόρφωση (`/etc/zebrad/zebrad.toml`)

```bash
sudo mkdir -p /etc/zebrad
sudo tee /etc/zebrad/zebrad.toml > /dev/null <<EOF
[network]
network = "Mainnet"
listen_addr = "0.0.0.0:8233"
# Peer cache. The default, ~/.cache/zebra, isn't writable by this service
cache_dir = "/var/lib/zebrad"

[state]
cache_dir = "/var/lib/zebrad"

[rpc]
# Enable RPC on localhost only (never expose to the internet!)
listen_addr = "127.0.0.1:8232"

# Cookie authentication 
enable_cookie_auth = true     # the default, shown to be explicit
# Without this line the cookie goes to ~/.cache/zebra, which this service can't write to,
# and zebrad stops at startup with "Zebra must be able to write the auth cookie to the disk"
cookie_dir = "/var/lib/zebrad-rpc"
EOF

sudo chown zebra:zebra /etc/zebrad/zebrad.toml
sudo chmod 600 /etc/zebrad/zebrad.toml
```

### Δημιούργησε ενισχυμένη υπηρεσία systemd

```bash
sudo tee /etc/systemd/system/zebrad.service > /dev/null <<EOF
[Unit]
Description=Zebra Zcash Full Node (zebrad)
After=network.target

[Service]
Type=simple
User=zebra
Group=zebra
ExecStart=/usr/local/bin/zebrad --config /etc/zebrad/zebrad.toml start

UMask=0027

# Kernel-level sandboxing (makes native zebrad as isolated as Docker)
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
NoNewPrivileges=yes
RestrictAddressFamilies=AF_INET AF_INET6
RestrictNamespaces=yes
MemoryDenyWriteExecute=yes
ReadWritePaths=/var/lib/zebrad /var/lib/zebrad-rpc

LimitNOFILE=65535
Restart=on-failure
RestartSec=5s
EOF

sudo systemctl daemon-reload
```

Το Zebra γράφει ένα νέο cookie κάθε φορά που εκκινείται, το οποίο μπορεί να διαβάσει μόνο ο χρήστης `zebra` (λειτουργία 600), και το διαγράφει όταν σταματά. Διάβασέ το με το `sudo`, όπως παρακάτω. Μην προσθέσεις γραμμή `ExecStartPost=` που αλλάζει τη λειτουργία του cookie: μπορεί να εκτελεστεί πριν το zebrad γράψει το cookie, και μια αποτυχημένη εντολή `ExecStartPost=` σταματά την υπηρεσία.

---

## Καθημερινή χρήση - Ροή εργασίας με μία εντολή

| Ενέργεια               | Εντολή                                      | Σημειώσεις |
|------------------------|---------------------------------------------|-------|
| **Εκκίνηση**           | `sudo systemctl start zebrad`                | Μία εντολή |
| **Διακοπή**            | `sudo systemctl stop zebrad`                 | Μία εντολή |
| **Κατάσταση**          | `sudo systemctl status zebrad`               | Δείχνει αν εκτελείται |
| **Ζωντανά αρχεία καταγραφής** | `journalctl -u zebrad -f -o short-precise`  | Αντικαθιστά το `screen -r` |
| **Λήψη cookie RPC**    | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Μόνο όσο εκτελείται |

**Συντομεύσεις για ευκολία** (πρόσθεσέ τες στο `~/.bashrc` ή στο `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
