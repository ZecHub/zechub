# Fifi GUI Àpò Owó Nódù Kíkún Zenith Sórí Ẹrọ  

## Ìtọ́sọ́nà Fídíò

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

## Fi Haskell Sórí Ẹrọ

> curl --proto '=https' --tlsv1.2 -sSf https://get-ghcup.haskell.org | sh


## Fi Rust Sórí Ẹrọ

> curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh


## Fi Zebra Sórí Ẹrọ

> sudo apt install libclang-dev

> cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.0.0 zebrad

Lo Zebra 7.0.0 tàbí tuntun jù bẹ́ẹ̀ lọ: NU7 ti ṣiṣẹ́ lórí Nẹ́tíwọ́ọ̀kì Àkọ́kọ́ (Mainnet) ní Búlọ́ọ̀kù (block) 3,543,405, àwọn ẹ̀yà `zebrad` àgbà sì kò lè tẹ̀lé chain kọjá gíga náà ([àwọn àkọsílẹ̀ ìtújáde](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)). Ẹ̀yà Zenith tí ó wà nísàlẹ̀ (0.7.2.0-beta) ti gbó: ìtújáde tuntun jù lọ ní àkókò tí a kọ èyí ni 0.13.0.0-beta (Oṣù Kẹfà 2026, ìtìlẹ́yìn NU6.2). Ṣàyẹ̀wò [Zenith's releases](https://code.vergara.tech/Vergara_Tech/zenith/releases) fún èyí tí ó ń ṣètìlẹ́yìn fún NU7 kí o tó lò ó lórí Mainnet.

> zebrad generate -o ~/.config/zebrad.toml

> nano ~/.config/zebrad.toml


#### Fetí sí àwọn ìbéèrè RPC lórí localhost

> listen_addr = "127.0.0.1:8232"

#### Lọ́wọ́lọ́wọ́ lo ọ̀pọ̀ fọ́nrán CPU

parallel_cpu_threads = 0

enable_cookie_auth = false

## Fi Zenith Sórí Ẹrọ

**Ṣe ìgbàsílẹ̀ tar.gz kí o sì tú un sínú àkójọ ìlú rẹ**

> wget https://code.vergara.tech/Vergara_Tech/zenith/archive/0.7.2.0-beta.tar.gz

> tar -C ~ -xvzf 0.7.2.0-beta.tar.gz

> cd zenith

> rmdir zcash-haskell

> git clone https://code.vergara.tech/Vergara_Tech/zcash-haskell.git


### Fi Àwọn Ohun Èlò Ìgbẹ́kẹ̀lé Sórí Ẹrọ

> sudo apt install libssl-dev libgmp-dev libsecp256k1-dev libtinfo-dev libsdl2-dev libfreetype-dev libglew-dev gdk-pixbuf-tests raspi-config
  
> cargo install cargo-c

> stack install c2hs

> mousepad ~/.bashrc

> export PATH="/home/zebra5/.local/bin:$PATH"

> source ~/.bashrc


### Ṣàtúnṣe orísun fún aarch64

> nano configure

**Yí triple padà sí: "aarch64-unknown-linux-gnu" lórí àwọn ìlà méjèèjì.**

> nano Setup.hs
 
 **Ṣàtúnṣe Setup.hs nínú folda zcash-haskell àti folda zenith méjèèjì**

### Ṣàkójọpọ̀ 

- ./configure

- cabal build

- mkdir ~/Zenith

- cd ~/Zenith

- mkdir assets  

- cp ~/zenith/dist-newstyle/build/aarch64-linux/ghc-9.6.5/zenith-0.7.2.0/build/zenith/zenith ~/Zenith

- cp ~/zenith/zenith.cfg ~/Zenith

- cp -r ~/zenith/assets ~/Zenith/assets


### Ṣàtúnṣe zenith.cfg

nodeUser = yourusername

nodePwd = superSecret

nodePort = 8234

dbFileName = zenith.db

zebraHost = 127.0.0.1

zebraPort = 8232


> cd ~/Zenith

## Raspi-config

> [ṣe ìgbàsílẹ̀ gldriver-test tuntun jù lọ](https://archive.raspberrypi.org/debian/pool/main/g/gldriver-test/)
  
> sudo dpkg - gldriver-test_0.15_all.deb
  
> sudo raspi-config

  **Lọ sí advance kí o sì yan opengl => GL (Full KMS)**

  **Tun bẹ̀rẹ̀**



## Ṣíṣiṣẹ́ zenith

 ./zenith gui
 or
 ./zenith tui
 or
 ./zenithserver

## Àwọn RPC

[howto](https://github.com/ZecHub/zechub/blob/main/site/tutorials/zenithserver/zenithBeta.md)
