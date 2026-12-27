# Часто задаваемые вопросы

Список наиболее распространённых вопросов о Zcash. Если у вас возникли проблемы с клиентом Zcash, ознакомьтесь с [официальным руководством по устранению неполадок](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

### Быстрая навигация

<div className="flex flex-wrap gap-2 my-4">
  <a href="#what-is-zcash" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Что такое Zcash?</a>
  <a href="#how-can-i-acquire-zcash" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Как получить Zcash?</a>
  <a href="#what-is-the-difference-between-zcash-and-other-cryptocurrencies" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Чем отличается от других криптовалют?</a>
  <a href="#how-is-the-zcash-protocol-governed" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Как управляется протокол?</a>
  <a href="#where-is-my-transaction" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Где моя транзакция?</a>
  <a href="#is-zcash-really-private" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Действительно ли Zcash обеспечивает приватность?</a>
  <a href="#a-few-common-misconceptions" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Распространённые заблуждения</a>
  <a href="#zcashd-stopped-working-what-do-i-run-now" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">zcashd перестал работать?</a>
  <a href="#how-do-i-move-my-zcashd-wallet-to-zallet" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Как перенести кошелёк в Zallet?</a>
  <a href="#what-is-ironwood-and-do-i-need-to-do-anything" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Что такое Ironwood?</a>
  <a href="#which-full-node-should-i-run" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Какой полный узел выбрать?</a>
  <a href="#where-do-i-look-up-a-term-from-a-release-note" className="inline-flex px-3 py-1.5 rounded-full border border-border bg-card text-sm no-underline hover:bg-accent">Где найти термин?</a>
</div>

---

## Что такое Zcash?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

Zcash — это цифровая валюта с быстрыми конфиденциальными транзакциями и низкими комиссиями. Приватность — ключевая особенность Zcash. Эта система впервые применила доказательства с нулевым разглашением для шифрования всех транзакций.

Доступно несколько кошельков для мгновенных, мобильных, безопасных и приватных платежей: [кошельки](/using-zcash/wallets)

</div>

## Как получить Zcash?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

Вы можете купить ZEC на [кастодиальных биржах](/using-zcash/custodial-exchanges), [DEX](/using-zcash/dex) или [централизованных платформах для свопов](/using-zcash/centralized-swaps).

Также можно купить Zcash напрямую у другого пользователя или получить её с помощью майнинга.

</div>

## Чем Zcash отличается от других криптовалют?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

Zcash по своей сути обеспечивает более высокий уровень приватности, чем Bitcoin или Ethereum. У неё короткое время создания блоков (25 секунд с момента активации NU7 в ноябре 2026, ранее — 75 секунд), низкие комиссии и регулярные обновления.

Пользователи могут выбирать между **прозрачными** и **защищёнными** транзакциями. Подробнее см. [Защищённая экосистема](https://electriccoin.co/blog/shielded-ecosystem).

</div>

## Как управляется протокол Zcash?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

Управление протоколом осуществляется в рамках процесса **Zcash улучшения (ZIP)**. Любой желающий может отправить черновик ZIP. Сообщество обсуждает черновики, после чего редакторы ZIP принимают или отклоняют их:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Принятые решения вносятся в спецификацию и утверждаются ончейн при их внедрении сетью.

</div>

## Где моя транзакция?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

Сначала прочитайте [наше руководство по обозревателям блоков](/guides/blockchain-explorers). Затем проверьте [Zcash обозревателе блоков](https://mainnet.zcashexplorer.app).

У транзакции нет фиксированного срока действия в 25 минут и автоматического таймера возврата средств. Проверьте высоту истечения срока, записанную в вашем кошельке, и выясните, была ли исходная транзакция включена в блок. Если срок истёк до включения в блок, транзакция не была завершена ончейн; истечение срока не создаёт транзакцию возврата средств. Дождитесь синхронизации кошелька, прежде чем следовать его рекомендациям по повторной отправке. См. [руководство по устранению проблем с транзакциями](/using-zcash/transactions#troubleshooting-stuck-transactions) и [ZIP 203](https://zips.z.cash/zip-0203).

**Распространённые причины, по которым транзакция может не отображаться:**

- Потеря соединения
- Слишком низкая комиссия за транзакцию
- Перегрузка сети
- Слишком много прозрачных входов (слишком большой размер)

**Советы, которые помогут успешно отправить транзакцию:**

- Используйте стабильное соединение
- Заплатите стандартную комиссию (или более высокую, если важен приоритет)
- Подождите и повторите попытку позже
- Используйте меньше входов, чтобы уменьшить размер транзакции

</div>

## Действительно ли Zcash обеспечивает приватность?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

**Да.** Zcash шифрует данные об отправителе, сумме и получателе в защищённых транзакциях.

Zcash **не**:

- Шифрует транзакции с несколькими подписями (интеграция FROST ожидается)
- Защищает от установления связей с прозрачными транзакциями
- Скрывает IP-адреса

Дополнительная информация: [Защищённая экосистема](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</div>

## zcashd перестал работать — что теперь запускать?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

zcashd выведен из эксплуатации. Версия 6.20.0 автоматически остановилась на блоке 3417100 18 июля 2026, и она никогда не поддерживала Ironwood (NU6.3), поэтому обновиться до более поздней версии нельзя.

Вместо него запустите стек Z3. Три программы распределяют между собой задачи, которые раньше выполнял zcashd:

- **[Zebra](/zcash-tech/zebra-full-node)** проверяет цепочку
- **[Zaino](/zcash-tech/zaino)** индексирует её и предоставляет данные кошелькам
- **[Zallet](/zcash-tech/zallet)** хранит ваши средства

[Zakura](/zcash-tech/zakura-node) — это альтернативный полный узел. Он также запускает zcashd поверх себя, что может быть полезно, если другое программное обеспечение всё ещё ожидает старый интерфейс.

Начните с [руководства по миграции](/guides/migration-guide-zcashd-to-zebrad-zallet).

</div>

## Как перенести кошелёк zcashd в Zallet?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

Zallet переносит существующий `wallet.dat`, поэтому ваши средства и адреса сохраняются.

Сначала создайте резервную копию `wallet.dat`, затем следуйте [руководству по миграции](/guides/migration-guide-zcashd-to-zebrad-zallet). Не удаляйте резервную копию, пока не проверите баланс в Zallet.

В [Zallet кратком справочнике](/using-zcash/zallet-quick-reference-guide) описаны повседневные команды, которые понадобятся после переноса.

</div>

## Что такое Ironwood и нужно ли что-то делать?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

Ironwood — это обновление сети NU6.3, работающее в основной сети с блока 3,428,143 от 28 июля 2026. Оно добавляет защищённый пул на основе исправленной схемы и закрывает старый пул [Orchard](/using-zcash/shielded-pools), чтобы любой желающий мог проверить, что ни одно ZEC не было подделано.

**Если у вас есть защищённые средства, возможно, их потребуется переместить.** Средства покидают Orchard только через [турникет](/zcash-tech/the-turnstile), а кошельки выполняют перемещение в разное время и разными способами. Прежде чем перемещать средства вручную, обратитесь к разработчику своего кошелька.

Прочитайте [Ironwood](/zcash-tech/ironwood), чтобы узнать, что изменилось и почему.

</div>

## Какой полный узел запустить?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

**[Zebra](/zcash-tech/zebra-full-node)** — прямая замена zcashd; именно этот узел предполагает использовать руководство по миграции. Выбирайте его, если у вас нет особых причин поступить иначе.

**[Zakura](/zcash-tech/zakura-node)** — альтернативная реализация, рассчитанная на масштабирование, с более быстрой синхронизацией и встроенным удалением старых блоков. Выбирайте её, если вам нужны эти возможности или если вы используете программное обеспечение, которое всё ещё взаимодействует с zcashd.

Оба узла проверяют одну и ту же цепочку, поэтому это выбор для удобства работы, а не вопрос консенсуса.

</div>

## Где найти термин из примечания к выпуску?

<div className="rounded-2xl border border-border bg-card p-5 my-4">

См. [Zcash библиотеку](/glossary-and-faqs/zcash-library). В ней описаны программное обеспечение для узлов и кошельков, защищённые пулы и номера ZIP, которые встречаются чаще всего.

</div>

## Несколько распространённых заблуждений

<div className="rounded-2xl border border-border bg-card p-5 my-4 overflow-x-auto">

<table className="w-full border-collapse">
  <thead>
    <tr className="border-b border-border bg-amber-100 dark:bg-zinc-800">
      <th className="py-4 px-5 text-left font-bold text-amber-800 dark:text-white">Заблуждение</th>
      <th className="py-4 px-5 text-left font-bold text-amber-800 dark:text-white">Правильный ответ</th>
    </tr>
  </thead>
  <tbody>
    <tr className="border-b border-border hover:bg-amber-50 dark:hover:bg-zinc-700">
      <td className="py-4 px-5 font-medium text-foreground">Zcash — централизованная монета?</td>
      <td className="py-4 px-5 text-foreground">Нет. Соглашение о товарном знаке не позволяет Zcash Foundation или ECC действовать вопреки консенсусу сообщества. Децентрализованность управления подтверждена (см. [Messari отчёт](https://messari.io/report/decentralizing-zcash)). Опросы сообщества, ZecHub и Zcash Foundation A/V Club позволяют широко участвовать в обсуждениях.</td>
    </tr>
    <tr className="border-b border-border hover:bg-amber-50 dark:hover:bg-zinc-700">
      <td className="py-4 px-5 font-medium text-foreground">Есть ли у Zcash лазейка?</td>
      <td className="py-4 px-5 text-foreground">Нет. Ни Zcash, ни любое созданное нами криптографическое программное обеспечение не содержит и никогда не будет содержать лазеек.</td>
    </tr>
    <tr className="border-b border-border hover:bg-amber-50 dark:hover:bg-zinc-700">
      <td className="py-4 px-5 font-medium text-foreground">Корпорация контролирует Zcash?</td>
      <td className="py-4 px-5 text-foreground">Нет. Мы сотрудничаем с компаниями в области исследований, но Zcash по-прежнему привержена децентрализации. Несколько независимых организаций совместно работают над развитием самостоятельного хранения средств и права на приватность.</td>
    </tr>
    <tr className="hover:bg-amber-50 dark:hover:bg-zinc-700">
      <td className="py-4 px-5 font-medium text-foreground">У Zcash ниже уровень приватности, чем у других приватных монет</td>
      <td className="py-4 px-5 text-foreground">Нет. Приватность в стиле Monero/Grin основана на приманках (которые можно распознать). Zcash шифрует все данные защищённых транзакций, поэтому транзакции в пуле неотличимы друг от друга. См. [Недостаточно приватно?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/).</td>
    </tr>
  </tbody>
</table>

</div>

---

**Последнее обновление:** октябрь 2026
**Хотите внести вклад?** [Отредактируйте эту страницу на GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
