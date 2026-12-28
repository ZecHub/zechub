[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# 보안 메신저

보안 메신저는 대화 내용을 참여자만 읽을 수 있도록 보호합니다. 이 페이지에서는 종단 간 암호화(End-to-End Encryption, E2EE)가 제공하는 보호 기능과 그 한계, 그리고 Zcash 자체를 사용해 암호화된 메시지를 보내는 방법을 포함해 프라이버시를 지키며 메시지를 주고받는 4가지 방법을 설명합니다.

## 종단 간 암호화가 하는 일

E2EE를 사용하면 발신자의 기기에서 메시지를 암호화하고 수신자의 기기에서만 복호화합니다. 앱 제공업체와 네트워크를 감시하는 사람은 메시지를 전달할 수는 있지만 읽을 수는 없습니다.

- **프라이버시.** 의도한 수신자만 내용을 읽을 수 있으며, 서비스를 운영하는 회사도 읽을 수 없습니다.
- **보안.** 누군가 키를 가지고 있지 않는 한, 가로챈 데이터는 전송 중이나 제공업체의 서버에 저장된 상태에서도 읽을 수 없습니다.
- **제어.** 메시지와 파일, 키를 누가 보관할지 직접 결정할 수 있습니다.

> **한계를 알아두세요.** E2EE는 내용은 보호하지만, 그 주변의 모든 정보까지 보호하지는 않습니다. 앱에 따라 제공업체는 누가 누구와 언제, 어디에서 대화하는지 여전히 알 수 있습니다. 이미 침해된 휴대전화나 보호되지 않는 백업에 저장된 메시지도 보호하지 않습니다. “암호화됨”이라는 말만 보지 말고, 앱이 무엇을 숨기는지 살펴보고 선택하세요.

## 옵션 비교

| 옵션 | 계정 필요 여부 | 적합한 용도 | 알아둘 점 |
| --- | --- | --- | --- |
| Zcash 암호화된 메모 | A Zcash 지갑 | 거래정보 보호 결제와 함께 보내는 짧은 비공개 메모 | 거래당 512바이트, 소액의 수수료, 전달까지 최소 1블록 소요 |
| Signal | 등록할 전화번호 | 일상적인 비공개 채팅과 통화 | 무료이며, 사용자 이름을 사용하면 연락처에 전화번호를 알려주지 않아도 됩니다 |
| Bison Relay | 없음 | 계정 없이 메타데이터를 최소화해 메시지 주고받기 | 모든 메시지는 Decred Lightning Network를 통해 개별 결제해야 합니다 |
| Session | 없음(전화번호나 이메일 불필요) | 메타데이터를 최소화하고 어니언 라우팅을 사용하는 채팅 | 2026년에 자금 조달 문제가 발생했습니다. 아래 참고 사항을 확인하세요 |

## Zcash 암호화된 메모

Zcash 데스크톱 및 모바일 지갑에서는 거래정보 보호 거래와 함께 암호화된 메시지를 보낼 수 있습니다. 메모는 최대 512바이트이며, 수수료는 미국 센트 1센트 미만입니다. 거래정보 보호 거래를 감지하는 방식과 블록 생성 빈도 때문에 메시지가 도착하는 데 1분 이상 걸릴 수 있습니다.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

[z.cash/wallets](https://z.cash/wallets)에서 지갑을 받으세요.

## Signal

Signal은 종단 간 암호화를 사용하는 무료 메신저로, 쉽게 이용할 수 있습니다. 사전 경험이 필요하지 않으며, 비공개 채팅과 통화를 원하는 대부분의 사람에게 좋은 기본 선택입니다.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Signal 다운로드](https://signal.org/download/)

## Bison Relay

Bison Relay는 2022년에 출시되었으며 계정이 필요하지 않습니다. 보내고 받는 각 메시지에 대해 Decred Lightning Network를 통해 개별적으로 결제합니다. 계정을 없애고 메타데이터를 최소화하며 검열을 더 어렵게 만드는 것이 목표입니다.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Bison Relay 다운로드](https://bisonrelay.org/download)

## Session

Session은 민감한 메타데이터를 최소화하도록 설계된 종단 간 암호화 메신저입니다. 전화번호나 이메일 주소 없이 계정을 만들 수 있으며, 메시지는 어니언 라우팅 네트워크를 통해 전달되므로 중앙 서버가 사용자의 IP 주소와 메시지를 함께 볼 수 없습니다.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **현황.** 2026년 4월, Session Technology Foundation은 유급 직원들이 업무를 중단했으며 기부금으로는 2026년 7월 8일까지 필수 서비스만 유지할 수 있어 자원봉사자들이 앱을 관리하게 되었다고 밝혔습니다([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). 2026년 10월에는 순방향 비밀성과 양자 내성 암호화를 추가하는 Protocol v2 사양을 발표했지만, v2는 아직 완전히 출시되지 않았습니다([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). 이 앱에 의존하기 전에 프로젝트의 최신 현황을 확인하세요.

[Session 받기](https://getsession.org)
