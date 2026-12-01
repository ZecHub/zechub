<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="편집 페이지"/>
</a>

# Orchard

> Orchard은 NU5가 블록 1,687,104 (2022년 5월 31일 UTC)에 도입한 거래정보 보호 결제 프로토콜입니다. Orchard 풀은 Zcash의 주요 거래정보 보호 풀이었지만, NU6.3 (Ironwood)으로 인해 2026년 7월 28일부터 출금 전용이 되었습니다.

이 문서에서는 Orchard 거래를 구성하는 방법, Sapling과 비교해 달라진 점, 그리고 “”Orchard””라는 이름이 현재 사용 중인 프로토콜과 자금이 빠져나가기만 할 수 있는 풀을 모두 가리키게 된 이유를 알아봅니다.

Orchard은 Zcash의 세 번째 거래정보 보호 프로토콜로, [Sprout](../zcash-tech/sprout)과 [Sapling](../zcash-tech/sapling)의 뒤를 잇습니다. [ZIP 224](https://zips.z.cash/zip-0224)에 정의되어 있으며, 자세한 내용은 [Zcash 프로토콜 명세서](https://zips.z.cash/protocol/protocol.pdf)에 나와 있습니다. [NU5](../zcash-tech/nu5)와 함께 활성화되었으며, 버전 5 거래 형식([ZIP 225](https://zips.z.cash/zip-0225)) 및 통합 주소([ZIP 316](https://zips.z.cash/zip-0316))도 도입되었습니다. ZIP 224는 Ying Tong Lai를 최초 작성자로, Daira-Emma Hopwood, Jack Grigg, Sean Bowe, Kris Nuttycombe를 담당자로 기재합니다. 참조 구현은 [`orchard`](https://github.com/zcash/orchard) Rust 크레이트이며, 증명은 [Halo](../zcash-tech/halo) 2로 생성합니다.

중요한 이유. ZIP 224는 Zcash에 새로운 거래정보 보호 프로토콜이 필요했던 이유를 두 가지로 설명합니다. Sprout과 Sapling 증명은 트러스트 셋업 의식에서 나온 매개변수에 의존합니다. 누군가 그 매개변수 뒤에 숨은 비밀을 알아내면 가짜 증명을 만들고 위조 ZEC를 발행할 수 있습니다. 또한 두 프로토콜 모두 알려진 효율적인 재귀 증명 생성 방식과 호환되지 않는데, Zcash는 이후 scaling에 이를 사용하고자 했습니다. Orchard은 두 문제를 모두 해결합니다. Halo 2에는 트러스트 셋업이 필요하지 않으며, Orchard의 곡선은 향후 업그레이드에서 재귀가 가능하도록 선택되었습니다. 또한 Orchard 거래는 Sapling 거래보다 거래의 형태에 관한 정보를 덜 드러냅니다. Orchard 풀은 더 이상 신규 예금을 받지 않지만, 프로토콜은 계속 사용됩니다. 수정된 회로를 적용한 [Ironwood](../zcash-tech/ironwood) 풀이 이를 실행합니다.

## 요약

- Orchard은 블록 1,687,104 (2022년 5월 31일 UTC)에서 NU5와 함께 활성화되었습니다. ZIP 224에는 Sapling과 비교해 달라진 점이 나와 있습니다.
- Orchard 거래에는 **액션** 묶음이 들어 있습니다. 각 액션은 노트 1개를 사용하고 노트 1개를 생성하며, 어느 한쪽은 가치가 0인 더미일 수 있습니다. Halo 2 증명 하나가 전체 묶음을 검증합니다.
- Sapling의 Groth16 증명과 BLS12-381/Jubjub 곡선을 Halo 2 및 Pallas/Vesta 곡선 사이클로 대체하여 트러스트 셋업을 없앴습니다.
- 독립된 Orchard 주소는 없습니다. Orchard 수신처는 통합 주소(`u1…`) 안에 포함됩니다.
- NU6.3 (2026년 7월 28일) 이후 Orchard 풀은 출금 전용입니다. Orchard 프로토콜은 Ironwood 풀에서 계속 사용되며, 현재 지갑에서 Orchard 수신처로 결제하면 자금이 Ironwood으로 들어갑니다.

## 시각적 비유

Sapling 거래는 우체국과 비슷합니다. 우체국에는 소포를 내보내는 창구와 받아들이는 창구가 하나씩 있습니다. 누구도 소포 안을 볼 수 없지만, 줄에 선 사람은 누구나 각 창구를 이용한 사람이 몇 명인지 셀 수 있습니다. Orchard에서는 창구가 똑같이 생긴 부스로 바뀝니다. 각 부스에서 봉인된 소포 하나를 건네고 하나를 받으며, 그중 일부는 일부러 비워 둡니다. 밖에서는 부스의 수를 셀 수 있지만, 소포 중 실제로 내용물이 든 것이 몇 개인지는 알 수 없습니다.

## 프로토콜과 풀

NU6.3 이후 ZIP에서는 같은 이름이 서로 다른 두 가지를 가리킵니다([ZIP 229](https://zips.z.cash/zip-0229)).

| 용어 | 의미 |
|---|---|
| Orchard protocol | 암호학적 설계입니다. Pallas 및 Vesta 곡선, Sinsemilla 해시, Action 회로, 노트와 노트 커밋먼트, nullifier, 키, 노트 암호화의 작동 방식이 포함됩니다 |
| Orchard pool | NU5가 만든 가치 풀로, 자체 노트 커밋먼트 트리, 앵커, 체인 가치 풀 잔액을 갖습니다. NU6.3 이후 출금 전용입니다 |
| Ironwood pool | Orchard 프로토콜을 사용하는 두 번째 풀입니다. NU6.3에서 만들어졌으며 자체 트리와 잔액을 갖습니다 |

이 페이지는 프로토콜을 다룹니다. 풀의 상태와 Ironwood으로의 이전에 대해서는 [Ironwood](../zcash-tech/ironwood) 및 [거래정보 보호 구역](../using-zcash/shielded-pools)을 참조하세요.

## Orchard 작동 방식

Orchard 거래는 **액션 설명**으로 구성됩니다. 각 액션은 사용 1건과 출력 1건을 짝지어 노트 하나를 사용하고 새 노트 하나를 생성합니다. 어느 한쪽은 슬롯만 채우는 가치 0의 더미 노트일 수 있습니다. 거래의 모든 액션을 합친 것이 Orchard 묶음입니다.

Sapling은 작동 방식이 다릅니다. 사용 설명과 출력 설명이 분리되어 있어 누구나 거래에 포함된 사용과 출력의 수를 셀 수 있습니다. [Orchard 설계 노트](https://zcash.github.io/orchard/design/actions.html)에는 그 절충점이 설명되어 있습니다. Sprout의 JoinSplits은 거래 형태의 일부를 숨겼지만 크기가 컸습니다. Sapling에서는 이를 분리해 출력을 훨씬 저렴하게 만들었지만 거래 형태가 드러났습니다. 이에 따라 거래 빌더는 거래에 사용 항목을 최소 1개, 출력 항목을 최소 2개 채웠습니다. 액션은 가치 균형을 Sapling 방식의 가치 커밋먼트로 유지하면서 거래 형태를 다시 숨깁니다. 지갑은 사용하지 않는 절반을 더미로 채우고 더미 액션을 추가할 수도 있으므로, 액션의 수만으로는 거래에 실제 사용과 출력이 몇 개 있는지 알 수 없습니다.

Orchard 묶음에는 **묶음의 모든 액션을 검증하는 Halo 2 증명 하나**가 포함되며, 노드는 이를 Orchard 검증 키와 대조해 확인합니다. 이 증명은 사용되는 실제 노트가 노트 커밋먼트 트리에 포함되어 있음을 비롯한 여러 사실을 입증합니다. 이를 증명하는 Merkle 경로는 증명에 비공개 입력으로 들어가며 공개되지 않습니다. 한 묶음의 모든 액션은 동일한 **앵커**를 사용합니다. 앵커는 이전 블록 시점의 Orchard 노트 커밋먼트 트리 루트입니다.

각 액션은 다음 필드를 체인에 기록합니다([ZIP 225](https://zips.z.cash/zip-0225)).

| 필드 | 크기 | 기능 |
|---|---|---|
| Value commitment (`cv`) | 32바이트 | 사용한 노트의 가치에서 새 노트의 가치를 뺀 값을 커밋하여, 금액을 드러내지 않고 묶음의 균형을 맞춥니다 |
| Nullifier (`nf`) | 32바이트 | 어떤 노트인지 드러내지 않고 사용된 노트임을 표시합니다 |
| Randomized verification key (`rk`) | 32바이트 | 액션의 사용 권한 서명을 확인할 때 사용하는 키입니다 |
| Note commitment (`cmx`) | 32바이트 | 새 노트의 커밋먼트로, 노트 커밋먼트 트리에 추가됩니다 |
| Ephemeral key | 32바이트 | 새 노트를 암호화하는 데 쓰이는 일회용 Pallas 공개 키입니다 |
| Note ciphertext (`encCiphertext`) | 580바이트 | 수신자에게 암호화된 새 노트와 메모 필드입니다 |
| Outgoing ciphertext (`outCiphertext`) | 80바이트 | 발신자가 나중에 자신이 보낸 내용을 복호화할 수 있게 합니다. 발신자의 [발신 viewing key](../zcash-tech/outgoing-view-keys)를 사용합니다 |

액션 외에도 묶음에는 전체 묶음의 사용과 출력을 켜거나 끄는 플래그 바이트, 풀 안팎으로 이동하는 순가치(`valueBalanceOrchard`), 앵커, 증명, 액션마다 64바이트 사용 권한 서명 1개, 가치 커밋먼트를 `valueBalanceOrchard`에 묶는 바인딩 서명 1개가 포함됩니다. 액션 하나의 크기는 820바이트이며, 증명 크기는 2,720바이트에 액션마다 2,272바이트를 더한 값입니다. 정확한 레이아웃은 ZIP 225와 프로토콜 명세서의 Action Descriptions 절을 참조하세요.

## Sapling에서 달라진 점

ZIP 224에서는 Orchard이 Sapling의 설계를 충실히 따르되 다음과 같은 차이가 있다고 설명합니다.

| | Sapling | Orchard |
|---|---|---|
| 증명 시스템 | 다자간 의식에서 얻은 매개변수를 사용하는 Groth16 | 트러스트 셋업이 필요 없는 PLONKish 산술화 방식의 Halo 2 |
| 곡선 | BLS12-381 및 그 안에 포함된 Jubjub | 사이클을 이루는 Pallas 및 Vesta |
| 거래 구성 요소 | 분리된 사용 설명과 출력 설명 | 사용 1건과 출력 1건으로 구성된 액션 |
| 증명 | 사용 및 출력마다 하나씩 | 묶음마다 하나 |
| 노트 커밋먼트와 트리의 해시 | Bowe–Hopwood Pedersen 해시 | Sinsemilla |
| Nullifier 함수 | BLAKE2s | Poseidon 및 곡선 점 |
| 서명 | RedJubjub | RedPallas |
| 다이버시파이어 | 일부 다이버시파이어만 유효한 주소를 생성 | 모든 다이버시파이어가 유효한 주소를 생성 |
| 주소 형식 | `zs…` Sapling 주소 | 독립된 주소 문자열이 없습니다. Orchard 수신처는 통합 주소(`u1…`) 안에 포함됩니다 |
| ZIP 32 키 파생 | 하드닝 및 논하드닝 | 하드닝만 |

몇 가지는 설명이 필요합니다.

- **Pallas와 Vesta.** 각 곡선의 점 개수는 다른 곡선의 기본체 크기와 같으며, 이 점 때문에 두 곡선이 사이클을 이룹니다. Pallas는 Orchard의 키, 노트, 서명에 사용되는 “”애플리케이션 곡선””입니다. Vesta는 Halo 2 증명을 계산하는 “”회로 곡선””입니다. ZIP 224에서는 사이클의 절반만 사용합니다. 재귀 증명 지원을 포함한 Halo 2의 기능처럼 전체 사이클은 향후 업그레이드를 위해 남겨 두었으며, Orchard 증명은 재귀적이지 않습니다.
- **Sinsemilla.** Halo 2 회로 안에서 계산 비용이 낮도록 설계된 해시입니다. Orchard은 이를 노트 커밋먼트, 수신 viewing key, 노트 커밋먼트 트리에 사용합니다.
- **항상 성공하는 그룹 해시.** Sapling에서는 해시를 사용해 주소 점을 도출했는데, 이 과정이 실패할 수 있어 일부 다이버시파이어만 사용할 수 있었습니다. Orchard에서는 “”단순화 SWU”” 방식으로 곡선 위에 해시하므로 항상 성공하며, 모든 다이버시파이어가 유효한 주소를 생성합니다.

## 키와 주소

Orchard의 키 트리는 Sapling의 것과 매우 비슷하며, ZIP 224와 키에 관한 [Orchard 설계 노트](https://zcash.github.io/orchard/design/keys.html)에 열거된 단순화가 적용되었습니다.

- spending key는 **사용 권한 키**(서명용), **nullifier 파생 키**(`nk`), 그리고 `rivk`이라는 무작위화 값을 생성합니다. **전체 viewing key**는 사용 검증 키 `ak`, `nk`, `rivk`로 구성됩니다.
- **수신 viewing key**는 `ak`과 `nk`의 Sinsemilla 커밋먼트입니다. **발신 viewing key**는 전체 viewing key와 나란히 따로 두는 대신 전체 viewing key에서 파생합니다.
- Sapling의 추가 nullifier 비밀값인 `nsk`은 사라졌습니다. 이는 서명 체계가 혹시라도 깨질 경우를 대비한 안전장치였습니다. 그러나 설계자들은 Sapling 증명을 거래를 만드는 장치에서 직접 생성해야 했으며, 하드웨어 지갑 같은 소형 장치에서는 생성할 수 없었다고 설명합니다. 따라서 실질적으로 `nsk`은 전체 viewing key와 비슷한 수준으로 안전하게 보관되었습니다.
- 모든 다이버시파이어가 유효한 주소를 생성하므로, 계정 하나로 연결 불가능한 [다이버시파이드 주소](../zcash-tech/detecting-shielded-payments)를 원하는 만큼 제공할 수 있습니다.

ZIP 224는 단일 Orchard 주소, 수신 viewing key, 전체 viewing key에 대한 Bech32 인코딩을 정의하지 않습니다. 이러한 항목은 ZIP 316의 통합 인코딩 안에서만 나타나며, Orchard 수신처의 타입 코드는 `0x03`입니다. Orchard spending key는 예외로, 자체 Bech32m 인코딩을 사용합니다. 통합 주소의 각 구성 요소가 어떻게 맞물리는지 알아보려면 [시각화로 보는 Zcash 주소](../guides/visualizing-zcash-addresses)를 참조하세요.

[ZIP 32](https://zips.z.cash/zip-0032)는 시드에서 Orchard 키를 파생하며, `m_Orchard / 32' / coin_type' / account'` 경로를 따라 하드닝 단계만 사용합니다. 코인 유형은 SLIP 44에 등록된 값을 사용하며, Zcash의 경우 133입니다. 모든 테스트넷은 1을 사용합니다. ZIP 32는 각 계정에 내부 키도 정의하므로, 잔돈은 지갑이 외부에 알려 주지 않는 주소로 전송됩니다.

## 노트, nullifier, 커밋먼트 트리

Orchard 노트에는 수신자의 주소, 가치, rho라는 값, 무작위 값 몇 가지, 커밋먼트에 쓰이는 무작위성이 기록됩니다. Sapling 노트는 [ZIP 212](https://zips.z.cash/zip-0212) 이후 무작위 시드에서 무작위성을 파생합니다.

Rho에는 같은 액션에서 사용된 노트의 nullifier가 설정됩니다. Nullifier는 반복되지 않으므로 새 노트마다 고유한 rho가 부여됩니다. 사용 항목이 더미인 경우에도 모든 출력이 같은 액션의 사용 항목과 짝을 이루기 때문에 가능합니다. nullifier에 관한 [Orchard 설계 노트](https://zcash.github.io/orchard/design/nullifiers.html)에서는 사용할 수 없는 노트를 받아들이게 하는 공격에 대한 저항성을 설계 목표로 제시합니다.

Nullifier는 `nk`, rho, 노트의 무작위 값과 커밋먼트를 사용해 Poseidon 해시 및 고정된 곡선 점으로 계산합니다. `nk` 없이는 누구도 nullifier와 그것이 사용하는 노트를 연결할 수 없습니다. `nk`은 전체 viewing key에는 포함되지만 수신 viewing key에는 포함되지 않으므로, 수신 viewing key로 결제의 도착은 확인할 수 있어도 언제 사용되는지는 알 수 없습니다.

Orchard는 Sapling의 트리 구조를 유지합니다. 즉, 고정 깊이 32의 전역 노트 커밋먼트 트리 하나에 커밋먼트를 블록 순서대로 추가합니다. 유효한 앵커는 블록 경계 시점의 트리 루트입니다. 달라진 점은 트리에서 Sinsemilla로 해시를 계산한다는 것입니다(커밋먼트 트리에 관한 [Orchard 설계 노트](https://zcash.github.io/orchard/design/commitment-tree.html)).

## 풀 가장자리의 턴스타일

Orchard 풀로 들어가거나 나오는 가치는 `valueBalanceOrchard` 필드를 통해서만 이동합니다. 풀의 잔액이 음수가 될 수 없다는 합의 규칙([ZIP 209](https://zips.z.cash/zip-0209))과 함께 이것이 턴스타일을 형성합니다. ZIP 224는 그 효과를 명확히 설명합니다. Orchard의 위조 버그는 Orchard 풀 안에 머무르고, 이전 풀의 위조 버그는 Orchard을 부풀릴 수 없습니다. 그 대가로 Orchard에서 Orchard이 아닌 곳으로 가치를 보낼 때 금액이 온체인에 표시되며, ZIP 224는 지갑이 이 사실을 사용자에게 명확히 알리도록 요청합니다. 풀 잔액을 확인하는 방법은 [턴스타일](../zcash-tech/the-turnstile)을 참조하세요.

## 오늘날의 Orchard

Orchard 회로는 2026년 6월 [NU6.2](../zcash-tech/nu6-2)에 의해 수정되었습니다([ZIP 257](https://zips.z.cash/zip-0257)). 2026년 7월 28일 NU6.3의 블록 3,428,143에서 Orchard 풀은 출금 전용이 되었습니다([ZIP 258](https://zips.z.cash/zip-0258), [ZIP 2006](https://zips.z.cash/zip-2006)).

- 어떤 거래도 Orchard 풀의 잔액을 늘릴 수 없습니다.
- 각 Orchard 풀 작업은 출력을 사용한 노트와 동일한 수신자에게 보내야 합니다. 자신의 자금을 옮기거나 재조정할 수는 있지만, 풀 안에서 다른 사람에게 결제할 수는 없습니다.
- Coinbase 거래에는 Orchard 풀 작업이 포함될 수 없습니다.

[Ironwood](../zcash-tech/ironwood) 풀은 수정된 회로를 사용하는 Orchard 프로토콜, 버전 6 거래, 양자 복구 가능 노트를 사용합니다([ZIP 2005](https://zips.z.cash/zip-2005)). 통합 주소는 계속 작동합니다. 수신자는 풀에 속하는 것이 아니라 Orchard 프로토콜에 속하며, 동일한 수신 viewing key로 두 풀의 노트를 찾을 수 있습니다. NU6.3을 지원하는 지갑은 Orchard 수신자에 대한 결제를 Ironwood 풀로 보냅니다([ZIP 326](https://zips.z.cash/zip-0326)).

회로 버그를 이용해 ZEC을 생성했다는 공개 증거는 없지만, Orchard 풀 내부에서는 이를 증명할 수 없습니다. 그래서 이제 Orchard 가치는 [턴스타일](../zcash-tech/the-turnstile)을 통해 나가고, 그곳에서 총액이 집계됩니다.

## Orchard이 하지 않는 일

- **재귀.** Halo 2와 Pallas/Vesta 곡선 순환은 재귀 증명을 지원하지만, Orchard은 이를 사용하지 않습니다. ZIP 224는 하나의 업그레이드에서 완전한 scaling 설계를 도입하는 대신 재귀를 나중으로 미뤘습니다.
- **기타 자산.** [Zcash Shielded Assets](../zcash-tech/zcash-shielded-assets)는 OrchardZSA로 규정되어 있습니다. 이는 Orchard 프로토콜의 확장으로([ZIP 226](https://zips.z.cash/zip-0226) 및 ZIP 227), 노트에 자산 기반도 저장합니다. 두 ZIP 모두 아직 초안이며, 일반 Orchard 노트에는 ZEC만 담깁니다.
- **풀 간 이동 숨기기.** 위에서 설명했듯이 Orchard에서 Ironwood, Sapling 또는 투명 주소로 가치를 옮기면 금액이 표시됩니다.

## 흔히 하는 실수

- **“Orchard은 사라졌다.”** Orchard 풀은 출금 전용이지만, Orchard 프로토콜은 Ironwood 풀에서 계속 작동합니다.
- **“각 작업에는 자체 증명이 있다.”** 하나의 Halo 2 증명이 전체 묶음을 다룹니다.
- **“작업이 4개면 결제도 4건이다.”** 묶음은 더미 사용과 출력으로 채워지므로, 개수만으로 실제 항목 수를 알 수 없습니다.
- **“Orchard에는 자체 주소 형식이 있다.”** 그렇지 않습니다. Orchard 수신자는 통합 주소 안에만 나타납니다.
- **“트러스트 셋업이 없으면 버그도 없다.”** Halo 2는 의식을 없애지만, 증명의 건전성은 그 기반이 되는 회로만큼만 보장됩니다. 2026년 취약점은 Orchard 회로 구현에 있었습니다.
- **“기존 통합 주소로 결제하면 자금이 폐쇄된 풀에 들어간다.”** 현재 지갑은 Orchard 수신자에 대한 결제를 Ironwood 풀로 보냅니다.

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| Action | 하나의 사용과 하나의 출력을 단일 단위로 처리하는 것. 어느 쪽이든 더미일 수 있습니다 |
| Bundle | 거래에 포함된 모든 Orchard 작업으로, 증명 하나와 바인딩 서명 하나가 적용됩니다 |
| Dummy note | 작업의 절반을 채워 거래의 실제 형태가 드러나지 않도록 하는 가치가 0인 노트 |
| Nullifier | 노트를 사용할 때 공개되는 고유 태그로, 동일한 노트를 두 번 사용할 수 없게 합니다 |
| Anchor | 묶음의 증명이 참조하는 노트 커밋먼트 트리의 루트 |
| Pallas and Vesta | Orchard의 기반이 되는 곡선 쌍입니다. Pallas는 키와 노트에, Vesta는 증명에 사용됩니다 |
| Sinsemilla | Halo 2 회로 내부에서 계산 비용이 낮은 해시 함수 |
| Spend-only | 자금은 나갈 수 있지만 들어올 수 없는 풀 |

## 자주 묻는 질문

사람들이 여전히 제 통합 주소로 결제할 수 있나요? 네. 수신자는 Orchard 프로토콜에 속하므로, NU6.3을 지원하는 지갑은 Orchard 수신자에 대한 결제를 Ironwood 풀로 보냅니다. 지갑은 동일한 수신 viewing key로 해당 결제를 찾습니다. 지갑을 최신 상태로 유지하세요.

자금이 Orchard에서 나갈 때 프라이버시에 영향이 있나요? Orchard에서 나가는 모든 이동은 자금이 어디로 가든 금액을 온체인에 표시합니다. 이 공개 금액을 턴스타일이 집계합니다. [ZIP 318](https://zips.z.cash/zip-0318)을 따르는 지갑은 자금을 고정 액면가의 노트로 나누고, 시간차를 두어 별도의 거래로 전송하므로 전체 잔액을 알아내기 어렵게 합니다. 송신자와 수신자는 계속 숨겨집니다. [턴스타일](../zcash-tech/the-turnstile)과 [Viewing Keys](../zcash-tech/viewing-keys)를 참조하세요.

Orchard에는 왜 트러스트 셋업이 필요하지 않나요? Sapling이 사용하는 Groth16에는 구조화된 참조 문자열이 필요합니다. 숨겨진 비밀이 들어 있는 매개변수 집합으로, 의식을 통해 이를 폐기해야 합니다. Halo 2는 이를 사용하지 않으므로 그런 비밀이 없습니다.

Orchard은 Halo 2와 같은 것인가요? 아닙니다. Orchard은 거래정보 보호 프로토콜로, 노트, 키, 주소와 이를 사용하는 규칙을 말합니다. Halo 2는 거래가 해당 규칙을 따른다는 것을 증명하기 위해 Orchard이 사용하는 증명 시스템입니다.

Orchard이 Sapling를 대체했나요? 완전히 대체한 것은 아닙니다. Sapling는 계속 작동하고 자금도 계속 받는 별도의 풀입니다. ZIP 224는 지갑이 사용자의 자금을 Orchard로 옮기도록 요청했습니다. NU6.3 이후로는 Ironwood가 그 역할을 맡습니다.

## 이해도 확인

블록 탐색기에 Orchard 묶음에 작업이 4개 포함된 거래가 표시됩니다. 송신자가 4명에게 결제한 것일까요?

<details>
<summary>정답</summary>

반드시 그렇지는 않습니다. 각 작업은 더미일 수도 있는 사용 하나와 더미일 수도 있는 출력 하나를 짝지으며, 지갑은 묶음에 더미 노트를 채워 넣습니다. 작업이 4개여도 실제 결제 1건과 거스름돈일 수 있고, 나머지는 패딩일 수 있습니다. 하나의 Halo 2 증명이 네 작업 모두를 다루며, 금액과 수신자는 암호화된 상태로 유지됩니다.
</details>

### 자료

- [ZIP 224: Orchard Shielded Protocol](https://zips.z.cash/zip-0224)
- [ZIP 225: 버전 5 거래 형식](https://zips.z.cash/zip-0225)
- [ZIP 316: 통합 주소와 통합 viewing key](https://zips.z.cash/zip-0316)
- [ZIP 32: 거래정보 보호 계층 결정적 지갑](https://zips.z.cash/zip-0032)
- [ZIP 229: 버전 6 거래 형식](https://zips.z.cash/zip-0229). “”Orchard 프로토콜””, “”Orchard 풀””, “”Ironwood 풀””을 정의합니다
- [ZIP 2006: Orchard 풀로의 이체 제한](https://zips.z.cash/zip-2006)
- [ZIP 326: NU6.3이 지갑에 미치는 영향](https://zips.z.cash/zip-0326)
- [Zcash 프로토콜 명세](https://zips.z.cash/protocol/protocol.pdf)
- [Orchard 책(설계 노트)](https://zcash.github.io/orchard/)
- [Halo 2 책](https://zcash.github.io/halo2/)

### 함께 보기

- [거래정보 보호 구역](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [턴스타일](../zcash-tech/the-turnstile)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [Zcash 주소 시각화](../guides/visualizing-zcash-addresses)

---

## 관련 페이지

- [Sapling](./Sapling.md) — 거래정보 보호 프로토콜 Orchard의 모델이 된 프로토콜
- [NU5](./NU5.md) — Orchard을 활성화한 업그레이드
- [Halo](./Halo.md) — Orchard 증명의 기반이 되는 증명 시스템
- [Ironwood](./Ironwood.md) — 현재 Orchard 프로토콜이 작동하는 풀
- [거래정보 보호 결제 감지](./Detecting_Shielded_Payments.md) — 실제 환경에서의 시험 복호화와 다양화 주소
