<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling는 2018년 10월 29일 02:15 UTC, Zcash 메인넷(mainnet)의 블록(block) 419,200에서 가동을 시작했습니다.

> **역사 기록.** 이 페이지는 Sapling가 2018년 10월 29일 활성화되었을 당시의 내용을 설명합니다. 이후 네트워크 업그레이드로 규칙이 변경되었을 수 있습니다. 현재 상태는 [네트워크 업그레이드](/start-here/network-upgrades)를 참조하세요.

Sapling는 두 번째 주요 Zcash 네트워크 업그레이드로, Zcash의 2주년 기념일에 활성화되었습니다. 이는 거래정보 보호 거래(shielded transaction)를 구성하는 방식을 재설계한 합의 하드 포크(consensus hard fork)였습니다. 배포는 ZIP 205에 정의되어 있고, 새로운 거래 서명 규칙은 ZIP 243에 정의되어 있으며, 두 가지 모두 네트워크 업그레이드 메커니즘인 ZIP 200을 기반으로 합니다. 자세한 내용은 Zcash 프로토콜 명세에 있습니다. Electric Coin Company가 업그레이드를 개발하고 이를 지원하는 첫 버전인 zcashd 2.0.0을 2018년 8월에 출시했습니다. 온체인에서 네트워크는 합의 브랜치 ID를 통해 Sapling 규칙을 식별합니다.

## 한눈에 보기

| | |
|---|---|
| **활성화 시점** | 메인넷 블록 419,200, 2018년 10월 29일 02:15 UTC |
| **다른 이름** | 네트워크 업그레이드 2, Zcash의 두 번째 네트워크 업그레이드 |
| **배포** | [ZIP 205](https://zips.z.cash/zip-0205), 거래 서명에는 [ZIP 243](https://zips.z.cash/zip-0243) 적용, zcashd 2.0.0에 포함되어 2018년 8월 출시 |
| **합의 브랜치 ID** | 76b809bb |
| **주요 변경 사항** | Spend 및 Output 회로, 다변화 주소, viewing key, 증명과 서명의 분리 |
| **거래정보 보호 거래당 비용** | Electric Coin Company에 따르면 몇 초와 약 40 MB의 메모리 |
| **트러스트 셋업** | 2단계 다자간 의식(Powers of Tau, 그다음 Sapling MPC) |

## 중요한 이유

Sapling 이전에는 프라이버시를 완벽하게 보호하는 결제를 하려면 컴퓨터가 증명을 만드는 동안 수 GB의 메모리를 사용하므로 몇 분을 기다려야 했습니다. 대부분의 사람에게는 너무 느리고 부담이 컸기 때문에 많은 사용자와 거래소, 상점은 거래정보 보호 거래를 건너뛰고 ZEC를 공개된 상태로 보냈습니다. Sapling는 필요한 작업을 몇 초와 약 40 MB의 메모리로 줄였습니다. 이 한 가지 변화 덕분에 거래정보 보호 ZEC를 일반 휴대전화와 하드웨어 지갑에서 일상적으로 사용할 수 있게 되었습니다.

## 시각적 비유

Sprout는 편지를 손으로 들고 나라를 가로질러 배달하는 비밀 우편 배달원이었습니다. 완벽하게 비공개였지만 느리고 힘들었습니다. Sapling는 같은 배달원을 가벼운 배낭을 멘 자전거 배달원으로 바꾸었습니다. 여전히 비공개이면서 일상적인 배달을 할 만큼 빨라졌습니다. 새로운 viewing key는 화물을 여는 열쇠를 넘겨주지 않고도 감사 담당자에게 배달원의 장부를 들여다볼 수 있는 투명한 창을 내주는 것과 같습니다.


## 변경된 내용

Sapling의 핵심은 거래정보 보호 거래의 프라이버시를 지켜 주는 영지식 증명을 더 빠르게 만드는 방법입니다. 기존 Sprout 설계는 느리고 메모리를 많이 사용하는 단일 증명 회로인 JoinSplit 회로를 사용했습니다. Sapling는 이를 특정 작업에 맞게 설계된 두 회로, 즉 Spend 회로와 Output 회로로 대체했습니다. 이 회로들은 Zcash 프로토콜 명세에 설명되어 있습니다. 그 결과 비용이 크게 줄었습니다. Electric Coin Company에 따르면 거래정보 보호 거래를 몇 초 만에, 약 40 MB의 메모리로 만들 수 있습니다. Sapling 이전의 Sprout 기준은 훨씬 부담이 컸으며, 몇 분과 수 GB의 메모리가 필요했습니다(Sprout 측 수치는 대략적인 값이며, 이 페이지에는 정확한 출처가 나와 있지 않습니다).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## 새로운 키

Sapling는 새로운 거래정보 보호 주소와 키도 도입했습니다. 하나의 키에서 여러 다변화 주소를 파생할 수 있습니다. 이 주소들은 서로 분리된 결제 주소이며, 외부 관찰자는 주소들을 서로 연결할 수 없습니다. Sapling는 viewing key도 추가했습니다. 전체 viewing key 또는 수신 viewing key를 사용하면 자금을 사용할 권한은 넘겨주지 않으면서 지갑의 거래 세부 정보를 볼 수 있는 권한을 공유할 수 있습니다. 이는 감사, 회계 처리 또는 결제가 이루어졌음을 증명할 때 유용합니다.

관련된 변화로 Sapling는 증명을 만드는 작업과 거래에 서명하는 작업을 분리했습니다. 영지식 증명을 생성하는 장치와 자금 사용 권한을 보유하는 장치가 같을 필요가 없습니다. 이렇게 분리했기 때문에 하드웨어 지갑은 spending key를 격리해 보관하고, 다른 장치에서 더 많은 작업이 필요한 증명을 생성할 수 있습니다.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## 트러스트 셋업

Sapling의 회로는 신중하게 생성해야 하는 공개 매개변수를 사용합니다. 한 당사자가 매개변수를 단독으로 생성한 뒤 남은 비밀 데이터(“독성 폐기물”)를 보관했다면, 그 당사자는 위조 증명을 만들 수 있었을 것입니다. 이를 방지하기 위해 매개변수는 2단계 다자간 의식을 통해 생성되었습니다. 1단계는 Powers of Tau라고 하며, 회로와 무관합니다. 즉, Sapling의 특정 회로에 종속되지 않습니다. 2단계인 Sapling MPC는 특정 회로에 종속됩니다. 각 단계는 참가자 중 최소 1명이 정직하게 참여하고 독성 폐기물을 파기하면 안전하게 유지됩니다. 따라서 의식은 모든 참가자가 공모하는 경우에만 실패합니다.

## 활성화 과정

Sapling는 네트워크의 업그레이드 메커니즘을 준비한 2018년 6월의 업그레이드인 Overwinter 다음에 진행되었습니다. Electric Coin Company는 2018년 8월에 출시된 zcashd 2.0.0에서 메인넷 활성화 높이를 설정했습니다. 블록 419,200이 채굴되었을 때 네트워크는 Sapling 규칙으로 전환되었습니다. 온체인에서는 그 시점을 Sapling 합의 브랜치 ID로 표시합니다.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## 흔한 오해

- **거래정보 보호 결제(shielded payments)가 언제나 가능했다고 가정하기.** Sapling 이전에는 증명 생성에 수 분이 걸리고 메모리가 기가바이트 단위로 필요했기 때문에 대부분의 사용자와 거래소, 상점은 거래정보 보호 거래를 아예 사용하지 않았습니다.
- **Sapling의 주소(address)가 Sprout의 주소와 같다고 여기기.** Sapling은 자체 주소와 키 유형을 도입했습니다(다양화 주소와 viewing key도 포함). Sprout 키는 Sapling 주소와 상호 운용되지 않습니다.
- **트러스트 셋업(trusted setup)이 “한 회사의 비밀”이었다고 믿기.** 이는 다자간 절차였습니다. 모든 참여자가 공모해야만 증명을 위조할 수 있었습니다.
- **Sapling가 발행이나 잔액을 바꿨다고 생각하기.** 이는 거래정보 보호 거래를 구성하는 방식을 바꿨을 뿐이며, ZEC 금액에는 아무런 영향도 주지 않았습니다.
- **증명 생성과 서명은 반드시 같은 기기에서 이루어져야 한다고 가정하기.** Sapling의 분리 덕분에 하드웨어 지갑은 spending key를 격리해 두고 다른 기기에서 증명을 생성할 수 있습니다.


## 이후의 변화

이후 두 차례의 업그레이드로 Sapling 주변의 거래정보 보호 구역이 변경되었습니다.

- **Canopy(2020년 11월 18일)**은 기존 Sprout 풀로 새로운 가치가 유입되는 것을 중단했습니다. [Canopy](/zcash-tech/canopy)를 참조하세요.
- **NU5(2022년 5월 31일)**은 트러스트 셋업이 필요 없는 Orchard 풀과 Sapling 및 Orchard 수신 정보를 함께 담을 수 있는 통합 주소를 추가했습니다. [NU5](/zcash-tech/nu5)를 참조하세요.

[Halo](/zcash-tech/halo) 페이지에서는 Orchard의 기반이 되는 증명 시스템을 설명합니다.

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| 거래정보 보호 거래 | 발신자, 수신자, 금액을 숨기는 비공개 Zcash 거래입니다. |
| Sprout | Zcash가 처음 출시할 때 사용한 기존 거래정보 보호 프로토콜로, Sapling보다 느리고 더 많은 자원이 필요합니다. |
| Spend 및 Output 회로 | Sprout의 단일 JoinSplit 회로를 대체한 새로운 Sapling 증명 회로 2개입니다. |
| 다변화 주소 | 하나의 키에서 파생할 수 있는, 서로 연결할 수 없는 여러 결제 주소 중 하나입니다. |
| Viewing Key | 다른 사람이 지갑의 거래 내역을 볼 수 있지만 자금을 사용할 수는 없게 하는 키입니다. |
| 합의 브랜치 ID | 거래가 어떤 업그레이드의 규칙을 따르는지 네트워크에 알려 주는 짧은 코드입니다. |

## 자주 묻는 질문

<FaqItem q="Did Sapling change how much ZEC I own?">

아닙니다. Sapling는 거래정보 보호 거래를 구성하는 방식을 바꿨을 뿐, 누군가 보유한 ZEC의 수량이나 전체 공급량을 바꾸지 않았습니다. 잔액에는 영향이 없습니다.

</FaqItem>

<FaqItem q="Is my ZEC still private after Sapling?">

네. 그리고 사용하기도 더 편리해졌습니다. Sapling는 거래정보 보호 거래의 강력한 프라이버시를 유지하면서 실제로 사용할 수 있을 만큼 빠르고 저렴하게 만들었습니다. 거래정보 보호 구역의 자금은 이전과 같은 방식으로 계속 숨겨집니다.

</FaqItem>

<FaqItem q="Do I have to do anything?">

보유자가 별도로 해야 할 일은 없습니다. Sapling는 지갑 및 노드 소프트웨어에 적용된 네트워크 업그레이드였습니다. 최신 지갑은 이미 Sapling 주소를 지원합니다.

</FaqItem>

<FaqItem q="What is the difference between Sprout and Sapling?">

Sprout는 최초의 거래정보 보호 프로토콜로, 느리고 메모리를 많이 사용하는 증명 회로 하나를 사용했습니다. Sapling는 이를 더 빠른 Spend 및 Output 회로로 대체하고 viewing key와 다변화 주소를 추가했으며, 휴대전화와 하드웨어 지갑에서도 사용할 수 있을 만큼 거래정보 보호 거래를 가볍게 만들었습니다.

</FaqItem>

<FaqItem q="Why do some sources say October 28 and others October 29?">

활성화 높이는 2018년 10월 28일을 목표로 미리 설정되었습니다. 실제로 변경을 촉발한 블록 419,200은 UTC 기준 10월 29일 이른 시간에 채굴되었습니다. 현지 시간대에 따라서는 여전히 10월 28일이었습니다. 어느 쪽이든 같은 블록, 같은 시점을 가리킵니다.

</FaqItem>

<FaqItem q="What is a viewing key?">

viewing key를 사용하면 거래정보 보호 지갑에 대한 읽기 권한을 공유할 수 있습니다. 전체 viewing key 또는 수신 viewing key를 가진 사람은 지갑의 거래 세부 정보를 볼 수 있지만 자금을 사용할 수는 없습니다. 자세한 내용은 [Viewing Keys](/zcash-tech/viewing-keys)를 참조하세요.

</FaqItem>

## 이해도 확인

**Sprout에서는 왜 많은 사람이 거래정보 보호 거래를 피했으며, Sapling는 이를 어떻게 해결했나요?**

Sprout에서는 거래정보 보호 거래를 만드는 데 몇 분이 걸리고 메모리도 수 GB나 사용했기 때문에 대부분의 사용자와 거래소, 상점에 너무 느리고 부담이 컸습니다. Sapling는 더 빠른 Spend 및 Output 회로를 도입해 작업을 몇 초와 약 40 MB의 메모리로 줄였습니다. 덕분에 일반 휴대전화와 하드웨어 지갑에서도 거래정보 보호 거래를 실용적으로 사용할 수 있게 되었습니다.

## 자료

- - [ZIP 205: Sapling 네트워크 업그레이드](https://zips.z.cash/zip-0205) 배포
- - [ZIP 243: Sapling](https://zips.z.cash/zip-0243) 거래 서명 검증
- - [Zcash Sapling 업그레이드 페이지](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: Sapling 발표](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Sapling MPC 발표](https://electriccoin.co/blog/sapling-mpc/)

## 함께 보기

- - [거래정보 보호 구역](/using-zcash/shielded-pools)
- - [Viewing Keys](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash 네트워크 업그레이드](/start-here/network-upgrades)
- - [지갑](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## 관련 페이지

- [Viewing Keys](./Viewing_Keys.md) — Sapling가 도입한 감사 정보 공유 기능
- [Sprout](./Sprout.md) — Sapling가 대체한 기존 거래정보 보호 프로토콜
- [Blossom](./Blossom.md) — 시리즈의 다음 업그레이드(암호학이 아닌 블록 시간 관련)
- [zk_SNARKS](./zk_SNARKS.md) — 회로의 기반이 되는 영지식 기술

---

시리즈: [네트워크 업그레이드 색인](/start-here/network-upgrades) · 이전: [Overwinter](/zcash-tech/overwinter) · 다음: [Blossom](/zcash-tech/blossom)
