<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# VPN da dVPN

VPN yana ɓoye zirga-zirgar intanet ɗinku daga mai ba ku intanet da kuma hanyar sadarwarku ta hanyar tura ta ta uwar garken da wani ke sarrafawa. VPN mai rarraba iko (decentralized VPN, dVPN) yana rarraba wannan aiki tsakanin node masu zaman kansu da yawa. Wannan shafi yana bayyana bambancinsu, abubuwan da za ku duba yayin zaɓar ɗaya, da kuma ayyukan da za ku iya biya da Zcash.

> **Ku bincika kafin ku biya.** Wasu ayyuka da a da aka lissafa a nan a matsayin waɗanda ke karɓar Zcash ba sa karɓarsa a yau. Zaɓuɓɓukan biyan kuɗi suna canzawa, don haka ku tabbatar a shafin biyan kuɗi na mai samar da sabis kafin ku aika kuɗi.

## VPN ko dVPN?

| | VPN na gargajiya | VPN mai rarraba iko (dVPN) |
| --- | --- | --- |
| Yadda yake aiki | Rami mai rufaffen bayanai daga na'urarku zuwa uwar garke ɗaya da mai samar da sabis ke sarrafawa | Ana tura zirga-zirga ta hanyar sadarwar node masu zaman kansu, sau da yawa tare da ƙarfafawa bisa sarkar tubalan |
| Abin da yake ɓoyewa | Ayyukanku daga masu kutse, mai ba ku intanet da hanyoyin sadarwa na gida | Haka nan, kuma yana da wuya wani ɓangare guda ya sa ido kan dukkan hanyar |
| Babban haɗarin amana | Dole ne ku amince wa mai samar da sabis cewa ba zai rubuta ko raba zirga-zirgar ku ba | An rarraba amana, amma ingancin node da ƙarfafawa suna bambanta |
| Takunkumin intanet | Ana iya toshe uwar garke ko a tilasta musu bin umarni | Ya fi jurewa, domin babu wata hukuma ta tsakiya da ke sarrafa hanyar sadarwar |
| Amfani da aka saba | Bincike na sirri, abun ciki da aka takaita bisa yanki, kariya a Wi-Fi na jama'a | Haka nan, da kariya daga takunkumin intanet |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Abubuwan da za a duba a VPN

1. **Rufaffen bayanai mai ƙarfi.** Ku yi amfani da ƙa'idojin zamani kamar WireGuard ko OpenVPN.
2. **Manufar rashin adana bayanai,** musamman wadda aka tantance da kanta ba tare da dogaro da mai samar da sabis ba.
3. **Yankin doka.** Ku bincika inda mai samar da sabis yake da kuma dokokin adana bayanai da ake amfani da su.
4. **Maɓallin katse haɗi,** wanda ke katse haɗinku idan VPN ya daina aiki, don kada wani bayani ya fita.
5. **Kariya daga zubewar bayanai** ta DNS da zubewar WebRTC.
6. **Wuraren uwar garke,** don samun damar abun ciki a wasu yankuna da rage jinkiri.
7. **Farashi da fasaloli,** don shirin ya dace da yadda za ku yi amfani da shi.

## Biyan kuɗi da Zcash

### NymVPN

[NymVPN](https://nym.com/) VPN ne mai rarraba iko wanda zai iya tura zirga-zirga ta hanyar mixnet. Ba ya neman bayanan sirri, kuma yana karɓar biyan kuɗi na ZEC masu kariya ta sirri a lokacin biya ta BTCPay ([yadda ake biya](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Ku aika daga **adireshin karbar kudi mai kariya ta sirri.** Aika daga adireshi bayyane ga jama'a na iya aiki, amma adireshin da adadin za su kasance a bayyane ga jama'a a sarkar tubalan. A lokacin jagorar Nym, ba a tallafa wa adireshoshin haɗaka ba.
- Ku aika da ainihin adadin da aka nuna, sannan ku jira tabbaci ɗaya, wanda yawanci yakan ɗauki 'yan mintuna. Za a saka kuɗin biyan kuɗin shiga asusunku, sannan za ku iya ƙirƙirar lambar shiga.
- Kowa na iya gudanar da node ya sami lada, wanda ke sa hanyar sadarwar ta kasance mai rarraba iko.

Don tura zirga-zirgar wallet na Zcash ta hanyar Nym, ku duba [Route Zcash Wallet Traffic Over the Nym Mixnet](/guides/nym-mixnet-wallet-setup). Don saitawa, ku duba [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) ta sanar da tallafawa biyan kuɗi na Zcash masu kariya ta sirri a 2018 ([sanarwa](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Ba mu iya tabbatar da cewa har yanzu ana iya amfani da wannan zaɓi ba, don haka ku duba shafinta na biyan kuɗi.

## VPNs na sirrin kudi waɗanda ba sa karɓar ZEC

Ana yawan ba da shawarar waɗannan don sirrin kudi, amma shafukansu na biyan kuɗi ba su lissafa Zcash.

| Sabis | Abin da yake karɓa |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning da kuɗin tsabar hannu. Asusu lambobi ne na bazata, ba tare da bayanan sirri ba. |
| [NordVPN](https://nordvpn.com/) | Kuɗaɗen crypto ta hanyar CoinGate: Bitcoin, Ethereum, Litecoin, stablecoins da Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin ta hanyar BitPay. |

Idan kun yi amfani da ɗaya daga cikin waɗannan, za ku iya fara sayen kuɗin da yake karɓa da ZEC ta hanyar sabis na swap. Ku duba [Musayar Kuɗi ta Tsakiya](/using-zcash/centralized-swaps), kuma ku tuna cewa hakan na iya danganta biyan kuɗin da ku.
