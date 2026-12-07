<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Quem pode ver seu Zcash Payment?

## A primeira coisa a entender

Na maioria das blockchains, não há escolha a fazer. Tudo o que você envia é público para sempre, para qualquer pessoa que olhar.

Zcash oferece uma escolha. Essa escolha é feita duas vezes: **uma vez quando você escolhe para qual endereço enviar e outra quando decide quem recebe uma chave para ler seu histórico.**

A imagem abaixo mostra as duas escolhas.

![Tipos de chaves do Zcash e o que um explorador de blocos pode ver em cada um dos quatro caminhos de transação](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## Primeira escolha: qual endereço

Cada Zcash payment é transferida entre dois endereços, e cada um pode ser transparente ou protegido. Isso gera quatro caminhos, e cada um revela uma quantidade diferente de informações.

<div className="hidden md:block">

| From | To | Sender | Receiver | Amount |
| --- | --- | --- | --- | --- |
| Transparent | Transparent | Public | Public | Public |
| Transparent | Shielded | Public | Hidden | Public |
| Shielded | Transparent | Hidden | Public | Public |
| Shielded | Shielded | Hidden | Hidden | Hidden |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Transparent to Transparent**

Sender: Public

Receiver: Public

Amount: Public

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Transparent to Shielded**

Sender: Public

Receiver: Hidden

Amount: Public

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded to Transparent**

Sender: Hidden

Receiver: Public

Amount: Public

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded to Shielded**

Sender: Hidden

Receiver: Hidden

Amount: Hidden

</div>

</div>

A taxa é pública em todos os casos.

O padrão é mais simples do que parece: **tudo o que passa por um endereço transparente se torna público.** Um pagamento que permanece o tempo todo dentro do pool protegido não revela nada além da taxa.

Isso é mais importante quando você saca de uma corretora. Muitas corretoras só enviam para endereços transparentes, então o saque é público. Proteja os fundos você mesmo assim que chegarem, antes de gastá-los.

Para saber mais sobre exatamente o que um explorador lê, consulte [O que um explorador de blocos pode ver](/zcash-tech/what-a-block-explorer-can-see).

---

## Segunda escolha: quem recebe uma chave

Uma privacidade que você nunca pode suspender não é útil. Às vezes, você precisa provar algo a um contador, auditor ou repartição fiscal. Zcash resolve isso sem pedir que você abra mão do controle.

<div className="hidden md:block">

| Key | What it can do | Who gets it |
| --- | --- | --- |
| **Spending key** | Sees everything and moves funds. This is the money. | Nobody. It stays with you and is never shared, for any reason. |
| **Full Viewing Key** | Read-only. Shows incoming and outgoing activity and balances, but cannot spend a single zatoshi. | An auditor or accountant. |
| **Incoming Viewing Key** | Narrower still: shows only payments arriving. | An exchange or a merchant that needs to confirm a deposit landed, while the spending key stays on hardware that never touches the internet. |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Spending key**

Sees everything and moves funds. This is the money.

*Who gets it:* Nobody. It stays with you and is never shared, for any reason.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

Read-only. Shows incoming and outgoing activity and balances, but cannot spend a single zatoshi.

*Who gets it:* An auditor or accountant.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

Narrower still: shows only payments arriving.

*Who gets it:* An exchange or a merchant that needs to confirm a deposit landed, while the spending key stays on hardware that never touches the internet.

</div>

</div>

A ordem importa. Forneça a chave mais restrita que resolva o problema, não a mais ampla que você tiver.

---

## O que os iniciantes não percebem

**Uma chave de visualização não pode ser revogada.** Não existe um botão para «desfazer compartilhamento». Depois que alguém a recebe, pode ler aquele endereço enquanto ele existir. Se você precisar cortar o acesso, transfira seus fundos para um novo endereço.

**As taxas são públicas mesmo em um pagamento totalmente protegido.** O valor fica oculto; a taxa, não.

**O que é público é permanente.** Tudo o que a blockchain mostra hoje, ela mostrará daqui a vinte anos. Não é possível decidir proteger um pagamento *depois* de enviá-lo.

---

## Coloque em prática

- Use uma carteira que proteja por padrão, como [ZODL](https://zodl.com) ou [Zingo!](https://www.zingolabs.org/).
- Proteja os fundos assim que chegarem de uma corretora, antes de gastá-los.
- Envie pagamentos para endereços protegidos sempre que o destinatário aceitar um.
- Antes de compartilhar uma chave de visualização, pergunte-se qual é a chave mais restrita que responde à pergunta feita.

---

## Recursos

- [Explicando as chaves de visualização (Electric Coin Company)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [Divulgação seletiva e chaves de visualização (Electric Coin Company)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310: Chaves de visualização](https://zips.z.cash/zip-0310)
- [Como funciona a tecnologia da Zcash](https://z.cash/technology/)

## Páginas relacionadas

- [Noções básicas sobre Zcash](/start-here/what-is-zec-and-zcash)
- [Guia do Zcash para novos usuários](/start-here/new-user-guide)
- [O que um explorador de blocos pode ver](/zcash-tech/what-a-block-explorer-can-see)
- [Chaves de visualização](/zcash-tech/viewing-keys)
- [Transações](/using-zcash/transactions)

---

*Se quiser adicionar sugestões de edição a esta página do wiki, acesse [Repositório do ZecHub no GitHub](https://github.com/ZecHub/zechub) e envie um pull request.*