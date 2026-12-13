<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 수정"/>
</a>

# Zcash Payment 결제 지원 서비스

가맹점으로서 ZEC를 받는 8가지 방법을 나란히 비교했습니다. 각 서비스는 **2026년 7월 29일**에 제공업체의 자체 사이트와 API를 확인했습니다. 프라이버시 코인 지원은 자주 바뀌므로 연동하기 전에 제공업체 사이트에서 확인하세요.

## 어떤 서비스를 선택할까요

프라이버시와 제어권을 최대한 확보하려면 사이트에 약간의 코드를 추가할 수 있는 경우 **BTCPay Server**, 자체 호스팅 **CipherPay** 또는 **Zcash Payment Service**을 사용하세요. 세 가지 모두 거래정보 보호 구역을 지원하고 오픈 소스이며, 자금을 대신 보관하지 않습니다.

온라인이 아니라 매장에서 결제를 받으려면 **Flexa**을 사용하세요.

투명 결제를 허용할 수 있고 호스팅 게이트웨이가 필요하다면 **NOWPayments**을 사용하세요. **Plisio**은 결제가 중단된 상태이므로(아래 항목의 날짜가 명시된 공지 참조) 당분간 선택하지 마세요.

다시 강조할 점이 하나 있습니다. 투명 결제만 지원하는 서비스는 모든 결제 금액과 주소를 블록체인에 공개합니다. 또한 호스팅되는 비커스터디 서비스에서는 viewing key를 제공해야 하므로, 회사가 자금을 쓸 수는 없어도 결제 내역을 볼 수 있습니다. 이를 피하는 유일한 방법은 직접 호스팅하는 것입니다.

**ZGo 서비스 경고, 2026년 7월 29일.** 이 페이지를 확인하는 동안 api.zgo.cash의 ZGo 백엔드는 모든 엔드포인트에서 HTTP 503을 반환했습니다. 프로젝트가 중단된 것은 아니며 관리자는 이번 달에도 커뮤니티에서 활동했습니다. 다만 이 서비스에 의존하기 전에 서비스가 작동하는지 확인하세요.

## 옵션 비교

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvc iIjoicmVtYWluIGV4YWN0bHk=]]

### 카드를 읽는 방법

- **자금 보관**은 서비스가 ZEC를 보관하는지를 뜻합니다. 비커스터디 방식에서는 자금이 사용자가 제어하는 지갑으로 들어갑니다.
- **거래정보 보호 ZEC**는 거래정보 보호 구역으로 결제받을 수 있는지를 뜻합니다. 투명 방식만 지원한다면 금액과 주소가 블록체인에 공개됩니다.
- **자체 호스팅**은 중간에 회사가 개입하지 않도록 소프트웨어를 직접 실행할 수 있는지를 뜻합니다.
- **가맹점 수수료**에는 Zcash 네트워크 수수료가 포함되지 않습니다. 네트워크 수수료는 어떤 경우든 누군가 부담합니다.

제공업체가 어떤 정보를 공개하지 않으면 추측하는 대신 “명시되지 않음” 또는 “문서화되지 않음”이라고 적었습니다. 이는 “없음”과 같은 뜻이 아닙니다.

## [CipherPay](https://www.cipherpay.app)

*몇 분 만에 Zcash 받기, 비커스터디, 구매자 데이터 없음, 중개자 없음.*

CipherPay에 보기 전용 키를 제공하면 결제는 사용자의 지갑으로 바로 들어가며 서비스는 자금을 보관하지 않습니다. 청구서마다 새 주소를 사용합니다.

Orchard만 있습니다. Sapling이나 투명 지원은 없지만, 저장소 README에는 Sapling가 언급되어 있습니다.

결제당 수수료는 1%이며, 직접 실행하면 비용이 전혀 들지 않습니다. 전체가 오픈 소스이며 SQLite를 사용하는 Rust 바이너리 또는 Docker 이미지로 실행할 수 있습니다. KYC가 필요 없고 구매자도 계정을 만들 필요가 없습니다.

연동 기능으로는 Shopify, WooCommerce, REST API, 호스팅 결제 페이지, 결제 링크, 대면 QR 코드가 있습니다.

고려할 점이 두 가지 있습니다. 2026년 2월에 출시되었으며 공개된 보안 감사가 없습니다. 또한 호스팅 요금제에서는 운영자가 viewing key를 보유하므로 결제 내역을 볼 수 있습니다. 직접 호스팅하면 이를 피할 수 있습니다. 거래정보 보호 결제는 되돌릴 수 없으므로 환불하려면 구매자가 주소를 알려줘야 합니다.

**마지막 확인일:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server는 오픈 소스 자체 호스팅 암호화폐 결제 처리 서비스입니다.*

자금 보관 측면에서 가장 강력한 선택지입니다. 지갑 백엔드는 보기 전용이며 시드나 비밀 키를 보관하지 않으므로 서버가 침해되더라도 자금을 쓸 수 없습니다.

Sapling, Orchard 및 통합 주소를 포함해 거래정보 보호 방식만 지원합니다. 투명 방식으로 대체할 수 없으므로 이를 전제로 계획하지 마세요.

설치하려면 feat/zec 브랜치의 btcpay-zcash Docker 포크와 Zkool 또는 Zingo 같은 지갑에서 내보낸 viewing key가 필요합니다. 기본적으로 원격 lightwalletd에 연결하지만, 직접 Zebra와 lightwalletd을 실행할 수도 있습니다.

알아둘 제한 사항이 하나 있습니다. 플러그인은 인스턴스의 모든 상점에 단일 Zcash 지갑을 사용하므로 공유 서버에서는 실행하지 마세요. 상점별 지갑 기능은 개발 중입니다.

소프트웨어 자체에는 수수료가 없습니다. Zcash 네트워크 수수료와 호스팅 비용은 사용자가 부담합니다.

**마지막 확인일:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*온라인 가맹점을 위한 무료 자체 호스팅 Zcash payment 결제 처리 서비스입니다. Docker 컨테이너로 실행하거나 Rust 크레이트로 내장할 수 있습니다.*

Andrew Arnott가 만든 무료 오픈 소스(MIT) 결제 처리 서비스로, 제작자는 이미 자신의 앱에서 실제 결제에 사용하고 있습니다.

이 서비스는 수신 viewing key(UIVK)만 보유합니다. 결제가 들어오는 것은 볼 수 있지만 자금을 쓸 수는 없으므로 서버가 침해되더라도 자금을 옮길 수 없습니다. 키는 사용자의 서버에 보관되므로 어느 회사도 결제 내역을 볼 수 없습니다.

각 결제 화면에는 Sapling 및 Orchard 수신자를 포함하고 투명 수신자는 없는 새로운 통합 주소가 생성됩니다. 결제는 사용자의 지갑으로 바로 들어갑니다.

수수료, 계정, 사용량 한도가 없습니다. Zcash 네트워크 수수료와 호스팅 비용은 사용자가 부담합니다.

자체 호스팅 방식만 지원합니다. 컨테이너 Docker 하나로 실행하거나 이미 실행 중인 앱 안에 Rust 크레이트를 넣을 수 있습니다. 사용자가 선택한 lightwalletd 서버에서 체인 데이터를 읽으므로 풀 노드가 필요하지 않습니다.

설정에는 플러그인 대신 코드가 필요합니다. 결제 시 사이트에서 서비스에 결제 주소와 QR 코드를 요청하고, 서비스는 서명된 웹훅을 통해 결제가 도착했음을 사이트에 알립니다. JavaScript 및 TypeScript 백엔드용 npm 클라이언트가 있으며, 참고할 수 있는 오픈 소스 [데모 상점](https://github.com/nerdcash/zcash-payment-demo-store)도 있습니다. Shopify 또는 WooCommerce 플러그인이 없으므로 사이트 코드를 직접 관리하거나 이를 관리할 개발자가 필요합니다.

고려할 점이 있습니다. 새 서비스입니다. 저장소는 2026년 6월에 시작되었고 npm 클라이언트는 버전 0.1이며 아직 태그가 지정된 릴리스가 없고 공개된 보안 감사도 없습니다. 자체 로그인 기능이 없는 API이므로 사설 네트워크에서 사용하고 인터넷에 공개하지 마세요. 다른 거래정보 보호 결제와 마찬가지로 환불하려면 구매자가 주소를 알려줘야 합니다.

**마지막 확인일:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo는 고객과 가맹점이 제3자 없이 직접 거래하는 전자 결제 플랫폼입니다.*

브라우저에서 실행하는 계산대라서 노트북, 태블릿 또는 휴대전화를 결제 단말기로 사용할 수 있습니다. WooCommerce 플러그인과 REST API도 있습니다. Vergara Technologies가 개발했으며 Zcash Community Grants의 지원을 받아 zcashd에서 Zebra로 이전했습니다.

자금은 고객의 지갑에서 가맹점의 지갑으로 바로 이동하며 중간에 다른 주체가 개입하지 않습니다.

Sapling 및 Orchard을 통합 주소로 지원하는 거래정보 보호 방식이며, ZIP 321를 따릅니다. 현재 출처 중 투명 주소를 처리한다고 밝힌 곳은 없으므로, 이 페이지에서는 더 이상 해당 지원을 주장하지 않습니다.

실제로 자체 호스팅할 수는 없습니다. ZGo가 사용자를 대신해 Zcash 인프라를 운영하며 배포 안내서를 공개하지 않았습니다. 소스 코드는 관리자의 자체 Git 서버에 공개되어 있지만, 사람들이 흔히 찾는 GitLab 사본은 2022년의 오래된 미러입니다.

무료 서비스도 아닙니다. ZGo는 선불 세션을 판매하며 WooCommerce에는 Pro 세션이 필요합니다. 현재 가격 페이지에 접속할 수 없어 여기에는 가격을 기재하지 않았습니다.

**마지막 확인일:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa은 고객이 자기 관리 지갑에서 Zcash를 포함한 디지털 자산을 매장에서 사용할 수 있게 해주는 결제 네트워크입니다.*

Flexa는 결제 페이지 게이트웨이가 아니므로 여기 나열된 다른 서비스의 대안은 아닙니다. 고객은 Zodl 같은 Flexa 지원 지갑을 열고 일회용 코드를 보여주면 매장에서 이를 스캔합니다. ZEC 청구서도 없고 전자상거래 플러그인도 없습니다.

고객은 결제하는 순간까지 코인을 직접 보유합니다. 가맹점인 사용자는 ZEC를 받지 않습니다. Flexa가 사용자가 선택한 통화로 정산하므로 암호화폐 관련 처리는 해당 서비스가 담당합니다.

Flexa의 자체 공지에서는 Zcash 연동을 거래정보 보호 ZEC로 결제하는 방식이라고 설명합니다. Flexa가 어떤 주소 유형으로 수신하는지는 어디에도 공개되어 있지 않습니다.

환전과 자금 보관을 포함해 결제당 수수료는 1%이며 추가 비용은 없습니다.

미국에서 이용할 수 있으며, 2026년 7월부터는 SEPA 국가 및 지역 37곳에서도 이용할 수 있습니다. 유럽에서 ZEC를 사용할 수 있는지는 명시되어 있지 않습니다.

**마지막 확인일:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments는 가맹점이 Zcash payments와 기부금을 쉽게 받을 수 있도록 지원하는 암호화폐 결제 게이트웨이입니다.*

거래정보 보호 방식은 지원하지 않습니다. 문서에서는 Zcash에 투명 주소를 설정하라고 안내하며, 그런 방식으로 별도 언급된 코인은 ZEC뿐입니다. 사용자가 받는 모든 결제는 블록체인에 공개됩니다.

기본 설정은 비커스터디 방식입니다. FAQ에 따르면 자금을 저장하지 않으며 개인 키도 보유하지 않습니다. 선택 가능한 커스터디 잔액 기능이 있으므로 확실히 확인해야 한다면 계정 설정을 살펴보세요.

일반 결제 수수료는 0.5%이며, 여러 통화로 결제하거나 고정 환율을 적용하거나 “사용자가 수수료 부담” 방식으로 결제하면 1%입니다. 여기에 네트워크 수수료가 추가됩니다.

법으로 금지된 지역을 제외하고 전 세계에서 이용할 수 있습니다. 암호화폐 결제를 받기 시작할 때 KYC는 필요하지 않으며 법정화폐를 인출할 때만 필요합니다.

**마지막 확인일:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio는 Zcash 지원을 명시한 암호화폐 결제 게이트웨이입니다. 현재 결제 처리가 중단된 상태입니다. 위 날짜가 명시된 공지를 참조하세요.*

> **결제 중단 — 2026년 11월 12일 확인.** Plisio의 [홈페이지](https://plisio.net/)에 따르면 복구 작업이 진행되는 동안 입출금이 일시 중단되었습니다. 자금을 보내기 전에 제공업체에 확인하세요. Zcash 전용 페이지는 현재 404 오류를 반환하지만, 이것만으로 ZEC의 상장 폐지를 단정할 수는 없습니다. 아래 수수료, 자금 보관 및 주소 지원 정보는 2026년 7월 29일에 마지막으로 검토했으며 다시 확인하지 않았습니다.

커스터디 방식으로 취급하세요. Plisio의 홍보 자료에서는 비커스터디라고 하지만 자체 도움말 페이지에는 플랫폼 잔액 보관, 콜드 스토리지, 출금 절차가 설명되어 있습니다. 비커스터디라는 주장은 확인할 수 없었습니다.

Plisio는 어떤 Zcash 주소 유형을 사용하는지 밝히지 않으므로, 다른 정보가 확인될 때까지 투명 방식이라고 가정하세요.

지갑은 무료이며 게이트웨이와 API 수수료는 0.5%, 화이트 라벨은 1.5%입니다. 화이트 라벨은 호스팅 서비스의 브랜드를 바꾼 것으로, 자체 호스팅이 아닙니다.

결제를 받는 데 KYC가 필요하지 않으며 제한 국가 목록도 공개되어 있지 않습니다.

**마지막 확인일:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay는 Zcash payments를 지원하는 암호화폐 결제 플랫폼입니다.*

Binance는 거래정보 보호 주소에서 보낸 ZEC를 거부합니다. 이 거부 때문에 TEX 주소가 만들어졌습니다.

완전한 커스터디 방식입니다. 결제는 Binance Pay 지갑 사이에서 오프체인으로 이동하며, 인증된 Binance 계정이 필요합니다.

지갑 간 송금은 무료이며, 가맹점 출금 수수료는 0.8%(최대 5 USD)이고 Mini Program 가맹점은 1%를 냅니다.

이용하기 전에 거주 지역에서 서비스가 제공되는지 확인하세요. 일부 국가와 업종에서는 Binance Pay를 사용할 수 없고, ZEC는 2023년부터 프랑스, 스페인, 이탈리아, 폴란드 사용자를 대상으로 상장 폐지되었으며, MiCA에 따라 EEA 지역의 서비스에도 차질이 생겼습니다.

**마지막 확인일:** 2026-07-29

## 더 이상 받지 않는 ZEC

이 두 서비스는 이전에 이 페이지에 등록되어 있었습니다. 2026년 7월 29일에 각 제공업체의 현재 통화 목록을 확인한 결과, 둘 다 Zcash를 지원하지 않습니다.

**CoinPayments**의 v2 코인 목록, 기존 목록, 실시간 통화 API에는 ZEC가 없습니다. Zcash 문서는 이제 홈페이지로 연결됩니다.

**CoinGate**의 지원 통화 페이지와 공개 API에는 ZEC가 없습니다. 상장 폐지 공지는 없었으므로 이유와 날짜는 알 수 없습니다.

둘 중 하나가 Zcash를 다시 지원하면 새로 확인한 날짜와 함께 다시 추가하세요.

## 이 페이지를 정확하게 유지하기

프라이버시 코인 지원은 바뀌므로 이 페이지의 정확성은 마지막 확인 시점에 달려 있습니다. 검토할 때는 다음을 확인하세요.

1. 제공업체의 통화 목록이나 API를 직접 확인하세요. 위에서 제외한 두 서비스의 경우 제3자 목록은 최신 정보가 아니었습니다.
2. 지원되는 Zcash 주소 유형을 확인하세요. “Zcash 지원”은 보통 투명 주소만 지원한다는 뜻입니다.
3. 표와 제공업체 항목의 확인 날짜를 업데이트하세요.
