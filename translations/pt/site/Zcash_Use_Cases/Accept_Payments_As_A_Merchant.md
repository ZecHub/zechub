# Aceite pagamentos como comerciante com Zcash

<span>Iniciante - 5 min</span>

Aceite ZEC na sua loja sem divulgar sua receita, as compras dos seus clientes ou o histórico dos pedidos. Em uma blockchain transparente, qualquer pessoa pode ver os três. Uma Zcash payment blindada não revela quem pagou, quem recebeu nem quanto foi pago, então seus registros continuam privados.

Este guia é para lojas online, prestadores de serviços e pequenas empresas que querem aceitar criptomoedas sem expor seus negócios ao público.

## Por que pagamentos blindados são adequados para comerciantes

Blockchains públicas transformam cada venda em informação pública. Qualquer pessoa que descubra seu endereço de pagamento pode acompanhar sua receita, seus dias de maior movimento e seus clientes recorrentes, além de associar a compra de um cliente ao restante do histórico da carteira dele.

As Zcash payments blindadas criptografam o remetente, o destinatário e o valor. Os clientes mantêm suas compras privadas, e os concorrentes não conseguem consultar sua receita na chain.

## O que você precisa

- Uma carteira compatível com Zcash blindadas e endereços unificados. Consulte o [wallet directory](/wallets).
- Uma forma de exibir os detalhes do pagamento: um processo manual para poucos pedidos ou um processador de pagamentos para uma loja movimentada.
- Uma forma simples de associar cada pagamento a um pedido.

## Como aceitar pagamentos

### Etapa 1: Escolha seu fluxo de pagamento

Para poucos pedidos por semana, uma carteira é suficiente. Para uma loja online, use um processador que crie a fatura e verifique o pagamento para você. O plugin [BTCPay Server Zcash](/guides/btcpayserver-zcash-plugin) e os [payment processors](/payment-processors) listados na wiki são compatíveis com pagamentos blindados.

### Etapa 2: Crie um endereço de recebimento blindado

Gere um endereço unificado que inclua um destinatário blindado e mantenha-o separado dos endereços transparentes. Se sua carteira puder criar um endereço novo para cada pedido, use esse recurso. Assim, cada pedido tem seu próprio endereço, e você consegue distinguir os pagamentos sem ferramentas adicionais.

### Etapa 3: Exiba instruções de pagamento claras

Para cada pedido, forneça ao cliente:

- O endereço, como texto e como código QR
- O valor exato em ZEC, com uma observação sobre por quanto tempo o preço informado é válido
- Uma referência do pedido, caso queira que o cliente adicione um memorando

### Etapa 4: Associe os pagamentos aos pedidos

Use um destes métodos, em ordem de confiabilidade:

- Um endereço separado para cada pedido
- Um valor exclusivo para cada pedido
- Um memorando com o ID do pedido, por exemplo, Pedido #4821

Os remetentes não precisam adicionar um memorando, então não dependa apenas dos memorandos.

### Etapa 5: Confirme o pagamento

Acompanhe sua carteira ou seu processador para detectar o pagamento blindado recebido e associá-lo ao pedido. Zcash produz um bloco a cada 25 segundos, aproximadamente. Decida quantas confirmações são necessárias antes do envio e solicite mais confirmações para pedidos de maior valor.

### Etapa 6: Mantenha seus registros

Você não precisa expor seu livro-caixa para manter suas contas. Uma chave de visualização dá ao contador acesso somente para leitura aos pagamentos recebidos e não permite que ele gaste seus fundos. O [record keeping guide](/zcash-use-cases/keeping-records-with-shielded-zec) explica como configurar isso.

## Erros comuns a evitar

- **Aceitar pagamentos em um endereço transparente.** Os valores e o histórico se tornam públicos.
- **Publicar IDs de transação ou provas de pagamento.** Uma prova compartilhada pode associar um cliente a um pagamento específico.
- **Associar a identidade do cliente a dados on-chain.** Mantenha os detalhes dos pedidos no seu próprio sistema, não em publicações públicas.
- **Depender apenas dos memorandos.** Os clientes podem esquecê-los, então combine-os com endereços ou valores específicos para cada pedido.
- **Enviar receita blindada para endereços transparentes.** Isso expõe o valor quando os fundos são movimentados.

## Relacionados

- [Carteiras](/wallets)
- [Processadores de pagamentos](/payment-processors)
- [Quem pode ver seu Zcash payment](/start-here/who-can-see-your-zcash-payment)

## Progresso

**Etapa 4 de 8**

Agora você pode operar fluxos de pagamento privados para sua empresa.

## Próxima etapa

- [Administre um tesouro comunitário privado](/zcash-use-cases/private-community-treasury)
