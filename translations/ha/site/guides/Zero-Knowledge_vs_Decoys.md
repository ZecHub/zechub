<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zero-Knowledge_vs_Decoys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zero Knowledge da Tsarukan Da Suka Dogara da Kayan Rufa-rufa

"Kuɗaɗen intanet suna fallasa duk ayyukan kashe kuɗinku ga jama'a, domin kamar Twitter ne ga asusun bankinku, kuma wannan babbar matsala ce da ya kamata a warware ta ta hanyar ɗaukar sirrin kuɗi a kan blockchain." - Ian Miers a [Devcon4](https://youtube.com/watch?v=9s3EbSKDA3o&feature=share9).

Wasu ayyukan kuɗaɗen intanet sun sami karɓuwa saboda hanyoyin da suke bi wajen kare sirri. Zcash ya shahara wajen amfani da Zero Knowledge Proofs (ZK) don kare adadin mu'amalar kudi da adireshoshin karɓar kuɗi. Monero ya bambanta da amfani da tsarin ɓoye mai aikawa bisa kayan rufa-rufa tare da wasu dabarun rufaffen bayanai don cimma sirrin masu amfani a kan sarkar tubalan.


<a href="">
    <img src="/content-images/257773807-af8ae27d-0805-4a60-a5ba-749e2f-cafd67320f.webp" alt="" width="400" height="300"/>
</a>


## Fahimtar ZK Proofs da Tsarukan Da Suka Dogara da Kayan Rufa-rufa

Zero Knowledge Proofs tsarin sirri ne da ke ba wa wani ɓangare (mai tabbatarwa) damar nuna wa wani ɓangare (mai tantancewa) cewa magana gaskiya ce ba tare da bayyana *wani bayani na asali game da maganar kanta ba*. A mahallin Zcash, ana amfani da ZK proofs don tantance ingancin mu'amalar kudi ba tare da bayyana cikakkun bayanan mu'amalar kudi kamar MAI AIKA, MAI KARƁA ko ADADIN mu'amalar kudi ba. 

**Wannan yana tabbatar da cewa ana kiyaye sirrin masu amfani, domin mu'amalar kudi tana kasancewa a ɓoye yayin da ake tantance ta. An ƙera wannan fasaha don tabbatar da sirrin mu'amalar kuɗi a kan hanyar sadarwar Zcash.**

A cikin tsarukan da suka dogara da kayan rufa-rufa kamar [RingCT](https://twitter.com/ZecHub/status/1636473585781948416), ana haɗa mu'amalolin kudi da dama, wanda hakan ke sa bin diddigin ainihin inda kuɗi suka fito da inda suka nufa ya zama ƙalubale ko wahala. Algoritim ɗin yana shigar da bayanan bogi a matsayin shigarwa da fitarwa a cikin mu'amalolin kudi, sannan kuma yana amfani da rufaffen bayanai na adireshoshin da aka yi amfani da su a matsayin shigarwa da kuma Range proofs don tabbatar da cewa adadin da aka tura za a iya kashewa. 

Wannan hanya tana ɓoye sawun mu'amalar kudi. Amfani da bayanan bogi a matsayin shigarwa yana sa ya zama ƙalubale ga duk wanda ke nazarin sarkar tubalan ya gano ainihin mai aikawa, mai karɓa ko adadin mu'amalar kudi. 

**Muhimmin Bayani**: Wannan hanyar kare sirrin mu'amalar kudi a kan blockchain har yanzu tana bayyana shigarwar duk mu'amalolin masu amfani a sarari (a ɓoye). Ana iya tattara bayanan metadata kamar *YADDA MU'AMALOLIN KUƊI KE GUDANA* tsakanin masu amfani daban-daban a hanyar sadarwar. Idan abokin gaba ya shiga cikin ƙirƙirar mu'amalolin kudi a hanyar sadarwar, hakan zai iya bayyana ainihin shigarwar bogi na sauran masu amfani. 


## Fa'idodin ZK Fiye da Tsarukan Da Suka Dogara da Kayan Rufa-rufa

Dukansu Zcash da Monero kuɗaɗen intanet ne da suka mayar da hankali kan sirri, amma suna cimma sirri ta hanyoyi daban-daban. 

Ga wasu fa'idodin zero-knowledge proofs (ZK) na Zcash idan aka kwatanta da tsarin kayan rufa-rufa na Monero:

1) **Bayyana Zaɓaɓɓun Bayanai**: Tare da fasalolin ZK na Zcash, masu amfani za su iya zaɓar bayyana cikakkun bayanan mu'amalar kudi ga takamaiman ɓangarori [Karanta ECC rubutun shafi kan bayyana zaɓaɓɓun bayanai](https://electriccoin.co/blog/viewing-keys-selective-disclosure/). A cikin Zcash, bayanan mu'amalolin kudi masu kariya ta sirri da aka rufawa suna ba wa mutane damar bayyana bayanai da suka zaɓa daga wani musayar kuɗi na musamman. Ƙari ga haka, ana iya bayar da viewing key don bayyana duk mu'amalolin kudi da ke da alaƙa da wani adireshin karɓar kuɗi mai kariya ta sirri. Wannan fasali yana ba da damar bin ƙa'idoji da binciken kuɗi ba tare da lalata sirrin hanyar sadarwar gaba ɗaya ba. 

Ko da yake algoritim ɗin kayan rufa-rufa na Monero (ring signature) yana taimakawa wajen samar da sirri, ba ya ba da damar bayyana bayanai *da zaɓi* kamar yadda wannan tsarin yake yi.


<a href="">
    <img src="/content-images/257793324-2dcc6047-300e-4fa7-a28d-2e6cbb-7242c98ea4.webp" alt="" width="400" height="80"/>
</a>


2) **Zaɓin Bayyanawa**: Zcash yana ba masu amfani damar zaɓar tsakanin mu'amalolin kudi na bayyane ga jama'a (marasa sirri) da masu kariya ta sirri (masu sirri). Wannan yana nufin cewa Zcash yana ba masu amfani sassauci su riƙe bayanan kuɗinsu a matsayin sirri (masu kariya ta sirri), ko su bayyana su ga jama'a kamar yadda yawancin sauran sarkar tubalan suke yi, kamar yadda aka yi bayani a shafin yanar gizon hukuma na [Zcash](https://z.cash/learn/what-is-the-difference-between-shielded-and-transparent-zcash/). Wannan sirri na zaɓi yana ba da sassauci da dama ga amfanin aikace aikace masu dacewa da kasuwanci ko ƙungiyoyi, domin wasu mu'amalolin kudi na iya buƙatar ƙarancin sirri don a bincika su a bainar jama'a, yayin da wasu ke amfana daga ƙarin kariya ta sirri.


3) **Adadin Masu Cikin Sirri**: [adadin masu cikin sirri](https://docs.wasabiwallet.io/FAQ/FAQ-UseWasabi.html#what-is-the-difference-between-anonymity-set-and-anonymity-score) na rukunin pool masu kariya ta sirri na zero knowledge ya ƙunshi duk mu'amalolin kudi da *suka taɓa* faruwa. Wannan ya fi girma sosai fiye da yawancin sauran dabarun a kan blockchain na hana danganta mu'amalolin kudi da juna. Lura: wannan ya shafi mu'amalolin kudi da ke cikin pool mai kariya ta sirri iri ɗaya ne kawai.

Amfani da bayanan bogi yana ƙara adadin masu cikin sirri. Duk da haka, wannan hanya ta dogara gaba ɗaya ne da yawan masu amfani na *ainihi* a hanyar sadarwar. 

4) **Babu Taron Kafa Amintattun Ma'aunai**: Zcash's tsarin Sprout da Sapling ya yi amfani da lissafin haɗin gwiwa na ɓangarori da dama, wanda aka sani da …taron kafa amintattun ma'aunai…. Sabuntawar NU5 ta baya-bayan nan ba ta buƙaci amincewa da ingancin tsarin zero knowledge circuit ba. [Karanta ECC rubutun shafi kan NU5](https://electriccoin.co/blog/nu5-activates-on-mainnet-eliminating-trusted-setup-and-launching-a-new-era-for-zcash/).

5) **Sirrin Bayanai**: Fasahar [zk-SNARK](https://zechub.wiki/zcash-tech/zk-snarks) da aka yi amfani da ita a rukunin pool masu kariya ta sirri na Zcash tana ƙara tsaron masu amfani sosai. Rage bayyanar bayanan metadata a kan blockchain yana kare masu amfani daga abokan gaba kamar masu kutse ko hukumomin gwamnati masu danniya. 

An gano kurakurai a wasu lokuta a cikin algoritim ɗin zaɓen kayan rufa-rufa na Monero. Waɗannan kurakurai na iya bayyana kuɗin da masu amfani suka kashe, kamar yadda wani rahoto daga [CoinDesk](https://coindesk.com/markets/2021/07/27/bug-found-in-decoy-algorithm-for-privacy-coin-monero) ya nuna. 


A taƙaice, abin da ya fi muhimmanci shi ne rage ko kawar da zubar bayanai da bayanan masu amfani, kamar yadda Zooko ya bayyana a zaman kai tsaye na [Orchid (priv8) AMA](https://youtube.com/watch?v=XpRzKqEfpP4&feature=share9) 


<a href="">
    <img src="/content-images/257788813-509f1139-7daa-4f95-bbb4-c53564-f815d11477.webp" alt="" width="400" height="200"/>
</a>


____

***Hanyoyin Mahada***

https://z.cash/learn/

https://www.getmonero.org/get-started/what-is-monero/

https://youtu.be/9s3EbSKDA3o

https://electriccoin.co/blog/nu5-activates-on-mainnet-eliminating-trusted-setup-and-launching-a-new-era-for-zcash/

https://youtu.be/XpRzKqEfpP4

https://electriccoin.co/blog/zcash-evolution/

https://web.archive.org/web/20240327000137/https://electriccoin.co/zcash-metrics/
https://electriccoin.co/blog/viewing-keys-selective-disclosure/
