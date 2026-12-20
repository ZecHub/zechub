<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 프로젝트 Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal in development. Not activated, and not part of NU7 (active since Nov 6, 2026)"},{"label":"Author","text":"Sean Bowe, first published April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync that follows your activity, not the size of the chain"},{"label":"Long-term target","text":"More than 50,000 private payments per second"}]' />

## 핵심 요약

- 현재 거래정보 보호 지갑(shielded wallet)은 자신의 결제를 찾기 위해 블록체인의 상당 부분을 복호화해야 합니다. 이것이 거래정보 보호 동기화가 느린 주된 이유입니다.
- Tachyon은 이를 **비인지 동기화(oblivious synchronization)**로 대체합니다. 지갑은 모든 것을 훑어보지 않고도 필요한 데이터를 가져오며, 서버에 어떤 부분이 필요한지 알리지 않습니다.
- 또한 결제 세부 정보를 블록체인에서 결제 요청 자체로 옮깁니다. 이로써 프로토콜이 단순해지고 지갑의 책임이 커집니다.
- 이는 출시된 기능이 아니라 제안이며, Sapling 업그레이드에 맞먹는 규모의 엔지니어링 작업이 필요합니다.

## Tachyon이 해결하려는 문제

Zcash은 결제 대상을 숨깁니다. 이것이 핵심 목적이지만, 난감한 문제도 생깁니다. 누구도 결제의 대상을 알아볼 수 없다면, 내 지갑은 어떻게 내 결제를 찾을까요?

Bitcoin에서는 간단합니다. 주소가 공개되어 있으므로 지갑은 서버에 “이 주소로 무엇이 전송되었나요?”라고 물어보고 답을 받을 수 있습니다. Zcash 지갑은 그런 질문을 할 수 없습니다. 그렇게 물으면 거래정보 보호 구역이 숨기도록 설계된 정보를 그대로 드러내기 때문입니다.

그래서 Zcash은 다른 방식을 사용합니다. 보내는 사람이 결제 세부 정보를 암호화해 거래 안에 넣습니다. 그러면 지갑은 체인의 거래를 하나씩 살펴보며 각각을 복호화하려고 시도합니다. 대부분의 시도는 실패하고, 성공하는 몇 건이 내 결제입니다. 이를 **시험 복호화(trial decryption)**라고 합니다. 프라이버시를 지키고 정확하지만 느립니다.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

문제는 작업량이 무엇에 좌우되는가입니다. 지갑이 들이는 노력은 내가 받은 결제 수가 아니라 체인의 크기에 따라 정해집니다. 결제를 한 번도 받은 적 없는 사람도 매일 결제를 받는 사람과 거의 같은 양의 작업을 수행해야 합니다. Zcash이 커질수록 모두에게 상황이 나빠집니다. 제안서의 표현을 빌리면, “단순히 scaling이 되지 않습니다.”

## Tachyon이 바꾸는 점

Tachyon은 문제의 근본 원인을 해결합니다. 블록체인을 결제 비밀 정보를 전달하는 수단으로 더 이상 사용하지 않습니다.

대신 필요한 세부 정보는 대역 외로 결제 요청 자체와 함께 전달됩니다. 결제 요청, URI 또는 QR 코드에는 이전에 거래 안에 암호화되어 있던 정보가 담깁니다. Sean Bowe은 이를 Zcash 거래정보 보호 프로토콜에서 처음으로 **대역 외 결제(out-of-band payments)**를 도입하는 것으로 설명합니다. 체인에 더 이상 해당 정보가 담기지 않으면 지갑이 이를 검색할 이유가 없으므로 시험 복호화 문제도 사라집니다.

지갑은 여전히 결제를 보내기 위해 현재 체인 상태를 알아야 합니다. 이것이 설계의 두 번째 부분인 **비인지 동기화**입니다. 서버에 어떤 데이터를 요청했는지 알리지 않으면서 지갑이 필요한 특정 데이터를 가져오는 방법입니다.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## 지갑 사용자에게 어떤 의미가 있을까요?

- **동기화 시간이 체인과 함께 늘어나지 않습니다.** 지갑이 따라잡는 데 걸리는 시간은 Zcash의 크기가 아니라 사용자의 활동에 따라 달라집니다.
- **결제 방식이 청구서를 건네는 것과 더 비슷해집니다.** 결제 요청에 수신자에게 필요한 정보가 담기므로, 보내는 사람과 받는 사람 사이의 정보 교환이 오늘날보다 더 중요해집니다.
- **지갑의 책임이 커집니다.** 체인에 결제 세부 정보의 암호화된 사본이 더 이상 보관되지 않으므로 지갑 데이터를 잃어버리면 더 큰 문제가 됩니다. 백업과 복구는 프로토콜 기능이 아니라 지갑 소프트웨어가 제대로 처리해야 할 일이 됩니다.
- **익숙한 일부 기능의 위치가 바뀝니다.** Tachyon은 키 다각화, viewing key, 결제 주소를 핵심 프로토콜에서 빼고 지갑 계층에 맡깁니다. 이는 제안에서 영향이 큰 부분 중 하나이며, 아직 논의가 진행 중입니다.

## 제안 이후 진행 상황

| 날짜 | 사건 |
|---|---|
| 2025년 4월 2일 | Sean Bowe이 제안서 [Tachyon: 비인지 동기화를 통한 Zcash scaling](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)을 발표합니다 |
| 2025년 5월 15일 | 후속 글 [거리를 두고 작동하는 타키액션](https://seanbowe.com/blog/tachyaction-at-a-distance/)에서 합의와 프로토콜에 미치는 영향을 살펴봅니다 |
| 2026년 7월 | [Zakura](/zcash-tech/zakura-node)이 출시됩니다. Tachyon 팀과 Valar Group이 공동으로 개발한 풀 노드입니다 |
| 2026년 9월 17일 | NU7에 합의된 범위에는 Tachyon이 포함되지 않습니다([ZIP 259](https://zips.z.cash/zip-0259)) |
| 2026년 9월 28일 | Tachyon을 위해 처음 개발된 구성 요소인 Udon이 공유 암호화 라이브러리 Zakura Common에 포함되어 출시됩니다([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| 2026년 11월 6일 | NU7이 3,543,405번째 블록에서 목표 블록 시간 25초로 활성화됩니다. 새로운 거래 형식은 도입되지 않았습니다([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

Udon 출시를 다룬 CoinDesk의 보고서는 그 한계를 신중하게 설명합니다. Udon이 Tachyon의 속도를 입증하는 것은 아니며, 업그레이드가 활성화 대상으로 고려되려면 추가 개발과 보안 검토가 필요하다고 밝힙니다. 같은 보고서에서 Sean Bowe과 Dev Ojha는 장기 목표를 초당 50,000건 이상의 프라이빗 결제로 제시합니다.

2차 출처인 BigGo Finance의 요약에 따르면, Bowe과 Ojha가 설명한 계획은 세 부분으로 이루어집니다. 노드가 거래정보 보호 거래마다 하나씩이 아니라 블록마다 증명 하나를 확인하도록 하는 재귀 증명, nullifier 집합 압축, 그리고 지갑이 어떤 결제인지 드러내지 않고 결제를 찾을 수 있도록 하는 비공개 정보 검색입니다. 이를 명세가 아니라 의도에 대한 설명으로 보아야 합니다.

## 기술 독자를 위한 자세한 설명

Tachyon은 Orchard 프로토콜을 역호환 방식으로 변경하는 것으로 설명됩니다. 기존 Orchard 풀을 업그레이드하거나, [턴스타일](/zcash-tech/the-turnstile)을 거쳐 접근하는 별도의 거래정보 보호 구역으로 배포할 수 있습니다. 턴스타일은 가치가 한 구역에서 다른 구역으로 이동하도록 하는 장치이며, Zcash이 Ironwood에 사용한 것과 같은 방식입니다. 선택에 따라 배포 방식은 달라지지만 설계는 달라지지 않습니다.

Orchard에서 몇 가지 요소를 유지합니다. RedPallas 키 재무작위화, 동형 가치 커밋먼트와 바인딩 서명, 그리고 기기가 지출 권한을 넘기지 않고도 증명 작업을 위임할 수 있게 하는 분할 키 구조입니다.

scaling 작업의 핵심에는 **증명 동반 데이터(proof-carrying data)**가 있습니다. 데이터가 자체 정확성을 증명하는 증명과 함께 전달되므로, 이를 다른 증명 동반 데이터와 결합하면 기존 증명을 계승하고 확장하는 결과물이 만들어지는 기술입니다. 이를 통해 검증된 대량의 작업을 작고 빠르게 확인할 수 있는 형태로 압축할 수 있습니다. Zcash을 만든 팀이 발견한 Halo 덕분에 증명 동반 데이터를 실제로 구축할 수 있을 만큼 실용화할 수 있었습니다.

세 번째 축은 **거래정보 보호 거래 집계**입니다. 거래정보 보호 상태 변경을 전달하는 방식이 바뀌며, 서명 방식에도 연쇄적인 영향이 생깁니다.

## 작업 현황

Tachyon은 **제안일 뿐, 출시된 기능이 아닙니다**. NU7의 후보로 언급되었지만, 현재 NU7이 활성화되어 있으며 그 내용은 다릅니다. 목표 블록 시간이 25초로 바뀌고, 거래 수수료가 새롭게 배분되며, 버전 4 거래가 종료됩니다. Tachyon의 활성화 날짜는 정해지지 않았습니다. 제안 작성자는 이를 실행 가능한 계획으로 설명하며, Sapling에 맞먹는 엔지니어링 작업이 필요하고 더 어려운 몇 가지 질문은 의도적으로 나중에 다루기로 했습니다.

관련 작업은 이미 확인할 수 있습니다. [Zakura](/zcash-tech/zakura-node)은 네트워크 차원의 변경 사항 일부를 미리 보여주며, [비공개 정보 검색](/zcash-tech/private-information-retrieval) 연구는 다른 방향에서 동일한 검색 병목 문제를 해결하려 합니다.

## 흔한 오해

- **Tachyon은 아직 실제로 적용되지 않았습니다.** 현재 이를 사용하는 지갑은 없으며, 이를 활성화한 업그레이드도 없습니다.
- **Tachyon은 NU7에 포함되지 않습니다.** NU7은 2026년 11월 6일에 이를 포함하지 않은 채 활성화되었습니다. 여기에는 더 짧은 블록, 수수료 재분배, 버전 4 거래 종료가 포함됩니다.
- **Tachyon은 Ironwood과 다릅니다.** Ironwood은 2026년 7월에 활성화되어 Orchard 풀과 턴스타일을 다뤘습니다. Tachyon은 scaling에 관한 별도의 후속 제안입니다.
- **Tachyon은 프라이버시를 줄이는 것이 아닙니다.** 목표는 프라이버시를 속도와 맞바꾸는 것이 아니라, 원장에서 서로 구별할 수 없는 상태를 유지하면서 scaling 비용을 없애는 것입니다.
- **zk-SNARK 검증은 병목이 아니었습니다.** 제안서에는 느린 부분이 증명 확인 비용이 아니라 지갑이 상태를 찾아 조율하는 방식이라고 명시되어 있습니다.
- **Udon은 Tachyon이 아닙니다.** Tachyon을 위해 개발되어 공유 소프트웨어에 먼저 공개된 구성 요소 중 하나입니다. 네트워크에서 어떤 것도 활성화하지 않습니다.

## 용어집

| 용어 | 의미 |
|---|---|
| 시험 복호화 | 나에게 온 거래를 찾기 위해 거래를 하나씩 복호화하려고 시도하는 것 |
| 대역 내 비밀 정보 배포 | Zcash이 현재 사용하는 것처럼 결제 비밀 정보를 블록체인의 거래 안에 넣는 방식 |
| 대역 외 결제 | 체인을 거치지 않고 보내는 사람과 받는 사람 사이에서 결제 세부 정보를 직접 전달하는 방식 |
| 비인지 동기화 | 어떤 데이터를 요청했는지 드러내지 않고 지갑에 필요한 체인 데이터를 가져오는 방식 |
| 증명 동반 데이터(PCD) | 자체 정확성을 증명하는 증명과 함께 전달되어 증명을 결합하고 압축할 수 있는 데이터 |
| 거래정보 보호 거래 집계 | 거래정보 보호 상태 변경을 묶고 전달 및 서명 방식을 바꾸는 Tachyon의 방식 |
| Ledger 비구별성 | 거래정보 보호 거래를 서로 구별할 수 없는 속성 |

## 자주 묻는 질문

<FaqItem q="Will this make my wallet sync faster?">
그것이 목표입니다. 동기화 시간은 체인의 크기가 아니라 사용자의 활동에 따라 달라집니다. 아직 출시된 기능이 없으므로 인용할 수 있는 측정값은 없습니다.
</FaqItem>

<FaqItem q="Do I need to do anything now?">
아니요. Tachyon은 제안입니다. 채택된다면 통상적인 사전 안내와 함께 네트워크 업그레이드로 적용됩니다.
</FaqItem>

<FaqItem q="Does removing viewing keys mean losing the ability to share read access?">
이 제안은 해당 기능을 핵심 프로토콜에서 지갑 계층으로 옮깁니다. 실제로 어떻게 구현될지는 아직 답을 찾지 못한 질문 중 하나입니다.
</FaqItem>

<FaqItem q="Is my money at risk if Tachyon ships?">
배포에는 Orchard 업그레이드나 턴스타일 중 하나를 사용합니다. 둘 다 공개 회계 규칙에 따라 가치가 이동하도록 설계되어 있습니다. [Ironwood](/zcash-tech/ironwood) 페이지에서 턴스타일의 사용 방식을 설명합니다.
</FaqItem>

## 관련 페이지

- [비공개 정보 검색](/zcash-tech/private-information-retrieval) - 지갑 검색 병목 문제를 해결하는 또 다른 방식
- [Zakura 노드](/zcash-tech/zakura-node) - Tachyon 팀과 Valar Group이 공동 개발한 노드
- [Ironwood](/zcash-tech/ironwood) - 2026년 7월에 활성화된 업그레이드로, Tachyon과 자주 혼동됩니다
- [턴스타일](/zcash-tech/the-turnstile) - Tachyon을 별도의 풀로 배포할 경우 사용할 수 있는 장치
- [양자 이후 보안](/zcash-tech/post-quantum-security) - 장기적인 프로토콜 작업
- [Zcash의 조직 방식](/start-here/how-zcash-is-organized) - 이 작업을 진행하는 주체와 생태계의 구성 방식

## 자료

- [Tachyon: 비인지 동기화를 통한 Zcash scaling](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, 2025년 4월 2일, 최초 제안서
- [거리를 두고 작동하는 타키액션](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, 2025년 5월 15일, 합의와 프로토콜에 미치는 영향
- [Sean Bowe의 블로그](https://seanbowe.com/blog/) - Tachyon 시리즈가 게시되는 곳
- [tachyon.z.cash](https://tachyon.z.cash/) - 프로젝트 사이트
- [CoinDesk, 2026년 9월 29일](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon이 Zakura Common에 포함되어 출시됨
- [CoinDesk, 2026년 11월 6일](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7이 적용됨
