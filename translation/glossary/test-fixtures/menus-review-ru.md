# ZecHub glossary review: Russian (`ru`)

Glossary version 2. Kit: ui.

**Как заполнять**
- **Столбец ✅:** напишите `OK`, если указанный перевод верен, `keep English`, чтобы оставить английское слово, или ваш вариант перевода. Один вариант в ячейке. Оставьте ячейку пустой, если не уверены. Не изменяйте столбец ID.
- **Столбец Notes (важно):** для каждой строки, которую вы меняете или помечаете `keep English`, своими словами коротко объясните причину, например «так говорят на местных биржах и в кошельках» или «это слово означает почтовый адрес». Пишите в Notes и тогда, когда правильное слово зависит от контекста (глагол или существительное, меню или страница), или если строка непонятна. Изменения без пояснения могут быть не приняты.

**How to fill in**

- **✅ column:** write `OK` if the shown rendering is right, `keep English` to keep the English word, or the rendering you would use. One rendering per cell. Leave it empty if you are not sure. Do not edit the ID column.
- **Notes column (important):** for every row you change or mark `keep English`, write one short line in your own words saying why, for example "this is what local exchanges and wallets use" or "this word means a street address". Also use Notes when the right word depends on the context (verb or noun, menu or page), or when a row is unclear. Changes without a note may not be accepted.

Names that stay in English in every language (brands, products, programmes) are not in these tables; they are listed in `translation/protected-terms.json`.

**Draft refresh: 2026-11-21 — no native approval implied.** Website snapshot: `264384e3212a0cda9c0b9f773ea4d4193e03b9dd`. Original row numbers and IDs are retained for reviews already in progress. Added rows use a continuation of the numbering; reply by ID where possible. Newly added rows show the actual current display separately from the proposal. Prefilled context in Notes is steward guidance, not a reviewer answer. A reviewed proposal does not change hardcoded UI text automatically.

## Conflicts to decide first

No conflicts.

## Top menu (header) and its submenus
(`navigation`: 73 labels)

| # | ID | English | Russian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | navigation.wallets | Wallets | Кошельки | OK |  |
| 2 | navigation.guides | Guides | Руководства | OK |  |
| 3 | navigation.tutorials | Tutorials | Учебные материалы | OK |  |
| 4 | navigation.governance | Governance | Правительство | Управление | Имеется в виду управление протоколом и решениями сообщества, а не государственное правительство. |
| 5 | navigation.visualizer | Visualizer | Иллюстратор | Визуализатор | Это интерактивный инструмент визуализации данных, а не «иллюстратор». |
| 6 | navigation.dao | DAO | DAO | OK | Устоявшаяся аббревиатура, в русскоязычном криптосообществе обычно оставляют DAO. |
| 7 | navigation.newsletter | Newsletter | Рассылка | Дайджест | Ссылка ведёт на новостной дайджест ZecHub; «Дайджест» звучит естественнее и единообразно во всех меню. |
| 8 | navigation.donate | Donate | Пожертвовать | OK |  |
| 9 | navigation.explore | Explore | Исследуйте | Все разделы | Пункт открывает общий каталог разделов /explore; повелительное «Исследуйте» звучит как машинный перевод. |
| 10 | navigation.developers | Developers | Разработчики | OK |  |
| 11 | navigation.community | Community | Сообщество | OK |  |
| 12 | navigation.contribute | Contribute | Внести вклад | OK |  |
| 13 | navigation.dashboard | Dashboard | Панель управления | Статистика | Здесь графики и метрики сети, а не админка («Панель управления»); плюс для верхней шапки нужно короткое слово. |
| 14 | navigation.more | More | Ещё | OK |  |
| 15 | navigation.usingZcash.label | Use Zcash | Использовать Zcash | Использование Zcash | Название раздела с руководствами; совпадает с подменю и звучит естественнее инфинитива «Использовать». |
| 16 | navigation.usingZcash.buyingZec | Buying ZEC | Покупка ZEC | OK |  |
| 17 | navigation.usingZcash.faucets | Faucets | Краны | OK |  |
| 18 | navigation.usingZcash.wallets | Wallets | Кошельки | OK |  |
| 19 | navigation.usingZcash.exchanges | Exchanges | Биржи | OK |  |
| 20 | navigation.usingZcash.blockExplorers | Block Explorers | Обозреватели блоков | OK |  |
| 21 | navigation.usingZcash.shieldedPools | Shielded Pools | Защищённые пулы | OK | Согласовано с глоссарием: shielded — «защищённый». |
| 22 | navigation.usingZcash.transparentExchangeAddresses | Transparent Exchange Addresses | Прозрачные адреса бирж | OK | Имеются в виду публичные t-адреса, которые используют биржи. |
| 23 | navigation.usingZcash.transactions | Transactions | Транзакции | OK |  |
| 24 | navigation.usingZcash.memos | Memos | Мемо | Сообщения (memo) | Понятная подпись в меню для новичков: сразу ясно, что речь о приватных сообщениях в поле memo. |
| 25 | navigation.usingZcash.mobileTopUps | Mobile Top Ups | Пополнение мобильного | Пополнение телефона | Естественная русская формулировка вместо обрезанного «Пополнение мобильного». |
| 26 | navigation.usingZcash.paymentRequestUris | Payment Request URIs | URI запросов на оплату | OK |  |
| 27 | navigation.usingZcash.paymentProcessors | Payment Processors | Платёжные процессоры | Платёжные сервисы | «Платёжные процессоры» звучит как калька с железа; по-русски такие сервисы для приёма оплат называют платёжными сервисами. |
| 28 | navigation.usingZcash.recoveringFunds | Recovering Funds | Возврат средств | Восстановление доступа к средствам | «Возврат средств» по-русски означает рефанд (возврат оплаты), а статья про восстановление кошелька и доступа к монетам. |
| 29 | navigation.usingZcash.tools | Tools | Инструменты | OK |  |
| 30 | navigation.usingZcash.useCases | Use Cases | Сценарии использования | OK |  |
| 31 | navigation.usingZcash.useCasesSubmenu.startHere | Start Here | Начните здесь | OK |  |
| 32 | navigation.usingZcash.useCasesSubmenu.acceptPayments | Accept Payments | Принимайте платежи | Приём платежей | Единое короткое название раздела для продавцов, без разброса между «Принимайте» и «Принимать». |
| 33 | navigation.usingZcash.useCasesSubmenu.freelancePrivacy | Freelance Privacy | Конфиденциальность для фрилансеров | Приватность для фрилансеров | Приводим к единому термину «приватность» по всему меню и глоссарию. |
| 34 | navigation.usingZcash.useCasesSubmenu.journalistPrivacy | Journalist Privacy | Конфиденциальность для журналистов | Приватность для журналистов | Приводим к единому термину «приватность» по всему меню и глоссарию. |
| 35 | navigation.usingZcash.useCasesSubmenu.keepingRecords | Keeping Records | Ведение записей | Учёт операций | Статья про финансовый учёт, счета и отчётность в ZEC, а не просто «ведение записей». |
| 36 | navigation.usingZcash.useCasesSubmenu.privateCommunityTreasury | Private Community Treasury | Приватное казначейство сообщества | Приватная казна сообщества | «Казна» точнее и живее канцелярского «казначейства», когда речь об общем фонде сообщества. |
| 37 | navigation.usingZcash.useCasesSubmenu.donations | Donations | Пожертвования | OK |  |
| 38 | navigation.usingZcash.useCasesSubmenu.sendMoneyPrivately | Send Money Privately | Отправляйте деньги конфиденциально | Приватные переводы | Короткое и естественное название пункта меню вместо громоздкого «Отправляйте деньги конфиденциально». |
| 39 | navigation.zcashCommunity.label | Ecosystem | Экосистема | OK |  |
| 40 | navigation.zcashCommunity.communityBlogs | Community Blogs | Блоги сообщества | OK |  |
| 41 | navigation.zcashCommunity.communityLinks | Community Links | Ссылки сообщества | OK |  |
| 42 | navigation.zcashCommunity.communityForum | Community Forum | Форум сообщества | OK |  |
| 43 | navigation.zcashCommunity.communityProjects | Community Projects | Проекты сообщества | OK |  |
| 44 | navigation.zcashCommunity.zcashMedia | Zcash Media | Медиа Zcash | OK |  |
| 45 | navigation.zcashCommunity.zcashPodcasts | Zcash Podcasts | Подкасты Zcash | OK |  |
| 46 | navigation.zcashCommunity.ecosystemSecurity | Zcash Ecosystem Security | Безопасность экосистемы Zcash | OK |  |
| 47 | navigation.zcashCommunity.cypherpunkZeroNFT | Cypherpunk Zero NFT | Cypherpunk Zero NFT | OK | Название проекта, оставляем на английском. |
| 48 | navigation.zcashCommunity.zconArchive | Zcon Archive | Архив Zcon | OK |  |
| 49 | navigation.organizations.label | Organizations | Организации | OK |  |
| 50 | navigation.organizations.brand | Brand | Бренд | OK |  |
| 51 | navigation.organizations.coinholderDirectedRetroactiveGrants | CoinHolder Directed Retroactive Grants | Ретроактивные гранты, направляемые CoinHolder | Ретроактивные гранты по решению держателей ZEC | CoinHolder — не название компании, а держатели монет ZEC, которые голосуют за гранты. |
| 52 | navigation.guidesSubmenu.zgoPaymentProcessor | Zgo Payment Processor | Платежный процессор Zgo | Платёжный сервис ZGo | Сохраняем официальное написание ZGo и общий термин «платёжный сервис». |
| 53 | navigation.guidesSubmenu.free2zLive | Free2z Live | Free2z Live | Прямые трансляции на Free2Z | Статья посвящена стримам на платформе Free2Z; официальное написание — Free2Z. |
| 54 | navigation.guidesSubmenu.nymVpn | Nym VPN | Nym VPN | OK | Название продукта, оставляем на английском. |
| 55 | navigation.guidesSubmenu.usingZecInDefi | Using ZEC in DeFi | Использование ZEC в DeFi | OK |  |
| 56 | navigation.guidesSubmenu.usingZecPrivately | Using ZEC Privately | Приватное использование ZEC | OK |  |
| 57 | navigation.guidesSubmenu.raspberryPiZcashdNode | Raspberry Pi Zcashd Node | Узел Raspberry Pi Zcashd | Узел zcashd на Raspberry Pi | zcashd — это программа узла (пишется со строчной), а Raspberry Pi — устройство, на котором она работает. |
| 58 | navigation.guidesSubmenu.raspberryPi5ZebraLightwalletdZingo | Raspberry pi5 Zebra Lightwalletd Zingo | Raspberry pi5 Zebra Lightwalletd Zingo | Zebra, lightwalletd и Zingo на Raspberry Pi 5 | Понятный русский порядок слов с точным написанием lightwalletd и Raspberry Pi 5. |
| 59 | navigation.guidesSubmenu.raspberryPiZebraNode | Raspberry Pi Zebra Node | Узел Raspberry Pi Zebra | Узел Zebra на Raspberry Pi | Zebra — это ПО узла, запускаемое на Raspberry Pi, а не часть названия платы. |
| 60 | navigation.guidesSubmenu.akashNetwork | Akash Network | Akash Network | OK | Название сети, оставляем на английском. |
| 61 | navigation.guidesSubmenu.avalancheRedbridge | Avalanche RedBridge | Avalanche RedBridge | OK | Название продукта, оставляем на английском. |
| 62 | navigation.guidesSubmenu.zkoolMultisig | Zkool Multisig | Zkool Multisig | Мультиподпись в Zkool | Переводим описательное слово multisig, сохраняя название кошелька Zkool. |
| 63 | navigation.guidesSubmenu.ywalletFrostDemo | Ywallet FROST Demo | Демо Ywallet FROST | Демонстрация FROST в YWallet | Точнее передаёт смысл: показ пороговых подписей FROST внутри кошелька YWallet. |
| 64 | navigation.guidesSubmenu.blockchainExplorers | Blockchain Explorers | Обозреватели блокчейна | OK |  |
| 65 | navigation.guidesSubmenu.btcPayServerPlugin | BTCPayServer Plugin | Плагин BTCPayServer | Плагин для BTCPay Server | Официальное название продукта пишется с пробелом — BTCPay Server. |
| 66 | navigation.guidesSubmenu.visualizingZcashNetwork | Visualizing the Zcash Network | Визуализация сети Zcash | OK |  |
| 67 | navigation.guidesSubmenu.visualizingZcashAddresses | Visualizing Zcash Addresses | Визуализация адресов Zcash | OK |  |
| 68 | navigation.guidesSubmenu.zcashImprovementProposals | Zcash Improvement Proposals | Zcash Improvement Proposals | Предложения по улучшению Zcash | Переводим общепонятное название процесса так же, как в подменю. |
| 69 | navigation.guidesSubmenu.zingolibAndZainoTutorial | Zingolib and Zaino Tutorial | Учебник по Zingolib и Zaino | Руководство по Zingolib и Zaino | Это практическое руководство, а не школьный «учебник»; совпадает с названием страницы. |
| 70 | navigation.guidesSubmenu.zenithInstallation | Zenith Installation | Установка Zenith | OK |  |
| 71 | navigation.guidesSubmenu.zeroKnowledgeVsDecoys | Zero Knowledge vs Decoy Systems | Нулевое разглашение против систем-обманок | Доказательства с нулевым разглашением и системы с выходами-приманками | «Системы-обманки» искажает смысл: decoy-выходы — это настоящие чужие выходы для маскировки траты, а не подделки. Совпадает с заголовком статьи. |
| 72 | navigation.overview | Overview | Обзор | OK |  |
| 73 | navigation.shop | Shop | Магазин | OK |  |

## Submenu entries (page names in the menus)
(`menuLabels`: 81 labels)

| # | ID | English | Russian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | menuLabels.Accept Payments | Accept Payments | Принимать платежи | Приём платежей | Единая формулировка с верхним меню, без инфинитива «Принимать». |
| 2 | menuLabels.Akash Network Zebra | Zebra on Akash | Akash Network Zebra | Zebra в сети Akash | Руководство по запуску узла Zebra в сети Akash; прежний вариант остался без перевода. |
| 3 | menuLabels.Avalanche RedBridge | Avalanche RedBridge | Avalanche RedBridge | OK | Название продукта, оставляем на английском. |
| 4 | menuLabels.BTCPayServer Zcash Plugin | BTCPayServer Zcash Plugin | Плагин Zcash для BTCPayServer | Плагин Zcash для BTCPay Server | Используем официальное написание BTCPay Server с пробелом. |
| 5 | menuLabels.Blockchain Explorers | Blockchain Explorers | Обозреватели блокчейна | OK |  |
| 6 | menuLabels.Brand | Brand | Бренд | OK |  |
| 7 | menuLabels.Buying ZEC | Buying ZEC | Покупка ZEC | OK |  |
| 8 | menuLabels.Community Blogs | Community Blogs | Блоги сообщества | OK |  |
| 9 | menuLabels.Community Forum | Community Forum | Форум сообщества | OK |  |
| 10 | menuLabels.Community Links | Community Links | Ссылки сообщества | OK |  |
| 11 | menuLabels.Community Projects | Community Projects | Проекты сообщества | OK |  |
| 12 | menuLabels.Contribute | Contribute | Внести вклад | OK |  |
| 13 | menuLabels.Cypherpunk Zero NFT | Cypherpunk Zero NFT | Cypherpunk Zero NFT | OK | Название проекта, оставляем на английском. |
| 14 | menuLabels.DAO | DAO | DAO | OK | Устоявшаяся аббревиатура, в русскоязычном криптосообществе обычно оставляют DAO. |
| 15 | menuLabels.Developers | Developers | Разработчики | OK |  |
| 16 | menuLabels.Donations | Donations | Пожертвования | OK |  |
| 17 | menuLabels.Exchanges | Exchanges | Биржи | OK |  |
| 18 | menuLabels.Extras | Extras | Дополнительно | OK |  |
| 19 | menuLabels.Faucets | Faucets | Краны | OK |  |
| 20 | menuLabels.Free2z Live | Free2z Live | Free2z Live | Прямые трансляции на Free2Z | Речь о стримах на платформе Free2Z; используем официальное написание Free2Z. |
| 21 | menuLabels.Freelance Privacy | Freelance Privacy | Freelance Privacy | Приватность для фрилансеров | Переводим оставшийся английский заголовок и держим единый термин «приватность». |
| 22 | menuLabels.Governance | Governance | Управление | OK |  |
| 23 | menuLabels.Guides | Guides | Руководства | OK |  |
| 24 | menuLabels.How to Participate | How to Participate | Как участвовать | OK |  |
| 25 | menuLabels.Journalist Privacy | Journalist Privacy | Конфиденциальность журналов | Приватность для журналистов | «Конфиденциальность журналов» — грубая ошибка: journalist — журналист, а не журнал. |
| 26 | menuLabels.Keeping Records | Keeping Records | Ведение записей | Учёт операций | Речь о финансовом учёте и отчётности, а не о простых «записях». |
| 27 | menuLabels.Memos | Memos | Заметки | Сообщения (memo) | «Заметки» путает мемо с блокнотом; в меню новичку сразу понятно «Сообщения (memo)». |
| 28 | menuLabels.Mobile Top Ups | Mobile Top Ups | Пополнение мобильного | Пополнение телефона | Естественная и полная русская формулировка вместо «Пополнение мобильного». |
| 29 | menuLabels.Newsletter | Newsletter | Новостная рассылка | Дайджест | Короткое и единое название для дайджеста новостей ZecHub во всех меню. |
| 30 | menuLabels.Nym VPN | Nym VPN | Nym VPN | OK | Название продукта, оставляем на английском. |
| 31 | menuLabels.Payment Processors | Payment Processors | Платёжные процессоры | Платёжные сервисы | Избегаем буквальной кальки «процессоры» для платёжных сервисов. |
| 32 | menuLabels.Payment Request URIs | Payment Request URIs | URI запросов на оплату | OK |  |
| 33 | menuLabels.Podcast | Podcast | Подкаст | OK |  |
| 34 | menuLabels.Private Community Treasury | Private Community Treasury | Частное общественное казначейство | Приватная казна сообщества | «Частное общественное казначейство» — оксюморон из-за буквального перевода private и treasury; речь о приватной казне сообщества. |
| 35 | menuLabels.Raspberry Pi 4 Full Node | Zebra + Zallet on Raspberry Pi 4 | Полный узел Raspberry Pi 4 | Zebra и Zallet на Raspberry Pi 4 | Английский пункт прямо называет Zebra и Zallet; старый перевод их потерял. |
| 36 | menuLabels.Raspberry pi 4 Zebra Node | Zebra on Raspberry Pi 4 | Узел Zebra на Raspberry Pi 4 | OK |  |
| 37 | menuLabels.Raspberry pi5 Zebra Lightwalletd Zingo | Zebra stack on Raspberry Pi 5 | Raspberry pi5 Zebra Lightwalletd Zingo | Zebra, lightwalletd и Zingo на Raspberry Pi 5 | Понятный русский заголовок с точным написанием названий программ и платы. |
| 38 | menuLabels.Recovering Funds | Recovering Funds | Восстановление средств | Восстановление доступа к средствам | Речь о восстановлении доступа к кошельку по ключам или сид-фразе, а не о возврате денег. |
| 39 | menuLabels.Research | Research | Исследования | OK |  |
| 40 | menuLabels.Send Money Privately | Send Money Privately | Отправляйте деньги конфиденциально | Приватные переводы | Короткое и естественное название пункта меню. |
| 41 | menuLabels.Shielded Pools | Shielded Pools | Shielded Pools | Защищённые пулы | Переводим так же, как в верхнем меню и глоссарии. |
| 42 | menuLabels.Sitemap | Sitemap | Карта сайта | OK |  |
| 43 | menuLabels.Start Here | Start Here | Начните здесь | OK |  |
| 44 | menuLabels.Store | Store | Магазин | OK |  |
| 45 | menuLabels.Tools | Tools | Инструменты | OK |  |
| 46 | menuLabels.Transactions | Transactions | Транзакции | OK |  |
| 47 | menuLabels.Transparent Exchange Addresses | Transparent Exchange Addresses | Прозрачные адреса бирж | OK | Публичные t-адреса, используемые биржами. |
| 48 | menuLabels.Tutorials | Tutorials | Руководства | Учебные материалы | Отделяем раздел Tutorials от Guides («Руководства»), чтобы не было двух одинаковых пунктов. |
| 49 | menuLabels.Use Cases | Use Cases | Сценарии использования | OK |  |
| 50 | menuLabels.Using ZEC Privately | Using ZEC Privately | Приватное использование ZEC | OK |  |
| 51 | menuLabels.Using ZEC in DeFi | Using ZEC in DeFi | Использование ZEC в DeFi | OK |  |
| 52 | menuLabels.Using Zcash | Using Zcash | Использование Zcash | OK |  |
| 53 | menuLabels.Visual Identity | Visual Identity | Визуальная идентичность | Фирменный стиль | Естественный русский термин для гайдлайнов бренда и логотипов вместо кальки «Визуальная идентичность». |
| 54 | menuLabels.Visualizer | Visualizer | Визуализатор | OK |  |
| 55 | menuLabels.Visualizing Zcash Addresses | Visualizing Zcash Addresses | Визуализация адресов Zcash | OK |  |
| 56 | menuLabels.Visualizing the Zcash Network | Visualizing the Zcash Network | Визуализация сети Zcash | OK |  |
| 57 | menuLabels.Wallets | Wallets | Кошельки | OK |  |
| 58 | menuLabels.Ywallet FROST Demo | Ywallet FROST Demo | Демонстрация Ywallet FROST | Демонстрация FROST в YWallet | Исправляем написание YWallet и порядок слов. |
| 59 | menuLabels.ZIPs & Grants | ZIPs & Grants | ZIP и гранты | OK |  |
| 60 | menuLabels.Zcash Community | Zcash Community | Сообщество Zcash | OK |  |
| 61 | menuLabels.Zcash Ecosystem Security | Zcash Ecosystem Security | Безопасность экосистемы Zcash | OK |  |
| 62 | menuLabels.Zcash Governance | Zcash Governance | Управление Zcash | OK |  |
| 63 | menuLabels.Zcash Improvement Proposals | Zcash Improvement Proposals | Предложения по улучшению Zcash | OK |  |
| 64 | menuLabels.Zcash Media | Zcash Media | Медиа Zcash | OK |  |
| 65 | menuLabels.Zcash Organizations | Zcash Organizations | Организации Zcash | OK |  |
| 66 | menuLabels.Zcash Podcasts | Zcash Podcasts | Подкасты Zcash | OK |  |
| 67 | menuLabels.Zcon Archive | Zcon Archive | Архив Zcon | OK |  |
| 68 | menuLabels.Zcon Vozes Archive | Zcon Vozes Archive | Архив Zcon Vozes | OK |  |
| 69 | menuLabels.Zenith Installation | Zenith Installation | Установка Zenith | OK |  |
| 70 | menuLabels.Zero-Knowledge vs Decoys | Zero-Knowledge vs Decoys | Нулевое разглашение против приманок | Доказательства с нулевым разглашением и системы с выходами-приманками | Точнее и понятнее буквального «против приманок»; совпадает с заголовком русской статьи. |
| 71 | menuLabels.Zgo Payment Processor | Zgo Payment Processor | Платёжный процессор Zgo | Платёжный сервис ZGo | Единый термин «платёжный сервис» и официальное написание ZGo. |
| 72 | menuLabels.Zingolib and Zaino Tutorial | Zingolib and Zaino Tutorial | Руководство по Zingolib и Zaino | OK |  |
| 73 | menuLabels.Zkool Multisig | Zkool Multisig | Мультиподпись Zkool | Мультиподпись в Zkool | С предлогом «в» звучит естественнее по-русски. |
| 74 | menuLabels.Custodial Exchanges | Custodial Exchanges | Кастодиальные биржи | OK | Кастодиальные биржи — площадки, которые сами хранят ключи пользователей. |
| 75 | menuLabels.Zcash Use Cases | Zcash Use Cases | Сценарии использования Zcash | OK |  |
| 76 | menuLabels.Zcash Tech | Zcash Tech | Технологии Zcash | OK |  |
| 77 | menuLabels.Privacy Tools | Privacy Tools | Инструменты конфиденциальности | Инструменты приватности | Приводим к единому термину «приватность» по всему сайту. |
| 78 | menuLabels.Glossary & FAQ's | Glossary & FAQ's | Глоссарий и FAQ's | Глоссарий и частые вопросы | Убираем непереведённое FAQ's с лишним апострофом и делаем пункт компактным. |
| 79 | menuLabels.Pay for AI | Pay for AI | Оплата ИИ | Оплата ИИ-сервисов | Статья про оплату ИИ-сервисов за ZEC, а не покупку самого ИИ. |
| 80 | menuLabels.Community Building | Community Building | Community Building | Развитие сообщества | Переводим оставшийся английский пункт естественным русским выражением. |
| 81 | menuLabels.Nym Mixnet Wallet Setup | Nym Mixnet Wallet Setup | Nym Mixnet Wallet Setup | Настройка кошелька для микснета Nym | Переводим английский заголовок: речь о настройке трафика Zcash-кошелька через микснет Nym. |

## Yellow coin menu (bottom right)
(`exploreMenu`: 15 labels)

| # | ID | English | Russian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | exploreMenu.Full Explore | Full Explore | Полное исследование | Все разделы | «Полное исследование» — буквальная калька; кнопка ведёт в общий список разделов /explore. |
| 2 | exploreMenu.Start Here | Start Here | Начните здесь | OK |  |
| 3 | exploreMenu.Tutorials | Tutorials | Учебные материалы | OK |  |
| 4 | exploreMenu.Using Zcash | Using Zcash | Использование Zcash | OK |  |
| 5 | exploreMenu.Guides | Guides | Руководства | OK |  |
| 6 | exploreMenu.Zcash Tech | Zcash Tech | Технологии Zcash | OK |  |
| 7 | exploreMenu.Zcash Organizations | Zcash Organizations | Организации Zcash | OK |  |
| 8 | exploreMenu.Zcash Community | Zcash Community | Сообщество Zcash | OK |  |
| 9 | exploreMenu.Privacy Tools | Privacy Tools | Инструменты конфиденциальности | Инструменты приватности | Согласовано с остальными меню и глоссарием. |
| 10 | exploreMenu.Research | Research | Исследования | OK |  |
| 11 | exploreMenu.Glossary & FAQs | Glossary & FAQs | Глоссарий и часто задаваемые вопросы | Глоссарий и частые вопросы | Короче и совпадает с аналогичным пунктом в основном меню. |
| 12 | exploreMenu.Contribute | Contribute | Внести вклад | OK |  |
| 13 | exploreMenu.For Forks & Maintainers | For Forks & Maintainers | Для форков и сопровождающих | Для авторов форков и сопровождающих | Раздел адресован людям, которые делают и поддерживают форки, а не самим форкам. |
| 14 | exploreMenu.Fork zechub-wiki | Fork zechub-wiki | Форк zechub-wiki | OK | Ссылка ведёт на репозиторий GitHub, где можно сделать форк. |
| 15 | exploreMenu.Fork zechub | Fork zechub | Форк zechub | OK | Ссылка ведёт на репозиторий GitHub, где можно сделать форк. |

## Side menu on article pages
(`sideMenu`: 2 labels)

| # | ID | English | Russian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | sideMenu.navigation | Navigation | Навигация | OK |  |
| 2 | sideMenu.explore | Explore | Обзор | Все разделы | Открывает каталог разделов; приводим к единому названию с верхним меню. |

## New or previously missing dictionary menu rows
(`frontend`: 69 labels)

| # | ID | English | Displayed now | Proposed | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|---|
| 172 | menuLabels.Use Zcash | Use Zcash | Использовать Zcash | Использовать Zcash | Использование Zcash | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Название раздела — используем ту же формулировку, что и в верхнем меню. |
| 173 | menuLabels.Block Explorers | Block Explorers | Обозреватели блоков | Обозреватели блоков | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 174 | menuLabels.Ecosystem | Ecosystem | Экосистема | Экосистема | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 175 | menuLabels.Raspberry Pi Zcashd Node | Raspberry Pi Zcashd Node | Узел Zcashd на Raspberry Pi | Узел Zcashd на Raspberry Pi | Узел zcashd на Raspberry Pi | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Сохраняем официальное написание демона zcashd со строчной буквы. |
| 176 | menuLabels.Raspberry Pi Zebra Node | Raspberry Pi Zebra Node | Узел Zebra на Raspberry Pi | Узел Zebra на Raspberry Pi | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 177 | menuLabels.Zero Knowledge vs Decoy Systems | Zero Knowledge vs Decoy Systems | Нулевое разглашение против систем-приманок | Нулевое разглашение против систем-приманок | Доказательства с нулевым разглашением и системы с выходами-приманками | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Согласовано с заголовком статьи и другими меню; «выходы-приманки» точнее «систем-приманок». |
| 178 | menuLabels.Organizations | Organizations | Организации | Организации | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 179 | menuLabels.Zallet Quick Reference Guide | Zallet Quick Reference Guide | Zallet Quick Reference Guide | Zallet Quick Reference Guide | Краткий справочник по Zallet | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Переводим тип документа, оставляя название Zallet на английском. |
| 180 | menuLabels.Spend Zcash | Spend Zcash | Потратить Zcash | Потратить Zcash | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 181 | menuLabels.Places to Spend ZEC | Places to Spend ZEC | Где потратить ZEC | Где потратить ZEC | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 182 | menuLabels.Free2Z Livestreaming | Free2Z Livestreaming | Free2Z Прямые трансляции | Free2Z Прямые трансляции | Прямые трансляции на Free2Z | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Естественный русский порядок слов с предлогом «на». |
| 183 | menuLabels.Hardened Zebrad | Hardened Zebrad | Защищённый Zebrad | Защищённый Zebrad | Усиление защиты zebrad | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). «Защищённый Zebrad» легко спутать с защищённым протоколом Zcash; статья про системный харденинг узла zebrad. |
| 184 | menuLabels.Migration Guide Zcashd To Zebrad Zallet | Migration Guide Zcashd To Zebrad Zallet | Руководство по миграции с Zcashd на Zebrad Zallet | Руководство по миграции с Zcashd на Zebrad Zallet | Переход с zcashd на zebrad и Zallet | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Ставим союз «и» между узлом и кошельком и правим регистр демонов zcashd и zebrad. |
| 185 | menuLabels.My First Zcash Workbook | My First Zcash Workbook | Моя первая рабочая тетрадь по Zcash | Моя первая рабочая тетрадь по Zcash | Рабочая тетрадь My First Zcash | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). My First Zcash — собственное название тетради, так звучит аккуратнее, чем буквальное «Моя первая…». |
| 186 | menuLabels.Verifying Zcash Releases | Verifying Zcash Releases | Проверка релизов Zcash | Проверка релизов Zcash | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 187 | menuLabels.Viewing Key Transaction Export | Viewing Key Transaction Export | Экспорт транзакций Viewing Key | Экспорт транзакций Viewing Key | Экспорт истории транзакций с ключом просмотра (Viewing Key) | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). «Экспорт транзакций Viewing Key» звучит двусмысленно; уточняем, что историю экспортируют с помощью ключа просмотра. |
| 188 | menuLabels.Brave Wallet Guide | Brave Wallet Guide | Руководство по Brave Wallet | Руководство по Brave Wallet | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 189 | menuLabels.Akash Network Zcashd | Akash Network Zcashd | Akash Network Zcashd | Akash Network Zcashd | zcashd в сети Akash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Переводим связку, сохраняя официальное написание zcashd и Akash. |
| 190 | menuLabels.CoinHolder Directed Retroactive Grants | CoinHolder Directed Retroactive Grants | Ретроактивные гранты, направляемые CoinHolder | Ретроактивные гранты, направляемые CoinHolder | Ретроактивные гранты по решению держателей ZEC | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). CoinHolder — не организация, а держатели ZEC, принимающие решения по грантам. |
| 191 | menuLabels.Browse all Use Zcash | Browse all Use Zcash | Browse all Use Zcash | Всё об использовании Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 192 | menuLabels.More orgs | More orgs | More orgs | Другие организации | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 193 | menuLabels.Browse all Guides | Browse all Guides | Browse all Guides | Все руководства | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 194 | menuLabels.Data | Data | Data | Data | Данные | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Обычный заголовок раздела, должен быть на русском. |
| 195 | menuLabels.Network | Network | Network | Сеть | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 196 | menuLabels.Ecosystem Dashboard | Ecosystem Dashboard | Ecosystem Dashboard | Ecosystem Dashboard | Статистика экосистемы | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Согласовано с переводом Dashboard как «Статистика». |
| 197 | menuLabels.Protocol Parameters | Protocol Parameters | Protocol Parameters | Protocol Parameters | Параметры протокола | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Переводим стандартный технический пункт меню. |
| 198 | menuLabels.All Visualizers | All Visualizers | All Visualizers | All Visualizers | Все визуализаторы | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Согласовано с глоссарием: visualizer — «визуализатор». |
| 199 | menuLabels.Network & Infrastructure | Network & Infrastructure | Network & Infrastructure | Сеть и инфраструктура | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 200 | menuLabels.Value Pools | Value Pools | Value Pools | Value Pools | Пулы средств | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Речь о пулах учёта монет в Zcash (прозрачном и защищённых), а не о пулах майнинга. |
| 201 | menuLabels.zk-SNARK Proofs | zk-SNARK Proofs | zk-SNARK Proofs | zk-SNARK Proofs | Доказательства zk-SNARK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Переводим слово proofs, сохраняя название схемы zk-SNARK. |
| 202 | menuLabels.Consensus | Consensus | Consensus | Консенсус | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 203 | menuLabels.Hash Function | Hash Function | Hash Function | Hash Function | Хеш-функция | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Стандартный русский криптографический термин. |
| 204 | menuLabels.Zcash Keys | Zcash Keys | Zcash Keys | Ключи Zcash | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 205 | menuLabels.Learn Zcash | Learn Zcash | Learn Zcash | Изучить Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 206 | menuLabels.Zcash Basics | Zcash Basics | Zcash Basics | Zcash Basics | Основы Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Переводим заголовок вводного раздела на русский. |
| 207 | menuLabels.Who Can See Your Payment? | Who Can See Your Payment? | Who Can See Your Payment? | Who Can See Your Payment? | Кто может видеть ваш платёж? | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Переводим вопрос для новичков, сохраняя вопросительную форму. |
| 208 | menuLabels.New User Guide | New User Guide | New User Guide | Руководство для новых пользователей | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 209 | menuLabels.Monetary Policy | Monetary Policy | Monetary Policy | Monetary Policy | Денежная политика | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Статья про эмиссию и правила выпуска ZEC. |
| 210 | menuLabels.How Zcash Is Organized | How Zcash Is Organized | How Zcash Is Organized | How Zcash Is Organized | Как организована экосистема Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Статья рассказывает об организациях и ролях в экосистеме, а не об устройстве кода. |
| 211 | menuLabels.Zcash Evolution | Zcash Evolution | Zcash Evolution | Zcash Evolution | Развитие Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Естественный перевод названия раздела об истории и развитии сети. |
| 212 | menuLabels.Crosslink Protocol | Crosslink Protocol | Crosslink Protocol | Crosslink Protocol | Протокол Crosslink | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Переводим «протокол», название Crosslink оставляем на английском. |
| 213 | menuLabels.Project Tachyon | Project Tachyon | Project Tachyon | Project Tachyon | Проект Tachyon | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Переводим «проект», название Tachyon оставляем на английском. |
| 214 | menuLabels.Zcash Library | Zcash Library | Zcash Library | Zcash Library | Справочник Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Страница представляет собой алфавитный глоссарий и справочник ресурсов, а не программную библиотеку. |
| 215 | menuLabels.FAQ | FAQ | FAQ | FAQ | Частые вопросы | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Короткий и понятный русский вариант для раздела FAQ. |
| 216 | menuLabels.Full Nodes | Full Nodes | Full Nodes | Full Nodes | Полные узлы | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Согласовано с глоссарием: full node — «полный узел». |
| 217 | menuLabels.Zebra + Zallet on Raspberry Pi 4 | Zebra + Zallet on Raspberry Pi 4 | Zebra + Zallet on Raspberry Pi 4 | Полный узел Raspberry Pi 4 | Zebra и Zallet на Raspberry Pi 4 | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). В актуальном английском пункте названы и Zebra, и Zallet — отражаем оба названия. |
| 218 | menuLabels.Zakura Node | Zakura Node | Zakura Node | Zakura Node | Узел Zakura | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Переводим «узел», сохраняя название реализации Zakura. |
| 219 | menuLabels.Zakura on Akash | Zakura on Akash | Zakura on Akash | Zakura on Akash | Zakura в сети Akash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Единообразно с пунктами «Zebra в сети Akash» и «zcashd в сети Akash». |
| 220 | menuLabels.Chain State Explorer | Chain State Explorer | Chain State Explorer | Chain State Explorer | Обозреватель состояния блокчейна | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Обычное описательное название инструмента, а не бренд. |
| 221 | menuLabels.Network Upgrades | Network Upgrades | Network Upgrades | Обновления сети | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 222 | menuLabels.Unified Addresses | Unified Addresses | Unified Addresses | Unified Addresses | Унифицированные адреса | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Устоявшийся русский перевод термина для единого формата адресов Zcash. |
| 223 | menuLabels.Viewing Keys | Viewing Keys | Viewing Keys | Viewing Keys | Ключи просмотра (Viewing Keys) | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Согласовано с глоссарием и статьёй Viewing Keys; в скобках сохраняем защищённое английское название. |
| 224 | menuLabels.FROST Threshold Signatures | FROST Threshold Signatures | FROST Threshold Signatures | FROST Threshold Signatures | Пороговые подписи FROST | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Стандартный русский термин для threshold signatures с сохранением FROST. |
| 225 | menuLabels.Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Защищённые активы (ZSA) | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Согласовано с «защищёнными пулами»; в русской аббревиатуре английское множественное -s лишнее. |
| 226 | menuLabels.Post-Quantum Security | Post-Quantum Security | Post-Quantum Security | Post-Quantum Security | Постквантовая безопасность | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Устоявшийся русский термин. |
| 227 | menuLabels.Browse all Learn Zcash | Browse all Learn Zcash | Browse all Learn Zcash | Все материалы о Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 228 | menuLabels.Browse all Ecosystem | Browse all Ecosystem | Browse all Ecosystem | Вся экосистема | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 229 | menuLabels.Browse all articles | Browse all articles | Browse all articles | Все статьи | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 230 | sideMenu.continueReading.heading | Continue reading | Продолжить чтение | Продолжить чтение | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 231 | sideMenu.continueReading.previous | Previous | Назад | Назад | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 232 | sideMenu.continueReading.next | Next | Далее | Далее | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 233 | sideMenu.continueReading.nextStep | Next step | Следующий шаг | Следующий шаг | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 234 | common.language | Language | Язык | Язык | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 235 | common.search | Search | Поиск | Поиск | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 236 | common.close | Close | Закрыть | Закрыть | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 237 | common.languageSearch | Search languages | Поиск языков | Поиск языков | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 238 | common.languageSuggested | Suggested | Рекомендуемые | Рекомендуемые | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 239 | common.languageAll | All languages | Все языки | Все языки | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 240 | common.languageNone | No language found | Язык не найден | Язык не найден | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |

## Current header aliases, group headings and source-only menu labels
(`frontend`: 66 labels)

| # | ID | English | Displayed now | Proposed | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|---|
| 241 | menuLabels.Start here | Start here | Start here | Начните здесь | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 242 | menuLabels.How Zcash works | How Zcash works | How Zcash works | Как работает Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 243 | menuLabels.Go deeper | Go deeper | Go deeper | Узнать больше | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 244 | menuLabels.Visualize | Visualize | Visualize | Визуализации | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 245 | menuLabels.Reference | Reference | Reference | Справочник | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 246 | menuLabels.More | More | More | Ещё | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 247 | menuLabels.Get started | Get started | Get started | Начать | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 248 | menuLabels.Spend & pay | Spend & pay | Spend & pay | Покупки и платежи | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 249 | menuLabels.Understand | Understand | Understand | Разобраться | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 250 | menuLabels.Community | Community | Community | Сообщество | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 251 | menuLabels.Media & events | Media & events | Media & events | Медиа и мероприятия | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 252 | menuLabels.Organizations & governance | Organizations & governance | Organizations & governance | Организации и управление | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 253 | menuLabels.Live data | Live data | Live data | Данные в реальном времени | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 254 | menuLabels.Protocol | Protocol | Protocol | Протокол | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 255 | menuLabels.Cryptography | Cryptography | Cryptography | Криптография | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 256 | menuLabels.Addresses & assets | Addresses & assets | Addresses & assets | Адреса и активы | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 257 | menuLabels.Run a node | Run a node | Run a node | Запустить ноду | Запустить узел | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. Используем «узел» вместо «ноду» для единообразия с глоссарием. |
| 258 | menuLabels.Upgrade & verify | Upgrade & verify | Upgrade & verify | Обновление и проверка | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 259 | menuLabels.Wallets & signing | Wallets & signing | Wallets & signing | Кошельки и подпись | Кошельки и подписание транзакций | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. В этом блоке речь именно о процессе подписания (холодная подпись, мультиподпись), а не просто о слове «подпись». |
| 260 | menuLabels.Privacy & networks | Privacy & networks | Privacy & networks | Конфиденциальность и сети | Приватность и сети | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. Единый термин «приватность» по всему меню. |
| 261 | menuLabels.Payments & creators | Payments & creators | Payments & creators | Платежи и авторы | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 262 | menuLabels.DeFi & swaps | DeFi & swaps | DeFi & swaps | DeFi и обмены | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 263 | menuLabels.Developer tools | Developer tools | Developer tools | Инструменты разработчика | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 264 | menuLabels.Getting started | Getting started | Getting started | Начало работы | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 265 | frontend.readingNextGroup.Wallets and hardware | Wallets and hardware | Wallets and hardware | Кошельки и оборудование | Программные и аппаратные кошельки | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. В подборке собраны мобильные и аппаратные кошельки (Ledger, Keystone), а не просто «оборудование». |
| 266 | menuLabels.Wallets and hardware | Wallets and hardware | Wallets and hardware | Кошельки и оборудование | Программные и аппаратные кошельки | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. В подборке собраны мобильные и аппаратные кошельки (Ledger, Keystone), а не просто «оборудование». |
| 267 | frontend.readingNextGroup.Privacy | Privacy | Privacy | Privacy | Приватность | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Переводим общий раздел в соответствии с глоссарием. |
| 268 | menuLabels.Privacy | Privacy | Privacy | Privacy | Приватность | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / SideMenu. Переводим общий раздел в соответствии с глоссарием. |
| 269 | frontend.readingNextGroup.Payments and DeFi | Payments and DeFi | Payments and DeFi | Платежи и DeFi | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 270 | menuLabels.Payments and DeFi | Payments and DeFi | Payments and DeFi | Платежи и DeFi | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 271 | frontend.readingNextGroup.Run a node | Run a node | Run a node | Запустить ноду | Запустить узел | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Используем «узел» вместо «ноду» для единообразия с глоссарием. |
| 272 | frontend.readingNextGroup.Deploy on Akash | Deploy on Akash | Deploy on Akash | Развёртывание на Akash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 273 | menuLabels.Deploy on Akash | Deploy on Akash | Deploy on Akash | Развёртывание на Akash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 274 | frontend.readingNextGroup.Developer tools | Developer tools | Developer tools | Инструменты разработчика | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 275 | frontend.readingNextGroup.Explore the network | Explore the network | Explore the network | Исследовать сеть | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 276 | menuLabels.Explore the network | Explore the network | Explore the network | Исследовать сеть | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 277 | frontend.readingNextGroup.Media | Media | Media | Медиа | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 278 | menuLabels.Media | Media | Media | Медиа | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 279 | frontend.readingNextGroup.Understand Zcash | Understand Zcash | Understand Zcash | Понять Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 280 | menuLabels.Understand Zcash | Understand Zcash | Understand Zcash | Понять Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 281 | frontend.readingNextGroup.ZecHub and resources | ZecHub and resources | ZecHub and resources | ZecHub и ресурсы | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 282 | menuLabels.ZecHub and resources | ZecHub and resources | ZecHub and resources | ZecHub и ресурсы | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 283 | frontend.readingNextGroup.Swaps and exchanges | Swaps and exchanges | Swaps and exchanges | Обмены и биржи | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 284 | menuLabels.Swaps and exchanges | Swaps and exchanges | Swaps and exchanges | Обмены и биржи | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 285 | frontend.readingNextGroup.Pay and get paid | Pay and get paid | Pay and get paid | Платить и получать платежи | Платить и принимать платежи | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Естественная русская пара вместо повтора «получать платежи». |
| 286 | menuLabels.Pay and get paid | Pay and get paid | Pay and get paid | Платить и получать платежи | Платить и принимать платежи | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. Естественная русская пара вместо повтора «получать платежи». |
| 287 | frontend.readingNextGroup.Understand | Understand | Understand | Разобраться | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 288 | frontend.readingNextGroup.Mining | Mining | Mining | Mining | Майнинг | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Устоявшийся русский криптотермин. |
| 289 | menuLabels.Mining | Mining | Mining | Mining | Майнинг | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / SideMenu. Устоявшийся русский криптотермин. |
| 290 | frontend.readingNextGroup.Tools | Tools | Tools | Инструменты | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 291 | frontend.readingNextGroup.Governance and security | Governance and security | Governance and security | Управление и безопасность | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 292 | menuLabels.Governance and security | Governance and security | Governance and security | Управление и безопасность | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 293 | frontend.readingNextGroup.Calls and events | Calls and events | Calls and events | Встречи и мероприятия | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 294 | menuLabels.Calls and events | Calls and events | Calls and events | Встречи и мероприятия | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 295 | frontend.drawer.Dashboard | Dashboard | Dashboard | Панель управления | Статистика | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Единообразно с верхним меню: страница показывает открытые метрики, а не админку. |
| 296 | frontend.drawer.Visualizer | Visualizer | Visualizer | Визуализатор | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 297 | frontend.drawer.Builders | Builders | Builders | Разработчики | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 298 | frontend.drawer.Bounties | Bounties | Bounties | Баунти | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Краткий и привычный для криптосообщества вариант; удобно помещается в мобильном меню, в отличие от громоздкого «Задания за вознаграждение». |
| 299 | frontend.drawer.Explore | Explore | Explore | Исследуйте | Все разделы | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Единообразно с верхним и боковым меню. |
| 300 | frontend.drawer.Pages | Pages | Pages | Страницы | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 301 | navigation.preferences | Preferences | Preferences | Настройки | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. |
| 302 | frontend.accessible.Open menu | Open menu | Open menu | Открыть меню | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 303 | frontend.accessible.Close menu | Close menu | Close menu | Закрыть меню | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 304 | frontend.accessible.Toggle theme | Toggle theme | Toggle theme | Сменить тему | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 305 | frontend.accessible.Sections | Sections | Sections | Разделы | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 306 | frontend.series.Overview | Overview | Overview | Обзор | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/SideMenu/SideMenu.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |

## Historical row continuity

Existing name-only or removed-key rows are retained so older reviewer references are not lost. Full protected names remain English; retaining their historical rows does not add them to the review scope.

## Additional ordinary-term decisions — 3 December 2026
(`frontend`: 2 labels)

These two locations were omitted from the original 306 rows because the frontend exporter treated Testnet as a retained-English jargon label. Testnet is a generic network environment, not a protected proper name. Existing row IDs and historical source columns above are preserved.

| # | ID | English | Russian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 307 | menuLabels.Testnet | Testnet | Testnet | Тестовая сеть | Обычное обозначение тестовой среды, в меню понятнее по-русски; в командах CLI оставляем testnet. |
| 308 | navigation.usingZcash.testnet | Testnet | Testnet | Тестовая сеть | Та же тестовая среда, что и в подменю; единообразно по всему интерфейсу. |
