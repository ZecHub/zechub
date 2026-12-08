# Assinatura offline protegida

> **Ideia principal:** uma carteira complementar vê o que precisa para criar e monitorar uma transação protegida. Somente a carteira de hardware tem autoridade para aprovar um gasto. Essa separação é o propósito da assinatura offline protegida.

## Resumo

- A assinatura offline mantém a chave de gasto em uma carteira de hardware e permite que uma carteira complementar online faça todo o resto.
- A carteira complementar mantém uma chave de visualização (UFVK). Ela pode ver sua atividade protegida e preparar transações, mas não pode assinar um gasto.
- As transações passam de uma carteira para a outra como um PCZT (transação parcialmente criada Zcash). O dispositivo verifica a transação, assina-a e a devolve.
- Atualmente, a assinatura offline protegida funciona com Ledger, Keystone e Hito, e os três estão se adaptando a Ironwood.

## Status por dispositivo

| Dispositivo | Carteira complementar | Conexão com a carteira complementar | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop; o antigo aplicativo Zondax está sendo descontinuado | USB ou Bluetooth | Somente Ironwood |
| Keystone 3 Pro | Zodl, Vizor, Noir | Códigos QR (isolados da rede) | Firmware 3.0.2 ou mais recente |
| Hito | A própria carteira Android de Hito | Códigos QR e Bluetooth | Em desenvolvimento |

## Por que o trabalho é dividido

Uma transação protegida é mais complexa do que uma transparente. Ela envolve notas, nulificadores, provas de conhecimento zero e assinaturas. Uma carteira de hardware tem pouca memória e capacidade de processamento, então não deve fazer tudo. A assinatura offline divide o trabalho de acordo com o que precisa ser confiável:

| Etapa | O que faz | Onde é executada |
|---|---|---|
| Construção | Seleciona as notas a gastar, define as entradas, as saídas e as taxas, deriva os nulificadores | Carteira complementar |
| Pro geração de provas | Gera a prova de conhecimento zero (Halo 2 para Orchard e Ironwood, Groth16 para Sapling) | Carteira complementar |
| Assinatura | Produz a assinatura que autoriza o gasto | Carteira de hardware |

A Pro geração de provas e a assinatura são coisas diferentes. Uma prova mostra que a transação segue as regras do protocolo. Uma assinatura mostra que o proprietário aprova essa transferência específica. A geração de provas é dispendiosa e não exige autoridade secreta. Assinar é barato e exige a chave de gasto, por isso essa tarefa cabe ao dispositivo.

![Processo de assinatura protegida a frio](/content-images/cold-signing-process.webp)
## Chaves: o que a carteira complementar pode e não pode ter

Cada pool protegido deriva suas chaves em forma de árvore a partir de uma única raiz. A autoridade para gastar e a capacidade de visualizar são dois ramos separados, e a derivação só funciona em uma direção: uma chave de visualização não pode ser convertida de volta em uma chave de gasto.

- **Chave de gasto.** Autoriza gastos. Na assinatura offline, permanece dentro da carteira de hardware e nunca é exportada.
- **Chave de visualização completa (FVK), compartilhada como uma Full Viewing Key Unificada (UFVK).** Derivada da chave de gasto. Permite que o software detecte e descriptografe a atividade protegida da carteira, incluindo pagamentos enviados, e calcule saldos. Não pode autorizar um gasto.
- **Endereços diversificados.** Muitos endereços não vinculáveis compartilham uma única chave de visualização, então gerar mais endereços não aumenta o trabalho de varredura.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Key derivation in Sapling and Orchard: a spending key branches into a spend-authorizing key and a full viewing key" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash já separa as duas no nível do protocolo, então os fabricantes de carteiras de hardware se baseiam na estrutura existente em vez de inventar a própria.

> **Ressalva de privacidade.** Uma carteira complementar que tenha a UFVK não pode roubar seus fundos, mas pode ver toda a sua atividade protegida. Ela tem autoridade de visualização, não apenas acesso a “informações públicas”. Instale software complementar em que você confia.

## Isolamento de chaves

O isolamento de chaves significa que as chaves capazes de autorizar um gasto nunca saem da carteira de hardware. Se o computador ou telefone que executa a carteira complementar for comprometido, um invasor poderá observar o que você faz ou alterar uma transação não assinada antes que ela seja assinada, mas não poderá extrair a chave de gasto do dispositivo. É por isso que o dispositivo precisa mostrar o que está prestes a assinar e verificar por conta própria, em vez de assinar qualquer coisa que a carteira complementar enviar.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="Key isolation: the companion wallet prepares the transaction, and only the hardware wallet can sign it" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: o formato de transferência

PCZT significa Transação Zcash Parcialmente Criada. É um contêiner padrão que transporta uma transação entre os participantes que a constroem, para que um computador potente possa montar e provar a transação enquanto um dispositivo com recursos limitados apenas verifica e assina.

| # | Função | O que faz |
|---|---|---|
| 1 | Criador | Inicia o PCZT com dados globais, como a versão da transação, o ID do ramo de consenso e os sinalizadores dos pools |
| 2 | Construtor | Adiciona as entradas e saídas pretendidas nos pools transparente, Sapling, Orchard ou Ironwood |
| 3 | Finalizador de E/S | Declara que as entradas e saídas estão completas, calcula os dados da assinatura de vinculação e assina gastos fictícios quando necessário |
| 4 | Atualizador | Anexa contexto para funções posteriores, como chaves de visualização, âncoras e testemunhos Merkle |
| 5 | Provador e Signatário | Geram a prova e as assinaturas. Nas versões atuais de PCZT, essas duas funções são independentes e podem ser executadas em sequência ou em paralelo |
| 6 | Combinador | Combina PCZTs quando diferentes dispositivos trabalham na mesma transação |
| 7 | Finalizador de gastos e extrator | Verifica se tudo o que é necessário está presente, remove os dados intermediários e produz a transação final pronta para ser transmitida |

Um assinante não pode aceitar um bloco de dados arbitrário e assiná-lo. Ele precisa de dados suficientes para confirmar que aquilo que assina corresponde ao que você pretende aprovar, como os valores e os endereços dos destinatários, respeitando limites rigorosos de memória e tamanho do firmware. Delegar a geração da prova também significa que o provador vê os valores das notas, os destinatários e os compromissos, embora nunca obtenha autoridade para gastar.

Duas propostas abordam a mesma limitação por ângulos diferentes: uma bolsa de pesquisa para um pipeline de geração de provas em tempo constante para carteiras de hardware de código aberto ([Subsídio #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)) e a proposta de [SeedSigner da Zcash](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381), um assinador de código aberto isolado fisicamente que transfere um PCZT através de um intervalo isolado. Ambas são propostas, não produtos disponíveis.

Uma proposta de junho de 2026 para um conjunto de testes de interoperabilidade compartilhado de PCZT não recebeu financiamento de Zcash Community Grants, então hoje não há um conjunto de testes comum entre as implementações ([tópico do fórum](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).
## Ledger

Os dispositivos Ledger têm um Elemento Seguro que mantém o material das chaves isolado do host. Um dispositivo Ledger precisa de um aplicativo para cada moeda, e Zcash já teve dois.

**Aplicativo legado: Zondax "Zcash Shielded".** Desenvolvido por Zondax, um desenvolvedor terceirizado, e usado com carteiras complementares como Zkool. Ledger anunciou que deixaria de oferecê-lo em November 5, 2026, e orientou os usuários a transferir os fundos antes dessa data. Consulte as páginas de suporte de Ledger para verificar o status atual.

**Suporte nativo: Ledger Wallet Desktop.** Desde September 2026, o Ledger Wallet Desktop oferece suporte direto a Zcash protegido, com cada transferência aprovada no dispositivo Ledger. Ele cobre apenas ZEC mantido em Ironwood. Não exibe nem gerencia fundos Orchard ou Sapling. De acordo com a página original, requer o Ledger Wallet Desktop 4.21 ou mais recente e o aplicativo do dispositivo Zcash 3.9.4 ou mais recente, e oferece suporte a transferências de protegido para protegido, proteção, desproteção e memorandos. ZEC protegido ainda não está disponível no aplicativo móvel de Ledger.

**O que sai do dispositivo.** O aplicativo Zcash Ledger pode exportar uma chave de visualização, seja uma UFVK ou uma FVK de Orchard. Ele não tem nenhuma função que retorne a chave de gasto. O computador armazena a UFVK para sincronizar e acompanhar o saldo. O dispositivo produz a assinatura de autorização de gasto, e o host recebe apenas essa assinatura. O host cuida da geração da prova, da assinatura vinculante e da montagem final.

**Compatibilidade de contas.** O aplicativo legado usava um esquema de derivação diferente para contas protegidas, portanto, suas contas Sapling não podem ser simplesmente reproduzidas pelo novo aplicativo. Por isso, a descontinuação do aplicativo legado é importante para quem o usou.

**Zkool.** Zkool é o sucessor do Ywallet, que deixou de receber atualizações, e dependia do aplicativo Zondax para se comunicar com dispositivos Ledger. As fontes que consegui consultar não dizem como Zkool se conectará a dispositivos Ledger quando o aplicativo legado deixar de existir.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone and Hito: what the companion receives and what stays on the device" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone é uma carteira de hardware isolada de redes: ela troca dados com a carteira complementar apenas por meio de códigos QR, nunca por cabo ou conexão sem fio durante a assinatura.

Quando você conecta Keystone a uma carteira complementar, como Zodl (anteriormente Zashi), a UFVK é transferida de Keystone para o aplicativo. O aplicativo a usa para localizar transações protegidas recebidas, calcular saldos e ler a atividade protegida. A frase-semente e as chaves de gasto permanecem em Keystone, e nada do que sai do dispositivo é suficiente para movimentar fundos. É por isso que esse pareamento é considerado armazenamento frio protegido.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone sends its viewing key to the companion app as a QR code" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Para gastar, a carteira complementar monta a transação e exibe um código QR não assinado. Keystone o lê, analisa, exibe os detalhes na tela para você verificar, assina e retorna o resultado assinado como um código QR para o aplicativo transmitir.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone spending flow: unsigned QR to the device, signed QR back to the app" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Para Ironwood, o guia de migração de Keystone exige o firmware 3.0.2 ou mais recente no Keystone 3 Pro, que é o firmware Cypherpunk. Depois de migrar para ele, você não pode voltar ao firmware Multi-Coin ou Bitcoin-Only. O firmware 3.0.2 adiciona a assinatura em lote de PCZT para Zcash. O guia cita Zodl 3.9.0 ou posterior, Vizor 0.0.39 ou posterior e Noir como carteiras complementares, e informa que os fundos Orchard não expiram e que não há prazo para migração. Consulte o [Guia de migração do Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07) de Keystone.
## Hito

Hito segue um modelo semelhante, mas vem com sua própria carteira Android. Ao configurar a conta de hardware, o aplicativo recebe a UFVK, o Unified Address, a impressão digital da semente ZIP-32 e a rede. A impressão digital da semente apenas identifica qual conta é qual e não permite gastar fundos. O aplicativo nunca recebe a semente nem as chaves de gasto.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito onboarding: the Android app receives the viewing key, address, seed fingerprint and network" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

De acordo com os marcos de desenvolvimento publicados por Hito, o fluxo de criação da PCZT sem assinatura, exportação, assinatura offline e importação de volta da PCZT assinada está operacional, com transporte por Bluetooth e exportação da PCZT assinada em QR BBQr. O firmware estável e um lançamento mais amplo ainda estavam em andamento quando esta página foi revisada pela última vez.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito signing flow: the app creates the PCZT, Hito signs offline, the app imports the signed PCZT" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## O que Ironwood mudou para quem assina

Ironwood (NU6.3) foi ativada em 28 de julho de 2026, no bloco 3,428,143. Trata-se de um novo pool protegido, construído com base no protocolo Orchard, com sua própria árvore de compromissos, conjunto de nullifiers e pool de valores. Orchard passou a ser usado apenas para gastos, então novos fundos protegidos vão para Ironwood. Consulte [Ironwood](/zcash-tech/ironwood) para saber o motivo.

Para as carteiras de hardware, isso significa:

- **As chaves de visualização continuam funcionando.** [ZIP 326](https://zips.z.cash/zip-0326) associa um receptor e sua chave de visualização de entrada ao protocolo Orchard, em vez de a um único pool, de modo que a mesma chave descriptografa as notas de Orchard e Ironwood. Ainda assim, carteiras e dispositivos precisaram ser atualizados para lidar com o novo pool.
- **Uma nova versão de PCZT.** De acordo com a página original, Ironwood adicionou PCZT v2 com um pacote Ironwood separado, transações da versão 6 e um novo sighash. Nesse sighash, os anchors de Orchard e Ironwood são excluídos, então o dispositivo precisa recalcular o sighash por conta própria, em vez de confiar no que o aplicativo complementar diz que está aprovando. O modelo de isolamento não muda: o dispositivo ainda retorna apenas a assinatura de autorização de gasto.
- **A migração exige muitas assinaturas.** A quantidade que passa entre os pools é pública, então as carteiras podem dividir uma migração em várias transações ao longo do tempo. Por isso, a assinatura em lote de PCZT é importante para as carteiras de hardware. O guia de Keystone descreve a opção "Migrar com privacidade" de Zodl, que divide o saldo em valores padrão e escalona as transmissões, e observa que migrar o saldo inteiro em uma única transação revela o valor total.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="How hardware wallet support moved from Sapling to Orchard to Ironwood" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>
## Perguntas comuns

<FaqItem q="Can the companion wallet spend my funds?">

Não. Ela contém uma chave de visualização, que permite ver a atividade, mas não criar a assinatura de autorização de gastos. Só a carteira de hardware pode fazer isso.

</FaqItem>

<FaqItem q="Can the companion wallet see my balance and transactions?">

Sim. Uma UFVK expõe toda a atividade protegida dos pools que abrange, incluindo pagamentos enviados. A assinatura offline protege seus fundos, não sua privacidade em relação ao aplicativo complementar.

</FaqItem>

<FaqItem q="What if my computer has malware?">

Um invasor poderia observar o que você faz ou alterar uma transação não assinada. A proteção é a tela do dispositivo: confira nela o valor e o destinatário, pois o dispositivo verifica e assina por conta própria.

</FaqItem>

<FaqItem q="Why can't the hardware wallet do everything?">

As provas protegidas precisam de mais memória e poder de computação do que um dispositivo de assinatura tem. ProA geração de provas não exige autoridade secreta, então o aplicativo complementar faz isso, e o dispositivo apenas assina.

</FaqItem>

<FaqItem q="Do I need to do anything about the Ledger app change?">

Se você usou o aplicativo legado Zondax "Zcash Shielded", Ledger disse que deixaria de oferecê-lo em 5 de novembro de 2026 e recomendou transferir os fundos antes disso. Ledger Wallet Desktop é compatível apenas com Ironwood ZEC, então consulte as páginas de suporte de Ledger antes de transferir fundos de Sapling ou Orchard.

</FaqItem>

## Recursos

- [Keystone: guia de migração do Zcash Ironwood](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: como usar seu saldo privado de ZEC no Ledger Wallet Desktop](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Um caminho a seguir para Ledger e Zcash (fórum)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: carteiras e bibliotecas atualizadas (fórum)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Candidatura a subsídio para a carteira de hardware Hito (fórum)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## Páginas relacionadas

- [Chaves de visualização](/zcash-tech/viewing-keys) - o que uma chave de visualização pode ou não fazer
- [Ironwood](/zcash-tech/ironwood) - o pool cuja adoção mudou o suporte a carteiras de hardware
- [Halo](/zcash-tech/halo) - o sistema de provas por trás de Orchard e Ironwood
- [Sincronização da carteira Zcash](/zcash-tech/zcash-wallet-syncing) - como uma carteira complementar encontra suas notas