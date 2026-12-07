# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="ícone de desenvolvedor"/> Pague por serviços de IA com privacidade usando ZEC protegido

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Iniciante - 10 min
</span>


NanoGPT aceita ZEC protegidos diretamente, sem conta nem e-mail, e CrossPay permite pagar por serviços que não aceitam ZEC de forma alguma. Este guia aborda as duas opções e o que cada uma revela na blockchain.

Pagar por IA com cartão vincula cada prompt que você escreve à sua identidade legal, e o processador de pagamentos também vê isso. Pagar com ZEC protegido evita esse vínculo. Esta opção é para quem não quer uma assinatura de IA vinculada ao próprio nome, desenvolvedores que pagam por inferência sem um cartão corporativo e pessoas em países onde pagamentos com cartão para serviços de IA não funcionam.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de cadeado"/> Por que Zcash?

Um pagamento protegido oculta o remetente, o destinatário e o valor. O serviço recebe o pagamento, e ninguém que monitore a blockchain descobre quem pagou ou quanto.

Isso só vale se você pagar **com** fundos protegidos. Esta página explica especificamente quando isso vale e quando não vale.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de caixa de ferramentas"/> O que você precisa

- ZEC em um saldo **protegido**
- Uma carteira que possa enviar para um endereço unificado. Este passo a passo usa a **Carteira Noir**, uma extensão de navegador, para que todo o processo ocorra em uma única janela. Zkool e Zodl funcionam da mesma forma
- Cerca de $1 para acompanhar

> **Vindo de uma corretora?** A maioria das corretoras, incluindo Binance, só permite sacar ZEC para endereços **transparentes**, e não aceita um endereço `u1...` como destino. Primeiro, saque para seu próprio endereço transparente, proteja os fundos na sua carteira e depois pague usando o saldo protegido.

<br/>
## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de etapa"/> Rota 1: Pague NanoGPT diretamente

[NanoGPT](https://nano-gpt.com/) oferece mais de 200 modelos, incluindo GPT, Claude, Gemini e modelos de imagem, e aceita ZEC nativamente.

### Etapa 1: Abra o site. Não é preciso se cadastrar

Acesse nano-gpt.com e comece a usar. Todas as sessões são anônimas por padrão, e o próprio app informa isso: *"Você já está usando NanoGPT de forma privada."* Não é preciso criar uma conta nem fornecer um e-mail.

### Etapa 2: Salve um token de acesso antes

Antes de adicionar dinheiro, abra **Configurações** e crie um token de acesso; depois, guarde-o em um lugar seguro.

> **Esta etapa protege seu dinheiro.** Um saldo anônimo fica armazenado nos dados locais do seu navegador. Se você limpar os cookies sem ter salvo um token, o saldo desaparecerá, e não haverá uma conta para recuperá-lo. Faça isso antes de depositar, não depois.

### Etapa 3: Adicione saldo

Abra **Saldo**, escolha **Personalizado** e informe um valor. O mínimo é **$0.10** e o máximo é $5,000. NanoGPT informa o que você pode comprar: cerca de 12 prompts do GPT 5.5 ou 18 imagens por $1.

![Tela de adição de saldo do NanoGPT mostrando o valor personalizado e o mínimo de dez centavos](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Etapa 4: Escolha Zcash

Selecione **Moedas digitais** e, em seguida, **Zcash** na grade.

Você receberá um código QR, um endereço de pagamento e um **valor mínimo de transferência** em ZEC correspondente ao valor escolhido. Esse valor é calculado no momento em que a página é carregada.

![Tela de depósito de Zcash do NanoGPT com o código QR, endereço unificado e valor mínimo de transferência](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Etapa 5: Envie da sua carteira

Copie o endereço para sua carteira, informe o valor e envie. A taxa de rede é de cerca de **0.00015 ZEC**.

> **Envie um pouco mais que o valor mínimo.** A cotação é calculada quando a página é carregada, e ZEC pode variar antes da confirmação da transação. Nos testes, enviar exatamente o valor mínimo resultou em **$0.99**, em vez de $1.00. Enviar um pouco a mais resultou em $1.17 para o mesmo valor nominal de $1, porque NanoGPT credita o valor que você realmente envia.

![Tela de envio da carteira Noir com o endereço do NanoGPT colado e a taxa de rede exibida](/content-images/noir-send-6380a5f4ef.webp)

### Etapa 6: Aguarde cerca de 30 segundos

Sua carteira mostrará a transação como pendente e, em seguida, como confirmada. NanoGPT credita o saldo na **primeira confirmação**, então você não precisa esperar pelas três.

![Confirmação da carteira mostrando o valor enviado e o hash da transação](/content-images/noir-sent-2d476e94b9.webp)

O saldo aparecerá e você poderá usá-lo imediatamente.

![Página de saldo do NanoGPT mostrando o valor creditado e o histórico de depósitos](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>
## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de envio"/> Rota 2: Serviços que não aceitam ZEC

A maioria dos serviços de IA não aceita ZEC. **Venice.ai** e **OpenRouter** aceitam USDC, e OpenRouter permite escolher em qual blockchain o pagamento do checkout será liquidado.

Para esses serviços, use **CrossPay** em [Zodl](/zcash-organizations/zodl). Você gasta ZEC protegido, e o destinatário recebe o pagamento no ativo solicitado, encaminhado por NEAR Intents sem uma exchange centralizada e sem KYC.

1. Obtenha o endereço de pagamento do serviço e o ativo e a blockchain esperados por ele, por exemplo USDC em Base
2. Abra Zodl e escolha **CrossPay**
3. Insira esse endereço, escolha o ativo solicitado pelo serviço e informe o valor
4. Envie do seu saldo protegido

Seu ZEC sai do pool protegido. O serviço vê um pagamento comum em USDC chegando e nunca fica sabendo que ele começou como ZEC.

> A etapa de swap fica visível na blockchain de destino, então o próprio pagamento em USDC é tão público quanto qualquer outro pagamento em USDC. O que permanece privado é o lado Zcash e a ligação entre os dois.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de aviso"/> O que é revelado em cada etapa

Esta é a parte que a maioria dos guias deixa de fora.

| O que acontece | O que o serviço fica sabendo | O que vai para a blockchain |
|---|---|---|
| Navegação e envio de prompts | Nada. Sem conta, sem e-mail | Nada |
| Um endereço de depósito é emitido | Nada | Nada |
| Você paga **a partir de Sapling** | O endereço de depósito que você usou | Nada. De protegido para protegido |
| Você paga **a partir de Ironwood** | O mesmo | **O valor e a altura do bloco** |
| Você paga **a partir de um endereço transparente** | O mesmo | O valor e seu endereço t |
| Qualquer uma das opções acima | Seu IP, a menos que use Tor ou uma VPN | Não aplicável |

### Por que o pool importa

O endereço de depósito de NanoGPT é um endereço unificado. A decodificação de um emitido em agosto de 2026 mostra exatamente dois receptores: **Sapling** e **Orchard**.

Desde que a atualização [Ironwood](/zcash-tech/ironwood) foi ativada em 28 July 2026, Orchard serve apenas para gastos e nenhum novo valor pode entrar nele. Isso deixa **Sapling como o único receptor em que um pagamento pode realmente cair**.

Portanto, se seu ZEC já está em Sapling, o pagamento é Sapling para Sapling e nada a seu respeito é público. Mas, se você migrou para Ironwood, o pagamento transfere valor entre pools, e [a catraca](/zcash-tech/the-turnstile) publica o valor e a altura, embora o remetente e o destinatário continuem ocultos.

As telas parecem idênticas nos dois casos. Manter um pequeno saldo de Sapling para pagamentos é a solução mais simples.

<br/>
## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de cancelamento"/> Erros comuns a evitar

- Depositar antes de salvar um token de início de sessão e, em seguida, limpar os cookies
- Enviar exatamente o valor mínimo de transferência e ficar faltando um centavo
- Tentar sacar diretamente de uma corretora para um endereço `u1...`
- Presumir que o pagamento é privado sem verificar de qual pool você gastou
- Pagar por uma conexão comum quando o objetivo era justamente não ser identificado

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="ícone de elos de corrente"/> Relacionados

- [Pau-ferro](/zcash-tech/ironwood) - por que o pool em que seus fundos ficam mudou
- [A Catraca](/zcash-tech/the-turnstile) - o que se torna público quando o valor atravessa pools
- [Carteiras](/using-zcash/wallets) - quais carteiras são mantidas
- [ZODL](/zcash-organizations/zodl) - a carteira por trás de CrossPay

<br/>

## Próxima etapa

- [Enviar dinheiro sem vincular a identidade](/zcash-use-cases/send-money-without-linking-identity)

<br/>