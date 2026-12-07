# Accettare pagamenti come commerciante con Zcash

<span>Principiante - 5 min</span>

Accetta ZEC nel tuo negozio senza rendere pubblici i tuoi ricavi, gli acquisti dei tuoi clienti o la cronologia degli ordini. Su una blockchain trasparente, chiunque può leggere tutte e tre queste informazioni. Un Zcash payment schermato non rivela chi ha pagato, chi ha ricevuto il pagamento né l’importo, così la tua contabilità resta privata.

Questa guida è rivolta ai negozi online, ai fornitori di servizi e alle piccole imprese che vogliono accettare criptovalute senza esporre la propria attività al pubblico.

## Perché i pagamenti schermati sono adatti ai commercianti

Le blockchain pubbliche rendono ogni vendita un’informazione pubblica. Chiunque venga a conoscenza del tuo indirizzo di pagamento può seguire i tuoi ricavi, i giorni di maggiore attività e i tuoi clienti abituali, e può collegare l’acquisto di un cliente al resto della cronologia del suo wallet.

I Zcash payments schermati cifrano il mittente, il destinatario e l’importo. I clienti mantengono privati i propri acquisti e i concorrenti non possono leggere i tuoi ricavi sulla blockchain.

## Cosa serve

- Un wallet che supporti Zcash schermati e indirizzi unificati. Consulta il [elenco dei wallet](/wallets).
- Un modo per mostrare i dettagli del pagamento: una procedura manuale per pochi ordini oppure un processore di pagamenti per un negozio molto frequentato.
- Un modo semplice per abbinare ogni pagamento a un ordine.

## Come accettare pagamenti

### Passaggio 1: scegli il flusso di pagamento

Per pochi ordini a settimana, basta un wallet. Per un negozio online, usa un processore che crei la fattura e verifichi il pagamento al posto tuo. Sia il [Plugin Zcash di BTCPay Server](/guides/btcpayserver-zcash-plugin) sia il [processori di pagamento](/payment-processors) elencati nel wiki supportano i pagamenti schermati.

### Passaggio 2: crea un indirizzo schermato per ricevere i pagamenti

Genera un indirizzo unificato che includa un ricevitore schermato e tienilo separato dagli indirizzi trasparenti. Se il tuo wallet può creare un nuovo indirizzo per ogni ordine, usa questa funzione. Ogni ordine avrà così un proprio indirizzo e potrai distinguere i pagamenti senza strumenti aggiuntivi.

### Passaggio 3: fornisci istruzioni di pagamento chiare

Per ogni ordine, fornisci al cliente:

- L’indirizzo, sia in formato testuale sia come codice QR
- L’importo esatto in ZEC, indicando per quanto tempo il prezzo comunicato resta valido
- Un riferimento dell’ordine, se vuoi che aggiunga una nota

### Passaggio 4: abbina i pagamenti agli ordini

Usa uno di questi metodi, in ordine di affidabilità:

- Un indirizzo distinto per ogni ordine
- Un importo univoco per ogni ordine
- Una nota che riporti l’ID dell’ordine, ad esempio Ordine #4821

I mittenti non sono tenuti ad aggiungere una nota, quindi non fare affidamento soltanto sulle note.

### Passaggio 5: conferma il pagamento

Controlla il wallet o il processore per verificare l’arrivo del pagamento schermato e abbinalo all’ordine. Zcash produce un blocco circa ogni 75 secondi. Decidi quante conferme richiedere prima della spedizione e chiedine di più per gli ordini di valore più elevato.

### Passaggio 6: tieni la contabilità

Non devi esporre il tuo registro contabile per gestire i tuoi conti. Una chiave di visualizzazione consente al commercialista di accedere in sola lettura ai pagamenti in entrata e non permette di spendere i tuoi fondi. Il [guida alla tenuta dei registri](/zcash-use-cases/keeping-records-with-shielded-zec) spiega come configurarla.

## Errori comuni da evitare

- **Accettare pagamenti a un indirizzo trasparente.** Gli importi e la cronologia diventano pubblici.
- **Pubblicare ID di transazioni o prove di pagamento.** Una prova condivisa può collegare un cliente a un pagamento specifico.
- **Collegare l’identità dei clienti ai dati on-chain.** Conserva i dettagli degli ordini nel tuo sistema, non in post pubblici.
- **Fare affidamento soltanto sulle note.** I clienti possono dimenticarsene, quindi abbinale a indirizzi o importi specifici per ogni ordine.
- **Inviare i ricavi schermati a indirizzi trasparenti.** L’importo viene esposto quando i fondi vengono trasferiti.

## Correlati

- [Portafogli](/wallets)
- [Processori di pagamento](/payment-processors)
- [Chi può vedere il tuo pagamento in Zcash](/start-here/who-can-see-your-zcash-payment)

## Progresso

**Passaggio 4 di 8**

Ora puoi gestire flussi di pagamento privati per la tua attività.

## Passaggio successivo

- [Gestisci una tesoreria comunitaria privata](/zcash-use-cases/private-community-treasury)