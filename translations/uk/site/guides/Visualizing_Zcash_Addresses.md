<a href="https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Візуалізація адрес Zcash

Якщо ви вперше дізнаєтеся про Zcash, то одразу зрозумієте, що існує два типи транзакцій [](https://zechub.wiki/using-zcash/transactions): *прозорі [transparent]* та *захищені [shielded]*.
Крім того, якщо ви стежили за останніми розробками в екосистемі Zcash, то, можливо, вже дізналися про [Уніфіковані адреси](https://zips.z.cash/zip-0316), або UA.
Коли люди в індустрії Zcash говорять про *захищені* транзакції, вони мають на увазі транзакції з адресами, закодованими для протоколів Sapling або Orchard.
UA створені для того, щоб об’єднати *будь-який* тип захищеної чи прозорої транзакції в одну адресу. Це узагальнення є ключем до спрощення UX у майбутньому. Мета цього посібника — доповнити розуміння UA наочними прикладами.

## Типи адрес Zcash

Наразі використовуються три основні типи адрес. До них належать:

* прозорі

![img1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

* Sapling

![img2](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

* Уніфікована адреса (повна)

![img3](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)


Насамперед зверніть увагу, що довжина кожного типу адреси відрізняється. Це можна побачити за кількістю символів у рядку адреси *або* за відповідними QR-кодами. Що довша адреса, то більше QR-код віддаляється, щоб умістити більше даних у квадрат.

* `t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu` має 35 символів
* `zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53` має 78 символів
* `u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs` має 213 символів

По-друге, зверніть увагу на префікс кожного рядка адреси: прозорі адреси починаються з *t*, Sapling — з *zs*, а UA — з *u1*.

Важливо зазначити:

#### "Адреси платежів Orchard не мають окремого кодування у вигляді рядка. Натомість ми визначаємо "уніфіковані адреси", які можуть об’єднувати адреси різних типів, зокрема Orchard. Уніфіковані адреси мають людиночитану частину "u" у Mainnet, тобто їхній префікс — "u1". "

## Ресивери уніфікованих адрес

Як обговорюється [тут](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e), можна створювати UA з різними ресиверами — певними комбінаціями типів адрес transparent, Sapling та Orchard.
Окрім повної UA, ось найпоширеніші варіанти, які можна зустріти:

* transparent + Sapling

![img4](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

* transparent + Orchard


![img5](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

* Sapling + Orchard


![img6](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

* Orchard
  
![img7](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

Насамперед зауважте, що всі ці UA походять від одного й того самого приватного ключа! По-друге, зверніть увагу на довжину кожного типу UA:

* t+s `u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e` 141 символ
* t+o `u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws` 141 символ
* s+o `u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc` 178 символів
* o   `u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa` 106 символів

По-третє, зверніть увагу, що кожна UA має трохи інший вигляд! Перевага UA — це *вибір*, який вони надають кінцевим користувачам. Якщо в майбутньому знадобиться новий протокол, UA будуть до цього готові.

## Джерела

https://zcash.github.io/orchard/design/keys.html

https://medium.com/@hanh425/transaction-privacy-78f80f9f175e
