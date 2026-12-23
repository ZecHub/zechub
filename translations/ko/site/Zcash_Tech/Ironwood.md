<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

Ironwood는 2026년 7월 28일 UTC, Zcash 메인넷 블록 3,428,143에서 활성화되었으며, 그 이후 계속 운영되고 있습니다.

> **현재 업그레이드.** 지갑 마이그레이션 도구는 계속 변경되고 있으므로, 사용 중인 지갑의 안내를 따르세요.

Ironwood는 Zcash [네트워크 업그레이드(network upgrade)](../start-here/network-upgrades)로, 정식 명칭은 NU6.3이며, 같은 이름의 새로운 거래정보 보호 구역을 도입합니다. [거래정보 보호 구역(shielded pool)](../using-zcash/shielded-pools)은 금액과 소유자가 [영지식 암호학(zero-knowledge cryptography)](../zcash-tech/zk-snarks)으로 숨겨지는 자금의 집합입니다. Ironwood는 기존 Orchard 거래정보 보호 구역에서 발견된 건전성(soundness) 버그를 억제하고 감사할 수 있도록 하며, ZEC의 총공급량이 정당한지 커뮤니티가 더 확실하게 확인할 수 있는 방법을 제공하기 위해 마련되었습니다. 합의 규칙은 [ZIP 258](https://zips.z.cash/zip-0258)에 명시되어 있습니다.

## 한눈에 보기

| | |
|---|---|
| **활성화** | 메인넷 블록 3,428,143, 2026년 7월 28일(UTC) |
| **정식 명칭** | NU6.3, [ZIP 258](https://zips.z.cash/zip-0258)에 명시 |
| **새 풀** | Ironwood. Orchard와 수신자 구조가 같아 기존 주소에서 자금을 이곳으로 보낼 수 있습니다 |
| **Orchard** | 지출 전용: 가치가 빠져나갈 수 있지만 새로운 가치는 들어올 수 없습니다 |
| **노트** | Ironwood 노트는 양자 컴퓨터로 복구할 수 있는 형식([ZIP 2005](https://zips.z.cash/zip-2005))을 사용합니다 |
| **이유** | Orchard 회로에서 건전성 버그가 발견되어 2026년 5월 말에 공개되었고(CVE-2026-54496), NU6.2에서 수정되었습니다 |
| **악용 여부** | 악용되었다는 증거가 없으며 총공급량에도 변화가 없습니다 |
| **가치 이동** | 점진적으로 진행됩니다. Orchard에서 Ironwood로 이동하는 금액은 공개됩니다 |

## 중요한 이유

Bitcoin처럼 거래정보가 공개되는 화폐에서는 공개 원장을 읽어 누구나 코인이 위조되지 않았는지 확인할 수 있습니다. 거래정보 보호 기능이 있는 화폐는 금액을 숨기므로 단순히 들여다볼 수 없습니다. 대신 암호학 자체가 누구도 비밀리에 화폐를 만들어낼 수 없음을 보장해야 합니다. Ironwood가 중요한 이유는 Orchard 풀에 적용되는 이 보장에서 버그가 발견되었기 때문입니다. 이번 업그레이드는 그 허점을 막고, 누구나 ZEC의 총공급량이 여전히 정당한지 확인할 수 있게 합니다.

Zcash를 처음 접하시나요? 먼저 [ZEC란 무엇이며 Zcash](../start-here/what-is-zec-and-zcash)와 [거래정보 보호 구역](../using-zcash/shielded-pools)를 읽은 다음 여기로 돌아오세요.

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## Ironwood가 필요했던 이유

2026년 5월 말, 독립 보안 연구원 Taylor Hornby는 [Shielded Labs](../zcash-organizations/shielded-labs)의 프로토콜 감사를 진행하던 중 Orchard 거래정보 보호 구역에서 건전성 버그를 발견해 책임감 있게 공개했습니다. 당시 Orchard는 Zcash의 최신 거래정보 보호 구역이었으며, 결함은 [Halo](../zcash-tech/halo) 2 증명 시스템을 사용하는 영지식 회로의 타원곡선 부분에 있었습니다.

1. 건전성 버그란 거래의 유효성을 증명하는 수학적 방법이 거래가 실제로 유효하다는 점을 완전히 보장하지 못하는 문제를 뜻합니다.
2. 이론상 공격자는 이 결함을 이용해 Orchard 풀 안에서 유효하지 않은 가치를 위조하고 실제로 자신의 것이 아닌 자금을 지출할 수 있었습니다. 일반 노드가 발견할 수 있는 흔적도 남지 않았을 것입니다.
3. Zcash의 턴스타일(turnstile)은 Orchard에서 빠져나갈 수 있는 가치의 양을 계속 제한했으므로 총공급량을 부풀릴 수는 없었습니다. 그러나 해당 풀 자체의 암호학은 더 이상 그 안에 숨겨진 모든 코인이 실제로 존재한다는 점을 보장하지 못했습니다.

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

위의 숫자는 단순화한 설명입니다. 실제 결함은 회로 수학의 특정 부분에 있었으며, 실제로 코인이 들어오고 나간 횟수를 센 것은 아닙니다. 여기서 기억할 점은 건전성 버그가 탐지되지 않은 채 풀 안에서 가치가 만들어지도록 할 수 있다는 것뿐입니다.

중요한 점은 이 버그가 악용되었다는 증거도, 사용자 자금에 영향을 주었다는 증거도, ZEC의 총공급량이 달라졌다는 증거도 없다는 것입니다. 보안 연구 과정에서 발견되었으며, 알려진 피해가 발생하기 전에 수정되었습니다.

## 대응 조치

Zcash 커뮤니티는 모든 수정 사항을 한꺼번에 적용하지 않고 단계적으로 배포했습니다.

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. 2026년 6월 2일, 전체 수정안을 준비하는 동안 긴급 소프트 포크를 통해 Orchard 거래를 일시적으로 비활성화했습니다.
2. 6월 3일, NU6.2 하드 포크에서 Orchard 회로 자체를 수정해 근본적인 건전성 취약점을 해결했습니다.
3. NU6.3 업그레이드인 Ironwood는 새로운 거래정보 보호 구역과 공개 체크포인트를 도입해, 기존 Orchard 풀에서 가치가 완전한 감사를 거치며 빠져나올 수 있게 합니다.

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Ironwood 풀이 하는 일

NU6.2는 모든 신규 거래에 대해 Orchard 회로를 안전하게 만들었지만, 기존 규칙에 따라 생성된 가치는 여전히 Orchard 풀에 남아 있습니다. Ironwood는 그 가치가 이동할 때 감사할 수 있는 방법과 안전하게 옮겨갈 목적지를 제공합니다.

Ironwood 풀은 블록 3,428,143에서 NU6.3이 만든 거래정보 보호 가치 풀입니다. 수정된 회로를 기반으로 하며, 양자 컴퓨터로 복구할 수 있는 노트 형식을 사용합니다. 이는 미래 호환성을 위한 조치입니다. 언젠가 [양자 컴퓨터](../zcash-tech/post-quantum-security)가 오늘날의 타원곡선 암호학을 깨뜨리더라도, 네트워크가 복구된 노트가 위조된 것이 아니라 실제 노트와 일치하는지 확인할 수 있게 해줍니다. 지출을 양자 내성 방식으로 보호하지는 않으며, 복구 절차도 아직 정의되지 않았습니다. 이 형식은 [ZIP 2005](https://zips.z.cash/zip-2005)에 정의되어 있습니다.

1. 활성화 후에는 기존 Orchard 풀이 지출 전용으로 바뀌므로 새로운 가치를 넣을 수 없습니다.
2. 새로 거래정보 보호 처리된 가치는 대신 Ironwood로 이동합니다.
3. Ironwood 안에서는 거래정보 보호 ZEC가 발신자, 수신자, 금액을 숨기는 프라이버시를 유지합니다. ZEC를 Orchard에서 Ironwood로 옮길 때는 이동한 금액이 공개됩니다.

## 턴스타일

Ironwood의 핵심 개념은 턴스타일입니다. 턴스타일은 기존 Orchard 풀에서 Ironwood로 이동하는 모든 코인이 반드시 통과해야 하는 회계 체크포인트입니다.

> 턴스타일은 숨겨진 화폐에 대해 은행 금고의 유리문과 같은 역할을 합니다. 안을 들여다볼 수는 없지만, 들어오는 것과 나가는 것을 정확히 셀 수 있습니다.

1. Orchard에서 나가는 자금은 Ironwood에 들어가기 전에 공개 검증 지점에서 집계됩니다.
2. 이를 통해 누구나 얼마나 많은 ZEC가 이동하는지 감사할 수 있어 실제 유통량에 대한 신뢰가 강화됩니다.
3. 이전 버그로 위조 ZEC가 생성되었다면, 이 마이그레이션 회계 과정에서 드러났을 것입니다.

턴스타일은 Zcash에서 새롭게 도입된 개념이 아닙니다. 네트워크는 이전에도 Sprout, Sapling, Orchard 풀 사이의 경계에서 턴스타일을 사용해, 풀 사이에서 이동하는 가치를 감사할 수 있게 하고 어떤 풀도 정당하게 들어온 양보다 더 많은 가치를 내보내지 못하도록 했습니다.

합의 규칙은 또한 Orchard의 가치 잔액이 음수가 될 수 없도록 규정합니다. 이 규칙으로 새로운 가치가 해당 풀에 들어오는 것을 막습니다.

## 사용자가 해야 할 일

지갑과 노드 소프트웨어가 대부분의 작업을 자동으로 처리하지만, 실제로 해야 할 일은 간단합니다. 시간이 지나면서 기존 Orchard 풀의 거래정보 보호 자산을 턴스타일을 거쳐 Ironwood 풀로 옮기면 됩니다. 각 이동에서 해당 금액이 블록체인에 표시됩니다. Cake Wallet와 같은 일부 지갑은 잔액을 반올림된 금액으로 나누어 이동을 시간에 걸쳐 분산하므로 서로 연결하기가 더 어렵습니다. 지갑 제공업체의 안내를 따르고 지원되는 버전의 소프트웨어를 사용하세요.

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| 거래정보 보호 구역 | 금액과 소유자가 영지식 암호학으로 숨겨지는 자금의 집합 |
| 건전성 버그 | 유효하지 않은 거래가 증명 검사를 통과해 유효한 것처럼 보이게 하는 결함 |
| 턴스타일 | 공급량을 감사할 수 있도록 풀 사이를 이동하는 가치를 집계하는 공개 체크포인트 |
| 지출 전용 | 지출할 수는 있지만 새로운 가치를 추가할 수는 없는 풀 |
| 네트워크 업그레이드(NU) | 정해진 블록 높이에서 활성화되는 Zcash의 합의 규칙에 대한 조율된 변경 |
| 양자 컴퓨터로 복구할 수 있는 노트 | 양자 컴퓨터가 오늘날의 암호학을 깨뜨릴 경우, 네트워크가 나중에 복구된 노트를 실제 노트와 대조해 확인할 수 있게 하는 노트 형식입니다. 복구 절차는 아직 정의되지 않았습니다 |

## 자주 묻는 질문

<FaqItem q="내 ZEC에 영향이 있었나요?">

아니요. 버그가 사용되었다는 증거도, 사용자 자금에 미친 영향도, 총공급량의 변화도 없습니다.

</FaqItem>

<FaqItem q="제가 해야 할 일이 있나요?">

지갑과 노드 소프트웨어를 지원되는 버전으로 유지하세요. Orchard 자금을 지출하면 Ironwood로 이동하며, 이동하는 금액은 공개됩니다. 일부 지갑은 잔액을 서로 연결하기 어렵도록 표준 금액으로 나누어 시간에 걸쳐 보내는 마이그레이션 기능을 제공합니다. 지갑 제공업체의 안내를 따르세요.

</FaqItem>

<FaqItem q="ZEC를 Orchard에 그대로 두어도 되나요?">

Orchard에 있는 자금은 계속 사용자의 소유이며 지출을 통해 빠져나갈 수 있지만, 새로운 가치는 들어올 수 없습니다. 이 페이지에서 확인한 자료에는 마이그레이션 기한이 나와 있지 않으므로 지갑의 안내를 확인하세요.

</FaqItem>

<FaqItem q="Zcash는 여전히 프라이빗한가요?">

네. Ironwood 안에서 이루어지는 결제는 Orchard 결제와 마찬가지로 발신자, 수신자, 금액을 숨깁니다. Orchard에서 Ironwood로 옮기는 것처럼 풀 사이를 이동하는 금액은 공개됩니다. 이번 업그레이드는 공급량의 무결성에 관한 것입니다.

</FaqItem>

<FaqItem q="버그가 실제로 악용되었나요?">

악용되었다는 증거는 없습니다. 보안 연구 과정에서 발견되어 책임감 있게 공개되었으며, 알려진 피해가 발생하기 전에 수정되었습니다.

</FaqItem>

<FaqItem q="기존 Orchard 풀은 어떻게 되나요?">

지출 전용으로 바뀝니다. 새로운 가치는 들어올 수 없으며, 기존 가치는 턴스타일을 거쳐 Ironwood로 이동하고, 이 과정은 공개적으로 감사됩니다.

</FaqItem>

## 이해도 확인

**거래정보 보호 구역 안의 ZEC가 숨겨져 있다면, Orchard 버그로 총공급량이 몰래 부풀려지지 않았음을 어떻게 확인할 수 있을까요?**

턴스타일을 통해 확인할 수 있습니다. 기존 Orchard 풀에서 나가는 모든 코인은 Ironwood에 들어갈 때 공개 체크포인트에서 집계됩니다. 정당하게 들어온 양보다 더 많은 가치가 빠져나가려 하면 회계가 맞지 않게 되므로, 버그로 생성될 수 있었던 위조 자산은 그 관문에서 드러납니다.

## 참고 자료

- [ZIP 258: NU6.3 네트워크 업그레이드 배포](https://zips.z.cash/zip-0258)
- [ZIP 257: Orchard 임시 취약점 완화 조치 및 NU6.2 네트워크 업그레이드 배포](https://zips.z.cash/zip-0257)
- [ZIP 2005: Ironwood 양자 복구 가능성](https://zips.z.cash/zip-2005)
- [Ironwood 문서](https://zcash.github.io/ironwood/)
- [ZIP 229: 버전 6 거래 형식](https://zips.z.cash/zip-0229)
- [Ironwood: Zcash를 위한 새로운 거래정보 보호 구역](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## 함께 보기

- [Zcash 네트워크 업그레이드](../start-here/network-upgrades)
- [거래정보 보호 구역](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [양자 이후 보안](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [ZEC란 무엇이며 Zcash](../start-here/what-is-zec-and-zcash)

---

시리즈: [네트워크 업그레이드 색인](../start-here/network-upgrades) · 이전: [NU6.2](../zcash-tech/nu6-2) · 다음: [NU7](../zcash-tech/nu7)
