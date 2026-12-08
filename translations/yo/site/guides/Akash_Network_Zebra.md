# Bii o ṣe le ṣiṣẹ Zebra lori Akash Network

Itọsọna igbesẹ-nipasẹ-igbesẹ fún fífi Zebra Zcash Nódù Kíkún sí orí Akash.

### Ohun Tó O Ń Fi Sílò

Ojú-ìpín Zebra tó kún tí yóò:

-> Ṣiṣẹpọ gbogbo blockchain Zcash (100GB+ fun mainnet, ~40GB fún testnet)

-> Iye owo to $15/osù ti o da lori iye owó AKT token

-> Gba ọ̀pọ̀lọpọ̀ wákàtí sí ọjọ́ láti ṣe àpapọ̀ ìsopọ̀ pátápátá

-> Lo 4 vCPUs, 16GB RAM, 350GB ibi ipamọ (mainnet) tabi 2 vCPU, 8GB RAM , 50GB (testnet)


Àdàkọ awesome-akash náà tiì **Zebra 7.0.0** (kò sì tiì `:latest` rí). Ó ń mú Prometheus ṣiṣẹ́ (`9999`) àti health (`8080`) ní inú rẹ̀, JSON-RPC ní inú rẹ̀ fún **lightwalletd** tó wà níbi kan náà lórí gRPC 9067, àti àwọn àmì ẹ̀yà ara `ENABLE_METRICS` / `ENABLE_HEALTH` / `ENABLE_RPC` / `ENABLE_LIGHTWALLETD`.

Fún nódù Mainnet tí a gé àwọn data àtijọ́ kúrò tí ó sì yára jù, wo [Bí o ṣe lè ṣiṣẹ́ Zakura lórí Akash](/guides/akash-network-zakura). Fún Pẹpẹ Àfihàn Regtest tí a lè sọ nù, wo [Nítorí náà Spoke Zakura lórí Akash](/guides/thus-spoke-zakura-akash).

### Bí Akash ṣe ń tẹ̀ àwọn èbúté jáde

Àwọn nọ́ńbà inú SDL (`port` / `as`) jẹ́ **àwọn pọ́ọ̀tì àpótí**. Zebra ṣì ń tẹ́tí sí **8233**, lightwalletd ń tẹ́tí sí 9067, ìlera sì ń tẹ́tí sí 8080. Àwọn nọ́ńbà wọ̀nyí jẹ́ ti ìlànà náà àti ti àwọn iṣẹ́ mìíràn nínú ìgbékalẹ̀ kan náà (`zebra:8232`).

Àwọn wọ̀nyí **kì í ṣe** àwọn ibudo tó wà lórí IP gbogbogbò ti olùpèsè náà.

**Àiyipada (àdàkọ yìí):** Kò sí IP àdáni. Fún àfihàn TCP `global: true` kọ̀ọ̀kan, olùpèsè máa ń darí **pọ́ọ̀tù gíga aléèdì** lórí hóstì tí a jọ ń lò sí pọ́ọ̀tù kọ́nténà rẹ. Lẹ́yìn tí àkókò àṣẹ lílo bá dópin, **Console/Air Leases → URIs** máa ń ṣe àkójọ àwọn ojú-ọ̀nà gidi, fún àpẹẹrẹ:

```
zebra-8233: provider.example:31482
lightwalletd-9067: provider.example:32011
```

Àwọn ẹlẹgbẹ́ àti Àpò Owó máa ń lo àwọn iye host:port **wọ̀nyẹn**. Da URI fún ìṣípayá tó o fẹ́ lò kọ́ (P2P sí lightwalletd). Tí o bá ṣètò `ZEBRA_NETWORK__EXTERNAL_ADDR`, ṣètò rẹ̀ sí URI P2P tí a yà sọ́tọ̀ (`provider.example:31482`), kì í ṣe `…:8233`.

**HTTP** (`as: 80` pẹ̀lú `http_options`, tí a ń lò lórí Pẹpẹ Àfihàn Thus Spoke): ọ̀pọ̀ àwọn olùpèsè máa ń tẹ orúkọ agbalejo ìwọlé (ingress hostname) jáde (ní ọ̀pọ̀ ìgbà lórí 80/443) dípò ibùdó TCP àrìndìn. Ṣí URI iṣẹ́ náà nínú ẹ̀rọ aṣàwárí.

**Ti inú [Internal]** (`global: false` or `to: service: lightwalletd`): DNS ìṣupọ̀ nìkan (`zebra:8232`). Kò sí URI fún gbogbo ènìyàn.

**Àwọn Àdírẹ́sì IP Ìyàsọ́tọ̀** (`endpoints` / `kind: ip` nínú SDL) jẹ́ **àfikún tó ní owó pàtàkì**. Wọ́n lè so IP gbogbogbò mọ́ ipò kan, nígbà míì sì tún so èbúté `as` lórí IP yẹn. Àwọn àwòṣe wọ̀nyí kò béèrè fún èyí. O lè fi kún un fúnra rẹ lẹ́yìn náà bí o bá fẹ́ `host:8233` tó dúró ṣinṣin; retí ìnáwó àfikún àti àwọn olùpèsè tó kéré sí i láti dije fún iṣẹ́ náà.

### Ojú-òpó wo ni kí o lò (Ìsanwó)

SDL náà jẹ́ bákan náà. Àwọn UI wẹ́ẹ̀bù Akash méjèèjì yàtọ̀ nípa **bí o ṣe ń ṣe Ìsanwó**.

| Ojúlé | Ìsanwó | Àpò Owó |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Ìsanwó ìbílẹ̀ lórí ayélujára (káàdì / àwọn ọ̀nà owó fiat tí Console ń fúnni) | Àkọọ́lẹ̀ Console |
| [air.akash.network](https://air.akash.network) | Ìsanwó Akash chain ìbílẹ̀ (AKT / ACT) | **Keplr** |

Lo **Air** nígbà tí o bá fẹ́ sanwó pẹ̀lú Keplr lórí on-chain. Lo **Console** nígbà tí o bá fẹ́ ìlànà ìsanwó wẹ́ẹ̀bù ìbílẹ̀. Má ṣe retí ìparí ìsanwó abinibi Keplr lórí Console.

### Àwọn ohun tó yẹ kó wà nípò àkọ́kọ́

**Tí o bá sanwó lórí Console (ìsanwó lórí ayélujára)**

1. Àkọọ́lẹ̀ Console kan ní [console.akash.network](https://console.akash.network)
2. Ọ̀nà Ìsanwó kan tí ojú-ìfihàn Console gbà
3. Ìṣẹ́jú díẹ̀ nínú ojú-ìfihàn naa

**Bí o bá sanwó lórí Air (Akash / Keplr abinibi)**

1. **Keplr** Àfikún aṣàwákiri (Chrome/Brave/Firefox)
2. **AKT / ACT** nínú Keplr fún ìfowópamọ́ àti yíyá (láti ọ̀dọ̀ Ilé paṣípààrọ̀ tàbí IBC)
3. Ṣí [air.akash.network](https://air.akash.network)

#### Igbésẹ 1: Sopọ

**Konsọ́lì (ìsanwó lórí wẹ́ẹ̀bù (web payments))**

-> Go to [https://console.akash.network](https://console.akash.network)

-> Wọlé / parí ìgbésẹ̀ àkọọ́lẹ̀ Console

Lo checkout tí UI fi hàn (kì í ṣe Keplr on-chain)

**Afẹ́fẹ́ (Ìsanwó Akash ìbílẹ̀)**

Lọ sí [https://air.akash.network](https://air.akash.network)

-> Tẹ **"So Àpò Owó pọ̀"**

-> Yan **Keplr** kí o sì fọwọ́ sí ìsopọ̀ náà

-> Jẹ́rìí pé ìwọ̀ntúnwọ̀nsì AKT/ACT rẹ tó fún ìdókòwò àti owó yíyá naa

#### Igbese 2: Ṣẹda Ifisilẹ

-> Tẹ **“Deploy”**

-> Yan **"Ṣẹ̀dá àwòkọ́ṣe rẹ"** (tàbí kó o lọ tààrà sí gbígbé SDL)


##### Aṣayan A: Gbigba faili SDL (A ṣe iṣeduro)

**Ìsanwó lórí Wẹ́ẹ̀bù (Console)**

[![Deploy on Akash Console](/content-images/deploy-with-akash-btn-74abb88d44.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zebra)

**Ìsanwó abinibi Akash pẹ̀lú Keplr (Air)**

[Ṣí àwòṣe yìí lórí Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zebra)

##### Aṣayan B: Lo Àtúnṣe SDL

Ti o ba fẹ lati fi ọwọ lẹẹmọ [SDL náà ni.](https://github.com/akash-network/awesome-akash/blob/master/zcash-zebra/deploy.yaml):

-> Ṣe àdàkọ àwọn ohun tó wà nínú *zebra-akash.yml*

-> Fi sínú àtúnṣe SDL (SDL)

-> Yíyí bí ó bá ṣe yẹ (wo abala ìtòlẹ́sẹẹsẹ nísàlè)

-> Tẹ **"Ṣídá Ìmúgbòòrò"**


#### Ìgbésẹ̀ 3: Ṣíṣàyẹ̀wò àti Fọwọ́ sí Àkáǹtì Owó Náà

Ìfihàn UI yóò fi èyí hàn ọ:

-> **Ipamọ́ ìmúṣẹ**: ~ 5 AKT (o gba èyí padà nígbà tí o bá parí iṣẹ náà)

-> **Iye owo ti a ṣe iṣiro**: Da lori idiyele SDL rẹ.

Lórí **Air**, tẹ **“Fọwọ́sí”** kí o sì wọlé sí **Keplr**. Lórí **Console**, parí ìsanwó lórí ayélujára tí UI bá fi hàn ọ.

#### Ìgbésẹ̀ Kẹrin: Yan Ẹni Tó Máa Bójú Tó O Ní Nǹkan Rẹ

Lẹ́yìn ~ 30 ìṣẹ̀lẹ̀, ẹ óo rí àwọn owó tí wọ́n fi ń ra ọjà. Ẹnìkan ní:

-> **Iye owo fun bulọọki** (ni AKT tabi USDC)

-> **Owó tó ń náni lóṣooṣù tí a fojú bù**

-> **Awọn alaye olupese** (akoko iṣẹ, agbegbe, ati bẹbẹ lọ)


** Má kàn yan èyí tó bá tà jù lọ.** Ṣayẹwo:

-> % àkókò ìmúṣẹ (ìlépa fún > 95%)

-> Agbegbe (ọ̀nà tó súnmọ́ ọ = ìdúró tí ó dára jùlọ, ṣùgbọ́n kò ṣe pàtàkì fún àwọn àpòòwò blockchain)

-> Àmì àyẹ̀wò (àpáta aláwọ̀ ewé = ó ṣeé gbára lé jùlọ)


Tẹ **“Gba Ìfilọ́”** lórí olùpèsè tí o yàn. Lórí Air, wọlé Keplr. Lórí Console, jẹ́rìí pẹ̀lú ìlànà ìsanwó wẹ́ẹ̀bù.

#### Igbesẹ 5: Duro fun Ifilọlẹ

Àpótí yóò:

-> Ṣẹda adehun yiyalo pẹlu olupese ti o yan rẹ

-> Fi àdàkọ ìsọfúnni ránṣẹ́ (ó sọ fún olùpèsè ohun tí yóò fi ṣiṣẹ́)

-> Bẹrẹ apo rẹ

Eyi gba iṣẹju 1-2. O yoo ri awọn imudojuiwọn ipo ni UI naa.

#### Ìgbésẹ̀ 6: Rí i dájú pé Ó Ń Ṣiṣẹ́

Nígbà tí a bá ti gbé e jáde, ẹ ó rí i pé:

-> Àkọlé àwọn iṣẹ́: Ó fi ẹ̀ka-iṣẹ́ rẹ hàn pẹlú ipò.

-> **Ìwé àkọsílẹ̀** ìlà: Ìwífún àpòòdì tí ó wà láàyè

-> **Líìsì** ìlà: Àlàyé nípa fífi ẹ̀rọ rẹ ranṣẹ (DSEQ, olùpèsè iṣẹ́, iye owó)


##### Ṣayẹwo Àwọn Àkọsílẹ̀ Ìsọfúnni

Tẹ lori **Logs** ki o si wo Zebra bẹrẹ:

```bash
Loading config from environment variables
Mainnet network selected
Listening for peer connections on [::]:8233
Starting initial sync...
```

Àdánwò náà yóò gba **wákàtí sí ọjọ** ní ìbámu pẹ̀lú nẹ́tàkì. Ṣójú fún:

-> Àfikún àwọn ìdìpò̀ gíga

-> Àwọn ìjápọ̀ ẹlẹgbẹ́ (ó yẹ kí ó jẹ 10-30 àwọn ẹbí)

-> Kò sí àṣìṣe tí ó tún ṣe lẹ́ẹ̀kan náà mọ́.


#### Ìgbésẹ̀ 7: Gba Àdírẹ́sì Nódù Rẹ

Tẹ lori ìkànnì **Leases**, lẹ́yìn náà ni ó tẹ lórí ìkànlì **URIs**.

O ó rí nǹkan bíi:

```
zebra-8233: provider-hostname.com:31482
lightwalletd-9067: provider-hostname.com:32011
```

Ìlà kọ̀ọ̀kan jẹ́ ìfihàn `global: true` kan. Orúkọ náà ní èbúté SDL `as` nínú (8233, 9067). Nọ́mbà tó tẹ̀lé orúkọ agbàlejò ni **èbúté tí olùpèsè yàn**, tí wọ́n yàn nígbà tí a bá ya agbègbè sílẹ̀. Àwọn nódù Zcash mìíràn ń pe `provider-hostname.com:31482`. Àwọn Àpò Owó kékeré máa ń lo URI lightwalletd (TLS kò ṣiṣẹ́ àyàfi tí o bá dá TLS dúró fúnra rẹ).

Apótínà náà ṣì ń tẹ́tí sí 8233 / 9067. Àdírẹ́sì gbogbogbòò jẹ́ URI ní gbogbo ìgbà, àyàfi tí o bá fi IP pàtó kún un lẹ́yìn náà (tí kò sí nínú àdàkọ yìí).

### Àwọn Àtúnṣe Ìṣètò

#### Yíyípadà sí Àwòdì Ìdánwò

SDL jẹ àbínibí sí Mainnet. Lati lo Testnet dípò:

-> **Ṣàlàyé ìtòlẹ́sẹẹsẹ Mainnet** ní apá *env*:

   ```yaml
   # - "ZEBRA_NETWORK__NETWORK=Mainnet"
   # - "ZEBRA_NETWORK__LISTEN_ADDR=[::]:8233"
   ```

-> **Ìṣètò Ìdánwò Àkọsílẹ̀:**

   ```yaml
   - "ZEBRA_NETWORK__NETWORK=Testnet"
   - "ZEBRA_NETWORK__LISTEN_ADDR=[::]:18233"
   ```

-> **Ṣípò àwọn ìlé ojú-ìmọ̀ tí ó wà nílẹ̀** nínú abala *fi hàn*:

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

-> **Ohun ti o fẹ: Din awọn orisun** fun Testnet ni *profiles.compute.zebra.resources*:

   ```yaml
   cpu:
     units: 2  # Down from 4
   memory:
     size: 8Gi  # Down from 16Gi
   storage:
     - size: 50Gi  # Down from 150Gi
   ```

-> **Ohun ti o fẹ: Iye owo kekere** ni *awọn profaili.ibi-ipilẹ.akash.iye*:

   ```yaml
   amount: 5000  # Down from 10000
   ```

#### Ṣiṣẹ́ Àwòrán-ìmọ̀ RPC Access

RPC ti wa ni idaduro nipasẹ aiyipada fun aabo. Lati jẹ ki o ṣiṣẹ:

** fún Mainnet:**

-> Àkọlé nínú ẹ̀ka *env*:

   ```yaml
   - "ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232"
   - "ZEBRA_RPC__COOKIE_DIR=/home/zebra/.cache/zebra"
   ```

-> Uncomment ìkànnì Mainnet RPC nínú *expose*:

   ```yaml
   - port: 8232
     as: 8232
     to:
       - global: false  # Keep internal for security
     proto: tcp
   ```

**Fún Àwòdì:**

-> Àkọlé nínú ẹ̀ka *env*:

   ```yaml
   - "ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232"
   - "ZEBRA_RPC__COOKIE_DIR=/home/zebra/.cache/zebra"
   ```

-> Uncomment ìlé RPC Testnet nínú *expose*:

   ```yaml
   - port: 18232
     as: 18232
     to:
       - global: false
     proto: tcp
   ```

**ìkìlọ̀**: bí o bá fi *global: true* sí RPC, ìwọ ń tú u sílẹ̀ fún ayélujára. Zebra máa n lo cookie auth ní àfojúsùn, ṣùgbọ́n síbẹ̀ - má ṣe èyí láìjẹ́ pé ó mọ ohun tí ò ńṣe.

Tí o bá ṣí RPC síta pẹ̀lú `global: true`, Àdírẹ́sì Kírípítò gbogbo ènìyàn ṣì jẹ́ **lease URI** (`host:&lt;random-high-port&gt;`), kì í ṣe `host:8232`. Pẹ̀lú `global: false` (àdàkọ yìí), RPC máa ń dúró lórí nẹ́tíwọ́ọ̀kì ìgbékalẹ̀ (`zebra:8232` fún lightwalletd). Àwọn lease IP pàtó jẹ́ àṣàyàn mìíràn tí a sanwó fún, wọn kò sì sí nínú SDL.

#### Ṣiṣẹ́ Àwọn Ìsọfúnni (Prometheus)

Lati yọ awọn iṣiro fun ibojuwo:

-> Àkọlé nínú *env*:

   ```yaml
   - "ZEBRA_METRICS__ENDPOINT_ADDR=0.0.0.0:9999"
   ```

-> Ṣípò àwọn ìsọfúnni nínú *expose*:

   ```yaml
   - port: 9999
     as: 9999
     to:
       - global: false
     proto: tcp
   ```

#### Ṣíṣàtúnṣe Àwọn Owó-ìní/Ìlówó Ọjà

Ti o ko ba gba awọn ifiranṣẹ tabi fẹ lati ṣe iṣapeye iye owo:

** Fun awọn olupese ti o kere si-alaye**, dinku ni *profiles.compute.zebra.resources* apakan:

-> CPU: *units: 2* (ìpínlẹ̀ fún iyara ìsopọ́ tó yẹ)

-> Ìrántí: *ìyí: 12Gi* (ò kéré jùlọ fún ìdúróṣinṣin)

-> Àpamọ́: *ìyí: 120Gi* (ò kéré jùlọ fún ìkànnì pàtàkì)

** Lati fa awọn ipese diẹ sii**, mu *awọn profaili pọ si. ipo-ipilẹṣẹ.akash. idiyele*:

-> Mainnet: Gbiyanju * iye: 1000000* uakt/ìdìpọ̀

-> Àwòṣe ìsọ̀rọ̀: Gbiyanju *iye owó: 1000000* uakt/ìdìpọ̀.

### Mímú Ìtòlẹ́sẹẹsẹ Rẹ Wà Lójú Òní

Ṣe o nílò láti yí àtòjọ padà lẹ́yìn tí a bá ti gbé e jáde?

-> Lọ sí **Àwọn Ìmúgbòòrò Mi** nínú Àpèsè-ìṣàmúlò (Console)

-> Wá ìmúgbòòrò Zebra rẹ

-> Tẹ **"Ìmúṣiṣẹ́ Àtúnṣe"**

-> Ṣàtúnṣe SDL náà

-> Tẹ **“Ṣe àtúnṣe”** (Air: wọlé Keplr; Console: jẹ́rìí sí ìlànà Ìsanwó lórí ayélujára)

**Àkíyèsí**: Àtúnṣe yóò tún ìgò rẹ ṣe. Ìkó náà á padà bẹ̀rẹ̀ láti ipò tí ó ti fi pamọ́ (ìpamọ́ tó wà títí), ṣùgbọ́n retí ìṣéjú 1-2 àkókò ìdákẹ́rọ́kọ́lẹ̀.

### Ìtójútó

#### Nípasẹ̀ Àpótí Ìṣiṣẹ́

-> **Ìwé àkọsílẹ̀**: Ìwífún ìlépa tí ó wà láàyè

-> **Shell tab**: Gba shell kan ninu apoti (lori fun atunṣe aṣiṣe)

-> **Ere ti awọn iṣẹlẹ**: Awọn iṣẹlẹ Kubernetes (ọpọ julọ ko wulo ayafi bi nkan ba fọ)


#### Nípasẹ̀ RPC (bí ó bá wà)

Ti o ba ti muu ṣiṣẹ RPC, o le beere fun akopọ rẹ bi gbogbo akọọlẹ zebrad deede (nitori pe o jẹ!)

### Ìparí Iṣẹ́-Ìsínà Rẹ

Nígbà tí o bá ti parí tàbí tóo fẹ́ dáwọ́ lílọ san owó dúró:

-> Lọ sí **Àwọn Ìpínlẹ̀ mi**

-> Wá ìmúgbòòrò Zebra rẹ

-> Tẹ **"Ṣípòsílẹ̀ dídánilẹ́nuwò"**

-> Jẹ́rìí (Air: wọlé Keplr; Console: jẹ́rìí nínú ojú-ọ̀nà olumulo Console)

A ó dá owó ìsúná 5 AKT rẹ padà. **Àpamọ́ tí kò lè yípadà** ni kí olùpèsè náà máa tọjú, ṣùgbọ́n má ṣe gbára lé e - fi ojú tó dáa wo ẹ̀ bíi ti àwọn oníṣẹ́ àwọsánmà yòókù.

### Ìdáhùn àwọn ìṣòro náà

#### Àṣìṣe "Àwọn owó tí kò tó"

Lori Air, fi AKT/ACT sílẹ̀ sínú Keplr. Lori Console, ṣe Ìfikún Owó Fóònù sí ọ̀nà ìsanwó Console.

#### Kò sí ìnáwó tí ó hàn gbangba.

Yálà:

-> Iye tí o fi ń ra ọjà rẹ kò tó nǹkan (fi *iye owó* kún un ní SDL)

-> Awọn ibeere orisun rẹ ga ju fun awọn olupese ti o wa (dín CPU / iranti / ibi ipamọ)

-> Duro diẹ sii (nigbakan o gba 60-90 aaya fun awọn ipese lati han)


#### Ìmúṣẹ dídíjú nínú "ìdúró"

Olùpèsè náà lè ní ìṣòro. Pa ìmúṣẹ yìí mọ́ kí o sì gbìyànjú olùpèsè mìíràn.

#### Àwọn àkọsílẹ̀ Zebra fi hàn pé "Kò sí àwọn ẹlẹgbẹ́ tó so pọ̀"

Eyi jẹ deede fun awọn iṣẹju diẹ akọkọ. Zebra yoo ṣe awari awọn ẹlẹgbẹ laifọwọyi. Ti o ba tẹsiwaju lẹhin 10+ iṣẹju, o le ni iṣoro nẹtiwọọki (ko ṣeeṣe lori Akash).

#### Àwọn àṣìṣe "Láti inú ìrántí" nínú àwọn àkọọ́lẹ̀ ìsọfúnni

O ti dín RAM kù. Pa ìmúṣẹ náà àti tún-ìmúṣe pẹ̀lú 12Gi memory (16Gi ni a ṣeduro).

#### Ìṣètò náà ń gba àkókò gígùn.

Ṣàlàyé ohun tí "láìnípẹ̀kun" túmọ̀ sí:

-> ** Wákàtí**: Ìwọ̀n tó yẹ kó wà nínú rẹ̀.

-> **Ọjọ**: O tun jẹ deede fun mainnet lati ibẹrẹ

-> **Weeks**: Ohun kan ti ko tọ, ṣayẹwo awọn iwe akọọlẹ fun aṣiṣe


### Ìdarí Ètò Owó-Owo

Ṣe àkíyèsí ìnáwó rẹ nínú Console tàbí Air:

-> **Iṣẹ́ tí mo ṣe** -> Iṣé rẹ -> Ó fi "Owó oṣù" hàn.

-> Afẹ́fẹ́: ìwọ̀ntúnwọ̀nsì AKT/ACT rẹ nínú Keplr ń dínkù bí àkókò ṣe ń lọ. Console: Ìwọ̀ntúnwọ̀nsì ìsanwó Console rẹ ń dínkù.

Nígbà tí owó rẹ bá tán, Akash yóò pa ìmúṣẹ ọ̀rọ̀ náà tìkára ẹ. **Fi àpò-ìpamọ́ sílẹ̀ déédéé** tàbí ṣètò àwọn ìdánilójú.

#### Dídín Iye Ìnáwó Kù

-> **Láti lo Àwòdì Ìdánwò** fún ìdánwò tí kò bá jẹ́ ti ìṣẹ̀dá (50% ó dínwó)

-> **Igbesẹ CPU/iranti** ti o ba jẹ pe iwọ ko nilo isọdọkan iyara

-> **Yan awọn olupese ti o din owo** (ko nigbagbogbo ọlọgbọn - ọrọ akoko)


### Àgbà-ìmọ̀ràn vs Ìwòye ìmúnisìn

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

Bẹrẹ pẹlu Testnet ti o ba jẹ pe iwọ n ṣe idanwo ilana igbekale. Wo "Tiparọ si Testnet" abala loke fun iṣeto.

### Àwọn Owó Àfikún

**Akash Console** (ìsanwó orí wẹ́ẹ̀bù): [https://console.akash.network](https://console.akash.network)

**Akash Air** (AKT/ACT ìbílẹ̀ + Keplr): [https://air.akash.network](https://air.akash.network)

Akash Docs: Ìtàn tí ó ṣe pàtàkì jùlọ nínú ìtàn náà. [https://akash.network/docs/](https://akash.network/docs/)

Àwọn Àkọsílẹ̀ Zebra: [https://zebra.zfnd.org/](https://zebra.zfnd.org/)

Àwọn olùwádìí Zcash: [https://zechub.wiki/guides/blockchain-explorers](https://zechub.wiki/guides/blockchain-explorers)

Akash Discord: Ìjàǹbá fún àwọn ọmọdé. [https://discord.akash.network](https://discord.akash.network) (nípa àwọn ọ̀ràn olùpèsè)

