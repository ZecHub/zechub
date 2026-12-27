<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zallet

Zallet é uma carteira Zcash de nó integral escrita em Rust. Ela substitui a carteira que costumava vir integrada ao `zcashd`. Depois que `zcashd` chegou ao fim do suporte em 18 de julho de 2026, no bloco de altura 3417100, as funções de consenso e carteira foram separadas: **Zebra** ou **Zakura** validam a chain, e **Zallet** armazena chaves, examina notes e expõe a API JSON-RPC da carteira.

Zallet está atualmente em **beta**. Ele ainda não passou por uma revisão completa. Mudanças incompatíveis podem exigir que você exclua e recrie a carteira. Não o trate como uma solução de custódia de produção para grandes quantias de ZEC sem ler os avisos de segurança no [Livro do Zallet](https://zcash.github.io/zallet/).

---

## Resumo

- Zallet é uma **carteira RPC de nó integral**, não uma carteira light para celular nem um nó de consenso.
- Ela substitui a parte da carteira do `zcashd`. A parte do nó é [Zebra](/zcash-tech/zebra-full-node) ou [Zakura](/zcash-tech/zakura-node).
- Escrita em **Rust**, com licença dupla MIT / Apache-2.0, mantida em [zcash/zallet](https://github.com/zcash/zallet).
- Versão mais recente publicada: **v0.1.0-beta.4** (2 de novembro de 2026). Ela segue [NU7](NU7.md) e precisa do `zebrad` **7.0.0 ou posterior**.
- Lê dados da chain por meio de um único backend, **zebra**: `ReadStateService` em relação ao diretório de estado de um `zebrad` no mesmo host, além do JSON-RPC do Zebra. O backend Zaino foi removido na v0.1.0-beta.4.
- Expõe um subconjunto de JSON-RPC compatível com **zcashd**. Alguns métodos foram alterados; outros foram omitidos intencionalmente.
- O material das chaves é sempre criptografado com **age**. O histórico de transações, os endereços e as chaves de visualização ficam em texto simples em `wallet.db`.
- Inclui dois binários em um único arquivo assinado: `zallet` (iniciador) e `zallet-zebra`. **Somente Linux** para sincronizar uma carteira: nenhum backend de chain é executado no macOS ou em Windows ainda.
- `zallet backup` (novidade da beta.4) cria um snapshot consistente de uma carteira em execução ou parada.
- Documentação oficial: [Livro do Zallet](https://zcash.github.io/zallet/).

---

## Por que Zallet existe

`zcashd` reunia um nó de consenso derivado do Bitcoin Core e uma carteira em um único processo. Esse modelo não existe mais.

| Função | Pilha antiga | Pilha atual |
|------|-----------|---------------|
| Consenso / P2P | `zcashd` | Zebra (`zebrad`) ou Zakura |
| Carteira / chaves / saldos | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indexador de light client | `lightwalletd` | Zaino ou `lightwalletd` |

Separar a carteira do nó significa que:

- O software do nó pode ser trocado (Zebra ou Zakura) sem mover as chaves.
- A varredura da carteira e a autoridade para gastar ficam em um processo que pode ser protegido separadamente.
- A semântica do RPC pode evoluir em direção às contas ZIP 32, aos Unified Addresses e aos PCZTs, em vez de continuar presa às particularidades do `zcashd`.

Zallet é a carteira destinada a operadores que antes usavam `zcashd` como carteira quente, backend de corretora, faucet ou carteira para pagamentos de mineração.

---

## Status

Zallet está em **beta**.

Na prática, isso significa que:

- Mudanças incompatíveis podem ser lançadas em qualquer versão beta. Talvez você precise excluir o diretório de dados e começar de novo.
- Nem todos os RPCs de carteira do `zcashd` foram portados.
- A semântica de alguns métodos portados difere da do `zcashd`. As integrações precisam ler a [página sobre semânticas alteradas](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Os crates ainda estão em desenvolvimento e não passaram por uma revisão completa.
- Zallet **não** é uma biblioteca Rust. Não há garantias se você depender dela como biblioteca.

Envie feedback em [GitHub issues](https://github.com/zcash/zallet/issues/new) ou no canal `#wallet-dev` do [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Uma fase estável posterior está planejada para quando a superfície de RPC pretendida estiver disponível. A partir daí, espera-se que os clientes migrem para os métodos do Zallet, incluindo as diferenças semânticas documentadas.

---

## Arquitetura

Zallet está dividido entre workspaces do Cargo para que cada backend de chain possa acompanhar seu próprio grafo de dependências. Desde a v0.1.0-beta.4, somente o backend zebra é distribuído.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Os dois binários abrem o mesmo `wallet.db`. Até a v0.1.0-beta.3, também havia um backend `zallet-zaino`. Se o seu `zallet.toml` disser `backend = "zaino"`, altere-o para `backend = "zebra"`. O banco de dados da carteira não precisa de migração, e a antiga pasta `zaino` no diretório de dados pode ser excluída.

O backend zebra lê diretamente o banco de dados de estado do `zebrad`, por isso precisa de um `zebrad` compilado com o recurso `indexer` e com seu diretório de estado **no mesmo host**. Uma configuração em que um Zallet em um contêiner se comunica pela rede com um `zebrad` em outro não é compatível até que um backend exclusivamente de rede seja lançado ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Implantação típica:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet é uma **carteira de nó integral**: ela espera um nó validador local. Não é um light client. Para carteiras light e servidores de blocos compactos, consulte [Zaino](/zcash-tech/zaino) e [Nós lightwallet](/zcash-tech/lightwallet-nodes).

A pilha de composição Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) executa Zebra + Zallet em conjunto, com Zaino autônomo opcional para light clients externos. As imagens fixadas nela são anteriores ao NU7 e à beta.4 do Zallet: consulte [Pilha Z3](Z3_Stack.md) antes de usá-la.

---

## Contas, endereços e chaves

Zallet foi criada em torno de contas ZIP 32, e não da única conta implícita do `zcashd`.

- Uma carteira pode armazenar **várias frases mnemônicas BIP 39**. Cada frase mnemônica é uma raiz de gastos independente, identificada por uma **impressão digital da seed** (`zip32seedfp1…`).
- As **contas** são derivadas de uma seed com um índice de conta ZIP 32. Dentro de uma instância do Zallet, elas também têm um **UUID** local. A identidade portátil de uma conta é `(seedfp, account index)`.
- Os endereços são **Unified Addresses ZIP 316**, gerados com `z_getaddressforaccount`. Uma conta pode ter muitos endereços diversificados; os receptores blindados não podem ser vinculados on-chain.
- Chaves de gastos importadas (`z_importkey`) e endereços somente para consulta (`z_importaddress`) tornam-se contas UUID que não são cobertas por nenhuma frase mnemônica.
- As chaves de visualização podem ser exportadas e importadas (`z_exportviewingkey`, `z_importviewingkey`), incluindo chaves de visualização completas unificadas e chaves de visualização de entrada.

`getnewaddress` não está implementado. Use `z_getnewaccount` e `z_getaddressforaccount`.

Se `keystore.require_backup` estiver ativado (a forma migrada do `zcashd` `walletrequirebackup`), Zallet se recusa a derivar nova autoridade para gastar a partir de uma frase mnemônica cujo backup ainda não foi confirmado.

---

## Criptografia e backups

O material das chaves é **sempre** criptografado. Não há modo sem criptografia nem RPC `encryptwallet` — esse método `zcashd` nunca teve suporte completo.

- A configuração cria uma identidade **age**, no caminho padrão `{datadir}/encryption-identity.txt`.
- Frases mnemônicas e chaves de gastos importadas são armazenadas como textos cifrados age em `wallet.db`.
- O restante do banco de dados **não** é criptografado. O histórico, os endereços e as chaves de visualização podem ser lidos por quem obtiver o arquivo.
- A identidade pode ser protegida por uma frase secreta (`generate-encryption-identity -p`). Desbloqueie-a com o RPC `walletpassphrase`; bloqueie-a com `walletlock`.
- Se você perder o arquivo de identidade ou sua frase secreta, não poderá recuperar as chaves de gastos. Faça backup da identidade, de cada frase mnemônica e, separadamente e de forma criptografada, de qualquer cópia de `wallet.db` que você guardar.

Copiar `wallet.db` manualmente enquanto Zallet está em execução não é uma forma segura de fazer backup: o SQLite pode corromper os dados. Desde a v0.1.0-beta.4, use o comando [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ele grava um snapshot consistente com as transações e verificado quanto à integridade de uma carteira em execução ou parada. Se você fornecer um diretório, ele nomeará o arquivo `zallet-wallet-backup-<UTC time>.db` e nunca substituirá um arquivo existente. Se gravações constantes na carteira (por exemplo, durante a sincronização inicial) continuarem reiniciando a cópia, o processo será interrompido com um erro após dez minutos: tente novamente mais tarde ou pare a carteira primeiro. O backup **não** inclui o arquivo de identidade age. Faça backup desse arquivo uma vez e armazene-o separado dos backups do banco de dados, pois quem tiver os dois poderá descriptografar as chaves.

---

## JSON-RPC

Zallet implementa um subconjunto dos RPCs de carteira do `zcashd` por HTTP com autenticação Basic. Vincule-o ao loopback. O acesso remoto deve passar por um túnel criptografado. `rpc.allow_insecure_remote_bind` existe e não é seguro.

Diferenças importantes em relação ao `zcashd`:

- Os campos de saldo em `getwalletinfo` ficam vazios. Use `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- As taxas seguem o **ZIP 317**. Não existe `settxfee`.
- A construção de gastos está migrando para **PCZTs** (transações parcialmente criadas Zcash, ZIP 374). Os RPCs PCZT foram lançados na série beta.
- Um **bloqueio global de sincronização** impede RPCs de saldo e de gastos enquanto a carteira está se atualizando ou se recuperando de uma reorganização (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Entre os métodos omitidos intencionalmente estão `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` e `encryptwallet`. As substituições estão listadas no [Livro do Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Requisitos e problemas conhecidos

Da página do livro [Zebra sobre Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Use versões compatíveis.** Zallet 0.1.0-beta.4 segue o NU7 e seu backend `zebra` precisa do zebrad 7.0.0 ou posterior ([notas da versão](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). As versões beta anteriores (0.1.0-beta.3) leem o formato 28 do banco de dados, gravado pelo Zebra 6.x, e não conseguem ler o estado no formato 29 gravado pelo Zebra 7.0.0.
- **Na mesma máquina.** Zallet lê diretamente o diretório de cache do zebrad, por isso precisa ser executado na mesma máquina que zebrad. Um backend remoto é apenas uma proposta ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Compile o indexador corretamente.** zebrad precisa ser compilado com o recurso `indexer`. Os binários de lançamento e as imagens Docker publicadas não o incluem. Sem ele, Zallet inicia, mas lê um índice vazio de transações de gastos.
- **Mantenha o indexador privado.** O serviço gRPC do indexador não tem autenticação. Vincule-o ao loopback (o livro usa 127.0.0.1:8230, com JSON-RPC em 127.0.0.1:8232).
- **Backends.** A partir da versão 0.1.0-beta.4, Zebra é o único backend de chain do Zallet. O backend Zaino foi removido.

---

## Primeiros passos

As opções oficiais de instalação (pacotes Debian, Docker, binários de lançamento) estão no [guia de instalação](https://zcash.github.io/zallet/guide/installation/index.html). Os arquivos de lançamento têm o nome `zallet-v<version>-linux-<amd64|arm64>.tar.gz` e contêm `zallet` e `zallet-zebra`. As imagens Docker são publicadas como `zodlinc/zallet`.

Fluxo mínimo para criar uma carteira:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Aponte `[indexer]` para o endpoint JSON-RPC local do `zebrad` usando `validator_address`. Ele é obrigatório e não usa localhost como padrão. O backend zebra também precisa de `[indexer.read_state_service]` e de um `zebrad` 7.0.0 ou posterior compilado com o recurso `indexer`, cujo diretório de estado esteja no mesmo host, para que Zallet possa ler diretamente o estado da chain. `indexer.db_path` configurava apenas o backend Zaino removido: agora essa configuração é ignorada, com um aviso.

Você pode compilar imagens reproduzíveis com [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, armazenamento de imagens do containerd, GNU Make).

---

## Migração do zcashd

Mantenha o antigo diretório de dados do `zcashd` até confirmar os saldos e testar uma restauração.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` só está disponível em compilações com o recurso `zcashd-import`. Para ler `wallet.dat`, é preciso ter `db_dump` do **Berkeley DB 6.2**, a versão usada pelo `zcashd`.

Instruções passo a passo para operadores: [Guia de migração: de zcashd para Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Como Zallet se relaciona com outros softwares

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| O que é | Carteira RPC de nó integral | Servidor de carteira com foco em blindagem | Carteiras para usuários finais | Nó de consenso | Indexador / substituto do lightwalletd |
| Substitui | Carteira do `zcashd` | Não é um clone substituto direto do `zcashd` | Aplicativos para celular/computador | Nó do `zcashd` | `lightwalletd` |
| Precisa de um nó local | Sim | Sim (Zebra por padrão) | Não (light client) | Ele *é* o nó | Sim |
| Compatibilidade com RPC do zcashd | Projetado como caminho de compatibilidade | Apenas um pequeno subconjunto selecionado | N/A | Modo de compatibilidade parcial / Zakura | API diferente |
| Modelo de custódia | O operador mantém as chaves em `wallet.db` | Servidor recuperável pela seed | Chaves no dispositivo do usuário | Sem carteira | Sem chaves |

Zallet e **zecd** podem ficar ambos na frente do Zebra. Escolha Zallet quando precisar da interface de carteira do `z_*` e de um caminho de migração do `wallet.dat`. Escolha zecd quando quiser um servidor com foco em blindagem que explicitamente não seja um clone do `zcashd`.

---

## Páginas relacionadas

- [Nós integrais](/zcash-tech/full-nodes) — Zebra, Zakura e o nó `zcashd` desativado
- [Zebra nó integral](/zcash-tech/zebra-full-node) — backend padrão que o nó do Zallet lê
- [Zakura nó](/zcash-tech/zakura-node) — nó validador alternativo
- [Zaino](/zcash-tech/zaino) — indexador e servidor de light client (não é mais um backend Zallet desde a beta.4)
- [Pilha Z3](Z3_Stack.md) — pilha de composição Zebra + Zallet
- [zecd](/zcash-tech/zecd) — outro modelo de servidor de carteira baseado em librustzcash
- [ZcashSincronização de carteiras](/zcash-tech/zcash-wallet-syncing) — como carteiras blindadas examinam a chain
- [Chaves de visualização](/zcash-tech/viewing-keys)

## Recursos

- [Livro do Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet no GitHub](https://github.com/zcash/zallet)
- [Versões](https://github.com/zcash/zallet/releases) · [Registro de alterações da v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semânticas alteradas do JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub guia de migração](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub guia do Pi Raspberry (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet pilha de composição)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
