[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Namada_Protocol.md)

# Namada 协议

Namada 是一条为跨链、资产无关的隐私而构建的权益证明（proof-of-stake）Layer 1 blockchain。任何进入 Namada 的资产，无论是否为同质化资产，都可以通过一个共享的屏蔽池（shielded pool）转移，该 pool 使用了 Zcash 的 Sapling 设计的增强版本。

> **状态。** Namada 的主网于 2024 年 12 月上线。下文所述与 Zcash 的联盟最初是 2023 年提出的一项提案。ZEC–NAM 屏蔽空投在 2025 年和 2026 年的 Zcash Community Forum 讨论帖中仍在制定细节，Zcash–Namada 桥也尚未确认已上线。在依赖其中任何一项之前，请查看 [forum](https://forum.zcashcommunity.com) 和 [namada.net](https://namada.net/blog)。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Wg_WtPdBig0"
    title="Zcash Explained: Namada-Zcash Strategic Alliance"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 隐私如何运作

Namada 使用多资产屏蔽池（Multi-Asset Shielded Pool，MASP），这是 Zcash Sapling 电路的增强版本。每种受支持的资产，包括通过 ETH 桥接的 NFT、ATOM 和 NAM，都共享同一个屏蔽集，因此无论转移的是什么资产，屏蔽转账看起来都一样。

![Shielded Assets Transaction Diagram](/content-images/image-1-512c639d56.webp)

- **一个共享的集合。** 隐私不会在不同资产之间分割。交易量很小的代币与交易繁忙的代币享有同样的保护，而且用户越多，这个集合对所有人就越有利。
- **适用于所有代币的zk-SNARKs。** Namada 通过 zk-SNARKs 私密地转移原生和非原生、同质化和非同质化代币，就像 Zcash 为 ZEC 提供的功能一样。
- **屏蔽集奖励。** 更新后的 MASP 电路包含一个 Convert Circuit，用于奖励持有屏蔽资产的人。Namada 将屏蔽集视为非排他、反竞争的公共品，并以奖励的形式为隐私付费。

阅读 Namada 的 [协议介绍](https://namada.net/blog/what-is-namada)，了解更多信息。

## 连接到其他链

- **IBC。** Namada 可连接到任何支持跨链通信（Inter-Blockchain Communication）协议的快速最终确定链。
- **以太坊桥。** 无需信任的双向桥是协议本身的一部分，而非独立系统。Namada 验证者会在运行核心软件的同时运行该桥，并充当转入 Namada 的转账中继者。转往以太坊的转账则使用外部中继者，他们不承担验证或保护桥的责任。
- **安全性。** 该桥会对每个连接实施流量控制；错误的以太坊转账则会被视为违规行为，并可能导致罚没。

![Ethereum Bridge Diagram](/content-images/image-0fd8f754ba.webp)

## 速度和手续费

Namada 将快速生成证明与现代拜占庭容错（Byzantine Fault Tolerant，BFT）共识相结合。成本更低的证明让屏蔽转账能够快速验证，而 BFT 共识则确保最终性：交易一经确认便不可逆，从而消除双重支付或回滚的风险。项目方表示，这使手续费更低、确认速度更快。

## Namada 和 Zcash

在 [关于战略联盟的 RFC](https://namada.net/blog/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash) 中，Namada 团队提出了围绕这两种资产、两条链和两个社区开展的 3 项合作：

1. **设立拨款 pool**，为有利于 Zcash 和 Namada 的项目提供资金。
2. **向 ZEC 持有者空投 NAM。**
3. **在 Zcash 和 Namada 之间搭建一座尽量减少信任要求的桥。** ZEC 持有者（Zolders）随后可以在 Namada 上使用 ZEC，并通过该桥接入更广泛的 Cosmos 和以太坊生态系统。

![Namada-Zcash Strategic Alliance Diagram](/content-images/image-2-68804c60f3.webp)

相关讨论仍在 [Zcash Community Forum](https://forum.zcashcommunity.com/t/rfc-proposal-for-a-strategic-alliance-between-namada-and-zcash/44372) 上继续。

## 链接

- [Namada 官网](https://namada.net/)
- [Namada 博客](https://namada.net/blog)
- [Namada 文档](https://docs.namada.net/)
- [官方视频：Namada–Zcash战略联盟](https://www.youtube.com/watch?v=Wg_WtPdBig0)
