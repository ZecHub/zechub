# Indexador Zinder

Zinder é um indexador de Zcash escrito em Rust, publicado pela Zcash Foundation e hospedado por quem o utiliza. Ele lê a chain uma vez a partir de um nó integral Zebra ou Zakura, armazena uma visão consistente dela e disponibiliza essa visão para várias carteiras, aplicativos e exploradores ao mesmo tempo. As carteiras leves existentes podem acessá-lo por meio de um adaptador compatível com lightwalletd. Em 1º de dezembro de 2026, a Zcash Foundation lançou endpoints públicos para Mainnet e Testnet, permitindo que carteiras e aplicativos se conectem ao Zinder sem precisar hospedá-lo.

> **Zinder está em fase alfa.** Seu próprio README informa que a API nativa, a interface de compatibilidade com lightwalletd, os layouts de armazenamento e a configuração de implantação mudarão, e que uma versão com tag não é promessa de estabilidade. Fixe versões exatas e espere atualizações que exijam adaptações.

## Resumo

* **Zebra** ou **Zakura** valida a chain. **Zinder** indexa o que o nó possui e disponibiliza esses dados aos clientes.
* Há duas formas de conexão: a API gRPC `WalletQuery` nativa do Zinder e um adaptador separado que usa o protocolo `CompactTxStreamer` do lightwalletd. Assim, carteiras criadas para lightwalletd podem se conectar sem alterações no código.
* Cada leitura fica vinculada a um único estado da chain (uma "época"), para que um lote de sincronização nunca misture dados de duas pontas concorrentes da chain. As chaves e a varredura de dados blindados permanecem na carteira.
* Ele foi desenvolvido para um operador que executa um nó e atende a muitos consumidores. Coloque seus endpoints públicos atrás de TLS, autenticação e limites de taxa sob seu controle. A Fundação também mantém endpoints TLS públicos tanto para o protocolo lightwalletd quanto para a API nativa.
* As versões saem rapidamente (de 0.7.0 a 0.12.0 entre 10 e 14 de novembro de 2026), e várias delas exigiram adaptações. Leia o changelog antes de cada atualização.
* Nos benchmarks da Fundação na Mainnet, o Zinder alcançou cerca de 8× a capacidade de restaurações simultâneas do lightwalletd em Go e construiu seu índice em 42 minutos (cerca de 6× mais rápido que o lightwalletd em Go).

## Onde o Zinder se encaixa

Carteiras leves nunca se comunicam diretamente com um nó integral. Elas solicitam a um indexador blocos compactos, estados das árvores e dados de transações (veja [Nós para carteiras leves](/zcash-tech/lightwallet-nodes)). O ecossistema do Zcash agora tem vários indexadores capazes de fazer isso:

| Indexador | Linguagem | Responsável | Conecta-se a | Observações |
|:--|:--|:--|:--|:--|
| lightwalletd | Go | Comunidade ECC / Zcash | Zebra ou zcashd | O servidor original para carteiras leves |
| [Zaino](/zcash-tech/zaino) | Rust | Zingo Labs | Zebra ou zcashd | Perfil opcional de indexador no stack Z3 |
| [Ztreamer](https://github.com/zcashlabs/ztreamer) | Rust | zcashlabs | Nó Zakura integrado | Veja o [benchmark de Zaino vs Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer) |
| **Zinder** | Rust | Zcash Foundation | Zebra 7.1.0 ou Zakura 1.9.0 (nó de arquivo) | Alfa. API nativa, adaptador lightwalletd e consultas opcionais para exploradores. Endpoints públicos disponíveis. |

A documentação do Zinder é clara sobre quando ele é a escolha certa: é mais útil quando o acesso à chain precisa continuar disponível além da execução de uma única carteira, atender a vários consumidores independentes ou permanecer separado do código de qualquer carteira. Para uma única carteira fortemente integrada, um indexador embutido pode ser mais simples. Um consumidor que só precisa de dados já disponíveis no nó pode usar diretamente o RPC do Zebra.

## Como ele é construído

O Zinder é estruturado em um núcleo e plugins. O núcleo lê a chain uma vez a partir de um nó, constrói o índice canônico e o mantém correto à medida que novos blocos chegam, inclusive durante reorganizações. Tudo que se comunica com uma carteira, um explorador ou outro aplicativo é um plugin que lê o mesmo índice: o plugin lightwalletd usa `CompactTxStreamer`, a API nativa `WalletQuery` oferece mais recursos e plugins opcionais para exploradores / CipherScan disponibilizam outras interfaces. Vários plugins podem compartilhar um único índice.

O Zinder divide o trabalho em processos separados, cada um com uma função:

| Processo | Função |
|:--|:--|
| `zinder-ingest` | Único processo que grava no armazenamento canônico da chain (RocksDB). Acompanha o nó, lida com reorganizações e mantém atualizado o estado da mempool |
| `zinder-projector` | Único processo que grava no armazenamento da carteira. Constrói e acompanha a visão da chain organizada para carteiras |
| `zinder-query` | Disponibiliza a API gRPC nativa `WalletQuery` |
| `zinder-compat-lightwalletd` | Disponibiliza a API `CompactTxStreamer` do lightwalletd sobre os mesmos dados |

Uma camada opcional para exploradores (`zinder-explorer` com `ExplorerQuery`) disponibiliza resumos de blocos, detalhes de transações, visões da mempool e busca. Um adaptador opcional disponibiliza a API REST e WebSocket do explorador CipherScan. Nenhum deles faz parte das imagens de lançamento.

Cada processo expõe `/healthz`, `/readyz` e `/metrics`. Os processos de leitura só informam que estão prontos quando suas cópias do armazenamento da chain e do armazenamento da carteira apontam exatamente para o mesmo estado da chain.

Carteiras no navegador podem se conectar diretamente: cada API gRPC aceita gRPC-Web por padrão e atende navegadores quando `cors_origins` está configurado. O indexador continua respondendo a consultas sobre dados armazenados enquanto um nó está fora do ar e permite alternar entre nós certificados para ingestão e transmissão. Após a construção inicial com um nó de arquivo, ele pode acompanhar um nó podado; um armazenamento construído com retenção integral dos blocos continua disponibilizando todo o histórico.

## Formas de conexão

### Endpoints públicos da Fundação

A Zcash Foundation mantém endpoints TLS públicos que você pode usar sem implantar nada:

| O que você está desenvolvendo | Mainnet | Testnet |
|:--|:--|:--|
| Uma carteira que usa lightwalletd | https://lwd.zfnd.org:443 | https://testnet.lwd.zfnd.org:443 |
| Um aplicativo que usa a API nativa do Zinder | https://zinder.zfnd.org:443 | https://testnet.zinder.zfnd.org:443 |

Se sua carteira permitir escolher um servidor, informe a URL do lightwalletd e use a carteira normalmente.

* **Carteiras leves existentes** mantêm sua integração com lightwalletd e passam a apontá-la para `zinder-compat-lightwalletd`. A documentação do Zinder distingue compatibilidade de protocolo de suporte: uma carteira específica só é considerada compatível depois que sua versão atual passa pela certificação de ponta a ponta. A versão 0.10.0 corrigiu o campo de versão do protocolo `GetLightdInfo` para que o Zingo possa sincronizar.
* **Clientes nativos** chamam `zinder-query` para leituras vinculadas a um estado, blocos compactos, fluxos de eventos da chain e da mempool e resultados de transmissão com motivos de rejeição tipados.
* **Aplicativos Rust** usam o crate `zinder-client`, um SDK projetado para acesso remoto que se conecta ao `zinder-query` sem incorporar o stack de armazenamento.
* **Exploradores e backends** combinam as leituras para carteiras com a camada opcional `ExplorerQuery`.

## Como executar

O guia de início rápido do projeto inicia um nó com o [stack Z3](/zcash-tech/z3-stack) e depois o Zinder com o Compose do Docker, a partir do checkout do Zinder:

```bash
# In the Z3 checkout
Z3_NETWORK=testnet docker compose up -d

# In the Zinder checkout
docker compose --env-file deploy/.env.testnet \
  -f deploy/docker-compose.yml up -d --build
```

Ao lado dele ficam os arquivos de variáveis de ambiente para Mainnet e para um nó Zakura (`deploy/.env.zakura-mainnet`, `deploy/.env.zakura-testnet`). Desde a versão 0.11.0, o arquivo Compose não pressupõe o uso do Z3: o arquivo de variáveis de ambiente deve informar a rede do nó, o volume do cookie e o endereço RPC.

Portas padrão no host (some 10000 para Testnet):

| Serviço | Mainnet | Testnet |
|:--|:--|:--|
| gRPC nativo `WalletQuery` | 9102 | 19102 |
| gRPC compatível com lightwalletd | 9067 | 19067 |
| Prontidão: ingestão / projeção / consulta / compatibilidade | 9105 / 9110 / 9106 / 9107 | 19105 / 19110 / 19106 / 19107 |

As duas portas para carteiras ficam vinculadas à interface local. Verifique-as com:

```bash
grpcurl -plaintext -d '{}' 127.0.0.1:19102 zinder.v1.wallet.WalletQuery/ServerInfo
grpcurl -plaintext -d '{}' 127.0.0.1:19067 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
```

Outras formas de implantação:

* **Imagens de lançamento** em `ghcr.io/zcashfoundation/`: os quatro processos, além de `zinder-wallet-serving` (ingestão, projeção e consulta nativa em um contêiner para hosts que podem conectar um volume a um contêiner; sem adaptador lightwalletd) e `zinder-canonical-runtime` (somente ingestão).
* **Binários Linux** para x86-64 (exigem uma CPU x86-64-v3) e AArch64, com glibc 2.34 ou mais recente. Debian 12 é a base certificada. Cada versão inclui um SBOM e uma proveniência SLSA assinada.

### O que o nó deve oferecer

* Um **nó de arquivo**. Desde a versão 0.11.0, o `zinder-ingest` se recusa a iniciar com um nó podado. Após a construção inicial, o Zinder pode acompanhar um nó podado; somente um armazenamento construído com retenção integral dos blocos pode disponibilizar o conteúdo de transações que o nó venha a podar.
* Zebra **7.1.0** ou Zakura **1.9.0**. Essas são as duas versões de nó certificadas pelas linhas de lançamento.
* Para a imagem `zinder-wallet-serving`, o **endpoint gRPC do indexador** do nó (`ZINDER_NODE__INDEXER_GRPC_ADDR`, `indexer_listen_addr` do Zebra, porta 8155 na Mainnet). Um indexador Zakura em um endereço diferente da interface local exige TLS mútuo, ao qual o Zinder oferece suporte desde a versão 0.11.0.
* Há suporte à alternância entre nós: o indexador continua respondendo a consultas sobre dados armazenados enquanto um nó está fora do ar e pode alternar entre nós certificados para ingestão e transmissão.

### Dimensionamento para Mainnet

Segundo o guia operacional para atendimento a carteiras:

* Pelo menos **8 GB de memória**. Picos medidos: ingestão de cerca de 2,6 GiB, projeção de cerca de 2,7 GiB durante a construção e consulta de até cerca de 1,4 GiB.
* Mantenha cerca de **130 GB livres** no volume durante a construção do armazenamento da carteira na Mainnet.
* Uma construção medida na Mainnet desde o bloco gênese levou cerca de **quatro horas** para o armazenamento da chain (com área temporária próxima de 310 GB) e **mais de duas horas** para o armazenamento da carteira. Os limites de tempo de construção incluídos na distribuição só são adequados à Testnet: aumente-os para pelo menos 24 h e 12 h na Mainnet, ou a construção reiniciará sem nunca terminar. Benchmarks posteriores da Fundação mediram 42 minutos para um índice completo ficar pronto para atender a consultas.

## Notas de versão importantes

| Versão | Data | O que mudou para operadores |
|:--|:--|:--|
| 0.7.0 | 2026-11-10 | A janela padrão de reorganização aumentou para 1000 blocos, profundidade na qual Zebra 7 e Zakura finalizam blocos. Mudança irreversível: versões anteriores não conseguem abrir os armazenamentos após esse aumento |
| 0.9.0 | 2026-11-12 | Novas imagens `zinder-wallet-serving` e `zinder-canonical-runtime` |
| 0.10.0 | 2026-11-13 | **Primeira versão capaz de decodificar blocos NU7.** A versão 0.9.0 e as anteriores param no primeiro bloco NU7. Revisão 8 do protocolo nativo: atualize ingestão e consulta juntas, assim como os clientes nativos |
| 0.11.1 | 2026-11-14 | Zakura 1.8.6 certificado junto com Zebra 7.0.0; TLS mútuo para o indexador do nó; nós podados recusados. A versão 0.11.0 foi distribuída apenas como crates, portanto implante a 0.11.1 |
| 0.12.0 | 2026-11-14 | Correções na verificação de prontidão e no encerramento; reprodução de dados para exploradores mais rápida, com pausa quando o espaço em disco fica baixo |

Versões posteriores (por volta do lançamento na Mainnet em 1º de dezembro de 2026) acrescentaram a verificação de prontidão dos endpoints públicos, a alternância entre nós, o suporte a navegadores/gRPC-Web e as características de desempenho medidas. Sempre leia o changelog antes de atualizar.

## Erros comuns

**Tratá-lo como software pronto para produção.** O projeto se descreve como alfa. Uma implantação local bem-sucedida com Compose, nas palavras do próprio projeto, "não constitui, por si só, uma certificação para produção".

**Apontá-lo para um nó podado.** A ingestão é encerrada na inicialização. Use um nó de arquivo Zebra ou Zakura para a construção inicial.

**Expor diretamente as portas gRPC.** Há um motivo para as duas portas para carteiras ficarem vinculadas à interface local. Configure TLS, autenticação, limites de taxa e cotas em um proxy sob seu controle antes de abri-las para a internet. Prefira os endpoints públicos da Fundação quando eles atenderem às suas necessidades.

**Atualizar um processo por vez.** Várias versões alteram a revisão do protocolo nativo ou o formato de armazenamento. Atualize os serviços Zinder juntos e atualize os clientes nativos na mesma migração.

**Presumir que uma carteira é compatível porque o protocolo é.** O adaptador lightwalletd usa o protocolo, mas o Zinder só declara suporte a uma carteira específica depois que a versão atual dela é certificada de ponta a ponta.

## Páginas relacionadas

* [Nós para carteiras leves](/zcash-tech/lightwallet-nodes) — o que um servidor para carteiras leves faz e o que ele pode ver
* [Zaino](/zcash-tech/zaino) — indexador Rust do Zingo Labs
* [Benchmark de indexadores: Zaino vs Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
* [Stack Z3](/zcash-tech/z3-stack) — Zebra + Zallet, a configuração de nó usada pelo guia de início rápido do Zinder
* [Nó integral Zebra](/zcash-tech/zebra-full-node) e [Nó Zakura](/zcash-tech/zakura-node) — os dois nós que o Zinder certifica

## Onde posso saber mais?

* [Repositório GitHub do Zinder](https://github.com/ZcashFoundation/zinder)
* [Versões do Zinder](https://github.com/ZcashFoundation/zinder/releases) e [changelog](https://github.com/ZcashFoundation/zinder/blob/main/CHANGELOG.md)
* [Como o Zinder funciona](https://github.com/ZcashFoundation/zinder/blob/main/docs/architecture/overview.md)
* [Como implantar o Zinder](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying.md) e [como implantar em uma máquina virtual](https://github.com/ZcashFoundation/zinder/blob/main/docs/runbooks/deploying-on-a-vm.md)
* [Anúncio da Fundação (1º de dezembro de 2026)](https://zfnd.org/zinder-one-index-for-every-wallet-explorer-and-operator/)
* [Resultados públicos de desempenho](https://perf.zinder.zfnd.org/)

**Última atualização:** dezembro de 2026
