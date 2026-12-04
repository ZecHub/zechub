# Установка графического кошелька для полного узла Zenith  

## Видеоинструкция

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/zu8nvr4FlXE"
    title="Установка и демонстрация графического кошелька для полного узла Zenith"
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
    title="Использование RPC с Zebrad + Zenith"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## Установка Haskell

> curl --proto '=https' --tlsv1.2 -sSf https://get-ghcup.haskell.org | sh


## Установка Rust

> curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh


## Установка Zebra

> sudo apt install libclang-dev

> cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.0.0 zebrad

Используйте Zebra 7.0.0 или новее: NU7 активировано в Mainnet на блоке 3,543,405, а более старые версии `zebrad` не могут следовать за цепочкой после этой высоты ([заметки к выпуску](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)). Указанная ниже версия Zenith (0.7.2.0-beta) устарела: на момент написания новейшая версия — 0.13.0.0-beta (июнь 2026, поддержка NU6.2). Перед использованием в Mainnet проверьте [выпуски Zenith](https://code.vergara.tech/Vergara_Tech/zenith/releases) и выберите версию с поддержкой NU7.

> zebrad generate -o ~/.config/zebrad.toml

> nano ~/.config/zebrad.toml


#### прослушивание RPC-запросов на localhost

> listen_addr = "127.0.0.1:8232"

#### автоматическое использование нескольких потоков процессора

parallel_cpu_threads = 0

enable_cookie_auth = false

## Установка Zenith

**Скачайте tar.gz и распакуйте в домашний каталог**

> wget https://code.vergara.tech/Vergara_Tech/zenith/archive/0.7.2.0-beta.tar.gz

> tar -C ~ -xvzf 0.7.2.0-beta.tar.gz

> cd zenith

> rmdir zcash-haskell

> git clone https://code.vergara.tech/Vergara_Tech/zcash-haskell.git


### Установка зависимостей

> sudo apt install libssl-dev libgmp-dev libsecp256k1-dev libtinfo-dev libsdl2-dev libfreetype-dev libglew-dev gdk-pixbuf-tests raspi-config
  
> cargo install cargo-c

> stack install c2hs

> mousepad ~/.bashrc

> export PATH="/home/zebra5/.local/bin:$PATH"

> source ~/.bashrc


### Настройка исходного кода для aarch64

> nano configure

**замените triple на "aarch64-unknown-linux-gnu" в обеих строках.**

> nano Setup.hs
 
 **Измените Setup.hs в каталогах zcash-haskell и zenith**

### Компиляция 

- ./configure

- cabal build

- mkdir ~/Zenith

- cd ~/Zenith

- mkdir assets  

- cp ~/zenith/dist-newstyle/build/aarch64-linux/ghc-9.6.5/zenith-0.7.2.0/build/zenith/zenith ~/Zenith

- cp ~/zenith/zenith.cfg ~/Zenith

- cp -r ~/zenith/assets ~/Zenith/assets


### Настройка zenith.cfg

nodeUser = ваше_имя_пользователя

nodePwd = суперСекретныйПароль

nodePort = 8234

dbFileName = zenith.db

zebraHost = 127.0.0.1

zebraPort = 8232


> cd ~/Zenith

## Raspi-config

> [скачайте последнюю версию gldriver-test](https://archive.raspberrypi.org/debian/pool/main/g/gldriver-test/)
  
> sudo dpkg - gldriver-test_0.15_all.deb
  
> sudo raspi-config

  **перейдите в раздел Advanced и выберите opengl => GL (Full KMS)**

  **перезагрузите систему**



## Запуск zenith

 ./zenith gui
 или
 ./zenith tui
 или
 ./zenithserver

## RPC

[инструкция](https://github.com/ZecHub/zechub/blob/main/site/tutorials/zenithserver/zenithBeta.md)
