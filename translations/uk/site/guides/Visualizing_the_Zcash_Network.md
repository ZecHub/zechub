<a href="https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_the_Zcash_Network.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


#  Візуалізація мережі Zcash

Нижче наведено посібник із запуску Ziggurat 3.0 Crawler для Zcash, а також пов’язаних програм Crunchy і P2P-Viz на Ubuntu 22.04 для збору та візуалізації мережевої інформації Zcash.  
У наведеному нижче відео показано той самий процес.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Nq5cLiAHxPI"
    title="ziggurat 3.0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    
----------------
## Встановлення необхідних компонентів: 

Rust -> [https://rustup.rs/](https://rustup.rs/)

## Необов’язково:
jq -> [https://jqlang.github.io/jq/download/](https://jqlang.github.io/jq/download/)
(для відображення інформації json у терміналі)

curl -> [https://everything.curl.dev/install/linux.html](https://everything.curl.dev/install/linux.html)
(для запитів до RPC сканера)

npm (із nvm) -> [https://medium.com/@iam_vinojan/how-to-install-node-js-and-npm-using-node-version-manager-nvm-143165b16ce1](https://medium.com/@iam_vinojan/how-to-install-node-js-and-npm-using-node-version-manager-nvm-143165b16ce1)
(для відображення P2P-Viz у браузері)

----------------


----------------
Репозиторій Ziggurat 3.0 | [https://github.com/runziggurat](https://github.com/runziggurat)

Репозиторій сканера | [https://github.com/runziggurat/zcash.git](https://github.com/runziggurat/zcash.git)

Репозиторій Crunchy | [https://github.com/runziggurat/crunchy.git](https://github.com/runziggurat/crunchy.git)

Репозиторій P2P-Viz | [https://github.com/runziggurat/p2p-viz.git](https://github.com/runziggurat/p2p-viz.git)

----------------

Спочатку встановіть звичайні оновлення.

>  Виконайте такі команди:
```bash
sudo apt update
sudo apt upgrade
```

----------------

## Сканер мережі Zcash

Сканер Zcash міститься в папці з назвою 'zcash', тому перед клонуванням сканера (репозиторію runziggurat/zcash) варто створити нову директорію.


>  У каталозі /Home виконайте такі команди:
```bash
mkdir runziggurat
cd runziggurat
git clone https://github.com/runziggurat/zcash.git
cd zcash
```

Перейдіть у браузері за адресою 
[https://github.com/runziggurat/zcash/blob/main/src/tools/crawler/README.md](https://github.com/runziggurat/zcash/blob/main/src/tools/crawler/README.md)

Або відкрийте файл readme за адресою 
'/runziggurat/zcash/src/tools/crawler/README.md'

На цій сторінці міститься інформація про особливості використання. 

----------------


```bash
$ cargo run --release --features crawler --bin crawler -- --help

OPTIONS:
    -c, --crawl-interval <CRAWL_INTERVAL>
            The main crawling loop interval in seconds [default: 5]

    -h, --help
            Print help information

    -r, --rpc-addr <RPC_ADDR>
            If present, start an RPC server at the specified address

    -s, --seed-addrs <SEED_ADDRS>...
            A list of initial standalone IP addresses and/or DNS servers to connect to

    -n, --node-listening-port <NODE_LISTENING_PORT>
            Default port used for connecting to the nodes [default: 8233]

    -V, --version
            Print version information
```

`--seed-addrs` \ `--dns-seed` — єдиний обов’язковий аргумент; для запуску потрібно вказати щонайменше одну адресу.



----------------

Команда 'cargo run --release --features crawler --bin crawler -- --help' є безпосередньою командою запуску й виведе показане меню довідки.


>  Виконайте команду
```bash
cargo run --release --features crawler --bin crawler -- --help
```


Це скомпілює програму й допоможе переконатися, що все працює належним чином.

Щоб запустити сканер, до команди запуску потрібно додати прапорець '--seed-addrs' із принаймні однією дійсною IP-адресою вузла Zcash. Щоб отримати точний результат, сканеру потрібно дати попрацювати достатньо часу. Приклади IP-адрес вузлів можна знайти тут: [https://mainnet.zcashexplorer.app/nodes](https://mainnet.zcashexplorer.app/nodes).

Щоб отримувати інформацію від сканера під час його роботи, до команди запуску потрібно додати прапорець '--rpc-addr'. Це не потрібно, якщо ви лише запускаєте сам сканер, але без цього доведеться зупинити сканер (ctrl+c або SIGKILL), щоб узагалі переглянути будь-яку інформацію.


>  Виконайте команду
```bash
cargo run --release --features crawler --bin crawler -- --seed-addrs 157.245.172.190:8233 194.135.81.61:8233 35.233.224.178:8233 --rpc-addr 127.0.0.1:54321
```

Сканер почне взаємодіяти з мережею (за замовчуванням кожні 20 секунд) і збирати мережеві дані. 
Інформацію від сканера можна переглянути за допомогою curl, надіславши запит до вузла (для відображення цих даних потрібен jq). 
У цьому прикладі RPC-адресу сканера встановлено як '127.0.0.1:54321'


>  В іншому терміналі виконайте команду
```bash
curl --data-binary '{"jsonrpc": "2.0", "id":0, "method": "getmetrics", "params": [] }' -H 'content-type: application/json' http://127.0.0.1:54321/ | jq .result.protocol_versions
```

Буде показано поточні зібрані дані '.protocol_version', що містяться в полі '.result'. Поле '.result' дуже велике, тому зручніше запитувати лише його окремі частини. Інші корисні типи даних: '.num_known_nodes', '.num_good_nodes', '.user_agents' тощо. Див. розділ про метрики [тут](https://github.com/runziggurat/zcash/tree/main/src/tools/crawler#metrics)

----------------


----------------
Щоб запустити Crunchy і P2P-Viz, потрібно передати '.result' у файл .json. 


>  Виконайте команду
```bash
curl --data-binary '{"jsonrpc": "2.0", "id":0, "method": "getmetrics", "params": [] }' -H 'content-type: application/json' http://127.0.0.1:54321/ > latest.json
```

У поточному каталозі буде створено файл 'latest.json'. Цей файл 'latest.json' буде використовуватися з Crunchy. 

На цьому етапі сканер можна зупинити натисканням 'ctrl+c', якщо більше не потрібні дані. Сканер виведе в термінал звіт із корисною інформацією.


----------------

## Crunchy

Crunchy потрібен для агрегування вихідного json-файлу для використання з P2P-Viz.


Щоб зібрати Crunchy, перейдіть до каталогу '/runziggurat' 

>  Щоб клонувати репозиторій Crunchy, виконайте такі команди
```bash
git clone https://github.com/runziggurat/crunchy.git
cd crunchy
```
Скопіюйте файл 'latest.json' і вставте його в папку 'crunchy/testdata/'.

>  Виконайте такі команди 
```bash
cargo run --release -- -i testdata/latest.json -o testdata/state.json -g testdata/geoip-cache.json -f Zcash
```

У папці 'crunchy/testdata/' буде створено файл 'state.json' із фільтром за вузлом Zcash для використання з P2P-Viz.

----------------

## P2P-Viz

Щоб зібрати P2P-Viz, потрібно мати npm. 


>  Щоб встановити npm за допомогою nvm, виконайте такі команди:
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.35.3/install.sh | bash
```

Закрийте й перезапустіть термінал.


>  Виконайте команду:
```bash
nvm install --lts
```

перейдіть до каталогу '/runziggurat'


>  Щоб клонувати репозиторій P2P-Viz і запустити його, виконайте такі команди
```bash
git clone https://github.com/runziggurat/p2p-viz.git
cd p2p-viz
npm i
npm run build
npm run start http
```

----------------

Відкрийте в браузері [http://localhost:3000](http://localhost:3000). 

Виберіть 'Geolocation', а потім 'Choose state file'.

У спливному вікні провідника виберіть файл 'state.json'. 

На мапі світу оглядача вузлів з’являться дані з файлу. Додаткові відомості про параметри використання й налаштування див. у файлі readme [тут](https://github.com/runziggurat/p2p-viz#build-and-run-the-app).


----------------
ПОРАДИ! 

Можна налаштувати сканер на роботу протягом визначеного часу за допомогою команди 'timeout', яка виконає задану команду зупинки після завершення встановленого проміжку часу. Щоб дізнатися більше, виконайте 'timeout --help'.
Наведена нижче команда запустить сканер і автоматично зупинить його через 50 хвилин.

>  Виконайте команду
```bash
timeout --signal=2 50m cargo run --release --features crawler --bin crawler -- --seed-addrs 157.245.172.190:8233 194.135.81.61:8233 35.233.224.178:8233 --rpc-addr 127.0.0.1:54321
```

----------------
ПОРАДИ! 

Файл 'latest.json' можна отримати й записати в каталог '/testdata', щоб не копіювати та не вставляти його вручну.

----------------
ПОРАДИ! 

Інформацію про IP-адреси можна отримати з виводу, а потім використати для повторного заповнення початкового списку вузлів сканера (--seed-addrs) під час запуску. Це скоротить час, потрібний для повного сканування!
