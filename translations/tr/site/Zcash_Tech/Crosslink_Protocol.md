<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>

# Crosslink Protokolü

Crosslink, Zcash konsensüsünün (consensus) bir sonraki aşaması için önerilen bir tasarımdır: İş Kanıtı (Proof-of-Work, PoW) ve Hisse Kanıtının (Proof-of-Stake, PoS) hibritidir. Madenciler blok üretmeye devam eder ve staking yapmış doğrulayıcılardan oluşan bir grup, blokları kesinleştiren ikinci bir katman ekler. Shielded Labs tarafından geliştirilmektedir.

> **Durum:** Crosslink bir öneridir. Zcash ana ağında etkin değildir ve önce Zcash'in standart yönetişim sürecinden geçmesi gerekir. Bugün herkese açık bir test ağı olan Shielded Labs'in Feature Net üzerinde çalışır.

## Kısaca

| | |
|---|---|
| **Nedir** | PoW'u Bizans Hata Toleransı (Byzantine Fault Tolerance, BFT) protokolüyle birleştiren hibrit bir PoW/PoS tasarımı |
| **Ana güvence** | PoW veya PoS'tan biri güvenli kaldığı sürece güvence altına alınmış kesinlik |
| **İki defter** | Kesinleşmiş bir defter (`LOG_fin`) ve düşük gecikmeli bir defter (`LOG_ba`) |
| **Emniyet önlemi** | Kesinlik çok geride kalırsa Güvenlik Modu ekonomik faaliyeti duraklatır |
| **Ödül dağılımı (mevcut öneri)** | %40 madenciler / %40 PoS (%36 staking yapanlar, %4 finalizer'lar) / %20 Dev Fund |
| **Kim geliştiriyor** | Shielded Labs, ZODL gibi ortaklarla birlikte |
| **Nerede çalışıyor** | Crosslink Feature Net (test ağı) |

## Neden hibrit bir tasarım

- **Madencilik donanımına daha az bağımlılık.** Staking, yalnızca uzmanlaşmış ASIC operatörleri yerine daha fazla coin sahibinin ağın güvenliğine katkı sağlamasına izin verir.
- **Daha güçlü güvenlik.** Staking yapmış doğrulayıcılar, Zincir yeniden düzenlemelerine ve %51 saldırılarına karşı koruma ekler.
- **Daha düşük enerji kullanımı.** Güvenliğin bir bölümü hesaplamadan stake'e taşınır.
- **Kademeli bir yol.** Hibrit yapı, saf PoS'a doğru ilk adımdır. Madencilik ve staking'in bir arada var olmasını sağlar; doğrulayıcı stake'i ve güven arttıkça riski sınırlar. Ethereum üretimde benzer bir yaklaşım kullanmıştır.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Nasıl çalışır

Crosslink, Zcash'e aynı Zincirin iki görünümünü sunar:

- **Kesinleşmiş defter (`LOG_fin`).** Bir blok buna girdiğinde, BFT protokolü veya PoW Zinciri güvenli kaldığı sürece geri alınmaz. Ağ bölünmeleri sırasında bile çalışmaya devam eder; eşdeğer onaylar için mevcut Zcash blokzincirinin gecikmesinin iki katından biraz daha fazla gecikmeye sahiptir.
- **Düşük gecikmeli defter (`LOG_ba`).** Hızlı görünüm. Kesinleşmiş defteri en fazla *L* blok uzatır ve güvenliği ile gecikmesi bugün Zcash'inkinden daha kötü değildir. Basitleştirilmiş Crosslink 2* tasarımında bir PoW Zinciridir.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer'lar.** Finalizer adı verilen doğrulayıcılar, stake edilmiş ZEC temelinde blokları onaylar. Staking yapanlar coin'leri bir finalizer'a devreder ve en fazla stake'e sahip finalizer'lar blokları kesinleştirmek için oy verir. Eski belgelerde bunlara noter denir. Erken aşamalarda sabit bir küme kullanılır, sonraki aşamalarda ise stake ile seçilirler.

**Crosslink 2.** Bu basitleştirilmiş tasarım, BFT önericilerini madencilerle birleştirir. Bu, daha az yapısal değişiklik anlamına gelir ve prototiplemeyi ve dağıtımı kolaylaştıran “kukla” bir BFT katmanına izin verir.

### Güvenlik Modu

Kesinleşmiş defter, düşük gecikmeli defterin *L* bloktan fazla gerisinde kalırsa Crosslink **Güvenlik Moduna** girer. PoW blok üretimi devam eder; dolayısıyla temel güvenlik korunur, ancak kesinlik yetişene kadar ekonomik faaliyet duraklar. Bu, hızlı defterin kesin olanın çok önüne geçmesine karşı koruma sağlar ve büyük bir saldırı gibi olağanüstü olaylardan kurtarmayı destekler.

## Bir benzetme

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Bir kargo hizmeti, tek bir teslimat için iki belge düzenler. **Takip taraması** hızla görünür ve ara sıra düzeltilir. **İmzalı teslim makbuzu** daha sonra gelir; ancak mevcut olduğunda hiç kimse buna itiraz etmez. Düşük gecikmeli defter taramadır, kesinleşmiş defter ise makbuzdur. Güvenlik Modu, imzalı makbuzların gelmesi durduğunda deponun yalnızca taramalara dayanarak ödeme yapmayı reddetmesidir.

## Crosslink'ün durumu

Crosslink hâlâ bir öneridir. Shielded Labs'in [Crosslink SSS'si](https://shieldedlabs.net/crosslink-faq/), ana ağda etkinleşebilmesi için “standart Zcash yönetişim sürecinden geçmesi gerekeceğini” belirtir.

Bugün mevcut olan şey **Feature Net**'dir: Shielded Labs tarafından işletilen, herkesin madencilik yapabildiği, staking yapabildiği ve bir finalizer çalıştırabildiği, kendi cTAZ test coin'ine sahip bir test ağıdır. 1 Ekim 2026'da yayımlanan [Sürüm 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), sade iş kanıtı olarak başladı ve Crosslink'i aşamalar hâlinde etkinleştirdi: blok 20.736'dan itibaren staking, blok 34.560'ta alınan ilk finalizer listesi ve blok 36.288'den itibaren BFT kesinliği. Sonraki sürümler aynı ağı yükseltir: PoW yüksekliği 55.296'da [sürüm 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15), 165.000 yüksekliğinde [sürüm 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Kasım 2026) ve 189.000 blokta [sürüm 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Kasım 2026). [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 Kasım), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Aralık), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Aralık) ve [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Aralık 2026) sürümleri, yeni yükseltme yüksekliği olmadan aynı ağda takip etti; her biri kendisinden önceki sürümdeki düğümlerle iletişim kurabilir. Sürüm 22, ilk başlatıldığında düğümün veritabanını yükseltir; bu nedenle güncellemeden önce yedek alın. Yaklaşık 7 Ocak 2027'de, 342.376 blokta durur. [sürüm 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) ile başlayarak her sürüm, yayımlandıktan iki hafta sonra çalışmayı durdurur; bu nedenle her zaman [en son sürümü](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) çalıştırın.

Bu sayfadaki birkaç konu, yazıldığı zamandan beri değişti:

- **Burada noter olarak adlandırılan rol, Shielded Labs yazılımında ve sürüm notlarında finalizer olarak adlandırılır.** Staking yapanlar coin'leri bir finalizer'a devreder ve en fazla stake'e sahip finalizer'lar blokları kesinleştirmek için oy verir.
- **Kod taşındı.** zebra-crosslink deposu 12 Kasım 2026'da kullanımdan kaldırıldı. Feature Net sürümleri [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases) üzerinden gelir ve tasarım [Crosslink kitabında](https://shieldedlabs.github.io/crosslink_book/) açıklanmıştır.
- **Staking, Ironwood havuzunu kullanır.** [Crosslink SSS'si](https://shieldedlabs.net/crosslink-faq/) hâlâ sahiplerin Orchard üzerinden staking yaptığını söyler; ancak Orchard, [Ironwood](/zcash-tech/ironwood) etkinleştirildiğinden beri yalnızca harcama amaçlıdır ve Shielded Labs, staking'in artık Ironwood üzerinden yapıldığını doğrulamıştır. Staking yapanlar yalnızca 10'un kuvvetlerine yuvarlanmış stake miktarlarını açıklar.
- **Ödül dağılımı mevcut öneride sabittir,** zaman içinde aşamalı olarak uygulanmaz: madencilere %40, hisse kanıtı ödüllerine %40 (staking yapanlar ve finalizer'lar arasında %90/%10 olarak bölünür; yani %36 ve %4) ve Dev Fund'a %20. Yeni coin oluşturulmaz.
- **Kesinlik zamanlamasına karar verilmemiştir.** 10 blok gibi bir değer makul bir örnektir, ancak Shielded Labs bir sayıya bağlı kalmamıştır. Crosslink öncelikle bir güvenlik mekanizması olarak tasarlanmıştır; daha hızlı kesinlik memnuniyet vericidir, ancak ikincildir.
- **Hatalı davranan finalizer'lar kullanıcılar tarafından ele alınır.** Tasarım, kullanıcı tarafından etkinleştirilen kesmeye dayanır: kullanıcılar, hatalı davranan bir finalizer'a devredilmiş tüm stake'i yakan bir hard fork'u koordine edebilir; bu nedenle staking yapanlar seçtikleri finalizer'ın sorumluluğunu paylaşır. Shielded Labs, bu koordinasyonu kolaylaştırmak için yazılımında bir özellik taslağı hazırlamıştır.

Bu noktalar Aralık 2026'da Shielded Labs ile kontrol edilmiştir ve ayrıca [Shielded Labs tarafından incelenen bir forum açıklamasında](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) ele alınmıştır.

Denemek için [Crosslink Feature Net](/guides/crosslink-feature-net) rehberini izleyin. Herhangi bir şey çalıştırmadan ağı izlemek için Crosslink sekmesini [ZecHub Araçlar](https://zechub.wiki/tools?tool=crosslink) üzerinde açın.

## Madenciler için anlamı

Mevcut öneri kapsamında madenciler her blok ödülünün %40'ını alır; diğer %40 hisse kanıtı ödüllerine (%36 staking yapanlara, %4 finalizer'lara) ve %20 Dev Fund'a gider. Ödüller mevcut ihraçtan gelir; dolayısıyla 21 milyon sınırı değişmez. Madenciler blok üretmeye devam eder. Madenciler dâhil herkes ZEC stake edebilir veya bir finalizer çalıştırabilir. PoW ortadan kalkmaz: Güvenlik Modunda bile madencilik devam eder.

## Yaygın hatalar

- **Bunu etkin saymak.** Bu, bir test ağı olan bir öneridir; ana ağ kuralı değildir.
- **PoS'un madenciliğin yerini aldığını varsaymak.** Bu hibrittir. PoW blok üretimi, stake edilmiş doğrulamayla birlikte devam eder.
- **Kesinliği daha hızlı onay olarak okumak.** Kesinlik hız değil, geri alma güvenliği ekler. Düşük gecikmeli defter hızlı görünümdür.
- **İki defteri karıştırmak.** `LOG_ba` ayrı bir Zincir değildir: kesinleşmiş defteri en fazla *L* blok uzatır.

## İlgili sayfalar

- [Crosslink Feature Net](/guides/crosslink-feature-net): masaüstü uygulamasını yükleyin, bir finalizer'a stake edin ve konumunuzu kontrol edin.
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node): Crosslink 2* istemcisinin entegre edilmesinin planlandığı istemci.
- [Tam Düğümler](/zcash-tech/full-nodes): düğümlerin bugün konsensüs kurallarını nasıl doğruladığı.
- [Ağ Yükseltmeleri](/start-here/network-upgrades): konsensüs kuralı değişikliklerinin ağa nasıl ulaştığı.
- [Zcash Para Politikası](/start-here/zcash-monetary-policy): Crosslink'ün yeniden dağıtacağı blok ödülü yapısı.

## Kaynaklar

- [Crosslink: Teşvikli Feature Net (Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink, Shielded Labs](https://shieldedlabs.net/crosslink/) üzerinde ve [Feature Net sürümleri](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslink kitabı](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
