# Zcash Recuperação de fundos de carteiras

> **NU7 foi ativada na Mainnet em 6 de novembro de 2026 (UTC), no bloco 3,543,405.** Ela não permite transações da versão 4 ([ZIP 2003](https://zips.z.cash/zip-2003)), e os fundos em Sprout só podem ser gastos em transações da versão 4, então o caminho de migração para sair do pool Sprout legado não funciona mais.
>
> **Sprout agora está congelado no gelo.** As ferramentas existentes não conseguem mais mover fundos de Sprout para Sapling, endereços transparentes ou qualquer outro destino. ZIP 2003 não queima fundos de Sprout e deixa aberta a possibilidade de um método de recuperação futuro, mas nenhum está planejado no momento. Se você tem chaves de Sprout, mantenha-as em segurança.

O caminho de recuperação adequado depende do que você ainda tem e de onde os fundos estão. Frases semente, chaves de gastos, chaves de visualização e arquivos de carteira não são intercambiáveis. Uma frase semente pode derivar chaves de carteira para muitas carteiras, mas não substitui todas as chaves ou arquivos de carteira legados. Uma chave de visualização pode revelar atividades blindadas, mas não pode autorizar um gasto.

## Segurança e responsabilidade

É fundamental que os usuários entendam os riscos envolvidos ao lidar com chaves privadas e mantenham essas chaves protegidas contra acesso não autorizado. A segurança dos fundos depende da responsabilidade do usuário de proteger suas chaves privadas. A recuperação depende de você ter a autorização de gastos correta e de haver um caminho compatível no momento para o pool que contém os fundos. Mantenha o material de recuperação em sigilo e nunca compartilhe frases semente, chaves de gastos ou arquivos de carteira com alguém em quem você não confia.

## Comece pelo que você tem

> **Antes de começar:** primeiro determine **o que você está recuperando e qual material de recuperação ainda tem**. Uma seed de carteira atual ou uma chave de gastos compatível que não seja de Sprout talvez só precise de uma restauração normal. Materiais mais antigos — como uma seed de Zecwallet Lite, uma `wallet.dat` legada ou uma chave de gastos Sapling ou Sprout independente — podem precisar de um caminho de recuperação específico.
>
> Se você acha que os fundos estão em **Sprout**, confirme que ainda tem autorização de gastos antes de dedicar tempo à recuperação. Um endereço de `zc...` ou apenas material de visualização não é suficiente para movimentar os fundos.
>
> **YWallet não oferece mais suporte a Zcash após Ironwood.** Use **Zkool** para restaurações comuns que não sejam de Sprout, usando seeds e chaves compatíveis. Use **Argos** para recuperação de Zecwallet Lite, arquivos de carteira legados e chaves de gastos Sapling/Sprout independentes. Para Sprout, Argos é o primeiro caminho a tentar; o guia completo de referência explica a alternativa com sidecar legado.
>
> Use a tabela abaixo com base **no que você realmente tem**, não na ferramenta de recuperação de que se lembra.

| Você tem | Comece aqui |
| --- | --- |
| Uma frase semente ou uma **chave de gastos compatível que não seja de Sprout** de uma carteira atual ou mantida recentemente, incluindo material YWallet Zcash antigo | [Zkool](#fund-recovery-with-zkool) |
| Apenas uma **chave de visualização** | Zkool pode importar chaves de visualização compatíveis para acesso somente leitura, mas uma chave de visualização não pode autorizar gastos para recuperação. Encontre a frase semente ou a chave de gastos correspondente. |
| Uma seed de 24 palavras de **Zecwallet Lite** | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos) |
| Uma Zecwallet Lite ou zcashd `wallet.dat`, ou uma chave de gastos Sapling / Sprout independente | [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Em 18 de setembro de 2026, a versão v1.3.0 é a atual e recomendada; use a versão v1.2.0 ou posterior para recuperação de `wallet.dat` e Sprout. |
| Material de Sprout que Argos não consegue processar, ou uma recuperação em que você quer controlar os componentes legados | Use o caminho de sidecar legado no [guia completo de referência](/research/zec-pool-migration/view). |
| Nenhuma seed ou chave de gastos funcional, mas um dispositivo bloqueado, uma senha esquecida ou um disco com falha | [Recuperação profissional](#professional-recovery-when-you-do-not-have-the-seed). Nunca envie uma seed ou chave de gastos funcional a alguém que entre em contato com você sem ser solicitado. |

## Fundos blindados legados: Sprout, Sapling e Orchard

Pode ser necessário migrar ZEC blindadas antigas durante a recuperação. O caminho depende de qual pool blindado contém os fundos no momento.

### Qual caminho usar para cada pool

| Seus fundos estão em | Caminho de migração | O que fazer |
| --- | --- | --- |
| **Sprout** | **Sprout → Sapling → Ironwood** | Se você tem `wallet.dat` ou uma chave de gastos Sprout independente, tente primeiro o caminho de recuperação atual de Argos. Se Argos não for adequado, use o caminho de sidecar legado descrito no guia completo de referência. Sprout precisa chegar primeiro a Sapling e, depois, seguir para Ironwood. Desde a ativação de NU7 (bloco 3,543,405), os fundos de Sprout não podem ser movimentados na Mainnet; veja a observação acima. |
| **Sapling** | **Sapling → Ironwood** | Não é necessário um ambiente de recuperação de Sprout. Use uma carteira atual que consiga recuperar ou gastar sua conta Sapling específica e construir transações de Ironwood. O suporte a Ironwood, por si só, não comprova suporte à recuperação de Sapling legado. |
| **Orchard** | **Orchard → Ironwood** | Orchard serve apenas para saída. Use o fluxo de migração integrado de Orchard para Ironwood de uma carteira atual compatível. Veja [Fundos recuperados e o pool Ironwood](#recovered-funds-and-the-ironwood-pool). |

### Fluxo de decisão com cinco perguntas

1. **É Sprout?** Uma frase semente, por si só, indica um caminho de recuperação da era Sapling/Orchard, não Sprout. Um endereço `zc...` ou uma carteira restaurada que informe um saldo de Sprout indica Sprout.
2. **Que material de recuperação você tem?** Procure `wallet.dat`, o computador antigo ou o diretório de dados, um backup de `z_exportwallet` ou uma chave de gastos Sprout exportada. Um endereço de `zc...`, por si só, não é suficiente.
3. **Argos ou o sidecar legado?** Se você tem `wallet.dat` ou uma chave de gastos Sprout independente e só quer retirar os fundos, tente primeiro [Argos](#zecwallet-lite-and-legacy-wallet-recovery-with-argos). Use o caminho de sidecar legado descrito no guia completo de referência se Argos não conseguir processar o material ou se você quiser controlar toda a estrutura de recuperação.
4. **Você já tem um diretório de dados zcashd sincronizado e sem poda?** Isso só importa para o caminho de sidecar legado. Copie os dados existentes do nó somente após um desligamento limpo; caso contrário, o guia de referência explica as opções de snapshot ou de começar do zero.
5. **Para onde vão os fundos?** **Ironwood.** Sprout passa primeiro por Sapling porque não existe uma única transação direta de Sprout para Ironwood. Não pare em Sapling.

### Guia completo de migração do pool ZEC

Para consultar a referência completa de migração, incluindo caminhos detalhados de recuperação, comandos, taxas, requisitos de hardware, considerações de privacidade, solução de problemas e notas sobre as fontes, leia o guia completo.

**Versão 1.1 · Atualizado em 18 de setembro de 2026**

[Leia o guia completo de migração do pool ZEC em ZecHub](/research/zec-pool-migration/view)

## Recuperação de fundos com Zkool

[Zkool](https://github.com/hhanh00/zkool2/releases) é o sucessor mantido do Zcash para o YWallet, do mesmo desenvolvedor. Ele oferece caminhos de recuperação transparentes e modernos para carteiras blindadas, incluindo chaves Sapling legadas, mas **não Sprout**.

Este guia aborda duas situações:

1. **Restaurar uma conta** usando uma frase semente, chave privada ou chave de visualização
2. **Retirar fundos** de uma carteira que só ofereceu suporte a endereços transparentes

### 1) Restaurar uma conta

1. Instale Zkool pela [página de versões](https://github.com/hhanh00/zkool2/releases) e abra o aplicativo
2. Na **Account Manager** (página principal), toque no botão **+** para acessar a tela **New Account**
3. Informe um **Account Name** para identificar esta conta
4. Ative **Restore Account?**. Isso mostra os campos de chave e altura de nascimento
5. Cole sua chave em **Key (Seed Phrase, Private Key, or Viewing Key)**. Zkool aceita frases semente, chaves secretas de Sapling, chaves estendidas transparentes e chaves de visualização compatíveis. Uma chave de visualização é somente leitura e não pode autorizar um gasto.
6. Informe uma **Birth Height** para uma conta antiga. Zkool não verifica blocos anteriores a essa altura, então escolha uma altura anterior à primeira atividade da carteira se não tiver certeza. Se a altura de nascimento for muito recente, transações reais podem parecer ausentes.

![Zkool New Account screen with Restore Account and Advanced Options both turned on](/content-images/zkool-restore-account-60b1d2777e.webp)

7. Salve a conta e sincronize-a

### Restaurar uma seed de outra carteira

Se a seed veio de uma carteira que segue ZIP 316 — incluindo ZODL (anteriormente Zashi), Zingo ou zcashd — ative **Advanced Options** e habilite **Use Internal Change** antes de salvar.

ZIP 316 usa um endereço interno/de troco separado. Restaurar uma dessas contas sem **Use Internal Change** pode fazer com que valores de troco pareçam ausentes, mesmo que os fundos ainda existam.

Há mais dois campos em **Advanced Options**:

- **Extra Passphrase (optional)**, somente se a carteira original usava uma
- **Account Index**, se a carteira original tinha várias contas derivadas de uma seed. Os fundos podem estar em outro índice

> **Esses dois campos só aparecem quando há uma frase semente válida no campo Key.** Se o campo estiver vazio ou contiver uma chave privada ou de visualização, Zkool mostra apenas **Use Internal Change** e **H/W Ledger**. Cole a seed primeiro e abra Advanced Options em seguida.

### 2) Retirar fundos de uma carteira somente transparente

Se a carteira ou conta antiga continha apenas **ZEC transparentes**, restaure a conta primeiro, encontre todos os endereços transparentes usados e, depois, mova os fundos para um destino blindado atual sob seu controle. Não presuma que uma marca de carteira antiga sempre foi somente transparente; alguns produtos adicionaram suporte a fundos blindados em versões posteriores.

1. Restaure a conta usando as etapas acima
2. Abra a conta e acesse a página **Receive Funds**
3. Toque na lupa na barra superior (**Find other transparent addresses**). Carteiras que alternam endereços, como Ledger e Exodus, geram muitos endereços transparentes a partir de uma seed, e essa opção encontra os que têm fundos
4. **Redefina e sincronize a conta depois.** Os saldos dos endereços recém-encontrados só aparecem na próxima verificação; se você pular esta etapa, parecerá que a retirada não encontrou nada
5. Acesse a página **Send**. Ao lado do saldo, você encontrará três botões com ícones. Eles não têm rótulos, então passe o cursor ou mantenha o toque para ver os nomes:
   - **Shield One** (escudo contornado) movimenta um endereço transparente por vez
   - **Shield All** (escudo preenchido) movimenta tudo de todos os endereços transparentes de uma vez
   - **Unshield All** (cadeado aberto) faz o caminho inverso, para um endereço transparente

> **Shield One é a opção mais privada.** Blindar vários endereços em uma única transação os vincula publicamente como pertencentes à mesma pessoa. Zkool alerta sobre isso antes de executar Shield All.

6. Confira a transação e envie-a

Unshield All é útil ao retirar fundos para uma corretora que só aceita endereços transparentes. Os botões de blindagem só aparecem se a conta tiver um endereço blindado, e Unshield All só aparece se ela tiver um transparente.

## Zecwallet Lite e recuperação de carteiras legadas com Argos

[Zecwallet Lite](https://github.com/adityapk00/zecwallet-lite) não é mais mantido e seu repositório está arquivado. A derivação de seed dele é diferente da estrutura usada pelas carteiras atuais, então importar a mesma frase em uma carteira moderna pode deixar de encontrar fundos mantidos em endereços derivados adicionais de Zecwallet Lite. [Argos](https://argos.sovright.com), de Sovright, é um ambiente de recuperação para computador desenvolvido para este e outros casos de recuperação legada.

Argos lê seeds e arquivos de carteira de Zecwallet Lite, zcashd `wallet.dat`, chaves de gastos estendidas Sapling independentes e material de gastos de Sprout. Para Sprout, uma seed de Zecwallet Lite, por si só, não é suficiente, pois essas chaves foram geradas separadamente. Argos é uma ferramenta de recuperação, não uma carteira para uso diário: inspecione o material de origem localmente, faça a verificação e depois retire os fundos para uma carteira mantida sob seu controle.

Least Authority [auditou](https://argos.sovright.com/assets/least-authority-argos-audit-2026-06-29.pdf) a ferramenta. A recuperação em si é gratuita. Durante a retirada, você pode optar por fazer uma doação a Sovright.

> **Nunca digite uma seed em um site.** O site Argos serve apenas para baixar o aplicativo e consultar o [guia do usuário](https://argos.sovright.com/guide.html). As chaves permanecem no aplicativo para computador assinado. A validação é feita localmente usando a soma de verificação BIP-39. O campo da seed é limpo assim que a verificação começa. Qualquer pessoa que envie uma mensagem pedindo essa seed "para ajudar a recuperar seus fundos" está tentando aplicar um golpe.

### Antes de abrir Argos

1. Baixe o aplicativo para computador pelo [site oficial do Argos](https://argos.sovright.com) ou pela página de versões de [GitHub](https://github.com/sovright/argos/releases). Verifique as somas de verificação ou assinaturas quando forem publicadas.
2. Use a versão atual de Argos. Em 18 de setembro de 2026, a versão **v1.3.0** é a atual e recomendada. Use a versão **v1.2.0 ou posterior para recuperação de `wallet.dat` e Sprout**. Versões anteriores à 1.1.0 ainda podem fazer a verificação, mas criam retiradas seguindo as regras anteriores a Ironwood, que a rede rejeita; atualize e tente novamente.
3. Trabalhe em uma máquina confiável. Prefira a criptografia completa do disco. Não compartilhe a tela enquanto uma seed, frase secreta ou chave de gastos estiver visível.
4. Tenha pronto um Unified Address de destino de uma carteira mantida sob seu controle, como [ZODL](https://zodl.com/). Confirme o endereço nessa carteira antes de colá-lo em Argos.

### Recuperação de seed

1. Abra Argos e escolha **I have my 24-word seed phrase**. A recuperação de uma seed não precisa de um arquivo de carteira.
2. Cole a frase e clique em **Validate seed**. Se aparecer uma mensagem de que a seed é válida, continue.
3. Informe a **altura do bloco de nascimento** ou a estimativa mais próxima de quando a carteira foi criada. Uma altura anterior é mais lenta, mas mais segura do que uma estimativa recente demais.
4. Nos controles do servidor, use a configuração predefinida do servidor atual ou informe URLs de lightwalletd. As URLs separadas por vírgulas são tentadas na ordem indicada. Exemplos públicos:

   `https://zec.rocks:443,https://zec-node.cakewallet.com:443,https://na.zec.rocks:443`

5. Cole o Unified Address de destino.
6. Clique em **start scan**. Isso pode levar minutos ou dias, dependendo da altura de nascimento. Você pode sair e reabrir o mesmo ambiente de trabalho; a verificação será retomada.
7. Quando a verificação terminar, confira os saldos, a estimativa de taxas e o destino; depois, clique em **sweep**.

Enviar uma retirada para a rede é irreversível. Mantenha o arquivo de carteira original até que todos os pools relevantes tenham sido esvaziados e a carteira de destino mostre os fundos esperados. Quando a recuperação estiver concluída, deixe de usar os segredos legados em novas atividades.

### Arquivos de carteira e chaves independentes

Na tela de boas-vindas, **I have a wallet file** abrange um arquivo Zecwallet Lite, um zcashd `wallet.dat` ou chaves de gastos estendidas Sapling independentes. A recuperação de chaves de gastos Sprout independentes é feita pelo caminho/CLI de recuperação de Argos Sprout.

Argos lê arquivos de carteira sem modificá-los. Se a carteira estiver criptografada, informe a frase secreta quando solicitado; ela é usada na memória e não é gravada no disco. Confira a quantidade de chaves transparentes, Sapling e Sprout antes de iniciar a verificação.

Chaves de visualização não são aceitas para retirar fundos porque não podem autorizar gastos.

### Observações sobre Sprout

Uma seed de Zecwallet Lite não deriva chaves de Sprout. Essas chaves foram geradas separadamente. Recupere Sprout de um zcashd `wallet.dat` ou de uma chave de gastos independente no CLI.

Se o arquivo já tiver dados de note gastáveis e uma testemunha em cache, Argos pode oferecer **Retirar fundos de Sprout** sem verificar a chain. Caso contrário, pode executar uma verificação retomável de todos os blocos pela rede P2P. Essa verificação é grande e lenta. O ponto de verificação gravado permite gastos, então proteja-o como protegeria a carteira original.

O valor de Sprout só pode chegar a Sapling. Depois que os fundos de Sapling forem confirmados e estiverem disponíveis para gastos, mova-os para **Ironwood** usando uma carteira atual que ofereça suporte à conta recuperada de Sapling. Não pare em Sapling.

## Fundos recuperados e o pool Ironwood

Desde que a atualização Ironwood (NU6.3) foi ativada em 28 de julho de 2026, o pool Orchard permite apenas gastos. Nenhum valor novo pode entrar nele, e o valor existente sai pela catraca para Ironwood.

Se seus fundos recuperados estiverem em Orchard, mova-os para Ironwood usando o **fluxo de migração integrado de uma carteira atual**. Orchard serve apenas para saída após NU6.3.

Zkool 6.37.0 é a versão atual em 12 de novembro de 2026 e oferece suporte a Ironwood. Use a versão 6.35.0 ou posterior: versões anteriores não conhecem a altura de ativação de NU7 na Mainnet (bloco 3,543,405), então criam transações pelas regras anteriores a NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)). Seu projeto de migração prioriza a privacidade, mas não equivale a declarar conformidade com ZIP 318. Outras carteiras atuais podem usar uma migração em etapas no estilo ZIP 318. Siga a tela de migração atual da carteira instalada e as notas da versão, em vez de inventar um valor ou cronograma manual.

Uma migração em etapas pode usar várias transações, então o total das taxas pode ser maior do que em uma transferência única.

> **Os valores da migração são públicos.** Quando o valor atravessa a catraca, a quantia e a altura do bloco ficam visíveis on-chain, embora o remetente e o destinatário continuem blindados. Use a política de migração privada/em etapas integrada à carteira quando a privacidade for importante e, quando apropriado, use privacidade no nível da rede, como Tor ou outra camada de privacidade confiável. A privacidade de rede pode ocultar o vínculo com seu endereço IP; ela não oculta o valor público que atravessa a catraca.

## Recuperação avançada com ZExCavator

[ZExCavator](https://github.com/zingolabs/zexcavator) é um projeto de recuperação de Zingo Labs **em desenvolvimento**, atualmente focado em arquivos de carteira de Zecwallet Lite e na migração de formatos de carteira. O README atualmente orienta usuários que querem recuperar fundos a usar a opção de exportação **Zingolib**, enquanto o suporte mais completo a ZeWIF continua em desenvolvimento.

Considere-o uma ferramenta avançada para casos específicos, não o caminho padrão de recuperação. Para seeds comuns de Zecwallet Lite, arquivos de carteira, zcashd `wallet.dat` e chaves de gastos independentes compatíveis, tente Argos primeiro. Confira em uma carteira mantida tudo o que for recuperado por ZExCavator antes de confiar nos resultados.

## Recuperação profissional se você não tem a seed

Se a seed ou a chave foi perdida, não é possível iniciar uma restauração feita por você. Algumas pessoas nessa situação recorrem a uma empresa especializada em recuperação para senhas esquecidas, falhas de hardware ou discos ilegíveis.

Esse caminho não é o mesmo que restaurar uma seed que você ainda tem. Não entregue uma seed funcional a alguém que se ofereça para "recuperá-la" para você. Golpes que usam esse serviço são comuns.

[Unciphered](https://unciphered.com) é uma empresa que faz esse trabalho internamente e já foi mencionada em publicações como a Wired. Ela oferece serviços gerais de recuperação de criptomoedas, não uma ferramenta específica para Zcash, e cobra pelo trabalho. ZecHub não endossa nenhuma empresa de recuperação. Se você seguir esse caminho, confirme o domínio oficial por conta própria e considere golpista qualquer pessoa que entre em contato primeiro por mensagem direta.

Se você ainda tem uma seed ou chave de gastos funcional, comece por um caminho de recuperação sob seu controle, como Zkool ou Argos na sua própria máquina.

## YWallet não é mais mantido

YWallet foi a ferramenta de recuperação recomendada nesta página durante muito tempo, e muitos guias antigos ainda a indicam.

O desenvolvedor agora afirma que YWallet não oferece mais suporte a Zcash desde a atualização Ironwood e direciona usuários de Zcash para **Zkool**, o sucessor mantido. Preserve o material antigo de seed/chave de YWallet, mas não comece uma nova migração de Zcash em YWallet.

Se você já tem material de recuperação de Zcash de YWallet, restaure-o em Zkool usando o caminho compatível de seed/chave acima.

## Páginas relacionadas

- [Carteiras](/using-zcash/wallets) - quais carteiras são mantidas e sua Ironwood prontidão, incluindo Argos
- [Ironwood](/zcash-tech/ironwood) - o que a atualização mudou e por que os fundos migram
- [Memorandos](/using-zcash/memos) - como funcionam os memorandos criptografados
- [Chaves de visualização](/zcash-tech/viewing-keys) - acesso somente para leitura, sem poder de gastar
- [Nós Lightwallet](/zcash-tech/lightwallet-nodes) - endpoints públicos lightwalletd que Argos pode usar
- [Argos guia do usuário](https://argos.sovright.com/guide.html) - tutorial oficial de Sovright
- [Naomi Brockwell sobre ferramentas de recuperação](https://x.com/naomibrockwell/status/2079146521405333526) - tutorial de Argos e uma observação sobre recuperação profissional
