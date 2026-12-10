<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Politica monetaria

## In breve

- L’offerta è limitata a **21 milioni di ZEC**, lo stesso limite di Bitcoin.
- La ricompensa per blocco si dimezza circa ogni quattro anni. I dimezzamenti finora sono avvenuti nel 2020 e nel 2024; il prossimo è previsto nel 2028.
- **Network Upgrade 7 (NU7)** ha modificato il programma al blocco 3,543,405: ora i blocchi vengono prodotti ogni **25 secondi** anziché ogni 75 e ciascuno distribuisce un terzo della ricompensa precedente. La quantità emessa ogni giorno resta pressoché invariata.
- Da NU7, **il 60% delle commissioni di transazione** viene rimosso dalla circolazione anziché essere destinato ai miner. Non viene distrutto definitivamente: il protocollo è progettato per reimmetterlo tramite le ricompense per blocco successive.
- **Il 20% di ogni ricompensa per blocco** finanzia lo sviluppo dell’ecosistema; il restante 80% va ai miner.

---

## Quali sono gli aspetti economici di Zcash?

Zcash ha un’offerta massima fissa di 21 milioni di ZEC. Le nuove monete entrano in circolazione solo tramite le ricompense per blocco, che si dimezzano secondo un programma prestabilito fino all’esaurimento dell’offerta. L’inflazione diminuisce a ogni dimezzamento, come avviene con Bitcoin.

Un [blocco](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) è un insieme di transazioni aggiunto alla blockchain da un miner, che riceve la ricompensa per il blocco più una quota delle commissioni di transazione.

## Che cosa è cambiato con NU7

| | Prima di NU7 | Da NU7 |
|--|--|--|
| Intervallo tra i blocchi | 75 secondi | 25 secondi |
| Blocchi al giorno | 1,152 | 3,456 |
| Ricompensa per blocco | 1.5625 ZEC | 0.52083333 ZEC |
| Nuovi ZEC al giorno | circa 1,800 | circa 1,800 |
| Commissioni di transazione | Interamente pagate al miner | 40% al miner, 60% rimosso dalla circolazione |

I blocchi vengono prodotti tre volte più spesso, quindi ciascuno distribuisce un terzo della vecchia ricompensa. I dimezzamenti continuano ad avvenire circa ogni quattro anni di tempo reale, perché il numero di blocchi tra un dimezzamento e l’altro è stato triplicato, arrivando a 5,040,000 ([ZIP 218](https://zips.z.cash/zip-0218)). L’arrotondamento per difetto rende il totale leggermente inferiore rispetto a prima: il limite effettivo risulta inferiore di circa 0.68 ZEC rispetto a 21 milioni.

### Commissioni e Network Sustainability Mechanism

[ZIP 235](https://zips.z.cash/zip-0235) rimuove dalla circolazione il 60% delle commissioni di ciascun blocco. Il Network Sustainability Mechanism ([ZIP 237](https://zips.z.cash/zip-0237)) tiene un saldo aggiornato del valore rimosso e, una volta avviata la riemissione, ne aggiunge una piccola frazione a ogni ricompensa per blocco. L’avvio è previsto molto più avanti, al blocco 8,939,664, quindi non influisce sull’emissione attuale. L’obiettivo è mantenere l’emissione a lungo termine legata al programma dei dimezzamenti, invece di lasciare che le commissioni rimosse scompaiano.

## A chi va la ricompensa per blocco

| Quota | Destinatario |
|--|--|
| 80% | Miner |
| 8% | Zcash Community Grants (ZCG) |
| 12% | Fondo controllato dai detentori di coin |

I due flussi di finanziamento proseguono fino al terzo dimezzamento ([ZIP 214](https://zips.z.cash/zip-0214), [ZIP 1016](https://zips.z.cash/zip-1016)). Prima di novembre 2024, il fondo originale per lo sviluppo riceveva il 20% in base a [ZIP 1014](https://zips.z.cash/zip-1014), suddiviso tra tre organizzazioni. Per sapere come viene utilizzato il fondo, consulta [Fondo per lo sviluppo di Zcash](/start-here/development-fund).

## Risorse

[ZIP 259: Aggiornamento della rete 7](https://zips.z.cash/zip-0259)

[ZIP 218: intervallo obiettivo di 25 secondi tra i blocchi](https://zips.z.cash/zip-0218)

[ZIP 237: Meccanismo di sostenibilità della rete](https://zips.z.cash/zip-0237)

[Qual è l’economia di Zcash?](https://z.cash/support/faq/)