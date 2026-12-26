<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# La strada verso ZEC privata e sicura contro gli attacchi quantistici, spiegata in modo semplice

*Da nuove serrature a una nuova casa*

> **Al 20 dicembre:** NU8 è entrato in funzione su Mainnet il 17 dicembre 2026 (blocco 3,685,000). Ironwood è attivo da luglio 2026. Tachyon è ancora una proposta. Il lavoro sulla soluzione post-quantistica è in corso.

## In breve

- Un giorno i computer quantistici potrebbero violare la crittografia che protegge i nostri asset digitali. Zcash sta già valutando il problema.
- **Completato:** NU8 ha introdotto **Bonsai** (uno schema di firma resistente ai computer quantistici) per ZEC trasparente. Sapling ora consente solo i prelievi. Ironwood (la nuova pool privata) permette di recuperare i fondi in caso di violazione quantistica.
- **Prossimi passi:** aggiungere la privacy post-quantistica ai pagamenti schermati e lanciare una nuova pool schermata post-quantistica. La roadmap di ZODL copre entrambi questi passaggi e [ZIP 219](https://zips.z.cash/zip-0219) fa riferimento alla nuova pool.
- **Tachyon** mira a rendere Zcash più scalabile e a garantire la privacy post-quantistica completa.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## A chi è rivolta questa guida

Questa guida è per chi detiene ZEC e ha sentito parlare di Ironwood, Tachyon, Bonsai e degli aggiornamenti post-quantistici, ma non ha ben chiaro come si colleghino tra loro.

<br/>

## Il problema in un'immagine

Per fare un esempio: immagina che le tue monete siano oggetti di valore custoditi in una casa chiusa a chiave (crittografia a curve ellittiche). Un computer quantistico abbastanza potente potrebbe scassinare quelle serrature, quindi dobbiamo aggiornarle.

I problemi principali sono il furto, la falsificazione e l'esposizione dei pagamenti privati. Ognuno viene affrontato separatamente e richiede una serie di aggiornamenti.

<br/>

## La situazione attuale

### ZEC trasparente: Bonsai (attivo)

NU8 ha introdotto un nuovo tipo di indirizzo trasparente. Le monete inviate a questi indirizzi sono protette da **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)), uno schema di firma basato su hash. L'uso di Bonsai è facoltativo. Gli indirizzi precedenti funzionano ancora: ottieni una protezione aggiuntiva se sposti le tue monete a un indirizzo Bonsai e il tuo portafoglio lo supporta. Per saperne di più, consulta l'annuncio di [Zcash Foundation](https://forum.zcashcommunity.com/t/60258).

### Sapling: solo prelievi (attivo)

Dopo NU8 non puoi più aggiungere monete alla pool Sapling, ma puoi ancora spendere e prelevare le monete Sapling esistenti ([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: la pool recuperabile (attiva)

Ironwood è la quarta pool schermata di Zcash e permette di recuperare i fondi in caso di violazione quantistica tramite un protocollo di recupero ([ZIP 2005](https://zips.z.cash/zip-2005)). In sostanza, è un backup sicuro.

Due note da ZIP 2005:
- Ironwood da solo non rende il protocollo sicuro contro i computer quantistici. È solo un passo in quella direzione.
- Le specifiche sono ancora molto generali e diverse decisioni di progettazione devono ancora essere prese.

Con questo metodo non puoi recuperare i tuoi fondi da Sprout, Sapling o Orchard. Il piano è trasferirli in Ironwood.

<br/>

## I prossimi passi

### Le tre fasi

ZODL descrive la transizione come una serie di aggiornamenti di rete ([Zcash: transizione alla sicurezza post-quantistica](https://forum.zcashcommunity.com/t/59915)):

1. **Rafforzamento.** Aggiungere firme post-quantistiche alle transazioni trasparenti, dismettere le vecchie pool schermate e prepararsi agli aggiornamenti successivi. NU8 fa parte di questa fase ([ZIP 280](https://zips.z.cash/zip-0280)).
2. **Privacy.** Crittografia post-quantistica per le nuove transazioni schermate.
3. **Un protocollo schermato post-quantistico.** Lancio di una nuova pool schermata, progettata ponendo al centro sicurezza e privacy. [ZIP 219](https://zips.z.cash/zip-0219) menziona Ironwood e poi Tachyon come passaggi in quella direzione.

I dettagli e le tempistiche devono ancora essere definiti, quindi per ora non ci sono date.

### Il ruolo di Tachyon

Tachyon (il team di Sean Bowe) mira a rendere Zcash più scalabile. Ci riesce riducendo di 100 volte le dimensioni delle transazioni ed evitando che i validator debbano gestire uno stato che continua a crescere. Un altro vantaggio è la privacy post-quantistica completa ([Progetto Tachyon](https://tachyon.z.cash/)). Introduce anche un nuovo modo per sincronizzare i portafogli con la blockchain (sincronizzazione oblivious; vedi il post di [Sean Bowe](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)). Per maggiori informazioni sulla scalabilità, consulta la pagina del [Progetto Tachyon](/zcash-tech/project-tachyon).

<br/>

## Cosa devi fare

1. Se hai monete nella pool Sapling, trasferiscile in Ironwood usando lo strumento di migrazione del portafoglio. È meglio farlo in piccole quantità nel tempo, perché spostare tutto in una volta potrebbe rivelare più informazioni.
2. Aspetta che il tuo portafoglio supporti le funzionalità necessarie per le monete trasparenti. Prima di apportare modifiche, verifica sempre che il tuo portafoglio sia compatibile.

<br/>

## Errori comuni

- **"NU8 ha reso sicuri contro i computer quantistici tutti i ZEC privati."** NU8 riguarda solo la parte trasparente. La parte schermata sarà affrontata più avanti.
- **"Ironwood e Tachyon sono la stessa cosa."** Ironwood è in funzione da luglio 2026. Tachyon è una proposta separata sulla scalabilità.
- **"Recuperabile significa sicuro contro i computer quantistici."** Significa solo che puoi recuperare i tuoi fondi. ZIP 2005 chiarisce che Ironwood da solo non è sufficiente.
- **"Devo trasferire tutto subito."** Non c'è bisogno di affrettarti né di spostare tutti i tuoi fondi in una volta. Puoi continuare a spendere le tue monete precedenti e trasferirle quando vuoi usando gli strumenti del tuo portafoglio.

<br/>

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Post-quantum | Progettato per rimanere sicuro anche contro i computer quantistici |
| Bonsai | Una firma basata su hash che protegge i nuovi indirizzi trasparenti (ZIP 274) |
| Ironwood | La pool schermata più recente, con note recuperabili dopo una violazione quantistica (ZIP 2005) |
| Sapling | Una pool schermata precedente, che ora consente solo i prelievi |
| Tachyon | Una proposta di progettazione per la scalabilità di Zcash, che offre anche privacy post-quantistica |
| Oblivious synchronization | Un nuovo modo per sincronizzare i portafogli con la chain, usato da Tachyon |
| Recovery protocol | Un protocollo futuro per recuperare i fondi dalle note Ironwood dopo una violazione quantistica |

<br/>

## Risorse

- [ZIP 2005: Ironwood recuperabilità quantistica](https://zips.z.cash/zip-2005)
- [ZIP 219: disabilitare l'aggiunta di nuovo valore alla pool Chain Value di Sapling](https://zips.z.cash/zip-0219)
- [ZIP 280: attivazione dell'aggiornamento di rete NU8](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, uno schema di firma trasparente post-quantistico](https://zips.z.cash/zip-0274)
- [Zcash Forum della community: la transizione di Zcash alla sicurezza post-quantistica (ZODL, 4 dicembre 2026)](https://forum.zcashcommunity.com/t/59915)
- [Zcash Forum della community: NU8 è attivo (Zcash Foundation, 17 dicembre 2026)](https://forum.zcashcommunity.com/t/60258)
- [Zcash Forum della community: il lavoro tecnico alla base di Ironwood e oltre (17 dicembre 2026)](https://forum.zcashcommunity.com/t/60255)
- [Progetto Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, scalabilità di Zcash con sincronizzazione oblivious (2 aprile 2025)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## Pagine correlate

- [NU8, spiegato in modo semplice](/zcash-tech/nu8)
- [Bonsai, spiegato in modo semplice](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Progetto Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [È Zcash post-quantistico?](/zcash-tech/is-zcash-post-quantum)
- [sicurezza post-quantistica](/zcash-tech/post-quantum-security)

_Scritto da [Olly Okeev](https://x.com/OllyOkeev) per ZecHub._
