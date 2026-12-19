<a href="https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Nuna adireshoshin Zcash</|assistant|>

Idan kuna koyon Zcash a karon farko, nan take za ku fahimci cewa akwai nau'ikan [mu'amalar kudi](https://zechub.wiki/using-zcash/transactions) guda biyu da za su iya faruwa: *bayyane ga jama'a* da *Mai kariya ta sirri*.
Bugu da ƙari, idan kuna bibiyar sabbin ci gaba a tsarin muhallin Zcash, wataƙila kun koyi game da [Adireshoshin Haɗaɗɗu](https://zips.z.cash/zip-0316), ko UA.
Idan mutane a masana'antar Zcash suke magana game da mu'amalar kudi masu *kariya ta sirri*, suna nufin mu'amalar kudi da ta ƙunshi adireshoshin da aka ɓoye bisa ƙa'idojin sapling ko orchard.
An ƙera UA ne domin haɗa *kowane* nau'in mu'amalar kudi mai kariya ta sirri ko bayyane ga jama'a zuwa adireshi guda. Wannan faɗaɗa ma'anar ita ce mabuɗin sauƙaƙa UX a nan gaba. Manufar wannan jagora ita ce ƙara taimaka wa fahimtar UA ta hanyar misalai na gani na zahiri.

## Nau'ikan adireshoshin Zcash

A halin yanzu, akwai manyan nau'ikan adireshi guda uku da ake amfani da su. Waɗannan sun haɗa da

* bayyane ga jama'a

![img1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

* sapling

![img2](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

* Adireshin Haɗaɗɗe (Cikakke)

![img3](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)


Abu na farko da za a lura da shi shi ne yadda tsawon kowane nau'in adireshi ya bambanta. Za ku iya ganin hakan ta yawan haruffan da ke cikin jerin adireshin *ko* ta duba lambobin QR masu alaƙa. Yayin da adireshin ke ƙara tsawo, lambar QR kan ƙara nisa domin ta dace da ƙarin bayanai a cikin murabba'in.

* `t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu` yana da haruffa 35
* `zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53` yana da haruffa 78
* `u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs` yana da haruffa 213

Abu na biyu da za a lura da shi shi ne farkon jerin kowane adireshi -- adireshoshin bayyane ga jama'a suna farawa da *t*, na sapling da *zs*, sannan na UA da *u1*.

Yana da muhimmanci a lura:

#### ”Adireshoshin biyan kuɗi na Orchard ba su da tsarin rubutu na su kaɗai. A maimakon haka, muna bayyana “adireshoshin haɗaɗɗu” waɗanda za su iya haɗa adireshoshi iri daban-daban, ciki har da Orchard. Adireshoshin haɗaɗɗu suna da ɓangaren da mutane za su iya karantawa mai suna “u” a Mainnet, wato za su kasance da farkon “u1”.”

## Masu karɓa a cikin Adireshin Haɗaɗɗe

Kamar yadda aka tattauna [a nan](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e), ana iya gina UA masu masu karɓa daban-daban -- haɗa wasu daga cikin nau'ikan adireshin transparent, sapling da orchard.
Baya ga cikakken UA, ga waɗanda aka fi samu:

* transparent + sapling

![img4](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

* transparent + orchard


![img5](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

* sapling + orchard


![img6](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

* orchard
  
![img7](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

Abu na farko da za a lura da shi shi ne cewa kowanne daga cikin waɗannan UA ya fito ne daga maɓallin sirri guda ɗaya! Abu na biyu shi ne tsawon kowane nau'in UA:

* t+s `u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e` haruffa 141
* t+o `u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws` haruffa 141
* s+o `u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc` haruffa 178
* o   `u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa` haruffa 106

Abu na uku da za a lura da shi shi ne cewa kowane UA ya ɗan bambanta a gani! Ƙarfin UA yana cikin *zaɓi* da suke ba masu amfani na ƙarshe. Idan ana buƙatar sabon ƙa'ida a nan gaba, UA za su kasance a shirye.

## Tushe

https://zcash.github.io/orchard/design/keys.html

https://medium.com/@hanh425/transaction-privacy-78f80f9f175e
