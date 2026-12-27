# ZAP1 Attestazione Protocollo

ZAP1 consente a un'applicazione di dimostrare che è accaduto qualcosa, ad esempio un deployment, un pagamento o un trasferimento, senza pubblicarne i dettagli. Gli eventi vengono sottoposti ad hashing e inseriti in un albero Merkle, e solo la radice dell'albero viene scritta su Zcash, all'interno di un memo schermato. Chiunque disponga di una prova può verificarla rispetto alla blockchain. I dati degli eventi restano privati.

> **Stato:** ZAP1 è un progetto open source di terze parti, non uno standard Zcash riconosciuto. La sua bozza ZIP, [PR #1243](https://github.com/zcash/zips/pull/1243), era ancora aperta alla revisione nel novembre 2026.

## Come funziona

1. **Registrare i tipi di evento.** Un operatore definisce gli eventi di suo interesse (deployment, pagamenti, trasferimenti) e li invia alla propria istanza ZAP1.
2. **Sottoporre a hashing ogni evento.** Ogni evento diventa una foglia, sottoposta a hashing con BLAKE2b-256 con separazione di dominio, e le foglie vengono aggiunte a un albero Merkle.
3. **Ancorare la radice.** Al raggiungimento di una soglia, la radice viene codificata come memo `ZAP1:09` e inviata in una transazione Orchard schermata.
4. **Verificare.** Chiunque disponga dell'hash di una foglia può seguire il percorso dalla foglia alla radice e all'ancoraggio on-chain, senza doversi fidare dell'operatore.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Ogni operatore esegue la propria istanza, con le proprie chiavi, il proprio albero e i propri ancoraggi. Gli operatori non condividono nulla tra loro.

## Proprietà principali

- **Indipendente dall'applicazione:** qualsiasi operatore Zcash può definire i propri tipi di evento e le proprie stringhe di personalizzazione.
- **A tutela della privacy:** i payload degli eventi vengono prima sottoposti a hashing, perciò sulla blockchain arrivano solo gli hash.
- **Verificabile in modo indipendente:** per verificare una prova servono il pacchetto della prova e l'accesso alla blockchain, ma non occorre nulla da parte dell'operatore.
- **In direzione di ZIP 302:** il memo `ZAP1:09` attuale è un formato transitorio. L'obiettivo dichiarato è registrare l'attestazione come tipo di payload [ZIP 302](https://zips.z.cash/zip-0302) una volta che tale ZIP sarà definitivo.

## Cosa esiste

| Componente | Dettagli |
|---|---|
| Implementazione di riferimento | Rust, con licenza MIT |
| SDK di verifica | crate Rust su crates.io, con una build WASM |
| SDK JavaScript | Pubblicato su npm |
| Decoder di memo | Identifica memo ZAP1, ZIP 302 TVLV, di testo, binari e vuoti |
| Kit di conformità | 29 verifiche API e 14 verifiche del protocollo |
| Ancoraggio multipartitico | Progettazione FROST di firma a soglia 2-of-3 per la trasmissione degli ancoraggi |

A marzo 2026 il progetto indicava 4 ancoraggi sulla mainnet, che coprivano 14 foglie. Questi dati si riferiscono a quella data. Consulta il repository del progetto per i numeri aggiornati.

## Risorse

- [Codice sorgente](https://github.com/Frontier-Compute/zap1)
- [Specifica del protocollo](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Guida per operatori](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [Verification SDK (3)](https://crates.io/crates/zap1-verify)
- [Memo decoder (4)](https://crates.io/crates/zcash-memo-decode)
- [Bozza ZIP, PR #1243](https://github.com/zcash/zips/pull/1243)