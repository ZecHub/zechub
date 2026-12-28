[![Modifica pagina](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Namada Protocol

Namada è una blockchain proof-of-stake di livello 1, progettata per la privacy interchain e indipendente dagli asset. Qualsiasi asset che raggiunga Namada, fungibile o meno, può essere trasferito tramite un unico pool schermato condiviso, che utilizza una versione potenziata del design Sapling di Zcash.

> **Stato.** La mainnet di Namada è stata lanciata a dicembre 2024. L’alleanza con Zcash descritta di seguito è nata come proposta nel 2023. L’airdrop schermato ZEC–NAM era ancora in fase di definizione nelle discussioni del Zcash Community Forum nel 2025 e nel 2026, e non è stato confermato che il bridge Zcash–Namada sia operativo. Consultate [forum](https://forum.zcashcommunity.com) e [namada.net](https://namada.net/blog) prima di fare affidamento su uno dei due.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Come funziona la privacy

Namada utilizza il **Multi-Asset Shielded Pool (MASP)**, una versione potenziata del circuito Sapling di Zcash. Tutti gli asset supportati, compresi gli NFT collegati tramite bridge da Ethereum, ATOM e NAM, condividono lo stesso insieme schermato, perciò un trasferimento schermato ha lo stesso aspetto indipendentemente da ciò che trasferisce.

![Diagramma della transazione di asset schermati](/content-images/image-1-512c639d56.webp)

- **Un unico insieme condiviso.** La privacy non è suddivisa tra gli asset. Un token con poco volume ottiene la stessa protezione di uno molto utilizzato, e un maggior numero di utenti migliora l’insieme per tutti.
- **zk-SNARKs per tutti i token.** Namada trasferisce privatamente token nativi e non nativi, fungibili e non fungibili, con zk-SNARKs, proprio come Zcash fa per ZEC.
- **Ricompense per l’insieme schermato.** Il circuito MASP aggiornato include un Convert Circuit che premia chi detiene asset schermati. Namada considera l’insieme schermato un bene pubblico non esclusivo e anti-rivale, e le ricompense finanziano la privacy in quanto tale.

Per saperne di più, leggete [introduzione al protocollo](https://namada.net/blog/what-is-namada) di Namada.

## Connessione ad altre chain

- **IBC.** Namada si connette a qualsiasi chain con finalità rapida che supporti il protocollo Inter-Blockchain Communication.
- **Bridge Ethereum.** Un bridge bidirezionale trustless fa parte del protocollo stesso, anziché essere un sistema separato. I validatori di Namada lo gestiscono insieme al software principale e fungono da relayer per i trasferimenti verso Namada. Per i trasferimenti verso Ethereum si utilizzano relayer esterni, che non hanno alcuna responsabilità nella convalida o nella sicurezza del bridge.
- **Sicurezza.** Il bridge applica controlli sui flussi a ogni connessione, e i trasferimenti Ethereum non validi sono considerati un’infrazione che può comportare lo slashing.

![Diagramma del bridge di Ethereum](/content-images/image-0fd8f754ba.webp)

## Velocità e commissioni

Namada abbina la generazione rapida delle prove al moderno consenso Byzantine Fault Tolerant (BFT). Prove meno costose rendono rapida la verifica dei trasferimenti schermati, mentre il consenso BFT garantisce la finalità: una volta confermata, una transazione è irreversibile, eliminando il rischio di doppia spesa o rollback. Il progetto afferma che questo permette commissioni basse e conferme rapide.

## Namada e Zcash

Nella sua [RFC per un’alleanza strategica](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash), il team Namada ha proposto tre iniziative a beneficio dei due asset, delle chain e delle community:

1. **Un fondo per le sovvenzioni** destinato a finanziare progetti a vantaggio sia di Zcash sia di Namada.
2. **Un airdrop di NAM** ai detentori di ZEC.
3. **Un bridge con fiducia minimizzata** tra Zcash e Namada. I detentori di ZEC (Zolders) potrebbero così usare ZEC su Namada e, tramite esso, accedere agli ecosistemi più ampi di Cosmos ed Ethereum.

![Diagramma dell’alleanza strategica Namada-Zcash](/content-images/image-2-68804c60f3.webp)

La discussione continua sul [Forum della comunità Zcash](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372).

## Link

- [Sito web di Namada](https://namada.net/)
- [Blog di Namada](https://namada.net/blog)
- [Documentazione di Namada](https://docs.namada.net/)
- [Video ufficiale: alleanza strategica Namada–Zcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)