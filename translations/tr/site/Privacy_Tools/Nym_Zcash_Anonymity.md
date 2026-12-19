<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Nym Mixnet ile Zcash için Anonimlik

Zcash korumalı (shielded) havuzları; tutarları, gönderenleri ve alıcıları zincir üstünde (on-chain) gizler. Ancak bir cüzdan ile hafif istemci (light client) sunucusu arasındaki ağ yolunu gizlemez. Nym mixnet’i, eksik olan bu ağ katmanı korumasını sağlar. Nym’nın duyurusuna göre entegrasyon, üretim cüzdanlarında kullanıma sunulmuştur (Zingo, Zkool).

> **Kaynak:** [Nym, Zcash cüzdanlarına nasıl anonimlik kazandırıyor](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 Ekim 2026).

## Neler korunuyor

Nym, işlem paketlerini (genellikle 7–15 KB harcama verisi ve ZK kanıtları) Sphinx paketlerine dönüştürür ve mixnet üzerinden yönlendirir. Bu sayede:

- Gönderenin IP adresi hafif istemci sunucusundan gizlenir
- Trafik, diğer Nym trafiğiyle harmanlanır
- Varsayılan ayarlarda yaklaşık 17 bit entropi sağlar; belirtilen anonimlik kümesi 100.000 kullanıcının üzerindedir

Zingo v7’deki ödemeler ve fiyat istekleri varsayılan olarak bu yolu izler.

## Neler korunmuyor

Zincir eşitlemesi, nullifier sorguları, işlem getirme istekleri ve mempool trafiği şu anda normal indeksleyici bağlantısını kullanır. Karma paketlerin dışındaki cihaz düzeyindeki veya uygulama düzeyindeki meta veriler de Nym kapsamına girmez.

Tehdit modeliniz eşitleme trafiğinin gizlenmesini gerektiriyorsa yerel mixnet kullanan bir cüzdanı sistem düzeyinde NymVPN ile birlikte kullanın. Bkz. [Nym VPN](/guides/nym-vpn).

## Cüzdanlar

| Cüzdan | Durum | Notlar |
| --- | --- | --- |
| Zingo v7 | Kullanımda, varsayılan | `makers run-cli`, `nym-proxy` paketini içerir. Oturum çevrimdışı başlar; `--online`, `--remember-online` veya `--server` izin verir. |
| Zkool | Kullanımda | Yerel mixnet entegrasyonu. |
| Diğerleri | NymVPN üzerinden | Cüzdan trafiğini sistem düzeyindeki Mixnet modundan yönlendirin. |

Cüzdan düzeyindeki yolun kurulum ayrıntıları için bkz. [Zcash Cüzdan Trafiğini Nym Mixnet Üzerinden Yönlendirme](/guides/nym-mixnet-wallet-setup).

## Hız ödünleşimleri

| Rota | Göreli gecikme | Karıştırma | Not |
| --- | --- | --- | --- |
| Clearnet | 1× | Yok | Temel değer |
| Tor | ~3.7× | Yok (FIFO akışları) | Küresel bir hasım trafiği yine de ilişkilendirebilir |
| Nym mixnet | ~12.5× (yayın başına ~3.4 s) | Var | En yavaşıdır, ancak en güçlü korumayı sağlar |

Paylaşılan Nym kullanıcı tabanının büyümesi, anonimliği ek gecikme eklemekten daha etkili biçimde artırır.

## Uygulama katmanı hijyeni: nym-swizzle-zcash

Ağ katmanı koruması tek başına yeterli değildir. Kusursuz bir mixnet veya VPN kullanılsa bile hafif istemci sunucusu, uygulama katmanı örüntülerini gözlemleyerek oturumları ilişkilendirebilir:

- Devam noktasını zincirleme: İstemciler eşitlemeye tam olarak `previous end + 1` noktasından devam eder; bu nedenle sunucu, oturumları yalnızca blok yüksekliğine bakarak zincirleyebilir.
- Önce eşitleyip sonra gönderme: Cüzdanlar yayın yapmadan hemen önce eşitleme yapar; bu da sunucunun bir işlemi önceki eşitleme oturumuyla ilişkilendirmesine olanak tanır.

[`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) paketi, her iki sorunu da ele alan Zcash’e özgü bir hijyen politikası uygular. Genel `nym-swizzle` ilkellerini hafif istemciler için Zincir farkındalıklı bir politikada bir araya getirir.

### Nicemlenmiş eşitleme aralıkları

İstekler, gün uzunluğundaki hücrelerden oluşan ağ genelindeki bir ızgaraya genişletilir. Başlangıç aşağı yuvarlanır, bitiş ise yukarı yuvarlanır. Aralıklar deterministik, artan sırada ve ayrık olur. Yeniden düzenleme denetimleri, eşitlemeye tam olarak nereden devam edildiğini açığa çıkarmamak için genişletilmiş aralığın içinde kalır. Anonimlik gürültüden değil, çakışmadan (birçok cüzdanın aynı sınırları göndermesinden) kaynaklanır.

### Ayrıştırılmış yayınlar

İşlem gönderimleri, ZIP 318 transfer planlamasına uygun olarak üstel bir dağılımla geciktirilir (ortalama 144 blok ≈ 3 saat, üst sınır 576 blok ≈ 12 saat). Gecikmeler tipik süreç ömürlerini aştığından zamanlamalar kalıcı olarak saklanır. İşlem yalnızca gönderim anında, güncel zincir ucu temel alınarak oluşturulur. Eşitleme ve yayın için farklı sunucular kullanılmalıdır.

Paket `BlockSource` ve `TxBroadcaster` trait’lerini sunar, `wasm32-unknown-unknown` için derlenir ve kendine ait bir ağ yığını yoktur. API’nin tamamı ve örnekler için [Nym belgelerine](https://nym.com/docs/developers/swizzle/zcash) bakın.

## Kaynaklar

- [Nym, Zcash cüzdanlarına nasıl anonimlik kazandırıyor](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 Ekim 2026
- [nym-swizzle-zcash: Zcash Hafif İstemcileri için Hijyen Politikası](https://nym.com/docs/developers/swizzle/zcash) — Nym belgeleri
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Zcash Cüzdan Trafiğini Nym Mixnet Üzerinden Yönlendirme](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
