<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zakura Nó

Zakura é uma implementação de nó completo gratuita e de código aberto para Zcash, projetada para escalar. Derivada de [Zebra](/zcash-tech/zebra-full-node) e desenvolvida por meio de uma colaboração entre **Valar Group** e **Projeto Tachyon**, Zakura oferece sincronização drasticamente mais rápida, poda nativa de blocos e uma camada de compatibilidade para ferramentas legadas de `zcashd`. A versão 1.0.0 foi lançada em 15 de julho de 2026. Desde então, os lançamentos têm ocorrido rapidamente: a versão 1.7.0 (22 de outubro de 2026) ativou NU7 na Mainnet, e a série 1.8 veio em seguida, em novembro.

---

## Em resumo

- Zakura é um nó completo de Zcash escrito em Rust, derivado de Zebra e compatível com ele em termos de consenso.
- NU7 foi ativado em 6 de novembro de 2026. Os nós da Mainnet precisavam da versão Zakura 1.7.0 ou posterior, ou da versão Zebra 7.0.0 ou posterior.
- A poda nativa de blocos e os instantâneos publicados reduzem o uso de disco e o tempo de sincronização, segundo os números do próprio projeto.
- Um modo de compatibilidade opcional reproduz a interface RPC legada de zcashd.
- O transporte P2P experimental vem desativado por padrão e ainda não está preparado para produção.

---

## O que é Zakura?

Zakura é um nó completo de Zcash projetado desde o início para estar pronto para produção em escala. Embora compartilhe compatibilidade de consenso com Zebra — ou seja, valide e siga as mesmas regras de protocolo de Zcash —, Zakura introduz melhorias significativas de engenharia destinadas a reduzir as barreiras para operar um nó completo de Zcash.

O projeto é uma iniciativa conjunta de **Projeto Tachyon** (liderado por Sean Bowe, um dos engenheiros criptográficos originais da Zcash) e **Valar Group** (liderado por Dev Ojha). Juntos, eles se concentram em melhorias de próxima geração para o protocolo Zcash, e Zakura serve como nó de referência para esse trabalho.

---

## Principais recursos

### Sincronização da cadeia 5× mais rápida

Zakura sincroniza a blockchain aproximadamente 5× mais rápido do que Zebra. Isso torna seu uso significativamente mais prático para operadores que precisam colocar um nó em funcionamento rapidamente ou recuperá-lo após um período de inatividade.

### Snapinstantâneo Bootstrapenvio

Zakura publica instantâneos da cadeia pré-compilados que reduzem o tempo da sincronização inicial. Os tempos abaixo são os números do próprio projeto:

| Método Bootstrap | Tempo |
|-----------------|------|
| Instantâneo de arquivo | ~37 minutos |
| Instantâneo podado | **Menos de 2 minutos** |
| Zebra (sincronização completa) | ~20 horas |

Os instantâneos podados têm aproximadamente **11 GB**, permitindo uma inicialização de nó **680× mais rápida** em comparação com a sincronização desde o bloco gênese.

### Poda nativa de blocos

Zakura oferece suporte à poda configurável de blocos, permitindo que operadores de nós definam quanto do histórico da cadeia será mantido. Isso torna prático executar um nó completo em hardware com armazenamento limitado — algo útil para validadores, desenvolvedores e provedores de infraestrutura que não precisam do histórico completo da cadeia.

### Modo de compatibilidade RPC de zcashd

Zakura inclui um modo de compatibilidade que reproduz a interface JSON-RPC legada de `zcashd`. Carteiras, exchanges e integrações existentes que dependem de RPCs de `zcashd` podem mudar para Zakura sem precisar alterar o código.

### Camada experimental de transporte P2P

Zakura vem com uma camada de transporte ponto a ponto de próxima geração, atualmente **desativada por padrão**. Quando ativada, ela busca alcançar:

- Propagação de blocos na rede com latência de pior caso inferior a 500ms
- Agregação da mempool para retransmitir transações com mais eficiência

O README alerta que essa camada apresenta riscos conhecidos de negação de serviço e ainda não está preparada para produção. Na versão 1.7.0, ela passou a usar um transporte QUIC pertencente a Zakura (`zakura-quic`), e as versões anteriores se conectam a ele somente pelo protocolo Zcash legado.

Essa camada representa uma prévia das futuras melhorias no nível da rede de Zcash, desenvolvidas no âmbito do Projeto Tachyon.

### NU7 e Ironwood

Zakura é compatível com Ironwood (NU6.3), que foi ativado na mainnet em 28 de julho de 2026. A versão 1.7.0, lançada em 22 de outubro de 2026, ativa NU7 na mainnet no bloco 3,543,405. Segundo as notas da versão, as versões anteriores param deliberadamente antes de NU7, e os sidecars mais antigos compatíveis com zcashd deixam de acompanhar a cadeia quando NU7 é ativado. O fim do suporte na mainnet para a linha de versões anterior ocorre no bloco 3,640,098, estimado para 4 de dezembro de 2026 (UTC).

#### Atualização para a versão 1.7.0

As notas da versão listam alterações que podem impedir a inicialização de um nó. Confira-as antes de atualizar:

- `nat_traversal = true` e `qlog_dir` em `[network.zakura]` agora causam uma falha na inicialização. Defina `nat_traversal` como false ou remova-o.
- `tracing.endpoint_addr` foi removido. Defina `tracing.filter` antes da inicialização.
- Durações em semanas, meses ou anos são rejeitadas. Especifique-as em dias ou unidades menores.
- Arrays TOML usados como seções de configuração, como `rpc = []`, são rejeitados.
- Os destinos de log mudam de `iroh` para `zakura_quic`; atualize os filtros de tracing.
- Bancos de dados podados deixam de manter índices de endereços transparentes e de gastadores. As consultas de saldo de endereço, UTXO e histórico passam então a retornar um erro explícito de indisponibilidade. A atualização do banco de dados é feita no local, e binários mais antigos não conseguem abrir o estado atualizado.

Fonte: [Notas de lançamento do Zakura v1.7.0](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---
## Zakura Common: Criptografia mais rápida para carteiras

Em agosto de 2026, a equipe Zakura lançou o Zakura Common, um conjunto de forks acelerados das bibliotecas de criptografia das quais as carteiras e os nós Zcash dependem. Zakura adotou a nova pilha na versão 1.3.0, e a Vizor Wallet está entre as primeiras carteiras a integrá-la.

![Pagamento privado de Zcash: verificação de zk-SNARK de 4 a 8 vezes mais rápida, construção de transações reduzida de mais de 3 segundos para menos de 200 ms, geração de provas mais de 14 vezes mais rápida em dispositivos móveis, cálculo de hash 21 vezes mais rápido, descriptografia por tentativa 1,5 vez mais rápida e bibliotecas de código aberto que não exigem atualização do protocolo](/content-images/zakuracommonspeedups.webp)

De acordo com os próprios benchmarks de Zakura:

| Operação | Aumento de velocidade |
|--|--|
| Prode geração em dispositivos móveis | mais de 14× (desktop: mais de 5×) |
| Hashing Sinsemilla | mais de 21× |
| verificação de zk-SNARK | 4–8× |
| Descriptografia de teste | mais de 1.5× |

Para os usuários, a mudança mais visível é o tempo de espera. Antes, uma carteira levava mais de três segundos para criar uma transação privada. Com o Zakura Common, isso pode levar menos de 200 ms em muitos casos. Esse é o tempo que seu dispositivo gasta preparando a transação, não o tempo de que a rede precisa para confirmá-la.


---

## Como Zakura se relaciona com outros nós Zcash

A comparação abaixo segue a descrição dos nós feita pelo próprio projeto Zakura.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| Linguagem | C++ (fork do Bitcoin) | Rust | Rust (fork do Zebra) |
| Status | Descontinuado | Ativo | Ativo (v1.0.0 jul. 2026; v1.8.8 nov. 2026) |
| Velocidade de sincronização | Baselinha de base | Referência | Quase 5× mais rápido (dado do projeto) |
| Poda de blocos | Não | Não | Sim |
| Inicialização de etapa única Snap | Não | Não | Sim (menos de 2 min) |
| P2P experimental | Não | Não | Sim (opcional) |

---

## Primeiros passos

As opções de download, os snapshots e a documentação de configuração estão disponíveis em:

- **Guia de download e configuração:** [zakura.com/download](https://zakura.com/download/)
- **Snapshots da cadeia:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **Código-fonte:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **Notas de versão:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### Fornecer serviço a carteiras leves

Zakura não é um servidor de carteiras leves. Ele não implementa `CompactTxStreamer`, o protocolo gRPC usado por carteiras leves como Zodl (anteriormente Zashi), então uma carteira não pode se conectar diretamente a `zakurad`. Para fornecer serviço a carteiras leves, execute um destes componentes à frente dele:

- [Zaino](/zcash-tech/zaino) (preferencial)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer), o indexador e servidor de carteiras leves de Zcash Labs, que lê a cadeia de um nó Zakura, seja incorporado ao próprio processo, seja remoto por JSON-RPC

O gRPC do próprio indexador de Zakura (`indexer_listen_addr` na seção `[rpc]`, desativado por padrão) é uma interface separada: fluxos de blocos, mempool e ponta da cadeia para software confiável que você executa, não o protocolo de carteiras leves. Texto não criptografado só é permitido em loopback, e qualquer outro endereço exige TLS mútuo ([referência de configuração](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### Antes de executá-lo

Alguns pontos das notas de versão 1.8 que podem pegar os operadores de surpresa:

- **As versões expiram.** Cada versão de Zakura tem uma altura de fim de suporte, e um nó da Mainnet que a esteja executando para nesse bloco. As versões 1.8.x são "Com suporte na Mainnet até o bloco 3,643,309, por volta de December 3, 2026", com avisos de atualização cerca de três dias antes ([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). Verifique a versão mais recente antes dessa data e não fixe uma versão antiga em scripts ou modelos de implantação sem um plano para atualizá-la.
- **Requisito de CPU x86-64 desde 1.8.0.** Os binários da versão e as imagens de Docker usam instruções BMI2/ADX, o que exige Intel Broadwell da Intel, AMD Zen ou mais recente. Em uma CPU mais antiga, `zakurad` fecha ao iniciar, com um erro que identifica as extensões ausentes. Compile a partir do código-fonte com `--features portable` para executar nessas máquinas ([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **Configurações geradas antigas e P2P nativo.** `zakurad generate` costumava gravar `peer_memory_budget_bytes = 8589934592` (8 GiB). Desde a versão 1.8.3, esse valor permite cerca de metade do número de conexões P2P nativas, e 4 GiB ou menos não permitem iniciar um nó que execute P2P nativo. Aumente `[network.zakura] peer_memory_budget_bytes` para pelo menos 15 GiB ou exclua a linha para usar o novo padrão de 15 GiB ([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **As ferramentas de estado foram movidas para `zakurad`.** Desde a versão 1.8.3, os binários autônomos `zakura-prune-state` e `zakura-rollback-state` não são mais distribuídos, inclusive em Docker. Use `zakurad prune-state` e `zakurad rollback-state`. Eles aceitam os mesmos argumentos, mas carregam `zakura.toml`, então passe `--cache-dir` para indicar um diretório de estado específico.

---
## Páginas relacionadas

- [Nó completo do Zebra](Zebra_Full_Node.md) — o nó completo upstream Zcash do qual foi derivado por fork
- [Indexador Zaino](Zaino.md) — um indexador baseado em Rust que lê dados da cadeia de um validador Zebra
- [Nós completos](/zcash-tech/full-nodes) — visão geral das opções de nó completo Zcash
- [Nós de carteira leve](Lightwallet_Nodes.md) — alternativas de cliente leve

## Recursos

- [Apresentando Zakura — anúncio](https://zakura.com/announcements/introducing-zakura/)
- [Zakura no GitHub](https://github.com/zakura-core/zakura)
- [Site da Zakura](https://zakura.com/)
- [Zakura no X/Twitter](https://x.com/ZakuraZcash)
- [Projeto Tachyon](https://electriccoin.co/blog/)
- [Anúncio do Zakura Common](https://zakura.com/announcements/zakura-common/)