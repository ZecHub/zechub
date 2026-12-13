# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Pague por serviços de IA com privacidade usando ZEC blindado

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Iniciante - 10 min
</span>


NanoGPT aceita ZEC blindado diretamente, sem conta nem e-mail, e CrossPay permite pagar por serviços que não aceitam ZEC. Este guia aborda as duas opções e o que cada uma revela na chain.

Pagar por IA com cartão vincula cada prompt que você escreve à sua identidade legal, e o processador de pagamentos também vê isso. Pagar com ZEC blindado evita esse vínculo. É uma opção para quem não quer uma assinatura de IA vinculada ao próprio nome, desenvolvedores que pagam por inferência sem cartão corporativo e pessoas em países onde pagamentos com cartão para serviços de IA não funcionam.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Por que Zcash?

Um pagamento blindado oculta o remetente, o destinatário e o valor. O serviço recebe o pagamento, e ninguém que monitore a chain descobre quem pagou ou quanto.

Isso só vale se você pagar **com** fundos blindados. Esta página explica em quais casos isso vale e em quais não vale.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> O que você precisa

- ZEC em um saldo **blindado**
- Uma carteira que possa enviar para um endereço unificado. Este passo a passo usa a **Noir Wallet**, uma extensão para navegador, para que todo o processo aconteça em uma única janela. Zkool e Zodl funcionam da mesma forma
- Cerca de $1 para acompanhar

> **Vai usar fundos de uma corretora?** A maioria das corretoras, incluindo Binance, só permite sacar ZEC para endereços **transparentes** e não aceita um endereço `u1...` como destino. Primeiro saque para seu próprio endereço transparente, blinde os fundos na sua carteira e depois pague usando o saldo blindado.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Opção 1: pague NanoGPT diretamente

[NanoGPT](https://nano-gpt.com/) oferece mais de 200 modelos, incluindo GPT, Claude, Gemini e modelos de imagem, e aceita ZEC nativamente.

### Etapa 1: abra o site. Não é necessário se cadastrar

Acesse nano-gpt.com e comece a usar. Por padrão, todas as sessões são anônimas, e o próprio aplicativo informa isso: *"Você já está usando NanoGPT com privacidade."* Não é preciso criar uma conta nem fornecer um e-mail.

### Etapa 2: salve primeiro um token de acesso

Antes de adicionar fundos, abra **Settings** e crie um token de acesso. Depois, guarde-o em um lugar seguro.

> **Esta etapa protege seu dinheiro.** Um saldo anônimo fica nos dados locais do navegador. Se você limpar os cookies sem salvar um token, perderá o saldo, sem uma conta para recuperá-lo. Faça isso antes de depositar, não depois.

### Etapa 3: adicione saldo

Abra **Balance**, escolha **Custom** e informe um valor. O mínimo é **$0.10** e o máximo é $5.000. NanoGPT informa o que você consegue comprar com esse valor: cerca de 12 prompts com GPT 5.5 ou 18 imagens por $1.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Etapa 4: escolha Zcash

Selecione **Digital currencies** e depois **Zcash** na lista.

Você verá um QR code, um endereço de pagamento e um **valor mínimo de transferência** em ZEC para o valor escolhido. Esse valor é calculado no momento em que a página carrega.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Etapa 5: envie da sua carteira

Copie o endereço para sua carteira, informe o valor e envie. A taxa da rede foi de **0.00015 ZEC** nos testes (3 ações lógicas, cada uma com a taxa antiga de 5.000 zatoshis). Uma carteira que segue [ZIP 2009](https://zips.z.cash/zip-2009), em vigor desde o bloco 3.590.000, cobra 0.00003 ZEC pelo mesmo pagamento.

> **Envie um pouco acima do valor mínimo.** A cotação é calculada quando a página carrega, e ZEC pode variar antes da confirmação da sua transação. Nos testes, enviar exatamente o mínimo resultou em **$0.99**, em vez de $1.00. Enviar um pouco a mais resultou em $1.17 para o mesmo valor nominal de $1, porque NanoGPT credita o valor que você realmente envia.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Etapa 6: aguarde cerca de 30 segundos

Sua carteira mostrará a transação como pendente e, depois, em confirmação. NanoGPT credita o saldo na **primeira confirmação**, então você não precisa esperar pelas três.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

O saldo aparecerá, e você poderá usá-lo imediatamente.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Opção 2: serviços que não aceitam ZEC

A maioria dos serviços de IA não aceita ZEC. **Venice.ai** e **OpenRouter** aceitam USDC, e OpenRouter permite escolher em qual chain o pagamento será liquidado.

Para esses serviços, use **CrossPay** em [Zodl](/zcash-organizations/zodl). Você gasta ZEC blindado, e o destinatário recebe o ativo solicitado, encaminhado por NEAR Intents, sem uma corretora centralizada e sem KYC.

1. Obtenha o endereço de pagamento do serviço, além do ativo e da chain esperados. Por exemplo, USDC na Base
2. Abra Zodl e escolha **CrossPay**
3. Informe esse endereço, selecione o ativo solicitado pelo serviço e informe o valor
4. Envie do seu saldo blindado

Sua ZEC sai do pool blindado. O serviço vê um pagamento comum em USDC chegando e nunca descobre que ele começou como ZEC.

> A etapa da conversão fica visível na chain de destino, então o próprio pagamento em USDC é tão público quanto qualquer outro pagamento em USDC. O que permanece privado é o lado de Zcash e a conexão entre as duas etapas.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> O que é revelado em cada etapa

Esta é a parte que a maioria dos guias não aborda.

| O que acontece | O que o serviço descobre | O que aparece na chain |
|---|---|---|
| Navegação e envio de prompts | Nada. Sem conta nem e-mail | Nada |
| Um endereço de depósito é gerado | Nada | Nada |
| Você paga **com Sapling** | O endereço de depósito que você usou | Nada. De pool blindado para pool blindado |
| Você paga **com Ironwood** | O mesmo | **O valor e a altura do bloco** |
| Você paga **a partir de um endereço transparente** | O mesmo | O valor e seu endereço t |
| Qualquer uma das opções acima | Seu IP, a menos que você use Tor ou uma VPN | Não se aplica |

### Por que o pool importa

O endereço de depósito de NanoGPT é um endereço unificado. A decodificação de um endereço gerado em agosto de 2026 mostra exatamente dois destinatários: **Sapling** e **Orchard**.

Desde a ativação da atualização [Ironwood](/zcash-tech/ironwood) em 28 de julho de 2026, Orchard permite apenas gastos, e nenhum valor novo pode entrar nele. Isso deixa **Sapling como o único destinatário em que um pagamento pode realmente cair**.

Então, se seu ZEC já está em Sapling, o pagamento vai de Sapling para Sapling, e nada sobre ele é público. Mas, se você já migrou para Ironwood, o pagamento transfere valor entre pools, e [the turnstile](/zcash-tech/the-turnstile) publica o valor e a altura do bloco, embora o remetente e o destinatário continuem ocultos.

As telas são iguais nos dois casos. Manter um pequeno saldo Sapling para pagamentos é a solução mais simples.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Erros comuns a evitar

- Depositar antes de salvar um token de acesso e depois limpar os cookies
- Enviar exatamente o valor mínimo de transferência e receber um centavo a menos
- Tentar sacar diretamente de uma corretora para um endereço `u1...`
- Presumir que o pagamento é privado sem verificar de qual pool você está gastando
- Pagar por uma conexão comum quando o objetivo era não ser identificado

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Conteúdos relacionados

- [Ironwood](/zcash-tech/ironwood) - por que o pool em que seus fundos ficam mudou
- [A catraca](/zcash-tech/the-turnstile) - o que se torna público quando o valor passa entre pools
- [Carteiras](/using-zcash/wallets) - quais carteiras são mantidas
- [ZODL](/zcash-organizations/zodl) - a carteira por trás de CrossPay

<br/>

## Próxima etapa

- [Envie dinheiro sem vincular sua identidade](/zcash-use-cases/send-money-without-linking-identity)

<br/>
