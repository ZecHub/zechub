<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Node_RPC_and_Indexing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редагувати сторінку"/>
</a>

# Практичний посібник: Zcash RPC вузла та індексація Блокчейну

Ця сторінка — практичний посібник із взаємодії із запущеним Zcash повним вузлом через JSON-RPC і підключення індексатора, до якого можуть звертатися легкі гаманці та оглядачі. Це **не** ще один посібник зі встановлення.

Інструкції з розгортання стека після `zcashd` (Zebra + Zallet, за бажанням Zaino, порти, томи, двоетапне завантаження) наведено на сторінці [Z3 Stack](/zcash-tech/z3-stack) та в [репозиторії Z3](https://github.com/ZcashFoundation/z3). Відомості про вузол консенсусу див. у розділах [Повні вузли](/zcash-tech/full-nodes) та [Zebra Повний вузол](/zcash-tech/zebra-full-node).

`zcashd` завершив життєвий цикл 18 липня 2026 року. Нові завдання оператора мають бути орієнтовані на Zebra (або [Zakura](/zcash-tech/zakura-node)) разом із гаманцем/індексатором, а не на `zcashd`.

---

## Стисло

* **JSON-RPC** — це спосіб, у який оператори й гаманці запитують у вузла дані про верхівку ланцюга, вузли-учасники та (у разі процесу гаманця) баланси. У Z3 Zebra надає RPC вузла; Zallet надає RPC гаманця.
* **Regtest** — найкраще середовище для ознайомлення з викликами. rpc-router Z3 на `http://127.0.0.1:8181` приймає `zebra` / `zebra` і перенаправляє методи вузла до Zebra, а методи гаманця — до Zallet.
* **Mainnet і testnet** використовують автентифікацію за cookie на Zebra. Не копіюйте ім’я користувача й пароль regtest на публічний вузол.
* **Індексація** — окреме завдання від перевірки. Zebra виконує перевірку. [Zaino](/zcash-tech/zaino) (`--profile indexer` Z3) надає gRPC, сумісний із lightwalletd. [Ztreamer](https://github.com/zcashlabs/ztreamer) — індексатор на основі Zakura; він не постачається у складі Z3.
* JSON-RPC Zaino і необов’язковий gRPC-індексатор Zebra призначені для loopback або довіреної мережі. Не відкривайте до них неавтентифікований доступ у публічному інтернеті.

---

## Який процес відповідає на який виклик

| Потрібно | Звертайтеся до | Порт хоста Z3 mainnet | Примітки |
| --- | --- | --- | --- |
| Верхівка ланцюга, вузли-учасники, `getblockchaininfo` | JSON-RPC Zebra | 8232 | Автентифікація за cookie |
| Баланс гаманця, адреси, надсилання | RPC Zallet | 28232 | Окремий процес; бета-версія ПЗ |
| Компактні блоки для легких гаманців | gRPC Zaino | 8137 | Лише з `--profile indexer`; незашифрований h2c |
| JSON-RPC-проксі для оглядача / криптокрана | JSON-RPC Zaino | 8237 | Лише для довіреної мережі |
| Практикуйте все перелічене без синхронізації | Z3 regtest rpc-router | 8181 | Ім’я користувача `zebra` / пароль `zebra` |

Таблиця портів і назви проєктів Compose: [Z3 Stack](/zcash-tech/z3-stack) та [`z3-contract.yaml`](https://github.com/ZcashFoundation/z3/blob/main/z3-contract.yaml).

---

## Спочатку попрактикуйтеся в regtest

У каталозі Z3 після виконання `./scripts/regtest-init.sh` і `docker compose --env-file .env.regtest up -d`:

```bash
# Node method (Zebra)
curl -s -X POST -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"getblockchaininfo","params":[],"id":1}' \
  http://127.0.0.1:8181

# Wallet method (Zallet)
curl -s -X POST -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"getwalletinfo","params":[],"id":2}' \
  http://127.0.0.1:8181
```

У результаті успішного `getblockchaininfo` будуть `"blocks"` і карта `"upgrades"`. Якщо curl зависає, маршрутизатор не запущений; якщо отримуєте `401`, ви звертаєтеся безпосередньо до Zebra, а не до маршрутизатора (прямий Zebra у regtest — це `29232`, і він усе одно очікує облікові дані маршрутизатора, якщо ви їх не змінили).

Повний робочий процес regtest, зокрема майнінг блоків активації: [Z3 `docs/regtest.md`](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md).

---

## JSON-RPC Mainnet / testnet (автентифікація за cookie)

У mainnet і testnet Zallet та необов’язковий сервіс Zaino читають **спільний том cookie**. Ця cookie генерується під час завантаження; її не потрібно резервувати.

**Не** публікуйте JSON-RPC Zebra у публічному інтернеті. Звертайтеся до нього з мережі Compose (`zebra:8232`) або з хоста, лише якщо прив’язали його до loopback.

Типові перевірки оператора після того, як Zebra стане `/ready`:

```bash
# Wait until Zebra is synced (Z3 helper)
./scripts/check-zebra-readiness.sh

# Then start Zallet
docker compose --env-file .env.mainnet up -d
```

`getblocktemplate` / `getmininginfo` — це RPC майнінгу. Пули, які досі очікували один процес `zcashd`, мають використовувати Zebra (або Zakura) для шаблонів, а також гаманець, який вони застосовують для coinbase. Див. [Zcash Пули майнінгу](/using-zcash/zcash-mining-pools) та [посібник із міграції](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Підключення індексатора

Перевірка й індексація — це різні завдання.

### Zaino (те, що постачається у складі Z3)

Zaino читає Zebra і надає API gRPC, сумісний із lightwalletd, а також проксі JSON-RPC. Zallet **не** потребує окремого контейнера Zaino; він вбудовує бібліотеки Zaino і взаємодіє з Zebra через JSON-RPC. Запустіть окремий Zaino, якщо потрібен доступ для зовнішніх легких гаманців, оглядачів або криптокранів:

```bash
docker compose --env-file .env.mainnet --profile indexer up -d
```

Перш ніж спрямовувати клієнтів на Zaino, дочекайтеся синхронізації Zebra. Масовий індексатор, який надолужує відставання з високою паралельністю отримання даних, може сповільнити перевіряльник Zebra; залишайте `fetch_concurrency` на низькому рівні — в межах кількох одиниць — доки індексатор не надолужить відставання.

gRPC у Regtest (незашифрований; порт `28137`):

```bash
# From the Z3 repo, after: scripts/vendor.sh zaino
# and: docker compose --env-file .env.regtest --profile indexer up -d zaino

grpcurl -plaintext \
  -import-path vendor/zaino/zaino-proto/proto \
  -proto service.proto \
  127.0.0.1:28137 \
  cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo

grpcurl -plaintext \
  -import-path vendor/zaino/zaino-proto/proto \
  -proto service.proto \
  -d '{}' \
  127.0.0.1:28137 \
  cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLatestBlock
```

gRPC Zaino — це незашифрований h2c у всіх мережах. Якщо підключатимуться клієнти поза хостом, завершуйте TLS на зворотному проксі. Докладніше: [Zaino](/zcash-tech/zaino) та [Z3 `docs/regtest.md`](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md).

### Інші індексатори (не Z3)

* **lightwalletd** — старіший сервер компактних блоків. Його досі використовують; наступником для цієї ролі є Zaino.
* **Ztreamer** — індексатор на основі Zakura та реалізація `CompactTxStreamer`. Це не сервіс Z3. Див. [Ztreamer репозиторій](https://github.com/zcashlabs/ztreamer).
* **Zinder** — індексатор Zcash Foundation (альфа-версія). Він читає дані з архівного вузла Zebra або вузла Zakura і надає власний API gRPC `WalletQuery` та адаптер `CompactTxStreamer`, сумісний із lightwalletd. У короткому посібнику його запускають поруч із вузлом Z3, але це не сервіс Z3. Див. [Zinder](/zcash-tech/zinder).
* **Zebra `rpc.indexer_listen_addr`** — необов’язковий слухач gRPC *усередині* Zebra. Z3 не потребує його та не публікує на хості.

---

## Поширені помилки

**Виклики методів гаманця на Zebra.** `getwalletinfo` і RPC надсилання належать до Zallet (або іншого гаманця), а не до вузла консенсусу.

**Запуск Zallet до того, як Zebra стане `/ready`.** Zallet постійно перезапускатиметься. У mainnet/testnet використовуйте `scripts/check-zebra-readiness.sh`.

**Копіювання `zebra`/`zebra` з regtest у mainnet.** Автентифікація за cookie не випадково є стандартом для mainnet/testnet.

**Сприйняття Zaino як повного вузла.** Zebra (або Zakura) виконує перевірку. Zaino здійснює індексацію.

**Публічне відкриття JSON-RPC Zaino або gRPC-індексатора Zebra.** Ці кінцеві точки призначені для loopback або довіреної приватної мережі.

**Припущення, що кожен легкий гаманець уже підтримує Zaino.** Перевірте поточний реліз гаманця та протокол, який він фактично реалізує.

---

## Пов’язані сторінки

* [Z3 Stack](/zcash-tech/z3-stack) — встановлення, порти, томи, двоетапне завантаження
* [Zaino](/zcash-tech/zaino) — роль індексатора та примітки для оператора
* [Повні вузли](/zcash-tech/full-nodes)
* [Zebra Повний вузол](/zcash-tech/zebra-full-node)
* [Вузли Lightwallet](/zcash-tech/lightwallet-nodes)
* [Zcash Stack](/guides/zcash-stack) — Zebra + lightwalletd (або Zaino) на Kubernetes або Compose Docker
* [Посібник із міграції: з zcashd на Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
* [Zingolib і посібник Zaino](/guides/zingolib-and-zaino-tutorial)

## Ресурси

* [репозиторій Z3](https://github.com/ZcashFoundation/z3)
* [Практичний посібник Z3 для regtest (curl / grpcurl)](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md)
* [FAQ Z3](https://github.com/ZcashFoundation/z3/blob/main/docs/faq.md)
* [Zebra](https://zebra.zfnd.org/)
* [Zaino](https://github.com/zingolabs/zaino)
* [Zallet Книга](https://zcash.github.io/zallet/)
* [Ztreamer](https://github.com/zcashlabs/ztreamer)

**Останнє оновлення:** вересень 2026 г.
