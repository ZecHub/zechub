# A catraca

## Resumo

- A catraca é uma regra de contabilidade pública que acompanha quanto valor entra e sai de cada pool blindado
- Ela permite que qualquer pessoa verifique que uma pool nunca paga mais do que recebeu, embora as transações dentro dela sejam privadas
- Isso protege a oferta de ZEC contra um bug oculto, porque moedas falsas não podem sair de uma pool sem que a contagem deixe de fechar
- Os pagamentos dentro de uma pool permanecem privados. Uma transação que move ZEC entre pools mostra o valor que move
- A migração de Orchard para Ironwood atravessa a catraca, então os saldos públicos das pools mostram quanto valor foi transferido

## O desafio

Os Zcash blindados ocultam valores, remetentes e destinatários. Essa privacidade é o objetivo. Mas ela levanta uma questão difícil: se ninguém consegue ver o interior da pool blindada, como alguém sabe se a quantidade total de ZEC está correta? Como auditar dinheiro que não se pode ver?

Se algum dia um bug permitisse que alguém falsificasse moedas dentro de uma pool blindada, a falsificação ficaria oculta pela mesma privacidade que protege os usuários honestos. Sem uma proteção, essa incerteza abalaria a confiança em toda a oferta. A catraca é a proteção que resolve isso.

## O que é a catraca

Imagine cada pool blindado como uma sala com uma única porta cuja passagem é contabilizada. Sempre que algum valor entra na pool vindo de fora, ou sai dela para outro lugar, ele passa pela porta e é contabilizado publicamente. As transações dentro da sala permanecem privadas, mas o total acumulado na porta fica visível para todos.

A regra é simples: uma pool nunca pode deixar sair mais valor do que recebeu. Os nós rejeitam qualquer bloco que faça o saldo de uma pool ficar abaixo de zero. O valor que se acredita estar dentro de uma pool é conhecido o tempo todo, pois é simplesmente o total que entrou menos o total que saiu. Essa contagem pública é a catraca.

## Como funciona

Ao longo de sua história, Zcash teve várias pools blindadas, como Sprout, Sapling e Orchard. O valor se move entre a cadeia transparente e essas pools, e às vezes entre as próprias pools. A catraca acompanha esses movimentos:

1. Quando ZEC entra em uma pool blindada, o valor é adicionado ao saldo público dessa pool
2. Quando ZEC sai de uma pool, o valor é subtraído
3. A rede rejeita qualquer bloco que faça o saldo de uma pool ficar negativo, o que significa que saiu mais do que jamais entrou
4. Cada transação mostra apenas seu fluxo líquido de entrada ou saída de uma pool, seu saldo de valor. Em um pagamento dentro de uma única pool, isso corresponde apenas à taxa

A rede acompanha dessa forma o saldo de cada pool de valor, incluindo Sprout, Sapling, Orchard, a nova pool Ironwood e os saldos transparentes e da lockbox. Por isso, mesmo que o conteúdo exato de uma pool esteja oculto, o máximo que pode sair dela é limitado pelo que entrou. Nenhuma inflação oculta pode escapar para a circulação.
## Como o saldo de valor é verificado

A contabilização na entrada só é confiável porque cada transação é obrigada a provar que movimentou um valor correto, embora o próprio valor permaneça oculto. Cada transação blindada publica um único número verdadeiro: o valor líquido que movimenta para dentro ou para fora do pool, chamado de saldo de valor. Um saldo de valor positivo significa que fundos saíram do pool para o lado transparente; um saldo negativo significa que fundos entraram. Os detalhes privados permanecem ocultos, mas esse único valor líquido é público, e é ele que a catraca soma.

A parte engenhosa é a maneira como uma transação prova que esse número público é correto sem revelar os valores privados por trás dele. O mecanismo varia conforme o pool, e essa é a verdadeira engrenagem da catraca.

No pool original Sprout, cada transação usa um JoinSplit. Um JoinSplit gasta duas notas ocultas e cria duas novas, e contém dois campos públicos: vpub_old, o valor que entra no pool blindado vindo do lado transparente, e vpub_new, o valor que sai do pool de volta para o lado transparente. Cada JoinSplit precisa fechar suas contas por si só, e sua prova de conhecimento zero garante que as entradas e saídas ocultas somem corretamente. O saldo do pool de Sprout é simplesmente o total acumulado de todos os vpub_old menos todos os vpub_new ao longo da cadeia. Por isso Sprout é um exemplo útil mais adiante: como vpub_old é a única maneira de um valor entrar no pool, uma única regra que o desative pode selar o pool para sempre.

Em Sapling, Orchard e Ironwood, o saldo é provado de uma maneira mais inteligente, usando uma assinatura vinculante. Em vez de cada transferência fechar suas contas sozinha, a transação inteira se compromete com cada valor oculto usando um compromisso de valor. Um compromisso de valor é um envelope selado para um número, construído com um compromisso homomórfico de Pedersen, que tem uma propriedade especial: é possível somar e subtrair os envelopes sem abri-los. A rede soma todos os compromissos de entrada, subtrai todos os compromissos de saída e compara o resultado com o único valor líquido declarado pela transação, seu campo valueBalance. Somente uma transação cujos valores ocultos realmente correspondam a esse valueBalance público pode produzir uma assinatura vinculante válida sobre os compromissos combinados. Se alguém tentasse movimentar mais valor do que declarou, os compromissos não fechariam, a assinatura vinculante não seria verificada e a transação seria rejeitada. Ironwood usa o mesmo protocolo Orchard, então funciona da mesma maneira.

É também isso que torna seguro verificar uma transferência entre pools. Quando fundos passam de um pool blindado para outro, por exemplo, de Orchard para Ironwood, a transação não pode ocultar os valores da contabilização. Cada pool tem seu próprio saldo de valor, que precisa ser satisfeito por suas próprias provas: o lado Orchard precisa demonstrar uma saída correspondente por meio de sua assinatura vinculante, e o lado Ironwood precisa demonstrar a entrada correspondente por meio da sua. O valor que sai de um pool e o valor que entra no outro são provados de forma independente; assim, uma transferência entre pools é, na verdade, duas passagens pela catraca em uma única transação, uma de saída e uma de entrada, e ambas são contabilizadas publicamente, embora os valores subjacentes permaneçam privados.

Portanto, a catraca não se baseia em confiança. Cada transação prova matematicamente seu próprio efeito líquido, a rede soma esses efeitos líquidos provados por pool, e uma regra de consenso (ZIP 209) rejeita qualquer bloco que faça o saldo de um pool ficar negativo. Prode no nível da transação, aplicação no nível da cadeia.
## Por que isso importa

A catraca dá a Zcash três coisas ao mesmo tempo.

Primeiro, compartimentaliza o risco. Um bug criptográfico em um pool fica contido nele, porque a catraca impede que valor forjado passe para a oferta mais ampla.

Segundo, permite que a comunidade verifique retrospectivamente a oferta. Se um bug for descoberto mais tarde, o registro da catraca mostra se alguma vez saiu de um pool mais valor do que entrou nele. Um registro sem irregularidades é uma forte evidência de que nenhuma falsificação foi explorada.

Terceiro, mantém privados os pagamentos dentro de um pool enquanto faz tudo isso. Cada transação publica apenas seu fluxo líquido de entrada ou saída de um pool, que, no caso de um pagamento dentro de um único pool, corresponde apenas à taxa. Uma transferência entre pools, como de Orchard para Ironwood, mostra o valor que atravessa. Auditabilidade e privacidade coexistem, algo incomum e uma das qualidades discretas de Zcash.

## A catraca em ação

A catraca não é nova e foi usada em momentos importantes da história de Zcash.

Quando Zcash migrou do pool original Sprout para o pool mais recente Sapling, a catraca protegeu a transição. Mais tarde, o pool Sprout foi restringido para não poder receber novos fluxos de entrada, incentivando os usuários a migrar enquanto a catraca mantinha a contabilidade honesta. NU7, ativado em 6 de novembro de 2026, foi ainda mais longe: ZEC que ainda esteja em Sprout não pode mais ser gasto. Consulte [Sprout](/zcash-tech/sprout).

O mesmo projeto agora protege a migração de Orchard para Ironwood. Em 2026, foi encontrado e corrigido um bug de solidez no sistema de provas Orchard. Não há evidências de que ele tenha sido explorado, mas, como a atividade protegida é privada, era impossível ter certeza. A resposta é fechar o antigo pool Orchard para novos depósitos e permitir que todos transfiram seus fundos pela catraca para Ironwood, um pool novo que usa o protocolo corrigido. Os fundos que permanecerem em Orchard ainda poderão ser gastos, e não há prazo para transferi-los. Tudo o que atravessa a catraca é contabilizado, então quaisquer moedas falsificadas hipotéticas deixadas para trás não podem acompanhar os fundos sem quebrar a contagem.

## Descontinuação unidirecional de um pool

A catraca permite desativar com segurança um pool antigo, em uma única direção, sem jamais quebrar a garantia da oferta. O segredo é fechar a entrada e manter a saída aberta.

Sprout é o exemplo mais claro. Para descontinuá-lo, ZIP 211 adicionou uma única regra de consenso: a partir da altura de ativação, o campo vpub_old de todo JoinSplit deve ser zero. Como vpub_old é a única forma de o valor entrar em Sprout, forçá-lo a zero significa que nenhum valor novo poderá entrar novamente, enquanto o valor ainda poderá fluir para o lado transparente ou seguir para Sapling. O pool tornou-se unidirecional. Ele só pode esvaziar, nunca receber mais fundos. A catraca continua contabilizando durante todo esse tempo, então o saldo pode diminuir à medida que os fundos saem, mas nunca pode aumentar nem ficar negativo.

A migração de Orchard para Ironwood usa a mesma ideia. Na atualização NU6.3 (bloco 3,428,143, 28 de julho de 2026), o pool Orchard foi fechado para novos fluxos de entrada, e as carteiras podem enviar fundos Orchard pela catraca para o novo pool Ironwood. Orchard torna-se um pool unidirecional que só pode esvaziar. Como toda saída é uma travessia da catraca que precisa ser comprovada, qualquer valor falsificado hipotético deixado para trás em Orchard não pode acompanhar os fundos legítimos sem ser percebido. Ele fica preso em um pool que só esvazia e cuja porta é monitorada. Com o tempo, isso faz o pool antigo se esvaziar e permite que qualquer pessoa confirme que o valor que saiu nunca foi superior ao valor que entrou legitimamente.

Essa é a razão mais profunda pela qual a catraca importa, para além da simples contabilidade. É o mecanismo que permite a Zcash descontinuar um pool protegido, seja para reduzir a complexidade, como no caso de Sprout, seja para se recuperar de um bug descoberto, como no caso de Orchard, mantendo uma garantia contínua, pública e comprovável sobre a oferta.
## Equívocos comuns

- A catraca não revela quem enviou o quê para quem. Ela mostra o valor de qualquer transação que mova ZEC entre pools
- Ela não identifica um falsificador pelo nome. Ela limita o quanto pode sair de uma pool, o que protege a oferta
- Ela não é uma invenção nova para Ironwood. Ela já protegia o encerramento gradual de Sprout antes de Ironwood
- Um total público da pool não enfraquece a privacidade dos pagamentos dentro da pool. Mover ZEC entre pools revela o valor movido, por isso ZIP 318, um rascunho, recomenda que as carteiras migrem ao longo do tempo usando valores padrão

## Recursos

1. [ZIP 209: Proibir saldos fora do intervalo no pool de valor da cadeia](https://zips.z.cash/zip-0209) - a regra de consenso por trás da catraca
2. [ZIP 211: Desativação da Adição de Novos Valores ao Pool de Valor da Cadeia Sprout](https://zips.z.cash/zip-0211) - como a pool Sprout foi fechada para novos depósitos
3. [ZIP 258: NU6.3](https://zips.z.cash/zip-0258) - a atualização que introduz a pool Ironwood e direciona valor através da catraca
3. [ZIP 318: Migração do Orchard para o Ironwood](https://zips.z.cash/zip-0318) - orientações preliminares para carteiras migrarem usando valores padrão
4. [Imposição do Turnstile contra a falsificação](https://electriccoin.co/blog/turnstile-enforcement-against-counterfeiting/) - a explicação original de Electric Coin Company
5. [Especificação do Protocolo Zcash](https://zips.z.cash/protocol/protocol.pdf) - consulte as seções sobre saldo e assinatura de vinculação para obter todos os detalhes
6. [Pools de valor, o livro do Zebra](https://zebra.zfnd.org/dev/rfcs/0012-value-pools.html) - como um nó acompanha o saldo de valor de cada pool

## Páginas relacionadas

- [Pools protegidos](/using-zcash/shielded-pools) - como as transações protegidas por Zcash mantêm os detalhes privados
- [Halo](/zcash-tech/halo) - o sistema de prova por trás da pool Orchard
- [Ironwood](/zcash-tech/ironwood) - a pool que substitui Orchard
- [O que um explorador de blocos pode ver no Zcash](/zcash-tech/what-a-block-explorer-can-see) - como a contagem pública é vista do lado de fora
- [Atualizações da rede](/start-here/network-upgrades) - como Zcash ativa mudanças como novas pools protegidas