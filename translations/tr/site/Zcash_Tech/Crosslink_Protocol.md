<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink Protokolü

Crosslink, Zcash konsensüsünün (consensus) bir sonraki aşaması için önerilen bir tasarımdır: İş Kanıtı (Proof-of-Work, PoW) ile Hisse Kanıtı (Proof-of-Stake, PoS) hibriti. Madenciler blok üretmeyi sürdürür ve staking yapan bir doğrulayıcı grubu, blokları kesinleştiren ikinci bir katman ekler. Tasarım Shielded Labs tarafından geliştirilmiştir.

> **Durum:** Crosslink bir öneridir. Zcash ana ağında etkin değildir ve önce Zcash'ın standart yönetişim (governance) sürecinden geçmesi gerekir. Bugün, herkese açık bir test ağı olan Shielded Labs' Feature Net üzerinde çalışmaktadır.

## Genel bakış

| | |
|---|---|
| **Nedir?** | PoW'ı Bizans Hata Toleransı (Byzantine Fault Tolerance, BFT) protokolüyle birleştiren hibrit bir PoW/PoS tasarımı |
| **Temel güvence** | PoW veya PoS güvenli kaldığı sürece kesinleşme garantisi |
| **İki defter** | Kesinleşmiş bir defter (`LOG_fin`) ve daha düşük gecikmeli bir defter (`LOG_ba`) |
| **Güvenlik önlemi** | Kesinleşme çok geride kalırsa Güvenlik Modu ekonomik faaliyetleri duraklatır |
| **Kim geliştiriyor?** | Shielded Labs ve ZODL gibi iş ortakları |
| **Nerede çalışıyor?** | Crosslink Feature Net (test ağı) |

## Hibrit bir tasarımın gerekçesi

- **Madencilik donanımına daha az bağımlılık.** Staking, ağın güvenliğini sağlamaya yalnızca özel ASIC operatörlerinin değil, daha fazla coin sahibinin de katkıda bulunmasını sağlar.
- **Daha güçlü güvenlik.** Staking yapan doğrulayıcılar, Zincir yeniden düzenlemelerine ve %51 saldırılarına karşı koruma sağlar.
- **Daha düşük enerji kullanımı.** Güvenliğin bir kısmı hesaplamadan stake'e kayar.
- **Aşamalı bir geçiş yolu.** Hibrit yaklaşım, saf PoS'a geçişin ilk adımıdır. Madencilik ve staking'in bir arada var olmasını sağlar; doğrulayıcı stake'i ve güveni arttıkça riski sınırlar. Ethereum da üretim ortamında benzer bir yaklaşım uygulamıştır.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Nasıl çalışır?

Crosslink, Zcash aynı Zincir için iki farklı görünüm sunar:

- **Kesinleşmiş defter (`LOG_fin`).** Bir blok bu deftere girdikten sonra, BFT protokolü veya PoW Zinciri güvenli kaldığı sürece geri alınamaz. Ağ bölünmeleri sırasında bile çalışmayı sürdürür; eşdeğer sayıda onay için mevcut Zcash blokzincirinden biraz fazla, iki katından ise az gecikme sunar.
- **Daha düşük gecikmeli defter (`LOG_ba`).** Hızlı görünüm. Kesinleşmiş defteri en fazla *L* blokla genişletir; güvenliği ve gecikmesi günümüzdeki Zcash değerlerinden daha kötü değildir. Basitleştirilmiş Crosslink 2* tasarımında bu bir PoW Zinciridir.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer'lar.** Finalizer adı verilen doğrulayıcılar, stake edilmiş ZEC'lara göre blokları onaylar. Stake sahipleri coinlerini bir finalizer'a devreder ve en çok stake'e sahip finalizer'lar blokları kesinleştirmek için oy kullanır. Eski belgelerde bunlara noter denir. İlk aşamalarda sabit bir küme kullanılır; sonraki aşamalarda ise finalizer'lar stake'e göre seçilir.

**Crosslink 2.** Bu basitleştirilmiş tasarım, BFT önericilerini madencilerle birleştirir. Böylece yapısal değişiklikler azalır ve prototip oluşturup dağıtmayı kolaylaştıran bir “sahte” BFT katmanına olanak tanır.

### Güvenlik Modu

Kesinleşmiş defter, düşük gecikmeli defterin *L* bloktan fazla gerisinde kalırsa Crosslink **Güvenlik Modu**'na girer. PoW blok üretimi sürer, böylece temel güvenlik korunur; ancak kesinleşme yetişene kadar ekonomik faaliyetler duraklatılır. Bu, hızlı defterin kesinleşmiş durumun çok ilerisine geçmesini önler ve büyük bir saldırı gibi olağanüstü olaylardan sonra toparlanmaya yardımcı olur.

## Bir benzetme

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Bir kargo hizmeti, tek bir teslimat için iki belge düzenler. **Takip taraması** hızla görünür ve bazen düzeltilir. **İmzalı teslimat makbuzu** daha sonra gelir, ancak bir kez oluşturulduktan sonra kimse buna itiraz etmez. Düşük gecikmeli defter taramaya, kesinleşmiş defter ise makbuza karşılık gelir. Kesinleşmiş imzalı makbuzlar gelmeyi durdurduğunda, Güvenlik Modu deponun yalnızca taramalara dayanarak ödeme yapmayı reddetmesine benzer.

## Crosslink'ın durumu

Crosslink hâlâ bir öneridir. Shielded Labs' [Crosslink SSS](https://shieldedlabs.net/crosslink-faq/), ana ağda etkinleştirilmeden önce “standart Zcash yönetişim sürecinden geçmesi gerektiğini” belirtir.

Bugün mevcut olan **Feature Net**'tir: Shielded Labs tarafından işletilen, herkesin madencilik yapabildiği, staking uygulayabildiği ve finalizer çalıştırabildiği, cTAZ adlı kendi test coini bulunan bir test ağı. Ağ, [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases) temel alınarak oluşturulmuştur ve birkaç haftada bir yeni numaralı sürümler yayımlanır. 2 Kasım 2026'da en son kararlı sürüm Sürüm 16'ydı; 5 Kasım'da ise planlanan bir Feature Net ağ yükseltmesiyle birlikte Sürüm 17 ön sürüm aşamasındaydı.

Her sürüm, standart İş Kanıtı ile başlar ve Crosslink'i aşamalı olarak etkinleştirir: Önce staking, ardından ilk finalizer listesi, sonra da BFT kesinleşmesi. Kesin blok yükseklikleri sürümden sürüme değişir; bu nedenle ağa katılmadan önce sürüm notlarını okuyun.

Crosslink'ın ana ağda etkinleştirilmesi için ayrıca konsensüs değişiklikleri (stake dağılımının tanımlanması ve hibrit konsensüs için ağ kurallarının güncellenmesi), yeniden düzenlenmiş bir ödül yapısı ve aşamalı bir kullanıma sunma süreci gerekir. Önceki prototip, [zebra-crosslink deposunda](https://github.com/ShieldedLabs/zebra-crosslink) ve [kitabında](https://shieldedlabs.github.io/zebra-crosslink/) yer alır. Mevcut tasarım ise [Crosslink kitabında](https://shieldedlabs.github.io/crosslink_book/) açıklanmıştır.

Denemek için [Crosslink Feature Net](/guides/crosslink-feature-net) kılavuzunu izleyin. Hiçbir şey çalıştırmadan ağı izlemek için [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink) üzerindeki Crosslink sekmesini açın.

## Madenciler için anlamı

Zamanla blok ödülünün giderek daha büyük bir kısmı staking yapanlara gideceğinden, PoW madencileri daha az kazanacaktır. Tasarım bu değişikliği aşamalı olarak hayata geçirir; böylece madencilerin staking yaparak veya ağdaki başka roller üstlenerek uyum sağlaması için zamanları olur. PoW ortadan kalkmaz: Güvenlik Modu'nda bile madencilik sürer.

## Sık yapılan hatalar

- **Etkin olduğunu varsaymak.** Bu, ana ağ kuralı değil, test ağı bulunan bir öneridir.
- **PoS'un madenciliğin yerini aldığını varsaymak.** Bu bir hibrit tasarımdır. PoW blok üretimi, staking yoluyla doğrulamayla birlikte devam eder.
- **Kesinleşmeyi daha hızlı onay almak sanmak.** Kesinleşme, hız değil geri alma güvenliği sağlar. Düşük gecikmeli defter hızlı görünümdür.
- **İki defteri birbirine karıştırmak.** `LOG_ba` ayrı bir Zincir değildir: Kesinleşmiş defteri en fazla *L* blokla genişletir.

## İlgili sayfalar

- [Crosslink Feature Net](/guides/crosslink-feature-net): Masaüstü uygulamasını yükleyin, bir finalizer'a stake devredin ve durumunuzu kontrol edin.
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node): İstemcinin Crosslink 2* ile tümleştirilmesi planlanmaktadır.
- [Tam Düğümler](/zcash-tech/full-nodes): Düğümlerin bugün konsensüs kurallarını nasıl doğruladığı.
- [Ağ Yükseltmeleri](/start-here/network-upgrades): Konsensüs kurallarındaki değişikliklerin ağa nasıl ulaştığı.
- [Zcash Para Politikası](/start-here/zcash-monetary-policy): Crosslink'ın yeniden dağıtacağı blok ödülü yapısı.

## Kaynaklar

- [Crosslink: Teşvikli Feature Net (Zcash Topluluk Forumu)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink, Shielded Labs](https://shieldedlabs.net/crosslink/) adresinde ve [Feature Net sürümleri](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
