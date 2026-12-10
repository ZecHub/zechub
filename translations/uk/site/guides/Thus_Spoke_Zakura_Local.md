<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Редагувати сторінку"/>
</a>

# Thus Spoke Zakura (THS) — локальна розробка в Regtest

Thus Spoke Zakura (`ths`) — це одноразове середовище Zcash **Regtest**, у якому працюють Zakura, lightwalletd і панель, підключена до гаманця. Це найшвидший спосіб тестувати гаманці, застосунки та поведінку протоколу (зокрема NU7) на власному комп’ютері.

**v0.5.0** (25 листопада 2026 року) робить нативне середовище виконання типовим і додає гнучкі налаштування майнінгу, конфігуровану висоту активації NU7, нові інструменти CLI та інтеграцію тестів Node.js.

> **Попередження**: Лише Regtest. Тестові монети не мають цінності, а ключі для розробки є публічними. Ніколи не надсилайте реальні кошти на адресу, згенеровану цим середовищем.

---

## Швидкий старт

У macOS 12+ або Linux із glibc 2.35+ (Intel або ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Запуск може тривати кілька хвилин. Коли `ths` повідомить, що екземпляр готовий, відкриється панель. Під час роботи з ним не закривайте термінал.

На рахунку 1 спочатку є 5 Ironwood ZEC. Використовуйте панель або CLI, щоб поповнювати інші рахунки й надсилати платежі.

---

## Керування майнінгом

У v0.5.0 додано кілька способів керування створенням блоків:

| Режим | Команда | Варіант використання |
|------|---------|----------|
| Ручний | Типово або `--no-auto-mine` | Точний контроль над тим, коли створюються блоки |
| Фіксований інтервал | `ths start --block-time <SECONDS>` | Імітація стабільного часу створення блоків |
| Запуск за mempool | `ths start --mine-on-mempool` | Майнінг щойно з’явиться транзакція |
| Вимкнення автоматичного майнінгу | `--no-auto-mine` | Повний ручний контроль |

Приклад інтервалу створення блоків у 10 секунд:

```bash
ths start --block-time 10
```

---

## Налаштування висоти активації NU7

Можна вибрати висоту блока, на якій активується NU7:

```bash
ths start --nu7-height 100
```

Вибрана висота відображається на сторінці Network панелі. Це зручно для тестування поведінки гаманців і протоколу як до, так і після активації NU7 у приватному ланцюзі.

---

## Запити RPC

Надсилайте запити безпосередньо до вузла Zakura:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (або `--env`) виводить адреси локального API, RPC Zakura і lightwalletd для запущеного екземпляра.

---

## Інші корисні команди CLI

- `ths completions` — згенерувати доповнення командного рядка
- `ths wallet send --to-address <ADDRESS>` — надіслати на зовнішню адресу
- `ths wallet quote` — отримати розрахунок платежу
- `ths reorg --depth 3` / `ths rollback --depth 3` — протестувати реорганізацію ланцюга

---

## Тестування Node.js

Пакет `@zcashlabs/thsjs` (доступний із вихідного коду) дає змогу запускати й зупиняти ізольовані мережі THS із тестів Node.js. Це зручно для автоматизованих інтеграційних тестів, яким потрібен чистий ланцюг Regtest.

Докладніше про використання — у репозиторії: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Альтернатива Docker

У v0.5.0 типовим є нативне середовище виконання. Щоб натомість використовувати Docker:

```bash
ths start --docker
```

---

## Пов’язані матеріали

- [Zakura Node](/zcash-tech/zakura-node)
- [Thus Spoke Zakura на Akash](/guides/thus-spoke-zakura-akash) (розгортання в хмарі)
- [Zcash RPC вузла та індексація](/guides/zcash-node-rpc-and-indexing)
- Офіційна книга й документація: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Вебсайт: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
