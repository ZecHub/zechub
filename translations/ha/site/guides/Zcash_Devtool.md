# Kayan aikin haɓaka Zcash

[Mene ne zcash-devtool?](https://github.com/zcash/zcash-devtool?tab=readme-ov-file) 

Kayan aikin haɓaka na Zcash dandali ne na gwada abubuwa da Zcash. Masu haɓaka ne suka gina shi don masu haɓaka, domin gwaji da haɓaka sabbin ayyukan Zcash; kada a ɗauke shi a matsayin wanda ya shirya don amfani a samarwa. API ɗin layin umarni da wannan kayan aiki ke bayarwa na iya canzawa a kowane lokaci ba tare da sanarwa ba, kuma zai iya canzawa. KADA KU SANYA KUƊAƊE MASU YAWA A CIKIN WALLET ɗin da aka saka na zcash-devtool.

### Koyarwar bidiyo ta kayan aikin haɓaka na Zcash:
Kris Nuttycombe (@nuttycom) ya gabatar da wannan kayan aiki a lokacin ZconVI.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/5gvQF5oFT8E"
    title="zcash-devtool: kayan aikin haɓaka Zcash mai ayyuka da yawa tare da Kris Nuttycombe - ZconVI"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


---

Don samun jagorar mataki-mataki kan yadda za ku fara amfani da waɗannan kayan aikin software, duba [wannan jagorar](https://github.com/zcash/zcash-devtool/blob/main/doc/walkthrough.md). Tana bayyana cikakken yadda ake saita kayan aikin zcash devtool da yadda ake amfani da su. An tsara ta a matsayin jagora kan yadda za ku fara da yadda za ku ƙara ayyukanku ga kayan aikin.

## Farawa cikin sauri

An duba umarnin da ke ƙasa bisa ga zcash-devtool `main` (commit `5a26ee8`, Agusta 2026). Kayan aikin na iya canzawa ba tare da sanarwa ba, don haka ku yi amfani da `--help` a kowane umarni idan abin da ke nan bai yi daidai ba.

### Shigarwa

Babu fayilolin binary da aka riga aka gina. Ku shigar da [Rust](https://rustup.rs), sannan ku gina shi daga lambar tushe:

```bash
git clone https://github.com/zcash/zcash-devtool.git
cd zcash-devtool
cargo run --release -- --help
```

Misalan da ke ƙasa suna kiran fayil ɗin binary da aka gina, `target/release/zcash-devtool`. `cargo run --release -- ...` ma yana aiki haka.

### Ƙirƙirar wallet na testnet

Ku fara da testnet. Kuɗaɗen testnet (TAZ) ba su da ƙima.

```bash
zcash-devtool wallet -w ./my-wallet init --name demo -i ./my-wallet-identity.txt -n test
zcash-devtool wallet -w ./my-wallet sync
zcash-devtool wallet -w ./my-wallet balance
```

- `-w` ita ce kundin wallet. Tana zuwa bayan `wallet` kuma kafin ƙaramin umarni.
- `-i` fayil ne na sirrin [age](https://age-encryption.org). Ana ɓoye jumlolin dawowa da wallet na wallet ɗin a cikinsa, kuma ana ƙirƙirar fayil ɗin idan babu shi. Ku adana shi: `send`, `shield` da sauran umarnin kashe kuɗi suna buƙatar sa don buɗe seed ɗin.
- `-n` ita ce hanyar sadarwa: `test` ko `main`.
- `-s` yana zaɓar uwar garken wallet mai sauƙi. Tsohuwar zaɓin, `zecrocks`, tana haɗawa da uwar garken zec.rocks na hanyar sadarwar da aka zaɓa.
- Don dawo da wallet ɗin da ke akwai, ku yi amfani da `restore-mnemonic` maimakon `init`. Zai nemi jumlolin dawowa da wallet.

`balance` yana jera kowane pool dabam, har da Ironwood:

```
    Balance:   0.00000000 TAZ
     Sapling Spendable:   0.00000000 TAZ
     Orchard Spendable:   0.00000000 TAZ
    Ironwood Spendable:   0.00000000 TAZ
  Unshielded Spendable:   0.00000000 TAZ
```

Ku gudanar da `zcash-devtool wallet -w ./my-wallet list-addresses` don ganin adireshin haɗin gwiwa na wallet, sannan ku aika masa da kuɗin testnet daga [gidan rabon kudin gwaji](https://zechub.wiki/using-zcash/faucets).

Don mainnet, ku saka `-n main` ga `init`. Ku yi amfani da adadin da za ku iya jure asararsa kawai.

### Aika da sanya kariyar sirri

Adadin kuɗi ana ƙididdige su da zatoshi (1 ZEC = 100,000,000 zatoshi).

```bash
zcash-devtool wallet -w ./my-wallet send -i ./my-wallet-identity.txt \
  --address <recipient address> --value 100000 --memo "hello"
zcash-devtool wallet -w ./my-wallet shield -i ./my-wallet-identity.txt
```

`propose` yana nuna mu'amalar kudi da `send` zai ƙirƙira, ba tare da aikawa ba. `list-tx` da `list-unspent` suna nuna tarihin wallet da kimomin kuɗi na sirri.

Duk wani umarni da ke sadarwa da uwar garke yana karɓar `--connection tor` kuma, wanda ke bi da haɗin ta hanyar abokin ciniki na Tor da aka gina a ciki.

### Binciken adireshoshi, makullai da mu'amaloli

`inspect` yana warware bayanan Zcash ba tare da haɗin intanet ba: adireshoshi, makullai da mu'amaloli marasa sarrafawa. Ku ƙara `--lookup` don samo ƙarin bayani daga chain, kamar mu'amala ta amfani da ID ɗinta.

```
$ zcash-devtool inspect utest1h55y5z...
Zcash address
 - Network: testnet
 - Kind: Unified Address
 - Receivers:
   - Orchard (...)
   - Sapling (...)
   - Transparent P2PKH (...)
```

Ana aika kimomin kuɗi na sirri na Ironwood zuwa mai karɓa ɗaya na Orchard a cikin adireshin haɗin gwiwa, don haka adireshoshi ba su canza da NU6.3 ba.

### Gina mu'amaloli a matakai da PCZTs

PCZT (mu'amalar kudi ta Zcash da aka ƙirƙira a wani ɓangare) yana raba gina mu'amala zuwa matakai dabam-dabam: ƙirƙira, tabbatarwa, sa hannu da aikawa. Ana iya gudanar da kowane mataki a wata na'ura dabam, misali da mai sa hannu na kayan aiki kamar Keystone. Kowane umarnin `pczt` yana karanta PCZT daga fayil ko stdin, sannan ya rubuta shi zuwa fayil (`--output`) ko stdout, don haka ana iya haɗa matakan da bututu:

```bash
zcash-devtool pczt -w ./my-wallet create --address <recipient address> --value 100000 \
  | zcash-devtool pczt -w ./my-wallet prove -i ./my-wallet-identity.txt \
  | zcash-devtool pczt -w ./my-wallet sign -i ./my-wallet-identity.txt \
  | zcash-devtool pczt -w ./my-wallet send
```

`zcash-devtool pczt --help` yana jera sauran matakan, har da `inspect`, `redact`, `combine`, `extract` da `shield`.

### Matsar da kuɗi daga Orchard zuwa Ironwood

Tun daga NU6.3, kuɗaɗen Orchard za su iya matsawa zuwa adireshoshin wallet ɗin kansa kawai. Umarnin `migration` suna matsar da su zuwa Ironwood:

```bash
zcash-devtool migration -w ./my-wallet plan
zcash-devtool migration -w ./my-wallet commit -i ./my-wallet-identity.txt
zcash-devtool migration -w ./my-wallet status
zcash-devtool migration -w ./my-wallet advance
```

- `plan` yana nuna rarrabuwar kimomin kuɗi na sirri da jadawalin turawa, ba tare da sauya komai ba.
- `commit` yana gina mu'amalolin shiryawa na farko kuma ya sanya musu hannu tun da wuri. Ku ƙara `--external` don barin su ba tare da sa hannu ba, domin mai sa hannu na waje kamar Keystone ya sanya musu hannu.
- `status` yana nuna ci gaban ƙaura da mataki na gaba.
- `advance` yana tabbatar da mu'amala ta gaba wadda anchor ɗinta ya shirya.

Har yanzu ana gina umarnin ƙaura. `advance` yana tsayawa a mu'amala ta farko da ta shirya don watsawa, domin har yanzu ba a aiwatar da watsawa a cikin kayan aikin ba. Don amfanin yau da kullum, ku matsar da kuɗi da wallet mai tallafawa Ironwood. Duba [Rukunin ZEC masu kariya ta sirri](https://zechub.wiki/using-zcash/shielded-pools).


**Gargaɗin Tsaro:**
KADA KU YI AMFANI DA WANNAN A MUHALLIN AINIH!!!
Ba a rubuta manhajar da la'akari da tsaro ba. Duk da haka, tana da wasu abubuwa kamar rufaffen jumlolin dawowa da wallet waɗanda ya kamata su sa ta dace da gwaje-gwaje kaɗan, amma haɗarinku ne.

### Na ci gaba (koyarwar librustzcash )


[kalli bidiyo a nan](https://free2z.cash/uploadz/public/ZcashTutorial/librustzcash-a-rust-crates.mp4)
