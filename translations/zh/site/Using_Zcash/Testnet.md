# Zcash 测试网

## TL;DR

- **测试网**是一个独立的Zcash blockchain，规则与主网相同，可用于尝试软件和网络升级，而不会有资金损失风险。
- 测试网的币是**TAZ**。它们没有价值，也不能兑换成ZEC。
- 升级会先在测试网上测试，然后才会在主网上激活。
- 你需要一个测试网钱包或节点，以及一个水龙头来获取TAZ。[Zkool](/using-zcash/wallets)和Zingo!在钱包页面列出了测试网支持情况。
- 不要将真正的ZEC发送到测试网地址。两个网络彼此独立。

## 什么是Zcash测试网？

**Zcash测试网**是与真正的Zcash主网络（主网）并行运行的 blockchain，复制了完全相同的协议、规则和交易逻辑，但有两个关键区别：

1. **币没有实际货币价值**——它们称为**TAZ**，而不是ZEC，并且只用于测试。  
2. **网络升级、工具和软件会先在这里测试**，然后才部署到真正的Zcash blockchain 上。  

换句话说，测试网就像一个**沙盒或实验环境**，开发者、审计人员和构建者可以在这里尝试各种想法，而不必承担真实资金的风险。


## 测试网为什么存在？

测试网对 blockchain 开发至关重要，因为**像Zcash这样的真实 blockchain 是不可变的**——交易一旦在主网络上确认，就无法撤销。测试网提供了一个**安全的副本**，可供人们在部署到主网前进行实验、测试和调试功能。

### 测试网的用途

#### 1. 软件开发与集成

开发钱包、交易所、挖矿软件或隐私工具的开发者可以在测试网上安全地测试这些软件。相关功能包括：

- 发送和接收交易  
- 使用零价值的TAZ币挖出新区块  
- 构建用户界面和 API  
- 测试交易隐私功能（透明与屏蔽）  

**示例：**  
像[`zcash_tx_tool`](https://github.com/QED-it/zcash_tx_tool)这样的工具会使用测试网生成交易，并测试Zcash屏蔽资产功能。  

**实际场景：**  
钱包开发者可以将软件连接到测试网 RPC 端点，模拟完整流程——创建地址、发送屏蔽交易并验证余额——然后再在主网上线。

#### 2. 测试网络升级

Zcash会定期升级其核心协议（例如NU6.3、Ironwood和NU7）。测试网会在**主网之前**激活新升级，让开发者和社区能够发现并修复漏洞。

**示例：**  
新的共识规则或交易类型会先部署到测试网。测试成功后，它会在预定的区块高度于主网上激活。

#### 3. 测试节点实现

Zcash目前维护的节点是**Zebra**（由Zcash Foundation维护的基于Rust的节点），目前维护的钱包是[Zallet](https://github.com/zcash/zallet)。原始节点实现`zcashd`于2026年7月18日自动停止支持，此后不再维护——请参阅[zcashd迁移到Zebra和Zallet的指南](https://zechub.wiki/guides/migration-guide-zcashd-to-zebrad-zallet)。测试网可让人们在真实条件下测试节点，同时避免财务风险。

节点开发者可以：

- 验证区块传播  
- 测试 RPC 接口  
- 观察节点在负载下的行为  
- 测试挖矿软件交互  

#### 4. 学习与教育

初学者可以学习Zcash的功能，例如挖矿、创建屏蔽交易以及使用统一地址。  
社区教程和文档提供了**测试网水龙头、浏览器和指南**。


## 测试网的实际用例

### 1. 开发者测试（钱包 / 应用）

- 连接到Zcash测试网  
- 从水龙头申请TAZ  
- 发送屏蔽交易  
- 验证隐私和用户界面的稳定性  

即使发生错误，也不会损失真正的ZEC。

### 2. 交易所集成测试

- 运行测试网节点  
- 使用Zebrad JSON-RPC 端点处理交易  
- 测试自动化存款和提款逻辑  

这有助于确保生产代码安全，并防止财务损失。

### 3. 挖矿设置试运行

- 使用挖矿模板  
- 测试区块验证  
- 观察挖矿奖励（仅限TAZ）  
- 调整挖矿性能  

这有助于避免迁移到主网时发生服务中断或收入损失。

### 4. 学术研究 / 协议研究

研究人员可以使用测试网测试无状态验证、零知识证明优化或其他协议实验等创新。  
高级用户也可以运行**自定义测试网或回归测试环境**，进行专门实验。


## 主网与测试网的主要区别

| 特性               | 主网           | 测试网                  |
|-----------------------|-----------------|--------------------------|
| 币的价值        | 真正的ZEC         | TAZ（没有货币价值）  |
| 风险                  | 财务风险   | 可安全测试         |
| 协议升级     | 生产环境       | 提前激活         |
| 挖矿奖励        | 实际发行    | 仅测试奖励         |
| 网络用途       | 实际交易| 测试和开发  |

## 常见误解

- **测试网币有价值** -> 错误，TAZ没有价值。  
- **丢失测试网币会造成损失** -> 错误，不会损失任何有实际价值的东西。  
- **测试网和主网完全相同** -> 错误。测试网可以重置，而且没有像主网那样受到经济安全机制的保护。

---

## 什么是TAZ？

**TAZ**是Zcash币的测试网版本：  

- 不是真正的钱；不能兑换成ZEC或法定货币  
- 用于测试、开发和学习  
- 遵循所有Zcash规则：可以发送、挖出，也可以用于屏蔽地址  

**示例：**  
开发者可以将100个TAZ从一个测试网地址发送到另一个地址，以测试钱包功能，而不必冒损失真正ZEC的风险。  

可以把TAZ想成**Zcash测试网的“玩具钱”**。


## 什么是水龙头？

**水龙头**是一种提供免费TAZ币供测试使用的服务：

- 通常是网站或 API  
- 用户提供测试网地址；水龙头会发送少量TAZ  
- 无需手动挖取TAZ  

**示例：**  
1. 访问测试网水龙头（例如[fauzec.com](https://fauzec.com/)）  
2. 输入你的测试网地址  
3. 申请TAZ  
4. 交易确认后收到TAZ，然后开始测试  

水龙头会不断出现或关闭。[Faucets](/using-zcash/faucets)页面列出了 wiki 所收录的水龙头。

**意义：**  
- 安全测试，无需承担损失ZEC的风险  
- 让初学者和开发者更容易使用  
- 加快钱包、交易所和应用的原型开发



## Zkool和Zingo!钱包

### Zkool

- 面向高级Zcash用户的多账户钱包  
- 支持助记词、viewing key、透明地址和屏蔽地址  
- 可通过全节点或轻钱包服务器连接到主网、测试网或回归测试网络

### Zingo!

- 专注于隐私与简洁性的移动钱包  
- 支持屏蔽地址和统一地址  
- 在[Wallets](/using-zcash/wallets)页面列出了测试网支持情况

## 在钱包中启用测试网

### Zkool钱包

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/XCGwwqLZILg"
    title="Zkool Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

**提示：**  
- 切换网络时钱包可能会重启  
- 主网ZEC账户不受影响  
- 如果出现提示，请使用测试网轻钱包服务器

### Zingo!钱包

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/To7WAkiBldA"
    title="Zingo Testnet"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>


启用后，钱包可以发送和接收TAZ、测试屏蔽交易，并安全地进行实验。


## 启用测试网后

- 交易的行为与主网相同，但使用的是**零价值的TAZ**  
- 可以测试屏蔽交易、多个地址和隐私功能  
- 开发者可以调试和测试功能，而不必冒损失真正ZEC的风险


## 快速总结

- **Zcash测试网**是一个安全的沙盒环境，可用于构建、测试和实验  
- 用例包括：开发者测试、节点测试、交易所集成、研究和教育  
- 使用**TAZ币**代替ZEC，它们没有实际价值  
- 在功能部署到主网之前，测试网至关重要

## 相关页面

- [Faucets](/using-zcash/faucets)：获取TAZ的地方
- [Wallets](/using-zcash/wallets)：支持测试网的钱包
- [Zebra全节点](/zcash-tech/zebra-full-node)：运行测试网所需的节点
- [Zcash网络升级](/start-here/network-upgrades)：主网升级前测试的内容
