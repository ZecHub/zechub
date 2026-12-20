<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# NU7

NU7 foi ativada na Zcash Mainnet no bloco 3,543,405 em 6 de novembro de 2026 (02:34 UTC; noite de 5 de novembro nos fusos horários dos EUA) e está ativa desde então.

> **Registro histórico.** Esta página descreve NU7 como era quando foi ativada em 6 de novembro de 2026. Atualizações posteriores da rede podem ter alterado essas regras. Para ver o estado atual, consulte [Atualizações da rede](/start-here/network-upgrades).

NU7 é uma Zcash [atualização da rede](../start-here/network-upgrades), implantada por [ZIP 259](https://zips.z.cash/zip-0259). Ela reduziu o intervalo entre blocos de 75 segundos para 25 segundos, limitou a quantidade de ações blindadas por bloco, começou a retirar de circulação 60% das taxas de transação para que possam ser reemitidas a mineradores no futuro e tornou inválidas as transações da versão 4, aposentando o antigo pool Sprout. Ela não introduziu um novo formato de transação. Seu ID de branch de consenso é `0x77190ad9`.

## Resumo

| | |
|---|---|
| **Ativação** | Bloco 3,543,405 da Mainnet, 6 de novembro de 2026, 02:34 UTC. Testnet: bloco 4,465,026, 4 de outubro de 2026 |
| **Implantada por** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **ID de branch de consenso** | 77190ad9 |
| **Principais mudanças** | Blocos de 25 segundos ([ZIP 218](https://zips.z.cash/zip-0218)), limites de ações blindadas, o Mecanismo de Sustentabilidade da Rede ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transações da versão 4 proibidas ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Subsídio por bloco** | 0.52083333 ZEC por bloco, abaixo de 1.5625. Ainda são emitidos cerca de 1,800 ZEC por dia |
| **Taxas** | 60% das taxas de cada bloco saem de circulação e são reemitidas a mineradores a partir do bloco 8,939,664 (previsão: por volta de fevereiro de 2031) |
| **Sprout** | Não pode ser gasto, pois somente transações da versão 4 podem gastá-lo |
| **Software** | Zebra 7.0.0 ou posterior. Não há versão zcashd com suporte a NU7 |

## Por que isso importa

Antes de NU7, você esperava em média 75 segundos pela primeira confirmação, o que é demorado no caixa de uma loja, em um depósito em uma corretora ou em uma conversão cross-chain. NU7 reduziu esse tempo para cerca de 25 segundos sem emitir mais ZEC: a recompensa por bloco foi reduzida a um terço, então a emissão diária permaneceu igual. Também é a primeira atualização a adicionar um mecanismo destinado a pagar pela segurança da rede depois que as recompensas por bloco diminuírem.

Você está começando a aprender sobre Zcash? Comece por [O que é ZEC e Zcash](../start-here/what-is-zec-and-zcash) e [Pools blindados](../using-zcash/shielded-pools) e depois volte para cá.

## Analogia visual

Imagine a chain como uma linha de trem. Antes de NU7, um trem partia a cada 75 segundos e podia transportar tantos passageiros quanto coubessem em 2 MB. NU7 faz um trem partir a cada 25 segundos, paga a cada maquinista um terço da tarifa antiga para que o total diário continue igual e limita quantos dos passageiros mais pesados (ações blindadas) podem embarcar em cada trem, para que nenhum trem demore demais para ser verificado.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## O que NU7 mudou

### Intervalo-alvo de 25 segundos entre blocos (ZIP 218)

- O ajuste de dificuldade agora tem como alvo um bloco a cada **25 segundos**, em vez de 75, então os blocos chegam três vezes mais rápido.
- O subsídio por bloco foi dividido por três: **0.52083333 ZEC** no período de halving atual (antes era 1.5625 ZEC). A emissão diária continua em cerca de 1,800 ZEC (3,456 blocos por dia, em vez de 1,152).
- Os halvings continuam acontecendo a cada quatro anos. Como os blocos são mais rápidos, o próximo halving passou para o bloco **6,132,390**, com previsão para o fim de novembro de 2028, considerando o intervalo de 25 segundos (ZIP 259).
- A janela de cálculo da dificuldade aumentou de 17 para **102 blocos**, para que o ajuste ainda considere um período de tempo semelhante.
- O prazo de expiração padrão das transações aumentou de 40 para **120 blocos**, mantendo-o em cerca de 50 minutos.

### Limites de ações blindadas (ZIP 218)

Agora cada bloco tem um limite compartilhado e limites por pool:

| Limite | Por bloco |
|---|---|
| Todas as ações blindadas entre pools | 330 |
| Ações Orchard | 330 |
| Ações Ironwood | 330 |
| Entradas + saídas Sapling | 300 |
| Sprout JoinSplits | nenhuma permitida |

Antes de NU7, um bloco completo de 2 MB podia conter cerca de 617 ações Orchard ou Ironwood, ou cerca de 2,107 saídas Sapling, sem limites por pool. ZIP 218 define os novos limites para que, mesmo com três vezes mais blocos, o pior caso para os nós e para a sincronização de carteiras seja menor do que antes (por exemplo, a largura de banda máxima para sincronização blindada de light clients cai de cerca de 271 para 169 MB por dia), enquanto a capacidade de processamento do protocolo Orchard mais do que dobra (de cerca de 2.9 para 6.6 transações por segundo para transações com 2 ações).

### Mecanismo de Sustentabilidade da Rede (ZIP 235 + ZIP 237)

- **Retirada de taxas (ZIP 235):** 60% das taxas de transação de cada bloco são retiradas de circulação; os outros 40% vão para o minerador como antes. Ao contrário de uma queima, as ZEC retiradas são contabilizadas para que possam ser emitidas novamente mais tarde.
- **Reemissão (ZIP 237):** as ZEC retiradas são mantidas em um estado público de consenso chamado Saldo de Valor do NSM. Ele recebeu um valor inicial em NU7, composto por valores que os mineradores não reivindicaram no passado. A partir do bloco **8,939,664** (previsão: por volta de fevereiro de 2031), cada bloco emite uma parcela fixa desse saldo, além da emissão normal do cronograma de halving.
- O limite máximo de oferta não aumenta. Quando o saldo chega a zero, a emissão segue exatamente o cronograma de halving anterior.
- NU7 **não** implantou [ZIP 233](https://zips.z.cash/zip-0233) (retirada voluntária pelos usuários) nem [ZIP 234](https://zips.z.cash/zip-0234) (substituição dos halvings por uma curva suave). As consultas aos detentores de moedas escolheram o design que preserva o halving em ZIP 237.
- Os números (o valor inicial de 368.58 ZEC, a fração reemitida por bloco e por que isso começa no bloco 8,939,664) estão na página sobre o [Mecanismo de Sustentabilidade da Rede](./Network_Sustainability_Mechanism.md).

### Transações da versão 4 proibidas (ZIP 2003)

- A partir de NU7, todas as transações da versão 4 são inválidas: não apenas transferências Sprout, mas também transações somente transparentes e transações Sapling criadas no formato v4. As transações da versão 5 (NU5) e da versão 6 ([Ironwood](../zcash-tech/ironwood)) não foram alteradas.
- As transferências Sprout existem somente no formato v4, então não é mais possível gastar do pool [Sprout](../zcash-tech/sprout). Consulte [Recuperação de fundos](../using-zcash/recovering-funds).

### Outros itens

- Revisões nas regras do fundo de desenvolvimento para que os fluxos de financiamento funcionem com blocos de 25 segundos (Revisão 2 de [ZIP 207](https://zips.z.cash/zip-0207), Revisão 3 de [ZIP 214](https://zips.z.cash/zip-0214)) e atualização da lista de endereços dos fluxos de financiamento ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Os nós NU7 anunciam a versão de protocolo de rede **170190** na Mainnet e desconectam os peers antigos após a ativação.

## O que NU7 não fez

- **Nenhum formato de transação novo.** NU7 evitou deliberadamente outra migração de carteiras e parsers logo depois que Ironwood introduziu as transações v6.
- **Nenhuma mudança no limite máximo de oferta nem no ritmo de halving de quatro anos.**
- **Nenhuma mudança no prazo de maturação da coinbase.** As moedas mineradas ainda precisam de 100 blocos antes de poderem ser gastas (agora cerca de 42 minutos, em vez de cerca de 2 horas).
- **Nenhum pool blindado novo.** Ironwood (NU6.3) continua sendo o pool mais recente; Orchard permanece disponível apenas para gastos, como acontece desde Ironwood.

## O que cada grupo precisava fazer

- **Operadores de nós:** execute [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) ou posterior. Zebra 7 migra o banco de dados do formato v28 para v29 na primeira inicialização, e Zebra 6.x não consegue ler v29, então faça backup de `state/v28` antes de atualizar. `zcashd` não tem uma versão NU7 (a versão mais recente é a 6.20.0, de junho de 2026); o guia de migração da API de Zebra[zcashd API migration guide](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) mapeia cada RPC de `zcashd` para Zebra, [Zallet](../zcash-tech/zallet) ou seu substituto. Consulte [Nós integrais](../zcash-tech/full-nodes) e o guia [Hardened Zebra](../guides/hardened-zebrad).
- **Carteiras:** pare de criar transações v4, use o prazo de expiração padrão de 120 blocos, mantenha a profundidade de ancoragem de 3 blocos (agora cerca de 1,25 minutos) e respeite os limites de ações por bloco. Uma transação que, por si só, ultrapasse um limite nunca poderá ser minerada.
- **Usuários de carteiras de hardware:** o dispositivo de assinatura também precisa de suporte a NU7, não apenas o aplicativo de celular ou desktop. Keystone não conseguia assinar transações Zcash após a ativação até o firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 de novembro de 2026); consulte o guia [Keystone](../guides/keystone-zashi).
- **Corretoras e serviços de pagamento:** uma confirmação agora leva 25 segundos, então o mesmo número de confirmações cobre um terço do tempo. Verifique novamente o número de confirmações de depósito considerando o tempo e a segurança que você realmente deseja, em vez de manter o número antigo por hábito.
- **Mineradores e pools:** o software de mineração e os templates precisam usar o novo subsídio, a divisão das taxas e os limites de ações; blocos criados segundo as regras antigas são rejeitados.

## Erros comuns

- **"Meu nó antigo ainda está funcionando, então está tudo certo."** Apenas para NU7, ZIP 259 dispensou a regra habitual que faz o software anterior à atualização encerrar antes da ativação. Um Zebra 6.x ou um nó `zcashd` pode continuar conectado usando as regras antigas e se afastar silenciosamente da chain real. Confira se o seu nó informa uma altura acima de 3,543,405 e se corresponde a um explorador de blocos.
- **"Blocos mais rápidos significam que mais ZEC é emitido."** Não. O subsídio por bloco caiu para um terço, então a emissão diária não mudou.
- **"60% das taxas são queimadas para sempre."** Não. Elas são retiradas e depois reemitidas a mineradores pelo NSM; o limite máximo de oferta não muda.
- **"Somente usuários Sprout são afetados pela mudança do v4."** Qualquer carteira ou script que ainda produza transações v4, inclusive transações somente transparentes e transações Sapling, deixou de funcionar. As transações v4 pendentes se tornaram inválidas na ativação, e assiná-las novamente não pode torná-las válidas.
- **"As configurações baseadas em contagem de blocos continuam iguais."** Tudo que é medido em blocos (confirmações, expiração, tempos de bloqueio e timeouts) agora passa três vezes mais rápido em tempo real.

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Intervalo-alvo entre blocos | O tempo médio entre blocos que o ajuste de dificuldade busca: 25 segundos desde NU7 |
| Subsídio por bloco | Os novos ZEC criados em cada bloco, divididos entre o minerador e os fluxos do fundo de desenvolvimento |
| Ação blindada | Uma unidade de trabalho blindado em uma transação (uma ação Orchard ou Ironwood, ou uma entrada ou saída Sapling) |
| Mecanismo de Sustentabilidade da Rede (NSM) | As regras que retiram parte das taxas de circulação e as reemitem a mineradores no futuro |
| Saldo de Valor do NSM | O total acumulado público de ZEC retiradas de circulação e aguardando reemissão |
| Transação da versão 4 | O formato de transação de Sapling, invalidado por NU7; v5 e v6 continuam válidas |
| ID de branch de consenso | O número que identifica um conjunto de regras de consenso; as assinaturas o incluem, então uma transação assinada para regras antigas é inválida sob as novas |

## Perguntas frequentes

<FaqItem q="Quando NU7 foi ativada?">

Na Mainnet, no bloco 3,543,405, em 6 de novembro de 2026, às 02:34 UTC. A Testnet foi ativada antes, no bloco 4,465,026, em 4 de outubro de 2026.

</FaqItem>

<FaqItem q="A recompensa por bloco mudou?">

Por bloco, sim: 0.52083333 ZEC em vez de 1.5625 ZEC. Por dia, não: cerca de 1,800 ZEC de qualquer forma.

</FaqItem>

<FaqItem q="Meu Sprout ZEC foi perdido?">

Ele não pode mais ser movido, porque os gastos de Sprout precisam de transações v4, que agora são inválidas. Consulte [Recuperação de fundos](../using-zcash/recovering-funds) para saber o que isso significa na prática.

</FaqItem>

<FaqItem q="Preciso de uma carteira nova?">

Você precisa de uma versão de carteira compatível com NU7. A página [Carteiras](../using-zcash/wallets) de ZecHub mostra quais carteiras são compatíveis com NU7.

</FaqItem>

<FaqItem q="Quando começa a reemissão das taxas?">

No bloco 8,939,664 da Mainnet, com previsão para fevereiro de 2031, se os blocos mantiverem uma média de 25 segundos.

</FaqItem>

<FaqItem q="Por que NU7 não adotou um novo formato de transação?">

Para poupar carteiras e parsers de uma segunda migração logo após o formato v6 de Ironwood e porque a divisão das taxas é calculada por bloco, então não era necessário adicionar um novo campo à transação.

</FaqItem>

## Verifique sua compreensão

1. Por que a emissão diária de ZEC continua igual depois de NU7?
2. O que acontece com os 60% das taxas retirados de circulação?
3. Por que os fundos Sprout não podem ser gastos depois de NU7?
4. Por que um nó que nunca foi atualizado é especialmente arriscado nesta atualização?

**Respostas:** (1) o subsídio por bloco foi reduzido a um terço, enquanto os blocos passaram a ocorrer três vezes mais rápido; (2) eles vão para o Saldo de Valor do NSM e são reemitidos a mineradores a partir do bloco 8,939,664; (3) os gastos de Sprout existem somente no formato v4, que NU7 tornou inválido; (4) ZIP 259 dispensou o encerramento automático, então um nó antigo pode continuar funcionando na chain errada.

## Recursos

- [ZIP 259: Implantação da NU7 Atualização da Rede](https://zips.z.cash/zip-0259)
- [ZIP 218: Intervalo-alvo de 25 segundos entre blocos](https://zips.z.cash/zip-0218)
- [ZIP 235: Retirar 60% das taxas de transação de circulação](https://zips.z.cash/zip-0235)
- [ZIP 237: Mecanismo de Sustentabilidade da Rede: emissão que preserva o halving](https://zips.z.cash/zip-0237)
- [ZIP 2003: Proibir transações da versão 4](https://zips.z.cash/zip-2003)
- [Zebra Notas de versão 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Fórum da comunidade: NU7 cronograma](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Páginas relacionadas

| Página | Relação |
|---|---|
| [Ironwood](./Ironwood.md) | a atualização anterior da série, que introduziu as transações v6 |
| [O que os blocos de 25 segundos realmente mudam](../research/what-25-second-blocks-actually-change) | uma análise mais aprofundada do tempo reduzido entre blocos |
| [Mecanismo de Sustentabilidade da Rede](./Network_Sustainability_Mechanism.md) | como funcionam a retirada de taxas e a reemissão ativadas NU7, com os números |
| [Sprout](./Sprout.md) | o pool NU7 aposentado |
| [Recuperação de fundos](../using-zcash/recovering-funds) | o que o congelamento de Sprout significa para fundos antigos |
| [Transações](../using-zcash/transactions) | expiração e confirmações depois de NU7 |

---

---

Série: índice de [Atualizações da rede](../start-here/network-upgrades) · Anterior: [Ironwood](../zcash-tech/ironwood)
