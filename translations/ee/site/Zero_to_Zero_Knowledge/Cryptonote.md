# Zero to Zero Knowledge: CryptoNote Ƒe Mɔ̃

**Series:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote nye mɔ̃ si wɔa na digital ga ɣaɣla. Eɣla ame si do fexexe, ame si xɔe, eye le vɔ̃ɣi yeye me la, ga home si wo ɖo. Eyae nye ɖoɖo si le Monero kple ɣaɣla ga aɖewo gɔme, eye eɖo mɔ bubu ɖe ɣaɣla ŋu wu Zcash. Akpa sia ɖe eƒe susu veviwo kple ale si wotsɔ ɖoa kpee gɔme.

## Ŋgɔdonya

Wotsɔ CryptoNote ƒe whitepaper ɖe gɔme le 2013 me, wòtsɔ ŋkɔ si nye "Nicolas van Saberhagen" le eŋu. Bytecoin nye cryptocurrency gbãtɔ si wòɖo ɖe mɔ sia dzi. Monero (XMR) nye dɔwɔƒe si ŋu ame geɖe nya le esi wòtsɔ mɔ sia wɔe; Aeon kple bubuwo hã zã mɔ sia.

## Nu ka CryptoNote naa

| Nɔnɔme | Nu si wòwɔ |
|---|---|
| Gaɖoɖowo siwo me wɔm ɖe wo dzi o, eye kadodo manɔ anyi | Asidede agbalẽ te ƒe dɔwɔwɔ eɣla ame si do ga; gaɖoƒe ƒe dzesi siwo zãna ɣe ɖeka ko eɣla ame si xɔe |
| Nukuku ƒe ɖaseɖigbalɛ si me ame sia ame ate ŋu akpe ɖe eŋu | Nukuku ƒe algorithm si bia memory geɖe, eye wòdi be CPU kple GPU nakpɔ dɔ kple ASIC |
| Emission si trɔna | Fexexe si wòna le gaɖoɖowo ƒuƒoƒe ŋu la tsina blibo, eye wòwɔe le afãmama me o |

## Ale si wòɣla ame si do ga: asidede agbalẽ te ƒe dɔwɔwɔ

Asidede agbalẽ te ƒe dɔwɔwɔ ɖe eŋu be gaɖoɖo la, ame si le hesia ƒe asi dzi lae tsɔ eƒe asidede wɔ, gake wòɣla ame si wòle. Ne ètsɔ gaɖoɖo wɔ la, wotsɔ wò gaɖoɖo ƒe nuɖoɖo si nye nuwo kple nuɖoɖo bubu siwo woxɔ le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu la me ƒo ƒu. Nulãla kpɔa hesia ƒe nuwo katã, gake mate ŋu anya ame si nye nuɖoɖo la o.

Nu eve siawo le vevie:

- **Key images.** Nuɖoɖo si wòtsɔ ga ɖo la dometɔ ɖe sia ɖe wɔa key image si de asi ɖeka ko. Ɖoɖonu la ɖea key image si wòɖo zi eve la gbe, esia wɔa be ame aɖeke mate ŋu atsɔ gaɖoɖo ɖe zi eve o, eye wòɣla ame si do ga la.
- **Ring size.** Nuɖoɖo siwo atsɔ aɖe ame bubuwo teƒe la ƒe xexlẽnu nye mɔ̃ ƒe nyawo. Ring si lolo wu la naa ame siwo ate ŋu ado ga la ƒe xexlẽnu geɖe, gake wònaa gaɖoɖo la ƒe lolome wòzu lolo. Monero zã ring si ŋu amewo 16 le: nuɖoɖo nyateƒe la kple nuɖoɖo bubu 15.

## Ale si wòɣla ga home: Ring CT

Mɔ̃ gbãtɔ la ɣla ame si do ga, gake wòɖe ga homewo fia, eye esia ta nuɖoɖo bubuwo hã dze be woanye ga home ɖeka. Ring Confidential Transactions (Ring CT) ɖe gɔmeɖoɖo sia ƒe gome:

- Wotsɔ ga homewo ɖea **Pedersen adzɔgbeɖeɖe** teƒe. Adzɔgbeɖeɖe ɣla ga home la gake woate ŋu atsɔ wo ƒo ƒu eye woaɖo wo kpee, ale be ɖoɖonu la ate ŋu akpɔe be ga siwo wòɖo ɖe eme sɔ kple ga siwo wòɖo tso eme.
- **Range proof** ɖe eŋu be ga home siwo wòɖo ɖe adzɔgbeɖeɖe me la le xexlẽnu siwo woadzɔ gbɔ̃ me, ale be ame aɖeke mate ŋu awɔ ga tso xexlẽnu si le eƒe afãte o ƒe adzɔgbeɖeɖe ŋu o. Monero zã Bulletproofs+ range proofs.
- **Gaɖoƒe ƒe dzesi siwo zãna ɣe ɖeka ko** naa ame si xɔ ga la gaɖoƒe yeye si zãna ɣe ɖeka ko le fexexe ɖe sia ɖe me, ale be womate ŋu akadodo nuɖoɖowo kple gaɖoƒe si le ame katã ƒe asi me o.

## Nukuku ƒe ɖaseɖigbalɛ si me ame sia ame ate ŋu akpe ɖe eŋu

CryptoNote ƒe nukuku ƒe algorithm gbãtɔ, CryptoNight, bia memory geɖe: Eɖoa scratchpad gã aɖe yɔ fũu kple pseudorandom data, ewɔa xexlẽ geɖe le eŋu eye wòŋlɔa nuwo ɖe eŋu, eye wòhasa eƒe nyawo. Eƒe taɖodzinu nye be wòtsɔ asi ƒe ASIC hardware ƒe ŋusẽ dzi. Le nyateƒe me la, ASIC siwo wɔna CryptoNight va do, eye Monero tsɔ eƒe algorithm trɔ yi bubu, RandomX (2019).

## Emission si trɔna

Bitcoin ɖea eƒe gaɖoɖowo ƒuƒoƒe ƒe fetu afã le ɣeyiɣi siwo ɖo ɖi me. CryptoNote gake tsia fetu la le ɣeyiɣi siwo me wòɖo la me, ale be emission la ɖoa dzesi si nye tsitsi si me afãmama ƒe dzesiwo mele o. Monero kpe tail emission ɖe eŋu emegbe, esia nye fetu sue si wòna le gaɖoɖowo ƒuƒoƒe ɖe sia ɖe ŋu, eye wòli edzi ɣe sia ɣi be nukulaawo axɔ fetu. Zcash zã ɖoɖo bubu: ZEC ƒe 21 million ƒe supply si wòɖo ɖi kple fetu ƒe afãmama.

## Afika Monero le yiyi: FCMP++

Asidede agbalẽ te ƒe dɔwɔwɔ ƒe limit si amewo nya le: Eƒe nu si eɣlana la nye ring la ko, eye eŋu wòɖo ɖe ale si wotsɔa nuɖoɖo bubuwo tia ŋu. Monero ƒe mɔ si wòle zɔm la ɖo **FCMP++** (Full-Chain Membership Proofs) ɖe dɔwɔwɔ te. Etsɔ asidede agbalẽ te ƒe dɔwɔwɔ aɖe ɖe teƒe, eye wòtsɔ zero-knowledge ɖaseɖigbalɛ aɖe ɖe eƒe teƒe si ɖe eŋu be nuɖoɖo si wòtsɔ ga ɖo la nye nuɖoɖowo katã ƒe dometɔ ɖeka le ɖoɖonu la dzi. Esia tsɔa Monero ƒe ɖoɖo ɖe ɣaɣla-gaƒuƒoƒo ƒe mɔ si Zcash zã xoxo gbɔ. Kpɔ [Monero mɔ si wòle zɔm](https://www.getmonero.org/resources/roadmap/) be nànya eƒe nɔnɔme; test networkwo li, gake mele mɔ̃ si me míeƒo nu le le etsɔme o, hafi wòazɔ le mainnet dzi.

## Ale si wòto kpee kple Zcash

| | CryptoNote (Monero) | Zcash ƒe ɣaɣla-gaƒuƒoƒowo |
|---|---|---|
| Ame si do ga ƒe ɣaɣla | Asidede agbalẽ te ƒe dɔwɔwɔ si le nuɖoɖo bubuwo ƒe ƒuƒoƒe | Zero-knowledge ɖaseɖigbalɛ; mele nuɖoɖo bubuwo o |
| Nu si wòɣlanaa ƒe xexlẽnu | Ring si ƒe lolome ɖo ɖi (16), eye wotiana le gaɖoɖo ɖe sia ɖe me | Didienu ɖe sia ɖe le ɣaɣla-gaƒuƒoƒo la me |
| Ga homewo | Wotsɔ Pedersen adzɔgbeɖeɖe kple range proofs ɣla wo | Wòɣla wo ɖe ɣaɣla-didienu la me |
| Cryptographic ƒe gɔmeɖoɖo | Asidede agbalẽ te ƒe dɔwɔwɔ, adzɔgbeɖeɖe | zk-SNARKs (Orchard zã Halo 2, eye mɔ̃ ƒe ɖoɖo xexlẽnuwo mele eŋu o) |
| Ɣaɣla nye | Nuɖoɖo ɖe sia ɖe ƒe nɔnɔme si woɖo ɖi | Wòate ŋu atia: nuwo ƒe ʋuʋuɖi kple ɣaɣla gaɖoɖowo le |

Nusi tsɔa wo vovoa la nye nu si wòɣlanaa ƒe ƒuƒoƒe. Le ɖoɖo si wòɖo ɖe ring ŋu la me la, ɣaɣla ɖoa ɖe ale si wotiaa nuɖoɖo bubuwo kple ring ƒe lolome ŋu. Le zero-knowledge ɖoɖo me la, ame mate ŋu akpɔ mɔ si wòɣla la le didienuwo katã le gaƒuƒoƒo la me dome o. Nu siwo woɖoa le nukae me la nye be zk-SNARKs nye cryptographic stack yeye eye wòme bɔbɔ o, eye Zcash ƒe zãlawo hã ele be woatia be yeaɖo gaɖoƒe siwo ɣla nu la zã.

## Nu bubu si nàxle

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): Series la katã
- [ɣaɣla-gaƒuƒoƒowo](/using-zcash/shielded-pools): ale si Zcash ƒe gaƒuƒoƒowo wɔa dɔ
- [Monero technical specs](https://docs.getmonero.org/technical-specs/): Monero ƒe gome le toɖoɖo sia me

*Wotsɔe ɖo ɖe Zero to Zero Knowledge X ƒe nyadɔdrɔ̃ si ZecHub ŋlɔ la dzi: https://x.com/ZecHub/status/1636473585781948416**
