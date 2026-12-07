# Zero to Zero Knowledge: CryptoNote Protocolo

**Série:** [Do Zero ao Conhecimento Zero](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote é um protocolo de dinheiro digital privado. Ele oculta quem enviou um pagamento, quem o recebeu e, em versões posteriores, quanto foi enviado. É o projeto por trás de Monero e de várias outras moedas focadas em privacidade, e segue um caminho diferente de Zcash para garantir a privacidade. Esta página aborda suas principais ideias e como elas se comparam.

## Contexto

O whitepaper de CryptoNote foi publicado em 2013 sob o pseudônimo "Nicolas van Saberhagen". Bytecoin foi a primeira criptomoeda lançada com base no protocolo. Monero (XMR) é o projeto mais conhecido construído sobre ele; Aeon e outros também o utilizaram.

## O que CryptoNote oferece

| Recurso | O que faz |
|---|---|
| Transações impossíveis de rastrear e vincular | Assinaturas em anel ocultam o remetente; endereços furtivos de uso único ocultam o destinatário |
| Prova de trabalho igualitária | Um algoritmo de mineração com uso intensivo de memória, destinado a manter CPUs e GPUs competitivas com ASICs |
| Emissão dinâmica | A recompensa por bloco diminui suavemente, em vez de cair pela metade em etapas |

## Ocultação do remetente: assinaturas em anel

Uma assinatura em anel prova que uma transação foi assinada por um dos membros de um grupo de chaves, sem revelar qual deles. Quando você gasta, sua saída real é misturada a várias saídas falsas obtidas da blockchain. Um observador vê o anel inteiro, mas não consegue saber qual membro é o real.

Dois detalhes são importantes:

- **Imagens de chave.** Cada saída gasta gera uma imagem de chave única. A rede rejeita uma imagem de chave repetida, o que impede o gasto duplo sem identificar quem gastou.
- **Tamanho do anel.** O número de saídas falsas é um parâmetro do protocolo. Um anel maior oferece um conjunto maior de possíveis remetentes, mas aumenta o tamanho de cada transação. Monero usa um anel fixo de 16 membros: a saída real e 15 saídas falsas.

## Ocultação do valor: Ring CT

O protocolo original ocultava o remetente, mas deixava os valores visíveis, então as saídas falsas precisavam ter o mesmo valor. As Transações Confidenciais em Anel (Ring CT) eliminaram essa lacuna:

- Os valores são substituídos por **compromissos de Pedersen**. Um compromisso oculta o valor, mas pode ser somado e comparado, permitindo que a rede verifique se as entradas são iguais às saídas.
- Uma **prova de intervalo** mostra que cada valor comprometido está dentro de um intervalo válido, para que ninguém possa criar valor comprometendo-se com um número negativo. Monero usa provas de intervalo Bulletproofs+ para isso.
- **Endereços furtivos** dão ao destinatário um novo endereço de uso único para cada pagamento, de modo que as saídas não possam ser vinculadas a um endereço público.

## Prova de trabalho igualitária

O algoritmo de mineração original de CryptoNote, CryptoNight, exige muita memória: ele preenche um grande bloco de memória temporária com dados pseudoaleatórios, realiza muitas operações de leitura e gravação nele e, em seguida, calcula o hash do resultado. O objetivo era reduzir a vantagem do hardware ASIC especializado. Na prática, surgiram ASICs para CryptoNight, e Monero desde então migrou para um algoritmo diferente, RandomX (2019).

## Emissão dinâmica

O Bitcoin reduz pela metade a recompensa por bloco em intervalos fixos. Em vez disso, CryptoNote reduz a recompensa gradualmente, produzindo uma curva de emissão contínua, em vez de etapas. Mais tarde, Monero adicionou uma **emissão residual**, uma pequena recompensa constante por bloco que continua indefinidamente para que os mineradores sejam sempre remunerados. Zcash segue um cronograma diferente: um limite de oferta fixo de 21 milhões de ZEC, com reduções pela metade.

## Para onde Monero está indo: FCMP++

As assinaturas em anel têm uma limitação conhecida: o conjunto de ocultação é apenas o anel, e depende de como as saídas falsas são escolhidas. O roteiro de Monero lista **FCMP++** (Provas de pertencimento à cadeia completa Provas) como trabalho em andamento. Isso substituiria as assinaturas em anel por uma prova de conhecimento zero de que uma saída gasta é uma entre todas as saídas da cadeia, aproximando o projeto de Monero do modelo de pool protegido que Zcash já utiliza. Acompanhe o [Roteiro do Monero](https://www.getmonero.org/resources/roadmap/) para saber o status; há redes de teste, mas isso não faz parte do protocolo descrito acima até ser ativado na mainnet.

## Comparação com Zcash

| | CryptoNote (Monero) | Pools protegidos de Zcash |
|---|---|---|
| Privacidade do remetente | Assinatura em anel sobre um conjunto de saídas falsas | Prova de conhecimento zero; sem saídas falsas |
| Tamanho do conjunto de ocultação | Um anel de tamanho fixo (16), escolhido por transação | Todas as notas no pool protegido |
| Valores | Ocultos com compromissos de Pedersen e provas de intervalo | Ocultos dentro da nota protegida |
| Base criptográfica | Assinaturas em anel, compromissos | zk-SNARKs (Orchard usa Halo 2, sem configuração confiável) |
| A privacidade é | Padrão em todas as transações | Opcional: existem transações transparentes e protegidas |

A principal diferença está no conjunto de ocultação. Em um projeto baseado em anéis, a privacidade depende de como as saídas falsas são escolhidas e do tamanho do anel. Em um projeto de conhecimento zero, um gasto protegido é indistinguível entre todas as notas do pool. As desvantagens, por outro lado, são que zk-SNARKs envolvem uma pilha criptográfica mais nova e complexa, e que os usuários de Zcash precisam optar por usar endereços protegidos.

## Para saber mais

- [De Zero a Conhecimento Zero](/zero-to-zero-knowledge/zero-to-zero-knowledge): a série completa
- [Pools protegidos](/using-zcash/shielded-pools): como funcionam os pools de Zcash
- [Especificações técnicas do Monero](https://docs.getmonero.org/technical-specs/): o lado Monero desta comparação

*Baseado com base no tópico de Zero to Zero Knowledge por ZecHub no X: https://x.com/ZecHub/status/1636473585781948416*