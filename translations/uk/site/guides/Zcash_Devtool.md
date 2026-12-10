# Інструмент розробника Zcash

[Що таке zcash-devtool?](https://github.com/zcash/zcash-devtool?tab=readme-ov-file) 

Інструмент розробника Zcash — це платформа для експериментів із Zcash. Його створили розробники для розробників, щоб тестувати й розробляти нові функції Zcash; його не слід вважати готовим до використання у виробничому середовищі. API командного рядка, який надає цей інструмент, може змінитися будь-коли й без попередження. НЕ ЗБЕРІГАЙТЕ значні кошти вбудованому гаманцю zcash-devtool.

### Відеоурок про інструмент розробника Zcash:
Кріс Наттікомб (@nuttycom) представив цей інструмент під час ZconVI.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/5gvQF5oFT8E"
    title="zcash-devtool: багатофункціональний інструмент для розробки Zcash з Крісом Наттікомбом — ZconVI"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


---

Покрокову інструкцію з початку роботи з цими інструментами дивіться в [цьому посібнику](https://github.com/zcash/zcash-devtool/blob/main/doc/walkthrough.md). У ньому описано повний процес налаштування та використання інструментарію zcash devtool. Він має допомогти розпочати роботу й додати власні функції до інструмента.

## Швидкий старт

Наведені нижче команди перевірено для zcash-devtool `main` (коміт `5a26ee8`, серпень 2026 року). Інструмент змінюється без попередження, тож додавайте `--help` до будь-якої команди, якщо щось у цьому документі більше не відповідає дійсності.

### Встановлення

Попередньо зібраних бінарних файлів немає. Встановіть [Rust](https://rustup.rs), а потім зберіть програму з вихідного коду:

```bash
git clone https://github.com/zcash/zcash-devtool.git
cd zcash-devtool
cargo run --release -- --help
```

У прикладах нижче використовується зібраний бінарний файл `target/release/zcash-devtool`. `cargo run --release -- ...` працює так само.

### Створення гаманця для тестової мережі

Почніть із тестової мережі. Монети тестової мережі (TAZ) не мають вартості.

```bash
zcash-devtool wallet -w ./my-wallet init --name demo -i ./my-wallet-identity.txt -n test
zcash-devtool wallet -w ./my-wallet sync
zcash-devtool wallet -w ./my-wallet balance
```

- `-w` — це каталог гаманця. Він указується після `wallet` і перед підкомандою.
- `-i` — це файл ідентифікації [age](https://age-encryption.org). Мнемонічну фразу гаманця зашифровано для нього, а сам файл створюється, якщо його ще немає. Збережіть його: для розшифрування seed-фрази він потрібен командам `send`, `shield` та іншим командам витрачання коштів.
- `-n` — це мережа: `test` або `main`.
- `-s` вибирає сервер легкого гаманця. Значення за замовчуванням, `zecrocks`, підключається до сервера zec.rocks для вибраної мережі.
- Щоб відновити наявний гаманець, використайте `restore-mnemonic` замість `init`. З'явиться запит на введення фрази.

`balance` показує кожен пул окремо, зокрема Ironwood:

```
    Balance:   0.00000000 TAZ
     Sapling Spendable:   0.00000000 TAZ
     Orchard Spendable:   0.00000000 TAZ
    Ironwood Spendable:   0.00000000 TAZ
  Unshielded Spendable:   0.00000000 TAZ
```

Виконайте `zcash-devtool wallet -w ./my-wallet list-addresses`, щоб переглянути уніфіковану адресу гаманця, а тоді отримайте на неї кошти тестової мережі з [криптокрана](https://zechub.wiki/using-zcash/faucets).

Для основної мережі передайте `-n main` команді `init`. Використовуйте лише ті суми, втрату яких можете дозволити собі.

### Надсилання коштів і захист

Суми вказуються в zatoshi (1 ZEC = 100 000 000 zatoshi).

```bash
zcash-devtool wallet -w ./my-wallet send -i ./my-wallet-identity.txt \
  --address <recipient address> --value 100000 --memo "hello"
zcash-devtool wallet -w ./my-wallet shield -i ./my-wallet-identity.txt
```

`propose` показує транзакцію, яку створив би `send`, але не надсилає її. `list-tx` і `list-unspent` показують історію та примітки гаманця.

Будь-яка команда, що взаємодіє із сервером, також приймає `--connection tor`, який спрямовує з'єднання через вбудований клієнт Tor.

### Перегляд адрес, ключів і транзакцій

`inspect` офлайн декодує дані Zcash: адреси, ключі та необроблені транзакції. Додайте `--lookup`, щоб отримати більше інформації з ланцюга, наприклад транзакцію за її ідентифікатором.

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

Примітки Ironwood надсилаються тому самому отримувачу Orchard в уніфікованій адресі, тож адреси не змінилися з появою NU6.3.

### Поетапне створення транзакцій за допомогою PCZT

PCZT (частково створена транзакція Zcash) розділяє створення транзакції на окремі етапи: створення, доведення, підписання та надсилання. Кожен етап можна виконувати на різних машинах, наприклад за допомогою апаратного засобу для підписання, такого як Keystone. Кожна команда `pczt` зчитує PCZT із файла або stdin і записує його у файл (`--output`) або stdout, тож етапи можна об'єднати в конвеєр:

```bash
zcash-devtool pczt -w ./my-wallet create --address <recipient address> --value 100000 \
  | zcash-devtool pczt -w ./my-wallet prove -i ./my-wallet-identity.txt \
  | zcash-devtool pczt -w ./my-wallet sign -i ./my-wallet-identity.txt \
  | zcash-devtool pczt -w ./my-wallet send
```

`zcash-devtool pczt --help` перелічує інші етапи, зокрема `inspect`, `redact`, `combine`, `extract` і `shield`.

### Переміщення коштів із Orchard до Ironwood

Починаючи з NU6.3, кошти Orchard можна переміщувати лише на власні адреси гаманця. Команди `migration` переміщують їх до Ironwood:

```bash
zcash-devtool migration -w ./my-wallet plan
zcash-devtool migration -w ./my-wallet commit -i ./my-wallet-identity.txt
zcash-devtool migration -w ./my-wallet status
zcash-devtool migration -w ./my-wallet advance
```

- `plan` попередньо показує розподіл note та графік переказу, не вносячи змін.
- `commit` створює та попередньо підписує перші транзакції підготовки. Додайте `--external`, щоб залишити їх непідписаними для зовнішнього засобу підписання, такого як Keystone.
- `status` показує перебіг міграції та наступний крок.
- `advance` створює доказ для наступної транзакції, якір якої готовий.

Команди міграції ще розробляються. `advance` зупиняється на першій транзакції, готовій до трансляції, оскільки трансляцію в інструменті ще не реалізовано. Для повсякденного використання переміщуйте кошти за допомогою гаманця, що підтримує Ironwood. Дивіться [Захищені пули](https://zechub.wiki/using-zcash/shielded-pools).


**Попередження щодо безпеки:**
НЕ ВИКОРИСТОВУЙТЕ ЦЕ У ВИРОБНИЧОМУ СЕРЕДОВИЩІ!!!
Застосунок не розроблявся з урахуванням безпеки. Однак у ньому передбачені такі можливості, як шифрування мнемонічних seed-фраз, завдяки чому він може підійти для невеликих експериментів на ваш власний ризик.

### Розширений рівень (librustzcash посібник )


[переглянути відео тут](https://free2z.cash/uploadz/public/ZcashTutorial/librustzcash-a-rust-crates.mp4)
