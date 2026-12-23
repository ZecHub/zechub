# Zcash 测试网

## 简介

- **测试网**是一个独立的 Zcash blockchain，采用与主网相同的规则，用于测试软件和网络升级，且不会造成资金损失。
- 测试网的币称为**TAZ**。它们没有价值，不能兑换成 ZEC。
- 网络升级会先在测试网上测试，然后才会在主网上激活。
- 你需要一个测试网钱包或节点，以及一个水龙头来获取 TAZ。[Zkool](/using-zcash/wallets) 和 Zingo! 在钱包页面列出了对测试网的支持。
- 请勿将真实的 ZEC 发送到测试网地址。这两个网络彼此独立。

## 什么是 Zcash 测试网？

**Zcash 测试网**是与真实 Zcash 主网络（主网）并行运行的 blockchain，完整复现其协议、规则和交易逻辑，但有两个关键区别：

1. **币没有实际货币价值**——它们称为 **TAZ**，而不是 ZEC，仅用于测试。  
2. **网络升级、工具和软件会先在这里测试**，之后才部署到真实的 Zcash blockchain 上。  

换句话说，测试网就像一个**沙盒或实验环境**，开发者、审计人员和构建者可以在其中尝试各种想法，而不必担心损失真实资金。


## 测试网为何存在？

测试网对于 blockchain 开发至关重要，因为**像 Zcash 这样的真实 blockchain 是不可篡改的**——交易一旦在主网络上确认，就无法撤销。测试网提供了一个**安全的副本**，供人们在部署到主网之前进行试验、测试和调试功能。

### 测试网的用途

#### 1. 软件开发与集成

开发钱包、交易所、挖矿软件或隐私工具的开发者可以在测试网上安全地测试这些软件。可测试的功能包括：

- 发送和接收交易  
- 使用零价值的 TAZ 币挖出新区块  
- 构建用户界面和 API  
- 测试交易隐私功能（透明与屏蔽）  

**示例：**  
像 [`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool) 这样的工具会使用测试网生成交易，并测试 Zcash 屏蔽资产功能。  

**实际场景：**  
钱包开发者可以将软件连接到测试网 RPC 端点，模拟完整的生命周期——创建地址、发送屏蔽交易并验证余额——然后再在主网上线。

#### 2. 测试网络升级

Zcash 会定期升级其核心协议（例如 NU6.3、Ironwood 和 NU7）。测试网会**先于主网**激活新升级，让开发者和社区有机会发现并修复错误。

**示例：**  
新的共识规则或交易类型会先推送到测试网。测试成功后，它会在预定的区块高度于主网上激活。

#### 3. 测试节点实现

Zcash 维护的节点是 **Zebra**（由 Zcash Foundation 维护的基于 Rust 的节点），维护的钱包是 [Zallet](https://github.com/zcash/zallet)。原始节点实现 `zcashd` 于 2026 年 7 月 18 日自动停止支持，目前已不再维护——请参阅 [zcashd 到 Zebra 和 Zallet 的迁移指南](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet)。测试网可以在真实条件下测试节点，同时避免财务风险。

节点开发者可以：

- 验证区块传播  
- 测试 RPC 接口  
- 观察节点在负载下的行为  
- 测试与挖矿软件的交互  

#### 4. 学习与教育

初学者可以学习 Zcash 的功能，例如挖矿、创建屏蔽交易以及使用统一地址。  
社区教程和文档提供了**测试网水龙头、浏览器和指南**。


## 测试网的实际用例

### 1. 开发者测试（钱包 / 应用）

- 连接到 Zcash 测试网  
- 从水龙头申请 TAZ  
- 发送屏蔽交易  
- 验证隐私性和界面稳定性  

即使发生错误，也不会损失真实的 ZEC。

### 2. 交易所集成测试

- 运行一个测试网节点  
- 使用 Zebrad JSON-RPC 端点处理交易  
- 测试自动存款和提款逻辑  

这有助于确保生产代码安全，并防止财务损失。

### 3. 挖矿设置试验

- 使用挖矿模板  
- 测试区块验证  
- 观察挖矿奖励（仅限 TAZ）  
- 调整挖矿性能  

这有助于避免切换到主网时发生停机或收入损失。

### 4. 学术研究 / 协议研究

研究人员可以使用测试网测试无状态验证、零知识证明优化等创新，或进行其他协议实验。  
高级用户还可以运行自定义测试网或 regtest 环境，开展专业实验。


## 主网与测试网的主要区别

| 功能               | 主网           | 测试网                  |
|-----------------------|-----------------|--------------------------|
| 币的价值        | 真实的 ZEC         | TAZ（没有货币价值）  |
| 风险                  | 财务风险   | 可安全测试         |
| 协议升级     | 生产环境       | 提前激活         |
| 挖矿奖励        | 真实发行    | 仅发放测试奖励         |
| 网络用途       | 实际交易| 测试与开发  |

## 常见误解

- **测试网币有价值** -> 错误，TAZ 没有任何价值。  
- **丢失测试网币会造成影响** -> 错误，不会损失任何真实价值。  
- **测试网和主网完全相同** -> 错误。测试网可以重置，其经济安全性也不如主网。

---

## 什么是 TAZ？

**TAZ** 是 Zcash 币的测试网版本：  

- 不是真钱；不能兑换成 ZEC 或法币  
- 用于测试、开发和学习  
- 遵循所有 Zcash 规则：可以发送、挖矿，也可以用于屏蔽地址  

**示例：**  
开发者可以将 100 TAZ 从一个测试网地址发送到另一个地址，以测试钱包功能，同时不必担心损失真实的 ZEC。  

可以把 TAZ 看作是**Zcash 测试网的“游戏币”**。


## 什么是水龙头？

**水龙头**是一种免费提供 TAZ 币供测试使用的服务：

- 通常是网站或 API  
- 用户提供一个测试网地址；水龙头会发送少量 TAZ  
- 无需手动挖取 TAZ  

**示例：**  
1. 访问一个测试网水龙头（例如 [fauzec.com](https://fauzec.com/) | [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz/)）  
2. 输入你的测试网地址  
3. 申请 TAZ  
4. 交易确认后收到 TAZ，然后开始测试  

水龙头会不断出现或关闭。[水龙头](/using-zcash/faucets)页面列出了 wiki 已知的水龙头。

**重要性：**  
- 可以安全测试，不必担心损失 ZEC  
- 方便初学者和开发者使用  
- 可快速为钱包、交易所和应用制作原型



## Zkool与 Zingo! 钱包

### Zkool

- 面向高级 Zcash 用户的多账户钱包  
- 支持助记词、viewing key、透明地址和屏蔽地址  
- 可以通过全节点或轻钱包服务器连接到主网、测试网或 Regtest

### Zingo!

- 注重隐私和简洁性的移动钱包  
- 支持屏蔽地址和统一地址  
- 在 [钱包](/using-zcash/wallets)页面列出了对测试网的支持

## 在钱包中启用测试网

### Zkool 钱包

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool 测试网"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**提示：**  
- 切换网络时，钱包可能会重启  
- 主网 ZEC 账户不会受到影响  
- 如果系统提示，请使用测试网轻钱包服务器

### Zingo! 钱包

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo 测试网"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


启用后，钱包可以发送和接收 TAZ、测试屏蔽交易，并安全地进行实验。


## 启用测试网后

- 交易行为与主网相同，但使用的是**零价值的 TAZ**  
- 可以测试屏蔽交易、多个地址和隐私功能  
- 开发者可以调试和测试功能，而不必担心损失真实的 ZEC


## 快速总结

- **Zcash 测试网**是用于构建、测试和实验的安全沙盒环境  
- 用例包括：开发者测试、节点测试、交易所集成、研究和教育  
- **TAZ 币**用于取代 ZEC，且没有实际价值  
- 在主网上线功能之前，测试网必不可少

## 相关页面

- [水龙头](/using-zcash/faucets)：获取 TAZ 的地方
- [钱包](/using-zcash/wallets)：支持测试网的钱包
- [Zebra 全节点](/zcash-tech/zebra-full-node)：运行测试网所需的节点
- [Zcash 网络升级](/start-here/network-upgrades)：主网之前会测试哪些内容
