<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 수정"/>
</a>

# Zcash Payment 결제 지원 서비스

상인으로서 ZEC을 받는 8가지 방법을 나란히 비교했습니다. 각 서비스는 **2026년 7월 29일**에 제공업체의 자체 사이트와 API를 확인했습니다. 프라이버시 코인 지원 여부는 자주 바뀌므로 연동하기 전에 제공업체 사이트에서 확인하세요.

## 어떤 서비스를 선택해야 할까요?

프라이버시와 통제력을 최대한 확보하려면 직접 호스팅하는 **BTCPay Server**, **CipherPay** 또는 사이트에 코드를 조금 추가할 수 있다면 **Zcash Payment Service**을 사용하세요. 세 서비스 모두 거래정보 보호를 지원하고, 오픈 소스이며, 고객의 자금을 보관하지 않습니다.

온라인이 아닌 매장에서 결제를 받으려면 **Flexa**을 사용하세요.

투명 결제를 허용할 수 있고 호스팅형 게이트웨이를 원한다면 **NOWPayments**을 사용하세요. **Plisio**은 결제가 중단된 상태이므로(아래 항목의 날짜가 표시된 공지 참조) 당분간 선택하지 마세요.

다시 강조할 주의 사항이 있습니다. 투명 결제만 지원하는 결제 서비스는 모든 결제 금액과 주소를 블록체인(blockchain)에 공개합니다. 또한 커스터디를 하지 않는 호스팅형 결제 서비스라도 viewing key를 제공해야 하므로, 업체가 자금을 사용할 수는 없어도 결제 내역을 볼 수 있습니다. 이를 피할 방법은 직접 호스팅하는 것뿐입니다.

**ZGo 서비스 경고, 2026년 7월 29일.** 이 페이지를 확인하는 동안 api.zgo.cash의 ZGo 백엔드가 모든 엔드포인트에서 HTTP 503을 반환했습니다. 프로젝트가 방치된 것은 아니며 관리자는 이번 달에도 커뮤니티에서 활동했지만, 이 서비스를 믿고 사용하기 전에 정상적으로 운영 중인지 확인하세요.

## 옵션 비교

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### 카드 읽는 법

- **커스터디**는 결제 서비스가 고객의 ZEC를 보관하는지를 뜻합니다. 비커스터디 방식은 자산이 고객이 통제하는 지갑으로 이동한다는 뜻입니다.
- **거래정보 보호 ZEC**는 거래정보 보호 구역으로 결제를 받을 수 있는지를 뜻합니다. 투명 결제만 지원하면 금액과 주소가 블록체인에 공개됩니다.
- **직접 호스팅**은 중간에 회사가 개입하지 않고 소프트웨어를 직접 실행할 수 있는지를 뜻합니다.
- **상인 수수료**에는 Zcash 네트워크 수수료가 포함되지 않습니다. 네트워크 수수료는 어떤 경우든 누군가 부담합니다.

제공업체가 어떤 정보를 공개하지 않으면 추측하는 대신 항목에 “미공개” 또는 “문서화되지 않음”이라고 표시했습니다. 이는 “없음”과 같은 뜻이 아닙니다.

## [CipherPay](https://www.cipherpay.app)

*몇 분 안에 Zcash을 받으세요. 비커스터디 방식, 구매자 데이터 없음, 중개자 없음.*

CipherPay에 보기 전용 키를 제공하면 결제가 고객의 지갑으로 바로 들어오며, 서비스는 자금을 보관하지 않습니다. 청구서마다 새로운 주소를 사용합니다.

Orchard만 지원합니다. Sapling이나 투명 주소 지원은 없지만, 저장소의 README에는 Sapling가 언급되어 있습니다.

결제 건당 1%의 수수료가 부과되며, 직접 실행하면 비용이 전혀 들지 않습니다. 전체가 오픈 소스이며, SQLite를 사용하는 Rust 바이너리나 Docker 이미지로 실행할 수 있습니다. KYC가 필요 없고 구매자도 계정을 만들 필요가 없습니다.

연동 방식으로는 Shopify, WooCommerce, REST API, 호스팅형 결제 페이지, 결제 링크, 대면 결제용 QR이 제공됩니다.

고려할 점이 2가지 있습니다. 2026년 2월에 출시되었으며 공개된 보안 감사가 없습니다. 또한 호스팅 요금제를 사용하면 운영자가 고객의 viewing key를 보관하므로 결제 내역을 볼 수 있습니다. 직접 호스팅하면 이를 방지할 수 있습니다. 거래정보 보호 결제는 최종 확정되므로 환불하려면 구매자가 주소를 제공해야 합니다.

**마지막 확인:** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server은 오픈 소스이며 직접 호스팅하는 암호화폐 결제 서비스입니다.*

커스터디 측면에서 가장 강력한 선택지입니다. 지갑 백엔드는 보기 전용이며 시드나 비밀 키를 보관하지 않으므로, 서버가 침해되더라도 자금을 사용할 수 없습니다.

거래정보 보호 결제만 지원하며, Sapling, Orchard, 통합 주소를 지원합니다. 투명 주소로 대신 결제하는 기능은 없으므로 이를 전제로 계획하지 마세요.

설치하려면 feat/zec 브랜치의 btcpay-zcash Docker 포크와 Zkool 또는 Zingo 같은 지갑에서 내보낸 viewing key가 필요합니다. 기본 설정에서는 원격 lightwalletd에 연결하며, 원한다면 Zebra와 lightwalletd을 직접 실행할 수도 있습니다.

알아둘 제한 사항이 하나 있습니다. 플러그인은 한 인스턴스의 모든 상점에서 단일 Zcash 지갑을 사용하므로 공유 서버에서는 실행하지 마세요. 상점별 지갑 기능은 개발 중입니다.

소프트웨어 사용 수수료는 없습니다. Zcash 네트워크 수수료와 호스팅 비용은 직접 부담해야 합니다.

**마지막 확인:** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*온라인 상인을 위한 무료 자체 호스팅 Zcash payment 결제 서비스입니다. Docker 컨테이너로 실행하거나 Rust 크레이트로 삽입할 수 있습니다.*

Andrew Arnott가 만든 무료 오픈 소스(MIT) 결제 서비스로, 개발자는 이미 자신의 앱에서 실제 결제를 처리하는 데 이를 사용하고 있습니다.

이 서비스는 수신용 viewing key(UIVK)만 보관합니다. 결제가 들어오는 것은 확인할 수 있지만 자금을 사용할 수는 없으므로, 서버가 침해되더라도 자금을 옮길 수 없습니다. 키는 고객의 서버에 보관되므로 업체도 결제 내역을 볼 수 없습니다.

결제할 때마다 Sapling 및 Orchard 수신 기능이 포함된 새로운 통합 주소가 발급되며, 투명 주소는 포함되지 않습니다. 결제는 고객의 지갑으로 바로 들어갑니다.

수수료도 계정도 사용량 제한도 없습니다. Zcash 네트워크 수수료와 호스팅 비용은 직접 부담해야 합니다.

직접 호스팅해야 합니다. Docker 컨테이너 하나로 실행하거나 이미 운영 중인 앱에 Rust 크레이트를 포함하면 됩니다. 원하는 lightwalletd 서버에서 체인 데이터를 읽으므로 풀 노드가 필요하지 않습니다.

설정하려면 플러그인이 아니라 코드를 작성해야 합니다. 사이트는 결제 시 서비스에 결제 주소와 QR 코드를 요청하고, 서비스는 서명된 웹훅을 통해 결제가 도착했음을 사이트에 알립니다. JavaScript 및 TypeScript 백엔드용 npm 클라이언트와 참고할 수 있는 오픈 소스 [데모 상점](https://github.com/nerdcash/zcash-payment-demo-store)이 있습니다. Shopify 또는 WooCommerce 플러그인은 없으므로 사이트 코드에 접근할 수 있어야 합니다. 그렇지 않다면 코드를 다룰 수 있는 개발자가 필요합니다.

고려할 점이 있습니다. 아직 신생 프로젝트입니다. 저장소는 2026년 6월에 시작되었고, npm 클라이언트는 버전 0.1이며, 태그가 지정된 릴리스가 아직 없고 공개된 보안 감사도 없습니다. API에는 자체 로그인이 없으므로 비공개 네트워크에서만 실행하고 인터넷에 공개하지 마세요. 모든 거래정보 보호 결제와 마찬가지로 환불하려면 구매자가 주소를 제공해야 합니다.

**마지막 확인:** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo는 제3자의 개입 없이 고객과 상인을 직접 연결하는 전자 결제 플랫폼입니다.*

브라우저에서 실행하는 계산대 서비스로, 노트북, 태블릿 또는 휴대폰을 결제 단말기로 사용할 수 있습니다. WooCommerce 플러그인과 REST API도 제공됩니다. Vergara Technologies가 개발했으며, zcashd에서 Zebra로 이전하는 작업을 포함해 Zcash Community Grants의 지원을 받았습니다.

자금은 고객에서 상인의 지갑으로 바로 이동하며, 중간에 개입하는 주체가 없습니다.

거래정보 보호 결제를 지원하며, 통합 주소를 통해 Sapling 및 Orchard을 지원하고 ZIP 321를 따릅니다. 현재 확인할 수 있는 자료에는 투명 주소를 처리한다는 내용이 없으므로, 이 페이지에서는 더 이상 해당 기능을 지원한다고 설명하지 않습니다.

실질적으로 직접 호스팅할 수는 없습니다. ZGo가 고객 대신 Zcash 인프라를 운영하며 배포 안내를 제공하지 않습니다. 소스 코드는 관리자가 운영하는 자체 Git 서버에서 공개되어 있지만, 사람들이 흔히 찾는 GitLab 사본은 2022년의 오래된 미러입니다.

무료 서비스도 아닙니다. ZGo는 선불 세션을 판매하며 WooCommerce을 이용하려면 Pro 세션이 필요하지만, 현재 가격 페이지에 접속할 수 없어 여기에는 금액을 표시하지 않았습니다.

**마지막 확인:** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa은 고객이 커스터디를 하지 않는 지갑에서 Zcash을 비롯한 디지털 자산을 오프라인 매장에서 사용할 수 있게 하는 결제 네트워크입니다.*

Flexa은 결제 게이트웨이가 아니므로 여기 소개된 다른 서비스와 대체 관계가 아닙니다. 고객은 Zodl 같은 Flexa 지원 지갑을 열어 일회용 코드를 보여주고, 매장에서 이를 스캔합니다. ZEC 청구서도 전자상거래 플러그인도 없습니다.

고객은 결제하는 순간까지 자신의 코인을 직접 보유합니다. 판매자인 귀하는 ZEC를 받지 않습니다. Flexa는 귀하가 선택한 통화로 정산하며, 암호화폐 관련 처리는 해당 업체가 담당합니다.

Flexa의 공식 발표에서는 Zcash 연동을 거래정보 보호 ZEC으로 결제하는 방식이라고 설명합니다. Flexa가 어떤 주소 유형으로 수신하는지는 어디에도 공개되어 있지 않습니다.

결제 건당 수수료는 1%이며 환전과 커스터디 비용이 추가로 부과되지 않습니다.

미국에서 이용할 수 있으며, 2026년 7월부터는 37개 SEPA 국가 및 지역에서도 이용할 수 있습니다. 특히 ZEC을 유럽에서 사용할 수 있는지는 공개되지 않았습니다.

**마지막 확인:** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments은 상인이 Zcash payments을 쉽게 받고 기부를 받을 수 있도록 지원하는 암호화폐 결제 게이트웨이입니다.*

거래정보 보호 기능은 지원하지 않습니다. 해당 문서에서는 Zcash에 투명 주소를 설정하라고 안내하며, 이런 방식으로 별도 언급된 코인은 ZEC뿐입니다. 받은 모든 결제 내역은 블록체인에 공개됩니다.

기본 설정은 비커스터디 방식입니다. FAQ에 따르면 자금을 보관하지 않고 개인 키도 보유하지 않습니다. 선택적으로 커스터디 잔액을 사용할 수 있으므로, 확인이 필요하다면 계정 설정을 살펴보세요.

일반 결제 수수료는 0.5%이며, 다중 통화, 고정 환율 또는 “사용자가 수수료 부담” 결제에는 1%가 부과되고 네트워크 수수료는 별도입니다.

법으로 금지된 지역을 제외하고 전 세계에서 이용할 수 있습니다. 암호화폐 결제를 받기 시작할 때 KYC는 필요하지 않으며, 법정화폐를 인출할 때만 필요합니다.

**마지막 확인:** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio은 Zcash 지원을 명시한 암호화폐 결제 게이트웨이입니다. 현재 결제 처리는 중단된 상태입니다. 위의 날짜가 표시된 공지를 참조하세요.*

> **결제 중단 — 2026년 11월 12일 확인.** Plisio의 [홈페이지](https://plisio.net/)에는 복구 작업이 진행되는 동안 입출금이 일시 중단되었다고 나와 있습니다. 자금을 보내기 전에 제공업체에 확인하세요. Zcash 전용 페이지는 현재 404 오류를 반환하지만, 이것만으로 ZEC이 상장 폐지되었다고 단정할 수는 없습니다. 아래의 수수료, 커스터디, 주소 지원 정보는 2026년 7월 29일에 마지막으로 검토했으며 다시 확인하지 않았습니다.

커스터디 방식으로 간주하세요. Plisio는 마케팅 자료에서 비커스터디 방식이라고 홍보하지만, 자체 도움말에는 플랫폼에 보관되는 잔액, 콜드 스토리지, 출금 절차가 설명되어 있습니다. 비커스터디라는 주장은 확인할 수 없었습니다.

Plisio는 어떤 Zcash 주소 유형을 사용하는지 전혀 밝히지 않으므로, 누군가 확인해 주기 전까지는 투명 주소를 사용한다고 가정하세요.

지갑은 무료이며 게이트웨이와 API 수수료는 0.5%, 화이트 라벨은 1.5%입니다. 화이트 라벨은 호스팅 서비스를 재브랜딩한 것이며 직접 호스팅하는 방식이 아닙니다.

결제를 받는 데 KYC가 필요하지 않으며, 제한 국가 목록도 공개되어 있지 않습니다.

**마지막 확인:** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay는 Zcash payments을 지원하는 암호화폐 결제 플랫폼입니다.*

Binance은 거래정보 보호 주소에서 보낸 ZEC을 거부합니다. 이 문제로 인해 TEX 주소가 만들어졌습니다.

완전한 커스터디 방식입니다. 결제는 Binance Pay 지갑 사이에서 오프체인으로 이동하며, 인증된 Binance 계정이 필요합니다.

지갑 간 송금은 무료이며, 상인 출금에는 최대 5 USD까지 0.8%의 수수료가 부과되고, Mini Program 상인은 1%를 부담합니다.

서비스에 의존하기 전에 거주 지역에서 이용할 수 있는지 확인하세요. Binance Pay는 일부 국가와 업종에서 제공되지 않으며, ZEC은 2023년부터 프랑스, 스페인, 이탈리아, 폴란드 이용자에게서 상장 폐지되었습니다. MiCA에 따라 EEA에서도 서비스가 중단된 상태입니다.

**마지막 확인:** 2026-07-29

## 더 이상 ZEC을 받지 않는 서비스

이 두 서비스는 이전에 이 페이지에 소개되었습니다. 2026년 7월 29일에 각 제공업체의 현재 지원 통화 목록을 확인했으며, 두 곳 모두 Zcash이 사라졌습니다.

**CoinPayments**은 v2 코인 목록, 레거시 목록, 실시간 통화 API에 ZEC을 표시하지 않으며 Zcash 문서는 현재 홈페이지로 리디렉션됩니다.

**CoinGate**은 지원 통화 페이지나 공개 API에 ZEC을 표시하지 않습니다. 상장 폐지 공지가 없었으므로 이유와 시기는 알 수 없습니다.

둘 중 한 곳에서 Zcash을 다시 지원하면, 새로 확인한 날짜와 함께 다시 추가하세요.

## 이 페이지의 정확성 유지하기

프라이버시 코인 지원 여부는 계속 바뀌므로 이 페이지의 정확성은 마지막 확인 시점에 달려 있습니다. 검토할 때는 다음 사항을 확인하세요.

1. 제공업체의 자체 통화 목록이나 API를 확인하세요. 위에서 제외한 두 결제 서비스 모두 제3자 목록이 최신 정보가 아니었습니다.
2. 어떤 Zcash 주소 유형을 지원하는지 확인하세요. “Zcash 지원”은 대개 투명 주소만 지원한다는 뜻입니다.
3. 표와 해당 제공업체 항목의 확인 날짜를 업데이트하세요.
