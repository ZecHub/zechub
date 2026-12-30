<a href="https://github.com/zechub/zechub/edit/main/site/guides/Raspberry_pi5_Zebra_Lightwalletd_Zingo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Aṣọ ìbòjú RPi5 Zebra lightwalletd pẹ̀lú Zingo

## Ìdánilẹ́kọ̀ọ́ fídíò

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/FfH5jiX8pT0"
    title="Using Zcash Zebra Node with lightwalletd: TUTORIAL"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Àwọn ìgbẹ́kẹ̀lé

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
sudo apt install libclang-dev clang pkg-config openssl protobuf-compiler npm
```

## Kó Zebra kékeré jọ

[Zebra GitHub](https://github.com/ZcashFoundation/zebra)

* `time cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.0.0 zebrad`

Lo Zebra 7.0.0 tàbí ẹ̀dà tuntun jù. NU7 ṣiṣẹ́ lórí Mainnet ní Búlọ́ọ̀kù (block) 3,543,405, àwọn ẹ̀dà `zebrad` àtijọ́ kò lè tẹ̀lé chain kọjá ibi gíga yẹn ([release notes](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)). Zebra 7 nílò Rust 1.91 tàbí ẹ̀dà tuntun jù (`rustup update`).

## Ṣe atunto zebrad.toml

fi kun:

`listen_addr = '127.0.0.1:8232'`

`cache_dir = "/media/zebra5/zebra/"`

## Àmì-ìṣiṣẹ́ Zebra

* `zebrad start`

## Ṣe àkójọ lightwalletd

* fi sori ẹrọ lọ

```bash
wget https://go.dev/dl/go1.27.3.linux-arm64.tar.gz
sudo rm -rf /usr/local/go && sudo tar -C /usr/local -xzf go1.27.3.linux-arm64.tar.gz go/
export PATH=$PATH:/usr/local/go/bin
```

* fi lightwalletd sori ẹrọ

```bash
git clone https://github.com/zcash/lightwalletd
cd lightwalletd
make
make install
export PATH=$PATH:~/go/bin
```

## Ṣíṣe àpò lightwalletd

* ṣe akiyesi iyipada data-dir

  `lightwalletd --zcash-conf-path ~/.config/zcash.conf --data-dir /media/zebra5/zebra/.cache/lightwalletd --log-file /dev/stdout --no-tls-very-insecure`


## Fi NodeJS sori ẹrọ

```bash
 curl -fsSL https://deb.nodesource.com/setup_23.x -o nodesource_setup.sh
 sudo -E bash nodesource_setup.sh
 sudo apt update
 sudo apt install nodejs
```
Ti o ba ni iriri eyikeyi awọn aṣiṣe, [Nibi](https://www.digitalocean.com/community/tutorials/how-to-install-node-js-on-ubuntu-22-04) Àwọn ọ̀nà míràn ni láti fi NodeJS sílẹ̀.

## Fi Owú sori ẹrọ

`corepack enable`

## Fi Zingo sori ẹrọ

```bash
git clone https://github.com/zingolabs/zingo-pc.git
cd zingo-pc
yarn install
sudo apt install libopenjp2-tools protobuf-compiler openssl libssl-dev libfuse2
export USE_SYSTEM_FPM="true"
sudo apt-get install ruby-dev build-essential && sudo gem i fpm -f
yarn dist:linux
```

## Bẹ̀rẹ̀ Zingo-PC

* Ó lè lo appimage, tàbí binary nínú fódà tí a kò kó àwọn ohun èlò tí a kò kó jọ
* Gbadun! :)

# Àwọn Orísun

```markdown
https://github.com/ZcashFoundation/zebra
https://github.com/zcash/lightwalletd
https://askubuntu.com/questions/1278447/installing-fpm-on-ubuntu-20-04
https://github.com/oxen-io/session-desktop/issues/1635
https://askubuntu.com/questions/1363783/cant-run-an-appimage-on-ubuntu-20-04
https://www.beekeeperstudio.io/blog/electron-apps-for-arm-and-raspberry-pi
https://github.com/electron-userland/electron-builder/issues/3901
https://askubuntu.com/questions/1278447/installing-fpm-on-ubuntu-20-04
https://yarnpkg.com/getting-started/install
https://pimylifeup.com/raspberry-pi-nodejs/
https://go.dev/dl/#stable
https://askubuntu.com/questions/1177492/openssl-installed-but-no-openssl-pc-needed-by-pkg-config
```



