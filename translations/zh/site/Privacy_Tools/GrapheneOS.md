<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/GrapheneOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>


# GrapheneOS

GrapheneOS 是一款专注于隐私（privacy）和安全的非营利开源移动操作系统。它可以运行日常使用的 Android 应用，同时强化攻击者最常下手的部分：应用沙盒、漏洞利用缓解机制和权限模型，而且不会增加手机的使用难度。对于 Zcash 用户来说，它是移动端自我托管的可靠基础：搭配持续维护的屏蔽（shielded）钱包（wallet）和良好的安全操作习惯使用。

> **支持的设备。** GrapheneOS 只能安装在受支持的 Google Pixel 手机上。Motorola 在 MWC 2026 上宣布与 GrapheneOS Foundation 建立合作关系（[Android Authority](https://www.androidauthority.com/grapheneos-motorola-partnership-announced-3645710)），但目前尚未公布具体机型。购买设备前，请查看[官方安装页面](https://grapheneos.org/install/web)，确认当前支持的设备列表。

## 你将获得什么

- **强化的应用沙盒。** 与原厂 Android 相比，应用之间的隔离更加严格，从而限制遭到入侵的应用能够访问的内容。
- **漏洞利用缓解机制。** 内存安全强化和基于编译器的防护措施可减少常见类型的漏洞。
- **验证启动。** 由硬件保护的密钥可让手机检查操作系统是否遭到篡改。
- **精细的权限控制。** 你可以控制每个应用能够访问的内容，包括针对每个应用的网络和传感器权限；隐私仪表板（dashboard）会显示应用使用过哪些权限。
- **USB 端口防护。** 手机锁定时会限制 USB 端口，从而阻断取证和基于线缆的常见攻击途径。
- **默认加密（encryption）。** 设备存储空间开箱即经过加密。
- **快速安全更新。** 系统会定期发布补丁，让你及时获得最新防护。
- **强化的浏览器和精简的预装应用。** 默认浏览器 Vanadium 专为安全和反跟踪而打造，系统也只预装少量软件，以缩小攻击面。

## 安装 GrapheneOS

请仅使用官方安装指南。支持以下 2 种安装方式：

| 方式 | 适用人群 | 指南 |
| --- | --- | --- |
| WebUSB 安装程序 | 大多数用户；可在受支持的浏览器中运行 | [网页安装指南](https://grapheneos.org/install/web) |
| 命令行 | 希望完全掌控安装过程的技术用户 | [命令行安装指南](https://grapheneos.org/install/cli) |

两种方式都需要一部受支持的 Pixel 手机、一根 USB 线缆（A 型或 C 型）以及电脑上足够的可用存储空间。受支持的操作系统和浏览器列表会随每次发布而变化，因此请阅读官方页面上的前置条件（[网页](https://grapheneos.org/install/web#prerequisites)、[命令行](https://grapheneos.org/install/cli#prerequisites)），不要依赖此处的副本。除非你熟悉命令行安装，否则不建议采用这种方式。

## 良好习惯

**设备**

- 保持操作系统为最新版本，并设置强度高且独一无二的 PIN 或密码。
- 使用安全的锁屏，不要让手机处于解锁状态。
- 定期备份，以防手机丢失或损坏。
- 除安装程序要求的操作外，不要 root 手机或解锁引导加载程序；这些操作会削弱上述防护。

**应用和账户**

- 仅授予每个应用所需的权限，并不时检查这些权限。
- 从可验证的来源安装应用，并卸载不再使用或不再信任的应用。
- 为你的在线账户启用双重身份验证；[硬件安全密钥](/privacy-tools/2fa-hardware-devices)是最安全的选择。
- 检查默认设置，并根据自己的隐私偏好进行调整。

**网络和位置**

- 使用公共 Wi-Fi 时要谨慎，并在需要时使用 VPN。
- 限制各应用的位置访问权限。
- 将来路不明的链接和附件视为可能的网络钓鱼内容。

**社区**

- GrapheneOS 团队和论坛是获取最新消息和安全建议的最佳渠道：[联系团队](https://grapheneos.org/contact)。

## 相关页面

- [安全通讯应用](/privacy-tools/secure-messengers)：在强化的设备上进行私密通信
- [PGP 加密](/privacy-tools/pgp-encryption)：加密邮件和文件交换
- [VPN 和 DVPN](/privacy-tools/vpn-and-dvpn)：移动设备上的网络层隐私保护
- [网页浏览器](/privacy-tools/web-browsers)：选择并强化移动浏览器
