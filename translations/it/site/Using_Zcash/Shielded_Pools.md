<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Pool di valore

## In breve

- Zcash ha **cinque pool di valore**: Trasparente, Sprout, Sapling, Orchard e Ironwood.
- **Ironwood** è il pool schermato più recente. È stato attivato con NU6.3 il 28 luglio 2026 al blocco 3,428,143; il nuovo valore schermato confluisce qui.
- **Orchard** è **utilizzabile solo per la spesa**: non può ricevere nuovo valore e i fondi già presenti possono essere spesi e migrati in Ironwood.
- **Sapling** (indirizzi che iniziano con `zs`) è ancora accettato e ampiamente supportato.
- **Sprout** è il pool schermato originale del 2016. I wallet più recenti si concentrano su Sapling e Ironwood.
- Gli indirizzi **trasparenti** (`t...`) funzionano come quelli di Bitcoin: tutto è pubblico.
- Gli spostamenti di valore tra i pool sono pubblici e vengono conteggiati dal tornello. I pagamenti più privati restano all'interno di un pool schermato.

## Cos'è un pool di valore?

Zcash custodisce i fondi in sistemi contabili separati, chiamati **pool di valore**. Ogni pool ha le proprie regole crittografiche e le proprie caratteristiche di privacy. Il protocollo tiene traccia del valore presente in ciascun pool e verifica ogni trasferimento tra di essi, così un bug in un pool non può creare monete in un altro.

| Pool | Privacy | Note |
| --- | --- | --- |
| Trasparente | Nessuna | Pubblico, come Bitcoin. Gli indirizzi iniziano con `t`. |
| Sprout | Schermata | Il pool originale, lanciato il 28 ottobre 2016. |
| Sapling | Schermata | Introdotto il 28 ottobre 2018. Gli indirizzi iniziano con `zs`. |
| Orchard | Schermata | Attivato il 31 maggio 2022 con NU5. Solo per la spesa dopo Ironwood. |
| Ironwood | Schermata | Attivato il 28 luglio 2026 con NU6.3. Qui confluisce il nuovo valore schermato. |

Raramente scegli tu stesso un pool. Un **indirizzo unificato** (`u1...`) raggruppa più receiver e il wallet seleziona il pool giusto per ogni pagamento.

![immagine 1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Fig 1: I tre pool schermati (Sprout, Sapling e Orchard) fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

## I pool

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood è stato attivato il 28 luglio 2026 al blocco 3,428,143 nell'ambito dell'aggiornamento di rete NU6.3.

È stato creato perché nel maggio 2026 è stata rilevata una vulnerabilità nel sistema di dimostrazione di Orchard. Non ci sono prove che sia mai stata sfruttata, ma il difetto implicava che le sole prove non potessero dimostrare la correttezza dell'offerta schermata. Invece di correggere il problema direttamente, la rete ha creato un nuovo pool con un circuito corretto e ha trasferito il valore attraverso un tornello che conteggia pubblicamente ogni moneta. Questa contabilità ripristina la garanzia che l'offerta schermata sia interamente coperta.

Ironwood riutilizza il modello Action di Orchard e le prove Halo 2, quindi nell'uso quotidiano si comporta allo stesso modo. Le novità sono due:

- Le transazioni usano il formato v6.
- Le note di Ironwood sono **recuperabili in caso di attacco quantistico** secondo [ZIP 2005](https://zips.z.cash/zip-2005): il record on-chain di una moneta resta recuperabile se un futuro computer quantistico riesce a violare la crittografia attuale. È una possibilità di recupero, non una resistenza quantistica, e non si applica ai pool precedenti.

Non serve un nuovo indirizzo. Per informazioni sull'aggiornamento, vedi [Ironwood](/zcash-tech/ironwood).

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Fig 2: Il pool Orchard fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

Orchard è stato attivato il 31 maggio 2022 con l'aggiornamento di rete NU5. Ha introdotto un protocollo schermato senza configurazione fidata, basato sulle **Actions** anziché su input e output schermati separati, ed è diventato il pool principale utilizzato dagli indirizzi unificati.

Dall'attivazione di Ironwood, **Orchard è utilizzabile solo per la spesa**. Non può ricevere nuovo valore. I fondi già presenti possono ancora essere spesi e vengono trasferiti a Ironwood attraverso il tornello. I wallet gestiscono il trasferimento e la maggior parte consente di controllarne la velocità. Ogni trasferimento in uscita da Orchard mostra il proprio importo sulla blockchain, quindi il modo e i tempi con cui un wallet suddivide i trasferimenti sono importanti per la privacy.

Se possiedi fondi in Orchard, vedi [Ironwood](/zcash-tech/ironwood) per capire cosa comporta in pratica la migrazione.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Fig 3: Il pool Sapling fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

[Sapling](https://z.cash/upgrade/sapling) è stato introdotto il 28 ottobre 2018. Ha reso le transazioni schermate abbastanza veloci per l'uso quotidiano, mentre le transazioni Sprout erano lente e complesse da creare.

Novità introdotte da Sapling:

- Creazione di transazioni schermate molto più veloce.
- Chiavi di visualizzazione, che permettono di mostrare le attività in entrata e in uscita senza esporre la chiave di spesa.
- Chiavi separate che consentono ai wallet hardware di firmare transazioni schermate.

Gli indirizzi Sapling iniziano con `zs`. Sapling non è interessato dal fatto che Orchard sia utilizzabile solo per la spesa: continua ad accettare fondi ed è supportato dai wallet schermati.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Fig 4: Il pool Sprout fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

Sprout è stato il primo protocollo di privacy a conoscenza zero, aperto e senza autorizzazione. È stato lanciato il 28 ottobre 2016 e i suoi indirizzi iniziano con `zc`. Il nome sottolineava che il software era giovane e ancora in evoluzione.

Sprout era anche il pool utilizzato durante [periodo di mining ad avvio graduale](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), che ha influenzato il modo in cui è stato distribuito ZEC nei primi tempi.

Con la crescita dell'uso schermato, Sprout si è rivelato lento e limitato in termini di privacy e scalabilità, portando all'aggiornamento Sapling. Se possiedi ancora fondi in Sprout, trasferiscili in un pool più recente usando un wallet che lo supporti.

<h3 id="transparent" class="text-3xl font-bold my-4">Trasparente</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Fig 5: Il pool Trasparente fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

Il pool trasparente non è privato. I suoi indirizzi iniziano con `t` e le transazioni funzionano come quelle di Bitcoin: supporto multisig, indirizzi pubblici e mittente, destinatario e importo visibili sulla blockchain.

Molti exchange centralizzati usano indirizzi trasparenti per i depositi e i prelievi di ZEC, quindi un pagamento che coinvolge uno di questi indirizzi è pubblico per la parte corrispondente. Creare transazioni schermate richiede più calcoli rispetto a quelle trasparenti, perciò alcuni servizi scelgono ancora gli indirizzi trasparenti.
## Spostare valore tra pool

| Spostamento | Nome | Privacy |
| --- | --- | --- |
| Da schermato a schermato | z a z | La massima privacy. Mittente, destinatario e importo restano nascosti. |
| Da schermato a trasparente | Rimozione della schermatura | L’importo e il destinatario trasparente sono visibili sulla blockchain. |
| Da trasparente a schermato | Schermatura | Il lato trasparente è visibile, così come l’importo trasferito. |
| Da trasparente a trasparente | t a t | Tutto è pubblico. |

Per una privacy elevata, tieni i fondi in un pool schermato e, quando puoi, invia da schermato a schermato.

## Orchard a Ironwood

Orchard non accetta più nuovi depositi e il valore che vi si trovava già viene trasferito in Ironwood attraverso il tornello. Puoi seguire i totali su [ironwood.live](https://ironwood.live/).

Cosa significa per te:

1. **Le nuove attività schermate** vengono indirizzate automaticamente a Ironwood. Non devi fare nulla.
2. **I fondi esistenti in Orchard** devono essere migrati. I wallet che supportano Ironwood lo fanno per te, di solito in più fasi.
3. **Sapling non è interessato.** Solo Orchard è stato chiuso.
4. **Il tornello registra ogni passaggio**, dimostrando così che nessuna moneta è stata creata lungo il percorso.

> **Un’avvertenza sulla privacy.** Il tornello pubblica l’*importo* che passa da un pool all’altro, insieme all’altezza del blocco. Mittente e destinatario restano nascosti, ma un importo insolito può essere ricondotto a te. Per questo i wallet migrano in più fasi, usando tagli standard invece di spostare un saldo tutto in una volta, in un unico importo riconoscibile. Lascia che sia il tuo wallet a stabilire il ritmo e valuta l’uso di Tor o di una VPN, in modo che il tuo indirizzo IP non venga associato agli importi che trasferisci.

Consulta [Il tornello](/zcash-tech/the-turnstile) per sapere come funziona la contabilizzazione.

## Errori comuni

- **Inviare da un indirizzo t a un indirizzo t.** È tutto pubblico. Scherma prima i fondi.
- **Supporre che Orchard accetti ancora fondi.** Dal 28 July 2026 consente solo di spendere. Il valore può uscire, ma non può entrarne di nuovo.
- **Confondere Sapling con gli indirizzi unificati.** Gli indirizzi Sapling iniziano con `zs`. Gli indirizzi unificati iniziano con `u1` e raggruppano più destinatari; il pool in cui arriva il pagamento dipende quindi dai destinatari inclusi nell’indirizzo.
- **Lasciare fondi in Sprout.** Spostali in un pool più recente.
- **Aspettarsi che una migrazione sia invisibile.** L’importo che attraversa il tornello è pubblico, anche se mittente e destinatario non lo sono.
- **Supporre che la schermatura sia del tutto privata.** L’operazione di schermatura è visibile sulla blockchain. Ciò che accade in seguito all’interno del pool schermato non lo è.
## Pagine correlate

- [Ironwood](/zcash-tech/ironwood): l’aggiornamento che ha creato il pool più recente
- [Il tornello](/zcash-tech/the-turnstile): come viene verificato il trasferimento di valore tra pool
- [Portafogli](/using-zcash/wallets): quali portafogli supportano quali pool
- [Transazioni](/using-zcash/transactions): come inviare transazioni schermate
- [Acquistare ZEC](/using-zcash/buying-zec): acquisire ZEC prima di usarlo nei pool
- [zk-SNARKs](/zcash-tech/zk-snarks): la crittografia alla base dei pool schermati
- [Nozioni di base su Zcash](/start-here/what-is-zec-and-zcash): informazioni di base sulla privacy di Zcash