<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# NU8, spiegato in modo semplice

*Nuove serrature per la casa Zcash*

> **Stato al 19 dicembre 2026:** NU8 è stato attivato su Mainnet al blocco **3,685,000** il 17 dicembre 2026 alle 03:33 UTC (la sera del 16 dicembre nei fusi orari degli Stati Uniti). [ZIP 280](https://zips.z.cash/zip-0280) ha fissato questa altezza il 13 dicembre 2026; ha ancora lo stato di bozza. NU8 è stato attivato su Testnet al blocco 4,726,000.

## In breve

- NU8 è l'ultimo Zcash [aggiornamento di rete](/start-here/network-upgrades). Serve a preparare Zcash ai computer quantistici.
- ZEC trasparente riceve un nuovo tipo di indirizzo. Le monete inviate lì possono essere spese solo con **Bonsai**, una firma basata su funzioni hash.
- La pool **Sapling** diventa solo in uscita. Puoi continuare a spendere e trasferire le monete Sapling, ma non sarà più possibile aggiungervi monete nuove.
- Le transazioni ricevono un nuovo formato, **v7**. I formati precedenti continuano a funzionare.
- I blocchi restano di 25 secondi. NU8 è stato attivato su Mainnet al blocco 3,685,000 il 17 dicembre 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## A chi è rivolto

- A chi si avvicina per la prima volta e ha letto "NU8" o "Zcash resistente ai computer quantistici" nelle notizie e vuole una spiegazione breve
- A chi tiene ZEC su un indirizzo trasparente, un indirizzo Sapling o un portafoglio hardware
- A chi scrive o modera e ha bisogno di una pagina da condividere

<br/>

## La casa Zcash

Immagina Zcash come una casa con tre porte.

- **La vetrina** è il lato trasparente. Gli indirizzi trasparenti di `t` funzionano come quelli di Bitcoin e chiunque può guardare all'interno. Secondo le stime riportate dalla stampa, lì ci sono circa 7,45 milioni di ZEC le cui chiavi pubbliche sono già esposte ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **La porta laterale** è [Sapling](/zcash-tech/sapling), la pool schermata più vecchia.
- **La cassaforte** è [Ironwood](/zcash-tech/ironwood), la pool schermata più recente. Le sue note potranno essere trasferite a un futuro protocollo post-quantistico.

Un grande computer quantistico potrebbe un giorno scassinare le vecchie serrature, perché si basano sulla matematica delle curve ellittiche. Oggi non esiste una macchina del genere. Zcash gli sviluppatori preferiscono cambiare le serrature in anticipo, prima che qualcuno provi ad aprirle.

<br/>

## Cosa cambia con NU8

### Una nuova serratura per la vetrina

Oggi una moneta trasparente viene spesa con una firma ECDSA. Un computer quantistico potrebbe falsificarla. NU8 introduce un nuovo tipo di indirizzo, le cui monete vengono spese con **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai si basa solo su funzioni hash e i ricercatori non conoscono attacchi quantistici rapidi contro una buona funzione hash. Un portafoglio hardware può firmare con questo metodo in pochi secondi. Le regole per integrarlo in Zcash sono definite in [ZIP 273](https://zips.z.cash/zip-0273).

Le vecchie monete trasparenti continuano a funzionare e si spendono come oggi. Solo le monete inviate al nuovo tipo di indirizzo ricevono la nuova protezione, quindi le persone dovranno trasferirle quando i portafogli offriranno il supporto.

Il design di Bonsai è ancora in fase di revisione e non è stato sottoposto a un audit di sicurezza indipendente.

### Sapling diventa solo in uscita

Dopo NU8 non sarà più possibile aggiungere nuovi fondi alla pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Puoi ancora spendere le monete Sapling, inviarle tra indirizzi Sapling e trasferirle a Ironwood o altrove. I miner non potranno più ricevere ricompense dei blocchi in Sapling.

Il motivo è che le note Sapling non possono essere recuperate dopo una violazione quantistica. Chiudere l'ingresso impedisce alla pool di crescere e permette agli sviluppatori di concentrarsi su Ironwood. Zcash lo ha già fatto in passato. Sprout è stata chiusa alle nuove monete in corrispondenza di Canopy, e Orchard in corrispondenza di NU6.3.

Le tue monete Sapling non sono congelate da NU8. Una proposta separata bloccherebbe tutte le spese Sapling dal 12 gennaio 2027. Non è ancora stata approvata. Consulta [Trasferire ZEC fuori da Sapling](/using-zcash/moving-out-of-sapling) per sapere cosa fare prima di allora.

### Un nuovo formato di transazione, v7

Una transazione è come una scatola per le spedizioni con vari scomparti. Il formato v7 ([ZIP 248](https://zips.z.cash/zip-0248)) prevede un elenco concordato di scomparti; gli sviluppatori potranno aggiungerne altri in seguito senza riprogettare la scatola. I formati v5 e v6 restano validi e i nodi accettano tutti e tre.

### Altri dettagli

- ZIP 280 elenca anche le regole per rimuovere il Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), le commissioni esplicite ([ZIP 2002](https://zips.z.cash/zip-2002)) e una modifica ai finanziamenti ([ZIP 1018](https://zips.z.cash/zip-1018)) che crea una nuova cassaforte per un futuro fondo destinato allo sviluppo e alla difesa legale e trasferisce 50.000 ZEC dei fondi di Zcash Community Grants al Network Sustainability Mechanism.
- Gli sviluppatori identificano l'aggiornamento tramite il suo ID del ramo di consenso, `0x42E13092`.

<br/>

## Cosa non fa NU8

- Non rende le pool schermate completamente post-quantistiche. Questa pool arriverà in una fase successiva e NU8 prepara il terreno.
- Mantiene i blocchi a 25 secondi, la velocità impostata da [NU7](/zcash-tech/nu7) il 6 novembre 2026. L'idea dei blocchi da 20 secondi è stata abbandonata.

<br/>

## Cosa devi fare

### Se possiedi ZEC

Per ora, niente. Quando il tuo portafoglio pubblicherà un aggiornamento con il supporto per NU8:

1. Aggiorna il portafoglio.
2. Trasferisci le monete trasparenti al tuo nuovo indirizzo post-quantistico.
3. Trasferisci le monete Sapling a Ironwood con lo strumento di migrazione offerto dal tuo portafoglio.

Le vecchie monete trasparenti restano spendibili, quindi non c'è bisogno di affrettarsi. Sapling è diverso: è stato proposto un blocco delle spese dal 12 gennaio 2027, quindi [trasferisci le monete Sapling](/using-zcash/moving-out-of-sapling) prima di allora.

### Se sviluppi un portafoglio

NU8 è attivo su Mainnet, quindi l'ID del ramo e l'altezza di attivazione sono definiti. Aggiungi il supporto per ricevere su nuovi indirizzi, controllare i saldi e firmare, supportare Ledger e il firmware Keystone, gli strumenti di migrazione e la protezione dal riutilizzo delle chiavi monouso.

### Se gestisci un nodo

NU8 è attivo dal blocco 3,685,000. Le versioni del nodo senza supporto per NU8 su Mainnet sono state interrotte prima di quell'altezza e non sono più connesse alla rete, quindi aggiorna se non l'hai ancora fatto.

- **Zebra**: Preferisci [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (o 8.0.0). Entrambe rispettano NU8. Supportate fino al blocco 3,777,123 (circa il 12 gennaio 2027).
- **Zakura**: Preferisci [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (o 1.10.1 / 1.10.0). Tutte supportano NU8 su Mainnet. Il periodo di supporto termina intorno al blocco 3,728,739 (fine dicembre 2026).
- **lightwalletd**: Aggiorna a [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). La versione v0.6.3 e quelle precedenti non possono interpretare le transazioni V7 e smettono di sincronizzarsi al blocco 3,685,000.

### Se gestisci un exchange o una pool di mining

Le ricompense dei blocchi non possono più essere pagate a Sapling e non è più possibile schermare nuove monete in Sapling. Organizzati per usare Ironwood o indirizzi trasparenti per i pagamenti e per il nuovo tipo di indirizzo.

<br/>

## Il sondaggio tra i detentori di monete

Un sondaggio indipendente tra i detentori di monete si è svolto dal 5 dicembre fino alle 08:00 EST dell'8 dicembre 2026 (l'[annuncio](https://x.com/ZakuraZcash/status/2129364079995478024) è arrivato da Zakura). Ha posto tre domande: firme basate su hash per le transazioni trasparenti, una sospensione temporanea di Ironwood in caso di vulnerabilità dimostrata e la disattivazione dei depositi in Sapling. Hanno partecipato circa 1,63 milioni di ZEC e ogni proposta ha ricevuto oltre il 99,5% di risposte "sì" ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Il sondaggio non è vincolante. ZODL ha sostenuto gli obiettivi di tutte e tre le misure senza approvare il sondaggio in sé, e osserva che i depositi in Sapling sono già inclusi nella bozza dell'ambito di NU8 (la posizione di [ZODL sul Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Gli sviluppatori coordinano l'aggiornamento tramite le ZIP. La sospensione di Ironwood era solo una domanda del sondaggio per un'emergenza e NU8 non dispone di un interruttore del genere. Consulta [Voto dei detentori di monete schermate](/zcash-tech/shielded-coinholder-voting).

<br/>

## Errori comuni

- **"NU8 rende tutto Zcash resistente ai computer quantistici."** Copre il lato trasparente e avvia la chiusura di Sapling. Una pool schermata completamente post-quantistica arriverà in una fase successiva.
- **"Il mio vecchio indirizzo t diventa sicuro da solo."** La protezione riguarda solo le monete trasferite a un nuovo indirizzo post-quantistico.
- **"NU8 ha congelato le mie monete Sapling."** È ancora possibile spendere e migrare dopo NU8. Una sospensione dal 12 gennaio 2027 è proposta separatamente e non è ancora stata decisa.
- **"Il sondaggio ha deciso NU8."** Il sondaggio non era vincolante. Sono le ZIP e gli sviluppatori a definire l'aggiornamento.
- **"Bonsai è ZIP 248."** Bonsai è ZIP 274. ZIP 248 riguarda il formato delle transazioni.
- **"I blocchi tornano a essere più veloci."** I blocchi restano di 25 secondi.

<br/>

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| NU8 | L'ultimo aggiornamento di rete di Zcash (attivato su Mainnet al blocco 3,685,000), definito in ZIP 280 |
| Post-quantum | Progettato per resistere agli attacchi di un grande computer quantistico |
| Bonsai | Uno schema di firma basato su funzioni hash, per monete trasparenti (ZIP 274) |
| Transparent address | Un indirizzo pubblico, che inizia con `t` e funziona come un indirizzo Bitcoin |
| Sapling | La pool schermata più vecchia, che diventa solo in uscita |
| Ironwood | La pool schermata più recente, destinata alle transazioni private di ZEC |
| v7 transaction | Il nuovo formato di transazione definito da ZIP 248 |
| Consensus branch ID | Il numero che identifica un insieme di regole della rete |

<br/>

## Risorse

- [ZIP 280: implementazione dell'aggiornamento di rete NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: protocollo trasparente post-quantistico](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, uno schema di firma trasparente post-quantistico](https://zips.z.cash/zip-0274)
- [ZIP 219: disattivazione dell'aggiunta di nuovi fondi alla pool del valore della chain Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: formato di transazione estensibile](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: posizione di ZODL sul sondaggio indipendente tra i detentori di monete](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: annuncio del sondaggio tra i detentori di monete su X (5 dicembre 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: i detentori di Zcash sostengono gli aggiornamenti post-quantistici con un voto quasi unanime (8 dicembre 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: i detentori di Zcash sostengono tre misure di sicurezza quantistica](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: gli sviluppatori di Zcash presentano Bonsai (dicembre 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Pagine correlate

- [NU7](/zcash-tech/nu7)
- [Bonsai, spiegato in modo semplice](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash è post-quantistico?](/zcash-tech/is-zcash-post-quantum)
- [Sicurezza post-quantistica](/zcash-tech/post-quantum-security)
- [Voto dei detentori di monete schermate](/zcash-tech/shielded-coinholder-voting)
- [Zcash aggiornamenti di rete](/start-here/network-upgrades)

_Scritto da [Olly Okeev](https://x.com/OllyOkeev) per ZecHub._
