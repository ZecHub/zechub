<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Projeto Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal in development. Not activated, and not part of NU7 (active since Nov 6, 2026)"},{"label":"Author","text":"Sean Bowe, first published April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync that follows your activity, not the size of the chain"},{"label":"Long-term target","text":"More than 50,000 private payments per second"}]' />

## Em resumo

- Hoje, uma carteira protegida precisa tentar descriptografar uma grande parte da blockchain para encontrar os próprios pagamentos. Esse é o principal motivo pelo qual a sincronização protegida é lenta.
- Tachyon substitui isso pela **sincronização obliviosa**: a carteira busca o que precisa sem varrer tudo e sem dizer a um servidor quais partes solicitou.
- Também transfere os detalhes do pagamento da blockchain para a própria solicitação de pagamento, o que simplifica o protocolo e atribui mais responsabilidades às carteiras.
- É uma proposta, não um recurso já lançado, e exige um esforço de engenharia da dimensão da atualização Sapling.

## O problema que Tachyon resolve

Zcash oculta a quem se destina um pagamento. Esse é o objetivo, e isso cria um problema complicado: se ninguém consegue saber a quem pertence um pagamento, como a sua própria carteira encontra os seus?

No Bitcoin, isso é fácil. Os endereços são públicos, então uma carteira pode perguntar a um servidor “o que foi enviado para este endereço?” e obter uma resposta. Uma carteira Zcash não pode fazer essa pergunta, porque isso revelaria exatamente o que o pool protegido foi projetado para ocultar.

Por isso, Zcash faz algo diferente. O remetente criptografa os detalhes do pagamento e os coloca dentro da própria transação. Então, sua carteira percorre as transações na cadeia e tenta descriptografar cada uma. Quase todas as tentativas falham, e as poucas que dão certo são os seus pagamentos. Isso é chamado de **descriptografia por tentativa**. É privado e correto, mas lento.

![Hoje, uma carteira Zcash baixa todas as transações protegidas e tenta descriptografar cada uma delas, com quase todas as tentativas falhando, para encontrar os poucos pagamentos que lhe pertencem.](/content-images/tachyon-scanning-today.svg)

O problema é do que depende esse trabalho. O esforço que sua carteira despende é determinado pelo tamanho da cadeia, não pelo número de pagamentos que você recebeu. Alguém que nunca recebeu um pagamento faz quase tanto trabalho quanto alguém que os recebe diariamente. À medida que Zcash cresce, isso piora para todos. Nas palavras da proposta, “simplesmente não é escalável”.

## O que Tachyon muda

Tachyon ataca o problema pela raiz: deixa de usar a blockchain como canal de entrega dos segredos de pagamento.

Em vez disso, os detalhes de que você precisa são enviados com a própria solicitação de pagamento, fora de banda. Uma solicitação de pagamento, um URI ou um código QR carrega as informações que antes eram criptografadas na transação. Sean Bowe descreve isso como a adoção de **pagamentos fora de banda** pela primeira vez em um protocolo protegido Zcash. Quando a cadeia deixa de carregar essas informações, sua carteira não tem motivo para pesquisá-la, e o problema da descriptografia por tentativa desaparece.

Sua carteira ainda precisa conhecer o estado atual da cadeia para poder gastar. Essa é a segunda parte do projeto, a **sincronização obliviosa**: uma forma de a carteira buscar os itens específicos de que precisa sem revelar ao servidor quais itens solicitou.

![Com o Tachyon, o remetente envia os detalhes do pagamento ao destinatário por um canal externo, e a carteira usa sincronização obliviosa para recuperar apenas os dados de que precisa, em vez de examinar toda a cadeia.](/content-images/tachyon-oblivious-sync.svg)
## O que isso significaria para alguém que usa uma carteira

- **A sincronização deixa de crescer junto com a cadeia.** O tempo que sua carteira leva para se atualizar acompanharia sua própria atividade, em vez do tamanho de Zcash.
- **Os pagamentos funcionam mais como passar uma nota a alguém.** A solicitação de pagamento inclui o que o destinatário precisa, então a troca entre remetente e destinatário passa a ser mais importante do que é hoje.
- **As carteiras passam a ter mais responsabilidades.** Como a cadeia deixa de armazenar uma cópia criptografada dos detalhes dos seus pagamentos, perder os dados da carteira se torna mais grave. O backup e a recuperação deixam de ser um recurso do protocolo e passam a ser algo que o software da carteira precisa fazer corretamente.
- **Algumas peças conhecidas mudam de lugar.** Tachyon retira do protocolo central a diversificação de chaves, as chaves de visualização e os endereços de pagamento, deixando-os a cargo da camada da carteira. Essa é uma das partes de maior impacto da proposta e ainda está sendo elaborada.

## O que aconteceu desde a proposta

| Data | Evento |
|---|---|
| 2 de abril de 2025 | Sean Bowe publica a proposta, [Tachyon: Escalando o Zcash com sincronização obliviosa](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| 15 de maio de 2025 | Uma atualização, [Ação taquiônica à distância](https://seanbowe.com/blog/tachyaction-at-a-distance/), analisa as implicações para o consenso e o protocolo |
| Julho de 2026 | [Zakura](/zcash-tech/zakura-node), um nó completo desenvolvido em conjunto pela equipe da Tachyon e pela Valar Group, é lançado |
| 17 de setembro de 2026 | O escopo acordado para NU7 não inclui Tachyon ([ZIP 259](https://zips.z.cash/zip-0259)) |
| 28 de setembro de 2026 | Udon, um componente desenvolvido inicialmente para Tachyon, é lançado no Zakura Common, uma biblioteca de criptografia compartilhada ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| 6 de novembro de 2026 | NU7 é ativado no bloco 3,543,405, com blocos-alvo de 25 segundos, sem um novo formato de transação ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

O relatório de CoinDesk sobre o lançamento do Udon é cuidadoso ao falar de suas limitações: afirma que o Udon não demonstra a velocidade de Tachyon e que a atualização ainda precisa de mais desenvolvimento e de uma análise de segurança antes de poder ser considerada para ativação. O mesmo relatório apresenta a meta de longo prazo definida por Sean Bowe e Dev Ojha: mais de 50,000 pagamentos privados por segundo.

Segundo um resumo da BigGo Finance sobre declarações de Bowe e Ojha, uma fonte secundária, o plano tem três partes: provas recursivas, para que um nó verifique uma prova por bloco em vez de uma por transação blindada; a compactação do conjunto de nullifiers; e a recuperação privada de informações, para que as carteiras encontrem seus pagamentos sem revelar quais são eles. Considere isso uma descrição da intenção, não uma especificação.
## Uma análise mais detalhada para leitores técnicos

Tachyon é descrito como uma alteração compatível com versões anteriores do protocolo Orchard. Poderia ser implantado como uma atualização do pool Orchard existente ou como um pool protegido separado, acessado por meio de um [catraca](/zcash-tech/the-turnstile), o mesmo mecanismo usado por Zcash para Ironwood. A escolha afeta a implantação, não o projeto.

Ele mantém vários elementos de Orchard: a rerandomização de chaves RedPallas, compromissos de valor homomórficos e assinaturas vinculantes, além da estrutura de chaves particionada, que permite a um dispositivo delegar a geração de provas sem transferir a autoridade de gasto.

O trabalho de escalabilidade se apoia em **dados acompanhados de provas**, uma técnica na qual os dados são transmitidos junto com uma prova de sua própria correção, de modo que combiná-los com outros dados acompanhados de provas produz algo que herda e estende essas provas. É isso que permite comprimir uma grande quantidade de trabalho verificado em algo pequeno e rápido de verificar. Halo, descoberto pela equipe por trás de Zcash, foi o que tornou os dados acompanhados de provas suficientemente práticos para servir de base a esse trabalho.

O terceiro eixo são os **agregados de transações protegidas**, que mudam a forma como as alterações no estado protegido são comunicadas e têm efeitos subsequentes sobre o funcionamento da assinatura.

## Andamento do trabalho

Tachyon é uma **proposta, não uma funcionalidade lançada**. Foi indicado como candidato para NU7, mas NU7 está em andamento e contém algo diferente: blocos com intervalo-alvo de 25 segundos, uma nova divisão das taxas de transação e o fim das transações da versão 4. Nenhuma data de ativação foi definida para Tachyon, e o autor da proposta a descreve como um plano executável que exige um esforço de engenharia comparável ao de Sapling, deixando deliberadamente algumas questões mais difíceis para depois.

Trabalhos relacionados já são visíveis. [Zakura](/zcash-tech/zakura-node) antecipa algumas das mudanças no nível da rede, e a pesquisa de [recuperação de informação privada](/zcash-tech/private-information-retrieval) busca resolver o mesmo gargalo de varredura por outro ângulo.

## Equívocos comuns

- **Tachyon não está ativo.** Nenhuma carteira o utiliza hoje, e nenhuma atualização o ativou.
- **Tachyon não faz parte de NU7.** NU7 foi ativado em 6 de novembro de 2026 sem ele. Abrange blocos mais curtos, a reciclagem de taxas e o fim das transações da versão 4.
- **Tachyon não é o mesmo que Ironwood.** Ironwood foi ativado em julho de 2026 e tratou do pool Orchard e da catraca. Tachyon é uma proposta posterior separada sobre escalabilidade.
- **Tachyon não é uma redução da privacidade.** O objetivo é manter a indistinguibilidade do livro-razão e, ao mesmo tempo, eliminar o custo de escalabilidade, não trocar privacidade por velocidade.
- **A verificação de zk-SNARK nunca foi o gargalo.** A proposta deixa explícito que a parte lenta é a forma como as carteiras descobrem e coordenam o estado, não o custo de verificar provas.
- **Udon não é Tachyon.** É um componente desenvolvido para Tachyon e lançado antecipadamente dentro de um software compartilhado. Ele não ativa nada na rede.
## Glossário

| Termo | Significado |
|---|---|
| Tentativa de descriptografia | Tentar descriptografar as transações uma a uma para encontrar aquelas destinadas a você |
| Distribuição de segredo em banda | Colocar o segredo do pagamento dentro da transação na blockchain, como Zcash faz hoje |
| Pagamento fora de banda | Passar os detalhes do pagamento diretamente entre remetente e destinatário, em vez de pela cadeia |
| Sincronização obliviosa | Buscar os dados da cadeia de que uma carteira precisa sem revelar quais dados foram solicitados |
| Pro que acompanha os dados (PCD) | Dados que viajam com uma prova de sua própria correção, para que as provas possam ser combinadas e comprimidas |
| Agregado de transações protegidas | A forma de Tachyon de agrupar mudanças de estado protegidas, alterando como são comunicadas e assinadas |
| Indistinguibilidade de Ledger | A propriedade de que não é possível distinguir transações protegidas umas das outras |

## Perguntas frequentes

<FaqItem q="Will this make my wallet sync faster?">
Esse é o objetivo. O tempo de sincronização passaria a depender da sua própria atividade, em vez do tamanho da cadeia. Nada foi implementado, então ainda não há um número medido a citar.
</FaqItem>

<FaqItem q="Do I need to do anything now?">
Não. Tachyon é uma proposta. Se for adotada, será implementada por meio de uma atualização da rede, com o aviso habitual.
</FaqItem>

<FaqItem q="Does removing viewing keys mean losing the ability to share read access?">
A proposta transfere essa capacidade do protocolo principal para a camada da carteira. Como isso funcionaria na prática é uma das questões em aberto.
</FaqItem>

<FaqItem q="Is my money at risk if Tachyon ships?">
A implementação usaria uma atualização Orchard ou uma catraca, ambas projetadas para que o valor seja movimentado sob regras públicas de contabilização. A página [Ironwood](/zcash-tech/ironwood) explica como uma catraca é usada.
</FaqItem>

## Páginas relacionadas

- [Recuperação Privada de Informação](/zcash-tech/private-information-retrieval) - outra abordagem para o mesmo gargalo de varredura da carteira
- [Nó Zakura](/zcash-tech/zakura-node) - um nó desenvolvido em conjunto pela equipe Tachyon e Valar Group
- [Ironwood](/zcash-tech/ironwood) - a atualização ativada em julho de 2026, frequentemente confundida com Tachyon
- [O Torniquete](/zcash-tech/the-turnstile) - o mecanismo que Tachyon poderia usar se fosse implementado como seu próprio pool
- [Segurança pós-quântica](/zcash-tech/post-quantum-security) - trabalho de protocolo de longo prazo
- [Como o Zcash é organizado](/start-here/how-zcash-is-organized) - quem está realizando esse trabalho e como o ecossistema se articula

## Recursos

- [Tachyon: Escalando o Zcash com Sincronização Obliviosa](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, 2 de abril de 2025, a proposta original
- [Tachyaction à distância](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, 15 de maio de 2025, implicações para o consenso e o protocolo
- [Blog de Sean Bowe](https://seanbowe.com/blog/) - onde a série Tachyon é publicada
- [tachyon.z.cash](https://tachyon.z.cash/) - site do projeto
- [CoinDesk, 29 de setembro de 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon lançado no Zakura Common
- [CoinDesk, 6 de novembro de 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 entra em operação