# Z3: (zebrad)(zaino)(zingo-cli)

**zebrad**    : cikakken node na zcash

**zaino**     : manhajar fihirisa sarkar tubalan ta zcash

**zingo-cli** : abokin cinikin zaino-proxy na layin umarni na zcash (wani ɓangare na Zingolib)

## Bidiyo

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/b5dIuGstMvI"
    title="Gabatarwa ga Zingolib + Zaino"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Babban Hoto

[Tsarin Gine-gine](https://github.com/zingolabs/zaino/blob/dev/docs/zaino_live_system_architecture.pdf)


- Zcash Mai amfani yana shigarwa/tattara Zingolib, wanda ke ba shi damar samun zingo-cli. Zai iya aikawa/karɓar ZEC idan an buƙata.
- zingo-cli yana haɗuwa da zaino ko a gida ko ta hanyar amintacciyar hanyar sadarwa ta kan layi (Zcash mai amfani ba ya buƙatar sanin yadda hakan ke aiki!)
- Zaino yana ba da damar shiga ko dai zebrad ko zcashd            
- zebrad da aka daidaita gaba ɗaya shi ne tushen gaskiya (babu sauran wallets a nan!)



## Shigarwa

Za ku buƙaci shigar da abubuwa 3 don wannan ya yi aiki daidai. Ina kuma ba da shawarar amfani da screen ko makamancinsa don taimakawa wajen sarrafa allo

`sudo apt install screen`

### zebrad

```
git clone https://github.com/ZcashFoundation/zebra.git
cd zebra
cargo install --git https://github.com/ZcashFoundation/zebra --tag v7.0.0 zebrad
```

Ku yi amfani da sigar Zebra 7.0.0 ko sabuwa: An kunna NU7 a Mainnet a tubalin bayanai na 3,543,405, kuma tsofaffin sigogin `zebrad` ba za su iya bin chain fiye da wannan tsayi ba ([bayanan sakin sigar](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)).

 
*na zaɓi* (ƙirƙiri zaman screen don zebrad)

```
screen -S zebra
zebrad start
```

Lura: Wannan zai buƙaci cikakken daidaitawa! 

### zaino

```
git clone https://github.com/zingolabs/zaino.git
cd zaino
cargo build --release
PATH=$PATH:~/Desktop/zaino/target/release/
```


*na zaɓi* (ƙirƙiri zaman screen don zaino)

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

*na zaɓi* (ƙirƙiri zaman screen don zingo-cli)

```
screen -S zingo
./zingo-cli --server http://127.0.0.1:8137 --data-dir /media/zebra5/zebra/.cache/lightwalletd
```

Lura: Wannan zai buƙaci cikakken daidaitawa, kamar yadda lightwalletd ta yi. Ina ba da shawarar amfani da faifan ajiya na waje don rage lokaci :)

## Gudanarwa

Idan kuna gudanar da waɗannan a cikin screens, `screen -r` zai nuna muku kowane screen don ku koma gare shi idan an buƙata.
