<a href="https://github.com/zechub/zechub/edit/main/site/guides/Nym_Mixnet_Wallet_Setup.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Karkatar da Zirga-zirgar Wallet na Zcash Ta Hanyar Mixnet na Nym

> An tabbatar da ƙarshe: 29 ga Satumba, 2026

Zcash Mu'amalolin kudi masu kariya ta sirri suna kare bayanan mu'amalar kudi a kan blockchain, amma wallet har yanzu suna sadarwa ta intanet. Masu sa ido kan hanyar sadarwa na iya gano bayanan metadata kamar adireshin IP ɗinku, lokacin da wallet ɗinku ya haɗu, da kuma kayan aikin sadarwar da yake tuntuɓa.

Nym Yana ƙara wani matakin kare sirrin hanyar sadarwa. Tun daga Satumba 2026, hanya mafi dacewa ta danganta da wallet ɗin:

1. **Ku fifita haɗin Nym na asali na wallet idan akwai.**
2. In ba haka ba, ku yi amfani da **yanayin Mixnet na NymVPN a matakin tsarin aiki**, don a karkatar da zirga-zirgar hanyar sadarwar wallet ta Nym ba tare da dogaro da tallafin wakili na musamman na wallet ba.

Don cikakken bayani game da VPN da dVPN, duba [VPN da dVPN](../Privacy_Tools/VPN_and_DVPN.md).

## Abin da Nym ke ƙara — da abin da ba ya yi

Wani Mai kariya ta sirri Zcash payment da kayan aikin kare sirrin hanyar sadarwa suna magance matsaloli daban-daban:

- **Zcash Rukunin ZEC masu kariya ta sirri** suna kare bayanan mu'amalar kudi a kan blockchain.
- **Karkatar da zirga-zirga ta mixnet na Nym** an tsara shi ne don rage yiwuwar danganta ainihin shaidar hanyar sadarwarku da sabis ɗin da ke karɓar zirga-zirgar wallet.
- Wurin da aka tuntuɓa ta hanyar ramin NymVPN na matakin tsarin aiki ya kamata ya ga wurin fita na Nym maimakon adireshin IP na gida ko wayar hannu.

Mixnet na Nym yana amfani da tsallake-tsallake da dama, haɗa fakiti, jinkiri bazuwar, zirga-zirgar rufewa, da ɓoyewar onion don rage zubewar metadata na hanyar sadarwa.

Nym **Ba ya** karewa daga na'urar da aka kutsawa, manhajar wallet mai cutarwa, kalmomin dawo da asusu da aka fallasa, shaidar da kuka bayyana ta asusun dandali na cinikin kudaden dijital, ko asarar sirri da ayyukan bayyane ga jama'a ke jawo wa Zcash.

## Tallafin asali na Nym: Ku fara amfani da wannan idan akwai

Nym Ta sanar a ranar 24 ga Satumba, 2026 cewa an kammala aikin Tallafin Al'umma na Zcash, kuma ana fitar da tallafin mixnet na asali a cikin wallet na Zcash na gaske.

### Zingo! Wallet

Zingo PC Ya ƙunshi hanyar sadarwa ta Nym ta asali. Haka kuma Zingo Mobile yana zuwa da Yanayin Mixnet a iOS da Android ta amfani da wakilin Nym a cikin manhajar.

Halayen da Zingo ya rubuta a halin yanzu:

- Zaɓin Nym yana ƙarƙashin **Settings → Nym Mixnet**.
- Ana karkatar da aika biyan kudi ta mixnet.
- Ana aika saƙonnin ƙaura na Ironwood ta wannan hanya mai kariya.
- Haka kuma ana karkatar da buƙatun farashi na ZEC ta mixnet.
- Aika biyan kudi yana ƙin ci gaba idan an kunna Nym: idan hanyar sadarwar mixnet ba ta samuwa, ba a aika biyan kudin a kan hanyar sadarwar da ba ta ɓoye ba a ɓoye.
- **Ba a karkatar da daidaita bayanan chain ta mixnet a halin yanzu** a Zingo PC. Tubalan bayanai na Compact, tambayoyin alamar hana sake kudi, samo mu'amalar kudi, zirga-zirgar mempool, da binciken lafiyar sabar har yanzu suna amfani da haɗin sabar na yau da kullum.

Wannan bambanci yana da muhimmanci: Haɗin asali na Zingo yana kare hanyar watsa bayanai da ta fi sauƙin dangantawa, amma har yanzu ba cikakken ramin hanyar sadarwa na na'urar ba ne.

Idan tsarin barazanar ku yana buƙatar ɓoye zirga-zirgar daidaitawa daga sabar ma, ku yi amfani da ramin kare sirri na matakin tsarin aiki kamar NymVPN, tare da fahimtar ƙarin jinkiri da sarƙaƙƙiyar da wannan ke kawowa.

Majiyoyi:

- https://github.com/zingolabs/zingo-pc#the-nym-mixnet
- https://github.com/zingolabs/zingo-mobile
- https://nym.com/blog/nym-mixnet-zcash-wallets

### Zkool

Nym Ya bayar da rahoton cewa **Zkool** yanzu yana tallafa wa haɗawa da kayan aikin RPC na Zcash ta hanyar mixnet na Nym ta amfani da maɓallin kunnawa na asali.

Zkool Shi ne magajin YWallet da ake ci gaba da kula da shi. Aikin nasa kuma yana tallafa wa amfani da wakilin Tor da ayyukan onion don haɗin sabar na Zcash.

Ku fifita zaɓin Nym na asali na Zkool maimakon ƙoƙarin tilasta tsohuwar sigar YWallet ta yi aiki ta hanyar wakili da ba a rubuta yadda ake amfani da shi ba.

Majiyoyi:

- https://nym.com/blog/nym-mixnet-zcash-wallets
- https://github.com/hhanh00/zkool2

### Nozy

NozyWallet Ma yana da hanyoyin sadarwa masu fahimtar Nym. Aiwatarwarsa ta yanzu tana tallafa wa karkatar da aika mu'amalolin kudi masu fita ta mixnet na Nym da kuma wata hanya dabam ta dVPN na Nym don daidaita tubalan bayanai na Compact. Ku ɗauki waɗannan a matsayin kariya daban-daban, maimakon ɗauka cewa duk buƙatun wallet suna amfani da mixnet kai tsaye.

Majiyoyi:

- https://github.com/LEONINE-DAO/Nozy-wallet
- https://github.com/LEONINE-DAO/Nozy-wallet/blob/master/docs/reference/NYM_SEND_EGRESS_CASE_BREAKDOWN.md
- https://github.com/LEONINE-DAO/Nozy-wallet/blob/master/docs/reference/NYM_DVPN_SYNC_CASE_BREAKDOWN.md

### Zodl

Zodl A halin yanzu yana da **Kariyar Tor** a ciki, ba irin haɗin Nym na asali da aka bayyana a sama don Zingo, Zkool, da Nozy ba.

Siffar Tor ta Zodl na iya karkatar da aika mu'amalolin kudi, samo bayanan mu'amalolin kudi, buƙatun canjin kuɗi, da kiran API na wasu kamfanoni ta Tor. Nym Ya bayyana a ranar 24 ga Satumba, 2026 cewa har yanzu yana tattaunawa sosai da ƙungiyar Zodl game da faɗaɗa haɗin mixnet.

Ga Zodl a yau, ku yi amfani da ɗaya daga cikin waɗannan:

- Kariyar Tor da Zodl ta rubuta, ko
- NymVPN na matakin tsarin aiki idan burinku shi ne karkatar da zirga-zirgar na'urar gaba ɗaya ta wallet ta Nym.

Kada ku ɗauka cewa Tor da Nym hanyoyin sadarwa ne da za a iya musanya da juna a cikin wallet, don kawai duka biyun hanyoyin sadarwa ne na kare sirri.

Saitunan Zodl Tor:

**More → Advanced Features → Beta: Kariyar Tor → Enable → Save changes**

Majiyoyi:

- https://support.zodl.com/article/17-enabling-tor-protection
- https://nym.com/blog/nym-mixnet-zcash-wallets

## Madadin: NymVPN na matakin tsarin aiki

Wannan ita ce zaɓin Nym mafi dacewa da yawancin wallet, domin ba ya buƙatar wallet ya fahimci saitunan wakili na musamman na Nym.

### 1. Shigar da NymVPN

Ku sauke NymVPN daga gidan yanar gizon hukuma na Nym ko shagon manhajoji na dandamali na hukuma kawai:

- https://nym.com/
- https://nym.com/blog/nymvpn-v2026.12

NymVPN Yana tallafa wa Android, iOS, Linux, Windows, da macOS.

### 2. Zaɓi yanayin Mixnet

NymVPN Yana bayar da **Yanayin Fast**, hanya ta dVPN mai tsallake-tsallake 2 da aka inganta don rage jinkiri, da **Yanayin Mixnet**, hanyar mixnet mai tsallake-tsallake 5 da aka inganta don ƙarin kariya daga bayanan metadata na hanyar sadarwa. Don ayyukan wallet masu buƙatar sirri, ku zaɓi Yanayin Mixnet kuma ku jira har sai manhajar ta nuna cewa an kafa haɗin kafin buɗe wallet ko sabunta shi.

### 3. Bar saitunan hanyar sadarwar wallet kamar yadda suke

Idan tsarin aiki ya riga yana karkatar da zirga-zirga ta NymVPN, yawancin wallet ba sa buƙatar saitunan wakili na musamman.

Ku buɗe wallet kamar yadda kuka saba, ku bar shi ya daidaita bayanai.

Idan NymVPN yana bayar da karkatar da zirga-zirga ga manhajoji daban-daban a dandamalin ku, ku tabbatar cewa an **haɗa wallet cikin ramin kariya**, ba a saka shi cikin jerin tsallakewa ko cirewa ba.

### 4. Tabbatar da ramin kafin amfani da wallet

Hanya mai sauƙi ta duba matakin tsarin aiki:

1. Ku katse NymVPN.
2. Ku ziyarci sabis na jama'a don duba IP, ko ku gudanar da wannan umarni a kwamfutar tebur:

   ```bash
   curl https://api.ipify.org
   ```

3. Ku rubuta adireshin IP da ake iya gani.
4. Ku haɗa da NymVPN a Yanayin Mixnet.
5. Ku sake yin gwajin.

Adireshin IP na jama'a da ake iya gani ya kamata ya canza.

Wannan yana tabbatar da ramin tsarin. **Ba ya** tabbatar da cewa kowace buƙata ta wani takamaiman wallet tana bin wannan hanya idan manhajar ko tsarin aiki yana da ƙa'idojin karkatar da zirga-zirga na musamman.

Don ƙarin tabbaci a kwamfutar tebur:

- ku duba tsarin aikin wallet da na'urar kula da zirga-zirgar hanyar sadarwar tsarin aiki,
- ku tabbatar babu keɓancewa daga ramin karkatar da zirga-zirga,
- ku tabbatar halayen wallet da ake tsammani suna canzawa idan an katse NymVPN.

Kada ku wallafa hotunan allo masu ɗauke da adireshoshin wallet, ma'auni, lambobin mu'amalolin kudi, adireshin IP, ko bayanan dawo da asusu yayin warware matsala.

## Yanayin wakili na dApp / wallet na NymVPN

NymVPN Haka kuma yana bayar da yanayin wakili na manhaja da wallet, ta amfani da hanyar SOCKS5 / RPC ta mixnet.

Takardun saitin jama'a na Nym sun fi nuna misalai da daidaita RPC irin na Ethereum. Wannan yana da amfani ga manhajojin da ke tallafa wa hanyar wakili/RPC ta gama-gari mai jituwa kai tsaye, amma **kada ku ɗauka** cewa zai yi aiki da duk wallet na Zcash.

Ku yi amfani da wannan hanya ne kawai idan takardun wallet ɗin sun tabbatar da tallafin wakili ko RPC mai jituwa.

In ba haka ba, ku fifita:

- haɗin Nym na asali na wallet, ko
- NymVPN na matakin tsarin aiki.

## Tasirin aiki da saurin lokaci

Mixnet yana sadaukar da sauri da gangan don ƙara kariya ga metadata.

Ku yi tsammanin yiwuwar tasiri ga:

- daidaita wallet a karon farko,
- manyan daidaitawar bayanai don kamo bayanan baya,
- buƙatun tarihin mu'amalolin kudi,
- ƙarewar lokacin buƙatun RPC,
- kiran API na wasu kamfanoni.

Shawarwari masu amfani:

- Ku fara da saitunan Nym na asali.
- Ku yi tsammanin daidaita bayanai a karon farko ko daidaita bayanan baya na dogon lokaci zai ɗauki ƙarin lokaci.
- Ku sake gwada buƙatar da lokacinta ya ƙare kafin rage saitunan kare sirri.
- Ku guji yawan sauya yanayin kare sirri jim kaɗan kafin mu'amalar kudi mai buƙatar sirri.
- Idan kuna amfani da hanya mafi sauri don daidaita bayanai masu yawa, ku fahimci cewa kayan aikin da kuka tuntuɓa na iya ganin ainihin shaidar hanyar sadarwarku a wannan lokacin.
- Musamman ga Zingo PC, ku tuna cewa hanyar sadarwar Nym ta asali tana kare aika bayanai da duba farashi a halin yanzu, yayin da daidaita bayanai ke ci gaba kai tsaye.

## Abubuwan lura ga wayoyin hannu

A kan Android da iOS, wurin VPN na tsarin aiki yawanci shi ne hanya mafi sauƙi don karkatar da zirga-zirgar wallet gaba ɗaya ta NymVPN: ku fara haɗa NymVPN, sannan ku buɗe wallet.

Idan wani VPN, katangar wuta, ko mai toshe tallace-tallace da ke amfani da VPN na gida ya riga ya mamaye mahaɗin VPN na tsarin, ƙila kayan aikin biyu ba za su iya aiki tare ba. Ku duba matsayin VPN na tsarin aiki kafin ɗauka cewa wallet yana da kariya.

## Jerin duba tsarin barazanar

Kafin dogaro da saitin, ku tambayi kanku:

- Ina amfani da adireshoshin Zcash masu kariya ta sirri inda ya dace?
- Wallet ɗina yana da tallafin Nym na asali?
- Idan haka ne, wane irin zirga-zirga ne wannan haɗin na asali ke karewa, dalla-dalla?
- Idan ina buƙatar kariya mafi faɗi, shin an haɗa NymVPN kafin wallet ya fara zirga-zirgar hanyar sadarwa?
- Shin ƙa'idar karkatar da zirga-zirga tana cire wallet daga ramin?
- Shin ina dogaro da yanayin wakili da wallet ya rubuta yadda ake amfani da shi?
- Shin ina fallasa shaidata ta dandali na cinikin kudaden dijital, zaman mai binciken intanet, API na wasu kamfanoni, ko adireshin bayyane ga jama'a?
- Shin na shirya jure jinkirin daidaita bayanai da ƙarewar lokaci lokaci-lokaci?

## Majiyoyi

- Nym: Mixnet na Nym yanzu yana aiki a cikin wallet na Zcash, 24 ga Satumba, 2026: https://nym.com/blog/nym-mixnet-zcash-wallets
- Halayen Zingo PC Nym: https://github.com/zingolabs/zingo-pc#the-nym-mixnet
- Hanyar sadarwa ta Nym ta Zingo Mobile: https://github.com/zingolabs/zingo-mobile
- Ma'ajiyar lambar Zkool: https://github.com/hhanh00/zkool2
- Aikin hanyar sadarwa ta Nym na NozyWallet: https://github.com/LEONINE-DAO/Nozy-wallet
- NymVPN v2026.12: https://nym.com/blog/nymvpn-v2026.12
- Kariyar Tor ta Zodl: https://support.zodl.com/article/17-enabling-tor-protection
