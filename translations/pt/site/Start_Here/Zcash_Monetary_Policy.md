<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Política monetária

## Em resumo

- A oferta é limitada a **21 milhões de ZEC**, o mesmo limite do Bitcoin.
- A recompensa por bloco é reduzida pela metade aproximadamente a cada quatro anos. As reduções pela metade até agora ocorreram em 2020 e 2024, e a próxima é esperada em 2028.
- **Atualização de Rede 7 (NU7)** alterou o cronograma no bloco 3,543,405: agora os blocos são gerados a cada **25 segundos**, em vez de 75, e cada um paga um terço da recompensa anterior. A quantidade emitida por dia permanece aproximadamente a mesma.
- Desde NU7, **60% das taxas de transação** são retiradas de circulação, em vez de serem pagas aos mineradores. Elas não são destruídas para sempre: o protocolo foi projetado para reemiti-las por meio de recompensas por bloco posteriores.
- **20% de cada recompensa por bloco** financia o desenvolvimento do ecossistema, e os outros 80% vão para os mineradores.

---

## Qual é a economia de Zcash?

Zcash tem uma oferta máxima fixa de 21 milhões de ZEC. Novas moedas entram em circulação apenas como recompensas por bloco, e a recompensa é reduzida pela metade seguindo um cronograma fixo até que a oferta se esgote. A inflação diminui a cada redução pela metade, assim como no Bitcoin.

Um [bloco](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) é um conjunto de transações adicionado à cadeia por um minerador, que recebe a recompensa por bloco mais uma parte das taxas de transação.

## O que mudou com NU7

| | Antes de NU7 | Desde NU7 |
|--|--|--|
| Intervalo entre blocos | 75 segundos | 25 segundos |
| Blocos por dia | 1,152 | 3,456 |
| Recompensa por bloco | 1.5625 ZEC | 0.52083333 ZEC |
| Novos ZEC por dia | cerca de 1,800 | cerca de 1,800 |
| Taxas de transação | Todas pagas ao minerador | 40% para o minerador, 60% retiradas de circulação |

Os blocos são gerados três vezes mais frequentemente, então cada um paga um terço da recompensa antiga. As reduções pela metade ainda acontecem aproximadamente a cada quatro anos de tempo real, porque o número de blocos entre elas foi triplicado para 5,040,000 ([ZIP 218](https://zips.z.cash/zip-0218)). O arredondamento para baixo faz com que o total seja ligeiramente menor do que antes: o limite efetivo acaba ficando cerca de 0.68 ZEC abaixo de 21 milhões.

### Taxas e o Mecanismo de Sustentabilidade da Rede

[ZIP 235](https://zips.z.cash/zip-0235) retira de circulação 60% das taxas de cada bloco. O Mecanismo de Sustentabilidade da Rede ([ZIP 237](https://zips.z.cash/zip-0237)) mantém um saldo acumulado do valor retirado e adiciona uma pequena fração dele a cada recompensa por bloco quando a reemissão começar. Esse início está definido para um futuro distante, no bloco 8,939,664, então não afeta a emissão atual. O objetivo é manter a emissão de longo prazo vinculada ao cronograma de reduções pela metade, em vez de deixar que as taxas retiradas desapareçam.

## Para onde vai a recompensa por bloco

| Parcela | Destinatário |
|--|--|
| 80% | Mineradores |
| 8% | Zcash Community Grants (ZCG) |
| 12% | Fundo controlado pelos detentores de moedas |

Os dois fluxos de financiamento continuam até a terceira redução pela metade ([ZIP 214](https://zips.z.cash/zip-0214), [ZIP 1016](https://zips.z.cash/zip-1016)). Antes de novembro de 2024, o fundo de desenvolvimento original recebia 20% sob [ZIP 1014](https://zips.z.cash/zip-1014), divididos entre três organizações. Consulte [Fundo de Desenvolvimento do Zcash](/start-here/development-fund) para saber como o fundo é usado.

## Recursos

[ZIP 259: Atualização da Rede 7](https://zips.z.cash/zip-0259)

[ZIP 218: intervalo-alvo de 25 segundos entre blocos](https://zips.z.cash/zip-0218)

[ZIP 237: Mecanismo de Sustentabilidade da Rede](https://zips.z.cash/zip-0237)

[Quais são os aspectos econômicos do Zcash?](https://z.cash/support/faq/)