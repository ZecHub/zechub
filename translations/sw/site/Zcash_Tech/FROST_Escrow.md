<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# FROST Escrow ya 2-kati-ya-3

Escrow huwawezesha watu wawili wasioweza kuaminiana kufanya biashara: pesa za mnunuzi hufungwa hadi makubaliano yakamilike, na mtu wa tatu asiyeegemea upande wowote hutatua mizozo. Kwa kutumia [FROST](FROST.md), hili hufanya kazi kwenye Zcash kama muamala wa kawaida wa faragha.

## Mipangilio

Mnunuzi, muuzaji na msuluhishi huunda kikundi cha FROST chenye kizingiti cha 2 kati ya 3. Kila mmoja ana sehemu moja ya ufunguo unaoidhinisha matumizi; hakuna anayemiliki ufunguo mzima. Anwani ya kikundi ni anwani ya kawaida ya faragha, na fedha mpya zinazotumwa humo huingia kwenye bwawa la [Ironwood](Ironwood.md), ambalo limekuwa likifanya kazi tangu NU6.3. Bwawa la Orchard halikubali tena thamani mpya ([ZIP 258](https://zips.z.cash/zip-0258)). Mnunuzi hulipa kwenye anwani hiyo kutoka kwenye pochi inayotumia Ironwood.

FROST hugawa tu ufunguo unaoidhinisha matumizi ([ZIP 312](https://zips.z.cash/zip-0312)). Sehemu nyingine za ufunguo zilizo nyuma ya anwani, `nk` na `rivk`, hazigawanywi. [ZIP 2005](https://zips.z.cash/zip-2005) hufanya kikundi kikubaliane kwa faragha kuhusu siri `sk` na kuzizalisha kutoka kwayo, jambo ambalo pia huhifadhi njia ya urejeshaji wa Ironwood dhidi ya kompyuta za quantum. Kwa hiyo, kila mshiriki, pamoja na msuluhishi, anamiliki ufunguo kamili wa kutazama wa escrow.

Tumia kikundi na anwani mpya kwa kila biashara, ili sehemu ya ufunguo na ufunguo wake wa kutazama vifichue au vihamishe biashara moja tu.

## Njia tatu za kulipa

| Hali | Wanaotia sahihi | Matokeo |
|---|---|---|
| Biashara inaenda vizuri | mnunuzi + muuzaji | muuzaji analipwa; msuluhishi hahitaji kutia sahihi |
| Mzozo, muuzaji hakutekeleza | mnunuzi + msuluhishi | mnunuzi anarudishiwa pesa |
| Mzozo, uthibitisho wa uwasilishaji umetolewa | muuzaji + msuluhishi | muuzaji analipwa |

Hakuna mtu mmoja anayeweza kuhamisha fedha peke yake, hata msuluhishi.

## Kila mhusika anaona nini

- **Mnunuzi na muuzaji:** Kwa kutumia ufunguo kamili wa kutazama wa escrow, wanaona amana, ujumbe wowote ulioambatanishwa nayo, salio na malipo yanayotoka. Pia wanaona muamala (PCZT) wanaoombwa kutia sahihi.
- **Msuluhishi:** Anaona mambo yaleyale. Ufunguo wake wa kutazama unaonyesha amana, ujumbe wowote, salio na malipo yanayotoka, hata kama hakuna mzozo. Mzozoni, pia huona ushahidi ambao wahusika wamechagua kutuma. Haoni chochote kuhusu fedha nyingine za wahusika, kwa sababu anwani ya escrow ni mpya na inatumika kwa biashara moja tu.
- **Mnyororo:** Amana moja ya faragha na malipo moja ya faragha. Sahihi ya FROST huthibitishwa kama sahihi ya kawaida ya uidhinishaji wa matumizi inayotiwa na mtu mmoja, kwa hiyo mnyororo hauonyeshi kuwa huu ulikuwa escrow au kwamba kulikuwa na mzozo. Ikiwa mnunuzi atalipa kwa fedha za Orchard, kiasi kinachovuka kwenda Ironwood huonekana kwa umma ([ZIP 318](https://zips.z.cash/zip-0318), rasimu; [ZecHub: Ironwood](Ironwood.md)).

## Msuluhishi anapotia sahihi

Hufanya hivyo baada tu ya mzozo, na kwa malipo tu ambayo ameamua. Kabla ya kutoa sehemu yake ya ufunguo, mtia sahihi makini hukagua muamala wenyewe, si heshi anayoombwa kutia sahihi pekee:

1. Hukokotoa upya sighash kutoka kwenye PCZT na kutia sahihi heshi hiyo pekee. ZIP 312 huwataka watia sahihi kukagua kuwa heshi inalingana na muamala.
2. Anwani iliyokubaliwa hupokea kiasi kilichokubaliwa hasa.
3. Ada ndiyo ada ya kawaida ya [ZIP 317](https://zips.z.cash/zip-0317) kwa muamala huu.
4. Kila dokezo lililotumika linamilikiwa na anwani ya escrow.
5. Hakuna matokeo mengine, isipokuwa chenji inayorudishwa kwenye anwani ya escrow.
6. Muamala una kimo cha mwisho wa uhalali, ili muamala uliotiwa sahihi ambao hauchimbwi kamwe ukome kuwa halali.

Hukataa kila kitu kingine. Zcash Foundation's `frost-client` humwonyesha tu mtia sahihi ujumbe uliosimbwa kwa hex ili auidhinishe ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)), kwa hiyo ukaguzi huu unahitaji kifaa kinachosoma PCZT.

Kama chaguo, msuluhishi anaweza kutia sahihi uamuzi wake (nani analipwa, kiasi gani, na kwa nini) na kuutuma kwa mnunuzi na muuzaji pekee. Ikiwa ujumbe wa malipo una heshi ya uamuzi huo, mshindi anaweza baadaye kuunganisha uamuzi na muamala. Kuchapisha uamuzi si jambo la kawaida, kwa sababu uamuzi wa umma ungeonyesha kuwa kulikuwa na mzozo.

## Mipaka ya kuzingatia

- **Ushirikiano wa siri:** Watia sahihi wowote wawili wanaweza kutuma fedha popote. Msuluhishi pamoja na mhusika mmoja wanaweza kumlaghai mhusika mwingine. Chagua msuluhishi mwenye kitu cha kupoteza, na fanya biashara ziwe ndogo vya kutosha kuendana na kiwango hicho cha uaminifu.
- **Uzalishaji wa funguo:** Tumia uzalishaji wa funguo uliosambazwa (DKG) inapowezekana. Ikiwa kuna msambazaji anayeaminika, msambazaji huyo huziona sehemu zote za funguo.
- **Upatikanaji:** Ikiwa wahusika wawili watatoweka, fedha zitakwama. Madokezo ya faragha hayana hati za programu, kwa hiyo hakuna marejesho yanayocheleweshwa kwa muda, kama vile “baada ya block N mnunuzi pekee anaweza kutumia fedha”. Kimo cha mwisho wa uhalali wa muamala ([ZIP 203](https://zips.z.cash/zip-0203)) hufanya tu muamala ambao haujachimbwa kuwa batili baada ya kimo hicho; hakirudishi fedha kamwe. Muda wa kufunga pia hausaidii: hufanya kazi tu kupitia nambari za mfuatano za pembejeo za uwazi, kwa hiyo muamala usio na pembejeo za uwazi hukamilika bila kujali muda wake wa kufunga (tazama `IsFinalTx` katika [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) na `Transaction::lock_time` katika [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Nakala rudufu:** Kila mhusika huhifadhi nakala rudufu ya sehemu yake ya ufunguo, kifurushi cha funguo za umma cha kikundi, na nyenzo za ufunguo wa kutazama: `sk` chini ya ZIP 2005, au angalau ufunguo kamili wa kutazama (`ak`, `nk`, `rivk`). Kifurushi cha funguo za umma kina ufunguo wa kikundi na sehemu za uthibitishaji za watia sahihi pekee. `nk` na `rivk` haziwezi kujengwa upya kutoka humo, na bila hizo hakuna anayeweza kupata au kutumia madokezo ya escrow. Ufunguo kamili wa kutazama unatosha kupata na kutumia madokezo leo, lakini hauhifadhi njia ya urejeshaji wa ZIP 2005 dhidi ya kompyuta za quantum, ambayo inahitaji `sk` (au `qsk`). Ufunguo wa kutazama ukitoka kwenye `zcash-sign` (kama ilivyo kwenye onyesho la predgeAI hapa chini), hauwezi kukokotolewa upya kutoka kwenye ufunguo wa kikundi, kwa hiyo uhifadhi nakala yake rudufu. Urekebishaji wa sehemu za funguo ni kipengele cha maktaba za Zcash Foundation's FROST, si cha vifaa vya mstari wa amri: `frost-core` ina itifaki ya [repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) ambamo watia sahihi wawili humsaidia wa tatu kujenga upya sehemu ya ufunguo iliyopotea, na mfumo wa RedPallas wa `reddsa` ambao vifaa hutumia hukitoa kipengele hicho ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` na `zcash-sign` havina amri ya kufanya hivyo. Kupoteza sehemu mbili za funguo kunamaanisha kupoteza fedha.

## Utekelezaji

- **[Zcash Foundation FROST vifaa](https://github.com/ZcashFoundation/frost-tools)** (MIT au Apache-2.0): vifaa vya majaribio vya mstari wa amri: `frost-client` kwa ajili ya uzalishaji wa funguo na utiaji sahihi, `frostd` kwa ajili ya kuwasilisha ujumbe kati ya washiriki, na `zcash-sign` kwa ajili ya kuongeza sahihi ya FROST kwenye Orchard au Ironwood PCZT. Utiaji sahihi wa Ironwood (v6) uliongezwa katika [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593). Kwenye mtandao ambako NU7 inatumika, kama vile testnet ya sasa, `zcash-sign` kutoka `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) haiwezi kutia sahihi: vitegemezi vyake vilivyofungwa havitambui kitambulisho cha tawi la makubaliano cha NU7 ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). Onyesho la predgeAI hapa chini hutia sahihi kwenye testnet kwa kutumia commit hiyo pamoja na [kiraka cha ndani](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) kinachoipeleka kwenye toleo la librustzcash linalotumiwa na `zcash-devtool` (`eb38d7a`). Ni `sign` pekee inayofanya kazi kwenye toleo hilo, kwa hiyo funguo zake bado hutoka kwenye `zcash-sign` ambayo haijafanyiwa marekebisho. Kumbuka: uzalishaji wa sasa wa funguo wa `zcash-sign` hauzalishi funguo za ZIP 2005 (`use_qsk`), kwa hiyo madokezo yaliyopokelewa kwa funguo hizo hupoteza njia ya urejeshaji dhidi ya kompyuta za quantum: hujenga ufunguo wa kutazama kwa kutumia kijenzi cha Orchard cha [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) (tazama [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): mtia sahihi wa mfano wa FROST wa 2-kati-ya-3 kwa Ironwood wenye funguo za ZIP 2005 na mtia sahihi mwenza anayekagua PCZT yenyewe. Unajumuisha [rasimu ya vipimo vya itifaki ya QR](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (iliyoanzishwa katika [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) na [hali za kuchezewa](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (zilizoongezwa katika [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)): muundo wa rasimu ambao watia sahihi wenza wengine wanaweza kutumia ili kujaribu kwamba wanakataa PCZT zilizochezewa. Kufikia sasa, ni hali za frost-zec pekee ndizo zimeunganishwa. Mfano: sehemu za funguo na `sk` huhifadhiwa bila usimbaji fiche, kwa hiyo tumia kiasi kidogo pekee. Taarifa kuhusu mwandishi: frost-zec imeandikwa na kudumishwa na Khadim (OpenPGP-Wallet). Predge, inayoendesha onyesho la predgeAI hapa chini, si mwandishi wake; mwandishi wake alimtaja Predge kuwa mdumishaji wa hali za kuchezewa ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), na Predge anawaandalia hali moja.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): onyesho la testnet la escrow hii ya 2-kati-ya-3 kwa kutumia msambazaji anayeaminika, lenye maamuzi ya msuluhishi yaliyotiwa sahihi na usafirishaji wa ujumbe wa majaribio. Msuluhishi katika onyesho hili anaendeshwa na Predge. Si kwa matumizi ya fedha halisi.

## Usomaji zaidi

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST na Hifadhi ya Kizingiti](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: FROST ya Sahihi Nyingi za Uidhinishaji wa Matumizi](https://zips.z.cash/zip-0312)
- [ZIP 2005: Ironwood Uwezo wa Urejeshaji wa Quantum](https://zips.z.cash/zip-2005) (sehemu ya “Matumizi na FROST”)
- Kitabu cha [Zcash Foundation FROST: Zcash maelezo ya kiufundi](https://frost.zfnd.org/zcash/technical-details.html) (uundaji wa funguo na nakala rudufu)
