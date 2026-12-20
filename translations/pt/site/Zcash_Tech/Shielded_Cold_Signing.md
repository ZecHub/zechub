# Assinatura offline blindada

> **Ideia principal:** uma carteira complementar vê o que precisa para criar e monitorar uma transação blindada. Somente a carteira de hardware tem autoridade para aprovar um gasto. Essa separação é o objetivo da assinatura offline blindada.

## Resumo

- A assinatura offline mantém a chave de gastos na carteira de hardware e permite que uma carteira complementar online faça todo o resto.
- A carteira complementar guarda uma chave de visualização (UFVK). Ela pode ver sua atividade blindada e preparar transações, mas não pode assinar um gasto.
- As transações passam entre as duas como um PCZT (Transação Zcash Parcialmente Criada). O dispositivo verifica, assina e devolve a transação.
- Atualmente, a assinatura offline blindada funciona com Ledger, Keystone e Hito, e os três estão se adaptando ao Ironwood.

## Status por dispositivo

| Dispositivo | Carteira complementar | Conexão com a carteira complementar | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; o aplicativo antigo Zondax está sendo descontinuado | USB ou Bluetooth | Somente Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Códigos QR (isolados da rede) | Firmware 3.0.2 ou mais recente |
| Hito | Carteira Android própria da Hito | Códigos QR e Bluetooth | Em desenvolvimento |

## Por que o trabalho é dividido

Uma transação blindada é mais complexa do que uma transparente. Ela envolve notes, nulificadores, provas de conhecimento zero e assinaturas. Uma carteira de hardware tem pouca memória e poder computacional, então não deve fazer tudo. A assinatura offline divide o trabalho de acordo com o que precisa ser confiável:

| Etapa | O que faz | Onde é executada |
|---|---|---|
| Construção | Escolhe as notes a gastar, define entradas, saídas e taxas, deriva nulificadores | Carteira complementar |
| Geração de provas | Gera a prova de conhecimento zero (Halo 2 para Orchard e Ironwood, Groth16 para Sapling) | Carteira complementar |
| Assinatura | Produz a assinatura que autoriza o gasto | Carteira de hardware |

Gerar provas e assinar são coisas diferentes. Uma prova mostra que a transação segue as regras do protocolo. Uma assinatura mostra que o proprietário aprova essa transferência específica. A geração de provas é custosa e não requer autoridade secreta. A assinatura é simples e requer a chave de gastos, por isso deve ser feita no dispositivo.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## Chaves: o que a carteira complementar pode ou não guardar

Cada pool blindada deriva suas chaves em forma de árvore a partir de uma única raiz. A autoridade de gastos e a capacidade de visualização são dois ramos separados, e a derivação só funciona em uma direção: não é possível transformar uma chave de visualização de volta em uma chave de gastos.

- **Chave de gastos.** Autoriza gastos. Na assinatura offline, ela permanece dentro da carteira de hardware e nunca é exportada.
- **Chave de visualização completa (FVK), compartilhada como um endereço Full Viewing Key unificado (UFVK).** Derivada da chave de gastos. Ela permite que o software detecte e descriptografe a atividade blindada da carteira, incluindo pagamentos enviados, e calcule saldos. Ela não pode autorizar um gasto.
- **Endereços diversificados.** Muitos endereços não vinculáveis compartilham uma chave de visualização, então gerar mais endereços não aumenta o trabalho de varredura.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Derivação de chaves em Sapling e Orchard: uma chave de gastos se ramifica em uma chave que autoriza gastos e uma chave de visualização completa" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash já separa as duas no nível do protocolo, então os fabricantes de carteiras de hardware se baseiam na estrutura existente em vez de inventar a própria.

> **Observação sobre privacidade.** Uma carteira complementar que guarda a UFVK não pode roubar seus fundos, mas pode ver toda a sua atividade blindada. Ela tem autoridade de visualização, não apenas acesso a "informações públicas". Instale um software complementar em que você confia.

## Isolamento de chaves

Isolamento de chaves significa que as chaves capazes de autorizar um gasto nunca saem da carteira de hardware. Se o computador ou celular que executa a carteira complementar for comprometido, um invasor talvez consiga observar o que você faz ou alterar uma transação não assinada antes de ela ser assinada, mas não poderá extrair a chave de gastos do dispositivo. Por isso, o dispositivo precisa mostrar o que está prestes a assinar e verificar a transação por conta própria, em vez de assinar qualquer coisa que a carteira complementar envie.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Isolamento de chaves: a carteira complementar prepara a transação, e somente a carteira de hardware pode assiná-la" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: o formato de transferência

PCZT significa Transação Zcash Parcialmente Criada. É um contêiner padrão que transporta uma transação entre os participantes que a constroem, permitindo que um computador potente monte e gere provas para a transação enquanto um dispositivo limitado apenas verifica e assina.

| # | Função | O que faz |
|---|---|---|
| 1 | Criador | Inicia o PCZT com dados globais, como a versão da transação, o identificador do ramo de consenso e sinalizadores de pool |
| 2 | Construtor | Adiciona as entradas e saídas pretendidas nas pools transparente, Sapling, Orchard ou Ironwood |
| 3 | Finalizador de entradas e saídas | Declara que as entradas e saídas estão completas, calcula os dados da assinatura de vinculação e assina gastos fictícios quando necessário |
| 4 | Atualizador | Anexa contexto para as funções posteriores, como chaves de visualização, anchors e testemunhos de Merkle |
| 5 | Gerador de provas e signatário | Geram a prova e as assinaturas. Nas versões atuais de PCZT, essas duas funções são independentes e podem ser executadas em sequência ou em paralelo |
| 6 | Combinador | Combina PCZTs quando diferentes dispositivos trabalham na mesma transação |
| 7 | Finalizador de gastos e extrator | Verifica se tudo o que é necessário está presente, remove os dados intermediários e produz a transação final pronta para ser transmitida |

Um signatário não pode aceitar um bloco arbitrário e assiná-lo. Ele precisa de dados suficientes para confirmar que o que está assinando corresponde ao que você pretende aprovar, como os valores e os endereços dos destinatários, respeitando limites rígidos de memória e tamanho do firmware. Delegar a geração de provas também significa que quem as gera vê os valores das notes, os destinatários e os compromissos, embora nunca obtenha autoridade para gastar.

Duas propostas buscam resolver essa mesma limitação por caminhos diferentes: um subsídio de pesquisa para um pipeline de geração de provas em tempo constante para carteiras de hardware de código aberto ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) e o [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381) proposto, um signatário de código aberto isolado da rede que transmite um PCZT através de um espaço isolado. Ambas são propostas, não produtos lançados.

Uma proposta de junho de 2026 para um conjunto compartilhado de testes de interoperabilidade de PCZT não foi financiada por Zcash Community Grants, então atualmente não existe um conjunto comum de testes entre as implementações ([thread do fórum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Os dispositivos Ledger têm um Secure Element que mantém o material das chaves isolado do host. Um dispositivo Ledger precisa de um aplicativo para cada moeda, e Zcash já teve dois.

**Aplicativo antigo: "Zcash Shielded" da Zondax.** Criado por Zondax, um desenvolvedor terceirizado, e usado com carteiras complementares como Zkool. Ledger anunciou que deixaria de oferecê-lo em 5 de novembro de 2026 e orientou os usuários a transferirem os fundos antes dessa data. Consulte as páginas de suporte da Ledger para ver o status atual.

**Suporte nativo: Ledger Wallet Desktop.** Desde setembro de 2026, o Ledger Wallet Desktop oferece suporte direto a Zcash blindado, com cada transferência aprovada no dispositivo Ledger. Ele abrange somente ZEC mantido em Ironwood. Não exibe nem gerencia fundos Orchard ou Sapling. De acordo com a página original, requer o Ledger Wallet Desktop 4.21 ou mais recente e o aplicativo do dispositivo Zcash 3.9.4 ou mais recente, e oferece suporte a transferências entre endereços privados, blindagem, remoção da blindagem e memorandos. ZEC blindado ainda não está disponível no aplicativo para celular da Ledger.

**O que sai do dispositivo.** O aplicativo Ledger Zcash pode exportar uma chave de visualização, seja uma UFVK ou uma FVK Orchard. Ele não tem nenhuma função que devolva a chave de gastos. O computador armazena a UFVK para sincronizar e acompanhar o saldo. O dispositivo produz a assinatura de autorização do gasto, e o host recebe somente essa assinatura. O host cuida da geração de provas, da assinatura de vinculação e da montagem final.

**Compatibilidade de contas.** O aplicativo antigo usava um esquema de derivação diferente para contas blindadas, então não é possível reproduzir diretamente suas contas Sapling no aplicativo novo. Por isso, a descontinuação do aplicativo antigo afeta quem o usava.

**Zkool.** Zkool é o sucessor de Ywallet, que deixou de receber atualizações, e dependia do aplicativo Zondax para se comunicar com dispositivos Ledger. As fontes que consegui consultar não dizem como Zkool se conectará aos dispositivos Ledger depois que o aplicativo antigo deixar de existir.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone e Hito: o que a carteira complementar recebe e o que permanece no dispositivo" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone é uma carteira de hardware isolada da rede: ela troca dados com a carteira complementar somente por códigos QR, nunca por cabo ou conexão sem fio durante a assinatura.

Quando você conecta Keystone a uma carteira complementar como Zodl (anteriormente Zashi), a UFVK é transferida de Keystone para o aplicativo. O aplicativo a usa para encontrar transações blindadas recebidas, calcular saldos e ler a atividade blindada. A seed e as chaves de gastos permanecem em Keystone, e nada do que sai do dispositivo é suficiente para movimentar fundos. Por isso, essa combinação é considerada armazenamento offline blindado.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone envia sua chave de visualização para o aplicativo complementar como um código QR" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Para gastar, a carteira complementar cria a transação e exibe um código QR não assinado. Keystone o lê, interpreta, exibe os detalhes na tela para você verificar, assina e devolve o resultado assinado como um código QR para o aplicativo transmitir.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Fluxo de gastos de Keystone: o código QR não assinado vai para o dispositivo e o código QR assinado volta para o aplicativo" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Para Ironwood, o guia de migração da Keystone exige o firmware 3.0.2 ou mais recente no Keystone 3 Pro, que é o firmware Cypherpunk. Não é possível voltar ao firmware Multi-Coin ou Bitcoin-Only depois de migrar para ele. O firmware 3.0.2 adiciona a assinatura de lote PCZT para Zcash. O guia cita Zodl 3.9.0 ou mais recente, Vizor 0.0.39 ou mais recente e Noir como carteiras complementares, e informa que os fundos Orchard não expiram e que não há prazo para a migração. Consulte o guia de migração da Keystone[Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07).

## Hito

Hito segue um modelo semelhante, mas vem com sua própria carteira Android. Ao configurar a conta de hardware, o aplicativo recebe a UFVK, o endereço unificado, a impressão digital da seed ZIP-32 e a rede. A impressão digital da seed apenas identifica cada conta e não permite gastar. O aplicativo nunca recebe a seed nem as chaves de gastos.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Configuração inicial de Hito: o aplicativo Android recebe a chave de visualização, o endereço, a impressão digital da seed e a rede" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

De acordo com os marcos de desenvolvimento publicados por Hito, o fluxo de criação da PCZT não assinada, exportação, assinatura offline e importação de volta da PCZT assinada está operacional, com transporte Bluetooth e exportação da PCZT assinada por QR BBQr. O firmware estável e um lançamento mais amplo ainda estavam em andamento na última revisão desta página.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Fluxo de assinatura de Hito: o aplicativo cria a PCZT, Hito assina offline, e o aplicativo importa a PCZT assinada" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## O que Ironwood mudou para quem assina

Ironwood (NU6.3) foi ativado em 28 de julho de 2026, no bloco 3.428.143. É uma nova pool blindada, criada com base no protocolo Orchard, com sua própria árvore de compromissos, conjunto de nulificadores e pool de valor. Orchard passou a permitir apenas gastos, então os novos fundos blindados vão para Ironwood. Consulte [Ironwood](/zcash-tech/ironwood) para saber por quê.

Para as carteiras de hardware, isso significa:

- **As chaves de visualização continuam funcionando.** [ZIP 326](https://zips.z.cash/zip-0326) associa um receptor e sua chave de visualização de entrada ao protocolo Orchard, em vez de associá-los a uma única pool, então a mesma chave descriptografa tanto as notes de Orchard quanto as de Ironwood. Ainda foi necessário atualizar as carteiras e os dispositivos para que pudessem lidar com a nova pool.
- **Uma nova versão de PCZT.** De acordo com a página original, Ironwood adicionou PCZT v2 com um pacote Ironwood separado, transações da versão 6 e um novo sighash. Nesse sighash, os anchors Orchard e Ironwood são excluídos, então o dispositivo precisa recalcular o sighash por conta própria, em vez de confiar no que a carteira complementar diz que está sendo aprovado. O modelo de isolamento não mudou: o dispositivo ainda retorna somente a assinatura de autorização do gasto.
- **A migração exige muitas assinaturas.** O valor transferido entre pools é público, então as carteiras podem dividir uma migração em várias transações ao longo do tempo. Por isso, a assinatura de lote PCZT é importante para carteiras de hardware. O guia da Keystone descreve a opção "Migrar com privacidade" da Zodl, que divide o saldo em valores padrão e distribui as transmissões ao longo do tempo. O guia observa que migrar todo o saldo em uma transação revela o valor total.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="Como o suporte a carteiras de hardware evoluiu de Sapling para Orchard e depois para Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Perguntas frequentes

<FaqItem q="A carteira complementar pode gastar meus fundos?">

Não. Ela guarda uma chave de visualização, que permite ver a atividade, mas não criar a assinatura de autorização do gasto. Somente a carteira de hardware pode fazer isso.

</FaqItem>

<FaqItem q="A carteira complementar pode ver meu saldo e minhas transações?">

Sim. Uma UFVK revela toda a atividade blindada das pools que abrange, incluindo pagamentos enviados. A assinatura offline protege seus fundos, mas não protege sua privacidade em relação ao aplicativo complementar.

</FaqItem>

<FaqItem q="E se meu computador tiver malware?">

Um invasor poderia observar o que você faz ou alterar uma transação não assinada. A proteção está na tela do dispositivo: confira o valor e o destinatário ali, porque o próprio dispositivo verifica e assina a transação.

</FaqItem>

<FaqItem q="Por que a carteira de hardware não pode fazer tudo?">

As provas blindadas exigem mais memória e poder computacional do que um dispositivo de assinatura tem. A geração de provas não requer autoridade secreta, então a carteira complementar faz esse trabalho e o dispositivo apenas assina.

</FaqItem>

<FaqItem q="Preciso fazer algo por causa da mudança no aplicativo Ledger?">

Se você usou o aplicativo antigo Zondax "Zcash Shielded", Ledger informou que deixaria de oferecê-lo em 5 de novembro de 2026 e recomendou transferir os fundos antes dessa data. O Ledger Wallet Desktop oferece suporte somente a Ironwood ZEC, então consulte as páginas de suporte da Ledger antes de transferir fundos Sapling ou Orchard.

</FaqItem>

## Recursos

- [Keystone: guia de migração de Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: como usar seu saldo privado de ZEC no Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Um caminho a seguir para Ledger e Zcash (fórum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: carteiras e bibliotecas atualizadas (fórum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito candidatura a subsídio para carteira de hardware (fórum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Páginas relacionadas

- [Chaves de visualização](/zcash-tech/viewing-keys) - o que uma chave de visualização pode ou não fazer
- [Ironwood](/zcash-tech/ironwood) - a pool cuja adoção mudou o suporte a carteiras de hardware
- [Halo](/zcash-tech/halo) - o sistema de provas por trás de Orchard e Ironwood
- [Zcash Sincronização de carteiras](/zcash-tech/zcash-wallet-syncing) - como uma carteira complementar encontra suas notes
