<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редактировать страницу"/>
</a>

# Zcash Payment процессоры

Восемь способов принимать ZEC в качестве продавца — сравнение бок о бок. Каждый вариант проверен по сайту и API самого провайдера **29 июля 2026 года**. Поддержка монет с повышенной приватностью часто меняется, поэтому перед интеграцией проверьте информацию на сайте провайдера.

## Какой вариант выбрать

Для максимальной приватности и контроля используйте **BTCPay Server**, самостоятельный **CipherPay** или **Zcash Payment Service**, если можете добавить немного кода на свой сайт. Все три варианта поддерживают защищённые платежи, имеют открытый исходный код и не хранят ваши средства.

Для приёма платежей в магазине, а не онлайн, используйте **Flexa**.

Для размещённого у провайдера платёжного шлюза, если вас устраивают прозрачные платежи, используйте **NOWPayments**. **Plisio** приостановил приём платежей (см. датированное уведомление в описании ниже), поэтому пока не выбирайте его.

Стоит ещё раз напомнить об одном нюансе: процессор, поддерживающий только прозрачные платежи, публикует сумму и адрес каждого платежа в блокчейне. А при использовании любого размещённого у провайдера некастодиального процессора вы передаёте ему ключ просмотра, поэтому компания может видеть ваши платежи, хотя и не может тратить средства. Избежать этого можно только при самостоятельном размещении.

**Предупреждение о работе сервиса ZGo, 29 июля 2026 года.** Серверная часть ZGo по адресу api.zgo.cash возвращала HTTP 503 на каждой конечной точке во время проверки этой страницы. Проект не заброшен, и его сопровождающий был активен в сообществе в этом месяце, но прежде чем полагаться на сервис, убедитесь, что он работает.

## Сравнение вариантов

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Как читать карточки

- **Хранение средств** — это то, хранит ли процессор ваш ZEC. Некастодиальный означает, что средства поступают на кошелёк под вашим контролем.
- **Защищённый ZEC** — можно ли принимать платежи в защищённый пул. Только прозрачные означает, что сумма и адреса публичны в блокчейне.
- **Самостоятельное размещение** — можно ли самостоятельно запустить программу без посредничества компании.
- **Комиссия продавца** не включает сетевые комиссии Zcash, которые кто-то платит в любом случае.

Если провайдер что-либо не публикует, в описании указано «не сообщается» или «не задокументировано», а не сделано предположение. Это не означает «нет».

## [CipherPay](https://www.cipherpay.app)

*Принимайте Zcash за несколько минут, без кастодиального хранения, без данных покупателей и посредников.*

Вы передаёте CipherPay ключ только для просмотра, поэтому платежи поступают прямо на ваш кошелёк, а сервис никогда не хранит средства. Для каждого счёта используется новый адрес.

Только Orchard. Поддержки Sapling и прозрачных адресов нет, хотя в README репозитория упоминается Sapling.

Комиссия составляет 1% за платёж, а при самостоятельном размещении плата отсутствует. Весь проект имеет открытый исходный код и доступен в виде бинарного файла Rust с SQLite или образа Docker. KYC не требуется, и покупателям не нужна учётная запись.

Доступны интеграции с Shopify, WooCommerce, REST API, размещённая страница оплаты, платёжные ссылки и QR-коды для оплаты при личной встрече.

Есть два момента, которые стоит учесть. Сервис запущен в феврале 2026 года, и опубликованного аудита безопасности нет. На размещённом у провайдера тарифе оператор хранит ваш ключ просмотра и может видеть платежи. Самостоятельное размещение решает эту проблему. Защищённые платежи также окончательны, поэтому для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server — это процессор платежей в криптовалюте с открытым исходным кодом для самостоятельного размещения.*

Наилучший вариант с точки зрения хранения средств. Серверная часть кошелька работает только на просмотр и не хранит seed-фразу или секретный ключ, поэтому даже при взломе сервера ваши средства нельзя потратить.

Поддерживаются только защищённые платежи: Sapling, Orchard и Unified Addresses. Прозрачного резервного варианта нет, поэтому не рассчитывайте на него.

Для установки нужны форк btcpay-zcash Docker в ветке feat/zec, а также ключ просмотра, экспортированный из кошелька, например Zkool или Zingo. По умолчанию сервис подключается к удалённому lightwalletd, либо вы можете самостоятельно запустить Zebra и lightwalletd.

Обратите внимание на одно ограничение: плагин использует один Zcash-кошелёк для всех магазинов в одном экземпляре, поэтому не запускайте его на общем сервере. Сейчас ведётся работа над кошельками для каждого магазина.

Само программное обеспечение бесплатное. Вы платите только сетевые комиссии Zcash и за размещение.

**Последняя проверка:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Бесплатный процессор Zcash payment для продавцов, работающих онлайн: самостоятельное размещение в контейнере Docker или встраивание в виде крейта Rust.*

Бесплатный процессор с открытым исходным кодом (MIT), созданный Andrew Arnott, который уже использует его для реальных платежей в собственном приложении.

Он хранит только входящий ключ просмотра (UIVK). Сервис видит поступающие платежи, но не может тратить средства, поэтому даже взломанный сервер не позволит их перевести. Ключ хранится на вашем сервере, поэтому компания также не видит ваши платежи.

Для каждой оплаты создаётся новый унифицированный адрес с получателями Sapling и Orchard, но без прозрачного адреса. Платежи поступают прямо на ваш кошелёк.

Нет комиссии, учётной записи и счётчика использования. Вы платите сетевые комиссии Zcash и за размещение.

Доступно только самостоятельное размещение: один контейнер Docker или крейт Rust внутри уже запущенного приложения. Сервис считывает данные цепочки с выбранного вами сервера lightwalletd, поэтому полный узел не нужен.

Для настройки понадобится код, а не плагин. Во время оплаты ваш сайт запрашивает у сервиса адрес для платежа и QR-код, а когда деньги поступают, сервис уведомляет сайт через подписанные вебхуки. Есть npm-клиент для серверных частей JavaScript и TypeScript, а также магазин-демо с открытым исходным кодом [demo store](https://github.com/nerdcash/zcash-payment-demo-store), который можно взять за основу. Плагинов Shopify и WooCommerce нет, поэтому вам нужен доступ к коду сайта или разработчик, у которого такой доступ есть.

Что следует учесть. Проект новый: репозиторий создан в июне 2026 года, версия npm-клиента — 0.1, помеченных релизов пока нет, и опубликованного аудита безопасности тоже. У API нет собственной авторизации, поэтому держите его в закрытой сети и никогда не открывайте в интернете. И, как и при любом защищённом платеже, для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo — это электронная платёжная платформа, которая обеспечивает прямые платежи от покупателя вам, без участия третьих лиц.*

Касса запускается в браузере, так что ноутбук, планшет или телефон превращается в терминал оплаты. Также есть плагин WooCommerce и REST API. Платформу создала Vergara Technologies при финансовой поддержке Zcash Community Grants, включая переход с zcashd на Zebra.

Средства поступают от покупателя прямо на ваш кошелёк, без посредников.

Поддерживаются защищённые платежи через Sapling и Orchard с помощью Unified Addresses, а также ZIP 321. Ни один из актуальных источников не подтверждает обработку прозрачных адресов, поэтому на этой странице больше не утверждается, что такая поддержка есть.

По-настоящему самостоятельно разместить сервис нельзя. ZGo управляет инфраструктурой Zcash за вас и не публикует руководство по развёртыванию. Исходный код опубликован на собственном Git-сервере сопровождающего, однако копия GitLab, которую обычно находят, — устаревшее зеркало 2022 года.

Сервис не бесплатный. ZGo продаёт сеансы предоплаты; для WooCommerce требуется сеанс Pro. Сейчас страница с ценами недоступна, поэтому здесь не указана стоимость.

**Последняя проверка:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa — это платёжная сеть, которая позволяет покупателям расплачиваться цифровыми активами, включая Zcash, в розничных магазинах с помощью кошелька с самостоятельным хранением.*

Flexa — не шлюз оплаты, поэтому он не заменяет остальные варианты в этом списке. Покупатель открывает кошелёк с поддержкой Flexa, например Zodl, показывает одноразовый код, а магазин сканирует его. Счёт ZEC не создаётся, плагина для электронной коммерции нет.

Покупатель хранит собственные монеты до момента оплаты. Продавец никогда не получает ZEC. Flexa рассчитывается с вами в выбранной вами валюте, поэтому криптовалютную часть обрабатывает сам сервис.

В собственном объявлении Flexa описывает интеграцию с Zcash как возможность оплачивать защищёнными ZEC. Тип адреса, на который принимает средства Flexa, нигде не указан.

Комиссия составляет 1% за платёж, включая конвертацию и хранение средств без дополнительной платы.

Сервис работает в США, а с июля 2026 года — в 37 странах и территориях SEPA. Не указано, можно ли расплачиваться ZEC в Европе.

**Последняя проверка:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments — это шлюз для криптовалютных платежей, который позволяет продавцам легко принимать Zcash payments и пожертвования.*

Поддержки защищённых платежей нет. В документации предлагается указать прозрачный адрес для Zcash, и ZEC — единственная монета, для которой они особо указывают такой способ. Каждый полученный вами платёж публичен в блокчейне.

По умолчанию сервис некастодиальный. В FAQ говорится, что средства не хранятся и приватные ключи никогда не удерживаются. Есть дополнительный баланс с кастодиальным хранением, поэтому, если хотите убедиться, проверьте настройки учётной записи.

Комиссия составляет 0,5% за обычный платёж или 1% за платежи с мультивалютой, фиксированным курсом или оплатой комиссии пользователем; сетевые комиссии взимаются дополнительно.

Сервис доступен по всему миру, кроме мест, где это запрещено законом. Чтобы начать принимать криптовалюту, KYC не нужен; он требуется только для вывода фиатных средств.

**Последняя проверка:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio — это шлюз для платежей в криптовалюте, который заявлял о поддержке Zcash. Обработка платежей сейчас приостановлена; см. датированное уведомление выше.*

> **Платежи приостановлены — проверено 12 ноября 2026 года.** Plisio's [главная страница](https://plisio.net/) сообщает, что входящие и исходящие платежи временно приостановлены на время восстановительных работ. Перед отправкой средств уточните информацию у провайдера. Страница сервиса Zcash currently returns 404; это не доказывает, что ZEC был исключён из листинга. Сведения о комиссии, хранении средств и поддержке адресов ниже в последний раз проверялись 29 июля 2026 года и повторно не проверялись.

Считайте сервис кастодиальным. В рекламных материалах Plisio он называется некастодиальным, но в собственных справочных страницах описаны средства, хранящиеся на платформе, холодное хранение и процедура вывода. Подтвердить заявление о некастодиальной модели не удалось.

Plisio нигде не указывает, какие типы адресов Zcash использует, поэтому до подтверждения обратного считайте их прозрачными.

Кошелёк бесплатный, шлюз и API стоят 0,5%, а White Label — 1,5%. White Label — это ребрендинг размещённого у провайдера сервиса, а не самостоятельное размещение.

Для получения платежей KYC не требуется, а список стран с ограничениями не опубликован.

**Последняя проверка:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay — это платформа для криптовалютных платежей с поддержкой Zcash payments.*

Binance отклоняет ZEC, отправленные с защищённых адресов. Именно из-за таких отказов были созданы TEX-адреса.

Сервис полностью кастодиальный. Платежи перемещаются вне цепочки между кошельками Binance Pay, и для работы нужна верифицированная учётная запись Binance.

Переводы между кошельками бесплатные, выплата продавцу стоит 0,8% с ограничением в 5 USD, а продавцы Mini Program платят 1%.

Прежде чем полагаться на сервис, проверьте его доступность в вашем регионе. Binance Pay недоступен в некоторых странах и отраслях, ZEC с 2023 года исключён из списка доступных для пользователей во Франции, Испании, Италии и Польше, а работа сервиса в ЕЭЗ была нарушена из-за MiCA.

**Последняя проверка:** 2026-07-29

## Больше не принимают ZEC

Раньше оба этих провайдера были указаны здесь. Списки валют на актуальных сайтах самих провайдеров проверены 29 июля 2026 года: Zcash больше нет ни в одном из них.

**CoinPayments** не указывает ZEC в списке монет v2, устаревшем списке или актуальном API валют; статья Zcash теперь перенаправляет на главную страницу.

**CoinGate** не указывает ZEC на странице поддерживаемых валют или в публичном API. Об исключении из списка не сообщалось, поэтому причина и дата неизвестны.

Если какой-либо из сервисов снова начнёт принимать Zcash, добавьте его повторно с новой датой проверки.

## Как поддерживать актуальность этой страницы

Поддержка монет с повышенной приватностью меняется, поэтому точность этой страницы зависит от того, когда её проверяли в последний раз. При проверке:

1. Проверьте собственный список валют или API провайдера. Сторонние списки для обоих удалённых выше процессоров устарели.
2. Проверьте, какие типы адресов Zcash поддерживаются. «Поддерживает Zcash» обычно означает только прозрачные адреса.
3. Обновите дату проверки в таблице и в разделе провайдера.
