<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Security.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Ààbò Lẹ́yìn Quantum ní Zcash

## Ní ṣókí

- Àwọn kọ̀ǹpútà quantum jẹ́ ewu ọjọ́ iwájú nítorí wọ́n lè fọ́ díẹ̀ lára ìmọ̀-ẹ̀rọ ìkọ̀kọ́ bọ́tìnì gbogbogbòò tí àwọn blockchain ń lò lónìí.
- “Post-quantum” túmọ̀ sí ìmọ̀-ẹ̀rọ ìkọ̀kọ́ tó ń ṣiṣẹ́ lórí àwọn kọ̀ǹpútà déédéé, ṣùgbọ́n tí a ṣe láti dènà àwọn ìkọlù láti ọ̀dọ̀ àwọn kọ̀ǹpútà quantum ọjọ́ iwájú.
- Zcash kò tíì jẹ́ post-quantum pátápátá lónìí.
- Zcash Tí a dáàbò bò dín iye dátà Ìṣípò Owó gbangba tí àwọn olùkọlù ọjọ́ iwájú lè ṣàyẹ̀wò kù, ṣùgbọ́n lílo ohun tí a dáàbò bò kì í ṣe ohun kan náà pẹ̀lú ìdènà ìkọlù quantum pátápátá.
- Zcash ń múra sílẹ̀ nípasẹ̀ ìwádìí, ZIPs, àti àwọn àbá ìmúdójúìwọ̀n bíi ZIP 2005, Project Tachyon, àbá ìfọwọ́sí **Bonsai** tó sún mọ́lé fún Púùlù Gbangba, àti iṣẹ́ àkànṣe **Epoch** ìgbà pípẹ́ fún ìmọ̀-ẹ̀rọ ìkọ̀kọ́ post-quantum tó dáàbò bò.
- Ìyípadà post-quantum tó ní ààbò gbọ́dọ̀ dáàbò bo owó, Àṣírí, Àwọn Àpò Owó, àwọn Pẹpẹ Pàṣípààrọ̀, àti àwọn òfin Ìfohùnṣọ̀kan lẹ́ẹ̀kan náà.

Fún ohun tí Ironwood ti yí padà àti àkójọ ipò tí ọjọ́ wà fún apá kọ̀ọ̀kan, wo [Ṣé Zcash Lẹ́yìn Quantum?](/zcash-tech/is-zcash-post-quantum).

## Kí Ni Iṣirò Quantum?

Kọ̀ǹpútà déédéé máa ń tọ́jú ìwífún gẹ́gẹ́ bí àwọn bit. Bit kọ̀ọ̀kan jẹ́ `0` tàbí `1`.

Kọ̀ǹpútà quantum máa ń lo àwọn bit quantum, tí a ń pè ní qubit. A lè lo àwọn qubit pẹ̀lú àwọn algoridimu pàtàkì tó ń yanjú díẹ̀ lára àwọn ìṣòro ìṣirò lọ́nà tó yára ju àwọn kọ̀ǹpútà déédéé lọ.

Ìyẹn kò túmọ̀ sí pé kọ̀ǹpútà quantum yára sí i nínú gbogbo nǹkan. Ewu náà ní ààlà pàtó. Dìẹ̀ lára ìkọ̀kọ̀ dá lórí àwọn ìṣòro ìṣirò tó nira gan-an fún àwọn kọ̀ǹpútà déédéé, ṣùgbọ́n tó rọrùn sí i fún kọ̀ǹpútà quantum tó tóbi tó.

Fún blockchain, àpẹẹrẹ tó ṣe pàtàkì jù ni ìkọ̀kọ̀ kọ́kọ́rọ́ gbogbogbò. A ń lo àwọn kọ́kọ́rọ́ gbogbogbò àti àwọn ìfọwọ́sí láti fi hàn pé aṣẹ wà fún olùlò láti ná owó.

## Ìdí Tí Blockchain Fi Ka Eleyi sí Pàtàkì

Blockchain ń lo ìkọ̀kọ̀ fún onírúurú iṣẹ́:

| Irinṣẹ́ ìkọ̀kọ̀ | Ohun tí ó ń ṣe | Ipa quantum |
| --- | --- | --- |
| Àwọn ìfọwọ́sí oní-nọ́ńbà | Fi hàn pé oní owó náà fún ní àṣẹ láti ná an | Ewu gíga fún àwọn ètò elliptic-curve tí a sábà máa ń lò |
| Àwọn iṣẹ́ hash | Ṣẹ̀dá àwọn àdírẹ́sì, commitments, àwọn igi Merkle, àti àwọn ìpèníjà | Ewu rẹ̀ kéré sí i, ṣùgbọ́n ìwọ̀n ààbò ṣì ṣe pàtàkì |
| Àwọn ẹ̀rí zero-knowledge | Fi hàn pé àwọn Ìṣípò Owó tí a dáàbò bò bófin mu láì ṣí kúlẹ̀kúlẹ̀ payá | Ó sinmi lórí ètò ẹ̀rí àti àwọn àfojúsùn |
| Ìbámu kọ́kọ́rọ́ | Ó ń ran Àpò Owó lọ́wọ́ láti ṣe ìkọ̀kọ̀ dátà Ẹyọ-owó fún àwọn olùgbà | Ó nílò àyẹ̀wò pẹ̀lẹ́pẹ̀lẹ́ lábẹ́ àwòṣe ewu quantum |

Kọ̀ǹpútà quantum tó lágbára tó lè wu ọ̀pọ̀lọpọ̀ ètò ìfọwọ́sí tí a ń lò lónìí, títí kan àwọn ìfọwọ́sí elliptic-curve. Èyí ṣe pàtàkì nítorí ìfọwọ́sí ni ohun tó ń jẹ́ kí nẹ́tíwọ́ọ̀kì mọ̀ pé kọ́kọ́rọ́ tó tọ́ ló fún ní àṣẹ fún Ìṣípò Owó náà.

Àwọn iṣẹ́ hash yàtọ̀. Algoridimu Grover lè mú kí wíwá agbára lórí gbogbo àṣàyàn yára sí i, ṣùgbọ́n kò fọ́ àwọn iṣẹ́ hash lọ́nà tààrà bákan náà. Ìwọ̀n ààbò tó tóbi sí i lè ṣèrànwọ́.

## Kí Ni Ìkọ̀kọ̀ Lẹ́yìn Quantum?

Ìkọ̀kọ̀ lẹ́yìn quantum ni ìkọ̀kọ̀ tí a ṣe kí ó lè wà ní ààbò lọ́wọ́ àwọn kọ̀ǹpútà déédéé àti àwọn kọ̀ǹpútà quantum ọjọ́ iwájú.

Kò túmọ̀ sí pé ìkọ̀kọ̀ náà ń lo kọ̀ǹpútà quantum. Ó túmọ̀ sí pé ètò náà dá lórí àwọn ìṣòro ìṣirò líle mìíràn.

Ní 2024, NIST ṣe àgbéjáde àwọn ìlànà lẹ́yìn quantum àkọ́kọ́ tí a parí:

- **ML-KEM** fún ìdásílẹ̀ kọ́kọ́rọ́
- **ML-DSA** fún àwọn ìfọwọ́sí oní-nọ́ńbà
- **SLH-DSA** fún àwọn ìfọwọ́sí oní-nọ́ńbà tó dá lórí hash

Àwọn ìlànà wọ̀nyí jẹ́ ìṣẹ̀lẹ̀ pàtàkì, ṣùgbọ́n blockchain kò lè kàn yí algoridimu kan padà sí òmíràn lójijì. A gbọ́dọ̀ ronú nípa àwọn òfin Ìfohùnṣọ̀kan, Àpò Owó, hardware wallet, ìwọ̀n Ìṣípò Owó, Owó Nẹ́tíwọ́ọ̀kì, àti Àṣírí.

## Bí Ewu Quantum Ṣe Farahàn Lórí On-chain

Ọ̀nà tó rọrùn láti lóye ewu náà ni:

1. Olùlò kan ṣẹ̀dá méjìlá kọ́kọ́rọ́.
2. Kọ́kọ́rọ́ gbogbogbò tàbí dátà ìfọwọ́sí lè farahàn lórí on-chain.
3. Olùkọlù quantum ọjọ́ iwájú lè lo ohun gbogbogbò yẹn láti mọ kọ́kọ́rọ́ àṣírí náà.
4. Tí kọ́kọ́rọ́ yẹn bá ṣì ń ṣàkóso owó, owó náà lè wà nínú ewu.

Blockchain gbangba máa ń ṣí ọ̀pọ̀lọpọ̀ ìwífún payá nípa àpẹrẹ rẹ̀. Àwọn àdírẹ́sì, iye owó, àti ìjápọ̀ Ìṣípò Owó jẹ́ ohun gbogboogbò. Dátà kọ́kọ́rọ́ gbogbogbò tún lè hàn nígbà tí a bá ná owó.

Ìdí nìyẹn tí lílo àdírẹ́sì kan léraléra fi ń ṣe ìpalára. Lílo àdírẹ́sì kan léraléra fún àwọn olùwòran ní dátà sí i láti so pọ̀ lónìí, ó sì fún àwọn olùkọlù ọjọ́ iwájú ní àwọn ohun ìtàn sí i láti ṣe àyẹ̀wò.

## Kí Ni Ìyàtọ̀ Nípa Zcash?

Zcash ń ṣe àtìlẹ́yìn fún àwọn Ìṣípò Owó gbangba àti àwọn tí a dáàbò bò.

Zcash gbangba ń ṣiṣẹ́ bí lílo blockchain gbogbogbò irú ti Bitcoin. Àwọn àdírẹ́sì, iye owó, àti ìbáṣepọ̀ Ìṣípò Owó hàn gbangba.

Zcash tí a dáàbò bò yàtọ̀. Àwọn Ìṣípò Owó tí a dáàbò bò ń lo àwọn ẹ̀rí zero-knowledge kí nẹ́tíwọ́ọ̀kì lè ṣàyẹ̀wò pé Ìṣípò Owó kan tẹ̀lé àwọn òfin láì ṣí olùránṣẹ́, olùgbà, tàbí iye owó payá.

Èyí fún Zcash ní àǹfààní Àṣírí pàtàkì:

- A máa ń tẹ dátà Ìṣípò Owó tó kéré sí i jáde fún gbogbo ènìyàn láti rí.
- Àwọn olùlò kì í dá àwòrán ìsanwó gbogbogbò sílẹ̀ nígbà tí wọ́n bá ń lo ohun tí a dáàbò bò.
- Àwọn olùwòran ọjọ́ iwájú ní ìtàn owó gbogbogbò tó kéré sí i láti ṣe àyẹ̀wò.
- Ìṣàfihàn Àṣàyàn lè wáyé nípasẹ̀ viewing key dípò àkọsílẹ̀ tó máa ń jẹ́ gbogbogbò láti ìbẹ̀rẹ̀.

Ṣùgbọ́n Zcash tí a dáàbò bò kò túmọ̀ sí pé ó ní ààbò lẹ́yìn quantum láìsí ìsapá míì. Àwọn Púùlù tí a dáàbò bò ṣì dá lórí àwọn àfojúsùn ìkọ̀kọ̀. Àṣẹ láti ná owó, àwọn commitment Ẹyọ-owó, nullifier, àwọn ètò ẹ̀rí, ìṣàmìpamọ́, àti àwọn kọ́kọ́rọ́ Àpò Owó gbogbo wọn nílò àyẹ̀wò pẹ̀lẹ́pẹ̀lẹ́.

Àkótán rẹ̀:

> Lílo ohun tí a dáàbò bò dín ohun tí gbogbo ènìyàn lè rí kù, ṣùgbọ́n Zcash ṣì nílò àwọn Ìmúdójúìwọ̀n lẹ́yìn quantum tí a ronú dáadáa.

## Zcash Àwòrán Ewu

| Agbègbè | Àlàyé fún olùbẹ̀rẹ̀ | Àníyàn lẹ́yìn quantum |
| --- | --- | --- |
| Àwọn àdírẹ́sì gbangba | Àwọn àdírẹ́sì gbogbogbò àti àwòrán Ìṣípò Owó gbogbogbò | Ewu jọ ti àwọn blockchain gbangba mìíràn |
| Àṣẹ láti ná owó | Ẹ̀rí pé aṣẹ wà fún olùlò láti ná owó | Ó lè nílò láti rọ́pò tàbí ṣí lọ sí àwọn ètò ìfọwọ́sí tuntun |
| Àwọn Ẹyọ-owó tí a dáàbò bò | Àwọn àkọsílẹ̀ àṣírí nípa iye owó nínú àwọn Púùlù tí a dáàbò bò | Dìẹ̀ lára àwọn èròjà lè nílò àwọn àfojúsùn tuntun tàbí irinṣẹ́ ìgbàpadà |
| zk-SNARKs | Àwọn ẹ̀rí pé àwọn Ìṣípò Owó tí a dáàbò bò bófin mu | A nílò láti ṣe àyẹ̀wò àwọn àfojúsùn ètò ẹ̀rí |
| Ṣíṣàyẹ̀wò Àpò Owó | Bí Àpò Owó ṣe ń rí tí ó sì ń tú àwọn Ẹyọ-owó tí wọ́n gbà | A nílò láti ṣe àyẹ̀wò ìbámu kọ́kọ́rọ́ àti ìṣàmìpamọ́ Ẹyọ-owó |
| Ìṣípadà | Gbigbe owó sí ìkọ̀kọ̀ tó ní ààbò sí i | Ó gbọ́dọ̀ dènà pípadánù owó àti jíjá Àṣírí ní àkókò kan náà |

## Bí Zcash Ṣe Ń Múra Sílẹ̀

### Zcash Ní Ètò Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì

Zcash ti yí ìkọ̀kọ̀ rẹ̀ padà tẹ́lẹ̀. Sapling mú kí lílo àwọn Ìṣípò Owó tí a dáàbò bò rọrùn sí i. NU5 mú Orchard, Unified Addresses, àti Halo 2 wá.

Èyí ṣe pàtàkì nítorí imúrasílẹ̀ lẹ́yìn quantum kì í ṣe àtúnṣe sọ́fítíwè lẹ́sẹ̀ kan. Ó nílò àwọn Ìmúdójúìwọ̀n nẹ́tíwọ́ọ̀kì tí a ṣètò pọ̀, àwọn àyípadà sí Àpò Owó, àyẹ̀wò ààbò, àti àkókò fún àwọn olùlò láti ṣí lọ.

Àwọn Ìmúdójúìwọ̀n Zcash ti ìgbà àtijọ́ fi hàn pé ilé-iṣẹ́ náà ní ìrírí ṣíṣí kúrò nínú ìkọ̀kọ̀ àtijọ́ sí àwọn àpẹrẹ tuntun.

### Halo àti Orchard Dín Àwọn Àfojúsùn Àtijọ́ Kù

Halo 2 ni Orchard ń lò, Púùlù òde òní tí a dáàbò bò ti Zcash. Ìlọsíwájú pàtàkì kan ni pé Halo mú àìní trusted setup kúrò fún ètò ẹ̀rí Orchard.

Èyí kì í ṣe ohun kan náà bí ààbò lẹ́yìn quantum. Síbẹ̀ ó ṣe pàtàkì nítorí ó fi hàn pé Zcash lè rọ́pò àwọn èròjà ìkọ̀kọ̀ pàtàkì nígbà tí àwọn àpẹrẹ tó dára sí i bá wà.

### ZIP 2005 Dá Lórí Ìgbàpadà Ní Àkókò Quantum

Àkọlé ZIP 2005 ni “Ìgbàpadà Quantum ti Orchard.” Ó dábàá àwọn àyípadà tí a pinnu láti ran àwọn olùlò Orchard lọ́wọ́ láti gba owó padà tàbí ṣí lọ bí ìkọlù quantum sí àwọn àfojúsùn àtijọ́ bá di ohun tí a lè ṣe.

Ìgbàpadà kì í ṣe ohun kan náà bí ààbò lẹ́yìn quantum ní kíkún. Ó ní ààlà tó kéré sí i, ó sì ṣì wúlò:

- Ààbò lẹ́yìn quantum ní kíkún ń gbìyànjú láti dènà kí ìkọlù quantum lè ṣiṣẹ́.
- Ìgbàpadà ń fún àwọn olùlò olóòótọ́ ní ọ̀nà tó dára sí i tí ìkọ̀kọ̀ àtijọ́ kò bá ní ààbò mọ́.

Fún àwọn olùbẹ̀rẹ̀, ronú nípa èyí gẹ́gẹ́ bí ọ̀nà àbáyọ pàjáwìrì. Kò rọ́pò gbogbo ilé náà, ṣùgbọ́n ó ń ran àwọn ènìyàn lọ́wọ́ láti jáde kúrò nínú yàrá àtijọ́ láìléwu bí titiipa àtijọ́ bá sọ agbára nù.

Ironwood (NU6.3) gbé àwọn Ẹyọ-owó tí a lè gbà padà ní àkókò quantum jáde gẹ́gẹ́ bí afárá blockchain. Èyí fún ọ̀pọ̀ jù lọ àwọn oní ZEC tí a dáàbò bò ní ọ̀nà ìgbàpadà bí àwọn àfojúsùn elliptic-curve kò bá ní ààbò mọ́, nígbà tí a ń ṣe àgbékalẹ̀ àwọn àpẹrẹ lẹ́yìn quantum tó máa wà fún àkókò pípẹ́ sí i.

### Bonsai: NEAR-Àmì-ìfọwọ́sí Kíríptógíràfì lẹ́yìn quantum fún Púùlù Gbangba

Ní ìbẹ̀rẹ̀ Oṣù Kejìlá 2026, Zakura (project Nódù Kíkún Zcash tí Project Tachyon àti Valar Group ṣe àgbékalẹ̀) ṣe àgbékalẹ̀ **Bonsai**, ètò ìfọwọ́sí lẹ́yìn quantum tí a dábàá ní pàtó fún Púùlù gbangba ti Zcash.

Bonsai jẹ́ àyípadà ààbò 160-bit ti ìdílé àwọn ìfọwọ́sí tó dá lórí hash ti SPHINCS (àmì ìdánimọ̀ ìmọ̀-ẹ̀rọ ZPQ-SHA2-160). A ṣe é lórí àwọn èrò inú ìlànà SLH-DSA ti NIST (FIPS 205), ṣùgbọ́n a ṣàtúnṣe àwọn pàrámítà rẹ̀ fún lílo lórí blockchain. Àwọn ohun pàtàkì rẹ̀ ni:

- Ìwọ̀n kọ́kọ́rọ́ gbogbogbò: 40 byte
- Ìwọ̀n ìfọwọ́sí: 7,812 byte (ó tó ìdajì ìwọ̀n díẹ̀ lára àwọn àkójọpọ̀ pàrámítà tó jọra tí a ṣe ìwọ̀n rẹ̀)
- Iṣẹ́ ìfọwọ́sí tó ṣeé lò lórí hardware wallet àti ẹ̀rọ alágbèéká
- Àwòṣe méjì: àwòṣe déédéé tó yẹ fún àwọn olùlò ojoojúmọ́ àti hardware wallet (tí ó ṣe àtìlẹ́yìn fún nǹkan bíi mílíọ̀nù àwọn ìfọwọ́sí fún kọ́kọ́rọ́ kọ̀ọ̀kan) àti àwòṣe ìwọ̀n gíga fún àwọn ilé paṣípààrọ̀, àwọn Púùlù mining, àti àwọn iṣẹ́ tó jọ wọ́n

Zakura sọ pé ète wọn ni láti gbé Bonsai jáde sí Zcash láàárín ọ̀sẹ̀ díẹ̀. Ní ọjọ́ ìkéde náà, wọ́n ròyìn pé ìfohùnṣọ̀kan gbòòrò wà láàárín àwọn onímọ̀ ẹ̀rọ àti àwọn onímọ̀ ìkọ̀kọ̀ káàkiri ilé-iṣẹ́ náà láti fi ètò irú ti SPHINCS bíi Bonsai sí iṣẹ́ ní Oṣù Kejìlá 2026.

**Àwọn àkíyèsí pàtàkì nípa ipò rẹ̀**: Bonsai jẹ́ àbá ìwádìí lọ́wọ́lọ́wọ́. Ní ìbẹ̀rẹ̀ Oṣù Kejìlá 2026, kò tíì ní ẹ̀rí ààbò àdáṣe, àyẹ̀wò òmìnira láti òde, ZIP, tàbí gíga ìmúṣiṣẹ́. Kódà lẹ́yìn tí a bá fi í sí iṣẹ́, àwọn oní owó gbangba yóò ní láti gbé owó lọ sí àwọn àdírẹ́sì tuntun tí Bonsai dáàbò bo fúnra wọn; Ìmúdójúìwọ̀n náà kò dáàbò bo àwọn owó gbangba tó ti wà tẹ́lẹ̀ láìsí ìsapá wọn.

Bonsai ń kojú ewu Púùlù gbangba (àwọn ìfọwọ́sí elliptic-curve) ní àkókò tó kúkúrú díẹ̀. Kò kan àwọn Ìṣípò Owó tí a dáàbò bò.

### Epoch: Ìkọ̀kọ̀ Lẹ́yìn Quantum Fún Zcash Tí A Dààbò Bò Ní Àkókò Gígùn

Ní Oṣù Kẹwàá 2026, Shielded Labs kéde **Epoch**, Project ìwádìí àti iṣẹ́ ẹ̀rọ pàtó kan láti ṣe àgbékalẹ̀ ìkọ̀kọ̀ lẹ́yìn quantum tó ti ṣetán fún iṣẹ́ gidi, tó ní ìdánilójú gíga, fún Zcash.

Ète Epoch ni láti mú kí Zcash wà ní ààbò lọ́jọ́ iwájú lòdì sí ìṣirò quantum, AI tó túbọ̀ lágbára sí i, àwọn agbékòró tó ní ọgbọ́n, àti àwọn ìjọba ọ̀tá. Project náà fẹ́ ní ìmúṣẹ ìkọ̀kọ̀ tó ṣetán fún iṣẹ́ gidi ní òpin 2027, tó pèsè ó kéré tán 128 bit ààbò fún ìkọ̀kọ̀ àti ìpéye, tó dá lórí àwọn àfojúsùn díẹ̀ tí a lóye dáadáa, tí ó sì ní ìjẹ́rìí fọ́ọ̀mù. A pinnu rẹ̀ láti ṣàfikún iṣẹ́ mìíràn (pẹ̀lú Project Tachyon) àti láti mú kí àìdánilójú nípa àkókò ìṣẹ̀lẹ̀ quantum má ṣe kan owó àti Àṣírí àwọn olùlò Zcash ní pàtàkì.

Ẹgbẹ́ ìkọ̀kọ̀ Epoch ní Ulrich Haböck (Olórí Onímọ̀ Ìkọ̀kọ̀), Luke Edwards, àti Suyash Bagad.

### Project Tachyon Fojú Sí Àwọn Ìlọsíwájú Ìlànà Pípúpọ̀

Project Tachyon jẹ́ Ìmúdójúìwọ̀n Zcash tí a dábàá, tó dá lórí ìwọ̀n, ìmúdójúìwọ̀n, àti bí ipò ṣe ń dàgbà. Ojú òpó gbogbogbò rẹ̀ sọ pé àbá náà fẹ́ dín ìwọ̀n àwọn Ìṣípò Owó kù, dín bí ipò olùfọwọ́sí ṣe ń dàgbà kù, kí ó sì ní Àṣírí lẹ́yìn quantum ní kíkún gẹ́gẹ́ bí àbájáde kejì.

Nítorí Tachyon jẹ́ àbá, ó ṣì sinmi lórí iṣẹ́ ẹ̀rọ, àyẹ̀wò, àti ìfọwọ́sí láti ọ̀dọ̀ àwùjọ kí a tó mú un ṣiṣẹ́. Ó dára jù láti lóye rẹ̀ gẹ́gẹ́ bí ara ìwádìí àti ìtọ́sọ́nà Ìmúdójúìwọ̀n tí Zcash ń tẹ̀ lé, kì í ṣe gẹ́gẹ́ bí ẹ̀yà ara tí àwọn olùlò ti ní lónìí.

### Ìwádìí àti Àwọn Ìlànà Ń Tẹ̀ Síwájú

Ayé ìkọ̀kọ̀ tó gbòòrò tún ń tẹ̀ síwájú. Àwọn ìlànà lẹ́yìn quantum ti NIST fún àwọn tó ń mú ètò ṣiṣẹ́ ní àwọn èròjà ìkọ́lé tó lágbára sí i fún ìfọwọ́sí àti ìdásílẹ̀ kọ́kọ́rọ́. Àwọn olùwádìí zero-knowledge ń bá a lọ láti kẹ́kọ̀ọ́ àwọn ètò ẹ̀rí tó lè fara da àwọn àfojúsùn quantum.

Zcash lè jàǹfààní nínú iṣẹ́ yẹn, ṣùgbọ́n ó ṣì ní láti mú un bá blockchain tó ń dáàbò bo Àṣírí mu.

## Àwọn Ọ̀nà Ìmúdójúìwọ̀n Ọjọ́ Iwájú Tó Ṣeé Ṣe

### Àṣẹ Lẹ́yìn Quantum Láti Ná Owó

Zcash lè nílò àṣẹ láti ná owó ní ọjọ́ iwájú tí kò sinmi lórí àwọn ètò ìfọwọ́sí tí quantum lè fọ́.

Èyí lè lo àwọn ìfọwọ́sí lẹ́yìn quantum, àwọn ìfọwọ́sí àdàpọ̀, tàbí àpẹrẹ mìíràn. Àpẹrẹ àdàpọ̀ máa ń lo àwọn àyẹ̀wò ìbílẹ̀ àti lẹ́yìn quantum ní àkókò ìyípadà kan, kí ètò náà má bàa sinmi lórí àfojúsùn kan ṣoṣo.

Ìṣòro náà ni ìwọ̀n àti iye owó. Àwọn ìfọwọ́sí lẹ́yìn quantum lè tóbi ju àwọn ìfọwọ́sí òde òní lọ, èyí tó ní ipa lórí ìwọ̀n Ìṣípò Owó, agbára ìfiránṣẹ́, Owó Nẹ́tíwọ́ọ̀kì, Àpò Owó alágbèéká, àti hardware wallet.

Bonsai jẹ́ àpẹẹrẹ tó ṣeé fọwọ́ kàn fún ọ̀nà yìí ní àkókò kúkúrú, tí a fi sí Púùlù gbangba: ètò ìfọwọ́sí tó dá lórí hash tí a ṣe fún ìfọwọ́sí tó ṣeé lò lórí hardware wallet àti fún ìwọ̀n ìfọwọ́sí tó bójú mu lórí on-chain.

### Àwọn Ọ̀nà Ìkọ́lé Àdírẹ́sì àti Kọ́kọ́rọ́ Tuntun

Ìkọ̀kọ̀ tuntun sábà máa ń nílò àwọn kọ́kọ́rọ́ àti àdírẹ́sì tuntun. Àwọn olùlò yóò nílò ọ̀nà tó ṣe kedere láti ṣí kúrò nínú àwọn ọ̀nà ìkọ́lé àtijọ́ sí àwọn ọ̀nà ìkọ́lé tó ní ààbò sí i.

Ìṣípadà náà gbọ́dọ̀ rọrùn nínú Àpò Owó. Kò yẹ kí ọ̀pọ̀ jù lọ àwọn olùlò nílò láti lóye gbogbo kúlẹ̀kúlẹ̀ ìkọ̀kọ̀ kí wọ́n tó lè wà ní ààbò.

### Ìṣípadà Tí Ó Ń Dáàbò Bo Àṣírí

Ìṣípadà ṣe pàtàkì gan-an fún Zcash. Bí ọ̀pọ̀lọpọ̀ olùlò bá gbé owó kúrò nínú àwọn Púùlù àtijọ́ sí àwọn Púùlù tuntun ní àwọn àpẹẹrẹ tó hàn gbangba, ìṣípadà náà fúnra rẹ̀ lè ṣí ìwífún payá.

Ètò ìṣípadà tó dára gbọ́dọ̀ dáàbò bo:

- Owó olùlò
- Àṣírí olùlò
- Ìbámu Àpò Owó
- Àtìlẹ́yìn àwọn ilé paṣípààrọ̀
- Àtìlẹ́yìn hardware wallet
- Ààbò Ìfohùnṣọ̀kan nẹ́tíwọ́ọ̀kì

### Àyẹ̀wò Ètò Ẹ̀rí Lẹ́yìn Quantum

Rírí àwọn ìfọwọ́sí tuntun kò tó. Àpẹrẹ tí a dáàbò bò ti Zcash tún dá lórí àwọn ẹ̀rí zero-knowledge àti commitments.

Iṣẹ́ ọjọ́ iwájú lè nílò àyẹ̀wò tàbí ríròpò:

- Àwọn àfojúsùn zk-SNARK
- Àwọn commitment polynomial
- Àwọn hash ìpèníjà Fiat-Shamir
- Àwọn commitment Ẹyọ-owó
- Ṣíṣe nullifier
- Àwọn àfojúsùn igi Merkle
- Ìṣàmìpamọ́ Ẹyọ-owó àti bí viewing key ṣe ń ṣiṣẹ́

Dìẹ̀ lára àwọn èròjà lè yẹ kí a lò pẹ̀lú àwọn pàrámítà tí a túnṣe. Àwọn mìíràn lè nílò àpẹrẹ tuntun. Àwọn iṣẹ́ bíi Epoch dá lórí àwọn ìpèníjà tí ó ní í ṣe pẹ̀lú ohun tí a dáàbò bò fún àkókò gígùn.

## Àwọn Àpẹẹrẹ Fún Olùbẹ̀rẹ̀

### Àpẹẹrẹ 1: Titiipa Àtijọ́

Fojú inú wo àpótí ìṣúra kan tó ní titiipa tó lágbára lónìí. Irinṣẹ́ tuntun tí wọ́n ṣe ní ọjọ́ iwájú lè ṣí titiipa àtijọ́ yẹn kíákíá.

Ìkọ̀kọ̀ lẹ́yìn quantum dà bí fífi titiipa tuntun sípò èyí tó ní àpẹrẹ tí a kò retí pé irinṣẹ́ tuntun yóò lè fọ́.

Fún blockchain, ríròpo titiipa náà ṣòro nítorí gbogbo Àpò Owó, nódù, ilé paṣípààrọ̀, àti ẹ̀rọ hardware gbọ́dọ̀ lóye àpẹrẹ tuntun náà.

### Àpẹẹrẹ 2: Àpótí Ẹ̀rí Ìsanwó Gbogbogbò

Dátà blockchain gbangba dà bí fífi gbogbo ẹ̀rí ìsanwó sínú àpótí gbogbogbò títí láé. Bí kò tilẹ̀ sí ẹni tó lè ka gbogbo àpẹẹrẹ rẹ̀ lónìí, àwọn irinṣẹ́ ọjọ́ iwájú lè mọ̀ sí i lọ́jọ́ iwájú.

Zcash tí a dáàbò bò ń gbìyànjú láti yẹra fún títẹ àwọn ẹ̀rí ìsanwó wọ̀nyẹn jáde láti ìbẹ̀rẹ̀. Èyí ń ran Àṣírí fún àkókò gígùn lọ́wọ́, ṣùgbọ́n a ṣì gbọ́dọ̀ ṣe àyẹ̀wò titiipa tó ń dáàbò bo ètò tí a dáàbò bò fún ọjọ́ iwájú quantum.

### Àpẹẹrẹ 3: Ètò Ọ̀nà Àbáyọ

Ìgbàpadà dà bí ṣíṣe ètò ọ̀nà àbáyọ kí iná tó ṣẹlẹ̀. O nírètí pé o kò ní nílò rẹ̀, ṣùgbọ́n ó láàbò pọ̀ sí i láti ṣe é ní kùtùkùtù dípò nígbà pàjáwìrì.

ZIP 2005 bá èrò yìí mu fún àwọn Ẹyọ-owó Orchard.

## Ohun Tí Àwọn Olùlò Lè Ṣe Lónìí

Kò sí ìdí tí àwọn olùlò fi yẹ kí wọ́n bẹ̀rù. Àwọn kọ̀ǹpútà quantum gbogbogbò tó tóbi tó láti fọ ìkọ̀kọ̀ blockchain tí a ti fi sí iṣẹ́ kò sí lónìí.

Síbẹ̀, àwọn ìṣe tó dára ṣì ń ṣèrànwọ́:

- Bí ó bá ṣeé ṣe, lo Zcash tí a dáàbò bò.
- Má ṣe tún lo àdírẹ́sì kan.
- Máa ṣe àtúnṣe Àpò Owó.
- Máa tẹ̀lé àwọn ìkéde Ìmúdójúìwọ̀n nẹ́tíwọ́ọ̀kì Zcash.
- Máa ṣọ́ra fún ZIP àti ìtọ́sọ́nà Àpò Owó nípa ìgbàpadà tàbí ìṣípadà.
- Má ṣe rò pé iṣẹ́ gbangba ní Àṣírí.
- Má ṣe gbé owó lọ nítorí ọ̀rọ̀ tí kò dájú; dúró de ìtọ́sọ́nà tó ṣe kedere láti ọ̀dọ̀ àwọn Olùdàgbàsókè Sọ́fítíwè Zcash àti àwọn ẹgbẹ́ Àpò Owó tí a fọkàntán.

## Àwọn Ìpèníjà

Ìmúdójúìwọ̀n lẹ́yìn quantum ṣòro fún gbogbo blockchain.

Àwọn ìpèníjà tí ó wọ́pọ̀ ni:

- Àwọn kọ́kọ́rọ́ àti ìfọwọ́sí tó tóbi sí i
- Àwọn Ìṣípò Owó tó tóbi sí i
- Owó ìfìdí múlẹ̀ tó ga sí i
- Lílo agbára ìfiránṣẹ́ tó pọ̀ sí i
- Àwọn àyẹ̀wò ààbò tuntun
- Àtìlẹ́yìn hardware wallet
- Iṣẹ́ Àpò Owó alágbèéká
- Ìṣọ̀kan àwọn ilé paṣípààrọ̀ àti ìtọ́jú owó
- Jíjá Àṣírí nígbà ìṣípadà
- Ìfohùnṣọ̀kan àwùjọ lórí àwọn àyípadà Ìfohùnṣọ̀kan

Fún Zcash, apá tó nira jù kì í ṣe mímú kí owó ṣì ṣeé ná nìkan. Apá tó nira ni mímú kí owó ṣì ṣeé ná nígbà tí a ń pa Àṣírí tí ó sọ Zcash yàtọ̀ mọ́.

## Àkótán

Àwọn kọ̀ǹpútà quantum lè halẹ̀ sí díẹ̀ lára ìkọ̀kọ̀ tí blockchain ń lò ní ọjọ́ iwájú. Ìkọ̀kọ̀ lẹ́yìn quantum ni ìdáhùn fún àkókò gígùn, ṣùgbọ́n a gbọ́dọ̀ fi í sí iṣẹ́ pẹ̀lú ìṣọ́ra.

Zcash kò tíì ní ààbò lẹ́yìn quantum ní kíkún lónìí. Síbẹ̀, Zcash ní àwọn agbára tó wúlò: àwọn Ìṣípò Owó tí a dáàbò bò dín ohun tí gbogbo ènìyàn lè rí kù, nẹ́tíwọ́ọ̀kì náà ní ìtàn àwọn Ìmúdójúìwọ̀n ìkọ̀kọ̀, àti pé ìwádìí àti àwọn àbá lọ́wọ́lọ́wọ́—pẹ̀lú ZIP 2005 / ìgbàpadà Ironwood, àbá ìfọwọ́sí gbangba Bonsai, Project Tachyon, àti Project Epoch—ti ń múra sílẹ̀ fún àwọn ewu quantum ọjọ́ iwájú.

Fún àwọn olùbẹ̀rẹ̀, èrò pàtàkì náà rọrùn: Àṣírí lónìí dín dátà ọjọ́ iwájú tí a lè rí kù, àwọn Ìmúdójúìwọ̀n tó ní ìṣọ́ra sì lè ran Zcash lọ́wọ́ láti lọ sí ààbò tó lágbára sí i ní àsìkò quantum láì fi ìrọ̀rùn lílo rúbọ.

## Àwọn Ojúewé Tó Jọmọ́

- [Ṣé Zcash Lẹ́yìn Quantum?](/zcash-tech/is-zcash-post-quantum) - Ohun tí Ironwood ti yí padà, ohun tí kò tíì ní ààbò, àti tábìlì ipò tó ní ọjọ́
- [Àwọn Púùlù Tí A Dààbò Bò](/using-zcash/shielded-pools) - Bí àwọn Ìṣípò Owó Zcash tí a dáàbò bò ṣe ń dáàbò bo kúlẹ̀kúlẹ̀ Ìṣípò Owó
- [Halo](/zcash-tech/halo) - Ètò ẹ̀rí Zcash láìsí trusted setup
- [ZKP àti zk-SNARKs](/zcash-tech/zk-snarks) - Bí àwọn ẹ̀rí zero-knowledge ṣe ń ṣiṣẹ́ ní Zcash
- [Viewing Key](/zcash-tech/viewing-keys) - Bí Ìṣàfihàn Àṣàyàn ṣe ń ṣiṣẹ́ fún Zcash tí a dáàbò bò
- [Zcash Àwọn Dúkìá Tí A Dààbò Bò](/zcash-tech/zcash-shielded-assets) - Àwọn dúkìá ọjọ́ iwájú tí a dáàbò bò àti àtìlẹ́yìn dúkìá aládàáni

## Àwọn Ìtọ́kasí

- [NIST: Àwọn ìlànà ìkọ̀kọ̀ lẹ́yìn quantum àkọ́kọ́ tí a parí](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- [Project Ìkọ̀kọ̀ Lẹ́yìn Quantum ti NIST](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [ZIP 2005: Ìgbàpadà Quantum ti Orchard](https://zips.z.cash/zip-2005)
- [Project Tachyon](https://tachyon.z.cash/)
- [Bonsai (àbá Zakura)](https://bonsai.zakura.com/)
- [Epoch: Ìkọ̀kọ̀ Tí Yóò Wà Ní Ààbò Ọjọ́ Iwájú fún Zcash (Shielded Labs)](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)
- [Sipesifikesonu Ìlànà Zcash](https://zips.z.cash/protocol/protocol.pdf)
- [Ìwé Halo 2](https://zcash.github.io/halo2/)
