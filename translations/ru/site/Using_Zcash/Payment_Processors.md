<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редактировать страницу"/>
</a>

# Zcash Payment платёжные процессоры

Восемь способов принимать ZEC в качестве продавца — сравнение бок о бок. Каждый вариант проверен по сайту самого провайдера и его API **29 июля 2026 года**. Поддержка монет с приватностью часто меняется, поэтому перед интеграцией проверьте информацию на сайте провайдера.

## Какой вариант выбрать

Для максимальной приватности и контроля используйте **BTCPay Server**, самостоятельно размещённый **CipherPay** или **Zcash Payment Service**, если можете добавить немного кода на сайт. Все три варианта поддерживают защищённые платежи, имеют открытый исходный код и не хранят ваши средства.

Для приёма платежей в магазине, а не онлайн, используйте **Flexa**.

Для размещённого провайдером платёжного шлюза, где допустимы прозрачные платежи, используйте **NOWPayments**. **Plisio** приостановил приём платежей (см. датированное уведомление в описании ниже), поэтому пока не выбирайте его.

Следует повторить одно важное замечание: процессор, поддерживающий только прозрачные платежи, публикует сумму и адрес каждого платежа в блокчейне. А при использовании любого размещённого провайдером некастодиального процессора вы передаёте ему ключ просмотра, поэтому компания может видеть ваши платежи, хотя и не может ими распоряжаться. Избежать этого можно только при самостоятельном размещении.

**Предупреждение о работе сервиса ZGo, 29 июля 2026 года.** Серверная часть ZGo по адресу api.zgo.cash возвращала HTTP 503 на всех конечных точках во время проверки этой страницы. Проект не заброшен, а его сопровождающий в этом месяце участвовал в жизни сообщества, но перед тем как полагаться на сервис, убедитесь, что он работает.

## Сравнение вариантов

[[процессоры:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Как читать карточки

- **Хранение средств** — хранит ли процессор ваш ZEC. Некастодиальный вариант отправляет средства на контролируемый вами кошелёк.
- **Защищённые ZEC** — можно ли получить платёж в защищённый пул. Только прозрачные означает, что сумма и адреса публичны в блокчейне.
- **Самостоятельное размещение** — можно ли запускать программное обеспечение самостоятельно, без посредничества компании.
- **Комиссия продавца** не включает сетевые комиссии Zcash, которые в любом случае кто-то оплачивает.

Если провайдер не публикует какую-либо информацию, в описании указано «не сообщается» или «не документировано», а не предположение. Это не то же самое, что «нет».

## [CipherPay](https://www.cipherpay.app)

*Принимайте Zcash за считаные минуты, без кастодиального хранения, данных о покупателе и посредников.*

Вы передаёте CipherPay ключ только для просмотра, поэтому платежи поступают прямо на ваш кошелёк, а сервис никогда не хранит средства. Для каждого счёта используется новый адрес.

Только Orchard. Поддержки Sapling или прозрачных адресов нет, хотя в README репозитория упоминается Sapling.

Комиссия составляет 1% за платёж, а при самостоятельном запуске её нет вовсе. Весь проект имеет открытый исходный код: доступен в виде бинарного файла Rust с SQLite или образа Docker. Регистрация не нужна, как и аккаунт для покупателей.

Интеграции охватывают Shopify, WooCommerce, REST API, размещённую страницу оплаты, платёжные ссылки и QR-коды для оплаты при личной встрече.

Нужно учесть два момента. Сервис запущен в феврале 2026 года, опубликованного аудита безопасности нет. При размещении у провайдера оператор хранит ваш ключ просмотра и может видеть платежи. Самостоятельное размещение позволяет этого избежать. Защищённые платежи также необратимы, поэтому для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server — процессор криптовалютных платежей с открытым исходным кодом, который можно разместить самостоятельно.*

Лучший вариант с точки зрения хранения средств. Серверная часть кошелька работает только на чтение и не хранит ни сид-фразу, ни секретный ключ, поэтому даже взлом сервера не позволит потратить ваши средства.

Поддерживаются только защищённые платежи: Sapling, Orchard и унифицированные адреса. Прозрачного резервного варианта нет, поэтому не рассчитывайте на него.

Для установки нужен форк btcpay-zcash Docker в ветке feat/zec, а также ключ просмотра, экспортированный из такого кошелька, как Zkool или Zingo. По умолчанию он подключается к удалённому lightwalletd, либо вы можете самостоятельно запустить Zebra и lightwalletd.

Важно знать об одном ограничении: плагин использует один кошелёк Zcash для всех магазинов на одном экземпляре, поэтому не запускайте его на общем сервере. Сейчас ведётся работа над отдельными кошельками для каждого магазина.

Само программное обеспечение бесплатное. Вы оплачиваете только сетевые комиссии Zcash и хостинг.

**Последняя проверка:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Бесплатный процессор Zcash payment для онлайн-продавцов, который можно разместить самостоятельно в виде контейнера Docker или встроить как крейт Rust.*

Бесплатный процессор с открытым исходным кодом (MIT), созданный Andrew Arnott, который уже использует его для реальных платежей в собственном приложении.

Он хранит только входящий ключ просмотра (UIVK). Сервис видит поступающие платежи, но не может тратить средства, поэтому даже взлом сервера не позволит перевести ваши деньги. Ключ остаётся на вашем сервере, так что платежи не видит и никакая компания.

Для каждой оплаты создаётся новый унифицированный адрес с получателями Sapling и Orchard, но без прозрачного адреса. Платежи поступают прямо на ваш кошелёк.

Комиссий, аккаунта и счётчика использования нет. Вы оплачиваете сетевые комиссии Zcash и хостинг.

Сервис можно только разместить самостоятельно: как контейнер Docker или крейт Rust внутри уже запущенного приложения. Он считывает данные цепочки с выбранного вами сервера lightwalletd, поэтому полный узел не нужен.

Для настройки понадобится код, а не плагин. При оформлении заказа сайт запрашивает у сервиса платёжный адрес и QR-код, а сервис сообщает сайту о поступлении средств с помощью подписанных вебхуков. Есть npm-клиент для серверных частей JavaScript и TypeScript, а также магазин-демо с открытым исходным кодом [demo store](https://github.com/nerdcash/zcash-payment-demo-store), который можно взять за основу. Плагинов для Shopify и WooCommerce нет, поэтому нужен доступ к коду сайта или разработчик с таким доступом.

Что следует учесть. Проект новый: репозиторий создан в июне 2026 года, версия npm-клиента — 0.1, помеченных релизов пока нет, опубликованного аудита безопасности тоже. У API нет собственной авторизации, поэтому держите его в частной сети и никогда не открывайте в интернете. Кроме того, как и при любом защищённом платеже, для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo — электронная платёжная платформа, которая переводит средства напрямую от покупателя продавцу, без участия третьих сторон.*

Кассовое приложение, которое работает в браузере, превращая ноутбук, планшет или телефон в кассу. Есть также плагин WooCommerce и REST API. Платформу разработала Vergara Technologies при поддержке Zcash Community Grants, в том числе при переходе с zcashd на Zebra.

Средства переходят от покупателя прямо на ваш кошелёк, без посредников.

Поддерживаются защищённые платежи, в том числе Sapling и Orchard через унифицированные адреса; платформа следует стандарту ZIP 321. Актуальные источники не указывают на поддержку прозрачных адресов, поэтому эта страница больше не утверждает, что они поддерживаются.

Самостоятельно разместить платформу, по сути, нельзя. ZGo управляет инфраструктурой Zcash, а руководство по развёртыванию не опубликовано. Исходный код открыт на собственном Git-сервере сопровождающего, хотя копия GitLab, которую обычно находят, — устаревшее зеркало 2022 года.

Бесплатной платформу тоже не назовёшь. ZGo продаёт предоплаченные сеансы, а для WooCommerce нужен сеанс Pro. Сейчас страница с ценами недоступна, поэтому цифры здесь не приводятся.

**Последняя проверка:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa — платёжная сеть, позволяющая покупателям тратить цифровые активы, в том числе Zcash, в розничных магазинах с кошелька с самостоятельным хранением.*

Flexa — не платёжный шлюз, поэтому он не заменяет остальные варианты в этом списке. Покупатель открывает кошелёк с поддержкой Flexa, например Zodl, показывает одноразовый код, и магазин сканирует его. Счёт ZEC не создаётся, плагина для электронной торговли нет.

Покупатель сохраняет свои монеты до самого момента оплаты. Продавец не получает ZEC. Flexa рассчитывается с вами в выбранной валюте, поэтому криптовалютную часть обрабатывает сервис.

В собственном объявлении Flexa говорится, что интеграция Zcash позволяет оплачивать покупки защищёнными ZEC. Тип адреса, на который поступают средства в Flexa, нигде не опубликован.

Комиссия составляет 1% за платёж; конвертация и хранение средств включены без дополнительной платы.

Сервис работает в США, а с июля 2026 года — в 37 странах и территориях SEPA. Не сообщается, можно ли тратить ZEC в Европе.

**Последняя проверка:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments — шлюз для криптовалютных платежей, позволяющий продавцам легко принимать Zcash payments и пожертвования.*

Защищённые платежи не поддерживаются. В документации предлагается указать прозрачный адрес для Zcash, и ZEC — единственная монета, для которой они отдельно приводят такую инструкцию. Каждый полученный платёж публичен в блокчейне.

По умолчанию сервис некастодиальный. В часто задаваемых вопросах сказано, что средства не хранятся, а приватные ключи никогда не удерживаются. Доступен дополнительный кастодиальный баланс, поэтому при необходимости проверьте настройки аккаунта.

Комиссия составляет 0,5% за обычный платёж или 1% за платежи с конвертацией в несколько валют, фиксированным курсом или оплатой комиссии пользователем; сетевые комиссии взимаются дополнительно.

Сервис доступен по всему миру, кроме регионов, где это запрещено законом. Для начала приёма криптовалюты проходить проверку KYC не нужно — она понадобится только для вывода фиатных средств.

**Последняя проверка:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio — шлюз для криптовалютных платежей, заявлявший о поддержке Zcash. Обработка платежей временно приостановлена; см. датированное уведомление выше.*

> **Платежи приостановлены — проверено 12 ноября 2026 года.** Plisio's [главная страница](https://plisio.net/) сообщает, что входящие и исходящие платежи временно приостановлены на время восстановления сервиса. Перед отправкой средств уточните информацию у провайдера. Страница, посвящённая Zcash, сейчас возвращает ошибку 404; это не означает, что ZEC исключён из листинга. Сведения о комиссии, хранении средств и поддержке адресов ниже в последний раз проверялись 29 июля 2026 года и с тех пор не перепроверялись.

Считайте сервис кастодиальным. В рекламных материалах Plisio называется некастодиальным, но в собственных справочных материалах описаны балансы на платформе, холодное хранение и процедура вывода средств. Подтвердить заявление о некастодиальной модели не удалось.

Plisio нигде не указывает, какие типы адресов Zcash использует, поэтому считайте их прозрачными, пока не появится подтверждение обратного.

Кошелёк бесплатный, шлюз и API стоят 0,5%, а услуга White Label — 1,5%. White Label — это ребрендинг размещённого сервиса, а не самостоятельное размещение.

Для получения платежей проходить проверку KYC не нужно; список стран с ограничениями не опубликован.

**Последняя проверка:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay — платёжная платформа для криптовалют, поддерживающая Zcash payments.*

Binance отклоняет ZEC, отправленные с защищённых адресов. Именно из-за этого отказа были созданы TEX-адреса.

Платформа полностью кастодиальная. Платежи перемещаются вне цепочки между кошельками Binance Pay, а для работы нужен подтверждённый аккаунт Binance.

Переводы между кошельками бесплатны, выплата продавцу стоит 0,8% с ограничением в 5 USD, а продавцы Mini Program платят 1%.

Прежде чем полагаться на сервис, проверьте, доступен ли он в вашем регионе. Binance Pay не предлагается в некоторых странах и отраслях; ZEC с 2023 года исключён из списка доступных сервисов для пользователей во Франции, Испании, Италии и Польше, а в ЕЭЗ работа нарушена из-за MiCA.

**Последняя проверка:** 2026-07-29

## Больше не принимают ZEC

Раньше здесь были указаны оба этих сервиса. Списки валют на действующих сайтах провайдеров проверили 29 июля 2026 года: Zcash исчез из обоих списков.

**CoinPayments** не указывает ZEC в списке монет v2, устаревшем списке или действующем API валют; статья Zcash теперь перенаправляет на главную страницу.

**CoinGate** не указывает ZEC на странице поддерживаемых валют или в публичном API. Об исключении из списка не сообщалось, поэтому причина и дата неизвестны.

Если любой из них снова начнёт принимать Zcash, добавьте его обратно с новой датой проверки.

## Как поддерживать актуальность страницы

Поддержка монет с приватностью меняется, поэтому точность этой страницы зависит от даты последней проверки. При обновлении:

1. Проверьте список валют или API самого провайдера. Сторонние списки устарели для обоих процессоров, удалённых выше.
2. Проверьте, какие типы адресов Zcash поддерживаются. «Поддерживает Zcash» обычно означает только прозрачные адреса.
3. Обновите дату проверки в таблице и в разделе провайдера.
