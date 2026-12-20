<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>
# Zcash 거래정보 보호 자산

## 핵심 요약

Zcash 거래정보 보호 자산(Shielded Assets, ZSA)은 제안된 프로토콜 확장으로, ZEC 이외의 자산(스테이블코인, 거버넌스 토큰 또는 사용자 지정 자산)을 Zcash의 거래정보 보호 구역에 보관하고, 송신자와 수신자, 금액을 비공개로 유지할 수 있도록 합니다.

- **무엇인가요:** 기본적으로 거래정보가 보호되는 ERC-20 방식의 사용자 지정 자산입니다.
- **누가 개발하나요:** [QEDIT](https://qed-it.com/)이 Zcash Foundation의 개발 지원금으로 Electric Coin Company과 협력하여 개발하고 있습니다.
- **어떻게 명세되어 있나요:** [ZIP 226](https://zips.z.cash/zip-0226)(전송 및 소각)과 [ZIP 227](https://zips.z.cash/zip-0227)(발행)에 정의되어 있습니다.
- **상태:** 메인넷(mainnet)에서 아직 이용할 수 없습니다. NU7은 2026년 11월 6일 ZSA 없이 활성화되었습니다. [ZIP 259](https://zips.z.cash/zip-0259)에는 NU7이 배포하는 모든 항목이 나열되어 있지만, ZIP 226이나 ZIP 227은 포함되어 있지 않습니다. ZSA 활성화 날짜는 정해지지 않았습니다.
- **수수료:** 이동하는 자산의 종류와 관계없이 항상 ZEC로 지불합니다.

---

## 핵심 설명

Zcash 거래정보 보호 자산(ZSA)은 Zcash 프로토콜을 개선하기 위해 제안된 것으로, Zcash 체인에서 사용자 지정 자산을 생성하고 전송하며 소각할 수 있도록 합니다.

Ethereum 블록체인의 [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) 토큰 표준을 알고 계시다면, ZSA와 Zcash의 관계는 ERC-20 토큰과 Ethereum의 관계와 같습니다.

Zcash 거래정보 보호 자산을 사용하면 Zcash 블록체인에서 사용자 지정 토큰을 생성할 수 있습니다. 이에 따라 [ZEC](/guides/using-zec-privately) 이외의 토큰도 Zcash 블록체인의 거래정보 보호 거래가 제공하는 익명성과 프라이버시를 누릴 수 있습니다.

ZSA의 주요 잠재적 활용 사례는 Zcash 프로토콜에서 스테이블코인을 발행하는 것입니다. 스테이블코인은 미국 달러나 유로와 같은 법정화폐에 가치를 연동한 암호화폐입니다. 현재 널리 유통되는 스테이블코인 중에는 [USDC](https://www.circle.com/en/usdc)와 [Dai](https://docs.makerdao.com/) 같은 ERC-20 토큰이 있습니다.

ZSA의 또 다른 잠재적 활용 사례는 거버넌스 토큰의 발행입니다. 예를 들어, 이 위키를 운영하는 ZecHub은 탈중앙화 자율 조직(DAO)이며, 제안과 거버넌스 결정에 대한 투표를 위해 구성원에게 ZSA를 발행할 수 있습니다.

ZSA는 [QEDIT](https://qed-it.com/)이 [Zcash Foundation](/zcash-organizations/zcash-foundation)의 주요 개발 지원금을 받아 [Electric Coin Company](/zcash-organizations/electric-coin-company)과 협력하여 개발하고 있습니다. 프로젝트는 아직 개발 중입니다. 업데이트는 Zcash 포럼의 [이전 월간 스레드](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153)와 새로운 [OrchardZSA 마무리](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) 스레드에 게시됩니다. QEDIT이 제출한 [ZSA 개발 지원금 신청서](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/)는 Zcash Foundation 개발 지원금 웹사이트에서 확인할 수 있습니다.

---

## 시각 자료 / 비유

### 봉인된 봉투

Zcash의 거래정보 보호 거래를 평범한 봉인된 봉투가 공공 우편함에 들어가는 모습으로 떠올려 보세요. 누구나 봉투가 우편함에 들어간 것은 볼 수 있습니다. 하지만 누가 보냈는지, 누가 받는지, 안에 무엇이 들었는지는 아무도 알 수 없습니다. 모든 봉투는 서로 똑같아 보입니다.

현재 Zcash 네트워크의 봉투에는 한 가지만 담을 수 있습니다. ZEC입니다.

ZSA는 봉투를 바꾸지 않습니다. **봉투 안에 무엇을 넣을 수 있는지** 바꿉니다. ZSA가 도입되면 같은 봉인된 봉투에 스테이블코인, DAO 거버넌스 토큰 또는 회사의 로열티 포인트를 넣을 수 있으며, 바깥에서 보면 여전히 네트워크의 다른 모든 봉투와 똑같아 보입니다.

한 가지 기억해 둘 점은 **봉투 안에 무엇이 들었든 우편 요금은 항상 ZEC로 지불한다는 것**입니다.

### 외부 관찰자가 볼 수 있는 정보

| 관찰자가 볼 수 있는 정보... | Ethereum의 ERC-20 | Zcash의 ZSA |
| --- | --- | --- |
| 보낸 사람 | 공개 | 거래정보 보호 |
| 받은 사람 | 공개 | 거래정보 보호 |
| 이동한 금액 | 공개 | 거래정보 보호 |
| 개별 잔액 | 공개 | 거래정보 보호 |
| 자산의 총공급량 | 공개 | **공개 — 의도적으로 공개** |
| 수수료를 지불하는 통화 | ETH | ZEC |

### 공급량 공개가 문제가 아닌 이유

표의 마지막 두 행에서 ZSA의 흥미로운 점을 확인할 수 있습니다.

ZIP 227은 모든 자산의 유통 공급량을 온체인에서 추적할 수 있도록 **발행 정보를 의도적으로 투명하게 유지합니다**. 개별 보유량과 개별 결제는 비공개로 유지되지만, 존재하는 토큰의 총수는 공개됩니다.

스테이블코인 발행자에게 이러한 조합은 타협이 아니라 핵심입니다. 공개적으로 검증할 수 있는 공급량을 기준으로 준비금을 감사할 수 있고, 토큰을 실제로 사용하는 사람들은 잔액과 결제 정보를 비공개로 유지할 수 있습니다.

### 자산마다 고유한 정체성

각 자산에는 고유한 **자산 식별자(Asset Identifier)**가 부여됩니다. 이 식별자는 발행자의 발행 키와 자산에 대한 텍스트 설명을 바탕으로 만들어집니다. 서로 다른 발행자가 같은 식별자를 만들 수 없으며, 자산을 발행하거나 변경하려면 발행자의 암호학적 승인이 필요합니다. 봉투에 비유하면, 누구나 봉투를 보낼 수 있지만 특정 자산을 소유한 조폐 기관만 그 자산을 더 발행할 수 있습니다.

---

## 자세히 알아보기

### Zebra의 ZSA 데모

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="Zebra의 ZSA 데모" className="w-full aspect-video"></iframe>
</div>

**직접 데모를 실행해 보세요!**

zcash-tx-tool 저장소를 복제하세요: [https://github.com/QED-it/zcash_tx_tool](https://github.com/QED-it/zcash_tx_tool)

### Zcash 개선 제안(ZIP)

- [ZIP 226](https://zips.z.cash/zip-0226): Zcash 거래정보 보호 자산의 전송 및 소각
- [ZIP 227](https://zips.z.cash/zip-0227): Zcash 거래정보 보호 자산의 발행
- [ZIP 230](https://zips.z.cash/zip-0230): 버전 6 거래 형식

> **ZIP 230에 관한 참고 사항:** ZIP 230은 이후 철회되어 배포되지 않습니다. 거래 버전 6은 이제 [ZIP 229](https://zips.z.cash/zip-0229)에 정의되어 있습니다. 자세한 내용은 [ZIP 230](https://zips.z.cash/zip-0230) 페이지 상단의 공지를 참조하세요.

ZIP 226은 사용자 지정 자산의 전송과 소각을 지원하는 OrchardZSA 프로토콜을 정의합니다. 이는 Orchard 프로토콜의 확장입니다. ZIP 227은 해당 자산을 처음 생성하는 방법을 정의하며, 반드시 ZIP 226과 함께 구현해야 합니다.

### 프로젝트 진행 상황

[OrchardZSA 마무리](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) 개발 지원금 스레드의 내용입니다.

| 날짜 | 업데이트 |
|---|---|
| 2025년 12월 22일 | Zcash Community Grants은 제안을 승인하고 매월 업데이트를 요청했습니다 |
| 2026년 2월 2일 | 팀은 발행, 전송, 소각, 마무리 기능을 갖춘 단일 노드 테스트넷이 기능적으로 완성되었다고 설명했습니다 |
| 2026년 3월~4월 | Orchard 변경 사항에 대한 코드 검토가 계속되었으며, ECC 검토자의 의견에 답변했습니다 |

해당 스레드의 최신 업데이트 날짜는 2026년 4월 1일입니다. 여기에는 활성화 날짜가 제시되어 있지 않으며, OrchardZSA이 Ironwood과 어떻게 관련되는지도 설명하지 않습니다. Orchard은 2026년 7월 28일부터 지출만 가능한 상태이므로, 계획에 의존하기 전에 스레드에서 최신 업데이트를 확인하세요.

### ZSA 개발 지원금 제안

거래정보 보호 자산(ZSA/UDA)에 관한 ZSA 제안은 [QEDIT](https://qed-it.com/) 팀이 Zcash 블록체인에서 범용 거래정보 보호 자산을 구축하기 위해 발표했습니다. 이러한 자산은 보통 사용자 정의 자산(User Defined Assets, UDA) 또는 Zcash 거래정보 보호 자산(ZSA)이라고 부릅니다.

이 제안을 통해 [QEDIT](https://qed-it.com/) 팀은 Zcash 생태계에 디파이를 도입하고, 동시에 기존 디파이 생태계에서 최고의 프라이버시 기술을 사용할 수 있도록 할 계획입니다. 설문조사에서 팀이 질문했고 커뮤니티는 [범용 거래정보 보호 자산(ZSA/UDA)이 현재 가장 많이 요청되는 기능이라고 답했습니다](https://twitter.com/BenarrochDaniel/status/1428327864034791429).

이 제안들은 기술적으로 [Zcash 개선 제안(ZIP)](https://zips.z.cash/zip-0000) 명세를 따르며, ZIP 226 및 ZIP 227에 정의되어 있습니다.

1. [ZIP 226](https://zips.z.cash/zip-0226): Zcash 거래정보 보호 자산의 전송 및 소각
2. [ZIP 227](https://zips.z.cash/zip-0227): Zcash 거래정보 보호 자산의 발행

---

## 실제 적용 시 고려 사항

**ZEC을 보유하거나 사용한다면**

- ZSA는 Orchard(“OrchardZSA”)의 확장으로 정의되므로, ZEC이 이미 사용하는 거래정보 보호 구조를 함께 사용하게 됩니다. 지갑에서 ZSA를 보유하거나 전송하려면 ZSA 지원 기능이 명시적으로 추가되어야 합니다.
- ZEC를 항상 보유해야 합니다. ZSA 발행 및 전송 수수료는 자산 자체가 아니라 ZEC로 지불합니다.
- 기존 ZEC 거래에는 아무런 변화가 없습니다.

**잠재적 발행자(스테이블코인, DAO, 기업)라면**

- 자산을 발행하려면 발행 키에 연결된 암호학적 승인이 필요하므로, 본인만 자신의 자산을 발행하거나 속성을 변경할 수 있습니다.
- 자산의 유통 공급량은 공개적으로 감사할 수 있지만, 사용자의 잔액과 전송 내역은 공개되지 않습니다. 규제를 받는 발행자에게는 보통 바로 이런 조합이 필요합니다.
- 단일 발행 거래로 여러 자산을 한꺼번에 생성할 수 있습니다.

**생태계 차원에서는**

- 모든 ZSA 수수료가 ZEC로 책정되므로, Zcash에서 앞으로 발행될 모든 자산의 활동은 ZEC 자체에 대한 수요를 만들어 냅니다.

---

## 흔히 하는 오해

| 흔한 오해 | 실제 내용 |
| --- | --- |
| “ZSAs는 현재 Zcash에서 사용할 수 있다.” | 그렇지 않습니다. NU7은 2026년 11월 6일 ZSA 없이 활성화되었습니다. [ZIP 259](https://zips.z.cash/zip-0259)은 NU7을 정의하지만 ZIP 226이나 ZIP 227은 포함하지 않습니다. 관련 작업은 아직 검토 및 테스트 중입니다. |
| “ZSA는 Zcash에 스마트 컨트랙트를 도입한다.” | ZSA는 자산의 발행, 전송, 소각을 명시합니다. 범용 프로그래밍 가능 컨트랙트 계층은 아닙니다. |
| “ZSA 수수료를 ZSA 토큰 자체로 지불할 수 있다.” | 수수료는 ZEC로 지불합니다. |
| “거래정보가 보호된다면 토큰 공급량도 비밀이어야 한다.” | ZIP 227은 각 자산의 공급량을 공개적으로 추적할 수 있도록 발행 정보를 의도적으로 투명하게 공개합니다. 잔액과 전송 내역은 비공개로 유지되지만 공급량은 공개됩니다. |
| “ZIP 230은 현재 버전 6 거래 형식이다.” | ZIP 230은 철회되었습니다. 버전 6은 이제 ZIP 229에 정의되어 있습니다. |

---

## 관련 페이지

- [Halo](/zcash-tech/halo) — ZSA가 확장하는 프로토콜인 Orchard의 증명 시스템
- [Ironwood](/zcash-tech/ironwood) — 2026년에 신규 자금용으로 Orchard을 대체한 거래정보 보호 구역
- [zk-SNARKs](/zcash-tech/zk-snarks) — 거래정보 보호 전송을 공개하지 않고 검증할 수 있게 해 주는 영지식 증명
- [거래정보 보호 구역](/using-zcash/shielded-pools) — ZSA가 ZEC과 함께 보관될 곳
- [거래](/using-zcash/transactions) — Zcash 거래가 구성되는 방식
- [Zebra 풀 노드](/zcash-tech/zebra-full-node) — 위 ZSA 데모에서 사용된 노드 구현
