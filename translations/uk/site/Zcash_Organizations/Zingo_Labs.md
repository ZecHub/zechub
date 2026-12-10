# Zingo Labs

**Zingo Labs** — це команда з відкритим кодом, яка створює програмне забезпечення Zcash для гаманців та інфраструктури. Вона розробляє гаманець **Zingo** для мобільних пристроїв і комп’ютерів, бібліотеку гаманця **Zingolib** та **Zaino** — індексатор, який обслуговує гаманці й оглядачі блоків на основі вузла Zebra.

<OrgLinks items='[{"label": "Вебсайт", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## Коротко

| | |
|---|---|
| **Продукти** | гаманець Zingo (мобільні пристрої та комп’ютери), Zingolib, Zaino, zingo-cli |
| **Інші проєкти** | робота над стеком Z3, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **Фінансування** | Zcash Community Grants та інше фінансування екосистеми |
| **Співпраця** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Гаманець Zingo

Zingo — це захищений гаманець Zcash для Android, iOS і комп’ютерів. Він створений на основі Zingolib і має адресну книгу, захищені примітки та підтримує кілька мов. Завантажити застосунок можна на [zingolabs.org](https://zingolabs.org/).

- **Ironwood.** Zingo випустила підтримку Ironwood після активації оновлення мережі 28 липня 2026 року. Кошти, які ви надсилаєте, надходять до Ironwood, а решта залишається в Orchard. Випуск для iOS затримався через перевірку Apple. Zingo повідомила, що цей випуск іще не містив приватності мікснету Nym.
- **Zingo 3.0 (31 жовтня).** У мобільному застосунку з’явилася підтримка NU7 і вкладка обміну з котируваннями, депозитами, відстеженням у реальному часі та історією, пов’язана з оглядачем SwapKit. Також було оновлено головні екрани.

Щоб дізнатися, як він порівнюється з іншими гаманцями, перегляньте [список гаманців](/wallets). Завжди завантажуйте застосунок з офіційного сайту або зі сторінок магазинів і читайте примітки до випуску перед оновленням.

## Zingolib та zingo-cli

**Zingolib** — це бібліотека Rust, на якій працює Zingo. Вона надає іншим застосункам функції гаманця, а **zingo-cli** — це легкий гаманець командного рядка, який взаємодіє з індексатором, таким як Zaino. Дивіться [Zingolib та Zaino посібник](/guides/zingolib-and-zaino-tutorial).

## Zaino

**Zaino** — це індексатор Rust для блокчейну Zcash. Він зчитує дані ланцюга з валідатора [Zebra](/zcash-tech/zebra-full-node) та обслуговує гаманці, оглядачі й інші клієнти, зокрема надає дані про фіналізований ланцюг і мемпул. Він є частиною [стеку Z3](/zcash-tech/z3-stack) і має замінити lightwalletd, оскільки підтримка zcashd завершилася 18 липня 2026 року. Дивіться [Zaino](/zcash-tech/zaino).

Фінансування Zaino надходило через Zcash Community Grants. Грант на річне технічне обслуговування, запропонований у травні 2026 року, відклали в червні 2026 року до готовності Zaino до використання у виробничому середовищі. Перевіряйте примітки до випуску проєкту, щоб дізнатися про його поточний стан.

## Інші проєкти

| Проєкт | Що це |
|---|---|
| Z3 | Ініціатива із заміни zcashd на Zebra, Zaino та Zallet. Команда Zingo повідомляє, що витрачає на неї більшу частину свого часу розробки Rust |
| ZeWIF | Формат обміну даними гаманців, розроблений спільно з Blockchain Commons |
| ZExCavator | Проєкт відновлення старих файлів гаманців, започаткований Джеймсом Кацем разом зі спільнотою Zcash Brasil. Робота над ним триває. Інформацію про відновлення дивіться на сторінці [Відновлення коштів](/using-zcash/recovering-funds) |
| Chasqui | Проєкт, що збирає та уточнює статистику Zcash |
| zcash-local-net | Інструменти для запуску й керування вузлами Zcash, індексаторами та легкими клієнтами для тестування інтеграції |

## Хакфест у Римі

Нагорода Zcash Community Grants, затверджена в лютому 2026 року, профінансувала двотижневий хакфест Zingo Labs у Римі в травні. Згідно з дописом за підсумками, учасники інтегрували мікснет Nym у Zingolib, щоб гаманці на основі Zingolib могли надсилати транзакції в мережу через Nym, а також відвідали Zcash Dev Summit, ZKProof і Eurocrypt.

## Пов’язані сторінки

- [Zaino](/zcash-tech/zaino): докладно про індексатор
- [стек Z3](/zcash-tech/z3-stack): Zebra, Zaino та Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation): підтримує Zebra і співпрацює з Zingo Labs над Zaino
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): фінансує проєкти Zingo Labs
- [Відновлення коштів](/using-zcash/recovering-funds): інструменти для старих гаманців

## Джерела

- [Ironwood у Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833), форум спільноти Zcash, 28 липня 2026 року
- [Zingo випуск 3.0.0](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs: Zcash від кожного для всіх](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), форум спільноти Zcash
- [Zingo Labs Хакфест, пропозиція щодо гранту](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) та [Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849), форум спільноти Zcash
