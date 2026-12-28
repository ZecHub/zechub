# Nó integral reforçado Zebra

- Usa um usuário dedicado sem privilégios + isolamento do systemd no nível do kernel (mesmo isolamento que Docker).  
- O RPC aceita conexões apenas de localhost e usa autenticação por cookie seguro (padrão e recomendado).  
- No NixOS, [zcash.nix](/guides/zcash-nixos) configura um serviço `zebrad` com isolamento semelhante usando poucas linhas de configuração.  

---

## Pré-requisitos

- Qualquer distribuição baseada em Ubuntu
- Toolchain Rust instalada (`rustup` + `cargo`)
- Pelo menos 300 GB de espaço livre em disco (partição `/var`)

---

## Configuração inicial (execute como seu usuário normal)

### 1. Atualize o sistema e instale as dependências de compilação

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Atualize Rust e instale a versão mais recente de zebrad

NU8 foi ativado na Mainnet no bloco 3.685.000, em 17 de dezembro de 2026. Somente Zebra 8.0.0 e versões posteriores seguem a chain após essa altura; uma versão 7.x ou anterior de `zebrad` fica presa às regras antigas. A compilação exige Rust 1.91 ou posterior, que `rustup update` instala.

Se você estiver atualizando um nó existente da versão Zebra 7.x, pare `zebrad` e qualquer programa que leia seu estado diretamente (como Zaino ou Zallet), e então faça um backup de `/var/lib/zebrad/state/v29`. Zebra 8 converte os dados para o formato de banco de dados v30 na primeira inicialização (sem ressincronização), e a versão 7.x não conseguirá mais lê-los. A atualização direta da versão 6.x exige uma ressincronização completa.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` sempre busca a versão mais recente publicada no crates.io (sem fixar uma versão). Execute os mesmos comandos novamente mais tarde para atualizar.

### Crie um usuário dedicado sem privilégios para zebra

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Crie um diretório seguro para os dados

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` armazena o cookie de autenticação do RPC. O serviço abaixo só pode gravar nesses dois diretórios, e o systemd se recusa a iniciá-lo se algum deles estiver ausente.

### Crie uma configuração segura (`/etc/zebrad/zebrad.toml`)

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

### Crie um serviço systemd reforçado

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

Zebra grava um novo cookie a cada inicialização, legível apenas pelo usuário `zebra` (modo 600), e o exclui quando o serviço é interrompido. Leia-o com `sudo`, conforme mostrado abaixo. Não adicione uma linha `ExecStartPost=` que altere o modo do cookie: ela pode ser executada antes de zebrad gravar o cookie, e uma falha no comando `ExecStartPost=` interrompe o serviço.

---

## Uso diário - fluxo de trabalho com um único comando

| Ação                    | Comando                                      | Observações |
|-------------------------|----------------------------------------------|-------|
| **Iniciar**             | `sudo systemctl start zebrad`                | Um comando |
| **Parar**               | `sudo systemctl stop zebrad`                 | Um comando |
| **Status**              | `sudo systemctl status zebrad`               | Mostra se está em execução |
| **Logs em tempo real**  | `journalctl -u zebrad -f -o short-precise`  | Substitui `screen -r` |
| **Obter cookie do RPC** | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Somente enquanto estiver em execução |

**Aliases de conveniência** (adicione a `~/.bashrc` ou `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
