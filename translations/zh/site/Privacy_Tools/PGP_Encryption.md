<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP) 是一款加密软件包，可通过不安全的信道进行安全通信。PGP 结合使用加密 (encryption) 和数字签名 (digital signatures)，确保只有预期的收件人能够阅读消息，并确保发送者确实是其所声称的身份。

> **了解其局限。** PGP 会加密消息正文和任何附件。它不会隐藏通信双方的身份或主题行，也不提供前向保密 (forward secrecy)：如果有人之后获得了你的私钥，就能读取保存在磁盘上的旧消息。实时聊天请参阅 [安全即时通讯工具](/privacy-tools/secure-messengers)。

## 工具

| 工具 | 平台 | 说明 |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux、macOS、Windows | 免费的开源参考实现。在 Windows 上，它随 [Gpg4win](https://www.gpg4win.org/) 一同提供；在 macOS 上则随 [GPG Suite](https://gpgtools.org/) 一同提供。 |
| [Thunderbird](https://www.thunderbird.net/) | Windows、macOS、Linux | 自版本 78 起，内置了 OpenPGP 支持，因此无需安装额外软件。 |
| [Mailvelope](https://mailvelope.com/) | Chrome、Edge、Firefox | 免费的开源浏览器插件，可为 Gmail 等网页邮箱添加 PGP 功能。 |

更多选项请见 [openpgp.org/software](https://www.openpgp.org/software/)。

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## 生成密钥

PGP 使用一对密钥：你可以分享的**公钥 (public key)**，以及需要保密的**私钥 (private key)**。

<PointList>

<PointItem n="1" title="Open your PGP software">

使用上方列出的任一工具。

</PointItem>

<PointItem n="2" title="Create a new key">

点击 **Generate Key**，然后输入你的姓名和邮箱地址。

</PointItem>

<PointItem n="3" title="Choose the key type">

如果软件提供现代默认选项 Curve25519，请接受该选项。如果选择 RSA，请使用至少 3072 位的密钥；4096 位较为常见。更长的密钥更安全，但这种优势并非无限增加。

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

点击 **Generate**。你设置的密码短语 (passphrase) 会加密保存在磁盘上的私钥，因此请设置一个较长且独特的密码短语。

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## 使用 PGP 收发电子邮件

要给某人写信，你需要对方的**公钥**。你的 PGP 工具会用它加密消息，生成的内容只有拥有收件人**私钥**的人才能读懂。收件人使用自己的私钥解密消息。

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### 加密电子邮件

1. 打开 PGP 软件和你想要加密的电子邮件。
2. 选择收件人的公钥。
3. 点击 **Encrypt**。

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### 解密电子邮件

1. 打开 PGP 软件和加密后的电子邮件。
2. 点击 **Decrypt**。
3. 输入你的密码短语。你的私钥会留在密钥环中，无需将它粘贴到任何地方。

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## 最佳实践

- **妥善保管你的私钥。** 它是这对密钥中最重要的部分。任何拿到私钥的人都能读取所有使用你的公钥加密的消息。
- **使用强密码短语保护私钥。** 如果有人复制了你的密钥文件，密码短语可以阻止他们使用该文件。
- **将公钥分享给你信任的人**，可以直接分享，也可以通过 PGP 密钥服务器分享。在依赖该公钥之前，请通过其他渠道向密钥所有者核对其指纹。
- **创建密钥时生成撤销证书**并离线保存，这样在密钥丢失或被盗时，你就可以废弃该密钥。
- **及时更新软件。** 更新可以修复程序错误和安全问题。

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## PGP 在 Zcash 中的应用

一些 Zcash 软件发布版本也使用 PGP 签名。[验证指南](/guides/verifying-zcash-releases)介绍了如何在运行下载的文件前验证 GPG 签名。
