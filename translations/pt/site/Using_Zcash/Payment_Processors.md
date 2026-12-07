<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Proprocessadores

Oito maneiras de aceitar ZEC como comerciante, comparadas lado a lado. Cada uma foi verificada no próprio site e na API do provedor em **29 July 2026**. O suporte a moedas de privacidade muda com frequência, então confirme no site do provedor antes de fazer a integração.

## Qual escolher

Para ter o máximo de privacidade e controle, use **BTCPay Server**, um **CipherPay** auto-hospedado ou **Zcash Payment Service**, se puder adicionar um pouco de código ao seu site. As três opções são protegidas, de código aberto e não custodiam seus fundos.

Para aceitar pagamentos em uma loja, em vez de online, use **Flexa**.

Para um gateway hospedado em que pagamentos transparentes sejam aceitáveis, use **NOWPayments**. **Plisio** suspendeu os pagamentos (veja o aviso datado na entrada abaixo), então não escolha essa opção por enquanto.

Vale repetir uma ressalva: um processador que aceita apenas pagamentos transparentes publica o valor e o endereço de cada pagamento na blockchain. E, com qualquer processador hospedado e não custodial, você entrega sua chave de visualização, então a empresa pode ver seus pagamentos, embora não possa gastá-los. A única maneira de evitar isso é hospedar você mesmo o serviço.

**Aviso sobre o serviço ZGo, 29 July 2026.** O backend de ZGo em api.zgo.cash retornou HTTP 503 em todos os endpoints enquanto esta página estava sendo verificada. O projeto não foi abandonado e seu mantenedor esteve ativo na comunidade neste mês, mas confirme se o serviço está funcionando antes de depender dele.

## Compare as opções

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQg b25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]
### Como ler os cartões

- **Custódia** indica se o processador mantém seu ZEC. Não custodial significa que ele vai para uma carteira que você controla.
- **ZEC blindado** indica se você pode receber pagamentos no pool blindado. Somente transparente significa que o valor e os endereços são públicos na blockchain.
- **Auto-hospedagem** indica se você pode executar o software por conta própria, sem uma empresa no meio.
- **Taxa do comerciante** não inclui as taxas da rede Zcash, que alguém paga em todos os casos.

Quando um provedor não publica alguma informação, a entrada diz "não informado" ou "não documentado", em vez de fazer suposições. Isso não é o mesmo que "não".

## [CipherPay](https://www.cipherpay.app)

*Aceite Zcash em minutos, não custodial, zero dados do comprador, sem intermediário.*

Você fornece a CipherPay uma chave somente para visualização, então os pagamentos vão diretamente para sua própria carteira, que nunca mantém fundos. Ela usa um endereço novo para cada fatura.

Somente Orchard. Não há suporte a Sapling nem a endereços transparentes, embora o README do repositório mencione Sapling.

Custa 1% por pagamento e nada se você executar por conta própria. Tudo é de código aberto, como um binário Rust com SQLite ou como uma imagem Docker. Não há KYC, e os compradores não precisam de uma conta.

As integrações incluem Shopify, WooCommerce, uma API REST, checkout hospedado, links de pagamento e QR presencial.

Dois pontos a considerar. Foi lançado em fevereiro de 2026 e não tem auditoria de segurança publicada. E, no plano hospedado, o operador mantém sua chave de visualização, podendo ver seus pagamentos. A auto-hospedagem elimina isso. Os pagamentos blindados também são definitivos, então, para um reembolso, o comprador precisa fornecer um endereço.

**Última verificação:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server é um processador de pagamentos em criptomoedas de código aberto e auto-hospedado.*

A opção mais robusta em termos de custódia. Seu backend de carteira é somente para visualização e não mantém nenhuma seed nem chave secreta, então, mesmo que o servidor seja comprometido, não é possível gastar seu dinheiro.

Somente blindado, com suporte a Sapling, Orchard e endereços unificados. Não há alternativa transparente, então não conte com uma.

Para instalá-lo, você precisa do fork btcpay-zcash Docker no branch feat/zec, além de uma chave de visualização exportada de uma carteira como Zkool ou Zingo. Por padrão, ele se conecta a um lightwalletd remoto, ou você pode executar Zebra e lightwalletd por conta própria.

Uma limitação a conhecer: o plugin usa uma única carteira Zcash para todas as lojas em uma instância, então não o execute em um servidor compartilhado. O suporte a carteiras por loja está em desenvolvimento.

O software em si não tem taxa. Você paga as taxas de rede de Zcash e os custos de hospedagem.

**Última verificação:** 2026-07-29
## [Serviço de Pagamento Zcash](https://github.com/nerdcash/zcash-payment-service)

*Um processador Zcash payment gratuito e auto-hospedado para comerciantes online, executado como um contêiner Docker ou incorporado como uma crate Rust.*

Um processador gratuito e de código aberto (MIT), criado por Andrew Arnott, que já o usa para pagamentos reais em seu próprio aplicativo.

Ele só mantém uma chave de visualização de entrada (uma UIVK). Pode ver os pagamentos chegando, mas não pode gastá-los; assim, mesmo que o servidor seja comprometido, ninguém poderá movimentar seus fundos. A chave fica no seu próprio servidor, então nenhuma empresa também vê seus pagamentos.

Cada finalização de compra recebe um endereço unificado novo, com receptores Sapling e Orchard, e sem um receptor transparente. Os pagamentos vão direto para sua própria carteira.

Não há taxa, conta ou medidor de uso. Você paga as taxas de rede Zcash e a hospedagem.

Ele só pode ser auto-hospedado: um contêiner Docker ou uma crate Rust dentro de um aplicativo que você já executa. Ele lê a blockchain de um servidor lightwalletd que você escolher, então não precisa de um nó completo.

A configuração exige código, não um plugin. No checkout, seu site solicita ao serviço um endereço de pagamento e um código QR, e o serviço informa seu site quando o dinheiro chega, por meio de webhooks assinados. Há um cliente npm para backends JavaScript e TypeScript, e um [loja de demonstração](https://github.com/nerdcash/zcash-payment-demo-store) de código aberto para copiar. Não há plugin para Shopify ou WooCommerce, então você precisa ter controle do código do seu site ou contar com um desenvolvedor que tenha esse controle.

Pontos a considerar. O projeto é novo: o repositório começou em junho de 2026, o cliente npm está na versão 0.1, ainda não há versões marcadas e não foi publicada nenhuma auditoria de segurança. A API não tem autenticação própria, então mantenha-a em uma rede privada e nunca a exponha à internet. E, como ocorre com qualquer pagamento protegido, para fazer um reembolso o comprador precisa fornecer um endereço.

**Última verificação:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo é uma plataforma de pagamentos eletrônicos que conecta diretamente seu cliente a você, sem envolver terceiros.*

Um caixa que você executa no navegador, transformando um laptop, tablet ou celular em um terminal de pagamento. Há também um plugin WooCommerce e uma API REST. Foi criado pela Vergara Technologies e financiado por Zcash Community Grants, inclusive para viabilizar a migração de zcashd para Zebra.

Os fundos vão direto do cliente para sua carteira, sem intermediários.

Protegido, com suporte a Sapling e Orchard por meio de endereços unificados, e segue a ZIP 321. Nenhuma fonte atual informa que ele lida com endereços transparentes, então esta página não afirma mais que lida.

Na prática, não é possível auto-hospedá-lo. ZGo opera a infraestrutura Zcash para você e não publica um guia de implantação. O código-fonte está disponível no próprio servidor Git do mantenedor, embora a cópia GitLab que as pessoas costumam encontrar seja um espelho desatualizado de 2022.

Também não é gratuito. ZGo vende sessões pré-pagas e exige uma sessão Pro para WooCommerce, mas a página de preços está inacessível no momento, então nenhum valor é informado aqui.

**Última verificação:** 2026-07-29
## [Flexa](https://flexa.co/)

*Flexa é uma rede de pagamentos que permite aos clientes gastar ativos digitais, incluindo Zcash, em estabelecimentos comerciais usando uma carteira de autocustódia.*

Flexa não é um gateway de checkout, portanto não é uma alternativa aos demais aqui. O cliente abre uma carteira compatível com Flexa, como Zodl, mostra um código de uso único e a loja o escaneia. Não há fatura de ZEC nem plugin de comércio eletrônico.

O cliente mantém suas próprias moedas até o momento do pagamento. Você, como comerciante, nunca recebe ZEC. Flexa faz a liquidação com você na moeda que escolher, então eles cuidam da parte cripto.

O próprio anúncio de Flexa descreve a integração com Zcash como pagamento com ZEC protegido. O tipo de endereço para o qual Flexa recebe os fundos não é informado em lugar algum.

A taxa é de 1% por pagamento, incluindo conversão e custódia, sem custo adicional.

Funciona nos Estados Unidos e, desde julho de 2026, em 37 países e territórios de SEPA. Não é informado se é possível gastar especificamente ZEC na Europa.

**Última verificação:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments é um gateway de pagamento cripto que permite que comerciantes aceitem Zcash payments e doações com facilidade.*

Não há suporte a transações protegidas. A documentação orienta você a definir um endereço transparente para Zcash, e ZEC é a única moeda que eles destacam dessa forma. Todos os pagamentos recebidos são públicos na blockchain.

Por padrão, não há custódia. O FAQ deles diz que não armazenam fundos nem mantêm chaves privadas. Há um saldo opcional sob custódia, então verifique as configurações da sua conta se precisar ter certeza.

As taxas são de 0.5% para um pagamento direto ou 1% para pagamentos com várias moedas, taxa fixa ou “taxa paga pelo usuário”, além das taxas de rede.

Disponível globalmente, exceto onde a lei proíbe. Você não precisa de KYC para começar a aceitar cripto; apenas para sacar moeda fiduciária.

**Última verificação:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio é um gateway de pagamento em criptomoedas que listou suporte a Zcash. O processamento de pagamentos está suspenso no momento; consulte o aviso datado acima.*

> **Pagamentos suspensos — verificado em 12 de novembro de 2026.** O [página inicial](https://plisio.net/) de Plisio informa que os pagamentos de entrada e saída estão temporariamente suspensos enquanto o trabalho de restauração está em andamento. Consulte o provedor antes de enviar fundos. A página específica de Zcash retorna 404 no momento; isso não comprova que ZEC tenha sido removido da lista. Os detalhes sobre taxas, custódia e suporte a endereços abaixo foram revisados pela última vez em 29 de julho de 2026 e não foram verificados novamente.

Considere que há custódia. O material de marketing de Plisio o descreve como sem custódia, mas as próprias páginas de ajuda descrevem saldos mantidos na plataforma, armazenamento a frio e um processo de saque. Não foi possível confirmar a alegação de ausência de custódia.

Plisio nunca informa quais tipos de endereço de Zcash utiliza, então considere que são transparentes até que alguém confirme o contrário.

A carteira é gratuita, o gateway e a API custam 0.5%, e o White Label custa 1.5%. White Label é uma reformulação da marca do serviço hospedado deles, não uma hospedagem própria.

Você não precisa de KYC para receber pagamentos, e não há uma lista publicada de países com restrições.

**Última verificação:** 2026-07-29
## [Binance Pay](https://pay.binance.com/en)

*Binance Pay é uma plataforma de pagamentos em criptomoedas que oferece suporte a Zcash payments.*

Binance rejeita ZEC enviados de endereços protegidos. Essa rejeição é o motivo pelo qual os endereços TEX foram criados.

É totalmente custodial. Os pagamentos são movimentados off-chain entre carteiras Binance Pay, e você precisa de uma conta Binance verificada.

As transferências entre carteiras são gratuitas, os repasses a comerciantes custam 0.8%, com limite máximo de 5 USD, e os comerciantes do Mini Program pagam 1%.

Verifique a disponibilidade na sua região antes de depender do serviço. Binance Pay não é oferecido em alguns países e setores; ZEC foi removido da lista de serviços disponíveis para usuários na França, Espanha, Itália e Polônia desde 2023; e o serviço no EEE foi interrompido devido ao MiCA.

**Última verificação:** 2026-07-29

## Já não aceita ZEC

Ambos eram listados aqui anteriormente. A lista de moedas atual de cada provedor foi verificada em 29 de julho de 2026, e Zcash não consta mais em nenhuma delas.

**CoinPayments** não lista ZEC na lista de moedas v2, na lista legada nem na API de moedas atual, e seu artigo sobre Zcash agora redireciona para a página inicial.

**CoinGate** não lista ZEC na página de moedas aceitas nem na API pública. Não foi anunciada nenhuma remoção da lista, então o motivo e a data são desconhecidos.

Se algum deles voltar a aceitar Zcash, adicione-o novamente com uma nova data de verificação.

## Mantendo esta página precisa

O suporte a moedas de privacidade muda com frequência, então a precisão desta página depende da data da última verificação. Ao revisá-la:

1. Consulte a lista de moedas ou a API do próprio provedor. As listas de terceiros estavam desatualizadas para ambos os processadores removidos acima.
2. Verifique quais tipos de endereço Zcash são aceitos. «Oferece suporte a Zcash» geralmente significa apenas endereços transparentes.
3. Atualize a data de verificação na tabela e na seção do respectivo provedor.