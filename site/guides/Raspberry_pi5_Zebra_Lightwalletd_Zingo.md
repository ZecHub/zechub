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

* `time cargo install --locked --git https://github.com/ZcashFoundation/zebra --tag v8.0.1 zebrad`

Use Zebra 8.0.1 or newer. NU8 activated on Mainnet at block 3,685,000 (17 December 2026), and Zebra 7 and older can't follow the chain past that height ([release notes](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)). Zebra 8.0.1 stops itself after block 3,777,123 (about 12 January 2027), so install a newer one before then. If you already run Zebra 7, back up `state/v29` first: Zebra 8 converts the database one way ([upgrade steps](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0)). Zebra 8 needs Rust 1.91 or newer (`rustup update`). Keep `--locked`: without it, Cargo picks newer dependencies that need a newer Rust.

## Configure zebrad.toml

If you don't have a config file yet, create one:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

Set these values in the sections that are already in the file. Zebra doesn't start if they stand outside their section:

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
enable_cookie_auth = false   # lightwalletd can't use the cookie

[state]
cache_dir = "/media/zebra5/zebra/"
```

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

If you built lightwalletd before NU8, update and rebuild it: v0.6.3 and earlier stop syncing at block 3,685,000 ([release notes](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)).

## Sync lightwalletd

* notice the data-dir change

  `lightwalletd --zcash-conf-path ~/.config/zebrad.toml --data-dir /media/zebra5/zebra/.cache/lightwalletd --log-file /dev/stdout --no-tls-very-insecure`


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



