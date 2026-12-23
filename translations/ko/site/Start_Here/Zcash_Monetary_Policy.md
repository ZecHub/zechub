<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Zcash 통화 정책

## 요약

* Zcash의 공급량은 비트코인과 같은 2,100만 ZEC로 고정되어 있습니다.
* 2026년 11월 6일 NU7이 활성화된 이후, 약 25초마다 새 블록이 생성되며 0.52083333 ZEC가 발행됩니다.
* 하루에 새로 발행되는 ZEC는 약 1,800개로, NU7 이전과 같은 양입니다.
* 2026년 12월 17일 NU8(블록 3,685,000) 이후, 각 블록 보상은 채굴자에게 80%, Future Dev and Legal Defense Fund Lockbox에 8%, Deferred Dev Fund Lockbox에 12%씩 분배됩니다.
* 블록 보상은 약 4년마다 절반으로 줄어듭니다. 다음 반감기는 2028년 11월 말경으로 예상됩니다.

## 핵심 설명

### Zcash의 경제 구조는 어떻게 되나요?

Zcash의 통화 기반은 비트코인처럼 화폐 단위 2,100만 ZEC로 공급량이 고정되어 있습니다. 평균 25초마다(2026년 11월 6일 NU7 활성화 전에는 75초마다) 새 [블록](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.)이 Zcash 블록체인에 채굴되며, 블록 보상 0.52083333 ZEC가 유통되기 시작합니다. NU7 이전에는 블록당 보상이 1.5625 ZEC였습니다. [ZIP 218](https://zips.z.cash/zip-0218)은 블록 생성 간격과 함께 보상을 3분의 1로 줄였으므로, 하루에 새로 발행되는 ZEC의 양은 변하지 않았습니다.

2026년 12월 17일 블록 3,685,000에서 NU8이 활성화된 이후, 0.52083333 ZEC는 채굴자에게 80%(0.41666668 ZEC와 거래 수수료), Future Dev and Legal Defense Fund Lockbox에 8%(0.04166666 ZEC), Deferred Dev Fund Lockbox에 12%(0.06249999 ZEC)씩 분배됩니다. Zcash Community Grants의 8% 지급은 NU8([ZIP 1018](https://zips.z.cash/zip-1018))에 종료되었습니다. Deferred Lockbox의 12% 지급은 그대로 유지됩니다.

블록 보상은 약 4년마다 절반으로 줄어들며, 2,100만 ZEC가 모두 유통될 때까지 계속됩니다. Zcash의 인플레이션은 비트코인의 인플레이션을 거의 정확히 따릅니다. 새 코인이 발행될수록 인플레이션은 낮아지고, 반감기마다 그 비율이 크게 떨어진다는 점에 유의해야 합니다.

## 시각적 비유

봉인된 금고 앞에 있는 동전 배출기를 떠올려 보세요. 금고에는 총 2,100만 ZEC가 들어 있으며, 누구도 동전을 하나라도 더 넣을 수 없습니다.

25초마다 배출기에서 새 동전 한 줌인 0.52083333 ZEC가 나옵니다. 블록을 찾은 채굴자는 그중 80%를 받습니다. 8%는 Future Dev and Legal Defense Fund Lockbox에 들어갑니다. 나머지 12%는 Deferred Dev Fund Lockbox에 들어갑니다.

약 4년마다 한 줌의 크기가 절반으로 줄어듭니다. 이것이 반감기입니다.

NU7은 동전 한 줌이 나오는 빈도를 3배로 높이고, 한 번에 나오는 양을 3분의 1로 줄였습니다. 하루에 새로 발행되는 코인 수는 그대로 유지되었습니다.

## 자세히 알아보기

### 시대별 하루 신규 ZEC 발행량

반감기가 되면 블록당 보상이 줄어듭니다. 블록 생성 속도를 높이는 업그레이드(2019년 Blossom, 2026년 NU7)도 블록 간격과 함께 블록당 보상을 줄이므로, 하루 발행량은 그대로 유지됩니다.

| 기간 | 블록 생성 간격 | 블록당 보상 | 하루 신규 ZEC 발행량 |
|:--|:--|:--|:--|
| 출시 초기, 2016~2019년 | 150초 | 12.5 ZEC | 7,200 |
| [Blossom](/zcash-tech/blossom), 2019년 12월~2020년 11월 | 75초 | 6.25 ZEC | 7,200 |
| 첫 번째 반감기([Canopy](/zcash-tech/canopy)), 2020년 11월~2024년 11월 | 75초 | 3.125 ZEC | 3,600 |
| 두 번째 반감기([NU6](/zcash-tech/nu6)), 2024년 11월~2026년 11월 | 75초 | 1.5625 ZEC | 1,800 |
| [NU7](/zcash-tech/nu7), 2026년 11월~2028년 말경 | 25초 | 0.52083333 ZEC | 1,800 |
| 세 번째 반감기, 2028년 11월 말경 예상 | 25초 | 현재 보상의 절반 | 약 900 |

하루 발행량은 블록당 보상에 하루 블록 수(86,400초를 블록 생성 간격으로 나눈 값)를 곱해 계산합니다. 실제 블록 생성 간격은 조금씩 달라지므로, 실제 일일 발행량도 이 수치에서 약간씩 변동합니다.

NU8부터 8% 몫은 더 이상 Zcash Community Grants에게 지급되지 않습니다. 세 번째 반감기까지 Future Dev and Legal Defense Fund Lockbox에 쌓입니다. Deferred Lockbox의 12% 지급은 그대로 유지됩니다.

### 다음 반감기 시점

NU7으로 블록 생성 빈도가 3배로 높아져 다음 반감기가 발생하는 블록 번호도 달라졌습니다. 다음 반감기는 블록 6,132,390에서 발생하며, 2028년 11월 말경으로 예상됩니다([ZIP 259](https://zips.z.cash/zip-0259)). 이전 자료에는 블록 4,406,400으로 나와 있습니다. 이 번호는 NU7 이전에는 맞았습니다.

### 수수료와 네트워크 지속 가능성 메커니즘

NU7 이후, 각 블록의 거래 수수료 중 60%는 유통량에서 제거되어 공개 준비금에 보관됩니다. 2031년 2월경으로 예상되는 블록 8,939,664부터는 각 블록에서 일반 블록 보상에 더해 준비금의 일정 비율이 채굴자에게 지급됩니다. 2,100만 개 상한은 바뀌지 않습니다. 작동 방식은 [네트워크 지속 가능성 메커니즘](/zcash-tech/network-sustainability-mechanism) 페이지에서 설명합니다.

## 관련 페이지

- [NU7](/zcash-tech/nu7): 25초 블록과 현재 블록 보상을 도입한 업그레이드입니다.
- [NU8](/zcash-tech/nu8): 기존 ZCG 8% 지급을 Future Dev and Legal Defense Fund Lockbox로 전환한 업그레이드입니다.
- [네트워크 지속 가능성 메커니즘](/zcash-tech/network-sustainability-mechanism): 각 블록 수수료의 60%가 어디로 가며 언제 다시 지급되는지 설명합니다.
- [개발 기금](/start-here/development-fund): 블록 보상 중 개발 몫의 변천사를 설명합니다.
- [네트워크 업그레이드](/start-here/network-upgrades): 날짜와 블록 높이를 포함한 모든 Zcash 업그레이드입니다.
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): NU8까지 8% 몫을 받은 단체입니다.
- [Zcash 채굴 풀](/using-zcash/zcash-mining-pools): 대부분의 채굴자가 블록 보상 몫을 얻는 곳입니다.

### 자료

[Zcash의 경제 구조는 어떻게 되나요?](https://z.cash/support/faq/#:~:text=Zcash's%20monetary%20base%20is%20the,3.125%20ZEC%20comes%20into%20circulation.)

[ZIP 218: 25초 블록 목표 간격](https://zips.z.cash/zip-0218)

[ZIP 259: NU7 네트워크 업그레이드 배포](https://zips.z.cash/zip-0259)

[ZIP 1015](https://zips.z.cash/zip-1015)

[ZIP 1018: Future Dev and Legal Defense Fund Lockbox](https://zips.z.cash/zip-1018)

**마지막 업데이트:** 2026년 12월
