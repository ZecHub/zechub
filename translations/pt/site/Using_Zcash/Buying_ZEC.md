<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Buying_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Como obter Zcash


## Em resumo

- Você pode obter ZEC em uma **exchange** (custodial), por meio de um **serviço de swap** (não custodial) ou por **mineração**.
- Confira para onde uma exchange envia seu saque: algumas enviam para endereços shielded, muitas apenas para endereços **transparentes**.
- Se você receber ZEC em um endereço transparente, **blinde-o** dentro da sua carteira assim que chegar.
- Você não precisa de um ZEC inteiro. ZEC é divisível, então você pode comprar uma fração.
- Comece com uma pequena quantia e confirme que ela chegou antes de transferir mais.

## Formas de obter ZEC

<div className="hidden md:block">

| Way | What it is | Where to look |
| --- | --- | --- |
| Custodial exchange | You make an account, buy ZEC and withdraw it. The exchange holds your coins until you do | 0 |
| Non-custodial swap | You swap another coin for ZEC without making an account, and the ZEC goes to your own wallet | 1 |
| Centralized swap service | A service that converts one coin to another for a fee | 2 |
| Mining | Earn ZEC by running mining hardware. This is usually out of reach for most people | 3 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Custodial exchange**

You make an account, buy ZEC and withdraw it. The exchange holds your coins until you do.

4

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Non-custodial swap**

You swap another coin for ZEC without making an account, and the ZEC goes to your own wallet.

5

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Centralized swap service**

A service that converts one coin to another for a fee.

6

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Mining**

Earn ZEC by running mining hardware. This is usually out of reach for most people.

7

</div>

</div>

As moedas aceitas, os países, as taxas e as opções de saque variam de acordo com o serviço e mudam com o tempo. Confira o próprio site do serviço antes de comprar.

## Serviços de swap e exchanges descentralizadas

Esses serviços permitem trocar outra moeda por ZEC sem criar uma conta. Muitos deles enviam os fundos para um endereço transparente, então planeje blindar ZEC depois que chegar. Consulte [Exchanges sem custódia](/using-zcash/non-custodial-exchanges) para saber mais.

![DEX](/content-images/bfe2e9cf-2def-4593-b790-152e14b23da3-f94f97c7e6.webp)

## Escolha uma carteira

Você precisa de um endereço para receber antes de poder sacar. Estas carteiras são um bom ponto de partida. A página [Carteiras](/using-zcash/wallets) compara todas elas.

![móvel](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

## Antes de comprar

1. **Confira a carteira que você escolheu.** Prefira uma que liste Sapling ou Ironwood em Pools.
2. **Copie um endereço shielded se o serviço aceitar.** Um endereço shielded ou unificado mantém o saque privado.
3. **Caso contrário, use um endereço transparente** e blinde os fundos depois. Um endereço transparente é público, então o depósito fica visível na blockchain até você blindá-lo.

## Depois de receber ZEC

- Abra sua carteira e procure por **Blindar fundos** ou uma opção equivalente.
- Aguarde a confirmação da transação de blindagem. A blindagem fica visível na blockchain, mas o que acontece depois dentro do pool shielded não fica.
- Envie um pequeno pagamento shielded para testar e, em seguida, transfira quantias maiores.

Estes vídeos mostram as etapas. O primeiro usa o antigo nome da carteira, Zashi, agora ZODL.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zodl: Buy Zcash & Shield Instantly"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="Reviewing all Zcash Shielded Wallets"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Erros comuns

- **Sacar para um endereço transparente quando há um shielded disponível.** Use o endereço shielded ou unificado quando o serviço aceitar.
- **Deixar ZEC em um endereço transparente.** Blinde-o assim que chegar.
- **Deixar ZEC na exchange.** A exchange detém as chaves. Saque para sua própria carteira.
- **Comprar uma quantia grande logo de início.** Comece com pouco e confirme que o processo funciona.
- **Confiar em uma lista em uma página wiki.** Os serviços mudam. Confirme no próprio site do serviço se ele aceita seu país, sua moeda e seu tipo de saque.

## Páginas relacionadas

- [Carteiras](/using-zcash/wallets): escolha uma carteira antes de sacar
- [Corretoras custodiais](/using-zcash/custodial-exchanges): exchanges que listam ZEC
- [Exchanges não custodiais](/using-zcash/non-custodial-exchanges): faça swap sem uma conta
- [Pools protegidos](/using-zcash/shielded-pools): por que saques shielded são importantes
- [Guia para Novos Usuários](/start-here/new-user-guide): a lista completa de verificação para começar