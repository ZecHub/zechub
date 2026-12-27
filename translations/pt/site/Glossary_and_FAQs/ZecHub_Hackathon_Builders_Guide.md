# guia para construtores do hackathon ZecHub

Um breve guia prático para criar algo que as pessoas vão usar. Ele foi escrito para quem está construindo pela primeira vez e participando de um hackathon de ZecHub ou Zcash, para desenvolvedores de outros ecossistemas que estão começando a conhecer Zcash e para qualquer pessoa que queira transformar um projeto de hackathon em algo duradouro.

## Antes de começar a construir

### Comece pelo porquê

Antes de abrir seu editor, saiba qual problema você está resolvendo e por que alguém se importaria. Um bom teste é simples: se o que você está construindo não existisse, alguém sentiria falta? Construa algo que você mesmo usaria. A privacidade é a razão pela qual Zcash existe, então entenda por que a privacidade importa para as pessoas para quem você está construindo e deixe que isso oriente o projeto inteiro.

### Aprenda primeiro sobre a stack

A surpresa mais comum para quem constrói em outras blockchains é a curva de aprendizado da infraestrutura de Zcash, não a programação. Reserve um tempo para entender como as peças se encaixam antes de projetar seu app. Comece pela stack principal, muitas vezes chamada de Z ao cubo: zebrad, um servidor leve e uma carteira. Depois, familiarize-se com as ferramentas para desenvolvedores:

1. Leia a página para desenvolvedores na wiki em [zechub.wiki/desenvolvedores](https://zechub.wiki/developers); ela é o ponto de partida recomendado
2. Explore zingolib e zingo-cli, cujas chamadas abrangem a maior parte do que um projeto precisa nas diferentes trilhas
3. Consulte librustzcash e a carteira de referência ZODL para encontrar blocos de construção de nível mais baixo
4. Para um projeto de FROST, use o frostd de Zcash Foundation e o frost-core do crates.io, e conte com a IA para ajudar com as definições, embora usar FROST com segurança ainda exija esforço e tempo de verdade

### Entenda o que significa a mainnet

Várias trilhas exigem que seu app interaja com a mainnet de Zcash. Na prática, isso significa que seu projeto, ou alguém que o utiliza, incluindo um agente de IA, envia ou recebe fundos reais na mainnet, ou cria e aprimora as ferramentas que tornam isso possível. Se seu app realiza transações, você precisa demonstrá-las na mainnet na sua inscrição.

Desenvolva na testnet enquanto estiver trabalhando. A atividade na mainnet custa ZEC de verdade e ficará cada vez mais cara com o tempo, então a testnet é o lugar recomendado para iterar. Mude para a mainnet para a demonstração final. Tenha um detalhe em mente ao projetar seu fluxo: quando os fundos chegam a um endereço protegido, sua carteira precisa escanear e encontrá-los antes que possam ser gastos, e essa varredura leva um pouco de tempo. Inclua essa breve espera no seu app, em vez de presumir que os fundos recebidos estarão prontos para uso imediatamente.

## Enquanto estiver construindo

### Mantenha a simplicidade

Uma ideia simples, bem executada, já venceu uma ideia complexa muitas vezes. Os jurados já viram um conceito básico superar um projeto mais ambicioso tecnicamente no mesmo evento, porque resolvia um problema real e era fácil de entender. Assuma menos do que acha que consegue terminar. Ignorar detalhes, definir um escopo grande demais e pular a pesquisa são erros que custam prêmios a quem constrói. Faça com que seu projeto seja fácil de entender e de executar, desde o conceito central até o primeiro comando.

### Escolha uma trilha menos concorrida

Se você quer uma competição menos concorrida, as trilhas mais difíceis muitas vezes têm menos inscrições, simplesmente porque menos pessoas tentam participar delas. A trilha de Contabilidade é uma boa opção para iniciantes que querem evitar o trabalho com transações on-chain. FROST é poderoso e pouco utilizado, e oferece uma base sólida para um projeto. A comunidade não determina o que construir, então usar uma ferramenta capaz que o ecossistema já tem, em vez de começar do zero, é uma decisão inteligente.

### Conquiste os primeiros 30 segundos

Os avaliadores formam uma impressão forte rapidamente, então a apresentação, o tema e os elementos visuais têm um peso real, assim como a originalidade da sua solução. A documentação e uma demonstração clara não são detalhes secundários. Comunicar sua ideia às vezes é mais importante do que a própria ideia, pois, se ninguém entender o que você construiu, ela não poderá ter sucesso. A avaliação tende a equilibrar profundidade técnica, experiência do usuário, originalidade e utilidade prática, e uma documentação sólida fortalece todos esses aspectos.

## Depois do hackathon

Vencer não é o fim da jornada. A vitória fortalece seu portfólio e sua reputação, abre portas na comunidade e pode levar a financiamento por meio de propostas.

1. Leve adiante um projeto sólido como proposta para a DAO ZecHub ou para Zcash Community Grants, com um roteiro, marcos e justificativa do orçamento
2. Mantenha-se ativo na comunidade no fórum, em Discord e no X
3. Participe das reuniões de P e D do Arborist, publique ideias e peça opiniões
4. Continue construindo mesmo que não vença e fique de olho no próximo hackathon

## Páginas relacionadas

- [Recursos para Desenvolvedores](/developers) - o primeiro ponto de parada para quem desenvolve em Zcash
- [Nó completo Zebra](/zcash-tech/zebra-full-node) - o nó na base da stack
- [FROST](/zcash-tech/frost) - assinaturas de limite para projetos avançados


<small>Este guia foi elaborado com base nas contribuições dos colaboradores principais de ZecHub squirrel, Dismad e Tron.</small>

<small>Este guia foi elaborado com base nas contribuições dos colaboradores principais de ZecHub squirrel, Dismad e Tron.</small>