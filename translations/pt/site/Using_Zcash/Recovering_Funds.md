# Zcash Recuperação de fundos de carteiras

> **NU7 ativado na Mainnet em 6 de novembro de 2026 (UTC), no bloco 3,543,405.** Ele não permite transações da versão 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), e os fundos Sprout só podem ser gastos em transações da versão 4; por isso, o caminho de migração para sair do pool Sprout legado não funciona mais.
>
> **Sprout agora está congelado no gelo.** As ferramentas existentes não conseguem mais mover fundos Sprout para Sapling, endereços transparentes ou qualquer outro destino. ZIP 2003 não queima fundos Sprout e deixa em aberto a possibilidade de um método de recuperação futuro, mas nenhum está planejado no momento. Se você tem chaves Sprout, mantenha-as em segurança.

O caminho de recuperação adequado depende do que você ainda tem e de onde estão os fundos. Frases semente, chaves de gastos, chaves de visualização e arquivos de carteira não são intercambiáveis. Uma frase semente pode gerar chaves de carteira para muitas carteiras, mas não substitui todas as chaves legadas nem todos os arquivos de carteira. Uma chave de visualização pode revelar atividades blindadas, mas não autoriza gastos.

## Segurança e responsabilidade

É fundamental que os usuários entendam os riscos envolvidos ao lidar com chaves privadas e as mantenham protegidas contra acessos não autorizados. A segurança dos fundos depende da responsabilidade do usuário de proteger suas chaves privadas. A recuperação depende de você ter a autoridade de gastos correta e de existir um caminho compatível com o pool que contém os fundos. Mantenha o material de recuperação em sigilo e nunca compartilhe frases semente, chaves de gastos ou arquivos de carteira com alguém em quem não confia.

## Comece pelo que você tem

> **Antes de começar:** primeiro identifique **o que você está recuperando e que material de recuperação ainda tem**. Uma frase semente de carteira atual ou uma chave de gastos compatível que não seja Sprout talvez só exija uma restauração normal. Materiais mais antigos — como uma frase semente Zecwallet Lite, uma `wallet.dat` legada ou uma chave de gastos Sapling ou Sprout avulsa — podem exigir um caminho de recuperação específico.
>
> Se você acha que os fundos estão em **Sprout**, confirme que ainda tem autoridade de gastos antes de dedicar tempo à recuperação. Um endereço `zc...` ou apenas material de visualização não basta para mover os fundos.
>
> **YWallet não oferece mais suporte a Zcash após Ironwood.** Use **Zkool** para restaurações comuns que não sejam de Sprout, com frases semente e chaves compatíveis. Use **Argos** 2.0.0 ou posterior para recuperação de Zecwallet Lite, arquivos de carteira legados e chaves de gastos Sapling avulsas. Os fundos Sprout não podem ser movidos desde NU7 (veja a observação acima); Argos ainda identifica registros Sprout em um arquivo de carteira, mas não os examina nem gasta mais.
>
> Use a tabela abaixo com base **no que você realmente tem**, não na ferramenta de recuperação que lembra de ter usado.

| O que você tem | Comece aqui |
| --- | --- |
| Uma frase semente ou uma **chave de gastos que não seja Sprout**, compatível com uma carteira atual ou mantida recentemente, incluindo material antigo YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| **Apenas uma chave de visualização** | Zkool pode importar chaves de visualização compatíveis para acesso somente de leitura, mas uma chave de visualização não autoriza gastos de recuperação. Encontre a frase semente ou a chave de gastos correspondente. |
| Uma frase semente de 24 palavras **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Uma Zecwallet Lite ou zcashd `wallet.dat`, ou uma chave de gastos Sapling avulsa | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Use [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de novembro de 2026) ou posterior: é a versão NU7, e a equipe Argos pede que usuários da versão 1.6.1 ou anterior atualizem antes de fazer qualquer novo sweep. |
| Material Sprout (um saldo `zc...` em um `wallet.dat` ou uma chave de gastos Sprout) | Nenhuma ferramenta consegue movê-lo desde NU7; veja a observação no início desta página. Mantenha-o em segurança. O caminho legado pelo sidecar no [guia completo](/research/zec-pool-migration/view) não funciona mais na Mainnet. |
| Nenhuma frase semente ou chave de gastos funcional, mas você tem um dispositivo bloqueado, esqueceu a senha ou está com um disco defeituoso | [Recuperação profissional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envie uma frase semente ou chave de gastos funcional a alguém que entre em contato sem você ter solicitado. |

## Fundos blindados legados: Sprout, Sapling e Orchard

Fundos ZEC blindados mais antigos talvez precisem ser migrados durante a recuperação. O caminho depende de qual pool blindado contém os fundos no momento.

### Qual caminho usar para cada pool

| Seus fundos estão em | Caminho de migração | O que fazer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (não é mais possível) | Desde a ativação de NU7 (bloco 3,543,405), os fundos Sprout não podem ser movidos na Mainnet; veja a observação acima. Mantenha sua chave de gastos `wallet.dat` ou Sprout em segurança. Argos 2.0.0 removeu a leitura e os gastos de Sprout, e o caminho legado pelo sidecar depende das transações da versão 4 que NU7 não permite. |
| **Sapling** | **Sapling → Ironwood** | Não é necessário um ambiente de recuperação Sprout. Use uma carteira atual que possa recuperar ou gastar na sua conta Sapling específica e criar transações Ironwood. O suporte a Ironwood, por si só, não comprova o suporte à recuperação de Sapling legado. |
| **Orchard** | **Orchard → Ironwood** | Orchard só permite saídas. Use o fluxo de migração de Orchard para Ironwood integrado a uma carteira atual compatível. Veja [Fundos recuperados e o pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Fluxo de decisão com cinco perguntas

1. **É Sprout?** Uma frase semente, por si só, indica um caminho de recuperação da era Sapling/Orchard, mais recente, e não Sprout. Um endereço `zc...` ou uma carteira restaurada que mostre um saldo Sprout indica Sprout.
2. **Que material de recuperação você tem?** Procure `wallet.dat`, o computador antigo ou o datadir, um backup `z_exportwallet` ou uma chave de gastos Sprout exportada. Apenas um endereço `zc...` não basta.
3. **Argos ou o sidecar legado?** Para Sprout, nenhum dos dois funciona desde NU7: mantenha as chaves e pare por aqui. Para fundos transparentes, Sapling ou Orchard em um `wallet.dat`, uma frase semente ou arquivo Zecwallet Lite, ou uma chave de gastos Sapling avulsa, use [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ou posterior.
4. **Você já tem um datadir zcashd sincronizado e sem poda?** Isso só importa para o caminho legado pelo sidecar. Copie os dados existentes do nó somente depois de um encerramento limpo; caso contrário, o guia completo explica as opções de snapshot e de começar do zero.
5. **Para onde vão os fundos?** **Ironwood.** Sprout passa primeiro por Sapling, pois não há uma única transação direta de Sprout para Ironwood. Não pare em Sapling.

### Guia completo de migração de pool ZEC

Para consultar a referência completa de migração, que inclui caminhos de recuperação detalhados, comandos, taxas, requisitos de hardware, considerações de privacidade, solução de problemas e notas sobre fontes, leia o guia completo.

**Versão 1.1 · Atualizado em 18 de setembro de 2026**

[Leia o ZEC Guia completo de migração de pool em ZecHub](/research/zec-pool-migration/view)

## Recuperação de fundos com Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) é o sucessor Zcash mantido de YWallet, do mesmo desenvolvedor. Ele oferece suporte a caminhos de recuperação transparentes e blindados modernos, incluindo chaves Sapling legadas, mas **não a Sprout**.

Este guia aborda duas situações:

1. **Restaurar uma conta** usando uma frase semente, uma chave privada ou uma chave de visualização
2. **Fazer sweep dos fundos** de uma carteira que sempre ofereceu suporte apenas a endereços transparentes

### 1) Restaurar uma conta

1. Instale Zkool pela [página de versões](https://github.com/hhanh00/zkool2/releases) e abra o aplicativo
2. Na **Account Manager** (página principal), toque no botão **+** para abrir a tela **New Account**
3. Insira um **Account Name** para identificar esta conta
4. Ative **Restore Account?**. Isso mostra os campos da chave e da altura de nascimento
5. Cole sua chave em **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool aceita frases semente, chaves secretas Sapling, chaves estendidas transparentes e chaves de visualização compatíveis. Uma chave de visualização dá acesso somente de leitura e não autoriza gastos.
6. Para uma conta antiga, informe uma **Birth Height**. Zkool não examina blocos anteriores a essa altura; se não tiver certeza, escolha uma altura anterior à primeira atividade da carteira. Se a altura de nascimento for muito recente, transações reais podem parecer ausentes.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salve a conta e sincronize-a

### Restaurar uma frase semente de outra carteira

Se a frase semente veio de uma carteira compatível com ZIP 316 — incluindo ZODL (anteriormente Zashi), Zingo ou zcashd — ative **Advanced Options** e habilite **Use Internal Change** antes de salvar.

ZIP 316 usa um endereço interno/de troco separado. Restaurar uma dessas contas sem **Use Internal Change** pode fazer com que saídas de troco pareçam ausentes, mesmo que os fundos ainda existam.

Há mais dois campos em **Advanced Options**:

- **Extra Passphrase (optional)**, somente se a carteira original usava uma
- **Account Index**, se a carteira original tinha várias contas na mesma frase semente. Os fundos podem estar em outro índice

> **Esses dois campos só aparecem quando há uma frase semente válida no campo Key.** Se o campo estiver vazio ou contiver uma chave privada ou de visualização, Zkool mostra apenas **Use Internal Change** e **H/W Ledger**. Cole primeiro a frase semente e depois abra Advanced Options.

### 2) Fazer sweep de fundos de uma carteira somente transparente

Se a carteira ou conta antiga continha apenas **ZEC transparentes**, restaure a conta primeiro, encontre todos os endereços transparentes usados e, depois, mova os fundos para um destino blindado atual que você controla. Não presuma que uma marca de carteira antiga sempre ofereceu suporte somente a endereços transparentes; alguns produtos adicionaram suporte a endereços blindados em versões posteriores.

1. Restaure a conta seguindo as etapas acima
2. Abra a conta e acesse a página **Receive Funds**
3. Toque na lupa na barra superior (**Find other transparent addresses**). Carteiras que alternam endereços, como Ledger e Exodus, geram muitos endereços transparentes a partir de uma frase semente, e essa opção encontra aqueles que contêm fundos
4. **Redefina e sincronize a conta depois.** Os saldos dos endereços encontrados só aparecem na próxima leitura; se você pular esta etapa, vai parecer que o sweep não encontrou nada
5. Acesse a página **Send**. Ao lado do saldo, você verá três botões com ícones. Eles não têm rótulos, então passe o cursor ou mantenha o botão pressionado para ver os nomes:
   - **Shield One** (escudo contornado) move um endereço transparente por vez
   - **Shield All** (escudo preenchido) move tudo de todos os endereços transparentes de uma só vez
   - **Unshield All** (cadeado aberto) faz o caminho inverso, movendo para um endereço transparente

> **Shield One é a opção mais privada.** Blindar vários endereços em uma única transação os vincula publicamente como pertencentes à mesma pessoa. Zkool também avisa sobre isso antes de executar Shield All.

6. Revise a transação e envie-a

Unshield All é útil quando você vai sacar para uma corretora que aceita apenas endereços transparentes. Os botões de blindagem só aparecem se a conta tiver um endereço blindado, e Unshield All só aparece se ela tiver um endereço transparente.

## Recuperação de Zecwallet Lite e de carteiras legadas com Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) não recebe mais manutenção e seu repositório foi arquivado. A derivação de frases semente é diferente daquela usada por carteiras atuais; portanto, importar a mesma frase para uma carteira moderna pode não encontrar os fundos mantidos nos endereços derivados adicionais de Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, é um ambiente de recuperação para desktop desenvolvido para esse caso e outras situações de recuperação legada.

Argos lê frases semente e arquivos de carteira Zecwallet Lite, zcashd `wallet.dat` e chaves de gastos estendidas Sapling avulsas, e recupera fundos transparentes, Sapling e Orchard a partir deles. Desde a versão 2.0.0, não examina nem gasta Sprout: quando um arquivo de carteira contém registros Sprout, Argos os identifica, explica a restrição NU7 e recupera as demais chaves. Argos é uma ferramenta de recuperação, não uma carteira para uso diário: examine o material de origem localmente, faça a leitura e, depois, transfira os fundos para uma carteira mantida que você controla.

Least Authority [auditou](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) a ferramenta. A recuperação em si é gratuita. Durante o sweep, pode aparecer a opção de fazer uma doação a Sovright.

> **Nunca digite uma frase semente em um site.** O site Argos serve apenas para baixar o aplicativo e consultar o [guia do usuário](https://argos.sovright.com/guide.html). As chaves ficam no aplicativo para desktop assinado. A validação é feita localmente com base no checksum BIP-39. O campo da frase semente é apagado quando a leitura começa. Qualquer pessoa que enviar uma mensagem pedindo essa frase semente "para ajudar você a recuperar seus fundos" está tentando aplicar um golpe.

### Antes de abrir Argos

1. Baixe o aplicativo para desktop pelo [site Argosoficial](https://argos.sovright.com) ou pela página de versões [GitHub](https://github.com/sovright/argos/releases). Verifique os checksums ou as assinaturas quando forem publicados.
2. Use **Argos 2.0.0 ou posterior**. [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de novembro de 2026) atualiza o cronograma de consenso de NU7, incluindo a seleção de branch de transação, a expiração e os limites de ações blindadas, além de dividir sweeps grandes em lotes. Usuários da versão 1.6.1 ou anterior devem atualizar antes de fazer qualquer novo sweep. Se uma recuperação foi interrompida em uma versão mais antiga, mantenha a carteira original e os dados antigos de recuperação: a atualização não torna válidas transações antigas assinadas. Confira o status da transação salva e, em seguida, execute uma nova leitura e revise a proposta antes de tentar o sweep novamente.
3. Use uma máquina em que você confia. Dê preferência à criptografia de disco completo. Não compartilhe a tela quando uma frase semente, senha ou chave de gastos estiver visível.
4. Tenha à mão um endereço Unified Address de uma carteira mantida que você controla, como [ZODL](https://zodl.com/). Confirme o endereço nessa carteira antes de colá-lo em Argos.

### Recuperação com frase semente

1. Abra Argos e escolha **I have my 24-word seed phrase**. A recuperação com frase semente não precisa de um arquivo de carteira.
2. Cole a frase e clique em **Validate seed**. Se aparecer uma mensagem dizendo que a frase semente é válida, continue.
3. Informe a **altura do bloco de origem** ou a estimativa mais próxima de quando a carteira foi criada. Uma altura anterior é mais demorada, mas mais segura do que arriscar uma estimativa recente demais.
4. Nos controles do servidor, use a predefinição do servidor atual ou informe URLs de lightwalletd. URLs separadas por vírgulas são testadas na ordem indicada. Exemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Cole o endereço Unified Address de destino.
6. Clique em **start scan**. A leitura pode levar minutos ou dias, dependendo da altura de origem. Você pode fechar e reabrir o mesmo ambiente de trabalho; a leitura será retomada.
7. Quando a leitura terminar, revise os saldos, a estimativa de taxa e o destino. Depois, clique em **sweep**.

A transmissão de um sweep é irreversível. Mantenha o arquivo de carteira original até que todos os pools relevantes tenham passado pelo sweep e a carteira de destino mostre os fundos esperados. Quando a recuperação estiver concluída, deixe de usar os segredos legados em vez de continuar usando-os em novas atividades.

### Arquivos de carteira e chaves avulsas

Na tela de boas-vindas, **I have a wallet file** aceita um arquivo Zecwallet Lite, um zcashd `wallet.dat` ou chaves de gastos estendidas Sapling avulsas. As chaves de gastos Sprout avulsas não podem mais passar por sweep (veja as observações [Sprout](#sprout-notes)).

Argos lê arquivos de carteira sem modificá-los. Se a carteira estiver criptografada, informe a senha quando solicitado; ela é usada na memória e não é gravada no disco. Confira a quantidade de chaves transparentes, Sapling e Sprout antes de iniciar uma leitura.

Chaves de visualização não são aceitas para um sweep porque não autorizam gastos.

### Observações sobre Sprout

Argos 1.x podia procurar notes Sprout e transferi-las para Sapling por meio de um sweep. NU7 não permite transações da versão 4, o único formato capaz de gastar fundos Sprout; por isso, [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) removeu a leitura e os gastos de Sprout. A importação da carteira ainda identifica registros Sprout e explica a restrição enquanto recupera as chaves compatíveis.

Se você tem fundos Sprout, mantenha a `wallet.dat`, a chave de gastos Sprout e qualquer checkpoint capaz de gastar que uma versão antiga de Argos tenha gravado. ZIP 2003 não queima fundos Sprout e deixa aberta a possibilidade de um método futuro de recuperação, embora nenhum esteja planejado.

## Fundos recuperados e o pool Ironwood

Desde que a atualização Ironwood (NU6.3) foi ativada em 28 de julho de 2026, o pool Orchard permite apenas gastos. Nenhum valor novo pode entrar nele, e o valor existente sai pela catraca para Ironwood.

Se os seus fundos recuperados estiverem em Orchard, mova-os para Ironwood usando **o fluxo de migração integrado da carteira atual**. Orchard permite apenas saques desde NU6.3.

Zkool 6.37.0 é a versão atual em 12 de novembro de 2026 e oferece suporte a Ironwood. Use a versão 6.35.0 ou posterior: versões anteriores não conhecem a altura de ativação de NU7 na Mainnet (bloco 3,543,405), então criam transações de acordo com as regras anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). O projeto da migração prioriza a privacidade, mas não equivale à conformidade com ZIP 318. Outras carteiras atuais podem usar uma migração em etapas no estilo ZIP 318. Siga a tela de migração e as notas de versão da carteira instalada, em vez de inventar um valor ou cronograma manual.

Uma migração em etapas pode usar várias transações, então a taxa total pode ser maior que a de uma transferência única.

> **Os valores da migração são públicos.** Quando o valor atravessa a catraca, o montante e a altura do bloco ficam visíveis on-chain, embora os endereços do remetente e do destinatário permaneçam blindados. Quando a privacidade for importante, use a política integrada de migração privada em etapas da carteira e, quando apropriado, use privacidade em nível de rede, como Tor ou outra camada de privacidade confiável. A privacidade de rede pode ocultar o vínculo com seu IP; ela não oculta o valor público que atravessa a catraca.

## Recuperação avançada com ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) é um projeto de recuperação Zingo Labs **em desenvolvimento**, atualmente focado em arquivos de carteira Zecwallet Lite e na migração entre formatos de carteira. No momento, o README direciona quem precisa recuperar fundos para a opção de exportação **Zingolib**, enquanto o suporte mais amplo ao ZeWIF continua em desenvolvimento.

Considere-o uma ferramenta avançada para casos específicos, em vez do caminho padrão de recuperação. Para frases semente comuns de Zecwallet Lite, arquivos de carteira, zcashd `wallet.dat` e chaves de gastos independentes compatíveis, tente primeiro Argos. Verifique tudo o que for recuperado por ZExCavator em uma carteira mantida antes de confiar nos fundos.

## Recuperação profissional quando você não tem a frase semente

Se a frase semente ou a chave foi perdida, não é possível iniciar uma restauração hospedada por você. Algumas pessoas nessa situação recorrem a uma empresa profissional de recuperação para lidar com senhas esquecidas, falhas de hardware ou discos ilegíveis.

Esse caminho não é o mesmo que restaurar uma frase semente que você ainda tem. Não entregue uma frase semente válida a ninguém que se ofereça para "recuperá-la" para você. A versão fraudulenta desse serviço é comum.

[Unciphered](https://unciphered.com) é uma empresa que realiza esse trabalho internamente e já foi mencionada em publicações como a Wired. Ela oferece serviços gerais de recuperação de criptoativos, não uma ferramenta específica para Zcash, e cobra pelo trabalho. ZecHub não endossa nenhuma empresa de recuperação. Se seguir esse caminho, confirme você mesmo o domínio oficial e desconfie de qualquer pessoa que entre em contato primeiro por mensagem direta.

Se ainda tiver uma frase semente ou chave de gastos válida, comece por um caminho de recuperação hospedado por você, como Zkool ou Argos, na sua própria máquina.

## YWallet não é mais mantido

YWallet foi a ferramenta de recuperação recomendada nesta página por muito tempo, e muitos guias antigos ainda indicam essa ferramenta.

O desenvolvedor agora afirma que YWallet deixou de oferecer suporte a Zcash desde a atualização Ironwood e direciona os usuários de Zcash para **Zkool**, o sucessor mantido. Preserve o material antigo de frase semente/chave de YWallet, mas não inicie uma nova migração de Zcash em YWallet.

Se você já tem material de recuperação de Zcash proveniente de YWallet, restaure-o em Zkool usando o caminho compatível para frase semente/chave descrito acima.

## Páginas relacionadas

- [Carteiras](/using-zcash/wallets) - quais carteiras são mantidas e sua Ironwood prontidão, incluindo Argos
- [Ironwood](/zcash-tech/ironwood) - o que a atualização mudou e por que os fundos migram
- [Memorandos](/using-zcash/memos) - como funcionam os memorandos criptografados
- [Chaves de visualização](/zcash-tech/viewing-keys) - acesso somente para leitura, sem poder para gastar
- [Nós de carteira leve](/zcash-tech/lightwallet-nodes) - endpoints públicos que lightwalletd Argos pode usar
- [Argos guia do usuário](https://argos.sovright.com/guide.html) - passo a passo oficial de Sovright
- [Naomi Brockwell sobre ferramentas de recuperação](https://x.com/naomibrockwell/status/2079146521405333526) - passo a passo de Argos e uma observação sobre recuperação profissional
