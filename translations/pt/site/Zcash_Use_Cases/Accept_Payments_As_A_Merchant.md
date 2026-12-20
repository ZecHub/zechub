# Aceite pagamentos como comerciante com Zcash

<span>Iniciante - 5 min</span>

Aceite ZEC em sua loja sem divulgar sua receita, as compras de seus clientes ou seu histórico de pedidos. Em uma blockchain transparente, qualquer pessoa pode consultar essas três informações. Uma Zcash payment protegida não revela quem pagou, quem recebeu nem o valor, então seus registros continuam sendo só seus.

Este guia é para lojas on-line, prestadores de serviços e pequenas empresas que querem aceitar criptomoedas sem expor seus negócios ao público.

## Por que pagamentos protegidos são adequados para comerciantes

Blockchains públicas transformam cada venda em informação pública. Qualquer pessoa que descubra seu endereço de pagamento pode acompanhar sua receita, seus dias de maior movimento e seus clientes recorrentes, além de vincular a compra de um cliente ao restante do histórico da carteira dele.

As Zcash payments protegidas criptografam o remetente, o destinatário e o valor. Os clientes mantêm suas compras privadas, e os concorrentes não conseguem consultar sua receita na blockchain.

## O que você precisa

- Uma carteira que ofereça suporte a Zcash protegidos e endereços unificados. Consulte [diretório de carteiras](/wallets).
- Uma forma de exibir os detalhes do pagamento: um processo manual para poucos pedidos ou um processador de pagamentos para uma loja movimentada.
- Uma forma simples de associar cada pagamento a um pedido.

## Como aceitar pagamentos

### Etapa 1: Escolha seu fluxo de pagamento

Para alguns pedidos por semana, uma carteira é suficiente. Para uma loja on-line, use um processador que crie a fatura e verifique o pagamento para você. O [Plugin Zcash do BTCPay Server](/guides/btcpayserver-zcash-plugin) e o [processadores de pagamento](/payment-processors) listados na wiki oferecem suporte a pagamentos protegidos.

### Etapa 2: Crie um endereço de recebimento protegido

Gere um endereço unificado que inclua um receptor protegido e mantenha-o separado dos endereços transparentes. Se sua carteira puder criar um endereço novo para cada pedido, use esse recurso. Assim, cada pedido terá seu próprio endereço, e você poderá diferenciar os pagamentos sem ferramentas adicionais.

### Etapa 3: Exiba instruções de pagamento claras

Para cada pedido, forneça ao cliente:

- O endereço, em texto e como código QR
- O valor exato em ZEC, com uma observação sobre por quanto tempo o preço informado é válido
- Uma referência do pedido, caso queira que o cliente inclua um memo

### Etapa 4: Associe os pagamentos aos pedidos

Use um destes métodos, em ordem de confiabilidade:

- Um endereço separado para cada pedido
- Um valor exclusivo para cada pedido
- Um memo que contenha o ID do pedido, por exemplo, Pedido nº 4821

Os remetentes não são obrigados a incluir um memo, então não confie apenas nos memos.

### Etapa 5: Confirme o pagamento

Monitore sua carteira ou seu processador para detectar o pagamento protegido recebido e associe-o ao pedido. Zcash produz um bloco aproximadamente a cada 75 segundos. Decida quantas confirmações são necessárias antes de enviar o pedido e exija mais confirmações para pedidos de maior valor.

### Etapa 6: Mantenha seus registros contábeis

Você não precisa expor seu livro-razão para manter suas contas. Uma chave de visualização dá ao contador acesso somente para leitura aos pagamentos recebidos e não permite que ele gaste seus fundos. O [guia de manutenção de registros](/zcash-use-cases/keeping-records-with-shielded-zec) explica como configurar isso.

## Erros comuns a evitar

- **Aceitar pagamentos em um endereço transparente.** Os valores e o histórico se tornam públicos.
- **Publicar IDs de transação ou comprovantes de pagamento.** Um comprovante compartilhado pode vincular um cliente a um pagamento específico.
- **Vincular a identidade do cliente a dados na blockchain.** Mantenha os detalhes dos pedidos em seu próprio sistema, não em publicações públicas.
- **Confiar apenas nos memos.** Os clientes podem se esquecer deles, então combine-os com endereços ou valores específicos para cada pedido.
- **Enviar receita protegida para endereços transparentes.** Isso expõe o valor quando os fundos são movimentados.

## Relacionados

- [Carteiras](/wallets)
- [Processadores de pagamento](/payment-processors)
- [Quem pode ver seu pagamento em Zcash](/start-here/who-can-see-your-zcash-payment)

## Progresso

**Etapa 4 de 8**

Agora você pode gerenciar fluxos de pagamento privados para sua empresa.

## Próxima etapa

- [Gerencie uma tesouraria comunitária privada](/zcash-use-cases/private-community-treasury)