<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo è un modo per dimostrare che un calcolo è stato eseguito correttamente senza rivelare i dati sottostanti e senza una cerimonia segreta per configurare il sistema. Sean Bowe l’ha scoperto presso Electric Coin Company, e la sua implementazione in produzione, Halo 2, è il sistema di dimostrazione del pool schermato di Zcash's Orchard.

## In breve

- Halo è un sistema di dimostrazione a conoscenza zero (zk-SNARK) che non richiede una configurazione fidata e supporta la ricorsione.
- Sean Bowe l’ha scoperto ([Articolo su Halo](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 è l’implementazione Rust.
- Zcash usa Halo 2 nel pool Orchard, attivato con NU5 il May 31, 2022 (solo-spesa da Ironwood, NU6.3).
- Open source con licenza [MIT e Apache 2.0](https://github.com/zcash/halo2#readme).

## Cosa è successo nel 2026

Halo 2 ha subito il suo primo grave incidente di sicurezza nel 2026. Il May 29, i ricercatori hanno scoperto un bug di soundness nel circuito Orchard: mancava un vincolo nel gadget che esegue la moltiplicazione scalare a base variabile (CVE-2026-54496). In teoria, consentiva a un prover disonesto di falsificare una prova apparentemente valida, creando o sottraendo valore all’interno del pool Orchard. Il bug era presente fin dall’attivazione di NU5 nel 2022. Non ci sono prove che sia mai stato sfruttato.

- **June 2:** un soft fork d’emergenza ha sospeso le transazioni Orchard.
- **June 3:** [NU6.2](/zcash-tech/nu6-2) ha corretto il circuito (`halo2_gadgets` 0.5.0 e `orchard` 0.14.0) e ha riabilitato Orchard.
- **July 28:** [Ironwood (NU6.3)](/zcash-tech/ironwood) ha aggiunto un nuovo pool e Orchard è passato alla modalità solo-spesa.

L’avviso pubblicato descrive un vincolo mancante in un gadget del circuito. Aggiunge inoltre che i danni erano limitati dal turnstile, che pone un limite al valore che può uscire da un pool. Nel July 2026 zkSecurity ha pubblicato un [audit del codice corretto](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 e halo2_gadgets 0.5.0), commissionato dalla Tachyon Foundation, e il suo rapporto afferma che i risultati non incidono sulla sicurezza del protocollo Orchard distribuito.

## Perché Halo è importante

### Nessuna configurazione fidata

I pool Zcash precedenti usavano sistemi di dimostrazione (BCTV14 per Sprout, Groth16 per Sapling) che richiedevano una cerimonia una tantum per creare parametri pubblici. Se il segreto alla base di quei parametri, il «rifiuto tossico», fosse stato conservato, qualcuno avrebbe potuto falsificare prove. Le cerimonie sono state condotte con attenzione, ma richiedevano comunque a tutti di fidarsi che il segreto fosse stato distrutto.

Halo elimina questo passaggio. Non c’è alcuna cerimonia né alcun segreto, quindi non c’è nulla da distruggere e nessun rischio da ripetere per l’aggiornamento successivo.

### Ricorsione

La composizione ricorsiva delle prove significa che una prova può avvalorare altre prove, così una grande quantità di lavoro verificato si riduce a un’unica prova compatta e rapida da controllare. Prima di Halo, questo richiedeva una configurazione fidata o molta potenza di calcolo.

La tecnica chiave di Halo è l’**ammortamento annidato**: collassa ripetutamente più istanze di problemi difficili nel corso di cicli di curve ellittiche, in modo che le prove possano ragionare efficientemente su sé stesse.

Un modo per immaginarlo: ogni nuovo timbro certifica la pila di timbri sottostante, quindi basta controllare l’ultimo per fidarsi dell’intera pila.

## Come funziona Halo 2

Halo 2 trasforma l’idea di Halo in una libreria Rust pratica, composta da tre parti:

1. **Uno schema di commitment polinomiale** (l’argomento del prodotto interno). Consente a un prover di assumere un commitment a un polinomio con un valore breve e di dimostrare in seguito il risultato della valutazione del polinomio nei punti scelti dal verificatore.
2. **Un sistema di dimostrazione in stile PLONK.** Offre ai progettisti molta flessibilità per creare implementazioni efficienti in base alle esigenze di un’applicazione.
3. **Uno schema di accumulazione.** Ogni nuova prova viene aggiunta a un oggetto chiamato accumulatore e ogni aggiunta tiene conto dello stato precedente. Verificare l’accumulatore corrente equivale quindi a verificare per induzione tutte le prove precedenti.

![Il rompicapo di Halo: come prove ripetute si riducono a una sola](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulo: ogni nuova prova viene incorporata nell’accumulatore che contiene tutti i controlli precedenti](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Dove viene usato Halo

**Zcash.** Il pool schermato Orchard usa Halo 2. [Progetto Tachyon](/zcash-tech/project-tachyon) si basa sui dati corredati di prove, una tecnica resa pratica dalla ricorsione di Halo, per scalare la verifica.

**Altri progetti.** Halo 2 è open source con licenza MIT e Apache 2.0, quindi chiunque può svilupparci sopra. Nel 2021 Electric Coin Company ha annunciato un accordo con Protocol Labs, la Filecoin Foundation e la Ethereum Foundation per esplorare la ricerca e lo sviluppo di Halo ([annuncio](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Questa pagina non elenca i progetti che lo usano oggi.

## Errori comuni

| Convinzione comune | Qual è la realtà |
| --- | --- |
| «Halo è un aggiornamento futuro che Zcash sta aspettando.» | Orchard funziona con Halo 2 da NU5 nel 2022. |
| «Il bug Orchard del 2026 era un difetto di Halo stesso.» | L’avviso descrive un vincolo mancante in un gadget del circuito Orchard. È stato corretto in NU6.2 e non ci sono prove che sia stato sfruttato. |
| «Halo 2 e l’articolo su Halo sono la stessa cosa.» | L’articolo descrive l’ammortamento annidato. Halo 2 è l’implementazione Rust, con uno schema di accumulazione e aritmetica in stile PLONK. |

## Pagine correlate

- [zk-SNARKs](/zcash-tech/zk-snarks): la tecnologia generale a cui appartiene Halo
- [NU6.2](/zcash-tech/nu6-2) e [Ironwood](/zcash-tech/ironwood): la correzione e il nuovo pool dopo il bug Orchard
- [Il tornello](/zcash-tech/the-turnstile): come si sposta il valore tra pool sottoposti ad audit
- [Progetto Tachyon](/zcash-tech/project-tachyon): il lavoro di scalabilità basato sui dati corredati di prove
- [Asset schermati di Zcash](/zcash-tech/zcash-shielded-assets): un’estensione di Orchard

## Per approfondire

- [Spiegazione tecnica: Halo su Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [La spiegazione di Sean Bowe su Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Un’introduzione a ZKP e Halo 2, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 con Daira e str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Panoramica di PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Documentazione**

- [Il libro di Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 su GitHub](https://github.com/zcash/halo2)
- [Risorse su Halo 2](https://github.com/mhchia/awesome-halo2)
- [Avviso di sicurezza GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), nelle note di rilascio di orchard 0.14.0
- [Audit di Zcash: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, July 2026