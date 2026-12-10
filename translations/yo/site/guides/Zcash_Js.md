# Zcash Ìtọ́sọ́nà Olùdàgbàsókè Sọ́fítíwè JS

**zcash.js** (`@zcashlabs/zcash.js`) jẹ́ SDK àdánwò TypeScript/JavaScript tí Zcash Labs ṣe jáde ní 26 Oṣù Kẹwàá 2026. Ó jẹ́ kí àwọn Olùdàgbàsókè Sọ́fítíwè kọ́ Àpò Owó (wallet), light clients, Pẹpẹ Àfihàn (dashboards), àti àwọn ohun èlò tó ń bá nẹ́tíwọ́ọ̀kì Zcash ṣiṣẹ́ láti inú Node.js àti ẹ̀rọ aṣàwárí.

> **Ipò**: Àdánwò (v0.1.1). Àwọn Àpò Owó Node tó ń tọ́jú dátà fún ìgbà pípẹ́ nílò Linux + `flock` lọ́wọ́lọ́wọ́. Ẹ̀yà fífi ránṣẹ́/gbígbà ní ẹ̀rọ aṣàwárí lórí ayélujára àti ìṣípadà dátà Àpò Owó àtijọ́ kò tíì ní ìjẹ́rìí pípé. Máa ṣàyẹ̀wò ìwé ìtọ́sọ́nà òṣìṣẹ́ kí o tó lò ó fún iṣẹ́ gidi.

## Ohun Tí SDK Ń Pèsè

- `createPublicClient` — àwọn ìbéèrè JSON-RPC tí kò tọ́jú ipò àti àkíyèsí Ìṣípò Owó
- `createLightClient` — àwọn ìbéèrè àti ìṣàn lightwallet (gRPC abinibi lórí Node, gRPC-Web nínú ẹ̀rọ aṣàwárí)
- `createWalletClient` — àwọn àkọọ́lẹ̀ agbègbè, àyẹ̀wò, àwọn àbá, fífi ọwọ́ sílẹ̀, fífi ránṣẹ́, àti ìmúpadàbọ̀ Ìsanwó tí a ti gbà sílẹ̀
- Àwọn iye `bigint` pípéye, ìmúdájú nẹ́tíwọ́ọ̀kì, àwọn irinṣẹ́ viewing/address, àti àwọn ohun èlò ìrànlọ́wọ́ PCZT
- Ẹ̀rọ Àpò Owó ìpìlẹ̀ tí a so pọ̀, workers, àti àwọn ohun èlò ìmúdánilójú Sapling agbègbè (kò nílò fífi Rust sí ẹ̀rọ lọ́tọ̀)

## Fífi Sílẹ̀

Lo **Node.js 22.23.4** (ẹ̀yà tí package náà ti yan).

```bash
npm install @zcashlabs/zcash.js@0.1.1
```

- Lo TypeScript pẹ̀lú ESM (`"type": "module"` nínú `package.json`) bí ó bá ṣeé ṣe.
- Àwọn ohun èlò ẹ̀rọ aṣàwárí ń ṣiṣẹ́ nípasẹ̀ ESM bundler òde òní. Bundler náà yóò ṣe àgbéjáde àwọn ohun èlò WASM, worker, àti ìmúdánilójú tí a máa kó lọ́ra díẹ̀díẹ̀ — a gbọ́dọ̀ kó àwọn wọ̀nyí lọ sí àyíká pẹ̀lú ohun èlò rẹ.

## Ìbéèrè Chain Àkọ́kọ́ (Láìsí Àpò Owó)

```ts
import { createLightClient } from '@zcashlabs/zcash.js';

const light = await createLightClient('https://testnet.zec.rocks:443', {
  network: 'testnet',
});

const tip = await light.getTip();
console.log(tip.height, tip.hash);
```

- Bí o kò bá fi àṣàyàn `network` sí i, yóò yan mainnet fúnra rẹ̀ (pèsè endpoint tó bá a mu).
- `createPublicClient` náà wà fún lílo JSON-RPC lásán.

## Ṣíṣí Àpò Owó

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

### Àwọn Àṣàyàn Ìpamọ́

| Àyíká          | Àṣàyàn ìpamọ́                                       |
|-----------------|-----------------------------------------------------|
| Node (ìpamọ́ pípẹ́)  | `{ kind: 'node-filesystem', path: './my-wallet' }`  |
| Ẹ̀rọ aṣàwárí         | `{ kind: 'browser-opfs', name: 'my-wallet' }`       |
| Ìgbà díẹ̀      | `{ kind: 'memory' }`                                |

**Àwọn àṣàyàn pàtàkì tí a fi sílẹ̀ tẹ́lẹ̀** (gẹ́gẹ́ bí v0.1.1):

- Lílo owó àti owó àyípadà jẹ́ Ironwood nìkan ní ìbẹ̀rẹ̀
- Òfin Owó Nẹ́tíwọ́ọ̀kì: ZIP-317
- Àwọn ìmúdájú: 3 tí a gbẹ́kẹ̀ lé / 3 tí a kò gbẹ́kẹ̀ lé
- Máa pe `wallet.sync()` kí o tó dábàá Ìsanwó

## Ìlànà Iṣẹ́ Àpò Owó Ní Ìpele Gíga

1. Ṣẹ̀dá tàbí kó àkọọ́lẹ̀ mnemonic wọlé, kí o sì so olùfọwọ́sí mọ́ ọn
2. Pe `wallet.sync()`
3. Béèrè fún Àdírẹ́sì Kírípítò ìgbàwọlé (address) (Unified / Ironwood ni a fẹ́)
4. Ṣẹ̀dá àbá → ṣàyẹ̀wò rẹ̀ → pe `wallet.send()`
5. Ṣọ́ ìmúdájú tàbí lo àwọn iṣẹ́ tí a ti gbà sílẹ̀ láti gba padà lẹ́yìn ìbẹ̀rẹ̀ tuntun

Ohun èlò náà ló ni àwọn byte mnemonic. Pa wọ́n rẹ́ kúrò nínú ìrántí nígbà tí o kò bá nílò wọn mọ́. Máa fi ojú ìfọwọ́sí tó ṣe kedere hàn, tó sì fi gbogbo olùgbà, iye owó, Owó Nẹ́tíwọ́ọ̀kì, Púùlù, àti àkókò ìparí hàn.

Wo ìrìn-àjò [Àpò Owó](https://zcashlabs.github.io/zcashjs/api/walkthrough.html) òṣìṣẹ́ fún àpẹẹrẹ iṣẹ́ tó pé.

## Àwọn Àkíyèsí Pẹpẹ àti Àwọn Ààlà Lọ́wọ́lọ́wọ́

| Agbára                | Node                              | Ẹ̀rọ aṣàwárí                          |
|-----------------------|-----------------------------------|----------------------------------|
| Package               | Node 22.23.4 + ESM                | ESM bundler òde òní + WebAssembly |
| Àwọn ìbéèrè light      | gRPC abinibi                       | gRPC-Web + CORS                  |
| Ìpamọ́ pípẹ́      | Linux + `flock` nìkan              | OPFS (àyíká tó ní ààbò)            |
| Ìpamọ́ ìgbà díẹ̀    | ìrántí                            | ìrántí                           |

Àwọn ààlà míì:

- Ìpamọ́ Node tó ń ṣiṣẹ́ fún ìgbà pípẹ́ jẹ́ Linux nìkan lọ́wọ́lọ́wọ́
- Kò sí ibi ìpamọ́ aṣírí tí a ṣàkóso, iṣẹ́ ìmúdánilójú latọ̀ọ̀mì, tàbí ìṣọ̀kan pẹ̀lú hardware-signer síbẹ̀
- A kò polówó pé ìpamọ́ náà ní ìṣàmìpamọ́ nígbà tí a kò lò ó
- Má ṣe ṣí ìpamọ́ Àpò Owó kan náà láti ọ̀dọ̀ ọ̀pọ̀ ìlànà tàbí ọ̀pọ̀ taabu ẹ̀rọ aṣàwárí lẹ́ẹ̀kan náà
- Máa ti Àpò Owó náà dáadáa pẹ̀lú `await wallet.close()`

## Àwọn Ìgbésẹ̀ Tó Kàn

- Fífi sílẹ̀ òṣìṣẹ́ àti ìbéèrè àkọ́kọ́: [Fífi sílẹ̀](https://zcashlabs.github.io/zcashjs/api/installation.html)
- Ṣíṣí àti ṣíṣe Àpò Owó létò: [Ṣí Àpò Owó](https://zcashlabs.github.io/zcashjs/api/wallet-runtime.html)
- Ìlànà iṣẹ́ kíkún: [Ìrìn-àjò Àpò Owó](https://zcashlabs.github.io/zcashjs/api/walkthrough.html)
- Ìtọ́kasí API: [Ìtọ́kasí API](https://zcashlabs.github.io/zcashjs/api/reference.html)
- Ààlà pẹpẹ: [Ìṣètò Node àti ẹ̀rọ aṣàwárí](https://zcashlabs.github.io/zcashjs/api/platforms.html)


## Àwọn Ohun Èlò Òṣìṣẹ́

- Ìwé Olùdàgbàsókè Sọ́fítíwè: [https://zcashlabs.github.io/zcashjs/](https://zcashlabs.github.io/zcashjs/)
- Ìkójọpọ̀ GitHub: [https://github.com/zcashlabs/zcashjs](https://github.com/zcashlabs/zcashjs)
- Package npm: `@zcashlabs/zcash.js`


---

*Ìtọ́sọ́nà yìí dá lórí `@zcashlabs/zcash.js@0.1.1` (Oṣù Kẹwàá 2026). SDK náà ṣì wà ní ìdàgbàsókè tó ń lọ lọ́wọ́ — máa lo ìwé ìtọ́sọ́nà òṣìṣẹ́ fún API àti àwọn ààlà tó tuntun jù lọ.*
