# <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" alt="ícone de cadeado"/> Entrar com Zcash

<span className="inline-flex items-center gap-[6px]"><span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>Intermediário - 7 min</span>

Faça login comprovando que você controla um endereço Zcash, em vez de usar uma senha. Como os endereços protegidos ocultam saldos e histórico, comprovar o controle não expõe suas finanças. Dois modelos estão em uso atualmente: assinar um desafio ou enviar um pagamento protegido com um código no memo. Essa abordagem ainda está em estágio inicial, sem um padrão ratificado, e as implementações não são interoperáveis.

Este guia é para desenvolvedores que querem oferecer login sem senha e sem coletar dados pessoais, e para usuários que preferem não fornecer um endereço de e-mail a cada site.

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de alerta"/> O Problema

A maioria das opções de login vaza alguma informação:

- **Senhas e e-mail** criam uma conta vinculada à sua identidade, e ambos acabam em listas de dados vazados
- **Login por redes sociais** informa ao provedor de identidade todos os lugares em que você faz login e quando
- **Login com carteira em blockchains transparentes** é pior do que parece. Conectar uma carteira pode revelar ao site todo o seu saldo e histórico de transações, permanentemente

Geralmente, você precisa escolher entre conveniência e exposição de dados.

<br/>

## <img src="/content-images/celebration-spark-svgrepo-com-bc98dec7c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de brilho"/> Por que Zcash?

Zcash separa *comprovar o controle* de *revelar as finanças*:

- **Endereços protegidos** mantêm saldos e histórico de transações privados, então comprovar que você possui um não revela nada sobre o que você possui
- **Memos criptografados** podem transportar um código de login de uso único em privado dentro de uma transação
- **Chaves de visualização** permitem a divulgação seletiva, para que um aplicativo receba acesso de leitura exatamente ao que precisa, e nada mais

<br/>
## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de etapa"/> Como funciona

Surgiram duas abordagens. Ambas terminam com o app armazenando um identificador estável para você e sem senha.

### Abordagem 1: Assinar um desafio

1. O app gera um desafio aleatório de uso único
2. Sua carteira assina esse desafio com a chave por trás do seu endereço
3. O app verifica a assinatura e autentica você

Nada é transmitido, então não há taxa nem espera por um bloco. A especificação relevante é [ZIP 304, Assinaturas de Endereço Sapling](https://zips.z.cash/zip-0304), que ainda é um rascunho, por isso o suporte das carteiras à assinatura de mensagens varia.

### Abordagem 2: Prove isso com um pagamento protegido

1. O app gera um código de uso único e exibe uma solicitação de pagamento
2. Você envia uma pequena transação protegida com esse código no memo
3. O app monitora o memo, confere o código e autentica você

Isso funciona com carteiras que já oferecem suporte a memos hoje, o que inclui a maioria delas. A contrapartida é que há uma taxa de rede e você precisa esperar a confirmação.

### Mantendo o endereço privado

Um app não precisa armazenar seu endereço para reconhecer você. Algumas implementações fazem o hash dele junto com um valor específico do aplicativo, para que cada site veja um identificador estável diferente para o mesmo usuário. Isso impede que os sites comparem informações para vincular suas contas.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de caixa de ferramentas"/> Contrapartidas

Vale a pena entender antes de implementar ou depender disso.

| | Desafio assinado | Pagamento protegido |
|---|---|---|
| Custo | Grátis | Taxa de rede por login |
| Velocidade | Instantâneo | Aguarda confirmação |
| Suporte das carteiras | Limitado, ZIP 304 é um rascunho | Amplo, só precisa de memos |
| Deixa um registro na blockchain | Não | Sim, existe uma transação |

Limitações compartilhadas:

- **Por padrão, não há recuperação de conta.** Perder a chave significa perder a conta, a menos que o app implemente uma opção de recuperação
- **A reutilização do endereço pode vincular você.** Usar o mesmo endereço em muitos sites recria o problema de rastreamento, por isso os identificadores específicos do aplicativo são importantes
- **Não há um padrão ratificado.** Cada projeto tem seu próprio esquema, então um login criado para um não funciona com outro
- **Não garante anonimato por si só.** Ele oculta suas finanças do app, mas o app ainda pode criar um perfil do que você faz depois que entra

<br/>
## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de cancelamento"/> Erros comuns a evitar

- Reutilizar um código de desafio. Cada código deve ser usado uma única vez e expirar rapidamente, ou um código capturado poderá ser reproduzido
- Pedir aos usuários que enviem um valor significativo para fazer login. O pagamento é uma prova, então o valor deve ser insignificante
- Armazenar o endereço bruto quando um identificador específico do aplicativo faria o mesmo trabalho
- Presumir que a assinatura de mensagens funciona em todos os lugares. Verifique quais carteiras seus usuários realmente têm
- Tratar um memo como secreto depois do ocorrido. Ele prova que o remetente agiu; não é uma senha

<br/>

## <img src="/content-images/checked-checkbox-svgrepo-com-7ea19022da.svg" width="28" height="28" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de concluído"/> Projetos que exploram isso

Eles foram criados para a trilha **Login Zcash** de [Hackathon ZecHub 3.0](https://zechub.wiki/hackathon). São experimentos, não produtos finalizados, e mostram como a mesma ideia pode ser implementada de maneiras diferentes.

- **ZecAuth** - um protocolo de conexão de carteira para Zcash, nos moldes do que WalletConnect faz em outros contextos. O aplicativo exibe um código QR ou um link `zecauth://` que contém um desafio e os recursos solicitados, como login, solicitações de pagamento ou acesso de visualização. Sem transação, sem taxa, sem interação com a blockchain. Ele inclui uma especificação escrita do protocolo junto com o código
- **ZShield** - transforma um endereço protegido em um DID W3C e uma identidade do OpenID Connect. O navegador gera um par de chaves, o servidor emite um nonce por meio de uma interface no estilo ZIP 304, a carteira o assina e o servidor retorna um JWT. Como o resultado é compatível com OIDC, aplicativos existentes podem usá-lo sem integração personalizada
- **ZecPass** - comprova a titularidade por meio de um memo assinado e foi criado para que o aplicativo nunca descubra o endereço do usuário. Ele deriva um hash com escopo por aplicativo para usar como identificador estável, mantém os desafios de uso único e limitados no tempo e inclui um botão React pronto para integrar e uma biblioteca de verificação para Node
- **Portal** - login por meio do envio de uma transação protegida com um código de uso único no memo, funcionando na rede principal. O mesmo fluxo é reutilizado para liberar conteúdo pago e para enviar ou receber dinheiro por meio de um link
- **ZcashMe** - usa um pagamento protegido como prova de identidade e se concentra na lacuna entre computador e celular, para que fazer login em um laptop não exija uma extensão de navegador
- **ZBooks** - uma ferramenta de contabilidade e pagamentos que trata o login com Zcash como um recurso de autenticação reutilizável, e não como o próprio produto, e lê dados do tesouro por meio de um Full Viewing Key unificado

<br/>
## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de elos de corrente"/> Páginas relacionadas

- [Memorandos](/using-zcash/memos) - como funcionam os memorandos criptografados e como um código de login é enviado dentro de um deles
- [Chaves de visualização](/zcash-tech/viewing-keys) - conceder acesso somente leitura sem transferir poder de gasto
- [Mantendo registros com ZEC protegido](/zcash-use-cases/keeping-records-with-shielded-zec) - a mesma ideia de divulgação seletiva, aplicada à contabilidade
- [Enviar dinheiro sem vincular sua identidade](/zcash-use-cases/send-money-without-linking-identity) - por que a reutilização de endereços prejudica a privacidade

<br/>