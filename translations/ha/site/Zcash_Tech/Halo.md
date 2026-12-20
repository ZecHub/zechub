<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo wata hanya ce ta tabbatar da cewa an yi lissafi daidai ba tare da bayyana bayanan da ke bayansa ba, kuma ba tare da buƙatar taron sirri na kafa tsarin ba. Sean Bowe ne ya gano shi a Electric Coin Company, kuma aiwatarwarsa ta samarwa, Halo 2, ita ce tsarin proof na pool mai kariya ta sirri [shielded] na Zcash's Orchard.

## Takaitaccen bayani

- Halo tsarin proof ne na zero-knowledge (zk-SNARK) wanda ba ya buƙatar taron kafa amintattun ma'aunai [trusted setup], kuma yana goyon bayan recursion.
- Sean Bowe ne ya gano shi (takardar [Halo](https://eprint.iacr.org/2019/1021.pdf)); Halo 2 ita ce aiwatarwar Rust.
- Zcash na amfani da Halo 2 a pool na Orchard, wanda aka kunna tare da NU5 a ranar 31 ga Mayu, 2022 (ana iya kashe kuɗi kawai tun daga Ironwood, NU6.3).
- An wallafa shi a matsayin buɗaɗɗen manhaja ƙarƙashin [MIT da Apache 2.0](https://github.com/zcash/halo2#readme).

## Abin da ya faru a 2026

Halo 2 ta fuskanci babban lamari na tsaro na farko a 2026. A ranar 29 ga Mayu, masu bincike sun gano kuskuren ingancin tabbatarwa a cikin da'irar Orchard: an rasa wani sharadi a cikin na'urar da ke yin ninkawar scalar mai tushe mai canzawa (CVE-2026-54496). A ka'ida, hakan ya ba mai tabbatarwa marar gaskiya damar ƙirƙirar proof mai kama da ingantacce, wanda zai iya samar da kuɗi ko sace su a cikin pool na Orchard. Kuskuren ya kasance tun lokacin da aka kunna NU5 a 2022. Babu wata shaida da ke nuna an taɓa yin amfani da shi.

- **2 ga Yuni:** Wani rarrabuwar hanyar sadarwa mai laushi (soft fork) na gaggawa ya dakatar da mu'amalolin kudi na Orchard.
- **3 ga Yuni:** [NU6.2](/zcash-tech/nu6-2) ta gyara da'irar (`halo2_gadgets` 0.5.0 da `orchard` 0.14.0) kuma ta sake kunna Orchard.
- **28 ga Yuli:** [Ironwood (NU6.3)](/zcash-tech/ironwood) ta ƙara sabon pool, kuma an mayar da Orchard zuwa kashe kuɗi kawai.

Sanarwar tsaro da aka wallafa ta bayyana cewa an rasa wani sharadi a cikin wata na'urar da'ira. Ta kuma lura cewa tsarin daidaita kudin shiga da fita [turnstile] ya takaita illar, ta hanyar iyakance adadin kuɗin da zai iya fita daga pool. A watan Yuli na 2026, zkSecurity ta wallafa wani [binciken lambar da aka gyara](https://reports.zksecurity.xyz/reports/zcash-orchard/) (orchard 0.14.0 da halo2_gadgets 0.5.0), wanda Tachyon Foundation ta ɗauki nauyinsa, kuma rahotonsa ya bayyana cewa abubuwan da aka gano ba su shafi tsaron tsarin Orchard da aka tura ba.

## Dalilin da ya sa Halo yake da muhimmanci

### Babu taron kafa amintattun ma'aunai

Pool na Zcash na baya sun yi amfani da tsarin proof (BCTV14 don Sprout, Groth16 don Sapling) waɗanda ke buƙatar taro na lokaci ɗaya don ƙirƙirar sigogin jama'a. Idan an taɓa riƙe sirrin da ke bayan waɗannan sigogi, wato …gurbataccen sirri…, wani zai iya ƙirƙirar proofs na bogi. An gudanar da tarukan cikin kulawa, amma duk da haka sun bukaci kowa ya amince cewa an lalata sirrin.

Halo ya kawar da wannan mataki. Babu taro kuma babu sirri, don haka babu abin da za a lalata, kuma babu haɗarin da za a sake fuskanta yayin haɓakawa na gaba.

### Recursion

Haɗa proofs ta hanyar recursion yana nufin proof ɗaya na iya tabbatar da wasu proofs, don haka yawan aikin da aka tabbatar zai koma ƙaramin proof guda ɗaya da ake iya tantancewa da sauri. Kafin Halo, wannan yana buƙatar taron kafa amintattun ma'aunai ko kuma yawan lissafi.

Babbar dabarar Halo ita ce **rage nauyin lissafi ta hanyar haɗawa cikin matakai**: tana ta haɗa lokuta da dama na matsaloli masu wahala a zagayen elliptic curves, don proofs su iya yin tunani a kansu yadda ya kamata.

Ga misalin yadda za a fahimce shi: kowace sabuwar hatimi tana tabbatar da tarin hatiman da ke ƙasanta, don haka duba ta ƙarshe kaɗai ya isa a amince da dukan tarin.

## Yadda Halo 2 ke aiki

Halo 2 tana mayar da ra'ayin Halo zuwa ɗakin karatu na Rust mai amfani, wanda aka gina da sassa uku:

1. **Tsarin commitment na polynomial** (hujjar inner product). Yana ba mai tabbatarwa damar ɗaure kansa ga polynomial da wata gajeriyar ƙima, sannan daga baya ya tabbatar da sakamakon da polynomial ɗin ke bayarwa a wuraren da mai tantancewa ya zaɓa.
2. **Tsarin proof irin na PLONK.** Yana ba masu ƙira sassauci sosai wajen gina ingantattun aiwatarwa bisa buƙatun manhaja.
3. **Tsarin tara proofs.** Ana ƙara kowane sabon proof a cikin wani abu da ake kira accumulator, kuma kowane ƙari yana yin la'akari da yanayin da ya gabata. Duba accumulator na yanzu yana tabbatar da kowane proof na baya ta hanyar induction.

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Inda ake amfani da Halo

**Zcash.** Pool mai kariya ta sirri na Orchard yana amfani da Halo 2. [Project Tachyon](/zcash-tech/project-tachyon) yana amfani da bayanai masu ɗauke da proofs, wata dabara da recursion na Halo ya sa ta zama mai amfani, don ƙara ƙarfin tantancewa.

**Sauran ayyuka.** Halo 2 buɗaɗɗen manhaja ne ƙarƙashin MIT da Apache 2.0, don haka kowa na iya gina wani abu a kansa. A 2021, Electric Coin Company ta sanar da yarjejeniya da Protocol Labs, Filecoin Foundation da Ethereum Foundation don nazarin bincike da haɓaka Halo ([sanarwa](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). Wannan shafi bai jera ayyukan da ke amfani da shi a yau ba.

## Kurakuran fahimta da aka saba yi

| Abin da aka saba ɗauka | Abin da yake a zahiri |
| --- | --- |
| "Halo wani haɓakawa ne na gaba da Zcash ke jira." | Orchard yana aiki a kan Halo 2 tun daga NU5 a 2022. |
| "Kuskuren Orchard na 2026 matsala ce a cikin Halo kansa." | Sanarwar ta bayyana cewa an rasa wani sharadi a cikin wata na'ura ta da'irar Orchard. An gyara shi a cikin NU6.2, kuma babu wata shaida da ke nuna an yi amfani da shi. |
| "Halo 2 da takardar Halo abu ɗaya ne." | Takardar tana bayyana rage nauyin lissafi ta hanyar haɗawa cikin matakai. Halo 2 ita ce aiwatarwar Rust, tare da tsarin tara proofs da lissafin irin na PLONK. |

## Shafuka masu alaƙa

- [zk-SNARKs](/zcash-tech/zk-snarks): fasahar gaba ɗaya da Halo yake ciki
- [NU6.2](/zcash-tech/nu6-2) da [Ironwood](/zcash-tech/ironwood): gyaran da sabon pool bayan kuskuren Orchard
- [Tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile): yadda kuɗi ke motsawa tsakanin pools a ƙarƙashin tantancewa
- [Project Tachyon](/zcash-tech/project-tachyon): aikin ƙara ƙarfin sarrafa mu'amaloli da aka gina bisa bayanai masu ɗauke da proofs
- [Zcash kadarorin masu kariya ta sirri](/zcash-tech/zcash-shielded-assets): ƙarin fasali na Orchard

## Ƙarin karatu

- [Bayani na fasaha: Halo kan Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Bayanin Sean Bowe a Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [Gabatarwa ga ZKP da Halo 2, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 tare da Daira da str4d, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Bayanin gaba ɗaya kan PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**Takardu**

- [Littafin Halo 2](https://zcash.github.io/halo2/)
- [Halo 2 a kan GitHub](https://github.com/zcash/halo2)
- [Albarkatun Halo 2](https://github.com/mhchia/awesome-halo2)
- [Sanarwar tsaro GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), a bayanan sakin orchard 0.14.0
- [Binciken Zcash: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, Yuli 2026
