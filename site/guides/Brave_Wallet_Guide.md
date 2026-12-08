# How to Send and Receive Shielded Zcash (ZEC) with Brave Wallet: A Step-by-Step Privacy Guide

Brave Wallet is a secure, native crypto wallet built directly into the Brave browser - no extensions required.


## Why Shielded ZEC Support Matters


Zcash is one of the only cryptocurrencies offering privacy by default with shielded transactions.

Brave Wallet supports shielded ZEC, enabling private transactions without third-party software. Current Brave versions send shielded ZEC into the [Ironwood](/zcash-tech/ironwood) pool, which replaced Orchard for new shielded funds at the NU6.3 upgrade (block 3,428,143, July 28, 2026). Funds still in the old Orchard pool stay spendable, but when they move into Ironwood the amount that crosses is public.

Users can now send/receive ZEC without revealing balances or metadata - all within the Brave browser.


## Tutorial

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/TNcHY-GXFVo"
    title="How to use ZEC on Brave"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Part 1: Setting Up Brave Wallet

**Steps covered:**

1. Open Brave Browser (desktop only for now)

2. Click on the Wallet icon or go to brave://wallet

3. Set up your wallet (create or import)

4. Access the crypto dashboard


![img1](/content-images/f54cd1a1-8569-4925-ba1c-7597d030593e-8d83734cd5.webp)


## Part 2: Adding Zcash (ZEC) to Brave Wallet

**Steps covered:**

1. In the Wallet dashboard, click "Manage Assets"

2. Search for ZEC and enable it

3. ZEC now appears in your wallet


![img2](/content-images/6f2b2190-cf55-4394-9d5f-29ff9b5bb525-13d37cb455.webp)


## Part 3: Receiving Shielded ZEC (Unified Address)

**Steps covered:**

1. Click ZEC in your assets

2. Select "Receive"

3. Brave generates a Unified Address (UA) - one address that supports both shielded and transparent transactions

4. Copy or scan the QR code

5. Share your UA with the sender



![img3](/content-images/53c940b6-1a03-4fa7-aefa-d3478f678a88-23f68a3855.webp)



## Part 4: Sending Shielded ZEC Privately

**Steps covered:**

1. Select ZEC -> Send

2. Paste the recipient's Unified Address (u1...). For a shielded send it must contain an Orchard receiver; Brave does not accept Sapling (zs...) addresses. A transparent (t1...) address also works, but that payment is public

3. Enter amount

4. Confirm the transaction details

5. Click Send - funds are now transferred privately, using the Ironwood pool


![img4](/content-images/Internet_20250808_172118_4-e6df0f7fe2.webp)




## Address Types

Here's an explanation for each Zcash address type:

**t-addr (t1...)** - Transparent addresses work like Bitcoin addresses, meaning transactions are public on the blockchain. They are easier to use with non-Zcash wallets but do not provide privacy.

**z-addr (zs...)** - Sapling shielded addresses hide the sender, receiver, and amount. Only view keys or the owner can reveal details. (The older Sprout pool used zc... addresses.) Brave Wallet cannot send to a zs... address; ask the recipient for a Unified Address.

**UA (u... or QR)** - Unified Addresses combine multiple address types (transparent, shielded, Orchard) into one. This allows maximum compatibility while preferring privacy where possible.



## Advanced

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/AmTMa5HXa2w"
    title="Brave Wallet Tutorial : Defi with Near Intents and Shielded Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## Conclusion: Privacy Made Practical

With Brave Wallet and shielded ZEC, privacy is now accessible to everyone - no special software or advanced knowledge needed.

Ideal for journalists, activists, or privacy-conscious individuals.

Try your first shielded transaction today inside Brave!


**Stay private. Stay free. Send ZEC privately with Brave Wallet.**
