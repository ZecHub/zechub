<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 지갑 동기화

> 동기화는 지갑이 자체 거래정보 보호 자금을 찾는 과정입니다. Zcash에서는 서버가 대신 찾아볼 수 없으므로 각 지갑이 직접 작업을 일부 수행해야 합니다. 그래서 동기화는 느립니다.

## 요약

- 서버는 거래정보 보호 거래의 세부 정보가 숨겨져 있기 때문에 비트코인처럼 거래정보 보호 잔액을 조회할 수 없습니다.
- 라이트 지갑은 lightwalletd 같은 서버에서 작은 컴팩트 블록(컴팩트 블록)을 내려받고, 관련 데이터를 키로 로컬에서 복호화합니다.
- 블록을 복호화하고 처리하는 데 시간이 걸리므로, 지갑은 더 빨리 결제할 수 있도록 속도를 높이는 전략을 사용합니다.
- 이러한 전략은 대부분 속도를 높이는 대신 메모리나 처리 능력을 더 사용합니다.

## 동기화가 어려운 이유

Zcash는 영지식 증명(Zero-knowledge proofs)을 사용해 외부에 거래 세부 정보가 드러나지 않도록 합니다. 체인을 잠긴 상자가 가득한 거대한 우편물 분류실이라고 생각해 보세요. 투명 코인이라면 직원이 상자의 라벨을 읽고 어느 상자가 여러분의 것인지 알려줄 수 있습니다. Zcash에서는 라벨이 숨겨져 있으므로 지갑이 키를 가지고 조용히 상자를 하나씩 확인해야 합니다.

라이트 지갑은 블록체인 전체를 저장하지 않습니다. 대신 서버에 의존하지만, 서버는 거래 세부 정보를 볼 수 없으므로 “잔액이 얼마인가요?”라는 질문에 답할 수 없습니다. Zcash에서는 작업을 다음과 같이 나눕니다.

1. **컴팩트 블록.** lightwalletd 같은 서버는 풀 노드(Full node)에서 데이터를 가져와 지갑이 거래를 식별하는 데 필요한 정보만 남깁니다. 이 컴팩트 블록은 전체 블록보다 훨씬 작습니다.
2. **로컬 복호화.** 지갑은 컴팩트 블록을 내려받아 자체 키로 각 거래정보 보호 출력의 복호화를 시도합니다. 복호화되는 출력이 지갑의 결제입니다. 이를 시도 복호화(trial decryption)라고 합니다.
3. **로컬 기록 관리.** 노트를 결제하려면 지갑은 노트가 커밋먼트 트리에 포함되어 있음을 증명하는 위트니스도 보관해야 합니다. 위트니스를 최신 상태로 유지하는 것도 동기화 작업의 일부입니다.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

컴팩트 블록도 처리하는 데 시간이 걸리며, 특히 블록에 거래가 많이 들어 있으면 더 오래 걸립니다. 아래의 각 방법은 기다리는 시간을 줄이는 서로 다른 방법입니다. 서버 측 내용은 [라이트월렛 노드](/zcash-tech/lightwallet-nodes)를 참고하세요.

## 접근 방식 한눈에 보기

| 접근 방식 | 핵심 아이디어 | 적용된 곳 | 상태 |
|---|---|---|---|
| 비선형 스캔 및 동기화 전 지출 | 결제 가능한 노트가 있을 가능성이 높은 구간부터 스캔합니다 | Zcash Android SDK(불안정 기능), Zingo의 [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync는 공개되었으며, SDK 기능은 README에서 아직 개발 중이라고 설명합니다 |
| Slipstream | 병렬 블록 가져오기, 희소 커밋먼트 트리, 지연 기록 저장 | Zodl를 만든 회사 Znewco가 공개(AGPL-3.0) | 공개됨. 벤치마크는 자체 측정 결과입니다 |
| Warp Sync | 시도 복호화 재구현, 위트니스 갱신 비용 절감, 서버 측 스팸 필터 | Ywallet 및 Zkool(“Warp Sync 2”) | Ywallet는 더 이상 유지 관리되지 않습니다. Zkool의 성능 주장은 자체 주장입니다 |
| Blaze Sync | 최신 블록부터 역방향으로 스캔하고 동기화 단계를 병렬로 실행합니다 | Zecwallet | 과거 방식입니다. 유지 관리자가 2022년에 물러났습니다 |
| DAGSync | 알려진 노트에서 현재 미사용 노트로 이어지는 지출 체인을 따라갑니다 | Jack Grigg(str4d)가 2022년 7월에 제안 | 제안 단계이며, 실제 출시 여부는 확인되지 않았습니다 |
| 망각형 검색 | 요청한 항목을 숨기면서 필요한 데이터만 가져옵니다 | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | 연구 단계 |

## 동기화 전 지출 및 비선형 스캔

동기화 전 지출을 사용하면 전체 동기화가 끝날 때까지 기다리지 않고 지갑을 연 직후 자금을 사용할 수 있습니다. 이 방식은 블록을 비선형 순서로 스캔합니다. 체인을 오래된 블록부터 최신 블록 순서로 처리하는 대신, 지갑은 여러 구간을 스캔하며 보통 오래된 블록을 계속 내려받는 동안 최근 거래를 찾습니다. 최근의 미사용 노트를 찾으면 해당 노트를 즉시 결제에 사용할 수 있습니다. 그 대가로 메모리와 처리 능력이 조금 더 필요합니다.

Zcash Android SDK README에는 불안정 기능 중 하나로 “동기화 전 지출” 알고리즘이 나옵니다. README는 컴팩트 블록 처리기가 lightwalletd 서버의 블록을 비선형 순서로 처리하며, 해당 기능은 아직 개발 중이라고 설명합니다. 같은 README에는 지원 종료 안내도 포함되어 있으며, SDK의 최종 릴리스 버전이 4.0.0이라고 명시되어 있습니다. 따라서 지갑에서 어떤 SDK를 사용하는지 확인하세요.

Zingo의 [Pepper Sync](/zcash-tech/pepper-sync)는 이 아이디어를 구현해 공개한 사례입니다. 이 크레이트는 블록 구간에 우선순위를 부여해 우선순위가 가장 높은 구간부터 스캔하며, 일시 중지했다가 다시 시작할 수도 있습니다.

## Slipstream

Slipstream는 Znewco, Inc.(Zcash Open Development Lab)가 GitHub의 zodl-inc 조직에서 유지 관리하는 Zcash 라이트 지갑용 오픈소스 동기화 엔진으로, Rust로 작성되었습니다. 이 엔진은 암호화와 지갑 로직을 수정되지 않은 librustzcash 크레이트에 맡기고, 병렬 블록 가져오기, 희소 커밋먼트 트리, 지연 기록 저장, 체인 끝부분 따라가기, Tor 전송 정책을 조율합니다. README에 따르면 기준 구현과 동일한 지갑 데이터베이스를 생성합니다.

README에는 기기 4대에서 지갑 1개를 사용해 수행한 벤치마크가 실려 있습니다. M4 칩이 탑재된 MacBook Pro에서는 기준 SDK의 22분 30초와 비교해 약 20초 만에 동기화했다고 보고했습니다. 2016년형 iPad에서는 기준 SDK의 1시간과 비교해 4분 43초가 걸렸다고 보고했습니다. 이는 프로젝트가 자체 측정한 결과이며 독립적인 테스트가 아닙니다. 지갑과 기기에 따라서도 결과가 달라집니다. 이 프로젝트는 AGPL-3.0-only 라이선스를 따르며, 상용 라이선스도 제공됩니다.

별도로, 2026년 6월 25일자 ZecHub 뉴스레터에서는 Zodl 3.6.0이 새 지갑을 현재 체인 끝부분에서 동기화하고 불필요한 스캔을 건너뛴다고 전했습니다.

## Warp Sync

Warp는 Ywallet의 개발자인 Hanh가 만든 동기화 엔진입니다. 2024년 9월 6일 Zcash Community Forum에서 얼리 액세스로 발표되었으며, Ywallet의 엔진을 대체하기 위한 것이었습니다. 게시물에 따르면 Warp는 시도 복호화를 재구현하고, 위트니스를 갱신하기 위해 스팸 노트 커밋먼트를 전송하고 해시하던 작업을 중단하며, 출력이 32개를 초과하는 거래를 버리는 서버 측 스팸 필터를 사용합니다. 또한 블록이 많이 쌓인 구간을 더 작은 부분으로 나눕니다.

개발자가 직접 진행한 테스트에서는 로컬 서버를 사용해 Mac Air M1에서 Sapling 활성화 이후의 지갑을 약 5분 만에 동기화했습니다. 스팸 필터를 사용하지 않았을 때는 1시간 26분이 걸렸습니다. 포럼 이용자는 원격 서버를 사용한 Intel i7에서 약 8분이 걸렸다고 보고했습니다. 해당 테스트에서는 필터가 거래 7건을 잘못 버리기도 했으며, 이는 필터링에 따른 절충점을 보여줍니다. 이 수치는 개발자와 이용자가 제시한 결과이며 독립적인 벤치마크가 아닙니다. [포럼 스레드](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722)와 [Warp Sync](https://ywallet.app/warp/)를 참고하세요.

> Ywallet는 더 이상 유지 관리되지 않으며 Ironwood용으로 업데이트되지 않으므로, 오늘 설치할 지갑은 아닙니다. 후속 제품은 Zkool입니다. 이 제품은 스스로를 Ywallet의 후속 제품이라고 설명하며 “Warp Sync 2”로 동기화한다고 합니다. 이 속도 주장은 개발자들의 자체 주장입니다.

## Blaze Sync

Zecwallet 팀이 개발한 Blaze Sync는 최신 블록부터 시작해 블록체인을 역방향으로 스캔했습니다. 이를 통해 지갑은 수신한 노트보다 이미 지출한 노트를 먼저 찾아 전체 동기화가 끝나기 전에 미사용 노트를 사용할 수 있게 했습니다. 또한 동기화 단계(블록 내려받기, 시도 복호화, 위트니스 갱신)를 분리해 병렬로 실행했습니다. 속도를 높이는 대신 메모리와 CPU를 더 사용했습니다. 이는 과거 방식입니다. 2022년 5월 Zecwallet 유지 관리자는 물러나겠다고 발표하면서 새 팀이 합류하지 않으면 이후 6개월 동안 지갑의 지원을 중단할 것이라고 밝혔습니다([포럼 스레드](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). 2022년 6월에는 zingolabs 조직에서 커뮤니티 포크가 나왔습니다.

## DAGSync

DAGSync는 Jack Grigg(str4d)가 2022년 7월 20일 제안한 지갑 동기화 알고리즘입니다. 지갑의 거래는 방향성 비순환 그래프(DAG)를 형성합니다. 자금은 원본 거래에서 지출을 거쳐 미사용 노트로 이동합니다. DAGSync는 체인을 선형으로 스캔하는 대신, 대상이 지정된 복호화를 사용해 알려진 노트에서 지갑의 현재 미사용 노트로 이어지는 지출 체인을 따라갑니다. 목표는 결제에 사용할 수 있는 잔액의 하한을 더 일찍 제공하고 전체 잔액은 나중에 확정하는 것입니다. 이 글이 공개되었을 당시 게시물은 ECC 핵심 팀이 Zcash Rust 크레이트에 이를 구현하는 작업을 진행 중이라고 밝혔습니다. 게시물에는 실제 출시 여부가 나와 있지 않으며, 이 페이지에서도 확인할 수 없었습니다. [원문 게시물](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)을 참고하세요.

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## 25초 블록은 동기화를 느리게 할까요?

NU7는 목표 블록 시간을 75초에서 25초로 단축했으므로 지갑이 처리하는 블록 수는 3배가 됩니다. 25초 블록 제안과 관련해 공개된 커뮤니티 벤치마크는 실제 메인넷 거래를 사용한 모의 lightwalletd에서 Zodl의 Swift SDK(v0.18.1-beta)를 사용해 iPhone 17 시뮬레이터에서 스캔 시간을 측정했습니다. Orchard 작업 수는 그대로 둔 채 블록 수를 3배로 늘리자 스캔 시간이 약 18밀리초(약 2%) 증가했습니다. 작성자는 스캔 비용이 블록 수가 아니라 작업 수에 따라 달라진다고 결론 내렸습니다. 작성자는 제안서 공동 작성자이며, 실제 기기가 아닌 시뮬레이터에서 테스트했고 다운로드 시간은 측정하지 않았습니다. 따라서 제한적인 결과로 보아야 합니다([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## 더 빠른 스캔을 넘어서

스캔이 빨라져도 지갑이 여전히 많은 데이터를 처리해야 합니다. 이를 피하려는 두 가지 연구 방향이 있습니다.

- **망각형 검색.** Zcash Foundation는 지갑 이용자에게 영향을 주는 최근의 성능 문제를 해결할 수 있는지 알아보기 위해 [망각형 메시지 검색(Oblivious Message Retrieval, OMR)](https://zfnd.org/oblivious-message-retrieval/)을 연구해 왔습니다. [비공개 정보 검색(Private information retrieval)](/zcash-tech/private-information-retrieval)을 사용하면 서버가 어떤 항목을 요청했는지 알지 못한 채 지갑이 항목을 가져올 수 있습니다.
- **결제 세부 정보를 오프체인으로 옮기기.** [Project Tachyon](/zcash-tech/project-tachyon)는 결제 비밀 정보를 전달하는 데 블록체인을 더 이상 사용하지 않도록 하는 제안입니다. 이렇게 하면 지갑에서 시도 복호화가 전혀 필요하지 않게 됩니다. 아직 운영 중인 방식은 아닙니다.

Zcash Security의 [확장 가능한 비공개 메시징](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) 게시물도 같은 문제를 다룹니다. 일부 지갑은 프라이버시를 높이기 위해 주소에 속한 메모를 제외한 모든 메모 데이터를 내려받으며, 그 대가로 더 많은 자원을 사용합니다.

## 흔히 하는 실수

- **서버가 잔액을 알고 있다고 생각하기.** 서버는 컴팩트 블록만 전달합니다. 지갑이 자체 키로 로컬에서 블록을 복호화하고 해석합니다.
- **동기화를 너무 일찍 중단하기.** 일부 방식은 동기화가 완료되기 전에 최근의 결제 가능한 자금을 사용할 수 있게 하지만, 오래된 기록과 노트는 여전히 처리 중일 수 있습니다.
- **Zcash 동기화를 투명 체인 동기화와 비교하기.** 프라이버시를 지키려면 더 느린 처리 과정이 필요할 수 있습니다. 공개 코인 서버라면 계정을 공개적으로 읽어 처리할 작업을 지갑이 직접 수행합니다.

## 자주 묻는 질문

<FaqItem q="Why does my wallet take so long to sync?">

지갑은 거래정보 보호 출력을 직접 복호화해 봐야 하며, 필요한 작업량은 받은 결제 수가 아니라 체인의 규모에 따라 달라집니다. 한동안 사용하지 않은 지갑은 따라잡아야 할 내용이 더 많습니다.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

아니요. 서버는 컴팩트 블록을 보내며, 어떤 출력이 여러분의 키로 복호화되는지 알 수 없습니다. 라이트 지갑 서버가 여전히 관찰할 수 있는 정보는 [라이트월렛 노드](/zcash-tech/lightwallet-nodes) 페이지에서 확인할 수 있습니다.

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

비선형 스캔을 사용하는 지갑에서는 이미 찾은 노트에 한해 가능합니다. 오래된 기록은 계속 불러오는 중일 수 있습니다.

</FaqItem>

<FaqItem q="Will syncing get faster?">

여러 팀이 개선 작업을 진행 중이며 일부는 벤치마크를 공개하지만, 그 수치는 각 프로젝트가 자체 측정한 결과입니다. 망각형 검색이나 Tachyon처럼 스캔 자체를 피하는 접근 방식은 연구 또는 제안 단계이며 아직 운영 중이지 않습니다.

</FaqItem>

## 관련 페이지

- [라이트월렛 노드](/zcash-tech/lightwallet-nodes) - 라이트 지갑이 의존하는 lightwalletd 인프라
- [Viewing Keys](/zcash-tech/viewing-keys) - 지갑이 자체 노트를 찾아 복호화하는 데 사용하는 키
- [Pepper Sync](/zcash-tech/pepper-sync) - 비선형 스캔을 지원하는 Zingo의 동기화 엔진
- [비공개 정보 검색](/zcash-tech/private-information-retrieval) - 무엇을 요청했는지 드러내지 않고 데이터를 가져오는 방법
- [Project Tachyon](/zcash-tech/project-tachyon) - 시도 복호화를 없애기 위한 제안
- [FROST](/zcash-tech/frost) - 거래정보 보호 ZEC를 위한 분산 서명 권한

## 참고 자료

- [Slipstream의 GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync: 그래프 인식형 Zcash 지갑](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [망각형 메시지 검색](https://zfnd.org/oblivious-message-retrieval/)
- [확장 가능한 비공개 화폐에는 확장 가능한 비공개 메시징이 필요합니다](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
