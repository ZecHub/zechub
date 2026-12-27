<a href="https://github.com/Zechub/zechub/edit/main/site/Zcash_Community/Zcash_Ecosystem_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sicurezza dell'ecosistema di Zcash

## Responsabile della sicurezza dell'ecosistema

Il ruolo di Responsabile della Sicurezza dell'Ecosistema di Zcash è stato istituito tramite un finanziamento ZCG per fornire ingegneria della sicurezza dedicata all'intero ecosistema di Zcash — in particolare ai beneficiari ZCG — al di fuori di ECC e ZF.

- **2022–2023:** [earthrise](https://forum.zcashcommunity.com/t/zcash-ecosystem-security-lead/42090) ha ricoperto il ruolo di primo Responsabile della Sicurezza dell'Ecosistema. Scopri di più su [zecsec.com](https://zecsec.com).
- **2024–2025:** ZCG ha selezionato [Least Authority](https://leastauthority.com) per continuare il ruolo tramite una nuova [RFP](https://forum.zcashcommunity.com/t/rfp-zcash-ecosystem-security-lead-2023/45723). Gli aggiornamenti sono disponibili [qui](https://forum.zcashcommunity.com/t/grant-update-zcash-ecosystem-security-lead/47541).
- **2026:** Shielded Labs [ha ingaggiato Taylor Hornby](https://forum.zcashcommunity.com/t/shielded-labs-engages-taylor-hornby-as-security-consultant/55421) come consulente di sicurezza per potenziare le capacità di sicurezza di Zcash.

## Iniziativa di divulgazione delle vulnerabilità e sicurezza ZCG

L'[ZCG Iniziativa per la divulgazione delle vulnerabilità e la sicurezza](https://forum.zcashcommunity.com/t/zcg-security-vulnerability-disclosure-initiative/55545) si è conclusa il 26 maggio 2026, insieme al programma di ricompense per le vulnerabilità. Le segnalazioni inviate prima della chiusura restano soggette ai termini originali. La procedura di divulgazione responsabile resta aperta alle segnalazioni di vulnerabilità inviate in buona fede tramite gli appositi canali privati. Per maggiori dettagli, consulta l'annuncio di chiusura di [ZCG](https://forum.zcashcommunity.com/t/closing-the-zcg-vulnerability-bounty-program/55855).

## Aggiornamenti di sicurezza recenti (2026)

- **Zebra 4.4.1 (Maggio 2026):** Rilasciata una [correzione di sicurezza critica](https://forum.zcashcommunity.com/t/zebra-4-4-1-critical-security-fix/55588). Tutti gli operatori di nodo sono incoraggiati ad aggiornare immediatamente.
- **Zebra 4.3.1 (Aprile 2026):** Rilasciate [correzioni di sicurezza critiche, mining dockerizzato e rafforzamento CI](https://forum.zcashcommunity.com/t/zebra-4-3-1-critical-security-fixes-dockerized-mining-and-ci-hardening/55389).
- **Vulnerabilità Multiple Risolte (Aprile 2026):** [Diverse vulnerabilità di Zcash sono state corrette con successo](https://forum.zcashcommunity.com/t/several-zcash-vulnerabilities-successfully-remediated/55388) senza compromettere fondi o privacy degli utenti.
- **Avviso zcashd (Aprile 2026):** [Avviso per ridurre la superficie d'attacco di zcashd](https://forum.zcashcommunity.com/t/advisory-reduce-your-zcashd-attack-surface-by-shielding-it-behind-zebra/55390) instradando il traffico attraverso Zebra.

## Divulgazione responsabile

Electric Coin Company e Zcash Foundation si conformano entrambe a questo [standard](https://github.com/RD-Crypto-Spec/Responsible-Disclosure/tree/d47a5a3dafa5942c8849a93441745fdd186731e6) di Divulgazione Responsabile con la seguente deviazione:

> "Zcash è una tecnologia che garantisce una forte privacy. Le note sono crittografate verso la loro destinazione, e la base monetaria è mantenuta tramite prove a conoscenza zero, intese per essere creabili solo dal vero detentore di Zcash. Se questo fallisce e si verifica un bug di contraffazione, tale bug potrebbe essere sfruttato senza che gli analisti della blockchain possano identificare l'autore o quali dati nella blockchain siano stati utilizzati per sfruttare il bug. I rollback prima di quel punto, come quelli eseguiti in altri progetti in casi simili, sono quindi impossibili. Lo standard prevede che i segnalatori di vulnerabilità includano tutti i dettagli di un problema per poterlo riprodurre. Ciò è necessario, ad esempio, nel caso di un ricercatore esterno che dimostri e provi che esiste realmente un problema di sicurezza, e che tale problema ha realmente l'impatto dichiarato, consentendo al team di sviluppo di assegnare priorità e risolvere il problema in modo accurato. Nel caso di un bug di contraffazione, tuttavia, come per CVE-2019-7167, potremmo decidere di non includere tali dettagli nei nostri rapporti con i partner prima del rilascio coordinato, purché siamo certi che siano vulnerabili."

## Risorse di sicurezza

- [Zcash Avvisi di Sicurezza](https://github.com/zcash/zcash/security/advisories)
- [Zebra Avvisi di Sicurezza](https://github.com/ZcashFoundation/zebra/security/advisories)
- [Segnala una Vulnerabilità in zcash/zcash](https://github.com/zcash/zcash/security/policy)
- [Segnala una Vulnerabilità a ZF](https://github.com/ZcashFoundation/zebra/security/policy)
