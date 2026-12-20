<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment процессоры

Восемь способов принимать ZEC в качестве продавца — сравнение бок о бок. Каждый вариант проверен по сайту и API самого поставщика **29 июля 2026 года**. Поддержка приватных монет часто меняется, поэтому перед интеграцией проверьте информацию на сайте поставщика.

## Какой вариант выбрать

Для максимальной приватности и контроля используйте **BTCPay Server**, размещённый на собственном сервере **CipherPay** или **Zcash Payment Service**, если можете добавить немного кода на свой сайт. Все три варианта поддерживают защищённые транзакции, имеют открытый исходный код и не хранят ваши средства.

Для приёма платежей в магазине, а не онлайн, используйте **Flexa**.

Если вам подходит шлюз с размещением у поставщика, принимающий прозрачные платежи, используйте **NOWPayments**. **Plisio** приостановил платежи (см. датированное уведомление в описании ниже), поэтому пока не выбирайте его.

Важное уточнение: процессор, который поддерживает только прозрачные платежи, публикует сумму каждого платежа и адрес в блокчейне. А при использовании любого размещённого у поставщика некастодиального процессора вы передаёте ему ключ просмотра, поэтому компания может видеть ваши платежи, хотя и не может их потратить. Единственный способ этого избежать — разместить процессор на собственном сервере.

**Предупреждение о работе сервиса ZGo, 29 июля 2026 года.** Серверная часть ZGo по адресу api.zgo.cash возвращала HTTP 503 на всех конечных точках во время проверки этой страницы. Проект не заброшен, а его сопровождающий в этом месяце участвовал в жизни сообщества, но перед тем как полагаться на сервис, убедитесь, что он работает.

## Сравнение вариантов

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Как читать карточки

- **Кастодиальное хранение** — это хранит ли процессор ваши ZEC. При некастодиальном хранении средства поступают на кошелёк, которым управляете вы.
- **Защищённые ZEC** — это возможность получать платежи в защищённый пул. Только прозрачные платежи означают, что их суммы и адреса публичны в блокчейне.
- **Размещение на собственном сервере** — возможность самостоятельно запускать программное обеспечение, без посредничества компании.
- **Комиссия продавца** не включает сетевые комиссии Zcash, которые в любом случае кто-то оплачивает.

Если поставщик что-либо не публикует, в описании указано «не указано» или «не задокументировано», а не предположение. Это не означает «нет».

## [CipherPay](https://www.cipherpay.app)

*Принимайте Zcash за несколько минут, некастодиально, без данных покупателя и посредников.*

Вы предоставляете CipherPay ключ только для просмотра, поэтому платежи поступают прямо на ваш кошелёк, а сервис никогда не хранит средства. Для каждого счёта используется новый адрес.

Только Orchard. Поддержки Sapling и прозрачных адресов нет, хотя в README репозитория упоминается Sapling.

Комиссия составляет 1% за платёж, а при самостоятельном размещении — ноль. Весь проект имеет открытый исходный код; его можно запустить как бинарный файл Rust с SQLite или как образ Docker. Проверка личности не требуется, и покупателям не нужен аккаунт.

Интеграции включают Shopify, WooCommerce, REST API, размещённую страницу оплаты, ссылки для оплаты и QR-код для очных платежей.

Есть два момента, которые следует учесть. Сервис запущен в феврале 2026 года, и опубликованного аудита безопасности нет. Кроме того, при размещении у поставщика оператор хранит ваш ключ просмотра и может видеть ваши платежи. Самостоятельное размещение решает эту проблему. Защищённые платежи также окончательны, поэтому для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server — процессор платежей в криптовалюте с открытым исходным кодом, который можно разместить на собственном сервере.*

Лучший вариант с точки зрения контроля средств. Серверная часть кошелька работает только на просмотр и не хранит seed-фразу или секретный ключ, поэтому даже при взломе сервера ваши средства нельзя потратить.

Поддерживаются только защищённые платежи: Sapling, Orchard и унифицированные адреса. Прозрачного варианта нет, поэтому не рассчитывайте на его наличие.

Для установки нужны форк btcpay-zcash Docker в ветке feat/zec и ключ просмотра, экспортированный из такого кошелька, как Zkool или Zingo. По умолчанию он подключается к удалённому lightwalletd, но вы можете самостоятельно запустить Zebra и lightwalletd.

Важно учесть одно ограничение: плагин использует один кошелёк Zcash для всех магазинов в одном экземпляре, поэтому не запускайте его на общем сервере. Разработчики работают над поддержкой отдельных кошельков для каждого магазина.

Само программное обеспечение бесплатное. Вы оплачиваете сетевые комиссии Zcash и хостинг.

**Последняя проверка:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Бесплатный процессор Zcash payment для онлайн-продавцов, который можно запустить в виде контейнера Docker или встроить в приложение как crate Rust.*

Бесплатный процессор с открытым исходным кодом (MIT), созданный Эндрю Арноттом, который уже использует его для реальных платежей в собственном приложении.

Он хранит только входящий ключ просмотра (UIVK). Сервис может видеть поступающие платежи, но не может их потратить, поэтому даже при взломе сервера ваши средства нельзя переместить. Ключ остаётся на вашем сервере, так что платежи не видит и никакая компания.

Для каждой оплаты создаётся новый унифицированный адрес с получателями Sapling и Orchard, без прозрачного получателя. Платежи поступают прямо на ваш кошелёк.

Комиссий, аккаунта и счётчика использования нет. Вы оплачиваете сетевые комиссии Zcash и хостинг.

Сервис можно только разместить на собственном сервере: один контейнер Docker или crate Rust внутри приложения, которое вы уже запускаете. Он получает данные из цепочки от выбранного вами сервера lightwalletd, поэтому полный узел не нужен.

Для настройки требуется код, а не плагин. Во время оплаты сайт запрашивает у сервиса адрес и QR-код, а сервис сообщает сайту о поступлении средств с помощью подписанных вебхуков. Клиент npm поддерживает серверные приложения на JavaScript и TypeScript, а скопировать можно из демонстрационного магазина [demo store](https://github.com/nerdcash/zcash-payment-demo-store) с открытым исходным кодом. Плагинов Shopify и WooCommerce нет, поэтому вам потребуется доступ к коду сайта или разработчик с таким доступом.

Что стоит учесть. Проект новый: репозиторий создан в июне 2026 года, версия клиента npm — 0.1, помеченных релизов пока нет, а опубликованного аудита безопасности нет. У API нет собственной авторизации, поэтому держите его в частной сети и никогда не открывайте доступ к нему из интернета. И, как при любом защищённом платеже, для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo — платёжная платформа, которая позволяет клиенту расплачиваться напрямую с вами, без участия третьих сторон.*

Касса в браузере превращает ноутбук, планшет или телефон в терминал оплаты. Также есть плагин WooCommerce и REST API. Сервис создан Vergara Technologies при поддержке финансирования Zcash Community Grants, в том числе для перехода с zcashd на Zebra.

Средства поступают от покупателя прямо на ваш кошелёк, без посредников.

Поддерживаются защищённые платежи через Sapling и Orchard с помощью унифицированных адресов; сервис следует стандарту ZIP 321. В актуальных источниках нет сведений о поддержке прозрачных адресов, поэтому на этой странице больше не утверждается, что они поддерживаются.

По сути, самостоятельно разместить сервис нельзя. ZGo управляет инфраструктурой Zcash за вас и не публикует руководство по развёртыванию. Исходный код открыт на собственном Git-сервере сопровождающего, хотя копия GitLab, которую обычно находят пользователи, — устаревшее зеркало 2022 года.

Сервис также не бесплатный. ZGo продаёт предоплаченные сеансы; для WooCommerce нужен сеанс Pro, но страница с ценами сейчас недоступна, поэтому здесь цена не указана.

**Последняя проверка:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa — платёжная сеть, позволяющая клиентам расплачиваться цифровыми активами, включая Zcash, в розничных магазинах с помощью кошелька с самостоятельным хранением средств.*

Flexa — не платёжный шлюз, поэтому он не заменяет остальные варианты в этом списке. Покупатель открывает кошелёк с поддержкой Flexa, например Zodl, показывает одноразовый код, а магазин сканирует его. Счёт ZEC не выставляется, плагина для электронной торговли нет.

Покупатель хранит свои монеты у себя до момента оплаты. Вы, как продавец, никогда не получаете ZEC. Flexa рассчитывается с вами в выбранной валюте, поэтому криптовалютной частью занимается этот сервис.

В собственном объявлении Flexa говорится, что интеграция с Zcash позволяет оплачивать покупки защищёнными ZEC. Тип адреса, на который поступают средства в Flexa, нигде не опубликован.

Комиссия составляет 1% за платёж; конвертация и кастодиальное хранение включены без дополнительной платы.

Сервис доступен в США, а с июля 2026 года — в 37 странах и территориях SEPA. Не указано, можно ли тратить ZEC в Европе.

**Последняя проверка:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments — шлюз для криптовалютных платежей, позволяющий продавцам легко принимать Zcash payments и пожертвования.*

Защищённые платежи не поддерживаются. В документации указано, что для Zcash нужно задать прозрачный адрес, и только для ZEC отдельно оговаривается такой способ. Каждый полученный вами платёж будет публичен в блокчейне.

По умолчанию сервис некастодиальный. В FAQ сказано, что он не хранит средства и никогда не держит приватные ключи. Есть опциональный кастодиальный баланс, поэтому, если хотите убедиться, проверьте настройки аккаунта.

Комиссия составляет 0,5% за обычный платёж или 1% за платежи с конвертацией в несколько валют, фиксированным курсом или оплатой комиссии пользователем; сетевые комиссии начисляются сверху.

Доступен по всему миру, кроме мест, где это запрещено законом. Чтобы начать принимать криптовалюту, проходить проверку личности не нужно; она требуется только для вывода фиатных средств.

**Последняя проверка:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio — шлюз для платежей в криптовалюте, в списке поддерживаемых активов которого значится Zcash. Обработка платежей сейчас приостановлена; см. датированное уведомление выше.*

> **Платежи приостановлены — проверено 12 ноября 2026 года.** На Plisio[главной странице](https://plisio.net/) сказано, что входящие и исходящие платежи временно приостановлены на время восстановления работы. Перед отправкой средств свяжитесь с поставщиком. Страница Zcash, посвящённая конкретной монете, сейчас возвращает ошибку 404; это не доказывает, что ZEC исключён из списка поддерживаемых активов. Сведения о комиссии, хранении средств и поддерживаемых типах адресов ниже последний раз проверялись 29 июля 2026 года и с тех пор не перепроверялись.

Считайте сервис кастодиальным. В рекламных материалах Plisio он называется некастодиальным, но в справочных материалах самого сервиса описаны средства, хранящиеся на платформе, холодное хранение и процедура вывода. Подтвердить заявление о некастодиальном хранении не удалось.

Plisio не уточняет, какие типы адресов Zcash использует, поэтому считайте адреса прозрачными, пока не появится подтверждение обратного.

Кошелёк бесплатный, комиссия за шлюз и API составляет 0,5%, а за услугу White Label — 1,5%. White Label — это переименование размещённого у поставщика сервиса, а не самостоятельное размещение.

Для получения платежей проходить проверку личности не нужно; опубликованного списка стран с ограничениями нет.

**Последняя проверка:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay — платёжная платформа для криптовалют, поддерживающая Zcash payments.*

Binance отклоняет ZEC, отправленные с защищённых адресов. Именно из-за этого отказа были созданы адреса TEX.

Сервис полностью кастодиальный. Платежи перемещаются вне цепочки между кошельками Binance Pay; также требуется подтверждённый аккаунт Binance.

Переводы между кошельками бесплатны; выплаты продавцам стоят 0,8%, не более 5 USD, а продавцы в Mini Program платят 1%.

Перед тем как полагаться на сервис, проверьте, доступен ли он в вашем регионе. Binance Pay недоступен в некоторых странах и отраслях, ZEC с 2023 года исключён из списка доступных пользователям во Франции, Испании, Италии и Польше, а работа сервиса в ЕЭЗ нарушена правилами MiCA.

**Последняя проверка:** 2026-07-29

## Больше не принимает ZEC

Раньше оба сервиса были указаны здесь. 29 июля 2026 года проверили актуальный список валют каждого поставщика; Zcash в обоих списках больше нет.

**CoinPayments** не указывает ZEC ни в списке монет версии 2, ни в устаревшем списке, ни в актуальном API валют; статья Zcash теперь перенаправляет на главную страницу.

**CoinGate** не указывает ZEC ни на странице поддерживаемых валют, ни в публичном API. Об исключении из списка не объявляли, поэтому причина и дата неизвестны.

Если какой-либо сервис снова добавит Zcash, добавьте его сюда, указав новую дату проверки.

## Как поддерживать актуальность этой страницы

Поддержка приватных монет меняется, поэтому точность этой страницы зависит от последней проверки. При обновлении:

1. Проверьте собственный список валют поставщика или его API. Сторонние списки для обоих удалённых выше процессоров оказались устаревшими.
2. Проверьте, какие типы адресов Zcash поддерживаются. Формулировка «поддерживает Zcash» обычно означает только прозрачные адреса.
3. Обновите дату проверки в таблице и в разделе соответствующего поставщика.
