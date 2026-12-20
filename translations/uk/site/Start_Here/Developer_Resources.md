<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Developer_Resources.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Ресурси для розробників

Ресурси, потрібні для розробки на Zcash, згруповані за призначенням, а не зібрані в одну купу.

Стек суттєво змінився у 2026 році. zcashd, яка працювала в мережі протягом більшої частини її історії, досягла кінця життєвого циклу 18 липня 2026 року на висоті блоку 3417100, і кожен незмінений вузол вимкнувся на цій висоті й відмовиться запускатися знову. Посібники, написані для zcashd, тепер — це історія, а не відправна точка, тож ця сторінка зосереджена на тому, що прийшло їй на зміну.

## Короткий огляд стека

| Рівень | Що використовувати | З чого почати |
|:--|:--|:--|
| Повний вузол | Zebra або Zakura | [Книга Zebra](https://zebra.zfnd.org/), [zakura.com](https://zakura.com/) |
| Гаманець для повного вузла | Zallet, у бета-версії | [Книга Zallet](https://zcash.github.io/zallet/) |
| Сервери легких гаманців | Кілька варіантів | [Сторінка Lightwallet](https://zechub.wiki/zcash-tech/lightwallet-nodes) |
| Бібліотеки гаманців | Крейт librustzcash | [librustzcash](https://github.com/zcash/librustzcash) |
| Мобільні пристрої | Android та SDK для iOS | [Android](https://github.com/zcash/zcash-android-wallet-sdk), [iOS](https://github.com/zcash/zcash-swift-wallet-sdk) |
| Специфікація | Специфікація протоколу та ZIP | [zips.z.cash](https://zips.z.cash) |

## Вузли

Вузол перевіряє консенсус і зберігає ланцюг. Наразі активно розробляються дві реалізації.

[Zebra](/zcash-tech/zebra-full-node) — це вузол Zcash Foundation, написаний мовою Rust, на який нині розраховує більшість посібників. У [Книзі Zebra](https://zebra.zfnd.org/) описано встановлення та запуск, а розробка відбувається в [репозиторії](https://github.com/ZcashFoundation/zebra).

[Zakura](/zcash-tech/zakura-node) — новіший вузол, який його автори описують як "повний вузол Zcash, сумісний із консенсусом і створений для масштабування", із швидшою синхронізацією, обрізанням блоків і режимом сумісності з zcashd. Його очолюють Sean Bowe, співзасновник Zcash, та Dev Ojha. Це програмне забезпечення з відкритим кодом, поширюване за ліцензією Apache 2.0 на [zakura-core/zakura](https://github.com/zakura-core/zakura).

На сторінці ZecHub[Повні вузли](/zcash-tech/full-nodes) описано компроміси між ними.

## Гаманець для повного вузла

zcashd постачалася разом із вузлом і мала вбудований гаманець. Цього гаманця більше немає, його заміною став [Zallet](https://github.com/zcash/zallet). У Zallet Книзі його описано як "гаманець Zcash для повного вузла, написаний мовою Rust", який "розробляється як заміна гаманця zcashd".

Перш ніж покладатися на нього, прочитайте попередження щодо безпеки. Zallet перебуває в бета-версії, "ще не пройшов повної перевірки", критичні зміни "можуть відбутися будь-коли й вимагати видалення та повторного створення вашого гаманця Zallet", а ще не всі методи RPC zcashd перенесено.

Якщо ви переносите наявну конфігурацію, ZecHub має [посібник із міграції з zcashd на Zebra та Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet), а також [Zallet короткий довідник](/using-zcash/zallet-quick-reference-guide).

## Сервери легких гаманців

Більшість гаманців не запускають вузол. Вони взаємодіють із сервером, який зберігає ланцюг і повертає його компактне представлення.

[lightwalletd](https://github.com/zcash/lightwalletd) — оригінальний сервіс, написаний мовою Go та описаний як "серверна служба, що забезпечує ефективний щодо пропускної здатності інтерфейс до блокчейну Zcash". [Zaino](/zcash-tech/zaino) — новіший індексатор, написаний мовою Rust, який отримує дані від повного валідатора, а не зберігає власну копію ланцюга.

У документації [Протокол легкого клієнта](https://zcash.readthedocs.io/en/latest/lightwalletd/index.html) описано сам протокол. На сторінці [Вузли легких гаманців](/zcash-tech/lightwallet-nodes) розглянуто, що ці сервери можуть і не можуть бачити про користувача; це варто зрозуміти, перш ніж обирати сервер.

## Розробка гаманця

Більшість роботи над гаманцями ведеться з крейтами Rust у [librustzcash](https://github.com/zcash/librustzcash), на яких базуються мобільні SDK та кілька гаманців для комп’ютерів. Документація кожного крейта доступна на [docs.rs](https://docs.rs).

| Крейт | Призначення |
|:--|:--|
| zcash_client_backend | "API для створення захищених легких клієнтів Zcash", зокрема для синхронізації та формування транзакцій |
| zcash_client_sqlite | "Легкий клієнт Zcash на базі SQLite", рівень зберігання даних для попереднього крейта |
| zcash_keys | "Керування ключами та адресами Zcash" |
| zcash_primitives | "Реалізації примітивів Rust Zcash" |
| zcash_protocol | "Мережеві константи та типи значень протоколу Zcash" |
| orchard | "Протокол захищених транзакцій Orchard" |
| sapling-crypto | "Криптографічна бібліотека для Zcash Sapling" |
| pczt | "Інструменти для роботи з частково створеними транзакціями Zcash", використовуються для підписування на апаратних пристроях і кількох пристроях |
| zip321 | URI запитів на платіж, визначені в ZIP 321 |

Для мобільних пристроїв бібліотеки обгортають [Android SDK](https://github.com/zcash/zcash-android-wallet-sdk) та [SDK для iOS](https://github.com/zcash/zcash-swift-wallet-sdk). Раніше репозиторій iOS мав назву ZcashLightClientKit, тож у старих посиланнях і статтях використовується саме вона.

## Специфікація та криптографія

[Специфікація протоколу](https://zips.z.cash/protocol/protocol.pdf) є авторитетним джерелом щодо принципів роботи Zcash, зокрема щодо [кодування адрес і ключів](https://zips.z.cash/protocol/protocol.pdf#5.6%20Encodings%20of%20Addresses%20and%20Keys).

[ZIP](https://zips.z.cash) — це місце, де пропонують і описують зміни, а в покажчику вказано, які з них є чернетками, а які — остаточними. Зміни консенсусу впроваджують через оновлення мережі, а ZecHub відстежує їх на сторінці [Оновлення мережі](/start-here/network-upgrades).

Про криптографію, що лежить в основі, читайте [Книгу halo2](https://zcash.github.io/halo2/index.html) та [Книгу Orchard](https://zcash.github.io/orchard/), а також документацію крейтів [halo2](https://docs.rs/halo2_proofs/latest/halo2_proofs/) і [orchard](https://docs.rs/orchard/latest/orchard/). У [Книзі FROST](https://frost.zfnd.org/) описано порогові підписи, а на ZecHub є сторінка [FROST](/zcash-tech/frost).

## Тестова мережа

Тестова мережа — це окремий ланцюг із монетами, які не мають вартості й називаються TAZ. І Zebra, і Zakura можуть працювати в ній, а в [посібнику з тестової мережі](https://zechub.wiki/using-zcash/testnet) описано конфігурацію вузла.

[testnet.zecblock.com](https://testnet.zecblock.com/) — робочий оглядач блоків тестової мережі від ZecBlock (раніше CipherScan), з відповідником для основної мережі за адресою [zecblock.com](https://zecblock.com/). Його [REST API](https://api.testnet.cipherscan.app/api/blocks) тестової мережі та lightwalletd кінцева точка`lightwalletd.testnet.cipherscan.app:443` ([ZecBlock файл README](https://github.com/Kenbak/zecblock#testnet)) наведені.

Дивіться нашу сторінку "Криптокран", щоб отримати TAZ: [тут](https://zechub.wiki/using-zcash/faucets)

## Інші інструменти, про які згадували розробники

[Arti](https://docs.rs/arti/latest/arti/) — це реалізація Rust для Tor, яку zcash_client_backend використовує для маршрутизації трафіку гаманця. [Tailscale](https://github.com/tailscale/tailscale) згадують у контексті підключення до вузла, який ви запускаєте самостійно. [warp2](https://github.com/hhanh00/warp2) — реалізація швидкої синхронізації від Hanh, хоча її не оновлювали з 2023 року.

Якщо ви пишете код за допомогою AI-агента для програмування, [Zcash Навички агентів](/guides/zcash-agent-skills) містять Zcash Labs' zcash-skills: нотатки про поточний стек (Zakura, Ironwood, легкі клієнти, zcash.js), які агент читає перед написанням коду. Звіряйте дати перевірки з датами на сторінках оновлень мережі.

[zcash-tex-vectors](https://github.com/cryppit/zcash-tex-vectors) містить ZIP 320 тестових векторів адрес TEX, зокрема некоректні вхідні дані, які парсери обробляють неправильно, з еталонним кодеком (MIT).

## Спільнота та події

У [Zcash R&D Discord](https://discord.gg/6AK7keWFaK) обговорюють розробку протоколу та гаманців, а на [Zcash Форумі спільноти](https://forum.zcashcommunity.com/) публікують розгорнуті пропозиції та обговорення підтримки.

Результати нещодавніх хакатонів добре показують, над чим працюють учасники: [ZecHub 2024](https://x.com/ZecHub/status/1845212469809033489), [ZecHub 2025](https://x.com/ZecHub/status/1975565960661635283) і [Zypherpunk Хакатон 2025](https://forum.zcashcommunity.com/t/zypherpunk-hackathon-winners/53985).

## Застарілі ресурси

Залишені тут, оскільки на них посилаються старіші статті, а також тому, що вони досі слугують довідником про роботу застарілого вузла. Не починайте з них.

[Книга zcashd](https://zcash.github.io/zcash/) та [zcashd довідник RPC](https://zcash.github.io/rpc/) описують програмне забезпечення, життєвий цикл якого завершився в липні 2026 року [](https://zcash.github.io/zcash/user/end-of-life.html). Репозиторій [zcash/zcash](https://github.com/zcash/zcash) архівовано.

Якщо хочете додати ресурс або помітите, що щось тут застаріло, створіть issue або pull request. Команди не завжди мають змогу підтримувати все в актуальному стані, тож повідомлення про виявлені вами проблеми допомагає спрямувати роботу над посібниками.

**Останнє оновлення:** грудень 2026 року
