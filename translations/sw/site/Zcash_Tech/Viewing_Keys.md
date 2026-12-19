<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Funguo za kutazama

Anwani za faragha hukuruhusu kufanya miamala huku ukifichua taarifa chache iwezekanavyo kwenye blockchain ya Zcash. Basi, nini hutokea unapohitaji *kweli* kumwonyesha mtu fulani kile unachomiliki, au ulichotuma? Ufunguo wa kutazama [viewing key] hutoa ruhusa ya kusoma bila kutoa uwezo wa kutumia pesa. Funguo za kutazama zilikuwepo tayari kwa ajili ya Sprout; Sapling iliongeza uwezo kama vile kugundua dokezo lililopokewa linapotumika. [ZIP 310](https://zips.z.cash/zip-0310) ni rasimu ya taarifa inayoeleza sifa za usalama za funguo za kutazama za Sapling, wala si maboresho yaliyoanzisha funguo za kutazama.

Ufunguo wa kutazama ni kifaa cha selective disclosure: unachagua nani anaona nini, na humpi mtu mwingine mamlaka ya kutumia pesa.

## Kwa muhtasari

- Ufunguo wa kutazama hutoa ufikiaji wa **kusoma pekee** kwenye akaunti ya faragha. Mwenye ufunguo anaweza kuona shughuli lakini hawezi kamwe kutumia pesa.
- Ufunguo kamili (UFVK) huonyesha miamala inayoingia na inayotoka. Ufunguo wa kuingia (UIVK) huonyesha inayoingia pekee.
- Ufunguo uliomkabidhi mtu hauwezi kurejeshwa. Shiriki ufunguo mwembamba zaidi unaojibu swali husika.
- Unaweza kuhamisha na kuleta funguo ukitumia [Zallet](https://github.com/zcash/zallet) (v0.1.0-beta.2 au toleo jipya zaidi) na akaunti za kutazama pekee kwenye pochi kama vile Zkool. Tazama [Pochi](/using-zcash/wallets) kwa maelezo ya usaidizi wa sasa.

---

## Kwa nini utumie ufunguo wa kutazama?

Maandishi ya Electric Coin Company kuhusu mada hii yanaeleza hali zinazojitokeza mara nyingi zaidi, na bado ndizo zinazojitokeza sana leo:

- **Soko la kubadilishana sarafu linalofuatilia amana.** Soko hupakia ufunguo wa kutazama unaoingia kwenye node ya kugundua inayounganishwa na intaneti ili iweze kugundua amana za wateja kwenye anwani ya faragha, huku ufunguo wa kutumia pesa ukibaki kwenye kifaa kisichowahi kuunganishwa na mtandao.
- **Mlinzi wa mali anayethibitisha anachomiliki.** Mlinzi wa mali humpa mkaguzi ufunguo kamili wa kutazama kwa kila anwani ya faragha. Mkaguzi anaweza kukagua salio hilo na kupitia shughuli za zamani za kwenda na kutoka kwenye anwani hizo, na hawezi kufanya jambo lingine lolote.
- **Uchunguzi wa kina wa mshirika wa kibiashara.** Soko la kubadilishana sarafu linapohitaji kupitia historia ya faragha ya mteja kama sehemu ya uchunguzi wa kina ulioimarishwa, linaweza kuomba ufunguo wa kutazama badala ya kuomba fedha.

## Ufunguo wa kutazama hufichua na haufichui nini

Kuna aina zaidi ya moja ya ufunguo, na tofauti yake huamua ni kiasi gani unafichua.

| Ufunguo | Kiambishi awali | Hutoa uwezo wa |
|---|---|---|
| Ufunguo kamili wa kutazama wa pamoja (UFVK) | `uview…` | Kuona miamala inayoingia **na** inayotoka katika kila bwawa la akaunti |
| Ufunguo wa kutazama unaoingia wa pamoja (UIVK) | `uivk…` | Kuona miamala inayoingia pekee, katika kila bwawa la akaunti |
| Sapling ufunguo kamili wa kutazama uliopanuliwa | `zxviews…` | Kuona shughuli za Sapling zinazoingia na kutoka kwa anwani za ufunguo huo |

Hakuna kati ya funguo hizi inayoweza kutumia pesa. Zote ni za kudumu kwa maana muhimu: ufunguo uliomkabidhi mtu hauwezi kurejeshwa, unaweza tu kuishiwa na umuhimu pale unapohamisha fedha kwenda kwenye akaunti ambayo funguo zake mtu huyo hana.

Kuna mtego mmoja kuhusu ufichuaji ambao ni vyema kuufahamu kabla ya kushiriki chochote.

**“Zinazoingia” haimaanishi “nyembamba.”** Ufunguo wa pamoja wa kutazama unaoingia huhusu akaunti nzima, wala si anwani moja tu uliyoombewa. Kuhamisha UIVK ya anwani moja ya Sapling bado hutoa uwezo wa kuona miamala inayoingia katika kila bwawa la akaunti hiyo, kwa hiyo hufichua zaidi ya anwani iliyotajwa. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) inaeleza hili waziwazi.

## Funguo za kutazama baada ya Ironwood

NU6.3 ilianzisha bwawa la faragha la Ironwood na kufanya bwawa la Orchard litumike tu kwa kutumia pesa, kwa hiyo fedha huhama kutoka moja kwenda jingine baada ya muda. Tazama [Ironwood](/zcash-tech/ironwood) na [Turnstile](/zcash-tech/the-turnstile) kwa maelezo ya maboresho yenyewe.

**Ufunguo wa kutazama uliotolewa kabla ya Ironwood huendelea kufanya kazi baada ya uhamishaji.** ZIP 326 inabainisha kwamba kipokezi, na ufunguo wake unaolingana wa kutazama unaoingia, huhusu *itifaki* ya Orchard badala ya bwawa: ufunguo uleule wa kutazama unaoingia hujaribu kusimbua ciphertext za madokezo za mabwawa ya Orchard na Ironwood. Zallet hutekeleza jambo hilo hivyo, ikieleza kwamba madokezo ya Ironwood yana umbo la Orchard na husimbuliwa kwa majaribio kwa kutumia funguo za kutazama za akaunti za Orchard chini ya eneo la usimbaji fiche wa dokezo la Ironwood.

Mambo matatu yanayohusu kila mtu anayeshikilia au kutoa ufunguo:

1. **Salio huhama kati ya mabwawa, na mtazamaji huona hilo likitokea.** [ZIP 318](https://zips.z.cash/zip-0318) inabainisha kwamba uhamishaji hufanyika kupitia mfululizo wa miamala midogo ya Orchard-kwenda-Ironwood iliyo sawa kimakusudi, inayotangazwa kwa ratiba nasibu. Kila mmoja hutumia dokezo moja la Orchard na kutoa matokeo moja ya Ironwood ya thamani sanifu. Mkaguzi anayetazama kwa kutumia ufunguo wa kutazama huona mali zikihama kutoka bwawa moja kwenda jingine hatua kwa hatua baada ya muda, si kwa hatua moja tu. Pochi inaweza kujenga upya maendeleo ya uhamishaji wake kutoka kwenye data ya mnyororo kwa kutumia funguo zake za kutazama.
2. **Kila hatua ya uhamishaji hufichua thamani inayohamishwa.** Hilo ni jambo la asili wakati wa kuvuka turnstile, na ndilo linalofanya uhamishaji uweze kukaguliwa. Kugawa salio katika thamani sanifu kunamaanisha kwamba hakuna muamala mmoja unaofichua salio lote la bwawa la Orchard.
3. **Akaunti zilizoundwa baada ya Ironwood zinaweza kupata funguo kwa njia tofauti.** [ZIP 2005](https://zips.z.cash/zip-2005) (Ironwood Quantum Recoverability) huongeza alama ya `use_qsk` inayobadilisha namna funguo za kutazama zinazoingia na zinazotoka, pamoja na funguo za diversifier, zinavyopatikana. Kwa hiyo, funguo za `use_qsk = true` ni tofauti kweli. Alama hiyo haiamui kama dokezo linaweza kurejeshwa kwa kompyuta ya quantum: madokezo yote ya bwawa la Ironwood yanaweza kurejeshwa hivyo, na madokezo ya bwawa la Orchard hayawezi. Pochi inayorejesha akaunti kutoka kwenye seed haijui thamani hiyo na hulazimika kujaribu zote mbili. ZIP 326 inahitaji alama hiyo ifanane katika akaunti nzima na inakataza kuzalisha funguo za `use_qsk = true` kabla ya NU6.3 kuwashwa kwenye Mainnet. Kwa hiyo, ufunguo uliohamishwa kutoka kwenye akaunti iliyokuwepo kabla ya Ironwood ni ufunguo wa `use_qsk = false`, na unaendelea kuwa sahihi kwa akaunti hiyo. Usidhani kwamba ufunguo uliohamishwa kutoka akaunti moja unaeleza akaunti nyingine.

## Funguo za kutazama na hardware wallet

Uwekaji sahihi wa nje ya mtandao unategemea mgawanyo huohuo. Hardware wallet huhamisha ufunguo wa kutazama (UFVK, au FVK ya Orchard kwenye Ledger) kwenda kwenye programu saidizi, ambayo huitumia kufuatilia akaunti na kuandaa miamala. Ufunguo wa kutumia pesa hubaki kwenye kifaa. Programu saidizi inaweza kuona shughuli zako zote za faragha, kwa hiyo ichukulie kama mtu mwingine yeyote anayeshikilia ufunguo. Tazama [Uwekaji Sahihi wa Faragha Bila Mtandao](/zcash-tech/shielded-cold-signing).

## Kuhamisha ufunguo wa kutazama

### Zallet

[Zallet](https://github.com/zcash/zallet) ni pochi ya full node iliyochukua nafasi ya pochi iliyokuwa ndani ya zcashd. Uwezo wa kuhamisha na kuleta funguo za kutazama uliongezwa katika **v0.1.0-beta.2 (28 Julai 2026)**, kwa hiyo angalia toleo lako kwanza; matoleo ya awali hayana njia hizi. Kila hoja baada ya jina la njia lazima iwe JSON sahihi, kwa hiyo thamani za mfuatano wa herufi huhifadhi alama zake za kunukuu mbili. [Zallet Mwongozo wa Marejeleo ya Haraka](/using-zcash/zallet-quick-reference-guide) unaeleza mtindo wa jumla wa amri.

Orodhesha vitu vilivyomo kwenye pochi:

```bash
zallet rpc listaddresses
```

Hamisha ufunguo kamili wa kutazama wa pamoja wa akaunti kwa kupitisha anwani ya pamoja:

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

Badala yake, hamisha ufunguo wa kutazama unaoingia wa pamoja wa akaunti kwa kutumia hoja ya hiari ya `ivk`:

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Kupitisha anwani ya Sapling hurejesha ufunguo kamili wa kutazama uliopanuliwa wa akaunti hiyo wa Sapling (`zxviews…`), unaolingana na tabia ya zamani ya zcashd. Kuna mipaka miwili iliyoelezwa: anwani za Sprout hukataliwa, na ufunguo kamili wa kutazama uliopanuliwa wa Sapling hauwezi kuhamishwa kutoka kwenye akaunti iliyoletwa ikiwa akaunti hiyo ililetwa ikiwa ya kutazama pekee, kwa sababu pochi haiwezi kuujenga upya. Muundo wa `ivk` hufanya kazi kwa akaunti zilizoletwa za kutazama pekee.

### Pochi zinazohamisha funguo za kutazama kupitia kiolesura chao

Ukurasa wa [Pochi](/using-zcash/wallets) hufuatilia usaidizi wa funguo za kutazama na utayari wa Ironwood kwa kila pochi. Wakati wa kuandika, pochi zilizoorodhesha usaidizi wa funguo za kutazama na **Ironwood: Tayari** ni pamoja na ZODL, Zingo!, Zkool, Cake, Zallet, zecd na Nozy. Angalia ukurasa huo badala ya huu kabla ya kutegemea pochi yoyote, kwa sababu utayari hubadilika.

## Kuleta ufunguo wa kutazama kama akaunti ya kutazama pekee

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) ndilo chaguo linaloweza kubadilishwa kulingana na mahitaji zaidi hapa, kwa sababu linakubali funguo za pamoja pamoja na za zamani. README yake inaeleza akaunti za kutazama pekee zinazoundwa kwa kutumia **ufunguo wa kutazama wa pamoja** au **ufunguo wa kutazama uliopanuliwa wa Sapling**, pamoja na funguo za zamani za faragha zilizopanuliwa zilizohamishwa kutoka zcashd. Ongeza akaunti mpya, chagua njia ya kutazama pekee, kisha ubandike ufunguo wa `uview…` au `zxviews…`; akaunti itasawazishwa na kuonyesha salio na historia bila kutoa uwezo wa kutumia pesa.

Usaidizi wa itifaki ya Ironwood na uhamishaji wa Orchard-kwenda-Ironwood uliongezwa katika Zkool 6.24.0 (20 Julai 2026), na toleo la 6.26.1 (2 Agosti 2026) lilirekebisha ugunduzi wa miamala ya Ironwood kwenye mempool. Kwa kuwa NU7 imewashwa kwenye Mainnet (block 3,543,405), tumia [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0) (25 Oktoba 2026) au toleo jipya zaidi: hili ndilo toleo la kwanza la Zkool lililojengwa kwa kutumia kimo cha kuwashwa kwa Mainnet cha NU7 ([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)).

Toleo la 6.35.0 pia linakubali **funguo za kutazama za pamoja zinazoingia**. Bandika ufunguo wa `uivk…` mahali popote ambapo ufunguo huwekwa, na Zkool huunda akaunti ya kupokea pekee: huonyesha kile ambacho akaunti ya awali hupokea, pamoja na jumbe, na si kile inachotuma ([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). Ufunguo unaoingia hauwezi kuona matumizi ya pesa, kwa hiyo salio la akaunti ni jumla ya kilichopokelewa, si kilichosalia, na akaunti haiwezi kutumia pesa. Zkool pia inaweza kuhamisha UIVK ya akaunti ([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

Hoja ya pili ni sera ya kuchanganua upya: `"whenkeyisnew"` (chaguomsingi), `"yes"` au `"no"`. Ya tatu ni kimo cha block cha kuanzia kuchanganua upya. Zallet huleta ufunguo kama akaunti ya kutazama pekee na kufuatilia miamala inayoingia na inayotoka kwa anwani zake bila uwezo wa kutumia pesa.

**Zallet huleta funguo kamili za kutazama zilizopanuliwa za Sapling pekee.** Haitaingiza ufunguo kamili wa kutazama wa pamoja wa `uview…`, ingawa inaweza kuuhamisha. Ili kumpa mtu ufikiaji wa kusoma akaunti nzima ya pamoja, hamisha UFVK kutoka Zallet na uilete kwenye pochi inayokubali funguo za pamoja, kama vile Zkool.

Ili kugeuza ufunguo ulioletwa kuwa faili kamili ya historia ya miamala, yenye txid, ada na jumbe, tazama [Kuhamisha Historia ya Miamala kutoka kwa Viewing Key](/guides/viewing-key-transaction-export).

## Kilichobadilika na mambo ya kuacha kutafuta

Ikiwa ulifuata toleo la zamani la ukurasa huu, au tafsiri yake, njia tatu hazifanyi kazi tena.

- **`zcash-cli z_exportviewingkey` na `z_importviewingkey`.** zcashd ilisimamishwa baada ya kufikia mwisho wa muda wa usaidizi tarehe 18 Julai 2026 na haifanyi kazi tena. Mbinu zenye majina yaleyale za Zallet ndizo mbadala; tazama [mwongozo wa uhamishaji](/guides/migration-guide-zcashd-to-zebrad-zallet).
- **Maelekezo ya hatua kwa hatua ya Ywallet.** Ywallet haipokei masasisho tena na imebadilishwa na Zkool, inayokubali aina zilezile za funguo. Ukurasa wa Pochi unaonyesha Ywallet kuwa **Ironwood: Haiko Tayari**, kwa hiyo elekeza watu kwenye Zkool badala yake.
- **zcashblockexplorer.com/vk.** Huduma hiyo hurejesha HTTP 503 pamoja na cheti batili, na imeondolewa badala ya kubadilishwa. Kuweka ufunguo wa kutazama kwenye tovuti kunakabidhi historia yako yote ya miamala kwa anayeendesha tovuti hiyo. Hilo ndilo lililokuwa chaguo dhaifu zaidi kati ya matatu kwenye ukurasa wa zamani. Leta ufunguo kwenye pochi unayoiendesha badala yake.

## Taswira / Mfano

### Dirisha la mkaguzi

Fikiria akaunti ya faragha kama chumba cha kuhifadhia vitu vya thamani katika benki:

- **Ufunguo wa kutumia pesa** ni ufunguo wa chumba. Anayeushikilia anaweza kufungua masanduku na kutoa vilivyomo.
- **Ufunguo wa kutazama** ni dirisha la mkaguzi linaloelekea ndani ya chumba hicho. Mkaguzi anaweza kutazama kila sanduku linapoingizwa na kutolewa, kusoma lebo zake na kutunza rejesta — lakini dirisha halina mpini. Mtu anayetazama kupitia dirisha hawezi kuhamisha chochote kilicho ndani ya chumba.

### Kile ambacho dirisha haliwezi kuonyesha

Dirisha linaelekea ndani ya chumba, wala si kwenye ulimwengu ulio nje yake. Linaonyesha shughuli za faragha za akaunti inayofuatiliwa; halimgeuzi mtazamaji kuwa mwangalizi wa blockchain nzima, wala halimwezeshi kuoanisha shughuli za akaunti hiyo na historia ya mtu mwingine isiyo ya faragha. Na kwa sababu dirisha huwekwa kwenye kiwango cha akaunti, kumpa mtu tundu dogo la kutazama sanduku moja la amana (anwani moja) bado humpa mwonekano wa miamala yote inayoingia kwenye chumba kizima — ndiyo hasa sababu ya kanuni ya kutumia ufunguo mwembamba zaidi.

## Maelezo ya Kina

### Usimbuaji wa majaribio: jinsi kutazama kunavyofanya kazi

Kila muamala wa faragha [shielded transaction] husimba fiche matini wazi za madokezo [note plaintexts] zake kwa ajili ya mpokeaji aliyekusudiwa. Pochi [wallet] yenye ufunguo wa kutazama [viewing key] hufanya **usimbuaji wa majaribio [trial decryption]**: kwa kila muamala inayoipata kwenye mnyororo, hujaribu kusimbua misimbo fiche ya madokezo [note ciphertexts] kwa kutumia ufunguo huo. Matokeo yanayolingana huonyesha thamani ya dokezo, kigeuzi cha mpokeaji [recipient diversifier] na ujumbe [memo]. Jaribio lisilofanikiwa hugharimu takriban kiasi sawa na jaribio lililofanikiwa, kwa sababu hatua ghali, yaani makubaliano ya ufunguo [key agreement], hutokea kabla pochi haijaweza kujua ikiwa dokezo ni lake, kwa hiyo gharama ya kuchanganua huongezeka kwa kila ufunguo ambao pochi hufuatilia (tazama [Kutambua malipo ya faragha](Detecting_Shielded_Payments.md)). Hii ndiyo sababu ufunguo uleule wa kutazama unaoingia [incoming viewing key] huendelea kufanya kazi katika mabwawa ya Orchard na Ironwood — [ZIP 326](https://zips.z.cash/zip-0326) huwekea mpokeaji upeo wa Orchard *itifaki*, kwa hiyo misimbo fiche ya madokezo ya Ironwood huwa na umbo la Orchard na husimbuliwa kwa majaribio kwa kutumia funguo za kutazama za akaunti za Orchard chini ya kikoa cha usimbaji fiche wa madokezo cha Ironwood.

### Kamili dhidi ya inayoingia: uamuzi wa utoaji wa ufunguo

Ufunguo **kamili** wa kutazama unaweza kupata uwezo wa kutazama miamala inayotoka, unaomwezesha mkaguzi kujenga upya upande wa *mtumaji* wa uhamisho baada ya kusimbua muamala. Ufunguo **unaoingia** hukomea kimakusudi kabla ya hapo: hugundua na kusimbua madokezo yanayoingia lakini hauwezi kujenga upya uhusiano wa miamala inayotoka. Utoaji wa ufunguo kati ya uwezo huu hufanyika upande mmoja tu — ufunguo unaoingia hutolewa *kutoka* kwenye ufunguo kamili, wala si kinyume chake — na hilo ndilo linalofanya “unaoingia pekee” uwe upunguzaji wa uwezo wa kweli, badala ya ahadi tu. Alama ya `use_qsk` kutoka [ZIP 2005](https://zips.z.cash/zip-2005) hubadilisha utoaji wenyewe, kwa hiyo funguo za `use_qsk = true` ni familia tofauti ya funguo, si tofauti ndogo ya familia ya zamani.

## Athari za Kiutendaji

- **Kwa masoko ya kubadilishana sarafu na wachakataji wa malipo:** pakia ufunguo wa kutazama unaoingia wa akaunti (au UFVK kwa ufuatiliaji kamili) kwenye node ya kugundua na ulinganishe amana za wateja kiotomatiki, kama vile ambavyo ungefanya kwa anwani ya uwazi — lakini ufunguo wa kutumia pesa wa mteja hauondoki kamwe kwenye hifadhi ya nje ya mtandao.
- **Kwa wakaguzi na uthibitisho wa akiba:** ufunguo kamili wa kutazama hubadilisha “tuaminieni” kuwa “hakikisheni hili”: salio na historia kamili ya miamala ya akaunti zinazofuatiliwa, bila uwezo wowote wa kuzigusa. Changanya na [Ufichuaji wa malipo](/zcash-tech/payment-disclosures) kwa uthibitisho wa mara moja kuhusu malipo moja.
- **Kwa uchunguzi wa kina:** mpe mshirika ufunguo wa akaunti husika kwa makubaliano hayo, wala si wa pochi yako nzima. Uhusiano ukiisha, badilisha akaunti.
- **Kwa uchaguzi wa vifaa:** Zallet huhamisha UFVK na huleta funguo kamili za kutazama zilizopanuliwa za Sapling; Zkool hukubali funguo za pamoja na za zamani kama akaunti za kutazama pekee. Angalia ukurasa wa [Pochi](/using-zcash/wallets) kwa jedwali la sasa la utayari wa Ironwood kabla ya kuchagua pochi ya kutumia kwa kiwango rasmi.
- **Gharama ya kufichua ni ya kudumu:** kila mtu wa ziada mwenye ufunguo ni kama mkopo wa kudumu wa faragha ambao huwezi kuufunga. Toa funguo kulingana na uhusiano, zihusishe na akaunti moja, na uandike nani anashikilia nini.

## Makosa ya Kawaida

| Dhana ya kawaida | Hali halisi |
| --- | --- |
| “Ufunguo wa kutazama unaweza kutumia fedha ukivuja.” | Hauwezi. Funguo za kutazama hazina mamlaka ya kutumia pesa; madhara makubwa zaidi ya kuvuja ni kufichua historia. |
| “Ninaweza kubatilisha ufunguo wa kutazama baadaye.” | Huwezi. Ufunguo uliokabidhiwa hufanya kazi hadi fedha zihamishwe kwenye akaunti ambayo funguo zake mtu mwingine hana. |
| “Kuhamisha UIVK ya anwani moja huonyesha anwani hiyo pekee.” | Funguo za kutazama huhusu akaunti nzima. UIVK huonyesha shughuli zinazoingia katika kila bwawa la akaunti. |
| “`zcash-cli z_exportviewingkey` bado inafanya kazi.” | Hapana. zcashd ilisimamishwa baada ya kufikia mwisho wa muda wa usaidizi tarehe 18 Julai 2026; tumia Zallet `z_exportviewingkey` / `z_importviewingkey` badala yake. |
| “Kuweka ufunguo wa kutazama kwenye kifaa cha wavuti ni salama kwa sababu kinaruhusu kusoma pekee.” | Kusoma pekee bado kunamaanisha kwamba historia yote ya miamala ya akaunti hiyo inakabidhiwa kwa anayeendesha tovuti. Leta ufunguo kwenye pochi unayoiendesha. |
| “Zallet inaweza kuleta ufunguo wowote wa kutazama ambao Zallet inaweza kuhamisha.” | Hapana. Zallet huleta funguo kamili za kutazama zilizopanuliwa za Sapling pekee; funguo za pamoja za `uview…` lazima ziwekwe kwenye pochi zinazokubali funguo za pamoja, kama vile Zkool. |

## Kurasa Zinazohusiana

- [Ufichuaji wa Malipo](/zcash-tech/payment-disclosures) — kuthibitisha maelezo mahususi ya malipo moja bila kutoa ufikiaji endelevu wa akaunti
- [Anwani za Pamoja](/zcash-tech/unified-addresses) — tabaka la anwani linalobeba vipokezi vya funguo za kutazama
- [Ironwood](/zcash-tech/ironwood) — bwawa la faragha la NU6.3 ambalo Orchard huhamia
- [Turnstile](/zcash-tech/the-turnstile) — utaratibu wa uhamishaji wa Orchard-kwenda-Ironwood ambao watazamaji wanaweza kufuatilia
- [Uwekaji Sahihi wa Faragha Bila Mtandao](/zcash-tech/shielded-cold-signing) — jinsi hardware wallet hushiriki ufunguo wa kutazama na kuhifadhi ufunguo wa kutumia pesa
- [Pochi](/using-zcash/wallets) — orodha kamili ya pochi, usaidizi wa funguo za kutazama na utayari wa Ironwood
- [Kuhamisha Historia ya Miamala kutoka kwa Viewing Key](/guides/viewing-key-transaction-export) — kugeuza ufunguo ulioletwa kuwa faili kamili ya historia ya txid/ada/ujumbe

## Rasilimali

Tumia funguo za kutazama inapohitajika, na pendelea ufunguo mwembamba zaidi unaojibu swali linaloulizwa.

- [Ufichuaji wa malipo](/zcash-tech/payment-disclosures) - kuthibitisha maelezo mahususi ya malipo moja bila kutoa ufikiaji endelevu wa akaunti
- [ZIP 326: Matokeo ya NU6.3 kwa Pochi](https://zips.z.cash/zip-0326) — jinsi funguo za kutazama zinavyofanya kazi katika mabwawa ya Orchard na Ironwood
- [ZIP 318: Uhamishaji wa Orchard kwenda Ironwood](https://zips.z.cash/zip-0318) — jinsi pochi inavyohamisha fedha zake za Orchard, na kile ambacho ufunguo wa kutazama unaweza kutambua
- [ZIP 310](https://zips.z.cash/zip-0310) — vipimo vya ufunguo wa kutazama
- [Zallet changelog](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — ni toleo gani lililoongeza njia gani ya RPC
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — aina za akaunti na funguo zinazotumika
- [ECC, Ufafanuzi wa Funguo za Kutazama](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, Ufichuaji Teule na Funguo za Kutazama](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Zcash Viewing Key Wasilisho la Video](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
