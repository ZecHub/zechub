# Full node Zebra con configurazione hardened

- Usa un utente dedicato senza privilegi e il sandboxing di systemd a livello kernel (lo stesso isolamento di Docker).  
- RPC è limitato a localhost e usa l'autenticazione con cookie sicuro (impostazione predefinita e consigliata).  
- Su NixOS, [zcash.nix](/guides/zcash-nixos) configura un servizio `zebrad` con sandboxing simile usando poche righe di configurazione.  

---

## Prerequisiti

- una distribuzione basata su Ubuntu
- toolchain Rust installata (`rustup` + `cargo`)
- Almeno 300 GB di spazio libero su disco (partizione `/var`)

---

## Configurazione iniziale (esegui con il tuo utente normale)

### 1. Aggiorna il sistema e installa le dipendenze per la compilazione

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Aggiorna Rust e installa l'ultima versione di zebrad

NU8 è stata attivata su Mainnet al blocco 3.685.000 il 17 dicembre 2026. Solo Zebra 8.0.0 e versioni successive seguono la chain dopo quell'altezza; una versione 7.x o precedente di `zebrad` rimane bloccata sulle vecchie regole. Per compilare serve Rust 1.91 o versioni successive, installate da `rustup update`.

Se stai aggiornando un nodo esistente da Zebra 7.x, arresta `zebrad` e tutto ciò che legge direttamente il suo stato (come Zaino o Zallet), poi fai un backup di `/var/lib/zebrad/state/v29`. Al primo avvio, Zebra 8 lo converte nel formato di database v30 (senza risincronizzazione); in seguito, la versione 7.x non potrà più leggerlo. Per aggiornare direttamente dalla versione 6.x è necessaria una risincronizzazione completa.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` scarica sempre la versione più recente pubblicata su crates.io (senza fissare una versione). Riesegui gli stessi comandi in seguito per aggiornare.

### Crea un utente zebra dedicato senza privilegi

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Crea una directory sicura per i dati

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` contiene il cookie di autenticazione RPC. Il servizio qui sotto può scrivere solo in queste due directory e systemd si rifiuta di avviarlo se ne manca una.

### Crea una configurazione sicura (`/etc/zebrad/zebrad.toml`)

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

### Crea un servizio systemd con configurazione hardened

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

Zebra crea un nuovo cookie a ogni avvio, leggibile solo dall'utente `zebra` (modalità 600), e lo elimina all'arresto. Leggilo con `sudo`, come mostrato sotto. Non aggiungere una riga `ExecStartPost=` che modifica i permessi del cookie: potrebbe essere eseguita prima che zebrad abbia creato il cookie e, se il comando `ExecStartPost=` non riesce, il servizio si arresta.

---

## Uso quotidiano - flusso di lavoro con un solo comando

| Azione                  | Comando                                      | Note |
|-------------------------|----------------------------------------------|-------|
| **Avvia**               | `sudo systemctl start zebrad`                | Un comando |
| **Arresta**               | `sudo systemctl stop zebrad`                 | Un comando |
| **Stato**              | `sudo systemctl status zebrad`               | Mostra se è in esecuzione |
| **Log in tempo reale**           | `journalctl -u zebrad -f -o short-precise`  | Sostituisce `screen -r` |
| **Ottieni il cookie RPC**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Solo mentre è in esecuzione |

**Alias di comodità** (aggiungili a `~/.bashrc` o `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
