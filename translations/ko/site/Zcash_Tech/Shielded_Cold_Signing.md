# 거래정보 보호 콜드 서명

> **핵심 아이디어:** 보조 지갑은 거래정보 보호 거래를 구성하고 모니터링하는 데 필요한 정보를 확인합니다. 결제를 승인할 권한은 하드웨어 지갑에만 있습니다. 이처럼 역할을 나누는 것이 거래정보 보호 콜드 서명의 핵심입니다.

## 요약

- 콜드 서명(cold signing)을 사용하면 spending key는 하드웨어 지갑에 보관하고, 온라인 보조 지갑이 나머지 작업을 모두 처리합니다.
- 보조 지갑에는 viewing key(UFVK)가 있습니다. 보조 지갑은 거래정보 보호 활동을 확인하고 거래를 준비할 수 있지만, 결제에 서명할 수는 없습니다.
- 거래는 PCZT(부분 생성 Zcash 거래) 형식으로 두 장치 사이를 오갑니다. 하드웨어 지갑이 이를 확인하고 서명한 뒤 돌려보냅니다.
- 현재 거래정보 보호 콜드 서명은 Ledger, Keystone, Hito에서 사용할 수 있으며, 세 제품 모두 Ironwood에 맞춰 적용 작업을 진행하고 있습니다.

## 기기별 현황

| 기기 | 보조 지갑 | 보조 지갑 연결 방식 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop. 이전 Zondax 앱은 지원이 중단될 예정입니다 | USB 또는 Bluetooth | Ironwood만 지원 |
| Keystone 3 Pro | Zodl, Vizor, Noir | QR 코드(에어갭 방식) | 펌웨어 3.0.2 이상 |
| Hito | Hito의 자체 Android 지갑 | QR 코드 및 Bluetooth | 개발 중 |

## 작업을 나누는 이유

거래정보 보호 거래는 투명 거래보다 처리 작업이 더 많습니다. 노트, nullifier, 영지식 증명(zero-knowledge proof), 서명이 사용됩니다. 하드웨어 지갑은 메모리와 연산 성능이 제한적이므로 모든 작업을 맡아서는 안 됩니다. 콜드 서명은 신뢰해야 할 대상을 기준으로 작업을 나눕니다.

| 단계 | 작업 내용 | 실행 위치 |
|---|---|---|
| 구성 | 사용할 노트를 선택하고, 입력값과 출력값, 수수료를 설정하고, nullifier를 계산합니다 | 보조 지갑 |
| 증명 생성 | 영지식 증명(Halo 2는 Orchard 및 Ironwood용, Sapling는 Groth16)을 생성합니다 | 보조 지갑 |
| 서명 | 결제를 승인하는 서명을 생성합니다 | 하드웨어 지갑 |

증명 생성과 서명은 서로 다른 작업입니다. 증명은 거래가 프로토콜 규칙을 따르는지 보여줍니다. 서명은 소유자가 특정 이체를 승인했음을 보여줍니다. 증명 생성은 연산량이 많지만 비밀 권한은 필요하지 않습니다. 서명은 연산량이 적지만 spending key가 필요하므로 기기에서 처리해야 합니다.

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 키: 보조 지갑에 허용되는 것과 허용되지 않는 것

각 거래정보 보호 구역은 하나의 루트에서 시작하는 트리 구조로 키를 도출합니다. 결제 권한과 열람 권한은 서로 다른 가지에 있으며, 키는 한 방향으로만 도출됩니다. viewing key를 spending key로 되돌릴 수는 없습니다.

- **Spending key.** 결제를 승인합니다. 콜드 서명에서는 하드웨어 지갑 안에 보관하며 외부로 내보내지 않습니다.
- **완전 viewing key(FVK), 통합 Full Viewing Key(UFVK)로 공유.** spending key에서 도출됩니다. 소프트웨어가 지갑의 거래정보 보호 활동을 감지하고 복호화하도록 하며, 여기에는 출금 결제도 포함됩니다. 또한 잔액을 계산할 수 있습니다. 하지만 결제를 승인할 수는 없습니다.
- **다양화된 주소.** 연결 불가능한 여러 주소가 하나의 viewing key를 공유하므로, 주소를 더 생성해도 스캔 작업은 늘어나지 않습니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="Sapling 및 Orchard의 키 도출: spending key에서 결제 승인용 키와 완전 viewing key가 파생됩니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcash는 프로토콜 수준에서 이미 두 키를 분리하므로, 하드웨어 지갑 제조사는 별도의 방식을 고안하지 않고 기존 구조를 기반으로 제품을 개발할 수 있습니다.

> **프라이버시 관련 주의사항.** UFVK를 보유한 보조 지갑은 자금을 훔칠 수는 없지만, 거래정보 보호 활동은 모두 확인할 수 있습니다. 보조 지갑에 있는 것은 단순한 “공개 정보”가 아니라 열람 권한입니다. 신뢰할 수 있는 보조 지갑 소프트웨어를 설치하세요.

## 키 격리

키 격리란 결제를 승인할 수 있는 키가 하드웨어 지갑 밖으로 나가지 않는다는 뜻입니다. 보조 지갑을 실행하는 컴퓨터나 휴대전화가 침해되면 공격자가 사용자의 활동을 엿보거나 서명 전에 서명되지 않은 거래를 변경할 수는 있지만, 기기에서 spending key를 빼낼 수는 없습니다. 따라서 기기는 보조 지갑이 보내는 내용을 무조건 서명하는 대신, 서명하려는 내용을 사용자에게 표시하고 직접 검증해야 합니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="키 격리: 보조 지갑이 거래를 준비하고, 하드웨어 지갑만 거래에 서명할 수 있습니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT: 전달 형식

PCZT는 부분 생성 Zcash 거래를 뜻합니다. 거래를 구성하는 참여자 사이에서 거래를 전달하는 표준 컨테이너입니다. 따라서 성능이 높은 컴퓨터가 거래를 구성하고 증명을 생성하는 동안, 성능이 제한된 기기는 거래를 확인하고 서명하는 데 집중할 수 있습니다.

| # | 역할 | 작업 내용 |
|---|---|---|
| 1 | 생성자 | 거래 버전, 합의 브랜치 ID, 풀 플래그 등의 전역 데이터를 포함해 PCZT를 시작합니다 |
| 2 | 구성자 | 투명 풀, Sapling, Orchard 또는 Ironwood 풀에 사용할 입력값과 출력값을 추가합니다 |
| 3 | 입출력 파이널라이저 | 입력값과 출력값이 모두 지정되었음을 선언하고, 바인딩 서명 데이터를 계산하며, 필요한 경우 더미 결제에 서명합니다 |
| 4 | 업데이트 담당자 | viewing key, 앵커, Merkle 증인 등 이후 역할에 필요한 문맥 정보를 추가합니다 |
| 5 | 증명 생성자 및 서명자 | 증명과 서명을 생성합니다. 현재 PCZT 버전에서는 이 두 역할이 독립적이므로, 순차적으로 또는 병렬로 실행할 수 있습니다 |
| 6 | 결합자 | 서로 다른 기기에서 같은 거래를 처리한 경우 PCZT를 병합합니다 |
| 7 | 결제 파이널라이저 및 추출기 | 필요한 정보가 모두 있는지 확인하고, 중간 데이터를 제거한 뒤 브로드캐스트할 수 있는 최종 거래를 생성합니다 |

서명자는 임의의 데이터 덩어리를 받아 서명할 수 없습니다. 메모리와 펌웨어 크기가 엄격히 제한된 상황에서도 서명하려는 내용이 승인하려는 내용과 일치하는지 확인할 수 있도록 충분한 데이터가 필요합니다. 예를 들어 금액과 수신자 주소를 확인해야 합니다. 증명 생성을 위임하면 증명 생성자는 노트 금액, 수신자, 커밋먼트를 볼 수 있지만, 결제 권한을 얻지는 않습니다.

서로 다른 관점에서 같은 제약을 해결하려는 제안이 2건 있습니다. 하나는 오픈소스 하드웨어 지갑용 상수 시간 증명 파이프라인을 연구하는 개발 지원금 제안([Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555))이며, 다른 하나는 에어갭을 사이에 두고 PCZT를 전달하는 오픈소스 에어갭 서명자인 [Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381) 제안입니다. 두 제안 모두 아직 제품으로 출시되지는 않았습니다.

2026년 6월에 제안된 공동 PCZT 상호운용성 테스트 모음 개발은 Zcash Community Grants의 지원을 받지 못했습니다. 따라서 현재 구현체 간에 공통으로 사용하는 테스트 모음은 없습니다([포럼 토론](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)).

## Ledger

Ledger 기기에는 호스트와 키 자료를 격리하는 보안 요소가 있습니다. Ledger 기기는 각 암호화폐마다 앱이 필요하며, Zcash에는 앱이 2개 있었습니다.

**레거시 앱: Zondax “Zcash Shielded”.** 제3자 개발자인 Zondax가 개발했으며, Zkool 같은 보조 지갑과 함께 사용했습니다. Ledger는 2026년 11월 5일에 이 앱 제공을 중단한다고 발표하고, 사용자에게 그 전에 자금을 옮기라고 안내했습니다. 현재 상태는 Ledger의 지원 페이지에서 확인하세요.

**기본 지원: Ledger Wallet Desktop.** 2026년 9월부터 Ledger Wallet Desktop은 거래정보 보호 Zcash을 직접 지원하며, 모든 이체는 Ledger 기기에서 승인됩니다. Ironwood에 보관된 ZEC만 지원합니다. Orchard 또는 Sapling 자금은 표시하거나 관리하지 않습니다. 원문 페이지에 따르면 Ledger Wallet Desktop 4.21 이상과 Zcash 기기 앱 3.9.4 이상이 필요하며, 거래정보 보호 주소 간 이체, 거래정보 보호 전환, 투명 전환, 메모를 지원합니다. 거래정보 보호 ZEC은 아직 Ledger 모바일 앱에서 지원하지 않습니다.

**기기에서 외부로 나가는 정보.** Ledger Zcash 앱은 UFVK 또는 Orchard FVK인 viewing key를 내보낼 수 있습니다. spending key를 반환하는 기능은 없습니다. 컴퓨터는 동기화와 잔액 추적을 위해 UFVK를 저장합니다. 기기는 결제 승인 서명을 생성하고, 호스트에는 그 서명만 전달됩니다. 증명 생성, 바인딩 서명, 최종 거래 구성은 호스트가 처리합니다.

**계정 호환성.** 레거시 앱은 거래정보 보호 계정에 다른 키 도출 방식을 사용했으므로, 해당 앱에서 만든 Sapling 계정을 새 앱에서 그대로 재현할 수 없습니다. 따라서 레거시 앱을 사용했던 분들에게는 앱 지원 중단이 중요합니다.

**Zkool.** Zkool는 업데이트가 중단된 Ywallet의 후속 제품이며, Ledger 기기와 통신할 때 Zondax 앱을 사용했습니다. 확인할 수 있었던 자료에는 레거시 앱이 사라진 뒤 Zkool가 Ledger 기기와 어떻게 연결될지 설명되어 있지 않습니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger, Keystone, Hito: 보조 지갑이 받는 정보와 기기에 남는 정보" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystone는 에어갭 하드웨어 지갑입니다. 서명 중에는 케이블이나 무선 연결을 전혀 사용하지 않고, QR 코드로만 보조 지갑과 데이터를 주고받습니다.

Keystone를 Zodl(이전 이름 Zashi) 같은 보조 지갑에 연결하면 UFVK가 Keystone에서 앱으로 전송됩니다. 앱은 이를 사용해 수신되는 거래정보 보호 거래를 찾고, 잔액을 계산하고, 거래정보 보호 활동을 확인합니다. 시드와 spending key는 Keystone에 남으며, 기기 밖으로 나가는 정보만으로는 자금을 이동할 수 없습니다. 따라서 이 조합은 거래정보 보호 콜드 스토리지로 간주됩니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="Keystone가 QR 코드로 viewing key를 보조 앱에 전송합니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

결제할 때는 보조 지갑이 거래를 구성하고 서명되지 않은 QR 코드를 표시합니다. Keystone가 이를 스캔하고 해석한 다음, 사용자가 확인할 수 있도록 세부 정보를 화면에 표시합니다. 확인을 마치면 서명하고 서명된 결과를 QR 코드로 돌려보내며, 앱이 이를 브로드캐스트합니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystone 결제 과정: 서명되지 않은 QR 코드를 기기에 보내고, 서명된 QR 코드를 앱으로 돌려보냅니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwood의 경우 Keystone의 마이그레이션 안내서에 따르면 Cypherpunk 펌웨어인 Keystone 3 Pro에서 펌웨어 3.0.2 이상이 필요합니다. 이 펌웨어로 전환하면 멀티코인 펌웨어나 비트코인 전용 펌웨어로 되돌아갈 수 없습니다. 펌웨어 3.0.2에서는 Zcash용 일괄 PCZT 서명이 추가됩니다. 안내서에는 보조 지갑으로 Zodl 3.9.0 이상, Vizor 0.0.39 이상, Noir이 명시되어 있습니다. 또한 Orchard 자금은 만료되지 않으며 마이그레이션 기한도 없다고 안내합니다. Keystone의 [Ironwood 마이그레이션 안내서](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)를 참조하세요.

## Hito

Hito는 비슷한 방식을 따르지만 자체 Android 지갑이 함께 제공됩니다. 하드웨어 계정을 설정할 때 앱은 UFVK, 통합 주소, ZIP-32 시드 지문, 네트워크 정보를 받습니다. 시드 지문은 계정을 구분하는 데만 사용되며 결제 권한을 제공하지 않습니다. 앱은 시드나 spending key를 받지 않습니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hito 설정: Android 앱이 viewing key, 주소, 시드 지문, 네트워크 정보를 받습니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hito가 공개한 개발 단계에 따르면, 서명되지 않은 PCZT를 만들고 내보낸 다음 오프라인에서 서명하고, 서명된 PCZT를 다시 가져오는 작업 흐름은 작동합니다. Bluetooth 전송과 서명된 PCZT의 BBQr QR 내보내기도 지원합니다. 이 페이지를 마지막으로 검토했을 당시에는 안정 버전 펌웨어와 더 폭넓은 출시를 위한 작업이 계속되고 있었습니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hito 서명 과정: 앱에서 PCZT를 만들고, Hito가 오프라인으로 서명한 뒤 앱에서 서명된 PCZT를 가져옵니다" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## 서명자를 위해 Ironwood에서 달라진 점

Ironwood(NU6.3)은 2026년 7월 28일 블록 3,428,143에서 활성화되었습니다. Orchard 프로토콜을 기반으로 새로 구축한 거래정보 보호 구역으로, 자체 커밋먼트 트리, nullifier 집합, 가치 풀이 있습니다. Orchard는 결제 전용으로 전환되었으므로, 새 거래정보 보호 자금은 Ironwood으로 이동합니다. 이유는 [Ironwood](/zcash-tech/ironwood)를 참조하세요.

하드웨어 지갑에는 다음과 같은 의미가 있습니다.

- **Viewing key는 계속 작동합니다.** [ZIP 326](https://zips.z.cash/zip-0326)에서는 수신자와 해당 수신자의 수신 viewing key를 단일 풀 대신 Orchard 프로토콜에 연결하므로, 동일한 키로 Orchard 노트와 Ironwood 노트를 모두 복호화할 수 있습니다. 지갑과 기기는 새 풀을 처리할 수 있도록 업데이트해야 했습니다.
- **새로운 PCZT 버전.** 원문 페이지에 따르면 Ironwood에서는 별도의 Ironwood 번들과 버전 6 거래, 새로운 서명 해시를 포함하는 PCZT v2가 추가되었습니다. 해당 서명 해시에서는 Orchard 앵커와 Ironwood 앵커가 제외되므로, 기기는 보조 지갑이 승인받으려는 내용이라고 주장하는 값을 그대로 신뢰하지 않고 서명 해시를 직접 다시 계산해야 합니다. 격리 모델은 그대로입니다. 기기는 여전히 결제 승인 서명만 반환합니다.
- **마이그레이션에는 여러 번의 서명이 필요합니다.** 풀 사이에서 이동하는 금액은 공개되므로, 지갑은 여러 거래로 나누어 시간에 걸쳐 마이그레이션할 수 있습니다. 따라서 하드웨어 지갑에서는 일괄 PCZT 서명이 중요합니다. Keystone의 안내서에서는 Zodl의 “프라이버시를 지키며 마이그레이션” 옵션을 설명합니다. 이 옵션은 잔액을 표준 금액으로 나누고 브로드캐스트 시점을 분산합니다. 또한 한 거래로 잔액 전부를 마이그레이션하면 전체 금액이 공개된다고 안내합니다.

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="하드웨어 지갑 지원이 Sapling에서 Orchard을 거쳐 Ironwood으로 발전한 과정" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## 자주 묻는 질문

<FaqItem q="보조 지갑으로 제 자금을 결제할 수 있나요?">

아니요. 보조 지갑에는 활동을 확인할 수는 있지만 결제 승인 서명은 생성할 수 없는 viewing key가 있습니다. 결제 승인 서명을 생성할 수 있는 것은 하드웨어 지갑뿐입니다.

</FaqItem>

<FaqItem q="보조 지갑에서 잔액과 거래 내역을 볼 수 있나요?">

예. UFVK를 사용하면 해당 키가 적용되는 풀의 모든 거래정보 보호 활동을 확인할 수 있으며, 출금 결제도 포함됩니다. 콜드 서명은 자금을 보호하지만 보조 앱으로부터 프라이버시를 보호하지는 않습니다.

</FaqItem>

<FaqItem q="컴퓨터에 악성코드가 있다면 어떻게 되나요?">

공격자가 사용자의 활동을 엿보거나 서명되지 않은 거래를 변경할 수 있습니다. 기기 화면이 이를 막아 줍니다. 기기가 자체적으로 거래를 검증하고 서명하므로, 기기 화면에서 금액과 수신자를 확인하세요.

</FaqItem>

<FaqItem q="하드웨어 지갑이 모든 작업을 처리할 수는 없나요?">

거래정보 보호 증명에는 서명 기기가 보유한 것보다 더 많은 메모리와 연산 성능이 필요합니다. 증명 생성에는 비밀 권한이 필요하지 않으므로 보조 지갑이 이를 처리하고, 기기는 서명만 합니다.

</FaqItem>

<FaqItem q="Ledger 앱 변경과 관련해 제가 해야 할 일이 있나요?">

레거시 Zondax “Zcash Shielded” 앱을 사용했다면, Ledger는 2026년 11월 5일에 앱 제공을 중단한다고 발표하고 그 전에 자금을 옮기라고 안내했습니다. Ledger Wallet Desktop은 Ironwood ZEC만 지원하므로, Sapling 또는 Orchard 자금을 옮기기 전에 Ledger의 지원 페이지를 확인하세요.

</FaqItem>

## 자료

- [Keystone: Zcash Ironwood 마이그레이션 안내서](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger: Ledger Wallet Desktop에서 비공개 ZEC 잔액을 사용하는 방법](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [Ledger 및 Zcash을 위한 앞으로의 방향(포럼)](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood: 업데이트된 지갑과 라이브러리(포럼)](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hito 하드웨어 지갑 개발 지원금 신청(포럼)](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 관련 페이지

- [Viewing Keys](/zcash-tech/viewing-keys) - viewing key로 할 수 있는 일과 할 수 없는 일
- [Ironwood](/zcash-tech/ironwood) - 도입에 따라 하드웨어 지갑 지원이 달라진 풀
- [Halo](/zcash-tech/halo) - Orchard 및 Ironwood의 기반이 되는 증명 시스템
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) - 보조 지갑에서 노트를 찾는 방법
