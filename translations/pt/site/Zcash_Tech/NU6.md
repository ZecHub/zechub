<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU6

NU6 entrou em operação na mainnet de Zcash no bloco 2,726,400 (23 de novembro de 2024 UTC).

> **Registro histórico.** Esta página descreve NU6 como era quando foi ativado em 23 de novembro de 2024. Atualizações posteriores da rede podem ter alterado essas regras. Para ver o estado atual, consulte [Atualizações da Rede](/start-here/network-upgrades).

NU6 é uma Zcash [atualização da rede](../start-here/network-upgrades), implantada por [ZIP 253](https://zips.z.cash/zip-0253), que foi ativada na mainnet em novembro de 2024, no bloco 2,726,400. É uma atualização monetária e de [financiamento do desenvolvimento](../start-here/development-fund): manteve uma parte do subsídio do bloco destinada ao desenvolvimento após o halving de novembro de 2024, criou uma reserva no protocolo para uso futuro decidido pela comunidade e tornou mais rigorosa a contabilização de novos ZEC. NU6 recebeu o endosso tanto de Electric Coin Company quanto de Zcash Foundation.

## Em resumo

| | |
|---|---|
| **Ativação** | Bloco 2,726,400 da mainnet, 23 de novembro de 2024 (UTC) |
| **Implantado por** | [ZIP 253](https://zips.z.cash/zip-0253) |
| **ID do ramo de consenso** | c8e71055 |
| **Financiamento do desenvolvimento** | 20% do subsídio do bloco, dividido entre 8% para Zcash Community Grants e 12% para a Deferred Dev Fund Lockbox ([ZIP 1015](https://zips.z.cash/zip-1015), [ZIP 2001](https://zips.z.cash/zip-2001)) |
| **Contabilização da oferta** | Coinbase deve fechar exatamente, para que nenhum ZEC possa ser destruído por reivindicação de um valor menor ([ZIP 236](https://zips.z.cash/zip-0236)) |
| **Endossado por** | Electric Coin Company e Zcash Foundation |
| **Substituído por** | O modelo NU6.1 (ZIP 1016), em 24 de novembro de 2025 |

## Por que isso importa

O [Fundo de Desenvolvimento](../zcash-tech/canopy) de Zcash estava programado para terminar por volta do halving de novembro de 2024, o segundo de sua história. NU6 manteve esse financiamento, mas, em vez de entregar todas as moedas a destinatários fixos, reservou uma parte dentro do protocolo para que a comunidade pudesse decidir mais tarde o que fazer com ela. Também fechou uma lacuna discreta na contabilidade, de modo que agora é possível prever exatamente a quantidade total de ZEC que existirá.

## Analogia visual

Pense em NU6 como uma família que paga um valor fixo aos seus construtores e sabe que o pagamento está programado para terminar. Em vez de interromper o pagamento, NU6 divide esse valor: uma parte continua indo para o comitê de subsídios da comunidade, e outra vai para um cofre da família, para o qual ainda não foi anunciada nenhuma combinação. O cofre mantém o dinheiro reservado até que a família chegue mais tarde a um acordo sobre as regras para abri-lo — esse acordo é NU6.1.
## O que NU6 mudou

NU6 continuou a enviar 20% do subsídio por bloco para o financiamento do desenvolvimento após o halving de novembro de 2024, uma regra definida em [ZIP 1015](https://zips.z.cash/zip-1015). Dividiu esses 20% de duas formas.

1. 8% do subsídio por bloco vai para Zcash Community Grants (ZCG), que financia o trabalho realizado pela comunidade e em benefício dela.
2. 12% vai para uma nova caixa de bloqueio no protocolo, reservada para uso futuro decidido pela comunidade.

O restante do subsídio por bloco, mais as taxas de transação, vai para os mineradores que protegem a rede. NU6 também atualizou as regras existentes sobre fluxos de financiamento e fundos de desenvolvimento (ZIP 207 e ZIP 214) para se adequarem a essa nova estrutura.

![Divisão do fundo de desenvolvimento da NU6: 20% do subsídio do bloco vai para o desenvolvimento, sendo 8% para o Zcash Community Grants e 12% para o cofre do Fundo de Desenvolvimento Adiado](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## A caixa de bloqueio diferida

A parcela de 12% é a nova ideia em NU6. Em vez de ser paga a um endereço destinatário, esse valor é depositado diretamente em um pool dentro do protocolo chamado Caixa de Bloqueio do Fundo de Desenvolvimento Diferido, definido em [ZIP 2001](https://zips.z.cash/zip-2001).

1. A caixa de bloqueio é um novo tipo de fluxo de financiamento (DEFERRED_POOL), no qual o valor da recompensa por bloco vai para o próprio protocolo, não para uma pessoa ou organização.
2. A rede o registra como seu próprio saldo de pool de valor da cadeia, da mesma forma que registra os saldos dos pools protegidos.
3. NU6 criou a caixa de bloqueio de propósito, mas deixou em aberto a questão difícil: quem controla esses fundos e como eles são liberados?

Essa questão foi respondida posteriormente por [NU6.1](../zcash-tech/nu6-1), que definiu a governança: manteve o fluxo de 8% do subsídio por bloco para Zcash Community Grants e direcionou um fluxo de 12% para um fundo controlado pelos detentores de moedas e abastecido pela caixa de bloqueio.

## Equilibrando as contas

NU6 também fechou uma lacuna contábil na forma como novos ZEC são criados, definida em [ZIP 236](https://zips.z.cash/zip-0236). As transações Coinbase são transações especiais que pagam a cada bloco o novo ZEC e as taxas.

1. Antes de NU6, uma transação coinbase só precisava não reivindicar mais do que lhe era devido. Um minerador podia reivindicar menos do que o subsídio total, queimando silenciosamente esse ZEC.
2. Depois de NU6, uma transação coinbase precisa fechar exatamente as contas: o valor total das saídas deve ser igual ao subsídio do minerador mais as taxas, nem mais nem menos.
3. Como os mineradores não podem mais reivindicar menos do que o devido e queimar acidentalmente ZEC, agora é possível prever exatamente a quantidade total de ZEC que existirá.

![Equilíbrio da coinbase antes e depois da NU6: antes, a coinbase podia reivindicar menos e queimar ZEC, então a oferta não era exatamente previsível. Depois, a coinbase precisa estar exatamente balanceada, então a emissão é exatamente previsível.](/content-images/nu6-coinbase-balance-0fa2394799.webp)
## Como o financiamento evoluiu

NU6 é um capítulo de uma história mais longa sobre como Zcash se financia.

1. Canopy (2020) encerrou a recompensa original dos fundadores e criou o [fundo de desenvolvimento](../start-here/development-fund).
2. NU6 (novembro de 2024) reestruturou esse financiamento após o segundo halving e criou o Cofre do Fundo de Desenvolvimento Diferido, reservando uma parte da emissão para subsídios futuros decididos pela comunidade.
3. NU6.1 (2025) respondeu à questão que NU6 deixou em aberto — quem controla os fundos reservados —, mantendo 8% do subsídio de bloco destinados a Zcash Community Grants e direcionando 12% para um fundo controlado pelos detentores de moedas, capitalizado pelo cofre.

![Como o financiamento do Zcash evoluiu: Canopy criou o fundo de desenvolvimento, NU6 criou o cofre e NU6.1 definiu as regras sobre quem o controla](/content-images/nu6-funding-timeline-2427db58c0.webp)

## Erros comuns

- **Pensar que NU6 alterou a política monetária.** O cronograma de emissão e o momento dos halvings não foram alterados; NU6 mudou quem recebe uma parcela do subsídio, não a quantidade de novos ZEC emitidos.
- **Confundir o cofre com uma carteira de fundação.** O Cofre do Fundo de Desenvolvimento Diferido é um pool de valor na cadeia, acompanhado pelo consenso, não um endereço do qual qualquer pessoa possa gastar.
- **Supor que NU6.1 e NU6 são a mesma atualização.** NU6 criou a reserva; NU6.1 decidiu quem a controla — 8% para ZCG e 12% para um fundo controlado pelos detentores de moedas.
- **Acreditar que a regra de saldo exato (ZIP 236) altera as moedas dos usuários.** Ela restringe as transações coinbase — os pagamentos de emissão por bloco —, não os saldos existentes nem as transações comuns.
- **Interpretar a parcela de 20% para desenvolvimento como algo novo.** O financiamento de 20% para desenvolvimento existe desde Canopy; NU6 o manteve após o halving e o dividiu em 8% ZCG / 12% para o cofre.


## Como está o financiamento hoje

A divisão de NU6 foi substituída pelo modelo [NU6.1](/zcash-tech/nu6-1) ([ZIP 1016](https://zips.z.cash/zip-1016)): 8% do subsídio de bloco para Zcash Community Grants e 12% para um fundo controlado pelos detentores de moedas, capitalizado pelo cofre. De acordo com a página NU6.1, essas regras permanecem em vigor até o terceiro halving de Zcash.

O modelo ainda está em debate. Em outubro de 2026, uma proposta preliminar ZIP sugeriu redirecionar o fluxo de 8% Zcash Community Grants para o Mecanismo de Sustentabilidade da Rede (ZIP 237). Em 27 de outubro de 2026, a proposta estava em discussão e nenhuma decisão havia sido tomada ([Unchained](https://unchainedcrypto.com/zcash-developers-split-over-where-grants-programs-8-block-share-should-go/)).

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Subsídio de bloco | Os novos ZEC criados a cada bloco minerado |
| Transação Coinbase | A transação especial que distribui o subsídio e as taxas de um bloco |
| Cofre do Fundo de Desenvolvimento Diferido | Uma reserva no protocolo que retém uma parte da emissão para uso futuro decidido pela comunidade |
| Zcash Community Grants (ZCG) | Um comitê que financia trabalho feito pela comunidade Zcash e para ela |
| Identificador de ramo de consenso | O identificador que os nós usam para determinar quais regras de atualização um bloco segue |
| Atualização de rede (NU) | Uma alteração coordenada nas regras de consenso de Zcash, ativada em uma altura de bloco definida |
## Perguntas comuns

<FaqItem q="Does NU6 change my ZEC or my privacy?">

Não. NU6 trata de como o desenvolvimento é financiado e de como a emissão é contabilizada, não das suas transações ou da sua privacidade. Seus fundos e suas transações protegidas não são afetados.

</FaqItem>

<FaqItem q="Where does the funding come from?">

Do subsídio por bloco vem a nova ZEC emitida à medida que os blocos são minerados. Uma parcela de 20% é destinada ao desenvolvimento, em vez de ser toda paga aos mineradores.

</FaqItem>

<FaqItem q="What is the lockbox for?">

Ele reserva uma parcela da emissão dentro do protocolo para que a comunidade possa decidir depois como usá-la. NU6 reservou essa parcela, e NU6.1 definiu as regras sobre quem a controla.

</FaqItem>

<FaqItem q="Does the exact-balance rule change my coins?">

Não. Ele apenas exige que a transação coinbase de cada bloco pague exatamente o que é devido. Isso afeta a contabilização da nova emissão, não os saldos existentes.

</FaqItem>

<FaqItem q="What technically defines NU6?">

NU6 é implantado por ZIP 253, que define sua ativação na mainnet no bloco 2,726,400 e seu ID de ramificação de consenso. As próprias mudanças de consenso vêm de ZIP 236, ZIP 1015 e ZIP 2001, com ZIP 207 e ZIP 214 atualizados para se adequarem.

</FaqItem>

<FaqItem q="How is NU6 different from NU6.1?">

NU6 reestruturou o financiamento e criou o cofre. NU6.1 decidiu quem controla os fundos do cofre e como a parcela reservada é dividida.

</FaqItem>

## Teste sua compreensão

**NU6 criou o Cofre do Fundo de Desenvolvimento Diferido, mas não definiu quem o controla. Por que uma atualização criaria uma reserva e deixaria deliberadamente sua governança para depois?**

A criação da reserva garantiu que uma parcela da emissão fosse reservada dentro do protocolo, em vez de ser paga a destinatários fixos. Decidir quem controla esses fundos e como eles são liberados é uma questão de governança mais difícil. NU6 deixou essa questão em aberto deliberadamente, e NU6.1 a respondeu: 8% do subsídio por bloco continua indo para Zcash Community Grants, e 12% vai para um fundo controlado pelos detentores de moedas, financiado inicialmente pelo cofre.

## Recursos

- [ZIP 253: Implantação da Atualização de Rede NU6](https://zips.z.cash/zip-0253)
- [ZIP 236: Os blocos devem estar exatamente equilibrados](https://zips.z.cash/zip-0236)
- [ZIP 1015: Alocação do Subsídio por Bloco para Financiamento Não Direto do Desenvolvimento](https://zips.z.cash/zip-1015)
- [ZIP 2001: Fluxos de financiamento do Lockbox](https://zips.z.cash/zip-2001)
- [Atualização da Rede 6 (NU6)](https://z.cash/upgrade/nu6/)

## Veja também

- [Atualizações da Rede Zcash](../start-here/network-upgrades)
- [Fundo de Desenvolvimento](../start-here/development-fund)
- [Política Monetária do Zcash](../start-here/zcash-monetary-policy)
- [NU6.1](../zcash-tech/nu6-1)
- [NU6.2](../zcash-tech/nu6-2)
- [O que são ZEC e Zcash](../start-here/what-is-zec-and-zcash)

## Páginas relacionadas

| Página | Por que está relacionada |
|---|---|
| [Canopy](./Canopy.md) | criou o fundo de desenvolvimento que NU6 reestruturou |
| [NU6.1](./NU6_1.md) | decidiu quem controla os fundos do cofre |
| [NU6.2](./NU6_2.md) | a atualização de reparo emergencial Orchard na mesma série |
| [Fundo de Desenvolvimento](../start-here/development-fund) | o histórico de financiamento por trás da parcela de 20% |

---

Série: [Índice de atualizações da rede](../start-here/network-upgrades) · Anterior: [NU5](../zcash-tech/nu5) · Próxima: [NU6.1](../zcash-tech/nu6-1)