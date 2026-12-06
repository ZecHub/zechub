# Zenith Shigar da wallet na full node mai zane-zanen GUI

## Koyarwar Bidiyo

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/zu8nvr4FlXE"
    title="Zenith Shigar da wallet na full node da nuna yadda ake amfani da shi"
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
    title="Amfani da RPC tare da Zebrad + Zenith"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Sanya Haskell

> curl --proto '=https' --tlsv1.2 -sSf https://get-ghcup.haskell.org | sh


## Sanya Rust

> curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh


## Sanya Zebra

> sudo apt install libclang-dev

> cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.0.0 zebrad

Ku yi amfani da Zebra 7.0.0 ko sabuwar siga: an kunna NU7 a Mainnet a tubalin bayanai na 3,543,405, kuma tsofaffin sigogin `zebrad` ba za su iya bin chain fiye da wannan matsayi ba ([bayanan sakin siga](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)). Sigar Zenith da ke ƙasa (0.7.2.0-beta) tsohuwa ce: sabuwar siga a lokacin rubuta wannan bayani ita ce 0.13.0.0-beta (Yuni 2026, tallafin NU6.2). Duba [Zenithsakin sigoginta](https://code.vergara.tech/Vergara_Tech/zenith/releases) don nemo wadda ke tallafa wa NU7 kafin amfani da ita a Mainnet.

> zebrad generate -o ~/.config/zebrad.toml

> nano ~/.config/zebrad.toml


#### sauraron buƙatun RPC a localhost

> listen_addr = "127.0.0.1:8232"

#### amfani da zaren CPU da yawa ta atomatik

parallel_cpu_threads = 0

enable_cookie_auth = false

## Sanya Zenith

**Sauke tar.gz sannan ku cire fayilolinsa cikin babban fayil ɗinku na gida**

> wget https://code.vergara.tech/Vergara_Tech/zenith/archive/0.7.2.0-beta.tar.gz

> tar -C ~ -xvzf 0.7.2.0-beta.tar.gz

> cd zenith

> rmdir zcash-haskell

> git clone https://code.vergara.tech/Vergara_Tech/zcash-haskell.git


### Sanya abubuwan dogaro

> sudo apt install libssl-dev libgmp-dev libsecp256k1-dev libtinfo-dev libsdl2-dev libfreetype-dev libglew-dev gdk-pixbuf-tests raspi-config
  
> cargo install cargo-c

> stack install c2hs

> mousepad ~/.bashrc

> export PATH="/home/zebra5/.local/bin:$PATH"

> source ~/.bashrc


### Daidaita tushen lambar don aarch64

> nano configure

**Ku canza triple zuwa: "aarch64-unknown-linux-gnu" a layukan biyu.**

> nano Setup.hs
 
 **Ku gyara Setup.hs a cikin babban fayil ɗin zcash-haskell da kuma na zenith**

### Haɗawa

- ./configure

- cabal build

- mkdir ~/Zenith

- cd ~/Zenith

- mkdir assets  

- cp ~/zenith/dist-newstyle/build/aarch64-linux/ghc-9.6.5/zenith-0.7.2.0/build/zenith/zenith ~/Zenith

- cp ~/zenith/zenith.cfg ~/Zenith

- cp -r ~/zenith/assets ~/Zenith/assets


### Daidaita zenith.cfg

nodeUser = sunan mai amfani da ku

nodePwd = kalmarSirriMaiƘarfi

nodePort = 8234

dbFileName = zenith.db

zebraHost = 127.0.0.1

zebraPort = 8232


> cd ~/Zenith

## Raspi-config

> [sauke gldriver-test na baya-bayan nan](https://archive.raspberrypi.org/debian/pool/main/g/gldriver-test/)
  
> sudo dpkg - gldriver-test_0.15_all.deb
  
> sudo raspi-config

  **Ku je zuwa advance sannan ku zaɓi opengl => GL (Full KMS)**

  **Ku sake kunna na'urar**



## Gudanar da zenith

 ./zenith gui
 ko
 ./zenith tui
 ko
 ./zenithserver

## RPC

[yadda ake](https://github.com/ZecHub/zechub/blob/main/site/tutorials/zenithserver/zenithBeta.md)
