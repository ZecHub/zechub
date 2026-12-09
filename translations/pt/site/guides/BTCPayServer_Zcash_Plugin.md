<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server com suporte a Zcash: Guia completo de instalação e integração

BTCPay Server permite que um comerciante crie faturas e aceite ZEC diretamente em uma carteira que ele controla. O plugin Zcash conecta cada loja a uma conta de recebimento separada por meio de uma chave de visualização, para que o servidor de pagamentos possa detectar pagamentos sem manter as chaves necessárias para gastá-los.

Este guia aborda o **plugin Zcash 2.0.0**, lançado em **30 de novembro de 2026**, e a implantação oficial Docker. A versão 2.0 adiciona várias carteiras de loja, um backend Zkool GraphQL e notificações de mempool. Sua versão mínima declarada de BTCPay Server é **2.3.7**. Consulte as [notas de lançamento](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) e os [requisitos do plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Já aceita ZEC com um plugin mais antigo? Leia [Atualizando uma loja existente](#upgrading-an-existing-store) antes de alterar o plugin ou o serviço de carteira. A antiga carteira global não é convertida automaticamente em carteiras de loja independentes.

<a id="table-of-contents"></a>

## Conteúdo

- [Privacidade e controle dos fundos](#privacy-and-control-of-funds)
- [Instalando BTCPay Server com Zcash](#installing-btcpay-server-with-zcash)
- [Escolhendo uma conexão lightwalletd](#choosing-a-lightwalletd-connection)
- [Conectando uma carteira de loja](#connecting-a-store-wallet)
- [Atualizando uma loja existente](#upgrading-an-existing-store)
- [Testando um pagamento](#testing-a-payment)
- [Conectando seu site](#connecting-your-website)
- [Hospedagem em casa](#hosting-at-home)
- [Documentação](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Privacidade e controle dos fundos (Zcash payment)

Um pagamento Zcash totalmente blindado (Zcash payment) oculta o remetente, o destinatário e o valor transferido de observadores públicos da blockchain. A transação ainda existe na blockchain, e informações como sua taxa continuam públicas. Um pagamento que envolve um endereço transparente expõe informações nesse lado transparente. Consulte [Anatomia de uma transação Zcash](https://zodl.com/anatomy-of-zcash/).

A blindagem não remove as informações que um cliente fornece a uma loja. O comerciante ainda conhece os detalhes do pedido e do pagamento; o servidor de checkout e quaisquer serviços que tratem seu tráfego web também têm sua própria visibilidade. Proteja os registros dos clientes, bem como os dados de pagamento.

<a id="how-btcpay-server-works"></a>

No plugin 2.0, o caminho de pagamento é:

1. Seu site solicita a BTCPay Server que crie uma fatura.
2. O plugin solicita um endereço de recebimento da conta Zkool somente para visualização da loja.
3. Zkool examina dados Zcash fornecidos por um serviço `lightwalletd` público ou hospedado por você.
4. O BTCPay acompanha o pagamento e atualiza a fatura conforme suas configurações de confirmação.
5. Seu site recebe uma notificação ou verifica a fatura pela API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Mantenha a carteira de gastos e sua frase semente separadas do servidor. Importe apenas a **Full Viewing Key Unificada (UFVK)** para o BTCPay. Uma chave de visualização revela informações da carteira, mas não pode autorizar gastos. Ela ainda é sensível: alguém que a obtenha pode inspecionar a atividade que ela abrange.

Cada loja precisa de sua própria conta Zcash distinta. Várias lojas podem compartilhar o serviço Zkool do host, mas o administrador do host pode ver as informações de pagamento delas. Isso é separação entre contas de loja dentro de um serviço compartilhado, não sigilo em relação ao operador do servidor. O [README do plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) descreve essa organização.

Manter as chaves de gastos fora do servidor protege os fundos existentes contra gastos com uma chave de visualização roubada. Isso não torna um checkout comprometido inofensivo: um invasor que controla o site poderia substituir o endereço exibido para futuros clientes.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Instalando BTCPay Server com Zcash

### Prepare o host

Use um host Linux compatível, acesso administrativo ao shell, um domínio e armazenamento persistente para o banco de dados e os dados de carteira do BTCPay. Use uma versão atual do BTCPay compatível com o plugin. Para a configuração pública de HTTPS abaixo, aponte o domínio para o host e siga os requisitos de portas e firewall do BTCPay. Siga as [instruções oficiais de implantação do Docker](https://docs.btcpayserver.org/Docker/installation/) quanto aos pré-requisitos do sistema operacional e à instalação de Docker.

A configuração padrão de Zcash usa um serviço `lightwalletd` público e não baixa um nó integral Zcash. Executar seu próprio nó Zebra requer significativamente mais memória e espaço em disco; use os requisitos atuais de [Zebra](https://zebra.zfnd.org/user/requirements.html) ao dimensionar esse host.

### Instale um novo servidor

Execute o seguinte no shell administrativo descrito pelas instruções Docker do BTCPay. Substitua `btcpay.example.com` pelo seu domínio:

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

Este exemplo ativa ZEC. Para aceitar Bitcoin também, execute `export BTCPAYGEN_CRYPTO2="btc"` antes de executar a configuração e reserve recursos para o nó adicional. Em uma instalação existente, preserve suas moedas ativadas e outras configurações; adicione ZEC em um espaço `BTCPAYGEN_CRYPTO` não utilizado.

Use o **repositório oficial `btcpayserver/btcpayserver-docker`**. Seu fragmento atual de [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) executa Zkool GraphQL. Instruções mais antigas que usam o branch `feat/zec` do fork `btcpay-zcash` descrevem o backend de carteira anterior.

Abra seu endereço HTTPS e registre a primeira conta imediatamente; ela se tornará a administradora do servidor. Crie uma loja, depois abra **Plugins → Diretório de plugins** e instale **Zcash**. Confirme que o pacote selecionado é o **2.0.0**, conforme listado na [entrada do diretório de plugins](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), e reinicie o BTCPay quando solicitado. Verifique o resultado em **Plugins → Plugins instalados**.

### Verifique o serviço de carteira

O fragmento atual de Docker fornece estas configurações do BTCPay:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

O endpoint GraphQL é um serviço de gerenciamento de carteira, não um endpoint público de checkout. O fragmento padrão permite acesso não autenticado dentro da rede Docker e não publica a porta 8000 no host. Mantenha o acesso limitado a serviços confiáveis. Use um banco de dados de recebimento dedicado; não conecte um serviço de carteira de gastos.

Para um serviço Zkool gerenciado separadamente e autenticado por JWT, o plugin oferece suporte a `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Proteja a conexão e gerencie a expiração do token conforme descrito na [referência de configuração](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Escolhendo uma conexão lightwalletd

### Use o serviço público padrão

O fragmento padrão de `zcash` inicia Zkool com `--lwd-url https://zec.rocks:443`. Nenhum fragmento extra é necessário. A disponibilidade e a sincronização dependem desse serviço, bem como do seu próprio host.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Conecte-se a outro serviço

Copie o fragmento atual de Zcash antes de personalizá-lo:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

Em `zcash-external.custom.yml`, altere a URL imediatamente após `--lwd-url` para o endpoint `lightwalletd` escolhido. Mantenha o serviço Zkool, os volumes e as configurações GraphQL do BTCPay no arquivo. Use TLS para uma conexão em uma rede pública.

Para uma implantação sem outras personalizações, selecione-a com:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Se você já usa outros fragmentos opcionais, mantenha-os nas listas separadas por ponto e vírgula e remova seleções Zcash conflitantes. Uma entrada `.env` chamada `ZCASH_LIGHTWALLETD` não altera o endpoint no fragmento atual.

<a id="running-your-own-zcash-full-node"></a>

### Execute seu próprio nó

A implantação oficial também inclui um [fragmento de nó integral Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) contendo Zebra, `lightwalletd` e Zkool. Revise suas imagens atuais, requisitos de recursos e configuração antes de ativá-lo. Em uma configuração sem outros fragmentos opcionais, selecione-o com:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Mantenha seleções de fragmentos não relacionados em um host existente. Aguarde a sincronização tanto do nó quanto da carteira de recebimento antes de aceitar pagamentos. Mantenha privadas as interfaces de RPC do nó, `lightwalletd` e gerenciamento de carteira; a conexão local incluída não é criptografada. Se você expuser `lightwalletd` além da rede confiável do host, siga suas [orientações de produção](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Conectando uma carteira de loja

1. Em sua carteira de gastos, crie uma conta de recebimento distinta para esta loja e faça backup de suas informações de recuperação. Use uma carteira que possa exportar uma **UFVK** para essa conta.
2. Selecione a loja correta no BTCPay e abra **Carteiras → ZEC**. Importar a chave requer permissão para modificar a loja.
3. Cole a UFVK. Uma UFVK da mainnet começa com `uview1`. Não insira uma frase semente, chave de gastos, endereço de pagamento comum ou chave de visualização Sapling autônoma legada.
4. Se você fornecer **Altura de nascimento**, use uma altura de bloco igual ou anterior à primeira atividade da conta. Para uma conta recém-criada, registre a altura da chain antes de receber seu primeiro pagamento. Para uma conta existente, use sua altura de nascimento original ou uma altura anterior para que pagamentos anteriores sejam incluídos na varredura.
5. Clique em **Adicionar conta** para importar a chave. Quando a conta de recebimento aparecer, selecione **Ativada**, escolha a política de confirmação e clique em **Salvar**. Aguarde a sincronização antes de emitir faturas para clientes.

Por exemplo, em Zkool, abra a conta da loja, escolha **Backup** no menu da conta e selecione **Full** na página **Viewing Keys**. Copie a chave de visualização completa unificada, não a chave somente de entrada. Consulte as [instruções de exportação de chave da Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

O plugin verifica se a conta de recebimento pertence a esta loja e rejeita chaves de recebimento sobrepostas já atribuídas em outro local. Use contas distintas para lojas independentes. Consulte a [implementação da configuração da carteira](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

A versão 2.0 pode detectar pagamentos antes de serem minerados. Suas configurações ZEC incluem uma opção **Zero Confirmation**, opções de pagamento confirmado e um limite personalizado de confirmações. Para uma configuração que aguarda a mineração, selecione **At Least One** ou um limite superior. A liquidação com zero confirmações significa aceitar um pagamento antes de sua inclusão em um bloco; ative-a somente quando isso corresponder à sua política de atendimento.

## Atualizando uma loja existente

As [notas de lançamento da versão 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) instruem operadores existentes a desativar pagamentos ZEC, deixar as faturas existentes expirarem e mudar para uma nova carteira e chave de visualização. A [documentação de migração](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) distingue instalações `walletd` legadas de lojas que já usam Zkool.

Para uma instalação legada:

1. Pare de criar novas faturas ZEC. Deixe as faturas pendentes serem concluídas ou expirarem e reconcilie seus pagamentos.
2. Faça backup conjunto do banco de dados PostgreSQL do BTCPay e dos dados de carteira correspondentes. Mantenha a carteira antiga e seu backup da chave de gastos disponíveis para pagamentos tardios. Teste a atualização em uma cópia restaurada.
3. Atualize o plugin para a versão **2.0.0** e execute `btcpay-update.sh` na implantação oficial Docker para obter o novo fragmento de carteira. Se você usar um fragmento personalizado, atualize essa configuração também.
4. Crie uma nova conta de recebimento. Se reutilizar uma loja BTCPay existente, limpe sua configuração ZEC antiga conforme descrito abaixo antes de importar a nova UFVK em **Carteiras → ZEC**.
5. Teste uma nova fatura, depois emita faturas substitutas para pedidos não pagos e reabra o checkout ZEC.

Para reutilizar uma loja que ainda possui a configuração ZEC antiga, a operação Greenfield documentada é `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Use-a após concluir os preparativos de transição e depois importe a nova chave. Ela remove a configuração do método de pagamento da loja enquanto preserva o histórico de faturas. Esta é uma ação de migração, não uma etapa normal de instalação.

Um pagamento enviado a um endereço antigo ainda chega à carteira anterior. Reconcilie-o nela; atualizar o plugin não redireciona endereços antigos nem transfere fundos.

Para lojas que já usam um backend Zkool de pré-lançamento, siga as instruções separadas do README: preserve o banco de dados de recebimento e a identidade da loja/conta. Importações verificadas podem reter seus endereços, enquanto um número e rótulo de conta antigos, por si só, são insuficientes para comprovar que a conta foi importada somente para visualização. Restaure juntos o banco de dados correspondente, os dados de carteira e o plugin se você reverter.

<a id="test-your-zec-payment-flow"></a>

## Testando um pagamento

Crie uma pequena fatura em **ZEC** e pague-a de uma carteira diferente. Verifique o valor e o endereço, o pagamento exibido na carteira de recebimento e o estado final da fatura do BTCPay.

Com uma política de pagamento confirmado, uma fatura normalmente passa de **New** para **Processing** quando o pagamento é detectado e depois para **Settled** quando o limite de confirmações exigido é alcançado. Uma animação visual de checkout não substitui a verificação do estado da fatura. Se a liquidação com zero confirmações estiver ativada, **Settled** não prova por si só a inclusão em um bloco.

Antes de conectar pedidos de clientes, verifique também como sua integração trata uma fatura expirada, um pagamento parcial e notificações duplicadas. Associe o pedido à sua fatura e verifique exceções de pagamento antes do atendimento. Consulte a [documentação de faturas do BTCPay](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Conectando seu site

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### API Greenfield

Crie uma chave de API com escopo de loja que possa criar e visualizar faturas. Mantenha-a em seu backend. Não a coloque em JavaScript do navegador ou em uma página pública. Adicione outras permissões somente quando a integração precisar delas.

<a id="example-creating-an-invoice-via-api"></a>

Envie uma solicitação de fatura para:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Por exemplo:

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN` é o identificador de método de pagamento do plugin. A resposta inclui **`id`** e **`checkoutLink`**. Salve o ID da fatura associado ao pedido e envie o cliente para esse link de checkout. Crie uma nova fatura para cada novo pedido; não use uma fatura concluída ou expirada como um botão de pagamento permanente. Consulte a [API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Notificações de pagamento

Adicione um webhook nas configurações da loja para que seu backend receba eventos de fatura. Uma integração de polling confiável também pode ler o status da fatura pela API.

Para uma integração com webhook:

- Verifique o cabeçalho `BTCPay-Sig` usando o segredo do webhook e `HMAC-SHA256` do corpo da solicitação original.
- Trate entregas repetidas sem atender um pedido duas vezes.
- Use `InvoiceSettled` e verifique a fatura, o pedido esperado, o valor, a moeda e as exceções de pagamento antes do atendimento. Um evento de detecção sozinho é insuficiente.
- Mantenha o processamento de pagamentos independente do redirecionamento do navegador; o cliente pode fechar a página de checkout.

O [guia de integração Greenfield](https://docs.btcpayserver.org/Developers/api/) aborda eventos de fatura e o tratamento de webhooks.

<a id="cms-integration"></a>

### WooCommerce

Use a integração mantida **BTCPay Server para WooCommerce V2**. Em WordPress, abra **WooCommerce → Configurações → Configurações do BTCPay** e siga seu assistente de conexão. O fluxo de autorização cria a chave de API e o webhook necessários para a integração. Depois, ative o gateway em **WooCommerce → Configurações → Pagamentos**.

Ative ZEC na loja BTCPay conectada, depois faça um pedido de teste e verifique se o pagamento altera o status do pedido WooCommerce conforme pretendido. Siga o [guia oficial do WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Botões e lojas simples

Para um site estático ou uma página de doações, use o **Pay Button** gerado pelo BTCPay ou um app **Point of Sale**. Eles criam faturas para pagamentos. Para um botão, abra **Plugins → Pay Button**, ative a criação pública de faturas para a loja conforme instruído e copie o formulário gerado. Teste o botão ou o link do app com ZEC ativado na loja.

Um link `/i/{invoiceId}` comum pertence a uma fatura. Ele pode ser enviado a esse cliente para esse pagamento, mas não é um checkout reutilizável para cada visitante. Consulte [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) e [Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Hospedagem em casa

O BTCPay pode ser executado em um servidor doméstico se ele permanecer disponível quando os clientes pagarem. Um Tunnel Cloudflare pode tornar a interface web acessível sem redirecionamento de portas de entrada. Siga as [instruções de Tunnel do BTCPay Cloudflare](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) para uma implantação compatível com a stack Docker.

Para um túnel gerenciado manualmente, `cloudflared tunnel login` cria um certificado de conta; `cloudflared tunnel create` cria o arquivo de credenciais `<UUID>.json` do túnel. Use o caminho real desse arquivo na configuração e crie a rota DNS explicitamente. Estas são credenciais e etapas diferentes; consulte o Cloudflareguia de túnel local da [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare torna-se um intermediário para o tráfego HTTPS do site. Um túnel pode ocultar o endereço de origem de visitantes comuns, mas não torna o checkout anônimo para Cloudflare. Exponha a interface web do BTCPay pelo túnel, não o endpoint Zkool GraphQL nem o RPC do nó.

<a id="conclusion"></a>
<a id="resources"></a>

## Documentação

- [Lançamento do plugin Zcash 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Configuração e migração do plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Implantação oficial do BTCPay Docker](https://github.com/btcpayserver/btcpayserver-docker)
- [Fragmento atual Zcash Docker](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Referência da API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [Backup e restauração do BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
