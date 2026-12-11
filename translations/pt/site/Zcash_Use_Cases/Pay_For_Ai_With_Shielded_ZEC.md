# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Pague por serviços de IA com privacidade usando ZEC blindado

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Iniciante - 10 min
</span>


NanoGPT aceita ZEC blindado diretamente, sem conta nem e-mail, e CrossPay permite que você pague por serviços que não aceitam ZEC. Este guia apresenta as duas opções e o que cada uma revela na chain.

Pagar por IA com cartão vincula cada prompt que você escreve à sua identidade legal, e o processador de pagamentos também vê isso. Pagar usando ZEC blindado evita isso. É uma opção para quem não quer vincular uma assinatura de IA ao próprio nome, desenvolvedores que pagam por inferência sem cartão corporativo e pessoas em países onde pagamentos com cartão para serviços de IA não funcionam.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Por que usar Zcash?

Um pagamento blindado oculta o remetente, o destinatário e o valor. O serviço recebe o pagamento, e ninguém que acompanha a chain descobre quem pagou ou quanto.

Isso só vale se você pagar **com** fundos blindados. Esta página explica em quais situações isso vale e em quais não vale.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> O que você precisa

- ZEC em um saldo **blindado**
- Uma carteira que possa enviar para um endereço unificado. Este passo a passo usa a **Noir Wallet**, uma extensão de navegador, para que todo o processo aconteça em uma só janela. Zkool e Zodl funcionam da mesma forma
- Cerca de $1 para acompanhar o passo a passo

> **Veio de uma corretora?** A maioria das corretoras, incluindo Binance, só permite saques de ZEC para endereços **transparentes** e não aceita um endereço `u1...` como destino. Primeiro, saque para seu próprio endereço transparente, blinde os fundos na sua carteira e depois pague usando o saldo blindado.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Opção 1: Pague NanoGPT diretamente

[NanoGPT](https://nano-gpt.com/) oferece mais de 200 modelos, incluindo GPT, Claude, Gemini e modelos de imagem, e aceita ZEC nativamente.

### Etapa 1: Acesse o serviço. Não é necessário se cadastrar

Acesse nano-gpt.com e comece a usar o serviço. Todas as sessões são anônimas por padrão, e o próprio aplicativo informa isso: *"Você já está usando NanoGPT com privacidade."* Você não precisa criar uma conta nem fornecer seu e-mail.

### Etapa 2: Salve um token de acesso primeiro

Antes de adicionar fundos, abra **Settings** e crie um token de acesso. Depois, guarde-o em um lugar seguro.

> **Esta etapa protege seu dinheiro.** Um saldo anônimo fica armazenado nos dados locais do seu navegador. Se você limpar os cookies sem salvar um token, perderá o saldo e não terá uma conta para recuperá-lo. Faça isso antes de depositar, não depois.

### Etapa 3: Adicione saldo

Abra **Balance**, escolha **Custom** e informe um valor. O mínimo é **$0.10** e o máximo é $5,000. NanoGPT informa o que você consegue comprar com esse valor: cerca de 12 prompts com GPT 5.5 ou 18 imagens por $1.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Etapa 4: Escolha Zcash

Selecione **Digital currencies** e depois **Zcash** na grade.

Você receberá um código QR, um endereço de pagamento e um **valor mínimo para transferência** em ZEC para o valor escolhido. Esse valor é calculado no momento em que a página carrega.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Etapa 5: Envie da sua carteira

Copie o endereço para sua carteira, informe o valor e envie. A taxa da rede é de cerca de **0.00015 ZEC**.

> **Envie um pouco mais que o mínimo.** A cotação é calculada quando a página carrega, e ZEC pode variar antes da confirmação da sua transação. Nos testes, enviar exatamente o valor mínimo resultou em **$0.99**, em vez de $1.00. Enviar um pouco a mais resultou em $1.17 para o mesmo valor nominal de $1, porque NanoGPT credita o valor que você realmente envia.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Etapa 6: Aguarde cerca de 30 segundos

Sua carteira mostrará a transação como pendente e depois como confirmada. NanoGPT credita o saldo na **primeira confirmação**, então você não precisa esperar pelas três.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

O saldo aparece e você já pode usá-lo.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Opção 2: Serviços que não aceitam ZEC

A maioria dos serviços de IA não aceita ZEC. **Venice.ai** e **OpenRouter** aceitam USDC, e OpenRouter permite escolher em qual chain o checkout será liquidado.

Para esses serviços, use **CrossPay** em [Zodl](/zcash-organizations/zodl). Você gasta ZEC blindado, e o destinatário recebe o pagamento no ativo solicitado, encaminhado por NEAR Intents sem corretora centralizada nem KYC.

1. Obtenha o endereço de pagamento do serviço e informe o ativo e a chain que ele exige, por exemplo, USDC em Base
2. Abra Zodl e escolha **CrossPay**
3. Informe o endereço, escolha o ativo solicitado pelo serviço e informe o valor
4. Envie usando seu saldo blindado

Sua ZEC sai do pool blindado. O serviço vê um pagamento comum em USDC chegando e nunca fica sabendo que ele começou como ZEC.

> A etapa de conversão fica visível na chain de destino, então o próprio pagamento em USDC é tão público quanto qualquer outro pagamento em USDC. O que permanece privado é o lado em Zcash e a ligação entre os dois.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> O que é revelado em cada etapa

Esta é a parte que a maioria dos guias deixa de fora.

| O que acontece | O que o serviço descobre | O que vai para a chain |
|---|---|---|
| Navegação e envio de prompts | Nada. Sem conta nem e-mail | Nada |
| Um endereço de depósito é emitido | Nada | Nada |
| Você paga **com Sapling** | O endereço de depósito que você usou | Nada. De blindado para blindado |
| Você paga **com Ironwood** | O mesmo | **O valor e a altura do bloco** |
| Você paga **de um endereço transparente** | O mesmo | O valor e seu endereço t |
| Qualquer uma das opções acima | Seu IP, a menos que você use Tor ou uma VPN | Não se aplica |

### Por que o pool importa

O endereço de depósito de NanoGPT é um endereço unificado. Ao decodificar um endereço emitido em agosto de 2026, você verá exatamente dois receptores: **Sapling** e **Orchard**.

Desde que a atualização [Ironwood](/zcash-tech/ironwood) foi ativada em 28 de julho de 2026, Orchard permite apenas gastos, e nenhum valor novo pode entrar nele. Isso significa que **Sapling é o único receptor em que um pagamento pode realmente cair**.

Então, se seus ZEC já estão em Sapling, o pagamento é Sapling para Sapling e nada sobre ele é público. Mas, se você migrou para Ironwood, pagar move o valor através do limite entre pools, e [a catraca](/zcash-tech/the-turnstile) publica o valor e a altura, embora o remetente e o destinatário permaneçam ocultos.

As telas parecem idênticas nos dois casos. Manter um pequeno saldo de Sapling para pagamentos é a solução mais simples.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Erros comuns a evitar

- Depositar antes de salvar um token de acesso e depois limpar os cookies
- Enviar exatamente o valor mínimo para transferência e receber um centavo a menos
- Tentar sacar diretamente de uma corretora para um endereço `u1...`
- Presumir que o pagamento é privado sem verificar de qual pool você gastou os fundos
- Pagar por uma conexão comum quando o objetivo era não ser identificado

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Conteúdos relacionados

- [Ironwood](/zcash-tech/ironwood) - por que o pool onde seus fundos ficam mudou
- [A catraca](/zcash-tech/the-turnstile) - o que se torna público quando o valor atravessa pools
- [Carteiras](/using-zcash/wallets) - quais carteiras recebem manutenção
- [ZODL](/zcash-organizations/zodl) - a carteira por trás de CrossPay

<br/>

## Próxima etapa

- [Envie dinheiro sem vincular sua identidade](/zcash-use-cases/send-money-without-linking-identity)

<br/>
