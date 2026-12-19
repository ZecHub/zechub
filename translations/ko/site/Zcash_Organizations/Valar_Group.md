# Valar Group

**Valar Group**은 Zcash의 scaling과 ZEC 보유자를 위한 프라이버시 보호 거버넌스를 연구하는 독립 엔지니어링 그룹입니다. 주요 프로젝트는 프라이버시가 보호되는 코인 보유자 투표 시스템인 Shielded Vote와 Project Tachyon와 공동으로 주도하는 Zcash 풀 노드인 [Zakura](/zcash-tech/zakura-node)입니다.

<OrgLinks items='[{"label": "웹사이트", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## 한눈에 보기

| | |
|---|---|
| **책임자** | Osmosis 공동 창립자 Dev Ojha |
| **중점 분야** | 프라이버시 보호 코인 보유자 거버넌스, 풀 노드 소프트웨어, 지갑 동기화 및 네트워크 scaling |
| **주요 프로젝트** | Shielded Vote, Zakura, 프라이빗 정보 검색(PIR) |
| **협력 대상** | Project Tachyon, ZODL, Zcash Foundation 및 Shielded Labs |

Valar Group는 독립 기여자로 활동하며 프로토콜을 소유하지 않습니다. 프로토콜 변경은 여전히 ZIP 제안, 구현, 검토 및 커뮤니티 의견 수렴 절차를 거칩니다. 이 그룹은 이러한 절차를 실질적으로 실행할 수 있도록 시스템을 설계하고 구축해 공개합니다.

## Shielded Vote

Zcash에는 자동화된 온체인 거버넌스가 없습니다. 코인 보유자 투표는 보다 폭넓은 대략적 합의 절차에 반영되는 권고성 신호입니다. Valar Group는 보유자가 신원이나 보유량을 공개하지 않고 거래정보 보호 잔액으로 투표할 수 있도록 **Shielded Vote**를 구축했습니다.

간단히 설명하면 다음과 같습니다.

- **ZEC 1개당 1표입니다.** 스냅샷 높이에서 보유한 Ironwood ZEC는 각각 1표로 계산됩니다. 투표자는 해당 높이에서 사용되지 않은 잔액을 보유하고 있음을 증명하고, 별도의 거버넌스 키로 제어되는 투표 노트를 생성합니다.
- **암호화된 금액입니다.** 각 투표는 암호화된 16개 분할 데이터로 나뉘어 임의의 시점에 제출 서버로 전송되므로, 투표를 그 배경이 되는 노트와 연결할 수 없습니다. 금액은 동형 암호화를 사용해 합산됩니다.
- **프라이버시 보호 증명입니다.** 프라이빗 정보 검색을 사용해 nullifier를 공개하지 않고 노트가 사용되지 않았음을 증명합니다. 포럼 게시글에 따르면 Zellic이 PIR 구성 요소를 감사했습니다.
- **공동 관리입니다.** 제안된 설계에서는 Project Tachyon, Zcash Foundation, ZODL, Shielded Labs 및 Valar Group의 대표 5명 중 2명이 참여하는 코디네이터 다중 서명으로 투표 회차를 생성하고 검증자를 승인합니다. 최소 10명의 검증자가 체인을 운영하고 복호화 키의 분할 키를 보유하며, 최종 집계 결과를 복호화하려면 검증자의 3분의 2가 필요하므로 어느 한 당사자도 개별 투표를 열람할 수 없습니다.

### NU7 투표

Valar Group의 시스템은 2026년에 NU7 코인 보유자 투표를 진행했습니다. 8월 24일 스냅샷 시점에 Ironwood에서 사용할 수 있는 ZEC만 투표할 수 있었으며, 투표는 8월 25일부터 9월 14일까지 진행되었습니다. 자격이 있는 ZEC 약 360만 개 중 거의 240만 개가 참여해, ZEC 참여 기준인 100만 개를 넘었습니다. 투표 결과와 참여 방법은 [거래정보 보호 코인 보유자 투표](/zcash-tech/shielded-coinholder-voting)를 참조하세요.

## Zakura

**Zakura**는 Zebra 코드베이스를 기반으로 구축되고 해당 합의 규칙과 호환되는 Zcash 풀 노드입니다. Valar Group와 Project Tachyon가 공동으로 이끌고 있습니다. 버전 1.0.0은 zcashd의 지원 종료일인 7월 18일에 앞서 2026년 7월 15일에 출시되었습니다. Ironwood을 지원하고, zcashd 인터페이스를 따르는 호환성 모드를 제공하며, 스냅샷에서 시작할 수 있습니다. 기능과 설정 방법은 [Zakura 노드](/zcash-tech/zakura-node)를, Zebra와의 비교는 [풀 노드](/zcash-tech/full-nodes)를 참조하세요.

## 프라이빗 정보 검색

거래정보 보호 지갑은 많은 체인 데이터를 검색해야 합니다. Valar Group는 지갑이 nullifier 전체 집합을 다운로드하지 않고도, 어떤 노트에 관심이 있는지 공개하지 않은 채 필요한 증명을 가져올 수 있도록 PIR 서비스와 라이브러리를 구축합니다. PIR은 Shielded Vote의 핵심 구성 요소이며, 더 폭넓게는 프라이버시를 보호하면서 지갑을 빠르게 동기화하는 것을 목표로 합니다.

## Ironwood

Orchard 취약점이 발견된 후, Project Tachyon, Valar Group 및 ZODL는 [Ironwood](/zcash-tech/ironwood)의 아키텍처를 정립하고 합의 규칙을 작성했으며 형식 검증 작업을 수행했습니다. Shielded Labs와 Zcash Foundation도 참여했으며, Foundation은 Zebra에서 Ironwood를 구현했습니다.

## 관련 페이지

- [Zakura 노드](/zcash-tech/zakura-node): Valar Group가 공동으로 이끄는 풀 노드
- [거래정보 보호 코인 보유자 투표](/zcash-tech/shielded-coinholder-voting): 투표 진행 방식과 참여 방법
- [Project Tachyon](/zcash-tech/project-tachyon): Valar Group가 협력하는 scaling 프로젝트
- [Shielded Labs](/zcash-organizations/shielded-labs): Shielded Vote 다중 서명에 참여하는 5개 조직 중 하나
- [ZODL](/zcash-organizations/zodl): Shielded Vote 다중 서명에 참여하는 또 다른 조직

## 출처

- [코인 보유자 투표 체인](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash 커뮤니티 포럼, 2026년 8월
- [Zcash Q3 보고서: Zakura 출시, 프라이버시 풀 공급량 29%로 회복](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs
