# Zero to Zero Knowledge: Mazingira ya Utekelezaji Yanayoaminika (Trusted Execution Environments, TEEs)

**Mfululizo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Mazingira ya Utekelezaji Yanayoaminika (Trusted Execution Environment, TEE) ni eneo lililolindwa la kichakataji ambapo msimbo unaweza kuchakata data ambayo sehemu nyingine za mashine, ikiwemo mmiliki wake na mfumo endeshi, haziwezi kuisoma. Baadhi ya blockchain hutumia TEEs ili kupata faragha. Zcash haitumii TEEs: hutegemea mathibitisho ya maarifa sifuri (zero-knowledge proofs). Ukurasa huu unaeleza jinsi TEEs zinavyofanya kazi, mahali blockchain zinapozitumia, na faida na hasara zake.

## Kwa nini blockchain na TEEs hutumika pamoja

Teknolojia hizi mbili zina uwezo tofauti:

| | Blockchain | TEE |
|---|---|---|
| Upatikanaji na udumishaji wa hali | Ndiyo | Hapana: enclave haihifadhi hali yake yenyewe |
| Uthibitishaji wa umma wa hali nzima | Ndiyo | Hapana |
| Ukokotoaji wa faragha na wa kina | Wenye mipaka | Ndiyo |

Muundo unaozichanganya unaweza kuendesha ukokotoaji wa faragha ndani ya enclaves huku mnyororo ukihifadhi hali na rekodi ya umma.

## Jinsi TEE inavyofanya kazi

- **Enclave.** Msimbo na data ndani ya enclave husimbwa fiche zinapokuwa kwenye kumbukumbu na kufumbuliwa fiche ndani ya kichakataji pekee.
- **Uthibitishaji wa mbali.** Enclave inaweza kuthibitishia mhusika wa mbali kwamba ni maunzi salama halisi, kwamba programu iliyotarajiwa inaendeshwa, na kwamba haijaingiliwa. Uthibitishaji hutegemea funguo za faragha zinazohifadhiwa na maunzi, ambazo haziwezi kusomwa kutoka nje.
- **Kufunga data.** Kwa kuwa enclave haina hifadhi ya kudumu, husimba data fiche kwa kutumia ufunguo unaotokana na CPU kabla ya kuihifadhi nje. Mfumo huohuo pekee ndio unaoweza kuifungua tena.

## Mifano katika blockchain

**Secret Network** ni mnyororo wa SDK wa Cosmos ambao wathibitishaji wake huendesha enclaves za Intel SGX. Miamala huchakatwa ndani ya enclaves na data hufumbuliwa fiche humo pekee, hivyo mikataba inaweza kuchakata ingizo, matokeo na hali zilizosimbwa fiche. Mbegu ya usimbaji fiche ya makubaliano huhifadhiwa ndani ya TEE ya kila mthibitishaji, na mikataba hutumia funguo za kipekee za usimbaji fiche.

**Oasis Network** hutoa mikataba mahiri ya siri kupitia ParaTime yake ya Sapphire. Data iliyosimbwa fiche huingia kwenye TEE pamoja na mkataba, hufumbuliwa fiche na kuchakatwa humo, kisha husimbwa fiche tena kabla ya kutoka.

## TEEs na funguo za wathibitishaji

Wathibitishaji wa uthibitisho wa hisa lazima waweke funguo zao za kusaini kuwa siri, wawe mtandaoni, na waepuke kusaini ujumbe unaokinzana, jambo linaloweza kusababisha kupunguziwa hisa (slashing). TEE inaweza kuhifadhi na kutumia funguo hizo bila kuzifichua katika umbo la maandishi wazi, na hiyo ni mojawapo ya sababu zinazofanya TEEs zitumike katika miundo ya uthibitisho wa hisa.

## Mipaka na hatari

Faragha inayotegemea TEE hutegemea kuamini muuzaji wa chipu na maunzi. Uaminifu huo umejaribiwa:

- **Mashambulizi ya njia saidizi na mashambulizi ya kimwili.** Watafiti wamekuwa wakitoa siri kutoka kwenye TEEs mara kwa mara. Mnamo Oktoba 2025, shambulizi la *TEE.Fail* lilionyesha kwamba mshambuliaji mwenye ufikiaji wa kimwili, akitumia kifaa maalumu kilichowekwa kati ya kichakataji na kumbukumbu ya DDR5, angeweza kutoa funguo kutoka kwenye SGX na TDX za Intel na kutoka kwenye AMD SEV-SNP. Funguo za uthibitishaji zilizotolewa zinaweza kumwezesha mshambuliaji kujifanya kuwa maunzi salama halisi. Tazama [ripoti ya The Hacker News](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html).
- **Msimamo wa wauzaji.** Intel na AMD wamesema kuwa mashambulizi ya kimwili yako nje ya ulinzi unaotolewa na bidhaa hizi. Watafiti hawakuripoti ushahidi wowote wa matumizi ya shambulizi hilo katika mazingira halisi.
- **Maana yake.** TEE huwa na ulinzi imara zaidi dhidi ya washambuliaji wa mbali. Mwendeshaji wa node mwenye ufikiaji wa kimwili wa mashine ni aina tofauti ya tishio.

## Ulinganisho na Zcash

| | Faragha inayotegemea TEE | Mabwawa ya faragha ya Zcash |
|---|---|---|
| Faragha hutokana na nini | Utengaji wa maunzi | Mathibitisho ya maarifa sifuri |
| Unachopaswa kuamini | Muuzaji wa chipu, uthibitishaji na usalama wa kimwili wa node | Kriptografia na utekelezaji wa itifaki |
| Data inayoonekana kwa wathibitishaji | Hufumbuliwa fiche ndani ya enclaves | Haipatikani: wathibitishaji hukagua mathibitisho pekee |
| Maunzi yakivunjwa | Data inaweza kufichuliwa | Haihusiki |

Katika Zcash, miamala ya faragha hutangazwa na kukaguliwa hadharani, na thibitisho halifichui chochote zaidi ya uhalali. Zcash Vipengee vya Faragha hufuata mfumo huohuo.

## Zcash na uthibitisho wa hisa

Utafiti wa Zcash kuhusu uthibitisho wa hisa umeibua [Crosslink](/zcash-tech/crosslink-protocol), itifaki mseto inayopendekezwa ambayo huongeza tabaka la ukamilishaji la uthibitisho wa hisa kwenye mnyororo wa uthibitisho wa kazi wa Zcash. Tazama ukurasa huo kwa maelezo ya muundo na hali yake.

## Usomaji zaidi

- [Crosslink Itifaki](/zcash-tech/crosslink-protocol)
- [The Hacker News: Shambulizi la njia saidizi la TEE.Fail](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): mfululizo mzima
