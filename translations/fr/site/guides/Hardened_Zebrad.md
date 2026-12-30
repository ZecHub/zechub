# Nœud complet renforcé Zebra

- Utilise un utilisateur dédié sans privilèges et un sandboxing systemd au niveau du noyau (même isolation que Docker).  
- Le RPC est limité à localhost et utilise une authentification par cookie sécurisé (configuration par défaut et recommandée).  
- Sur NixOS, [zcash.nix](/guides/zcash-nixos) configure un service `zebrad` avec un sandbox similaire à partir de quelques lignes de configuration.  

---

## Prérequis

- Toute distribution basée sur Ubuntu
- Chaîne d’outils Rust installée (`rustup` + `cargo`)
- Au moins 300 GB d’espace disque libre (partition `/var`)

---

## Configuration initiale (à exécuter avec votre utilisateur habituel)

### 1. Mettre à jour le système et installer les dépendances de compilation

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Mettre à jour Rust et installer la dernière version de zebrad

NU8 a été activé sur Mainnet au bloc 3,685,000 le 17 décembre 2026. Seules les versions Zebra 8.0.0 et ultérieures suivent la chaîne après cette hauteur ; une version 7.x ou antérieure de `zebrad` reste bloquée sur les anciennes règles. La compilation nécessite Rust 1.91 ou une version ultérieure, installée par `rustup update`.

Si vous mettez à niveau un nœud existant depuis Zebra 7.x, arrêtez `zebrad` et tout programme qui lit directement son état (comme Zaino ou Zallet), puis sauvegardez `/var/lib/zebrad/state/v29`. Zebra 8 le convertit au format de base de données v30 au premier démarrage (sans nouvelle synchronisation), et les versions 7.x ne pourront plus le lire ensuite. Une mise à niveau directe depuis la version 6.x nécessite une nouvelle synchronisation complète.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` récupère toujours la dernière version publiée sur crates.io (sans verrouillage de version). Réexécutez les mêmes commandes ultérieurement pour effectuer une mise à niveau.

### Créer l’utilisateur dédié zebra sans privilèges

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Créer un répertoire de données sécurisé

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` contient le cookie d’authentification RPC. Le service ci-dessous ne peut écrire que dans ces deux répertoires, et systemd refuse de le démarrer si l’un des deux est absent.

### Créer une configuration sécurisée (`/etc/zebrad/zebrad.toml`)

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

### Créer un service systemd renforcé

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

Zebra crée un nouveau cookie à chaque démarrage, lisible uniquement par l’utilisateur `zebra` (mode 600), puis le supprime à l’arrêt. Lisez-le avec `sudo`, comme indiqué ci-dessous. N’ajoutez pas de ligne `ExecStartPost=` qui modifie le mode du cookie : elle peut s’exécuter avant que zebrad ait écrit le cookie, et l’échec d’une commande `ExecStartPost=` arrête le service.

---

## Utilisation quotidienne - flux de travail avec une seule commande

| Action                  | Commande                                      | Notes |
|-------------------------|----------------------------------------------|-------|
| **Démarrer**               | `sudo systemctl start zebrad`                | Une commande |
| **Arrêter**                | `sudo systemctl stop zebrad`                 | Une commande |
| **État**              | `sudo systemctl status zebrad`               | Indique si le service est en cours d’exécution |
| **Journaux en direct**           | `journalctl -u zebrad -f -o short-precise`  | Remplace `screen -r` |
| **Récupérer le cookie RPC**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Uniquement pendant l’exécution |

**Alias pratiques** (à ajouter à `~/.bashrc` ou `~/.zshrc`) :

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
