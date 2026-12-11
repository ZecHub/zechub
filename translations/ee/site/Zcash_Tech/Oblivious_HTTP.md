# Oblivious HTTP (OHTTP) le Zcash Wallets

Oblivious HTTP (OHTTP) nye IETF standard ([RFC 9458](https://www.rfc-editor.org/rfc/rfc9458.html)) si wòazɔ ɖoɖo aɖe to relay dzi, ale be ame ɖeka menya ame si nènye kple nu si biabia la o. ZODL zãa esia be yeaɣaɣla wò IP address tso server siwo wò gakotoku kɔa nɔnɔme tso wo dzi. Le Android me la, esia nye kadodo si wozãa zi geɖe tso ZODL 3.20.0 (November 2026) va.

## TL;DR

* Light wallet server mate ŋu axlẽ wò gaɖoɖowo ɣaɣla o, gake ekpɔa wò IP address kple ɣe si nènɔ dɔ wɔm (kpɔ [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)). OHTTP ɖea IP address la ɖa le nɔnɔme sia me.
* Wò gakotoku tsɔa request ɖesiaɖe de **gateway** la ƒe asidede agbalẽ te, eye wòɖoae to **relay** dzi. Relay la kpɔa wò IP address gake mate ŋu axlẽ request la o. Gateway la xlẽa request la gake ekpɔa relay la ƒe gaɖoƒe ƒe dzesi ko.
* Wò ɣaɣla liana ɖe relay kple gateway operatorwo ŋu, be womade woƒe recordwo ɖe ɖeka o. ZODL ƒe nɔnɔme wɔwɔ ƒe mɔ nu, relaywo ŋutɔna le operator siwo menye ɖeka o, eye tso 3.22.0 la, app la fia Private be wònye dɔ wɔm ne relay ɖesiaɖe si ate ŋu azã la le eƒe independent list me.
* Le ZODL me na Android la, **Private** (OHTTP) nye kadodo mode si wozãa zi geɖe. **Public** kple **Manual** nye mɔ bubuwo, eye Tor hã le asiwò.
* Esia doa dɔ na gakotoku la ƒe server requests, exchange rates, swaps kple Flexa ƒe API calls. Medoa dɔ na custom serverwo, Flexa ƒe web pages kple nɔnɔmetatawo, alo links si nèʋua o.

## Nu ka ta light wallet hiã esia

Light wallet bia server be wòaxɔ compact blocks, tree states kple fee nyawo, eye wòade gaɖoɖowo si wòwu nu la na be woanyae. Wò keys anɔ wò device dzi, eye server la mate ŋu axlẽ gaɖoɖo ɣaɣlawo ƒe nɔnɔme alo nya kpuiwo o. Nu si wòate ŋu anya nyuie lae nye wò IP address kple ɣe si nèwɔ dɔ. [Zcash wallet app threat model](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) ɖee be IP address nye identification si "ate ŋu akplɔ wo ayi ame si nye user la ƒe ŋutinya nyateƒe gbɔ".

Va se ɖe fifia la, mɔ si wozãa zi geɖe be woaɖe eŋu la nye Tor. OHTTP nye mɔ evelia, si wodee ɖe gakotoku la ƒe kadodo me.

## Ale si wòwɔna

ZODL ƒe OHTTP ɖoɖo la hã hop 3:

```
Wallet  →  Relay (one of several independent operators)  →  OHTTP gateway (ZODL)  →  lightwalletd → Zebra
```

Tso ZODL ɖe Android 3.22.0 (November 30) dzi la, request ɖesiaɖe doa to relay siwo menye ɖeka o dometɔ ɖeka dzi; relay weight siwo ZODL tsɔ asidede agbalẽ te le wɔnɔna be wotia relay la. Relay siwo woɖo be wònye independent la ƒe list tso ZODL ƒe app configuration si wozãa ɖekae me (app-config 1.2.0, list si iOS app la hã zãa) va, eye womeŋlɔe ɖe app la me o. Ne list sia bu alo wɔe ŋutɔ o la, app la susu be relay aɖeke menye independent o, eye meɖea Private fia o.

1. Gakotoku la xɔa gateway la ƒe public key configuration eye wòde asidede agbalẽ te la kpɔ (Ed25519-signed envelope, si app la ɖo anyi). Exɔa esia to relay la dzi, si DNS-over-HTTPS lookup nye mɔ si wozãa ne mɔ gbãtɔ la medoa dɔ o.
2. Ewɔa request la Binary HTTP ([RFC 9292](https://www.rfc-editor.org/rfc/rfc9292.html)) eye wòtsɔa HPKE ([RFC 9180](https://www.rfc-editor.org/rfc/rfc9180.html)) ɖo eŋu kple gateway la ƒe key.
3. Relay la zãa request si wòɖo la enumake, eye wòɖea headers siwo ate ŋu akpɔ client la ƒe dzesi la ɖa.
4. Gateway la ʋua request la, de eŋu kpɔ kple destination siwo wotia ɖo la, eye wòɖoa edzi ɖe lightwalletd alo API si wode ɖe allowlist me (exchange rates, swaps, Flexa). Eɖoa nya la ɖe asidede agbalẽ te me ake eye wòɖea tso mɔ ma ke dzi, ale be gakotoku la koe ate ŋu axlẽe.

Nu si ame ɖesiaɖe kpɔna, tso ZODL ƒe architecture document me:

| Ame | Ekpɔ | Mekpɔ o |
|:--|:--|:--|
| Relay | Wò IP address, ɣe si wòwɔ dɔ, request kple response siwo woɣaɣla ƒe nɔnɔme kple woƒe lolome | Nu si nèbia, alo server si ɖo ŋu |
| Gateway | Request kple response ƒe nyawo, ɣe, lolome, relay la ƒe gaɖoƒe ƒe dzesi | Wò IP address |
| lightwalletd alo API si ame bubu le asime | Request si gateway la ɖoa edzi, gateway la ƒe gaɖoƒe ƒe dzesi | Wò IP address, relay la |

Wotrɔa requestwo ɖe size class siwo ɖo ɖi me (4 KiB ƒe akpa; ne wòɖo gaɖoɖo la, wozãa 16 alo 32 KiB), eye wotrɔa responsewo hã ɖe wo me, ale be relay la nya nu sue tso sizewo me. Gateway la meŋlɔa client address o, eye eŋlɔa relay la ƒe request IDwo ko le mɔ si me mate ŋu atsɔe akpe ɖe relay la ƒe logwo ŋu ne woɖo server la anyi vovo.

Gateway la, client library kple test relay la nye open source le [zodl-inc/zodl-ohttp](https://github.com/zodl-inc/zodl-ohttp) (Rust, AGPL-3.0).

## Zã esia le ZODL

ZODL na Android 3.20.0 trɔ server screen la (Settings cog, eye emegbe **Advanced Settings**, eye emegbe server option la) wòwɔ kadodo mode etɔ̃:

| Mode | Nu si wòwɔna |
|:--|:--|
| **Private** | ZODL ƒe serverwo to OHTTP dzi. Nye mode si wozãa zi geɖe na gakotoku yeyewo kple gakotoku siwo nɔ Automatic server selection |
| **Public** | Public server si le kabakaba wu, si wotrɔna le wo ŋutɔ. Public serverwo ate ŋu akpɔ wò IP address ne mèɖo Tor alo mèzã VPN o |
| **Manual** | Server si wòtia, si custom server hã le eme. Custom server si nèɖo ɖi hafi update la va la, enɔa abe ale si wòle ene |

Ne private relay la mate ŋu adoa dɔ o la, ZODL metrɔa ɖe public server dzi le eŋutɔ me o. Eɖea sheet fia, si na wòate ŋu alala alo atrɔ ayi public serverwo gbɔ, eye Tor toggle le eme be wòɣaɣla wò IP le wo dzi. Swaps kple currency prices anɔ te va se ɖe esime private kadodo la gagblɔ. Ne ètrɔ tso sheet ma dzi la, gakotoku la trɔna ɖe Private ŋutɔ ne relay la dze dɔ gake. Public alo Manual si wòtia le wò ŋutɔ me la, meɖea asi le eŋu le eŋutɔ me o.

Gakotoku siwo le Public alo Manual mode me kpɔa Home message si le private kadodo ƒe nyawo, kple "Not now" ƒe mɔ si ɖea message la ɖa tegbee.

ZODL ƒe iOS app la meɖo private kadodo la ɖe eme le eƒe 3.17.1 release (October 2026) ƒe ɣeyiɣi me o, gake ZODL ƒe iOS wallet SDK la xɔa OHTTP client la xoxo. Ɛkpɔ app la ƒe release notes ne wòva.

## OHTTP alo Tor?

Wo eve sia ɣaɣla wò IP address tso wallet server la ŋu. Gake woƒe vevesese vovowo le:

| | OHTTP (ZODL Private) | Tor |
|:--|:--|:--|
| Hop siwo le wò kple server la dome | Relay ɖeka kple gateway la | Circuit si le volunteer-run Tor relay etɔ̃ |
| Ame siwo mewɔ aɖeke kple wo o | Relay operator la kple ZODL abe gateway operator ene | Entry kple exit relaywo le wò circuit me |
| Kabadada | Hop bubu ɖeka le mɔa dzi | Eŋuti la vɔ̃: onion routing tsɔa latency kpena, eye sync la zãa ɣeyiɣi geɖe |
| Server siwo | ZODL ƒe serverwo ko | Server ɖesiaɖe, si wò ŋutɔ alo custom server hã le eme |
| Nu si server operator la gaganya | Wò requestwo (to gateway la dzi), menye wò IP o | Wò requestwo, menye wò IP o |

Wo eve sia meɣaɣla nu si nèbia tso ame si ɖo ŋu la ŋu o. Esia nye nane si [private information retrieval](/zcash-tech/private-information-retrieval) ŋutinya dɔwɔna ɖe eŋu. Ne mèdi be nàxɔ ZODL ƒe gateway la dzi se kple wò requestwo o la, zã Manual mode kple Tor, alo [run your own server](/zcash-tech/lightwallet-nodes).

## Nu siwo ame geɖe wòwɔna vodada

**Susu be OHTTP ɣaɣla nu sia nu.** Eɣaɣla wò IP address tso serverwo ŋu. ZODL ƒe gateway la kpɔa compact block kple transaction siwo wò gakotoku bia, eye relay la hã nya be wò IP address le eŋu kpɔm, ɣe si wòwɔe, kple nu si wòɖo.

**Susu be esia doa dɔ na custom serverwo.** Custom server si le Manual mode me la, wòdoa dɔ kplee le enu me unless nèɖo Tor. Server screen la ɖea "Custom · not private" fia.

**Susu be esia doa dɔ na nu sia nu le app la me.** Flexa ƒe web pages kple nɔnɔmetatawo, kple links si nèʋua la, doa dɔ le enu me. ZODL bia hafi wòʋu Flexa ƒe pages to private kadodo la dzi, eye méɖea Flexa ƒe nɔnɔmetatawo ɖe anyi le afi ma o.

**Susu be relay kple gateway la mate ŋu akpe ɖe wo ŋu o.** OHTTP ƒe guarantee la nɔa anyi ko ne operator eveawo mede woƒe recordwo ɖe ɖeka o. ZODL ƒe architecture document la gblɔ le eme be operator siwo nɔa kpe ɖekae ate ŋu akpe ɖe ɣe kple lolome ƒe correlation ŋu, eye esia nye nu si OHTTP meɖoa eŋu o.

## Nyatakakawo

* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): nu si light wallet server wɔna kple nu si wòate ŋu akpɔ, eye ale si nàtrɔ serverwo
* [Ame ka ate ŋu akpɔ wò Zcash Payment](/start-here/who-can-see-your-zcash-payment): network ɣaɣla ƒe nukpɔkpɔ si wòɖo ɖi na dzikpɔlawo
* [Private information retrieval](/zcash-tech/private-information-retrieval): ŋutinya dɔwɔwɔ si le nu si wallet bia la ɣaɣla ŋu
* [ZODL](/zcash-organizations/zodl): habɔbɔ si le wallet la ŋu

## Afikae mate ŋu asrɔ nu bubu?

* [RFC 9458: Oblivious HTTP](https://www.rfc-editor.org/rfc/rfc9458.html)
* [zodl-ohttp repository](https://github.com/zodl-inc/zodl-ohttp) kple eƒe [architecture document](https://github.com/zodl-inc/zodl-ohttp/blob/main/docs/architecture.md)
* [ZODL na Android changelog](https://github.com/zodl-inc/zodl-android/blob/main/CHANGELOG.md) (3.20.0, 3.22.0)

**Nudɔwɔwɔ mamlɛ:** November 2026
