<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Development_Fund.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 개발 기금

## 요약

- Zcash은 블록 보상(block reward)에서 자체 개발 자금을 조달합니다. 각 팀은 외부 투자자로부터 자금을 조달할 필요가 없습니다.
- 각 블록에서 새로 발행되는 ZEC의 20%는 2개의 자금 지원 경로로 배분됩니다. **8%**는 Zcash Community Grants에, **12%**는 코인 보유자 통제 기금(Coinholder-Controlled Fund)에 배분됩니다. 채굴자(miner)는 80%를 받습니다.
- 두 경로 모두 세 번째 반감기(halving)까지 운영됩니다.
- 이 모델은 2차례 변경되었습니다. NU6(2024년 11월)과 NU6.1(2025년 11월)에 변경되었습니다.

---

## 핵심 설명

Zcash은 자체적으로 자금을 조달하는 독특한 블록체인(blockchain) 프로토콜(protocol)입니다. 즉, Zcash에서 일하는 팀은 외부 투자자로부터 자금을 받을 필요가 없으며, 채택을 촉진하는 데 계속 집중하면서 Zcash의 더 폭넓은 기조와 사명에 발맞출 수 있습니다.

자금은 프로토콜 자체에서 나옵니다. 각 블록에서 새로 발행되는 ZEC의 일부는 [ZIP 214](https://zips.z.cash/zip-0214)에 정의된 자금 지원 경로로 보내지고, 나머지는 채굴자에게 돌아갑니다.

## 기금의 변경 내역

| 기간 | 블록 보상 배분 |
|--|--|
| Canopy부터 2024년 11월까지 | 7% Bootstrap, 5% Zcash Foundation, 8% 주요 개발 지원금(Major Grants), 80% 채굴자 |
| NU6(2024년 11월) | 8% Zcash Community Grants, 12% 이연 잠금 상자, 80% 채굴자 |
| NU6.1(2025년 11월) | 8% Zcash Community Grants, 12% 코인 보유자 통제 기금, 80% 채굴자 |

NU7(2026년 11월)에서는 비율이 변경되지 않았습니다. 25초 블록에 맞춰 두 경로의 종료 시점을 블록 6,132,390으로 옮겼으며, Zcash Community Grants 경로의 주소 목록도 업데이트했습니다([ZIP 2008](https://zips.z.cash/zip-2008)). 블록 일정은 [Zcash 통화 정책](/start-here/zcash-monetary-policy)을 참조하세요.

## 누가 무엇을 결정하나요

Zcash Community Grants은 독립 팀의 신청서를 검토하는 위원회가 운영합니다. 코인 보유자 통제 기금은 [ZIP 1016](https://zips.z.cash/zip-1016)에 정의되어 있습니다. 각 조직의 역할을 포함한 전체 내용은 [Zcash 거버넌스](/zcash-community/zcash-governance) 페이지에서 확인할 수 있습니다.

## 흔히 하는 오해

| 흔한 오해 | 실제 내용 |
|--|--|
| “개발 기금은 여전히 ECC와 Zcash Foundation에 자금을 지급한다.” | 2024년 11월에 종료되었습니다. 이제 어느 쪽도 블록 보상에서 몫을 받지 않습니다. |
| “기금은 공급량에 20%를 추가한다.” | 기금은 각 블록 보상의 일부이므로 2,100만 개 상한은 바뀌지 않습니다. |
| “기금은 영원히 지속된다.” | 향후 네트워크 업그레이드(network upgrade)로 연장되지 않는 한 두 경로 모두 세 번째 반감기에 종료됩니다. |

## 관련 페이지

- [Zcash 거버넌스](/zcash-community/zcash-governance) - 조직과 의사 결정 방식
- [Zcash 통화 정책](/start-here/zcash-monetary-policy) - 공급량, 반감기와 블록 보상
- [네트워크 업그레이드](/start-here/network-upgrades) - 각 자금 배분 변경이 적용된 시점
