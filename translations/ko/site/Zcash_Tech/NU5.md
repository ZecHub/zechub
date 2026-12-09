<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5은 2022년 5월 31일(UTC), 블록 1,687,104에서 Zcash 메인넷에 적용되었습니다.

> **역사 기록.** 이 페이지에서는 NU5가 2022년 5월 31일 활성화되었을 당시의 내용을 설명합니다. 이후 네트워크 업그레이드로 규칙이 변경되었을 수 있습니다. 현재 상태는 [네트워크 업그레이드](/start-here/network-upgrades)를 참조하세요.

NU5(네트워크 업그레이드 5)는 Zcash의 여섯 번째 [네트워크 업그레이드](../start-here/network-upgrades)로, [ZIP 252](https://zips.z.cash/zip-0252)에서 배포되었습니다. 주요 암호학 업그레이드로, Halo 2 증명 시스템을 기반으로 구축된 Orchard 거래정보 보호 결제 프로토콜과 통합 주소, 새로운 버전 5 거래 형식을 도입했습니다. NU5은 Electric Coin Company의 zcashd v5.0.0 릴리스에 포함되었습니다. 이후 zcashd은 폐기되었습니다. [풀 노드](/zcash-tech/full-nodes)를 참조하세요.

## 한눈에 보기

| | |
|---|---|
| **활성화 시점** | 메인넷 블록 1,687,104, 2022년 5월 31일(UTC) |
| **다른 이름** | 네트워크 업그레이드 5, Zcash의 여섯 번째 네트워크 업그레이드 |
| **배포 주체** | [ZIP 252](https://zips.z.cash/zip-0252), zcashd 5.0.0에 포함 |
| **합의 분기 ID** | c2d6d0b4 |
| **주요 변경 사항** | Halo 2([ZIP 224](https://zips.z.cash/zip-0224)) 기반 Orchard 풀, 통합 주소([ZIP 316](https://zips.z.cash/zip-0316)), 버전 5 거래([ZIP 225](https://zips.z.cash/zip-0225)) |
| **트러스트 셋업** | Orchard에는 필요하지 않음 |
| **Ironwood 이후** | Orchard은 송금 전용입니다(NU6.3, 2026년 7월 28일) |

## 중요한 이유

거래정보 보호 구역(shielded pool)의 신뢰성은 해당 구역을 생성한 셋업만큼만 보장됩니다. Zcash의 첫 두 거래정보 보호 구역인 Sprout와 Sapling는 비밀 매개변수를 생성하기 위해 각각 한 번씩 트러스트 셋업 의식을 거쳐야 했습니다. 해당 매개변수를 파기하지 않고 보관했다면, 누군가 눈에 띄지 않게 위조 ZEC를 발행할 수 있었을 것입니다. NU5의 Orchard 풀은 그런 의식이 필요 없는 Halo 2 증명 시스템을 사용해 이 우려를 해소합니다.

## 트러스트 셋업

[Orchard](../zcash-tech/orchard)는 NU5에서 도입하고 [ZIP 224](https://zips.z.cash/zip-0224)에서 정의한 거래정보 보호 프로토콜입니다. 이 프로토콜은 Pallas와 Vesta 곡선 순환에서 PLONKish 산술화라는 기법을 사용하는 Halo 2 증명 시스템을 기반으로 합니다. 실질적인 이점은 간단합니다. Halo 2에는 트러스트 셋업이나 구조화된 참조 문자열이 필요하지 않으므로, 악용될 비밀 매개변수가 없습니다.

Sprout와 Sapling는 모두 트러스트 셋업에 의존했습니다. 여러 사람이 의식을 진행해 각 풀의 매개변수를 만들었으며, 참여자 중 적어도 한 명이 자신의 비밀 조각을 파기했다고 모두가 믿어야 했습니다. Orchard은 이러한 가정을 없앱니다. NU5 이후에도 이전 풀은 계속 존재하므로, 셋업이 필요 없다는 보장은 Orchard 풀에 보유한 자금에 적용됩니다.

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## NU5에서 변경된 사항

NU5은 여러 합의 변경 사항을 한데 묶어 블록 1,687,104에서 동시에 활성화했습니다.

1. 위에서 설명한 Halo 2 기반 프로토콜인 Orchard 거래정보 보호 구역(ZIP 224)을 추가했습니다.
2. 버전 5 거래 형식(ZIP 225)을 추가했습니다. 이 형식은 투명, Sapling, 새로운 Orchard 데이터를 위한 별도 영역을 두도록 구성을 재편했습니다. Sprout 필드는 제거되었으며, 이전 버전 4 형식은 활성화 이후에도 유효했습니다.
3. 통합 주소와 통합 viewing key(ZIP 316)를 도입했습니다. 다음 섹션에서 자세히 설명합니다.
4. 거래 식별자의 변조 불가능성(ZIP 244)을 적용했습니다. 이는 거래가 수행하는 내용과 거래를 승인하는 증명 및 서명을 분리해 거래 ID를 계산하는 새로운 방식입니다.
5. 비표준 인코딩을 제거하고 유효한 거래의 기준을 엄격하게 정하기 위해 정규 Jubjub 점 인코딩(ZIP 216)을 적용했습니다.
6. 피어 투 피어 네트워크를 통한 버전 5 거래 중계를 활성화했습니다(ZIP 239).

NU5은 새로운 Orchard 풀을 반영하도록 기존 ZIP(32, 203, 209, 212, 213, 221, 401)도 업데이트했습니다.

## 통합 주소

NU5 이전에는 풀마다 주소 유형이 따로 있었으므로, 송금인은 어떤 유형의 주소를 원하는지 알아야 했습니다. [ZIP 316](https://zips.z.cash/zip-0316)에서 정의한 통합 주소는 이를 바꿉니다. 하나의 통합 주소에 여러 풀의 수신 정보를 담을 수 있으므로, 송금인의 지갑은 자신이 지원하는 가장 적합한 주소를 선택하면 됩니다.

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

통합 viewing key도 조회할 때 같은 방식으로 작동합니다. 주소가 지원하는 풀 전체를 읽기 전용으로 조회할 수 있게 해줍니다. 자세한 내용은 [Viewing Keys](../zcash-tech/viewing-keys) 페이지를 참조하세요.

## NU5의 위치

NU5은 Zcash의 이전 업그레이드인 Overwinter, Sapling, Blossom, Heartwood, Canopy의 뒤를 이었습니다. 2022년 5월 31일 메인넷에서 활성화되었습니다. Orchard의 곡선 순환은 재귀를 지원하기 때문에 선택되었으며, 이는 이후 scaling 작업의 기반이 됩니다. NU5은 Orchard 풀을 기반으로 구축하고 나중에 패치한 NU6 및 NU6.x 업그레이드 계열의 바로 이전 버전입니다.

## 핵심 설명

트러스트 셋업 문제: Sprout(2016)과 Sapling(2018)은 각각 비밀 매개변수를 생성하기 위해 한 번씩 의식을 거쳐야 했으며, 보안은 참여자 중 적어도 한 명이 자신의 조각을 파기하는 데 달려 있었습니다. 모든 참여자가 비밀리에 복사본을 보관했다면 위조 ZEC가 가능했을 것입니다. Orchard은 이러한 가정을 완전히 없앱니다. Halo 2는 트러스트 셋업이나 구조화된 참조 문자열을 사용하지 않으므로 악용될 비밀이 없습니다.

NU5은 여러 합의 변경 사항을 한데 묶어 동시에 활성화했습니다. Orchard 풀(ZIP 224), 버전 5 거래 형식(ZIP 225), 통합 주소(ZIP 316), 거래 ID의 변조 불가능성(ZIP 244), 정규 Jubjub 점 인코딩(ZIP 216), 피어 투 피어를 통한 v5 거래 중계(ZIP 239)입니다. 또한 새로운 풀을 반영하도록 ZIP 32, 203, 209, 212, 213, 221, 401도 업데이트했습니다.

## 시각적 비유

이전 풀은 일회성 단체 의식에서 조합을 만든 금고와 같습니다. 모든 참여자가 조합 사본을 파쇄했다고 믿어야 합니다. Orchard은 사용할 때마다 잠금장치가 자체적으로 다시 검증하는 금고와 같습니다. 의식도, 마스터 비밀도, 보관할 수 있는 그 무엇도 없습니다. 통합 주소는 모든 출입구를 적어 둔 명함과 같습니다. 투명, Sapling, Orchard 등 가능한 출입구가 적혀 있고, 방문자는 실제로 열 수 있는 문을 선택합니다.

## 자세히 알아보기

Halo 2는 Pallas와 Vesta 곡선 순환에서 PLONKish 산술화를 사용합니다. 서로를 보완하는 두 개의 페어링 친화적 곡선이 재귀를 가능하게 하며, 재귀란 다른 증명을 검증하는 증명을 말합니다. 이 재귀는 Zcash의 후속 scaling 작업이 기반으로 삼는 토대입니다. v5 거래 형식은 투명, Sapling, Orchard 영역을 분리하고 Sprout 필드를 제거합니다. 이전 버전 4 형식은 활성화 이후에도 유효했습니다. ZIP 244는 거래를 승인하는 증명과 서명이 아니라 거래가 수행하는 내용을 바탕으로 거래 ID를 다시 계산해 변조 가능성을 차단합니다.

## 흔히 하는 실수

- **NU5이 모든 풀의 트러스트 셋업을 없앴다고 생각하는 것.** 의식이 필요 없는 것은 Orchard뿐입니다. Sapling의 매개변수는 여전히 존재하므로 셋업이 필요 없다는 보장은 Orchard에 보유한 자금에 적용됩니다.
- **이전 주소나 지갑이 더 이상 작동하지 않는다고 생각하는 것.** NU5은 선택지를 추가했을 뿐입니다. 풀별 주소 유형과 v4 거래 형식은 계속 유효했습니다.
- **Orchard과 Halo 2를 혼동하는 것.** Orchard는 거래정보 보호 프로토콜 및 풀이고, Halo 2는 그 프로토콜이 사용하는 증명 시스템입니다.
- **통합 주소가 유일한 주소 유형이라고 여기는 것.** 지갑에서 지원할 때 선택해 사용할 수 있는 추가 형식입니다.
- **NU5이 발행량이나 기존 프라이버시를 바꿨다고 믿는 것.** 풀과 형식을 추가했을 뿐, 기존 ZEC와 그 프라이버시에는 영향을 주지 않았습니다.


## 이후 Orchard에 일어난 일

Orchard은 결함이 발견되기 전까지 4년 동안 운영되었습니다. 2026년 5월 말, 연구원 Taylor Hornby는 Orchard 회로에서 건전성 버그를 발견했습니다. NU5 이후 존재했던 한 가젯의 제약 조건 누락(CVE-2026-54496)이었습니다. 이 버그가 실제로 악용되었다는 증거는 없습니다.

1. **2026년 6월 2일:** 긴급 소프트 포크로 Orchard 거래를 일시 중지했습니다.
2. **2026년 6월 3일:** [NU6.2](/zcash-tech/nu6-2)에서 회로를 수정하고 Orchard을 다시 활성화했습니다.
3. **2026년 7월 28일:** [Ironwood(NU6.3)](/zcash-tech/ironwood)에서 새로운 거래정보 보호 구역을 추가했습니다. Orchard은 송금 전용으로 전환되었습니다. 해당 구역에서 가치는 빠져나갈 수 있지만 새로운 가치는 들어갈 수 없습니다.

통합 주소는 계속 작동합니다. Ironwood이 Orchard와 같은 수신 정보 구조를 사용하기 때문입니다. [Halo](/zcash-tech/halo) 페이지에서 이 버그를 자세히 설명합니다.

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| 네트워크 업그레이드(NU) | 정해진 블록 높이에서 활성화되는 Zcash의 합의 규칙에 대한 공동 변경 |
| Orchard | NU5에서 도입한 거래정보 보호 구역으로, Halo 2 증명 시스템을 기반으로 합니다 |
| Halo 2 | 트러스트 셋업이 필요 없는 Orchard의 증명 시스템 |
| 트러스트 셋업 | 풀의 비밀 매개변수를 만드는 일회성 의식으로, 참여자들이 해당 매개변수를 파기한다고 믿어야 합니다 |
| 통합 주소 | 여러 풀의 수신 정보를 하나로 묶을 수 있는 단일 주소(ZIP 316) |
| 합의 분기 ID | 거래가 어느 규칙 집합에 속하는지 표시하는 식별자 |

## 자주 묻는 질문

<FaqItem q="NU5이 제 ZEC나 프라이버시를 바꾸나요?">

아니요. NU5은 새로운 거래정보 보호 구역과 새로운 주소 형식을 추가했습니다. 기존 ZEC에는 영향이 없으며, 프라이버시도 약화되지 않습니다. 당시에는 자금을 Orchard으로 옮기면 트러스트 셋업이 필요 없는 풀을 이용할 수 있었습니다. Orchard은 Ironwood(NU6.3) 이후 새로운 가치를 받지 않으므로, 거래정보 보호가 적용되는 새 자금은 Ironwood 풀로 들어갑니다.

</FaqItem>

<FaqItem q="Orchard이란 무엇인가요?">

Orchard은 NU5에서 도입한 Zcash의 거래정보 보호 프로토콜입니다. Halo 2 증명 시스템에서 실행되므로 트러스트 셋업 의식이 필요하지 않습니다.

</FaqItem>

<FaqItem q="제가 해야 할 일이 있나요?">

아니요. 지원되는 지갑이 NU5을 대신 처리합니다. 이전 주소를 계속 사용할 수 있으며, 지갑에서 지원하면 통합 주소를 사용할 수도 있습니다.

</FaqItem>

<FaqItem q="통합 주소란 무엇인가요?">

여러 풀의 수신 정보를 담을 수 있는 단일 주소입니다. 송금인의 지갑이 지원하는 풀을 선택하므로, 유형별로 다른 주소를 알려줄 필요가 없습니다.

</FaqItem>

<FaqItem q="NU5이 기존 자금의 트러스트 셋업을 없애나요?">

소급 적용되지는 않습니다. Orchard에는 트러스트 셋업이 필요 없지만, Sapling 풀의 이전 매개변수는 NU5 이후에도 존재합니다. 셋업이 필요 없다는 보장은 Orchard 풀에 보유한 자금에 적용됩니다.

</FaqItem>

<FaqItem q="이전 거래 형식은 더 이상 작동하지 않나요?">

당시에는 그렇지 않았습니다. NU5은 버전 5 형식을 추가했고, 이전 버전 4 형식은 활성화 이후에도 유효했습니다. NU7은 2026년 11월 6일 활성화되면서 버전 4 거래를 무효화했습니다([ZIP 259](https://zips.z.cash/zip-0259). ZIP 2003을 배포합니다).

</FaqItem>

## 이해도 확인

**Sprout와 Sapling에는 모두 트러스트 셋업 의식이 필요했습니다. NU5의 Orchard 풀은 이 점을 어떻게 바꾸었으며, 왜 중요한가요?**

Orchard은 트러스트 셋업이나 구조화된 참조 문자열이 필요 없는 Halo 2 증명 시스템을 기반으로 합니다. 따라서 남아 있는 비밀 매개변수가 위조 ZEC에 악용될 위험이 없습니다. 이 보장은 Orchard 풀에 보유한 자금에 적용됩니다. 이전 Sapling 매개변수는 NU5 이후에도 여전히 존재합니다.

## 참고 자료

- [ZIP 252: NU5 네트워크 업그레이드](https://zips.z.cash/zip-0252) 배포
- [ZIP 224: Orchard 거래정보 보호 프로토콜](https://zips.z.cash/zip-0224)
- [ZIP 225: 버전 5 거래 형식](https://zips.z.cash/zip-0225)
- [ZIP 316: 통합 주소 및 통합 viewing key](https://zips.z.cash/zip-0316)
- [네트워크 업그레이드 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: zcashd 5.0.0 릴리스](https://electriccoin.co/blog/new-release-5-0-0/)

## 함께 보기

- [Zcash 네트워크 업그레이드](../start-here/network-upgrades)
- [거래정보 보호 구역](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## 관련 페이지

- [Orchard](./Orchard.md) — 도입된 거래정보 보호 프로토콜 NU5의 작동 방식
- [Halo](./Halo.md) — Orchard의 기반이 되는 트러스트 셋업 없는 증명 시스템
- [통합 주소](./Unified_Addresses.md) — ZIP 316 주소 체계 자세히 알아보기
- [Sapling](./Sapling.md) — 이전 거래정보 보호 구역으로, 여전히 의식과 연관되어 있습니다
- [NU6](./NU6.md) — Orchard 풀을 기반으로 구축된 다음 업그레이드
- [zk_SNARKS](./zk_SNARKS.md) — 기반이 되는 영지식 기술

---

시리즈: [네트워크 업그레이드 색인](../start-here/network-upgrades) · 이전: [Canopy](../zcash-tech/canopy) · 다음: [NU6](../zcash-tech/nu6)
