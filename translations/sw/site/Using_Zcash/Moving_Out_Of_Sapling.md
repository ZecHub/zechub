<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Kuhamisha ZEC kutoka Sapling

> Pendekezo linapendekeza kusitisha matumizi yote ya Sapling kuanzia Januari 12, 2027. Bado halijaamuliwa. Ikiwa una Sapling ZEC, ihamishe kwenda Ironwood kabla ya wakati huo.

## Kwa kifupi

- **Kinachopendekezwa:** Kusitisha kwa muda kila muamala wa Sapling kuanzia Januari 12, 2027, hadi urejeshaji salama dhidi ya quantum utakapoanza kutumika.
- **Je, imeamuliwa?** Hapana. Kura mbili za ushauri zitafungwa Januari 5, 2027, na wachimbaji wanapaswa kupitisha mabadiliko hayo.
- **Cha kufanya:** Sasisha pochi yako na uhamishe Sapling ZEC kwenda Ironwood. ZODL, Zkool, Cake Wallet, Vizor na Nozy zinaweza kufanya hivyo.
- **Nani hapaswi kusubiri:** Yeyote aliyehamisha funguo kutoka zcashd, au aliye na funguo ambazo hazijatokana na maneno ya kurejesha pochi aliyonayo bado.
- **Kinachoonekana:** Kiasi kinachotoka Sapling kitaonekana hadharani. Mahali kinapoingia ndani ya Ironwood hapataonekana.

_Imekaguliwa mara ya mwisho: Desemba 28, 2026._

## Je, una Sapling ZEC?

Sapling ni bwawa la zamani la faragha. Tangu [NU8](/zcash-tech/nu8) lilipoanza kutumika tarehe 17 Desemba 2026, hakuna ZEC mpya inayoweza kuingia humo, lakini ZEC zilizomo tayari bado zinaweza kutumika.

Ikague ikiwa lolote kati ya yafuatayo ni kweli:

- Ulipokea ZEC kwenye anwani inayoanza na `zs`
- Pochi yako inaonyesha salio la Sapling, au bango linalokuomba uhamishe fedha za Sapling
- Una pochi ya zamani, faili la `wallet.dat` au maneno ya kurejesha pochi ambayo hujafungua kwa miaka mingi

Anwani Iliyounganishwa (`u1...`) inaweza pia kujumuisha kipokezi cha Sapling, kwa hivyo kuitumia hakumaanishi kwamba hazimo. Njia ya uhakika zaidi ya kukagua ni kufungua pochi katika programu iliyosasishwa na kuiruhusu isawazishe.

ZEC katika Ironwood, Orchard au anwani ya uwazi hayahusishwi na pendekezo hili.

## Kinachopendekezwa

Mnamo Desemba 22, 2026, mashirika kumi ya Zcash [yalipendekeza](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) kusitisha uondoaji wa Sapling kuanzia Januari 12, 2027. Sapling hutumia aina tofauti ya mkunjo wa duaradufu kuliko Orchard na Ironwood, na mashambulizi bora yanayojulikana dhidi ya aina hiyo yameimarika kwa kasi tangu Novemba. Zcash Foundation inasema kwamba haifahamu shambulizi lolote linaloendelea na kwamba mashambulizi yanayojulikana hayawezekani kutekelezwa kwa sasa, kwa hiyo kusitisha huko ni tahadhari. Sapling itafunguliwa tena mara tu mbinu ya urejeshaji salama dhidi ya quantum itakapoanza kutumika.

| Swali | Jibu |
| --- | --- |
| Je, ni uamuzi wa mwisho? | Hapana. Kura za Jopo la Ushauri la Jumuiya ya Zcash na wamiliki wa sarafu ni za [ushauri](https://zfnd.org/the-sapling-pause-poll) na zitafungwa Januari 5, 2027. Wachimbaji pia wanapaswa kupitisha mabadiliko hayo. |
| Nini kitatokea nikikosa tarehe hiyo? | Ikiwa kusitisha kutaendelea, hutaweza kutumia Sapling ZEC hadi bwawa litakapofunguliwa tena. Hakuna tarehe ya kufunguliwa tena iliyowekwa. |
| Je, urejeshaji utanihusu? | Fedha kutoka kwenye pochi za kawaida za programu zenye maneno ya kurejesha pochi zinatarajiwa kurejesheka. Baadhi ya funguo zilizohamishwa kutoka zcashd, kwa mfano kwa kutumia `z_exportkey`, huenda zisirejesheke. |

## Ni pochi zipi zinaweza kufanya hivyo leo

| Pochi | Sapling hadi Ironwood | Jinsi ya kufanya |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 au matoleo ya baadaye (iPhone na Android) | Ndiyo, kwa uhamisho mmoja | Isawazishe, kisha fuata ofa kwenye skrini ya Mwanzo. Kwa pochi za programu pekee. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 au matoleo ya baadaye | Ndiyo, kwa kiasi kidogo kidogo | Fungua Uhamishaji wa Madokezo. Chagua Sapling kama chanzo na Ironwood kama lengwa. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 au matoleo ya baadaye | Kiotomatiki | Hakikisha programu imesasishwa na kusawazishwa. Hakuna kitufe cha kubonyeza. |
| [Vizor](https://vizor.cash/) 0.0.73 au matoleo ya baadaye | Ndiyo, kwa hatua moja | Fuata bango kwenye skrini ya Mwanzo. Haitumiki kwa akaunti za Keystone au Ledger. |
| [Nozy](https://www.nozywallet.com/) beta ya kompyuta ya mezani.13 | Ndiyo, dokezo moja kwa wakati | Fungua kichupo cha Sapling, bonyeza Kinga Sapling na urudie hadi kimalizike. Inahitaji node ya Zebra, kwa hiyo inafaa kwa watumiaji wa hali ya juu. |
| Zingo | Bado | Zingo PC 3.1.2 na Zingo ya simu 3.1.1 huhamisha fedha za Orchard pekee. |
| YWallet | Hapana | Haitumii tena Zcash. Rejesha maneno ya kurejesha pochi yako katika Zkool badala yake. |

Usaidizi wa Sapling haujathibitishwa kwa Edge, Unstoppable na Noir. Wasiliana na timu ya pochi hiyo kabla ya kuzitegemea.

## Uhamishaji hatua kwa hatua

1. **Hifadhi nakala kwanza.** Hakikisha umeandika maneno yako ya kurejesha pochi.
2. **Sasisha pochi yako** kutoka tovuti rasmi au duka la programu. Matoleo yaliyotangulia NU8 hayawezi kutuma.
3. **Iruhusu isawazishe kikamilifu.** Pochi ya zamani inaweza kuchukua muda. Ikiwa salio linaonekana dogo mno, kagua [urefu wa bloku wa siku ya kuzaliwa ya pochi](/using-zcash/wallet-birthday-height) yako.
4. **Anza uhamishaji** ukitumia jedwali hapo juu. Soma kiasi na ada kabla ya kuthibitisha.
5. **Subiri ithibitishwe.** Kisha hakikisha salio lako la Sapling ni sifuri au linakaribia sifuri. Kiasi kidogo sana kinaweza kubaki ikiwa kina thamani iliyo chini ya ada.
6. **Shiriki anwani mpya.** Acha kutoa anwani yako ya `zs`: ZEC ambayo tayari imo katika Sapling pekee ndiyo bado inaweza kuilipa.

Usisubiri hadi Januari 11. Pochi kubwa au ya zamani inaweza kuhitaji zaidi ya muamala mmoja.

## Hifadhi faragha yako

Kila uhamisho kutoka Sapling huonyesha kiasi kwenye mnyororo wa umma. Haionyeshi anwani yako wala mahali ZEC inapoingia ndani ya Ironwood.

- **Uhamisho mmoja** ndiyo njia ya haraka zaidi, lakini huonyesha kiasi chote mara moja
- **Kiasi kidogo kidogo kwa siku kadhaa** hufichua taarifa chache zaidi. Zkool inaweza kukugawia uhamisho
- **Epuka kutuma kwenye anwani ya uwazi.** Kiasi na salio lako jipya vitaonekana hadharani

Ikiwa tarehe ya mwisho inakaribia, kuhamisha kwa wakati ni muhimu zaidi kuliko kugawa kikamilifu.

## Faili za pochi za zamani na funguo zilizohamishwa

Anza hapa ikiwa hali hii inakuhusu, kwa sababu huenda urejeshaji usihusishe funguo hizi.

- **zcashd `wallet.dat`, Zecwallet Lite au ufunguo mmoja wa Sapling:** tumia [Argos](https://argos.sovright.com/) 2.1.0 au matoleo ya baadaye. Huchanganua faili au ufunguo na kutuma inachopata kwenye anwani utakayochagua. Tumia Anwani Iliyounganishwa mpya kutoka kwenye pochi iliyosasishwa
- **Maneno ya kurejesha pochi kutoka kwenye pochi ya zamani:** irejeshe katika Zkool, kisha utumie Uhamishaji wa Madokezo

Fuata hatua kamili katika [Kurejesha Fedha](/using-zcash/recovering-funds).

## Jilinde

Tarehe za mwisho huwavutia walaghai.

- Uhamishaji hufanyika ndani ya pochi yako mwenyewe. Hakuna anayehitaji maneno yako ya kurejesha pochi ili kukusaidia
- Usiandike kamwe maneno ya kurejesha pochi au ufunguo kwenye tovuti, na usitume kamwe ZEC kwa mtu anayejitolea kukuhamishia
- Pakua pochi kutoka kwenye kurasa zake rasmi pekee

## Vyanzo

- [Pendekezo la kuzima uondoaji wa Sapling Januari 12 (Zcash Jukwaa la Jumuiya)](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414)
- [Kura ya kusitisha ya Sapling (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219: Kuzuia Kuongezwa kwa Thamani Mpya kwenye Bwawa la Thamani la Mnyororo wa Sapling](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 kwa Android: kumbukumbu ya mabadiliko](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL kwa iPhone: historia ya matoleo ya App Store](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool kumbukumbu ya mabadiliko](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet: uhamishaji wa Ironwood](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor: uhamishaji wa Sapling](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy: msimbo chanzi wa Sapling hadi Ironwood](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC madokezo ya toleo la 3.1.1](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Je, ninaweza kuweka kinga: madokezo kwa kila pochi pamoja na vyanzo](https://canishield.app/sapling), yanayotunzwa na mwandishi wa ukurasa huu

## Kurasa zinazohusiana

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Mabwawa ya Faragha](/using-zcash/shielded-pools)
- [Kurejesha Fedha](/using-zcash/recovering-funds)
- [Pochi](/using-zcash/wallets)
