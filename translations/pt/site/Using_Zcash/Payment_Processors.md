<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Processadores Zcash Payment

Formas de aceitar ZEC como comerciante, comparadas lado a lado. Cada item foi verificado no próprio site e na API do provedor em **29 jul 2026**, exceto Zcash Payment Service, adicionado em **1 nov 2026**, e PetraPay, adicionado em **9 dez 2026**.

O suporte a ativos de privacidade muda com frequência, então cada linha tem sua própria data de verificação. Se você estiver lendo isto meses depois, confira o site do provedor antes de fazer a integração.

<div class="processor-table">

| Processador | Custódia | ZEC blindado | Hospedagem própria | Taxa do comerciante | Regiões / KYC | Verificado |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Não custodiante | Sim, Orchard por meio de Unified Addresses | Sim, código aberto | 1% por pagamento, grátis se hospedado por você | Sem KYC, regiões não informadas | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Não custodiante, somente chave de visualização | Sim, somente blindado (Sapling, Orchard, UA) | Sim, código aberto | Nenhuma, você paga apenas as taxas de rede | Global, sem KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Não custodiante, somente chave de visualização de entrada | Sim, somente blindado (Sapling e Orchard) | Sim, apenas hospedagem própria, código aberto | Nenhuma, você paga apenas as taxas de rede | Sem conta, sem KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Não custodiante | Sim, somente Orchard, endereço novo para cada pagamento | Sim, código aberto (MIT) | Sem taxa para o comerciante, a cotação do cliente inclui taxas de conversão | Sem conta, sem KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Não custodiante | Sim, Sapling e Orchard | Não, serviço hospedado | Sessão pré-paga, preço não publicado | KYC não informado, regiões não informadas | 2026-07-29 |
| [Flexa](https://flexa.co/) | Cliente mantém a própria custódia, comerciante recebe em moeda fiduciária | Cliente paga com fundos blindados; recebimento não documentado | Não | 1% por pagamento | EUA e 37 países SEPA, ZEC na UE não confirmado | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Não custodiante por padrão | Não, somente endereço transparente | Não | 0,5%, ou 1% com conversão | Global, exceto onde proibido, sem KYC para começar | 2026-07-29 |
| Plisio — pagamentos suspensos, site inacessível | Custodiante, apesar do marketing | Não documentado | Não | 0,5% pela API, 1,5% white label | Sem KYC para receber | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Custodiante, off-chain | Não, depósitos blindados são rejeitados | Não | Transferências gratuitas entre carteiras, 0,8% nos saques | Com restrição geográfica, ZEC removido da França, Espanha, Itália e Polônia | 2026-07-29 |

</div>

### O que significam as colunas

**Custódia** indica se o processador mantém seus ZEC. Não custodiante significa que eles vão para uma carteira que você controla.

**ZEC blindado** indica se você pode receber pagamentos no pool blindado. Somente transparente significa que os valores e endereços ficam públicos na blockchain.

**Hospedagem própria** indica se você pode executar o software por conta própria, sem uma empresa intermediária.

**Taxa do comerciante** não inclui as taxas de rede do Zcash, que alguém paga em todos os casos.

Quando um provedor não publica uma informação, o item diz "não informado" ou "não documentado", em vez de fazer suposições. Isso não significa "nenhum".

### Qual escolher

Para ter mais privacidade e controle, use **BTCPay Server**, um **CipherPay** hospedado por você ou **Zcash Payment Service**, se você puder adicionar um pouco de código ao seu site. Os três oferecem suporte a pagamentos blindados, têm código aberto e não mantêm fundos seus.

Para aceitar pagamentos em uma loja física, em vez de online, use **Flexa**.

Para um gateway hospedado que aceite pagamentos transparentes, use **NOWPayments**. **Plisio** suspendeu os pagamentos e o site não resolve mais o endereço (veja o aviso datado na seção abaixo), então não o escolha.

Vale repetir uma ressalva: um processador que aceita somente pagamentos transparentes publica cada valor e endereço de pagamento na blockchain. E, em qualquer processador hospedado e não custodiante, você entrega sua chave de visualização, então a empresa pode ver seus pagamentos, embora não possa gastá-los. A hospedagem própria é a única maneira de evitar isso.

<div class="processor-note">

**Aviso sobre o serviço ZGo, 29 jul 2026.** O backend ZGo em api.zgo.cash retornou HTTP 503 em todos os endpoints durante a verificação desta página. O projeto não foi abandonado e seu responsável esteve ativo na comunidade neste mês, mas confirme se o serviço está funcionando antes de depender dele.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="Logotipo de CipherPay" class="processor-logo" />
- **Tipo de suporte**: Blindado (Orchard, por meio de Unified Addresses)
- **Descrição**: Aceite Zcash em minutos. Não custodiante, nenhum dado do comprador, sem intermediários.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="Logotipo de CipherPay" width="200" hidden />

Você fornece a CipherPay uma chave somente para visualização, então os pagamentos vão diretamente para sua própria carteira e ela nunca mantém fundos. O sistema usa um endereço novo para cada fatura.

Somente Orchard. Não há suporte a Sapling nem a endereços transparentes, embora o README do repositório mencione Sapling.

O custo é de 1% por pagamento, e nada se você executar o sistema por conta própria. Tudo é de código aberto, como binário Rust com SQLite ou como imagem Docker. Não há KYC, e os compradores não precisam de conta.

As integrações incluem Shopify, WooCommerce, uma API REST, checkout hospedado, links de pagamento e QR presencial.

Há dois pontos a considerar. O serviço foi lançado em fevereiro de 2026 e não tem auditoria de segurança publicada. No plano hospedado, o operador mantém sua chave de visualização e pode ver seus pagamentos. A hospedagem própria elimina isso. Os pagamentos blindados também são definitivos, então, para receber um reembolso, o comprador precisa fornecer um endereço.

**Última verificação:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="Logotipo de BTCPay Server" class="processor-logo" />
- **Tipo de suporte**: Somente blindado (Sapling, Orchard, Unified Address)
- **Descrição**: BTCPay Server é um processador de pagamentos em criptomoedas, hospedado pelo próprio usuário e de código aberto.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="Logotipo de BTCPay Server" width="200" hidden />

É a opção mais segura em relação à custódia. O backend da carteira permite apenas a visualização e não mantém a seed nem a chave secreta, então nem mesmo um servidor comprometido pode gastar seu dinheiro.

Aceita somente pagamentos blindados, incluindo Sapling, Orchard e Unified Addresses. Não há alternativa transparente, então não conte com ela.

Para instalar, você precisa do fork Docker btcpay-zcash no branch feat/zec, além de uma chave de visualização exportada de uma carteira como Zkool ou Zingo. Por padrão, ele se conecta a um lightwalletd remoto, ou você pode executar Zebra e lightwalletd por conta própria.

Uma limitação que você deve conhecer: o plugin usa uma única carteira Zcash para todas as lojas em uma instância, então não o execute em um servidor compartilhado. O suporte a carteiras por loja está em desenvolvimento.

O software não cobra taxa. Você paga as taxas de rede do Zcash e o custo da hospedagem.

**Última verificação:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Tipo de suporte**: Somente blindado (Sapling e Orchard)
- **Descrição**: Um processador Zcash payment gratuito e hospedado por você para comerciantes online, executado em um contêiner Docker ou incorporado como crate Rust.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Um processador gratuito e de código aberto (MIT), criado por Andrew Arnott, que já o usa para pagamentos reais no próprio aplicativo.

Ele mantém apenas uma chave de visualização de entrada (uma UIVK). Pode ver os pagamentos chegarem, mas não pode gastá-los, então nem um servidor comprometido pode movimentar seus fundos. A chave fica no seu próprio servidor, portanto nenhuma empresa vê seus pagamentos.

Cada checkout recebe um Unified Address novo, com receptores Sapling e Orchard, sem receptor transparente. Os pagamentos vão diretamente para sua própria carteira.

Não há taxa, conta nem medidor de uso. Você paga as taxas de rede do Zcash e a hospedagem.

É apenas para hospedagem própria: um contêiner Docker ou um crate Rust dentro de um aplicativo que você já executa. Ele lê a chain de um servidor lightwalletd à sua escolha, então você não precisa de um nó integral.

A configuração exige código, não um plugin. Seu site solicita ao serviço um endereço de pagamento e um código QR no checkout, e o serviço informa ao site quando o dinheiro chega, por meio de webhooks assinados. Há um cliente npm para backends JavaScript e TypeScript, além de uma [loja de demonstração](https://github.com/nerdcash/zcash-payment-demo-store) de código aberto para servir de modelo. Não há plugin Shopify nem WooCommerce, então você precisa controlar o código do seu site ou contar com um desenvolvedor que tenha esse controle.

Pontos a considerar. O projeto é novo: o repositório começou em junho de 2026, o cliente npm está na versão 0.1, ainda não há versões marcadas e não há auditoria de segurança publicada. A API não tem login próprio, então mantenha-a em uma rede privada e nunca a exponha à internet. E, como em qualquer pagamento blindado, para receber um reembolso o comprador precisa fornecer um endereço.

**Última verificação:** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Tipo de suporte**: Somente blindado (Orchard)
- **Descrição**: Um gateway de pagamento não custodiante em que os clientes pagam com qualquer um dos mais de 190 tokens e o comerciante recebe ZEC blindado.
- **URL**: [PetraPay](https://www.petrapay.xyz)

Os clientes pagam com USDC, ETH, SOL, BTC ou outro token, e uma conversão NEAR Intents envia ZEC blindado para sua própria carteira. Os clientes também podem pagar ZEC blindado diretamente com um QR ZIP-321. PetraPay afirma que nunca mantém fundos nem chaves, e a documentação e o código de código aberto (MIT) confirmam isso.

Você fornece um pool de Unified Addresses da sua carteira, e cada fatura ou checkout usa um endereço novo. O serviço nunca pede uma chave de visualização. Aceita somente endereços com receptor Orchard e rejeita endereços somente Sapling ou transparentes.

Você pode vender usando faturas, links de pagamento reutilizáveis, checkout hospedado, um botão npm "Pague com PetraPay", uma API REST com webhooks assinados ou um aplicativo de ponto de venda Android com impressão de recibos. As contas usam chaves derivadas de uma frase de 12 palavras, mantida no navegador, então não há e-mail, senha nem KYC. Você também pode executar sua própria instância.

O comerciante recebe o valor exato do checkout. As taxas de conversão e de rede estão incluídas na cotação exibida ao cliente, e uma instância hospedada pode adicionar uma taxa de plataforma, também mostrada nessa cotação.

Pontos a considerar. O projeto é novo: o repositório começou em setembro de 2026 e o pacote npm está na versão 0.1.0. A etapa de conversão é pública na chain do próprio pagador e no explorador NEAR Intents, mas o destinatário blindado de uso único impede que seus pagamentos sejam associados uns aos outros. O README diz que a liquidação Orchard foi verificada com cotações reais, mas ainda não com um pagamento de ponta a ponta usando fundos. Não há auditoria de segurança publicada. E, como em qualquer pagamento blindado, para receber um reembolso o comprador precisa fornecer um endereço.

**Última verificação:** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="Logotipo de ZGo" class="processor-logo" />
- **Tipo de suporte**: Blindado (Sapling e Orchard)
- **Descrição**: ZGo é uma plataforma de pagamentos eletrônicos que envia o pagamento diretamente do cliente para você, sem terceiros envolvidos.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="Logotipo de ZGo" width="200" hidden />

Um caixa que você executa no navegador, transformando um notebook, tablet ou celular em um terminal de checkout. Também há um plugin WooCommerce e uma API REST. Foi desenvolvido pela Vergara Technologies e financiado por Zcash Community Grants, incluindo a migração de zcashd para Zebra.

Os fundos vão diretamente do cliente para sua carteira, sem intermediários.

Aceita pagamentos blindados, incluindo Sapling e Orchard por meio de Unified Addresses, e segue o padrão ZIP 321. Nenhuma fonte atual diz que aceita endereços transparentes, então esta página não afirma mais isso.

Na prática, você não pode hospedá-lo por conta própria. ZGo executa a infraestrutura Zcash para você e não publica um guia de implantação. O código está disponível no próprio Git server do mantenedor, embora a cópia GitLab que as pessoas costumam encontrar seja um espelho desatualizado de 2022.

Ele também não é gratuito. ZGo vende sessões pré-pagas e exige uma sessão Pro para WooCommerce, mas a página de preços está inacessível no momento, então nenhum valor é informado aqui.

**Última verificação:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Logotipo de Flexa" class="processor-logo" />
- **Tipo de suporte**: O cliente paga com fundos blindados; recebimento não documentado
- **Descrição**: Flexa é uma rede de pagamentos que permite aos clientes gastar ativos digitais, incluindo Zcash, em lojas físicas usando uma carteira sob sua própria custódia.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Logotipo de Flexa" width="200" hidden />

Flexa não é um gateway de checkout, então não é uma alternativa equivalente às outras opções desta página. O cliente abre uma carteira compatível com Flexa, como Zodl, exibe um código de uso único e a loja o escaneia. Não há fatura ZEC nem plugin de e-commerce.

O cliente mantém as próprias moedas até o momento do pagamento. Você, como comerciante, nunca recebe ZEC. Flexa liquida o pagamento com você na moeda que escolher, então a parte de criptomoedas fica sob responsabilidade dela.

O anúncio da própria Flexa descreve a integração com Zcash como uma forma de pagar com ZEC blindado. Não há informação publicada sobre o tipo de endereço para o qual Flexa envia os fundos.

A taxa é de 1% por pagamento, incluindo conversão e custódia, sem custo adicional.

Funciona nos Estados Unidos e, desde julho de 2026, em 37 países e territórios SEPA. Não foi informado se é possível gastar ZEC especificamente na Europa.

**Última verificação:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="Logotipo de NOWPayments" class="processor-logo processor-logo-wide" />
- **Tipo de suporte**: Somente transparente
- **Descrição**: NOWPayments é um gateway de pagamentos em criptomoedas que permite aos comerciantes aceitar Zcash payments e doações com facilidade.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="Logotipo de NOWPayments" width="200" hidden />

Não oferece suporte a pagamentos blindados. A documentação orienta você a definir um endereço transparente para Zcash, e ZEC é a única moeda para a qual faz essa indicação. Todos os pagamentos que você recebe ficam públicos na blockchain.

Não custodiante por padrão. A página de perguntas frequentes diz que eles não armazenam fundos nem mantêm chaves privadas. Há um saldo opcional sob custódia, então confira as configurações da sua conta se precisar ter certeza.

As taxas são de 0,5% para um pagamento direto ou 1% para pagamentos com várias moedas, taxa fixa ou "taxa paga pelo usuário", além das taxas de rede.

Disponível globalmente, exceto onde a lei proíbe. Você não precisa de KYC para começar a aceitar criptomoedas, apenas para sacar moeda fiduciária.

**Última verificação:** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Logotipo de Plisio" class="processor-logo processor-logo-wide" />

> **Site inacessível — verificado em 16 dez 2026.** plisio.net não resolve mais no DNS, então os links para ele foram removidos desta página. Na última verificação do site, em 12 nov 2026, a página inicial informava que os pagamentos recebidos e enviados estavam temporariamente suspensos enquanto o serviço era restaurado. Não envie fundos para Plisio, a menos que o provedor volte a estar acessível e confirme que os pagamentos foram retomados. Os detalhes abaixo sobre taxas, custódia e suporte a endereços foram revisados pela última vez em 29 jul 2026 e não foram verificados novamente.

- **Tipo de suporte**: Transparente (não documentado)
- **Descrição**: Plisio é um gateway de pagamentos em criptomoedas que já listou suporte a Zcash. O processamento de pagamentos foi suspenso e o site está inacessível no momento; veja o aviso datado acima.
- **URL**: plisio.net (atualmente inacessível)
<img src="/content-images/plisio-wordmark.png" alt="Logotipo de Plisio" width="200" hidden />

Considere-o custodiante. O marketing da Plisio o chama de não custodiante, mas as próprias páginas de ajuda descrevem saldos mantidos na plataforma, armazenamento a frio e um processo de saque. Não foi possível confirmar a alegação de que não é custodiante.

A Plisio nunca informa quais tipos de endereços Zcash usa, então considere que são transparentes até que alguém confirme o contrário.

A carteira é gratuita, o gateway e a API custam 0,5%, e o White Label custa 1,5%. White Label é uma versão rebranded do serviço hospedado deles, não hospedagem própria.

Você não precisa de KYC para receber pagamentos, e não há uma lista publicada de países com restrições.

**Última verificação:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Logotipo do Pay Binance" class="processor-logo" />
- **Tipo de suporte**: Somente transparente; depósitos blindados são rejeitados
- **Descrição**: O Pay Binance é uma plataforma de pagamentos em criptomoedas compatível com Zcash payments.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Logotipo do Pay Binance" width="200" hidden />

Binance rejeita ZEC enviados de endereços blindados. Foi por causa dessa rejeição que os endereços TEX foram criados.

É totalmente custodiante. Os pagamentos são movimentados off-chain entre carteiras do Pay Binance, e você precisa de uma conta Binance verificada.

As transferências entre carteiras são gratuitas, os pagamentos a comerciantes custam 0,8%, com limite de 5 USD, e comerciantes de Mini Program pagam 1%.

Confira a disponibilidade na sua região antes de depender do serviço. O Pay Binance não é oferecido em alguns países e setores, ZEC foi removido para usuários na França, Espanha, Itália e Polônia desde 2023, e o serviço no EEE sofreu interrupções por causa da MiCA.

**Última verificação:** 2026-07-29

---

### Não aceita mais ZEC

Ambos já foram listados aqui. A lista de moedas atual de cada provedor foi verificada em 29 jul 2026, e Zcash não aparece mais em nenhum dos dois.

**CoinPayments** não lista ZEC na lista de moedas v2, na lista legada nem na API de moedas atual, e seu artigo sobre Zcash agora redireciona para a página inicial.

**CoinGate** não lista ZEC na página de moedas aceitas nem na API pública. Nenhuma remoção foi anunciada, então o motivo e a data são desconhecidos.

Se algum deles voltar a aceitar Zcash, adicione-o novamente com uma nova data de verificação.

### Como manter esta página atualizada

O suporte a moedas de privacidade muda bastante, então a precisão desta página depende da última verificação. Quando você fizer uma revisão:

1. Confira a lista de moedas ou a API do próprio provedor. As listas de terceiros estavam desatualizadas para ambos os processadores removidos acima.
2. Confira quais tipos de endereço Zcash são aceitos. "Aceita Zcash" geralmente significa apenas endereços transparentes.
3. Atualize a data de verificação na tabela e na seção do provedor correspondente.
