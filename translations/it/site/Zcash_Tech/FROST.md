<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST

FROST consente a un gruppo di persone di condividere il controllo di una chiave. Ogni persona detiene una quota e un numero prestabilito di persone (per esempio, 3 su 5) deve cooperare per firmare. Il risultato è un’unica firma ordinaria, quindi chiunque osservi la rete non può capire che è intervenuta più di una persona.

## In breve

| | |
|---|---|
| **Nome completo** | Firme a soglia Schnorr flessibili e ottimizzate per i round |
| **Creato da** | Chelsea Komlo (University of Waterloo, Zcash Foundation) e Ian Goldberg (University of Waterloo) |
| **Cos’è** | Un protocollo di firma a soglia e generazione distribuita delle chiavi (DKG) |
| **Round** | Firma in due round, oppure in un solo round con una fase di preelaborazione |
| **Output** | Una firma Schnorr, quindi una transazione appare come una normale transazione |
| **Standard** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), giugno 2024 |
| **In Zcash** | Controllo condiviso dell’autorità di spesa di ZEC schermati, per custodia, deposito a garanzia, servizi non-custodial e Zcash Shielded Assets (ZSA) |

## Contesto: firme Schnorr

Una firma digitale Schnorr è un insieme di tre algoritmi: `KeyGen`, `Sign` e `Verify`. Il loro vantaggio principale in questo caso è che, quando più chiavi firmano lo stesso messaggio, le firme possono essere combinate in una sola. Questo può ridurre notevolmente le dimensioni dei pagamenti multisig e di altre transazioni con più partecipanti.

## Cosa aggiunge FROST

FROST è una versione a soglia dello schema Schnorr. In un contesto a soglia, un numero prestabilito di firmatari, ciascuno in possesso di una quota di una chiave privata comune, deve cooperare per firmare. La cooperazione richiede round di rete, il che è problematico quando le quote sono conservate su dispositivi con risorse limitate o le reti sono inaffidabili. FROST riduce questo costo:

- **Pochi round.** Funziona come protocollo a 2 round, oppure con un solo round di firma dopo una fase di preelaborazione.
- **Firma parallela.** Un numero illimitato di operazioni di firma può essere eseguito contemporaneamente in sicurezza, grazie a una tecnica che protegge anche dagli attacchi di contraffazione.
- **Gestione dei comportamenti scorretti.** Il protocollo può interrompersi se un partecipante si comporta in modo scorretto; quel partecipante viene identificato ed escluso dalle operazioni future.
- **Sicurezza Proven.** [Il documento](https://eprint.iacr.org/2020/852.pdf#page=16) dimostra la sicurezza contro gli attacchi a messaggi scelti, supponendo che il problema del logaritmo discreto sia difficile e che l’avversario controlli un numero di partecipanti inferiore alla soglia.

Video: [Cosa sono le firme a soglia? Chelsea Komlo a Zcon3](https://youtu.be/cAfTTfblzoU?t=110).
## Come funziona

1. **Generazione delle chiavi.** Gli *n* partecipanti eseguono un protocollo di generazione distribuita delle chiavi (DKG) per creare una chiave di verifica comune. Ciascuno ottiene una quota di chiave segreta privata e una quota di chiave di verifica pubblica.
2. **Firma.** Qualsiasi *t* degli *n* partecipanti esegue quindi il protocollo di firma a soglia e produce congiuntamente una firma valida Schnorr.

![Panoramica di FROST: generazione delle chiavi seguita dalla firma a soglia](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Un'analogia

FROST è come una cassetta di sicurezza che si apre solo quando un numero sufficiente di titolari autorizzati gira insieme la propria chiave. Non servono tutti i titolari: basta un numero prefissato, ad esempio 3 qualsiasi su 5. Una volta aperta, un osservatore esterno non può sapere quali titolari siano presenti, né che ne sia coinvolto più di uno. Allo stesso modo, un gruppo può autorizzare congiuntamente una transazione Zcash mentre la rete vede una sola firma dall'aspetto ordinario.

## Approfondimento

### Generazione delle chiavi (DKG)

Questa fase crea le quote di chiave segreta di lunga durata e una chiave di verifica congiunta, ed è eseguita da *n* partecipanti.

- FROST si basa sul DKG di Pedersen (GJKR03), che usa la condivisione del segreto di Shamir e la condivisione verificabile del segreto di Feldman come sotto-protocolli.
- Ciascun partecipante invia anche una prova a conoscenza zero del proprio segreto, che è a sua volta una firma Schnorr. Questo protegge dagli attacchi con chiavi rogue quando *t* ≥ *n*/2.
- Al termine, esiste una chiave di verifica congiunta `vk`. Ogni partecipante Pᵢ detiene una quota segreta di lunga durata `(i, skᵢ)` e una quota di chiave di verifica `vkᵢ = skᵢ·G`. Gli altri usano `vkᵢ` per verificare le quote di firma di Pᵢ, mentre le parti esterne usano `vk` per verificare le firme del gruppo.

### Firma a soglia

Questa fase usa la condivisione additiva del segreto e la conversione delle quote per generare il nonce di ogni firma senza interazioni aggiuntive. Usa inoltre tecniche di binding per impedire gli attacchi di contraffazione noti senza limitare la concorrenza.

**Preelaborazione (una volta, riutilizzata per molte firme).** Ogni partecipante prepara un numero fisso di coppie di punti di curva ellittica (EC) da usare in seguito.

![Fase di preelaborazione FROST: ciascun partecipante prepara coppie di punti della curva ellittica](/content-images/preprocess-5cbb14f892.webp)

**Round di firma 1.** Ogni partecipante Pᵢ genera una coppia privata di nonce `(dᵢ, eᵢ)` e i corrispondenti punti EC `(Dᵢ, Eᵢ)`, poi trasmette i punti a tutti e conserva le coppie che riceve.

**Round di firma 2.** È l'operazione in cui *t* degli *n* partecipanti collaborano per creare la firma. La tecnica centrale è la condivisione additiva del segreto *t*-su-*t*, che impedisce la contraffazione perché gli aggressori non possono combinare quote di firma appartenenti a operazioni di firma diverse, né riordinare i firmatari o i punti pubblicati.

![Firma FROST: i partecipanti combinano le quote di firma in un'unica firma Schnorr](/content-images/sign-402794d36a.webp)

Una volta calcolata la challenge `c`, ogni partecipante calcola una risposta `zᵢ` usando i propri nonce monouso e la propria quota di lunga durata (una quota Shamir di grado *t*−1 della chiave di gruppo), quindi trasmette `zᵢ`.

Leggi il [articolo completo](https://eprint.iacr.org/2020/852.pdf).
## FROST nell'ecosistema più ampio

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** ha creato una propria versione per i suoi sistemi di firma a soglia. Elimina il ruolo di aggregatore delle firme, così ogni partecipante verifica il lavoro degli altri, e sostituisce la fase di preelaborazione una tantum con un terzo round di firma.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)** è un wrapper per schemi a soglia come FROST, proposto per [Sidechain Liquid](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/). Garantisce che un quorum di firmatari onesti possa sempre ottenere una firma valida, anche in presenza di firmatari che causano interruzioni e di una latenza di rete molto elevata.
- **IETF.** La variante a 2 round è stata pubblicata come [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) nel giugno 2024, dopo la revisione da parte dell'IRTF Crypto Forum Research Group. È quindi uno schema standardizzato che può essere implementato da software, dispositivi hardware e servizi.

## Cosa significa per Zcash

FROST consente a più parti, che si trovano in luoghi diversi, di controllare congiuntamente l'autorità di spesa dei ZEC schermati. Nessuna singola persona detiene l'intera chiave e la transazione appare come qualsiasi altra transazione schermata. Ciò garantisce una forte resistenza al tracciamento dei pagamenti e limita i dati della blockchain disponibili per l'analisi.

Supporta i servizi di escrow, le tesorerie di DAO e team, i custodi e altri servizi non-custodial. È inoltre una soluzione naturale per gestire l'autorità di spesa e di emissione relativa a Zcash Shielded Assets (ZSA).

Per sapere quando usarlo, quali sono i compromessi e quali strumenti lo supportano, leggi [FROST e custodia a soglia](/zcash-tech/frost-threshold-custody). Per guide pratiche, consulta le guide [Zkool multifirma](/guides/zkool-multisig) e [Demo FROST di YWallet](/guides/ywallet-frost-demo).

## Errori comuni

- **Confondere FROST con il multisig tradizionale on-chain**. Il multisig tradizionale può rivelare on-chain la presenza di più firmatari o di più firme. FROST produce un'unica firma Schnorr aggregata, perciò una transazione è indistinguibile da una transazione con una sola firma.
- **Presumere che possa firmare un numero di partecipanti inferiore alla soglia**. Solo un numero di partecipanti pari alla soglia (t-out-of-n), che agiscono insieme, può produrre una firma valida; un gruppo più piccolo non può farlo.
- **Presumere che FROST nasconda ogni cosa off-chain**. FROST protegge la firma on-chain, ma il coordinamento tra i firmatari avviene comunque off-chain e richiede misure di privacy e sicurezza specifiche.
## Pagine correlate

- [FROST e custodia a soglia](/zcash-tech/frost-threshold-custody): quando usarlo e quali strumenti lo supportano.
- [Halo](/zcash-tech/halo): il sistema di prove ricorsivo e trustless utilizzato nel pool Zcash di tipo Orchard.
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys): divulgazione selettiva per le transazioni schermate.
- [Asset schermati di Zcash](/zcash-tech/zcash-shielded-assets): dove FROST aiuta a gestire l’autorità di spesa e di emissione.
- [Sincronizzazione del wallet Zcash](/zcash-tech/zcash-wallet-syncing): un altro componente fondamentale dell’infrastruttura per la privacy di Zcash.

## Approfondimenti

- [Coinbase: Firme a soglia](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Condivisione del segreto di Shamir: spiegazione ed esempio](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Breve video sulle firme digitali di Schnorr](https://youtu.be/r9hJiDrtukI?t=19)