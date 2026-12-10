# Zero to Zero Knowledge: Àwọn Iṣẹ́ Hash

**Àkójọpọ̀:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Àkójọpọ̀ yìí ṣàlàyé àwọn ohun ìpìlẹ̀ tó wà lẹ́yìn àwọn ìlànà tó ń dáàbò bo Àṣírí. Apá 1 jẹ́ iṣẹ́ hash (hash function), irinṣẹ́ ìpìlẹ̀ kan nínú ìmọ̀ cryptography tí blockchain ń lò láti so àwọn Búlọ́ọ̀kù (block) pọ̀, láti ṣe commitment sí dátà àti láti ṣẹ̀dá àwọn kọ́kọ́rọ́. Àwọn ojú-ewé tó kù nínú àkójọpọ̀ yìí gbára lé àwọn ànímọ́ tí a ṣàpèjúwe níbí.

## Ohun tí iṣẹ́ hash ń ṣe

Iṣẹ́ hash gba ohun ìṣàwọlé tó lè ní gígùn èyíkéyìí, ó sì máa ń mú èsì tó ní gígùn tí a ti pinnu jáde.

| Ọ̀rọ̀ | Ìtumọ̀ |
|---|---|
| Ìfiránṣẹ́ | Ohun ìṣàwọlé tí a óò ṣe hash rẹ̀ |
| Iṣẹ́ hash | Algoridimu tó ń ṣe ìṣàkóso ohun ìṣàwọlé náà |
| Iye hash (digest) | Èsì tó ní gígùn tí a ti pinnu |

Tí o bá yí lẹ́tà kan ṣoṣo padà nínú ohun ìṣàwọlé náà, gbogbo èsì náà á yí padà pátápátá. O lè dán èyí wò pẹ̀lú [irinṣẹ́ hash lórí ayélujára](https://cryptii.com/pipes/hash-function): Tẹ ọ̀rọ̀ èyíkéyìí sínú rẹ̀, kí o sì fi àwọn èsì algoridimu ọ̀tọ̀ọ̀tọ̀ wéra.

## Àwọn ànímọ́ iṣẹ́ hash cryptographic

| Ànímọ́ | Ìtumọ̀ |
|---|---|
| Ó máa ń ṣe èsì kan náà ní gbogbo ìgbà | Ohun ìṣàwọlé kan náà máa ń fúnni ní èsì kan náà ní gbogbo ìgbà |
| Ó ṣòro láti rí ohun ìṣàwọlé àtilẹ̀wá (ọ̀nà kan ṣoṣo) | Tí a bá fún ọ ní iye hash kan, kò ṣeé ṣe láti rí ohun ìṣàwọlé tó mú un jáde |
| Ó ṣòro láti rí ohun ìṣàwọlé àtilẹ̀wá kejì | Tí a bá fún ọ ní ohun ìṣàwọlé kan, kò ṣeé ṣe láti rí ohun ìṣàwọlé mìíràn tó ní hash kan náà |
| Ó ṣòro láti rí ìkọlù | Kò ṣeé ṣe láti rí ohun ìṣàwọlé méjì ọ̀tọ̀ọ̀tọ̀ èyíkéyìí tó ní hash kan náà |

A máa ń ṣe àyẹ̀wò àwọn iṣẹ́ hash gidi nípa àwọn ànímọ́ wọ̀nyí. Tí iṣẹ́ kan bá pàdánù ọ̀kan lára wọn nígbà lílò, kò yẹ kí a lò ó fún ààbò.

## Àwọn iṣẹ́ hash tó wọ́pọ̀

| Iṣẹ́ | Àlàyé |
|---|---|
| SHA-256 (ìdílé SHA-2) | Bitcoin ń lò ó; a ti lò ó káàkiri |
| SHA-3 (Keccak) | Ìlànà tuntun jù lọ ti NIST, tí a kọ́ ní ọ̀nà tó yàtọ̀ sí SHA-2 |
| BLAKE2b | Ó yára, ó sì ní ààbò. Zcash ń lò ó, fún àpẹẹrẹ nínú ṣíṣe àwọn kọ́kọ́rọ́ jáde nípasẹ̀ [ZIP 32](https://zips.z.cash/zip-0032) àti àwọn àmì Ìṣípò Owó 244 [ZIP](https://zips.z.cash/zip-0244). Wo [blake2.net](https://www.blake2.net) |
| MD5 | **Ó ti bàjẹ́.** Ìkọlù tó ṣeé ṣe wà, nítorí náà a kò gbọdọ̀ lò ó fún ààbò. Ó ṣì wúlò fún ṣíṣe àyẹ̀wò checksum kíákíá tí kì í ṣe ti ààbò nìkan |

## Ibi tí a ti ń lo àwọn iṣẹ́ hash

### Àyẹ̀wò ìdúróṣinṣin

Checksum máa ń jẹ́ kí o fìdí rẹ̀ múlẹ̀ pé a kò yí fáìlì kan padà tàbí ba á jẹ́. Tí o bá ṣe ìgbàsílẹ̀ sọ́fítíwè Àpò Owó, fífi hash tí a tẹ̀ jáde wéra pẹ̀lú hash fáìlì rẹ̀ máa ń fi hàn bóyá wọ́n bá ara wọn mu.

### Àwọn igi Merkle

Igi Merkle (hash) máa ń fi hash Búlọ́ọ̀kù dátà kan sí ewé kọ̀ọ̀kan, ó sì máa ń fi hash àwọn ọmọ rẹ̀ sí ẹ̀ka kọ̀ọ̀kan. Gbòngbò rẹ̀ jẹ́ commitment kúkúrú sí gbogbo dátà náà: A lè fi hàn pé ewé èyíkéyìí jẹ́ apá rẹ̀ nípasẹ̀ ọ̀nà kúkúrú kan tó ní àwọn hash. Àwọn igi Merkle máa ń jẹ́ kí àwọn ẹlẹgbẹ́ lórí Nẹ́tíwọ́ọ̀kì ṣàyẹ̀wò pé a kò yí dátà tí wọ́n gbà padà.

### Igi commitment Ẹyọ-owó Zcash

Àwọn Púùlù tí a dáàbò bò máa ń tọ́jú àwọn commitment Ẹyọ-owó wọn sínú igi Merkle. Ẹni tó ń ná owó máa ń fi proof zero-knowledge hàn pé Ẹyọ-owó rẹ̀ jẹ́ ewé kan nínú igi náà, láì ṣí èwo ni. A kọ́ igi náà láti inú àwọn hash tí a ṣe kí ó rọrùn láti ṣàyẹ̀wò nínú àwọn proof: àwọn hash Pedersen nínú Sapling àti Sinsemilla nínú Orchard. Àwọn commitment àti proof ló ń dá Àṣírí sílẹ̀; igi náà ni ohun tí a fi ń ṣàyẹ̀wò proof náà.

### Àwọn hash Búlọ́ọ̀kù

Nínú àwọn chain irú Bitcoin, akọlé Búlọ́ọ̀kù kọ̀ọ̀kan ní hash Búlọ́ọ̀kù tó ṣáájú, gbòngbò Merkle àwọn Ìṣípò Owó inú Búlọ́ọ̀kù náà, àmì àkókò, àfojúsùn ìṣòro àti nonce. A máa ń ṣe hash akọlé náà pẹ̀lú SHA-256 ìlọ́po méjì. Yíyí Búlọ́ọ̀kù àtijọ́ èyíkéyìí padà yóò yí gbogbo hash tó tẹ̀ lé e padà, èyí sì ni ohun tó mú kí chain má ṣeé yí padà ní ti gidi.

### Ẹ̀rí iṣẹ́: Equihash

Zcash mining ń lo Equihash, algoridimu ẹ̀rí iṣẹ́ tó nílò ìrántí púpọ̀, tí a gbé ka orí ìṣòro ọjọ́-ìbí tí a ṣàkóso lápapọ̀. Wo [Equihash: Ẹ̀rí Iṣẹ́ Àìbáramu Tí A Gbé Ka Orí Ìṣòro Ọjọ́-Ìbí Tí A Ṣàkóso Lápapọ̀](https://eprint.iacr.org/2015/946).

## Kíkà síwájú

- [Iṣẹ́ hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): gbogbo àkójọpọ̀ náà
