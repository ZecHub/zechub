<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/New_User_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Guia para novos usuários


É novo em Zcash? Este guia leva você do zero ao seu primeiro pagamento privado. Ele foi escrito para quem nunca teve ZEC antes, e cada etapa inclui um link para uma página mais detalhada, caso queira saber mais.

## O caminho em resumo

<div className="hidden md:block">

| Step | What you do | Why it matters |
| --- | --- | --- |
| 1. Buy ZEC | Get ZEC from an exchange or swap service | You need the coin to use the network |
| 2. Set up a wallet | Install a shielded wallet and back up its seed phrase | You hold the keys, not the exchange |
| 3. Withdraw | Send your ZEC from the exchange to your wallet | Your coins are now under your control |
| 4. Send a payment | Make a small shielded transaction | You confirm that everything works |
| 5. Join the community | Ask questions on the forum or Discord | You get help from other users |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**1. Buy ZEC**

Get ZEC from an exchange or swap service

*Why it matters:* You need the coin to use the network

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**2. Set up a wallet**

Install a shielded wallet and back up its seed phrase

*Why it matters:* You hold the keys, not the exchange

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**3. Withdraw**

Send your ZEC from the exchange to your wallet

*Why it matters:* Your coins are now under your control

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**4. Send a payment**

Make a small shielded transaction

*Why it matters:* You confirm that everything works

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**5. Join the community**

Ask questions on the forum or Discord

*Why it matters:* You get help from other users

</div>

</div>

Você não precisa comprar um ZEC inteiro. ZEC é divisível, então você pode começar com uma fração.

## 1. Comprar ZEC

Para usar a rede Zcash, você precisa da moeda dela, ZEC. Escolha uma exchange na [lista de corretoras](/using-zcash/custodial-exchanges) ou consulte [Comprar ZEC](/using-zcash/buying-zec) para ver serviços de troca e outras formas de obtê-la.

Os países atendidos, as taxas e as opções de saque variam de um serviço para outro e mudam com o tempo, então consulte o site do próprio serviço antes de comprar. Comece com uma pequena quantia.

## 2. Configurar uma carteira

Uma exchange guarda suas moedas para você. Uma carteira que você controla guarda as moedas por conta própria; é por isso que as pessoas dizem: “not your keys, not your coins”. Este [artigo da Ledger](https://www.ledger.com/academy/not-your-keys-not-your-coins-why-it-matters) explica essa ideia.

Escolha uma **carteira protegida**, pois as carteiras protegidas oferecem a privacidade que diferencia ZEC. A página [Carteiras](/using-zcash/wallets) compara todas elas por dispositivo, recursos e status. Estas são boas opções para começar:

![móvel](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

Este vídeo apresenta as carteiras protegidas:

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="Zcash Shielded Wallets Explained"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

### Faça backup da sua frase-semente

Quando a carteira pedir para você fazer backup da **frase-semente**, anote-a em papel e mantenha-a offline.

- Qualquer pessoa que tenha a frase pode ficar com seus fundos, e ninguém poderá recuperá-los para você.
- Nunca a compartilhe e nunca a armazene como captura de tela ou em uma nota na nuvem.
- Confira se a frase anotada está correta antes de colocar dinheiro na carteira.

## 3. Sacar ZEC para sua carteira

Abra sua carteira, copie o endereço de recebimento e cole-o no formulário de saque da exchange. Confira os primeiros e os últimos caracteres do endereço antes de confirmar.

O endereço que você usar determina o nível de privacidade do saque:

<div className="hidden md:block">

| Address | What it is | What to do |
| --- | --- | --- |
| Shielded or unified | Hides the receiver and the amount on-chain | Use it whenever the exchange accepts it |
| Transparent | Public, like a Bitcoin address | Use it only if the exchange requires it, then shield the funds from inside your wallet after they arrive |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded or unified**

Hides the receiver and the amount on-chain

*What to do:* Use it whenever the exchange accepts it

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Transparent**

Public, like a Bitcoin address

*What to do:* Use it only if the exchange requires it, then shield the funds from inside your wallet after they arrive

</div>

</div>

Comece com um pequeno saque, espere o valor chegar e depois envie o restante.

Este vídeo mostra as etapas. Ele usa o nome anterior da carteira, Zashi, que agora se chama ZODL.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zashi: Buy Zcash & Shield Instantly"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 4. Enviar uma transação protegida

Assim que ZEC estiver na sua carteira, você poderá enviar um pagamento protegido. Uma transação protegida oculta o remetente, o destinatário e o valor. Comece com uma pequena quantia de teste, confirme que ela chegou e depois envie quantias maiores. A página [Transações](/using-zcash/transactions) explica como enviar e receber.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/tEfQaYPV0UE"
    title="Useful Tips when using Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 5. Participe da comunidade

O [Fórum da Comunidade Zcash](https://forum.zcashcommunity.com/) é onde a comunidade conversa sobre tudo relacionado a Zcash, e também há um [Servidor do Discord](https://discord.gg/zcash). As conversas podem ser técnicas, mas pessoas novas são bem-vindas e podem fazer perguntas.

## Erros comuns

- **Deixar ZEC na exchange.** A exchange controla as chaves. Saque para sua própria carteira.
- **Perder a frase-semente.** Sem ela, não há como recuperar os fundos. Nunca a compartilhe nem a armazene como captura de tela.
- **Enviar um primeiro pagamento de valor alto.** Envie primeiro uma pequena quantia e confirme que ela chegou.
- **Enviar por engano para um endereço transparente.** Pagamentos transparentes são públicos. Use um endereço protegido ou unificado quando quiser privacidade.
- **Deixar fundos em um endereço transparente.** Proteja-os assim que chegarem.

## O que aprender a seguir

- [Noções básicas sobre Zcash](/start-here/what-is-zec-and-zcash): o que são ZEC e Zcash, antes de começar
- [Pools blindados](/using-zcash/shielded-pools): por que as transações protegidas são importantes
- [Endereços unificados](/zcash-tech/unified-addresses): um endereço para vários tipos de destinatário
- [Chaves de visualização](/zcash-tech/viewing-keys): compartilhar o histórico de transações sem abrir mão do controle dos fundos

## Páginas relacionadas

- [Comprando ZEC](/using-zcash/buying-zec): formas de obter ZEC
- [Carteiras](/using-zcash/wallets): compare todas as carteiras Zcash por recursos e plataforma
- [Transações](/using-zcash/transactions): como enviar e receber ZEC com privacidade