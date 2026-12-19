# Z3: (zebrad)(zaino)(zingo-cli)

**zebrad**    : повний вузол Zcash

**zaino**     : індексатор блокчейну Zcash

**zingo-cli** : клієнт zaino-proxy для командного рядка Zcash (підмножина Zingolib)

## Відео

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/b5dIuGstMvI"
    title="Вступ до Zingolib + Zaino"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Загальна картина

[Архітектура системи](https://github.com/zingolabs/zaino/blob/dev/docs/zaino_live_system_architecture.pdf)


- Zcash Користувач встановлює/компілює Zingolib, що надає доступ до zingo-cli. За потреби можна надсилати й отримувати ZEC.
- zingo-cli підключається до zaino локально або через захищений онлайн-канал (Zcash користувачеві не важливо, як це працює!)
- Zaino надає доступ або до zebrad, або до zcashd            
- Повністю синхронізований zebrad є джерелом достовірних даних (більше жодних гаманців тут!)



## Встановлення

Щоб усе працювало правильно, потрібно встановити 3 компоненти. Також рекомендую screen або щось подібне для керування вікнами термінала

`sudo apt install screen`

### zebrad

```
git clone https://github.com/ZcashFoundation/zebra.git
cd zebra
cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.0.0 zebrad
```

Використовуйте Zebra версії 7.0.0 або новішої: NU7 активовано в Mainnet на блоці 3,543,405, і старіші версії `zebrad` не можуть продовжувати ланцюг після цього блоку ([примітки до випуску](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)).

 
*необов'язково* (створіть сеанс screen для zebrad)

```
screen -S zebra
zebrad start
```

Примітка: потрібна повна синхронізація! 

### zaino

```
git clone https://github.com/zingolabs/zaino.git
cd zaino
cargo build --release
PATH=$PATH:~/Desktop/zaino/target/release/
```


*необов'язково* (створіть сеанс screen для zaino)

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

*необов'язково* (створіть сеанс screen для zingo-cli)

```
screen -S zingo
./zingo-cli --server http://127.0.0.1:8137 --data-dir /media/zebra5/zebra/.cache/lightwalletd
```

Примітка: цей компонент також потрібно повністю синхронізувати, так само як lightwalletd. Рекомендую використовувати зовнішній диск, щоб заощадити час :)


## Запуск

Якщо ви запускаєте їх у screen, `screen -r` покаже всі сеанси, щоб за потреби можна було перейти до потрібного.
