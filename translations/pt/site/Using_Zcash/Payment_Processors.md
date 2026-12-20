<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Payment Processadores

Oito maneiras de aceitar ZEC como comerciante, comparadas lado a lado. Cada uma foi verificada no próprio site e na API do provedor em **29 de julho de 2026**. O suporte a moedas de privacidade muda com frequência, então confirme no site do provedor antes de fazer a integração.

## Qual escolher

Para ter mais privacidade e controle, use **BTCPay Server**, um **CipherPay** auto-hospedado ou **Zcash Payment Service** se você puder adicionar um pouco de código ao seu site. Os três são blindados, de código aberto e não retêm fundos para você.

Para receber pagamentos em uma loja, em vez de online, use **Flexa**.

Para um gateway hospedado em que pagamentos transparentes sejam aceitáveis, use **NOWPayments**. **Plisio** suspendeu os pagamentos (veja o aviso datado na seção correspondente abaixo), então não escolha esse serviço por enquanto.

Um ponto que vale repetir: um processador que aceita apenas pagamentos transparentes publica o valor e o endereço de cada pagamento na blockchain. E, com qualquer processador hospedado e não custodiante, você fornece sua chave de visualização, então a empresa consegue ver seus pagamentos, embora não possa gastá-los. A auto-hospedagem é a única forma de evitar isso.

**Aviso sobre o serviço ZGo, 29 de julho de 2026.** O backend ZGo em api.zgo.cash retornou HTTP 503 em todos os endpoints durante a verificação desta página. O projeto não foi abandonado e seu mantenedor esteve ativo na comunidade neste mês, mas confirme se o serviço está funcionando antes de depender dele.

## Compare as opções

[[

### Como ler os cartões

- **Custódia** indica se o processador retém sua ZEC. Não custodiante significa que ela vai para uma carteira que você controla.
- **ZEC blindado** indica se você pode receber pagamentos no pool blindado. Apenas transparentes significa que os valores e endereços são públicos na blockchain.
- **Auto-hospedagem** indica se você pode executar o software por conta própria, sem uma empresa intermediária.
- **Taxa do comerciante** não inclui as taxas de rede do Zcash, pagas por alguém em todos os casos.

Quando um provedor não publica alguma informação, a seção diz "não informado" ou "não documentado", em vez de fazer suposições. Isso não significa "não".

## [CipherPay](https://www.cipherpay.app)

*Aceite Zcash em minutos, sem custódia, sem dados do comprador e sem intermediários.*

Você fornece a CipherPay uma chave somente para visualização, então os pagamentos vão diretamente para sua própria carteira e ela nunca retém fundos. O serviço usa um endereço novo para cada fatura.

Somente Orchard. Não há suporte a Sapling nem a pagamentos transparentes, embora o README do repositório mencione Sapling.

O custo é de 1% por pagamento, e nada se você executar o serviço por conta própria. Tudo é de código aberto, como um binário Rust com SQLite ou uma imagem Docker. Não há KYC, e os compradores não precisam de uma conta.

As integrações incluem Shopify, WooCommerce, uma API REST, checkout hospedado, links de pagamento e QR code para pagamentos presenciais.

Há dois pontos a considerar. O serviço foi lançado em fevereiro de 2026 e não tem auditoria de segurança publicada. E, no plano hospedado, o operador detém sua chave de visualização e pode ver seus pagamentos. A auto-hospedagem elimina isso. Pagamentos blindados também são definitivos, então, para fazer um reembolso, o comprador precisa fornecer um endereço.

**Última verificação:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server é um processador de pagamentos em criptomoedas de código aberto e auto-hospedado.*

É a opção mais forte em termos de custódia. O backend da carteira permite apenas a visualização e não retém seed nem chave secreta, então, mesmo que o servidor seja comprometido, não é possível gastar seu dinheiro.

Aceita apenas pagamentos blindados, incluindo Sapling, Orchard e Unified Addresses. Não há alternativa transparente, então não conte com ela.

Para instalar, você precisa do fork btcpay-zcash Docker na branch feat/zec, além de uma chave de visualização exportada de uma carteira como Zkool ou Zingo. Por padrão, ele se conecta a um lightwalletd remoto, ou você pode executar Zebra e lightwalletd por conta própria.

Uma limitação que você precisa conhecer: o plugin usa uma única carteira Zcash para todas as lojas em uma instância, então não o execute em um servidor compartilhado. O suporte a carteiras individuais por loja está em desenvolvimento.

O software não cobra taxa. Você paga as taxas de rede do Zcash e os custos de hospedagem.

**Última verificação:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Um processador Zcash payment gratuito e auto-hospedado para comerciantes online, executado como um contêiner Docker ou incorporado como um crate Rust.*

Um processador gratuito e de código aberto (MIT), criado por Andrew Arnott, que já o usa para pagamentos reais em seu próprio app.

Ele retém apenas uma chave de visualização de entrada (uma UIVK). Pode ver os pagamentos chegarem, mas não pode gastá-los, então, mesmo que o servidor seja comprometido, ninguém consegue movimentar seus fundos. A chave fica no seu próprio servidor, então nenhuma empresa vê seus pagamentos.

Cada checkout recebe um novo endereço unificado com receptores Sapling e Orchard, sem receptor transparente. Os pagamentos vão diretamente para sua própria carteira.

Não há taxa, conta nem medidor de uso. Você paga as taxas de rede do Zcash e a hospedagem.

A solução é somente auto-hospedada: um contêiner Docker ou um crate Rust dentro de um app que você já executa. Ela lê a chain de um servidor lightwalletd que você escolher, então não precisa de um nó integral.

A configuração exige código, não um plugin. No checkout, seu site solicita ao serviço um endereço de pagamento e um QR code, e o serviço avisa seu site quando o dinheiro chega, por meio de webhooks assinados. Há um cliente npm para backends JavaScript e TypeScript, além de uma [loja de demonstração](https://github.com/nerdcash/zcash-payment-demo-store) de código aberto para usar como modelo. Não há plugin para Shopify nem para WooCommerce, então você precisa controlar o código do seu site ou contar com um desenvolvedor que tenha esse controle.

Pontos a considerar. É uma solução nova: o repositório começou em junho de 2026, o cliente npm está na versão 0.1, ainda não há versões marcadas e não existe auditoria de segurança publicada. A API não tem login próprio, então mantenha-a em uma rede privada e nunca a exponha à internet. E, como em qualquer pagamento blindado, para fazer um reembolso o comprador precisa fornecer um endereço.

**Última verificação:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo é uma plataforma de pagamentos eletrônicos que conecta você diretamente ao seu cliente, sem envolver terceiros.*

Um caixa que você executa no navegador transforma um laptop, tablet ou celular em um terminal de checkout. Também há um plugin WooCommerce e uma API REST. A solução foi criada pela Vergara Technologies e financiada por Zcash Community Grants, incluindo a migração de zcashd para Zebra.

Os fundos vão diretamente do cliente para sua carteira, sem intermediários.

Aceita pagamentos blindados, incluindo Sapling e Orchard por meio de Unified Addresses, e segue a ZIP 321. Nenhuma fonte atual informa que aceita endereços transparentes, então esta página não afirma mais que aceita.

Não é possível auto-hospedar a solução de verdade. ZGo executa a infraestrutura Zcash para você e não publica um guia de implantação. O código-fonte está disponível no servidor Git do próprio mantenedor, embora a cópia GitLab que as pessoas costumam encontrar seja um espelho desatualizado de 2022.

A solução também não é gratuita. ZGo vende sessões pré-pagas e exige uma sessão Pro para WooCommerce, mas a página de preços está inacessível no momento, então não informamos valores aqui.

**Última verificação:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa é uma rede de pagamentos que permite que clientes gastem ativos digitais, incluindo Zcash, em lojas físicas usando uma carteira sob autocustódia.*

Flexa não é um gateway de checkout, então não é uma conversão das outras opções desta página. O cliente abre uma carteira compatível com Flexa, como Zodl, mostra um código de uso único e a loja o escaneia. Não há fatura ZEC nem plugin de e-commerce.

O cliente mantém suas próprias moedas até o momento do pagamento. Você, como comerciante, nunca recebe ZEC. Flexa faz a liquidação na moeda que você escolher, então a parte de criptomoedas fica a cargo deles.

O anúncio da própria Flexa descreve a integração com Zcash como uma forma de pagar com ZEC blindado. Não há informação publicada sobre o tipo de endereço que Flexa recebe.

A taxa é de 1% por pagamento, incluindo conversão e custódia sem custo adicional.

O serviço está disponível nos Estados Unidos e, desde julho de 2026, em 37 países e territórios SEPA. Não foi informado se é possível gastar ZEC especificamente na Europa.

**Última verificação:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments é um gateway de pagamento em criptomoedas que permite que comerciantes aceitem Zcash payments e doações com facilidade.*

Não há suporte a pagamentos blindados. A documentação orienta você a configurar um endereço transparente para Zcash, e ZEC é a única moeda que destacam dessa forma. Todos os pagamentos que você recebe são públicos na blockchain.

Por padrão, não é custodiante. O FAQ informa que a empresa não armazena fundos nem retém chaves privadas. Há um saldo opcional sob custódia, então confira as configurações da sua conta se precisar ter certeza.

As taxas são de 0,5% para um pagamento direto ou 1% para pagamentos em várias moedas, com taxa fixa ou com "taxa paga pelo usuário", além das taxas de rede.

Disponível globalmente, exceto onde a lei proíbe. Você não precisa de KYC para começar a aceitar criptomoedas; só precisa para sacar moeda fiduciária.

**Última verificação:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio é um gateway de pagamento em criptomoedas que listou suporte a Zcash. O processamento de pagamentos está suspenso no momento; veja o aviso datado acima.*

> **Pagamentos suspensos — verificado em 12 de novembro de 2026.** A Plisio[página inicial](https://plisio.net/) informa que os pagamentos de entrada e saída estão temporariamente suspensos enquanto o trabalho de restauração está em andamento. Consulte o provedor antes de enviar fundos. A página específica de Zcash retorna 404 no momento; isso não confirma que ZEC tenha sido removido da lista. Os detalhes sobre taxas, custódia e suporte a endereços abaixo foram revisados pela última vez em 29 de julho de 2026 e não foram verificados novamente.

Considere o serviço custodiante. O marketing da Plisio o descreve como não custodiante, mas as páginas de ajuda da própria empresa mencionam saldos mantidos na plataforma, armazenamento a frio e um processo de saque. Não foi possível confirmar a alegação de que não é custodiante.

A Plisio nunca informa quais tipos de endereço Zcash usa, então considere-os transparentes até que alguém confirme o contrário.

A carteira é gratuita, o gateway e a API custam 0,5%, e o White Label custa 1,5%. White Label é uma reformulação da marca do serviço hospedado da empresa, não uma solução auto-hospedada.

Você não precisa de KYC para receber pagamentos, e não há uma lista publicada de países com restrições.

**Última verificação:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay é uma plataforma de pagamentos em criptomoedas que aceita Zcash payments.*

Binance rejeita ZEC enviados de endereços blindados. Essa rejeição é o motivo da criação dos endereços TEX.

O serviço é totalmente custodiante. Os pagamentos são movimentados off-chain entre carteiras Binance Pay, e você precisa de uma conta Binance verificada.

As transferências entre carteiras são gratuitas, os pagamentos aos comerciantes custam 0,8%, limitados a 5 USD, e os comerciantes de Mini Program pagam 1%.

Confira a disponibilidade na sua região antes de depender do serviço. O Binance Pay não está disponível em alguns países e setores, ZEC foi removido da lista para usuários na França, Espanha, Itália e Polônia desde 2023, e o serviço no EEE foi afetado pela MiCA.

**Última verificação:** 2026-07-29

## Não aceita mais ZEC

Ambos estavam listados aqui antes. A lista de moedas disponível no site de cada provedor foi verificada em 29 de julho de 2026, e Zcash não aparece mais em nenhum dos dois.

**CoinPayments** não lista ZEC na lista de moedas v2, na lista legada nem na API de moedas disponível, e o artigo Zcash agora redireciona para a página inicial.

**CoinGate** não lista ZEC na página de moedas aceitas nem na API pública. Nenhuma remoção da lista foi anunciada, então o motivo e a data são desconhecidos.

Se algum deles voltar a aceitar Zcash, adicione-o novamente com uma nova data de verificação.

## Como manter esta página atualizada

O suporte a moedas de privacidade muda, então esta página só é confiável até a data da última verificação. Ao revisá-la:

1. Confira a lista de moedas ou a API do próprio provedor. As listas de terceiros estavam desatualizadas para ambos os processadores removidos acima.
2. Confira quais tipos de endereço Zcash são aceitos. "Aceita Zcash" geralmente significa apenas endereços transparentes.
3. Atualize a data de verificação na tabela e na seção do provedor.
