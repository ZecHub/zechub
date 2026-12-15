# Z3: (zebrad)(zaino)(zingo-cli)

**zebrad**    : zcash full node

**zaino**     : zcash blockchain indexer

**zingo-cli** : zcash command line zaino-proxy client (subset of Zingolib)

## Video

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/b5dIuGstMvI"
    title="An introduction to Zingolib + Zaino"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Big Picture

[System Architecture](https://github.com/zingolabs/zaino/blob/dev/docs/zaino_live_system_architecture.pdf)


- Zcash User Installs/Compiles Zingolib Which gives access to zingo-cli. They can send/receive ZEC as needed.
- zingo-cli connects to zaino either locally or via a secure channel online (Zcash user doesnt care how this works!)
- Zaino allows access to either zebrad or zcashd            
- Fully synced zebrad is source of truth (no more wallets here!)



## Installation

You will need to intall 3 things for this to work correctly. I also recommend screen or something similar to help with screen management

`sudo apt install screen`

### zebrad

```
git clone https://github.com/ZcashFoundation/zebra.git
cd zebra
cargo install --git https://github.com/ZcashFoundation/zebra --tag v8.0.0 zebrad
```

Use Zebra 8.0.0 or newer: NU8 activates on Mainnet at block 3,685,000 (around 17 December 2026), and older `zebrad` versions stop before that height ([release notes](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0)). Zebra 8 moves the state database from v29 to v30 one way, so back up `state/v29` before upgrading a 7.x node.

Every Zebra release stops itself on Mainnet at an end-of-support height. [8.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0) (15 December 2026) is the first release that follows Mainnet through NU8 at block 3,685,000 (around 17 December) and is supported until block 3,777,123, around 12 January 2027. 7.2.0 (1 December) halts just before NU8, after block 3,684,728, the 8.0.0 release candidates (10 and 11 December) after block 3,680,355, around 15 December, and 7.1.0 and 7.3.0 have already stopped. Before following this guide, check [Zebra's releases](https://github.com/ZcashFoundation/zebra/releases) and use the release supported longest (usually the newest), and upgrade again before your release's height: zebrad logs "Zebra release is supported until block N" every hour.

 
*optional* (create a screen session for zebrad)

```
screen -S zebra
zebrad start
```

note: this will need to fully sync! 

### zaino

```
git clone https://github.com/zingolabs/zaino.git
cd zaino
cargo build --release
PATH=$PATH:~/Desktop/zaino/target/release/
```


*optional* (create a screen session for zaino)

```
screen -S zaino
cd ~/zaino/zainod
nano zindexer.toml  => Adjust port to 8232 for mainnet
zainod --config zindexer.toml
```


### zingo-cli

```
git clone https://github.com/zingolabs/zingolib.git
cd zingolib
cargo build --release --package zingo-cli
```

*optional* (create a screen session for zingo-cli)

```
screen -S zingo
./zingo-cli --server http://127.0.0.1:8137 --data-dir /media/zebra5/zebra/.cache/lightwalletd
```

note: this will need to fully sync, just like lightwalletd did. I recommend using an external drive to save time :)


## Running

If your running these in screens, `screen -r` will list each screen for you to move to as needed
