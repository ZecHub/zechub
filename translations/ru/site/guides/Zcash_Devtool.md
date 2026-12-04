# Инструмент разработчика Zcash

[Что такое zcash-devtool?](https://github.com/zcash/zcash-devtool?tab=readme-ov-file) 

Инструмент разработчика Zcash — это платформа для экспериментов с Zcash. Её создали разработчики для разработчиков, чтобы тестировать и разрабатывать новые возможности Zcash. Она не предназначена для использования в рабочей среде. API командной строки этого инструмента может меняться и будет меняться в любое время без предупреждения. НЕ ДОВЕРЯЙТЕ значительные средства встроенному кошельку zcash-devtool.

### Видеоурок по инструменту разработчика Zcash:
Крис Наттикомб (@nuttycom) представил этот инструмент на ZconVI.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/5gvQF5oFT8E"
    title="zcash-devtool: the Zcash development multitool with Kris Nuttycombe - ZconVI"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


---

Чтобы начать работу с этими инструментами, воспользуйтесь [пошаговым руководством](https://github.com/zcash/zcash-devtool/blob/main/doc/walkthrough.md). В нём подробно описано, как настроить и использовать инструменты zcash-devtool. Руководство поможет вам приступить к работе и добавить в инструмент собственные возможности.

## Быстрый старт

Приведённые ниже команды проверены на zcash-devtool `main` (коммит `5a26ee8`, август 2026 года). Инструмент меняется без предупреждения, поэтому, если какая-либо команда работает иначе, вызовите для неё `--help`.

### Установка

Готовых исполняемых файлов нет. Установите [Rust](https://rustup.rs), затем соберите инструмент из исходного кода:

```bash
git clone https://github.com/zcash/zcash-devtool.git
cd zcash-devtool
cargo run --release -- --help
```

В примерах ниже запускается собранный исполняемый файл `target/release/zcash-devtool`. `cargo run --release -- ...` работает так же.

### Создание кошелька в тестовой сети

Начните с тестовой сети. Монеты тестовой сети (TAZ) не имеют ценности.

```bash
zcash-devtool wallet -w ./my-wallet init --name demo -i ./my-wallet-identity.txt -n test
zcash-devtool wallet -w ./my-wallet sync
zcash-devtool wallet -w ./my-wallet balance
```

- `-w` — каталог кошелька. Его указывают после `wallet` и перед подкомандой.
- `-i` — файл с ключом [age](https://age-encryption.org). Ключ используется для шифрования сид-фразы кошелька. Если файла нет, он будет создан. Сохраните его: `send`, `shield` и другие команды расходования средств используют его для расшифровки сида.
- `-n` задаёт сеть: `test` или `main`.
- `-s` задаёт сервер лёгкого кошелька. Значение по умолчанию `zecrocks` позволяет подключиться к серверу zec.rocks для выбранной сети.
- Чтобы восстановить существующий кошелёк, используйте `restore-mnemonic` вместо `init`. Команда запросит сид-фразу.

`balance` выводит данные по каждому пулу отдельно, включая Ironwood:

```
    Balance:   0.00000000 TAZ
     Sapling Spendable:   0.00000000 TAZ
     Orchard Spendable:   0.00000000 TAZ
    Ironwood Spendable:   0.00000000 TAZ
  Unshielded Spendable:   0.00000000 TAZ
```

Выполните `zcash-devtool wallet -w ./my-wallet list-addresses`, чтобы увидеть унифицированный адрес кошелька, и отправьте на него средства тестовой сети из [крана](https://zechub.wiki/using-zcash/faucets).

Для работы в основной сети передайте `-n main` команде `init`. Используйте только те суммы, которые можете позволить себе потерять.

### Отправка и защита средств

Суммы указываются в затоши (1 ZEC = 100,000,000 затоши).

```bash
zcash-devtool wallet -w ./my-wallet send -i ./my-wallet-identity.txt \
  --address <recipient address> --value 100000 --memo "hello"
zcash-devtool wallet -w ./my-wallet shield -i ./my-wallet-identity.txt
```

`propose` показывает, какую транзакцию создала бы команда `send`, не отправляя её. `list-tx` и `list-unspent` показывают историю кошелька и его записи note (защищённые записи о суммах).

Любая команда, которая обращается к серверу, также принимает `--connection tor` для подключения через встроенный клиент Tor.

### Просмотр адресов, ключей и транзакций

`inspect` декодирует данные Zcash без подключения к сети: адреса, ключи и необработанные транзакции. Добавьте `--lookup`, чтобы получить дополнительные сведения из цепочки, например найти транзакцию по её идентификатору.

```
$ zcash-devtool inspect utest1h55y5z...
Zcash address
 - Network: testnet
 - Kind: Unified Address
 - Receivers:
   - Orchard (...)
   - Sapling (...)
   - Transparent P2PKH (...)
```

Записи note в Ironwood отправляются тому же получателю Orchard в составе унифицированного адреса, поэтому с выходом NU6.3 адреса не изменились.

### Поэтапное создание транзакций с помощью PCZT

PCZT (частично созданная транзакция Zcash) позволяет разделить подготовку транзакции на отдельные этапы: создание, формирование доказательства, подписание и отправку. Каждый этап можно выполнять на отдельном устройстве, например подписывать транзакцию на аппаратном устройстве Keystone. Каждая команда `pczt` считывает PCZT из файла или стандартного ввода и записывает результат в файл (`--output`) или в стандартный вывод, поэтому команды можно соединять в конвейер:

```bash
zcash-devtool pczt -w ./my-wallet create --address <recipient address> --value 100000 \
  | zcash-devtool pczt -w ./my-wallet prove -i ./my-wallet-identity.txt \
  | zcash-devtool pczt -w ./my-wallet sign -i ./my-wallet-identity.txt \
  | zcash-devtool pczt -w ./my-wallet send
```

`zcash-devtool pczt --help` перечисляет остальные этапы, в том числе `inspect`, `redact`, `combine`, `extract` и `shield`.

### Перевод средств из Orchard в Ironwood

Начиная с NU6.3 средства из Orchard можно переводить только на собственные адреса кошелька. Команды `migration` переводят их в Ironwood:

```bash
zcash-devtool migration -w ./my-wallet plan
zcash-devtool migration -w ./my-wallet commit -i ./my-wallet-identity.txt
zcash-devtool migration -w ./my-wallet status
zcash-devtool migration -w ./my-wallet advance
```

- `plan` показывает, как будут разделены записи note и по какому графику пройдут переводы, без внесения изменений.
- `commit` создаёт и заранее подписывает первые подготовительные транзакции. Добавьте `--external`, чтобы оставить их неподписанными для внешнего устройства подписи, например Keystone.
- `status` показывает ход переноса и следующий шаг.
- `advance` формирует доказательство для следующей транзакции, у которой уже готов якорь.

Команды переноса ещё разрабатываются. `advance` останавливается на первой транзакции, готовой к передаче в сеть, поскольку эта функция в инструменте ещё не реализована. Для повседневных переводов используйте кошелёк с поддержкой Ironwood. См. [Защищённые пулы](https://zechub.wiki/using-zcash/shielded-pools).


**Предупреждения о безопасности:**
НЕ ИСПОЛЬЗУЙТЕ ЭТОТ ИНСТРУМЕНТ В РАБОЧЕЙ СРЕДЕ!!!
Приложение разрабатывалось без учёта требований безопасности. Однако в нём предусмотрены такие функции, как шифрование сид-фраз, которые позволяют проводить небольшие эксперименты на свой страх и риск.

### Для опытных пользователей (урок librustzcash )


[смотреть видео здесь](https://free2z.cash/uploadz/public/ZcashTutorial/librustzcash-a-rust-crates.mp4)
