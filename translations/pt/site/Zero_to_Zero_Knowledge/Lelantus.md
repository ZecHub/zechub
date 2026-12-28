# Zero to Zero Knowledge: Lelantus Protocolo

**Série:** [De Zero a Conhecimento Zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus é um protocolo de privacidade introduzido em 2019. Ele se baseia em Zerocoin e foi usado por Firo (anteriormente Zcoin) para transações privadas on-chain. Desde então, Firo descontinuou Lelantus V1.0 em favor de seu sucessor, Spark. Esta página explica as ideias por trás de Lelantus, por que Firo o substituiu e como ambos se comparam a Zcash.

## Status

| Protocolo | Status, segundo Firo |
|---|---|
| Lelantus V1.0 | Descontinuado. Não é mais possível cunhar novas moedas. O prazo para resgatar moedas que já eram de propriedade dos usuários antes de 18 de janeiro de 2024 encerrou no bloco 1,223,500, por volta de 20 de dezembro de 2025. |
| Spark | Ativo na mainnet desde 18 de janeiro de 2024. Hoje, é o protocolo de transações privadas de Firo. |

Detalhes e datas estão nos anúncios de Firo: [Spark está no ar](https://firo.org/2024/01/18/spark-is-live.html) e [Encerramento do período de resgate do Lelantus V1.0](https://firo.org/2025/11/28/lelantus-v1-closing.html).

## De onde vem

Zcash e Firo partiram de fundamentos diferentes. Zcash se baseia no protocolo **Zerocash** e em zk-SNARKs. Firo se baseia em **Zerocoin**, e seus protocolos de privacidade evoluíram em etapas:

1. **Zerocoin**: o projeto original; sua solidez foi posteriormente quebrada.
2. **Sigma**: removeu a configuração confiável, mas permitia apenas a cunhagem de denominações fixas.
3. **Lelantus**: removeu as denominações fixas.
4. **Spark**: sucessor de Lelantus, com seus próprios endereços e um projeto modular de provas.

## O problema com Sigma

Os usuários de Sigma só podiam cunhar moedas com denominações fixas. Isso dividia o conjunto de anonimato por denominação, tornando cada conjunto menor. Também abria espaço para análises temporais entre a cunhagem e o resgate posterior, além do problema do “troco contaminado”, em que o troco de um gasto pode ser associado à entrada.

## Como Lelantus melhorou a privacidade

Lelantus permite que os usuários cunhem moedas de qualquer valor em um único conjunto maior, o que:

- elimina os conjuntos de anonimato por denominação,
- reduz os ataques temporais entre a cunhagem e o resgate,
- elimina o problema do troco contaminado, pois resgates parciais mantêm o restante e os valores ocultos.

## Ideias principais

- **Compromissos de moedas.** Um compromisso de moeda é um compromisso com cegamento duplo para o número de série e o valor da moeda. Ele desempenha um papel semelhante ao de uma nota em Zcash. É publicado no livro-razão quando a moeda é criada.
- **Basecoin para zerocoin.** Os usuários alternam entre uma “basecoin” transparente e moedas privadas. Assim como em Zcash, as transações transparentes são uma escolha explícita.
- **Provas de um entre muitos.** Elas permitem que quem gasta prove que um dos compromissos em um conjunto grande é seu e recupere os valores necessários para verificar o saldo, sem revelar qual compromisso é e sem uma configuração confiável. Uma técnica relacionada aparece na pesquisa de Monero (veja [CryptoNote](/zero-to-zero-knowledge/cryptonote)).
- **Dandelion++.** Firo oculta o endereço IP do nó que transmite uma transação. Na fase stem, a transação vai para um peer aleatório; na fase fluff, passa a usar o gossip normal, tornando difícil rastrear a origem.

## Spark: o sucessor

Spark foi projetado para ocultar o remetente, o destinatário e o valor. Segundo Firo, ele usa um conjunto modular de provas de conhecimento zero, cada uma cobrindo uma propriedade específica, em vez de um único circuito complexo, e não exige uma configuração confiável. Spark tem seu próprio formato de endereço, separado dos endereços transparentes de Firo.

Em agosto de 2026, Firo divulgou uma vulnerabilidade que afeta gastos Spark com múltiplas entradas e publicou uma mitigação. Leia [Relatório da Firo](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html) para ver os detalhes e o status do acompanhamento, pois o problema ainda estava sendo resolvido quando a página foi publicada.

## Como se compara a Zcash

| | Firo (Lelantus, agora Spark) | Pools protegidos de Zcash |
|---|---|---|
| Fundamento | Linhagem Zerocoin | Linhagem Zerocash |
| Prodo sistema | Provas de um entre muitos e outras provas de conhecimento zero; sem configuração confiável | zk-SNARKs (Orchard usa Halo 2, sem configuração confiável) |
| Conjunto de ocultação | Grande conjunto de moedas | Todas as notas no pool protegido |
| Transações transparentes | Opcionais, escolhidas explicitamente | Opcionais, escolhidas explicitamente |

## Leitura adicional

- [Do Zero ao Conhecimento Zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): a série completa
- [Pools protegidos](/using-zcash/shielded-pools): como funcionam os pools de Zcash
- [Tecnologia Firo](https://firo.org/about/tech/): a descrição dos próprios protocolos de Firo