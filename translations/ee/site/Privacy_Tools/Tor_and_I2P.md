<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Tor_and_I2P.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>



# Tor kple I2P

Tor kple I2P nye kadodo eve siwo ɖoa wò internet ƒe mɔ nɛ, eye woɖe wò ɖoɖo ƒe dzɔdzɔme ɖa. Axadzraɖoƒe sia ɖe ale si wogbɔna le wo dome, ale si nàtsɔ Zcash gakotoku [wallet] ƒe mɔ zɔ to Tor me, kple nu siwo menyo na Zcash ɣaɣla dzesi ŋɔŋlɔ [node] fifia la gɔme.

> **Nyatakakadzĩ.** Tor nye mɔ si dzea ŋu vevie be nàɖe gakotoku ƒe kadodo alo browsing ƒe dzɔdzɔme ɖa. Zcash ɣaɣla dzesi ŋɔŋlɔ fifia aɖeke meƒoa I2P o. Wometsɔa Tor wɔa ɣaɣla dzesi ŋɔŋlɔ fifia o: zcashd ƒe kpekpeɖeŋu va nuwuwu le 18 July 2026, eye Zebra ƒe Tor ƒe mɔnu la gɔ̃ hã wotsɔe ɖe anyi le upstream. Tor ɖea *teƒe si nèle* ɖa, ke menye *nu si nèwɔ ɖoɖonu dzi* [on-chain] o, eya ta gaɖoɖo siwo le nuwo ƒe ʋuʋuɖi [transparent] la me la ƒe nyatakaka le dɔwɔƒe.

## Tor kple I2P ƒe tsɔtsɔe ɖe asi

| | Tor | I2P |
| --- | --- | --- |
| Nu kae nye | Kadodo si tsɔa wò internet ƒe mɔ to relay etɔ̃ me | Kadodo si le encrypted ziɖeɖe me, eye peer-to-peer overlay network wònye |
| Eya doa va internet si míele zãm | Ɛ̃, eye onion services hã | Ao, wòɖo ɖe dɔwɔƒe siwo le I2P me (email, chat, torrents) ŋu |
| Zcash ƒe kpekpeɖeŋu | Gakotokuwo ate ŋu akadodo to eme; kpɔ afisia le ete | Zcash ɣaɣla dzesi ŋɔŋlɔ fifia aɖeke me kpe ɖe eŋu o |
| Nu si wozãa eŋu vevie | Be woaɖe gakotoku ƒe kadodo kple browsing ƒe dzɔdzɔme ɖa | Be woaɖo va site kple dɔwɔƒe siwo me wòana wò gaɖoƒe ƒe dzesi |

Be nàkpɔ tsɔtsɔe ɖe asi ƒe nyatakaka geɖe la, kpɔ [I2P ƒe mɔxɔxɔ le Tor](https://geti2p.net/en/comparison/tor) kple [Privacy Guides ƒe axadzraɖoƒe si ku ɖe Tor](https://www.privacyguides.org/en/tor/) ŋu.

## Tor

[Tor](https://www.torproject.org/) nye proxy network. Dɔwɔɖoƒewo kadodo to eme, eye woɖoa wo internet ƒe mɔ to Tor network me, si ɖea ameyi ƒe IP address ɖa le site kple server siwo woƒoa nu kplii la ŋkume.

### Tsɔ mobile gakotoku ƒe mɔ zɔ to Tor me kple Orbot

Orbot nye virtual private network (VPN) si womeɖea ga le eme o, eye wotsɔe wɔ na smartphonewo; wòɖoa wò dɔwɔɖoƒe katã ƒe internet mɔwo to Tor network me.

Zɔ ɖe mɔfiame siawo nu be nàtsɔ Zcash gakotoku ƒe mɔ zɔ to Tor me. Kpɔ egbɔ be YWallet, si woɖo mɔfiame siwo gbãna le axadzraɖoƒe sia zã la, womele egbɔkpɔm azɔ o, eye magazɔ le network la me ne Ironwood va yi o, eya ta tia gakotoku siwo wole egbɔkpɔm le [Gakotokuwo](/using-zcash/wallets) axadzraɖoƒe.

<PointList>

<PointItem n="1" title="Install Orbot">

Ɖe eŋu eye ɖo*Orbot* tso app store la me.

</PointItem>

<PointItem n="2" title="Open Tor Enabled Apps">

Ne èɖo eŋu vɔ la, akpeɖeŋu ƒe nyagblɔɖi aɖe ado. Yi *Orbot* ƒe home page me eye nàzi *'Tor Enabled Apps'*

</PointItem>

<PointItem n="3" title="Select your wallet">

Esia ana axadzraɖoƒe aɖe atsɔe adze wò screen dzi, si fia Tor-compatible dɔwɔɖoƒewo. Di Zcash gakotoku le woƒe ŋkɔwo dome eye nàkpɔ egbɔ be wòtia.

</PointItem>

<PointItem n="4" title="Approve the VPN request">

Kadodo ƒe biabia aɖe ado be woaɖo VPN, si ana *Orbot* ate ŋu akpɔ network ƒe internet mɔwo. *Orbot* adze dɔ gɔme ne èɖe mɔ sia dzi.

</PointItem>

<PointItem n="5" title="Check the connection">

Kpɔ taskbar alo Orbot ƒe homepage be nàkpɔe ɖa be Tor le dɔ wɔm, eye wòle eme ne èkpɔ nyagblɔɖi 'Kadodo de Tor network me'.

</PointItem>

</PointList>

*Nyatakakadzĩ: Ne wò mobile network ɖe Tor ɖe mɔ me la, àte ŋu azã Bridge Server abe mɔ bubu si dzi nàto akadodo ene.*

### Ɖo Tor ɖe computer dzi

* Tor browser ate ŋu aɖe tso official website la me; àte ŋu aɖo link la le [afisia](https://download.torproject.org/).

 Mɔ si bɔbɔ wu be nàɖo Tor nye be nàzã Tor Browser Bundle. Ne èdi headless installation la, àte ŋu aɖo Tor daemon la ɖeka.

*Nyatakakadzĩ: Le ɖoɖo si wòle ta la, Tor Browser bundle ɖea SOCKS listener ɖe tcp/9150 dzi, eye Tor daemon la ɖea SOCKS listener ɖe tcp/9050 dzi.*

* Kpɔ installation ƒe [mɔfiamewo](https://support.torproject.org/little-t-tor/getting-started/installing/) siwo wɔ ɖe wò operating system ŋu, si Tor Project ɖo.*

## I2P

[Invisible Internet Project](https://geti2p.net/en/about/intro) ɖea nya ƒe nɔnɔme, mɔxɔxɔ, kple teƒe si wotsɔa nya ɖoa la ɖa le ame siwo le ŋku ɖem la ŋkume.

### Ɖo I2P

Wɔwɔ ƒe mɔ eve li. [Java I2P](https://geti2p.net/en/download) si nye gbãtɔ la zɔa le Windows, macOS, Linux kple Android dzi. [i2pd](https://i2pd.website/), si wotsɔ C++ wɔ la, le bɔbɔe wu, eye eyae wozãa le server alo dɔwɔnu si me ŋusẽ mesɔ o la dzi.

Ne wòle dɔ wɔm vɔ la, I2P ɖea local console le `127.0.0.1:7657` dzi, eye proxies le `127.0.0.1:4444` (HTTP) kple `127.0.0.1:4447` (SOCKS) dzi. Bu ɖe eŋu be wòaxɔ ɣeyiɣi miniti geɖe le eƒe gbãtɔ ƒe dzɔdzɔme: I2P le tunnelwo wɔm to network la me hafi nuwo katã azɔ, eye wòle egbɔna la, wòle bɔbɔe wu.

### I2P kple Zcash

De ŋku edzi be **Zcash ɣaɣla dzesi ŋɔŋlɔ fifia aɖeke meƒoa I2P le eƒe mɔ̃ me o.** Zebra mele I2P ƒe kpekpeɖeŋu si o, eye zcashd hã mewɔe o. Ne èkpɔ mɔfiame si gblɔ be woazã Zcash ɣaɣla dzesi ŋɔŋlɔ le I2P dzi la, egblɔ nu si software la mewɔ o.

Nu si I2P ate ŋu awɔ nyuie le afisia nye nu siawo katã siwo ku ɖe gakotoku ŋu: be nàɖo site, forum alo dɔwɔƒe si me wòana wò gaɖoƒe ƒe dzesi. Ne èdi be nàɖe gakotoku ƒe kadodo ƒe dzɔdzɔme ɖa la, Tor nye mɔ si dzea ŋu vevie fifia, eye axadzraɖoƒe siwo le ete la ɖe eŋu gɔme.

## Zã Tor be nàwɔ ɣaɣla dzesi ŋɔŋlɔ

Esia nye nu si trɔ geɖe wu, eye nyateƒe lae nye be fifia wòle sesẽ wu tsã.

**zcashd megali azɔ o.** Eƒe kpekpeɖeŋu va nuwuwu, eye wòdze nu wɔwɔ te le 18 July 2026 le gaɖoɖowo ƒuƒoƒe 3,417,100 dzi. Màgatrɔ dɔ wɔm o, eƒe download page ɖea 404, eye apt repository la megana woŋlɔe azɔ o. Mɔfiame si gblɔ be nàzã `zcashd -proxy=127.0.0.1:9050` la meganye nu aɖeke si wòle dɔ wɔm azɔ o.

**Zebra mate ŋu awɔe hã fifia o.** Zebra nye ɣaɣla dzesi ŋɔŋlɔ si wole egbɔkpɔm, eye eƒe network crate la le isolated-connection ƒe code na Tor, gake wotsɔ mɔ sia ɖe nu me le `zebra-network/Cargo.toml`:

```
# tor = ["arti-client", "tor-rtcompat"]
```

Crate ƒe nyatakakadzraɖoƒe la gblɔe ɖe dzesi me be: *"Tor kadodo fifiawo wotsɔe ɖe nu me va se ɖe esime `arti-client` ƒe dependency `x25519-dalek v1.2.0` wotrɔ."* Wotsɔ `connect_isolated_tor` function la hã ɖe nu me kple esia. Eya ta mɔ si wotsɔ dzi ɖe asi aɖeke mele be nàzã Zcash ɣaɣla dzesi ŋɔŋlɔ le Tor dzi fifia o.

Ne èhiã be ɣaɣla dzesi ŋɔŋlɔ ƒe ŋusẽ nàxɔ fifia la, mɔ si zɔna nye be nàtsɔ computer la katã ɖo Tor alo VPN me le operating-system ƒe dzidzedze me, ke menye be nàtrɔ dzesiŋɔŋlɔ la ƒe ɖoɖowo o. Esia ɖea wò network ƒe teƒe ɖa, eye mètsɔa dzesiŋɔŋlɔ ƒe mɔnu siwo mewɔ haɖe o la dzi ɖe asi o.

## Nu si nàte ŋu awɔ fifia

- **Tsɔ wò gakotoku ƒe mɔ zɔ to Tor me** kple Orbot le mobile dzi, abe ale si míegblɔ tsoe le etsɔme ene. Esia nye mɔ si dzea ŋu vevie na ame geɖe, eye ɖea wò IP ɖa le lightwalletd server si wò gakotoku ƒoa nu kplii la ŋkume
- **Zã Tor Browser** na block explorers, forums, kple nu bubu sia nu si me nàdi be wòagaɖoƒe ƒe dzesi nàtsɔe akpe ɖe ŋu o
- **De ŋku edzi nu si Tor meɖea ɖa o.** Eɖea wò network ƒe teƒe ɖa, ke menye nu si nèwɔ ɖoɖonu dzi o. Gaɖoɖo tso gaɖoƒe ƒe dzesi si le nuwo ƒe ʋuʋuɖi la me la le dɔwɔƒe, eye ga si zɔa tso ɣaɣla gaƒuƒoƒowo dome la hã, wole ga ƒe home la ɖe dzesi me. Kpɔ [Gaƒuƒoƒo ɣaɣla](/using-zcash/shielded-pools) be nànya nu siwo le dzɔdzɔme ɖe dzesi me

## Axadzraɖoƒe bubu siwo ku ɖe esia ŋu

- [VPN kple DVPN](/privacy-tools/vpn-and-dvpn): VPN ƒe mɔ bubuwo kple ale si wotsɔa wo ɖe asi
- [Web Browsers](/privacy-tools/web-browsers): ale si nàɖo browser ƒe gɔmeɖoɖo ɖe everyday ɣaɣla ŋu
- [Arti](/privacy-tools/arti-tor): Tor Project ƒe Rust client
- [Secure Messengers](/privacy-tools/secure-messengers): ɣaɣla ƒe kadodo dɔwɔnuwo
- [Nu Si Block Explorer Ate Ŋu Akpɔ](/zcash-tech/what-a-block-explorer-can-see): nu si network ƒe ɣaɣla ɖea ɖa kple nu si meɖea ɖa o
- [Gaƒuƒoƒo ɣaɣla](/using-zcash/shielded-pools): nu siwo le dzɔdzɔme ɖe dzesi me, hã ne network ƒe dzɔdzɔme ɣaɣla le eme 
