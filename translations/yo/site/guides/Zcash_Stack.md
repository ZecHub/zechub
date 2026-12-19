<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Stack.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Zcash Stack: Ṣiṣẹ́ Sẹ́fà Àpò Owó Fúyẹ́ lórí Kubernetes tàbí Docker

[Zcash Stack](https://github.com/zecrocks/zcash-stack) jẹ́ ohun èlò ìfisílẹ̀ orísun-ṣíṣí láti ọ̀dọ̀ ẹgbẹ́ tó wà lẹ́yìn zec.rocks. Ó kó Nódù Kíkún Zcash, sẹ́fà Àpò Owó fúyẹ́ àti àwọn àfikún àṣàyàn (Zaino, olùwádìí Búlọ́ọ̀kù, iṣẹ́ ìpamọ́ Tor, olùwá DNS, zecd, aṣojú gRPC-web fún Àpò Owó inú ẹ̀rọ aṣàwárí) sínú àwòrán Helm fún Kubernetes àti àwọn fáìlì Compose Docker. Gbogbo àwọn sẹ́fà zec.rocks lightwalletd ń ṣiṣẹ́ láti inú àwòrán yìí. [Zcash Community Grants](https://zcashcommunitygrants.org/) ló ń náwó fún iṣẹ́ náà.

Ojúewé yìí ṣàlàyé ohun tí ohun èlò ìfisílẹ̀ náà ń gbé kalẹ̀, ohun tó yẹ kí o ní kí o tó fi í sí ẹ̀rọ, àti àwọn ètò tó ṣe pàtàkì jù. Ó tẹ̀lé àwòrán ẹ̀yà **0.4.9** (tí a ṣe ìtújáde rẹ̀ ní Oṣù kọkànlá 13, 2026). [README àwòrán](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/README.md) àti [àwọn àkọsílẹ̀ ìdánilẹ́kọ̀ọ́](https://github.com/zecrocks/zcash-stack/tree/main/docs) ti iṣẹ́ náà ni ìtọ́kasí; kà wọ́n kí o tó ṣiṣẹ́ ohunkóhun lórí ẹ̀rọ iṣẹ́ gidi.

## Ní ṣókí

- **Ọ̀nà méjì láti bẹ̀rẹ̀.** Àwòrán Helm fún Kubernetes (k3s lórí ohun èlò NVMe tìrẹ ni àfojúsùn pàtàkì; GKE Standard àti Autopilot náà ń ṣiṣẹ́) àti àwọn fáìlì Compose Docker fún ẹ̀rọ kan ṣoṣo. Ìdánilẹ́kọ̀ọ́ náà dábàá Docker bí o bá ṣẹ̀ṣẹ̀ bẹ̀rẹ̀ sí í ṣiṣẹ́ sẹ́fà, àti Kubernetes bí o bá ti ń ṣàkóso ọ̀pọ̀lọpọ̀ wọn.
- **Nódù chain kan pẹ̀lú sẹ́fà Àpò Owó fúyẹ́.** Ètò tí a dábàá ni Zebra + lightwalletd. Zakura lè gba ipò Zebra gẹ́gẹ́ bí ẹ̀rọ ìpamọ́ lẹ́yìn, Zaino sì lè gba ipò lightwalletd tàbí ṣiṣẹ́ lẹ́gbẹ̀ẹ́ rẹ̀.
- **Pèsè nǹkan bí 600 GiB fún ìpamọ́.** Ipo chain ti Zebra jẹ́ nǹkan bí 260 GiB ní Oṣù kẹfà 2026, ó sì ń dàgbà; ìpamọ́ sẹ́fà Àpò Owó fúyẹ́ fi nǹkan bí 17 GiB kún un. Ìmúṣiṣẹpọ̀ kíkún máa ń gba ọ̀pọ̀ ọjọ́, nítorí náà àwòrán náà lè mú un padà láti inú fọ́tò ipamọ́ tí a tẹ̀ jáde.
- **Àwòrán náà so àwọn ẹ̀yà àwòrán pọ̀ mọ́ àwọn ẹ̀yà pàtó.** Nínú 0.4.9, ìyẹn ni Zebra 7.0.0 (ó tẹ̀lé NU7), lightwalletd v0.6.1, Zakura 1.8.6 àti Zaino 0.8.0. Ṣe àfikún àwòrán náà kí Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì tó dé, àti kí ìtújáde Zakura tó dé ibi gíga ìparí àtìlẹ́yìn rẹ̀.
- **Forúkọ sẹ́fà rẹ sílẹ̀.** Àwọn olùṣiṣẹ́ gbogbogbò lè fi sẹ́fà wọn kún àbójútó [hosh.zec.rocks](https://hosh.zec.rocks/zec) kí Àpò Owó àti àwọn olùlò lè rí bóyá ó wà lórí ayélujára.

## Ohun tí a máa gbé kalẹ̀

Ẹ̀yà kọ̀ọ̀kan jẹ́ yíyípadà nínú [`values.yaml`](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/values.yaml) àwòrán náà. lightwalletd nìkan ló wà ní ṣíṣe láìyípadà, ó sì nílò nódù chain, nítorí náà àwọn fáìlì àpẹẹrẹ tún tan Zebra sí iṣẹ́.

| Ẹ̀yà | Àwòrán inú àwòrán Helm 0.4.9 | Ìpinnu àbẹ̀rẹ̀ | Iṣẹ́ rẹ̀ |
|:--|:--|:--|:--|
| Zebra | `zfnd/zebra:7.0.0` | Pípa (tí a tan nínú àwọn àpẹẹrẹ) | Nódù kíkún; ó fìdí chain múlẹ̀, ó sì ń pèsè RPC fún gbogbo ohun yòókù |
| Zakura | `zakuracore/zakura:1.8.6` | Pípa | Ẹ̀ka Zebra; ẹ̀rọ ìpamọ́ lẹ́yìn tí ó lè rọ́pò lightwalletd tàbí Zaino dípò Zebra |
| lightwalletd | `electriccoinco/lightwalletd:v0.6.1` | Ṣíṣe | Sẹ́fà Àpò Owó fúyẹ́ (gRPC) fún Àpò Owó alágbèéká àti ti kọ̀ǹpútà |
| Zaino | `zingodevops/zaino:0.8.0-no-tls` | Pípa | Atọ́ka Rust tó tún ń pèsè iṣẹ́ fún Àpò Owó fúyẹ́ |
| Olùwádìí Búlọ́ọ̀kù | `emersonian/zcash-explorer:v0.0.6` | Pípa | Olùwádìí lórí Wẹ́ẹ̀bù tó ń ka JSON-RPC nódù (Zaino kò lè ṣiṣẹ́ fún un: gRPC nìkan ló ń pèsè) |
| Tor | `osminogin/tor-simple:0.4.9.16` | Pípa | Ń gbé lightwalletd tàbí Zaino jáde gẹ́gẹ́ bí iṣẹ́ `.onion` |
| Olùwá DNS | `zfnd/dnsseeder:v1.8.0` | Pípa | Ó ń ran àwọn nódù tuntun lọ́wọ́ láti rí àwọn ẹlẹgbẹ́ |
| zecd | `ghcr.io/zecrocks/zecd:0.6.3` | Pípa | Sẹ́fà Àpò Owó tó fi ààbò àwọn owó pamọ́ sí ipò àkọ́kọ́ (wo [zecd](/zcash-tech/zecd)) |
| Aṣojú gRPC-web | `envoyproxy/envoy:v1.40.2` | Pípa | Ó jẹ́ kí Àpò Owó inú ẹ̀rọ aṣàwárí bá lightwalletd sọ̀rọ̀; àwọn ẹ̀rọ aṣàwárí kò lè dé ibẹ̀ nípasẹ̀ gRPC lásán |
| WebZjs Àpò Owó | `ghcr.io/zecrocks/webzjs-wallet` | Pípa | Àpò Owó inú ẹ̀rọ aṣàwárí; ó nílò aṣojú gRPC-web lórí ẹ̀rọ agbàlejò kan náà |

Àkọsílẹ̀ méjì nípa ẹ̀yà. Zaino òkè iṣẹ́ wà ní [0.10.1](https://github.com/zingolabs/zaino/releases) nígbà tí àwòrán náà ṣì ń pèsè àwòrán 0.8.0, nítorí náà ṣàyẹ̀wò `values.yaml` kí o tó gbẹ́kẹ̀ lé ìhùwàsí Zaino tuntun. Bákan náà, àwọn nódù Zakura máa ń dá iṣẹ́ dúró lórí Mainnet ní ibi gíga ìparí àtìlẹ́yìn tó yàtọ̀ fún ìtújáde kọ̀ọ̀kan: fún 1.8.6, ìyẹn ni Búlọ́ọ̀kù 3,643,309, ní nǹkan bí Oṣù Kejìlá 5, 2026, àti àwọn àgbékalẹ̀ x86-64 láti 1.8.0 kọ̀ láti bẹ̀rẹ̀ lórí CPU tí kò ní BMI2 àti ADX. Ojúewé Nódù [Zakura](/zcash-tech/zakura-node) ṣàlàyé àwọn méjèèjì.

## Kubernetes: kí o tó fi sí ẹ̀rọ

Àwòrán náà ń ṣiṣẹ́ pẹ̀lú ohun mẹ́ta tí o ṣètò lẹ́ẹ̀kan fún cluster kọ̀ọ̀kan.

1. **Adarí ingress.** Àwòrán náà ṣẹ̀dá Kubernetes `Ingress` déédéé, ó sì yan kíláàsì `nginx` gẹ́gẹ́ bí ìpinnu àbẹ̀rẹ̀; a dábàá ingress-nginx nítorí ó ń bójútó gRPC lọ́nà kan náà lórí k3s àti GKE. Lórí k3s, yálà fi k3s sí ẹ̀rọ pẹ̀lú `--disable traefik` tàbí pa Traefik mọ́, kí o sì ṣètò `ingress.className: traefik` pẹ̀lú `ingress.backendProtocol: GRPC` (àwòrán náà yóò ṣe Traefik `IngressRoute` nígbà náà, nítorí Ingress lásán nípasẹ̀ Traefik dá HTTP 500 padà lórí gRPC). Lórí GKE, kíláàsì ingress `gce` tó wà nínú rẹ̀ kò lè darí gRPC sí lightwalletd tàbí Zaino.
2. **cert-manager àti ClusterIssuer** fún àwọn ìwé-ẹ̀rí Let's Encrypt aládàáṣiṣẹ́ (`examples/cluster-issuer.yaml`; kọ́kọ́ dán án wò pẹ̀lú olùpèsè ìwé-ẹ̀rí ìdánwò). Lórí GKE Autopilot, fi cert-manager sí ẹ̀rọ pẹ̀lú `--set global.leaderElection.namespace=cert-manager`, bí bẹ́ẹ̀ kọ́ ìṣẹ̀dá olùpèsè ìwé-ẹ̀rí yóò kùnà pẹ̀lú àṣìṣe x509 “unknown authority”. O lè fo cert-manager kọjá, kí o sì tọ́ka `<service>.ingress.tls.secretName` sí ìwé-ẹ̀rí tìrẹ dípò.
3. **StorageClass.** `local-path` dára lórí k3s pẹ̀lú NVMe. Lórí GKE, fún Zebra ní kíláàsì IOPS tí a pèsè sílẹ̀ (àpẹẹrẹ Hyperdisk wà nínú ibi ìkópamọ́ náà), kí o sì kọ́kọ́ gbé ààlà ìpamọ́ disk agbègbè sókè: àwọn iṣẹ́ GKE tuntun gba GB 500 ti SSD àti GB 500 ti Hyperdisk nìkan fún agbègbè kọ̀ọ̀kan, ṣùgbọ́n nódù chain nílò láàárín 300 sí 500 GB, nítorí náà ìpamọ́ náà yóò dúró ní `Pending` pẹ̀lú `QUOTA_EXCEEDED` bí bẹ́ẹ̀ kọ́. A kò lè yí `storageClassName` padà lórí StatefulSet tó ti wà láì tún ìpamọ́ náà dá.

Lẹ́yìn náà tọ́ka àkọsílẹ̀ DNS fún orúkọ agbàlejò kọ̀ọ̀kan sí IP òde ti adarí ingress. Bí o kò bá tíì ní DNS, fi orúkọ [sslip.io](https://sslip.io) kan bí `203-0-113-7.sslip.io` sí àtòjọ lẹ́gbẹ̀ẹ́ orúkọ agbàlejò gidi rẹ: ó máa ń yanjú sí IP tó wà nínú orúkọ náà, nítorí náà a máa fún ọ ní ìwé-ẹ̀rí lẹ́sẹ̀kẹsẹ̀. Jẹ́ kí orúkọ agbàlejò tìrẹ jẹ́ èyí àkọ́kọ́ fún àwọn sẹ́fà tí yóò wà fún ìgbà pípẹ́.

## Kubernetes: fífi sí ẹ̀rọ

```bash
helm repo add zcash https://zecrocks.github.io/zcash-stack
helm repo update
# copy an example from the repo's examples/ folder, set your hostnames and RPC credentials, then:
helm install zcash zcash/zcash-stack -f examples/zebra-mainnet.yaml
```

Àpẹẹrẹ [`zebra-mainnet.yaml`](https://github.com/zecrocks/zcash-stack/blob/main/examples/zebra-mainnet.yaml) ń tan Zebra, ó so lightwalletd mọ́ ọn, ó fún lightwalletd ní ìpamọ́ GiB 40 àti ingress TLS, ó sì pa RPC nódù mọ́ inú cluster. Yí orúkọ olùlò àti ọ̀rọ̀ aṣínà RPC àpẹẹrẹ padà kí o tó fi sí ẹ̀rọ. Àwọn àpẹẹrẹ mìíràn wà fún testnet, GKE, GKE Autopilot pẹ̀lú ìwàláàyè gíga, iṣẹ́ ìpamọ́ Tor àti ìbẹ̀rẹ̀ sslip.io.

Láti ṣe àfikún, ṣiṣẹ́ `helm repo update`, wo àyípadà náà ṣáájú pẹ̀lú ohun èlò helm-diff (`helm diff upgrade zcash zcash/zcash-stack -f values.yaml`), lẹ́yìn náà `helm upgrade` pẹ̀lú àwọn àríyànjiyàn kan náà. Bí o bá ń ṣíwájú láti àwòrán 0.0.x, kọ́kọ́ ka [MIGRATION.md](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/MIGRATION.md): 0.1.0 rọ́pò ètò Traefik àtijọ́ pẹ̀lú Ingress déédéé àti cert-manager, ètò àwọn iye sì yí padà.

## Ìwọ̀n ètò

| | Ipo déédéé | Ìmúṣiṣẹpọ̀ àkọ́kọ́ | Ìpamọ́ |
|:--|:--|:--|:--|
| Zebra | nǹkan bí vCPU 0.1, GiB 1.6 | Ó nílò agbára CPU, IOPS àti ìrántí púpọ̀ | nǹkan bí GiB 260 (Oṣù kẹfà 2026), ó sì ń dàgbà; ìpinnu àbẹ̀rẹ̀ àwòrán náà jẹ́ GiB 500 |
| lightwalletd | nǹkan bí vCPU 0.15, MiB 165 | Ó ń kọ́ ìpamọ́ rẹ̀ Búlọ́ọ̀kù kọ̀ọ̀kan | nǹkan bí GiB 17; ìpinnu àbẹ̀rẹ̀ àwòrán náà jẹ́ GiB 40 |

Gbogbo ètò náà ń béèrè nǹkan bí vCPU 1.5 àti GiB 4.5 ti ìrántí. Fún ẹ̀rọ kan, àwòrán náà dábàá vCPU 8, GiB 32 ti RAM àti nǹkan bí TB 1 ti NVMe (lórí GKE, `n2-standard-8` kan pẹ̀lú Hyperdisk GiB 500 tàbí ìpamọ́ pd-ssd). Àwọn ìbéèrè àbẹ̀rẹ̀ ti ṣetán láti bá ohun tó kéré jù tí GKE Autopilot béèrè mu, a kò sì fi ààlà CPU sílẹ̀ kí ìmúṣiṣẹpọ̀ lè lo agbára púpọ̀ fún ìgbà díẹ̀.

## Àwọn ètò tó yẹ kí o mọ̀

**Ìmúpadàbọ̀sípò láti inú fọ́tò ipamọ́.** Ṣètò `<chain>.initSnapshot.enabled: true` (pẹ̀lú `initSnapshot.url`, `gs://` tàbí `https://`) láti bẹ̀rẹ̀ láti inú fọ́tò ipamọ́ tí a tẹ̀ jáde dípò ìmúṣiṣẹpọ̀ láti ìbẹ̀rẹ̀. Ìmúpadàbọ̀sípò náà ń ṣàmì sí ìlọsíwájú rẹ̀, ó tún ń ṣe ìgbàsílẹ̀ tí ó dá dúró lọ́nà tó mọ́, kò sì pa ìpamọ́ tó wà ní ipò tó dára láti ìfisílẹ̀ àtijọ́ rẹ́. Fọ́tò ipamọ́ jẹ́ ọ̀nà ìgbẹ́kẹ̀lé kúkúrú: àwọn Búlọ́ọ̀kù lẹ́yìn rẹ̀ ṣì ń gba ìfọwọ́sí, fọ́tò búburú yóò sì hàn gẹ́gẹ́ bí àwọn Búlọ́ọ̀kù tí kò kọjá ìfọwọ́sí. Ìdánilẹ́kọ̀ọ́ náà sọ pé ìmúṣiṣẹpọ̀ láti ìbẹ̀rẹ̀ gba nǹkan bí ọjọ́ 10, ṣùgbọ́n bẹ̀rẹ̀ láti inú fọ́tò ipamọ́ gba nǹkan bí wákàtí 10.

**Ìmúgbòòrò àti àìdádúró iṣẹ́.** lightwalletd àti Zaino jẹ́ ìpamọ́ kéékèèké níwájú nódù náà, nítorí náà ṣiṣẹ́ `replicas: 2` fún àtúnṣe tó ń lọ láìdádúró iṣẹ́ (PodDisruptionBudget máa ń fi kún un fúnra rẹ̀ nígbà tí iye àwọn ẹ̀dà bá ju 1 lọ). A kò ṣe àwọn nódù chain fún pípa ẹrù iṣẹ́; ẹ̀dà kọ̀ọ̀kan jẹ́ nódù kíkún mìíràn pẹ̀lú ìpamọ́ àti ìmúṣiṣẹpọ̀ tirẹ̀, nítorí náà ṣiṣẹ́ ẹyọ kan, tàbí méjì fún àfikún ààbò.

**Àwọn ẹlẹgbẹ́ tó ń wọlé.** Ní ìbẹ̀rẹ̀, Zebra ń ṣe ìsopọ̀ jáde nìkan. `zebra.p2pPublic.enabled: true` ń gba àwọn ẹlẹgbẹ́ tó ń wọlé lórí èbúté 8233 (18233 lórí testnet), ó sì ń kéde Àdírẹ́sì Kírípítò rẹ; yan `externalAddrFrom: hostIP` lórí ẹ̀rọ aláìlórúkọ àti k3s, `nodeExternalIP` lórí àwọsánmà níbi tí IP nódù fúnra rẹ̀ ti jẹ́ ti ìkọ̀kọ̀, tàbí `loadBalancer` pẹ̀lú IP dúró-sí-ibi tí a fi pamọ́ lórí GKE Autopilot.

**TLS àti gRPC.** TLS dópin ní ingress, HTTP/2 lásán sì ń ṣiṣẹ́ nínú cluster, nítorí náà ọ̀pọ̀ orúkọ agbàlejò lè tọ́ka sí lightwalletd kan. Pa `path: /` mọ́ pẹ̀lú `pathType: Prefix`, nítorí àwọn ipa ọ̀nà ọ̀nà iṣẹ́ gRPC nílò rẹ̀. Bí ìwé-ẹ̀rí àkọ́kọ́ bá kùnà nítorí àtúnjúwe HTTPS, fi í jáde pẹ̀lú olùpèsè ìwé-ẹ̀rí ìdánwò tàbí ṣètò `ingress.tls.sslRedirect: "false"` fún ìgbà díẹ̀.

**Iṣẹ́ ìpamọ́ Tor.** Ó wúlò bí cluster rẹ kò bá ní IP tàbí domain gbogbogbò:

```yaml
tor:
  enabled: true
  targetService: zaino   # or lightwalletd
  hiddenServicePort: 443
```

Ka Àdírẹ́sì Kírípítò náà pẹ̀lú `kubectl exec -it tor-0 -- cat /var/lib/tor/hidden_service/hostname`, kí o sì dán an wò nípasẹ̀ oníbàárà Tor agbègbè pẹ̀lú [zecping](https://github.com/zecrocks/zecping): `./zecping -socks localhost:9150 -addr <address>.onion:443`.

**Ní àkókò Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì.** Zebra lè fòfin de àwọn ẹlẹgbẹ́ tó ṣì ń lo ẹ̀yà àtijọ́, kí iṣẹ́ sì dúró, pẹ̀lú ìròyìn pé àwọn àtúnṣe chain ti dúró. Àkójọ ìdènà rẹ wà nínú ìrántí, nítorí náà `kubectl delete pod zebra-0` yóò pa á rẹ́; pod náà yóò padà pẹ̀lú dátà chain kan náà láì tún ṣe ìmúṣiṣẹpọ̀.

## Compose Docker

Fún ẹ̀rọ kan ṣoṣo, ṣẹ̀dá ẹ̀dà ibi ìkópamọ́ náà, kí o sì bẹ̀rẹ̀ fáìlì àbẹ̀rẹ̀ láti inú àpò `docker/`:

```bash
git clone https://github.com/zecrocks/zcash-stack.git
cd zcash-stack/docker
docker compose up --detach
docker compose logs --follow
```

`compose.yaml` ń ṣiṣẹ́ Zebra, lightwalletd àti [Watchtower](https://containrrr.dev/watchtower/) lórí x86; `compose.arm.yaml` ń ṣe bákan náà lórí àwọn ẹ̀rọ ARM. Watchtower máa ń gbé àwọn àwòrán tuntun wọlé fúnra rẹ̀, fáìlì àbẹ̀rẹ̀ náà sì ń lo àmì `zfnd/zebra:latest`, nítorí náà nódù náà máa ń tẹ̀lé àwọn ìtújáde tuntun ti Zebra láìsí àtúnṣe ọwọ́. `compose.zaino.yaml` máa ń rọ́pò lightwalletd pẹ̀lú Zaino, ṣùgbọ́n ó so mọ́ àwòrán àwùjọ àtijọ́ kan (`emersonian/zcash-zaino:0.1.2-zr4`), nítorí náà ṣàyẹ̀wò rẹ̀ kí o tó lò ó. Àwọn fáìlì mìíràn ń fi ojú iwájú Caddy TLS, aṣojú VPS àti ọ̀nà autossh fún àwọn nódù ilé kún un.

Ṣètò `LIGHTWALLETD_DONATION_ADDRESS` nínú fáìlì `.env` sí Àdírẹ́sì Kírípítò ìṣọ̀kan tìrẹ, kí o lè tẹ̀ ẹ́ jáde gẹ́gẹ́ bí Àdírẹ́sì Kírípítò ẹ̀bùn sẹ́fà náà. Ṣíṣiṣẹ́ `./download-snapshot.sh` láti inú àpò `docker/` kí `docker compose up` àkọ́kọ́ tó bẹ̀rẹ̀ yóò gba fọ́tò ipamọ́ chain wọlé dípò ìmúṣiṣẹpọ̀ láti ìbẹ̀rẹ̀.

## Sísopọ̀ àti àbójútó

Kíláàsì kejì ti ìdánilẹ́kọ̀ọ́ náà ṣàlàyé bí a ṣe lè ṣí sẹ́fà síta: IP dúró-sí-ibi gbogbogbò, fífi IP ilé pamọ́ lẹ́yìn ọ̀nà SSH sí VPS tàbí Tailscale Funnel, tàbí sẹ́fà Tor nìkan. Dán àbájáde náà wò nípa títọ́ka Àpò Owó kan sí i (ní ZODL, Advanced Settings; wo [Yíyí sẹ́fà padà nínú Àpò Owó rẹ](/zcash-tech/lightwallet-nodes)) tàbí nípa pípe `GetLightdInfo` pẹ̀lú oníbàárà gRPC.

Fún àbójútó, kíláàsì kẹta náà ṣe àkójọ àwọn àṣẹ Docker ọwọ́, ó sì dábàá fíforúkọ sẹ́fà gbogbogbò sílẹ̀ pẹ̀lú [hosh](https://hosh.zec.rocks/zec), àbójútó àkókò iṣẹ́ zec.rocks. Fíforúkọ sílẹ̀ jẹ́ ìbéèrè àtúnṣe kóòdù tó fi orúkọ agbàlejò àti èbúté rẹ kún àkójọ sẹ́fà hosh. A ń pèsè ìrànlọ́wọ́ fún ìgbésẹ̀ kọ̀ọ̀kan lórí àpérò àwọn ìdánilẹ́kọ̀ọ́ [zec.rocks](https://workshops.zec.rocks).

## Àwọn àṣìṣe tó wọ́pọ̀

**Fífi lightwalletd sí ẹ̀rọ láìsí nódù chain.** lightwalletd ń ka láti inú Zebra (tàbí Zakura). Tan ọ̀kan, tàbí bẹ̀rẹ̀ pẹ̀lú fáìlì àpẹẹrẹ tó ti tan án.

**Fífi àwọn ẹ̀rí ìjẹ́rìí RPC àpẹẹrẹ sílẹ̀ láìyípadà.** Àwọn àpẹẹrẹ ní àwọn iye ìdúró-àpẹẹrẹ. RPC ṣì wà nínú cluster, ṣùgbọ́n yí wọn padà síbẹ̀.

**Ṣíṣiṣẹ́ nódù chain lórí ààlà ìpamọ́ disk àbẹ̀rẹ̀ GKE.** Ìpamọ́ náà kò ní so mọ́ ọn láéláé. Gbé ààlà agbègbè sókè kí o tó fi sí ẹ̀rọ.

**Ìmúgbòòrò Zebra láti kojú ẹrù iṣẹ́.** Gbogbo ẹ̀dà Zebra jẹ́ ìmúṣiṣẹpọ̀ kíkún àfikún. Dípò rẹ̀, mú lightwalletd tàbí Zaino gbòòrò sí i.

**Sísomọ́ mọ́ àwòrán àtijọ́ nígbà Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì.** Nódù tó ti wà ṣáájú ìmúdójúìwọ̀n máa ń dá títẹ̀lé Mainnet dúró lẹ́yìn rẹ̀ (Zebra nílò 7.0.0 tàbí tuntun láti NU7). Ṣiṣẹ́ `helm repo update`, kí o sì ṣe àfikún àwòrán náà kí ibi gíga ìmúṣiṣẹ́ àti ibi gíga ìparí àtìlẹ́yìn Zakura tó dé.

## Àwọn Ojúewé Tó Jọmọ́

- [Zcash Àwọn Nódù Àpò Owó Fúyẹ́](/zcash-tech/lightwallet-nodes): ohun tí sẹ́fà Àpò Owó fúyẹ́ lè rí àti ohun tí kò lè rí, àti àwọn sẹ́fà gbogbogbò.
- [Zebra Nódù Kíkún](/zcash-tech/zebra-full-node): ẹ̀rọ ìfọwọ́sí tí ètò yìí ń ṣiṣẹ́.
- [Zakura Nódù](/zcash-tech/zakura-node): ẹ̀ka Zebra tí àwòrán náà lè ṣiṣẹ́ dípò èyí.
- [Zaino](/zcash-tech/zaino): atọ́ka Rust.
- [zecd](/zcash-tech/zecd): sẹ́fà Àpò Owó tí àwòrán náà lè fi kún un.
- [Zcash RPC Nódù àti Ṣíṣe Àtọ́ka](/guides/zcash-node-rpc-and-indexing): RPC Zebra, Zallet àti àwọn atọ́ka.
- [Bí a ṣe ń ṣiṣẹ́ Zebra lórí Nẹ́tíwọ́ọ̀kì Akash](/guides/akash-network-zebra): ọ̀nà mìíràn láti gbàlejò nódù.

## Àwọn Ohun Èlò Ìtọ́kasí

- [zecrocks/zcash-stack](https://github.com/zecrocks/zcash-stack) (ibi ìkópamọ́, àwọn ìtújáde àti àwọn àpẹẹrẹ)
- [Zcash Stack README àwòrán Helm](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/README.md)
- [Àwọn àkọsílẹ̀ ìdánilẹ́kọ̀ọ́: Mú Ìmúṣiṣẹpọ̀ Ṣẹ, Sopọ̀, Ṣàkíyèsí](https://github.com/zecrocks/zcash-stack/tree/main/docs)
- [Docker README](https://github.com/zecrocks/zcash-stack/blob/main/docker/README.md)
- [Àkọsílẹ̀ Artifact Hub](https://artifacthub.io/packages/search?repo=zcash)
- [hosh.zec.rocks](https://hosh.zec.rocks/zec) (àbójútó sẹ́fà gbogbogbò)

**Ìmúdójúìwọ̀n tó kẹ́yìn:** Oṣù kọkànlá 2026 (àwòrán 0.4.9)
