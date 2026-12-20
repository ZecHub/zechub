<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Bonsai, Kwa Maelezo Rahisi

## Kwa Muhtasari

- **Bonsai** ni mfumo mpya wa sahihi uliopendekezwa kwa anwani za Zcash **uwazi**, upande wa umma wa Zcash unaofanya kazi kama Bitcoin.
- Umejengwa kwa kutumia tu vitendaji vya heshi vya SHA-2. Watafiti hawajui mbinu ya quantum inayoweza kuvunja heshi nzuri kwa haraka.
- Kwenye Ledger Nano S Plus, hutia sahihi kwa takriban sekunde 24, na kila sahihi huchukua baiti 7,812.
- Timu ya Zakura iliichapisha tarehe 3 2026, kwa lengo la kuitoa ndani ya wiki chache. Bado hakuna tarehe ya kuiwasha iliyowekwa.
- ZEC ya faragha ina mpango wake: bwawa la Ironwood huunda madokezo yanayoweza kuhamishiwa kwenye itifaki ya baadaye inayostahimili quantum.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Hili limekusudiwa kwa nani

- Wanaoanza ambao wameona “Zcash salama dhidi ya quantum” kwenye habari na wanataka maelezo mafupi
- Yeyote anayehifadhi ZEC kwenye anwani za uwazi au kwenye hardware wallet
- Waandishi na wasimamizi wanaohitaji ukurasa mmoja wa kushiriki kiungo chake

<br/>

## Kufuli lenye tundu la ufunguo linaloonekana

Kila malipo ya sarafu ya kidijitali huwa na sahihi ya kidijitali. Huthibitisha kwamba mmiliki wa sarafu ameidhinisha malipo hayo.

Anwani ya Zcash ya uwazi huhifadhi heshi ya ufunguo wako wa umma. Ufunguo wa umma wenyewe hubaki umefichwa hadi utumie anwani hiyo kutuma malipo. Wakati huo, huwekwa kwenye blockchain ili kila mtu auone.

Sahihi za uwazi za sasa hutumia hisabati ya mikunjo ya duaradufu. Kompyuta ya kawaida ingehitaji muda mrefu usiowezekana ili kupata ufunguo wa faragha kwa kutumia ufunguo wa umma. Kompyuta kubwa ya quantum ingeweza kufanya hivyo kwa haraka zaidi kwa kutumia mbinu inayoitwa algoriti ya Shor. Hakuna mashine kama hiyo iliyopo leo. Iwapo itatokea, anwani ambazo tayari zimefichua ufunguo wake wa umma ndizo zingekuwa shabaha za kwanza.

<br/>

## Kifaa cha kusaga cha njia moja

Bonsai hutumia kitendaji cha heshi kama kijenzi chake pekee. Heshi hufanya kazi kama kifaa cha kusaga. Tunda huingia na juisi nzito hutoka ndani ya sekunde moja. Hakuna anayeweza kugeuza juisi hiyo nzito na kupata tena tunda lilelile.

Sahihi zinazotegemea heshi ni wazo lililofanyiwa utafiti wa kina. Mnamo Agosti 2024, NIST, shirika la viwango la Marekani, iliidhinisha mojawapo inayoitwa SLH-DSA (FIPS 205). Ni ya familia ya miundo inayoitwa SPHINCS, na Bonsai ni mwanachama wa familia hiyo hiyo. Ndani yake, sahihi ya Bonsai ni mkusanyiko wa miti midogo iliyoundwa kwa heshi, jambo linaloeleza jina hilo.

<br/>

## Mti mdogo, mizizi imara

Kwenye hardware wallet, mipangilio ya kawaida ya SLH-DSA huwa ya polepole au nzito. Zakura ilirekebisha vigezo kwa matumizi ya blockchain: kiwango cha usalama cha biti 160 kinachobaki salama kwa miongo kadhaa, sahihi ndogo, utiaji sahihi unaoweza kushughulikiwa na hardware wallet, na ukaguzi wa gharama nafuu kwa kila node.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| Ukubwa wa sahihi | baiti 7,812 | baiti 16,224 |
| Kutia sahihi kwenye Ledger Nano S Plus (majaribio 9 kati ya 10) | takriban sekunde 24 | karibu dakika 11 |
| Kazi ya node kuthibitisha | mara 4 chini | kiwango cha msingi |

### Wasifu miwili, muundo mmoja

- Wasifu wa kawaida ni wa simu na hardware wallet. Ufunguo mmoja hushughulikia takriban sahihi milioni 2.9.
- Wasifu wa matumizi makubwa ni wa masoko ya kubadilishana sarafu, mabwawa ya uchimbaji na seva nyingine zenye shughuli nyingi. Ufunguo mmoja hushughulikia takriban sahihi milioni 462, na seva hutia sahihi kwa takriban sekunde 0.14.

Wasifu wote wawili hutoa sahihi ya baiti 7,812 yenye muundo uleule. Kila ufunguo huja na kikomo cha sahihi, na kila sahihi iliyo ndani ya kikomo hicho hudumisha kiwango kamili cha usalama cha biti 160. Kwa mtu mmoja, sahihi milioni 2.9 ni nyingi kuliko malipo ya maisha yote.

<br/>

## Vipi kuhusu ZEC ya faragha?

Bonsai inahusu anwani za uwazi pekee. ZEC ya faragha hufuata njia tofauti.

Maboresho ya [Ironwood](/zcash-tech/ironwood) yaliwashwa tarehe 28 Julai 2026. Fedha mpya katika bwawa la Ironwood huundwa kama madokezo yanayoweza kurejeshwa iwapo kutatokea quantum. Iwapo itifaki ya sasa ya mikunjo ya duaradufu itabidi izimwe, madokezo haya yanaweza kuhamishiwa kwenye itifaki ya baadaye inayostahimili quantum.

<br/>

## Kwa nini sasa

Bonsai ilichapishwa siku moja baada ya Shirika la Usalama wa Taifa la Marekani kutoa wito wa kuharakisha mabadiliko kuelekea usimbaji fiche unaostahimili quantum. Zakura inapanga kuitoa ndani ya wiki chache, ili watumiaji wa uwazi wapate chaguo salama dhidi ya quantum muda mrefu kabla ya kuwepo kwa kompyuta kubwa ya quantum.

<br/>

## Makosa ya kawaida

- **“Bonsai hufanya Zcash yote kuwa sugu kwa quantum.”** Inahusu anwani za uwazi. ZEC ya faragha ina mpango wake kupitia Ironwood.
- **“Kompyuta za quantum zinaweza kuiba ZEC leo.”** Bado hakuna mashine inayoweza kufanya hivyo. Bonsai ni maandalizi.
- **“Bonsai tayari inatumika.”** Ilipendekezwa tarehe 3 2026. Fuatilia tarehe ya kuiwasha na upatikanaji wa usaidizi kwenye pochi.
- **“Hii ndiyo karatasi ya Bonsai kutoka Commonware.”** Karatasi ya utafiti ya 2026 inayoitwa “Bonsai: Malipo Binafsi Yanayoweza Kukua” ina jina hilo hilo na inaeleza mfumo tofauti.
- **“Kikomo cha sahihi kinamaanisha funguo dhaifu.”** Kikomo hicho ni sehemu ya muundo. Kila sahihi iliyo ndani ya kikomo hicho hudumisha usalama wa biti 160.

<br/>

## Itumie kwa vitendo

1. Hifadhi akiba ya muda mrefu [ya faragha](/using-zcash/shielded-pools). Fedha mpya katika bwawa la Ironwood tayari hutumia muundo unaoweza kurejeshwa iwapo kutatokea quantum.
2. Iwapo unatumia anwani za uwazi, chagua pochi inayotuma chenji yako kwenye anwani mpya baada ya kila matumizi. Anwani ambayo haijawahi kutuma malipo huweka ufunguo wake wa umma ukiwa umefichwa.
3. Bonsai itakapowashwa, sasisha pochi yako na programu dhibiti ya hardware wallet yako, kisha ufuate hatua za kuboresha pochi.

<br/>

## Vyanzo

- [Zakura: Bonsai, sahihi inayostahimili quantum kwa Zcash ](https://bonsai.zakura.com/) za uwazi
- [CoinDesk: Zcash wasanidi programu wa Bonsai wapanga maboresho yanayostahimili quantum (Des 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Zcash wasanidi programu wazindua Bonsai (Des 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- Kitabu cha [Ironwood: Uwezo wa Kurejesha Baada ya Quantum](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [Kiwango cha FIPS cha NIST 205: Kiwango cha Sahihi za Kidijitali Zinazotegemea Heshi Zisizo na Hali (Ago 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## Kurasa zinazohusiana

- [Usalama Baada ya Quantum katika Zcash](/zcash-tech/post-quantum-security)
- [Je, Zcash ni Sugu kwa Quantum?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura Node](/zcash-tech/zakura-node)
- [Mradi wa Tachyon](/zcash-tech/project-tachyon)
- [Mabwawa ya Faragha](/using-zcash/shielded-pools)
