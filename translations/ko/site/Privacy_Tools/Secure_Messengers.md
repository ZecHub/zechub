[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# 보안 메신저

보안 메신저는 대화 내용을 대화에 참여한 사람만 읽을 수 있도록 합니다. 이 페이지에서는 종단 간 암호화(end-to-end encryption, E2EE)가 어떤 기능을 제공하고 어디까지 보호하는지, 그리고 Zcash 자체를 사용해 암호화된 메시지를 보내는 방법을 포함해 프라이버시를 지키며 메시지를 주고받는 4가지 방법을 설명합니다.

## 종단 간 암호화의 기능

E2EE를 사용하면 메시지가 보낸 사람의 기기에서 암호화되고 받는 사람의 기기에서만 복호화됩니다. 앱 제공업체와 네트워크를 감시하는 사람은 메시지를 전달할 수는 있지만 읽을 수는 없습니다.

- **프라이버시(privacy).** 의도한 수신자만 내용을 읽을 수 있으며, 서비스를 운영하는 회사조차 읽을 수 없습니다.
- **보안(security).** 누군가 키를 가지고 있지 않는 한, 가로챈 데이터는 전송 중에도 제공업체의 서버에 저장되어 있는 동안에도 읽을 수 없는 상태로 유지됩니다.
- **통제(control).** 메시지, 파일, 키를 누가 보관할지 직접 결정할 수 있습니다.

> **한계를 알아두세요.** E2EE는 콘텐츠를 보호하지만, 콘텐츠를 둘러싼 모든 것을 보호하지는 않습니다. 앱에 따라 제공업체는 누가 누구와 언제, 어디에서 대화하는지 확인할 수 있습니다. 이미 침해된 휴대전화나 보호되지 않은 백업에 저장된 메시지도 보호하지 못합니다. “암호화”라는 말만 볼 것이 아니라, 앱이 무엇을 숨겨 주는지 살펴보고 선택하세요.

## 옵션 비교

| 옵션 | 필요한 계정 | 적합한 용도 | 알아둘 점 |
| --- | --- | --- | --- |
| Zcash 암호화된 메모 | Zcash 지갑 | 거래정보 보호 결제와 함께 보내는 짧은 비공개 노트 | 거래당 512바이트, 적은 수수료, 전달까지 최소 1블록 소요 |
| Signal | 가입 시 전화번호 필요 | 일상적인 비공개 채팅과 통화 | 무료이며, 사용자 이름을 사용하면 연락처에 전화번호를 공유하지 않아도 됩니다 |
| Bison Relay | 필요 없음 | 계정 없이 메타데이터를 최소화해 메시지 주고받기 | 모든 메시지는 Decred Lightning Network를 통해 유료로 전송됩니다 |
| Session | 필요 없음(전화번호나 이메일 불필요) | 메타데이터를 최소화하고 어니언 라우팅을 사용하는 채팅 | 2026년 자금 조달에 어려움이 있었습니다. 아래 참고 내용을 확인하세요 |

## Zcash 암호화된 메모

Zcash 데스크톱 및 모바일 지갑에서는 거래정보 보호 거래와 함께 암호화된 메시지를 보낼 수 있습니다. 메모는 최대 512바이트까지 가능하며, 수수료는 미국 센트 1센트 미만입니다. 거래정보 보호 거래를 감지하는 방식과 블록이 생성되는 빈도 때문에 메시지 전달에 1분 이상 걸릴 수 있습니다.

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

[z.cash/wallets](https://z.cash/wallets)에서 지갑을 받으세요.

## Signal

Signal은 종단 간 암호화를 제공하는 무료의 사용하기 쉬운 메신저입니다. 사전 경험이 필요하지 않으며, 비공개 채팅과 통화를 원하는 대부분의 사람에게 적합한 기본 선택지입니다.

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[Signal 다운로드](https://signal.org/download/)

## Bison Relay

Bison Relay는 2022년에 출시되었으며 계정이 필요하지 않습니다. 보내고 받는 각 메시지에는 Decred Lightning Network를 통한 개별 수수료가 부과됩니다. 계정을 없애고 메타데이터를 최소화해 검열을 더 어렵게 만드는 것이 목표입니다.

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[Bison Relay 다운로드](https://bisonrelay.org/download)

## Session

Session은 민감한 메타데이터를 최소화하도록 설계된 종단 간 암호화 메신저입니다. 전화번호나 이메일 주소 없이 계정을 만들 수 있으며, 메시지는 어니언 라우팅 네트워크를 통해 이동하므로 중앙 서버는 사용자의 IP 주소와 메시지를 함께 확인할 수 없습니다.

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **상태.** 2026년 4월 Session Technology Foundation은 유급 직원이 업무를 중단했으며, 기부금으로는 필수 서비스만 2026년 7월 8일까지 유지할 수 있어 자원봉사자들이 앱을 관리하게 되었다고 밝혔습니다([It's FOSS](https://itsfoss.com/news/session-call-for-donations/)). 2026년 10월에는 순방향 비밀성과 양자 내성 암호화를 추가하는 Protocol v2 사양을 공개했지만, v2는 아직 완전히 출시되지 않았습니다([CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)). 이 앱에 의존하기 전에 프로젝트의 최신 상태를 확인하세요.

[Session 받기](https://getsession.org)
