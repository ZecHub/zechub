<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Düzenle"/>
</a>

# Zallet

Zallet, Rust ile yazılmış bir tam düğüm (full-node) Zcash cüzdanıdır. Eskiden `zcashd` içine gömülü olan cüzdanın yerini alır. `zcashd`, 18 Temmuz 2026'da 3417100 blok yüksekliğinde Desteğin Sonu nedeniyle durduktan sonra konsensüs ve cüzdan görevleri ayrıldı: Zinciri **Zebra** veya **Zakura** doğrular, anahtarları tutan, note'ları tarayan ve cüzdan JSON-RPC'sini sunan ise **Zallet** olur.

Zallet şu anda **beta** aşamasındadır. Tam olarak incelenmemiştir. Kırıcı değişiklikler cüzdanı silip yeniden oluşturmanızı gerektirebilir. [The Zallet Book](https://zcash.github.io/zallet/) içindeki güvenlik uyarılarını okumadan, ZEC yüklü miktarları için bunu üretim ortamında saklama çözümü olarak kullanmayın.

---

## Kısaca

- Zallet, **tam düğüm RPC cüzdanıdır**; mobil hafif cüzdan veya konsensüs düğümü değildir.
- `zcashd`'in cüzdan kısmının yerini alır. Düğüm kısmı [Zebra](/zcash-tech/zebra-full-node) veya [Zakura](/zcash-tech/zakura-node)'tir.
- **Rust** ile yazılmıştır, MIT / Apache-2.0 çift lisanslıdır ve [zcash/zallet](https://github.com/zcash/zallet) deposunda bakımı yapılır.
- Yayımlanan en son sürüm: **v0.1.0-beta.4** (2 Kasım 2026). [NU7](NU7.md) sürümünü takip eder ve `zebrad` **7.0.0 veya üzerini** gerektirir.
- Zincir verilerini tek bir arka uç olan zebra üzerinden okur: aynı ana bilgisayardaki bir `zebrad`'ün durum dizinine karşı `ReadStateService` ve ayrıca Zebra JSON-RPC'si. Zaino arka ucu v0.1.0-beta.4 sürümünde kaldırıldı.
- **zcashd uyumlu JSON-RPC** alt kümesi sunar. Bazı yöntemler değişti; bazıları bilerek çıkarıldı.
- Anahtar materyali her zaman **age** ile şifrelenir. İşlem geçmişi, adresler ve görüntüleme anahtarları `wallet.db` içinde açık metin olarak tutulur.
- Tek bir imzalı arşivde iki ikili dosya sunar: `zallet` (başlatıcı) ve `zallet-zebra`. Cüzdan eşitleme için yalnızca **Linux** kullanılabilir: macOS veya Windows üzerinde henüz hiçbir Zincir arka ucu çalışmaz.
- `zallet backup` (beta.4'te eklendi), çalışan veya durmuş bir cüzdanın tutarlı anlık görüntüsünü alır.
- Resmî belgeler: [The Zallet Book](https://zcash.github.io/zallet/).

---

## Zallet neden var?

`zcashd`, Bitcoin Core'dan türetilmiş bir konsensüs düğümünü ve cüzdanı tek bir süreçte bir araya getiriyordu. Bu tasarım artık yok.

| Rol | Eski yapı | Mevcut yapı |
|------|-----------|---------------|
| Konsensüs / P2P | `zcashd` | Zebra (`zebrad`) veya Zakura |
| Cüzdan / anahtarlar / bakiyeler | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| Hafif istemci indeksleyicisi | `lightwalletd` | Zaino veya `lightwalletd` |

Cüzdanı düğümden ayırmak şu anlama gelir:

- Anahtarları taşımadan düğüm yazılımını değiştirebilirsiniz (Zebra veya Zakura).
- Cüzdan taraması ve harcama yetkisi, ayrı olarak kilitlenebilen bir süreçte tutulur.
- RPC davranışı, `zcashd` tuhaflıklarına bağlı kalmak yerine ZIP 32 hesapları, Birleşik Adresler ve PCZT'lere doğru evrilebilir.

Zallet, daha önce `zcashd`'i sıcak cüzdan, borsa arka ucu, faucet veya madencilik ödeme cüzdanı olarak çalıştıran operatörler için tasarlanmış cüzdandır.

---

## Durum

Zallet **beta** aşamasındadır. Zallet v0.1.0-beta.2 (28 Temmuz 2026), [Zcash Topluluk Forumu cüzdan takipçisinde Ironwood özellikli olarak listelenmiştir](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557). Ne bu takipçi ne de Zallet Book, NU7'ten bahseder.

Uygulamada bunun anlamı:

- Herhangi bir beta sürümünde kırıcı değişiklikler yapılabilir. Veri dizinini silip baştan başlamanız gerekebilir.
- `zcashd` cüzdan RPC'lerinin tümü taşınmış değildir.
- Taşınan bazı yöntemlerin davranışları `zcashd`'ten farklıdır. Entegrasyonlar [değişen-davranışlar sayfasını](https://zcash.github.io/zallet/zcashd/json_rpc.html) okumalıdır.
- Crate'ler geliştirme aşamasındadır ve tam olarak incelenmemiştir.
- Zallet bir **Rust kütüphanesi değildir**. Kütüphane olarak kullanmanıza bağlı kalmanız durumunda hiçbir garanti verilmez.

Geri bildirimleri [GitHub sorunlarına](https://github.com/zcash/zallet/issues/new) veya [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) üzerindeki `#wallet-dev` kanalına iletebilirsiniz.

Amaçlanan RPC arayüzü hazır olduğunda daha sonra kararlı bir aşamaya geçilmesi planlanıyor. Bu aşamada çağıranların, belgelenmiş davranış farklılıkları da dahil olmak üzere Zallet’in yöntemlerine geçmesi beklenecek.

---

## Mimari

Zallet, her Zincir arka ucunun kendi bağımlılık grafiğini izleyebilmesi için Cargo çalışma alanlarına bölünmüştür. v0.1.0-beta.4 sürümünden itibaren yalnızca zebra arka ucu sunulur.

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

Her iki ikili dosya da aynı `wallet.db`'i açar. v0.1.0-beta.3'e kadar bir `zallet-zaino` arka ucu da vardı. `zallet.toml` dosyanız `backend = "zaino"` diyorsa bunu `backend = "zebra"` olarak değiştirin. Cüzdan veritabanının taşınması gerekmez; veri dizinindeki eski `zaino` klasörü silinebilir.

Zebra arka ucu, `zebrad`'in durum veritabanını doğrudan okur. Bu nedenle `indexer` özelliğiyle derlenmiş bir `zebrad` ve onun durum dizininin **aynı ana bilgisayarda** olması gerekir. Bir kapsayıcıdaki Zallet'ün ağ üzerinden başka bir kapsayıcıdaki `zebrad` ile konuşması, yalnızca ağ kullanan bir arka uç eklenene kadar desteklenen bir kurulum değildir ([zallet#900](https://github.com/zcash/zallet/pull/900)).

Tipik dağıtım:

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet bir **tam düğüm cüzdanıdır**: yerel bir doğrulayıcı düğüm bekler. Hafif istemci değildir. Hafif cüzdanlar ve kompakt blok sunucuları için [Zaino](/zcash-tech/zaino) ve [Hafif Cüzdan Düğümleri](/zcash-tech/lightwallet-nodes) sayfalarına bakın.

Zcash Foundation’in [Z3](https://github.com/ZcashFoundation/z3) compose yığını, Zebra ile Zallet'i birlikte çalıştırır; harici hafif istemciler için isteğe bağlı bağımsız Zaino de sunar. Sabitlenmiş imajları NU7 ve Zallet beta.4'ten öncesine aittir: kullanmadan önce [Z3 Yığını](Z3_Stack.md) sayfasına bakın.

---

## Hesaplar, adresler ve anahtarlar

Zallet, `zcashd`'ün tek örtük hesabı yerine ZIP 32 hesap yapısı üzerine kuruludur.

- Bir cüzdanda **birden fazla BIP 39 anımsatıcı ifade** bulunabilir. Her ifade, **tohum parmak izi** (`zip32seedfp1…`) ile tanımlanan bağımsız bir harcama köküdür.
- **Hesaplar**, bir tohumdan ZIP 32 hesap diziniyle türetilir. Tek bir Zallet örneği içinde ayrıca yerel bir **UUID**'leri olur. Bir hesabın taşınabilir kimliği `(seedfp, account index)`'dir.
- Adresler, `z_getaddressforaccount` ile oluşturulan **ZIP 316 Birleşik Adresler**dir. Bir hesapta çok sayıda farklılaştırılmış adres olabilir; korumalı alıcılar zincir üstünde birbirine bağlanamaz.
- İçe aktarılan harcama anahtarları (`z_importkey`) ve yalnızca izleme amaçlı adresler (`z_importaddress`), hiçbir anımsatıcı ifadenin kapsamadığı UUID hesaplarına dönüşür.
- Görüntüleme anahtarları dışa ve içe aktarılabilir (`z_exportviewingkey`, `z_importviewingkey`); buna birleşik tam görüntüleme anahtarları ve gelen görüntüleme anahtarları da dahildir.

`getnewaddress` uygulanmamıştır. `z_getnewaccount` ve `z_getaddressforaccount` kullanın.

`keystore.require_backup` açıksa (`zcashd`'in `walletrequirebackup` biçimine taşınmış hâli), Zallet yedeği doğrulanmamış bir anımsatıcı ifadeden yeni harcama yetkisi türetmeyi reddeder.

---

## Şifreleme ve yedekler

Anahtar materyali **her zaman** şifrelenir. Şifrelenmemiş kip ve `encryptwallet` RPC'si yoktur — bu `zcashd` yöntemi hiçbir zaman tam olarak desteklenmemiştir.

- Kurulum bir **age** kimliği oluşturur; varsayılan yolu `{datadir}/encryption-identity.txt`'tir.
- Anımsatıcı ifadeler ve içe aktarılan harcama anahtarları, `wallet.db` içinde age şifreli metinleri olarak saklanır.
- Veritabanının geri kalanı **şifrelenmez**. Dosyayı ele geçiren biri geçmişi, adresleri ve görüntüleme anahtarlarını okuyabilir.
- Kimlik, parola ifadesiyle sarılabilir (`generate-encryption-identity -p`). Kilidi `walletpassphrase` RPC'siyle açın; `walletlock` ile kilitleyin.
- Kimlik dosyasını veya parola ifadesini kaybederseniz harcama anahtarları kurtarılamaz. Kimliği, her anımsatıcı ifadeyi ve sakladığınız `wallet.db` kopyalarını (ayrı olarak, şifrelenmiş biçimde) yedekleyin.

Zallet çalışırken `wallet.db`'i elle kopyalamak güvenli bir yedekleme yöntemi değildir: SQLite tutarsız hâle gelebilir. v0.1.0-beta.4'ten itibaren [`backup` komutunu](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md) kullanın:

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

Bu komut, çalışan veya durmuş bir cüzdanın işlem tutarlılığı olan ve bütünlüğü denetlenmiş bir anlık görüntüsünü yazar. Bir dizin verirseniz dosyanın adını `zallet-wallet-backup-<UTC time>.db` koyar ve mevcut bir dosyanın üzerine asla yazmaz. Sürekli cüzdan yazma işlemleri (örneğin ilk eşitleme sırasında) kopyalamayı tekrar tekrar başlatırsa 10 dakika sonra yüksek sesle vazgeçer: daha sonra yeniden deneyin veya önce cüzdanı durdurun. Yedek, age kimlik dosyasını **içermez**. Bu dosyayı bir kez yedekleyin ve veritabanı yedeklerinden ayrı saklayın; çünkü her ikisine de sahip olan biri anahtarların şifresini çözebilir.

---

## JSON-RPC

Zallet, HTTP üzerinden Temel kimlik doğrulamasıyla `zcashd` cüzdan RPC'lerinin bir alt kümesini uygular. Yerel döngü adresine bağlayın. Uzaktan erişimde şifrelenmiş bir tünel kullanın. `rpc.allow_insecure_remote_bind` vardır ve güvenli değildir.

`zcashd`'ten başlıca farkları:

- `getwalletinfo` üzerindeki bakiye alanları boştur. `z_getbalances`, `z_getbalanceforaccount` ve `z_gettotalbalance` kullanın.
- Ücretler **ZIP 317** standardını izler. `settxfee` yoktur.
- Harcama oluşturma süreci **PCZT**'lere (Kısmen Oluşturulmuş Zcash İşlemler, ZIP 374) geçiyor. PCZT RPC'leri beta serisinde eklendi.
- Cüzdan geride kalan blokları eşitlerken veya bir Zincir yeniden düzenlenmesinden kurtulurken küresel bir **eşitleme kilidi**, bakiye ve harcama RPC'lerini engeller (`ClientInInitialDownload` / `ForbiddenBySafeMode`).

Bilerek çıkarılan yöntemler arasında `createrawtransaction`, `fundrawtransaction`, `getnewaddress`, `getrawchangeaddress`, `keypoolrefill`, `importwallet` ve `encryptwallet` bulunur. Bunların yerini alan yöntemler [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) içinde listelenmiştir.

---

## Gereksinimler ve bilinen sorunlar

[Zebra kitabının Zallet](https://zebra.zfnd.org/user/zallet.html) sayfasına göre:

- **Sürümleri eşleştirin.** Zallet 0.1.0-beta.3, Zebra 6.x'in yazdığı 28. veritabanı biçimini okur. Zebra 7.0.0, 29. biçimini yazar; bu nedenle beta.3'ün `zebra` arka ucu durumunu okuyamaz (Zebra yükseltme kılavuzunda `zaino` arka ucunun etkilenmediği belirtilir). NU7, Zebra 7.0.0 veya üzerini gerektirir. Bu nedenle ikisinden birini yükseltmeden önce desteklenen Zebra sürümü için Zallet sürüm notlarını kontrol edin.
- **Aynı makine.** Zallet, zebrad'in önbellek dizinini doğrudan okur; bu nedenle zebrad ile aynı makinede çalışmalıdır. Uzak arka uç yalnızca bir öneridir ([zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)).
- **İndeksleyici derlemesi.** zebrad, `indexer` özelliğiyle derlenmelidir. Sürüm ikili dosyaları ve yayımlanmış Docker imajları bu özelliği içermez. Bu özellik olmadan Zallet başlar ama boş bir harcama işlemi dizinini okur.
- **İndeksleyiciyi gizli tutun.** İndeksleyicinin gRPC hizmetinde kimlik doğrulama yoktur. Yerel döngü adresine bağlayın (kitapta 127.0.0.1:8230, JSON-RPC içinse 127.0.0.1:8232 kullanılır).
- **Arka uçlar.** Kitaba göre beta.3'ten sonraki sürümden itibaren Zebra, Zallet'in tek Zincir arka ucudur. Aşağıda açıklanan Zaino arka ucu beta.3 ve önceki sürümler için geçerlidir.

---

## Başlarken

Resmî kurulum seçenekleri (Debian paketleri, Docker, sürüm ikili dosyaları) [kurulum kılavuzunda](https://zcash.github.io/zallet/guide/installation/index.html) yer alır. Sürüm arşivlerinin adları `zallet-v<version>-linux-<amd64|arm64>.tar.gz` biçimindedir ve `zallet` ile `zallet-zebra` içerir. Docker imajları `zodlinc/zallet` olarak yayımlanır.

Yeni bir cüzdan için temel akış:

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

`[indexer]`'i `validator_address` ile yerel `zebrad` JSON-RPC uç noktasına yönlendirin. Bu seçenek gereklidir ve varsayılan olarak localhost'u kullanmaz. Zebra arka ucunun ayrıca `[indexer.read_state_service]` ve `indexer` özelliğiyle derlenmiş, `zebrad` 7.0.0 veya üzeri sürüm gerekir. Bu sürümün durum dizini aynı ana bilgisayarda olmalıdır; böylece Zallet Zincir durumunu doğrudan okuyabilir. `indexer.db_path` yalnızca kaldırılmış olan Zaino arka ucunu yapılandırmıştı: artık bir uyarıyla birlikte yok sayılır.

Yeniden üretilebilir imajlar [StageX](https://codeberg.org/stagex/stagex/) (Docker 25+, containerd imaj deposu, GNU Make) ile oluşturulabilir.

---

## zcashd'den geçiş

Bakiyeleri doğrulayıp geri yüklemeyi denediğinizi teyit edene kadar eski `zcashd` veri dizinini saklayın.

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` yalnızca `zcashd-import` özelliğiyle derlenen sürümlerde bulunur. `wallet.dat`'i okumak için `zcashd`'in kullandığı **Berkeley DB 6.2** sürümünden `db_dump` gerekir.

Operatörler için adım adım notlar: [Geçiş Kılavuzu: zcashd'den Zebrad/Zallet'e](/guides/migration-guide-zcashd-to-zebrad-zallet).

---

## Zallet'in diğer yazılımlarla ilişkisi

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| Nedir? | Tam düğüm RPC cüzdanı | Korumalı kullanımı önceleyen cüzdan sunucusu | Son kullanıcı cüzdanları | Konsensüs düğümü | İndeksleyici / lightwalletd'in yerini alan yazılım |
| Yerini aldığı | `zcashd` cüzdanı | Doğrudan kullanılabilen bir `zcashd` kopyası değildir | Mobil/masaüstü uygulamalar | `zcashd` düğümü | `lightwalletd` |
| Yerel düğüm gerekir mi? | Evet | Evet (varsayılan olarak Zebra) | Hayır (hafif istemci) | Düğümün kendisidir | Evet |
| zcashd RPC uyumluluğu | Uyumlu kullanım için tasarlandı | Yalnızca seçilmiş küçük bir alt küme | Uygulanamaz | Kısmi / Zakura uyumluluk kipi | Farklı API |
| Saklama modeli | Operatör anahtarları `wallet.db` içinde tutar | Tohumdan kurtarılabilen sunucu | Kullanıcının cihazındaki anahtarlar | Cüzdan yok | Anahtar yok |

Zallet ile **zecd** ikisi de Zebra önünde çalışabilir. Zallet'i, `z_*` cüzdan arayüzüne ve `wallet.dat`'den geçiş yoluna ihtiyaç duyduğunuzda seçin. Korumalı kullanımı önceleyen ve özellikle bir `zcashd` kopyası olmayan bir sunucu istiyorsanız zecd'i seçin.

[zallet.io](https://www.zallet.io/) adresinde aynı adı kullanan ayrı bir tüketici ürünü vardır. Bu uygulama bu proje değildir.

---

## İlgili sayfalar

- [Tam Düğümler](/zcash-tech/full-nodes) — Zebra, Zakura ve kullanımdan kaldırılmış `zcashd` düğümü
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node) — düğümün varsayılan arka ucunun okuduğu Zallet
- [Zakura Düğümü](/zcash-tech/zakura-node) — alternatif doğrulayıcı düğüm
- [Zaino](/zcash-tech/zaino) — indeksleyici ve hafif istemci sunucusu (beta.4'ten itibaren artık Zallet arka ucu değildir)
- [Z3 Yığını](Z3_Stack.md) — Zebra + Zallet compose yığını
- [zecd](/zcash-tech/zecd) — librustzcash üzerinde başka bir cüzdan sunucusu tasarımı
- [ZcashCüzdan Eşitleme](/zcash-tech/zcash-wallet-syncing) — korumalı cüzdanların Zinciri nasıl taradığı
- [Görüntüleme Anahtarları](/zcash-tech/viewing-keys)

## Kaynaklar

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet, GitHub](https://github.com/zcash/zallet) üzerinde
- [Sürümler](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 değişiklik günlüğü](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC davranış değişiklikleri](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub geçiş kılavuzu](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi kılavuzu (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose yığını)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
