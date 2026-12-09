<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı düzenle"/>
</a>

# Crosslink Protokol

Crosslink, Zcash konsensüsünün bir sonraki aşaması için önerilen bir tasarımdır: İş Kanıtı (Proof-of-Work, PoW) ile Hisse Kanıtı (Proof-of-Stake, PoS) karması. Madenciler blok üretmeye devam eder ve staking yapan doğrulayıcılardan oluşan bir grup, blokları kesinleştiren ikinci bir katman ekler. Bu tasarım Shielded Labs tarafından geliştirilmektedir.

> **Durum:** Crosslink bir öneridir. Zcash ana ağında etkin değildir ve önce Zcash'ın standart yönetişim sürecinden geçmesi gerekir. Bugün, herkese açık bir test ağı olan Shielded Labs' Feature Net üzerinde çalışmaktadır.

## Genel bakış

| | |
|---|---|
| **Nedir?** | PoW'ı Bizans Hata Toleransı (BFT) protokolüyle birleştiren hibrit bir PoW/PoS tasarımı |
| **Temel güvence** | PoW veya PoS güvenli kaldığı sürece garantili kesinlik |
| **İki defter** | Kesinleştirilmiş bir defter (`LOG_fin`) ve daha düşük gecikmeli bir defter (`LOG_ba`) |
| **Güvenlik önlemi** | Kesinlik çok geride kalırsa Güvenlik Modu ekonomik etkinliği duraklatır |
| **Geliştirenler** | Shielded Labs ve ZODL gibi ortakları |
| **Çalıştığı yer** | Crosslink Feature Net (test ağı) |

## Hibrit bir tasarımın nedeni

- **Madencilik donanımına daha az bağımlılık.** Staking, yalnızca özel ASIC operatörlerinin değil, daha fazla coin sahibinin de ağı güvence altına almaya yardımcı olmasını sağlar.
- **Daha güçlü güvenlik.** Staking yapan doğrulayıcılar, Zincir yeniden düzenlemelerine ve %51 saldırılarına karşı koruma sağlar.
- **Daha düşük enerji kullanımı.** Güvenliğin bir kısmı hesaplamadan stake'e kayar.
- **Kademeli bir geçiş yolu.** Hibrit bir model, saf PoS'a geçiş için ilk adımdır. Madencilik ile staking'in birlikte var olmasını sağlar ve doğrulayıcı stake'iyle güveni artırırken riski sınırlar. Ethereum, üretim ortamında benzer bir yaklaşım uygulamıştır.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## Nasıl çalışır?

Crosslink, Zcash'e aynı Zincir'in iki farklı görünümünü sunar:

- **Kesinleştirilmiş defter (`LOG_fin`).** Bir blok bu deftere girdikten sonra BFT protokolü veya PoW Zinciri güvenli kaldığı sürece geri alınmaz. Ağ bölünmeleri sırasında bile çalışmaya devam eder; eşdeğer onaylar için gecikmesi mevcut Zcash blokzincirinin gecikmesinin iki katından biraz fazladır.
- **Daha düşük gecikmeli defter (`LOG_ba`).** Hızlı görünüm. Kesinleştirilmiş defteri en fazla *L* blok kadar ileriden takip eder ve güvenliğiyle gecikmesi, bugün Zcash'ınkinden daha kötü değildir. Basitleştirilmiş Crosslink 2* tasarımında bu bir PoW Zinciridir.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer'lar.** Finalizer adı verilen doğrulayıcılar, stake edilmiş ZEC'e dayanarak blokları onaylar. Stake edenler coin'lerini bir finalizer'a devreder ve en fazla stake'e sahip finalizer'lar blokları kesinleştirmek için oy kullanır. Eski belgelerde bunlara noter denir. İlk aşamalarda sabit bir küme kullanılır; sonraki aşamalarda ise finalizer'lar stake miktarına göre seçilir.

**Crosslink 2.** Bu basitleştirilmiş tasarım, BFT önericilerini madencilerle birleştirir. Böylece yapısal değişiklikler azalır ve prototip oluşturup dağıtmayı kolaylaştıran bir “dummy” BFT katmanı kullanılabilir.

### Güvenlik Modu

Kesinleştirilmiş defter, daha düşük gecikmeli defterin *L* bloktan fazla gerisinde kalırsa Crosslink **Güvenlik Modu**'na girer. Temel güvenlik korunacak şekilde PoW blok üretimi sürer, ancak kesinlik yetişene kadar ekonomik etkinlik duraklatılır. Bu, hızlı defterin kesinleşmiş olanın çok ilerisine gitmesini önler ve büyük bir saldırı gibi olağanüstü olaylardan sonra toparlanmaya yardımcı olur.

## Bir benzetme

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

Bir kargo şirketi, tek bir teslimat için iki belge düzenler. **Takip taraması** kısa sürede görünür ve zaman zaman düzeltilir. **İmzalı teslimat makbuzu** daha sonra gelir, ancak bir kez oluşturulduğunda kimse buna itiraz etmez. Daha düşük gecikmeli defter taramaya, kesinleştirilmiş defter ise makbuza karşılık gelir. Güvenlik Modu, imzalı makbuzlar gelmeyi durdurduğunda yalnızca taramalara dayanarak ödeme yapmayı reddeden dağıtım merkezidir.

## Crosslink'ın mevcut durumu

Crosslink hâlâ bir öneridir. Shielded Labs' [Crosslink SSS](https://shieldedlabs.net/crosslink-faq/), ana ağda etkinleştirilmeden önce “standart Zcash yönetişim sürecinden geçmesi gerektiğini” belirtir.

Bugün mevcut olan **Feature Net**'dır: Shielded Labs tarafından işletilen, herkesin madencilik yapabildiği, staking yapabildiği ve bir finalizer çalıştırabildiği, cTAZ adlı kendi test coin'ine sahip bir test ağı. Ağ, [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)'ten oluşturulmuştur ve birkaç haftada bir yeni numaralı sürümleri yayımlanır. 16. sürüm, 2 Kasım 2026 itibarıyla en son kararlı sürümdü; 17. sürüm ise 5 Kasım'da ön sürüm aşamasındaydı ve planlanan bir Feature Net ağ yükseltmesi içeriyordu.

Her sürüm, normal İş Kanıtı ile başlar ve Crosslink'ı aşamalar hâlinde etkinleştirir: önce staking, ardından ilk finalizer listesi, sonra da BFT kesinliği. Kesin blok yükseklikleri sürümden sürüme değişir; bu nedenle ağa katılmadan önce sürüm notlarını okuyun.

Crosslink'ın ana ağda etkinleştirilmesi ayrıca konsensüs değişiklikleri (stake dağılımının tanımlanması ve hibrit konsensüse yönelik ağ kurallarının güncellenmesi), yeniden düzenlenmiş bir ödül yapısı ve aşamalı bir kullanıma sunma süreci gerektirir. Önceki prototip, [zebra-crosslink deposunda](https://github.com/ShieldedLabs/zebra-crosslink) ve [kılavuzunda](https://shieldedlabs.github.io/zebra-crosslink/) bulunur. Mevcut tasarım ise [Crosslink kılavuzundadır](https://shieldedlabs.github.io/crosslink_book/).

Denemek için [Crosslink Feature Net](/guides/crosslink-feature-net) kılavuzunu izleyin. Hiçbir şey çalıştırmadan ağı izlemek için Crosslink sekmesini [ZecHub Araçlar](https://zechub.wiki/tools?tool=crosslink) üzerinde açın.

## Madenciler için anlamı

Zaman içinde blok ödülünün giderek daha büyük bir bölümü staking yapanlara gideceğinden, PoW madencileri daha az kazanır. Tasarım bunu kademeli olarak uygulamaya koyar; böylece madencilerin staking yaparak veya başka ağ rollerini üstlenerek uyum sağlaması için zamanları olur. PoW ortadan kalkmaz: Güvenlik Modu'nda bile madencilik devam eder.

## Yaygın hatalar

- **Etkin olduğunu varsaymak.** Bu, ana ağ kuralı değil, test ağı bulunan bir öneridir.
- **PoS'un madenciliğin yerini aldığını varsaymak.** Bu hibrit bir modeldir. PoW blok üretimi, stake edilmiş doğrulamayla birlikte devam eder.
- **Kesinliği daha hızlı onay olarak yorumlamak.** Kesinlik, geri alınmaya karşı güvenlik sağlar; hızı artırmaz. Daha düşük gecikmeli defter hızlı görünümdür.
- **İki defteri karıştırmak.** `LOG_ba` ayrı bir Zincir değildir: Kesinleştirilmiş defteri en fazla *L* blok kadar ileriden takip eder.

## İlgili sayfalar

- [Crosslink Feature Net](/guides/crosslink-feature-net): Masaüstü uygulamasını yükleyin, bir finalizer'a stake devredin ve konumunuzu kontrol edin.
- [Zebra Tam Düğüm](/zcash-tech/zebra-full-node): Crosslink'ın entegre edilmesi planlanan istemcisi.
- [Tam Düğümler](/zcash-tech/full-nodes): Düğümlerin bugün konsensüs kurallarını nasıl doğruladığı.
- [Ağ Yükseltmeleri](/start-here/network-upgrades): Konsensüs kurallarındaki değişikliklerin ağa nasıl ulaştığı.
- [Zcash Para Politikası](/start-here/zcash-monetary-policy): Crosslink'ın yeniden dağıtacağı blok ödülü yapısı.

## Kaynaklar

- [Crosslink: Teşvikli Feature Net (Zcash Topluluk Forumu)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink: Shielded Labs](https://shieldedlabs.net/crosslink/) adresinde ve [Feature Net sürümleri](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslink kılavuzu](https://shieldedlabs.github.io/crosslink_book/)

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
