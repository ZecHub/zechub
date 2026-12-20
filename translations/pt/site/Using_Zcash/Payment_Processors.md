<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Zcash Payment Processadores

Oito maneiras de aceitar ZEC como comerciante, comparadas lado a lado. Cada uma foi conferida no site e na API do próprio provedor em **29 de julho de 2026**. O suporte a moedas de privacidade muda com frequência, então confirme no site do provedor antes de fazer a integração.

## Qual escolher

Para ter mais privacidade e controle, use **BTCPay Server**, um **CipherPay** auto-hospedado ou **Zcash Payment Service** se você puder adicionar um pouco de código ao seu site. Os três são blindados, têm código aberto e não mantêm fundos para você.

Para receber pagamentos em uma loja física, em vez de online, use **Flexa**.

Para um gateway hospedado que aceite pagamentos transparentes, use **NOWPayments**. **Plisio** suspendeu os pagamentos (veja o aviso datado na seção abaixo), então não escolha esse serviço por enquanto.

Uma ressalva que vale repetir: um processador que aceita apenas pagamentos transparentes publica todos os valores e endereços de pagamento na blockchain. E, com qualquer processador hospedado e não custodiante, você entrega sua chave de visualização, então a empresa pode ver seus pagamentos, embora não possa gastá-los. A única maneira de evitar isso é hospedar o serviço por conta própria.

**Aviso sobre o serviço ZGo, 29 de julho de 2026.** O backend ZGo em api.zgo.cash retornou HTTP 503 em todos os endpoints durante a verificação desta página. O projeto não foi abandonado e seu mantenedor esteve ativo na comunidade neste mês, mas confirme se o serviço está funcionando antes de depender dele.

## Compare as opções

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Como ler os cards

- **Custódia** indica se o processador guarda sua ZEC. Não custodiante significa que ela vai para uma carteira que você controla.
- **ZEC blindado** indica se você pode receber pagamentos no pool blindado. Apenas transparente significa que o valor e os endereços são públicos na blockchain.
- **Auto-hospedagem** indica se você pode executar o software por conta própria, sem uma empresa no meio.
- **Taxa do comerciante** não inclui as taxas de rede do Zcash, que alguém paga em todos os casos.

Quando um provedor não publica alguma informação, a seção diz "não informado" ou "não documentado", em vez de fazer suposições. Isso não significa "não".

## [CipherPay](https://www.cipherpay.app)

*Aceite Zcash em minutos, sem custódia, sem dados do comprador e sem intermediários.*

Você fornece a CipherPay uma chave somente para visualização, então os pagamentos vão diretamente para sua própria carteira e o serviço nunca mantém fundos. Ele usa um endereço novo para cada fatura.

Somente Orchard. Não há suporte a Sapling nem a endereços transparentes, embora o README do repositório mencione Sapling.

O custo é de 1% por pagamento e nada se você executar o serviço por conta própria. Tudo é de código aberto, como um binário Rust com SQLite ou como uma imagem Docker. Não há KYC e os compradores não precisam de uma conta.

As integrações incluem Shopify, WooCommerce, uma API REST, checkout hospedado, links de pagamento e QR code para pagamentos presenciais.

Há dois pontos a considerar. O serviço foi lançado em fevereiro de 2026 e não tem auditoria de segurança publicada. Além disso, no plano hospedado, o operador guarda sua chave de visualização e pode ver seus pagamentos. Hospedar o serviço por conta própria elimina esse problema. Pagamentos blindados também são definitivos, então, para receber um reembolso, o comprador precisa fornecer um endereço.

**Última verificação:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server é um processador de pagamentos em criptomoedas de código aberto e auto-hospedado.*

É a opção mais forte em termos de custódia. Seu backend de carteira é somente para visualização e não guarda seed nem chave secreta, então, mesmo se o servidor for comprometido, ninguém poderá gastar seu dinheiro.

Aceita apenas pagamentos blindados, incluindo Sapling, Orchard e endereços unificados. Não há alternativa transparente, então não conte com esse recurso.

Para instalar, você precisa do fork btcpay-zcash Docker na branch feat/zec, além de uma chave de visualização exportada de uma carteira como Zkool ou Zingo. Por padrão, ele se conecta a um lightwalletd remoto, ou você pode executar Zebra e lightwalletd por conta própria.

Há uma limitação que você deve conhecer: o plugin usa uma única carteira Zcash para todas as lojas de uma instância, então não o execute em um servidor compartilhado. O suporte a carteiras individuais por loja está em desenvolvimento.

O software em si não tem taxa. Você paga as taxas de rede do Zcash e o custo da hospedagem.

**Última verificação:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Um processador Zcash payment gratuito e auto-hospedado para comerciantes online, executado como um container Docker ou integrado como um crate Rust.*

Um processador gratuito e de código aberto (MIT) criado por Andrew Arnott, que já o utiliza para receber pagamentos reais no próprio aplicativo.

Ele mantém apenas uma chave de visualização de entrada (uma UIVK). Pode ver os pagamentos chegarem, mas não pode gastá-los, então, mesmo se o servidor for comprometido, ninguém poderá movimentar seus fundos. A chave fica no seu próprio servidor, então nenhuma empresa vê seus pagamentos.

Cada checkout recebe um novo endereço unificado com receptores Sapling e Orchard, sem receptor transparente. Os pagamentos vão diretamente para sua própria carteira.

Não há taxa, conta nem medidor de uso. Você paga as taxas de rede do Zcash e a hospedagem.

Ele só pode ser auto-hospedado: em um container Docker ou como crate Rust dentro de um aplicativo que você já executa. Ele lê a chain de um servidor lightwalletd à sua escolha, então você não precisa de um nó integral.

A configuração exige código, não um plugin. No checkout, seu site solicita ao serviço um endereço de pagamento e um QR code, e o serviço avisa ao site quando o dinheiro chega por meio de webhooks assinados. Há um cliente npm para backends JavaScript e TypeScript e uma [loja de demonstração](https://github.com/nerdcash/zcash-payment-demo-store) de código aberto para você usar como referência. Não há plugin para Shopify nem para WooCommerce, então você precisa ter controle sobre o código do site ou contar com um desenvolvedor que tenha.

Pontos a considerar. O projeto é novo: o repositório começou em junho de 2026, o cliente npm está na versão 0.1, ainda não há versões marcadas e não há auditoria de segurança publicada. A API não tem login próprio, então mantenha-a em uma rede privada e nunca a exponha à internet. E, como em qualquer pagamento blindado, para receber um reembolso, o comprador precisa fornecer um endereço.

**Última verificação:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo é uma plataforma de pagamentos eletrônicos que transfere os fundos diretamente do cliente para você, sem terceiros envolvidos.*

Um caixa que você executa no navegador, transformando um notebook, tablet ou celular no checkout. Há também um plugin para WooCommerce e uma API REST. Foi desenvolvido pela Vergara Technologies e financiado por Zcash Community Grants, inclusive na migração de zcashd para Zebra.

Os fundos vão diretamente do cliente para sua carteira, sem intermediários.

Aceita pagamentos blindados, incluindo Sapling e Orchard por meio de endereços unificados, e segue o padrão ZIP 321. Nenhuma fonte atual informa se ele aceita endereços transparentes, então esta página não afirma mais que aceita.

Na prática, não é possível hospedar o serviço por conta própria. ZGo executa a infraestrutura Zcash para você e não publica um guia de implantação. O código-fonte é público no Git Server do próprio mantenedor, embora a cópia do GitLab que as pessoas costumam encontrar seja um espelho desatualizado de 2022.

O serviço também não é gratuito. ZGo vende sessões pré-pagas e exige uma sessão Pro para WooCommerce, mas a página de preços está inacessível no momento, então nenhum valor é informado aqui.

**Última verificação:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa é uma rede de pagamentos que permite que clientes gastem ativos digitais, incluindo Zcash, em lojas físicas usando uma carteira de autocustódia.*

Flexa não é um gateway de checkout, então não substitui os outros serviços desta página. O cliente abre uma carteira compatível com Flexa, como Zodl, mostra um código de uso único e a loja faz a leitura. Não há fatura ZEC nem plugin de e-commerce.

O cliente mantém as próprias moedas até o momento do pagamento. Você, como comerciante, nunca recebe ZEC. Flexa faz a liquidação na moeda que você escolher, então eles cuidam da parte de criptomoedas.

O anúncio da própria Flexa descreve a integração com Zcash como pagamento com ZEC blindado. Não há informação publicada sobre o tipo de endereço para o qual Flexa recebe.

A taxa é de 1% por pagamento, incluindo conversão e custódia sem custo adicional.

Funciona nos Estados Unidos e, desde julho de 2026, em 37 países e territórios SEPA. Não há informação sobre a possibilidade de gastar ZEC especificamente na Europa.

**Última verificação:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments é um gateway de pagamentos em criptomoedas que permite aos comerciantes aceitar Zcash payments e doações com facilidade.*

Não oferece suporte a pagamentos blindados. A documentação orienta você a configurar um endereço transparente para Zcash, e ZEC é a única moeda que a empresa destaca dessa forma. Todos os pagamentos recebidos são públicos na blockchain.

Por padrão, não é custodiante. O FAQ informa que a empresa não guarda fundos nem mantém chaves privadas. Há um saldo opcional sob custódia, então confira as configurações da sua conta se precisar ter certeza.

As taxas são de 0,5% para pagamentos simples ou 1% para pagamentos com várias moedas, taxa fixa ou "taxa paga pelo usuário", além das taxas de rede.

Disponível globalmente, exceto onde a lei proíbe. Você não precisa de KYC para começar a aceitar criptomoedas, apenas para sacar moeda fiduciária.

**Última verificação:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio é um gateway de pagamentos em criptomoedas que listou suporte a Zcash. O processamento de pagamentos está suspenso no momento; veja o aviso datado acima.*

> **Pagamentos suspensos — verificado em 12 de novembro de 2026.** A Plisio diz na [página inicial](https://plisio.net/) que os pagamentos de entrada e saída estão temporariamente suspensos enquanto o serviço é restaurado. Consulte o provedor antes de enviar fundos. A página específica de Zcash retorna 404 no momento; isso não comprova que ZEC tenha sido removido da lista. Os detalhes de taxas, custódia e suporte a endereços abaixo foram revisados pela última vez em 29 de julho de 2026 e não foram verificados novamente.

Considere que o serviço é custodiante. O marketing da Plisio o descreve como não custodiante, mas as páginas de ajuda da própria empresa falam de saldos mantidos na plataforma, armazenamento a frio e um processo de saque. Não foi possível confirmar a alegação de que não é custodiante.

A Plisio nunca informa quais tipos de endereço Zcash usa, então considere que são transparentes até que alguém confirme o contrário.

A carteira é gratuita, o gateway e a API custam 0,5%, e o White Label custa 1,5%. White Label é uma reformulação da marca do serviço hospedado, não uma hospedagem própria.

Você não precisa de KYC para receber pagamentos, e não há uma lista publicada de países com restrições.

**Última verificação:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay é uma plataforma de pagamentos em criptomoedas compatível com Zcash payments.*

Binance rejeita ZEC enviados de endereços blindados. Essa rejeição é o motivo da criação dos endereços TEX.

O serviço é totalmente custodiante. Os pagamentos são transferidos off-chain entre carteiras Binance Pay, e você precisa de uma conta Binance verificada.

As transferências entre carteiras são gratuitas, os pagamentos a comerciantes custam 0,8%, com limite de 5 USD, e comerciantes do Mini Program pagam 1%.

Confira a disponibilidade na sua região antes de depender do serviço. Binance Pay não está disponível em alguns países e setores, ZEC foi removido para usuários da França, Espanha, Itália e Polônia desde 2023, e o serviço no EEE foi afetado pelas regras da MiCA.

**Última verificação:** 2026-07-29

## Não aceita mais ZEC

Ambos já apareceram nesta página. A lista atual de moedas de cada provedor foi conferida em 29 de julho de 2026, e Zcash não consta mais em nenhuma delas.

**CoinPayments** não lista ZEC na lista de moedas da v2, na lista antiga nem na API de moedas disponíveis; além disso, o artigo Zcash agora redireciona para a página inicial.

**CoinGate** não lista ZEC na página de moedas compatíveis nem na API pública. Não foi anunciado que a moeda foi removida, então o motivo e a data são desconhecidos.

Se algum deles voltar a aceitar Zcash, adicione-o novamente com uma nova data de verificação.

## Como manter esta página atualizada

O suporte a moedas de privacidade muda com frequência, então esta página só é tão confiável quanto a última verificação. Ao revisá-la:

1. Confira a lista de moedas ou a API do próprio provedor. As listas de terceiros estavam desatualizadas para os dois processadores removidos acima.
2. Confira quais tipos de endereço Zcash são aceitos. "Aceita Zcash" geralmente significa apenas endereços transparentes.
3. Atualize a data de verificação na tabela e na seção do provedor.
