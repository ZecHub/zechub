<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Editar página"/>
</a>

# Processamento confiável de Zcash payment blindado: um guia de implementação para desenvolvedores

## Resumo

- Use um endereço exclusivo de Orchard para cada fatura, a partir de uma conta, e associe os pagamentos a esse endereço. Não associe pagamentos usando memorandos.
- Mantenha os valores como números inteiros de zatoshis. Calcule o status de uma fatura com base nos pagamentos recebidos em cada sincronização, em vez de defini-lo manualmente.
- Consulte o `z_listtransactions` de Zallet, não o `z_listunspent`, e só aja com base nas informações retornadas enquanto a carteira informar que está sincronizada.
- Aguarde cerca de 30 confirmações (12,5 minutos) em pedidos comuns, o mesmo tempo de espera que as carteiras usavam antes de os blocos ficarem mais rápidos. Confira os hashes dos blocos de pagamentos recentes no seu próprio nó para que uma reorganização não deixe um pagamento contabilizado quando ele já não está mais na chain.
- Espere pagamentos parciais, duplicados, atrasados e descartados. Um pagamento blindado não contém o endereço do remetente, então, para fazer um reembolso, você precisa pedir um endereço ao cliente.
- Zallet ainda não pode importar uma chave de visualização Orchard. [Configurar uma conta para receber](#set-up-a-receiving-account) explica o que fazer em vez disso.

Este guia aborda a parte de uma loja ou app que transforma "um cliente enviou ZEC" em "este pedido foi pago": faturas, detecção, confirmações, reorganizações e as situações complicadas criadas por clientes reais. Ele foi escrito para desenvolvedores que operam seu próprio nó [Zebra](/zcash-tech/zebra-full-node) e carteira [Zallet](/zcash-tech/zallet). Se você preferir não operar nada disso, o plugin Zcash de [BTCPay Server](/guides/btcpayserver-zcash-plugin) ou um dos [processadores de pagamento](/using-zcash/payment-processors) pode cuidar disso para você.

Cada regra abaixo vem acompanhada de código funcional de um pequeno mecanismo de pagamento Node.js. Ele não tem dependências e inclui uma suíte de testes que simula cada situação desta página: [código complementar e testes](https://github.com/pearl-max468/zec-shielded-payments-example).

[Detectar pagamentos blindados](/zcash-tech/detecting-shielded-payments) explica como uma carteira encontra pagamentos em uma chain na qual nada pode ser indexado por endereço e quanto isso custa. Esta página começa onde aquela termina.

## O que você vai desenvolver

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

Três regras mantêm o projeto coeso:

1. **Um endereço por fatura.** Um pagamento feito para o endereço de uma fatura pertence àquela fatura. Não analise memorandos nem associe pagamentos pelos valores.
2. **O status é calculado, nunca atribuído.** Em cada sincronização, recalcule cada fatura em aberto com base nos pagamentos registrados para ela. Execute a mesma sincronização duas vezes, ou repita-a após uma falha, e você obterá o mesmo resultado.
3. **Seu nó determina o que está na chain.** A carteira informa quais pagamentos encontrou. Seu próprio nó Zebra informa se os blocos que contêm esses pagamentos ainda fazem parte da chain.

## Antes de começar

- **Versões.** Tudo aqui foi verificado com Zallet v0.1.0-beta.5 (17 de dezembro de 2026) e Zebra v8.0.1. Zallet beta.5 precisa do `zebrad` 8.0.0 ou posterior, não das versões candidatas ao lançamento do 8.0.0, que não ativam NU8 na Mainnet. Compile o `zebrad` com o recurso `indexer`, defina `indexer_listen_addr` e execute-o na mesma máquina que o Zallet, conforme descrito no [Zallet livro](https://zcash.github.io/zallet/). O backend da chain Zallet é executado apenas no Linux.
- **Zallet está em beta.** Os nomes e campos de RPC mudam entre versões. Antes de confiar em um nome de campo desta página, execute `zallet rpc help` no seu próprio binário, conforme recomendado na [Zallet referência rápida](/using-zcash/zallet-quick-reference-guide).
- **Mantenha o Zebra atualizado.** As versões do Zebra param de funcionar em uma altura fixa para impedir que alguém use regras de consenso desatualizadas. As notas da versão v8.0.1 dizem que a versão 8.0.x exibe um aviso após o bloco 3.752.931 e para após o bloco 3.777.123, por volta de 12 de janeiro de 2027. Um servidor de pagamentos em um nó parado deixa de detectar pagamentos, então configure alertas para a altura do nó.
- **Mantenha todas as portas privadas.** O JSON-RPC do Zallet e do Zebra usa HTTP simples com autenticação Basic. A porta do indexador do Zebra (`indexer_listen_addr`), pela qual o Zallet lê o estado da chain, não tem nenhuma autenticação. Associe todas as portas a `127.0.0.1`. O Zallet recusa um `bind` que não seja de loopback, a menos que você defina `allow_insecure_remote_bind`. Crie credenciais Zallet com `zallet add-rpc-user <name>`.
- **Ative o JSON-RPC do Zebra.** Ele fica desativado até você definir `listen_addr`; o valor sugerido é `127.0.0.1:8232` na Mainnet. Por padrão, o Zebra grava um arquivo de cookie para autenticação, ou você pode definir `rpc_user` e `rpc_password`. O Zallet usa esse recurso para o mempool e para enviar transações, e seu serviço o usa para consultar hashes de blocos.

## Configurar uma conta para receber

O servidor de pagamentos precisa detectar pagamentos recebidos e fornecer endereços. Ele não deve poder gastar fundos. Como fazer isso depende de uma lacuna existente hoje no Zallet.

**O Zallet ainda não pode importar uma chave de visualização Orchard.** Na versão v0.1.0-beta.5, o `z_importviewingkey` aceita apenas chaves de visualização completas estendidas Sapling (`zxviews…`). Uma chave de visualização completa ou de entrada unificada resulta no erro "Invalid viewing key". Uma conta de visualização somente Sapling não consegue detectar pagamentos Orchard nem Ironwood. Desde NU8, nenhum novo valor pode entrar no pool Sapling, então apenas clientes que ainda tenham fundos Sapling podem pagar para um endereço Sapling. Uma conta somente Sapling deixaria passar quase todos os pagamentos. A página [Zallet](/zcash-tech/zallet) diz que é possível importar chaves de visualização unificadas, mas o código-fonte da versão beta.5 não oferece suporte a isso.

Restam duas configurações funcionais.

### Opção 1: um Zallet bloqueado com uma conta própria para receber

O Zallet sempre criptografa frases mnemônicas e chaves de gastos para uma identidade [`age`](https://age-encryption.org), e essa identidade pode ser protegida com uma frase-senha. Um Zallet cuja identidade nunca é desbloqueada ainda inicia, verifica blocos e o mempool, e responde a todas as chamadas usadas neste guia: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` e `getwalletstatus`. A verificação precisa apenas das chaves de visualização, que o Zallet mantém sem criptografia em `wallet.db`. Todas as chamadas que gastariam fundos, como `z_sendmany` ou `z_sendfromaccount`, falham com o erro -13, "Wallet is locked".

Faça a configuração antes que o servidor receba qualquer tráfego:

1. Com o Zallet parado, crie uma identidade protegida por frase-senha e uma frase mnemônica. Escolha uma frase-senha longa e não a armazene no servidor.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Faça um backup da frase mnemônica. O Zallet nunca a exibe, então exporte-a, descriptografe a exportação com a ferramenta `age`, anote as palavras offline e não mantenha uma cópia descriptografada. Em seguida, confirme o backup, ainda com o Zallet parado. Até você fazer isso, tanto `z_getnewaccount` quanto `z_getaddressforaccount` recusam a solicitação com o erro -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Inicie o Zallet e espere a sincronização. Desbloqueie-o por um minuto, crie uma conta para receber pagamentos de clientes e nada mais, e bloqueie-o novamente. O `@-` faz com que o `zallet rpc` solicite a frase-senha sem exibi-la, evitando que ela seja armazenada no histórico do shell.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

A partir daí, nunca desbloqueie esta carteira no servidor de pagamentos. Ela volta a ficar bloqueada após uma reinicialização, porque o Zallet nunca solicita a frase-senha durante a inicialização.

Para movimentar os fundos, assine em outro lugar:

- Restaure a frase mnemônica em uma carteira de outra máquina e transfira todos os fundos para um armazenamento offline; ou
- Crie a transação no servidor com `pczt_create` e `pczt_prove`, que não precisam de chaves. Assine-a com `pczt_sign` em uma carteira que tenha a seed. Execute `pczt_extract` novamente no servidor para que a carteira registre o gasto e transmita a transação com o `sendrawtransaction` do Zebra.

Faça transferências frequentes para manter poucos fundos na conta de recebimento. Transferir os fundos não apaga nenhuma informação de que você depende: o `z_listtransactions` ainda lista os pagamentos gastos.

Saiba o que um servidor roubado pode revelar nessa configuração:

- Todos os pagamentos que a conta recebeu e receberá, pois as chaves de visualização e o histórico ficam sem criptografia em `wallet.db`.
- A frase mnemônica criptografada. Os fundos só continuam seguros enquanto a frase-senha permanecer segura.

### Opção 2: um scanner que aceita uma chave de visualização unificada

Se nenhum material de gastos puder estar no servidor, nem mesmo criptografado, use um scanner que aceite uma chave de visualização unificada. O plugin Zcash do [BTCPay Server](/guides/btcpayserver-zcash-plugin) faz isso com um backend Zkool e uma UFVK. O mecanismo deste guia precisa de apenas três chamadas de carteira, `addressForIndex`, `status` e `listReceived`, então você pode substituir o adaptador Zallet por outro scanner e manter todo o resto. Quando o Zallet puder importar chaves de visualização unificadas, uma conta criada a partir de uma chave de visualização de entrada será a configuração mais simples.

Qualquer ferramenta que faça a verificação precisa entender Ironwood. As notes Ironwood usam um byte inicial de texto simples diferente das notes Orchard ([ZIP 2005](https://zips.z.cash/zip-2005)), então o scanner precisa reconhecer Ironwood para lê-las. Confira isso antes de depender de um scanner. [Notas sobre chaves de visualização](/zcash-tech/viewing-keys) informam que o Zkool adicionou suporte a Ironwood na versão 6.24.0. A chave em si está correta: uma chave de visualização criada antes de NU6.3 ainda encontra pagamentos Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).

## Criar uma fatura

### Fixar o valor em zatoshis

Converta o preço para ZEC uma única vez, ao criar a fatura, e armazene-o como um número inteiro de zatoshis (1 ZEC = 100.000.000 zatoshis). Nunca some nem compare ZEC como números de ponto flutuante: em JavaScript `0.1 + 0.2 !== 0.3`.

Defina um prazo curto para a fatura, de 15 minutos por padrão, para que a taxa de câmbio informada não varie demais. Uma carteira que paga uma solicitação ZIP 321 adiciona a taxa de rede ao valor, então o valor total chega. Uma corretora que desconta a taxa de saque do valor enviado pagará menos, e a fatura aparecerá como `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Fornecer um endereço novo

Uma conta pode gerar um número praticamente ilimitado de endereços diversificados. Sem a chave de visualização, ninguém consegue saber que eles pertencem à mesma carteira, e verificar todos eles custa o mesmo que verificar apenas um. Use o índice da fatura, um índice diversificador, para derivar um novo endereço para cada fatura:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Solicite apenas `["orchard"]`:

- **Os pagamentos Ironwood chegam a receivers Orchard.** Não existe um tipo separado de receiver Ironwood. Um receiver pertence ao protocolo Orchard, não a um pool, e, desde NU6.3, uma carteira que envia precisa direcionar os pagamentos para o pool Ironwood ([ZIP 326](https://zips.z.cash/zip-0326)).
- **O Sapling está fechado para novos fundos.** Desde que [NU8](/zcash-tech/nu8) foi ativado em dezembro de 2026, o pool Sapling não aceita novos valores, e as carteiras não devem criar endereços unificados com um receiver Sapling ([ZIP 219](https://zips.z.cash/zip-0219)).
- **Um receiver transparente tornaria o pagamento público.** Deixar `receiver_types` vazio também adiciona um receiver transparente, o que sujeita o Zallet a um limite de endereços transparentes que acaba recusando novos endereços.

Solicitar duas vezes o mesmo índice com os mesmos tipos de receiver retorna o mesmo endereço. Assim, é seguro repetir a chamada. Armazene o índice com a fatura e nunca atribua o mesmo índice a duas faturas.

Não associe pagamentos à string exata que você exibiu. O `z_listtransactions` informa o endereço que a carteira armazenou para cada note, e nada garante que seja a mesma string. Em vez disso, associe os pagamentos ao valor `orchard` que o `z_listunifiedreceivers` retorna para o endereço: um endereço unificado que contém apenas aquele receiver:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

Um clique duplo no botão "Pagar" não deve criar duas faturas. Torne o ID do pedido único no banco de dados e retorne a fatura existente quando ela já estiver lá.

### Definir o vencimento por tempo e por blocos

Registre dois valores de vencimento:

- `expires_at`: horário de relógio, para a página de checkout.
- `expiry_height`: a altura atual mais o prazo dividido por 25 segundos. Isso define um prazo baseado na chain para o caso de o backend estar fora do ar quando o cliente fizer o pagamento.

Um pagamento conta para a fatura se você o detectou antes de `expires_at` ou se ele foi minerado na altura `expiry_height` ou abaixo dela. A seção de [casos extremos](#edge-cases) explica por que ambos são necessários.

### Exibir uma solicitação de pagamento

Inclua o endereço e o valor em um URI [ZIP 321](https://zips.z.cash/zip-0321) e exiba-o como QR code e link, para que a carteira do cliente preencha tudo e ele só precise confirmar. [URIs de solicitação de pagamento](/using-zcash/payment-request-uris) explica o formato para usuários.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Escreva o valor como um número decimal simples ZEC com, no máximo, 8 casas decimais. Um memorando, se você incluir um, deve usar base64url sem preenchimento e ter no máximo 512 bytes. Um memorando em um endereço transparente torna o URI inteiro inválido. O código complementar cria URIs dessa forma e os confere com os exemplos do próprio ZIP 321.

Você não precisa de um memorando. O endereço já identifica a fatura, e o cliente controla o memorando da carteira, então não é possível confiar nele. Se quiser incluir um para os próprios registros do cliente, use apenas uma referência do pedido e nunca inclua dados pessoais.

## Detectar pagamentos

### Consultar em intervalos curtos

Zallet tem uma configuração `external.notify`, equivalente a `walletnotify`, mas ela ainda não foi implementada: Zallet registra um aviso de que a opção não é usada. Também não há uma API de assinatura, então faça consultas periódicas. Zallet verifica o mempool do nó a cada segundo, então consultar a cada 5 a 10 segundos é suficiente. Garanta que duas consultas nunca se sobreponham em um mesmo processo.

### Leia `z_listtransactions`, não `z_listunspent`

`z_listunspent` parece ser a chamada óbvia, mas na versão beta.5 ela não é adequada para detectar pagamentos:

- Ela nunca lista pagamentos no mempool, mesmo com `minconf` definido como 0.
- Ela oculta notes de 1.000 zatoshis ou menos, o limite mínimo de taxa de ZIP 317 desde que ZIP, em 2009, reduziu esse valor de 5.000.
- Um pagamento desaparece dela assim que você cria uma transação que o gasta, então transferir seus fundos apaga o histórico de pagamentos.
- O filtro `addresses` não encontra nada quando você informa mais de um endereço.

`z_listtransactions` (marcado como experimental no código-fonte) lista transações mineradas e não mineradas, com o endereço e o valor em zatoshis de cada saída. Não inclua `end_height`, porque Zallet só inclui transações não mineradas quando esse parâmetro é omitido. Em seguida, mantenha apenas as saídas que são pagamentos legítimos de clientes:

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

As verificações `from_account` e `is_change` também impedem que suas operações internas apareçam nos registros. Se uma conta ainda tiver fundos Orchard de antes de NU6.3, movimentá-los pela [catraca](/zcash-tech/the-turnstile) pode gerar transações que parecem pagamentos de clientes feitos com fundos Orchard ([ZIP 318](https://zips.z.cash/zip-0318)). A diferença está no destino do dinheiro: as saídas de migração vão para seus endereços internos de troco, que você nunca compartilha. Portanto, classifique os pagamentos pelo endereço que os recebeu, nunca pela aparência da transação. Uma conta de recebimento criada depois de NU6.3 nunca contém fundos Orchard, então não verá esses pagamentos.

Armazene cada pagamento com a chave `(txid, pool, output_index)`. Essa chave torna a reconciliação idempotente: novas varreduras, linhas repetidas e sincronizações reproduzidas nunca contabilizam a mesma saída duas vezes. Uma transação que paga a mesma fatura em duas saídas gera duas linhas, e ambas são contabilizadas.

### Faça a reconciliação somente com uma carteira sincronizada

Enquanto Zallet está se atualizando ou se recuperando de uma reorganização, ela mantém um bloqueio de sincronização. `getwalletstatus` informa isso:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

`locked` aqui significa "não sincronizada", não criptografia da carteira. Ignore toda a sincronização quando:

- `locked` for verdadeiro, ou `wallet_tip` ou `fully_synced_height` estiver ausente.
- `fully_synced_height` estiver mais de alguns blocos atrás do seu nó.
- Seu nó não tiver `wallet_tip.blockhash` naquela altura, o que significa que a carteira está em uma ramificação descartada pelo nó.

Nunca expire uma fatura em uma sincronização que você ignorou. Um pagamento que você ainda não verificou pode estar em um bloco que a carteira ainda não alcançou.

## Escolha uma quantidade de confirmações

[ZIP 218](https://zips.z.cash/zip-0218) reduziu o intervalo entre blocos para 25 segundos quando NU7 foi ativado, em novembro de 2026. Blocos mais rápidos significam que mais deles ficam obsoletos. ZIP 218 estima a taxa teórica de blocos obsoletos em cerca de 3,3%, em comparação com 0,4% observado antes de NU7, e um teste em uma devnet com 99 nós mediu 4,9%. Portanto, é mais provável que um pagamento com uma confirmação seja revertido do que antes.

Não existe uma quantidade oficial de confirmações para comerciantes. As orientações mais próximas são:

- [ZIP 315](https://zips.z.cash/zip-0315) recomenda 10 confirmações antes que uma carteira considere que os fundos recebidos de outra pessoa podem ser gastos. Esse número é anterior aos blocos de 25 segundos, quando 10 blocos levavam 12,5 minutos.
- ZIP 218 explica como converter esse valor. Segundo modelos baseados em poder de hash, a mesma proteção contra reversões agora leva pouco mais de um terço do tempo. Segundo modelos econômicos, leva aproximadamente o mesmo tempo. Esperar os 12,5 minutos de antes significa aguardar cerca de 30 blocos.
- [ZIP 203](https://zips.z.cash/zip-0203): "Interfaces e serviços nunca devem depender de transações sem confirmação no Zcash."

| Confirmações | Tempo com intervalos de 25 segundos | Uso razoável |
|:--|:--|:--|
| 0 (vista, não minerada) | segundos | Exiba "pagamento recebido, aguardando confirmação". Nunca envie o produto com base nela |
| 10 | cerca de 4 minutos | Valores pequenos, em que uma reversão rara seja uma perda aceitável |
| 30 | 12,5 minutos | Pedidos comuns: a mesma espera de 10 blocos antes de NU7 |
| 60 ou mais | 25 minutos ou mais | Entregas de alto valor ou irreversíveis |

A página [NU7](/zcash-tech/nu7) destaca o mesmo ponto: escolha a quantidade com base no tempo e na segurança de que você precisa, não por hábito. Seja qual for sua escolha, conte as confirmações até `fully_synced_height`, não até o bloco mais recente do seu nó, para nunca creditar blocos que a carteira ainda não verificou.

## Lidar com reorganizações

Uma reorganização substitui os blocos mais recentes por outro conjunto. Um pagamento em um bloco substituído reaparece em um novo bloco, o que é comum, ou desaparece porque uma transação conflitante venceu, o que é raro.

Zallet cuida do lado da carteira. A cada mudança do bloco mais recente, ele encontra o ponto de bifurcação, retrocede e verifica os blocos novamente. As transações acima do ponto de retrocesso são marcadas como não mineradas, em vez de serem excluídas, e continuam listadas com `mined_height: null` até serem mineradas novamente ou expirarem.

A profundidade que uma reorganização pode alcançar importa para determinar por quanto tempo você continua verificando. Zebra mantém até 1.000 blocos dos quais pode retroceder, cerca de 7 horas, como política do nó local. Sob carga intensa, pode manter apenas 100. ZIP 218 afirma que as implementações devem permitir retroceder pelo menos 600 blocos. Até agora, nada na Mainnet oferece finalidade: Crosslink funciona somente em Shielded Labs' Feature Net.

Seu serviço ainda deve fazer as próprias verificações, pois armazena o que a carteira informou. O mecanismo registra o hash do bloco de cada pagamento minerado e faz duas verificações simples a cada sincronização:

1. O bloco mais recente da última sincronização ainda está na chain, na mesma altura? Se estiver, nada abaixo dele mudou e nenhum pagamento armazenado pode ter sido removido por uma reorganização. Isso custa uma chamada RPC.
2. Se não estiver, compare o hash de bloco armazenado de cada pagamento recente com o hash informado pelo seu nó naquela altura. Todo pagamento cujo bloco tenha desaparecido volta a ser não minerado, e suas confirmações começam novamente.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` não fornece hashes de bloco, então obtenha-os de Zebra com `getblockhash <height>`.

Se uma reorganização remover um pagamento de uma fatura que você já marcou como paga, gere um alerta em vez de alterar o status silenciosamente. Com 30 confirmações, isso praticamente nunca deve acontecer, mas, se os produtos já tiverem sido enviados, alguém precisa saber.

## Casos de Edge

| O que acontece | O que o mecanismo faz | O que você faz |
|:--|:--|:--|
| O cliente paga o valor correto | `confirming` e, depois das confirmações necessárias, `paid` | Envie o produto |
| O cliente paga parte do valor | `underpaid` e aguarda o restante até o vencimento | Mostre o saldo restante e mantenha o mesmo endereço |
| Pagamento parcial e, depois, a fatura vence | `expired`, com o valor parcial como `refund_due` | Faça o reembolso ou peça que o cliente pague uma nova fatura |
| O cliente paga duas vezes ou paga a mais | `paid`, com o valor excedente como `refund_due` | Reembolse a diferença |
| O pagamento chega após o vencimento | Não é creditado. É registrado como `refund_due` | Faça o reembolso ou aceite-o manualmente |
| O pagamento é visto antes do vencimento, mas minerado depois | É contabilizado: foi visto a tempo | Nada |
| Seu backend estava fora do ar quando o cliente pagou | É contabilizado se tiver sido minerado até `expiry_height` | Nada |
| A transação nunca é minerada (expirou ou uma transação conflitante venceu) | Deixa de ser contabilizada quando Zallet informa `expired_unmined`, ou após 240 blocos sem ser minerada, com um evento `payment.stuck` | Investigue. Se for minerada depois, será contabilizada novamente |
| Várias saídas para uma fatura em uma mesma transação | São somadas | Nada |
| Saídas de troco ou de migração pela catraca | São ignoradas | Nada |
| Uma reorganização reverte um pagamento liquidado | Volta para `confirming` ou `awaiting_payment`, além de gerar um evento `payment_reversed` | Investigue antes de enviar qualquer outro produto |

Algumas informações sobre os casos menos óbvios:

- **Transações que nunca são mineradas.** Uma transação não minerada deixa de valer na altura de expiração. Com NU7, ZIP 218 recomenda que as carteiras aumentem o delta de expiração padrão de 40 para 120 blocos, ainda cerca de 50 minutos ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet continua listando uma transação não minerada até que essa altura seja ultrapassada; então define `expired_unmined`. Uma altura de expiração igual a 0 significa que a transação nunca expira, então Zallet nunca a sinaliza. Defina seu próprio prazo para pagamentos não minerados: o mecanismo deixa de contabilizá-los após 240 blocos e emite `payment.stuck` para que alguém os analise.
- **Linhas ausentes.** Zallet não exclui transações não mineradas, então um pagamento ausente de uma listagem é uma falha, geralmente uma linha que mudou de lugar entre páginas enquanto novas transações chegavam. O mecanismo espera uma segunda ausência antes de deixar de contabilizar um pagamento, o que também funciona para leitores que realmente deixam linhas de fora.
- **Prazos baseados em horário.** Atrasos e antecipações são julgados com base tanto no seu relógio quanto na chain, nunca apenas no seu relógio. Um servidor que ficou fora do ar não deve rejeitar um cliente que pagou a tempo.

### Reembolsos

Um pagamento blindado não revela de onde veio, então você não pode devolver o dinheiro à origem. Peça um endereço de reembolso quando surgir a necessidade ou colete um endereço opcional no checkout. Algumas carteiras incluem um endereço para resposta no memorando, mas nada garante que ele esteja presente em um formato padrão, e o remetente o controla. Confirme o endereço de reembolso com o cliente pelo seu próprio sistema de contas antes de enviar dinheiro para ele.

## Informe sua loja

Não chame a API da sua loja dentro do processo de sincronização. Grave os eventos em uma tabela de saída, na mesma transação que altera o status, e envie-os separadamente:

- **Entrega pelo menos uma vez.** Se o processo falhar depois de um envio bem-sucedido, mas antes de marcar o evento como entregue, o evento será enviado novamente. Os destinatários devem ignorar um ID de evento que já tenham processado.
- **Repita com intervalos crescentes.** Uma loja que ficar fora do ar por uma hora não deve perder pagamentos.
- **Assine cada solicitação.** Calcule um HMAC sobre o timestamp e o corpo exato da solicitação, e faça com que o destinatário rejeite timestamps antigos. Isso impede webhooks falsificados e reproduzidos.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

O mecanismo emite `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` e `payment.stuck`. Cada um inclui os valores da fatura como strings de zatoshis.

## Gerenciar chaves de visualização e arquivos da carteira

Uma chave de visualização não pode movimentar dinheiro, mas mostra para sempre tudo o que chega a uma conta. Trate-a como dado do cliente.

- **Use a chave mais restrita possível.** Uma chave de visualização de entrada (UIVK) vê os pagamentos que chegam aos seus endereços. Uma chave de visualização completa (UFVK) também mostra seu troco e tudo o que você envia ([ZIP 316](https://zips.z.cash/zip-0316)). A detecção precisa apenas dos pagamentos recebidos. [Chaves de visualização](/zcash-tech/viewing-keys) explica o que cada chave revela.
- **Proteja `wallet.db`.** Zallet mantém nele chaves de visualização, endereços e histórico de transações sem criptografia. Restrinja as permissões do arquivo, criptografe o disco e faça backup com `zallet backup`, em vez de copiar o arquivo enquanto Zallet estiver em execução. Criptografe também os backups.
- **Mantenha as chaves fora de todos os outros sistemas.** Nunca envie uma chave de visualização ao navegador e mantenha-a fora de logs, ferramentas de rastreamento de erros, analytics e chamados de suporte. Os registros de pagamento merecem o mesmo cuidado: um endereço ao lado de um ID de pedido revela exatamente quem pagou e quanto.
- **Defina intencionalmente os limites entre contas.** Qualquer pessoa que tenha a chave de visualização de uma conta vê todos os pagamentos recebidos por todos os endereços dela. Se um auditor ou parceiro só deve ver uma loja, crie uma conta própria para essa loja. [Detectando pagamentos blindados](/zcash-tech/detecting-shielded-payments) explica os custos de cada modelo.
- **Planeje-se para um vazamento.** Uma chave de visualização não pode ser revogada. Se uma vazar, crie uma nova conta, emita novas faturas por ela e transfira os fundos da antiga. Tudo o que a conta antiga recebeu continuará visível para quem tiver a chave.
- **Saiba quem mais tem acesso à chave.** Um processador hospedado que tenha sua chave de visualização também vê seus pagamentos. Esse é o custo de não operar seu próprio nó.

## Lista de verificação para produção

- [ ] Zebra e Zallet em versões compatíveis, com um alerta antes da altura de interrupção do suporte de Zebra
- [ ] RPC vinculado ao localhost ou a uma rede privada, com credenciais de `zallet add-rpc-user`
- [ ] Um endereço exclusivo de Orchard por fatura, com o índice armazenado e IDs de pedido exclusivos
- [ ] Valores armazenados como zatoshis inteiros em todos os lugares, inclusive nos webhooks
- [ ] Detecção por meio de `z_listtransactions`, condicionada a `getwalletstatus`
- [ ] Número de confirmações escolhido de acordo com o valor do pedido. Nada é enviado com zero confirmações
- [ ] Hashes dos blocos armazenados e verificados em relação ao seu próprio nó
- [ ] Fluxo de reembolso para pagamentos parciais, duplicados, atrasados e expirados
- [ ] Webhooks assinados, reenviados e deduplicados por ID do evento
- [ ] Chaves de gastos mantidas fora do servidor de pagamentos, e banco de dados da carteira e backups protegidos
- [ ] Um prazo limite para pagamentos que não são minerados
- [ ] Alertas para: sincronização interrompida por mais de alguns minutos, nó parado ou atrasado, `payment_reversed`, `payment.stuck`, reembolsos pendentes
- [ ] Um pagamento de teste na testnet e um pequeno pagamento na Mainnet antes de aceitar pedidos reais

## Teste

O código complementar é executado no Node.js 24 sem dependências: `npm test`. O conjunto de testes usa uma chain falsa que pode minerar blocos e passar por reorganizações, além de uma carteira falsa que lê os dados da mesma forma que Zallet faria. Ele reproduz todas as linhas da tabela de casos extremos, além de reorganizações rasas e profundas, uma carteira que fica atrasada ou permanece em outra ramificação, listagens instáveis, pagamentos que não são minerados, linhas RPC duplicadas, checkouts simultâneos e novas tentativas de webhook. Para verificar os próprios testes, cada proteção do mecanismo foi desativada por vez, e cada uma dessas alterações fez pelo menos um teste falhar.

O adaptador Zallet é testado em relação a um servidor HTTP local que responde com os formatos de resposta presentes no código-fonte de Zallet v0.1.0-beta.5. Isso verifica a análise e a filtragem, não uma carteira em operação. Antes de entrar em produção, execute o serviço com Zallet na testnet e envie pagamentos reais: um integral, um parcial, um duplicado e um atrasado.

## Páginas relacionadas

- [Detecção de pagamentos blindados](/zcash-tech/detecting-shielded-payments): como funciona a descriptografia experimental, quanto custa fazer a varredura e como escolher um design de conta
- [Zallet](/zcash-tech/zallet) e a referência rápida de [Zallet](/using-zcash/zallet-quick-reference-guide)
- [Guia de migração: de zcashd para Zebrad e Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Chaves de visualização](/zcash-tech/viewing-keys)
- [URIs de solicitação de pagamento](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [a catraca](/zcash-tech/the-turnstile) e [NU8](/zcash-tech/nu8)
- [BTCPay Server plugin Zcash](/guides/btcpayserver-zcash-plugin) e [processadores de pagamento](/using-zcash/payment-processors), se você preferir não criar isso por conta própria

## Referências

- [ZIP 203: expiração de transações](https://zips.z.cash/zip-0203)
- [ZIP 218: intervalo-alvo de 25 segundos entre blocos](https://zips.z.cash/zip-0218)
- [ZIP 219: desativação da adição de novos valores ao pool de valor da chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 315: práticas recomendadas para implementações de carteiras](https://zips.z.cash/zip-0315)
- [ZIP 302: formato padronizado do campo de memorando](https://zips.z.cash/zip-0302)
- [ZIP 316: endereços unificados e chaves de visualização unificadas](https://zips.z.cash/zip-0316)
- [ZIP 317: mecanismo proporcional de taxa de transferência](https://zips.z.cash/zip-0317)
- [ZIP 318: migração de Orchard para Ironwood](https://zips.z.cash/zip-0318)
- [ZIP 321: URIs de solicitação de pagamento](https://zips.z.cash/zip-0321)
- [ZIP 326: consequências de NU6.3 para carteiras](https://zips.z.cash/zip-0326)
- [ZIP 2005: recuperabilidade quântica de Ironwood](https://zips.z.cash/zip-2005)
- [Zallet código-fonte](https://github.com/zcash/zallet) e o livro de [Zallet](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
