<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Bonsai, Ní Ìrọ̀rùn

## Ní ṣókí

- **Bonsai** jẹ́ ètò Àmì-ìfọwọ́sí Kíríptógíràfì tuntun tí a dábàá fún àwọn Àdírẹ́sì Kírípítò **Gbangba** ti Zcash Zcash, apá gbogbogbòò rẹ̀ tó ń ṣiṣẹ́ bí Bitcoin.
- A kọ́ ọ́ láti inú àwọn iṣẹ́ ìṣirò hash SHA-2 nìkan. Àwọn olùṣèwádìí kò mọ ọ̀nà quantum kankan tó lè fọ́ hash tó dára ní kíákíá.
- Lórí Ledger Nano S Plus, ó ń ṣe ìfọwọ́sí ní nǹkan bí ìṣẹ́jú-àáyá 24, àmì-ìfọwọ́sí kọ̀ọ̀kan sì gba bááìtì 7,812.
- Ẹgbẹ́ Zakura tẹ ìwé rẹ̀ jáde ní ọjọ́ 3 Oṣù Kejìlá, 2026, pẹ̀lú ète láti mú un jáde láàárín ọ̀sẹ̀ díẹ̀. Kò tíì sí ọjọ́ ìmúṣiṣẹ́ tí a yàn.
- ZEC Tí a dáàbò bò ní ètò tirẹ̀: Púùlù Ironwood ń ṣẹ̀dá àwọn Ẹyọ-owó tó lè lọ sínú ìlànà post-quantum ọjọ́ iwájú.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Fún ta ni èyí?

- Àwọn tuntun tí wọ́n rí “Zcash tó lè kojú quantum” nínú ìròyìn, tí wọ́n sì fẹ́ ìtumọ̀ kúkúrú rẹ̀
- Ẹnikẹ́ni tó ní ZEC nínú àwọn Àdírẹ́sì Kírípítò Gbangba tàbí lórí hardware wallet
- Àwọn akọ̀wé àti alákóso àwùjọ tó nílò ojúewé kan ṣoṣo láti tọ́ka sí

<br/>

## Títì pẹ̀lú ihò kọ́kọ́rọ́ tó hàn gbangba

Gbogbo Ìsanwó kírípítò ní Àmì-ìfọwọ́sí Kíríptógíràfì oní-nọ́ńbà. Ó fi hàn pé ẹni tó ni àwọn ẹyọ owó náà fọwọ́ sí Ìsanwó náà.

Àdírẹ́sì Kírípítò Gbangba Zcash máa ń tọ́jú hash kọ́kọ́rọ́ gbogbogbòò rẹ. Kọ́kọ́rọ́ gbogbogbòò fúnra rẹ̀ máa ń fara sin títí o fi ná owó láti inú Àdírẹ́sì náà. Ní àkókò yẹn, ó máa ń hàn lórí blockchain kí gbogbo ènìyàn lè rí i.

Àwọn Àmì-ìfọwọ́sí Gbangba lóde òní ń lo ìṣirò elliptic-curve. Kọ̀ǹpútà déédéé yóò nílò àkókò gígùn tí kò ṣeé ṣe láti ṣiṣẹ́ sẹ́yìn láti inú kọ́kọ́rọ́ gbogbogbòò dé kọ́kọ́rọ́ àdáni. Kọ̀ǹpútà quantum ńlá kan lè ṣe é yára púpọ̀ sí i pẹ̀lú ọ̀nà kan tí a ń pè ní algorithm Shor. Irú ẹ̀rọ bẹ́ẹ̀ kò sí lónìí. Bí ẹ̀rọ kan bá farahàn lọ́jọ́ kan, àwọn Àdírẹ́sì tó ti ṣí kọ́kọ́rọ́ gbogbogbòò wọn payá ni yóò kọ́kọ́ dojú kọ ewu.

<br/>

## Ẹ̀rọ ìdàpọ̀ ọ̀nà kan ṣoṣo

Bonsai ń lo iṣẹ́ hash gẹ́gẹ́ bí ohun ìkọ́lé kan ṣoṣo. Hash ń ṣiṣẹ́ bí ẹ̀rọ ìdàpọ̀. A máa ń fi èso sínú rẹ̀, smoothie sì máa ń jáde lẹ́yìn ìṣẹ́jú-àáyá kan. Kò sí ẹni tó lè yí smoothie náà padà sí irú èso kan náà.

Àwọn Àmì-ìfọwọ́sí tó dá lórí hash jẹ́ èrò tí a ti kẹ́kọ̀ọ́ dáadáa. Ní Oṣù Kẹjọ 2024, NIST, ilé-iṣẹ́ ìlànà ìwọ̀n ti Amẹ́ríkà, fọwọ́sí ọ̀kan tí a ń pè ní SLH-DSA (FIPS 205). Ó jẹ́ ara ìdílé àwọn àwòrán tí a ń pè ní SPHINCS, Bonsai sì jẹ́ ọ̀kan nínú ìdílé kan náà. Nínú rẹ̀, Àmì-ìfọwọ́sí Bonsai jẹ́ àkójọpọ̀ àwọn igi kéékèèké tí a fi hash ṣe, èyí tó bá orúkọ náà mu.

<br/>

## Igi kékeré, gbòǹgbò tó lágbára

Lórí hardware wallet, àwọn ètò SLH-DSA tó jẹ́ ìlànà bóṣewa máa ń lọ díẹ̀díẹ̀ tàbí wọ́n máa ń wúwo. Zakura ṣe àtúnṣe àwọn pàrámítà fún lílò blockchain: ìpele ààbò bíiti 160 tó máa wà ní ààbò fún ọ̀pọ̀ ọdún, àwọn Àmì-ìfọwọ́sí kéékèèké, ìfọwọ́sí tí hardware wallet lè ṣe, àti àwọn àyẹ̀wò olówó poku fún gbogbo nódù.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Ìwọ̀n Àmì-ìfọwọ́sí | bááìtì 7,812 | bááìtì 16,224 |
| Ìfọwọ́sí lórí Ledger Nano S Plus (ìgbìyànjú 9 nínú 10) | nǹkan bí ìṣẹ́jú-àáyá 24 | ó fẹ́rẹ̀ẹ́ tó ìṣẹ́jú 11 |
| Iṣẹ́ tí nódù nílò láti ṣe àyẹ̀wò | ìgbà 4 díẹ̀ sí i | ìwọ̀n ìfiwéra |

### Àpẹẹrẹ méjì, ọ̀nà ìṣètò kan

- Ìlànà déédéé jẹ́ fún fóònù àti hardware wallets. Kọ́kọ́rọ́ kan lè ṣe ìfọwọ́sí tó tó mílíọ̀nù 2.9.
- Ìlànà ìwọ̀n gíga jẹ́ fún àwọn ilé paṣípààrọ̀, àwọn Púùlù mining àti àwọn sẹ́fà míì tó ń ṣiṣẹ́ púpọ̀. Kọ́kọ́rọ́ kan lè ṣe ìfọwọ́sí tó tó mílíọ̀nù 462, sẹ́fà kan sì máa ń ṣe ìfọwọ́sí ní nǹkan bí ìṣẹ́jú-àáyá 0.14.

Àwọn ìlànà méjèèjì ń mú Àmì-ìfọwọ́sí bááìtì 7,812 kan náà jáde. Kọ́kọ́rọ́ kọ̀ọ̀kan ní ààlà iye Àmì-ìfọwọ́sí tirẹ̀, gbogbo Àmì-ìfọwọ́sí tó wà lábẹ́ ààlà yẹn sì máa ń pa ìpele ààbò bíiti 160 mọ́ ní kíkún. Fún ènìyàn kan, Àmì-ìfọwọ́sí mílíọ̀nù 2.9 ju iye Ìsanwó gbogbo ayé rẹ̀ lọ.

<br/>

## Kí ló ṣẹlẹ̀ sí ZEC Tí a dáàbò bò?

Bonsai kan àwọn Àdírẹ́sì Kírípítò Gbangba nìkan. ZEC Tí a dáàbò bò ń tẹ̀lé ọ̀nà ọ̀tọ̀.

Ìmúdójúìwọ̀n [Ironwood](/zcash-tech/ironwood) ṣiṣẹ́ ní ọjọ́ 28 Oṣù Keje, 2026. A máa ń dá owó tuntun nínú Púùlù Ironwood sílẹ̀ gẹ́gẹ́ bí Ẹyọ-owó tí a lè gba padà lábẹ́ quantum. Bí ó bá di dandan láti pa ìlànà elliptic-curve lọ́wọ́lọ́wọ́, a lè gbé àwọn Ẹyọ-owó wọ̀nyí sínú ìlànà post-quantum ọjọ́ iwájú.

<br/>

## Ìdí tí ó fi jẹ́ báyìí

A tẹ Bonsai jáde ní ọjọ́ kan lẹ́yìn tí Àjọ Ààbò Orílẹ̀-èdè Amẹ́ríkà rọ àwọn ènìyàn láti yára gbé cryptography post-quantum kalẹ̀. Zakura gbero láti mú un jáde láàárín ọ̀sẹ̀ díẹ̀, kí àwọn olùlò Gbangba lè ní àṣàyàn tó lè kojú quantum tipẹ́ ṣáájú kí kọ̀ǹpútà quantum ńlá kan tó wà.

<br/>

## Àṣìṣe tó wọ́pọ̀

- **“Bonsai mú kí gbogbo Zcash di post-quantum.”** Ó kan àwọn Àdírẹ́sì Kírípítò Gbangba. ZEC Tí a dáàbò bò ní ètò tirẹ̀ nípasẹ̀ Ironwood.
- **“Àwọn kọ̀ǹpútà quantum lè jí ZEC lónìí.”** Kò tíì sí ẹ̀rọ tó lè ṣe èyí. Bonsai jẹ́ ìmúrasílẹ̀.
- **“Bonsai ti bẹ̀rẹ̀ iṣẹ́.”** A dábàá rẹ̀ ní ọjọ́ 3 Oṣù Kejìlá, 2026. Máa ṣọ́ ọjọ́ ìmúṣiṣẹ́ àti àtìlẹ́yìn láti ọ̀dọ̀ Àpò Owó.
- **“Èyí ni ìwé ìwádìí Bonsai láti ọ̀dọ̀ Commonware.”** Ìwé ìwádìí 2026 kan tí àkọlé rẹ̀ jẹ́ “Bonsai: Ìsanwó Àdáni Tó Lè Gbéga Sórí Iwọ̀n” ní orúkọ kan náà, ó sì ṣàpèjúwe ètò ọ̀tọ̀.
- **“Ààlà iye Àmì-ìfọwọ́sí túmọ̀ sí pé àwọn kọ́kọ́rọ́ kò lágbára.”** Ààlà náà jẹ́ apá kan nínú àwòrán náà. Gbogbo Àmì-ìfọwọ́sí tó wà lábẹ́ rẹ̀ máa ń pa ààbò bíiti 160 mọ́.

<br/>

## Bí o ṣe lè lò ó

1. Pa owó ìpamọ́ fún ìgbà pípẹ́ mọ́ ní ipò Tí a dáàbò bò[](/using-zcash/shielded-pools). Owó tuntun nínú Púùlù Ironwood ti ń lo ìṣètò tí a lè gba padà lábẹ́ quantum.
2. Bí o bá ń lo àwọn Àdírẹ́sì Kírípítò Gbangba, yan Àpò Owó tó máa ń fi owó àbò rẹ ránṣẹ́ sí Àdírẹ́sì tuntun lẹ́yìn ìnáwó kọ̀ọ̀kan. Àdírẹ́sì tí kò tíì ná owó rí máa ń pa kọ́kọ́rọ́ gbogbogbòò rẹ̀ mọ́.
3. Nígbà tí Bonsai bá ṣiṣẹ́, ṣe àtúnṣe Àpò Owó rẹ àti firmware hardware wallet rẹ, kí o sì tẹ̀lé àwọn ìgbésẹ̀ ìmúdójúìwọ̀n Àpò Owó náà.

<br/>

## Àwọn ohun èlò ìtọ́kasí

- [Zakura: Bonsai, Àmì-ìfọwọ́sí post-quantum fún Zcash Gbangba](https://bonsai.zakura.com/)
- [CoinDesk: Àwọn Olùdàgbàsókè Sọ́fítíwè Zcash tò láti ṣe ìmúdójúìwọ̀n Bonsai tó lè kojú quantum (Oṣù Kejìlá 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Àwọn Olùdàgbàsókè Sọ́fítíwè Zcash kéde Bonsai (Oṣù Kejìlá 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood ìwé: Agbára láti Gba Padà Lábẹ́ Quantum](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [Ìlànà FIPS NIST 205: Ìlànà Àmì-ìfọwọ́sí Oní-nọ́ńbà Tó Dá Lórí Hash Láìsí Ìpamọ́ Ipò (Oṣù Kẹjọ 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Àwọn ojúewé tó jọmọ́

- [Ààbò Post-Quantum nínú Zcash](/zcash-tech/post-quantum-security)
- [Ṣé Zcash jẹ́ Post-Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura Nódù](/zcash-tech/zakura-node)
- [Iṣẹ́ Tachyon](/zcash-tech/project-tachyon)
- [Àwọn Púùlù Tí a dáàbò bò](/using-zcash/shielded-pools)
