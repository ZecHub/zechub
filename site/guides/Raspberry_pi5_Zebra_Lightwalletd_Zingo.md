<a href="https://github.com/zechub/zechub/edit/main/site/guides/Raspberry_pi5_Zebra_Lightwalletd_Zingo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# RPi5 Zebra lightwalletd with Zingo

## Video Tutorial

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


## Dependecies

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
sudo apt install libclang-dev clang pkg-config openssl protobuf-compiler npm
```

## Compile Zebra

[Zebra GitHub](https://github.com/ZcashFoundation/zebra)

* `time cargo install --git https://github.com/ZcashFoundation/zebra --tag v8.0.0 zebrad`

Use Zebra 8.0.0 or newer: NU8 activates on Mainnet at block 3,685,000 (around 17 December 2026), and older `zebrad` versions stop before that height ([release notes](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0)). Zebra 8 moves the state database from v29 to v30 one way, so back up `state/v29` before upgrading a 7.x node. Zebra 8 needs Rust 1.91 or newer (`rustup update`). lightwalletd v0.6.3 rejects V7 transactions as an unknown format, and from NU8 Zebra's and Zakura's block templates put a V7 coinbase in every block. V7 parsing was merged into lightwalletd on December 15 ([#647](https://github.com/zcash/lightwalletd/pull/647)) but isn't in a release yet, so watch [lightwalletd's releases](https://github.com/zcash/lightwalletd/releases) before December 17.

Every Zebra release stops itself on Mainnet at an end-of-support height. [8.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0) (15 December 2026) is the first release that follows Mainnet through NU8 at block 3,685,000 (around 17 December) and is supported until block 3,777,123, around 12 January 2027. 7.2.0 (1 December) halts just before NU8, after block 3,684,728, the 8.0.0 release candidates (10 and 11 December) after block 3,680,355, around 15 December, and 7.1.0 and 7.3.0 have already stopped. Before following this guide, check [Zebra's releases](https://github.com/ZcashFoundation/zebra/releases) and use the release supported longest (usually the newest), and upgrade again before your release's height: zebrad logs "Zebra release is supported until block N" every hour.

## Configure zebrad.toml

add:

`listen_addr = '127.0.0.1:8232'`

`cache_dir = "/media/zebra5/zebra/"`

## Sync Zebra

* `zebrad start`

## Compile lightwalletd

* install go

```bash
wget https://go.dev/dl/go1.27.3.linux-arm64.tar.gz
sudo rm -rf /usr/local/go && sudo tar -C /usr/local -xzf go1.27.3.linux-arm64.tar.gz go/
export PATH=$PATH:/usr/local/go/bin
```

* install lightwalletd

```bash
git clone https://github.com/zcash/lightwalletd
cd lightwalletd
make
make install
export PATH=$PATH:~/go/bin
```

## Sync lightwalletd

* notice the data-dir change

  `lightwalletd --zcash-conf-path ~/.config/zcash.conf --data-dir /media/zebra5/zebra/.cache/lightwalletd --log-file /dev/stdout --no-tls-very-insecure`


## Install NodeJS

```bash
 curl -fsSL https://deb.nodesource.com/setup_23.x -o nodesource_setup.sh
 sudo -E bash nodesource_setup.sh
 sudo apt update
 sudo apt install nodejs
```
If you experience any errors, [here](https://www.digitalocean.com/community/tutorials/how-to-install-node-js-on-ubuntu-22-04) are some alternative ways to install NodeJS.

## Install Yarn

`corepack enable`

## Install Zingo

```bash
git clone https://github.com/zingolabs/zingo-pc.git
cd zingo-pc
yarn install
sudo apt install libopenjp2-tools protobuf-compiler openssl libssl-dev libfuse2
export USE_SYSTEM_FPM="true"
sudo apt-get install ruby-dev build-essential && sudo gem i fpm -f
yarn dist:linux
```

## Start Zingo-PC

* Can use appimage, or binary in unpacked folder
* Enjoy! :)

# Sources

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



