# Recuperação de fundos da carteira Zcash

> **NU7 ativada na Mainnet em 6 de novembro de 2026 (UTC), no bloco 3,543,405.** Ela não permite transações da versão 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), e os fundos de Sprout só podem ser gastos em transações da versão 4, portanto o caminho de migração para sair do pool legado de Sprout não funciona mais.
>
> **Sprout agora está congelada no gelo.** As ferramentas existentes não conseguem mais mover fundos de Sprout para Sapling, endereços transparentes ou qualquer outro destino. ZIP 2003 não queima fundos de Sprout e deixa aberta a possibilidade de um método de recuperação futuro, mas nenhum está planejado atualmente. Se você possui chaves de Sprout, mantenha-as em segurança.

O caminho de recuperação que funciona depende do que você ainda tem e de onde os fundos estão. Seeds, chaves de gasto, chaves de visualização e arquivos de carteira não são intercambiáveis. Uma frase-semente pode derivar chaves de carteira para muitas carteiras, mas não substitui todas as chaves legadas ou arquivos de carteira. Uma chave de visualização pode revelar atividade protegida, mas não pode autorizar um gasto.

## Segurança e responsabilidade

É fundamental que os usuários entendam os riscos envolvidos no uso de chaves privadas e mantenham essas chaves protegidas contra acesso não autorizado. A segurança dos fundos depende da responsabilidade do usuário de proteger suas chaves privadas. A recuperação depende de você ter a autoridade de gasto correta e de haver um caminho atualmente compatível para o pool que contém os fundos. Mantenha o material de recuperação em privado e nunca compartilhe seeds, chaves de gasto ou arquivos de carteira com alguém em quem não confie.

## Comece pelo que você tem

> **Antes de começar:** primeiro determine **o que você está recuperando e qual material de recuperação ainda tem**. Uma seed de carteira atual ou uma chave de gasto compatível que não seja de Sprout talvez precise apenas de uma restauração normal. Materiais mais antigos — como uma seed de Zecwallet Lite, um `wallet.dat` legado ou uma chave de gasto Sapling ou Sprout independente — podem exigir um caminho de recuperação dedicado.
>
> Se você acha que os fundos estão em **Sprout**, confirme que ainda tem autoridade de gasto antes de dedicar tempo à recuperação. Um endereço de `zc...` ou apenas material de visualização não é suficiente para movimentar os fundos.
>
> **YWallet não oferece mais suporte a Zcash após Ironwood.** Use **Zkool** para restaurações comuns de não-Sprout a partir de seeds e chaves compatíveis. Use **Argos** para recuperação de Zecwallet Lite, arquivos de carteira legados e chaves de gasto Sapling/Sprout independentes. Para Sprout, Argos é a primeira opção a tentar; o guia completo de campo aborda a alternativa do sidecar legado.
>
> Use a tabela abaixo com base **no que você realmente tem**, não na ferramenta de recuperação que se lembra de ter usado.

| Você tem | Comece aqui |
| --- | --- |
| Uma frase-semente ou chave de gasto compatível **que não seja de Sprout**, de uma carteira atual ou mantida recentemente, incluindo material antigo de YWallet Zcash | [Zkool](#fund-recovery-with-zkool) |
| Apenas uma **chave de visualização** | Zkool pode importar chaves de visualização compatíveis para acesso somente de leitura, mas uma chave de visualização não pode autorizar gastos de recuperação. Encontre a seed ou a chave de gasto correspondente. |
| Uma seed de 24 palavras de **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Um Zecwallet Lite ou zcashd `wallet.dat`, ou uma chave de gasto Sapling / Sprout independente | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Em 18 de setembro de 2026, v1.3.0 é a versão atual e preferida; use v1.2.0 ou posterior para recuperação de `wallet.dat` e Sprout. |
| Material de Sprout que Argos não consegue processar, ou uma recuperação em que você queira manter os componentes legados sob seu próprio controle | Use o caminho do sidecar legado no [guia de campo completo](/research/zec-pool-migration/view). |
| Nenhuma seed ou chave de gasto funcional, mas um dispositivo bloqueado, uma senha esquecida ou um disco com falha | [Recuperação profissional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envie uma seed ou chave de gasto funcional a alguém que entre em contato com você sem solicitação. |
## Fundos blindados legados: Sprout, Sapling e Orchard

ZEC blindados mais antigos talvez precisem ser migrados como parte da recuperação. A rota depende de qual pool blindado detém os fundos atualmente.

### Qual rota para cada pool

| Seus fundos estão em | Rota de migração | O que fazer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Se você tiver `wallet.dat` ou uma chave de gasto Sprout independente, tente primeiro a rota de recuperação atual de Argos. Se Argos não for adequado, use a rota do sidecar legado no guia de campo completo. Sprout precisa chegar primeiro a Sapling, e depois ser transferido para Ironwood. Desde a ativação de NU7 (bloco 3,543,405), os fundos de Sprout não podem ser transferidos na Mainnet; consulte a observação acima. |
| **Sapling** | **Sapling → Ironwood** | Não é necessário um ambiente de recuperação Sprout. Use uma carteira atual que possa recuperar ou gastar sua conta específica de Sapling e criar transações Ironwood. O suporte a Ironwood, por si só, não comprova o suporte à recuperação de Sapling legado. |
| **Orchard** | **Orchard → Ironwood** | Orchard permite apenas saídas. Use o fluxo integrado de migração de Orchard para Ironwood de uma carteira atual compatível. Consulte [Fundos recuperados e o pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Fluxo de decisão com cinco perguntas

1. **É Sprout?** Uma frase-semente, por si só, aponta para uma rota de recuperação posterior, da era de Sapling/Orchard, não de Sprout. Um endereço `zc...` ou uma carteira restaurada que informe um saldo Sprout aponta para Sprout.
2. **Quais materiais de recuperação você tem?** Procure `wallet.dat`, o computador antigo ou o datadir, um backup `z_exportwallet` ou uma chave de gasto Sprout exportada. Um endereço `zc...`, por si só, não é suficiente.
3. **Argos ou o sidecar legado?** Se você tiver `wallet.dat` ou uma chave de gasto Sprout independente e simplesmente quiser retirar os fundos, tente primeiro [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Use a rota do sidecar legado no guia de campo completo se Argos não puder lidar com o material ou se quiser ter toda a pilha de recuperação sob seu próprio controle.
4. **Você já tem um datadir de zcashd sincronizado e sem poda?** Isso só importa para a rota do sidecar legado. Copie os dados existentes do nó somente após um encerramento limpo; caso contrário, o guia de campo aborda as opções de snapshot e de começar do zero.
5. **Para onde vão os fundos?** **Ironwood.** Sprout passa primeiro por Sapling, pois não existe uma única transação direta de Sprout para Ironwood. Não pare em Sapling.

### Guia de campo completo para migração do pool ZEC

Para consultar a referência completa de migração, incluindo rotas detalhadas de recuperação, comandos, taxas, requisitos de hardware, considerações de privacidade, solução de problemas e notas sobre as fontes, leia o guia completo.

**Versão 1.1 · Atualizado em 18 de setembro de 2026**

[Leia o Guia de Campo completo sobre a Migração do Pool ZEC no ZecHub](/research/zec-pool-migration/view)
## Recuperação de fundos com Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) é o sucessor mantido como Zcash de YWallet, do mesmo desenvolvedor. Ele oferece suporte a caminhos de recuperação transparentes e protegidos modernos, incluindo chaves Sapling legadas, mas **não a Sprout**.

Aqui são abordadas duas situações:

1. **Restaurar uma conta** usando uma frase-semente, uma chave privada ou uma chave de visualização
2. **Varrer fundos** de uma carteira que só ofereceu suporte a endereços transparentes

### 1) Restaurar uma conta

1. Instale Zkool a partir de [página de lançamentos](https://github.com/hhanh00/zkool2/releases) e abra-o
2. No **Gerenciador de contas** (a página principal), toque no botão **+** para acessar a tela **Nova conta**
3. Digite um **Nome da conta** para identificar essa conta
4. Ative **Restaurar conta?**. Isso revela os campos da chave e da altura de nascimento
5. Cole sua chave em **Chave (frase-semente, chave privada ou Viewing Key)**. Zkool aceita frases-semente, chaves secretas Sapling, chaves estendidas transparentes e chaves de visualização compatíveis. Uma chave de visualização é somente para leitura e não pode autorizar um gasto.
6. Informe uma **Altura de nascimento** para uma conta antiga. Zkool não analisa blocos anteriores a essa altura, então escolha uma altura anterior à primeira atividade da carteira se não tiver certeza. Uma altura de nascimento definida tarde demais pode fazer transações reais parecerem ausentes.

![Tela de nova conta do Zkool com Restaurar conta e Opções avançadas ativadas](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salve a conta e sincronize-a

### Restaurar uma seed de outra carteira

Se a seed veio de uma carteira que segue ZIP 316 — incluindo ZODL (antigamente Zashi), Zingo ou zcashd — ative **Opções avançadas** e habilite **Usar endereço interno de troco** antes de salvar.

ZIP 316 usa um endereço interno/de troco separado. Restaurar uma dessas contas sem **Usar endereço interno de troco** pode fazer com que saídas de troco pareçam ausentes, mesmo que os fundos ainda existam.

Há mais dois campos em **Opções avançadas**:

- **Frase-senha extra (opcional)**, somente se a carteira original usava uma
- **Índice da conta**, se a carteira original tinha várias contas na mesma seed. Os fundos podem estar sob um índice diferente

> **Esses dois campos só aparecem quando há uma frase-semente válida no campo Chave.** Se o campo estiver vazio ou contiver uma chave privada ou de visualização, Zkool mostra apenas **Usar endereço interno de troco** e **H/W Ledger**. Cole primeiro a seed e depois abra Opções avançadas.

### 2) Varrer fundos de uma carteira somente transparente

Se a carteira ou conta antiga tinha **somente ZEC transparentes**, restaure a conta primeiro, encontre todos os endereços transparentes usados e, em seguida, transfira os fundos para um destino protegido atual que você controla. Não presuma que uma marca antiga de carteira sempre ofereceu suporte apenas a endereços transparentes; alguns produtos adicionaram suporte a endereços protegidos em versões posteriores.

1. Restaure a conta seguindo as etapas acima
2. Abra a conta e acesse a página **Receber fundos**
3. Toque na lupa na barra superior (**Encontrar outros endereços transparentes**). Carteiras que alternam endereços, como Ledger e Exodus, geram muitos endereços transparentes a partir de uma seed, e essa opção encontra aqueles que têm fundos
4. **Redefina e sincronize a conta depois.** Os endereços recém-encontrados só terão seus saldos identificados na próxima análise; se pular esta etapa, parecerá que a varredura não encontrou nada
5. Acesse a página **Enviar**. Ao lado do saldo, você encontrará três botões com ícones. Eles não têm rótulos de texto, então passe o cursor ou mantenha pressionado para ver seus nomes:
   - **Proteger um** (escudo contornado) transfere um endereço transparente por vez
   - **Proteger todos** (escudo preenchido) transfere tudo de todos os endereços transparentes de uma só vez
   - **Desproteger todos** (cadeado aberto) faz o caminho inverso, para um endereço transparente

> **Proteger um é a opção mais privada.** Proteger vários endereços em uma única transação os vincula publicamente como pertencentes à mesma pessoa. Zkool alerta sobre isso antes de executar Proteger todos.

6. Revise a transação e envie-a

Desproteger todos é útil ao sacar para uma corretora que só aceita endereços transparentes. Os botões de proteção só aparecem se a conta tiver um endereço protegido, e Desproteger todos só aparece se ela tiver um endereço transparente.
## Zecwallet Lite e recuperação de carteiras legadas com Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) não é mais mantido e seu repositório está arquivado. Sua derivação de sementes difere da estrutura usada pelas carteiras atuais, então importar a mesma frase em uma carteira moderna pode não encontrar fundos mantidos nos endereços derivados adicionais de Zecwallet Lite. [Argos](https://argos.sovright.com), da Sovright, é um espaço de trabalho de recuperação para desktop desenvolvido para esse e outros casos de recuperação legada.

Argos lê sementes e arquivos de carteira Zecwallet Lite, zcashd `wallet.dat`, chaves de gasto estendidas Sapling independentes e material de gasto Sprout. Para Sprout, uma semente Zecwallet Lite sozinha não basta, pois essas chaves foram geradas separadamente. Argos é uma ferramenta de recuperação, não uma carteira para uso diário: inspecione o material de origem localmente, faça a varredura e, em seguida, transfira os fundos para uma carteira mantida que você controla.

Least Authority [auditado](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) a ferramenta. A recuperação em si é gratuita. Uma doação opcional para Sovright pode aparecer durante a transferência.

> **Nunca digite uma semente em um site.** O site Argos serve apenas para o download e o [guia do usuário](https://argos.sovright.com/guide.html). As chaves permanecem no aplicativo de desktop assinado. A validação é feita localmente, com base na soma de verificação BIP-39. O campo da semente é limpo assim que a varredura começa. Qualquer pessoa que enviar uma mensagem pedindo essa semente "para ajudar a recuperar seus fundos" está tentando aplicar um golpe.

### Antes de abrir Argos

1. Baixe o aplicativo de desktop pelo [site oficial da Argos](https://argos.sovright.com) ou pelo [Página de lançamentos do GitHub](https://github.com/sovright/argos/releases). Verifique as somas de verificação ou assinaturas quando forem publicadas.
2. Use a versão atual de Argos. Em 18 de setembro de 2026, **v1.3.0** é a versão atual e recomendada. Use **v1.2.0 ou posterior para a recuperação de `wallet.dat` e Sprout**. Versões anteriores à 1.1.0 ainda podem fazer a varredura, mas criam transferências anteriores a Ironwood, que a rede rejeita; atualize e tente novamente.
3. Trabalhe em uma máquina confiável. Prefira a criptografia de disco completo. Não compartilhe a tela enquanto uma semente, frase secreta ou chave de gasto estiver visível.
4. Tenha pronto um Endereço Unificado de destino de uma carteira mantida que você controla, como [ZODL](https://zodl.com/). Confirme o endereço nessa carteira antes de colá-lo em Argos.

### Recuperação de sementes

1. Abra Argos e escolha **Tenho minha frase-semente de 24 palavras**. A recuperação de uma semente não requer um arquivo de carteira.
2. Cole a frase e clique em **Validar semente**. Se a mensagem disser que a semente é válida, continue.
3. Informe uma **altura do bloco de criação** ou a estimativa mais próxima de quando a carteira foi criada. Uma altura anterior torna o processo mais lento, mas é mais segura do que estimar uma altura muito recente.
4. Nos controles do servidor, use a predefinição do servidor atual ou informe URLs de lightwalletd. URLs separadas por vírgulas são testadas na ordem indicada. Exemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Cole o Endereço Unificado de destino.
6. Clique em **iniciar varredura**. Isso pode levar minutos ou dias, dependendo da altura do bloco de criação. Você pode sair e reabrir o mesmo espaço de trabalho; a varredura será retomada.
7. Quando a varredura terminar, confira os saldos, a estimativa da taxa e o destino; em seguida, clique em **transferir**.

A transmissão de uma transferência é irreversível. Mantenha o arquivo original da carteira até que todos os pools relevantes tenham sido transferidos e a carteira de destino mostre os fundos esperados. Quando a recuperação estiver concluída, deixe de usar os segredos legados em vez de continuar usando-os para novas atividades.

### Arquivos de carteira e chaves independentes

Na tela de boas-vindas, **Tenho um arquivo de carteira** abrange um arquivo Zecwallet Lite, um `wallet.dat` zcashd ou chaves de gasto estendidas Sapling independentes. A recuperação de chaves de gasto Sprout independentes é feita pelo fluxo de recuperação/CLI Sprout de Argos.

Argos lê arquivos de carteira sem modificá-los. Se a carteira estiver criptografada, informe a frase secreta quando solicitado; ela é usada na memória e não é gravada em disco. Confira as contagens de chaves transparentes, Sapling e Sprout antes de iniciar uma varredura.

Chaves de visualização não são aceitas para uma transferência, pois não podem autorizar gastos.

### Notas de Sprout

Uma semente Zecwallet Lite não deriva chaves Sprout. Essas chaves foram geradas separadamente. Recupere Sprout a partir de um arquivo `wallet.dat` zcashd ou de uma chave de gasto independente na CLI.

Se o arquivo já tiver dados de notas que permitem gastar e uma testemunha em cache, Argos poderá oferecer **Transferir fundos de Sprout** sem uma varredura da blockchain. Caso contrário, poderá executar uma varredura completa de blocos retomável pela rede P2P. Essa varredura é extensa e lenta. O ponto de verificação que ela grava permite gastar, portanto, proteja-o como protegeria a carteira original.

Os fundos de Sprout só podem ser recebidos em Sapling. Depois que os fundos de Sapling forem confirmados e puderem ser gastos, transfira-os para **Ironwood** usando uma carteira atual que ofereça suporte à conta Sapling recuperada. Não pare em Sapling.
## Fundos recuperados e o pool Ironwood

Desde que a atualização Ironwood (NU6.3) foi ativada em 28 de julho de 2026, o pool Orchard permite apenas gastos. Nenhum valor novo pode entrar nele, e o valor existente sai pelo torniquete para Ironwood.

Se seus fundos recuperados estiverem em Orchard, mova-os para Ironwood usando o **fluxo de migração integrado de uma carteira atual**. Orchard permite apenas saídas após NU6.3.

Zkool 6.37.0 é a versão atual em 12 de novembro de 2026 e é compatível com Ironwood. Use a versão 6.35.0 ou posterior: versões anteriores não conhecem a altura de ativação de NU7 na Mainnet (bloco 3,543,405), portanto criam transações segundo as regras anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Seu design de migração prioriza a privacidade, mas não equivale a alegar conformidade com ZIP 318. Outras carteiras atuais podem usar uma migração em etapas no estilo ZIP 318. Siga a tela de migração atual da carteira instalada e as notas da versão, em vez de inventar um valor ou cronograma manual.

Uma migração em etapas pode usar várias transações, portanto a taxa total pode ser maior do que a de uma transferência única.

> **Os valores da migração são públicos.** Quando o valor atravessa o torniquete, o montante e a altura do bloco ficam visíveis na blockchain, embora o remetente e o destinatário continuem protegidos. Quando a privacidade for importante, use a política integrada de migração privada/em etapas da carteira e, quando apropriado, use privacidade no nível da rede, como Tor ou outra camada de privacidade confiável. A privacidade na rede pode ocultar o vínculo com seu IP; ela não oculta o montante público que atravessa o torniquete.

## Recuperação profunda com ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) é um projeto de recuperação Zingo Labs **em andamento**, atualmente focado em arquivos de carteira Zecwallet Lite e na migração de formato de carteira. No momento, o README direciona os usuários que precisam recuperar fundos à opção de exportação **Zingolib**, enquanto o suporte mais completo ao ZeWIF ainda está em desenvolvimento.

Considere-o uma ferramenta avançada para casos específicos, e não o caminho padrão de recuperação. Para sementes Zecwallet Lite comuns, arquivos de carteira, zcashd `wallet.dat` e chaves de gasto avulsas compatíveis, tente primeiro Argos. Verifique tudo o que for recuperado por ZExCavator em uma carteira mantida antes de confiar nos fundos.

## Recuperação profissional quando você não tem a semente

Se a semente ou a chave foi perdida, não é possível iniciar uma restauração autogerenciada. Algumas pessoas nessa situação recorrem a uma empresa profissional de recuperação para lidar com senhas esquecidas, falhas de hardware ou discos ilegíveis.

Esse caminho não é o mesmo que restaurar uma semente que você ainda tem. Não entregue uma semente funcional a ninguém que se ofereça para “recuperá-la” para você. A versão fraudulenta desse serviço é comum.

[Unciphered](https://unciphered.com) é uma empresa que realiza esse trabalho internamente e já foi mencionada em publicações como a Wired. Ela é um serviço geral de recuperação de criptoativos, não uma ferramenta específica para Zcash, e cobra pelo trabalho. ZecHub não endossa nenhuma empresa de recuperação. Se optar por esse caminho, confirme você mesmo o domínio oficial e considere golpista qualquer pessoa que entre em contato por mensagem direta primeiro.

Se ainda tiver uma semente funcional ou uma chave de gasto, comece por um caminho de recuperação autogerenciado, como Zkool ou Argos, na sua própria máquina.
## YWallet não é mais mantido

YWallet foi a ferramenta de recuperação recomendada nesta página por muito tempo, e muitos guias antigos ainda apontam para ela.

Seu desenvolvedor agora afirma que YWallet não oferece mais suporte a Zcash desde a atualização Ironwood e direciona os usuários de Zcash para **Zkool**, o sucessor mantido. Preserve o material antigo de seed/chave de YWallet, mas não inicie uma nova migração de Zcash em YWallet.

Se você já tem material de recuperação de Zcash proveniente de YWallet, restaure-o em Zkool usando o caminho de seed/chave compatível acima.

## Páginas relacionadas

- [Carteiras](/using-zcash/wallets) - quais carteiras são mantidas e sua prontidão para Ironwood, incluindo Argos
- [Ironwood](/zcash-tech/ironwood) - o que a atualização alterou e por que os fundos migram
- [Memorandos](/using-zcash/memos) - como funcionam as notas criptografadas
- [Chaves de visualização](/zcash-tech/viewing-keys) - acesso somente leitura, sem poder de gastar
- [Nós de carteiras leves](/zcash-tech/lightwallet-nodes) - endpoints públicos de lightwalletd que Argos pode usar
- [Guia do usuário do Argos](https://argos.sovright.com/guide.html) - tutorial oficial de Sovright
- [Naomi Brockwell sobre ferramentas de recuperação](https://x.com/naomibrockwell/status/2079146521405333526) - tutorial de Argos e uma observação sobre recuperação profissional