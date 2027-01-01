# Zkool Multisig Guide

> [!WARNING]
> **Do not create or retain a Zcash FROST multisig.** The [Zcash Foundation's 23 December 2026 advisory](https://zfnd.org/frost-on-zcash-stop-new-deployments-and-move-funds-out-of-frost-multisigs/) asks existing FROST holders to move funds out now and says FROST is not expected to be supported in the first post-quantum shielded upgrade. If a wallet labels a FROST address "quantum recoverable," that refers to superseded hybrid support that is not now planned for deployment.
>
> Use the exact exit-capable wallet release that holds the group, check Zkool's current deprecation/support notice, and follow the [FROST & Threshold Custody exit checklist](../Zcash_Tech/FROST_Threshold_Custody.md). This guide is retained for background only; do not use it to create a new FROST group.

This guide provides a step by step walkthrough on how to perform multisig transactions using Zkool. It includes creating accounts, sending or receiving funds, and setting up distributed key generation (DKG) for multisig. Screenshots are included for each major step.

## Tutorial

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/eagkCIv3BlQ"
    title="Zkool Demo | The Successor to Ywallet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## 1. Creating an Account


1. Open the **Zkool app** and go to **New Account**.


![img1](/content-images/ee906e49-361a-49b6-9484-904897fe2e3f-074e400a9c.webp)

3. Enter an **Account Name** (eg Anabelle).  
   

![img2](/content-images/e9c325d3-8507-433a-a0c6-6e8c1ea2a254-a637810ed5.webp)


4. Optionally toggle **Use Internal Change** or **Restore Account** if needed.


5. After creation, the account will appear in your **Account List**.  


![img3](/content-images/c446cbca-fb3e-49b9-b1d4-fd727cd1b0fb-971cf76b33.webp)


## 2. Receiving Funds

Each account generates multiple address types:

**Unified Address**

**Orchard only Address**

**Sapling Address**
  
**Transparent Address**


Select the type you want to use and share it to receive funds.  


![img4](/content-images/c9de5dfe-e9d7-423d-8d90-35c1a08ffd5d-a0d6a4e7b7.webp)





## 3. Sending Funds

1. Go to the **Recipient** section.  


![img5](/content-images/9f3a03b9-dd56-450c-a8dc-4370f9289138-3217d846b7.webp)


3. Enter the **recipients address**.  

4. Specify the **amount** and optional **memo**.  

5. Review the transaction details and **confirm**.  


Once complete, the balance updates in your account list.  


![img6](/content-images/6e6da76b-cd18-4567-a5c0-74f07ddefc64-78dc3362dc.webp)


## 4. Performing Multisig Transactions: Setting Up Distributed Key Generation (Multisig)

Multisig in Zkool uses **Distributed Key Generation (DKG)** to ensure multiple participants control a shared account.



### Step 1: Initiate DKG
Choose a **Name** for the shared wallet (eg Anabelle).

Set the **Number of Participants**.
  
Choose your **Participant ID**.
  
Define the **Number of Signers Required (Threshold)**.
    
Select the **Funding Account**.
  

![img7](/content-images/8a90ca85-5439-4937-b16d-a570e69d55f0-1477202a57.webp)



### Step 2: Add Participant Addresses
- Enter each participants **Unified Address** (recommended).


**Note:** If you use an Orchard only or Sapling only address, the multisig will be limited to that pool only (Orchard or Sapling).  
This means the shared wallet cannot receive funds from other pools.  
For maximum compatibility and flexibility, always use **Unified Addresses**.  


### Step 3: Run DKG Rounds
Wait for all participants to exchange **round 1** and **round 2** packages.  


![img8](/content-images/cdaf6e00-3cb0-4774-8a96-5ded19bf31c4-b6bb50bbab.webp)



### Step 4: Finalize Shared Address
Once complete, a **shared address** is generated.  


![img9](/content-images/741d1bc6-0102-4e67-bb83-9a1c184bd747-a508ea0371.webp)



## Conclusion

Using Zkool, you can: create accounts, send and receive funds, and set up a **multisig wallet** using Distributed Key Generation. This ensures **enhanced security** and **collaborative and private fund management**.  

