# Recuperação privada de informações

## Em resumo

- A recuperação privada de informações, ou PIR, permite que um dispositivo busque um item do banco de dados de um servidor sem que o servidor saiba qual item foi solicitado
- Zcash precisa disso porque uma carteira privada não pode perguntar a um servidor quais transações são suas sem se revelar
- Hoje, as carteiras baixam e analisam muito mais dados do que precisam, o que é um dos principais motivos da lentidão na sincronização
- A PIR permitiria que uma carteira buscasse apenas seus próprios dados de forma privada, eliminando esse gargalo sem comprometer a privacidade
- É uma área ativa de pesquisa para Zcash, poderosa em teoria e que está sendo tornada prática para carteiras reais
- Já existe uma demonstração ao vivo: [ZecBlock Privado](https://private.zecblock.com) é o primeiro explorador de blocos de Zcash baseado inteiramente em PIR (transações, blocos e endereços)

## O problema que a PIR resolve para Zcash

Zcash oculta para quem é uma transação. Essa privacidade cria uma questão complicada: se a rede não consegue ver quais transações pertencem a você, como sua própria carteira as encontra?

Hoje, a resposta é direta. Uma carteira não pode perguntar a um servidor quais transações são minhas, porque essa pergunta revelaria exatamente o que Zcash está tentando ocultar. Então, em vez disso, a carteira baixa uma grande quantidade de dados e testa cada item localmente para ver quais pertencem a ela. Isso funciona e preserva a privacidade, mas é lento e exige muitos recursos. Essa análise é um dos principais motivos pelos quais a sincronização da carteira pode parecer lenta.

O ideal seria uma forma de a carteira pedir a um servidor exatamente os próprios dados e recebê-los sem que o servidor jamais soubesse o que foi solicitado. É exatamente isso que a recuperação privada de informações oferece.

## O que é PIR

A recuperação privada de informações é um método criptográfico que permite que um cliente leia uma entrada do banco de dados de um servidor sem revelar ao servidor qual entrada foi lida.

Imagine uma biblioteca onde você pode receber exatamente o livro que quer, mas o bibliotecário nunca fica sabendo qual livro entregou a você. Você recebe o item, e seu interesse permanece privado. A PIR é a versão matemática dessa ideia, aplicada a qualquer banco de dados.

O conceito é estudado em criptografia há décadas. Foi apresentado pela primeira vez em 1995 por Chor, Goldreich, Kushilevitz e Sudan, que descreveram a abordagem de múltiplos servidores, e a primeira versão para um único servidor veio em 1997, de Kushilevitz e Ostrovsky. Não foi algo inventado por Zcash; é um campo estabelecido que Zcash está aplicando agora a um problema real e persistente.
## Como o PIR funciona, em um primeiro nível

Há duas formas gerais de criar PIR, e a diferença é importante.

A primeira usa vários servidores. O cliente envia a cada um de vários servidores uma parte da consulta e combina as respostas localmente. Nenhum servidor isolado vê o suficiente para saber o que foi solicitado. Isso é eficiente, mas depende de os servidores não conspirarem entre si, algo difícil de garantir no mundo real.

A segunda usa um único servidor e criptografia engenhosa em vez de várias partes. Nesse caso, o cliente depende de uma ferramenta especial chamada criptografia homomórfica, e essa é a direção mais útil para implementações reais, pois não precisa de vários servidores que não conspirem entre si.

## O mecanismo: criptografia homomórfica

A criptografia homomórfica é um tipo de criptografia que permite que um servidor faça cálculos sobre dados enquanto eles permanecem criptografados. O servidor produz uma resposta criptografada correta sem nunca ver os valores subjacentes.

Esta é a ideia por trás do PIR de servidor único criado dessa forma. O cliente quer o item número três de uma lista. Ele cria uma consulta que é, na prática, um sim criptografado para a posição três e um não criptografado para todas as outras posições. Para o servidor, essa consulta é apenas ruído sem sentido; ele não consegue saber qual posição contém o sim.

Em seguida, o servidor combina seu banco de dados com essa consulta criptografada usando as propriedades especiais da criptografia homomórfica: multiplica cada item armazenado pelo sim ou não criptografado correspondente e soma os resultados. O que resulta é um único pacote criptografado que contém exatamente o item que o cliente queria, sem revelar qual era. O cliente descriptografa esse pacote e lê seu item. O servidor respondeu à pergunta sem nunca saber qual era a pergunta.

Uma versão mais forte, chamada PIR simétrica, acrescenta uma segunda garantia: o cliente só aprende o item que solicitou, sem obter informações sobre qualquer outra entrada do banco de dados. Isso protege tanto o banco de dados quanto o cliente.

## Uma análise mais detalhada para leitores técnicos

Os esquemas modernos de servidor único são construídos com base em criptografia de reticulados, mais comumente na hipótese de aprendizagem com erros. A consulta do cliente é um vetor de textos cifrados: uma criptografia de um no índice desejado e de zero nos demais índices. A criptografia é homomórfica aditivamente, portanto o servidor pode somar textos cifrados e multiplicá-los por entradas em texto claro do banco de dados sem descriptografá-los.

O servidor trata o banco de dados como uma matriz, aplica o vetor de seleção criptografado e retorna um único texto cifrado que, quando descriptografado, corresponde à linha desejada. Como a consulta é indistinguível de ruído aleatório, o servidor não obtém nenhuma informação sobre o índice.

O custo sempre foi o obstáculo histórico. De forma ingênua, o servidor precisa acessar todas as entradas do banco de dados para cada consulta, o que exige muita computação, e os textos cifrados são grandes, o que consome muita largura de banda. Pesquisas recentes enfrentam esse problema com pré-processamento: esquemas como SimplePIR e FrodoPIR permitem que o servidor prepare o banco de dados com antecedência e forneça a cada cliente uma pequena dica, transferindo boa parte do trabalho para uma fase offline, de modo que as consultas em tempo real sejam rápidas. Um benefício adicional é que as construções baseadas em reticulados também são consideradas resistentes a ataques quânticos, o que está alinhado com a iniciativa mais ampla de Zcash em direção à privacidade pós-quântica.
## PIR em Zcash

O PIR faz parte do esforço para tornar Zcash privado e rápido em grande escala.

O gargalo da varredura da carteira descrito anteriormente é o alvo. O trabalho na Valar Group está desenvolvendo técnicas de recuperação privada de informações para que uma carteira possa buscar seus próprios dados em um servidor sem que o servidor saiba quais entradas foram solicitadas. Uma aplicação concreta é verificar nullifiers de forma privada. Um nullifier é um marcador único publicado quando uma nota é gasta, que impede que os mesmos fundos sejam gastos duas vezes. Uma carteira frequentemente precisa verificar se determinado nullifier já apareceu, ou seja, se uma nota ainda não foi gasta, e fazer isso por meio de um servidor hoje pode revelar qual nota está sendo consultada. A recuperação privada de informações permite que a carteira faça essa pergunta sem revelar com qual nullifier ela se importa. Uma primeira contribuição pública é o crate [cliente-pir](https://docs.rs/crate/pir-client/0.1.0) Rust (versão 0.1.0). Ele busca provas de não pertencimento de nullifiers por meio de uma consulta YPIR de dois níveis, para que as carteiras que participam de votações protegidas não precisem baixar todo o conjunto de nullifiers. O README aponta para o projeto vote-nullifier-pir da Valar Group. Esse trabalho se soma a outros esforços de escalabilidade, incluindo Projeto Tachyon e novos softwares de nó, com o objetivo de eliminar os limites de desempenho que hoje restringem as carteiras privadas.

É importante ser franco sobre o estágio atual. Trata-se de pesquisa e engenharia em andamento, não de um recurso finalizado e lançado. O conceito está bem estabelecido e a direção está definida, mas tornar o PIR eficiente o bastante para carteiras de uso diário em dispositivos comuns é exatamente a parte difícil em que se está trabalhando agora.

## Exemplo ao vivo: ZecBlock Private

Em novembro de 2026, ZecBlock lançou **ZecBlock Private** (private.zecblock.com), uma versão de seu explorador que usa recuperação privada de informações para consultas de transações, blocos e endereços.

Este é o primeiro explorador de blocos completo de Zcash (que abrange transações, blocos e endereços) criado com PIR. Demonstrações anteriores de exploradores com PIR se limitavam a consultas mais restritas, como saldos de endereços.

### Como funcionam as consultas privadas

- A consulta (ID da transação, altura/hash do bloco ou endereço) é criptografada inteiramente no navegador antes de ser enviada.
- O servidor processa todo o conjunto de dados publicado sem saber qual registro foi solicitado.
- O servidor retorna uma única resposta criptografada que somente o navegador pode descriptografar.
- Uma busca por algo que existe é indistinguível de uma busca por algo que não existe (mesmo tamanho e formato da solicitação).

Após cada busca, o site mostra um breve resumo do que foi enviado exatamente, facilitando a inspeção da propriedade de privacidade.

### Etapas de verificação

Cada publicação de dados é assinada. O navegador verifica a assinatura de cada resultado antes de exibi-lo, para que um servidor malicioso ou com erros não possa substituir os dados por outros.

### Atualização dos dados

Novos blocos são publicados a cada poucos segundos. Os dados no explorador privado normalmente ficam a cerca de 20 segundos de diferença em relação ao explorador ZecBlock comum.

### Custos de largura de banda

O PIR é mais caro do que uma consulta normal porque o servidor precisa acessar todo o conjunto de dados:

- Consulta de transação: cerca de 1.2 MB enviados
- Consulta de endereço: cerca de 0.4 MB enviados

Esse é o custo prático para que o servidor não saiba nada sobre a consulta.

### Implementação no cliente

O cliente do navegador é um wrapper de Rust → WebAssembly (atualmente no repositório ZecBlock em `prototype/pir-browser`). Ele é construído sobre bibliotecas PIR de código aberto da Valar Group. O wrapper ainda não foi publicado como um pacote npm independente, mas isso está nos planos.

### Diferença em relação ao PIR de carteiras

ZecBlock Private demonstra o PIR para dados **públicos** da blockchain (consultar uma transação, bloco ou endereço conhecido sem revelar qual deles). Ele **não** resolve o problema mais difícil das carteiras: descobrir de forma privada quais notas pertencem a uma chave de visualização ou verificar de forma privada os nullifiers de notas não gastas. Essas continuam sendo áreas de pesquisa ativa.
## Equívocos comuns

- PIR oculta qual item você solicitou, mas não oculta necessariamente que você entrou em contato com o servidor; os metadados no nível da rede são uma questão separada
- PIR não é exclusivo do Zcash; é uma ferramenta criptográfica geral que Zcash está aplicando à privacidade das carteiras
- A sincronização mais rápida com PIR é um objetivo em desenvolvimento, não um recurso que já esteja presente nas carteiras
- Baixar tudo e fazer a varredura localmente, a abordagem atual, é privado, mas lento; o objetivo do PIR é manter a privacidade e eliminar a lentidão

## Páginas relacionadas

- [Sincronização da carteira Zcash](/zcash-tech/zcash-wallet-syncing) - por que a sincronização funciona da maneira que funciona hoje
- [Nós de carteiras leves](/zcash-tech/lightwallet-nodes) - o modelo de cliente leve que o PIR aprimoraria
- [zk-SNARKs](/zcash-tech/zk-snarks) - a outra importante ferramenta criptográfica por trás da privacidade do Zcash
- [Segurança pós-quântica](/zcash-tech/post-quantum-security) - por que os métodos baseados em reticulados são importantes para o futuro
- [Zingo 2.0 - Sincronização Pepper](/zcash-tech/pepper-sync) - um mecanismo de sincronização que faz a varredura em ordem de prioridade
- [ZecBlock](https://zecblock.com) - o principal explorador público
- [Valar Group](https://zechub.wiki/zcash-organizations/valar-group) - desenvolvedores das bibliotecas PIR usadas tanto pelo protótipo do explorador quanto pela pesquisa sobre carteiras