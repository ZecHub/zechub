<!-- protected-term: Bluetooth -->
<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Keystone Zodl（原名 Zashi）用户指南

> 将屏蔽 ZEC存放在冷存储中：将 Keystone硬件钱包与 Zodl应用（原名 Zashi，于 2026 年 2 月更名）配对，并通过二维码签署交易。

## 简要说明

* 配备 Cypherpunk固件的 Keystone 3 Pro（或 Keystone 3）可作为 Zodl的隔离签名设备，让屏蔽 ZEC继续存放在冷存储中。
* 自 NU7升级（2026 年 11 月 5 日）以来，Keystone需要使用 **3.2.2 或更高版本**的固件才能签署 Zcash交易。如果你在此之前已完成设置，请在下次发送前更新设备。
* 开始前请准备：电量高于 20% 的设备、用于更新固件的 USB 线缆（或 FAT32 MicroSD 卡），以及手机上的 Zodl应用。
* 请先在 Keystone的官方网站上验证设备，以确认设备在运输途中未遭篡改。
* 在 Keystone上创建钱包，并离线记下 24 个单词的助记词。助记词绝不会输入到 Zodl中。
* 连接：在 Keystone上轻点“...” > 连接软件钱包 > Zodl，然后在 Zodl中轻点连接硬件钱包并扫描二维码。
* Zodl负责构建每笔交易；你需要在 Keystone屏幕上批准并签署交易，方法是来回扫描二维码。

## 核心说明

硬件钱包会将你的花费密钥保存在一台从不连接互联网的独立设备上。Keystone采用隔离设计：它只通过二维码与手机通信，不使用蓝牙或 USB。

在此设置中，Zodl负责“查看”。它会与 Zcash网络同步，显示你的屏蔽余额并准备交易。Keystone保存助记词并签署交易。即使手机遭到入侵，对方可以看到你的余额，但没有在 Keystone上获得批准，就无法转移资金。

网络升级后，仅更新手机应用还不够：Keystone也需要针对特定升级进行签署。NU7于 2026 年 11 月 5 日激活后，用户报告称，他们的 Keystone无法再签署 Zcash交易（[keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)）。固件 [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2)（2026 年 11 月 11 日，Web3和 Cypherpunk）通过将设备的 Zcash代码迁移到 NU7发布库，修复了这一问题。自 3.1.4 版（2026 年 10 月）起，Cypherpunk固件也支持 Zcash屏蔽地址验证：设备会检查一个统一地址是否属于自己的钱包。

以下步骤将介绍如何准备和验证设备、更新固件、创建钱包，并将其连接到 Zodl。

## 概览

Twitter指南：  => [Zodl（原名 Zashi）x Keystone硬件钱包集成 Twitter指南](https://x.com/zashi_app/status/1869793574880973144) 

这项集成显著提升了 Zcash的易用性，让屏蔽 ZEC能够进行冷存储。过去，Zcash社区在与其他硬件钱包平台合作时遇到过挫折，但 Keystone愿意携手合作，勇于突破并与 Electric Coin Company一同创新。Keystone团队获得了一笔 ZCG拨款，以支持他们负责的工作。

## Keystone X Zodl教程

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Keystone X Zodl教程"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## 准备工作
[订购并收取你的 Keystone 3 Pro 或 Keystone 3](https://keyst.one) 

电量：确保 Keystone 设备的电量高于 20%。

USB 线缆或 SD 卡：

- 用于更新固件的 USB 线缆（随设备附带）。
- 用于升级的 Micro SD 卡（容量低于 1 TB，需另行购买）。

访问 Keystone 官方网站，以验证设备并更新固件。

在移动设备上设置 Zodl应用。

## [分步指南（Keystone设备）](https://keyst.one/get-started) 


**选择语言**

- **设备验证（通过二维码）：**设备验证对于检测运输过程中可能发生的篡改、防止供应链攻击以及确保已安装固件安全至关重要。
  - 访问 Keystone网站上的设备验证页面。
  - 点击官方网站上的扫描二维码。
  - 使用你的 Keystone摄像头扫描网站上显示的二维码。
  - 验证码将显示在你的 Keystone屏幕上。
  - 在网站上输入此验证码，完成验证流程。

- **固件更新：**
  - 对于 Zcash，请安装 3.2.2 或更高版本。自 NU7起，旧版固件无法签署交易（见上文）。
  - 通过 MicroSD 卡更新
    - 确保你的 Keystone钱包电量至少为 20%。
    - 将 SD 卡插入电脑，并将其格式化为 FAT32。
    - 从 [Keystone固件更新页面](https://keyst.one/firmware)下载最新的 Cypherpunk固件版本，并将 keystone3.bin 文件保存到 MicroSD 卡的根目录。
    - 将存有固件的 SD 卡插入你的 Keystone钱包。
    - 在你的 Keystone钱包上打开“升级”选项，然后按照屏幕上的说明启动更新。
  - **通过 USB 线缆更新**
    - 如果你的固件版本低于 1.0.4，则必须先通过 MicroSD 卡执行首次更新，然后才能继续通过 USB 更新。
    - 确保你的 Keystone钱包电量至少为 20%。
    - 轻点“通过 USB”，并使用 USB 线缆将你的 Keystone钱包连接到电脑。轻点 [Approve]，授予你的 Keystone钱包 USB 访问权限，否则设备可能只允许充电。
    - 打开电脑上的网页浏览器，访问 [Keystone固件更新页面](https://keyst.one/firmware)
    - 在更新页面上，点击“安装更新”按钮，并按照说明安装最新固件。
- **创建钱包：**
    - 设置安全密码：选择强 PIN 码或密码来保护钱包。
    - 为钱包命名（可选）：可以为钱包命名以便识别，也可以跳过此步骤。
    - 如果是首次设置钱包，请选择“创建新钱包”。
    - 设备将生成由 24 个单词组成的助记词。
    - 记下助记词并妥善保管。
    - 按屏幕显示的正确顺序核对各个单词，以确认助记词。
- **连接 Zodl + Keystone钱包：**
    - 在 Keystone设备上：在主页轻点 … 
    - 轻点“连接软件钱包”并选择 Zodl。此时会显示用于连接到 Zodl的二维码。
    - 在 Zodl应用中：轻点 Zodl下拉菜单（位于屏幕左上角）
    - 轻点“连接硬件钱包”
    - 轻点“准备扫描”
    - 扫描 Keystone设备上显示的二维码
    - 在 Zodl应用中：轻点显示的账户，以确认 Keystone钱包账户
    - 轻点屏幕底部的“连接”


## 更多帮助

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="将 Keystone硬件钱包连接到 Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="使用 Keystone签署转出交易"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
