<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica pagina"/>
</a>

# BTCPay Server con supporto per Zcash: guida completa all'installazione e all'integrazione

BTCPay Server consente a un commerciante di creare fatture e accettare ZEC direttamente in un portafoglio che controlla. Il plugin Zcash collega ciascun negozio a un account di ricezione separato tramite chiavi di visualizzazione, così il server di pagamento può rilevare i pagamenti senza detenere le chiavi necessarie per spenderli.

Questa guida tratta il **plugin Zcash 2.0.0**, rilasciato il **30 novembre 2026**, e il deployment ufficiale di Docker. La versione 2.0 aggiunge più portafogli per negozio, un backend Zkool GraphQL e notifiche del mempool. La versione minima dichiarata di BTCPay Server è **2.3.7**. Consulta le [note di rilascio](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) e i [requisiti del plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Accetti già ZEC con un plugin meno recente? Leggi [Aggiornare un negozio esistente](#upgrading-an-existing-store) prima di modificare il plugin o il servizio del portafoglio. Il vecchio portafoglio globale non viene convertito automaticamente in portafogli indipendenti per negozio.

<a id="table-of-contents"></a>

## Indice

- [Privacy e controllo dei fondi](#privacy-and-control-of-funds)
- [Installare BTCPay Server con Zcash](#installing-btcpay-server-with-zcash)
- [Scegliere una connessione lightwalletd](#choosing-a-lightwalletd-connection)
- [Collegare un portafoglio del negozio](#connecting-a-store-wallet)
- [Aggiornare un negozio esistente](#upgrading-an-existing-store)
- [Testare un pagamento](#testing-a-payment)
- [Collegare il tuo sito web](#connecting-your-website)
- [Hosting domestico](#hosting-at-home)
- [Documentazione](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Privacy e controllo dei fondi (Zcash payment)

Un pagamento Zcash completamente schermato (Zcash payment) nasconde mittente, destinatario e importo trasferito agli osservatori pubblici della blockchain. La transazione esiste comunque sulla blockchain e informazioni come la sua commissione restano pubbliche. Un pagamento che coinvolge un indirizzo trasparente espone informazioni su quel lato trasparente. Consulta [Anatomia di una transazione Zcash](https://zodl.com/anatomy-of-zcash/).

La schermatura non elimina le informazioni che un cliente fornisce a un negozio. Il commerciante conosce comunque i dettagli dell'ordine e del pagamento; anche il server di checkout e gli eventuali servizi che gestiscono il suo traffico web hanno la propria visibilità. Proteggi i registri dei clienti oltre ai dati di pagamento.

<a id="how-btcpay-server-works"></a>

Nel plugin 2.0, il percorso del pagamento è:

1. Il tuo sito web chiede a BTCPay Server di creare una fattura.
2. Il plugin richiede un indirizzo di ricezione dall'account Zkool del negozio, disponibile solo in visualizzazione.
3. Zkool analizza i dati di Zcash forniti da un servizio `lightwalletd` pubblico o ospitato autonomamente.
4. BTCPay monitora il pagamento e aggiorna la fattura in base alle sue impostazioni di conferma.
5. Il tuo sito web riceve una notifica oppure controlla la fattura tramite l'API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Mantieni separati dal server il portafoglio di spesa e la sua frase mnemonica. Importa in BTCPay solo la **Full Viewing Key unificata completa (UFVK)**. Le chiavi di visualizzazione rivelano informazioni sul portafoglio, ma non possono autorizzare una spesa. Restano comunque sensibili: chi le ottiene può ispezionare l'attività che coprono.

Ogni negozio necessita del proprio account Zcash distinto. Più negozi possono condividere il servizio Zkool dell'host, ma l'amministratore dell'host può vedere le loro informazioni di pagamento. Si tratta di una separazione tra account di negozio all'interno di un servizio condiviso, non di segretezza nei confronti dell'operatore del server. Il [README del plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) descrive questa configurazione.

Mantenere le chiavi di spesa fuori dal server protegge i fondi esistenti dall'essere spesi con chiavi di visualizzazione rubate. Non rende innocuo un checkout compromesso: un aggressore che controlla il sito web potrebbe sostituire l'indirizzo mostrato ai futuri clienti.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Installare BTCPay Server con Zcash

### Prepara l'host

Usa un host Linux supportato, accesso amministrativo alla shell, un dominio e archiviazione persistente per il database di BTCPay e i dati del portafoglio. Usa una versione attuale di BTCPay compatibile con il plugin. Per la configurazione HTTPS pubblica riportata sotto, punta il dominio all'host e segui i requisiti di BTCPay per porte e firewall. Segui le [istruzioni ufficiali di deployment di Docker](https://docs.btcpayserver.org/Docker/installation/) per i prerequisiti del sistema operativo e l'installazione di Docker.

La configurazione predefinita di Zcash usa un servizio `lightwalletd` pubblico e non scarica un nodo Zcash completo. Eseguire il proprio nodo Zebra richiede molta più memoria e spazio su disco; usa i requisiti aggiornati di [Zebra](https://zebra.zfnd.org/user/requirements.html) per dimensionare quell'host.

### Installa un nuovo server

Esegui quanto segue nella shell amministrativa descritta dalle istruzioni Docker di BTCPay. Sostituisci `btcpay.example.com` con il tuo dominio:

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

Questo esempio abilita ZEC. Per accettare anche Bitcoin, esegui `export BTCPAYGEN_CRYPTO2="btc"` prima di avviare la configurazione e pianifica le risorse per il nodo aggiuntivo. In un'installazione esistente, conserva le valute abilitate e le altre impostazioni; aggiungi ZEC in uno slot `BTCPAYGEN_CRYPTO` inutilizzato.

Usa il **repository ufficiale di `btcpayserver/btcpayserver-docker`**. Il suo attuale frammento [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) esegue Zkool GraphQL. Le istruzioni meno recenti che usano il branch `feat/zec` del fork `btcpay-zcash` descrivono il backend precedente del portafoglio.

Apri il tuo indirizzo HTTPS e registra subito il primo account; diventerà l'amministratore del server. Crea un negozio, quindi apri **Plugin → Directory dei plugin** e installa **Zcash**. Conferma che il pacchetto selezionato sia **2.0.0**, come indicato nella [voce della directory dei plugin](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), e riavvia BTCPay quando richiesto. Controlla il risultato in **Plugin → Plugin installati**.

### Controlla il servizio del portafoglio

L'attuale frammento Docker fornisce queste impostazioni di BTCPay:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

L'endpoint GraphQL è un servizio di gestione del portafoglio, non un endpoint pubblico di checkout. Il frammento predefinito consente accesso non autenticato all'interno della rete Docker e non pubblica la porta 8000 sull'host. Mantieni l'accesso limitato ai servizi fidati. Usa un database di ricezione dedicato; non collegare un servizio di portafoglio di spesa.

Per un servizio Zkool gestito separatamente e autenticato tramite JWT, il plugin supporta `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Proteggi la connessione e gestisci la scadenza del token come descritto nel [riferimento alla configurazione](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Scegliere una connessione lightwalletd

### Usa il servizio pubblico predefinito

Il frammento standard `zcash` avvia Zkool con `--lwd-url https://zec.rocks:443`. Non è necessario alcun frammento aggiuntivo. Disponibilità e sincronizzazione dipendono da quel servizio oltre che dal tuo host.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Collegati a un altro servizio

Copia l'attuale frammento Zcash prima di personalizzarlo:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

In `zcash-external.custom.yml`, modifica l'URL immediatamente dopo `--lwd-url` con l'endpoint `lightwalletd` che hai scelto. Mantieni nel file il servizio Zkool, i volumi e le impostazioni GraphQL di BTCPay. Usa TLS per una connessione su una rete pubblica.

Per un deployment altrimenti non personalizzato, selezionalo con:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Se usi già altri frammenti facoltativi, conservali negli elenchi separati da punto e virgola e rimuovi le selezioni Zcash in conflitto. Una voce `.env` denominata `ZCASH_LIGHTWALLETD` non modifica l'endpoint nel frammento attuale.

<a id="running-your-own-zcash-full-node"></a>

### Esegui il tuo nodo

Il deployment ufficiale include anche un [frammento full node Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) contenente Zebra, `lightwalletd` e Zkool. Esamina le immagini attuali, i requisiti di risorse e la configurazione prima di abilitarlo. In una configurazione senza altri frammenti facoltativi, selezionalo con:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Conserva le selezioni di frammenti non correlati su un host esistente. Attendi che sia il nodo sia il portafoglio di ricezione si sincronizzino prima di accettare pagamenti. Mantieni privati l'RPC del nodo, `lightwalletd` e le interfacce di gestione del portafoglio; la connessione locale inclusa non è cifrata. Se esponi `lightwalletd` oltre la rete dell'host fidato, segui le sue [indicazioni per la produzione](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Collegare un portafoglio del negozio

1. Nel tuo portafoglio di spesa, crea un account di ricezione distinto per questo negozio ed esegui il backup delle relative informazioni di recupero. Usa un portafoglio in grado di esportare una **UFVK** per quell'account.
2. Seleziona il negozio corretto in BTCPay, quindi apri **Portafogli → ZEC**. L'importazione della chiave richiede l'autorizzazione a modificare il negozio.
3. Incolla la UFVK. Una UFVK mainnet inizia con `uview1`. Non inserire una frase mnemonica, una chiave di spesa, un normale indirizzo di pagamento o una chiave di visualizzazione Sapling autonoma legacy.
4. Se fornisci **Altezza di nascita**, usa un'altezza del blocco pari o precedente alla prima attività dell'account. Per un account appena creato, annota l'altezza della chain prima di ricevere il suo primo pagamento. Per un account esistente, usa il suo compleanno originale o un'altezza precedente affinché i pagamenti precedenti siano inclusi nella scansione.
5. Fai clic su **Aggiungi account** per importare la chiave. Una volta visualizzato l'account di ricezione, seleziona **Abilitato**, scegli la politica di conferma e fai clic su **Salva**. Attendi la sincronizzazione prima di emettere fatture ai clienti.

Ad esempio, in Zkool, apri l'account del negozio, scegli **Backup** dal menu dell'account e seleziona **Completa** nella pagina **Chiavi di visualizzazione**. Copia la chiave di visualizzazione unificata completa, non la chiave solo in entrata. Consulta le [istruzioni di esportazione delle chiavi di Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

Il plugin verifica che l'account di ricezione appartenga a questo negozio e rifiuta le chiavi di ricezione sovrapposte già assegnate altrove. Usa account distinti per negozi indipendenti. Consulta l'[implementazione della configurazione del portafoglio](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

La versione 2.0 può rilevare i pagamenti prima che vengano minati. Le sue impostazioni ZEC includono un'opzione **Zero conferme**, opzioni per pagamenti confermati e una soglia di conferma personalizzata. Per una configurazione che attende il mining, seleziona **Almeno una** o una soglia superiore. Il regolamento a zero conferme significa accettare un pagamento prima dell'inclusione in un blocco; abilitalo solo quando è coerente con la tua politica di evasione.

## Aggiornare un negozio esistente

Le [note di rilascio 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) istruiscono gli operatori esistenti a disabilitare i pagamenti ZEC, lasciare scadere le fatture esistenti e passare a un nuovo portafoglio e a nuove chiavi di visualizzazione. La [documentazione sulla migrazione](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) distingue le installazioni `walletd` legacy dai negozi che usano già Zkool.

Per un'installazione legacy:

1. Smetti di creare nuove fatture ZEC. Lascia completare o scadere le fatture in sospeso e riconcilia i relativi pagamenti.
2. Esegui insieme il backup del database PostgreSQL di BTCPay e dei dati del portafoglio corrispondenti. Mantieni disponibili il vecchio portafoglio e il backup della sua chiave di spesa per i pagamenti tardivi. Testa l'aggiornamento su una copia ripristinata.
3. Aggiorna il plugin alla versione **2.0.0** ed esegui `btcpay-update.sh` nel deployment ufficiale di Docker per ottenere il nuovo frammento del portafoglio. Se usi un frammento personalizzato, aggiorna anche quella configurazione.
4. Crea un nuovo account di ricezione. Se riutilizzi un negozio BTCPay esistente, cancella la sua vecchia configurazione ZEC come descritto sotto prima di importare la nuova UFVK in **Portafogli → ZEC**.
5. Testa una nuova fattura, quindi emetti fatture sostitutive per gli ordini non pagati e riapri il checkout ZEC.

Per riutilizzare un negozio che conserva ancora la vecchia configurazione ZEC, l'operazione Greenfield documentata è `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Usala dopo aver completato i preparativi per la migrazione, quindi importa la nuova chiave. Rimuove l'impostazione del metodo di pagamento del negozio preservando la cronologia delle fatture. È un'azione di migrazione, non un normale passaggio d'installazione.

Un pagamento inviato a un vecchio indirizzo raggiunge comunque il portafoglio precedente. Riconcialo lì; l'aggiornamento del plugin non reindirizza i vecchi indirizzi né trasferisce i fondi.

Per i negozi che usano già un backend Zkool prerelease, segui le istruzioni separate del README: conserva il database di ricezione e l'identità negozio/account. Le importazioni verificate possono conservare i propri indirizzi, mentre un vecchio numero di account e una vecchia etichetta da soli non sono sufficienti a dimostrare che l'account sia stato importato come disponibile solo in visualizzazione. Se esegui il rollback, ripristina insieme il database corrispondente, i dati del portafoglio e il plugin.

<a id="test-your-zec-payment-flow"></a>

## Testare un pagamento

Crea una piccola fattura in **ZEC** e pagala da un altro portafoglio. Controlla l'importo e l'indirizzo, il pagamento mostrato nel portafoglio di ricezione e lo stato finale della fattura BTCPay.

Con una politica di pagamento confermato, una fattura passa normalmente da **Nuova** a **In elaborazione** quando il pagamento viene rilevato, quindi a **Regolata** quando viene raggiunta la soglia di conferma richiesta. Un'animazione visiva del checkout non sostituisce il controllo dello stato della fattura. Se è abilitato il regolamento a zero conferme, **Regolata** non dimostra di per sé l'inclusione in un blocco.

Prima di collegare gli ordini dei clienti, controlla anche come la tua integrazione gestisce una fattura scaduta, un pagamento parziale e notifiche duplicate. Associa l'ordine alla relativa fattura e controlla le eccezioni di pagamento prima dell'evasione. Consulta la [documentazione sulle fatture BTCPay](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Collegare il tuo sito web

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### API Greenfield

Crea una chiave API con ambito del negozio che possa creare e visualizzare fatture. Conservala nel tuo backend. Non inserirla nel JavaScript del browser né in una pagina pubblica. Aggiungi altre autorizzazioni solo quando l'integrazione ne ha bisogno.

<a id="example-creating-an-invoice-via-api"></a>

Invia una richiesta di fattura a:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Ad esempio:

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN` è l'identificatore del metodo di pagamento del plugin. La risposta include **`id`** e **`checkoutLink`**. Salva l'ID della fattura associato all'ordine e invia il cliente a quel link di checkout. Crea una nuova fattura per ogni nuovo ordine; non usare una fattura completata o scaduta come pulsante di pagamento permanente. Consulta l'[API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Notifiche di pagamento

Aggiungi un webhook nelle impostazioni del negozio affinché il tuo backend riceva gli eventi relativi alle fatture. Un'integrazione affidabile tramite polling può anche leggere lo stato della fattura tramite l'API.

Per un'integrazione webhook:

- Verifica l'header `BTCPay-Sig` usando il segreto del webhook e `HMAC-SHA256` del corpo della richiesta originale.
- Gestisci consegne ripetute senza evadere un ordine due volte.
- Usa `InvoiceSettled` e verifica la fattura, l'ordine previsto, l'importo, la valuta e le eccezioni di pagamento prima dell'evasione. Un evento di rilevamento da solo non è sufficiente.
- Mantieni l'elaborazione dei pagamenti indipendente dal reindirizzamento del browser; il cliente potrebbe chiudere la pagina di checkout.

La [guida all'integrazione Greenfield](https://docs.btcpayserver.org/Developers/api/) tratta gli eventi delle fatture e la gestione dei webhook.

<a id="cms-integration"></a>

### WooCommerce

Usa l'integrazione mantenuta **BTCPay Server per WooCommerce V2**. In WordPress, apri **WooCommerce → Impostazioni → Impostazioni BTCPay** e segui la procedura guidata di connessione. Il flusso di autorizzazione crea la chiave API e il webhook richiesti dall'integrazione. Quindi abilita il gateway in **WooCommerce → Impostazioni → Pagamenti**.

Abilita ZEC nel negozio BTCPay collegato, quindi effettua un ordine di prova e verifica che il pagamento modifichi lo stato dell'ordine WooCommerce come previsto. Segui la [guida ufficiale di WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Pulsanti e negozi semplici

Per un sito web statico o una pagina di donazioni, usa il **Pulsante di pagamento** generato da BTCPay oppure un'app **Punto vendita**. Questi creano fatture per i pagamenti. Per un pulsante, apri **Plugin → Pulsante di pagamento**, abilita la creazione pubblica delle fatture per il negozio come indicato e copia il modulo generato. Testa il pulsante o il link dell'app con ZEC abilitato nel negozio.

Un normale link `/i/{invoiceId}` appartiene a una sola fattura. Può essere inviato a quel cliente per quel pagamento, ma non è un checkout riutilizzabile per ogni visitatore. Consulta [Pulsante di pagamento](https://docs.btcpayserver.org/Apps/#payment-button) e [Punto vendita](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Hosting domestico

BTCPay può essere eseguito su un server domestico se rimane disponibile quando i clienti pagano. Un Tunnel Cloudflare può rendere l'interfaccia web raggiungibile senza inoltro delle porte in entrata. Segui le [istruzioni per BTCPay Tunnel di Cloudflare](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) per un deployment compatibile con lo stack Docker.

Per un tunnel gestito manualmente, `cloudflared tunnel login` crea un certificato dell'account; `cloudflared tunnel create` crea il file delle credenziali `<UUID>.json` del tunnel. Usa il percorso effettivo di quel file nella configurazione e crea esplicitamente la route DNS. Si tratta di credenziali e passaggi diversi; consulta la Cloudflareguida al tunnel locale di [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare diventa un intermediario per il traffico HTTPS del sito web. Un tunnel può celare l'indirizzo di origine ai normali visitatori, ma non rende il checkout anonimo per Cloudflare. Esponi l'interfaccia web di BTCPay tramite il tunnel, non l'endpoint Zkool GraphQL né l'RPC del nodo.

<a id="conclusion"></a>
<a id="resources"></a>

## Documentazione

- [Rilascio del plugin Zcash 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Configurazione e migrazione del plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Deployment ufficiale di BTCPay Docker](https://github.com/btcpayserver/btcpayserver-docker)
- [Frammento attuale Zcash Docker](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Riferimento dell'API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [Backup e ripristino di BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
