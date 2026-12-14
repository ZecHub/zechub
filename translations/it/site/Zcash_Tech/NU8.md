<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# NU8, spiegato in modo semplice

*Nuove serrature per la casa Zcash*

> **Stato al 11 dicembre 2026:** NU8 è ancora una bozza. [ZIP 280](https://zips.z.cash/zip-0280) ha lo stato di bozza. Fissa l’altezza di attivazione su Testnet al blocco 4,726,000 e lascia aperta l’altezza di attivazione su Mainnet. I dettagli possono cambiare prima del rilascio dell’aggiornamento.

## In breve

- NU8 è il prossimo aggiornamento di rete Zcash [](/start-here/network-upgrades). Serve a preparare Zcash ai computer quantistici.
- ZEC trasparente ottiene un nuovo tipo di indirizzo. Gli ZEC inviati lì possono essere spesi solo con **Bonsai**, una firma basata su funzioni hash.
- La pool **Sapling** diventa accessibile solo in uscita. Puoi ancora spendere e spostare gli ZEC Sapling, ma non puoi più aggiungervi nuovi ZEC.
- Le transazioni adottano un nuovo formato, **v7**. I formati precedenti continuano a funzionare.
- I blocchi restano di 25 secondi. Non è ancora stata fissata una data di attivazione su Mainnet.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, and draft specifications with no Mainnet date as of December 11, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## A chi è rivolto

- A chi è alle prime armi, ha letto "NU8" o "Zcash resistente ai computer quantistici" nelle notizie e vuole una spiegazione breve
- A chi tiene ZEC su un indirizzo trasparente, un indirizzo Sapling o un portafoglio hardware
- A chi scrive o modera e ha bisogno di una pagina da condividere

<br/>

## La casa Zcash

Immagina Zcash come una casa con tre porte.

- **La vetrina di vetro** è il lato trasparente. Gli indirizzi trasparenti (`t`) funzionano come quelli di Bitcoin e chiunque può guardare al loro interno. Secondo le stime della stampa, lì ci sono circa 7,45 milioni di ZEC le cui chiavi pubbliche sono già esposte ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **La porta laterale** è [Sapling](/zcash-tech/sapling), la pool schermata più vecchia.
- **La cassaforte** è [Ironwood](/zcash-tech/ironwood), la pool schermata più recente. Le sue note potranno trasferirsi a un futuro protocollo post-quantistico.

Un grande computer quantistico potrebbe un giorno forzare le vecchie serrature, perché si basano sulla matematica delle curve ellittiche. Oggi non esiste una macchina del genere. Zcash gli sviluppatori preferiscono cambiare le serrature per tempo, prima che qualcuno provi ad aprire la porta.

<br/>

## Cosa cambia NU8

### Una nuova serratura per la vetrina

Oggi per spendere uno ZEC trasparente serve una firma ECDSA. Un computer quantistico potrebbe falsificarla. NU8 introduce un nuovo tipo di indirizzo, i cui ZEC si spendono con **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai si basa solo su funzioni hash e i ricercatori non conoscono attacchi quantistici rapidi contro una buona funzione hash. Un portafoglio hardware può firmare con questo metodo in pochi secondi. Le regole per integrarlo in Zcash sono contenute in [ZIP 273](https://zips.z.cash/zip-0273).

I vecchi ZEC trasparenti continuano a funzionare e si spendono come oggi. Solo gli ZEC inviati al nuovo tipo di indirizzo ottengono la nuova protezione, quindi dovrai spostare i tuoi ZEC quando i portafogli la supporteranno.

La progettazione di Bonsai è ancora in fase di revisione e non è stata sottoposta a un audit di sicurezza indipendente.

### Sapling diventa accessibile solo in uscita

Dopo NU8 non si potrà più aggiungere nulla alla pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Potrai ancora spendere gli ZEC Sapling, inviarli tra indirizzi Sapling e trasferirli su Ironwood o altrove. I miner non potranno più ricevere ricompense di blocco in Sapling.

Il motivo è che le note Sapling non potranno essere recuperate dopo una violazione quantistica. Chiudere l’ingresso impedisce alla pool di crescere e permette agli sviluppatori di concentrarsi su Ironwood. Zcash lo ha già fatto in passato. Sprout è stata chiusa a nuovi ZEC in Canopy e Orchard in NU6.3.

I tuoi ZEC Sapling non sono bloccati.

### Un nuovo formato per le transazioni, v7

Una transazione è come una scatola per spedizioni con vari scomparti. Il formato v7 ([ZIP 248](https://zips.z.cash/zip-0248)) include un elenco concordato di scomparti; in seguito gli sviluppatori potranno aggiungerne di nuovi senza riprogettare la scatola. I formati v5 e v6 restano validi e i nodi accettano tutti e tre i formati.

### Altri dettagli

- ZIP 280 elenca anche le regole per rimuovere il Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), per le commissioni esplicite ([ZIP 2002](https://zips.z.cash/zip-2002)) e per una modifica ai finanziamenti ([ZIP 1018](https://zips.z.cash/zip-1018)). Quest’ultima crea una nuova cassetta di sicurezza per un futuro fondo dedicato allo sviluppo e alla difesa legale e trasferisce 50.000 ZEC dei fondi di Zcash Community Grants nel Network Sustainability Mechanism.
- Gli sviluppatori identificano l’aggiornamento tramite l’ID del ramo di consenso, `0x42E13092`.

<br/>

## Cosa non fa NU8

- Non rende le pool schermate completamente post-quantistiche. Questa pool arriverà in una fase successiva e NU8 prepara il terreno.
- Mantiene i blocchi di 25 secondi, la velocità stabilita da [NU7](/zcash-tech/nu7) il 6 novembre 2026. L’idea di blocchi da 20 secondi è stata abbandonata.
- Non ha una data per Mainnet. L’altezza di attivazione verrà fissata in ZIP 280 quando le specifiche saranno definitive.

<br/>

## Cosa devi fare

### Se detieni ZEC

Per ora, nulla. Quando sarà disponibile un aggiornamento del portafoglio con il supporto per NU8 e sarà fissata l’altezza di attivazione:

1. Aggiorna il portafoglio.
2. Sposta gli ZEC trasparenti al tuo nuovo indirizzo post-quantistico.
3. Sposta gli ZEC Sapling su Ironwood usando lo strumento di migrazione offerto dal portafoglio.

I vecchi ZEC restano spendibili, quindi non c’è fretta.

### Se sviluppi un portafoglio

Prima fase: aggiungi l’ID del ramo NU8 e verifica l’altezza di attivazione usando varie fonti indipendenti, ad esempio due su tre. Seconda fase, dopo la pubblicazione delle specifiche definitive: ricezione sui nuovi indirizzi, saldi, firma, firmware Ledger e Keystone, strumenti di migrazione e protezione dal riutilizzo delle chiavi monouso.

### Se gestisci un exchange o una pool di mining

Non sarà più possibile pagare le ricompense di blocco a Sapling e non si potranno più schermare nuovi ZEC in Sapling. Preparati a usare Ironwood o indirizzi di pagamento trasparenti, oltre al nuovo tipo di indirizzo quando le specifiche saranno definitive.

<br/>

## Il sondaggio tra i detentori di ZEC

Un sondaggio indipendente tra i detentori di ZEC si è svolto dal 5 dicembre fino alle 8:00 EST dell’8 dicembre 2026 (l’[annuncio](https://x.com/ZakuraZcash/status/2129364079995478024) è arrivato da Zakura). Ha posto tre domande: firme basate su hash per le transazioni trasparenti, una sospensione temporanea di Ironwood nel caso in cui venga dimostrata una vulnerabilità e la disattivazione dei depositi in Sapling. Hanno partecipato circa 1,63 milioni di ZEC e ogni risposta ha ottenuto oltre il 99,5% di "sì" ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Il sondaggio non è vincolante. ZODL ha sostenuto gli obiettivi di tutte e tre le misure, ma non ha appoggiato il sondaggio in sé. Inoltre, osserva che i depositi in Sapling sono già inclusi nell’ambito della bozza NU8 (la posizione di [ZODL sul Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Gli sviluppatori coordinano l’aggiornamento tramite gli ZIP. La sospensione di Ironwood era solo una domanda del sondaggio relativa a un’emergenza e NU8 non dispone di un simile interruttore. Consulta [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Errori comuni

- **"NU8 rende tutta Zcash resistente ai computer quantistici."** Copre il lato trasparente e avvia la chiusura di Sapling. Una pool schermata completamente post-quantistica arriverà in una fase successiva.
- **"Il mio vecchio indirizzo t diventa sicuro da solo."** La protezione si applica solo agli ZEC spostati su un nuovo indirizzo post-quantistico.
- **"I miei ZEC Sapling verranno bloccati."** La spesa e la migrazione continueranno a funzionare dopo NU8.
- **"Il sondaggio ha deciso NU8."** Il sondaggio non era vincolante. Gli ZIP e gli sviluppatori definiscono l’aggiornamento.
- **"Bonsai è ZIP 248."** Bonsai è ZIP 274. ZIP 248 è il formato delle transazioni.
- **"I blocchi torneranno a essere più veloci."** I blocchi restano di 25 secondi.

<br/>

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| NU8 | Il prossimo aggiornamento di rete Zcash, definito in ZIP 280 |
| Post-quantum | Progettato per resistere agli attacchi di un grande computer quantistico |
| Bonsai | Uno schema di firma basato su funzioni hash, per gli ZEC trasparenti (ZIP 274) |
| Transparent address | Un indirizzo pubblico, che inizia con `t` e funziona come un indirizzo Bitcoin |
| Sapling | La pool schermata più vecchia, che diventerà accessibile solo in uscita |
| Ironwood | La pool schermata più recente, dove si trovano le ZEC private |
| v7 transaction | Il nuovo formato delle transazioni introdotto da ZIP 248 |
| Consensus branch ID | Il numero che identifica un insieme di regole di rete |

<br/>

## Risorse

- [ZIP 280: distribuzione dell’aggiornamento di rete NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: protocollo trasparente post-quantistico](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, uno schema di firma trasparente post-quantistico](https://zips.z.cash/zip-0274)
- [ZIP 219: disattivazione dell’aggiunta di nuovi valori alla pool dei valori della chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: formato estensibile per le transazioni](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: posizione di ZODL sul sondaggio indipendente tra i detentori di ZEC](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: annuncio del sondaggio tra i detentori di ZEC su X (5 dicembre 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: i detentori di Zcash sostengono gli aggiornamenti post-quantistici con un voto quasi unanime (8 dicembre 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: i detentori di Zcash sostengono tre misure per la sicurezza quantistica](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: gli sviluppatori di Zcash presentano Bonsai (dicembre 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Pagine correlate

- [NU7](/zcash-tech/nu7)
- [Bonsai, spiegato in modo semplice](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash è post-quantistico?](/zcash-tech/is-zcash-post-quantum)
- [Sicurezza post-quantistica](/zcash-tech/post-quantum-security)
- [Voto schermato dei detentori di ZEC](/zcash-tech/shielded-coinholder-voting)
- [Aggiornamenti di rete Zcash](/start-here/network-upgrades)

_Scritto da [Olly Okeev](https://x.com/OllyOkeev) per ZecHub._
