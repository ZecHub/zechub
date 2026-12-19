<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys

거래정보 보호 주소를 사용하면 Zcash 블록체인에 가능한 한 적은 정보를 공개하면서 거래할 수 있습니다. 그렇다면 보유 자산이나 보낸 자산을 특정 상대방에게 보여줘야 할 때는 어떻게 해야 할까요? viewing key는 자산을 사용할 권한을 주지 않고 읽기 권한만 부여합니다. Sprout에도 viewing key가 있었지만, Sapling에서는 받은 노트가 사용되었는지 감지하는 기능 등이 추가되었습니다. [ZIP 310](https://zips.z.cash/zip-0310)은 Sapling viewing key의 보안 속성을 설명하는 정보 제공용 초안이지, viewing key를 도입한 업그레이드는 아닙니다.

viewing key는 선택적 공개를 위한 도구입니다. 누가 무엇을 볼지 직접 정할 수 있으며, 이를 위해 자산 사용 권한을 넘길 필요가 없습니다.

## 요약

- viewing key는 거래정보 보호 계정에 **읽기 전용**으로 접근할 수 있게 합니다. 보유자는 거래 내역을 볼 수 있지만 자산을 사용할 수는 없습니다.
- 전체 키(UFVK)는 들어오고 나가는 거래를 보여줍니다. 수신 키(UIVK)는 들어오는 거래만 보여줍니다.
- 한 번 공유한 키는 회수할 수 없습니다. 질문에 답하는 데 필요한 범위만 포함된 키를 공유하세요.
- [Zallet](https://github.com/zcash/zallet)(v0.1.0-beta.2 이상)에서는 키를 내보내고 가져올 수 있으며, Zkool 같은 지갑에서 보기 전용 계정을 사용할 수 있습니다. 현재 지원 현황은 [지갑](/using-zcash/wallets) 페이지를 참조하세요.

---

## viewing key는 왜 사용하나요?

Electric Coin Company가 이 주제에 관해 정리한 내용에는 가장 흔히 발생하는 상황들이 설명되어 있으며, 오늘날에도 여전히 자주 볼 수 있는 사례입니다.

- **입금을 확인하는 거래소.** 거래소는 인터넷에 연결된 탐지 노드에 수신 viewing key를 불러와 고객이 거래정보 보호 주소로 입금했는지 확인할 수 있습니다. 반면 spending key는 네트워크에 연결되지 않는 하드웨어에 보관합니다.
- **보유 자산을 입증하는 수탁 기관.** 수탁 기관은 각 거래정보 보호 주소의 전체 viewing key를 감사인에게 전달합니다. 감사인은 해당 주소의 잔액과 입출금 내역을 확인할 수 있지만, 그 밖의 작업은 할 수 없습니다.
- **거래 상대방에 대한 실사.** 거래소가 강화된 실사의 일환으로 고객의 거래정보 보호 거래 내역을 검토해야 하는 경우, 자금을 직접 요구하는 대신 viewing key를 요청할 수 있습니다.

## viewing key로 공개되는 정보와 공개되지 않는 정보

키 종류는 하나가 아니며, 어떤 키를 사용하느냐에 따라 공개되는 정보의 범위가 달라집니다.

| 키 | 접두사 | 권한 |
|---|---|---|
| 통합 전체 viewing key(UFVK) | `uview…` | 계정의 모든 풀에서 들어오고 **나가는** 거래를 확인할 수 있습니다 |
| 통합 수신 viewing key(UIVK) | `uivk…` | 계정의 모든 풀에서 들어오는 거래만 확인할 수 있습니다 |
| Sapling 확장 전체 viewing key | `zxviews…` | 키가 가리키는 주소의 들어오고 나가는 Sapling 활동을 확인할 수 있습니다 |

이 키들은 어느 것도 자산을 사용할 수 없습니다. 중요한 점에서 이 키들은 모두 영구적입니다. 한 번 전달한 키는 회수할 수 없으며, 상대방이 보유하지 않은 키를 사용하는 계정으로 자금을 옮겨야만 그 효력이 사라집니다.

무언가를 공유하기 전에 알아둘 만한 공개 범위의 함정이 하나 있습니다.

**수신 키가 좁은 범위만 보여준다는 뜻은 아닙니다.** 통합 수신 viewing key는 요청받은 특정 주소가 아니라 계정 전체를 대상으로 합니다. 따라서 단일 Sapling 주소의 UIVK를 내보내도 해당 계정의 모든 풀에서 들어오는 거래를 볼 수 있어 주소 하나에 해당하는 정보보다 더 많은 정보가 공개됩니다. [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html)에도 이 점이 명시되어 있습니다.

## Ironwood 이후의 viewing key

NU6.3에서는 Ironwood 거래정보 보호 구역을 도입하고 Orchard 풀을 자산 사용 전용으로 바꾸었으므로, 시간이 지나면서 자금이 한쪽에서 다른 쪽으로 이동합니다. 업그레이드 자체에 대한 내용은 [Ironwood](/zcash-tech/ironwood) 및 [턴스타일](/zcash-tech/the-turnstile)을 참조하세요.

**Ironwood 이전에 발급된 viewing key는 자금이 이동한 뒤에도 계속 작동합니다.** ZIP 326에 따르면 수신자와 이에 대응하는 수신 viewing key의 범위는 풀 하나가 아니라 Orchard *프로토콜* 전체입니다. 따라서 동일한 수신 viewing key로 Orchard 풀과 Ironwood 풀의 노트 암호문을 모두 시험 복호화할 수 있습니다. Zallet도 이를 같은 방식으로 구현하며, Ironwood 노트를 Orchard 형식으로 설명하고 계정의 Orchard viewing key를 사용해 Ironwood 노트 암호화 도메인에서 시험 복호화합니다.

키를 보유하거나 발급하는 사람이 알아야 할 결과는 다음과 같습니다.

1. **잔액이 풀 사이에서 이동하며, viewing key 보유자는 그 과정을 볼 수 있습니다.** [ZIP 318](https://zips.z.cash/zip-0318)에서는 마이그레이션을 일련의 작고 의도적으로 동일한 Orchard에서 Ironwood로의 거래로 규정합니다. 이 거래들은 무작위 일정에 따라 브로드캐스트되며, 각 거래는 Orchard 노트 하나를 사용하고 표준 액면가의 Ironwood 출력을 하나 생성합니다. viewing key를 사용해 감시하는 감사인은 보유 자산이 한 번에 이동하는 것이 아니라 시간이 지나면서 단계적으로 한 풀에서 다른 풀로 옮겨가는 것을 볼 수 있습니다. 지갑은 체인 데이터를 바탕으로 자신의 마이그레이션 진행 상황을 재구성할 수 있습니다.
2. **각 마이그레이션 단계에서는 이동하는 금액이 공개됩니다.** 이는 턴스타일(turnstile)을 통과할 때 필연적으로 발생하며, 마이그레이션을 감사할 수 있게 하는 요소입니다. 잔액을 표준 액면가로 나누면 단일 거래에서 Orchard 풀 잔액 전체가 공개되는 일은 없습니다.
3. **Ironwood 이후 생성된 계정은 키를 다른 방식으로 파생할 수 있습니다.** [ZIP 2005](https://zips.z.cash/zip-2005)(Ironwood Quantum Recoverability)에서는 수신 키, 발신 키, 다이버시파이어 키의 파생 방식을 바꾸는 `use_qsk` 플래그를 추가하므로 `use_qsk = true` 키는 실제로 서로 다른 키입니다. 이 플래그는 노트가 양자 복구 가능한지 여부를 결정하지 않습니다. Ironwood 풀의 노트는 모두 양자 복구가 가능하지만, Orchard 풀의 노트는 그렇지 않습니다. 시드에서 지갑을 복원할 때는 이 값을 알 수 없으므로 두 방식을 모두 시도해야 합니다. ZIP 326에서는 계정 내 플래그가 모두 동일해야 한다고 규정하고, Mainnet에서 NU6.3이 활성화되기 전에는 `use_qsk = true` 키를 생성하지 못하도록 합니다. 따라서 Ironwood 이전부터 존재한 계정에서 내보낸 키는 `use_qsk = false` 키이며, 해당 계정에서 계속 올바르게 작동합니다. 한 계정에서 내보낸 키가 다른 계정도 나타낸다고 가정하지 마세요.

## viewing key와 하드웨어 지갑

콜드 서명도 같은 분리 방식으로 작동합니다. 하드웨어 지갑은 viewing key(UFVK 또는 Orchard의 Ledger FVK)를 동반 앱으로 내보내며, 앱은 이 키를 사용해 계정을 감시하고 거래를 준비합니다. spending key는 기기에 남아 있습니다. 동반 앱은 거래정보 보호 거래 활동을 모두 볼 수 있으므로, 다른 키 보유자와 마찬가지로 신중하게 다루세요. [거래정보 보호 콜드 서명](/zcash-tech/shielded-cold-signing)을 참조하세요.

## viewing key 내보내기

### Zallet

[Zallet](https://github.com/zcash/zallet)는 zcashd 안에 포함된 지갑을 대체한 풀 노드 지갑입니다. viewing key 내보내기와 가져오기 기능은 **v0.1.0-beta.2(2026년 7월 28일)**에 추가되었으므로 먼저 버전을 확인하세요. 이전 버전에는 이러한 메서드가 없습니다. 메서드 이름 뒤에 오는 모든 인수는 올바른 JSON 형식이어야 하며, 문자열 값에는 큰따옴표를 붙여야 합니다. 일반적인 명령어 형식은 [Zallet 빠른 참조 가이드](/using-zcash/zallet-quick-reference-guide)를 참조하세요.

지갑에 있는 항목을 나열합니다.

```bash
zallet rpc listaddresses
```

통합 주소를 전달해 계정의 통합 전체 viewing key를 내보냅니다.

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

대신 선택적 `ivk` 인수를 사용해 계정의 통합 수신 viewing key를 내보냅니다.

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

Sapling 주소를 전달하면 해당 계정의 Sapling 확장 전체 viewing key(`zxviews…`)를 반환합니다. 이는 이전 zcashd 동작과 일치합니다. 문서에 명시된 제한 사항은 2가지입니다. Sprout 주소는 거부되며, 보기 전용으로 가져온 계정에서는 Sapling 확장 전체 viewing key를 내보낼 수 없습니다. 지갑이 해당 키를 재구성할 수 없기 때문입니다. 가져온 보기 전용 계정에서도 `ivk` 형식은 사용할 수 있습니다.

### 자체 인터페이스에서 viewing key를 내보내는 지갑

[지갑](/using-zcash/wallets) 페이지에서 각 지갑의 viewing key 지원 여부와 Ironwood 준비 상태를 확인할 수 있습니다. 작성 시점에 viewing key 지원과 **Ironwood: 준비 완료**를 모두 표시한 지갑은 ZODL, Zingo!, Zkool, Cake, Zallet, zecd, Nozy입니다. 준비 상태는 바뀔 수 있으므로 특정 지갑을 사용하기 전에 이 페이지에서 최신 정보를 확인하세요.

## viewing key를 보기 전용 계정으로 가져오기

### Zkool

[Zkool](https://github.com/hhanh00/zkool2)는 통합 키와 레거시 키를 모두 지원하므로 여기서 가장 유연하게 사용할 수 있는 선택지입니다. README에는 **통합 viewing key** 또는 **Sapling 확장 viewing key**로 보기 전용 계정을 만드는 방법과 zcashd에서 내보낸 레거시 거래정보 보호 확장 키를 사용하는 방법이 설명되어 있습니다. 새 계정을 추가하고 보기 전용 옵션을 선택한 다음 `uview…` 키나 `zxviews…` 키를 붙여 넣으세요. 그러면 계정이 동기화되어 자산 사용 권한 없이 잔액과 거래 내역을 표시합니다.

Ironwood 프로토콜 지원과 Orchard에서 Ironwood으로의 마이그레이션은 Zkool 6.24.0(2026년 7월 20일)에 적용되었으며, 6.26.1(2026년 8월 2일)에서는 멤풀의 Ironwood 거래 감지 문제가 수정되었습니다. Mainnet에서 NU7이 활성화되었으므로(블록 3,543,405), [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0)(2026년 10월 25일) 이상을 실행하세요. NU7 Mainnet 활성화 높이([zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388))를 반영해 빌드된 첫 Zkool 릴리스입니다.

6.35.0에서는 **통합 수신 viewing key**도 사용할 수 있습니다. 키 입력란에 `uivk…` 키를 붙여 넣으면 Zkool에서 수신 전용 계정을 만듭니다. 원래 계정이 받은 거래와 메모는 표시하지만 보낸 거래는 표시하지 않습니다([zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)). 수신 키로는 자산 사용 내역을 볼 수 없으므로 계정 잔액은 남은 잔액이 아니라 수신한 총액이며, 해당 계정에서 자산을 사용할 수도 없습니다. Zkool에서는 계정의 UIVK도 내보낼 수 있습니다([zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)).

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

두 번째 인수는 재스캔 정책이며 `"whenkeyisnew"`(기본값), `"yes"` 또는 `"no"`을 사용할 수 있습니다. 세 번째 인수는 재스캔을 시작할 블록 높이입니다. Zallet는 키를 보기 전용 계정으로 가져와 자산 사용 권한 없이 해당 주소의 수신 및 발신 거래를 추적합니다.

**Zallet에서는 Sapling 확장 전체 viewing key만 가져올 수 있습니다.** `uview…` 통합 전체 viewing key는 내보낼 수는 있지만 가져올 수 없습니다. 통합 계정 전체에 대한 읽기 권한을 공유하려면 Zallet에서 UFVK를 내보내고 Zkool처럼 통합 키를 지원하는 지갑으로 가져오세요.

가져온 키를 거래 ID, 수수료, 메모가 포함된 전체 거래 내역 파일로 만드는 방법은 [Viewing Key](/guides/viewing-key-transaction-export)에서 거래 내역 내보내기를 참조하세요.

## 바뀐 점과 더 이상 찾지 않아도 되는 기능

이 페이지의 이전 버전이나 번역본을 참고하셨다면, 다음 3가지 방법은 더 이상 작동하지 않습니다.

- **`zcash-cli z_exportviewingkey` 및 `z_importviewingkey`.** zcashd는 2026년 7월 18일 지원 종료와 함께 중단되어 더 이상 실행되지 않습니다. Zallet의 이름이 같은 메서드가 이를 대체합니다. [마이그레이션 안내](/guides/migration-guide-zcashd-to-zebrad-zallet)를 참조하세요.
- **Ywallet 안내서.** Ywallet는 업데이트가 중단되었으며, 같은 종류의 키를 지원하는 Zkool가 이를 대체했습니다. 지갑 페이지에는 Ywallet의 상태가 **Ironwood: 준비되지 않음**으로 표시되어 있으므로 대신 Zkool를 안내하세요.
- **zcashblockexplorer.com/vk.** 이 서비스는 인증서가 유효하지 않은 HTTP 503 오류를 반환하며, 대체 서비스 없이 종료되었습니다. 웹사이트에 viewing key를 붙여 넣으면 해당 사이트 운영자에게 전체 거래 내역을 넘기는 셈입니다. 이전 페이지에 소개된 3가지 방법 중에서도 이 방법이 가장 취약했습니다. 대신 직접 운영하는 지갑으로 키를 가져오세요.

## 시각 자료 / 비유

### 감사인이 들여다보는 창

거래정보 보호 계정을 은행의 대여금고실이라고 생각해 보세요.

- **spending key**는 방 열쇠입니다. 이 키를 가진 사람은 상자를 열고 안에 든 것을 꺼낼 수 있습니다.
- **viewing key**는 감사인이 그 방을 들여다보는 창입니다. 감사인은 상자가 들어오고 나가는 모습을 지켜보고, 라벨을 읽고, 장부를 작성할 수 있습니다. 하지만 창에는 손잡이가 없으므로 들여다보는 사람이 방 안의 물건을 옮길 수는 없습니다.

### 창으로 볼 수 없는 것

이 창은 방 안쪽을 향하고 있으며 바깥세상을 향하지 않습니다. 감시 대상 계정의 거래정보 보호 거래 활동을 보여줄 뿐, 감시자가 블록체인 전체를 관찰할 수 있게 하거나 해당 계정의 활동을 다른 사람의 비거래정보 보호 거래 내역과 연관 지을 수 있게 하지는 않습니다. 또한 창은 계정 단위로 설치되므로, 보관함 하나, 즉 주소 하나만 볼 수 있는 작은 구멍을 내주더라도 상대방에게는 방 전체의 수신 내역이 보입니다. 바로 이런 이유로 필요한 범위가 가장 좁은 키를 사용해야 합니다.

## 자세히 알아보기

### 시험 복호화: viewing key는 어떻게 작동하나요?

모든 거래정보 보호 거래는 노트의 평문을 받는 사람에게 맞춰 암호화합니다. viewing key를 보유한 지갑은 **시험 복호화**를 수행합니다. 체인에서 발견한 각 거래의 노트 암호문을 해당 키로 복호화하려고 시도합니다. 복호화에 성공하면 노트의 금액, 수신자의 다이버시파이어, 메모를 확인할 수 있습니다. 키 합의라는 비용이 큰 단계가 노트가 해당 지갑의 것인지 판별하기 전에 수행되므로 실패한 시도에도 성공한 시도와 비슷한 비용이 듭니다. 따라서 지갑이 감시하는 키가 늘어날수록 검색 비용도 증가합니다([거래정보 보호 결제 감지](Detecting_Shielded_Payments.md) 참조). 이 때문에 동일한 수신 viewing key가 Orchard 풀과 Ironwood 풀 모두에서 계속 작동합니다. [ZIP 326](https://zips.z.cash/zip-0326)에서는 수신자의 범위를 Orchard *프로토콜* 전체로 지정하므로 Ironwood 노트 암호문은 Orchard 형식이며, 계정의 Orchard viewing key로 Ironwood 노트 암호화 도메인에서 시험 복호화됩니다.

### 전체 키와 수신 키: 파생 방식에 따른 차이

**전체** viewing key는 발신 viewing 기능을 파생할 수 있습니다. 이 기능을 통해 감사인은 거래를 복호화한 뒤 전송의 *발신자* 측 정보를 재구성할 수 있습니다. 반면 **수신** viewing key는 의도적으로 그 범위에 미치지 않습니다. 수신 노트를 감지하고 복호화할 수 있지만, 발신 거래와의 연결을 재구성할 수는 없습니다. 두 기능 간 파생은 단방향입니다. 수신 키는 전체 키에서 파생되며 그 반대는 불가능합니다. 따라서 “수신 전용”은 단순한 약속이 아니라 실제로 권한이 축소된 키입니다. `use_qsk` 플래그는 [ZIP 2005](https://zips.z.cash/zip-2005)에서 파생 방식 자체를 바꾸므로 `use_qsk = true` 키는 기존 키의 변형이 아니라 서로 다른 키 계열입니다.

## 실제 활용

- **거래소 및 결제 지원 서비스:** 계정의 수신 viewing key(전체 범위를 보려면 UFVK)를 탐지 노드에 불러와 고객 입금을 자동으로 대조하세요. 투명 주소를 사용하는 것과 같은 방식이지만, 고객의 spending key는 콜드 스토리지를 벗어나지 않습니다.
- **감사 및 보유금 증명:** 전체 viewing key를 사용하면 “믿어 달라”는 말 대신 “직접 검증해 보라”고 할 수 있습니다. 감시 대상 계정의 잔액과 전체 거래 내역을 확인할 수 있으며, 자산을 건드릴 권한은 전혀 없습니다. 단일 결제에 대한 일회성 증명에는 [결제 정보 공개](/zcash-tech/payment-disclosures)를 함께 사용하세요.
- **실사:** 관계와 관련된 계정의 키를 거래 상대방에게 제공하세요. 지갑 전체의 키를 넘기지 마세요. 관계가 끝나면 해당 계정을 변경하세요.
- **도구 선택:** Zallet에서는 UFVK를 내보내고 Sapling 확장 전체 viewing key를 가져옵니다. Zkool에서는 통합 키와 레거시 키를 보기 전용 계정으로 사용할 수 있습니다. 지갑을 표준으로 채택하기 전에 [지갑](/using-zcash/wallets) 페이지에서 최신 Ironwood 준비 상태표를 확인하세요.
- **정보 공개의 비용은 영구적입니다:** 키를 보유한 사람이 늘어날 때마다 닫을 수 없는 영구적인 프라이버시 신용 한도가 생깁니다. 관계마다 별도의 키를 발급하고, 키의 범위를 계정 하나로 제한하며, 누가 무엇을 보유하는지 기록하세요.

## 흔히 하는 실수

| 흔한 오해 | 실제로는 |
| --- | --- |
| “viewing key가 유출되면 자금을 사용할 수 있다.” | 그렇지 않습니다. viewing key에는 자산 사용 권한이 없으므로, 유출로 발생하는 최악의 결과는 거래 내역이 공개되는 것입니다. |
| “나중에 viewing key를 취소할 수 있다.” | 불가능합니다. 한 번 전달한 키는 상대방이 보유하지 않은 키를 사용하는 계정으로 자금을 옮길 때까지 작동합니다. |
| “주소 하나의 UIVK를 내보내면 그 주소만 보인다.” | viewing key의 범위는 계정 전체입니다. UIVK는 해당 계정의 모든 풀에서 들어오는 거래를 보여줍니다. |
| “`zcash-cli z_exportviewingkey`은 아직 작동한다.” | 아닙니다. zcashd는 2026년 7월 18일 지원 종료와 함께 중단되었습니다. 대신 Zallet의 `z_exportviewingkey` / `z_importviewingkey`를 사용하세요. |
| “웹 도구에 viewing key를 붙여 넣어도 읽기 전용이라 안전하다.” | 읽기 전용이라도 사이트 운영자에게 해당 계정의 전체 거래 내역을 넘기는 것입니다. 직접 운영하는 지갑으로 키를 가져오세요. |
| “Zallet에서는 Zallet가 내보낼 수 있는 viewing key를 모두 가져올 수 있다.” | 아닙니다. Zallet에서는 Sapling 확장 전체 viewing key만 가져올 수 있습니다. 통합 `uview…` 키는 Zkool처럼 통합 키를 지원하는 지갑에 가져와야 합니다. |

## 관련 페이지

- [결제 정보 공개](/zcash-tech/payment-disclosures) — 계정에 지속적으로 접근할 권한을 주지 않고 결제 1건의 선택된 정보를 증명하는 방법
- [통합 주소](/zcash-tech/unified-addresses) — viewing key 수신자를 포함하는 주소 계층
- [Ironwood](/zcash-tech/ironwood) — Orchard이 자금을 이동하는 NU6.3 거래정보 보호 구역
- [턴스타일](/zcash-tech/the-turnstile) — viewing key 보유자가 확인할 수 있는 Orchard에서 Ironwood으로의 마이그레이션 방식
- [거래정보 보호 콜드 서명](/zcash-tech/shielded-cold-signing) — 하드웨어 지갑에서 viewing key를 공유하면서 spending key를 보관하는 방법
- [지갑](/using-zcash/wallets) — 지갑 전체 목록과 viewing key 지원 및 Ironwood 준비 상태
- [Viewing Key](/guides/viewing-key-transaction-export)에서 거래 내역 내보내기 — 가져온 키를 전체 거래 ID/수수료/메모 내역 파일로 변환하는 방법

## 참고 자료

필요할 때만 viewing key를 사용하고, 질문에 답하는 데 필요한 범위가 가장 좁은 키를 사용하세요.

- [결제 정보 공개](/zcash-tech/payment-disclosures) - 계정에 지속적으로 접근할 권한을 주지 않고 결제 1건의 선택된 정보를 증명하는 방법
- [ZIP 326: NU6.3이 지갑에 미치는 영향](https://zips.z.cash/zip-0326) — Orchard 풀과 Ironwood 풀에서 viewing key가 작동하는 방식
- [ZIP 318: Orchard에서 Ironwood으로의 마이그레이션](https://zips.z.cash/zip-0318) — 지갑이 자체 Orchard 자금을 이동하는 방식과 viewing key로 감지할 수 있는 정보
- [ZIP 310](https://zips.z.cash/zip-0310) — viewing key 사양
- [Zallet 변경 기록](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — 각 릴리스에서 추가된 RPC 메서드
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — 지원하는 계정 및 키 유형
- [ECC, viewing key 설명](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC, 선택적 공개와 viewing key](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC, Zcash Viewing Key 영상 발표](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
