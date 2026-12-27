# Zcash Atualizações da rede

Zcash evolui por meio de atualizações da rede: mudanças coordenadas nas regras com as quais todos os nós concordam, cada uma ativada em uma altura de bloco definida. A maioria das atualizações abaixo tem uma página própria que explica, em linguagem simples, o que mudou e por quê. Você está começando agora no Zcash? Leia na ordem, de Sprout a NU8.

Para ver a história visual de como a privacidade do Zcash evoluiu ao longo dessas atualizações, confira [A evolução da privacidade](https://zechub.wiki/zcash-evolution). Esta página é o índice. Aquela é a linha do tempo.

<div className="hidden md:block">

| Atualização | Ativação (UTC) | Bloco | ID do branch | O que mudou |
|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | 28 de outubro de 2016 | gênese | 00000000 | O lançamento: a primeira pool blindada e as primeiras transações privadas do zk-SNARK |
| [Overwinter](../zcash-tech/overwinter) | 26 de junho de 2018 | 347,500 | 5ba81b19 | Proteção contra repetição, versionamento de transações e expiração, possibilitando atualizações seguras |
| [Sapling](../zcash-tech/sapling) | 29 de outubro de 2018 | 419,200 | 76b809bb | Transações blindadas eficientes, rápidas o suficiente para celulares e carteiras de hardware |
| [Blossom](../zcash-tech/blossom) | 11 de dezembro de 2019 | 653,600 | 2bb40e60 | Blocos mais rápidos, de cerca de 75 segundos, e maior capacidade de processamento |
| [Heartwood](../zcash-tech/heartwood) | 16 de julho de 2020 | 903,000 | f5b9230b | Recompensas de mineração blindadas e clientes mais leves (FlyClient) |
| [Canopy](../zcash-tech/canopy) | 18 de novembro de 2020 | 1,046,400 | e9ff75a6 | O Fundo de Desenvolvimento, o primeiro halving e o encerramento gradual da pool Sprout |
| [NU5](../zcash-tech/nu5) | 31 de maio de 2022 | 1,687,104 | c2d6d0b4 | A pool Orchard no Halo 2 (sem configuração confiável), endereços unificados e transações v5 |
| [NU6](../zcash-tech/nu6) | 23 de novembro de 2024 | 2,726,400 | c8e71055 | O cofre de bloqueio diferido do fundo de desenvolvimento e uma nova divisão do financiamento de desenvolvimento |
| [NU6.1](../zcash-tech/nu6-1) | 24 de novembro de 2025 | 3,146,400 | 4dec4df0 | Governança da comunidade e dos detentores de moedas sobre esse financiamento |
| [NU6.2](../zcash-tech/nu6-2) | 3 de junho de 2026 | 3,364,600 | 5437f330 | Uma correção emergencial que corrigiu o circuito Orchard |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | 28 de julho de 2026 | 3,428,143 | 37a5165b | A pool Ironwood e uma catraca pública que permite a qualquer pessoa auditar a oferta |
| [NU7](../zcash-tech/nu7) | 6 de novembro de 2026 | 3,543,405 | 77190ad9 | Blocos de 25 segundos (ZIP 218), reciclagem de taxas NSM (ZIP 235+237), aposentadoria de Sprout (ZIP 2003) |
| [NU8](../zcash-tech/nu8) | 17 de dezembro de 2026 | 3,685,000 | 42e13092 | Endereços transparentes pós-quânticos com assinaturas Bonsai (ZIP 273+274), sem novos depósitos em Sapling (ZIP 219), transações v7 (ZIP 248) |

</div>

<div className="md:hidden">

| Atualização | Ativação (UTC) |
|---|---|
| [Sprout](../zcash-tech/sprout)<br />O lançamento: a primeira pool blindada e as primeiras transações privadas do zk-SNARK | 28 de outubro de 2016<br />Bloco gênese |
| [Overwinter](../zcash-tech/overwinter)<br />Proteção contra repetição, versionamento de transações e expiração, possibilitando atualizações seguras | 26 de junho de 2018<br />Bloco 347,500 |
| [Sapling](../zcash-tech/sapling)<br />Transações blindadas eficientes, rápidas o suficiente para celulares e carteiras de hardware | 29 de outubro de 2018<br />Bloco 419,200 |
| [Blossom](../zcash-tech/blossom)<br />Blocos mais rápidos, de cerca de 75 segundos, e maior capacidade de processamento | 11 de dezembro de 2019<br />Bloco 653,600 |
| [Heartwood](../zcash-tech/heartwood)<br />Recompensas de mineração blindadas e clientes mais leves (FlyClient) | 16 de julho de 2020<br />Bloco 903,000 |
| [Canopy](../zcash-tech/canopy)<br />O Fundo de Desenvolvimento, o primeiro halving e o encerramento gradual da pool Sprout | 18 de novembro de 2020<br />Bloco 1,046,400 |
| [NU5](../zcash-tech/nu5)<br />A pool Orchard no Halo 2 (sem configuração confiável), endereços unificados e transações v5 | 31 de maio de 2022<br />Bloco 1,687,104 |
| [NU6](../zcash-tech/nu6)<br />O cofre de bloqueio diferido do fundo de desenvolvimento e uma nova divisão do financiamento de desenvolvimento | 23 de novembro de 2024<br />Bloco 2,726,400 |
| [NU6.1](../zcash-tech/nu6-1)<br />Governança da comunidade e dos detentores de moedas sobre esse financiamento | 24 de novembro de 2025<br />Bloco 3,146,400 |
| [NU6.2](../zcash-tech/nu6-2)<br />Uma correção emergencial que corrigiu o circuito Orchard | 3 de junho de 2026<br />Bloco 3,364,600 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood)<br />A pool Ironwood e uma catraca pública que permite a qualquer pessoa auditar a oferta | 28 de julho de 2026<br />Bloco 3,428,143 |
| [NU7](../zcash-tech/nu7)<br />Blocos de 25 segundos (ZIP 218), reciclagem de taxas NSM (ZIP 235+237), aposentadoria de Sprout (ZIP 2003) | 6 de novembro de 2026<br />Bloco 3,543,405 |
| [NU8](../zcash-tech/nu8)<br />Endereços transparentes pós-quânticos com assinaturas Bonsai (ZIP 273+274), sem novos depósitos em Sapling (ZIP 219), transações v7 (ZIP 248) | 17 de dezembro de 2026<br />Bloco 3,685,000 |

</div>

As datas são exibidas em UTC. Alguns painéis mostram a hora local, que corresponde ao mesmo bloco e ao mesmo instante. O marco fixo para cada atualização é a altura do bloco de ativação, não a data do calendário.

### Status de NU8

NU8 foi ativada na Mainnet na altura **3,685,000** ([ZIP 280](https://zips.z.cash/zip-0280), ainda em rascunho) em **17 de dezembro de 2026** (03:33 UTC; à noite de 16 de dezembro nos fusos horários dos EUA). Ela entrou em operação na Testnet pública antes, na altura **4,726,000**. As versões de nós sem suporte à Mainnet de NU8 deixaram de ser lançadas antes da altura de ativação; consulte a página [NU8](../zcash-tech/nu8) para saber o que muda e o que atualizar. ID do branch de consenso: `0x42E13092`.

## Como funciona uma atualização da rede

- **Altura de ativação.** Cada atualização é ativada em uma altura de bloco específica, para que todos os nós mudem as regras no mesmo bloco. A data do calendário é apenas uma estimativa de quando esse bloco será alcançado.
- **ID do branch.** Cada atualização tem um ID de branch de consenso contra o qual as transações são assinadas, então uma transação feita para uma atualização não é válida em outra ([ZIP 200](https://zips.z.cash/zip-0200)).
- **Operadores de nós precisam atualizar.** Um nó que não for atualizado antes da ativação continua seguindo as regras antigas e sai da rede. Consulte [Nós integrais](/zcash-tech/full-nodes).
- **A maioria dos usuários só precisa atualizar a carteira.** Os aplicativos de carteira lidam com as novas regras de transação. Seus fundos e endereços continuam iguais.
## NU7

NU7 foi ativada na Mainnet no bloco **3,543,405** em 6 de novembro de 2026 ([ZIP 259](https://zips.z.cash/zip-0259)). Seu ID do branch de consenso é `0x77190ad9`. Para acompanhar a chain após a ativação, um nó precisa da versão Zebra 7.0.0 ou posterior, ou da versão Zakura 1.7.0 ou posterior.

O que NU7 implementa (ZIP 259):

- **Blocos de 25 segundos** ([ZIP 218](https://zips.z.cash/zip-0218)): um bloco a cada 25 segundos, em vez de 75, com um terço da recompensa por bloco. A emissão diária permanece praticamente igual.
- **Remoção de taxas e Mecanismo de Sustentabilidade da Rede** ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)): 60% das taxas de transação de cada bloco saem de circulação e são contabilizadas em um saldo que volta a ser emitido por meio das recompensas de bloco a partir do bloco 8,939,664.
- **Fim das transações da versão 4** ([ZIP 2003](https://zips.z.cash/zip-2003)). Os blocos também deixam de aceitar Sprout JoinSplits (ZIP 218).
- **Fluxos de financiamento** ([ZIP 214](https://zips.z.cash/zip-0214) revisão 3, [ZIP 2008](https://zips.z.cash/zip-2008)): os dois fluxos de financiamento de desenvolvimento são estendidos até depois do terceiro halving de NU7, e um novo destinatário é adicionado ao fluxo Zcash Community Grants.
- Limites de ações blindadas por bloco e uma janela mais ampla para calcular a média da dificuldade (17 para 102 blocos).

NU7 não inclui [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets): ZIP 259 não lista ZIP 226 nem ZIP 227. Para ver os números por trás do novo cronograma de blocos, consulte [Zcash Política monetária](/start-here/zcash-monetary-policy).
## NU8

NU8 foi ativada na Mainnet no bloco **3,685,000** em 17 de dezembro de 2026 ([ZIP 280](https://zips.z.cash/zip-0280)). Seu ID do branch de consenso é `0x42E13092`. Ela entrou em operação na Testnet pública antes, na altura **4,726,000** (11 de dezembro de 2026).

O que NU8 implementa (ZIP 280):

- **Bonsai endereços transparentes** ([ZIP 273](https://zips.z.cash/zip-0273), [ZIP 274](https://zips.z.cash/zip-0274)): moedas transparentes enviadas para o novo tipo de endereço são gastas com assinaturas baseadas em hash, que não são quebradas por ataques quânticos conhecidos. Endereços transparentes antigos continuam funcionando como hoje.
- **Nenhum novo valor entra em Sapling** ([ZIP 219](https://zips.z.cash/zip-0219)): o pool passa a permitir apenas saídas. As moedas Sapling existentes continuam podendo ser gastas.
- **Formato extensível de transação v7** ([ZIP 248](https://zips.z.cash/zip-0248)) com taxas explícitas ([ZIP 2002](https://zips.z.cash/zip-2002)); os formatos v5 e v6 continuam válidos.
- **Financiamento** ([ZIP 1018](https://zips.z.cash/zip-1018)): o fluxo de Zcash Community Grants passa para uma conta bloqueada para um futuro fundo de desenvolvimento e defesa jurídica.

Veja [NU8, explicado de forma simples](/zcash-tech/nu8) para conferir o passo a passo completo.
Veja a linha do tempo [da evolução da privacidade](https://zechub.wiki/zcash-evolution) e [ZIP 259](https://zips.z.cash/zip-0259) para conferir todos os detalhes. Linha do tempo do fórum: [NU7 Linha do tempo](https://forum.zcashcommunity.com/t/nu7-timeline/57655).

## Páginas relacionadas

- [Zcash Propostas de melhoria](/guides/zcash-improvement-proposals): os ZIPs que definem cada atualização
- [Zcash Política monetária](/start-here/zcash-monetary-policy): cronograma de blocos, emissão e as mudanças de NU7
- [Nós integrais](/zcash-tech/full-nodes): execute um nó e mantenha-o atualizado
- [Zcash Governança](/zcash-community/zcash-governance): como as atualizações são propostas e decididas
