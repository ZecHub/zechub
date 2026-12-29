<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Spostare ZEC fuori da Sapling

> Una proposta sospenderebbe tutte le spese di Sapling dal 12 gennaio 2027. Non è ancora stata approvata. Se detieni Sapling ZEC, spostalo su Ironwood prima di quella data.

## In breve

- **Cosa viene proposto:** una sospensione temporanea di tutte le transazioni Sapling dal 12 gennaio 2027, fino all'attivazione del recupero quantistico.
- **È una decisione definitiva?** No. Due votazioni consultive si chiudono il 5 gennaio 2027 e i miner devono adottare la modifica.
- **Cosa fare:** aggiorna il tuo portafoglio e sposta Sapling ZEC su Ironwood. ZODL, Zkool, Cake Wallet, Vizor e Nozy possono farlo.
- **Chi non dovrebbe aspettare:** chiunque abbia chiavi esportate da zcashd o chiavi che non provengono da una frase mnemonica che possiede ancora.
- **Cosa rivela:** l'importo che esce da Sapling è pubblico. Non lo è la destinazione all'interno di Ironwood.

_Ultimo controllo: 28 dicembre 2026._

## Detieni Sapling ZEC?

Sapling è una pool schermata meno recente. Da quando [NU8](/zcash-tech/nu8) si è attivato il 17 dicembre 2026, non è più possibile aggiungervi ZEC, ma è ancora possibile spendere ZEC che si trovano già al suo interno.

Verifica se si applica una di queste condizioni:

- Hai ricevuto ZEC a un indirizzo che inizia con `zs`
- Il tuo portafoglio mostra un saldo Sapling o un avviso che ti chiede di spostare i fondi Sapling
- Hai un vecchio portafoglio, un file `wallet.dat` o una frase mnemonica che non apri da anni

Un indirizzo unificato (`u1...`) può includere anche un receiver Sapling, quindi usarne uno non esclude questa possibilità. Per verificarlo con certezza, apri il portafoglio in un'app aggiornata e lasciala sincronizzare.

ZEC in Ironwood, Orchard o a un indirizzo trasparente non rientra nella proposta.

## Cosa viene proposto

Il 22 dicembre 2026, dieci organizzazioni Zcash [hanno proposto](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) di sospendere i prelievi da Sapling a partire dal 12 gennaio 2027. Sapling usa un tipo di curva ellittica diverso da Orchard e Ironwood, e gli attacchi più efficaci noti per quel tipo sono migliorati rapidamente da novembre. La Zcash Foundation dichiara di non essere a conoscenza di attacchi in corso e che quelli noti sono oggi impraticabili; la sospensione è quindi una precauzione. Sapling verrà riaperta quando sarà disponibile un metodo di recupero resistente agli attacchi quantistici.

| Domanda | Risposta |
| --- | --- |
| È definitivo? | No. Le votazioni del Community Advisory Panel di Zcash e dei detentori di ZEC sono [consultive](https://zfnd.org/the-sapling-pause-poll) e si chiudono il 5 gennaio 2027. Anche i miner devono adottare la modifica. |
| Cosa succede se non rispetto la data? | Se la sospensione verrà attuata, non potrai spendere Sapling ZEC fino alla riapertura della pool. Non è stata fissata una data per la riapertura. |
| Il recupero includerà i miei fondi? | Si prevede che i fondi dei portafogli software standard con frase mnemonica siano recuperabili. Alcune chiavi esportate da zcashd, per esempio con `z_exportkey`, potrebbero non esserlo. |

## Quali portafogli possono farlo oggi

| Portafoglio | Sapling su Ironwood | Come |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 o versioni successive (iPhone e Android) | Sì, con un solo trasferimento | Lascialo sincronizzare, poi segui la proposta nella schermata Home. Solo portafogli software. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 o versioni successive | Sì, in importi più piccoli | Apri Note Migration. Scegli Sapling come origine e Ironwood come destinazione. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 o versioni successive | Automaticamente | Tieni l'app aggiornata e sincronizzata. Non devi premere alcun pulsante. |
| [Vizor](https://vizor.cash/) 0.0.73 o versioni successive | Sì, in un passaggio | Segui l'avviso nella schermata Home. Non è compatibile con gli account Keystone o Ledger. |
| [Nozy](https://www.nozywallet.com/) desktop beta.13 | Sì, una nota alla volta | Apri la scheda Sapling, premi Shield Sapling e ripeti finché non è vuota. Richiede un nodo Zebra, quindi è adatto a utenti esperti. |
| Zingo | Non ancora | Zingo PC 3.1.2 e Zingo mobile 3.1.1 spostano solo fondi Orchard. |
| YWallet | No | Non supporta più Zcash. Ripristina invece la tua frase mnemonica in Zkool. |

Il supporto di Sapling non è confermato per Edge, Unstoppable e Noir. Chiedi al team del portafoglio prima di farci affidamento.

## Spostalo passo dopo passo

1. **Fai prima una copia di backup.** Controlla di aver trascritto la tua frase mnemonica.
2. **Aggiorna il portafoglio** dal sito ufficiale o dall'app store. Le versioni precedenti a NU8 non possono inviare fondi.
3. **Lascialo sincronizzare completamente.** Un vecchio portafoglio può impiegare un po' di tempo. Se il saldo sembra troppo basso, controlla l'[altezza del blocco di nascita del portafoglio](/using-zcash/wallet-birthday-height).
4. **Avvia lo spostamento** usando la tabella qui sopra. Leggi l'importo e la commissione prima di confermare.
5. **Attendi la conferma.** Poi controlla che il saldo Sapling sia zero o quasi. Possono rimanere fondi di importo molto piccolo se valgono meno della commissione.
6. **Condividi un nuovo indirizzo.** Smetti di fornire il tuo indirizzo `zs`: solo ZEC già presente in Sapling può ancora inviarvi fondi.

Non aspettare fino all'11 gennaio. Un portafoglio con molti fondi o vecchio può richiedere più di una transazione.

## Mantieni la riservatezza

Ogni spostamento in uscita da Sapling rende pubblico l'importo sulla chain pubblica. Non rivela il tuo indirizzo né la destinazione di ZEC all'interno di Ironwood.

- **Un solo trasferimento** è il metodo più veloce, ma mostra l'intero importo in una volta
- **Importi più piccoli nell'arco di diversi giorni** rivelano meno. Zkool può suddividere lo spostamento per te
- **Evita di inviare fondi a un indirizzo trasparente.** Sia l'importo sia il tuo nuovo saldo diventerebbero pubblici

Se la scadenza è vicina, spostare i fondi in tempo è più importante che suddividerli alla perfezione.

## Vecchi file del portafoglio e chiavi esportate

Se è il tuo caso, inizia da qui: il recupero potrebbe non includere queste chiavi.

- **zcashd `wallet.dat`, Zecwallet Lite o una singola chiave Sapling:** usa [Argos](https://argos.sovright.com/) 2.1.0 o versioni successive. Analizza il file o la chiave e invia ciò che trova a un indirizzo a tua scelta. Usa un nuovo indirizzo unificato di un portafoglio aggiornato
- **Una frase mnemonica di un vecchio portafoglio:** ripristinala in Zkool, poi usa Note Migration

Segui la procedura completa in [Recuperare i fondi](/using-zcash/recovering-funds).

## Stai al sicuro

Le scadenze attirano i truffatori.

- Lo spostamento avviene all'interno del tuo portafoglio. Nessuno ha bisogno della tua frase mnemonica per aiutarti
- Non inserire mai una frase mnemonica o una chiave in un sito web e non inviare mai ZEC a chi si offre di spostarlo per te
- Scarica i portafogli solo dalle loro pagine ufficiali

## Fonti

- [Proposta di disabilitare i prelievi da Sapling il 12 gennaio (Zcash Community Forum)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [La votazione sulla sospensione di Sapling (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Disattivazione dell'aggiunta di nuovo valore alla pool di valore della chain Sapling](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 per Android: cronologia delle modifiche](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL per iPhone: cronologia delle versioni sull'App Store](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool cronologia delle modifiche](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: migrazione Ironwood](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: migrazione Sapling](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: codice sorgente di Sapling e Ironwood](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC note di rilascio della versione 3.1.1](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Posso schermare: note per portafoglio con fonti](https://canishield.app/sapling), aggiornato dall'autore di questa pagina

## Pagine correlate

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Pool schermate](/using-zcash/shielded-pools)
- [Recuperare i fondi](/using-zcash/recovering-funds)
- [Portafogli](/using-zcash/wallets)
