# Gudanar da Full Node a kan Raspberry Pi 4 (Zebra + Zallet)

*An sauya wannan jagora daga na asali bisa zcashd. zcashd ya kai ƙarshen tallafinsa na atomatik a ranar 18 ga Yuli, 2026, saboda haka yanzu wannan jagora yana amfani da **Zebra** (full node na yanzu, wanda Zcash Foundation ke kula da shi) da **Zallet** (wallet ɗin da aka gina domin maye gurbin wallet ɗin da ke cikin zcashd).*

## Abin da za ku koya
- Yadda ake saka da tsara Ubuntu Server 22.04+ (64-bit) a kan Raspberry Pi 4 don amfani ba tare da allo ba
- Yadda ake girka da gudanar da Zebra, ta hanyar Docker ko wani fayil na binary da aka riga aka gina
- Yadda ake girka, tsara, da fara amfani da Zallet, har da saitin ɓoye wallet
- Yadda za ku iya zaɓar ƙaura da saitin/wallet na zcashd da kuke da su zuwa Zallet

## Abin da ya canza daga tsohon jagora
Tsohon sigar wannan jagora ta bi matakan gina **zcashd** kai tsaye a kan Pi 4 — gini mai amfani da zare guda ɗaya wanda ya ɗauki sa’o’i 3–4 saboda Pi 4 ba shi da isasshen ƙwaƙwalwar ajiya don gini mai layi ɗaya (`-j$(nproc)`). Yanzu Zebra da Zallet duka suna samar da **fayilolin binary na ARM64 da hotunan Docker na hukuma da aka riga aka gina**, don haka a mafi yawan lokuta ba sai kun gina komai daga lambar tushe a kan Pi ɗin ba.

## Abubuwan da ake bukata
- Raspberry Pi 4 (ana ba da shawarar RAM 4 GB ko fiye)
- Katin microSD (32 GB+) don OS
- SSD/HDD na waje mai goyon bayan USB 3.0 — **Zebra na bukatar kusan 300 GB don bayanan Mainnet da aka adana**, kuma wannan sararin yana ƙaruwa da lokaci, don haka kada ku yi ƙoƙarin gudanar da shi da katin microSD kaɗai
- Kwamfuta mai ramin katin microSD (don rubuta hoton OS a katin)
- Haɗin Ethernet mai waya ko Wi-Fi
- Ƙwarewar asali ta amfani da layin umarni ta SSH

## Mataki na 1: Saka Ubuntu Server 22.04+ (64-bit)
Fayilolin binary da hotunan Docker da aka riga aka gina na Zebra da Zallet na bukatar **glibc 2.34+**, wanda ke nufin **Ubuntu Server 22.04 ko sabo da shi (64-bit/aarch64)**.

1. Saka Raspberry Pi Imager a babbar kwamfutarku.
2. Saka katin microSD.
3. Zaɓi **Other general-purpose OS → Ubuntu → Ubuntu Server 22.04 LTS (64-bit)** (ko sabo da shi).
4. Yi amfani da zaɓuɓɓukan ci-gaba na Imager (alamar gear) don saita sunan na’ura, kunna SSH, da shigar da bayanan Wi-Fi idan ana bukata, domin fara kunna na’urar ba tare da allo ba.
5. Rubuta hoton OS a katin, saka katin, sannan kunna Pi.
6. Haɗa ta SSH: `ssh <username>@<pi-hostname-or-ip>`

## Mataki na 2: Haɗa da saka ma’ajiyar bayanai ta waje
1. Haɗa SSD/HDD na waje ta USB 3.0.
2. Gano na’urar: `lsblk`
3. Yi format (idan sabuwa ce) sannan saka ta, misali a `/mnt/zcash-data`, ta amfani da tsarin `mkfs`/`fstab` na yau da kullum domin a riƙa sakata kai tsaye bayan sake kunna na’urar.

## Mataki na 3: Sabunta tsarin
```bash
sudo apt update && sudo apt full-upgrade -y
sudo reboot
```

## Mataki na 4: Girka da gudanar da Zebra
### Zaɓi na A — Docker (wanda aka ba da shawarar)
```bash
sudo apt install -y docker.io
sudo usermod -aG docker $USER   # log out/in after this
docker run -d \
  --name zebra \
  -p 8233:8233 \
  -v /mnt/zcash-data/zebra:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```
Duba ci gaba: `docker logs -f zebra`

### Zaɓi na B — Fayil na binary da aka riga aka gina ta cargo binstall
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source "$HOME/.cargo/env"
cargo install cargo-binstall
cargo binstall zebrad
zebrad start
```
Wannan yana girka fayil na binary na `aarch64` da aka riga aka gina — ba a bukatar gina shi.

**Game da lokacin daidaita bayanai:** Yi tsammanin zai ɗauki ɗan lokaci — ƙididdigar da aka fi ambata ta daidaitawar farko (kusan sa’o’i 2) ta samo asali ne daga na’urorin gwaji da CPU ɗinsu ya fi na Pi 4 ƙarfi, saboda haka ainihin lokacin daidaitawa a kan Pi 4 zai iya ɗaukar fiye da haka.

## Mataki na 5: Girka Zallet
A halin yanzu Zallet yana cikin **alpha** — ku yi tsammanin sauye-sauyen da za su iya karya aiki, kuma kada ku ɗauke shi a matsayin mafita ta ajiyar kuɗi da ta dace da amfani na gaske wajen adana makudan kuɗi tukuna.

### Zaɓi na A — Docker (wanda aka ba da shawarar)
```bash
docker pull zodlinc/zallet:latest
```
Wannan hoto yana goyon bayan ARM64 (ta hanyar gini bisa Nix) kuma yana aiki daga ƙaramin tsarin fayil marar shell — ku bayar da saituna da hanyoyin bayanai kai tsaye ta `--datadir` da wuraren ɗora kundin bayanai (duba Mataki na 6).

### Zaɓi na B — Gina daga lambar tushe
```bash
# Requires Rust 1.85+ (see Step 4B for rustup install)
sudo apt install -y clang libclang-dev protobuf-compiler
cargo install --locked --git https://github.com/zcash/wallet.git
```
Ba a buga crates na Zallet a crates.io a lokacin alpha tukuna, don haka girkawa kai tsaye daga git repo ita ce hanyar da ake tallafawa wadda ba ta amfani da Docker.

## Mataki na 6: Tsara Zallet
Ƙirƙiri `zallet.toml` a kundin bayanai da kuka zaɓa (misali `/mnt/zcash-data/zallet`):
```toml
[builder.limits]
[consensus]
network = "main"
[database]
[external]
[features]
as_of_version = "0.0.0"
[features.deprecated]
[features.experimental]
[indexer]
validator_address = "127.0.0.1:8232"   # Zebra's JSON-RPC endpoint
[keystore]
[note_management]
[rpc]
bind = ["127.0.0.1:SOMEPORT"]
```
Gyara `validator_address` idan Zebra yana aiki a wani host/port dabam, sannan tsara `validator_cookie_auth`/`validator_user`/`validator_password` a ƙarƙashin `[indexer]` domin su dace da tsarin tantancewa na RPC na Zebra.

**Kuna ƙaura daga zcashd?** Idan har yanzu kuna da tsohon `zcash.conf`:
```bash
zallet migrate-zcash-conf --datadir /path/to/old/zcashd/datadir -o /mnt/zcash-data/zallet/zallet.toml
```

## Mataki na 7: Saita ɓoye wallet
Zallet yana ɓoye dukkan kayan maɓallai ta amfani da `age`/`rage`:
```bash
cargo install rage
rage -p -o /mnt/zcash-data/zallet/encryption-identity.txt <(rage-keygen)
```
Wannan yana nuna maɓallin jama’a da kalmar sirri da aka ƙirƙira ta atomatik — **ku adana kalmar sirrin; ba za ku iya dawo da fayil ɗin identity ba tare da ita ba.**

## Mataki na 8: Fara wallet da kunna shi
```bash
zallet -d /mnt/zcash-data/zallet init-wallet-encryption
zallet -d /mnt/zcash-data/zallet generate-mnemonic
```
**Ku gudanar da `generate-mnemonic` sau ɗaya kawai** sai dai idan da gangan kuke son samun tushen kashe kuɗi masu zaman kansu da yawa.

```bash
zallet -d /mnt/zcash-data/zallet start
```

## Mataki na 9: Ƙaura da wallet ɗin zcashd da ake da shi (na zaɓi)
```bash
zallet -d /mnt/zcash-data/zallet migrate-zcashd-wallet --zcashd-datadir /path/to/old/zcashd/datadir
```
Wannan na bukatar kayan amfani na `db_dump` (wanda aka gina bisa Berkeley DB 6.2.23) — daga girka shi a tsarin ko gina zcashd daga lambar tushe a gida. Idan ba ku da zcashd a girke kuma, wannan ne matakin ƙaura guda da ba a iya kammalawa da kansa gaba ɗaya a cikin Zallet tukuna.

## Mataki na 10: Tabbatar da komai yana aiki
```bash
zallet -d /mnt/zcash-data/zallet help
```
Tabbatar da wallet yana amsawa, sannan bayan Zebra ya gama daidaita bayanai, ku tabbatar ma’aunin kuɗi/adireshoshin sun yi daidai da abin da ake tsammani.

## Gyara matsaloli
- **Matsalolin gini/aiki na Zebra a ARM:** Idan kuna gina shi daga lambar tushe, ku girka kayan aikin gina manhajar ARM na Rust — gudanar da kayan aikin gini na x86_64 a kan na’urar ARM zai kasance a hankali sosai, kamar yadda takardun bayanan Zebra suka bayyana.
- **Ma’ajiyar bayanai na cika:** Girman Zebra na kusan 300 GB yana ci gaba da ƙaruwa — ku tanadi ƙarin sarari.
- **Kurakuran izinin Docker:** Ku fita sannan ku sake shiga bayan ƙara mai amfani da ku cikin rukunin `docker`, ko ku yi amfani da `sudo` na ɗan lokaci.
- **Kwantena na Zallet ba shi da shell:** An tsara hoton `zodlinc/zallet` na hukuma ne daga tushe — koyaushe ku bayar da `--datadir` kai tsaye sannan ku ɗora kundin bayananku a matsayin volume.

## Bayanan kayan aiki idan aka kwatanta da tsohon jagorar zcashd
Zebra da Zallet yawanci ba sa ɗora wa CPU aiki sosai yayin saitawa idan aka kwatanta da gina zcashd, domin kuna gudanar da fayilolin binary/kantena da aka riga aka gina ne. RAM 4 GB wuri ne mai kyau na farawa; ku sa ido ta `htop` kuma ku yi la’akari da nau’in Pi 4 mai 8 GB idan kun lura da yawan musayar ƙwaƙwalwa.

## Ƙarin albarkatu
- [Zebra Book](https://zebra.zfnd.org) — takardun bayanai na hukuma na Zebra
- [Zallet Book](https://zcash.github.io/zallet/) — takardun bayanai na hukuma na Zallet
- [zcashd Sanarwar End-of-Support](https://z.cash/support/zcashd-deprecation)

---

*Idan wannan jagora ya amfane ku, ku yi la’akari da tallafa wa ZecHub: [saka adireshin karbar kudi na Mai kariya ta sirri don gudummawar ZecHub na yanzu daga zechub.wiki/donation — ba a saka shi a nan ba domin ban iya tabbatar da ko har yanzu na yanzu ne ba].*
