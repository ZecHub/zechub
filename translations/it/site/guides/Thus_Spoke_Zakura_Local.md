<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Thus Spoke Zakura (THS) — Sviluppo locale con Regtest

Thus Spoke Zakura (`ths`) è un ambiente **Regtest** usa e getta Zcash che esegue Zakura, lightwalletd e una dashboard collegata a un portafoglio. È il modo più rapido per testare portafogli, applicazioni e il comportamento del protocollo (incluso NU7) sul tuo computer.

**v0.5.0** (25 novembre 2026) rende il runtime nativo l'opzione predefinita e aggiunge controlli flessibili per il mining, un'altezza di attivazione configurabile di NU7, nuovi strumenti CLI e l'integrazione dei test di Node.js.

> **Attenzione**: solo Regtest. Le monete di test non hanno valore e le chiavi di sviluppo sono pubbliche. Non inviare mai fondi reali a un indirizzo generato da questo ambiente.

---

## Avvio rapido

Su macOS 12+ o Linux con glibc 2.35+ (Intel o ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

L'avvio può richiedere alcuni minuti. Quando `ths` stampa che l'istanza è pronta, si apre la dashboard. Tieni aperto il terminale mentre la usi.

L'account 1 parte con 5 Ironwood ZEC. Usa la dashboard o la CLI per finanziare altri account e inviare pagamenti.

---

## Controlli del mining

La versione v0.5.0 aggiunge diversi modi per controllare la produzione dei blocchi:

| Modalità | Comando | Caso d'uso |
|------|---------|----------|
| Manuale | Predefinita o `--no-auto-mine` | Controllo preciso sul momento in cui vengono prodotti i blocchi |
| Intervallo fisso | `ths start --block-time <SECONDS>` | Simulare intervalli regolari tra i blocchi |
| Attivato dalla mempool | `ths start --mine-on-mempool` | Fare mining non appena compare una transazione |
| Disattiva il mining automatico | `--no-auto-mine` | Controllo completamente manuale |

Esempio con un intervallo di 10 secondi tra i blocchi:

```bash
ths start --block-time 10
```

---

## Attivazione configurabile di NU7

Puoi scegliere l'altezza del blocco alla quale si attiva NU7:

```bash
ths start --nu7-height 100
```

L'altezza scelta è mostrata nella pagina Network della dashboard. È utile per testare il comportamento del portafoglio e del protocollo sia prima sia dopo l'attivazione di NU7 su una chain privata.

---

## Interrogazioni RPC

Interroga direttamente il nodo Zakura:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (o `--env`) stampa gli indirizzi dell'API locale, dell'RPC di Zakura e di lightwalletd per l'istanza in esecuzione.

---

## Altri comandi CLI utili

- `ths completions` — genera i completamenti per la shell
- `ths wallet send --to-address <ADDRESS>` — invia a un indirizzo esterno
- `ths wallet quote` — ottieni un preventivo di pagamento
- `ths reorg --depth 3` / `ths rollback --depth 3` — testa le riorganizzazioni della chain

---

## Test Node.js

Il pacchetto `@zcashlabs/thsjs` (disponibile dai sorgenti) ti permette di avviare e arrestare reti THS isolate dai test di Node.js. È utile per i test di integrazione automatizzati che richiedono una chain Regtest pulita.

Per i dettagli sull'utilizzo, consulta il repository: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Alternativa Docker

Il runtime nativo è l'opzione predefinita in v0.5.0. Per usare invece Docker:

```bash
ths start --docker
```

---

## Correlati

- [Zakura Nodo](/zcash-tech/zakura-node)
- [Thus Spoke Zakura su Akash](/guides/thus-spoke-zakura-akash) (distribuzione cloud)
- [Zcash RPC e indicizzazione del nodo](/guides/zcash-node-rpc-and-indexing)
- Libro e documentazione ufficiali: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Sito web: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
