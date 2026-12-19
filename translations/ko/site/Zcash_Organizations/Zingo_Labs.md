# Zingo Labs

**Zingo Labs**은 지갑(wallet)과 인프라(infrastructure)를 위한 Zcash 소프트웨어를 개발하는 오픈 소스 팀입니다. 모바일과 데스크톱용 **Zingo** 지갑, **Zingolib** 지갑 라이브러리, 그리고 지갑과 블록 탐색기(block explorer)에 서비스를 제공하는 인덱서(indexer)인 **Zaino**를 개발합니다. 이 인덱서는 Zebra 노드(node)에서 데이터를 제공합니다.

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## 한눈에 보기

| | |
|---|---|
| **제품** | Zingo 지갑(모바일 및 데스크톱), Zingolib, Zaino, zingo-cli |
| **기타 프로젝트** | Z3 스택 관련 작업, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **자금 지원** | Zcash Community Grants 및 기타 생태계 자금 지원 |
| **협력 대상** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Zingo 지갑

Zingo는 Android, iOS 및 데스크톱에서 사용할 수 있는 Zcash 지갑입니다. Zingolib를 기반으로 개발되었으며, 주소록과 거래정보 보호 메모(shielded memos), 여러 언어를 지원합니다. 다운로드는 [zingolabs.org](https://zingolabs.org/)에서 이용할 수 있습니다.

- **Ironwood.** Zingo는 2026년 7월 28일 네트워크 업그레이드(network upgrade)가 활성화되었을 때 Ironwood 지원을 출시했습니다. 보내는 자금은 Ironwood으로 들어가고, 잔돈은 Orchard에 남습니다. iOS 버전은 Apple의 심사로 출시가 지연되었습니다. Zingo는 해당 버전에 아직 Nym 믹스넷 프라이버시 기능이 포함되지 않았다고 밝혔습니다.
- **Zingo 3.0(10월 31일).** 모바일 앱에 NU7 지원 기능과 견적, 입금, 실시간 추적 및 내역을 제공하는 스왑 탭이 추가되었으며, SwapKit 익스플로러와 연동되었습니다. 주요 화면도 새롭게 디자인했습니다.

다른 지갑과의 비교는 [지갑 목록](/wallets)을 참고하세요. 앱은 반드시 공식 사이트나 스토어 페이지에서 다운로드하고, 업데이트하기 전에 출시 정보를 확인하세요.

## Zingolib 및 zingo-cli

**Zingolib**는 Zingo의 기반이 되는 Rust 라이브러리입니다. 다른 앱에서 지갑 기능을 사용할 수 있게 하며, **zingo-cli**는 Zaino 같은 인덱서와 통신하는 명령줄 라이트 지갑(command-line light wallet)입니다. [Zingolib와 Zaino 튜토리얼](/guides/zingolib-and-zaino-tutorial)을 참고하세요.

## Zaino

**Zaino**는 Zcash 블록체인(blockchain)을 위한 Rust 인덱서입니다. [Zebra](/zcash-tech/zebra-full-node) 검증자(validator)에서 체인 데이터를 읽어 지갑, 익스플로러 및 기타 클라이언트에 제공합니다. 여기에는 확정된 체인과 멤풀(mempool)도 포함됩니다. [Z3 스택](/zcash-tech/z3-stack)의 일부이며, lightwalletd를 대체하는 경로입니다. zcashd는 2026년 7월 18일 지원이 종료되었습니다. [Zaino](/zcash-tech/zaino)를 참고하세요.

Zaino는 Zcash Community Grants를 통해 자금을 지원받았습니다. 2026년 5월에 제안된 1년 유지보수 개발 지원금은 Zaino가 프로덕션 환경에서 사용할 준비가 될 때까지 2026년 6월에 보류되었습니다. 현재 상태는 프로젝트의 출시 정보를 확인하세요.

## 기타 프로젝트

| 프로젝트 | 설명 |
|---|---|
| Z3 | zcashd를 Zebra, Zaino 및 Zallet로 대체하려는 작업입니다. Zingo 팀은 개발 시간 중 대부분을 이 작업에 쓴다고 합니다Rust |
| ZeWIF | Blockchain Commons와 함께 개발한 지갑 상호 교환 형식입니다 |
| ZExCavator | 오래된 지갑 파일을 복구하기 위한 프로젝트로, James Katz가 Zcash Brasil 커뮤니티와 함께 시작했습니다. 현재 진행 중인 작업입니다. 복구 방법은 [자금 복구](/using-zcash/recovering-funds)를 참고하세요 |
| Chasqui | Zcash 통계를 수집하고 정제하는 프로젝트입니다 |
| zcash-local-net | 통합 테스트(integration testing)를 위해 Zcash 노드, 인덱서 및 라이트 클라이언트를 시작하고 관리하는 도구입니다 |

## 로마 해크페스트

2026년 2월에 승인된 Zcash Community Grants 개발 지원금으로 5월 로마에서 열린 2주간의 Zingo Labs 해크페스트 비용을 충당했습니다. 후속 게시물에 따르면, 참가자들은 Nym 믹스넷을 Zingolib에 통합했습니다. 이에 따라 Zingolib 기반 지갑은 Nym를 통해 네트워크로 거래를 전송할 수 있습니다. 참가자들은 Zcash Dev Summit, ZKProof 및 Eurocrypt에도 참석했습니다.

## 관련 페이지

- [Zaino](/zcash-tech/zaino): 인덱서 상세 정보
- [Z3 스택](/zcash-tech/z3-stack): Zebra, Zaino 및 Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation): Zebra를 유지 관리하고 Zaino에서 Zingo Labs와 협력합니다
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): Zingo Labs 프로젝트에 자금을 지원합니다
- [자금 복구](/using-zcash/recovering-funds): 오래된 지갑을 위한 도구

## 출처

- [Ironwood, Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833)에서, Zcash 커뮤니티 포럼, 2026년 7월 28일
- [Zingo 3.0.0 버전 출시](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs: 모두가 함께 만드는, 모두를 위한 Zcash](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), Zcash 커뮤니티 포럼
- [Zingo Labs 해크페스트, 개발 지원금 제안서](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) 및 [Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849), Zcash 커뮤니티 포럼
