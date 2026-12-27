# Como Zcash é organizado


## Em resumo

- Zcash não é construído por uma única empresa, mas por muitas organizações independentes, cada uma responsável por uma parte diferente do trabalho
- Durante a maior parte de sua história, duas organizações lideraram o desenvolvimento: a Electric Coin Company e a Zcash Foundation
- Em janeiro de 2026, toda a equipe da Electric Coin Company pediu demissão após uma disputa de governança, e o ecossistema se reorganizou em várias equipes independentes
- Hoje, o protocolo, o software de nó, as carteiras, a pesquisa, a escalabilidade e o financiamento são responsabilidade de grupos separados
- Nenhuma organização controla Zcash; a rede é de código aberto e não exige permissão, e continuou funcionando normalmente durante todas as mudanças

## Para quem é isto

- Novatos que tentam entender quem realmente desenvolve e mantém Zcash
- Qualquer pessoa confusa com os muitos nomes de organizações no ecossistema
- Colaboradores que estão decidindo com quem trabalhar ou para quem enviar uma proposta

## Por que isso importa

Entender a estrutura torna todo o resto mais fácil. Isso mostra quem mantém o código de que você depende, a quem recorrer para obter um subsídio e quem é responsável pela parte da rede que lhe interessa. Também revela uma das forças discretas de Zcash: como o trabalho está distribuído entre grupos independentes, nenhum ponto único de falha pode capturar ou paralisar o projeto.

Esta página é um mapa. Para cada organização que já tem uma página completa nesta wiki, você encontrará uma breve nota e um link para saber mais, em vez de uma repetição do que já está escrito lá.

## Como funcionava antes

Durante a maior parte da história de Zcash, duas organizações lideraram o caminho.

A Electric Coin Company lançou Zcash em 2016 e empregava grande parte da equipe principal de desenvolvimento. Ela era supervisionada pela Bootstrap, uma diretoria sem fins lucrativos criada para apoiar Zcash. A Zcash Foundation trabalhava em conjunto com ela como uma organização independente sem fins lucrativos, com foco na gestão do protocolo e no desenvolvimento de um nó independente. Ambas eram financiadas em grande parte por uma parcela da recompensa por bloco reservada ao desenvolvimento.

Essa estrutura de dois pilares se manteve por anos, mas dependia desse financiamento compartilhado e de as duas organizações permanecerem alinhadas. À medida que o financiamento original para o desenvolvimento evoluiu e seu futuro a longo prazo se tornou menos certo, a questão de como pagar pelo trabalho contínuo ganhou urgência. Essa questão do financiamento está por trás de boa parte do que mudou em seguida e é um dos motivos pelos quais algumas equipes agora buscam capital externo, enquanto outras dependem de subsídios.
## A reorganização de 2026

Em janeiro de 2026, a estrutura mudou drasticamente. Em 7 de janeiro, Electric Coin Company diretor executivo Josh Swihart anunciou no X que toda a equipe da empresa havia renunciado.

Bootstrap era uma organização sem fins lucrativos criada em 2020 para governar a Electric Coin Company, que se tornou sua subsidiária integral. O desacordo entre a equipe da empresa e esse conselho foi se acumulando ao longo do tempo e envolveu várias questões, incluindo a direção da organização, como o desenvolvimento deveria ser financiado e o futuro da carteira Zashi, que a equipe queria transferir para uma empresa privada para captar capital externo. Swihart descreveu a saída como uma demissão construtiva, termo jurídico que significa que as condições foram alteradas tão severamente que a renúncia foi efetivamente forçada, e afirmou que a maioria do conselho havia se afastado da missão de Zcash.

Para ser justo, o outro lado do relato também importa. Bootstrap apresentou o conflito como uma questão de governança e conformidade jurídica de organizações sem fins lucrativos. O fundador de Zcash, Zooko Wilcox, defendeu publicamente os membros do conselho mencionados na disputa, dizendo que havia trabalhado com eles por muitos anos e os considerava pessoas de grande integridade, deixando claro, ao mesmo tempo, que não estava tomando partido na própria divergência.

Duas coisas não estavam em disputa. Nenhuma das partes alegou qualquer conduta criminosa, portanto, tratava-se de uma divergência corporativa e de governança, e não de um caso jurídico. E a própria rede Zcash não foi afetada: permaneceu de código aberto, sem necessidade de autorização, segura e totalmente operacional durante todo o período, um ponto enfatizado aos usuários tanto por Swihart quanto por Wilcox.

O que se seguiu foi uma reorganização, não um colapso. A antiga equipe da empresa formou posteriormente a ZODL, ainda em 2026, e, separadamente, três ex-membros do conselho da Bootstrap fundaram a Sovright. O desenvolvimento passou a ter uma estrutura mais distribuída, envolvendo várias equipes independentes.

As declarações aqui descritas foram feitas publicamente no X em 7 de janeiro de 2026 por Josh Swihart (@jswihart) e Zooko Wilcox (@zooko), e as publicações originais podem ser lidas na íntegra.

## Quem desenvolve Zcash atualmente

Hoje, o trabalho está distribuído entre organizações independentes, cada uma responsável por uma área bem definida.

### As duas organizações resultantes da divisão de 2026

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **ZODL** | The Zcash Open Development Lab, formed by the former Electric Coin Company team and led by Josh Swihart. It raised more than twenty five million dollars from outside investors and works on core protocol development, including the Halo 2 proving system that powers Zcash's newest shielded transactions, and on the ZODL wallet, a shielded by default mobile wallet formerly called Zashi. | 0 |
| **Sovright** | A nonprofit formed by three former Bootstrap board members. It focuses on tools and support for the ecosystem, and built Argos, a tool to help early users recover funds stranded in an old, unmaintained wallet. | 1 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZODL**

The Zcash Open Development Lab, formed by the former Electric Coin Company team and led by Josh Swihart. It raised more than twenty five million dollars from outside investors and works on core protocol development, including the Halo 2 proving system that powers Zcash's newest shielded transactions, and on the ZODL wallet, a shielded by default mobile wallet formerly called Zashi.

2

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Sovright**

A nonprofit formed by three former Bootstrap board members. It focuses on tools and support for the ecosystem, and built Argos, a tool to help early users recover funds stranded in an old, unmaintained wallet.

3

</div>

</div>

### Gestão do Protocolo, pesquisa e software de nó

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **Zcash Foundation** | Maintains Zebra, the Rust node that becomes the network's primary node as the older zcashd client is retired. It also stewards the Zcash GitHub organization, the z.cash website, and the main Zcash account on X, and partners with ZecHub to help manage some of those assets. | 4 |
| **Shielded Labs** | An independent, donation-funded nonprofit based in Switzerland. It focuses on research and long term sustainability, including the network sustainability mechanism that funds future development and the Crosslink work on adding proof of stake finality to Zcash, and it funded the security audit that discovered the Orchard pool vulnerability in 2026. | 5 |
| **Electric Coin Company** | Remains part of the history as the organization that created and launched Zcash in 2016. | 6 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Foundation**

Maintains Zebra, the Rust node that becomes the network's primary node as the older zcashd client is retired. It also stewards the Zcash GitHub organization, the z.cash website, and the main Zcash account on X, and partners with ZecHub to help manage some of those assets.

7

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded Labs**

An independent, donation-funded nonprofit based in Switzerland. It focuses on research and long term sustainability, including the network sustainability mechanism that funds future development and the Crosslink work on adding proof of stake finality to Zcash, and it funded the security audit that discovered the Orchard pool vulnerability in 2026.

8

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Electric Coin Company**

Remains part of the history as the organization that created and launched Zcash in 2016.

9

</div>

</div>

### Escalabilidade e criptografia

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **Project Tachyon** | A scaling effort led by cryptographer Sean Bowe. It proposes a new way for wallets to sync with the blockchain, called oblivious synchronization, that shrinks transactions and, as a side effect, moves Zcash toward post-quantum privacy. | 10 |
| **Valar Group** | A cryptography research and engineering lab working on the Zcash protocol for private, post-quantum digital cash at scale. It collaborates closely with Project Tachyon on the scaling and quantum work. | 11 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Project Tachyon**

A scaling effort led by cryptographer Sean Bowe. It proposes a new way for wallets to sync with the blockchain, called oblivious synchronization, that shrinks transactions and, as a side effect, moves Zcash toward post-quantum privacy.

12

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Valar Group**

A cryptography research and engineering lab working on the Zcash protocol for private, post-quantum digital cash at scale. It collaborates closely with Project Tachyon on the scaling and quantum work.

13

</div>

</div>

### Organizações regionais e comunitárias

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **Obscura Labs** | An independent organization registered in Nigeria, focused on Africa and emerging markets, building infrastructure and adoption pathways. | 14 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Obscura Labs**

An independent organization registered in Nigeria, focused on Africa and emerging markets, building infrastructure and adoption pathways.

15

</div>

</div>

### Educação

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **ZecHub** | A decentralized education hub for Zcash. Community members work together to create, validate, and promote content that helps people understand the ecosystem and learn how to participate, through tutorials, wiki documentation, a podcast, and a weekly newsletter. The wiki you are reading now is part of ZecHub, and the Zcash Foundation partners with it to help manage some community resources. | 16 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZecHub**

A decentralized education hub for Zcash. Community members work together to create, validate, and promote content that helps people understand the ecosystem and learn how to participate, through tutorials, wiki documentation, a podcast, and a weekly newsletter. The wiki you are reading now is part of ZecHub, and the Zcash Foundation partners with it to help manage some community resources.

17

</div>

</div>

### Financiamento

<div className="hidden md:block">

| Organization | What it does | Read more |
| --- | --- | --- |
| **Zcash Community Grants** | Funds independent contributors and community projects from a portion of the block reward, spreading work across many teams beyond the core organizations. | 18 |
| **Financial Privacy Foundation** | Supports the Zcash ecosystem and community projects. | 19 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Community Grants**

Funds independent contributors and community projects from a portion of the block reward, spreading work across many teams beyond the core organizations.

20

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Financial Privacy Foundation**

Supports the Zcash ecosystem and community projects.

21

</div>

</div>

Todas essas organizações mantêm repositórios de código aberto, para que qualquer pessoa possa ler, verificar e aproveitar seu trabalho. E as organizações não contam toda a história. Muitas contribuições significativas vêm de indivíduos e de empresas contratadas, financiadas por meio de subsídios, e não apenas das organizações centrais. Junto delas estão equipes de carteiras, comunidades regionais, desenvolvedores independentes e investidores que detêm e apoiam ZEC sem desenvolver o protocolo. A lista acima é a espinha dorsal, não o quadro completo.
## Por onde começar como recém-chegado

A organização que importa para você depende do que você quer fazer.

<div className="hidden md:block">

| If you want to… | Look to |
| --- | --- |
| To use Zcash, you want a wallet | ZODL and its wallet are a natural starting point |
| To run a node or understand the network software | The Zcash Foundation and its Zebra node |
| To fund a project or contribute paid work | Zcash Community Grants |
| To follow research and the future of the protocol | Shielded Labs, Project Tachyon, and the Valar Group |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**To use Zcash, you want a wallet**

ZODL and its wallet are a natural starting point.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**To run a node or understand the network software**

The Zcash Foundation and its Zebra node.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**To fund a project or contribute paid work**

Zcash Community Grants.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**To follow research and the future of the protocol**

Shielded Labs, Project Tachyon, and the Valar Group.

</div>

</div>

## Continue aprendendo

Esta wiki existe para ajudar você a se aprofundar, então o melhor próximo passo é continuar lendo. Alguns bons tópicos para quem está começando:

- [O que são ZEC e Zcash](/start-here/what-is-zec-and-zcash) para conhecer o básico da rede e da moeda
- [Guia para novos usuários](/start-here/new-user-guide) para um primeiro guia passo a passo sobre como usar Zcash
- [Pools protegidos](/using-zcash/shielded-pools) para saber como Zcash mantém as transações privadas
- [A catraca](/zcash-tech/the-turnstile) para saber como a oferta da moeda permanece verificável
- [Ironwood](/zcash-tech/ironwood) para conhecer o pool blindado para o qual a rede está migrando
- [Atualizações da Rede](/start-here/network-upgrades) para saber como Zcash muda ao longo do tempo
- [zk-SNARKs](/zcash-tech/zk-snarks) para conhecer a criptografia por trás da privacidade

Cada página contém links para outras, então você pode seguir o fio até onde quiser.

## Equívocos comuns

- Zcash não pertence a nenhuma empresa nem é controlado por ela, e nenhuma organização pode, sozinha, alterar ou interromper a rede
- A disputa de 2026 não afetou a rede, os fundos nem a privacidade, foi um desacordo organizacional, e o protocolo funcionou normalmente durante todo o período
- A saída da equipe da Electric Coin Company não encerrou Zcash, o trabalho foi transferido para novas organizações independentes
- Ter muitas organizações é uma força, não uma fraqueza, elimina pontos únicos de falha e mantém o projeto resiliente
- Possuir ou promover ZEC não é o mesmo que desenvolver Zcash, investidores e evangelistas fazem parte da comunidade, mas são distintos das equipes que desenvolvem o protocolo