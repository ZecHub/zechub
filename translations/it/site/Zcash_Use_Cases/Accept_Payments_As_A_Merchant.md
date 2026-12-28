# Accetta pagamenti come commerciante con Zcash

<span>Principiante - 5 min</span>

Accetta ZEC nel tuo negozio senza rendere pubblici i tuoi ricavi, gli acquisti dei tuoi clienti o la cronologia degli ordini. Su una blockchain trasparente chiunque può leggere tutte e tre le informazioni. Una Zcash payment schermata non mostra chi ha pagato, chi ha ricevuto o l'importo, così i tuoi registri restano privati.

Questa guida è per negozi online, fornitori di servizi e piccole imprese che vogliono accettare criptovalute senza esporre la propria attività al pubblico.

## Perché i pagamenti schermati sono adatti ai commercianti

Le blockchain pubbliche rendono ogni vendita un'informazione pubblica. Chiunque scopra il tuo indirizzo di pagamento può seguire i tuoi ricavi, i tuoi giorni più intensi e i tuoi clienti abituali, e può collegare l'acquisto di un cliente al resto della cronologia del suo portafoglio.

Le Zcash payments schermate crittografano il mittente, il destinatario e l'importo. I clienti mantengono privati i propri acquisti e i concorrenti non possono leggere i tuoi ricavi dalla chain.

## Cosa ti serve

- Un portafoglio che supporta Zcash schermate e indirizzi unificati. Consulta la [directory dei portafogli](/wallets).
- Un modo per mostrare i dettagli del pagamento: una procedura manuale per pochi ordini oppure un processore di pagamento per un negozio molto frequentato.
- Un modo semplice per associare ogni pagamento a un ordine.

## Come accettare pagamenti

### Passaggio 1: scegli il flusso di pagamento

Per pochi ordini a settimana basta un portafoglio. Per un negozio online, usa un processore che crea la fattura e verifica il pagamento per te. Il plugin [BTCPay Server Zcash](/guides/btcpayserver-zcash-plugin) e i [processori di pagamento](/payment-processors) elencati nel wiki supportano entrambi i pagamenti schermati.

### Passaggio 2: crea un indirizzo di ricezione schermato

Genera un indirizzo unificato che includa un ricevitore schermato e tienilo separato dagli indirizzi trasparenti. Se il tuo portafoglio può creare un nuovo indirizzo per ogni ordine, usalo. Ogni ordine avrà così un proprio indirizzo e potrai distinguere i pagamenti senza strumenti aggiuntivi.

### Passaggio 3: mostra istruzioni di pagamento chiare

Per ogni ordine, fornisci al cliente:

- L'indirizzo, come testo e come codice QR
- L'importo esatto in ZEC, indicando per quanto tempo è valido il prezzo preventivato
- Un riferimento dell'ordine, se vuoi che aggiunga un memo

### Passaggio 4: associa i pagamenti agli ordini

Usa uno di questi metodi, in ordine di affidabilità:

- Un indirizzo separato per ogni ordine
- Un importo univoco per ogni ordine
- Un memo che riporti l'ID dell'ordine, per esempio Ordine #4821

I mittenti non sono tenuti ad aggiungere un memo, quindi non fare affidamento solo sui memo.

### Passaggio 5: conferma il pagamento

Controlla il tuo portafoglio o processore per rilevare il pagamento schermato in arrivo e associarlo all'ordine. Zcash produce un blocco circa ogni 25 secondi. Decidi quante conferme ti servono prima di spedire e richiedine di più per gli ordini di valore elevato.

### Passaggio 6: tieni la contabilità

Non devi esporre il tuo libro mastro per gestire la contabilità. Una chiave di visualizzazione dà a un commercialista accesso in sola lettura ai pagamenti in entrata e non gli permette di spendere i tuoi fondi. La [guida alla tenuta dei registri](/zcash-use-cases/keeping-records-with-shielded-zec) spiega come configurarla.

## Errori comuni da evitare

- **Accettare pagamenti a un indirizzo trasparente.** Gli importi e la cronologia diventano pubblici.
- **Pubblicare ID delle transazioni o prove di pagamento.** Una prova condivisa può collegare un cliente a un pagamento specifico.
- **Collegare l'identità del cliente ai dati on-chain.** Conserva i dettagli dell'ordine nel tuo sistema, non in post pubblici.
- **Fare affidamento solo sui memo.** I clienti possono dimenticarsene, quindi abbinali a indirizzi o importi specifici per ogni ordine.
- **Inviare i ricavi schermati a indirizzi trasparenti.** L'importo viene esposto quando i fondi si spostano.

## Correlati

- [Portafogli](/wallets)
- [Processori di pagamento](/payment-processors)
- [Chi può vedere i tuoi Zcash payment](/start-here/who-can-see-your-zcash-payment)

## Progressi

**Passaggio 4 di 8**

Ora puoi gestire flussi di pagamento privati per la tua attività.

## Prossimo passaggio

- [Gestisci una tesoreria comunitaria privata](/zcash-use-cases/private-community-treasury)
