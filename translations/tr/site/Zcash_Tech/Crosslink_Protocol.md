<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Crosslink Protokol

Crosslink, Zcash konsensüsünün bir sonraki aşaması için önerilen bir tasarımdır: İş Kanıtı (Proof-of-Work, PoW) ile Hisse Kanıtı'nın (Proof-of-Stake, PoS) bir melezi. Madenciler blok üretmeye devam eder ve staking yapan doğrulayıcılardan oluşan bir grup, blokları kesinleştiren ikinci bir katman ekler. Tasarım Shielded Labs tarafından geliştirilmiştir.

> **Durum:** Crosslink bir öneridir. Zcash ana ağında etkin değildir ve önce Zcash'ın standart yönetişim sürecinden geçmesi gerekir. Bugün halka açık bir test ağı olan Shielded Labs' Feature Net üzerinde çalışmaktadır.

## Genel bakış

| | |
|---|---|
| **Nedir** | PoW'u Bizans Hata Toleransı (Byzantine Fault Tolerance, BFT) protokolüyle birleştiren hibrit bir PoW/PoS tasarımı |
| **Temel güvence** | PoW veya PoS güvenli kaldığı sürece kesinliğin güvence altında olması |
| **İki defter** | Kesinleştirilmiş defter (`LOG_fin`) ve daha düşük gecikmeli defter (`LOG_ba`) |
| **Güvenlik önlemi** | Kesinlik çok geride kalırsa Güvenlik Modu ekonomik etkinliği duraklatır |
| **Ödül dağılımı (mevcut öneri)** | Madencilerin payı %40 / PoS payı %40 (staking yapanların payı %36, finalizer'ların payı %4) / Geliştirici Fonu'nun payı %20 |
| **Kim geliştiriyor** | Shielded Labs; ZODL gibi ortaklarla birlikte |
| **Nerede çalışıyor** | Crosslink Feature Net (test ağı) |

## Hibrit tasarımın nedeni

- **Madencilik donanımına daha az bağımlılık.** Staking, yalnızca özel ASIC operatörlerinin değil, daha fazla coin sahibinin de ağı güvence altına almaya yardımcı olmasını sağlar.
- **Daha güçlü güvenlik.** Staking yapan doğrulayıcılar, Zincir yeniden düzenlemelerine ve %51 saldırılarına karşı koruma sağlar.
- **Daha düşük enerji kullanımı.** Güvenliğin bir kısmı hesaplamadan stake'e aktarılır.
- **Kademeli bir geçiş.** Hibrit tasarım, saf PoS'a doğru atılan ilk adımdır. Madencilik ile staking'in bir arada var olmasını sağlar ve doğrulayıcıların stake'i ile güveni artarken riski sınırlar. Ethereum üretimde benzer bir yaklaşım uygulamıştır.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Nasıl çalışır

Crosslink, Zcash aynı Zincir için iki görünüm sunar:

- **Kesinleştirilmiş defter (`LOG_fin`).** Bir blok bu deftere girdikten sonra, BFT protokolü veya PoW Zinciri güvenli kaldığı sürece geri alınmaz. Ağ bölünmeleri sırasında bile çalışmaya devam eder; eşdeğer onaylar için gecikmesi mevcut Zcash blokzincirinin gecikmesinin iki katından biraz fazladır.
- **Daha düşük gecikmeli defter (`LOG_ba`).** Hızlı görünüm. Kesinleştirilmiş defteri en fazla *L* blok uzatır; güvenliği ve gecikmesi günümüzdeki Zcash'ninkinden kötü değildir. Basitleştirilmiş Crosslink 2* tasarımında bu, bir PoW Zinciridir.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer'lar.** Finalizer adı verilen doğrulayıcılar, stake edilmiş ZEC üzerinden blokları onaylar. Staking yapanlar coin'lerini bir finalizer'a devreder ve stake'i en yüksek olan finalizer'lar blokları kesinleştirmek için oy kullanır. Eski belgelerde bunlara noter denir. İlk aşamalarda sabit bir küme kullanılır; sonraki aşamalarda ise bu küme stake'e göre seçilir.

**Crosslink 2.** Bu basitleştirilmiş tasarım, BFT önericilerini madencilerle birleştirir. Böylece yapısal değişiklikler azalır ve prototipleme ile dağıtımı kolaylaştıran bir “dummy” BFT katmanı kullanılabilir.

### Güvenlik Modu

Kesinleştirilmiş defter, daha düşük gecikmeli defterin *L* bloktan fazla gerisinde kalırsa Crosslink **Güvenlik Modu**'na geçer. Temel güvenlik sürdüğü için PoW blok üretimi devam eder; ancak kesinlik yetişene kadar ekonomik etkinlik duraklar. Bu, hızlı defterin kesinleşmiş olanın çok ilerisine gitmesine karşı koruma sağlar ve büyük bir saldırı gibi olağanüstü olaylardan kurtulmayı destekler.

## Bir benzetme

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Bir kargo hizmeti, tek bir teslimat için iki belge düzenler. **Takip taraması** hızlıca görünür ve zaman zaman düzeltilir. **İmzalı teslimat makbuzu** daha sonra gelir; ancak bir kez oluşturulduğunda kimse buna itiraz etmez. Daha düşük gecikmeli defter tarama, kesinleştirilmiş defter ise makbuz gibidir. Güvenlik Modu, imzalı makbuzlar gelmeyi durdurduğunda deponun yalnızca taramalara dayanarak ödeme yapmayı reddetmesidir.

## Crosslink ne durumda

Crosslink hâlâ bir öneridir. Shielded Labs' [Crosslink SSS](https://shieldedlabs.net/crosslink-faq/), ana ağda etkinleştirilmeden önce “standart Zcash yönetişim sürecinden geçmesi gerektiğini” söylüyor.

Bugün mevcut olan **Feature Net**: Shielded Labs tarafından işletilen, herkesin madencilik yapabildiği, staking yapabildiği ve finalizer çalıştırabildiği, cTAZ adlı kendi test coin'ine sahip bir test ağıdır. [Sürüm 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), 1 Ekim 2026'da yayımlandığında yalın bir iş kanıtı sistemi olarak başladı ve Crosslink aşamalı olarak etkinleştirildi: staking 20.736. blokta başladı, ilk finalizer listesi 34.560. blokta alındı ve BFT kesinliği 36.288. blokta başladı. Sonraki sürümler aynı ağı yükseltiyor: [sürüm 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15), 55.296 PoW yüksekliğinde; [sürüm 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 Kasım 2026), 165.000 yüksekliğinde; [sürüm 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 Kasım 2026) ise 189.000. blokta. [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19) (24 Kasım), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) (2 Aralık), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21) (8 Aralık) ve [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22) (17 Aralık 2026) sürümleri aynı ağda yeni yükseltme yüksekliği olmadan yayımlandı; her biri önceki sürümdeki düğümlerle iletişim kurabiliyor. 22. sürüm, düğümün veritabanını ilk başlatıldığında yükselttiği için güncellemeden önce yedek alın. 342.376. blokta, yaklaşık 7 Ocak 2027'de durur. [sürüm 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) ile birlikte her sürüm, yayımlandıktan iki hafta sonra çalışmayı durdurur; bu nedenle daima [en son sürümü](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) kullanın.

Bu sayfadaki bazı bilgiler yazıldığından beri değişti:

- **Burada noter olarak anılan rol,** Shielded Labs yazılımında ve sürüm notlarında finalizer olarak adlandırılır. Staking yapanlar coin'lerini bir finalizer'a devreder ve stake'i en yüksek olan finalizer'lar blokları kesinleştirmek için oy kullanır.
- **Kodun yeri değişti.** zebra-crosslink deposu 12 Kasım 2026'da kullanımdan kaldırıldı. Feature Net sürümleri [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases) üzerinden yayımlanıyor ve tasarım [Crosslink kitabında](https://shieldedlabs.github.io/crosslink_book/) açıklanıyor.
- **Staking için Ironwood havuzu kullanılıyor.** [Crosslink SSS](https://shieldedlabs.net/crosslink-faq/), kullanıcıların hâlâ Orchard üzerinden stake ettiğini söylüyor; ancak Orchard, [Ironwood](/zcash-tech/ironwood) etkinleştirildiğinden beri yalnızca harcama için kullanılabiliyor ve Shielded Labs, staking'in artık Ironwood üzerinden yapıldığını doğruladı. Staking yapanlar yalnızca stake miktarlarını 10'un kuvvetlerine yuvarlanmış biçimde açıklar.
- **Ödül dağılımı mevcut öneride sabittir,** zaman içinde aşamalı olarak uygulanmaz: madencilere %40, hisse kanıtı ödüllerine %40 (staking yapanlar ile finalizer'lar arasında 90/10 oranında bölünerek sırasıyla %36 ve %4) ve Geliştirici Fonu'na %20 verilir. Yeni coin oluşturulmaz.
- **Kesinleşme zamanlaması henüz kararlaştırılmadı.** 10 blok civarı makul bir örnektir, ancak Shielded Labs bir sayı belirlemedi. Crosslink öncelikle bir güvenlik mekanizması olarak tasarlanmıştır; daha hızlı kesinleşme tercih edilir ama ikincil önemdedir.
- **Yanlış davranan finalizer'larla kullanıcılar ilgilenir.** Tasarım, kullanıcıların etkinleştirdiği kesmeye dayanır: kullanıcılar, yanlış davranan bir finalizer'a devredilen tüm stake'i yakacak bir hard fork üzerinde anlaşabilir. Böylece staking yapanlar, seçtikleri finalizer'ın sorumluluğunu paylaşır. Shielded Labs, bu koordinasyonu kolaylaştırmak için yazılımında bir özellik taslağı hazırladı.

Bu noktalar Aralık 2026'da Shielded Labs ile kontrol edildi ve [Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) tarafından gözden geçirilen bir forum açıklamasında da ele alınıyor.

Denemek için [Crosslink Feature Net](/guides/crosslink-feature-net) kılavuzunu izleyin. Hiçbir şey çalıştırmadan ağı izlemek için Crosslink sekmesini [ZecHub Araçlar](https://zechub.wiki/tools?tool=crosslink) üzerinden açın.

## Madenciler için anlamı

Mevcut öneriye göre madenciler, her blok ödülünün %40'ını alacak; %40 hisse kanıtı ödüllerine (%36 staking yapanlara, %4 finalizer'lara), %20 ise Geliştirici Fonu'na gidecek. Ödüller mevcut ihracattan karşılanır; bu nedenle 21 milyonluk üst sınır değişmez. Madenciler blok üretmeye devam eder. Madenciler de dahil olmak üzere herkes ZEC stake edebilir veya finalizer çalıştırabilir. PoW ortadan kalkmaz: Güvenlik Modu'nda bile madencilik devam eder.

## Sık yapılan hatalar

- **Etkin olduğunu varsaymak.** Bu, ana ağ kuralı değil; test ağı bulunan bir öneridir.
- **PoS'un madenciliğin yerini aldığını varsaymak.** Bu bir melektir. PoW blok üretimi, stake edilmiş doğrulamayla birlikte devam eder.
- **Kesinliği daha hızlı onay olarak yorumlamak.** Kesinlik hız değil, geri alma güvenliği sağlar. Daha düşük gecikmeli defter hızlı görünümdür.
- **İki defteri birbirine karıştırmak.** `LOG_ba` ayrı bir Zincir değildir; kesinleştirilmiş defteri en fazla *L* blok uzatır.

## İlgili sayfalar

- [Crosslink Feature Net](/guides/crosslink-feature-net): Masaüstü uygulamasını yükleyin, bir finalizer’a staking yapın ve konumunuzu kontrol edin.
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node): Crosslink istemcisinin 2* içine entegre edilmesi planlanıyor.
- [Tam Düğümler](/zcash-tech/full-nodes): Düğümlerin konsensüs kurallarını bugün nasıl doğruladığı.
- [Ağ Yükseltmeleri](/start-here/network-upgrades): Konsensüs kuralı değişikliklerinin ağa nasıl ulaştığı.
- [Zcash Para Politikası](/start-here/zcash-monetary-policy): Crosslink blok ödülü yapısı yeniden dağıtacaktı.

## Kaynaklar

- [Crosslink: Teşvikli Feature Net (Zcash Topluluk Forumu)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink: Shielded Labs](https://shieldedlabs.net/crosslink/) ve [Feature Net sürümlerinde](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
