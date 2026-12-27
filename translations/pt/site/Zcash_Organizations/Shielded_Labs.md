# Shielded Labs

**Shielded Labs** é uma organização independente, financiada por doações e sediada na Suíça, que acrescenta capacidade de engenharia e pesquisa a Zcash. Sua missão declarada é construir dinheiro privado imparável que promova a liberdade humana e a soberania individual, com foco na sustentabilidade, segurança e escalabilidade da rede.

<OrgLinks items='[{"label": "Website", "href": "https://shieldedlabs.net/"}, {"label": "Projects", "href": "https://shieldedlabs.net/projects/"}, {"label": "Team", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## Em resumo

| | |
|---|---|
| **Baseda em** | Suíça, fundada como associação suíça |
| **Financiamento** | Doações de detentores e apoiadores de Zcash |
| **Fundo de Desenvolvimento** | Opera de forma independente do Fundo de Desenvolvimento e das recompensas de bloco |
| **Relação com outras entidades** | Não faz parte de Electric Coin Company, de Zcash Foundation nem de Zcash Community Grants |
| **Foco** | Pesquisa e engenharia de protocolo, em vez de produtos para consumidores |

## Projetos

| Projeto | O que é |
|---|---|
| [Mecanismo de Sustentabilidade da Rede](https://shieldedlabs.net/nsm/) | Alterações propostas para apoiar a sustentabilidade de longo prazo do limite de emissão de 21 milhões de ZEC de Zcash, incluindo queimas voluntárias, uma curva de emissão mais suave e queima de taxas, descritas nas ZIPs 233, 234 e 235 |
| [Ligação cruzada](https://shieldedlabs.net/crosslink-faq/) | Uma atualização de consenso híbrido proposta que adiciona finalidade por prova de participação à produção de blocos por prova de trabalho de Zcash. Veja [Protocolo Crosslink](/zcash-tech/crosslink-protocol) |
| [Taxas Dinâmicas](https://shieldedlabs.net/fees/) | Trabalho sobre taxas de transação orientadas pelo mercado, com base em transações comparáveis |
| [Zero](https://shieldedlabs.net/zero/) | Um conjunto de softwares de infraestrutura de código aberto de Zcash para exchanges, pools de mineração, provedores de carteiras e outras organizações |
| [Ironwood](https://shieldedlabs.net/ironwood/) | A atualização da rede e o novo pool protegido que restauraram a solidez verificável da oferta em circulação após a vulnerabilidade de Orchard |
| [Época](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | Pesquisa e engenharia voltadas à criptografia pós-quântica de alta garantia para Zcash |

Shielded Labs também oferece suporte a operadores de nós com infraestrutura de longa duração e suporte de nível empresarial.

## Epoch

Epoch foi anunciado em 1 October 2026. Seu objetivo é oferecer criptografia de alta garantia, pronta para produção, que permaneça segura à medida que as capacidades dos atacantes mudam, incluindo computadores quânticos, ataques assistidos por IA e adversários estatais. Usa verificação formal para demonstrar que as implementações correspondem ao projeto criptográfico.

É liderado por três criptógrafos:

- **Ulrich Haböck**, criptógrafo-chefe. Anteriormente, foi criptógrafo na StarkWare e criptógrafo aplicado na Polygon Labs (Polygon Zero).
- **Luke Edwards**, engenheiro de criptografia. Anteriormente, integrou a equipe de engenharia de criptografia da Aztec a partir de 2022, mais recentemente como líder técnico.
- **Suyash Bagad**, engenheiro de criptografia. Anteriormente, trabalhou na Aztec, onde atuou na biblioteca de criptografia Barretenberg e na família PLONK de sistemas de prova.

A Fase 1 é de pesquisa e projeto: analisar a pesquisa existente, avaliar as construções candidatas em relação aos requisitos de segurança e desempenho de Zcash e redigir uma proposta concreta de projeto pós-quântico, em coordenação com [Projeto Tachyon](/zcash-tech/project-tachyon) e outras iniciativas. A meta é uma implementação pronta para produção até o fim de 2027, que possa servir de base para uma futura atualização da rede. Shielded Labs afirma que ela deve oferecer pelo menos 128 bits de segurança, depender de pressupostos mínimos e bem compreendidos e ser verificada formalmente.

## Ironwood

Em 2026, Shielded Labs, pesquisador de segurança, Taylor Hornby, descobriu uma vulnerabilidade crítica de falsificação no pool protegido Orchard. Ela foi corrigida por meio de uma atualização emergencial da rede liderada por ZODL.

[Ironwood](/zcash-tech/ironwood) então restaurou a confiança independente na oferta em circulação. Ele cria um novo pool protegido que usa o circuito Orchard corrigido e sela o pool Orchard original, de modo que os fundos só possam sair dele por meio do mecanismo existente de controle de entrada e saída de Zcash. Proeto Tachyon, Valar Group e ZODL ajudaram a definir a arquitetura, escreveram as regras de consenso e realizaram a verificação formal. Zcash Foundation implementou Ironwood em Zebra. Shielded Labs participou da descoberta e correção da vulnerabilidade, do projeto e da revisão da solução e da preparação do ecossistema para a ativação.

## Informações de governança

Shielded Labs publica um [página de governança](https://shieldedlabs.net/governance/) que acompanha consultas sobre protocolos, participação em ZCAP, financiamento direcionado por detentores de moedas e as carteiras que oferecem suporte à votação.

Zcash não usa governança automática on-chain para alterações de protocolo. As consultas e contribuições da comunidade são sinais consultivos que alimentam um processo de consenso aproximado, e a página de Shielded Labs tem o objetivo de facilitar o acompanhamento e a verificação desses sinais. Veja [Votação de detentores de moedas protegidas](/zcash-tech/shielded-coinholder-voting) e [Visão geral do financiamento e da governança](/zcash-community/zcash-governance).

## Financiamento

Shielded Labs é financiado por doações. Duas doações foram divulgadas publicamente:

- Em 20 January 2026, Tyler e Cameron Winklevoss doaram 3,221 ZEC, cerca de USD 1.2 million na época, para apoiar o Mecanismo de Sustentabilidade da Rede, Crosslink e as Taxas Dinâmicas. Foi a segunda doação deles; a primeira, em 2023, ajudou a formar a equipe Crosslink ([O Bloco](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)).
- Em 6 February 2026, Vitalik Buterin fez uma segunda doação a Crosslink, para ajudar a levá-lo do protótipo a uma testnet persistente e incentivada e, depois, à prontidão para produção.

## Como trabalha com outras entidades

Shielded Labs define suas próprias prioridades, segue o processo de ZIP e afirma trabalhar em estreita colaboração com ZODL e Zcash Foundation.

## Páginas relacionadas

- [Protocolo Crosslink](/zcash-tech/crosslink-protocol): o projeto de finalidade por prova de participação em que Shielded Labs está trabalhando
- [Ironwood](/zcash-tech/ironwood): a atualização que restaurou a oferta em circulação
- [Projeto Tachyon](/zcash-tech/project-tachyon): a iniciativa de escalabilidade com a qual Epoch coordena seu trabalho
- [ZODL](/zcash-organizations/zodl) e [Fundação Zcash](/zcash-organizations/zcash-foundation): organizações com as quais Shielded Labs trabalha
- [Obscura Labs](/zcash-organizations/obscura-labs): uma organização independente na Nigéria cujo anúncio agradece a Shielded Labs pelo apoio

## Fontes

- [Shielded Labs: projetos](https://shieldedlabs.net/projects/), [Época](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) e [Ironwood](https://shieldedlabs.net/ironwood/)
- [Shielded Labs: Uma organização independente, não americana](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855), Fórum da Comunidade Zcash
- [Gêmeos Winklevoss doam US$ 1,2 milhão em ZEC para apoiar o desenvolvimento independente do Zcash](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492), The Block