<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 수정"/>
</a>

# Zcash 지갑 동기화

> 동기화는 지갑이 자신의 거래정보 보호 자금을 찾는 과정입니다. Zcash 서버에 검색을 맡길 수 없기 때문에 느리며, 각 지갑이 직접 일부 작업을 해야 합니다.

## 요약

- 거래정보 보호 거래는 세부 정보를 숨기므로, 서버가 비트코인처럼 거래정보 보호 잔액을 조회할 수 없습니다.
- 라이트 지갑은 lightwalletd 같은 서버에서 작고 압축된 블록을 다운로드하고, 키를 사용해 관련 데이터를 로컬에서 복호화합니다.
- 블록을 복호화하고 처리하는 데 시간이 걸리므로, 지갑은 더 빨리 사용할 수 있도록 빠른 전략을 씁니다.
- 이러한 전략은 대부분 속도를 높이는 대신 메모리나 처리 능력을 더 사용합니다.

## 동기화가 어려운 이유

Zcash은 영지식 증명으로 외부인에게 거래 세부 정보를 숨깁니다. 체인을 잠긴 상자로 가득한 거대한 우편물 처리실이라고 생각해 보세요. 투명 코인에서는 담당자가 라벨을 읽고 어떤 상자가 여러분의 것인지 알려줄 수 있습니다. Zcash에서는 라벨이 숨겨져 있으므로 지갑이 키를 가지고 조용히 직접 상자를 하나씩 확인해야 합니다.

라이트 지갑은 전체 블록체인을 저장하지 않습니다. 서버에 의존하지만 서버는 거래 세부 정보를 볼 수 없으므로 “내 잔액이 얼마인가요?”라는 질문에 답할 수 없습니다. Zcash은 작업을 다음과 같이 나눠 해결합니다.

1. **압축 블록.** lightwalletd 같은 서버는 풀 노드에서 데이터를 가져와 지갑이 자신의 거래를 식별하는 데 필요한 정보만 남깁니다. 이 압축 블록은 전체 블록보다 훨씬 작습니다.
2. **로컬 복호화.** 지갑은 압축 블록을 다운로드하고 각 거래정보 보호 출력을 자체 키로 복호화해 봅니다. 복호화되는 항목이 지갑의 결제입니다. 이를 시험 복호화라고 합니다.
3. **로컬 기록 관리.** 노트를 사용하려면 지갑은 해당 노트가 커밋먼트 트리에 있다는 증명인 위트니스도 보관합니다. 위트니스를 최신 상태로 유지하는 것도 동기화 작업의 일부입니다.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Merkle 트리: 8개의 거래를 각각 해시한 다음 쌍으로 해시하고, 마지막 하나의 루트 해시까지 이어집니다" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

압축 블록도 처리하는 데 시간이 걸리며, 특히 블록에 거래가 많이 들어 있을 때 그렇습니다. 아래의 각 방법은 이 대기 시간을 줄이는 서로 다른 방식입니다. 서버 측 내용은 [라이트월렛 노드](/zcash-tech/lightwallet-nodes)를 참조하세요.

## 접근 방식 한눈에 보기

| 접근 방식 | 핵심 아이디어 | 사용 사례 | 상태 |
|---|---|---|---|
| 비선형 스캔 및 동기화 전 사용 | 사용 가능한 노트가 있을 가능성이 높은 범위를 먼저 스캔합니다 | Zcash Android SDK (불안정 기능), Zingo의 [Pepper 동기화](/zcash-tech/pepper-sync) | Pepper Sync는 공개되었으며, SDK 기능은 README에서 개발 중인 것으로 표시되어 있습니다 |
| Slipstream | 병렬 블록 가져오기, 희소 커밋먼트 트리, 지연 기록 저장 | Zodl을 만든 Znewco가 공개했습니다 (AGPL-3.0) | 공개됨. 벤치마크는 자체 측정 결과입니다 |
| Warp Sync | 시험 복호화를 재구현하고, 위트니스 업데이트 비용을 낮추며, 서버 측 스팸 필터를 사용합니다 | Ywallet 및 Zkool (“Warp Sync 2”) | Ywallet은 더 이상 유지 관리되지 않습니다. Zkool의 주장은 자체 주장입니다 |
| Blaze Sync | 최신 블록부터 역방향으로 스캔하고 동기화 단계를 병렬로 실행합니다 | Zecwallet | 과거 사례: 유지 관리자가 2022년에 물러났습니다 |
| DAGSync | 알려진 노트에서 현재 미사용 노트까지 이어지는 사용 체인을 따라갑니다 | Jack Grigg (str4d)의 제안, 2022년 7월 | 제안 단계이며, 실제 배포 여부는 확인되지 않았습니다 |
| 은밀한 검색 | 요청한 데이터가 무엇인지 숨기면서 자신의 데이터만 가져옵니다 | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | 연구 단계 |

## 동기화 전 사용 및 비선형 스캔

동기화 전 사용을 사용하면 전체 동기화가 끝날 때까지 기다리지 않고 지갑을 연 직후 자금을 사용할 수 있습니다. 블록을 비선형 순서로 스캔하는 방식입니다. 체인을 가장 오래된 블록부터 최신 블록 순으로 처리하는 대신, 지갑은 여러 범위를 스캔합니다. 보통 오래된 블록을 계속 다운로드하는 동안 최근 거래를 찾습니다. 최근 미사용 노트를 찾으면 즉시 사용할 수 있습니다. 그 대가로 메모리와 처리 능력을 조금 더 사용합니다.

Zcash Android SDK README에는 불안정 기능 중 하나로 “동기화 전 사용” 알고리즘이 나옵니다. 압축 블록 프로세서가 lightwalletd 서버의 블록을 비선형 순서로 처리하며, 이 기능은 아직 개발 중이라고 설명합니다. 같은 README에는 지원 종료 안내도 있어 SDK의 최종 릴리스가 버전 4.0.0이라고 나와 있으므로, 지갑에서 어떤 SDK를 사용하는지 확인하세요.

Zingo의 [Pepper 동기화](/zcash-tech/pepper-sync)는 이 아이디어를 구현해 공개한 사례입니다. 해당 크레이트는 블록 범위에 우선순위를 부여하고 가장 높은 범위부터 스캔하며, 일시 중지와 재개도 지원합니다.

## Slipstream

Slipstream은 Znewco, Inc. (Zcash Open Development Lab)가 GitHub의 zodl-inc 조직에서 유지 관리하는 Zcash 라이트 지갑용 오픈 소스 동기화 엔진으로, Rust로 작성되었습니다. 암호화와 지갑 로직은 수정하지 않은 librustzcash 크레이트에 맡기고, 병렬 블록 가져오기, 희소 커밋먼트 트리, 지연 기록 저장, 최신 블록 추적, Tor 전송 정책을 조율합니다. README에 따르면 기준 경로와 동일한 지갑 데이터베이스를 생성합니다.

README에는 한 지갑을 4개 기기에서 측정한 벤치마크가 있습니다. M4 칩이 탑재된 MacBook Pro에서는 기준 SDK의 22분 30초와 비교해 약 20초 만에 동기화했다고 보고합니다. 2016년형 iPad에서는 기준 SDK의 1시간과 비교해 4분 43초가 걸렸다고 보고합니다. 이는 프로젝트 자체 측정 결과이지 독립적인 테스트가 아니며, 지갑과 기기에 따라 달라집니다. 프로젝트는 AGPL-3.0-only 라이선스로 제공되며 상용 라이선스도 이용할 수 있습니다.

별도로, 2026년 6월 25일자 ZecHub 뉴스레터는 Zodl 3.6.0이 새 지갑을 현재 체인 끝에서 동기화하고 불필요한 스캔을 건너뛴다고 전했습니다.

## Warp Sync

Warp는 Ywallet 개발자 Hanh가 만든 동기화 엔진입니다. 2024년 9월 6일 Zcash 커뮤니티 포럼에서 조기 액세스로 발표되었으며, Ywallet의 엔진을 대체하기 위한 것입니다. 게시물에 따르면 시험 복호화를 재구현했고, 위트니스만 업데이트하기 위해 스팸 노트 커밋먼트를 전송하고 해시하는 일을 중단했으며, 출력이 32개를 초과하는 거래를 버리는 서버 측 스팸 필터를 사용합니다. 또한 블록의 처리량이 많은 범위를 더 작은 구간으로 나눕니다.

개발자 본인의 테스트에서는 로컬 서버를 사용해 Mac Air M1에서 Sapling 활성화 이후 지갑을 약 5분 만에 동기화했습니다. 스팸 필터가 없을 때는 1시간 26분이 걸렸습니다. 한 포럼 이용자는 원격 서버를 사용해 Intel i7에서 약 8분이 걸렸다고 보고했습니다. 해당 테스트에서는 필터가 거래 7건을 잘못 제외하기도 했으며, 이는 필터링의 상충 효과를 보여줍니다. 이 수치는 개발자와 이용자가 제시한 것으로 독립적인 벤치마크 결과가 아닙니다. [포럼 토론글](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) 및 [Warp Sync](https://ywallet.app/warp/)를 참조하세요.

> Ywallet은 더 이상 유지 관리되지 않으며 Ironwood용 업데이트도 제공되지 않으므로, 현재 설치할 지갑이 아닙니다. 후속 제품인 Zkool은 Ywallet의 후속 제품이라고 소개하며 “Warp Sync 2”로 동기화한다고 설명합니다. 속도 주장은 개발자들의 자체 주장입니다.

## Blaze Sync

Zecwallet 팀이 개발한 Blaze Sync는 최신 블록부터 시작해 블록체인을 역방향으로 스캔했습니다. 이 방식으로 지갑은 받은 노트보다 사용된 노트를 먼저 찾아 전체 동기화를 기다리지 않고 미사용 노트를 사용할 수 있게 합니다. 또한 블록 다운로드, 시험 복호화, 위트니스 업데이트 등 동기화 단계를 분리해 병렬로 실행했습니다. 속도를 높이는 대신 메모리와 CPU를 더 사용했습니다. 이는 과거 사례입니다. 2022년 5월 Zecwallet의 유지 관리자는 물러난다고 발표하면서 새 팀이 없으면 앞으로 6개월 동안 지갑의 지원을 종료하겠다고 밝혔습니다 ([포럼 토론글](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). 커뮤니티 포크는 2022년 6월 zingolabs 조직에서 등장했습니다.

## DAGSync

DAGSync는 Jack Grigg (str4d)가 2022년 7월 20일에 제안한 지갑 동기화 알고리즘입니다. 지갑의 거래는 방향성 비순환 그래프 (DAG)를 이룹니다. 자금은 원본 거래에서 사용 거래를 거쳐 미사용 노트로 흘러갑니다. 체인을 선형으로 스캔하는 대신 DAGSync는 알려진 노트에서 지갑의 현재 미사용 노트까지 이어지는 사용 체인을 따라가며, 대상이 지정된 복호화를 수행합니다. 목표는 잔액의 사용 가능한 하한을 먼저 제공하고 전체 잔액은 나중에 확정하는 것입니다. 글이 게시될 당시 ECC 핵심 팀은 이를 Zcash Rust 크레이트에 구현 중이라고 했습니다. 글에는 실제 배포 여부가 나오지 않으며, 이 페이지에서도 확인할 수 없었습니다. [원문 게시물](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)을 참조하세요.

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="노드 5개 a부터 e까지로 이루어진 방향성 비순환 그래프. 화살표는 앞으로만 향하며 어떤 노드로도 되돌아가지 않습니다" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## 25초 블록은 동기화를 늦추나요?

NU7은 목표 블록 시간을 75초에서 25초로 줄여 지갑이 3배 많은 블록을 처리하게 했습니다. 25초 제안에 대해 공개된 커뮤니티 벤치마크는 실제 메인넷 거래가 담긴 모의 lightwalletd를 사용해 iPhone 17 시뮬레이터에서 Zodl의 Swift SDK (v0.18.1-beta) 스캔 시간을 측정했습니다. Orchard 작업 수를 동일하게 유지했을 때 블록 수를 3배로 늘리면 스캔 시간이 약 18밀리초 (약 2%) 증가했습니다. 작성자는 스캔 비용이 블록 수가 아니라 작업 수에 따라 달라진다고 결론지었습니다. 작성자는 제안서를 공동 작성했고 실제 기기가 아닌 시뮬레이터에서 테스트했으며 다운로드 시간은 측정하지 않았으므로, 제한적인 결과로 보아야 합니다 ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## 더 빠른 스캔 그 이상

스캔 속도가 빨라져도 지갑이 많은 데이터를 처리해야 한다는 점은 변하지 않습니다. 이를 피하려는 두 가지 연구 방향이 있습니다.

- **은밀한 검색.** Zcash Foundation는 지갑 이용자에게 영향을 미치는 최근의 성능 문제를 해결할 수 있는지 알아보기 위해 [은밀한 메시지 검색 (OMR)](https://zfnd.org/oblivious-message-retrieval/)을 연구했습니다. [비공개 정보 검색](/zcash-tech/private-information-retrieval)을 사용하면 서버가 어떤 항목인지 알지 못한 채 지갑이 항목을 가져올 수 있습니다.
- **결제 세부 정보를 오프체인으로 옮기기.** [프로젝트 Tachyon](/zcash-tech/project-tachyon)은 결제 비밀 정보를 전달할 때 블록체인을 사용하지 않도록 하는 제안으로, 지갑에서 시험 복호화를 아예 하지 않아도 되게 합니다. 아직 운영 중인 시스템은 아닙니다.

Zcash Security의 [확장 가능한 비공개 메시징](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) 게시물도 같은 문제를 다룹니다. 일부 지갑은 주소에 속하는 메모를 제외한 모든 메모 데이터를 다운로드하기도 합니다. 이는 프라이버시를 높이는 대신 추가 자원을 사용합니다.

## 자주 하는 실수

- **서버가 잔액을 안다고 생각하기.** 서버는 압축 블록만 전달합니다. 지갑이 자체 키로 로컬에서 이를 복호화하고 해석합니다.
- **동기화를 너무 일찍 중단하기.** 일부 방식에서는 동기화가 끝나기 전에 최근의 사용 가능한 자금을 쓸 수 있지만, 이전 기록과 노트는 계속 처리 중일 수 있습니다.
- **Zcash 동기화를 투명 체인 동기화와 비교하기.** 프라이버시를 지키는 데 더 느린 방식이 필요할 수 있습니다. 공개 코인 서버라면 계정을 공개적으로 읽어서 처리할 작업을 지갑이 직접 수행합니다.

## 자주 묻는 질문

<FaqItem q="Why does my wallet take so long to sync?">

지갑은 거래정보 보호 출력을 직접 복호화해 봐야 하며, 그 작업량은 받은 결제 건수가 아니라 체인의 크기에 따라 달라집니다. 지갑을 한동안 닫아 두었다면 처리해야 할 내용이 더 많습니다.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

아니요. 서버는 압축 블록을 보내며, 어떤 출력이 여러분의 키로 복호화되는지 알 수 없습니다. 라이트 지갑 서버가 여전히 관찰할 수 있는 내용은 [라이트월렛 노드](/zcash-tech/lightwallet-nodes) 페이지에서 확인할 수 있습니다.

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

비선형 스캔을 하는 지갑에서는 가능합니다. 지갑이 이미 찾은 노트를 사용할 수 있습니다. 이전 기록은 계속 로드 중일 수 있습니다.

</FaqItem>

<FaqItem q="Will syncing get faster?">

여러 팀이 개선을 진행하고 일부는 벤치마크를 공개하지만, 해당 수치는 프로젝트 자체 측정 결과입니다. 은밀한 검색이나 Tachyon처럼 스캔 자체를 피하려는 방식은 연구 또는 제안 단계이며 아직 운영 중이 아닙니다.

</FaqItem>

## 관련 페이지

- [라이트월렛 노드](/zcash-tech/lightwallet-nodes) - 라이트 지갑이 의존하는 lightwalletd 인프라
- [뷰잉 키](/zcash-tech/viewing-keys) - 지갑이 자체 노트를 감지하고 복호화하는 데 사용하는 키
- [Pepper 동기화](/zcash-tech/pepper-sync) - 비선형 스캔을 지원하는 Zingo의 동기화 엔진
- [비공개 정보 검색](/zcash-tech/private-information-retrieval) - 요청한 정보를 드러내지 않고 데이터를 가져오는 방법
- [프로젝트 Tachyon](/zcash-tech/project-tachyon) - 시험 복호화를 없애려는 제안
- [FROST](/zcash-tech/frost) - 거래정보 보호 ZEC을 위한 분산 서명 권한

## 자료

- [Slipstream, GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: 그래프 인식형 Zcash 지갑](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [은밀한 메시지 검색](https://zfnd.org/oblivious-message-retrieval/)
- [확장 가능한 비공개 화폐에는 확장 가능한 비공개 메시징이 필요합니다](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
