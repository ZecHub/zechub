<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zallet

Zallet é uma carteira de nó integral Zcash escrita em Rust. Ela substitui a carteira que antes vinha integrada ao `zcashd`. Depois que `zcashd` chegou ao fim do suporte em 18 de julho de 2026, no bloco de altura 3417100, as funções de consenso e carteira foram separadas: **Zebra** ou **Zakura** validam a chain, e **Zallet** guarda chaves, verifica notes e disponibiliza a JSON-RPC da carteira.

Zallet está atualmente em **beta**. Ela ainda não passou por uma revisão completa. Mudanças incompatíveis podem exigir que você exclua e recrie a carteira. Não a use como custódia de produção para grandes quantias de ZEC sem ler os avisos de segurança em [The Zallet Book](https://zcash.github.io/zallet/).

---

## Resumo

- Zallet é uma **carteira RPC de nó integral**, não uma carteira móvel light e nem um nó de consenso.
- Ela substitui a parte da carteira do `zcashd`. A parte do nó é [Zebra](/zcash-tech/zebra-full-node) ou [Zakura](/zcash-tech/zakura-node).
- Escrita em **Rust**, com licença dupla MIT / Apache-2.0, mantida em [zcash/zallet](https://github.com/zcash/zallet).
- Última versão publicada: **v0.1.0-beta.4** (2 de novembro de 2026). Ela acompanha [NU7](NU7.md) e requer `zebrad` **7.0.0 ou posterior**.
- Lê dados da chain por um único backend, **zebra**: `ReadStateService` acessa o diretório de estado de um `zebrad` no mesmo host, além da JSON-RPC do Zebra. O backend Zaino foi removido na v0.1.0-beta.4.
- Disponibiliza um subconjunto de JSON-RPC **compatível com zcashd**. Alguns métodos mudaram; outros foram omitidos intencionalmente.
- O material das chaves é sempre criptografado com **age**. O histórico de transações, os endereços e as chaves de visualização ficam em texto claro em `wallet.db`.
- Inclui 2 binários em um arquivo assinado: `zallet` (inicializador) e `zallet-zebra`. **Somente Linux** permite sincronizar uma carteira: nenhum backend da chain é executado em macOS ou Windows ainda.
- `zallet backup` (novo na beta.4) cria um snapshot consistente de uma carteira em execução ou parada.
- Documentação oficial: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Por que Zallet existe

`zcashd` agrupava um nó de consenso derivado do Bitcoin Core e uma carteira em um único processo. Esse design foi descontinuado.

| Função | Stack antigo | Stack atual |
|------|-----------|---------------|
| Consenso / P2P | `zcashd` | Zebra (`zebrad`) ou Zakura |
| Carteira / chaves / saldos | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indexador light client | `lightwalletd` | Zaino ou `lightwalletd` |

Separar a carteira do nó significa que:

- O software do nó pode ser trocado (Zebra ou Zakura) sem mover as chaves.
- A verificação da carteira e a autoridade para gastar ficam em um processo que pode ser protegido separadamente.
- A semântica da RPC pode evoluir para ZIP com 32 contas, Unified Addresses e PCZTs, em vez de continuar limitada pelas particularidades de `zcashd`.

Zallet é a carteira voltada a operadores que antes usavam `zcashd` como carteira hot, backend de corretora, faucet ou carteira para pagamentos de mineração.

---

## Status

Zallet está em **beta**. Zallet v0.1.0-beta.2 (28 de julho de 2026) consta como compatível com Ironwood no [Zcash Community Forum wallet tracker](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Nem esse tracker nem o Zallet Book mencionam NU7.

Na prática, isso significa que:

- Mudanças incompatíveis podem ser lançadas em qualquer versão beta. Talvez você precise excluir o diretório de dados e começar de novo.
- Nem todas as RPCs de carteira do `zcashd` foram portadas.
- A semântica de alguns métodos portados difere da do `zcashd`. As integrações precisam consultar a [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Os crates estão em desenvolvimento e ainda não passaram por uma revisão completa.
- Zallet **não** é uma biblioteca Rust. Não há garantias se você depender dela como biblioteca.

Envie comentários pelas issues de [GitHub](https://github.com/zcash/zallet/issues/new) ou pelo canal `#wallet-dev` no [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

Uma fase estável posterior está planejada para quando a superfície de RPC pretendida estiver disponível. Então, espera-se que os clientes migrem para os métodos de Zallet, incluindo as diferenças semânticas documentadas.

---

## Arquitetura

Zallet está dividido em workspaces do Cargo para que cada backend da chain possa acompanhar seu próprio grafo de dependências. Desde a v0.1.0-beta.4, somente o backend zebra é distribuído.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Os 2 binários abrem o mesmo `wallet.db`. Até a v0.1.0-beta.3, também havia um backend `zallet-zaino`. Se o seu `zallet.toml` indicar `backend = "zaino"`, altere-o para `backend = "zebra"`. O banco de dados da carteira não precisa de migração, e a pasta antiga `zaino` no diretório de dados pode ser excluída.

O backend zebra lê diretamente o banco de dados de estado do `zebrad`, então precisa de um `zebrad` compilado com o recurso `indexer` e com o diretório de estado **no mesmo host**. Não há configuração compatível para um Zallet em um contêiner acessar pela rede um `zebrad` em outro até que seja lançado um backend que funcione apenas pela rede ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet é uma **carteira de nó integral**: ela espera um nó local validador. Não é um light client. Para carteiras light e servidores de blocos compactos, consulte [Zaino](/zcash-tech/zaino) e [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

O stack Zcash Foundation [Z3](https://github.com/ZcashFoundation/z3) com compose executa Zebra + Zallet juntos, com Zaino autônomo opcional para light clients externos. As imagens fixadas são anteriores a NU7 e Zallet beta.4: consulte [Z3 Stack](Z3_Stack.md) antes de usá-lo.

---

## Contas, endereços e chaves

Zallet foi criada para contas ZIP 32, não para a única conta implícita do `zcashd`.

- Uma carteira pode conter **várias frases mnemônicas BIP 39**. Cada frase mnemônica é uma raiz de gastos independente, identificada por uma **impressão digital da seed** (`zip32seedfp1…`).
- As **contas** são derivadas de uma seed com um índice de conta ZIP 32. Dentro de uma instância de Zallet, elas também têm um **UUID** local. A identidade portátil de uma conta é `(seedfp, account index)`.
- Os endereços são **Unified Addresses ZIP 316**, produzidos com `z_getaddressforaccount`. Uma conta pode ter muitos endereços diversificados; os receptores blindados não podem ser vinculados on-chain.
- As chaves de gastos importadas (`z_importkey`) e os endereços somente para consulta (`z_importaddress`) tornam-se contas UUID que não são abrangidas por nenhuma frase mnemônica.
- As chaves de visualização podem ser exportadas e importadas (`z_exportviewingkey`, `z_importviewingkey`), incluindo chaves de visualização completas e chaves de visualização de entrada unificadas.

`getnewaddress` não está implementado. Use `z_getnewaccount` e `z_getaddressforaccount`.

Se `keystore.require_backup` estiver ativado (a forma migrada de `zcashd` `walletrequirebackup`), Zallet se recusa a derivar nova autoridade de gastos de uma frase mnemônica cujo backup ainda não foi confirmado.

---

## Criptografia e backups

O material das chaves é **sempre** criptografado. Não existe modo sem criptografia nem RPC `encryptwallet` — esse método `zcashd` nunca teve suporte completo.

- A configuração cria uma identidade **age**, com caminho padrão `{datadir}/encryption-identity.txt`.
- Frases mnemônicas e chaves de gastos importadas são armazenadas como textos cifrados age em `wallet.db`.
- O restante do banco de dados **não** é criptografado. O histórico, os endereços e as chaves de visualização podem ser lidos por quem obtiver o arquivo.
- A identidade pode ser protegida com uma frase secreta (`generate-encryption-identity -p`). Desbloqueie com a RPC `walletpassphrase`; bloqueie com `walletlock`.
- Se você perder o arquivo da identidade ou sua frase secreta, as chaves de gastos não poderão ser recuperadas. Faça backup da identidade, de cada frase mnemônica e, separadamente, de qualquer cópia de `wallet.db` que você guardar, mantendo-a criptografada.

Copiar `wallet.db` manualmente enquanto Zallet está em execução não é um backup seguro: o SQLite pode ficar inconsistente. Desde a v0.1.0-beta.4, use o comando [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ele grava um snapshot consistente com as transações e verificado quanto à integridade de uma carteira em execução ou parada. Se você indicar um diretório, ele dará ao arquivo o nome `zallet-wallet-backup-<UTC time>.db` e nunca substituirá um arquivo existente. Após 10 minutos, ele desiste e informa o erro caso gravações constantes na carteira (por exemplo, durante a sincronização inicial) continuem reiniciando a cópia: tente novamente mais tarde ou pare a carteira primeiro. O backup **não** inclui o arquivo da identidade age. Faça backup desse arquivo uma vez e guarde-o separado dos backups do banco de dados, pois qualquer pessoa que tenha os dois poderá descriptografar as chaves.

---

## JSON-RPC

Zallet implementa um subconjunto das RPCs de carteira do `zcashd` por HTTP com autenticação Basic. Vincule ao loopback. O acesso remoto deve passar por um túnel criptografado. `rpc.allow_insecure_remote_bind` existe e não é seguro.

Diferenças importantes em relação ao `zcashd`:

- Os campos de saldo em `getwalletinfo` estão vazios. Use `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- As taxas seguem a **ZIP 317**. Não há `settxfee`.
- A criação de gastos está migrando para **PCZTs** (transações parcialmente criadas Zcash, ZIP 374). As RPCs PCZT foram lançadas na série beta.
- Um **bloqueio global de sincronização** bloqueia as RPCs de saldo e gastos enquanto a carteira se atualiza ou se recupera de uma reorganização (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Entre os métodos omitidos intencionalmente estão `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` e `encryptwallet`. As substituições estão listadas no [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Requisitos e problemas conhecidos

Conforme a página do livro [Zebra sobre Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Use versões compatíveis.** Zallet 0.1.0-beta.3 lê o formato de banco de dados 28, gravado pelo Zebra 6.x. O Zebra 7.0.0 grava o formato 29, então o backend `zebra` da beta.3 não consegue ler o estado dele (o guia de atualização do Zebra informa que o backend `zaino` não é afetado). NU7 requer Zebra 7.0.0 ou posterior; portanto, antes de atualizar qualquer um deles, consulte as notas de versão do Zallet para verificar a versão compatível do Zebra.
- **Use a mesma máquina.** Zallet lê diretamente o diretório de cache do zebrad, então precisa ser executado na mesma máquina que zebrad. Um backend remoto é apenas uma proposta ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Compile o indexador corretamente.** zebrad precisa ser compilado com o recurso `indexer`. Os binários de lançamento e as imagens publicadas de Docker não o incluem. Sem esse recurso, Zallet inicia, mas lê um índice vazio de transações de gastos.
- **Mantenha o indexador privado.** O serviço gRPC do indexador não tem autenticação. Vincule-o ao loopback (o livro usa 127.0.0.1:8230, com a JSON-RPC em 127.0.0.1:8232).
- **Backends.** O livro informa que, a partir do lançamento posterior à beta.3, Zebra é o único backend da chain do Zallet. O backend Zaino descrito abaixo se aplica à beta.3 e às versões anteriores.

---

## Primeiros passos

As opções oficiais de instalação (pacotes Debian, Docker, binários de lançamento) estão no [installation guide](https://zcash.github.io/zallet/guide/installation/index.html). Os arquivos de lançamento têm os nomes `zallet-v<version>-linux-<amd64|arm64>.tar.gz` e contêm `zallet` e `zallet-zebra`. As imagens de Docker são publicadas como `zodlinc/zallet`.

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

Aponte `[indexer]` para o endpoint JSON-RPC local do `zebrad` com `validator_address`. Essa opção é obrigatória e não usa localhost como padrão. O backend zebra também precisa de `[indexer.read_state_service]` e de um `zebrad` 7.0.0 ou posterior, compilado com o recurso `indexer`, cujo diretório de estado esteja no mesmo host, para que Zallet possa ler diretamente o estado da chain. `indexer.db_path` configurava apenas o backend Zaino removido: agora essa opção é ignorada com um aviso.

É possível criar imagens reproduzíveis com [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, armazenamento de imagens do containerd, GNU Make).

---

## Migração do zcashd

Mantenha o diretório de dados do `zcashd` antigo até confirmar os saldos e testar uma restauração.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` está disponível apenas em compilações com o recurso `zcashd-import`. Para ler `wallet.dat`, é necessário `db_dump` do **Berkeley DB 6.2**, a versão usada pelo `zcashd`.

Instruções passo a passo para operadores: [Migration Guide: zcashd para Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Relação de Zallet com outros softwares

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| O que é | Carteira RPC de nó integral | Servidor de carteira com foco em transações blindadas | Carteiras para usuários finais | Nó de consenso | Indexador / substituto do lightwalletd |
| Substitui | Carteira do `zcashd` | Não é um clone direto do `zcashd` | Aplicativos para celular/computador | Nó do `zcashd` | `lightwalletd` |
| Precisa de um nó local | Sim | Sim (Zebra por padrão) | Não (light client) | Ele *é* o nó | Sim |
| Compatibilidade com RPC do zcashd | Projetado como caminho de compatibilidade | Apenas um subconjunto específico | N/A | Modo de compatibilidade parcial / Zakura | API diferente |
| Modelo de custódia | O operador guarda as chaves em `wallet.db` | Servidor recuperável pela seed | Chaves no dispositivo do usuário | Sem carteira | Sem chaves |

Zallet e **zecd** podem ambos ficar na frente do Zebra. Escolha Zallet quando precisar da superfície de carteira do `z_*` e de um caminho de migração do `wallet.dat`. Escolha zecd quando quiser um servidor com foco em transações blindadas que explicitamente não seja um clone do `zcashd`.

Há um produto separado para consumidores em [zallet.io](https://www.zallet.io/) que reutiliza o nome. Esse aplicativo não é este projeto.

---

## Páginas relacionadas

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura e o nó `zcashd` descontinuado
- [Zebra Full Node](/zcash-tech/zebra-full-node) — o nó cujos dados de backend padrão são lidos por Zallet
- [Zakura Node](/zcash-tech/zakura-node) — nó validador alternativo
- [Zaino](/zcash-tech/zaino) — indexador e servidor light client (não é mais um backend do Zallet desde a beta.4)
- [Z3 Stack](Z3_Stack.md) — stack Zebra + Zallet com compose
- [zecd](/zcash-tech/zecd) — outro design de servidor de carteira no librustzcash
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — como as carteiras blindadas verificam a chain
- [Viewing Keys](/zcash-tech/viewing-keys)

## Recursos

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet no GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC altered semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi guide (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose stack)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
