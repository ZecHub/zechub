[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocol는 Secret Network(시크릿 네트워크)를 기반으로 구축된 프라이버시 보호 디파이(DeFi) 생태계였습니다. 거버넌스 및 공동 기금 토큰, 프라이버시 중심 스테이블코인, 대출 및 스왑을 제공했으며, 잔액과 거래 정보는 암호화된 상태로 유지되었습니다.

> **상태: 운영 종료 진행 중.** 2026년 6월 Shade 팀은 프로토콜이 유지보수 모드에 들어간다고 발표했습니다. ShadeX, SILK 발행, 위임 지분, 분석 기능, SHD 스테이킹을 종료하는 절차가 진행 중이며, 팀은 별도의 대출 상품인 Feather에 집중하고 있습니다([Feather로 가는 길](https://forum.shadeprotocol.io/t/the-road-to-feather/593)). SHD 보유자는 토큰을 소각해 향후 Feather 배정을 신청할 수 있었지만, 배정량은 보장되지 않았습니다. 신청 기간은 이후 앞당겨졌으며 현재는 종료되었습니다([CryptoSlate, 21 August 2026](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)). 별도로 SCRT Labs는 2026년 9월 1일 Secret L1 자체 개발을 종료하겠다고 밝혔습니다. 이 페이지는 Shade가 어떤 프로젝트였는지 기록하기 위해 유지됩니다. 현재 운영 중인 프라이버시 도구의 사용 안내로 이용하지 마세요.

## Shade는 무엇이었나요?

Shade는 Cosmos 기반 레이어 1인 Secret Network에서 운영되었습니다. Secret Network는 **암호화된 스마트 컨트랙트(encrypted smart contracts)**를 지원합니다. 컨트랙트의 입력, 출력 및 상태가 암호화되므로 데이터는 공개 원장에 기록되지 않습니다. 개발자는 Secret에서 암호화된 데이터를 사용하는 앱을 만들 수 있었으며, 크로스체인 메시징을 통해 다른 블록체인에서도 앱을 구축할 수 있었습니다.

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

또한 표준 Cosmos 구성 요소 2가지를 사용했습니다.

- **Cosmos SDK**는 상호운용 가능한 블록체인을 구축하기 위한 모듈형 프레임워크입니다.
- **Tendermint Core**는 빠른 확정성을 갖춘 비잔틴 장애 허용(BFT) 합의를 제공합니다.

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

이 구성 요소들을 바탕으로 Shade는 암호화된 거래, 프라이빗 자산 관리 및 선택적 공개(selective disclosure)를 제공하면서 더 넓은 Cosmos 생태계의 일부로 남을 수 있었습니다.

## 토큰 2종

| 토큰 | 역할 |
| --- | --- |
| **Shade (SHD)** | 공동 기금, 거버넌스 및 수익 공유 토큰입니다. 스테이킹, 거버넌스 제안, 유동성 공급 및 위임 지분(bonds, 담보로 제공하는 스테이킹 지분)에 사용됩니다. |
| **Silk (SILK)** | 프라이버시 중심 스테이블코인입니다. 단일 통화의 가치를 추적하는 대신, 단일 페그에 의존하지 않도록 가중치가 적용된 통화 바스켓(미국 달러, 캐나다 달러, 유로, 일본 엔, 금 및 Bitcoin)에 연동되었습니다. |

두 토큰 모두 **viewing keys**를 사용했으므로, 소유자가 공유하기로 선택하지 않는 한 잔액은 숨겨졌습니다.

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## 제공 기능

- **프라이버시.** 암호화된 입력, 출력 및 상태 덕분에 잔액과 거래 내역이 공개 원장에 기록되지 않았습니다.
- **안정적인 가치.** Silk는 미국 달러에 의존하지 않고 가치를 유지하는 것을 목표로 했으며, Silk 통화 바스켓을 사용했습니다. 팀은 금과 Bitcoin이 전통적인 통화보다 가치를 더 잘 유지한다고 주장했습니다.
- **탈중앙화된 거버넌스.** 토큰 보유자는 변경 사항을 제안하고 프로토콜의 방향에 투표할 수 있었습니다.
- **상호운용성.** Cosmos 생태계의 일부였으므로 Shade는 다른 체인과 상호작용하면서도 전송 정보를 기밀로 유지할 수 있었습니다.

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## 여기에 소개된 이유

Shade는 Zcash와 별개의 프로젝트입니다. 디파이에 유사한 아이디어, 즉 암호화된 상태와 선택적 공개를 적용했기 때문에 다른 프라이버시 도구와 함께 소개합니다. 현재 비공개로 스왑하거나 가치를 보관할 방법을 찾고 있다면, 프로젝트를 사용하기 전에 현재 상태를 확인하고 검증할 수 있는 도구를 우선적으로 선택하세요.

## 링크

- [Shade Protocol 웹사이트](https://shadeprotocol.io/)
- [Feather로 가는 길](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [Shade Protocol란 무엇인가요? (Medium)](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messari 프로필](https://messari.io/project/shade/profile)
