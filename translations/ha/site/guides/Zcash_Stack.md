<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Stack.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Zcash Stack: Gudanar da Sabar Wallet Mai Sauƙi a kan Kubernetes ko Docker

[Zcash Stack](https://github.com/zecrocks/zcash-stack) kayan aiki ne na turawa buɗaɗɗen tushe daga ƙungiyar da ke bayan zec.rocks. Yana haɗa full node na Zcash, sabar wallet mai sauƙi da ƙarin abubuwan zaɓi (Zaino, mai binciken block, sabis na ɓoye na Tor, mai rarraba DNS, zecd, wakilin gRPC-web don wallet na burauza) a matsayin Helm chart na Kubernetes da kuma fayilolin Compose na Docker. Sabar zec.rocks lightwalletd duka suna gudana daga wannan chart. Ana ɗaukar nauyin aikin ta [Zcash Community Grants](https://zcashcommunitygrants.org/).

Wannan shafi yana taƙaita abin da kayan aikin ke turawa, abubuwan da kuke buƙata kafin girka shi, da kuma saitunan da suka fi muhimmanci. Ya bi sigar chart **0.4.9** (wadda aka fitar a ranar 13 ga Nuwamba, 2026). [README na chart](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/README.md) da [bayanan bitar](https://github.com/zecrocks/zcash-stack/tree/main/docs) na aikin su ne tushen bayani; ku karanta su kafin ku gudanar da wani abu a muhalli na samarwa.

## A Taƙaice

- **Hanyoyi biyu na farawa.** Helm chart na Kubernetes (k3s a kan kayan aikin NVMe naku shi ne babban abin da aka tsara wa; GKE Standard da Autopilot ma suna aiki) da fayilolin Compose na Docker don na'ura guda. Bitan ta ba da shawarar Docker idan sababbi ne wajen gudanar da sabar, da Kubernetes idan kun riga kun gudanar da tarin sabar.
- **Node ɗaya na chain tare da sabar wallet mai sauƙi.** Tsarin da aka ba da shawara shi ne Zebra + lightwalletd. Zakura na iya maye gurbin Zebra a matsayin tsarin baya, kuma Zaino na iya maye gurbin lightwalletd ko ya yi aiki tare da shi.
- **Ku tanadi kusan 600 GiB na faifai.** Yanayin chain na Zebra ya kai kusan 260 GiB a Yuni 2026 kuma yana ƙaruwa; ma'ajin wallet mai sauƙi yana ƙara kusan 17 GiB. Cikakken daidaitawa yana ɗaukar kwanaki, don haka chart na iya dawo da bayanai daga hoton ajiyar da aka wallafa.
- **Chart ɗin yana daidaita sigogin hotunan akwati.** A sigar 0.4.9, waɗannan su ne Zebra 7.0.0 (yana bin NU7), lightwalletd v0.6.1, Zakura 1.8.6 da Zaino 0.8.0. Ku sabunta chart kafin sabunta dokokin Zcash da kuma kafin sigar Zakura ta kai tsayin da tallafinta ke ƙarewa.
- **Ku yi rijistar sabar ku.** Masu gudanar da sabar jama'a za su iya ƙara sabar tasu a na'urar sa ido ta [hosh.zec.rocks](https://hosh.zec.rocks/zec) domin wallet da masu amfani su ga ko tana aiki.

## Abubuwan da ake turawa

Kowane ɓangare zaɓi ne a cikin [`values.yaml`](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/values.yaml) na chart. lightwalletd kaɗai ne ke kunne a tsoho, kuma yana buƙatar node na chain, saboda haka fayilolin misali suna kunna Zebra ma.

| Ɓangare | Hoto a chart 0.4.9 | Tsoho | Aikinsa |
|:--|:--|:--|:--|
| Zebra | `zfnd/zebra:7.0.0` | a kashe (a kunne a misalan) | Full node; yana tantance chain kuma yana ba da RPC ga sauran abubuwa |
| Zakura | `zakuracore/zakura:1.8.6` | a kashe | Reshe na Zebra; tsarin baya ne da zai iya maye gurbin lightwalletd ko Zaino maimakon Zebra |
| lightwalletd | `electriccoinco/lightwalletd:v0.6.1` | a kunne | Sabar wallet mai sauƙi (gRPC) don wallet na wayar hannu da kwamfuta |
| Zaino | `zingodevops/zaino:0.8.0-no-tls` | a kashe | Mai ƙirƙirar fihirisar Rust wanda kuma ke yi wa wallet masu sauƙi hidima |
| Mai binciken block | `emersonian/zcash-explorer:v0.0.6` | a kashe | Mai binciken yanar gizo da ke karanta JSON-RPC na node (Zaino ba zai iya zama tsarin bayansa ba: gRPC kaɗai yake bayarwa) |
| Tor | `osminogin/tor-simple:0.4.9.16` | a kashe | Yana wallafa lightwalletd ko Zaino a matsayin sabis na `.onion` |
| Mai rarraba DNS | `zfnd/dnsseeder:v1.8.0` | a kashe | Yana taimaka wa sababbin node su nemo takwarorinsu |
| zecd | `ghcr.io/zecrocks/zecd:0.6.3` | a kashe | Sabar wallet mai fifita kariyar sirri (duba [zecd](/zcash-tech/zecd)) |
| Wakilin gRPC-web | `envoyproxy/envoy:v1.40.2` | a kashe | Yana ba wallet na burauza damar sadarwa da lightwalletd, wanda burauza ba za su iya isa gare shi ta gRPC kai tsaye ba |
| Wallet na WebZjs | `ghcr.io/zecrocks/webzjs-wallet` | a kashe | Wallet na burauza; yana buƙatar wakilin gRPC-web a kan masauki ɗaya |

Bayanai biyu game da sigogi. Sigar sama ta Zaino tana kan [0.10.1](https://github.com/zingolabs/zaino/releases) yayin da chart ɗin har yanzu yake ɗauke da hoton 0.8.0, don haka ku duba `values.yaml` kafin ku dogara da sabbin halayen Zaino. Haka kuma, node na Zakura yana tsayawa a Mainnet idan ya kai tsayin ƙarewar tallafi na kowace siga: ga 1.8.6, wannan tubalin bayanai na 3,643,309 ne, kusan 5 ga Disamba, 2026, kuma ginin x86-64 tun daga 1.8.0 ba ya farawa a CPU da ba su da BMI2 da ADX. Shafin [Zakura Node](/zcash-tech/zakura-node) ya yi bayani kan dukkan batutuwan biyu.

## Kubernetes: kafin ku girka

Chart ɗin yana turawa bisa abubuwa uku da kuke saita sau ɗaya ga kowane cluster.

1. **Mai sarrafa ingress.** Chart ɗin yana ƙirƙirar Kubernetes `Ingress` na gama-gari kuma yana amfani da ajin `nginx` a tsoho; ana ba da shawarar ingress-nginx domin yana sarrafa gRPC iri ɗaya a k3s da GKE. A k3s, ku girka k3s da `--disable traefik` ko ku bar Traefik kuma ku saita `ingress.className: traefik` da `ingress.backendProtocol: GRPC` (chart ɗin zai fitar da Traefik `IngressRoute`, domin Ingress na yau da kullum ta Traefik tana mayar da HTTP 500 ga gRPC). A GKE, ajin ingress na `gce` da aka gina a ciki ba zai iya tura gRPC zuwa lightwalletd ko Zaino ba.
2. **cert-manager da ClusterIssuer** don samun takardun shaidar Let's Encrypt kai tsaye (`examples/cluster-issuer.yaml`; ku fara gwadawa da mai bayarwa na staging). A GKE Autopilot, ku girka cert-manager da `--set global.leaderElection.namespace=cert-manager`, in ba haka ba ƙirƙirar mai bayarwa za ta gaza da kuskuren x509 “unknown authority”. Za ku iya ƙetare cert-manager ku saita `<service>.ingress.tls.secretName` ya yi amfani da takardar shaidar ku.
3. **StorageClass.** `local-path` ya dace a k3s tare da NVMe. A GKE, ku ba Zebra aji na IOPS da aka tanada (repo ɗin yana da misalin Hyperdisk) kuma ku ƙara iyakar faifan yankin tun da wuri: sabbin ayyukan GKE suna ba da 500 GB na SSD da 500 GB na Hyperdisk kawai ga kowane yanki, yayin da node na chain ke buƙatar 300 zuwa 500 GB; in ba haka ba, faifan zai tsaya a `Pending` tare da `QUOTA_EXCEEDED`. Ba za a iya canza `storageClassName` a kan StatefulSet da aka riga aka ƙirƙira ba sai an sake ƙirƙirar faifan.

Sannan ku saita rikodin DNS na kowane sunan masauki ya nuna adireshin IP na waje na mai sarrafa ingress. Idan ba ku da DNS tukuna, ku jera sunan [sslip.io](https://sslip.io) kamar `203-0-113-7.sslip.io` kusa da sunan masaukin ku na gaske: yana warwarewa zuwa IP ɗin da aka saka a ciki, don haka ana bayar da takardar shaida nan take. Ku ci gaba da amfani da sunan masaukin ku a matsayin na farko ga sabar da za ta daɗe.

## Kubernetes: girkawa

```bash
helm repo add zcash https://zecrocks.github.io/zcash-stack
helm repo update
# copy an example from the repo's examples/ folder, set your hostnames and RPC credentials, then:
helm install zcash zcash/zcash-stack -f examples/zebra-mainnet.yaml
```

Misalin [`zebra-mainnet.yaml`](https://github.com/zecrocks/zcash-stack/blob/main/examples/zebra-mainnet.yaml) yana kunna Zebra, yana haɗa lightwalletd da shi, yana ba lightwalletd ma'ajin 40 GiB da ingress mai TLS, kuma yana barin RPC na node a cikin cluster. Ku canza sunan mai amfani da kalmar sirri na RPC na misali kafin girkawa. Sauran misalan sun shafi testnet, GKE, GKE Autopilot mai samuwa sosai, sabis na ɓoye na Tor da farawar sslip.io.

Don sabuntawa, ku gudanar da `helm repo update`, ku fara duba canjin da plugin ɗin helm-diff (`helm diff upgrade zcash zcash/zcash-stack -f values.yaml`), sannan ku gudanar da `helm upgrade` da hujjoji iri ɗaya. Idan kuna ƙaura daga chart na 0.0.x, ku fara karanta [MIGRATION.md](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/MIGRATION.md): sigar 0.1.0 ta maye gurbin tsohon tsarin Traefik da Ingress na gama-gari da cert-manager, kuma tsarin values ya canza.

## Ƙididdige albarkatu

| | Aiki na yau da kullum | Daidaitawar farko | Faifai |
|:--|:--|:--|:--|
| Zebra | ~0.1 vCPU, 1.6 GiB | Yana buƙatar CPU, IOPS da ƙwaƙwalwa sosai | ~260 GiB (Yuni 2026) kuma yana ƙaruwa; tsohon saitin chart 500 GiB |
| lightwalletd | ~0.15 vCPU, 165 MiB | Yana gina ma'ajinsa tubalin bayanai bayan tubalin bayanai | ~17 GiB; tsohon saitin chart 40 GiB |

Dukkan tsarin yana buƙatar kusan 1.5 vCPU da 4.5 GiB na ƙwaƙwalwa. Ga na'ura guda, chart ɗin yana ba da shawarar 8 vCPU, 32 GiB na RAM da kusan 1 TB na NVMe (a GKE, `n2-standard-8` mai faifan Hyperdisk 500 GiB ko pd-ssd). Tsoffin buƙatun sun riga sun cika mafi ƙarancin buƙatun GKE Autopilot, kuma ba a sanya iyakar CPU domin daidaitawar bayanai ta sami damar amfani da ƙarin ƙarfi na ɗan lokaci.

## Saitunan da ya kamata ku sani

**Dawo da bayanai daga hoton ajiya.** Ku saita `<chain>.initSnapshot.enabled: true` (tare da `initSnapshot.url`, `gs://` ko `https://`) domin farawa daga hoton ajiyar da aka wallafa maimakon daidaitawa daga tushe. Tsarin dawo da bayanai yana nuna ci gabansa, yana sake sauke bayanan da aka katse yadda ya kamata kuma ba ya taɓa goge faifan da ke da ingantattun bayanai daga girkawa ta baya. Hoton ajiya hanya ce ta rage matakan amincewa: ana ci gaba da tantance tubalan bayanai da suka zo bayansa, kuma hoton ajiya mara kyau yana bayyana ta tubalan bayanai da suka kasa tantancewa. Bitan ta ƙiyasta daidaitawa daga tushe zuwa kusan kwanaki 10, yayin da farawa daga hoton ajiya ke ɗaukar kusan sa'o'i 10.

**Ƙara ƙarfin sarrafa mu'amaloli da ci gaba ba tare da katsewa ba.** lightwalletd da Zaino ma'ajin wucin gadi ne a gaban node, saboda haka ku gudanar da `replicas: 2` domin sabuntawa a hankali ba tare da katsewa ba (ana ƙara PodDisruptionBudget kai tsaye idan kwafin aikin sun haura 1). Ba a tsara node na chain don rarraba kaya ba: kowane kwafi ƙarin full node ne mai nasa faifai da nasa daidaitawa, saboda haka ku gudanar da guda ɗaya ko biyu domin samun madadin.

**Takwarorin da ke shigowa.** A tsoho, Zebra yana yin haɗin fita ne kawai. `zebra.p2pPublic.enabled: true` yana karɓar takwarori masu shigowa a tashar 8233 (18233 a testnet) kuma yana sanar da adireshin ku; ku zaɓi `externalAddrFrom: hostIP` a kan kayan aiki na kai tsaye da k3s, `nodeExternalIP` a kan girgije inda IP ɗin node ɗin ke zaman kansa, ko `loadBalancer` tare da ajiyayyen IP na dindindin a GKE Autopilot.

**TLS da gRPC.** TLS yana ƙarewa a ingress, sannan HTTP/2 na yau da kullum yana gudana a cikin cluster, saboda haka sunayen masauki da dama za su iya nuna lightwalletd guda. Ku riƙe `path: /` tare da `pathType: Prefix`, domin hanyoyin hanyoyin gRPC suna buƙatar hakan. Idan takardar shaidar farko ta gaza saboda turawa zuwa HTTPS, ku bayar da ita ta mai bayarwa na staging ko ku saita `ingress.tls.sslRedirect: "false"` na ɗan lokaci.

**Sabis na ɓoye na Tor.** Yana da amfani idan cluster ɗin ku ba shi da IP ko yanki na jama'a:

```yaml
tor:
  enabled: true
  targetService: zaino   # or lightwalletd
  hiddenServicePort: 443
```

Ku karanta adireshin da `kubectl exec -it tor-0 -- cat /var/lib/tor/hidden_service/hostname` sannan ku gwada shi ta abokin ciniki na Tor na gida tare da [zecping](https://github.com/zecrocks/zecping): `./zecping -socks localhost:9150 -addr <address>.onion:443`.

**Kafin da bayan sabunta dokokin Zcash.** Zebra na iya hana takwarorin da ke amfani da tsofaffin sigogi kuma ya tsaya, yana rubuta saƙon cewa sabunta chain ya tsaya. Jerin takwarorin da aka hana yana cikin ƙwaƙwalwa, don haka `kubectl delete pod zebra-0` yana share shi; pod ɗin zai dawo da bayanan chain iri ɗaya ba tare da sake daidaitawa ba.

## Compose na Docker

Don na'ura guda, ku kwafi repo ɗin sannan ku fara fayil ɗin tsoho daga babban fayil ɗin `docker/`:

```bash
git clone https://github.com/zecrocks/zcash-stack.git
cd zcash-stack/docker
docker compose up --detach
docker compose logs --follow
```

`compose.yaml` yana gudanar da Zebra, lightwalletd da [Watchtower](https://containrrr.dev/watchtower/) a x86; `compose.arm.yaml` yana yin haka a na'urorin ARM. Watchtower yana ɗauko sabbin hotunan akwati kai tsaye, kuma fayil ɗin tsoho yana amfani da alamar `zfnd/zebra:latest`, don haka node yana bin sabbin sakin Zebra ba tare da sabuntawa da hannu ba. `compose.zaino.yaml` yana musanya lightwalletd da Zaino, amma yana daidaita tsohon hoton al'umma (`emersonian/zcash-zaino:0.1.2-zr4`), don haka ku duba shi kafin amfani da shi. Sauran fayilolin suna ƙara gaban TLS na Caddy, wakilin VPS da ramin autossh don node a gida.

Ku saita `LIGHTWALLETD_DONATION_ADDRESS` a cikin fayil ɗin `.env` zuwa adireshin ku na unified domin wallafa shi a matsayin adireshin gudummawar sabar. Gudanar da `./download-snapshot.sh` daga babban fayil ɗin `docker/` kafin `docker compose up` na farko yana sauke hoton ajiyar chain maimakon daidaitawa daga tushe.

## Haɗawa da sa ido

Aji na biyu na bitar ya yi bayani kan yadda za a buɗe damar isa ga sabar: amfani da IP na jama'a na dindindin, ɓoye IP ɗin gida ta ramin SSH zuwa VPS ko Tailscale Funnel, ko sabar da ke amfani da Tor kaɗai. Ku gwada sakamakon ta hanyar saita wallet ya yi amfani da ita (a cikin ZODL, Advanced Settings; duba [Canza sabar a wallet ɗinku](/zcash-tech/lightwallet-nodes)) ko ta hanyar kiran `GetLightdInfo` da abokin ciniki na gRPC.

Don sa ido, aji na uku yana jera umarnin Docker na hannu kuma yana ba da shawarar yin rijistar sabar jama'a da [hosh](https://hosh.zec.rocks/zec), na'urar sa ido kan lokacin aiki ta zec.rocks. Rijista na nufin buƙatar haɗa sunan masaukin ku da tashar sabar cikin jerin sabobin hosh. Ana samun taimako kan kowane mataki a dandalin bitar [zec.rocks](https://workshops.zec.rocks).

## Kuskuren da ake yawan yi

**Girka lightwalletd ba tare da node na chain ba.** lightwalletd yana karantawa daga Zebra (ko Zakura). Ku kunna ɗaya, ko ku fara da fayil ɗin misali da ke yin hakan.

**Barin bayanan shiga na RPC na misali.** Misalan suna ɗauke da guraben bayanai. RPC yana nan a cikin cluster, amma ku canza su duk da haka.

**Gudanar da node na chain a kan tsohuwar iyakar faifan GKE.** Faifan ba zai taɓa haɗuwa ba. Ku ƙara iyakar yankin kafin girkawa.

**Ƙara Zebra domin rarraba kaya.** Kowane kwafin Zebra yana ƙara cikakken daidaitawa. Ku ƙara lightwalletd ko Zaino maimakon haka.

**Riƙe tsohon chart yayin sabunta dokokin Zcash.** Node da ya kasance kafin sabuntawa yana daina bin Mainnet bayan sabuntawar (Zebra na buƙatar 7.0.0 ko sabuwa tun daga NU7). Ku gudanar da `helm repo update` kuma ku sabunta chart kafin tsayin kunna sabuntawa da tsayin ƙarewar tallafi na Zakura.

## Shafuka Masu Alaƙa

- [Zcash Node na Lightwallet](/zcash-tech/lightwallet-nodes): abin da sabar wallet mai sauƙi za ta iya gani da wanda ba za ta iya gani ba, da kuma sabobin jama'a.
- [Zebra Full Node](/zcash-tech/zebra-full-node): mai tantancewa da wannan tsarin ke gudanarwa.
- [Zakura Node](/zcash-tech/zakura-node): reshen Zebra da chart zai iya gudanarwa maimakon haka.
- [Zaino](/zcash-tech/zaino): mai ƙirƙirar fihirisar Rust.
- [zecd](/zcash-tech/zecd): sabar wallet da chart zai iya ƙarawa.
- [Zcash RPC na Node da Fihirisa](/guides/zcash-node-rpc-and-indexing): RPC na Zebra, Zallet da masu ƙirƙirar fihirisa.
- [Yadda ake gudanar da Zebra a kan Akash Network](/guides/akash-network-zebra): wata hanya ta karɓar node.

## Albarkatu

- [zecrocks/zcash-stack](https://github.com/zecrocks/zcash-stack) (repo, sakin sigogi da misalai)
- [Zcash Stack README na Helm chart](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/README.md)
- [Bayanan bitar: Daidaita bayanai, Haɗawa, Sa Ido](https://github.com/zecrocks/zcash-stack/tree/main/docs)
- [Docker README](https://github.com/zecrocks/zcash-stack/blob/main/docker/README.md)
- [Jerin Artifact Hub](https://artifacthub.io/packages/search?repo=zcash)
- [hosh.zec.rocks](https://hosh.zec.rocks/zec) (na'urar sa ido kan sabobin jama'a)

**An sabunta ƙarshe:** Nuwamba 2026 (chart 0.4.9)
