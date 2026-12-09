<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Gaɖoɖoƒe ƒe gaɣaɣla dzidodo

> Le August 2026 me la, Zcash wɔ gaɖoƒe ƒe gaɖoɖoɖe si me gaɖoɖoawo nɔ ɣaɣlaŋlɔŋlɔ me, eye wogblɔ eƒe nuɖoɖo gbogbɔ ko, zã ɣaɣla gaɖoɖoƒe ƒe mɔ̃ si Valar Group tu.

Nu si nànya: ale si ʋɔ̃a ƒe ŋusẽ ate ŋu awɔ ɖe ZEC si nèdzɔ la dzi, woaɣaɣlae, eye woaxɔ xexlẽ nyuie, evɔ ame aɖeke manya ale si nèʋɔ̃ alo nu siwo le asiwò.

Gaɣaɣla gaɖoƒe ƒe gaɖoɖoɖe na Zcash ƒe amewo ate ŋu aɖo gaɖoɖo ɖe ecosystem ƒe nyawo ŋu zã woƒe gaɣaɣla ZEC. Ame aɖeke manya nu si ame sia ame ɖo, alo ga si le ZEC ƒe asime o, gake ame sia ame ate ŋu akpɔe be woxlẽ nuɖoɖoawo nyuie. Ewɔa dɔ le gaɖoɖoɖe ƒe ɖoɖonu si Valar Group tu, si le Zcash ƒe mainnet gbɔ, eye wò ga nyateƒetɔwo mele tsitre o. Ne èdi be yease ale si Zcash wɔa ɖoɖowo bɔkɔɔ la, kpɔ [Zcash Funding and Governance overview](/zcash-community/zcash-governance). Axawo ƒe ŋutinya ko le afi sia.

Èle Zcash ŋutɔme? Dze egɔme kple [What is ZEC and Zcash](/start-here/what-is-zec-and-zcash), [Shielded Pools](/using-zcash/shielded-pools), kple [zk-SNARKs](/zcash-tech/zk-snarks), eye gaɖo yi afisia.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## TL;DR

<FaqGlance items='[{"label":"Nu ka wònye","text":"Gaɖoɖoɖe si ɣaɣla, eye wò ŋusẽ tu ɖe gaɣaɣla ZEC ƒe amewo ƒe ga si le asime ŋu"},{"label":"Ŋusẽ","text":"Ironwood ZEC ɖeka si le snapshot ƒe gaɖoɖowo ƒuƒoƒe me la nye gaɖoɖo ɖeka"},{"label":"Nu si wɔe","text":"Valar Group, le gaɖoɖoɖe ƒe ɖoɖonu bubu dzi"},{"label":"NU7 ƒe gaɖoɖoɖe","text":"NU7 ƒe ŋutinya gaɖoɖoɖe, eye woda eƒe nuɖoɖoawo ɖe go le September 2026 me"}]' />

## NU7 ƒe gaɖoɖoɖe ƒe nuɖoɖoawo

Wotu NU7 ƒe gaɖoɖoɖe ƒe nuwuwu le September 14, 2026. Le [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings) ƒe nyawo nu la, ZEC ƒe agbɔsɔsɔ 2.4 million ɖo gaɖoɖo, si nye nu abe gaɖoƒe 3.6 million ZEC siwo wɔ ɖoɖe le snapshot la ƒe afã eve ƒe afã ene. Esia sɔ gbɔ wu 1,000,000 ZEC si wode ɖe dzi.

| Nyabiase | Nuɖoɖo |
|---|---|
| Gaɖoɖowo ƒe ɣeyiɣi | 99.9% de asi be woaɖe eƒe ɣeyiɣi tso second 75 dzi va se 25 |
| Fetu ƒe afãmama | 98.9% ɖo gaɖoɖo be woatsɔ bitcoin ƒe fetu ƒe afãmama si tso ɣeyiɣi gbãtɔ me la ayi edzi, eye woagbe ga nana ƒe ʋɔnudɔdrɔ̃ bɔbɔe |
| Adzɔ ƒe gagbɔgbɔ (Mɔ̃ ƒe Seawo Trɔtrɔ ƒe mɔ̃) | 96.6% ɖo gaɖoɖo be woaɖe adzɔ siwo woxɔ la ŋu gagbɔgbɔ ɖe megbe va se 2031 February |
| NU7 ƒe ɣeyiɣi | Abe 99.3% ɖo gaɖoɖo be woaɖo NU7 ɖe go kaba; woaɖe dɔwɔna ɖe sia ɖe si womese te ɖo September 30 ƒe taɖodzinu la ŋu |
| Sprout | Gaɖoɖolaawo de asi be woatu Sprout ƒe gaɖoɖowo (womegblɔ ƒe agbɔsɔsɔ aɖeke o) |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) gblɔ nuɖoɖo siawo ke, eye egblɔ be advisory panelawo di be woaɖo adzɔ ƒe gagbɔgbɔ gɔme earlier. NU7 wotu eŋu le November 6, 2026 kple gaɖoɖowo ƒe taɖodzinu second 25, eye woɖe gaɖoɖo ƒe adzɔ ma ɖe akpa eve; akpa ɖeka yi ɖe dzɔtsoƒe si adzɔ ƒe gagbɔgbɔ dze egɔme le abe February 2031 ene ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Kpɔ [NU7](/start-here/network-upgrades) hena mɔ̃ ƒe seawo trɔtrɔ la ŋutɔ.

## Nu ka ta gaɣaɣla gaɖoɖoɖe sesẽ

Gaɖoƒe ƒe gaɖoɖoɖe nyuie di nu ene ɣesiaɣi, eye mɔ̃ siwo bɔbɔe la wɔa wo nɔa tsitre ɖe wo nɔewo ŋu.

1. Na ŋusẽa tu ɖe ga si le asime ŋu, ale be ZEC si le asiwò la ana ŋusẽ geɖe.
2. Gaɖoɖoɖe ƒe ɣaɣla, ale be ame aɖeke manya ale si nèɖo gaɖoɖo o.
3. Gaɣaɣla si tu ɖe ga si le asiwò ŋu, ale be ame aɖeke manya ZEC si le asiwò o.
4. Woxlẽ nuɖoɖoawo nyuie, eye ame sia ame ate ŋu akpɔe.

Ne wòle gaɖoƒe ƒe gaɖoɖoɖe ƒe ŋusẽ tu ɖe ga si le ame sia ame ƒe asime ŋu la, ele be yeanya ga si le woƒe asime. Ne wòdi be yeaxlẽ gaɖoɖoawo la, ele be yeawu woƒe ɣaɣla. Ne wòwɔ nu siawo le mɔ si bɔbɔe ko nu la, ekpɔa gaɣaɣla nyawo gɔme pɛpɛɛpɛ si [shielded pool](/using-zcash/shielded-pools) wɔ be yeakpɔ ɖa, eye gaɖoƒe ƒe gaɖoɖoɖe siwo do ŋgɔ la, woɖe ga si le amewo ƒe asime ɖe go le esia ta. Gaɣaɣla gaɖoɖoɖe ɖe gɔmeɖeɖe siawo ƒe tsitretsitsi kple dɔwɔnua siwo na gaɣaɣla fexexe dzɔ: [zero-knowledge proofs](/zcash-tech/zk-snarks), gaɣaɣla ɖeɖe dzesiwo, kple ɣaɣlaŋlɔŋlɔ.

## Nu si si wòate ŋu akpɔ: dɔwɔƒe si wòɖoa gaɖoɖo le eɖokui si

> Gaɖoɖowo ƒe xexlẽdzikpɔɖeƒe na wò ate ŋu axlẽ nu siwo doa ɖe banki ƒe dzɔtsoƒe me, negbe wòakpɔ eme. Gaɣaɣla gaɖoɖoɖe ƒe dɔwɔƒe zã mɔ aɖeke dzi: Eƒoa gaɖoɖo siwo woto ɣaɣla me ƒu, eye womeɖea ɖe go kpɔ o.

Bu dɔwɔƒe aɖe si le ŋusẽ etɔ̃ siwo menɔa vevie o ŋu. Ete ŋu atsɔ nusi woto ɣaɣla me aƒo eƒu kple xexlẽ si le edzi, negbe wòawu ɖe go. Daɖi la, dɔwɔla ƒe ʋu aɖe, si ame ɖeka aɖeke mele eƒe klí maba asi o, ɖea nuɖoɖo gbogbɔawo ɖe go ko. Eye hafi nèate ŋu aɖe nu aɖe ɖe eme la, èɖoa ɖaseɖigbalɛ le ɣaɣla me be nèle ZEC le ɣeyiɣi si va yi tɔ aɖe me, eye mèɖo gaɖoɖo haɖe kpɔ o, negbe wòafɔ ga siwo nɔ asiwò la ɖe go. Nu siwo katã le anyi la ɖe fia ale si wotu dɔwɔƒe ma nyateƒetɔe.

## Gaɖoɖoɖe ƒe ɖoɖe kple snapshot

Gaƒuƒoƒo ƒe ʋoʋo ƒe ɣeyiɣi ɖeka ɖoa snapshot ƒe dziɖeƒe, Zcash mainnet ƒe gaɖoɖowo ƒuƒoƒe ɖeka, eye wò ŋusẽ nye wò gakotoku me ƒe gaɖoɖo si ate ŋu azã, si ɣaɣla le [Ironwood](/zcash-tech/ironwood) gaƒuƒoƒo la me le gaɖoɖowo ƒuƒoƒe ma dzi. Se lae nye be Ironwood ZEC ɖeka le snapshot la ƒe ɣeyiɣi me nye ʋo ɖeka. Le NU7 scope ƒe ɖoɖo ŋu ɖeɖe la, snapshot la nye mainnet ƒe gaɖoɖowo ƒuƒoƒe 3,459,350, le August 24, 2026 ƒe 19:00 UTC ŋutɔ, eye ʋoɖoɖo la li va se September 14, 2026 ƒe 19:00 UTC. Ga si wò ate ŋu azã ko wɔa ŋudɔ, eye nuwo ƒe ʋuʋuɖi ƒe ZEC mekpɔa eme o.

1. Wò ga melia gbe o, eye womedzra ɖe anyi o. Wotsɔ snapshot ƒe ɣeyiɣi wɔ ɖoɖe ɖe gaɖoɖoɖe ƒe ga si mate ŋu ayɔe ŋu, eya ta wòate ŋu aƒle alo aɖe ZEC ɖe teƒe bubu le esia megbe kabakaba, nenye be mele wò gaɖoɖo ŋu o.
2. Mewɔa registration ƒe akpa aɖeke o. Snapshot ƒe dzi teƒe ko wòhiã, si na mɔ la bɔbɔe, eye wòna amewo meɖea ame siwo le susu be yewo aɖo gaɖoɖo ɖe go o.

## Ale si nèɖoa wò ga si le asiwò ƒe ɖaseɖigbalɛ le ɣaɣla me

Ne èɖo gaɖoɖo la, wò gakotoku na ɖaseɖigbalɛ le zero-knowledge me be nèkpɔ ŋusẽ ɖe gaɣaɣla ZEC si womeɖe ɖe teƒe aɖeke o dzi le snapshot ƒe ɣeyiɣi me. Enye ɖaseɖigbalɛ na ga si le asiwò ƒe nyateƒe kple eƒe agbɔsɔsɔ na ga si le gaɖoɖoɖe ƒe dɔwɔnua ƒe ɣaɣla, gake meɖea didienu aɖeke ɖe go o, eye mewɔa gaɖoɖo aɖeke ɖe Zcash mainnet o.

ɖaseɖigbalɛ ma doa gaɖoɖoɖe ƒe akɔntabɔ ɖe gaɖoɖoɖe ƒe ɖoɖonu dzi, si sɔ kple wò ga si le asiwò le snapshot me, eye eya nye gaɖoƒe ƒe klí yeyea si wò gakotoku ɖoa le eɖokui si hena ɣeyiɣi sia. Esia ta klí la yeye eye mede kadodo ɖe wò Zcash gaɖoƒe ƒe dzesiwo ŋu o, eya ta nu aɖeke si le gaɖoɖoɖe ƒe ɖoɖonu dzi mate ŋu akpɔ wò didienu nyateƒetɔwo gɔme o. Wò ɖoɖoɖe si le ɖoɖonu dzi kple wò gaɖoɖoɖe mekpɔa kadodo o.

## Ale si wòana be ame aɖeke maɖo gaɖoɖo eve le ɣaɣla me o

Hena be amewo maɖo gaɖoɖo eve kple gaɖoɖoawo siawo la, ele be mɔ̃a ka ɖase be didienu siwo wotu ga si le asiwò tso la, womemɔ o le snapshot ƒe ɣeyiɣi me. Le mainnet dzi la, wowɔe ne woda didienu aɖe ƒe gaɣaɣla ɖeɖe dzesi, si nye eƒe gaɖeɖe ƒe dzesi vevi; ɣaɣla dzesi ŋɔŋlɔ blibowo kpɔa be womagazãe ake o. Gake ne woda wò gaɣaɣla ɖeɖe dzesi ɖe go le afi sia la, wò gaɖoɖoɖe kple wò didienuwo anɔ kadodo me tẽ.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

Eya ta mɔ̃a ɖea nu si le eŋu la fiana le ɣaɣla me. Ewɔa gaɣaɣla ɖeɖe dzesi siwo katã wogazã la ƒe ƒuƒoƒo le snapshot ƒe ɣeyiɣi me, eye wò gakotoku ɖea ɖaseɖigbalɛ le zero-knowledge me be wò didienu ƒe gaɣaɣla ɖeɖe dzesi mele ƒuƒoƒo ma me o; esia fia be womemɔ didienua o, negbe wòagblɔ didienu si wònye o.

Nu vevi ɖeka galẽ. Ne èxɔa akpa si wòhiã tso server aɖe gbɔ la, server la anya wò gaɣaɣla ɖeɖe dzesi, eye ƒuƒoƒo blibo la sɔ ŋutɔ. [Private Information Retrieval](/zcash-tech/private-information-retrieval) (PIR) ɖea nuvevi eve siawo ɖe gɔme: Wò gakotoku xɔa nyatakakawo siwo wòhiã pɛpɛɛpɛ, eye wòzã cryptography ɣaɣla nu siwo wobia tsoe la. Wotsɔ nuɖoɖoawo de asi le gaɣaɣla ɖeɖe dzesiwo ƒe nyatakaka si woɖe ɖe go ta la ŋu, eya ta server si meɖoɖe o mate ŋu wɔ nuɖoɖo maŋlɔmaŋlɔ o.

## Ale si wòɖoa gaɖoɖo si wotsɔ ɣaɣlaŋlɔŋlɔ wɔ

Nyabiase ɖeka sia ɖeka ta la, wò gakotoku wɔa nu etɔ̃.

1. Etsɔ homomorphic ɣaɣlaŋlɔŋlɔ na wò gaɖoɖo ƒe ŋusẽ ɣaɣla, eye eɖea eƒe gaɖoɖoɖe ɖe gaɖoɖoɖe ƒe ʋu ŋu. Homomorphic ɣaɣlaŋlɔŋlɔ nye ɣaɣlaŋlɔŋlɔ ƒe ɖoɖo aɖe, si ƒe ciphertextwo ate ŋu aƒo ƒu le wo ɖokui me, negbe woaɖe wo ɖe go hafi. Esia na dɔwɔƒea ate ŋu axlẽ gaɖoɖo siwo mate ŋu axlẽ o la ƒe ƒuƒoƒo.
2. Ema wò gaɖoɖo me ɖe akpa 16 siwo le wo ɖokui si, ale be ʋu ƒe amewo ɖesiaɖe, ne wo katã wɔa dɔ le ʋu me la, wɔa nu sesẽ na wo be woagbugbɔ amesiame ƒe gaɖoɖo ƒe ŋusẽ ɖeɖe.
3. Eɖo akpawo le ɣeyiɣi siwo woɖe ŋkɔ le wo ɖokui si la me zã server geɖe, ale be ame si kpɔa dɔwɔwɔa ŋu mate ŋu anya be akpawo le gaɖoɖola ɖeka ƒe la o, le esime wova se.

Akpa sia akpa le eŋu kple zero-knowledge ɖaseɖigbalɛ si ɖea fia be enye gaɖoɖo si sɔ, eya ta ame aɖeke mate ŋu atsɔ gaɖoɖo si mekpɔ ga ɖe megbe o. Akpa siwo wogbe la, wofɔa ƒu kple homomorphic ɣaɣlaŋlɔŋlɔ ɖe wò nyabiase ƒe ŋuɖoɖo ƒe ɣaɣlaŋlɔŋlɔ ƒe xexlẽ ƒuƒoƒo dzĩa ŋu.

## Ale si wòaxlẽ gaɖoɖoawo, negbe wòawu gaɖoɖoɖe aɖeke ɖe go o

Gaɖoɖoawo ƒe xexlẽ dzɔa le gaɖoɖoɖe ƒe ɖoɖoŋudɔwɔha si le ŋgɔ: gaɖoɖoɖe ƒe ɣaɣla dzesi ŋɔŋlɔ 10 alo geɖe, ame aɖeke mele wo dome si ate ŋu aɖe nu aɖe ɖe ɣaɣla me o. Le gaɖoɖoɖe ƒe ɣeyiɣi ƒe gɔmedzedze la, wo katã wɔa klí dzɔdzɔ ƒe ɖoɖo ɖekae, si doa ɣaɣlaŋlɔŋlɔ ƒe klí aɖe; klí si ɖua ɣaɣlaŋlɔŋlɔa la ma ɖe wo katã dome, eye womeƒoa nu ɖekae le teƒe aɖeke o.

> Gaɖoɖola aɖeke mekplɔa klí la o. Dɔwɔƒea ɖea eƒe nuwo ɖe go ko ne woƒe afã geɖe ƒo woƒe klíwo ƒu, eye le esia megbe hã la, nuɖoɖoawo ko wòɖea ɖe go.

Ne ɣeyiɣia wu la, ɣaɣlaŋlɔŋlɔ ƒe xexlẽ ƒuƒoƒo si wogblɔ tsoe le etsɔme la, enɔ anyi kpɔ. Gaɖoɖeɖe siaa na ɣaɣla dzesi ŋɔŋlɔ ɖeka ɖea gaɖeɖe ƒe akpa aɖe kple eƒe ɖaseɖigbalɛ si ɖea fia be ewɔe nyuie. Ne ɣaɣla dzesi ŋɔŋlɔwo ƒe afã geɖe wɔ dɔ la, woƒe akpawo ƒoa ƒu wònye ŋuɖoɖo si wotsɔ wɔ gbɔdɔdɔ na nyabiase sia sia, eye womeɖea nu bubu aɖeke ɖe ɣaɣla me o. ɣaɣla dzesi ŋɔŋlɔ blibo siaa ate ŋu akpɔ ŋuɖoɖo si akpawo ƒoa ƒu la ƒe nyateƒea, eya ta amewo ate ŋu akpɔ be woxlẽ gaɖoɖoawo nyuie, negbe woaɖo ɖe ɣaɣla dzesi ŋɔŋlɔawo dzi o.

## Ame ka wɔa dɔe, eye nu ka siwo womate ŋu awɔ

Dɔwɔnu sia ma role eve le wo ɖokui si, ale be dɔwɔha aɖeke manɔ ŋusẽ geɖe si o.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

Coordinator multisig la nye 2-of-5 dɔwɔha, si me Project Tachyon, [Zcash Foundation](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs), kple Valar Group ƒe ʋuwo le. Eya ɖoa ɖoɖo be nyabiase ka woaɖo ɖe ɖoɖonu dzi, eye wòɖea ɖase be gaɖoɖoɖe ƒe ɣeyiɣi sia ɣaɣlaŋlɔŋlɔ ƒe klí ƒe nyateƒe le; gake mate ŋu akpɔ, atrɔ, alo atsia gaɖoɖola ɖeka ƒe gaɖoɖo o. Ame si mewɔa dɔ kple nyabiasewo o la, ate ŋu awɔ gaɖoɖoɖe ƒe ɖoɖonu bubu si le eya ŋutɔ ƒe la, elabena dɔwɔnua le go, eye ame sia ame ate ŋu azãe faa.

ɣaɣla dzesi ŋɔŋlɔawo nye dzesi ŋɔŋlɔ 10 alo geɖe siwo kpɔa ɣaɣlaŋlɔŋlɔ klí si ma ɖe akpa me, eye wozãa ɣaɣlaŋlɔŋlɔ ƒe ŋusẽ ƒuƒoƒo. Womate ŋu aɖe gaɖoɖoɖe ɖeka ɖe ɣaɣla me alo awɔ ŋuɖoɖo si meɖo ɖase o o, elabena gaɖeɖe sia ɖesiaɖe kplɔa nyateƒe ƒe ɖaseɖigbalɛ si amewo katã kpɔa kple eƒe vɔ la.

## Nu ka ta quorum hiã

Dɔwɔlaawo ɖoa gaɖoɖoɖe ƒe akpa si míeɖo ɖe dzi: woɖoa gaɖoɖoɖe ƒe nuɖoɖoawo ɖe gaɖoƒe ƒe amewo ƒe ŋutinya nu ko ne ga si sɔ gbɔ wu 1,000,000 ZEC kpɔ akpa le nyabiase ɖeka me ke (woɖoe ŋuɖoɖo aɖeke kpɔ hã). Quorum la meɖoa nyabiase aɖeke ŋu o, eye womeɖoa eŋu le nyabiase ɖeka ɖeka nu o. Eɖoa gaɖoɖoɖe blibo la ƒe nyateƒe la kpɔɖeŋu ɖeka ko; eya ta woaxɔ nuɖoɖo ɖe asi ko ne ZEC si sɔ gbɔ ƒo ƒu. Ne eɖo eƒe dzidzedzeƒe te la, womebua nuɖoɖo la be enye nyatakaka vevi o.

## Nu si mɔ̃ sia mekpɔa ta o

Nu siwo dɔwɔnua mewɔa o la gɔmeɖeɖe kɔkɔe hã nye eƒe seɖoƒe ƒe seŋuɖoɖo.

1. Enye ɖaseɖe, menye ɖoɖo si wotsɔ wò ŋusẽ wɔe o. Gaɖoƒe ƒe gaɖoɖoɖe meɖea susu ƒe ŋusẽ si tu ɖe ga si le asime ŋu ɖe go, eye wòna Zcash ƒe [governance process](/zcash-community/zcash-governance) si nɔa edzi la nyatakaka, eƒe teƒe mewɔ o.
2. Wotsɔ ga ƒe agbɔsɔsɔ wɔa ŋusẽ ƒe ɖoɖo, eya ta ŋusẽa tu ɖe ga si le asime ŋu. Nusi na gaɖoɖoɖe mewɔa ya bɔbɔe la ate ŋu ana gaɖoɖola geɖe, gake metrɔ ŋusẽ ƒe ɖoɖo si le ZEC me o.
3. Coordinator multisig la ɖoa nyabiaseawo ŋu; eya wòɖoa ɖoɖo be nyabiase ka woaɖo. Mate ŋu adzra gaɖoɖoɖeawo o, eye ame sia ame ate ŋu awɔ ɖoɖonu bubu si dze nya, gake amesi ɖoa nyabiaseawo ŋu la, esi wòanye ŋusẽ ƒe akpa aɖe.
4. Hena gaɖoɖoawo ƒe xexlẽ la, ele be ɣaɣla dzesi ŋɔŋlɔawo nɔ dɔ me. Hena be woada ŋuɖoɖoa ɖe go la, ele be woƒe afã geɖe wɔ dɔ, eya ta dɔwɔƒe geɖe ƒe gbagbã alo wo katã ƒe ɖekawɔwɔ meɖe ŋuɖoɖoa ɖe go o ate ŋu aɖe ɣeyiɣi geɖe.
5. Ne ʋu la ƒo ƒu blibo la, ga si le asime ƒe gaɣaɣla nye akɔta si tso ŋgɔ, menye seɖoɖo aɖe o. Ne ʋu blibo la ƒe amewo ƒo klí la ƒu le ɣaɣla me la, ga si le asiwò ƒe ŋu kpɔkpɔa tu ɖe akpa siwo woma le akpa me kple ɣeyiɣi si woɖo gaɖoɖoawo ŋu, eye dɔwɔnua ƒe ŋutɔwo gblɔ be esiawo ŋusẽ le sue wu ne ʋu la ƒo ƒu. Nuwo dzro dɔdɔ la nye ŋusẽ si galẽ.
6. Dɔwɔnua ƒe nu geɖe wu ɖoɖo xoxo la. PIR serverwo, dɔwɔ server siwo dɔa gaɖoɖoawo ɖe, gaɖoɖoɖe ƒe klí yeye, kple ɖaseɖigbalɛ ƒe akpa geɖe la, wo ɖesiaɖe nye afi si mɔ̃mɔ̃ɖeɖe alo ɖoɖo si meɖo la ate ŋu adze. Dɔwɔnua le go, eye woɖo dɔwɔnu ƒe akpa aɖewo kpɔ le wo ɖokui si, si kpɔa ŋusẽ siwo do ŋgɔ la ɖe ɖoɖo me, gake meɖea ŋusẽ siawo ɖa o.

Nu siwo eɖea ta, eye wòate ŋu aɖo ɖase le eŋu la, nye nu vevi eve: Womate ŋu akɔ wò gaɖoɖoɖe ɖe wò ɖoɖoɖe ŋu o, eye gaɖoɖoɖe ƒe nuɖoɖo gbogbɔawo ko wòɖea ɖe go.

## Gɔmeɖoɖo ƒe glɔsari

| Term | Gɔmeɖeɖe bɔbɔe |
|---|---|
| Gaɖoɖoɖe ƒe ɖoɖonu | Gaɖoɖowo ƒe ƒuƒoƒo ƒe ɖoɖonu bubu si Valar Group tu, eye wòwɔa gaɖoɖoɖea; wò Zcash didienuwo melia yi edzi o |
| Snapshot ƒe dzi teƒe | Mainnet gaɖoɖowo ƒuƒoƒe si ƒe ga siwo le amewo ƒe asime ƒoa gaɖoɖoɖe ƒe ŋusẽ ƒu (NU7 ƒe gaɖoɖoɖe la, gaɖoɖowo ƒuƒoƒe 3,459,350) |
| Gaɣaɣla ɖeɖe dzesi | Didienu ƒe gaɖeɖe ƒe dzesi vevi; ne wodae ɖe go la, eɖoa gaɖoɖoɖe kple didienu ɖe kadodo me, eya ta le gaɖoɖoɖea me la, wotsɔ ɖaseɖigbalɛ wɔe be yeɖe kadodo me o |
| Private Information Retrieval (PIR) | Nyatakakawo ƒe xɔxɔ tso server aɖe gbɔ, eye wòɣaɣla nyatakaka si wobia tsoe |
| Homomorphic ɣaɣlaŋlɔŋlɔ | ɣaɣlaŋlɔŋlɔ si ƒe ciphertextwo ate ŋu aƒo ƒu le wo ɖokui me, negbe woaɖe wo ɖe ɣaɣla me hafi |
| Coordinator multisig | Dɔwɔha 2-of-5 si ɖoa nyabiaseawo kple gaɖoɖoɖe ƒe klí ƒe ɖoɖo, gake mate ŋu akpɔ alo atrɔ gaɖoɖoɖeawo o |
| Gaɖoɖoɖe ƒe ɖoɖoŋudɔwɔha | ɣaɣla dzesi ŋɔŋlɔ 10 alo geɖe siwo ƒoa ɣaɣlaŋlɔŋlɔ ƒe klí si ma ɖe akpa me ƒu, eye woɖea xexlẽ ƒuƒoƒo vɔ la ɖe go ko |
| ɣaɣlaŋlɔŋlɔ ƒe tɔtrɔ si kpe ɖe ɖe dzi | Nuɖoɖo ƒe xɔxɔ, ne klí ƒe akpa siwo sɔ gbɔ, le afi sia la woƒe afã geɖe, wɔ dɔ ɖekae |
| Quorum | ZEC ƒe fexexe ƒe agbɔsɔsɔ 1,000,000 si wòhiã hafi woaxɔ gaɖoɖoɖe la ƒe nuɖoɖo be wòfia gaɖoƒe ƒe amewo ƒe susu |

## Biabia siwo amewo bia zi geɖe

<FaqItem q="Ne meɖo gaɖoɖo la, nye ga liana alo wotsɔe ana anyi?">

Ao. Wotsɔ snapshot ƒe gaɖoɖowo ƒuƒoƒe mea ɖoɖe ɖe gaɖoɖoɖe ƒe ga si le asiwò ŋu, eya ta wò ZEC le teƒe si nèle, eye wòate ŋu ayɔe. Gaɖoɖoɖe wɔa ɖaseɖigbalɛwo le ɖoɖonu bubu dzi, menye Zcash gaɖoɖo o.

</FaqItem>

<FaqItem q="Ame aɖe ate ŋu anya ale si meɖo gaɖoɖo alo ga si le asinye?">

Ao. Woɣaɣla gaɖoɖoɖeawo, eye woɖea xexlẽ ƒuƒoƒo gbogbɔawo ɖe ɣaɣla me ko. Womate ŋu akɔ wò gaɖoɖoɖe ɖe wò ɖoɖoɖe ŋu o, eye woma wò ga si le asiwò me ɖe akpa 16 siwo woɖo ɣeyiɣi na, be wòakpɔ ŋu hã ne ʋu ƒe amewo ƒo ƒu.

</FaqItem>

<FaqItem q="Nu ka si tsi tsitre na ame aɖe be maɖo gaɖoɖo eve, alo aɖo gaɖoɖo kple ga si mele eƒe asime o?">

Gaɖoɖoɖe ɖesiaɖe le zero-knowledge ɖaseɖigbalɛ siwo ɖea fia be ga si le asime le snapshot me ƒe nyateƒe ta, eye PIR ƒe mɔ dzi wotsɔ ɖaseɖigbalɛ si ɖea fia be didienu si le eme la, womeɖe ɖe teƒe aɖeke o, eya ta wogbe gaɖoɖoɖe eve, negbe wòagblɔ didienu si wònye o.

</FaqItem>

<FaqItem q="Ame ka xɔla gaɖoɖoawo ƒe xexlẽ?">

ɣaɣla dzesi ŋɔŋlɔ 10 alo geɖe ƒe ɖoɖoŋudɔwɔha si woma dɔ la, ame aɖeke meɖea nu aɖeke ɖe ɣaɣla me le eɖokui si o. Ele be woƒe afã geɖe wɔ dɔ ɖekae hafi woaɖe xexlẽ ƒuƒoƒoawo ɖe go, eye gaɖeɖe ɖesiaɖe kplɔa nyateƒe ƒe ɖaseɖigbalɛ si amewo katã kpɔa kple eƒe vɔ.

</FaqItem>

<FaqItem q="Nuɖoɖoa de asi na amewo?">

Enye gaɖeƒe ƒe amewo ƒe susu ƒe nyatakaka, si ŋusẽa tu ɖe ga si le asime ŋu. Ena Zcash ƒe dziɖuɖu si nɔa edzi la nyatakaka, eye mewɔa tɔtrɔ aɖeke le eɖokui si o.

</FaqItem>

<FaqItem q="Mawɔe alo makpɔ nu le eme nyateƒetɔe?">

Ɛ̃. Valar Group da gaɖoɖoɖe ƒe ɖoɖonu ƒe software, circuits, PIR system, kple xexlẽ ƒuƒoƒo ƒe dɔdzrala ɖe go, ale be ame sia ame ate ŋu akpɔ wo me, eye wòazã wo.

</FaqItem>

## Kpɔ wò sidzedze

**Ne woɣaɣla gaɖoɖoɖe ɖesiaɖe, eye gaɖoɖola ɖesiaɖe le ɣaɣla me la, aleke ame sia ame ate ŋu anya be xexlẽ ƒuƒoƒo si woɖe ɖe go la nyateƒe, eye ame aɖeke meɖo gaɖoɖo eve o?**

ɖaseɖigbalɛ etɔ̃ wɔa dɔa. Gaɖoɖoɖe ɖesiaɖe kplɔa zero-knowledge ɖaseɖigbalɛ si ɖea fia be ga si le snapshot me le eƒe akpa, eya ta womebua gaɖoɖo si mekpɔ ga ɖe megbe o. PIR ƒe mɔ dzi wotsɔ ɖaseɖigbalɛ si ɖea fia be didienu si le eƒe teƒe la, womemɔe o, eye womana ame aɖeke maɖo gaɖoɖo eve kple gaɖoɖo si meɖe didienua ɖe go o. Eye ne ɣaɣla dzesi ŋɔŋlɔawo ɖea xexlẽ ƒuƒoƒoawo ɖe go la, wo ɖesiaɖe ɖea nyateƒe ƒe ɖaseɖigbalɛ aɖe ɖe go, eya ta ɣaɣla dzesi ŋɔŋlɔ blibo siaa ate ŋu akpɔ be wotsɔ gaɖoɖoɖe siwo wotsɔ ɣaɣlaŋlɔŋlɔ wɔ la ɖe xexlẽ ƒuƒoƒoa gɔme le nyateƒe me.

## Nu siwo míeɖe ɖe go

- [NU7 Coinholder Vote announcement (Valar Group and Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - forum ƒe nyatakaka si ɖo gaɖoɖeɖe ƒe ŋutinya, snapshot ƒe dzi teƒe, kple ɖoɖo ɖe anyi
- [The Coinholder Voting Chain: technical design](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - mɔ̃ sia ƒe ŋutinya kɔkɔe si míesɔ axa sia ŋu
- [Valar Group shielded voting documentation](https://valargroup.gitbook.io/shielded-vote-docs) - nyatakaka si wotsɔa ŋuɖoɖo na ɖoɖonu ƒe gaɖoɖoɖe, eye wòle ɣe sia ɣi
- [Valar Group voting code and audits (GitHub)](https://github.com/valargroup/vote-sdk) - dɔwɔnua ƒe code si le go, kple eƒe dzro kpɔkpɔ

## Axawo siwo kpe ɖe esia ŋu

- [Private Information Retrieval](/zcash-tech/private-information-retrieval) - didienu mekpɔkpɔ ƒe ɖaseɖigbalɛ ƒe mɔ si tsi tre na gaɖoɖoɖe eve le ɣaɣla me
- [Ironwood](/zcash-tech/ironwood) - gaɣaɣla gaƒuƒoƒo si ƒe ga si le asime wɔa gaɖoɖoɖe ƒe ŋusẽ ƒu
- [zk-SNARKs](/zcash-tech/zk-snarks) - ɖaseɖigbalɛ ƒe ɖoɖo si wotsɔ na ga si le asime kple gaɖoɖoɖe ƒe ɖoɖe ƒe ɖaseɖigbalɛ
- [Shielded Pools](/using-zcash/shielded-pools) - nu ka wòanye gaɣaɣla si le asime, eye nu ka ta wòanɔ ɣaɣla me
- [Zcash Funding and Governance overview](/zcash-community/zcash-governance) - ale si gaɖoɖeƒe ƒe susu ƒe nyatakaka sia dea akpa le Zcash ƒe ɖoɖo ƒe dɔwɔwɔ bɔkɔɔ me
- [Shielded Labs](/zcash-organizations/shielded-labs) - coordinator multisig ƒe ʋu atɔ̃awo dometɔ ɖeka
