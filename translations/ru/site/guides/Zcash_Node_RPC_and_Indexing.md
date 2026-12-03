<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Node_RPC_and_Indexing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редактировать страницу"/>
</a>

# Практическое руководство: Zcash RPC узла и индексация блокчейна

Эта страница — практическое руководство по работе с запущенным Zcash полным узлом через JSON-RPC и подключению индексатора, к которому могут обращаться лёгкие кошельки и обозреватели. Это **не** ещё одно руководство по установке.

О том, как запустить стек после `zcashd` (Zebra + Zallet, необязательный Zaino, порты, тома, запуск в два этапа), читайте на странице [Z3 Stack](/zcash-tech/z3-stack) и в [репозитории Z3](https://github.com/ZcashFoundation/z3). Общие сведения об узлах консенсуса см. в разделах [Полные узлы](/zcash-tech/full-nodes) и [Zebra полный узел](/zcash-tech/zebra-full-node).

`zcashd` достиг конца срока службы 18 июля 2026. Новые задачи операторов должны быть связаны с Zebra (или [Zakura](/zcash-tech/zakura-node)) и кошельком/индексатором, а не с `zcashd`.

---

## Кратко

* **JSON-RPC** — способ, с помощью которого операторы и кошельки запрашивают у узла данные о вершине цепочки, пирах и (в процессе кошелька) балансах. В Z3 Zebra обслуживает RPC узла, а Zallet — RPC кошелька.
* **Regtest** — подходящая среда для изучения вызовов. Маршрутизатор rpc-router Z3 на `http://127.0.0.1:8181` принимает `zebra` / `zebra` и перенаправляет методы узла в Zebra, а методы кошелька — в Zallet.
* **Mainnet и testnet** используют аутентификацию по cookie на Zebra. Не копируйте имя пользователя и пароль regtest на публичный узел.
* **Индексация** — отдельная задача, не связанная с валидацией. Zebra выполняет валидацию. [Zaino](/zcash-tech/zaino) (`--profile indexer` Z3) предоставляет совместимый с lightwalletd gRPC. [Ztreamer](https://github.com/zcashlabs/ztreamer) — индексатор на основе Zakura; он не входит в поставку Z3.
* Zaino JSON-RPC и необязательный индексаторный gRPC от Zebra предназначены для loopback-интерфейса или доверенной сети. Не открывайте к ним неаутентифицированный доступ из публичного интернета.

---

## Какой процесс отвечает на тот или иной вызов

| Что нужно | Куда обращаться | Порт узла Z3 в mainnet | Примечания |
| --- | --- | --- | --- |
| Вершина цепочки, пиры, `getblockchaininfo` | JSON-RPC Zebra | 8232 | Аутентификация по cookie |
| Баланс кошелька, адреса, отправка | RPC Zallet | 28232 | Отдельный процесс; бета-версия ПО |
| Компактные блоки для лёгких кошельков | gRPC Zaino | 8137 | Только с `--profile indexer`; незашифрованный h2c |
| JSON-RPC-прокси обозревателя / крана | JSON-RPC Zaino | 8237 | Только в доверенной сети |
| Практика всего перечисленного без синхронизации | rpc-router Z3 в regtest | 8181 | Имя пользователя `zebra` / пароль `zebra` |

Таблица портов и имена проектов Compose: [Z3 Stack](/zcash-tech/z3-stack) и [`z3-contract.yaml`](https://github.com/ZcashFoundation/z3/blob/main/z3-contract.yaml).

---

## Сначала попробуйте regtest

В каталоге Z3 после `./scripts/regtest-init.sh` и `docker compose --env-file .env.regtest up -d`:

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

В корректном результате `getblockchaininfo` содержатся `"blocks"` и карта `"upgrades"`. Если curl зависает, маршрутизатор не запущен; если вы получаете `401`, значит, обращаетесь напрямую к Zebra, а не к маршрутизатору (прямой Zebra в regtest — это `29232`, и для него по-прежнему нужны учётные данные маршрутизатора, если вы их не изменили).

Полный сценарий работы с regtest, включая майнинг блоков активации: [`docs/regtest.md`](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md).

---

## JSON-RPC в mainnet / testnet (аутентификация по cookie)

В mainnet и testnet Zallet и необязательный сервис Zaino используют **общий том cookie**. При запуске cookie создаётся заново; её не нужно резервировать.

**Не** публикуйте Zebra JSON-RPC в публичном интернете. Вызывайте его из сети Compose (`zebra:8232`) или с хоста, только если он привязан к loopback-интерфейсу.

Типичные проверки оператора после того, как Zebra запущен в режиме `/ready`:

```bash
# Wait until Zebra is synced (Z3 helper)
./scripts/check-zebra-readiness.sh

# Then start Zallet
docker compose --env-file .env.mainnet up -d
```

`getblocktemplate` / `getmininginfo` — это RPC для майнинга. Пулы, которым по-прежнему требовался единый процесс `zcashd`, теперь должны использовать Zebra (или Zakura) для получения шаблонов, а для coinbase — свой кошелёк. См. раздел [Zcash пулы для майнинга](/using-zcash/zcash-mining-pools) и [руководство по миграции](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Подключение индексатора

Валидация и индексация — разные задачи.

### Zaino (поставляется с Z3)

Zaino читает Zebra и предоставляет совместимый с lightwalletd API gRPC, а также прокси JSON-RPC. Zallet **не** нужен отдельный контейнер Zaino: он включает библиотеки Zaino и взаимодействует с Zebra через JSON-RPC. Запустите отдельный Zaino, если нужны внешние лёгкие кошельки, обозреватели или краны:

```bash
docker compose --env-file .env.mainnet --profile indexer up -d
```

Дождитесь синхронизации Zebra, прежде чем направлять клиентов к Zaino. Массовая индексация в режиме догоняющей синхронизации с высокой параллельностью запросов может замедлить верификатор Zebra; пока индексатор не догнал цепочку, поддерживайте `fetch_concurrency` на уровне нескольких единиц.

gRPC для regtest (незашифрованный; порт `28137`):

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

gRPC Zaino работает в режиме незашифрованного h2c во всех сетях. Если подключаться будут извне хоста, завершайте TLS на обратном прокси. Подробнее: [Zaino](/zcash-tech/zaino) и [Z3 `docs/regtest.md`](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md).

### Другие индексаторы (не Z3)

* **lightwalletd** — более старый сервер компактных блоков. Он всё ещё используется; для этой роли его сменяет Zaino.
* **Ztreamer** — индексатор на основе Zakura и реализация `CompactTxStreamer`. Это не сервис Z3. См. [Ztreamer репозиторий](https://github.com/zcashlabs/ztreamer).
* **Zinder** — индексатор Zcash Foundation (альфа-версия). Он читает данные из архивного узла Zebra или Zakura и предоставляет собственный API gRPC `WalletQuery`, а также адаптер `CompactTxStreamer`, совместимый с lightwalletd. В кратком руководстве по запуску он размещается рядом с узлом Z3, но не является сервисом Z3. См. [Zinder](/zcash-tech/zinder).
* **Zebra `rpc.indexer_listen_addr`** — необязательный прослушиватель gRPC *внутри* Zebra. Для Z3 он не нужен и не публикуется на хосте.

---

## Типичные ошибки

**Вызов методов кошелька на Zebra.** Методы `getwalletinfo` и вызовы RPC для отправки принадлежат Zallet (или другому кошельку), а не узлу консенсуса.

**Запуск Zallet до того, как Zebra находится в состоянии `/ready`.** Zallet будет постоянно перезапускаться. Для mainnet/testnet используйте `scripts/check-zebra-readiness.sh`.

**Копирование имени пользователя и пароля `zebra`/`zebra` из regtest в mainnet.** В mainnet/testnet аутентификация по cookie используется по веской причине.

**Ошибочное представление о том, что Zaino — это полный узел.** Валидацию выполняет Zebra (или Zakura). Индексацию выполняет Zaino.

**Публичный доступ к JSON-RPC Zaino или индексаторному gRPC Zebra.** Эти конечные точки предназначены для loopback-интерфейса или доверенной частной сети.

**Предположение, что все лёгкие кошельки уже поддерживают Zaino.** Сверяйте текущий релиз кошелька с фактически реализованным в нём протоколом.

---

## Связанные страницы

* [Z3 Stack](/zcash-tech/z3-stack) — установка, порты, тома, запуск в два этапа
* [Zaino](/zcash-tech/zaino) — роль индексатора и заметки для операторов
* [Полные узлы](/zcash-tech/full-nodes)
* [Zebra полный узел](/zcash-tech/zebra-full-node)
* [Узлы Lightwallet](/zcash-tech/lightwallet-nodes)
* [Zcash Stack](/guides/zcash-stack) — Zebra + lightwalletd (или Zaino) в Kubernetes или Compose Docker
* [Руководство по миграции: с zcashd на Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
* [Zingolib и руководство Zaino](/guides/zingolib-and-zaino-tutorial)

## Ресурсы

* [репозиторий Z3](https://github.com/ZcashFoundation/z3)
* [Практическое руководство по regtest в Z3 (curl / grpcurl)](https://github.com/ZcashFoundation/z3/blob/main/docs/regtest.md)
* [Часто задаваемые вопросы о Z3](https://github.com/ZcashFoundation/z3/blob/main/docs/faq.md)
* [Zebra](https://zebra.zfnd.org/)
* [Zaino](https://github.com/zingolabs/zaino)
* [Zallet книга](https://zcash.github.io/zallet/)
* [Ztreamer](https://github.com/zcashlabs/ztreamer)

**Последнее обновление:** сентябрь 2026
