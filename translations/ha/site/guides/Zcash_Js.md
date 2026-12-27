# Zcash Jagorar mai habbaka manhaja ta JS

**zcash.js** (`@zcashlabs/zcash.js`) wani SDK ne na gwaji na TypeScript/JavaScript wanda Zcash Labs ya fitar a ranar 26 ga Oktoba, 2026. Yana ba masu habbaka manhaja damar gina wallet, wallet Mai sauki, shafin takaitaccen bayanai, da manhajoji da ke mu'amala da hanyar sadarwar Zcash daga Node.js da burauza.

> **Matsayi**: Na gwaji (v0.1.1). Wallet na Node da ke adana bayanai na dindindin a halin yanzu suna bukatar Linux + `flock`. Ba a kammala tantance aikawa da karɓa kai tsaye a burauza da ƙaura daga tsoffin ma'ajiyar bayanan wallet ba tukuna. Koyaushe ku duba takardun hukuma kafin amfani da shi a yanayin samarwa.

## Abubuwan da SDK ɗin ke bayarwa

- `createPublicClient` — tambayoyin JSON-RPC marasa yanayi da sa-ido kan mu'amalar kudi
- `createLightClient` — tambayoyi da rafi na lightwallet (gRPC na asali a Node, gRPC-Web a burauza)
- `createWalletClient` — asusu na cikin gida, bincike, shawarwari, sanya hannu, aikawa, da dawo da biyan kudi da aka rubuta
- Adadin `bigint` daidai, tantance hanyar sadarwa, kayan aikin kallon bayanai/adireshin karbar kudi, da kayan aikin PCZT
- Injin wallet na asali da aka haɗa, ma'aikata, da kadarorin tabbatarwa na cikin gida na Sapling (ba a bukatar shigar da Rust dabam)

## Shigarwa

Ku yi amfani da **Node.js 22.23.4** (sigar da kunshin ya kulle).

```bash
npm install @zcashlabs/zcash.js@0.1.1
```

- Ku fi son TypeScript tare da ESM (`"type": "module"` a cikin `package.json`).
- Manhajojin burauza suna aiki ta amfani da bundler na ESM na zamani. Bundler ɗin zai fitar da WASM, worker, da kadarorin tabbatarwa da ake loda su bisa buƙata — dole ne a tura su tare da manhajarku.

## Tambayar Farko ta Chain (Ba tare da Wallet ba)

```ts
import { createLightClient } from '@zcashlabs/zcash.js';

const light = await createLightClient('https://testnet.zec.rocks:443', {
  network: 'testnet',
});

const tip = await light.getTip();
console.log(tip.height, tip.hash);
```

- Barin zaɓin `network` ba tare da ƙayyade shi ba yana sa a yi amfani da mainnet (ku bayar da endpoint da ya dace).
- Haka kuma akwai `createPublicClient` don amfani da JSON-RPC zalla.

## Buɗe Wallet

```ts
import { createWalletClient } from '@zcashlabs/zcash.js';

const wallet = await createWalletClient('https://testnet.zec.rocks:443', {
  network: 'testnet',
  storage: { kind: 'node-filesystem', path: './my-wallet' }, // Linux only for durable storage
});

try {
  const accounts = await wallet.accounts.list();
  console.log(accounts);
} finally {
  await wallet.close();
}
```

### Zaɓuɓɓukan Ma'ajiya

| Muhalli         | Zaɓin ma'ajiya                                      |
|-----------------|-----------------------------------------------------|
| Node (mai dorewa)  | `{ kind: 'node-filesystem', path: './my-wallet' }`  |
| Burauza         | `{ kind: 'browser-opfs', name: 'my-wallet' }`       |
| Na ɗan lokaci   | `{ kind: 'memory' }`                                |

**Muhimman saitunan tsoho** (na v0.1.1):

- Aiko da canji suna amfani da Ironwood kaɗai ta tsohuwa
- Ƙa'idar kudin sarrafa mu'amalar: ZIP-317
- Tabbatarwa: 3 amintattu / 3 marasa amana
- Koyaushe ku kira `wallet.sync()` kafin gabatar da shawarar biyan kudi

## Tsarin Aiki na Wallet a Babban Mataki

1. Ƙirƙiri ko shigo da asusun mnemonic, sannan ku haɗa mai sanya hannu
2. Ku kira `wallet.sync()`
3. Nemi adireshin karbar kudi (ku fi son Unified / Ironwood)
4. Ƙirƙiri shawara → ku duba ta → ku kira `wallet.send()`
5. Sa-ido kan tabbatarwa ko ku yi amfani da ayyukan da aka rubuta don dawo da bayanai bayan sake farawa

Manhajarku ce ke da alhakin bytes na mnemonic. Ku goge su daga ƙwaƙwalwa idan ba a bukatarsu. Koyaushe ku nuna fili na amincewa mai bayyanannun duk masu karɓa, adadi, kudin sarrafa mu'amalar, pool, da lokacin ƙarewa.

Ku duba cikakken misali mai aiki a jagorar tafiyar amfani da Wallet ta hukuma [](https://zcashlabs.github.io/zcashjs/api/walkthrough.html).

## Bayanan Dandali da Ƙuntatawa na Yanzu

| Ƙarfin aiki            | Node                              | Burauza                          |
|-----------------------|-----------------------------------|----------------------------------|
| Kunshin               | Node 22.23.4 + ESM                | Bundler na ESM na zamani + WebAssembly |
| Tambayoyi masu sauƙi  | gRPC na asali                     | gRPC-Web + CORS                  |
| Ma'ajiya mai dorewa   | Linux + `flock` kaɗai              | OPFS (amintaccen mahalli)            |
| Ma'ajiya ta ɗan lokaci | Ƙwaƙwalwa                        | Ƙwaƙwalwa                        |

Ƙarin ƙuntatawa:

- Ma'ajiyar Node mai dorewa a halin yanzu tana aiki ne da Linux kaɗai
- Har yanzu babu rumbun sirri mai kulawa, sabis na tabbatarwa na nesa, ko haɗin mai sanya hannu na kayan aiki
- Ba a bayyana ma'ajiyar a matsayin mai rufaffen bayanai yayin da take ajiye bayanai ba
- Kada ku buɗe ma'ajiyar wallet ɗaya daga matakai ko shafukan burauza da yawa a lokaci guda
- Koyaushe ku rufe wallet ɗin yadda ya kamata ta amfani da `await wallet.close()`

## Matakai na Gaba

- Shigarwa ta hukuma da buƙata ta farko: [Shigarwa](https://zcashlabs.github.io/zcashjs/api/installation.html)
- Buɗe da daidaita wallet: [Buɗe wallet](https://zcashlabs.github.io/zcashjs/api/wallet-runtime.html)
- Cikakken tsarin aiki: [Tafiyar amfani da Wallet](https://zcashlabs.github.io/zcashjs/api/walkthrough.html)
- Bayanin API: [Manazartar API](https://zcashlabs.github.io/zcashjs/api/reference.html)
- Iyakokin dandali: [Saitin Node da burauza](https://zcashlabs.github.io/zcashjs/api/platforms.html)


## Albarkatun Hukuma

- Littafin masu habbaka manhaja: [https://zcashlabs.github.io/zcashjs/](https://zcashlabs.github.io/zcashjs/)
- Ma'ajiyar GitHub: [https://github.com/zcashlabs/zcashjs](https://github.com/zcashlabs/zcashjs)
- Kunshin npm: `@zcashlabs/zcash.js`


---

*An gina wannan jagora bisa `@zcashlabs/zcash.js@0.1.1` (Oktoba, 2026). Ana ci gaba da habbaka SDK ɗin — ku fifita takardun hukuma koyaushe don samun sabbin bayanai kan API da ƙuntatawa.*
