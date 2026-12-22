<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Crosslink Protokolü

Crosslink, Zcash konsensüsünün bir sonraki aşaması için önerilen bir tasarımdır: İş Kanıtı (Proof-of-Work, PoW) ile Hisse Kanıtı (Proof-of-Stake, PoS) birleşimi. Madenciler blok üretmeye devam eder ve staking yapan doğrulayıcılardan oluşan bir grup, blokları kesinleştiren ikinci bir katman ekler. Tasarım, Shielded Labs tarafından geliştirilmektedir.

> **Durum:** Crosslink bir öneridir. Zcash ana ağında etkin değildir ve önce Zcash'ın standart yönetişim sürecinden geçmesi gerekir. Bugün halka açık bir test ağı olan Shielded Labs' Feature Net üzerinde çalışmaktadır.

## Genel bakış

| | |
|---|---|
| **Nedir** | İş Kanıtı'nı Bizans Hata Toleransı (Byzantine Fault Tolerance, BFT) protokolüyle birleştiren hibrit bir PoW/PoS tasarımı |
| **Temel güvence** | PoW veya PoS'tan biri güvenli kaldığı sürece güvence altına alınan kesinlik |
| **İki defter** | Kesinleştirilmiş bir defter (`LOG_fin`) ve daha düşük gecikmeli bir defter (`LOG_ba`) |
| **Güvenlik önlemi** | Kesinlik çok geride kalırsa Güvenlik Modu ekonomik faaliyetleri duraklatır |
| **Kim geliştiriyor** | Shielded Labs ve ZODL gibi ortakları |
| **Nerede çalışıyor** | Crosslink Feature Net (test ağı) |

## Hibrit tasarımın nedeni

- **Madencilik donanımına daha az bağımlılık.** Staking, yalnızca özel ASIC operatörlerinin değil, daha fazla coin sahibinin de ağı güvence altına almasına olanak tanır.
- **Daha güçlü güvenlik.** Staking yapan doğrulayıcılar, Zincir yeniden düzenlemelerine ve %51 saldırılarına karşı ek koruma sağlar.
- **Daha düşük enerji kullanımı.** Güvenliğin bir kısmı hesaplamadan stake'e kayar.
- **Kademeli bir geçiş yolu.** Hibrit tasarım, saf PoS'a geçişte ilk adımdır. Madencilik ile staking'in birlikte var olmasını sağlar ve doğrulayıcı stake'i ile güveni artarken riski sınırlar. Ethereum da üretim ortamında benzer bir yaklaşım uygulamıştır.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Nasıl çalışır

Crosslink, Zcash aynı Zincir için iki görünüm sunar:

- **Kesinleştirilmiş defter (`LOG_fin`).** Bir blok bu deftere girdikten sonra BFT protokolü veya PoW Zinciri güvenli kaldığı sürece geriye alınmaz. Ağ bölünmeleri sırasında bile çalışmaya devam eder; eşdeğer onaylar için gecikmesi mevcut Zcash blokzincirinin iki katından biraz fazladır.
- **Daha düşük gecikmeli defter (`LOG_ba`).** Hızlı görünüm. Kesinleştirilmiş defteri en fazla *L* blokla genişletir; güvenliği ve gecikmesi bugünkü Zcash'ninkinden kötü değildir. Basitleştirilmiş Crosslink 2* tasarımında bu bir PoW Zinciridir.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer'lar.** Finalizer adı verilen doğrulayıcılar, stake edilmiş ZEC temelinde blokları onaylar. Stake edenler coinlerini bir finalizer'a devreder ve en yüksek stake'e sahip finalizer'lar blokları kesinleştirmek için oy kullanır. Eski belgelerde bunlara noter denir. İlk aşamalarda sabit bir küme kullanılır; sonraki aşamalarda ise finalizer'lar stake'e göre seçilir.

**Crosslink 2.** Bu basitleştirilmiş tasarım, BFT teklif sahiplerini madencilerle birleştirir. Böylece yapısal değişiklikler azalır ve prototip oluşturup dağıtmayı kolaylaştıran bir “kukla” BFT katmanı kullanılabilir.

### Güvenlik Modu

Kesinleştirilmiş defter, daha düşük gecikmeli defterin *L* bloktan fazla gerisinde kalırsa Crosslink **Güvenlik Modu**'na girer. PoW blok üretimi devam eder ve böylece temel güvenlik korunur, ancak kesinlik yetişene kadar ekonomik faaliyetler duraklatılır. Bu, hızlı defterin kesinleşmiş durumun çok önüne geçmesine karşı koruma sağlar ve büyük bir saldırı gibi olağan dışı olaylardan kurtulmayı destekler.

## Bir benzetme

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Bir kargo hizmeti, tek bir teslimat için iki belge düzenler. **Takip taraması** hızla görünür ve ara sıra düzeltilir. **İmzalı teslimat makbuzu** daha sonra gelir, ancak bir kez düzenlendiğinde kimse buna itiraz etmez. Daha düşük gecikmeli defter tarama, kesinleştirilmiş defter ise makbuz gibidir. İmzalı makbuzlar gelmeyi kestiğinde Güvenlik Modu, yalnızca taramalara dayanarak ödeme yapmayı reddeden dağıtım merkezi gibidir.

## Crosslink ne durumda

Crosslink hâlâ bir öneridir. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/), ana ağda etkinleştirilmeden önce “standart Zcash yönetişim sürecinden geçmesi gerekeceğini” söylüyor.

Bugün var olan, Shielded Labs tarafından işletilen ve herkesin madencilik yapabildiği, staking yapabildiği ve finalizer çalıştırabildiği cTAZ adlı kendi test coini bulunan bir test ağı olan **Feature Net**'dir. Ağ, [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases) temel alınarak oluşturulmuştur ve birkaç haftada bir yeni numaralı sürümler yayımlanır. 2 Kasım 2026'da 16. Sürüm en son kararlı sürümdü; 5 Kasım'da ön sürüm aşamasında olan 17. Sürüm için planlanmış bir Feature Net ağ yükseltmesi vardı.

Her sürüm, yalın İş Kanıtı olarak başlar ve Crosslink özelliğini aşamalı olarak etkinleştirir: önce staking, ardından ilk finalizer kadrosu, sonra BFT kesinliği. Kesin blok yükseklikleri sürümden sürüme değişir; bu nedenle ağa katılmadan önce sürüm notlarını okuyun.

Crosslink özelliğinin ana ağda etkinleştirilmesi ayrıca konsensüs değişiklikleri (stake dağılımının tanımlanması ve hibrit konsensüs için ağ kurallarının güncellenmesi), yeniden düzenlenmiş bir ödül yapısı ve aşamalı bir kullanıma sunma süreci gerektirir. Önceki prototip [zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink) ve [its book](https://shieldedlabs.github.io/zebra-crosslink/) içinde yer alır. Mevcut tasarım ise [Crosslink book](https://shieldedlabs.github.io/crosslink_book/) içinde bulunur.

Denemek için [Crosslink Feature Net](/guides/crosslink-feature-net) kılavuzunu izleyin. Hiçbir şey çalıştırmadan ağı izlemek için [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink) üzerindeki Crosslink sekmesini açın.

## Madenciler için anlamı

Zamanla blok ödülünün giderek daha büyük bir kısmı staking yapanlara gider ve PoW madencileri daha az kazanır. Tasarım bunu kademeli olarak devreye alır; böylece madencilerin staking yaparak veya ağdaki başka roller üstlenerek uyum sağlamaya zamanı olur. PoW ortadan kalkmaz: Güvenlik Modu'nda bile madencilik devam eder.

## Sık yapılan hatalar

- **Etkin olduğunu varsaymak.** Bu, test ağı olan bir öneridir; ana ağ kuralı değildir.
- **PoS'un madenciliğin yerini aldığını varsaymak.** Tasarım hibrittir. PoW blok üretimi, stake edilmiş doğrulamayla birlikte devam eder.
- **Kesinliği daha hızlı onay olarak yorumlamak.** Kesinlik, geri alma güvenliği sağlar; hız sağlamaz. Daha düşük gecikmeli defter hızlı görünümdür.
- **İki defteri karıştırmak.** `LOG_ba` ayrı bir Zincir değildir: Kesinleştirilmiş defteri en fazla *L* blokla genişletir.

## İlgili sayfalar

- [Crosslink Feature Net](/guides/crosslink-feature-net): Masaüstü uygulamasını kurun, stake'inizi bir finalizer'a devredin ve durumunuzu kontrol edin.
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node): Crosslink 2* istemcisinin entegre edilmesi planlanan yer.
- [Tam Düğümler](/zcash-tech/full-nodes): Düğümlerin bugün konsensüs kurallarını nasıl doğruladığını öğrenin.
- [Ağ Yükseltmeleri](/start-here/network-upgrades): Konsensüs kurallarındaki değişikliklerin ağa nasıl ulaştığını öğrenin.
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
