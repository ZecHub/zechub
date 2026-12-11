# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> Paga i servizi di IA in modo privato con ZEC schermato

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Principiante - 10 min
</span>


NanoGPT accetta direttamente ZEC schermato, senza account né email, e CrossPay ti permette di pagare servizi che non accettano affatto ZEC. Questa guida illustra entrambi i metodi e cosa rivela ciascuno on-chain.

Pagare l'IA con una carta collega ogni prompt che scrivi alla tua identità legale, che viene vista anche dal gestore dei pagamenti. Pagare da un ZEC schermato evita tutto questo. È una soluzione per chi non vuole associare un abbonamento a un servizio di IA al proprio nome, per gli sviluppatori che pagano l'inferenza senza una carta aziendale e per chi vive in paesi dove i pagamenti con carta ai servizi di IA non vanno a buon fine.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> Perché Zcash?

Un pagamento schermato nasconde il mittente, il destinatario e l'importo. Il servizio riceve il pagamento, ma nessuno che osserva la chain scopre chi ha pagato o quanto.

Questo vale solo se paghi **da** fondi schermati. In questa pagina spieghiamo con precisione quando è così e quando non lo è.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Cosa ti serve

- ZEC con un saldo **schermato**
- Un portafoglio che possa inviare fondi a un indirizzo unificato. Questa guida usa **Noir Wallet**, un'estensione del browser, così puoi completare tutta la procedura in un'unica finestra. Anche Zkool e Zodl funzionano allo stesso modo
- Circa $1 per seguire la guida

> **Usi un exchange?** La maggior parte degli exchange, compreso Binance, permette di prelevare ZEC solo verso indirizzi **trasparenti** e non accetta un indirizzo `u1...` come destinazione. Preleva prima verso un tuo indirizzo trasparente, schermalo nel portafoglio e poi paga dal saldo schermato.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Metodo 1: paga direttamente NanoGPT

[NanoGPT](https://nano-gpt.com/) offre oltre 200 modelli, tra cui GPT, Claude, Gemini e modelli di generazione di immagini, e accetta nativamente ZEC.

### Passaggio 1: apri il servizio. Non devi registrarti

Vai su nano-gpt.com e inizia a usarlo. Per impostazione predefinita, ogni sessione è anonima e l'app lo dice chiaramente: *"Stai già usando NanoGPT in modo privato."* Non devi creare un account né fornire un'email.

### Passaggio 2: salva prima un token di accesso

Prima di aggiungere fondi, apri **Settings** e crea un token di accesso, poi conservalo in un luogo sicuro.

> **Questo passaggio protegge i tuoi fondi.** Il saldo anonimo è salvato nei dati locali del browser. Se cancelli i cookie senza aver salvato un token, perderai il saldo e non avrai un account da cui recuperarlo. Fallo prima di depositare, non dopo.

### Passaggio 3: aggiungi fondi

Apri **Balance**, scegli **Custom** e inserisci un importo. Il minimo è **$0,10** e il massimo è $5.000. NanoGPT ti mostra cosa puoi ottenere: circa 12 prompt con GPT 5.5 o 18 immagini con $1.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Passaggio 4: scegli Zcash

Scegli **Digital currencies**, poi **Zcash** dalla griglia.

Vedrai un codice QR, un indirizzo di pagamento e un **importo minimo per il trasferimento** in ZEC per l'importo scelto. Il valore è calcolato al caricamento della pagina.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Passaggio 5: invia dal tuo portafoglio

Copia l'indirizzo nel portafoglio, inserisci l'importo e invia. La commissione di rete è di circa **0.00015 ZEC**.

> **Invia un po' più del minimo.** Il cambio è calcolato al caricamento della pagina e ZEC può variare prima che la tua transazione venga confermata. Nei test, inviando esattamente il minimo sono arrivati **$0.99** invece di $1.00. Inviando un po' di più sono arrivati $1.17 per lo stesso importo nominale di $1, perché NanoGPT accredita l'importo effettivamente inviato.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### Passaggio 6: attendi circa 30 secondi

Il portafoglio mostrerà la transazione prima come in sospeso, poi in fase di conferma. NanoGPT accredita il saldo alla **prima conferma**, quindi non devi aspettare che arrivino tutte e tre.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

Il saldo appare e puoi usarlo subito.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> Metodo 2: servizi che non accettano ZEC

La maggior parte dei servizi di IA non accetta ZEC. **Venice.ai** e **OpenRouter** accettano invece USDC, e OpenRouter ti permette di scegliere su quale chain viene effettuato il pagamento.

Per questi servizi, usa **CrossPay** in [Zodl](/zcash-organizations/zodl). Spendi ZEC schermato e il destinatario riceve il pagamento nell'asset richiesto, instradato tramite NEAR Intents senza exchange centralizzato e senza KYC.

1. Recupera l'indirizzo di pagamento del servizio e l'asset e la chain richiesti, per esempio USDC su Base
2. Apri Zodl e scegli **CrossPay**
3. Inserisci l'indirizzo, seleziona l'asset richiesto dal servizio e inserisci l'importo
4. Invia dal tuo saldo schermato

La tua ZEC parte schermata. Il servizio vede arrivare un normale pagamento in USDC e non scopre mai che è partito da ZEC.

> La parte dello scambio è visibile sulla chain di destinazione, quindi il pagamento in USDC è pubblico come qualsiasi altro pagamento in USDC. Restano privati il lato Zcash e il collegamento tra i due.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Cosa viene rivelato a ogni passaggio

È la parte che la maggior parte delle guide tralascia.

| Cosa succede | Cosa scopre il servizio | Cosa appare sulla chain |
|---|---|---|
| Navighi e invii prompt | Niente. Nessun account, nessuna email | Niente |
| Viene generato un indirizzo di deposito | Niente | Niente |
| Paghi **da Sapling** | L'indirizzo di deposito che hai usato | Niente. Da schermato a schermato |
| Paghi **da Ironwood** | Lo stesso | **L'importo e l'altezza del blocco** |
| Paghi **da un indirizzo trasparente** | Lo stesso | L'importo e il tuo indirizzo trasparente |
| Qualsiasi opzione qui sopra | Il tuo IP, a meno che tu non usi Tor o una VPN | Non applicabile |

### Perché la pool è importante

L'indirizzo di deposito di NanoGPT è un indirizzo unificato. Decodificandone uno generato ad agosto 2026 si vedono esattamente due receiver: **Sapling** e **Orchard**.

Da quando l'aggiornamento [Ironwood](/zcash-tech/ironwood) è stato attivato il 28 luglio 2026, Orchard è utilizzabile solo per spendere e non può ricevere nuovi fondi. Questo lascia **Sapling come unico receiver in cui può arrivare un pagamento**.

Quindi, se il tuo ZEC è già in Sapling, il pagamento resta Sapling in Sapling e nulla al riguardo è pubblico. Ma se hai trasferito i fondi a Ironwood, il pagamento sposta valore da una pool all'altra e [il turnstile (tornello)](/zcash-tech/the-turnstile) pubblica l'importo e l'altezza del blocco, anche se il mittente e il destinatario restano nascosti.

Le schermate sono identiche in entrambi i casi. La soluzione più semplice è tenere un piccolo saldo di Sapling per i pagamenti.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Errori comuni da evitare

- Depositare prima di salvare un token di accesso e poi cancellare i cookie
- Inviare esattamente l'importo minimo per il trasferimento e ricevere un centesimo in meno
- Provare a prelevare direttamente da un exchange verso un indirizzo `u1...`
- Dare per scontato che il pagamento sia privato senza controllare da quale pool hai inviato i fondi
- Pagare tramite una normale connessione quando volevi evitare di essere identificato

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Approfondimenti

- [Ironwood](/zcash-tech/ironwood) - perché è cambiata la pool in cui si trovano i tuoi fondi
- [Il turnstile](/zcash-tech/the-turnstile) - cosa diventa pubblico quando il valore passa tra pool
- [Portafogli](/using-zcash/wallets) - quali portafogli sono mantenuti
- [ZODL](/zcash-organizations/zodl) - il portafoglio alla base di CrossPay

<br/>

## Prossimo passo

- [Invia denaro senza collegarlo alla tua identità](/zcash-use-cases/send-money-without-linking-identity)

<br/>
