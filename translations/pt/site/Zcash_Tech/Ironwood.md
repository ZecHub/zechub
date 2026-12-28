<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

Ironwood foi ativado na Zcash da rede principal no bloco 3,428,143 em 28 de julho de 2026 UTC, e está em operação desde então.

> **Atualização atual.** As ferramentas de migração de carteiras ainda estão mudando, então siga as orientações da sua própria carteira.

Ironwood é um Zcash [atualização da rede](../start-here/network-upgrades), formalmente NU6.3, que introduz um novo pool protegido com o mesmo nome. Um [pool protegido](../using-zcash/shielded-pools) é o conjunto de fundos cujos valores e proprietários permanecem ocultos por [criptografia de conhecimento zero](../zcash-tech/zk-snarks). Ironwood existe para conter e auditar um bug de solidez encontrado no pool protegido Orchard existente, e para oferecer à comunidade uma forma mais robusta de verificar que a oferta total de ZEC é legítima. Suas regras de consenso estão especificadas em [ZIP 258](https://zips.z.cash/zip-0258).

## Em resumo

| | |
|---|---|
| **Ativado** | Bloco 3,428,143 da rede principal, 28 de julho de 2026 (UTC) |
| **Nome formal** | NU6.3, especificado em [ZIP 258](https://zips.z.cash/zip-0258) |
| **Novo pool** | Ironwood, com a mesma estrutura de destinatários que Orchard, para que os endereços existentes possam direcionar fundos para ele |
| **Orchard** | Somente para gastos: o valor pode sair dele, mas nenhum valor novo pode entrar |
| **Notas** | As notas de Ironwood usam um formato recuperável por computação quântica ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Motivo** | Um bug de solidez no circuito Orchard, encontrado no fim de maio de 2026 (CVE-2026-54496) e corrigido em NU6.2 |
| **Exploração** | Não há evidências de que tenha sido explorado, nem de alteração na oferta total |
| **Transferência de valor** | Gradual. O valor que passa de Orchard para Ironwood é público |

## Por que isso importa

Com dinheiro transparente como o Bitcoin, qualquer pessoa pode verificar se nenhuma moeda foi falsificada lendo o registro público. O dinheiro protegido oculta os valores, então não é possível simplesmente olhar. Em vez disso, a própria criptografia precisa garantir que ninguém possa criar dinheiro em segredo. Ironwood é importante porque foi encontrado um bug nessa garantia para o pool Orchard. A atualização fecha essa brecha e permite que qualquer pessoa confirme que a oferta total de ZEC continua legítima.

É novo no Zcash? Comece por [O que são ZEC e Zcash](../start-here/what-is-zec-and-zcash) e [Pools blindados](../using-zcash/shielded-pools) e depois volte aqui.

![Fluxo de migração de valor do Ironwood: o valor sai do pool Orchard, passa pelo ponto de controle da catraca e entra no novo pool Ironwood](/content-images/ironwood-flow-8af7a58b99.webp)

## Por que Ironwood foi necessário

No fim de maio de 2026, o pesquisador independente de segurança Taylor Hornby, durante uma auditoria de protocolo para [Shielded Labs](../zcash-organizations/shielded-labs), divulgou de forma responsável um bug de solidez no pool protegido Orchard. Orchard era o pool protegido mais recente do Zcash na época, e a falha estava numa parte de curva elíptica do seu circuito de conhecimento zero, que usa o sistema de prova [Halo](../zcash-tech/halo) 2.

1. Um bug de solidez significa que a matemática que prova que uma transação é válida não oferece uma garantia completa.
2. Em teoria, um invasor poderia ter usado a falha para falsificar valor inválido dentro do pool Orchard e gastar fundos que não eram realmente seus, sem deixar nenhum rastro que um nó comum detectaria.
3. A catraca de Zcash ainda limitava o valor que poderia sair de Orchard, de modo que a oferta total não poderia ser inflada, mas a própria criptografia do pool já não garantia que todas as moedas ocultas nele fossem reais.

![O bug explicado: uma transação coloca 5 ZEC, mas a prova defeituosa ainda é aceita quando saem 7 ZEC, criando 2 ZEC do nada](/content-images/ironwood-bug-8f689d6f61.webp)

Os números acima são uma representação simplificada. A falha real estava numa parte específica da matemática do circuito, não numa contagem literal de moedas entrando e saindo. O ponto a reter é apenas que um bug de solidez pode permitir que valor seja criado dentro do pool sem ser detectado.

É importante destacar que não há evidências de que o bug tenha sido explorado, de impacto sobre os fundos dos usuários ou de que a oferta total de ZEC tenha mudado. Ele foi encontrado por meio de pesquisa de segurança e corrigido antes de qualquer dano conhecido.
## A resposta

A comunidade Zcash lançou correções em etapas, em vez de todas de uma vez.

![Cronologia da resposta ao Ironwood: a falha do Orchard é descoberta em maio de 2026, o pool é pausado em junho de 2026, o circuito é corrigido no NU6.2, e o Ironwood foi ativado no bloco 3.428.143 em 28 de julho de 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. Em 2 de junho de 2026, um soft fork de emergência desativou temporariamente as transações Orchard enquanto uma correção completa era preparada.
2. Em 3 de junho, o hard fork NU6.2 corrigiu o próprio circuito Orchard, eliminando a vulnerabilidade de solidez subjacente.
3. A atualização NU6.3, Ironwood, introduz um novo pool blindado e um ponto de verificação público para que o valor possa sair do antigo pool Orchard sob auditoria completa.

![A correção no NU6.2: a prova corrigida exige que as entradas sejam iguais às saídas, portanto uma saída válida de 5 ZEC é aceita, enquanto uma tentativa de saída de 7 ZEC é rejeitada](/content-images/ironwood-fix-bb4f70ddc9.webp)

## O que o pool Ironwood faz

NU6.2 protegeu o circuito Orchard para todas as novas transações, mas o valor criado sob as regras antigas ainda está no pool Orchard. Ironwood oferece a esse valor um destino adequado e uma forma de auditá-lo durante a movimentação.

O pool Ironwood é o pool de valor blindado criado por NU6.3 no bloco 3,428,143. Ele se baseia no circuito corrigido e usa um formato de nota recuperável em caso de ataque quântico (uma medida de compatibilidade futura: se [computadores quânticos](../zcash-tech/post-quantum-security) algum dia quebrar a criptografia de curva elíptica atual, isso permitirá que a rede verifique se uma nota recuperada corresponde a uma nota real, e não a uma falsificada. Isso não torna os gastos seguros no cenário pós-quântico, e o próprio processo de recuperação ainda não foi definido), definido em [ZIP 2005](https://zips.z.cash/zip-2005).

1. Após a ativação, o antigo pool Orchard passa a permitir somente gastos, de modo que nenhum novo valor pode entrar nele.
2. Em vez disso, o valor recém-blindado passa a fluir para Ironwood.
3. Dentro de Ironwood, as transações blindadas ZEC preservam a privacidade que oculta o remetente, o destinatário e o valor. A movimentação de ZEC de Orchard para Ironwood mostra o valor movimentado.

## A catraca

A ideia central de Ironwood é a catraca, um ponto de verificação contábil pelo qual toda moeda deve passar ao se mover do antigo pool Orchard para Ironwood.

> Uma catraca faz pelo dinheiro oculto o que uma porta de vidro faz pelo cofre de um banco. Você ainda não consegue ver o interior, mas pode contar exatamente o que entra e o que sai.

1. Os fundos que saem de Orchard são contabilizados em um ponto público de verificação antes de entrarem em Ironwood.
2. Isso permite que qualquer pessoa audite quanto ZEC é migrado, reforçando a confiança na oferta circulante real.
3. Se algum ZEC falsificado tivesse sido criado por meio do bug anterior, ele apareceria nessa contabilidade da migração.

As catracas não são novidade para Zcash. A rede já as usou antes, nos limites entre os pools Sprout, Sapling e Orchard, para que o valor movimentado entre pools continue auditável e nenhum pool possa liberar mais do que recebeu legitimamente.

As regras de consenso também exigem que o saldo de valor de Orchard nunca fique negativo, o que impede a entrada de novo valor nele.
## O que os usuários precisam fazer

As carteiras e o software de nó cuidam da maior parte disso automaticamente, mas a mudança prática é simples: ao longo do tempo, transfira os fundos blindados do antigo pool Orchard, passando pela catraca, para o pool Ironwood. Cada transferência mostra seu valor na blockchain. Algumas carteiras, como Cake Wallet, dividem o saldo em valores arredondados e distribuem as transferências ao longo do tempo para dificultar a associação entre elas. Siga as orientações do seu provedor de carteira e mantenha seu software em uma versão com suporte.

## Glossário

| Termo | Significado em linguagem simples |
|---|---|
| Pool blindado | O conjunto de fundos cujos valores e proprietários ficam ocultos pela criptografia de conhecimento zero |
| Bug de solidez | Uma falha que permite que uma transação inválida passe pela verificação da prova como se fosse válida |
| Catraca | Um ponto de controle público que contabiliza o valor que se move entre pools para que a oferta permaneça auditável |
| Somente para gastos | Um pool do qual você pode gastar, mas ao qual não pode adicionar novo valor |
| Atualização de rede (NU) | Uma alteração coordenada nas regras de consenso da Zcash, ativada em uma altura de bloco definida |
| Nota recuperável por computador quântico | Um formato de nota que permite que a rede verifique posteriormente notas recuperadas em relação a notas reais, caso computadores quânticos quebrem a criptografia atual. O processo de recuperação ainda não foi definido |

## Perguntas frequentes

<FaqItem q="Was my ZEC affected?">

Não. Não há evidências de que o bug tenha sido usado, nenhum impacto sobre os fundos dos usuários e nenhuma alteração na oferta total.

</FaqItem>

<FaqItem q="Do I need to do anything?">

Mantenha sua carteira e o software de nó em uma versão com suporte. Gastar fundos de Orchard os transfere para Ironwood, e o valor transferido é público. Algumas carteiras oferecem uma migração que envia valores padrão ao longo do tempo, dificultando a associação com seu saldo. Siga as orientações do seu provedor de carteira.

</FaqItem>

<FaqItem q="Can I leave my ZEC in Orchard?">

Os fundos em Orchard continuam sendo seus e podem sair dele quando você gasta, mas nenhum novo valor pode entrar. As fontes consultadas para esta página não indicam um prazo para a migração; por isso, consulte as orientações da sua carteira.

</FaqItem>

<FaqItem q="Is Zcash still private?">

Sim. Os pagamentos dentro de Ironwood ocultam o remetente, o destinatário e o valor, assim como os pagamentos de Orchard. O valor que se move entre pools, por exemplo, de Orchard para Ironwood, é público. Esta atualização diz respeito à integridade da oferta.

</FaqItem>

<FaqItem q="Was the bug ever exploited?">

Não há evidências de que tenha sido. Foi descoberta por meio de pesquisas de segurança, divulgada de forma responsável e corrigida antes de qualquer dano conhecido.

</FaqItem>

<FaqItem q="What happens to the old Orchard pool?">

Ele passa a ser somente para gastos. Nenhum novo valor pode entrar nele, e o valor existente é transferido para Ironwood pela catraca, onde a migração é auditada publicamente.

</FaqItem>
## Verifique sua compreensão

**Se os ZEC dentro dos pools protegidos ficam ocultos, como alguém pode confirmar que o bug Orchard não inflou secretamente a oferta total?**

Por meio da catraca. Toda moeda que sai do antigo pool Orchard é contabilizada em um ponto de verificação público ao entrar em Ironwood. Se tentasse sair mais valor do que entrou legitimamente, a contabilidade não fecharia, então qualquer moeda falsificada que o bug pudesse ter criado apareceria nesse ponto de saída.

## Recursos

- [ZIP 258: Implantação da atualização de rede NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 257: Implantação da Mitigação Temporária de Vulnerabilidade do Orchard e da Atualização de Rede NU6.2](https://zips.z.cash/zip-0257)
- [ZIP 2005: Recuperabilidade quântica do Ironwood](https://zips.z.cash/zip-2005)
- [Documentação do Ironwood](https://zcash.github.io/ironwood/)
- [ZIP 229: Formato de transação da versão 6](https://zips.z.cash/zip-0229)
- [Ironwood: Um Novo Pool Protegido para Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## Veja também

- [Atualizações da Rede Zcash](../start-here/network-upgrades)
- [Pools protegidos](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Segurança pós-quântica](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [O que são ZEC e Zcash](../start-here/what-is-zec-and-zcash)

---

Série: [Índice de atualizações da rede](../start-here/network-upgrades) · Anterior: [NU6.2](../zcash-tech/nu6-2) · Próximo: [NU7](../zcash-tech/nu7)