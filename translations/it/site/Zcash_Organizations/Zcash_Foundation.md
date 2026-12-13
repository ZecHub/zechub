# Zcash Foundation

La **Zcash Foundation (ZF)** è un'organizzazione non profit statunitense 501(c)(3) che sviluppa e sostiene software open source che tutela la privacy e infrastrutture per la comunità. Mantiene **Zebra**, un nodo di consenso indipendente Zcash, e **FROST**, una libreria di firme a soglia, e gestisce il Panel consultivo della comunità Zcash (ZCAP) e iniziative comunitarie come Zcon. Inoltre opera anche al di fuori di Zcash, per esempio sviluppando strumenti per la privacy destinati agli aiuti umanitari.

<OrgLinks items='[{"label": "Website", "href": "https://zfnd.org/"}, {"label": "Zebra", "href": "https://zebra.zfnd.org/"}, {"label": "FROST", "href": "https://frost.zfnd.org/"}, {"label": "Transparency reports", "href": "https://zfnd.org/category/transparency-reports/"}, {"label": "Donate", "href": "https://zfnd.org/#donate"}]' />

## In breve

| | |
|---|---|
| **Tipo** | Organizzazione non profit statunitense 501(c)(3) con un Consiglio di amministrazione |
| **Leadership** | David Campbell, nominato Direttore esecutivo il 20 ottobre 2026. Alex Bornstein, che ha guidato la Fondazione da marzo 2025, resterà in un ruolo di transizione fino alla fine di gennaio 2027 |
| **Software** | Zebra (nodo), FROST (firme a soglia), Zaino e Zallet nello stack Z3 |
| **Comunità** | Sondaggi ZCAP, Zcon, Zcomm, Zcash Dev Summit, chiamate della comunità |
| **Altre attività** | Iniziativa Shielded Aid, che porta strumenti per la privacy nel campo degli aiuti umanitari |
| **Finanziamenti** | Donazioni. Non riceve fondi dal Fondo per lo sviluppo da novembre 2024 |

## Leadership

Il 20 ottobre 2026 il Consiglio di amministrazione ha nominato **David Campbell** Direttore esecutivo. Ha circa tre decenni di esperienza nella creazione e nella messa in sicurezza di sistemi: ha fondato l'azienda di sicurezza Electric Alchemy, è stato CEO fondatore di JumpCloud e Direttore della sicurezza di SendGrid fino alla sua IPO. Fa parte dell'ecosistema Zcash dal 2018: prima come consulente dell'azienda poi diventata ECC, quindi come Direttore operativo per quattro anni e, negli ultimi due anni, come consulente tecnico della Fondazione. Ha dichiarato che le sue priorità iniziali sono mantenere Zebra e l'infrastruttura della Fondazione veloci, sicure e affidabili mentre un numero crescente di team condivide la responsabilità di Zcash, e rendere la privacy accessibile alle persone comuni.

Succede ad **Alex Bornstein**, entrato nel 2021 come Direttore operativo e diventato Direttore esecutivo a marzo 2025. Bornstein ha annunciato che si sarebbe dimesso e resterà fino alla fine di gennaio 2027 per contribuire al passaggio di consegne.

Il Consiglio di amministrazione è presieduto da Andrew Miller e i suoi membri sono volontari non retribuiti. Consulta la [pagina del team](https://zfnd.org/#our-team) della Fondazione per l'elenco del personale.
## Cosa fa

- **Zebra.** La Fondazione mantiene Zebra, scritto in Rust. zcashd ha raggiunto la fine del ciclo di vita a luglio 2026 e Zebra è il nodo della Fondazione. Zakura, un nodo basato su Zebra guidato da altri team, è trattato in una pagina dedicata. Quando a giugno 2026 è stato scoperto un bug di correttezza in un circuito di dimostrazione Orchard, la Fondazione ha distribuito release di emergenza Zebra che hanno sospeso le azioni Orchard e poi attivato NU6.2, e ha implementato [Ironwood](/zcash-tech/ironwood), l’aggiornamento successivo, in Zebra. Vedi [Nodo Zakura](/zcash-tech/zakura-node). Vedi [Zebra](/zcash-tech/zebra-full-node) e [Nodi completi](/zcash-tech/full-nodes).
- **Lo stack Z3.** Zebra, Zaino (un indicizzatore e server per light client) e Zallet (un wallet a riga di comando) sono pensati per sostituire il legacy zcashd. Per l’indicizzatore, vedi [Zaino](/zcash-tech/zaino).
- **FROST.** Uno schema di firma a soglia che consente a un gruppo di firmare senza che una singola persona detenga l’intera chiave. FROST v3 è stato pubblicato nel 2026. Gli obiettivi includono finalizzare [ZIP 312](https://zips.z.cash/zip-0312), integrare FROST in zcash-devtool e realizzare un protocollo di generazione distribuita delle chiavi. Vedi [FROST](/zcash-tech/frost).
- **Iniziativa Shielded Aid.** Progetti pilota testati sul campo e supporto tecnico per aiutare le organizzazioni umanitarie a usare strumenti basati sulla privacy fin dalla progettazione, oltre al lavoro su una soluzione di identità a conoscenza zero.
- **ZCAP.** Il Zcash Comitato consultivo della comunità è il meccanismo di consultazione della Fondazione. Viene usato per eleggere il comitato di [Sovvenzioni della comunità Zcash](/zcash-organizations/zcash-community-grants). Nel 2025 le votazioni di ZCAP sono passate da Helios a Secure Internet Voting e la prima elezione con il nuovo sistema ha registrato un’affluenza record. Alle elezioni di giugno 2026 per il comitato si sono candidati 14 persone; le due elette hanno assunto l’incarico il 1 luglio.
- **Risorse della comunità.** Nel 2026 la Fondazione ha assunto la gestione dell’organizzazione Zcash GitHub, del dominio z.cash e dell’account X @Zcash. ZecHub gestisce l’account quotidianamente nell’ambito di un finanziamento pluriennale.
- **Marchio.** La Fondazione fa rispettare il [Politica sui marchi di Zcash](https://zfnd.org/new-zcash-trademark-policy/), ricevuto con la donazione del marchio da parte di ECC, per aiutare le persone a distinguere le fonti, le app e i servizi ufficiali da quelli fraudolenti.

## Eventi

La Fondazione organizza Zcon e sostiene gli eventi della comunità. Per il 2026 ha annunciato:

| Evento | Quando e dove |
|---|---|
| Zcomm | 24 marzo 2026, online, per chi costruisce la comunità |
| Zcash Summit degli sviluppatori | 8 maggio 2026, Roma |
| Zcon7 | 27-29 ottobre 2026, Cancún, Messico, nella settimana del decimo anniversario di Zcash. I biglietti erano gratuiti |

Il Summit degli sviluppatori Zcash è iniziato a Sofia nel 2025 e la sua seconda edizione si è tenuta a Roma nel maggio 2026. Zcon VI si è svolto online nel 2025.
## Arborist Calls

La Foundation ospita i Zcash **Arborist Calls**, riunioni ricorrenti sullo sviluppo del protocollo dedicate alla pianificazione degli aggiornamenti di rete, al lavoro di implementazione dei nodi, alle dipendenze di wallet e infrastruttura e alla ricerca sul protocollo. Chiunque può partecipare. Le chiamate si alternano in fasce orarie diverse, così che i contributori di regioni diverse possano unirsi.

- Il [Pagina delle chiamate Arborist](https://zfnd.org/arborist-calls/) della Foundation contiene il calendario e i link alle riunioni, che possono cambiare.
- Gli ordini del giorno e i verbali si trovano nel repository [appunti sull’arboreto](https://github.com/ZcashCommunityGrants/arboretum-notes), mentre le registrazioni sono in [Playlist delle chiamate degli Arborist di Zcash](https://www.youtube.com/playlist?list=PL40dyJ0UYTLJqD_3PE9qiJTxse-iHnn1G).
- Questo wiki contiene un [Archivio delle chiamate di Arborist](/arborist-calls) consultabile e una spiegazione di [Pagina delle chiamate Arborist](/zcash-community/arborist-calls).

## Finanziamenti e trasparenza

Fino a novembre 2024 la Foundation ha ricevuto una parte del Development Fund nell'ambito di [ZIP 1014](https://zips.z.cash/zip-1014). Ora fa affidamento sulle donazioni e l'uso dei fondi è documentato nel [Rapporti sulla trasparenza](https://zfnd.org/category/transparency-reports/) trimestrale. La revisione del 2025 segnala che ha pubblicato rapporti per ogni trimestre dal Q4 2024 al Q3 2025 e che ha una valutazione a 4 stelle da Charity Navigator. Consulta i rapporti per informazioni sui saldi e sulle spese, poiché cambiano ogni trimestre.

## Attività di sicurezza

Nel 2025 la Foundation ha commissionato una revisione Least Authority delle modifiche Zebra NU6.1 e una revisione esterna degli strumenti client e server di FROST. Il rapporto del Q1 2026 ha dichiarato che Zebra 4.3.0 ha corretto due vulnerabilità critiche: un bug di denial of service da remoto e un errore di consenso che avrebbe potuto causare una divisione della chain. Il rapporto del Q2 afferma che sono state rilasciate sette release di Zebra, incluse correzioni di sicurezza per 13 problemi segnalati tramite divulgazione responsabile, e che i binari delle release sono riproducibili e firmati. Se usi Zebra, leggi sempre il [note di rilascio](https://github.com/ZcashFoundation/zebra/releases).

## Pagine correlate

- [Sovvenzioni della comunità Zcash](/zcash-organizations/zcash-community-grants): il comitato eletto dal ZCAP della Foundation
- [ZODL](/zcash-organizations/zodl) e [Shielded Labs](/zcash-organizations/shielded-labs): organizzazioni con cui collabora la Foundation
- [Chiamate Arborist](/zcash-community/arborist-calls): le chiamate ricorrenti della Foundation sul protocollo
- [Club AV ZK](/zcash-organizations/zkav): il gruppo media della community nato come A/V Club della Foundation
- [Ironwood](/zcash-tech/ironwood): l'aggiornamento implementato dalla Foundation in Zebra

## Fonti

- [Zcash Foundation: riepilogo del 2025](https://forum.zcashcommunity.com/t/zcash-foundation-2025-year-in-review/54401), Zcash Community Forum, gennaio 2026
- [Fondazione Zcash 2026: gestione responsabile e innovazione](https://forum.zcashcommunity.com/t/zcash-foundation-2026-stewardship-and-innovation/54477), Zcash Community Forum, gennaio 2026
- [La Zcash Foundation nomina David Campbell direttore esecutivo](https://zfnd.org/zcash-foundation-names-david-campbell-executive-director/), Zcash Foundation, 20 ottobre 2026
- [Dimettersi dalla Zcash Foundation](https://forum.zcashcommunity.com/t/stepping-down-from-the-zcash-foundation/58381), Alex Bornstein, Zcash Community Forum
- [Rapporto del secondo trimestre 2026 della Zcash Foundation](https://zfnd.org/wp-content/uploads/2026/08/Zcash-Foundation-Q2-2026-Report.pdf)
- [La Zcash Foundation annuncia nuove nomine ai vertici](https://zfnd.org/zcash-foundation-announces-new-leadership-appointments/), novembre 2025
- [La Zcash Foundation corregge 2 vulnerabilità critiche di Zebra e segnala 817.000 $ di spese nel primo trimestre](https://news.bitcoin.com/zcash-foundation-patches-2-critical-zebra-flaws-reports-817k-in-q1-spending/), Bitcoin.com
- [Fondazione Zcash](https://zfnd.org/)