# Tura da zcashd zuwa Akash ta Console

> **An daina amfani da wannan jagorar. Kada ku bi ta wajen tura node da kuke niyyar amfani da shi.**
>
> zcashd ya kai ga tsayawar sa ta atomatik saboda Ƙarshen Tallafi a ranar 18 ga Yuli, 2026. Node na zcashd da aka tura a yau ba zai daidaita zuwa ƙarshen chain ba, don haka tura shi zai ci kuɗi kowane wata ba tare da samar da komai ba.
>
> Ku tura **Zebra** maimakon haka: [Yadda ake gudanar da Zebra a kan Akash Network](/guides/akash-network-zebra), wanda ke ɗauke da irin tsarin aikin Akash Console kuma yana buƙatar kusan kashi ɗaya bisa uku na faifai. Idan kuna ƙaura da saitin da kuke da shi, duba [zcashd zuwa jagorar ƙaura ta Zebra da Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet).
>
> An bar wannan shafi a matsayin tarihin tura zcashd.

Jagora ne na tura full node na zcashd Zcash (aiwatarwar Electric Coin Co) ta amfani da [Akash Console](https://console.akash.network). Ga bidiyon koyarwa a ƙasa. Ana iya samun jagora mai zurfi a ƙasa.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/SVekeNU6_-g"
    title="Zcash Full Node setup on Akash Network"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Abin da Za Ku Tura

Kamar yadda aka fara rubuta ta, wannan jagorar tana tura node na zcashd wanda zai yi waɗannan abubuwa (wannan ba ya aiki yanzu; duba sanarwar da ke sama):

-> Daidaita dukkan blockchain na Zcash (350GB+ na mainnet, kusan 40GB na testnet)

-> Ci kusan $15 a kowane wata, gwargwadon farashin kaddarar dijital ta AKT

-> Ɗauki daga sa'o'i da dama zuwa kwanaki kafin ya gama daidaitawa

-> Yi amfani da vCPU 4, RAM 16GB da ma'ajiyar 350GB (mainnet), ko vCPU 2, RAM 8GB da ma'ajiyar 50GB (testnet)

-> Sauke sigogin sirri a farkon gudanarwa (kusan 2GB, sau ɗaya kawai)

**zcashd da Zebra:**

-> zcashd shi ne asalin aiwatarwar node na Zcash ta Electric Coin Co, kuma an dakatar da shi tun 18 ga Yuli, 2026

-> Zebra na Zcash Foundation ne, kuma shi ne full node da ake amfani da shi a yau

-> Zebra ne kawai ke bin chain na yanzu; node na zcashd ba zai iya kaiwa ƙarshen chain ba

-> An maye gurbin wallet na zcashd da [Zallet](/using-zcash/zallet-quick-reference-guide)

-> Don ayyukan wallet, ku yi amfani da [Zallet](/using-zcash/zallet-quick-reference-guide); don RPC na node, ku yi amfani da [Zebra](/guides/akash-network-zebra). Kada ku tura sabon node na zcashd


### **Muhimmi: Taswirar Tashoshi a kan Akash**

Idan kuka buɗe tasha a kan Akash (misali, tasha 8233 don P2P na zcashd), **BA ya ɗaure da wannan tashar kai tsaye** a adireshin IP na jama'a na mai samarwa. Maimakon haka, mai samarwa zai sanya wata babbar tasha bazuwar (kamar 31234 ko 42567) sannan ya tura zirga-zirgar daga gare ta zuwa tasha 8233 ta cikin container ɗinku.

An tsara shi haka ne. Masu samarwa suna gudanar da turawa da yawa, kuma rikici zai faru idan kowa ya yi ƙoƙarin amfani da tasha 8233 kai tsaye.

**Abin da wannan ke nufi a gare ku:**

-> Ku saita tasha 8233 a cikin SDL (tashar P2P ta asali ta zcashd)

-> Akash zai ba ku URI kamar *provider.com:31234*

-> Sauran nodes na Zcash za su haɗu da ku a *provider.com:31234*

-> A cikin container ɗinku, zcashd zai ci gaba da sauraro a tasha 8233


Ana sarrafa wannan ta atomatik. Ku yi amfani da URI ɗin da Akash ya ba ku kawai.

## Abubuwan Da Ake Buƙata Kafin Farawa

-> An girka kari na burauzar **Keplr Wallet** (Chrome/Brave/Firefox)

-> **Kaddarorin dijital na AKT** – Ku samo AKT 50-100 daga dandali na cinikin kudaden dijital (Coinbase, Kraken, Osmosis)

-> **Minti 5** don bin matakan UI na Console


## Mataki na 1: Haɗa Wallet Ɗinku

-> Je zuwa [https://console.akash.network](https://console.akash.network)

-> Danna **"Connect Wallet"** a saman dama

-> Zaɓi **Keplr** (ko wallet na Cosmos da kuka fi so)

-> Amince da haɗin lokacin da Keplr ya bayyana


Ya kamata ku ga ma'aunin AKT ɗinku a saman dama. Idan sifili ne, ku fara saka kuɗi a wallet ɗinku.

## Mataki na 2: Ƙirƙiri Tura

-> Danna maɓallin **"Deploy"** (babban maɓallin shuɗi da ke tsakiyar shafi)

-> Zaɓi **"Build your template"** (ko ku tsallake kai tsaye zuwa loda SDL)

### Zaɓi na A: Loda Fayil ɗin SDL (An Shawarta)

> **Wannan maɓallin yana tura node da aka dakatar.** Za a cire kuɗi daga ma'aunin AKT ɗinku don node da ba zai iya daidaitawa ba. Ku yi amfani da jagorar [Zebra](/guides/akash-network-zebra) a maimakon haka.

[![Deploy on Akash](/content-images/deploy-with-akash-btn-74abb88d44.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zcashd)

### Zaɓi na B: Yi Amfani da Editan SDL

Idan kuna son liƙa SDL da hannu:

-> Kwafi abin da ke cikin *zcashd-akash.yml*

-> Liƙa shi a cikin editan SDL

-> Gyara yadda ake buƙata (duba sashen saituna a ƙasa)

-> Danna **"Create Deployment"**


## Mataki na 3: Bita da Amincewa da Ajiyar Kuɗi

Console zai nuna muku:

-> **Ajiyar kuɗin tura**: kusan AKT 5 (za a mayar muku idan kuka rufe tura)

-> **Kiyasin kuɗi**: Bisa farashin SDL ɗinku


Danna **"Approve"** sannan ku sa hannu kan mu'amalar kudi a cikin Keplr.

## Mataki na 4: Zaɓi Mai Samarwa

Bayan kusan daƙiƙa 30, za ku ga tayi daga masu samarwa. Kowace tayi tana nuna:

-> **Farashi a kowane tubalin bayanai** (a AKT ko USDC)

-> **Kiyasin kuɗin wata-wata**

-> **Bayanan mai samarwa** (lokacin aiki, yanki da sauransu)


**Kada ku zaɓi mafi arha kawai.** Ku duba:

-> Kashi na lokacin aiki (ku nemi sama da 95%)

-> Yanki (kusanci da ku yana inganta saurin amsa, amma ba shi da muhimmanci sosai ga nodes na blockchain)

-> Matsayin tantancewa (alamar kore tana nufin an fi yarda da shi)


Danna **"Accept Bid"** a kan mai samarwar da kuka zaɓa sannan ku sa hannu a cikin Keplr.

## Mataki na 5: Jira Tura

Console zai:

-> Ƙirƙiri yarjejeniyar haya tare da mai samarwar da kuka zaɓa

-> Aika manifest (yana gaya wa mai samarwa abin da zai gudanar)

-> Fara container ɗinku


Wannan yana ɗaukar minti 1-2. Za ku ga sabbin bayanan matsayi a UI.

## Mataki na 6: Tabbatar da Yana Gudana

Bayan an tura shi, za ku ga:

-> Shafin **Services**: Yana nuna sabis ɗin *zcashd* tare da matsayinsa

-> Shafin **Logs**: Rajistan ayyukan node na zcashd kai tsaye

-> Shafin **Leases**: Cikakkun bayanan tura (DSEQ, mai samarwa, kuɗi)


### Duba Rajistan Ayyuka

Danna **Logs** ya kamata ku ga yadda zcashd ke farawa:

```bash
[zcashd]: ZCASHD_NETWORK=mainnet
[zcashd]: Starting: zcashd -printtoconsole -showmetrics=1
...
```

**A karon farko za a sauke zcash-params (kusan 2GB).** Ana yin wannan sau ɗaya kawai, kuma yana ɗaukar minti 5-10 gwargwadon saurin hanyar sadarwar mai samarwa. Sake farawa na gaba za su tsallake wannan matakin.

Daidaitawar zai ɗauki **daga sa'o'i zuwa kwanaki**, gwargwadon hanyar sadarwar. Ku sa ido kan:

-> Ƙaruwa a tsayin tubalin bayanai

-> Haɗin takwarori (ya kamata a sami takwarori 10-30)

-> Babu kurakurai masu maimaituwa


## Mataki na 7: Samu Adireshin Node Ɗinku

Danna shafin **Leases**, sannan **URIs**.

Za ku ga wani abu kamar haka:

```
zcashd-8233: provider-hostname.com:31234
```

Wannan shi ne **adireshin P2P na jama'a** na node ɗinku. Sauran nodes na Zcash za su haɗu da ku ta wannan adireshin.

**Ku kula da taswirar tashoshi:** Kun saita tasha 8233 a SDL, amma Akash ya sanya mata wata tasha ta jama'a daban (31234 a wannan misalin). Wannan al'ada ce – duba sashen “Taswirar Tashoshi a kan Akash” a saman idan hakan ya ba ku ruɗani. Ana iya samun node ɗinku a kowace tasha da Akash ya nuna a nan, ba lallai sai 8233 ba.

Idan kun kunna RPC (an kashe shi a SDL tun asali), za ku ga adireshin RPC a nan, tare da tashar da aka tsara masa daban.

## Zaɓuɓɓukan Saituna

### Sauya zuwa Testnet

SDL yana amfani da Mainnet tun asali. Don amfani da Testnet:

-> **Sauya hanyar sadarwa a sashen *env*:**

   ```yaml
   # - "ZCASHD_NETWORK=mainnet"
   - "ZCASHD_NETWORK=testnet"
   ```

-> **Sabunta tashar da aka buɗe** a sashen *expose*:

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

-> **Na zaɓi: Rage albarkatu** don Testnet a cikin *profiles.compute.zcashd.resources*:

   ```yaml
   cpu:
     units: 2  # Down from 4
   memory:
     size: 8Gi  # Down from 16Gi
   storage:
     - size: 50Gi  # Down from 150Gi
   ```

-> **Na zaɓi: Rage farashi** a cikin *profiles.placement.akash.pricing*:

   ```yaml
   amount: 5000  # Down from 10000
   ```

> Lura: Rage farashi na iya hana masu samarwa yin tayi. Ku gwada wannan ƙimar, ko ku yi amfani da adireshin mai samarwa don bincika ko zai yi tayi. (Ku duba takardun bayanan API na mai samarwa.)

### Kunna Samun RPC

An kashe RPC tun asali saboda tsaro. Don kunna shi:

**MUHIMMI SOSAI: Ku saita ingantattun bayanan shiga.** RPC na zcashd yana aika sunan mai amfani da kalmar sirri ta HTTP (ba HTTPS ba). Ku buɗe RPC ne kawai idan kun fahimci illolin tsaro.

-> Cire alamar sharhi a sashen *env*:

   ```yaml
   - "ZCASHD_RPCUSER=yourusername"
   - "ZCASHD_RPCPASSWORD=your_very_strong_password_here"  # Use a real password
   - "ZCASHD_RPCBIND=0.0.0.0"
   - "ZCASHD_RPCPORT=8232"  # Mainnet
   # - "ZCASHD_RPCPORT=18232"  # Testnet
   - "ZCASHD_ALLOWIP=0.0.0.0/0"  # Allow from anywhere (use with caution)
   ```

-> Cire alamar sharhi daga tashar RPC a cikin *expose*:

   **Don Mainnet:**

   ```yaml
   - port: 8232
     as: 8232
     to:
       - global: false  # Keep internal for security
     proto: tcp
   ```

   **Don Testnet:**

   ```yaml
   - port: 18232
     as: 18232
     to:
       - global: false
     proto: tcp
   ```

**Gargaɗi**: Idan kuka saita *global: true* ga RPC, za ku fallasa shi ga intanet tare da ingantaccen shiga na asali. Wannan mummunan zaɓi ne. Ku yi amfani da *global: false* sannan ku shiga RPC ta hanyar hanyar sadarwar ciki ta Akash ko ku kafa amintacciyar hanya ta ɓoye.

**Tunatarwa kan taswirar tashoshi**: Ko da kun buɗe RPC ga kowa a duniya, Akash zai sanya masa wata babbar tasha bazuwar (ba 8232/18232 ba). Ku duba URIs na tura don ganin ainihin adireshin jama'a. Idan kun sa *global: false* (abin da aka ba da shawara), ana iya samun adireshin RPC ne kawai a cikin hanyar sadarwar tura ta Akash, ba daga intanet na jama'a ba.

### Kunna Fihirisar Mu'amalar Kudi

Fihirisar mu'amalar kudi tana ba ku damar neman kowace mu'amalar kudi ta ID ɗinta ta RPC. Tana amfani da ƙarin ma'ajiya (ƙaruwa kusan 20%).

Cire alamar sharhi a cikin *env*:

```yaml
- "ZCASHD_TXINDEX=1"
```

**Gargaɗi**: Kunna txindex a kan node da aka riga aka daidaita yana buƙatar sake gina fihirisar dukkan blockchain, kuma hakan yana ɗaukar sa'o'i.

### Kunna Insight Explorer

Insight Explorer yana samar da ƙarin wuraren shiga na REST API don bayanan blockchain (masu amfani ga masu binciken tubalan bayanai).

Cire alamar sharhi a cikin *env*:

```yaml
- "ZCASHD_INSIGHTEXPLORER=1"
```

Wannan yana kunna txindex ta atomatik tare da ƙara wasu hanyoyin RPC.

### Kunna Ma'aunan Prometheus

Don tattara ma'aunan sa ido:

-> Cire alamar sharhi a cikin *env*:

   ```bash
   - "ZCASHD_PROMETHEUSPORT=9969"
   - "ZCASHD_METRICSIP=0.0.0.0/0"
   ```

-> Cire alamar sharhi daga tashar ma'aunai a cikin *expose*:

   ```bash
   - port: 9969
     as: 9969
     to:
       - global: false
     proto: tcp
   ```
   
Za a iya samun ma'aunan a http://yourendpoint:9969/metrics cikin tsarin Prometheus.

### Daidaita Albarkatu/Farashi

Idan ba ku samun tayi ko kuna son rage kuɗi:

**Ga masu samarwa masu ƙarancin ƙarfi**, ku rage a sashen *profiles.compute.zcashd.resources*:

-> CPU: *units: 2* (mafi ƙaranci don samun saurin daidaitawa mai kyau)

-> Ƙwaƙwalwa: *size: 12Gi* (mafi ƙaranci don kwanciyar hankali)

-> Ma'ajiya: *size: 120Gi* (mafi ƙaranci don mainnet)


**Don jawo ƙarin tayi**, ku ƙara a cikin *profiles.placement.akash.pricing*:

-> Mainnet: Ku gwada *amount: 15000* uakt/tubalin bayanai

-> Testnet: Ku gwada *amount: 7500* uakt/tubalin bayanai


An saita ƙimomin SDL da taka-tsantsan a mataki mai tsada. Yawancin masu samarwa za su yi tayi da farashi mai rahusa.

## Sabunta Tura

Kuna buƙatar sauya saituna bayan turawa?

-> Je zuwa **My Deployments** a Console

-> Nemo tura ta zcashd

-> Danna **"Update Deployment"**

-> Gyara SDL

-> Danna **"Update"** sannan ku amince a cikin Keplr


**Lura**: Sabuntawa zai sake farawa da container ɗinku. Node zai ci gaba daga yanayin da aka adana (ma'ajiya mai ɗorewa), amma ku yi tsammanin dakatarwa na minti 1-2.

## Sa Ido

### Ta Console

-> Shafin **Logs**: Rajistan ayyukan container kai tsaye

-> Shafin **Shell**: Samu damar shell a cikin container (mai amfani wajen gano matsaloli)

-> Shafin **Events**: Abubuwan da suka faru na Kubernetes (galibi ba su da amfani sai dai idan wani abu ya lalace)


### Ta RPC (idan an kunna)

Idan kun kunna RPC, za ku iya tambayar node ɗinku kamar yadda ake yi wa full node na zcashd na yau da kullum (domin haka yake!)

### Madadin zcash-cli

Idan kuna da damar shell ta Console, za ku iya amfani da *zcash-cli* kai tsaye:

```bash
# From the Shell tab in Console
zcash-cli getblockchaininfo
zcash-cli getpeerinfo
zcash-cli getinfo
```

## Rufe Tura

Idan kun gama ko kuna son daina biyan kuɗi:

-> Je zuwa **My Deployments**

-> Nemo tura ta zcashd

-> Danna **"Close Deployment"**

-> Tabbatar sannan ku sa hannu a cikin Keplr


Za a mayar muku da ajiyar kuɗin AKT 5. Ya kamata mai samarwa ya adana **ma'ajiya mai ɗorewa**, amma kada ku dogara da hakan – ku ɗauke ta kamar ta kowace sabis ɗin girgije.

## Magance Matsaloli

### Kuskuren "Insufficient funds"

Kuna buƙatar ƙarin AKT. Ku saka kuɗi a wallet ɗinku na Keplr.

### Babu tayi da suka bayyana

Ko dai:

-> Farashin da kuka sa ya yi ƙasa sosai (ku ƙara *amount* a SDL)

-> Buƙatun albarkatunku sun yi yawa ga masu samarwa da ake da su (ku rage CPU/ƙwaƙwalwa/ma'ajiya)

-> Ku jira kaɗan (wani lokaci yana ɗaukar daƙiƙa 60-90 kafin tayi su bayyana)


### Tura ta makale a "pending"

Mai samarwar na iya fuskantar matsala. Ku rufe tura sannan ku gwada wani mai samarwa daban.

### Rajistan ayyukan zcashd sun nuna "No peers connected"

Tun bayan tsayawar Ƙarshen Tallafi a ranar 18 ga Yuli, 2026, wannan shi ne yanayin dindindin da ake tsammani, ba jinkirin farawa ba; jira ko sake tura ba zai gyara shi ba. Ku tura [Zebra](/guides/akash-network-zebra) a maimakon haka.

### Kurakuran "Out of memory" a rajistan ayyuka

Kun yi ƙoƙarin rage kuɗi ta hanyar rage RAM sosai. Ku rufe tura sannan ku sake turawa da ƙwaƙwalwar 12Gi aƙalla (ana ba da shawarar 16Gi).

### Daidaitawa yana ɗaukar lokaci mai tsawo

Ku bayyana “lokaci mai tsawo”:

-> **Sa'o'i**: Al'ada ne

-> **Kwanaki**: Haka ma al'ada ne idan ana fara da mainnet daga tushe

-> **Makonni**: Akwai matsala, ku duba kurakurai a rajistan ayyuka


### "Error fetching zcash-params"

Mai samarwar na iya fuskantar matsalar hanyar sadarwa ko jinkirin saurin haɗi. Yawanci matsalar tana warwarewa da kanta. Idan ta wuce minti 30, ku gwada sake turawa ta wani mai samarwa daban.

### Rashin nasarar tantancewa ta RPC

-> Ku duba cewa an saita `ZCASHD_RPCUSER` da `ZCASHD_RPCPASSWORD` daidai

-> Ku tabbatar kuna amfani da tashar da ta dace (8232 don mainnet, 18232 don testnet)

-> Ku tuna cewa Akash ne ke tsara tashoshi – ku yi amfani da URI daga turarku, ba tasha 8232 kai tsaye ba


## Sarrafa Kuɗi

Ku sa ido kan kuɗin da kuke kashewa a Console:

-> **My Deployments** -> Turarku -> Yana nuna kiyasin "Cost per month"

-> Ma'aunin wallet ɗinku na Keplr zai ragu da lokaci


Idan ma'auninku ya yi ƙasa, Akash zai rufe turarku ta atomatik. **Ku ƙara kuɗi a wallet ɗinku lokaci-lokaci** ko ku saita faɗakarwa.

### Rage Kuɗi

-> **Ku yi amfani da Testnet** don gwaje-gwajen da ba na samarwa ba (ya fi arha da kashi 50%)

-> **Ku rage CPU/ƙwaƙwalwa** idan ba kwa buƙatar daidaitawa cikin sauri

-> **Ku zaɓi masu samarwa masu rahusa** (ba koyaushe yake da kyau ba – lokacin aiki yana da muhimmanci)

-> **Ku yi amfani da USDC maimakon AKT** idan farashin AKT yana canzawa sosai (yana buƙatar sauya farashin SDL)

-> **Ku kashe txindex** idan ba kwa buƙatarsa (yana rage ma'ajiya da kusan 20%)


### Ƙarin Albarkatu

**Akash Console**: [https://console.akash.network](https://console.akash.network)

**Takardun Akash**: [https://akash.network/docs/](https://akash.network/docs/)

**Masu binciken Zcash**: [https://zechub.wiki/guides/blockchain-explorers](https://zechub.wiki/guides/blockchain-explorers)

**Akash Discord**: [https://discord.akash.network](https://discord.akash.network) (don matsalolin mai samarwa)

## Bayanan Ƙarshe

- **Ma'ajiya mai ɗorewa tana da muhimmanci.** Kada ku tsallake *persistent: true* ko ku yi amfani da ajin *beta2*. Ku yi amfani da *beta3*.
- **Daidaitawa na farko yana jinkiri.** Ku yi haƙuri. Wannan al'ada ce ga nodes na blockchain.
- **Ku tabbatar wallet ɗinku yana da kuɗi.** Ana rufe turawa ta atomatik idan AKT ɗinku ya ƙare.
- **Ba a yin madadin bayanai ta atomatik.** Idan bayanan suna da muhimmanci a gare ku, ku ɗauka cewa za su iya ɓacewa, sannan ku shirya yadda ya dace.
- **Tsaron RPC yana da matuƙar muhimmanci.** Kada ku fallasa RPC ga intanet ba tare da matakan tsaro da suka dace ba.
- **Ana adana zcash-params.** A karon farko ana sauke kusan 2GB na sigogin sirri. Wannan al'ada ce kuma sau ɗaya kawai ake yi.
