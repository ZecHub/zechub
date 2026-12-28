---
published: 2026-04-14
---

<a href="https://github.com/zechub/zechub/edit/main/site/Research/Dash_Zcash_Orchard_Integration.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Dash Haɗin Zcash da Orchard



## Gabatarwa

A watan Fabrairu na 2026, cibiyar sadarwar Dash ta sanar da haɗa pool mai kariya ta sirri na Orchard na Zcash da chain na Dash Evolution. Wannan ya zama ɗaya daga cikin manyan haɗin gwiwar sirrin kudi tsakanin blockchain daban-daban a duniyar kuɗin dijital, yayin da Dash ya amince da ingantaccen tsarin ɓoye bayanan zero-knowledge na Zcash don haɓaka tsarin sirrin kudi na tushen CoinJoin da yake da shi. Wannan haɗin ya tabbatar da matsayin Zcash a matsayin jagora a fasahar sirrin kudi, kuma ya buɗe sabon babi na haɗin gwiwa kan sirrin kudi tsakanin blockchain daban-daban.

Wannan makala ta bayyana menene tsarin Orchard, yadda Dash ke aiwatar da shi, dalilin da ya sa yake da muhimmanci ga tsarin ayyukan kuɗin dijital guda biyu, da kuma abin da yake nuni da shi ga yanayin kuɗaɗen dijital masu kare sirri gabaɗaya.


## Menene Tsarin Zcash Orchard?

Orchard shi ne pool mafi ci gaba mai kariya ta sirri na Zcash, wanda aka fara amfani da shi tare da Sabunta Dokokin Zcash na 5 (NU5) a tsakiyar 2022. Yana wakiltar ƙarshen shekaru da dama na binciken ɓoye bayanai a Electric Coin Company (ECC) da kuma al'ummar Zcash.

### Babbar Fasaha: Halo 2

An gina Orchard ne bisa tsarin tabbatarwa na **Halo 2**, wani aiwatarwa mai sauri na zk-SNARK da aka rubuta da Rust. Halo 2 ya kawo manyan ci gaba guda biyu:

- **Babu Taron Kafa Amintattun Ma'aunai**: Pool na Zcash na da suka gabata masu kariya ta sirri (Sprout da Sapling) sun dogara da bukukuwan lissafin ɓangarori da dama don samar da ma'aunan ɓoye bayanai. Idan ba a lalata bazuwar sirri (…sharar guba…) daga waɗannan bukukuwa yadda ya kamata ba, a ka'ida ana iya amfani da ita wajen ƙirƙirar kaddarorin dijital na bogi masu kariya ta sirri. Halo 2 ya kawar da wannan buƙata gaba ɗaya ta hanyar wata dabara da ake kira **nested amortization**, wadda ke haɗa lokuta da dama na matsaloli masu wahala cikin juna a zagayen elliptic curves, ta yadda hujjojin lissafi za su iya yin tunani a kan kansu.

- **Haɗa Hujjoji Ta Hanyar Maimaitawa**: Hujja guda ɗaya na iya tabbatar da ingancin kusan adadin hujjoji marar iyaka, ta matse babban adadin lissafi cikin ƙaramin tsari da za a iya tantancewa. Wannan yana da muhimmanci ga ƙara ƙarfin sarrafa mu'amaloli da sabuntawa na gaba.

### Yadda Sirrin Kudi na Orchard Ke Aiki

A mu'amalar kudi ta blockchain ta gargajiya, ana iya ganin mai aikawa, mai karɓa da adadin kuɗi a kan blockchain. A mu'amalar kudi mai kariya ta sirri ta Orchard, hujjojin zero-knowledge suna tabbatarwa ta lissafi cewa:

- Mu'amalar kudi tana da inganci (abubuwan da aka shigar sun yi daidai da waɗanda aka fitar, kuma ba a ƙirƙiri kaddarorin dijital daga babu)
- Mai aikawa yana da isassun kuɗi
- Ba a yi kashe kuɗi sau biyu ba

Ana tantance duk wannan **ba tare da bayyana** wanda ya aika kuɗin, wanda ya karɓe su, ko adadin da aka tura ba. Kamar yadda Babban Jami'in Fasaha na Dash, Samuel Westrich, ya bayyana, maimakon ɓoye hanyoyin mu'amaloli ta hanyar haɗawa, hujjojin zero-knowledge suna tabbatar da cewa …babu wata hanya tun daga farko.

### Ayyuka Sun Maye Gurbin Abubuwan Shigarwa da Fitarwa

Orchard ya gabatar da manufar **Ayyuka** domin maye gurbin tsarin shigarwa/fitarwa na gargajiya. Kowane Aiki yana haɗa kashe kuɗi da fitarwa wuri guda, wanda ke rage bayanan mu'amala da ake fallasa. Wannan yana sa ya yi wa masu sa ido wuya su yi nazarin zirga-zirga ko kai hare-haren hasashe kan mu'amaloli masu kariya ta sirri.


## Menene Chain na Dash Evolution?

Don fahimtar haɗin, yana da muhimmanci a fahimci tsarin gine-ginen Dash.

### Tsarin Gine-ginen Chain Biyu

Dash yana gudanar da tsarin chain biyu:

- **Dash Core (Layer 1)**: Asalin blockchain na proof-of-work, wanda masu hakar ma'adinan crypto da masternodes ke tsarewa. A nan ne kaddarar dijital ta DASH take, kuma a nan ne haɗa kuɗi don kare sirrin kudi na CoinJoin ke gudana.

- **Dash Evolution (Platform Layer)**: Chain na biyu da aka gina tare da Core, wanda ke tallafa wa kwangilolin dijital masu sarrafa kansu, manhajojin da aka rarraba ikon sarrafa su, da sarrafa shaida. Evolution yana amfani da wata hanyar yarjejeniyar nodes da aka gyara ta Tendermint mai suna **Tenderdash**, kuma Evolution Masternodes ne ke tabbatar da shi, waɗanda ke tsare chain ɗin biyu a lokaci guda.

Haɗin Orchard yana gudana ne a chain na Evolution. Wannan zaɓin ƙira yana ba Dash damar ƙara ingantaccen sirrin kudi na ɓoye bayanai ba tare da sauya ingantaccen chain na Core ba.


## Yadda Haɗin Ke Aiki

### Tsarin Fasaha

Dash ya ƙirƙiri cokali daga crate na Orchard Rust mai buɗaɗɗen lambar tushe na Zcash, sannan ya daidaita shi don chain na Evolution. Haɗin yana bin tsarin **pool na kuɗin ajiya mai kariya**:

1. **Kullewa**: Masu amfani suna kulle kadarorin DASH a kan Dash Core
2. **Samarwa**: Ana samar da kaddarorin dijital na …Credits… masu daidaito a chain na Evolution
3. **Tura**: Ana iya tura Credits ba tare da bayyana sunayen masu aikawa da masu karɓa ba, ta amfani da hujjojin zero-knowledge na Orchard, inda mai aikawa, mai karɓa da adadin kuɗi duk suke samun cikakkiyar kariya ta sirri
4. **Ƙonawa**: Ana ƙona kaddarorin dijital a Evolution domin a karɓi kadarorin asali na DASH a Core

Wannan tsarin yana kama da hanyar musayar kadara ta hanyoyi biyu tsakanin chain ɗin Core da Evolution, amma yana ba da cikakken sirrin kudi na zero-knowledge ga mu'amaloli a ɓangaren Evolution.

### Aiwatarwa A Matakai

An tsara haɗin a matakai biyu:

**Mataki na 1 (Maris 2026, ana jiran tantancewar tsaron yanar gizo):**
- Tura pool na Orchard masu kariya ta sirri a chain na Evolution
- Tallafa wa ainihin tura Credits na Dash masu kariya ta sirri tsakanin ɓangarori
- Kammala tantancewar tsaro mai zaman kanta kafin fara amfani da mainnet

**Mataki na 2 (Sabuntawa na gaba):**
- Faɗaɗa fasalolin sirrin kudi na Orchard zuwa **kadarorin zahiri da aka mayar da su kaddarar dijital (RWAs)** da aka fitar a Evolution
- Ba da damar aiwatar da ayyuka masu kare sirrin kudi ga DeFi da hulɗa da kwangilolin dijital masu sarrafa kansu a dandamalin
- Samar da kariyar zero-knowledge ga kowane irin kaddarar dijital, ba kuɗin asali kaɗai ba

### Daidaita Bayanan Wayar Hannu

A tarihi, jinkirin daidaita bayanai a wayoyin hannu ya kasance babban ƙalubalen sauƙin amfani ga tsarin sirrin kudi na zero-knowledge. Ƙungiyar Dash ta nuna cewa tsarin gine-ginen Evolution na iya ba da damar **daidaita bayanan sirri cikin sauri a wayoyin hannu**, wanda zai zama gagarumin ci gaba ga masu amfani a kullum. A halin yanzu ana tantance wannan aiki.


## Dalilin Muhimmancinsa: CoinJoin da Orchard

### Sirrin Kudi na Dash da Ya Kasance: CoinJoin

A al'adance Dash yana ba da sirrin kudi ta hanyar **CoinJoin**, wata hanyar haɗa mu'amaloli da ba ta buƙatar mai kula da kadarori. CoinJoin yana aiki ta hanyar haɗa abubuwan shigarwa da fitarwa na mu'amalolin kuɗi na masu amfani da dama zuwa mu'amalar kudi guda ɗaya, yana sa masu sa ido su kasa (amma ba gaba ɗaya ba) gano waɗanne abubuwan shigarwa suka dace da waɗanne fitarwa.

CoinJoin yana da iyakoki:

- **Mai amfani ne ke zaɓa**: Dole ne masu amfani su kunna haɗawa da hannu a cikin wallet na Dash Core
- **Ɓoyewa ne, ba rufaffen bayanai ba**: Har yanzu hanyoyin mu'amaloli suna nan a kan blockchain; bin su ne kawai ya fi wuya
- **Ana iya yin nazari**: Kamfanonin nazarin chain sun nuna cewa idan aka samu isassun kayan aiki da bayanai, za a iya gano wasu mu'amaloli na CoinJoin
- **Ƙaramin rukunin masu ɓoyewa**: Sirrin kudi da ake samu ya danganta da yawan sauran masu amfani da ke haɗa mu'amaloli a lokaci guda

### Babban Ci Gaban Inganci na Orchard

Orchard yana wakiltar wata hanya dabam ƙwarai ta kare sirrin kudi:

- **Tabbacin ɓoye bayanai**: Lissafi ne ke tabbatar da sirrin kudi, ba halayen taron jama'a ba
- **Babu wata hanya**: Babu hanyoyin mu'amaloli da za a bincika, domin ba a taɓa rubuta mai aikawa, mai karɓa da adadin kuɗi a fili a kan chain ba
- **Babban rukunin kariya**: Duk mu'amalolin Orchard suna amfani da pool guda mai kariya ta sirri, wanda ke ƙara yawan masu amfani da ke cikin rukunin
- **Babu taron kafa amintattun ma'aunai**: Tsarin tabbatarwa na Halo 2 yana kawar da duk wata ragowar zato na amincewa

Haɗin ba ya maye gurbin CoinJoin a kan Dash Core. A maimakon haka, Orchard yana samar da **ƙarin matakin ɓoye bayanai** a chain na Evolution, yana ba masu amfani da Dash zaɓi tsakanin sauƙin haɗa mu'amaloli na CoinJoin da sirrin kudi na lissafi da hujjojin zero-knowledge ke bayarwa.


## Ma'anar Wannan Ga Zcash

Haɗin Dash yana da gagarumin tasiri ga tsarin ayyukan Zcash.

### Tabbatar da Fasahar Zcash

Idan wani babban aikin kuɗin dijital ya amince da tsarin ɓoye bayanai na Zcash, hakan yana zama tabbaci daga waje na girman balagar fasahar, tsaronta da ingancin ƙirarta. Samuel Westrich, Babban Jami'in Fasaha na Dash Core Group, ya ce:

> …Na daɗe ina sha'awar fasahar hujjojin ZK da amfaninta a blockchain tun daga takardun farko a 2014. Tsawon shekaru, muna sa ido kan Zcash. Da sabon sakin crate na Orchard, mun ga ya dace mu bincika ƙara wannan fasaha a sabon chain ɗinmu na Evolution.…

Ya ƙara da cewa …Orchard buɗaɗɗen lamba ne kuma ya balaga; haɗa shi ya fi sauƙi fiye da yadda muka zata.…

### Faɗaɗa Tsarin Ayyuka

Ana fitar da crate na Orchard ƙarƙashin lasisin buɗaɗɗen lamba na MIT da Apache 2.0. Kowane haɗin da wani aiki ya yi yana faɗaɗa yawan masu amfani da tubalan ɓoye bayanai na Zcash, yana ƙara yawan masu habbaka manhaja da suka saba da lambar, kuma yana iya haifar da gyare-gyare ga asalin lambar da za su amfani Zcash kansa.

### Amincewa Tsakanin Blockchain Daban-daban

Shigar Dash cikin jerin ayyukan da ke amfani da Halo 2 da Orchard ya sanya Zcash tare da ayyuka kamar Filecoin, Ethereum da mafita zkRollup da dama da suka amince da fasahar Halo 2 ko suka bincika ta. Wannan tsarin ayyuka mai girma yana ƙarfafa tasirin hanyar sadarwa ga binciken sirrin kudi na Zcash.

### Zcash A Matsayin Ma'aunin Sirrin Kudi

Haɗin ya sanya fasahar Zcash a matsayin **ma'aunin masana'antu da ke tasowa don sirrin kudi a blockchain**, kamar yadda TLS ya zama ma'aunin ɓoye bayanai a yanar gizo. Idan ayyuka masu fafatawa suka zaɓi amfani da kayan aikin Zcash maimakon gina nasu, hakan yana nuna inganci da amincin ilimin da ke ƙarƙashinsu.


## Tasiri Mai Faɗi Ga Kuɗin Dijital Masu Kare Sirri

### Labarin Sirrin Kudi

Haɗin ya zo ne a lokacin da sha'awar fasahar sirrin kudi ke ƙaruwa a masana'antar kuɗin dijital. Ƙimar kuɗaɗen dijital masu kare sirri ta ƙaru da fiye da 80% a farkon 2026, sakamakon ƙarin fahimtar sa ido kan kuɗi da kuma muhimmancin sirrin mu'amaloli.

### Yanayin Dokoki

Haɗin ya kuma zo ne a lokacin matsin lamba daga dokoki kan kaddarorin dijital masu kare sirri. A watan Janairu na 2026, Hukumar Kula da Ayyukan Kuɗi ta Dubai (DFSA) ta hana dandalan cinikin crypto masu lasisi sayar da kaddarorin dijital masu kare sirri, ciki har da ZEC da XMR, ga sababbin masu amfani. Ko da yake haramcin bai hana 'yan ƙasa riƙe waɗannan kaddarorin dijital ba, yana nuna sabanin da ke tsakanin sirrin masu amfani da bin dokoki.

Haɗin sirrin kudi tsakanin blockchain daban-daban kamar Dash-Orchard na iya shafar yadda hukumomin kula da dokoki ke kallon fasahar sirrin kudi. Kasancewar kowane blockchain na iya amfani da fasalolin sirri a matsayin abubuwa masu zaman kansu yana nuna cewa hana takamaiman kaddarorin dijital na iya yin tasiri ƙasa da yin aiki tare da fasahar da ke ƙasa.

### Haɗin Gwiwa Na Gaba

Haɗin Dash ya kafa misali ga sauran ayyukan blockchain. Idan aka iya tura Orchard cikin nasara a chain mai tsarin yarjejeniyar nodes da tsarin gine-gine dabam, hakan yana nuna cewa fasahar sirrin kudi ta Zcash tana iya aiki a wurare daban-daban. Wannan na iya ƙarfafa ƙarin amfani da fasahar a faɗin tsarin ayyuka, ciki har da:

- Hanyoyin Layer-2 da ke neman fasalolin sirrin kudi
- Tsarin DeFi da ke son kare bayanan mu'amalolin kuɗi na masu amfani
- Dandalan kadarorin zahiri da ke buƙatar tura kuɗi a ɓoye
- Blockchain na kamfanoni da ke buƙatar sirrin kudi mai bin dokoki


## Kammalawa

Haɗa tsarin Orchard na Zcash da chain na Evolution na Dash ya zama babban ci gaba a haɗin gwiwar sirrin kudi tsakanin blockchain daban-daban. Ga Dash, hakan na nufin samun babban ci gaba daga tsarin ɓoyewa na CoinJoin zuwa tabbacin sirrin kudi na ɓoye bayanai na Orchard. Ga Zcash, hakan ya tabbatar da cewa shekaru na bincike kan Halo 2 da pool mai kariya ta sirri na Orchard sun samar da fasahar da ta isa ƙarfi da balaga domin manyan ayyuka su amince da ita.

Mafi muhimmanci, wannan haɗin yana nuna cewa sirrin kudi a kuɗin dijital ba gasa ce da wani zai ci ko wani ya sha kaye ba. Fasahar sirrin kudi mai buɗaɗɗen lamba tana amfana daga yaɗuwar amfani, nazari mai faɗi da haɓakawa tare. Yayin da Orchard na Zcash ke yaɗuwa a tsarin ayyukan blockchain, dukkan fannin yana matsowa kusa da makomar da sirrin kuɗi zai zama abin da ake samu kai tsaye, ba wani abu na musamman ba.


## Karin Karatu

- [Halo Takardun Bayani na 2](https://zcash.github.io/halo2/)
- [Zcash Crate na Orchard (GitHub)](https://github.com/zcash/orchard)
- [Halo Ma'ajiyar GitHub 2](https://github.com/zcash/halo2)
- [Dash Evolution Takardun Bayani na Dandali](https://docs.dash.org/en/stable/)
- [Cointelegraph: Dash Ya Haɗa Pool na Sirrin Kudi na Zcash](https://cointelegraph.com/news/dash-integrates-z-cash-orchard-privacy)
- [HackerNoon: Dash Ya Kawo Sirrin Kudi na Zcash Orchard Zuwa Chain na Evolution](https://hackernoon.com/dash-brings-zcash-orchard-privacy-to-evolution-chain-for-shielded-transactions)
