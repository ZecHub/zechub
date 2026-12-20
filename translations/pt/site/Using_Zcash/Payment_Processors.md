<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Processadores de Zcash Payment

Oito formas de aceitar ZEC como comerciante, comparadas lado a lado. Cada uma foi verificada no próprio site e na API do provedor em **29 de julho de 2026**. O suporte a moedas de privacidade muda com frequência, então confirme no site do provedor antes de integrar.

## Qual escolher

Para ter mais privacidade e controle, use **BTCPay Server**, um **CipherPay** auto-hospedado ou **Zcash Payment Service** se puder adicionar um pouco de código ao seu site. Os três são blindados, de código aberto e não retêm fundos para você.

Para receber pagamentos em uma loja física, em vez de online, use **Flexa**.

Para um gateway hospedado que aceite pagamentos transparentes, use **NOWPayments**. **Plisio** suspendeu os pagamentos (veja o aviso datado na seção correspondente abaixo), então não escolha esse serviço por enquanto.

Vale repetir uma ressalva: um processador que aceita apenas pagamentos transparentes publica o valor e o endereço de cada pagamento na blockchain. E, com qualquer processador hospedado e não custodiante, você entrega sua chave de visualização, então a empresa pode ver seus pagamentos, embora não possa gastá-los. O auto-hospedamento é a única forma de evitar isso.

**Aviso sobre o serviço ZGo, 29 de julho de 2026.** O backend ZGo em api.zgo.cash retornou HTTP 503 em todos os endpoints durante a verificação desta página. O projeto não foi abandonado e seu mantenedor esteve ativo na comunidade neste mês, mas confirme se o serviço está funcionando antes de depender dele.

## Compare as opções

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Como ler os cartões

- **Custódia** indica se o processador retém sua ZEC. Não custodiante significa que ela vai para uma carteira que você controla.
- **ZEC blindado** indica se você pode receber pagamentos no pool blindado. Apenas transparente significa que o valor e os endereços são públicos na blockchain.
- **Auto-hospedagem** indica se você pode executar o software por conta própria, sem uma empresa intermediária.
- **Taxa do comerciante** não inclui as taxas de rede do Zcash, que alguém paga em todos os casos.

Quando um provedor não publica alguma informação, a seção diz "não informado" ou "não documentado", em vez de adivinhar. Isso não significa "não".

## [CipherPay](https://www.cipherpay.app)

*Aceite Zcash em minutos, sem custodiante, sem dados do comprador, sem intermediários.*

Você fornece a CipherPay uma chave somente para visualização, então os pagamentos vão direto para sua própria carteira e ela nunca retém fundos. O serviço usa um endereço novo para cada fatura.

Apenas Orchard. Não há suporte a Sapling nem a endereços transparentes, embora o README do repositório mencione Sapling.

Custa 1% por pagamento e nada se você mesmo o hospedar. O projeto é totalmente de código aberto, como binário Rust com SQLite ou como imagem Docker. Não há KYC e os compradores não precisam de conta.

As integrações incluem Shopify, WooCommerce, uma API REST, checkout hospedado, links de pagamento e QR presencial.

Há dois pontos a considerar. O serviço foi lançado em fevereiro de 2026 e não tem auditoria de segurança publicada. No plano hospedado, o operador retém sua chave de visualização, então pode ver seus pagamentos. A auto-hospedagem elimina isso. Os pagamentos blindados também são definitivos, então, para fazer um reembolso, o comprador precisa fornecer um endereço.

**Última verificação:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server é um processador de pagamentos em criptomoedas de código aberto e auto-hospedado.*

É a opção mais forte em termos de custódia. O backend da carteira funciona apenas para visualização e não retém seed nem chave secreta, então, mesmo que um servidor seja comprometido, não é possível gastar seu dinheiro.

Apenas pagamentos blindados, compatíveis com Sapling, Orchard e endereços unificados. Não há alternativa transparente, então não conte com ela.

Para instalar, você precisa do fork btcpay-zcash Docker na branch feat/zec, além de uma chave de visualização exportada de uma carteira como Zkool ou Zingo. Por padrão, ele se conecta a um lightwalletd remoto, ou você pode executar Zebra e lightwalletd por conta própria.

Uma limitação: o plugin usa uma única carteira Zcash para todas as lojas de uma instância, então não o execute em um servidor compartilhado. O suporte a carteiras por loja está em desenvolvimento.

O software não cobra taxa. Você paga as taxas de rede do Zcash e os custos de hospedagem.

**Última verificação:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Um processador Zcash payment gratuito e auto-hospedado para comerciantes online, executado como contêiner Docker ou integrado como crate Rust.*

Um processador gratuito e de código aberto (MIT), criado por Andrew Arnott, que já o usa para pagamentos reais em seu próprio aplicativo.

Ele retém somente uma chave de visualização de entrada (uma UIVK). Pode ver os pagamentos chegarem, mas não gastá-los, então, mesmo que um servidor seja comprometido, não pode movimentar seus fundos. A chave fica no seu próprio servidor, então nenhuma empresa vê seus pagamentos.

Cada checkout recebe um endereço unificado novo, com receptores Sapling e Orchard, sem receptor transparente. Os pagamentos vão direto para sua própria carteira.

Não há taxa, conta nem limite de uso. Você paga as taxas de rede do Zcash e a hospedagem.

A hospedagem é somente por sua conta: um contêiner Docker ou uma crate Rust dentro de um aplicativo que você já executa. O serviço lê a chain de um servidor lightwalletd de sua escolha, então você não precisa de um nó integral.

A configuração exige código, não um plugin. No checkout, seu site solicita ao serviço um endereço de pagamento e um código QR, e o serviço avisa seu site quando o dinheiro chega, por meio de webhooks assinados. Há um cliente npm para backends JavaScript e TypeScript, além de uma [loja de demonstração](https://github.com/nerdcash/zcash-payment-demo-store) de código aberto para usar como modelo. Não há plugin para Shopify nem para WooCommerce, então você precisa controlar o código do seu site ou contar com um desenvolvedor que tenha esse controle.

Pontos a considerar. O projeto é recente: o repositório começou em junho de 2026, o cliente npm está na versão 0.1, ainda não há versões marcadas e não há auditoria de segurança publicada. A API não tem login próprio, então mantenha-a em uma rede privada e nunca a exponha à internet. E, como em qualquer pagamento blindado, para fazer um reembolso o comprador precisa fornecer um endereço.

**Última verificação:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo é uma plataforma de pagamento eletrônico que conecta diretamente seu cliente a você, sem envolver terceiros.*

Um caixa que você executa no navegador, transformando um laptop, tablet ou celular em um terminal de checkout. Também há um plugin WooCommerce e uma API REST. Foi desenvolvido pela Vergara Technologies e financiado por Zcash Community Grants, incluindo a migração de zcashd para Zebra.

Os fundos vão direto do cliente para sua carteira, sem intermediários.

Blindado, compatível com Sapling e Orchard por meio de endereços unificados, e segue o padrão ZIP 321. Nenhuma fonte atual diz que aceita endereços transparentes, então esta página não afirma mais isso.

Na prática, você não pode hospedá-lo por conta própria. ZGo executa a infraestrutura Zcash para você e não publica um guia de implantação. O código-fonte está disponível no próprio servidor Git do mantenedor, embora a cópia GitLab que as pessoas costumam encontrar seja um espelho desatualizado de 2022.

Também não é gratuito. ZGo vende sessões pré-pagas e exige uma sessão Pro para WooCommerce, mas a página de preços está inacessível no momento, então nenhum valor é informado aqui.

**Última verificação:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa é uma rede de pagamentos que permite que clientes gastem ativos digitais, incluindo Zcash, em lojas físicas usando uma carteira sob autocustódia.*

Flexa não é um gateway de checkout, então não é uma conversão para os outros serviços desta lista. O cliente abre uma carteira compatível com Flexa, como Zodl, mostra um código de uso único e a loja o escaneia. Não há fatura ZEC nem plugin de e-commerce.

O cliente mantém suas próprias moedas até o momento do pagamento. Você, como comerciante, nunca recebe ZEC. Flexa faz a liquidação na moeda que você escolher, então fica responsável pela parte de criptomoedas.

O anúncio da própria Flexa descreve a integração com Zcash como uma forma de pagar com ZEC blindado. Não há informação publicada sobre o tipo de endereço para o qual Flexa recebe.

A taxa é de 1% por pagamento, com conversão e custódia incluídas sem custo extra.

Funciona nos Estados Unidos e, desde julho de 2026, em 37 países e territórios da SEPA. Não foi informado se é possível gastar ZEC especificamente na Europa.

**Última verificação:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments é um gateway de pagamentos em criptomoedas que permite que comerciantes aceitem Zcash payments e doações com facilidade.*

Não há suporte a pagamentos blindados. A documentação orienta a definir um endereço transparente para Zcash, e ZEC é a única moeda que destacam dessa forma. Todo pagamento recebido é público na blockchain.

Não custodiante por padrão. O FAQ diz que eles não armazenam fundos nem retêm chaves privadas. Há um saldo de custódia opcional, então verifique as configurações da sua conta se precisar confirmar.

As taxas são de 0,5% para um pagamento direto ou 1% para pagamentos com várias moedas, taxa fixa ou "taxa paga pelo usuário", além das taxas de rede.

Disponível globalmente, exceto onde a lei proíbe. Você não precisa de KYC para começar a aceitar criptomoedas, apenas para sacar moeda fiduciária.

**Última verificação:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio é um gateway de pagamentos em criptomoedas que já listou suporte a Zcash. O processamento de pagamentos está suspenso no momento; veja o aviso datado acima.*

> **Pagamentos suspensos — verificado em 12 de novembro de 2026.** A Plisio [página inicial](https://plisio.net/) informa que os pagamentos recebidos e enviados estão temporariamente suspensos enquanto o serviço é restaurado. Consulte o provedor antes de enviar fundos. A página específica de Zcash retorna 404 no momento; isso não confirma que ZEC tenha sido removido da lista. As informações abaixo sobre taxas, custódia e suporte a endereços foram verificadas pela última vez em 29 de julho de 2026 e não foram revalidadas.

Considere-o custodiante. O material de divulgação da Plisio o descreve como não custodiante, mas as páginas de ajuda da própria empresa mencionam saldos mantidos na plataforma, armazenamento a frio e um processo de saque. Não foi possível confirmar a alegação de que não há custódia.

A Plisio nunca informa quais tipos de endereço de Zcash usa, então considere que são transparentes até que alguém confirme o contrário.

A carteira é gratuita, o gateway e a API custam 0,5%, e o White Label custa 1,5%. White Label é uma versão com a marca deles do serviço hospedado, não uma instalação auto-hospedada.

Você não precisa de KYC para receber pagamentos, e não há uma lista publicada de países com restrições.

**Última verificação:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay é uma plataforma de pagamentos em criptomoedas compatível com Zcash payments.*

Binance rejeita ZEC enviados de endereços blindados. Essa rejeição é o motivo pelo qual os endereços TEX foram criados.

É totalmente custodiante. Os pagamentos são movimentados off-chain entre carteiras Binance Pay, e você precisa ter uma conta Binance verificada.

As transferências entre carteiras são gratuitas, os saques de comerciantes custam 0,8%, com limite de 5 USD, e comerciantes Mini Program pagam 1%.

Verifique a disponibilidade na sua região antes de depender do serviço. O Binance Pay não é oferecido em alguns países e setores; ZEC deixou de estar disponível para usuários na França, Espanha, Itália e Polônia em 2023, e o serviço no EEE sofreu interrupções devido ao MiCA.

**Última verificação:** 2026-07-29

## Não aceita mais ZEC

Ambos já foram listados aqui. A lista atual de moedas de cada provedor foi verificada em 29 de julho de 2026, e Zcash não aparece mais em nenhuma das duas.

**CoinPayments** não lista ZEC na lista de moedas v2, na lista legada nem na API de moedas atual, e o artigo Zcash agora redireciona para a página inicial.

**CoinGate** não lista ZEC na página de moedas aceitas nem na API pública. Não houve anúncio de remoção, então o motivo e a data são desconhecidos.

Se algum deles voltar a aceitar Zcash, adicione-o novamente com uma nova data de verificação.

## Como manter esta página atualizada

O suporte a moedas de privacidade muda, então esta página só é confiável até a data da última verificação. Ao revisá-la:

1. Consulte a lista de moedas ou a API do próprio provedor. As listas de terceiros estavam desatualizadas para ambos os processadores removidos acima.
2. Verifique quais tipos de endereço de Zcash são aceitos. "Aceita Zcash" geralmente significa apenas endereços transparentes.
3. Atualize a data de verificação na tabela e na seção do provedor.
