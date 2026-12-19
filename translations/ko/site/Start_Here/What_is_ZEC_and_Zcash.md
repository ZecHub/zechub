<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/What_is_ZEC_and_Zcash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 기초

## ZEC란 무엇인가요?

<iframe width="640" height="360" src="https://www.youtube.com/embed/J1Nr1VL5dGU" frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

ZEC는 Zcash 블록체인(blockchain)의 디지털 통화입니다. Bitcoin처럼 은행이나 다른 중개자 없이 보유하고 전송할 수 있습니다. Bitcoin과 달리 결제(payment)가 반드시 공개될 필요는 없습니다. 네트워크는 누가 누구에게 얼마를 결제했는지 알지 못한 채 거래를 검증할 수 있습니다.

#### 프라이버시가 중요한 이유는 무엇인가요?

Bitcoin 같은 공개 블록체인에서는 모든 결제가 누구에게나 보이며, 주소(address)가 실제 인물과 연결되는 경우가 많습니다. 누군가 주소를 알게 되면 잔액과 거래 내역을 확인할 수 있습니다. 블록체인을 분석하는 기업들은 이러한 분석을 대규모로 수행합니다.

현금은 그렇게 작동하지 않습니다. Zcash를 사용하면 언제, 누구에게 금융 정보를 공개할지 선택할 수 있습니다.

#### 자료

- [Zcash와 프라이버시를 지켜야 하는 이유](https://www.zcashzeal.org/blog/the-case-for-zcash-amp-privacy)
- [거래정보 보호 생태계](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Zcash 프라이버시 권장 사항](https://z.cash/support/security/privacy-security-recommendations/)

## Zcash란 무엇인가요?

Zcash는 영지식 증명(zero-knowledge proofs, zk-SNARKs)을 사용해 [거래 메타데이터](https://nym.com/blog/what-is-metadata)를 보호하는 Zerocash 프로토콜을 구현한 오픈 소스 블록체인입니다. 최초의 노드(node) 소프트웨어는 Bitcoin 코드베이스에서 파생되었으며, 네트워크는 여전히 작업 증명(proof of work)과 2,100만 코인 상한을 사용합니다. 프라이버시가 가장 큰 차이점입니다.

#### 자료

- [기초](https://z.cash/the-basics/)
- [작동 방식](https://z.cash/technology/)

## 거래정보 보호와 투명

Zcash에는 2가지 유형의 주소가 있으며, 그 차이에 따라 결제에서 공개되는 정보의 양이 달라집니다.

| | 투명 | 거래정보 보호 |
|--|--|--|
| 보내는 사람 | 공개 | 숨김 |
| 받는 사람 | 공개 | 숨김 |
| 금액 | 공개 | 숨김 |
| 메모 | 없음 | 최대 512바이트의 암호화된 노트 |
| 작동 방식 | Bitcoin | 현금 |

자금은 투명 풀과 거래정보 보호 구역(Sprout, Sapling, Orchard 및 Ironwood)이라는 별도의 풀에 보관됩니다. 투명 풀과 거래정보 보호 구역 사이에서 자금을 이동하면 이동 사실과 금액이 공개됩니다. 거래정보 보호 구역 안에서만 이루어지는 전송만 완전히 비공개입니다. [거래정보 보호 구역](/using-zcash/shielded-pools) 페이지에서 각 구역을 설명하며, [통합 주소](/zcash-tech/unified-addresses) 페이지에서는 하나의 주소로 여러 구역을 아우르는 방법을 확인할 수 있습니다.

## 원하는 방식으로 공개하기

Zcash에서 프라이버시가 보장된다는 것은 비밀을 지켜야 한다는 뜻이 아닙니다. 회계사, 감사인 또는 거래 상대방에게 거래 내역을 보여줘야 한다면 [viewing key](/zcash-tech/viewing-keys)를 공유할 수 있습니다. viewing key는 계정 하나에 대한 읽기 전용 접근 권한을 제공하며 자금을 사용할 수는 없습니다. 한 번 공유하면 철회할 수 없으므로, 질문에 답하는 데 필요한 범위가 가장 좁은 키를 공유하세요.

## Zcash가 하지 않는 일

- 기본적으로 익명성을 보장하지 않습니다. 투명 주소를 사용하거나 알아볼 수 있는 금액과 시점에 거래정보 보호 구역으로 자금을 옮기거나 그곳에서 꺼내면 흔적이 남을 수 있습니다.
- 거래가 발생했다는 사실까지 숨기지는 않습니다. 거래 내용만 보호합니다.
- 침해된 기기를 보호하지는 않습니다. seed phrase는 오프라인에 안전하게 보관하고 비공개로 유지하세요.

---

## 관련 페이지

- [신규 사용자 안내서](/start-here/new-user-guide) - 신규 ZEC 보유자를 위한 단계별 시작 안내
- [지갑](/using-zcash/wallets) - ZEC를 보관할 거래정보 보호 지갑 선택하기
- [ZEC 구매](/using-zcash/buying-zec) - ZEC를 구할 수 있는 곳과 방법
- [거래정보 보호 구역](/using-zcash/shielded-pools) - Zcash 풀이 거래를 비공개로 유지하는 방법
- [통합 주소](/zcash-tech/unified-addresses) - 여러 풀을 위한 하나의 주소
- [Viewing Key](/zcash-tech/viewing-keys) - 자금 사용 권한을 넘기지 않고 선택적으로 공개하기
- [zk-SNARKs](/zcash-tech/zk-snarks) - Zcash 프라이버시를 뒷받침하는 암호학
