# MetaMask Zcash Snap Mwongozo wa Ujumuishaji

Tumia ZEC za faragha kutoka ndani ya MetaMask. Zcash Snap, iliyoundwa na ChainSafe, iliyokaguliwa na Hacken na kuorodheshwa katika Saraka rasmi ya Snaps ya MetaMask, huongeza akaunti za Zcash kwenye pochi (wallet) yako iliyopo. Huhitaji programu tofauti ya Zcash.

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## Kabla ya kuanza

- **MetaMask kwenye kompyuta ya mezani.** Kiendelezi cha Chrome, Edge au Firefox, chenye [toleo jipya zaidi](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) ili Snaps ziweze kutumika.
- **Maneno ya kurejesha pochi (recovery phrase) yaliyohifadhiwa kama nakala rudufu.** Snap hutengeneza funguo zako za Zcash kutoka kwenye akaunti yako ya MetaMask.
- **Muunganisho thabiti.** Pochi inahitaji kusawazishwa na mtandao wa Zcash.
- **Fedha.** ETH ya kubadilisha kuwa ZEC, au ZEC zilizotolewa kutoka kwenye soko la kubadilishana sarafu (exchange).

> **Linda maneno yako ya kurejesha pochi.** Yanadhibiti ETH yako na pia ZEC yako.

## 1. Sakinisha Zcash Snap

1. Fungua [MetaMaskSaraka ya Snaps](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/).
2. Tafuta **Pochi ya Faragha ya Zcash** (pia imeorodheshwa kama **WebZjs Zcash Snap**), iliyochapishwa na ChainSafe.
3. Bofya **Ongeza kwenye MetaMask**.
4. Kagua na uidhinishe ruhusa hizi: **Dhibiti akaunti za Zcash** na **Hifadhi data kwenye kifaa chako**.

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. Ongeza mtandao (si lazima)

Kuongeza mtandao si lazima. Hutoa maelezo ya mtandao wa MetaMask na viungo vya vichunguzi. Katika MetaMask, chagua **Ongeza mtandao** kisha uweke thamani zilizo hapa chini.

**Mnyororo Mahiri wa BNB**

| Sehemu | Thamani |
| --- | --- |
| Jina | Mnyororo Mahiri wa BNB |
| URL ya RPC | `https://bsc-dataseed.binance.org` |
| Kitambulisho cha mnyororo | 56 |
| Alama | BNB |
| Kichunguzi cha block | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| Sehemu | Thamani |
| --- | --- |
| Jina | Zcash Mainnet |
| URL ya RPC | `https://zjs.zec.rocks` |
| Alama | ZEC |

`https://zjs.zec.rocks` ni seva ya lightwalletd inayotangamana na WebZjs (gRPC-web), inayoendeshwa na zec.rocks (@emersonian). Kwa testnet, tumia `https://zjs.zec.rocks/testnet`. Ukiendesha pochi ya wavuti ya WebZjs mwenyewe, weka thamani hii kama `LIGHTWALLETD_PROXY`.

## 3. Unganisha pochi ya WebZjs

1. Nenda kwenye [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev).
2. Bofya **Unganisha MetaMask Snap**.

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Idhinisha muunganisho katika MetaMask.
4. Kagua muhtasari wa akaunti yako, unaoonyesha Anwani yako ya Pamoja na anwani yako ya uwazi (transparent).
5. Subiri usawazishaji ukamilike kabla ya kutumia pochi.

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. Weka fedha kwenye pochi yako

- **Badilisha ETH kuwa ZEC.** Tumia huduma kama LeoDex na utume ZEC kwenye anwani yako ya faragha.
- **Toa fedha kutoka kwenye soko la kubadilishana sarafu.** Tuma ZEC uliyonunua kwenye anwani yako ya faragha ya WebZjs.

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **Endelea kutumia anwani za faragha.** Tumia anwani yako ya faragha ili kupata faragha kamili.

## 5. Tuma na upokee ZEC

1. Katika WebZjs, fungua **Hamisha Salio**.
2. Weka **anwani ya mpokeaji ya faragha** na **kiasi**.

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. Thibitisha muamala (transaction) kwa kuutia sahihi katika MetaMask.

Fedha zilizopokelewa zitaonekana katika WebZjs muamala utakapothibitishwa.

## 6. Thibitisha na utatue matatizo

MetaMask haionyeshi ZEC moja kwa moja, kwa hiyo kagua **WebZjs** ili kuona salio lako lililosasishwa. Tatizo likitokea:

- Thibitisha kwamba umesakinisha ChainSafe Snap rasmi.
- Hakikisha mipangilio ya mtandao wako ni sahihi.
- Hakikisha muundo wa anwani ni sahihi.
- Unganisha tena kwa kutumia **Unganisha Snap** ikihitajika.

> **Dokezo la usalama.** Sakinisha tu ChainSafe Snap iliyokaguliwa, na kagua ruhusa zake kabla ya kuziidhinisha.

## 7. Kagua vipengele vya anwani yako

1. Fungua sehemu ya **Pokea**. Anwani yako ya Pamoja huonyeshwa kwa chaguomsingi.
2. Nakili anwani hiyo na ubandike kwenye sehemu ya utafutaji ya [ZecBlock](https://zecblock.com).
3. Kichunguzi huorodhesha kila kipengele cha Anwani ya Pamoja: anwani ya **Orchard**, ya **Sapling** na ya **uwazi (Transparent)**.

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## Mambo ya kujua

- Mathibitisho ya faragha (proofs) yanaweza kuchukua muda kidogo. WebAssembly hufanya hesabu hizo kwenye kivinjari chako.
- Kurejesha pochi ni rahisi: sakinisha MetaMask na Snap, kisha uingize tena maneno yako ya kurejesha pochi (seed phrase) yaliyopo.
- Snap hutumia ZEC za faragha kwa chaguomsingi. Anwani za uwazi si lengo lake kuu.
- Tumia [zecblock.com](https://zecblock.com) kuthibitisha miamala.
