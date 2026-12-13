<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP)는 안전하지 않은 채널을 통해 안전하게 통신할 수 있도록 해 주는 암호학 소프트웨어 패키지입니다. PGP는 암호화(encryption)와 디지털 서명(digital signatures)을 조합해, 의도한 수신자만 메시지를 읽을 수 있고 발신자가 주장하는 본인임을 확인합니다.

> **한계를 알아 두세요.** PGP는 메시지 본문과 첨부 파일을 암호화합니다. 누가 누구에게 글을 쓰는지, 제목 줄은 숨기지 않으며 순방향 비밀성도 제공하지 않습니다. 나중에 누군가 개인 키를 얻으면 디스크에 저장된 예전 메시지를 읽을 수 있습니다. 실시간 채팅은 [보안 메신저](/privacy-tools/secure-messengers)를 참조하세요.

## 도구

| 도구 | 플랫폼 | 참고 |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux, macOS, Windows | 무료 오픈 소스 참조 구현입니다. Windows에는 [Gpg4win](https://www.gpg4win.org/)이, macOS에는 [GPG Suite](https://gpgtools.org/)이 함께 제공됩니다. |
| [Thunderbird](https://www.thunderbird.net/) | Windows, macOS, Linux | 버전 78부터 OpenPGP 지원 기능이 기본 제공되므로 추가 소프트웨어가 필요하지 않습니다. |
| [Mailvelope](https://mailvelope.com/) | Chrome, Edge, Firefox | Gmail과 같은 웹메일에 PGP 기능을 추가하는 무료 오픈 소스 브라우저 확장 프로그램입니다. |

더 많은 옵션은 [openpgp.org/software](https://www.openpgp.org/software/)에서 확인할 수 있습니다.

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## 키 생성하기

PGP는 키 쌍을 사용합니다. 다른 사람과 공유하는 **공개 키**와 비밀로 보관하는 **개인 키**입니다.

<PointList>

<PointItem n="1" title="Open your PGP software">

위에 나온 도구 중 하나를 사용하세요.

</PointItem>

<PointItem n="2" title="Create a new key">

**Generate Key**를 클릭하고 이름과 이메일 주소를 입력하세요.

</PointItem>

<PointItem n="3" title="Choose the key type">

소프트웨어에서 최신 기본값인 Curve25519를 제공한다면 이를 선택하세요. RSA를 선택하는 경우에는 최소 3072비트를 사용하세요. 4096비트도 흔히 사용됩니다. 키가 길수록 더 강력하지만, 어느 정도를 넘어서면 차이가 없습니다.

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

**Generate**를 클릭하세요. 설정한 암호 문구(passphrase)는 디스크에 저장된 개인 키를 암호화하므로, 길고 고유한 문구를 사용하세요.

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## 이메일에 PGP 사용하기

누군가에게 메시지를 보내려면 상대방의 **공개 키**가 필요합니다. PGP 도구는 이 키를 사용해 메시지를 암호화하며, 수신자의 **개인 키**가 없으면 암호화된 메시지를 읽을 수 없습니다. 수신자는 자신의 개인 키로 메시지를 복호화합니다.

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### 이메일 암호화하기

1. PGP 소프트웨어와 암호화할 이메일을 여세요.
2. 수신자의 공개 키를 선택하세요.
3. **Encrypt**를 클릭하세요.

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### 이메일 복호화하기

1. PGP 소프트웨어와 암호화된 이메일을 여세요.
2. **Decrypt**를 클릭하세요.
3. 암호 문구를 입력하세요. 개인 키는 키링에 그대로 보관되므로 어디에도 붙여 넣지 않아도 됩니다.

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## 모범 사례

- **개인 키를 안전하게 보관하세요.** 키 쌍에서 가장 중요한 부분입니다. 개인 키를 가진 사람은 누구나 공개 키로 암호화된 모든 메시지를 읽을 수 있습니다.
- **강력한 암호 문구로 키를 보호하세요.** 암호 문구가 있어야 누군가 키 파일을 복사해도 사용할 수 없습니다.
- **신뢰하는 사람에게 직접 또는 PGP 키 서버를 통해 공개 키를 공유하고**, 키를 믿고 사용하기 전에 다른 채널을 통해 소유자에게 지문을 확인하세요.
- **키를 만들 때 폐기 인증서를 생성해 오프라인에 보관하세요.** 키를 분실하거나 도난당한 경우 폐기할 수 있습니다.
- **소프트웨어를 최신 상태로 유지하세요.** 업데이트는 버그와 보안 문제를 해결합니다.

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## Zcash에서 PGP가 사용되는 곳

일부 Zcash 소프트웨어 릴리스에도 PGP 서명이 사용됩니다. [검증 안내서](/guides/verifying-zcash-releases)에서는 다운로드한 파일을 실행하기 전에 GPG 서명을 확인하는 방법을 설명합니다.
