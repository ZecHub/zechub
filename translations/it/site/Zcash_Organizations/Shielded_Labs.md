# Shielded Labs

**Shielded Labs** è un'organizzazione indipendente con sede in Svizzera, finanziata tramite donazioni, che aggiunge capacità di ingegneria e ricerca a Zcash. La sua missione dichiarata è costruire denaro privato inarrestabile che promuova la libertà umana e la sovranità individuale, con particolare attenzione alla sostenibilità, alla sicurezza e alla scalabilità della rete.

<OrgLinks items='[{"label": "Website", "href": "https://shieldedlabs.net/"}, {"label": "Projects", "href": "https://shieldedlabs.net/projects/"}, {"label": "Team", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## In breve

| | |
|---|---|
| **Fondata in** | Svizzera, come associazione svizzera |
| **Finanziamento** | Donazioni dei titolari di Zcash e dei sostenitori |
| **Fondo per lo sviluppo** | Opera indipendentemente dal Fondo per lo sviluppo e dalle ricompense dei blocchi |
| **Rapporti con altri** | Non fa parte di Electric Coin Company, Zcash Foundation o Zcash Community Grants |
| **Ambito** | Ricerca e ingegneria del protocollo, anziché prodotti per i consumatori |

## Progetti

| Progetto | Cos'è |
|---|---|
| [Meccanismo di sostenibilità della rete](https://shieldedlabs.net/nsm/) | Modifiche proposte per sostenere la sostenibilità a lungo termine del limite di 21 milioni di ZEC di Zcash, tra cui burn volontari, una curva di emissione più graduale e il burn delle commissioni, descritte in ZIP 233, 234 e 235 |
| [Collegamento incrociato](https://shieldedlabs.net/crosslink-faq/) | Un aggiornamento del consenso ibrido proposto che aggiunge la finalità proof-of-stake alla produzione di blocchi proof-of-work di Zcash. Vedi [Protocollo Crosslink](/zcash-tech/crosslink-protocol) |
| [Commissioni dinamiche](https://shieldedlabs.net/fees/) | Lavoro sulle commissioni di transazione determinate dal mercato, basate su transazioni comparabili |
| [Zero](https://shieldedlabs.net/zero/) | Una suite di software open source per infrastrutture Zcash destinata a exchange, mining pool, fornitori di wallet e altre organizzazioni |
| [Ironwood](https://shieldedlabs.net/ironwood/) | L'aggiornamento della rete e il nuovo pool schermato che hanno ripristinato la validità verificabile dell'offerta in circolazione dopo la vulnerabilità Orchard |
| [Epoca](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | Ricerca e ingegneria per una crittografia post-quantistica ad alta garanzia per Zcash |

Shielded Labs fornisce inoltre supporto agli operatori dei nodi, con infrastrutture di lunga durata e assistenza di livello enterprise.

## Epoch

Epoch è stato annunciato il 1° ottobre 2026. Il suo obiettivo è realizzare una crittografia pronta per la produzione e ad alta garanzia, che rimanga sicura al mutare delle capacità degli attaccanti, inclusi i computer quantistici, gli attacchi assistiti dall'IA e gli avversari statali. Utilizza la verifica formale per dimostrare che le implementazioni corrispondono al progetto crittografico.

È guidato da tre crittografi:

- **Ulrich Haböck**, crittografo capo. In precedenza crittografo presso StarkWare e crittografo applicato presso Polygon Labs (Polygon Zero).
- **Luke Edwards**, ingegnere della crittografia. In precedenza ha fatto parte del team di ingegneria crittografica di Aztec dal 2022, più recentemente come responsabile tecnico.
- **Suyash Bagad**, ingegnere della crittografia. In precedenza presso Aztec, dove ha lavorato alla libreria crittografica Barretenberg e alla famiglia PLONK di sistemi di dimostrazione.

La fase 1 riguarda la ricerca e la progettazione: esaminare la ricerca esistente, valutare le costruzioni candidate rispetto ai requisiti di sicurezza e prestazioni di Zcash e redigere una proposta concreta di progettazione post-quantistica, in coordinamento con [Progetto Tachyon](/zcash-tech/project-tachyon) e altre iniziative. L'obiettivo è un'implementazione pronta per la produzione entro la fine del 2027, che possa diventare la base di un futuro aggiornamento della rete. Shielded Labs afferma che dovrebbe offrire almeno 128 bit di sicurezza, basarsi su ipotesi minime e ben comprese ed essere verificata formalmente.

## Ironwood

Nel 2026, il ricercatore di sicurezza Taylor Hornby di Shielded Labs ha scoperto una vulnerabilità critica che consentiva la contraffazione nel pool schermato Orchard. È stata risolta con un aggiornamento d'emergenza della rete guidato da ZODL.

[Ironwood](/zcash-tech/ironwood) ha quindi ripristinato la fiducia indipendente nell'offerta in circolazione. Crea un nuovo pool schermato che utilizza il circuito Orchard corretto e sigilla il pool Orchard originale, in modo che i fondi possano uscirne solo attraverso il turnstile esistente di Zcash. Progetto Tachyon, Valar Group e ZODL hanno contribuito a definire l'architettura, scritto le regole di consenso e svolto la verifica formale. Zcash Foundation ha implementato Ironwood in Zebra. Shielded Labs ha partecipato alla scoperta e alla risoluzione della vulnerabilità, alla progettazione e alla revisione della soluzione e alla preparazione dell'ecosistema per l'attivazione.

## Informazioni sulla governance

Shielded Labs pubblica un [pagina di governance](https://shieldedlabs.net/governance/) che tiene traccia dei sondaggi sul protocollo, della partecipazione a ZCAP, dei finanziamenti decisi dai titolari di monete e dei wallet che supportano il voto.

Zcash non utilizza la governance on-chain automatica per le modifiche al protocollo. I sondaggi e i contributi della community sono segnali consultivi che alimentano un processo di consenso approssimativo, e la pagina di Shielded Labs intende rendere questi segnali più facili da seguire e verificare. Vedi [Votazione dei detentori di monete schermate](/zcash-tech/shielded-coinholder-voting) e [Panoramica su finanziamento e governance](/zcash-community/zcash-governance).

## Finanziamento

Shielded Labs è finanziata tramite donazioni. Sono state rese pubbliche due donazioni:

- Il 20 gennaio 2026, Tyler e Cameron Winklevoss hanno donato 3,221 ZEC, circa USD 1.2 milioni all'epoca, per sostenere il Network Sustainability Mechanism, Crosslink e Dynamic Fees. Era la loro seconda donazione; la prima, nel 2023, ha contribuito alla formazione del team Crosslink ([The Block](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)).
- Il 6 febbraio 2026, Vitalik Buterin ha fatto una seconda donazione a Crosslink per aiutarlo a passare dalla fase di prototipo a una testnet persistente e incentivata, e poi ad avvicinarsi alla prontezza per la produzione.

## Collaborazione con altri

Shielded Labs stabilisce le proprie priorità, segue il processo ZIP e afferma di collaborare strettamente con ZODL e Zcash Foundation.

## Pagine correlate

- [Protocollo Crosslink](/zcash-tech/crosslink-protocol): il progetto di finalità proof-of-stake su cui sta lavorando Shielded Labs
- [Ironwood](/zcash-tech/ironwood): l'aggiornamento che ha ripristinato l'offerta in circolazione
- [Progetto Tachyon](/zcash-tech/project-tachyon): l'iniziativa di scalabilità con cui collabora Epoch
- [ZODL](/zcash-organizations/zodl) e [Fondazione Zcash](/zcash-organizations/zcash-foundation): organizzazioni con cui collabora Shielded Labs
- [Obscura Labs](/zcash-organizations/obscura-labs): un'organizzazione indipendente in Nigeria il cui annuncio ringrazia Shielded Labs per il suo sostegno

## Fonti

- [Shielded Labs: progetti](https://shieldedlabs.net/projects/), [Epoca](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) e [Ironwood](https://shieldedlabs.net/ironwood/)
- [Shielded Labs: un’organizzazione indipendente non statunitense](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855), Zcash Community Forum
- [I gemelli Winklevoss donano 1,2 milioni di dollari in ZEC per sostenere lo sviluppo indipendente di Zcash](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492), The Block