# Valar Group

**Valar Group**은 ZEC 보유자를 위한 프라이버시 보호 거버넌스(privacy governance)와 Zcash의 scaling을 연구하는 독립 엔지니어링 그룹입니다. 주요 프로젝트는 프라이버시를 보호하는 코인 보유자 투표 시스템인 Shielded Vote와 Project Tachyon와 공동으로 주도하는 Zcash 풀 노드(full node)인 [Zakura](/zcash-tech/zakura-node)입니다.

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## 한눈에 보기

| | |
|---|---|
| **주도자** | Dev Ojha, Osmosis의 공동 창립자 |
| **중점 분야** | 프라이버시를 보호하는 코인 보유자 거버넌스, 풀 노드 소프트웨어, 지갑 동기화 및 네트워크 scaling |
| **주요 프로젝트** | Shielded Vote, Zakura, 개인 정보 검색(Private Information Retrieval, PIR) |
| **협력 대상** | Project Tachyon, ZODL, Zcash Foundation 및 Shielded Labs |

Valar Group는 독립적인 기여자로 활동하며 프로토콜을 소유하지 않습니다. 프로토콜 변경은 여전히 ZIP 제안, 구현, 검토 및 커뮤니티 의견 표명 절차를 거칩니다. 이러한 절차를 실질적으로 가능하게 하는 시스템을 설계하고 구축해 공개하는 것이 역할입니다.

## Shielded Vote

Zcash에는 자동화된 온체인 거버넌스가 없습니다. 코인 보유자 투표는 더 넓은 대략적 합의 과정에 반영되는 자문 성격의 신호입니다. Valar Group은 보유자가 신원이나 보유량을 공개하지 않고 거래정보 보호 잔액으로 투표할 수 있도록 **Shielded Vote**를 만들었습니다.

작동 방식을 간단히 살펴보면 다음과 같습니다.

- **ZEC 1개당 1표입니다.** 스냅샷 높이에서 보유한 Ironwood ZEC마다 1표로 계산됩니다. 투표자는 해당 높이에서 미사용 잔액을 보유하고 있음을 증명하고, 별도의 거버넌스 키로 관리되는 투표용 노트를 생성합니다.
- **암호화된 금액입니다.** 각 투표는 암호화된 16개 조각으로 나뉘어 임의의 시간에 제출 서버로 전송되므로, 투표를 그 바탕이 된 노트와 연결할 수 없습니다. 금액은 동형 암호화(homomorphic encryption)를 사용해 합산됩니다.
- **프라이버시를 보호하는 증명입니다.** 개인 정보 검색을 사용하면 nullifier를 공개하지 않고도 노트가 사용되지 않았음을 증명할 수 있습니다. 포럼 게시물에 따르면 PIR 구성 요소는 Zellic의 감사를 받았습니다.
- **공동 통제입니다.** 제안된 설계에서는 Project Tachyon, Zcash Foundation, ZODL, Shielded Labs 및 Valar Group의 대표자 5명 중 2명이 참여하는 코디네이터 다중 서명으로 투표 라운드를 만들고 검증자를 승인합니다. 최소 10명의 검증자가 체인을 운영하며 복호화 키의 조각을 보유합니다. 최종 집계 결과를 복호화하려면 검증자 3분의 2 이상의 동의가 필요하므로, 어느 한 당사자도 개별 투표를 열람할 수 없습니다.

### NU7 투표

Valar Group의 시스템은 2026년 NU7 코인 보유자 투표에 사용되었습니다. 8월 24일 스냅샷 시점에 Ironwood에서 사용할 수 있는 ZEC만 투표할 수 있었으며, 투표는 8월 25일부터 9월 14일까지 진행되었습니다. 자격이 있는 ZEC 약 360만 개 중 거의 240만 개가 참여해, ZEC 참여 기준인 100만 개를 넘어섰습니다. 투표 결과와 참여 방법은 [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting)에서 확인하세요.

## Zakura

**Zakura**은 Zebra 코드베이스를 바탕으로 구축되었으며 합의 규칙과 호환되는 Zcash 풀 노드입니다. Valar Group과 Project Tachyon가 공동으로 주도합니다. 버전 1.0.0은 zcashd의 지원 종료일인 7월 18일에 앞서 2026년 7월 15일에 출시되었습니다. Ironwood을 지원하며, zcashd 인터페이스를 따르는 호환 모드를 제공하고 스냅샷에서 시작할 수 있습니다. 기능과 설정 방법은 [Zakura Node](/zcash-tech/zakura-node)에서, Zebra과의 비교는 [Full Nodes](/zcash-tech/full-nodes)에서 확인하세요.

## 개인 정보 검색

거래정보 보호 지갑은 많은 체인 데이터를 스캔해야 합니다. Valar Group은 지갑이 전체 nullifier 집합을 다운로드하지 않고도 필요한 증명을 가져오고, 어떤 노트에 관심이 있는지 공개하지 않도록 PIR 서비스와 라이브러리를 개발합니다. PIR은 Shielded Vote의 핵심 구성 요소이며, 더 폭넓게는 프라이버시를 보호하는 지갑 동기화를 빠르게 하는 데 목적이 있습니다.

## Ironwood

Orchard 취약점이 발생한 뒤 Project Tachyon, Valar Group 및 ZODL는 [Ironwood](/zcash-tech/ironwood)의 아키텍처를 정의하고 합의 규칙을 작성했으며 형식 검증 작업을 수행했습니다. Shielded Labs과 Zcash Foundation도 참여했으며, 재단은 Ironwood을 Zebra에 구현했습니다.

## 관련 페이지

- [Zakura Node](/zcash-tech/zakura-node): Valar Group가 공동으로 주도하는 풀 노드
- [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting): 투표가 진행되는 방식과 투표 방법
- [Project Tachyon](/zcash-tech/project-tachyon): Valar Group가 협력하는 scaling 작업
- [Shielded Labs](/zcash-organizations/shielded-labs): Shielded Vote 다중 서명에 참여하는 5개 조직 중 하나
- [ZODL](/zcash-organizations/zodl): Shielded Vote 다중 서명에 참여하는 또 다른 조직

## 출처

- [The Coinholder Voting Chain](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash 커뮤니티 포럼, 2026년 8월
- [Zcash Q3 보고서: Zakura 출시, Privacy Pool 공급량 29%로 회복](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs
