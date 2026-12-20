<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 后量子设计

## 简介

- [后量子Zcash](https://zcash.github.io/pqzcash/)网站是一个公开的研究资料库，收录旨在使Zcash 屏蔽协议具备后量子安全性的候选设计。
- 网站记录并比较证明系统和 commitment 方案（包括与Ragu及 Project Tachyon相关的工作）。
- 主要候选方案包括基于格的 **Kishu**，以及基于哈希的 **Hinoki** 和 **Tanuki**。Hinoki 有原型实现；其他方案目前只有性能模型。
- 目前尚未作出采纳决定。任何变更都需要社区共识、ZIP和一次网络升级。
- 这项工作与已经在进行的措施相辅相成：Ironwood 中可通过量子技术恢复的 note（ZIP 2005），以及通过Bonsai实现的后量子透明签名（NU8）。

## 项目简介

[后量子Zcash](https://zcash.github.io/pqzcash/)最初是 Daira-Emma Hopwood 提出的一个提案文档，如今已发展为跨组织的资料库。主要文档是从代码库发布的书籍。配套模型、数据和笔记也存放在其中。

该网站明确说明，这些内容属于研究和分析。并非所有候选方案都能实际部署；随着人们对离散对数漏洞的认识不断演进，权衡也可能发生变化。未来计划加入对设计相关主张的形式化验证。

源代码库：[github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## 主要候选方案

目前重点介绍了 3 种证明系统变体：

- **Kishu** — 基于格
- **Hinoki** — 基于哈希（已有原型实现）
- **Tanuki** — 基于哈希（目前只有性能模型）

本书还考察了适用于Ragu等构造的 commitment 方案（这是一种与 Project Tachyon相关联的携带证明数据方案），并将基于格和基于哈希的选项与当前的前量子基线进行比较。

## 在路线图中的位置

Zcash的后量子转型分阶段进行：

1. **已上线** — Ironwood（NU6.3）引入了可通过量子技术恢复的 note（ZIP 2005）。如果椭圆曲线假设变得不再安全，这让Ironwood pool 中 note 的持有者有了恢复途径。这提供的是可恢复性，并非完整的后量子安全性。
2. **近期** — Bonsai为透明地址提供后量子（基于哈希的）签名，目标是在NU8推出。
3. **长期** — 实现完整的后量子屏蔽构造（能够抵御量子对手的证明、签名和 commitment）。后量子Zcash中记录的设计旨在应对这一阶段。

相关工作包括 Project Tachyon（扩容，并以附带方式实现后量子隐私）和Epoch（Shielded Labs的高保障后量子密码学研究）。

## 相关页面

- [Zcash中的后量子安全性](/zcash-tech/post-quantum-security)
- [Zcash是后量子的吗？](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## 外部链接

- [后量子Zcash书籍](https://zcash.github.io/pqzcash/)
- [pqzcash 代码库](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005)（量子可恢复性）
- [Bonsai](https://bonsai.zakura.com/)
- [Project Tachyon](https://tachyon.z.cash/)
