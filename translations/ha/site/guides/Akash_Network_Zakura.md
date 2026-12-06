# Yadda ake gudanar da Zakura a kan hanyar sadarwar Akash

Hanyar bi mataki-mataki don gudanar da full node na Zakura Zcash ta amfani da samfurin [awesome-akash zcash-zakura](https://github.com/akash-network/awesome-akash/tree/master/zcash-zakura).

Zakura node ne mai jituwa da yarjejeniyar nodes Zcash (an samo shi daga Zebra) tare da saurin aiki tare, pruning na asali, da fara aiki da snapshot. Wannan samfurin yana kulle **`zakuracore/zakura:1.8.1`** (an kulle digest ɗinsa; kada a yi amfani da `:latest` ko `1.1.1`).

### Abin da za ku samu

- P2P na Mainnet: container **8233**, ana wallafa shi a duk duniya (duba taswirar tashoshi a ƙasa)
- Yanayin pruned na dindindin (64 GiB a tsoho) tare da Valar fara aiki da snapshot a karon farko
- Prometheus **9999** da lafiyar aiki **8080** (na ciki, babu URI na jama'a)
- JSON-RPC **8232** na ciki don **lightwalletd** da aka haɗa a wuri guda; LWD yana sauraro a container **9067** kuma ana wallafa shi a duk duniya

Tutocin fasali a cikin SDL (gaskiya/ƙarya): `ENABLE_METRICS`, `ENABLE_HEALTH`, `ENABLE_RPC`, `ENABLE_LIGHTWALLETD`. Tabbatarwa ta cookie a kashe take idan lightwalletd yana kunne, domin lightwalletd ba zai iya karanta fayilolin cookie ba.

### Wane shafi za a yi amfani da shi (biyan kuɗi)

SDL ɗin iri ɗaya ne. Shafukan yanar gizo biyu na Akash sun bambanta ta fuskar **yadda za ku biya**.

| Shafi | Biyan kuɗi | Wallet |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Biyan kuɗi na gargajiya ta yanar gizo (katin / hanyoyin kuɗin gargajiya da Console ke bayarwa) | Asusun Console |
| [air.akash.network](https://air.akash.network) | Biyan kuɗi na asali a kan chain Akash (AKT / ACT) | **Keplr** |

Ku yi amfani da **Air** idan kuna son biyan kuɗi da Keplr a kan blockchain. Ku yi amfani da **Console** idan kuna son tsarin biyan kuɗi na yanar gizo na yau da kullum. Kada ku yi tsammanin daidaita biyan kuɗi na asali na Keplr a Console.

### Turawa

**Biyan kuɗi ta yanar gizo (Console)**

[![Deploy on Akash Console](https://raw.githubusercontent.com/akash-network/console/refs/heads/main/apps/deploy-web/public/images/deploy-with-akash-btn.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

**Biyan kuɗi na asali na Akash da Keplr (Air)**

[Buɗe wannan samfurin a Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

1. Buɗe mahaɗin da ya dace a sama (Console ko Air).
2. A Air, haɗa **Keplr** kuma ku tabbatar kuna da AKT/ACT don ajiya da haya. A Console, kammala biyan kuɗi ta yanar gizo da shafin ke gabatarwa.
3. Loda `zcash-zakura/deploy.yaml` idan ba a riga an cika shi ba.
4. Sanya ajiya, karɓi tayin, sannan ku jira yarjejeniyar haya.
5. Ya kamata rajistan ayyuka su nuna sauke snapshot (a fara aiki a karon farko), sannan `zakurad start`.
6. Buɗe **Leases → URIs**. Yi amfani da host:port da mai samarwa ya ba ku, ba 8233 ko 9067 a adireshin IP na jama'a ba.

### Yadda Akash ke wallafa tashoshi

Tashoshin SDL `port` / `as` (8233, 9067, 8232) tashoshin **container** ne. Zakura har yanzu yana sauraro a 8233; lightwalletd a 9067; RPC a 8232 don sidecar na LWD (`zakura:8232`).

Waɗannan **ba** tashoshin da ke kan adireshin IP na jama'a na mai samarwa ba ne.

**Tsoho (wannan samfurin):** babu keɓaɓɓen IP. Ana taswira kowane buɗaɗɗen tashar TCP ta `global: true` zuwa **tashar lamba babba ta bazata** a kan host ɗin mai samarwa da aka raba. Console/Air suna jera su a matsayin URIs na yarjejeniyar haya, misali:

```
zakura-8233: provider.example:31482
lightwalletd-9067: provider.example:32011
```

Abokan haɗin gwiwa suna kiran URI na **8233** (`provider.example:31482`). Wallets masu sauƙi suna amfani da URI na **9067** (TLS a kashe yake sai kun saita ƙarshen TLS da kanku). Saita `ZAKURA_NETWORK__EXTERNAL_ADDR` zuwa URI na P2P da aka tsara taswira, ba `:8233` ba.

Buɗaɗɗun tashoshin **ciki** (RPC na `8232`, ma'aunin aiki na `9999`, lafiyar aiki ta `8080`) suna nan a kan hanyar sadarwar turawa. Babu URI na jama'a.

**Keɓaɓɓun IPs** (`endpoints` / `kind: ip`) ƙarin kuɗi ne kuma **ba sa cikin** wannan samfurin. Za su iya kayyade IP na jama'a, wani lokaci kuma tashar `as`. Ƙara wannan ne kawai idan kuna buƙatar `host:8233` tabbatacce.

### Archive ko pruned

Tsoho shi ne **pruned** (snapshot ~11 GiB, faifai 64 GiB). Don samun cikakken tarihin, saita `SNAPSHOT_KIND=archive`, ƙara faifai zuwa 350 GiB ko fiye, sannan saita `ZAKURA_STATE__STORAGE_MODE=archive`.

### Masu alaƙa

- [Zebra a kan Akash](/guides/akash-network-zebra) — Zcash Foundation `zebrad` (cikakken tarihi, babu snapshot)
- [Don haka Spoke Zakura a kan Akash](/guides/thus-spoke-zakura-akash) — Dashboard da manhajar Regtest (v0.4.1)
- Zakura tushe: [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- Snapshots: [zakura.com/snapshots/](https://zakura.com/snapshots/)
