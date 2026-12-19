<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# Zcash Monetary Policy

## Quali sono le economie di Zcash?

Zcash ha un'offerta massima fissa di 21 milioni di ZEC. Le nuove monete entrano in circolazione solo come ricompense di blocco, e la ricompensa si dimezza a intervalli fissi finché l'offerta non si esaurisce. L'inflazione diminuisce a ogni halving, allo stesso modo di Bitcoin. Gli halving avvengono circa ogni quattro anni: quelli finora avvenuti sono stati nel 2020 e nel 2024, e il prossimo è previsto nel 2028.

Un [blocco](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) è un gruppo di transazioni aggiunto alla chain da un miner, che riceve come pagamento la ricompensa di blocco più una quota delle commissioni di transazione.

## Cosa è cambiato con NU7

| | Prima di NU7 | Da NU7 |
|--|--|--|
| Tempo tra i blocchi | 75 secondi | 25 secondi |
| Blocchi al giorno | 1.152 | 3.456 |
| Ricompensa per blocco | 1,5625 ZEC | 0,52083333 ZEC |
| Nuovi ZEC al giorno | circa 1.800 | circa 1.800 |
| Commissioni di transazione | Tutte pagate al miner | 40% al miner, 60% rimosse dalla circolazione |

I blocchi arrivano tre volte più spesso, quindi ognuno paga un terzo della vecchia ricompensa. Gli halving continuano a avvenire circa ogni quattro anni di tempo reale, perché il numero di blocchi tra un halving e l'altro è stato triplicato, arrivando a 5.040.000 ([ZIP 218](https://zips.z.cash/zip-0218)). L'arrotondamento per difetto rende il totale leggermente più piccolo di prima: il limite effettivo risulta circa 0,68 ZEC sotto i 21 milioni.

### Commissioni e Network Sustainability Mechanism

[ZIP 235](https://zips.z.cash/zip-0235) rimuove dal 60% delle commissioni in ogni blocco dalla circolazione. Il Network Sustainability Mechanism ([ZIP 237](https://zips.z.cash/zip-0237)) mantiene un saldo continuo del valore rimosso e ne aggiunge una piccola frazione a ogni ricompensa di blocco una volta che la reemissione è iniziata. Quell'inizio è fissato molto in avanti, al blocco 8.939.664, quindi oggi non incide sull'emissione. L'obiettivo è mantenere l'emissione di lungo periodo legata al programma degli halving invece di lasciare che le commissioni rimosse spariscano.

## Dove va la ricompensa di blocco

| Quota | Destinatario |
|--|--|
| 80% | Miner |
| 8% | Zcash Community Grants (ZCG) |
| 12% | Fondo controllato dai detentori di monete |

I due flussi di finanziamento durano fino al terzo halving ([ZIP 214](https://zips.z.cash/zip-0214), [ZIP 1016](https://zips.z.cash/zip-1016)). Prima di novembre 2024 il fondo di sviluppo originale prendeva il 20% ai sensi di [ZIP 1014](https://zips.z.cash/zip-1014), ripartito tra tre organizzazioni. Vedi [Zcash Development Fund](/start-here/development-fund) per come viene utilizzato il fondo.

## Risorse

[ZIP 259: Network Upgrade 7](https://zips.z.cash/zip-0259)

[ZIP 218: spaziatura obiettivo dei blocchi di 25 secondi](https://zips.z.cash/zip-0218)

[ZIP 237: Network Sustainability Mechanism](https://zips.z.cash/zip-0237)

[Quali sono le economie di Zcash?](https://z.cash/support/faq/)
