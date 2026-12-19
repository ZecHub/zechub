<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Zcash Agent Skills: Yapay Zekâ Kodlama Ajanları için Güncel Zcash Bilgisi

[zcash-skills](https://github.com/zcashlabs/zcash-skills), [Zcash Labs](/zcash-organizations/zcash-labs) tarafından yayımlanan açık kaynaklı bir ajan becerileri koleksiyonudur. Bir beceri, yapay zekâ kodlama ajanının bir görev üzerinde çalışmadan önce okuduğu, yanında daha uzun başvuru notlarının bulunduğu bir `SKILL.md` dosyasıdır. Bu koleksiyonun var olma nedeni, çoğu modelin eski bir Zcash öğrenmiş olmasıdır: Kendi ifadesiyle, “”`zcashd` kullanımdan kaldırıldı, Orchard havuzu NU6.3 sürümünde kapatılarak yerini Ironwood'e bıraktı ve geliştirici yığını Zakura + lightwalletd/Zaino + `librustzcash`/`zakura-*` crate'lerinden oluşuyor.””

Bu sayfa, becerilerin neleri kapsadığını, nasıl kurulacağını ve onlara ne ölçüde güvenilebileceğini özetler. Kasım 2026'nın sonundaki depo durumunu izler (beceriler en son 26 Kasım 2026'da doğrulandı). Projenin [README](https://github.com/zcashlabs/zcash-skills#readme) dosyası başvuru kaynağıdır.

## Kısaca

- **İki grupta 14 beceri.** Sekizi genel beceriler (cüzdanlar, ödemeler, hafif istemciler, protokol kuralları, Zakura düğümü, zcash.js SDK'sı, Sprout geçişi ve uygun beceriyi seçen bir yönlendirici); altısı ise [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura) Regtest yığını içinde çalışmaya yöneliktir.
- **Klasörün tamamını kurun.** Beceriler birbirine bağlandığından yalnızca bazılarını kopyalamak yönlendirmeyi bozar.
- **Bilgiler tek bir tabloda izleniyor.** Sürüme ve tarihe bağlı iddialar [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md) içinde tutulur; bir denetleyici ve gecelik bir iş, beceri metninin bu bilgilerle çelişip çelişmediğini bildirir.
- **Güvenmeden önce tarihleri kontrol edin.** Beceri deposu, bilgilerini en son 26 Kasım 2026'da doğruladı ve artık NU7'in canlı olduğunu doğru biçimde kaydediyor. NU7, 6 Kasım 2026'da Mainnet'te 3.543.405. blokta etkinleşti (bkz. [NU7](/zcash-tech/nu7)). İmaj etiketleri ve paket sürümleri yine de değişebilir; blok yüksekliği veya sürümle ilgili bilgileri yeniden kontrol edin.
- **MIT lisanslıdır.** Varsayılan dal `add-initial-skills`'tir, `main` değildir.

## Beceriler

| Beceri | Kapsamı |
|:--|:--|
| `zcash` | Bir görev cüzdan, ödeme, hafif istemci, düğüm veya protokol sınırlarını aştığında ya da hangi katmanın sorumlu olduğu belirsiz olduğunda başlangıç noktası |
| `zcash-wallet` | Hesaplar, seed'ler, anahtarlar, görüntüleme anahtarları, Birleşik Adresler, alıcı seçimi ve ZIP 321 ödeme istekleri |
| `zcash-payments` | Ödemeleri oluşturma, imzalama, gönderme, yeniden deneme ve izleme: girdi seçimi, ZIP 317 ücretleri, memolar, sona erme, onay |
| `zcash-light-client` | Sıkıştırılmış blok eşitlemesi, doğum blokları, note keşfi, kriptografik taahhüt ağaçları, yeniden düzenlemeler ve lightwalletd ya da Zaino üzerinden cüzdan kurtarma |
| `zcash-protocol` | Konsensüs kuralları, ağ yükseltmesi etkinleştirme, işlem biçimleri (v5/v6), kanıt doğrulama ve düğüm doğrulaması |
| `zcashjs` | [`@zcashlabs/zcash.js`](/guides/zcash-js) SDK'sını Node.js üzerinde ve tarayıcılarda kullanma: Zincir sorguları, yerel cüzdanlar, gönderme, şeffaf havuzdan korumalı havuza aktarma, PCZT imzalama |
| `zakura` | [Zakura](/zcash-tech/zakura-node) tam düğümünü çalıştırma veya entegre etme: zcashd uyumluluk modu, budama ve anlık görüntüler, Regtest, deneysel P2P v2 yığını |
| `sprout-rescue` | Eski Sprout fonlarını zcashd'in geçiş aracıyla taşıma (`z_setmigration`, `z_getmigrationstatus`) ve şeffaf olarak açığa çıkma ödünleşimi (bkz. [Sprout](/zcash-tech/sprout)) |
| `ths` ve beş `ths-*` becerisi | Thus Spoke Zakura deposundaki değişiklikler: `ths` başlatıcısı, cüzdan sunucusu, gösterge paneli, canlı Docker doğrulaması ve sürümler |

`zcash-*` becerileri, projenin kullandığı düğüm veya kitaplıktan bağımsız çalışacak şekilde yazılmıştır. `ths-*` becerileri tek bir depoyu açıklar ve proje, ajanlara davranışlarını o deponun kendi `AGENTS.md` dosyası ve kaynak koduyla doğrulamalarını söyler.

Her beceri, bir ajanın yanlış yapma eğiliminde olduğu kuralları belirtir. Genel becerilerden birkaç örnek: Miktarları tam sayı zatoshi cinsinden tutun ve ZEC değerini yalnızca görüntüleme için biçimlendirin; zaman aşımına uğrayan bir gönderimi, körlemesine yeniden denenecek bir başarısızlık olarak değil, uzlaştırılması gereken bilinmeyen bir sonuç olarak ele alın; bilinmeyen bir `req-` parametresi içeren ZIP 321 isteğinin tamamı geçersizdir; ZIP 317'deki alışılmış ücret, bir cüzdan politikasıdır, konsensüs kuralı değildir.

## Kurulum

Depoyu klonlayın ve `skills/` klasörünün tamamını ajanınızın beceriler dizinine kopyalayın. README'de iki hedef dizin belirtiliyor:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Bunun yerine URL okuyan bir ajan kullanıyorsanız onu [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md) adresine yönlendirin. Bu kök dosya, becerileri tek tek yönlendirir; kendi başına bir beceri değil, bir giriş noktasıdır. Aynı beceri koleksiyonuna [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/) adresinden de göz atabilirsiniz.

Becerileri gerçek bir yığın üzerinde denemek için, atılabilir Regtest ortamı olan [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura)'i çalıştırın (düğüm, hafif cüzdan sunucusu, gösterge paneli, faucet ve geliştirme cüzdanı). Birkaç beceri bu ortam temel alınarak yazılmıştır. ZecHub'in [Thus Spoke Zakura sayfasındaki Akash](/guides/thus-spoke-zakura-akash) rehberi, ortamı barındırmanın bir yolunu gösterir.

## Bilgiler nasıl güncel tutuluyor

Yükseltme blok yükseklikleri, dal kimlikleri, imaj etiketleri ve paket sürümleri gibi zamanla geçerliliğini yitirebilen iddialar, her birinin değeri, “”doğrulandı”” tarihi ve kaynağıyla birlikte tek bir tabloda tutulur: `docs/versioned-facts.md`. `python3 docs/check-facts.py`, tabloyla çelişen beceri metinlerini bildirir; `--upstream` ayrıca tabloyu adı geçen üst kaynaklarla karşılaştırır. Gecelik değişiklik denetimi iş akışı, her iki tür uyumsuzlukta da başarısız olur. Denetleyici, 5 Kasım 2026'dan beri GitHub kaynaklarını yalnızca resmî Zcash kuruluşlarından kabul ediyor.

Bu yöntem, tabloyla çelişen beceri metinlerini yakalar; ancak ağın gerisinde kalmış bir tabloyu yakalamaz. Beceri deposu, bilgilerini en son 26 Kasım 2026'da doğruladı ve artık NU7'in Mainnet'te canlı olduğunu kaydediyor. Tablonun önceki anlık görüntülerinde NU7 hâlâ taslak olarak tanımlanıyor ve Thus Spoke Zakura düğüm imajı `zakuracore/zakura:1.7.0` sürümüne sabitleniyordu (Zakura o zamandan beri 1.8.x sürümünü yayımladı). Herhangi bir blok yüksekliği, sürüm veya yükseltmeyle ilgili bilgiye göre hareket etmeden önce [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) ve [Ağ Yükseltmeleri](/start-here/network-upgrades) sayfalarından ya da ZIP'lerden kontrol edin.

## Değerlendirmeler

Depoda, bilgi denetleyicisinden ayrı [ajan değerlendirmeleri](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) bulunur. Thus Spoke Zakura üzerinde, her biri dört inceleme ölçütü içeren üç kaynak araştırma görevi ve beceri seçmesi gereken on, seçmemesi gereken yedi yakın örnek olmak üzere on yedi yönlendirme isteği vardır. Her görev aynı sabitlenmiş kaynakta iki kez çalıştırılır: Bir kez aday becerilerle, bir kez beceriler olmadan; her ikisinde de model ayarları aynı olan, yeni ve salt okunur `codex exec` oturumları kullanılır. README bunu “”yerel otomatik çağırma testi değil, beceri yüklemeyi açıkça devre dışı bırakan bir deney”” olarak tanımlar: Beceriler yüklendikten sonra ajana yardımcı olup olmadıklarını ölçer, ajanın onları kendi başına bulup bulmadığını değil.

## Sınırlamalar

- **Bunlar bir spesifikasyon değil, rehber niteliğindedir.** Yetkili kaynaklar [protokol spesifikasyonu](https://zips.z.cash/protocol/protocol.pdf) ve [ZIP'ler](https://zips.z.cash) olmaya devam eder. Kök `SKILL.md`, ajanları bir taslak ZIP, cüzdan geleneği ve konsensüs kuralının farklı ağırlık taşıdığı konusunda uyarır.
- **Zaman içindeki bir anın görüntüsüdür.** Bilgiler tablosundaki “”doğrulandı”” tarihlerini okuyun. Bir sürüm için doğru olan beceri, sonraki ağ yükseltmesinden sonra yanlış olabilir.
- **Bilerek dar kapsamlıdır.** On dört becerinin altısı Thus Spoke Zakura için özeldir. Zebra, Zallet veya mobil SDK'lar üzerine kurulu projeler yalnızca genel becerilerden yararlanır.

## Geçmiş

`zcash-*` ve `ths-*` becerileri, [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) kaynağından temel alınmış ve güncel Thus Spoke Zakura kaynak koduna göre güncellenmiştir. Zcash Labs depoyu 30 Eylül 2026'da oluşturdu, ekim ayında `zcashjs` ve `sprout-rescue` becerilerini ekledi ve ShieldedScan gezgini becerisi için açık bir çekme isteği bulunuyor.

## İlgili Sayfalar

- [Zcash Labs](/zcash-organizations/zcash-labs): Becerilerin arkasındaki kuruluş, zcash.js ve Thus Spoke Zakura.
- [Zcash JS Geliştirici Rehberi](/guides/zcash-js): `zcashjs` becerisinin kapsadığı SDK.
- [Thus Spoke Zakura sayfası, Akash](/guides/thus-spoke-zakura-akash) üzerinde: `ths-*` becerilerinin açıkladığı Regtest yığınını barındırma.
- [Zakura Node](/zcash-tech/zakura-node): `zakura` becerisinin kapsadığı tam düğüm.
- [Geliştirici Kaynakları](/start-here/developer-resources): Zcash geliştirici araçlarının genel haritası.

## Kaynaklar

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (depo)
- [Beceri dizini sitesi](https://zcashlabs.github.io/zcash-skills/)
- [Sürümlü bilgiler tablosu](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Ajan değerlendirmeleri](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Son güncelleme:** Kasım 2026
