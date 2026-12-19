<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Política Monetária

## Quais são as características econômicas de Zcash?

Zcash tem uma oferta máxima fixa de 21 milhões de ZEC. Novas moedas entram em circulação apenas como recompensas de bloco, e a recompensa cai pela metade em um cronograma fixo até que a oferta se esgote. A inflação cai a cada halving, da mesma forma que no Bitcoin. Os halvings acontecem aproximadamente a cada quatro anos: os que ocorreram até agora foram em 2020 e 2024, e o próximo é esperado para 2028.

Um [bloco](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) é um lote de transações adicionado à chain por um minerador, que recebe a recompensa de bloco mais uma parte das taxas de transação.

## O que mudou com NU7

| | Antes de NU7 | Desde NU7 |
|--|--|--|
| Tempo entre blocos | 75 segundos | 25 segundos |
| Blocos por dia | 1.152 | 3.456 |
| Recompensa por bloco | 1,5625 ZEC | 0,52083333 ZEC |
| Novos ZEC por dia | cerca de 1.800 | cerca de 1.800 |
| Taxas de transação | Todas pagas ao minerador | 40% ao minerador, 60% removidas da circulação |

Os blocos chegam três vezes mais frequentemente, então cada um paga um terço da recompensa antiga. Os halvings ainda acontecem aproximadamente a cada quatro anos de tempo real, porque o número de blocos entre eles foi triplicado para 5.040.000 ([ZIP 218](https://zips.z.cash/zip-0218)). O arredondamento para baixo torna o total ligeiramente menor do que antes: o limite efetivo fica cerca de 0,68 ZEC abaixo de 21 milhões.

### Taxas e o Mecanismo de Sustentabilidade da Rede

[ZIP 235](https://zips.z.cash/zip-0235) remove 60% das taxas de cada bloco da circulação. O Mecanismo de Sustentabilidade da Rede ([ZIP 237](https://zips.z.cash/zip-0237)) mantém um saldo acumulado do valor removido e adiciona uma pequena fração dele a cada recompensa de bloco assim que a reemissão começar. Esse início está definido para bem mais à frente, no bloco 8.939.664, então não afeta a emissão hoje. O objetivo é manter a emissão de longo prazo atrelada ao cronograma de halvings, em vez de deixar as taxas removidas desaparecerem.

## Para onde vai a recompensa de bloco

| Participação | Destinatário |
|--|--|
| 80% | Mineradores |
| 8% | Zcash Community Grants (ZCG) |
| 12% | Fundo Controlado pelos Detentores de Moedas |

Os dois fluxos de financiamento funcionam até o terceiro halving ([ZIP 214](https://zips.z.cash/zip-0214), [ZIP 1016](https://zips.z.cash/zip-1016)). Antes de novembro de 2024, o fundo de desenvolvimento original levava 20% sob [ZIP 1014](https://zips.z.cash/zip-1014), dividido entre três organizações. Veja [Zcash Fundo de Desenvolvimento](/start-here/development-fund) para saber como o fundo é usado.

## Recursos

[ZIP 259: Atualização da Rede 7](https://zips.z.cash/zip-0259)

[ZIP 218: espaçamento alvo de blocos de 25 segundos](https://zips.z.cash/zip-0218)

[ZIP 237: Mecanismo de Sustentabilidade da Rede](https://zips.z.cash/zip-0237)

[Quais são as características econômicas de Zcash?](https://z.cash/support/faq/)
