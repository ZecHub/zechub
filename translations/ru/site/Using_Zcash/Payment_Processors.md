<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редактировать страницу"/>
</a>

# Zcash Payment процессоры

Восемь способов принимать ZEC в качестве продавца — сравнение бок о бок. Каждый вариант был проверен по собственному сайту и API провайдера **29 июля 2026 года**. Поддержка монет с приватностью часто меняется, поэтому перед интеграцией проверьте информацию на сайте провайдера.

## Какой вариант выбрать

Для максимальной приватности и контроля используйте **BTCPay Server**, самостоятельно размещённый **CipherPay** или **Zcash Payment Service**, если можете добавить немного кода на свой сайт. Все три поддерживают защищённые платежи, имеют открытый исходный код и не хранят ваши средства.

Для приёма платежей в магазине, а не онлайн, используйте **Flexa**.

Если нужен размещённый провайдером платёжный шлюз и вас устраивают прозрачные платежи, используйте **NOWPayments**. **Plisio** приостановил обработку платежей (см. датированное уведомление в описании ниже), поэтому пока не выбирайте его.

Ещё раз об одном важном нюансе: процессор, который поддерживает только прозрачные платежи, публикует сумму и адрес каждого платежа в блокчейне. Кроме того, при использовании любого размещённого провайдером некастодиального процессора вы передаёте ему ключ просмотра, поэтому компания может видеть ваши платежи, хотя и не может потратить средства. Избежать этого можно только при самостоятельном размещении.

**Предупреждение о работе сервиса ZGo, 29 июля 2026 года.** Бэкенд ZGo по адресу api.zgo.cash возвращал HTTP 503 на каждой конечной точке во время проверки этой страницы. Проект не заброшен, а его сопровождающий был активен в сообществе в этом месяце, но перед тем как полагаться на сервис, убедитесь, что он работает.

## Сравнение вариантов

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJ LCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Как читать карточки

- **Кастодиальность** — хранит ли процессор ваши ZEC. Некастодиальный вариант означает, что средства поступают на кошелёк под вашим контролем.
- **Защищённый ZEC** — можете ли вы получать платежи в защищённый пул. При поддержке только прозрачных платежей суммы и адреса публичны в блокчейне.
- **Самостоятельное размещение** — можете ли вы запускать программу самостоятельно, без посредничества компании.
- **Комиссия продавца** не включает сетевые комиссии Zcash, которые в любом случае кто-то оплачивает.

Если провайдер не публикует какую-либо информацию, в описании указано «не указано» или «не задокументировано», а не приводится предположение. Это не то же самое, что «нет».

## [CipherPay](https://www.cipherpay.app)

*Принимайте Zcash за минуты, без кастодиального хранения, без данных покупателей, без посредников.*

Вы предоставляете CipherPay ключ только для просмотра, поэтому платежи поступают прямо на ваш кошелёк, а сервис никогда не хранит средства. Для каждого счёта используется новый адрес.

Только Orchard. Поддержки Sapling или прозрачных адресов нет, хотя в файле README репозитория упоминается Sapling.

Комиссия составляет 1% за платёж, а при самостоятельном размещении её нет. Программа имеет открытый исходный код и доступна в виде бинарного файла Rust с SQLite или образа Docker. KYC не требуется, покупателям не нужна учётная запись.

Интеграции включают Shopify, WooCommerce, REST API, размещённую страницу оплаты, платёжные ссылки и QR-коды для личных расчётов.

Следует учесть два момента. Сервис запущен в феврале 2026 года, а опубликованного аудита безопасности нет. На размещённом тарифе оператор хранит ваш ключ просмотра и поэтому может видеть ваши платежи. При самостоятельном размещении этого не происходит. Защищённые платежи также окончательны, поэтому для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server — процессор криптовалютных платежей с открытым исходным кодом и самостоятельным размещением.*

Это лучший вариант с точки зрения хранения средств. Его кошелёк работает только для просмотра и не хранит сид-фразу или секретный ключ, поэтому даже при компрометации сервера потратить ваши средства будет невозможно.

Поддерживаются только защищённые платежи: Sapling, Orchard и унифицированные адреса. Прозрачного резервного варианта нет, поэтому не рассчитывайте на него.

Для установки потребуется форк btcpay-zcash Docker в ветке feat/zec, а также ключ просмотра, экспортированный из такого кошелька, как Zkool или Zingo. По умолчанию он подключается к удалённому lightwalletd, либо вы можете самостоятельно запустить Zebra и lightwalletd.

Есть одно ограничение: плагин использует один кошелёк Zcash для всех магазинов на экземпляре, поэтому не запускайте его на общем сервере. Разработка поддержки отдельных кошельков для каждого магазина ведётся.

Само программное обеспечение бесплатное. Вы оплачиваете сетевые комиссии Zcash и хостинг.

**Последняя проверка:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Бесплатный процессор Zcash payment с самостоятельным размещением для онлайн-продавцов: запускается как контейнер Docker или встраивается как крейт Rust.*

Бесплатный процессор с открытым исходным кодом (MIT), созданный Эндрю Арноттом, который уже принимает с его помощью реальные платежи в своём приложении.

Он хранит только входящий ключ просмотра (UIVK). Сервис видит поступающие платежи, но не может тратить средства, поэтому даже при компрометации сервера перевести ваши деньги не получится. Ключ остаётся на вашем сервере, поэтому компания также не видит ваши платежи.

При каждой оплате создаётся новый унифицированный адрес с получателями Sapling и Orchard, но без прозрачного адреса. Платежи поступают прямо на ваш кошелёк.

Комиссии, учётной записи и счётчика использования нет. Вы оплачиваете сетевые комиссии Zcash и хостинг.

Доступно только самостоятельное размещение: один контейнер Docker или крейт Rust внутри уже работающего приложения. Сервис получает данные о цепочке от выбранного вами сервера lightwalletd, поэтому полный узел не нужен.

Для настройки потребуется код, а не плагин. При оплате сайт запрашивает у сервиса платёжный адрес и QR-код, а сервис сообщает сайту о поступлении средств с помощью подписанных вебхуков. Для бэкендов JavaScript и TypeScript доступен клиент npm, а для примера можно взять магазин [demo store](https://github.com/nerdcash/zcash-payment-demo-store) с открытым исходным кодом. Плагинов Shopify и WooCommerce нет, поэтому вам нужен доступ к коду сайта или разработчик с таким доступом.

Следует учесть несколько моментов. Проект новый: репозиторий создан в июне 2026 года, клиент npm имеет версию 0.1, помеченных выпусков пока нет, а опубликованного аудита безопасности нет. У API нет собственной авторизации, поэтому держите его в частной сети и никогда не открывайте доступ к нему из интернета. Как и для любого защищённого платежа, для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo — электронная платёжная платформа, которая обеспечивает прямые расчёты между вашим клиентом и вами, без участия третьих лиц.*

Касса, работающая в браузере: ноутбук, планшет или телефон превращается в терминал оплаты. Также доступны плагин WooCommerce и REST API. Платформу создала Vergara Technologies при финансировании Zcash Community Grants, в том числе для перехода с zcashd на Zebra.

Средства поступают от клиента прямо на ваш кошелёк, без посредников.

Поддерживаются защищённые платежи через Sapling и Orchard посредством унифицированных адресов; сервис следует ZIP 321. В актуальных источниках не говорится о поддержке прозрачных адресов, поэтому на этой странице больше не утверждается, что она есть.

Самостоятельно разместить сервис фактически нельзя. ZGo поддерживает для вас инфраструктуру Zcash и не публикует инструкцию по развёртыванию. Исходный код доступен на собственном Git-сервере сопровождающего, хотя копия GitLab, которую обычно находят, — это устаревшее зеркало 2022 года.

Сервис также не бесплатный. ZGo продаёт предоплаченные сеансы; для WooCommerce нужен сеанс Pro. Страница с ценами сейчас недоступна, поэтому сумма здесь не указана.

**Последняя проверка:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa — платёжная сеть, позволяющая покупателям расплачиваться цифровыми активами, включая Zcash, в розничных магазинах с кошелька с самостоятельным хранением средств.*

Flexa — не платёжный шлюз, поэтому он не заменяет остальные варианты в этом списке. Покупатель открывает кошелёк с поддержкой Flexa, например Zodl, показывает одноразовый код, а магазин сканирует его. Счёт ZEC не выставляется, плагина для электронной торговли нет.

Покупатель хранит свои монеты у себя вплоть до момента оплаты. Вы как продавец никогда не получаете ZEC. Flexa рассчитывается с вами в выбранной валюте, поэтому обработку криптовалютной части берёт на себя.

В собственном объявлении Flexa говорится, что интеграция с Zcash позволяет платить защищёнными ZEC. Тип адреса, на который получает средства Flexa, нигде не указан.

Комиссия составляет 1% за платёж; конвертация и кастодиальное хранение включены без дополнительной платы.

Сервис работает в США, а с июля 2026 года — в 37 странах и территориях SEPA. Не указано, можно ли тратить ZEC в Европе.

**Последняя проверка:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments — платёжный шлюз для криптовалют, позволяющий продавцам легко принимать Zcash payments и пожертвования.*

Поддержки защищённых платежей нет. В документации предлагается указать прозрачный адрес для Zcash; это единственная монета, для которой ZEC отдельно рекомендует такой способ. Каждый полученный вами платёж публичен в блокчейне.

По умолчанию сервис некастодиальный. В разделе часто задаваемых вопросов сказано, что средства не хранятся и приватные ключи никогда не удерживаются. Доступен баланс с кастодиальным хранением, поэтому, если хотите убедиться, проверьте настройки учётной записи.

Комиссия составляет 0,5% за обычный платёж или 1% за платежи с мультивалютной поддержкой, фиксированным курсом либо оплатой комиссии пользователем; сетевые комиссии взимаются дополнительно.

Сервис доступен по всему миру, кроме регионов, где это запрещено законом. Для начала приёма криптовалюты KYC не нужен; он требуется только для вывода фиатных средств.

**Последняя проверка:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio — платёжный шлюз для криптовалют, который указывал поддержку Zcash. Обработка платежей сейчас приостановлена; см. датированное уведомление выше.*

> **Приём платежей приостановлен — проверено 12 ноября 2026 года.** На Plisio[главной странице](https://plisio.net/) говорится, что входящие и исходящие платежи временно приостановлены на время восстановления сервиса. Прежде чем отправлять средства, уточните информацию у провайдера. Страница Zcash, посвящённая этой монете, сейчас возвращает ошибку 404; это не доказывает, что ZEC исключена из списка поддерживаемых монет. Сведения о комиссии, хранении средств и поддерживаемых адресах ниже проверялись 29 июля 2026 года и с тех пор не перепроверялись.

Считайте сервис кастодиальным. В рекламных материалах Plisio заявлено, что он некастодиальный, но в справочных страницах самой компании описаны балансы на платформе, холодное хранение и процедура вывода средств. Подтвердить заявление о некастодиальной модели не удалось.

Plisio нигде не указывает, какие типы адресов Zcash использует, поэтому считайте их прозрачными, пока не будет подтверждено обратное.

Кошелёк бесплатный, шлюз и API стоят 0,5%, а White Label — 1,5%. White Label — это ребрендинг размещённого сервиса компании, а не самостоятельное размещение.

Для приёма платежей KYC не требуется; список стран с ограничениями не опубликован.

**Последняя проверка:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay — платформа для криптовалютных платежей с поддержкой Zcash payments.*

Binance отклоняет ZEC, отправленные с защищённых адресов. Именно из-за этого отказа были созданы адреса TEX.

Сервис полностью кастодиальный. Платежи перемещаются вне блокчейна между кошельками Binance Pay, а вам потребуется подтверждённая учётная запись Binance.

Переводы между кошельками бесплатны, выплаты продавцам стоят 0,8% с ограничением в 5 долларов США, а продавцы в Mini Program платят 1%.

Прежде чем полагаться на сервис, проверьте его доступность в вашем регионе. Binance Pay недоступен в некоторых странах и отраслях, ZEC исключён из списка для пользователей во Франции, Испании, Италии и Польше с 2023 года, а работа в ЕЭЗ нарушена из-за MiCA.

**Последняя проверка:** 2026-07-29

## Больше не принимает ZEC

Раньше оба этих сервиса были указаны здесь. Актуальные списки валют каждого провайдера проверили 29 июля 2026 года — Zcash исчезла из обоих.

**CoinPayments** не указывает ZEC в списке монет v2, устаревшем списке или актуальном API валют; статья Zcash теперь перенаправляет на главную страницу.

**CoinGate** не указывает ZEC ни на странице поддерживаемых валют, ни в публичном API. Об исключении из списка не объявляли, поэтому причина и дата неизвестны.

Если какой-либо из провайдеров снова начнёт принимать Zcash, добавьте его обратно и укажите новую дату проверки.

## Как поддерживать актуальность этой страницы

Поддержка монет с приватностью меняется, поэтому точность этой страницы зависит от даты последней проверки. При проверке:

1. Сверьтесь со списком валют или API самого провайдера. Сторонние списки не были актуальны для обоих процессоров, исключённых выше.
2. Проверьте, какие типы адресов Zcash поддерживаются. «Поддерживает Zcash» обычно означает только прозрачные адреса.
3. Обновите дату проверки в таблице и в разделе этого провайдера.
