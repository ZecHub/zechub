<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# Protocollo Crosslink

Crosslink è un progetto proposto per la prossima fase del consenso di Zcash: un ibrido di Proof-of-Work (PoW) e Proof-of-Stake (PoS). I miner continuano a produrre blocchi e un gruppo di validatori con stake aggiunge un secondo livello che rende definitivi i blocchi. È sviluppato da Shielded Labs.

> **Stato:** Crosslink è una proposta. Non è attivo sulla mainnet di Zcash e dovrebbe prima seguire il processo di governance standard di Zcash. Oggi funziona sulla Feature Net di Shielded Labs, una rete di test pubblica.

## In breve

| | |
|---|---|
| **Cos'è** | Un progetto ibrido PoW/PoS che combina il PoW con un protocollo di tolleranza agli errori bizantini (BFT) |
| **Garanzia principale** | Finalità garantita finché PoW o PoS rimane sicuro |
| **Due registri** | Un registro finalizzato (`LOG_fin`) e un registro a latenza inferiore (`LOG_ba`) |
| **Meccanismo di sicurezza** | La modalità di sicurezza sospende l'attività economica se la finalità resta troppo indietro |
| **Suddivisione delle ricompense (proposta attuale)** | 40% miner / 40% PoS (36% staker, 4% finalizer) / 20% Dev Fund |
| **Chi lo sviluppa** | Shielded Labs, con partner quali ZODL |
| **Dove funziona** | La Feature Net di Crosslink (rete di test) |

## Perché un progetto ibrido

- **Minore dipendenza dall'hardware di mining.** Lo staking consente a più detentori di monete di contribuire alla sicurezza della rete, anziché soltanto agli operatori di ASIC specializzati.
- **Sicurezza più forte.** I validatori con stake aggiungono protezione contro la riorganizzazione della chain e gli attacchi del 51%.
- **Minore consumo energetico.** Una parte della sicurezza passa dal calcolo allo stake.
- **Un percorso graduale.** Un sistema ibrido è un primo passo verso il PoS puro. Permette a mining e staking di coesistere e limita il rischio mentre lo stake dei validatori e la fiducia crescono. Ethereum ha adottato un approccio simile in produzione.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Come funziona

Crosslink offre a Zcash due viste della stessa chain:

- **Registro finalizzato (`LOG_fin`).** Quando un blocco vi è incluso, non verrà annullato, finché il protocollo BFT o la chain PoW resta sicuro. Rimane attivo anche durante le partizioni di rete, con una latenza di poco più del doppio rispetto alla blockchain attuale di Zcash per conferme equivalenti.
- **Registro a latenza inferiore (`LOG_ba`).** La vista rapida. Estende il registro finalizzato di non più di *L* blocchi e la sua sicurezza e latenza non sono peggiori di quelle di Zcash oggi. Nel progetto semplificato Crosslink 2* è una chain PoW.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer.** I validatori chiamati finalizer approvano i blocchi in base agli ZEC in stake. Gli staker delegano monete a un finalizer e i finalizer con più stake votano per finalizzare i blocchi. I documenti meno recenti li chiamano notai. Le prime fasi usano un insieme fisso, mentre le fasi successive li eleggono in base allo stake.

**Crosslink 2.** Questo progetto semplificato unifica i proponenti BFT con i miner. Ciò comporta meno modifiche strutturali e consente un livello BFT "fittizio", rendendo più semplice la prototipazione e il rilascio.

### Modalità di sicurezza

Se il registro finalizzato resta indietro rispetto al registro a latenza inferiore di più di *L* blocchi, Crosslink entra in **modalità di sicurezza**. La produzione di blocchi PoW continua, quindi la sicurezza di base resta garantita, ma l'attività economica si sospende finché la finalità non recupera. Questo evita che il registro rapido proceda molto oltre ciò che è definitivo e supporta il recupero da eventi eccezionali, come un attacco rilevante.

## Un'analogia

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Un servizio di consegna pacchi emette due documenti per una consegna. La **scansione di tracciamento** appare rapidamente e viene occasionalmente corretta. La **ricevuta di consegna firmata** arriva più tardi, ma quando esiste nessuno la contesta. Il registro a latenza inferiore è la scansione e il registro finalizzato è la ricevuta. La modalità di sicurezza equivale al deposito che rifiuta di effettuare pagamenti basandosi soltanto sulle scansioni mentre le ricevute firmate hanno smesso di arrivare.

## A che punto è Crosslink

Crosslink è ancora una proposta. Le FAQ [Crosslink di Shielded Labs](https://shieldedlabs.net/crosslink-faq/) affermano che "dovrebbe seguire il processo di governance standard di Zcash" prima di poter essere attivato sulla mainnet.

Ciò che esiste oggi è la **Feature Net**: una rete di test gestita da Shielded Labs, con una propria moneta di test, cTAZ, sulla quale chiunque può effettuare mining, staking e gestire un finalizer. [La versione 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), rilasciata il 1 ottobre 2026, è iniziata come semplice proof-of-work e ha attivato Crosslink in fasi: lo staking dal blocco 20.736, il primo elenco di finalizer acquisito al blocco 34.560 e la finalità BFT dal blocco 36.288. Le versioni successive aggiornano la stessa rete: [versione 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) all'altezza PoW 55.296, [versione 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 novembre 2026) all'altezza 165.000 e [versione 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 novembre 2026) al blocco 189.000. Le versioni [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 novembre), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 dicembre), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 dicembre) e [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 dicembre 2026) sono seguite sulla stessa rete senza nuove altezze di aggiornamento, ciascuna in grado di comunicare con i nodi della versione precedente. La versione 22 aggiorna il database del nodo al primo avvio, quindi esegui un backup prima dell'aggiornamento. Si arresta al blocco 342.376, attorno al 7 gennaio 2027. A partire dalla [versione 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), ogni versione smette di funzionare due settimane dopo il rilascio, quindi usa sempre la [versione più recente](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest).

Alcuni aspetti di questa pagina sono cambiati da quando è stata scritta:

- **Il ruolo qui chiamato notaio è chiamato finalizer** nel software e nelle note di rilascio di Shielded Labs. Gli staker delegano monete a un finalizer e i finalizer con più stake votano per finalizzare i blocchi.
- **Il codice è stato spostato.** Il repository zebra-crosslink è stato ritirato il 12 novembre 2026. Le versioni di Feature Net provengono da [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases) e il progetto è documentato nel libro [Crosslink](https://shieldedlabs.github.io/crosslink_book/).
- **Lo staking usa la pool Ironwood.** Le FAQ [Crosslink di ](https://shieldedlabs.net/crosslink-faq/) affermano ancora che i detentori effettuano lo staking da Orchard, ma Orchard è solo per la spesa da quando è stato attivato [Ironwood](/zcash-tech/ironwood), e Shielded Labs ha confermato che lo staking ora avviene da Ironwood. Gli staker rivelano soltanto l'entità del proprio stake, arrotondata a potenze di 10.
- **La suddivisione delle ricompense è fissa nella proposta attuale,** non viene introdotta gradualmente nel tempo: 40% ai miner, 40% alle ricompense proof-of-stake (suddivise 90/10 fra staker e finalizer, quindi 36% e 4%) e 20% al Dev Fund. Non vengono create nuove monete.
- **La tempistica della finalità non è stata decisa.** Qualcosa come 10 blocchi è un esempio ragionevole, ma Shielded Labs non si è impegnata su un numero. Crosslink è costruito prima di tutto come meccanismo di sicurezza; una finalità più rapida è gradita, ma secondaria.
- **Gli utenti gestiscono i finalizer che si comportano male.** Il progetto si basa sullo slashing attivato dagli utenti: gli utenti possono coordinare un hard fork che brucia tutto lo stake delegato a un finalizer che si comporta male, quindi gli staker condividono la responsabilità per il finalizer che scelgono. Shielded Labs ha predisposto una funzionalità nel proprio software per rendere semplice tale coordinamento.

Questi punti sono stati verificati con Shielded Labs nel dicembre 2026 e sono trattati anche in [una spiegazione sul forum esaminata da Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102).

Per provarlo, segui la guida [Crosslink Feature Net](/guides/crosslink-feature-net). Per osservare la rete senza eseguire nulla, apri la scheda Crosslink su [ZecHub strumenti](https://zechub.wiki/tools?tool=crosslink).

## Cosa significa per i miner

Nella proposta attuale, i miner riceverebbero il 40% di ogni ricompensa di blocco, con un altro 40% destinato alle ricompense proof-of-stake (36% agli staker, 4% ai finalizer) e il 20% al Dev Fund. Le ricompense provengono dall'emissione esistente, quindi il limite di 21 milioni rimane invariato. I miner continuano a produrre blocchi. Chiunque, inclusi i miner, può anche mettere in stake ZEC o gestire un finalizer. Il PoW stesso non scompare: anche in modalità di sicurezza, il mining continua.

## Errori comuni

- **Considerarlo attivo.** È una proposta con una rete di test, non una regola della mainnet.
- **Supporre che il PoS sostituisca il mining.** È un sistema ibrido. La produzione di blocchi PoW continua insieme alla validazione con stake.
- **Interpretare la finalità come una conferma più rapida.** La finalità aggiunge sicurezza contro gli annullamenti, non velocità. Il registro a latenza inferiore è la vista rapida.
- **Confondere i due registri.** `LOG_ba` non è una chain separata: estende il registro finalizzato di al massimo *L* blocchi.

## Pagine correlate

- [Crosslink Feature Net](/guides/crosslink-feature-net): installa l'app desktop, effettua lo staking verso un finalizer e verifica la tua posizione.
- [Zebra Full node](/zcash-tech/zebra-full-node): il client in cui è prevista l'integrazione di Crosslink 2*.
- [Full node](/zcash-tech/full-nodes): come i nodi convalidano oggi le regole di consenso.
- [Aggiornamenti di rete](/start-here/network-upgrades): come le modifiche alle regole di consenso raggiungono la rete.
- [Zcash Politica monetaria](/start-here/zcash-monetary-policy): la struttura delle ricompense di blocco che Crosslink ridistribuirebbe.

## Risorse

- [Crosslink: Feature Net incentivato (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink su Shielded Labs](https://shieldedlabs.net/crosslink/) e le versioni [Feature Net](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Il libro di Crosslink](https://shieldedlabs.github.io/crosslink_book/)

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
