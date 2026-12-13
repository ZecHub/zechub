<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Shielded_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zcash schermato, spiegato in modo semplice

## In breve

- Su una blockchain trasparente, chiunque può cercare un indirizzo, vedere il suo saldo e seguire i suoi fondi. Zcash schermato nasconde il **mittente, il destinatario e l'importo**, mentre la rete può comunque verificare che ogni pagamento sia valido.
- Il tuo indirizzo indica da che parte stai: `t` è pubblico, `u1` e `zs` sono schermati.
- ZEC schermato si trova nelle **pool**. Oggi la principale è **Ironwood**. Orchard è solo per la spesa e i suoi fondi stanno migrando a Ironwood.
- Non devi scegliere una pool. Condividi un indirizzo unificato (`u1...`) e il tuo portafoglio si occupa del resto.
- ZEC proveniente da un exchange spesso arriva in forma trasparente. **Schermalo prima di spenderlo.**
- Le commissioni sono basse, vengono stabilite per azione e sono visibili a tutti, anche in un pagamento completamente schermato.

---

## A chi è rivolto

- A chi detiene ZEC da poco e vuole sapere se i propri fondi sono privati
- A chiunque abbia prelevato ZEC da un exchange e non sappia cosa sia successo alla propria privacy
- A chi scrive o modera e ha bisogno di una pagina da condividere prima di indirizzare le persone ad approfondimenti

<br/>

## Cosa significa "schermato"

Ogni transazione su una blockchain trasparente lascia una traccia pubblica. Chiunque può cercare un indirizzo, vedere quanto contiene e seguire la provenienza dei suoi fondi e dove vanno in seguito. Questa traccia resta pubblica anche molto tempo dopo che il pagamento è stato effettuato.

Zcash ti offre una scelta. ZEC trasparente funziona come Bitcoin e chiunque disponga di un block explorer può seguirlo. ZEC schermato nasconde il mittente, il destinatario e l'importo alla vista del pubblico.

La rete deve comunque verificare due cose: che il mittente abbia davvero i fondi e che questi non vengano spesi due volte. Zcash lo verifica con le [prove a conoscenza zero](/zcash-tech/zk-snarks). Ogni pagamento schermato include una prova che dimostra il rispetto delle regole, e la rete la verifica senza vedere cosa contiene il pagamento. Questa privacy non deriva da un mixer o da un servizio di terzi. È integrata nel protocollo.

<br/>

## Il tuo indirizzo indica da che parte stai

| L'indirizzo inizia con | Cos'è | È privato? |
|---|---|---|
| `u1` | Indirizzo unificato. Un solo indirizzo che può contenere più receiver, compresi quelli schermati | Sì, quando il pagamento proviene da un saldo schermato |
| `zs` | Indirizzo schermato Sapling | Sì |
| `t` | Indirizzo trasparente | No. Funziona come Bitcoin |
| `tex1` | Indirizzo trasparente per exchange (TEX), usato da alcuni exchange per i depositi | No. I pagamenti a questo indirizzo sono pubblici |

Quando puoi, condividi il tuo indirizzo unificato. Un portafoglio che lo usa sceglie il receiver migliore tra quelli supportati, così non devi pensare alle pool.

Per saperne di più, consulta [Indirizzi unificati](/using-zcash/unified-addresses), [indirizzi TEX](/using-zcash/transparent-exchange-addresses) e [Chi può vedere il tuo Zcash payment?](/start-here/who-can-see-your-zcash-payment).

<br/>

## Dove si trova ZEC schermato: le pool

Zcash conserva i fondi in **pool di valore** separate. Ogni pool ha una propria crittografia e la rete tiene traccia del valore presente in ciascuna.

| Pool | Stato | Cosa significa per te |
|---|---|---|
| **Ironwood** | L'attuale pool schermata principale, attiva dal 28 luglio 2026 (NU6.3) | È qui che vanno i nuovi ZEC schermati. I portafogli attuali la usano automaticamente |
| **Orchard** | Solo per la spesa da Ironwood | I fondi possono uscire, ma non possono entrarne di nuovi. Spostali a Ironwood usando la procedura di migrazione del tuo portafoglio |
| **Sapling** | Ancora attiva | Gli indirizzi `zs` funzionano ancora e molti portafogli li supportano tuttora |
| **Sprout** | Dismessa | La pool originale del 2016. Da NU7, i fondi Sprout non possono più essere spostati sulla Mainnet |
| **Trasparente** | Attiva | Pubblica, come Bitcoin |

Perché una nuova pool? A maggio 2026, una ricercatrice ha trovato un difetto nel sistema di prove di Orchard. Non ci sono prove che sia mai stato sfruttato, ma la rete ha comunque realizzato Ironwood usando un circuito corretto. Ogni coin che entra in Ironwood passa attraverso un checkpoint pubblico chiamato turnstile (tornello), così chiunque può verificare che non sia stato contraffatto alcun ZEC.

Per una panoramica completa, consulta [Zcash pool di valore](/using-zcash/shielded-pools) e [Ironwood](/zcash-tech/ironwood).

<br/>

## Come rendere schermato il tuo ZEC

**Se il tuo exchange supporta i prelievi schermati:** preleva direttamente all'indirizzo `u1` nel tuo portafoglio. Il tuo ZEC arriva schermato.

**Se il tuo exchange invia fondi solo a indirizzi trasparenti:** preleva all'indirizzo trasparente del tuo portafoglio, poi scherma i fondi. Portafogli come [ZODL](https://zodl.com) e [Zingo!](https://www.zingolabs.org/) possono schermare i fondi trasparenti ricevuti, alcuni anche automaticamente. Fallo prima di spendere qualsiasi importo.

**Se detieni ancora fondi in Orchard:** usa la funzione di migrazione integrata nel tuo portafoglio per spostarli a Ironwood.

Per sapere quali exchange supportano i vari tipi di indirizzo, consulta [Exchange custodial](/using-zcash/custodial-exchanges). Per i video con istruzioni passo passo, consulta [Usare ZEC privatamente](/guides/using-zec-privately). Se stai ripristinando un vecchio portafoglio, consulta [Recuperare i fondi](/using-zcash/recovering-funds).

<br/>

## Le commissioni, in breve

Le commissioni di Zcash non dipendono dall'importo che invii. Dipendono dal numero di elementi, chiamati **azioni logiche**, che compongono una transazione. La regola deriva da [ZIP 317](https://zips.z.cash/zip-0317).

Dal blocco 3.590.000 (19 novembre 2026), la commissione è di **1.000 zatoshi per azione** secondo [ZIP 2009](https://zips.z.cash/zip-2009). Un semplice pagamento costa 2.000 zatoshi, cioè 0,00002 ZEC. Una transazione con più elementi costa di più. Per esempio, un portafoglio che combina molti piccoli pagamenti ricevuti paga per ciascuno di essi.

Lascia che sia il tuo portafoglio a impostare la commissione e tienilo aggiornato. Una commissione impostata manualmente può rivelare quale software per portafogli usi. Per i dettagli, consulta [Zcashcommissioni](/using-zcash/transactions#zcash-fees).

<br/>

## Errori comuni che compromettono la privacy

- **Spendere direttamente da un saldo trasparente.** I prelievi dagli exchange spesso arrivano a un indirizzo `t`. Tutto ciò che spendi da lì è pubblico. Schermalo prima.
- **Pensare che ogni pagamento al tuo indirizzo unificato sia privato.** Se il mittente può inviare solo ZEC trasparenti, il pagamento arriva al tuo receiver trasparente ed è pubblico. Schermalo dopo averlo ricevuto.
- **Schermare e poi deschermare lo stesso importo.** Quando ZEC entra o esce da una pool schermata, l'importo è visibile. Se entrano 3,17 ZEC e un'ora dopo ne escono 3,17 ZEC, un osservatore può collegare i due movimenti.
- **Spostare i fondi Orchard tutti insieme, in un'unica operazione evidente.** Ogni uscita da Orchard ne mostra l'importo. Lascia che il tuo portafoglio suddivida la migrazione e distribuisca i trasferimenti nel tempo.
- **Dare lo stesso indirizzo a tutti.** Due persone che ti hanno pagato possono confrontare i rispettivi appunti. Fornisci a ogni mittente un nuovo indirizzo unificato generato dal tuo portafoglio.
- **Condividere con leggerezza le chiavi di visualizzazione.** Non puoi revocare una chiave di visualizzazione. Chiunque ne sia in possesso può leggere quell'indirizzo per tutto il tempo in cui esiste.
- **Pubblicare screenshot.** Saldi, indirizzi completi, memo e codici QR in uno screenshot vanificano la protezione offerta dalla schermatura.
- **Dimenticare che ciò che è pubblico lo resta per sempre.** Non puoi rendere privato un pagamento dopo averlo inviato.

<br/>

## Mettilo in pratica

1. Scegli un portafoglio dall'[elenco dei portafogli](/using-zcash/wallets) che supporti Ironwood e scherm i fondi per impostazione predefinita.
2. Ricevi ZEC a un indirizzo unificato (`u1`).
3. Se ZEC arriva a un indirizzo trasparente, schermalo prima di spenderlo.
4. Quando puoi, paga le altre persone ai loro indirizzi schermati o unificati.
5. Sposta ogni saldo Orchard a Ironwood usando la procedura di migrazione del tuo portafoglio.

<br/>

## Pagine correlate

- [Chi può vedere il tuo Zcash payment?](/start-here/who-can-see-your-zcash-payment)
- [Zcash pool di valore](/using-zcash/shielded-pools)
- [Ironwood](/zcash-tech/ironwood)
- [Indirizzi unificati](/using-zcash/unified-addresses)
- [Transazioni e commissioni](/using-zcash/transactions)
- [Usare ZEC privatamente](/guides/using-zec-privately)
- [La fungibilità, spiegata in modo semplice](/start-here/fungibility-explained-simply)
- [Portafogli](/using-zcash/wallets)
