<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Zingo 2.0 - Pepper Usawazishaji

Pepper Usawazishaji [Sync] ni injini ya usawazishaji ya pochi [wallet] ya Zingo, iliyoundwa na Zingo Labs na kuchapishwa kama crate ya pepper-sync Rust. Hutafuta fedha zako za faragha [shielded] na miamala [transactions] kwa kuchanganua block, lakini haisomi mnyororo [chain] kuanzia mwanzo hadi mwisho. Huchanganua kwa kufuata mpangilio wa vipaumbele, kwa hivyo hushughulikia kwanza mambo muhimu kwa matumizi ya fedha.

<FaqGlance items='[{"label":"Kuchanganua","text":"Si kwa mfululizo: masafa ya block yana kipaumbele, cha juu zaidi kwanza"},{"label":"Kutumia fedha kabla ya usawazishaji","text":"Ndiyo, kwa madokezo [notes] ambayo tayari yamechanganuliwa"},{"label":"Kusitisha na kuendelea","text":"Ndiyo. Usawazishaji unaweza kusitishwa, kuendelezwa au kusimamishwa"},{"label":"Crate","text":"pepper-sync kwenye docs.rs, leseni ya MIT","href":"https://docs.rs/pepper-sync"}]' />

> **Kwa ufupi:** Pepper Usawazishaji huchanganua kwanza block zilizo muhimu, hukuruhusu kutumia madokezo ambayo tayari imeyapata, na unaweza kusitishwa na kuendelezwa. Nyaraka za crate hazitoi takwimu za kasi, na ukurasa huu pia hautoi. Imethibitishwa mara ya mwisho Novemba 2026.

## Jinsi inavyofanya kazi

Pochi inapaswa kuangalia kila block ili kubaini malipo yanayotumwa kwa anwani zake. Pepper Usawazishaji hufanya hivyo kwa hatua sita, kama zinavyoelezwa kwenye nyaraka za crate:

1. **Weka masafa.** Pochi hufuatilia masafa ya block. Huanza na masafa moja kutoka urefu wake wa mwisho pamoja na moja hadi urefu wa mnyororo wa sasa, kisha hugawa na kuunganisha masafa kadiri inavyoendelea.
2. **Angalia mabadiliko ya mpangilio wa mnyororo.** Injini hukagua tena block 10 za kwanza baada ya urefu wa mwisho uliochanganuliwa. Ikiwa mfululizo wake hauko sahihi, hukagua block za awali na kuondoa data ya pochi ambayo haipo tena kwenye mnyororo.
3. **Chagua kulingana na kipaumbele.** Masafa hupangwa hivi: kilele cha mnyororo, thibitisha, dokezo limepatikana, ya kihistoria, imechanganuliwa. Masafa yenye kipaumbele cha juu zaidi huchanganuliwa kwanza kila mara.
4. **Pata na usimbue.** Kipakiaji husambaza block fupi kwa makundi yenye kikomo cha bajeti ya matokeo, jambo linalodumisha matumizi thabiti ya kumbukumbu. Nyuzi za uchakataji hujaribu kusimbua madokezo na kuunda miamala kwa wakati mmoja.
5. **Changanua kwa shard.** Data ya subtree kutoka kwenye seva huanzisha miti ya madokezo ya pochi. Uchanganuzi hupangwa kwa shard, hivyo matokeo yaliyosimbuliwa yanaweza kupatikana kwa matumizi mapema zaidi.
6. **Tambua matumizi.** Ramani za nullifier na outpoint hubaini madokezo yako yanapotumika. Dokezo linapopatikana, block zilizo karibu nalo hupandishwa hadi kipaumbele cha dokezo lililopatikana.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Mtiririko rahisi wa Usawazishaji wa Pepper" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Onyesha mtiririko wa kina</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Mtiririko wa kina wa Usawazishaji wa Pepper" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Usawazishaji wa zamani, unaofanyika kwa mfululizo, ni kama kusoma kitabu kirefu kuanzia ukurasa wa kwanza kabla ya kuruhusiwa kutoa kauli yoyote kukihusu. Usawazishaji wa Pepper hufuatilia kurasa zilizosomwa, husoma kwanza sura zinazoamua unachoweza kutumia, na hukuruhusu kufanya hivyo kabla ya kufika ukurasa wa mwisho.

## Mipangilio

- **Kiwango cha utendaji.** Chini, Medium, Juu au Kiwango cha juu. Huweka idadi ya matokeo yatakayopakiwa kwa wakati mmoja na ukubwa wa ramani ya nullifier. Katika mipangilio ya Chini na Medium, ramani huhifadhi kilele cha mnyororo pekee.
- **Ugunduzi wa anwani za uwazi.** Kikomo cha pengo na upeo wa anwani (za nje, za ndani, na za kurejesha fedha au za muda) hudhibiti umbali ambao injini hutafuta anwani za uwazi [transparent].

## Faragha

Kujaribu kusimbua hufanyika kwenye kifaa chako, kwa hivyo funguo zako hubaki nawe. Usawazishaji bado huwasiliana na seva ya pochi nyepesi, ambayo inaweza kuona anwani yako ya IP na muda wa shughuli zako, ingawa haiwezi kusoma kiasi cha fedha za faragha au jumbe [memos]. [Node za pochi nyepesi](/zcash-tech/lightwallet-nodes) hueleza jambo hili na jinsi ya kulipunguza.

## Maswali ya kawaida

<FaqItem q="Je, ninaweza kutumia fedha kabla ya usawazishaji kukamilika?">

Ndiyo, kwa madokezo ambayo tayari yamechanganuliwa. Fedha zilizo kwenye masafa ambayo bado yanasubiri kuchanganuliwa hazipatikani bado.

</FaqItem>

<FaqItem q="Nini hutokea nikifunga programu au kupoteza muunganisho?">

Usawazishaji hauanzi upya. Injini inaweza kusitishwa na kuendelezwa, na pochi hufuatilia masafa ya block ambayo imechanganua.

</FaqItem>

<FaqItem q="Usawazishaji wa kwanza huchukua muda gani?">

Inategemea kifaa chako, muunganisho wako, seva na umri wa pochi. Nyaraka za crate hazitoi takwimu za kasi ya uchakataji na ukurasa huu hauna kipimo cha utendaji, kwa hivyo hakuna nambari ya kutaja.

</FaqItem>

<FaqItem q="Je, Usawazishaji wa Pepper ni pochi?">

Hapana. Ni injini iliyo ndani ya Zingo. Unasakinisha Zingo, na Usawazishaji wa Pepper huendeshwa chini yake.

</FaqItem>

<FaqItem q="Je, kuchanganua kwa kasi zaidi hubadilisha kile ambacho seva inaweza kuona?">

Hapana. Usawazishaji wa Pepper hubadilisha mpangilio wa kuchanganua block, wala si kile ambacho seva hujifunza kuhusu muunganisho wako.

</FaqItem>

## Anza hapa

1. Pata Zingo kutoka kwenye chaneli rasmi za [Zingo Labs](https://github.com/zingolabs).
2. Tengeneza pochi (wallet) au urejeshe iliyopo kwa kutumia maneno yako ya kurejesha pochi (seed phrase). Zingo Labs ina video ya [Zingo 2.0](https://www.youtube.com/watch?v=FREwMzf_LlM).
3. Acha usawazishaji wa kwanza ukamilike. Unaweza kuutazama kwenye programu, kama katika chapisho hili la [Zingo Labs](https://x.com/ZingoLabs/status/1961871338441724191).
4. Tuma na upokee ZEC za faragha (shielded) mara tu madokezo yako yatakapochanganuliwa.

## Kurasa zinazohusiana

- [ZcashUsawazishaji wa pochi](/zcash-tech/zcash-wallet-syncing): jinsi usawazishaji wa pochi unavyofanya kazi katika mfumo ikolojia wa Zcash
- [Node za pochi nyepesi](/zcash-tech/lightwallet-nodes): seva ambazo pochi nyepesi kama Zingo husawazisha nazo
- [Zaino](/zcash-tech/zaino): kiashiria kilichoundwa na timu ya Zingo
- [Pochi](/using-zcash/wallets): orodha ya pochi za Zcash

## Jifunze zaidi

- [Nyaraka za crate ya pepper-sync](https://docs.rs/pepper-sync)
- [Zingo LabsHazina za msimbo](https://github.com/zingolabs)
- [Zingo Labskwenye X](https://twitter.com/ZingoLabs)
- [ZcashJukwaa la jumuiya](https://forum.zcashcommunity.com/)
