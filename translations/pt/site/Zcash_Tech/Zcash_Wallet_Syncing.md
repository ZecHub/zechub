<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Sincronização da carteira

> A sincronização é como uma carteira encontra seus próprios fundos protegidos. Ela é lenta porque Zcash não pode deixar um servidor fazer a busca, então cada carteira precisa fazer parte do trabalho por conta própria.

## TL;DR

- Um servidor não pode consultar um saldo protegido da mesma forma que pode fazer com Bitcoin, porque as transações protegidas ocultam seus detalhes.
- Carteiras leves baixam blocos compactos pequenos de um servidor como lightwalletd e descriptografam os dados relevantes localmente com suas chaves.
- Descriptografar e processar esses blocos leva tempo, então as carteiras usam estratégias mais rápidas para permitir que você gaste antes.
- A maioria dessas estratégias troca memória ou poder de processamento extra por velocidade.

## Por que a sincronização é difícil

Zcash usa provas de conhecimento zero para ocultar detalhes das transações de terceiros. Imagine a blockchain como uma enorme sala de correspondências cheia de caixas trancadas. Com uma moeda transparente, o funcionário pode ler as etiquetas e dizer quais caixas são suas. Com Zcash, as etiquetas ficam ocultas, então sua carteira precisa pegar suas chaves e tentar abrir as caixas discretamente, uma a uma.

Uma carteira leve não armazena a blockchain completa. Ela depende de um servidor, mas o servidor não consegue ver os detalhes das transações, então não pode responder “qual é meu saldo?”. Zcash lida com isso dividindo o trabalho:

1. **Blocos compactos.** Um servidor como lightwalletd pega os dados de um nó completo e mantém apenas o necessário para uma carteira identificar suas transações. Esses blocos compactos são muito menores do que os blocos completos.
2. **Descriptografia local.** A carteira baixa os blocos compactos e tenta descriptografar cada saída protegida com suas próprias chaves. As que são descriptografadas correspondem aos pagamentos recebidos. Isso é descriptografia por tentativa.
3. **Contabilidade local.** Para gastar uma nota, a carteira também mantém uma testemunha, uma prova de que a nota está na árvore de compromissos. Manter as testemunhas atualizadas faz parte do trabalho de sincronização.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Até mesmo os blocos compactos levam tempo para processar, principalmente quando os blocos contêm muitas transações. Cada método abaixo é uma maneira diferente de reduzir essa espera. Consulte [Nós de carteiras leves](/zcash-tech/lightwallet-nodes) para ver o lado do servidor.

## Visão geral das abordagens

| Abordagem | Ideia central | Onde aparece | Status |
|---|---|---|---|
| Varredura não linear e gasto antes da sincronização | Verificar primeiro os intervalos com maior probabilidade de conter notas que podem ser gastas | SDK de Zcash Android (recurso instável), [Sincronização Pepper](/zcash-tech/pepper-sync) de Zingo | Pepper Sync foi publicado; o recurso do SDK ainda estava em desenvolvimento no README |
| Slipstream | Busca paralela de blocos, árvore de compromissos esparsa e persistência write-behind | Publicado pela Znewco, a empresa por trás de Zodl (AGPL-3.0) | Publicado; os benchmarks são autorrelatados |
| Warp Sync | Descriptografia por tentativa reimplementada, atualizações de testemunhas mais baratas e filtro de spam no servidor | Ywallet e Zkool (“Warp Sync 2”) | Ywallet não tem mais manutenção; as afirmações de Zkool são próprias |
| Blaze Sync | Verificar a partir do bloco mais recente em direção ao passado e executar as etapas de sincronização em paralelo | Zecwallet | Histórico: seu mantenedor se afastou em 2022 |
| DAGSync | Seguir a cadeia de gastos de notas conhecidas em direção às notas atuais não gastas | Proposta de Jack Grigg (str4d), julho de 2022 | Proposta; não há confirmação de lançamento |
| Recuperação oblivious | Buscar apenas seus próprios dados, ocultando o que você pediu | [PIR](/zcash-tech/private-information-retrieval), [Táquion](/zcash-tech/project-tachyon), OMR | Pesquisa |
## Gasto antes da sincronização e varredura não linear

O gasto antes da sincronização permite gastar fundos pouco depois de abrir a carteira, sem esperar pela sincronização completa. Isso funciona por meio da varredura de blocos em uma ordem não linear. Em vez de processar a cadeia do bloco mais antigo para o mais recente, a carteira varre vários intervalos, geralmente procurando transações recentes enquanto os blocos mais antigos ainda estão sendo baixados. Se encontrar uma nota recente não gasta, ela poderá ser gasta imediatamente. O custo é um pouco mais de memória e poder de processamento.

O README do SDK Zcash Android lista um algoritmo de “Gasto antes da sincronização” entre seus recursos instáveis, informa que seu processador de blocos compactos lida com blocos do servidor lightwalletd em ordem não linear e diz que o recurso ainda está em desenvolvimento. O mesmo README contém um aviso de fim de suporte que identifica a versão 4.0.0 como a versão final do SDK; portanto, confira qual SDK sua carteira usa.

No Zingo, [Sincronização Pepper](/zcash-tech/pepper-sync) é uma implementação publicada da ideia. Seu crate atribui prioridades aos intervalos de blocos e faz a varredura primeiro dos intervalos de maior prioridade; além disso, pode ser pausado e retomado.

## Slipstream

Slipstream é um mecanismo de sincronização de código aberto para carteiras light de Zcash, escrito em Rust e mantido pela Znewco, Inc. (Zcash Open Development Lab), sob a organização zodl-inc no GitHub. Ele deixa a criptografia e a lógica da carteira a cargo de crates librustzcash não modificados e cuida da orquestração: busca paralela de blocos, uma árvore esparsa de compromissos, persistência write-behind, acompanhamento da ponta da cadeia e política de transporte Tor. Seu README diz que ele produz o mesmo banco de dados da carteira que o caminho de referência.

O README inclui benchmarks de uma carteira em quatro dispositivos. Em um MacBook Pro com chip M4, ele registra uma sincronização em cerca de 20 segundos, contra 22 minutos e 30 segundos com o SDK de referência; em um iPad de 2016, 4 minutos e 43 segundos, contra 1 hora e 4 minutos. Essas são medições do próprio projeto, não testes independentes, e dependem da carteira e do dispositivo. O projeto é licenciado sob AGPL-3.0-only, com licenças comerciais disponíveis.

Separadamente, um boletim informativo de ZecHub, de 25 de junho de 2026, informou que Zodl 3.6.0 sincroniza carteiras novas a partir da ponta atual da cadeia e ignora varreduras desnecessárias.
## Sincronização Warp

Warp é um mecanismo de sincronização do desenvolvedor de Ywallet, Hanh, anunciado em acesso antecipado no Zcash Community Forum em 6 de setembro de 2024 para substituir o mecanismo de Ywallet. De acordo com essas publicações, ele reimplementou a descriptografia de tentativa, parou de enviar e calcular hashes de compromissos de notas de spam apenas para atualizar testemunhas e usa um filtro de spam no servidor que descarta transações com mais de 32 saídas. Ele também divide intervalos pesados de blocos em seções menores.

No teste do próprio autor, ele sincronizou uma carteira a partir da ativação de Sapling em cerca de 5 minutos em um Mac Air M1 com um servidor local, contra 1 hora e 26 minutos sem o filtro de spam. Um usuário do fórum relatou cerca de 8 minutos em um Intel i7 com um servidor remoto. Nesse teste, o filtro também descartou incorretamente 7 transações, o que demonstra a compensação envolvida na filtragem. Esses números são do desenvolvedor e de um usuário, não de um benchmark independente. Consulte [tópico do fórum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) e [Sincronização Warp](https://ywallet.app/warp/).

> Ywallet não é mais mantido e não será atualizado para Ironwood, portanto não é uma carteira para instalar hoje. Seu sucessor é Zkool, que se descreve como sucessor de Ywallet e diz que sincroniza com o “Warp Sync 2”. Essa alegação de velocidade é dos próprios desenvolvedores.

## Sincronização Blaze

Desenvolvido pela equipe do Zecwallet, o Blaze Sync examinava a blockchain de trás para frente, começando pelo bloco mais recente. Isso permite que a carteira encontre notas gastas antes das recebidas e disponibilize notas não gastas sem esperar pela sincronização completa. Ele também desacoplava as etapas da sincronização (baixar blocos, descriptografia de tentativa e atualização de testemunhas) e as executava em paralelo, o que consumia mais memória e CPU em troca de velocidade. Isso é histórico: em maio de 2022, o mantenedor do Zecwallet anunciou que se afastaria e disse que a carteira seria descontinuada ao longo dos 6 meses seguintes caso não surgisse uma nova equipe ([tópico do fórum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Um fork da comunidade surgiu sob a organização zingolabs em junho de 2022.

## DAGSync

DAGSync é um algoritmo de sincronização de carteira proposto por Jack Grigg (str4d) em 20 de julho de 2022. As transações de uma carteira formam um grafo acíclico direcionado (DAG): os fundos fluem de transações de origem, passam por gastos e chegam a notas não gastas. Em vez de examinar a cadeia linearmente, o DAGSync segue essa cadeia de gastos a partir de notas conhecidas em direção às notas não gastas atuais da carteira, usando descriptografia direcionada. O objetivo é fornecer mais cedo um limite inferior do saldo que possa ser gasto e apurar o saldo completo depois. Quando foi publicado, o texto dizia que a equipe principal do ECC estava trabalhando na implementação nos crates Zcash Rust. O texto não diz se ele foi lançado, e esta página não conseguiu confirmar isso. Consulte [publicação original](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>
## Blocos de 25 segundos tornam a sincronização mais lenta?

NU7 reduziu o tempo-alvo dos blocos de 75 para 25 segundos, então as carteiras veem três vezes mais blocos. Um benchmark da comunidade publicado para a proposta de 25 segundos mediu o tempo de varredura no SDK Swift da Zodl (v0.18.1-beta), em um simulador de iPhone 17, usando uma lightwalletd simulada com transações reais da mainnet. Com o mesmo número de ações de Orchard, triplicar a quantidade de blocos acrescentou cerca de 18 milissegundos (cerca de 2%) ao tempo de varredura, e o autor concluiu que o custo da varredura acompanha o número de ações, não o número de blocos. O autor foi coautor da proposta, testou em um simulador e não em hardware real, e não mediu o tempo de download; portanto, considere esse resultado limitado ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Além de uma varredura mais rápida

Mesmo com uma varredura mais rápida, a carteira ainda precisa processar muitos dados. Duas linhas de trabalho tentam evitar isso.

- **Recuperação não observável.** A Zcash Foundation estudou [Recuperação Obliviosa de Mensagens (OMR)](https://zfnd.org/oblivious-message-retrieval/) para ver se poderia resolver os problemas de desempenho recentes que afetam os usuários de carteiras. [Recuperação privada de informação](/zcash-tech/private-information-retrieval) permite que uma carteira busque um item sem que o servidor saiba qual.
- **Transferência dos detalhes de pagamento para fora da cadeia.** [Projeto Tachyon](/zcash-tech/project-tachyon) é uma proposta para deixar de usar a blockchain para entregar segredos de pagamento, de modo que as carteiras não precisem fazer tentativas de descriptografia. Ela ainda não está em operação.

A publicação da Zcash Security sobre [mensagens privadas escaláveis](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) aborda o mesmo problema. Algumas carteiras também baixam todos os dados de memo, exceto os que pertencem a um endereço, o que melhora a privacidade ao custo de recursos adicionais.

## Erros comuns

- **Presumir que o servidor sabe seu saldo.** Ele apenas entrega blocos compactos. Sua carteira os descriptografa e interpreta localmente, usando suas próprias chaves.
- **Interromper a sincronização cedo demais.** Alguns métodos disponibilizam fundos recentes para gastar antes que a sincronização termine, mas o histórico mais antigo e as notas ainda podem estar sendo carregados.
- **Comparar a sincronização de Zcash com a sincronização de uma cadeia transparente.** Um processo mais lento pode ser o custo de preservar a privacidade. A carteira realiza um trabalho que um servidor de moedas públicas faria ao ler sua conta abertamente.

## Perguntas comuns

<FaqItem q="Why does my wallet take so long to sync?">

A carteira precisa tentar descriptografar as saídas protegidas por conta própria, e o esforço depende do tamanho da cadeia, não de quantos pagamentos você recebeu. Uma carteira que ficou fechada por algum tempo tem mais dados para recuperar.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Não. O servidor envia blocos compactos e não vê quais saídas são descriptografadas para você. O que um servidor de carteira leve ainda pode observar está explicado na página [Nós de carteira leve](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Nas carteiras que fazem a varredura de forma não linear, sim, para as notas que a carteira já encontrou. O histórico mais antigo ainda pode estar sendo carregado.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Várias equipes estão trabalhando nisso, e algumas publicam benchmarks, mas esses números são dos próprios projetos. Abordagens que evitam totalmente a varredura, como a recuperação não observável e Tachyon, são pesquisas ou propostas e ainda não estão em operação.

</FaqItem>
## Páginas relacionadas

- [Nós de carteiras leves](/zcash-tech/lightwallet-nodes) - a infraestrutura lightwalletd da qual as carteiras leves dependem
- [Chaves de visualização](/zcash-tech/viewing-keys) - as chaves que as carteiras usam para detectar e descriptografar suas próprias notas
- [Sincronização Pepper](/zcash-tech/pepper-sync) - o mecanismo de sincronização do Zingo, com varredura não linear
- [Recuperação de Informação Privada](/zcash-tech/private-information-retrieval) - obter dados sem revelar o que você solicitou
- [Projeto Tachyon](/zcash-tech/project-tachyon) - uma proposta para remover a descriptografia por tentativa
- [FROST](/zcash-tech/frost) - autoridade de assinatura distribuída para ZEC protegido

## Recursos

- [Slipstream no GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: carteiras Zcash com reconhecimento de grafos](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Recuperação Obliviosa de Mensagens](https://zfnd.org/oblivious-message-retrieval/)
- [Dinheiro privado escalável precisa de mensagens privadas escaláveis](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)