<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Thus Spoke Zakura (THS) — локальная разработка в Regtest

Таким образом, Spoke Zakura (`ths`) — это одноразовая среда Zcash **Regtest**, в которой работают Zakura, lightwalletd и панель статистики с поддержкой кошелька. Это самый быстрый способ тестировать кошельки, приложения и поведение протокола (включая NU7) на своём компьютере.

**v0.5.0** (25 ноября 2026) делает среду выполнения на основе native стандартной и добавляет гибкие настройки майнинга, настраиваемую высоту активации NU7, новые инструменты CLI и интеграцию тестов Node.js.

> **Предупреждение**: только Regtest. Тестовые монеты не имеют ценности, а ключи для разработки общедоступны. Никогда не отправляйте реальные средства на адрес, созданный этой средой.

---

## Быстрый старт

На macOS 12+ или Linux с glibc 2.35+ (Intel или ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Запуск может занять несколько минут. Когда `ths` сообщит, что экземпляр готов, откроется панель статистики. Не закрывайте терминал, пока пользуетесь средой.

Учётная запись 1 начинает с 5 Ironwood ZEC. Используйте панель статистики или CLI, чтобы пополнить другие учётные записи и отправить платежи.

---

## Настройки майнинга

В v0.5.0 добавлено несколько способов управлять созданием блоков:

| Режим | Команда | Сценарий использования |
|------|---------|----------|
| Вручную | По умолчанию или `--no-auto-mine` | Точный контроль над временем создания блоков |
| Фиксированный интервал | `ths start --block-time <SECONDS>` | Имитация стабильного времени между блоками |
| Запуск по мемпулу | `ths start --mine-on-mempool` | Майнинг сразу после появления транзакции |
| Отключить автоматический майнинг | `--no-auto-mine` | Полный ручной контроль |

Пример для интервала между блоками в 10 секунд:

```bash
ths start --block-time 10
```

---

## Настраиваемая активация NU7

Можно выбрать высоту блока, на которой активируется NU7:

```bash
ths start --nu7-height 100
```

Выбранная высота отображается на странице сети в панели статистики. Это удобно для проверки поведения кошелька и протокола до и после активации NU7 в частной цепочке.

---

## Запросы RPC

Отправляйте запросы напрямую к узлу Zakura:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (или `--env`) выводит адреса локального API, RPC Zakura и lightwalletd для работающего экземпляра.

---

## Другие полезные команды CLI

- `ths completions` — создать автодополнение для командной оболочки
- `ths wallet send --to-address <ADDRESS>` — отправить средства на внешний адрес
- `ths wallet quote` — получить расчёт платежа
- `ths reorg --depth 3` / `ths rollback --depth 3` — проверить реорганизации цепочки

---

## Тестирование Node.js

Пакет `@zcashlabs/thsjs` (доступен из исходного кода) позволяет запускать и останавливать изолированные сети THS из тестов Node.js. Это удобно для автоматизированных интеграционных тестов, которым нужна чистая цепочка Regtest.

Подробности использования см. в репозитории: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Альтернатива Docker

В v0.5.0 по умолчанию используется среда выполнения на основе native. Чтобы вместо неё использовать Docker:

```bash
ths start --docker
```

---

## Связанные материалы

- [Zakura Node](/zcash-tech/zakura-node)
- [Thus Spoke Zakura на Akash](/guides/thus-spoke-zakura-akash) (развёртывание в облаке)
- [Zcash RPC узла и индексирование](/guides/zcash-node-rpc-and-indexing)
- Официальная книга и документация: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Веб-сайт: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
