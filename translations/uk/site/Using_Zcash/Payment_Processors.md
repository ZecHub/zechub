<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редагувати сторінку"/>
</a>

# Zcash Payment процесори

Вісім способів приймати ZEC як продавцю — порівняння пліч-о-пліч. Кожен варіант перевірено за власним сайтом і API постачальника **29 липня 2026 року**. Підтримка монет із приватністю часто змінюється, тож перед інтеграцією перевірте інформацію на сайті постачальника.

## Який вибрати

Для максимальної приватності й контролю скористайтеся **BTCPay Server**, розміщеним на власному сервері **CipherPay** або **Zcash Payment Service**, якщо можете додати трохи коду на свій сайт. Усі три підтримують захищені платежі, мають відкритий вихідний код і не зберігають ваші кошти.

Для приймання платежів у магазині, а не онлайн, скористайтеся **Flexa**.

Якщо вам підходить прозорий платіж через платіжний шлюз на хостингу постачальника, скористайтеся **NOWPayments**. **Plisio** призупинив платежі (див. датоване повідомлення в описі нижче), тож наразі не обирайте його.

Ще одне важливе застереження: процесор, що працює лише з прозорими платежами, публікує суму кожного платежу й адресу в блокчейні. А для будь-якого кастодіального процесора на хостингу постачальника без зберігання коштів ви передаєте ключ перегляду, тож компанія може бачити ваші платежі, хоч і не може ними розпоряджатися. Єдиний спосіб цього уникнути — розмістити сервіс на власному сервері.

**Попередження щодо сервісу ZGo, 29 липня 2026 року.** Бекенд ZGo за адресою api.zgo.cash повертав HTTP 503 на кожній кінцевій точці під час перевірки цієї сторінки. Проєкт не покинутий, а його супровідник цього місяця брав активну участь у спільноті, але перед тим, як покладатися на сервіс, перевірте, чи він працює.

## Порівняння варіантів

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Як читати картки

- **Зберігання** — чи зберігає процесор ваш ZEC. Кастодіальний сервіс без зберігання коштів переказує його на гаманець, який контролюєте ви.
- **Захищений ZEC** — чи можуть вам платити в захищений пул. «Лише прозорі» означає, що сума й адреси публічні в блокчейні.
- **Власний сервер** — чи можете ви самостійно запускати програмне забезпечення, без посередництва компанії.
- **Комісія продавця** не включає мережеві комісії Zcash, які хтось сплачує в кожному випадку.

Якщо постачальник не публікує певну інформацію, в описі зазначено «не вказано» або «не задокументовано», а не наведено припущення. Це не означає «ні».

## [CipherPay](https://www.cipherpay.app)

*Приймайте Zcash за лічені хвилини. Без зберігання коштів, без даних покупців, без посередників.*

Ви надаєте CipherPay ключ перегляду, тож платежі надходять прямо на ваш гаманець, а сервіс ніколи не зберігає кошти. Для кожного рахунку використовується нова адреса.

Лише Orchard. Sapling і підтримки прозорих адрес немає, хоча в README репозиторію згадується Sapling.

Комісія становить 1% за платіж, а за самостійного запуску — нуль. Усе має відкритий вихідний код і доступне як бінарний файл Rust зі SQLite або як образ Docker. Верифікація клієнта не потрібна, і покупцям не потрібен обліковий запис.

Інтеграції охоплюють Shopify, WooCommerce, REST API, розміщену на хостингу сторінку оплати, платіжні посилання та QR-код для особистої оплати.

Варто зважити на два моменти. Сервіс запустили в лютому 2026 року, і опублікованого аудиту безпеки немає. На тарифі з хостингом оператор зберігає ваш ключ перегляду, тож може бачити платежі. Самостійне розміщення усуває цю проблему. Захищені платежі також остаточні, тому для повернення коштів покупець має надати вам адресу.

**Востаннє перевірено:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server — це процесор платежів у криптовалюті з відкритим вихідним кодом, який розміщується на власному сервері.*

Найнадійніший варіант щодо зберігання коштів. Бекенд гаманця доступний лише для перегляду й не містить seed-фрази чи секретного ключа, тож навіть зламаний сервер не зможе витратити ваші кошти.

Підтримуються лише захищені платежі: Sapling, Orchard та уніфіковані адреси. Прозорої альтернативи немає, тож не розраховуйте на неї.

Для встановлення потрібен форк btcpay-zcash Docker у гілці feat/zec, а також ключ перегляду, експортований із гаманця, наприклад Zkool або Zingo. За замовчуванням він підключається до віддаленого lightwalletd, або ж ви можете самостійно запускати Zebra і lightwalletd.

Важливе обмеження: плагін використовує один гаманець Zcash для всіх магазинів на одному екземплярі, тож не запускайте його на спільному сервері. Робота над гаманцями для кожного магазину триває.

Саме програмне забезпечення безкоштовне. Ви сплачуєте мережеві комісії Zcash і витрати на хостинг.

**Востаннє перевірено:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Безкоштовний процесор Zcash payment із відкритим вихідним кодом для онлайн-продавців: його можна запустити в контейнері Docker або вбудувати як crate Rust.*

Безкоштовний процесор із відкритим вихідним кодом (MIT), створений Ендрю Арноттом, який уже використовує його для реальних платежів у власному застосунку.

Він зберігає лише вхідний ключ перегляду (UIVK). Сервіс може бачити надходження платежів, але не може їх витрачати, тож навіть зламаний сервер не зможе переказати ваші кошти. Ключ залишається на вашому сервері, тому жодна компанія не бачить ваших платежів.

Для кожної оплати створюється нова уніфікована адреса з приймачами Sapling і Orchard, без прозорого приймача. Платежі надходять прямо на ваш гаманець.

Комісії, облікового запису й лічильника використання немає. Ви сплачуєте мережеві комісії Zcash і витрати на хостинг.

Доступне лише самостійне розміщення: один контейнер Docker або crate Rust у застосунку, який ви вже запускаєте. Дані ланцюга він отримує від вибраного вами сервера lightwalletd, тому повний вузол вам не потрібен.

Для налаштування потрібен код, а не плагін. Під час оплати ваш сайт запитує в сервісу платіжну адресу й QR-код, а сервіс повідомляє сайту про надходження коштів через підписані вебхуки. Є npm-клієнт для бекендів JavaScript і TypeScript, а також магазин-демо [demo store](https://github.com/nerdcash/zcash-payment-demo-store) з відкритим вихідним кодом, із якого можна взяти приклад. Плагіна для Shopify чи WooCommerce немає, тож вам потрібен доступ до коду сайту або розробник, який його має.

Що варто зважити. Проєкт новий: репозиторій створено в червні 2026 року, npm-клієнт має версію 0.1, позначених релізів і опублікованого аудиту безпеки поки немає. Власної автентифікації в API немає, тож залишайте його в приватній мережі й ніколи не відкривайте доступ до нього через інтернет. Як і з будь-яким захищеним платежем, для повернення коштів покупець має надати вам адресу.

**Востаннє перевірено:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo — це платформа електронних платежів, що дає змогу клієнту платити вам напряму, без третіх сторін.*

Каса, що працює в браузері: ноутбук, планшет або телефон стає терміналом оплати. Також є плагін WooCommerce і REST API. Платформу розробила Vergara Technologies, а профінансував Zcash Community Grants, зокрема перехід від zcashd до Zebra.

Кошти надходять від клієнта прямо на ваш гаманець, без посередників.

Підтримуються захищені платежі Sapling і Orchard через уніфіковані адреси; сервіс відповідає ZIP 321. Жодне актуальне джерело не вказує на підтримку прозорих адрес, тому ця сторінка більше не стверджує, що вони підтримуються.

По-справжньому розмістити сервіс на власному сервері не можна. ZGo керує інфраструктурою Zcash для вас і не публікує посібника з розгортання. Вихідний код доступний на власному Git-сервері супровідника, хоча копія GitLab, яку зазвичай знаходять, — це застаріле дзеркало за 2022 рік.

Сервіс також не безкоштовний. ZGo продає передплачені сеанси; для WooCommerce потрібен сеанс Pro, але сторінка з цінами наразі недоступна, тому тут не наведено жодної суми.

**Востаннє перевірено:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa — це платіжна мережа, яка дає клієнтам змогу витрачати цифрові активи, зокрема Zcash, у роздрібних магазинах із гаманця, де кошти залишаються під їхнім контролем.*

Flexa — це не шлюз оплати, тож він не замінює інші рішення в цьому списку. Клієнт відкриває гаманець із підтримкою Flexa, наприклад Zodl, показує одноразовий код, а магазин сканує його. Рахунок ZEC не створюється, плагіна для електронної торгівлі немає.

Клієнт зберігає власні монети до моменту оплати. Ви як продавець ніколи не отримуєте ZEC. Flexa розраховується з вами у вибраній валюті, тож криптовалютну частину обробляє він.

У власному оголошенні Flexa інтеграцію з Zcash описано як оплату захищеними ZEC. Тип адреси, на яку отримує кошти Flexa, ніде не опубліковано.

Комісія становить 1% за платіж, конвертація та зберігання коштів включені без додаткової плати.

Сервіс працює у Сполучених Штатах, а з липня 2026 року — у 37 країнах і територіях SEPA. Не вказано, чи можна витрачати саме ZEC у Європі.

**Востаннє перевірено:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments — це платіжний шлюз для криптовалют, який дає продавцям змогу легко приймати Zcash payments і пожертви.*

Підтримки захищених платежів немає. У документації сказано вказати прозору адресу для Zcash, і ZEC — єдина монета, яку вони окремо згадують у цьому контексті. Кожен отриманий вами платіж публічний у блокчейні.

За замовчуванням кошти не зберігаються кастодіально. У поширених запитаннях сказано, що сервіс не зберігає кошти й ніколи не тримає приватних ключів. Є опціональний баланс зі зберіганням коштів, тож за потреби перевірте налаштування облікового запису.

Комісія становить 0,5% за звичайний платіж або 1% за платежі з мультивалютністю, фіксованим курсом чи оплатою «комісія сплачується користувачем»; мережеві комісії додаються окремо.

Сервіс доступний у всьому світі, крім місць, де це заборонено законом. Щоб почати приймати криптовалюту, верифікація клієнта не потрібна; вона потрібна лише для виведення фіатних коштів.

**Востаннє перевірено:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio — платіжний шлюз для криптовалют, який зазначав підтримку Zcash. Обробку платежів наразі призупинено; див. датоване повідомлення вище.*

> **Платежі призупинено — перевірено 12 листопада 2026 року.** Plisio's [домашня сторінка](https://plisio.net/) повідомляє, що вхідні та вихідні платежі тимчасово призупинено на час відновлювальних робіт. Перш ніж надсилати кошти, уточніть інформацію в провайдера. Сторінка для Zcash наразі повертає помилку 404; це не свідчить про те, що ZEC було вилучено з лістингу. Наведені нижче відомості про комісію, зберігання коштів і підтримку адрес востаннє перевіряли 29 липня 2026 року; повторної перевірки не проводили.

Вважайте сервіс кастодіальним. У рекламних матеріалах Plisio називає його некастодіальним, але в довідці самого сервісу йдеться про баланс, кошти на платформі, холодне зберігання та процедуру зняття коштів. Підтвердити твердження про відсутність зберігання коштів не вдалося.

Plisio ніде не зазначає, які типи адрес Zcash використовує, тож вважайте їх прозорими, доки не отримаєте підтвердження протилежного.

Гаманець безкоштовний, шлюз і API коштують 0,5%, а White Label — 1,5%. White Label — це ребрендинг їхнього розміщеного сервісу, а не самостійне розміщення.

Щоб отримувати платежі, верифікація клієнта не потрібна; перелік країн з обмеженнями не опубліковано.

**Востаннє перевірено:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay — це платформа для платежів у криптовалюті з підтримкою Zcash payments.*

Binance відхиляє ZEC, надіслані із захищених адрес. Саме через це відхилення створили TEX-адреси.

Сервіс повністю кастодіальний. Платежі переказуються поза ланцюгом між гаманцями Binance Pay, а для користування потрібен верифікований обліковий запис Binance.

Перекази між гаманцями безкоштовні, виплати продавцям коштують 0,8% із верхньою межею 5 USD, а продавці Mini Program сплачують 1%.

Перш ніж покладатися на сервіс, перевірте його доступність у вашому регіоні. Binance Pay недоступний у деяких країнах і галузях, ZEC вилучено зі списку доступних для користувачів у Франції, Іспанії, Італії та Польщі з 2023 року, а роботу сервісу в ЄЕЗ порушено через MiCA.

**Востаннє перевірено:** 2026-07-29

## Більше не приймають ZEC

Обидва постачальники раніше були в цьому списку. Перелік валют на сайті кожного постачальника перевірили 29 липня 2026 року, і Zcash зник із обох переліків.

**CoinPayments** не вказує ZEC ані у списку монет версії v2, ані в застарілому списку, ані в актуальному API валют; стаття Zcash тепер перенаправляє на головну сторінку.

**CoinGate** не вказує ZEC ані на сторінці підтримуваних валют, ані у відкритому API. Про вилучення не оголошували, тож причина й дата невідомі.

Якщо хтось із них знову додасть Zcash, внесіть його назад із новою датою перевірки.

## Як підтримувати цю сторінку актуальною

Підтримка монет із приватністю змінюється, тож точність цієї сторінки залежить від дати останньої перевірки. Під час перевірки:

1. Перевірте перелік валют або API самого постачальника. Сторонні переліки для обох вилучених вище процесорів були застарілими.
2. Перевірте, які типи адрес Zcash підтримуються. «Підтримує Zcash» зазвичай означає лише прозорі адреси.
3. Оновіть дату перевірки в таблиці та в розділі цього постачальника.
