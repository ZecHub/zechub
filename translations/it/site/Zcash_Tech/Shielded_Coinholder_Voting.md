<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Voto schermato dei detentori di coin

> Nell’agosto 2026, Zcash ha indetto un sondaggio tra i detentori di coin in cui le schede sono rimaste cifrate e sono stati rivelati solo i risultati finali, usando un protocollo di voto schermato sviluppato da Valar Group.

Cosa imparerai: come ponderare un voto in base alla quantità di ZEC che detieni, mantenerlo privato e conteggiarlo comunque correttamente, senza che nessuno sappia come hai votato o quanto possiedi.

Il voto schermato dei detentori di coin consente ai detentori di Zcash di votare su questioni relative all’ecosistema usando i loro ZEC schermati. Nessuno scopre come ha votato una singola persona o quanti ZEC detiene, eppure chiunque può verificare che i risultati siano corretti. Funziona su una blockchain di voto dedicata, sviluppata da Valar Group, separata dalla mainnet di Zcash, quindi i tuoi fondi reali non vengono mai spostati. Per sapere come Zcash prende decisioni in senso più ampio, consulta [Panoramica sul finanziamento e sulla governance di Zcash](/zcash-community/zcash-governance). Questa pagina riguarda esclusivamente il protocollo crittografico di voto.

Non conosci Zcash? Inizia da [Che cosa sono ZEC e Zcash](/start-here/what-is-zec-and-zcash), [Pool schermati](/using-zcash/shielded-pools) e [zk-SNARKs](/zcash-tech/zk-snarks), poi torna qui.

![Flusso di voto schermato: un elettore dimostra il proprio saldo Ironwood al momento di uno snapshot, esprime una scheda crittografata suddivisa in quote, che vengono conteggiate omomorficamente e poi decifrate con decrittazione a soglia per ottenere soltanto i totali](/content-images/shielded-voting-flow.webp)

## In breve

<FaqGlance items='[{"label":"What it is","text":"A private, stake-weighted poll of shielded ZEC holders"},{"label":"Weight","text":"One Ironwood ZEC at the snapshot block equals one vote"},{"label":"Built by","text":"Valar Group, on a separate voting chain"},{"label":"NU7 poll","text":"NU7 scope poll, results published in September 2026"}]' />

## Risultati del sondaggio di NU7

Il sondaggio di NU7 si è chiuso il 14 settembre 2026. Secondo [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings), hanno partecipato circa 2.4 milioni di ZEC, all’incirca due terzi dei 3.6 milioni di ZEC aventi diritto al momento dello snapshot. Un risultato ben superiore al quorum di 1,000,000 ZEC.

| Domanda | Risultato |
|---|---|
| Tempo di blocco | Il 99.9% ha sostenuto la riduzione da 75 a 25 secondi |
| Halving | Il 98.9% ha votato per mantenere gli halving in stile Bitcoin invece di una curva di emissione più graduale |
| Riemissione delle commissioni (meccanismo di sostenibilità della rete) | Il 96.6% ha votato per rinviare la riemissione delle commissioni raccolte fino a febbraio 2031 |
| Tempistiche di NU7 | Circa il 99.3% ha votato per rilasciare NU7 il prima possibile, escludendo qualsiasi funzionalità non pronta entro la scadenza del 30 settembre |
| Sprout | I votanti hanno sostenuto la disattivazione delle transazioni Sprout (non è stata riportata alcuna percentuale) |

[Decifra](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) riporta gli stessi esiti e osserva che i gruppi consultivi avevano preferito avviare prima la riemissione delle commissioni. NU7 è stato attivato il 6 novembre 2026, con blocchi a intervalli obiettivo di 25 secondi e una ripartizione delle commissioni di transazione che alimenta una riserva a partire da circa febbraio 2031 ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Per l’aggiornamento in sé, consulta [NU7](/start-here/network-upgrades).

## Perché il voto privato è difficile

Una buona votazione tra detentori di coin richiede quattro cose contemporaneamente, e i modi più ovvi per ottenerle sono in conflitto tra loro.

1. Ponderazione in base alla partecipazione, così chi detiene più ZEC ha più peso.
2. Riservatezza della scelta, così nessuno scopre come hai votato.
3. Riservatezza del saldo, così nessuno scopre quanti ZEC detieni.
4. Un conteggio corretto e verificabile, che chiunque possa controllare.

Per ponderare il voto in base alla partecipazione, sembra necessario conoscere il saldo di tutti. Per conteggiare le schede, sembra necessario decifrarle. Fare entrambe le cose nel modo ingenuo divulga proprio le informazioni private che un [pool schermato](/using-zcash/shielded-pools) dovrebbe proteggere; per questo motivo, anche votazioni precedenti tra detentori di coin hanno divulgato informazioni sui saldi. Il voto schermato risolve il conflitto con gli stessi strumenti che alimentano i pagamenti schermati: [prove a conoscenza zero](/zcash-tech/zk-snarks), nullifier e cifratura.
## L’intuizione: un’urna elettorale che fa i conti da sola

> Un tornello permette di contare ciò che passa attraverso il caveau di una banca senza vederne l’interno. Un’urna elettorale schermata fa un passo in più: somma i voti sigillati senza mai aprirli.

Immagina un’urna elettorale con tre poteri insoliti. Può aggiungere una busta sigillata a un totale progressivo senza aprirla. In seguito, un gruppo di funzionari, nessuno dei quali possiede da solo la chiave, rivela solo i totali finali. E prima di poterci inserire una busta, dimostri in modo discreto di aver posseduto ZEC in un momento passato prestabilito e di non aver già votato, senza mostrare quali monete sono tue. Tutto ciò che segue spiega come viene costruita concretamente quest’urna.

## Requisiti di idoneità e snapshot

Una tornata elettorale fissa uno snapshot a una determinata altezza, un singolo blocco mainnet Zcash, e il tuo peso corrisponde al tuo saldo schermato spendibile nel pool [Ironwood](/zcash-tech/ironwood) a quel blocco. La regola è semplicemente: uno Ironwood ZEC allo snapshot equivale a un voto. Per il sondaggio sull’ambito di NU7, lo snapshot era al blocco mainnet 3,459,350, intorno al 24 agosto 2026 alle 19:00 UTC, e le votazioni erano aperte fino al 14 settembre 2026 alle 19:00 UTC. Si contano solo i fondi schermati spendibili, quindi i ZEC trasparenti non partecipano.

1. I tuoi fondi non si spostano mai e non vengono mai bloccati. L’idoneità è determinata allo snapshot, quindi puoi spendere o spostare ZEC subito dopo senza influire sul tuo voto.
2. Non è necessario registrarsi. Basta un’altezza dello snapshot, il che rende il processo semplice ed evita di rivelare chi intende votare.

## Prorare il saldo senza rivelarlo

Quando voti, il tuo wallet genera una prova a conoscenza zero che dimostra che allo snapshot controllavi alcuni ZEC schermati non spesi. La prova attesta alla procedura di conteggio privata che il saldo è valido e ne indica l’importo, ma non rivela alcuna nota e non genera alcuna transazione sulla mainnet Zcash.

Questa prova conia sulla catena di voto un credito di voto pari al tuo saldo allo snapshot, intestato a una nuova chiave di voto generata dal tuo wallet appositamente per questa tornata. Poiché la chiave è nuova e non è collegata ai tuoi indirizzi Zcash, nulla sulla catena di voto può essere ricondotto alle tue note reali. Per costruzione, la tua identità on-chain e la tua scheda elettorale non sono collegabili.
## Impedire il doppio voto in modo privato

Per impedire a chiunque di votare due volte con le stesse monete, il sistema deve confermare che le note alla base del tuo saldo non fossero state spese al momento dello snapshot. Su mainnet ciò avviene rivelando il nullifier di una nota, il suo identificatore univoco di spesa, che i nodi completi controllano per rilevare eventuali riutilizzi. Ma rivelare qui il tuo nullifier collegherebbe direttamente la tua scheda alle tue note.

![Prevenzione privata del doppio voto: invece di rivelare un nullifier, il portafoglio usa il recupero privato delle informazioni per ottenere il materiale di prova nascondendo quale nullifier ha richiesto, quindi dimostra che la nota non è stata spesa](/content-images/shielded-voting-pir.webp)

Quindi il protocollo dimostra privatamente il contrario. Crea un elenco di tutti i nullifier già utilizzati al momento dello snapshot, e il tuo wallet dimostra in zero knowledge che il nullifier della tua nota non è presente in quell'elenco, mostrando che la nota non è stata spesa senza rivelare di quale nota si tratta.

Rimane un problema. Recuperare da un server la parte necessaria dell'elenco rivelerebbe al server il tuo nullifier, e l'elenco completo è molto grande. [Recupero privato delle informazioni](/zcash-tech/private-information-retrieval) (PIR) risolve entrambi i problemi: il tuo wallet recupera esattamente i dati di cui ha bisogno, nascondendo crittograficamente quali dati ha richiesto. Il risultato viene verificato rispetto a un riepilogo pubblicato dell'elenco dei nullifier, così un server disonesto non può falsificare un risultato.

## Presentare una scheda cifrata

Per ogni domanda, il tuo wallet fa tre cose.

1. Cifra il peso del tuo voto per la commissione di conteggio usando la crittografia omomorfica, un tipo di crittografia i cui testi cifrati possono essere sommati senza essere decifrati. È così che l'urna può sommare voti che non può leggere.
2. Suddivide il tuo voto in 16 quote separate, così che persino una commissione completamente collusa avrebbe difficoltà a ricostruire quanto ha votato una singola persona.
3. Invia le quote in momenti casuali attraverso più server, così che un osservatore non possa capire, in base al momento del loro arrivo, che le quote appartengono allo stesso elettore.

Ogni quota include una propria prova a conoscenza zero che attesta che è una parte legittima di una scheda valida, così nessuno può aggiungere voti non giustificati. Le quote verificate vengono sommate in modo omomorfico al totale progressivo cifrato della risposta scelta.

## Conteggio senza aprire alcuna scheda

Il conteggio è eseguito da un'autorità elettorale distribuita: almeno 10 validatori della catena di voto, nessuno dei quali può decifrare alcunché da solo. All'inizio di un turno, eseguono congiuntamente una cerimonia di generazione delle chiavi che produce una chiave di cifratura la cui chiave di decifratura corrispondente è suddivisa tra tutti loro e non viene mai riunita in un unico luogo.

> Nessun singolo funzionario detiene la chiave. L'urna si apre solo quando due terzi dei validatori usano le proprie chiavi congiuntamente e, anche allora, rivela soltanto i totali.

Quando il turno si conclude, i totali cifrati sono già stati ottenuti tramite la somma omomorfica descritta sopra. Ogni validatore pubblica una decifratura parziale insieme a una prova che attesta la correttezza della decifratura. Quando almeno due terzi hanno contribuito, le loro parti si combinano nel conteggio finale in chiaro per ogni domanda, e non viene mai decifrato nient'altro. Qualsiasi nodo completo può quindi verificare la prova di correttezza combinata, così che il pubblico possa verificare il conteggio senza dover fare affidamento sui validatori.
## Chi lo gestisce e cosa non può fare

Il design separa due ruoli, così che nessun gruppo abbia troppo potere.

![Separazione dei poteri: un multisig coordinatore stabilisce quali domande compaiono ma non può vedere i voti, mentre un insieme di validatori li conta ma non può leggere le singole schede né falsificare il conteggio](/content-images/shielded-voting-roles.webp)

La multisig del coordinatore è un gruppo 2-su-5 con rappresentanti di Project Tachyon, [Fondazione Zcash](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs) e Valar Group. Decide quali quesiti arrivano sulla catena e attesta la chiave di cifratura di ogni round, ma non può vedere, alterare o bloccare i singoli voti. Chi non è d’accordo con i quesiti può gestire una propria catena di voto, dato che il software è aperto e senza autorizzazioni.

I validatori sono i nodi — almeno 10 — che detengono la chiave di decifratura suddivisa ed eseguono la decifratura a soglia. Non possono decifrare le singole schede né falsificare un conteggio, perché ogni decifratura è accompagnata da una prova pubblica di correttezza.

## A cosa serve il quorum

Gli organizzatori stabiliscono una soglia di partecipazione: i risultati del sondaggio sono considerati rappresentativi dei detentori di monete solo se almeno 1,000,000 ZEC partecipa ad almeno un quesito, astensioni incluse. Il quorum non decide alcun quesito e non si applica a ciascun quesito singolarmente. È un unico controllo sull’intero sondaggio, perciò un risultato viene preso sul serio solo quando partecipa una quantità considerevole di ZEC. Al di sotto di tale soglia, l’esito non è considerato un segnale significativo.

## Cosa non protegge questo protocollo

Essere chiari sui limiti è parte della comprensione del design.

1. È un segnale, non una decisione vincolante. Un sondaggio tra i detentori di monete misura il sentimento, ponderato in base alla partecipazione, e contribuisce al normale processo di [processo di governance](/zcash-community/zcash-governance) di Zcash, anziché sostituirlo.
2. È ponderato in base alle monete, quindi l’influenza dipende dalle quantità detenute. Una minore frizione può aumentare la partecipazione, ma non modifica la concentrazione di ZEC.
3. L’agenda è stabilita dalla multisig del coordinatore, che sceglie quali quesiti presentare. Non può intervenire sui voti e chiunque può gestire una catena concorrente, ma la definizione dell’agenda resta comunque un punto di influenza.
4. Per il conteggio è necessario che i validatori siano online. Producing il conteggio richiede la collaborazione di almeno due terzi di loro, quindi una grave interruzione o un rifiuto coordinato potrebbero ritardare un risultato.
5. La privacy del saldo in caso di collusione totale è una difesa a più livelli, non un teorema. Se l’intera commissione ricostruisse segretamente la chiave, a proteggere il tuo saldo sarebbero la suddivisione delle quote e l’invio temporizzato; i progettisti riconoscono che queste misure sono meno efficaci in caso di collusione. L’analisi sofisticata del traffico è un rischio residuo.
6. Ci sono più componenti mobili rispetto al design precedente. I server PIR, i server di invio, una nuova chiave di voto e le prove in più fasi sono tutti possibili punti in cui potrebbero verificarsi bug o errori di configurazione. Il sistema è open source e alcune sue parti sono state sottoposte ad audit indipendenti; ciò mitiga questo rischio, ma non lo elimina.

Ciò che protegge in modo solido e verificabile sono le due cose più importanti: la tua scheda non può essere collegata alla tua identità e vengono rivelati solo i totali finali.
## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Catena di voto | Una blockchain separata, creata da Valar Group, su cui si svolge la votazione; le tue note Zcash non vi vengono mai trasferite |
| Altezza dello Snapshot | Il blocco della mainnet i cui saldi determinano il peso del voto (blocco 3,459,350 per il sondaggio NU7) |
| Nullifier | Marcatore univoco che indica che una nota è stata spesa; rivelarlo collegherebbe una scheda a una nota, quindi il voto dimostra invece la non appartenenza |
| Private Information Retrieval (PIR) | Recupero di dati da un server nascondendo quali dati sono stati richiesti |
| Cifratura omomorfica | Cifratura i cui testi cifrati possono essere sommati senza essere decifrati |
| Multisig del coordinatore | Il gruppo 2-of-5 che autorizza le domande e la chiave del round, ma non può vedere né modificare i voti |
| Autorità elettorale | I 10 o più validatori che detengono congiuntamente la chiave di decifratura suddivisa e rivelano solo il conteggio finale |
| Decifratura a soglia | Recupero di un risultato solo quando collaborano un numero sufficiente di detentori di quote della chiave, in questo caso due terzi |
| Quorum | La partecipazione minima di 1,000,000 ZEC affinché il sondaggio sia considerato rappresentativo |

## Domande frequenti

<FaqItem q="Do my coins move or get locked when I vote?">

No. L'idoneità viene determinata al blocco snapshot, quindi i tuoi ZEC restano al loro posto e possono essere spesi. Votare produce prove su una catena separata, non una transazione Zcash.

</FaqItem>

<FaqItem q="Can anyone tell how I voted or how much I hold?">

No. Le schede sono cifrate e vengono decifrati solo i totali aggregati. Il tuo voto non è collegabile alla tua identità e il tuo saldo viene suddiviso in 16 quote temporizzate, per proteggerlo anche da una commissione collusa.

</FaqItem>

<FaqItem q="What stops someone voting twice, or voting with coins they do not have?">

Ogni scheda contiene prove a conoscenza zero che dimostrano che è supportata da un saldo reale e non speso al momento dello snapshot; inoltre, una prova di non appartenenza basata su PIR dimostra che la nota sottostante non era già stata spesa, senza rivelare di quale nota si tratti.

</FaqItem>

<FaqItem q="Who counts the votes?">

Un insieme distribuito di almeno 10 validatori, nessuno dei quali può decifrare alcunché da solo. Due terzi devono collaborare per rivelare i totali e ogni decifratura è accompagnata da una prova pubblica di correttezza.

</FaqItem>

<FaqItem q="Is the result binding?">

È un indicatore del sentiment dei detentori di monete, ponderato in base alla partecipazione. Fornisce informazioni alla normale governance di Zcash, anziché attuare automaticamente una modifica.

</FaqItem>

<FaqItem q="Can I run or audit this myself?">

Sì. Il software della catena di voto, i circuiti, il sistema PIR e uno strumento di verifica del conteggio sono tutti pubblicati da Valar Group affinché chiunque possa esaminarli ed eseguirli.

</FaqItem>
## Verifica la tua comprensione

**Se ogni scheda è cifrata e ogni votante è anonimo, come si può essere certi che i totali pubblicati siano corretti e che nessuno abbia votato due volte?**

Sono tre le prove che lo rendono possibile. Ogni scheda contiene una prova a conoscenza zero che dimostra che è supportata da un saldo reale nello snapshot, così non vengono conteggiati voti privi di copertura. Una prova di non appartenenza basata su PIR dimostra che la nota sottostante non è stata spesa, impedendo il doppio voto senza rivelare la nota. E quando i validatori decifrano i totali, ognuno pubblica una prova di correttezza, così ogni nodo completo può confermare che i numeri finali sono stati decifrati correttamente a partire dalle schede cifrate.

## Risorse

- [Annuncio del voto dei detentori di monete su NU7 (Valar Group e Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - il post sul forum che definisce l’ambito del sondaggio, l’altezza dello snapshot e il calendario
- [La catena di voto dei detentori di monete: progettazione tecnica](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - la descrizione del protocollo su cui si basa questa pagina
- [Documentazione sulla votazione schermata del Valar Group](https://valargroup.gitbook.io/shielded-vote-docs) - il riferimento aggiornato per la catena di voto
- [Codice di voto e audit del Valar Group (GitHub)](https://github.com/valargroup/vote-sdk) - l’implementazione open source e i relativi audit

## Pagine correlate

- [Recupero di informazioni private](/zcash-tech/private-information-retrieval) - la tecnica di prova di non appartenenza alla base della prevenzione privata del doppio voto
- [Ironwood](/zcash-tech/ironwood) - il pool schermato i cui saldi determinano il peso del voto
- [zk-SNARKs](/zcash-tech/zk-snarks) - il sistema di prove alla base delle prove di saldo e ammissibilità
- [Pool schermati](/using-zcash/shielded-pools) - cos’è un saldo schermato e perché rimane nascosto
- [Panoramica sui finanziamenti e sulla governance di Zcash](/zcash-community/zcash-governance) - come questo segnale di consenso confluisce nel più ampio processo decisionale di Zcash
- [Shielded Labs](/zcash-organizations/shielded-labs) - uno dei cinque membri della multisig del coordinatore