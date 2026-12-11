# Zcash Libreria

Un glossario completo dei termini, dei concetti e delle risorse chiave relativi a Zcash. Questa è la libreria di riferimento per cercare termini nelle note di rilascio, nelle discussioni del forum o nei changelog dei portafogli.

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| Termine | Definizione |
|------|-----------|
| Azioni | Invece di creare diverse prove individuali per ogni Spend e Output, il protocollo Orchard li combina in una singola Action. |
| Indirizzi | Zcash ha indirizzi schermati (zaddr) e trasparenti (taddr). Gli indirizzi unificati (UA) raggruppano diversi tipi di receiver, così il portafoglio mittente può scegliere quello migliore supportato da entrambe le parti. Specificati in [ZIP 316](https://zips.z.cash/zip-0316). [Indirizzi unificati](/zcash-tech/unified-addresses) |
| Arborist Call | Una call quindicinale che tratta gli aggiornamenti sullo sviluppo del protocollo e della ricerca di Zcash. Ospitata sul Community Forum di Zcash e su Discord. [Note della riunione](https://github.com/ZcashCommunityGrants/arboretum-notes) / [Annunci del forum](https://forum.zcashcommunity.com) |
| Schermatura automatica | Permette agli utenti (più precisamente, ai loro portafogli) di spostare automaticamente i fondi da un indirizzo trasparente alla pool schermata più recente di ZEC. |

## B

| Termine | Definizione |
|------|-----------|
| Benchmark | I miner possono inviare metriche sull'efficienza dei vari hardware usati per fare mining di Zcash. [Visualizza qui](https://zcashbenchmarks.info) |
| Blocco | Un blocco è un record nella blockchain di Zcash che contiene un insieme di transazioni inviate sulla rete. In media, circa ogni 25 secondi viene aggiunto un nuovo blocco alla blockchain (75 secondi prima dell'attivazione di NU7 nel novembre 2026). |
| Block Explorer | Uno strumento online per visualizzare tutte le transazioni, passate e presenti, sulla blockchain. [Zcash Block Explorer](https://zcashexplorer.app/) |
| Blog | [ZODL Blog (in precedenza Electric Coin Co)](https://zodl.com/blog/) / [Zcash Foundation Blog](https://zfnd.org/blog/) / [ZecHub Newsletter](https://zechub.substack.com/) |
| Blossom | Il 3° aggiornamento di rete principale per Zcash. [Maggiori informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| Termine | Definizione |
|------|-----------|
| Canopy | Il 5° aggiornamento di rete principale per Zcash. [Maggiori informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Schema di commitment | Permette a chi effettua il commitment di impegnarsi su un polinomio con una stringa breve che un verificatore può usare per confermare le valutazioni dichiarate del polinomio. È utile per ridurre i costi di comunicazione nel protocollo Zcash. |
| Community | [Il forum ufficiale della community di Zcash](https://forum.zcashcommunity.com) / [Zcash Community Discord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash R&D Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | Un progetto di consenso ibrido proposto che affiancherebbe il proof of stake all'attuale proof of work di Zcash. Shielded Labs guida il lavoro e gestisce una test network, la Feature Net, dal repository `crosslink_monolith`. Il precedente repository del prototipo `zebra-crosslink` è stato dismesso nel novembre 2026. Oggi Crosslink non fa parte di Zcash. [Protocollo Crosslink](/zcash-tech/crosslink-protocol) |
| CrossPay | Una funzionalità del portafoglio ZODL che ti permette di spendere ZEC schermati mentre il destinatario riceve il pagamento nell'asset e sulla chain che preferisce, tramite NEAR Intents anziché un exchange centralizzato. |
| Cypherpunk Zero | Un universo creativo e un'iniziativa collaborativa tra ECC, l'illustratore Stranger Wolf, Mighty Jaxx e alcuni partner selezionati dell'ecosistema. [Cypherpunk Social di Zero](https://x.com/cypherpunkZero) / [OpenSea Collezione](https://opensea.io/collection/cypherpunk-zero) |

## D

| Termine | Definizione |
|------|-----------|
| DeFi | Progetti che integrano ZEC con la DeFi: [Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| Rimozione della schermatura | Si riferisce a una transazione inviata da uno zaddr (indirizzo schermato) a un taddr (indirizzo trasparente). L'origine della transazione non è visibile, ma i fondi entrano in una pool di valore visibile pubblicamente. |
| Risorse per sviluppatori | [Risorse per sviluppatori](https://www.zcashcommunity.com/developers/) |
| Documentazione | [Documentazione ufficiale](https://zcash.readthedocs.io/en/latest/) |

## E

| Termine | Definizione |
|------|-----------|
| ECC | Electric Coin Company, il team che ha lanciato il protocollo Zcash, precedentemente noto come Zcash Company. L'intero team di ingegneria si è dimesso nel gennaio 2026 in seguito a una disputa sulla governance con il consiglio di Bootstrap, e ha poi fondato ZODL. |
| ECDSA | L'algoritmo di firma digitale a curva ellittica è uno schema di firma digitale sicuro dal punto di vista crittografico. L'algoritmo di firma e verifica ECDSA si basa sulla moltiplicazione dei punti di una curva ellittica. |
| Formazione | Video didattici su Zcash [qui](https://www.zcashcommunity.com/zcash-education/) |
| Memo crittografati | Un campo aggiuntivo per le transazioni inviate a indirizzi schermati, visibile al destinatario di un pagamento. Il memo crittografato è visibile solo al mittente e al destinatario. |
| Equihash | L'algoritmo di mining proof of work orientato alla memoria usato su Zcash. |
| Eventi | Il calendario degli eventi relativi a Zcash è consultabile su [Luma](https://luma.com/zcash) e [Zcash Foundation](https://zfnd.org/zf-events/) |
| Exchange | [Elenco degli exchange che supportano Zcash](https://z.cash/exchanges/) |

## F

| Termine | Definizione |
|------|-----------|
| Fiat-Shamir | Una tecnica per trasformare una prova interattiva di conoscenza in una firma digitale basata su di essa. In questo modo, è possibile dimostrare pubblicamente un fatto (ad esempio, la conoscenza di un segreto) senza rivelare le informazioni sottostanti. |
| Verifica formale | Dimostrare matematicamente che un sistema si comporta esattamente come specificato, senza affidarsi soltanto ai test. Il circuito Action di Ironwood è stato verificato in questo modo da collaboratori di zkSecurity e ZODL usando il dimostratore di teoremi Lean, per dimostrare l'assenza di bug di soundness. |
| Ricompensa per i fondatori | La quota originale del 20 percento della ricompensa di ogni blocco destinata ai fondatori, ECC e Zcash Foundation. È terminata al primo halving nel novembre 2020 ed è stata sostituita dal Dev Fund, che oggi comprende la quota Zcash Community Grants e il Deferred Dev Fund Lockbox (vedi NU6). |
| Free2Z | Uno strumento per contenuti anonimi e donazioni private basato su Zcash. [Free2Z](https://free2z.com) |
| FROST | Schema di firma a soglia Schnorr ottimizzato per round flessibili. [Articolo di ricerca](https://eprint.iacr.org/2020/852) |

## G

| Termine | Definizione |
|------|-----------|
| Governance | Le decisioni del processo ZIP vengono inserite nella specifica Zcash e nel software che gestisce la rete. Le modifiche vengono ratificate on-chain quando la maggioranza della rete adotta l'aggiornamento senza compromettere il consenso. [Cronologia completa del protocollo](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| Termine | Definizione |
|------|-----------|
| Halo | Permette di aggiornare i circuiti senza bisogno di trusted setup, rendendo il protocollo schermato Zcash più flessibile per miglioramenti ed estensioni future. [Spiegazione tecnica](https://z.cash/learn/what-is-halo-for-zcash/) |
| Portafoglio HD | I portafogli deterministici gerarchici generano una serie di coppie di chiavi da un unico seed, offrendo praticità e semplicità di gestione, oltre a un elevato livello di sicurezza. |
| Heartwood | Il 4° aggiornamento di rete principale di Zcash. [Maggiori informazioni](https://z.cash/upgrade/heartwood/) |

## I

| Termine | Definizione |
|------|-----------|
| Indice | L'indice ZCX di CoinDesk rappresenta un tasso spot in tempo reale, equivalente in USD, per Zcash. [Indice dei prezzi](https://www.coindesk.com/indices/zcx/) |
| Integrazioni | Puoi accettare Zcash payments tramite diversi provider di terze parti. [Processori di pagamento](/using-zcash/payment-processors) |
| Sistema di prove interattive | Una macchina astratta che modella il calcolo come uno scambio di messaggi tra due parti: un dimostratore e un verificatore. |
| Investimenti | Sono disponibili diverse opzioni finanziarie per gli investitori istituzionali o i family office che vogliono esporsi a Zcash. [Elenco completo](https://z.cash/investors/) |
| Ironwood | Aggiornamento di rete NU6.3, attivo sulla mainnet dal blocco 3,428,143 del 28 luglio 2026. Ironwood aggiunge una nuova pool schermata basata sul circuito Orchard corretto e sigilla la pool Orchard originale, così chiunque può verificare che l'offerta in circolazione sia corretta. Le regole di consenso sono specificate in [ZIP 258](https://zips.z.cash/zip-0258). [Ironwood](/zcash-tech/ironwood) |

## J

| Termine | Definizione |
|------|-----------|
| JubJub | Una curva ellittica progettata per essere implementata in modo efficiente nei circuiti zk-SNARK. |

## K

| Termine | Definizione |
|------|-----------|
| Portafoglio Keystone | Un portafoglio hardware isolato dalla rete con supporto nativo a Zcash (Orchard schermato), compatibile con ZODL per firmare a freddo. [Keystone](https://keyst.one) |

## L

| Termine | Definizione |
|------|-----------|
| Layer-1 | Si riferisce a una rete di base e alla sua infrastruttura sottostante. Le blockchain Layer-1 possono convalidare e finalizzare le transazioni senza bisogno di un'altra rete. Zcash è una blockchain L1. |
| librustzcash | Un workspace Rust che contiene tutti i crate e le dipendenze necessari per lavorare con Zcash. [repository](https://github.com/zcash/librustzcash) |
| lightwalletd | Un server stateless che fornisce informazioni sulla blockchain ai light client. [lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| Termine | Definizione |
|------|-----------|
| Metriche | Le metriche della rete sono disponibili [qui](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| Metadati | Dati generati insieme alla transazione Zcash di un utente. Possono includere l'altezza del blocco, la versione della transazione o l'altezza di scadenza, ecc. |
| SDK mobile | Un SDK leggero che collega Android a Zcash, permettendo alle app Android di terze parti di inviare e ricevere transazioni schermate. [GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| Mining | Il processo in cui, per ogni blocco, i nodi della rete Zcash competono eseguendo calcoli matematici complessi per trovare una soluzione, in base a una difficoltà che si autoregola. [Guida](https://z.cash/mining-zcash/) |
| Firma multipla | Un indirizzo che richiede le firme di più chiavi private per poter spendere i fondi. Gli script multisig nativi funzionano solo con indirizzi trasparenti. La firma a soglia schermata è in fase di sviluppo con FROST. |

## N

| Termine | Definizione |
|------|-----------|
| Meccanismo di sostenibilità della rete (NSM) | Una proposta di Shielded Labs per bruciare una parte delle commissioni di transazione, così che il budget per la sicurezza a lungo termine del protocollo non dipenda interamente dall'emissione. Specificato in ZIP 234, in fase di revisione nel 2026. |
| Nighthawk | Un ex portafoglio mobile Zcash di Nighthawk Apps. I suoi portafogli Zcash non sono più mantenuti e Nighthawk Wallet 3.0 è sviluppato invece per DarkFi. Per spostare fondi da un vecchio seed Nighthawk, consulta [Recupero dei fondi](/using-zcash/recovering-funds). |
| Portafoglio Noir | Un portafoglio come estensione del browser Zcash, supportato da Zcash Community Grants, progettato per collegare direttamente ZEC schermati alle applicazioni del browser, senza affidarsi a codici QR e trasferimenti manuali. [zknoir.com](https://www.zknoir.com/) |
| NU5 | Il 6° aggiornamento di rete principale per Zcash, che introduce la pool schermata Orchard e gli indirizzi unificati. [Maggiori informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Il 7° aggiornamento di rete principale per Zcash, che modifica il sussidio per blocco per finanziare il programma Zcash Community Grants e il Deferred Dev Fund Lockbox. Attivato alla fine del 2024. [Maggiori informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | L'aggiornamento di rete successivo a Ironwood, attivato sulla mainnet all'altezza 3,543,405 il 6 novembre 2026 (UTC). Secondo [ZIP 259](https://zips.z.cash/zip-0259), introduce blocchi da 25 secondi (ZIP 218), il Meccanismo di sostenibilità della rete con riciclo delle commissioni (ZIP 235 e 237) e la fine delle transazioni di versione 4, che rende non spendibili i fondi Sprout (ZIP 2003). Non aggiunge nuovi formati di transazione; Tachyon e gli Shielded Assets Zcash non ne fanno parte. |

## O

| Termine | Definizione |
|------|-----------|
| Sincronizzazione cieca | Un metodo in fase di sviluppo nel progetto Tachyon che consente a un portafoglio di richiedere i dati necessari a un server non attendibile senza rivelare quali note sta cercando. Il server non viene mai a conoscenza dei tuoi nullifier, perché il protocollo li fa evolvere in modo non collegabile. [Approfondimento](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | La pool schermata introdotta in NU5. Ironwood l'ha sigillata dopo la scoperta di un bug di soundness, quindi non puoi più inviare o ricevere al suo interno Orchard. I fondi possono uscire solo attraverso il turnstile (tornello). [Pool schermate](/using-zcash/shielded-pools) |
| Overwinter | Il 1° aggiornamento di rete per Zcash. [Maggiori informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| Termine | Definizione |
|------|-----------|
| Pagamenti | Puoi usare Zcash per gli acquisti quotidiani tramite diversi provider di pagamento. [App di pagamento](https://z.cash/pay-with-zcash/) |
| PCD (dati accompagnati da prova) | Una primitiva in cui i dati viaggiano insieme a una prova della propria correttezza, così che combinare i dati significa anche combinare le prove. Il progetto Tachyon ricostruisce il protocollo schermato attorno a PCD, permettendo a ogni portafoglio di contenere una prova ricorsiva della correttezza del proprio saldo, invece di dover riesaminare la chain. L'implementazione Zcash è [Ragu](https://github.com/tachyon-zcash/ragu), che segue Halo e non richiede trusted setup. |
| Rete peer-to-peer | Le reti P2P si basano sul concetto di decentralizzazione. L'architettura fondamentale della tecnologia blockchain. |
| PIR (recupero privato delle informazioni) | Tecniche che permettono di recuperare un record da un server senza che il server sappia quale record hai richiesto. È oggetto di ricerca attiva per Zcash, come metodo per permettere ai portafogli leggeri di recuperare ciò di cui hanno bisogno senza rivelare cosa stanno cercando. |
| Podcast | [Radiolab (ZcashCeremony)](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast in spagnolo](https://www.youtube.com/@ZcastEsp) |

## Q

| Termine | Definizione |
|------|-----------|
| QR Code | Codice leggibile da una macchina usato per codificare gli indirizzi Zcash e facilitarne la scansione. In genere, gli indirizzi unificati (UA) vengono condivisi tramite codici QR nei portafogli moderni di Zcash. |
| Recuperabilità quantistica | Proprietà delle note Ironwood, specificata in [ZIP 2005](https://zips.z.cash/zip-2005), che consente di recuperare la registrazione on-chain di una moneta se in futuro un computer quantistico dovesse violare la crittografia che la protegge oggi. È una possibilità di recupero, non una resistenza quantistica, e si applica alle note Ironwood, non ai fondi Sprout, Sapling o Orchard esistenti. |

## R

| Termine | Definizione |
|------|-----------|
| Frase di recupero | Sequenza di 12 o 24 parole usata per fare il backup e ripristinare un portafoglio. In Zcash, questa frase rigenera le chiavi di spesa e di visualizzazione, rendendola fondamentale per recuperare i fondi e garantire la sicurezza. |

## S

| Termine | Definizione |
|------|-----------|
| Sapling | Importante aggiornamento di rete che ha introdotto notevoli miglioramenti di efficienza per le transazioni schermate e ha aperto la strada all'adozione sui dispositivi mobili. Attivato al blocco 419200. |
| Divulgazione selettiva | Consente al proprietario di un indirizzo schermato di condividere selettivamente chiavi di visualizzazione o informazioni sui pagamenti con terze parti, mantenendo privati i dati per tutti gli altri. |
| Indirizzo schermato | Chiamato anche zaddr. Inizia con z. Nasconde mittente, destinatario, importo e memo tramite zk-SNARKs. |
| Shielded Labs | Organizzazione indipendente che si occupa dell'economia del protocollo di Zcash e del consenso. Attualmente guida Crosslink e il Network Sustainability Mechanism. [GitHub](https://github.com/ShieldedLabs) |
| Transazione schermata | Transazione esclusivamente tra indirizzi schermati. Completamente privata sulla blockchain. |
| Sol/s | Soluzioni al secondo: misura le prestazioni del mining di Equihash. |
| Chiavi di spesa | Chiave privata che consente di spendere da un indirizzo schermato (e anche di visualizzare saldo e cronologia). |
| Sprout | Versione originale del protocollo schermato di Zcash (lanciata nel 2016). |

## T

| Termine | Definizione |
|------|-----------|
| Tachyon | Programma di scalabilità di Zcash. Non fa parte di NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) e non ha una data di attivazione. Porta i portafogli a passare dalla scansione di ogni blocco a uno stato del portafoglio accompagnato da prove, alla sincronizzazione cieca e a uno stato del nodo potabile, con l'obiettivo di raggiungere migliaia di transazioni al secondo schermate. [Sito del progetto](https://tachyon.z.cash/overview/) |
| TAZ | Zcash di test (valuta di prova senza valore). |
| Testnet | Blockchain separata per testare aggiornamenti e funzionalità prima della mainnet. |
| Livello di finalità successivo (TFL) | Ricerca sull'aggiunta di un livello di finalità dietro la chain proof-of-work di Zcash, affinché i blocchi recenti possano essere finalizzati senza sostituire il mining. Crosslink è il design che ne è scaturito. |
| Transazione | Pagamento tra utenti, inviato alla rete e infine confermato in un blocco. |
| Scadenza della transazione | Limite di altezza del blocco entro cui un pagamento non minato può essere incluso. Un pagamento ordinario con altezza di scadenza N diversa da zero può essere minato nel blocco N o in uno precedente, ma non in N+1. Un'altezza pari a 0 disattiva la scadenza. Non è un timer per il rimborso automatico. [ZIP 203](https://zips.z.cash/zip-0203) |
| Commissione di transazione | La commissione predefinita è di 0,0001 ZEC. Le commissioni più alte danno priorità; quelle molto basse possono causare ritardi o la scadenza della transazione. |
| Indirizzo trasparente | Chiamato anche taddr. Inizia con t. Completamente pubblico (come Bitcoin). |
| Transazione trasparente | Transazione esclusivamente tra indirizzi trasparenti: tutto è visibile pubblicamente. |
| Turnstile | Regola contabile che tiene traccia del valore che entra ed esce da ogni pool schermata, impedendo a una pool di rilasciare più valore di quanto ne abbia ricevuto. È usata a ogni passaggio tra pool nella storia di Zcash e attualmente protegge la migrazione da Orchard a Ironwood. [Maggiori informazioni](/zcash-tech/the-turnstile) |

## U

| Termine | Definizione |
|------|-----------|
| Indirizzo unificato | Formato moderno di indirizzo (introdotto in NU5) che consente pagamenti trasparenti e schermati con un'unica stringa. |
| Attivazione di un aggiornamento | Altezza specifica del blocco alla quale un aggiornamento di rete (ad es. NU5, NU6) si attiva automaticamente. |

## V

| Termine | Definizione |
|------|-----------|
| Viewing Key | Chiave privata che consente di visualizzare saldo e cronologia delle transazioni di un indirizzo schermato senza poter spendere i fondi. |

## W

| Termine | Definizione |
|------|-----------|
| Portafoglio | Software o dispositivo hardware che conserva le chiavi private e consente di inviare e ricevere ZEC. Tra i portafogli attivi ci sono ZODL (iOS/Android), Zingo! (dispositivi mobili/desktop), Zkool (dispositivi mobili/desktop), Zallet (portafoglio full node, in beta) e Keystone (hardware). Per l'elenco completo, vedi [Zcash Portafogli dell'ecosistema](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | Il primo SDK JavaScript per Zcash, creato da ChainSafe per gli ambienti browser. È alla base dello snap Zcash Shielded Wallet, che ha portato ZEC schermato su MetaMask. |

## X

| Termine | Definizione |
|------|-----------|

## Y

| Termine | Definizione |
|------|-----------|
| YWallet | Portafoglio Zcash incentrato sulla privacy che supporta Orchard, Sapling e gli indirizzi trasparenti, noto per la sincronizzazione rapida. Non è più mantenuto: il suo sviluppatore ha confermato che non verrà aggiornato per Ironwood, quindi non può più seguire la rete. Zkool, dello stesso sviluppatore, è il successore mantenuto. |

## Z

| Termine | Definizione |
|------|-----------|
| Zcash | Criptovaluta incentrata sulla privacy che usa zk-SNARKs. Combina pagamenti trasparenti (come quelli di Bitcoin) e completamente schermati. |
| Zcash Foundation | Organizzazione indipendente senza scopo di lucro che sostiene l'ecosistema di Zcash, finanzia lo sviluppo e promuove la privacy. |
| Rete di Zcash | Rete peer-to-peer di nodi che convalida le transazioni e mantiene la blockchain. |
| ZEC | Codice ufficiale della valuta Zcash. |
| Stack Z3 | I tre programmi che insieme sostituiscono zcashd: Zebra per il nodo, Zaino per l'indicizzazione, Zallet per il portafoglio. [Stack Z3](/zcash-tech/z3-stack) |
| Zerocash | Il protocollo accademico (2014) su cui si basa Zcash. |
| Zaino | Indicizzatore che fornisce i dati del portafoglio da un nodo Zebra, scritto in Rust da Zingo Labs. Si occupa del lavoro di indicizzazione che zcashd svolgeva per i portafogli light. [Zaino](/zcash-tech/zaino) |
| Zakura | Full node separato di Zcash, progettato per la scalabilità e guidato da Sean Bowe e Dev Ojha. Si sincronizza più rapidamente, elimina nativamente i blocchi più vecchi e può eseguire zcashd al suo interno per i software che ne dipendono ancora. [Zakuranodo](/zcash-tech/zakura-node) |
| Zallet | Portafoglio che sostituisce il portafoglio zcashd. Trasferisci quello `wallet.dat` esistente, senza ripartire da zero. [Zallet](/zcash-tech/zallet) e la guida rapida di [Zallet](/using-zcash/zallet-quick-reference-guide) |
| Zebra | Full node che sostituisce zcashd, mantenuto da Zcash Foundation. Eseguilo se ti serve un nodo di convalida. [Zebrafull node](/zcash-tech/zebra-full-node) |
| zcashd | Full node e portafoglio originale di Zcash, ora dismesso. La versione 6.20.0 si è arrestata al blocco 3417100 il 18 luglio 2026 e non ha mai supportato NU6.3. Usa lo stack Z3 o Zakura. [Guida alla migrazione](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Proposta di miglioramento di Zcash: processo di governance della community usato per proporre e ratificare modifiche al protocollo. [ZIPRepository](https://github.com/zcash/zips) |
| ZODL | Open Development Lab di Zcash. Organizzazione indipendente fondata all'inizio del 2026 da Josh Swihart e dal precedente team di ingegneria di Electric Coin Company, dopo le dimissioni dovute a una controversia sulla governance con Bootstrap. Nel marzo 2026 ha raccolto oltre 25 milioni di dollari in un round seed e mantiene il portafoglio ZODL, rinominato da Zashi nel febbraio 2026. [zodl.com](https://zodl.com) |
| zk-SNARKs | Argomenti di conoscenza succinti, non interattivi e a conoscenza zero: la crittografia alla base delle transazioni schermate di Zcash. Consente di dimostrare un'affermazione (ad es. una spesa valida) senza rivelare informazioni segrete. |
| ZSA (asset schermati di Zcash) | Token emessi dagli utenti che ereditano la privacy schermata di Zcash, consentendo ad asset diversi da ZEC di circolare privatamente sulla rete. Specificati in [ZIP 226](https://zips.z.cash/zip-0226). Non fanno parte di NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) e non hanno una data di attivazione. |

---

**Ultimo aggiornamento:** ottobre 2026
**Vuoi contribuire?** [Modifica questa pagina su GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)
