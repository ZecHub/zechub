[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# 双重身份验证硬件设备

数据安全和隐私[privacy]对个人和企业都至关重要。网络攻击和数据泄露越来越常见，因此采取积极措施保护敏感数据并维护隐私至关重要。一种这样的措施是使用硬件安全密钥，它可以增加一层额外保护，保护您的设备和数据。

## 什么是硬件密钥

硬件安全密钥是一种用于双重身份验证（2FA）的实体设备，可保护您的账户和设备。它与您的用户名和密码配合使用，确保只有获得授权的用户才能访问您的账户和数据。

硬件安全密钥有多种形式，例如 U 盘、NFC 卡或 Bluetooth 设备。

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## 工作原理

您必须在支持这项技术的网站或平台上启用硬件安全密钥双重身份验证，例如 Binance 和 Coinbase 交易所[exchange]。

使用 YubiKey 等硬件安全密钥时，只需将硬件密钥插入台式机/笔记本电脑或智能手机的 USB 或 Type-C 端口，密钥就会为您完成验证。

## 为什么要使用硬件安全密钥

当与 FIDO U2F 或 FIDO2/WebAuthn 配合使用时，硬件安全密钥会通过对新鲜挑战进行签名来验证身份，而不是生成供您输入的代码。服务会保存公钥，而私钥则保留在验证器中。凭据与特定服务绑定，浏览器会检查依赖方的身份，以抵御网络钓鱼。这些优势描述的是 FIDO 身份验证，而不是多协议密钥可能支持的所有方法。请确认您的服务、浏览器、设备和连接类型都支持您打算使用的方法。请参阅 [Yubico 的 WebAuthn 介绍](https://developers.yubico.com/WebAuthn/) 和 [FIDO2/WebAuthn 开发者[developer]指南](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/)。

## 购买前须知

### 兼容性

不是，硬件安全密钥有多种规格，可能无法兼容所有设备和操作系统。购买密钥之前，请确保它与您的设备和操作系统兼容。

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### 一把密钥，多个账户

可以，一把硬件安全密钥可以用于保护不同网站和服务上的多个账户。

### 如果丢失密钥

如果您丢失了硬件安全密钥，您的账户可能会被锁定。建议准备一把备用密钥或其他身份验证方式，以避免这种情况。

## 三款密钥对比

以下是市面上一些 2FA 硬件设备的示例。

| 密钥 | 连接方式 | 标准 | 值得了解的信息 |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A（使用适配器可连接 USB-C）或 NFC | FIDO U2F 及许多服务 | 小巧、耐用且防水 |
| Thetis Fido U2F | USB，折叠式设计 | FIDO 仅支持 U2F | 性价比最高；不支持 Bluetooth、UAF 或 OTP |
| CryptoTrust OnlyKey | USB，内置键盘 | FIDO2 U2F、Yubico OTP、TOTP | 可存储 24 个 OTP 账户、密码和用户名；界面不太好用 |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

Yubico 是 FIDO U2F 开放身份验证标准的共同开发者，该标准被许多安全密钥采用。由其制造的 YubiKey 5 NFC 能可靠地保护您的设备。顾名思义，它可通过 USB-A（使用适配器时为 USB-C）或 NFC 工作。

它开箱即兼容许多服务，包括 Google Chrome、Facebook、Dropbox、LastPass、1Password 等。YubiKey 5 小巧、耐用且轻便，甚至还防水。

按照服务的说明，提示时将密钥插入 USB 插槽，即可轻松将 YubiKey 配置为第二个 U2F 验证因素。轻触或按下密钥上的金色圆圈即可注册密钥。下次登录时，只需输入密码、插入密钥并轻触它即可。

### Thetis Fido U2F 安全密钥

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

如果您想找一款物有所值的安全密钥，那么 Thetis 的这款型号值得考虑。它没有 Bluetooth 内置功能（更贵的型号才有），并且只支持 FIDO U2F 标准，因此不兼容 UAF 或 OTP。不过，如果您在 Windows、macOS 或 Linux 上使用 Chrome 或 Opera 浏览器，它就能为您提供安全的网站访问体验。

这款价格实惠的安全密钥采用小巧的折叠式设计，并配有可旋转的铝制外壳，可在携带时防止连接器暴露在外而受到损坏。它有 3 种漂亮的颜色可选：黑色、金色和银色。

塑料外壳感觉结实耐用，但您最好避免将它与包里的重物放在一起。密钥上的穿孔不够大，因此可用于连接钥匙链或挂绳的方式有限。

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

顾名思义，OnlyKey 有一些竞争对手所没有的实用功能。它配有内置键盘，可以绕过潜入计算机的键盘记录器，因此即使计算机或网站遭到入侵，也能保护在线账户安全。它支持多种 2FA 方法，包括 FIDO 2 U2F、Yubico OTP 和 TOTP。

虽然它并不是适合大众使用的最佳密码管理器，但 OnlyKey 可以在一把密钥上存储 24 个 OTP 账户、24 个密码以及 24 个用户名/URL。如果您不想记住多个密码，并希望由密钥代劳，这项功能会非常实用。

它还提供加密备份、自毁功能（在连续输错一定次数后清除设备数据），以及更新固件以使用新功能的能力。缺点是它的用户界面很不理想。

## 为您的 Google 账户添加密钥

现在您已经了解 2FA 硬件密钥是什么以及它们如何工作，下面介绍如何将密钥连接到您的 Google 账户。

<PointList>

<PointItem n="1" title="Log into your Gmail account and click on Manage Your Google Account">

![Google Account - Manage Account](/content-images/995fc955-791a-4456-9218-7e5964da48b5-31c64640b2.webp)

</PointItem>

<PointItem n="2" title="Click on Security">

![Google Security Settings](/content-images/246db235-6596-41ff-bd7a-f8ee4f80962b-340193c2c3.webp)

</PointItem>

<PointItem n="3" title="Click on 2-Step Verification">

![2-Step Verification Screen](/content-images/19cd202a-1a70-47e6-a02a-aa24f6e199fa-a9fcb911ce.webp)

</PointItem>

<PointItem n="4" title="Select Show More Options">

![Show More Options](/content-images/2ade9531-1cf6-48e8-b9a8-178d41a4cd30-b1e9ea1400.webp)

</PointItem>

<PointItem n="5" title="Now select Security Key and then click on Advance">



</PointItem>

<PointItem n="6" title="Connect your 2FA security key">



</PointItem>

<PointItem n="7" title="Write the name you want for the device and click Done">



</PointItem>

</PointList>
