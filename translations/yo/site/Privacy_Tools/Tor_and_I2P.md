<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor àti I2P

Tor àti I2P jẹ́ nẹ́tíwọ́ọ̀kì méjì tó ń fi ibi tí ìrìnàjò dátà rẹ ti wá pamọ́. Ojú-ìwé yìí ṣàlàyé bí wọ́n ṣe yàtọ̀, bí o ṣe lè darí Àpò Owó (wallet) Zcash rẹ lajúpọ̀ Tor, àti ohun tí kò ṣeé ṣe lónìí fún àwọn nódù Zcash.

> **Ìdáhùn kúkúrú.** Tor ni àṣàyàn tó wúlò jù fún ṣíṣe Àpò Owó rẹ tàbí ìsopọ̀ ìwádìí lórí ayélujára di aláìlórúkọ. Kò sí nódù Zcash kankan lọ́wọ́lọ́wọ́ tó ń lo I2P. Kò ṣeé ṣe láti ṣiṣẹ́ nódù lórí Tor lọ́wọ́lọ́wọ́: zcashd dé òpin àkókò ìtìlẹ́yìn rẹ̀ ní ọjọ́ 18 Oṣù Keje ọdún 2026, àti pé ẹ̀yà Tor ti Zebra ṣì jẹ́ ohun tí a ti mú ṣiṣẹ́ kúrò ní ẹ̀ka àkọ́kọ́ rẹ̀. Tor ń fi *ibi tí o wà* pamọ́, kì í ṣe *ohun tí o ń ṣe lórí on-chain*, nítorí náà àwọn ìṣípò owó Gbangba ṣì jẹ́ ohun tí gbogbo ènìyàn lè rí.

## Àfiwé Tor àti I2P

| | Tor | I2P |
| --- | --- | --- |
| Ohun tó jẹ́ | Nẹ́tíwọ́ọ̀kì tó ń darí ìrìnàjò dátà rẹ gba àwọn relé mẹ́ta kọjá | Nẹ́tíwọ́ọ̀kì àfikún ẹlẹgbẹ-si-ẹlẹgbẹ tí a ti ṣe ìṣàmìpamọ́ rẹ ní kíkún |
| Ṣé ó lè dé ayélujára déédéé | Béẹ̀ ni, àti àwọn iṣẹ́ onion | Rárá, a ṣe é fún àwọn iṣẹ́ inú I2P (ìméèlì, ìfọ̀rọ̀wérọ̀, torrents) |
| Ìtìlẹ́yìn Zcash | Àwọn Àpò Owó lè so mọ́ ọn; wo ìsọ̀rọ̀ tó wà ní ìsàlẹ̀ | Kò sí nódù Zcash lọ́wọ́lọ́wọ́ tó ń ṣe àtìlẹ́yìn fún un |
| Ohun tó dára jù láti lò ó fún | Ṣíṣe àwọn ìsopọ̀ Àpò Owó àti ìwádìí lórí ayélujára di aláìlórúkọ | Dídé àwọn ojúlé àti iṣẹ́ láìṣí Àdírẹ́sì rẹ payá |

Fún àfiwé ní kúlẹ̀kúlẹ̀, wo [àfiwé iṣẹ́ I2P pẹ̀lú Tor](https://geti2p.net/en/comparison/tor), àti ojú-ìwé [Privacy Guides nípa Tor](https://www.privacyguides.org/en/tor/).

## Tor

[Tor](https://www.torproject.org/) jẹ́ nẹ́tíwọ́ọ̀kì aṣojú. Àwọn ohun èlò ìṣiṣẹ́ ń sopọ̀ mọ́ ọn, ó sì ń darí ìrìnàjò dátà wọn gba nẹ́tíwọ́ọ̀kì Tor kọjá, èyí tó ń fi àdírẹ́sì IP olùlò pamọ́ fún àwọn ojúlé àti olupin tí wọ́n bá ń bá sọ̀rọ̀.

### Darí Àpò Owó alágbèéká gba Tor kọjá pẹ̀lú Orbot

Orbot jẹ́ nẹ́tíwọ́ọ̀kì aládàáni foju (VPN) ọ̀fẹ́ tí a ṣe fún fóònù alágbèéká, tó ń darí ìrìnàjò dátà láti gbogbo àwọn ohun èlò inú ẹ̀rọ rẹ gba nẹ́tíwọ́ọ̀kì Tor kọjá.

Tẹ̀lé àwọn ìtọ́ni wọ̀nyí láti darí Àpò Owó Zcash gba Tor kọjá. Ṣàkíyèsí pé YWallet, èyí tí àwọn ẹ̀dà àtijọ́ ti ìtọ́sọ́nà yìí lò, kò ní ìtọ́jú mọ́, kò sì ní tẹ̀lé nẹ́tíwọ́ọ̀kì náà lẹ́yìn Ironwood, nítorí náà yan Àpò Owó tí a ṣì ń tọ́jú láti ojú-ìwé [Wallets](/using-zcash/wallets).

<PointList>

<PointItem n="1" title="Install Orbot">

Gba Orbot sílẹ̀, kí o sì fi í sórí ẹrọ rẹ.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Lẹ́yìn fífi sori ẹrọ, ìfiránṣẹ́ ìkíni yóò hàn. Tẹ̀síwájú sí ojú-ìwé ìbẹ̀rẹ̀ *Orbot* kí o sì tẹ *‘Tor Enabled Apps’*.

</PointItem>

<PointItem n="3" title="Select your wallet">

Ojú-ìwé kan yóò hàn lójú ìbòjú tí yóò ṣe àfihàn àwọn ohun èlò tó bá Tor mu. Wa Àpò Owó Zcash rẹ nínú àkójọ náà, kí o sì rí i dájú pé o ti yan án.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

Ìbéèrè ìsopọ̀ láti ṣètò VPN yóò hàn, èyí tí yóò jẹ́ kí *Orbot* ṣe àkíyèsí ìrìnàjò dátà nẹ́tíwọ́ọ̀kì náà. *Orbot* yóò bẹ̀rẹ̀ lẹ́yìn tí o bá fọwọ́ sí àṣẹ yìí.

</PointItem>

<PointItem n="5" title="Check the connection">

Ṣàyẹ̀wò ọ̀pá iṣẹ́ tàbí ojú-ìwé ìbẹ̀rẹ̀ Orbot láti rí i dájú pé Tor ń ṣiṣẹ́. Ìfìdí rẹ̀ múlẹ̀ nígbà tí o bá rí “Connected to the Tor network”.

</PointItem>

</PointList>

*Àkíyèsí: Tí nẹ́tíwọ́ọ̀kì alágbèéká rẹ bá dí Tor, o lè lo Olupin Afárá gẹ́gẹ́ bí ọ̀nà míì láti sopọ̀.*

### Fi Tor sórí kọ̀ǹpútà

* A lè gba ẹ̀rọ aṣàwárí Tor sílẹ̀ láti ojúlé ìjọba rẹ̀; o lè wọlé sí ọ̀nà asopọ̀ náà [níbí](https://download.torproject.org/).

 Ọ̀nà tó rọrùn jù láti fi Tor sori ẹrọ ni lílo Tor Browser Bundle. Tí o bá fẹ́ ìfisórí ẹ̀rọ láìsí àwòrán ìbánisọ̀rọ̀, o lè yan láti fi daemon Tor sori ẹrọ lọ́tọ̀.

*Àkíyèsí: Ní ìbẹ̀rẹ̀, Tor Browser bundle máa ń ṣí olùgbọ́ SOCKS lórí tcp/9150, daemon Tor sì máa ń ṣí olùgbọ́ SOCKS lórí tcp/9050.*

* Wo [ìtọ́ni fífi sori ẹrọ](https://support.torproject.org/little-t-tor/getting-started/installing/) tó bá ètò iṣẹ́ ẹ̀rọ rẹ mu, gẹ́gẹ́ bí Tor Project ṣe pèsè rẹ̀.

## I2P

[Invisible Internet Project](https://geti2p.net/en/about/intro) ń fi àkóónú, orísun àti ibi tí àwọn ìfiránṣẹ́ ń lọ pamọ́ fún àwọn olùwòran.

### Fi I2P sori ẹrọ

Ọ̀nà ìmúṣẹ méjì ló wà. Ẹ̀dà àtilẹ̀wá [Java I2P](https://geti2p.net/en/download) ń ṣiṣẹ́ lórí Windows, macOS, Linux àti Android. [i2pd](https://i2pd.website/), tí a kọ ní C++, fẹ́ẹ́rẹ́ sí i, ó sì sábà máa ń jẹ́ àṣàyàn fún olupin tàbí ẹ̀rọ tí agbára rẹ̀ kéré.

Nígbà tí ó bá ń ṣiṣẹ́, I2P máa ń ṣí console agbègbè kan lórí `127.0.0.1:7657` àti àwọn aṣojú lórí `127.0.0.1:4444` (HTTP) àti `127.0.0.1:4447` (SOCKS). Máa retí pé yóò gba ìṣẹ́jú mélòó kan ní ìgbà àkọ́kọ́ tí o bá bẹ̀rẹ̀ rẹ̀: I2P gbọ́dọ̀ kọ́ àwọn ojú-ọ̀nà inú nẹ́tíwọ́ọ̀kì kí ohunkóhun tó lè ṣiṣẹ́, yóò sì máa yára sí i bí ó ṣe ń wà lórí ayélujára fún ìgbà pípẹ́ sí i.

### I2P àti Zcash

Mọ̀ pé **kò sí nódù Zcash lọ́wọ́lọ́wọ́ tó lè lo I2P láìsí àfikún.** Zebra kò ní ìtìlẹ́yìn fún I2P, bẹ́ẹ̀ ni zcashd kò ní í ṣe. Tí o bá rí ìtọ́sọ́nà kan tó sọ pé a lè ṣiṣẹ́ nódù Zcash lórí I2P, ó ń ṣàpèjúwe ohun tí ẹ̀rọ ìṣiṣẹ́ náà kò lè ṣe.

Ohun tí I2P wúlò fún níbí gan-an ni gbogbo ohun tó yí Àpò Owó ká: dídé ojúlé, àpéjọ tàbí iṣẹ́ kan láìṣí Àdírẹ́sì rẹ payá. Fún ṣíṣe ìsopọ̀ Àpò Owó fúnra rẹ̀ di aláìlórúkọ, Tor ni àṣàyàn tó wúlò jù lónìí, àwọn abala tó tẹ̀lé yìí sì ṣàlàyé rẹ̀.

## Ṣiṣe nódù lórí Tor

Èyí ni apá tó ti yí padà jù lọ, àti pé ìdáhùn òtítọ́ ni pé ó nira sí i báyìí ju bí ó ti rí tẹ́lẹ̀ lọ.

**zcashd kò sí mọ́.** Ó dé òpin àkókò ìtìlẹ́yìn rẹ̀, ó sì dá iṣẹ́ dúró ní ọjọ́ 18 Oṣù Keje ọdún 2026 ní Búlọ́ọ̀kù 3,417,100. Kò ní tún bẹ̀rẹ̀, ojú-ìwé ìgbàsílẹ̀ rẹ̀ ń dá ìdáhùn 404 padà, a kò sì tún ń pèsè ibi ìkópamọ́ apt náà. Kò sí ìtọ́ni kankan tó ń sọ fún ọ láti ṣiṣẹ́ `zcashd -proxy=127.0.0.1:9050` tó ṣì kan ohunkóhun mọ́.

**Zebra kò tíì lè ṣe é.** Zebra ni nódù tí a ṣì ń tọ́jú, àpò nẹ́tíwọ́ọ̀kì rẹ̀ sì ní kóòdù ìsopọ̀ tí a yà sọ́tọ̀ fún Tor, ṣùgbọ́n a ti fi ẹ̀yà yìí sínú àkíyèsí kóòdù ní `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

Àkọsílẹ̀ àpò kóòdù náà sọ ohun kan náà ní tààràtà: *“Àwọn ìsopọ̀ Tor ti wa ni pípá lọ́wọ́lọ́wọ́ títí tí a ó fi ṣe àtúnṣe àfikún `x25519-dalek v1.2.0` ti `arti-client`.”* A tún ti fi iṣẹ́ `connect_isolated_tor` sínú àkíyèsí kóòdù pẹ̀lú rẹ̀. Nítorí náà, kò sí ọ̀nà tí a fọwọ́ sí láti ṣiṣẹ́ nódù Zcash lórí Tor lónìí.

Tí o bá nílò àìlórúkọ ní ìpele nódù báyìí, ọ̀nà tó ṣeé ṣiṣẹ́ ni láti fi gbogbo ẹ̀rọ náà sí ẹ̀yìn Tor tàbí VPN ní ìpele ètò iṣẹ́ ẹ̀rọ, dípò ṣíṣètò nódù fúnra rẹ̀. Èyí ń dáàbò bo ibi tí nẹ́tíwọ́ọ̀kì rẹ wà láìgbọ́dọ̀ gbẹ́kẹ̀ lé àwọn ẹ̀yà nódù tí a kò tíì ṣe.

## Ohun tí o ṣì lè ṣe lónìí

- **Darí Àpò Owó rẹ gba Tor kọjá** pẹ̀lú Orbot lórí fóònù alágbèéká, gẹ́gẹ́ bí a ti ṣàlàyé lókè. Èyí ni àṣàyàn tó wúlò fún ọ̀pọ̀ ènìyàn, ó sì ń fi àdírẹ́sì IP rẹ pamọ́ fún olupin lightwalletd tí Àpò Owó rẹ ń bá sọ̀rọ̀
- **Lo Tor Browser** fún àwọn olùwádìí Búlọ́ọ̀kù, àwọn àpéjọ àti ohunkóhun mìíràn tí o kò bá fẹ́ kí wọ́n so mọ́ Àdírẹ́sì rẹ
- **Rántí ohun tí Tor kò fi pamọ́.** Ó ń sọ ibi tí nẹ́tíwọ́ọ̀kì rẹ wà di aláìlórúkọ, kì í ṣe ìṣe rẹ lórí on-chain. Rírán owó láti Àdírẹ́sì Gbangba ṣì jẹ́ ohun tí gbogbo ènìyàn lè rí, iye owó tó bá kọjá láàárín àwọn Púùlù Tí a dáàbò bò (shielded pools) ṣì máa ń tẹ̀ jáde. Wo [Shielded Pools](/using-zcash/shielded-pools) láti mọ ohun tó ṣì hàn gbangba

## Àwọn ojú-ìwé tó jọmọ́

- [VPN àti DVPN](/privacy-tools/vpn-and-dvpn): àwọn àṣàyàn míì sí VPN àti bí wọ́n ṣe yàtọ̀
- [Àwọn Ẹ̀rọ Aṣàwárí Ayélujára](/privacy-tools/web-browsers): bí a ṣe lè mú ààbò aṣàwárí ayélujára lágbára fún Àṣírí ojoojúmọ́
- [Arti](/privacy-tools/arti-tor): oníbàárà Rust ti Tor Project
- [Àwọn Ohun Èlò Ìfọ̀rọ̀wérọ̀ Àṣírí](/privacy-tools/secure-messengers): àwọn ohun èlò ìbánisọ̀rọ̀ àṣírí
- [Ohun Tí Olùwádìí Búlọ́ọ̀kù Lè Rí](/zcash-tech/what-a-block-explorer-can-see): ohun tí ààbò ìpele nẹ́tíwọ́ọ̀kì lè dáàbò bo àti ohun tí kò lè dáàbò bo
- [Shielded Pools](/using-zcash/shielded-pools): ohun tó ṣì hàn gbangba lórí on-chain bó tilẹ̀ jẹ́ pé àìlórúkọ wà ní ìpele nẹ́tíwọ́ọ̀kì
