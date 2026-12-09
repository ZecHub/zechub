# Shielded Labs

**Shielded Labs**은 스위스에 기반을 둔 독립적인 기부금 지원 단체로, Zcash에 엔지니어링 및 연구 역량을 더합니다. 이 단체가 밝힌 사명은 지속 가능성, 보안, 네트워크의 확장 가능성에 중점을 두고 인간의 자유와 자기주권을 뒷받침하는 막을 수 없는 프라이빗 머니를 구축하는 것입니다.

<OrgLinks items='[{"label": "Website", "href": "https://shieldedlabs.net/"}, {"label": "Projects", "href": "https://shieldedlabs.net/projects/"}, {"label": "Team", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## 한눈에 보기

| | |
|---|---|
| **기반 지역** | 스위스, 스위스 협회로 설립 |
| **자금 조달** | Zcash 보유자와 후원자의 기부금 |
| **개발 기금** | 개발 기금 및 블록 보상과 독립적으로 운영 |
| **다른 단체와의 관계** | Electric Coin Company, Zcash Foundation 또는 Zcash Community Grants의 일부가 아님 |
| **중점 분야** | 소비자 제품이 아니라 프로토콜 연구 및 엔지니어링 |

## 프로젝트

| 프로젝트 | 설명 |
|---|---|
| [네트워크 지속 가능성 메커니즘](https://shieldedlabs.net/nsm/) | 자발적 소각, 완만한 발행 곡선, 수수료 소각을 포함해 Zcash의 2,100만 ZEC 공급량 상한의 장기적인 지속 가능성을 뒷받침하기 위해 제안된 변경 사항입니다. ZIP 233, 234, 235에 설명되어 있습니다. |
| [Crosslink](https://shieldedlabs.net/crosslink-faq/) | Zcash의 작업 증명(proof-of-work) 블록 생성에 지분 증명(proof-of-stake) 방식의 최종성(finality)을 더하는 하이브리드 합의(consensus) 업그레이드 제안입니다. [Crosslink 프로토콜](/zcash-tech/crosslink-protocol)을 참조하세요. |
| [동적 수수료](https://shieldedlabs.net/fees/) | 유사한 거래를 기준으로 시장이 결정하는 거래 수수료 연구입니다. |
| [제로](https://shieldedlabs.net/zero/) | 거래소, 채굴 풀, 지갑 제공업체 및 기타 조직을 위한 오픈소스(open-source) Zcash 인프라 소프트웨어 모음입니다. |
| [Ironwood](https://shieldedlabs.net/ironwood/) | Orchard 취약점 이후 유통량의 검증 가능한 건전성을 회복한 네트워크 업그레이드와 새로운 거래정보 보호 구역(shielded pool)입니다. |
| [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | Zcash을 위한 높은 보증 수준의 양자내성 암호학 연구 및 엔지니어링입니다. |

Shielded Labs은 장기간 운영되는 인프라와 엔터프라이즈 수준의 지원을 통해 노드(node) 운영자도 지원합니다.

## Epoch

Epoch은 2026년 10월 1일 발표되었습니다. 목표는 양자 컴퓨터, AI 지원 공격, 국가 차원의 공격자를 비롯해 공격자의 역량이 변해도 안전성을 유지하는, 실제 서비스에 적용할 수 있는 높은 보증 수준의 암호학을 구현하는 것입니다. 정형 검증을 통해 구현이 암호학적 설계와 일치하는지 입증합니다.

이 프로젝트는 암호학자 3명이 이끌고 있습니다.

- **Ulrich Haböck**, 수석 암호학자. 이전에는 StarkWare에서 암호학자로, Polygon Labs(Polygon Zero)에서 응용 암호학자로 일했습니다.
- **Luke Edwards**, 암호학 엔지니어. 2022년부터 Aztec의 암호학 엔지니어링 팀에서 일했으며, 가장 최근에는 기술 책임자를 맡았습니다.
- **Suyash Bagad**, 암호학 엔지니어. 이전에는 Aztec에서 Barretenberg 암호학 라이브러리와 PLONK 증명 시스템 계열을 개발했습니다.

1단계는 연구와 설계입니다. 기존 연구를 조사하고, 후보 구성 방식을 Zcash의 보안 및 성능 요구 사항에 비추어 평가하며, 구체적인 양자내성 설계 제안서를 작성합니다. 이 과정은 [프로젝트 Tachyon](/zcash-tech/project-tachyon) 및 다른 관련 노력과 협력하여 진행됩니다. 목표는 2027년 말까지 실제 서비스에 적용할 수 있는 구현을 완성해, 향후 네트워크 업그레이드의 기반으로 삼는 것입니다. Shielded Labs은 최소 128비트의 보안 수준을 제공하고, 최소한의 잘 이해된 가정에 의존하며, 정형 검증을 거쳐야 한다고 밝혔습니다.

## Ironwood

2026년, Orchard 거래정보 보호 구역에서 위조를 가능하게 하는 중대한 취약점이 발견되었습니다. 이를 발견한 사람은 Shielded Labs의 보안 연구원 Taylor Hornby입니다. ZODL이 주도한 긴급 네트워크 업그레이드를 통해 취약점을 수정했습니다.

이후 [Ironwood](/zcash-tech/ironwood)은 유통량에 대한 독립적인 신뢰를 회복했습니다. 수정된 Orchard 회로를 사용하는 새로운 거래정보 보호 구역을 만들고 기존 Orchard 풀을 봉인하여, 자금이 기존 풀에서 나갈 때는 Zcash의 기존 턴스타일(turnstile), 즉 자금 이동을 제한하는 경로를 통해서만 이동하도록 합니다. 프로젝트 Tachyon, Valar Group, ZODL은 아키텍처를 정의하고 합의 규칙을 작성했으며 정형 검증을 수행했습니다. Zcash Foundation은 Ironwood을 Zebra에서 구현했습니다. Shielded Labs은 취약점 발견 및 수정, 해결책의 설계 및 검토, 활성화에 대비한 생태계 준비에 참여했습니다.

## 거버넌스 정보

Shielded Labs은 프로토콜 투표, ZCAP 참여, 코인 보유자가 지정하는 자금 지원, 투표를 지원하는 지갑을 추적하는 [거버넌스 페이지](https://shieldedlabs.net/governance/)를 게시합니다.

Zcash은 프로토콜 변경에 자동 온체인(on-chain) 거버넌스를 사용하지 않습니다. 투표와 커뮤니티 의견은 대략적인 합의 절차에 반영되는 권고 신호이며, Shielded Labs의 페이지는 이러한 신호를 더 쉽게 파악하고 검증할 수 있도록 마련되었습니다. [거래정보 보호 코인 보유자 투표](/zcash-tech/shielded-coinholder-voting)와 [자금 지원 및 거버넌스 개요](/zcash-community/zcash-governance)를 참조하세요.

## 자금 조달

Shielded Labs은 기부금으로 운영됩니다. 기부 사례 2건이 공개적으로 알려졌습니다.

- 2026년 1월 20일, Tyler와 Cameron Winklevoss는 네트워크 지속 가능성 메커니즘, Crosslink, 동적 수수료를 지원하기 위해 3,221 ZEC을 기부했습니다. 당시 가치는 약 120만 달러였습니다. 두 사람의 두 번째 기부였으며, 2023년 첫 기부는 Crosslink 팀 구성에 도움이 되었습니다([The Block](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)).
- 2026년 2월 6일, Vitalik Buterin은 Crosslink에 두 번째 기부를 했습니다. 이를 통해 프로토타입을 지속적으로 운영되고 인센티브가 제공되는 테스트넷으로 발전시킨 뒤, 실제 서비스에 적용할 준비를 갖추도록 지원했습니다.

## 다른 단체와의 협력 방식

Shielded Labs은 자체 우선순위를 정하고 ZIP 절차를 따르며, ZODL 및 Zcash Foundation과 긴밀히 협력한다고 밝혔습니다.

## 관련 페이지

- [Crosslink 프로토콜](/zcash-tech/crosslink-protocol): Shielded Labs이 연구 중인 지분 증명 방식의 최종성 설계
- [Ironwood](/zcash-tech/ironwood): 유통량을 복구한 업그레이드
- [프로젝트 Tachyon](/zcash-tech/project-tachyon): Epoch이 협력하는 scaling 작업
- [ZODL](/zcash-organizations/zodl) 및 [Zcash Foundation](/zcash-organizations/zcash-foundation): Shielded Labs이 협력하는 조직
- [Obscura Labs](/zcash-organizations/obscura-labs): 나이지리아의 독립 조직으로, 발표문에서 Shielded Labs의 지원에 감사를 표합니다.

## 출처

- [Shielded Labs: 프로젝트](https://shieldedlabs.net/projects/), [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) 및 [Ironwood](https://shieldedlabs.net/ironwood/)
- [Shielded Labs: 독립적인 비미국 조직](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855), Zcash 커뮤니티 포럼
- [Winklevoss 쌍둥이, 독립적인 ZEC 개발 지원을 위해 Zcash 120만 달러 기부](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492), The Block
