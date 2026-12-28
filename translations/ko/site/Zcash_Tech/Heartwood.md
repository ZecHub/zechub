<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Heartwood

Heartwood은 2020년 7월 16일(UTC), 블록 903,000에서 Zcash 메인넷에 적용되었습니다.

> **역사적 기록.** 이 페이지는 Heartwood이 2020년 7월 16일 활성화되었을 당시의 내용을 설명합니다. 이후 네트워크 업그레이드로 이 규칙이 변경되었을 수 있습니다. 현재 상태는 [네트워크 업그레이드](/start-here/network-upgrades)를 참조하세요.

Heartwood은 Zcash [네트워크 업그레이드](../start-here/network-upgrades)로, 배포 방식이 [ZIP 250](https://zips.z.cash/zip-0250)에 정의된 합의 규칙 하드포크(hard fork)입니다. 여기에는 2가지 기능 변경 사항이 포함되었습니다. [ZIP 213](https://zips.z.cash/zip-0213)(거래정보 보호 Coinbase)과 [ZIP 221](https://zips.z.cash/zip-0221)(FlyClient)입니다. Heartwood은 Zcash의 네 번째 주요 네트워크 업그레이드였으며, [Electric Coin Company](../zcash-organizations/electric-coin-company)와 [Zcash Foundation](../zcash-organizations/zcash-foundation)가 공동으로 지원했습니다. 모든 Zcash 업그레이드와 마찬가지로, 이 업그레이드는 새로운 합의 브랜치 ID를 설정했습니다. 이 태그는 양방향 재생 공격 방지 기능을 제공하므로, 새로운 규칙에 따라 생성된 거래를 이전 체인에서 재생할 수 없으며 그 반대도 마찬가지입니다.

Heartwood은 고정된 시각이 아니라 정해진 블록 높이(903,000)에서 활성화되었습니다.

## 한눈에 보기

| | |
|---|---|
| **활성화 시점** | 2020년 7월 16일(UTC), 메인넷 블록 903,000 |
| **배포 방식** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **합의 브랜치 ID** | f5b9230b |
| **거래정보 보호 코인베이스** | [ZIP 213](https://zips.z.cash/zip-0213): 채굴자는 Sapling 출력으로 보상을 받을 수 있습니다. 주소와 금액은 공개됩니다. |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221): 블록 헤더는 더 작은 라이트 클라이언트 증명을 위해 Merkle 머클 마운틴 레인지(Merkle Mountain Range)에 커밋먼트합니다. |
| **지원** | Electric Coin Company 및 Zcash Foundation |
| **투명 코인베이스** | 계속 허용되므로 거래정보 보호 결제는 선택 사항입니다. |

## 중요한 이유

채굴자는 블록을 채굴할 때마다 새로 발행된 ZEC을 받습니다. Heartwood 이전에는 이 수입이 공개된 투명 주소로 들어가야 했습니다. 누구나 채굴자가 얼마나 벌었는지, 그 코인이 이후 어디로 이동했는지 추적할 수 있었습니다. Heartwood을 통해 보상을 거래정보 보호 Sapling 주소로 받을 수 있게 되었습니다. 보상 자체가 감춰지는 것은 아닙니다. ZIP 213은 주소와 금액을 공개하도록 규정합니다. 거래정보 보호 기능이 바꾸는 점은 나중에 해당 보상을 사용할 때 코인이 언제 이동했는지 드러나지 않는다는 것입니다. Heartwood은 또한 블록 헤더를 변경해 FlyClient을 지원했습니다. 이를 통해 라이트 클라이언트는 훨씬 작은 증명으로 작업 증명(proof-of-work)을 검증할 수 있습니다.

## 거래정보 보호 코인베이스

코인베이스 거래(coinbase transaction)는 블록 보상을 지급하는 특수한 거래입니다. Heartwood 이전에는 출력이 투명해야 했기 때문에 새로 발행된 ZEC은 항상 공개 주소에서 시작했습니다. Heartwood은 합의 규칙을 변경하여 ZIP 213의 표현대로 코인베이스 거래에 Sapling 출력을 포함할 수 있도록 했습니다. 쉽게 말해, 이제 채굴자는 보상을 거래정보 보호 Sapling 주소로 바로 받을 수 있습니다. 투명 코인베이스 출력도 계속 지원되므로, 이는 강제된 변경이 아니라 새로운 선택 사항입니다. 다만 새 출력이 감춰지는 것은 아닙니다. ZIP 213은 고정된 송신 viewing key로 출력을 복구할 수 있도록 규정합니다. 따라서 대상 주소와 금액은 공개되며, 채굴자는 메모 필드에 식별 문구를 넣을 수 있습니다. 보상을 나중에 사용할 때만 연결 관계가 드러나지 않습니다. NU5 이후에는 Orchard 주소도 코인베이스에 사용할 수 있게 되었습니다.

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## 왜 먼저 Sapling인가

거래정보 보호 코인베이스는 구체적으로 Sapling 출력을 대상으로 하며, 여기에는 이유가 있습니다. ZIP 213은 Sapling 업그레이드로 아키텍처가 변경되고 성능이 개선되어 코인베이스 거래에서 자금을 직접 거래정보 보호하는 것이 가능해졌다고 설명합니다. 코인베이스를 거래정보 보호하는 방식은 구현을 단순하게 유지하기 위해서, 그리고 거래정보 보호 거래에 많은 리소스가 필요했기 때문에 허용되지 않았습니다. Sapling의 성능 개선으로 이를 실현할 수 있게 되었습니다. Sapling은 거래정보 보호 코인베이스 출력을 금지하던 기존 규칙을 확대해 Sapling 출력에도 적용한 업그레이드였으며, Heartwood은 해당 출력을 허용하도록 그 규칙을 완화했습니다. 이는 Zcash 업그레이드가 어떻게 서로 기반이 되는지를 보여주는 좋은 사례입니다. 한 업그레이드의 기반 작업이 다음 업그레이드의 토대가 됩니다.

## FlyClient

Heartwood는 블록 헤더(block header)가 커밋먼트(commitment)하는 대상도 변경했습니다. 이전에 hashFinalSaplingRoot로 명명된 헤더 필드는 용도가 변경되어 hashLightClientRoot로 이름이 바뀌었습니다. 이제 이 필드는 Merkle 마운틴 레인지(Mountain Range, MMR)의 루트에 커밋합니다. 이는 이전 네트워크 업그레이드(network upgrade)가 활성화된 이후의 블록 헤더 데이터와 메타데이터를 기반으로 구축되는 누적 구조로, 타임스탬프, 난이도 목표값, Sapling 루트, 누적 작업량, 거래 수 등을 포함합니다. ZIP 221에 따르면 이를 통해 라이트 클라이언트(light client)에 필요한 헤더 수가 체인(chain)의 길이에 대해 선형에서 로그 수준으로 줄어들며, 높은 확률로 올바른 검증이 가능합니다. 또한 더 작은 증명(proof)을 사용하면 다른 체인에서 Zcash SPV 증명을 사용할 수 있다고 설명합니다. NU5는 이후 이 필드의 이름을 다시 hashBlockCommitments로 변경했습니다(ZIP 244).

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Heartwood의 위치

Heartwood은 일련의 Zcash 업그레이드 중 하나로, 각 업그레이드는 다음 업그레이드가 의존하는 기반을 추가합니다. Overwinter와 Sapling은 2018년에, Blossom은 2019년에 적용되었고, Heartwood은 2020년 블록 903,000에서 적용되었습니다. 이어서 Canopy이 2020년 후반 블록 1,046,400에서 적용되었습니다. Sapling은 Heartwood을 위한 이 체인의 핵심 연결 고리입니다. ZIP 213은 바로 이 업그레이드의 성능 개선 덕분에 거래정보 보호 코인베이스가 가능해졌다고 설명합니다.

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## 핵심 설명

Heartwood 이전에는 채굴자가 새로 발행한 ZEC이 투명 주소에서 시작해야 했기 때문에, 누구나 채굴자의 수입을 지켜보고 코인이 어디로 이동했는지 추적할 수 있었습니다. ZIP 213은 합의 규칙을 완화해 코인베이스 거래가 Sapling 출력을 지급할 수 있도록 했으며, 이에 따라 채굴자의 보상은 생성되는 순간부터 비공개로 유지됩니다. 이 규칙은 구체적으로 Sapling을 대상으로 합니다. Sapling의 효율적인 증명 생성 덕분에 코인베이스 안에서 거래정보 보호를 적용하는 것이 실용적이었기 때문입니다. Sprout의 무거운 증명은 이 방식으로 사용할 수 없었습니다.

ZIP 221에서는 헤더 필드 hashFinalSaplingRoot를 hashLightClientRoot로 용도를 변경했습니다. 이제 이전 블록의 헤더 데이터인 타임스탬프, 난이도 목표값, Sapling 루트, 누적 작업량, 거래 수를 기반으로 구축된 Merkle 마운틴 레인지에 커밋먼트(commitment)를 생성합니다. 그러면 라이트 클라이언트(light client)나 다른 체인(chain)은 모든 블록을 다운로드하는 대신 간단한 증명으로 Zcash의 작업 증명(proof-of-work)을 검증할 수 있습니다.

## 시각적 비유

이전에는 모든 채굴자의 급여가 공개 게시판에 게시되어 금액과 이동 경로를 누구나 확인할 수 있었습니다. 이후에는 급여를 봉인된 봉투로 받을 수 있게 되었습니다. 그리고 이제 각 새 블록에는 그보다 앞선 모든 블록을 요약한 작은 밀랍 봉인이 담깁니다. 따라서 외부인은 모든 페이지를 읽는 대신 한눈에 살펴보고 전체 작업 체인을 확인할 수 있습니다.

## 자세히 알아보기

이 규칙 변경에는 배경이 있습니다. Sapling은 거래정보 보호 코인베이스에 대한 기존 금지 규칙을 확대해 Sapling 출력에도 적용했고, Heartwood은 해당 출력을 허용하도록 제한을 해제했습니다. 이는 한 업그레이드의 기반 작업이 다음 업그레이드의 토대가 되는 좋은 사례입니다. MMR 커밋먼트는 경량 지갑과 크로스체인 통합에 도움이 됩니다. 이전에는 Zcash의 작업을 검증하려면 전체 체인을 내려받아야 했습니다. 활성화 시 추가된 합의 브랜치 ID는 양방향 재생 공격 방지 기능을 제공합니다. 새로운 규칙에 따라 생성된 거래를 이전 체인에서 재생할 수 없으며, 그 반대도 마찬가지입니다.

## 흔히 하는 오해

- **거래정보 보호 코인베이스가 의무화되었다고 생각하는 경우.** 투명 코인베이스 출력도 계속 유효하므로 채굴자가 선택할 수 있습니다.
- **Sprout도 거래정보 보호 코인베이스를 받을 수 있다고 생각하는 경우.** Sapling 출력만 허용됩니다. Sprout의 증명 생성은 리소스가 너무 많이 필요했습니다.
- **FlyClient이 풀 노드의 필요성을 없앤다고 생각하는 경우.** 이는 라이트 클라이언트와 크로스체인 검증자를 위한 기능입니다. 풀 노드는 여전히 네트워크의 기반이 됩니다.
- **활성화 시각이 정해져 있다고 생각하는 경우.** 활성화 시점은 블록 903,000으로 지정되었으므로 실제 시계상의 시각은 달라집니다.
- **hashLightClientRoot를 이전의 hashFinalSaplingRoot와 혼동하는 경우.** 같은 필드의 용도와 이름이 변경되었습니다.


## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| 네트워크 업그레이드(NU) | 정해진 블록 높이에서 활성화되는 Zcash의 합의 규칙에 대한 공동 변경 |
| Coinbase 거래 | 각 블록에서 블록 보상을 지급하는 특수 거래 |
| 거래정보 보호 Sapling 주소 | Sapling 업그레이드에서 도입된 비공개 Zcash 주소 유형 |
| 거래정보 보호 코인베이스 | 블록 보상을 거래정보 보호 Sapling 주소로 지급할 수 있게 하는 Heartwood 변경 사항 |
| FlyClient | 라이트 클라이언트가 작은 증명으로 작업 증명을 검증할 수 있게 하는 방법 |
| Merkle 머클 마운틴 레인지(MMR) | 블록 헤더가 커밋먼트하는 과거 블록의 누적 요약 |
| 합의 브랜치 ID | 거래가 어떤 업그레이드의 규칙을 따르는지 나타내는 태그로, 재생 공격 방지에 사용됩니다. |

## 자주 묻는 질문

<FaqItem q="Heartwood이 제 ZEC이나 프라이버시를 변경하나요?">

아닙니다. Heartwood은 기존 자금에 영향을 주지 않았습니다. 채굴자가 거래정보 보호 주소로 보상을 받을 수 있는 선택 사항을 추가하고 라이트 클라이언트 지원을 개선했습니다. 보유 잔액과 거래정보 보호 거래에는 아무런 영향이 없습니다.

</FaqItem>

<FaqItem q="거래정보 보호 코인베이스란 무엇인가요?">

코인베이스는 블록 보상을 지급하는 거래입니다. Heartwood을 통해 보상을 투명 주소 대신 거래정보 보호 Sapling 주소로 받을 수 있습니다. 출력의 주소와 금액은 공개됩니다.

</FaqItem>

<FaqItem q="이제 채굴자는 반드시 거래정보 보호 방식으로 보상을 받아야 하나요?">

아닙니다. 거래정보 보호 코인베이스는 선택 사항입니다. 투명 코인베이스 출력도 계속 지원되므로 채굴자가 원하는 방식을 선택할 수 있습니다.

</FaqItem>

<FaqItem q="거래정보 보호 코인베이스는 왜 오래된 Sprout 풀이 아니라 Sapling을 사용하나요?">

Sapling의 성능 개선 덕분에 이를 구현할 수 있었기 때문입니다. 이전 업그레이드를 단순하게 유지하기 위해 거래정보 보호 코인베이스에 대한 기존 금지 규칙은 Sapling 출력에도 적용되었으며, Heartwood이 이를 해제했습니다.

</FaqItem>

<FaqItem q="라이트 클라이언트에는 어떤 변화가 있었나요?">

블록 헤더는 이제 hashLightClientRoot 필드를 통해 과거 블록에 대한 Merkle 머클 마운틴 레인지에 커밋먼트합니다. 이를 통해 라이트 클라이언트와 다른 체인은 모든 헤더를 확인하는 대신 로그 크기의 증명으로 Zcash의 작업 증명을 검증할 수 있습니다.

</FaqItem>

## 이해도 확인

**Heartwood 이전에는 채굴자에게 지급된 블록 보상이 왜 공개적으로 표시되었으며, Heartwood은 무엇을 변경했나요?**

Coinbase 출력은 투명해야 했으므로 채굴자가 새로 발행한 보상은 누구나 확인할 수 있는 공개 투명 주소로 들어갔습니다. Heartwood은 합의 규칙을 변경하여(ZIP 213) 코인베이스 거래에 Sapling 출력을 포함할 수 있도록 했으며, 채굴자는 보상을 거래정보 보호 주소로 직접 받을 수 있게 되었습니다.

## 참고 자료

- [ZIP 250: Heartwood 네트워크 업그레이드](https://zips.z.cash/zip-0250) 배포
- [ZIP 213: 거래정보 보호 Coinbase](https://zips.z.cash/zip-0213)
- [ZIP 221: FlyClient - 합의 계층 변경 사항](https://zips.z.cash/zip-0221)
- [Heartwood 네트워크 업그레이드](https://z.cash/upgrade/heartwood/)

## 함께 보기

- [Zcash 네트워크 업그레이드](../start-here/network-upgrades)
- [거래정보 보호 구역](../using-zcash/shielded-pools)
- [지갑](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Zcash Foundation](../zcash-organizations/zcash-foundation)

## 관련 페이지

- [Sapling](./Sapling.md) — 거래정보 보호 코인베이스를 가능하게 한 효율적인 기반 기술
- [Canopy](./Canopy.md) — 이 시리즈의 다음 업그레이드
- [풀 노드](./Full_Nodes.md) — 전체 검증이 여전히 제공하는 기능
- [블록 탐색기에서 볼 수 있는 정보](./What_a_Block_Explorer_Can_See.md) — 투명 코인베이스와 거래정보 보호 코인베이스가 각각 드러내는 정보

---

시리즈: [네트워크 업그레이드 색인](../start-here/network-upgrades) · 이전: [Blossom](../zcash-tech/blossom) · 다음: [Canopy](../zcash-tech/canopy)
