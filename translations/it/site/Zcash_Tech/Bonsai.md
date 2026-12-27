<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifica la pagina"/>
</a>

# Bonsai, spiegato in modo semplice

## In breve

- **Bonsai** è un nuovo schema di firma proposto per gli indirizzi **trasparenti** di Zcash, il lato pubblico di Zcash che funziona come Bitcoin.
- È basato solo su funzioni hash SHA-2. I ricercatori non conoscono metodi quantistici capaci di violare rapidamente una buona funzione hash.
- Su un Ledger Nano S Plus firma in circa 24 secondi e ogni firma occupa 7,812 byte.
- Il team Zakura l'ha pubblicato il 3 dicembre 2026, con l'obiettivo di rilasciarlo entro poche settimane. Non è ancora stata fissata una data di attivazione.
- ZEC schermato ha un piano a sé: la pool Ironwood crea note che possono essere trasferite a un futuro protocollo post-quantistico.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## A chi è rivolto

- A chi è alle prime armi, ha letto "Zcash resistente ai computer quantistici" nelle notizie e vuole una spiegazione breve
- A chi conserva ZEC su indirizzi trasparenti o su un portafoglio hardware
- A chi scrive o modera e cerca una pagina da condividere

<br/>

## Una serratura con il buco della chiave in vista

Ogni pagamento in criptovaluta include una firma digitale. Dimostra che il proprietario delle monete ha approvato il pagamento.

Un indirizzo Zcash trasparente conserva l'hash della tua chiave pubblica. La chiave pubblica resta nascosta finché non spendi da quell'indirizzo. In quel momento viene pubblicata sulla blockchain, dove tutti possono vederla.

Oggi le firme trasparenti usano la matematica delle curve ellittiche. A un computer normale servirebbe un tempo impossibilmente lungo per risalire dalla chiave pubblica alla chiave privata. Un grande computer quantistico potrebbe farlo molto più rapidamente con un metodo chiamato algoritmo di Shor. Oggi non esiste una macchina del genere. Se mai ne comparisse una, gli indirizzi che hanno già rivelato la propria chiave pubblica sarebbero i primi a essere presi di mira.

<br/>

## Un frullatore a senso unico

Bonsai usa una funzione hash come unico elemento costitutivo. Una funzione hash è come un frullatore: metti dentro della frutta e in un secondo ottieni un frullato. Nessuno può trasformare il frullato di nuovo nella stessa frutta.

Le firme basate su hash sono un'idea ampiamente studiata. Nell'agosto 2024, il NIST, l'agenzia statunitense che definisce gli standard, ha approvato una firma chiamata SLH-DSA (FIPS 205). Appartiene a una famiglia di schemi chiamata SPHINCS, di cui fa parte anche Bonsai. Al suo interno, una firma Bonsai è un insieme di piccoli alberi composti da hash, da cui deriva il nome.

<br/>

## Albero piccolo, radici solide

Su un portafoglio hardware, le impostazioni standard di SLH-DSA sono lente o pesanti. Zakura ha ottimizzato i parametri per l'uso sulla blockchain: un livello di sicurezza di 160 bit, sicuro per decenni, firme di dimensioni ridotte, una procedura di firma gestibile da un portafoglio hardware e verifiche poco costose per ogni nodo.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Dimensione della firma | 7,812 byte | 16,224 byte |
| Firma su Ledger Nano S Plus (9 prove su 10) | circa 24 secondi | quasi 11 minuti |
| Lavoro necessario ai nodi per verificare | 4 volte inferiore | valore di riferimento |

### Due profili, un formato

- Il profilo standard è pensato per telefoni e portafogli hardware. Una chiave gestisce circa 2.9 milioni di firme.
- Il profilo ad alto volume è pensato per exchange, pool di mining e altri server molto attivi. Una chiave gestisce circa 462 milioni di firme e un server firma in circa 0.14 secondi.

Entrambi i profili producono firme della stessa dimensione: 7,812 byte. Ogni chiave ha un budget di firme, e ogni firma entro quel budget mantiene l'intero livello di sicurezza di 160 bit. Per una persona, 2.9 milioni di firme sono più che sufficienti per una vita intera di pagamenti.

<br/>

## E le pool schermate di ZEC?

Bonsai riguarda solo gli indirizzi trasparenti. ZEC schermato segue un percorso separato.

L'aggiornamento [Ironwood](/zcash-tech/ironwood) è stato attivato il 28 luglio 2026. I nuovi fondi nella pool Ironwood vengono creati come note recuperabili in caso di attacco quantistico. Se mai sarà necessario disattivare il protocollo attuale basato sulle curve ellittiche, queste note potranno essere trasferite a un futuro protocollo post-quantistico.

<br/>

## Perché proprio ora

Bonsai è stato pubblicato un giorno dopo che la National Security Agency statunitense ha chiesto di accelerare la transizione alla crittografia post-quantistica. Zakura ha in programma di rilasciarlo entro poche settimane, così chi usa indirizzi trasparenti potrà avere un'opzione resistente ai computer quantistici molto prima che esista un grande computer quantistico.

<br/>

## Errori comuni

- **"Bonsai rende tutto Zcash post-quantistico."** Riguarda gli indirizzi trasparenti. ZEC schermato ha un piano a sé, basato su Ironwood.
- **"Oggi i computer quantistici possono rubare ZEC."** Non esiste ancora una macchina capace di farlo. Bonsai è una misura preventiva.
- **"Bonsai è già attivo."** È stato proposto il 3 dicembre 2026. Tieni d'occhio la data di attivazione e il supporto per i portafogli.
- **"Questo è il documento di Bonsai di Commonware."** Un documento di ricerca 2026 intitolato "Bonsai: Scalable Private Payments" ha lo stesso nome e descrive un sistema diverso.
- **"Un budget di firme significa chiavi deboli."** Il budget fa parte dello schema. Ogni firma entro il budget mantiene la sicurezza a 160 bit.

<br/>

## Mettilo in pratica

1. Conserva i risparmi a lungo termine [schermati](/using-zcash/shielded-pools). I nuovi fondi nella pool Ironwood usano già il formato recuperabile in caso di attacco quantistico.
2. Se usi indirizzi trasparenti, scegli un portafoglio che invii il resto a un nuovo indirizzo dopo ogni spesa. Un indirizzo da cui non hai mai speso mantiene nascosta la tua chiave pubblica.
3. Quando Bonsai sarà attivato, aggiorna il portafoglio e il firmware del portafoglio hardware, poi segui i passaggi indicati per l'aggiornamento.

<br/>

## Risorse

- [Zakura: Bonsai, una firma post-quantistica per gli indirizzi Zcash trasparenti](https://bonsai.zakura.com/)
- [CoinDesk: gli sviluppatori di Zcash si preparano all'aggiornamento Bonsai resistente ai computer quantistici (dicembre 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: gli sviluppatori di Zcash presentano Bonsai (dicembre 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood libro: Quantum Recoverability](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: Stateless Hash-Based Digital Signature Standard (agosto 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Pagine correlate

- [Sicurezza post-quantistica in Zcash](/zcash-tech/post-quantum-security)
- [Zcash è post-quantistico?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura nodo](/zcash-tech/zakura-node)
- [Progetto Tachyon](/zcash-tech/project-tachyon)
- [Pool schermate](/using-zcash/shielded-pools)
