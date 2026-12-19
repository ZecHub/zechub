<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Canopy

Canopy è entrato in funzione sulla mainnet di Zcash al blocco 1,046,400 (18 novembre 2020 UTC).

> **Resoconto storico.** Questa pagina descrive Canopy così com'era al momento dell'attivazione, il 18 novembre 2020. Gli aggiornamenti di rete successivi potrebbero aver modificato queste regole. Per conoscere lo stato attuale, consulta [Aggiornamenti di rete](/start-here/network-upgrades).

Canopy è il quinto aggiornamento di rete di Zcash, denominato anche Network Upgrade 4 (NU4). È stato distribuito da [ZIP 251](https://zips.z.cash/zip-0251) e si è attivato al blocco 1,046,400 della mainnet il 18 novembre 2020 (UTC), nello stesso momento del primo dimezzamento della ricompensa per blocco di Zcash. Canopy è stato principalmente un aggiornamento di governance e monetario. Ha concluso la ricompensa originale per i fondatori e avviato il nuovo Zcash Development Fund, che finanzia Electric Coin Company, Zcash Foundation e i beneficiari di grant indipendenti. La politica alla base di questo fondo è emersa da un lungo processo di governance della community nel 2019.

## In breve

| | |
|---|---|
| **Attivazione** | Blocco 1,046,400 della mainnet, 18 novembre 2020 (UTC) |
| **Denominato anche** | Network Upgrade 4 (NU4), quinto aggiornamento di rete di Zcash |
| **Distribuito da** | [ZIP 251](https://zips.z.cash/zip-0251) |
| **Modifica principale** | Ricompensa per i fondatori sostituita dal Development Fund |
| **Quota del fondo** | 20% di ogni ricompensa per blocco; i miner mantengono l'80% |
| **Ripartizione del fondo** | 35% Bootstrap (ECC), 25% Zcash Foundation, 40% Major Grants |
| **Pool Sprout** | Da questo blocco in poi non è più possibile aggiungervi nuovo valore. Dal NU7 (6 novembre 2026), ZEC che vi si trova è ancora non spendibile |

## Perché è importante

Zcash finanzia il proprio sviluppo tramite le ricompense per blocco, perché non ha un'azienda alle spalle. La ricompensa per i fondatori, che aveva finanziato i primi anni del progetto, era destinata a terminare al primo dimezzamento. Canopy l'ha sostituita: destinava una quota fissa di ogni ricompensa per blocco a un Development Fund e ne stabiliva i beneficiari. Questo modello è stato perfezionato dagli aggiornamenti successivi, fino a [NU6.1](/zcash-tech/nu6-1).

![Prima di Canopy, la ricompensa dei fondatori finanziava lo sviluppo ed era destinata a terminare al primo halving. Dopo Canopy, il Fondo per lo sviluppo riceve il 20 per cento di ogni ricompensa di blocco e prosegue fino al secondo halving nel 2024](/content-images/canopy-founders-to-devfund-010676e799.webp)

## Il fondo per lo sviluppo

Canopy ha concluso la ricompensa originale per i fondatori e l'ha sostituita con il Zcash Development Fund. La modifica è entrata in vigore allo stesso blocco del primo dimezzamento di Zcash, quando la ricompensa per blocco è scesa da 6.25 ZEC a 3.125 ZEC. I miner hanno quindi visto dimezzarsi la propria ricompensa nello stesso giorno in cui una nuova quota della ricompensa ridotta ha iniziato a essere destinata allo sviluppo.

Il fondo era previsto per quattro anni, dal primo dimezzamento del novembre 2020 fino al secondo dimezzamento del 2024. La politica concordata è stata descritta in [ZIP 1014](https://zips.z.cash/zip-1014). Il meccanismo di consenso che trasferisce effettivamente il denaro è il meccanismo dei flussi di finanziamento: [ZIP 207](https://zips.z.cash/zip-0207) ha introdotto il metodo generale per destinare parte del sussidio per blocco a beneficiari definiti, mentre [ZIP 214](https://zips.z.cash/zip-0214) ha stabilito le regole specifiche e gli indirizzi dei beneficiari del Development Fund.
## Come vengono ripartiti i fondi

Il Fondo per lo sviluppo riceve il 20 per cento di ogni ricompensa per blocco. I miner trattengono l’altro 80 per cento. Quel 20 per cento viene poi ripartito in tre parti, secondo ZIP 1014.

1. Il 35 per cento va al Bootstrap Progetto, l’organizzazione madre del Electric Coin Company.
2. Il 25 per cento va al Zcash Foundation.
3. Il 40 per cento va a Major Grants, che finanzia attività indipendenti ed è amministrato dal Zcash Foundation. In seguito, Major Grants è diventato Zcash Community Grants (ZCG).

Calcolate sulla ricompensa totale per blocco anziché sul solo fondo, le quote corrispondono al 7 per cento per il Electric Coin Company, al 5 per cento per il Zcash Foundation e all’8 per cento per Major Grants. I due modi di descriverle indicano gli stessi numeri.

![Il Fondo per lo sviluppo rappresenta il 20 per cento di ogni ricompensa per blocco, suddiviso tra Bootstrap e Electric Coin Company (35 per cento), Zcash Foundation (25 per cento) e Major Grants (40 per cento)](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## La modifica del pool Sprout

Canopy ha anche avviato la dismissione del più vecchio pool schermato. Sprout è stato il primo pool schermato di Zcash e Canopy ha iniziato a dismetterlo tramite [ZIP 211](https://zips.z.cash/zip-0211).

Dal momento in cui Canopy è stato attivato, non è più possibile aggiungere nuovo valore al pool Sprout. In termini tecnici, il campo vpub_old di ogni JoinSplit deve essere zero. I fondi già presenti in Sprout possono ancora essere prelevati, quindi nessuno ne rimane escluso, ma da questo momento il pool può solo ridursi. Questo è stato il primo passo verso la dismissione del pool legacy Sprout a favore di pool schermati più recenti. In seguito, NU7 ha reso non spendibile il ZEC ancora presente in Sprout; vedi [Sprout](/zcash-tech/sprout).

![Prima di Canopy, il valore poteva sia entrare che uscire dal pool Sprout. Dopo Canopy, non può entrare nuovo valore, ma i prelievi sono ancora consentiti.](/content-images/canopy-sprout-pool-f5166aa049.webp)

## Le aggiunte tecniche

Oltre alle modifiche ai finanziamenti, Canopy ha introdotto due modifiche tecniche minori, ZIP. [ZIP 212](https://zips.z.cash/zip-0212) ha modificato il modo in cui un destinatario ricava il segreto effimero Sapling, ricavandolo dal testo in chiaro della nota. [ZIP 215](https://zips.z.cash/zip-0215) ha definito regole esplicite per la convalida delle firme Ed25519, in modo che ogni nodo concordi esattamente su quali firme siano valide.

## Spiegazione principale

Zcash finanzia il proprio sviluppo con le ricompense per blocco, perché nessuna società lo sostiene. La ricompensa dei fondatori copriva i primi anni e la sua scadenza era prevista in corrispondenza del primo halving, perciò prima di quella scadenza doveva essere predisposto un meccanismo sostitutivo. Canopy è stato quel meccanismo: ZIP 207 ha introdotto il meccanismo generale dei flussi di finanziamento, che destina una parte del sussidio del blocco a indirizzi di destinatari definiti, e ZIP 214 ha stabilito le regole specifiche e gli indirizzi del Fondo per lo sviluppo. Calcolate sulla ricompensa totale anziché sul solo fondo, le quote sono 7% ECC, 5% Zcash Foundation e 8% per Major Grants: gli stessi numeri descritti in due modi.

Canopy ha anche avviato la dismissione di Sprout, il più vecchio pool schermato di Zcash: dall’attivazione, il campo vpub_old di ogni JoinSplit deve essere zero, quindi il valore può uscire da Sprout ma non può più rientrarvi.
## Analogia visiva

Canopy è il momento in cui termina la fase in cui il fondatore di una startup si paga uno stipendio e subentra una costituzione: da quel blocco in poi, 20 centesimi di ogni dollaro coniato dalla rete sono destinati alla manutenzione e ripartiti in proporzione 35/25/40 tra tre dipartimenti. Allo stesso tempo, il vecchio magazzino (Sprout) viene sigillato per i nuovi depositi: chiunque può ancora ritirare i propri beni, ma non è possibile depositarne di nuovi.

## Approfondimento

Il flusso di finanziamento è imposto dal consenso, non dalla fiducia: i nodi rifiutano i blocchi la cui coinbase non paga ai destinatari definiti le quote stabilite. Canopy è stato deliberatamente attivato al blocco dell'halving, perciò i miner hanno visto la ricompensa dimezzarsi nello stesso momento in cui una nuova quota di quella ricompensa ridotta ha iniziato a fluire verso lo sviluppo. ZIP 212 ha modificato il modo in cui viene derivato il segreto effimero di Sapling (dal testo in chiaro della nota), e ZIP 215 ha definito regole esplicite di accettazione Ed25519 affinché ogni nodo convalidi le firme in modo identico: modifiche minori che hanno eliminato intere classi di ambiguità nel consenso.

## Errori comuni

- **Pensare che Canopy sia l'halving stesso.** Hanno condiviso un unico blocco di attivazione, ma sono modifiche separate: ZIP 251 (Canopy) e il programma di emissione.
- **Interpretare il 20% come una quota sottratta alla nuova quota dei miner.** I miner hanno mantenuto l'80%; il fondo riceve il 20% della ricompensa del blocco.
- **Supporre che i fondi di Sprout siano stati congelati o distrutti.** I prelievi restano possibili: sono stati interrotti solo i nuovi depositi.
- **Considerare «35/25/40 del fondo» e «7/5/8 della ricompensa» come ripartizioni diverse.** Sono gli stessi numeri calcolati su basi diverse.
- **Definire Canopy un aggiornamento crittografico.** Riguardava principalmente la governance e la politica monetaria; gli ZIP tecnici erano modifiche minori.


## Glossario

| Termine | Significato in parole semplici |
|---|---|
| Ricompensa dei fondatori | Il modello di finanziamento originale che ha pagato lo sviluppo iniziale di Zcash, con termine previsto al primo halving |
| Fondo per lo sviluppo | La quota del 20 percento di ogni ricompensa di blocco che Canopy ha destinato allo sviluppo, fino al secondo halving |
| Ricompensa del blocco (sussidio) | I nuovi ZEC creati e distribuiti a ogni blocco minato |
| Halving | Evento programmato in cui la ricompensa del blocco viene dimezzata |
| Flusso di finanziamento | Il meccanismo di consenso (ZIP 207) che indirizza parte del sussidio del blocco agli indirizzi dei destinatari definiti |
| Pool Sprout | Il pool schermato originale di Zcash, nel quale Canopy ha smesso di accettare nuovo valore |
## Domande frequenti

<FaqItem q="Does Canopy change my ZEC or my privacy?">

No. Canopy riguarda le modalità di finanziamento dello sviluppo, oltre ad alcune regole tecniche. I tuoi saldi e le tue transazioni schermate non ne risentono.

</FaqItem>

<FaqItem q="Did Canopy cut the block reward?">

Canopy si è attivato nello stesso blocco del primo halving di Zcash, che ha ridotto la ricompensa da 6.25 ZEC a 3.125 ZEC. L’halving fa parte della politica monetaria di Zcash. Il compito di Canopy era decidere come usare una parte di quella ricompensa ridotta.

</FaqItem>

<FaqItem q="What is the Development Fund for?">

Finanzia chi costruisce Zcash. Il denaro va a Electric Coin Company (tramite Bootstrap Progetto), a Zcash Foundation e ai Major Grants, che sostengono il lavoro indipendente.

</FaqItem>

<FaqItem q="Can I still use funds in the Sprout pool?">

Non più. Dopo Canopy potevi ancora prelevare i fondi già presenti in Sprout, ma non aggiungere nuovo valore. NU7 si è attivato il 6 novembre 2026 e rifiuta le transazioni di versione 4, l’unico formato in grado di spendere Sprout, quindi ZEC che resta nel pool non è più spendibile. Vedi [Sprout](/zcash-tech/sprout).

</FaqItem>

<FaqItem q="Is the Development Fund permanent?">

No. Era previsto che durasse quattro anni, dal primo halving del novembre 2020 al secondo halving del 2024, dando alla community il tempo di vedere come funzionava prima di riesaminarlo.

</FaqItem>

<FaqItem q="How does Canopy relate to NU6 and NU6.1?">

Canopy ha istituito la ripartizione dei fondi in tre parti e i meccanismi dei flussi di finanziamento. Gli aggiornamenti successivi, tra cui NU6 e NU6.1, hanno riesaminato e rimodellato il Development Fund costruito su queste basi.

</FaqItem>

## Verifica la comprensione

**Canopy si è attivato esattamente nello stesso blocco del primo halving di Zcash. Perché è stata scelta questa tempistica e cosa sarebbe successo ai finanziamenti per lo sviluppo senza Canopy?**

La ricompensa originale dei fondatori era destinata a terminare al primo halving. Senza Canopy, tutta la ricompensa per blocco ridotta dopo l’halving sarebbe andata ai miner, lasciando lo sviluppo senza finanziamenti a livello di protocollo. Canopy ha sostituito la ricompensa dei fondatori con il Development Fund proprio in quel blocco, garantendo così la continuità dei finanziamenti.

## Risorse

- [ZIP 251: Distribuzione dell’aggiornamento della rete Canopy](https://zips.z.cash/zip-0251)
- [ZIP 1014: Istituzione di un fondo di sviluppo per ECC, ZF e sovvenzioni di ampia entità](https://zips.z.cash/zip-1014)
- [ZIP 207: Flussi di finanziamento](https://zips.z.cash/zip-0207)
- [ZIP 214: Regole di consenso per un fondo per lo sviluppo di Zcash](https://zips.z.cash/zip-0214)
- [ZIP 211: Disabilitazione dell’aggiunta di nuovo valore al pool di valore della chain Sprout](https://zips.z.cash/zip-0211)
- [Aggiornamento della rete Canopy](https://z.cash/upgrade/canopy/)

## Vedi anche

- [Aggiornamenti della rete Zcash](/start-here/network-upgrades)
- [Fondo per lo sviluppo](/start-here/development-fund)
- [Politica monetaria di Zcash](/start-here/zcash-monetary-policy)
- [Pool schermati](/using-zcash/shielded-pools)
- [NU6.1](/zcash-tech/nu6-1)
- [Governance di Zcash](/zcash-community/zcash-governance)

## Pagine correlate

- [Sprout](./Sprout.md) — il pool Canopy è stato chiuso ai nuovi depositi
- [Heartwood](./Heartwood.md) — l’aggiornamento precedente della serie
- [NU5](./NU5.md) — l’aggiornamento successivo, che ha lanciato Orchard
- [NU6.1](./NU6_1.md) — la revisione più recente dei finanziamenti per lo sviluppo

---

Serie: [Indice degli aggiornamenti di rete](/start-here/network-upgrades) · Precedente: [Heartwood](/zcash-tech/heartwood) · Successivo: [NU5](/zcash-tech/nu5)