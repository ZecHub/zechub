<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# MetaMask Zcash Snap Integration Guide

> Hold and send shielded ZEC from the MetaMask browser extension, using ChainSafe's Zcash Snap and the WebZjs web wallet.

> **Don't deposit new ZEC yet (22 December 2026).** The published Snap (1.0.2) and the wallet at webzjs.red.dev support Zcash only up to the NU6.3 upgrade. Zcash has upgraded twice since: NU7 on 6 November and NU8 on 17 December. The network rejects transactions made for an older upgrade, so expect sends to fail until an update is out. ZEC you already hold there stays under your MetaMask recovery phrase, so keep that phrase safe. The red·bridge team, which now maintains the Snap, says its [NU7 update is waiting for a security audit](https://forum.zcashcommunity.com/t/zcash-elastic-subnet-bridge-on-avalanche/44220/130). Follow [NU8 support on GitHub](https://github.com/red-dev-inc/WebZjs/issues/38).

## TL;DR

* The ChainSafe Zcash Snap adds shielded ZEC to MetaMask on desktop (Chrome, Edge, Firefox). No separate Zcash software is needed.
* Your Zcash keys are derived from your MetaMask recovery phrase. That one phrase now protects both your ETH and your ZEC.
* You manage ZEC through the WebZjs wallet at webzjs.red.dev, not in MetaMask's own asset list.
* Your account gets a unified address, so senders pay you in the most private pool they support.
* Once an NU8 update is out (see the notice above), fund it by swapping (for example ETH to ZEC) or by withdrawing ZEC from an exchange to your shielded address.
* Recovery: reinstall MetaMask and the Snap, then import your existing recovery phrase.

## Core Explanation

A MetaMask Snap is a small, sandboxed add-on that teaches MetaMask a new blockchain. The Zcash Snap, built by ChainSafe and audited by Hacken, lets MetaMask derive Zcash keys from your existing recovery phrase and sign Zcash transactions.

MetaMask itself does not show a ZEC balance. Instead, the WebZjs web wallet connects to the Snap, syncs with the Zcash network through a lightwalletd server, and shows your addresses and balance. Shielded proofs are computed in your browser with WebAssembly, which is why sends can take a moment.

The steps below cover installing the Snap, connecting WebZjs, funding the wallet, sending and receiving, and checking the parts of your unified address.

## Full Guide

For a full walkthrough and visual explanation, watch this [**YouTube guide**](https://www.youtube.com/watch?v=UJh9Ilkohdw): 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="How to use ZEC on MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask now supports **shielded Zcash (ZEC)** via the **ChainSafe-developed Zcash Snap**, allowing you to send, receive, and manage private ZEC directly in your browser wallet. Audited by **Hacken** and listed in the **official MetaMask Snaps Directory**, it requires **no separate Zcash software** - only MetaMask and the Snap.

---

## **Prerequisites**


> [**MetaMask Extension**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) (desktop only) - Chrome, Edge, or Firefox.
> MetaMask Account - Seed phrase secured; Snap derives Zcash keys from it.  
> Stable Internet Connection - For syncing with the Zcash network.  
> Funds - ETH to swap for ZEC or ZEC from an exchange.

> **Tip:** Protect your MetaMask recovery phrase - it controls both ETH and ZEC.

---

## **1. Install the Zcash Snap**

1. Go to the [**MetaMask Snaps Directory**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
2. Search for [**"Zcash WebZjs Wallet"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) or [**"WebZjs Zcash Snap"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/).  
3. Click **Install/Add to MetaMask**.
4. Approve permissions such as:
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. No Network to Add**

You do not need to add a Zcash network in MetaMask. MetaMask's **Add Network** form only accepts Ethereum-style (EVM) RPC endpoints and checks each one for a chain ID. Zcash has neither, so a Zcash server is rejected with "Could not fetch chain ID. Is your RPC URL correct?". The Snap and the WebZjs wallet connect to Zcash on their own.

The WebZjs wallet reaches Zcash through `https://zjs.zec.rocks/mainnet`, a WebZjs-compatible (gRPC-web) lightwalletd server run by [zec.rocks](https://zec.rocks) (@emersonian). For testnet, use `https://zjs.zec.rocks/testnet`. If you run the WebZjs web wallet yourself, this is the value to set as `LIGHTWALLETD_PROXY`.

---

## **3. Connect to the WebZjs Wallet**

1. Visit [webzjs.red.dev](https://webzjs.red.dev), the wallet site listed for this Snap in the MetaMask Snaps Directory. The older webzjs.chainsafe.dev site asks for a different Snap that MetaMask refuses to install ("The snap is not on the allowlist").  
2. Click **Connect MetaMask Snap**.  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. Approve the connection.  
4. View your Zcash account summary, including:
   - Unified addresses and Transparent address

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. Wait for synchronization to complete.




---

## **4. Fund Your Wallet**

> **Not yet:** see the notice at the top of this page. Expect sends to fail until the Snap supports NU8.

> **Swap ETH -> ZEC** - Use services like **LeoDex** and send to your shielded address.  
> **Exchange Withdrawal** - Withdraw purchased ZEC to your WebZjs shielded address.  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => Use shielded (z) addresses for **full privacy**.

---

## **5. Send / Receive ZEC**

1. In **WebZjs**, go to **Transfer Balance**.  
2. Enter:
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. Confirm transaction in MetaMask (sign the transaction).  
5. Received funds will appear in WebZjs after confirmation.

---

## **6. Verify / Troubleshoot**

> Check **WebZjs** for updated balances **(MetaMask has not listed ZEC directly)** .  
> If a send fails, check the notice at the top of this page: Snap 1.0.2 doesn't support NU7 or NU8.  
> If issues occur:
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **Security Tip:** Only install the **audited Zcash WebZjs Wallet Snap** from the MetaMask Snaps Directory; review permissions before approval.

---

## **7. Check Address Components**

1. Go to the **Receive** section - your Unified Address will be displayed by default.  
2. Copy the Unified Address and visit the [Zcash Block Explorer](https://mainnet.zcashexplorer.app/).  
3. Paste your Unified Address into the search bar.  
4. You will now see all the components of the Unified Address, which include:
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **Additional Notes**

> Use the [**latest MetaMask version**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en) - public release supports Snaps.  
> Shielded proofs may take time, WebAssembly handles computation in-browser.  
> Recovery is simple,install MetaMask and the Snap, then import your existing seed.  
> The Snap defaults to **shielded ZEC**, transparent addresses are **not the focus**.  
> Use [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) for transaction confirmations.











