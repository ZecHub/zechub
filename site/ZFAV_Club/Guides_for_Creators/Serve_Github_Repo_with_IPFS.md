<a href="https://github.com/Zechub/zechub/edit/main/site/ZFAV_Club/Guides_for_Creators/Serve_Github_Repo_with_IPFS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Serve GitHub Repo with IPFS

## Introduction

In this guide we learn how to create a git cloneable URL for your GitHub repository served using an IPFS CID. 

This is useful to ensure content availability regardless of geographic region, censorship resistance and as a persistent backup of valuable information!

Note: Data uploaded to IPFS is available to all network users. You may wish to locally encrypt personal/sensitive data.

## Install IPFS Kubo

Follow installation instructions provided [here](https://docs.ipfs.tech/install/command-line/#install-official-binary-distributions)

In this example we use Linux, other OS versions are available.

If the download from `dist.ipfs.tech` does not connect, use the [Kubo releases on GitHub](https://github.com/ipfs/kubo/releases/latest).

Check that the installation worked, then create your node's data folder. You do this once:

```bash
ipfs --version
ipfs init
```

If you already use IPFS Desktop, keep it open and skip `ipfs init` and `ipfs daemon`: it runs a node for you.

## Clone Repository

Make a bare clone of the repository you want to host. A bare clone holds only Git's own data, which is what `git clone` needs to read. A normal clone does not work here, because `ipfs add` skips its hidden `.git` folder.

```bash
git clone --bare https://github.com/zechub/zechub
cd zechub.git
git update-server-info
```

Optional: unpack Git's objects, so that IPFS can reuse unchanged ones when you add a newer copy later. For the ZecHub repository this makes about 112,000 small files and needs 1.6 GB instead of 579 MB.

```bash
mv objects/pack/*.pack . && git unpack-objects < *.pack && rm -f *.pack objects/pack/*
git update-server-info
```

## Add to IPFS

Still inside `zechub.git`, add the folder. The dot at the end means "this folder":

```bash
ipfs add -r .
```

The last line shows the CID of the whole repository, for example `added Qm... zechub.git`. Copy it. IPFS keeps its own copy of the files, so this needs the same disk space again.

So far the files are only on your computer. Start your node to share them, and keep it running:

```bash
ipfs daemon
```

Others can get the repository only while your node, or another node that pinned the CID, is online and reachable.

## Clone using IPFS

The person who wants the repository also installs Kubo, runs `ipfs init` once and starts `ipfs daemon`. In a second terminal, with your CID in place of `yourCID`:

```bash
git clone http://localhost:8080/ipfs/yourCID zechub-from-ipfs
```

Git prints a "redirecting" warning. That is normal. Public gateways are not a replacement: since August 2026 `ipfs.io` [limits traffic that does not come from a browser](https://blog.ipfs.tech/2026-08-beyond-sponsored-gateways/), and on 29 December 2026 it refused our `git clone` with error 429.

To help keep the repository online, run `ipfs pin add yourCID` while your node is running.

Final Note: The copy on IPFS does not follow the GitHub repository. For a newer version, go back to the parent folder (`cd ..`), rename or delete the old `zechub.git` folder, make a new bare clone and add it again. It gets a new CID.
