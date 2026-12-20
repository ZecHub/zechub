<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU6

NU6은 2024년 11월 23일(UTC) 블록 2,726,400에서 Zcash 메인넷에 적용되었습니다.

> **역사적 기록.** 이 페이지는 NU6이 2024년 11월 23일 활성화되었을 당시의 내용을 설명합니다. 이후 네트워크 업그레이드로 규칙이 변경되었을 수 있습니다. 현재 상태는 [네트워크 업그레이드](/start-here/network-upgrades)를 참조하세요.

NU6은 Zcash [네트워크 업그레이드](../start-here/network-upgrades)로, [ZIP 253](https://zips.z.cash/zip-0253)에 따라 배포되었으며, 2024년 11월 블록 2,726,400에서 메인넷에 활성화되었습니다. 이 업그레이드는 통화 및 [개발 지원금](../start-here/development-fund)에 관한 업그레이드입니다. 2024년 11월 반감기 이후에도 블록 보조금의 일부가 개발 지원금으로 지급되도록 했고, 향후 커뮤니티가 사용처를 결정할 수 있도록 프로토콜 내 준비금을 마련했으며, 새로운 ZEC의 계산 방식을 강화했습니다. NU6은 Electric Coin Company와 Zcash Foundation 모두의 지지를 받았습니다.

## 한눈에 보기

| | |
|---|---|
| **활성화 시점** | 메인넷 블록 2,726,400, 2024년 11월 23일(UTC) |
| **배포 주체** | [ZIP 253](https://zips.z.cash/zip-0253) |
| **합의 브랜치 ID** | c8e71055 |
| **개발 지원금** | 블록 보조금의 20%. Zcash Community Grants에 8%, 이연 개발 기금 잠금 금고([ZIP 1015](https://zips.z.cash/zip-1015), [ZIP 2001](https://zips.z.cash/zip-2001))에 12% 배분 |
| **공급량 계산** | Coinbase의 잔액이 정확히 일치해야 하므로, 보조금을 전액 청구하지 않아 ZEC를 소각할 수 없습니다([ZIP 236](https://zips.z.cash/zip-0236)) |
| **지지 주체** | Electric Coin Company와 Zcash Foundation |
| **대체한 모델** | NU6.1 모델(ZIP 1016), 2025년 11월 24일 |

## 중요한 이유

Zcash의 [개발 기금](../zcash-tech/canopy)은 역사상 두 번째 반감기인 2024년 11월 반감기 무렵에 종료될 예정이었습니다. NU6은 개발 지원금을 계속 지급하도록 했지만, 모든 코인을 정해진 수령자에게 넘기는 대신 프로토콜 안에 일부를 비축해 커뮤니티가 나중에 사용처를 결정할 수 있게 했습니다. 또한 잘 드러나지 않던 회계상의 공백을 해소해, 앞으로 존재하게 될 ZEC의 총량을 정확히 예측할 수 있게 했습니다.

## 시각적 비유

NU6을 건축업자들에게 정해진 용돈을 지급해 왔고, 지급일이 끝날 예정임을 알고 있는 한 가정이라고 생각해 보세요. 지급을 중단하는 대신 NU6은 용돈을 나누어 일부는 커뮤니티 개발 지원금 위원회에 계속 지급하고, 일부는 아직 사용처가 정해지지 않은 가족 금고에 넣습니다. 가정이 나중에 금고를 여는 규칙에 합의할 때까지 돈을 따로 보관하는 이 금고는 바로 NU6.1입니다.


## NU6에서 변경된 점

NU6은 2024년 11월 반감기 이후에도 블록 보조금의 20%를 개발 지원금으로 지급하도록 했습니다. 이 규칙은 [ZIP 1015](https://zips.z.cash/zip-1015)에 정의되어 있습니다. 20%는 두 부분으로 나뉩니다.

1. 블록 보조금의 8%는 Zcash Community Grants(ZCG)에 지급되어 커뮤니티를 위한 활동에 사용됩니다.
2. 12%는 새로 마련된 프로토콜 내 잠금 금고에 들어가며, 향후 커뮤니티가 사용처를 결정할 때까지 보관됩니다.

블록 보조금의 나머지와 거래 수수료는 네트워크를 보호하는 채굴자에게 지급됩니다. NU6은 또한 기존의 지원금 흐름 및 개발 기금 규칙(ZIP 207 및 ZIP 214)을 새 구조에 맞게 업데이트했습니다.

![NU6 development-fund split: 20 percent of the block subsidy goes to development, with 8 percent to Zcash Community Grants and 12 percent into the Deferred Dev Fund Lockbox](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## 이연 잠금 금고

NU6의 새로운 핵심은 12% 몫입니다. 이 금액은 수령자 주소로 지급되는 대신, [ZIP 2001](https://zips.z.cash/zip-2001)에 정의된 이연 개발 기금 잠금 금고라는 프로토콜 내 풀에 직접 예치됩니다.

1. 잠금 금고는 새로운 지원금 흐름 유형(DEFERRED_POOL)입니다. 블록 보상에 해당하는 금액은 개인이나 단체가 아니라 프로토콜 자체로 들어갑니다.
2. 네트워크는 이를 독립된 체인 가치 풀 잔액으로 추적합니다. 이는 거래정보 보호 구역의 잔액을 추적하는 방식과 같습니다.
3. NU6은 잠금 금고를 의도적으로 만들었지만, 자금 통제권을 누가 갖고 어떻게 지급할지는 미정으로 남겨 두었습니다.

이후 [NU6.1](../zcash-tech/nu6-1)에서 이 질문에 답하고 거버넌스를 정했습니다. 블록 보조금의 8% 흐름을 Zcash Community Grants에 계속 지급하고, 12% 흐름은 잠금 금고를 초기 재원으로 삼는 코인 보유자 통제 기금으로 보내도록 했습니다.

## 장부의 균형 맞추기

NU6은 새로운 ZEC의 생성 방식에 있던 회계상의 공백도 해소했습니다. 이 규칙은 [ZIP 236](https://zips.z.cash/zip-0236)에 정의되어 있습니다. Coinbase 거래는 각 블록에서 새로 발행되는 ZEC와 수수료를 지급하는 특별 거래입니다.

1. NU6 이전에는 코인베이스 거래(coinbase transaction)가 정당하게 받을 수 있는 금액보다 더 많이 가져가지 않기만 하면 됐습니다. 채굴자는 전체 보조금보다 적은 금액을 가져갈 수 있었고, 그 경우 해당 ZEC가 조용히 소각되었습니다.
2. NU6 이후에는 코인베이스 거래의 균형이 정확히 맞아야 합니다. 총 출력 금액은 채굴 보조금과 수수료를 합한 금액과 같아야 하며, 그보다 많거나 적어서는 안 됩니다.
3. 채굴자가 더는 받을 금액보다 적게 가져가 실수로 ZEC를 소각할 수 없으므로, 앞으로 존재할 ZEC의 총량을 이제 정확히 예측할 수 있습니다.

![Coinbase balancing before and after NU6: before, coinbase could under-claim and burn ZEC so supply was not exactly predictable. After, coinbase must balance exactly so issuance is exactly predictable](/content-images/nu6-coinbase-balance-0fa2394799.webp)

## 지원금 제도의 발전

NU6은 Zcash이 자체 운영 자금을 마련해 온 긴 역사에서 한 장에 해당합니다.

1. Canopy(2020)은 기존 창립자 보상을 종료하고 [개발 기금](../start-here/development-fund)을 만들었습니다.
2. NU6(2024년 11월)은 두 번째 반감기 이후 지원금 구조를 개편하고, 향후 커뮤니티가 사용처를 결정할 개발 지원금을 위해 발행량의 일부를 비축하는 이연 개발 기금 잠금 금고를 마련했습니다.
3. NU6.1(2025)은 NU6이 미정으로 남겨 둔 질문, 즉 비축 자금의 통제권을 누가 가질지에 답했습니다. 블록 보조금의 8%를 Zcash Community Grants에 계속 지급하고, 12%는 잠금 금고를 초기 재원으로 삼는 코인 보유자 통제 기금으로 보내도록 했습니다.

![How Zcash funding evolved: Canopy created the development fund, NU6 set up the lockbox, and NU6.1 set the rules for who controls it](/content-images/nu6-funding-timeline-2427db58c0.webp)

## 흔히 하는 실수

- **NU6이 통화 정책을 바꿨다고 생각하는 것.** 발행 일정과 반감기 시점은 그대로였습니다. NU6은 보조금의 일부를 받는 주체를 바꿨을 뿐, 새 ZEC의 발행량을 바꾸지 않았습니다.
- **잠금 금고를 재단 지갑과 혼동하는 것.** 이연 개발 기금 잠금 금고는 합의 규칙에 따라 추적되는 체인 가치 풀이지, 누군가가 사용할 수 있는 주소가 아닙니다.
- **NU6.1와 NU6가 같은 업그레이드라고 여기는 것.** NU6은 준비금을 만들었고, NU6.1은 그 통제권을 정했습니다. 8%는 ZCG에, 12%는 코인 보유자 통제 기금에 배정됩니다.
- **정확한 잔액 규칙(ZIP 236)이 사용자의 코인을 바꾼다고 믿는 것.** 이 규칙은 블록별 발행 대금을 지급하는 코인베이스 거래에 적용되며, 기존 잔액이나 일반 거래에는 적용되지 않습니다.
- **개발 지원금 20%가 새로 생긴 몫이라고 보는 것.** 개발 지원금 20%는 Canopy부터 존재했습니다. NU6은 반감기 이후에도 이를 계속 지급하고, 8% ZCG와 잠금 금고 12%로 나누었습니다.


## 현재의 지원금 현황

NU6의 배분 방식은 [NU6.1](/zcash-tech/nu6-1) 모델([ZIP 1016](https://zips.z.cash/zip-1016))로 대체되었습니다. 블록 보조금의 8%는 Zcash Community Grants에, 12%는 잠금 금고를 초기 재원으로 삼는 코인 보유자 통제 기금에 배정됩니다. NU6.1 페이지에 따르면 이 규칙은 세 번째 Zcash 반감기까지 유지됩니다.

이 모델은 여전히 논의 중입니다. 2026년 10월에는 8% Zcash Community Grants 흐름을 네트워크 지속 가능성 메커니즘(Network Sustainability Mechanism)으로 전환하자는 초안 ZIP이 제안되었습니다(ZIP 237). 2026년 10월 27일 기준으로 논의가 진행 중이었으며 결정된 사항은 없었습니다([Unchained](https://unchainedcrypto.com/zcash-developers-split-over-where-grants-programs-8-block-share-should-go/)).

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| 블록 보조금 | 채굴되는 각 블록과 함께 새로 생성되는 ZEC |
| Coinbase 거래 | 블록의 보조금과 수수료를 지급하는 특별 거래 |
| 이연 개발 기금 잠금 금고 | 향후 커뮤니티가 사용처를 결정할 수 있도록 발행량의 일부를 보관하는 프로토콜 내 준비금 |
| Zcash Community Grants(ZCG) | Zcash 커뮤니티를 위한 활동에 자금을 지원하는 위원회 |
| 합의 브랜치 ID | 노드가 블록에 적용된 업그레이드 규칙을 식별하는 데 사용하는 식별자 |
| 네트워크 업그레이드(NU) | 정해진 블록 높이에서 활성화되는 Zcash 합의 규칙의 조정된 변경 |

## 자주 묻는 질문

<FaqItem q="Does NU6 change my ZEC or my privacy?">

아닙니다. NU6은 개발 지원금의 조달 방식과 발행량의 계산 방식에 관한 것이며, 거래나 프라이버시에 관한 것이 아닙니다. 자금과 거래정보 보호 거래는 영향을 받지 않습니다.

</FaqItem>

<FaqItem q="Where does the funding come from?">

블록 보조금, 즉 블록이 채굴될 때 새로 발행되는 ZEC에서 나옵니다. 이 중 20%는 전부 채굴자에게 지급되는 대신 개발 지원금으로 배정됩니다.

</FaqItem>

<FaqItem q="What is the lockbox for?">

발행량의 일부를 프로토콜 안에 비축해 커뮤니티가 나중에 사용처를 결정할 수 있도록 합니다. NU6은 준비금을 마련했고, NU6.1은 통제권을 누가 가질지에 관한 규칙을 정했습니다.

</FaqItem>

<FaqItem q="Does the exact-balance rule change my coins?">

아닙니다. 이 규칙은 각 블록의 코인베이스 거래에서 받을 금액을 정확히 지급하도록 요구할 뿐입니다. 기존 잔액이 아니라 신규 발행량의 회계 처리에 영향을 줍니다.

</FaqItem>

<FaqItem q="What technically defines NU6?">

NU6은 ZIP 253에 따라 배포되며, 이 문서는 메인넷 활성화 시점인 블록 2,726,400과 합의 브랜치 ID를 정합니다. 합의 규칙 자체의 변경은 ZIP 236, ZIP 1015, ZIP 2001에서 비롯되며, 여기에 맞게 ZIP 207과 ZIP 214가 업데이트되었습니다.

</FaqItem>

<FaqItem q="How is NU6 different from NU6.1?">

NU6은 지원금 구조를 개편하고 잠금 금고를 만들었습니다. NU6.1은 잠금 금고 자금의 통제권을 누가 갖는지, 비축된 몫을 어떻게 배분하는지를 정했습니다.

</FaqItem>

## 이해도 확인

**NU6은 이연 개발 기금 잠금 금고를 마련했지만, 통제권을 누가 갖는지는 정하지 않았습니다. 업그레이드에서 준비금을 마련하면서 거버넌스는 의도적으로 나중에 정하도록 한 이유는 무엇일까요?**

준비금을 만들면 발행량의 일부가 정해진 수령자에게 지급되는 대신 프로토콜 안에 비축됩니다. 그 자금의 통제권을 누가 갖고 어떻게 지급할지 정하는 일은 더 어려운 거버넌스 문제입니다. NU6은 이 문제를 의도적으로 미정으로 남겨 두었고, NU6.1이 이에 답했습니다. 블록 보조금의 8%는 Zcash Community Grants에 계속 지급하고, 12%는 잠금 금고를 초기 재원으로 삼는 코인 보유자 통제 기금에 배정합니다.

## 참고 자료

- [ZIP 253: NU6 네트워크 업그레이드](https://zips.z.cash/zip-0253) 배포
- [ZIP 236: 블록의 잔액이 정확히 일치해야 함](https://zips.z.cash/zip-0236)
- [ZIP 1015: 직접 개발 지원금이 아닌 용도의 블록 보조금 배분](https://zips.z.cash/zip-1015)
- [ZIP 2001: 잠금 금고 지원금 흐름](https://zips.z.cash/zip-2001)
- [네트워크 업그레이드 6(NU6)](https://z.cash/upgrade/nu6/)

## 함께 보기

- [Zcash 네트워크 업그레이드](../start-here/network-upgrades)
- [개발 기금](../start-here/development-fund)
- [Zcash 통화 정책](../start-here/zcash-monetary-policy)
- [NU6.1](../zcash-tech/nu6-1)
- [NU6.2](../zcash-tech/nu6-2)
- [ZEC이란 무엇이며, Zcash](../start-here/what-is-zec-and-zcash)

## 관련 페이지

| 페이지 | 관련 있는 이유 |
|---|---|
| [Canopy](./Canopy.md) | NU6이 개편한 개발 기금을 마련함 |
| [NU6.1](./NU6_1.md) | 잠금 금고 자금의 통제권을 정함 |
| [NU6.2](./NU6_2.md) | 같은 시리즈의 Orchard 긴급 복구 업그레이드 |
| [개발 기금](../start-here/development-fund) | 20% 몫의 바탕이 된 지원금의 역사 |

---

시리즈: [네트워크 업그레이드 색인](../start-here/network-upgrades) · 이전: [NU5](../zcash-tech/nu5) · 다음: [NU6.1](../zcash-tech/nu6-1)
