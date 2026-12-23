<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Transactions.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Gaɖoɖowo

ZEC nye ganyawo dome ɖeka si wozãna zi geɖe le internet dzi, eye wozãna le fexexe me. Etsɔ ɣaɣlaŋuɖoɖo ƒe wɔnawo kpe ɖe eŋu, eye esia wɔe be wòate ŋu azãe le gaɖoɖo vovovowo me, abe gaƒoƒo na xɔlɔ̃wo, nuwo ƒleƒle alo nunanawo ene. Ne wòadi be wòana ɣaɣla kple dedienɔnɔ la dzi ŋutɔ, ele vevie be wòase ale si gaɖoɖo vovovowo wɔa le Zcash me.

## TL;DR

- Zcash zãna gaɖoɖo ƒe akpa eve: **ɣaɣla**, si ɣaɣla nyaŋuwo, kple **nuwo ƒe ʋuʋuɖi**, si ɖoŋlɔ wo le gbɔgbɔe.
- Gaɖoƒe ƒe dzesi siwo ɣaɣlana dzea egɔme kple `u` alo `z`. Gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi la dzea egɔme kple `t`, eye wozãa wo abe Bitcoin gaɖoƒe ƒe dzesi ene.
- Wòe tia nu si wòazã le fexexe ɖesiaɖe me. Zcash naa wò ɣaɣla ɖeɖe; ame bubu aɖeke mate ŋu ati wò nu.
- Gatrɔƒe si wòtsɔa ga ɖo le eme la nye teƒe si me ame geɖe ɣlaɣla le. Ne gatrɔƒe la ɖe gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi ko ŋu, ɣaɣla ga la wò ŋutɔ ne wòva ɖo.
- Adzɔwo su ɖe [ZIP 317](https://zips.z.cash/zip-0317) nu, eye wotsɔa gaɖoɖo ƒe lolome ɖoa wo. Gakotoku siwo le zãm adzɔ xexlẽgbɔxɔ ƒe xexlẽme la, woate ŋu awɔe be woƒe gaɖoɖowo ade megbe.
- Zcash gaɖoɖowo çoɖoɖo ƒe ƒuƒoƒe ƒe dzexɔxɔ le teƒe si nye [ZIP 203](https://zips.z.cash/zip-0203). Ne gaɖoɖo la do ŋgɔ be wòade gaɖoɖowo ƒuƒoƒe me hafi teƒe sia va se, mate ŋu ade ɖe eŋu emegbe o, eye ele be woagaɖoe ake.

## Fexexe Ƒomevi Ene

Zcash payment ɖesiaɖe doa ɖe ƒomevi ene dometɔ ɖeka me. Nu si ame sia ame si le ɖoɖonu la ŋu kpɔna la ɖoa ɖe gaɖoɖo ƒomevi si nèɖo ŋu.

| Ƒomevi | Mɔ | Nu siwo le ɖoɖonu dzi |
| --- | --- | --- |
| Ɣaɣla | Ɣaɣla va Ɣaɣla | Ame si ɖo la, ame si xɔ la alo ga si wodo la ŋu nyateƒe aɖeke menɔa gbɔ o |
| Ɣaɣlaɖoɖe | Nuwo ƒe ʋuʋuɖi va Ɣaɣla | Ame si ɖo la kple ga si wodo la |
| Ɣaɣlaɖaɖe | Ɣaɣla va Nuwo ƒe ʋuʋuɖi | Ame si xɔ la kple ga si wodo la |
| Nuwo ƒe ʋuʋuɖi | Nuwo ƒe ʋuʋuɖi va Nuwo ƒe ʋuʋuɖi | Ame si ɖo la, ame si xɔ la kple ga si wodo la |

Ga la le nuŋlɔɖi me ne ga la ƒe akpa eve siawo—nuwo ƒe ʋuʋuɖi kple ɣaɣla—ƒe dome la, elabena network la dze be woaŋlɔ ga si ge ɖe ɣaɣla gaƒuƒoƒo la me alo si do le eme la. Nya kpuiwo li le fexexe siwo ɖo ɖe gaɖoƒe ƒe dzesi ɣaɣla ŋu ko, eye wotsɔ ɣaɣlaŋlɔŋlɔ ɣla wo.

## Gaɖoɖowo Siwo Ɖe Ɣaɣla

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/bZM3o_eIovU"
    title="Zcash Explained: Zcash Shielded Transactions"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

---

Gaɖoɖo si woɣaɣlana la tsɔa ZEC ɖoa gaɖoƒe ƒe dzesi siwo woɣaɣlana dome. Gaɖoƒe ƒe dzesi siwo woɣaɣlana la dzea egɔme kple `u` (si ƒoa gaɖoƒe vovovowo ƒu) alo `z` (Sapling). Ne nèɖom gaɖoɖo siwo woɣaɣlana la, wò kple ame siwo nèwɔa gaɖoɖo kple wo ate ŋu aɖo ɣaɣla si mɔ siwo wɔa fexexe gbɔgbɔe ko mele ŋu o.

Gaɖoɖo si woɣaɣlana ɖo la bɔbɔe wu ne èzã gakotoku si de mɔ na ɣaɣla gaƒuƒoƒowo siwo nèdi be yeazã. Hafi nàɖo gakotoku ŋu be nàɣaɣla wò nuwo, kpɔe be wòate ŋu aɖo gaɖoɖo si woɣaɣlana, axɔ gaɖoɖo si woɣaɣlana, eye wòde mɔ na gaƒuƒoƒo si nèdi be yeazã. Ne èɖea ZEC le gatrɔƒe aɖe si, kpɔe be gatrɔƒe la de mɔ na gaɖoɖo si woɣaɣlana alo siwo nuwo ƒe ʋuʋuɖi. Ne eɖe mɔ na nuwo ƒe ʋuʋuɖi ƒe ɖeɖe ko la, ne ga la va ɖo, ɖoe ɖe gakotoku si ate ŋu aɣaɣla ga la me.

Gaɖoɖo siwo woɣaɣlana zãm be nàɖo ga alo axɔe nye mɔ nyuitɔ si aɖe ɣaɣla ta eye aɖe mɔ be fexexe ƒe nyatakaka nanya ɖe amewo si.

## Gaɖoɖowo Siwo Nuwo Ƒe ƲuʋuƉi

Gaɖoɖo siwo nuwo ƒe ʋuʋuɖi wɔa la sɔ kple Bitcoin gaɖoɖowo. Wotsɔ gaɖoɖo ƒe nyatakakawo ɖo le gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu dzi gbɔgbɔe, siwo dome gaɖoƒe ƒe dzesi kple ga si nuwo ƒe ʋuʋuɖi ɖo la le. Ne ɣaɣla vevie na wò la, ele be nàde gaɖoɖo siwo nuwo ƒe ʋuʋuɖi me.

Gaɖoƒe ƒe dzesi siwo nuwo ƒe ʋuʋuɖi wozãa le nuŋuɖoɖo aɖewo me, tsɔtsɔe le gatrɔƒe alo dɔwɔƒe si ɖe mɔ na gaɖoƒe ƒe dzesi siwo woɣaɣlana o me. Ne èxɔ ZEC ɖe gaɖoƒe ƒe dzesi si nuwo ƒe ʋuʋuɖi la, bu ɣaɣlae ŋu hafi nàwɔ fexexe bubuwo.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/R-krX1UpsIg"
    title="Learn Zcash shielded wallets!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Mɔ Bɔbɔe Si Nàtsɔ Ade Ŋku Me

Gaɖoɖo si nuwo ƒe ʋuʋuɖi la le abe takada si wotsɔ xɔ nya ɖo ɖe eŋu ene. Takadakɔla tsɔa eƒe afɔ dzea eŋu, gake ame sia ame si kɔtɔ e ŋu le eƒe mɔ dzia ate ŋu axlẽ nya la, akpɔ ame si ɖo la, eye akpɔ ame si xɔ la.

Gaɖoɖo si woɣaɣlana la le abe xɔxɔnu si wotu ene. Takadakɔ dɔwɔƒe la gale eŋu be yeadze go na nu si wɔ ɖe nyateƒe la, eye afɔkɔkɔ xɔxɔnu si nɔ afɔ eŋu la va yi le mɔ la dzi. Ame aɖeke mate ŋu awɔ edzi ɖe nu nyateƒe me alo aɖo eƒe takada la le mɔ dzi zi eve o. Nya si le xɔxɔnu la me la, ana ame si ɖo la kple ame si xɔ la koe.

Nu vevi lae nye be Zcash na wò mɔ be yeatia gaɖoɖo ƒomevi si nèɖo, fexexe ɖesiaɖe me.

## Gaɖoɖo Ɣaɣla Ɖoɖo

Gakotoku vovovowo ƒe screenwo mesɔ o, gake mɔ̃nuawo sɔ:

1. **Kpɔe be wò gakotoku la ƒo kpo kple gaɖoɖowo ƒuƒoƒo**, eye wòŋu nyateƒe.
2. **Paste alo skan ame si nàɖo ga na la ƒe gaɖoƒe ƒe dzesi.** Gaɖoƒe ƒe dzesi si ƒoa gaɖoƒe vovovowo ƒu alo si woɣaɣlana la ɣaɣlana fexexe la. Gaɖoƒe ƒe dzesi si nuwo ƒe ʋuʋuɖi la wɔa fexexe ƒe ɣaɣlaɖaɖe.
3. **Ŋlɔ ga si wòatsɔ aɖo**, eye ne èdi la, ɣaɣla nya kpui.
4. **Kpɔ adzɔ la.** Gakotoku la tiae na wò.
5. **Ɖo**, eye kpɔ eƒe nɔnɔme va se ɖe gaɖoɖo la dzi ɖi.

Ne enye fexexe gbãtɔ na wò la, ɖo ga sue, eye kpɔe be eɖo hafi nàɖo ga bubu.

## Zcash Adzɔwo

Na wò gakotoku la xexle network adzɔ, eye kpɔe doŋgɔ hafi nàɖo. Wotsɔ ZEC ɖoa adzɔwo: **1 ZEC = 100,000,000 zatoshi**. Adzɔ si wotsɔ US dollar gblɔ la hã su ɖe ZEC ƒe gatrɔtrɔ ƒe xexlẽme nu.

### Nu ta be fexexe eve ate ŋu axɔ adzɔ vovovowo

[ZIP 317](https://zips.z.cash/zip-0317#fee-calculation) xexlea adzɔ si wozãa le **wɔwɔwo ƒe xexlẽme** nu, menye ga si wodo ƒe akpa aɖe ene o:

```text
fee in zatoshis = marginal fee × max(2, logical actions)
```

Wɔwɔwo ƒe xexlẽme ɖea gaɖoɖo ƒe akpa vovovowo fia. Le kpɔɖeŋu me, gaɖoɖo si wòzãa Orchard-ko la zãa eƒe Orchard wɔwɔwo ƒe xexlẽme; gaɖoɖo si wòzãa Sapling-ko la zãa spend kple outputwo ƒe xexlẽme si kɔ wu. Gaƒuƒoƒo vovovowo ƒe ŋuɖoɖowo kpe ɖe wo nɔewo ŋu. Nu siwo nuwo ƒe ʋuʋuɖi zãna la, woŋlɔ wo ƒe xexlẽme ɖe lolome nu. Kpɔ ZIP 317 be nàkpɔ fomula blibo la, si me Ironwood kple Sprout xoxowo hã le.

Esia ta, didienu sue geɖe tsɔtsɔ, alo gaƒuƒoƒo geɖe zãzã ate ŋu axɔ adzɔ wu fexexe bɔbɔe si xɔ ga ɖeka. Ame siwo nàɖo ga na ƒe xexlẽme ko mate ŋu axexle adzɔ o: ga si wòatrɔ na ame bubu kple padding hã le eme.

Kpɔɖeŋu siawo dzea egɔme kple wɔwɔwo ƒe xexlẽme si wo xexle va yi:

| Wɔwɔwo ƒe xexlẽme | Ne wɔwɔ ɖeka ƒe adzɔ nye 5,000 zatoshi | Ne wɔwɔ ɖeka ƒe adzɔ nye 1,000 zatoshi |
| --- | --- | --- |
| 2 | 10,000 zatoshi / 0.0001 ZEC | 2,000 zatoshi / 0.00002 ZEC |
| 3 | 15,000 zatoshi / 0.00015 ZEC | 3,000 zatoshi / 0.00003 ZEC |
| 10 | 50,000 zatoshi / 0.0005 ZEC | 10,000 zatoshi / 0.0001 ZEC |

### Adzɔ si ele be nàzã

**Me kpɔe le ŋkeke 11 ƒe Dzome 2026:** ZIP 317 ɖo revision 2 kple [ZIP 2009](https://zips.z.cash/zip-2009) ɖe eme be woɖo wo le ŋgɔ. Hafi revision 2 nade dɔ me la, adzɔ si wozã le wɔwɔ ɖeka ŋu nye 5,000 zatoshi. Revision 2 ɖo adzɔ la ɖe 1,000, eye esia wɔa minimum la wòanye 2,000 zatoshi, eye menye 10,000 o.

Esi woɖo la ɖo Mainnet ƒe teƒe 3,590,000, si wòada le ŋkeke 19 ƒe Dzome 2026 ŋu, kple Testnet ƒe teƒe 4,465,026. Ŋkeke si wòada le ƒeŋkeke kalenda me la menye nu si de mɔ na egɔme o. Gakotokuwo ƒe ŋgɔyiyi la, teƒe si ele vevie la nye gaɖoɖo la ƒe gaɖoɖowo ƒuƒoƒe si woɖo be yeadade eme; nodes la zãa gaɖoɖowo ƒuƒoƒe ƒe teƒe si le ŋgɔ. Gbugbɔ kpɔ specifications siwo woɖo kple gakotoku ƒe ɖeɖe mɔwo ne deployment la trɔ.

Mègatsɔ adzɔ si le te la dzɔ le wò ŋutɔ ƒe asi me o, elabena proposal alo software ƒe ɖeɖe mɔ la gblɔe. ZIP 2009 bia be nodes ƒo relay policy yeye la ɖe woƒe software me hafi gakotokuwo azã adzɔ la; nodes siwo gale zãm parameter xoxowo la ate ŋu aɖe gaɖoɖo si adzɔ sue ŋu be yeadze eŋu o. Testnet kple Mainnet ƒe activation ƒe teƒewo hã mesɔ o.

### Ne xexlẽme la me nyo o

Kpɔe be wò gakotoku la ɖe nyateƒe, eye wòƒo kpo kple gaɖoɖowo ƒuƒoƒo. Bu eƒe network adzɔ kple adzɔ si dɔwɔƒe si ɖo ga ɖo la xɔ le dɔwɔƒea, eye da wo ɖe akpa eve me: dɔwɔƒe ƒe adzɔ la menye ZIP 317 ƒe fomula o. Fexexe si le mɔ dzi na wò la, zã [troubleshooting mɔnu siwo le afisia](#troubleshooting-stuck-transactions) hafi nàgaɖo ga.

ZIP 317 nye gakotoku kple node ƒe ɖoɖo, menye gbegbɔgblɔ ɖi ƒe se si bia be wòazã adzɔ sia ko o. Adzɔ si wozãna le nyateƒe la wɔa relay compatibility nyui; meɖe ɖase na confirmation ƒe ɣeyiɣi aɖeke o.

## Nu Si Wòawɔ Ne Gaɖoɖo Ɖo Eƒe Mɔ Dzi

Zcash gaɖoɖo la menye nu siwo va nuwuwu ko elabena wòle wò gakotoku me o. Ne woɖoe ɖe gaɖoɖowo ƒuƒoƒe me, eye eɖo ɖaseɖigbalɛ geɖe si hiã na wò la, ekema woate ŋu azãe le nuwo si woɖoa nu ƒe mɔ nu. Gatrɔƒewo kple dɔwɔƒewo ate ŋu abia ɖaseɖigbalɛ geɖe wu si gakotoku aɖe ɖea fia le gbɔgbɔe.

Expiry nye **gaɖoɖowo ƒuƒoƒe ƒe kɔkɔ**e, menye ɣeyiɣi si wòle ɣe me kple dzidzime o. Fexexe si wòle kple kɔkɔ si menye 0 o la, kɔkɔ siae nye gaɖoɖowo ƒuƒoƒe mamlɛtɔ si wòate ŋu ade eme le nukuku me. Le kpɔɖeŋu me, fexexe si wòwɔ kɔkɔ 3539 la, wòate ŋu ade gaɖoɖowo ƒuƒoƒe 3539 me; gaɖoɖowo ƒuƒoƒe 3540 sɔ o. Kɔkɔ 0 fia be fexexe si dze la mekpɔ expiry o. Kpɔ [ZIP 203](https://zips.z.cash/zip-0203).

Defaultwo menye ŋugbedodoƒe siwo nuvɔvi aɖeke meɖo o. ZIP 203 ɖo teƒe 40 gaɖoɖowo ƒuƒoƒe le megbe na Blossom, si le abe minutes 50 ene ne teƒe ƒe ɣeyiɣi ƒe didime nye 75 seconds. Esi NU7 dze dɔ gɔme le Ŋkeke 6 ƒe Dzome 2026 (gaɖoɖowo ƒuƒoƒe 3,543,405) la, teƒe ƒe ɣeyiɣi ƒe didime nye seconds 25, eye ZIP 218 ɖo ɖe default teƒe 120, si le abe minutes 50 ene hã ([ZIP 218](https://zips.z.cash/zip-0218)). Gakotoku ƒe ɖoɖo kple eƒe wɔwɔ ate ŋu avovo, eye gaɖoɖowo ƒuƒoƒe ƒe ɣeyiɣiwo hã meɖo dzesi ɖeka o. Kpɔ gaɖoɖo la ŋutɔ ƒe nuwuwu teƒe, mègatɔ ɣeyiɣi ɖe gaɖoɖo bubu ɖoɖo ŋu o.

Nuwuwu meɖea gaɖoɖo si woɖo ɖe gaɖoɖowo ƒuƒoƒe me xoxo o, eye mewɔa gaŋuɖoɖe bubu hã o. Ne gaɖoɖo gbãtɔ la do nuwuwu hafi woɖoe ɖe gaɖoɖowo ƒuƒoƒe me la, mewɔ eƒe ŋuɖoɖe le ɖoɖonu dzi o. Ele be wò gakotoku ƒo kpo kple gaɖoɖowo ƒuƒoƒo hafi wòade ga si hia nuwo zãm.

Zã mɔ sia dzi hafi nàgaɖo ga:

1. **Wò gakotoku ɖea gaɖoɖo ƒe ID fiaa?**
   - Ne menye nenema o la, gakotoku la ate ŋu mewɔ alo meɖo gaɖoɖo la ɖe internet dzi haɖe o. Kpɔ gaɖoɖowo ƒuƒoƒo nɔnɔme, internet ƒe kadodo, gakotoku ƒe version, kple gakotoku ƒe ƒoɖiɖi aɖe si wòɖe fia.
   - Ne enye nenema la, copy gaɖoɖo ƒe ID la, eye yi edzi.
2. **Woɖo gaɖoɖo la ɖe gaɖoɖowo ƒuƒoƒe me?**
   - Ne enye nenema la, lɔ̃ ɖaseɖigbalɛ ƒe xexlẽme si wò gakotoku, gatrɔƒe, fɔla, alo dɔwɔƒe bia la.
   - Ne menye nenema o la, yi edzi.
3. **Gaɖoɖo si me womeɖo ɖe gaɖoɖowo ƒuƒoƒe me o la, wu eƒe nuwuwu teƒe si nulolo me o?**
   - Ne menye nenema o la, mègaɖo ga sia be yeawɔ fexexe la ŋutɔ o. Gaɖoɖo gbãtɔ la ate ŋu aɖi.
   - Ne enye nenema la, na wò gakotoku ƒo kpo kple gaɖoɖowo ƒuƒoƒo eye kpɔe be womeɖo gaɖoɖo gbãtɔ la ɖe gaɖoɖowo ƒuƒoƒe le teƒe ma alo hafi o. Ekema, zã gakotoku la ƒe mɔɖeɖe siwo nye esia ŋu la ne ele be nàwɔ gaɖoɖo yeye.
4. **Gaɖoɖo la le server alo explorer ɖeka me, eye mele bubu me o?**
   - Bu esia be network la ƒe nɔnɔme ɖeɖe la ŋu, menye ɖase be gaɖoɖo la mewɔ dɔ o.
   - Lala, na wò gakotoku gbugbɔ ƒo kpo kple gaɖoɖowo ƒuƒoƒo, alo trɔ yi server bubu si wòxɔ dzi se la me, ne wò gakotoku de mɔ na esia.
5. **Gaɖoɖo la dza le wò gakotoku me, le eme be woɖo eŋu xoxo la?**
   - ɖoɖonu la ƒe ɣeʋuʋu sue ate ŋu aɖe gaɖoɖo la le ɖoɖonu nyuitɔ la me le ɣeyiɣi kpui me.
   - Lala na gaɖoɖowo ƒuƒoƒe geɖe. Ne gaɖoɖo la gagbɔva la, lɔ̃ ɖaseɖigbalɛwo nu. Ne megava o, eye eƒe nuwuwu va emegbe la, wòwɔ gaɖoɖo yeye.
6. **Gakotoku la le biawɔ be nàgaɖo ga?**
   - Zã gakotoku la ƒe mɔɖeɖe si nye ɖeko ne èkpɔe be gaɖoɖo si nèɖo va yi la ƒe nuwuwu, megbe, alo meɖe mɔ o.
   - Ne menya nu si nàwɔ o la, bia support hafi nàgaɖo ga.

## Ga Si Le Mɔ Dzi, Si Ɖo Nuwuwu, Si WoƉe Ɖe Mɔ Dzi, Kple Si Ɖo Gbugbɔ ƉoƉo

- **Si le mɔ dzi** gblɔna be wotsɔ gaɖoɖo la wɔ alo ɖo ɖe internet dzi, gake womeɖoe ɖe gaɖoɖowo ƒuƒoƒe me haɖe o.
- **Si ɖo nuwuwu** gblɔna be gaɖoɖo la ƒe nuwuwu teƒe la va yi. Le ZIP 203 nu la, womeate ŋu aɖo gaɖoɖo si nuwuwu teƒe le asiwui le teƒe ma megbe o.
- **Si woɖe ɖe mɔ dzi** gblɔna be node ɖeka alo geɖe megazɔa gaɖoɖo la ɖe woƒe mempool me o. Esia ate ŋu adzɔ elabena nuwuwu, adzɔ sue, mempool ƒe ɖoɖo, wugbugbɔ dze dɔ gɔme, alo relay vovovowo.
- **Si woɖo gbugbɔ ƒe ɖoɖo** gblɔna be gaɖoɖowo ƒuƒoƒe si nɔ gaɖoɖo la me le xoxo la meganye akpa ɖe ɖoɖonu nyuitɔ la me o. Ate ŋu aɖoe ɖe gaɖoɖowo ƒuƒoƒe me emegbe, alo agatrɔ agbɔa yi ɖe mɔ dzi ne le nyateƒe.

## Ɣeyiɣi Si Mègagaɖo Ga Le

Mègagaɖo ga enumake elabena gaɖoɖo la le mɔ dzi, eɖo eƒe mɔ me kpuie, alo melé te le explorer ɖeka me o. Ne ègaɖo ga kpuie la, ate ŋu ana nàfɔa nu, eye eɖoa ɖe ale si gakotoku la wɔa gaɖoɖo yeyea nu, ate ŋu ana nàɖo ga zi eve.

Lala, alo bia mɔkɔkɔ hafi nàwɔ ga la ne:

- Gaɖoɖo la ƒe ID le asiwò, eye eƒe nuwuwu meva o.
- Server ɖeka ɖea eŋu fia, eye bubu meɖea eŋu fia o.
- Woɖoe le gaɖoɖowo ƒuƒoƒe me le ɣeyiɣi kpui me, gake ɖaseɖigbalɛwo le megbe elabena ɖoɖonu la ƒe ɣeʋuʋu ate ŋu adzɔ.
- Dɔwɔƒe si xɔe la mewui ɖaseɖigbalɛwo ƒe xexlẽme o.
- Wò gakotoku gale ƒo kpo kple gaɖoɖowo ƒuƒoƒo.

Zi geɖe la, ele dedie wu be nàgaɖo ga ko ne gakotoku la ɖe fia gbɔgbɔe be gaɖoɖo la ɖo nuwuwu alo meɖe dɔ o, alo ne support ɖee fia be gaɖoɖo gbãtɔ la mate ŋu aɖi o.

## Nyatakaka Siwo Ɖe Ɣaɣla Ta

Àte ŋu akpɔ gaɖoɖo ƒe nɔnɔme siwo hiã la, eye mègana nyatakaka bubu geɖe nanya le go o:

- Kpɔe be wò gakotoku ƒo kpo kple gaɖoɖowo ƒuƒoƒo.
- Kpɔe be gakotoku app la ɖe nyateƒe.
- Kpɔe be gaɖoɖo la ƒe ID le asiwò.
- Kpɔe be gaɖoɖo la ɖo ɖaseɖigbalɛ, le mɔ dzi, ɖo nuwuwu, alo mewɔ dɔ o.
- Kpɔ teƒe si gaɖoɖowo ƒuƒoƒe le, eye tsɔe sɔ gaɖoɖo ƒe nuwuwu teƒe, ne wò gakotoku ɖee fia.
- Gaɖoɖo siwo nuwo ƒe ʋuʋuɖi la, block explorer ate ŋu aɖe gaɖoɖo gbɔgbɔe, gaɖoƒe ƒe dzesi, ga si wodo, kple ɖaseɖigbalɛwo fia.
- Gaɖoɖo siwo woɣaɣlana la, block explorer ate ŋu aɖe fia be gaɖoɖo aɖe li, gake mete ŋu aɖe ame si ɖo gaɖoɖo si woɣaɣlana, ame si xɔe, ga si wodo alo nya kpui ŋu nyatakaka fia o.

## Nu Si Mègana Woatsɔ Ada Le Gbɔgbɔe O

Mègana woatsɔ esiawo ade gbɔgbɔe le tsɔtsɔ nya me, social media, alo issue tracker me o:

- Gadzaɖoɖi nya alo gaɖoɖo gbugbɔ xɔxɔ ƒe nya
- Gazazãsafui, private key, alo gakotoku ƒe backup
- Full Viewing Key
- Screen dzesi siwo ɖea ga si le wò asime, gaɖoƒe ƒe dzesi blibowo, nya kpuiwo, QR code, alo gatrɔƒe akɔntabubu ƒe nyatakaka fia
- Ame ŋutɔ ƒe dzesiɖoɖo ƒe agbalẽ alo akɔntabubu gbugbɔ xɔxɔ ƒe nuŋlɔɖiwo

Gaɖoɖo ƒe ID ɖea go le ɖoɖonu dzi, gake ate ŋu akpe ɖe wò support biabia kple wò ŋutɔ ƒe dzesi ŋu hã. Ne ɣaɣla vevie na wò la, maee kple support si wòxɔ dzi se la ko.

## Nu Siwo Support Dɔwɔƒewo Hiã

Ne èbia gakotoku, gatrɔƒe, alo dɔwɔƒe support be woakpe ɖe ŋuwò la, ma nya sue siwo ate ŋu akpe ɖe wo ŋu ko:

- Gakotoku alo dɔwɔƒe ƒe ŋkɔ
- App ƒe version kple operating system
- Gaɖoɖo la ɣaɣla, nuwo ƒe ʋuʋuɖi, alo wodoe tso gaɖoƒe ƒe dzesi si woɣaɣlana va nuwo ƒe ʋuʋuɖi me
- Gaɖoɖo ƒe ID, ne wòdzra ɖo be yeamae
- Ŋkeke alo ɣeyiɣi si wodoe le
- Ne gakotoku la ƒo kpo kple gaɖoɖowo ƒuƒoƒo
- Nɔnɔme si gakotoku la ɖea fia
- Ƒoɖiɖi ŋutɔ si wòkpɔ, ɖe nyatakaka ɣaɣla le eme
- Screen dzesi si ɣaɣla ga si le wò asime, gaɖoƒe ƒe dzesi, nya kpuiwo kple akɔntabubu ƒe nyatakaka

Support dɔwɔƒewo mehiã wò gadzraɖoɖi nya, gazazãsafui, private key, alo nukpɔsafui blibo o.

## Nu Vɔ̃ Siwo Wozãna Zi Geɖe

- **Bu be gakotoku ɖeɖe sia ɖe si ɖea ZEC fia ate ŋu aɖo ga ɣaɣla.** Gakotoku geɖe siwo zãa ga ƒomevi geɖe de mɔ na Zcash ƒe nuwo ƒe ʋuʋuɖi akpa ko. Kpɔ gaƒuƒoƒo siwo gakotoku la zãna hafi nàɖo ŋu be yeaɣaɣla wò nuwo. [Wallets](https://zechub.wiki/using-zcash/wallets) axa la ɖea esia fia le mɔɖeɖe ɖesiaɖe ŋu.
- **Ɖe ga ɖe gaɖoƒe ƒe dzesi si nuwo ƒe ʋuʋuɖi, eye ɖe ga la ɖe afi ma.** Ɖeɖe la ŋutɔ le gbɔgbɔe, eye ga si do tso gaɖoƒe ma la, woakpɔe le gbɔgbɔe hã. Ɣaɣla ga la ne eɖo.
- **Bu be ɣaɣla nye nu si nèɖoa ɖe dɔ ɖe zi ɖeka.** Fexexe ɖesiaɖe nye tiatia bubu. Ɣaɣla gaɖoɖo le egbe mewɔa transparent fexexe si nèwɔ le kwasiɖa si va yi la ƒe ŋuɖoɖe o.
- **Zã gaɖoƒe ƒe dzesi si nuwo ƒe ʋuʋuɖi le zi geɖe.** Esi woate ŋu akpɔ ɣeyiɣi dzi nu siwo wɔ le nuwo ƒe ʋuʋuɖi le ta la, gaɖoƒe ƒe dzesi ɖeka si wozã le zi geɖe la kpeɖea gaɖoɖowo siwo mele be woakpe ɖe wo nɔewo ŋu o.
- **Ɖo ga kple adzɔ default si koŋu o.** Gakotoku siwo mewɔ ZIP 317 me haɖe o la, ate ŋu azã adzɔ xoxowo; ekema gaɖoɖo la ate ŋu anɔ te le esime womeɖo ɖaseɖigbalɛ o.
- **Gaɖo ga hafi nuwuwu.** Gaɖoɖo si le mɔ dzi la ate ŋu aɖi va se ɖe eƒe nuwuwu. Kpɔ nuwuwu ƒe nɔnɔme hafi nàwɔ fexexe bubu.

## Nyaɖoɖo

Kpɔe be mègagblẽ be mɔ dedie wu si nàzã ZEC nye be nàzã gaɖoɖo siwo woɣaɣlana zi ɖesiaɖe si ame si ɖo, ame si xɔ, gakotoku, kple dɔwɔƒe katã de mɔ na wo. Gakotoku kple gatrɔƒewo aɖewo de mɔ na [gaɖoƒe ƒe dzesi si ƒoa gaɖoƒe vovovowo ƒu](https://web.archive.org/web/20260823012524/https://electriccoin.co/blog/unified-addresses-in-zcash-explained/#:~:text=The%20unified%20address%20(UA)%20is,within%20the%20broader%20Zcash%20ecosystem.), si ate ŋu akpe Zcash ƒomevi vovovowo ɖe gaɖoƒe ƒe dzesi ɖeka me.

## Nɔnɔmetatawo

- [ZIP 203: Gaɖoɖo ƒe Nuwuwu](https://zips.z.cash/zip-0203)
- [ZIP 317: Gaɖoɖo Ƒe Adzɔ Si Ɖoa Akpa Nu](https://zips.z.cash/zip-0317)
- [Zcash ZIPs](https://zips.z.cash/)

## Axa Siwo Sɔ Kple Esia

- [Wallets](/using-zcash/wallets) - gakotoku siwo de mɔ na gaɖoɖo si woɣaɣlana, kple siwo zãa nuwo ƒe ʋuʋuɖi ko
- [Payment disclosures](/zcash-tech/payment-disclosures) - ale si ame si ɖo ga ate ŋu aɖo ɖase ɖe gaɖoɖo ɣaɣla ɖeka ƒe nyatakaka aɖewo ŋu
- [Shielded Pools](/using-zcash/shielded-pools) - Sapling kple Orchard, gaƒuƒoƒowo siwo wò ga ɣaɣla le
- [Memos](/using-zcash/memos) - nyaɣaɣlawo siwo ate ŋu ava kple gaɖoɖo ɣaɣla
- [Transparent Exchange Addresses](/using-zcash/transparent-exchange-addresses) - TEX gaɖoƒe ƒe dzesiwo kple nu ta be gatrɔƒewo zãa wo
- [Custodial Exchanges](/using-zcash/custodial-exchanges) - gatrɔƒe siwo de mɔ na gaɣaɣla ƒe ɖeɖe

## ZEC-ZAT Gaɖoɖe ɖoɖo
