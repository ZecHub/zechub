# Zcash Panoramica su finanziamenti e governance

Il modello di finanziamento on-chain di Zcash, il funzionamento delle ricompense per blocco e i ruoli delle principali organizzazioni

## 1. Come funzionano le ricompense per blocco di Zcash

Zcash è una criptovaluta Proof-of-Work. Ogni blocco minato distribuisce il **sussidio del blocco** (i nuovi ZEC creati) più le commissioni di transazione secondo un insieme di regole fissate dal protocollo tramite gli aggiornamenti di rete.

### Modello attuale (dal NU8, 17 dicembre 2026, blocco 3,685,000)

I nuovi ZEC di ogni blocco sono ripartiti così:

| Destinatario | Quota | Cosa finanzia |
|--|--|--|
| Miner | 80% | Ricompensa diretta del blocco per i miner |
| Cassetta di sicurezza del fondo futuro per lo sviluppo e la difesa legale | 8% | Si accumula per lo sviluppo futuro e la difesa legale. Non è ancora stato definito un meccanismo di erogazione ([ZIP 1018](https://zips.z.cash/zip-1018)). |
| Fondo controllato dai titolari | 12% | Finanziamenti all'ecosistema secondo le regole di ZIP 1016. Continua fino al terzo halving. |

**Prima di NU6 (dal 2020 a novembre 2024):** il 20% di ogni sussidio del blocco andava alle organizzazioni di sviluppo.

- 7% → Electric Coin Company (ECC) / progetto Bootstrap
- 5% → Zcash Foundation (ZF)
- 8% → finanziamenti principali (ora Zcash Community Grants)

### Come si è evoluto il modello di finanziamento

- **NU6 (novembre 2024, [ZIP 1015](https://zips.z.cash/zip-1015)):** ha chiuso il fondo originale e creato il flusso dell'8% ZCG e quello differito del 12% destinato alla cassetta di sicurezza.
- **NU6.1 (novembre 2025, [ZIP 1016](https://zips.z.cash/zip-1016)):** ha trasformato il flusso del 12% nel fondo controllato dai titolari, inizialmente finanziato con il contenuto della cassetta di sicurezza.
- **NU7 (novembre 2026, [ZIP 214](https://zips.z.cash/zip-0214) rev 3):** ha spostato entrambe le altezze finali al blocco 6,132,390 per tenere conto dei blocchi da 25 secondi e aggiornato l'elenco degli indirizzi ZCG ([ZIP 2008](https://zips.z.cash/zip-2008)).
- **NU8 (17 dicembre 2026, blocco 3,685,000, [ZIP 1018](https://zips.z.cash/zip-1018)):** ha concluso il flusso dell'8% ZCG. Da quell'altezza fino al terzo halving, lo stesso 8% si accumula nella cassetta di sicurezza del fondo futuro per lo sviluppo e la difesa legale. Dispone inoltre il trasferimento una tantum di 50,000 ZEC da ZCG al meccanismo di sostenibilità della rete.

Il fondo controllato dai titolari continua a ricevere il 12% secondo ZIP 1016 fino al blocco 6,132,390. Non è ancora specificato come verrà erogato il nuovo fondo custodito nella cassetta di sicurezza; consulta [zips.z.cash](https://zips.z.cash) per lo stato attuale di ZIP 1018.

## 2. Le organizzazioni principali e le loro fonti di finanziamento

**Electric Coin Company (ECC) / progetto Bootstrap**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Creatori originali di Zcash (2016).  
- Storicamente hanno ricevuto circa il 7% del fondo per lo sviluppo fino a novembre 2024.  
- A gennaio 2026 il team principale si è dimesso e ha fondato ZODL. ECC/Bootstrap non riceve più finanziamenti dal protocollo e non impiega più il team principale di sviluppo.  
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Zcash Open Development Lab (ZODL)**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- Fondata a gennaio 2026 dal precedente team di ingegneria e prodotto di ECC.  
- Ha raccolto oltre 25 milioni di dollari da investitori, tra cui a16z Crypto e Coinbase Ventures.  
- Continua lo sviluppo del protocollo principale e mantiene il portafoglio Zodl (in precedenza Zashi). Non riceve finanziamenti diretti dal protocollo on-chain.  
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation (ZF)**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- Organizzazione non profit indipendente 501(c)(3). Mantiene Zebra e gestisce ZCAP.  
- Storicamente ha ricevuto il 5% del fondo per lo sviluppo. Dopo NU6 non riceve più finanziamenti diretti dal protocollo.  
- Agisce come organizzazione detentrice delle chiavi secondo ZIP 1016.  
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants (ZCG)**  
- Comitato eletto dalla community che finanzia team e progetti indipendenti.  
- Ha ricevuto il flusso dell'8% del sussidio per blocco fino a NU8 (17 dicembre 2026). Da NU8, quel flusso termina; lo stesso 8% si accumula nella cassetta di sicurezza del fondo futuro per lo sviluppo e la difesa legale secondo ZIP 1018.  
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

**Financial Privacy Foundation (FPF)**  
- Organizzazione non profit delle Isole Cayman che amministrava il flusso dell'8% ZCG.  
- Dopo NU8 non riceve più quella quota del protocollo.  
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**  
- Organizzazione indipendente in Svizzera, finanziata da donazioni. Non ha mai ricevuto finanziamenti dal fondo per lo sviluppo o dalle ricompense per blocco.  
- Agisce come organizzazione detentrice delle chiavi secondo ZIP 1016.  
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- Gruppo indipendente di ingegneria guidato da Dev Ojha.  
- Si concentra sulla governance privata dei titolari (Shielded Vote), sul software full node (Zakura, co-guidato con il progetto Tachyon), sul PIR e sulla scalabilità del protocollo.  
- Contributore principale all'architettura di Ironwood e alla verifica formale. Non riceve finanziamenti diretti dal fondo per lo sviluppo.  
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

**progetto Tachyon**  
![Project Tachyon](/content-images/project-tachyon.webp)  
- Iniziativa di scalabilità e crittografia guidata da Sean Bowe.  
- Propone la sincronizzazione cieca (Oblivious Synchronization) e un protocollo schermato riprogettato per offrire un throughput elevato e un percorso verso la privacy post-quantistica. Co-guida Zakura con Valar Group.  
- Non è una funzionalità rilasciata e non fa parte di NU7. Non riceve finanziamenti diretti dal fondo per lo sviluppo.  
-> [progetto Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. Governance: come vengono prese le decisioni

La governance di Zcash combina "regole del protocollo on-chain" e "consenso sociale off-chain":

1. **Processo ZIP (proposte di miglioramento Zcash)**  
   - Chiunque può inviare una ZIP.  
   - Dibattito pubblico sui forum, su Discord e su GitHub.  
   - Gli attuali editor di ZIP sono Jack Grigg, Daira-Emma Hopwood e Kris Nuttycombe (a titolo individuale); Arya e Marek (Zcash Foundation); Mark Henderson e Sam H. Smith (Shielded Labs); Sean Bowe e Tal Derei (progetto Tachyon); e Dev Ojha (Valar Group).  
   - L'approvazione di ZIP non pianifica automaticamente l'inclusione nel prossimo aggiornamento di rete. Le ZIP di consenso richiedono un piano di attivazione e un'implementazione; le loro regole si attivano all'altezza specificata per l'aggiornamento di rete.

2. **Accordo sul marchio (2019-2024)**  
   - ECC ha donato il marchio Zcash alla ZF nel 2019.  
   - In origine, l'accordo richiedeva il consenso reciproco di ECC e della ZF per qualsiasi aggiornamento di rete che creasse un nuovo protocollo di consenso.  
   - Ad aprile 2024, ECC ha annunciato l'intenzione di recedere; la notifica formale di cessazione è stata emessa ad agosto 2024.  
   - Dal 2025, la ZF è l'unica custode del marchio Zcash e ha adottato una nuova policy permissiva sul marchio, che riflette il carattere decentralizzato dell'ecosistema. Il marchio non funziona più come meccanismo di veto sulla governance.

3. **Zcash Community Advisory Panel (ZCAP)**  
   - Gruppo di volontari esperti dell'ecosistema.  
   - Usato per sondaggi non vincolanti della community sulle decisioni importanti.

4. **Ratifica on-chain**  
   - Gli aggiornamenti di rete si attivano a un'altezza del blocco prestabilita. I nodi che eseguono software compatibile applicano le nuove regole di consenso a partire da quell'altezza. I nodi che non si aggiornano possono continuare a seguire un ramo di consenso precedente all'aggiornamento, causando potenzialmente una divisione della chain.

### Il fondo controllato dai titolari e la nuova cassetta di sicurezza

- Il 12% dei nuovi ZEC di ogni blocco continua ad andare al fondo controllato dai titolari secondo [ZIP 1016](https://zips.z.cash/zip-1016). È stato inizialmente finanziato con la precedente cassetta di sicurezza differita e resta attivo fino al terzo halving (blocco 6,132,390).
- Da NU8 (blocco 3,685,000), il precedente flusso dell'8% ZCG si accumula nella cassetta di sicurezza del fondo futuro per lo sviluppo e la difesa legale ([ZIP 1018](https://zips.z.cash/zip-1018)). Non è ancora stato definito un meccanismo di erogazione per questa cassetta.
- Il testo di ZIP su zips.z.cash fa fede per le regole attuali.

### Tabella di riferimento rapido: evoluzione dei finanziamenti

| Periodo | Miner | ECC/Bootstrap | ZF | ZCG / cassetta di sicurezza | Fondo dei titolari | Note |
|--|--|--|--|--|--|--|
| 2020 – nov 2024 | 80% | 7% | 5% | 8% (finanziamenti principali) | - | Fondo originale per lo sviluppo (ZIP 1014) |
| nov 2024 – nov 2025 | 80% | 0% | 0% | 8% (ZCG) | 12% (cassetta di sicurezza differita) | NU6, ZIP 1015 |
| nov 2025 – 17 dic 2026 | 80% | 0% | 0% | 8% (ZCG) | 12% (fondo controllato dai titolari) | NU6.1, ZIP 1016. L'altezza finale è stata spostata al blocco 6,132,390 da NU7. |
| 17 dic 2026 – terzo halving | 80% | 0% | 0% | 8% (cassetta di sicurezza del fondo futuro per lo sviluppo e la difesa legale) | 12% (fondo controllato dai titolari) | NU8, ZIP 1018. Il flusso ZCG termina; l'8% confluisce nella nuova cassetta di sicurezza. |

## 5. Risorse correlate

- Spiegazione ufficiale dei finanziamenti -> [Zcash modello di finanziamento NU6.1](https://z.cash/upgrade/nu6-1/)
- ZIP 1015 (modifica dei finanziamenti NU6) -> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016 (modello dei titolari, attivo da NU6.1) -> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018 (modifica dei finanziamenti NU8) -> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Proposte di miglioramento Zcash -> [zips.z.cash](https://zips.z.cash)
- Portale Zcash Community Grants -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. Dashboard della cassetta di sicurezza

La dashboard ZecHub mostra qui [ZEC attualmente presenti nella cassetta di sicurezza e nel fondo dei titolari ](https://zechub.wiki/dashboard?tab=lockbox).
