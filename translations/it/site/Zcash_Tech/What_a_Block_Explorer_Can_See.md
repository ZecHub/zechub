<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Cosa può vedere un esploratore di blocchi su Zcash

> Un esploratore di blocchi mostra la parte pubblica della chain. Su Zcash si tratta dell’attività trasparente e dei confini dei pool schermati, non di ciò che accade al loro interno.

## In breve

- Su Bitcoin, un esploratore di blocchi mostra tutto: mittente, destinatario e importo.
- Su Zcash, questo vale solo per l’attività trasparente.
- Un esploratore può vedere il valore entrare e uscire da un pool schermato, ma non ciò che accade al suo interno.
- Le transazioni completamente schermate non rivelano mittente, destinatario né importo.
- Qualsiasi dato pubblico sulla «quota schermata» è un limite inferiore, perché l’attività completamente privata è invisibile dall’esterno.

## Tipi di indirizzo

Zcash ha indirizzi trasparenti e schermati, e la maggior parte dei wallet ora fornisce un unico indirizzo che li comprende entrambi.

- **Gli indirizzi trasparenti** iniziano con `t` e funzionano come gli indirizzi Bitcoin. I saldi e i pagamenti sono pubblici.
- **Gli indirizzi unificati** iniziano con `u1` ([ZIP 316](https://zips.z.cash/zip-0316)). Un indirizzo unificato può contenere diversi destinatari, compresi quelli schermati, e il wallet sceglie quello più adatto. Una revisione in bozza di ZIP 316 cambierebbe i prefissi, quindi consulta ZIP se fai affidamento su di essi.
- **Gli indirizzi schermati più vecchi** iniziano con `zs` (Sapling) o `zc` (Sprout). La rete può confermare che un pagamento schermato è valido senza rivelare il mittente, il destinatario o l’importo.

## Cosa vede un esploratore, per tipo di transazione

| Transazione | Mittente | Destinatario | Importo |
|---|---|---|---|
| Da trasparente a trasparente | Visibile | Visibile | Visibile |
| Da trasparente a schermato (schermatura) | Visibile | Nascosto | Visibile |
| Da schermato a trasparente (rimozione della schermatura) | Nascosto | Visibile | Visibile |
| Da schermato a schermato | Nascosto | Nascosto | Nascosto |
| Tra due pool schermati | Nascosto | Nascosto | Visibile |

In ogni riga, gli altri dettagli restano pubblici: quando la transazione è stata inclusa in un blocco, la sua dimensione, la commissione e il numero di input, output o azioni schermate.

Anche il totale di ZEC detenuto in ciascun pool schermato è pubblico, così la rete può dimostrare che non sono state create monete dal nulla.

## Più pool, un unico confine

Zcash ha quattro pool schermati: Sprout, Sapling, Orchard e Ironwood. Ironwood si è attivato il 28 luglio 2026 e da allora Orchard è utilizzabile solo per le spese, quindi i nuovi fondi schermati confluiscono in Ironwood. Orchard non riceve più pagamenti e i fondi esistenti vi restano finché non li sposti, senza alcuna scadenza. Vedi [Ironwood](/zcash-tech/ironwood).

Spostare valore da un pool a un altro attraversa un varco, e l’importo che lo attraversa è pubblico. Il mittente, il destinatario e gli indirizzi restano nascosti. Ecco perché un esploratore può mostrare fondi che escono da Orchard e arrivano a Ironwood durante una migrazione. Vedi [Il tornello](/zcash-tech/the-turnstile).

## Cosa non può vedere un esploratore

- Il mittente, il destinatario e l’importo di una transazione completamente schermata.
- Il saldo di un singolo indirizzo schermato.
- Ciò che accade ai fondi una volta che si trovano all’interno di un pool.

Se interroghi i dati grezzi, i campi relativi al mittente e al destinatario schermati risultano vuoti. L’esploratore non li nasconde per scelta: non sono mai stati presenti sulla chain in forma leggibile. I dati sono cifrati e solo chi dispone della [chiave di visualizzazione](/zcash-tech/viewing-keys) corretta può leggerli.

C’è un’eccezione da conoscere. I miner possono ricevere la ricompensa di blocco a un indirizzo schermato, ma quegli output coinbase sono pubblici ([ZIP 213](https://zips.z.cash/zip-0213)): usano una chiave fissa che rivela l’indirizzo e l’importo. Un indirizzo schermato non rende privata una ricompensa di mining.

## Perché è importante

**La tua privacy deriva dalla crittografia, non dalla fiducia in un’azienda.** Un fornitore di dati non può guardare dentro una transazione schermata, anche se lo volesse.

**I dati pubblici sulla quota schermata sottostimano la privacy.** I ricercatori possono misurare solo ciò che attraversa il confine pubblico, quindi non possono conteggiare dall’esterno l’attività completamente schermata.

**Un pool schermato più grande protegge tutti.** Più persone usano indirizzi schermati, più grande è la folla in cui si confonde ogni singolo pagamento privato.

## Mettilo in pratica

- Usa un wallet che imposta come predefiniti gli indirizzi schermati, come [ZODL](https://zodl.com) o [Zingo!](https://www.zingolabs.org/). Consulta [Portafogli](/using-zcash/wallets) per sapere quali sono attualmente supportati.
- Quando ricevi ZEC a un indirizzo trasparente, spostalo a un indirizzo schermato prima di spenderlo.
- Paga a indirizzi schermati quando puoi. Ogni pagamento trasparente è completamente pubblico, mentre uno schermato non lo è.
- Ricorda che la schermatura e la rimozione della schermatura mostrano l’importo.

## Domande frequenti

<FaqItem q="Can a block explorer see my balance?">

Solo per gli indirizzi trasparenti. Per i fondi schermati, un esploratore vede i totali dei pool, non il saldo di un singolo indirizzo.

</FaqItem>

<FaqItem q="If I shield ZEC, can anyone tell I did?">

Sì. Il lato trasparente di una transazione di schermatura e il relativo importo sono pubblici. Ciò che accade in seguito all’interno del pool non lo è.

</FaqItem>

<FaqItem q="Can someone read my shielded transactions with my address?">

No. Un indirizzo permette solo ad altre persone di inviarti fondi. Per consultare la tua cronologia serve una chiave di visualizzazione, che puoi scegliere se condividere o meno.

</FaqItem>

<FaqItem q="Why do shielded stats look small?">

Gli esploratori possono conteggiare solo ciò che attraversa il confine pubblico, quindi sottostimano l’attività completamente schermata.

</FaqItem>

## Risorse

- [Zcash: raccomandazioni sulla privacy e sulla sicurezza](https://z.cash/support/security/privacy-security-recommendations/)
- [Un ecosistema schermato (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Come funziona la tecnologia di Zcash](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## Pagine correlate

- [Nozioni di base su Zcash](/start-here/what-is-zec-and-zcash)
- [Pool schermati](/using-zcash/shielded-pools)
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys)
- [Il tornello](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)