# Zero to Zero Knowledge: Gadraɖoɖi Nya Ƒe Ŋkɔwo

**Series:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Gadraɖoɖi nya (mnemonic seed phrase), si woyɔna hã be gaɖoɖiŋuƒe nya, nye nya ƒoƒo si ɖo ŋutinya si me gakotoku (wallet) tsoa eƒe safuiwo katã la ɖe nu. Ame si le nya sia si la kpɔa ga si le eŋu dzi, eye esia ta wòe nye ŋusẽteƒe si nàtsɔ akpɔ wò ga ɖokui. Ŋkɛ sia ɖe ale si wowɔa nya sia, ale si wòzu safui kple gaɖoƒe ƒe dzesiwo, kple ale si nàkpɔ egbɔ nyuie la me.

## Nu si gadraɖoɖi nya nye

Gakotoku geɖewo zãa **BIP-39** ɖoɖo. Nya ƒoƒoa dzea egɔme tso nyatakakadzɔdzɔ si wowɔ ɖe ale si wòle la me, si woyɔna be entropy. Entropy sɔgbɔ la, nya ƒoƒoa li sesẽ wu:

| Entropy | Checksum | Nya siwo |
|---|---|---|
| 128 bits | 4 bits | 12 |
| 256 bits | 8 bits | 24 |

BIP-39 hã ɖo nya ƒoƒo ƒe didime siwo le wo dome la. Zcash gakotokuwo zãa nya 24; kpɔ wò gakotoku ŋu be nànya didime si wò wòwɔ la.

## Ale si wowɔa nya 12 ƒe nya ƒoƒo

1. **Wɔ entropy.** Gakotoku la tsɔ nyatakakadzɔdzɔ dzɔdzɔ 128 bits tso nyatakakadzɔdzɔ tsɔtsɔ ƒe mɔ dedie me.
2. **Tsɔ checksum kpe eŋu.** Eƒo entropy la ƒe ŋkɔŋlɔnu kple SHA-256 eye wòtsɔ ŋkɔŋlɔnu la ƒe bits 4 gbãtɔ kpe eŋu. Checksum la ɖea gakotoku la afia nuŋlɔŋlɔ ƒe vodadawo geɖe le ŋu esi wòɖo wò dɔdzikpɔkpɔ.
3. **Ma ɖe 11-bit ƒuƒoƒowo me.** Bits 132 (128 + 4) ma ɖe 11-bit ƒuƒoƒo wuieve me.
4. **Tsɔe de nya ŋu.** Ɖeƒoƒo ɖesiaɖe nye nɔmba tso 0 va 2047, si tia nya ɖeka tso BIP-39 nyaŋɔŋlɔ ƒe nya 2,048 gbɔ. Nyaŋɔŋlɔwo li gbe vovovowo me.

Nu si doa tso eme nye nya ƒoƒo si ame ate ŋu axlẽ, aŋlɔ ɖe agbalẽ dzi eye wòagaŋlɔe ake.

## Tso nya ƒoƒo dzi va seed dzi va gaɖoƒe ƒe dzesiwo

1. **Tso nya ƒoƒo va seed dzi.** BIP-39 de nya ƒoƒoa ɖe mɔ si wòana wòzu seed ƒe bytes 64 (bits 512) kple PBKDF2 (HMAC-SHA512, 2,048 ƒe ziwo). Wòate ŋu atsɔ passphrase kpe eŋu; passphrase bubu wɔa gakotoku bubu si sɔ gbegbe.
2. **Tso seed va master key dzi.** Ƒe Zcash, ZIP 32 tsɔ seed la wɔa master key kple ɖoɖonu code, si zãa BLAKE2b. Ɖoɖonu code la hea gakotoku la be wòate ŋu ade vi-safuiwo ɖe nɔnɔme siwo ƒo ƒu le ɖoɖo me.
3. **Tso safuiwo va gaɖoƒe ƒe dzesiwo dzi.** Gakotoku la tsoa gazazãsafui ɖesiaɖe me doa nukpɔsafui si sɔ kple eŋu kple fexexe gaɖoƒe ƒe dzesi geɖe si wòhiã.

Safuiwɔwɔ la dzraa ɖoɖo: nya ƒoƒo ma ke la wɔa safuiwo ma ke le ɖoɖo ma ke me zi ɖesiaɖe. Esia tae wòate ŋu agbugbɔ wò ga ɖo gakotoku si sɔ kple ɖoɖo la.

## Zcash ƒe nu veviwo

ZIP 32 ɖoa ɖoɖo si wòtsɔa safuiwo doa tso ɖeka me va bubu me le nɔnɔme siwo me Zcash ƒe gaƒuƒoƒo ɣaɣlawo le. Esi wodoa safuiwo ɖe atiɖoɖo me ta la, **nukpɔ** kple **gazazã** ƒe ŋusẽ ate ŋu ama ɖe atiɖoɖo la ƒe akpa ɖeka ta le ɖokui me, eye womana master seed la na ame o. Gakotoku la tsoa gazazãsafui me doa:

- **nukpɔsafui blibo**, si kpɔa gaɖoɖowo siwo va me kple siwo dzo,
- **nukpɔsafui si kpɔa siwo va me**, si kpɔa gaɖoɖowo siwo va me ko,
- **fexexe gaɖoƒe ƒe dzesiwo** ƒuƒoƒo ɖeka na Sapling kple Orchard gaƒuƒoƒowo.

Gakotokuwo hã wɔa *ŋutɔ* gaɖoƒe ƒe dzesiwo na woawo ŋutɔ ƒe dɔwɔwɔwo, abe gaŋuɖoɖo siwo wòagbugbɔ na ame, alo be wòagblẽ ga si me nuwo ʋu la ɣaɣla dzro la ene; wo ma ɖe gaɖoƒe ƒe dzesi siwo nàtsɔ na amewo be woaɖo ga ɖe wo dzi la gbɔ.

## Gakotoku ƒe tsitsiƒe ɣeyiɣi

Gakotoku si le Zcash la ate ŋu ascan gaɖoɖowo ƒe ƒuƒoƒo ƒe ɖoɖonu be wòakpɔ wò didienuwo. **Tsitsiƒe ƒe dzɔdzɔme** nye gaɖoɖowo ƒuƒoƒe si me wowɔ gakotoku la. Ɖo eŋu kple nya ƒoƒoa: wòagbugbɔ gakotoku la ɖoɖo kple tsitsiƒe si sɔ la, eye wòagatsɔ gaɖoɖowo ƒe ɖoɖonu blibo la asi me o; tsitsiƒe si yi edzi wu la ate ŋu aƒu wò gaɖoɖowo ɖa.

## Ale si nàkpɔ gadraɖoɖi nya la ŋu dedie

- **Ŋlɔe ɖe agbalẽ alo gaŋuti dzi** eye nàɖo ɖe teƒe si me internet mele o, le teƒe dedie geɖe wu ɖeka.
- **Mègana ame aɖeke wò**; mèŋlɔe ɖe website dzi o, eye mèɖo e-mail alo gbedasi me o. Gakotoku ƒe team alo kpekpeɖeŋu dzralá aɖeke mehiã wo o.
- **Mèɖoe ɖe foto, ŋɔŋlɔ app alo cloud storage me o.**
- **Dze kpɔɖeŋu le wò dɔdzikpɔkpɔ ŋu** be nàgbugbɔe ɖo gakotoku yeye me kple ga sue, hafi nàɖo ŋu.
- **Kpɔ passphrase la ŋu** ɖe teƒe bubu, ne wò zãa; ne wòbu eŋu la, wòabu ga la hã.

## Nu si wòate ŋu axlẽ kpe ɖe eŋu

- [ZIP 32: Gakotoku ɣaɣla si doa safuiwo le ɖoɖo me](https://zips.z.cash/zip-0032)
- [Zcash Ɖoɖo ƒe nyatakakawo](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Nya ƒe ɖoɖo si wòwɔa safui dzɔdzɔwo](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Ga ƒe gbugbɔxɔxɔ](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): ƒoƒo blibo la
