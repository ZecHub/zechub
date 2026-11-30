<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Локальна розробка в Regtest за допомогою Spoke Zakura (THS)

Отже, Spoke Zakura (`ths`) — це одноразове середовище Zcash **Regtest**, у якому працюють Zakura, lightwalletd і панель керування з підтримкою гаманця. Це найшвидший спосіб тестувати гаманці, застосунки та поведінку протоколу (зокрема NU7) на власному комп’ютері.

**v0.5.0** (25 листопада 2026 року) робить середовище виконання Native типовим і додає гнучке керування майнінгом, налаштовувану висоту активації NU7, нові інструменти CLI та інтеграцію тестів Node.js.

> **Попередження**: лише Regtest. Тестові монети не мають вартості, а ключі для розробки є публічними. Ніколи не надсилайте реальні кошти на адресу, згенеровану цим середовищем.

---

## Швидкий початок

У macOS 12+ або Linux із glibc 2.35+ (Intel або ARM):

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

Запуск може тривати кілька хвилин. Коли `ths` повідомить, що екземпляр готовий, відкриється панель керування. Під час роботи не закривайте термінал.

На рахунку 1 спочатку є 5 Ironwood ZEC. Щоб поповнювати інші рахунки й надсилати платежі, скористайтеся панеллю керування або CLI.

---

## Керування майнінгом

У версії v0.5.0 з’явилося кілька способів керувати створенням блоків:

| Режим | Команда | Застосування |
|------|---------|----------|
| Вручну | Типово або `--no-auto-mine` | Точне керування часом створення блоків |
| Через фіксований інтервал | `ths start --block-time <SECONDS>` | Імітація стабільного часу створення блоків |
| За появою в мемпулі | `ths start --mine-on-mempool` | Майнінг одразу після появи транзакції |
| Вимкнути автоматичний майнінг | `--no-auto-mine` | Повне ручне керування |

Приклад для інтервалу між блоками в 10 секунд:

```bash
ths start --block-time 10
```

---

## Налаштовувана активація NU7

Можна вибрати висоту блоку, на якій активується NU7:

```bash
ths start --nu7-height 100
```

Вибрану висоту показано на сторінці Network панелі керування. Це зручно для тестування поведінки гаманців і протоколу до та після активації NU7 у приватному ланцюзі.

---

## Запити RPC

Надсилайте запити безпосередньо до вузла Zakura:

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json` (або `--env`) виводить адреси локального API, RPC Zakura та lightwalletd для запущеного екземпляра.

---

## Інші корисні команди CLI

- `ths completions` — згенерувати автодоповнення команд оболонки
- `ths wallet send --to-address <ADDRESS>` — надіслати кошти на зовнішню адресу
- `ths wallet quote` — отримати цінову пропозицію для платежу
- `ths reorg --depth 3` / `ths rollback --depth 3` — протестувати реорганізацію ланцюга

---

## Тестування Node.js

Пакет `@zcashlabs/thsjs` (доступний із вихідного коду) дає змогу запускати й зупиняти ізольовані мережі THS із тестів Node.js. Це зручно для автоматизованих інтеграційних тестів, яким потрібен чистий ланцюг Regtest.

Вказівки з використання дивіться в репозиторії: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura).

---

## Альтернатива Docker

У v0.5.0 типовим є середовище виконання Native. Щоб натомість скористатися Docker:

```bash
ths start --docker
```

---

## Пов’язані матеріали

- [Zakura вузол](/zcash-tech/zakura-node)
- [Spoke Zakura на Akash](/guides/thus-spoke-zakura-akash) (розгортання у хмарі)
- [Zcash RPC вузла та індексація](/guides/zcash-node-rpc-and-indexing)
- Офіційна книга й документація: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- Вебсайт: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
