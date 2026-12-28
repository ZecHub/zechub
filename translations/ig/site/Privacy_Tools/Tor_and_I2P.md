<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor na I2P

Tor na I2P bụ netwọk abụọ na-ezo ebe okporo ụzọ ịntanetị gị si abịa. Ibe a na-akọwa ihe dị iche n’etiti ha, otu esi esi na Tor duzie e-akpa ego [wallet] Zcash, na ihe na-agaghị ekwe omume ugbu a maka Zcash nodes.

> **Azịza dị mkpirikpi.** Tor bụ nhọrọ bara uru maka ime ka njikọ e-akpa ego ma ọ bụ ịchọgharị ịntanetị bụrụ nke amaghị onye ji ya. Ọ dịghị node Zcash dị ugbu a na-eji I2P ekwurịta okwu. Ịrụ node site na Tor anaghị akwado ya ugbu a: zcashd kwụsịrị ịnata nkwado na 18 Julaị 2026, ma Zebra's Tor feature ka nwere nkwarụ n’elu iyi. Tor na-ezo *ebe ị nọ*, ọ bụghị *ihe ị na-eme on-chain*, ya mere Azụmahia [transaction] Oha [transparent] na-anọgide na-ihu ọha.

## Tor na I2P e jiri tụnyere

| | Tor | I2P |
| --- | --- | --- |
| Ihe ọ bụ | Netwọk na-esi na relay atọ duru okporo ụzọ ịntanetị gị | Netwọk mkpuchi peer-to-peer nke ezobere kpamkpam |
| Ọ na-eru web nkịtị | Ee, yana ọrụ onion | Mba, e wuru ya maka ọrụ dị n’ime I2P (email, nkata, torrents) |
| Nkwado Zcash | E-akpa ego nwere ike isi na ya jikọọ; lee n’okpuru | Ọ dịghị node Zcash dị ugbu a na-akwado ya |
| Ihe kacha mma e ji ya eme | Ime ka njikọ e-akpa ego na ịchọgharị ịntanetị bụrụ nke amaghị onye ji ya | Iru saịtị na ọrụ n’ekpugheghị adreesị gị |

Maka ntụnyere zuru ezu, lee [ntụnyere ọrụ I2P na Tor](https://geti2p.net/en/comparison/tor), na ibe [Privacy Guides gbasara Tor](https://www.privacyguides.org/en/tor/).

## Tor

[Tor](https://www.torproject.org/) bụ netwọk proxy. Ngwa na-ejikọ site na ya, a na-esikwa na netwọk Tor eduzi okporo ụzọ ha, nke na-ezo adreesị IP onye ọrụ n’ebe saịtị na sava ha na-agwa okwu nọ.

### Jiri Orbot duzie e-akpa ego ekwentị site na Tor

Orbot bụ netwọk nkeonwe mebere (VPN) anaghị akwụ ụgwọ, nke e mere maka ekwentị amamịghe ma na-eduzi okporo ụzọ si na ngwa niile dị na ngwaọrụ gị site na netwọk Tor.

Soro ntuziaka ndị a iji site na Tor duzie e-akpa ego Zcash. Biko mara na YWallet, nke nsụgharị mbụ nke ntuziaka a jiri, anaghịzi enweta nlekọta, ọ gaghịkwa eso netwọk ahụ mgbe Ironwood gasịrị, ya mere họrọ e-akpa ego a ka na-elekọta n’ibe [E-akpa ego](/using-zcash/wallets).

<PointList>

<PointItem n="1" title="Install Orbot">

Budata ma wụnye*Orbot* site n’ụlọ ahịa ngwa.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Mgbe i wụnyere ya, ozi ekele ga-apụta. Gaa n’ihu gaa na ibe mbụ nke *Orbot* ma pịa *'Tor Enabled Apps'.*

</PointItem>

<PointItem n="3" title="Select your wallet">

Nke a ga-eme ka ibe gosipụta ngwa ndị dakọtara na Tor n’ihuenyo. Chọta e-akpa ego Zcash gị na ndepụta ahụ ma hụ na ahọpụtara ya.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

Arịrịọ njikọ iji hazie VPN ga-apụta, nke ga-eme ka *Orbot* nwee ike nyochaa okporo ụzọ netwọk. *Orbot* ga-amalite ozugbo i kwadoro ikike a.

</PointItem>

<PointItem n="5" title="Check the connection">

Lelee ogwe ọrụ ma ọ bụ ibe mbụ Orbot iji chọpụta na Tor na-arụ ọrụ; a ga-egosi nke a mgbe ị hụrụ …Jikọrọ na netwọk Tor….

</PointItem>

</PointList>

*Ihe e kwesịrị ịma: Ọ bụrụ na netwọk ekwentị gị egbochi Tor, ị nwere ike iji Bridge Server dịka ụzọ ọzọ iji jikọọ.*

### Wụnye Tor na kọmputa

* Enwere ike ibudata ihe nchọgharị Tor na webụsaịtị gọọmentị; ị nwere ike ịnweta njikọ ahụ [ebe a](https://download.torproject.org/).

  Ụzọ kacha dị mfe isi wụnye Tor bụ iji Tor Browser Bundle. Ọ bụrụ na ịchọrọ nrụnye na-enweghị ihu onye ọrụ, ị nwere ike ịhọrọ ịwụnye daemon Tor iche.

*Ihe e kwesịrị ịma: Na ndabara, ngwugwu ihe nchọgharị Tor na-emepe onye na-ege SOCKS na tcp/9150, daemon Tor na-emepụtakwa onye na-ege SOCKS na tcp/9050.*

* Gụọ [ntuziaka nrụnye](https://support.torproject.org/little-t-tor/getting-started/installing/) maka sistemụ arụmọrụ gị, nke Tor Project nyere.

## I2P

[Invisible Internet Project](https://geti2p.net/en/about/intro) na-ezo ọdịnaya, isi mmalite na ebe ozi na-aga n’ebe ndị na-ekiri nọ.

### Wụnye I2P

E nwere ụzọ mmejuputa abụọ. [Java I2P](https://geti2p.net/en/download) mbụ na-arụ ọrụ na Windows, macOS, Linux na Android. [i2pd](https://i2pd.website/), nke e dere na C++, dị mfe karị, ọ bụkwa nhọrọ a na-ejikarị eme ihe na sava ma ọ bụ igwe na-enweghị nnukwu ike.

Mgbe ọ malitere ịrụ ọrụ, I2P na-emepe console dị n’ime igwe na `127.0.0.1:7657`, yana proxy na `127.0.0.1:4444` (HTTP) na `127.0.0.1:4447` (SOCKS). Atụla anya na ọ ga-amalite ngwa ngwa na mbido mbụ: I2P ga-arụrịrị tunnels gafee netwọk tupu ihe ọ bụla amalite ịrụ ọrụ, ọ na-adịkwa ngwa ngwa ka ọ na-anọkwu ogologo oge n’ịntanetị.

### I2P na Zcash

Biko mara na **ọ dịghị node Zcash dị ugbu a nke na-eji I2P ekwurịta okwu ozugbo.** Zebra enweghị nkwado I2P, zcashd enweghịkwa ya. Ọ bụrụ na ị hụ ntuziaka na-ekwu na ọ na-arụ node Zcash site na I2P, ọ na-akọwa ihe sọftụwia ahụ anaghị eme.

Ihe I2P bara uru n’ezie maka ya bụ ihe niile metụtara e-akpa ego: iru saịtị, ọgbakọ ma ọ bụ ọrụ n’ekpughereghị adreesị gị. Maka ime ka njikọ e-akpa ego n’onwe ya bụrụ nke amaghị onye ji ya, Tor bụ nhọrọ bara uru taa, ngalaba ndị dị n’okpuru na-akọwakwa ya.

## Jiri Tor rụọ node

Nke a bụ akụkụ kacha gbanwee, azịza eziokwu ya bụ na ọ siri ike ugbu a karịa ka ọ dị na mbụ.

**zcashd adịkwaghị.** Ọ kwụsịrị ịnata nkwado ma kwụsị ọrụ na 18 Julaị 2026 na block 3,417,100. Ọ gaghị amalitekwa ọzọ, ibe nbudata ya na-eweghachi 404, anaghịzi ebipụta ebe nchekwa apt. Ntuziaka ọ bụla na-agwa gị ka ị rụọ `zcashd -proxy=127.0.0.1:9050` anaghịzi emetụta ihe ọ bụla.

**Zebra enwebeghị ike ime ya.** Zebra bụ node a ka na-elekọta, ngwugwu netwọk ya nwekwara koodu njikọ dịpụrụ adịpụ maka Tor, mana agbanyụrụ atụmatụ ahụ na koodu `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

Akwụkwọ nkọwa ngwugwu ahụ na-ekwu otu ihe ahụ n’ụzọ doro anya: …Akwụsịla njikọ Tor ugbu a ruo mgbe emelitere dependency `x25519-dalek v1.2.0` nke `arti-client`.… E wepụkwara ọrụ `connect_isolated_tor` n’ọrụ. Ya mere, ọ dịghị ụzọ akwadoro isi rụọ node Zcash site na Tor taa.

Ọ bụrụ na ịchọrọ ka node ghara ikpughe njirimara netwọk gị ugbu a, ụzọ nwere ike ịrụ ọrụ bụ itinye igwe ahụ dum n’azụ Tor ma ọ bụ VPN n’ogo sistemụ arụmọrụ, kama ịhazi node ahụ n’onwe ya. Nke a na-echebe ebe igwe gị dị na netwọk n’enweghị ịdabere na atụmatụ node ndị a na-ewubeghị.

## Ihe ị ka nwere ike ime taa

- **Jiri Orbot duzie e-akpa ego gị site na Tor** na ekwentị, dịka akọwara n’elu. Nke a bụ nhọrọ bara uru nye ọtụtụ mmadụ, ọ na-ezokwa adreesị IP gị n’ebe sava lightwalletd e-akpa ego gị na-agwa okwu nọ
- **Jiri ihe nchọgharị Tor** maka ndị na-enyocha block, ọgbakọ na ihe ọ bụla ọzọ ị na-achọghị ka e jikọta gị na ya site na adreesị
- **Cheta ihe Tor na-adịghị ezo.** Ọ na-eme ka ebe ị nọ na netwọk bụrụ nke amaghị onye ji ya, ọ bụghị ihe ị na-eme on-chain. Izipụ ego site na adreesị Oha ka bụ ihe a na-ahụ n’ihu ọha, ego na-agafe n’etiti shielded [shielded] pools ka na-ebipụta ego ole ahụ. Lee [Shielded Pools](/using-zcash/shielded-pools) ka ị mata ihe na-anọgide na-apụta

## Ibe ndị metụtara ya

- [VPN na DVPN](/privacy-tools/vpn-and-dvpn): Nhọrọ VPN ndị ọzọ na otú e si atụnyere ha
- [Ihe nchọgharị weebụ](/privacy-tools/web-browsers): Ime ka ihe nchọgharị sie ike maka Nzuzo [privacy] kwa ụbọchị
- [Arti](/privacy-tools/arti-tor): ngwa Rust nke Tor Project
- [Ngwa ozi nzuzo](/privacy-tools/secure-messengers): ngwá ọrụ [tools] nkwurịta okwu nkeonwe
- [Ihe Onye Nyocha Block Pụrụ Ịhụ](/zcash-tech/what-a-block-explorer-can-see): ihe Nzuzo n’ogo netwọk na-echebe na ihe ọ naghị echebe
- [Shielded Pools](/using-zcash/shielded-pools): ihe na-anọgide na-apụta on-chain ọbụna mgbe e ji nzuzo n’ogo netwọk kanta njirimara
