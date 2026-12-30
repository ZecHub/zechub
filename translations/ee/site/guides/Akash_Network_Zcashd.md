# Ɖo zcashd ɖe Akash dzi to Console me

> **Womeyɔ eƒe dɔwɔwɔ o. Mègblɔm ɖe mɔfia sia ŋu be nàɖo ɣaɣla dzesi ŋɔŋlɔ si nèle be nàzã o.**
>
> zcashd va se eƒe kpeɖeŋu ƒe nuwuwu le July 18, 2026. zcashd ɣaɣla dzesi ŋɔŋlɔ si woɖo egbe la manɔ ɖoɖonu ƒe nuwuwu dzi o, eye ɖoɖoa ana wòaxe ga ɣleti sia ɣleti, gake wòawɔ naneke o.
>
> Ɖo **Zebra** ɖe teƒe ene: [Aleke nàwɔ Zebra le Akash Network dzi](/guides/akash-network-zebra), si tsɔ Akash Console ƒe dɔwɔwɔ mɔ ma ke va eye wòhiã disk ƒe akpa etɔ̃lia. Ne nèle ɖoɖo si nɔ anyi xoxo tim, kpɔ [zcashd yi Zebra kple Zallet ƒe trɔtrɔ mɔfia](/guides/migration-guide-zcashd-to-zebrad-zallet).
>
> Wole agbalẽ sia ɖom abe zcashd ƒe ɖoɖo ƒe ŋutinya me nuŋɔŋlɔ ene.

Mɔfia si na wòaɖo zcashd Zcash ɣaɣla dzesi ŋɔŋlɔ blibo (Electric Coin Co ƒe dɔwɔwɔ) to [Akash Console](https://console.akash.network) me. Video ƒe mɔfia aɖe le afisia le ete. Mɔfia si le tsitsitre wu le afisia le ete.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/SVekeNU6_-g"
    title="Zcash Full Node ƒe ɖoɖo le Akash Network dzi"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Nu Si Nèle Ɖom

Le ale si woŋlɔe gbã la, mɔfia sia ɖo zcashd ɣaɣla dzesi ŋɔŋlɔ si ana (esiae megawɔ dɔ o, kpɔ numaɖiɖi si le dzogbe):

-> Wòasɔ Zcash gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu [blockchain] blibo (350GB+ na mainnet, ~ 40GB na testnet)

-> Wòaxe ga abe $15 le ɣleti sia ɣleti me, le AKT token ƒe asi me

-> Wòatsɔ gaƒoƒo geɖe va se ŋkeke geɖe be wòaɖo blibo

-> Wòazã 4 vCPU, 16GB RAM, 350GB nudzraɖoƒe (mainnet) alo 2 vCPU, 8GB RAM, 50GB (testnet)

-> Wòatsɔ ɣaɣlaŋlɔŋlɔ ƒe parameterwo awɔ download le duame gbã ( ~ 2GB, zi ɖeka ko)

**zcashd kple Zebra:**

-> zcashd nye Zcash ƒe ɣaɣla dzesi ŋɔŋlɔ ƒe dɔwɔwɔ gãtɔ si Electric Coin Co wɔ, eye wotɔ dɔwɔwɔ le July 18, 2026 tso eme

-> Zebra, si tso Zcash Foundation gbɔ la, nye ɣaɣla dzesi ŋɔŋlɔ blibo si le zãm egbe

-> Zebra koe tsɔa ɖoɖonu si le egbea yia; zcashd ɣaɣla dzesi ŋɔŋlɔ mate ŋu ava se nuwuwu o

-> zcashd ƒe gakotoku woɖe le [Zallet](/using-zcash/zallet-quick-reference-guide) teƒe

-> Na gakotoku ƒe dɔwɔwɔ, zã [Zallet](/using-zcash/zallet-quick-reference-guide), eye na ɣaɣla dzesi ŋɔŋlɔ ƒe RPC, zã [Zebra](/guides/akash-network-zebra). Mègadɔ zcashd ɣaɣla dzesi ŋɔŋlɔ yeye o


### **Vevi: Port ƒe Nɔnɔme le Akash Dzi**

Ne nàɖe port aɖe fia le Akash dzi (le kpɔɖeŋu me, port 8233 na zcashd P2P), **womana wòakpɔ ɖe port ma tututu le provider ƒe public IP dzi o**. Le teƒe ma, provider la ana port didi aɖe si wotia fiam (abe 31234 alo 42567 ene) eye wòatsɔ reverse-proxy akplɔe ɖe wò container ƒe port 8233 dzi.

Esia nye nu si woɖo ɖe eŋu - providers wɔa ɖoɖo geɖe, eye woakpe tɔtrɔ me ne ame sia ame wɔ port 8233 ƒe zazã ɖe asi tututu.

**Nu si esia fia na wòe nye:**

-> Nàɖo port 8233 le SDL me (zcashd ƒe P2P port si woɖo ɖe eŋu)

-> Akash ana URI si le abe *provider.com:31234* ene

-> Zcash ɣaɣla dzesi ŋɔŋlɔ bubuwo akpɔ kadu ɖe wò gbɔ le *provider.com:31234*

-> Le wò container me la, zcashd gale to 8233 nu


Wɔa esia le eɖokui si. Zã URI si Akash na wò ko.

## Nu Si Wòahiã

-> **Keplr Wallet** browser ƒe extension si woɖo (Chrome/Brave/Firefox)

-> **AKT tokenwo** - Xɔ AKT 50-100 tso gatrɔƒe aɖe (Coinbase, Kraken, Osmosis)

-> **Minuti 5** be nàtsi to Console UI me


## Afɔ 1: Ɖe Wò Gakotoku Kplii

-> Yi [https://console.akash.network](https://console.akash.network)

-> Zi **"Connect Wallet"** le dziƒo ƒe ɖeasi

-> Tia **Keplr** (alo wò Cosmos gakotoku si wòlɔ̃)

-> Ɖe mɔ na kadodo la ne Keplr dze kpuie


Wò AKT ƒe balance anɔ dzedze le dziƒo ƒe ɖeasi. Ne eƒe asixɔxɔ nye zero la, yi nàtsɔ ga ade le wò gakotoku me gbã.

## Afɔ 2: Wɔ Ɖoɖo

-> Zi **"Deploy"** ƒe button (button gã azulé, le axa me)

-> Tia **"Build your template"** (alo dze SDL ƒe upload me tɔxɛ)

### Tɔtrɔ A: Ɖo SDL Fael (Wodo ƒo)

> **Button sia ɖoa ɣaɣla dzesi ŋɔŋlɔ si wotɔ dɔwɔwɔ le ete.** Wòaxɔ ga tso wò AKT ƒe balance me na ɣaɣla dzesi ŋɔŋlɔ si mate ŋu awɔ sync o. Zã [Zebra mɔfia](/guides/akash-network-zebra) ɖe teƒe ene.

[![Deploy on Akash](/content-images/deploy-with-akash-btn-74abb88d44.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zcashd)

### Tɔtrɔ B: Zã SDL ƒe Nuŋlɔƒe

Ne nèlɔ̃ be yeatu SDL la ɖe asi la:

-> Kɔpi *zcashd-akash.yml* ƒe emenyawo

-> Ɖe eƒe emenyawo ɖe SDL ƒe nuŋlɔƒe me

-> Trɔe le esi wòhiã (kpɔ configuration ƒe akpa si le ete)

-> Zi **"Create Deployment"**


## Afɔ 3: Le Kpɔkplɔ Me Eye Nàɖe Mɔ Na Deposit

Console la afia na wò:

-> **Ɖoɖo ƒe deposit**: ~ 5 AKT (nàxɔe gbɔ ne nàtu ɖoɖoa)

-> **Ga si woɖoe be wòaxe**: Ede asi le wò SDL ƒe asiwo ŋu


Zi **"Approve"** eye nàŋlɔ asi ɖe gaɖoɖoa ŋu le Keplr me.

## Afɔ 4: Tia Provider Aɖe

Le sekondi 30 ƒe megbe la, nàkpɔ bidwo tso providers gbɔ. Bid sia bid fia:

-> **Ga na gaɖoɖowo ƒuƒoƒe [block] ɖeka** (le AKT alo USDC me)

-> **Ɣleti sia ɣleti ƒe ga si woɖoe be wòaxe**

-> **Provider ƒe nyawo** (dɔwɔwɔ ƒe gaƒoƒo, nutome, kple bubuwo)


**Mèti si xor wu ko o.** Kpɔ:

-> Uptime % (di be wòanɔ > 95%)

-> Nutome (si te ɖe wò ŋu wu la ana latency nyo, ke egbe be blockchain ƒe ɣaɣla dzesi ŋɔŋlɔwo la, menye nu vevi aɖeke o)

-> Audited ƒe nɔnɔme (dzesi xexlẽ si le dzata me = woate ŋu axɔ dzi ƒo wu)


Zi **"Accept Bid"** le provider si wòtia ŋu eye nàŋlɔ asi le Keplr me.

## Afɔ 5: Lala Na Ɖoɖoa

Console la awɔ:

-> Wòawɔ lease kple provider si wòtia

-> Wòaɖo manifest la ɖa (esia fia provider la nu si wòle be wòawɔ)

-> Wòadze wò container gɔme


Esia xɔa minuti 1-2. Nàkpɔ nɔnɔme ƒe yeyewɔwɔwo le UI me.

## Afɔ 6: Kpɔe Be Ele Dɔ Wɔm

Ne woɖoe vɔ la, nàkpɔ:

-> **Services** tab: Efia wò *zcashd* service kple eƒe nɔnɔme

-> **Logs** tab: Logwo le mɔm tso wò zcashd ɣaɣla dzesi ŋɔŋlɔ gbɔ

-> **Leases** tab: Nyawo tso wò ɖoɖo ŋu (DSEQ, provider, ga)


### Kpɔ Logwo

Zi **Logs** eye ele be nàkpɔ zcashd le dɔ gɔmem:

```bash
[zcashd]: ZCASHD_NETWORK=mainnet
[zcashd]: Starting: zcashd -printtoconsole -showmetrics=1
...
```

**Duame gbã la awɔ zcash-params ƒe download (~2GB).** Esia nye dɔ si wòawɔ zi ɖeka ko eye wòaxɔ minuti 5-10 le provider ƒe bandwidth ŋu. Gɔmedzedze siwo ava emegbe la matrɔ awɔ esia o.

Sync la axɔ **gaƒoƒo geɖe va se ŋkeke geɖe** le network la ŋu. Kpɔ be:

-> Gaɖoɖowo ƒuƒoƒe ƒe teƒe dzia dzi

-> Kadodo kple peerwo (ele be wòanɔ peer 10-30)

-> Vodadawo megatrɔ dzudzɔ o


## Afɔ 7: Xɔ Wò Ƒe Ɣaɣla Dzesi Ŋɔŋlɔ Ƒe Gaɖoƒe Ƒe Dzesi

Zi **Leases** tab, eye yi **URIs**.

Nàkpɔ nu si le abe esia ene:

```
zcashd-8233: provider-hostname.com:31234
```

Esia nye wò ɣaɣla dzesi ŋɔŋlɔ ƒe **P2P ƒe nuwuwu si duto ate ŋu akpɔ**. Zcash ɣaɣla dzesi ŋɔŋlɔ bubuwo akpɔ kadu ɖe wò gbɔ le gaɖoƒe ƒe dzesi sia.

**Ŋku ɖe port ƒe nɔnɔme ŋu:** Wòɖo port 8233 le SDL me, gake Akash na port bubu si duto ate ŋu akpɔe (31234 le kpɔɖeŋu sia me). Esia menye vodada o - ne esia mekɔ na wò o la, kpɔ "Port ƒe Nɔnɔme le Akash Dzi" ƒe akpa si le dzogbe. Wò ɣaɣla dzesi ŋɔŋlɔ le port sia nu si Akash fia afisia, menye 8233 nyateƒe o.

Ne nàɖe mɔ na RPC (woɖe eƒe comment le SDL me le gbɔgbɔme), nàkpɔ RPC ƒe nuwuwu hã afisia kple port si woɖo na eɖokui.

## Ɖoɖo Ƒe Tɔtrɔwo

### Trɔ Yi Testnet Dzi

SDL la ƒe nyagblɔɖi nye Mainnet. Be nàzã Testnet ɖe teƒe ene:

-> **Trɔ network le *env* ƒe akpa me:**

   ```yaml
   # - "ZCASHD_NETWORK=mainnet"
   - "ZCASHD_NETWORK=testnet"
   ```

-> **Trɔ port si woɖe fia** le *expose* ƒe akpa me:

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

-> **Ne wòlɔ̃ la: Ɖe resources ɖe anyi** na Testnet le *profiles.compute.zcashd.resources* me:

   ```yaml
   cpu:
     units: 2  # Down from 4
   memory:
     size: 8Gi  # Down from 16Gi
   storage:
     - size: 50Gi  # Down from 150Gi
   ```

-> **Ne wòlɔ̃ la: Ɖe asi ɖe anyi** le *profiles.placement.akash.pricing* me:

   ```yaml
   amount: 5000  # Down from 10000
   ```

> Ne nàɖe asiwo ɖe anyi la, wòate ŋu aɖe providers aɖewo le bid wɔwɔ me. Kpɔ asi sia, alo zã provider ƒe endpoint be nàkpɔ be woawɔ bid hã. (Kpɔ provider API ƒe agbalẽwo)

### Ɖe Mɔ Na RPC Ƒe Kpɔkpɔ

RPC womeɖe mɔ na e le gbɔgbɔme o, le dedienɔnɔ ta. Be nàɖe mɔ na e:

**Vevi ŋutɔ: Ɖo nyagblɔɖi sesĩewo.** zcashd RPC tsɔa username/password yia to HTTP me (menye HTTPS o). Mèɖe RPC fia o ne mèse dedienɔnɔ ƒe nɔnɔmeawo gɔme o.

-> Ɖe comment le *env* ƒe akpa me:

   ```yaml
   - "ZCASHD_RPCUSER=yourusername"
   - "ZCASHD_RPCPASSWORD=your_very_strong_password_here"  # Use a real password
   - "ZCASHD_RPCBIND=0.0.0.0"
   - "ZCASHD_RPCPORT=8232"  # Mainnet
   # - "ZCASHD_RPCPORT=18232"  # Testnet
   - "ZCASHD_ALLOWIP=0.0.0.0/0"  # Allow from anywhere (use with caution)
   ```

-> Ɖe comment le RPC ƒe port le *expose* me:

   **Na Mainnet:**

   ```yaml
   - port: 8232
     as: 8232
     to:
       - global: false  # Keep internal for security
     proto: tcp
   ```

   **Na Testnet:**

   ```yaml
   - port: 18232
     as: 18232
     to:
       - global: false
     proto: tcp
   ```

**Nuxlɔ̃ɖi**: Ne nàɖo *global: true* na RPC la, nèle eɖem fia na internet kple basic auth. Esia menyo o. Zã *global: false* eye nàkpɔ RPC to Akash ƒe network si le eme me alo nàɖo tunnel dedie aɖe.

**Port ƒe nɔnɔme ƒe nudzidzɔ**: Ne hã nàɖe RPC fia na duto, Akash aɖo port didi si wòtia fiam na e (menye 8232/18232 o). Kpɔ URIs si le wò ɖoɖo me be nàkpɔ public endpoint nyateƒe. Na *global: false* (si woɖo ƒo), RPC ƒe endpoint ate ŋu akpɔ le Akash ƒe ɖoɖo ƒe network me ko, menye tso public internet dzi o.

### Ɖe Mɔ Na Transaction Index

Transaction index na wòate ŋu abiabia gaɖoɖo sia gaɖoɖo to eƒe ID nu to RPC me. Ezãa nudzraɖoƒe geɖe wu (~ 20% ƒe dziedzi).

Ɖe comment le *env* me:

```yaml
- "ZCASHD_TXINDEX=1"
```

**Nuxlɔ̃ɖi**: Ne nàɖe mɔ na txindex le ɣaɣla dzesi ŋɔŋlɔ si woɖo sync vɔ xoxo dzi la, ele be nàwɔ index na gaɖoɖowo ƒuƒoƒo ƒe ɖoɖonu blibo, si axɔ gaƒoƒo geɖe.

### Ɖe Mɔ Na Insight Explorer

Insight Explorer naa REST API ƒe endpoint bubuwo na blockchain ƒe nyawo (ewɔa dɔ nyuie na block explorerwo).

Ɖe comment le *env* me:

```yaml
- "ZCASHD_INSIGHTEXPLORER=1"
```

Esia ɖea mɔ na txindex le eɖokui si me eye wòtsɔa RPC ƒe mɔnu bubuwo kpe ɖe eŋu.

### Ɖe Mɔ Na Prometheus Ƒe Metrics

Be nàxɔ metrics na monitoring:

-> Ɖe comment le *env* me:

   ```bash
   - "ZCASHD_PROMETHEUSPORT=9969"
   - "ZCASHD_METRICSIP=0.0.0.0/0"
   ```

-> Ɖe comment le metrics ƒe port le *expose* me:

   ```bash
   - port: 9969
     as: 9969
     to:
       - global: false
     proto: tcp
   ```
   
Metricswo anɔ http://yourendpoint:9969/metrics le Prometheus ƒe format me.

### Trɔ Resources/Asiwo

Ne mèkpɔ bid o alo nèlɔ̃ be nàwɔ ga zazã nyuie:

**Na providers siwo ƒe ŋusẽ mekɔ o**, ɖe nu siawo ɖe anyi le *profiles.compute.zcashd.resources* ƒe akpa me:

-> CPU: *units: 2* (nu si le teƒe kekeake na sync ƒe speed nyui)

-> Memory: *size: 12Gi* (nu si le teƒe kekeake na nɔnɔme ƒe sesẽ)

-> Storage: *size: 120Gi* (nu si le teƒe kekeake na mainnet)


**Be nàhe bid geɖe**, dzi asi le *profiles.placement.akash.pricing* me:

-> Mainnet: Ɖe egbe *amount: 15000* uakt/block

-> Testnet: Ɖe egbe *amount: 7500* uakt/block


SDL ƒe asisiwa woɖo ɖe dzedze kɔkɔe. Provider geɖewo awɔ bid si le esia te.

## Trɔ Wò Ɖoɖo

Èhia be nàtrɔ configuration le ɖoɖo vɔ megbe?

-> Yi **My Deployments** le Console me

-> Di wò zcashd ƒe ɖoɖo

-> Zi **"Update Deployment"**

-> Trɔ SDL la

-> Zi **"Update"** eye nàɖe mɔ le Keplr me


**Nudzidzɔ**: Trɔtrɔa agbugbɔ wò container. Ɣaɣla dzesi ŋɔŋlɔ la agayi edzi tso eƒe nɔnɔme si woɖo ɖe anyi (nudzraɖoƒe si gale), gake kpɔ be dɔwɔwɔ mate mɔ na minuti 1-2.

## Kpɔkplɔ

### To Console Me

-> **Logs tab**: Container ƒe logwo le mɔm

-> **Shell tab**: Xɔ shell le container la me (ewɔa dɔ nyuie na vodada ƒe didi)

-> **Events tab**: Kubernetes ƒe eventwo (woƒe akpa gã menye nu vevi o, negbe nu aɖe gblẽ o)


### To RPC Me (Ne Woɖe Mɔ Na E)

Ne nàɖe mɔ na RPC la, àte ŋu abiabia wò ɣaɣla dzesi ŋɔŋlɔ abe zcashd ɣaɣla dzesi ŋɔŋlɔ blibo ene (eliae!)

### zcash-cli Ƒe Mɔ Bubu

Ne wòkpɔ shell to Console me la, àte ŋu azã *zcash-cli* tɔxɛ:

```bash
# From the Shell tab in Console
zcash-cli getblockchaininfo
zcash-cli getpeerinfo
zcash-cli getinfo
```

## Tu Wò Ɖoɖo

Ne èwu nu wɔwɔ alo nèlɔ̃ be yeageƒe ga ƒe xexlẽ:

-> Yi **My Deployments**

-> Di wò zcashd ƒe ɖoɖo

-> Zi **"Close Deployment"**

-> Ɖe asi eye nàŋlɔ asi le Keplr me


Woatsɔ wò AKT 5 ƒe deposit afia gbɔ na wò. **Nudzraɖoƒe si gale** ele be provider la nakpɔa ɖe eŋu, gake mètsɔ wò dzi ɖo edzi o - kpɔe abe cloud provider bubu sia bubu ene.

## Kpekpeɖeŋu Na Vodadawo

### "Insufficient funds" ƒe vodada

Èhia AKT geɖe. Ɖe ga le wò Keplr gakotoku me.

### Bid aɖeke menɔ dzem o

Alo:

-> Wò asiwo mekɔ o (dzi *amount* le SDL me)

-> Wò resource ƒe hiahiãwo dzi akpa na providers siwo li (ɖe CPU/memory/storage ɖe anyi)

-> Lala ɣeyiɣi didi (ɣeaɣi aɖe wòxɔa sekondi 60-90 be bidwo nava dzem)


### Ɖoɖo la tsi le "pending" me

Provider la ate ŋu anɔ kuxi aɖe me. Tu ɖoɖoa eye nàte provider bubu.

### zcashd ƒe logwo fia "No peers connected"

Tso kpeɖeŋu ƒe nuwuwu si va le July 18, 2026 megbe la, esia nye nɔnɔme mavɔ le esi woele be wòanɔ me, menye dɔgɔmedze ƒe megbe megbe o, eye lalala alo ɖoɖo gbagbe aɖeke mate ŋu awɔe nyuie o. Ɖo [Zebra](/guides/akash-network-zebra) ɖe teƒe ene.

### "Out of memory" ƒe vodadawo le logwo me

Èɖe RAM ƒe asi ɖe anyi akpa. Tu ɖoɖoa eye nàɖoe gbagbe kple memory 12Gi tɔxɛ (woɖo 16Gi ƒo).

### Sync la xɔa ɣeyiɣi didi ŋutɔ

Ɖe "ɣeyiɣi didi ŋutɔ" gɔme:

-> **Gaƒoƒo geɖe**: Esia menye kuxi o

-> **Ŋkeke geɖe**: Esia hã menye kuxi o na mainnet tso gɔmedzedze

-> **Kwasiɖa geɖe**: Nu aɖe gblẽ, kpɔ logwo na vodadawo


### "Error fetching zcash-params"

Provider la ate ŋu anɔ network ƒe kuxi me alo eƒe bandwidth le blewu. Esia wɔa ɖokui nyuie zi geɖe. Ne eƒe yayra yi edzi wu minuti 30 la, wɔ ɖoɖo gbagbe le provider bubu gbɔ.

### RPC ƒe authentication ƒe kuxiwo

-> Kpɔ be `ZCASHD_RPCUSER` kple `ZCASHD_RPCPASSWORD` woɖoe nyuie

-> Kpɔ be nèle port si sɔm (8232 na mainnet, 18232 na testnet)

-> Ŋku meɖe be Akash ɖoa portwo le teƒe bubu - zã URI si tso wò ɖoɖo me, menye 8232 tututu o


## Ga Ƒe Kpɔkpɔ

Kpɔ wò ga zazã le Console me:

-> **My Deployments** -> Wò ɖoɖo -> Efia "Cost per month" ƒe estimate

-> Wò Keplr gakotoku ƒe balance aɖe anyi le ɣeyiɣi me


Ne wò balance gbɔna ɖe anyi la, Akash atutu wò ɖoɖo le eɖokui si. **Ɖe ga le wò gakotoku me ɣeaɣi ɣeaɣi** alo ɖo alertwo.

### Ga Ƒe Ɖeanyi

-> **Zã Testnet** na dodokpɔ si menye production o (wò ga xexlẽ le ete 50%)

-> **Ɖe CPU/memory ɖe anyi** ne mèhia sync ƒe speed kpata o

-> **Tia providers siwo ƒe asi le ete** (menye nyateƒe be esia nye nu nyui ɣesiaɣi o - uptime le vevi)

-> **Zã USDC ɖe AKT teƒe** ne AKT ƒe asi le trɔtrɔ gege (ehia SDL ƒe pricing trɔtrɔ)

-> **Mèɖe mɔ na txindex o** ne mèhiae o (exɔa nudzraɖoƒe ~ 20%)


### Nu Bubu Siwo Ate Ŋu Akpe Ɖe Wò Ŋu

**Akash Console**: [https://console.akash.network](https://console.akash.network)

**Akash Docs**: [https://akash.network/docs/](https://akash.network/docs/)

**Zcash Explorers**: [https://zechub.wiki/guides/blockchain-explorers](https://zechub.wiki/guides/blockchain-explorers)

**Akash Discord**: [https://discord.akash.network](https://discord.akash.network) (na provider ƒe kuxiwo)

## Nu Mamlɛtɔwo

- **Nudzraɖoƒe si gale le vevi.** Mègbe *persistent: true* o alo mèzã *beta2* class o. Zã *beta3*.
- **Sync gɔmedzedze le blewu.** Ɖo wò dzi ɖi. Esia menye kuxi o na blockchain ƒe ɣaɣla dzesi ŋɔŋlɔwo.
- **Na wò gakotoku nanɔ ga me.** Ɖoɖowo tutu le eɖokui si ne AKT yi vɔ na wò.
- **Backupwo menye automatic o.** Ne nyawo la le vevi na wò la, bu be woate ŋu abu wo ƒe vɔe eye nàɖo ɖe eŋu.
- **RPC ƒe dedienɔnɔ le vevi ŋutɔ.** Mèɖe RPC fia na internet o ne dedienɔnɔ ƒe mɔnu nyuiwo mele o.
- **zcash-params woɖoa cache me.** Duame gbã la wɔa ɣaɣlaŋlɔŋlɔ ƒe parameter ~2GB ƒe download. Esia menye kuxi o eye wòwɔa zi ɖeka ko.
