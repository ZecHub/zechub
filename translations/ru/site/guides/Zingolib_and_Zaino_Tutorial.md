# Z3: (zebrad)(zaino)(zingo-cli)

**zebrad**    : полный узел Zcash

**zaino**     : индексатор блокчейна Zcash

**zingo-cli** : клиент командной строки Zcash zaino-proxy (подмножество Zingolib)

## Видео

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/b5dIuGstMvI"
    title="Знакомство с Zingolib + Zaino"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Общая картина

[Архитектура системы](https://github.com/zingolabs/zaino/blob/dev/docs/zaino_live_system_architecture.pdf)


- Zcash Пользователь устанавливает/компилирует Zingolib, получая доступ к zingo-cli. Он может отправлять и получать ZEC по мере необходимости.
- zingo-cli подключается к zaino локально или через защищённый канал в интернете (Zcash пользователю не нужно знать, как это работает!)
- Zaino обеспечивает доступ либо к zebrad, либо к zcashd            
- Полностью синхронизированный zebrad — источник истины (здесь больше нет кошельков!)



## Установка

Для корректной работы нужно установить 3 компонентов. Также рекомендую использовать screen или что-нибудь подобное для управления экранами

`sudo apt install screen`

### zebrad

```
git clone https://github.com/ZcashFoundation/zebra.git
cd zebra
cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.0.0 zebrad
```

Используйте Zebra 7.0.0 или более новую версию: NU7 активирована в Mainnet на блоке 3,543,405, а более старые версии `zebrad` не могут следовать за цепочкой выше этой высоты ([примечания к выпуску](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)).

 
*необязательно* (создайте сеанс screen для zebrad)

```
screen -S zebra
zebrad start
```

примечание: для этого потребуется полная синхронизация! 

### zaino

```
git clone https://github.com/zingolabs/zaino.git
cd zaino
cargo build --release
PATH=$PATH:~/Desktop/zaino/target/release/
```


*необязательно* (создайте сеанс screen для zaino)

```
screen -S zaino
cd ~/zaino/zainod
nano zindexer.toml  => Adjust port to 8232 for mainnet
zainod --config zindexer.toml
```


### zingo-cli

```
git clone https://github.com/zingolabs/zingolib.git
cd zingolib
cargo build --release --package zingo-cli
```

*необязательно* (создайте сеанс screen для zingo-cli)

```
screen -S zingo
./zingo-cli --server http://127.0.0.1:8137 --data-dir /media/zebra5/zebra/.cache/lightwalletd
```

примечание: для этого потребуется полная синхронизация, как и для lightwalletd. Рекомендую использовать внешний диск, чтобы сэкономить время :)


## Запуск

Если вы запускаете эти программы в screen, команда `screen -r` покажет список всех сеансов, между которыми можно переключаться по мере необходимости.
