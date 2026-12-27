<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Mradi wa Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal in development. Not activated, and not part of NU7 (active since Nov 6, 2026)"},{"label":"Author","text":"Sean Bowe, first published April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync that follows your activity, not the size of the chain"},{"label":"Long-term target","text":"More than 50,000 private payments per second"}]' />

## Kwa kifupi

- Pochi ya faragha (shielded wallet) ya leo hulazimika kujaribu kusimbua sehemu kubwa ya blockchain ili kupata malipo yake yenyewe. Hii ndiyo sababu kuu inayofanya usawazishaji wa pochi za faragha uwe wa polepole.
- Tachyon inachukua nafasi ya njia hiyo kwa **usawazishaji usiofichua taarifa** (oblivious synchronization): pochi hupata inachohitaji bila kuchanganua kila kitu na bila kuufahamisha seva ni sehemu zipi ilizohitaji.
- Pia huhamisha maelezo ya malipo kutoka kwenye blockchain na kuyaweka katika ombi la malipo lenyewe, jambo linalorahisisha itifaki na kuipa pochi jukumu kubwa zaidi.
- Hili ni pendekezo, si kipengele kilichozinduliwa, na linahitaji juhudi za uhandisi zenye ukubwa unaolingana na uboreshaji wa Sapling.

## Tatizo ambalo Tachyon hutatua

Zcash huficha ni nani anayelengwa na malipo. Hilo ndilo lengo hasa, lakini pia huleta tatizo gumu: ikiwa hakuna anayeweza kujua malipo ni ya nani, pochi yako yenyewe hupataje malipo yako?

Katika Bitcoin, hili ni rahisi. Anwani ziko wazi, kwa hiyo pochi inaweza kuuliza seva “ni nini kilichotumwa kwa anwani hii?” na kupata jibu. Pochi ya Zcash haiwezi kuuliza swali hilo, kwa sababu kufanya hivyo kungefichua hasa kile ambacho bwawa la faragha limeundwa kuficha.

Kwa hiyo Zcash hufanya jambo tofauti. Mtumaji husimba kwa njia fiche maelezo ya malipo na kuyaweka ndani ya muamala wenyewe. Kisha pochi yako hupitia miamala iliyo kwenye mnyororo na kujaribu kusimbua kila mmoja. Takribani kila jaribio hushindwa, na zile chache zinazofanikiwa huwa ni malipo yako. Hili huitwa **kusimbua kwa majaribio** (trial decryption). Ni la faragha na sahihi, lakini ni la polepole.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

Tatizo ni kile ambacho kazi hiyo hutegemea. Jitihada ambazo pochi yako hutumia hutegemea ukubwa wa mnyororo, si idadi ya malipo uliyopokea. Mtu ambaye hajawahi kupokea malipo hufanya kazi karibu sawa na mtu anayepokea malipo kila siku. Kadiri Zcash inavyokua, hali huwa mbaya zaidi kwa kila mtu. Kwa maneno ya pendekezo hilo, “haiwezi kupanua uwezo.”

## Tachyon hubadilisha nini

Tachyon hushughulikia tatizo kwenye chanzo chake: huacha kutumia blockchain kama njia ya kuwasilisha siri za malipo.

Badala yake, maelezo unayohitaji husafirishwa pamoja na ombi la malipo lenyewe, nje ya njia ya kawaida. Ombi la malipo, URI au msimbo wa QR hubeba taarifa ambazo hapo awali zilisimbwa kwa njia fiche ndani ya muamala. Sean Bowe inaeleza hili kama kukumbatia **malipo nje ya njia ya kawaida** (out-of-band payments) kwa mara ya kwanza katika itifaki ya faragha ya Zcash. Mnyororo usipobeba tena taarifa hizo, pochi yako haina sababu ya kuutafuta, na tatizo la kusimbua kwa majaribio hutoweka.

Pochi yako bado inahitaji kujua hali ya sasa ya mnyororo ili iweze kutumia fedha. Hii ndiyo sehemu ya pili ya usanifu, **usawazishaji usiofichua taarifa**: njia ya pochi kupata vitu mahususi inavyohitaji bila kuifichulia seva ni vitu gani ilivyouliza.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## Maana yake kwa mtu anayetumia pochi

- **Usawazishaji hauzidi kuwa mrefu kadiri mnyororo unavyokua.** Muda ambao pochi yako hutumia kupata taarifa za sasa ungefuata shughuli zako mwenyewe badala ya ukubwa wa Zcash.
- **Malipo hufanana zaidi na kumpa mtu bili.** Ombi la malipo hubeba kile ambacho mpokeaji anahitaji, kwa hiyo mawasiliano kati ya mtumaji na mpokeaji huwa muhimu zaidi kuliko ilivyo sasa.
- **Pochi zitakuwa na jukumu kubwa zaidi.** Kwa kuwa mnyororo hautakuwa tena na nakala iliyosimbwa kwa njia fiche ya maelezo ya malipo yako, kupoteza data ya pochi yako kutakuwa na athari kubwa zaidi. Hifadhi rudufu na urejeshaji vitakuwa jukumu ambalo programu ya pochi inapaswa kutekeleza kwa usahihi, badala ya kuwa kipengele cha itifaki.
- **Baadhi ya vipengele vinavyozoeleka vitahamishwa.** Tachyon huondoa utofautishaji wa funguo, funguo za kutazama na anwani za malipo kwenye itifaki kuu na kuviacha kwenye tabaka la pochi. Hii ni mojawapo ya sehemu muhimu zaidi za pendekezo hilo, na bado inafanyiwa kazi.

## Yaliyotokea tangu pendekezo litolewe

| Tarehe | Tukio |
|---|---|
| Aprili 2, 2025 | Sean Bowe huchapisha pendekezo, [Tachyon: Kupanua uwezo wa Zcash kwa Usawazishaji Usiofichua Taarifa](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Mei 15, 2025 | Makala ya ufuatiliaji, [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/), huchambua athari zake kwa makubaliano na itifaki |
| Julai 2026 | [Zakura](/zcash-tech/zakura-node), full node iliyoundwa kwa pamoja na timu ya Tachyon na Valar Group, hutolewa |
| Septemba 17, 2026 | Wigo uliokubaliwa wa NU7 haujumuishi Tachyon ([ZIP 259](https://zips.z.cash/zip-0259)) |
| Septemba 28, 2026 | Udon, kipengele kilichotengenezwa awali kwa ajili ya Tachyon, hutolewa ndani ya Zakura Common, maktaba ya pamoja ya kriptografia ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| Novemba 6, 2026 | NU7 huanza kutumika kwenye block ya 3,543,405 ikiwa na muda lengwa wa block wa sekunde 25, bila muundo mpya wa muamala ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

Ripoti ya CoinDesk kuhusu kutolewa kwa Udon inaeleza mipaka yake kwa umakini: inasema Udon haionyeshi kasi ya Tachyon, na kwamba uboreshaji huo bado unahitaji maendeleo zaidi na ukaguzi wa usalama kabla ya kuzingatiwa kwa ajili ya kuanzishwa. Ripoti hiyo hiyo inaeleza lengo la muda mrefu lililowekwa na Sean Bowe na Dev Ojha kuwa zaidi ya malipo 50,000 ya faragha kwa sekunde.

Kulingana na muhtasari wa BigGo Finance kuhusu maelezo yaliyotolewa na Bowe na Ojha, chanzo cha pili, mpango huo una sehemu tatu: mathibitisho rejezi ili node ithibitishe thibitisho moja kwa kila block badala ya thibitisho moja kwa kila muamala wa faragha, kubana seti ya nullifier, na urejeshaji wa taarifa za faragha ili pochi zipate malipo yake bila kufichua ni yapi. Ichukulie hii kama maelezo ya dhamira, si vipimo rasmi.

## Uchunguzi wa kina kwa wasomaji wa kiufundi

Tachyon inaelezwa kuwa mabadiliko yanayooana na toleo la awali kwa itifaki ya Orchard. Inaweza kutekelezwa kama uboreshaji wa bwawa lililopo la Orchard au kama bwawa tofauti la faragha linalofikiwa kupitia [turnstile](/zcash-tech/the-turnstile), utaratibu uleule ambao Zcash ilitumia kwa Ironwood. Chaguo hilo huathiri utekelezaji, si usanifu.

Huhifadhi vipengele kadhaa kutoka Orchard: uwekaji upya nasibu wa funguo za RedPallas, commitments za thamani zenye sifa ya homomofiki na sahihi za uthibitishaji, pamoja na muundo wa funguo uliogawanywa unaoruhusu kifaa kukasimu uthibitishaji bila kukabidhi mamlaka ya kutumia fedha.

Kazi ya kupanua uwezo hutegemea **data inayoambatana na thibitisho** (proof-carrying data), mbinu ambapo data husafirishwa pamoja na thibitisho la usahihi wake, ili ikiunganishwa na data nyingine inayoambatana na thibitisho, itoe kitu kinachorithi na kupanua mathibitisho hayo. Hili huwezesha kazi nyingi zilizothibitishwa kubanwa na kuwa kitu kidogo ambacho ni rahisi na cha haraka kukagua. Halo, iliyogunduliwa na timu iliyo nyuma ya Zcash, ndiyo iliyowezesha data inayoambatana na thibitisho kuwa ya vitendo vya kutosha kujengea mifumo.

Sehemu ya tatu ni **jumla za miamala ya faragha** (shielded transaction aggregates), zinazobadilisha jinsi mabadiliko ya hali ya faragha yanavyowasilishwa na kuathiri pia jinsi uwekaji sahihi unavyofanya kazi.

## Hali ya sasa ya kazi

Tachyon ni **pendekezo, si kipengele kilichozinduliwa**. Lilitajwa kama pendekezo la kuzingatiwa kwa ajili ya NU7, lakini NU7 sasa imeanza kutumika na inajumuisha mambo tofauti: muda lengwa wa block wa sekunde 25, mgawanyo mpya wa ada za miamala, na kukomeshwa kwa miamala ya toleo la 4. Hakuna tarehe ya kuanzishwa iliyowekwa kwa ajili ya Tachyon, na mwandishi wa pendekezo analieleza kama mpango unaoweza kutekelezwa unaohitaji juhudi za uhandisi zinazolingana na Sapling, huku maswali magumu zaidi yakiachwa kwa makusudi yaje kujibiwa baadaye.

Kazi inayohusiana tayari inaonekana. [Zakura](/zcash-tech/zakura-node) inaonyesha mapema baadhi ya mabadiliko ya kiwango cha mtandao, na utafiti wa [urejeshaji wa taarifa za faragha](/zcash-tech/private-information-retrieval) unalenga tatizo hilohilo la kuchanganua, lakini kwa mtazamo tofauti.

## Dhana potofu za kawaida

- **Tachyon bado haijaanza kutumika.** Hakuna pochi inayotumia mfumo huu leo, na hakuna uboreshaji ulioianzisha.
- **Tachyon haipo kwenye NU7.** NU7 ilianza kutumika Novemba 6, 2026 bila kujumuisha mfumo huo. Inahusu block fupi zaidi, urejeshaji wa ada na kukomeshwa kwa miamala ya toleo la 4.
- **Tachyon si sawa na Ironwood.** Ironwood ilianza kutumika Julai 2026 na kushughulikia bwawa la Orchard na turnstile. Tachyon ni pendekezo tofauti la baadaye kuhusu kupanua uwezo.
- **Tachyon haipunguzi faragha.** Lengo ni kudumisha hali ya leja ambapo miamala haiwezi kutofautishwa huku gharama ya kupanua uwezo ikiondolewa, si kubadilisha faragha kwa kasi.
- **Uthibitishaji wa zk-SNARK haukuwa kamwe kikwazo.** Pendekezo linaeleza wazi kuwa sehemu ya polepole ni jinsi pochi zinavyogundua na kuratibu hali, si gharama ya kukagua mathibitisho.
- **Udon si Tachyon.** Ni kipengele kimoja kilichoundwa kwa ajili ya Tachyon na kutolewa mapema ndani ya programu ya pamoja. Hakiwashi chochote kwenye mtandao.

## Kamusi ya istilahi

| Istilahi | Maana |
|---|---|
| Kusimbua kwa majaribio | Kujaribu kusimbua miamala moja baada ya mwingine ili kupata ile iliyotumwa kwako |
| Usambazaji wa siri ndani ya muamala | Kuweka siri ya malipo ndani ya muamala kwenye blockchain, kama Zcash inavyofanya leo |
| Malipo nje ya njia ya kawaida | Kusambaza maelezo ya malipo moja kwa moja kati ya mtumaji na mpokeaji badala ya kuyasambaza kupitia mnyororo |
| Usawazishaji usiofichua taarifa | Kupata data ya mnyororo ambayo pochi inahitaji bila kufichua ni data gani iliyoombwa |
| Data inayoambatana na thibitisho (PCD) | Data inayosafirishwa pamoja na thibitisho la usahihi wake, ili mathibitisho yaweze kuunganishwa na kubanwa |
| Jumla ya miamala ya faragha | Njia ya Tachyon ya kukusanya pamoja mabadiliko ya hali ya faragha, na kubadilisha jinsi yanavyowasilishwa na kutiwa sahihi |
| Kutoweza kutofautisha kwa Ledger | Sifa inayomaanisha kuwa miamala ya faragha haiwezi kutofautishwa baina yake |

## Maswali yanayoulizwa mara kwa mara

<FaqItem q="Je, hili litafanya usawazishaji wa pochi yangu uwe wa haraka zaidi?">
Hilo ndilo lengo. Muda wa usawazishaji ungefuata shughuli zako mwenyewe badala ya ukubwa wa mnyororo. Hakuna kilichozinduliwa, kwa hiyo bado hakuna kipimo kinachoweza kutajwa.
</FaqItem>

<FaqItem q="Je, ninahitaji kufanya jambo lolote sasa?">
Hapana. Tachyon ni pendekezo. Likikubaliwa, litatekelezwa kupitia uboreshaji wa mtandao kwa taarifa ya kawaida.
</FaqItem>

<FaqItem q="Je, kuondoa funguo za kutazama kunamaanisha kupoteza uwezo wa kushiriki ufikiaji wa kusoma pekee?">
Pendekezo linahamisha uwezo huo kutoka kwenye itifaki kuu na kuupeleka kwenye tabaka la pochi. Jinsi utakavyofanya kazi kwa vitendo ni mojawapo ya maswali ambayo bado hayajajibiwa.
</FaqItem>

<FaqItem q="Je, fedha zangu ziko hatarini ikiwa Tachyon itazinduliwa?">
Utekelezaji utatumia ama uboreshaji wa Orchard au turnstile; vyote vimeundwa ili thamani ihamishwe kwa kufuata kanuni za uhasibu zilizo wazi. Ukurasa wa [Ironwood](/zcash-tech/ironwood) unaeleza jinsi turnstile inavyotumika.
</FaqItem>

## Kurasa zinazohusiana

- [Urejeshaji wa Taarifa za Faragha](/zcash-tech/private-information-retrieval) - mbinu nyingine ya kushughulikia tatizo hilohilo la kuchanganua kwa pochi
- [Zakura Node](/zcash-tech/zakura-node) - node iliyoundwa kwa pamoja na timu ya Tachyon na Valar Group
- [Ironwood](/zcash-tech/ironwood) - uboreshaji ulioanza kutumika Julai 2026, ambao mara nyingi huchanganywa na Tachyon
- [Turnstile](/zcash-tech/the-turnstile) - utaratibu ambao Tachyon unaweza kutumia ikiwa utatekelezwa kama bwawa lake lenyewe
- [Usalama Baada ya Kompyuta za Kiasi](/zcash-tech/post-quantum-security) - kazi ya itifaki ya muda mrefu zaidi
- [Jinsi Zcash Ilivyopangwa](/start-here/how-zcash-is-organized) - nani anayefanya kazi hii na jinsi mfumo ikolojia ulivyounganishwa

## Vyanzo

- [Tachyon: Kupanua uwezo wa Zcash kwa Usawazishaji Usiofichua Taarifa](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, Aprili 2, 2025, pendekezo la awali
- [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, Mei 15, 2025, athari kwa makubaliano na itifaki
- [Blogu ya Sean Bowe](https://seanbowe.com/blog/) - mahali ambapo mfululizo wa Tachyon huchapishwa
- [tachyon.z.cash](https://tachyon.z.cash/) - tovuti ya mradi
- [CoinDesk, Septemba 29, 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon yatolewa ndani ya Zakura Common
- [CoinDesk, Novemba 6, 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 yaanza kutumika
