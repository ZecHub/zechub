<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Halo

Halo是一种证明计算正确完成的方法，无需揭示计算背后的数据，也不需要通过秘密仪式来设置系统。Sean Bowe在Electric Coin Company发现了它，而它的生产级实现Halo 2，是Zcash的Orchard屏蔽池所用的证明系统。

## 简要概述

- Halo是一种零知识证明系统（zero-knowledge proof system，zk-SNARK），无需可信设置，并支持递归。
- Sean Bowe发现了它（[Halo论文](https://eprint.iacr.org/2019/1021.pdf)）；Halo 2 是其Rust实现。
- Zcash在Orchard pool 中使用Halo 2，该 pool 于 2022 年 5 月 31 日通过NU5启用（自Ironwood起仅可支出，NU6.3）。
- 采用[MIT和Apache 2.0](https://github.com/zcash/halo2#readme)开源。

## 2026 年发生的事件

Halo 2 在 2026 年首次遭遇严重安全事件。5 月 29 日，研究人员在Orchard电路中发现了一个健全性漏洞：执行可变基标量乘法的 gadget 中缺少一项约束（CVE-2026-54496）。理论上，不诚实的证明者可以利用该漏洞伪造看似有效的证明，从而在Orchard pool 中创建或盗取价值。这个漏洞从NU5于 2022 年启用起便一直存在。没有证据表明该漏洞曾遭到利用。

- **6 月 2 日：**紧急软分叉暂停了Orchard交易。
- **6 月 3 日：**[NU6.2](/zcash-tech/nu6-2)修复了电路（`halo2_gadgets` 0.5.0 和`orchard` 0.14.0），并重新启用了Orchard。
- **7 月 28 日：**[Ironwood（NU6.3）](/zcash-tech/ironwood)新增了一个 pool，Orchard则改为仅可支出。

已发布的安全公告描述了某个电路 gadget 中缺少约束的问题。公告还指出，turnstile 限制了损失范围，因为它限制了可以从一个 pool 中转出的价值。2026 年 7 月，zkSecurity 发布了[针对修复后代码的审计](https://reports.zksecurity.xyz/reports/zcash-orchard/)（orchard 0.14.0 和 halo2_gadgets 0.5.0），该审计由Tachyon Foundation 委托进行；报告指出，其发现的问题不会影响已部署的Orchard协议的安全性。

## Halo为何重要

### 无需可信设置

早期的Zcash pool 使用的证明系统（Sprout采用BCTV14，Sapling采用 Groth16）需要通过一次性仪式生成公共参数。如果那些参数背后的秘密，也就是"有毒废料"，曾被保留下来，就有人可能伪造证明。这些仪式都经过谨慎安排，但仍然要求所有人相信秘密已被销毁。

Halo省去了这一步。它不需要仪式，也不涉及秘密，因此无需销毁任何东西，后续升级也没有重复这一风险。

### 递归

递归证明组合意味着一个证明可以为其他证明背书，因此大量经过验证的工作可以压缩成一个小型证明，而且验证起来很快。在Halo出现之前，这需要可信设置或大量计算。

Halo的关键技术是**嵌套摊销**：它在椭圆曲线循环中反复将多个困难问题实例合并，因此证明可以高效地对自身进行推理。

可以这样理解：每一枚新印章都为其下方的整叠印章作证明，因此只要检查最上面的一枚，就足以信任整叠印章。

## Halo 2 的工作原理

Halo 2 将Halo理念转化为实用的Rust库，由 3 个部分组成：

1. **多项式 commitment 方案**（内积论证）。它让证明者能够用一个短值对多项式作 commitment，之后再证明该多项式在验证者选定的点上的取值。
2. **类似PLONK的证明系统。**它为设计者提供了很大的灵活性，可以根据应用需求构建高效实现。
3. **累积方案。**每个新证明都会加入一个称为累加器的对象，而每次添加都会基于先前的状态进行推理。检查当前累加器，就能通过归纳法检查所有先前的证明。

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Halo的应用

**Zcash。**Orchard屏蔽池使用Halo 2。[Project Tachyon](/zcash-tech/project-tachyon)基于证明携带数据构建；这是一种由Halo的递归技术变得实用的技术，可用于扩容验证。

**其他项目。**Halo 2 采用MIT和Apache 2.0 开源，任何人都可以基于它进行开发。2021 年，Electric Coin Company宣布与 Protocol Labs、Filecoin Foundation 和 Ethereum Foundation 达成协议，共同探索Halo研究与开发（[公告](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)）。本页面未列出目前有哪些项目在使用它。

## 常见误解

| 常见说法 | 实际情况 |
| --- | --- |
| "Halo是Zcash正在等待的一项未来升级。" | Orchard自 2022 年NU5起便已在Halo 2 上运行。 |
| "2026 年的Orchard漏洞是Halo本身存在缺陷。" | 安全公告描述的是Orchard电路中一个 gadget 缺少约束的问题。该问题已在NU6.2中修复，没有证据表明漏洞曾遭到利用。 |
| "Halo 2 和Halo论文是一回事。" | 论文描述的是嵌套摊销。Halo 2 是Rust实现，包含累积方案和类似PLONK的算术方法。 |

## 相关页面

- [zk-SNARKs](/zcash-tech/zk-snarks)：Halo所属的通用技术
- [NU6.2](/zcash-tech/nu6-2)和[Ironwood](/zcash-tech/ironwood)：Orchard漏洞之后的修复和新 pool
- [The Turnstile](/zcash-tech/the-turnstile)：审计期间价值如何在 pool 之间流动
- [Project Tachyon](/zcash-tech/project-tachyon)：基于证明携带数据的扩容工作
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets)：Orchard的扩展

## 延伸阅读

- [技术解读：Halo关于Zcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)的介绍
- [Sean Bowe在 Dystopia Labs 发布的解读](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [《ZKP 和Halo 2 入门》，Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [ZK Podcast 节目《Halo 2：与 Daira 和 str4d 对谈》](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [PLONK概览](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**文档**

- [Halo 2 手册](https://zcash.github.io/halo2/)
- [Halo 2 在GitHub上的页面](https://github.com/zcash/halo2)
- [Halo 2 资源](https://github.com/mhchia/awesome-halo2)
- [orchard 0.14.0 发行说明中的安全公告 GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0)
- [Zcash审计：Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/)，zkSecurity，2026 年 7 月
