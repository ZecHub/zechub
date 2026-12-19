# Il tornello

## In breve

- Il tornello è una regola di contabilità pubblica che tiene traccia del valore che entra ed esce da ciascun pool schermato
- Consente a chiunque di verificare che un pool non paghi mai più di quanto vi è stato immesso, anche se le transazioni al suo interno sono private
- Questo protegge la disponibilità di ZEC da bug nascosti, perché le monete contraffatte non possono uscire da un pool senza alterare il conteggio
- I pagamenti all'interno di un pool restano privati. Una transazione che sposta ZEC tra pool mostra l'importo spostato
- La migrazione da Orchard a Ironwood attraversa il tornello, quindi i saldi pubblici dei pool mostrano quanto valore è stato spostato

## La sfida

Le transazioni schermate di Zcash nascondono gli importi, i mittenti e i destinatari. È proprio questo lo scopo della privacy. Ma ciò solleva una domanda difficile: se nessuno può vedere all'interno del pool schermato, come si fa a sapere che la quantità totale di ZEC è corretta? Come si può verificare del denaro che non si può vedere?

Se un bug permettesse mai a qualcuno di contraffare monete all'interno di un pool schermato, la contraffazione sarebbe nascosta dalla stessa privacy che protegge gli utenti onesti. Senza una protezione, questa incertezza minerebbe la fiducia nell'intera disponibilità. Il tornello è la protezione che risolve il problema.

## Cos'è il tornello

Immagina ogni pool schermato come una stanza con un'unica porta di accesso il cui passaggio è contabilizzato. Ogni volta che del valore entra nel pool dall'esterno, o ne esce per andare altrove, passa attraverso la porta e viene conteggiato pubblicamente. Le transazioni all'interno della stanza restano private, ma il totale progressivo registrato alla porta è visibile a tutti.

La regola è semplice: un pool non può mai far uscire più valore di quanto ne sia entrato. I nodi rifiutano qualsiasi blocco che porterebbe il saldo di un pool sotto zero. In ogni momento si conosce la quantità che si ritiene essere all'interno di un pool, perché è semplicemente il totale entrato meno il totale uscito. Questo conteggio pubblico è il tornello.

## Come funziona

Nel corso della sua storia, Zcash ha avuto diversi pool schermati, come Sprout, Sapling e Orchard. Il valore si sposta tra la catena trasparente e questi pool e, a volte, tra i pool stessi. Il tornello tiene traccia di questi movimenti:

1. Quando ZEC entra in un pool schermato, l'importo viene aggiunto al saldo pubblico di quel pool
2. Quando ZEC esce da un pool, l'importo viene sottratto
3. La rete rifiuta qualsiasi blocco che porterebbe il saldo di un pool sotto zero, il che significa che ne è uscito più di quanto vi sia mai entrato
4. Ogni transazione mostra solo il flusso netto in entrata o in uscita da un pool, il suo saldo del valore. Per un pagamento all'interno di un singolo pool, questo corrisponde solo alla commissione

La rete tiene traccia in questo modo del saldo di ogni pool di valore, inclusi Sprout, Sapling, Orchard, il nuovo pool Ironwood e i saldi trasparenti e del lockbox. Per questo, anche se il contenuto esatto di un pool è nascosto, la quantità massima che può uscirne è limitata a quanto vi è entrato. Nessuna inflazione nascosta può entrare in circolazione.
## Come viene verificato il saldo del valore

Il conteggio al tornello è affidabile solo perché ogni transazione è obbligata a dimostrare di aver trasferito un importo corretto, anche se l’importo stesso rimane nascosto. Ogni transazione schermata pubblica un unico numero veritiero: il valore netto che trasferisce dentro o fuori dal pool, chiamato saldo del valore. Un saldo del valore positivo significa che i fondi sono usciti dal pool verso il lato trasparente; uno negativo significa che vi sono entrati. I dettagli privati restano sigillati, ma questo unico valore netto è pubblico ed è quello che il tornello somma.

La parte ingegnosa è il modo in cui una transazione dimostra che quel valore pubblico è corretto senza rivelare gli importi privati che lo determinano. Il meccanismo varia da un pool all’altro, ed è questo il vero funzionamento interno del tornello.

Nel pool originale Sprout, ogni transazione usa un JoinSplit. Un JoinSplit spende due note nascoste e ne crea due nuove, e contiene due campi pubblici: vpub_old, il valore che entra nel pool schermato dal lato trasparente, e vpub_new, il valore che esce dal pool tornando al lato trasparente. Ogni JoinSplit deve essere bilanciato individualmente, e la sua prova a conoscenza zero garantisce che gli input nascosti e gli output nascosti diano la somma corretta. Il saldo del pool di Sprout è semplicemente il totale progressivo di tutti i vpub_old meno tutti i vpub_new lungo la chain. Ecco perché Sprout è un esempio utile più avanti: poiché vpub_old è l’unico modo in cui il valore può entrare nel pool, una sola regola che lo disattivi può sigillare il pool per sempre.

In Sapling, Orchard e Ironwood, il saldo viene dimostrato in modo più ingegnoso, tramite una firma vincolante. Invece di bilanciare ogni trasferimento da solo, l’intera transazione impegna ciascun importo nascosto mediante un impegno di valore. Un impegno di valore è una busta sigillata che contiene un numero, costruita con un impegno Pedersen omomorfo, che ha una proprietà speciale: le buste possono essere sommate e sottratte senza aprirle. La rete somma tutti gli impegni degli input, sottrae tutti gli impegni degli output e confronta il risultato con l’unico valore netto dichiarato dalla transazione, il suo campo valueBalance. Solo una transazione i cui importi nascosti corrispondono davvero a quel valueBalance pubblico può produrre una firma vincolante valida sugli impegni combinati. Se qualcuno tentasse di trasferire più valore di quanto dichiarato, gli impegni non tornerebbero, la firma vincolante non verificherebbe e la transazione verrebbe rifiutata. Ironwood usa lo stesso protocollo Orchard, quindi funziona allo stesso modo.

È anche questo che rende sicuro verificare un trasferimento tra pool. Quando i fondi passano da un pool schermato a un altro, per esempio da Orchard a Ironwood, la transazione non può nascondere gli importi al sistema di contabilità. Ogni pool ha il proprio saldo del valore, che deve essere soddisfatto dalle prove associate: il lato Orchard deve mostrare un deflusso corrispondente tramite la propria firma vincolante, mentre il lato Ironwood deve mostrare il relativo afflusso tramite la propria. Il valore che esce da un pool e quello che entra nell’altro vengono dimostrati indipendentemente, quindi un trasferimento tra pool equivale a due passaggi attraverso il tornello nella stessa transazione: uno in uscita e uno in entrata, ed entrambi vengono conteggiati pubblicamente anche se gli importi sottostanti restano privati.

Il tornello, dunque, non è una questione di fiducia. Ogni transazione dimostra matematicamente il proprio effetto netto, la rete somma gli effetti netti dimostrati per ciascun pool e una regola di consenso (ZIP 209) rifiuta qualsiasi blocco che porterebbe in negativo il saldo di un pool. Prodi a livello di transazione, applicazione a livello di chain.
## Perché è importante

Il tornello offre a Zcash tre vantaggi contemporaneamente.

Primo, compartimenta il rischio. Un bug crittografico in un pool resta circoscritto a quel pool, perché il tornello impedisce al valore contraffatto di entrare nell’offerta complessiva.

Secondo, consente alla community di verificare a posteriori l’offerta. Se in seguito viene scoperto un bug, il registro del tornello mostra se da un pool è mai uscito più valore di quanto ne sia entrato. Un registro senza anomalie è una prova solida del fatto che non è stata sfruttata alcuna possibilità di contraffazione.

Terzo, durante tutto questo mantiene riservati i pagamenti all’interno di un pool. Ogni transazione pubblica solo il flusso netto in entrata o in uscita da un pool, che per un pagamento all’interno di un singolo pool corrisponde soltanto alla commissione. Un trasferimento tra pool, per esempio da Orchard a Ironwood, mostra l’importo che li attraversa. Verificabilità e riservatezza coesistono: una combinazione insolita e uno dei punti di forza meno appariscenti di Zcash.

## Il tornello in azione

Il tornello non è una novità ed è stato usato in momenti cruciali della storia di Zcash.

Quando Zcash è passata dal pool Sprout originale al più recente pool Sapling, il tornello ha protetto la transizione. In seguito, al pool Sprout è stato vietato ricevere nuovi afflussi, incoraggiando gli utenti a migrare mentre il tornello manteneva corretta la contabilità. NU7, attivato il 6 novembre 2026, si è spinto oltre: non è più possibile spendere i ZEC ancora in Sprout. Vedi [Sprout](/zcash-tech/sprout).

Ora lo stesso design protegge il passaggio da Orchard a Ironwood. Nel 2026 è stato trovato e corretto un bug di soundness nel sistema di dimostrazione Orchard. Non ci sono prove che sia mai stato sfruttato, ma, poiché l’attività schermata è privata, non era possibile averne la certezza. La risposta consiste nel chiudere il vecchio pool Orchard ai nuovi depositi e consentire a tutti di trasferire i propri fondi attraverso il tornello in Ironwood, un nuovo pool che utilizza il protocollo corretto. I fondi che restano in Orchard possono ancora essere spesi e non c’è alcuna scadenza per trasferirli. Tutto ciò che attraversa il tornello viene conteggiato, quindi eventuali monete contraffatte ipotetiche rimaste indietro non possono seguirle senza alterare il conteggio.

## Deprecazione unidirezionale dei pool

Il tornello permette di dismettere in sicurezza un vecchio pool, in una sola direzione, senza mai compromettere la garanzia sull’offerta. Il trucco consiste nel chiudere l’entrata lasciando aperta l’uscita.

Sprout è l’esempio più chiaro. Per deprecarlo, ZIP 211 ha aggiunto una sola regola di consenso: a partire dall’altezza di attivazione, il campo vpub_old di ogni JoinSplit deve essere zero. Poiché vpub_old è l’unico modo in cui il valore può entrare in Sprout, obbligarlo a essere zero significa che non può più entrare nuovo valore, mentre il valore può ancora fluire verso il lato trasparente o proseguire verso Sapling. Il pool è diventato unidirezionale. Può solo svuotarsi, mai riempirsi. Il tornello continua a conteggiare per tutto il tempo, quindi il saldo può diminuire man mano che i fondi escono, ma non può mai aumentare né diventare negativo.

La migrazione da Orchard a Ironwood usa la stessa idea. Con l’aggiornamento NU6.3 (blocco 3,428,143, 28 luglio 2026), il pool Orchard è stato chiuso ai nuovi afflussi e i wallet possono trasferire i fondi Orchard attraverso il tornello nel nuovo pool Ironwood. Orchard diventa un pool unidirezionale che può solo svuotarsi. Poiché ogni uscita è un attraversamento del tornello che deve essere dimostrato, l’eventuale valore contraffatto ipotetico rimasto in Orchard non può seguire di nascosto i fondi legittimi in uscita. Resta bloccato in un pool che può solo svuotarsi e la cui porta è sorvegliata. Col tempo, questo porta il vecchio pool a svuotarsi e permette a chiunque di confermare che il valore uscito non ha mai superato quello legittimamente entrato.

Questo è il motivo più profondo per cui il tornello è importante, al di là della semplice contabilità. È il meccanismo che consente a Zcash di deprecare un pool schermato, sia per ridurre la complessità, come nel caso di Sprout, sia per rimediare a un bug scoperto, come nel caso di Orchard, mantenendo al contempo una garanzia continua, pubblica e dimostrabile sull’offerta.
## Idee errate comuni

- Il tornello non rivela chi ha inviato cosa a chi. Mostra però l'importo di qualsiasi transazione che sposta ZEC da un pool all'altro
- Non individua per nome un contraffattore. Limita quanto può uscire da un pool, ed è questo che protegge l'offerta
- Non è una nuova invenzione per Ironwood. Aveva già protetto la fase di dismissione di Sprout prima di Ironwood
- Il totale pubblico di un pool non indebolisce la privacy dei pagamenti al suo interno. Spostare ZEC tra pool mostra l'importo spostato, motivo per cui ZIP 318, una bozza, raccomanda che i wallet migrino nel tempo usando importi standard

## Risorse

1. [ZIP 209: Vietare i saldi fuori intervallo dei pool di valore della catena](https://zips.z.cash/zip-0209) - la regola di consenso alla base del tornello
2. [ZIP 211: Disabilitazione dell'aggiunta di nuovo valore al pool di valore della catena Sprout](https://zips.z.cash/zip-0211) - come il pool Sprout è stato chiuso ai nuovi depositi
3. [ZIP 258: NU6.3](https://zips.z.cash/zip-0258) - l'aggiornamento che introduce il pool Ironwood e dirige il valore attraverso il tornello
3. [ZIP 318: migrazione da Orchard a Ironwood](https://zips.z.cash/zip-0318) - le linee guida in bozza per i wallet sulla migrazione in importi standard
4. [Applicazione del turnstile contro la contraffazione](https://electriccoin.co/blog/turnstile-enforcement-against-counterfeiting/) - la spiegazione originale di Electric Coin Company
5. [Specifiche del protocollo Zcash](https://zips.z.cash/protocol/protocol.pdf) - consulta le sezioni sul saldo e sulla firma vincolante per tutti i dettagli
6. [Pool di valore, il libro di Zebra](https://zebra.zfnd.org/dev/rfcs/0012-value-pools.html) - come un nodo tiene traccia del saldo di valore di ciascun pool

## Pagine correlate

- [Pool schermati](/using-zcash/shielded-pools) - come le transazioni schermate di Zcash mantengono privati i dettagli
- [Halo](/zcash-tech/halo) - il sistema di prove alla base del pool Orchard
- [Ironwood](/zcash-tech/ironwood) - il pool che sostituisce Orchard
- [Cosa può vedere un esploratore di blocchi su Zcash](/zcash-tech/what-a-block-explorer-can-see) - come appare il conteggio pubblico dall'esterno
- [Aggiornamenti della rete](/start-here/network-upgrades) - come Zcash attiva modifiche come l'introduzione di nuovi pool schermati