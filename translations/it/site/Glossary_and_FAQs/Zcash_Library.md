# Zcash Biblioteca

Un glossario completo dei termini, dei concetti e delle risorse principali relativi a Zcash. Questa è la biblioteca di riferimento per consultare i termini presenti nelle note di rilascio, nelle discussioni del forum o nei changelog dei portafogli.

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| Termine | Definizione |
|------|-----------|
| Azioni | Invece di creare diverse prove individuali per ogni Spend e Output, il protocollo Orchard le unisce in un'unica Action. |
| Indirizzi | Zcash ha indirizzi schermati (zaddr) e trasparenti (taddr). Gli indirizzi unificati (UA) riuniscono diversi tipi di receiver, così il portafoglio mittente può scegliere quello migliore supportato da entrambe le parti. Specificati in [ZIP 316](https://zips.z.cash/zip-0316). [Indirizzi unificati](/zcash-tech/unified-addresses) |
| Arborist Call | Una chiamata bisettimanale che tratta gli aggiornamenti sullo sviluppo del protocollo Zcash e sulla ricerca. Ospitata sul Community Forum di Zcash e su Discord. [Note della riunione](https://github.com/ZcashCommunityGrants/arboretum-notes) / [Annunci del forum](https://forum.zcashcommunity.com) |
| Schermatura automatica | Consente agli utenti (più precisamente ai loro portafogli) di spostare automaticamente i fondi da un indirizzo trasparente alla pool schermata ZEC più recente. |

## B

| Termine | Definizione |
|------|-----------|
| Benchmarking | I miner possono inviare metriche sull'efficienza dei vari hardware usati per fare mining di Zcash. [Vedi qui](https://zcashbenchmarks.info) |
| Blocco | Un blocco è un record nella blockchain di Zcash che contiene un insieme di transazioni inviate sulla rete. In media, circa ogni 25 secondi viene aggiunto un nuovo blocco alla blockchain (75 secondi prima dell'attivazione di NU7 nel novembre 2026). |
| Block Explorer | Uno strumento online per visualizzare tutte le transazioni sulla blockchain, passate e attuali. [Zcash Block Explorer](https://zcashexplorer.app/) |
| Blog | [ZODL Blog (in precedenza Electric Coin Co)](https://zodl.com/blog/) / [Zcash Foundation Blog](https://zfnd.org/blog/) / [ZecHub Newsletter](https://zechub.substack.com/) |
| Blossom | Il terzo aggiornamento di rete principale per Zcash. [Maggiori informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| Termine | Definizione |
|------|-----------|
| Canopy | Il quinto aggiornamento di rete principale per Zcash. [Maggiori informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Schema di commitment | Consente a chi genera il commitment di impegnarsi su un polinomio con una stringa breve, che un verificatore può usare per confermare i valori dichiarati del polinomio. È utile per ridurre i costi di comunicazione nel protocollo Zcash. |
| Community | [Il forum ufficiale della community di Zcash](https://forum.zcashcommunity.com) / [Zcash Community Discord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash R&D Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | Un progetto di consenso ibrido proposto che affiancherebbe la proof of stake alla proof of work già esistente di Zcash. Shielded Labs guida il lavoro e gestisce una rete di test, la Feature Net, dal repository `crosslink_monolith`. Il precedente repository del prototipo `zebra-crosslink` è stato ritirato nel novembre 2026. Oggi Crosslink non fa parte di Zcash. [Protocollo Crosslink](/zcash-tech/crosslink-protocol) |
| CrossPay | Una funzionalità del portafoglio ZODL che ti consente di spendere ZEC schermati mentre il destinatario riceve il pagamento nell'asset e sulla chain che preferisce, tramite NEAR Intents invece che un exchange centralizzato. |
| Cypherpunk Zero | Un universo creativo e un progetto collaborativo tra ECC, l'illustratore Stranger Wolf, Mighty Jaxx e alcuni partner selezionati dell'ecosistema. [Cypherpunk Zero Social](https://x.com/cypherpunkZero) / [OpenSea Collezione](https://opensea.io/collection/cypherpunk-zero) |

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
| ECC | Electric Coin Company, il team che ha lanciato il protocollo Zcash, in precedenza nota come Zcash Company. L'intero team di ingegneria si è dimesso nel gennaio 2026 in seguito a una disputa di governance con il consiglio di Bootstrap, e ha poi fondato ZODL. |
| ECDSA | L'algoritmo di firma digitale a curva ellittica è uno schema di firma digitale sicuro dal punto di vista crittografico. L'algoritmo di firma e verifica ECDSA si basa sulla moltiplicazione dei punti di una curva ellittica. |
| Formazione | Video didattici incentrati sull'apprendimento che spiegano Zcash [qui](https://www.zcashcommunity.com/zcash-education/) |
| Memo crittografati | Un campo aggiuntivo per le transazioni inviate a indirizzi schermati, visibile al destinatario del pagamento. Il memo crittografato è visibile solo al mittente e al destinatario. |
| Equihash | L'algoritmo di mining proof-of-work che usa molta memoria e viene utilizzato su Zcash. |
| Eventi | Il calendario degli eventi relativi a Zcash è consultabile su [Luma](https://luma.com/zcash) e [Zcash Foundation](https://zfnd.org/zf-events/) |
| Exchange | [Elenco degli exchange che supportano Zcash](https://z.cash/exchanges/) |

## F

| Termine | Definizione |
|------|-----------|
| Fiat-Shamir | Una tecnica per trasformare una prova interattiva di conoscenza in una firma digitale basata su di essa. In questo modo, è possibile dimostrare pubblicamente un fatto (ad esempio la conoscenza di un segreto) senza rivelare le informazioni sottostanti. |
| Verifica formale | Dimostrare matematicamente che un sistema si comporta esattamente come specificato, invece di affidarsi soltanto ai test. Il circuito Action Ironwood è stato verificato in questo modo da collaboratori di zkSecurity e ZODL usando il dimostratore di teoremi Lean, per dimostrare l'assenza di bug di correttezza. |
| Ricompensa dei fondatori | La quota originale del 20 percento di ogni ricompensa per blocco destinata ai fondatori, ECC e Zcash Foundation. È terminata al primo halving, nel novembre 2020, ed è stata sostituita dal Dev Fund, che oggi comprende la quota Zcash Community Grants e il Deferred Dev Fund Lockbox (vedi NU6). |
| Free2Z | Uno strumento per contenuti anonimi e donazioni private basato su Zcash. [Free2Z](https://free2z.com) |
| FROST | Schema di firma threshold Flexible Round-Optimized Schnorr. [Articolo di ricerca](https://eprint.iacr.org/2020/852) |

## G

| Termine | Definizione |
|------|-----------|
| Governance | Le decisioni prese tramite il processo ZIP vengono inserite nella specifica Zcash e nel software che gestisce la rete. Le modifiche vengono ratificate on-chain quando la maggioranza della rete adotta l'aggiornamento senza compromettere il consenso. [Cronologia completa del protocollo](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| Termine | Definizione |
|------|-----------|
| Halo | Consente di aggiornare i circuiti senza ricorrere a trusted setup, rendendo il protocollo schermato Zcash più agile per futuri miglioramenti ed estensioni. [Spiegazione tecnica](https://z.cash/learn/what-is-halo-for-zcash/) |
| Portafoglio HD | I portafogli deterministici gerarchici generano una serie di coppie di chiavi da un unico seed, offrendo praticità e facilità di gestione, oltre a un elevato livello di sicurezza. |
| Heartwood | Il quarto aggiornamento di rete principale di Zcash. [Maggiori informazioni](https://z.cash/upgrade/heartwood/) |

## I

| Termine | Definizione |
|------|-----------|
| Indice | L'indice ZCX di CoinDesk rappresenta il tasso spot in tempo reale, equivalente in USD, di Zcash. [Indice dei prezzi](https://www.coindesk.com/indices/zcx/) |
| Integrazioni | Puoi accettare Zcash payments tramite diversi fornitori di terze parti. [Elaboratori di pagamenti](/using-zcash/payment-processors) |
| Sistema di prove interattive | Una macchina astratta che modella il calcolo come uno scambio di messaggi tra due parti: un dimostratore e un verificatore. |
| Investimenti | Sono disponibili diverse opzioni finanziarie per gli investitori istituzionali o i family office che vogliono esporsi a Zcash. [Elenco completo](https://z.cash/investors/) |
| Ironwood | Aggiornamento di rete NU6.3, attivo sulla mainnet dal blocco 3,428,143 del 28 luglio 2026. Ironwood aggiunge una nuova pool schermata basata sul circuito Orchard corretto e sigilla la pool Orchard originale, così chiunque può verificare che l'offerta circolante sia corretta. Le regole di consenso sono specificate in [ZIP 258](https://zips.z.cash/zip-0258). [Ironwood](/zcash-tech/ironwood) |

## J

| Termine | Definizione |
|------|-----------|
| JubJub | Una curva ellittica progettata per essere implementata in modo efficiente nei circuiti zk-SNARK. |

## K

| Termine | Definizione |
|------|-----------|
| Portafoglio Keystone | Un portafoglio hardware isolato dalla rete con supporto nativo per Zcash (Orchard schermato), compatibile con ZODL per la firma offline. [Keystone](https://keyst.one) |

## L

| Termine | Definizione |
|------|-----------|
| Layer-1 | Si riferisce a una rete di base e alla sua infrastruttura sottostante. Le blockchain Layer-1 possono convalidare e finalizzare transazioni senza bisogno di un'altra rete. Zcash è una blockchain L1. |
| librustzcash | Un workspace Rust che contiene tutti i crate e le dipendenze per lavorare con Zcash. [repository](https://github.com/zcash/librustzcash) |
| lightwalletd | Un server senza stato che fornisce ai light client informazioni sulla blockchain. [lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| Termine | Definizione |
|------|-----------|
| Metriche | Le metriche della rete sono disponibili [qui](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| Metadati | Dati generati insieme alla transazione Zcash di un utente. Possono includere l'altezza del blocco, la versione della transazione, l'altezza di scadenza e così via. |
| SDK mobile | Un SDK leggero che collega Android a Zcash, consentendo alle app Android di terze parti di inviare e ricevere transazioni schermate. [GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| Mining | Il processo in cui, per ogni blocco, i nodi della rete Zcash competono eseguendo calcoli matematici complessi per trovare una soluzione in base a una difficoltà che si adegua automaticamente. [Guida](https://z.cash/mining-zcash/) |
| Firma multisig | Un indirizzo che richiede le firme di più chiavi private per spendere fondi. Gli script multisig nativi funzionano solo con indirizzi trasparenti. La firma threshold schermata è in fase di sviluppo con FROST. |

## N

| Termine | Definizione |
|------|-----------|
| Meccanismo di sostenibilità della rete (NSM) | Una proposta di Shielded Labs per bruciare una parte delle commissioni di transazione, così il budget di sicurezza a lungo termine del protocollo non dipende interamente dall'emissione. Specificato in ZIP 234, in fase di revisione nel 2026. |
| Nighthawk | Un ex portafoglio mobile Zcash di Nighthawk Apps. I suoi portafogli Zcash non sono più mantenuti e Nighthawk Wallet 3.0 è stato sviluppato invece per DarkFi. Per spostare i fondi da un vecchio seed di Nighthawk, consulta [Recupero dei fondi](/using-zcash/recovering-funds). |
| Portafoglio Noir | Un portafoglio Zcash basato su estensione per browser, supportato da Zcash Community Grants, progettato per collegare direttamente le ZEC schermate alle applicazioni del browser, senza affidarsi a codici QR e trasferimenti manuali. [zknoir.com](https://www.zknoir.com/) |
| NU5 | Il sesto aggiornamento di rete principale per Zcash, che introduce la pool schermata Orchard e gli indirizzi unificati. [Maggiori informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Il settimo aggiornamento di rete principale per Zcash, che modifica il sussidio per blocco per finanziare il programma Zcash Community Grants e il Deferred Dev Fund Lockbox. Attivato alla fine del 2024. [Maggiori informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | L'aggiornamento di rete successivo a Ironwood, attivato sulla mainnet all'altezza 3,543,405 il 6 novembre 2026 (UTC). In base a [ZIP 259](https://zips.z.cash/zip-0259) introduce blocchi da 25 secondi (ZIP 218), il Meccanismo di sostenibilità della rete con riciclo delle commissioni (ZIP 235 e 237) e la fine delle transazioni di versione 4, che rende non spendibili i fondi Sprout (ZIP 2003). Non aggiunge un nuovo formato di transazione; Tachyon e gli Shielded Assets Zcash non ne fanno parte. |

## O

| Termine | Definizione |
|------|-----------|
| Sincronizzazione cieca (Oblivious Synchronization) | Un metodo in fase di sviluppo nel progetto Tachyon che consente a un portafoglio di richiedere i dati di cui ha bisogno a un server non attendibile senza rivelare quali note sta cercando. Il server non scopre mai i tuoi nullifier, perché il protocollo li fa evolvere in modo non collegabile. [Approfondimento](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | La pool schermata introdotta in NU5. Ironwood l'ha sigillata dopo aver scoperto un bug di correttezza, quindi non puoi più inviare o ricevere all'interno di Orchard. I fondi escono solo attraverso il turnstile (tornello). [Pool schermate](/using-zcash/shielded-pools) |
| Overwinter | Il 1° aggiornamento di rete per Zcash. [Altre informazioni](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| Termine | Definizione |
|------|-----------|
| Pagamenti | Puoi usare Zcash per gli acquisti di tutti i giorni tramite diversi fornitori di servizi di pagamento. [App di pagamento](https://z.cash/pay-with-zcash/) |
| PCD (dati accompagnati da prove) | Una primitiva in cui i dati sono accompagnati da una prova della propria correttezza, così combinando i dati si combinano anche le prove. Il progetto Tachyon ricostruisce il protocollo schermato attorno ai PCD, consentendo a ogni portafoglio di conservare una prova ricorsiva della correttezza del proprio saldo, invece di dover scandire nuovamente la chain. L'implementazione Zcash è [Ragu](https://github.com/tachyon-zcash/ragu), che segue Halo e non richiede un trusted setup. |
| Rete peer-to-peer | Le reti P2P si basano sul concetto di decentralizzazione. L'architettura fondamentale della tecnologia blockchain. |
| PIR (recupero privato delle informazioni) | Tecniche che consentono di recuperare un record da un server senza che il server sappia quale record hai richiesto. Sono oggetto di ricerca attiva per Zcash, come metodo per consentire ai portafogli leggeri di recuperare ciò che serve senza rivelare cosa stanno cercando. |
| Podcast | [Radiolab (Zcash Ceremony)](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast in spagnolo](https://www.youtube.com/@ZcastEsp) |

## Q

| Termine | Definizione |
|------|-----------|
| Codice QR | Codice leggibile da una macchina, usato per codificare gli indirizzi Zcash e facilitarne la scansione. Gli indirizzi unificati (UA) vengono in genere condivisi tramite codici QR nei moderni portafogli Zcash. |
| Recuperabilità quantistica | Proprietà delle note Ironwood, specificata in [ZIP 2005](https://zips.z.cash/zip-2005), che consente di recuperare il registro on-chain di una moneta se un futuro computer quantistico violerà la crittografia che oggi lo protegge. È una via di recupero, non una resistenza quantistica, e si applica alle note Ironwood, non ai fondi Sprout, Sapling o Orchard esistenti. |

## R

| Termine | Definizione |
|------|-----------|
| Frase di recupero | Sequenza di 12 o 24 parole usata per fare il backup e ripristinare un portafoglio. In Zcash, questa frase rigenera le chiavi di spesa e di visualizzazione, rendendola fondamentale per recuperare i fondi e proteggerli. |

## S

| Termine | Definizione |
|------|-----------|
| Sapling | Importante aggiornamento di rete che ha introdotto notevoli miglioramenti di efficienza per le transazioni schermate e ha aperto la strada all'adozione sui dispositivi mobili. Attivato al blocco 419200. |
| Divulgazione selettiva | Consente al proprietario di un indirizzo schermato di condividere selettivamente chiavi di visualizzazione o informazioni sui pagamenti con terze parti, mantenendo privati i dati per tutti gli altri. |
| Indirizzo schermato | Chiamato anche zaddr. Inizia con z. Nasconde mittente, destinatario, importo e memo usando zk-SNARKs. |
| Shielded Labs | Organizzazione indipendente che lavora sull'economia del protocollo Zcash e sul consenso. Attualmente guida Crosslink e il meccanismo di sostenibilità della rete. [GitHub](https://github.com/ShieldedLabs) |
| Transazione schermata | Transazione che avviene esclusivamente tra indirizzi schermati. È completamente privata sulla blockchain. |
| Sol/s | Soluzioni al secondo: misura le prestazioni del mining di Equihash. |
| Chiavi di spesa | Chiavi private che consentono di spendere da un indirizzo schermato (e anche di visualizzare saldo e cronologia). |
| Sprout | La versione originale del protocollo schermato di Zcash (lanciata nel 2016). |

## T

| Termine | Definizione |
|------|-----------|
| Tachyon | Programma di scalabilità di Zcash. Non fa parte di NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) e non ha una data di attivazione. Sposta i portafogli dalla scansione di ogni blocco verso uno stato del portafoglio accompagnato da prove, la sincronizzazione cieca (Oblivious Synchronization) e uno stato dei nodi eliminabile, con l'obiettivo di raggiungere migliaia di transazioni al secondo per il traffico schermato. [Sito del progetto](https://tachyon.z.cash/overview/) |
| TAZ | Zcash della testnet (valuta di test priva di valore). |
| Testnet | Blockchain separata per testare aggiornamenti e funzionalità prima della mainnet. |
| Livello di finalità successivo (TFL) | Ricerca sull'aggiunta di un livello di finalità dopo la chain proof-of-work di Zcash, affinché i blocchi recenti possano essere finalizzati senza sostituire il mining. Crosslink è il design che ne è derivato. |
| Transazione | Pagamento tra utenti, inviato alla rete e infine confermato in un blocco. |
| Scadenza della transazione | Limite di altezza del blocco entro il quale un pagamento non minato può essere incluso. Un pagamento ordinario con altezza di scadenza N diversa da zero può essere minato nel blocco N o in uno precedente, ma non in N+1. Un'altezza pari a 0 disattiva la scadenza. Non è un timer per il rimborso automatico. [ZIP 203](https://zips.z.cash/zip-0203) |
| Commissione di transazione | Calcolata dal portafoglio in base alle azioni logiche della transazione ([ZIP 317](https://zips.z.cash/zip-0317)). Dal blocco Mainnet 3.590.000 (19 novembre 2026) è di 1.000 zatoshi per azione, quindi almeno 0,00002 ZEC ([ZIP 2009](https://zips.z.cash/zip-2009)); prima era di 5.000 per azione e almeno 0,0001 ZEC. I nodi possono rifiutarsi di inoltrare una transazione che paga meno. [Maggiori informazioni](/using-zcash/transactions#zcash-fees) |
| Indirizzo trasparente | Chiamato anche taddr. Inizia con t. È completamente pubblico (come Bitcoin). |
| Transazione trasparente | Transazione che avviene esclusivamente tra indirizzi trasparenti: tutto è visibile pubblicamente. |
| Turnstile | Regola contabile che tiene traccia di quanto valore entra ed esce da ogni pool schermata, impedendo a una pool di rilasciare più di quanto vi è entrato. Usata a ogni transizione tra pool nella storia di Zcash e attualmente a protezione della migrazione da Orchard a Ironwood. [Maggiori informazioni](/zcash-tech/the-turnstile) |

## U

| Termine | Definizione |
|------|-----------|
| Indirizzo unificato | Formato moderno di indirizzo (introdotto in NU5) che supporta pagamenti trasparenti e schermati in un'unica stringa. |
| Attivazione dell'aggiornamento | Altezza specifica del blocco alla quale un aggiornamento di rete (ad es. NU5, NU6) si attiva automaticamente. |

## V

| Termine | Definizione |
|------|-----------|
| Viewing Key | Chiave privata che consente di visualizzare il saldo e la cronologia delle transazioni di un indirizzo schermato senza poter spendere i fondi. |

## W

| Termine | Definizione |
|------|-----------|
| Portafoglio | Software o hardware che conserva le chiavi private e ti consente di inviare e ricevere ZEC. Tra i portafogli attivi ci sono ZODL (iOS/Android), Zingo! (dispositivi mobili/desktop), Zkool (dispositivi mobili/desktop), Zallet (portafoglio full node, in beta) e Keystone (hardware). Per l'elenco completo, consulta [Zcash portafogli dell'ecosistema](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | Il primo SDK JavaScript per Zcash, realizzato da ChainSafe per gli ambienti browser. È alla base dello snap Shielded Wallet di Zcash, che ha portato le transazioni schermate di ZEC su MetaMask. |

## X

| Termine | Definizione |
|------|-----------|

## Y

| Termine | Definizione |
|------|-----------|
| YWallet | Portafoglio Zcash incentrato sulla privacy che supporta Orchard, Sapling e indirizzi trasparenti, noto per la sincronizzazione veloce. Non è più mantenuto: il suo sviluppatore ha confermato che non verrà aggiornato per Ironwood, quindi non può più seguire la rete. Zkool, dello stesso sviluppatore, è il successore mantenuto. |

## Z

| Termine | Definizione |
|------|-----------|
| Zcash | Criptovaluta incentrata sulla privacy che usa zk-SNARKs. Combina pagamenti trasparenti (come Bitcoin) e pagamenti completamente schermati. |
| Zcash Foundation | Organizzazione indipendente senza scopo di lucro che sostiene l'ecosistema Zcash, finanzia lo sviluppo e promuove la privacy. |
| Rete Zcash | Rete peer-to-peer di nodi che convalida le transazioni e mantiene la blockchain. |
| ZEC | Codice ufficiale della valuta Zcash. |
| Stack Z3 | I tre programmi che insieme sostituiscono zcashd: Zebra per il nodo, Zaino per l'indicizzazione, Zallet per il portafoglio. [Stack Z3](/zcash-tech/z3-stack) |
| Zerocash | Protocollo accademico (2014) su cui si basa Zcash. |
| Zaino | Indicizzatore che fornisce dati al portafoglio da un nodo Zebra, scritto in Rust da Zingo Labs. Si occupa dell'indicizzazione che zcashd svolgeva per i portafogli leggeri. [Zaino](/zcash-tech/zaino) |
| Zakura | Full node Zcash indipendente, progettato per scalare e diretto da Sean Bowe e Dev Ojha. Si sincronizza più velocemente, elimina i blocchi in modo nativo e può eseguire zcashd al suo interno per i software che dipendono ancora da esso. [Zakura nodo](/zcash-tech/zakura-node) |
| Zallet | Portafoglio che sostituisce il portafoglio zcashd. Trasferisci un `wallet.dat` esistente invece di ripartire da zero. [Zallet](/zcash-tech/zallet) e il riferimento rapido di [Zallet](/using-zcash/zallet-quick-reference-guide) |
| Zebra | Full node che sostituisce zcashd, mantenuto da Zcash Foundation. Eseguilo se ti serve un nodo di convalida. [Zebra full node](/zcash-tech/zebra-full-node) |
| zcashd | Il full node e portafoglio Zcash originale, ora dismesso. La versione 6.20.0 si è arrestata da sola al blocco 3417100 il 18 luglio 2026 e non ha mai supportato NU6.3. Esegui lo stack Z3 oppure Zakura. [Guida alla migrazione](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Proposta di miglioramento Zcash: il processo di governance della comunità usato per proporre e ratificare modifiche al protocollo. [ZIP Repository](https://github.com/zcash/zips) |
| ZODL | Open Development Lab di Zcash. Organizzazione indipendente fondata all'inizio del 2026 da Josh Swihart e dall'ex team di ingegneria di Electric Coin Company, dopo le loro dimissioni a causa di una controversia sulla governance con Bootstrap. Nel marzo 2026 ha raccolto oltre 25 milioni di dollari in un round seed e mantiene il portafoglio ZODL, rinominato da Zashi nel febbraio 2026. [zodl.com](https://zodl.com) |
| zk-SNARKs | Argomenti di conoscenza succinti non interattivi a conoscenza zero: la crittografia alla base delle transazioni schermate di Zcash. Consente di dimostrare un'affermazione (ad es. una spesa valida) senza rivelare informazioni segrete. |
| ZSA (Zcash asset schermati) | Token emessi dagli utenti che ereditano la privacy schermata di Zcash, consentendo ad asset diversi da ZEC di circolare privatamente sulla rete. Specificati in [ZIP 226](https://zips.z.cash/zip-0226). Non fanno parte di NU7 ([ZIP 259](https://zips.z.cash/zip-0259)) e non hanno una data di attivazione. |

---

**Ultimo aggiornamento:** ottobre 2026
**Vuoi contribuire?** [Modifica questa pagina su GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)
