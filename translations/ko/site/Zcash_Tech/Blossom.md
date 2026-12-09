<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Blossom

Blossom으로 블록(block)이 Zcash 정도로 빠르게 생성되었지만, 시간이 지나도 네트워크가 생성하는 ZEC의 양은 바뀌지 않았습니다. 2019년 12월 11일(UTC), 블록 높이 653,600에서 메인넷에 적용되었습니다.

> **역사 기록.** 이 페이지에서는 Blossom이 2019년 12월 11일 활성화되었을 당시의 내용을 설명합니다. 이후 네트워크 업그레이드로 규칙이 변경되었을 수 있습니다. 현재 상태는 [네트워크 업그레이드](/start-here/network-upgrades)를 참조하세요.

## 한눈에 보기

| | Blossom 이전 | Blossom 이후 |
|---|---|---|
| **블록 생성 목표 간격** | 150초 | 75초 |
| **블록 보상** | 전체 보상 | 절반 |
| **반감기 간격** | 840,000블록 | 1,680,000블록 |
| **단위 시간당 생성되는 ZEC** | 변동 없음 | 변동 없음 |

Blossom은 Zcash [네트워크 업그레이드(network upgrade)](../start-here/network-upgrades)이며, [ZIP 206](https://zips.z.cash/zip-0206)에 따라 배포되었습니다. 주요 합의(consensus) 변경 사항은 [ZIP 208](https://zips.z.cash/zip-0208)에 정의되어 있습니다. Electric Coin Company에서 이 업그레이드를 주도하고 발표했습니다.

## 중요한 이유

ZEC을 전송하면 거래가 블록에 포함되어 확인될 때까지 기다려야 합니다. Blossom으로 첫 확인까지 걸리는 예상 시간이 절반으로 줄었으며, 같은 시간 동안 체인(chain)에 더 많은 거래(transaction)를 담을 수 있게 되었습니다. ZEC을 더 많이 생성하거나 이후 반감기 시점을 변경하지 않고도 이 효과를 얻었습니다.

## 더 빨라진 블록 생성

블록 생성 목표 간격은 네트워크가 블록 하나가 생성된 다음 블록이 생성될 때까지 목표로 삼는 시간입니다. Blossom은 이 간격을 150초에서 75초로 줄였습니다([ZIP 208](https://zips.z.cash/zip-0208)). 블록은 작업 증명(proof of work)을 통해 생성되므로 실제 간격은 달라질 수 있지만, 이제 목표는 약 75초마다 블록 하나를 생성하는 것입니다.

그 결과 2가지 효과가 있습니다.

1. **용량 증가.** 블록이 약 2배 자주 생성되므로 체인에서 단위 시간당 처리할 수 있는 거래가 대략 2배로 늘어납니다.
2. **더 빠른 첫 확인.** 다음 블록이 생성될 때까지 기다리는 시간이 줄어듭니다.

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## 발행량 유지

블록 생성 속도가 빨라지면 이런 의문이 생깁니다. Zcash으로 블록이 2배 많이 생성되고 각 블록에 지급되는 보상도 그대로라면, 네트워크가 ZEC을 2배 빠르게 생성하게 됩니다. Blossom은 2단계 조치로 이를 방지했습니다.

1. 블록마다 지급되는 **보상을 절반으로 줄였습니다**.
2. **반감기 간격을 2배로 늘려** 840,000블록에서 1,680,000블록으로 변경했습니다([ZIP 208](https://zips.z.cash/zip-0208)).

블록이 2배 많이 생성되더라도 각 블록의 보상이 절반이므로 단위 시간당 ZEC의 양은 같습니다. 공급 일정과 실제 시간 기준 이후 반감기 시점은 바뀌지 않았습니다.

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## 필수 업그레이드

Blossom은 양자 간 합의 변경이었으므로 모든 노드(node)가 체인을 계속 따라가려면 업그레이드해야 했습니다([ZIP 206](https://zips.z.cash/zip-0206)). 블록 높이 653,600에서 활성화되었으며 자체 합의 분기 ID를 사용합니다. 이는 노드와 거래가 Blossom 규칙을 따르고 있는지 확인할 수 있도록 표시하는 태그입니다. Zcash의 표준 네트워크 업그레이드 방식을 사용했습니다([ZIP 200](https://zips.z.cash/zip-0200)).

## Blossom의 위치

Blossom은 Zcash의 세 번째 네트워크 업그레이드로, Overwinter과 Sapling 이후, Heartwood와 Canopy 이전에 진행되었습니다. Sapling은 거래정보 보호 암호 체계를 재설계했습니다. Blossom은 규모와 속도에 초점을 맞췄으며, 새로운 프라이버시(privacy) 기능은 추가하지 않았습니다.

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| 블록 생성 목표 간격 | 블록 하나가 생성된 다음 블록이 생성될 때까지 네트워크가 목표로 삼는 시간 |
| 블록 보상 | 블록을 채굴(mining)할 때 새로 생성되어 지급되는 ZEC |
| 반감기 간격 | 블록 보상이 절반으로 줄어드는 각 시점 사이에 생성되는 블록 수 |
| 합의 분기 ID | 노드나 거래가 어떤 네트워크 규칙을 따르는지 표시하는 태그 |
| 양자 간 합의 변경 | 모든 노드가 네트워크에 계속 참여하려면 적용해야 하는 규칙 변경 |
| 네트워크 업그레이드(NU) | 정해진 블록 높이에서 활성화되는 Zcash의 합의 규칙 변경 |

## 자주 묻는 질문

<FaqItem q="Blossom으로 ZEC의 총량이나 반감기 시점이 바뀌나요?">

아니요. 블록당 보상은 절반으로 줄고 반감기 간격은 동시에 2배로 늘어났으므로, 단위 시간당 생성되는 ZEC의 양과 이후 반감기 시점은 그대로 유지되었습니다.

</FaqItem>

<FaqItem q="Blossom으로 제 ZEC이나 프라이버시가 바뀌나요?">

아니요. Blossom은 블록 생성 시점과 보상 계산 방식만 변경했습니다. 잔액이나 거래정보 보호 거래에는 영향을 주지 않았습니다.

</FaqItem>

<FaqItem q="75초는 실제로 무엇을 의미하나요?">

이는 목표일 뿐 보장된 시간은 아닙니다. 블록은 작업 증명을 통해 생성되므로 블록 간 실제 간격은 달라집니다. 네트워크는 150초가 아니라 약 75초마다 블록 하나를 생성하는 것을 목표로 합니다.

</FaqItem>

<FaqItem q="Blossom이 활성화되었을 때 제가 해야 할 일이 있었나요?">

풀 노드(full node)를 운영했다면 업그레이드해야 했습니다. Blossom은 필수였기 때문입니다. 지갑(wallet)을 사용했다면 새 규칙을 지원하는 버전을 사용해야 했습니다.

</FaqItem>

<FaqItem q="블록 보상을 왜 절반으로 줄였나요?">

이제 블록이 2배 빠르게 생성되기 때문입니다. 블록당 보상을 절반으로 줄이면 네트워크에서 ZEC을 2배 빠르게 생성하는 일을 막을 수 있습니다.

</FaqItem>

## 이해도 확인

**Blossom으로 Zcash 블록이 약 2배 자주 생성되었습니다. 그런데 왜 새로운 ZEC의 생성 속도는 2배가 되지 않았을까요?**

Blossom은 블록당 보상도 절반으로 줄이고 반감기 간격은 2배로 늘렸기 때문입니다. 블록이 2배 많이 생성되더라도 각 블록의 보상이 절반이므로 단위 시간당 ZEC의 양은 같습니다.

## 자료

- [ZIP 208: 더 짧아진 블록 생성 목표 간격](https://zips.z.cash/zip-0208)
- [ZIP 206: Blossom 네트워크 업그레이드 배포](https://zips.z.cash/zip-0206)
- [Blossom 네트워크 업그레이드](https://z.cash/upgrade/blossom/)
- [Blossom 업그레이드로 속도, 확장성, 용량 개선(Electric Coin Company)](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## 함께 보기

- [Zcash 네트워크 업그레이드](../start-here/network-upgrades)
- [Zcash 통화 정책](../start-here/zcash-monetary-policy)
- [ZEC란 무엇이며 Zcash](../start-here/what-is-zec-and-zcash)
- [풀 노드](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

시리즈: [네트워크 업그레이드 색인](../start-here/network-upgrades) · 이전: [Sapling](../zcash-tech/sapling) · 다음: [Heartwood](../zcash-tech/heartwood)
