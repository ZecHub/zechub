<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Self_Custody_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Autocustodia, spiegata in modo semplice

## In breve

- **Autocustodia** significa che possiedi le chiavi del tuo ZEC, senza exchange o aziende nel mezzo.
- La tua **frase mnemonica**, di solito composta da 24 parole, *è* il tuo portafoglio. Il telefono è solo una finestra sul portafoglio.
- Scrivi 2 cose: la **frase mnemonica** e l'**altezza del blocco di nascita** del portafoglio. Conservale entrambe offline.
- Nessuno può reimpostare la tua frase mnemonica. Se la perdi e perdi anche il dispositivo, i fondi sono persi. Se qualcun altro la ottiene, i fondi sono suoi.
- L'autocustodia da sola non rende private le tue ZEC. Scegli un portafoglio che **supporta le ZEC schermate**.

---

## A chi è rivolto

- A chi trasferisce ZEC fuori da un exchange per la prima volta
- A chi ha appena iniziato a usare un portafoglio e si è visto mostrare 24 parole con l'indicazione di "farne una copia di sicurezza"
- A chi deve scegliere tra un portafoglio sul telefono, un portafoglio hardware e lasciare i fondi su un exchange

<br/>

## Di chi sono le chiavi?

All'inizio del 2019, 115.000 persone scoprirono che le loro criptovalute non erano davvero loro.

Gerald Cotten, il fondatore di QuadrigaCX, era morto in India. Secondo quanto riferito, era l'unica persona ad avere accesso ai portafogli cold dell'exchange. Quando i clienti provarono a prelevare il proprio denaro, emerse un problema: nessun altro poteva accedere ai portafogli.

Erano dovuti circa 250 milioni di dollari canadesi. Alla fine si scoprì che i portafogli erano vuoti: i fondi erano già stati prelevati mesi prima della sua morte.

La parte più scomoda non era soltanto il fallimento di un exchange. Migliaia di persone si erano affidate a qualcun altro per custodire le chiavi del proprio denaro.

Zcash ha trascorso 10 anni a fare in modo che nessuno possa vedere il tuo denaro. Tutto questo non serve a nulla se qualcun altro ne ha il controllo.

<br/>

## Cosa significa autocustodia

Quando le tue ZEC sono su un exchange, è l'exchange a detenere le chiavi. Tu hai un saldo sul conto e una promessa. Se l'exchange blocca i prelievi, subisce un attacco o chiude, il tuo accesso dipende da loro.

Con l'autocustodia, le chiavi si trovano in un portafoglio che controlli tu. Nessuno può congelare i tuoi fondi o bloccare un pagamento.

È importante anche per la privacy. I saldi sugli exchange sono di solito trasparenti e collegati alla tua identità, quindi la privacy schermata inizia solo quando le tue ZEC si trovano in un portafoglio schermato che controlli tu. Vedi [Shielded Zcash, spiegata in modo semplice](/start-here/shielded-zcash-explained-simply).

Il compromesso è la responsabilità. Senza un'azienda nel mezzo, non c'è un pulsante "password dimenticata".

<br/>

## Scegli il compromesso che fa per te

Ogni metodo per detenere ZEC può fallire. Prima di scegliere, scopri come può fallire ciascuno.

| Opzione | Vantaggi | Svantaggi |
|---|---|---|
| **Exchange** (custodial) | Comprare e vendere è facile. Puoi reimpostare la password e contattare l'assistenza | Non è autocustodia. L'exchange può congelare, perdere o usare impropriamente i fondi. Di solito sono trasparenti e collegati alla tua identità |
| **Hot wallet** (phone or computer app) | Gratuito e rapido da configurare. Ideale per i pagamenti schermati di tutti i giorni | È sicuro solo quanto il dispositivo. Malware, furto o perdita del telefono senza una copia di sicurezza possono farti perdere tutto |
| **Hardware wallet** (cold) | Le chiavi non entrano mai in contatto con un dispositivo connesso a Internet. Adatto a risparmi più consistenti | Costa. Richiede alcuni passaggi di configurazione. Molti modelli supportano solo ZEC trasparenti |

Con l'autocustodia, i problemi più comuni sono perdere la frase mnemonica, farsela rubare e finire su un sito di phishing che ti chiede di "verificare" le parole. Tutto quello che segue serve a evitare questi 3 problemi.

<br/>

## La tua frase mnemonica è il tuo portafoglio

Quando crei un portafoglio, ti viene mostrata una **frase mnemonica**, chiamata anche frase di recupero. Nella maggior parte dei portafogli Zcash è composta da 24 parole, ma alcuni ne usano 12. Ogni chiave e indirizzo del portafoglio deriva da quelle parole.

Ecco perché il telefono non è davvero il portafoglio. Se il telefono si rompe, installi un portafoglio su un nuovo dispositivo, inserisci le stesse parole e i tuoi fondi ricompaiono. Se qualcun altro inserisce le tue parole, ottiene i tuoi fondi.

Per scoprire come si ricavano le chiavi dalle parole, leggi [le frasi mnemoniche](/zero-to-zero-knowledge/mnemonic-seed-phrases).

<br/>

## Cosa annotare

| Cosa annotare | Perché |
|---|---|
| **Frase mnemonica**, nell'ordine giusto e scritta esattamente | Ripristina i tuoi fondi su qualsiasi portafoglio compatibile |
| **Altezza del blocco di nascita**, cioè l'altezza del blocco al momento della creazione del portafoglio | Indica al portafoglio ripristinato da dove iniziare la scansione. Senza questo dato, il ripristino può richiedere molto più tempo |
| **Quale app di portafoglio hai usato** | È utile se devi ripristinare il portafoglio nella stessa app o se serve una procedura di recupero speciale |

I portafogli Zcash devono scansionare la blockchain per trovare i tuoi pagamenti schermati; ecco perché è importante l'altezza del blocco di nascita. Molti portafogli la mostrano accanto alla frase mnemonica. Se non ce l'hai, una stima precedente richiede più tempo, ma è più sicura che sceglierne una troppo recente.

<br/>

## Come creare una copia di sicurezza

**Da fare:**

- Scrivila a mano su carta o incidila su metallo.
- Conserva copie in **2 luoghi sicuri e separati**, così un incendio, un'alluvione o un trasloco non potrà distruggerle entrambe.
- Controlla ogni parola quando il portafoglio ti chiede di confermarla.
- Se vuoi verificare la copia di sicurezza, ripristinala su un dispositivo di cui ti fidi già e solo quando il portafoglio contiene una piccola somma.

**Da non fare:**

- Non fotografarla né acquisire uno screenshot.
- Non salvarla nelle note cloud, nelle email, nelle app di chat o in un documento sul computer.
- Non inserirla in nessun sito web, modulo o "validatore di portafogli".
- Non condividerla con nessuno. Il personale dell'assistenza, i moderatori e gli sviluppatori non te la chiederanno **mai**. Ogni richiesta della tua frase mnemonica è una truffa.
- Non dimenticare l'altezza del blocco di nascita. Il ripristino funziona lo stesso, ma può richiedere molto più tempo.

<br/>

## Quali portafogli schermati funzionano con i portafogli hardware

Non tutti i portafogli possono detenere ZEC schermate, e questo è particolarmente importante per i portafogli hardware. A dicembre 2026, l'elenco dei portafogli ZecHub [](/using-zcash/wallets) indica Trezor e SafePal, oltre ad app multi-coin come Trust Wallet, Exodus e Coinomi, che supportano solo ZEC trasparenti. Keystone supporta ZEC schermate se abbinato a un portafoglio schermato come Zodl, mentre Ledger le supporta tramite Ledger Wallet Desktop. Il supporto cambia, quindi controlla la voce **Pools** nell'elenco dei portafogli prima di scegliere e cerca **Ironwood**.

Per configurare un portafoglio hardware, vedi [Keystone con Zodl](/guides/keystone-zashi), [Ledger ZEC schermati](/guides/ledger-shielded-zec) e [la firma cold schermata](/zcash-tech/shielded-cold-signing).

<br/>

## Cosa non include una copia di sicurezza

- **Una chiave di visualizzazione non è una copia di sicurezza.** Può mostrare il tuo saldo e la cronologia, ma non può spendere i fondi. Vedi [le chiavi di visualizzazione](/zcash-tech/viewing-keys).
- **I portafogli più datati potrebbero richiedere una procedura di recupero speciale.** Questo vale per i file `wallet.dat` e per le vecchie configurazioni Sprout o Sapling. Vedi [il recupero dei fondi](/using-zcash/recovering-funds).

<br/>

## Se qualcosa va storto

- **Telefono perso o rotto:** installa un portafoglio su un nuovo dispositivo, ripristinalo usando la tua frase mnemonica e inserisci l'altezza del blocco di nascita. Se qualcuno potrebbe accedere al vecchio telefono, trasferisci i fondi in un portafoglio nuovo con una nuova frase mnemonica.
- **Qualcuno potrebbe aver visto o copiato la frase mnemonica:** considerala rubata. Crea subito un nuovo portafoglio con una nuova frase mnemonica e trasferiscici tutto.
- **Hai perso la frase mnemonica, ma hai ancora il telefono:** apri il portafoglio e annota di nuovo la frase mnemonica subito, finché puoi ancora farlo. Se l'app non te la mostra, crea un nuovo portafoglio, fanne una copia di sicurezza corretta e trasferiscici i fondi.
- **Hai perso entrambi:** nessuno può recuperare i fondi.

<br/>

## Metti in pratica

1. Scegli un portafoglio dall'[elenco dei portafogli](/using-zcash/wallets) che sia custodial in modo autonomo e supporti Ironwood.
2. Scrivi a mano la frase mnemonica e l'altezza del blocco di nascita, poi conserva 2 copie in luoghi separati.
3. Invia prima una piccola somma, poi trasferisci il resto delle tue ZEC dall'exchange al tuo indirizzo schermato.

<br/>

## Risorse

- [NPR: il mistero delle criptovalute: i portafogli di Quadriga sono vuoti e il destino di 137 milioni di dollari è incerto (marzo 2019)](https://www.npr.org/2019/03/06/700651500/crypto-mystery-quadrigas-wallets-are-empty-putting-fate-of-137-million-in-doubt)
- [CBC News: la morte del fondatore di QuadrigaCX e i fondi scomparsi (febbraio 2019)](https://www.cbc.ca/1.5002955)
- [Wikipedia: QuadrigaCX](https://en.wikipedia.org/wiki/QuadrigaCX)

<br/>

## Pagine correlate

- [Shielded Zcash, spiegata in modo semplice](/start-here/shielded-zcash-explained-simply)
- [Portafogli](/using-zcash/wallets)
- [Frasi mnemoniche](/zero-to-zero-knowledge/mnemonic-seed-phrases)
- [Recupero dei fondi](/using-zcash/recovering-funds)
- [Chiavi di visualizzazione](/zcash-tech/viewing-keys)
- [La firma cold schermata](/zcash-tech/shielded-cold-signing)
