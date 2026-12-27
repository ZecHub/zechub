<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Изменить страницу"/>
</a>

# Zallet

Zallet — кошелёк на базе полного узла для Zcash, написанный на Rust. Он заменяет кошелёк, встроенный ранее в `zcashd`. После того как `zcashd` прекратил поддержку 18 июля 2026 года на высоте блока 3417100, задачи консенсуса и кошелька были разделены: **Zebra** или **Zakura** проверяют цепочку, а **Zallet** хранит ключи, сканирует note и предоставляет JSON-RPC кошелька.

Zallet сейчас находится в **бета-версии**. Он ещё не прошёл полноценную проверку. Из-за несовместимых изменений может потребоваться удалить кошелёк и создать его заново. Не используйте его для хранения крупных сумм ZEC в рабочей среде, не ознакомившись с предупреждениями о безопасности в [The Zallet Book](https://zcash.github.io/zallet/).

---

## Кратко

- Zallet — это **кошелёк с RPC на базе полного узла**, а не мобильный кошелёк с лёгким клиентом и не узел консенсуса.
- Он заменяет часть кошелька в `zcashd`. Часть узла — это [Zebra](/zcash-tech/zebra-full-node) или [Zakura](/zcash-tech/zakura-node).
- Написан на **Rust**, распространяется по двойной лицензии MIT / Apache-2.0, разработка ведётся в [zcash/zallet](https://github.com/zcash/zallet).
- Последний опубликованный выпуск: **v0.1.0-beta.4** (2 ноября 2026 года). Он следует за [NU7](NU7.md) и требует `zebrad` версии **7.0.0 или новее**.
- Читает данные цепочки через одну подсистему — zebra: `ReadStateService` обращается к каталогу состояния `zebrad` на том же хосте, а также к JSON-RPC Zebra. Подсистема Zaino удалена в v0.1.0-beta.4.
- Предоставляет **подмножество JSON-RPC, совместимое с zcashd**. Некоторые методы изменены, некоторые намеренно исключены.
- Ключевой материал всегда зашифрован с помощью **age**. История транзакций, адреса и ключи просмотра хранятся в открытом виде в `wallet.db`.
- В одном подписанном архиве поставляются два исполняемых файла: `zallet` (запускатель) и `zallet-zebra`. Для синхронизации кошелька поддерживается **только Linux**: в macOS и Windows пока не работает подсистема цепочки.
- `zallet backup` (появилась в beta.4) создаёт согласованный снимок работающего или остановленного кошелька.
- Официальная документация: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Зачем нужна Zallet

`zcashd` объединял узел консенсуса на основе Bitcoin Core и кошелёк в одном процессе. Теперь эта архитектура упразднена.

| Роль | Прежний стек | Текущий стек |
|------|------|------|
| Консенсус / P2P | `zcashd` | Zebra (`zebrad`) или Zakura |
| Кошелёк / ключи / балансы | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Индексатор для лёгкого клиента | `lightwalletd` | Zaino или `lightwalletd` |

Отделение кошелька от узла означает, что:

- Программное обеспечение узла можно заменить (Zebra или Zakura), не перемещая ключи.
- Сканирование кошелька и право расходования средств находятся в отдельном процессе, который можно независимо ограничить.
- Семантика RPC может развиваться в сторону ZIP 32, Unified Addresses и PCZT, вместо того чтобы оставаться привязанной к особенностям `zcashd`.

Zallet предназначена для операторов, которые раньше использовали `zcashd` как горячий кошелёк, сервер биржи, кран или кошелёк для выплат за майнинг.

---

## Статус

Zallet находится в **бета-версии**.

На практике это означает следующее:

- Несовместимые изменения могут появиться в любой бета-версии. Возможно, придётся удалить каталог данных и начать заново.
- Перенесены ещё не все RPC кошелька `zcashd`.
- Семантика некоторых перенесённых методов отличается от `zcashd`. Интеграторам следует ознакомиться со страницей [изменённой семантики](https://zcash.github.io/zallet/zcashd/json_rpc.html).
- Крейты находятся в разработке и ещё не прошли полноценную проверку.
- Zallet **не является** библиотекой Rust. Если использовать её как библиотеку, никаких гарантий нет.

Отзывы можно оставить в [GitHub issues](https://github.com/zcash/zallet/issues/new) или в канале `#wallet-dev` на сервере [Zcash R&D Discord](https://discord.gg/xpzPR53xtU).

После появления предполагаемого набора RPC планируется перейти к стабильной версии. Тогда от вызывающих программ потребуется перейти на методы Zallet, в том числе с учётом документированных семантических отличий.

---

## Архитектура

Zallet разделена на рабочие пространства Cargo, чтобы каждая подсистема цепочки могла использовать собственный граф зависимостей. Начиная с v0.1.0-beta.4 поставляется только подсистема zebra.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Оба исполняемых файла открывают одну и ту же `wallet.db`. До v0.1.0-beta.3 также существовала подсистема `zallet-zaino`. Если в `zallet.toml` указано `backend = "zaino"`, замените это значение на `backend = "zebra"`. Перенос базы данных кошелька не требуется; старую папку `zaino` в каталоге данных можно удалить.

Подсистема zebra напрямую читает базу данных состояния `zebrad`, поэтому ей нужен `zebrad`, собранный с функцией `indexer`, и его каталог состояния **на том же хосте**. Конфигурация, где Zallet в одном контейнере подключается через сеть к `zebrad` в другом, не поддерживается до появления подсистемы, работающей только по сети ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Типичное развёртывание:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet — это **кошелёк на базе полного узла**: он требует локальный проверяющий узел. Это не лёгкий клиент. Информацию о лёгких кошельках и серверах компактных блоков см. в разделах [Zaino](/zcash-tech/zaino) и [Lightwallet Nodes](/zcash-tech/lightwallet-nodes).

Стек Compose Zcash Foundation’s [Z3](https://github.com/ZcashFoundation/z3) запускает Zebra и Zallet вместе; при необходимости можно отдельно запустить Zaino для внешних лёгких клиентов. Закреплённые версии образов предшествуют NU7 и Zallet beta.4: перед использованием прочитайте [Z3 Stack](Z3_Stack.md).

---

## Учётные записи, адреса и ключи

Zallet построена на учётных записях ZIP 32, а не на единственной неявной учётной записи `zcashd`.

- Кошелёк может хранить **несколько мнемонических фраз BIP 39**. Каждая фраза — независимый корень расходования средств, определяемый **отпечатком seed** (`zip32seedfp1…`).
- **Учётные записи** выводятся из seed с индексом учётной записи ZIP 32. В одном экземпляре Zallet у них также есть локальный **UUID**. Переносимый идентификатор учётной записи — `(seedfp, account index)`.
- Адреса — это **Unified Addresses ZIP 316**, создаваемые с помощью `z_getaddressforaccount`. У одной учётной записи может быть много диверсифицированных адресов; защищённые получатели не связываются друг с другом ончейн.
- Импортированные ключи расходования (`z_importkey`) и адреса только для просмотра (`z_importaddress`) становятся учётными записями с UUID, не связанными ни с одной мнемонической фразой.
- Ключи просмотра можно экспортировать и импортировать (`z_exportviewingkey`, `z_importviewingkey`), в том числе унифицированные полные ключи просмотра и ключи просмотра входящих транзакций.

`getnewaddress` не реализована. Используйте `z_getnewaccount` и `z_getaddressforaccount`.

Если включён параметр `keystore.require_backup` (перенесённый вариант `zcashd` `walletrequirebackup`), Zallet откажется выводить новые права на расходование средств из мнемонической фразы, резервная копия которой не была подтверждена.

---

## Шифрование и резервные копии

Ключевой материал **всегда** зашифрован. Незашифрованного режима и RPC `encryptwallet` нет — метод `zcashd` никогда не поддерживался полностью.

- При настройке создаётся идентификатор age. Путь по умолчанию: `{datadir}/encryption-identity.txt`.
- Мнемонические фразы и импортированные ключи расходования хранятся в `wallet.db` как шифротексты age.
- Остальная часть базы данных **не** зашифрована. Историю, адреса и ключи просмотра может прочитать любой, кто получит файл.
- Идентификатор можно защитить паролем (`generate-encryption-identity -p`). Разблокировка выполняется RPC `walletpassphrase`, блокировка — `walletlock`.
- При потере файла идентификатора или пароля ключи расходования восстановить нельзя. Сохраняйте резервную копию идентификатора и всех мнемонических фраз, а также отдельно — любые копии `wallet.db`, которые вы храните, в зашифрованном виде.

Копирование `wallet.db` вручную во время работы Zallet — ненадёжный способ резервного копирования: SQLite может повредить файл. Начиная с v0.1.0-beta.4 используйте команду [`backup`](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md):

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Она создаёт согласованный с транзакциями снимок работающего или остановленного кошелька и проверяет его целостность. Если указать каталог, файл получит имя `zallet-wallet-backup-<UTC time>.db`; существующие файлы не перезаписываются. Если постоянные записи кошелька (например, во время начальной синхронизации) снова и снова прерывают копирование, через десять минут команда завершится с ошибкой: повторите попытку позже или сначала остановите кошелёк. В резервную копию **не** входит файл идентификатора age. Сохраните его отдельно от копий базы данных: тот, у кого есть оба файла, сможет расшифровать ключи.

---

## JSON-RPC

Zallet реализует подмножество RPC кошелька `zcashd` через HTTP с базовой аутентификацией. Привязывайте сервис к loopback. Для удалённого доступа используйте зашифрованный туннель. `rpc.allow_insecure_remote_bind` существует, но небезопасен.

Основные отличия от `zcashd`:

- Поля баланса в `getwalletinfo` пусты. Используйте `z_getbalances`, `z_getbalanceforaccount`, `z_gettotalbalance`.
- Комиссии рассчитываются по стандарту **ZIP 317**. `settxfee` отсутствует.
- Создание расходуемых транзакций переходит на **PCZT** (Partially Created Zcash Transactions, ZIP 374). RPC PCZT появились в бета-серии.
- Глобальная **блокировка синхронизации** запрещает RPC баланса и расходования средств, пока кошелёк догоняет цепочку или восстанавливается после реорганизации (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Намеренно исключены методы `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` и `encryptwallet`. Замены перечислены в [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html).

---

## Требования и известные проблемы

Согласно странице книги [Zebra о Zallet](https://zebra.zfnd.org/user/zallet.html):

- **Используйте совместимые версии.** Zallet 0.1.0-beta.4 следует за NU7, а для её подсистемы `zebra` требуется zebrad версии 7.0.0 или новее ([примечания к выпуску](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)). Предыдущие бета-версии (0.1.0-beta.3) читают формат базы данных 28, который записывает Zebra 6.x, но не могут читать состояние формата 29, записываемое Zebra 7.0.0.
- **На одной машине.** Zallet напрямую читает каталог кэша zebrad, поэтому он должен работать на той же машине, что и zebrad. Удалённая подсистема пока только предложена ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **Сборка индексатора.** zebrad нужно собрать с функцией `indexer`. В выпусках и опубликованных образах Docker её нет. Без неё Zallet запускается, но читает пустой индекс транзакций расходования средств.
- **Ограничьте доступ к индексатору.** Сервис gRPC индексатора не использует аутентификацию. Привязывайте его к loopback (в книге указаны 127.0.0.1:8230 для него и 127.0.0.1:8232 для JSON-RPC).
- **Подсистемы цепочки.** Начиная с 0.1.0-beta.4 у Zebra осталась только одна подсистема цепочки — Zallet. Подсистема Zaino удалена.

---

## Начало работы

Официальные способы установки (пакеты Debian, Docker, исполняемые файлы выпусков) описаны в [руководстве по установке](https://zcash.github.io/zallet/guide/installation/index.html). Архивы выпусков называются `zallet-v<version>-linux-<amd64|arm64>.tar.gz` и содержат `zallet` и `zallet-zebra`. Образы Docker публикуются как `zodlinc/zallet`.

Минимальная последовательность для создания нового кошелька:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

Укажите локальную конечную точку JSON-RPC `zebrad` для `[indexer]` с помощью `validator_address`. Этот параметр обязателен и по умолчанию не указывает на localhost. Подсистеме zebra также нужен `[indexer.read_state_service]` и `zebrad` версии 7.0.0 или новее, собранный с функцией `indexer`; его каталог состояния должен находиться на том же хосте, чтобы Zallet мог напрямую читать состояние цепочки. `indexer.db_path` настраивал только удалённую подсистему Zaino: теперь этот параметр игнорируется с предупреждением.

Воспроизводимые образы можно собрать с помощью [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, хранилище образов containerd, GNU Make).

---

## Переход с zcashd

Не удаляйте старый каталог данных `zcashd`, пока не проверите балансы и восстановление из резервной копии.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` доступна только в сборках с функцией `zcashd-import`. Для чтения `wallet.dat` нужен `db_dump` из **Berkeley DB 6.2**, которую использовал `zcashd`.

Пошаговые инструкции для операторов: [Migration Guide: zcashd to Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Как Zallet соотносится с другими программами

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Назначение | Кошелёк с RPC на базе полного узла | Сервер кошелька, ориентированный на защищённые транзакции | Пользовательские кошельки | Узел консенсуса | Индексатор / замена lightwalletd |
| Что заменяет | Кошелёк `zcashd` | Не является прямой заменой `zcashd` | Мобильные и настольные приложения | Узел `zcashd` | `lightwalletd` |
| Нужен локальный узел | Да | Да (по умолчанию Zebra) | Нет (лёгкий клиент) | Это и есть узел | Да |
| Совместимость с RPC zcashd | Разрабатывается как путь для обеспечения совместимости | Только небольшое выбранное подмножество | Не применимо | Частичная / режим совместимости Zakura | Другой API |
| Модель хранения ключей | Оператор хранит ключи в `wallet.db` | Сервер с восстановлением через seed | Ключи на устройстве пользователя | Кошелька нет | Ключей нет |

Zallet и **zecd** могут работать перед Zebra. Выберите Zallet, если вам нужен интерфейс кошелька `z_*` и путь миграции с `wallet.dat`. Выберите zecd, если вам нужен сервер, ориентированный на защищённые транзакции и принципиально не являющийся клоном `zcashd`.

---

## Связанные страницы

- [Full Nodes](/zcash-tech/full-nodes) — Zebra, Zakura и снятый с поддержки узел `zcashd`
- [Zebra Full Node](/zcash-tech/zebra-full-node) — узел, данные которого читает подсистема Zallet по умолчанию
- [Zakura Node](/zcash-tech/zakura-node) — альтернативный проверяющий узел
- [Zaino](/zcash-tech/zaino) — индексатор и сервер лёгкого клиента (с beta.4 больше не используется как подсистема Zallet)
- [Z3 Stack](Z3_Stack.md) — стек Compose для Zebra и Zallet
- [zecd](/zcash-tech/zecd) — другая архитектура сервера кошелька на librustzcash
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — как защищённые кошельки сканируют цепочку
- [Viewing Keys](/zcash-tech/viewing-keys)

## Ресурсы

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet на GitHub](https://github.com/zcash/zallet)
- [Выпуски](https://github.com/zcash/zallet/releases) · [список изменений v0.1.0-beta.4](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [Изменённая семантика JSON-RPC](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub руководство по миграции](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry руководство для Pi (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (стек Compose для Zebra и Zallet)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
