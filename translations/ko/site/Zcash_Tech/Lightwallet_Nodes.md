<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>


# Zcash 라이트월렛 노드

## 요약

* 대부분의 사람들은 라이트 지갑으로 Zcash을 사용합니다. 라이트 지갑은 전체 블록체인을 다운로드하지 않고, 이미 해당 작업을 마친 서버와 통신합니다.
* 여러 오픈 소스 서버가 라이트 지갑 프로토콜(`CompactTxStreamer` / ZIP-307)을 구현합니다.
  - **lightwalletd**(최초 구현, Go) — 가장 오랫동안 사용된 이력이 있습니다. v0.7.0(2026년 12월)에서는 NU8 / 양자 내성 투명 주소를 지원합니다.
  - **Zaino**(`zainod`, Rust) — 양자 후 zcashd 시대를 위해 구축된 인덱서로, lightwalletd를 그대로 대체할 수 있으며 현재 Umbriel Systems Ltd.가 관리합니다.
  - **ztreamer**(Rust, Zcash Labs) — 공개 [fastz.cash](https://fastz.cash) 네트워크를 구동하는 고성능 인덱서입니다. 내장형 또는 원격 Zakura를 지원합니다.
  - **zingod**(Zingo Labs) — 운영 환경에서 사용되는 고처리량 인덱서이며, 공개 엔드포인트는 `zec.global`입니다.
  - **Zinder**(Zcash Foundation, 알파) — 자체 호스팅 인덱서로, lightwalletd 호환 어댑터와 자체 확장 API를 제공합니다.
  - **zero-indexer**(Shielded Labs) — 추가 프라이버시를 위해 풀 경계(턴스타일) 거래를 묶어 처리하고 섞는, 증명된 전용 프런트엔드입니다.
  - 그 밖의 실험 단계 또는 초기 프로젝트로는 zebrad의 네이티브 CompactTxStreamer와 lightwalletd-rs가 있습니다.
* 키는 기기 밖으로 나가지 않으며, 서버는 자금을 사용할 수도, 완전히 거래정보 보호된 거래 안의 금액과 메모를 읽을 수도 없습니다.
* 서버가 알아내기 쉬운 정보는 IP 주소와 활동 시점입니다. 거래정보 보호 거래는 블록체인에서 이루어지는 일을 보호하지만, 서버와의 연결까지 보호하지는 않습니다.
* Tor은 IP 식별 정보를 제거합니다. `zcash_client_backend` 기반 지갑에서 사용할 수 있으며, ZODL에서는 고급 설정의 옵션입니다.
* Android용 ZODL(3.20.0 이상)도 기본적으로 [Oblivious HTTP(OHTTP)](/zcash-tech/oblivious-http)을 통한 비공개 연결로 IP를 숨깁니다. 릴레이는 IP를 보지만 요청은 볼 수 없고, ZODL의 게이트웨이는 요청을 보지만 IP는 볼 수 없습니다.
* 지갑에서 사용하는 서버를 바꾸거나 직접 운영할 수 있습니다. 위의 모든 서버는 오픈 소스이며 풀 노드(Zebra 또는 Zakura)에서 데이터를 읽습니다.

## 핵심 설명

대부분의 사람들은 라이트월렛을 통해 Zcash을 사용합니다. 라이트월렛은 전체 블록체인을 다운로드하지 않고, 이미 해당 작업을 마친 서버와 통신합니다. 이 페이지에서는 그런 서버가 무엇인지, 사용자에 관해 무엇을 볼 수 있고 없는지, Tor을 통해 연결을 라우팅하는 방법, 그리고 지갑에서 사용하는 서버를 바꾸는 방법을 설명합니다.

오늘날 라이트 지갑을 제공하는 소프트웨어는 여러 가지입니다. **lightwalletd**은 Go로 작성된 최초의 서비스입니다. **Zaino**는 Rust로 작성된 최신 인덱서로, zcashd 지원 중단 작업의 일환으로 만들어졌습니다. **ztreamer**는 Zcash Labs의 고성능 Rust 인덱서로, 공개 fastz.cash 네트워크를 구동합니다. **zingod**는 Zingo Labs의 운영 환경용 인덱서입니다. **Zinder**은 Zcash Foundation의 자체 호스팅 인덱서(알파)입니다. **zero-indexer**는 풀 경계 거래를 위한 Shielded Labs의 특화된 프라이버시 프런트엔드입니다. 실험 단계와 초기 단계의 선택지도 있습니다(zebrad 네이티브 CompactTxStreamer, lightwalletd-rs).

### 라이트월렛 서버의 역할

라이트월렛 서버는 지갑과 Zcash 블록체인 사이에서 대역폭 효율적인 체인 정보를 제공합니다. 서버는 다음 3가지 일을 합니다.

간결한 블록을 제공합니다. 전체 블록 대신, 거래정보 보호 주소로 들어온 결제를 감지하고, 노트의 사용을 감지하며, 증인을 갱신하는 데 필요한 정보만 담은 간결한 형식으로 전송합니다.

거래를 중계합니다. 사용자가 송금하면 지갑은 완성된 거래를 서버에 전달하고, 서버는 이를 네트워크에 브로드캐스트합니다.

현재 높이와 지갑에 필요한 수수료 정보 등 체인 관련 질의에 응답합니다.

지갑은 여전히 기기에서 직접 비공개 작업을 수행합니다. 키를 보관하고, 블록을 시험 복호화해 노트를 찾으며, 기기에서 거래를 만들고 서명합니다.

### 서버가 볼 수 있는 정보와 없는 정보

이 부분은 오해하기 쉽습니다. 키는 기기 밖으로 나가지 않지만, 그렇다고 서버가 사용자에 관해 아무것도 알 수 없는 것은 아닙니다.

여기서 참고하는 자료는 [Zcash 지갑 앱의 위협 모델](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html)입니다. 이 문제를 중요하게 생각하신다면 전체 내용을 읽어보시기 바랍니다. 위협 모델은 여러 종류의 공격자를 설명합니다. 이 페이지에서 중요한 공격자는 지갑과 인터넷 사이, 그리고 서버와 인터넷 사이의 트래픽을 감시할 수 있는 공격자입니다. 지갑이 서버에 직접 연결되므로 서버 운영자는 본질적으로 그 위치의 일부에 있습니다.

먼저 보호되는 정보를 살펴보겠습니다. 서버를 침해한 공격자를 포함해 모델에 등장하는 모든 공격자는 “사용자의 암호학적 키 자료(spending key, viewing key, seed phrase 등)를 알아낼 수 없고”, 자금을 훔치거나 사용자가 원하지 않은 송금을 하게 만들 수 없습니다. 완전히 거래정보 보호된 거래 안의 금액과 메모는 암호화된 상태로 유지됩니다.

반면 보호되지 않는 정보도 있습니다. 위협 모델은 트래픽을 관찰하는 공격자에게 다음과 같은 약점이 있다고 설명합니다.

| 약점 | 방법 |
|:--|:--|
| 사용자가 누구인지 알아내기 | “공격자는 사용자의 IP 주소를 알고 있으며, 이를 통해 사용자의 실제 신원을 알아낼 수 있습니다” |
| 대략적인 위치 알아내기 | IP 주소를 “지리 위치 데이터베이스에서 조회해 위치를 추정” |
| 거래정보 보호 거래를 보냈는지, 받았는지, 그리고 언제였는지 알아내기 | 송금은 “대역폭을 더 많이 사용하므로 연결이 암호화되어 있어도 그 사실이 드러납니다”. 모델은 송수신 행위 자체가 서버에 보인다고 설명합니다 |
| 시간에 따라 거래 횟수 세기 | 같은 대역폭 패턴을 더 오랜 기간 관찰 |
| 반복되는 결제 패턴 찾기 | 활동이 발생하는 시점을 관찰 |
| 특정 주소가 사용자의 것인지 알아내기 | 이미 주소를 알고 있는 공격자가 “해당 주소로 자금을 보내고 지갑이 이를 가져올 때 대역폭 급증이 있는지 살펴볼 수 있습니다” |

모델은 일반적인 상황에서 “사용자와 lightwalletd 서버 운영자 사이의 신뢰 관계”를 가정한다고도 설명합니다.

정리하면 이렇습니다. 라이트월렛 서버는 사용자의 자금을 쓸 수 없고, 거래정보 보호 거래의 금액이나 메모를 읽을 수 없습니다. 하지만 IP 주소와 활동 시점을 알아내기 쉬우며, 이 두 정보만으로도 한 사람에 관해 많은 것을 추론할 수 있습니다. 거래정보 보호 거래는 블록체인에서 이루어지는 일을 보호합니다. 하지만 그 자체로 서버와의 연결을 숨겨주지는 않습니다.

## 시각 자료 / 비유

세상에 인쇄된 모든 신문을 보관하는 공공 도서관을 떠올려 보세요. 풀 노드는 전체 자료를 집으로 가져가는 독자입니다. 라이트월렛은 대신 사서에게 매일 요약본을 요청하는 독자와 같습니다. 요약본은 자신과 관련된 내용이 있는지 확인할 만큼의 정보만 담은 얇은 종이입니다.

요약본은 봉인되어 있습니다. 사서는 어떤 항목이 사용자에게 중요한지 읽지 못한 채 요약본을 만들고, 사용자는 집에서 자신의 키로 이를 엽니다. 이것이 간결한 블록이며, 기기에서 이를 여는 과정이 시험 복호화입니다.

하지만 사서는 누가 들어왔는지, 몇 시였는지, 얼마나 두꺼운 묶음을 들고 나갔는지 볼 수 있습니다. 봉투를 아무리 잘 봉인해도 책상에서 보이는 IP 주소와 시점이 바로 그것입니다. Tor은 익명의 배달원을 보내는 것과 같습니다. 사서는 같은 묶음을 건네지만, 더는 어느 집으로 가는지 알지 못합니다.

## 자세히 알아보기

### Tor을 통한 라우팅

Tor은 IP 주소와 지갑 트래픽 사이의 연결을 끊어 위 표에서 가장 강력한 식별 정보를 없앱니다.

많은 Zcash 지갑이 기반으로 사용하는 Rust 라이브러리에서 이를 지원합니다. zcash_client_backend에는 Rust Tor 구현인 [Arti](https://tpo.pages.torproject.net/core/arti/) 기반의 Tor 모듈이 포함되어 있습니다. 따라서 지갑은 별도의 Tor 클라이언트를 함께 배포하지 않고도 동기화, 거래 브로드캐스트, 가격 조회를 Tor을 통해 라우팅할 수 있습니다.

Zaino 개발자들도 위협 모델을 직접 인용하며 같은 주장을 합니다. “Zcash 인덱싱 서버로부터 클라이언트의 신원을 숨기려면 Nym 또는 Tor 같은 익명 전송 프로토콜을 사용할 필요가 있습니다.”

**ZODL**에서는 고급 설정에서 Tor을 설정할 수 있습니다. 지갑의 릴리스 노트는 “메타데이터 노출을 줄이고 싶다면” 수동 연결 모드를 선택하고 “고급 설정에서 Tor을 활성화”하라고 안내합니다. 앱은 지갑을 복원하기 전에 Tor을 켜도록 제안하기도 합니다. 새 IP가 지갑의 전체 내역과 연결될 수 있는 순간이 바로 복원 시점입니다.

주의할 점은 2가지입니다. Tor은 서버로부터 IP를 숨기지만, 사용자가 보내는 요청에서 서버가 알아내는 정보는 바꾸지 않습니다. 또한 어니언 라우팅은 지연 시간을 늘려 동기화가 더 오래 걸리게 합니다. 직접 서버를 운영하면 운영자가 자신이므로 다른 방식으로 신뢰 문제를 없앨 수 있습니다.

### OHTTP을 통한 비공개 연결

3.20.0(2026년 11월)부터 Android용 ZODL은 기본적으로 [Oblivious HTTP](/zcash-tech/oblivious-http)을 통해 서버에 연결합니다. 지갑은 각 요청을 ZODL의 OHTTP 게이트웨이용으로 봉인한 뒤 독립 운영자가 운영하는 릴레이를 통해 보냅니다. 릴레이는 IP 주소를 보지만 요청은 볼 수 없습니다. 게이트웨이와 그 뒤의 lightwalletd는 요청을 보지만 릴레이의 주소만 볼 수 있습니다. 릴레이와 게이트웨이 운영자가 기록을 서로 결합하지 않는 동안에만 보호가 적용됩니다. 또한 ZODL 자체 서버에만 적용되며, 사용자가 직접 선택한 사용자 지정 서버에는 적용되지 않습니다.

### 현재 라이트 지갑 서버

이 모든 구현체는 [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol) 저장소에 정의된 동일한 gRPC 서비스를 구현하거나 구현을 목표로 하며, 일부는 해당 서비스 앞단에서 작동합니다. 일반적으로 한 구현체와 호환되는 지갑은 다른 구현체와도 호환됩니다. 차이는 성능, 기능, 성숙도, 추가 프라이버시 기능, 체인 데이터를 가져오는 방식에 있습니다.

| 서버 | 상태 (2026년 12월) | 백엔드 | 비고 |
|:--|:--|:--|:--|
| **lightwalletd** | 프로덕션 | JSON-RPC → Zebra / Zakura | 기존 Go 구현입니다. v0.7.0(2026년 12월)은 NU8 지원(PQ 투명 주소, ZIP 248 v7 파싱)을 추가합니다. 기본 포트는 `:9067`입니다. |
| **Zaino** (`zainod`) | 프로덕션 수준 | JSON-RPC 또는 동일 호스트의 Zebra 상태 | Zingo 팀의 Rust 인덱서입니다. 최근 버전은 0.11.0 전후입니다. `feat/nu7` 브랜치에서 NU7을 지원합니다. 기본적으로 TLS를 적용합니다. lightwalletd을 그대로 대체할 수 있습니다. |
| **ztreamer** | 프로덕션 (fastz.cash) | 내장 또는 원격 Zakura | Zcash Labs의 고성능 Rust 인덱서입니다. v0.2 이상은 원격 모드(스냅샷, 피어 또는 원격 Zakura에서 동기화)와 P2P CompactTxStreamer을 추가합니다. 지역 [fastz.cash](https://fastz.cash) 네트워크를 구동합니다. |
| **zingod** | 프로덕션 | 검증자 + 로컬 인덱스 | Zingo Labs 인덱서입니다. 처리량이 높고 NU7을 지원합니다. 공개 엔드포인트는 `zec.global`입니다. lightwalletd와 동일한 프로토콜을 사용합니다. |
| **Zinder** | 초기 / 알파 | 자체 인덱스 + 어댑터 | Zcash Foundation의 자체 호스팅 인덱서입니다. 호환성 어댑터를 통해 CompactTxStreamer을 사용하며(자체적으로 더 풍부한 WalletQuery API도 제공합니다), Zebra 또는 Zakura에서 데이터를 읽습니다. 공개 TLS 엔드포인트를 사용할 수 있습니다. |
| **zero-indexer** | 특수 목적 프로덕션 | 기존 라이트 지갑 서버 앞의 심 | Shielded Labs 인증 프런트엔드입니다. 풀 경계(턴스타일)를 통과하는 거래(Orchard 및 Sapling 마이그레이션)를 묶어 섞으므로 운영자가 IP 주소와 공개된 금액을 쉽게 연결할 수 없습니다. 이를 지원하는 지갑에서 서버 주소를 그대로 대체해 사용할 수 있습니다. |
| **zebrad 네이티브** | 실험적 | 프로세스 내 | Zebra 자체에 포함된 CompactTxStreamer입니다(2026년 중반 병합). 평문만 지원하며 TLS는 제공하지 않습니다. 루프백 및 개발 환경에 적합하며, 공개 노출에는 적합하지 않습니다. |
| **lightwalletd-rs** | 베타 | zebrad JSON-RPC 또는 같은 위치의 상태 | Rust 재작성 버전입니다. 기본적으로 TLS를 사용합니다. 감사를 받지 않았으며, 공개 호스팅은 제한적입니다. |

**NU8 노트(2026년 12월 17일 블록 3,685,000에서 활성화):** 서버와 지갑은 양자 내성 투명 주소와 새로운 거래 형식을 처리할 수 있도록 업데이트해야 합니다. lightwalletd 0.7.0이 기준 업그레이드이며, 다른 서버들도 이를 따라가고 있습니다.

### Rust 인덱서, Zaino

[Zaino](/zcash-tech/zaino)은 Zingo 팀이 Rust로 작성한 인덱서로, zcashd 폐기 작업의 일환으로 lightwalletd을 대체하도록 개발되었습니다. Zebra 또는 Zakura 풀 검증자가 보유한 체인 데이터를 읽어 라이트 클라이언트, 풀 클라이언트, 블록 탐색기에 제공합니다.

현재 활발히 개발되고 있습니다. 최근 릴리스(약 0.11.0)는 동시성을 개선하고 `GetStandardFee` 같은 기능을 추가합니다. NU7 지원은 `feat/nu7` 브랜치에서 제공됩니다. 가능한 경우 lightwalletd와의 하위 호환성을 유지하므로 지갑을 다시 작성하지 않고도 이를 가리키도록 설정할 수 있습니다. 명시적으로 비활성화하지 않는 한 TLS가 기본적으로 적용됩니다.

Zaino에는 아키텍처 다이어그램을 포함한 별도 페이지가 있으므로, 이 페이지에서는 라이트월렛 서버로서의 역할만 다룹니다.

### ztreamer와 fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer)는 Zcash Labs이 Rust로 작성한 고성능 Zcash 인덱서 겸 라이트월렛 서버입니다. 지연 시간은 짧고 처리량은 높도록 설계되었으며, 공개 [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) 인덱서 네트워크를 구동합니다(2026년 11월 19일 발표).

fastz.cash는 지역별 엣지 서버를 운영합니다(현재 프랑크푸르트, 런던, 버지니아, 오리건, 상파울루, 싱가포르, 오사카). 각 지역에는 자체 풀 노드와 로컬 ztreamer 인덱스가 있습니다. TLS는 노드에서 종료됩니다. GetLatestBlock 호출의 전 세계 측정 중앙값은 첫 응답까지 약 35ms였습니다. 블록 범위 동기화는 최신 lightwalletd보다 최대 약 3배 빠른 것으로 보고되었으며, 인덱스 용량이 작아(약 18GB) 추가 엣지 위치를 운영하기 쉽습니다.

상태와 가장 가까운 엔드포인트: [status.fastz.cash](https://status.fastz.cash).

**프라이버시 참고:** fastz.cash는 Valar Group의 wallet-pir 서비스도 운영합니다. Vizor 사용자는 이를 이용해 요청하는 노트나 범위에 관해 서버가 알아내는 메타데이터를 줄이는 비공개 동기화 질의를 할 수 있습니다. 이는 위에서 설명한 일반적인 라이트월렛 위협 모델에 프라이버시 보호 계층을 더하지만, Tor을 대체하거나 운영자 선택의 중요성을 없애지는 않습니다.

ztreamer는 오픈 소스이며 독립적으로 실행할 수 있습니다(내장형 Zakura 노드 또는 원격 모드 — 스냅샷, 다른 ztreamer 피어 또는 원격 Zakura 노드에서 동기화). lightwalletd 및 Zaino처럼 gRPC를 통해 라이트 지갑 프로토콜을 제공합니다. 활발히 개발 중이며, 프로덕션 인프라이자 향후 라이트 지갑 프로토콜 개선을 검증하는 시험대로 자리매김하고 있습니다. v0.2+에서는 원격 모드와 P2P CompactTxStreamer 지원이 추가되었습니다.

### zingod

[zingod](https://zingolabs.org/zingod/)는 Zingo Labs의 프로덕션 인덱서입니다. 하나 이상의 신뢰할 수 있는 검증자(Zebra 또는 Zakura)를 따르고 자체 인덱스를 구축하며, 표준 CompactTxStreamer gRPC 서비스를 제공합니다. 처리량이 높고 NU7를 지원합니다. 공개 엔드포인트는 `zec.global`입니다(상태: [status.zec.global](https://status.zec.global)).

### Zinder

[Zinder](/zcash-tech/zinder)는 Rust로 작성되고 Zcash Foundation에서 배포하는 자체 호스팅 Zcash 인덱서입니다. Zebra 또는 Zakura 풀 노드에서 체인을 한 번 읽고, 일관된 체인 뷰를 (“epoch”에 고정해) 저장한 뒤 여러 지갑, 애플리케이션, 탐색기에 동시에 제공합니다.

연결 방법 2가지:

- lightwalletd와 호환되고 `CompactTxStreamer`를 사용하는 어댑터로, 기존 라이트 지갑이 코드 변경 없이 이를 가리키도록 할 수 있습니다.
- 더 많은 기능을 원하는 클라이언트를 위한 Zinder 자체의 더 풍부한 `WalletQuery` gRPC API.

현재 알파 단계입니다. 네이티브 API, 저장소 구성, 배포 토폴로지는 계속 바뀌고 있습니다. Foundation은 어댑터와 네이티브 API 모두를 위한 공개 TLS 엔드포인트를 운영합니다. 키와 거래정보 보호 스캔은 지갑에 남아 있습니다.

아키텍처, 요구 사항(아카이브 노드, 특정 Zebra/Zakura 버전) 및 설정은 전용 [Zinder 페이지](/zcash-tech/zinder)를 참조하세요.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer)는 [Shielded Labs](https://shieldedlabs.net)가 구축한 특수 증명 프런트엔드입니다. 범용 라이트 지갑 서버 대체품은 아닙니다. 기존 라이트 지갑 서버 앞단에 위치하며, 풀 경계(“턴스타일”) 거래의 특정 프라이버시 문제를 해결하도록 설계되었습니다.

거래정보 보호 노트가 풀 경계를 넘을 때(예를 들어 Orchard 또는 Sapling에서 이동할 때), 턴스타일 검증을 위해 설계상 금액이 온체인에 공개됩니다. 따라서 일반 라이트 지갑 서버 운영자는 거래를 보낸 IP 주소와 공개된 금액을 연결할 수 있습니다. zero-indexer는 이러한 연결 가능성을 줄입니다:

- 일반적인 라이트 지갑 서버 앞에는 작은 **중계 계층(shim)**(인증된 보안 영역에서 실행)이 있습니다.
- 중계 계층은 풀 경계 거래를 **허브(hub)**에 전달합니다.
- 약 60블록(약 25분)마다 허브가 배치를 검증하고 섞어서 게시합니다.
- 거래 조회도 허브를 거치므로 운영자가 지갑이 방금 보낸 거래를 가져오는 과정을 쉽게 지켜볼 수 없습니다.

제로 인덱서 심은 동일한 라이트 지갑 프로토콜(ZIP-307)을 구현하므로, 이를 지원하는 지갑에서는 서버 주소만 바꾸면 됩니다. 공개된 예시로는 `zero.zec.rocks:443` 및 `shield.fastz.cash:443`가 있습니다. 증명 상태는 [ZecBlock](https://zecblock.com/network/attestations)에 게시됩니다.

풀 간 자금을 옮기면서 운영자가 IP와 공개된 금액을 연결하지 못하도록 추가로 보호하고 싶을 때 가장 유용합니다. 일반적인 거래정보 보호 동기화 및 전송에서는 선택 사항입니다.

### 직접 운영하기

가장 확실한 방법은 직접 운영자가 되어 신뢰 문제를 완전히 없애는 것입니다. 주요 오픈소스 서버는 다음과 같습니다:

- [lightwalletd](https://github.com/zcash/lightwalletd) (Go)
- [Zaino](https://github.com/zingolabs/zaino) (Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer) (Rust)
- [zingod](https://zingolabs.org/zingod/) (Zingo Labs)
- [Zinder](/zcash-tech/zinder) (Zcash Foundation, 알파)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) (Shielded Labs, 특화된 프런트엔드)

전체 검증 노드에서 데이터를 읽으므로 [Zebra](/zcash-tech/zebra-full-node) 또는 Zakura도 필요합니다. 일반적인 스택은 다음과 같습니다:

- Zebra 또는 Zakura + lightwalletd
- Zebra 또는 Zakura + Zaino
- Zakura(임베디드 또는 원격) + ztreamer
- Zebra 또는 Zakura + zingod
- Zebra 또는 Zakura + Zinder(lightwalletd 어댑터 포함)
- 기존 라이트 지갑 서버 + zero-indexer shim(턴스타일 프라이버시용)

zec.rocks 서버는 [Zcash Stack](/guides/zcash-stack)로 배포됩니다. 이는 오픈 소스 Helm 차트이자 Docker Compose 키트로, Zebra와 lightwalletd(또는 Zaino)를 함께 실행합니다.

## 실용적인 정보

### 서버 목록

[hosh.zec.rocks](https://hosh.zec.rocks/zec) 대시보드에서는 공개 서버와 서버 상태를 추적하므로, 실제로 어떤 서버가 작동 중인지 확인할 수 있습니다. [status.zec.rocks](https://status.zec.rocks/)에서는 서비스 상태를 보여줍니다. fastz.cash 네트워크 상태는 [status.fastz.cash](https://status.fastz.cash)에서, zingod 상태는 [status.zec.global](https://status.zec.global)에서 확인할 수 있습니다.

작성 시점에 공개 대시보드에 나열된 서버:

| 서버 | 참고 |
|:--|:--|
| zec.rocks:443 | 지역 엔드포인트는 na.zec.rocks, eu.zec.rocks, ap.zec.rocks, sa.zec.rocks에도 함께 나열되어 있습니다 |
| zec-node.cakewallet.com:443 | Cake Wallet의 도메인에 있습니다 |
| zec.0xrpc.io:443 | 여러 체인의 무료 공개 엔드포인트를 제공하며 용량 확보를 위한 기부를 요청하는 0xRPC에서 운영합니다 |
| zaino.unsafe.zec.rocks:443 | Zaino 인스턴스입니다. 호스트 이름을 확인하고 실험용으로 취급하세요 |
| testnet.zec.rocks:443 | 테스트넷이며, zaino.testnet.unsafe.zec.rocks에 Zaino 테스트넷 인스턴스가 나열되어 있습니다 |
| rpc.fastz.cash | Zcash Labs에서 제공하는 공개 ztreamer 네트워크입니다. 지역 엔드포인트와 상태는 status.fastz.cash에서 확인하세요. |
| zec.global | Zingo Labs에서 제공하는 공개 zingod 엔드포인트입니다. status.zec.global에서 확인하세요. |
| zero.zec.rocks:443 | zero-indexer(Shielded Labs)입니다. 평소처럼 동기화하세요. Orchard/Sapling 턴스타일 거래는 일괄 처리하고 섞어서 게시하는 공유 허브로 전송됩니다. 증명 상태는 [ZecBlock](https://zecblock.com/network/attestations)에서 확인하세요. |
| shield.fastz.cash:443 | Zcash Labs의 zero-indexer 서버이며, zero.zec.rocks와 동일한 설계입니다. |

이 목록을 그대로 믿기보다 대시보드를 확인하세요. 운영자는 바뀔 수 있으므로 이와 같은 페이지의 정보는 오래될 수 있습니다.

### 지갑에서 서버 바꾸기

신뢰하는 운영자를 선택하거나, 여러 운영자에게 활동을 분산하거나, 직접 운영하는 서버를 지정하려는 경우 바꾸면 좋습니다.

아래 메뉴 경로는 페이지를 업데이트할 당시 유효했지만 지갑 인터페이스는 바뀔 수 있으므로 정확한 경로라기보다 참고 정보로 봐주세요. 고급 설정이나 서버 옵션을 찾아보세요.

#### ZODL

이전 이름은 Zashi입니다. 오른쪽 위 톱니바퀴를 누른 뒤 고급 설정으로 이동하세요. 같은 화면에 Tor이 있습니다. 서버가 오래되어 동기화에 실패한 경우 ZODL에서 서버 전환 바로 가기도 제공합니다.

3.20.0부터 Android의 서버 화면에는 3가지 연결 모드가 있습니다. **비공개**(OHTTP을 통한 ZODL 서버 연결, 기본값), **공개**(가장 빠른 공개 서버로 자동 전환), **수동**(사용자 지정 서버 포함, 직접 선택한 서버)입니다. 업데이트 전에 설정한 사용자 지정 서버는 그대로 유지됩니다.

#### Zkool

Ywallet의 후속 지갑으로 같은 개발자가 만들었습니다(Ywallet 자체는 더 이상 유지 관리되지 않으며 Ironwood 이후 네트워크를 따라갈 수 없습니다). 계정 화면 위쪽의 톱니바퀴 아이콘(설정 열기)을 누른 뒤 라이트 노드 서버 항목을 선택하세요. 옆의 목록 버튼으로 알려진 서버 중에서 고를 수 있으며, 아래의 직접 / Tor / Nym / 프록시 전환 버튼으로 지갑의 연결 방식을 설정할 수 있습니다.

#### Zingo

왼쪽 위의 햄버거 메뉴를 누른 뒤 설정을 선택하고 아래로 스크롤하세요.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

왼쪽 위의 햄버거 메뉴를 누른 뒤 설정, 고급을 차례로 선택하세요.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

화면 캡처는 2025년 3월에 촬영했으며, 이후 앱이 업데이트되었으므로 버튼 위치가 바뀌었을 수 있습니다.

## 흔히 하는 실수

**서버가 거래를 읽을 수 있다고 생각하기**. 서버는 거래를 읽을 수 없습니다. 키는 기기에 보관되고, 완전히 거래정보 보호된 거래 안의 금액과 메모는 암호화된 상태로 유지됩니다. 서버가 침해된 경우에도 마찬가지입니다.

**“거래정보 보호”를 “익명 연결”로 해석하기**. 거래정보 보호 거래는 블록체인에서 이루어지는 일을 보호합니다. IP 주소와 활동 시점은 별개의 계층이며, 서버는 바로 그 정보를 볼 수 있습니다.

**Tor이 흔적을 모두 없앤다고 생각하기**. Tor은 서버로부터 IP를 숨기지만, 사용자가 보내는 요청에서 서버가 알아내는 정보는 바꾸지 않으며 동기화 지연 시간도 늘립니다.

**위키 페이지의 서버 목록을 그대로 믿기**. 운영자는 바뀔 수 있습니다. 지갑을 서버에 연결하기 전에 실제 운영 중인 서버를 [hosh.zec.rocks](https://hosh.zec.rocks/zec) 및 [status.fastz.cash](https://status.fastz.cash)에서 확인하세요.

## 요약

라이트월렛을 사용하면 디스크 공간을 많이 쓰지 않고 거래정보 보호 구역을 이용할 수 있어 좋은 선택입니다. 다만 무엇을 주고받는지 분명히 알아두세요. 서버는 자금을 가져가거나 거래정보 보호 거래의 금액을 읽을 수 없지만, IP 주소와 거래 시점은 알아내기 쉽습니다. Tor을 통해 연결을 라우팅하고, 운영자를 신중히 선택하거나, 직접 운영하세요.

## 관련 페이지

- [누가 여러분의 Zcash Payment](/start-here/who-can-see-your-zcash-payment)를 볼 수 있나요? — 같은 질문을 초보자 관점에서 살펴봅니다.
- [Oblivious HTTP (OHTTP)](/zcash-tech/oblivious-http) — ZODL의 비공개 연결이 서버에서 여러분의 IP 주소를 어떻게 숨기는지, 그리고 Tor와 어떻게 비교되는지 설명합니다.
- [블록 탐색기에서 볼 수 있는 정보](/zcash-tech/what-a-block-explorer-can-see) — 서버에서 보이는 정보와 달리 온체인에서 무엇이 보이는지 설명합니다.
- [Zaino](/zcash-tech/zaino) — 아키텍처 다이어그램과 Rust 인덱서의 더 넓은 역할을 살펴봅니다.
- [Zinder](/zcash-tech/zinder) — Zcash Foundation의 알파 인덱서로, lightwalletd 호환 어댑터를 통해 라이트 지갑에 서비스를 제공합니다.
- [Zebra 풀 노드](/zcash-tech/zebra-full-node) — 라이트 지갑 서버가 데이터를 읽어 오는 검증자입니다.
- [Zakura 노드](/zcash-tech/zakura-node) — 대체 풀 노드입니다(Zebra에서 포크되었으며 가지치기와 스냅샷을 지원합니다).
- [Zcash 지갑 동기화](/zcash-tech/zcash-wallet-syncing) — 서버가 보내는 압축 블록을 지갑에서 처리하는 방법을 설명합니다.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — fastz.cash 네트워크에서 사용하는 고성능 Rust 인덱서입니다.
- [zingod](https://zingolabs.org/zingod/) — Zingo Labs의 프로덕션 인덱서입니다.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — 프라이버시를 보호하는 풀 경계 마이그레이션을 위한 Shielded Labs 검증 프런트엔드입니다.

**최종 업데이트:** 2026년 12월
