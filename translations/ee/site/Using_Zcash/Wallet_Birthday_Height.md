<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Gakotoku ƒe ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe

> Gaɖoɖowo ƒuƒoƒe si wò gakotoku dze egɔme le esime wògbugbɔ wò sika ƒe dodokpɔ. Ŋlɔe ɖe wò ɖoɖeɖe nya ŋu.

Nu si nànya: nu si ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe nye, nu ta si gakotoku ɣaɣla hia wo, nu si dzɔna ne wògblẽ ɖe megbe alo wòtsɔe ɖe ŋgɔ akpa, eye ale si nàte ŋu akpɔ, atɔ asi alo atrɔe le ZODL, Zkool, zingo-cli kple Zallet.

Gakotoku ƒe ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe nye gaɖoɖowo ƒuƒoƒe ƒe nɔmba: ɖoɖonu dzi teƒe si wò gakotoku kpɔa eya ŋutɔ ƒe gaɖoɖowo tso. [ZIP 326](https://zips.z.cash/zip-0326) ɖee fia be enye nɔmba si teƒe wòle le te, si gakotoku nya, le gaɖoɖo gbãtɔ si me akɔntabubu la ate ŋu axɔ ga la me. Ne wò wɔ gakotoku, dɔwɔnu la ŋlɔa ŋkeke dzidzi la na wò. Ne ègbugbɔ akɔntabubu aɖe ɖo tso ɖoɖeɖe nya alo nukpɔsafui ŋu, ele be nàtsɔe agagbugbɔ, elabena nya siwo le ɖoɖeɖe nya me xɔe o.

Nu ta si esia vevie. Ne ŋkeke dzidzi la le megbe akpa, gakotoku si wògbugbɔ ɖo aɖe fiae be sika la sɔ gbɔ o, alo eƒe dodokpɔ nye 0, togbɔ be ga la le ɖoɖonu dzi nyuie. Ne eɖo ŋgɔ akpa, gbugbɔɖoɖo si ate ŋu axɔ ɣeyiɣi sue la ate ŋu axɔ gaƒoƒo geɖe. Ŋlɔ nɔmba la ɖe ŋkeke si me nèwɔ ɖoɖeɖe ɖe ŋu ƒe ŋkeke la, eye ètsɔa sekanɔnu vɔ̃ siawo katã ɖa.

## TL;DR

- Ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe nye gaɖoɖowo ƒuƒoƒe si wò gakotoku dze egɔme le esime wòle gaɖoɖowo ƒuƒom. Ele be wòanɔ gaɖoɖo gbãtɔ si wò gakotoku wɔ la alo le ete.
- Ne wògblẽ ɖe megbe akpa: fexexe siwo xɔ wò hafi ŋkeke dzidzi la mekpɔa wo o, eye dodokpɔ la meɖea nu nyuie o. Ga la gale afi ma; gbugbɔ ɖoɖo alo gagbugbɔ kpɔe kple gaɖoɖowo ƒuƒoƒe si le ŋgɔ.
- Ne wòtsɔe ɖe ŋgɔ akpa: naneke mele ɖe wò ŋu o, gɔmedzedze ƒe sync koe axɔ ɣeyiɣi didi.
- Wò ɖoɖeɖe nya me ɖe ŋu o. ZODL fia nu le ɖoɖeɖe nya ƒe ekran dzi, Zkool yɔe be "Birth Height", zingo-cli hia `--birthday`, eye Zallet hia `birthday_height` be wòagbugbɔ akɔntabubuwo ɖo.
- Ne mènya nɔmba la o, tia gaɖoɖowo ƒuƒoƒe si nèka ɖe edzi be ele ŋgɔ: ZODL ƒe ɣleti dzi kpɔɖeŋu, [Wallet Birthday dɔwɔnu](https://zechub.wiki/tools?tool=wallet-birthday) le wiki dzi, alo mɔ̃ ƒe sewo trɔtrɔ ƒe gaɖoɖowo ƒuƒoƒe si wòva do ŋgɔ na wò dze egɔme.

## Nɔnɔmetata

Bu be èbia asitɔwo ƒe xɔ me dɔwɔla be wòakpɔ agbalẽ ɖe sia ɖe si woŋlɔ ɖo na wò. Agbalẽ ƒe akpa me nya aɖeke mele o, eye dɔwɔla la ele be wòadzɔ wò asafui la ɖe akpa ɖe sia ɖe ŋu le nyatakaka me. Gblɔ be "Dze egɔme tso ŋkeke si me metso afii" eye nyadi la anɔ bɔbɔe, eye nu sia nu anɔ eme. Gblɔ be "Dze egɔme tso ɣleti si va yi" eye agbalẽ xoxoawo makpɔ wo akpɔ o. Gblɔ be "Dze egɔme tso ŋkeke si me woɖo xɔ la" eye naneke makpɔ o, gake nyadi la axɔ ɣeyiɣi didi.

## Nu ta si gakotoku ɣaɣla hia teƒe si wòadze egɔme

Fexexe ɣaɣla ɣaɣla ɖoɖe na agaxɔla, eye naneke mele ɖoɖonu dzi si ɖea gaɖoɖowo ƒe domenyawo na amesiame o. Gakotoku kpɔa eya ŋutɔ ƒe ga la to ɣaɣlaŋlɔŋlɔ kpɔkpɔ me: etsɔa eƒe nukpɔsafuiwo dɔa ɣaɣla ɖoɖo sia ɖe sia ɖe me eye wòléa esiwo wɔ dɔ ([ZIP 307](https://zips.z.cash/zip-0307)). Gakotoku nyatakaka si hiã ƒe mɔ hia be wòatsɔ nyatakaka siawo ɖe light wallet server si tso gaɖoɖo ɖe sia ɖe si wòkpɔ me, eye ta la gaɖoɖowo kpɔkpɔ la bia bandwidth hã kple ɣeyiɣi.

Ŋkeke dzidzi la ɖea afi si wò gakotoku ate ŋu adze egɔme le la fia. Zkool ƒe agbalẽ ɖee fia be wòle gaɖoɖowo siwo le dzidzi gaɖoɖowo ƒuƒoƒe la ŋgɔ la gblẽm, elabena gaɖoɖowo miliɔn geɖe ate ŋu anɔ wò la ŋgɔ na wòakpɔ wo. Gakotoku la hã léa nu si note commitment ƒuƒoƒe ƒe nɔnɔme nɔ le gaɖoɖo si le dzidzi la ŋgɔ tẽtẽ la me, ale be wòate ŋu awɔ Merkle mɔ si wòhia be wòatsɔ aɖe didienu siwo wòkpɔ la me le fexexe. Le Zcash gakotoku library me, dua nɔnɔme la nye ŋkeke dzidzi ŋkɔŋlɔɖe ƒe akpa ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Ɖoɖeɖe nya mate ŋu atsɔ ŋkeke dzidzi la ayi o. [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) nya la ɖoa random entropy kple checksum koe ɖe eme, eye ta la ele be woaŋlɔ ŋkeke dzidzi la ɖe akpa bubu. ZODL ɖea backup la gɔme be enye nya 24 la kple gaɖoɖowo ƒuƒoƒe si wòate ŋu atsɔ kpee, gakotoku ƒe ŋkeke dzidzi ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).

## Ne wògblẽ ɖe megbe alo wòtsɔe ɖe ŋgɔ akpa

| Ŋkeke dzidzi si nètsɔ ɖo | Nu si dzɔna | Nu si nàwɔ |
|---|---|---|
| Le gaɖoɖo gbãtɔ ŋu alo ɖe eŋgɔ vie | Woakpɔ nu sia nu, eye sync la axɔ ɣeyiɣi si sue wu | Naneke o |
| Le gaɖoɖo gbãtɔ ŋgɔ akpa | Woakpɔ nu sia nu, gake sync gbãtɔ la axɔ ɣeyiɣi didi eye atsɔ data geɖe | Naneke o, alo lɔ̃ ɣeyiɣi |
| Le gaɖoɖo gbãtɔ megbe | Maɖe ga siwo woxɔ hafi ŋkeke dzidzi la me o, eye ta la dodokpɔ kple history la nyo o | Gbugbɔ ɖoɖo alo gagbugbɔ kpɔe kple gaɖoɖowo ƒuƒoƒe si le ŋgɔ (kpɔ ete) |

ZIP 326 ɖoɖo be esia ŋgɔ la, gakotoku ate ŋu atsɔ ŋkeke dzidzi si le ŋgɔ akpa la zãa le dedie me. Zkool ƒe ɖeɖeɖe gblɔa nya ma tso dzikpɔla la ƒe nuvɔ̃: ele be xexlẽme la ɖu ŋkeke dzidzi nyateƒe la dzi.

Ga si ŋkeke dzidzi le megbe akpa ɣaɣla la mebu o. Eganɔ ɖoɖonu dzi, eye wò asafuiwo gale eŋu; gakotoku koe mekpɔ gaɖoɖowo ma o.

Gakotokuwo tsɔa ŋkeke dzidzi la hã le gaƒuƒoƒo siwo woakpɔ la tiana me. ZIP 326, si nye draft haɖe, gblɔ na gakotokuwo be womakpɔ Orchard gaƒuƒoƒo la o na akɔntabubu si ŋkeke dzidzi la le Ironwood mɔ̃ ƒe sewo trɔtrɔ la megbe (NU6.3, gaɖoɖowo ƒuƒoƒe 3,428,143), elabena akɔntabubu si wowɔ le mɔ̃ ƒe sewo trɔtrɔ ma megbe la mate ŋu axɔ ga aɖeke tso Orchard gaƒuƒoƒo me o.

## Ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe kpɔkpɔ

- **ZODL.** Woɖea ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe fia le ɖoɖeɖe nya backup ƒe ekran dzi ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Àte ŋu aʋu ekran ma ɣeyiɣi ɖe sia ɖe tso "..." meŋu: More > Advanced Settings > Zodl Recovery Phrase ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Akɔntabubu ɖe sia ɖe li ŋkeke dzidzi gaɖoɖowo ƒuƒoƒe, eye wòate ŋu akpɔe atrɔe le akɔntabubu la ƒe edit page dzi ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `birthday` command la nɔŋlɔe, eye `recovery_info` nɔŋlɔa seed phrase la kple ŋkeke dzidzi la kple akɔntabubuwo ƒe xexlẽme ([zingo-cli commands](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** Backup ɖeɖeɖe la bia wò be nàŋlɔ nu siawo ɖe akɔntabubu ɖe sia ɖe ta: seed fingerprint, ZIP 32 akɔntabubu ƒe index, akɔntabubu ƒe ŋkɔ kple ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe ([Zallet book](https://zcash.github.io/zallet/guide/backup.html)).
- **Gakotoku bubuwo.** Lɔ̃ backup alo settings ƒe ekranwo me hena "birthday", "birth height" alo gaɖoɖowo ƒuƒoƒe. Ne wò gakotoku mefia nane o, ŋlɔ ŋkeke si me nèwɔe ɖo.
- **Wiki dɔwɔnu.** [Wallet Birthday dɔwɔnu](https://zechub.wiki/tools?tool=wallet-birthday) wɔ gaɖoɖowo ƒuƒoƒe ƒe ɖoɖo tso ŋkeke si nèŋlɔ ɖo ŋu.

## Ne mènyae o

1. Di ŋkeke si wò gakotoku ate ŋu axɔ ZEC gbãtɔ: wò gaŋuɖoɖo gbãtɔ tso gatrɔƒe, fexexe xoxo, alo ŋkeke si nèɖo app la.
2. Zã [Wallet Birthday dɔwɔnu](https://zechub.wiki/tools?tool=wallet-birthday) le wiki dzi: ŋlɔ ŋkeke si ƒe ɖoɖo kpɔtɔ, eye wòatsɔ gaɖoɖowo ƒuƒoƒe ƒe nɔmba na wò.
3. Le ZODL me, zã **Estimate block height** le gbugbɔɖoɖo me, eye tia ƒe kple ɣleti si nèdze gakotoku la zã ge ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Ne menye nenema o la, zã mɔ̃ ƒe sewo trɔtrɔ ƒe gaɖoɖowo ƒuƒoƒe si va do ŋgɔ na ŋkeke ma. Gaɖoɖo ɖe sia ɖe si le wò gaɖoɖo gbãtɔ ŋgɔ wɔa dɔ, eye ame ate ŋu akpɔ esiwo siawo bɔbɔe:

| Mɔ̃ ƒe sewo trɔtrɔ | Gaɖoɖowo ƒuƒoƒe ƒe nɔmba | Ŋkeke (UTC) |
|---|---|---|
| Sapling | 419,200 | October 29, 2018 |
| Canopy | 1,046,400 | November 18, 2020 |
| NU5 | 1,687,104 | May 31, 2022 |
| NU6 | 2,726,400 | November 23, 2024 |
| NU6.1 | 3,146,400 | November 24, 2025 |
| Ironwood (NU6.3) | 3,428,143 | July 28, 2026 |
| NU7 | 3,543,405 | November 6, 2026 |

Gaɖoɖowo ƒuƒoƒe ƒe nɔmbaawo tsoa mɔ̃ ƒe sewo trɔtrɔ ɖe sia ɖe ƒe ZIP me, eye [Network Upgrades](../start-here/network-upgrades) nyati la ɖea wo katã fia. Be nàte ŋu ade eŋu ɖe ete: xexlẽe le gaɖoɖo si nènya ƒe ŋu: mɔ̃ ƒe sewo ƒe ŋkeke si wògbɔna nye gaɖoɖowo 75 ƒe ƒe ɣeyiɣi gɔme tso Blossom le December 2019, eye eɖo ɖe 1,152 gaɖoɖowo le ŋkeke ɖeka me ([ZIP 208](https://zips.z.cash/zip-0208)), eye gaɖoɖowo 25 ƒe ƒe ɣeyiɣi gɔme tso NU7, eye eɖo ɖe 3,456 le ŋkeke ɖeka me ([ZIP 218](https://zips.z.cash/zip-0218)). Gaɖoɖowo ƒe ɣeyiɣi nyateƒe trɔna, eye ta la tsɔ eŋu kpɔɖeŋu ɖe ŋgɔ akpa.

5. Ne mènya naneke o la, Sapling ƒe activation height, 419,200, ɖo ŋgɔ akpa na gakotoku ɖe sia ɖe ƒe ga ɣaɣla si wògbugbɔ ɖo tso ɖoɖeɖe nya me. Gaɣaɣla asafui siwo woɖoa tso seed ŋu ([ZIP 32](https://zips.z.cash/zip-0032)) dze egɔme tso Sapling, elabena woŋlɔ mɔ si woɖo ɖe Sprout ŋu gɔme gã, ke womazãe kpɔ o. Gaɖoɖowo kpɔkpɔ tso afi ma axɔ ɣeyiɣi didi le telefon me. zingo-cli hã xɔa `--birthday 0` be wòakpɔ tso ɖoɖonu ƒe gɔmedzedze, eye eƒe README gblɔ be esia asɔ ɣeyiɣi didi. Gaɖoƒe ƒe dzesi nuwo li tso gɔmedzedze ke, eye zcashd gakotoku ate ŋu anɔ xoxo wu Sapling; Zallet book la ɖea esia fia le esime wòɖea ale si eƒe zcashd migration tia ŋkeke dzidzi la gɔme.

## Ŋkeke dzidzi si wògblẽ ɖe megbe la trɔtrɔ

- **ZODL.** Gbugbɔ ɖoɖo kple ŋkeke dzidzi si le ŋgɔ. Ka ɖe edzi be woɖo wò ɖoɖeɖe nya ŋu, reset app la tso "..." menu me (More > Advanced Settings > Reset Zodl), eye gbugbɔ ɖoɖo kple gaɖoɖowo ƒuƒoƒe si le ŋgɔ. ZODL ƒe support nyati si le Keystone akɔntabubu gagbugbɔ kpɔkpɔ ŋu zãa mɔ siawo ([ZODL support](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone kple ZODL.** Ne ètsɔ Keystone si le ZEC si yɔ ɖo xoxo kple ZODL install ƒe yeyea ɖo, ZODL fia Keystone ƒe ga koe tso ŋkeke si nètsɔe ƒo ƒu. Mɔ si wòate ŋu azã le nyati ma me: reset, gbugbɔ ɖoɖo kple ŋkeke dzidzi si le ŋgɔ ŋutɔ na ŋkeke si nèdze ga ɖade Keystone me, trɔ telefon la ɖo airplane mode enumake, tsɔ Keystone ƒo ƒu, eye emegbe trɔ airplane mode ɖa eye na wò sync.
- **Zkool.** Trɔ ŋkeke dzidzi gaɖoɖowo ƒuƒoƒe le akɔntabubu la ƒe edit page dzi. Zkool emegbe ɖea akɔntabubu la ƒe sync data ɖa eye wòsync ake tso gaɖoɖowo ƒuƒoƒe yeyea me, eye wò ga mebu o ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` ɖea ɖoɖonu ƒe data ɖa eye wòsync ake tso ŋkeke dzidzi si wowɔ ɖo me. Be nàzã ŋkeke dzidzi si le ŋgɔ, gbugbɔ ɖoɖo ɖe `--data-dir` yeye me kple `--birthday` si le te, elabena gbugbɔɖoɖo ɖe directory si gakotoku le eme xoxo me la medze o ([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Gakotoku zcashd la ɖoɖo ayi Zallet

Ne Zallet trɔa zcashd gakotoku, etsɔa gakotoku la ŋutɔ ƒe gaɖoɖowo wɔa ŋkeke dzidzi ƒe ɖoɖo. Zallet book la ɖoɖo be ne zebrad mesync gaɖoɖo siwo ŋu gaɖoɖowo siawo le ŋu o, migration la ate ŋu ati ŋkeke dzidzi si le megbe na gakotoku ƒe history le nɔnɔme aɖewo me, bɔbɔe, be maɖe nya vɔ̃ aɖeke o; kpɔɖeŋu: ne gɔmedzedze ƒe dɔwɔwɔ la tso ŋkeke si va do ŋgɔ na Overwinter. Na zebrad ƒe sync yi ɖoɖonu ƒe nɔƒe si wòle fifia va se ɖe migration ŋkeke ([Zallet book](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). [migration ɖeɖeɖe](../guides/migration-guide-zcashd-to-zebrad-zallet) la ɖea mɔ bubuwo ƒe gɔme.

## Le eŋu kple wò backup

- Ŋlɔ ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe le wò ɖoɖeɖe nya ŋu, kple gakotoku app la ƒe ŋkɔ. ZODL bu nya 24 la kple gaɖoɖowo ƒuƒoƒe be enye backup ɖeka.
- Ne ètsɔ akɔntabubu bubuwo kpee emegbe la, ŋlɔ ŋkeke dzidzi na wo ɖe sia ɖe. Zallet ŋlɔa ɖeka na akɔntabubu ɖe sia ɖe, eye Zkool léa ɖeka na akɔntabubu ɖe sia ɖe.
- Ŋkeke dzidzi la nye gaɖoɖowo ƒuƒoƒe ƒe nɔmba koe. Mate ŋu ade ga alo ɖe nu aɖe fia o, gake eɖea ŋkeke si me wode gakotoku la zã gɔme kpɔɖeŋu; gbugbɔɖoɖo hia e, eye ta la lé e kple nya la.

## Seɖeɖe Vɔ̃ Siwo Wona

- Gakotoku xoxo gbugbɔɖoɖo be ŋkeke dzidzi meŋlɔ o. Zkool, kpɔɖeŋu, zãa ŋkeke dzidzi si le fifia ne ègbugbɔ ɖo eye ègblẽ field la le ɖi (ebia wò be nàɖe edzi te ŋgɔ), eye ta la woagblẽ nu siwo katã le ŋgɔ.
- Ŋkeke dzidzi xexlẽ tso ŋkeke ŋu eye xexlẽme la trɔ le gbɔgblɔ vɔ̃. Trɔ ɖe gaɖoɖowo siwo le ŋgɔ dzi, menye esiwo le megbe o.
- Bu be dodokpɔ 0 le gbugbɔɖoɖo megbe fia be ga la bu. Gbã kpɔ ŋkeke dzidzi la.
- Dze egɔme tso gaɖoɖo 0 alo tso Sapling le telefon dzi ne nènya ɣeyiɣi si nèdze la ɖe kpɔɖeŋu. Wɔa dɔ, gake sync la ate ŋu axɔ ɣeyiɣi didi wu si wòhiã.
- Ŋlɔ ɖoɖeɖe nya la gake ŋlɔ ŋkeke dzidzi la o.

## Nyagɔmeɖeɖe

| Nyagɔme | Gɔmeɖeɖe bɔbɔe |
|---|---|
| Birthday height | Gaɖoɖowo ƒuƒoƒe si gakotoku dze egɔme le esime wòkpɔa gaɖoɖowo; ele be wòanɔ gakotoku la ƒe gaɖoɖo gbãtɔ ŋu alo le ete |
| Block height | Gaɖoɖowo ƒuƒoƒe ƒe nɔmba le ɖoɖonu me, si woŋlɔ xexlẽme tso genesis gaɖoɖo dzi, si nye gaɖoɖo 0 |
| Trial decryption | Wòtsɔa wò asafuiwo ɣaɣla ɖoɖo ɖe sia ɖe me be nàkpɔ esiwo wò tɔ |
| Rescan | Gakotoku ƒe sync data ɖaɖa eye gagbugbɔ ɖoɖonu kpɔ tso gaɖoɖowo ƒuƒoƒe si wòtia dzi |
| Note commitment tree | ɖoɖonu dzi nu siwoŋlɔ ɖe didienu ɣaɣla ŋu; gakotoku hia eƒe nɔnɔme be wòate ŋu aɖe adzɔgbeɖeɖe, le esime wòle fexexe |

## Nyabiase kple Ŋuɖoɖo

Ŋkeke dzidzi la nye akpa aɖe le nye ɖoɖeɖe nya me? Ao. BIP 39 nya la ɖoa data random kple checksum koe ɖe eme. Ŋlɔ ŋkeke dzidzi la ɖe akpa bubu.

Meɖo nye gakotoku eye dodokpɔ la nye 0. Nye ga bu? Menye nenema o. Ne ŋkeke dzidzi si nèŋlɔ le gaɖoɖo siwo nèxɔ la megbe, gakotoku la mekpɔ gaɖoɖowo ma o. Gbugbɔ ɖoɖo alo gagbugbɔ kpɔe kple gaɖoɖowo ƒuƒoƒe si le ŋgɔ, abe si woɖo gɔme le etsɔme ene.

Gakotoku si kpɔa ga koe hia ŋkeke dzidzi hã? Ee. Zkool bia ŋkeke dzidzi gaɖoɖowo ƒuƒoƒe ne ègbugbɔ akɔntabubu ɖo tso asafui ŋu, eye zingo-cli hia `--birthday` kple `--viewkey`. Kpɔ [Viewing Keys](../zcash-tech/viewing-keys).

Nu vɔ̃ aɖe li ne nye ŋkeke dzidzi le ŋgɔ akpa? ɣeyiɣi kple data koe. Naneke mele ɖe wò ŋu o.

Ame aɖe ate ŋu azã nye ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe be wòawɔ nu vɔ̃ ɖe ŋunyea? Eya ŋutɔe nye gaɖoɖowo ƒuƒoƒe nɔmba koe. Metsɔa ŋusẽ na ame be wòaxɔ ga alo gaɖoɖowo o; ate ŋu aɖe ŋkeke si nèdze gakotoku la zã gɔme koe.

## Kpɔ wò nusiwo nènya

Ègbugbɔ gakotoku si nèdze zã ge le March 2024 ɖo, eye nètsɔ NU6 gaɖoɖowo ƒuƒoƒe, 2,726,400, be ŋkeke dzidzi. Nu kae nàkpɔ?

<details>
<summary>Ŋuɖoɖo</summary>

Woɖe NU6 le November 2024, le wò fexexe gbãtɔwo megbe, eye ta la nu sia nu si nèxɔ hafi gaɖoɖo 2,726,400 la maɖe le dodokpɔ kple history me o. NU5 gaɖoɖowo ƒuƒoƒe, 1,687,104 (May 2022), anyo na wò. Gbugbɔ ɖoɖo kple gaɖoɖowo ƒuƒoƒe ma alo bubu si le March 2024 ŋgɔ.
</details>

### Nyatakakawo

- [ZIP 326: NU6.3 Nusiwo wòkpɔna na Gakotokuwo](https://zips.z.cash/zip-0326), ŋkeke dzidzi ƒe gaɖoɖowo ƒuƒoƒe ƒe gɔmeɖeɖe kple gaɖoɖowo kpɔkpɔ ƒe se na Orchard kple Ironwood gaƒuƒoƒowo (draft)
- [ZIP 307: Light Client Protocol for Payment Detection](https://zips.z.cash/zip-0307)
- [ZIP 32: Shielded Hierarchical Deterministic Wallets](https://zips.z.cash/zip-0032)
- [BIP 39: Nya siwo wɔa deterministic asafuiwo](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL support: Wò Zodl ɖoɖeɖe nya backup wɔwɔ](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL support: Wò Zodl gakotoku gbugbɔɖoɖo](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL support: Gakotoku Keystone gagbugbɔ kpɔkpɔ](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool docs: Akɔntabubu ƒe Kpɔla](https://hhanh00.github.io/zkool2/guide/accounts.html) kple [Akɔntabubu Trɔtrɔ](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet book: Backup](https://zcash.github.io/zallet/guide/backup.html) kple [Gakotoku zcashd migration](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) le zcash_client_backend me
- Activation heights: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- [Wallet Birthday dɔwɔnu](https://zechub.wiki/tools?tool=wallet-birthday) le ZecHub wiki dzi

### Kpɔ esiawo hã

[Zcash Gakotoku ƒe Sync](../zcash-tech/zcash-wallet-syncing)

[Ga Gbugbɔxɔxɔ](../using-zcash/recovering-funds)

[Mnemonic Seed Phrases](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Viewing Keys](../zcash-tech/viewing-keys)

[Mɔ̃ ƒe Sewo Trɔtrɔ](../start-here/network-upgrades)

[Gakotokuwo](../using-zcash/wallets)

[Wallet Birthday dɔwɔnu](https://zechub.wiki/tools?tool=wallet-birthday)
