<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редактировать страницу"/>
</a>

# Zcash Payment процессоры

Восемь способов принимать ZEC в качестве продавца — сравнение бок о бок. Каждый вариант проверен по сайту и API самого провайдера **29 июля 2026 года**. Поддержка монет с приватностью часто меняется, поэтому перед интеграцией проверьте информацию на сайте провайдера.

## Какой вариант выбрать

Для максимальной приватности и контроля используйте **BTCPay Server**, **CipherPay** на собственном сервере или **Zcash Payment Service**, если можете добавить немного кода на свой сайт. Все три решения поддерживают защищённые платежи, имеют открытый исходный код и не хранят ваши средства.

Для приёма платежей в магазине, а не онлайн, используйте **Flexa**.

Если нужен размещённый шлюз и подходят прозрачные платежи, используйте **NOWPayments**. **Plisio** приостановил платежи (см. датированное уведомление в описании ниже), поэтому пока не выбирайте его.

Важно помнить: процессор, поддерживающий только прозрачные платежи, публикует каждую сумму и каждый адрес в блокчейне. Кроме того, при использовании любого размещённого процессора без кастодиального хранения вы передаёте ему ключ просмотра, поэтому компания может видеть ваши платежи, хотя и не может тратить средства. Избежать этого можно только при самостоятельном размещении сервиса.

**Предупреждение о доступности сервиса ZGo, 29 июля 2026 года.** Серверная часть ZGo по адресу api.zgo.cash возвращала HTTP 503 на всех конечных точках во время проверки этой страницы. Проект не заброшен, а его сопровождающий в этом месяце участвовал в жизни сообщества, но перед тем, как полагаться на сервис, убедитесь, что он работает.

## Сравнение вариантов

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Как читать карточки

- **Хранение средств** — хранит ли процессор ваши ZEC. При некастодиальном хранении средства поступают на кошелёк, который контролируете вы.
- **Защищённые ZEC** — можно ли получить платёж в защищённый пул. Только прозрачные означает, что суммы и адреса публичны в блокчейне.
- **Самостоятельное размещение** — можете ли вы сами запустить программу без посредничества компании.
- **Комиссия продавца** не включает сетевые комиссии Zcash, которые в любом случае кто-то оплачивает.

Если провайдер не публикует какие-либо сведения, в описании указано «не заявлено» или «не задокументировано», а не приводится догадка. Это не то же самое, что «нет».

## [CipherPay](https://www.cipherpay.app)

*Принимайте Zcash за минуты, без кастодиального хранения, без данных покупателя, без посредников.*

Вы передаёте CipherPay ключ только для просмотра, поэтому платежи поступают напрямую на ваш кошелёк, а сам сервис никогда не хранит средства. Для каждого счёта используется новый адрес.

Только Orchard. Поддержки Sapling или прозрачных платежей нет, хотя в README репозитория упоминается Sapling.

Комиссия составляет 1% за платёж; при самостоятельном размещении платить ничего не нужно. Весь код открыт: можно использовать двоичный файл Rust с SQLite или образ Docker. KYC не требуется, покупателям не нужна учётная запись.

Интеграции охватывают Shopify, WooCommerce, REST API, размещённую страницу оплаты, платёжные ссылки и QR-коды для оплаты лично.

Стоит учесть два момента. Сервис запущен в феврале 2026 года, опубликованного аудита безопасности нет. Кроме того, при размещённом тарифе оператор хранит ваш ключ просмотра и может видеть платежи. Самостоятельное размещение решает эту проблему. Защищённые платежи также окончательны: для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server — процессор криптовалютных платежей с открытым исходным кодом, который размещается на собственном сервере.*

Это лучший вариант с точки зрения хранения средств. Серверная часть кошелька доступна только для просмотра и не хранит ни сид-фразу, ни секретный ключ, поэтому даже взломанный сервер не сможет потратить ваши деньги.

Только защищённые платежи: Sapling, Orchard и унифицированные адреса. Прозрачного резервного варианта нет, поэтому не рассчитывайте на него.

Для установки нужен форк btcpay-zcash Docker в ветке feat/zec, а также ключ просмотра, экспортированный из такого кошелька, как Zkool или Zingo. По умолчанию он подключается к удалённому lightwalletd, но вы можете самостоятельно запустить Zebra и lightwalletd.

Следует знать об одном ограничении: плагин использует один кошелёк Zcash для всех магазинов на одном экземпляре, поэтому не запускайте его на общем сервере. Поддержка отдельных кошельков для каждого магазина находится в разработке.

Само программное обеспечение бесплатное. Вы платите только сетевые комиссии Zcash и расходы на хостинг.

**Последняя проверка:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Бесплатный процессор Zcash payment для интернет-магазинов с открытым исходным кодом: запускается как контейнер Docker или встраивается как крейт Rust.*

Бесплатный процессор с открытым исходным кодом (MIT), созданный Эндрю Арноттом, который уже принимает с его помощью реальные платежи в собственном приложении.

Он хранит только входящий ключ просмотра (UIVK). Сервис видит поступающие платежи, но не может их потратить, поэтому даже взломанный сервер не сможет переместить ваши средства. Ключ остаётся на вашем сервере, так что ни одна компания не видит ваши платежи.

Для каждой оплаты создаётся новый унифицированный адрес с получателями Sapling и Orchard, но без прозрачного получателя. Платежи поступают напрямую на ваш кошелёк.

Нет комиссии, учётной записи и счётчика использования. Вы платите сетевые комиссии Zcash и за хостинг.

Сервис можно только разместить самостоятельно: один контейнер Docker или крейт Rust внутри уже запущенного приложения. Данные из цепочки он получает с выбранного вами сервера lightwalletd, поэтому полный узел не нужен.

Для настройки потребуется код — плагина нет. При оформлении заказа сайт запрашивает у сервиса адрес для оплаты и QR-код, а сервис сообщает сайту о поступлении средств с помощью подписанных вебхуков. Клиент npm поддерживает серверные части JavaScript и TypeScript, а скопировать настройки можно из магазина с открытым исходным кодом [demo store](https://github.com/nerdcash/zcash-payment-demo-store). Плагинов Shopify и WooCommerce нет, поэтому вам нужен доступ к коду сайта или разработчик с таким доступом.

Стоит учесть несколько моментов. Проект новый: репозиторий появился в июне 2026 года, клиент npm имеет версию 0.1, помеченных выпусков пока нет, а опубликованного аудита безопасности не проводилось. У API нет собственной авторизации, поэтому держите его в частной сети и никогда не открывайте доступ к нему из интернета. Как и для любого защищённого платежа, для возврата покупатель должен предоставить вам адрес.

**Последняя проверка:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo — электронная платёжная платформа, через которую клиент платит вам напрямую, без участия третьих сторон.*

Касса работает в браузере: ноутбук, планшет или телефон превращается в терминал оплаты. Есть также плагин WooCommerce и REST API. Платформу разработала Vergara Technologies при финансировании Zcash Community Grants, в том числе переход от zcashd к Zebra.

Средства поступают от клиента напрямую на ваш кошелёк, без посредников.

Защищённые платежи через унифицированные адреса поддерживают Sapling и Orchard; сервис соответствует ZIP 321. В актуальных источниках нет сведений о поддержке прозрачных адресов, поэтому на этой странице больше не утверждается, что они поддерживаются.

По сути, разместить сервис самостоятельно нельзя. ZGo управляет инфраструктурой Zcash, а руководства по развёртыванию не публикует. Исходный код открыт на собственном Git-сервере сопровождающего, хотя копия GitLab, которую обычно находят пользователи, — устаревшее зеркало за 2022 год.

Сервис не бесплатный. ZGo продаёт предоплаченные сеансы; для WooCommerce нужен сеанс Pro. Страница с тарифами сейчас недоступна, поэтому здесь цена не указана.

**Последняя проверка:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa — платёжная сеть, позволяющая клиентам тратить цифровые активы, включая Zcash, в обычных магазинах через кошелёк с самостоятельным хранением средств.*

Flexa — не платёжный шлюз и не замена остальным решениям на этой странице. Клиент открывает кошелёк с поддержкой Flexa, например Zodl, показывает одноразовый код, а магазин сканирует его. Счёт ZEC не выставляется, плагина для электронной коммерции нет.

Клиент хранит свои монеты до момента оплаты. Вы как продавец никогда не получаете ZEC. Flexa рассчитывается с вами в выбранной валюте, поэтому обработкой криптовалюты занимается эта компания.

В собственном объявлении Flexa говорится, что интеграция Zcash позволяет платить защищёнными ZEC. Информация о типе адреса, на который поступают средства Flexa, нигде не опубликована.

Комиссия составляет 1% за платёж, включая конвертацию и хранение средств без дополнительной платы.

Сервис работает в США, а с июля 2026 года — в 37 странах и территориях SEPA. Не указано, можно ли тратить ZEC именно в Европе.

**Последняя проверка:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments — платёжный шлюз для криптовалют, позволяющий продавцам легко принимать Zcash payments и пожертвования.*

Защищённые платежи не поддерживаются. В документации сказано, что для Zcash нужно указать прозрачный адрес; ZEC — единственная монета, для которой отдельно указано это требование. Все получаемые платежи публичны в блокчейне.

По умолчанию сервис некастодиальный. В разделе часто задаваемых вопросов сказано, что средства не хранятся и закрытые ключи никогда не удерживаются. Доступен дополнительный кастодиальный баланс, поэтому при необходимости проверьте настройки учётной записи.

Комиссия составляет 0,5% за обычный платёж или 1% за платежи с мультивалютой, фиксированным курсом или оплатой комиссии пользователем; сетевые комиссии начисляются дополнительно.

Сервис доступен во всём мире, кроме мест, где это запрещено законом. Для приёма криптовалюты KYC не нужен; он требуется только для вывода фиатных средств.

**Последняя проверка:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio — шлюз для криптовалютных платежей, заявлявший о поддержке Zcash. Обработка платежей сейчас приостановлена; см. датированное уведомление выше.*

> **Платежи приостановлены — проверено 12 ноября 2026 года.** Plisio's [главная страница](https://plisio.net/) сообщает, что входящие и исходящие платежи временно приостановлены на время восстановительных работ. Перед отправкой средств уточните информацию у провайдера. Его страница, посвящённая Zcash, сейчас возвращает ошибку 404; это не подтверждает, что ZEC исключён из листинга. Сведения о комиссии, хранении средств и поддержке адресов ниже в последний раз проверялись 29 июля 2026 года и с тех пор не перепроверялись.

Считайте сервис кастодиальным. В рекламных материалах Plisio он назван некастодиальным, но в собственных справочных материалах компании описаны балансы на платформе, холодное хранение и процедура вывода средств. Подтвердить заявление о некастодиальном хранении не удалось.

Plisio нигде не указывает, какие типы адресов Zcash использует, поэтому считайте адреса прозрачными, пока не появится подтверждение обратного.

Кошелёк бесплатный, шлюз и API стоят 0,5%, а White Label — 1,5%. White Label — это услуга с изменённым брендингом на базе размещённого сервиса, а не самостоятельное размещение.

Для получения платежей KYC не требуется; список стран с ограничениями не опубликован.

**Последняя проверка:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay — платёжная платформа для криптовалют, поддерживающая Zcash payments.*

Binance отклоняет ZEC, отправленные с защищённых адресов. Именно из-за этого отказа и были созданы адреса TEX.

Сервис полностью кастодиальный. Платежи перемещаются вне цепочки между кошельками Binance Pay; для работы нужна верифицированная учётная запись Binance.

Переводы между кошельками бесплатны, выплата продавцам стоит 0,8% с ограничением в 5 USD, а продавцы мини-программ платят 1%.

Прежде чем полагаться на сервис, проверьте его доступность в вашем регионе. Binance Pay недоступен в некоторых странах и отраслях, ZEC с 2023 года исключён из списка поддерживаемых для пользователей во Франции, Испании, Италии и Польше, а предоставление услуг в ЕЭЗ было нарушено из-за MiCA.

**Последняя проверка:** 2026-07-29

## Больше не принимает ZEC

Раньше оба сервиса были указаны здесь. 29 июля 2026 года проверили актуальные списки валют на сайтах провайдеров: Zcash больше нет ни в одном из них.

**CoinPayments** не указывает ZEC ни в списке монет v2, ни в устаревшем списке, ни в актуальном API валют; статья Zcash теперь перенаправляет на главную страницу.

**CoinGate** не указывает ZEC на странице поддерживаемых валют или в публичном API. Об исключении из списка не сообщалось, поэтому причина и дата неизвестны.

Если какой-либо из них снова добавит Zcash, укажите его и заново проверьте дату.

## Как поддерживать актуальность страницы

Поддержка монет с приватностью меняется, поэтому актуальность этой страницы зависит от даты последней проверки. При проверке:

1. Сверьте список валют или API самого провайдера. Для обоих процессоров, удалённых выше, списки третьих сторон оказались устаревшими.
2. Проверьте, какие типы адресов Zcash поддерживаются. «Поддерживает Zcash» обычно означает только прозрачные адреса.
3. Обновите дату проверки в таблице и в разделе соответствующего провайдера.
