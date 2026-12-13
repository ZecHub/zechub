[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Namada Protocol

Namada jẹ́ blockchain Layer 1 proof-of-stake tí a ṣe fún Àṣírí (privacy) láàárín àwọn chain, láìka dúkìá sí. A lè gbé gbogbo dúkìá tó bá dé Namada, yálà ó ṣeé pín sí wẹ́wẹ́ tàbí kò ṣeé pín, kọjá Púùlù (pool) kan ṣoṣo tí a pín, Púùlù Tí a dáàbò bò (shielded) tí ó ń lo ẹ̀yà tí a mú sunwọ̀n sí i ti àpẹẹrẹ Zcash Sapling.

> **Ipò.** Mainnet Namada bẹ̀rẹ̀ iṣẹ́ ní Oṣù Kejìlá 2024. Àjọṣepọ̀ pẹ̀lú Zcash tí a ṣàpèjúwe ní ìsàlẹ̀ bẹ̀rẹ̀ gẹ́gẹ́ bí àbá ní 2023. Sísan dúkìá ọ̀fẹ́ Tí a dáàbò bò láàárín ZEC àti NAM ṣì ń wà nínú ìlànà ìpinnu ní àwọn ìjíròrò Zcash Community Forum ní 2025 àti 2026, a kò sì tíì fìdí rẹ̀ múlẹ̀ pé afárá blockchain láàárín Zcash àti Namada ti bẹ̀rẹ̀ iṣẹ́. Ṣàyẹ̀wò [forum](https://forum.zcashcommunity.com) àti [namada.net](https://namada.net/blog) kí o tó gbẹ́kẹ̀ lé èyíkéyìí nínú wọn.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Bí àṣírí rẹ ṣe ń ṣiṣẹ́

Namada ń lo **Púùlù Àwọn Dúkìá Púpọ̀ Tí a dáàbò bò (Multi-Asset Shielded Pool (MASP))**, ẹ̀yà tí a mú sunwọ̀n sí i ti àyíká Zcash Sapling. Gbogbo dúkìá tí a ṣe àtìlẹ́yìn fún, títí kan àwọn NFT tí a gbé kọjá afárá Ethereum, ATOM àti NAM, ń lo àkójọpọ̀ kan náà tí a dáàbò bò, nítorí náà gbigbe dúkìá tí a dáàbò bò máa ń dà bíi kan náà láìka ohun tí a gbé sí.

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **Àkójọpọ̀ kan ṣoṣo tí a pín.** A kò pín Àṣírí sí láàárín àwọn dúkìá. token tí kò ní ìwọ̀n ìṣòwò púpọ̀ ń rí ààbò kan náà bí èyí tí ìṣòwò rẹ̀ pọ̀, àwọn olùlò púpọ̀ sí i sì ń mú kí àkójọpọ̀ náà dára fún gbogbo ènìyàn.
- **zk-SNARKs fún gbogbo token.** Namada ń gbe àwọn token tí ó jẹ́ ti ẹ̀dá àti àwọn tí kì í ṣe ti ẹ̀dá, tí a lè pín sí wẹ́wẹ́ àti tí a kò lè pín sí wẹ́wẹ́, lọ́nà àṣírí pẹ̀lú zk-SNARKs, bíi ti Zcash fún ZEC.
- **Ẹ̀san fún àkójọpọ̀ tí a dáàbò bò.** Àyíká MASP tí a ṣe àtúnṣe sí ní Convert Circuit tó ń san ẹ̀san fún àwọn ènìyàn tí wọ́n di dúkìá tí a dáàbò bò mú. Namada ka àkójọpọ̀ tí a dáàbò bò sí ohun ìní gbogbogbò tí kì í ṣe ti ẹnikẹ́ni nìkan, tí kò sì dín iye rẹ̀ kù bí a ṣe ń lò ó; ẹ̀san náà sì ń san owó fún Àṣírí gẹ́gẹ́ bí ohun ìní gbogbogbò.

Ka sí i nínú Namada [ìfihàn àkọ́kọ́ sí protocol](https://namada.net/blog/what-is-namada).

## Sísopọ̀ mọ́ àwọn chain mìíràn

- **IBC.** Namada ń sopọ̀ mọ́ chain èyíkéyìí tó ní ìparí kíákíá tí ó sì ṣe àtìlẹ́yìn fún protocol Inter-Blockchain Communication.
- **Afárá Ethereum.** Afárá ọ̀nà méjì tí kò nílò ìgbẹ́kẹ̀lé wà nínú protocol fúnra rẹ̀, dípò kí ó jẹ́ ètò ọ̀tọ̀. Àwọn olùfọwọ́sí Namada ń ṣiṣẹ́ afárá náà lẹ́gbẹ̀ẹ́ ètò pàtàkì, wọ́n sì ń ṣiṣẹ́ gẹ́gẹ́ bí olùgbé ìfiránṣẹ́ fún àwọn ìṣípò owó tí ń wọ Namada. Àwọn ìṣípò owó sí Ethereum ń lo àwọn olùgbé ìfiránṣẹ́ òde, tí kò ní ojúṣe kankan fún ìfọwọ́sí tàbí ààbò afárá náà.
- **Ààbò.** Afárá náà ń ṣàkóso ìṣàn owó lórí gbogbo ìsopọ̀, a sì ń ka àwọn ìṣípò owó sí Ethereum tí kò tọ́ sí ìrúfin tó lè yọrí sí fífi ìpín owó ẹni gé kúrò.

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## Iyára àti owó

Namada so ìmújáde proof kíákíá pọ̀ mọ́ Ìfohùnṣọ̀kan (consensus) Byzantine Fault Tolerant (BFT) òde òní. Àwọn proof tó rọrùn láti ṣe ń mú kí ó yára láti ṣàyẹ̀wò àwọn ìṣípò owó tí a dáàbò bò, Ìfohùnṣọ̀kan BFT sì ń mú ìdánilójú ìparí wá: tí a bá ti fìdí ìṣípò Owó (transaction) kan múlẹ̀, kò ṣeé yí padà, èyí sì ń mú ewu lílo owó kan náà lẹ́ẹ̀mejì tàbí yíyí ìṣípò padà kúrò. Iṣẹ́ náà sọ pé èyí ń mú Owó Nẹ́tíwọ́ọ̀kì (fee) kéré àti ìmúdájú kíákíá.

## Namada àti Zcash

Nínú [RFC fún àjọṣepọ̀ ètò](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash) rẹ̀, ẹgbẹ́ Namada dábàá ohun mẹ́ta láàárín dúkìá, chain àti àwùjọ méjèèjì:

1. **Púùlù owó ìtìlẹ́yìn** láti ṣètìlẹ́yìn fún àwọn iṣẹ́ tó ṣe àǹfààní fún Zcash àti Namada.
2. **Sísan NAM lọ́fẹ̀ẹ́** fún àwọn olùní ZEC.
3. **Afárá tí ó dín ìgbẹ́kẹ̀lé kù** láàárín Zcash àti Namada. Àwọn olùní ZEC (Zolders) yóò lè lo ZEC lórí Namada, kí wọ́n sì tipasẹ̀ rẹ̀ dé àwọn ètò Cosmos àti Ethereum tó gbòòrò sí i.

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

Ìjíròrò ṣì ń bá a lọ lórí [Zcash Community Forum](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372).

## Àwọn ìjápọ̀

- [Namada ojúlé](https://namada.net/)
- [Namada àkọọ́lẹ̀ ìròyìn](https://namada.net/blog)
- [Namada àwọn ìwé ìtọ́sọ́nà](https://docs.namada.net/)
- [Fídíò àṣẹ: àjọṣepọ̀ ètò Namada–Zcash](https://www.youtube.com/watch?v=Wg_WtPdBig0)
