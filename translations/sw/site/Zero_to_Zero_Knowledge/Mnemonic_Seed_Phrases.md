# Zero to Zero Knowledge: Maneno ya Kurejesha Pochi

**Mfululizo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Maneno ya kurejesha pochi (seed phrase) pia huitwa maneno ya kurejesha; ni orodha ya maneno inayoweka siri ambayo pochi hutumia kupata funguo zake zote. Yeyote aliye na maneno hayo hudhibiti fedha, ndiyo maana ndiyo msingi wa kujihifadhi. Ukurasa huu unaeleza jinsi maneno hayo yanavyotengenezwa, jinsi yanavyogeuka kuwa funguo na anwani, na jinsi ya kuyashughulikia kwa usalama.

## Maneno ya kurejesha pochi ni nini

Pochi nyingi hufuata kiwango cha **BIP-39**. Maneno huanzia kwenye data nasibu inayoitwa entropia. Kadiri entropia inavyokuwa nyingi, ndivyo maneno yanavyokuwa imara zaidi:

| Entropia | Jumla ya ukaguzi | Maneno |
|---|---|---|
| biti 128 | biti 4 | 12 |
| biti 256 | biti 8 | 24 |

BIP-39 pia hufafanua urefu wa kati. Pochi nyingi za Zcash hutumia maneno 24; angalia pochi yako ili kujua urefu iliyotengeneza.

## Jinsi maneno 12 ya kurejesha yanavyotengenezwa

1. **Tengeneza entropia.** Pochi hutengeneza biti 128 kutoka chanzo salama cha nambari nasibu.
2. **Ongeza jumla ya ukaguzi.** Hupiga heshi ya entropia kwa SHA-256 na kuongeza biti 4 za kwanza za heshi hiyo. Jumla ya ukaguzi huiwezesha pochi kugundua makosa mengi ya kuandika unaporejesha.
3. **Gawa katika makundi ya biti 11.** Biti 132 (128 + 4) hugawanywa katika makundi kumi na mawili yenye biti 11 kila moja.
4. **Linganishia na maneno.** Kila kundi ni nambari kutoka 0 hadi 2047, inayochagua neno kutoka kwenye orodha ya maneno ya BIP-39 yenye maneno 2,048 kamili. Orodha za maneno zinapatikana katika lugha kadhaa.

Matokeo ni maneno yanayosomeka na binadamu, yanayoweza kuandikwa na kuingizwa tena.

## Kutoka maneno hadi mbegu, kisha anwani

1. **Maneno hadi mbegu.** BIP-39 hupanua maneno kuwa mbegu ya baiti 64 (biti 512) kwa PBKDF2 (HMAC-SHA512, marudio 2,048). Unaweza kuchanganya pia kauli ya siri ya hiari; kauli tofauti ya siri hutengeneza pochi tofauti kabisa.
2. **Mbegu hadi ufunguo mkuu.** Kwa Zcash, ZIP 32 hutengeneza ufunguo mkuu na msimbo wa mnyororo kutoka kwenye mbegu kwa kutumia BLAKE2b. Msimbo wa mnyororo huiwezesha pochi kupata funguo za watoto katika mpangilio wa ngazi.
3. **Funguo hadi anwani.** Kutoka kwa kila ufunguo wa kutumia pesa, pochi hupata funguo za kutazama zinazolingana na anwani nyingi za malipo kadiri inavyohitaji.

Utengenezaji wa funguo ni wa kidhahiri: maneno yale yale daima hutengeneza funguo zilezile, kwa mpangilio uleule. Hilo huwezesha kurejesha pochi yoyote inayooana.

## Vipengele mahususi vya Zcash

ZIP 32 hufafanua upataji wa funguo kwa ngazi kwa ajili ya mabwawa ya faragha ya Zcash. Kwa kuwa funguo hupatikana katika mti, mamlaka ya **kutazama** na **kutumia pesa** yanaweza kukabidhiwa kando kwa sehemu ya mti bila kufichua mbegu kuu. Kutoka kwa ufunguo wa kutumia pesa, pochi hupata:

- **ufunguo kamili wa kutazama**, unaoona miamala inayoingia na kutoka,
- **ufunguo wa kutazama unaoingia**, unaoona miamala inayoingia pekee,
- seti ya **anwani za malipo** za mabwawa ya Sapling na Orchard.

Pochi pia hutengeneza anwani *za ndani* kwa shughuli zake, kama vile kupokea chenji au kufanya fedha za uwazi ziingie kwenye bwawa la faragha kiotomatiki; anwani hizi ni tofauti na zile unazowapa watumaji.

## Kumbukumbu ya tarehe ya kuanzishwa kwa pochi

Pochi ya Zcash lazima ichanganue blockchain ili kupata madokezo yako. **Urefu wa block ya kuanzishwa** ni block ambayo pochi ilitengenezwa. Uweke pamoja na maneno ya kurejesha: kurejesha kwa kutumia tarehe sahihi ya kuanzishwa huepusha kuchanganua mnyororo mzima, na kutumia tarehe ya baadaye mno kunaweza kusababisha fedha kukosekana.

## Jinsi ya kushughulikia maneno ya kurejesha kwa usalama

- **Yaandike kwenye karatasi au chuma** na uyahifadhi nje ya mtandao, katika zaidi ya sehemu moja salama.
- **Usiyashiriki kamwe**, usiyaandike kwenye tovuti, wala usiyatumie kwenye ujumbe. Hakuna timu ya pochi au wakala wa usaidizi anayeyahitaji.
- **Usiyahifadhi kamwe** kwenye picha, programu ya madokezo au hifadhi ya mtandaoni.
- **Jaribu nakala rudufu** kwa kurejesha kwenye pochi mpya yenye kiasi kidogo kabla ya kuitegemea.
- **Linda kauli ya siri** kando ikiwa unaitumia; ukiipoteza, unapoteza fedha.

## Usomaji zaidi

- [ZIP 32: Pochi za Hierarkia za Faragha Zinazojizalisha Zenyewe](https://zips.z.cash/zip-0032)
- [Zcash Maelezo ya Itifaki](https://zips.z.cash/protocol/protocol.pdf)
- [BIP-39: Msimbo wa maneno wa kutengeneza funguo za kidhahiri](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Kurejesha fedha](/using-zcash/recovering-funds)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): mfululizo mzima
