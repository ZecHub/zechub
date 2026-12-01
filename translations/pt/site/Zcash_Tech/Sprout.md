<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash foi lançado em 28 de outubro de 2016, com o pool blindado Sprout.

> **Aviso:** NU7 foi ativado na mainnet na altura 3.543.405 em 6 de novembro de 2026 (UTC; veja [ZIP 259](https://zips.z.cash/zip-0259)). Desde então, ZEC no pool Sprout permanece impossível de gastar porque as transações da versão 4 não são mais válidas (ZIP 2003). Para entender o contexto das opções de recuperação, leia [Recuperando fundos](../using-zcash/recovering-funds).

## Resumo

* Sprout lançou Zcash, que está ativo desde o bloco gênese em 28 de outubro de 2016.
* Ele trouxe as primeiras transações blindadas zk-SNARK práticas: remetente, destinatário e valor permanecem ocultos, e a rede pode verificar a transação.
* Seus parâmetros públicos vieram da Cerimônia, uma configuração de seis pessoas que permanece segura se qualquer participante destruir sua parte secreta.
* Sprout é a base para todas as atualizações posteriores. ZIP 200 rotula suas regras como ID de ramificação de consenso 0.
* Desde NU7, ZEC deixados no pool Sprout não podem ser gastos. As moedas não foram queimadas. Consulte [Recuperando fundos](/using-zcash/recovering-funds).

## Explicação central

O que você vai aprender: Sprout é onde Zcash começou, a primeira vez que um dinheiro privado e verificável funcionou em uma blockchain ativa.

Sprout é o lançamento original da rede Zcash, e não uma [atualização da rede](../start-here/network-upgrades) posterior. Ele entrou no ar no bloco gênese em 28 de outubro de 2016. Nenhum ZIP numerado define Sprout: o processo de ZIP começou mais tarde com Overwinter, então Sprout é descrito pela Especificação do Protocolo Zcash original e pela construção Zerocash na qual foi baseado. A [Electric Coin Company](../zcash-organizations/electric-coin-company) (na época, a Zerocoin Electric Coin Company), liderada por Zooko Wilcox, o construiu e lançou. Sprout introduziu as primeiras transações blindadas zk-SNARK práticas e o pool blindado original, para que as pessoas pudessem enviar ZEC com o remetente, o destinatário e o valor ocultos, enquanto a rede ainda verificava se os saldos fechavam. O nome indicava uma chain jovem, em brotamento, que a equipe esperava que crescesse.

Por que isso importa. Todas as blockchains públicas antes de Sprout deixavam seus pagamentos à mostra: qualquer pessoa podia ver quem pagou a quem e quanto. Sprout foi a primeira rede ativa e sem permissão a ocultar esses detalhes e ainda assim provar que ninguém estava trapaceando. Isso importa para a privacidade financeira comum, aquela que você espera do dinheiro em espécie ou de um extrato bancário que ninguém mais pode ler. Também provou que uma privacidade on-chain forte podia funcionar na prática, para além de um projeto no papel. A Cerimônia de configuração confiável que tornou isso possível se tornou uma referência para trabalhos posteriores de criptografia, e o sistema de provas lento e pesado em memória com o qual Sprout foi lançado é exatamente o que levou a equipe a construir o Sapling dois anos depois.

### Primeiro pool blindado

Sprout criou dois tipos de endereços. Os endereços transparentes (t-addresses) funcionam como no Bitcoin, com os detalhes visíveis no registro público. Os endereços blindados (z-addresses) enviam fundos para o [pool blindado](../using-zcash/shielded-pools) Sprout, onde o remetente, o destinatário e o valor permanecem ocultos. O truque são as [zk-SNARKs](../zcash-tech/zk-snarks), provas de conhecimento zero que permitem que uma transação mostre que é válida, sem gasto duplo e com saldos que fecham, sem revelar nenhum dos detalhes. Sprout foi a primeira vez que isso funcionou em produção em uma criptomoeda ativa.

![Transações transparentes expõem remetente, destinatário e valor, enquanto as transações blindadas do Sprout ocultam todos esses dados e continuam verificáveis](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### A cerimônia

As zk-SNARKs no Sprout precisavam de um conjunto de parâmetros públicos, e gerá-los com segurança exigia uma configuração única chamada Cerimônia. Seis participantes, em locais separados e distantes, geraram cada um uma parte secreta, chamada de resíduo tóxico. Se alguém algum dia juntasse todas as partes, poderia falsificar ZEC do nada. O projeto transformou esse risco em uma regra simples: desde que pelo menos um participante destruísse sua parte, o segredo completo nunca poderia ser reconstruído, e a falsificação continuaria impossível. Entre os participantes nomeados publicamente estão Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd e Derek Hinch, do NCC Group. Um participante optou por permanecer anônimo.

![A Cerimônia: seis participantes geram fragmentos privados e depois destroem o resíduo tóxico, restando apenas os parâmetros públicos do Sprout](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### A origem

Sprout é a base sobre a qual cada mudança posterior se apoia. Quando o mecanismo de atualização da rede chegou com Overwinter, ele rotulou as regras originais como ID do ramo de consenso 0, o que simplesmente significa que nenhuma atualização foi aplicada ainda. Tudo desde então (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 e posteriores) está na chain que Sprout iniciou. O lançamento foi anunciado em agosto de 2016 para uma gênese em 28 de outubro; a Cerimônia ocorreu nas semanas anteriores, e o registro de data e hora embutido no bloco de gênese indica 28 de outubro de 2016, às 07:56 UTC.

![Linha do tempo do anúncio em agosto de 2016, passando pela Cerimônia de parâmetros, até o lançamento do Sprout em 28 de outubro de 2016](/content-images/sprout-timeline-348766352a.webp)

## Visual / Analogia

Sprout funciona como a primeira agência dos correios com paredes de vidro. Todos podem observar as cartas entrando e saindo, e todos podem verificar que cada selo foi pago. Ninguém pode ler os nomes nos envelopes ou ver o que há dentro.

A Cerimônia funciona como um molde mestre de selo cortado em seis partes e entregue a seis pessoas em cidades diferentes. Cada pessoa derrete sua parte quando o trabalho termina. Se ao menos uma parte desaparecer, ninguém poderá reconstruir o molde e imprimir selos falsos.

## Erros comuns

- **Chamar Sprout de atualização da rede.** Sprout é o próprio lançamento. Está ativo desde o bloco 0, portanto não tem altura de ativação.
- **Procurar por uma Sprout ZIP.** O processo de ZIP começou mais tarde com Overwinter. Sprout é descrito pela especificação do protocolo Zcash e pela construção Zerocash.
- **Pensar que era necessário confiar em todos os seis participantes da cerimônia.** Um participante honesto que destruiu sua parte basta para impedir a falsificação de ZEC.
- **Presumir que sua carteira usa o pool Sprout hoje.** A maioria das carteiras usa pools blindados mais novos a partir de Sapling.
- **Esperar mover ZEC para fora de Sprout após NU7.** As transações da versão 4 não são mais válidas, portanto os fundos Sprout não podem ser gastos na rede atual.

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| zk-SNARK | Uma prova de conhecimento zero que mostra que uma transação é válida sem revelar o remetente, o destinatário ou o valor |
| Shielded pool | O lado privado do Zcash, onde valores e partes ficam ocultos. O pool Sprout foi o primeiro |
| z-address and t-address | Um z-address é blindado e mantém os detalhes privados. Um t-address é transparente e mostra os detalhes no registro público |
| The Ceremony | A configuração multipartidária de 2016 que gerou os parâmetros públicos do Sprout e depois descartou o resíduo tóxico |
| Toxic waste | As partes secretas de chave da Cerimônia que precisavam ser destruídas para que ZEC não pudesse ser falsificado |
| Consensus branch id 0 | O rótulo para as regras do Sprout, que significa a base antes de qualquer atualização da rede |

## Perguntas frequentes

O Sprout muda meu ZEC ou minha privacidade hoje? Não. Sprout é história, o lançamento que iniciou a chain onde o seu ZEC está. Suas moedas e sua privacidade hoje dependem da carteira e do pool blindado que você usa agora, e não de algo que você precise fazer em relação ao Sprout.

Por que não há um número ZIP para Sprout? O processo ZIP começou mais tarde, com a atualização Overwinter. Sprout é o lançamento original, descrito pela Especificação do protocolo Zcash e pela construção Zerocash na qual se baseou. ZIP 200 menciona Sprout apenas em retrospecto, como o ID de ramificação do consenso 0, a linha de base antes de qualquer atualização.

Eu precisava confiar nas seis pessoas da Cerimônia? A configuração foi criada para que apenas uma delas precisasse ser honesta. Cada uma detinha uma parte secreta e, desde que um único participante destruísse a sua, o segredo completo nunca poderia ser reconstruído e ninguém poderia forjar ZEC. Cinco participantes foram identificados publicamente, e um permaneceu anônimo.

O pool Sprout é o que minha carteira usa agora? Provavelmente não. Sprout foi o primeiro pool blindado, mas atualizações posteriores, como o Sapling, introduziram um design blindado mais rápido, e a maioria das carteiras usa pools mais novos hoje. Sprout ainda importa como o trabalho que provou que transações privadas e verificáveis podiam funcionar em uma rede ativa.

O que tornou o Sprout diferente do Bitcoin? O Bitcoin coloca cada pagamento em um registro público, onde valores e endereços são visíveis. Sprout adicionou transações blindadas que ocultam o remetente, o destinatário e o valor, ao mesmo tempo que permitem que a rede confirme que a transação é válida. Ele também manteve os endereços transparentes, então os dois estilos convivem na mesma chain.

## Teste seu entendimento

Sprout é frequentemente chamado de atualização da rede com uma altura de ativação. Por que isso não está bem correto?

<details>
<summary>Resposta</summary>

Sprout é o lançamento original do Zcash, não uma atualização posterior. Está ativo desde o bloco de gênese (bloco 0) em 28 de outubro de 2016, portanto não há altura de ativação a ser indicada. O mecanismo de atualização da rede veio depois e identificou as regras do Sprout como ID de ramificação de consenso 0, a referência antes de qualquer atualização.
</details>

### Recursos

[ZIP 200: Mecanismo de atualização da rede](https://zips.z.cash/zip-0200)

[Atualizações da rede do Zcash](https://z.cash/upgrade/)

[Electric Coin Company: lançamento do Zcash Sprout](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: O design da Cerimônia](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### Veja também

[Pools blindados](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Atualizações da rede do Zcash](../start-here/network-upgrades)

[O que são ZEC e Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## Páginas relacionadas

- [Overwinter](/zcash-tech/overwinter): a primeira atualização da rede após Sprout.
- [Sapling](/zcash-tech/sapling): o design blindado mais rápido que sucedeu Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): as provas que tornam as transações Sprout privadas e verificáveis.
- [Pools blindados](/using-zcash/shielded-pools): como o pool Sprout se compara aos pools em uso atualmente.
- [NU7](/zcash-tech/nu7): a atualização que encerrou os gastos a partir do pool Sprout.
- [Recuperando fundos](/using-zcash/recovering-funds): contexto sobre opções para saldos antigos.

---

Série: [Índice de atualizações da rede](../start-here/network-upgrades) · Próximo: [Overwinter](../zcash-tech/overwinter)
