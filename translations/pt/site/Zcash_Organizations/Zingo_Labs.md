# Zingo Labs

**Zingo Labs** é uma equipe de código aberto que desenvolve software Zcash para carteiras e infraestrutura. Ela cria a carteira **Zingo** para dispositivos móveis e desktop, a biblioteca de carteiras **Zingolib** e **Zaino**, um indexador que atende carteiras e exploradores de blocos a partir de um nó Zebra.

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## Visão geral

| | |
|---|---|
| **Produtos** | carteira Zingo (dispositivos móveis e desktop), Zingolib, Zaino, zingo-cli |
| **Outros projetos** | Trabalho na pilha Z3, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **Financiamento** | Zcash Community Grants e outros financiamentos do ecossistema |
| **Trabalha com** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Carteira Zingo

Zingo é uma carteira Zcash para Android, iOS e desktop. Ela é desenvolvida com Zingolib e conta com um catálogo de endereços, notas protegidas e vários idiomas. Os downloads estão disponíveis em [zingolabs.org](https://zingolabs.org/).

- **Ironwood.** Zingo lançou o suporte a Ironwood quando a atualização da rede foi ativada em 28 July 2026. Os fundos que você envia vão para Ironwood, e o troco fica em Orchard. O lançamento para iOS foi atrasado pela análise da Apple. Zingo afirmou que essa versão ainda não incluía a privacidade de mixnet Nym.
- **Zingo 3.0 (31 October).** O aplicativo para dispositivos móveis adicionou suporte a NU7 e uma aba Swap com cotações, depósitos, acompanhamento em tempo real e histórico, vinculada ao Explorador SwapKit. As telas principais também foram reformuladas.

Para saber como ela se compara a outras carteiras, consulte [lista de carteiras](/wallets). Sempre baixe o aplicativo do site oficial ou das páginas oficiais da loja e leia as notas da versão antes de atualizá-lo.

## Zingolib e zingo-cli

**Zingolib** é a biblioteca Rust por trás de Zingo. Ela disponibiliza funções de carteira para outros aplicativos, e **zingo-cli** é uma carteira leve de linha de comando que se comunica com um indexador como Zaino. Consulte [Tutorial do Zingolib e do Zaino](/guides/zingolib-and-zaino-tutorial).

## Zaino

**Zaino** é um indexador Rust para a blockchain Zcash. Ele lê dados da cadeia de um validador [Zebra](/zcash-tech/zebra-full-node) e atende carteiras, exploradores e outros clientes, incluindo a cadeia finalizada e a mempool. Faz parte de [Pilha Z3](/zcash-tech/z3-stack) e é o caminho de substituição de lightwalletd, já que zcashd chegou ao fim do suporte em 18 July 2026. Consulte [Zaino](/zcash-tech/zaino).

Zaino recebeu financiamento por meio de Zcash Community Grants. Uma concessão de manutenção de um ano, proposta em May 2026, foi adiada em June 2026 até que Zaino esteja pronto para uso em produção. Consulte as notas de versão do projeto para verificar seu estado atual.

## Outros projetos

| Projeto Pro | O que é |
|---|---|
| Z3 | O esforço para substituir zcashd por Zebra, Zaino e Zallet. A equipe Zingo afirma que dedica a maior parte do seu tempo de desenvolvimento Rust a esse trabalho |
| ZeWIF | Um formato de intercâmbio de carteiras, desenvolvido com a Blockchain Commons |
| ZExCavator | Um projeto de recuperação de arquivos antigos de carteira, iniciado por James Katz com a comunidade Zcash Brasil. O trabalho está em andamento. Para recuperação, consulte [Recuperando fundos](/using-zcash/recovering-funds) |
| Chasqui | Um projeto que compila e refina estatísticas de Zcash |
| zcash-local-net | Ferramentas para iniciar e gerenciar nós Zcash, indexadores e clientes leves para testes de integração |

## Hackfest em Roma

Um prêmio Zcash Community Grants aprovado em February 2026 financiou um hackfest Zingo Labs de duas semanas em Roma, em May. De acordo com a publicação de acompanhamento, os participantes integraram a mixnet Nym ao Zingolib, permitindo que carteiras baseadas em Zingolib enviem transações à rede por meio de Nym, e participaram do Zcash Dev Summit, ZKProof e Eurocrypt.

## Páginas relacionadas

- [Zaino](/zcash-tech/zaino): o indexador em detalhes
- [Pilha Z3](/zcash-tech/z3-stack): Zebra, Zaino e Zallet
- [Fundação Zcash](/zcash-organizations/zcash-foundation): mantém Zebra e trabalha com Zingo Labs em Zaino
- [Subsídios da Comunidade Zcash](/zcash-organizations/zcash-community-grants): financia projetos Zingo Labs
- [Recuperação de fundos](/using-zcash/recovering-funds): ferramentas para carteiras antigas

## Fontes

- [Ironwood no Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833), Zcash Fórum da Comunidade, 28 July 2026
- [Lançamento do Zingo 3.0.0](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs: Zcash por qualquer pessoa, para todos](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), Zcash Fórum da Comunidade
- [Hackfest da Zingo Labs, Proposta de Subsídio](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) e [Zaino Desacorrentado](https://forum.zcashcommunity.com/t/zaino-unchained/55849), Zcash Fórum da Comunidade