<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Canopy

Canopy은 2020년 11월 18일(UTC), 블록 1,046,400에서 Zcash 메인넷(mainnet)에 적용되었습니다.

> **역사 기록.** 이 페이지는 Canopy이 2020년 11월 18일 활성화되었을 당시의 내용을 설명합니다. 이후 네트워크 업그레이드(network upgrade)로 규칙이 변경되었을 수 있습니다. 현재 상태는 [네트워크 업그레이드](/start-here/network-upgrades)를 참조하세요.

Canopy은 Zcash의 다섯 번째 네트워크 업그레이드이며, 네트워크 업그레이드 4(NU4)라고도 합니다. [ZIP 251](https://zips.z.cash/zip-0251)을 통해 배포되었으며, Zcash의 첫 반감기와 같은 시점인 2020년 11월 18일(UTC), 메인넷 블록 1,046,400에서 활성화되었습니다. Canopy은 주로 거버넌스와 통화 정책을 변경한 업그레이드였습니다. 기존 창립자 보상을 종료하고 새로운 Zcash 개발 기금을 도입해 Electric Coin Company, Zcash Foundation, 독립 개발 지원금 수령자에게 지급하도록 했습니다. 이 기금의 정책은 2019년 커뮤니티의 장기간 거버넌스 논의를 통해 마련되었습니다.

## 한눈에 보기

| | |
|---|---|
| **활성화 시점** | 메인넷 블록 1,046,400, 2020년 11월 18일(UTC) |
| **다른 이름** | 네트워크 업그레이드 4(NU4), Zcash의 다섯 번째 네트워크 업그레이드 |
| **배포 방식** | [ZIP 251](https://zips.z.cash/zip-0251) |
| **주요 변경 사항** | 창립자 보상을 개발 기금으로 대체 |
| **기금 배분** | 블록 보상(block reward)의 20%; 채굴자(miner)는 80% 보유 |
| **기금 배분 비율** | 35% Bootstrap(ECC), 25% Zcash Foundation, 40% 주요 개발 지원금 |
| **Sprout 거래정보 보호 구역** | 이 블록부터 새 가치를 더할 수 없습니다. NU7(2026년 11월 6일) 이후 그 안에 남아 있는 ZEC은 사용할 수 없습니다 |

## 중요한 이유

Zcash은 배후에 회사가 없기 때문에 블록 보상으로 자체 개발 자금을 마련합니다. 초기 운영 비용을 지원하던 창립자 보상은 첫 반감기에 종료될 예정이었습니다. 그 대안으로 도입된 Canopy은 각 블록 보상의 일정 비율을 개발 기금으로 보내고, 수령자를 지정했습니다. 이 모델은 이후 업그레이드를 거치며 개선되어 [NU6.1](/zcash-tech/nu6-1)에 이르렀습니다.

![Before Canopy the founders reward funded development and was set to end at the first halving. After Canopy the Development Fund takes 20 percent of each block reward and runs to the second halving in 2024](/content-images/canopy-founders-to-devfund-010676e799.webp)

## 개발 기금

Canopy은 기존 창립자 보상을 종료하고 Zcash 개발 기금으로 대체했습니다. 이 변경은 Zcash의 첫 반감기와 같은 블록에서 적용되었으며, 블록 보상은 6.25 ZEC에서 3.125 ZEC로 줄었습니다. 따라서 채굴자는 보상이 절반으로 줄어든 날, 줄어든 보상의 새로운 일부가 개발에 쓰이기 시작하는 것도 보게 되었습니다.

이 기금은 2020년 11월 첫 반감기부터 2024년 두 번째 반감기까지 4년간 운영되도록 정해졌습니다. 합의된 정책은 [ZIP 1014](https://zips.z.cash/zip-1014)에 문서화되었습니다. 실제로 자금을 이동시키는 합의 메커니즘은 자금 배분 스트림 메커니즘입니다. [ZIP 207](https://zips.z.cash/zip-0207)은 블록 보조금의 일부를 지정된 수령자에게 보내는 일반적인 방식을 도입했고, [ZIP 214](https://zips.z.cash/zip-0214)은 개발 기금의 구체적인 규칙과 수령 주소를 정했습니다.

## 자금 배분 방식

개발 기금은 각 블록 보상의 20%를 받습니다. 나머지 80%는 채굴자가 보유합니다. 그 20%는 ZIP 1014에 따라 세 곳에 배분됩니다.

1. Electric Coin Company의 모기관인 Bootstrap 프로젝트에 35%.
2. Zcash Foundation에 25%.
3. 독립적인 활동을 지원하며 Zcash Foundation가 관리하는 주요 개발 지원금에 40%. 주요 개발 지원금은 이후 Zcash Community Grants(ZCG)이 되었습니다.

기금이 아닌 전체 블록 보상을 기준으로 보면, 각 배분액은 Electric Coin Company에 7%, Zcash Foundation에 5%, 주요 개발 지원금에 8%입니다. 두 방식은 같은 금액을 서로 다른 기준으로 나타낸 것입니다.

![The Development Fund is 20 percent of each block reward, split 35 percent to Bootstrap and the Electric Coin Company, 25 percent to the Zcash Foundation, and 40 percent to Major Grants](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## Sprout 거래정보 보호 구역 변경

Canopy은 가장 오래된 거래정보 보호 구역을 단계적으로 폐쇄하기 시작했습니다. Sprout은 Zcash의 첫 거래정보 보호 구역이었으며, Canopy은 [ZIP 211](https://zips.z.cash/zip-0211)을 통해 이를 단계적으로 폐쇄하기 시작했습니다.

Canopy이 활성화된 시점부터 Sprout 거래정보 보호 구역에 새로운 가치를 더할 수 없습니다. 기술적으로는 모든 JoinSplit의 vpub_old 필드가 0이어야 합니다. 이미 Sprout에 들어 있는 자금은 계속 인출할 수 있으므로 누구도 자금을 꺼내지 못하게 되는 것은 아니지만, 이 거래정보 보호 구역의 규모는 이제 줄어들기만 합니다. 이는 기존 Sprout 거래정보 보호 구역을 단계적으로 폐지하고 더 새로운 거래정보 보호 구역으로 전환하기 위한 첫 단계였습니다. 이후 NU7에 따라 Sprout에 남아 있는 ZEC은 사용할 수 없게 되었습니다. 자세한 내용은 [Sprout](/zcash-tech/sprout)을 참조하세요.

![Before Canopy, value could both enter and leave the Sprout pool. After Canopy, no new value can enter but withdrawals are still allowed](/content-images/canopy-sprout-pool-f5166aa049.webp)

## 추가 기술 변경 사항

자금 배분 변경과 함께 Canopy은 규모가 작은 기술 ZIP 2개도 적용했습니다. [ZIP 212](https://zips.z.cash/zip-0212)은 수령자가 Sapling의 임시 비밀값을 노트 평문에서 도출하도록 변경했습니다. [ZIP 215](https://zips.z.cash/zip-0215)은 Ed25519 서명 검증에 관한 명시적 규칙을 정해 모든 노드가 어떤 서명을 유효한 것으로 인정할지 정확히 동일하게 판단하도록 했습니다.

## 핵심 설명

Zcash은 뒷받침하는 회사가 없기 때문에 블록 보상으로 자체 개발 자금을 마련합니다. 창립자 보상은 초기 개발을 지원했으며 첫 반감기에 종료될 예정이었으므로, 그 전에 대체 방안이 마련되어야 했습니다. Canopy이 그 대안이었습니다. ZIP 207은 블록 보조금의 일부를 지정된 수령 주소에 보내는 일반적인 자금 배분 스트림 메커니즘을 도입했고, ZIP 214는 개발 기금의 구체적인 규칙과 주소를 정했습니다. 기금이 아닌 전체 보상을 기준으로 하면 배분액은 ECC에 7%, Zcash Foundation에 5%, 주요 개발 지원금에 8%입니다. 같은 수치를 두 가지 기준으로 나타낸 것입니다.

Canopy은 Zcash의 가장 오래된 거래정보 보호 구역인 Sprout도 단계적으로 폐쇄하기 시작했습니다. 활성화된 시점부터 모든 JoinSplit의 vpub_old 필드는 0이어야 하므로, 가치는 Sprout에서 빠져나올 수는 있지만 다시 들어갈 수는 없습니다.

## 시각적 비유

Canopy은 스타트업의 창업자 급여 지급 단계가 끝나고 정관에 따른 운영이 시작되는 순간과 같습니다. 그 블록부터 네트워크가 발행하는 1달러마다 20센트가 유지 관리용으로 지정되고, 세 부서에 35/25/40의 비율로 나뉩니다. 동시에 기존 창고(Sprout)에는 새 물건을 보관할 수 없게 됩니다. 누구나 기존 물건을 찾아갈 수 있지만, 새로운 물건은 들어가지 않습니다.

## 자세히 살펴보기

자금 배분 스트림은 신뢰가 아니라 합의로 강제됩니다. 코인베이스 거래가 지정된 수령자에게 정해진 몫을 지급하지 않으면 노드는 해당 블록을 거부합니다. Canopy은 의도적으로 반감기 블록에 적용되었습니다. 따라서 채굴자는 보상이 절반으로 줄어드는 순간, 줄어든 보상의 새로운 일부가 개발에 쓰이기 시작하는 것을 보았습니다. ZIP 212는 Sapling의 임시 비밀값을 도출하는 방식을 노트 평문에서 도출하도록 변경했고, ZIP 215는 명시적인 Ed25519 승인 규칙을 정해 모든 노드가 서명을 동일하게 검증하도록 했습니다. 이러한 작은 변경으로 합의 규칙의 모호성이 발생할 수 있는 여러 유형을 제거했습니다.

## 흔히 하는 실수

- **Canopy이 반감기 자체라고 생각하는 것.** 두 변경은 같은 블록에서 활성화되었지만 서로 별개입니다. ZIP 251(Canopy)과 발행 일정의 변경은 서로 다른 사안입니다.
- **20%가 채굴자의 새 몫에서 빠져나간다고 해석하는 것.** 채굴자는 80%를 보유하며, 기금은 블록 보상의 20%를 받습니다.
- **Sprout의 자금이 동결되거나 소각되었다고 생각하는 것.** 인출은 계속 가능합니다. 새로 예치하는 것만 중단되었습니다.
- **“기금의 35/25/40”과 “보상의 7/5/8”이 서로 다른 배분이라고 생각하는 것.** 기준만 다를 뿐 같은 수치입니다.
- **Canopy을 암호학 업그레이드라고 부르는 것.** 주된 변경 사항은 거버넌스와 통화 정책이었으며, 기술 ZIP은 소규모 조정이었습니다.


## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| 창립자 보상 | 첫 반감기에 종료되도록 정해진, Zcash 초기 개발 지원을 위한 기존 자금 조달 모델 |
| 개발 기금 | Canopy이 개발에 배정한 블록 보상의 20%로, 두 번째 반감기까지 운영 |
| 블록 보상(보조금) | 각 블록이 채굴될 때 새로 생성되어 지급되는 ZEC |
| 반감기 | 블록 보상이 절반으로 줄어드는 예정된 시점 |
| 자금 배분 스트림 | 블록 보조금의 일부를 지정된 수령 주소에 보내는 합의 메커니즘(ZIP 207) |
| Sprout 거래정보 보호 구역 | Zcash의 기존 거래정보 보호 구역으로, Canopy부터 새 가치를 받지 않음 |

## 자주 묻는 질문

<FaqItem q="Canopy이 제 ZEC이나 프라이버시를 바꾸나요?">

아니요. Canopy은 개발 자금 조달 방식과 몇 가지 기술 규칙에 관한 것입니다. 잔액과 거래정보 보호 거래에는 영향을 주지 않습니다.

</FaqItem>

<FaqItem q="Canopy이 블록 보상을 줄였나요?">

Canopy은 Zcash의 첫 반감기와 같은 블록에서 활성화되었으며, 반감기에 따라 보상은 6.25 ZEC에서 3.125 ZEC로 줄었습니다. 반감기는 Zcash의 통화 정책에 따른 것입니다. Canopy의 역할은 줄어든 보상의 일부를 어떻게 사용할지 정하는 것이었습니다.

</FaqItem>

<FaqItem q="개발 기금은 어디에 쓰이나요?">

Zcash을 개발하는 사람들을 지원합니다. 자금은 Electric Coin Company(Bootstrap 프로젝트를 통해), Zcash Foundation, 독립적인 활동을 지원하는 주요 개발 지원금에 배분됩니다.

</FaqItem>

<FaqItem q="Sprout 거래정보 보호 구역에 있는 자금을 계속 사용할 수 있나요?">

더 이상 사용할 수 없습니다. Canopy 이후에도 Sprout에 이미 있던 자금은 인출할 수 있었지만, 새 가치를 더할 수는 없었습니다. NU7은 2026년 11월 6일에 활성화되었으며, Sprout을 사용할 수 있는 유일한 형식인 버전 4 거래를 거부합니다. 따라서 거래정보 보호 구역에 남아 있는 ZEC은 이제 사용할 수 없습니다. [Sprout](/zcash-tech/sprout)을 참조하세요.

</FaqItem>

<FaqItem q="개발 기금은 영구적으로 운영되나요?">

아니요. 커뮤니티가 다시 검토하기 전에 운영 방식을 살펴볼 시간을 갖도록, 2020년 11월 첫 반감기부터 2024년 두 번째 반감기까지 4년간 운영되도록 정해졌습니다.

</FaqItem>

<FaqItem q="Canopy은 NU6 및 NU6.1과 어떤 관계가 있나요?">

Canopy은 세 갈래 자금 배분과 자금 배분 스트림 메커니즘을 마련했습니다. 이후 NU6과 NU6.1을 포함한 업그레이드에서 그 기반 위에 구축된 개발 기금을 다시 검토하고 조정했습니다.

</FaqItem>

## 이해도 확인

**Canopy은 Zcash의 첫 반감기와 정확히 같은 블록에서 활성화되었습니다. 왜 이 시점을 선택했으며, Canopy이 없었다면 개발 자금은 어떻게 되었을까요?**

기존 창립자 보상은 첫 반감기에 종료될 예정이었습니다. Canopy이 없었다면 반감기 이후 줄어든 블록 보상 전액이 채굴자에게 돌아가고, 프로토콜 차원의 개발 자금은 남지 않았을 것입니다. Canopy은 바로 그 블록에서 창립자 보상을 개발 기금으로 대체해 자금 지원이 중단되지 않도록 했습니다.

## 참고 자료

- [ZIP 251: Canopy 네트워크 업그레이드](https://zips.z.cash/zip-0251) 배포
- [ZIP 1014: ECC, ZF 및 주요 개발 지원금을 위한 개발 기금 조성](https://zips.z.cash/zip-1014)
- [ZIP 207: 자금 배분 스트림](https://zips.z.cash/zip-0207)
- [ZIP 214: Zcash 개발 기금 합의 규칙](https://zips.z.cash/zip-0214)
- [ZIP 211: Sprout 체인 가치 풀에 새 가치 추가 비활성화](https://zips.z.cash/zip-0211)
- [Canopy 네트워크 업그레이드](https://z.cash/upgrade/canopy/)

## 함께 보기

- [Zcash 네트워크 업그레이드](/start-here/network-upgrades)
- [개발 기금](/start-here/development-fund)
- [Zcash 통화 정책](/start-here/zcash-monetary-policy)
- [거래정보 보호 구역](/using-zcash/shielded-pools)
- [NU6.1](/zcash-tech/nu6-1)
- [Zcash 거버넌스](/zcash-community/zcash-governance)

## 관련 페이지

- [Sprout](./Sprout.md) — 신규 예치가 중단된 Canopy 풀
- [Heartwood](./Heartwood.md) — 이 계열의 이전 업그레이드
- [NU5](./NU5.md) — Orchard에 출시된 다음 업그레이드
- [NU6.1](./NU6_1.md) — 개발 지원금의 가장 최근 개선 사항

---

시리즈: [네트워크 업그레이드 색인](/start-here/network-upgrades) · 이전: [Heartwood](/zcash-tech/heartwood) · 다음: [NU5](/zcash-tech/nu5)
