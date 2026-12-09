<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# 거래정보 보호 코인 보유자 투표

> 2026년 8월, Zcash는 Valar Group가 구축한 거래정보 보호 투표 프로토콜을 사용해 코인 보유자 투표를 진행했습니다. 투표는 암호화된 상태로 유지되고 최종 합계만 공개되었습니다.

이 문서에서 알게 될 내용: 보유한 ZEC의 양에 따라 투표 가중치를 부여하면서도 투표를 비공개로 유지하고 정확하게 집계하는 방법, 그리고 누구도 투표 내용이나 보유량을 알 수 없게 하는 방법입니다.

거래정보 보호 코인 보유자 투표에서는 Zcash 보유자가 거래정보 보호 ZEC를 사용해 생태계 관련 질문에 투표할 수 있습니다. 어느 누구도 개별 투표 내용이나 보유한 ZEC의 양을 알 수 없지만, 누구나 합계가 정확한지 검증할 수 있습니다. 이 투표는 Valar Group가 구축한 전용 투표 체인에서 실행되며, Zcash 메인넷과 분리되어 있어 실제 자금은 이동하지 않습니다. Zcash가 더 폭넓게 의사 결정을 내리는 방식은 [Zcash 자금 조달 및 거버넌스 개요](/zcash-community/zcash-governance)를 참조하세요. 이 페이지에서는 암호학적 투표 프로토콜만 다룹니다.

Zcash를 처음 접하시나요? [ZEC란 무엇이며 Zcash](/start-here/what-is-zec-and-zcash)인지, [거래정보 보호 구역](/using-zcash/shielded-pools), 그리고 [zk-SNARKs](/zcash-tech/zk-snarks)부터 살펴본 다음 이 페이지로 돌아오세요.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## 요약

<FaqGlance items='[{"label":"What it is","text":"A private, stake-weighted poll of shielded ZEC holders"},{"label":"Weight","text":"One Ironwood ZEC at the snapshot block equals one vote"},{"label":"Built by","text":"Valar Group, on a separate voting chain"},{"label":"NU7 poll","text":"NU7 scope poll, results published in September 2026"}]' />

## NU7 투표 결과

NU7 투표는 2026년 9월 14일에 종료되었습니다. [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings)에 따르면 약 240만 ZEC가 참여했습니다. 이는 스냅샷 시점에 자격을 갖춘 360만 ZEC의 약 3분의 2에 해당합니다. 이는 정족수인 1,000,000 ZEC를 훨씬 웃도는 수치입니다.

| 질문 | 결과 |
|---|---|
| 블록 시간 | 75초에서 25초로 줄이는 안을 99.9%가 지지했습니다 |
| 반감기 | 더 완만한 발행 곡선 대신 비트코인 방식의 반감기를 유지하는 안에 98.9%가 찬성했습니다 |
| 수수료 재발행(네트워크 지속 가능성 메커니즘) | 징수된 수수료의 재발행을 2031년 2월까지 연기하는 안에 96.6%가 찬성했습니다 |
| NU7 시기 | 약 99.3%가 가능한 한 빨리 NU7를 출시하는 안에 찬성했습니다. 9월 30일까지 준비되지 않은 기능은 제외하는 조건이었습니다 |
| Sprout | 투표자들은 Sprout 거래를 비활성화하는 안을 지지했습니다(비율은 공개되지 않았습니다) |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings)도 동일한 결과를 보도했으며, 자문 패널은 수수료 재발행을 더 일찍 시작하는 안을 선호했다고 언급했습니다. NU7는 2026년 11월 6일에 활성화되었으며, 목표 블록 시간은 25초이고 거래 수수료를 나누어 2031년 2월경부터 준비금에 적립합니다([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). 업그레이드 자체에 관한 내용은 [NU7](/start-here/network-upgrades)를 참조하세요.

## 비공개 투표가 어려운 이유

좋은 코인 보유자 투표에는 4가지 조건이 동시에 필요하지만, 이를 충족하는 뻔한 방법들은 서로 충돌합니다.

1. 지분에 따라 가중치를 부여하므로, ZEC를 더 많이 보유할수록 더 큰 가중치를 갖습니다.
2. 선택의 프라이버시를 보호하므로, 누구도 투표 방식을 알 수 없습니다.
3. 잔액의 프라이버시를 보호하므로, 누구도 보유한 ZEC의 양을 알 수 없습니다.
4. 누구나 확인할 수 있는 정확하고 감사 가능한 집계입니다.

지분에 따라 가중치를 적용하려면 모두의 잔액을 알아야 하는 것 같습니다. 투표용지를 집계하려면 투표용지를 열어봐야 하는 것 같습니다. 순진한 방식으로 어느 쪽이든 처리하면 [거래정보 보호 구역(shielded pool)](/using-zcash/shielded-pools)이 보호하도록 설계된 바로 그 프라이버시 정보가 노출되며, 과거 코인 투표에서는 이런 이유로 잔액 정보가 실제로 유출되었습니다. 거래정보 보호 결제에 사용되는 것과 같은 도구인 [영지식 증명(zero-knowledge proof)](/zcash-tech/zk-snarks), nullifier, 암호화를 사용해 거래정보 보호 투표는 이러한 긴장을 해결합니다.

## 기본 원리: 스스로 집계하는 투표함

> 턴스타일(turnstile)은 은행 금고 안을 들여다보지 않고도 그 안으로 들어오는 것을 셀 수 있게 해줍니다. 거래정보 보호 투표함은 한 걸음 더 나아갑니다. 봉인된 투표를 열지 않고도 합산합니다.

세 가지 특별한 능력을 갖춘 투표함을 상상해 보세요. 이 투표함은 봉투를 열지 않고도 누적 합계에 더할 수 있습니다. 열쇠를 한 명이 독점하지 않는 관리인들이 나중에 최종 합계만 공개합니다. 그리고 봉투를 넣기 전에, 어떤 코인이 본인의 것인지 밝히지 않은 채 고정된 과거 시점에 ZEC를 보유했고 이미 투표하지 않았음을 조용히 증명해야 합니다. 아래에서는 이 투표함이 실제로 어떻게 만들어지는지 설명합니다.

## 투표 자격 및 스냅샷

각 투표 라운드에서는 스냅샷 높이, 즉 메인넷의 단일 Zcash 블록을 정합니다. 투표 가중치는 해당 블록에서 [Ironwood](/zcash-tech/ironwood) 풀에 보유한 사용 가능한 거래정보 보호 잔액으로 결정됩니다. 규칙은 간단합니다. 스냅샷 시점에 Ironwood ZEC를 보유하면 1표를 얻습니다. NU7 범위 투표의 스냅샷은 메인넷 블록 3,459,350으로, 2026년 8월 24일 19:00 UTC경에 해당합니다. 투표는 2026년 9월 14일 19:00 UTC까지 진행되었습니다. 사용할 수 있는 거래정보 보호 자금만 집계되므로 투명 ZEC는 투표에 참여하지 않습니다.

1. 자금은 이동하거나 잠기지 않습니다. 투표 자격은 스냅샷 시점에 확정되므로, 그 직후 ZEC를 사용하거나 옮겨도 투표에 영향을 주지 않습니다.
2. 등록 절차가 없습니다. 스냅샷 높이만 있으면 되므로 절차가 간편하고, 누가 투표할 의향이 있는지 공개하지 않아도 됩니다.

## 잔액을 공개하지 않고 증명하기

투표할 때 지갑은 스냅샷 시점에 사용되지 않은 거래정보 보호 ZEC를 보유하고 있었다는 영지식 증명을 생성합니다. 이 증명은 비공개 집계 시스템에 유효한 잔액과 그 규모를 입증하지만, 노트를 공개하지 않으며 Zcash 메인넷에서 거래를 생성하지 않습니다.

이 증명을 통해 스냅샷 잔액과 같은 양의 투표 크레딧이 투표 체인에서 발행됩니다. 이 크레딧은 지갑이 해당 라운드에만 사용하도록 새로 생성한 투표 키가 소유합니다. 새 키는 Zcash 주소와 연결되지 않으므로 투표 체인에서 실제 노트까지 추적할 수 없습니다. 온체인(on-chain) 신원과 투표는 설계상 연결 불가능합니다.

## 비공개로 중복 투표 방지하기

같은 코인으로 두 번 투표하는 일을 막으려면, 잔액을 구성하는 노트가 스냅샷 시점에 사용되지 않았음을 확인해야 합니다. 메인넷에서는 노트의 고유한 사용 표시자인 nullifier를 공개하고, 풀 노드가 재사용 여부를 확인합니다. 하지만 여기서 nullifier를 공개하면 투표와 노트가 곧바로 연결됩니다.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

따라서 이 프로토콜은 반대 사실을 비공개로 증명합니다. 스냅샷 시점까지 사용된 모든 nullifier의 목록을 만들고, 지갑은 노트의 nullifier가 그 목록에 없음을 영지식으로 증명합니다. 이를 통해 어떤 노트인지 공개하지 않고 해당 노트가 사용되지 않았음을 보여줍니다.

한 가지 문제가 남아 있습니다. 서버에서 해당 목록의 필요한 부분을 가져오면 서버에 nullifier가 드러나며, 전체 목록은 큽니다. [비공개 정보 검색](/zcash-tech/private-information-retrieval)(Private Information Retrieval, PIR)은 두 문제를 모두 해결합니다. 지갑은 어떤 데이터를 요청했는지 암호학적으로 숨기면서 필요한 데이터만 정확히 가져옵니다. 그 결과는 공개된 nullifier 목록 요약과 대조해 검증되므로, 부정직한 서버가 가짜 결과를 위조할 수 없습니다.

## 암호화된 투표 제출하기

각 질문에 대해 지갑은 다음 3가지 작업을 수행합니다.

1. 동형 암호화(homomorphic encryption)를 사용해 투표 가중치를 집계 위원회에 암호화합니다. 동형 암호화는 암호문을 복호화하지 않고도 서로 더할 수 있는 암호화 방식입니다. 덕분에 투표함은 내용을 읽지 않고도 표를 합산할 수 있습니다.
2. 투표를 서로 다른 16개의 조각으로 나눕니다. 이렇게 하면 위원회 구성원 전원이 공모하더라도 한 사람의 투표량을 재구성하기 어렵습니다.
3. 여러 서버를 통해 무작위 시점에 조각을 제출하므로, 관찰자는 도착 시점만으로 조각들이 같은 투표자의 것인지 알아낼 수 없습니다.

각 조각에는 유효한 투표용지의 일부임을 증명하는 영지식 증명이 포함되어 있어, 근거 없는 표를 더할 수 없습니다. 검증된 조각은 선택한 답변의 암호화된 누적 합계에 동형 방식으로 더해집니다.

## 투표용지를 열지 않고 집계하기

집계는 분산 선거 기관이 수행합니다. 이 기관은 투표 체인 검증자 최소 10명으로 구성되며, 어느 누구도 단독으로 복호화할 수 없습니다. 라운드가 시작되면 검증자들은 함께 키 생성 의식을 진행합니다. 이 과정에서 암호화 키가 생성되고, 그에 대응하는 복호화 키는 검증자 전체에 나뉘어 보관되며 한곳에 모이지 않습니다.

> 어느 관리인도 키를 독점하지 않습니다. 관리인 3분의 2가 함께 키를 사용해야만 투표함이 열리고, 그때도 합계만 공개됩니다.

라운드가 종료되면 위에서 설명한 동형 덧셈을 통해 암호화된 합계가 이미 만들어져 있습니다. 각 검증자는 부분 복호화 결과와 올바르게 복호화했음을 증명하는 증명을 공개합니다. 검증자 3분의 2 이상이 기여하면 각 질문의 최종 평문 집계 결과를 결합할 수 있으며, 그 밖의 내용은 복호화되지 않습니다. 그런 다음 모든 풀 노드가 결합된 정확성 증명을 확인할 수 있으므로, 대중은 검증자를 신뢰하지 않고도 집계 결과를 검증할 수 있습니다.

## 누가 운영하며, 무엇을 할 수 없는가

설계에서는 어느 한 그룹이 지나치게 큰 권한을 갖지 않도록 두 역할을 분리합니다.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

조정자 다중 서명 그룹은 2-of-5 방식으로, Project Tachyon, [Zcash Foundation](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs), Valar Group의 대표들로 구성됩니다. 이 그룹은 어떤 질문을 체인에 올릴지 결정하고 각 라운드의 암호화 키를 인증하지만, 개별 투표를 보거나 변경하거나 차단할 수는 없습니다. 소프트웨어가 공개되어 있고 무허가(permissionless)이므로, 질문에 동의하지 않는 사람은 누구나 별도의 투표 체인을 운영할 수 있습니다.

검증자는 분할된 복호화 키를 보유하고 임계값 복호화를 수행하는 노드 10명 이상입니다. 모든 복호화 결과에 공개 정확성 증명이 포함되므로, 이들은 개별 투표용지를 복호화하거나 거짓 집계 결과를 만들 수 없습니다.

## 정족수의 목적

주최자는 참여 기준을 정합니다. 최소 1,000,000 ZEC가 기권을 포함해 하나 이상의 질문에 참여해야 투표 결과를 코인 보유자를 대표하는 것으로 간주합니다. 정족수는 어떤 질문에 대해서도 결정을 내리지 않으며, 질문마다 적용되지도 않습니다. 전체 투표에 한 번만 적용되는 확인 기준이므로, 상당한 양의 ZEC가 참여해야 결과를 진지하게 받아들일 수 있습니다. 이 기준에 미달하면 결과는 의미 있는 신호로 간주되지 않습니다.

## 이 프로토콜이 보호하지 않는 것

설계의 한계를 명확히 이해하는 것도 중요합니다.

1. 이는 구속력 있는 결정이 아니라 신호입니다. 코인 보유자 투표는 보유량에 따라 가중치를 둔 여론을 측정하고, Zcash의 일반적인 [거버넌스 절차](/zcash-community/zcash-governance)를 대체하는 것이 아니라 그 과정에 반영됩니다.
2. 보유량에 따라 투표 가중치를 부여하므로 영향력은 보유량을 따릅니다. 참여 장벽이 낮아지면 참여율이 높아질 수 있지만, ZEC의 집중도는 달라지지 않습니다.
3. 의제는 조정자 다중 서명 그룹이 정하고, 이 그룹이 어떤 질문을 올릴지 선택합니다. 투표에 손댈 수 없고 누구나 경쟁 체인을 운영할 수 있지만, 의제 설정은 여전히 영향력을 행사할 수 있는 지점입니다.
4. 집계하려면 검증자들이 온라인 상태여야 합니다. 집계 결과를 내려면 검증자 3분의 2 이상이 협력해야 하므로, 대규모 장애나 조직적인 협조 거부로 결과가 지연될 수 있습니다.
5. 전원이 공모했을 때의 잔액 프라이버시는 심층 방어에 해당할 뿐, 정리로 보장되는 것은 아닙니다. 위원회 전체가 비밀리에 키를 재구성한다면 조각 분할과 제출 시점 조정이 잔액을 보호합니다. 설계자들은 공모 상황에서는 이런 보호가 약해진다고 인정합니다. 정교한 트래픽 분석은 여전히 남는 위험입니다.
6. 이전 설계보다 구성 요소가 많습니다. PIR 서버, 제출 서버, 새 투표 키, 다단계 증명은 각각 버그나 잘못된 설정이 발생할 수 있는 지점입니다. 시스템은 오픈 소스이며 일부 구성 요소는 독립적인 감사를 받았습니다. 이는 위험을 관리하는 방법이지 없애는 방법은 아닙니다.

이 프로토콜이 강력하고 검증 가능한 방식으로 보호하는 것은 가장 중요한 두 가지입니다. 투표용지를 신원과 연결할 수 없으며, 최종 합계만 공개됩니다.

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| 투표 체인 | Valar Group가 구축한 별도의 블록체인으로, 투표를 실행합니다. Zcash 노트는 이 체인으로 이동하지 않습니다 |
| 스냅샷 높이 | 투표 가중치를 정하는 메인넷 블록입니다(NU7 투표의 경우 블록 3,459,350) |
| Nullifier | 노트의 고유한 사용 표시자입니다. 이를 공개하면 투표와 노트가 연결되므로, 대신 목록에 포함되지 않았음을 증명합니다 |
| 비공개 정보 검색(PIR) | 어떤 데이터를 요청했는지 숨기면서 서버에서 데이터를 가져오는 방법입니다 |
| 동형 암호화 | 암호문을 복호화하지 않고도 서로 더할 수 있는 암호화 방식입니다 |
| 조정자 다중 서명 그룹 | 질문과 라운드 키를 승인하지만 투표를 보거나 변경할 수 없는 2-of-5 그룹입니다 |
| 선거 기관 | 분할된 복호화 키를 공동으로 보유하고 최종 집계 결과만 공개하는 검증자 10명 이상입니다 |
| 임계값 복호화 | 여기서는 키 조각 보유자의 3분의 2인 충분한 수가 협력할 때만 결과를 복구하는 방식입니다 |
| 정족수 | 투표를 대표성 있는 것으로 간주하기 위한 최소 참여 인원인 1,000,000 ZEC입니다 |

## 자주 묻는 질문

<FaqItem q="Do my coins move or get locked when I vote?">

아닙니다. 자격은 스냅샷 블록 시점의 잔액으로 측정되므로 ZEC는 그대로 있으며 사용할 수 있습니다. 투표 과정에서는 별도 체인에 증명을 생성하며, Zcash 거래를 생성하지 않습니다.

</FaqItem>

<FaqItem q="Can anyone tell how I voted or how much I hold?">

아닙니다. 투표용지는 암호화되며 합산된 전체 결과만 복호화됩니다. 투표는 신원과 연결할 수 없고, 잔액은 공모한 위원회로부터도 보호할 수 있도록 시간차를 두고 제출하는 16개의 조각으로 나뉩니다.

</FaqItem>

<FaqItem q="What stops someone voting twice, or voting with coins they do not have?">

각 투표용지에는 실제 스냅샷 잔액을 바탕으로 했다는 영지식 증명이 포함됩니다. 또한 PIR 기반 미포함 증명은 어떤 노트인지 공개하지 않고도 그 노트가 이미 사용되지 않았음을 보여줍니다.

</FaqItem>

<FaqItem q="Who counts the votes?">

최소 10명의 검증자로 이루어진 분산 집합이 집계합니다. 어느 한 명도 혼자 복호화할 수 없습니다. 합계를 공개하려면 3분의 2가 협력해야 하며, 모든 복호화에는 공개 정확성 증명이 포함됩니다.

</FaqItem>

<FaqItem q="Is the result binding?">

이는 보유량에 따라 가중치를 둔 코인 보유자 여론 신호입니다. 변경을 자동으로 시행하는 대신 Zcash의 일반적인 거버넌스에 참고 자료로 제공됩니다.

</FaqItem>

<FaqItem q="Can I run or audit this myself?">

네. Valar Group는 투표 체인 소프트웨어, 회로, PIR 시스템, 집계 감사 도구를 모두 공개하여 누구나 살펴보고 실행할 수 있도록 합니다.

</FaqItem>

## 이해도 확인

**모든 투표용지가 암호화되고 모든 투표자가 익명이라면, 공개된 합계가 정확하고 아무도 두 번 투표하지 않았다는 것을 어떻게 확인할 수 있나요?**

세 가지 증명이 이를 보장합니다. 각 투표용지에는 실제 스냅샷 잔액을 바탕으로 했다는 영지식 증명이 포함되어 있어 근거 없는 표가 집계되지 않습니다. PIR 기반 미포함 증명은 투표용지의 기반이 된 노트가 사용되지 않았음을 보여주므로, 노트를 공개하지 않고도 중복 투표를 방지합니다. 검증자들이 합계를 복호화할 때는 각자가 정확성 증명을 공개하므로, 모든 풀 노드가 암호화된 투표용지에서 최종 숫자가 정직하게 복호화되었는지 확인할 수 있습니다.

## 자료

- [NU7 코인 보유자 투표 발표(Valar Group 및 Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - 투표 범위, 스냅샷 높이, 일정에 관한 포럼 게시물
- [코인 보유자 투표 체인: 기술 설계](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - 이 페이지의 기반이 된 프로토콜 설명
- [Valar Group 거래정보 보호 투표 문서](https://valargroup.gitbook.io/shielded-vote-docs) - 투표 체인의 유지 관리되는 참고 자료
- [Valar Group 투표 코드 및 감사(GitHub)](https://github.com/valargroup/vote-sdk) - 오픈 소스 구현 및 감사 내역

## 관련 페이지

- [비공개 정보 검색](/zcash-tech/private-information-retrieval) - 비공개 중복 투표 방지에 사용되는 미포함 증명 기법
- [Ironwood](/zcash-tech/ironwood) - 잔액을 투표 가중치로 사용하는 거래정보 보호 구역
- [zk-SNARKs](/zcash-tech/zk-snarks) - 잔액 및 자격 증명의 기반이 되는 증명 시스템
- [거래정보 보호 구역](/using-zcash/shielded-pools) - 거래정보 보호 잔액의 의미와 비공개로 유지되는 이유
- [Zcash 자금 조달 및 거버넌스 개요](/zcash-community/zcash-governance) - 이 여론 신호가 Zcash의 더 폭넓은 의사 결정 과정에 반영되는 방식
- [Shielded Labs](/zcash-organizations/shielded-labs) - 조정자 다중 서명 그룹을 구성하는 5개 구성원 중 하나
