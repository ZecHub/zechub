<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU6

NU6 è entrato in funzione sulla mainnet di Zcash al blocco 2,726,400 (23 novembre 2024 UTC).

> **Resoconto storico.** Questa pagina descrive NU6 così com’era al momento della sua attivazione, il 23 novembre 2024. Gli aggiornamenti successivi della rete potrebbero aver modificato queste regole. Per lo stato attuale, consulta [Aggiornamenti della rete](/start-here/network-upgrades).

NU6 è un aggiornamento Zcash [aggiornamento della rete](../start-here/network-upgrades), distribuito da [ZIP 253](https://zips.z.cash/zip-0253), attivato sulla mainnet nel novembre 2024 al blocco 2,726,400. È un aggiornamento monetario e [finanziamento dello sviluppo](../start-here/development-fund): ha mantenuto una quota del sussidio per blocco destinata allo sviluppo anche dopo l’halving di novembre 2024, ha istituito una riserva nel protocollo per un uso futuro deciso dalla comunità e ha reso più rigoroso il conteggio dei nuovi ZEC. NU6 ha ricevuto il sostegno sia di Electric Coin Company sia di Zcash Foundation.

## In breve

| | |
|---|---|
| **Attivazione** | Blocco 2,726,400 della mainnet, 23 novembre 2024 (UTC) |
| **Distribuito da** | [ZIP 253](https://zips.z.cash/zip-0253) |
| **ID del ramo di consenso** | c8e71055 |
| **Finanziamento dello sviluppo** | 20% del sussidio per blocco, suddiviso tra l’8% a Zcash Community Grants e il 12% al Lockbox del Fondo di sviluppo differito ([ZIP 1015](https://zips.z.cash/zip-1015), [ZIP 2001](https://zips.z.cash/zip-2001)) |
| **Contabilità dell’offerta** | Coinbase deve essere esattamente in pareggio, quindi non è possibile bruciare ZEC non richiedendoli per intero ([ZIP 236](https://zips.z.cash/zip-0236)) |
| **Sostenuto da** | Electric Coin Company e Zcash Foundation |
| **Sostituito da** | Il modello NU6.1 (ZIP 1016), il 24 novembre 2025 |

## Perché è importante

Il [Fondo per lo sviluppo](../zcash-tech/canopy) di Zcash doveva terminare intorno all’halving di novembre 2024, il secondo nella sua storia. NU6 ha mantenuto il finanziamento, ma invece di assegnare tutte le monete a destinatari fissi, ne ha riservato una quota all’interno del protocollo, affinché la comunità potesse decidere in seguito come utilizzarla. Ha inoltre colmato una discrepanza contabile poco evidente, così ora è possibile prevedere con esattezza la quantità totale di ZEC che esisterà.

## Analogia visiva

Immagina NU6 come una famiglia che versa un’indennità fissa ai propri costruttori e sa che i pagamenti sono programmati per terminare. Invece di interromperli, NU6 suddivide l’indennità: una parte continua ad andare al comitato delle sovvenzioni della comunità e un’altra finisce in una cassaforte di famiglia, per la quale non è ancora stata annunciata alcuna combinazione. Il denaro resta accantonato nella cassaforte finché la famiglia non concorda in seguito le regole per aprirla: quell’accordo è NU6.1.
## Cosa ha cambiato NU6

NU6 ha continuato a destinare il 20% del sussidio del blocco ai finanziamenti per lo sviluppo dopo l'halving di novembre 2024, secondo una regola definita in [ZIP 1015](https://zips.z.cash/zip-1015). Ha suddiviso quel 20% in due parti.

1. L'8% del sussidio del blocco va a Zcash Community Grants (ZCG), che finanzia il lavoro svolto dalla comunità e a suo beneficio.
2. Il 12% confluisce in un nuovo lockbox all'interno del protocollo, accantonato per un uso futuro deciso dalla comunità.

Il resto del sussidio del blocco, insieme alle commissioni di transazione, va ai miner che proteggono la rete. NU6 ha inoltre aggiornato le regole esistenti sui flussi di finanziamento e sul fondo di sviluppo (ZIP 207 e ZIP 214) per adeguarle a questa nuova struttura.

![Ripartizione del fondo per lo sviluppo NU6: il 20% della ricompensa del blocco è destinato allo sviluppo, con l’8% a Zcash Community Grants e il 12% al Deferred Dev Fund Lockbox](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## Il lockbox differito

La quota del 12% è la nuova idea introdotta da NU6. Invece di essere versato a un indirizzo destinatario, tale valore viene depositato direttamente in un pool all'interno del protocollo, chiamato Deferred Dev Fund Lockbox, definito in [ZIP 2001](https://zips.z.cash/zip-2001).

1. Il lockbox è un nuovo tipo di flusso di finanziamento (DEFERRED_POOL), in cui il valore delle ricompense dei blocchi confluisce nel protocollo stesso, non a una persona o a un'organizzazione.
2. La rete lo tiene traccia come saldo di un pool di valore della chain a sé stante, allo stesso modo in cui tiene traccia dei saldi dei pool schermati.
3. NU6 ha creato intenzionalmente il lockbox, ma ha lasciato aperta la questione più difficile: chi controlla quei fondi e come vengono rilasciati?

La risposta è arrivata in seguito con [NU6.1](../zcash-tech/nu6-1), che ha stabilito la governance: ha mantenuto il flusso dell'8% del sussidio del blocco verso Zcash Community Grants e ha indirizzato un flusso del 12% verso un fondo controllato dai detentori di monete e alimentato dal lockbox.

## Far quadrare i conti

NU6 ha inoltre colmato una lacuna contabile nel modo in cui viene creato nuovo ZEC, definito in [ZIP 236](https://zips.z.cash/zip-0236). Le transazioni Coinbase sono le transazioni speciali che distribuiscono a ogni blocco il nuovo ZEC e le commissioni.

1. Prima di NU6, una transazione coinbase doveva soltanto non richiedere più di quanto le spettasse. Un miner poteva richiedere meno dell'intero sussidio, bruciando silenziosamente quel ZEC.
2. Dopo NU6, una transazione coinbase deve quadrare esattamente: il valore totale degli output deve essere uguale al sussidio del miner più le commissioni, né più né meno.
3. Poiché i miner non possono più richiedere meno del dovuto e bruciare accidentalmente ZEC, ora è possibile prevedere con esattezza la quantità totale di ZEC che esisterà.

![Bilanciamento della transazione coinbase prima e dopo NU6: prima, la coinbase poteva richiedere una quantità inferiore e bruciare ZEC, quindi l’offerta non era esattamente prevedibile. Dopo, la coinbase deve essere bilanciata esattamente, quindi l’emissione è esattamente prevedibile.](/content-images/nu6-coinbase-balance-0fa2394799.webp)
## Come si è evoluto il finanziamento

NU6 è un capitolo di una storia più lunga su come Zcash si finanzia.

1. Canopy (2020) ha concluso la ricompensa originale dei fondatori e ha creato [fondo per lo sviluppo](../start-here/development-fund).
2. NU6 (novembre 2024) ha ristrutturato quel finanziamento dopo il secondo halving e ha istituito il Deferred Dev Fund Lockbox, riservando una quota dell’emissione per future sovvenzioni decise dalla comunità.
3. NU6.1 (2025) ha risposto alla domanda lasciata aperta da NU6, ovvero chi controlla i fondi riservati, continuando a destinare l’8% del sussidio per blocco a Zcash Community Grants e indirizzando il 12% a un fondo controllato dai detentori di coin e alimentato dal lockbox.

![Come si è evoluto il finanziamento di Zcash: Canopy ha creato il fondo per lo sviluppo, NU6 ha istituito il lockbox e NU6.1 ha stabilito le regole su chi lo controlla](/content-images/nu6-funding-timeline-2427db58c0.webp)

## Errori comuni

- **Pensare che NU6 abbia modificato la politica monetaria.** Il programma di emissione e la tempistica degli halving sono rimasti invariati; NU6 ha modificato chi riceve una quota del sussidio, non la quantità di nuovi ZEC emessi.
- **Confondere il lockbox con un wallet di una fondazione.** Il Deferred Dev Fund Lockbox è un pool di valore on-chain tracciato tramite il consenso, non un indirizzo da cui chiunque possa spendere.
- **Supporre che NU6.1 e NU6 siano lo stesso aggiornamento.** NU6 ha creato la riserva; NU6.1 ha deciso chi la controlla: l’8% a ZCG e il 12% a un fondo controllato dai detentori di coin.
- **Credere che la regola del saldo esatto (ZIP 236) modifichi le coin degli utenti.** Vincola le transazioni coinbase — i pagamenti delle emissioni per blocco — non i saldi esistenti o le transazioni ordinarie.
- **Considerare nuova la quota del 20% destinata allo sviluppo.** Il finanziamento dello sviluppo al 20% esisteva già da Canopy; NU6 lo ha mantenuto dopo l’halving, suddividendolo in 8% ZCG / 12% lockbox.


## Stato attuale del finanziamento

La ripartizione di NU6 è stata sostituita dal modello [NU6.1](/zcash-tech/nu6-1) ([ZIP 1016](https://zips.z.cash/zip-1016)): l’8% del sussidio per blocco a Zcash Community Grants e il 12% a un fondo controllato dai detentori di coin e alimentato dal lockbox. Secondo la pagina NU6.1, queste regole resteranno in vigore fino al terzo halving di Zcash.

Il modello è ancora oggetto di dibattito. Nell’ottobre 2026, una bozza di proposta ZIP ha proposto di reindirizzare il flusso dell’8% Zcash Community Grants al Network Sustainability Mechanism (ZIP 237). Al 27 ottobre 2026 era ancora in discussione e non era stata presa alcuna decisione ([Unchained](https://unchainedcrypto.com/zcash-developers-split-over-where-grants-programs-8-block-share-should-go/)).

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Sussidio per blocco | I nuovi ZEC creati con ogni blocco minato |
| Transazione Coinbase | La transazione speciale che distribuisce il sussidio e le commissioni di un blocco |
| Deferred Dev Fund Lockbox | Una riserva integrata nel protocollo che custodisce una quota dell’emissione per usi futuri decisi dalla comunità |
| Zcash Community Grants (ZCG) | Un comitato che finanzia attività svolte dalla e per la comunità Zcash |
| ID del ramo di consenso | L’identificatore usato dai nodi per riconoscere le regole dell’aggiornamento seguite da un blocco |
| Aggiornamento di rete (NU) | Una modifica coordinata alle regole di consenso di Zcash, attivata a una determinata altezza di blocco |
## Domande frequenti

<FaqItem q="Does NU6 change my ZEC or my privacy?">

No. NU6 riguarda il finanziamento dello sviluppo e il conteggio dell’emissione, non le tue transazioni o la tua privacy. I tuoi fondi e le transazioni schermate non ne risentono.

</FaqItem>

<FaqItem q="Where does the funding come from?">

Dal sussidio per blocco viene emesso il nuovo ZEC man mano che vengono minati i blocchi. Una quota del 20% viene destinata allo sviluppo invece di essere assegnata interamente ai miner.

</FaqItem>

<FaqItem q="What is the lockbox for?">

Riserva una quota dell’emissione all’interno del protocollo, in modo che la community possa decidere in seguito come utilizzarla. NU6 ha accantonato la riserva e NU6.1 ha stabilito le regole su chi la controlla.

</FaqItem>

<FaqItem q="Does the exact-balance rule change my coins?">

No. Richiede solo che la transazione coinbase di ogni blocco distribuisca esattamente quanto le spetta. Riguarda il conteggio delle nuove emissioni, non i saldi esistenti.

</FaqItem>

<FaqItem q="What technically defines NU6?">

NU6 viene implementato tramite ZIP 253, che stabilisce l’attivazione sulla mainnet al blocco 2,726,400 e il suo ID del ramo di consenso. Le modifiche al consenso vere e proprie derivano da ZIP 236, ZIP 1015 e ZIP 2001, con ZIP 207 e ZIP 214 aggiornati per adeguarsi.

</FaqItem>

<FaqItem q="How is NU6 different from NU6.1?">

NU6 ha ristrutturato il finanziamento e creato la lockbox. NU6.1 ha deciso chi controlla i fondi della lockbox e come suddividere la quota riservata.

</FaqItem>

## Verifica la tua comprensione

**NU6 ha istituito la lockbox del Deferred Dev Fund, ma non ha specificato chi la controlla. Perché un aggiornamento avrebbe creato una riserva, lasciandone deliberatamente la governance a una fase successiva?**

La creazione della riserva ha garantito che una quota dell’emissione venisse accantonata all’interno del protocollo invece di essere corrisposta a destinatari prestabiliti. Decidere chi controlla quei fondi e come vengono distribuiti è una questione di governance più complessa. NU6 ha lasciato deliberatamente la questione in sospeso e NU6.1 ha fornito una risposta: l’8% del sussidio per blocco continua a essere destinato a Zcash Community Grants, mentre il 12% va a un fondo controllato dai detentori di monete e alimentato dalla lockbox.

## Risorse

- [ZIP 253: Distribuzione dell'aggiornamento della rete NU6](https://zips.z.cash/zip-0253)
- [ZIP 236: I blocchi dovrebbero bilanciarsi esattamente](https://zips.z.cash/zip-0236)
- [ZIP 1015: Allocazione del sussidio per blocco per il finanziamento non diretto dello sviluppo](https://zips.z.cash/zip-1015)
- [ZIP 2001: Flussi di finanziamento del Lockbox](https://zips.z.cash/zip-2001)
- [Aggiornamento della rete 6 (NU6)](https://z.cash/upgrade/nu6/)

## Vedi anche

- [Aggiornamenti della rete Zcash](../start-here/network-upgrades)
- [Fondo per lo sviluppo](../start-here/development-fund)
- [Politica monetaria di Zcash](../start-here/zcash-monetary-policy)
- [NU6.1](../zcash-tech/nu6-1)
- [NU6.2](../zcash-tech/nu6-2)
- [Cosa sono ZEC e Zcash](../start-here/what-is-zec-and-zcash)

## Pagine correlate

| Pagina | Perché è correlata |
|---|---|
| [Canopy](./Canopy.md) | ha creato il fondo per lo sviluppo che NU6 ha ristrutturato |
| [NU6.1](./NU6_1.md) | ha deciso chi controlla i fondi della lockbox |
| [NU6.2](./NU6_2.md) | l’aggiornamento Orchard per la riparazione di emergenza nella stessa serie |
| [Fondo per lo sviluppo](../start-here/development-fund) | la storia del finanziamento alla base della quota del 20% |

---

Serie: [Indice degli aggiornamenti di rete](../start-here/network-upgrades) · Precedente: [NU5](../zcash-tech/nu5) · Successivo: [NU6.1](../zcash-tech/nu6-1)