# Recuperação de fundos da carteira Zcash

> **NU7 foi ativada na Mainnet em 6 de novembro de 2026 (UTC), no bloco 3,543,405.** Ela não permite transações da versão 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), e os fundos Sprout só podem ser gastos em transações da versão 4; por isso, o caminho de migração para sair do pool Sprout legado não funciona mais.
>
> **Sprout agora está congelado no gelo.** As ferramentas existentes não conseguem mais mover fundos Sprout para Sapling, endereços transparentes ou qualquer outro destino. ZIP 2003 não queima fundos Sprout e mantém aberta a possibilidade de um método de recuperação futuro, mas nenhum está planejado atualmente. Se você tem chaves Sprout, mantenha-as em segurança.

O caminho de recuperação adequado depende do que você ainda tem e de onde os fundos estão. Frases semente, chaves de gastos, chaves de visualização e arquivos de carteira não são intercambiáveis. Uma frase semente pode derivar chaves de carteira para muitas carteiras, mas não substitui todas as chaves legadas ou arquivos de carteira. Uma chave de visualização pode revelar atividade blindada, mas não pode autorizar um gasto.

## Segurança e responsabilidade

É fundamental que os usuários entendam os riscos envolvidos no uso de chaves privadas e mantenham essas chaves protegidas contra acesso não autorizado. A segurança dos fundos depende da responsabilidade do usuário de proteger suas chaves privadas. A recuperação depende de você ter a autoridade de gastos correta e um caminho atualmente compatível com o pool que contém os fundos. Mantenha o material de recuperação em sigilo e nunca compartilhe frases semente, chaves de gastos ou arquivos de carteira com alguém em quem você não confia.

## Comece pelo que você tem

> **Antes de começar:** primeiro determine **o que você está recuperando e qual material de recuperação ainda tem**. Uma frase semente de carteira atual ou uma chave de gastos compatível que não seja Sprout talvez só exija uma restauração normal. Materiais mais antigos — como uma frase semente Zecwallet Lite, uma `wallet.dat` legada ou uma chave de gastos Sapling ou Sprout independente — podem exigir um caminho de recuperação específico.
>
> Se você acha que os fundos estão em **Sprout**, confirme que ainda tem autoridade de gastos antes de dedicar tempo à recuperação. Um endereço `zc...` ou apenas material de visualização não basta para mover os fundos.
>
> **YWallet não oferece mais suporte a Zcash após Ironwood.** Use **Zkool** para restaurações comuns de fundos que não sejam Sprout a partir de frases semente e chaves compatíveis. Use Argos 2.0.0 ou posterior para recuperar Zecwallet Lite, arquivos de carteira legados e chaves de gastos Sapling independentes. Não é possível mover fundos Sprout desde NU7 (veja a observação acima); Argos ainda identifica registros Sprout em um arquivo de carteira, mas não os examina nem gasta mais.
>
> Use a tabela abaixo com base **no que você realmente tem**, não na ferramenta de recuperação de que se lembra.

| Você tem | Comece aqui |
| --- | --- |
| Uma frase semente ou uma **chave de gastos que não seja Sprout** compatível, de uma carteira atual ou mantida recentemente, incluindo material antigo YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| Apenas uma **chave de visualização** | Zkool pode importar chaves de visualização compatíveis para acesso somente de leitura, mas uma chave de visualização não pode autorizar gastos durante a recuperação. Encontre a frase semente ou a chave de gastos correspondente. |
| Uma frase semente de 24 palavras **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Um Zecwallet Lite ou zcashd `wallet.dat`, ou uma chave de gastos Sapling independente | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Use [v2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de novembro de 2026) ou posterior: essa é a versão NU7, e a equipe Argos pede que usuários da versão 1.6.1 ou anterior atualizem antes de fazer qualquer nova varredura. |
| Material Sprout (um saldo `zc...` em um `wallet.dat` ou uma chave de gastos Sprout) | Nenhuma ferramenta consegue movê-lo desde NU7; veja a observação no início desta página. Mantenha-o em segurança. O caminho legado do sidecar no [guia completo](/research/zec-pool-migration/view) não funciona mais na Mainnet. |
| Nenhuma frase semente ou chave de gastos funcional, mas tem um dispositivo bloqueado, uma senha esquecida ou um disco com falha | [Recuperação profissional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envie uma frase semente ou chave de gastos funcional a alguém que entre em contato com você sem ser solicitado. |

## Fundos blindados legados: Sprout, Sapling e Orchard

Fundos blindados ZEC mais antigos talvez precisem ser migrados como parte da recuperação. O caminho depende de qual pool blindado contém os fundos atualmente.

### Qual caminho usar para cada pool

| Seus fundos estão em | Caminho de migração | O que fazer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** (não é mais possível) | Desde que NU7 foi ativada (bloco 3,543,405), não é possível mover fundos Sprout na Mainnet; veja a observação acima. Mantenha em segurança sua chave de gastos `wallet.dat` ou Sprout. Argos 2.0.0 removeu o exame e os gastos de Sprout, e o caminho legado do sidecar depende das transações da versão 4 que NU7 não permite. |
| **Sapling** | **Sapling → Ironwood** | Não é necessário um ambiente de recuperação Sprout. Use uma carteira atual que consiga recuperar ou gastar na sua conta Sapling específica e criar transações Ironwood. O suporte a Ironwood por si só não comprova suporte à recuperação de fundos Sapling legados. |
| **Orchard** | **Orchard → Ironwood** | Orchard só permite saídas. Use o fluxo de migração de Orchard para Ironwood integrado a uma carteira atual compatível. Veja [Fundos recuperados e o pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Fluxo de decisão com cinco perguntas

1. **É Sprout?** Uma frase semente, por si só, indica um caminho de recuperação posterior da era Sapling/Orchard, não Sprout. Um endereço `zc...` ou uma carteira restaurada que mostre um saldo Sprout aponta para Sprout.
2. **Qual material de recuperação você tem?** Procure `wallet.dat`, o computador antigo ou o diretório de dados, um backup `z_exportwallet` ou uma chave de gastos Sprout exportada. Um endereço `zc...`, por si só, não basta.
3. **Argos ou o sidecar legado?** Para Sprout, nenhum dos dois funciona desde NU7: mantenha as chaves e pare por aqui. Para fundos transparentes, Sapling ou Orchard em um `wallet.dat`, uma frase semente ou arquivo Zecwallet Lite, ou uma chave de gastos Sapling independente, use [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) 2.0.0 ou posterior.
4. **Você já tem um diretório de dados zcashd sincronizado e sem poda?** Isso só importa para o caminho legado do sidecar. Copie os dados existentes do nó somente depois de desligá-lo corretamente; caso contrário, o guia completo explica as opções com snapshot ou a partir do zero.
5. **Para onde os fundos vão?** **Ironwood.** Sprout passa primeiro por Sapling, porque não há uma única transação direta de Sprout para Ironwood. Não pare em Sapling.

### Guia completo de migração do pool ZEC

Para consultar a referência completa de migração, incluindo caminhos detalhados de recuperação, comandos, taxas, requisitos de hardware, considerações de privacidade, solução de problemas e notas sobre as fontes, leia o guia completo.

**Versão 1.1 · Atualizado em 18 de setembro de 2026**

[Leia o guia completo de migração do pool ZEC em ZecHub](/research/zec-pool-migration/view)

## Recuperação de fundos com Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) é o sucessor Zcash mantido de YWallet, do mesmo desenvolvedor. Ele oferece suporte a caminhos de recuperação transparentes e blindados modernos, incluindo chaves Sapling legadas, mas **não a Sprout**.

Este conteúdo aborda duas situações:

1. **Restaurar uma conta** a partir de uma frase semente, chave privada ou chave de visualização
2. **Transferir todos os fundos** de uma carteira que só ofereceu suporte a endereços transparentes

### 1) Restaurar uma conta

1. Instale Zkool pela [página de versões](https://github.com/hhanh00/zkool2/releases) e abra-o
2. Na **Account Manager** (página principal), toque no botão **+** para abrir a tela **New Account**
3. Insira um **Account Name** para identificar esta conta
4. Ative **Restore Account?**. Isso mostra os campos de chave e altura inicial
5. Cole sua chave em **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool aceita frases semente, chaves secretas Sapling, chaves estendidas transparentes e chaves de visualização compatíveis. Uma chave de visualização é somente para leitura e não pode autorizar um gasto.
6. Informe uma **Birth Height** para uma conta antiga. Zkool não examina blocos anteriores a essa altura; se não tiver certeza, escolha uma altura anterior à primeira atividade da carteira. Uma altura inicial muito recente pode fazer transações reais parecerem ausentes.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salve a conta e sincronize-a

### Restaurar uma frase semente de outra carteira

Se a frase semente veio de uma carteira que segue ZIP 316 — incluindo ZODL (anteriormente Zashi), Zingo ou zcashd — ative **Advanced Options** e habilite **Use Internal Change** antes de salvar.

ZIP 316 usa um endereço interno/de troco separado. Restaurar uma dessas contas sem ativar **Use Internal Change** pode fazer com que os valores de troco pareçam ausentes, embora os fundos ainda existam.

Há mais dois campos em **Advanced Options**:

- **Extra Passphrase (optional)**, somente se a carteira original usava uma
- **Account Index**, se a carteira original mantinha várias contas em uma única frase semente. Os fundos podem estar em outro índice

> **Esses dois campos só aparecem quando há uma frase semente válida no campo Key.** Se o campo estiver vazio ou contiver uma chave privada ou de visualização, Zkool mostra apenas **Use Internal Change** e **H/W Ledger**. Cole primeiro a frase semente e depois abra Advanced Options.

### 2) Transferir fundos de uma carteira somente transparente

Se a carteira ou conta antiga só tinha **ZEC transparentes**, restaure a conta primeiro, encontre todos os endereços transparentes usados e depois transfira os fundos para um destino blindado atual que você controla. Não presuma que uma marca antiga de carteira sempre foi somente transparente; alguns produtos adicionaram suporte a fundos blindados em versões posteriores.

1. Restaure a conta seguindo as etapas acima
2. Abra a conta e acesse a página **Receive Funds**
3. Toque na lupa na barra superior (**Find other transparent addresses**). Carteiras que alternam endereços, como Ledger e Exodus, geram muitos endereços transparentes a partir de uma frase semente, e essa opção encontra aqueles que contêm fundos
4. **Redefina e sincronize a conta depois.** Os saldos dos endereços recém-encontrados só aparecem na próxima varredura; se você pular esta etapa, parecerá que a transferência não encontrou nada
5. Acesse a página **Send**. Ao lado do saldo, você verá três botões com ícones. Eles não têm rótulos de texto, então passe o cursor ou pressione e segure para ver os nomes:
   - **Shield One** (escudo contornado) move um endereço transparente por vez
   - **Shield All** (escudo sólido) move tudo de todos os endereços transparentes de uma só vez
   - **Unshield All** (cadeado aberto) faz o caminho inverso, para um endereço transparente

> **Shield One é a opção mais privada.** Blindar vários endereços em uma transação os vincula publicamente como pertencentes à mesma pessoa. Zkool avisa sobre isso antes de executar Shield All.

6. Revise a transação e envie-a

Unshield All é útil ao sacar para uma corretora que só aceita endereços transparentes. Os botões de blindagem só aparecem se a conta tiver um endereço blindado, e Unshield All só aparece se ela tiver um endereço transparente.

## Zecwallet Lite e recuperação de carteiras legadas com Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) não é mais mantida e seu repositório está arquivado. A derivação de frases semente difere da estrutura usada pelas carteiras atuais, então importar a mesma frase para uma carteira moderna pode não encontrar fundos mantidos em endereços derivados adicionais de Zecwallet Lite. [Argos](https://argos.sovright.com), da Sovright, é um ambiente de recuperação para desktop criado para este e outros casos de recuperação legada.

Argos lê frases semente e arquivos de carteira Zecwallet Lite, zcashd `wallet.dat` e chaves de gastos estendidas Sapling independentes, e recupera fundos transparentes, Sapling e Orchard a partir deles. Desde a versão 2.0.0, não examina nem gasta mais Sprout: quando um arquivo de carteira contém registros Sprout, Argos os identifica, explica a restrição de NU7 e recupera as outras chaves. Argos é uma ferramenta de recuperação, não uma carteira para uso diário: examine o material de origem localmente, faça a varredura e depois transfira os fundos para uma carteira mantida que você controla.

Least Authority [auditou](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) a ferramenta. A recuperação em si é gratuita. Uma doação opcional para Sovright pode aparecer durante a transferência.

> **Nunca digite uma frase semente em um site.** O site Argos serve apenas para baixar o aplicativo e consultar o [guia do usuário](https://argos.sovright.com/guide.html). As chaves ficam no aplicativo de desktop assinado. A validação é feita localmente, usando a soma de verificação BIP-39. O campo da frase semente é limpo quando a varredura começa. Qualquer pessoa que enviar uma mensagem pedindo essa frase "para ajudar a recuperar seus fundos" está tentando aplicar um golpe.

### Antes de abrir Argos

1. Baixe o aplicativo para desktop pelo [site oficial do Argos](https://argos.sovright.com) ou pela [página de versões do GitHub](https://github.com/sovright/argos/releases). Verifique as somas de verificação ou assinaturas quando forem publicadas.
2. Use **Argos 2.0.0 ou posterior**. A versão [2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) (13 de novembro de 2026) atualiza o cronograma de consenso para NU7, incluindo a seleção de ramificação da transação, a expiração e os limites de ações blindadas, além de dividir transferências grandes em lotes. Usuários da versão 1.6.1 ou anterior devem atualizar antes de fazer qualquer nova transferência. Se uma recuperação foi interrompida em uma versão mais antiga, mantenha a carteira original e os dados de recuperação antigos: a atualização não torna válidas as transações antigas assinadas. Confira o status salvo da transação, faça uma nova varredura e revise a proposta antes de tentar transferir os fundos novamente.
3. Trabalhe em uma máquina confiável. Prefira a criptografia de disco completo. Não compartilhe a tela enquanto uma frase semente, senha ou chave de gastos estiver visível.
4. Tenha à mão um Unified Address de destino de uma carteira mantida que você controla, como [ZODL](https://zodl.com/). Confirme o endereço nessa carteira antes de colá-lo em Argos.

### Recuperação com frase semente

1. Abra Argos e escolha **I have my 24-word seed phrase**. Não é necessário ter um arquivo de carteira para recuperar fundos com uma frase semente.
2. Cole a frase e clique em **Validate seed**. Se aparecer uma mensagem de que a frase semente é válida, continue.
3. Informe a **altura do bloco de referência** ou a estimativa mais próxima de quando a carteira foi criada. Uma altura anterior torna o processo mais lento, mas é mais seguro do que estimar uma altura muito recente.
4. Nos controles do servidor, use a predefinição do servidor atual ou informe os URLs lightwalletd. Os URLs separados por vírgulas são testados na ordem indicada. Exemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Cole o Unified Address de destino.
6. Clique em **start scan**. A varredura pode levar minutos ou dias, dependendo da altura de referência. Você pode sair e abrir o mesmo ambiente novamente; a varredura será retomada.
7. Quando a varredura terminar, confira os saldos, a estimativa da taxa e o destino; depois, clique em **sweep**.

A transmissão de uma transferência é irreversível. Mantenha o arquivo de carteira original até que todos os pools relevantes tenham sido transferidos e a carteira de destino mostre os fundos esperados. Quando a recuperação estiver concluída, deixe de usar os segredos legados em novas atividades.

### Arquivos de carteira e chaves independentes

Na tela de boas-vindas, a opção **I have a wallet file** abrange um arquivo Zecwallet Lite, um zcashd `wallet.dat` ou chaves de gastos estendidas Sapling independentes. Não é mais possível transferir fundos com chaves de gastos Sprout independentes (veja as [Sprout observações](#sprout-notes)).

Argos lê arquivos de carteira sem modificá-los. Se a carteira estiver criptografada, informe a senha quando solicitado; ela é usada na memória e não é gravada no disco. Confira as quantidades de chaves transparentes, Sapling e Sprout antes de iniciar uma varredura.

Não é possível usar chaves de visualização para transferir fundos, pois elas não autorizam gastos.

### Observações sobre Sprout

Argos 1.x podia examinar notes Sprout e transferi-las para Sapling. NU7 não permite transações da versão 4, o único formato que pode gastar fundos Sprout, então [Argos 2.0.0](https://github.com/sovright/argos/releases/tag/v2.0.0) removeu o exame e os gastos de Sprout. A importação de carteira ainda identifica registros Sprout e explica a restrição enquanto recupera as chaves compatíveis.

Se você tem fundos Sprout, mantenha o `wallet.dat`, a chave de gastos Sprout e qualquer checkpoint capaz de gastar que uma versão antiga de Argos tenha gravado. ZIP 2003 não queima fundos Sprout e mantém possível um método de recuperação futuro, embora nenhum esteja planejado.

## Fundos recuperados e o pool Ironwood

Desde que a atualização Ironwood (NU6.3) foi ativada em 28 jul 2026, o pool Orchard permite apenas gastos. Nenhum valor novo pode entrar nele, e o valor existente sai pela catraca para Ironwood.

Se seus fundos recuperados estiverem em Orchard, mova-os para Ironwood usando o **fluxo de migração integrado de uma carteira atual**. Orchard permite apenas saídas desde NU6.3.

Zkool 6.37.0 é a versão atual em 12 nov 2026 e oferece suporte a Ironwood. Use a versão 6.35.0 ou posterior: versões anteriores não conhecem a altura de ativação do Mainnet de NU7 (bloco 3.543.405), então criam transações de acordo com as regras anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Seu projeto de migração prioriza a privacidade, mas não equivale a declarar conformidade com ZIP 318. Outras carteiras atuais podem usar uma migração em etapas no estilo ZIP 318. Siga a tela de migração e as notas de versão atuais da carteira instalada, em vez de inventar um valor ou cronograma manual.

Uma migração em etapas pode usar várias transações, então a taxa total pode ser maior que a de uma transferência única.

> **Os valores da migração são públicos.** Quando o valor cruza a catraca, o valor e a altura do bloco ficam visíveis on-chain, embora o remetente e o destinatário permaneçam blindados. Quando a privacidade for importante, use a política de migração privada/em etapas integrada à carteira e, quando apropriado, use privacidade no nível da rede, como Tor ou outra camada de privacidade confiável. A privacidade da rede pode ocultar o vínculo com seu IP; ela não oculta o valor público que cruza a catraca.

## Recuperação avançada com ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) é um projeto de recuperação Zingo Labs **em desenvolvimento**, atualmente focado em arquivos de carteira Zecwallet Lite e na migração de formatos de carteira. O README atualmente orienta quem precisa recuperar fundos a usar a opção de exportação **Zingolib**, enquanto o suporte mais completo ao ZeWIF ainda está em desenvolvimento.

Considere essa ferramenta uma opção avançada para casos específicos, em vez do caminho padrão de recuperação. Para seeds Zecwallet Lite comuns, arquivos de carteira, zcashd `wallet.dat` e chaves de gastos independentes compatíveis, tente primeiro Argos. Verifique tudo o que recuperar com ZExCavator em uma carteira mantida antes de confiar nesses dados.

## Recuperação profissional quando você não tem a seed

Se a seed ou a chave foi perdida, não é possível iniciar uma restauração hospedada por você. Algumas pessoas nessa situação recorrem a uma empresa profissional de recuperação para lidar com senhas esquecidas, falhas de hardware ou discos ilegíveis.

Esse caminho não é o mesmo que restaurar uma seed que você ainda tem. Não entregue uma seed válida a ninguém que se ofereça para "recuperá-la" para você. A versão fraudulenta desse serviço é comum.

[Unciphered](https://unciphered.com) é uma empresa que realiza esse trabalho internamente e já foi mencionada em publicações como a Wired. Ela oferece um serviço geral de recuperação de criptomoedas, não uma ferramenta específica para Zcash, e cobra pelo trabalho. ZecHub não endossa nenhuma empresa de recuperação. Se você seguir esse caminho, confirme o domínio oficial por conta própria e presuma que qualquer pessoa que iniciar uma conversa por mensagem direta é golpista.

Se você ainda tiver uma seed ou chave de gastos válida, comece por um caminho de recuperação hospedado por você, como Zkool ou Argos, no seu próprio computador.

## YWallet não é mais mantido

YWallet foi a ferramenta de recuperação recomendada nesta página por muito tempo, e muitos guias antigos ainda a indicam.

O desenvolvedor agora informa que YWallet não oferece mais suporte a Zcash desde a atualização Ironwood e direciona os usuários de Zcash para **Zkool**, o sucessor mantido. Preserve o material antigo de seed/chave de YWallet, mas não inicie uma nova migração de Zcash em YWallet.

Se você já tem material de recuperação de Zcash vindo de YWallet, restaure-o em Zkool usando o caminho compatível com seed/chave descrito acima.

## Páginas relacionadas

- [Carteiras](/using-zcash/wallets) - quais carteiras são mantidas e sua prontidão para Ironwood, incluindo Argos
- [Ironwood](/zcash-tech/ironwood) - o que a atualização mudou e por que os fundos migram
- [Memorandos](/using-zcash/memos) - como funcionam os memorandos criptografados
- [Chaves de visualização](/zcash-tech/viewing-keys) - acesso somente para leitura, sem poder de gastos
- [Nós Lightwallet](/zcash-tech/lightwallet-nodes) - endpoints públicos lightwalletd que Argos pode usar
- [Argos guia do usuário](https://argos.sovright.com/guide.html) - tutorial oficial de Sovright
- [Naomi Brockwell sobre ferramentas de recuperação](https://x.com/naomibrockwell/status/2079146521405333526) - tutorial de Argos e uma observação sobre recuperação profissional
