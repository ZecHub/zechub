# Nodo completo Zebra reforzado

- Usa un usuario dedicado sin privilegios y aislamiento de systemd a nivel del kernel (el mismo aislamiento que Docker).  
- RPC solo está disponible en localhost y usa autenticación segura mediante cookie (opción predeterminada y recomendada).  
- En NixOS, [zcash.nix](/guides/zcash-nixos) configura un servicio `zebrad` con un aislamiento similar a partir de unas pocas líneas de configuración.  

---

## Requisitos previos

- Cualquier distribución basada en Ubuntu
- Cadena de herramientas Rust instalada (`rustup` + `cargo`)
- Al menos 300 GB de espacio libre en disco (partición `/var`)

---

## Configuración inicial (ejecutar como usuario habitual)

### 1. Actualizar el sistema e instalar las dependencias de compilación

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Actualizar Rust e instalar la versión más reciente de zebrad

NU8 se activó en Mainnet en el bloque 3,685,000, el 17 de diciembre de 2026. Solo Zebra 8.0.0 y las versiones posteriores siguen la red después de esa altura; un `zebrad` 7.x o anterior queda atascado con las reglas antiguas. Para compilar se necesita Rust 1.91 o posterior, que instala `rustup update`.

Si vas a actualizar un nodo existente desde Zebra 7.x, detén `zebrad` y cualquier programa que lea su estado directamente (como Zaino o Zallet), y luego haz una copia de seguridad de `/var/lib/zebrad/state/v29`. Zebra 8 lo convierte al formato de base de datos v30 al iniciarse por primera vez (sin volver a sincronizar), y después 7.x ya no podrá leerlo. Si actualizas directamente desde 6.x, tendrás que volver a sincronizar por completo.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` siempre descarga la versión más reciente publicada en crates.io (sin fijar una versión). Vuelve a ejecutar los mismos comandos más adelante para actualizar.

### Crear un usuario dedicado zebra sin privilegios

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Crear un directorio de datos seguro

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` guarda la cookie de autenticación RPC. El servicio de abajo solo puede escribir en estos dos directorios, y systemd se niega a iniciarlo si falta alguno de ellos.

### Crear una configuración segura (`/etc/zebrad/zebrad.toml`)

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

### Crear un servicio systemd reforzado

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

Zebra crea una cookie nueva cada vez que se inicia; solo el usuario `zebra` puede leerla (modo 600) y se elimina cuando el servicio se detiene. Léela con `sudo`, como se muestra abajo. No añadas una línea `ExecStartPost=` que cambie el modo de la cookie: puede ejecutarse antes de que zebrad haya escrito la cookie, y si el comando `ExecStartPost=` falla, el servicio se detiene.

---

## Uso diario: flujo de trabajo con un solo comando

| Acción                  | Comando                                      | Notas |
|-------------------------|----------------------------------------------|-------|
| **Iniciar**               | `sudo systemctl start zebrad`                | Un comando |
| **Detener**                | `sudo systemctl stop zebrad`                 | Un comando |
| **Estado**              | `sudo systemctl status zebrad`               | Muestra si está en ejecución |
| **Registros en tiempo real**           | `journalctl -u zebrad -f -o short-precise`  | Sustituye a `screen -r` |
| **Obtener la cookie RPC**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Solo mientras está en ejecución |

**Alias prácticos** (añádelos a `~/.bashrc` o `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
