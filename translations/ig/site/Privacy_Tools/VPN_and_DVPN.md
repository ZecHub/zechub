<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/VPN_and_DVPN.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Dezie Ibe"/>
</a>



# VPN & dVPN

VPN na-ezochi okporo ụzọ ịntanetị gị n’aka onye na-enye gị ọrụ ịntanetị na netwọk gị site n’iziga ya n’ụzọ sava onye ọzọ na-arụ ọrụ. VPN enweghị onye nwe etiti (dVPN) na-ekesa ọrụ ahụ n’etiti ọtụtụ node nọọrọ onwe ha. Ibe a na-akọwa ihe dị iche, ihe ị ga-achọ mgbe ị na-ahọrọ otu, na ọrụ ndị ị ga-eji Zcash kwụọ ụgwọ.

> **Lelee tupu ị kwụọ ụgwọ.** Ọtụtụ ọrụ e depụtara ebe a n’oge gara aga dị ka ndị na-anabata Zcash anaghịzi anabata ya taa. Nhọrọ ịkwụ ụgwọ na-agbanwe, ya mere chọpụta nke a na ibe ịkwụ ụgwọ nke onye na-enye ọrụ ahụ tupu iziga ego.

## VPN ka ọ bụ dVPN?

| | VPN ọdịnala | VPN enweghị onye nwe etiti (dVPN) |
| --- | --- | --- |
| Otú o si arụ ọrụ | Ọwara nzobe ederede [encryption] si na ngwaọrụ gị ruo n’otu sava onye na-enye ọrụ na-arụ | A na-ebugharị okporo ụzọ site na netwọk node nọọrọ onwe ha, ọtụtụ mgbe site n’iji mkpali ndị dabeere na blockchain |
| Ihe ọ na-ezochi | Ihe ị na-eme n’aka ndị ohi kọmputa, onye na-enye gị ọrụ ịntanetị na netwọk mpaghara | Otu ihe ahụ, ma ọ na-esiri otu ụlọ ọrụ ike ilele ụzọ niile |
| Isi ihe ize ndụ dị na ntụkwasị obi | Ị ga-atụkwasị onye na-enye ọrụ ahụ obi na ọ gaghị edekọ ma ọ bụ kesaa okporo ụzọ gị | A na-ekesa ntụkwasị obi, mana ogo node na mkpali ha na-adị iche |
| Mgbochi ozi | Enwere ike igbochi sava ma ọ bụ nye iwu ka ha rube isi | Ọ na-eguzogide nke ọma karị, ebe ọ bụ na ọ dịghị ikike etiti na-achịkwa netwọk ahụ |
| Ihe a na-ejikarị ya eme | Iji chọgharịa na Nzuzo [privacy], ịnweta ọdịnaya a machibidoro na mpaghara ụfọdụ, na nchedo mgbe ị na-eji Wi-Fi ọha | Otu ihe ahụ, tinyere iguzogide mgbochi ozi |

![image223](/content-images/image-223-399e3015e7.webp)

<DvpnDiagram />

## Ihe ị ga-achọ na VPN

1. **Nzobe ederede siri ike.** Jiri usoro ọgbara ọhụrụ dịka WireGuard ma ọ bụ OpenVPN.
2. **Iwu na-ekwu na ha anaghị edekọ ihe ị na-eme,** nke ka mma ma ọ bụrụ na ndị nọọrọ onwe ha enyochala ya.
3. **Ebe iwu si achị.** Lelee ebe onye na-enye ọrụ ahụ dị na iwu nchekwa data ndị metụtara ya.
4. **Mgbanwe na-akwụsị njikọ,** nke na-ebipụ njikọ gị ma VPN akwụsị ịrụ ọrụ, ka ihe ọ bụla ghara ịpụ.
5. **Nchedo megide ntapu** DNS na ntapu WebRTC.
6. **Ebe sava dị,** iji nweta ọdịnaya na mpaghara ndị ọzọ na iji belata oge nzaghachi.
7. **Ọnụ ahịa na atụmatụ ọrụ,** ka atụmatụ ahụ kwekọọ n’otú ị ga-esi eji ya.

## Iji Zcash kwụọ ụgwọ

### NymVPN

[NymVPN](https://nym.com/) bụ VPN decentralized nke nwere ike izipu okporo ụzọ data site na netwọk ngwakọta [mixnet]. Ọ naghị arịọ maka ozi gbasara onwe onye, ọ na-anabatakwa nke e chebere echebe [shielded] ZEC mgbe a na-akwụ ụgwọ, site na BTCPay ([otu esi akwụ ụgwọ](https://support.nym.com/hc/en-us/articles/38626320242833-Paying-for-NymVPN-with-ZEC-Zcash)).

- Ziga site na **Adreesị akpa ego nke e chebere echebe.** Izipụ site na Adreesị akpa ego Oha nwekwara ike ịrụ ọrụ, mana mgbe ahụ a na-ahụ Adreesị akpa ego [address] ahụ na ego ole ahụ n’ihu ọha na blockchain. N’oge e bipụtara ntuziaka Nym, akwadoghị adreesị jikọtara ọnụ.
- Ziga kpọmkwem ego egosiri, wee chere otu nkwenye, nke na-ewekarị nkeji ole na ole. A ga-etinye ego ndebanye aha gị na akaụntụ gị, ị ga-enwekwa ike ịmepụta koodu nnweta gị.
- Onye ọ bụla nwere ike ịrụ ọrụ node ma nweta ụgwọ ọrụ, nke na-eme ka netwọk ahụ bụrụ nke enweghị onye nwe etiti.

Iji bugharịa okporo ụzọ e-akpa ego Zcash site na Nym, lee [Bugharịa Okporo Ụzọ e-Akpa Ego Zcash Gafee Nym Mixnet](/guides/nym-mixnet-wallet-setup). Maka nhazi, lee [Nym VPN](/guides/nym-vpn).

### Private Internet Access

[Private Internet Access (PIA)](https://www.privateinternetaccess.com/) kwupụtara na ọ na-akwado ịkwụ ụgwọ Zcash nke e chebere echebe na 2018 ([ọkwa](https://www.privateinternetaccess.com/blog/private-internet-access-now-accepts-anonymous-zcash-shielded-payments/)). Anyị enweghị ike ịchọpụta na nhọrọ a ka dị, ya mere lelee ibe ịkwụ ụgwọ ya.

## VPN Nzuzo ndị na-anaghị anabata ZEC

A na-atụkarị aro ndị a maka Nzuzo, mana ibe ịkwụ ụgwọ ha edepụtaghị Zcash.

| Ọrụ | Ihe ọ na-anabata |
| --- | --- |
| [Mullvad](https://mullvad.net/en) | Monero, Bitcoin, Bitcoin Cash, Lightning na ego nkịtị. Akaụntụ bụ nọmba e mepụtara na-enweghị usoro, enweghịkwa nkọwa nkeonwe. |
| [NordVPN](https://nordvpn.com/) | Crypto site na CoinGate: Bitcoin, Ethereum, Litecoin, stablecoins na Dogecoin. |
| [ExpressVPN](https://www.expressvpn.com/) | Bitcoin site na BitPay. |

Ọ bụrụ na ị jiri otu n’ime ndị a, ị nwere ike buru ụzọ jiri ọrụ Mgbawe [swap] zụta mkpụrụ ego ha na-anabata site na ZEC. Lee [Mgbanwe Etiti](/using-zcash/centralized-swaps), ma cheta na nke a nwere ike jikọta ịkwụ ụgwọ ahụ na gị.
