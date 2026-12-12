# Zenith GUI Full Node Wallet Installation  

## Video Tutorial

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/zu8nvr4FlXE"
    title="Zenith Full Node Wallet Installation & Demo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


---

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/-gawirv0L_U"
    title="Using RPC's with Zebrad + Zenith"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Install Haskell

> curl --proto '=https' --tlsv1.2 -sSf https://get-ghcup.haskell.org | sh


## Install Rust

> curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh


## Install Zebra

> sudo apt install libclang-dev

> cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.2.0 zebrad

Use Zebra 7.0.0 or newer (7.2.0 also fixes three peer denial-of-service issues): NU7 activated on Mainnet at block 3,543,405, and older `zebrad` versions can't follow the chain past that height ([release notes](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)). The Zenith version below (0.7.2.0-beta) is old: the newest release at the time of writing is 0.13.0.0-beta (June 2026, NU6.2 support). Check [Zenith's releases](https://code.vergara.tech/Vergara_Tech/zenith/releases) for one that supports NU7 before using it on Mainnet.

Every Zebra release stops itself on Mainnet at an end-of-support height: 7.2.0 (1 December 2026) halts after block 3,684,728, around 17 December 2026, 7.1.0 around 10 December, the newer 7.3.0 (7 December) already after block 3,676,768, around 14 December, and the 8.0.0 release candidates (10 and 11 December) after block 3,680,355, around 15 December. Before following this guide, check [Zebra's releases](https://github.com/ZcashFoundation/zebra/releases) and use the release supported longest (usually the newest), and upgrade again before your release's height: zebrad logs "Zebra release is supported until block N" every hour.

> zebrad generate -o ~/.config/zebrad.toml

> nano ~/.config/zebrad.toml


#### listen for RPC queries on localhost

> listen_addr = "127.0.0.1:8232"

#### automatically use multiple CPU threads

parallel_cpu_threads = 0

enable_cookie_auth = false

## Install Zenith

**Download tar.gz and untar into your home directory**

> wget https://code.vergara.tech/Vergara_Tech/zenith/archive/0.7.2.0-beta.tar.gz

> tar -C ~ -xvzf 0.7.2.0-beta.tar.gz

> cd zenith

> rmdir zcash-haskell

> git clone https://code.vergara.tech/Vergara_Tech/zcash-haskell.git


### Install Depedencies

> sudo apt install libssl-dev libgmp-dev libsecp256k1-dev libtinfo-dev libsdl2-dev libfreetype-dev libglew-dev gdk-pixbuf-tests raspi-config
  
> cargo install cargo-c

> stack install c2hs

> mousepad ~/.bashrc

> export PATH="/home/zebra5/.local/bin:$PATH"

> source ~/.bashrc


### Adjust source for aarch64

> nano configure

**change triple to: "aarch64-unknown-linux-gnu" on both lines.**

> nano Setup.hs
 
 **Modify Setup.hs in both the zcash-haskell folder and zenith folder**

### Compile 

- ./configure

- cabal build

- mkdir ~/Zenith

- cd ~/Zenith

- mkdir assets  

- cp ~/zenith/dist-newstyle/build/aarch64-linux/ghc-9.6.5/zenith-0.7.2.0/build/zenith/zenith ~/Zenith

- cp ~/zenith/zenith.cfg ~/Zenith

- cp -r ~/zenith/assets ~/Zenith/assets


### Adjust zenith.cfg

nodeUser = yourusername

nodePwd = superSecret

nodePort = 8234

dbFileName = zenith.db

zebraHost = 127.0.0.1

zebraPort = 8232


> cd ~/Zenith

## Raspi-config

> [download latest gldriver-test](https://archive.raspberrypi.org/debian/pool/main/g/gldriver-test/)
  
> sudo dpkg - gldriver-test_0.15_all.deb
  
> sudo raspi-config

  **go to advance and select opengl => GL (Full KMS)**

  **reboot**



## Run zenith

 ./zenith gui
 or
 ./zenith tui
 or
 ./zenithserver

## RPC's

[howto](https://github.com/ZecHub/zechub/blob/main/site/tutorials/zenithserver/zenithBeta.md)


