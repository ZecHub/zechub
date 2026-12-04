<a href="https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Визуализация адресов Zcash

Если вы впервые знакомитесь с Zcash, то сразу поймёте, что существуют два типа [транзакций](https://zechub.wiki/using-zcash/transactions): *прозрачные* и *защищённые*.
Кроме того, если вы следите за последними разработками в экосистеме Zcash, возможно, вы уже слышали о [Unified Addresses](https://zips.z.cash/zip-0316), или UA.
Когда в индустрии Zcash говорят о *защищённых* транзакциях, имеют в виду транзакции с адресами, закодированными для протоколов sapling или orchard.
UA предназначены для объединения *любого* типа защищённой или прозрачной транзакции в один адрес. Это обобщение — ключ к упрощению пользовательского интерфейса в будущем. Цель этого руководства — дополнить понимание UA наглядными примерами.

## Типы адресов Zcash

На сегодняшний день используются три основных типа адресов:

* прозрачные

![img1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

* sapling

![img2](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

* Unified Address (Full)

![img3](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)


Первое, на что стоит обратить внимание, — это разная длина адресов каждого типа. Это можно увидеть по количеству символов в строке адреса *или* по соответствующему QR-коду. Чем длиннее адрес, тем сильнее QR-код обычно уменьшается, чтобы вместить больше данных в квадрат.

* `t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu` содержит 35 символов
* `zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53` содержит 78 символов
* `u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs` содержит 213 символов

Во-вторых, обратите внимание на префикс каждой строки адреса: прозрачные адреса начинаются с *t*, sapling — с *zs*, а UA — с *u1*.

Важно отметить:

#### «Orchard платёжные адреса не имеют отдельной строковой кодировки. Вместо этого мы определяем «унифицированные адреса», которые могут объединять адреса разных типов, включая Orchard. У унифицированных адресов на Mainnet человекочитаемая часть — «u», то есть их префикс — «u1». »

## Получатели Unified Address

Как обсуждается [здесь](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e), можно создавать UA с разными получателями — с некоторым сочетанием прозрачных адресов, адресов sapling и orchard.
Помимо полной UA, вот наиболее распространённые варианты, которые встречаются на практике:

* прозрачный + sapling

![img4](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

* прозрачный + orchard


![img5](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

* sapling + orchard


![img6](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

* orchard
  
![img7](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

Во-первых, все эти UA связаны с одним и тем же приватным ключом! Во-вторых, обратите внимание на длину каждого типа UA:

* t+s `u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e` 141 символов
* t+o `u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws` 141 символов
* s+o `u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc` 178 символов
* o   `u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa` 106 символов

В-третьих, визуально каждая UA немного отличается! Преимущество UA — в *выборе*, который они предоставляют конечным пользователям. Если в будущем понадобится новый протокол, UA будут готовы к его появлению.

## Источники

https://zcash.github.io/orchard/design/keys.html

https://medium.com/@hanh425/transaction-privacy-78f80f9f175e
