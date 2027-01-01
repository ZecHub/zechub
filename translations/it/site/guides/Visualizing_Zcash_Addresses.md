[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Visualizzare gli indirizzi Zcash

## In breve

- Il prefisso indica il tipo di indirizzo: `t1` è trasparente, `zs` è Sapling e `u1` è unificato.
- Un indirizzo unificato (UA) contiene uno o più receiver. Più receiver significano un indirizzo più lungo e un codice QR più denso.
- I cinque indirizzi unificati in questa pagina sembrano non avere nulla in comune, ma usano combinazioni diverse degli stessi tre receiver.
- Non puoi capire quali receiver contiene un indirizzo `u1` guardandolo. Il software deve decodificarlo.
- Non esiste un indirizzo Ironwood separato. Ora i portafogli inviano i pagamenti destinati a un receiver Orchard alla pool Ironwood, e gli indirizzi unificati esistenti continuano a funzionare.
- Gli indirizzi qui sono esempi. Non inviarci ZEC.

## Spiegazione di base

Zcash supporta transazioni trasparenti, schermate e miste [transazioni](/using-zcash/transactions). Una transazione interamente schermata all'interno di una pool nasconde mittente, destinatario e importo. Le transazioni che coinvolgono indirizzi trasparenti rivelano alcune o tutte queste informazioni, mentre lo spostamento di fondi tra pool schermate rivela l'importo.

Un indirizzo unificato, definito in [ZIP 316](https://zips.z.cash/zip-0316), può contenere receiver trasparenti e schermati. Un receiver è la parte di un indirizzo che indica a un portafoglio come pagarti usando un protocollo specifico.

### Tre tipi principali di indirizzo

#### Trasparente

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 caratteri:

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 caratteri:

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### Unificato, con tutti e tre i receiver

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 caratteri:

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

Un codice QR ha bisogno di più moduli (i quadratini) per memorizzare un indirizzo più lungo. A parità di dimensioni di stampa, ogni quadratino diventa più piccolo.

Orchard e Ironwood non hanno formati di indirizzo propri. Un receiver Orchard si trova sempre all'interno di un indirizzo unificato, e i pagamenti a esso destinati ora arrivano nella pool Ironwood.

### Gli stessi receiver in combinazioni diverse

Un portafoglio può scegliere quali receiver includere. I quattro indirizzi qui sotto riutilizzano receiver dell'indirizzo da 213 caratteri riportato sopra.

#### Trasparente e Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 caratteri:

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### Trasparente e Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 caratteri:

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling e Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 caratteri:

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Solo Orchard

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 caratteri:

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### Confronto tra tutti e sette

| Tipo di indirizzo | Trasparente | Sapling | Orchard | Caratteri |
|---|---|---|---|---|
| Trasparente | Sì | No | No | 35 |
| Sapling | No | Sì | No | 78 |
| Unificato | Sì | Sì | Sì | 213 |
| Unificato | Sì | Sì | No | 141 |
| Unificato | Sì | No | Sì | 141 |
| Unificato | No | Sì | Sì | 178 |
| Unificato | No | No | Sì | 106 |

Due degli indirizzi unificati hanno la stessa lunghezza perché i receiver Sapling e Orchard hanno le stesse dimensioni: 43 byte ciascuno. Un receiver trasparente occupa 20 byte.

Anche gli indirizzi autonomi corrispondono. Decodificando l'indirizzo da 213 caratteri, trovi gli stessi receiver trasparenti e Sapling codificati negli indirizzi `t1` e `zs1`.

### Dove arriva il pagamento dal Ironwood

Il portafoglio del mittente usa il receiver migliore tra quelli supportati: prima Orchard, poi Sapling e infine quello trasparente. Due aggiornamenti nel 2026 hanno cambiato la pool in cui arrivano i fondi:

| Receiver | Dove arriva un nuovo pagamento |
|---|---|
| Orchard | Nella pool Ironwood, dal NU6.3 del 28 luglio 2026 ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | Nella pool Sapling, ma solo se i fondi sono già al suo interno, dal NU8 del 17 dicembre 2026 ([ZIP 219](https://zips.z.cash/zip-0219)) |
| Trasparente | Nella pool trasparente, dove il pagamento è pubblico |

[Ironwood](/zcash-tech/ironwood) è l'attuale pool schermata principale. I formati degli indirizzi non sono cambiati ([ZIP 229](https://zips.z.cash/zip-0229)), quindi gli esempi in questa pagina, creati prima dell'aggiornamento, sono ancora validi.

- **Se il tuo indirizzo unificato ha un receiver Orchard,** puoi continuare a usarlo. Tieni aggiornato il portafoglio per permettergli di trovare i pagamenti che arrivano in Ironwood.
- **Se ha solo receiver trasparenti e Sapling,** non può ricevere pagamenti schermati da fondi Ironwood. Ottieni da un portafoglio aggiornato un nuovo indirizzo con un receiver Orchard. Anche ZIP 219 consiglia ai portafogli di escludere i receiver Sapling dai nuovi indirizzi unificati.

La vecchia pool Orchard è utilizzabile solo per spendere. Se il tuo portafoglio mostra ancora fondi al suo interno, usa l'opzione di migrazione per trasferirli a Ironwood. L'importo trasferito è pubblico.

### Perché indirizzi simili sembrano così diversi

Prima che un indirizzo unificato venga scritto come testo, il suo contenuto passa attraverso una procedura di rimescolamento chiamata F4Jumble. Una piccola modifica al contenuto cambia l'intera stringa. Per questo i cinque esempi non hanno nulla in comune dopo `u1`, anche se condividono dei receiver.

Il rimescolamento non nasconde nulla. Chiunque può decodificare un indirizzo unificato e leggere i suoi receiver. Se dai a due persone indirizzi che condividono un receiver, possono confrontarli e scoprire che appartengono entrambi a te. Chiedi al tuo portafoglio di generare un nuovo indirizzo con receiver nuovi per ciascuna persona.

Per i passaggi di decodifica, consulta [Validazione di Unified Address (ZIP 316)](/zcash-tech/unified-addresses).

## Elemento visivo / analogia

Immagina un portachiavi con fino a tre chiavi, sigillato dentro una scatola opaca. Dalle dimensioni della scatola puoi indovinare quante chiavi contiene, ma non puoi vedere quali. Due scatole possono sembrare del tutto diverse e contenere comunque una copia della stessa chiave.

La scatola è l'indirizzo unificato e le chiavi sono i suoi receiver.

## Errori comuni

- **Valutare la privacy dal prefisso `u1`.** L'indirizzo può includere un receiver trasparente, e un pagamento a quel receiver è pubblico.
- **Pensare che stringhe diverse corrispondano a portafogli diversi.** Indirizzi unificati dall'aspetto scollegato possono contenere gli stessi receiver.
- **Cercare un indirizzo Ironwood.** Ironwood usa il receiver Orchard all'interno di un indirizzo unificato. Un indirizzo `u1` ha lo stesso aspetto di prima dell'aggiornamento.

## Risorse

- [ZIP 316: Indirizzi unificati e chiavi di visualizzazione unificate](https://zips.z.cash/zip-0316)
- [ZIP 229: Formato della transazione versione 6](https://zips.z.cash/zip-0229), su Ironwood e i formati degli indirizzi
- [ZIP 326: Conseguenze della versione NU6.3 per i portafogli](https://zips.z.cash/zip-0326) (bozza)
- [ZIP 219: Disattivazione dell'aggiunta di nuovo valore alla pool di valore Sapling Chain](https://zips.z.cash/zip-0219) (bozza, attiva su Mainnet dal NU8)
- [Orchard note di progettazione: Chiavi e indirizzi](https://zcash.github.io/orchard/design/keys.html)
- [Privacy delle transazioni](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e) di Hanh Huynh Huu, 2022

## Pagine correlate

- [Indirizzi unificati](/using-zcash/unified-addresses): come usare un indirizzo unificato nella vita di tutti i giorni.
- [Indirizzi unificati (tecnico)](/zcash-tech/unified-addresses): come viene codificato e verificato il formato.
- [Zcash Indirizzi](/zero-to-zero-knowledge/zcash-addresses): introduzione ai tipi di indirizzo per principianti.
- [Ironwood](/zcash-tech/ironwood): la pool schermata principale attuale e il motivo per cui è stata creata.
- [Pool schermate](/using-zcash/shielded-pools): a cosa serve ciascuna pool e qual è il suo stato attuale.
- [Orchard](/zcash-tech/orchard): il protocollo alla base del receiver Orchard.
