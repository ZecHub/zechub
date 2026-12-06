# 使用 Cupcake 和 LeekWallet进行 Zcash 冷存储

## 简要说明

- 使用一部专用的离线手机安装 Cupcake，再用另一台设备安装 Cake Wallet，设置为仅通过 QR 码操作。
- 将 LeekWallet Zcash 作为一个测试网项目来搭建。Android 配套应用通过 USB 或 Bluetooth 配对，并提供实验性的 QR 码签名功能。
- 离线备份恢复词，并在依赖任一设置之前练习恢复。

冷存储会将可用于支出 ZEC 的密钥保存在一台独立设备上。在线钱包会检查余额并准备交易。你需要在签名设备上审核并批准每笔支出，之后在线钱包才能广播该交易。

| 签名设备 | 在线配套应用 | 适用设置 |
| --- | --- | --- |
| 专用 Android 手机或 iPhone 上的 Cupcake | Android、iPhone 或 iPad 上的 Cake Wallet | 使用备用手机设置为仅通过 QR 码操作。需要 Cupcake 1.2.0 和 Cake Wallet 6.5.4 或更新版本。[支持的版本](https://docs.cakewallet.com/cupcake/zcash) |
| ESP32-S3 CAM 板上的 LeekWallet Zcash | 项目的 LeekWallet Zcash Android 分支 | 用于学习和测试网的实验性构建版本。其文档说明的设置会先通过 USB 或 Bluetooth 配对，再尝试 QR 码签名。 |

配套应用会获取 viewing key，以便查找你的交易并生成收款地址。任何拿到该密钥的人都能了解你的钱包活动。向付款方提供收款地址。请对配对 QR 码和 viewing key 保密。[Zcash统一 viewing key](https://zips.z.cash/zip-0316)

## 设置 Cupcake

### 在离线手机上创建钱包

1。在一部专用手机上，从官方网站安装 Cupcake。手机需要有正常工作的摄像头，并运行受支持的操作系统。在另一台设备上安装 Cake Wallet。安装好 Cupcake 后，如果签名设备装有 SIM 卡，请将其取出，开启飞行模式，并确认 Wi-Fi 和 Bluetooth 已关闭。从这一步开始，保持手机离线。[Cupcake下载](https://cupcakewallet.com/) · [Cake Wallet发行版本](https://github.com/cake-tech/cake_wallet/releases)
2。在 Cupcake 中，选择 **Zcash (ZEC)**，然后选择 **创建新钱包**。设置 PIN 码或密码，并按顺序抄下显示的 12 恢复词。完成应用的备份检查。将恢复词离线保存在安全的地方。拍照、保存在云端的笔记或复制到聊天中的内容，都会让你的花费密钥留在在线系统上。[Cupcake设置](https://docs.cakewallet.com/cupcake/getting-started)
3。除非你已计划好如何备份和恢复种子口令，否则请关闭种子口令设置。如果启用该设置，恢复时必须使用完全一致的口令，包括大小写，并提供恢复词。设备 PIN 码用于解锁应用。将大致的创建日期与恢复信息一起记下，以便之后设置合适的扫描日期。[Cupcake Zcash选项](https://docs.cakewallet.com/cupcake/zcash)

### 关联 Cake Wallet 并接收 ZEC

1。在 Cupcake 的菜单中，打开 **关联到 Cake Wallet**。在在线设备上，前往 **钱包 → 恢复钱包 → Cupcake 应用**，并直接扫描离线手机上的配对 QR 码。这会导入 viewing key。恢复词只能在离线签名设备上输入。[Cupcake配对步骤](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
2。将恢复日期设为钱包创建日期之前几天。如果你在 Cupcake 上恢复的是现有钱包，请选择早于首笔交易的日期。日期设得太晚可能会漏掉较早的资金。将区块高度留为 0 会耗费更长时间。等待 Cake Wallet 完成同步。[Cupcake扫描日期](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)
3。在 Cake Wallet 上已配对的 Cupcake 账户中打开 **收款**。如果发送方支持 Ironwood，请使用 **屏蔽**。如果发送方需要兼容的屏蔽选项，请使用 **统一**，并确认对方的钱包可以向该地址发送。**公开** 是一个透明地址。发送前，请在发送应用中核对完整的目标地址与已配对账户中的地址是否一致。先存入一笔你能承受用于测试的小额资金，并等待确认。[Cupcake地址类型](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### 发送一笔测试金额

1。Cake Wallet 完成同步后，准备向一个由你控制的地址发送一笔小额交易。检查地址、金额和网络手续费。Cake Wallet 上的发送确认界面会打开一个动态 QR 码，供 Cupcake 扫描。
2。使用 Cupcake 的扫描器读取完整动画。在 Cupcake 的确认界面上，将目标地址与预期付款地址进行核对。签名前检查金额和手续费。如有任何不符，请取消。
3。在 Cake Wallet 中使用 **扫描 QR 码**，读取来自 Cupcake 的签名动画。扫描完成后，Cake Wallet 会广播交易。在 Cake Wallet 中查看确认，并核实接收钱包已收到资金。[Cupcake发送操作指南](https://docs.cakewallet.com/cupcake/zcash#send-zec)

如果你收款到公开地址，Cake Wallet 会单独显示这些资金。打开未屏蔽资金提示并开始进行屏蔽。在 Cupcake 上检查自转账和手续费，然后签名，再将响应扫描到 Cake Wallet 中。等待确认后，再从屏蔽余额中支出。[Cupcake屏蔽操作指南](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## 为测试网构建 LeekWallet

LeekWallet 是一款未经独立审计的 DIY 签名设备。固件 `v0.1.0` 未启用闪存加密和安全启动。在这种情况下，接触到板子的人可以读取其闪存，而 PIN 码只能提供有限保护。请使用新的测试种子，并且不要将储蓄放在此构建版本中。10 月的配套应用构建版本早于 NU7 网络升级。尝试链上测试前，请查看兼容性说明，确认是否有更新的配套应用。如果你只有 10 月的配套应用，请先从模拟器开始。[项目状态](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7兼容性说明](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### 组装、验证并初始化签名设备

1。对于原版 OLED 构建版本，请使用配有 OV5640 摄像头的 ESP32-S3-N16R8 CAM 板、一个 1.5 英寸 SH1107 128 × 128 I²C OLED、EC11 旋转编码器和取消按钮。按照对应板子的引脚表连接，并为各模块提供 3.3 V 电源。更改接线前，请拔下板子。[OLED构建接线](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)
2。请为该板子和显示屏验证固件。检查发行版校验和列表中的签名，然后将下载文件与其签名哈希值进行比对。通过 USB 连接空板，并按照项目的刷写说明操作。配置镜像会擦除已保存的钱包。如果是现有板子，请确认恢复备份无误，并按照对应板子的更新说明操作。[发行版验证指南](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [配置和更新镜像](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)
3。刷写完成后，将板子与电脑断开连接。使用 QR 码时，请通过独立电源供电。在板子上选择 **新建钱包**，生成新的种子并离线记录。如果使用已存储的钱包选项，请设置 PIN 码。在整个练习期间，板子和配套应用都应保持在测试网上。[固件概览](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### 配对测试网配套应用并审核交易

1。使用项目 ZODL 分支中的 64 位 Android **LeekWallet Zcash（测试网）**应用。`3.17.0-leek.2` 预发布版本修复了 `leek.1` 中的配对问题。请根据配套应用签名的发行信息验证该应用。[Android发行版本](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [应用验证指南](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2。在配套应用中将 **LeekWallet** 添加为硬件钱包。选择 USB On-The-Go 线缆或 Bluetooth 进行设置，确认两块屏幕上的 6 位数字相同，然后在板子上批准。配套应用会导入一个带有扫描起始高度的只读账户。[Android配对说明](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3。在已关联钱包的收款界面中，保持连接并使用 **在设备上验证**，然后将板子上显示的地址与手机上的地址进行比对。若要使用兼容网络的构建版本进行测试，请使用测试网币 (TAZ)。等待配套应用完成同步。[LeekWallet收款验证](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4。进行实验性的 QR 码签名时，请断开 USB 数据连接，并保持 Bluetooth 关闭。在已配对的 LeekWallet 账户中准备一笔测试交易，并在签名界面选择 QR 码。稳住手机，让板子的摄像头读取动态的未签名交易。接受前，请在板子上审核每笔输出。将板子返回的 QR 码扫描到手机中。配套应用会应用签名、证明交易并广播交易。尝试发送下一笔交易前，请检查接收方的测试网钱包。[LeekWallet签名流程](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [AndroidQR 码支持](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

如果你能使用的发行版本无法在测试网上发送交易，请使用项目的模拟板和公开测试密钥探索操作流程。切勿将真实恢复词输入模拟器、配套应用或浏览器。[LeekWallet模拟器](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## 依赖冷存储前检查恢复流程

记录你使用的签名设备和网络、钱包创建日期或区块高度，以及账户信息（如果签名设备使用多个账户）。使用备用离线签名设备，练习通过恢复词和可选口令进行恢复。在存入更多资金之前，确认恢复后得到的是同一个账户。如果只是丢失了在线设备，请再次将配套应用与签名设备配对，并从钱包的原始日期重新扫描，以重新创建配套应用。不要为了测试恢复而清除唯一一台可正常使用的签名设备。

*本指南中的操作流程依据发行说明、项目文档和源码审查编写。*

## 相关页面

- [Zcash钱包](/using-zcash/wallets)
- [屏蔽冷签名](/zcash-tech/shielded-cold-signing)
