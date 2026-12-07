<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

Blossom ha fatto arrivare i blocchi circa due volte più velocemente, senza cambiare la quantità di ZEC creata dalla rete nel tempo. È entrato in funzione sulla mainnet al blocco 653,600 l'11 dicembre 2019 (UTC).

> **Documentazione storica.** Questa pagina descrive Blossom com'era al momento della sua attivazione, l'11 dicembre 2019. Gli aggiornamenti successivi della rete potrebbero aver modificato queste regole. Per lo stato attuale, consulta [Aggiornamenti della rete](/start-here/network-upgrades).

## In breve

| | Prima di Blossom | Dopo Blossom |
|---|---|---|
| **Intervallo target tra i blocchi** | 150 secondi | 75 secondi |
| **Ricompensa per blocco** | Ricompensa intera | Dimezzata |
| **Intervallo di dimezzamento** | 840,000 blocchi | 1,680,000 blocchi |
| **ZEC creati per unità di tempo** | Invariati | Invariati |

Blossom è un Zcash [aggiornamento della rete](../start-here/network-upgrades), distribuito da [ZIP 206](https://zips.z.cash/zip-0206). La sua principale modifica al consenso è definita in [ZIP 208](https://zips.z.cash/zip-0208). Electric Coin Company ne ha guidato lo sviluppo e ne ha annunciato il rilascio.

## Perché è importante

Quando invii ZEC, devi attendere che un blocco confermi la transazione. Blossom ha dimezzato il tempo previsto per la prima conferma e ha permesso alla blockchain di gestire più transazioni nello stesso intervallo di tempo. Lo ha fatto senza creare più ZEC e senza modificare la tempistica dei dimezzamenti futuri.

## Blocchi più veloci

L'intervallo target tra i blocchi è il tempo che la rete punta a mantenere tra un blocco e il successivo. Blossom lo ha ridotto da 150 a 75 secondi ([ZIP 208](https://zips.z.cash/zip-0208)). I blocchi vengono trovati tramite proof of work, quindi l'intervallo effettivo varia, ma l'obiettivo è ora un blocco ogni 75 secondi circa.

Ne derivano due conseguenze:

1. **Maggiore capacità.** I blocchi arrivano circa due volte più spesso, quindi la blockchain può gestire all'incirca il doppio delle transazioni per unità di tempo.
2. **Prima conferma più rapida.** Non devi aspettare tanto il blocco successivo.

![Prima di Blossom, il tempo obiettivo del blocco era di 150 secondi, con conferme più lente e una capacità di elaborazione inferiore. Dopo Blossom, l’obiettivo è di 75 secondi, con conferme più rapide e una capacità di elaborazione circa doppia.](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## Mantenere costante l'emissione

Blocchi più veloci sollevano una questione: se Zcash avesse prodotto il doppio dei blocchi e ciascuno avesse continuato a distribuire la stessa ricompensa, la rete avrebbe creato ZEC a una velocità doppia. Blossom lo evita in due passaggi:

1. Ha **dimezzato la ricompensa** distribuita per blocco.
2. Ha **raddoppiato l'intervallo di dimezzamento**, portandolo da 840,000 a 1,680,000 blocchi ([ZIP 208](https://zips.z.cash/zip-0208)).

Il doppio dei blocchi, ciascuno con una ricompensa dimezzata, equivale alla stessa quantità di ZEC per unità di tempo. Il programma di emissione e la tempistica dei dimezzamenti futuri, in tempo reale, non sono cambiati.

![Come Blossom mantiene costante l’emissione: i blocchi da 75 secondi arrivano con frequenza doppia, la ricompensa per blocco viene dimezzata, l’intervallo tra i dimezzamenti raddoppia, quindi l’emissione totale nel tempo rimane invariata.](/content-images/blossom-emission-balance-f2443e29ab.webp)

## Un aggiornamento obbligatorio

Blossom era una modifica bilaterale del consenso, quindi tutti i nodi dovevano aggiornarsi per continuare a seguire la blockchain ([ZIP 206](https://zips.z.cash/zip-0206)). È stato attivato al blocco 653,600 e ha un proprio ID di ramo del consenso, un identificativo che consente a nodi e transazioni di confermare che seguono le regole di Blossom. Ha utilizzato il meccanismo standard di aggiornamento della rete di Zcash ([ZIP 200](https://zips.z.cash/zip-0200)).

## Il ruolo di Blossom

Blossom è stato il terzo aggiornamento della rete di Zcash, dopo Overwinter e Sapling e prima di Heartwood e Canopy. Sapling ha rielaborato la crittografia schermata. Blossom riguardava la scalabilità e la velocità e non ha aggiunto nuove funzionalità per la privacy.

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Intervallo target tra i blocchi | Il tempo che la rete punta a mantenere tra un blocco e il successivo |
| Ricompensa per blocco | I nuovi ZEC creati e distribuiti quando viene minato ciascun blocco |
| Intervallo di dimezzamento | Il numero di blocchi che intercorre tra un dimezzamento della ricompensa per blocco e il successivo |
| ID di ramo del consenso | Un identificativo che indica quale insieme di regole della rete sta seguendo un nodo o una transazione |
| Modifica bilaterale del consenso | Una modifica alle regole che tutti i nodi devono adottare per restare sulla rete |
| Aggiornamento della rete (NU) | Una modifica coordinata alle regole di consenso di Zcash, attivata a un'altezza di blocco prestabilita |

## Domande frequenti

<FaqItem q="Does Blossom change how much ZEC exists or when halvings happen?">

No. La ricompensa per blocco è stata dimezzata e l'intervallo di dimezzamento è stato raddoppiato nello stesso momento, quindi la quantità di ZEC creata per unità di tempo e la tempistica dei dimezzamenti futuri sono rimaste invariate.

</FaqItem>

<FaqItem q="Does Blossom change my ZEC or my privacy?">

No. Blossom ha modificato la tempistica dei blocchi e il calcolo delle ricompense. Non ha modificato i tuoi saldi né le tue transazioni schermate.

</FaqItem>

<FaqItem q="What does 75 seconds actually mean?">

È un obiettivo, non una garanzia. I blocchi vengono trovati tramite proof of work, quindi l'intervallo effettivo tra i blocchi varia. La rete punta a un blocco ogni 75 secondi circa, anziché ogni 150.

</FaqItem>

<FaqItem q="Did I have to do anything when Blossom activated?">

Se gestivi un nodo completo, dovevi aggiornarlo, perché Blossom era obbligatorio. Se usavi un wallet, dovevi avere una versione compatibile con le nuove regole.

</FaqItem>

<FaqItem q="Why halve the block reward at all?">

Perché ora i blocchi arrivano due volte più velocemente. Dimezzare la ricompensa per blocco impedisce alla rete di creare ZEC a una velocità doppia.

</FaqItem>

## Verifica la tua comprensione

**Blossom ha fatto arrivare i blocchi di Zcash circa due volte più spesso. Perché questo non ha raddoppiato la velocità di creazione di nuovi ZEC?**

Perché Blossom ha anche dimezzato la ricompensa distribuita per blocco e raddoppiato l'intervallo di dimezzamento. Il doppio dei blocchi, ciascuno con una ricompensa dimezzata, equivale alla stessa quantità di ZEC per unità di tempo.

## Risorse

- [ZIP 208: Intervallo obiettivo tra i blocchi più breve](https://zips.z.cash/zip-0208)
- [ZIP 206: Distribuzione dell’aggiornamento della rete Blossom](https://zips.z.cash/zip-0206)
- [Aggiornamento della rete Blossom](https://z.cash/upgrade/blossom/)
- [L’aggiornamento Blossom migliora velocità, scalabilità e capacità (Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## Vedi anche

- [Aggiornamenti della rete Zcash](../start-here/network-upgrades)
- [Politica monetaria di Zcash](../start-here/zcash-monetary-policy)
- [Che cosa sono ZEC e Zcash?](../start-here/what-is-zec-and-zcash)
- [Nodi completi](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

Serie: [Indice degli aggiornamenti di rete](../start-here/network-upgrades) · Precedente: [Sapling](../zcash-tech/sapling) · Successivo: [Heartwood](../zcash-tech/heartwood)