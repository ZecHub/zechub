# Zero to Zero Knowledge: Itifaki ya CryptoNote

**Mfululizo:** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote ni itifaki ya pesa taslimu za kidijitali za faragha (private digital cash). Inaficha aliyetuma malipo, aliyepokea na, katika matoleo ya baadaye, kiasi kilichotumwa. Ndiyo usanifu ulio nyuma ya Monero na sarafu nyingine kadhaa za faragha, na inatumia njia tofauti ya kulinda faragha kuliko Zcash. Ukurasa huu unaeleza mawazo yake makuu na jinsi yanavyolinganishwa.

## Usuli

Waraka mweupe wa CryptoNote ulichapishwa mwaka 2013 kwa kutumia jina bandia “Nicolas van Saberhagen”. Bytecoin ilikuwa sarafu ya kwanza ya cryptocurrency kuzinduliwa kwa kutumia itifaki hii. Monero (XMR) ndiyo mradi unaojulikana zaidi uliojengwa juu yake; Aeon na mingine pia imeitumia.

## CryptoNote hutoa nini

| Kipengele | Kazi yake |
|---|---|
| Miamala isiyoweza kufuatiliwa wala kuhusishwa | Sahihi za pete huficha mtumaji; anwani fiche za matumizi ya mara moja huficha mpokeaji |
| Uthibitisho wa kazi usioegemea upande wowote | Algoriti ya uchimbaji inayohitaji kumbukumbu nyingi, iliyokusudiwa kuweka CPU na GPU katika ushindani na ASIC |
| Utoaji unaobadilika | Zawadi ya block hupungua polepole badala ya kupunguzwa kwa nusu kwa hatua |

## Kumficha mtumaji: Sahihi za pete

Sahihi ya pete huthibitisha kwamba muamala ulitiwa sahihi na mmoja wa washiriki katika kikundi cha funguo, bila kufichua ni yupi. Unapotumia fedha, matokeo yako halisi huchanganywa na matokeo kadhaa ya chambo yaliyochukuliwa kutoka kwenye blockchain. Mwangalizi anaona pete nzima, lakini hawezi kujua ni mshiriki yupi aliye halisi.

Mambo mawili ni muhimu:

- **Picha za funguo.** Kila tokeo linalotumika huzalisha picha ya kipekee ya ufunguo. Mtandao hukataa picha ya ufunguo iliyotumika tena, jambo linalozuia matumizi ya fedha mara mbili bila kumtambua mtumiaji.
- **Ukubwa wa pete.** Idadi ya chambo ni kigezo cha itifaki. Pete kubwa huongeza idadi ya watumaji wanaowezekana, lakini hufanya kila muamala kuwa mkubwa zaidi. Monero hutumia pete isiyobadilika yenye washiriki 16: tokeo halisi na chambo 15.

## Kuficha kiasi: Ring CT

Itifaki ya awali ilimficha mtumaji lakini iliacha kiasi kikiwa wazi, kwa hiyo chambo zilipaswa kuwa na kiasi sawa. Miamala ya Faragha ya Kiasi ya Pete (Ring Confidential Transactions, Ring CT) iliondoa pengo hilo:

- Kiasi hubadilishwa kuwa **commitment za Pedersen**. Commitment huficha thamani lakini inaweza kujumlishwa na kulinganishwa, hivyo mtandao unaweza kuhakiki kwamba pembejeo ni sawa na matokeo.
- **Uthibitisho wa masafa** huonyesha kwamba kila kiasi kilichofichwa ndani ya commitment kiko katika masafa halali, ili mtu yeyote asiweze kuunda thamani kwa kuweka commitment ya nambari hasi. Monero hutumia uthibitisho wa masafa wa Bulletproofs+ kwa hili.
- **Anwani fiche** humpa mpokeaji anwani mpya ya matumizi ya mara moja kwa kila malipo, ili matokeo yasiweze kuhusishwa na anwani ya umma.

## Uthibitisho wa kazi usioegemea upande wowote

Algoriti ya awali ya uchimbaji ya CryptoNote, CryptoNight, inahitaji kumbukumbu nyingi: hujaza eneo kubwa la muda la kazi kwa data ya uwongo inayozalishwa kwa nasibu, hufanya shughuli nyingi za kusoma na kuandika humo, kisha huhash matokeo. Lengo lilikuwa kupunguza faida ya vifaa maalumu vya ASIC. Kwa vitendo, ASIC za CryptoNight ziliibuka, na tangu wakati huo Monero imehamia kwenye algoriti tofauti, RandomX (2019).

## Utoaji unaobadilika

Bitcoin hupunguza zawadi ya block kwa nusu katika vipindi maalumu. Badala yake, CryptoNote hupunguza zawadi polepole, na hivyo kutoa mkondo endelevu wa utoaji badala ya hatua. Baadaye, Monero iliongeza **utoaji wa mkia**, zawadi ndogo isiyobadilika kwa kila block inayoendelea bila kikomo ili wachimbaji walipwe daima. Zcash hufuata ratiba tofauti: kiwango cha juu kisichobadilika cha ZEC milioni 21 chenye kupunguzwa kwa nusu.

## Monero inaelekea wapi: FCMP++

Sahihi za pete zina kikomo kinachojulikana: seti ya wanaoweza kufichwa ni pete pekee, na hutegemea jinsi chambo zinavyochaguliwa. Ramani ya maendeleo ya Monero inaorodhesha **FCMP++** (Full-Chain Membership Proofs, uthibitisho wa uanachama katika mnyororo mzima) kama kazi inayoendelea. Itachukua nafasi ya sahihi za pete kwa uthibitisho wa maarifa sifuri unaoonyesha kwamba tokeo lililotumika ni mojawapo ya matokeo yote kwenye mnyororo, jambo linalokaribisha zaidi usanifu wa Monero kwenye mfumo wa mabwawa ya faragha ambao Zcash tayari hutumia. Fuata ramani ya maendeleo ya [Monero](https://www.getmonero.org/resources/roadmap/) ili kuona hali yake; mitandao ya majaribio ipo, lakini si sehemu ya itifaki iliyoelezwa hapo juu hadi iwashwe kwenye mainnet.

## Ulinganisho na Zcash

| | CryptoNote (Monero) | Mabwawa ya faragha ya Zcash |
|---|---|---|
| Faragha ya mtumaji | Sahihi ya pete juu ya seti ya chambo | Uthibitisho wa maarifa sifuri; hakuna chambo |
| Ukubwa wa seti inayofichwa | Pete ya ukubwa usiobadilika (16) inayochaguliwa kwa kila muamala | Kila dokezo katika bwawa la faragha |
| Kiasi | Hufichwa kwa commitment za Pedersen na uthibitisho wa masafa | Hufichwa ndani ya dokezo la faragha |
| Msingi wa kriptografia | Sahihi za pete, commitment | zk-SNARKs (Orchard hutumia Halo 2, bila usanidi unaoaminika) |
| Faragha ni | Chaguomsingi kwa kila muamala | Hiari: miamala ya uwazi na ya faragha ipo |

Tofauti kuu ni seti inayofichwa. Katika usanifu unaotegemea pete, faragha hutegemea jinsi chambo zinavyochaguliwa na ukubwa wa pete. Katika usanifu wa maarifa sifuri, matumizi ya fedha ya faragha hayawezi kutofautishwa na matumizi ya madokezo yote katika bwawa. Mabadilishano ya faida na hasara upande mwingine ni kwamba zk-SNARKs ni mkusanyiko mpya zaidi na changamani zaidi wa kriptografia, na kwamba watumiaji wa Zcash lazima wachague kutumia anwani za faragha.

## Masomo zaidi

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge): mfululizo mzima
- [Mabwawa ya faragha](/using-zcash/shielded-pools): jinsi mabwawa ya Zcash yanavyofanya kazi
- [Monero vipimo vya kiufundi](https://docs.getmonero.org/technical-specs/): upande wa Monero wa ulinganisho huu

*Imetokana na mazungumzo ya Zero to Zero Knowledge yaliyoanzishwa na ZecHub kwenye X: https://x.com/ZecHub/status/1636473585781948416*
