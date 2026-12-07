<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Bonsai, Basitçe Açıklanıyor

## Kısaca

- **Bonsai**, Bitcoin gibi çalışan Zcash ağının herkese açık tarafı olan Zcash **şeffaf** adresler için önerilen yeni bir imza şemasıdır (signature scheme).
- Yalnızca SHA-2 karma işlevlerinden (hash functions) oluşur. Araştırmacılar, iyi bir karma işlevini kısa sürede kırabilecek bilinen bir kuantum yöntemi olmadığını söylüyor.
- Bir Ledger Nano S Plus üzerinde imzalama yaklaşık 24 saniye sürer ve her imza 7,812 bayt yer kaplar.
- Zakura ekibi bunu  3 Aralık 2026 tarihinde, birkaç hafta içinde kullanıma sunma hedefiyle yayımladı. Henüz bir etkinleştirme tarihi belirlenmedi.
- Korumalı ZEC için ayrı bir plan var: Ironwood havuzu, gelecekteki kuantum sonrası bir protokole aktarılabilecek note’lar oluşturuyor.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## Kimler için?

- Haberlerde “kuantum güvenli Zcash” ifadesini görüp kısa bir açıklama arayan yeni başlayanlar
- Şeffaf adreslerde veya donanım cüzdanında ZEC tutan herkes
- Bağlantı vermek için tek bir sayfaya ihtiyaç duyan yazarlar ve moderatörler

<br/>

## Anahtar deliği görünen bir kilit

Her kripto ödemesinde dijital bir imza bulunur. Bu imza, coin’lerin sahibinin ödemeyi onayladığını kanıtlar.

Şeffaf bir Zcash adresinde, açık anahtarınızın özeti saklanır. Açık anahtarın kendisi, bu adresten harcama yapana kadar gizli kalır. Harcama yaptığınız anda herkesin görebilmesi için blokzincire yazılır.

Günümüzde şeffaf imzalar eliptik eğri matematiğini kullanır. Normal bir bilgisayarın, açık anahtardan geriye doğru gidip özel anahtarı bulması imkânsız denecek kadar uzun sürer. Büyük bir kuantum bilgisayar bunu Shor algoritması adı verilen bir yöntemle çok daha hızlı yapabilir. Bugün böyle bir makine yok. Bir gün ortaya çıkarsa, açık anahtarı daha önce açığa çıkmış adresler ilk hedef olur.

<br/>

## Tek yönlü bir blender

Bonsai, tek yapı taşı olarak bir karma işlevi kullanır. Karma işlevi blender gibi çalışır. Meyveyi içine koyarsınız, bir saniyede smoothie çıkar. Kimse smoothieden aynı meyveyi geri çıkaramaz.

Karma tabanlı imzalar uzun süredir incelenen bir fikirdir. Ağustos 2024’te ABD standartlar kurumu NIST, SLH-DSA (FIPS 205) adlı bir standardı onayladı. Bu standart, SPHINCS olarak adlandırılan tasarım ailesine aittir ve Bonsai de aynı ailenin bir üyesidir. Bir Bonsai imza, içinde karma işlevleriyle oluşturulmuş küçük ağaçlardan oluşur; adı da buradan gelir.

<br/>

## Küçük ağaç, güçlü kökler

Donanım cüzdanında standart SLH-DSA ayarları ya yavaştır ya da fazla kaynak gerektirir. Zakura, blokzincir kullanımı için parametreleri uyarladı: onlarca yıl güvenli kalacak 160 bitlik güvenlik düzeyi, küçük imzalar, donanım cüzdanının kaldırabileceği imzalama süresi ve her düğüm için düşük doğrulama maliyeti.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| İmza boyutu | 7,812 bayt | 16,224 bayt |
| Ledger Nano S Plus üzerinde imzalama (9 denemede 10) | yaklaşık 24 saniye | yaklaşık 11 dakika |
| Düğümlerin doğrulama işi | 4 kat daha az | temel düzey |

### İki profil, tek biçim

- Normal profil telefonlar ve donanım cüzdanları içindir. Bir anahtar yaklaşık 2.9 milyon imzayı karşılar.
- Yüksek hacimli profil borsalar, madencilik havuzları ve diğer yoğun sunucular içindir. Bir anahtar yaklaşık 462 milyon imzayı karşılar ve bir sunucu yaklaşık 0.14 saniyede imza atar.

Her iki profil de aynı 7,812 baytlık imzayı üretir. Her anahtarın bir imza bütçesi vardır ve bu bütçe dâhilindeki her imza, tam 160 bitlik güvenlik düzeyini korur. Bir kişi için 2.9 milyon imza, ömür boyu yapılacak ödemelerden fazlasıdır.

<br/>

## Korumalı ZEC ne olacak?

Bonsai yalnızca şeffaf adresleri kapsar. Korumalı ZEC ayrı bir yol izler.

[Ironwood](/zcash-tech/ironwood) yükseltmesi 28 Temmuz 2026 tarihinde etkinleştirildi. Ironwood havuzundaki yeni fonlar kuantum saldırısıyla kurtarılabilir note’lar olarak oluşturulur. Mevcut eliptik eğri protokolünün bir gün devre dışı bırakılması gerekirse bu note’lar gelecekteki kuantum sonrası bir protokole aktarılabilir.

<br/>

## Neden şimdi?

Bonsai, ABD Ulusal Güvenlik Ajansının kuantum sonrası kriptografiye geçişin hızlandırılmasını istemesinden bir gün sonra yayımlandı. Zakura, birkaç hafta içinde kullanıma sunmayı planlıyor; böylece şeffaf adres kullananlar, büyük bir kuantum bilgisayar ortaya çıkmadan çok önce kuantum güvenli bir seçeneğe kavuşacak.

<br/>

## Sık yapılan hatalar

- **“Bonsai, Zcash ağının tamamını kuantum sonrası hâle getiriyor.”** Şeffaf adresleri kapsar. Korumalı ZEC için Ironwood üzerinden yürütülen ayrı bir plan vardır.
- **“Kuantum bilgisayarlar bugün ZEC çalabilir.”** Bunu yapabilecek bir makine henüz yok. Bonsai bir hazırlıktır.
- **“Bonsai çoktan kullanıma girdi.”** 3 Aralık 2026 tarihinde önerildi. Etkinleştirme tarihini ve cüzdan desteğini takip edin.
- **“Bu, Commonware’in Bonsai makalesi.”** “Bonsai: Ölçeklenebilir Özel Ödemeler” adlı 2026 araştırma makalesi aynı adı taşıyor ancak farklı bir sistemi anlatıyor.
- **“İmza bütçesi, anahtarların zayıf olduğu anlamına gelir.”** Bütçe tasarımın bir parçasıdır. Bütçe dâhilindeki her imza 160 bitlik güvenliği korur.

<br/>

## Nasıl kullanılır?

1. Uzun vadeli birikimlerinizi [korumalı](/using-zcash/shielded-pools) tutun. Ironwood havuzundaki yeni fonlar zaten kuantum saldırısıyla kurtarılabilir biçimi kullanıyor.
2. Şeffaf adres kullanıyorsanız, her harcama sonrasında para üstünüzü yeni bir adrese gönderen bir cüzdan seçin. Hiç harcama yapılmamış bir adres, açık anahtarını gizli tutar.
3. Bonsai etkinleştiğinde cüzdanınızı ve donanım cüzdanı yazılımınızı güncelleyin ve cüzdanın yükseltme adımlarını izleyin.

<br/>

## Kaynaklar

- [Zakura: Bonsai, Zcash için kuantum sonrası bir imza ](https://bonsai.zakura.com/)
- [CoinDesk: Zcash geliştiricileri kuantuma dayanıklı Bonsai yükseltmesi için hazırlık yapıyor (Aralık 2026)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Zcash geliştiricileri Bonsai’yi tanıttı (Aralık 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood kitabı: Kuantumla Kurtarılabilirlik](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: Durumsuz Karma Tabanlı Dijital İmza Standardı (Ağustos 2024)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## İlgili sayfalar

- [Zcash içinde kuantum sonrası güvenlik](/zcash-tech/post-quantum-security)
- [Zcash kuantum sonrası mı?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura düğümü](/zcash-tech/zakura-node)
- [Tachyon projesi](/zcash-tech/project-tachyon)
- [Korumalı Havuzlar](/using-zcash/shielded-pools)
