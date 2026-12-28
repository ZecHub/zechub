<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Zcash 지갑 동기화

> 동기화는 지갑이 자신의 거래정보 보호 자금을 찾는 과정입니다. Zcash은 서버에 검색을 맡길 수 없으므로 속도가 느리고, 각 지갑이 직접 일부 작업을 해야 합니다.

## 핵심 요약

- 거래정보 보호 거래는 세부 정보를 숨기므로, 서버는 비트코인처럼 거래정보 보호 잔액을 조회할 수 없습니다.
- 라이트 지갑은 lightwalletd 같은 서버에서 작은 압축 블록을 내려받고, 자신의 키로 관련 데이터를 로컬에서 복호화합니다.
- 블록을 복호화하고 처리하는 데 시간이 걸리므로, 지갑은 더 빨리 사용할 수 있도록 빠른 전략을 씁니다.
- 이러한 전략 대부분은 속도를 높이는 대신 메모리나 처리 능력을 더 사용합니다.

## 동기화가 어려운 이유

Zcash은 외부에 거래 세부 정보를 숨기기 위해 영지식 증명(zero-knowledge proofs)을 사용합니다. 체인을 잠긴 상자로 가득한 거대한 우편물 처리실이라고 생각해 보세요. 투명 코인이라면 담당자가 라벨을 읽고 어떤 상자가 여러분 것인지 알려줄 수 있습니다. Zcash에서는 라벨이 숨겨져 있으므로, 지갑이 키를 사용해 상자들을 조용히 하나씩 확인해야 합니다.

라이트 지갑은 전체 블록체인을 저장하지 않습니다. 서버에 의존하지만 서버는 거래 세부 정보를 볼 수 없으므로 “내 잔액은 얼마인가요?”라는 질문에 답할 수 없습니다. Zcash은 작업을 다음과 같이 나눠 처리합니다.

1. **압축 블록.** lightwalletd 같은 서버가 풀 노드에서 데이터를 가져와 지갑이 자신의 거래를 식별하는 데 필요한 정보만 남깁니다. 이러한 압축 블록은 전체 블록보다 훨씬 작습니다.
2. **로컬 복호화.** 지갑은 압축 블록을 내려받고, 자신의 키로 각 거래정보 보호 출력을 복호화해 봅니다. 복호화되는 출력이 지갑의 결제입니다. 이를 시험 복호화라고 합니다.
3. **로컬 기록 관리.** 노트를 사용하려면 지갑은 증인(witness)도 보관합니다. 이는 해당 노트가 커밋먼트 트리에 들어 있음을 증명합니다. 증인을 최신 상태로 유지하는 일도 동기화 작업의 일부입니다.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Merkle 트리: 8개의 거래를 각각 해시한 뒤 쌍으로 묶어 해시하고, 마지막에는 하나의 루트 해시를 만듭니다" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

압축 블록도 처리하는 데 시간이 걸리며, 특히 블록에 거래가 많으면 더 오래 걸립니다. 아래의 각 방법은 대기 시간을 줄이는 서로 다른 방식입니다. 서버 측 설명은 [라이트월렛 노드](/zcash-tech/lightwallet-nodes) 페이지를 참조하세요.

## 접근 방식 한눈에 보기

| 접근 방식 | 핵심 아이디어 | 적용 사례 | 상태 |
|---|---|---|---|
| 비선형 스캔과 동기화 전 사용 | 사용 가능한 노트가 있을 가능성이 높은 범위를 먼저 스캔합니다 | Zcash Android SDK(불안정 기능), Zingo의 [Pepper 동기화](/zcash-tech/pepper-sync) | Pepper 동기화는 공개되었으며, SDK 기능은 README에서 개발 중이었습니다 |
| Slipstream | 병렬 블록 가져오기, 희소 커밋먼트 트리, 지연 기록 저장 | Zodl의 개발사 Znewco가 공개(AGPL-3.0) | 공개됨. 벤치마크는 자체 측정 결과입니다 |
| Warp Sync | 시험 복호화를 재구현하고, 증인 업데이트 비용을 낮추며, 서버 측 스팸 필터를 사용합니다 | Ywallet 및 Zkool(“Warp Sync 2”) | Ywallet은 더 이상 유지 관리되지 않습니다. Zkool의 주장은 자체 주장입니다 |
| Blaze Sync | 최신 블록부터 역방향으로 스캔하고 동기화 단계를 병렬로 실행합니다 | Zecwallet | 과거 프로젝트: 유지 관리자가 2022년에 물러났습니다 |
| DAGSync | 알려진 노트에서 현재 미사용 노트까지 이어지는 사용 체인을 따라갑니다 | Jack Grigg(str4d)의 2022년 7월 제안 | 제안 단계이며, 실제 배포 여부는 확인되지 않았습니다 |
| 망각형 데이터 검색 | 요청한 내용을 숨긴 채 자신에게 필요한 데이터만 가져옵니다 | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | 연구 단계 |

## 동기화 전 사용과 비선형 스캔

동기화 전 사용을 이용하면 전체 동기화가 끝날 때까지 기다리지 않고 지갑을 연 직후 자금을 사용할 수 있습니다. 이는 블록을 비선형 순서로 스캔하는 방식으로 작동합니다. 체인을 오래된 블록부터 최신 블록까지 처리하는 대신, 지갑은 여러 범위를 스캔하며 오래된 블록을 내려받는 동안 최근 거래를 찾습니다. 최근의 미사용 노트를 찾으면 그 노트를 즉시 사용할 수 있습니다. 그 대가로 메모리와 처리 능력을 조금 더 사용합니다.

Zcash Android SDK README는 불안정 기능 목록에 “Spend-before-Sync” 알고리즘을 기재하고, 압축 블록 처리기가 lightwalletd 서버에서 블록을 비선형 순서로 처리한다고 설명합니다. 또한 이 기능은 아직 개발 중이라고 밝힙니다. 같은 README에는 지원 종료 안내가 있으며, SDK의 마지막 릴리스가 4.0.0이라고 적혀 있습니다. 따라서 지갑에서 사용하는 SDK를 확인하세요.

Zingo의 [Pepper 동기화](/zcash-tech/pepper-sync)는 이 아이디어를 구현해 공개한 사례입니다. 이 크레이트는 블록 범위에 우선순위를 부여하고 우선순위가 가장 높은 범위부터 스캔하며, 일시 중지와 재개도 지원합니다.

## Slipstream

Slipstream은 Zcash 라이트 지갑용 오픈 소스 동기화 엔진입니다. Rust으로 작성되었으며, GitHub의 zodl-inc 조직 아래에서 Znewco, Inc.(Zcash Open Development Lab)가 유지 관리합니다. 암호화와 지갑 로직은 수정되지 않은 librustzcash 크레이트에 맡기고, 병렬 블록 가져오기, 희소 커밋먼트 트리, 지연 기록 저장, 최신 블록 추적, Tor 전송 정책을 조율합니다. README에 따르면 기준 경로와 동일한 지갑 데이터베이스를 만듭니다.

README에는 한 지갑을 4개 기기에서 측정한 벤치마크가 있습니다. M4 칩이 탑재된 MacBook Pro에서는 기준 SDK의 22분 30초와 비교해 약 20초 만에 동기화되었고, 2016년형 iPad에서는 기준 SDK의 1시간과 비교해 4분 43초가 걸렸다고 보고합니다. 이는 프로젝트 자체 측정 결과이며 독립 테스트가 아니고, 지갑과 기기에 따라 달라집니다. 프로젝트는 AGPL-3.0-only 라이선스로 제공되며 상용 라이선스도 이용할 수 있습니다.

별도로, 2026년 6월 25일자 ZecHub 뉴스레터는 Zodl 3.6.0이 새 지갑을 현재 체인 끝에서 동기화하고 불필요한 스캔을 건너뛴다고 전했습니다.

## Warp Sync

Warp는 Ywallet의 개발자 Hanh가 만든 동기화 엔진입니다. 2024년 9월 6일 Zcash 커뮤니티 포럼에서 얼리 액세스로 발표되었으며, Ywallet의 엔진을 대체하기 위한 것입니다. 게시물에 따르면 시험 복호화를 재구현했고, 증인을 업데이트하기 위해 스팸 노트 커밋먼트를 보내고 해시하던 작업을 중단했으며, 출력이 32개를 넘는 거래를 버리는 서버 측 스팸 필터를 사용합니다. 또한 처리량이 많은 블록 범위를 더 작은 구간으로 나눕니다.

개발자가 직접 진행한 테스트에서는 로컬 서버를 사용하는 Mac Air M1에서 Sapling 활성화 시점부터 지갑을 약 5분 만에 동기화했습니다. 스팸 필터를 끄면 1시간 26분이 걸렸습니다. 포럼 이용자는 원격 서버를 사용하는 Intel i7에서 약 8분이 걸렸다고 보고했습니다. 해당 테스트에서 필터가 거래 7건을 잘못 버렸으며, 이는 필터링에 따르는 절충점을 보여줍니다. 이 수치는 개발자와 이용자가 제시한 것으로 독립적인 벤치마크가 아닙니다. [포럼 스레드](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722)와 [Warp Sync](https://ywallet.app/warp/)를 참조하세요.

> Ywallet은 더 이상 유지 관리되지 않으며 Ironwood용으로 업데이트되지 않으므로, 지금 설치할 지갑은 아닙니다. 후속 제품은 Zkool이며, 스스로 Ywallet의 후속 제품이라고 설명하고 “Warp Sync 2”로 동기화한다고 밝힙니다. 이 속도 주장은 개발자 자체 주장입니다.

## Blaze Sync

Zecwallet 팀이 개발한 Blaze Sync는 최신 블록부터 시작해 블록체인을 역방향으로 스캔했습니다. 이를 통해 지갑은 받은 노트보다 사용된 노트를 먼저 찾고, 전체 동기화가 끝나기 전에 미사용 노트를 사용할 수 있게 했습니다. 또한 동기화 단계(블록 내려받기, 시험 복호화, 증인 업데이트)를 분리해 병렬로 실행했습니다. 속도를 높이는 대신 메모리와 CPU를 더 사용했습니다. 이는 과거 프로젝트입니다. 2022년 5월, Zecwallet의 유지 관리자는 물러난다고 발표하며 새 팀이 없으면 향후 6개월 동안 지갑 지원이 중단될 것이라고 밝혔습니다([포럼 스레드](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). 2022년 6월에는 커뮤니티 포크가 zingolabs 조직 아래에 등장했습니다.

## DAGSync

DAGSync는 Jack Grigg(str4d)가 2022년 7월 20일 제안한 지갑 동기화 알고리즘입니다. 지갑의 거래는 방향성 비순환 그래프(DAG)를 이룹니다. 자금은 원본 거래에서 사용 거래를 거쳐 미사용 노트로 흘러갑니다. DAGSync는 체인을 선형으로 스캔하는 대신, 알려진 노트에서 지갑의 현재 미사용 노트까지 이어지는 사용 체인을 표적 복호화로 따라갑니다. 목표는 먼저 사용 가능한 잔액의 하한을 제시하고 나중에 전체 잔액을 확정하는 것입니다. 게시 당시 글에는 ECC 핵심 팀이 Zcash Rust 크레이트에 이를 구현하고 있다고 적혀 있었습니다. 글에는 실제로 배포되었는지 언급이 없으며, 이 페이지에서도 확인할 수 없었습니다. [원문 게시물](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)을 참조하세요.

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="노드 5개(a부터 e까지)로 이루어진 방향성 비순환 그래프. 화살표는 앞으로만 향하며 노드로 되돌아가지 않습니다" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## 25초 블록은 동기화를 느리게 하나요?

NU7은 목표 블록 시간을 75초에서 25초로 줄였으므로 지갑에 보이는 블록 수가 3배가 됩니다. 25초 제안과 함께 공개된 커뮤니티 벤치마크는 실제 메인넷 거래가 담긴 모의 lightwalletd을 사용해 iPhone 17 시뮬레이터에서 Zodl의 Swift SDK(v0.18.1-beta) 스캔 시간을 측정했습니다. Orchard 작업 수가 같을 때 블록 수를 3배로 늘리면 스캔 시간이 약 18밀리초(약 2%) 늘었습니다. 작성자는 스캔 비용이 블록 수보다 작업 수에 따라 달라진다고 결론 내렸습니다. 작성자가 제안의 공동 작성자이고, 실제 기기가 아니라 시뮬레이터에서 테스트했으며, 다운로드 시간은 측정하지 않았으므로 제한적인 결과로 봐야 합니다([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## 더 빠른 스캔을 넘어서

스캔 속도가 빨라져도 지갑은 여전히 많은 데이터를 살펴봐야 합니다. 이를 피하려는 연구 방향이 2가지 있습니다.

- **망각형 데이터 검색.** Zcash Foundation은 지갑 이용자에게 영향을 주는 최근 성능 문제를 해결할 수 있는지 알아보기 위해 [망각형 메시지 검색(OMR)](https://zfnd.org/oblivious-message-retrieval/)을 연구해 왔습니다. [비공개 정보 검색](/zcash-tech/private-information-retrieval)을 사용하면 서버에 어떤 항목을 요청했는지 알리지 않고 지갑이 해당 항목을 가져올 수 있습니다.
- **결제 세부 정보를 오프체인으로 옮기기.** [프로젝트 Tachyon](/zcash-tech/project-tachyon)은 결제 비밀 정보를 전달하는 데 블록체인을 더 이상 사용하지 말자는 제안입니다. 그러면 지갑은 시험 복호화를 전혀 하지 않아도 됩니다. 아직 실제로 운영되지는 않습니다.

Zcash Security의 [확장 가능한 비공개 메시징](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) 게시물도 같은 문제를 다룹니다. 일부 지갑은 주소에 해당하는 데이터를 제외한 모든 메모 데이터를 내려받기도 합니다. 이는 프라이버시를 높이는 대신 추가 자원을 사용합니다.

## 흔한 실수

- **서버가 잔액을 안다고 생각하기.** 서버는 압축 블록만 전달합니다. 지갑이 자신의 키로 로컬에서 블록을 복호화하고 해석합니다.
- **동기화를 너무 일찍 중단하기.** 일부 방식은 동기화 완료 전에 최근 사용 가능 자금을 제공하지만, 오래된 거래 내역과 노트는 여전히 처리 중일 수 있습니다.
- **Zcash 동기화를 투명 체인 동기화와 비교하기.** 프라이버시를 지키려면 속도가 느려질 수 있습니다. 공개 코인 서버라면 계정을 공개적으로 읽어 처리할 작업을 지갑이 직접 합니다.

## 자주 묻는 질문

<FaqItem q="지갑 동기화에 왜 이렇게 오래 걸리나요?">

지갑은 거래정보 보호 출력을 직접 복호화해 봐야 하며, 필요한 작업량은 받은 결제 수가 아니라 체인의 크기에 따라 달라집니다. 한동안 닫혀 있던 지갑은 따라잡아야 할 데이터가 더 많습니다.

</FaqItem>

<FaqItem q="동기화할 때 서버가 잔액을 알 수 있나요?">

아니요. 서버는 압축 블록을 보내며, 어떤 출력이 복호화되는지 알 수 없습니다. 라이트 지갑 서버가 여전히 관찰할 수 있는 정보는 [라이트월렛 노드](/zcash-tech/lightwallet-nodes) 페이지에서 설명합니다.

</FaqItem>

<FaqItem q="동기화가 끝나기 전에 사용할 수 있나요?">

비선형 스캔을 하는 지갑에서는 이미 찾은 노트에 한해 사용할 수 있습니다. 오래된 거래 내역은 계속 불러오는 중일 수 있습니다.

</FaqItem>

<FaqItem q="동기화 속도가 빨라질까요?">

여러 팀이 작업 중이며 일부는 벤치마크를 공개하지만, 그 수치는 프로젝트 자체 측정 결과입니다. 망각형 데이터 검색과 Tachyon처럼 스캔 자체를 피하는 접근 방식은 연구 또는 제안 단계이며 아직 실제로 운영되지 않습니다.

</FaqItem>

## 관련 페이지

- [라이트월렛 노드](/zcash-tech/lightwallet-nodes) - 라이트 지갑이 의존하는 lightwalletd 인프라
- [뷰잉 키](/zcash-tech/viewing-keys) - 지갑이 자신의 노트를 감지하고 복호화할 때 사용하는 키
- [Pepper 동기화](/zcash-tech/pepper-sync) - 비선형 스캔을 지원하는 Zingo의 동기화 엔진
- [비공개 정보 검색](/zcash-tech/private-information-retrieval) - 요청한 내용을 공개하지 않고 데이터를 가져오는 방법
- [프로젝트 Tachyon](/zcash-tech/project-tachyon) - 시험 복호화를 없애려는 제안
- [지갑 생일 높이](/using-zcash/wallet-birthday-height) - 지갑 복원 시 스캔을 시작하는 블록
- [FROST](/zcash-tech/frost) - 거래정보 보호 ZEC을 위한 분산 서명 권한

## 자료

- [Slipstream의 GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: 그래프 기반 Zcash 지갑](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [망각형 메시지 검색](https://zfnd.org/oblivious-message-retrieval/)
- [확장 가능한 비공개 화폐에는 확장 가능한 비공개 메시징이 필요합니다](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
