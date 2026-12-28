<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Zcash Pool di valore 

## In breve

- Zcash ha **cinque pool di valore**: Transparent, Sprout, Sapling, Orchard e Ironwood.
- **Ironwood** è la pool schermata più recente. Si è attivata con NU6.3 il 28 luglio 2026 al blocco 3,428,143 e qui confluisce il nuovo valore schermato.
- **Orchard** è **solo per la spesa**: non può ricevere nuovo valore e i fondi già presenti possono essere spesi e migrati in Ironwood.
- **Sapling** (indirizzi che iniziano con `zs`) è ancora accettata e ampiamente supportata.
- **Sprout** è la pool schermata originale del 2016. I portafogli più recenti si concentrano su Sapling e Ironwood.
- Gli indirizzi **Transparent** (`t...`) funzionano come quelli di Bitcoin: tutto è pubblico.
- Gli spostamenti di valore tra pool sono pubblici e vengono conteggiati dal turnstile (tornello). I pagamenti più privati restano all'interno di una pool schermata.

## Che cos'è una pool di valore?

Zcash mantiene i fondi in sistemi contabili separati chiamati **pool di valore**. Ogni pool ha le proprie regole crittografiche e caratteristiche di privacy. Il protocollo tiene traccia del valore presente in ciascuna pool e verifica ogni spostamento tra pool, così un bug in una pool non può creare monete in un'altra.

| Pool | Privacy | Note |
| --- | --- | --- |
| Transparent | Nessuna | Pubblica, come Bitcoin. Gli indirizzi iniziano con `t`. |
| Sprout | Schermata | La pool originale, lanciata il 28 ottobre 2016. |
| Sapling | Schermata | Introdotta il 28 ottobre 2018. Gli indirizzi iniziano con `zs`. |
| Orchard | Schermata | Attivata il 31 maggio 2022 con NU5. Solo per la spesa dopo Ironwood. |
| Ironwood | Schermata | Attivata il 28 luglio 2026 con NU6.3. Qui confluisce il nuovo valore schermato. |

Di rado devi scegliere tu una pool. Un **indirizzo unificato** (`u1...`) raggruppa diversi receiver e il tuo portafoglio sceglie la pool giusta per ogni pagamento.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Fig. 1: le tre pool schermate (Sprout, Sapling e Orchard) fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

## Le pool

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood si è attivata il 28 luglio 2026 al blocco 3,428,143 nell'ambito dell'aggiornamento di rete NU6.3.

È stata creata dopo che nel maggio 2026 è stata scoperta una vulnerabilità nel sistema di generazione delle prove di Orchard. Non ci sono prove che sia mai stata sfruttata, ma il difetto significava che le sole prove non potevano dimostrare che la quantità di ZEC nelle pool schermate fosse corretta. Invece di correggere il problema nella pool esistente, la rete ne ha creata una nuova con un circuito corretto e vi ha trasferito il valore attraverso un turnstile che conta pubblicamente ogni moneta. Questo sistema contabile ripristina la garanzia che la quantità di ZEC nelle pool schermate sia interamente coperta.

Ironwood riutilizza il modello Action di Orchard e le prove Halo 2, quindi nell'uso quotidiano si comporta allo stesso modo. Ci sono due novità:

- Le transazioni usano il formato v6.
- Le note di Ironwood sono **recuperabili in caso di attacco quantistico** grazie a [ZIP 2005](https://zips.z.cash/zip-2005): il record on-chain di una moneta resta recuperabile se un futuro computer quantistico viola la crittografia attuale. È una possibilità di recupero, non una resistenza ai computer quantistici, e non si applica alle pool precedenti.

Non ti serve un nuovo indirizzo. Consulta [Ironwood](/zcash-tech/ironwood) per informazioni sull'aggiornamento.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Fig. 2: la pool Orchard fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

Orchard si è attivata il 31 maggio 2022 con l'aggiornamento di rete NU5. Ha introdotto un protocollo [schermato](/zcash-tech/orchard) senza trusted setup, basato sulle **Actions** invece che su input e output schermati separati, ed è diventata la pool principale usata dagli indirizzi unificati.

Dall'attivazione di Ironwood, **Orchard è solo per la spesa**. Non può ricevere nuovo valore. I fondi già presenti possono ancora essere spesi e passano a Ironwood attraverso il turnstile. Se ne occupano i portafogli e la maggior parte ti permette di controllare il ritmo. Ogni trasferimento in uscita da Orchard mostra il proprio importo sulla blockchain, quindi il modo in cui un portafoglio suddivide e programma i trasferimenti incide sulla privacy.

Se hai fondi in Orchard, consulta [Ironwood](/zcash-tech/ironwood) per sapere cosa comporta la migrazione in pratica.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Fig. 3: la pool Sapling fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

[Sapling](https://z.cash/upgrade/sapling) è stata introdotta il 28 ottobre 2018. Ha reso le transazioni schermate abbastanza veloci per l'uso quotidiano, mentre le transazioni Sprout erano lente e laboriose da creare.

Ecco cosa ha aggiunto Sapling:

- La creazione di transazioni schermate molto più veloce.
- Le chiavi di visualizzazione, che ti permettono di mostrare le attività in entrata e in uscita senza rivelare le tue chiavi di spesa.
- Chiavi separate che permettono ai portafogli hardware di firmare transazioni schermate.

Gli indirizzi Sapling iniziano con `zs`. Sapling non è interessata dal fatto che Orchard sia solo per la spesa: continua ad accettare fondi ed è supportata dai portafogli schermati.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Fig. 4: la pool Sprout fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

Sprout è stato il primo protocollo di privacy a conoscenza zero aperto e senza permessi. È stato lanciato il 28 ottobre 2016 e i suoi indirizzi iniziano con `zc`. Il nome sottolineava che il software era giovane e ancora in crescita.

Sprout era anche la pool usata durante il [periodo iniziale di mining lento](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), che ha influenzato la distribuzione iniziale di ZEC.

Con la crescita dell'uso schermato, Sprout si è rivelato lento e limitato in termini di privacy e scalabilità, portando all'aggiornamento Sapling. Se hai ancora fondi in Sprout, spostali in una pool più recente con un portafoglio che la supporta.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparent</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Fig. 5: la pool Transparent fino al 29 ottobre 2025, prima dell'attivazione di Ironwood

La pool trasparente non offre privacy. I suoi indirizzi iniziano con `t` e le transazioni funzionano come quelle di Bitcoin: supporto multisignature, indirizzi pubblici e mittente, destinatario e importo visibili sulla blockchain.

Molti exchange centralizzati usano indirizzi trasparenti per i depositi e i prelievi in ZEC, quindi i pagamenti che toccano uno di quegli indirizzi sono pubblici su quel lato. La creazione di transazioni schermate richiede più calcoli rispetto a quelle trasparenti, ed è per questo che alcuni servizi scelgono ancora gli indirizzi trasparenti.

## Spostare valore tra le pool

| Spostamento | Nome | Privacy |
| --- | --- | --- |
| Da schermato a schermato | z a z | La massima privacy. Mittente, destinatario e importo restano nascosti. |
| Da schermato a trasparente | Rimozione della schermatura | L'importo e il destinatario trasparente sono visibili on-chain. |
| Da trasparente a schermato | Schermatura | Il lato trasparente è visibile, così come l'importo trasferito. |
| Da trasparente a trasparente | t a t | Tutto è pubblico. |

Per una privacy elevata, tieni i fondi in una pool schermata e invia da schermato a schermato ogni volta che puoi.

## Da Orchard a Ironwood

Orchard non accetta nuovi depositi e il valore già presente passa a Ironwood attraverso il turnstile. Puoi seguire i totali su [ironwood.live](https://ironwood.live/).

Cosa significa per te:

1. **La nuova attività schermata** confluisce automaticamente in Ironwood. Non devi fare nulla.
2. **I fondi esistenti in Orchard** devono essere migrati. I portafogli che supportano Ironwood lo fanno per te, di solito in più fasi.
3. **Sapling non è interessata.** È stata chiusa solo Orchard.
4. **Il turnstile conta ogni passaggio**, dimostrando che non è stata creata alcuna moneta lungo il percorso.

> **Una precisazione sulla privacy.** Il turnstile pubblica l'*importo* trasferito tra le pool e l'altezza del blocco. Mittente e destinatario restano nascosti, ma un importo insolito può essere ricondotto a te. Per questo i portafogli migrano i fondi in più fasi, usando tagli standard invece di spostare tutto il saldo in un'unica somma riconoscibile. Lascia che sia il tuo portafoglio a gestire il ritmo e valuta l'uso di Tor o di una VPN, così il tuo indirizzo IP non viene associato agli importi che trasferisci.

Consulta [Il turnstile](/zcash-tech/the-turnstile) per sapere come funziona il sistema contabile.

## Errori comuni

- **Inviare da un indirizzo t a un altro indirizzo t.** È tutto pubblico. Scherma prima i fondi.
- **Pensare che Orchard accetti ancora fondi.** È solo per la spesa dal 28 luglio 2026. Il valore può uscire, ma non può entrare nulla di nuovo.
- **Confondere Sapling con gli indirizzi unificati.** Gli indirizzi Sapling iniziano con `zs`. Gli indirizzi unificati iniziano con `u1` e raggruppano diversi receiver, quindi la pool in cui arriva il pagamento dipende dai receiver inclusi nell'indirizzo.
- **Lasciare fondi in Sprout.** Spostali in una pool più recente.
- **Aspettarsi che una migrazione sia invisibile.** L'importo che attraversa il turnstile è pubblico, anche se mittente e destinatario non lo sono.
- **Pensare che la schermatura garantisca privacy completa.** La schermatura è visibile on-chain. Ciò che accade in seguito all'interno della pool schermata non è visibile.

## Pagine correlate

- [Ironwood](/zcash-tech/ironwood): l'aggiornamento che ha creato la pool più recente
- [Il Turnstile (tornello)](/zcash-tech/the-turnstile): come viene verificato il valore che si sposta tra le pool
- [Portafogli](/using-zcash/wallets): quali portafogli supportano quali pool
- [Transazioni](/using-zcash/transactions): come inviare transazioni schermate
- [Acquistare ZEC](/using-zcash/buying-zec): acquisire ZEC prima di usarlo nelle pool
- [zk-SNARKs](/zcash-tech/zk-snarks): la crittografia alla base delle pool schermate
- [ZcashNozioni di base](/start-here/what-is-zec-and-zcash): informazioni di base sulla privacy di Zcash
