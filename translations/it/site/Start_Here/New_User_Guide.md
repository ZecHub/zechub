<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/New_User_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Guida per i nuovi utenti


È la prima volta che usi Zcash? Questa guida ti accompagna da zero fino al tuo primo pagamento privato. È pensata per chi non ha mai posseduto ZEC, e ogni passaggio rimanda a una pagina più approfondita per quando vorrai saperne di più.

## Il percorso in breve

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

Non è necessario acquistare un intero ZEC. ZEC è divisibile, quindi puoi iniziare con una frazione.

## 1. Acquistare ZEC

Per usare la rete Zcash, ti serve la sua valuta, ZEC. Scegli un exchange dall'[elenco degli exchange](/using-zcash/custodial-exchanges) oppure consulta [Acquistare ZEC](/using-zcash/buying-zec) per i servizi di swap e altri modi per ottenerla.

I paesi supportati, le commissioni e le opzioni di prelievo variano a seconda del servizio e cambiano nel tempo, quindi controlla il sito del servizio prima di acquistare. Inizia con una piccola somma.

## 2. Configurare un wallet

Un exchange custodisce le tue monete per te. Un wallet che controlli tu le custodisce personalmente: per questo si dice «not your keys, not your coins». Questo [articolo di Ledger](https://www.ledger.com/academy/not-your-keys-not-your-coins-why-it-matters) spiega il concetto.

Scegli un **wallet schermato**, perché i wallet schermati ti offrono la privacy che contraddistingue ZEC. La pagina [Portafogli](/using-zcash/wallets) li confronta tutti per dispositivo, funzionalità e stato. Ecco alcune buone opzioni da cui iniziare:

![mobile](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

Questo video illustra i wallet schermati:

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

### Eseguire il backup della frase seed

Quando il wallet ti chiede di eseguire il backup della **frase seed**, trascrivila su carta e conservala offline.

- Chiunque abbia la frase può impossessarsi dei tuoi fondi e nessuno può recuperarla per te.
- Non condividerla mai e non salvarla mai come screenshot o in una nota sul cloud.
- Prima di versare denaro nel wallet, verifica che la frase che hai trascritto sia corretta.

## 3. Prelevare ZEC sul tuo wallet

Apri il wallet, copia il suo indirizzo di ricezione e incollalo nel modulo di prelievo dell'exchange. Prima di confermare, controlla i primi e gli ultimi caratteri dell'indirizzo.

L'indirizzo che usi determina quanto è privato il prelievo:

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

Inizia con un piccolo prelievo, attendi che arrivi e poi invia il resto.

Questo video mostra i passaggi. Usa il nome precedente del wallet, Zashi, che ora si chiama ZODL.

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

## 4. Inviare una transazione schermata

Una volta che ZEC è nel tuo wallet, puoi inviare un pagamento schermato. Una transazione schermata nasconde il mittente, il destinatario e l'importo. Inizia con una piccola somma di prova, verifica che sia arrivata e poi inviane di più ingenti. La pagina [Transazioni](/using-zcash/transactions) spiega come funzionano l'invio e la ricezione.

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

## 5. Unirsi alla community

Il [Forum della community di Zcash](https://forum.zcashcommunity.com/) è il luogo in cui la community discute di tutto ciò che riguarda Zcash; c'è anche un [Server Discord](https://discord.gg/zcash). Le conversazioni possono diventare tecniche, ma i nuovi arrivati sono i benvenuti e fare domande va benissimo.

## Errori comuni

- **Lasciare ZEC sull'exchange.** L'exchange custodisce le chiavi. Preleva i fondi sul tuo wallet.
- **Perdere la frase seed.** Senza di essa non è possibile recuperare i fondi. Non condividerla mai e non salvarla come screenshot.
- **Inviare un primo pagamento ingente.** Invia prima una piccola somma e verifica che sia arrivata.
- **Inviare per sbaglio a un indirizzo trasparente.** I pagamenti trasparenti sono pubblici. Quando vuoi mantenere la privacy, usa un indirizzo schermato o unificato.
- **Lasciare fondi su un indirizzo trasparente.** Schermali appena arrivano.

## Cosa imparare dopo

- [Nozioni di base su Zcash](/start-here/what-is-zec-and-zcash): cosa sono ZEC e Zcash, prima di iniziare
- [Pool schermati](/using-zcash/shielded-pools): perché le transazioni schermate sono importanti
- [Indirizzi unificati](/zcash-tech/unified-addresses): un unico indirizzo per più tipi di destinatario
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys): condividere la cronologia delle transazioni senza rinunciare al controllo dei fondi

## Pagine correlate

- [Acquistare ZEC](/using-zcash/buying-zec): modi per ottenere ZEC
- [Portafogli](/using-zcash/wallets): confrontare tutti i wallet Zcash per funzionalità e piattaforma
- [Transazioni](/using-zcash/transactions): come inviare e ricevere ZEC in privato