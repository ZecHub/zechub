[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocol는 Secret Network를 기반으로 구축된 프라이버시 보호 디파이(DeFi) 생태계였습니다. 거버넌스(governance) 및 공동 기금(treasury) 토큰, 프라이버시 중심 스테이블코인(stablecoin), 대출 및 스왑(swap) 기능을 제공했으며, 잔액과 거래(transaction)는 암호화된 상태로 유지되었습니다.

> **상태: 운영 종료 중입니다.** 2026년 6월 Shade 팀은 프로토콜이 유지 관리 모드에 들어간다고 발표했습니다. ShadeX, SILK 발행, 위임 지분(bond), 애널리틱스 및 SHD 스테이킹(staking)을 단계적으로 종료하고, 팀은 별도의 대출 상품인 Feather에 집중하고 있습니다([Feather로 가는 길](https://forum.shadeprotocol.io/t/the-road-to-feather/593)). SHD 보유자는 토큰을 소각해 향후 Feather 할당 등록을 신청할 수 있었지만, 할당량은 보장되지 않았습니다. 이 신청 기간은 이후 앞당겨 종료되었습니다([CryptoSlate, 2026년 8월 21일](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)). 별도로 SCRT Labs는 자체적으로 Secret L1을 개발하는 일을 2026년 9월 1일에 종료한다고 밝혔습니다. 이 페이지는 Shade가 어떤 프로젝트였는지 기록하기 위해 보존되어 있습니다. 현재 운영 중인 프라이버시 도구의 사용 안내로 활용하지 마세요.

## Shade는 어떤 프로젝트였나요?

Shade는 Secret Network에서 운영되었습니다. Secret Network는 Cosmos 기반 레이어 1 블록체인으로, **암호화된 스마트 컨트랙트(smart contract)**를 제공합니다. 컨트랙트의 입력값, 출력값 및 상태는 암호화되므로 데이터가 공개 원장에 기록되지 않습니다. 개발자는 Secret에서 암호화된 데이터를 사용하는 앱을 만들 수 있었고, 크로스체인 메시징을 통해 다른 블록체인에서도 앱을 구축할 수 있었습니다.

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

또한 표준 Cosmos 구성 요소 2가지를 사용했습니다.

- **Cosmos SDK**: 상호 운용 가능한 블록체인을 구축하기 위한 모듈형 프레임워크입니다.
- **Tendermint Core**: 빠른 최종성을 제공하는 비잔틴 장애 허용(BFT) 합의를 구현합니다.

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

이 구성 요소들을 통해 Shade는 암호화된 거래, 프라이빗 자산 관리 및 선택적 공개(selective disclosure)를 제공하면서 더 넓은 Cosmos 생태계의 일부로 남을 수 있었습니다.

## 두 가지 토큰

| 토큰 | 역할 |
| --- | --- |
| **Shade (SHD)** | 공동 기금, 거버넌스 및 수익 공유 토큰입니다. 스테이킹, 거버넌스 제안, 유동성 공급 및 위임 지분에 사용됩니다. |
| **Silk (SILK)** | 프라이버시 중심 스테이블코인입니다. 단일 통화의 가치를 추종하는 대신, 하나의 페그에 의존하지 않도록 가중치를 적용한 통화 바스켓(USD, CAD, EUR, JPY, 금 및 Bitcoin)에 연동되었습니다. |

두 토큰 모두 **viewing keys**를 사용했습니다. 따라서 소유자가 공유하기로 선택하지 않는 한 잔액은 숨겨져 있었습니다.

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## 제공 기능

- **프라이버시.** 암호화된 입력값, 출력값 및 상태 덕분에 잔액과 거래 내역이 공개 원장에 기록되지 않았습니다.
- **안정적인 가치.** Silk는 미국 달러에 의존하지 않고 가치를 유지하는 것을 목표로 했으며, Silk 통화 바스켓을 사용했습니다. 팀은 금과 Bitcoin이 기존 통화보다 가치를 더 잘 유지한다고 주장했습니다.
- **탈중앙화 거버넌스.** 토큰 보유자는 변경 사항을 제안하고 프로토콜의 향후 방향에 투표할 수 있었습니다.
- **상호 운용성.** Cosmos 생태계에 속해 있어 Shade는 다른 체인과 상호 작용하면서 해당 전송 내역을 비공개로 유지할 수 있었습니다.

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## 이 페이지에 포함된 이유

Shade는 Zcash와 별개의 프로젝트입니다. 디파이에 암호화된 상태와 선택적 공개라는 유사한 개념을 적용했기 때문에 다른 프라이버시 도구와 함께 소개합니다. 현재 비공개 방식으로 스왑하거나 가치를 보유할 방법을 찾고 있다면, 사용하기 전에 각 프로젝트의 현재 상태를 확인하고 검증할 수 있는 도구를 우선적으로 이용하세요.

## 링크

- [Shade Protocol 웹사이트](https://shadeprotocol.io/)
- [Feather로 가는 길](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [Shade Protocol란 무엇인가요? (Medium)](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messari 프로필](https://messari.io/project/shade/profile)
