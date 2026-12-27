<a href="https://github.com/zechub/zechub/edit/main/site/guides/Raspberry_pi5_Zebra_Lightwalletd_Zingo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# RPi5 Zebra lightwalletd tare da Zingo

## Koyarwar Bidiyo

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/FfH5jiX8pT0"
    title="Yadda ake amfani da Zcash Zebra Node tare da lightwalletd: KOYARWA"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Abubuwan Dogaro

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
sudo apt install libclang-dev clang pkg-config openssl protobuf-compiler npm
```

## Harhaɗa Zebra

[Zebra GitHub](https://github.com/ZcashFoundation/zebra)

* `time cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.0.0 zebrad`

Ku yi amfani da Zebra 7.0.0 ko sabuwar siga. An kunna NU7 a Mainnet a tubalin bayanai 3,543,405, kuma tsofaffin sigogin `zebrad` ba za su iya bin chain sama da wannan matakin ba ([bayanan sakin siga](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)). Zebra 7 na buƙatar Rust 1.91 ko sabuwa (`rustup update`).

## Saita zebrad.toml

Ƙara:

`listen_addr = '127.0.0.1:8232'`

`cache_dir = "/media/zebra5/zebra/"`

## Daidaita Zebra

* `zebrad start`

## Harhaɗa lightwalletd

* Shigar da go

```bash
wget https://go.dev/dl/go1.27.3.linux-arm64.tar.gz
sudo rm -rf /usr/local/go && sudo tar -C /usr/local -xzf go1.27.3.linux-arm64.tar.gz go/
export PATH=$PATH:/usr/local/go/bin
```

* Shigar da lightwalletd

```bash
git clone https://github.com/zcash/lightwalletd
cd lightwalletd
make
make install
export PATH=$PATH:~/go/bin
```

## Daidaita lightwalletd

* Ku lura da canjin data-dir

  `lightwalletd --zcash-conf-path ~/.config/zcash.conf --data-dir /media/zebra5/zebra/.cache/lightwalletd --log-file /dev/stdout --no-tls-very-insecure`


## Shigar da NodeJS

```bash
 curl -fsSL https://deb.nodesource.com/setup_23.x -o nodesource_setup.sh
 sudo -E bash nodesource_setup.sh
 sudo apt update
 sudo apt install nodejs
```
Idan kun fuskanci kurakurai, [a nan](https://www.digitalocean.com/community/tutorials/how-to-install-node-js-on-ubuntu-22-04) akwai wasu hanyoyi dabam na shigar da NodeJS.

## Shigar da Yarn

`corepack enable`

## Shigar da Zingo

```bash
git clone https://github.com/zingolabs/zingo-pc.git
cd zingo-pc
yarn install
sudo apt install libopenjp2-tools protobuf-compiler openssl libssl-dev libfuse2
export USE_SYSTEM_FPM="true"
sudo apt-get install ruby-dev build-essential && sudo gem i fpm -f
yarn dist:linux
```

## Fara Zingo-PC

* Za ku iya amfani da appimage ko binary da ke cikin babban fayil ɗin da aka buɗe
* Ku ji daɗi! :)

# Tushen Bayanai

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
