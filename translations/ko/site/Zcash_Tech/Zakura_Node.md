<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Zakura 노드

Zakura는 규모 확장을 고려해 제작된 Zcash용 무료 오픈 소스 풀 노드 구현체입니다. [Zebra](/zcash-tech/zebra-full-node)에서 포크했으며, **Valar Group**와 **Project Tachyon**의 협업으로 개발되었습니다. Zakura는 훨씬 빠른 동기화, 기본 블록 가지치기, 레거시 `zcashd` 도구와의 호환성 계층을 제공합니다. 버전 1.0.0은 2026년 7월 15일에 출시되었고, 버전 1.7.0(2026년 10월 22일)에는 NU7 지원이 추가되었습니다. 새 버전이 자주 출시되므로 현재 버전은 [Zakura 릴리스](https://github.com/zakura-core/zakura/releases)에서 확인하세요. 이후에도 릴리스가 빠르게 이어졌습니다. 1.7.0(2026년 10월 22일)에서는 NU7가 메인넷에서 활성화되었고, 1.8 시리즈는 11월에 출시되었습니다.

---

## 요약

- Zakura는 Zcash 풀 노드로, Rust로 작성되었으며 Zebra에서 포크되었고 합의 측면에서 호환됩니다.
- NU7는 2026년 11월 6일에 활성화되었습니다. 메인넷 노드에는 Zakura 1.7.0 이상 또는 Zebra 7.0.0 이상이 필요했습니다.
- 프로젝트 자체 수치에 따르면 기본 블록 가지치기와 공개된 스냅샷으로 디스크 사용량과 동기화 시간이 줄어듭니다.
- 선택 사항인 호환성 모드는 레거시 zcashd RPC 인터페이스를 재현합니다.
- 실험 단계의 P2P 전송은 기본적으로 꺼져 있으며, 아직 운영 환경에 적합하도록 강화되지 않았습니다.

---

## Zakura란 무엇인가요?

Zakura는 처음부터 대규모 운영 환경에 바로 적용할 수 있도록 설계된 Zcash 풀 노드입니다. Zebra와 합의 호환성을 공유합니다. 즉, 동일한 Zcash 프로토콜 규칙에 따라 검증하고 이를 따릅니다. 한편 Zakura는 Zcash 풀 노드 운영의 진입 장벽을 낮추기 위한 대대적인 엔지니어링 개선을 도입합니다.

이 프로젝트는 **Project Tachyon**(Zcash의 초기 암호학 엔지니어 중 한 명인 Sean Bowe가 이끔)과 **Valar Group**(Dev Ojha가 이끔)의 공동 작업입니다. 두 팀은 차세대 Zcash 프로토콜 개선에 집중하며, Zakura는 해당 작업의 기준 노드 역할을 합니다.

---

## 주요 기능

### 체인 동기화 속도 5배 향상

Zakura는 Zebra보다 블록체인 동기화 속도가 약 5배 빠릅니다. 덕분에 노드를 신속히 가동하거나 중단 후 복구해야 하는 운영자가 훨씬 실용적으로 사용할 수 있습니다.

### 스냅샷을 이용한 초기 설정

Zakura는 초기 동기화 시간을 줄여 주는 사전 구축 체인 스냅샷을 공개합니다. 아래 시간은 프로젝트 자체 수치입니다.

| Bootstrap 방식 | 소요 시간 |
|-----------------|------|
| 아카이브 스냅샷 | 약 37분 |
| 가지치기 스냅샷 | **2분 미만** |
| Zebra (전체 동기화) | 약 20시간 |

가지치기된 스냅샷의 크기는 약 **11 GB**로, 제네시스 블록부터 동기화하는 것보다 노드 초기 설정이 **680배 빠릅니다**.

### 기본 블록 가지치기

Zakura는 설정 가능한 블록 가지치기를 지원하므로 노드 운영자는 보관할 체인 기록의 양을 지정할 수 있습니다. 덕분에 저장 공간이 제한된 하드웨어에서도 풀 노드를 실용적으로 운영할 수 있습니다. 전체 과거 체인이 필요하지 않은 검증자, 개발자, 인프라 제공자에게 유용합니다.

### zcashd RPC 호환성 모드

Zakura에는 레거시 `zcashd` JSON-RPC 인터페이스를 재현하는 호환성 모드가 포함되어 있습니다. `zcashd` RPC에 의존하는 기존 지갑, 거래소, 연동 서비스는 코드를 변경하지 않고 Zakura로 전환할 수 있습니다.

### 실험 단계의 P2P 전송 계층

Zakura에는 차세대 피어 투 피어 전송 계층이 포함되어 있으며, 현재 **기본적으로 비활성화되어 있습니다**. 활성화하면 다음을 목표로 합니다.

- 네트워크 전체에서 최악의 경우에도 블록 전파 시간 500ms 미만
- 더 효율적인 거래 중계를 위한 메모리 풀 집계

README에서는 이 계층에 서비스 거부 공격 위험이 알려져 있으며, 아직 운영 환경에 적합하도록 강화되지 않았다고 경고합니다. 버전 1.7.0에서는 Zakura이 소유한 QUIC 전송(`zakura-quic`)으로 바뀌었으며, 이전 릴리스에서는 레거시 Zcash 프로토콜을 통해서만 연결됩니다.

이 계층은 Project Tachyon에서 개발 중인 향후 Zcash 네트워크 수준 개선 사항을 미리 보여 줍니다.

### NU7와 Ironwood

Zakura는 2026년 7월 28일 메인넷에서 활성화된 Ironwood(NU6.3)와 호환됩니다. 2026년 10월 22일 출시된 버전 1.7.0은 블록 3,543,405에서 메인넷의 NU7를 활성화합니다. 릴리스 노트에 따르면 이전 릴리스는 NU7 전에 의도적으로 중단되며, 이전 zcashd 호환 사이드카는 NU7 활성화 시 체인 추적을 멈춥니다. 메인넷에서 이전 릴리스 계열의 지원이 종료되는 블록은 3,640,098이며, 2026년 12월 4일(UTC)로 예상됩니다.

#### 1.7.0으로 업그레이드하기

릴리스 노트에는 노드가 시작되지 않게 할 수 있는 변경 사항이 나와 있습니다. 업그레이드하기 전에 확인하세요.

- `[network.zakura]` 아래의 `nat_traversal = true` 및 `qlog_dir`는 이제 시작 시 오류가 발생합니다. `nat_traversal`를 false로 설정하거나 삭제하세요.
- `tracing.endpoint_addr`가 제거되었습니다. 대신 시작 전에 `tracing.filter`를 설정하세요.
- 주, 월, 년 단위의 기간은 허용되지 않습니다. 일 또는 그보다 작은 단위로 작성하세요.
- `rpc = []`와 같이 설정 섹션으로 사용되는 TOML 배열은 허용되지 않습니다.
- 로그 대상이 `iroh`에서 `zakura_quic`로 변경되므로 추적 필터를 업데이트하세요.
- 가지치기된 데이터베이스는 더 이상 투명 주소 및 지출자 인덱스를 유지하지 않습니다. 따라서 주소 잔액, UTXO, 기록 조회 시 명시적인 사용할 수 없음 오류가 반환됩니다. 데이터베이스 업그레이드는 기존 위치에서 수행되며, 이전 바이너리로는 업그레이드된 상태를 열 수 없습니다.

출처: [Zakura v1.7.0 릴리스 노트](https://github.com/zakura-core/zakura/releases/tag/v1.7.0).

---

## Zakura Common: 더 빠른 지갑 암호화

2026년 8월 Zakura 팀은 Zakura Common을 출시했습니다. 이는 Zcash 지갑과 노드가 사용하는 암호화 라이브러리를 가속화한 포크 모음입니다. Zakura는 버전 1.3.0에서 새 스택으로 전환했으며, Vizor Wallet은 이를 통합한 첫 지갑 중 하나입니다.

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Zakura 자체 벤치마크에 따르면 다음과 같습니다.

| 작업 | 속도 향상 |
|--|--|
| 모바일에서 증명 생성 | 14배 초과(데스크톱: 5배 초과) |
| Sinsemilla 해싱 | 21배 초과 |
| zk-SNARK 검증 | 4~8배 |
| 시험 복호화 | 1.5배 초과 |

사용자가 가장 뚜렷하게 체감하는 변화는 대기 시간입니다. 이전에는 비공개 거래를 구성하는 데 지갑에서 3초 넘게 걸렸습니다. Zakura Common을 사용하면 많은 경우 200ms 미만으로 줄어듭니다. 이는 네트워크에서 거래를 확정하는 데 걸리는 시간이 아니라, 사용자의 기기가 거래를 준비하는 데 걸리는 시간입니다.


---

## Zakura와 다른 Zcash 노드의 관계

아래 비교는 Zakura 프로젝트가 자체적으로 설명한 각 노드의 내용을 따릅니다.

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| 언어 | C++(Bitcoin에서 포크) | Rust | Rust(Zebra에서 포크) |
| 상태 | 사용 중단 | 활성 | 활성(v1.0.0, 2026년 7월; v1.8.8, 2026년 11월) |
| 동기화 속도 | 기준 | 참조 | 거의 5배 빠름(프로젝트 수치) |
| 블록 가지치기 | 아니요 | 아니요 | 예 |
| 스냅샷 초기 설정 | 아니요 | 아니요 | 예(2분 미만) |
| 실험 단계 P2P | 아니요 | 아니요 | 예(선택 사항) |

---

## 시작하기

다운로드 옵션, 스냅샷, 설정 문서는 다음에서 확인할 수 있습니다.

- **다운로드 및 설정 안내:** [zakura.com/download](https://zakura.com/download/)
- **체인 스냅샷:** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **소스 코드:** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **릴리스 노트:** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### 경량 지갑에 서비스 제공하기

Zakura는 경량 지갑 서버가 아닙니다. Zodl(이전 이름 Zashi)와 같은 경량 지갑이 사용하는 gRPC 프로토콜인 `CompactTxStreamer`를 구현하지 않으므로 지갑을 `zakurad`에 직접 연결할 수 없습니다. 경량 지갑에 서비스를 제공하려면 앞단에 다음 중 하나를 실행하세요.

- [Zaino](/zcash-tech/zaino)(권장)
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- Zcash Labs의 인덱서 겸 경량 지갑 서버인 [Ztreamer](https://github.com/zcashlabs/ztreamer). 이 서버는 체인을 Zakura 노드에서 읽으며, 해당 노드는 자체 프로세스에 내장하거나 JSON-RPC를 통해 원격으로 연결할 수 있습니다.

Zakura 자체 인덱서 gRPC(`[rpc]` 섹션의 `indexer_listen_addr`, 기본적으로 꺼져 있음)는 별도의 인터페이스입니다. 직접 실행하는 신뢰할 수 있는 소프트웨어를 위한 블록, 메모리 풀, 체인 끝 스트림이지 경량 지갑 프로토콜이 아닙니다. 루프백에서만 일반 텍스트를 사용할 수 있으며, 그 외 주소에는 상호 TLS가 필요합니다([설정 참조](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)).

### 실행 전 확인 사항

1.8 릴리스 노트에서 운영자가 놓치기 쉬운 몇 가지 사항은 다음과 같습니다.

- **릴리스에는 만료 시점이 있습니다.** 각 Zakura 릴리스에는 지원 종료 높이가 있으며, 해당 버전을 실행하는 메인넷 노드는 그 블록에서 중단됩니다. 1.8.x 릴리스는 “메인넷에서 2026년 12월 3일경 블록 3,643,309까지 지원”되며, 약 3일 전부터 업그레이드 경고가 표시됩니다([v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)). 해당 날짜 전에 최신 릴리스를 확인하고, 업그레이드 계획 없이 스크립트나 배포 템플릿에서 오래된 버전을 고정하지 마세요.
- **1.8.0부터 x86-64 CPU가 필요합니다.** 릴리스 바이너리와 Docker 이미지는 BMI2/ADX 명령어를 사용하므로 Intel Broadwell, AMD Zen 이상이 필요합니다. 구형 CPU에서는 `zakurad`가 시작 시 누락된 확장 기능을 표시하는 오류와 함께 종료됩니다. 해당 시스템에서 실행하려면 `--features portable`를 사용해 소스 코드에서 빌드하세요([v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)).
- **이전 버전에서 생성한 설정과 기본 P2P.** `zakurad generate`는 이전에 `peer_memory_budget_bytes = 8589934592`(8 GiB)를 기록했습니다. 1.8.3부터는 이 설정으로 기본 P2P 연결 수가 약 절반으로 줄며, 4 GiB 이하면 기본 P2P를 실행하는 노드가 시작되지 않습니다. `[network.zakura] peer_memory_budget_bytes`를 최소 15 GiB로 높이거나 해당 줄을 삭제해 새 기본값인 15 GiB를 사용하세요([v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)).
- **상태 도구가 `zakurad`에 통합되었습니다.** 1.8.3부터 독립 실행형 `zakura-prune-state` 및 `zakura-rollback-state` 바이너리는 Docker를 포함해 더 이상 배포되지 않습니다. 대신 `zakurad prune-state` 및 `zakurad rollback-state`를 사용하세요. 같은 인수를 사용하지만 `zakura.toml`를 불러오므로, 특정 상태 디렉터리를 지정하려면 `--cache-dir`를 전달하세요.

---

## 관련 페이지

- [Zebra 풀 노드](Zebra_Full_Node.md) — 업스트림 Zcash 풀 노드 Zakura에서 포크되었습니다
- [Zaino 인덱서](Zaino.md) — Rust 기반 인덱서로, Zebra 검증자에서 체인 데이터를 읽습니다
- [풀 노드](/zcash-tech/full-nodes) — Zcash 풀 노드 옵션 개요
- [라이트월렛 노드](Lightwallet_Nodes.md) — 경량 클라이언트 대안

## 자료

- [Zakura 소개 — 발표](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura 웹사이트](https://zakura.com/)
- [Zakura X/Twitter](https://x.com/ZakuraZcash)에서
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Common 발표](https://zakura.com/announcements/zakura-common/)
