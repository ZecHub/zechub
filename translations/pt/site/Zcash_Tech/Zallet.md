<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zallet

Zallet é uma carteira Zcash de nó completo, escrita em Rust. Ela substitui a carteira que costumava estar incorporada ao `zcashd`. Depois que `zcashd` foi encerrado no fim do suporte, em 18 de julho de 2026, na altura de bloco 3417100, as funções de consenso e de carteira foram separadas: **Zebra** ou **Zakura** validam a cadeia, e **Zallet** mantém as chaves, varre as notas e expõe o JSON-RPC da carteira.

Zallet está atualmente em **beta**. Ela não foi totalmente revisada. Mudanças incompatíveis podem exigir a exclusão e recriação da carteira. Não a trate como uma solução de custódia de produção para grandes quantias de ZEC sem ler os avisos de segurança em [O Livro do Zallet](https://zcash.github.io/zallet/).

---

## Em resumo

- Zallet é uma **carteira RPC de nó completo**, não uma carteira leve para dispositivos móveis nem um nó de consenso.
- Ela substitui a parte da carteira de `zcashd`. A parte do nó é [Zebra](/zcash-tech/zebra-full-node) ou [Zakura](/zcash-tech/zakura-node).
- Escrita em **Rust**, licenciada sob duas licenças, MIT / Apache-2.0, mantida em [zcash/zallet](https://github.com/zcash/zallet).
- Versão mais recente publicada: **v0.1.0-beta.4** (2 de novembro de 2026). Ela segue [NU7](NU7.md) e requer `zebrad` **7.0.0 ou posterior**.
- Lê dados da cadeia por meio de um único backend, **zebra**: `ReadStateService` acessa o diretório de estado de um `zebrad` no mesmo host, além do JSON-RPC de Zebra. O backend Zaino foi removido na v0.1.0-beta.4.
- Expõe um subconjunto de **JSON-RPC compatível com zcashd**. Alguns métodos foram alterados; outros foram omitidos intencionalmente.
- O material das chaves é sempre criptografado com **age**. O histórico de transações, os endereços e as chaves de visualização ficam em texto claro em `wallet.db`.
- Inclui dois binários em um único arquivo assinado: `zallet` (inicializador) e `zallet-zebra`. **Somente Linux** para sincronizar uma carteira: nenhum backend de cadeia é executado em macOS ou Windows ainda.
- `zallet backup` (novo na beta.4) tira um instantâneo consistente de uma carteira em execução ou parada.
- Documentação oficial: [O Livro do Zallet](https://zcash.github.io/zallet/).

---

## Por que Zallet existe

`zcashd` agrupava um nó de consenso derivado do Bitcoin Core e uma carteira em um único processo. Esse projeto foi descontinuado.

| Função | Pilha antiga | Pilha atual |
|------|-----------|---------------|
| Consenso / P2P | `zcashd` | Zebra (`zebrad`) ou Zakura |
| Carteira / chaves / saldos | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Indexador de cliente leve | `lightwalletd` | Zaino ou `lightwalletd` |

Separar a carteira do nó significa que:

- O software do nó pode ser substituído (Zebra vs Zakura) sem mover as chaves.
- A varredura da carteira e a autoridade para gastar ficam em um processo que pode ser restringido separadamente.
- A semântica do RPC pode evoluir em direção a ZIP 32 contas, Endereços Unificados e PCZTs, em vez de permanecer congelada nas peculiaridades de `zcashd`.

Zallet é a carteira destinada a operadores que anteriormente executavam `zcashd` como carteira quente, backend de exchange, faucet ou carteira para pagamentos de mineração.

---
## Status

Zallet está em **beta**. Zallet v0.1.0-beta.2 (July 28, 2026) está listado como compatível com Ironwood no [Rastreador de carteiras do Fórum da Comunidade Zcash](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Nem esse rastreador nem o livro Zallet mencionam NU7.

O que isso significa na prática:

- Alterações incompatíveis podem surgir em qualquer versão beta. Talvez seja necessário excluir o diretório de dados e começar de novo.
- Nem todas as RPCs de carteira de `zcashd` foram portadas.
- A semântica de alguns métodos portados difere da de `zcashd`. As integrações devem consultar o [página de semântica alterada](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Os crates estão em desenvolvimento e ainda não foram totalmente revisados.
- Zallet **não** é uma biblioteca Rust. Não há garantias se você depender dela como tal.

Envie comentários para [Problemas do GitHub](https://github.com/zcash/zallet/issues/new) ou para o canal `#wallet-dev` no [Discord de Pesquisa e Desenvolvimento da Zcash](https://discord.gg/xpzPR53xtU).

Uma fase estável posterior está planejada para quando a superfície RPC pretendida estiver disponível. Espera-se então que os chamadores migrem para os métodos de Zallet, incluindo as diferenças semânticas documentadas.

---

## Arquitetura

Zallet está dividido entre workspaces do Cargo para que cada back-end de cadeia possa acompanhar seu próprio grafo de dependências. Desde a versão v0.1.0-beta.4, apenas o back-end zebra é distribuído.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Ambos os binários abrem o mesmo `wallet.db`. Até a versão v0.1.0-beta.3, também havia um back-end `zallet-zaino`. Se o seu `zallet.toml` indicar `backend = "zaino"`, altere-o para `backend = "zebra"`. O banco de dados da carteira não precisa de migração, e a antiga pasta `zaino` no diretório de dados pode ser excluída.

O back-end zebra lê diretamente o banco de dados de estado de `zebrad`, por isso precisa de um `zebrad` compilado com o recurso `indexer` e de seu diretório de estado **no mesmo host**. Uma configuração em que um Zallet em um contêiner se comunica pela rede com um `zebrad` em outro não é compatível até que seja disponibilizado um back-end que use somente a rede ([zallet#900](https://github.com/zcash/zallet/pull/900)).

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

Zallet é uma **carteira de nó completo**: espera um nó validador local. Não é um cliente leve. Para carteiras leves e servidores de blocos compactos, consulte [Zaino](/zcash-tech/zaino) e [Nós de carteira leve](/zcash-tech/lightwallet-nodes).

A pilha compose [Z3](https://github.com/ZcashFoundation/z3) de Zcash Foundation executa Zebra + Zallet em conjunto, com Zaino autônomo opcional para clientes leves externos. As imagens fixadas são anteriores ao beta.4 de NU7 e Zallet: consulte [Pilha Z3](Z3_Stack.md) antes de usá-las.

---

## Contas, endereços e chaves

Zallet é construído em torno de ZIP 32 contas, e não de uma única conta implícita de `zcashd`.

- Uma carteira pode conter **várias frases mnemônicas BIP 39**. Cada frase mnemônica é uma raiz de gastos independente, identificada por uma **impressão digital da semente** (`zip32seedfp1…`).
- As **contas** são derivadas de uma semente com um índice de conta ZIP 32. Em uma mesma instância de Zallet, elas também têm um **UUID** local. A identidade portátil de uma conta é `(seedfp, account index)`.
- Os endereços são **endereços unificados ZIP 316**, gerados com `z_getaddressforaccount`. Uma conta pode ter muitos endereços diversificados; os receptores protegidos não podem ser vinculados on-chain.
- As chaves de gasto importadas (`z_importkey`) e os endereços somente para observação (`z_importaddress`) tornam-se contas UUID que não são abrangidas por nenhuma frase mnemônica.
- As chaves de visualização podem ser exportadas e importadas (`z_exportviewingkey`, `z_importviewingkey`), incluindo chaves de visualização completas unificadas e chaves de visualização de entrada.

`getnewaddress` não está implementado. Use `z_getnewaccount` e `z_getaddressforaccount`.

Se `keystore.require_backup` estiver ativado (a forma migrada de `zcashd` de `walletrequirebackup`), Zallet recusa-se a derivar nova autoridade de gasto de uma frase mnemônica cujo backup ainda não tenha sido confirmado.

---
## Criptografia e backups

O material de chaves é **sempre** criptografado. Não há modo sem criptografia nem RPC `encryptwallet` — esse método `zcashd` nunca teve suporte completo.

- A configuração cria uma identidade **age**, no caminho padrão `{datadir}/encryption-identity.txt`.
- Frases mnemônicas e chaves de gasto importadas são armazenadas como textos cifrados age em `wallet.db`.
- O restante do banco de dados **não** é criptografado. O histórico, os endereços e as chaves de visualização podem ser lidos por quem obtiver o arquivo.
- A identidade pode ser protegida por uma frase-senha (`generate-encryption-identity -p`). Desbloqueie com a RPC `walletpassphrase`; bloqueie com `walletlock`.
- Se o arquivo de identidade ou a frase-senha forem perdidos, as chaves de gasto não poderão ser recuperadas. Faça backup da identidade, de cada frase mnemônica e, separadamente e de forma criptografada, de qualquer cópia de `wallet.db` que você mantiver.

Copiar `wallet.db` manualmente enquanto Zallet está em execução não é um backup seguro: o SQLite pode deixar o arquivo inconsistente. Desde v0.1.0-beta.4, use o [61 command](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Ele grava um snapshot consistente com as transações e com a integridade verificada de uma carteira em execução ou parada. Se receber um diretório, dá ao arquivo o nome `zallet-wallet-backup-<UTC time>.db` e nunca sobrescreve um arquivo existente. Após dez minutos, desiste com um erro explícito se gravações contínuas na carteira (por exemplo, durante a sincronização inicial) continuarem reiniciando a cópia: tente novamente mais tarde ou pare a carteira antes. O backup **não** inclui o arquivo de identidade age. Faça backup desse arquivo uma vez e armazene-o separado dos backups do banco de dados, pois qualquer pessoa que tenha ambos pode descriptografar as chaves.

---

## JSON-RPC

Zallet implementa um subconjunto das RPCs de carteira do `zcashd` por HTTP com autenticação Basic. Vincule ao loopback. O acesso remoto deve passar por um túnel criptografado. `rpc.allow_insecure_remote_bind` existe e não é seguro.

Diferenças notáveis em relação a `zcashd`:

- Os campos de saldo em `getwalletinfo` estão vazios. Use `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- As taxas seguem **ZIP 317**. Não há `settxfee`.
- A construção de gastos está migrando para **PCZTs** (transações parcialmente criadas, ZIP 374). As RPCs PCZT foram incluídas na série beta.
- Um **bloqueio de sincronização** global bloqueia as RPCs de saldo e de gasto enquanto a carteira está se atualizando ou se recuperando de uma reorganização (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Entre os métodos omitidos intencionalmente estão `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` e `encryptwallet`. As substituições estão listadas em [Livro do Zallet](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---
## Requisitos e problemas conhecidos

Da [Página do livro do Zebra sobre o Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Compatibilidade entre versões.** Zallet 0.1.0-beta.3 lê o formato de banco de dados 28, que Zebra 6.x grava. Zebra 7.0.0 grava o formato 29, portanto o backend `zebra` da beta.3 não consegue ler seu estado (o guia de atualização Zebra diz que o backend `zaino` não é afetado). NU7 precisa da versão Zebra 7.0.0 ou posterior, então verifique as notas de lançamento de Zallet para saber qual versão de Zebra é compatível antes de atualizar qualquer um dos dois.
- **Na mesma máquina.** Zallet lê diretamente o diretório de cache de zebrad, portanto precisa ser executado na mesma máquina que zebrad. Um backend remoto é apenas uma proposta ([Problema 899 da carteira Zcash](https://github.com/zcash/wallet/issues/899)).
- **Compilação do indexador.** zebrad precisa ser compilado com o recurso `indexer`. Os binários de lançamento e as imagens Docker publicadas não o incluem. Sem ele, Zallet inicia, mas lê um índice de transações de gasto vazio.
- **Mantenha o indexador privado.** O serviço gRPC do indexador não tem autenticação. Vincule-o ao loopback (o livro usa 127.0.0.1:8230, com JSON-RPC em 127.0.0.1:8232).
- **Backends.** O livro diz que, a partir da versão lançada após a beta.3, Zebra é o único backend de cadeia de Zallet. O backend Zaino descrito abaixo se aplica à beta.3 e versões anteriores.

---

## Primeiros passos

As opções oficiais de instalação (pacotes Debian, Docker, binários de lançamento) estão em [guia de instalação](https://zcash.github.io/zallet/guide/installation/index.html). Os arquivos de lançamento são nomeados `zallet-v<version>-linux-<amd64|arm64>.tar.gz` e contêm `zallet` e `zallet-zebra`. As imagens de Docker são publicadas como `zodlinc/zallet`.

Fluxo mínimo para uma nova carteira:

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

Aponte `[indexer]` para o endpoint JSON-RPC local de `zebrad` usando `validator_address`. Ele é obrigatório e não usa localhost como padrão. O backend zebra também precisa de `[indexer.read_state_service]` e de um `zebrad` 7.0.0 ou posterior, compilado com o recurso `indexer`, cujo diretório de estado esteja no mesmo host, para que Zallet possa ler diretamente o estado da cadeia. `indexer.db_path` configurava apenas o backend Zaino removido: agora ele é ignorado com um aviso.

Imagens reproduzíveis podem ser compiladas com [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, armazenamento de imagens do containerd, GNU Make).

---

## Migração de zcashd

Mantenha o diretório de dados de `zcashd` antigo até confirmar os saldos e testar uma restauração.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` só está disponível em compilações com o recurso `zcashd-import`. A leitura de `wallet.dat` requer `db_dump` do **Berkeley DB 6.2**, a versão usada por `zcashd`.

Notas operacionais passo a passo: [Guia de migração: zcashd para Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---
## Como Zallet se relaciona com outros softwares

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| O que é | Carteira RPC de nó completo | Servidor de carteira com prioridade para shielded | Carteiras do usuário final | Nó de consenso | Indexador / substituto do lightwalletd |
| Substitui | Carteira `zcashd` | Não é um clone `zcashd` intercambiável | Aplicativos para dispositivos móveis/computadores | Nó `zcashd` | `lightwalletd` |
| Precisa de um nó local | Sim | Sim (Zebra por padrão) | Não (cliente leve) | *É* o nó | Sim |
| Compatibilidade com RPC zcashd | Projetado como caminho de compatibilidade | Apenas um pequeno subconjunto selecionado | N/A | Parcial / modo de compatibilidade Zakura | API diferente |
| Modelo de custódia | O operador mantém as chaves em `wallet.db` | Servidor recuperável a partir da seed | Chaves no dispositivo do usuário | Sem carteira | Sem chaves |

Zallet e **zecd** podem ambos atuar como camada frontal para Zebra. Escolha Zallet quando precisar da interface de carteira `z_*` e de um caminho de migração a partir de `wallet.dat`. Escolha zecd quando quiser um servidor com prioridade para shielded que explicitamente *não* seja um clone `zcashd`.

Há um produto de consumo separado em [zallet.io](https://www.zallet.io/) que reutiliza o nome. Esse aplicativo não é este projeto.

---

## Páginas relacionadas

- [Nós completos](/zcash-tech/full-nodes) — Zebra, Zakura e o nó `zcashd` descontinuado
- [Nó completo Zebra](/zcash-tech/zebra-full-node) — leituras do backend padrão do nó Zallet
- [Nó Zakura](/zcash-tech/zakura-node) — nó validador alternativo
- [Zaino](/zcash-tech/zaino) — indexador e servidor de cliente leve (não é mais um backend Zallet desde beta.4)
- [Pilha Z3](Z3_Stack.md) — pilha de composição Zebra + Zallet
- [zecd](/zcash-tech/zecd) — outro projeto de servidor de carteira em librustzcash
- [Sincronização da carteira Zcash](/zcash-tech/zcash-wallet-syncing) — como as carteiras shielded examinam a cadeia
- [Chaves de visualização](/zcash-tech/viewing-keys)

## Recursos

- [O Livro do Zallet](https://zcash.github.io/zallet/)
- [zcash/zallet no GitHub](https://github.com/zcash/zallet)
- [Lançamentos](https://github.com/zcash/zallet/releases) · [Registro de alterações da v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Semântica alterada do JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [Guia de migração do ZecHub](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Guia do ZecHub para Raspberry Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (pilha de composição do Zebra + Zallet)](https://github.com/ZcashFoundation/z3)
- [Discord de Pesquisa e Desenvolvimento da Zcash](https://discord.gg/xpzPR53xtU) — `#wallet-dev`