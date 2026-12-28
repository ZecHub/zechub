# Gestisci una tesoreria comunitaria privata con Zcash

<span>Intermedio - 7 min</span>

Detieni e spendi fondi condivisi senza pubblicare il saldo, la cronologia delle spese o i nomi dei membri del team. Questa guida è pensata per DAO, programmi di sovvenzioni, team open source e altri gruppi che gestiscono denaro insieme.

## Perché una tesoreria pubblica è un rischio

Su una blockchain trasparente, chiunque può leggere il saldo di una tesoreria, ogni pagamento che effettua e spesso anche chi vi è dietro. Questo espone i fondi a tentativi di appropriazione, mette sotto pressione decisioni che dovrebbero essere prese internamente e rivela la tua strategia a chiunque osservi.

Una tesoreria schermata mantiene privati il saldo, i pagamenti e le controparti, mentre i membri possono comunque chiedere conto al gruppo tramite registri che scegli di condividere.

## Cosa ti serve

- Un wallet che supporti Zcash schermati, idealmente con firma a soglia o multisig, così che nessuna singola persona controlli i fondi. Consulta [elenco dei wallet](/wallets).
- Regole interne chiare su chi può richiedere, approvare e inviare pagamenti.
- Uno spazio condiviso per i registri della tesoreria, come un foglio di calcolo gestito dal gruppo.

## Come configurarla

### Passaggio 1: Decidi chi controlla i fondi

Una sola persona in possesso dell'unica chiave rappresenta un singolo punto di vulnerabilità, sia in caso di smarrimento sia in caso di pressioni. Per i fondi condivisi, preferisci un wallet che consenta a più persone di approvare un pagamento, ad esempio wallet con supporto multisig FROST. Se inizi con un unico tesoriere, mettilo per iscritto e pianifica il passaggio a un controllo condiviso.

### Passaggio 2: Crea l'indirizzo della tesoreria

Crea un wallet dedicato e genera un indirizzo unificato con un receiver schermato. Conserva la frase di recupero offline e assicurati che almeno 2 membri fidati sappiano dove si trova.

### Passaggio 3: Definisci i ruoli

Separa le responsabilità:

- **Tesoriere:** controlla i fondi e invia i pagamenti approvati
- **Contributori:** richiedono le spese
- **Revisori:** approvano le richieste all'interno del gruppo

Associa questi ruoli a pseudonimi o nomi interni, non a identità pubbliche.

### Passaggio 4: Ricevi fondi privatamente

Pubblica l'indirizzo schermato e chiedi ai contributori di inviare i fondi da wallet schermati. Un contributore che invia da un indirizzo trasparente espone la propria parte del pagamento.

### Passaggio 5: Registra internamente ogni movimento

Usa insieme memo e un registro off-chain. Un memo come «Sovvenzione #12 - Pagamento allo sviluppatore» collega ogni pagamento a una decisione. Ogni mese, riconcilia il wallet con il registro.

### Passaggio 6: Paga privatamente

Dopo l'approvazione di un pagamento, invialo dal saldo schermato all'indirizzo schermato del destinatario. Non annunciare importi o destinatari nei canali pubblici.

### Passaggio 7: Fai un resoconto ai membri senza esporre la tesoreria

Condividi riepiloghi periodici di entrate e spese. Se i membri o i revisori hanno bisogno di verificare i numeri, fornisci loro [chiave di visualizzazione](/zcash-tech/viewing-keys), che mostra l'attività ma non consente di spendere i fondi.

## Errori comuni da evitare

- **Usare un indirizzo trasparente per la tesoreria.** Il saldo e la cronologia diventano pubblici.
- **Pubblicare il saldo o l'indirizzo accanto al nome di un membro del team.** Collega la tesoreria a singoli individui.
- **Dare l'unica chiave a una sola persona.** Uno smarrimento, delle pressioni o una controversia possono bloccare i fondi.
- **Saltare il registro interno.** Privato non significa non tracciato.

## Contenuti correlati

- [Chi può vedere il tuo pagamento in Zcash](/start-here/who-can-see-your-zcash-payment)
- [Invia denaro senza collegare la tua identità](/zcash-use-cases/send-money-without-linking-identity)
- [Tenere registri con ZEC schermati](/zcash-use-cases/keeping-records-with-shielded-zec)

## Progresso

**Passaggio 5 di 8**

Hai capito come gestire privatamente i fondi condivisi.

## Passaggio successivo

- [Accettare donazioni private in qualità di organizzazione non profit statunitense](/zcash-use-cases/accept-private-donations-as-a-us-nonprofit)