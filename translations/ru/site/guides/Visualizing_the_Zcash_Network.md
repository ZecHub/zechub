<a href="https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_the_Zcash_Network.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


#  Визуализация сети Zcash

В этом руководстве описано, как запустить краулер Ziggurat 3.0 для Zcash и связанные с ним программы Crunchy и P2P-Viz на Ubuntu 22.04 для сбора и визуализации данных о сети Zcash.  
В видео ниже показан тот же процесс.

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
## Что нужно установить: 

Rust -> [https://rustup.rs/](https://rustup.rs/)

## Дополнительно:
jq -> [https://jqlang.github.io/jq/download/](https://jqlang.github.io/jq/download/)
(для отображения данных JSON в терминале)

curl -> [https://everything.curl.dev/install/linux.html](https://everything.curl.dev/install/linux.html)
(для отправки запросов к RPC краулера)

npm (через nvm) -> [https://medium.com/@iam_vinojan/how-to-install-node-js-and-npm-using-node-version-manager-nvm-143165b16ce1](https://medium.com/@iam_vinojan/how-to-install-node-js-and-npm-using-node-version-manager-nvm-143165b16ce1)
(для отображения P2P-Viz в браузере)

----------------


----------------
Репозиторий Ziggurat 3.0 | [https://github.com/runziggurat](https://github.com/runziggurat)

Репозиторий краулера | [https://github.com/runziggurat/zcash.git](https://github.com/runziggurat/zcash.git)

Репозиторий Crunchy | [https://github.com/runziggurat/crunchy.git](https://github.com/runziggurat/crunchy.git)

Репозиторий P2P-Viz | [https://github.com/runziggurat/p2p-viz.git](https://github.com/runziggurat/p2p-viz.git)

----------------

Сначала установите стандартные обновления.

>  Выполните следующие команды:
```bash
sudo apt update
sudo apt upgrade
```

----------------

## Краулер сети Zcash

Краулер Zcash находится в каталоге 'zcash', поэтому перед клонированием его репозитория (runziggurat/zcash) имеет смысл создать отдельный каталог.


>  В каталоге /Home выполните следующие команды:
```bash
mkdir runziggurat
cd runziggurat
git clone https://github.com/runziggurat/zcash.git
cd zcash
```

Откройте в браузере 
[https://github.com/runziggurat/zcash/blob/main/src/tools/crawler/README.md](https://github.com/runziggurat/zcash/blob/main/src/tools/crawler/README.md)

Или откройте файл README по пути 
'/runziggurat/zcash/src/tools/crawler/README.md'

На этой странице описано, как пользоваться краулером. 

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

`--seed-addrs` \ `--dns-seed` — единственный обязательный аргумент. Для запуска нужно указать в нём хотя бы один адрес.



----------------

Команда запуска 'cargo run --release --features crawler --bin crawler -- --help' выведет показанную справку.


>  Выполните команду
```bash
cargo run --release --features crawler --bin crawler -- --help
```


Это скомпилирует программу и позволит убедиться, что всё работает.

Для запуска краулера добавьте к команде флаг '--seed-addrs' и укажите хотя бы один действительный IP-адрес узла Zcash. Чтобы получить точные результаты, дайте краулеру поработать достаточно долго. Примеры IP-адресов узлов можно найти на  [https://mainnet.zcashexplorer.app/nodes](https://mainnet.zcashexplorer.app/nodes).

Чтобы получать данные от краулера во время его работы, добавьте к команде запуска флаг '--rpc-addr'. Для самого запуска этот флаг необязателен, но без него для вывода любых данных придётся остановить краулер (ctrl+c или SIGKILL).


>  Выполните команду
```bash
cargo run --release --features crawler --bin crawler -- --seed-addrs 157.245.172.190:8233 194.135.81.61:8233 35.233.224.178:8233 --rpc-addr 127.0.0.1:54321
```

Краулер начнёт обмениваться данными с сетью (по умолчанию раз в 20 сек.) и собирать сведения о ней. 
Чтобы просмотреть собранные данные, отправьте запрос к узлу с помощью curl (для отображения данных понадобится jq). 
В этом примере для RPC краулера задан адрес '127.0.0.1:54321'


>  В другом окне терминала выполните команду
```bash
curl --data-binary '{"jsonrpc": "2.0", "id":0, "method": "getmetrics", "params": [] }' -H 'content-type: application/json' http://127.0.0.1:54321/ | jq .result.protocol_versions
```

Команда выведет собранные к этому моменту данные '.protocol_version' из поля '.result'. Поле '.result' очень большое, поэтому удобнее запрашивать отдельные его части. Среди других полезных полей — '.num_known_nodes', '.num_good_nodes', '.user_agents' и т. д. См. раздел с метриками [здесь](https://github.com/runziggurat/zcash/tree/main/src/tools/crawler#metrics)

----------------


----------------
Для запуска Crunchy и P2P-Viz нужно перенаправить содержимое '.result' в файл .json. 


>  Выполните команду
```bash
curl --data-binary '{"jsonrpc": "2.0", "id":0, "method": "getmetrics", "params": [] }' -H 'content-type: application/json' http://127.0.0.1:54321/ > latest.json
```

В текущем каталоге будет создан файл 'latest.json'. Этот файл будет использоваться в Crunchy. 

Если больше данных не требуется, краулер можно остановить сочетанием клавиш 'ctrl+c'. Краулер выведет в терминал отчёт с полезными сведениями.


----------------

## Crunchy

Crunchy нужен для агрегирования данных из выходного файла JSON для использования в P2P-Viz.


Чтобы собрать Crunchy, перейдите в каталог '/runziggurat' 

>  Чтобы клонировать репозиторий Crunchy, выполните следующие команды
```bash
git clone https://github.com/runziggurat/crunchy.git
cd crunchy
```
Скопируйте файл 'latest.json' в каталог 'crunchy/testdata/'.

>  Выполните следующие команды 
```bash
cargo run --release -- -i testdata/latest.json -o testdata/state.json -g testdata/geoip-cache.json -f Zcash
```

В каталоге 'crunchy/testdata/' будет создан файл 'state.json' с отфильтрованными данными об узлах Zcash для использования в P2P-Viz.

----------------

## P2P-Viz

Для сборки P2P-Viz требуется npm. 


>  Чтобы установить npm через nvm, выполните следующие команды:
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.35.3/install.sh | bash
```

Закройте и снова откройте терминал.


>  Выполните команду:
```bash
nvm install --lts
```

Перейдите в каталог '/runziggurat'


>  Чтобы клонировать репозиторий P2P-Viz и запустить программу, выполните следующие команды
```bash
git clone https://github.com/runziggurat/p2p-viz.git
cd p2p-viz
npm i
npm run build
npm run start http
```

----------------

Откройте в браузере [http://localhost:3000](http://localhost:3000). 

Выберите «Геолокация», затем нажмите «Выбрать файл состояния».

В открывшемся окне выбора файлов выберите файл 'state.json'. 

Данные из файла отобразятся на карте мира в обозревателе узлов. Подробнее о возможностях и настройках см. в файле README [здесь](https://github.com/runziggurat/p2p-viz#build-and-run-the-app).


----------------
СОВЕТЫ! 

Чтобы ограничить время работы краулера, используйте команду 'timeout'. По истечении заданного времени она отправит сигнал завершения. Для получения подробной информации выполните 'timeout --help'.
Следующая команда запустит краулер и автоматически остановит его через 50 мин.

>  Выполните команду
```bash
timeout --signal=2 50m cargo run --release --features crawler --bin crawler -- --seed-addrs 157.245.172.190:8233 194.135.81.61:8233 35.233.224.178:8233 --rpc-addr 127.0.0.1:54321
```

----------------
СОВЕТЫ! 

При запросе данных файл 'latest.json' можно записать сразу в каталог '/testdata', чтобы не копировать его вручную.

----------------
СОВЕТЫ! 

Из выходных данных можно взять IP-адреса и передать их краулеру при следующем запуске в качестве начальных адресов (--seed-addrs). Это сократит время полного обхода сети!
