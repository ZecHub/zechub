<a href="https://github.com/zechub/zechub/edit/main/site/guides/Crosslink_Feature_Net.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Join the Crosslink Feature Net

## TL;DR

- The Feature Net is Shielded Labs' public test network for [Crosslink](/zcash-tech/crosslink-protocol), the proposed finality layer that adds staking next to Zcash's proof-of-work.
- It runs on a test coin, cTAZ. Nothing you do on it moves or risks mainnet ZEC.
- One desktop app is the node, the miner, the wallet and the finalizer. It can mine cTAZ (off by default since version 22) and has a faucet button.
- Staking, unstaking and withdrawing only work during a "Staking Day", one day in every three. Miss it and you wait for the next one.
- To stake, you paste a finalizer's identity and click an amount. This guide uses ZecHub's finalizer as the example.
- Two RPC calls show where you stand: `wallet_staking_positions` and `get_tfl_recency_status`.

*First tested with Feature Net version 14 on Windows 11 (version 10.0.26200.9550), from 8 to 10 October 2026. The software is a prototype and changes with every release. If what you see differs from this page, trust your own run and please open a PR.*

**Update, 17 November 2026: version 14 can no longer join the Feature Net.** [Version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) (13 October) carried a network upgrade at PoW height 55,296. Starting with [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16), "each version stops running two weeks after it ships", and Shielded Labs plans a release every week. [Version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17) (5 November) carried another upgrade at PoW height 165,000. The newest release when this note was written is [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18) (17 November 2026): it cannot talk to version 17 nodes, carries a network upgrade at block 189,000, and stops running at block 212,568, about 30 November. Download the [latest release](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest), not version 14. The steps below were not re-run on it. Two known differences: file names have changed, and the staking RPC is now `wallet_staking_action` (see [One RPC name to watch](#one-rpc-name-to-watch)).

**Update, 30 December 2026, last changed 2 January 2027:** the newest release when this note was written is [version 23](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v23) (24 December), which stops running at block 340,834, about 7 January. Several steps below changed since version 14 and are corrected in place. The main ones: RPC calls now need a password, mining is off until you turn it on, a first start asks you to set up a wallet, and `secret.seed` has moved. Version 23 also needs one more step: add the slash rule to the app's [settings file](#the-settings-file), as its release notes describe. The notes say that without it, the node can't get past block 311,039. The network passed that block on 29 December. The rule burns nobody's stake, according to the same notes. On 29 and 30 December, these were tried with version 23 on Linux: the first start, the folders, the settings file, the mining switch, the RPC password, a full sync, a faucet request over RPC, getting past block 311,039 with the slash rule, stakes of 0.01 cTAZ on a Staking Day, over RPC and with the app's buttons, a stake over RPC outside a Staking Day (refused, as it should be), unstaking a bond over RPC on the day it was made (also refused), adding the slash rule to a node that had run without it, moving a wallet over from the Ubuntu builds of versions 14 and 17 to 19, and restoring a wallet from its seed phrase (without a network connection). On 2 January 2027, unstaking on a later Staking Day also worked, over RPC and with the app's button. Withdrawing was not tried. On 30 December, the Windows commands on this page that don't start the app, except the one that opens Notepad, were tried with the version 23 file on a clean Windows Server 2025 machine, in Windows PowerShell 5.1 and PowerShell 7: the checksum, the settings file's place and content, the password step and the RPC calls. The checksum command and the `curl` calls were tried the same way on an Intel Mac. A small test server answered the calls, not the app. Everything else about version 23 on Windows and macOS, starting the app included, comes from the release notes and source code.

## What the Feature Net is

Crosslink is a proposal, not part of Zcash today. Shielded Labs' [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) says it "would need to go through the standard Zcash governance process" before it could reach mainnet. The [Crosslink Protocol](/zcash-tech/crosslink-protocol) page explains the design.

To try the design with real users, Shielded Labs runs what it calls [incentivized feature nets](https://shieldedlabs.net/crosslink-incentivized-feature-nets/): "a series of incentivized testnets". Three roles exist on the network, and the desktop app can play all of them:

| Role | What it does |
|---|---|
| Miner | Produces proof-of-work blocks, as on Zcash today |
| Staker | Locks cTAZ in a delegation bond and points it at a finalizer |
| Finalizer | Votes to finalize blocks. Its voting power is the stake delegated to it |

The repository behind it opens with a disclaimer worth reading before you install anything: it "exists to prove ideas, not to demonstrate production engineering" and is "not production-ready code" ([README](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/README.md)). Run it on a machine where that is acceptable.

### What version 14 changed

[Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) came out on 1 October 2026. Its network starts as plain proof-of-work and turns Crosslink on in three steps ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L546-L555)):

| Block | What happens |
|---|---|
| 20,736 | Staking opens |
| 34,560 | The first roster of finalizers is taken from the stakes on chain |
| 36,288 | BFT finality starts, and staking rewards with it |

Staking rewards begin at the last of those blocks. A bond made earlier earns nothing until then ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-chain/src/parameters/network/subsidy.rs#L487-L508)).

The same release cut the active roster to the 12 finalizers with the most stake ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L884)) and, in the words of its release notes, gave them a commission: "10% of all PoS Rewards in a block go to these commissions, while 90% is distributed to all staking bonds".

### cTAZ and real ZEC

cTAZ ("Crosslink TAZ") is the Feature Net's test coin. You stake cTAZ, never ZEC.

Real ZEC enters only at the end. Shielded Labs has [set aside 500 ZEC](https://shieldedlabs.net/crosslink-incentivized-feature-nets/) for the feature nets, and the [release notes](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) say it is paid out "on a pro rata basis based only on the amount of cTAZ each participant earned through mining or staking". Two consequences:

- **Faucet coins do not count.** cTAZ you were given, by the faucet or by anyone else, earns nothing by sitting in your wallet. Only block rewards from mining and staking count.
- **Payouts are claimed, not automatic.** Shielded Labs announces each round in the [forum thread](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210). For Round 2 it asked participants to send their wallet's viewing key and a mainnet address by 4 October 2026 ([post 94](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210/94)). The network that version 14 runs on, the one this guide joins, was announced as Round 3 ([post 101](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210/101)). For Round 3, Shielded Labs asked for the viewing key of every wallet used and a mainnet Ironwood address by 31 December 2026, 23:59 UTC. The snapshot for that round is block 320,000, and payouts were planned for the first week of January 2027 ([post 137](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210/137)). On 18 December, Shielded Labs said Round 4 would launch in early January ([post 136](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210/136)). Check the end of the thread for anything announced since.

## Before you start

- **A computer you can leave running.** Version 14 had builds for Windows, macOS, Ubuntu and Arch Linux. Versions 17 to 23 have builds for Windows, macOS and Ubuntu. The version 23 file for macOS runs only on Macs with an M1 chip or later, not on Intel Macs. The version 23 file for Ubuntu starts on Ubuntu 24.04, but not on 22.04. This guide was run on Windows, on a PC with an Intel Core i5-8350U processor.
- **A Staking Day.** Check when the next one opens before you plan anything. [Staker Space's dashboard](https://crosslink.staker.space/) counts down to it.
- **Nothing else.** No ZEC, no account and no sign-up.

## Step 1: Download the app and check the file

1. Open the [latest release](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest) and scroll to **Assets**. This guide was run with the [version 14 release](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), which can no longer join the network.
2. Download the file for your system. On Windows it ends in `_win32.exe`: `zebrad_v14_win32.exe` in the run below, `zebra-crosslink_v23_win32.exe` for version 23. Use your own file's name and digest in the commands that follow. GitHub shows the digest with `sha256:` in front. Leave that part out.
3. Compare the file's SHA-256 with the digest GitHub shows beside that asset.

On Windows, open PowerShell and go to the folder with the download. If it is in Downloads, type `cd "$HOME\Downloads"`. Then run:

```powershell
Get-FileHash .\zebrad_v14_win32.exe -Algorithm SHA256 | Format-List
```

```text
Algorithm : SHA256
Hash      : 1D464E31CCC110E175D45E3EDC0B7FB0B9583ACC996E99F4398F390EC111297E
Path      : C:\crosslink\zebrad_v14_win32.exe
```

The digest GitHub shows for that file is `1d464e31ccc110e175d45e3edc0b7fb0b9583acc996e99f4398f390ec111297e`. Hex carries no case, so the capital letters above are fine. To let the shell compare instead of your eyes:

```powershell
$expected = "1d464e31ccc110e175d45e3edc0b7fb0b9583acc996e99f4398f390ec111297e"
$actual = (Get-FileHash .\zebrad_v14_win32.exe -Algorithm SHA256).Hash.ToLower()
if ($actual -eq $expected) { "OK" } else { "MISMATCH" }
```

```text
OK
```

On Ubuntu, open a terminal in the folder with the download:

```bash
sha256sum zebra-crosslink_v23_ubuntu
```

```text
1fa8884796e3c5adf529c8000ab95b84cd7b28eb7ceaf0d92db226bd376d00c8  zebra-crosslink_v23_ubuntu
```

On macOS, open Terminal and go to the folder with the download. If it is in Downloads, type `cd ~/Downloads`. Then run `shasum -a 256 zebra-crosslink_v23_macos` and compare the result with the digest GitHub shows for that file.

Know what this check is worth. The release carries no signature, so a matching hash tells you the download is complete and is the file GitHub is serving. It does not tell you who built it. [Verifying Zcash Releases](/guides/verifying-zcash-releases) explains the difference.

## Step 2: Start the node and let it sync

**Two things to do before the first start of version 23:**

- **Add the slash rule.** Create the [settings file](#the-settings-file) and paste in the rule from the [version 23 release notes](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v23), exactly as written.
- **Bring your old wallet along.** If you ran version 19 or older, read [Coming from version 19 or older](#coming-from-version-19-or-older) first.

Start the app from a terminal, so that its startup messages stay on screen. On Windows, use an ordinary PowerShell window in the folder with the download, not one opened with "Run as administrator": this is unsigned prototype software, and it does not need administrator rights.

```powershell
.\zebrad_v14_win32.exe
```

For version 23, the file is `zebra-crosslink_v23_win32.exe`. On Ubuntu, open a terminal in the folder with the download. Make the file executable once, then start it:

```bash
chmod +x zebra-crosslink_v23_ubuntu
./zebra-crosslink_v23_ubuntu
```

On macOS, run the same two commands in Terminal, with `zebra-crosslink_v23_macos` as the file name. If macOS refuses to open the file, the macOS help explains how to [allow it in Privacy & Security](https://support.apple.com/en-us/102445).

A window titled "Zcash Crosslink Visualizer" opens. In version 23, a first start shows **Set up your wallet**. Press **Generate new wallet**, or paste the 24-word seed phrase of a Crosslink test wallet you already have and press **Restore wallet**. Never use the phrase of a wallet that holds real ZEC. The button stays grey until the 24 words form a valid phrase. A restored wallet shows a zero balance until the app has synced and scanned the chain from the first block. Once it is set up, the wallet is on the left, with **Your Wallet** and **Faucet Wallet** tabs, the chain is drawn in the middle, and finalizers are listed on the right. The terminal keeps printing the node's log. Leave both open while you use the network.

The version 14 release notes link videos of the install on [Windows](https://www.youtube.com/watch?v=cO-5Oa4B1Tk), [macOS](https://www.youtube.com/watch?v=C5o5W2sRKVM) and [Linux](https://www.youtube.com/watch?v=i8AABDUS_iM).

The app keeps its data in a cache folder: `%LOCALAPPDATA%\zebra` on Windows, `~/.cache/zebra` on Linux and `~/Library/Caches/zebra` on macOS, according to the release notes.

**Keep the secret to yourself.** The app also keeps a file named `secret.seed`. Up to version 19, it is inside that cache folder. Since [version 20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20), it is in `%LOCALAPPDATA%\crosslink\crosslink_featurenet_20261001` on Windows, `~/.local/share/crosslink/crosslink_featurenet_20261001` on Linux and `~/Library/Application Support/crosslink/crosslink_featurenet_20261001` on macOS. The app creates it on first start; in version 23, that is when you set up the wallet ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/zebra-crosslink/zebrad/src/commands/start.rs#L341-L371)). It derives your wallet and your finalizer identity from it ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/commands/start.rs#L625-L626)). The app also has a **Copy Seed** button (in version 23, under **User**) that puts the same secret on your clipboard. Whoever has either controls your wallet. Never paste them into a chat, a forum post or a screenshot.

### Coming from version 19 or older

Close the old app and back up the old `secret.seed` first. For versions 17 to 19, it is in the folder `crosslink_featurenet_20260929_staking3d` inside the cache folder. The new version does not move it by itself. It normally refuses to start until you run `migrate-seed` once, as the [version 20 release notes](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20) describe. Run it in the folder with the new download. On Windows:

```powershell
.\zebra-crosslink_v23_win32.exe migrate-seed
```

On Ubuntu:

```bash
chmod +x zebra-crosslink_v23_ubuntu
./zebra-crosslink_v23_ubuntu migrate-seed
```

On macOS, run the same two commands with `zebra-crosslink_v23_macos` as the file name.

If you start the app with `-c` and a path, put the same `-c` and path before `migrate-seed`.

**The Ubuntu build of version 14 is different.** It used another folder, so version 23 starts with a new, empty wallet, and `migrate-seed` does not find your old seed. Before you start version 23 for the first time, copy the seed yourself:

```bash
mkdir -p ~/.local/share/crosslink/crosslink_featurenet_20261001
cp -n ~/.cache/zebra/crosslink_featurenet_20260929/secret.seed ~/.local/share/crosslink/crosslink_featurenet_20261001/
```

If you already started version 23, stop it and rename its new `crosslink_featurenet_20261001` folder in `~/.local/share/crosslink` first. Then run the two commands above and start version 23 again. Keep the renamed folder: it holds the new wallet's seed.

### The settings file

The release notes call the settings file `zebrad.toml`. Started without extra options, the app looks for a different name, `crosslink_s1_v2_zebrad.toml` ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/zebra-crosslink/zebrad/src/commands.rs#L36)). Create it if it is not there:

- Windows: `%LOCALAPPDATA%\crosslink_s1_v2_zebrad.toml`
- Linux: `~/.config/crosslink_s1_v2_zebrad.toml`
- macOS: `~/Library/Preferences/crosslink_s1_v2_zebrad.toml`

On Windows, this opens the file in Notepad, which offers to create it if it is missing:

```powershell
notepad "$env:LOCALAPPDATA\crosslink_s1_v2_zebrad.toml"
```

On Linux, this opens it in the terminal editor nano. Paste the text, press Ctrl+O and Enter to save, then Ctrl+X to close:

```bash
mkdir -p ~/.config
nano ~/.config/crosslink_s1_v2_zebrad.toml
```

On macOS, use `nano ~/Library/Preferences/crosslink_s1_v2_zebrad.toml` in Terminal. The keys are the same.

To use a file with another name or place, start the app with `-c` and its path. Restart the app after each change. At each start, the terminal prints "Using config file" with the path. If it prints "No config file provided", the app did not find your file.

**The slash rule.** The release notes say that without it, version 23 stops at block 311,039 and logs no error, but that the terminal prints a warning about every five minutes that the block at 311,040 "has been deferred". On 29 December, before that block, a version 23 node without the rule stopped following finality at BFT height 206,949. It still reached the newest block, and its window looked synced. Its terminal kept printing "BFT-Finality is falling behind the PoW chain". If the file already has a line `slashforks = []` or `hardforks = []`, delete that line before you paste the rule, or the app does not start. If the terminal says "unknown field" and a name, delete the line with that name too. Leave the rule in the file, unchanged, for as long as you run version 23.

### How to tell you are synced

The release notes say there is "no built-in monitoring for how close to the network tip you are synced". The app does show some of it: the **Network Info** drop-down at the top of the window has rows for PoW Height, Wallet Sync and Blocks Behind Known PoW ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-gui/src/ui.rs#L4362-L4373)). Blocks Behind Known PoW only says how far the wallet is behind your own node, not how far your node is behind the network. In version 23 the drop-down reads **Syncing to** and a block number while your node is behind, and **Network Info** once it has caught up. Compare your height with the one on [Staker Space](https://crosslink.staker.space/) or [ctaz.cash](https://ctaz.cash/).

The node also answers over RPC.

**Since [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17), every RPC call needs a password.** The node writes a new one to a file named `.cookie` in its cache folder at each start. On Windows, leave the app running and open a second PowerShell window for the calls. Run this there once, and again each time you restart the app or a call answers "unauthenticated method". The commands on this page then send the password themselves:

```powershell
$cookie = (Get-Content "$env:LOCALAPPDATA\zebra\.cookie" -Raw).Trim()
$basic = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes($cookie))
$PSDefaultParameterValues['Invoke-RestMethod:Headers'] = @{ Authorization = "Basic $basic" }
```

Use that window only for your own node, because `Invoke-RestMethod` now sends the password to every address you call. Never share the cookie: any program on your computer that has it can spend your node's wallet funds. For `curl`, see [On Linux and macOS](#on-linux-and-macos).

This call asks for the block height:

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"getblockcount","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  36490
}
```

In version 14, the RPC port `127.0.0.1:8232` is open by default and needs no password ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/config.rs#L333-L337)). It listens on your own machine only, and anything running on that machine can call it.

On this run the first sync, from block 0 to the tip at about block 28,400, took roughly 50 minutes. By late December 2026 the chain was more than ten times as long: on 29 December, version 23 took about eight hours to reach the tip at block 310,785. Start well before the Staking Day you want.

**After a restart your balance reads zero for a while.** Each time the app starts, it rebuilds the wallet from `secret.seed` and scans the chain again from block 0 ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3609-L3623)). Until the scan reaches your transactions, your balance and your stake show as 0. On this run, with about 36,000 blocks, they were back about 15 minutes after a restart. With version 23 on 30 December, at about 312,700 blocks, it took about 95 minutes after one start and 54 minutes after another on the test machine, where the app ran at low priority. The node itself was back at the newest block within two minutes, so go by Wallet Sync under Network Info, not by the block height. Until the scan reaches your coins, the Stake window keeps every amount grey and says "Insufficient funds. Try the faucet!". Don't stake before Wallet Sync is complete: your coins can show up before a stake you already made, so it can look as if you have not staked yet. If you restart on a Staking Day, leave a few hours before it ends. The faucet's wallet is rescanned the same way ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3588)), and during the scan the Faucet Wallet tab showed a very large balance. Ignore both until Wallet Sync is complete.

## Step 3: Get some cTAZ

### Mine it

**Since [version 22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22), mining is off by default.** To turn it on, click **MINING** in the box above the chain, at the top of the window. A tick shows that it is on, and a second click stops it. The app forgets this switch when you close it. To start with mining on every time, wait until the first sync is complete. Then open the [settings file](#the-settings-file) and add two lines below the slash rule: `[mining]`, and under it `internal_miner = true`. If the file already has a `[mining]` section, change the value there instead. Or, for one run only, type this in the PowerShell window where you start the app, before you start it:

```powershell
$env:ZEBRA_MINING__INTERNAL_MINER = "true"
```

The app then mines on your CPU to your own wallet. In version 14, it did so without this setting. Let the app sync before you turn mining on. Version 23 does not wait for the sync ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/zebra-crosslink/zebra-rpc/src/methods/types/get_block_template.rs#L880-L882)): in a test without a network connection, it mined a chain of its own. Mined coins go to a transparent address of your own wallet ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/commands/start.rs#L349-L355)).

Whether it finds a block is another matter. The notes warn that "you may be out-competed by others mining more quickly, so there is no guarantee of success". By default the built-in miner uses a single CPU thread ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/config/mining.rs#L97-L100)).

To use more threads, set an environment variable in the same PowerShell window before you start the app ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebrad/src/config.rs#L109-L128)). This run used four:

```powershell
$env:ZEBRA_MINING__INTERNAL_MINER_THREADS = "4"
.\zebrad_v14_win32.exe
```

`zebrad_v14_win32.exe` is the file of that run. Use the name of the file you downloaded. On Linux and macOS, once the first sync is complete, put the variables in front of the start command, for example `ZEBRA_MINING__INTERNAL_MINER=true ZEBRA_MINING__INTERNAL_MINER_THREADS=4 ./zebra-crosslink_v23_ubuntu`.

PowerShell variables last only as long as that window. With four threads set, Windows' processor counter showed the node using four to five processors' worth of time, in percent of one logical processor:

```powershell
(Get-Counter '\Process(zebrad_v14_win32)\% Processor Time' -SampleInterval 2 -MaxSamples 3).CounterSamples.CookedValue
```

```text
506.362346582771
509.688760671639
505.957457577538
```

The result: an Intel Core i5-8350U mining on four threads, from early on 8 October to the afternoon of 9 October, found no block.

### Or use the faucet

The app has a **Receive cTAZ** button at the bottom right. In the version 14 source, one press sends 0.5 cTAZ from the faucet's wallet to yours ([amount](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3073), [send](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L5018-L5021)). The faucet is a single wallet that every copy of the app carries ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3579-L3583)), and the **Faucet Wallet** tab shows its balance.

The button is switched off unless the faucet has more than 5.01 cTAZ in shielded coins ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-gui/src/ui.rs#L3975-L3989)). The tab counts the faucet's mined coins too, and those are shielded only in lots of exactly 10 cTAZ plus a fee ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L4880-L4884)), so the tab can show plenty while the button stays grey. On this run it stayed grey on 8 and 9 October, with "The faucet is mining more funds." when hovered, while the tab showed 14.74695 cTAZ.

**When the button is grey, ask your own node.** The node has a faucet request method, `requestfaucetdonation` ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L314-L315)), which does not apply the button's 5.01 cTAZ rule. Put your own address in place of `YOUR_ADDRESS` (it is the `address` field of `wallet_spendable_funds`, below):

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"requestfaucetdonation","params":[{"address":"YOUR_ADDRESS"}],"id":1}' | ConvertTo-Json -Depth 20
```

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "amount":  50000000
               }
}
```

That reply means the request was queued, not that it was sent. On this run the faucet's 0.5 cTAZ was mined at block 33,306 and was spendable at block 33,322. In version 23, a request that can't be paid at that moment, for example because your wallet is still syncing, is dropped, and the reply does not tell you ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/wallet/src/lib.rs#L5606-L5624)). If nothing has arrived after about 20 blocks, ask again. Until then, ask once: the faucet is shared, and a second request for the same address is refused while the first is pending ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L3553)). A payment can also be refused when the app sends it. On 29 December, the first request was never paid, and the terminal showed `wallet.transaction_send_failed` with "double-spend". A second request, about 20 blocks later, was mined at block 310,814 and was spendable at block 310,816.

### Or ask another participant

Anyone on the network can send you cTAZ with the app's **Send** button. On this run another participant sent 31 cTAZ. It arrived as "Received" with the note "send from user wallet", which is the note the app's own Send attaches ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L5036)). Ask in the [forum thread](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210), and give only your address.

Faucet coins and gifts are enough to learn staking. They do not count toward ZEC rewards.

### Check what you can spend

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"wallet_spendable_funds","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

This was the reply once the faucet's 0.5 cTAZ had arrived, with the address shortened:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "address":  "utest1vqszm53j...mqmdj",
                   "committed_zats":  0,
                   "pending_zats":  0,
                   "spendable_zats":  50000000,
                   "tip_height":  33322,
                   "unshielded_zats":  0
               }
}
```

Amounts are in zatoshis: 100,000,000 make one cTAZ. Shielded coins need 3 confirmations before they count as spendable ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L621-L634)). Coins from the faucet and from other participants land in `spendable_zats`. Mined coins are transparent, so they first land in `unshielded_zats` ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/wallet/src/lib.rs#L4659)). Version 23 then shields them for you once they add up to 0.1 cTAZ ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/wallet/src/lib.rs#L333-L347)).

One block after the second stake on this run, the rest of the balance showed under `pending_zats`. A few blocks later it was spendable again.

## Step 4: Stake to a finalizer

### Wait for a Staking Day

Staking, unstaking and withdrawing are only accepted while

```text
block height mod 10,368 < 3,456
```

which is a window of 3,456 blocks at the start of every 10,368. At the network's 25-second block target that is one day in every three ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/transaction/mod.rs#L1540-L1547)). The first windows of version 14 open at blocks 20,736, 31,104, 41,472 and 51,840. After 30 December, the next two open at blocks 321,408 and 331,776. Both come after the Round 3 snapshot at block 320,000.

According to the release notes, the app announces the start and end of each Staking Day. In version 23, the announcement follows the last final block, so it can come late, or not at all, when finality is behind ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/zebra-gui/src/lib.rs#L1635-L1650)). The stake buttons follow the newest block. On this run its block list showed a red "* STAKING DAY END *" line between blocks 34,559 and 34,560.

**The release notes say two things.** Their list of changes gives "~1 day for Staking Day and ~3 days for the Staking Cycle", which matches the code. Further down, a section carried over from Season 1 still says a Staking Day begins every 150 blocks and lasts 70. Go by the first. The end line above sits where the first rule closes the window (34,560 mod 10,368 = 3,456); under the second rule block 34,560 would fall inside a window.

### Pick a finalizer

A finalizer is named by its identity, a string that starts with `zfinv1`. ZecHub publishes the identity of the finalizer it runs in [`zechub_validator_crosslink.json`](https://github.com/ZecHub/zechub/blob/main/zechub_validator_crosslink.json):

```text
zfinv1j65qJgeSId7ssZk6a71NvQG2KjD5hfJCYxWkCSPvQSmwibffVw52UYU72wKbrEL0-cw-C4PQoO5IlLgbsgA3q_Gf1mzYIKcnixNP9XXVgphIDuLI6RBMhjFfYWyzp4YN
```

Copy an identity from a source you trust. According to the release notes, the app also lists finalizers in its right-hand panel, with a copy icon to the left of each.

After you stake, the RPC groups your bonds under a hex key instead of the finalizer's identity. For ZecHub's finalizer that key is `2941ef23...266aae8f`. The wallet history showed the same key in version 14; version 23 shows a shortened identity there ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/zebra-gui/src/ui.rs#L1586-L1622)).

Choose a finalizer you trust. The design has no automatic slashing, but it allows "a user-coordinated hard fork that burns all stake delegated to a named finalizer" ([Crosslink book, design overview](https://shieldedlabs.github.io/crosslink_book/branches/main/crosslink-design-overview-20260914.html)).

The choice also decides who votes: only the 12 finalizers with the most stake, the roster, do. Since block 55,296, a tenth of each block's staking reward goes to those 12, in proportion to their stake. The other nine tenths go to all active bonds, whichever finalizer they back, and to rewards the 12 have earned but not taken out. Each gets a share in proportion to its size ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/zebra-crosslink/zebra-state/src/service.rs#L2342-L2440)).

### Stake

1. Copy the finalizer identity.
2. On the **Your Wallet** tab, press **Stake**.
3. Press **Paste Identity**. The line above the button changes to the first and last characters of the identity, `[zfinv1j6..YWyzp4YN]` for ZecHub's. Check it before you go on.
4. Click an amount. Amounts come in fixed steps, the smallest is 0.01 cTAZ, and only the amounts you can pay now, with the fee, are lit. Outside a Staking Day, none are lit. In version 23 the buttons read **Stake 0.01 cTAZ**, **Stake 0.1 cTAZ** and so on, up to 10000 cTAZ.

**Nothing asks you to confirm, and nothing seems to happen.** On this run, in the tester's words: "I clicked it once and nothing happened, it just turned grey and lit up back." The stake had gone through. The wallet history showed "Staked @ 33334 to 2941ef23..266aae8f", the fee was 0.00015 cTAZ, and the wallet showed 0.010 cTAZ Staked. A second stake a few minutes later made a second bond, at block 33,348. In version 23 on 30 December, the amounts lit up again about a minute after the click, but the balance and the stake stayed the same for about three minutes. The bond was listed almost five minutes after the click. In two more tests that day, a second click made while the amounts were lit again and the balance had not changed yet did nothing: each time there was only one new bond. A later second click was not tested on version 23, so click only once.

Each stake creates its own delegation bond. The fixed amounts and the Staking Day both exist for privacy: they make one person's stake harder to tell from another's.

## Step 5: Check your position

### Your bonds

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"wallet_staking_positions","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

This was the reply at block 36,490, two days after staking:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "active":  {
                                  "2941ef2309a4156342f285f9302ab601bd4dbd6b3a99b1ecde219207266aae8f":  [
                                                                                                           {
                                                                                                               "create_height":  33334,
                                                                                                               "create_txid":  "6824b24834eb8ca13befb3a817765e512fd25132166f0b38ad096503c4fc5a35",
                                                                                                               "initial_val":  1000000,
                                                                                                               "latest_val":  1003451,
                                                                                                               "pk":  "128a0ae7fef05e338d6b613939a45cb7773d8e9c98915cadef6fffa898f4e28d"
                                                                                                           },
                                                                                                           {
                                                                                                               "create_height":  33348,
                                                                                                               "create_txid":  "f4d932738ef4104b8663f21e5666e60a0236b117a7883391e9870a0029d25ba2",
                                                                                                               "initial_val":  1000000,
                                                                                                               "latest_val":  1003451,
                                                                                                               "pk":  "f113e0c15eaf6e89621314d88ed15d9fb035a5afeee4606af7173f9d60c48c0c"
                                                                                                           }
                                                                                                       ]
                              },
                   "withdrawable":  [

                                    ]
               }
}
```

The call takes no parameters. It returns your active bonds, grouped under the key of the finalizer each one backs, and, under `withdrawable`, the bonds you have unstaked. In version 23, a bond is listed there as soon as its unstaking is in a block, but it can only be withdrawn on a later Staking Day. Each bond shows the amount staked (`initial_val`), its value now (`latest_val`), and the transaction and block height that created it. Rewards are added to the bond itself: by block 36,490 each bond of 1,000,000 zatoshis had grown to 1,003,451.

**In version 14, the Edit Stake window showed each bond ten times too large.** On this run each 0.01 cTAZ bond read 0.100 cTAZ on its own row, and 0.1003536 cTAZ once rewards had started, while the totals above the rows (0.020 cTAZ, later 0.02007 cTAZ) agreed with the RPC. Version 23 fixes this ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/zebra-gui/src/ui.rs#L1450-L1454)): on 30 December, a bond of 0.01 cTAZ read 0.010 cTAZ. If the numbers still differ, go by the totals and the RPC.

The same window put a warning triangle next to the finalizer, before and after finality started. In the source, the triangle means your app does not count that finalizer as online, and an online one gets a Wi-Fi icon instead ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-gui/src/ui.rs#L2646-L2648)). The bonds earned rewards all the same.

### The finalizers

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:8232 -Method Post -ContentType 'application/json' -Body '{"jsonrpc":"2.0","method":"get_tfl_recency_status","params":[],"id":1}' | ConvertTo-Json -Depth 20
```

According to the release notes, this reports where your node is in the voting process and, for each finalizer, when your node last heard from it and how it has been voting.

Before block 36,288 every field is zero and the list is empty. This was the reply at block 33,354:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "now_utc":  0,
                   "my_height":  0,
                   "my_round":  0,
                   "my_step":  0,
                   "my_locked_round":  0,
                   "my_valid_round":  0,
                   "finalizer_statuses":  [

                                          ]
               }
}
```

After finality starts, the list holds the finalizers on the roster. At block 36,490 it held 12, ZecHub's `2941ef23...` among them, which matches the roster limit of 12. This is the start of that reply, cut after the first entry:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "result":  {
                   "now_utc":  1791628531,
                   "my_height":  8,
                   "my_round":  0,
                   "my_step":  0,
                   "my_locked_round":  -1,
                   "my_valid_round":  -1,
                   "finalizer_statuses":  [
                                              [
                                                  "8239a79bc2f224f9f2a276a1050ec9945866253be7da4bdf27c4186c8e588dee",
                                                  {
                                                      "no_yes_votes_in_my_height":  [
                                                                                        [
                                                                                            0,
                                                                                            0
                                                                                        ],
                                                                                        [
                                                                                            0,
                                                                                            0
                                                                                        ]
                                                                                    ],
                                                      "highest_round_vote":  0,
                                                      "last_seen_new_info_utc":  0,
                                                      "last_direct_connection_utc":  null
                                                  }
                                              ],
```

A few minutes later the app's right-hand panel showed "Finalizers (23)".

### On Linux and macOS

The [source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L602-L610) gives the call in `curl` form. Change the method name for the other calls. For `requestfaucetdonation`, also fill in `params` as shown [above](#or-use-the-faucet). Since version 17, every call also needs the `--user` line. Leave the app running and type the command in a second terminal window. On macOS, put `~/Library/Caches/zebra/.cookie` in place of `~/.cache/zebra/.cookie`. If `curl` asks for a password, there is no file at the path you gave. This form was run on Linux with version 23:

```bash
curl --user "$(cat ~/.cache/zebra/.cookie)" \
-X POST -H "Content-Type: application/json" -d \
'{ "jsonrpc": "2.0", "method": "get_tfl_recency_status", "params": [], "id": 1 }' \
http://127.0.0.1:8232
```

On Linux, the version 14 release notes say you probably need `xclip` installed before copy and paste work in the app.

### One RPC name to watch

The version 14 release notes describe a staking call named `wallet_staking_action` that takes an object. The version 14 source code has no method of that name, and on this run the node answered:

```text
{
    "jsonrpc":  "2.0",
    "id":  1,
    "error":  {
                  "code":  -32601,
                  "message":  "Method not found"
              }
}
```

The staking method it registers is [`staking_command`](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-rpc/src/methods.rs#L418-L420), which takes one string holding the request as JSON, with the finalizer given by its `zfinv1` identity ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-crosslink/src/lib.rs#L750-L760)). It was not tried for this guide.

**Changed after version 14.** From version 15 on, the node registers `wallet_staking_action` and no longer has `staking_command` ([version 18 source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v18/zebra-crosslink/zebra-rpc/src/methods.rs#L620-L622)). It takes one object with exactly one of four shapes, `CreateNewDelegationBond`, `RetargetDelegationBond`, `BeginDelegationUnbonding` or `WithdrawDelegationBond`, and the finalizer is given as a 64-character hex key ([version 15 release notes](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15)). From block 189,000, each staking action also names the bond's current version, so an action built against an out-of-date bond is refused and wallets must run version 18 ([version 18 release notes](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)). In version 23, there is a fifth shape, `ConvertFinalizerRewardToDelegationBond`, and the finalizer is given by its `zfinv1` identity again; a hex key is refused ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/librustzcash/zcash_primitives/src/transaction/mod.rs#L2115-L2127)). To stake 0.01 cTAZ, `params` is `[{"CreateNewDelegationBond":{"amount_zats":1000000,"target_finalizer":"YOUR_FINALIZER_IDENTITY"}}]`. Put the finalizer's `zfinv1` identity in place of `YOUR_FINALIZER_IDENTITY`. For this guide, `CreateNewDelegationBond` and `BeginDelegationUnbonding` were tried on version 23. `BeginDelegationUnbonding` was refused on the day the bond was made and worked on the next Staking Day. The answer took about ten minutes. For this call, `params` is `[{"BeginDelegationUnbonding":{"bond_key":"YOUR_BOND_KEY"}}]`. Put the bond's `pk` from `wallet_staking_positions` in place of `YOUR_BOND_KEY`. On a Staking Day, with a `zfinv1` identity, `CreateNewDelegationBond` made a bond of 0.01 cTAZ, and the answer took four minutes. Outside a Staking Day, it was refused, as it should be. In that case, the terminal showed "staking action outside staking window" almost four minutes after the call, which had given up after three.

If you set a time limit, make it at least fifteen minutes. Before you send a stake, call `wallet_spendable_funds` and write down `spendable_zats` and `pending_zats`. If the call ends without an answer, call `getblockcount` and write down the height. The check below needs these numbers. A stake can still go through after your call has ended, so don't send it again straight away. On 30 December, one call was cut off after 90 seconds. For about two more minutes, `committed_zats` was 0, the balance was unchanged and no new bond was listed, but the stake went through. If you restarted the app after the call, first wait until Wallet Sync is complete. Then call `wallet_spendable_funds` until its `tip_height` is at least 10 blocks above the block height at which your call ended. Send the stake again only if `committed_zats` is then 0, `spendable_zats` and `pending_zats` together are no lower than before the first call, and the wallet history shows no new stake. In the test with the call cut off after 90 seconds, this check rightly said not to send the stake again. In another test, the call was cut off after two seconds. That stake was never sent, the check said to send it again, and the second call made one bond.

## Unstake and withdraw

A bond cannot be undone the day it is made. It takes three Staking Days from start to finish: stake in one, unstake in a later one, withdraw in a third. That takes at least five days, so you may have to update the app before you can withdraw. The release notes add that one bond cannot take two staking actions in the same Staking Day. On 30 December, version 23 refused to unstake a bond made earlier that day: "staking action delay not met", with a required delay of 3457 blocks. The RPC answer gives this message as a list of numbers. The terminal shows it as text. On the next Staking Day, the same bond could be unstaked.

*Unstaking was done this way with version 23 on Linux on 2 January 2027. Withdrawing has not been completed for this guide. The steps for withdrawing come from the version 14 release notes and the version 23 source code.* To unstake, press **Edit Stake**, click the finalizer under Staked Bonds to show its bonds, and click the chain-link icon next to a bond. On a Staking Day the icon is lit even for a bond made that day, which can't be unstaked yet. There is no confirmation step. Click once: users of version 21 reported that nothing seemed to happen ([#536](https://github.com/ShieldedLabs/crosslink_monolith/issues/536), [#545](https://github.com/ShieldedLabs/crosslink_monolith/issues/545)), so check the wallet history after a few minutes instead of clicking again. To withdraw on a later Staking Day, press **Edit Stake**, choose a bond from the Withdrawable Bonds list and click the money icon. In version 23, a lock icon means the bond can't be withdrawn yet, and the line under it says which block it waits for ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v23/zebra-gui/src/ui.rs#L2862-L2925)). Moving a bond to a different finalizer, which the notes call retargeting, is allowed at any time.

## Where to watch the network

The [Crosslink tab on ZecHub Tools](https://zechub.wiki/tools?tool=crosslink) collects the tools in one place, under a notice that reads "Staking on this network does not move ZEC":

- Hosted, with no node needed: [Staker Space](https://crosslink.staker.space/), a "live dashboard for the current cTAZ testnet" with the height, miners, solution rate, Staking Day countdown and finality, and [ctaz.cash](https://ctaz.cash/), with mining production, the finalizer roster, peers and staking-address name claims.
- On your own machine: `zcash-explorer`, whose `/live/crosslink` page shows activation, finality lag, the roster and staking positions, and `crosslink_indexer`, an SQLite index of a Crosslink node.

## Common mistakes

**Planning around the clock instead of the block height.** Staking Days are counted in blocks. Watch a dashboard's countdown, not the calendar.

**Staking in the last minutes of the window.** The rule is checked against the block that includes your transaction ([source](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/zebra-crosslink/zebra-consensus/src/transaction.rs#L941-L953)), so the stake has to be mined before the window closes, not just sent.

**Expecting to mine your stake.** A four-thread CPU miner on an Intel Core i5-8350U found no block between 8 and 9 October. Get your first cTAZ from the faucet or from another participant.

**Clicking again because nothing seemed to happen.** A second click can make a second bond, as it did on version 14. In version 23, a stake can take several minutes to show, even though the buttons are lit again. Wait fifteen minutes, then check the wallet history. `wallet_staking_positions` lists a bond only once it is in a block. When you unstake, the chain-link icon also stays lit after the click. Look for "Unstaking..." in the wallet history instead.

**Panicking after a restart.** Your balance and stake read zero until the wallet has rescanned. Wait for Wallet Sync to finish.

**Being stuck at block 311,039.** The slash rule is missing from the settings file. Stop the app, add the rule and start it again. On a node that had not reached that block yet, this worked: its finality caught up in 19 minutes, without a new sync. Until then, the terminal can still print "BFT-Finality is falling behind the PoW chain". It was not tried on a node already stuck there. If the terminal says "Nothing of this node's state is changed" after you add the rule, stop the app and open the folder "crosslink_featurenet_20261001" inside the cache folder. Delete the folders "state" and "non_finalized_state" there, then start it again. It then syncs from the beginning. Don't delete "secret.seed", or a "state" folder directly in the cache folder: that one belongs to an ordinary Zebra node.

**Treating cTAZ as play money, or the secret as harmless.** cTAZ is a test coin, but the cTAZ you earn decides your share of real ZEC. Guard `secret.seed` as you would a wallet.

**Reading old instructions.** The release notes carry text from earlier seasons next to the new rules. Where they disagree with what your node does, your node is right.

## Related pages

- [Crosslink Protocol](/zcash-tech/crosslink-protocol) - the design this network tests
- [Shielded Labs](/zcash-organizations/shielded-labs) - the team behind Crosslink
- [Verifying Zcash Releases](/guides/verifying-zcash-releases) - what a checksum does and does not prove
- [Zebra Full Node](/zcash-tech/zebra-full-node) - the node the Feature Net app is built on
- [Zcash Testnet](/using-zcash/testnet) - the ordinary Zcash test network, which is a different network

## Sources

- [Version 14 release notes](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14), Shielded Labs, 1 October 2026
- [Crosslink: Incentivized Feature Nets](https://shieldedlabs.net/crosslink-incentivized-feature-nets/), Shielded Labs, 2 April 2026
- [Crosslink: Incentivized Feature Net](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210), Zcash Community Forum
- [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/), Shielded Labs
- [The Crosslink book](https://shieldedlabs.github.io/crosslink_book/), Shielded Labs

---

*Except where the page says otherwise, the steps were run with Feature Net version 14 on Windows 11 (version 10.0.26200.9550), from 8 to 10 October 2026. The update of 30 December 2026 at the top says what was tried with version 23. A statement that cites the release notes or the source code is taken from them.*
