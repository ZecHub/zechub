# Zero to Zero Knowledge: transazioni trasparenti vs schermate e Unified Address

**Serie:** Zero to Zero Knowledge

Se stai imparando a conoscere Zcash per la prima volta, scoprirai che sono disponibili due tipi di transazione: **Trasparenti** e **Schermate**.  

Oggi le impariamo a conoscere e trattiamo una delle nuove funzionalità dell'ecosistema #Zcash, gli **Unified Address**.

---

## Transazioni trasparenti vs schermate

- Le **transazioni trasparenti** usano gli **indirizzi-t** (codificati in Base58). Tutto è pubblicamente visibile, proprio come in Bitcoin.  
- Le **transazioni schermate** usano indirizzi codificati per le pool **Sapling** o **Orchard**. Queste nascondono mittente, destinatario e importo usando prove a conoscenza zero.

**Transazione schermata** si riferisce a qualsiasi transazione con indirizzi codificati per le pool Sapling/Orchard.

![Introduzione: trasparente vs schermato](/content-images/FpmW00HWIAIZpQD-a244cfd85d.webp)

Gli **Unified Address (UA)** sono progettati per **unificare** le transazioni schermate o trasparenti in un unico indirizzo.

---

## Tipi di indirizzo in Zcash

Ci sono 3 tipi di indirizzo in uso:

1. **(T) Trasparente** – Base58  
2. **(Z) Sapling** – Bech32  
3. **(UA) Unified Address** – Bech32m  

Il numero di caratteri (e quindi la dimensione del codice QR) aumenta con ciascun tipo.

![Confronto tra i tipi di indirizzo](/content-images/FpmXe5bXsAEFeLY-704048927f.webp)

![Confronto tra le dimensioni dei codici QR](/content-images/FpmXmDwXoAIWxov-dfc8346ffc.webp)

---

## Come funzionano gli Unified Address

Indirizzi e chiavi sono codificati come una sequenza di byte (**Raw Encoding**).  
Una **Receiver Encoding** include tutte le informazioni necessarie per trasferire un asset usando uno specifico protocollo.

La codifica grezza di un Unified Address è una combinazione di codifiche (typecode, lunghezza, addr) dei receiver:

- UA: `0x03`  
- Sapling: `0x02`  
- Trasparente: `0x01`  

**Importante**: deve esserci **almeno un indirizzo di pagamento schermato** in ogni UA. (Gli indirizzi Sprout non sono più supportati dopo l'aggiornamento Canopy.)

![Struttura della codifica UA](/content-images/FpmYW1ZXgAAvALT-70903e29c6.webp)

Specifica completa: **[ZIP-316: Unified Addresses](https://zips.z.cash/zip-0316)**

---

## Vantaggi degli Unified Address

- **Più semplice per gli exchange** - Ora possono supportare in modo più sicuro depositi/prelievi schermati.  
- **A prova di futuro** - È possibile aggiungere nuove pool schermate senza interrompere i portafogli.  
- **Shielded-by-Default** - Ogni UA contiene almeno un indirizzo schermato, quindi la privacy è sempre disponibile.

Si tratta di un cambiamento fondamentale che sta già aiutando più ZEC a spostarsi nella pool schermata.

---

## Transazioni e action di Orchard

Orchard ha introdotto un nuovo concetto chiamato **Action**:

- Riducono la fuoriuscita di metadati usando un **singolo anchor** per tutte le Action di una transazione.  
- Fondono i campi di Spend + Output (V4) in un unico value commitment.  
- Questo abilita ottimizzazioni delle prestazioni del sistema di prove Halo2.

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

In alcuni casi (ad esempio le transazioni tra pool diverse) gli importi possono essere visibili a un osservatore esterno. Tuttavia, `valueBalanceSapling` e `valueBalanceOrchard` usano **commitment omomorfici** per provare il totale di ZEC nelle pool schermate e impedire la contraffazione.

Approfondisci: [ZIP 209: Vietare i saldi delle pool di valore della chain fuori intervallo](https://zips.z.cash/zip-0209)

---

## Anteprima delle informazioni rivelate da una transazione

Quando è stata scritta questa discussione, il team allora-ECC (ora ZODL, l'Open Development Lab di Zcash, il cui portafoglio Zashi è ora Zodl) prevedeva nuovi metodi RPC `zcashd` che avrebbero permesso agli utenti di visualizzare in anteprima una transazione proposta e accettarla o rifiutarla in base alle sue caratteristiche di privacy. In pratica `zcashd` ha acquisito un argomento `privacyPolicy` in [`z_sendmany`](https://zcash.github.io/rpc/z_sendmany.html), che rifiuta qualsiasi invio che rivelerebbe più di quanto consentito dalla policy (il valore predefinito è `FullPrivacy`). `zcashd` stesso ha raggiunto la propria [fine del ciclo di vita](https://zcash.github.io/zcash/user/end-of-life.html) il 18 luglio 2026 e non è più in esecuzione.

Il suo portafoglio sostitutivo, [Zallet](https://github.com/zcash/zallet) (in beta), mantiene gli stessi valori di policy. Il relativo [riferimento RPC](https://github.com/zcash/zallet/blob/main/book/src/rpc/methods.md) descrive anche `pczt_create`, che crea una transazione e comunica la policy di privacy minima necessaria, e `pczt_sign`, che firma soltanto dopo che il chiamante ha confermato di aver preso atto di tale policy. Insieme, forniscono il flusso di anteprima e successiva accettazione descritto nella discussione.

---

## Raccomandazione

Questa discussione rimandava originariamente a **YWallet**, per il piano di transazione che mostrava prima di premere invio. YWallet non è più mantenuto e non verrà aggiornato per Ironwood, quindi non può più seguire la chain. Scegli invece un portafoglio mantenuto dalla pagina [Portafogli](https://zechub.wiki/wallets) e preferiscine uno che ti dica cosa rivelerà una transazione prima di essere inviata.

Ottimo articolo sulla privacy delle transazioni: https://medium.com/@hanh.huynh/

---

**Thread originale di ZecHub (@ZecHub)**  
https://x.com/ZecHub/status/1628498645627666432

---

*Questa pagina è stata compilata a partire dal thread originale Zero to Zero Knowledge per la wiki di ZecHub.*
