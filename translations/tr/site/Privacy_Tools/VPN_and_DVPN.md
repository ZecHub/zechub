<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Sayfayı Düzenle"/>
</a>



# VPN ve dVPN

VPN, trafiğinizi başka birinin işlettiği bir sunucu üzerinden göndererek internet sağlayıcınızdan ve ağınızdan gizler. Merkeziyetsiz bir VPN (dVPN) bu işi birçok bağımsız düğüme dağıtır. Bu sayfa aralarındaki farkı, seçim yaparken nelere dikkat etmeniz gerektiğini ve hangi hizmetler için Zcash ile ödeme yapabileceğinizi açıklar.

> **Ödeme yapmadan önce kontrol edin.** Daha önce burada Zcash kabul ettiği belirtilen bazı hizmetler artık kabul etmiyor. Ödeme seçenekleri değişebilir; bu nedenle para göndermeden önce sağlayıcının kendi ödeme sayfasından doğrulayın.

## VPN mi, dVPN mi?

| | Geleneksel VPN | Merkeziyetsiz VPN (dVPN) |
| --- | --- | --- |
| Nasıl çalışır | Cihazınızdan sağlayıcının işlettiği tek bir sunucuya şifrelenmiş tünel | Trafik, çoğu zaman blokzincir tabanlı teşvikler sunan bağımsız düğümlerden oluşan bir ağ üzerinden yönlendirilir |
| Neleri gizler | Etkinliğinizi bilgisayar korsanlarından, internet servis sağlayıcınızdan ve yerel ağlardan | Aynı şeyleri gizler; ayrıca tek bir kuruluşun tüm yolu izlemesi daha zordur |
| Başlıca güven riski | Sağlayıcının trafiğinizi kaydetmeyeceğine veya paylaşmayacağına güvenmeniz gerekir | Güven dağıtılmıştır; ancak düğüm kalitesi ve teşvikler farklılık gösterir |
| Sansür | Sunucular engellenebilir veya kurallara uymaya zorlanabilir | Ağı kontrol eden merkezi bir otorite olmadığından daha dirençlidir |
| Yaygın kullanımlar | Gizli gezinme, coğrafi kısıtlamalı içerik, halka açık Wi-Fi ağlarında koruma | Aynı kullanımların yanı sıra sansüre direnç |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## VPN seçerken nelere dikkat etmeli?

1. **Güçlü şifreleme.** WireGuard veya OpenVPN gibi modern protokoller kullanın.
2. **Kayıt tutmama politikası,** tercihen bağımsız olarak denetlenmiş olanı.
3. **Yargı yetkisi.** Sağlayıcının nerede bulunduğunu ve hangi veri saklama yasalarının geçerli olduğunu kontrol edin.
4. **Kill switch,** VPN bağlantısı kesilirse bağlantınızı keserek hiçbir verinin sızmamasını sağlar.
5. **DNS ve WebRTC sızıntılarına karşı koruma.**
6. **Sunucu konumları,** diğer bölgelerdeki içeriklere erişmek ve gecikmeyi azaltmak için.
7. **Fiyat ve özellikler,** planın kullanım şeklinize uygun olması için.

## Zcash ile ödeme

### NymVPN

[NymVPN](https://nym.com/), trafiği bir mixnet üzerinden yönlendirebilen merkeziyetsiz bir VPN'dir. Kişisel bilgi istemez ve ödeme sırasında BTCPay üzerinden korumalı ZEC kabul eder ([ödeme yöntemi](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- **Korumalı bir adres** kullanarak gönderin. Şeffaf bir adresten gönderim yine de işe yarayabilir, ancak bu durumda adres ve tutar blokzincirde herkese açık olur. Nym'in rehberinin hazırlandığı sırada birleşik adresler desteklenmiyordu.
- Gösterilen tutarın aynısını gönderin ve ardından genellikle birkaç dakika süren bir onay bekleyin. Aboneliğiniz hesaba tanımlanır ve erişim kodunuzu oluşturabilirsiniz.
- Herkes düğüm çalıştırıp ödül kazanabilir; bu da ağı merkeziyetsiz tutar.

Zcash cüzdanının trafiğini Nym üzerinden yönlendirmek için [Route Zcash Cüzdan Trafiğini Nym Mixnet Üzerinden Yönlendirme](/guides/nym-mixnet-wallet-setup) sayfasına bakın. Kurulum için [Nym VPN](/guides/nym-vpn) sayfasına bakın.

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/), 2018'de Zcash korumalı ödemeleri desteklediğini duyurdu ([duyuru](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Bu seçeneğin hâlâ mevcut olduğunu doğrulayamadık; bu nedenle ödeme sayfasını kontrol edin.

## ZEC kabul etmeyen gizlilik VPN'leri

Bunlar gizlilik için sıklıkla önerilir, ancak ödeme sayfalarında Zcash listelenmez.

| Hizmet | Kabul ettiği ödeme yöntemleri |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning ve nakit. Hesaplar rastgele bir numaradan oluşur; kişisel bilgi gerekmez. |
| [NordVPN](https://nordvpn.com/) | CoinGate üzerinden kripto: Bitcoin, Ethereum, Litecoin, stablecoin'ler ve Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | BitPay üzerinden Bitcoin. |

Bu hizmetlerden birini kullanıyorsanız, önce bir takas hizmeti aracılığıyla kabul ettikleri coini ZEC ile satın alabilirsiniz. [Merkezi Takaslar](/using-zcash/centralized-swaps) sayfasına bakın ve bunun ödemeyi sizinle ilişkilendirebileceğini unutmayın.
