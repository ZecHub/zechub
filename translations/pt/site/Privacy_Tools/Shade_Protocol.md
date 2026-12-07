[![Editar página](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocol era um ecossistema DeFi que preservava a privacidade, construído na Secret Network. Oferecia um token de governança e tesouraria, uma stablecoin focada em privacidade, empréstimos e swaps, com saldos e transações mantidos criptografados.

> **Status: encerrando as atividades.** Em junho de 2026, a equipe Shade anunciou que o protocolo entraria em modo de manutenção: ShadeX, a emissão de SILK, os bonds, as análises e o staking de SHD estão sendo descontinuados, e a equipe está focada na Feather, um produto de empréstimo separado ([O caminho para o Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)). Os detentores de SHD podiam queimar seus tokens para se registrar para uma futura alocação de Feather, sem garantia de valor; esse prazo foi antecipado posteriormente e já se encerrou ([CryptoSlate, 21 de agosto de 2026](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)). Separadamente, a SCRT Labs disse que encerraria seu próprio desenvolvimento da Secret L1 em 1 de setembro de 2026. Esta página é mantida como registro do que Shade foi. Não a use como guia para uma ferramenta de privacidade ativa.

## O que Shade era

Shade funcionava na Secret Network, uma camada 1 baseada em Cosmos com **contratos inteligentes criptografados**. As entradas, saídas e o estado dos contratos são criptografados, de modo que os dados permanecem fora do registro público. Os desenvolvedores podiam criar aplicativos com dados criptografados na Secret e, por meio de mensagens entre cadeias, em outras blockchains.

![Diagrama da Secret Network](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

Também usava dois componentes padrão de Cosmos:

- **SDK de Cosmos**, uma estrutura modular para criar blockchains interoperáveis.
- **Core de Tendermint**, que fornece consenso tolerante a falhas bizantinas (BFT) com finalização rápida.

![Diagrama do Cosmos SDK e do Tendermint Core](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

Juntos, eles permitiam que Shade oferecesse transações criptografadas, gerenciamento privado de ativos e divulgação seletiva, mantendo-se parte do ecossistema mais amplo de Cosmos.

## Os dois tokens

| Token | Função |
| --- | --- |
| **Shade (SHD)** | Token de tesouraria, governança e compartilhamento de receitas. Usado para staking, propostas de governança, provisão de liquidez e bonds. |
| **Silk (SILK)** | Uma stablecoin focada em privacidade. Em vez de acompanhar uma única moeda, era atrelada a uma cesta ponderada (USD, CAD, EUR, JPY, além de ouro e Bitcoin) para evitar a dependência de uma única paridade. |

Ambos usavam **chaves de visualização**, de modo que os saldos ficavam ocultos, a menos que o proprietário optasse por compartilhá-los.

![Tokens Shade e Silk - Parte 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Tokens Shade e Silk - Parte 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## O que oferecia

- **Privacidade.** Entradas, saídas e estado criptografados mantinham os saldos e o histórico de transações fora do registro público.
- **Valor estável.** Silk pretendia manter seu valor sem depender do dólar americano, usando a Cesta de Moedas Silk. A equipe argumentava que o ouro e o Bitcoin mantinham melhor seu valor do que as moedas tradicionais.
- **Governança descentralizada.** Os detentores de tokens podiam propor mudanças e votar na direção do protocolo.
- **Interoperabilidade.** Por fazer parte do ecossistema Cosmos, Shade podia interagir com outras cadeias mantendo a confidencialidade dessas transferências.

![Diagrama de interoperabilidade](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## Por que aparece aqui

Shade é um projeto separado de Zcash. Ele está listado junto a outras ferramentas de privacidade porque aplicava ideias semelhantes — estado criptografado e divulgação seletiva — ao DeFi. Se você procura maneiras privadas de fazer swaps ou guardar valor hoje, verifique o estado atual de qualquer projeto antes de usá-lo e prefira ferramentas que você possa verificar.

## Links

- [Site do Shade Protocol](https://shadeprotocol.io/)
- [O Caminho para Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [O que é o Shade Protocol? (Medium)](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Perfil da Messari](https://messari.io/project/shade/profile)