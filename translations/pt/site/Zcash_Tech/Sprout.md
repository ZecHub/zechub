<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash foi lançado em 28 de outubro de 2016, com o pool blindado Sprout.

> **Aviso:** NU7 foi ativado na mainnet no bloco de altura 3,543,405 em 6 de novembro de 2026 (UTC; consulte [ZIP 259](https://zips.z.cash/zip-0259)). Desde então, ZEC no pool Sprout permanece impossibilitado de ser gasto porque as transações da versão 4 já não são válidas (ZIP 2003). Para saber mais sobre as opções de recuperação, leia [Recuperação de fundos](/using-zcash/recovering-funds).

## Resumo

* Sprout foi lançado Zcash, ativo desde o bloco gênese em 28 de outubro de 2016.
* Ele trouxe as primeiras transações blindadas zk-SNARK práticas: o remetente, o destinatário e o valor permanecem ocultos, e a rede pode verificar a transação.
* Seus parâmetros públicos vieram da Cerimônia, uma configuração com seis participantes que permanece segura se qualquer um deles destruir sua parte secreta.
* Sprout é a base de todas as atualizações posteriores. ZIP 200 identifica suas regras como ID de ramificação de consenso 0.
* Desde NU7, ZEC restantes no pool Sprout não podem ser gastos. As moedas não foram queimadas. Consulte [Recuperação de fundos](/using-zcash/recovering-funds).

## Explicação principal

O que você vai aprender: Sprout é onde Zcash começou, a primeira vez que dinheiro privado e verificável operou em uma blockchain ativa.

Sprout é o lançamento original da rede Zcash, não uma [atualização da rede](/start-here/network-upgrades) posterior. Ela entrou em operação no bloco gênese em 28 de outubro de 2016. Nenhuma ZIP numerada define Sprout: o processo de ZIP começou mais tarde com Overwinter, então Sprout é descrito pela Protificação de Protocolo original Zcash e pela construção Zerocash em que foi baseado. A [Electric Coin Company](/zcash-organizations/electric-coin-company) (então chamada Zerocoin Electric Coin Company), liderada por Zooko Wilcox, desenvolveu e lançou o protocolo. Sprout introduziu as primeiras transações blindadas zk-SNARK práticas e o pool blindado original, para que as pessoas pudessem enviar ZEC com o remetente, o destinatário e o valor ocultos, enquanto a rede ainda verificava se os saldos fechavam. O nome sugeria uma cadeia jovem, em formação, que a equipe esperava ver crescer.

Por que isso importa. Todas as blockchains públicas anteriores a Sprout deixavam seus pagamentos à mostra: qualquer pessoa podia ver quem pagou a quem e quanto. Sprout foi a primeira rede ativa e sem permissões a ocultar esses detalhes e, ainda assim, provar que ninguém estava trapaceando. Isso é importante para a privacidade financeira cotidiana, o tipo de privacidade que você espera do dinheiro em espécie ou de um extrato bancário que ninguém mais pode ler. Também provou que uma forte privacidade on-chain podia funcionar na prática, e não apenas como projeto teórico. A Cerimônia de configuração confiável que tornou isso possível virou uma referência para trabalhos criptográficos posteriores, e o sistema de prova lento e exigente em memória que acompanhava Sprout é justamente o que levou a equipe a desenvolver Sapling dois anos depois.

### Primeiro pool blindado

Sprout criou dois tipos de endereços. Os endereços transparentes (endereços t) funcionam como os do Bitcoin, com os detalhes visíveis no livro-razão público. Os endereços blindados (endereços z) enviam fundos para o Sprout [pool protegido](/using-zcash/shielded-pools), onde o remetente, o destinatário e o valor permanecem ocultos. O truque é [zk-SNARKs](/zcash-tech/zk-snarks), provas de conhecimento zero que permitem que uma transação demonstre sua validade, sem gasto duplo e com saldos que fecham, sem revelar nenhum dos detalhes. Sprout foi a primeira vez que isso funcionou em produção em uma criptomoeda ativa.

![As transações transparentes expõem o remetente, o destinatário e o valor, enquanto as transações protegidas do Sprout ocultam os três, mas continuam verificáveis](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### A Cerimônia

A zk-SNARKs em Sprout precisava de um conjunto de parâmetros públicos, e gerá-los com segurança exigia uma configuração única chamada Cerimônia. Seis participantes em locais separados e distantes geraram, cada um, uma parte secreta, chamada resíduo tóxico. Se alguém algum dia reunisse todas as partes, poderia falsificar ZEC do nada. O projeto transformou esse risco em uma regra simples: desde que pelo menos um participante destruísse sua parte, o segredo completo jamais poderia ser reconstruído, tornando impossível falsificar moedas. Entre os participantes identificados publicamente estão Zooko Wilcox, Andrew Miller, Peter Van Valkenburgh, Peter Todd e Derek Hinch, do NCC Group. Um participante optou por permanecer anônimo.

![A Cerimônia: seis participantes geram fragmentos privados e, em seguida, destroem o lixo tóxico, deixando apenas os parâmetros públicos do Sprout](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### A origem

Sprout é a base sobre a qual todas as mudanças posteriores se apoiam. Quando o mecanismo de atualização da rede chegou com Overwinter, ele identificou as regras originais como ID de ramificação de consenso 0, o que significa simplesmente que nenhuma atualização foi aplicada ainda. Tudo o que veio depois (Overwinter, Sapling, Blossom, Heartwood, Canopy, NU5, NU6 e daí em diante) está na cadeia iniciada por Sprout. O lançamento foi anunciado em agosto de 2016 para um bloco gênese em 28 de outubro; a Cerimônia aconteceu nas semanas anteriores, e o registro de data e hora codificado no bloco gênese indica 28 de outubro de 2016, às 07:56 UTC.

![Linha do tempo desde o anúncio de agosto de 2016, passando pela cerimônia dos parâmetros, até o lançamento do Sprout em 28 de outubro de 2016](/content-images/sprout-timeline-348766352a.webp)
## Visual / Analogia

Sprout funciona como a primeira agência dos correios com paredes de vidro. Todos podem ver as cartas entrando e saindo, e todos podem verificar se cada selo foi pago. Ninguém consegue ler os nomes nos envelopes nem ver o que há dentro.

A Cerimônia funciona como um molde mestre de carimbos, cortado em seis pedaços e entregue a seis pessoas em cidades diferentes. Cada pessoa derrete seu pedaço quando o trabalho termina. Se até mesmo um pedaço desaparecer, ninguém poderá reconstruir o molde e imprimir carimbos falsos.

## Erros comuns

- **Chamar Sprout de atualização da rede.** Sprout é o próprio lançamento. Está ativo desde o bloco 0, portanto não tem altura de ativação.
- **Procurar um Sprout ZIP.** O processo ZIP começou mais tarde com Overwinter. Sprout é descrito pela Especificação do Protocolo Zcash Protocol e pela construção Zerocash.
- **Achar que era preciso confiar em todos os seis participantes da Cerimônia.** Basta um participante honesto que tenha destruído seu pedaço para descartar a possibilidade de falsificação de ZEC.
- **Presumir que sua carteira usa hoje o Sprout pool.** A maioria das carteiras usa pools blindados mais recentes, a partir de Sapling.
- **Esperar poder mover ZEC para fora de Sprout depois de NU7.** As transações da versão 4 já não são válidas, portanto os fundos Sprout não podem ser gastos na rede atual.

## O que aconteceu com Sprout em 2026

Sprout deixou de aceitar novos valores quando [Canopy](/zcash-tech/canopy) foi ativado em 2020. Em seguida, NU7 fechou a última maneira de gastar o que restava.

1. **Setembro de 2026:** na consulta NU7 aos detentores de moedas, os votantes apoiaram desativar as transações Sprout. Consulte [Votação dos detentores de moedas protegidas](/zcash-tech/shielded-coinholder-voting).
2. **6 de novembro de 2026:** NU7 foi ativado no bloco 3,543,405. Ele rejeita transações da versão 4, o único formato de transação que pode gastar fundos Sprout ([ZIP 2003](https://zips.z.cash/zip-2003)).
3. **Depois:** restavam cerca de 12,224 ZEC no pool, segundo ZecStats citado por [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze). Uma semana antes, eram cerca de 22,263 ZEC, conforme [CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool).

Essas moedas não podem ser gastas segundo as regras atuais, nem mesmo por alguém com as chaves corretas. Elas não são queimadas e permanecem na oferta emitida. ZIP 2003 deixa aberta a possibilidade de restaurar o acesso em uma atualização futura, mas alerta que talvez nunca seja possível voltar a gastar esses fundos. Sean Bowe propôs um sistema de recuperação no qual os proprietários comprovam a titularidade e transferem os fundos para um pool compatível, mas nenhum mecanismo de recuperação foi aprovado. Os endereços Sprout começam com "zc", o que ajuda na verificação de registros antigos das carteiras.
## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| zk-SNARK | Uma prova de conhecimento zero que mostra que uma transação é válida sem revelar o remetente, o destinatário ou o valor |
| Pool protegido | O lado privado de Zcash, onde os valores e as partes ficam ocultos. O pool Sprout foi o primeiro |
| Endereço z e endereço t | Um endereço z é protegido e mantém os detalhes privados. Um endereço t é transparente e mostra os detalhes no livro-razão público |
| A Cerimônia | A configuração multipartidária de 2016 que gerou os parâmetros públicos de Sprout e depois descartou o material tóxico |
| Material tóxico | As partes da chave secreta da Cerimônia que precisavam ser destruídas para que ZEC não pudesse ser falsificado |
| ID de ramo de consenso 0 | O rótulo das regras de Sprout, que representa a linha de base antes de qualquer atualização da rede |

## Perguntas frequentes

Sprout altera meu ZEC ou minha privacidade hoje? Só se você ainda tiver ZEC no pool Sprout. NU7 tornou esse ZEC impossível de gastar em 6 de novembro de 2026. ZEC em pools mais recentes não é afetado, e sua privacidade neles depende da carteira e do pool que você usa agora.

Ainda posso recuperar ZEC que ficou em Sprout? Não por enquanto. Nenhum mecanismo de recuperação foi aprovado. ZIP 2003 deixa em aberto a restauração do acesso em uma atualização futura, mas alerta que isso talvez nunca aconteça, e Sean Bowe propôs um sistema de recuperação. As moedas não foram queimadas.

Por que não há um número de ZIP para Sprout? O processo de ZIP começou mais tarde, com a atualização Overwinter. Sprout é o lançamento original, descrito pela Especificação do Protocolo Zcash Protocol e pela construção Zerocash em que se baseou. ZIP 200 só menciona Sprout retrospectivamente, como ID de ramo de consenso 0, a linha de base antes de qualquer atualização.

Eu precisava confiar nas seis pessoas da Cerimônia? A configuração foi projetada para que você só precisasse que uma delas fosse honesta. Cada uma tinha uma parte secreta e, desde que um único participante destruísse a sua, o segredo completo nunca poderia ser reconstruído e ninguém poderia falsificar ZEC. Cinco participantes foram identificados publicamente, e um permaneceu anônimo.

O pool Sprout é o que minha carteira usa agora? Provavelmente não. Sprout foi o primeiro pool protegido, mas atualizações posteriores, como Sapling, introduziram um design protegido mais rápido, e hoje a maioria das carteiras usa pools mais recentes. Sprout ainda é importante como o trabalho que provou que transações privadas e verificáveis podiam funcionar em uma rede ativa.

O que diferenciava Sprout do Bitcoin? O Bitcoin registra todos os pagamentos em um livro-razão público, onde os valores e endereços são visíveis. Sprout adicionou transações protegidas que ocultam o remetente, o destinatário e o valor, permitindo ainda que a rede confirme que a transação é válida. Também manteve os endereços transparentes, de modo que os dois estilos coexistem na mesma cadeia.
## Teste sua compreensão

Sprout costuma ser chamado de atualização de rede com uma altura de ativação. Por que isso não está exatamente correto?

<details>
<summary>Resposta</summary>

Sprout é o lançamento original de Zcash, não uma atualização posterior. Ele está ativo desde o bloco gênese (bloco 0), em October 28, 2016, portanto não há uma altura de ativação a indicar. O mecanismo de atualização de rede surgiu mais tarde e classificou as regras de Sprout como ID de ramificação de consenso 0, a referência básica anterior a qualquer atualização.
</details>

### Recursos

[ZIP 200: Mecanismo de Atualização da Rede](https://zips.z.cash/zip-0200)

[Atualizações da rede Zcash](https://z.cash/upgrade/)

[Electric Coin Company: lançamento do Sprout da Zcash](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: O Design da Cerimônia](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk: Zcash está prestes a congelar US$ 16 milhões em seu pool de privacidade mais antigo](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### Veja também

[Pools protegidos](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Atualizações da rede Zcash](/start-here/network-upgrades)

[O que são ZEC e Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## Páginas relacionadas

- [Overwinter](/zcash-tech/overwinter): a primeira atualização de rede após Sprout.
- [Sapling](/zcash-tech/sapling): o design protegido mais rápido que sucedeu Sprout.
- [zk-SNARKs](/zcash-tech/zk-snarks): as provas que tornam as transações de Sprout privadas e verificáveis.
- [Pools protegidos](/using-zcash/shielded-pools): como o pool Sprout se compara aos pools em uso atualmente.
- [NU7](/zcash-tech/nu7): a atualização que encerrou os gastos do pool Sprout.
- [Recuperação de fundos](/using-zcash/recovering-funds): contexto sobre opções para saldos antigos.

---

Série: [Índice de atualizações da rede](/start-here/network-upgrades) · Próximo: [Overwinter](/zcash-tech/overwinter)