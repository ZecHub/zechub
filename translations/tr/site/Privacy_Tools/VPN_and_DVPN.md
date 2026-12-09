<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN ve dVPN

VPN, trafiğinizi başka biri tarafından işletilen bir sunucu üzerinden yönlendirerek internet sağlayıcınızdan ve ağınızdan gizler. Merkeziyetsiz (decentralized) VPN (dVPN), bu işi birçok bağımsız düğüme (node) dağıtır. Bu sayfada aralarındaki farkı, VPN seçerken nelere dikkat etmeniz gerektiğini ve Zcash ile ödeme yapabileceğiniz hizmetleri açıklıyoruz.

> **Ödeme yapmadan önce kontrol edin.** Daha önce burada Zcash kabul ettiği belirtilen bazı hizmetler artık bunu kabul etmiyor. Ödeme seçenekleri değişebilir; bu nedenle para göndermeden önce sağlayıcının kendi ödeme sayfasından doğrulayın.

## VPN mi, dVPN mi?

| | Geleneksel VPN | Merkeziyetsiz VPN (dVPN) |
| --- | --- | --- |
| Nasıl çalışır? | Cihazınızdan sağlayıcının işlettiği tek bir sunucuya şifreli bir tünel | Trafik, genellikle blokzincir (blockchain) tabanlı teşvikler sunan bağımsız düğümlerden oluşan bir ağ üzerinden yönlendirilir |
| Neyi gizler? | Etkinliğinizi bilgisayar korsanlarından, internet servis sağlayıcınızdan ve yerel ağlardan | Aynı şeyleri gizler; ayrıca tek bir kuruluşun tüm yolu izlemesi daha zordur |
| Başlıca güven riski | Sağlayıcının trafiğinizi kaydetmeyeceğine veya paylaşmayacağına güvenmeniz gerekir | Güven dağıtılmıştır, ancak düğüm kalitesi ve teşvikler değişiklik gösterir |
| Sansür | Sunucular engellenebilir veya kurallara uymaya zorlanabilir | Ağı merkezi bir otorite kontrol etmediğinden sansüre daha dayanıklıdır |
| Yaygın kullanım alanları | Gizli gezinme, coğrafi kısıtlamalı içeriklere erişim, halka açık Wi-Fi ağlarında korunma | Aynı kullanım alanları ve sansüre dayanıklılık |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## VPN'de nelere dikkat etmelisiniz?

1. **Güçlü şifreleme.** WireGuard veya OpenVPN gibi modern protokoller kullanın.
2. **Kayıt tutmama politikası,** tercihen bağımsız olarak denetlenmiş olanı.
3. **Yargı yetkisi.** Sağlayıcının nerede bulunduğunu ve hangi veri saklama yasalarının geçerli olduğunu kontrol edin.
4. **Bağlantı kesme anahtarı,** VPN bağlantısı kesilirse bağlantınızı sonlandırarak hiçbir verinin sızmamasını sağlar.
5. **Sızıntı koruması,** DNS ve WebRTC sızıntılarına karşı.
6. **Sunucu konumları,** diğer bölgelerdeki içeriklere erişmek ve gecikmeyi azaltmak için.
7. **Fiyat ve özellikler,** planın VPN'yi nasıl kullanacağınıza uygun olması için.

## Zcash ile ödeme

### NymVPN

[NymVPN](https://nym.com/), trafiği bir mixnet üzerinden yönlendirebilen merkeziyetsiz bir VPN'dir. Kişisel bilgi istemez ve ödeme sırasında BTCPay üzerinden korumalı ZEC kabul eder ([nasıl ödeme yapılır](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- **Korumalı (shielded) bir adres (address)** kullanarak gönderin. Şeffaf bir adresten göndermek de işe yarayabilir, ancak bu durumda adres ve tutar blokzincirde herkese açık olur. Nym'nın rehberinin yazıldığı sırada birleşik adresler desteklenmiyordu.
- Gösterilen tutarın tam olarak aynısını gönderin ve bir onay gelmesini bekleyin; bu genellikle birkaç dakika sürer. Aboneliğiniz hesabınıza tanımlanır ve erişim kodunuzu oluşturabilirsiniz.
- Herkes bir düğüm çalıştırıp ödül kazanabilir; bu da ağın merkeziyetsiz kalmasını sağlar.

Zcash cüzdanının trafiğini Nym üzerinden yönlendirmek için [Route Zcash Cüzdan Trafiğini Nym Mixnet Üzerinden Yönlendirme](/guides/nym-mixnet-wallet-setup) başlıklı sayfaya bakın. Kurulum için [Nym VPN](/guides/nym-vpn) sayfasına bakın.

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/), 2018'de Zcash korumalı ödemeleri desteklediğini duyurdu ([duyuru](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Bu seçeneğin hâlâ kullanılabilir olduğunu doğrulayamadık; bu nedenle ödeme sayfasını kontrol edin.

## ZEC kabul etmeyen gizlilik (privacy) VPN'leri

Bu hizmetler genellikle gizlilik için önerilir, ancak ödeme sayfalarında Zcash listelenmez.

| Hizmet | Kabul ettiği ödeme yöntemleri |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning ve nakit. Hesaplar, kişisel bilgi içermeyen rastgele bir numaradan oluşur. |
| [NordVPN](https://nordvpn.com/) | CoinGate üzerinden kripto para: Bitcoin, Ethereum, Litecoin, sabit coin'ler ve Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | BitPay üzerinden Bitcoin. |

Bu hizmetlerden birini kullanıyorsanız, önce bir takas hizmeti aracılığıyla kabul ettikleri kripto parayı ZEC ile satın alabilirsiniz. [Merkezi Takaslar](/using-zcash/centralized-swaps) sayfasına bakın ve bunun ödemeyi sizinle ilişkilendirebileceğini unutmayın.
