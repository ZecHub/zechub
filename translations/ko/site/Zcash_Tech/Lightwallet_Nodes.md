<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Zcash 라이트 지갑 노드

## 요약

* 대부분의 사람은 블록체인(blockchain) 전체를 다운로드하지 않는 라이트 지갑(light wallet)을 통해 Zcash을 사용합니다. 대신 필요한 작업을 이미 마친 서버와 통신합니다.
* 여러 오픈 소스 서버가 라이트 지갑 프로토콜(protocol)(`CompactTxStreamer` / ZIP-307)을 구현합니다.
  - **lightwalletd**(최초 구현, Go) — 운영 이력이 가장 깁니다. v0.7.0(2026년 12월)에는 NU8 / 양자 컴퓨터 공격에 대비한 투명 주소 지원이 추가되었습니다.
  - **Zaino**(`zainod`, Rust) — zcashd 이후를 위해 만들어진 인덱서(indexer)입니다. lightwalletd을 설정 변경만으로 대체할 수 있으며, 현재 Umbriel Systems Ltd.가 유지관리합니다.
  - **ztreamer**(Rust, Zcash Labs) — 공개 [fastz.cash](https://fastz.cash) 네트워크를 구동하는 고성능 인덱서입니다. 내장형 또는 원격 Zakura를 지원합니다.
  - **zingod**(Zingo Labs) — 실제 운영에 사용되는 고처리량 인덱서입니다. 공개 접속 주소는 `zec.global`입니다.
  - **Zinder**(Zcash Foundation, 알파) — lightwalletd 호환 어댑터와 자체 확장 API를 갖춘 자체 호스팅 인덱서입니다.
  - **zero-indexer**(Shielded Labs) — 프라이버시를 강화하기 위해 풀 경계 거래, 즉 턴스타일(turnstile) 거래를 모아 순서를 섞는 특수한 검증된 프런트엔드입니다.
  - 그 밖의 실험적이거나 초기 단계인 구현으로는 zebrad의 자체 CompactTxStreamer와 lightwalletd-rs가 있습니다.
* 키는 기기 밖으로 나가지 않으며, 서버는 자금을 사용하거나 거래정보가 완전히 보호되는 거래의 금액과 메모 내용을 읽을 수 없습니다.
* 서버가 파악하기 쉬운 정보는 IP 주소와 활동 시점입니다. 거래정보 보호 거래는 블록체인에 기록되는 내용을 보호하지만, 서버와의 연결까지 보호하지는 않습니다.
* Tor는 식별 정보인 IP를 숨깁니다. `zcash_client_backend` 기반 지갑에서 사용할 수 있으며, ZODL에서는 고급 설정에서 켤 수 있습니다.
* Android용 ZODL(3.20.0 이상)은 기본적으로 [Oblivious HTTP(OHTTP)](/zcash-tech/oblivious-http)를 통한 비공개 연결로 IP를 숨깁니다. 중계 서버는 IP를 보지만 요청 내용은 보지 못하고, ZODL의 게이트웨이는 요청 내용을 보지만 IP는 보지 못합니다.
* 지갑이 사용하는 서버를 바꾸거나 직접 운영할 수 있습니다. 위 서버는 모두 오픈 소스이며 풀 노드(full node)(Zebra 또는 Zakura)에서 데이터를 읽습니다.

## 핵심 설명

대부분의 사람은 블록체인 전체를 다운로드하지 않는 라이트 지갑을 통해 Zcash을 사용합니다. 대신 필요한 작업을 이미 마친 서버와 통신합니다. 이 페이지에서는 이러한 서버가 무엇인지, 서버가 사용자에 대해 볼 수 있는 정보와 볼 수 없는 정보가 무엇인지, Tor를 통해 연결하는 방법, 지갑이 사용하는 서버를 바꾸는 방법을 설명합니다.

현재 라이트 지갑에 서비스를 제공하는 소프트웨어는 여러 가지입니다. **lightwalletd**은 Go로 작성된 최초의 서비스입니다. **Zaino**는 zcashd 사용 중단 작업의 일환으로 만들어진, Rust로 작성된 최신 인덱서입니다. **ztreamer**는 공개 fastz.cash 네트워크를 구동하는 Zcash Labs의 고성능 Rust 인덱서입니다. **zingod**는 Zingo Labs의 실제 운영용 인덱서입니다. **Zinder**는 Zcash Foundation의 자체 호스팅 인덱서이며 알파 단계입니다. **zero-indexer**는 풀 경계 거래를 위해 Shielded Labs가 만든 특수한 프라이버시 프런트엔드입니다. 실험적이거나 초기 단계인 선택지도 있습니다(zebrad 자체 CompactTxStreamer, lightwalletd-rs).

### 라이트 지갑 서버가 하는 일

라이트 지갑 서버는 지갑과 Zcash 블록체인 사이에서 지갑이 적은 데이터로 체인(chain)을 확인할 수 있게 합니다. 서버는 사용자를 위해 3가지 일을 합니다.

압축 블록(compact block)을 제공합니다. 블록 전체 대신 지갑이 거래정보 보호 주소로 들어온 결제를 감지하고, 보유한 노트(note)가 사용되었는지 확인하며, 증인 데이터(witness)를 갱신하는 데 필요한 정보만 담은 압축 형태를 보냅니다.

거래를 중계합니다. 사용자가 송금하면 지갑이 완성된 거래를 서버에 전달하고, 서버는 이를 네트워크에 전파합니다.

현재 블록 높이와 지갑에 필요한 수수료 정보 등 체인 관련 질의에 답합니다.

개인 정보와 관련된 작업은 여전히 지갑이 기기에서 직접 처리합니다. 지갑은 키를 보관하고, 블록을 시험 복호화해 자신의 노트를 찾으며, 기기에서 거래를 구성하고 서명합니다.

### 서버가 볼 수 있는 정보와 볼 수 없는 정보

이 부분은 오해하기 쉽습니다. 키가 기기 밖으로 나가지 않는다고 해서 서버가 사용자에 대해 아무것도 알 수 없다는 뜻은 아닙니다.

여기서 참고하는 자료는 [Zcash 지갑 앱 위협 모델](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html)입니다. 이 문제에 관심이 있다면 전문을 읽어볼 가치가 있습니다. 이 모델은 여러 유형의 공격자를 설명합니다. 이 페이지에서 중요한 유형은 지갑과 인터넷 사이, 서버와 인터넷 사이의 트래픽을 관찰할 수 있는 공격자입니다. 서버 운영자는 지갑이 서버에 직접 연결하므로 본질적으로 이러한 위치의 일부에 있습니다.

먼저 보호되는 것부터 살펴보겠습니다. 이 모델에서는 서버를 장악한 공격자를 포함해 어떤 공격자도 “사용자의 암호화 키 자료(spending key, viewing key, seed phrase 등)를 알아낼 수 없고”, 자금을 훔치거나 사용자가 의도하지 않은 송금을 하게 만들 수도 없습니다. 거래정보가 완전히 보호되는 거래의 금액과 메모는 암호화된 상태로 유지됩니다.

반면 보호되지 않는 것도 있습니다. 위협 모델은 트래픽을 관찰하는 공격자에게 노출되는 것으로 알려진 약점을 다음과 같이 나열합니다.

| 약점 | 방법 |
|:--|:--|
| 사용자가 누구인지 알아내기 | “공격자는 사용자의 IP 주소를 알고 있으며, 이를 통해 사용자의 실제 신원을 알아낼 수 있습니다” |
| 사용자의 대략적인 위치 알아내기 | IP를 “위치 정보 데이터베이스에서 조회해 사용자의 위치를 추정”합니다 |
| 거래정보 보호 거래를 주고받았는지, 언제 주고받았는지 알아내기 | 송금에는 “더 많은 대역폭이 사용되며, 연결이 암호화되어 있어도 이를 관찰할 수 있습니다”. 이 모델은 송금과 수신 행위가 서버 자체에도 보인다고 설명합니다 |
| 시간에 따른 거래 횟수 세기 | 같은 대역폭 패턴을 더 오랫동안 관찰합니다 |
| 반복되는 결제 패턴 발견하기 | 활동이 일어나는 시점을 관찰합니다 |
| 특정 주소가 사용자의 것인지 알아내기 | 이미 주소를 아는 공격자는 “그 주소로 자금을 보내고”, 지갑이 이를 가져올 때 “대역폭 사용량이 급증하는지 지켜볼 수 있습니다” |

이 모델은 일반적인 경우 “사용자와 lightwalletd 서버 운영자 사이의 신뢰 관계”를 전제로 한다고도 설명합니다.

따라서 정확히 요약하면 다음과 같습니다. 라이트 지갑 서버는 사용자의 자금을 쓸 수 없으며, 거래정보 보호 거래의 금액이나 메모를 읽을 수도 없습니다. 하지만 IP 주소와 활동 시점은 파악하기 쉽고, 이 2가지를 결합하면 한 사람에 대해 많은 것을 알아낼 수 있습니다. 거래정보 보호 거래는 블록체인에 기록되는 내용을 보호합니다. 그 자체만으로 서버와의 연결을 숨기지는 못합니다.

## 시각적 설명 / 비유

지금까지 발행된 모든 신문을 보관하는 공공 도서관을 떠올려 보세요. 풀 노드를 운영하는 사람은 자료 전체를 집으로 가져가는 독자와 같습니다. 라이트 지갑 사용자는 그 대신 사서에게 일일 요약본을 요청하는 독자와 같습니다. 이 요약본은 자신과 관련된 내용이 있는지 알아보는 데 필요한 정보만 담은 얇은 종이입니다.

요약본은 봉해져 있습니다. 사서는 어떤 항목이 사용자에게 중요한지 읽을 수 없는 상태에서 요약본을 만들고, 사용자는 집에서 자신의 키로 이를 엽니다. 이 요약본이 압축 블록이며, 여는 과정은 기기에서 수행하는 시험 복호화입니다.

하지만 사서는 어떤 독자가 몇 시에 들어왔고 얼마나 두꺼운 묶음을 가져갔는지 여전히 볼 수 있습니다. 이것이 IP 주소와 활동 시점에 해당합니다. 봉투를 아무리 잘 봉해도 안내 데스크에서는 보이는 정보입니다. Tor는 익명의 배달원을 보내는 것과 같습니다. 사서는 똑같은 묶음을 건네지만, 어느 집으로 가는지는 더 이상 알 수 없습니다.

## 자세히 살펴보기

### Tor를 통해 연결하기

Tor는 IP 주소와 지갑 트래픽 사이의 연결을 끊어, 위 표에서 가장 강력한 식별 정보를 없앱니다.

많은 Zcash 지갑의 기반이 되는 Rust 라이브러리가 이를 지원합니다. zcash_client_backend에는 Tor의 Rust 구현체인 [Arti](https://tpo.pages.torproject.net/core/arti/)를 기반으로 만든 Tor 모듈이 포함되어 있습니다. 따라서 지갑은 별도의 Tor 클라이언트를 포함하지 않고도 동기화, 거래 전파, 가격 조회를 Tor를 통해 처리할 수 있습니다.

Zaino 개발자들도 위협 모델을 직접 인용하며 같은 주장을 합니다. “Zcash의 인덱싱 서버로부터 클라이언트의 신원을 숨기려면 익명 전송 프로토콜(예: Nym 또는 Tor)을 사용할 필요가 있습니다.”

**ZODL**에서는 고급 설정에서 Tor를 켤 수 있습니다. 지갑의 릴리스 노트는 “메타데이터 노출을 줄이고 싶다면” 수동 연결 모드를 사용하고 “고급 설정에서 Tor를 활성화”하라고 안내합니다. 또한 앱은 지갑을 복원하기 전에 Tor를 켤 수 있게 합니다. 이때 켜지 않으면 새로운 IP가 지갑의 전체 거래 내역과 연결될 수 있습니다.

주의할 점이 2가지 있습니다. Tor는 서버로부터 IP를 숨기지만, 사용자가 보낸 요청을 통해 서버가 알게 되는 정보까지 바꾸지는 않습니다. 또한 어니언 라우팅(onion routing)은 지연을 늘리므로 동기화에 시간이 더 걸립니다. 서버를 직접 운영하면 운영자가 사용자 자신이므로 신뢰 문제를 다른 방식으로 해결할 수 있습니다.

### OHTTP를 통한 비공개 연결

2026년 11월 출시된 3.20.0부터 Android용 ZODL는 기본적으로 [Oblivious HTTP](/zcash-tech/oblivious-http)를 통해 자체 서버에 연결합니다. 지갑은 각 요청을 ZODL의 OHTTP 게이트웨이만 열 수 있도록 봉한 뒤 독립 운영자가 관리하는 중계 서버를 통해 보냅니다. 중계 서버는 IP 주소는 보지만 요청 내용은 보지 못합니다. 게이트웨이와 그 뒤의 lightwalletd는 요청 내용은 보지만 중계 서버의 주소만 볼 수 있습니다. 이러한 보호는 중계 서버와 게이트웨이 운영자가 기록을 결합하지 않는 동안에만 유효하며, 사용자가 직접 선택한 맞춤형 서버가 아닌 ZODL 자체 서버에만 적용됩니다.

### 현재 사용 가능한 라이트 지갑 서버

아래 서버는 모두 [lightwallet-protocol](https://github.com/zcash/lightwallet-protocol) 저장소에 정의된 동일한 gRPC 서비스를 구현하거나 구현하려고 하며, 일부는 이를 제공하는 서버 앞에 배치됩니다. 한 서버와 호환되는 지갑은 대체로 다른 서버와도 호환됩니다. 차이는 성능, 기능, 성숙도, 추가 프라이버시 기능, 체인 데이터를 가져오는 방식에 있습니다.

| 서버 | 상태(2026년 12월) | 백엔드 | 참고 |
|:--|:--|:--|:--|
| **lightwalletd** | 실제 운영 중 | JSON-RPC → Zebra / Zakura | Go로 작성된 최초 구현입니다. v0.7.0(2026년 12월)에는 NU8 지원(양자 컴퓨터 공격에 대비한 투명 주소, ZIP 248 v7 파싱)이 추가되었습니다. 기본 포트는 `:9067`입니다. |
| **Zaino**(`zainod`) | 실제 운영 가능 | JSON-RPC 또는 동일 호스트의 Zebra 상태 데이터 | Zingo 팀의 Rust 인덱서입니다. 최근 릴리스는 0.11.0 전후입니다. `feat/nu7` 브랜치에서 NU7 지원을 사용할 수 있습니다. 기본적으로 TLS가 강제됩니다. lightwalletd을 설정 변경만으로 대체할 수 있습니다. |
| **ztreamer** | 실제 운영 중(fastz.cash) | 내장형 또는 원격 Zakura | Zcash Labs의 고성능 Rust 인덱서입니다. v0.2 이상에서는 원격 모드(스냅샷, 피어 또는 원격 Zakura에서 동기화)와 P2P CompactTxStreamer가 추가되었습니다. 지역별 [fastz.cash](https://fastz.cash) 네트워크를 구동합니다. |
| **zingod** | 실제 운영 중 | 검증 노드 + 로컬 인덱스 | Zingo Labs 인덱서입니다. 처리량이 높고 NU7에 대비되어 있습니다. 공개 접속 주소는 `zec.global`입니다. lightwalletd과 동일한 프로토콜을 사용합니다. |
| **Zinder** | 초기 / 알파 | 자체 인덱스 + 어댑터 | Zcash Foundation의 자체 호스팅 인덱서입니다. 호환 어댑터를 통해 CompactTxStreamer를 지원하며, 기능이 더 풍부한 자체 WalletQuery API도 제공합니다. Zebra 또는 Zakura에서 데이터를 읽습니다. 공개 TLS 접속 주소가 제공됩니다. |
| **zero-indexer** | 특수 목적의 실제 운영 서비스 | 기존 라이트 지갑 서버 앞에 배치하는 중간 계층 | Shielded Labs의 검증된 프런트엔드입니다. 풀 경계(턴스타일) 거래(Orchard 및 Sapling 이전 거래)를 모아 순서를 섞으므로 운영자가 IP와 공개된 금액을 쉽게 연결할 수 없습니다. 이를 지원하는 지갑에서는 서버 주소만 바꾸면 됩니다. |
| **zebrad 자체 구현** | 실험 단계 | 동일 프로세스 내부 | Zebra 자체에 포함된 CompactTxStreamer입니다(2026년 중반에 병합). TLS 없이 평문만 사용합니다. 로컬 루프백 / 개발용으로 적합하며, 공개 서비스에는 적합하지 않습니다. |
| **lightwalletd-rs** | 베타 | zebrad JSON-RPC 또는 같은 위치의 상태 데이터 | Rust를 다시 작성한 구현입니다. 기본적으로 TLS를 사용합니다. 감사를 받지 않았으며, 공개 호스팅 사례가 제한적입니다. |

**NU8 참고(2026년 12월 17일 블록 3,685,000에서 활성화):** 서버와 지갑이 양자 컴퓨터 공격에 대비한 투명 주소와 새 거래 형식을 처리하려면 업데이트가 필요합니다. lightwalletd 0.7.0이 기준이 되는 업그레이드이며, 다른 서버들도 이에 맞춰 업데이트하고 있습니다.

### Zaino, Rust 인덱서

[Zaino](/zcash-tech/zaino)는 Zingo 팀이 Rust로 작성한 인덱서입니다. zcashd 사용 중단 작업의 일환으로 lightwalletd을 대체하기 위해 만들어졌습니다. Zebra 또는 Zakura 전체 검증 노드가 보관하는 체인 데이터를 읽어 라이트 클라이언트(light client), 전체 클라이언트, 블록 탐색기에 제공합니다.

현재 활발히 개발 중입니다. 최근 릴리스(0.11.0 전후)에서는 동시 처리 성능이 개선되고 `GetStandardFee` 등의 기능이 추가되었습니다. `feat/nu7` 브랜치에서 NU7 지원을 사용할 수 있습니다. 가능한 한 lightwalletd과의 하위 호환성을 유지하는 것을 목표로 하므로, 지갑 코드를 다시 작성하지 않고 접속 서버를 바꿀 수 있습니다. 명시적으로 비활성화하지 않으면 TLS가 기본적으로 강제됩니다.

Zaino의 구조도는 별도 페이지에 있으므로, 이 페이지에서는 라이트 지갑 서버로서의 역할만 다룹니다.

### ztreamer와 fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer)는 Zcash Labs가 Rust로 작성한 고성능 Zcash 인덱서이자 라이트 지갑 서버입니다. 낮은 지연과 높은 처리량을 목표로 설계되었으며, 공개 [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) 인덱서 네트워크를 구동합니다(2026년 11월 19일 발표).

fastz.cash는 지역별 엣지 서버를 운영합니다. 현재 지역은 프랑크푸르트, 런던, 버지니아, 오리건, 상파울루, 싱가포르, 오사카입니다. 각 지역에는 자체 풀 노드와 로컬 ztreamer 인덱스가 있습니다. TLS 연결은 해당 노드에서 종료됩니다. GetLatestBlock 호출에서 첫 응답까지 걸리는 시간의 측정 중앙값은 전 세계적으로 약 35 ms였습니다. 블록 범위 동기화는 최신 lightwalletd보다 최대 약 3배 빠른 것으로 보고되었으며, 인덱스 크기도 작아(약 18 GB) 엣지 서버를 다른 지역에도 추가하기 좋습니다.

상태와 가장 가까운 접속 주소: [status.fastz.cash](https://status.fastz.cash).

**프라이버시 참고:** fastz.cash는 Valar Group의 wallet-pir 서비스도 운영합니다. Vizor 사용자는 현재 이 서비스를 이용해 비공개 동기화 질의를 수행할 수 있습니다. 이를 통해 어떤 노트나 범위를 요청했는지 서버가 알게 되는 메타데이터를 줄일 수 있습니다. 이는 위에서 설명한 일반적인 라이트 지갑 위협 모델에 프라이버시 보호를 추가하는 계층이지, Tor나 운영자 선택을 대체하는 것은 아닙니다.

ztreamer는 오픈 소스이며 독립적으로 운영할 수 있습니다(내장형 Zakura 노드 또는 원격 모드 — 스냅샷, 다른 ztreamer 피어, 원격 Zakura 노드에서 동기화). lightwalletd 및 Zaino과 마찬가지로 gRPC를 통해 라이트 지갑 프로토콜을 제공합니다. 활발히 개발 중이며, 실제 운영을 위한 인프라인 동시에 향후 라이트 지갑 프로토콜 개선 사항을 검증하는 기반으로 자리 잡고 있습니다. v0.2 이상에는 원격 모드와 P2P CompactTxStreamer 지원이 추가되었습니다.

### zingod

[zingod](https://zingolabs.org/zingod/)는 Zingo Labs의 실제 운영용 인덱서입니다. 신뢰하는 검증 노드(Zebra 또는 Zakura) 1개 이상을 따라가며 자체 인덱스를 만들고, 표준 CompactTxStreamer gRPC 서비스를 제공합니다. 처리량이 높고 NU7에 대비되어 있습니다. 공개 접속 주소는 `zec.global`이며, 상태는 [status.zec.global](https://status.zec.global)에서 확인할 수 있습니다.

### Zinder

[Zinder](/zcash-tech/zinder)는 Rust로 작성되고 Zcash Foundation가 공개한 자체 호스팅 Zcash 인덱서입니다. Zebra 또는 Zakura 풀 노드에서 체인을 한 번 읽고, 특정 “에포크(epoch)”에 고정된 일관된 체인 데이터를 저장한 뒤 여러 지갑, 애플리케이션, 탐색기에 동시에 제공합니다.

연결 방법은 2가지입니다.

- `CompactTxStreamer`를 지원하는 lightwalletd 호환 어댑터를 사용하면 기존 라이트 지갑의 코드를 바꾸지 않고 이 서버에 연결할 수 있습니다.
- 더 많은 기능이 필요한 클라이언트는 Zinder의 자체 확장 `WalletQuery` gRPC API를 사용할 수 있습니다.

현재 알파 단계입니다. 자체 API, 저장소 구성, 배포 방식은 계속 바뀌고 있습니다. Foundation은 어댑터와 자체 API 모두를 위한 공개 TLS 접속 주소를 운영합니다. 키 보관과 거래정보 보호 거래의 검색은 지갑에서 수행됩니다.

구조, 요구 사항(아카이브 노드, 특정 Zebra/Zakura 버전), 설정 방법은 [Zinder 전용 페이지](/zcash-tech/zinder)를 참고하세요.

### zero-indexer

[zero-indexer](https://github.com/ShieldedLabs/zero-indexer)는 [Shielded Labs](https://shieldedlabs.net)가 만든 특수한 검증된 프런트엔드입니다. 범용 라이트 지갑 서버를 대체하지는 않습니다. 기존 라이트 지갑 서버 앞에 배치되며, 풀 경계(“턴스타일”) 거래에서 발생하는 특정 프라이버시 문제를 다루도록 설계되었습니다.

거래정보 보호 노트가 풀 경계를 넘으면(예: Orchard 또는 Sapling에서 이전할 때), 턴스타일에서 풀 간 자금 이동이 정확한지 검증할 수 있도록 설계상 금액이 온체인(on-chain)에 공개됩니다. 따라서 일반 라이트 지갑 서버의 운영자는 거래를 보낸 IP 주소를 공개된 금액과 연결할 수 있습니다. zero-indexer는 이러한 연결을 줄입니다.

- 검증된 보안 격리 영역에서 실행되는 작은 **중간 계층(shim)**을 일반 라이트 지갑 서버 앞에 배치합니다.
- 이 중간 계층이 풀 경계 거래를 **허브(hub)**에 전달합니다.
- 허브는 약 60블록(약 25분)마다 거래 묶음을 검증하고 순서를 섞어 공개합니다.
- 거래 조회도 허브를 거치므로, 운영자가 지갑이 방금 보낸 거래를 다시 조회하는 모습을 쉽게 관찰할 수 없습니다.

zero-indexer 중간 계층은 동일한 라이트 지갑 프로토콜(ZIP-307)을 구현합니다. 따라서 이를 지원하는 지갑에서는 서버 주소만 바꾸면 됩니다. 공개 서비스의 예로는 `zero.zec.rocks:443`와 `shield.fastz.cash:443`가 있습니다. 검증 상태는 [ZecBlock](https://zecblock.com/network/attestations)에 공개됩니다.

풀 사이에서 자금을 이전하면서 운영자가 IP와 공개된 금액을 연결하지 못하도록 추가 보호를 받고 싶을 때 특히 유용합니다. 일반적인 거래정보 보호 동기화와 송금에서는 선택 사항입니다.

### 직접 운영하기

가장 강력한 방법은 직접 서버 운영자가 되는 것입니다. 그러면 운영자를 신뢰해야 하는 문제가 완전히 사라집니다. 주요 오픈 소스 서버는 다음과 같습니다.

- [lightwalletd](https://github.com/zcash/lightwalletd)(Go)
- [Zaino](https://github.com/zingolabs/zaino)(Rust)
- [ztreamer](https://github.com/zcashlabs/ztreamer)(Rust)
- [zingod](https://zingolabs.org/zingod/)(Zingo Labs)
- [Zinder](/zcash-tech/zinder)(Zcash Foundation, 알파)
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer)(Shielded Labs, 특수 목적 프런트엔드)

이 서버들은 전체 검증 노드에서 데이터를 읽으므로 [Zebra](/zcash-tech/zebra-full-node) 또는 Zakura도 필요합니다. 일반적인 구성은 다음과 같습니다.

- Zebra 또는 Zakura + lightwalletd
- Zebra 또는 Zakura + Zaino
- Zakura(내장형 또는 원격) + ztreamer
- Zebra 또는 Zakura + zingod
- Zebra 또는 Zakura + Zinder(lightwalletd 어댑터 사용)
- 기존 라이트 지갑 서버 + zero-indexer 중간 계층(턴스타일 프라이버시 보호용)

zec.rocks 서버는 오픈 소스 Helm 차트와 Docker Compose 도구 모음인 [Zcash Stack](/guides/zcash-stack)를 사용해 배포됩니다. 이를 통해 Zebra와 lightwalletd(또는 Zaino)을 함께 실행할 수 있습니다.

## 실용적인 활용 방법

### 서버 목록

[hosh.zec.rocks](https://hosh.zec.rocks/zec) 대시보드(dashboard)에서는 공개 서버의 운영 상태를 추적합니다. 실제로 어떤 서버가 가동 중인지 확인할 때 이용하세요. [status.zec.rocks](https://status.zec.rocks/)에서는 서비스 상태를 보여 줍니다. fastz.cash 네트워크의 상태는 [status.fastz.cash](https://status.fastz.cash)에서, zingod의 상태는 [status.zec.global](https://status.zec.global)에서 확인하세요.

이 글을 작성할 당시 공개 대시보드에 올라온 서버는 다음과 같습니다.

| 서버 | 참고 사항 |
|:--|:--|
| zec.rocks:443 | 지역별 엔드포인트도 na.zec.rocks, eu.zec.rocks, ap.zec.rocks, sa.zec.rocks에 나열되어 있습니다. |
| zec-node.cakewallet.com:443 | Cake Wallet의 도메인에 있습니다. |
| zec.0xrpc.io:443 | 여러 체인의 무료 공개 엔드포인트를 제공하며 운영 용량을 유지하기 위한 기부를 요청하는 0xRPC가 운영합니다. |
| zaino.unsafe.zec.rocks:443 | Zaino 인스턴스입니다. 호스트 이름에 유의하고 실험용으로 취급하세요. |
| testnet.zec.rocks:443 | 테스트넷입니다. Zaino 테스트넷 인스턴스는 zaino.testnet.unsafe.zec.rocks에도 나열되어 있습니다. |
| rpc.fastz.cash | Zcash Labs의 공개 ztreamer 네트워크입니다. 지역별 엔드포인트와 운영 상태는 status.fastz.cash에서 확인하세요. |
| zec.global | Zingo Labs의 zingod 공개 엔드포인트입니다. status.zec.global에서 상태를 확인하세요. |
| zero.zec.rocks:443 | zero-indexer(Shielded Labs)입니다. 평소처럼 동기화하세요. Orchard/Sapling 턴스타일(turnstile) 거래는 공용 허브로 전달되며, 허브는 이를 묶고 순서를 섞어 게시합니다. 검증 증명 상태는 [ZecBlock](https://zecblock.com/network/attestations)에서 확인하세요. |
| shield.fastz.cash:443 | Zcash Labs의 zero-indexer 서버로, zero.zec.rocks와 설계가 같습니다. |

이 목록을 그대로 믿기보다 대시보드를 확인하세요. 운영자는 바뀔 수 있고, 이런 페이지의 정보는 시간이 지나면 낡습니다.

### 지갑에서 서버 변경하기

신뢰하는 운영자를 직접 선택하거나, 여러 운영자에게 활동을 분산하거나, 자체 서버를 사용하고 싶다면 서버를 변경해 볼 만합니다.

아래 메뉴 경로는 이 페이지를 업데이트할 당시에는 정확했지만, 지갑 인터페이스는 바뀔 수 있습니다. 정확한 경로라기보다 참고용으로 보시고, 고급 설정이나 서버 옵션을 찾아보세요.

#### ZODL

이전 이름은 Zashi입니다. 오른쪽 상단의 톱니바퀴를 누른 다음 고급 설정(Advanced Settings)으로 이동하세요. Tor도 같은 화면에 있습니다. 서버가 최신 상태가 아니어서 동기화에 실패하면 ZODL에서 서버 전환(Switch server) 바로가기도 제공합니다.

3.20.0부터 Android의 서버 화면에는 3가지 연결 모드가 있습니다. **비공개(Private)**는 OHTTP를 통해 ZODL의 서버에 연결하는 기본 모드이고, **공개(Public)**는 가장 빠른 공개 서버를 사용하며 서버가 자동으로 전환됩니다. **수동(Manual)**에서는 사용자 지정 서버를 포함해 원하는 서버를 선택할 수 있습니다. 업데이트 전에 설정한 사용자 지정 서버는 그대로 유지됩니다.

#### Zkool

같은 개발자가 만든 Ywallet의 후속 지갑입니다(Ywallet 자체는 더 이상 유지 관리되지 않으며 Ironwood 이후에는 네트워크 변경 사항을 따라갈 수 없습니다). 계정 화면 상단의 톱니바퀴 아이콘(설정 열기)을 누른 다음 라이트 노드 서버(Light Node Server) 입력란으로 이동하세요. 옆의 목록 버튼에서 알려진 서버를 선택할 수 있고, 그 아래의 Direct / Tor / Nym / Proxy 전환 옵션으로 지갑의 연결 방식을 설정할 수 있습니다.

#### Zingo

왼쪽 상단의 가로줄 3개 메뉴를 누르고 설정으로 이동한 다음 아래로 스크롤하세요.

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

왼쪽 상단의 가로줄 3개 메뉴를 누르고 설정, 고급 순서로 이동하세요.

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

위 스크린샷은 2025년 3월에 촬영했습니다. 이후 앱의 새 버전이 출시되었으므로 버튼 위치가 바뀌었을 수 있습니다.

## 흔한 오해

**서버가 내 거래 내용을 읽을 수 있다고 생각하는 것**. 서버는 읽을 수 없습니다. 키는 사용자의 기기에 남아 있고, 거래정보 보호 기능이 완전히 적용된 거래의 금액과 메모는 암호화된 상태로 유지됩니다. 서버를 장악한 공격자도 읽을 수 없습니다.

**“거래정보 보호”를 “익명 연결”로 이해하는 것**. 거래정보 보호 거래는 블록체인에 기록되는 내용을 보호합니다. IP 주소와 활동 시점은 별개의 정보이며, 서버는 바로 그 정보를 볼 수 있습니다.

**Tor가 모든 흔적을 없앤다고 생각하는 것**. Tor는 서버에서 사용자의 IP 주소를 숨기지만, 서버가 사용자의 요청을 통해 알게 되는 내용까지 바꾸지는 않습니다. 또한 동기화 지연이 늘어납니다.

**위키 페이지의 서버 목록을 그대로 믿는 것**. 운영자는 바뀔 수 있습니다. 지갑을 서버에 연결하기 전에 [hosh.zec.rocks](https://hosh.zec.rocks/zec)와 [status.fastz.cash](https://status.fastz.cash)에서 실제로 가동 중인 서버를 확인하세요.

## 요약

라이트 지갑(light wallet)을 사용하면 큰 디스크 공간을 들이지 않고도 거래정보 보호 구역(shielded pool)을 이용할 수 있습니다. 좋은 절충안이지만, 무엇을 맞바꾸는지 분명히 알아두세요. 서버는 사용자의 자금을 가져가거나 거래정보 보호 거래의 금액을 읽을 수 없지만, 사용자의 IP 주소와 거래 시점을 파악하기에는 유리한 위치에 있습니다. Tor를 통해 연결하거나, 운영자를 신중하게 선택하거나, 자체 서버를 운영하세요.

## 관련 페이지

- [누가 내 Zcash Payment를 볼 수 있나요?](/start-here/who-can-see-your-zcash-payment) — 같은 주제를 초보자 눈높이에서 설명합니다.
- [Oblivious HTTP(OHTTP)](/zcash-tech/oblivious-http) — ZODL의 비공개 연결이 서버에서 사용자의 IP 주소를 숨기는 방법과 Tor와의 차이점을 설명합니다.
- [블록 탐색기가 볼 수 있는 정보](/zcash-tech/what-a-block-explorer-can-see) — 서버에서 볼 수 있는 정보와 달리, 온체인에서 볼 수 있는 정보를 설명합니다.
- [Zaino](/zcash-tech/zaino) — Rust 인덱서(indexer)의 아키텍처 다이어그램과 더 폭넓은 역할을 설명합니다.
- [Zinder](/zcash-tech/zinder) — lightwalletd와 호환되는 어댑터를 통해 라이트 지갑에 데이터를 제공하는 Zcash Foundation의 알파 단계 인덱서입니다.
- [Zebra 풀 노드](/zcash-tech/zebra-full-node) — 라이트 지갑 서버가 데이터를 읽어 오는 검증 노드입니다.
- [Zakura 노드](/zcash-tech/zakura-node) — Zebra에서 분기한 대체 풀 노드로, 가지치기와 스냅샷을 지원합니다.
- [Zcash 지갑 동기화](/zcash-tech/zcash-wallet-syncing) — 서버가 보낸 압축 블록을 지갑에서 처리하는 방법을 설명합니다.
- [ztreamer](https://github.com/zcashlabs/ztreamer) — fastz.cash 네트워크에서 사용하는 고성능 Rust 인덱서입니다.
- [zingod](https://zingolabs.org/zingod/) — Zingo Labs의 운영용 인덱서입니다.
- [zero-indexer](https://github.com/ShieldedLabs/zero-indexer) — 거래정보 보호 구역 경계를 넘는 비공개 이동에 사용되는 Shielded Labs 검증 증명 기반 프런트엔드입니다.

**마지막 업데이트:** 2026년 12월
