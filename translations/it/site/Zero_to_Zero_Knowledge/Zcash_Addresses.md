# Zero to Zero Knowledge: Transazioni trasparenti vs schermate e indirizzi unificati

**Serie:** Zero to Zero Knowledge

Se stai imparando a conoscere Zcash per la prima volta, scoprirai che sono disponibili due tipi di transazioni: **trasparenti** e **schermate**.  

Oggi le analizziamo e parliamo di una delle nuove funzionalità dell'ecosistema #Zcash, gli **indirizzi unificati**.

---

## Transazioni trasparenti vs schermate

- Le **transazioni trasparenti** usano **t-addresses** (codificati in Base58). Tutto è pubblicamente visibile, proprio come in Bitcoin.  
- Le **transazioni schermate** usano indirizzi codificati per le pool **Sapling** o **Orchard**. Queste nascondono mittente, destinatario e importo usando prove a conoscenza zero.

Per **transazione schermata** si intende qualsiasi transazione con indirizzi codificati per le pool Sapling/Orchard.

![Transparent vs Shielded intro](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

Gli **indirizzi unificati (UA)** sono progettati per **unificare** le transazioni schermate o trasparenti in un unico indirizzo.

---

## Tipi di indirizzo in Zcash

Sono in uso 3 tipi di indirizzo:

1. **(T) Trasparente** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Indirizzo unificato** – Bech32m  

Il numero di caratteri, e quindi la dimensione del codice QR, aumenta con ciascun tipo.

![Address types comparison](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![QR code size comparison](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## Come funzionano gli indirizzi unificati

Gli indirizzi e le chiavi sono codificati come una sequenza di byte (**codifica raw**).  
Una **codifica del destinatario** include tutte le informazioni necessarie per trasferire un asset usando un protocollo specifico.

La codifica raw di un indirizzo unificato è una combinazione delle codifiche (typecode, lunghezza, indirizzo) dei destinatari:

- UA: `0x03`  
- Sapling: `0x02`  
- Trasparente: `0x01`  

**Importante**: ogni UA deve contenere **almeno un indirizzo di pagamento schermato**. (Gli indirizzi Sprout non sono più supportati dopo l'aggiornamento Canopy.)

![UA encoding structure](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Specifica completa: **[ZIP-316: Indirizzi unificati](https://zips.z.cash/zip-0316)**

---

## Vantaggi degli indirizzi unificati

- **Più semplici per gli exchange** - Ora possono supportare depositi e prelievi schermati in modo più sicuro.  
- **A prova di futuro** - È possibile aggiungere nuove pool schermate senza compromettere i portafogli.  
- **Schermati per impostazione predefinita** - Ogni UA contiene almeno un indirizzo schermato, quindi la privacy è sempre disponibile.

Si tratta di un cambiamento fondamentale che sta già aiutando una maggiore quantità di ZEC a passare nella pool schermata.

---

## Transazioni e azioni Orchard

Orchard ha introdotto un nuovo concetto chiamato **azioni**:

- Riducono la fuoriuscita di metadati usando un **singolo anchor** per tutte le azioni in una transazione.  
- Uniscono i campi di Spend + Output (V4) in un singolo commitment di valore.  
- Questo consente ottimizzazioni delle prestazioni del sistema di prove Halo2.

Daira spiega le posizioni degli anchor (zcon3):

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/f6UToqiIdeY"
    title="Zcon3"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

## Bilancio del valore e privacy

In alcuni casi, ad esempio nelle transazioni tra pool, gli importi possono essere visibili a un osservatore esterno. Tuttavia, `valueBalanceSapling` e `valueBalanceOrchard` usano **commitment omomorfici** per dimostrare il totale di ZEC nelle pool schermate e prevenire la contraffazione.

Leggi di più: [ZIP 209: Vietare i bilanci del valore della pool chain fuori intervallo](https://zips.z.cash/zip-0209)

---

## Anteprima di ciò che rivela una transazione

Quando è stato scritto questo thread, il team allora ECC (ora ZODL, l'Open Development Lab Zcash, il cui portafoglio Zashi ora è Zodl) aveva pianificato nuovi metodi RPC `zcashd` che avrebbero consentito agli utenti di visualizzare l'anteprima di una transazione proposta e accettarla o rifiutarla in base alle sue caratteristiche di privacy. In pratica, `zcashd` ha ottenuto un argomento `privacyPolicy` su [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html), che rifiuta qualsiasi invio che rivelerebbe più di quanto consentito dalla policy (l'impostazione predefinita è `FullPrivacy`). `zcashd` stesso ha raggiunto la sua [fine del ciclo di vita](https://zcash.github.io/zcash/user/end-of-life.html) il 18 luglio 2026 e non è più in esecuzione.

Il portafoglio che lo sostituisce, [Zallet](https://github.com/zcash/zallet) (in beta), mantiene gli stessi valori di policy. Il suo riferimento RPC [](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) descrive inoltre `pczt_create`, che crea una transazione e segnala la policy di privacy minima necessaria, e `pczt_sign`, che firma soltanto dopo che il chiamante ha riconosciuto tale policy. Insieme offrono il flusso di anteprima e successiva accettazione descritto nel thread.

---

## Raccomandazione

Questo thread indicava originariamente **YWallet**, per il piano di transazione mostrato prima dell'invio. YWallet non è più mantenuto e non verrà aggiornato per Ironwood, quindi non può più seguire la chain. Scegli invece un portafoglio mantenuto dalla pagina [Portafogli](https://zechub.wiki/wallets) e preferiscine uno che ti dica cosa rivelerà una transazione prima che venga inviata.

Ottimo articolo sulla privacy delle transazioni: https://medium.com/@hanh.huynh/

---

**Thread originale di ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1628498645627666432

---

*Questa pagina è stata compilata dal thread originale di Zero to Zero Knowledge per il wiki di ZecHub.*
