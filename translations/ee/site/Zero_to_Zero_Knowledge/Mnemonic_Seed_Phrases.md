# Zero to Zero Knowledge: Gadraɖoɖi nya ƒe ŋkuɖoɖo

**Series:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Gadraɖoɖi nya si wogayɔ hã be nya siwo zɔna na nuŋlɔɖi, nye nya ƒe ɖoɖo si ƒo secret la ɖe go, eye wò to eme la gakotoku tsɔna wɔ eƒe safuiwo katã. Ame si le nya sia si la le ga la ƒe ŋusẽ te, eya ta esia nye eɖokui ƒe asi me dzidzenu ƒe gɔmeɖoanyi. Page sia ɖe gɔme ale si woɖoa nya sia ɖe anyi, ale si wòzu safuiwo kple gaɖoƒe ƒe dzesiwo, kple ale si nàwɔe nyuie la.

## Gadraɖoɖi nya la ƒe nɔnɔme

Gakotoku geɖewo zɔna kple **BIP-39** ɖoɖo. Nya ƒe ɖoɖo la dzea egɔme tso data si wowɔ le random me, si woyɔna be entropy. Entropy si sɔ gbɔ wu la, nya ƒe ɖoɖo la lolo wu:

| Entropy | Checksum | Nya |
|---|---|---|
| bits 128 | bits 4 | 12 |
| bits 256 | bits 8 | 24 |

BIP-39 hã ɖoɖo nya ƒe ŋkeke siwo le wo dome. Zcash gakotoku geɖewo zãna nya 24; kpɔ wò gakotoku me be nànya ŋkeke si wòwɔ.

## Ale si wowɔna nya 12 ƒe ɖoɖo

1. **Wɔ entropy.** Gakotoku la tsɔ random ƒe mɔ nyuitɔ aɖe wɔna bits 128.
2. **Tsɔ checksum kpe eŋu.** Etsɔ SHA-256 xɔ entropy la, eye etsɔ hash la ƒe bits 4 gbãtɔwo kpe eŋu. Checksum la naa gakotoku la nya typing vodada geɖe le wògaɖoɖo me.
3. **Ma ɖe bits 11 ƒe ƒuƒoƒo me.** Bits 132 (128 + 4) la ma ɖe ƒuƒoƒo 12 siwo me bits 11 le.
4. **Tsɔ nya ɖo woƒe nɔƒe.** Ƒuƒoƒo sia ƒe nɔmba nye 0 va se 2047, eye esia tia nya ɖeka tso BIP-39 nya ƒe ŋɔŋlɔgbalẽ me, si nya 2,048 pɛ le. Nya ƒe ŋɔŋlɔgbalẽ siawo le gbe geɖe me.

Esi wòwu la, nya ƒe ɖoɖo si ame ŋu ate ŋu axlẽ nɔnɔme le, si woŋlɔna ɖe agbalẽ dzi eye woŋlɔe ake.

## Tso nya ƒe ɖoɖo me yi seed me eye yi gaɖoƒe ƒe dzesiwo me

1. **Nya ƒe ɖoɖo me yi seed me.** BIP-39 tsɔ nya ƒe ɖoɖo la ɖoa ɖe eme, eye wòwɔe zu seed si bytes 64 (bits 512) le, to PBKDF2 (HMAC-SHA512, round 2,048) me. Wòate ŋu atsɔ passphrase kpe eŋu; passphrase bubu awɔ gakotoku si le vevie bubu.
2. **Seed me yi master key me.** Le Zcash, ZIP 32 wòtsɔ seed la wɔna master key kple ɖoɖonu code, to BLAKE2b zãzã me. Ɖoɖonu code la naa gakotoku la dze viŋutsu safuiwo ɖo le tree ƒe ɖoɖo me.
3. **Safuiwo me yi gaɖoƒe ƒe dzesiwo me.** Tso gaɖoɖo safui ɖe sia ɖe me la, gakotoku la dze ŋutinya nukpɔsafui si sɔ kplee, kple fexexe gaɖoƒe ƒe dzesi siwo hiã la.

Safui ƒe wɔwɔ nye deterministic: nya ƒe ɖoɖo ma ke la wɔna safui ma ke ɖesiaɖe, le ɖoɖo ma ke me. Esia wɔna be nàte ŋu agbugbɔ wò nuwo ɖe gakotoku bubu si sɔe me.

## Zcash ƒe nɔnɔme veviwo

ZIP 32 ɖoɖo safui ƒe dɔwɔwɔ si yi hierachy me na Zcash ƒe ɣaɣla gaƒuƒoƒowo. Esi wozã tree ƒe ɖoɖo me dze safuiwo la, **nukpɔ** kple **gazazã** ŋusẽ ate ŋu ama ɖe asi me le tree ƒe akpa aɖe me, ne womeɖe master seed la fiana o. Tso gazazãsafui la gakotoku dze esiawo:

- **nukpɔsafui blibo**, si kpɔ gaɖoɖo siwo gbɔna kple siwo dzo,
- **nukpɔsafui si gbɔna**, si kpɔ gaɖoɖo siwo gbɔna ko,
- **fexexe gaɖoƒe ƒe dzesiwo** ƒe set na Sapling kple Orchard gaƒuƒoƒowo.

Gakotokuwo hã dze *internal* gaɖoƒe ƒe dzesiwo na woƒe dɔwɔwɔwo, abe change xɔxɔ alo transparen ga auto-ɣaɣlaxɔxɔ ene; esiawo le gaɖoƒe ƒe dzesi siwo nàtsɔ na amesiwo xɔa ga la gbɔ.

## Gakotoku ƒe dzogbenyenye

Zcash gakotoku la ele be wòascan blockchain la, be yeakpɔ wò didienuwo. **Dzogbenyenyeƒe gaɖoɖowo ƒuƒoƒe** nye gaɖoɖowo ƒuƒoƒe si me wowɔ gakotoku la. Kpɔe ɖe nya ƒe ɖoɖo la ŋu: ne wògbugbɔ nuwo ɖo kple dzogbenyenye si sɔ la, mehiã be nàscan ɖoɖonu blibo la o; ne dzogbenyenye la le megbe akpa, ga aɖewo ate ŋu abu.

## Ale si nàwɔ gadraɖoɖi nya la nyuie

- **Ŋlɔe ɖe agbalẽ alo metal dzi** eye nàde ɖe teƒe si me internet mele o, le teƒe siwo le dedie geɖe.
- **Mègana ame aɖeke nè le eŋu o**, mèŋlɔe ɖe website me alo dɔe ɖe message me o. Gakotoku ƒe hadɔwɔƒe alo support agent aɖeke mehiãe o.
- **Mègadee ɖe foto, notes app alo cloud storage me o.**
- **Dze backup la kpɔ** to gakotoku yeye me nuwo gbɔgbugbɔ ɖoɖo me kple ga sue, hafi nàlɔ̃ eŋu.
- **De passphrase la ɖe dedie** le eɖokui me ne èzãa passphrase; ne èbu eŋu la, wòabu ga la hã.

## Nu siwo nàxlẽ kpeɖeŋu

- [ZIP 32: Gakotoku ɣaɣla ƒe hierachy deterministic safuiwo](https://zips.z.cash/zip-0032)
- [Zcash Ɖoɖo ƒe nɔnɔme](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Nya ƒe ɖoɖo si wozãna tsɔ wɔa deterministic safuiwo](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Ga ƒe gbugbɔxɔxɔ](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): series la katã
