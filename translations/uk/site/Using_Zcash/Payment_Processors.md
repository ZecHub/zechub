<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редагувати сторінку"/>
</a>

# Zcash Payment процесори

Вісім способів приймати ZEC як продавець — порівняння пліч-о-пліч. Кожен перевірено за власним сайтом і API провайдера **29 липня 2026 року**. Підтримка монет приватності часто змінюється, тому перед інтеграцією перевірте інформацію на сайті провайдера.

## Який варіант обрати

Для максимальної приватності та контролю використовуйте **BTCPay Server**, самостійно розміщений **CipherPay** або **Zcash Payment Service**, якщо можете додати трохи коду на свій сайт. Усі три підтримують захищені платежі, мають відкритий код і не зберігають ваші кошти.

Для приймання платежів у магазині, а не онлайн, використовуйте **Flexa**.

Якщо потрібен хостований платіжний шлюз і вас влаштовують прозорі платежі, використовуйте **NOWPayments**. **Plisio** призупинив платежі (див. датоване повідомлення в його розділі нижче), тому наразі не обирайте його.

Варто ще раз наголосити на одному застереженні: процесор, що підтримує лише прозорі платежі, публікує кожну суму платежу й адресу в блокчейні. А будь-якому хостованому некастодіальному процесору ви передаєте ключ перегляду, тож компанія може бачити ваші платежі, хоча й не може ними розпоряджатися. Єдиний спосіб цього уникнути — розмістити сервіс самостійно.

**Попередження щодо сервісу ZGo, 29 липня 2026 року.** Бекенд ZGo на api.zgo.cash повертав HTTP 503 на кожному ендпойнті під час перевірки цієї сторінки. Проєкт не покинутий, а його супровідник цього місяця був активний у спільноті, проте перед тим, як покладатися на сервіс, перевірте, чи він працює.

## Порівняння варіантів

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvbCI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### Як читати картки

- **Зберігання коштів** — чи зберігає процесор ваш ZEC. Некастодіальний означає, що кошти надходять на гаманець, який контролюєте ви.
- **Захищений ZEC** — чи можна отримувати платежі в захищений пул. Лише прозорі означає, що сума й адреси публічні в блокчейні.
- **Самостійне розміщення** — чи можете ви запускати програмне забезпечення самостійно, без посередництва компанії.
- **Комісія продавця** не враховує мережеві комісії Zcash, які в будь-якому разі сплачує хтось.

Якщо провайдер не публікує певну інформацію, у розділі зазначено "не вказано" або "не задокументовано", а не наведено здогадки. Це не те саме, що "ні".

## [CipherPay](https://www.cipherpay.app)

*Приймайте Zcash за лічені хвилини, без кастодіального зберігання, без даних покупців і без посередників.*

Ви надаєте CipherPay ключ лише для перегляду, тож платежі надходять безпосередньо на ваш гаманець, а сервіс ніколи не зберігає кошти. Для кожного рахунку використовується нова адреса.

Лише Orchard. Немає підтримки Sapling чи прозорих адрес, хоча у файлі README репозиторію згадується Sapling.

Комісія становить 1% за платіж, а за самостійного розміщення — взагалі нічого. Увесь проєкт має відкритий код: можна використовувати бінарний файл Rust із SQLite або образ Docker. Верифікація KYC не потрібна, і покупцям не потрібен обліковий запис.

Інтеграції охоплюють Shopify, WooCommerce, REST API, хостоване оформлення оплати, платіжні посилання та QR-коди для оплати особисто.

Варто зважити на два моменти. Сервіс запущено в лютому 2026 року, і опублікованого аудиту безпеки немає. На хостованому тарифі оператор зберігає ваш ключ перегляду, тож бачить ваші платежі. Самостійне розміщення усуває цю проблему. Захищені платежі також остаточні, тому для повернення коштів покупець має надати вам адресу.

**Остання перевірка:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server — процесор платежів у криптовалюті з відкритим кодом, який розміщується самостійно.*

Найкращий варіант щодо контролю над коштами. Його бекенд гаманця працює лише для перегляду й не містить seed-фрази чи секретного ключа, тому навіть у разі зламу сервера ніхто не зможе витратити ваші гроші.

Підтримуються лише захищені платежі: Sapling, Orchard та Unified Addresses. Прозорих адрес не підтримано, тож не розраховуйте на таку можливість.

Щоб установити його, потрібен форк btcpay-zcash Docker у гілці feat/zec, а також ключ перегляду, експортований із гаманця, наприклад Zkool або Zingo. За замовчуванням він звертається до віддаленого lightwalletd, або ви можете самостійно запустити Zebra і lightwalletd.

Важливе обмеження: плагін використовує єдиний гаманець Zcash для всіх магазинів в одному екземплярі, тому не запускайте його на спільному сервері. Над підтримкою окремих гаманців для кожного магазину працюють.

Саме програмне забезпечення безкоштовне. Ви сплачуєте мережеві комісії Zcash і витрати на хостинг.

**Остання перевірка:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Безкоштовний процесор Zcash payment із самостійним розміщенням для онлайн-продавців: запускається як контейнер Docker або вбудовується як crate Rust.*

Безкоштовний процесор із відкритим кодом (MIT), створений Ендрю Арноттом, який уже використовує його для реальних платежів у власному застосунку.

Він зберігає лише вхідний ключ перегляду (UIVK). Сервіс може бачити надходження платежів, але не може їх витрачати, тож навіть у разі зламу сервера ніхто не зможе перемістити ваші кошти. Ключ залишається на вашому сервері, тому жодна компанія також не бачить ваших платежів.

Для кожного оформлення оплати створюється нова уніфікована адреса з отримувачами Sapling і Orchard, але без прозорого отримувача. Платежі надходять безпосередньо на ваш гаманець.

Комісій, облікового запису чи лічильника використання немає. Ви сплачуєте мережеві комісії Zcash і витрати на хостинг.

Сервіс потрібно розміщувати самостійно: як один контейнер Docker або як crate Rust у застосунку, який ви вже запускаєте. Він читає ланцюг із вибраного вами сервера lightwalletd, тому повний вузол вам не потрібен.

Налаштування потребує коду, а не плагіна. Під час оформлення оплати ваш сайт запитує в сервісу платіжну адресу й QR-код, а сервіс повідомляє сайту про надходження коштів за допомогою підписаних вебхуків. Для бекендів JavaScript і TypeScript є клієнт npm, а як приклад можна скопіювати магазин [демо-магазин](https://github.com/nerdcash/zcash-payment-demo-store) із відкритим кодом. Плагіна Shopify чи WooCommerce немає, тож вам потрібен доступ до коду свого сайту або розробник, який його має.

Варто зважити на такі моменти. Проєкт новий: репозиторій створено в червні 2026 року, клієнт npm має версію 0.1, позначених релізів поки немає, як і опублікованого аудиту безпеки. У його API немає власної автентифікації, тому залишайте його в приватній мережі й ніколи не відкривайте в інтернет. І, як і з будь-яким захищеним платежем, для повернення коштів покупець має надати вам адресу.

**Остання перевірка:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo — електронна платіжна платформа, яка переказує кошти безпосередньо від вашого клієнта вам, без участі третіх сторін.*

Каса, що працює в браузері, перетворює ноутбук, планшет або телефон на термінал оплати. Також є плагін WooCommerce і REST API. Платформу створила Vergara Technologies за фінансування Zcash Community Grants, зокрема для переходу з zcashd на Zebra.

Кошти надходять від клієнта безпосередньо на ваш гаманець, без посередників.

Підтримуються захищені платежі через Sapling і Orchard з використанням Unified Addresses; сервіс дотримується ZIP 321. Жодне актуальне джерело не підтверджує підтримку прозорих адрес, тому ця сторінка більше не стверджує, що вона є.

По-справжньому самостійно розмістити сервіс не можна. ZGo підтримує інфраструктуру Zcash за вас і не публікує інструкцій із розгортання. Код відкритий на власному Git-сервері супровідника, хоча копія GitLab, яку зазвичай знаходять, — це застаріле дзеркало 2022 року.

Сервіс також не безкоштовний. ZGo продає передплачені сеанси, а для WooCommerce потрібен сеанс Pro, але сторінка з цінами наразі недоступна, тому тут не вказано жодної суми.

**Остання перевірка:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa — платіжна мережа, що дає змогу клієнтам витрачати цифрові активи, зокрема Zcash, у звичайних магазинах зі свого гаманця із самостійним зберіганням коштів.*

Flexa — не платіжний шлюз для оформлення оплати, тож він не є заміною інших варіантів на цій сторінці. Клієнт відкриває гаманець із підтримкою Flexa, наприклад Zodl, показує одноразовий код, а магазин сканує його. Рахунок ZEC не створюється, плагіна для електронної комерції немає.

Клієнт зберігає власні монети до моменту оплати. Ви як продавець ніколи не отримуєте ZEC. Flexa розраховується з вами у вибраній вами валюті, тож криптовалютну частину бере на себе ця платформа.

У власному оголошенні Flexa інтеграцію Zcash описано як оплату захищеним ZEC. Тип адреси, на яку отримує кошти Flexa, ніде не опубліковано.

Комісія становить 1% за платіж; конвертацію та зберігання коштів включено без додаткової оплати.

Сервіс працює у США, а з липня 2026 року — у 37 країнах і територіях SEPA. Не вказано, чи можна витрачати ZEC саме в Європі.

**Остання перевірка:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments — криптовалютний платіжний шлюз, який дає змогу продавцям легко приймати Zcash payments і пожертви.*

Підтримки захищених платежів немає. У документації вказано, що для Zcash слід зазначити прозору адресу, і ZEC — єдина монета, для якої окремо наведено таку вказівку. Кожен отриманий вами платіж є публічним у блокчейні.

За замовчуванням сервіс некастодіальний. У поширених запитаннях зазначено, що кошти не зберігаються й приватні ключі ніколи не утримуються. Є опціональний кастодіальний баланс, тож, якщо хочете переконатися, перевірте налаштування свого облікового запису.

Комісії становлять 0,5% за звичайний платіж або 1% за платежі з мультивалютністю, фіксованим курсом чи оплатою комісії користувачем; мережеві комісії сплачуються додатково.

Доступний у всьому світі, крім місць, де це заборонено законом. Для початку приймання криптовалюти верифікація KYC не потрібна; вона потрібна лише для виведення фіатних коштів.

**Остання перевірка:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio — платіжний шлюз для криптовалют, який заявляв про підтримку Zcash. Обробку платежів наразі призупинено; див. датоване повідомлення вище.*

> **Платежі призупинено — перевірено 12 листопада 2026 року.** На Plisio [головній сторінці](https://plisio.net/) зазначено, що вхідні й вихідні платежі тимчасово призупинено на час відновлювальних робіт. Перш ніж надсилати кошти, зв’яжіться з провайдером. Сторінка, присвячена Zcash, наразі повертає помилку 404; це не доводить, що ZEC виключили зі списку. Наведені нижче дані про комісії, зберігання коштів і підтримку адрес востаннє перевіряли 29 липня 2026 року й відтоді не оновлювали.

Вважайте сервіс кастодіальним. У маркетингових матеріалах Plisio його називають некастодіальним, але власні довідкові сторінки описують баланси, що зберігаються на платформі, холодне зберігання та процедуру виведення коштів. Підтвердити твердження про некастодіальність не вдалося.

Plisio ніде не вказує, які типи адрес Zcash використовує, тому вважайте їх прозорими, доки не буде підтверджено інше.

Гаманець безкоштовний, шлюз і API коштують 0,5%, а White Label — 1,5%. White Label — це ребрендинг їхнього хостованого сервісу, а не самостійне розміщення.

Для отримання платежів верифікація KYC не потрібна, а список країн з обмеженнями не опубліковано.

**Остання перевірка:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay — платіжна платформа для криптовалют із підтримкою Zcash payments.*

Binance відхиляє ZEC, надіслані з захищених адрес. Саме через таку відмову й створили TEX-адреси.

Сервіс повністю кастодіальний. Платежі переміщуються позаланцюгово між гаманцями Binance Pay, а для користування потрібен верифікований обліковий запис Binance.

Перекази між гаманцями безкоштовні, виведення коштів продавцем коштує 0,8% (максимум 5 USD), а продавці Mini Program сплачують 1%.

Перш ніж покладатися на цей сервіс, перевірте його доступність у вашому регіоні. Binance Pay недоступний у деяких країнах і галузях, ZEC з 2023 року виключено зі списку доступних для користувачів у Франції, Іспанії, Італії та Польщі, а роботу сервісу в ЄЕЗ порушили правила MiCA.

**Остання перевірка:** 2026-07-29

## Більше не приймають ZEC

Обидва ці провайдери раніше були вказані тут. Власні актуальні списки валют кожного провайдера перевірили 29 липня 2026 року — Zcash зникли з обох.

**CoinPayments** не зазначає ZEC у списку монет v2, застарілому списку чи API актуальних валют, а стаття Zcash тепер перенаправляє на головну сторінку.

**CoinGate** не зазначає ZEC на сторінці підтримуваних валют чи у своєму публічному API. Про виключення зі списку не оголошували, тому причина й дата невідомі.

Якщо будь-який із них знову прийматиме Zcash, додайте його з новою датою перевірки.

## Як підтримувати точність цієї сторінки

Підтримка монет приватності постійно змінюється, тож точність цієї сторінки залежить від дати останньої перевірки. Під час оновлення:

1. Перевірте власний список валют або API провайдера. Списки сторонніх ресурсів для обох вилучених вище процесорів були застарілими.
2. Перевірте, які типи адрес Zcash підтримуються. Фраза "підтримує Zcash" зазвичай означає лише прозорі адреси.
3. Оновіть дату перевірки в таблиці та в розділі відповідного провайдера.
