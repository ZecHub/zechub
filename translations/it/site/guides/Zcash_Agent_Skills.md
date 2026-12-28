<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zcash Competenze degli agenti: conoscenze aggiornate su Zcash per agenti di programmazione basati sull'IA

[zcash-skills](https://github.com/zcashlabs/zcash-skills) è una raccolta open source di competenze per agenti pubblicata da [Zcash Labs](/zcash-organizations/zcash-labs). Una competenza è un file `SKILL.md` che un agente di programmazione basato sull'IA legge prima di lavorare a un'attività, affiancato da note di riferimento più dettagliate. Questa raccolta esiste perché la maggior parte dei modelli ha appreso uno stack Zcash ormai superato: con le sue parole, "`zcashd` è deprecato, il pool Orchard è stato congelato alla versione NU6.3 a favore di Ironwood, e lo stack di sviluppo è Zakura + lightwalletd/Zaino + le crate `librustzcash`/`zakura-*`."

Questa pagina riassume cosa coprono le competenze, come installarle e quanto fidarti di loro. Rispecchia il repository a fine novembre 2026 (competenze verificate l'ultima volta il 26 novembre 2026). Il riferimento è il [README](https://github.com/zcashlabs/zcash-skills#readme) del progetto.

## In breve

- **14 competenze in due gruppi.** Otto generali (portafogli, pagamenti, light client, regole del protocollo, il nodo Zakura, l'SDK zcash.js, la migrazione Sprout e un router che sceglie quella giusta) e sei per lavorare nello stack Regtest [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura).
- **Installa l'intera cartella.** Le competenze rimandano l'una all'altra, quindi copiarne solo alcune interrompe l'instradamento.
- **I fatti sono raccolti in un'unica tabella.** Le affermazioni sensibili alla versione e alla data sono contenute in [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md); un verificatore e un processo notturno segnalano le competenze che riportano informazioni in contrasto con la tabella.
- **Controlla le date prima di farci affidamento.** Il repository delle competenze ha verificato i fatti l'ultima volta il 26 novembre 2026 e ora riporta correttamente che NU7 è attivo. NU7 è stato attivato su Mainnet al blocco 3,543,405 il 6 novembre 2026 (vedi [NU7](/zcash-tech/nu7)). I tag delle immagini e le versioni dei pacchetti possono comunque cambiare; ricontrolla tutto ciò che riguarda altezza o versione.
- **Con licenza MIT.** Il branch predefinito è `add-initial-skills`, non `main`.

## Le competenze

| Competenza | Cosa copre |
|:--|:--|
| `zcash` | Il punto di partenza quando un'attività attraversa i confini tra portafoglio, pagamento, light client, nodo o protocollo, o quando non è chiaro a quale livello appartenga |
| `zcash-wallet` | Account, seed, chiavi, chiavi di visualizzazione, indirizzi unificati, selezione dei receiver e richieste di pagamento ZIP 321 |
| `zcash-payments` | Creare, firmare, inviare, ritentare e tracciare pagamenti: selezione degli input, commissioni ZIP 317, memo, scadenza e conferma |
| `zcash-light-client` | Sincronizzazione dei compact block, date di creazione, individuazione delle note, alberi dei commitment, riorganizzazioni e ripristino del portafoglio tramite lightwalletd o Zaino |
| `zcash-protocol` | Regole del consenso, attivazione degli aggiornamenti di rete, formati delle transazioni (v5/v6), verifica delle prove e convalida dei nodi |
| `zcashjs` | L'SDK [`@zcashlabs/zcash.js`](/guides/zcash-js) su Node.js e nei browser: query della chain, portafogli locali, invio, schermatura e firma PCZT |
| `zakura` | Eseguire o integrare il full node [Zakura](/zcash-tech/zakura-node): modalità di compatibilità zcashd, pruning e snapshot, Regtest e il suo stack P2P v2 sperimentale |
| `sprout-rescue` | Trasferire fondi Sprout obsoleti con lo strumento di migrazione di zcashd (`z_setmigration`, `z_getmigrationstatus`) e considerare il compromesso dell'esposizione trasparente (vedi [Sprout](/zcash-tech/sprout)) |
| `ths` e cinque competenze `ths-*` | Modifiche nel repository Thus Spoke Zakura: il launcher `ths`, il server del portafoglio, la dashboard, la verifica live di Docker e le release |

Le competenze `zcash-*` sono pensate per funzionare con qualsiasi nodo o libreria usati da un progetto. Le competenze `ths-*` descrivono un singolo repository e il progetto chiede agli agenti di verificare il loro comportamento consultando `AGENTS.md` e il codice sorgente del repository.

Ogni competenza indica le regole che un agente tende a sbagliare. Ecco alcuni esempi dalle competenze generali: mantieni gli importi in zatoshi interi e formatta ZEC solo per la visualizzazione; considera un invio scaduto per timeout come un esito sconosciuto da riconciliare, non come un fallimento da ritentare alla cieca; una richiesta ZIP 321 con un parametro `req-` sconosciuto è interamente non valida; la commissione convenzionale di ZIP 317 è una regola del portafoglio, non una regola di consenso.

## Installazione

Clona il repository e copia l'intera cartella `skills/` nella directory delle competenze del tuo agente. Il README indica due destinazioni:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Se l'agente legge invece un URL, indirizzalo a [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). Quel file radice rimanda alle singole competenze: è un punto di accesso, non una competenza a sé. La stessa raccolta di competenze è consultabile su [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

Per provare le competenze con uno stack reale, esegui [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), l'ambiente Regtest usa e getta (nodo, server per light wallet, dashboard, faucet e portafoglio di sviluppo) attorno al quale sono state scritte diverse competenze. La guida ZecHub per [Thus Spoke Zakura su Akash](/guides/thus-spoke-zakura-akash) mostra un modo per ospitarlo.

## Come vengono mantenuti aggiornati i fatti

Le affermazioni che diventano obsolete, come altezze degli aggiornamenti, ID dei branch, tag delle immagini e versioni dei pacchetti, sono raccolte in un'unica tabella, `docs/versioned-facts.md`, ciascuna con un valore, una data di "verifica" e una fonte. `python3 docs/check-facts.py` segnala ogni testo delle competenze che contraddice la tabella, mentre `--upstream` confronta anche la tabella con le fonti upstream che cita. Un processo notturno di rilevamento delle discrepanze si interrompe in caso di entrambi i tipi di incongruenza. Dal 5 novembre 2026, il verificatore accetta fonti GitHub solo da organizzazioni ufficiali Zcash.

Questo rileva i testi delle competenze in contrasto con la tabella, ma non una tabella rimasta indietro rispetto alla rete. Il repository delle competenze ha verificato i fatti l'ultima volta il 26 novembre 2026 e ora riporta che NU7 è attivo su Mainnet. Le versioni precedenti della tabella descrivevano ancora NU7 come una bozza e indicavano l'immagine del nodo Thus Spoke Zakura alla versione `zakuracore/zakura:1.7.0` (Zakura nel frattempo ha rilasciato la versione 1.8.x). Prima di agire, verifica tutto ciò che riguarda altezze, versioni o aggiornamenti consultando le pagine [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) e [Aggiornamenti di rete](/start-here/network-upgrades) oppure gli ZIP.

## Valutazioni

Il repository include [valutazioni degli agenti](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) separate dal verificatore dei fatti. Ci sono tre attività di ricerca delle fonti su Thus Spoke Zakura, ciascuna con quattro criteri di valutazione, e diciassette richieste di instradamento (dieci che dovrebbero selezionare una determinata competenza e sette casi simili in cui non dovrebbero farlo). Ogni attività viene eseguita due volte sulla stessa fonte bloccata a una versione precisa, una volta con le competenze candidate e una volta senza, in sessioni `codex exec` nuove e di sola lettura con le stesse impostazioni del modello. Il README le definisce "un test di ablazione esplicito sul caricamento delle competenze, non un test di invocazione automatica nativa": misura se le competenze sono utili una volta caricate, non se un agente le trova da sé.

## Limiti

- **Sono indicazioni, non specifiche.** La [specifica del protocollo](https://zips.z.cash/protocol/protocol.pdf) e gli [ZIP](https://zips.z.cash) restano le fonti autorevoli. La `SKILL.md` radice stessa avverte gli agenti che una bozza ZIP, una convenzione del portafoglio e una regola di consenso hanno pesi diversi.
- **Fotografia di un momento preciso.** Leggi le date di "verifica" nella tabella dei fatti. Una competenza corretta per una release può diventare errata dopo il successivo aggiornamento di rete.
- **Di proposito, l'ambito è ristretto.** Sei delle quattordici competenze sono specifiche di Thus Spoke Zakura. I progetti basati su Zebra, Zallet o sugli SDK per dispositivi mobili ricevono solo le competenze generali.

## Cronologia

Le competenze `zcash-*` e `ths-*` sono state avviate a partire da [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) e aggiornate sulla base del codice sorgente attuale di Thus Spoke Zakura. Zcash Labs ha creato il repository il 30 settembre 2026, ha aggiunto le competenze `zcashjs` e `sprout-rescue` a ottobre e ha una pull request aperta per una competenza dedicata agli explorer ShieldedScan.

## Pagine correlate

- [Zcash Labs](/zcash-organizations/zcash-labs): l'organizzazione che sta dietro alle competenze, zcash.js e Thus Spoke Zakura.
- [Zcash Guida per sviluppatori JS](/guides/zcash-js): l'SDK coperto dalla competenza `zcashjs`.
- [Thus Spoke Zakura su Akash](/guides/thus-spoke-zakura-akash): come ospitare lo stack Regtest descritto dalle competenze `ths-*`.
- [Zakura Node](/zcash-tech/zakura-node): il full node coperto dalla competenza `zakura`.
- [Risorse per sviluppatori](/start-here/developer-resources): una panoramica più ampia degli strumenti per sviluppatori Zcash.

## Risorse

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (repository)
- [Indice delle competenze](https://zcashlabs.github.io/zcash-skills/)
- [Tabella dei fatti per versione](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Valutazioni degli agenti](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Ultimo aggiornamento:** novembre 2026
