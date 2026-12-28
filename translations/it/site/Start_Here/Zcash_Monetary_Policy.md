<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zcash Politica monetaria

## In breve

* Zcash ha un'offerta fissa di 21 milioni di ZEC, lo stesso limite di Bitcoin.
* Da quando NU7 è stato attivato il 6 novembre 2026, viene generato un nuovo blocco circa ogni 25 secondi e vengono creati 0.52083333 ZEC.
* Si tratta di circa 1,800 nuovi ZEC al giorno, la stessa quantità giornaliera di prima di NU7.
* Da NU8 (blocco 3,685,000 del 17 dicembre 2026), la ricompensa di ogni blocco è suddivisa così: 80% al miner, 8% al Future Dev and Legal Defense Fund Lockbox e 12% al Deferred Dev Fund Lockbox.
* La ricompensa per blocco si dimezza circa ogni quattro anni. Il prossimo halving è previsto verso la fine di novembre 2028.

## Spiegazione essenziale

### Qual è la politica economica di Zcash?

La base monetaria di Zcash è uguale all'offerta fissa di Bitcoin, pari a 21 milioni di unità monetarie ZEC. In media ogni 25 secondi (75 secondi prima dell'attivazione di NU7, il 6 novembre 2026), viene minato un nuovo [blocco](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.) sulla blockchain di Zcash e entra in circolazione una ricompensa per blocco di 0.52083333 ZEC. Prima di NU7, la ricompensa era di 1.5625 ZEC per blocco; [ZIP 218](https://zips.z.cash/zip-0218) l'ha ridotta a un terzo insieme alla durata del blocco, quindi la quantità di nuovi ZEC al giorno non è cambiata.

Dall'attivazione di NU8, al blocco 3,685,000 del 17 dicembre 2026, i 0.52083333 ZEC vengono suddivisi così: 80% al miner (0.41666668 ZEC, più le commissioni di transazione), 8% al Future Dev and Legal Defense Fund Lockbox (0.04166666 ZEC) e 12% al Deferred Dev Fund Lockbox (0.06249999 ZEC). Il flusso dell'8% destinato a Zcash Community Grants è terminato con NU8 ([ZIP 1018](https://zips.z.cash/zip-1018)). Il lockbox Deferred del 12% resta invariato.

La ricompensa per blocco si dimezza circa ogni quattro anni, finché tutti i 21 milioni di ZEC non saranno in circolazione. L'inflazione di Zcash ricalca quasi esattamente quella di Bitcoin. È importante ricordare che, man mano che vengono create nuove monete, l'inflazione diminuisce e a ogni halving il tasso cala sensibilmente.

## Esempio / analogia

Immagina un distributore di monete davanti a un caveau sigillato. Il caveau contiene in totale 21 milioni di ZEC e nessuno può aggiungervi neanche una moneta.

Ogni 25 secondi, il distributore fa cadere una piccola manciata di nuove monete, pari a 0.52083333 ZEC. Il miner che ha trovato il blocco prende l'80% della manciata. L'8% va nel Future Dev and Legal Defense Fund Lockbox. Il restante 12% va nel Deferred Dev Fund Lockbox.

Circa ogni quattro anni, la manciata si riduce della metà. Questo è l'halving.

NU7 ha reso le manciate tre volte più frequenti e ciascuna tre volte più piccola. Il numero di nuove monete al giorno è rimasto invariato.

## Approfondimento

### Nuovi ZEC al giorno, epoca per epoca

Gli halving riducono la ricompensa per blocco. Anche i blocchi più rapidi (Blossom nel 2019, NU7 nel 2026) riducono la ricompensa per blocco insieme alla durata del blocco, mantenendo invariata la quantità giornaliera.

| Periodo | Durata del blocco | Ricompensa per blocco | Nuovi ZEC al giorno |
|:--|:--|:--|:--|
| Epoca di lancio, dal 2016 al 2019 | 150 secondi | 12.5 ZEC | 7,200 |
| [Blossom](/zcash-tech/blossom), da dicembre 2019 a novembre 2020 | 75 secondi | 6.25 ZEC | 7,200 |
| Primo halving ([Canopy](/zcash-tech/canopy)), da novembre 2020 a novembre 2024 | 75 secondi | 3.125 ZEC | 3,600 |
| Secondo halving ([NU6](/zcash-tech/nu6)), da novembre 2024 a novembre 2026 | 75 secondi | 1.5625 ZEC | 1,800 |
| [NU7](/zcash-tech/nu7), da novembre 2026 alla fine del 2028 | 25 secondi | 0.52083333 ZEC | 1,800 |
| Terzo halving, previsto per la fine di novembre 2028 | 25 secondi | Metà della ricompensa attuale | circa 900 |

Ogni valore giornaliero corrisponde alla ricompensa per blocco moltiplicata per il numero di blocchi al giorno (86,400 secondi divisi per la durata del blocco). La durata effettiva dei blocchi varia leggermente, quindi l'emissione giornaliera reale oscilla un po' intorno a questi valori.

Da NU8, la quota dell'8% non va più a Zcash Community Grants. Si accumula nel Future Dev and Legal Defense Fund Lockbox fino al terzo halving. Il lockbox Deferred del 12% resta invariato.

### Quando avverrà il prossimo halving

NU7 ha reso i blocchi tre volte più frequenti, quindi è cambiato il numero di blocco del prossimo halving. Il prossimo halving è fissato al blocco 6,132,390, previsto verso la fine di novembre 2028 ([ZIP 259](https://zips.z.cash/zip-0259)). Gli articoli più datati indicano il blocco 4,406,400. Quel numero era corretto prima di NU7.

### Commissioni e meccanismo di sostenibilità della rete

Da NU7, il 60% delle commissioni di transazione di ogni blocco viene rimosso dalla circolazione e conservato in una riserva pubblica. A partire dal blocco 8,939,664, previsto intorno a febbraio 2031, ogni blocco distribuirà ai miner una quota fissa di quella riserva, in aggiunta alla normale ricompensa per blocco. Il limite di 21 milioni non cambia. La pagina sul [meccanismo di sostenibilità della rete](/zcash-tech/network-sustainability-mechanism) spiega come funziona.

## Pagine correlate

- [NU7](/zcash-tech/nu7): l'aggiornamento che ha introdotto blocchi da 25 secondi e l'attuale ricompensa per blocco.
- [NU8](/zcash-tech/nu8): l'aggiornamento che ha reindirizzato il precedente flusso dell'8% di ZCG al Future Dev and Legal Defense Fund Lockbox.
- [Meccanismo di sostenibilità della rete](/zcash-tech/network-sustainability-mechanism): dove va il 60% delle commissioni di ogni blocco e quando torna in circolazione.
- [Fondo per lo sviluppo](/start-here/development-fund): la storia della quota della ricompensa per blocco destinata allo sviluppo.
- [Aggiornamenti di rete](/start-here/network-upgrades): tutti gli aggiornamenti di Zcash, con date e altezze dei blocchi.
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): l'organizzazione che ha ricevuto la quota dell'8% fino a NU8.
- [Zcash Pool di mining](/using-zcash/zcash-mining-pools): dove la maggior parte dei miner guadagna la propria quota della ricompensa per blocco.

### Risorse

[Qual è la politica economica di Zcash?](https://z.cash/support/faq/#:~:text=Zcash's%20monetary%20base%20is%20the,3.125%20ZEC%20comes%20into%20circulation.)

[ZIP 218: intervallo di 25 secondi tra i blocchi](https://zips.z.cash/zip-0218)

[ZIP 259: attivazione dell'aggiornamento di rete NU7](https://zips.z.cash/zip-0259)

[ZIP 1015](https://zips.z.cash/zip-1015)

[ZIP 1018: Future Dev and Legal Defense Fund Lockbox](https://zips.z.cash/zip-1018)

**Ultimo aggiornamento:** dicembre 2026
