[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# 2단계 인증 하드웨어 기기

데이터 보안과 프라이버시는 개인과 기업 모두에게 매우 중요한 문제입니다. 사이버 공격과 데이터 유출이 점점 더 흔해지고 있으며, 민감한 데이터를 보호하고 프라이버시를 지키기 위해 선제적인 조치를 취하는 것이 중요합니다. 이러한 조치 중 하나는 하드웨어 보안 키(hardware security key)를 사용하는 것입니다. 하드웨어 보안 키는 기기와 데이터를 보호하는 데 한층 더 강력한 보안 기능을 제공합니다.

## 하드웨어 키란 무엇인가요?

하드웨어 보안 키는 계정과 기기를 보호하기 위해 이중 인증(two-factor authentication, 2FA)에 사용하는 물리적 기기입니다. 사용자 이름과 비밀번호를 함께 사용해 인증하며, 권한이 있는 사용자만 계정과 데이터에 접근할 수 있도록 합니다.

하드웨어 보안 키는 USB 드라이브, NFC 카드 또는 Bluetooth 기기 등 다양한 형태로 제공됩니다.

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## 작동 방식

이 기술을 지원하는 웹사이트나 플랫폼에서 하드웨어 보안 키를 통한 2FA를 활성화해야 합니다. 예를 들어 Binance 및 Coinbase 거래소에서 사용할 수 있습니다.

YubiKey와 같은 하드웨어 보안 키를 사용하면 데스크톱이나 노트북, 스마트폰의 USB 또는 Type-C 포트에 키를 연결하기만 하면 됩니다. 그러면 키가 인증을 대신 완료합니다.

## 하드웨어 보안 키를 사용하는 이유

하드웨어 보안 키는 FIDO U2F 또는 FIDO2/WebAuthn와 함께 사용할 때, 입력할 코드를 생성하는 대신 새로운 인증 요청에 서명해 사용자를 인증합니다. 서비스에는 공개 키가 보관되고, 개인 키는 인증 기기에 남아 있습니다. 인증 정보는 해당 서비스에 한정되며, 브라우저는 피싱을 방지하기 위해 인증을 요청하는 서비스의 신원을 확인합니다. 이러한 이점은 FIDO 인증 방식에 해당하며, 여러 프로토콜을 지원하는 키가 제공할 수 있는 모든 방식에 적용되는 것은 아닙니다. 사용하려는 방식이 서비스, 브라우저, 기기 및 연결 유형에서 지원되는지 확인하세요. [Yubico의 WebAuthn 소개](https://developers.yubico.com/WebAuthn/)와 [FIDO2/WebAuthn 개발자 안내서](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/)를 참고하세요.

## 구매 전 확인 사항

### 호환성

아니요. 하드웨어 보안 키는 다양한 형식으로 제공되며, 모든 기기와 운영체제에서 호환되는 것은 아닙니다. 키를 구매하기 전에 사용 중인 기기 및 운영체제와 호환되는지 확인하세요.

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### 하나의 키로 여러 계정 보호하기

네. 하나의 하드웨어 보안 키로 여러 웹사이트와 서비스의 계정을 보호할 수 있습니다.

### 키를 분실한 경우

하드웨어 보안 키를 분실하면 계정이 차단될 위험이 있습니다. 이러한 상황을 피하려면 예비 키를 준비하거나 다른 인증 방식을 마련해 두는 것이 좋습니다.

## 세 가지 키 비교

시중에서 판매되는 2FA 하드웨어 기기의 예를 몇 가지 살펴보겠습니다.

| 키 | 연결 방식 | 표준 | 알아둘 점 |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A(어댑터 사용 시 USB-C) 또는 NFC | FIDO U2F 및 다양한 서비스 | 작고 튼튼하며 방수 기능 제공 |
| Thetis Fido U2F | USB, 접이식 디자인 | FIDO U2F만 지원 | 가격 대비 성능이 뛰어남. Bluetooth, UAF 또는 OTP는 지원하지 않음 |
| CryptoTrust OnlyKey | 키패드 내장 USB | FIDO2 U2F, Yubico OTP, TOTP | OTP 계정, 비밀번호 및 사용자 이름을 각각 24개 저장. 인터페이스가 다소 불편함 |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

다양한 보안 키에서 사용하는 FIDO U2F 개방형 인증 표준을 공동 개발한 Yubico가 제조한 YubiKey 5 NFC는 기기를 안전하게 보호해 줍니다. 이름에서 알 수 있듯이 USB-A(어댑터를 사용하면 USB-C) 또는 NFC로 작동합니다.

Google Chrome, Facebook, Dropbox, LastPass, 1Password 등 다양한 서비스와 별도의 설정 없이 호환됩니다. YubiKey 5는 작고 튼튼하며 가볍고, 방수 기능까지 갖추고 있습니다.

서비스의 안내에 따라 키를 USB 포트에 연결하면 YubiKey를 문제없이 두 번째 U2F 인증 수단으로 설정할 수 있습니다. 키의 금색 원을 누르거나 터치하면 키가 등록됩니다. 다음에 로그인할 때는 비밀번호를 입력하고 키를 연결한 다음 터치하기만 하면 됩니다.

### Thetis Fido U2F 보안 키

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

가격 대비 성능이 뛰어난 보안 키를 찾고 있다면 Thetis의 이 모델을 고려해 보세요. 이 모델에는 Bluetooth가 내장되어 있지 않으며(더 비싼 모델에는 탑재되어 있습니다), FIDO U2F 표준만 지원하므로 UAF 또는 OTP와 호환되지 않습니다. 하지만 Windows, macOS 또는 Linux에서 Chrome이나 Opera를 브라우저로 사용하면 웹사이트에 안전하게 접속할 수 있습니다.

이 합리적인 가격의 보안 키는 회전식 알루미늄 케이스를 갖춘 작고 접이식 디자인입니다. 덕분에 휴대 중 커넥터가 노출되어 손상되는 것을 방지합니다. 검정색, 금색, 은색의 세 가지 색상으로 제공됩니다.

플라스틱 케이스는 튼튼하고 내구성도 꽤 좋지만, 가방에 넣을 때 무거운 물건과 함께 두지 않는 편이 좋습니다. 키의 구멍이 충분히 크지 않아 키체인이나 랜야드를 연결할 수 있는 방법이 제한적입니다.

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

이름에서 알 수 있듯이 OnlyKey에는 경쟁 제품에 없는 유용한 기능이 있습니다. 컴퓨터에 설치된 키로거를 우회할 수 있는 키패드가 내장되어 있어, 컴퓨터나 웹사이트가 침해된 경우에도 온라인 계정을 안전하게 보호할 수 있습니다. FIDO 2 U2F, Yubico OTP, TOTP 등 다양한 2FA 방식을 지원합니다.

일반적인 용도로는 최고의 비밀번호 관리자가 아니지만, OnlyKey 하나에 OTP 계정 24개, 비밀번호 24개, 사용자 이름/URL 24개를 저장할 수 있습니다. 여러 비밀번호를 외우기 어렵고 키가 대신 관리해 주기를 바란다면 매우 유용한 기능입니다.

암호화된 백업, 일정 횟수 이상 잘못 입력하면 기기의 데이터를 지우는 자체 파괴 기능, 새 기능을 이용할 수 있도록 펌웨어를 업데이트하는 기능 등을 제공합니다. 단점은 사용자 인터페이스가 매우 불편하다는 점입니다.

## Google 계정에 키 추가하기

이제 2FA 하드웨어 키가 무엇이고 어떻게 작동하는지 알게 되었으니, 키를 Google 계정에 연결하는 방법을 살펴보겠습니다.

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
