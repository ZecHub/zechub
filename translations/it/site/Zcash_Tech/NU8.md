<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# NU8, spiegato in modo semplice

*Nuove serrature per la casa di Zcash*

> **Stato al 19 dicembre 2026:** NU8 è stato attivato su Mainnet al blocco **3.685.000** il 17 dicembre 2026 alle 03:33 UTC (la sera del 16 dicembre nei fusi orari degli Stati Uniti). [ZIP 280](https://zips.z.cash/zip-0280) ha fissato questa altezza il 13 dicembre 2026; è ancora in stato di bozza. NU8 è stato attivato su Testnet al blocco 4.726.000.

## In breve

- NU8 è l'ultimo Zcash [aggiornamento di rete](/start-here/network-upgrades). Il suo scopo è preparare Zcash ai computer quantistici.
- ZEC trasparente ottiene un nuovo tipo di indirizzo. Gli ZEC inviati lì possono essere spesi solo con **Bonsai**, una firma basata su funzioni hash.
- La pool **Sapling** diventa solo in uscita. Puoi ancora spendere e trasferire gli ZEC di Sapling, ma non sarà più possibile aggiungere nuovi ZEC.
- Le transazioni avranno un nuovo formato, **v7**. I formati precedenti continueranno a funzionare.
- I blocchi restano di 25 secondi. NU8 è stato attivato su Mainnet al blocco 3.685.000 il 17 dicembre 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## A chi è rivolto

- A chi è alle prime armi, ha visto "NU8" o "Zcash quantistica" nelle notizie e vuole una spiegazione breve
- A chi conserva ZEC su un indirizzo trasparente, un indirizzo Sapling o un portafoglio hardware
- A chi scrive o modera e cerca una pagina da condividere

<br/>

## La casa di Zcash

Immagina Zcash come una casa con tre porte.

- **La vetrina** è il lato trasparente. Gli indirizzi trasparenti di `t` funzionano come quelli di Bitcoin e tutti possono vedere cosa c'è dentro. Secondo le stime della stampa, lì ci sono circa 7,45 milioni di ZEC le cui chiavi pubbliche sono già esposte ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **La porta laterale** è [Sapling](/zcash-tech/sapling), la pool schermata più vecchia.
- **La cassaforte** è [Ironwood](/zcash-tech/ironwood), la pool schermata più recente. Le sue note possono essere trasferite a un futuro protocollo post-quantistico.

Un grande computer quantistico potrebbe un giorno scassinare le vecchie serrature, perché si basano sulla matematica delle curve ellittiche. Oggi non esiste una macchina del genere. Gli sviluppatori di Zcash preferiscono cambiare le serrature in anticipo, prima che qualcuno provi ad aprirle.

<br/>

## Cosa cambia NU8

### Una nuova serratura per la vetrina

Oggi per spendere uno ZEC trasparente si usa una firma ECDSA. Un computer quantistico potrebbe falsificarla. NU8 introduce un nuovo tipo di indirizzo, da cui gli ZEC si spendono con **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai si basa esclusivamente su funzioni hash e, per quanto ne sanno i ricercatori, non esistono attacchi quantistici rapidi contro una buona funzione hash. Un portafoglio hardware può firmare con questo sistema in pochi secondi. Le regole per integrarlo in Zcash sono descritte in [ZIP 273](https://zips.z.cash/zip-0273).

I vecchi ZEC trasparenti continueranno a funzionare e potranno essere spesi come oggi. Solo gli ZEC inviati al nuovo tipo di indirizzo avranno la nuova protezione; quindi, quando i portafogli lo supporteranno, dovrai trasferirci i tuoi ZEC.

Il progetto di Bonsai è ancora in fase di revisione e non è stato sottoposto a un audit di sicurezza indipendente.

### Sapling diventa solo in uscita

Dopo NU8 non sarà più possibile aggiungere nuovi ZEC alla pool Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Puoi ancora spendere gli ZEC di Sapling, inviarli tra indirizzi Sapling e trasferirli su Ironwood o altrove. I miner non potranno più ricevere ricompense di blocco in Sapling.

Il motivo è che le note di Sapling non possono essere recuperate dopo una violazione quantistica. Chiudere l'ingresso impedisce alla pool di crescere e permette agli sviluppatori di concentrarsi su Ironwood. Zcash lo ha già fatto in passato. Sprout è stata chiusa all'aggiunta di nuovi ZEC con Canopy, e Orchard con NU6.3.

I tuoi ZEC di Sapling non sono congelati.

### Un nuovo formato di transazione, v7

Una transazione è come una scatola per le spedizioni con diversi scomparti. Il formato v7 ([ZIP 248](https://zips.z.cash/zip-0248)) prevede un elenco concordato di scomparti; in seguito gli sviluppatori potranno aggiungerne di nuovi senza riprogettare la scatola. I formati v5 e v6 restano validi e i nodi li accettano tutti e tre.

### Altre modifiche

- Anche ZIP 280 elenca le regole per la rimozione del Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), le commissioni esplicite ([ZIP 2002](https://zips.z.cash/zip-2002)) e una modifica ai finanziamenti ([ZIP 1018](https://zips.z.cash/zip-1018)) che crea un nuovo lockbox per un futuro fondo per lo sviluppo e la difesa legale e trasferisce 50.000 ZEC di fondi Zcash Community Grants nel Network Sustainability Mechanism.
- Gli sviluppatori identificano l'aggiornamento tramite il suo ID del ramo di consenso, `0x42E13092`.

<br/>

## Cosa non fa NU8

- Non rende le pool schermate completamente post-quantistiche. Questo arriverà in una fase successiva e NU8 prepara il terreno.
- Mantiene i blocchi a 25 secondi, la velocità impostata da [NU7](/zcash-tech/nu7) il 6 novembre 2026. L'idea dei blocchi da 20 secondi è stata abbandonata.

<br/>

## Cosa devi fare

### Se possiedi ZEC

Per ora, niente. Quando il tuo portafoglio rilascerà un aggiornamento con il supporto a NU8:

1. Aggiorna il portafoglio.
2. Trasferisci gli ZEC trasparenti al tuo nuovo indirizzo post-quantistico.
3. Trasferisci gli ZEC di Sapling a Ironwood con lo strumento di migrazione offerto dal portafoglio.

I vecchi ZEC resteranno spendibili, quindi non c'è bisogno di affrettarsi.

### Se sviluppi un portafoglio

NU8 è attivo su Mainnet, quindi l'ID del ramo e l'altezza di attivazione sono definitivi. Aggiungi il supporto per ricevere sugli indirizzi nuovi, i saldi, la firma, il firmware di Ledger e Keystone, gli strumenti di migrazione e la protezione dal riutilizzo delle chiavi monouso.

### Se gestisci un nodo

NU8 è attivo dal blocco 3.685.000. Le versioni dei nodi senza supporto per NU8 su Mainnet hanno smesso di funzionare prima di quell'altezza e sono escluse dalla rete, quindi aggiorna il nodo se non l'hai ancora fatto.

- **Zebra**: preferisci [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (o la versione 8.0.0). Entrambe seguono NU8. Supportate fino al blocco 3.777.123 (circa il 12 gennaio 2027).
- **Zakura**: preferisci [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (o la versione 1.10.1 / 1.10.0). Tutte supportano NU8 su Mainnet. Il periodo di supporto termina intorno al blocco 3.728.739 (fine dicembre 2026).
- **lightwalletd**: aggiorna a [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). Le versioni v0.6.3 e precedenti non possono interpretare le transazioni V7 e smettono di sincronizzarsi al blocco 3.685.000.

### Se gestisci un exchange o una pool di mining

Le ricompense di blocco non possono più essere pagate a Sapling e non è più possibile schermare nuovi ZEC in Sapling. Organizzati per usare indirizzi di pagamento Ironwood o trasparenti e il nuovo tipo di indirizzo.

<br/>

## Il sondaggio tra i detentori di ZEC

Un sondaggio indipendente tra i detentori della criptovaluta si è svolto dal 5 dicembre fino alle 8:00 EST dell’8 dicembre 2026 (l’[annuncio](https://x.com/ZakuraZcash/status/2129364079995478024) è arrivato da Zakura). Ha posto tre domande: firme basate su hash per le transazioni trasparenti, una pausa temporanea di Ironwood in caso di vulnerabilità dimostrata e la disattivazione dei depositi in Sapling. Hanno partecipato circa 1,63 milioni di ZEC e ogni risposta ha ottenuto più del 99,5% di "sì" ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Il sondaggio non è vincolante. ZODL ha sostenuto gli obiettivi di tutte e tre le misure, ma non ha approvato il sondaggio stesso; inoltre, fa notare che i depositi in Sapling sono già inclusi nella bozza dell'ambito di NU8 (la posizione di [ZODL sul Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Gli sviluppatori coordinano l'aggiornamento tramite gli ZIP. La sospensione di Ironwood era solo una domanda del sondaggio relativa a un'emergenza, e NU8 non dispone di un interruttore del genere. Vedi [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting).

<br/>

## Errori comuni

- **"NU8 rende tutto Zcash resistente agli attacchi quantistici."** Riguarda il lato trasparente e avvia la chiusura di Sapling. Una pool schermata completamente post-quantistica arriverà in una fase successiva.
- **"Il mio vecchio indirizzo t diventa sicuro da solo."** Solo gli ZEC trasferiti a un nuovo indirizzo post-quantistico ottengono la protezione.
- **"I miei ZEC di Sapling saranno congelati."** La spesa e la migrazione continueranno a funzionare dopo NU8.
- **"Il sondaggio ha deciso NU8."** Il sondaggio non era vincolante. Gli ZIP e gli sviluppatori stabiliscono l'aggiornamento.
- **"Bonsai è ZIP 248."** Bonsai è ZIP 274. ZIP 248 è il formato della transazione.
- **"I blocchi tornano a essere più veloci."** I blocchi restano di 25 secondi.

<br/>

## Glossario

| Termine | Significato in parole semplici |
|---|---|
| NU8 | L'ultimo aggiornamento di rete di Zcash (attivato su Mainnet al blocco 3.685.000), definito in ZIP 280 |
| Post-quantum | Progettato per resistere agli attacchi di un grande computer quantistico |
| Bonsai | Uno schema di firma basato su funzioni hash, per gli ZEC trasparenti (ZIP 274) |
| Transparent address | Un indirizzo pubblico, che inizia con `t` e funziona come un indirizzo Bitcoin |
| Sapling | La pool schermata più vecchia, che diventerà solo in uscita |
| Ironwood | La pool schermata più recente, la destinazione degli ZEC privati |
| v7 transaction | Il nuovo formato di transazione definito in ZIP 248 |
| Consensus branch ID | Il numero che identifica un insieme di regole della rete |

<br/>

## Risorse

- [ZIP 280: attivazione dell'aggiornamento di rete NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: protocollo trasparente post-quantistico](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, uno schema di firma trasparente post-quantistico](https://zips.z.cash/zip-0274)
- [ZIP 219: disattivazione dell'aggiunta di nuovo valore alla pool Chain Value di Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: formato di transazione estensibile](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: la posizione di ZODL sul sondaggio indipendente tra i detentori di ZEC](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: annuncio del sondaggio tra i detentori di ZEC su X (5 dicembre 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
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
- [sicurezza post-quantistica](/zcash-tech/post-quantum-security)
- [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting)
- [Zcash aggiornamenti di rete](/start-here/network-upgrades)

_Scritto da [Olly Okeev](https://x.com/OllyOkeev) per ZecHub._
