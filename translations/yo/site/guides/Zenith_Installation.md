# Zenith Fifi Àpò Owó Nódù Kíkún GUI Sínú Ẹ̀rọ  

## Ìtọ́nisọ́nà Fídíò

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

## Fi Haskell Sínú Ẹ̀rọ

> curl --proto '=https' --tlsv1.2 -sSf https://get-ghcup.haskell.org | sh


## Fi Rust Sínú Ẹ̀rọ

> curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh


## Fi Zebra Sínú Ẹ̀rọ

> sudo apt install libclang-dev

> cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.0.0 zebrad

Lo Zebra 7.0.0 tàbí èyí tó ṣẹ̀ṣẹ̀ jáde: NU7 ti ṣiṣẹ́ lórí Mainnet ní Búlọ́ọ̀kù 3,543,405, àwọn ẹ̀yà `zebrad` àtijọ́ kò sì lè tẹ̀lé chain kọjá gíga yẹn ([àwọn àkọsílẹ̀ ìtújáde](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)). Ẹ̀yà Zenith tó wà ní ìsàlẹ̀ yìí (0.7.2.0-beta) ti pẹ́: ìtújáde tuntun jù lọ nígbà tí a ń kọ èyí ni 0.13.0.0-beta (Oṣù Kẹfà 2026, àtìlẹ́yìn NU6.2). Ṣàyẹ̀wò àwọn ìtújáde [Zenith](https://code.vergara.tech/Vergara_Tech/zenith/releases) kí o lè rí èyí tó ń ṣe àtìlẹ́yìn fún NU7 kí o tó lò ó lórí Mainnet.

> zebrad generate -o ~/.config/zebrad.toml

> nano ~/.config/zebrad.toml


#### gbọ́ àwọn ìbéèrè RPC lórí localhost

> listen_addr = "127.0.0.1:8232"

#### lo ọ̀pọ̀lọpọ̀ okùn CPU láìfọwọ́sí

parallel_cpu_threads = 0

enable_cookie_auth = false

## Fi Zenith Sínú Ẹ̀rọ

**Gba fáìlì tar.gz sílẹ̀, kí o sì tú u sí inú àkójọ ilé rẹ**

> wget https://code.vergara.tech/Vergara_Tech/zenith/archive/0.7.2.0-beta.tar.gz

> tar -C ~ -xvzf 0.7.2.0-beta.tar.gz

> cd zenith

> rmdir zcash-haskell

> git clone https://code.vergara.tech/Vergara_Tech/zcash-haskell.git


### Fi Àwọn Ìgbẹ́kẹ̀lé Sínú Ẹ̀rọ

> sudo apt install libssl-dev libgmp-dev libsecp256k1-dev libtinfo-dev libsdl2-dev libfreetype-dev libglew-dev gdk-pixbuf-tests raspi-config
  
> cargo install cargo-c

> stack install c2hs

> mousepad ~/.bashrc

> export PATH="/home/zebra5/.local/bin:$PATH"

> source ~/.bashrc


### Ṣàtúnṣe orísun fún aarch64

> nano configure

**Yí triple padà sí: "aarch64-unknown-linux-gnu" ní àwọn ìlà méjèèjì.**

> nano Setup.hs
 
 **Ṣàtúnṣe Setup.hs nínú àkójọ zcash-haskell àti àkójọ zenith**

### Kó Pọ̀ 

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

> [gba gldriver-test tuntun jù lọ sílẹ̀](https://archive.raspberrypi.org/debian/pool/main/g/gldriver-test/)
  
> sudo dpkg - gldriver-test_0.15_all.deb
  
> sudo raspi-config

  **Lọ sí advance, kí o sì yan opengl => GL (Full KMS)**

  **Tún bẹ̀rẹ̀ ẹ̀rọ náà**



## Ṣiṣẹ́ zenith

 ./zenith gui
 tàbí
 ./zenith tui
 tàbí
 ./zenithserver

## RPC's

[bí-a-ṣe-e](https://github.com/ZecHub/zechub/blob/main/site/tutorials/zenithserver/zenithBeta.md)
