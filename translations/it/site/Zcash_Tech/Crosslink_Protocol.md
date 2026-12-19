<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Protocollo Crosslink

Crosslink è una proposta di progettazione per la fase successiva del consenso di Zcash: un ibrido tra Proof-of-Work (PoW) e Proof-of-Stake (PoS). I miner continuano a produrre blocchi, mentre un gruppo di validatori che hanno messo in staking i propri fondi aggiunge un secondo livello che rende definitivi i blocchi. È sviluppato da Shielded Labs.

> **Stato:** Crosslink è una proposta. Non è attivo sulla mainnet di Zcash e dovrebbe prima passare attraverso il processo standard di governance di Zcash. Oggi è in funzione su Shielded Labs' Feature Net, una rete di test pubblica.

## In breve

| | |
|---|---|
| **Cos'è** | Un progetto ibrido PoW/PoS che combina PoW con un protocollo di tolleranza ai guasti bizantini (BFT) |
| **Garanzia principale** | Finalità garantita, fintanto che PoW o PoS rimane sicuro |
| **Due registri** | Un registro finalizzato (`LOG_fin`) e un registro a latenza inferiore (`LOG_ba`) |
| **Meccanismo di sicurezza** | La modalità di sicurezza sospende l'attività economica se la finalità accumula troppo ritardo |
| **Chi lo sviluppa** | Shielded Labs, con partner come ZODL |
| **Dove è in funzione** | La Crosslink Feature Net (rete di test) |

## Perché un progetto ibrido

- **Minore dipendenza dall'hardware per il mining.** Lo staking consente a un numero maggiore di detentori di monete di contribuire alla sicurezza della rete, anziché affidarsi solo agli operatori di ASIC specializzati.
- **Maggiore sicurezza.** I validatori che hanno messo fondi in staking aggiungono protezione contro la riorganizzazione della catena e gli attacchi del 51%.
- **Consumo energetico inferiore.** Parte della sicurezza passa dal calcolo allo stake.
- **Un percorso graduale.** Un sistema ibrido è un primo passo verso il PoS puro. Consente a mining e staking di coesistere e limita i rischi mentre crescono lo stake dei validatori e la fiducia. Ethereum ha adottato un approccio simile in produzione.

![immagine](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Come funziona

Crosslink offre a Zcash due viste della stessa catena:

- **Registro finalizzato (`LOG_fin`).** Una volta che un blocco vi entra, non verrà annullato, fintanto che il protocollo BFT o la catena PoW rimane sicuro. Rimane operativo anche in caso di partizioni di rete, con una latenza poco più che doppia rispetto all'attuale blockchain di Zcash, a parità di conferme.
- **Registro a latenza inferiore (`LOG_ba`).** La vista rapida. Estende il registro finalizzato di non più di *L* blocchi e la sua sicurezza e latenza non sono peggiori di quelle attuali di Zcash. Nel progetto semplificato Crosslink 2* è una catena PoW.

![immagine](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizzatori.** I validatori detti finalizzatori approvano i blocchi sulla base di ZEC messi in staking. Gli staker delegano le monete a un finalizzatore, e i finalizzatori con più stake votano per finalizzare i blocchi. Nei documenti precedenti erano chiamati notai. Le prime fasi usano un insieme fisso; nelle fasi successive vengono eletti in base allo stake.

**Crosslink 2.** Questo progetto semplificato riunisce i proponenti BFT e i miner. Ciò comporta meno modifiche strutturali e consente un livello BFT «fittizio», che facilita la prototipazione e la distribuzione.

### Modalità di sicurezza

Se il registro finalizzato rimane indietro rispetto al registro a latenza inferiore di più di *L* blocchi, Crosslink entra in **Modalità di sicurezza**. La produzione di blocchi PoW continua, quindi la sicurezza di base è garantita, ma l'attività economica viene sospesa finché la finalità non recupera il ritardo. Questo impedisce al registro rapido di avanzare troppo rispetto a ciò che è definitivo e consente il recupero dopo eventi eccezionali, come un grave attacco.

## Un'analogia

![immagine](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Un servizio di consegna pacchi emette due documenti per una consegna. La **scansione di tracciamento** compare rapidamente e viene talvolta corretta. La **ricevuta di consegna firmata** arriva più tardi, ma una volta emessa nessuno la mette in discussione. Il registro a latenza inferiore è la scansione, mentre il registro finalizzato è la ricevuta. La Modalità di sicurezza è come il deposito che si rifiuta di pagare sulla base delle sole scansioni quando le ricevute firmate non arrivano più.

## A che punto è Crosslink

Crosslink è ancora una proposta. Shielded Labs' [FAQ sui crosslink](https://shieldedlabs.net/crosslink-faq/) afferma che «dovrebbe passare attraverso il processo standard di governance di Zcash» prima di poter essere attivato sulla mainnet.

Ciò che esiste oggi è la **Feature Net**: una rete di test gestita da Shielded Labs, con una propria moneta di test, cTAZ, dove chiunque può fare mining, mettere fondi in staking e gestire un finalizzatore. È basata sul repository GitHub [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases), che include librustzcash, e vengono pubblicate nuove versioni numerate ogni poche settimane. La versione 16 era l'ultima versione stabile il 2 November 2026, mentre la versione 17 era in pre-release il 5 November, con un aggiornamento di rete Feature Net programmato.

Ogni versione parte come proof-of-work semplice e attiva Crosslink per fasi: prima lo staking, poi il primo gruppo di finalizzatori e infine la finalità BFT. Le altezze esatte dei blocchi cambiano da una versione all'altra, quindi leggi le note di rilascio prima di partecipare.

L'attivazione di Crosslink sulla mainnet richiederebbe anche modifiche al consenso (definizione della distribuzione dello stake e aggiornamento delle regole di rete per il consenso ibrido), una struttura delle ricompense rivista e un'attivazione graduale. Il prototipo precedente si trova in [repository di zebra-crosslink](https://github.com/ShieldedLabs/zebra-crosslink) e [il suo libro](https://shieldedlabs.github.io/zebra-crosslink/). Il progetto attuale si trova in [Libro dei collegamenti incrociati](https://shieldedlabs.github.io/crosslink_book/).

Per provarlo, segui la guida [Rete di test della funzionalità Crosslink](/guides/crosslink-feature-net). Per osservare la rete senza eseguire nulla, apri la scheda Crosslink su [Strumenti di ZecHub](https://zechub.wiki/tools?tool=crosslink).

## Cosa significa per i miner

Con il tempo, una quota crescente della ricompensa dei blocchi andrebbe agli staker, quindi i miner PoW guadagnerebbero meno. Il progetto introduce questa modifica gradualmente, dando ai miner il tempo di adattarsi, ad esempio partecipando allo staking o ricoprendo altri ruoli nella rete. Il PoW non scompare: il mining continua anche in Modalità di sicurezza.

## Errori comuni

- **Considerarlo già attivo.** È una proposta con una rete di test, non una regola della mainnet.
- **Presumere che il PoS sostituisca il mining.** È un sistema ibrido. La produzione di blocchi PoW continua insieme alla convalida tramite staking.
- **Interpretare la finalità come conferma più rapida.** La finalità aggiunge protezione dagli annullamenti, non velocità. Il registro a latenza inferiore è la vista rapida.
- **Confondere i due registri.** `LOG_ba` non è una catena separata: estende il registro finalizzato di al massimo *L* blocchi.

## Pagine correlate

- [Rete di test delle funzionalità Crosslink](/guides/crosslink-feature-net): installa l'app desktop, delega stake a un finalizzatore e controlla la tua posizione.
- [Nodo completo Zebra](/zcash-tech/zebra-full-node): il client in cui è prevista l'integrazione di Crosslink 2*.
- [Nodi completi](/zcash-tech/full-nodes): come i nodi convalidano oggi le regole di consenso.
- [Aggiornamenti della rete](/start-here/network-upgrades): come le modifiche alle regole di consenso vengono introdotte nella rete.
- [Politica monetaria di Zcash](/start-here/zcash-monetary-policy): la struttura delle ricompense dei blocchi che Crosslink ridistribuirebbe.

## Risorse

- [Crosslink: Rete di funzionalità incentivata (Forum della comunità Zcash)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink su Shielded Labs](https://shieldedlabs.net/crosslink/) e [Rilasci di Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Il libro Crosslink](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>