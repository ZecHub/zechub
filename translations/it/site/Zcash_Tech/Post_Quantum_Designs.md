<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Progetti post-quantum

## In breve

- Il sito [Post-Quantum Zcash](https://zcash.github.io/pqzcash/) è un archivio pubblico di ricerca sui progetti candidati a rendere i protocolli Zcash schermati sicuri anche contro gli attacchi quantistici.
- Documenta e confronta sistemi di prova e schemi di commitment, compreso il lavoro relativo a Ragu e al progetto Tachyon.
- Tra i principali candidati ci sono **Kishu**, basato su reticoli, e **Hinoki** e **Tanuki**, basati su hash. Hinoki ha un prototipo; gli altri sono attualmente modelli delle prestazioni.
- Non è stata presa alcuna decisione sull'adozione. Qualsiasi modifica richiederebbe il consenso della community, una ZIP e un aggiornamento di rete.
- Questo lavoro è complementare alle iniziative già in corso: le note recuperabili in caso di attacchi quantistici in Ironwood (ZIP 2005) e le firme trasparenti post-quantum tramite Bonsai (NU8).

## Di cosa si tratta

[Post-Quantum Zcash](https://zcash.github.io/pqzcash/) è nato come documentazione di una proposta di Daira-Emma Hopwood ed è diventato un archivio di ricerca condiviso tra organizzazioni. Il documento principale è il libro pubblicato a partire dal repository. I modelli, i dati e le note di supporto si trovano insieme al libro.

Il sito chiarisce che si tratta di ricerca e analisi. Non tutti i candidati sono concretamente implementabili, e i compromessi potrebbero cambiare con l'evolversi delle conoscenze sulle vulnerabilità del logaritmo discreto. In futuro si prevede di includere la verifica formale delle affermazioni sui progetti.

Repository del codice sorgente: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## Candidati principali

Attualmente sono messi in evidenza tre varianti dei sistemi di prova:

- **Kishu** — basato su reticoli
- **Hinoki** — basato su hash (esiste un'implementazione prototipale)
- **Tanuki** — basato su hash (solo modelli delle prestazioni)

Il libro esamina anche schemi di commitment adatti a costruzioni come Ragu (lo schema proof-carrying data associato al progetto Tachyon), confrontando le opzioni basate su reticoli e su hash con l'attuale modello di riferimento pre-quantistico.

## Come si inserisce nella roadmap

La transizione post-quantum di Zcash avviene per fasi:

1. **Già attivo** — Ironwood (NU6.3) ha introdotto note recuperabili in caso di attacchi quantistici (ZIP 2005). Offrono a chi possiede note nella pool Ironwood una via di recupero se le ipotesi sulle curve ellittiche diventano insicure. Si tratta di recuperabilità, non di sicurezza post-quantum completa.
2. **A breve** — Bonsai fornisce firme post-quantum (basate su hash) per gli indirizzi trasparenti; il rilascio è previsto per NU8.
3. **A più lungo termine** — Costruzioni schermate pienamente post-quantum (prove, firme e commitment in grado di resistere agli avversari quantistici). I progetti documentati su Post-Quantum Zcash riguardano questa fase.

Tra le iniziative correlate ci sono il progetto Tachyon (che aumenta la scalabilità e, come effetto collaterale, offre privacy post-quantum) e Epoch (ricerca sulla crittografia post-quantum ad alta affidabilità presso Shielded Labs).

## Pagine correlate

- [Sicurezza post-quantum in Zcash](/zcash-tech/post-quantum-security)
- [Zcash è post-quantum?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Progetto Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## Link esterni

- [Libro Post-Quantum Zcash](https://zcash.github.io/pqzcash/)
- [Repository pqzcash](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (recuperabilità in caso di attacchi quantistici)
- [Bonsai](https://bonsai.zakura.com/)
- [Progetto Tachyon](https://tachyon.z.cash/)
