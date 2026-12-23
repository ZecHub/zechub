<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редагувати сторінку"/>
</a>

# Zcash Payment процесори

Вісім способів приймати ZEC як продавцю — порівняння пліч-о-пліч. Кожен сервіс перевірено за власним сайтом і API постачальника **29 липня 2026 року**. Підтримка монет із приватністю часто змінюється, тож перед інтеграцією перевірте інформацію на сайті постачальника.

## Що обрати

Для найбільшої приватності та контролю використовуйте **BTCPay Server**, самостійно розміщений **CipherPay** або **Zcash Payment Service**, якщо можете додати трохи коду на свій сайт. Усі три працюють із захищеними платежами, мають відкритий код і не зберігають ваші кошти.

Для приймання платежів у магазині, а не онлайн, використовуйте **Flexa**.

Якщо потрібен розміщений шлюз і прозорі платежі прийнятні, використовуйте **NOWPayments**. **Plisio** призупинив платежі (див. датоване повідомлення в описі нижче), тож поки що не обирайте його.

Варто ще раз нагадати про один нюанс: процесор, що підтримує лише прозорі платежі, публікує суму й адресу кожного платежу в блокчейні. А будь-якому розміщеному некастодіальному процесору ви передаєте свій ключ перегляду, тож компанія може бачити ваші платежі, хоча й не може ними розпоряджатися. Уникнути цього можна лише за самостійного розміщення.

**Попередження щодо сервісу ZGo, 29 липня 2026 року.** Серверна частина ZGo за адресою api.zgo.cash повертала HTTP 503 для кожного кінцевого пункту під час перевірки цієї сторінки. Проєкт не покинутий, а його супровідник цього місяця був активним у спільноті, але перед тим, як покладатися на сервіс, переконайтеся, що він працює.

## Порівняння варіантів

[[процесори:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLA==]]

### Як читати картки

- **Зберігання коштів** показує, чи зберігає процесор ваші ZEC. Некастодіальний сервіс надсилає їх на гаманець, який ви контролюєте.
- **Захищений ZEC** означає, чи можна отримувати платежі в захищений пул. «Лише прозорі» означає, що сума й адреси публічні в блокчейні.
- **Самостійне розміщення** означає, що ви можете запускати програмне забезпечення самі, без посередництва компанії.
- **Комісія продавця** не включає мережеві комісії Zcash, які хтось сплачує в будь-якому разі.

Якщо постачальник не публікує певні відомості, в описі зазначено «не вказано» або «не задокументовано», а не зроблено припущення. Це не означає «ні».

## [CipherPay](https://www.cipherpay.app)

*Приймайте Zcash за лічені хвилини, без кастодіального зберігання, даних покупця та посередників.*

Ви надаєте CipherPay ключ лише для перегляду, тож платежі надходять безпосередньо на ваш гаманець, а сервіс ніколи не зберігає кошти. Для кожного рахунку створюється нова адреса.

Лише Orchard. Немає підтримки Sapling чи прозорих адрес, хоча у файлі README репозиторію згадується Sapling.

Комісія становить 1% за платіж і відсутня, якщо ви запускаєте сервіс самостійно. Увесь код відкритий: сервіс доступний як двійковий файл Rust із SQLite або як образ Docker. KYC не потрібна, а покупцям не потрібен обліковий запис.

Інтеграції охоплюють Shopify, WooCommerce, REST API, розміщену сторінку оплати, платіжні посилання та QR-коди для особистих платежів.

Зважте на два моменти. Сервіс запущено в лютому 2026 року, і опублікованого аудиту безпеки немає. На розміщеному рівні оператор має ваш ключ перегляду, отже може бачити ваші платежі. Самостійне розміщення усуває цю проблему. Захищені платежі також остаточні, тому для повернення коштів покупець має надати вам адресу.

**Остання перевірка:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server — процесор платежів у криптовалюті з відкритим кодом, який можна розмістити самостійно.*

Найкращий варіант щодо зберігання коштів. Його серверна частина гаманця має доступ лише для перегляду й не містить seed-фрази чи секретного ключа, тому навіть зламаний сервер не зможе витратити ваші кошти.

Підтримуються лише захищені платежі через Sapling, Orchard та уніфіковані адреси. Прозорого резервного варіанта немає, тож не розраховуйте на нього.

Для встановлення потрібен форк Docker btcpay-zcash у гілці feat/zec, а також ключ перегляду, експортований із гаманця на кшталт Zkool або Zingo. За замовчуванням сервіс звертається до віддаленого lightwalletd, або ви можете самостійно запустити Zebra і lightwalletd.

Слід знати про одне обмеження: плагін використовує один гаманець Zcash для всіх магазинів на одному екземплярі, тож не запускайте його на спільному сервері. Робота над окремими гаманцями для кожного магазину триває.

Саме програмне забезпечення безкоштовне. Ви сплачуєте мережеві комісії Zcash і витрати на хостинг.

**Остання перевірка:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Безкоштовний процесор Zcash payment для онлайн-продавців, який можна розмістити самостійно як контейнер Docker або вбудувати як crate Rust.*

Безкоштовний процесор із відкритим кодом (MIT), створений Andrew Arnott, який уже використовує його для справжніх платежів у власному застосунку.

Він зберігає лише ключ перегляду вхідних транзакцій (UIVK). Сервіс бачить надходження платежів, але не може їх витрачати, тож навіть зламаний сервер не зможе перемістити ваші кошти. Ключ залишається на вашому власному сервері, тому жодна компанія не бачить ваших платежів.

Для кожної оплати створюється нова уніфікована адреса з отримувачами Sapling і Orchard, але без прозорої адреси. Платежі надходять безпосередньо на ваш гаманець.

Немає комісії, облікового запису чи ліміту використання. Ви сплачуєте мережеві комісії Zcash і витрати на хостинг.

Сервіс можна лише розмістити самостійно: як один контейнер Docker або crate Rust у застосунку, який ви вже запускаєте. Він зчитує дані ланцюга з сервера lightwalletd на ваш вибір, тож повний вузол вам не потрібен.

Для налаштування потрібен код, а не плагін. Під час оплати ваш сайт запитує в сервісу платіжну адресу та QR-код, а сервіс повідомляє сайту про надходження коштів через підписані вебхуки. Є npm-клієнт для серверних частин JavaScript і TypeScript, а також магазин [демонстраційний](https://github.com/nerdcash/zcash-payment-demo-store) з відкритим кодом, з якого можна взяти приклад. Плагінів Shopify і WooCommerce немає, тому вам потрібен доступ до коду сайту або розробник, який його має.

Зважте на кілька моментів. Проєкт новий: репозиторій створено в червні 2026 року, npm-клієнт має версію 0.1, позначених випусків поки немає, а опублікованого аудиту безпеки немає. API не має власної системи входу, тому використовуйте його в приватній мережі й ніколи не відкривайте в інтернет. Як і з будь-яким захищеним платежем, для повернення коштів покупець має надати вам адресу.

**Остання перевірка:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo — електронна платіжна платформа, яка забезпечує прямі розрахунки між вашим клієнтом і вами без участі третіх сторін.*

Каса, яку ви запускаєте у браузері: ноутбук, планшет або телефон стає терміналом оплати. Також є плагін WooCommerce і REST API. Платформу створила Vergara Technologies за фінансування Zcash Community Grants, зокрема для переходу з zcashd на Zebra.

Кошти надходять від клієнта прямо на ваш гаманець, без посередників.

Підтримуються захищені платежі через Sapling і Orchard за допомогою уніфікованих адрес; сервіс дотримується ZIP 321. У жодному актуальному джерелі не сказано, що він обробляє прозорі адреси, тому ця сторінка більше не стверджує, що це так.

Самостійно розмістити сервіс фактично неможливо. ZGo керує інфраструктурою Zcash за вас і не публікує інструкцій із розгортання. Код відкрито розміщений на власному Git-сервері супровідника, хоча копія GitLab, яку зазвичай знаходять, — це застаріле дзеркало 2022 року.

Сервіс також не безкоштовний. ZGo продає передплачені сеанси; для WooCommerce потрібен сеанс Pro. Сторінка з цінами зараз недоступна, тому тут не вказано жодної суми.

**Остання перевірка:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa — платіжна мережа, що дає клієнтам змогу витрачати цифрові активи, зокрема Zcash, у роздрібних магазинах із гаманця, де кошти зберігаються під їхнім контролем.*

Flexa — не платіжний шлюз, тож це не заміна іншим сервісам у цьому списку. Клієнт відкриває гаманець із підтримкою Flexa, наприклад Zodl, показує одноразовий код, а магазин його сканує. Рахунок ZEC не створюється, і плагіна для електронної торгівлі немає.

Клієнт зберігає власні монети до моменту оплати. Ви як продавець ніколи не отримуєте ZEC. Flexa розраховується з вами у вибраній вами валюті, тож криптовалютну частину бере на себе сервіс.

У власному оголошенні Flexa інтеграцію з Zcash описано як оплату захищеними ZEC. Тип адреси, на яку отримує кошти Flexa, ніде не опубліковано.

Комісія становить 1% за платіж; конвертація та зберігання коштів включені без додаткової оплати.

Сервіс працює у США, а з липня 2026 року — у 37 країнах і територіях SEPA. Не вказано, чи можна витрачати ZEC у Європі.

**Остання перевірка:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments — платіжний шлюз для криптовалют, який дає продавцям змогу легко приймати Zcash payments і пожертви.*

Захищені платежі не підтримуються. У документації сказано налаштувати прозору адресу для Zcash, і лише для ZEC окремо вказано такий спосіб. Кожен отриманий вами платіж буде публічним у блокчейні.

За замовчуванням сервіс некастодіальний. У розділі поширених запитань сказано, що сервіс не зберігає кошти й ніколи не утримує приватні ключі. Є необов’язковий баланс із кастодіальним зберіганням, тому, якщо це важливо, перевірте налаштування свого облікового запису.

Комісія становить 0,5% за звичайний платіж або 1% за платежі з мультивалютністю, фіксованим курсом чи оплатою комісії користувачем; мережеві комісії сплачуються додатково.

Доступний у всьому світі, крім територій, де це заборонено законом. Щоб почати приймати криптовалюту, KYC не потрібна; вона потрібна лише для виведення фіатної валюти.

**Остання перевірка:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio — платіжний шлюз для криптовалют, у переліку якого була підтримка Zcash. Обробку платежів наразі призупинено; див. датоване повідомлення вище.*

> **Платежі призупинено — перевірено 12 листопада 2026 року.** Plisio's [головна сторінка](https://plisio.net/) повідомляє, що вхідні та вихідні платежі тимчасово призупинено на час відновлювальних робіт. Перш ніж надсилати кошти, уточніть інформацію в провайдера. Сторінка для Zcash наразі повертає помилку 404; це не підтверджує, що ZEC було вилучено з лістингу. Відомості про комісію, зберігання коштів і підтримку адрес востаннє перевіряли 29 липня 2026 року й відтоді не перевіряли повторно.

Вважайте сервіс кастодіальним. У рекламі Plisio його називають некастодіальним, але на власних сторінках підтримки описано баланси, що зберігаються на платформі, холодне сховище та процес виведення. Підтвердити твердження про некастодіальність не вдалося.

Plisio ніде не вказує, які типи адрес Zcash використовує, тому вважайте їх прозорими, доки хтось не підтвердить інше.

Гаманець безкоштовний, шлюз та API коштують 0,5%, а White Label — 1,5%. White Label — це ребрендинг їхнього розміщеного сервісу, а не самостійне розміщення.

Для отримання платежів KYC не потрібна, а перелік країн з обмеженнями не опубліковано.

**Остання перевірка:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay — платіжна платформа для криптовалют, що підтримує Zcash payments.*

Binance відхиляє ZEC, надіслані із захищених адрес. Саме через це відхилення й було створено адреси TEX.

Сервіс повністю кастодіальний. Платежі переміщуються поза ланцюгом між гаманцями Binance Pay, а для роботи потрібен верифікований обліковий запис Binance.

Перекази між гаманцями безкоштовні, виплати продавцям коштують 0,8% із лімітом 5 USD, а продавці Mini Program сплачують 1%.

Перш ніж покладатися на сервіс, перевірте, чи доступний він у вашому регіоні. Binance Pay недоступний у деяких країнах і галузях; ZEC вилучено зі списку для користувачів у Франції, Іспанії, Італії та Польщі ще у 2023 році, а роботу сервісу в ЄЕЗ порушило регулювання MiCA.

**Остання перевірка:** 2026-07-29

## Більше не приймають ZEC

Раніше обидва сервіси були в цьому списку. Перевірено актуальні списки валют кожного постачальника станом на 29 липня 2026 року; Zcash з обох зникла.

**CoinPayments** не вказує ZEC у переліку монет версії 2, застарілому списку чи актуальному API валют, а стаття Zcash тепер перенаправляє на головну сторінку.

**CoinGate** не вказує ZEC на сторінці підтримуваних валют чи у своєму публічному API. Про вилучення не повідомлялося, тож причина й дата невідомі.

Якщо будь-який із сервісів знову додасть Zcash, поверніть його до списку, зазначивши нову дату перевірки.

## Як підтримувати актуальність цієї сторінки

Підтримка монет із приватністю змінюється, тож точність цієї сторінки залежить від того, коли її востаннє перевіряли. Під час перевірки:

1. Перевірте власний список валют або API постачальника. Сторонні списки обох процесорів, вилучених вище, застаріли.
2. Перевірте, які типи адрес Zcash підтримуються. Формулювання «підтримує Zcash» зазвичай означає лише прозорі адреси.
3. Оновіть дату перевірки в таблиці та в розділі цього постачальника.
