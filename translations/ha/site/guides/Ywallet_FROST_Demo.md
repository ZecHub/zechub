# Ywallet FROST demo

> **Ywallet ba a kula da shi.** Mai habbaka manhajarsa ya tabbatar da cewa ba za a sabunta shi don Ironwood (NU6.3) ba, don haka ba zai iya ci gaba da bin diddigin chain ba, kuma ba za a iya kammala matakan da ke ƙasa a mainnet ba. An bar wannan shafi a matsayin abin dubawa. Zkool, daga mai habbaka manhaja ɗin, shi ne magajinsa da ake kulawa da shi kuma yana goyon bayan multisig na FROST.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/3IZgxDqQNbw"
    title="FROST + Ywallet Transaction Demo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Tara fayilolin bin na FROST

[GitHub hanyar haɗi](https://github.com/ZcashFoundation/frost-zcash-demo)

Yi amfani da ma'ajiyar lambar da ke sama, sannan ku bi umarnin haɗa lambar: 

```bash
cargo build --bin trusted-dealer
cargo build --bin dkg
cargo build --bin coordinator
cargo build --bin participant
```

Fayilolin bin za su kasance a babban fayil ɗin target.

## Ƙirƙiri UA na FROST

`./generateFROST_UA.sh`



## Shigo da UFVK cikin Ywallet

Accounts -> Danna + sannan ku liƙa ufvk daga matakin da ke sama

## Ƙirƙiri mu'amalar kudi da Ywallet

Ku liƙa kowace UA, sannan ku aika da mu'amalar kudi. Ajiye fayil ɗin.

## Fara tsarin sanya hannu na FROST

`./signFROST_tx.sh rawtxs/mytx signedtxs/mysignedtx`

Shigarwar farko ita ce wurin da danyen mu'amalar kudi daga matakin da ke sama yake.
Shigarwa ta biyu ita ce wurin da sunan mu'amalar kudin da aka sa wa hannu da kuke son yaɗawa yake.
A nan ne za ku gaya wa FROST wace mu'amalar kudi kuke so kowa ya sa wa hannu.

## Fara Mai Gudanarwa

`./runCoordinator.sh`

Wannan yana daidaita tabbacin dijital na kowane mahalarta, sannan ya ƙirƙiri tabbacin dijital na rukuni.

## Sa kowane Mahalarta ya sa wa wannan mu'amalar kudi hannu

```bash
./participantSign.sh key-package-1.json
./participantSign.sh key-package-2.json
```

## Kammala mu'amalar kudi da aka sa wa hannu

A cikin taga na mai gudanarwa, ku kwafi tabbacin dijital na rukuni da ya bayyana, sannan ku liƙa shi a taga sanya hannu na FROST.
Wannan zai kammala sanya hannu na FROST, sannan ya fitar da 'mysingedtx'


## Yaɗa mu'amalar kudinku da Ywallet

Danna 'More' a kusurwar dama ta ƙasa ta Ywallet, sannan ku nemo 'Broadcast'. Nemo 'mysignedtx' sannan ku danna ok.

Idan komai ya yi aiki, za ku sami ID na mu'amalar kudi :)
