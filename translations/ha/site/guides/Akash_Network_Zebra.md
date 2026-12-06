# Yadda ake sarrafa Zebra a kan Akash Network

Jagora mataki-mataki don tura Zebra Zcash full node a kan Akash.

### Abin da Za Ku Tura

Cikakken Zebra node wanda zai:

-> Daidaita dukkan sarkar tubalan (blockchain) Zcash (100GB+ don mainnet, kusan 40GB don testnet)

-> Ci kusan $15 a kowane wata, gwargwadon farashin AKT token

-> Ɗauki daga sa’o’i da dama zuwa kwanaki kafin ya kammala daidaitawa

-> Yi amfani da vCPU 4, RAM 16GB, da ma’ajiya 350GB (mainnet), ko vCPU 2, RAM 8GB, da ma’ajiya 50GB (testnet)

Samfurin awesome-akash yanzu yana kulle **Zebra 7.0.0** (ba `:latest` ba). Yana kunna Prometheus (`9999`) da health (`8080`) a cikin deployment, JSON-RPC a cikin deployment don **lightwalletd** da ke tare da shi a kan gRPC **9067**, da tutocin fasali `ENABLE_METRICS` / `ENABLE_HEALTH` / `ENABLE_RPC` / `ENABLE_LIGHTWALLETD`.

Don samun Mainnet node da aka rage daidaitawarsa mai sauri, duba [Yadda ake sarrafa Zakura a kan Akash](/guides/akash-network-zakura). Don dashboard na Regtest da za a iya watsar da shi, duba [Thus Spoke Zakura a kan Akash](/guides/thus-spoke-zakura-akash).


### Yadda Akash ke wallafa ports

Lambobin da ke cikin SDL (`port` / `as`) su ne **container ports**. Zebra har yanzu yana sauraro a kan **8233**, lightwalletd a kan **9067**, health kuma a kan **8080**. Waɗannan lambobin na tsarin da sauran ayyuka ne da ke cikin deployment ɗin ɗaya (`zebra:8232`).

Ba su ne ports ɗin da ke kan adireshin IP na jama’a na mai samar da sabis ba.

**Na asali (wannan samfurin):** Babu keɓaɓɓen IP. Ga kowane TCP expose na `global: true`, mai samar da sabis yana haɗa **babban port na bazata** a kan na’ura mai masaukin da aka raba da container port ɗinku. Bayan an kammala lease, Console/Air **Leases → URIs** zai nuna ainihin wuraren haɗi, misali:

```
zebra-8233: provider.example:31482
lightwalletd-9067: provider.example:32011
```

Peers da wallets suna amfani da **waɗancan** ƙimar host:port. Kwafi URI ɗin expose ɗin da kuke buƙata (P2P ko lightwalletd). Idan kun saita `ZEBRA_NETWORK__EXTERNAL_ADDR`, saita shi zuwa URI na P2P da aka haɗa (`provider.example:31482`), ba `…:8233` ba.

**HTTP** (`as: 80` tare da `http_options`, ana amfani da shi a dashboard na Thus Spoke): Masu samar da sabis da yawa suna wallafa **sunan mai masaukin ingress** (galibi a 80/443) maimakon TCP port na bazata. Buɗe URI na wannan sabis ɗin a burauza.

**Na ciki** (`global: false` ko `to: service: lightwalletd`): DNS na cluster kawai (`zebra:8232`). Babu URI na jama’a.

**Keɓaɓɓun IPs** (`endpoints` / `kind: ip` a cikin SDL) **ƙarin zaɓi ne mai kuɗi**. Za su iya kulle IP na jama’a, wani lokaci kuma port ɗin `as` a kan wannan IP ɗin. Waɗannan samfurori **ba sa** neman ɗaya. Ku ƙara da kanku daga baya idan kuna son `host:8233` mai tsayayye; ku yi tsammanin ƙarin kuɗi da ƙarancin masu samar da sabis da ke yin tayin.

### Wane shafi za a yi amfani da shi (biyan kuɗi)

SDL ɗin iri ɗaya ne. Hanyoyin amfani da yanar gizo guda biyu na Akash sun bambanta ta fuskar **yadda ake biya**.

| Shafi | Biyan kuɗi | Wallet |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Biyan kuɗi na gargajiya ta yanar gizo (katin / hanyoyin fiat da Console ke bayarwa) | Asusun Console |
| [air.akash.network](https://air.akash.network) | Biyan kuɗi na asali ta sarkar Akash (AKT / ACT) | **Keplr** |

Ku yi amfani da **Air** idan kuna son biyan kuɗi da Keplr a kan blockchain. Ku yi amfani da **Console** idan kuna son hanyar biyan kuɗi ta yanar gizo ta gargajiya. Kada ku yi tsammanin Keplr na asali za a daidaita su a Console.

### Abubuwan da ake buƙata

**Idan za ku biya a Console (biyan kuɗi ta yanar gizo)**

1. Asusun Console a [console.akash.network](https://console.akash.network)
2. Hanyar biyan kuɗi da shafin Console ke karɓa
3. ’Yan mintuna a shafin

**Idan za ku biya a Air (biyan kuɗi na asali ta Akash / Keplr)**

1. Ƙarin manhajar burauzar **Keplr** (Chrome/Brave/Firefox)
2. **AKT / ACT** a cikin Keplr don ajiya da lease (daga dandali na cinikin kudaden dijital ko IBC)
3. Buɗe [air.akash.network](https://air.akash.network)

#### Mataki na 1: Haɗawa

**Console (biyan kuɗi ta yanar gizo)**

-> Je zuwa [https://console.akash.network](https://console.akash.network)

-> Shiga / kammala tsarin buɗe asusun Console

-> Yi amfani da hanyar biyan kuɗi da shafin ya nuna (ba Keplr a kan blockchain ba)

**Air (biyan kuɗi na asali ta Akash)**

-> Je zuwa [https://air.akash.network](https://air.akash.network)

-> Danna **"Connect Wallet"**

-> Zaɓi **Keplr** sannan ku amince da haɗin

-> Tabbatar cewa ma’aunin AKT/ACT ɗinku ya isa ajiya da kuɗin lease

#### Mataki na 2: Ƙirƙirar Deployment

-> Danna **"Deploy"**

-> Zaɓi **"Build your template"** (ko ku tsallake kai tsaye zuwa loda SDL)


##### Zaɓi na A: Loda Fayil ɗin SDL (An ba da shawara)

**Biyan kuɗi ta yanar gizo (Console)**

[![Deploy on Akash Console](/content-images/deploy-with-akash-btn-74abb88d44.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zebra)

**Biyan kuɗi na asali ta Akash da Keplr (Air)**

[Buɗe wannan samfurin a Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zebra)

##### Zaɓi na B: Yi amfani da Editan SDL

Idan kuna son liƙa [SDL](https://github.com/akash-network/awesome-akash/blob/master/zcash-zebra/deploy.yaml) da hannu:

-> Kwafi abin da ke cikin *zebra-akash.yml*

-> Liƙa a editan SDL

-> Gyara yadda ake buƙata (duba sashen daidaitawa a ƙasa)

-> Danna **"Create Deployment"**


#### Mataki na 3: Duba da Amincewa da Ajiya

Shafin zai nuna muku:

-> **Ajiya don deployment**: Kimanin 5 AKT (za a mayar muku da shi idan kun rufe deployment ɗin)

-> **Kiyasin kuɗi**: Bisa farashin SDL ɗinku

A **Air**, danna **"Approve"** sannan ku shiga **Keplr**. A **Console**, kammala biyan kuɗin yanar gizo da shafin ya nuna.

#### Mataki na 4: Zaɓar Mai Samar da Sabis

Bayan kusan daƙiƙa 30, za ku ga tayin daga masu samar da sabis. Kowane tayin yana nuna:

-> **Farashi ga kowane tubalin bayanai (block)** (a AKT ko USDC)

-> **Kiyasin kuɗin wata-wata**

-> **Bayanan mai samar da sabis** (lokacin aiki, yanki, da sauransu)


**Kada ku zaɓi mafi arha kawai.** Ku duba:

-> Kashi na lokacin aiki (ku yi niyyar sama da 95%)

-> Yanki (kusanci da ku = saurin amsa mafi kyau, amma ba shi da muhimmanci sosai ga nodes na sarkar tubalan)

-> Matsayin tantancewa (alamar kore tana nufin ya fi aminci)

Danna **"Accept Bid"** a kan mai samar da sabis ɗin da kuka zaɓa. A Air, ku shiga Keplr. A Console, ku tabbatar ta hanyar biyan kuɗin yanar gizo.

#### Mataki na 5: Jira a Ƙaddamar da Deployment

Console zai:

-> Ƙirƙiri lease tare da mai samar da sabis ɗin da kuka zaɓa

-> Aika manifest (yana sanar da mai samar da sabis abin da zai sarrafa)

-> Fara container ɗinku

Wannan yana ɗaukar mintuna 1-2. Za ku ga sabuntawar matsayi a shafin.

#### Mataki na 6: Tabbatar da Yana Aiki

Da zarar an ƙaddamar da shi, za ku ga:

-> Shafin **Services**: Yana nuna sabis ɗin *zebra* ɗinku tare da matsayinsa

-> Shafin **Logs**: Rajistan ayyukan container kai tsaye

-> Shafin **Leases**: Cikakkun bayanai game da deployment ɗinku (DSEQ, mai samar da sabis, kuɗi)


##### Duba Rajistan Ayyuka

Danna **Logs**, ya kamata ku ga Zebra yana farawa:

```bash
Loading config from environment variables
Mainnet network selected
Listening for peer connections on [::]:8233
Starting initial sync...
```

Daidaitawa zai ɗauki **sa’o’i zuwa kwanaki** gwargwadon hanyar sadarwa. Ku sa ido kan:

-> Ƙaruwa a tsayin tubalan bayanai

-> Haɗin peers (ya kamata su kai peers 10-30)

-> Babu kurakurai masu maimaituwa


#### Mataki na 7: Samun Adireshin Node ɗinku

Danna shafin **Leases**, sannan **URIs**.

Za ku ga wani abu kamar haka:

```
zebra-8233: provider-hostname.com:31482
lightwalletd-9067: provider-hostname.com:32011
```

Kowane layi expose ɗaya ne na `global: true`. Sunan yana ƙunshe da port ɗin SDL na `as` (8233, 9067). Lambar da ke bayan sunan host ita ce **port ɗin da mai samar da sabis ya haɗa**, wanda aka ware lokacin lease. Sauran Zcash nodes suna kira zuwa `provider-hostname.com:31482`. Wallets masu sauƙi suna amfani da URI na lightwalletd (TLS a kashe sai dai idan kun saita ƙarshen TLS da kanku).

Container ɗin har yanzu yana sauraro a kan 8233 / 9067. Adireshin jama’a koyaushe URI ne, sai dai idan daga baya kuka ƙara keɓaɓɓen IP (wanda wannan samfurin bai ƙunsa ba).

### Zaɓuɓɓukan daidaitawa

#### Sauyawa zuwa Testnet

SDL ɗin yana zuwa da Mainnet a matsayin na asali. Don amfani da Testnet maimakon haka:

-> **Yi tsokaci a kan daidaitawar Mainnet** a sashen *env*:

   ```yaml
   # - "ZEBRA_NETWORK__NETWORK=Mainnet"
   # - "ZEBRA_NETWORK__LISTEN_ADDR=[::]:8233"
   ```

-> **Cire tsokaci daga daidaitawar Testnet**:

   ```yaml
   - "ZEBRA_NETWORK__NETWORK=Testnet"
   - "ZEBRA_NETWORK__LISTEN_ADDR=[::]:18233"
   ```

-> **Sabunta port ɗin da aka fallasa** a sashen *expose*:

   ```yaml
   # Comment out Mainnet port:
   # - port: 8233
   #   as: 8233
   #   to:
   #     - global: true
   #   proto: tcp

   # Uncomment Testnet port:
   - port: 18233
     as: 18233
     to:
       - global: true
     proto: tcp
   ```

-> **Na zaɓi: Rage albarkatu** don Testnet a *profiles.compute.zebra.resources*:

   ```yaml
   cpu:
     units: 2  # Down from 4
   memory:
     size: 8Gi  # Down from 16Gi
   storage:
     - size: 50Gi  # Down from 150Gi
   ```

-> **Na zaɓi: Rage farashi** a *profiles.placement.akash.pricing*:

   ```yaml
   amount: 5000  # Down from 10000
   ```

#### Kunna Samun RPC

RPC a kashe yake tun farko saboda tsaro. Don kunna shi:

**Don Mainnet:**

-> Cire tsokaci daga sashen *env*:

   ```yaml
   - "ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232"
   - "ZEBRA_RPC__COOKIE_DIR=/home/zebra/.cache/zebra"
   ```

-> Cire tsokaci daga port ɗin RPC na Mainnet a *expose*:

   ```yaml
   - port: 8232
     as: 8232
     to:
       - global: false  # Keep internal for security
     proto: tcp
   ```

**Don Testnet:**

-> Cire tsokaci daga sashen *env*:

   ```yaml
   - "ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232"
   - "ZEBRA_RPC__COOKIE_DIR=/home/zebra/.cache/zebra"
   ```

-> Cire tsokaci daga port ɗin RPC na Testnet a *expose*:

   ```yaml
   - port: 18232
     as: 18232
     to:
       - global: false
     proto: tcp
   ```

**Gargaɗi**: Idan kun saita *global: true* don RPC, za ku fallasa shi ga intanet. Zebra yana amfani da tantancewa ta cookie a matsayin na asali, amma har yanzu - kada ku yi haka sai kun san abin da kuke yi.

Idan kun fallasa RPC da `global: true`, adireshin jama’a har yanzu URI na **lease** ne (`host:&lt;random-high-port&gt;`), ba `host:8232` ba. Da `global: false` (wannan samfurin), RPC yana nan a cibiyar deployment (`zebra:8232` don lightwalletd). Leases na keɓaɓɓun IP zaɓi ne na daban mai kuɗi, kuma ba sa cikin SDL.

#### Kunna Ma’aunai (Prometheus)

Don tattara ma’aunai domin sa ido:

-> Cire tsokaci daga *env*:

   ```yaml
   - "ZEBRA_METRICS__ENDPOINT_ADDR=0.0.0.0:9999"
   ```

-> Cire tsokaci daga port ɗin ma’aunai a *expose*:

   ```yaml
   - port: 9999
     as: 9999
     to:
       - global: false
     proto: tcp
   ```

#### Daidaita Albarkatu/Farashi

Idan ba ku samun tayin ko kuna son inganta kuɗi:

**Don masu samar da sabis masu ƙarancin ƙarfi**, ku rage a sashen *profiles.compute.zebra.resources*:

-> CPU: *units: 2* (mafi ƙaranci don samun saurin daidaitawa mai ma’ana)

-> Ƙwaƙwalwa: *size: 12Gi* (mafi ƙaranci don kwanciyar hankali)

-> Ma’ajiya: *size: 120Gi* (mafi ƙaranci don mainnet)

**Don samun ƙarin tayi**, ku ƙara a *profiles.placement.akash.pricing*:

-> Mainnet: Gwada *amount: 1000000* uakt/block

-> Testnet: Gwada *amount: 1000000* uakt/block

### Sabunta Deployment ɗinku

Kuna buƙatar canza daidaitawa bayan ƙaddamarwa?

-> Je zuwa **My Deployments** a Console

-> Nemo deployment ɗinku na Zebra

-> Danna **"Update Deployment"**

-> Gyara SDL

-> Danna **"Update"** (Air: shiga Keplr; Console: tabbatar da biyan kuɗin yanar gizo)

**Lura**: Sabuntawa zai sake kunna container ɗinku. Node ɗin zai ci gaba daga yanayin da ya ajiye (ma’ajiya mai ɗorewa), amma ku yi tsammanin dakatarwa na mintuna 1-2.

### Sa Ido

#### Ta Console

-> **Shafin Logs**: Rajistan ayyukan container kai tsaye

-> **Shafin Shell**: Samun shell a cikin container (yana da amfani wajen gyara matsaloli)

-> **Shafin Events**: Abubuwan da suka faru na Kubernetes (galibi ba su da amfani sai idan wani abu ya lalace)


#### Ta RPC (idan an kunna)

Idan kun kunna RPC, za ku iya aika tambaya ga node ɗinku kamar yadda ake yi wa zebrad full node na yau da kullum (domin kuwa haka yake!)

### Rufe Deployment ɗinku

Idan kun gama ko kuna son daina biya:

-> Je zuwa **My Deployments**

-> Nemo deployment ɗinku na Zebra

-> Danna **"Close Deployment"**

-> Tabbatar (Air: shiga Keplr; Console: tabbatar a shafin Console)

Za a mayar muku da ajiyar AKT 5. Mai samar da sabis ya kamata ya adana **ma’ajiya mai ɗorewa**, amma kada ku dogara da hakan - ku ɗauke ta kamar kowace ma’ajiya ta cloud.

### Gyara Matsaloli

#### Kuskuren "Insufficient funds"

A Air, ku saka AKT/ACT a Keplr. A Console, ku ƙara kuɗi a hanyar biyan kuɗin Console.

#### Babu tayin da ya bayyana

Ko dai:

-> Farashin ku ya yi ƙasa sosai (ƙara *amount* a SDL)

-> Bukatun albarkatunku sun yi yawa ga masu samar da sabis da ake da su (rage CPU/memory/storage)

-> Jira kaɗan (wani lokaci yana ɗaukar daƙiƙa 60-90 kafin tayi su bayyana)


#### Deployment ya makale a "pending"

Mai samar da sabis na iya fuskantar matsala. Ku rufe deployment ɗin sannan ku gwada wani mai samar da sabis.

#### Rajistan ayyukan Zebra ya nuna "No peers connected"

Wannan al’ada ce a ’yan mintunan farko. Zebra zai gano peers ta atomatik. Idan ya ci gaba bayan mintuna 10+, mai yiwuwa kuna da matsalar hanyar sadarwa (ba kasafai ba ne a kan Akash).

#### Kurakuran "Out of memory" a rajistan ayyuka

Kun yi ƙoƙarin rage kuɗi kan RAM fiye da kima. Ku rufe deployment ɗin, sannan ku sake ƙaddamarwa da aƙalla ƙwaƙwalwar 12Gi (ana ba da shawarar 16Gi).

#### Daidaitawar na ɗaukar lokaci mai tsawo

Ku bayyana “tsawon lokaci”:

-> **Sa’o’i**: Al’ada ne

-> **Kwanaki**: Haka ma al’ada ne ga mainnet da ake farawa daga tushe

-> **Makonni**: Akwai matsala, ku duba rajistan ayyuka don kurakurai


### Sarrafa Kuɗi

Ku sa ido kan kashe kuɗinku a Console ko Air:

-> **My Deployments** -> Deployment ɗinku -> Yana nuna kiyasin "Cost per month"

-> Air: ma’aunin AKT/ACT na Keplr yana raguwa a kan lokaci. Console: ma’aunin biyan kuɗin Console ɗinku yana raguwa.


Idan ma’auninku ya yi ƙasa, Akash zai rufe deployment ɗinku ta atomatik. **Ku ƙara kuɗi a wallet ɗinku lokaci-lokaci** ko ku saita sanarwa.

#### Rage Kuɗi

-> **Yi amfani da Testnet** don gwaje-gwajen da ba na samarwa ba (ya fi rahusa da 50%)

-> **Rage CPU/memory** idan ba ku buƙatar daidaitawa cikin sauri

-> **Zaɓi masu samar da sabis masu rahusa** (ba koyaushe ne hikima ba - lokacin aiki yana da muhimmanci)


### Mainnet da Testnet

```markdown
----------------------------------------------------------------------------------
|            | Mainnet (default)               | Testnet                         |
---------------------------------------------------------------------------------|
| Purpose   | Production Zcash blockchain      | Testing and development         |
| Network   | ZEBRA_NETWORK__NETWORK=Mainnet   | ZEBRA_NETWORK__NETWORK=Testnet  |
| P2P Port  | 8233                             | 18233                           |
| RPC Port  | 8232                             | 18232                           |
| Sync time | Days                             | Hours                           |
| Storage   | 350GB+                           | 50GB                            |
| Resources | 4 CPU / 16GB RAM                 | 2 CPU / 8GB RAM                 |
| Cost      | ~$15/month                       | ~$5/month                       |
----------------------------------------------------------------------------------
```

Ku fara da Testnet idan gwada tsarin ƙaddamar da deployment kawai kuke yi. Duba sashen “Sauyawa zuwa Testnet” a sama don daidaitawa.

### Ƙarin Albarkatu

**Akash Console** (biyan kuɗi ta yanar gizo): [https://console.akash.network](https://console.akash.network)

**Akash Air** (AKT/ACT na asali + Keplr): [https://air.akash.network](https://air.akash.network)

**Akash Docs**: [https://akash.network/docs/](https://akash.network/docs/)

**Zebra Docs**: [https://zebra.zfnd.org/](https://zebra.zfnd.org/)

**Zcash Explorers**: [https://zechub.wiki/guides/blockchain-explorers](https://zechub.wiki/guides/blockchain-explorers)

**Akash Discord**: [https://discord.akash.network](https://discord.akash.network) (don matsalolin mai samar da sabis)
