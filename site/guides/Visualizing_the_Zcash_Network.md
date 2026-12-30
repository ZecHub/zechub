<a href="https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_the_Zcash_Network.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


#  Visualizing the Zcash Network

The following is a guide on how to run the Ziggurat 3.0 Crawler for Zcash as well as the associated programs Crunchy and P2P-Viz on Ubuntu 22.04 for gathering and visualizing Zcash network information.  
The linked video below follows the same process.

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
## Install Requirements: 

Rust -> [https://rustup.rs/](https://rustup.rs/)

jq -> [https://jqlang.github.io/jq/download/](https://jqlang.github.io/jq/download/)
(for displaying json information in the terminal)

curl -> [https://everything.curl.dev/install/linux.html](https://everything.curl.dev/install/linux.html)
(for querying the crawler RPC)

## Optional:
npm (with nvm) -> [https://medium.com/@iam_vinojan/how-to-install-node-js-and-npm-using-node-version-manager-nvm-143165b16ce1](https://medium.com/@iam_vinojan/how-to-install-node-js-and-npm-using-node-version-manager-nvm-143165b16ce1)
(for displaying P2P-Viz in the browser)

----------------


----------------
Ziggurat 3.0 Repositories | [https://github.com/equilibriumco](https://github.com/equilibriumco)

Crawler Repo | [https://github.com/equilibriumco/ziggurat-zcash](https://github.com/equilibriumco/ziggurat-zcash)

Crunchy Repo | [https://github.com/equilibriumco/ziggurat-crunchy](https://github.com/equilibriumco/ziggurat-crunchy)

P2P-Viz Repo | [https://github.com/equilibriumco/p2p-viz](https://github.com/equilibriumco/p2p-viz)

----------------

Begin by applying normal updates.

>  Run the following commands:
```bash
sudo apt update
sudo apt upgrade
```

>  Install what the tools need to build and run (a C compiler, the OpenSSL headers, git, curl and jq). Do this before installing Rust, because the Rust installer needs curl:
```bash
sudo apt install build-essential pkg-config libssl-dev git curl jq
```

----------------

## Zcash Network Crawler

The Zcash Crawler lives inside of a folder named 'zcash' so it may be advisable to create a new directory before cloning the crawler. The Ziggurat repositories moved from `runziggurat` to the `equilibriumco` GitHub account; the commands below use the new addresses and keep the folder name `zcash`.


>  From your home directory, run the following commands:
```bash
mkdir runziggurat
cd runziggurat
git clone https://github.com/equilibriumco/ziggurat-zcash.git zcash
cd zcash
```

Navigate in browser to 
[https://github.com/equilibriumco/ziggurat-zcash/blob/main/src/tools/crawler/README.md](https://github.com/equilibriumco/ziggurat-zcash/blob/main/src/tools/crawler/README.md)

Or open the readme at 
'~/runziggurat/zcash/src/tools/crawler/README.md'

This page contains information about specific usage. 

----------------


```bash
$ cargo run --release --features crawler --bin crawler -- --help

Usage: crawler [OPTIONS] --seed-addrs <SEED_ADDRS>...

Options:
  -s, --seed-addrs <SEED_ADDRS>...
          A list of initial standalone IP addresses and/or DNS servers to connect to
  -c, --crawl-interval <CRAWL_INTERVAL>
          The main crawling loop interval in seconds [default: 20]
  -r, --rpc-addr <RPC_ADDR>
          If present, start an RPC server at the specified address
  -n, --node-listening-port <NODE_LISTENING_PORT>
          Default port used for connecting to the nodes. Mainnet 8233, Testnet 18233
      --start-height <START_HEIGHT>
          Advertised chain height. Mainnet defaults to NU8 activation (3_685_000), Testnet to NU8 activation (4_726_000)
      --protocol-version <PROTOCOL_VERSION>
          Advertised protocol version. Mainnet defaults to 170210, Testnet to 170200
      --network <NETWORK>
          Network to crawl. Mainnet and Testnet both advertise the NU8 handshake [default: mainnet] [possible values: mainnet, testnet]
  -h, --help
          Print help
  -V, --version
          Print version
```

`--seed-addrs` is the only required argument. It takes node addresses (`IP:port`) or DNS seeder hostnames, and needs at least one.

The crawler introduces itself with the protocol version of the current network upgrade, and nodes drop peers that announce an older one. If you cloned it before 20 December 2026, run `git pull` and rebuild to get the NU8 values shown above.



----------------

The command 'cargo run --release --features crawler --bin crawler -- --help' is the literal run command and will print the help menu shown.


>  Run the command
```bash
cargo run --release --features crawler --bin crawler -- --help
```


This will compile the program and ensure everything is working properly.

To run the Crawler, it is required to add a '--seed-addrs' flag to the start command, containing at least one reachable Zcash node or DNS seeder. Use the Mainnet DNS seeders `mainnet.seeder.zfnd.org` and `seeder.zec.rocks`: they return a fresh list of live nodes every time, while a fixed node IP address stops working once that node goes offline. The crawler should be allowed to run for a reasonable amount of time to get an accurate result.

To get information from the Crawler while its running, it is required to add the '--rpc-addr' flag to the start command. This isn't required to only run the crawler itself but will otherwise require stopping the crawler (ctrl+c) to display any information at all.


>  Run the command
```bash
cargo run --release --features crawler --bin crawler -- --seed-addrs mainnet.seeder.zfnd.org seeder.zec.rocks --rpc-addr 127.0.0.1:54321
```

The crawler will begin communicating with the network (default every 20 secs) and gathering network data. 
Information from the Crawler can be displayed by using curl to query the node (this requires jq for displaying that info). 
The Crawler RPC address in this example is set to '127.0.0.1:54321'

If the log shows `no connections after seed dial` and `num_known_nodes` stays at 0, none of the seeds answered. Many `Connection reset by peer` lines are normal: in testing, more than half of the seed nodes reset the connection, with and without a VPN. Let the crawler keep running. If it finds few nodes, let it run longer or try again without a VPN.


>  In another Terminal, Run the command
```bash
curl --data-binary '{"jsonrpc": "2.0", "id":0, "method": "getmetrics", "params": [] }' -H 'content-type: application/json' http://127.0.0.1:54321/ | jq .result.protocol_versions
```

This will display the current collected '.protocol_versions' data contained within the '.result' field. The '.result' field is very large so it is useful to call specific portions of it instead. Other useful data types are '.num_known_nodes', '.num_good_nodes', '.user_agents' etc. See the metrics section [Here](https://github.com/equilibriumco/ziggurat-zcash/tree/main/src/tools/crawler#metrics)

----------------


----------------
To run Crunchy and P2P-Viz, it is required to pipe the '.result' into a .json file. 


>  Run the command
```bash
curl --data-binary '{"jsonrpc": "2.0", "id":0, "method": "getmetrics", "params": [] }' -H 'content-type: application/json' http://127.0.0.1:54321/ > latest.json
```

This will create a 'latest.json' file in the current directory.This 'latest.json' file will be used with Crunchy. 

At this point, the Crawler may be stopped with 'ctrl+c' if no more data is required. The Crawler will output a report to the terminal of useful information.


----------------

## Crunchy

Crunchy is required to aggregate the output json file for use with P2P-Viz.


To build Crunchy, navigate to your '~/runziggurat' folder 

>  To  clone into the Crunchy repo, Run the following commands
```bash
git clone https://github.com/equilibriumco/ziggurat-crunchy.git crunchy
cd crunchy
cargo update
```

Crunchy has not been updated since 2023, and its pinned dependencies no longer build with current Rust. Without `cargo update` the build stops with ``error: older versions of the `wasm-bindgen` crate are incompatible with current versions of Rust; please update to `wasm-bindgen` v0.2.88``. Updating only `wasm-bindgen` is not enough, so update all dependencies.

Copy and paste the 'latest.json' file into the 'crunchy/testdata/' folder.

>  Run the following commands 
```bash
cargo run --release -- -i testdata/latest.json -o testdata/state.json -g testdata/geoip-cache.json -f Zcash
```

If Crunchy stops with `There are more than one massive island in the network`, it writes no 'state.json': the nodes that have answered so far form two or more separate groups. Let the crawler run longer, save 'latest.json' again and repeat the command. In testing, this happened only with files saved in the first 7 minutes of a crawl; the file from a 50-minute crawl worked.

When it succeeds, this will create a Zcash node filtered 'state.json' file in the 'crunchy/testdata/' folder to be used with P2P-Viz.

----------------

## P2P-Viz

To build P2P-Viz, it is required to have npm. The P2P-Viz repository has been archived (read-only) since 2023, so it receives no fixes.


>  To install npm with nvm, run the following commands:
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
```

Close and restart the terminal.


>  Run the command:
```bash
nvm install --lts
```

navigate to your '~/runziggurat' folder


>  To clone into the P2P-Viz repo and start, Run the following commands
```bash
git clone https://github.com/equilibriumco/p2p-viz.git
cd p2p-viz
npm i
npm run build
npm run start http
```

----------------

Open a browser at [http://localhost:3000](http://localhost:3000). 

Select 'Geolocation' and then select 'Choose state file'.

From the file explorer pop-up, select the 'state.json' file. 

The node explorer World Map will populate with the file data. See the readme [Here](https://github.com/equilibriumco/p2p-viz#build-and-run-the-app) for more details on usage options and settings.


----------------
TIPS! 

You can set the Crawler on a timed crawl simply with the 'timeout' command which will issue a specific kill command after a set amount of time. Run 'timeout --help' for more info.
The following command will start and also automatically stop the crawler after 50 mins.

>  Run the command
```bash
timeout --signal=2 50m cargo run --release --features crawler --bin crawler -- --seed-addrs mainnet.seeder.zfnd.org seeder.zec.rocks --rpc-addr 127.0.0.1:54321
```

The RPC stops together with the crawler, so save 'latest.json' from another terminal before the time runs out. After the crawl, only two short text files remain, 'crawler-log.txt' and 'crawler-targets.txt'; Crunchy cannot use them.

----------------
TIPS! 

The 'latest.json' can be called and written into 'crunchy/testdata/' so you don't have to manually copy and paste it.

----------------
TIPS! 

IP Address information can be gathered from the output and then used to reseed the Crawler at start (--seed-addrs). This will reduce the time required to conduct a full crawl! 
