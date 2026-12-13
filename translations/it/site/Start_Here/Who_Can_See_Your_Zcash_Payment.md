<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Chi può vedere il tuo Zcash Payment?

## La prima cosa da capire

Sulla maggior parte delle blockchain non c’è scelta. Tutto ciò che invii è pubblico per sempre, per chiunque voglia guardare.

Zcash ti offre invece una scelta. La scelta si compie due volte: **una quando scegli a quale indirizzo inviare, e una quando decidi chi riceve una chiave per leggere la tua cronologia.**

L’immagine qui sotto illustra entrambe.

![Tipi di chiavi Zcash e cosa può vedere un block explorer per ciascuno dei quattro percorsi di transazione](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## Prima scelta: quale indirizzo

Ogni Zcash payment si sposta tra due indirizzi, e ciascuno può essere trasparente o schermato. Ne risultano quattro percorsi, ognuno dei quali rivela una quantità diversa di informazioni.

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

La commissione è pubblica in ogni caso.

Lo schema è più semplice di quanto sembri: **tutto ciò che entra in contatto con un indirizzo trasparente diventa pubblico.** Un pagamento che rimane interamente nel pool schermato non rivela nulla, a parte la commissione.

Questo è particolarmente importante quando prelevi da un exchange. Molti exchange inviano fondi solo a indirizzi trasparenti, quindi il prelievo è pubblico. Scherma tu i fondi non appena arrivano, prima di spenderli.

Per un approfondimento su ciò che legge esattamente un explorer, vedi [Cosa può vedere un esploratore di blocchi](/zcash-tech/what-a-block-explorer-can-see).

---

## Seconda scelta: chi riceve una chiave

Una privacy che non puoi mai rendere visibile non è utile. A volte devi dimostrare qualcosa a un commercialista, a un revisore o all’ufficio delle imposte. Zcash ti permette di farlo senza chiederti di rinunciare al controllo.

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

L’ordine conta. Condividi la chiave più limitata che svolge il compito, non quella più ampia che ti capita di avere.

---

## Ciò che i principianti non colgono

**Una chiave di visualizzazione non può essere revocata.** Non esiste un pulsante «annulla condivisione». Una volta che qualcuno ne è in possesso, può leggere quell’indirizzo finché esiste. Se devi interrompere l’accesso, sposta i fondi a un nuovo indirizzo.

**Le commissioni sono pubbliche anche in un pagamento completamente schermato.** L’importo è nascosto; la commissione no.

**Ciò che è pubblico è permanente.** Tutto ciò che la blockchain mostra oggi, lo mostrerà anche tra vent’anni. Non puoi decidere di schermare un pagamento *dopo* averlo inviato.

---

## Mettilo in pratica

- Usa un wallet che scherma per impostazione predefinita, come [ZODL](https://zodl.com) o [Zingo!](https://www.zingolabs.org/).
- Scherma i fondi non appena arrivano da un exchange, prima di spenderli.
- Invia pagamenti a indirizzi schermati ogni volta che il destinatario ne supporta uno.
- Prima di condividere una chiave di visualizzazione, chiediti quale sia la chiave più limitata che risponde alla domanda.

---

## Risorse

- [Spiegazione delle chiavi di visualizzazione (Electric Coin Company)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [Divulgazione selettiva e chiavi di visualizzazione (Electric Coin Company)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310: Chiavi di visualizzazione](https://zips.z.cash/zip-0310)
- [Come funziona la tecnologia di Zcash](https://z.cash/technology/)

## Pagine correlate

- [Nozioni di base su Zcash](/start-here/what-is-zec-and-zcash)
- [Guida per i nuovi utenti di Zcash](/start-here/new-user-guide)
- [Cosa può vedere un esploratore di blocchi](/zcash-tech/what-a-block-explorer-can-see)
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys)
- [Transazioni](/using-zcash/transactions)

---

*Se vuoi aggiungere modifiche a questa pagina wiki o suggerirne, visita [Repository GitHub di ZecHub](https://github.com/ZecHub/zechub) e invia una pull request.*