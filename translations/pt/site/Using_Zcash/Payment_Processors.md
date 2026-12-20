<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Payment Processadores

Oito maneiras de aceitar ZEC como comerciante, comparadas lado a lado. Cada uma foi conferida no site e na API do próprio provedor em **29 jul 2026**. O suporte a moedas de privacidade muda com frequência, então confirme no site do provedor antes de integrar.

## Qual escolher

Para ter mais privacidade e controle, use **BTCPay Server**, um **CipherPay** auto-hospedado ou **Zcash Payment Service** se puder adicionar um pouco de código ao seu site. Os três são blindados, de código aberto e não mantêm fundos para você.

Para aceitar pagamentos em uma loja física, em vez de online, use **Flexa**.

Para um gateway hospedado que aceite pagamentos transparentes, use **NOWPayments**. **Plisio** suspendeu os pagamentos (veja o aviso datado na seção abaixo), então não escolha essa opção por enquanto.

Vale repetir uma ressalva: um processador que aceita apenas pagamentos transparentes publica na blockchain o valor e o endereço de cada pagamento. E, com qualquer processador hospedado e não custodiante, você entrega sua chave de visualização, então a empresa pode ver seus pagamentos, embora não possa gastá-los. A única maneira de evitar isso é hospedar o serviço por conta própria.

**ZGo aviso sobre o serviço, 29 jul 2026.** O backend de ZGo em api.zgo.cash retornou HTTP 503 em todos os endpoints durante a verificação desta página. O projeto não foi abandonado e seu mantenedor esteve ativo na comunidade neste mês, mas confirme se o serviço está funcionando antes de depender dele.

## Compare as opções

[[

### Como ler os cartões

- **Custódia** indica se o processador mantém sua ZEC. Não custodiante significa que ela fica em uma carteira que você controla.
- **ZEC blindado** indica se você pode receber pagamentos no pool blindado. Apenas transparente significa que o valor e os endereços são públicos na blockchain.
- **Auto-hospedagem** indica se você pode executar o software por conta própria, sem uma empresa intermediária.
- **Taxa do comerciante** não inclui as taxas de rede do Zcash, que alguém paga em todos os casos.

Quando um provedor não publica uma informação, a seção diz "não informado" ou "não documentado", em vez de fazer suposições. Isso não significa "não".

## [CipherPay](https://www.cipherpay.app)

*Aceite Zcash em minutos, sem custódia, sem dados do comprador e sem intermediários.*

Você fornece a CipherPay uma chave somente de visualização, então os pagamentos vão direto para sua própria carteira e ela nunca mantém fundos. O serviço usa um endereço novo para cada fatura.

Apenas Orchard. Não há suporte a Sapling nem a endereços transparentes, embora o README do repositório mencione Sapling.

Custa 1% por pagamento e é totalmente gratuito se você mesmo hospedar o serviço. Tudo é de código aberto, como binário de Rust com SQLite ou como imagem de Docker. Não há KYC, e os compradores não precisam de uma conta.

As integrações incluem Shopify, WooCommerce, uma API REST, checkout hospedado, links de pagamento e QR code para pagamentos presenciais.

Há dois pontos a considerar. O serviço foi lançado em fevereiro de 2026 e não tem auditoria de segurança publicada. Na versão hospedada, o operador mantém sua chave de visualização e pode ver seus pagamentos. Hospedar o serviço por conta própria elimina esse risco. Pagamentos blindados também são definitivos, então, para receber um reembolso, o comprador precisa fornecer um endereço.

**Última verificação:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server é um processador de pagamentos em criptomoedas, de código aberto e auto-hospedado.*

É a opção mais segura em termos de custódia. O backend da carteira é somente de visualização e não guarda seed nem chave secreta, então, mesmo que o servidor seja comprometido, ninguém pode gastar seus fundos.

Aceita apenas pagamentos blindados, por meio de Sapling, Orchard e endereços unificados. Não há opção transparente, então não conte com ela.

Para instalar, você precisa do fork btcpay-zcash Docker na branch feat/zec, além de uma chave de visualização exportada de uma carteira como Zkool ou Zingo. Por padrão, ele se conecta a um lightwalletd remoto, ou você pode executar Zebra e lightwalletd por conta própria.

Há uma limitação que você deve conhecer: o plugin usa uma única carteira Zcash para todas as lojas de uma instância, então não o execute em um servidor compartilhado. O suporte a carteiras por loja está em desenvolvimento.

O software não cobra taxas. Você paga as taxas de rede do Zcash e os custos de hospedagem.

**Última verificação:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Um processador Zcash payment gratuito e auto-hospedado para comerciantes online, executado como um contêiner Docker ou incorporado como um crate Rust.*

Um processador gratuito e de código aberto (MIT), criado por Andrew Arnott, que já o usa para pagamentos reais no próprio aplicativo.

Ele mantém apenas uma chave de visualização de entrada (uma UIVK). Pode ver os pagamentos chegar, mas não pode gastá-los, então, mesmo que o servidor seja comprometido, ninguém pode mover seus fundos. A chave fica no seu próprio servidor, então nenhuma empresa vê seus pagamentos.

Cada checkout recebe um novo endereço unificado com receptores Sapling e Orchard, sem receptor transparente. Os pagamentos vão direto para sua própria carteira.

Não há taxas, conta nem medidor de uso. Você paga as taxas de rede do Zcash e a hospedagem.

O serviço só pode ser auto-hospedado: em um contêiner Docker ou como crate Rust dentro de um aplicativo que você já executa. Ele lê a chain de um servidor lightwalletd escolhido por você, então não precisa de um nó integral.

A configuração exige código, não um plugin. No checkout, seu site solicita ao serviço um endereço de pagamento e um QR code, e o serviço avisa seu site quando o pagamento chega por meio de webhooks assinados. Há um cliente npm para backends JavaScript e TypeScript, além de uma [loja de demonstração](https://github.com/nerdcash/zcash-payment-demo-store) de código aberto que você pode usar como referência. Não há plugin para Shopify nem para WooCommerce, então você precisa controlar o código do seu site ou contar com um desenvolvedor que tenha esse acesso.

Pontos a considerar. O projeto é novo: o repositório começou em junho de 2026, o cliente npm está na versão 0.1, ainda não há versões marcadas e não há auditoria de segurança publicada. A API não tem autenticação própria, então mantenha-a em uma rede privada e nunca a exponha à internet. E, como em qualquer pagamento blindado, para receber um reembolso o comprador precisa fornecer um endereço.

**Última verificação:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo é uma plataforma de pagamentos eletrônicos que conecta diretamente seu cliente a você, sem terceiros.*

Um caixa que você executa no navegador, transformando um laptop, tablet ou celular em um terminal de checkout. Também há um plugin WooCommerce e uma API REST. Foi criado pela Vergara Technologies e financiado por Zcash Community Grants, inclusive na migração de zcashd para Zebra.

Os fundos vão direto do cliente para sua carteira, sem intermediários.

Aceita pagamentos blindados por meio de Sapling e Orchard em endereços unificados, e segue o padrão ZIP 321. Nenhuma fonte atual diz que aceita endereços transparentes, então esta página deixou de afirmar isso.

Na prática, você não pode hospedar o serviço por conta própria. ZGo executa a infraestrutura Zcash para você e não publica um guia de implantação. O código-fonte está disponível no servidor Git do próprio mantenedor, embora a cópia GitLab que as pessoas geralmente encontram seja um espelho desatualizado de 2022.

O serviço também não é gratuito. ZGo vende sessões pré-pagas e exige uma sessão Pro para WooCommerce, mas a página de preços está inacessível no momento, então nenhum valor é informado aqui.

**Última verificação:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa é uma rede de pagamentos que permite que clientes gastem ativos digitais, incluindo Zcash, em lojas físicas usando uma carteira sob autocustódia.*

Flexa não é um gateway de checkout, então não substitui as outras opções aqui. O cliente abre uma carteira compatível com Flexa, como Zodl, mostra um código de uso único e a loja o escaneia. Não há fatura de ZEC nem plugin de comércio eletrônico.

O cliente mantém suas próprias moedas até o momento do pagamento. Como comerciante, você nunca recebe ZEC. Flexa faz o acerto com você na moeda que escolher, então eles cuidam da parte relacionada às criptomoedas.

O anúncio da própria Flexa descreve a integração com Zcash como uma forma de pagar com ZEC blindado. Não há informação publicada sobre o tipo de endereço para o qual Flexa recebe os pagamentos.

A taxa é de 1% por pagamento, com conversão e custódia incluídas sem custo adicional.

O serviço funciona nos Estados Unidos e, desde julho de 2026, em 37 países e territórios da SEPA. Não há informação sobre a possibilidade de gastar ZEC especificamente na Europa.

**Última verificação:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments é um gateway de pagamentos em criptomoedas que permite que comerciantes aceitem Zcash payments e doações com facilidade.*

Não oferece suporte a pagamentos blindados. A documentação orienta você a configurar um endereço transparente para Zcash, e ZEC é a única moeda destacada dessa forma. Cada pagamento que você recebe é público na blockchain.

Por padrão, não é custodiante. O FAQ diz que o serviço não armazena fundos nem mantém chaves privadas. Há um saldo de custódia opcional, então confira as configurações da sua conta se precisar ter certeza.

As taxas são de 0,5% para um pagamento simples ou 1% para pagamentos com várias moedas, taxa fixa ou "taxa paga pelo usuário", além das taxas de rede.

Disponível no mundo todo, exceto onde a lei proíbe. Você não precisa de KYC para começar a aceitar criptomoedas, apenas para sacar moeda fiduciária.

**Última verificação:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio é um gateway de pagamentos em criptomoedas que já listou suporte a Zcash. O processamento de pagamentos está suspenso no momento; veja o aviso datado acima.*

> **Pagamentos suspensos — verificado em 12 nov 2026.** A Plisio[página inicial](https://plisio.net/) informa que os pagamentos de entrada e saída estão temporariamente suspensos enquanto o serviço é restaurado. Consulte o provedor antes de enviar fundos. A página específica de Zcash retorna 404 no momento; isso não confirma que ZEC tenha sido removido da lista. Os detalhes sobre taxas, custódia e suporte a endereços abaixo foram revisados pela última vez em 29 jul 2026 e não foram verificados novamente.

Considere o serviço custodiante. O material de divulgação da Plisio o descreve como não custodiante, mas as próprias páginas de ajuda falam de saldos mantidos na plataforma, armazenamento frio e um processo de saque. Não foi possível confirmar a alegação de que não é custodiante.

A Plisio nunca informa quais tipos de endereço Zcash usa, então considere-os transparentes até que alguém confirme o contrário.

A carteira é gratuita, o gateway e a API custam 0,5%, e o White Label custa 1,5%. White Label é uma versão com a marca da empresa do serviço hospedado, não uma opção de auto-hospedagem.

Você não precisa de KYC para receber pagamentos, e não há uma lista publicada de países com restrições.

**Última verificação:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay é uma plataforma de pagamentos em criptomoedas compatível com Zcash payments.*

Binance rejeita ZEC enviados de endereços blindados. Essa rejeição levou à criação dos endereços TEX.

O serviço é totalmente custodiante. Os pagamentos são transferidos off-chain entre carteiras Binance Pay, e você precisa de uma conta Binance verificada.

Transferências entre carteiras são gratuitas. Saques de comerciantes custam 0,8%, com limite de 5 USD, e comerciantes do Mini Program pagam 1%.

Confira a disponibilidade na sua região antes de depender do serviço. O Binance Pay não está disponível em alguns países e setores, ZEC foi removido da lista para usuários na França, Espanha, Itália e Polônia desde 2023, e o serviço no EEE foi afetado pela MiCA.

**Última verificação:** 2026-07-29

## Já não aceita ZEC

Ambos já foram listados aqui. A lista de moedas atual de cada provedor foi conferida em 29 jul 2026, e Zcash não aparece em nenhuma delas.

**CoinPayments** não lista ZEC na lista de moedas v2, na lista legada nem na API de moedas atual, e seu artigo sobre Zcash agora redireciona para a página inicial.

**CoinGate** não lista ZEC na página de moedas aceitas nem na API pública. Nenhuma remoção foi anunciada, então o motivo e a data são desconhecidos.

Se algum deles voltar a aceitar Zcash, adicione-o novamente com uma nova data de verificação.

## Como manter esta página precisa

O suporte a moedas de privacidade muda, então a precisão desta página depende da última verificação. Ao revisá-la:

1. Confira a lista de moedas ou a API do próprio provedor. As listas de terceiros estavam desatualizadas para os dois processadores removidos acima.
2. Confira quais tipos de endereço Zcash são aceitos. "Aceita Zcash" geralmente significa apenas endereços transparentes.
3. Atualize a data de verificação na tabela e na seção do provedor.
