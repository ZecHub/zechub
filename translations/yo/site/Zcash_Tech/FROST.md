<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST

FROST jẹ́ kí àwùjọ àwọn ènìyàn pín àkóso kọ́kọ́rọ́ kan. Olúkúlùkù ní apá kan, àwọn iye kan lára wọn (fún àpẹẹrẹ, 3 nínú 5 èyíkéyìí) sì gbọ́dọ̀ fọwọ́sowọ́pọ̀ láti fọwọ́sí. Abájáde rẹ̀ jẹ́ àmì-ìfọwọ́sí Kíríptógíràfì kan ṣoṣo (signature) tí ó wọ́pọ̀, nítorí náà, kò sí ẹni tó ń wo Nẹ́tíwọ́ọ̀kì (network) tí yóò mọ̀ pé ó ju ẹnì kan lọ tó kópa.

## Ní ṣókí

| | |
|---|---|
| **Orúkọ kíkún** | Flexible Round-Optimised Schnorr Threshold signatures |
| **Ẹni tó ṣẹ̀dá rẹ̀** | Chelsea Komlo (University of Waterloo, Zcash Foundation) àti Ian Goldberg (University of Waterloo) |
| **Ohun tí ó jẹ́** | Ètò àmì-ìfọwọ́sí ààlà àti ìran kọ́kọ́rọ́ pínpín (DKG) |
| **Ìpele** | Ìfọwọ́sí ìpele 2, tàbí ìpele kan ṣoṣo pẹ̀lú ìpele ìmúrasílẹ̀ |
| **Àbájáde** | Àmì-ìfọwọ́sí Schnorr kan, nítorí náà Ìṣípò Owó (transaction) dà bí èyí tó wọ́pọ̀ |
| **Ìlànà ìtọ́kasí** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Okudu 2024 |
| **Nínú Zcash** | Àkóso àpapọ̀ lórí àṣẹ lílo owó ti ZEC Tí a dáàbò bò (shielded), fún ìtọ́jú owó, ìmú owó sílẹ̀ lọ́wọ́ ẹni tó gbẹ́kẹ̀ lé e, iṣẹ́ tí kò gba àkóso owó àwọn oníbàárà àti Zcash Shielded Assets (ZSA) |

## Ìpìlẹ̀: Àmì-ìfọwọ́sí Schnorr

Àmì-ìfọwọ́sí oní-nọ́ńbà ti Schnorr jẹ́ àkójọpọ̀ àwọn algorithm mẹ́ta: `KeyGen`, `Sign` àti `Verify`. Àǹfààní pàtàkì wọn níbí ni pé tí ọ̀pọ̀ kọ́kọ́rọ́ bá fọwọ́sí ìfiránṣẹ́ kan náà, a lè so àwọn àmì-ìfọwọ́sí wọn pọ̀ di ọ̀kan. Èyí lè dín ìsanwó multisig àti àwọn Ìṣípò Owó oníẹni-púpọ̀ mìíràn kù gidigidi.

## Ohun tí FROST ń fi kún un

FROST jẹ́ ẹ̀dà ààlà ti ètò Schnorr. Nínú ètò ààlà, iye àwọn tó ń fọwọ́sí tí a ti pinnu tẹ́lẹ̀, tí olúkúlùkù wọn ní ìpín kan nínú kọ́kọ́rọ́ àṣírí àpapọ̀, gbọ́dọ̀ fọwọ́sowọ́pọ̀ láti fọwọ́sí. Fífọwọ́sowọ́pọ̀ ń ná ìpele ìbánisọ̀rọ̀ lórí Nẹ́tíwọ́ọ̀kì, èyí sì máa ń fa ìṣòro nígbà tí àwọn ìpín bá wà lórí ẹ̀rọ tí agbára rẹ̀ mọ́ tàbí tí Nẹ́tíwọ́ọ̀kì kò bá ṣeé gbẹ́kẹ̀ lé. FROST dín ìnáwó yìí kù:

- **Ìpele díẹ̀.** Ó ń ṣiṣẹ́ gẹ́gẹ́ bí ìlànà ìpele 2, tàbí gẹ́gẹ́ bí ìpele ìfọwọ́sí kan ṣoṣo lẹ́yìn ìpele ìmúrasílẹ̀.
- **Ìfọwọ́sí ní ìṣọ̀kan.** Àwọn iṣẹ́ ìfọwọ́sí tí kò ní ààlà lè máa lọ lẹ́ẹ̀kan náà láìléwu, ọpẹ́ sí ọ̀nà kan tó tún ń dáàbò bò wọ́n lọ́wọ́ ìkọlù èké.
- **Bíbójútó ìwà àìtọ́.** Ètò náà lè dáwọ́ dúró tí ẹnì kan bá hùwà àìtọ́, a ó sì dá ẹni náà mọ̀, a ó sì yọ ọ́ kúrò nínú àwọn iṣẹ́ ọjọ́ iwájú.
- **Ààbò tí a ti fi ẹ̀rí rẹ̀ múlẹ̀.** [Ìwé ìwádìí náà](https://eprint.iacr.org/2020/852.pdf#page=16) fi ààbò hàn lòdì sí àwọn ìkọlù ìfiránṣẹ́ tí a yàn, ní àbá pé ìṣòro ìṣirò logarithm ọ̀tọ̀ọ̀tọ̀ le, àti pé ọ̀tá ń ṣàkóso àwọn olùkópa tí iye wọn kéré ju ààlà lọ.

Fídíò: [Kí ni Àmì-ìfọwọ́sí Ààlà? Chelsea Komlo ní Zcon3](https://youtu.be/cAfTTfblzoU?t=110).

## Bí ó ṣe ń ṣiṣẹ́

1. **Ìran kọ́kọ́rọ́.** Àwọn olùkópa *n* ń ṣiṣẹ́ ìlànà ìran kọ́kọ́rọ́ pínpín (DKG) láti ṣẹ̀dá kọ́kọ́rọ́ ìjẹ́rìísí àpapọ̀. Olúkúlùkù wọn máa ní ìpín kọ́kọ́rọ́ àṣírí tirẹ̀ àti ìpín kọ́kọ́rọ́ ìjẹ́rìísí gbogbogbòò.
2. **Ìfọwọ́sí.** Èyíkéyìí *t* lára àwọn olùkópa *n* náà á ṣiṣẹ́ ìlànà ìfọwọ́sí ààlà, wọ́n á sì jọ ṣe àmì-ìfọwọ́sí Schnorr tó bófin mu.

![FROST overview: key generation followed by threshold signing](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Àpèjúwe

FROST dà bí àpótí ìpamọ́ tí kì í ṣí àyàfi tí iye tó tó àwọn oníkọ́kọ́rọ́ tí a fún ní àṣẹ bá yí kọ́kọ́rọ́ wọn pa pọ̀. Kì í ṣe pé gbogbo àwọn oníkọ́kọ́rọ́ ni a nílò; iye kan tí a ti pinnu tẹ́lẹ̀ nìkan ni, bíi 3 nínú 5 èyíkéyìí. Tí ó bá ti ṣí, ẹni tó ń wò ó láti òde kò lè mọ̀ àwọn oníkọ́kọ́rọ́ tó wà níbẹ̀, tàbí pé ó ju ẹnì kan lọ tó kópa. Bákan náà, àwùjọ kan lè fọwọ́sí Ìṣípò Owó Zcash papọ̀, nígbà tí Nẹ́tíwọ́ọ̀kì rí àmì-ìfọwọ́sí kan ṣoṣo tó dà bí èyí tó wọ́pọ̀.

## Ìwádìí jíjìn

### Ìran kọ́kọ́rọ́ (DKG)

Ìpele yìí ló ń ṣẹ̀dá àwọn ìpín kọ́kọ́rọ́ àṣírí tó wà pẹ́ àti kọ́kọ́rọ́ ìjẹ́rìísí àpapọ̀, àwọn olùkópa *n* sì ni ó ń ṣe é.

- FROST gbára lé DKG ti Pedersen (GJKR03), èyí tó ń lo pínpín àṣírí ti Shamir àti pínpín àṣírí tó ṣeé ṣàyẹ̀wò ti Feldman gẹ́gẹ́ bí àwọn ìlànà ìrànlọ́wọ́.
- Olùkópa kọ̀ọ̀kan tún ń fi proof zero-knowledge kan ti àṣírí tirẹ̀ ránṣẹ́, èyí tí í ṣe àmì-ìfọwọ́sí Schnorr fúnra rẹ̀. Èyí ń dáàbò bò wọ́n lọ́wọ́ ìkọlù kọ́kọ́rọ́ èké nígbà tí *t* ≥ *n*/2.
- Ní òpin rẹ̀, kọ́kọ́rọ́ ìjẹ́rìísí àpapọ̀ `vk` wà. Olùkópa kọ̀ọ̀kan Pᵢ ní ìpín àṣírí tó wà pẹ́ `(i, skᵢ)` àti ìpín kọ́kọ́rọ́ ìjẹ́rìísí `vkᵢ = skᵢ·G`. Àwọn yòókù ń lo `vkᵢ` láti ṣàyẹ̀wò àwọn ìpín àmì-ìfọwọ́sí Pᵢ, àwọn ẹni tó wà lóde àwùjọ náà sì ń lo `vk` láti ṣàyẹ̀wò àwọn àmì-ìfọwọ́sí àwùjọ náà.

### Ìfọwọ́sí ààlà

Ìpele yìí ń lo pínpín àṣírí àfikún àti yíyí àwọn ìpín padà láti ṣe nonce àmì-ìfọwọ́sí kọ̀ọ̀kan láìsí ìbánisọ̀rọ̀ àfikún. Ó tún ń lo àwọn ọ̀nà ìdè láti dí àwọn ìkọlù ìfọwọ́sí èké tí a ti mọ̀ tẹ́lẹ̀ lọ́wọ́ láìdín agbára láti ṣe ọ̀pọ̀lọpọ̀ iṣẹ́ ní àkókò kan kù.

**Ìmúrasílẹ̀ (ẹ̀ẹ̀kan ṣoṣo, a tún lò ó fún ọ̀pọ̀lọpọ̀ àmì-ìfọwọ́sí).** Olùkópa kọ̀ọ̀kan ń pèsè iye méjì tí a ti pinnu tẹ́lẹ̀ ti àwọn ojúami elliptic curve (EC) fún lílò lẹ́yìn náà.

![FROST preprocessing stage: each participant prepares pairs of elliptic curve points](/content-images/preprocess-5cbb14f892.webp)

**Ìpele ìfọwọ́sí 1.** Olùkópa kọ̀ọ̀kan Pᵢ ń ṣe nonce aládàáni méjì `(dᵢ, eᵢ)` àti àwọn ojúami EC tó bá wọn mu `(Dᵢ, Eᵢ)`, lẹ́yìn náà ó ń fi àwọn ojúami náà ránṣẹ́ sí gbogbo ènìyàn, ó sì ń tọ́jú àwọn méjì tó gbà.

**Ìpele ìfọwọ́sí 2.** Èyí ni iṣẹ́ tí àwọn olùkópa *t* nínú *n* ń fọwọ́sowọ́pọ̀ láti ṣe àmì-ìfọwọ́sí. Ọ̀nà pàtàkì rẹ̀ ni pínpín àṣírí àfikún *t*-out-of-*t*, èyí tó ń dí ìfọwọ́sí èké lọ́wọ́ nítorí pé àwọn olùkọlù kò lè so àwọn ìpín àmì-ìfọwọ́sí pọ̀ láàárín àwọn iṣẹ́ ìfọwọ́sí tó yàtọ̀, tàbí tún ètò àwọn tó ń fọwọ́sí tàbí àwọn ojúami tí a tẹ̀ jáde ṣe.

![FROST signing: participants combine signature shares into one Schnorr signature](/content-images/sign-402794d36a.webp)

Tí a ti ṣírò ìpèníjà náà `c`, olùkópa kọ̀ọ̀kan yóò ṣírò ìdáhùn `zᵢ` láti inú àwọn nonce ìlò ẹ̀ẹ̀kan rẹ̀ àti ìpín rẹ̀ tó wà pẹ́ (ìpín ìpele *t*−1 Shamir ti kọ́kọ́rọ́ àwùjọ), yóò sì tẹ `zᵢ` jáde.

Ka [ìwé ìwádìí kíkún](https://eprint.iacr.org/2020/852.pdf).

## FROST nínú àyíká gbogbogbòò

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** ṣe ẹ̀dà tirẹ̀ fún àwọn ètò ìfọwọ́sí ààlà rẹ̀. Ó yọ ipa olùṣàkójọ àmì-ìfọwọ́sí kúrò, nítorí náà olùkópa kọ̀ọ̀kan ń ṣàyẹ̀wò iṣẹ́ àwọn yòókù, ó sì fi ìpele ìfọwọ́sí kẹta rọ́pò ìpele ìmúrasílẹ̀ ìlò-ẹ̀ẹ̀kan.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)** jẹ́ àpò ìdìpọ̀ fún àwọn ètò ààlà bíi FROST, tí a dábàá fún ẹ̀wọ̀n ẹ̀gbẹ́ [Liquid](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/). Ó ń ṣe ìdánilójú pé ẹgbẹ́ àwọn olùfọwọ́sí olóòótọ́ lè rí àmì-ìfọwọ́sí tó bófin mu nígbà gbogbo, kódà bí àwọn olùfọwọ́sí tó ń dá ìṣòro sílẹ̀ bá wà, tí ìdádúró Nẹ́tíwọ́ọ̀kì sì ga gan-an.
- **IETF.** A tẹ ẹ̀dà ìpele méjì jáde gẹ́gẹ́ bí [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) ní Okudu 2024, lẹ́yìn àyẹ̀wò láti ọwọ́ IRTF Crypto Forum Research Group. Èyí sọ ọ́ di ètò tí a ti ṣe ìlànà rẹ̀ déédéé, èyí tí sọ́fítíwè, ẹ̀rọ alágbèéká àti iṣẹ́ lè ṣe àgbékalẹ̀.

## Ohun tí ó túmọ̀ sí fún Zcash

FROST ń jẹ́ kí ọ̀pọ̀lọpọ̀ ẹni ní àwọn ibi ọ̀tọ̀ọ̀tọ̀ máa darí àṣẹ lílo owó ti ZEC Tí a dáàbò bò papọ̀. Kò sí ẹnì kan ṣoṣo tó ní gbogbo kọ́kọ́rọ́ náà, Ìṣípò Owó náà sì dà bí Ìṣípò Owó mìíràn èyíkéyìí tí a dáàbò bò. Èyí ń pa agbára ìdènà títọpa Ìsanwó mọ́, ó sì ń dín dátà blockchain tí a lè ṣe àyẹ̀wò kù.

Ó ń ṣe àtìlẹ́yìn fún àwọn olùpèsè iṣẹ́ ìmú owó sílẹ̀ lọ́wọ́ ẹni tó gbẹ́kẹ̀ lé e, àwọn Àpótí Owó DAO àti ẹgbẹ́, àwọn olùtọ́jú àti àwọn iṣẹ́ mìíràn tí kò gba àkóso owó àwọn oníbàárà. Ó tún bá mu fún ṣíṣàkóso àṣẹ lílo owó àti àṣẹ ìtújáde tó ní í ṣe pẹ̀lú Zcash Shielded Assets (ZSA).

Fún ìgbà tó yẹ kí o lò ó, àwọn àdéhùn tó wà láàárín àǹfààní àti àléébù rẹ̀ àti àwọn irinṣẹ́ tó ń ṣe àtìlẹ́yìn fún un, ka [FROST & Ìtọ́jú Owó Ààlà](/zcash-tech/frost-threshold-custody). Fún àwọn ìtọ́sọ́nà tó ń fi bí a ṣe ń lò ó hàn ní ṣíṣe, wo àwọn ìtọ́sọ́nà [Zkool multisig](/guides/zkool-multisig) àti [YWallet FROST ìfihàn](/guides/ywallet-frost-demo).

## Àṣìṣe tí a sábà máa ń ṣe

- **Dída FROST dà pọ̀ mọ́ multisig on-chain ìbílẹ̀**. Multisig ìbílẹ̀ lè ṣí àwọn olùfọwọ́sí púpọ̀ tàbí àmì-ìfọwọ́sí púpọ̀ hàn lórí chain. FROST ń ṣe àmì-ìfọwọ́sí Schnorr kan ṣoṣo tí a so pọ̀, nítorí náà a kò lè fi Ìṣípò Owó náà yàtọ̀ sí Ìṣípò Owó tí àmì-ìfọwọ́sí kan ṣoṣo ní.
- **Rírò pé iye tó kéré ju ààlà lọ lè fọwọ́sí**. Iye àwọn olùkópa tó bá ààlà mu nìkan (t-out-of-n) ni ó lè fọwọ́sowọ́pọ̀ láti ṣe àmì-ìfọwọ́sí tó bófin mu; ẹgbẹ́ èyíkéyìí tó kéré sí i kò lè ṣe é.
- **Rírò pé FROST ń fi gbogbo ohun tó wà lẹ́yìn ìtàkùn pamọ́**. FROST ń dáàbò bo àmì-ìfọwọ́sí on-chain, ṣùgbọ́n ìṣọ̀kan láàárín àwọn olùfọwọ́sí ṣì ń ṣẹlẹ̀ lẹ́yìn ìtàkùn, ó sì nílò àwọn ìṣàkóso Àṣírí àti ààbò tirẹ̀.

## Àwọn ojú ìwé tó jọ mọ́ ọn

- [FROST & Ìtọ́jú Owó Ààlà](/zcash-tech/frost-threshold-custody): ìgbà tó yẹ kí o lò ó àti àwọn irinṣẹ́ tó ń ṣe àtìlẹ́yìn fún un.
- [Halo](/zcash-tech/halo): ètò proof tí kò nílò ẹni tí a gbẹ́kẹ̀ lé, tí ó sì tún ara rẹ̀ ṣe, tí a lò nínú Púùlù Zcash's Orchard.
- [Àwọn Kọ́kọ́rọ́ Wiwo](/zcash-tech/viewing-keys): ìṣàfihàn Àṣàyàn fún àwọn Ìṣípò Owó Tí a dáàbò bò.
- [Zcash Àwọn Ohun-ìní Tí a dáàbò bò](/zcash-tech/zcash-shielded-assets): ibi tí FROST ti ń ṣèrànwọ́ láti ṣàkóso àṣẹ lílo owó àti àṣẹ ìtújáde.
- [Zcash Ìmúṣiṣẹ́ Àpò Owó](/zcash-tech/zcash-wallet-syncing): apá pàtàkì mìíràn nínú ètò ìpìlẹ̀ Àṣírí Zcash.

## Kíkẹ́kọ̀ọ́ síwájú

- [Coinbase: Àmì-ìfọwọ́sí Ààlà](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Shamir Pínpín Àṣírí: àlàyé àti àpẹẹrẹ](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Fídíò kúkúrú nípa àmì-ìfọwọ́sí oní-nọ́ńbà ti Schnorr](https://youtu.be/r9hJiDrtukI?t=19)
