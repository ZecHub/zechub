<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8 spiegato in modo semplice

*Nuove serrature per la casa di Zcash*

> **Situazione al 19 dicembre 2026:** NU8 si è attivato sulla mainnet al blocco **3.685.000** il 17 dicembre 2026 alle 03:33 UTC (la sera del 16 dicembre nei fusi orari statunitensi). [ZIP 280](https://zips.z.cash/zip-0280) ha fissato questa altezza il 13 dicembre 2026 ed è ancora in stato di bozza. NU8 si è attivato sulla testnet al blocco 4.726.000.

## In breve

- NU8 è l'ultimo [aggiornamento di rete](/start-here/network-upgrades) di Zcash. Serve a preparare Zcash all'avvento dei computer quantistici.
- La parte trasparente di ZEC introduce un nuovo tipo di indirizzo. Le monete inviate a questi indirizzi si possono spendere solo con **Bonsai**, una firma basata su funzioni di hash.
- La pool **Sapling** viene chiusa ai nuovi ingressi. Puoi ancora spendere e spostare le monete di Sapling, ma non puoi più farne entrare di nuove.
- Le transazioni hanno un nuovo formato, **v7**. I formati precedenti continuano a funzionare.
- L'intervallo tra i blocchi resta di 25 secondi. NU8 si è attivato sulla mainnet al blocco 3.685.000 il 17 dicembre 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## A chi si rivolge questa pagina

- A chi è agli inizi, ha letto nelle notizie di "NU8" o di "Zcash resistente ai computer quantistici" e vuole una spiegazione breve
- A chi conserva ZEC su un indirizzo trasparente, su un indirizzo Sapling o in un portafoglio hardware
- A chi scrive o modera e ha bisogno di un'unica pagina da linkare

<br/>

## La casa di Zcash

Immagina Zcash come una casa con tre porte.

- **La vetrina** è la parte trasparente. Gli indirizzi trasparenti di `t` funzionano come quelli di Bitcoin: chiunque può guardare all'interno. Secondo le stime della stampa, lì ci sono circa 7,45 milioni di ZEC le cui chiavi pubbliche sono già esposte ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **La porta laterale** è [Sapling](/zcash-tech/sapling), la pool schermata più vecchia.
- **La cassaforte** è [Ironwood](/zcash-tech/ironwood), la pool schermata più recente. Le sue note potranno essere trasferite in un futuro protocollo post-quantistico.

Un computer quantistico di grandi dimensioni potrebbe un giorno scassinare le vecchie serrature, perché si basano sulla matematica delle curve ellittiche. Oggi non esiste una macchina del genere. Gli sviluppatori di Zcash preferiscono cambiare le serrature in anticipo, finché nessuno prova ancora ad abbassare la maniglia.

<br/>

## Cosa cambia con NU8

### Una nuova serratura per la vetrina

Oggi, per spendere una moneta trasparente, serve una firma ECDSA. Un computer quantistico potrebbe falsificarla. NU8 aggiunge un nuovo tipo di indirizzo da cui puoi spendere le monete con **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai si basa unicamente su funzioni di hash e, per quanto ne sanno i ricercatori, non esistono attacchi quantistici rapidi contro una buona funzione di hash. Con un portafoglio hardware puoi firmare in pochi secondi. Le regole per integrarla in Zcash sono descritte in [ZIP 273](https://zips.z.cash/zip-0273).

Le vecchie monete trasparenti continuano a funzionare e puoi spenderle come prima. Solo le monete inviate al nuovo tipo di indirizzo beneficiano della nuova protezione, quindi dovrai spostarle quando i portafogli supporteranno questi indirizzi.

Il progetto di Bonsai è ancora in fase di revisione e non è ancora stato sottoposto a un audit di sicurezza indipendente.

### Sapling viene chiusa ai nuovi ingressi

Dopo NU8, non puoi più far entrare nuove monete nella pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Puoi ancora spendere le monete di Sapling, inviarle tra indirizzi Sapling e trasferirle fuori dalla pool, verso Ironwood o altrove. I miner non possono più ricevere le ricompense dei blocchi in Sapling.

Il motivo è che non sarebbe possibile recuperare le note di Sapling dopo un attacco quantistico riuscito. Chiudere l'ingresso impedisce alla pool di crescere e permette agli sviluppatori di concentrarsi su Ironwood. Zcash ha già fatto lo stesso in passato. Sprout è stata chiusa alle nuove monete con Canopy, e Orchard con NU6.3.

Le tue monete di Sapling non sono congelate.

### Un nuovo formato di transazione, v7

Una transazione è come una scatola da spedizione divisa in scomparti. Il formato v7 ([ZIP 248](https://zips.z.cash/zip-0248)) parte da un elenco concordato di scomparti, a cui gli sviluppatori potranno aggiungerne altri senza riprogettare la scatola. I formati v5 e v6 restano validi e i nodi accettano tutti e 3 i formati.

### Modifiche minori

- ZIP 280 elenca anche le regole per la rimozione del Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), le commissioni esplicite ([ZIP 2002](https://zips.z.cash/zip-2002)) e una modifica al finanziamento ([ZIP 1018](https://zips.z.cash/zip-1018)) che crea una nuova riserva vincolata per un futuro fondo di sviluppo e difesa legale e trasferisce 50.000 ZEC dai fondi di Zcash Community Grants al Network Sustainability Mechanism.
- Gli sviluppatori identificano l'aggiornamento con il suo ID del ramo di consenso, `0x42E13092`.

<br/>

## Cosa non fa NU8

- Non rende le pool schermate pienamente post-quantistiche. Una pool del genere arriverà in un secondo momento e NU8 prepara il terreno.
- Mantiene l'intervallo tra i blocchi a 25 secondi, come stabilito da [NU7](/zcash-tech/nu7) il 6 novembre 2026. L'idea di passare a blocchi ogni 20 secondi è stata abbandonata.

<br/>

## Cosa devi fare

### Se detieni ZEC

Per ora, niente. Quando sarà disponibile un aggiornamento del tuo portafoglio con supporto per NU8:

1. Aggiorna il tuo portafoglio.
2. Sposta le monete trasparenti sul tuo nuovo indirizzo post-quantistico.
3. Sposta le monete di Sapling su Ironwood con lo strumento di migrazione del tuo portafoglio.

Puoi ancora spendere le vecchie monete, quindi non c'è fretta.

### Se sviluppi un portafoglio

NU8 è attivo sulla mainnet, quindi l'ID del ramo e l'altezza di attivazione sono definitivi. Aggiungi il supporto per la ricezione sui nuovi indirizzi, i saldi, la firma e il firmware di Ledger e Keystone. Aggiungi anche strumenti di migrazione e misure che impediscano il riutilizzo delle chiavi monouso.

### Se gestisci un nodo

NU8 è attivo dal blocco 3.685.000. Le versioni del software dei nodi che non supportano NU8 sulla mainnet si sono fermate prima di quell'altezza e sono escluse dalla rete, quindi aggiorna il tuo nodo se non l'hai ancora fatto.

- **Zebra**: usa preferibilmente la versione [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (o la 8.0.0). Entrambe seguono le regole di NU8. Sono supportate fino al blocco 3.777.123 (circa il 12 gennaio 2027).
- **Zakura**: usa preferibilmente la versione [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (o la 1.10.1 / 1.10.0). Tutte supportano NU8 sulla mainnet. Il supporto termina intorno al blocco 3.728.739 (a fine dicembre 2026).
- **lightwalletd**: aggiorna alla versione [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). La v0.6.3 e le versioni precedenti non riescono a leggere le transazioni v7 e smettono di sincronizzarsi al blocco 3.685.000.

### Se gestisci un exchange o una pool di mining

Non puoi più ricevere le ricompense dei blocchi su Sapling né schermare nuove monete in Sapling. Predisponi indirizzi di pagamento Ironwood o trasparenti e prepara il supporto per il nuovo tipo di indirizzo.

<br/>

## Il sondaggio tra i detentori di monete

Un sondaggio indipendente tra i detentori di monete si è svolto dal 5 dicembre alle 8:00 EST dell'8 dicembre 2026 (l'[annuncio](https://x.com/ZakuraZcash/status/2129364079995478024) è arrivato da Zakura). Il sondaggio poneva 3 domande: se introdurre firme basate su funzioni di hash per le transazioni trasparenti, se sospendere temporaneamente Ironwood in caso di vulnerabilità accertata e se disabilitare i depositi in Sapling. Hanno partecipato circa 1,63 milioni di ZEC e i "sì" hanno superato il 99,5% per ogni domanda ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Il sondaggio non è vincolante. ZODL ha sostenuto gli obiettivi di tutte e 3 le misure, ma non il sondaggio in sé, e osserva che i depositi in Sapling rientrano già nell'ambito della bozza di NU8 ([la posizione di ZODL sul forum della comunità di Zcash](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Gli sviluppatori coordinano l'aggiornamento attraverso gli ZIP. La sospensione di Ironwood era solo una misura d'emergenza proposta nel sondaggio e NU8 non prevede un meccanismo per attivarla. Vedi [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Equivoci comuni

- **"NU8 rende tutto Zcash resistente ai computer quantistici."** L'aggiornamento riguarda la parte trasparente e avvia la chiusura di Sapling. Una pool schermata pienamente post-quantistica arriverà in un secondo momento.
- **"Il mio vecchio t-address diventa sicuro da solo."** Solo le monete che sposti su un nuovo indirizzo post-quantistico beneficiano della protezione.
- **"Le mie monete di Sapling verranno congelate."** Puoi ancora spenderle e migrarle dopo NU8.
- **"Il sondaggio ha deciso NU8."** Il sondaggio non era vincolante. A definire l'aggiornamento sono gli ZIP e gli sviluppatori.
- **"Bonsai è ZIP 248."** Bonsai è ZIP 274. ZIP 248 definisce il formato delle transazioni.
- **"I blocchi diventano di nuovo più rapidi."** L'intervallo tra i blocchi resta di 25 secondi.

<br/>

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| NU8 | L'ultimo aggiornamento di rete di Zcash (attivato sulla mainnet al blocco 3.685.000), definito in ZIP 280 |
| Post-quantum | Progettato per resistere agli attacchi di un computer quantistico di grandi dimensioni |
| Bonsai | Uno schema di firma basato su funzioni di hash per le monete trasparenti (ZIP 274) |
| Transparent address | Un indirizzo pubblico che inizia con `t` e funziona come un indirizzo Bitcoin |
| Sapling | La pool schermata più vecchia, che viene chiusa ai nuovi ingressi |
| Ironwood | La pool schermata più recente, che ospita gli ZEC privati |
| v7 transaction | Il nuovo formato di transazione definito in ZIP 248 |
| Consensus branch ID | Il numero che identifica un insieme di regole della rete |

<br/>

## Risorse

- [ZIP 280: attivazione dell'aggiornamento di rete NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: protocollo trasparente post-quantistico](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, uno schema di firma post-quantistico per la parte trasparente](https://zips.z.cash/zip-0274)
- [ZIP 219: blocco dell'aggiunta di nuovo valore alla pool di valore on-chain di Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: formato estensibile delle transazioni](https://zips.z.cash/zip-0248)
- [Forum della comunità di Zcash: la posizione di ZODL sul sondaggio indipendente tra i detentori di monete](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: annuncio su X del sondaggio tra i detentori di monete (5 dicembre 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: i detentori di Zcash sostengono gli aggiornamenti post-quantistici con un voto quasi unanime (8 dicembre 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: i detentori di Zcash sostengono 3 misure di sicurezza contro i computer quantistici](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: gli sviluppatori di Zcash presentano Bonsai (dicembre 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Pagine correlate

- [NU7](/zcash-tech/nu7)
- [Bonsai spiegato in modo semplice](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash è post-quantistico?](/zcash-tech/is-zcash-post-quantum)
- [Sicurezza post-quantistica](/zcash-tech/post-quantum-security)
- [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting)
- [Aggiornamenti di rete di Zcash](/start-here/network-upgrades)

_Scritto da [Olly Okeev](https://x.com/OllyOkeev) per ZecHub._
