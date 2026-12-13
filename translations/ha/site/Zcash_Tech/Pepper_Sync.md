<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zingo 2.0 - Daidaita Pepper

Pepper Sync injin daidaitawa ne na wallet na Zingo, wanda Zingo Labs ya gina kuma aka wallafa shi a matsayin crate na pepper-sync Rust. Yana nemo kuɗaɗenku masu kariya ta sirri da mu'amalar kuɗi ta hanyar binciken tubalan bayanai, amma ba ya karanta chain daga farko har ƙarshe. Yana bincike bisa tsarin fifiko, don haka ana fara duba abubuwan da suka fi muhimmanci wajen kashe kuɗi.

<FaqGlance items='[{"label":"Bincike","text":"Ba bisa jere ba: ana ba wa jerin tubalan bayanai fifiko, ana fara da mafi girma"},{"label":"Kashe kuɗi kafin daidaitawa","text":"Eh, ga Kimar kuɗi ta sirri da aka riga aka bincika"},{"label":"Dakatarwa da ci gaba","text":"Eh. Ana iya dakatar da daidaitawa, a ci gaba da shi ko a tsayar da shi"},{"label":"Crate","text":"pepper-sync a docs.rs, lasisi MIT","href":"https://docs.rs/pepper-sync"}]' />

> **A taƙaice:** Pepper Sync yana fara binciken tubalan bayanai masu muhimmanci, yana ba ku damar kashe Kimar kuɗi ta sirri da ya riga ya gano, kuma ana iya dakatar da shi a ci gaba da shi. Takardun crate ba su bayar da alkaluman sauri ba, haka ma wannan shafi. An tabbatar da bayanin ƙarshe a Nuwamba 2026.

## Yadda yake aiki

Wallet dole ne ya duba kowane tubalin bayanai don neman biyan kuɗi zuwa adireshoshin karɓar kuɗinsa. Pepper Sync yana yin hakan ne a matakai 6, kamar yadda takardun crate suka bayyana:

1. **Kafa jeri.** Wallet yana bin jerin tubalan bayanai. Yana farawa da jeri guda daga lambar tsayin tubalin bayanai na ƙarshe da aka ƙara da 1 har zuwa tsayin chain, sannan ya raba da haɗa jerin yayin da yake aiki.
2. **Duba sake tsara chain.** Injin yana sake tabbatar da tubalan bayanai 10 na farko bayan tsayin tubalin bayanai na ƙarshe da aka bincika. Idan ci gaba bai daidaita ba, yana duba tubalan bayanai na baya kuma yana cire bayanan wallet da ba sa cikin chain.
3. **Zaɓa bisa fifiko.** Ana jera jerin bisa fifikon: ƙarshen chain, tabbatarwa, an gano Kimar kuɗi ta sirri, tarihi, an bincika. Ana fara binciken jerin mai fifiko mafi girma koyaushe.
4. **Ɗauko da warware ɓoyewa.** Mai ɗora bayanai yana aika ƙananan tubalan bayanai a rukuni-rukuni, bisa iyakar kasafin fitarwa, wanda ke sa amfani da ƙwaƙwalwa ya daidaita. Zaren aiki suna gwada warware ɓoyewar Kimar kuɗi ta sirri kuma suna gina mu'amalar kuɗi a lokaci guda.
5. **Bincika bisa shard.** Bayanai kan ƙananan rassan da aka samu daga uwar garken suna ciyar da bishiyoyin Kimar kuɗi ta sirri na wallet. An tsara bincike bisa shard, don haka abubuwan da aka warware ɓoyewarsu za su iya zama abin kashewa da wuri.
6. **Gano kashe kuɗi.** Taswirorin alamar hana sake kuɗi da outpoint suna nuna lokacin da aka kashe Kimar kuɗi ta sirrinku. Idan an gano ɗaya, fifikon tubalan bayanai da ke kusa da shi yana ƙaruwa zuwa matakin an gano Kimar kuɗi ta sirri.

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Sauƙaƙaƙƙen tsarin aiki na Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>Nuna cikakken tsarin aiki</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Cikakken tsarin aiki na Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

Daidaitawa na da, wanda ke tafiya a jere, yana kama da karanta dogon littafi daga shafi na farko kafin a iya cewa komai game da shi. Pepper Sync yana bin diddigin shafukan da aka karanta, yana fara karanta surorin da ke ƙayyade abin da za ku iya kashewa, kuma yana ba ku damar yin hakan kafin a kai shafi na ƙarshe.

## Saituna

- **Matakin aiki.** Ƙasa, Medium, Babba ko Mafi girma. Yana ƙayyade yawan abubuwan fitarwa da ake ɗorawa a lokaci guda da kuma girman da taswirar alamar hana sake kuɗi za ta iya kaiwa. A matakin Ƙasa da Medium, taswirar tana riƙe da ƙarshen chain kawai.
- **Gano adireshoshin bayyane ga jama'a.** Iyakar tazara da nau'ukan adireshi (na waje, na ciki, da na mayarwa ko na wucin gadi) suna ƙayyade nisan da injin zai bincika don gano adireshoshin bayyane ga jama'a.

## Sirrin kuɗi

Ana gwada warware ɓoyewa a na'urarku, don haka makullanku suna tare da ku. Duk da haka, daidaitawa yana sadarwa da uwar garken wallet mai sauƙi, wadda za ta iya ganin adireshin IP ɗinku da lokacin ayyukanku, ko da yake ba za ta iya karanta adadin kuɗi masu kariya ta sirri ko sakonnin sirri ba. [Node na Lightwallet](/zcash-tech/lightwallet-nodes) ya yi bayani kan wannan da yadda za ku rage hakan.

## Tambayoyin da ake yawan yi

<FaqItem q="Zan iya kashe kuɗi kafin daidaitawar ta ƙare?">

Eh, ga Kimar kuɗi ta sirri da aka riga aka bincika. Kuɗaɗen da ke cikin jerin da ake jiran bincikawa ba su samuwa tukuna.

</FaqItem>

<FaqItem q="Me zai faru idan na rufe manhajar ko na rasa haɗin intanet?">

Daidaitawar ba za ta sake farawa daga farko ba. Ana iya dakatar da injin a ci gaba da shi, kuma wallet yana bin diddigin jerin tubalan bayanai da ya bincika.

</FaqItem>

<FaqItem q="Yaya tsawon lokacin da daidaitawa ta farko take ɗauka?">

Ya danganta da na'urarku, haɗin intanet ɗinku, uwar garken da kuma tsawon lokacin da wallet ɗin ya yi. Takardun crate ba su bayar da alkaluman saurin aiki ba, kuma babu ma'aunin gwaji a wannan shafi, don haka babu adadi da za a bayar.

</FaqItem>

<FaqItem q="Shin Pepper Sync wallet ne?">

A'a. Injin ne da ke cikin Zingo. Ku girka Zingo, sannan Pepper Sync ya yi aiki a cikinsa.

</FaqItem>

<FaqItem q="Shin saurin bincike yana sauya abin da uwar garken za ta iya gani?">

A'a. Pepper Sync yana sauya tsarin da ake bi wajen binciken tubalan bayanai ne kawai, ba abin da uwar garken ke sani game da haɗin intanet ɗinku ba.

</FaqItem>

## Farawa

1. Samu Zingo daga tashoshin hukuma na [Zingo Labs](https://github.com/zingolabs).
2. Ƙirƙiri wallet ko maido da wanda kuke da shi ta amfani da jumlolin dawowa da wallet. Zingo Labs yana da bidiyo kan [Zingo 2.0](https://www.youtube.com/watch?v=FREwMzf_LlM).
3. Bari daidaitawar farko ta yi aiki. Kuna iya kallon yadda take tafiya a manhajar, kamar a wannan rubutun na [Zingo Labs](https://x.com/ZingoLabs/status/1961871338441724191).
4. Aika da karɓar ZEC masu kariya ta sirri da zarar an bincika Kimar kuɗi ta sirrinku.

## Shafuka masu alaƙa

- [Zcash Daidaitawar wallet](/zcash-tech/zcash-wallet-syncing): yadda daidaitawar wallet ke aiki a duk faɗin tsarin muhalli na Zcash
- [Nodes na wallet mai sauƙi](/zcash-tech/lightwallet-nodes): sabarorin da wallet mai sauƙi kamar Zingo ke aiki tare da su
- [Zaino](/zcash-tech/zaino): manhajar tsara bayanai da ƙungiyar Zingo ta ƙirƙira
- [Wallets](/using-zcash/wallets): kundin wallets na Zcash

## Ƙarin koyo

- [Takardun crate na pepper-sync](https://docs.rs/pepper-sync)
- [Ma'ajiyar lambar Zingo Labs](https://github.com/zingolabs)
- [Zingo Labs a X](https://twitter.com/ZingoLabs)
- [Dandalin Al'ummaZcash](https://forum.zcashcommunity.com/)
