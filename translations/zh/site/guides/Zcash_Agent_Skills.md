<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash Agent Skills：面向 AI 编码代理的最新 Zcash 知识

[zcash-skills](https://github.com/zcashlabs/zcash-skills) 是由 [Zcash Labs](/zcash-organizations/zcash-labs) 发布的一套开源代理技能。技能是一个 `SKILL.md` 文件，AI 编码代理会在处理任务前读取它，旁边还附有较长的参考说明。这套技能之所以存在，是因为大多数模型学到的是旧版 Zcash：用它自己的话说，"`zcashd` 已弃用，Orchard pool 已在 NU6.3 处封存，转而采用 Ironwood，开发栈则是 Zakura + lightwalletd/Zaino + `librustzcash`/`zakura-*` crate。"

本页概述这些技能涵盖的内容、安装方法以及它们的可信程度。内容依据截至 2026 年 11 月下旬的仓库状态（技能事实最后核验于 2026 年 11 月 26 日）。项目的 [README](https://github.com/zcashlabs/zcash-skills#readme) 是参考依据。

## 简而言之

- **14 项技能，分为 2 组。** 8 项通用技能（钱包、支付、轻客户端、协议规则、Zakura 节点、zcash.js SDK、Sprout 迁移，以及负责选择合适技能的路由器），另有 6 项用于在 [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura) Regtest 栈内开展工作的技能。
- **安装整个文件夹。** 这些技能会相互链接，只复制其中一部分会破坏路由功能。
- **事实集中记录在一张表中。** 与版本和日期有关的说法都记录在 [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md) 中，检查器和夜间任务会标记与表中信息不一致的技能文本。
- **依赖信息前先检查日期。** 技能仓库最后一次核验事实是在 2026 年 11 月 26 日，现在已正确记录 NU7 已上线。NU7 于 2026 年 11 月 6 日在主网上的区块 3,543,405 激活（参见 [NU7](/zcash-tech/nu7)）。镜像标签和软件包版本仍可能变化；凡是涉及高度或版本的信息，都应重新核查。
- **采用 MIT 许可证。** 默认分支是 `add-initial-skills`，不是 `main`。

## 技能

| 技能 | 涵盖内容 |
|:--|:--|
| `zcash` | 当任务横跨钱包、支付、轻客户端、节点或协议边界，或不确定由哪一层负责时的起点 |
| `zcash-wallet` | 账户、种子、密钥、viewing key、统一地址、接收方选择和 ZIP 321 支付请求 |
| `zcash-payments` | 构建、签名、发送、重试和追踪支付：输入选择、ZIP 317 手续费、备忘录、到期时间、确认 |
| `zcash-light-client` | 紧凑区块同步、生日时间点、note 发现、commitment 树、重组，以及针对 lightwalletd 或 Zaino 的钱包恢复 |
| `zcash-protocol` | 共识规则、网络升级激活、交易格式（v5/v6）、证明验证和节点验证 |
| `zcashjs` | [`@zcashlabs/zcash.js`](/guides/zcash-js) SDK 在 Node.js 和浏览器中的应用：链查询、本地钱包、发送、屏蔽、PCZT 签名 |
| `zakura` | 运行或集成 [Zakura](/zcash-tech/zakura-node) 全节点：zcashd 兼容模式、修剪和快照、Regtest，以及其实验性的 P2P v2 栈 |
| `sprout-rescue` | 使用 zcashd 的迁移工具（`z_setmigration`、`z_getmigrationstatus`）迁移旧 Sprout 资金，以及透明暴露方面的权衡（参见 [Sprout](/zcash-tech/sprout)） |
| `ths` 和 5 项 `ths-*` 技能 | Thus Spoke Zakura 仓库内的变更：`ths` 启动器、钱包服务器、仪表板、实时 Docker 验证和发布 |

`zcash-*` 技能旨在适用于项目所用的任何节点或库。`ths-*` 技能描述的是一个特定仓库，项目要求代理根据该仓库自己的 `AGENTS.md` 和源代码确认其行为。

每项技能都会说明代理容易出错的规则。通用技能中的一些示例：金额应以整数 zatoshis 保存，ZEC 仅用于显示时才进行格式化；发送超时应视为结果未知，需要核对，而不是盲目重试；如果 ZIP 321 请求包含未知的 `req-` 参数，则整个请求无效；ZIP 317 的惯例手续费属于钱包策略，而非共识规则。

## 安装

克隆仓库，并将整个 `skills/` 文件夹复制到代理的技能目录中。README 提供了 2 个目标位置：

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

如果代理读取的是 URL，则将其指向 [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md)。该根文件会路由到各项技能；它是入口文件，本身并不是一项技能。也可以通过 [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/) 浏览同一套技能。

若要在真实栈上试用这些技能，请运行 [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura)，这是一个可随时销毁的 Regtest 环境（包含节点、轻钱包服务器、仪表板、水龙头和开发钱包），多项技能都是围绕它编写的。ZecHub 的 [Thus Spoke Zakura 在 Akash](/guides/thus-spoke-zakura-akash) 上的指南介绍了一种托管方式。

## 如何保持事实信息更新

容易过时的信息，例如升级高度、分支 ID、镜像标签和软件包版本，都集中保存在一张表 `docs/versioned-facts.md` 中，每项信息都带有值、"已核验"日期和来源。`python3 docs/check-facts.py` 会报告与表中信息矛盾的技能文本，`--upstream` 还会将该表与表中列出的上游来源进行比对。夜间漂移工作流会在任何一种不一致出现时失败。自 2026 年 11 月 5 日起，检查器只接受来自官方 Zcash 组织的 GitHub 来源。

这可以找出与表中信息不一致的技能文本，但无法发现表格本身已落后于网络的情况。技能仓库最后一次核验事实是在 2026 年 11 月 26 日，现在已记录 NU7 已在主网上线。该表的早期快照仍将 NU7 描述为草案，并将 Thus Spoke Zakura 节点镜像固定在 `zakuracore/zakura:1.7.0`（Zakura 此后已发布 1.8.x）。采取行动前，请对照 [NU7](/zcash-tech/nu7)、[Zakura 节点](/zcash-tech/zakura-node)、[网络升级](/start-here/network-upgrades) 页面或 ZIP，核查任何与高度、版本或升级有关的信息。

## 评估

仓库还包含与事实检查器分开的 [代理评估](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)。其中有 3 项针对 Thus Spoke Zakura 的源代码调查任务，每项设有 4 条评审标准；另有 17 项路由请求（10 项应选择指定技能，7 项是看似相关但不应选择该技能的请求）。每项任务都针对同一份固定版本的源代码运行 2 次：一次使用候选技能，一次不使用；两次都在全新的只读 `codex exec` 会话中采用相同的模型设置。README 将这称为"明确的技能加载消融实验，而非原生自动调用测试"：它衡量技能加载后是否有帮助，而不是代理能否自行找到技能。

## 局限

- **它们是指导，而非规范。** [协议规范](https://zips.z.cash/protocol/protocol.pdf) 和 [ZIP](https://zips.z.cash) 仍是权威依据。根目录中的 `SKILL.md` 本身也提醒代理：草案 ZIP、钱包惯例和共识规则的效力各不相同。
- **仅反映特定时间点。** 请查看事实表中的"已核验"日期。适用于某一版本的技能，在下一次网络升级后可能就不再正确。
- **有意限定范围。** 14 项技能中有 6 项专门针对 Thus Spoke Zakura。基于 Zebra、Zallet 或移动 SDK 构建的项目只能使用通用技能。

## 历史

`zcash-*` 和 `ths-*` 技能最初取自 [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills)，之后根据当前 Thus Spoke Zakura 源代码进行了更新。Zcash Labs 于 2026 年 9 月 30 日创建该仓库，10 月添加了 `zcashjs` 和 `sprout-rescue` 技能，目前还有一项关于 ShieldedScan 浏览器技能的开放拉取请求。

## 相关页面

- [Zcash Labs](/zcash-organizations/zcash-labs)：技能背后的组织、zcash.js 和 Thus Spoke Zakura。
- [Zcash JS 开发者指南](/guides/zcash-js)：`zcashjs` 技能介绍的 SDK。
- [Thus Spoke Zakura 在 Akash](/guides/thus-spoke-zakura-akash) 上的指南：托管 `ths-*` 技能所描述的 Regtest 栈。
- [Zakura 节点](/zcash-tech/zakura-node)：`zakura` 技能介绍的全节点。
- [开发者资源](/start-here/developer-resources)：Zcash 开发者工具的概览。

## 资源

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills)（仓库）
- [技能索引网站](https://zcashlabs.github.io/zcash-skills/)
- [版本化事实表](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [代理评估](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**最后更新：** 2026 年 11 月
