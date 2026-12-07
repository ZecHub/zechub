# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="icona sviluppatore"/> Paga i servizi di IA in modo privato con ZEC schermati

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  Principiante - 10 min
</span>


NanoGPT accetta direttamente ZEC schermati, senza account né email, e CrossPay ti consente di pagare servizi che non accettano affatto ZEC. Questa guida illustra entrambe le modalità e cosa rivela ciascuna sulla blockchain.

Pagare l’IA con una carta collega ogni prompt che scrivi alla tua identità legale, e anche il gestore dei pagamenti lo vede. Pagare da ZEC schermati evita questo problema. È una soluzione per chiunque non voglia un abbonamento a un servizio di IA collegato al proprio nome, per gli sviluppatori che pagano l’inferenza senza una carta aziendale e per chi vive in paesi in cui i pagamenti con carta ai servizi di IA non vanno a buon fine.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona lucchetto"/> Perché Zcash?

Un pagamento schermato nasconde il mittente, il destinatario e l’importo. Il servizio riceve il pagamento e nessuno che osserva la blockchain scopre chi ha pagato o quanto.

Questo vale solo se effettui il pagamento **da** fondi schermati. Questa pagina spiega con precisione quando è così e quando non lo è.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona cassetta degli attrezzi"/> Cosa serve

- ZEC in un saldo **schermato**
- Un wallet in grado di inviare a un indirizzo unificato. Questa guida pratica usa **Noir Wallet**, un’estensione per browser, così l’intera procedura si svolge in un’unica finestra. Zkool e Zodl funzionano allo stesso modo
- Circa $1 per seguire la guida

> **Arrivi da un exchange?** La maggior parte degli exchange, compreso Binance, consente di prelevare ZEC solo verso indirizzi **trasparenti** e non accetta un indirizzo `u1...` come destinazione. Preleva prima verso un tuo indirizzo trasparente, schermalo nel wallet e poi paga dal saldo schermato.

<br/>
## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona del passaggio"/> Percorso 1: paga NanoGPT direttamente

[NanoGPT](https://nano-gpt.com/) offre 200+ modelli, inclusi GPT, Claude, Gemini e modelli di immagini, e accetta ZEC in modo nativo.

### Passaggio 1: Apri il sito. Non serve registrarsi

Vai su nano-gpt.com e inizia a usarlo. Ogni sessione è anonima per impostazione predefinita e l'app lo dice esplicitamente: *"Stai già usando NanoGPT in modo privato."* Non c'è nessun account da creare né email da fornire.

### Passaggio 2: Crea prima un token di accesso

Prima di versare denaro, apri **Impostazioni** e crea un token di accesso, poi conservalo in un luogo sicuro.

> **Questo passaggio protegge il tuo denaro.** Un saldo anonimo viene conservato nei dati locali del browser. Se cancelli i cookie senza aver salvato un token, il saldo è perso e non c'è nessun account da cui recuperarlo. Fallo prima di depositare, non dopo.

### Passaggio 3: Aggiungi saldo

Apri **Saldo**, scegli **Personalizzato** e inserisci un importo. Il minimo è **$0.10** e il massimo è $5,000. NanoGPT ti indica cosa puoi acquistare: circa 12 prompt GPT 5.5 o 18 immagini per $1.

![Schermata di aggiunta del saldo di NanoGPT che mostra l’importo personalizzato e il minimo di dieci centesimi](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### Passaggio 4: Scegli Zcash

Seleziona **Valute digitali**, poi **Zcash** dalla griglia.

Riceverai un codice QR, un indirizzo di pagamento e un **minimo di trasferimento** in ZEC per l'importo scelto. Il valore viene calcolato al caricamento della pagina.

![Schermata di deposito Zcash di NanoGPT con codice QR, indirizzo unificato e importo minimo del trasferimento](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### Passaggio 5: Invia dal tuo wallet

Copia l'indirizzo nel tuo wallet, inserisci l'importo e invia. La commissione di rete è di circa **0.00015 ZEC**.

> **Invia un importo leggermente superiore al minimo.** Il preventivo viene calcolato al caricamento della pagina e ZEC può variare prima della conferma della transazione. Nei test, inviando esattamente il minimo sono stati accreditati **$0.99** invece di $1.00. Inviando un po' di più sono stati accreditati $1.17 per lo stesso importo nominale di $1, perché NanoGPT accredita l'importo effettivamente inviato.

![Schermata di invio di Noir Wallet con l’indirizzo NanoGPT incollato e la commissione di rete visualizzata](/content-images/noir-send-6380a5f4ef.webp)

### Passaggio 6: Attendi circa 30 secondi

Il wallet mostrerà la transazione come in sospeso, poi in conferma. NanoGPT accredita il saldo alla **prima conferma**, quindi non devi aspettare che siano completate tutte e tre.

![Conferma del portafoglio che mostra l'importo inviato e l'hash della transazione](/content-images/noir-sent-2d476e94b9.webp)

Il saldo apparirà e potrai utilizzarlo subito.

![Pagina del saldo di NanoGPT che mostra l'importo accreditato e la cronologia dei depositi](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>
## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di invio"/> Percorso 2: servizi che non accettano ZEC

La maggior parte dei servizi di IA non accetta ZEC. **Venice.ai** e **OpenRouter** accettano invece entrambi USDC, mentre OpenRouter ti permette di scegliere su quale chain viene regolato il pagamento.

Per questi servizi, usa **CrossPay** in [Zodl](/zcash-organizations/zodl). Spendi ZEC schermati e il destinatario viene pagato nell'asset richiesto, tramite NEAR Intents, senza un exchange centralizzato e senza KYC.

1. Recupera l'indirizzo di pagamento del servizio e l'asset e la chain previsti, ad esempio USDC su Base
2. Apri Zodl e scegli **CrossPay**
3. Inserisci quell'indirizzo, seleziona l'asset richiesto dal servizio e inserisci l'importo
4. Invia dal tuo saldo schermato

Il tuo ZEC esce dal pool schermato. Il servizio vede arrivare un normale pagamento in USDC e non scopre mai che proviene da ZEC.

> La parte dello swap è visibile sulla chain di destinazione, quindi il pagamento in USDC è pubblico quanto qualsiasi altro pagamento in USDC. A restare privati sono il lato Zcash e il collegamento tra i due.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di avviso"/> Cosa viene rivelato in ogni passaggio

Questa è la parte che la maggior parte delle guide tralascia.

| Cosa succede | Cosa scopre il servizio | Cosa viene registrato sulla chain |
|---|---|---|
| Navigazione e prompt | Nulla. Nessun account, nessuna email | Nulla |
| Viene generato un indirizzo di deposito | Nulla | Nulla |
| Paghi **da Sapling** | L'indirizzo di deposito che hai usato | Nulla. Da schermato a schermato |
| Paghi **da Ironwood** | Lo stesso | **L'importo e l'altezza del blocco** |
| Paghi **da un indirizzo trasparente** | Lo stesso | L'importo e il tuo indirizzo t |
| Uno qualsiasi dei casi precedenti | Il tuo IP, a meno che tu non usi Tor o una VPN | Non applicabile |

### Perché il pool è importante

L'indirizzo di deposito di NanoGPT è un indirizzo unificato. Decodificandone uno emesso nell'agosto 2026 si vedono esattamente due receiver: **Sapling** e **Orchard**.

Da quando l'upgrade [Ironwood](/zcash-tech/ironwood) è entrato in vigore il 28 July 2026, Orchard è utilizzabile solo per spendere e non può più ricevere nuovo valore. Rimane quindi **Sapling come unico receiver in cui può effettivamente arrivare un pagamento**.

Quindi, se il tuo ZEC è già in Sapling, il pagamento è Sapling verso Sapling e nulla di esso è pubblico. Ma se sei passato a Ironwood, il pagamento trasferisce valore oltre il confine tra pool e [il tornello](/zcash-tech/the-turnstile) pubblica l'importo e l'altezza del blocco, anche se mittente e destinatario restano nascosti.

Le schermate sono identiche in entrambi i casi. Mantenere un piccolo saldo di Sapling per i pagamenti è la soluzione più semplice.

<br/>
## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di annullamento"/> Errori comuni da evitare

- Depositare prima di salvare un token di accesso e poi cancellare i cookie
- Inviare esattamente l’importo minimo di trasferimento e ritrovarsi con un centesimo in meno
- Cercare di prelevare direttamente da un exchange verso un indirizzo `u1...`
- Dare per scontato che il pagamento sia privato senza controllare da quale pool si è speso
- Pagare tramite una connessione normale quando l’obiettivo era proprio non essere identificati

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="icona di catena"/> Articoli correlati

- [Ironwood](/zcash-tech/ironwood) - perché è cambiato il pool in cui si trovano i tuoi fondi
- [Il tornello](/zcash-tech/the-turnstile) - cosa diventa pubblico quando il valore attraversa i pool
- [Portafogli](/using-zcash/wallets) - quali wallet sono mantenuti
- [ZODL](/zcash-organizations/zodl) - il wallet alla base di CrossPay

<br/>

## Passaggio successivo

- [Invia denaro senza collegare la tua identità](/zcash-use-cases/send-money-without-linking-identity)

<br/>