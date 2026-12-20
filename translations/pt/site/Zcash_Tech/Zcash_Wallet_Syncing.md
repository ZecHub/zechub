<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Sincronização da carteira

> A sincronização é como uma carteira encontra seus próprios fundos blindados. Ela é lenta porque Zcash não pode deixar um servidor fazer a busca, então cada carteira precisa fazer parte do trabalho por conta própria.

## Resumo

- Um servidor não consegue consultar um saldo blindado como faz com o Bitcoin, porque as transações blindadas ocultam seus detalhes.
- Carteiras leves baixam blocos compactos pequenos de um servidor como lightwalletd e descriptografam os dados relevantes localmente com suas chaves.
- Descriptografar e processar esses blocos leva tempo, então as carteiras usam estratégias mais rápidas para permitir que você gaste antes.
- A maioria dessas estratégias troca memória ou poder de processamento extras por velocidade.

## Por que a sincronização é difícil

Zcash usa provas de conhecimento zero para ocultar os detalhes das transações de pessoas de fora. Imagine a chain como uma enorme sala de correspondência cheia de caixas trancadas. Com uma moeda transparente, o funcionário pode ler as etiquetas e dizer quais caixas são suas. Com Zcash, as etiquetas ficam ocultas, então sua carteira precisa pegar suas chaves e tentar abrir as caixas em silêncio.

Uma carteira leve não armazena a blockchain inteira. Ela depende de um servidor, mas o servidor não consegue ver os detalhes das transações, então não pode responder "qual é o meu saldo?". Zcash resolve isso dividindo o trabalho:

1. **Blocos compactos.** Um servidor como lightwalletd pega dados de um nó integral e mantém apenas o que uma carteira precisa para identificar suas transações. Esses blocos compactos são muito menores que os blocos integrais.
2. **Descriptografia local.** A carteira baixa os blocos compactos e tenta descriptografar cada saída blindada com suas próprias chaves. As que são descriptografadas são os pagamentos dela. Isso é descriptografia por tentativa.
3. **Controle local.** Para gastar uma note, a carteira também mantém um witness, uma prova de que a note está na árvore de compromissos. Manter os witnesses atualizados faz parte do trabalho de sincronização.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Uma árvore Merkle: oito transações são hashadas individualmente e depois em pares, até chegar a um único hash raiz" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Até os blocos compactos levam tempo para processar, especialmente quando os blocos contêm muitas transações. Cada método abaixo é uma forma diferente de reduzir essa espera. Consulte [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) para saber mais sobre o lado do servidor.

## Comparação das abordagens

| Abordagem | Ideia principal | Onde aparece | Status |
|---|---|---|---|
| Varredura não linear e gasto antes da sincronização | Varre primeiro os intervalos com maior probabilidade de conter notes gastáveis | SDK Zcash Android (recurso instável), Zingo[Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync foi publicado; o recurso do SDK ainda estava em desenvolvimento segundo o README |
| Slipstream | Busca paralela de blocos, árvore esparsa de compromissos e persistência write-behind | Publicado pela Znewco, empresa por trás de Zodl (AGPL-3.0) | Publicado; benchmarks relatados pela própria equipe |
| Warp Sync | Reimplementação da descriptografia por tentativa, atualizações de witnesses mais baratas e filtro de spam no servidor | Ywallet e Zkool ("Warp Sync 2") | Ywallet não é mais mantido; as alegações de Zkool são da própria equipe |
| Blaze Sync | Varre de trás para frente, a partir do bloco mais recente, e executa as etapas da sincronização em paralelo | Zecwallet | Histórico: o responsável pela manutenção se afastou em 2022 |
| DAGSync | Segue a chain de gastos de notes conhecidas até as notes não gastas atuais | Proposta de Jack Grigg (str4d), julho de 2022 | Proposta; não há confirmação de que tenha sido implementada |
| Busca oblivious | Busca apenas seus próprios dados, ocultando o que você pediu | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Pesquisa |

## Gasto antes da sincronização e varredura não linear

O gasto antes da sincronização permite que você gaste fundos logo após abrir a carteira, sem esperar pela sincronização completa. Isso funciona ao varrer blocos em uma ordem não linear. Em vez de processar a chain do mais antigo ao mais recente, a carteira varre vários intervalos, geralmente procurando transações recentes enquanto os blocos mais antigos ainda estão sendo baixados. Se encontrar uma note recente não gasta, ela fica disponível para gasto imediatamente. O custo é um pouco mais de memória e poder de processamento.

O README do SDK Zcash Android lista um algoritmo "Spend-before-Sync" entre os recursos instáveis, diz que seu processador de blocos compactos processa blocos do servidor lightwalletd em ordem não linear e informa que o recurso ainda está em desenvolvimento. O mesmo README inclui um aviso de fim de suporte que identifica a versão 4.0.0 como o lançamento final do SDK, então confira qual SDK sua carteira usa.

Zingo[Pepper Sync](/zcash-tech/pepper-sync) é uma implementação publicada dessa ideia. Seu crate atribui uma prioridade aos intervalos de blocos e varre primeiro os de maior prioridade; também pode ser pausado e retomado.

## Slipstream

Slipstream é um mecanismo de sincronização de código aberto para carteiras leves Zcash, escrito em Rust e mantido pela Znewco, Inc. (Zcash Open Development Lab) na organização zodl-inc do GitHub. Ele deixa a criptografia e a lógica da carteira a cargo de crates librustzcash sem modificações e cuida da orquestração: busca paralela de blocos, árvore esparsa de compromissos, persistência write-behind, acompanhamento do tip e política de transporte Tor. Segundo o README, ele produz o mesmo banco de dados da carteira que o caminho de referência.

O README inclui benchmarks de uma carteira em quatro dispositivos. Em um MacBook Pro com chip M4, ele relata uma sincronização em cerca de 20 segundos, contra 22 minutos e 30 segundos com o SDK de referência; em um iPad de 2016, foram 4 minutos e 43 segundos, contra 1 hora e 4 minutos. Essas são medições do próprio projeto, não testes independentes, e dependem da carteira e do dispositivo. O projeto usa a licença AGPL-3.0-only, com licenças comerciais disponíveis.

Separadamente, uma newsletter ZecHub de 25 de junho de 2026 informou que a sincronização do Zodl 3.6.0 baixa novas carteiras a partir do tip atual da chain e ignora varreduras desnecessárias.

## Warp Sync

Warp é um mecanismo de sincronização desenvolvido por Hanh, desenvolvedor de Ywallet, anunciado em acesso antecipado no Zcash Community Forum em 6 de setembro de 2024 para substituir o mecanismo do Ywallet. Segundo as publicações, ele reimplementou a descriptografia por tentativa, parou de enviar e calcular hashes de compromissos de notes de spam apenas para atualizar witnesses e usa um filtro de spam no servidor que descarta transações com mais de 32 saídas. Ele também divide intervalos pesados de blocos em seções menores.

No teste do próprio autor, a sincronização de uma carteira desde a ativação de Sapling levou cerca de 5 minutos em um Mac Air M1 com um servidor local, contra 1 hora e 26 minutos sem o filtro de spam. Um usuário do fórum relatou cerca de 8 minutos em um Intel i7 com um servidor remoto. Nesse teste, o filtro também descartou incorretamente 7 transações, o que mostra a contrapartida da filtragem. Esses números são do desenvolvedor e de um usuário, não de um benchmark independente. Consulte o [tópico do fórum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) e [Warp Sync](https://ywallet.app/warp/).

> Ywallet não é mais mantido e não receberá atualizações para Ironwood, então não é uma carteira para instalar hoje. Seu sucessor é Zkool, que se descreve como sucessor do Ywallet e diz sincronizar com "Warp Sync 2". Essa alegação de velocidade é dos próprios desenvolvedores.

## Blaze Sync

Desenvolvido pela equipe do Zecwallet, o Blaze Sync varria a blockchain de trás para frente, começando pelo bloco mais recente. Isso permite que a carteira encontre notes gastas antes das recebidas e disponibilize notes não gastas sem esperar pela sincronização completa. Também desacoplava as etapas da sincronização (baixar blocos, fazer a descriptografia por tentativa e atualizar witnesses) e as executava em paralelo, o que exigia mais memória e CPU em troca de velocidade. Este é um relato histórico: em maio de 2022, o responsável pela manutenção do Zecwallet anunciou que estava se afastando e disse que a carteira seria descontinuada nos seis meses seguintes se uma nova equipe não assumisse ([tópico do fórum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Uma bifurcação da comunidade surgiu na organização zingolabs em junho de 2022.

## DAGSync

DAGSync é um algoritmo de sincronização de carteira proposto por Jack Grigg (str4d) em 20 de julho de 2022. As transações de uma carteira formam um grafo acíclico direcionado (DAG): os fundos fluem de transações de origem, passam por gastos e chegam a notes não gastas. Em vez de varrer a chain linearmente, o DAGSync segue essa chain de gastos, partindo de notes conhecidas até as notes não gastas atuais da carteira, usando descriptografia direcionada. O objetivo é fornecer mais cedo um limite inferior gastável para o saldo e calcular o saldo completo depois. Quando a proposta foi publicada, a publicação dizia que a equipe principal do ECC estava trabalhando na implementação nos crates Zcash Rust. A publicação não informa se o recurso foi lançado, e esta página não conseguiu confirmar isso. Consulte a [publicação original](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Um grafo acíclico direcionado com cinco nós, de a a e, em que as setas apontam apenas para a frente e nunca retornam a um nó" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Blocos de 25 segundos tornam a sincronização mais lenta?

NU7 reduziu o tempo-alvo dos blocos de 75 para 25 segundos, então as carteiras veem três vezes mais blocos. Um benchmark da comunidade publicado para a proposta de 25 segundos mediu o tempo de varredura no SDK Swift do Zodl (v0.18.1-beta), em um simulador de iPhone 17, usando um lightwalletd simulado com transações reais da mainnet. Com o mesmo número de ações de Orchard, triplicar a quantidade de blocos acrescentou cerca de 18 milissegundos (aproximadamente 2%) ao tempo de varredura, e o autor concluiu que o custo da varredura acompanha o número de ações, e não o número de blocos. O autor coescreveu a proposta, testou em um simulador e não em um dispositivo real, e não mediu o tempo de download, então considere esse resultado limitado ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Além de uma varredura mais rápida

Uma varredura mais rápida ainda exige que a carteira processe muitos dados. Duas linhas de trabalho tentam evitar isso.

- **Busca oblivious.** O Zcash Foundation estudou [Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) para avaliar se isso poderia resolver os problemas recentes de desempenho que afetam usuários de carteiras. [Private information retrieval](/zcash-tech/private-information-retrieval) permite que uma carteira busque um item sem que o servidor saiba qual.
- **Mover os detalhes do pagamento para fora da chain.** [Project Tachyon](/zcash-tech/project-tachyon) é uma proposta para deixar de usar a blockchain para entregar segredos de pagamento, de modo que as carteiras não precisem mais fazer descriptografia por tentativa. Ainda não está em funcionamento.

A publicação da Zcash Security sobre [mensagens privadas escaláveis](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) apresenta o mesmo problema. Algumas carteiras também baixam todos os dados de memorandos, exceto os que pertencem a um endereço, o que melhora a privacidade ao custo de recursos adicionais.

## Erros comuns

- **Achar que o servidor sabe seu saldo.** Ele apenas entrega blocos compactos. Sua carteira os descriptografa e interpreta localmente com suas próprias chaves.
- **Interromper a sincronização cedo demais.** Alguns métodos disponibilizam fundos recentes para gasto antes de a sincronização terminar, mas o histórico mais antigo e as notes ainda podem estar sendo processados.
- **Comparar a sincronização de Zcash com a sincronização de uma chain transparente.** Um processo mais lento pode ser o custo de preservar a privacidade. A carteira faz um trabalho que um servidor de moedas públicas faria lendo sua conta abertamente.

## Perguntas comuns

<FaqItem q="Por que minha carteira demora tanto para sincronizar?">

A carteira precisa tentar descriptografar as saídas blindadas por conta própria, e o esforço acompanha o tamanho da chain, não o número de pagamentos que você recebeu. Uma carteira que ficou fechada por algum tempo tem mais dados para processar.

</FaqItem>

<FaqItem q="O servidor descobre meu saldo quando sincronizo?">

Não. O servidor envia blocos compactos e não vê quais saídas são descriptografadas para você. O que um servidor de carteira leve ainda pode observar está explicado na página [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

</FaqItem>

<FaqItem q="Posso gastar antes de a sincronização terminar?">

Nas carteiras que fazem varreduras não lineares, sim, para as notes que a carteira já encontrou. O histórico mais antigo ainda pode estar sendo carregado.

</FaqItem>

<FaqItem q="A sincronização ficará mais rápida?">

Várias equipes estão trabalhando nisso, e algumas publicam benchmarks, mas esses números são das próprias equipes. Abordagens que evitam a varredura por completo, como a busca oblivious e Tachyon, ainda estão em pesquisa ou são propostas e não estão em funcionamento.

</FaqItem>

## Páginas relacionadas

- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - a infraestrutura de lightwalletd da qual as carteiras leves dependem
- [Viewing Keys](/zcash-tech/viewing-keys) - as chaves que as carteiras usam para detectar e descriptografar suas próprias notes
- [Pepper Sync](/zcash-tech/pepper-sync) - o mecanismo de sincronização do Zingo, com varredura não linear
- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - busca de dados sem revelar o que você pediu
- [Project Tachyon](/zcash-tech/project-tachyon) - uma proposta para eliminar a descriptografia por tentativa
- [FROST](/zcash-tech/frost) - autoridade de assinatura distribuída para ZEC blindadas

## Recursos

- [Slipstream no GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: carteiras Zcash cientes de grafos](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Dinheiro privado escalável exige mensagens privadas escaláveis](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
