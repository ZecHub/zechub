<a href="https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_the_Zcash_Network.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>


#  Nuna Cibiyar Sadarwar Zcash

Wannan jagora ne kan yadda ake gudanar da Ziggurat 3.0 Crawler na Zcash tare da shirye-shiryen da ke da alaƙa da shi, Crunchy da P2P-Viz, a kan Ubuntu 22.04 don tattarawa da nuna bayanan cibiyar sadarwar Zcash.  
Bidiyon da ke ƙasa yana bin wannan tsari.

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
## Shigar da Abubuwan da Ake Bukata: 

Rust -> [https://rustup.rs/](https://rustup.rs/)

## Na Zaɓi:
jq -> [https://jqlang.github.io/jq/download/](https://jqlang.github.io/jq/download/)
(don nuna bayanan json a cikin tashar umarni)

curl -> [https://everything.curl.dev/install/linux.html](https://everything.curl.dev/install/linux.html)
(don yin tambaya ga RPC na crawler)

npm (tare da nvm) -> [https://medium.com/@iam_vinojan/how-to-install-node-js-and-npm-using-node-version-manager-nvm-143165b16ce1](https://medium.com/@iam_vinojan/how-to-install-node-js-and-npm-using-node-version-manager-nvm-143165b16ce1)
(don nuna P2P-Viz a cikin burauza)

----------------


----------------
Ma'ajiyar Ziggurat 3.0 | [https://github.com/runziggurat](https://github.com/runziggurat)

Ma'ajiyar Crawler | [https://github.com/runziggurat/zcash.git](https://github.com/runziggurat/zcash.git)

Ma'ajiyar Crunchy | [https://github.com/runziggurat/crunchy.git](https://github.com/runziggurat/crunchy.git)

Ma'ajiyar P2P-Viz | [https://github.com/runziggurat/p2p-viz.git](https://github.com/runziggurat/p2p-viz.git)

----------------

Fara da aiwatar da sabuntawa na yau da kullum.

>  Gudanar da waɗannan umarni:
```bash
sudo apt update
sudo apt upgrade
```

----------------

## Crawler na Cibiyar Sadarwar Zcash

Crawler na Zcash yana cikin babban fayil mai suna 'zcash', saboda haka yana da kyau a ƙirƙiri sabon kundin adireshi kafin a kwafi crawler ɗin (ma'ajiyar runziggurat/zcash).


>  Daga kundin adireshin /Home, Gudanar da waɗannan umarni:
```bash
mkdir runziggurat
cd runziggurat
git clone https://github.com/runziggurat/zcash.git
cd zcash
```

Je zuwa wannan adireshi a burauza 
[https://github.com/runziggurat/zcash/blob/main/src/tools/crawler/README.md](https://github.com/runziggurat/zcash/blob/main/src/tools/crawler/README.md)

Ko buɗe fayil ɗin readme a 
'/runziggurat/zcash/src/tools/crawler/README.md'

Wannan shafi yana ƙunshe da bayanai kan takamaiman yadda ake amfani da shi. 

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

`--seed-addrs` \ `--dns-seed` shi ne hujja guda ɗaya da ake buƙata, kuma dole ne a ƙayyade aƙalla adireshin karɓar kuɗi ɗaya domin ya yi aiki.



----------------

Umarnin 'cargo run --release --features crawler --bin crawler -- --help' shi ne ainihin umarnin gudanarwa, kuma zai nuna menu na taimako da aka nuna.


>  Gudanar da umarnin
```bash
cargo run --release --features crawler --bin crawler -- --help
```


Wannan zai tattara shirin kuma ya tabbatar da cewa komai yana aiki yadda ya kamata.

Domin gudanar da Crawler, dole ne a ƙara tutar '--seed-addrs' zuwa umarnin farawa, tare da aƙalla adireshin IP mai inganci na node na Zcash. Ya kamata a bar crawler ɗin yana aiki na isasshen lokaci don samun ingantaccen sakamako. Ana iya samun wasu misalan adireshin IP na node a kan  [https://mainnet.zcashexplorer.app/nodes](https://mainnet.zcashexplorer.app/nodes).

Domin samun bayanai daga Crawler yayin da yake aiki, dole ne a ƙara tutar '--rpc-addr' zuwa umarnin farawa. Ba a buƙatar wannan domin gudanar da crawler shi kaɗai, amma idan ba a ƙara ta ba, za a buƙaci a dakatar da crawler (ctrl+c ko SIGKILL) kafin a nuna wani bayani.


>  Gudanar da umarnin
```bash
cargo run --release --features crawler --bin crawler -- --seed-addrs 157.245.172.190:8233 194.135.81.61:8233 35.233.224.178:8233 --rpc-addr 127.0.0.1:54321
```

Crawler zai fara sadarwa da cibiyar sadarwa (ta tsohuwa, kowane daƙiƙa 20) tare da tattara bayanan cibiyar sadarwa. 
Ana iya nuna bayanan daga Crawler ta amfani da curl don yin tambaya ga node (wannan yana buƙatar jq don nuna bayanan). 
An saita adireshin RPC na Crawler a wannan misali zuwa '127.0.0.1:54321'


>  A wani Tashar Umarni, Gudanar da umarnin
```bash
curl --data-binary '{"jsonrpc": "2.0", "id":0, "method": "getmetrics", "params": [] }' -H 'content-type: application/json' http://127.0.0.1:54321/ | jq .result.protocol_versions
```

Wannan zai nuna bayanan '.protocol_version' da aka tattara a halin yanzu, waɗanda ke cikin filin '.result'. Filin '.result' yana da girma sosai, saboda haka yana da amfani a kira takamaiman sassansa maimakon haka. Sauran nau'ikan bayanai masu amfani sun haɗa da '.num_known_nodes', '.num_good_nodes', '.user_agents' da sauransu. Duba sashen ma'aunai [A nan](https://github.com/runziggurat/zcash/tree/main/src/tools/crawler#metrics)

----------------


----------------
Domin gudanar da Crunchy da P2P-Viz, dole ne a tura '.result' zuwa fayil .json. 


>  Gudanar da umarnin
```bash
curl --data-binary '{"jsonrpc": "2.0", "id":0, "method": "getmetrics", "params": [] }' -H 'content-type: application/json' http://127.0.0.1:54321/ > latest.json
```

Wannan zai ƙirƙiri fayil 'latest.json' a kundin adireshi na yanzu. Za a yi amfani da wannan fayil 'latest.json' tare da Crunchy. 

A wannan mataki, ana iya dakatar da Crawler da 'ctrl+c' idan ba a buƙatar ƙarin bayanai. Crawler zai fitar da rahoton muhimman bayanai zuwa tashar umarni.


----------------

## Crunchy

Ana buƙatar Crunchy don tattara bayanan fayil ɗin json da aka fitar, domin amfani da su tare da P2P-Viz.


Domin gina Crunchy, je zuwa babban fayil ɗin '/runziggurat' ɗinku 

>  Domin kwafi zuwa ma'ajiyar Crunchy, Gudanar da waɗannan umarni
```bash
git clone https://github.com/runziggurat/crunchy.git
cd crunchy
```
Kwafi sannan ku liƙa fayil ɗin 'latest.json' a cikin babban fayil 'crunchy/testdata/'.

>  Gudanar da waɗannan umarni 
```bash
cargo run --release -- -i testdata/latest.json -o testdata/state.json -g testdata/geoip-cache.json -f Zcash
```

Wannan zai ƙirƙiri fayil 'state.json' mai tace node na Zcash a cikin babban fayil 'crunchy/testdata/', wanda za a yi amfani da shi tare da P2P-Viz.

----------------

## P2P-Viz

Domin gina P2P-Viz, ana buƙatar npm. 


>  Domin shigar da npm tare da nvm, ku gudanar da waɗannan umarni:
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.35.3/install.sh | bash
```

Rufe tashar umarni sannan ku sake farawa.

>  Gudanar da umarnin:
```bash
nvm install --lts
```

ku je zuwa babban fayil ɗin '/runziggurat' ɗinku


>  Domin kwafi zuwa ma'ajiyar P2P-Viz sannan ku fara, Gudanar da waɗannan umarni
```bash
git clone https://github.com/runziggurat/p2p-viz.git
cd p2p-viz
npm i
npm run build
npm run start http
```

----------------

Buɗe burauza a [http://localhost:3000](http://localhost:3000). 

Zaɓi 'Geolocation' sannan ku zaɓi 'Choose state file'.

Daga taga zaɓen fayil, zaɓi fayil ɗin 'state.json'. 

Taswirar Duniya ta node explorer za ta cika da bayanan fayil ɗin. Duba readme [A nan](https://github.com/runziggurat/p2p-viz#build-and-run-the-app) don ƙarin bayani kan zaɓuɓɓukan amfani da saituna.


----------------
NASIHU! 

Za ku iya saita Crawler ya gudanar da bincike na ɗan lokaci ta amfani da umarnin 'timeout', wanda zai aika da takamaiman umarnin kashewa bayan wani lokaci da aka saita. Ku gudanar da 'timeout --help' don ƙarin bayani.
Umarnin da ke ƙasa zai fara Crawler sannan kuma ya dakatar da shi kai tsaye bayan minti 50.

>  Gudanar da umarnin
```bash
timeout --signal=2 50m cargo run --release --features crawler --bin crawler -- --seed-addrs 157.245.172.190:8233 194.135.81.61:8233 35.233.224.178:8233 --rpc-addr 127.0.0.1:54321
```

----------------
NASIHU! 

Ana iya kiran 'latest.json' a rubuta shi kai tsaye cikin '/testdata' domin kada ku kwafa ku liƙa shi da hannu.

----------------
NASIHU! 

Ana iya tattara bayanan adireshin IP daga abin da aka fitar, sannan a yi amfani da su don sake shuka Crawler a lokacin farawa (--seed-addrs). Wannan zai rage lokacin da ake buƙata don yin cikakken bincike!
