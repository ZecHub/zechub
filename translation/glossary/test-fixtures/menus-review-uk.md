# ZecHub glossary review: Ukrainian (`uk`)

Glossary version 2. Kit: ui.

**Як заповнювати**
- **Стовпець ✅:** напишіть `OK`, якщо вказаний переклад правильний, `keep English`, щоб залишити англійське слово, або ваш варіант перекладу. Один варіант у клітинці. Залиште клітинку порожньою, якщо не впевнені. Не змінюйте стовпець ID.
- **Стовпець Notes (важливо):** для кожного рядка, який ви змінюєте або позначаєте `keep English`, власними словами коротко поясніть причину, наприклад «так кажуть на місцевих біржах і в гаманцях» або «це слово означає поштову адресу». Пишіть у Notes і тоді, коли правильне слово залежить від контексту (дієслово чи іменник, меню чи сторінка), або якщо рядок незрозумілий. Зміни без пояснення можуть не прийняти.

**How to fill in**

- **✅ column:** write `OK` if the shown rendering is right, `keep English` to keep the English word, or the rendering you would use. One rendering per cell. Leave it empty if you are not sure. Do not edit the ID column.
- **Notes column (important):** for every row you change or mark `keep English`, write one short line in your own words saying why, for example "this is what local exchanges and wallets use" or "this word means a street address". Also use Notes when the right word depends on the context (verb or noun, menu or page), or when a row is unclear. Changes without a note may not be accepted.

Names that stay in English in every language (brands, products, programmes) are not in these tables; they are listed in `translation/protected-terms.json`.

**Draft refresh: 2026-11-21 — no native approval implied.** Website snapshot: `264384e3212a0cda9c0b9f773ea4d4193e03b9dd`. Original row numbers and IDs are retained for reviews already in progress. Added rows use a continuation of the numbering; reply by ID where possible. Newly added rows show the actual current display separately from the proposal. Prefilled context in Notes is steward guidance, not a reviewer answer. A reviewed proposal does not change hardcoded UI text automatically.

## Conflicts to decide first

No conflicts.

## Top menu (header) and its submenus
(`navigation`: 73 labels)

| # | ID | English | Ukrainian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | navigation.wallets | Wallets | Гаманці | OK |  |
| 2 | navigation.guides | Guides | Посібники | OK |  |
| 3 | navigation.tutorials | Tutorials | Навчальні матеріали | OK |  |
| 4 | navigation.governance | Governance | Управління | OK |  |
| 5 | navigation.visualizer | Visualizer | Візуалізатор | OK |  |
| 6 | navigation.dao | DAO | DAO | OK |  |
| 7 | navigation.newsletter | Newsletter | Розсилка | OK |  |
| 8 | navigation.donate | Donate | Пожертвувати | OK |  |
| 9 | navigation.explore | Explore | Досліджуйте | Огляд | Correct translation for this case |
| 10 | navigation.developers | Developers | Розробники | OK |  |
| 11 | navigation.community | Community | Спільнота | OK |  |
| 12 | navigation.contribute | Contribute | Долучайтеся | Долучитися | "Долучайтеся" is better for ads as it is calling user to do something. "Долучитися" is more neutral and better translation in this case |
| 13 | navigation.dashboard | Dashboard | Панель приладів | OK |  |
| 14 | navigation.more | More | Більше | OK |  |
| 15 | navigation.usingZcash.label | Use Zcash | Користуйтеся Zcash | Використання Zcash | Much better translation for this case |
| 16 | navigation.usingZcash.buyingZec | Buying ZEC | Купівля ZEC | Купити ZEC | More action oriented translation. |
| 17 | navigation.usingZcash.faucets | Faucets | Крани | Криптокрани | More crypto oriented translation |
| 18 | navigation.usingZcash.wallets | Wallets | Гаманці | OK |  |
| 19 | navigation.usingZcash.exchanges | Exchanges | Біржі | OK |  |
| 20 | navigation.usingZcash.blockExplorers | Block Explorers | Оглядачі блокчейна | OK |  |
| 21 | navigation.usingZcash.shieldedPools | Shielded Pools | Shielded Pools | Захищені пули | Just a translation |
| 22 | navigation.usingZcash.transparentExchangeAddresses | Transparent Exchange Addresses | Прозорі біржові адреси | OK |  |
| 23 | navigation.usingZcash.transactions | Transactions | Транзакції | OK |  |
| 24 | navigation.usingZcash.memos | Memos | Мемо | Примітки | Real translation |
| 25 | navigation.usingZcash.mobileTopUps | Mobile Top Ups | Поповнення мобільного | OK |  |
| 26 | navigation.usingZcash.paymentRequestUris | Payment Request URIs | URI запиту платежу | OK |  |
| 27 | navigation.usingZcash.paymentProcessors | Payment Processors | Платіжні процесори | OK |  |
| 28 | navigation.usingZcash.recoveringFunds | Recovering Funds | Відновлення коштів | OK |  |
| 29 | navigation.usingZcash.tools | Tools | Начиння | Інструменти | Better translation |
| 30 | navigation.usingZcash.useCases | Use Cases | Варіанти використання | OK |  |
| 31 | navigation.usingZcash.useCasesSubmenu.startHere | Start Here | Почніть тут | OK |  |
| 32 | navigation.usingZcash.useCasesSubmenu.acceptPayments | Accept Payments | Приймайте платежі | OK |  |
| 33 | navigation.usingZcash.useCasesSubmenu.freelancePrivacy | Freelance Privacy | Приватність для фрилансерів | OK |  |
| 34 | navigation.usingZcash.useCasesSubmenu.journalistPrivacy | Journalist Privacy | Приватність для журналістів | OK |  |
| 35 | navigation.usingZcash.useCasesSubmenu.keepingRecords | Keeping Records | Ведення обліку | OK |  |
| 36 | navigation.usingZcash.useCasesSubmenu.privateCommunityTreasury | Private Community Treasury | Приватна скарбниця спільноти | OK |  |
| 37 | navigation.usingZcash.useCasesSubmenu.donations | Donations | Пожертви | OK |  |
| 38 | navigation.usingZcash.useCasesSubmenu.sendMoneyPrivately | Send Money Privately | Надсилайте гроші приватно | Надіслати гроші приватно | More correct translation |
| 39 | navigation.zcashCommunity.label | Ecosystem | Екосистема | OK |  |
| 40 | navigation.zcashCommunity.communityBlogs | Community Blogs | Блоги спільноти | OK |  |
| 41 | navigation.zcashCommunity.communityLinks | Community Links | Посилання спільноти | OK |  |
| 42 | navigation.zcashCommunity.communityForum | Community Forum | Форум спільноти | OK |  |
| 43 | navigation.zcashCommunity.communityProjects | Community Projects | Проєкти спільноти | OK |  |
| 44 | navigation.zcashCommunity.zcashMedia | Zcash Media | Медіа Zcash | OK |  |
| 45 | navigation.zcashCommunity.zcashPodcasts | Zcash Podcasts | Подкасти Zcash | OK |  |
| 46 | navigation.zcashCommunity.ecosystemSecurity | Zcash Ecosystem Security | Безпека екосистеми Zcash | OK |  |
| 47 | navigation.zcashCommunity.cypherpunkZeroNFT | Cypherpunk Zero NFT | Cypherpunk Zero NFT | OK |  |
| 48 | navigation.zcashCommunity.zconArchive | Zcon Archive | Архів Zcon | OK |  |
| 49 | navigation.organizations.label | Organizations | Організації | OK |  |
| 50 | navigation.organizations.brand | Brand | Бренд | OK |  |
| 51 | navigation.organizations.coinholderDirectedRetroactiveGrants | CoinHolder Directed Retroactive Grants | Ретроактивні гранти, спрямовані CoinHolder | OK |  |
| 52 | navigation.guidesSubmenu.zgoPaymentProcessor | Zgo Payment Processor | Платіжний процесор Zgo | OK |  |
| 53 | navigation.guidesSubmenu.free2zLive | Free2z Live | Free2z Live | OK |  |
| 54 | navigation.guidesSubmenu.nymVpn | Nym VPN | Nym VPN | OK |  |
| 55 | navigation.guidesSubmenu.usingZecInDefi | Using ZEC in DeFi | Використання ZEC у дефіле | Використання ZEC у DeFi | "дефіле" is completely different word |
| 56 | navigation.guidesSubmenu.usingZecPrivately | Using ZEC Privately | Використання ZEC приватно | OK |  |
| 57 | navigation.guidesSubmenu.raspberryPiZcashdNode | Raspberry Pi Zcashd Node | Вузол Raspberry Pi Zcashd | OK |  |
| 58 | navigation.guidesSubmenu.raspberryPi5ZebraLightwalletdZingo | Raspberry pi5 Zebra Lightwalletd Zingo | Raspberry pi5 Zebra Lightwalletd Zingo | Raspberry Pi5 Zebra Lightwalletd Zingo | Keep English, but use caplital "P" for "Pi" model here. |
| 59 | navigation.guidesSubmenu.raspberryPiZebraNode | Raspberry Pi Zebra Node | Вузол Raspberry Pi Zebra | OK |  |
| 60 | navigation.guidesSubmenu.akashNetwork | Akash Network | Akash Network | OK |  |
| 61 | navigation.guidesSubmenu.avalancheRedbridge | Avalanche RedBridge | Avalanche RedBridge | OK |  |
| 62 | navigation.guidesSubmenu.zkoolMultisig | Zkool Multisig | Мультипідпис Zkool | OK |  |
| 63 | navigation.guidesSubmenu.ywalletFrostDemo | Ywallet FROST Demo | Демо Ywallet FROST | OK |  |
| 64 | navigation.guidesSubmenu.blockchainExplorers | Blockchain Explorers | Оглядачі блокчейну | OK |  |
| 65 | navigation.guidesSubmenu.btcPayServerPlugin | BTCPayServer Plugin | Плагін BTCPayServer | OK |  |
| 66 | navigation.guidesSubmenu.visualizingZcashNetwork | Visualizing the Zcash Network | Візуалізація мережі Zcash | OK |  |
| 67 | navigation.guidesSubmenu.visualizingZcashAddresses | Visualizing Zcash Addresses | Візуалізація адрес Zcash | OK |  |
| 68 | navigation.guidesSubmenu.zcashImprovementProposals | Zcash Improvement Proposals | Пропозиції щодо вдосконалення Zcash | OK |  |
| 69 | navigation.guidesSubmenu.zingolibAndZainoTutorial | Zingolib and Zaino Tutorial | Посібник з Zingolib і Zaino | OK |  |
| 70 | navigation.guidesSubmenu.zenithInstallation | Zenith Installation | Встановлення Zenith | OK |  |
| 71 | navigation.guidesSubmenu.zeroKnowledgeVsDecoys | Zero Knowledge vs Decoy Systems | Нульове розголошення знань проти систем-приманок | Нульове розголошення проти систем із приманками | A bit better translation |
| 72 | navigation.overview | Overview | Огляд | OK |  |
| 73 | navigation.shop | Shop | Магазин | OK |  |

## Submenu entries (page names in the menus)
(`menuLabels`: 81 labels)

| # | ID | English | Ukrainian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | menuLabels.Accept Payments | Accept Payments | Приймати платежі | OK |  |
| 2 | menuLabels.Akash Network Zebra | Zebra on Akash | Akash Network Zebra | OK |  |
| 3 | menuLabels.Avalanche RedBridge | Avalanche RedBridge | Avalanche RedBridge | OK |  |
| 4 | menuLabels.BTCPayServer Zcash Plugin | BTCPayServer Zcash Plugin | Плагін Zcash для BTCPayServer | OK |  |
| 5 | menuLabels.Blockchain Explorers | Blockchain Explorers | Блокчейн-експлорери | Оглядачі блокчейну | Consistent with other translations |
| 6 | menuLabels.Brand | Brand | Бренд | OK |  |
| 7 | menuLabels.Buying ZEC | Buying ZEC | Купівля ZEC | OK |  |
| 8 | menuLabels.Community Blogs | Community Blogs | Блоги спільноти | OK |  |
| 9 | menuLabels.Community Forum | Community Forum | Форум спільноти | OK |  |
| 10 | menuLabels.Community Links | Community Links | Посилання спільноти | OK |  |
| 11 | menuLabels.Community Projects | Community Projects | Проєкти спільноти | OK |  |
| 12 | menuLabels.Contribute | Contribute | Зробити внесок | OK |  |
| 13 | menuLabels.Cypherpunk Zero NFT | Cypherpunk Zero NFT | Cypherpunk Zero NFT | OK |  |
| 14 | menuLabels.DAO | DAO | DAO | OK |  |
| 15 | menuLabels.Developers | Developers | Розробники | OK |  |
| 16 | menuLabels.Donations | Donations | Пожертви | OK |  |
| 17 | menuLabels.Exchanges | Exchanges | Біржі | OK |  |
| 18 | menuLabels.Extras | Extras | Додатково | OK |  |
| 19 | menuLabels.Faucets | Faucets | Крани | Криптокран | More focused translation, same as in other places. |
| 20 | menuLabels.Free2z Live | Free2z Live | Free2z Live | OK |  |
| 21 | menuLabels.Freelance Privacy | Freelance Privacy | Фрилансова приватність | OK |  |
| 22 | menuLabels.Governance | Governance | Управління | OK |  |
| 23 | menuLabels.Guides | Guides | Посібники | OK |  |
| 24 | menuLabels.How to Participate | How to Participate | Як взяти участь | OK |  |
| 25 | menuLabels.Journalist Privacy | Journalist Privacy | Приватність журналістів | OK |  |
| 26 | menuLabels.Keeping Records | Keeping Records | Ведення записів | OK |  |
| 27 | menuLabels.Memos | Memos | Мемо | Примітки | Correct translation |
| 28 | menuLabels.Mobile Top Ups | Mobile Top Ups | Поповнення мобільного | OK |  |
| 29 | menuLabels.Newsletter | Newsletter | Інформаційний бюлетень | Розсилка | Better translation here |
| 30 | menuLabels.Nym VPN | Nym VPN | Nym VPN | OK |  |
| 31 | menuLabels.Payment Processors | Payment Processors | Платіжні процесори | OK |  |
| 32 | menuLabels.Payment Request URIs | Payment Request URIs | URI запиту платежу | OK |  |
| 33 | menuLabels.Podcast | Podcast | Подкаст | OK |  |
| 34 | menuLabels.Private Community Treasury | Private Community Treasury | Приватна скарбниця спільноти | OK |  |
| 35 | menuLabels.Raspberry Pi 4 Full Node | Zebra + Zallet on Raspberry Pi 4 | Повний вузол на Raspberry Pi 4 | OK |  |
| 36 | menuLabels.Raspberry pi 4 Zebra Node | Zebra on Raspberry Pi 4 | Вузол Zebra на Raspberry Pi 4 | OK |  |
| 37 | menuLabels.Raspberry pi5 Zebra Lightwalletd Zingo | Zebra stack on Raspberry Pi 5 | Raspberry pi5 Zebra Lightwalletd Zingo | Raspberry Pi5 Zebra Lightwalletd Zingo | Capital "P" in "Pi" |
| 38 | menuLabels.Recovering Funds | Recovering Funds | Відновлення коштів | OK |  |
| 39 | menuLabels.Research | Research | Дослідження | OK |  |
| 40 | menuLabels.Send Money Privately | Send Money Privately | Надсилайте гроші приватно | Надіслати гроші приватно | "Надсилайте" more ads oriented translation |
| 41 | menuLabels.Shielded Pools | Shielded Pools | Shielded пули | OK |  |
| 42 | menuLabels.Sitemap | Sitemap | Мапа сайту | OK |  |
| 43 | menuLabels.Start Here | Start Here | Почніть тут | OK |  |
| 44 | menuLabels.Store | Store | Магазин | OK |  |
| 45 | menuLabels.Tools | Tools | Інструменти | OK |  |
| 46 | menuLabels.Transactions | Transactions | Транзакції | OK |  |
| 47 | menuLabels.Transparent Exchange Addresses | Transparent Exchange Addresses | Прозорі адреси бірж | OK |  |
| 48 | menuLabels.Tutorials | Tutorials | Посібники | OK |  |
| 49 | menuLabels.Use Cases | Use Cases | Варіанти використання | OK |  |
| 50 | menuLabels.Using ZEC Privately | Using ZEC Privately | Приватне використання ZEC | OK |  |
| 51 | menuLabels.Using ZEC in DeFi | Using ZEC in DeFi | Використання ZEC у DeFi | OK |  |
| 52 | menuLabels.Using Zcash | Using Zcash | Використання Zcash | OK |  |
| 53 | menuLabels.Visual Identity | Visual Identity | Візуальна ідентичність | OK |  |
| 54 | menuLabels.Visualizer | Visualizer | Візуалізатор | OK |  |
| 55 | menuLabels.Visualizing Zcash Addresses | Visualizing Zcash Addresses | Візуалізація адрес Zcash | OK |  |
| 56 | menuLabels.Visualizing the Zcash Network | Visualizing the Zcash Network | Візуалізація мережі Zcash | OK |  |
| 57 | menuLabels.Wallets | Wallets | Гаманці | OK |  |
| 58 | menuLabels.Ywallet FROST Demo | Ywallet FROST Demo | Демонстрація Ywallet FROST | OK |  |
| 59 | menuLabels.ZIPs & Grants | ZIPs & Grants | ZIPs і гранти | OK |  |
| 60 | menuLabels.Zcash Community | Zcash Community | Спільнота Zcash | OK |  |
| 61 | menuLabels.Zcash Ecosystem Security | Zcash Ecosystem Security | Безпека екосистеми Zcash | OK |  |
| 62 | menuLabels.Zcash Governance | Zcash Governance | Управління Zcash | OK |  |
| 63 | menuLabels.Zcash Improvement Proposals | Zcash Improvement Proposals | Пропозиції щодо вдосконалення Zcash | OK |  |
| 64 | menuLabels.Zcash Media | Zcash Media | Медіа Zcash | OK |  |
| 65 | menuLabels.Zcash Organizations | Zcash Organizations | Організації Zcash | OK |  |
| 66 | menuLabels.Zcash Podcasts | Zcash Podcasts | Подкасти Zcash | OK |  |
| 67 | menuLabels.Zcon Archive | Zcon Archive | Архів Zcon | OK |  |
| 68 | menuLabels.Zcon Vozes Archive | Zcon Vozes Archive | Архів Zcon Vozes | OK |  |
| 69 | menuLabels.Zenith Installation | Zenith Installation | Встановлення Zenith | OK |  |
| 70 | menuLabels.Zero-Knowledge vs Decoys | Zero-Knowledge vs Decoys | Нульове розголошення vs приманки | Нульове розголошення проти систем із приманками | Consistent translation with other places |
| 71 | menuLabels.Zgo Payment Processor | Zgo Payment Processor | Платіжний процесор Zgo | OK |  |
| 72 | menuLabels.Zingolib and Zaino Tutorial | Zingolib and Zaino Tutorial | Посібник із Zingolib та Zaino | OK |  |
| 73 | menuLabels.Zkool Multisig | Zkool Multisig | Мультипідпис Zkool | OK |  |
| 74 | menuLabels.Custodial Exchanges | Custodial Exchanges | Кастодіальні біржі | OK |  |
| 75 | menuLabels.Zcash Use Cases | Zcash Use Cases | Варіанти використання Zcash | OK |  |
| 76 | menuLabels.Zcash Tech | Zcash Tech | Технології Zcash | OK |  |
| 77 | menuLabels.Privacy Tools | Privacy Tools | Інструменти приватності | OK |  |
| 78 | menuLabels.Glossary & FAQ's | Glossary & FAQ's | Глосарій і FAQ | OK |  |
| 79 | menuLabels.Pay for AI | Pay for AI | Оплата ШІ | OK |  |
| 80 | menuLabels.Community Building | Community Building | Community Building | OK |  |
| 81 | menuLabels.Nym Mixnet Wallet Setup | Nym Mixnet Wallet Setup | Nym Mixnet Wallet Setup | OK |  |

## Yellow coin menu (bottom right)
(`exploreMenu`: 15 labels)

| # | ID | English | Ukrainian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | exploreMenu.Full Explore | Full Explore | Повне дослідження | Повний огляд | Better for this case |
| 2 | exploreMenu.Start Here | Start Here | Почніть тут | OK |  |
| 3 | exploreMenu.Tutorials | Tutorials | Посібники | OK |  |
| 4 | exploreMenu.Using Zcash | Using Zcash | Використання Zcash | OK |  |
| 5 | exploreMenu.Guides | Guides | Керівництва | OK |  |
| 6 | exploreMenu.Zcash Tech | Zcash Tech | Технології Zcash | OK |  |
| 7 | exploreMenu.Zcash Organizations | Zcash Organizations | Організації Zcash | OK |  |
| 8 | exploreMenu.Zcash Community | Zcash Community | Спільнота Zcash | OK |  |
| 9 | exploreMenu.Privacy Tools | Privacy Tools | Інструменти приватності | OK |  |
| 10 | exploreMenu.Research | Research | Дослідження | OK |  |
| 11 | exploreMenu.Glossary & FAQs | Glossary & FAQs | Глосарій і FAQ | OK |  |
| 12 | exploreMenu.Contribute | Contribute | Зробити внесок | OK |  |
| 13 | exploreMenu.For Forks & Maintainers | For Forks & Maintainers | Для форків і супровідників | OK |  |
| 14 | exploreMenu.Fork zechub-wiki | Fork zechub-wiki | Форк zechub-wiki | OK |  |
| 15 | exploreMenu.Fork zechub | Fork zechub | Форк zechub | OK |  |

## Side menu on article pages
(`sideMenu`: 2 labels)

| # | ID | English | Ukrainian | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|
| 1 | sideMenu.navigation | Navigation | Навігація | OK |  |
| 2 | sideMenu.explore | Explore | Дослідити | Огляд | More compact and better for this case and also consistent with other translations |

## New or previously missing dictionary menu rows
(`frontend`: 69 labels)

| # | ID | English | Displayed now | Proposed | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|---|
| 172 | menuLabels.Use Zcash | Use Zcash | Використовуйте Zcash | Використовуйте Zcash | Використання Zcash | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 173 | menuLabels.Block Explorers | Block Explorers | Блок-експлорери | Блок-експлорери | Оглядачі блоків | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 174 | menuLabels.Ecosystem | Ecosystem | Екосистема | Екосистема | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 175 | menuLabels.Raspberry Pi Zcashd Node | Raspberry Pi Zcashd Node | Вузол Raspberry Pi Zcashd | Вузол Raspberry Pi Zcashd | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 176 | menuLabels.Raspberry Pi Zebra Node | Raspberry Pi Zebra Node | Вузол Raspberry Pi Zebra | Вузол Raspberry Pi Zebra | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 177 | menuLabels.Zero Knowledge vs Decoy Systems | Zero Knowledge vs Decoy Systems | Системи нульового розголошення vs системи-обманки | Системи нульового розголошення vs системи-обманки | Нульове розголошення знань проти систем-приманок | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 178 | menuLabels.Organizations | Organizations | Організації | Організації | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 179 | menuLabels.Zallet Quick Reference Guide | Zallet Quick Reference Guide | Zallet Quick Reference Guide | Zallet Quick Reference Guide | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 180 | menuLabels.Spend Zcash | Spend Zcash | Витратити Zcash | Витратити Zcash | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 181 | menuLabels.Places to Spend ZEC | Places to Spend ZEC | Місця, де можна витратити ZEC | Місця, де можна витратити ZEC | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 182 | menuLabels.Free2Z Livestreaming | Free2Z Livestreaming | Free2Z Прямі трансляції | Free2Z Прямі трансляції | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 183 | menuLabels.Hardened Zebrad | Hardened Zebrad | Зміцнений Zebrad | Зміцнений Zebrad | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 184 | menuLabels.Migration Guide Zcashd To Zebrad Zallet | Migration Guide Zcashd To Zebrad Zallet | Посібник з міграції Zcashd до Zebrad Zallet | Посібник з міграції Zcashd до Zebrad Zallet | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 185 | menuLabels.My First Zcash Workbook | My First Zcash Workbook | Мій перший робочий зошит Zcash | Мій перший робочий зошит Zcash | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 186 | menuLabels.Verifying Zcash Releases | Verifying Zcash Releases | Перевірка релізів Zcash | Перевірка релізів Zcash | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 187 | menuLabels.Viewing Key Transaction Export | Viewing Key Transaction Export | Експорт транзакцій Viewing Key | Експорт транзакцій Viewing Key | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 188 | menuLabels.Brave Wallet Guide | Brave Wallet Guide | Посібник із Brave Wallet | Посібник із Brave Wallet | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 189 | menuLabels.Akash Network Zcashd | Akash Network Zcashd | Мережа Akash Zcashd | Мережа Akash Zcashd | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 190 | menuLabels.CoinHolder Directed Retroactive Grants | CoinHolder Directed Retroactive Grants | Ретроактивні гранти, спрямовані CoinHolder | Ретроактивні гранти, спрямовані CoinHolder | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 191 | menuLabels.Browse all Use Zcash | Browse all Use Zcash | Browse all Use Zcash | Усе про використання Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 192 | menuLabels.More orgs | More orgs | More orgs | Інші організації | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 193 | menuLabels.Browse all Guides | Browse all Guides | Browse all Guides | Усі посібники | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 194 | menuLabels.Data | Data | Data | Data | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 195 | menuLabels.Network | Network | Network | Мережа | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 196 | menuLabels.Ecosystem Dashboard | Ecosystem Dashboard | Ecosystem Dashboard | Ecosystem Dashboard | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 197 | menuLabels.Protocol Parameters | Protocol Parameters | Protocol Parameters | Protocol Parameters | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 198 | menuLabels.All Visualizers | All Visualizers | All Visualizers | All Visualizers | Усі візуалізатори | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 199 | menuLabels.Network & Infrastructure | Network & Infrastructure | Network & Infrastructure | Мережа та інфраструктура | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 200 | menuLabels.Value Pools | Value Pools | Value Pools | Value Pools | Пули вартості | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 201 | menuLabels.zk-SNARK Proofs | zk-SNARK Proofs | zk-SNARK Proofs | zk-SNARK Proofs | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 202 | menuLabels.Consensus | Consensus | Consensus | Консенсус | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 203 | menuLabels.Hash Function | Hash Function | Hash Function | Hash Function | Хеш-функція | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 204 | menuLabels.Zcash Keys | Zcash Keys | Zcash Keys | Ключі Zcash | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 205 | menuLabels.Learn Zcash | Learn Zcash | Learn Zcash | Вивчити Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 206 | menuLabels.Zcash Basics | Zcash Basics | Zcash Basics | Zcash Basics | Основи Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 207 | menuLabels.Who Can See Your Payment? | Who Can See Your Payment? | Who Can See Your Payment? | Who Can See Your Payment? | Хто може бачити ваш платіж? | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 208 | menuLabels.New User Guide | New User Guide | New User Guide | Посібник для нових користувачів | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 209 | menuLabels.Monetary Policy | Monetary Policy | Monetary Policy | Monetary Policy | Монетарна політика | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 210 | menuLabels.How Zcash Is Organized | How Zcash Is Organized | How Zcash Is Organized | How Zcash Is Organized | Як влаштований Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 211 | menuLabels.Zcash Evolution | Zcash Evolution | Zcash Evolution | Zcash Evolution | Еволюція Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 212 | menuLabels.Crosslink Protocol | Crosslink Protocol | Crosslink Protocol | Crosslink Protocol | Протокол Crosslink | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 213 | menuLabels.Project Tachyon | Project Tachyon | Project Tachyon | Project Tachyon | Проєкт Tachyon | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 214 | menuLabels.Zcash Library | Zcash Library | Zcash Library | Zcash Library | Бібліотека Zcash | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 215 | menuLabels.FAQ | FAQ | FAQ | FAQ | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 216 | menuLabels.Full Nodes | Full Nodes | Full Nodes | Full Nodes | Повні вузли | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 217 | menuLabels.Zebra + Zallet on Raspberry Pi 4 | Zebra + Zallet on Raspberry Pi 4 | Zebra + Zallet on Raspberry Pi 4 | Повний вузол на Raspberry Pi 4 | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 218 | menuLabels.Zakura Node | Zakura Node | Zakura Node | Zakura Node | Вузол Zakura | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 219 | menuLabels.Zakura on Akash | Zakura on Akash | Zakura on Akash | Zakura on Akash | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 220 | menuLabels.Chain State Explorer | Chain State Explorer | Chain State Explorer | Chain State Explorer | Оглядач стану блокчейну | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 221 | menuLabels.Network Upgrades | Network Upgrades | Network Upgrades | Оновлення мережі | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). |
| 222 | menuLabels.Unified Addresses | Unified Addresses | Unified Addresses | Unified Addresses | Уніфіковані адреси | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 223 | menuLabels.Viewing Keys | Viewing Keys | Viewing Keys | Viewing Keys | Ключі перегляду | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 224 | menuLabels.FROST Threshold Signatures | FROST Threshold Signatures | FROST Threshold Signatures | FROST Threshold Signatures | Порогові підписи FROST | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 225 | menuLabels.Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | Shielded Assets (ZSAs) | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 226 | menuLabels.Post-Quantum Security | Post-Quantum Security | Post-Quantum Security | Post-Quantum Security | Постквантова безпека | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. |
| 227 | menuLabels.Browse all Learn Zcash | Browse all Learn Zcash | Browse all Learn Zcash | Усі матеріали про Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 228 | menuLabels.Browse all Ecosystem | Browse all Ecosystem | Browse all Ecosystem | Уся екосистема | Переглянути всю екосистему | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 229 | menuLabels.Browse all articles | Browse all articles | Browse all articles | Усі статті | Переглянути усі статті | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. |
| 230 | sideMenu.continueReading.heading | Continue reading | Продовжити читання | Продовжити читання | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 231 | sideMenu.continueReading.previous | Previous | Назад | Назад | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 232 | sideMenu.continueReading.next | Next | Далі | Далі | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 233 | sideMenu.continueReading.nextStep | Next step | Наступний крок | Наступний крок | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 234 | common.language | Language | Мова | Мова | Language | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 235 | common.search | Search | Пошук | Пошук | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 236 | common.close | Close | Закрити | Закрити | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 237 | common.languageSearch | Search languages | Пошук мов | Пошук мов | Search languages | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 238 | common.languageSuggested | Suggested | Рекомендовані | Рекомендовані | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 239 | common.languageAll | All languages | Усі мови | Усі мови | All languages | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |
| 240 | common.languageNone | No language found | Мову не знайдено | Мову не знайдено | OK | Context (not reviewer answer): Current website/dictionary rendering (not native-approved). |

## Current header aliases, group headings and source-only menu labels
(`frontend`: 66 labels)

| # | ID | English | Displayed now | Proposed | ✅ Confirmed | Notes |
|---:|---|---|---|---|---|---|
| 241 | menuLabels.Start here | Start here | Start here | Почніть тут | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 242 | menuLabels.How Zcash works | How Zcash works | How Zcash works | Як працює Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 243 | menuLabels.Go deeper | Go deeper | Go deeper | Заглибтеся | Дізнатися більше | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 244 | menuLabels.Visualize | Visualize | Visualize | Візуалізації | Візуалізація | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 245 | menuLabels.Reference | Reference | Reference | Довідник | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 246 | menuLabels.More | More | More | Більше | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 247 | menuLabels.Get started | Get started | Get started | Розпочати | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 248 | menuLabels.Spend & pay | Spend & pay | Spend & pay | Покупки й платежі | Витрати та платежі | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 249 | menuLabels.Understand | Understand | Understand | Розібратися | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 250 | menuLabels.Community | Community | Community | Спільнота | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 251 | menuLabels.Media & events | Media & events | Media & events | Медіа та події | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 252 | menuLabels.Organizations & governance | Organizations & governance | Organizations & governance | Організації та врядування | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 253 | menuLabels.Live data | Live data | Live data | Дані в реальному часі | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 254 | menuLabels.Protocol | Protocol | Protocol | Протокол | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 255 | menuLabels.Cryptography | Cryptography | Cryptography | Криптографія | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 256 | menuLabels.Addresses & assets | Addresses & assets | Addresses & assets | Адреси й активи | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 257 | menuLabels.Run a node | Run a node | Run a node | Запустити вузол | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 258 | menuLabels.Upgrade & verify | Upgrade & verify | Upgrade & verify | Оновлення й перевірка | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 259 | menuLabels.Wallets & signing | Wallets & signing | Wallets & signing | Гаманці й підписання | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 260 | menuLabels.Privacy & networks | Privacy & networks | Privacy & networks | Приватність і мережі | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 261 | menuLabels.Payments & creators | Payments & creators | Payments & creators | Платежі й автори | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 262 | menuLabels.DeFi & swaps | DeFi & swaps | DeFi & swaps | DeFi та обміни | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 263 | menuLabels.Developer tools | Developer tools | Developer tools | Інструменти розробника | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/navigation.ts / GroupedLinks. |
| 264 | menuLabels.Getting started | Getting started | Getting started | Початок роботи | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 265 | frontend.readingNextGroup.Wallets and hardware | Wallets and hardware | Wallets and hardware | Гаманці й обладнання | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 266 | menuLabels.Wallets and hardware | Wallets and hardware | Wallets and hardware | Гаманці й обладнання | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 267 | frontend.readingNextGroup.Privacy | Privacy | Privacy | Privacy | Приватність | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 268 | menuLabels.Privacy | Privacy | Privacy | Privacy | Приватність | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 269 | frontend.readingNextGroup.Payments and DeFi | Payments and DeFi | Payments and DeFi | Платежі та DeFi | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 270 | menuLabels.Payments and DeFi | Payments and DeFi | Payments and DeFi | Платежі та DeFi | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 271 | frontend.readingNextGroup.Run a node | Run a node | Run a node | Запустити вузол | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 272 | frontend.readingNextGroup.Deploy on Akash | Deploy on Akash | Deploy on Akash | Розгортання на Akash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 273 | menuLabels.Deploy on Akash | Deploy on Akash | Deploy on Akash | Розгортання на Akash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 274 | frontend.readingNextGroup.Developer tools | Developer tools | Developer tools | Інструменти розробника | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 275 | frontend.readingNextGroup.Explore the network | Explore the network | Explore the network | Дослідити мережу | Оглянути мережу | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 276 | menuLabels.Explore the network | Explore the network | Explore the network | Дослідити мережу | Оглянути мережу | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 277 | frontend.readingNextGroup.Media | Media | Media | Медіа | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 278 | menuLabels.Media | Media | Media | Медіа | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 279 | frontend.readingNextGroup.Understand Zcash | Understand Zcash | Understand Zcash | Зрозуміти Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 280 | menuLabels.Understand Zcash | Understand Zcash | Understand Zcash | Зрозуміти Zcash | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 281 | frontend.readingNextGroup.ZecHub and resources | ZecHub and resources | ZecHub and resources | ZecHub і ресурси | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 282 | menuLabels.ZecHub and resources | ZecHub and resources | ZecHub and resources | ZecHub і ресурси | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 283 | frontend.readingNextGroup.Swaps and exchanges | Swaps and exchanges | Swaps and exchanges | Обміни та біржі | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 284 | menuLabels.Swaps and exchanges | Swaps and exchanges | Swaps and exchanges | Обміни та біржі | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 285 | frontend.readingNextGroup.Pay and get paid | Pay and get paid | Pay and get paid | Платити й отримувати платежі | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 286 | menuLabels.Pay and get paid | Pay and get paid | Pay and get paid | Платити й отримувати платежі | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 287 | frontend.readingNextGroup.Understand | Understand | Understand | Розібратися | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 288 | frontend.readingNextGroup.Mining | Mining | Mining | Mining | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 289 | menuLabels.Mining | Mining | Mining | Mining | OK | Context (not reviewer answer): Current English fallback/placeholder; native rendering or explicit keep-English decision needed. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 290 | frontend.readingNextGroup.Tools | Tools | Tools | Інструменти | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 291 | frontend.readingNextGroup.Governance and security | Governance and security | Governance and security | Врядування та безпека | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 292 | menuLabels.Governance and security | Governance and security | Governance and security | Врядування та безпека | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 293 | frontend.readingNextGroup.Calls and events | Calls and events | Calls and events | Зустрічі та події | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / ContinueReading. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 294 | menuLabels.Calls and events | Calls and events | Calls and events | Зустрічі та події | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/constants/readingPaths.ts / SideMenu. |
| 295 | frontend.drawer.Dashboard | Dashboard | Dashboard | Панель керування | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 296 | frontend.drawer.Visualizer | Visualizer | Visualizer | Візуалізатор | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 297 | frontend.drawer.Builders | Builders | Builders | Розробники | Розробники | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 298 | frontend.drawer.Bounties | Bounties | Bounties | Баунті | Завдання з винагородою | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 299 | frontend.drawer.Explore | Explore | Explore | Досліджуйте | Огляд | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 300 | frontend.drawer.Pages | Pages | Pages | Сторінки | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/Navigation/Navigation.tsx / mobile drawer. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 301 | navigation.preferences | Preferences | Preferences | Налаштування | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. |
| 302 | frontend.accessible.Open menu | Open menu | Open menu | Відкрити меню | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 303 | frontend.accessible.Close menu | Close menu | Close menu | Закрити меню | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 304 | frontend.accessible.Toggle theme | Toggle theme | Toggle theme | Змінити тему | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 305 | frontend.accessible.Sections | Sections | Sections | Розділи | OK | Context (not reviewer answer): Coordinator/AI draft suggestion, not native-approved. Display is selected by src/components/Navigation/Navigation.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |
| 306 | frontend.series.Overview | Overview | Overview | Огляд | OK | Context (not reviewer answer): Reuses current same-label dictionary wording (not native-approved). Display is selected by src/components/SideMenu/SideMenu.tsx. Currently source-only/hardcoded: accepting a word does not localize this component by itself. |

## Historical row continuity

Existing name-only or removed-key rows are retained so older reviewer references are not lost. Full protected names remain English; retaining their historical rows does not add them to the review scope.
