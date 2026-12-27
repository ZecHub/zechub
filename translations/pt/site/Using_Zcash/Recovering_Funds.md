# Recuperação de fundos de carteiras Zcash

> **NU7 ativada na Mainnet em 6 de novembro de 2026 (UTC), no bloco 3.543.405.** Ela proíbe transações da versão 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), e os fundos Sprout só podem ser gastos em transações da versão 4, então o caminho de migração para sair do pool Sprout legado não funciona mais.
>
> **Sprout agora está congelado no gelo.** As ferramentas existentes não conseguem mais mover fundos Sprout para Sapling, endereços transparentes ou qualquer outro destino. ZIP 2003 não queima fundos Sprout e deixa aberta a possibilidade de um método de recuperação futuro, mas nenhum está planejado no momento. Se você tem chaves Sprout, mantenha-as em segurança.

O caminho de recuperação que funciona depende do que você ainda tem e de onde os fundos estão. Frases semente, chaves de gastos, chaves de visualização e arquivos de carteira não são intercambiáveis. Uma frase semente pode derivar chaves de carteira para muitas carteiras, mas não substitui todas as chaves legadas ou arquivos de carteira. Uma chave de visualização pode revelar atividade blindada, mas não pode autorizar um gasto.

## Segurança e responsabilidade

É fundamental que os usuários entendam os riscos envolvidos ao lidar com chaves privadas e mantenham essas chaves protegidas contra acesso não autorizado. A segurança dos fundos depende da responsabilidade do usuário de proteger suas chaves privadas. A recuperação depende de ter a autoridade de gastos correta e um caminho compatível atualmente para o pool que contém os fundos. Mantenha o material de recuperação em sigilo e nunca compartilhe frases semente, chaves de gastos ou arquivos de carteira com alguém em quem você não confia.

## Comece pelo que você tem

> **Antes de começar:** primeiro determine **o que você está recuperando e qual material de recuperação ainda tem**. Uma frase semente atual de carteira ou uma chave de gastos compatível que não seja Sprout talvez só precise de uma restauração normal. Materiais antigos — como uma frase semente Zecwallet Lite, um `wallet.dat` legado ou uma chave de gastos Sapling ou Sprout independente — podem precisar de um caminho de recuperação específico.
>
> Se você acha que os fundos estão em **Sprout**, confirme que ainda tem autoridade de gastos antes de dedicar tempo à recuperação. Um endereço `zc...` ou apenas material de visualização não é suficiente para mover os fundos.
>
> **YWallet não oferece mais suporte a Zcash após Ironwood.** Use **Zkool** para restaurações comuns de fundos não Sprout, a partir de frases semente e chaves compatíveis. Use **Argos** 2.0.0 ou posterior para recuperação de Zecwallet Lite, arquivos de carteira legados e chaves de gastos Sapling independentes. Não é possível mover fundos Sprout desde NU7 (consulte a observação acima); Argos ainda identifica registros Sprout em um arquivo de carteira, mas não os verifica nem os gasta mais.
>
> Use a tabela abaixo com base **no que você realmente tem**, não na ferramenta de recuperação que lembra de ter usado.

| Você tem | Comece aqui |
| --- | --- |
| Uma frase semente ou uma **chave de gastos não Sprout** compatível de uma carteira atual ou mantida recentemente, incluindo material YWallet Zcash antigo | [Zkool](#fund-recovery-with-zkool) |
| Apenas uma **chave de visualização** | Zkool pode importar chaves de visualização compatíveis para acesso somente de leitura, mas uma chave de visualização não pode autorizar gastos de recuperação. Encontre a frase semente ou a chave de gastos correspondente. |
| Uma frase semente Zecwallet Lite de 24 palavras | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Um Zecwallet Lite ou zcashd `wallet.dat`, ou uma chave de gastos Sapling independente | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Use [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de novembro de 2026) ou posterior: é a versão NU7, e a equipe Argos pede que usuários da versão 1.6.1 ou anterior atualizem antes de fazer qualquer nova varredura. |
| Material Sprout (um saldo `zc...` em um `wallet.dat` ou uma chave de gastos Sprout) | Nenhuma ferramenta consegue movê-lo desde NU7; consulte a observação no início desta página. Mantenha-o em segurança. O caminho legado pelo sidecar no [guia completo](/research/zec-pool-migration/view) não funciona mais na Mainnet. |
| Nenhuma frase semente ou chave de gastos funcional, mas você tem um dispositivo bloqueado, esqueceu a senha ou está com um disco com defeito | [Recuperação profissional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envie uma frase semente ou chave de gastos funcional para alguém que entre em contato com você sem que você tenha solicitado. |

## Fundos blindados legados: Sprout, Sapling e Orchard

Talvez seja necessário migrar ZEC blindadas mais antigas como parte da recuperação. O caminho depende de qual pool blindado contém os fundos no momento.

### Qual caminho usar para cada pool

| Seus fundos estão em | Caminho de migração | O que fazer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (não é mais possível) | Desde a ativação de NU7 (bloco 3.543.405), não é possível mover fundos Sprout na Mainnet; consulte a observação acima. Mantenha sua chave de gastos `wallet.dat` ou Sprout em segurança. Argos 2.0.0 removeu a verificação e os gastos de Sprout, e o caminho legado pelo sidecar depende das transações da versão 4 que NU7 proíbe. |
| **Sapling** | **Sapling → Ironwood** | Não é necessário um ambiente de recuperação Sprout. Use uma carteira atual que consiga recuperar ou gastar sua conta Sapling específica e construir transações Ironwood. O suporte a Ironwood, por si só, não comprova suporte à recuperação de Sapling legado. |
| **Orchard** | **Orchard → Ironwood** | Orchard permite apenas saídas. Use o fluxo de migração de Orchard para Ironwood integrado a uma carteira compatível atual. Consulte [Fundos recuperados e o pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Fluxo de decisão com cinco perguntas

1. **É Sprout?** Uma frase semente, por si só, indica um caminho de recuperação posterior da era Sapling/Orchard, não Sprout. Um endereço `zc...` ou uma carteira restaurada que mostre um saldo Sprout indica Sprout.
2. **Que material de recuperação você tem?** Procure `wallet.dat`, o computador ou diretório de dados antigo, um backup `z_exportwallet` ou uma chave de gastos Sprout exportada. Apenas um endereço `zc...` não é suficiente.
3. **Argos ou o sidecar legado?** Para Sprout, nenhum dos dois funciona desde NU7: mantenha as chaves e pare por aqui. Para fundos transparentes, Sapling ou Orchard em um `wallet.dat`, uma frase semente ou arquivo Zecwallet Lite ou uma chave de gastos Sapling independente, use [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ou posterior.
4. **Você já tem um diretório de dados zcashd sincronizado e sem poda?** Isso só importa para o caminho legado pelo sidecar. Copie os dados existentes do nó somente após um encerramento limpo; caso contrário, o guia completo explica as opções de snapshot ou de começar do zero.
5. **Para onde vão os fundos?** **Ironwood.** Sprout passa primeiro por Sapling porque não há uma única transação direta de Sprout para Ironwood. Não pare em Sapling.

### Guia completo de migração do pool ZEC

Para consultar a referência completa de migração, incluindo caminhos de recuperação detalhados, comandos, taxas, requisitos de hardware, considerações de privacidade, solução de problemas e notas sobre as fontes, leia o guia completo.

**Versão 1.1 · Atualizado em 18 de setembro de 2026**

[Leia o ZEC guia completo de migração do pool em ZecHub](/research/zec-pool-migration/view)

## Recuperação de fundos com Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) é o sucessor mantido de YWallet, do mesmo desenvolvedor, Zcash. Ele oferece suporte a caminhos de recuperação transparentes e blindados modernos, incluindo chaves Sapling legadas, mas **não a Sprout**.

Este guia aborda duas situações:

1. **Restaurar uma conta** a partir de uma frase semente, chave privada ou chave de visualização
2. **Transferir os fundos** de uma carteira que sempre ofereceu suporte apenas a endereços transparentes

### 1) Restaurar uma conta

1. Instale Zkool pela [página de versões](https://github.com/hhanh00/zkool2/releases) e abra o aplicativo
2. Na **tela de gerenciamento de contas** (página principal), toque no botão **+** para acessar a tela **Nova conta**
3. Digite um **nome para a conta** para identificá-la
4. Ative **Restaurar conta?**. Isso mostra os campos da chave e da altura de nascimento
5. Cole sua chave em **Chave (frase semente, chave privada ou Viewing Key)**. Zkool aceita frases semente, chaves secretas Sapling, chaves estendidas transparentes e chaves de visualização compatíveis. Uma chave de visualização permite somente leitura e não pode autorizar um gasto.
6. Informe uma **altura de nascimento** para uma conta antiga. Zkool não verifica blocos anteriores a essa altura, então escolha uma altura anterior à primeira atividade da carteira se não tiver certeza. Se a altura de nascimento for muito recente, pode parecer que transações reais estão faltando.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salve a conta e sincronize-a

### Restaurar uma frase semente de outra carteira

Se a frase semente veio de uma carteira que segue ZIP 316 — incluindo ZODL (antes Zashi), Zingo ou zcashd — ative **Opções avançadas** e habilite **Usar troco interno** antes de salvar.

ZIP 316 usa um endereço interno/de troco separado. Restaurar uma dessas contas sem **Usar troco interno** pode fazer com que as saídas de troco pareçam estar faltando, mesmo que os fundos ainda existam.

Há mais dois campos em **Opções avançadas**:

- **Frase secreta extra (opcional)**, somente se a carteira original usava uma
- **Índice da conta**, se a carteira original tinha várias contas em uma mesma frase semente. Os fundos podem estar em outro índice

> **Esses dois campos só aparecem depois que uma frase semente válida é inserida no campo Chave.** Se o campo estiver vazio ou contiver uma chave privada ou de visualização, Zkool mostra apenas **Usar troco interno** e **H/W Ledger**. Cole primeiro a frase semente e depois abra as Opções avançadas.

### 2) Transferir fundos de uma carteira somente transparente

Se a carteira ou conta antiga tinha **somente ZEC transparentes**, restaure primeiro a conta, encontre todos os endereços transparentes usados e depois mova os fundos para um destino blindado atual que você controla. Não presuma que uma marca antiga de carteira sempre ofereceu suporte apenas a endereços transparentes; alguns produtos adicionaram suporte a fundos blindados em versões posteriores.

1. Restaure a conta seguindo as etapas acima
2. Abra a conta e acesse a página **Receber fundos**
3. Toque na lupa na barra superior (**Encontrar outros endereços transparentes**). Carteiras que alternam endereços, como Ledger e Exodus, geram muitos endereços transparentes a partir de uma única frase semente, e essa função encontra aqueles que têm fundos
4. **Redefina a conta e sincronize-a em seguida.** Os saldos dos endereços recém-encontrados só aparecem na próxima verificação; se você pular essa etapa, parecerá que a transferência não encontrou nada
5. Acesse a página **Enviar**. Ao lado do saldo, você encontrará três botões com ícones. Eles não têm rótulos, então passe o cursor ou pressione e segure para ver os nomes:
   - **Blindar um** (escudo contornado) move um endereço transparente por vez
   - **Blindar tudo** (escudo preenchido) move tudo de todos os endereços transparentes de uma só vez
   - **Desblindar tudo** (cadeado aberto) faz o caminho inverso, para um endereço transparente

> **Blindar um é a opção mais privada.** Blindar vários endereços em uma única transação os associa publicamente à mesma pessoa. Zkool avisa sobre isso antes de executar Blindar tudo.

6. Confira a transação e envie-a

Desblindar tudo é útil ao sacar para uma corretora que só aceita endereços transparentes. Os botões de blindagem só aparecem se a conta tiver um endereço blindado, e Desblindar tudo só aparece se ela tiver um endereço transparente.

## Zecwallet Lite e recuperação de carteiras legadas com Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) não é mais mantido e seu repositório foi arquivado. Sua derivação de frases semente é diferente da estrutura usada pelas carteiras atuais, então importar a mesma frase para uma carteira moderna pode deixar de fora fundos mantidos em endereços derivados adicionais de Zecwallet Lite. [Argos](https://argos.sovright.com), da Sovright, é um ambiente de recuperação para desktop criado para esse e outros casos de recuperação legada.

Argos lê frases semente e arquivos de carteira Zecwallet Lite, zcashd `wallet.dat` e chaves de gastos estendidas Sapling independentes, e recupera fundos transparentes, Sapling e Orchard a partir deles. Desde a versão 2.0.0, ele não verifica nem gasta mais Sprout: quando um arquivo de carteira contém registros Sprout, Argos os identifica, explica a restrição NU7 e recupera as outras chaves. Argos é uma ferramenta de recuperação, não uma carteira para uso diário: inspecione o material de origem localmente, faça a verificação e depois transfira os fundos para uma carteira mantida que você controla.

Least Authority [auditou](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) a ferramenta. A recuperação em si é gratuita. Uma doação opcional para Sovright pode ser exibida durante a transferência.

> **Nunca digite uma frase semente em um site.** O site Argos serve apenas para baixar o aplicativo e acessar o [guia do usuário](https://argos.sovright.com/guide.html). As chaves permanecem no aplicativo de desktop assinado. A validação é feita localmente com base na soma de verificação BIP-39. O campo da frase semente é limpo assim que a verificação começa. Qualquer pessoa que enviar uma mensagem pedindo essa frase "para ajudar a recuperar seus fundos" está tentando aplicar um golpe.

### Antes de abrir Argos

1. Baixe o aplicativo para desktop no [site oficial do Argos](https://argos.sovright.com) ou na [página de versões do GitHub](https://github.com/sovright/argos/releases). Confira as somas de verificação ou assinaturas quando forem publicadas.
2. Use **Argos 2.0.0 ou posterior**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de novembro de 2026) atualiza a programação de consenso para NU7, incluindo a seleção de branch da transação, a expiração e os limites de ações blindadas, e divide grandes transferências em lotes. Usuários da versão 1.6.1 ou anterior devem atualizar antes de fazer qualquer nova transferência. Se uma recuperação foi interrompida em uma versão antiga, mantenha a carteira original e os dados de recuperação antigos: a atualização não torna válidas transações antigas assinadas. Confira o status da transação salva, faça uma nova verificação e revise a proposta antes de tentar transferir os fundos novamente.
3. Trabalhe em uma máquina em que você confia. Prefira criptografia de disco completo. Não compartilhe a tela enquanto uma frase semente, frase secreta ou chave de gastos estiver visível.
4. Tenha um endereço unificado de destino pronto em uma carteira mantida que você controla, como [ZODL](https://zodl.com/). Confirme o endereço nessa carteira antes de colá-lo em Argos.

### Recuperação com frase semente

1. Abra Argos e escolha **Tenho minha frase semente de 24 palavras**. A recuperação com frase semente não precisa de um arquivo de carteira.
2. Cole a frase e clique em **Validar frase semente**. Se aparecer uma mensagem informando que a frase semente é válida, continue.
3. Informe uma [**altura do bloco de nascimento**](../using-zcash/wallet-birthday-height) ou a estimativa mais próxima de quando a carteira foi criada. Uma altura anterior demora mais, mas é mais segura do que estimar uma altura recente demais.
4. Nos controles do servidor, use a predefinição para o servidor atual ou informe URLs lightwalletd. As URLs separadas por vírgulas são testadas na ordem em que aparecem. Exemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Cole o endereço unificado de destino.
6. Clique em **iniciar verificação**. Isso pode levar minutos ou dias, dependendo da altura de nascimento. Você pode fechar e reabrir o mesmo ambiente; a verificação será retomada.
7. Quando a verificação terminar, confira os saldos, a estimativa da taxa e o destino, depois clique em **transferir**.

A transmissão de uma transferência é irreversível. Mantenha o arquivo de carteira original até que cada pool relevante tenha sido transferido e a carteira de destino mostre os fundos esperados. Quando a recuperação estiver concluída, deixe de usar os segredos legados em vez de continuar usando-os em novas atividades.

### Arquivos de carteira e chaves independentes

Na tela de boas-vindas, **Tenho um arquivo de carteira** abrange um arquivo Zecwallet Lite, um zcashd `wallet.dat` ou chaves de gastos estendidas Sapling independentes. Não é mais possível transferir fundos usando chaves de gastos Sprout independentes (consulte as observações [Sprout](#sprout-notes)).

Argos lê arquivos de carteira sem modificá-los. Se a carteira estiver criptografada, informe a frase secreta quando solicitado; ela é usada na memória e não é gravada no disco. Confira a quantidade de chaves transparentes, Sapling e Sprout antes de iniciar uma verificação.

Chaves de visualização não são aceitas para uma transferência porque não podem autorizar gastos.

### Observações sobre Sprout

Argos 1.x podia procurar notes Sprout e transferi-las para Sapling. NU7 proíbe transações da versão 4, o único formato que pode gastar fundos Sprout, então [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) removeu a verificação e os gastos de Sprout. A importação de carteiras ainda identifica registros Sprout e explica a restrição enquanto recupera as chaves compatíveis.

Se você tem fundos Sprout, mantenha o `wallet.dat`, a chave de gastos Sprout e qualquer checkpoint capaz de gastar que uma versão antiga de Argos tenha gravado. ZIP 2003 não queima fundos Sprout e mantém aberta a possibilidade de um método de recuperação futuro, embora nenhum esteja planejado.

## Fundos recuperados e o pool Ironwood

Desde que a atualização Ironwood (NU6.3) foi ativada em 28 de julho de 2026, o pool Orchard permite apenas gastos. Nenhum valor novo pode entrar nele, e o valor existente sai pela catraca para Ironwood.

Se os fundos recuperados estiverem em Orchard, mova-os para Ironwood usando o **fluxo de migração integrado da carteira atual**. Orchard permite apenas saques após NU6.3.

Zkool 6.37.0 é a versão atual desde 12 de novembro de 2026 e oferece suporte a Ironwood. Use a versão 6.35.0 ou posterior: versões anteriores não conhecem a altura de ativação da Mainnet de NU7 (bloco 3,543,405), então criam transações de acordo com as regras anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Seu projeto de migração prioriza a privacidade, mas não equivale à conformidade com ZIP 318. Outras carteiras atuais podem usar a migração em etapas no estilo ZIP 318. Siga a tela de migração atual da carteira instalada e as notas de versão, em vez de inventar um valor ou cronograma manual.

Uma migração em etapas pode usar várias transações, então a taxa total pode ser maior do que em uma transferência única.

> **Os valores da migração são públicos.** Quando o valor atravessa a catraca, o montante e a altura do bloco ficam visíveis on-chain, embora o remetente e o destinatário permaneçam blindados. Use a política de migração privada/em etapas integrada à carteira quando a privacidade for importante e, quando apropriado, use privacidade no nível da rede, como Tor ou outra camada de privacidade confiável. A privacidade de rede pode ocultar o vínculo com seu IP; ela não oculta o valor público que atravessa a catraca.

## Recuperação avançada com ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) é um projeto de recuperação **em andamento** Zingo Labs, atualmente focado em arquivos de carteira Zecwallet Lite e na migração de formatos de carteira. O README atualmente orienta os usuários que estão recuperando fundos a usar a opção de exportação **Zingolib**, enquanto o suporte mais completo ao ZeWIF ainda está sendo desenvolvido.

Considere essa ferramenta uma opção avançada para casos específicos, em vez do caminho de recuperação padrão. Para seeds Zecwallet Lite comuns, arquivos de carteira, zcashd `wallet.dat` e chaves de gastos independentes compatíveis, tente primeiro Argos. Verifique em uma carteira mantida qualquer coisa recuperada por ZExCavator antes de confiar nela.

## Recuperação profissional quando você não tem a seed

Se a seed ou a chave foi perdida, não é possível iniciar uma restauração autogerenciada. Algumas pessoas nessa situação recorrem a uma empresa profissional de recuperação para resolver senhas esquecidas, falhas de hardware ou discos ilegíveis.

Esse caminho não é igual a restaurar uma seed que você ainda tem. Não entregue uma seed funcional a ninguém que se ofereça para "recuperá-la" para você. Golpes com esse tipo de serviço são comuns.

[Unciphered](https://unciphered.com) é uma empresa que realiza esse trabalho internamente e já foi mencionada em publicações como a Wired. Ela oferece um serviço geral de recuperação de criptomoedas, não uma ferramenta específica para Zcash, e cobra pelo trabalho. ZecHub não endossa nenhuma empresa de recuperação. Se você optar por esse caminho, confirme por conta própria o domínio oficial e considere golpista qualquer pessoa que enviar uma mensagem direta primeiro.

Se você ainda tiver uma seed ou chave de gastos funcional, comece por um caminho de recuperação autogerenciado, como Zkool ou Argos, na sua própria máquina.

## YWallet não recebe mais manutenção

YWallet foi a ferramenta de recuperação recomendada nesta página por muito tempo, e muitos guias antigos ainda a indicam.

O desenvolvedor agora afirma que YWallet não oferece mais suporte a Zcash desde a atualização Ironwood e direciona os usuários de Zcash para **Zkool**, o sucessor que recebe manutenção. Preserve o material antigo de seed/chave de YWallet, mas não inicie uma nova migração de Zcash em YWallet.

Se você já tiver material de recuperação de Zcash obtido de YWallet, restaure-o em Zkool usando o caminho compatível de seed/chave descrito acima.

## Páginas relacionadas

- [Carteiras](/using-zcash/wallets) - quais carteiras são mantidas e sua prontidão para Ironwood, incluindo Argos
- [Ironwood](/zcash-tech/ironwood) - o que a atualização mudou e por que os fundos migram
- [Memorandos](/using-zcash/memos) - como funcionam os memorandos criptografados
- [Chaves de visualização](/zcash-tech/viewing-keys) - acesso somente para leitura, sem poder de gasto
- [Nós de carteira leve](/zcash-tech/lightwallet-nodes) - endpoints públicos lightwalletd que Argos pode usar
- [Argos guia do usuário](https://argos.sovright.com/guide.html) - passo a passo oficial de Sovright
- [Naomi Brockwell sobre ferramentas de recuperação](https://x.com/naomibrockwell/status/2079146521405333526) - passo a passo de Argos e uma observação sobre recuperação profissional
- [Where's My ZEC](https://cryppit.github.io/wheres-my-zec/) - rastreie uma transação ZEC por uma conversão THORChain ou pela ponte Omni NEAR (gratuito, sem chave, somente para leitura)
- [Zcash Refund Helper](https://cryppit.github.io/zec-refund-helper/) - as próprias etapas de reembolso da ponte Omni NEAR para um depósito ZEC que ela nunca creditou (gratuito, sem chave, somente para leitura)
