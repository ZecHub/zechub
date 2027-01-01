# Ywallet FROST demo

> **Ywallet is no longer maintained.** Its developer has confirmed it will not be updated for Ironwood (NU6.3), so it can no longer follow the chain and the steps below cannot be completed on mainnet. This page is kept for reference. Zkool, from the same developer, is the maintained successor and has historically supported FROST multisig; that support must not be read as a recommendation to create or retain a FROST group.

> [!WARNING]
> **Do not create or keep a FROST deployment.** The [Zcash Foundation's 23 December 2026 advisory](https://zfnd.org/frost-on-zcash-stop-new-deployments-and-move-funds-out-of-frost-multisigs/) asks existing FROST multisig holders to migrate funds out now. FROST is not expected to be supported in the first post-quantum shielded upgrade. If a wallet labels a FROST address "quantum recoverable," that refers to superseded hybrid support that is not now planned for deployment.
>
> Ywallet cannot be used as an exit path on current mainnet. For an existing group, use the exact exit-capable wallet release that holds the funds, check that tool's own deprecation notice, and follow the [FROST & Threshold Custody exit checklist](../Zcash_Tech/FROST_Threshold_Custody.md) before sweeping.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/3IZgxDqQNbw"
    title="FROST + Ywallet Transaction Demo"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


## Compile FROST bins

[GitHub link](https://github.com/ZcashFoundation/frost-zcash-demo)

Use the above repo and follow directions on compiling: 

```bash
cargo build --bin trusted-dealer
cargo build --bin dkg
cargo build --bin coordinator
cargo build --bin participant
```

Bins will be the the target folder.

## Create FROST UA

`./generateFROST_UA.sh`



## Import UFVK into Ywallet

Accounts -> Click + and paste ufvk from step above

## Create a transaction with Ywallet

Paste in any UA and send a tx. Save the file.

## Start the FROST signing proceedure 

`./signFROST_tx.sh rawtxs/mytx signedtxs/mysignedtx`

first input is the location of the raw tx from the step above
second input is the location and name of the signed tx you want to broadcast
This is part where you tell FROST which transction you want everyone to sign

## Start Coordinator

`./runCoordinator.sh`

This coordinates each participants signature and creates a group signature

## Have each Participant sign for this transaction

```bash
./participantSign.sh key-package-1.json
./participantSign.sh key-package-2.json
```

## Finalize signed Transaction

In the coordinator window, copy the group signature that is output and paste it into the FROST signing window.
This will complete the FROST signing and output 'mysingedtx'


## Broadcast your Transaction with Ywallet

Click 'More' on bottom right side of Ywallet and find 'Broadcast'. Find 'mysignedtx' and click ok.

If everything works you will get a transaction ID :)
