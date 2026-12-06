# Ga haka Spoke Zakura a kan Akash (Regtest)

Ku gudanar da kundin ayyukan **Thus Spoke Zakura v0.4.1** a kan Akash: Zakura Regtest, lightwalletd, da **shafin takaitaccen bayanai / HTTP API** na wallet. Kuɗin gwaji ba su da ƙima. Kada ku aika ZEC na mainnet a nan.

Samfuri: [awesome-akash/thus-spoke-zakura](https://github.com/akash-network/awesome-akash/tree/master/thus-spoke-zakura)

Tushen: [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura) alamar **v0.4.1**

### Hotuna

| Sabis | Hoto |
| --- | --- |
| Shafin takaitaccen bayanai + API (`app`) | `ghcr.io/zcashlabs/thus-spoke-zakura-app:0.4.1` |
| lightwalletd | `ghcr.io/zcashlabs/thus-spoke-zakura-lightwalletd:0.4.1` |
| Zakura | `zakuracore/zakura:1.6.0` (an saka shi a cikin mai ƙaddamarwa na 0.4.1) |

### Farawa da kansa

A farkon farawa, kwandon `app` yana gudanar da `ths-server init` a kan ma'ajiyarsa mai ɗorewa, sannan `ths-server serve`. Serve yana sake gwadawa har sai Zakura JSON-RPC da lightwalletd sun fara aiki. Ba kwa gudanar da `ths` a kan mai samar da sabis; SDL ne yanayin aiki.

### Yadda Akash ke fitar da tashoshi

Tashoshin SDL `port` / `as` na **kwandon** ne. Manhajar tana sauraro a **8080** (`THS_LISTEN`); lightwalletd a **9067**; RPC na Zakura a **18232** da P2P a **18233**. A cikin deployment ɗin, sabis ɗin suna amfani da waɗannan tuni (`http://zakura:18232`, `http://lightwalletd:9067`).

Waɗannan **ba** tashoshin da ke kan adireshin IP na jama'a na mai samar da sabis ba ne.

**Tsoho (wannan samfurin):** babu keɓaɓɓen IP.

| Sabis | Tashar sauraro ta kwando | SDL `as` | Yadda yake bayyana a lease |
| --- | --- | --- | --- |
| `app` (shafin takaitaccen bayanai + HTTP API) | 8080 | 80 (HTTP) | Sunan mai masaukin ingress, galibi a 80/443 — **ku buɗe wannan URI a burauza** |
| `lightwalletd` | 9067 | 9067 (TCP, na kowa) | `host:&lt;random-high-port&gt;` |
| RPC na `zakura` | 18232 | 18232 (TCP, na kowa) | `host:&lt;random-high-port&gt;` |
| P2P na `zakura` | 18233 | 18233 (TCP, na kowa) | `host:&lt;random-high-port&gt;` |

Bayan lease ya shirya, **Leases → URIs** shi ne tushen ingantaccen bayani. Ku buɗe URI na **`app`** don shafin takaitaccen bayanai (UI ɗin da `ths` ke buɗewa a kwamfutarku). Ku saita abokan ciniki masu sauƙi su yi amfani da URI na **lightwalletd** (`THS_LIGHTWALLETD_TLS=false`). Kada ku shigar da `:8080`, `:80`, ko `:9067` a kan IP na mai samar da sabis sai dai idan lease mai keɓaɓɓen IP ya buɗe waɗannan tashoshi ga jama'a.

**Keɓaɓɓun IPs** (`endpoints` / `kind: ip`) ƙarin kuɗi ne kuma **ba sa cikin** wannan samfurin. Za su iya tanadar da IP na jama'a, kuma wani lokaci tashar `as`. Ku bar su a kashe sai idan kuna buƙatar hakan.

### Wane shafi za a yi amfani da shi (biyan kuɗi)

SDL iri ɗaya ne. Shafukan yanar gizo biyu na Akash sun bambanta ta **yadda ake biya**.

| Shafi | Biyan kuɗi | Wallet |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Biyan kuɗi na gidan yanar gizo na gargajiya (katin / hanyoyin kuɗin fiat da Console ke bayarwa) | Asusun Console |
| [air.akash.network](https://air.akash.network) | Biyan kuɗi na asali a kan chain na Akash (AKT / ACT) | **Keplr** |

Ku yi amfani da **Air** idan kuna son biya da Keplr a kan blockchain. Ku yi amfani da **Console** idan kuna son tsarin biyan kuɗi na gidan yanar gizo na yau da kullum.

### Tura aiki

**Biyan kuɗi na yanar gizo (Console)**

[![Deploy on Akash Console](https://raw.githubusercontent.com/akash-network/console/refs/heads/main/apps/deploy-web/public/images/deploy-with-akash-btn.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-thus-spoke-zakura)

**Biyan kuɗi na asali na Akash da Keplr (Air)**

[Buɗe wannan samfuri a Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-thus-spoke-zakura)

Ku ƙirƙiri deployment daga samfurin, ku karɓi tayin, ku jira har sai log ɗin `app` ya nuna cewa `ths-server serve` yana aiki, sannan ku buɗe **URI na `app`** don shafin takaitaccen bayanai.

### Masu alaƙa

- [Zakura a kan Akash](/guides/akash-network-zakura) — node mai tabbatarwa na Mainnet/Testnet
- [Zebra a kan Akash](/guides/akash-network-zebra)
- Littafi: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
