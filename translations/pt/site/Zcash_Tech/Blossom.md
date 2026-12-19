<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

Blossom fez com que os blocos chegassem cerca de duas vezes mais rápido, sem alterar quanto ZEC a rede cria ao longo do tempo. Entrou em operação na rede principal no bloco 653,600 em 11 de dezembro de 2019 (UTC).

> **Registro histórico.** Esta página descreve Blossom como era quando foi ativada em 11 de dezembro de 2019. Atualizações posteriores da rede podem ter alterado essas regras. Para ver o estado atual, consulte [Atualizações da Rede](/start-here/network-upgrades).

## Em resumo

| | Antes de Blossom | Depois de Blossom |
|---|---|---|
| **Tempo-alvo entre blocos** | 150 segundos | 75 segundos |
| **Recompensa por bloco** | Recompensa integral | Reduzida pela metade |
| **Intervalo entre reduções pela metade** | 840,000 blocos | 1,680,000 blocos |
| **ZEC criado por unidade de tempo** | Inalterado | Inalterado |

Blossom é uma Zcash [atualização da rede](../start-here/network-upgrades), implantada por [ZIP 206](https://zips.z.cash/zip-0206). Sua principal alteração de consenso está definida em [ZIP 208](https://zips.z.cash/zip-0208). A Electric Coin Company liderou e anunciou a atualização.

## Por que isso importa

Quando você envia ZEC, precisa esperar que um bloco confirme a transação. Blossom reduziu pela metade o tempo de espera esperado até essa primeira confirmação e permitiu que a cadeia processasse mais transações no mesmo período. Isso foi feito sem criar mais ZEC e sem alterar o momento das reduções futuras pela metade.

## Blocos mais rápidos

O intervalo-alvo dos blocos é o tempo que a rede busca manter entre um bloco e o seguinte. Blossom reduziu esse intervalo de 150 para 75 segundos ([ZIP 208](https://zips.z.cash/zip-0208)). Os blocos são encontrados por prova de trabalho, então o intervalo real varia, mas agora o objetivo é encontrar um bloco a cada 75 segundos, aproximadamente.

Isso traz duas consequências:

1. **Mais capacidade.** Os blocos chegam cerca de duas vezes mais frequentemente, então a cadeia pode processar aproximadamente o dobro de transações por unidade de tempo.
2. **Primeira confirmação mais rápida.** Você não precisa esperar tanto pelo próximo bloco.

![Antes da Blossom, o intervalo-alvo dos blocos era de 150 segundos, com confirmações mais lentas e menor capacidade de processamento. Depois da Blossom, o intervalo-alvo é de 75 segundos, com confirmações mais rápidas e aproximadamente o dobro da capacidade de processamento.](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## Mantendo a emissão estável

Blocos mais rápidos levantam uma questão: se Zcash tivesse produzido o dobro de blocos e cada um ainda pagasse a mesma recompensa, a rede criaria ZEC duas vezes mais rápido. Blossom evita isso em duas etapas:

1. **Reduziu pela metade a recompensa** paga por bloco.
2. **Dobrou o intervalo entre as reduções pela metade**, de 840,000 para 1,680,000 blocos ([ZIP 208](https://zips.z.cash/zip-0208)).

O dobro de blocos, cada um pagando metade, resulta na mesma quantidade de ZEC por unidade de tempo. O cronograma de oferta e o momento das futuras reduções pela metade, em tempo real, não mudaram.

![Como Blossom mantém a emissão estável: blocos de 75 segundos chegam duas vezes mais frequentemente, a recompensa por bloco é reduzida pela metade, o intervalo entre as reduções pela metade é dobrado, então a emissão total ao longo do tempo permanece igual](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Uma atualização obrigatória

Blossom foi uma alteração bilateral de consenso, então todos os nós precisaram ser atualizados para continuar seguindo a cadeia ([ZIP 206](https://zips.z.cash/zip-0206)). Foi ativada no bloco 653,600 e tem seu próprio ID de ramo de consenso, uma etiqueta que permite que nós e transações confirmem que seguem as regras de Blossom. Ela usou o mecanismo padrão de atualização de rede da Zcash ([ZIP 200](https://zips.z.cash/zip-0200)).

## Onde Blossom se encaixa

Blossom foi a terceira atualização de rede de Zcash, depois de Overwinter e Sapling e antes de Heartwood e Canopy. Sapling reformulou a criptografia das transações protegidas. Blossom tratou de escala e velocidade, sem adicionar novos recursos de privacidade.

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Intervalo-alvo dos blocos | O tempo que a rede busca manter entre um bloco e o seguinte |
| Recompensa por bloco | O novo ZEC criado e distribuído a cada bloco minerado |
| Intervalo entre reduções pela metade | Quantos blocos são produzidos entre cada redução pela metade da recompensa por bloco |
| ID de ramo de consenso | Uma etiqueta que identifica qual conjunto de regras da rede um nó ou uma transação está seguindo |
| Alteração bilateral de consenso | Uma alteração de regra que todos os nós precisam adotar para permanecer na rede |
| Atualização de rede (NU) | Uma alteração coordenada nas regras de consenso de Zcash, ativada em uma altura de bloco definida |

## Perguntas comuns

<FaqItem q="Does Blossom change how much ZEC exists or when halvings happen?">

Não. A recompensa por bloco foi reduzida pela metade e o intervalo entre as reduções pela metade foi dobrado ao mesmo tempo, então a quantidade de ZEC criada por unidade de tempo e o momento das reduções futuras pela metade permaneceram iguais.

</FaqItem>

<FaqItem q="Does Blossom change my ZEC or my privacy?">

Não. Blossom alterou o tempo dos blocos e o cálculo das recompensas. Não afetou seus saldos nem suas transações protegidas.

</FaqItem>

<FaqItem q="What does 75 seconds actually mean?">

É uma meta, não uma garantia. Os blocos são encontrados por prova de trabalho, então o intervalo real entre eles varia. A rede busca encontrar um bloco a cada 75 segundos, aproximadamente, em vez de a cada 150.

</FaqItem>

<FaqItem q="Did I have to do anything when Blossom activated?">

Se você operava um nó completo, precisava atualizá-lo, pois Blossom era obrigatória. Se você usava uma carteira, precisava de uma versão compatível com as novas regras.

</FaqItem>

<FaqItem q="Why halve the block reward at all?">

Porque agora os blocos chegam duas vezes mais rápido. Reduzir pela metade a recompensa por bloco impede que a rede crie ZEC duas vezes mais rápido.

</FaqItem>

## Verifique sua compreensão

**Blossom fez com que os blocos de Zcash chegassem cerca de duas vezes mais frequentemente. Por que isso não dobrou a taxa de criação de novos ZEC?**

Porque Blossom também reduziu pela metade a recompensa paga por bloco e dobrou o intervalo entre as reduções pela metade. O dobro de blocos, cada um pagando metade, resulta na mesma quantidade de ZEC por unidade de tempo.

## Recursos

- [ZIP 208: Intervalo-alvo de blocos mais curto](https://zips.z.cash/zip-0208)
- [ZIP 206: Implantação da atualização da rede Blossom](https://zips.z.cash/zip-0206)
- [Atualização da Rede Blossom](https://z.cash/upgrade/blossom/)
- [Atualização Blossom melhora a velocidade, a escalabilidade e a capacidade (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## Veja também

- [Atualizações da Rede Zcash](../start-here/network-upgrades)
- [Política Monetária do Zcash](../start-here/zcash-monetary-policy)
- [O que são ZEC e Zcash](../start-here/what-is-zec-and-zcash)
- [Nós completos](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

Série: [Índice de atualizações da rede](../start-here/network-upgrades) · Anterior: [Sapling](../zcash-tech/sapling) · Próxima: [Heartwood](../zcash-tech/heartwood)