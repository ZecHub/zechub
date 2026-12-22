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
cargo install --git https://github.com/ZcashFoundation/zebra --tag v8.0.1 zebrad
```

Use Zebra 8.0.1 or newer: NU8 activated on Mainnet at block 3,685,000 (17 December 2026), and Zebra 7 and older can't follow the chain past that height ([release notes](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)). Zebra 8.0.1 stops itself after block 3,777,123 (about 12 January 2027), so install a newer one before then. If you already run Zebra 7, back up `state/v29` first: Zebra 8 converts the database one way ([upgrade steps](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0)).

 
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

Zaino has to support NU8 too. NU8 needs [0.12.0](https://github.com/umbriel-sys/zaino/releases/tag/zainod-0.12.0) (16 December 2026) or newer, from Zaino's new repository at [umbriel-sys/zaino](https://github.com/umbriel-sys/zaino). The newest version in the `zingolabs/zaino` repository cloned above is 0.10.2 (October 2026), from before NU7 and NU8 support was added. The commands here were written for that older version, so follow [Zaino's own instructions](https://github.com/umbriel-sys/zaino/blob/zainod-0.12.0/docs/running.md) for the new one.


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
