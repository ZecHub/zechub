<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) 是一个密码学软件包，可通过不安全的信道进行安全通信。PGP 结合使用加密和数字签名，确保只有预期的收件人才能读取消息，并确认发件人确实是其所声称的人。

> **了解其局限。** PGP 会加密消息正文和所有附件。它不会隐藏谁在给谁写信，也不会隐藏主题行，而且它不提供前向保密：任何之后获得你私钥的人，都可以读取保存在磁盘上的旧消息。如需实时聊天，请参阅[安全通讯工具](/privacy-tools/secure-messengers)。

## 工具

| 工具 | 平台 | 备注 |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux、macOS、Windows | 免费的开源参考实现。在Windows上，它随[Gpg4win](https://www.gpg4win.org/)一起提供；在 macOS 上则随[GPG Suite](https://gpgtools.org/)一起提供。 |
| [Thunderbird](https://www.thunderbird.net/) | Windows、macOS、Linux | 从版本 78 起，内置OpenPGP支持，因此无需安装额外软件。 |
| [Mailvelope](https://mailvelope.com/) | Chrome、Edge、Firefox | 免费的开源浏览器扩展，可为 Gmail 等网页邮箱添加 PGP 功能。 |

更多选项列于[openpgp.org/software](https://www.openpgp.org/software/)。

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## 生成密钥

PGP 使用一对密钥：你可以分享的**公钥**，以及你要保密的**私钥**。

<PointList>

<PointItem n="1" title="打开 PGP 软件">

使用上面列出的任一工具。

</PointItem>

<PointItem n="2" title="创建新密钥">

点击**生成密钥**，然后输入你的姓名和电子邮件地址。

</PointItem>

<PointItem n="3" title="选择密钥类型">

如果软件提供现代默认选项（Curve25519），请接受该选项。如果选择 RSA，至少使用 3072 位；4096 位很常见。密钥越长越安全，但强度提升有上限。

</PointItem>

<PointItem n="4" title="使用密码短语保护密钥">

点击**生成**。你设置的密码短语会加密存储在磁盘上的私钥，因此请设置一个足够长且独特的密码短语。

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## 使用 PGP 发送电子邮件

要给某人写信，你需要对方的**公钥**。你的 PGP 工具会用它加密消息，生成的内容只有拥有收件人**私钥**的人才能读懂。收件人使用自己的私钥解密消息。

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### 加密电子邮件

1. 打开 PGP 软件以及要加密的电子邮件。
2. 选择收件人的公钥。
3. 点击**加密**。

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### 解密电子邮件

1. 打开 PGP 软件以及加密后的电子邮件。
2. 点击**解密**。
3. 输入你的密码短语。你的私钥会保留在密钥环中；无需将其粘贴到任何地方。

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## 最佳实践

- **妥善保管私钥。** 它是密钥对中最重要的部分。任何获得私钥的人，都能读取所有使用你的公钥加密的消息。
- **使用强密码短语保护私钥。** 如果有人复制了你的密钥文件，密码短语可以阻止对方使用它。
- **直接或通过 PGP 密钥服务器与信任的人分享公钥**，并在依赖该密钥之前，通过其他渠道向密钥所有者核实其指纹。
- **创建密钥时生成撤销证书**，并将其离线保存，这样在密钥丢失或被盗时，你就可以停用该密钥。
- **及时更新软件。** 更新可以修复错误和安全问题。

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## PGP 在Zcash中的应用

一些Zcash软件发布也会使用 PGP 签名。[验证指南](/guides/verifying-zcash-releases)会说明如何在运行下载的文件前检查其GPG签名。
