<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Developer_Resources.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редактировать страницу"/>
</a>


# Ресурсы для разработчиков

Ресурсы, необходимые для разработки на Zcash, сгруппированные по назначению, а не собранные в одном месте.

В 2026 году стек значительно изменился. zcashd, поддерживавший сеть большую часть её истории, достиг конца жизненного цикла 18 июля 2026 года на высоте блока 3417100, и каждый неизменённый узел остановился на этой высоте и откажется перезапускаться. Руководства, написанные для zcashd, теперь стали частью истории, а не отправной точкой, поэтому эта страница организована вокруг того, что пришло ему на смену.

## Краткий обзор стека

| Уровень | Что использовать | Начните с |
|:--|:--|:--|
| Полный узел | Zebra или Zakura | [The Zebra Book](https://zebra.zfnd.org/), [zakura.com](https://zakura.com/) |
| Кошелёк полного узла | Zallet, в бета-версии | [The Zallet Book](https://zcash.github.io/zallet/) |
| Серверы лёгкого кошелька | Несколько вариантов | [Lightwallet page](https://zechub.wiki/zcash-tech/lightwallet-nodes) |
| Библиотеки кошельков | Крейты librustzcash | [librustzcash](https://github.com/zcash/librustzcash) |
| Мобильные устройства | Android и SDK для iOS | [Android](https://github.com/zcash/zcash-android-wallet-sdk), [iOS](https://github.com/zcash/zcash-swift-wallet-sdk) |
| Спецификация | Спецификация протокола и ZIP | [zips.z.cash](https://zips.z.cash) |

## Узлы

Узел проверяет консенсус и хранит цепочку. Есть две активно разрабатываемые реализации.

[Zebra](/zcash-tech/zebra-full-node) — это узел Zcash Foundation, написанный на Rust; именно его предполагает большинство современных руководств. [The Zebra Book](https://zebra.zfnd.org/) описывает его установку и запуск, а [репозиторий](https://github.com/ZcashFoundation/zebra) — место, где ведётся разработка.

[Zakura](/zcash-tech/zakura-node) — более новый узел, описываемый авторами как «совместимый с консенсусом полный узел Zcash, созданный для масштабирования», с более быстрой синхронизацией, отсечением блоков и режимом совместимости с zcashd. Его возглавляют сооснователь Zcash Sean Bowe и Дев Оджха. Это ПО с открытым исходным кодом под лицензией Apache 2.0 в [zakura-core/zakura](https://github.com/zakura-core/zakura).

У ZecHub есть страница [Полные узлы](/zcash-tech/full-nodes), посвящённая компромиссам между ними.

## Кошелёк полного узла

zcashd включал кошелёк вместе с узлом. Этот кошелёк больше не существует, и [Zallet](https://github.com/zcash/zallet) пришёл ему на смену. The Zallet Book описывает его как «кошелёк Zcash полного узла, написанный на Rust», который «создаётся в качестве замены кошельку zcashd».

Перед тем как полагаться на него, прочитайте предупреждение о безопасности. Zallet находится в бета-версии, «не прошёл полной проверки», в нём «в любое время могут произойти обратно несовместимые изменения, требующие удалить и заново создать ваш кошелёк Zallet», и ещё не все методы zcashd RPC были перенесены.

Если вы переносите существующую настройку, у ZecHub есть [руководство по миграции с zcashd на Zebra и Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) и [краткая справка по Zallet](/using-zcash/zallet-quick-reference-guide).

## Серверы лёгких кошельков

Большинство кошельков не запускают узел. Они обращаются к серверу, который хранит цепочку и возвращает её компактное представление.

[lightwalletd](https://github.com/zcash/lightwalletd) — исходный сервис, написанный на Go и описываемый как «бэкенд-сервис, предоставляющий эффективный по пропускной способности интерфейс к блокчейну Zcash». [Zaino](/zcash-tech/zaino) — более новый индексатор, написанный на Rust; он читает данные с полного валидатора, а не хранит собственную копию цепочки.

Документация [Протокола лёгкого клиента](https://zcash.readthedocs.io/en/latest/lightwalletd/index.html) описывает сам протокол. Страница [Узлы лёгких кошельков](/zcash-tech/lightwallet-nodes) рассказывает, что эти серверы могут и не могут видеть о пользователе; это важно понять перед выбором сервера.

## Разработка кошелька

Большая часть работы над кошельками ведётся в крейтах Rust из [librustzcash](https://github.com/zcash/librustzcash), на которых основаны мобильные SDK и несколько настольных кошельков. Каждый крейт документирован на [docs.rs](https://docs.rs).

| Крейт | Для чего он нужен |
|:--|:--|
| zcash_client_backend | «API для создания защищённых лёгких клиентов Zcash», включая синхронизацию и формирование транзакций |
| zcash_client_sqlite | «Лёгкий клиент Zcash на основе SQLite», слой хранения для указанного выше |
| zcash_keys | «Управление ключами и адресами Zcash» |
| zcash_primitives | «Реализации примитивов Zcash на Rust» |
| zcash_protocol | «Сетевые константы протокола Zcash и типы значений» |
| orchard | «Протокол защищённых транзакций Orchard» |
| sapling-crypto | «Криптографическая библиотека для Zcash Sapling» |
| pczt | «Инструменты для работы с частично созданными транзакциями Zcash», используемые для подписания на аппаратных кошельках и нескольких устройствах |
| zip321 | URI запросов платежей, как определено в ZIP 321 |

Для мобильных устройств [Android SDK](https://github.com/zcash/zcash-android-wallet-sdk) и [iOS SDK](https://github.com/zcash/zcash-swift-wallet-sdk) оборачивают эти библиотеки. Репозиторий iOS ранее назывался ZcashLightClientKit, поэтому в старых ссылках и статьях используется это имя.

## Спецификация и криптография

[Спецификация протокола](https://zips.z.cash/protocol/protocol.pdf) является авторитетным источником о работе Zcash, включая [кодировки адресов и ключей](https://zips.z.cash/protocol/protocol.pdf#5.6%20Encodings%20of%20Addresses%20and%20Keys).

[ZIP](https://zips.z.cash) — место, где предлагаются и определяются изменения, а индекс показывает, какие из них являются черновиками, а какие — окончательными. Изменения консенсуса выпускаются в обновлениях сети, и ZecHub отслеживает их на странице [Обновления сети](/start-here/network-upgrades).

Чтобы разобраться в лежащей в основе криптографии, прочитайте [The halo2 Book](https://zcash.github.io/halo2/index.html) и [The Orchard Book](https://zcash.github.io/orchard/), а также документацию к крейтам [halo2](https://docs.rs/halo2_proofs/latest/halo2_proofs/) и [orchard](https://docs.rs/orchard/latest/orchard/). [The FROST Book](https://frost.zfnd.org/) описывает пороговые подписи, а у ZecHub есть страница [FROST](/zcash-tech/frost).

## Тестнет

Тестнет — отдельная цепочка с монетами без стоимости, называемыми TAZ. И Zebra, и Zakura могут работать с ним, а [руководство по тестнету](https://zechub.wiki/using-zcash/testnet) описывает настройку узла.

[testnet.zecblock.com](https://testnet.zecblock.com/) — работающий обозреватель блоков тестнета от ZecBlock (ранее CipherScan), с аналогом основной сети по адресу [zecblock.com](https://zecblock.com/). Его [REST API](https://api.testnet.cipherscan.app/api/blocks) для тестнета и конечная точка lightwalletd (`lightwalletd.testnet.cipherscan.app:443`) указаны в файле [ZecBlock README](https://github.com/Kenbak/zecblock#testnet).

См. страницу «Краны», чтобы получить TAZ: [здесь](https://zechub.wiki/using-zcash/faucets)

## Другие инструменты, упомянутые разработчиками

[Arti](https://docs.rs/arti/latest/arti/) — реализация Tor на Rust, используемая zcash_client_backend для маршрутизации трафика кошелька. [Tailscale](https://github.com/tailscale/tailscale) часто упоминается для подключения к узлу, который вы запускаете самостоятельно. [warp2](https://github.com/hhanh00/warp2) — быстрая реализация синхронизации от Hanh, хотя она не обновлялась с 2023 года.

Если вы разрабатываете с помощью агента для программирования на основе ИИ, [Zcash Agent Skills](/guides/zcash-agent-skills) содержит сведения о zcash-skills от Zcash Labs: заметки о текущем стеке (Zakura, Ironwood, лёгкие клиенты, zcash.js), которые агент читает перед написанием кода. Сверьте указанные в них даты проверки со страницами обновлений сети.

[zcash-tex-vectors](https://github.com/cryppit/zcash-tex-vectors) содержит ZIP 320 тестовых векторов адресов TEX, включая некорректные входные данные, которые парсеры обрабатывают неправильно, а также эталонный кодек (MIT).

## Сообщество и события

[Zcash R&D Discord](https://discord.gg/6AK7keWFaK) — место обсуждения разработки протокола и кошельков, а [Форум сообщества Zcash](https://forum.zcashcommunity.com/) содержит более развёрнутые предложения и темы поддержки.

Результаты недавних хакатонов хорошо показывают, что создают люди: [ZecHub 2024](https://x.com/ZecHub/status/1845212469809033489), [ZecHub 2025](https://x.com/ZecHub/status/1975565960661635283) и [Zypherpunk Hackathon 2025](https://forum.zcashcommunity.com/t/zypherpunk-hackathon-winners/53985).

## Устаревшие ресурсы

Сохранены, поскольку на них ссылаются старые статьи и поскольку они всё ещё служат справочником о поведении выведенного из эксплуатации узла. Не начинайте с них.

[The zcashd Book](https://zcash.github.io/zcash/) и [справочник zcashd RPC](https://zcash.github.io/rpc/) документируют ПО, достигшее [конца жизненного цикла](https://zcash.github.io/zcash/user/end-of-life.html) в июле 2026 года. Репозиторий [zcash/zcash](https://github.com/zcash/zcash) архивирован.

Если у вас есть ресурс, который стоит добавить, или вы заметили здесь устаревшую информацию, откройте issue или pull request. У команд не всегда есть возможность поддерживать всё в актуальном состоянии, и информация о том, с чем вы столкнулись, помогает направлять разработку руководств.

**Последнее обновление:** декабрь 2026 года
