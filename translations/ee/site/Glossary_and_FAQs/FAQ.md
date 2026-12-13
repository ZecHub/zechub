# Nyabiase siwo wobia zi geɖe

Nyabiase siwo wobia zi geɖe tso Zcash ŋu. Ne èle Zcash client ƒe ƒeɖoɖo kple dɔwɔwɔ ƒe gbegblẽwo ɖem, kpɔ [official troubleshooting guide](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Ŋuɖoɖo siwo le kaba

<FaqGlance items='[{"label":"ZEC ƒle","text":"Le exchangewo, DEXs alo swap platformwo dzi.","href":"#how-can-i-acquire-zcash"},{"label":"ɣaɣla [Privacy]","text":"Gaɖoɖo siwo ɣaɣla [shielded] la ɣla dɔwɔla, gaɖoɖo ƒe home, kple xɔla.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Wɔwɔ megale o. Zã Zebra, Zaino kple Zallet fifia.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Eli do ŋgɔ tso July 28, 2026. Ele teƒe be ga siwo ɣaɣla la wòle be woatrɔ.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Nu veviwo

<FaqItem q="Nukae nye Zcash?">

Zcash nye ga si le digital me, si wɔa gaɖoɖo bɔbɔe, ɣaɣla, eye adzɔwo le sue. Ɣaɣla [privacy] nye nu vevi si le Zcash me. Ede zero-knowledge proofs ŋgɔ na be woaɣla gaɖoɖo katã.

Gakotoku geɖe li, siwo na wò ate ŋu aɖo fexexe enumake, le telefon dzi, le dedie, eye ɣaɣla: [Wallets](/using-zcash/wallets)

</FaqItem>

<FaqItem q="Aleke mate ŋu axɔ Zcash?">

Àte ŋu aƒle ZEC le [custodial exchanges](/using-zcash/custodial-exchanges), [DEXs](/using-zcash/dex), alo [centralized swap platforms](/using-zcash/centralized-swaps) dzi.

Àte ŋu hã aƒle Zcash le ameawo dome, alo nàxɔe to nukuku me.

</FaqItem>

<FaqItem q="Nukae nye nɔnɔme si li tsitotsito le Zcash kple cryptocurrency bubuwo dome?">

Zcash ɣaɣla wu Bitcoin alo Ethereum le nɔnɔme me. Etsɔa gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣi si nye sekɔndi 25 (tso esime NU7 dze dɔ wɔwɔ le November 2026, si tso sekɔndi 75 dzi), adzɔ si le sue, kple mɔ̃ ƒe sewo trɔtrɔ siwo wɔa zi geɖe.

Dɔwɔlawo ate ŋu atia gaɖoɖo siwo nye **nuwo ƒe ʋuʋuɖi** alo **ɣaɣla**. Ne èdi nyatakaka bubuwo la, kpɔ [A Shielded Ecosystem](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Zcash Ɖe ɣaɣla vavãa?">

**Ɛ̃.** Zcash ɣla dɔwɔla, gaƒoƒo, kple xɔla ƒe nyatakaka ne gaɖoɖo la ɣaɣla.

Zcash mewɔa nu siawo **o**:

- Meɣla multisignature gaɖoɖowo (FROST integration le mɔ dzi)
- Meɖoa xɔxɔme ɖe gaɖoɖo siwo ʋuʋu la ŋu
- Meɣla IP addresses o

Nuxlɔ̃me bubu: [A Shielded Ecosystem](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="Aleke woɖua dzi Zcash protocol?">

Woɖua protocol la dzi to **Zcash Improvement Proposal (ZIP)** ƒe mɔ nu. Ame sia ame ate ŋu aɖo ŋgɔ ZIP. Ha la ƒoa nu tso ŋgɔdonuwo ŋu, eye woxɔa wo alo wogbe wo to ZIP editorawo dzi:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Woŋlɔa ɖoɖowo ɖe specification la me, eye wodoa wo ŋusẽ ɖe ɖoɖonu dzi ne network la xɔ wo.

</FaqItem>

## Dɔɖo kple xɔxɔ

<FaqItem q="Afikae nye nye gaɖoɖo?">

Xlẽ [our guide to block explorers](/guides/blockchain-explorers) gbã. Emegbe kpɔ [Zcash Block Explorer](https://mainnet.zcashexplorer.app).

Ɖe gaɖoɖo la ƒe ɣeyiɣi si wòate ŋu asẽ ɖe sia 25 miniti alo ŋutilã ƒe gaŋuɖoɖo ƒe ɣeyiɣi si le ɖoɖo me o. Kpɔ gaɖoɖo ƒe ɣeyiɣi si wò gakotoku ŋlɔ, eye kpɔ be nukuku de gaɖoɖo gbãtɔ la dzi ɣa. Ne wò ɣeyiɣi la va yi hafi woakuku gaɖoɖo la, meɖo ɖoɖonu dzi o; wò ɣeyiɣi si va yi la mewɔa gaɖoɖo si trɔa ga nana o. Na gakotoku la ƒe sync nava va edzi hafi nàwɔ eƒe nyagbɔgblɔ si ku ɖe gaɖoɖo la gɔme. Kpɔ [transaction troubleshooting](/using-zcash/transactions#troubleshooting-stuck-transactions) kple [ZIP 203](https://zips.z.cash/zip-0203).

**Nɔnɔme siwo zɔna zi geɖe siwo ta gaɖoɖo ate ŋu maɖe o:**

- Xexlẽme ƒe kadodo bu
- Gaɖoɖo ƒe adzɔ le sue
- Network la ƒe dɔwo sɔ gbɔ
- Nu siwo ʋuʋu la ƒe inputwo sɔ gbɔ (gaɖoɖo la lolo akpa)

**Nyagbɔgblɔ siwo ana nàwɔ dɔa dedie:**

- Zã kadodo si le ɖeɖe me
- Xe adzɔ si woɖo ɖi (alo si sɔ gbɔ wu ne èdi be woawɔe kaba)
- Lala, eye nàgbugbɔ adɔ wɔe emegbe
- Zã input siwo mesɔ gbɔ o, be gaɖoɖo la nasue

</FaqItem>

## Software kple mɔ̃ ƒe sewo trɔtrɔ

<FaqItem q="zcashd mewɔa dɔ o, nukae mawɔ azã fifia?">

Wogblẽ zcashd ɖi. Version 6.20.0 ɖe eɖokui ɖa le gaɖoɖowo ƒuƒoƒe 3417100 dzi le July 18, 2026, eye medze ŋgɔ be wòakpɔ ŋu na Ironwood (NU6.3) o, eya ta version si kplɔe ɖo si wòate ŋu atrɔ ɖe eŋu mele o.

Zã Z3 stack la le eƒe teƒe. Program etɔ̃ ma dɔ si zcashd wɔna ɖe eɖokui me la:

- **[Zebra](/zcash-tech/zebra-full-node)** ɖea ɖoɖonu la me nyateƒe
- **[Zaino](/zcash-tech/zaino)** ɖea eŋu nyatakaka, eye wòna gakotokuwo nyatakaka
- **[Zallet](/zcash-tech/zallet)** xɔa wò ga

[Zakura](/zcash-tech/zakura-node) nye ɣaɣla dzesi ŋɔŋlɔ blibo bubu. Ewɔa zcashd hã ɖe eɖokui dzi, si kpena ɖe eme ne software bubuwo le ɖoɖo si xɔa interface xɔxɔ si xɔgbɔ la ŋu.

Dze egɔme kple [migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="Aleke mawɔ atsɔ nye zcashd gakotoku ayi Zallet?">

Zallet trɔa `wallet.dat` si wòle xoxo, eya ta wò ga kple gaɖoƒe ƒe dzesiwo anɔ asiwò.

Wɔ wò backup gbã kple `wallet.dat`, eye nàɖo [migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet) ƒe mɔ. Ɖe backup la me ɖa hafi èka ɖe wò ga ƒe home dzi le Zallet.

[Zallet quick reference](/using-zcash/zallet-quick-reference-guide) ɖoa ŋu na mɔnuŋlɔɖi siwo wòazã ɣesiaɣi ne èwɔ ɖoɖo la vɔ.

</FaqItem>

<FaqItem q="Nukae nye Ironwood, eye ele be mawɔ nu aɖe?">

Ironwood nye network upgrade NU6.3, si dze dɔ wɔwɔ gɔme le mainnet dzi tso gaɖoɖowo ƒuƒoƒe 3,428,143 dzi le July 28, 2026. Etsɔ gaƒuƒoƒo si ɣaɣla, si woɖo ɖe circuit si woɖɔ ɖo dzi, eye etsɔa gaƒuƒoƒo si xoxo [Orchard](/using-zcash/shielded-pools) ƒe nuwuwu, eya ta ame sia ame ate ŋu aɖo ɖase be womewɔ ZEC o.

**Ne wòle ga siwo ɣaɣla la, ele teƒe be wòawɔ mɔa wo.** Nuwo ate ŋu ado tso Orchard me kple [the turnstile](/zcash-tech/the-turnstile) ko, eye gakotokuwo wɔa mɔa zi ɖeka o, eye wòwɔna le mɔ vovovowo nu. Biabia wò gakotoku ƒe nudzrala hafi nàtrɔ nu aɖeke le asi me.

Xlẽ [Ironwood](/zcash-tech/ironwood) be nànya nu si trɔ kple eƒe ta.

</FaqItem>

<FaqItem q="Ɣaɣla dzesi ŋɔŋlɔ blibo ka dzie mawɔ dɔ?">

**[Zebra](/zcash-tech/zebra-full-node)** nye trɔtrɔ si dze ŋgɔ le zcashd teƒe, eye nye dzesi ŋɔŋlɔ si migration guide la bu be wòazã. Tia eya, negbe wòle taɖodzinu aɖe si tae mèwɔe o.

**[Zakura](/zcash-tech/zakura-node)** nye dɔwɔwɔ ƒe mɔ bubu, si woŋlɔ ɖe ta be wòatsɔ ɖe dɔwo sɔ gbɔ, si synca kabakaba, eye si woŋlɔ be wòate ŋu atsi gaɖoɖowo ƒuƒoƒe siwo mehiã o. Tiae ne nu siawo hiã wò, alo ne software si le wò asime le zcashd gblɔm yewòle ŋu.

Wo eveawo ɖea ɖoɖonu ma ɖe nyateƒe, eya ta esi wòtia enye dɔwɔwɔ ƒe taɖodzinu, menye gbegbɔgblɔ ɖi taɖodzinu o.

</FaqItem>

<FaqItem q="Afikae mate ŋu adi nya aɖe le release note me?">

Kpɔ [Zcash Library](/glossary-and-faqs/zcash-library). Eƒo nu tso dzesi ŋɔŋlɔ kple gakotoku ƒe software, gaƒuƒoƒo siwo ɣaɣla, kple ZIP xexlẽdzesi siwo doa dzesi zi geɖe ŋu.

</FaqItem>

## Nunyawo siwo woɖoa ŋu vevie

| Nunya si me wogblẽ | Ŋuɖoɖo si le ete |
| --- | --- |
| Ɖe Zcash nye coin si dziɖuɖu ƒe akpa ɖeka koe le asime? | Ao. Trademark agreement la meɖe mɔ na Zcash Foundation alo ECC be woawɔ nu si tsi ha la ƒe gbegbɔgblɔ ɖi ŋu o. Woda ɖase be dziɖuɖu la ha nuɖo agni (kpɔ [Messari report](https://messari.io/report/decentralizing-zcash)). Ha la ƒe ɖoɖowo, ZecHub, kple Zcash Foundation A/V Club katã na ame geɖe ŋu be woate ŋu akpɔ akpa. |
| Ɖe Zcash le eme gaɣaɣa? | Ao. Gaɣaɣa mele Zcash alo cryptographic software si míewɔ ɖeɖe o, eye míawɔe gbeɖe o. |
| Ɖe corporation aɖe ɖua Zcash dzi? | Emegblẽ. Ne míewɔa dɔ kple asitsala aɖewo le dɔdzikpɔkpɔ ta hã la, Zcash nɔa eƒe ɖokuibɔbɔ dzi kple ha nuɖo agni. Dɔwɔla siwo ɖua wo ɖokuiwo la dometɔ geɖe wɔa dɔ ɖekae be woado ɖe ɖokuibɔbɔ kple ɣaɣla ƒe hakpata ŋu. |
| Zcash ƒe ɣaɣla susua wu privacy coin bubuwo | Ao. Monero/Grin ƒe nɔnɔme nu ɣaɣla la zãa decoywo (siwo ate ŋu awu wo). Zcash ɣla gaɖoɖo siwo ɣaɣla la ƒe nyatakaka katã, eya ta gaɖoɖo ɖesiaɖe si le gaƒuƒoƒo la me la mesɔ gbɔ ɖe bubuwo o. Kpɔ [Not Private Enough?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**Nusi woɖo ŋu vɔ:** October 2026
**Èdi be yèawɔ akpa?** [Edit this page on GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
