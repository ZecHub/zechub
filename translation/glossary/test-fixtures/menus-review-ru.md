# ZecHub glossary review: Russian (`ru`)

> Editorial draft prepared with AI assistance for human review, 2026-12-02. The filled check column contains proposed decisions, not a claim of native-speaker approval. Source commit: `2fd9d810921554801c404604ade13c6700d89528`. New glossary entries are staged as drafts in ru.json; they do not affect translation prompts until approved. This is not a claim of independent native-speaker or maintainer approval.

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
| 4 | navigation.governance | Governance | Правительство | Управление | Review rationale: Governance means community decision-making and funding, not a national government. |
| 5 | navigation.visualizer | Visualizer | Иллюстратор | Визуализатор | Review rationale: This is a data-visualization tool, not an illustrator or an illustration app. |
| 6 | navigation.dao | DAO | DAO | OK | Review rationale: Retain the product/program label or established acronym in English; this historical name-only row does not require translation. |
| 7 | navigation.newsletter | Newsletter | Рассылка | Дайджест | Review rationale: The link opens the ZecHub news digest on Substack; use one concise label in all menus. |
| 8 | navigation.donate | Donate | Пожертвовать | OK |  |
| 9 | navigation.explore | Explore | Исследуйте | Все разделы | Review rationale: The link opens the /explore directory of wiki sections, not a research exercise. |
| 10 | navigation.developers | Developers | Разработчики | OK |  |
| 11 | navigation.community | Community | Сообщество | OK |  |
| 12 | navigation.contribute | Contribute | Внести вклад | OK |  |
| 13 | navigation.dashboard | Dashboard | Панель управления | Статистика | Review rationale: This is an analytics dashboard showing ecosystem and network data, not an administration console. |
| 14 | navigation.more | More | Ещё | OK |  |
| 15 | navigation.usingZcash.label | Use Zcash | Использовать Zcash | Использование Zcash | Review rationale: This names a section of practical usage guides and matches the corresponding submenu label. |
| 16 | navigation.usingZcash.buyingZec | Buying ZEC | Покупка ZEC | OK |  |
| 17 | navigation.usingZcash.faucets | Faucets | Краны | OK |  |
| 18 | navigation.usingZcash.wallets | Wallets | Кошельки | OK |  |
| 19 | navigation.usingZcash.exchanges | Exchanges | Биржи | OK |  |
| 20 | navigation.usingZcash.blockExplorers | Block Explorers | Обозреватели блоков | OK |  |
| 21 | navigation.usingZcash.shieldedPools | Shielded Pools | Защищённые пулы | OK | Review rationale: Shielded refers specifically to Zcash transaction privacy, not to a guarantee of general wallet or investment security. |
| 22 | navigation.usingZcash.transparentExchangeAddresses | Transparent Exchange Addresses | Прозрачные адреса бирж | OK | Review rationale: These are public transparent-chain addresses used by exchanges, not addresses verified or endorsed by ZecHub. |
| 23 | navigation.usingZcash.transactions | Transactions | Транзакции | OK |  |
| 24 | navigation.usingZcash.memos | Memos | Мемо | Сообщения (memo) | Review rationale: Use an explanatory reader-facing label for memo messages attached to shielded outputs; the underlying memo field can also contain non-text data. |
| 25 | navigation.usingZcash.mobileTopUps | Mobile Top Ups | Пополнение мобильного | Пополнение телефона | Review rationale: The page covers topping up a prepaid mobile balance; this is a natural concise Russian label. |
| 26 | navigation.usingZcash.paymentRequestUris | Payment Request URIs | URI запросов на оплату | OK |  |
| 27 | navigation.usingZcash.paymentProcessors | Payment Processors | Платёжные процессоры | Платёжные сервисы | Review rationale: These services help merchants accept payments; the plain Russian label avoids a hardware-like calque. |
| 28 | navigation.usingZcash.recoveringFunds | Recovering Funds | Возврат средств | Восстановление доступа к средствам | Review rationale: The guide covers wallet/key recovery and access to funds, not a refund or reversal of a payment. |
| 29 | navigation.usingZcash.tools | Tools | Инструменты | OK |  |
| 30 | navigation.usingZcash.useCases | Use Cases | Сценарии использования | OK |  |
| 31 | navigation.usingZcash.useCasesSubmenu.startHere | Start Here | Начните здесь | OK |  |
| 32 | navigation.usingZcash.useCasesSubmenu.acceptPayments | Accept Payments | Принимайте платежи | Приём платежей | Review rationale: This is a guide section for merchants accepting payments; use one noun-phrase label in both menus. |
| 33 | navigation.usingZcash.useCasesSubmenu.freelancePrivacy | Freelance Privacy | Конфиденциальность для фрилансеров | Приватность для фрилансеров | Review rationale: Use privacy terminology consistently across menu entries; the original wording is a valid contextual alternative. |
| 34 | navigation.usingZcash.useCasesSubmenu.journalistPrivacy | Journalist Privacy | Конфиденциальность для журналистов | Приватность для журналистов | Review rationale: Align privacy terminology with the glossary and other entries; this particular source row is semantically acceptable. |
| 35 | navigation.usingZcash.useCasesSubmenu.keepingRecords | Keeping Records | Ведение записей | Учёт операций | Review rationale: The article is about financial records, invoices, income and spending, rather than generic note-taking. |
| 36 | navigation.usingZcash.useCasesSubmenu.privateCommunityTreasury | Private Community Treasury | Приватное казначейство сообщества | Приватная казна сообщества | Review rationale: Treasury means shared community funds, while private refers to financial privacy, not private ownership. |
| 37 | navigation.usingZcash.useCasesSubmenu.donations | Donations | Пожертвования | OK |  |
| 38 | navigation.usingZcash.useCasesSubmenu.sendMoneyPrivately | Send Money Privately | Отправляйте деньги конфиденциально | Приватные переводы | Review rationale: A concise section title for sending money while protecting financial privacy. |
| 39 | navigation.zcashCommunity.label | Ecosystem | Экосистема | OK |  |
| 40 | navigation.zcashCommunity.communityBlogs | Community Blogs | Блоги сообщества | OK |  |
| 41 | navigation.zcashCommunity.communityLinks | Community Links | Ссылки сообщества | OK |  |
| 42 | navigation.zcashCommunity.communityForum | Community Forum | Форум сообщества | OK |  |
| 43 | navigation.zcashCommunity.communityProjects | Community Projects | Проекты сообщества | OK |  |
| 44 | navigation.zcashCommunity.zcashMedia | Zcash Media | Медиа Zcash | OK |  |
| 45 | navigation.zcashCommunity.zcashPodcasts | Zcash Podcasts | Подкасты Zcash | OK |  |
| 46 | navigation.zcashCommunity.ecosystemSecurity | Zcash Ecosystem Security | Безопасность экосистемы Zcash | OK |  |
| 47 | navigation.zcashCommunity.cypherpunkZeroNFT | Cypherpunk Zero NFT | Cypherpunk Zero NFT | OK | Review rationale: Retain the product/program label or established acronym in English; this historical name-only row does not require translation. |
| 48 | navigation.zcashCommunity.zconArchive | Zcon Archive | Архив Zcon | OK |  |
| 49 | navigation.organizations.label | Organizations | Организации | OK |  |
| 50 | navigation.organizations.brand | Brand | Бренд | OK |  |
| 51 | navigation.organizations.coinholderDirectedRetroactiveGrants | CoinHolder Directed Retroactive Grants | Ретроактивные гранты, направляемые CoinHolder | Ретроактивные гранты по решению держателей ZEC | Review rationale: Coinholders are ZEC holders who decide grant awards; CoinHolder is not the name of an organization. |
| 52 | navigation.guidesSubmenu.zgoPaymentProcessor | Zgo Payment Processor | Платежный процессор Zgo | Платёжный сервис ZGo | Review rationale: The guide concerns accepting payments through ZGo; use its canonical capitalization and the shared payment-service term. |
| 53 | navigation.guidesSubmenu.free2zLive | Free2z Live | Free2z Live | Прямые трансляции на Free2Z | Review rationale: The linked guide covers livestreaming on Free2Z. Live is a descriptive feature label, not a separately protected brand; use canonical Free2Z spelling. |
| 54 | navigation.guidesSubmenu.nymVpn | Nym VPN | Nym VPN | OK | Review rationale: Retain the product/program label or established acronym in English; this historical name-only row does not require translation. |
| 55 | navigation.guidesSubmenu.usingZecInDefi | Using ZEC in DeFi | Использование ZEC в DeFi | OK |  |
| 56 | navigation.guidesSubmenu.usingZecPrivately | Using ZEC Privately | Приватное использование ZEC | OK |  |
| 57 | navigation.guidesSubmenu.raspberryPiZcashdNode | Raspberry Pi Zcashd Node | Узел Raspberry Pi Zcashd | Узел zcashd на Raspberry Pi | Review rationale: zcashd is the node software and Raspberry Pi is the computer it runs on; preserve the executable spelling. |
| 58 | navigation.guidesSubmenu.raspberryPi5ZebraLightwalletdZingo | Raspberry pi5 Zebra Lightwalletd Zingo | Raspberry pi5 Zebra Lightwalletd Zingo | Zebra, lightwalletd и Zingo на Raspberry Pi 5 | Review rationale: Name the software running on the Raspberry Pi and preserve lightwalletd's canonical lowercase spelling. |
| 59 | navigation.guidesSubmenu.raspberryPiZebraNode | Raspberry Pi Zebra Node | Узел Raspberry Pi Zebra | Узел Zebra на Raspberry Pi | Review rationale: Zebra is the node software running on Raspberry Pi, not part of the computer's name. |
| 60 | navigation.guidesSubmenu.akashNetwork | Akash Network | Akash Network | OK | Review rationale: Retain the product/program label or established acronym in English; this historical name-only row does not require translation. |
| 61 | navigation.guidesSubmenu.avalancheRedbridge | Avalanche RedBridge | Avalanche RedBridge | OK | Review rationale: Retain the product/program label or established acronym in English; this historical name-only row does not require translation. |
| 62 | navigation.guidesSubmenu.zkoolMultisig | Zkool Multisig | Zkool Multisig | Мультиподпись в Zkool | Review rationale: The guide explains multisignature operation inside the Zkool wallet; translate the generic feature. |
| 63 | navigation.guidesSubmenu.ywalletFrostDemo | Ywallet FROST Demo | Демо Ywallet FROST | Демонстрация FROST в YWallet | Review rationale: This demonstrates FROST in the YWallet application; keep the protocol name and normalize the product capitalization. |
| 64 | navigation.guidesSubmenu.blockchainExplorers | Blockchain Explorers | Обозреватели блокчейна | OK |  |
| 65 | navigation.guidesSubmenu.btcPayServerPlugin | BTCPayServer Plugin | Плагин BTCPayServer | Плагин для BTCPay Server | Review rationale: Use the official product spelling BTCPay Server and make the plugin relationship explicit. |
| 66 | navigation.guidesSubmenu.visualizingZcashNetwork | Visualizing the Zcash Network | Визуализация сети Zcash | OK |  |
| 67 | navigation.guidesSubmenu.visualizingZcashAddresses | Visualizing Zcash Addresses | Визуализация адресов Zcash | OK |  |
| 68 | navigation.guidesSubmenu.zcashImprovementProposals | Zcash Improvement Proposals | Zcash Improvement Proposals | Предложения по улучшению Zcash | Review rationale: Translate the generic process name consistently with the page label; preserve Zcash and explain ZIP in the article. |
| 69 | navigation.guidesSubmenu.zingolibAndZainoTutorial | Zingolib and Zaino Tutorial | Учебник по Zingolib и Zaino | Руководство по Zingolib и Zaino | Review rationale: This is a practical tutorial, not a textbook; match the corresponding page label. |
| 70 | navigation.guidesSubmenu.zenithInstallation | Zenith Installation | Установка Zenith | OK |  |
| 71 | navigation.guidesSubmenu.zeroKnowledgeVsDecoys | Zero Knowledge vs Decoy Systems | Нулевое разглашение против систем-обманок | Доказательства с нулевым разглашением и системы с выходами-приманками | Review rationale: The article compares zero-knowledge proofs with decoy-based transaction privacy. Decoys are real unrelated outputs included to obscure which output is actually spent; they are not fabricated money or deceptive systems. |
| 72 | navigation.overview | Overview | Обзор | OK |  |
| 73 | navigation.shop | Shop | Магазин | OK |  |

## Submenu entries (page names in the menus)
(`menuLabels`: 81 labels)

| # | ID | English | Russian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | menuLabels.Accept Payments | Accept Payments | Принимать платежи | Приём платежей | Review rationale: This is a guide section for merchants accepting payments; use one noun-phrase label in both menus. |
| 2 | menuLabels.Akash Network Zebra | Zebra on Akash | Akash Network Zebra | Zebra в сети Akash | Review rationale: The guide runs a Zebra node on Akash; the original proposal is an untranslated word sequence. |
| 3 | menuLabels.Avalanche RedBridge | Avalanche RedBridge | Avalanche RedBridge | OK | Review rationale: Retain the product/program label or established acronym in English; this historical name-only row does not require translation. |
| 4 | menuLabels.BTCPayServer Zcash Plugin | BTCPayServer Zcash Plugin | Плагин Zcash для BTCPayServer | Плагин Zcash для BTCPay Server | Review rationale: Use the canonical BTCPay Server product name with its space. |
| 5 | menuLabels.Blockchain Explorers | Blockchain Explorers | Обозреватели блокчейна | OK |  |
| 6 | menuLabels.Brand | Brand | Бренд | OK |  |
| 7 | menuLabels.Buying ZEC | Buying ZEC | Покупка ZEC | OK |  |
| 8 | menuLabels.Community Blogs | Community Blogs | Блоги сообщества | OK |  |
| 9 | menuLabels.Community Forum | Community Forum | Форум сообщества | OK |  |
| 10 | menuLabels.Community Links | Community Links | Ссылки сообщества | OK |  |
| 11 | menuLabels.Community Projects | Community Projects | Проекты сообщества | OK |  |
| 12 | menuLabels.Contribute | Contribute | Внести вклад | OK |  |
| 13 | menuLabels.Cypherpunk Zero NFT | Cypherpunk Zero NFT | Cypherpunk Zero NFT | OK | Review rationale: Retain the product/program label or established acronym in English; this historical name-only row does not require translation. |
| 14 | menuLabels.DAO | DAO | DAO | OK | Review rationale: Retain the product/program label or established acronym in English; this historical name-only row does not require translation. |
| 15 | menuLabels.Developers | Developers | Разработчики | OK |  |
| 16 | menuLabels.Donations | Donations | Пожертвования | OK |  |
| 17 | menuLabels.Exchanges | Exchanges | Биржи | OK |  |
| 18 | menuLabels.Extras | Extras | Дополнительно | OK |  |
| 19 | menuLabels.Faucets | Faucets | Краны | OK |  |
| 20 | menuLabels.Free2z Live | Free2z Live | Free2z Live | Прямые трансляции на Free2Z | Review rationale: The linked guide covers livestreaming on Free2Z. Live is a descriptive feature label, not a separately protected brand; use canonical Free2Z spelling. |
| 21 | menuLabels.Freelance Privacy | Freelance Privacy | Freelance Privacy | Приватность для фрилансеров | Review rationale: The guide explains protecting freelancers' financial privacy; translate the remaining English and align the privacy term. |
| 22 | menuLabels.Governance | Governance | Управление | OK |  |
| 23 | menuLabels.Guides | Guides | Руководства | OK |  |
| 24 | menuLabels.How to Participate | How to Participate | Как участвовать | OK |  |
| 25 | menuLabels.Journalist Privacy | Journalist Privacy | Конфиденциальность журналов | Приватность для журналистов | Review rationale: Journalist means a person working in journalism, not a journal, log or magazine. |
| 26 | menuLabels.Keeping Records | Keeping Records | Ведение записей | Учёт операций | Review rationale: The article is about financial records, invoices, income and spending, rather than generic note-taking. |
| 27 | menuLabels.Memos | Memos | Заметки | Сообщения (memo) | Review rationale: Use an explanatory reader-facing label for memo messages attached to shielded outputs; the underlying memo field can also contain non-text data. |
| 28 | menuLabels.Mobile Top Ups | Mobile Top Ups | Пополнение мобильного | Пополнение телефона | Review rationale: The page covers topping up a prepaid mobile balance; this is a natural concise Russian label. |
| 29 | menuLabels.Newsletter | Newsletter | Новостная рассылка | Дайджест | Review rationale: The link opens the ZecHub news digest on Substack; use one concise label in all menus. |
| 30 | menuLabels.Nym VPN | Nym VPN | Nym VPN | OK | Review rationale: Retain the product/program label or established acronym in English; this historical name-only row does not require translation. |
| 31 | menuLabels.Payment Processors | Payment Processors | Платёжные процессоры | Платёжные сервисы | Review rationale: These services help merchants accept payments; the plain Russian label avoids a hardware-like calque. |
| 32 | menuLabels.Payment Request URIs | Payment Request URIs | URI запросов на оплату | OK |  |
| 33 | menuLabels.Podcast | Podcast | Подкаст | OK |  |
| 34 | menuLabels.Private Community Treasury | Private Community Treasury | Частное общественное казначейство | Приватная казна сообщества | Review rationale: Treasury means shared community funds, while private refers to financial privacy, not private ownership. |
| 35 | menuLabels.Raspberry Pi 4 Full Node | Zebra + Zallet on Raspberry Pi 4 | Полный узел Raspberry Pi 4 | Zebra и Zallet на Raspberry Pi 4 | Review rationale: The current English display explicitly names Zebra and Zallet; the old Russian label omits both applications. |
| 36 | menuLabels.Raspberry pi 4 Zebra Node | Zebra on Raspberry Pi 4 | Узел Zebra на Raspberry Pi 4 | OK |  |
| 37 | menuLabels.Raspberry pi5 Zebra Lightwalletd Zingo | Zebra stack on Raspberry Pi 5 | Raspberry pi5 Zebra Lightwalletd Zingo | Zebra, lightwalletd и Zingo на Raspberry Pi 5 | Review rationale: The stack consists of these named programs running on Raspberry Pi 5; match the legacy navigation label and preserve the product names. |
| 38 | menuLabels.Recovering Funds | Recovering Funds | Восстановление средств | Восстановление доступа к средствам | Review rationale: The guide covers wallet/key recovery and access to funds, not a refund or reversal of a payment. |
| 39 | menuLabels.Research | Research | Исследования | OK |  |
| 40 | menuLabels.Send Money Privately | Send Money Privately | Отправляйте деньги конфиденциально | Приватные переводы | Review rationale: A concise section title for sending money while protecting financial privacy. |
| 41 | menuLabels.Shielded Pools | Shielded Pools | Shielded Pools | Защищённые пулы | Review rationale: Translate the generic privacy-pool term consistently with the navigation label; names such as Orchard stay English. |
| 42 | menuLabels.Sitemap | Sitemap | Карта сайта | OK |  |
| 43 | menuLabels.Start Here | Start Here | Начните здесь | OK |  |
| 44 | menuLabels.Store | Store | Магазин | OK |  |
| 45 | menuLabels.Tools | Tools | Инструменты | OK |  |
| 46 | menuLabels.Transactions | Transactions | Транзакции | OK |  |
| 47 | menuLabels.Transparent Exchange Addresses | Transparent Exchange Addresses | Прозрачные адреса бирж | OK | Review rationale: These are public transparent-chain addresses used by exchanges, not addresses verified or endorsed by ZecHub. |
| 48 | menuLabels.Tutorials | Tutorials | Руководства | Учебные материалы | Review rationale: Match the other Tutorials labels and distinguish this section from Guides (Руководства). |
| 49 | menuLabels.Use Cases | Use Cases | Сценарии использования | OK |  |
| 50 | menuLabels.Using ZEC Privately | Using ZEC Privately | Приватное использование ZEC | OK |  |
| 51 | menuLabels.Using ZEC in DeFi | Using ZEC in DeFi | Использование ZEC в DeFi | OK |  |
| 52 | menuLabels.Using Zcash | Using Zcash | Использование Zcash | OK |  |
| 53 | menuLabels.Visual Identity | Visual Identity | Визуальная идентичность | Фирменный стиль | Review rationale: This section contains visual branding assets and guidelines; this is the natural Russian design term. |
| 54 | menuLabels.Visualizer | Visualizer | Визуализатор | OK |  |
| 55 | menuLabels.Visualizing Zcash Addresses | Visualizing Zcash Addresses | Визуализация адресов Zcash | OK |  |
| 56 | menuLabels.Visualizing the Zcash Network | Visualizing the Zcash Network | Визуализация сети Zcash | OK |  |
| 57 | menuLabels.Wallets | Wallets | Кошельки | OK |  |
| 58 | menuLabels.Ywallet FROST Demo | Ywallet FROST Demo | Демонстрация Ywallet FROST | Демонстрация FROST в YWallet | Review rationale: This demonstrates FROST in the YWallet application; keep the protocol name and normalize the product capitalization. |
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
| 70 | menuLabels.Zero-Knowledge vs Decoys | Zero-Knowledge vs Decoys | Нулевое разглашение против приманок | Доказательства с нулевым разглашением и системы с выходами-приманками | Review rationale: The article compares zero-knowledge proofs with decoy-based transaction privacy. Decoys are real unrelated outputs included to obscure which output is actually spent; they are not fabricated money or deceptive systems. |
| 71 | menuLabels.Zgo Payment Processor | Zgo Payment Processor | Платёжный процессор Zgo | Платёжный сервис ZGo | Review rationale: The guide concerns accepting payments through ZGo; use its canonical capitalization and the shared payment-service term. |
| 72 | menuLabels.Zingolib and Zaino Tutorial | Zingolib and Zaino Tutorial | Руководство по Zingolib и Zaino | OK |  |
| 73 | menuLabels.Zkool Multisig | Zkool Multisig | Мультиподпись Zkool | Мультиподпись в Zkool | Review rationale: The guide explains multisignature operation inside the Zkool wallet; translate the generic feature. |
| 74 | menuLabels.Custodial Exchanges | Custodial Exchanges | Кастодиальные биржи | OK | Review rationale: Custodial means the exchange controls the keys while holding customer funds. |
| 75 | menuLabels.Zcash Use Cases | Zcash Use Cases | Сценарии использования Zcash | OK |  |
| 76 | menuLabels.Zcash Tech | Zcash Tech | Технологии Zcash | OK |  |
| 77 | menuLabels.Privacy Tools | Privacy Tools | Инструменты конфиденциальности | Инструменты приватности | Review rationale: Use the same privacy terminology as the rest of the Russian Zcash interface. |
| 78 | menuLabels.Glossary & FAQ's | Glossary & FAQ's | Глоссарий и FAQ's | Глоссарий и частые вопросы | Review rationale: Translate FAQs naturally, remove the stray English apostrophe, and keep the menu label concise. |
| 79 | menuLabels.Pay for AI | Pay for AI | Оплата ИИ | Оплата ИИ-сервисов | Review rationale: The destination is about paying for AI services with ZEC, not buying artificial intelligence itself. |
| 80 | menuLabels.Community Building | Community Building | Community Building | Развитие сообщества | Review rationale: Community building means developing and supporting the community, not construction. |
| 81 | menuLabels.Nym Mixnet Wallet Setup | Nym Mixnet Wallet Setup | Nym Mixnet Wallet Setup | Настройка кошелька для микснета Nym | Review rationale: The guide configures Zcash wallet traffic through the Nym mixnet; it does not set up a Nym-token wallet. |

## Yellow coin menu (bottom right)
(`exploreMenu`: 15 labels)

| # | ID | English | Russian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | exploreMenu.Full Explore | Full Explore | Полное исследование | Все разделы | Review rationale: The link opens the /explore directory of wiki sections, not a research exercise. |
| 2 | exploreMenu.Start Here | Start Here | Начните здесь | OK |  |
| 3 | exploreMenu.Tutorials | Tutorials | Учебные материалы | OK |  |
| 4 | exploreMenu.Using Zcash | Using Zcash | Использование Zcash | OK |  |
| 5 | exploreMenu.Guides | Guides | Руководства | OK |  |
| 6 | exploreMenu.Zcash Tech | Zcash Tech | Технологии Zcash | OK |  |
| 7 | exploreMenu.Zcash Organizations | Zcash Organizations | Организации Zcash | OK |  |
| 8 | exploreMenu.Zcash Community | Zcash Community | Сообщество Zcash | OK |  |
| 9 | exploreMenu.Privacy Tools | Privacy Tools | Инструменты конфиденциальности | Инструменты приватности | Review rationale: Use the same privacy terminology as the rest of the Russian Zcash interface. |
| 10 | exploreMenu.Research | Research | Исследования | OK |  |
| 11 | exploreMenu.Glossary & FAQs | Glossary & FAQs | Глоссарий и часто задаваемые вопросы | Глоссарий и частые вопросы | Review rationale: Use the same concise label as the equivalent menu entry; the original full Russian rendering is also correct. |
| 12 | exploreMenu.Contribute | Contribute | Внести вклад | OK |  |
| 13 | exploreMenu.For Forks & Maintainers | For Forks & Maintainers | Для форков и сопровождающих | Для авторов форков и сопровождающих | Review rationale: The section is addressed to people creating or maintaining repository forks, not to the forks themselves. |
| 14 | exploreMenu.Fork zechub-wiki | Fork zechub-wiki | Форк zechub-wiki | OK | Review rationale: The link opens the upstream GitHub repository where a fork can be created; retaining «Форк» avoids implying the click itself creates one. |
| 15 | exploreMenu.Fork zechub | Fork zechub | Форк zechub | OK | Review rationale: The link opens the upstream GitHub repository where a fork can be created; retaining «Форк» avoids implying the click itself creates one. |

## Side menu on article pages
(`sideMenu`: 2 labels)

| # | ID | English | Russian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | sideMenu.navigation | Navigation | Навигация | OK |  |
| 2 | sideMenu.explore | Explore | Обзор | Все разделы | Review rationale: This opens the section catalogue; use the same label as the Explore navigation entry. |

## New or previously missing dictionary menu rows
(`frontend`: 69 labels)

| # | ID | English | Displayed now | Proposed | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|---|
| 172 | menuLabels.Use Zcash | Use Zcash | Использовать Zcash | Использовать Zcash | Использование Zcash | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Review rationale: This is a section heading, so use the same noun phrase as the corresponding category. |
| 173 | menuLabels.Block Explorers | Block Explorers | Обозреватели блоков | Обозреватели блоков | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 174 | menuLabels.Ecosystem | Ecosystem | Экосистема | Экосистема | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 175 | menuLabels.Raspberry Pi Zcashd Node | Raspberry Pi Zcashd Node | Узел Zcashd на Raspberry Pi | Узел Zcashd на Raspberry Pi | Узел zcashd на Raspberry Pi | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Review rationale: Keep the daemon name in its canonical lowercase spelling; Raspberry Pi is the host device. |
| 176 | menuLabels.Raspberry Pi Zebra Node | Raspberry Pi Zebra Node | Узел Zebra на Raspberry Pi | Узел Zebra на Raspberry Pi | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 177 | menuLabels.Zero Knowledge vs Decoy Systems | Zero Knowledge vs Decoy Systems | Нулевое разглашение против систем-приманок | Нулевое разглашение против систем-приманок | Доказательства с нулевым разглашением и системы с выходами-приманками | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Review rationale: This compares privacy mechanisms. Ring decoys are real unrelated outputs used to hide the spent output, not fake funds or invalid coins. |
| 178 | menuLabels.Organizations | Organizations | Организации | Организации | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 179 | menuLabels.Zallet Quick Reference Guide | Zallet Quick Reference Guide | Zallet Quick Reference Guide | Zallet Quick Reference Guide | Краткий справочник по Zallet | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Translate the document type while retaining the product name Zallet. |
| 180 | menuLabels.Spend Zcash | Spend Zcash | Потратить Zcash | Потратить Zcash | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 181 | menuLabels.Places to Spend ZEC | Places to Spend ZEC | Где потратить ZEC | Где потратить ZEC | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 182 | menuLabels.Free2Z Livestreaming | Free2Z Livestreaming | Free2Z Прямые трансляции | Free2Z Прямые трансляции | Прямые трансляции на Free2Z | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Review rationale: Free2Z is the platform used for livestreaming; the Russian phrase needs a natural word order and preposition. |
| 183 | menuLabels.Hardened Zebrad | Hardened Zebrad | Защищённый Zebrad | Защищённый Zebrad | Усиление защиты zebrad | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Review rationale: The guide hardens node deployment with permissions and sandboxing; this is not a different shielded protocol or product. |
| 184 | menuLabels.Migration Guide Zcashd To Zebrad Zallet | Migration Guide Zcashd To Zebrad Zallet | Руководство по миграции с Zcashd на Zebrad Zallet | Руководство по миграции с Zcashd на Zebrad Zallet | Переход с zcashd на zebrad и Zallet | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Review rationale: The migration replaces one application with a node and a wallet; name both destinations and use canonical daemon casing. |
| 185 | menuLabels.My First Zcash Workbook | My First Zcash Workbook | Моя первая рабочая тетрадь по Zcash | Моя первая рабочая тетрадь по Zcash | Рабочая тетрадь My First Zcash | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Review rationale: My First Zcash is the workbook title, not a claim that this is the reader's first workbook. |
| 186 | menuLabels.Verifying Zcash Releases | Verifying Zcash Releases | Проверка релизов Zcash | Проверка релизов Zcash | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 187 | menuLabels.Viewing Key Transaction Export | Viewing Key Transaction Export | Экспорт транзакций Viewing Key | Экспорт транзакций Viewing Key | Экспорт истории транзакций с ключом просмотра (Viewing Key) | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Review rationale: The key is used to read and export history; it is not a kind of transaction. Retain the currently protected English term in parentheses. |
| 188 | menuLabels.Brave Wallet Guide | Brave Wallet Guide | Руководство по Brave Wallet | Руководство по Brave Wallet | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 189 | menuLabels.Akash Network Zcashd | Akash Network Zcashd | Akash Network Zcashd | Akash Network Zcashd | zcashd в сети Akash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: This is deployment of the zcashd daemon on Akash, not a single product name. |
| 190 | menuLabels.CoinHolder Directed Retroactive Grants | CoinHolder Directed Retroactive Grants | Ретроактивные гранты, направляемые CoinHolder | Ретроактивные гранты, направляемые CoinHolder | Ретроактивные гранты по решению держателей ZEC | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). Review rationale: Coinholders decide the allocation; CoinHolder is not an organization or a product directing the grants. |
| 191 | menuLabels.Browse all Use Zcash | Browse all Use Zcash | Browse all Use Zcash | Всё об использовании Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 192 | menuLabels.More orgs | More orgs | More orgs | Другие организации | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 193 | menuLabels.Browse all Guides | Browse all Guides | Browse all Guides | Все руководства | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 194 | menuLabels.Data | Data | Data | Data | Данные | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: This is a generic section label, not a protected name. |
| 195 | menuLabels.Network | Network | Network | Сеть | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 196 | menuLabels.Ecosystem Dashboard | Ecosystem Dashboard | Ecosystem Dashboard | Ecosystem Dashboard | Статистика экосистемы | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: The page displays ecosystem metrics rather than administrative controls; align with Dashboard as Статистика. |
| 197 | menuLabels.Protocol Parameters | Protocol Parameters | Protocol Parameters | Protocol Parameters | Параметры протокола | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Translate the ordinary technical label. |
| 198 | menuLabels.All Visualizers | All Visualizers | All Visualizers | All Visualizers | Все визуализаторы | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: These are tools for displaying data; use the agreed visualizer terminology. |
| 199 | menuLabels.Network & Infrastructure | Network & Infrastructure | Network & Infrastructure | Сеть и инфраструктура | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 200 | menuLabels.Value Pools | Value Pools | Value Pools | Value Pools | Пулы средств | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: These are Zcash accounting pools, including transparent and shielded value, not liquidity or mining pools. |
| 201 | menuLabels.zk-SNARK Proofs | zk-SNARK Proofs | zk-SNARK Proofs | zk-SNARK Proofs | Доказательства zk-SNARK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Translate the generic noun proof and preserve the cryptographic scheme name. |
| 202 | menuLabels.Consensus | Consensus | Consensus | Консенсус | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 203 | menuLabels.Hash Function | Hash Function | Hash Function | Hash Function | Хеш-функция | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Use the established Russian cryptography term. |
| 204 | menuLabels.Zcash Keys | Zcash Keys | Zcash Keys | Ключи Zcash | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 205 | menuLabels.Learn Zcash | Learn Zcash | Learn Zcash | Изучить Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 206 | menuLabels.Zcash Basics | Zcash Basics | Zcash Basics | Zcash Basics | Основы Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Translate the beginner topic label as requested by the reviewer. |
| 207 | menuLabels.Who Can See Your Payment? | Who Can See Your Payment? | Who Can See Your Payment? | Who Can See Your Payment? | Кто может видеть ваш платёж? | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Retain the beginner-facing word payment and the question form, as requested by the reviewer. |
| 208 | menuLabels.New User Guide | New User Guide | New User Guide | Руководство для новых пользователей | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 209 | menuLabels.Monetary Policy | Monetary Policy | Monetary Policy | Monetary Policy | Денежная политика | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: This concerns currency issuance and supply rules, not a payment policy. |
| 210 | menuLabels.How Zcash Is Organized | How Zcash Is Organized | How Zcash Is Organized | How Zcash Is Organized | Как организована экосистема Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: The article describes organizations and responsibilities, not the mechanics of the protocol. |
| 211 | menuLabels.Zcash Evolution | Zcash Evolution | Zcash Evolution | Zcash Evolution | Развитие Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Translate the evolution of the project and protocol naturally. |
| 212 | menuLabels.Crosslink Protocol | Crosslink Protocol | Crosslink Protocol | Crosslink Protocol | Протокол Crosslink | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Translate the generic noun and retain Crosslink as the protocol name. |
| 213 | menuLabels.Project Tachyon | Project Tachyon | Project Tachyon | Project Tachyon | Проект Tachyon | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Translate the generic project label while retaining Tachyon. |
| 214 | menuLabels.Zcash Library | Zcash Library | Zcash Library | Zcash Library | Справочник Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: The linked page is an alphabetical glossary of terms and resources, not a software library. |
| 215 | menuLabels.FAQ | FAQ | FAQ | FAQ | Частые вопросы | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Use a short Russian label for a frequently asked questions page. |
| 216 | menuLabels.Full Nodes | Full Nodes | Full Nodes | Full Nodes | Полные узлы | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Use the established node terminology, consistent with the glossary. |
| 217 | menuLabels.Zebra + Zallet on Raspberry Pi 4 | Zebra + Zallet on Raspberry Pi 4 | Zebra + Zallet on Raspberry Pi 4 | Полный узел Raspberry Pi 4 | Zebra и Zallet на Raspberry Pi 4 | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Review rationale: The updated English title explicitly covers both Zebra and Zallet; the old generic node label omits the wallet. |
| 218 | menuLabels.Zakura Node | Zakura Node | Zakura Node | Zakura Node | Узел Zakura | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Translate the generic noun node while retaining the implementation name. |
| 219 | menuLabels.Zakura on Akash | Zakura on Akash | Zakura on Akash | Zakura on Akash | Zakura в сети Akash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: This describes deployment on Akash; retain both product names. |
| 220 | menuLabels.Chain State Explorer | Chain State Explorer | Chain State Explorer | Chain State Explorer | Обозреватель состояния блокчейна | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: The tool exposes chain state; this is a generic function label rather than a protected brand. |
| 221 | menuLabels.Network Upgrades | Network Upgrades | Network Upgrades | Обновления сети | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 222 | menuLabels.Unified Addresses | Unified Addresses | Unified Addresses | Unified Addresses | Унифицированные адреса | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Use the Zcash address-type terminology; unified is not the same as a shared address. |
| 223 | menuLabels.Viewing Keys | Viewing Keys | Viewing Keys | Viewing Keys | Ключи просмотра (Viewing Keys) | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: These keys allow inspection without spending; retain the currently protected English term in parentheses. |
| 224 | menuLabels.FROST Threshold Signatures | FROST Threshold Signatures | FROST Threshold Signatures | FROST Threshold Signatures | Пороговые подписи FROST | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Threshold signatures are cryptographic signatures requiring a threshold of participants; preserve FROST. |
| 225 | menuLabels.Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Защищённые активы (ZSA) | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Translate the asset type consistently with shielded pools; do not carry the English plural suffix into the Russian acronym. |
| 226 | menuLabels.Post-Quantum Security | Post-Quantum Security | Post-Quantum Security | Post-Quantum Security | Постквантовая безопасность | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Review rationale: Use the established Russian term for security against quantum adversaries. |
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
| 257 | menuLabels.Run a node | Run a node | Run a node | Запустить ноду | Запустить узел | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. Review rationale: Use узел consistently with the glossary and other node labels. |
| 258 | menuLabels.Upgrade & verify | Upgrade & verify | Upgrade & verify | Обновление и проверка | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 259 | menuLabels.Wallets & signing | Wallets & signing | Wallets & signing | Кошельки и подпись | Кошельки и подписание транзакций | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. Review rationale: Signing is an action performed with wallets; specify what is signed instead of using an isolated signature noun. |
| 260 | menuLabels.Privacy & networks | Privacy & networks | Privacy & networks | Конфиденциальность и сети | Приватность и сети | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. Review rationale: Use the same privacy term as the corresponding section and glossary. |
| 261 | menuLabels.Payments & creators | Payments & creators | Payments & creators | Платежи и авторы | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 262 | menuLabels.DeFi & swaps | DeFi & swaps | DeFi & swaps | DeFi и обмены | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 263 | menuLabels.Developer tools | Developer tools | Developer tools | Инструменты разработчика | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 264 | menuLabels.Getting started | Getting started | Getting started | Начало работы | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 265 | frontend.readingNextGroup.Wallets and hardware | Wallets and hardware | Wallets and hardware | Кошельки и оборудование | Программные и аппаратные кошельки | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Review rationale: The reading group covers wallet apps together with Keystone and Ledger hardware wallets, not general computing equipment. |
| 266 | menuLabels.Wallets and hardware | Wallets and hardware | Wallets and hardware | Кошельки и оборудование | Программные и аппаратные кошельки | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. Review rationale: The reading group covers wallet apps together with Keystone and Ledger hardware wallets, not general computing equipment. |
| 267 | frontend.readingNextGroup.Privacy | Privacy | Privacy | Privacy | Приватность | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Review rationale: Translate the generic concept consistently with the Zcash glossary. |
| 268 | menuLabels.Privacy | Privacy | Privacy | Privacy | Приватность | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / SideMenu. Review rationale: Translate the generic concept consistently with the Zcash glossary. |
| 269 | frontend.readingNextGroup.Payments and DeFi | Payments and DeFi | Payments and DeFi | Платежи и DeFi | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 270 | menuLabels.Payments and DeFi | Payments and DeFi | Payments and DeFi | Платежи и DeFi | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 271 | frontend.readingNextGroup.Run a node | Run a node | Run a node | Запустить ноду | Запустить узел | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Review rationale: Use узел consistently with the glossary and other node labels. |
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
| 285 | frontend.readingNextGroup.Pay and get paid | Pay and get paid | Pay and get paid | Платить и получать платежи | Платить и принимать платежи | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Review rationale: The receiving side is accepting payments; this is the natural paired Russian action label. |
| 286 | menuLabels.Pay and get paid | Pay and get paid | Pay and get paid | Платить и получать платежи | Платить и принимать платежи | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. Review rationale: The receiving side is accepting payments; this is the natural paired Russian action label. |
| 287 | frontend.readingNextGroup.Understand | Understand | Understand | Разобраться | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 288 | frontend.readingNextGroup.Mining | Mining | Mining | Mining | Майнинг | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Review rationale: Use the established Russian cryptocurrency term. |
| 289 | menuLabels.Mining | Mining | Mining | Mining | Майнинг | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / SideMenu. Review rationale: Use the established Russian cryptocurrency term. |
| 290 | frontend.readingNextGroup.Tools | Tools | Tools | Инструменты | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 291 | frontend.readingNextGroup.Governance and security | Governance and security | Governance and security | Управление и безопасность | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 292 | menuLabels.Governance and security | Governance and security | Governance and security | Управление и безопасность | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 293 | frontend.readingNextGroup.Calls and events | Calls and events | Calls and events | Встречи и мероприятия | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 294 | menuLabels.Calls and events | Calls and events | Calls and events | Встречи и мероприятия | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 295 | frontend.drawer.Dashboard | Dashboard | Dashboard | Панель управления | Статистика | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Review rationale: This navigation item opens public metrics, not an administration panel. |
| 296 | frontend.drawer.Visualizer | Visualizer | Visualizer | Визуализатор | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 297 | frontend.drawer.Builders | Builders | Builders | Разработчики | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 298 | frontend.drawer.Bounties | Bounties | Bounties | Баунти | Задания за вознаграждение | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Review rationale: This programme pays for community contributions; the plain Russian label does not imply only bug bounties. |
| 299 | frontend.drawer.Explore | Explore | Explore | Исследуйте | Все разделы | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. Review rationale: This opens the section catalogue; align the label with the desktop and side navigation. |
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

These two locations were omitted from the original 306 rows because the frontend exporter treated Testnet as a retained-English jargon label. Testnet is a generic network environment, not a protected proper name. These are additional AI-assisted proposals; no independent native approval is claimed. Existing row IDs and historical source columns above are preserved.

| # | ID | English | Russian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 307 | menuLabels.Testnet | Testnet | Testnet | Тестовая сеть | Translate the generic network environment; retain actual network and command identifiers where needed. |
| 308 | navigation.usingZcash.testnet | Testnet | Testnet | Тестовая сеть | Same network environment as the corresponding menuLabels entry. |
