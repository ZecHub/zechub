<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# 풀 노드

풀 노드(full node)는 Zcash 블록체인(blockchain)의 전체 사본을 보관하고, 새 블록(block)과 거래(transaction)가 합의(consensus) 규칙을 따르는지 확인합니다. 직접 운영하면 다른 사람의 서버를 신뢰하는 대신 체인(chain)을 직접 검증할 수 있습니다.

## 한눈에 보기

<FaqGlance items='[{"label":"Zebra · 권장","text":"Zcash Foundation, Rust로 작성되었습니다. 독립적으로 구현되었습니다. 지갑은 별도입니다(Zallet).","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · 대안","text":"Project Tachyon과 함께 Valar Group. Zebra의 합의 규칙을 따르는 포크이며, 지갑은 별도입니다.","href":"/zcash-tech/zakura-node"},{"label":"zcashd · 지원 종료","text":"Electric Coin Company. 지갑이 내장된 최초 구현입니다. 2026년 7월 18일에 중단되었습니다.","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **어떤 것을 사용해야 하나요:** 지금 Zebra(`zebrad`)을 설치하세요. zcashd은 더 이상 사용할 수 없습니다. 지원 종료에 따른 중단이 2026년 7월 18일 블록 높이 3417100에서 발생했으며, 해당 노드는 더 이상 시작되지 않습니다. 이제 노드와 지갑은 별도의 프로그램이며, Zallet은 노드에 연결해 키를 보관합니다.

## 동기화 및 요구 사항

| | Zebra | Zakura |
|---|---|---|
| **최신 릴리스** | 7.0.0 (2026년 10월 30일) | 1.8.3 (2026년 11월 5일) |
| **초기 동기화** | 제네시스부터 시작하며, Zakura 자체 비교에 따르면 약 20시간 | Zakura에 따르면 약 5배 빠름 |
| **빠른 시작** | 없음 | 체인 스냅샷: 아카이브는 약 37분, 프루닝된 버전은 2분 미만 |
| **디스크 공간(메인넷)** | 약 300 GB이며 계속 증가 | 프루닝된 스냅샷 사용 시 약 11 GB |
| **하드웨어** | 코어 4개, RAM 16 GB 권장(최소 코어 2개, 4 GB) | [다운로드 안내](https://zakura.com/download/) 참조 |
| **포트** | 메인넷 8233, 테스트넷 18233 | 동일한 프로토콜 포트 |
| **자세히 보기** | [Zebra 풀 노드](/zcash-tech/zebra-full-node) | [Zakura 노드](/zcash-tech/zakura-node) |

Zakura의 동기화 속도와 스냅샷 시간은 프로젝트 자체 측정값이며, 독립적인 테스트 결과가 아닙니다.

> **NU7 업그레이드:** NU7은 2026년 11월 6일 블록 높이 3,543,405에서 메인넷에 활성화되었으며, Zebra 7.0.0은 이를 지원합니다. 메인넷 노드는 합의 체인을 따라가려면 NU7을 지원하는 버전을 실행해야 합니다. Zebra 7은 또한 처음 시작할 때 데이터베이스를 v28 형식에서 v29 형식으로 마이그레이션하며, 재동기화는 필요하지 않습니다. 그러나 Zebra 6.x는 v29를 읽을 수 없으므로 이전 버전으로 되돌리려면 전체를 다시 동기화해야 합니다. 업그레이드하기 전에 `state/v28` 디렉터리를 백업하세요. 현재 버전은 [Zebra 릴리스](https://github.com/ZcashFoundation/zebra/releases)에서 확인하세요.

## 풀 노드의 역할

풀 노드는 블록체인의 전체 사본을 실행하고 프로토콜의 기능을 사용할 수 있게 합니다. 제네시스 이후 발생한 모든 거래의 전체 기록을 보관하므로, 새 거래와 블록이 추가될 때 그 유효성을 검증할 수 있습니다.

## 구현체

### Zebra

Zebra는 Zcash Foundation가 개발하고 Rust로 작성한 독립적인 프로덕션용 풀 노드입니다. 블록과 거래를 검증하고, 피어 투 피어 네트워크에 참여하며, 애플리케이션용 RPC 인터페이스를 제공합니다.

지갑은 별도 구성 요소입니다. [Zallet](https://github.com/zcash/zallet)은 Zebra 노드에 연결해 키와 잔액을 관리합니다. 이는 노드와 지갑을 하나의 프로세스에 묶었던 zcashd을 대체합니다.

거래정보 보호 경량 지갑에 서비스를 제공하려면 노드와 함께 인덱서를 실행해야 합니다. 널리 사용되는 [lightwalletd](https://github.com/zcash/lightwalletd) 또는 새로 개발된 [Zaino](/zcash-tech/zaino)를 사용할 수 있습니다.

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- 설정 방법은 [Zebra 북](https://zebra.zfnd.org)을 참조하세요.
- [Zebra 풀 노드](/zcash-tech/zebra-full-node): 설치 절차, 구성 및 하드웨어 요구 사항

### Zakura

Zakura는 Zebra에서 포크되어 Valar Group와 Project Tachyon이 함께 개발하는 두 번째 합의 규칙 호환 풀 노드입니다. 동일한 프로토콜 규칙을 따르며, 더 빠른 동기화, 블록 프루닝, 그리고 zcashd RPC 호환성 계층을 제공합니다. [Zakura 노드](/zcash-tech/zakura-node)를 참조하세요.

### zcashd(지원 종료)

> **zcashd은 지원이 종료되었습니다.** Electric Coin Company [지원 종료를 발표했습니다](https://z.cash/support/zcashd-deprecation/). 자동 지원 종료 중단은 2026년 7월 18일 블록 높이 3417100에서 발생했습니다. 수정되지 않은 zcashd 6.20.0 노드는 모두 해당 높이에서 종료되었고 다시 시작되지 않으며, 이 소프트웨어는 NU6.3을 지원하지 않습니다. Zebra을 사용하세요. zcashd `wallet.dat`을 보유하고 있다면 [마이그레이션 안내: zcashd에서 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)을 참조하세요.

zcashd은 Zcash의 최초 풀 노드로, Electric Coin Company가 개발하고 유지 관리했으며, RPC 인터페이스를 통해 애플리케이션에 기능을 제공했습니다. [lightwalletd](https://github.com/zcash/lightwalletd)은 풀 노드 기반 애플리케이션의 한 예입니다. 이를 사용하면 개발자가 노드와 직접 통신하지 않고도 모바일에 적합한 거래정보 보호 경량 지갑을 제공할 수 있습니다. 참고 자료: [zcashd 책](https://zcash.github.io/zcash/).

## 직접 노드를 운영해야 하는 이유

- **네트워크 건전성.** 모든 노드는 탈중앙화(decentralization)를 지원하고, 적대적인 통제를 막는 데 도움을 주며, 일부 유형의 장애에도 네트워크가 회복력을 유지하도록 합니다. DNS 시더는 신뢰할 수 있는 노드 목록을 제공하여 거래가 전파될 수 있게 합니다.
- **독립적인 검증.** 모든 거래와 블록을 직접 확인하므로, 제삼자 서비스에 검증을 맡길 때 발생할 수 있는 일부 프라이버시(privacy) 위험을 피할 수 있습니다.
- **비공개 연결.** 자체 노드는 [Tor](https://zcash.github.io/zcash/user/tor.html)을 통해 네트워크에 연결할 수 있으며, 다른 사용자는 노드의 .onion 주소를 통해 비공개로 노드에 접속할 수 있습니다.
- **채굴.** 채굴자(miner)는 `getblocktemplate` 및 `getmininginfo`와 같은 채굴(mining) RPC를 사용하려면 풀 노드가 필요합니다. [채굴 안내](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html) 또는 [Zcash 채굴자](https://forum.zcashcommunity.com/c/mining/13)를 다루는 커뮤니티 포럼 페이지를 참조하세요.
- **네트워크 데이터.** 플랫폼의 예로는 [Zcash 블록 탐색기](https://mainnet.zcashexplorer.app)와 [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec)가 있습니다. 테스트 실행, 개선 사항 제안, 메트릭 제공으로도 기여할 수 있습니다.

## 흔히 하는 실수

- zcashd을 빌드하거나 설치한 뒤 정상 작동하는 노드가 생길 것으로 기대하는 것. zcashd은 지원 종료 높이에서 중단되었으며 다시 시작되지 않습니다.
- 노드를 실행하면 모바일 지갑이 자동으로 해당 노드를 사용한다고 생각하는 것. 경량 지갑은 자체 노드를 지정하기 전까지 설정된 서버와 계속 통신합니다. [경량 지갑 노드](/zcash-tech/lightwallet-nodes)를 참조하세요.
- `zebrad`만 실행하고 경량 지갑이 연결되기를 기대하는 것. 노드 옆에서 인덱서를 함께 실행해야 하며, lightwalletd 또는 [Zaino](/zcash-tech/zaino)를 사용할 수 있습니다.
- 노드에서 지갑 RPC를 찾는 것. 키와 잔액 관리는 Zallet로 옮겨졌습니다.

## 관련 페이지

- [Zebra 풀 노드](/zcash-tech/zebra-full-node) - 권장 노드 설치, 구성 및 실행
- [Zakura 노드](/zcash-tech/zakura-node) - Zebra에서 포크된 두 번째 노드 구현체
- [경량 지갑 노드](/zcash-tech/lightwallet-nodes) - 경량 지갑이 조회하는 서버
- [Zaino](/zcash-tech/zaino) - 경량 지갑에 서비스를 제공하는 Rust 인덱서
- [Zinder](/zcash-tech/zinder) - Zcash Foundation의 Zebra 및 Zakura용 알파 인덱서
- [NixOS에서 Zcash 서비스 실행](/guides/zcash-nixos) - zcash.nix를 사용해 Zebra, Zakura 및 인덱서를 샌드박스형 NixOS 서비스로 실행
- [Zcash 지갑 동기화](/zcash-tech/zcash-wallet-syncing) - 동기화가 현재 방식으로 작동하는 이유

## 더 알아보기

- [지원 문서](https://zcash.readthedocs.io/en/latest/)
- [Discord 서버](https://discord.gg/zcash)를 참조하거나 [X](https://X.com/ZecHub)에서 문의하세요.
