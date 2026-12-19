<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU7

NU7 foi ativado na rede principal Zcash no bloco 3,543,405 em 6 de novembro de 2026 (02:34 UTC; na noite de 5 de novembro nos fusos horários dos EUA) e está em funcionamento desde então.

> **Registro histórico.** Esta página descreve NU7 como era quando foi ativado em 6 de novembro de 2026. Atualizações posteriores da rede podem ter alterado essas regras. Para ver o estado atual, consulte [Atualizações da rede](/start-here/network-upgrades).

NU7 é uma Zcash [atualização da rede](../start-here/network-upgrades), implantada por [ZIP 259](https://zips.z.cash/zip-0259). Ela reduziu o intervalo entre blocos de 75 segundos para 25 segundos, limitou o número de ações protegidas que cabem em um bloco, começou a retirar 60% das taxas de transação de circulação para que possam ser reemitidas a mineradores futuros e tornou inválidas as transações de versão 4, aposentando o antigo pool Sprout. Ela não introduziu um novo formato de transação. Seu ID de ramo de consenso é `0x77190ad9`.

## Visão geral

| | |
|---|---|
| **Ativação** | Bloco 3,543,405 da rede principal, 6 de novembro de 2026, 02:34 UTC. Rede de testes: bloco 4,465,026, 4 de outubro de 2026 |
| **Implantada por** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **ID do ramo de consenso** | 77190ad9 |
| **Principais mudanças** | Blocos de 25 segundos ([ZIP 218](https://zips.z.cash/zip-0218)), limites de ações protegidas, o Mecanismo de Sustentabilidade da Rede ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transações de versão 4 proibidas ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Subsídio por bloco** | 0.52083333 ZEC por bloco, abaixo de 1.5625. Ainda são emitidos cerca de 1,800 ZEC por dia |
| **Taxas** | 60% das taxas de cada bloco saem de circulação e são reemitidas a mineradores a partir do bloco 8,939,664 (previsto para por volta de fevereiro de 2031) |
| **Sprout** | Impossível de gastar, pois somente transações de versão 4 podem gastá-lo |
| **Software** | Zebra 7.0.0 ou posterior. Não há versão de zcashd com suporte a NU7 |

## Por que isso importa

Antes de NU7, você esperava em média 75 segundos pela primeira confirmação, o que é lento para o caixa de uma loja, um depósito em uma exchange ou uma troca entre cadeias. NU7 reduziu esse tempo para cerca de 25 segundos sem emitir mais ZEC: a recompensa por bloco foi reduzida a um terço, então a emissão diária permaneceu igual. É também a primeira atualização a adicionar um mecanismo voltado a pagar pela segurança da rede depois que as recompensas de bloco diminuírem.

Está começando agora com Zcash? Comece com [O que são ZEC e Zcash](../start-here/what-is-zec-and-zcash) e [Pools protegidos](../using-zcash/shielded-pools), depois volte aqui.
## Analogia visual

Imagine a cadeia como uma linha de trem. Antes de NU7, saía um trem a cada 75 segundos, que podia levar tantos passageiros quantos coubessem em 2 MB. NU7 faz um trem sair a cada 25 segundos, paga a cada maquinista um terço da tarifa antiga para que o total diário seja o mesmo e limita quantos dos passageiros mais pesados (ações protegidas) podem embarcar em um trem, para que nenhum trem demore demais para ser verificado.

![NU7 em quatro painéis: os blocos são três vezes mais rápidos e a quantidade de novos ZEC por dia permanece igual; 60% das taxas vão para uma reserva pública para recompensas a partir de 2031; o pool Sprout legado de 2016 não pode mais ser gasto; 98,9% dos ZEC que votaram escolheram manter os halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## O que NU7 mudou

### Intervalo-alvo de 25 segundos entre blocos (ZIP 218)

- O ajuste de dificuldade agora tem como alvo um bloco a cada **25 segundos**, em vez de 75, então os blocos chegam com uma frequência três vezes maior.
- O subsídio do bloco foi dividido por três: **0.52083333 ZEC** por bloco no período atual de halving (era 1.5625 ZEC). A emissão diária permanece em cerca de 1,800 ZEC (3,456 blocos por dia em vez de 1,152).
- Os halvings ainda acontecem a cada quatro anos. Como os blocos são mais rápidos, o próximo halving passou para o bloco **6,132,390**, projetado para o final de novembro de 2028 com intervalos de 25 segundos (ZIP 259).
- A janela de média da dificuldade aumentou de 17 para **102 blocos**, então o ajuste ainda considera um período de duração semelhante.
- O prazo de expiração padrão das transações aumentou de 40 para **120 blocos**, mantendo-o em cerca de 50 minutos.

### Limites de ações protegidas (ZIP 218)

Cada bloco agora tem um orçamento compartilhado e limites por pool:

| Limite | Por bloco |
|---|---|
| Todas as ações protegidas entre pools | 330 |
| Ações Orchard | 330 |
| Ações Ironwood | 330 |
| Entradas + saídas Sapling | 300 |
| Sprout JoinSplits | nenhuma permitida |

Antes de NU7, um bloco completo de 2 MB podia conter cerca de 617 ações Orchard ou Ironwood, ou cerca de 2,107 saídas Sapling, sem limites por pool. ZIP 218 define os novos limites para que, mesmo com blocos três vezes mais frequentes, o pior caso para os nós e para a sincronização de carteiras seja inferior ao de antes (por exemplo, a largura de banda máxima de sincronização protegida de clientes leves cai de cerca de 271 para 169 MB por dia), enquanto o throughput do protocolo Orchard mais que dobra (de cerca de 2.9 para 6.6 transações por segundo para transações de 2 ações).

### Mecanismo de Sustentabilidade da Rede (ZIP 235 + ZIP 237)

- **Remoção de taxas (ZIP 235):** 60% das taxas de transação de cada bloco são retiradas de circulação; os outros 40% vão para o minerador, como antes. Ao contrário de uma queima, o ZEC removido é contabilizado para que possa ser emitido novamente mais tarde.
- **Reemissão (ZIP 237):** o ZEC removido é mantido em um estado público de consenso chamado Saldo de Valor do NSM. Ele foi inicializado em NU7 com valor que os mineradores deixaram sem reivindicar no passado. A partir do bloco **8,939,664** (projetado para fevereiro de 2031), cada bloco emite uma parcela fixa desse saldo além do cronograma normal de halving.
- O limite de oferta não aumenta. Quando o saldo chega a zero, a emissão segue exatamente o cronograma antigo de halving.
- NU7 **não** implementou [ZIP 233](https://zips.z.cash/zip-0233) (remoção voluntária pelos usuários) nem [ZIP 234](https://zips.z.cash/zip-0234) (substituição dos halvings por uma curva suave). Consultas aos detentores de moedas escolheram o design que preserva os halvings em ZIP 237.
- Os números (o valor inicial de 368.58 ZEC, a fração de reemissão por bloco e por que ela começa no bloco 8,939,664) estão na página [Mecanismo de Sustentabilidade da Rede](./Network_Sustainability_Mechanism.md).

### Transações da versão 4 desativadas (ZIP 2003)

- A partir de NU7, toda transação da versão 4 é inválida: não apenas transferências Sprout, mas também transações somente transparentes e transações Sapling criadas no formato v4. As transações da versão 5 (NU5) e da versão 6 ([Ironwood](../zcash-tech/ironwood)) não mudam.
- As transferências Sprout existem apenas no formato v4, então o pool [Sprout](../zcash-tech/sprout) não pode mais ser gasto. Consulte [Recuperação de fundos](../using-zcash/recovering-funds).

### Itens menores

- Revisões das regras do fundo de desenvolvimento para que os fluxos de financiamento funcionem com blocos de 25 segundos ([ZIP 207](https://zips.z.cash/zip-0207) Revisão 2, [ZIP 214](https://zips.z.cash/zip-0214) Revisão 3) e uma atualização da lista de endereços dos fluxos de financiamento ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Os nós NU7 anunciam a versão **170190** do protocolo de rede na Mainnet e desconectam peers mais antigos após a ativação.
## O que NU7 não fez

- **Nenhum novo formato de transação.** NU7 evitou deliberadamente outra migração de carteiras e analisadores logo depois que Ironwood introduziu as transações v6.
- **Nenhuma mudança no limite de oferta ou no ritmo de redução pela metade a cada quatro anos.**
- **Nenhuma mudança na maturidade da coinbase.** As moedas mineradas ainda precisam de 100 blocos antes de poderem ser gastas (agora cerca de 42 minutos, em vez de cerca de 2 horas).
- **Nenhum novo pool blindado.** Ironwood (NU6.3) continua sendo o pool mais recente; Orchard continua sendo somente para gastos, como tem sido desde Ironwood.

## O que cada grupo precisava fazer

- **Operadores de nós:** executar [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) ou uma versão posterior. Zebra 7 migra seu banco de dados do formato v28 para o v29 na primeira inicialização, e Zebra 6.x não consegue ler o v29, então faça backup de `state/v28` antes de atualizar. `zcashd` não tem uma versão NU7 (sua versão mais recente é a 6.20.0, de junho de 2026); o [Guia de migração da API do zcashd](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) do livro do Zebra mapeia cada RPC do `zcashd` para Zebra, [Zallet](../zcash-tech/zallet) ou seu substituto. Consulte [Nós completos](../zcash-tech/full-nodes) e o [Guia do Zebra reforçado](../guides/hardened-zebrad).
- **Carteiras:** parem de criar transações v4, usem o prazo de expiração padrão de 120 blocos, mantenham a profundidade de âncora de 3 blocos (agora cerca de 1.25 minutos) e respeitem os limites de ações por bloco. Uma transação que, por si só, exceda um limite nunca poderá ser minerada.
- **Usuários de carteiras de hardware:** o dispositivo de assinatura também precisa de suporte a NU7, não apenas o aplicativo de celular ou desktop. Keystone não conseguia assinar transações Zcash após a ativação até o firmware [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 de novembro de 2026); consulte o [Guia da Keystone](../guides/keystone-zashi).
- **Exchanges e serviços de pagamento:** uma confirmação agora leva 25 segundos, então o mesmo número de confirmações cobre um terço do tempo. Verifique novamente o número de confirmações de depósitos de acordo com o tempo e a segurança que você realmente deseja, em vez de manter o número antigo por hábito.
- **Mineradores e pools:** o software de mineração e os templates precisam usar o novo subsídio, a divisão das taxas e os limites de ações; blocos criados segundo as regras antigas são rejeitados.

## Erros comuns

- **"Meu nó antigo ainda está em execução, então está tudo bem."** Somente para NU7, ZIP 259 dispensou a regra habitual de que o software anterior à atualização se encerra antes da ativação. Um Zebra 6.x ou um nó `zcashd` pode continuar on-line segundo as regras antigas e sair silenciosamente da cadeia real. Verifique se o nó informa uma altura acima de 3,543,405 e corresponde a um explorador de blocos.
- **"Blocos mais rápidos significam que mais ZEC é emitido."** Não. O subsídio por bloco caiu para um terço, então a emissão diária não mudou.
- **"60% das taxas são queimadas para sempre."** Não. Elas são removidas e depois reemitidas aos mineradores pelo NSM; o limite de oferta não mudou.
- **"Somente usuários de Sprout são afetados pela mudança do v4."** Qualquer carteira ou script que ainda produza transações v4, incluindo os que usam apenas endereços transparentes e os de Sapling, deixou de funcionar. As transações v4 pendentes tornaram-se inválidas na ativação, e assinar novamente, por si só, não pode torná-las válidas.
- **"As configurações baseadas na contagem de blocos continuam valendo."** Tudo o que é medido em blocos (confirmações, expiração, tempos de bloqueio, tempos limite) agora passa 3 vezes mais rápido em tempo real.
## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Intervalo-alvo entre blocos | O tempo médio entre blocos que o ajuste de dificuldade busca alcançar: 25 segundos desde NU7 |
| Subsídio do bloco | Os novos ZEC criados em cada bloco, divididos entre o minerador e os fluxos do fundo de desenvolvimento |
| Ação blindada | Uma unidade de trabalho blindado em uma transação (uma ação Orchard ou Ironwood, ou uma entrada ou saída Sapling) |
| Mecanismo de Sustentabilidade da Rede (NSM) | As regras que retiram parte das taxas de circulação e as reemitem para mineradores futuros |
| Saldo de valor do NSM | O total acumulado público de ZEC retirado de circulação e aguardando reemissão |
| Transação da versão 4 | O formato de transação de Sapling, invalidado por NU7; v5 e v6 continuam válidos |
| ID de ramificação do consenso | O número que identifica um conjunto de regras de consenso; as assinaturas o incluem, portanto uma transação assinada para regras antigas é inválida sob as novas regras |

## Perguntas comuns

<FaqItem q="When did NU7 activate?">

No bloco 3,543,405 da Mainnet, em 6 de novembro de 2026 às 02:34 UTC. A Testnet foi ativada antes, no bloco 4,465,026 em 4 de outubro de 2026.

</FaqItem>

<FaqItem q="Did the block reward change?">

Por bloco, sim: 0.52083333 ZEC em vez de 1.5625 ZEC. Por dia, não: cerca de 1,800 ZEC em ambos os casos.

</FaqItem>

<FaqItem q="Is my Sprout ZEC gone?">

Já não pode ser movimentado, porque os gastos de Sprout precisam de transações v4, que agora são inválidas. Consulte [Recuperação de fundos](../using-zcash/recovering-funds) para saber o que isso significa na prática.

</FaqItem>

<FaqItem q="Do I need a new wallet?">

Você precisa de uma versão de carteira compatível com NU7. A página [Carteiras](../using-zcash/wallets) de ZecHub mostra quais carteiras são compatíveis com NU7.

</FaqItem>

<FaqItem q="When does fee reissuance start?">

No bloco 8,939,664 da Mainnet, previsto para aproximadamente fevereiro de 2031 se os blocos mantiverem uma média de 25 segundos.

</FaqItem>

<FaqItem q="Why did NU7 skip a new transaction format?">

Para poupar as carteiras e os analisadores de uma segunda migração logo após o formato v6 de Ironwood, e porque a divisão das taxas é calculada por bloco, então não era necessário nenhum novo campo de transação.

</FaqItem>

## Verifique sua compreensão

1. Por que a emissão diária de ZEC permanece igual após NU7?
2. O que acontece com os 60% das taxas retirados de circulação?
3. Por que os fundos de Sprout não podem ser gastos após NU7?
4. Por que um nó que nunca foi atualizado é especialmente arriscado nesta atualização?

**Respostas:** (1) o subsídio por bloco foi reduzido a um terço enquanto os blocos passaram a ser três vezes mais frequentes; (2) eles vão para o saldo de valor do NSM e são reemitidos para os mineradores a partir do bloco 8,939,664; (3) os gastos de Sprout existem apenas no formato v4, que NU7 invalidou; (4) ZIP 259 dispensou o desligamento automático, então um nó antigo pode continuar funcionando na cadeia errada.
## Recursos

- [ZIP 259: Implantação da Atualização da Rede NU7](https://zips.z.cash/zip-0259)
- [ZIP 218: Intervalo-alvo de 25 segundos entre blocos](https://zips.z.cash/zip-0218)
- [ZIP 235: Retirar de circulação 60% das taxas de transação](https://zips.z.cash/zip-0235)
- [ZIP 237: Mecanismo de Sustentabilidade da Rede: Emissão que Preserva os Halvings](https://zips.z.cash/zip-0237)
- [ZIP 2003: Proibir transações da versão 4](https://zips.z.cash/zip-2003)
- [Notas de lançamento do Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Fórum da Comunidade Zcash: Cronograma da NU7](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Páginas relacionadas

| Página | Por que está relacionada |
|---|---|
| [Ironwood](./Ironwood.md) | a atualização anterior da série, que introduziu transações v6 |
| [O que os blocos de 25 segundos realmente mudam](../research/what-25-second-blocks-actually-change) | uma análise mais detalhada do tempo de bloco mais rápido |
| [Mecanismo de Sustentabilidade da Rede](./Network_Sustainability_Mechanism.md) | como funcionaram a remoção das taxas e a reemissão NU7 ativada, com os números |
| [Sprout](./Sprout.md) | o pool NU7 que foi desativado |
| [Recuperação de fundos](../using-zcash/recovering-funds) | o que o congelamento Sprout significa para fundos antigos |
| [Transações](../using-zcash/transactions) | expiração e confirmações após NU7 |

---

---

Série: [Índice de atualizações da rede](../start-here/network-upgrades) · Anterior: [Ironwood](../zcash-tech/ironwood)