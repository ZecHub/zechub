<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Overwinter

> Overwinter은(는) 2018년 6월 26일(UTC), 블록 347,500에서 Zcash 메인넷에 출시되었습니다.

## 요약

* Overwinter은(는) 2018년 6월 26일(UTC) 블록(block) 347,500에서 활성화된 최초의 Zcash 네트워크 업그레이드입니다.
* 거래정보 보호 기능은 추가하지 않았습니다. 이후의 모든 업그레이드를 안전하게 배포할 수 있도록 하는 것이 목적이었습니다.
* 네트워크 업그레이드 메커니즘(Network Upgrade Mechanism, ZIP 200)은 각 업그레이드에 합의 브랜치 ID와 활성화 높이를 부여합니다.
* 양방향 재사용 방지(Two-way replay protection, ZIP 143)는 각 서명(signature)을 하나의 브랜치에 연결하므로, 거래(transaction)를 다른 브랜치에서 재사용할 수 없습니다.
* 거래 만료(Transaction expiry, ZIP 203)는 설정된 높이까지 채굴되지 않은 거래를 메모리 풀(mempool)에서 제거합니다.

## 핵심 설명

이 페이지에서 알아볼 내용: Zcash이(가) 자체 규칙을 안전하게 변경하는 방법을 어떻게 익혔는지, 그리고 이 기반 작업 덕분에 Sapling을(를) 시작으로 이후의 모든 업그레이드가 어떻게 가능해졌는지 살펴봅니다.

Overwinter은 네트워크가 출시된 후 처음 이루어진 Zcash [네트워크 업그레이드(network upgrade)](../start-here/network-upgrades)입니다. 이는 여러 Zcash 개선 제안서(Improvement Proposals)에 정의되어 있습니다: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203) 및 [ZIP 143](https://zips.z.cash/zip-0143)입니다. Overwinter은 새로운 거래정보 보호 기능을 추가하지 않았습니다. 대신 향후 업그레이드를 안전하게 제공할 수 있도록 프로토콜을 강화했습니다. 이 업그레이드는 공식 Zcash 업그레이드 페이지의 [Electric Coin Company](../zcash-organizations/electric-coin-company)에 문서화되어 있습니다.

이것이 중요한 이유입니다. 운영 중인 블록체인의 규칙을 변경하는 것은 위험합니다. 잘못 처리하면 네트워크의 두 버전이 서로 불일치할 수 있으며, 한 체인을 위해 만들어진 거래가 다른 체인에 복제될 수 있습니다. Overwinter 이전에는 Zcash에 규칙 변경을 조율할 표준화된 리플레이 안전(replay-safe) 방식이 없었습니다. Overwinter이 이를 해결했습니다. Zcash에 업그레이드를 위한 공식 절차와, 그에 못지않게 중요한 양방향 리플레이 보호(two-way replay protection)를 제공하여 한 규칙 집합에서 유효한 거래가 다른 규칙 집합에서 재실행될 수 없도록 했습니다. 이러한 기반 덕분에 Sapling 및 그 이후의 모든 업그레이드를 원활하게 활성화할 수 있었습니다.

![Before and after Overwinter: before, no standard upgrade path and no replay protection. After, a network upgrade mechanism with two-way replay protection and safe future upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### 업그레이드 메커니즘

Overwinter는 [ZIP 200](https://zips.z.cash/zip-0200)에서 정의된 네트워크 업그레이드 메커니즘(Network Upgrade Mechanism)을 도입했습니다. 이제 모든 업그레이드는 두 가지를 정의합니다. 즉, 현재 규칙 집합의 이름을 지정하는 합의 브랜치 ID(consensus branch ID)와 새 규칙이 적용되는 블록(block)인 활성화 높이(activation height)입니다. 이를 통해 Zcash 소프트웨어를 실행하는 모든 사람은 전환 전에 업데이트할 수 있는 명확한 기간을 확보할 수 있습니다.

Overwinter 자체는 메인넷의 블록 347,500에서 활성화되었습니다.

[ZIP 201](https://zips.z.cash/zip-0201)은(는) 업그레이드 전후에 노드가 서로를 어떻게 처리하는지 규정합니다. 활성화 전에는 노드가 같은 버전을 실행하는 피어에 우선 연결됩니다. 활성화 시점에는 노드가 다른 합의 브랜치에 속한 피어와의 연결을 끊습니다. 따라서 네트워크가 혼란을 겪는 대신 새 규칙에 따라 깔끔하게 분기됩니다.

### 리플레이 방지

리플레이(replay)란 누군가 한 체인에서 유효했던 거래를 가져와 다른 체인에서 다시 전파하는 것입니다. Overwinter는 [ZIP 143](https://zips.z.cash/zip-0143)에 정의된 새로운 서명 체계(signature scheme)로 이를 차단합니다. 지갑이 거래에 서명할 때, 이제 서명은 현재 체인의 합의 브랜치 ID(consensus branch ID)에 결속됩니다. 한 브랜치용으로 서명된 거래는 어느 방향에서든 다른 브랜치에서는 유효하지 않습니다. 이것이 양방향 리플레이 방지(two-way replay protection)의 의미입니다.

이 방식은 [ZIP 202](https://zips.z.cash/zip-0202)에서 도입된 새 버전 3 거래(transaction) 형식(format)과 긴밀히 연동되며, 때로 Overwintered 형식이라고도 합니다. 이 형식에는 거래가 어떤 합의(consensus) 규칙 집합에 속하는지 명확히 알려 주는 fOverwintered 플래그와 버전 그룹 ID가 추가됩니다. 부수적으로, 새 서명(signature) 방식은 투명(transparent) 거래의 검증 속도도 향상했습니다.

![How replay protection works: a wallet signs a transaction that commits to the current consensus branch id, so the transaction cannot be replayed on any other branch](/content-images/overwinter-replay-flow-754ec8578a.webp)

### 거래 만료

[ZIP 203](https://zips.z.cash/zip-0203)은(는) 거래 만료 기능을 추가했습니다. 이제 거래에 만료 블록 높이를 설정할 수 있습니다. 해당 높이까지 채굴되지 않으면 노드는 확인되지 않은 거래가 대기하는 공간인 멤풀에서 해당 거래를 제거합니다. 이전에는 거래가 오랫동안 미확인 상태로 남아 있을 수 있었습니다. 만료 기능을 사용하면 정체된 거래가 결국 자동으로 정리되므로 불확실성이 줄고, 멤풀이 오래된 미채굴 거래로 가득 차는 것을 막을 수 있습니다.

### 적용 위치

Overwinter은(는) 2016년 10월 메인넷 출시 이후 첫 번째 Zcash 네트워크 업그레이드였으며, 의도적으로 Sapling보다 먼저 배포되었습니다. 이 업그레이드의 목적은 기능 추가가 아니라 기반 시설을 마련하는 것이었습니다. 업그레이드 메커니즘과 재전송 방지 장치를 먼저 도입함으로써 이후의 모든 업그레이드(Sapling, Blossom, Heartwood, Canopy, NU5 및 그 이후의 업그레이드)가 안전하게 활성화될 수 있는 경로를 마련했습니다.

![Timeline from the October 2016 Sprout launch, through the 2016 to 2018 stretch with no upgrade framework, to Overwinter in June 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## 시각 자료 / 비유

Overwinter은(는) 철도가 새 시간표로 전환하는 방식처럼 작동합니다. 모두가 전환 시점인 활성화 높이(activation height)와 새 시간표의 이름인 합의 브랜치 ID(consensus branch ID)를 미리 알게 됩니다.

모든 표에는 구매 당시의 시간표가 찍혀 있습니다. 이전 시간표용 표는 새 시간표에서 쓸모없고, 새 시간표용 표는 이전 시간표에서 쓸모없습니다(양방향 재전송 방지(two-way replay protection)). 각 표에는 마지막 유효일도 표시되어 있으므로, 사용하지 않은 표가 영원히 유효한 상태로 남아 있지는 않습니다(거래 만료(transaction expiry)).

## 흔히 하는 실수

- **Overwinter가 Sapling 또는 거래정보 보호 주소(shielded addresses)를 추가했다고 생각하는 경우.** 거래정보 보호 기능은 전혀 추가하지 않았습니다. Sapling는 그로부터 4개월 뒤에 추가되었습니다.
- **재생 방지(replay protection)가 한 방향으로만 작동한다고 생각하는 경우.** 서명(signature)은 현재 합의(consensus) 브랜치 ID에 암호학적으로 결부되므로, 양방향 모두에서 다른 모든 브랜치에서는 무효입니다.
- **6월 25일과 6월 26일을 서로 다른 두 사건으로 취급하는 경우.** 활성화는 2018년 6월 26일 01:37 UTC에 이루어졌으며, 많은 서구 시간대의 현지 시각으로는 6월 25일이었습니다.
- **정체된 거래가 메모리 풀(mempool)에서 영원히 대기할 것이라고 예상하는 경우.** 만료 높이(expiry height)가 지나면 노드(nodes)가 해당 거래를 제거합니다.
- **오늘 Overwinter에 대해 무언가 조치해야 한다고 생각하는 경우.** 현재 사용되는 모든 Zcash 지갑과 노드는 이미 해당 규칙을 따릅니다.

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| Network upgrade (NU) | 정해진 블록 높이에서 활성화되는 Zcash의 합의 규칙 변경 |
| Consensus branch id | 현재 합의 규칙 집합을 식별하는 짧은 이름 |
| Activation height | 네트워크 업그레이드의 새 규칙이 적용되는 블록 |
| Replay protection | 한 체인에서 유효한 거래를 다른 체인에서 재사용하지 못하게 하는 규칙 |
| Mempool | 네트워크에 전파되었지만 아직 블록에 채굴되지 않은 거래의 풀 |
| Transaction expiry | 미채굴 거래가 제거되는 기준이 되는 만료 블록 높이 |

## 자주 묻는 질문

Overwinter은(는) 제 ZEC 또는 프라이버시를 바꾸었나요? 아닙니다. Overwinter은(는) 새로운 기능을 추가하지 않았으며 거래정보 보호 거래에도 영향을 주지 않았습니다. 안전한 향후 업그레이드를 위한 기반 작업이었습니다. 보유 자금과 프라이버시에는 아무런 영향이 없었습니다.

Overwinter은(는) Sapling 또는 거래정보 보호 주소를 추가했나요? 아닙니다. Overwinter은(는) 거래정보 보호 기능을 추가하지 않았습니다. Sapling을(를) 나중에 안전하게 활성화할 수 있도록 기반을 마련했습니다.

합의 브랜치 ID(consensus branch ID)란 무엇인가요? 이는 현재 규칙 집합의 이름을 나타내는 짧은 라벨입니다. 거래는 서명될 때 이에 커밋되며, 이것이 Zcash에 리플레이 방지 기능을 부여합니다.

어떤 자료에는 6월 25일, 다른 자료에는 6월 26일이라고 되어 있는 이유는 무엇인가요? Overwinter은(는) 2018년 6월 26일 01:37 UTC에 활성화되었습니다. UTC 기준 자정을 조금 지난 시각이므로, 많은 서구 시간대에서는 현지 시각이 아직 6월 25일이었습니다. 같은 블록, 같은 순간을 가리킵니다.

거래 만료는 어떤 점에서 유용한가요? 채굴되지 않은 거래가 영원히 남아 있지 않도록 합니다. 만료 높이가 지나면 노드가 해당 거래를 제거하므로, 정체된 결제가 어떻게 될지 몰라 기다릴 필요가 없습니다.

해야 할 일이 있나요? 아니요. Overwinter는 2018년에 활성화되었습니다. 현재 사용 중인 모든 Zcash 지갑 또는 노드는 이미 이 규칙을 따릅니다.

## 이해도 확인

Overwinter은(는) 거래정보 보호 기능을 추가하지 않았습니다. 그렇다면 왜 Zcash 역사상 가장 중요한 업그레이드 중 하나로 여겨질까요?

<details>
<summary>답변</summary>

이후의 모든 업그레이드가 의존하는 기반 장치를 마련했기 때문입니다. Overwinter은(는) 네트워크 업그레이드 메커니즘과 양방향 재전송 방지를 도입해 Zcash이(가) 합의 규칙을 안전하게 변경할 수 있는 표준적인 방법을 제공했습니다. 이러한 기반 작업이 없었다면 Sapling과(와) 그 이후의 업그레이드는 문제없이 활성화될 수 없었을 것입니다.
</details>

### 참고 자료

[ZIP 200: 네트워크 업그레이드 메커니즘](https://zips.z.cash/zip-0200)

[ZIP 201: Overwinter](https://zips.z.cash/zip-0201)의 네트워크 피어 관리

[ZIP 202: Overwinter](https://zips.z.cash/zip-0202)의 버전 3 거래 형식

[ZIP 203: 거래 만료](https://zips.z.cash/zip-0203)

[ZIP 143: Overwinter](https://zips.z.cash/zip-0143)의 거래 서명 검증

[Overwinter 네트워크 업그레이드](https://z.cash/upgrade/overwinter/)

### 관련 항목

[Zcash 네트워크 업그레이드](../start-here/network-upgrades)

[거래정보 보호 구역](../using-zcash/shielded-pools)

[풀 노드](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[ZEC이란 무엇이며 Zcash](../start-here/what-is-zec-and-zcash)

## 관련 페이지

- [Sprout](/zcash-tech/sprout): Overwinter가 기반으로 삼은 최초 출시.
- [Sapling](/zcash-tech/sapling): Overwinter가 연 경로를 처음 사용한 업그레이드.
- [Zcash 네트워크 업그레이드](/start-here/network-upgrades): 순서대로 정리한 전체 업그레이드 목록.
- [거래](/using-zcash/transactions): Zcash 거래가 사용자에게 작동하는 방식.
- [풀 노드](/zcash-tech/full-nodes): 업그레이드 규칙을 적용하는 소프트웨어.

---

시리즈: [네트워크 업그레이드 색인](../start-here/network-upgrades) · 이전: [Sprout](../zcash-tech/sprout) · 다음: [Sapling](../zcash-tech/sapling)
