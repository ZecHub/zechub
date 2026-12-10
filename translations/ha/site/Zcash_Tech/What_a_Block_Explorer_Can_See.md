<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Abin da mai binciken tubalin bayanai (block explorer) zai iya gani a kan Zcash

> Mai binciken tubalin bayanai yana nuna ɓangaren chain da jama'a za su iya gani. A kan Zcash, wannan ya haɗa da ayyukan da suke bayyane ga jama'a da kuma iyakokin Rukunin ZEC masu kariya ta sirri (shielded pools), ba abin da ke faruwa a cikinsu ba.

## A taƙaice

- A kan Bitcoin, mai binciken tubalin bayanai yana nuna komai: mai aikawa, mai karɓa da adadin kuɗi.
- A kan Zcash, wannan gaskiya ne kawai ga ayyukan da suke bayyane ga jama'a.
- Mai bincike zai iya ganin kuɗi suna shiga da fita daga pool mai kariya ta sirri, amma ba abin da ke faruwa a cikinsa ba.
- Mu'amalar kudi masu cikakken kariya ta sirri ba sa bayyana mai aikawa, mai karɓa ko adadin kuɗi.
- Duk wani adadin kaso na “kuɗin da aka kare ta sirri” da ake bugawa a bainar jama'a shi ne mafi ƙarancin adadi, domin ba a iya ganin ayyukan da suke da cikakken sirri daga waje.

## Nau'ikan adireshoshi

Zcash na da adireshoshin da suke bayyane ga jama'a da kuma masu kariya ta sirri, kuma yawancin wallets yanzu suna ba da adireshi guda ɗaya da ya ƙunshi duka biyun.

- **Adireshoshin da suke bayyane ga jama'a** suna farawa da `t` kuma suna aiki kamar adireshoshin Bitcoin. Ana iya ganin ma'auni da biyan kuɗi a bainar jama'a.
- **Adireshoshin gama-gari** suna farawa da `u1` ([ZIP 316](https://zips.z.cash/zip-0316)). Adireshin gama-gari guda ɗaya na iya ƙunsar masu karɓa da dama, ciki har da masu kariya ta sirri, kuma wallet yana zaɓar wanda ya fi dacewa. Wani gyaran da ake shirin yi wa ZIP 316 zai sauya alamomin farko, don haka ku duba ZIP idan kuna dogara da su.
- **Tsofaffin adireshoshin masu kariya ta sirri** suna farawa da `zs` (Sapling) ko `zc` (Sprout). Cibiyar sadarwa za ta iya tabbatar da ingancin biyan kuɗi mai kariya ta sirri ba tare da bayyana mai aikawa, mai karɓa ko adadin kuɗi ba.

## Abin da mai bincike zai iya gani, bisa nau'in mu'amalar kudi

| Mu'amalar kudi | Mai aikawa | Mai karɓa | Adadin kuɗi |
|---|---|---|---|
| Daga bayyane ga jama'a zuwa bayyane ga jama'a | Ana gani | Ana gani | Ana gani |
| Daga bayyane ga jama'a zuwa mai kariya ta sirri (sanya kariya ta sirri) | Ana gani | A ɓoye | Ana gani |
| Daga mai kariya ta sirri zuwa bayyane ga jama'a (cire kariya ta sirri) | A ɓoye | Ana gani | Ana gani |
| Daga mai kariya ta sirri zuwa mai kariya ta sirri | A ɓoye | A ɓoye | A ɓoye |
| Tsakanin rukunin kariya ta sirri guda biyu | A ɓoye | A ɓoye | Ana gani |

A kowane layi, sauran bayanai suna nan a bayyane ga jama'a: lokacin da aka haƙa mu'amalar kudin, girmanta, kudin sarrafa mu'amalar da kuma yawan abubuwan shigarwa, abubuwan fitarwa ko ayyukan kariya ta sirri da take da su.

Jimillar ZEC da ke cikin kowane pool mai kariya ta sirri ma a bayyane take ga jama'a, don haka cibiyar sadarwa za ta iya tabbatar da cewa ba a ƙirƙiri kuɗi daga babu ba.

## Rukuni da dama, iyaka guda

Zcash na da rukunin kariya ta sirri guda huɗu: Sprout, Sapling, Orchard da Ironwood. An kunna Ironwood a ranar 28 ga Yuli, 2026, kuma Orchard yana karɓar kuɗin da za a kashe kawai tun daga lokacin, don haka ana tura sabbin kuɗaɗen kariya ta sirri zuwa Ironwood. Orchard ba ya karɓar biyan kuɗi, kuma kuɗaɗen da suke cikinsa za su kasance a wurin har sai kun matsar da su; babu wa'adin ƙarshe. Duba [Ironwood](/zcash-tech/ironwood).

Matsar da kuɗi daga wani pool zuwa wani yana ƙetare tsarin daidaita kudin shiga da fita (turnstile), kuma adadin kuɗin da ya ƙetare a bayyane yake ga jama'a. Ana ɓoye mai aikawa, mai karɓa da adireshoshin karɓar kuɗi. Wannan ne ya sa mai bincike zai iya nuna kuɗi suna fita daga Orchard zuwa Ironwood yayin ƙaura. Duba [The Turnstile](/zcash-tech/the-turnstile).

## Abin da mai bincike ba zai iya gani ba

- Mai aikawa, mai karɓa da adadin kuɗi na mu'amalar kudi mai cikakken kariya ta sirri.
- Ma'aunin wani adireshin karɓar kuɗi mai kariya ta sirri guda ɗaya.
- Abin da ke faruwa da kuɗaɗen da zarar sun shiga pool.

Idan kun nemi danyen bayanai, filayen mai aikawa da mai karɓa na mu'amalar kudi mai kariya ta sirri za su dawo babu komai. Mai binciken ba ya ɓoye su da gangan: tun farko ba a taɓa saka su a kan chain cikin sigar da za a iya karantawa ba. An rufaffen bayanan, kuma wanda yake da [viewing key](/zcash-tech/viewing-keys) da ya dace ne kawai zai iya karanta su.

Akwai wani keɓantaccen yanayi da ya kamata a sani. Masu hakar ma'adinan crypto za su iya karɓar ladan tubalin bayanai a adireshin karɓar kuɗi mai kariya ta sirri, amma waɗannan abubuwan fitarwa na coinbase a bayyane suke ga jama'a ([ZIP 213](https://zips.z.cash/zip-0213)): suna amfani da maɓalli tsayayye da ke bayyana adireshin karɓar kuɗi da adadin kuɗin. Adireshin karɓar kuɗi mai kariya ta sirri ba ya sa ladan hakar kudaden dijital ya zama sirri.

## Dalilin da ya sa yake da muhimmanci

**Sirrin ku na kuɗi yana samuwa ne daga ilimin lissafi na sirri, ba daga dogaro da kamfani ba.** Mai samar da bayanai ba zai iya duba cikin mu'amalar kudi mai kariya ta sirri ba, ko da yana so.

**Ƙididdigar kaso na kuɗaɗen da aka kare ta sirri a bainar jama'a ba ta nuna cikakken adadin.** Masu bincike za su iya auna abin da ya ƙetare iyakar da jama'a za su iya gani kawai, don haka ba za su iya ƙirga ayyukan da suke da cikakken kariya ta sirri daga waje ba.

**Babban pool mai kariya ta sirri yana kare kowa.** Yayin da mutane da yawa ke amfani da adireshoshin karɓar kuɗi masu kariya ta sirri, haka taron da kowace biyan kuɗi mai zaman kanta ke ɓuya a cikinsa yake ƙara girma.

## Gwada shi a aikace

- Ku yi amfani da wallet da aka saita tun farko don amfani da adireshoshin karɓar kuɗi masu kariya ta sirri, kamar [ZODL](https://zodl.com) ko [Zingo!](https://www.zingolabs.org/). Duba [Wallets](/using-zcash/wallets) don ganin tallafin da ake da shi a yanzu.
- Idan kun karɓi ZEC a adireshin karɓar kuɗi da yake bayyane ga jama'a, ku matsar da shi zuwa adireshin karɓar kuɗi mai kariya ta sirri kafin ku kashe shi.
- Ku biya zuwa adireshoshin karɓar kuɗi masu kariya ta sirri idan za ku iya. Ana ganin kowane biyan kuɗi da yake bayyane ga jama'a gaba ɗaya, amma ba haka yake ga wanda aka kare ta sirri ba.
- Ku tuna cewa sanya kariya ta sirri da cire ta suna bayyana adadin kuɗin.

## Tambayoyin da ake yawan yi

<FaqItem q="Shin mai binciken tubalin bayanai zai iya ganin ma'aunin kuɗina?">

Sai dai ga adireshoshin karɓar kuɗi da suke bayyane ga jama'a. Ga kuɗaɗen da suke da kariya ta sirri, mai bincike yana ganin jimillar kuɗin pool, ba ma'aunin wani adireshin karɓar kuɗi ba.

</FaqItem>

<FaqItem q="Idan na sanya ZEC cikin kariya ta sirri, wani zai iya gane cewa na yi haka?">

Eh. Ana ganin ɓangaren da yake bayyane ga jama'a na mu'amalar kudi ta sanya kariya ta sirri da kuma adadin kuɗin. Ba a ganin abin da ke faruwa daga baya a cikin pool.

</FaqItem>

<FaqItem q="Wani zai iya karanta mu'amalolin kudina masu kariya ta sirri ta amfani da adireshin karɓar kuɗina?">

A'a. Adireshin karɓar kuɗi yana ba mutane damar aiko muku da kuɗi kawai. Don karanta tarihin mu'amalolinku ana buƙatar viewing key, kuma ku ne za ku zaɓi ko za ku raba shi.

</FaqItem>

<FaqItem q="Me ya sa ƙididdigar kuɗaɗen kariya ta sirri take da ƙanƙanta?">

Masu bincike za su iya ƙirga abin da ya ƙetare iyakar da jama'a za su iya gani kawai, don haka ba sa ƙirga dukkan ayyukan da suke da cikakken kariya ta sirri.

</FaqItem>

## Karin bayani

- [Zcash: shawarwari kan sirrin kudi da tsaro](https://z.cash/support/security/privacy-security-recommendations/)
- [Tsarin halittar masu kariya ta sirri (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Yadda fasahar Zcash take aiki](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## Shafuka masu alaƙa

- [Zcash muhimman bayanai](/start-here/what-is-zec-and-zcash)
- [Rukunin ZEC masu kariya ta sirri](/using-zcash/shielded-pools)
- [Viewing Keys](/zcash-tech/viewing-keys)
- [The Turnstile](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)
