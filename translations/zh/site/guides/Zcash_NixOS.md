<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 在 NixOS 上运行 Zcash 服务 (zcash.nix)

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) 是一组面向 Zcash 节点堆栈的 Nix 软件包和 NixOS 模块，由 [Cypherpunk](https://cypherpunk.com/) 依据 MIT 许可证发布。每个软件包均从固定的上游标签或提交构建，每项服务均作为隔离的 systemd 单元运行。在 NixOS 上，运行一个全节点 [full node] 及其旁边的索引器，只需几行配置，而无需手动构建、创建用户账户和手写服务文件。

## TL;DR

* 一个 flake 可提供 `zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer 和 zpay，并从固定的 `x86_64-linux`、`aarch64-linux` 和 `aarch64-darwin` 源代码构建。
* 在 NixOS 上，`services.zcash.<service>.<name>` 声明一个实例：它拥有自己的 systemd 单元 `<service>-<name>`、自己的状态目录 `/var/lib/<service>-<name>`，以及自己的用户。Mainnet 和 Testnet 节点可以并行运行。
* 这些单元采用与 [强化的 Zebra 全节点](/guides/hardened-zebrad)指南相同类型的 systemd 沙箱隔离，并为每项服务编写一次。RPC 通过 cookie 身份验证保持在 localhost 上，而 `openFirewall` 仅开放点对点端口。
* 索引器可跟随同一主机上的节点：它会在节点的 RPC 响应后启动，并通过 systemd 读取节点的 cookie，因此两者仍使用独立用户。
* 可选的二进制缓存可节省数小时的编译时间。使用它意味着信任项目的 CI。不使用它时，所有内容均从源代码构建。

## 它打包了什么

截至 2026 年 11 月 18 日，版本固定在 `main` 上。项目会在上游发布版本时更新它们（仅在 11 月 17 日：Zebra 7.1.0、Zakura 1.8.9、Zinder 0.16.4），因此请查看 [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) 以获取当前固定版本。

| 软件包 | 它是什么 | 固定版本 | 二进制文件 |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) 全节点 | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundation 的 [Zebra](/zcash-tech/zebra-full-node) 节点 | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs 的索引器和轻钱包服务器 [light-wallet server] ([Zaino](/zcash-tech/zaino)) | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation 的 alpha 索引器 ([Zinder](/zcash-tech/zinder)) | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | 带有嵌入式 Zakura 节点的轻钱包服务器 | 不稳定快照（2026 年 11 月 17 日） | `ztreamerd` |
| `lightwalletd` | Go 轻客户端 [light client] 服务器 ([Lightwallet 节点](/zcash-tech/lightwallet-nodes)) | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | 一个 Rust 轻客户端服务器 | 0.2.0 | `lightwalletd-rs` |
| `zallet` | 用于替代 zcashd 钱包的 RPC 钱包 | 0.1.0-beta.3 | `zallet` |
| `zpay` | 用于 x402 和 MPP 的支付协调器 | 不稳定快照（2026 年 7 月 21 日） | `zpay-runtime`、`zspend-runtime` |

没有 zcashd 软件包：zcashd 已退役（参见 [全节点](/zcash-tech/full-nodes)）。

## 无需安装即可试用二进制文件

安装 Nix 后（已启用 flakes），任何软件包都可以直接从仓库运行：

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## 在 NixOS 上运行节点

将 flake 作为输入添加，并在系统 flake 中导入其模块：

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

一个 Zebra Mainnet 节点，其 RPC 位于 localhost：

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

这会创建单元 `zebra-mainnet`，其状态位于 `/var/lib/zebra-mainnet`。`settings` 会作为节点自身的 TOML 文件写出，因此 [Zebra 手册](https://zebra.zfnd.org)中的每个选项都能在此使用。Zakura 在 `services.zcash.zakura.<name>` 下的工作方式相同。若要在其旁运行 Testnet 节点，请使用 `settings.network.network = "Testnet"` 添加第二个实例，并设置不同的 RPC 端口。

`sudo systemctl status zebra-mainnet` 和 `journalctl -u zebra-mainnet -f` 会显示其正在执行的操作。

## 为轻钱包添加索引器

节点本身无法服务轻钱包（参见 [Lightwallet 节点](/zcash-tech/lightwallet-nodes)）。Zaino 可以跟随上述节点：

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

设置 `node` 后，Zaino 单元会在节点 RPC 响应后启动，在节点重启时重启，并使用节点的 RPC cookie 进行身份验证；systemd 会将该 cookie 作为凭据交付。lightwalletd 和 lightwalletd-rs 拥有各自的模块（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）。若没有 TLS 证书和密钥（`tls.certFile`、`tls.keyFile`），它们将无法构建。`insecureNoTLS` 开关存在，但其自身文档警告，钱包会通过该连接发送其 viewing key 查询模式，因此仅应在同一主机上位于终止 TLS 的反向代理之后，或在测试中使用它。

完整选项列表见 [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)。

## 值得了解的选项

* **`services.zcash.binaryCache.enable`** 将 `cypherpunktech.cachix.org` 添加为替代器。没有它时，仅编译 Zebra 就可能需要半小时或更久。该模块通过 `nix.settings` 添加它，因为 Nix 不信任的用户会静默忽略 flake 自身的 `nixConfig`。它默认关闭，因此导入该模块本身绝不会添加信任根。
* **`zakura.<name>.snapshot.enable`** 会恢复已发布的链状态快照，而非从创世区块同步。以这种方式恢复的节点信任快照发布者所提供的历史；从网络同步的节点会验证它。下载内容会在解压前放在状态目录旁，因此磁盘必须一次容纳两者。
* **`zakura.<name>.watchdog.enable`** 会重启正在运行但已停止跟随链的节点。它会轮询 `/ready` 健康端点，因此必须设置 `settings.health.listen_addr`；并且它仅在节点曾经就绪后才会采取操作，因此从创世区块同步的节点不会在循环中重启。`watchdog.stallAfter`（默认 1800 秒）设置 `/ready` 必须先失败多长时间。
* **`services.zcash.zallet.acceptBetaRisk`** 必须设置为 `true`，Zallet 模块才会开始构建。Zallet 是持有花费密钥的 beta 软件，上游建议不要将其用于大额资金。
* **`user`**：默认情况下，每个实例都作为 systemd `DynamicUser` 运行。仅当另一项服务必须读取实例文件时，才设置固定用户。
* 如果在 RPC 监听非回环地址时关闭 cookie 身份验证，构建会警告该 RPC 未经身份验证且可从网络访问。

## 强化措施涵盖的内容

每项服务共享一个强化块（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)），并附有解释每一行的注释。简而言之：服务只能写入其自身状态目录，`/home` 和 `/root` 不可见，它启动时没有任何能力且无法获取任何能力，内核可调参数、模块和日志均不可访问，并且它只能打开 IPv4 和 IPv6 套接字。每个模块也会在 CI 中的 VM 测试内启动。

## 你正在信任什么

项目的 [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) 对此说明得异常直接，在从中运行节点前值得阅读：

* **已固定，但未经审计。** 每个软件包固定一个标签或提交及其源代码树哈希，以及其供应商依赖项的哈希，因此被移动的标签或被修改的 tarball 会导致构建失败，而不是构建其他内容。打包过程不会审查上游代码。
* **存在时会检查已签名的上游标签。** 目前为 Zinder 和 lightwalletd-rs；其他上游会签署二进制文件或不签署任何内容，因此对它们而言，固定只能证明源代码在被固定后从未改变，而不能证明它来自维护者。
* **已知存在漏洞的依赖项会被列出，而不会被修补。** 每日 `cargo-audit` 和 `govulncheck` 运行会报告每个上游自身锁定文件中的安全通告。已接受的项目以及其原因和审查日期位于 [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)。
* **上游测试套件不会运行**（它们需要实时对等节点和链状态）。每个二进制文件运行一次，每个模块在 VM 中启动。
* **二进制缓存提供 CI 构建的内容。** 只有推送至 `main` 的 CI 可以写入；拉取请求和分支不能。缓存的二进制文件未必已经通过其冒烟测试。若要在不信任缓存的情况下检查一个文件，请在本地重新构建它（`nix build --rebuild`）并进行比较。
* **报告位置。** 打包问题应提交至 zcash.nix 仓库中的安全通告。Zebra、Zallet、Zaino 或其他已打包项目中的漏洞应上报至上游，而不是 zcash.nix。

## 常见错误

* **以为 `nixConfig` 会启用缓存。** 对于不受信任的 Nix 用户，`--accept-flake-config` 会被静默忽略，第一个迹象便是极其漫长的编译。请改用 `services.zcash.binaryCache.enable`（或你自己的 `nix.settings`）。
* **只运行节点，却期望轻钱包能够连接。** 在其旁添加 Zaino、Zinder 的 lightwalletd 适配器或 lightwalletd。
* **为修复连接问题而暴露 RPC。** 将 RPC 保持在 `127.0.0.1` 上，并在同一主机上运行索引器且设置 `node`。`openFirewall` 故意永不开放 RPC 端口。
* **没有健康地址便启用看门狗。** 在设置 `settings.health.listen_addr` 前，该模块会因错误而停止。
* **将固定版本视为推荐。** Zinder 是 alpha，Zallet 是 beta，而 Ztreamer 是未发布快照。固定版本使它们可复现，而非稳定。

## 相关页面

* [全节点](/zcash-tech/full-nodes) - 全节点的作用及可用实现
* [强化的 Zebra 全节点](/guides/hardened-zebrad) - 同类型的 systemd 沙箱，在 Ubuntu 上手动设置
* [Zakura 节点](/zcash-tech/zakura-node) - 第二个节点实现，从 Zebra 分叉而来
* [Zaino](/zcash-tech/zaino) 和 [Zinder](/zcash-tech/zinder) - zcash.nix 可在节点旁运行的索引器
* [Lightwallet 节点](/zcash-tech/lightwallet-nodes) - 轻钱包查询的服务器
* [迁移指南：从 zcashd 迁移至 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - 迁离已退役的 zcashd

## 我可以在哪里了解更多？

* [zcash.nix 位于 GitHub](https://github.com/cypherpunktech/zcash.nix) - README、CONTRIBUTING 和 SECURITY
* [所有 NixOS 选项](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS 手册：flakes 和模块](https://nixos.org/manual/nixos/stable/)
