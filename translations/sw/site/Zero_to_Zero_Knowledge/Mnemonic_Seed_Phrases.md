# Zero to Zero Knowledge: Maneno ya Kurejesha Pochi ya Kumbukumbu

**Msururu:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Maneno ya kurejesha pochi ya kumbukumbu, yanayoitwa pia maneno ya kurejesha, ni orodha ya maneno inayosimba siri ambayo pochi hutumia kupata funguo zake zote. Yeyote anayeshikilia maneno hayo hudhibiti fedha, ndiyo maana ndiyo msingi wa kujitunzia mali. Ukurasa huu unaeleza jinsi maneno hayo yanavyotengenezwa, yanavyogeuka kuwa funguo na anwani, na jinsi ya kuyahifadhi kwa usalama.

## Maneno ya kurejesha pochi ni nini

Pochi nyingi hufuata kiwango cha **BIP-39**. Maneno hayo huanza na data nasibu, inayoitwa entropia. Kadiri entropia inavyokuwa nyingi, ndivyo maneno hayo yanavyokuwa imara zaidi:

| Entropia | Jumla hakiki | Maneno |
|---|---|---|
| biti 128 | biti 4 | 12 |
| biti 256 | biti 8 | 24 |

BIP-39 pia hufafanua urefu wa kati. Pochi nyingi za Zcash hutumia maneno 24; kagua pochi yako ili kuona ilitumia urefu upi.

## Jinsi maneno 12 ya kurejesha pochi yanavyotengenezwa

1. **Tengeneza entropia.** Pochi huzalisha biti 128 kutoka chanzo salama cha nambari nasibu.
2. **Ongeza jumla hakiki.** Hufanya hash ya entropia kwa kutumia SHA-256 na kuongeza biti 4 za kwanza za hash hiyo. Jumla hakiki huwezesha pochi kutambua makosa mengi ya kuandika unaporejesha pochi.
3. **Gawa katika makundi ya biti 11.** Biti 132 (128 + 4) hugawanywa katika makundi 12 ya biti 11.
4. **Geuza kuwa maneno.** Kila kundi ni nambari kati ya 0 na 2047, inayochagua neno kutoka kwenye orodha ya maneno ya BIP-39 yenye maneno 2,048 kamili. Orodha za maneno zinapatikana katika lugha kadhaa.

Matokeo yake ni maneno yanayosomeka na binadamu, ambayo yanaweza kuandikwa na kuingizwa tena.

## Kutoka maneno hadi seed na anwani

1. **Kutoka maneno hadi seed.** BIP-39 hupanua maneno hayo kuwa seed ya baiti 64 (biti 512) kwa kutumia PBKDF2 (HMAC-SHA512, marudio 2,048). Unaweza kuongeza kaulisiri ya hiari; kaulisiri tofauti hutengeneza pochi tofauti kabisa.
2. **Kutoka seed hadi ufunguo mkuu.** Kwa Zcash, ZIP 32 hutengeneza ufunguo mkuu na msimbo wa mnyororo kutoka kwenye seed kwa kutumia BLAKE2b. Msimbo wa mnyororo huwezesha pochi kupata funguo za watoto katika mpangilio wa ngazi.
3. **Kutoka funguo hadi anwani.** Kutoka kwa kila ufunguo wa kutumia pesa, pochi hupata funguo za kutazama zinazolingana na anwani nyingi za malipo kadiri inavyohitaji.

Uzalishaji wa funguo ni wa kideterministiki: maneno yale yale daima huzalisha funguo zilezile, kwa mpangilio uleule. Hilo ndilo linalowezesha kurejesha pochi katika pochi yoyote inayooana.

## Vipengele mahususi vya Zcash

ZIP 32 hufafanua upatikanaji wa funguo za ngazi kwa mabwawa ya Zcash ya faragha. Kwa kuwa funguo hupatikana kwa mpangilio wa mti, mamlaka ya **kutazama** na **kutumia pesa** yanaweza kukasimiwa kando kwa sehemu ya mti bila kufichua seed kuu. Kutoka kwa ufunguo wa kutumia pesa, pochi hupata:

- **ufunguo kamili wa kutazama**, unaoonyesha miamala inayoingia na kutoka,
- **ufunguo wa kutazama miamala inayoingia**, unaoonyesha miamala inayoingia pekee,
- seti ya **anwani za malipo** za mabwawa ya Sapling na Orchard.

Pochi pia hutengeneza anwani *za ndani* kwa ajili ya shughuli zake, kama vile kupokea chenji au kuweka kiotomatiki fedha za uwazi kwenye bwawa la faragha, tofauti na anwani unazowapa watumaji.

## Tarehe ya kuanza kwa pochi

Pochi ya Zcash lazima ichanganue blockchain ili kupata madokezo yako. **Urefu wa block ya siku ya kuanza** ni block ambayo pochi iliundwa. Iweke pamoja na maneno ya kurejesha pochi: kurejesha kwa kutumia siku sahihi ya kuanza huepusha kuchanganua mnyororo mzima, na kurejesha kwa kutumia siku ya kuanza iliyo ya baadaye mno kunaweza kusababisha kukosa fedha.

## Jinsi ya kuhifadhi maneno ya kurejesha pochi kwa usalama

- **Yaandike kwenye karatasi au metali** na uyahifadhi nje ya mtandao, katika zaidi ya sehemu moja salama.
- **Usiwahi kuyashiriki**, kuyaandika kwenye tovuti, au kuyatuma kwenye ujumbe. Hakuna timu ya pochi wala wakala wa usaidizi anayehitaji maneno hayo.
- **Usiyahifadhi kamwe** kwenye picha, programu ya madokezo au hifadhi ya mtandaoni.
- **Jaribu nakala rudufu** kwa kurejesha pochi mpya yenye kiasi kidogo kabla ya kuitegemea.
- **Linda kaulisiri** kando ikiwa unaitumia; ukiipoteza, utapoteza fedha.

## Usomaji zaidi

- [ZIP 32: Pochi za Faragha za Kihierarkia na Kideterministiki](https://zips.z.cash/zip-0032)
- [Zcash Ufafanuzi wa Itifaki](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Msimbo wa kumbukumbu wa kutengeneza funguo za kideterministiki](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Kurejesha fedha](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): msururu mzima
