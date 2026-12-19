<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

Ironwood è stato attivato sulla mainnet Zcash al blocco 3,428,143 il July 28, 2026 UTC, ed è operativo da allora.

> **Aggiornamento attuale.** Gli strumenti per la migrazione dei wallet sono ancora in evoluzione, quindi segui le indicazioni del tuo wallet.

Ironwood è un Zcash [aggiornamento della rete](../start-here/network-upgrades), formalmente NU6.3, che introduce un nuovo pool schermato con lo stesso nome. Un [pool schermato](../using-zcash/shielded-pools) è l’insieme di fondi i cui importi e proprietari restano nascosti grazie a [crittografia a conoscenza zero](../zcash-tech/zk-snarks). Ironwood serve a contenere e verificare un bug di soundness trovato nel pool schermato Orchard esistente e a offrire alla community un metodo più solido per verificare che la quantità totale di ZEC sia corretta. Le sue regole di consenso sono specificate in [ZIP 258](https://zips.z.cash/zip-0258).

## In breve

| | |
|---|---|
| **Attivazione** | Blocco 3,428,143 della mainnet, July 28, 2026 (UTC) |
| **Nome formale** | NU6.3, specificato in [ZIP 258](https://zips.z.cash/zip-0258) |
| **Nuovo pool** | Ironwood, con la stessa struttura dei receiver di Orchard, in modo che gli indirizzi esistenti possano indirizzarvi fondi |
| **Orchard** | Solo in uscita: il valore può uscirne, ma non può entrarvi nuovo valore |
| **Note** | Le note Ironwood usano un formato recuperabile in caso di attacchi quantistici ([ZIP 2005](https://zips.z.cash/zip-2005)) |
| **Motivo** | Un bug di soundness nel circuito Orchard, individuato alla fine di May 2026 (CVE-2026-54496) e corretto in NU6.2 |
| **Sfruttamento** | Non ci sono prove che sia mai stato sfruttato, né che la quantità totale sia cambiata |
| **Spostamento di valore** | Graduale. L’importo che passa da Orchard a Ironwood è pubblico |

## Perché è importante

Con denaro trasparente come Bitcoin, chiunque può verificare che non siano state contraffatte monete consultando il registro pubblico. Il denaro schermato nasconde gli importi, quindi non basta guardare. È invece la crittografia stessa a dover garantire che nessuno possa creare denaro di nascosto. Ironwood è importante perché è stato trovato un bug in questa garanzia per il pool Orchard. L’aggiornamento colma la lacuna e permette a chiunque di confermare che la quantità totale di ZEC sia ancora corretta.

È la prima volta che ti avvicini a Zcash? Inizia da [Che cosa sono ZEC e Zcash](../start-here/what-is-zec-and-zcash) e [Pool schermati](../using-zcash/shielded-pools), poi torna qui.

![Flusso di migrazione del valore di Ironwood: il valore esce dal pool Orchard, passa attraverso il checkpoint del tornello ed entra nel nuovo pool Ironwood](/content-images/ironwood-flow-8af7a58b99.webp)

## Perché era necessario Ironwood

Alla fine di May 2026, il ricercatore indipendente in sicurezza Taylor Hornby ha segnalato responsabilmente un bug di soundness nel pool schermato Orchard, durante un audit del protocollo per [Shielded Labs](../zcash-organizations/shielded-labs). All’epoca Orchard era il pool schermato più recente di Zcash e il difetto si trovava in una parte basata su curve ellittiche del suo circuito a conoscenza zero, che utilizza il sistema di dimostrazione [Halo](../zcash-tech/halo) 2.

1. Un bug di soundness significa che la matematica che dimostra la validità di una transazione non la garantisce completamente.
2. In teoria, un attaccante avrebbe potuto sfruttare il difetto per falsificare valore non valido all’interno del pool Orchard e spendere fondi che in realtà non gli appartenevano, senza lasciare tracce che un nodo normale avrebbe rilevato.
3. Il tornello di Zcash continuava comunque a limitare la quantità di valore che poteva uscire da Orchard, quindi la quantità totale non poteva essere gonfiata; tuttavia, la crittografia del pool non garantiva più che ogni moneta nascosta al suo interno fosse reale.

![Il bug spiegato: una transazione inserisce 5 ZEC, ma la prova difettosa passa comunque quando ne escono 7, creando 2 ZEC dal nulla](/content-images/ironwood-bug-8f689d6f61.webp)

I numeri riportati sopra sono una rappresentazione semplificata. Il difetto reale riguardava una specifica parte della matematica del circuito, non un conteggio letterale delle monete in entrata e in uscita. Il punto da ricordare è soltanto che un bug di soundness può consentire di creare valore all’interno del pool senza che venga rilevato.

È importante sottolineare che non ci sono prove che il bug sia mai stato sfruttato, che abbia avuto conseguenze sui fondi degli utenti o che la quantità totale di ZEC sia cambiata. È stato individuato nell’ambito di una ricerca sulla sicurezza e corretto prima che si verificassero danni noti.
## La risposta

La comunità Zcash ha distribuito le correzioni in più fasi anziché tutte insieme.

![Cronologia della risposta a Ironwood: il bug di Orchard viene individuato a maggio 2026, il pool viene messo in pausa a giugno 2026, il circuito viene corretto in NU6.2 e Ironwood si attiva al blocco 3.428.143 il 28 luglio 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. Il 2 giugno 2026, un soft fork di emergenza ha disabilitato temporaneamente le transazioni Orchard mentre veniva preparata una correzione completa.
2. Il 3 giugno, l'hard fork NU6.2 ha corretto il circuito Orchard stesso, eliminando la vulnerabilità di soundness sottostante.
3. L'aggiornamento NU6.3, Ironwood, introduce un nuovo pool schermato e un checkpoint pubblico, così che il valore possa uscire dal vecchio pool Orchard sotto verifica completa.

![La correzione in NU6.2: la prova corretta richiede che gli input siano uguali agli output, quindi un output valido di 5 ZEC viene accettato, mentre un tentativo di creare un output di 7 ZEC viene rifiutato.](/content-images/ironwood-fix-bb4f70ddc9.webp)

## A cosa serve il pool Ironwood

NU6.2 ha messo in sicurezza il circuito Orchard per tutte le nuove transazioni, ma il valore creato secondo le vecchie regole si trova ancora nel pool Orchard. Ironwood offre a quel valore una destinazione pulita e un modo per verificarlo mentre si sposta.

Il pool Ironwood è il pool di valore schermato creato da NU6.3 al blocco 3,428,143. Si basa sul circuito corretto e usa un formato di nota recuperabile in caso di attacco quantistico (una misura di compatibilità futura: se [computer quantistici](../zcash-tech/post-quantum-security) dovesse mai compromettere la crittografia a curve ellittiche odierna, consentirebbe alla rete di verificare che una nota recuperata corrisponda a una nota reale e non contraffatta. Non rende la spesa sicura contro gli attacchi quantistici e il processo di recupero stesso non è ancora definito), specificato in [ZIP 2005](https://zips.z.cash/zip-2005).

1. Dopo l'attivazione, il vecchio pool Orchard diventa utilizzabile solo per la spesa, quindi non vi può entrare nuovo valore.
2. Da quel momento, il nuovo valore schermato confluisce invece in Ironwood.
3. All'interno di Ironwood, il valore schermato ZEC mantiene la privacy che nasconde mittente, destinatario e importo. Spostare ZEC da Orchard a Ironwood rende visibile l'importo trasferito.

## Il tornello

L'idea chiave di Ironwood è il tornello, un checkpoint contabile che ogni moneta deve attraversare quando passa dal vecchio pool Orchard a Ironwood.

> Un tornello fa per il denaro nascosto ciò che una porta a vetri fa per il caveau di una banca. Non puoi comunque vedere cosa c'è dentro, ma puoi contare esattamente ciò che entra e ciò che esce.

1. I fondi che escono da Orchard vengono conteggiati in un punto di verifica pubblico prima di entrare in Ironwood.
2. Questo consente a chiunque di verificare quanto ZEC migra, rafforzando la fiducia nell'offerta effettivamente circolante.
3. Se fosse stato creato del ZEC contraffatto tramite il bug precedente, sarebbe proprio qui, nella contabilità della migrazione, che emergerebbe.

I tornelli non sono una novità per Zcash. La rete li ha già usati in passato, ai confini tra i pool Sprout, Sapling e Orchard, così che il valore che si sposta tra i pool resti verificabile e nessun pool possa rilasciare più valore di quello che vi è entrato legittimamente.

Le regole di consenso richiedono inoltre che il saldo del valore di Orchard non possa mai diventare negativo, ed è questo che impedisce al nuovo valore di entrarvi.
## Cosa devono fare gli utenti

I wallet e il software dei nodi gestiscono automaticamente la maggior parte di queste operazioni, ma il cambiamento pratico è semplice: nel tempo, trasferire i fondi schermati dal vecchio pool Orchard, attraverso il tornello, al pool Ironwood. Ogni trasferimento rende pubblico il relativo importo sulla blockchain. Alcuni wallet, come Cake Wallet, suddividono il saldo in importi arrotondati e distribuiscono i trasferimenti nel tempo, rendendoli più difficili da collegare. Segui le indicazioni del tuo fornitore di wallet e mantieni il software aggiornato a una versione supportata.

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Pool schermato | L'insieme dei fondi i cui importi e proprietari sono nascosti dalla crittografia a conoscenza zero |
| Bug di soundness | Un difetto che consente a una transazione non valida di superare il controllo della prova come se fosse valida |
| Tornello | Un checkpoint pubblico che conteggia il valore che si sposta tra i pool, così che l'offerta rimanga verificabile |
| Solo per la spesa | Un pool da cui è possibile spendere, ma in cui non è possibile aggiungere nuovo valore |
| Aggiornamento della rete (NU) | Una modifica coordinata alle regole di consenso di Zcash, attivata a una determinata altezza del blocco |
| Nota recuperabile in caso di quantum | Un formato di nota che consente alla rete di verificare in seguito le note recuperate confrontandole con quelle reali, nel caso in cui i computer quantistici compromettano la crittografia odierna. Il processo di recupero non è ancora definito |

## Domande frequenti

<FaqItem q="Was my ZEC affected?">

No. Non ci sono prove che il bug sia mai stato sfruttato, non ci sono stati impatti sui fondi degli utenti e l'offerta totale non è cambiata.

</FaqItem>

<FaqItem q="Do I need to do anything?">

Mantieni il wallet e il software del nodo aggiornati a una versione supportata. Spendere fondi Orchard li trasferisce in Ironwood e l'importo trasferito è pubblico. Alcuni wallet offrono una migrazione che invia importi standard nel tempo, rendendo il saldo più difficile da collegare. Segui le indicazioni del tuo fornitore di wallet.

</FaqItem>

<FaqItem q="Can I leave my ZEC in Orchard?">

I fondi in Orchard rimangono tuoi e possono uscirne tramite una spesa, ma non vi può entrare nuovo valore. Le fonti consultate per questa pagina non indicano una scadenza per la migrazione, quindi verifica le indicazioni del tuo wallet.

</FaqItem>

<FaqItem q="Is Zcash still private?">

Sì. I pagamenti all'interno di Ironwood nascondono mittente, destinatario e importo, proprio come facevano i pagamenti Orchard. L'importo che si sposta tra i pool, ad esempio da Orchard a Ironwood, è pubblico. Questo aggiornamento riguarda l'integrità dell'offerta.

</FaqItem>

<FaqItem q="Was the bug ever exploited?">

Non ci sono prove che sia stato sfruttato. È stato individuato grazie alla ricerca sulla sicurezza, segnalato responsabilmente e corretto prima che si verificassero danni noti.

</FaqItem>

<FaqItem q="What happens to the old Orchard pool?">

Diventa un pool utilizzabile solo per la spesa. Non vi può entrare nuovo valore e il valore esistente viene trasferito in Ironwood attraverso il tornello, dove la migrazione è verificabile pubblicamente.

</FaqItem>
## Verifica la tua comprensione

**Se i ZEC all’interno dei pool schermati sono nascosti, come può qualcuno confermare che il bug Orchard non abbia aumentato di nascosto l’offerta totale?**

Attraverso il tornello. Ogni moneta che lascia il vecchio pool Orchard viene conteggiata in un punto di controllo pubblico quando entra in Ironwood. Se cercasse di uscire più valore di quello legittimamente entrato, i conti non tornerebbero, quindi qualsiasi moneta contraffatta che il bug avesse potuto creare verrebbe rilevata a quel varco.

## Risorse

- [ZIP 258: Implementazione dell’aggiornamento di rete NU6.3](https://zips.z.cash/zip-0258)
- [ZIP 257: Implementazione della mitigazione temporanea delle vulnerabilità di Orchard e dell’aggiornamento della rete NU6.2](https://zips.z.cash/zip-0257)
- [ZIP 2005: Recuperabilità quantistica di Ironwood](https://zips.z.cash/zip-2005)
- [Documentazione di Ironwood](https://zcash.github.io/ironwood/)
- [ZIP 229: Formato delle transazioni versione 6](https://zips.z.cash/zip-0229)
- [Ironwood: un nuovo pool schermato per Zcash](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## Vedi anche

- [Aggiornamenti della rete Zcash](../start-here/network-upgrades)
- [Pool schermati](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Sicurezza post-quantistica](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [Che cosa sono ZEC e Zcash?](../start-here/what-is-zec-and-zcash)

---

Serie: [Indice degli aggiornamenti della rete](../start-here/network-upgrades) · Precedente: [NU6.2](../zcash-tech/nu6-2) · Successivo: [NU7](../zcash-tech/nu7)