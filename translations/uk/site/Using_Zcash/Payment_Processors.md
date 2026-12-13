<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редагувати сторінку"/>
</a>

# Zcash Payment Процесори

Вісім способів приймати ZEC як продавець — порівняння пліч-о-пліч. Кожен перевірено за власним сайтом і API постачальника **29 липня 2026 року**. Підтримка монет із приватністю часто змінюється, тож перед інтеграцією перевірте інформацію на сайті постачальника.

## Який обрати

Для максимальної приватності й контролю використовуйте **BTCPay Server**, розміщений на власному сервері **CipherPay** або **Zcash Payment Service**, якщо можете додати трохи коду на свій сайт. Усі три підтримують захищені платежі, мають відкритий вихідний код і не зберігають ваші кошти.

Якщо приймаєте платежі в крамниці, а не онлайн, скористайтеся **Flexa**.

Якщо потрібен хостований шлюз і вас влаштовують прозорі платежі, скористайтеся **NOWPayments**. **Plisio** призупинив приймання платежів (див. датоване повідомлення в описі нижче), тож поки не обирайте його.

Варто ще раз нагадати про одне застереження: процесор, що підтримує лише прозорі платежі, публікує суму й адресу кожного платежу в блокчейні. А будь-якому хостованому некастодіальному процесору ви передаєте ключ перегляду, тож компанія може бачити ваші платежі, хоча й не може їх витрачати. Уникнути цього можна лише за самостійного розміщення.

**Попередження щодо сервісу ZGo, 29 липня 2026 року.** Серверна частина ZGo за адресою api.zgo.cash повертала HTTP 503 на кожному кінцевому пункті під час перевірки цієї сторінки. Проєкт не покинутий, а його супровідник цього місяця брав активну участь у спільноті, але перш ніж покладатися на сервіс, переконайтеся, що він працює.

## Порівняння варіантів

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Як читати картки

- **Кастодіальне зберігання** — чи зберігає процесор ваші ZEC. Некастодіальний означає, що вони надходять у гаманець, який контролюєте ви.
- **Захищені ZEC** — чи можна отримувати платежі в захищений пул. «Лише прозорі» означає, що сума й адреси публічні в блокчейні.
- **Самостійне розміщення** — чи можете ви самостійно запускати програмне забезпечення, без посередництва компанії.
- **Комісія продавця** не включає мережеві комісії Zcash, які хтось сплачує в кожному випадку.

Якщо постачальник не публікує певну інформацію, в описі зазначено «не вказано» або «не задокументовано», а не зроблено припущення. Це не те саме, що «немає».

## [CipherPay](https://www.cipherpay.app)

*Приймайте Zcash за лічені хвилини, некастодіально, без даних покупця та посередників.*

Ви надаєте CipherPay ключ лише для перегляду, тож платежі надходять безпосередньо у ваш гаманець, а сервіс ніколи не зберігає кошти. Для кожного рахунку-фактури використовується нова адреса.

Лише Orchard. Немає Sapling чи підтримки прозорих платежів, хоча в README репозиторію згадується Sapling.

Комісія становить 1% за платіж, а за самостійного розміщення її взагалі немає. Усе має відкритий вихідний код і доступне як бінарний файл Rust зі SQLite або як образ Docker. KYC не потрібен, і покупцям не потрібен обліковий запис.

Інтеграції охоплюють Shopify, WooCommerce, REST API, хостовану сторінку оплати, платіжні посилання та QR-коди для особистих розрахунків.

Варто зважити на дві речі. Сервіс запустили в лютому 2026 року, і опублікованого аудиту безпеки немає. А на хостованому тарифі оператор зберігає ваш ключ перегляду, тож може бачити ваші платежі. Самостійне розміщення усуває цю проблему. Захищені платежі також остаточні, тому для повернення коштів покупець має надати вам адресу.

**Востаннє перевірено:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server — це процесор платежів у криптовалюті з відкритим вихідним кодом, який розміщується на власному сервері.*

Це найкращий варіант щодо зберігання коштів. Серверна частина гаманця працює лише для перегляду й не зберігає seed чи секретний ключ, тож навіть зламаний сервер не зможе витратити ваші гроші.

Підтримуються лише захищені платежі: Sapling, Orchard та уніфіковані адреси. Прозорого запасного варіанта немає, тож не розраховуйте на нього.

Для встановлення потрібен форк Docker btcpay-zcash у гілці feat/zec, а також ключ перегляду, експортований із гаманця на кшталт Zkool або Zingo. За замовчуванням сервіс підключається до віддаленого lightwalletd, або ви можете самостійно запустити Zebra і lightwalletd.

Варто знати про одне обмеження: плагін використовує один гаманець Zcash для всіх крамниць на одному екземплярі, тому не запускайте його на спільному сервері. Підтримка окремих гаманців для кожної крамниці ще розробляється.

Саме програмне забезпечення безкоштовне. Ви сплачуєте мережеві комісії Zcash та витрати на хостинг.

**Востаннє перевірено:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Безкоштовний процесор Zcash payment для онлайн-продавців, що розміщується на власному сервері як контейнер Docker або вбудовується як крейт Rust.*

Безкоштовний процесор із відкритим вихідним кодом (MIT), створений Ендрю Арноттом, який уже використовує його для справжніх платежів у своєму застосунку.

Він зберігає лише вхідний ключ перегляду (UIVK). Сервіс може бачити надходження платежів, але не може їх витрачати, тож навіть зламаний сервер не зможе переказати ваші кошти. Ключ залишається на вашому сервері, тому жодна компанія теж не бачить ваших платежів.

Для кожної оплати створюється нова уніфікована адреса з отримувачами Sapling і Orchard та без прозорого отримувача. Платежі надходять безпосередньо у ваш гаманець.

Комісії, облікового запису й обмежень на використання немає. Ви сплачуєте мережеві комісії Zcash та витрати на хостинг.

Сервіс доступний лише для самостійного розміщення: один контейнер Docker або крейт Rust у застосунку, який ви вже запускаєте. Він зчитує дані ланцюга з вибраного вами сервера lightwalletd, тож повний вузол вам не потрібен.

Для налаштування потрібен код, а не плагін. Під час оформлення замовлення ваш сайт запитує в сервісу платіжну адресу й QR-код, а сервіс повідомляє сайту про надходження коштів через підписані вебхуки. Є npm-клієнт для серверних частин JavaScript і TypeScript, а також магазин-демонстрація з відкритим вихідним кодом [, з якого можна взяти приклад](https://github.com/nerdcash/zcash-payment-demo-store). Немає плагіна Shopify чи WooCommerce, тому вам потрібен доступ до коду сайту або розробник, який його має.

Варто зважити на таке. Це новий проєкт: репозиторій створено в червні 2026 року, версія npm-клієнта — 0.1, позначених релізів ще немає, а опублікованого аудиту безпеки немає. У його API немає власної системи входу, тому тримайте його в приватній мережі й ніколи не відкривайте доступ до нього з інтернету. Як і з будь-яким захищеним платежем, для повернення коштів покупець має надати вам адресу.

**Востаннє перевірено:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo — це платформа електронних платежів, які надходять безпосередньо від вашого клієнта до вас, без участі третіх сторін.*

Каса, яку ви запускаєте у браузері: ноутбук, планшет або телефон стає терміналом оплати. Також є плагін WooCommerce і REST API. Сервіс створила Vergara Technologies за фінансування Zcash Community Grants, зокрема для переходу від zcashd до Zebra.

Кошти переходять від клієнта безпосередньо у ваш гаманець, без посередників.

Захищені платежі, що охоплюють Sapling і Orchard через уніфіковані адреси, та підтримка ZIP 321. Жодне актуальне джерело не підтверджує роботу з прозорими адресами, тож на цій сторінці більше не стверджується, що вони підтримуються.

По-справжньому самостійно розмістити сервіс не можна. ZGo запускає інфраструктуру Zcash для вас і не публікує посібника з розгортання. Вихідний код доступний на власному Git-сервері супровідника, хоча GitLab копія, яку зазвичай знаходять, — це застаріле дзеркало 2022 року.

Сервіс також не безкоштовний. ZGo продає сеанси з передоплатою, а для WooCommerce потрібен сеанс Pro, але сторінка з цінами зараз недоступна, тому тут не вказано суму.

**Востаннє перевірено:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa — це платіжна мережа, що дає змогу клієнтам витрачати цифрові активи, зокрема Zcash, у торговельних закладах із гаманця із самостійним зберіганням.*

Flexa — це не платіжний шлюз, тому він не є заміною решті сервісів тут. Клієнт відкриває гаманець із підтримкою Flexa, наприклад Zodl, показує одноразовий код, а крамниця сканує його. Рахунку-фактури ZEC і плагіна для електронної комерції немає.

Клієнт зберігає власні монети до моменту оплати. Ви як продавець ніколи не отримуєте ZEC. Flexa розраховується з вами у вибраній вами валюті, тож обробку криптовалютної частини бере на себе сервіс.

У власному оголошенні Flexa описує інтеграцію Zcash як спосіб платити захищеними ZEC. Інформацію про тип адреси, на яку надходять кошти Flexa, ніде не опубліковано.

Комісія становить 1% за платіж, а конвертація та зберігання входять у ціну без додаткової оплати.

Сервіс працює у Сполучених Штатах, а з липня 2026 року — у 37 країнах і територіях SEPA. Не вказано, чи можна витрачати ZEC в Європі.

**Востаннє перевірено:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments — це платіжний шлюз для криптовалют, який дає продавцям змогу легко приймати Zcash payments і пожертви.*

Захищені платежі не підтримуються. У документації радять указати прозору адресу для Zcash, і ZEC — єдина монета, для якої вони окремо зазначають цю вимогу. Кожен отриманий вами платіж є публічним у блокчейні.

За замовчуванням сервіс некастодіальний. У поширених запитаннях сказано, що він не зберігає кошти й ніколи не володіє приватними ключами. Є необов’язковий кастодіальний баланс, тому, якщо вам важливо це перевірити, перегляньте налаштування облікового запису.

Комісія становить 0,5% за звичайний платіж або 1% за платежі з кількома валютами, фіксованим курсом чи оплатою комісії користувачем; мережеві комісії сплачуються додатково.

Сервіс доступний у всьому світі, крім місць, де це заборонено законом. Щоб почати приймати криптовалюту, KYC не потрібен; він потрібен лише для виведення фіатної валюти.

**Востаннє перевірено:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio — це платіжний шлюз для криптовалют, у переліку якого була підтримка Zcash. Обробку платежів наразі призупинено; див. датоване повідомлення вище.*

> **Платежі призупинено — перевірено 12 листопада 2026 року.** Plisio[головна сторінка](https://plisio.net/) повідомляє, що вхідні та вихідні платежі тимчасово призупинено на час відновлювальних робіт. Перш ніж надсилати кошти, уточніть інформацію в провайдера. Сторінка Zcash наразі повертає помилку 404; це не свідчить про те, що ZEC було виключено зі списку. Наведену нижче інформацію про комісію, зберігання коштів і підтримку адрес востаннє перевіряли 29 липня 2026 року й відтоді не перевіряли повторно.

Вважайте сервіс кастодіальним. У рекламних матеріалах Plisio називає його некастодіальним, але в довідці йдеться про баланси на платформі, холодне зберігання та процедуру виведення коштів. Підтвердити твердження про некастодіальність не вдалося.

Plisio ніде не вказує, які типи адрес Zcash використовує, тому вважайте адреси прозорими, доки не отримаєте підтвердження протилежного.

Гаманець безкоштовний, шлюз і API коштують 0,5%, а послуга White Label — 1,5%. White Label — це ребрендинг їхнього хостованого сервісу, а не самостійне розміщення.

Для отримання платежів KYC не потрібен, а перелік країн з обмеженнями не опубліковано.

**Востаннє перевірено:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay — це платформа для платежів у криптовалюті з підтримкою Zcash payments.*

Binance відхиляє ZEC, надіслані із захищених адрес. Саме через це відхилення й створили TEX-адреси.

Сервіс повністю кастодіальний. Платежі переміщуються позаланцюгово між гаманцями Binance Pay, і вам потрібен підтверджений обліковий запис Binance.

Перекази між гаманцями безкоштовні, виплати продавцям коштують 0,8% із лімітом 5 USD, а продавці в Mini Program сплачують 1%.

Перш ніж покладатися на сервіс, перевірте його доступність у вашому регіоні. Binance Pay недоступний у деяких країнах і галузях, ZEC не підтримується для користувачів у Франції, Іспанії, Італії та Польщі з 2023 року, а робота сервісу в ЄЕЗ зазнала перебоїв через MiCA.

**Востаннє перевірено:** 2026-07-29

## Більше не приймають ZEC

Раніше обидва сервіси були вказані тут. 29 липня 2026 року було перевірено актуальні списки валют обох постачальників, і Zcash зникла з обох.

**CoinPayments** не вказує ZEC у переліку монет v2, застарілому переліку або актуальному API валют, а стаття Zcash тепер перенаправляє на головну сторінку.

**CoinGate** не вказує ZEC на сторінці підтримуваних валют або у відкритому API. Про виключення не повідомляли, тому причини й дата невідомі.

Якщо будь-який із них знову додасть Zcash, додайте його сюди з новою датою перевірки.

## Як підтримувати цю сторінку в актуальному стані

Підтримка монет із приватністю змінюється, тому точність цієї сторінки залежить від дати останньої перевірки. Під час перегляду:

1. Перевірте список валют або API самого постачальника. Сторонні списки для обох процесорів, вилучених вище, застаріли.
2. Перевірте, які типи адрес Zcash підтримуються. «Підтримує Zcash» зазвичай означає лише прозорі адреси.
3. Оновіть дату перевірки в таблиці та в розділі цього постачальника.
