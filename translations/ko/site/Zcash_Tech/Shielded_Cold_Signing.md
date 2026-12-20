# 거래정보 보호 콜드 서명

> **핵심 개념:** 동반 지갑은 거래정보 보호 거래를 구성하고 모니터링하는 데 필요한 정보를 확인합니다. 지출을 승인할 권한은 하드웨어 지갑에만 있습니다. 거래정보 보호 콜드 서명의 핵심은 이 역할 분담입니다.

## 요약

- 콜드 서명을 사용하면 spending key는 하드웨어 지갑에 보관되고, 온라인 동반 지갑이 나머지 작업을 처리합니다.
- 동반 지갑은 viewing key (UFVK)를 보유합니다. 거래정보 보호 활동을 확인하고 거래를 준비할 수 있지만, 지출에 서명할 수는 없습니다.
- 거래는 PCZT (부분 생성 Zcash 거래)로 두 기기 사이에서 전달됩니다. 기기가 이를 확인하고 서명한 뒤 반환합니다.
- 현재 거래정보 보호 콜드 서명은 Ledger, Keystone, Hito에서 지원되며, 세 기기 모두 Ironwood에 맞춰 조정 중입니다.

## 기기별 상태

| 기기 | 동반 지갑 | 동반 지갑 연결 방식 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop. 이전 Zondax 앱은 지원 종료 예정입니다 | USB 또는 Bluetooth | Ironwood만 |
| Keystone 3 Pro | Zodl, Vizor, Noir | QR 코드 (에어갭 방식) | 펌웨어 3.0.2 이상 |
| Hito | Hito 전용 Android 지갑 | QR 코드 및 Bluetooth | 개발 중 |

## 역할을 나누는 이유

거래정보 보호 거래는 투명 거래보다 처리 과정이 복잡합니다. 노트, nullifier, 영지식 증명과 서명이 필요합니다. 하드웨어 지갑은 메모리와 연산 능력이 제한적이므로 이 모든 작업을 처리해서는 안 됩니다. 콜드 서명은 신뢰가 필요한 작업에 따라 역할을 나눕니다.

| 단계 | 작업 내용 | 실행 위치 |
|---|---|---|
| 구성 | 지출할 노트를 선택하고, 입력, 출력과 수수료를 설정하며, nullifier를 도출합니다 | 동반 지갑 |
| 증명 생성 | 영지식 증명 생성 (Halo 2는 Orchard 및 Ironwood용, Groth16은 Sapling용) | 동반 지갑 |
| 서명 | 지출을 승인하는 서명 생성 | 하드웨어 지갑 |

증명 생성과 서명은 서로 다른 작업입니다. 증명은 거래가 프로토콜 규칙을 따름을 보여 줍니다. 서명은 소유자가 이 특정 송금을 승인했음을 보여 줍니다. 증명 생성은 연산 비용이 크고 비밀 권한이 필요하지 않습니다. 서명은 연산 비용이 적고 spending key가 필요하므로 기기에서 처리해야 합니다.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 키: 동반 지갑이 보유할 수 있는 것과 없는 것

각 거래정보 보호 구역은 하나의 루트에서 트리 구조로 키를 도출합니다. 지출 권한과 보기 권한은 서로 다른 두 갈래이며, 도출은 한 방향으로만 가능합니다. viewing key를 spending key로 되돌릴 수는 없습니다.

- **Spending key.** 지출을 승인합니다. 콜드 서명에서는 하드웨어 지갑 안에 보관되며 외부로 내보내지 않습니다.
- **전체 viewing key (FVK), 통합 Full Viewing Key (UFVK) 형태로 공유.** Spending key에서 도출됩니다. 소프트웨어가 지갑의 거래정보 보호 활동을 감지하고 복호화하도록 하며, 발신 결제를 포함해 잔액도 계산할 수 있습니다. 지출을 승인할 수는 없습니다.
- **다양화 주소.** 연결 불가능한 여러 주소가 하나의 viewing key를 공유하므로, 주소를 더 생성해도 스캔 작업량은 늘지 않습니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Sapling 및 Orchard의 키 도출: spending key가 지출 승인 키와 전체 viewing key로 갈라집니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash는 프로토콜 수준에서 이미 두 권한을 분리하므로, 하드웨어 지갑 제조사는 별도 구조를 만들 필요 없이 기존 구조를 활용합니다.

> **프라이버시 유의 사항.** UFVK를 보유한 동반 지갑은 자금을 훔칠 수는 없지만, 거래정보 보호 활동 전체를 볼 수 있습니다. 동반 지갑에는 단순한 ‘공개 정보’가 아니라 보기 권한이 있습니다. 신뢰할 수 있는 동반 소프트웨어를 설치하세요.

## 키 격리

키 격리란 지출을 승인할 수 있는 키가 하드웨어 지갑 밖으로 나가지 않는다는 뜻입니다. 동반 지갑을 실행하는 컴퓨터나 휴대전화가 침해되면 공격자가 사용자의 활동을 엿보거나 서명 전의 미서명 거래를 변경할 수 있지만, 기기에서 spending key를 추출할 수는 없습니다. 따라서 기기는 동반 지갑이 보내는 내용을 무조건 서명하는 대신, 서명하려는 내용을 화면에 표시하고 직접 검증해야 합니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="키 격리: 동반 지갑이 거래를 준비하고 하드웨어 지갑만 서명할 수 있습니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: 전달 형식

PCZT는 부분 생성 Zcash 거래를 뜻합니다. 거래를 구성하는 참여자 사이에서 거래를 전달하는 표준 컨테이너로, 성능이 높은 컴퓨터가 거래를 구성하고 증명을 생성하는 동안 성능이 제한된 기기는 이를 확인하고 서명만 할 수 있게 합니다.

| # | 역할 | 작업 내용 |
|---|---|---|
| 1 | 생성자 | 거래 버전, 합의 분기 ID, 풀 플래그와 같은 전역 데이터로 PCZT를 시작합니다 |
| 2 | 구성자 | 투명, Sapling, Orchard 또는 Ironwood 풀에 필요한 입력과 출력을 추가합니다 |
| 3 | 입출력 파이널라이저 | 입력과 출력이 완성되었음을 선언하고, 바인딩 서명 데이터를 계산하며, 필요한 경우 더미 지출에 서명합니다 |
| 4 | 업데이트 담당자 | viewing key, 앵커, Merkle 증인 등 이후 역할에 필요한 맥락 정보를 첨부합니다 |
| 5 | 증명 생성자 및 서명자 | 증명과 서명을 생성합니다. 현재 PCZT 버전에서는 이 두 역할이 독립적이므로 순차 또는 병렬로 처리할 수 있습니다 |
| 6 | 결합자 | 서로 다른 기기가 동일한 거래에서 작업할 때 PCZT를 병합합니다 |
| 7 | 지출 파이널라이저 및 추출자 | 필요한 정보가 모두 있는지 확인하고 중간 데이터를 제거한 뒤, 브로드캐스트할 최종 거래를 생성합니다 |

서명자는 임의의 데이터 덩어리를 받아 서명할 수 없습니다. 메모리와 펌웨어 크기가 엄격히 제한된 상황에서도 서명할 내용이 승인하려는 내용과 일치하는지 확인할 수 있도록, 금액과 수신자 주소 같은 정보가 충분히 있어야 합니다. 증명 생성을 위임하면 증명 생성자가 노트 금액, 수신자와 커밋먼트를 볼 수 있지만, 지출 권한을 얻지는 않습니다.

두 제안은 서로 다른 방식으로 같은 제약을 해결하려 합니다. 하나는 오픈소스 하드웨어 지갑을 위한 일정 실행 시간 증명 파이프라인 연구 개발 지원금 제안입니다 ([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)). 다른 하나는 PCZT를 에어갭 너머로 전달하는 오픈소스 에어갭 서명기, 제안된 [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)입니다. 둘 다 제안 단계이며 출시된 제품은 아닙니다.

2026년 6월에 제안된 공동 PCZT 상호 운용성 테스트 모음은 Zcash Community Grants의 지원금을 받지 못했습니다. 따라서 현재 구현 전반에 걸쳐 공통으로 사용하는 테스트 모음은 없습니다 ([포럼 토론](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Ledger 기기에는 호스트와 키 자료를 격리하는 Secure Element가 있습니다. Ledger 기기는 통화마다 전용 앱이 필요하며, Zcash에는 지금까지 앱이 두 개 있었습니다.

**레거시 앱: Zondax “”Zcash Shield” 앱.** 제3자 개발자인 Zondax가 개발했으며 Zkool 같은 동반 지갑과 함께 사용되었습니다. Ledger는 2026년 11월 5일에 이 앱 제공을 중단한다고 발표하고, 그 전에 자금을 옮기라고 사용자에게 안내했습니다. 현재 상태는 Ledger의 지원 페이지에서 확인하세요.

**기본 지원: Ledger Wallet Desktop.** 2026년 9월부터 Ledger Wallet Desktop에서 거래정보 보호 Zcash를 직접 지원하며, 모든 송금은 Ledger 기기에서 승인됩니다. Ironwood에 보관된 ZEC만 지원합니다. Orchard 또는 Sapling 자금은 표시하거나 관리하지 않습니다. 원본 페이지에 따르면 Ledger Wallet Desktop 4.21 이상과 Zcash 기기 앱 3.9.4 이상이 필요하며, 거래정보 보호 주소 간 송금, 거래정보 보호 처리, 거래정보 보호 해제와 메모를 지원합니다. 거래정보 보호 ZEC는 아직 Ledger의 모바일 앱에서 지원되지 않습니다.

**기기 밖으로 나가는 정보.** Ledger Zcash 앱은 UFVK 또는 Orchard FVK인 viewing key를 내보낼 수 있습니다. spending key를 반환하는 기능은 없습니다. 컴퓨터는 동기화하고 잔액을 추적하기 위해 UFVK를 저장합니다. 기기는 지출 승인 서명을 생성하며, 호스트에는 이 서명만 전달됩니다. 증명 생성, 바인딩 서명과 최종 거래 구성은 호스트가 처리합니다.

**계정 호환성.** 레거시 앱은 거래정보 보호 계정에 다른 도출 방식을 사용했으므로, 레거시 앱의 Sapling 계정을 새 앱에서 그대로 재현할 수는 없습니다. 이 때문에 레거시 앱을 사용했던 사용자에게 지원 종료가 중요합니다.

**Zkool.** Zkool는 업데이트가 중단된 Ywallet의 후속 제품이며, Ledger 기기와 통신할 때 Zondax 앱을 사용했습니다. 확인할 수 있었던 자료에는 레거시 앱이 사라진 뒤 Zkool가 Ledger 기기와 어떻게 연결될지 나와 있지 않습니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone 및 Hito: 동반 지갑이 받는 정보와 기기에 남는 정보" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone는 에어갭 하드웨어 지갑입니다. 서명할 때 케이블이나 무선 연결을 사용하지 않으며, QR 코드만으로 동반 지갑과 데이터를 주고받습니다.

Keystone를 Zodl (이전 이름 Zashi) 같은 동반 지갑에 연결하면 UFVK가 Keystone에서 앱으로 전송됩니다. 앱은 UFVK를 사용해 수신되는 거래정보 보호 거래를 찾고, 잔액을 계산하며, 거래정보 보호 활동을 읽습니다. 시드와 spending key는 Keystone에 남고, 기기 밖으로 나가는 정보만으로는 자금을 옮길 수 없습니다. 따라서 이 연결 방식은 거래정보 보호 콜드 스토리지에 해당합니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone가 viewing key를 QR 코드로 동반 앱에 전송합니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

지출하려면 동반 지갑이 거래를 구성하고 미서명 QR 코드를 표시합니다. Keystone가 이를 스캔하고 해석한 다음, 확인할 수 있도록 세부 정보를 화면에 표시합니다. 확인이 끝나면 서명하고, 서명된 결과를 QR 코드로 앱에 반환하여 브로드캐스트하게 합니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone 지출 과정: 미서명 QR 코드를 기기로 보내고, 서명된 QR 코드를 앱으로 돌려보냅니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwood의 경우 Keystone의 마이그레이션 안내서에서는 Keystone 3 Pro에 3.0.2 이상 펌웨어가 필요하며, 이는 Cypherpunk 펌웨어라고 안내합니다. 이 펌웨어로 옮기면 Multi-Coin 또는 Bitcoin-Only 펌웨어로 되돌아갈 수 없습니다. 펌웨어 3.0.2에서는 Zcash에 대한 배치 PCZT 서명이 추가됩니다. 안내서에서는 동반 지갑으로 Zodl 3.9.0 이상, Vizor 0.0.39 이상, Noir을 소개하며 Orchard 자금은 만료되지 않고 마이그레이션 기한도 없다고 안내합니다. Keystone의 [Ironwood 마이그레이션 안내서](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)를 참조하세요.

## Hito

Hito도 비슷한 방식으로 작동하지만 전용 Android 지갑이 함께 제공됩니다. 하드웨어 계정을 설정할 때 앱은 UFVK, 통합 주소, ZIP-32 시드 지문과 네트워크를 받습니다. 시드 지문은 계정을 구별하는 용도일 뿐 지출 권한을 부여하지 않습니다. 앱은 시드나 spending key를 받지 않습니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito 설정: Android 앱이 viewing key, 주소, 시드 지문과 네트워크를 받습니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hito가 공개한 개발 일정에 따르면, 미서명 PCZT를 생성하고 내보낸 뒤 오프라인에서 서명하고 서명된 PCZT를 다시 가져오는 흐름은 사용할 수 있습니다. Bluetooth 전송과 서명된 PCZT의 BBQr QR 내보내기도 지원합니다. 이 페이지를 마지막으로 검토했을 때는 안정 버전 펌웨어와 더 폭넓은 출시가 아직 진행 중이었습니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito 서명 흐름: 앱이 PCZT를 생성하고, Hito가 오프라인으로 서명하며, 앱이 서명된 PCZT를 가져옵니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwood가 서명자에게 미친 변화

Ironwood (NU6.3)은 2026년 7월 28일 블록 3,428,143에서 활성화되었습니다. Orchard 프로토콜을 기반으로 새로 만들어진 거래정보 보호 구역으로, 자체 커밋먼트 트리, nullifier 집합과 가치 풀이 있습니다. Orchard는 지출 전용이 되었으며, 새로운 거래정보 보호 자금은 Ironwood으로 들어갑니다. 이유는 [Ironwood](/zcash-tech/ironwood)를 참조하세요.

하드웨어 지갑에는 다음과 같은 변화가 있습니다.

- **Viewing key는 계속 작동합니다.** [ZIP 326](https://zips.z.cash/zip-0326)에서는 수신자와 수신 viewing key의 범위를 하나의 풀 대신 Orchard 프로토콜로 지정하므로, 같은 키로 Orchard 노트와 Ironwood 노트를 모두 복호화할 수 있습니다. 지갑과 기기는 새 풀을 처리할 수 있도록 업데이트해야 했습니다.
- **새로운 PCZT 버전.** 원본 페이지에 따르면 Ironwood는 별도의 Ironwood 묶음, 버전 6 거래와 새 sighash가 포함된 PCZT v2를 추가했습니다. 이 sighash에서는 Orchard 앵커와 Ironwood 앵커가 제외되므로, 기기는 동반 지갑이 승인 대상이라고 제시한 값을 신뢰하는 대신 sighash를 직접 다시 계산해야 합니다. 격리 방식은 변하지 않습니다. 기기는 여전히 지출 승인 서명만 반환합니다.
- **마이그레이션에는 여러 번의 서명이 필요합니다.** 풀 사이에 이동하는 금액은 공개되므로, 지갑은 시간이 지나면서 마이그레이션을 여러 거래로 나눌 수 있습니다. 따라서 하드웨어 지갑에서는 배치 PCZT 서명이 중요합니다. Keystone의 안내서에는 잔액을 표준 금액으로 나누고 브로드캐스트 시점을 분산하는 Zodl의 “”프라이버시를 지키며 마이그레이션”” 옵션이 설명되어 있습니다. 전체 잔액을 한 거래로 마이그레이션하면 전체 금액이 드러난다는 점도 안내합니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="하드웨어 지갑 지원이 Sapling에서 Orchard을 거쳐 Ironwood로 발전한 과정" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## 자주 묻는 질문

<FaqItem q="동반 지갑이 제 자금을 지출할 수 있나요?">

아니요. 동반 지갑은 활동을 볼 수는 있지만 지출 승인 서명은 생성할 수 없는 viewing key를 보유합니다. 서명할 수 있는 것은 하드웨어 지갑뿐입니다.

</FaqItem>

<FaqItem q="동반 지갑에서 잔액과 거래 내역을 볼 수 있나요?">

예. UFVK는 해당 키가 적용되는 풀의 거래정보 보호 활동 전체를 노출하며 발신 결제도 포함됩니다. 콜드 서명은 자금을 보호하지만 동반 앱으로부터 프라이버시를 지켜 주지는 않습니다.

</FaqItem>

<FaqItem q="컴퓨터에 멀웨어가 있으면 어떻게 되나요?">

공격자는 사용자의 활동을 엿보거나 미서명 거래를 변경할 수 있습니다. 기기 화면이 이를 막아 줍니다. 금액과 수신자를 기기 화면에서 확인하세요. 기기가 직접 검증하고 서명하기 때문입니다.

</FaqItem>

<FaqItem q="하드웨어 지갑에서 모든 작업을 처리할 수 없는 이유는 무엇인가요?">

거래정보 보호 증명에는 서명 기기가 보유한 것보다 더 많은 메모리와 연산 능력이 필요합니다. 증명 생성에는 비밀 권한이 필요하지 않으므로 동반 지갑이 처리하고, 기기는 서명만 합니다.

</FaqItem>

<FaqItem q="Ledger 앱 변경에 따라 제가 해야 할 일이 있나요?">

레거시 Zondax “”Zcash Shield” 앱을 사용했다면, Ledger가 2026년 11월 5일에 앱 제공을 중단한다고 밝혔으며 그 전에 자금을 옮기라고 안내했습니다. Ledger Wallet Desktop은 ZEC의 Ironwood만 지원하므로, Sapling 또는 Orchard 자금을 옮기기 전에 Ledger의 지원 페이지를 확인하세요.

</FaqItem>

## 자료

- [Keystone: Zcash Ironwood 마이그레이션 안내서](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: Ledger Wallet Desktop에서 프라이빗 ZEC 잔액을 사용하는 방법](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ledger 및 Zcash의 향후 방향 (포럼)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: 업데이트된 지갑과 라이브러리 (포럼)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito 하드웨어 지갑 개발 지원금 신청 (포럼)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 관련 페이지

- [Viewing Keys](/zcash-tech/viewing-keys) - viewing key로 할 수 있는 일과 할 수 없는 일
- [Ironwood](/zcash-tech/ironwood) - 도입으로 하드웨어 지갑 지원이 달라진 풀
- [Halo](/zcash-tech/halo) - Orchard 및 Ironwood의 기반이 되는 증명 시스템
- [Zcash 지갑 동기화](/zcash-tech/zcash-wallet-syncing) - 동반 지갑이 노트를 찾는 방법
