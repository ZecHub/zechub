# <img src="/content-images/money-business-and-finance-svgrepo-com-eac0e054bd.svg" width="24" height="24" alt="icona finanziaria"/> Accettare donazioni private in ZEC come organizzazione non profit statunitense

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Intermedio - 10 min
</span>

> Questa pagina contiene informazioni di carattere generale, non consulenza legale o fiscale. Le norme fiscali statunitensi cambiano, quindi verifica ogni passaggio con il tuo commercialista o consulente fiscale. Ogni norma qui sotto rimanda alla relativa IRS fonte, verificata a ottobre 2026 sulla base della Pubblicazione 526 (per le dichiarazioni dei redditi del 2025) e del Modulo 8283 (revisione di dicembre 2025). Le IRS FAQ sulla valuta virtuale sono state redatte per le transazioni precedenti al 2025: confrontale quindi con le indicazioni aggiornate.

Le organizzazioni benefiche statunitensi possono accettare ZEC tutelando la privacy dei donatori e dei saldi. Conserva le donazioni in un wallet schermato controllato dall’organizzazione, fornisci ai donatori le ricevute e i IRS moduli di cui hanno bisogno e tieni una documentazione che il tuo commercialista possa verificare.

Questa guida è rivolta a tesorieri, contabili e membri dei consigli di amministrazione di organizzazioni benefiche 501(c)(3), chiese e gruppi comunitari, nonché ai donatori che vogliono sapere di cosa ha bisogno un’organizzazione non profit. Per i privati e i creator, consulta [Ricevi donazioni in privato](/zcash-use-cases/receive-donations-privately).

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di avviso"/> Il problema

La maggior parte dei servizi di donazione in criptovalute per le organizzazioni benefiche statunitensi fornisce un indirizzo trasparente oppure converte la donazione per conto tuo. Con un indirizzo trasparente, chiunque può vedere ogni donazione, il suo importo e il tuo saldo. Un donatore che sceglie intenzionalmente di donare in privato perde tale riservatezza non appena la donazione arriva.

Un’organizzazione non profit deve inoltre occuparsi di adempimenti burocratici che non riguardano i singoli: ricevute per i donatori, moduli IRS per le donazioni più ingenti e una dichiarazione annuale. È possibile tutelare la privacy e sbrigare gli adempimenti, a patto di pianificarli prima che arrivi la prima donazione.

<br/>

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona a forma di lucchetto"/> Cosa resta privato e cosa no

| | Donazione schermata al tuo indirizzo schermato |
|---|---|
| Il pubblico | Non può vedere il donatore, il tuo indirizzo o l’importo |
| La tua organizzazione | Vede l’importo e gli eventuali memo; vede il donatore solo se questi si identifica |
| Il tuo commercialista | Vede ciò che condividi, per esempio con un [chiave di visualizzazione](/zcash-tech/viewing-keys) |
| Quando vendi | Se il tuo exchange accetta solo depositi trasparenti, l’importo che trasferisci fuori dal pool schermato diventa pubblico (vedi [il tornello](/zcash-tech/the-turnstile)) |

<br/>
## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona cassetta degli attrezzi"/> Cosa ti serve

- Una policy per l’accettazione delle donazioni, approvata dal consiglio di amministrazione, che includa le criptovalute
- Un [portafoglio](/using-zcash/wallets) con indirizzi schermati, controllato dall’organizzazione
- Un conto su un exchange intestato all’organizzazione, se prevedi di convertire ZEC in dollari
- Un commercialista che abbia gestito donazioni non in denaro

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di un passaggio"/> Guida passo passo

### Passaggio 1: Decidi la tua policy

Metti per iscritto e fai approvare dal consiglio di amministrazione:
- Chi può trasferire i fondi e se ogni trasferimento deve essere approvato da due persone
- Se vendi subito ogni donazione o ne conservi alcune ZEC
- Se accetti donazioni anonime e fino a quale importo

### Passaggio 2: Configura un portafoglio controllato dall’organizzazione

- Crea il portafoglio su un dispositivo dell’organizzazione, non su un telefono personale
- Conserva la frase seed offline, in modo che due responsabili possano accedervi
- Per il controllo condiviso, vedi [Gestisci una tesoreria comunitaria privata](/zcash-use-cases/private-community-treasury)

### Passaggio 3: Pubblica un indirizzo schermato

- Condividi un indirizzo solo schermato sulla pagina delle donazioni. Un [indirizzo unificato](/using-zcash/unified-addresses) inizia con `u1`, ma può anche contenere un receiver trasparente; in tal caso, una donazione proveniente da un portafoglio solo trasparente sarà visibile pubblicamente. Usa l’indirizzo solo schermato del tuo portafoglio, se disponibile.
- Non pubblicare un indirizzo trasparente (inizia con `t1` o `t3`)
- Chiedi ai donatori che desiderano una ricevuta di inserire il proprio indirizzo email nel [promemoria](/using-zcash/memos). Il memo è crittografato, quindi solo la tua organizzazione può leggerlo.

### Passaggio 4: Registra ogni donazione

Per ogni donazione, registra:
- Data e ora di ricezione
- Importo in ZEC
- Valore in dollari statunitensi in quel momento e fonte del prezzo utilizzata
- ID della transazione e memo

L’IRS considera ZEC come un bene ([Avviso 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)), quindi nei tuoi libri contabili si tratta di un contributo non in denaro. Per concedere al tuo commercialista un accesso di sola lettura, vedi [Tenere registri con ZEC schermati](/zcash-use-cases/keeping-records-with-shielded-zec).

### Passaggio 5: Conferma le donazioni di $250 o più

Un donatore non può detrarre una singola donazione di $250 o più senza una conferma scritta da parte tua ([Pubblicazione 1771](https://www.irs.gov/pub/irs-pdf/p1771.pdf)). Per una donazione ZEC, includi:
- Il nome della tua organizzazione
- La data in cui l’hai ricevuta
- Una descrizione della donazione, ad esempio «1.5 ZEC». Non indicarne il valore in dollari: spetta al donatore valutare la donazione.
- Se hai fornito qualcosa in cambio, ad esempio «Non sono stati forniti beni o servizi in cambio di questo contributo.»

Il donatore deve riceverla prima di presentare la dichiarazione dei redditi ([Pubblicazione 526](https://www.irs.gov/pub/irs-pdf/p526.pdf)). Di solito le organizzazioni la inviano entro il 31 gennaio dell’anno successivo; inviarla subito è la soluzione più semplice.

### Passaggio 6: Firma il Form 8283 per le donazioni superiori a $5,000

Se un donatore dichiara un importo superiore a $5,000, ha bisogno di una valutazione qualificata. Le criptovalute non sono considerate titoli negoziati pubblicamente, quindi la valutazione si applica anche a esse ([Pubblicazione 526](https://www.irs.gov/pub/irs-pdf/p526.pdf), [CCA 202302012](https://www.irs.gov/pub/irs-wd/202302012.pdf)). Il donatore ti porta il [Modulo 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf) e tu firmi la parte riservata al beneficiario nella Sezione B. La tua firma conferma che hai ricevuto il ZEC in quella data; non conferma il valore dichiarato dal donatore ([FAQ dell’IRS, D36](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### Passaggio 7: Converti in dollari, se necessario

- Verifica quali exchange accettano depositi schermati su [Exchange con custodia](/using-zcash/custodial-exchanges). Molti accettano solo depositi trasparenti.
- Se il tuo exchange accetta solo depositi trasparenti, trasferisci il ZEC dal portafoglio schermato all’exchange in un’unica operazione, al momento della vendita. Quell’importo diventa pubblico, ma le altre donazioni e il saldo restano privati.
- Se vendi ZEC entro tre anni dalla ricezione e hai firmato la Sezione B del Form 8283 del donatore, presenta [Modulo 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf) entro 125 giorni dalla vendita e inviane una copia al donatore ([FAQ dell’IRS, D37](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### Passaggio 8: Riporta le informazioni nella dichiarazione annuale

Dichiara le donazioni ZEC come contributi non in denaro nella dichiarazione Form 990-series, includendo [Prospetto M](https://www.irs.gov/forms-pubs/about-schedule-m-form-990) se applicabile. Chiedi al tuo commercialista come indicare le donazioni anonime.

<br/>
## <img src="/content-images/user-svgrepo-com-21adf62b7c.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona utente"/> Donatori anonimi: cosa possono e non possono dichiarare

- La privacy nei confronti del pubblico non equivale all’anonimato nei tuoi confronti. Un donatore può donare privatamente e comunque condividere il proprio indirizzo email nel memo per ricevere una ricevuta.
- Un donatore che resta anonimo nei tuoi confronti non può ricevere un’attestazione e quindi non può detrarre una singola donazione di $250 o più.
- Per importi superiori a $5,000, il donatore ha anche bisogno di una perizia e della tua firma sul Form 8283, il che significa dirti chi è.
- Per il donatore, una donazione di ZEC detenuta per più di un anno è generalmente deducibile al valore equo di mercato, senza imposta sulle plusvalenze sulla donazione ([FAQ dell’IRS, domande 34–35](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

Indicalo nella pagina delle donazioni, così i donatori possono scegliere prima di donare.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di annullamento"/> Errori comuni da evitare

- Conservare le donazioni nel wallet personale di un membro dello staff
- Pubblicare un indirizzo trasparente o un indirizzo di deposito di un exchange come indirizzo per le donazioni
- Indicare un valore in dollari nell’attestazione
- Vendere entro tre anni e dimenticarsi del Form 8282
- Promettere ai donatori anonimi una detrazione fiscale

<br/>

## Fonti

- [IRS: domande frequenti sulle transazioni in valuta virtuale](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions) (Q34–Q37 riguardano gli enti di beneficenza)
- [Avviso IRS 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)
- [Pubblicazione IRS 1771: contributi di beneficenza, documentazione giustificativa e obblighi di divulgazione](https://www.irs.gov/pub/irs-pdf/p1771.pdf)
- [Pubblicazione 526 dell’IRS: contributi di beneficenza](https://www.irs.gov/pub/irs-pdf/p526.pdf)
- [Pubblicazione IRS 561: Determinazione del valore dei beni donati](https://www.irs.gov/pub/irs-pdf/p561.pdf)
- [Parere del Chief Counsel dell’IRS 202302012: perizie per donazioni in criptovaluta](https://www.irs.gov/pub/irs-wd/202302012.pdf)
- [Modulo 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf) e [Modulo 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di catena"/> Correlati

- [Ricevi donazioni in privato](/zcash-use-cases/receive-donations-privately) - la stessa idea per le persone fisiche
- [Conservare i registri con ZEC schermati](/zcash-use-cases/keeping-records-with-shielded-zec) - memo e chiavi di visualizzazione per la tua contabilità
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys) - accesso in sola lettura per un commercialista o revisore
- [Il tornello](/zcash-tech/the-turnstile) - cosa diventa pubblico quando ZEC esce da un pool schermato

<br/>

## Prossimo passaggio

- [Dove donare ZEC](/zcash-use-cases/where-to-donate-zec)

<br/>