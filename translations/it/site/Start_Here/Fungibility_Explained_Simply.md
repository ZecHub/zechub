<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Fungibility_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# La fungibilità, spiegata in modo semplice

## In breve

- Il denaro è **fungibile** quando ogni unità vale esattamente quanto tutte le altre.
- Una banconota da $10 vale $10, indipendentemente da ciò che le è successo prima di arrivare nelle tue tasche.
- Su una blockchain completamente pubblica, ogni moneta porta con sé tutta la propria storia e una blacklist può seguirne le tracce.
- **ZEC** conserva quella storia crittografata. Una blacklist non ha tracce da seguire, quindi uno shielded ZEC equivale a qualsiasi altro.
- Il ZEC trasparente lascia tracce pubbliche, come Bitcoin. La fungibilità deriva dalla pool schermata.

---

![Infographic: public coins leave a trail that leads to a blocked wallet; shielded ZEC coins sit inside a shield with no trail for a magnifying glass to follow; bottom line reads 1 ZEC = 1 ZEC, shield your ZEC](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Start_Here/assets/blacklist-needs-a-trail.png)

## A chi è rivolta questa pagina

- A chi è alle prime armi e sente parlare di "privacy coin", chiedendosi perché la privacy sia importante per il denaro di tutti i giorni
- A chiunque si sia imbattuto nell'espressione "monete contaminate"
- A chi scrive o modera e ha bisogno di una breve pagina da condividere

<br/>

## Un'idea del 1758

Nel 1758 un locandiere inglese di nome Miller accettò in pagamento una banconota da un ospite. La banconota era stata rubata dalla posta. Quando Miller la portò alla Bank of England, un impiegato di nome Race rifiutò di pagarla.

Il caso arrivò davanti a Lord Mansfield presso la Court of King's Bench, che si pronunciò a favore di Miller. Chi riceve denaro onestamente, in uno scambio equo, ne diventa proprietario. Il proprietario originario non può riprenderselo.

La motivazione di Mansfield era pratica. Se una banconota potesse essere reclamata per qualcosa che le è successo in passato, nessuno potrebbe accettarla senza rischi e il commercio ne risentirebbe. Il denaro funziona perché non devi mai indagare su dove sia stato. Questa è la fungibilità, e fa parte della legge da oltre 260 anni.

<br/>

## Una blacklist ha bisogno di tracce

Bitcoin ed Ethereum registrano ogni trasferimento su un registro pubblico. Chiunque può seguire una moneta a ritroso attraverso tutti i portafogli che ha toccato. Gli exchange e le società di analisi usano queste tracce per valutare le monete in base al loro passato. Una moneta che è passata vicino a un indirizzo segnalato può essere congelata o rifiutata, anche se il proprietario attuale non ha fatto nulla di male.

<br/>

## Gli estranei possono contaminare il tuo portafoglio

Nell'agosto 2022 il Tesoro degli Stati Uniti ha sanzionato Tornado Cash, uno strumento di mixing su Ethereum. Il giorno seguente, un utente anonimo ha inviato 0.1 ETH da Tornado Cash a oltre 600 portafogli pubblici, tra cui quelli di Jimmy Fallon, del CEO di Coinbase Brian Armstrong e del fondatore di TRON Justin Sun. Nessuno aveva chiesto di ricevere quelle monete.

L'app di prestito Aave eseguiva controlli sui portafogli sul proprio sito e segnalava tutti quelli che avevano ricevuto monete da Tornado Cash. Justin Sun scoprì che il suo indirizzo era stato bloccato. Aave corresse le impostazioni nel giro di pochi giorni.

Nel marzo 2025 il Tesoro ha rimosso le sanzioni contro Tornado Cash, dopo che una corte d'appello statunitense ha stabilito che andavano oltre la sua autorità. La lezione è rimasta: su un registro pubblico, un estraneo può associare una storia al tuo denaro senza il tuo permesso.

<br/>

## Nessuna traccia da segnalare

Quando paghi da un indirizzo schermato a un altro, il mittente, il destinatario e l'importo sono crittografati sulla blockchain. La rete verifica ogni pagamento con [prove a conoscenza zero](/zcash-tech/zk-snarks). Conferma che i numeri tornano e che non siano apparse monete dal nulla. Chi è fuori dalla transazione scopre che è avvenuto un pagamento valido. Non vede mai da dove provengono gli ZEC.

Una blacklist funziona seguendo il passato di una moneta. Il ZEC schermato non ha un passato pubblico da seguire, quindi nessuno può etichettare una moneta come "pulita" o "sporca" in base alla sua storia. Un trucco di dusting come quello del 2022 perde senso, perché chi è esterno alla rete non può vedere cosa è arrivato nel tuo portafoglio. Ogni ZEC schermato è uguale a qualsiasi altro ZEC schermato. È la regola di Mansfield del 1758, ricostruita con la matematica.

Questo protegge le monete. Le regole per le persone e le imprese restano le stesse, e gli exchange continuano a verificare chi sono i loro clienti.

Puoi anche scegliere di mostrare la tua cronologia quando vuoi. Le [chiavi di visualizzazione](/zcash-tech/viewing-keys) consentono a un commercialista o all'ufficio delle imposte di leggere i tuoi pagamenti, senza poterli spendere.

<br/>

## Cosa sfugge a chi è alle prime armi

Zcash ha due tipi di indirizzo. Gli indirizzi trasparenti (`t`) funzionano come quelli di Bitcoin, quindi ogni moneta inviata a uno di essi mantiene tracce pubbliche. La fungibilità si trova nella [pool schermata](/using-zcash/shielded-pools).

ZEC acquistato su un exchange spesso arriva a un indirizzo trasparente. Schermalo per prima cosa e, da quel momento, circolerà senza un passato visibile.

<br/>

## Mettilo in pratica

1. Scegli un portafoglio dall'[elenco dei portafogli](/using-zcash/wallets) che supporti gli indirizzi schermati.
2. Ricevi ZEC a un indirizzo schermato (`z`) o unificato (`u`).
3. Se ZEC arriva a un indirizzo trasparente di `t`, schermalo prima di spenderlo.
4. Paga le altre persone ai loro indirizzi schermati, così la privacy è garantita da entrambe le parti.

<br/>

## Risorse

- [Miller contro Race (1758) 1 Burr 452, sintesi del caso](https://swarb.co.uk/miller-v-race-1758/)
- [CoinDesk: Qualcuno sta trollando le celebrità inviando ETH da Tornado Cash (agosto 2022)](https://www.coindesk.com/policy/2022/08/09/someone-is-trolling-celebs-by-sending-eth-from-tornado-cash/)
- [The Block: Aave afferma che censurare gli indirizzi dei portafogli on-chain richiederebbe il consenso della DAO (agosto 2022)](https://www.theblock.co/post/163586/aave-says-on-chain-wallet-address-censorship-will-require-dao-consensus)
- [Tesoro degli Stati Uniti: rimozione di Tornado Cash dalle sanzioni (marzo 2025)](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc)

<br/>

## Pagine correlate

- [Chi può vedere il tuo pagamento in Zcash?](/start-here/who-can-see-your-zcash-payment)
- [Pool schermate](/using-zcash/shielded-pools)
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys)
- [zk-SNARKs](/zcash-tech/zk-snarks)
- [Portafogli](/using-zcash/wallets)
