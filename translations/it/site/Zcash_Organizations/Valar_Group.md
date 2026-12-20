# Valar Group

**Valar Group** è un gruppo indipendente di ingegneria che lavora sullo scaling di Zcash e sulla governance privata per i detentori di ZEC. I suoi progetti principali sono Shielded Vote, un sistema privato di voto dei detentori di coin, e [Zakura](/zcash-tech/zakura-node), un nodo completo di Zcash che co-guida insieme a Progetto Tachyon.

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## In breve

| | |
|---|---|
| **Guidato da** | Dev Ojha, cofondatore di Osmosis |
| **Ambito** | Governance privata dei detentori di coin, software per nodi completi, sincronizzazione dei wallet e scaling della rete |
| **Progetti principali** | Shielded Vote, Zakura, recupero privato delle informazioni (PIR) |
| **Collabora con** | Progetto Tachyon, ZODL, il Zcash Foundation e Shielded Labs |

Valar Group opera come contributore indipendente e non è proprietario del protocollo. Le modifiche al protocollo Pro passano comunque attraverso ZIP, implementazione, revisione e consultazione della community. Il suo ruolo consiste nel progettare, realizzare e pubblicare i sistemi che rendono pratici questi processi.

## Shielded Vote

Zcash non dispone di una governance on-chain automatica. I sondaggi tra i detentori di coin sono segnali consultivi che alimentano un processo più ampio di consenso approssimativo. Valar Group ha realizzato **Shielded Vote** per consentire ai detentori di votare usando saldi schermati, senza rivelare chi sono o quanto possiedono.

In breve, funziona così:

- **Un ZEC, un voto.** Ogni Ironwood ZEC detenuto all’altezza dello snapshot vale un voto. Gli elettori dimostrano di detenere un saldo non speso a quell’altezza e creano una nota di voto controllata da una chiave di governance separata.
- **Importi cifrati.** Ogni voto viene suddiviso in 16 quote cifrate e inviato ai server di invio in momenti casuali, così da impedire di collegare un voto alle note sottostanti. Gli importi vengono sommati con la cifratura omomorfica.
- **Prove private.** Si usa il recupero privato delle informazioni per dimostrare che una nota non era stata spesa senza rivelarne il nullifier. Il post sul forum afferma che il componente PIR è stato sottoposto a un audit da Zellic.
- **Controllo condiviso.** Nel design proposto, una multisig di coordinamento con 2 rappresentanti su 5 di Progetto Tachyon, il Zcash Foundation, ZODL, Shielded Labs e Valar Group crea i turni di voto e ammette i validatori. Almeno 10 validatori eseguono la chain e detengono quote della chiave di decrittazione; per decrittare il risultato finale è necessaria una soglia di due terzi di loro, così nessuna singola parte può leggere i singoli voti.

### Il sondaggio NU7

Il sistema di Valar Group ha gestito il sondaggio tra i detentori di coin di NU7 nel 2026. Potevano votare solo i ZEC spendibili in Ironwood allo snapshot del 24 August, e le votazioni si sono svolte dal 25 August al 14 September. Hanno partecipato quasi 2.4 milioni dei circa 3.6 milioni di ZEC idonei, superando la soglia di partecipazione di 1 milione di ZEC. Consulta [Votazione dei detentori di monete schermate](/zcash-tech/shielded-coinholder-voting) per sapere cosa ha deciso il sondaggio e come partecipare.

## Zakura

**Zakura** è un nodo completo di Zcash basato sul codebase di Zebra e compatibile con le sue regole di consenso. Valar Group e Progetto Tachyon lo co-guidano. La versione 1.0.0 è stata rilasciata il 15 July 2026, prima della fine del ciclo di vita di zcashd il 18 July. Supporta Ironwood, offre una modalità di compatibilità che segue l’interfaccia di zcashd e può avviarsi da uno snapshot. Consulta [Nodo Zakura](/zcash-tech/zakura-node) per le funzionalità e la configurazione, e [Nodi completi](/zcash-tech/full-nodes) per sapere come si confronta con Zebra.

## Recupero privato delle informazioni

I wallet schermati devono eseguire la scansione di molti dati della chain. Valar Group sviluppa servizi e librerie PIR affinché un wallet possa recuperare le prove necessarie senza scaricare interi insiemi di nullifier e senza rivelare quali note gli interessano. La PIR è una componente fondamentale di Shielded Vote e punta, più in generale, a velocizzare la sincronizzazione privata dei wallet.

## Ironwood

Dopo la vulnerabilità Orchard, Progetto Tachyon, Valar Group e ZODL hanno contribuito a definire l’architettura di [Ironwood](/zcash-tech/ironwood), hanno scritto le sue regole di consenso e svolto il lavoro di verifica formale. Hanno partecipato anche Shielded Labs e il Zcash Foundation, e la Foundation ha implementato Ironwood in Zebra.

## Pagine correlate

- [Nodo Zakura](/zcash-tech/zakura-node): il nodo completo che Valar Group co-guida
- [Votazione dei detentori di monete schermate](/zcash-tech/shielded-coinholder-voting): come funzionano i sondaggi e come votare
- [Progetto Tachyon](/zcash-tech/project-tachyon): l’iniziativa di scaling con cui collabora Valar Group
- [Shielded Labs](/zcash-organizations/shielded-labs): una delle cinque organizzazioni nella multisig di Shielded Vote
- [ZODL](/zcash-organizations/zodl): un’altra organizzazione nella multisig di Shielded Vote

## Fonti

- [La catena di voto dei detentori di monete](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash Community Forum, August 2026
- [Rapporto Zcash del Q3: Zakura viene lanciato, l’offerta di Privacy Pool torna al 29%](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs