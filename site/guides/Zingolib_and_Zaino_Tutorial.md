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
cargo install --locked --git https://github.com/ZcashFoundation/zebra --tag v8.0.1 zebrad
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
git clone https://github.com/umbriel-sys/zaino.git
cd zaino
cargo build --release -p zainod
./target/release/zainod generate-config
```

Zaino has to support NU8 too: use [0.12.0](https://github.com/umbriel-sys/zaino/releases/tag/zainod-0.12.0) (16 December 2026) or newer. The older `zingolabs/zaino` repository stops at 0.10.2 (October 2026), from before NU7 and NU8 support was added. Zaino's instructions ask for 16 GiB of memory.

In Zebra's `~/.config/zebrad.toml`, set these values in the `[rpc]` section and restart `zebrad` (no file yet? Run `mkdir -p ~/.config`, then `zebrad generate -o ~/.config/zebrad.toml`):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
indexer_listen_addr = "127.0.0.1:8230"
```

In `~/.config/zaino/zainod.toml`, set:

- `cookie_path` under `[validator]` to `/home/<username>/.cache/zebra/.cookie` (remove the `#` in front of the line)
- `state_path` to `/home/<username>/.cache/zebra` (Zebra's cache directory, if you didn't change it)
- `path` under `[persistence]` to a directory you can write to

[Zaino's own instructions](https://github.com/umbriel-sys/zaino/blob/zainod-0.12.0/docs/running.md) explain the other settings. On a test machine with glibc 2.44 (check yours with `ldd --version`), Zaino 0.12.0 crashed at start; with Debian 13's glibc 2.41 it didn't.


*optional* (create a screen session for zaino)

```
screen -S zaino
./target/release/zainod start
```


### zingo-cli

```
git clone https://github.com/zingolabs/zingolib.git
cd zingolib
cargo build --release --package zingolib-cli
```

The program was called `zingo-cli` until November 2026.

*optional* (create a screen session for zingo-cli)

```
screen -S zingo
./target/release/zingolib-cli --server http://127.0.0.1:8137 --data-dir ~/zingo-wallet
```

note: this will need to fully sync, just like lightwalletd did. I recommend using an external drive to save time :)


## Running

If your running these in screens, `screen -r` will list each screen for you to move to as needed
