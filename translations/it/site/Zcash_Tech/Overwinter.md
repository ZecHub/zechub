<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# Overwinter

> Overwinter è stato attivato sulla mainnet di Zcash al blocco 347,500 (26 giugno 2018 UTC).

## In breve

* Overwinter è stato il primo aggiornamento di rete di Zcash, attivato al blocco 347.500 il 26 giugno 2018 (UTC).
* Non ha aggiunto funzionalità schermate. Il suo scopo era rendere sicura la distribuzione di ogni aggiornamento successivo.
* Il meccanismo di aggiornamento di rete (ZIP 200) assegna a ogni aggiornamento un ID di ramo del consenso e un'altezza di attivazione.
* La protezione contro il replay bidirezionale (ZIP 143) associa ogni firma a un ramo, affinché una transazione non possa essere riutilizzata su un altro.
* La scadenza delle transazioni (ZIP 203) rimuove una transazione dalla mempool se non viene minata entro un'altezza stabilita.

## Spiegazione principale

Cosa imparerai: come Zcash ha imparato a cambiare in sicurezza le proprie regole, e perché quelle basi hanno reso possibile ogni aggiornamento successivo, a partire da Sapling.

Overwinter è un Zcash [aggiornamento di rete](../start-here/network-upgrades), il primo dopo il lancio della rete. È definito in diverse proposte di miglioramento di Zcash: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203) e [ZIP 143](https://zips.z.cash/zip-0143). Overwinter non ha aggiunto nuove funzionalità schermate. Ha invece rafforzato il protocollo affinché i futuri aggiornamenti potessero essere distribuiti in sicurezza. L'aggiornamento è documentato da [Electric Coin Company](../zcash-organizations/electric-coin-company) nella pagina ufficiale di aggiornamento di Zcash.

Perché è importante. Modificare le regole di una blockchain attiva è pericoloso. Se sbagli, due versioni della rete possono divergere, oppure una transazione destinata a una chain può essere replicata su un'altra. Prima di Overwinter, Zcash non disponeva di un modo standard e sicuro contro i replay per coordinare una modifica delle regole. Overwinter ha risolto questo problema. Ha fornito a Zcash un processo formale per gli aggiornamenti e, cosa altrettanto importante, una protezione bidirezionale contro i replay, affinché una transazione valida secondo un insieme di regole non possa essere ripetuta secondo un altro. Questa base ha reso possibile attivare senza problemi Sapling e ogni aggiornamento successivo.

![Prima e dopo Overwinter: prima, nessun percorso standard di aggiornamento e nessuna protezione replay. Dopo, un meccanismo di aggiornamento della rete con protezione replay bidirezionale e aggiornamenti futuri sicuri](/content-images/overwinter-before-after-acf4f5d283.webp)

### Il meccanismo di aggiornamento

Overwinter ha introdotto il meccanismo di aggiornamento di rete, definito in [ZIP 200](https://zips.z.cash/zip-0200). Ogni aggiornamento definisce ora due elementi: un ID del ramo di consenso, che denomina l'attuale insieme di regole, e un'altezza di attivazione, il blocco in cui le nuove regole entrano in vigore. Questo offre a chiunque esegua il software Zcash una chiara finestra per effettuare l'aggiornamento prima del passaggio.

Overwinter stesso si è attivato sulla mainnet al blocco 347,500.

[ZIP 201](https://zips.z.cash/zip-0201) gestisce il modo in cui i nodi si trattano a vicenda attorno a un aggiornamento. Prima dell’attivazione, i nodi preferiscono connettersi a peer che eseguono la stessa versione. Al momento dell’attivazione, un nodo si disconnette dai peer che si trovano su un consensus branch diverso, così la rete si separa in modo pulito secondo le nuove regole invece di creare confusione.

### Protezione replay

Un replay si verifica quando qualcuno prende una transazione valida su una chain e la ritrasmette su un'altra. Overwinter chiude questa possibilità con un nuovo schema di firma, definito in [ZIP 143](https://zips.z.cash/zip-0143). Quando un portafoglio firma una transazione, la firma ora si vincola all'ID del ramo di consenso della chain corrente. Una transazione firmata per un ramo semplicemente non è valida su nessun altro ramo, in entrambe le direzioni. Questo è il significato della protezione dai replay bidirezionale.

Funziona di pari passo con il nuovo formato delle transazioni versione 3 di [ZIP 202](https://zips.z.cash/zip-0202), talvolta chiamato formato Overwintered. Aggiunge un flag fOverwintered e un ID del gruppo di versione che chiariscono a quale insieme di regole di consenso appartiene una transazione. Come ulteriore vantaggio, il nuovo schema di firma ha anche migliorato la velocità di convalida delle transazioni trasparenti.

![Come funziona la protezione replay: un portafoglio firma una transazione vincolandola all'ID del ramo di consenso corrente, così la transazione non può essere riprodotta su nessun altro ramo](/content-images/overwinter-replay-flow-754ec8578a.webp)

### Scadenza delle transazioni

[ZIP 203](https://zips.z.cash/zip-0203) ha aggiunto la scadenza delle transazioni. Una transazione ora può impostare un’altezza di blocco di scadenza. Se non è stata inclusa in un blocco entro quell’altezza, i nodi la rimuovono dalla mempool, la sala d’attesa delle transazioni non confermate. Prima di questo cambiamento, una transazione poteva restare non confermata per molto tempo. La scadenza fa sì che una transazione bloccata venga infine eliminata da sola, riducendo l’incertezza per te e impedendo che la mempool si riempia di transazioni vecchie e non incluse in un blocco.

### Dove si colloca

Overwinter è stato il primo aggiornamento di rete di Zcash dopo il lancio della mainnet nell’ottobre 2016, ed è stato distribuito deliberatamente prima di Sapling. Il suo compito era infrastrutturale, non funzionale. Installando prima il meccanismo di aggiornamento e l’infrastruttura di protezione replay, ha fornito a ogni aggiornamento successivo (Sapling, Blossom, Heartwood, Canopy, NU5 e quelli dopo) un percorso sicuro per l’attivazione.

![Cronologia dal lancio di Sprout nell’ottobre 2016, attraverso il periodo dal 2016 al 2018 senza un framework di aggiornamento, fino a Overwinter nel giugno 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## Rappresentazione visiva / Analogia

Overwinter funziona come una ferrovia che passa a un nuovo orario. Tutti conoscono in anticipo la data del cambio (l'altezza di attivazione) e il nome del nuovo orario (l'ID del ramo di consenso).

Ogni biglietto è contrassegnato con l'orario per cui è stato acquistato. Un biglietto per il vecchio orario è inutile su quello nuovo, e un biglietto per il nuovo orario è inutile su quello vecchio (protezione dai replay in entrambe le direzioni). Ogni biglietto riporta anche un ultimo giorno di validità, così un biglietto non utilizzato non resta in circolazione per sempre (scadenza della transazione).

## Errori comuni

- **Credere che Overwinter abbia aggiunto Sapling o indirizzi schermati.** Non ha aggiunto alcuna funzionalità schermata. Sapling è arrivato quattro mesi dopo, basandosi su di esso.
- **Credere che la protezione dal replay funzioni in una sola direzione.** Una firma è vincolata all'ID del ramo di consenso corrente, quindi non è valida su nessun altro ramo in entrambe le direzioni.
- **Considerare il 25 e il 26 giugno come due eventi diversi.** L'attivazione è avvenuta alle 01:37 UTC del 26 giugno 2018, che corrispondeva al 25 giugno secondo l'ora locale in molti fusi orari occidentali.
- **Aspettarsi che una transazione bloccata resti nel mempool per sempre.** Dopo la sua altezza di scadenza, i nodi la rimuovono.
- **Credere di dover fare qualcosa riguardo a Overwinter oggi.** Ogni attuale portafoglio e nodo di Zcash segue già le sue regole.

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Network upgrade (NU) | Una modifica coordinata alle regole di consenso di Zcash, attivata a un’altezza di blocco prestabilita |
| Consensus branch id | Un identificatore breve che dà un nome all’insieme corrente di regole di consenso |
| Activation height | Il blocco in cui le nuove regole di un aggiornamento di rete entrano in vigore |
| Replay protection | Una regola che impedisce a una transazione valida su una chain di essere riutilizzata su un’altra |
| Mempool | L’insieme delle transazioni che sono state trasmesse ma non ancora incluse in un blocco |
| Transaction expiry | Un’altezza di blocco di scadenza oltre la quale una transazione non inclusa in un blocco viene rimossa |

## FAQ

Overwinter ha cambiato i miei ZEC o la mia privacy? No. Overwinter non ha aggiunto nuove funzionalità e non ha toccato le transazioni schermate. Era un’infrastruttura per rendere sicuri gli aggiornamenti futuri. I tuoi fondi e la tua privacy non sono stati influenzati.

Overwinter ha aggiunto Sapling o gli indirizzi schermati? No. Overwinter non ha aggiunto funzionalità schermate. Ha preparato il terreno affinché Sapling potesse attivarsi in sicurezza in seguito.

Che cos'è un ID del ramo di consenso? È una breve etichetta che identifica l'attuale insieme di regole. Le transazioni si vincolano ad esso quando vengono firmate, e questo è ciò che conferisce a Zcash protezione contro i replay.

Perché alcune fonti indicano il 25 giugno e altre il 26 giugno? Overwinter si è attivato alle 01:37 UTC del 26 giugno 2018. È appena dopo la mezzanotte UTC, quindi in molti fusi orari occidentali l’orologio locale segnava ancora il 25 giugno. Si tratta dello stesso blocco e dello stesso momento.

A cosa serve la scadenza delle transazioni? Significa che una transazione che non viene mai inclusa in un blocco non rimarrà in sospeso per sempre. Dopo la sua altezza di scadenza, i nodi la rimuovono, così non resti nell’incertezza per un pagamento bloccato.

Devo fare qualcosa? No. Overwinter è stato attivato nel 2018. Qualsiasi portafoglio o nodo Zcash attuale segue già queste regole.

## Metti alla prova la tua comprensione

Overwinter non ha aggiunto nuove funzionalità schermate. Allora perché è considerato uno degli aggiornamenti più importanti nella storia di Zcash?

<details>
<summary>Risposta</summary>

Perché ha costruito l’infrastruttura da cui dipende ogni aggiornamento successivo. Overwinter ha introdotto il Network Upgrade Mechanism e la protezione replay bidirezionale, dando a Zcash un modo standard e sicuro per cambiare le proprie regole di consenso. Senza queste basi, Sapling e gli aggiornamenti successivi non avrebbero potuto attivarsi in modo pulito.
</details>

### Risorse

[ZIP 200: Meccanismo di aggiornamento della rete](https://zips.z.cash/zip-0200)

[ZIP 201: Gestione dei peer di rete per Overwinter](https://zips.z.cash/zip-0201)

[ZIP 202: Formato di transazione versione 3 per Overwinter](https://zips.z.cash/zip-0202)

[ZIP 203: Scadenza delle transazioni](https://zips.z.cash/zip-0203)

[ZIP 143: Validazione della firma delle transazioni per Overwinter](https://zips.z.cash/zip-0143)

[Aggiornamento di rete Overwinter](https://z.cash/upgrade/overwinter/)

### Vedi anche

[Aggiornamenti di rete di Zcash](../start-here/network-upgrades)

[Pool schermate](../using-zcash/shielded-pools)

[Full node (nodo completo)](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Che cosa sono ZEC e Zcash](../start-here/what-is-zec-and-zcash)

## Pagine correlate

- [Sprout](/zcash-tech/sprout): il lancio originale su cui Overwinter ha costruito.
- [Sapling](/zcash-tech/sapling): il primo aggiornamento a utilizzare il percorso aperto da Overwinter.
- [ZcashAggiornamenti di rete](/start-here/network-upgrades): l'elenco completo degli aggiornamenti in ordine.
- [Transazioni](/using-zcash/transactions): come funzionano le transazioni Zcash per gli utenti.
- [Full node](/zcash-tech/full-nodes): il software che applica le regole degli aggiornamenti.

---

Serie: [Indice degli aggiornamenti di rete](../start-here/network-upgrades) · Precedente: [Sprout](../zcash-tech/sprout) · Successivo: [Sapling](../zcash-tech/sapling)
