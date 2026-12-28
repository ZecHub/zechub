# Zero to Zero Knowledge: Àwọn Iṣẹ́ Hash

**Àwọn Àpilẹ̀kọ:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Àwọn àpilẹ̀kọ wọ̀nyí ṣàlàyé àwọn ohun ìpìlẹ̀ tó wà lẹ́yìn àwọn ìlànà tó ń dáàbò bo Àṣírí. Apá 1 ni iṣẹ́ hash, irinṣẹ́ pàtàkì kan nínú cryptography tí blockchain ń lò láti so àwọn Búlọ́ọ̀kù pọ̀, láti ṣe commitment sí dátà àti láti mú àwọn kọ́kọ́rọ́ jáde. Àwọn ojú-ewé tó kù nínú àkójọpọ̀ yìí dá lórí àwọn ànímọ́ tí a ṣàpèjúwe níbí.

## Ohun tí iṣẹ́ hash ń ṣe

Iṣẹ́ hash gba ohun tí a bá fi sí i tó lè ní gígùn èyíkéyìí, ó sì máa ń mú àbájáde gígùn kan pàtó jáde.

| Ọ̀rọ̀ | Ìtumọ̀ |
|---|---|
| Ìfiránṣẹ́ | Ohun tí a fẹ́ ṣe hash rẹ̀ |
| Iṣẹ́ hash | Algoridimu tó ń ṣe àgbékalẹ̀ ohun tí a fi sí i |
| Iye hash (digest) | Àbájáde tó ní gígùn kan pàtó |

Tí o bá yí lẹ́tà kan ṣoṣo padà nínú ohun tí a fi sí i, àbájáde náà yóò yí pátápátá. O lè dán èyí wò pẹ̀lú [irinṣẹ́ hash lórí ayélujára](https://cryptii.com/pipes/hash-function): tẹ ọ̀rọ̀ èyíkéyìí sí i, kí o sì fi àbájáde àwọn algoridimu tó yàtọ̀ wé ara wọn.

## Àwọn ànímọ́ iṣẹ́ hash cryptographic kan

| Ànímọ́ | Ìtumọ̀ |
|---|---|
| Deterministic | Ohun tí a bá fi sí i kan náà máa ń fúnni ní àbájáde kan náà nígbà gbogbo |
| Resistant sí pre-image (ọ̀nà kan ṣoṣo) | Bí a bá fún ọ ní iye hash kan, kò ṣeé ṣe láti rí ohun tí a fi sí i tó mú un jáde |
| Resistant sí second pre-image | Bí a bá fún ọ ní ohun tí a fi sí i kan, kò ṣeé ṣe láti rí ohun míì tó yàtọ̀ tó ní hash kan náà |
| Resistant sí collision | Kò ṣeé ṣe láti rí àwọn ohun méjì tó yàtọ̀ tí hash wọn jẹ́ kan náà |

A máa ń ṣe àyẹ̀wò iṣẹ́ hash gidi nípa àwọn ànímọ́ wọ̀nyí. Tí iṣẹ́ kan bá pàdánù ọ̀kan nínú wọn ní ìṣe gidi, kò yẹ kí a lò ó fún ààbò.

## Àwọn iṣẹ́ hash tó wọ́pọ̀

| Iṣẹ́ | Àlàyé |
|---|---|
| SHA-256 (ìdílé SHA-2) | Bitcoin ló ń lò ó; lílò rẹ̀ gbòòrò |
| SHA-3 (Keccak) | Ìlànà NIST tuntun jù lọ, tí a ṣe lọ́nà tó yàtọ̀ sí SHA-2 |
| BLAKE2b | Ó yára, ó sì ní ààbò. Zcash ń lò ó, fún àpẹẹrẹ nínú [ZIP 32](https://zips.z.cash/zip-0032) ìmújáde kọ́kọ́rọ́ àti àwọn ìdánimọ̀ Ìṣípò Owó [ZIP 244](https://zips.z.cash/zip-0244). Wo [blake2.net](https://www.blake2.net) |
| MD5 | **Ó ti bàjẹ́.** Àwọn collision tó ṣeé ṣe wà, nítorí náà a kò gbọ́dọ̀ lò ó fún ààbò. Ó ṣẹ́ kù gẹ́gẹ́ bí checksum kíákíá tí kì í ṣe fún ààbò |

## Ibi tí a ti ń lo àwọn iṣẹ́ hash

### Àyẹ̀wò ìdúróṣinṣin

Checksum ń jẹ́ kí o lè fìdí rẹ̀ múlẹ̀ pé a kò ti yí fáìlì padà tàbí bà á jẹ́. Nígbà tí o bá ṣe ìgbàsílẹ̀ sọ́fítíwè Àpò Owó, fífi hash tí a tẹ̀ jáde wé hash fáìlì rẹ̀ máa ń fi hàn bóyá wọ́n bá ara wọn mu.

### Àwọn igi Merkle

Igi Merkle (hash) máa ń fi hash dátà Búlọ́ọ̀kù kan sí ewé kọ̀ọ̀kan, ó sì máa ń fi hash àwọn ọmọ rẹ̀ sí ẹ̀ka kọ̀ọ̀kan. Gbòǹgbò náà jẹ́ commitment kúkúrú sí gbogbo dátà náà: a lè fi ọ̀nà hash kúkúrú kan hàn pé ewé èyíkéyìí jẹ́ ara rẹ̀. Àwọn igi Merkle máa ń jẹ́ kí àwọn ẹlẹgbẹ́ lórí Nẹ́tíwọ́ọ̀kì lè ṣàyẹ̀wò pé dátà tí wọ́n gbà kò yí padà.

### Igi commitment Ẹyọ-owó Zcash

Àwọn Púùlù Tí a dáàbò bò máa ń tọ́jú àwọn commitment Ẹyọ-owó wọn sínú igi Merkle. Olùnáwó máa ń fi proof zero-knowledge hàn pé Ẹyọ-owó òun jẹ́ ewé kan nínú igi náà láìṣípayá èwo ni. A kọ́ igi náà láti inú àwọn hash tí a ṣe kí ó máa rọrùn láti ṣàyẹ̀wò nínú proofs: àwọn hash Pedersen nínú Sapling àti Sinsemilla nínú Orchard. Àṣírí náà wá láti inú àwọn commitment àti proof; igi náà ni a fi ń ṣàyẹ̀wò proof náà.

### Hash Búlọ́ọ̀kù

Nínú àwọn chain irú Bitcoin, akọsórí Búlọ́ọ̀kù kọ̀ọ̀kan ní hash Búlọ́ọ̀kù tó ṣáájú, gbòǹgbò Merkle ti àwọn Ìṣípò Owó inú Búlọ́ọ̀kù náà, àmì àkókò, ibi-afẹ́de ìṣòro àti nonce. A máa ń ṣe hash akọsórí náà pẹ̀lú SHA-256 méjì. Yíyí Búlọ́ọ̀kù àtijọ́ èyíkéyìí padà yóò yí gbogbo hash tó tẹ̀ lé e padà, èyí sì ló ń mú chain náà dúró ṣinṣin ní ìṣe gidi.

### Proof of work: Equihash

Ìwakùsà Zcash ń lo Equihash, algoridimu proof-of-work tó nílò ìrántí púpọ̀, tí a kọ́ lórí ìṣòro generalized birthday. Wo [Equihash](/zcash-tech/equihash) láti mọ bí àlọ́ náà ṣe ń ṣiṣẹ́ àti bí Zcash ṣe ń lò ó. Wo [Equihash: Ẹ̀rí Proof-of-Work Àìṣọ̀tẹ̀lé Tí Ó Dá Lórí Ìṣòro Generalized Birthday](https://eprint.iacr.org/2015/946).

## Kíkà síwájú

- [Iṣẹ́ hash (Wikipedia)](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): gbogbo àkójọpọ̀ àwọn àpilẹ̀kọ náà
