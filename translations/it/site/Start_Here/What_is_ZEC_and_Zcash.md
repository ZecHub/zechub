<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/What_is_ZEC_and_Zcash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Nozioni di base

## Che cos'è ZEC?

<iframe width="640" height="360" src="https://www.youtube.com/embed/J1Nr1VL5dGU" frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

ZEC è la valuta digitale della blockchain Zcash. Come Bitcoin, può essere detenuta e inviata senza una banca o altri intermediari. A differenza di Bitcoin, un pagamento non deve essere pubblico: la rete può verificarlo senza sapere chi ha pagato chi o quanto.

#### Perché è importante una valuta privata?

Su una blockchain pubblica come Bitcoin, ogni pagamento è visibile a tutti e spesso è possibile collegare gli indirizzi a persone reali. Chiunque venga a conoscenza del tuo indirizzo può leggere il tuo saldo e la tua cronologia. Le aziende che analizzano le blockchain lo fanno su vasta scala.

Il contante non funziona così. Zcash ti permette di scegliere quando divulgare informazioni finanziarie e a chi.

#### Risorse

- [Le ragioni a favore di Zcash e della privacy](https://www.zcashzeal.org/blog/the-case-for-zcash-amp-privacy)
- [Un ecosistema schermato](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Raccomandazioni sulla privacy di Zcash](https://z.cash/support/security/privacy-security-recommendations/)

## Che cos'è Zcash?

Zcash è una blockchain open source che implementa il protocollo Zerocash, che usa prove a conoscenza zero (zk-SNARKs) per proteggere [metadati della transazione](https://nym.com/blog/what-is-metadata). Il suo primo software per nodi derivava dal codice di Bitcoin e la rete utilizza ancora il proof of work e un limite massimo di 21 milioni di monete. La privacy è la differenza principale.

#### Risorse

- [Le basi](https://z.cash/the-basics/)
- [Come funziona](https://z.cash/technology/)

## Schermato e trasparente

Zcash ha due tipi di indirizzi e la differenza determina quante informazioni rivela un pagamento.

| | Trasparente | Schermato |
|--|--|--|
| Mittente | Pubblico | Nascosto |
| Destinatario | Pubblico | Nascosto |
| Importo | Pubblico | Nascosto |
| Memo | Nessuno | Nota crittografata fino a 512 byte |
| Funziona come | Bitcoin | Contante |

I fondi si trovano in pool separati: il pool trasparente e i pool schermati (Sprout, Sapling, Orchard e Ironwood). Il trasferimento di fondi tra il pool trasparente e un pool schermato è pubblico, così come l'importo trasferito. Solo i trasferimenti che rimangono all'interno dei pool schermati sono completamente privati. La pagina [Pool schermati](/using-zcash/shielded-pools) spiega ciascun pool e [Indirizzi unificati](/zcash-tech/unified-addresses) mostrano come un solo indirizzo possa coprire diversi pool.

## Divulgare alle tue condizioni

La privacy su Zcash non equivale alla segretezza. Se un commercialista, un revisore o una controparte deve vedere la tua attività, puoi condividere una [chiave di visualizzazione](/zcash-tech/viewing-keys). Consente l'accesso in sola lettura a un account e non permette di effettuare spese. Una volta condivisa, non può essere revocata: condividi quindi la chiave più limitata che risponde alla domanda.

## Cosa non fa Zcash

- Non ti rende anonimo per impostazione predefinita. Usare un indirizzo trasparente, oppure spostare denaro dentro e fuori dai pool schermati con importi e in momenti riconoscibili, può lasciare una traccia.
- Non nasconde che una transazione sia avvenuta, ma solo ciò che contiene.
- Non protegge un dispositivo compromesso. Conserva la frase seed offline e in privato.

---

## Pagine correlate

- [Guida per i nuovi utenti](/start-here/new-user-guide) - guida introduttiva passo passo per i nuovi detentori di ZEC
- [Portafogli](/using-zcash/wallets) - scegli un wallet schermato per detenere i tuoi ZEC
- [Acquistare ZEC](/using-zcash/buying-zec) - dove e come acquistare ZEC
- [Pool schermati](/using-zcash/shielded-pools) - come i pool di Zcash mantengono private le transazioni
- [Indirizzi unificati](/zcash-tech/unified-addresses) - un solo indirizzo per diversi pool
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - divulgazione selettiva senza rinunciare al controllo delle spese
- [zk-SNARKs](/zcash-tech/zk-snarks) - la crittografia alla base della privacy di Zcash