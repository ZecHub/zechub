<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Arti_Tor.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Arti: The Next-Generation Tor Client in Rust

## TL;DR

* **Arti** is the Tor Project's rewrite of the Tor client in the **Rust** programming language. It is built to be embedded in other apps as a library.
* The current release is **Arti 2.9.0** (1 December 2026). Arti reached 2.0.0 on 2 February 2026, and the project now calls it a full-featured Tor client that is suitable for general client use.
* There are still **no official pre-built binaries**. You build Arti from source with `cargo build -p arti --locked --release`, which needs Rust 1.92 or newer.
* `arti proxy` opens a **SOCKS5 proxy on port 9150**, the same port Tor Browser uses.
* Zcash wallets already use it: `zcash_client_backend` has a Tor module built on Arti, and ZODL's wallet SDK turns it on for its Tor Protection setting.

## Core Explanation

### What Arti is

**Arti** is the Tor Project's project to build an embeddable, production-quality implementation of the **Tor** anonymity protocols in **Rust**. Rust enforces memory safety, and the Tor Project estimates that at least half of the security vulnerabilities it has tracked in the C implementation would have been impossible in Rust.

The C `tor` program was designed as a SOCKS proxy first, with app integration added later. Arti was designed from the start as a modular library (`arti-client`) that other applications can build in. The `arti` command-line program is a thin layer on top of that library.

### Current status

The latest release is **Arti 2.9.0**, published on 1 December 2026. Arti releases roughly once a month, so check the [changelog](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CHANGELOG.md) or [crates.io](https://crates.io/crates/arti) for the newest version.

* As a client, Arti supports all the relevant Tor security features and can connect to onion services.
* The team is now working on running Arti as a **relay** or **directory authority**. In 2.9.0, test networks can relay traffic through Arti.
* 2.9.0 also replaced the `bastet` directory authority with the new `sekhmet` authority. Older Arti builds carry outdated network information, which is one more reason to keep it up to date.
* The `arti` command line is not stable yet. `arti proxy` is the only subcommand that matters for most users. Run `arti help proxy` to see its options.

### Arti in Zcash wallets

A light wallet talks to a server for syncing and for sending transactions, and that server can see the wallet's IP address. Tor hides it.

The Rust library many Zcash wallets are built on, `zcash_client_backend`, has a [Tor module](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/tor/index.html) built on `arti-client`. The ZODL wallet SDK enables it, so ZODL can offer Tor without shipping a separate Tor app. Since version 3.20.0, ZODL for Android connects through its own private relays by default, and its **Tor Protection** toggle hides your IP address when you use public or manually chosen servers. See [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) for what a server can and cannot see.

### Installation of the Arti Client

Follow these steps to build **Arti** and run it as a SOCKS proxy on your own computer.

#### Step 1: Set up a Rust development environment

Arti currently needs **Rust 1.92** or newer (its minimum supported Rust version).

1. Install Rust with [rustup](https://rustup.rs/), following the instructions on the [Rust website](https://www.rust-lang.org/) for your operating system.
2. If you already have Rust, update it:

   ```sh
   rustup update stable
   ```

3. Check the version:

   ```sh
   rustc --version
   ```

**Windows users:** rustup also needs a C/C++ build environment, usually the **Visual Studio Build Tools**.

#### Step 2: Clone the Arti repository

The official source repository is on the Tor Project's [GitLab](https://gitlab.torproject.org/tpo/core/arti).

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

#### Step 3: Build the Arti binary

```sh
cargo build -p arti --locked --release
```

* `-p arti` builds only the `arti` program. A plain `cargo build` in the repository can also switch on experimental features through cargo feature unification, so the Arti team says to always use `-p arti` for real use.
* `--locked` uses the dependency versions pinned in Arti's `Cargo.lock`.
* `--release` makes an optimized build.

The binary is created at `target/release/arti`.

**Privacy note:** by default the compiler stores file paths in the binary it builds. If your path contains your username or something else sensitive, see Arti's [safer build guide](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/doc/safer-build.md).

#### Step 4: Run the Arti SOCKS proxy

```sh
./target/release/arti proxy -p 9150
```

This starts Arti as a **SOCKS5 proxy** on `localhost` port **9150**. Port 9150 is already the default, so `-p 9150` only makes it explicit. Use `-p` with another number to pick a different port.

To change other settings, Arti reads a TOML configuration file. On Linux it is `~/.config/arti/arti.toml`. The [example configuration](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/crates/arti/src/arti-example-config.toml) documents every option.

#### Step 5: Configure applications to use Arti

1. In your application's settings, find the **proxy settings**.
2. Set the **SOCKS5 proxy** to `localhost:9150`.

That application's traffic now goes through the **Tor network** using Arti. For anonymous web browsing, the Tor Project still recommends [Tor Browser](https://www.torproject.org/download/) over a regular browser pointed at a SOCKS port, because ordinary browsers leak a lot of identifying information. The [Arti README](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/crates/arti/README.md#using-arti-with-tor-browser) explains how to run Tor Browser on top of Arti.

#### How Arti fits in

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS Proxy] --(Tor Protocol)--> [Tor Network]
```

* The **application** connects to the **Arti SOCKS proxy** using the **SOCKS5** protocol.
* Arti builds circuits through the **Tor network**, so the destination sees a Tor exit relay instead of your IP address.

### Contributing to Arti

Arti's code lives in the [Arti GitLab repository](https://gitlab.torproject.org/tpo/core/arti).

1. **Fork** the repository on GitLab (this needs a GitLab account).
2. Link your fork to your local clone:

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   ```

   Replace `_name_` with your GitLab username.

3. **Push your changes** to your fork:

   ```sh
   git push _name_ main
   ```

4. **Open a Merge Request (MR)** from your fork on GitLab.

**Merge request guidelines** from Arti's [CONTRIBUTING.md](https://gitlab.torproject.org/tpo/core/arti/-/blob/main/CONTRIBUTING.md):

* The team prefers that you do not rebase and squash during review. Add new commits instead.
* If needed, use `fixup!` or `squash!` commits so they can be autosquashed later.

## Visual / Analogy

The original Tor client is like a reliable old car engine built before modern safety standards. It works, but small mistakes in its C code can turn into security holes. Arti is a new engine built with Rust, which is like building with parts that cannot be fitted the wrong way. Many of those mistakes become impossible.

Arti is also built to be dropped into other machines. A Zcash wallet can carry Arti inside it, the way a car carries its engine, instead of asking you to install and run a separate Tor app next to it.

## Common Mistakes

- **Looking for an official download.** The Tor Project does not publish official Arti binaries yet. Build from the official GitLab source, or use the Tor support built into your app.
- **Building without `-p arti`.** A plain `cargo build` can switch on experimental features. Use `cargo build -p arti --locked --release`.
- **Running Arti and Tor Browser on the same port.** Tor Browser's own Tor also listens on 9150. If Tor Browser is open, either point it at Arti as the Arti README describes, or start Arti on another port with `-p`.
- **Pointing a normal browser at Arti and calling it anonymous.** Ordinary browsers leak identifying information. Use Tor Browser for web browsing.
- **Following old version notes.** This page used to describe Arti 1.4.0. Arti is now in the 2.x series and changes monthly. Check the changelog before you rely on a feature.
- **Expecting Tor to hide on-chain activity.** Tor hides your IP address from the server. Transparent Zcash transactions are still public. See [Tor and I2P](/privacy-tools/tor-and-i2p).

## Related Pages

- [Tor and I2P](/privacy-tools/tor-and-i2p): how Tor and I2P work, and how to route a Zcash wallet through Tor.
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes): what a lightwallet server can see and how Tor changes it.
- [VPN and dVPN](/privacy-tools/vpn-and-dvpn): VPNs and decentralized VPNs compared with Tor.
- [Web Browsers](/privacy-tools/web-browsers): privacy-focused browsers, including Tor Browser.
- [Nym Mixnet Anonymity for Zcash](/privacy-tools/nym-zcash-anonymity): the Nym mixnet, another network-level privacy layer.
