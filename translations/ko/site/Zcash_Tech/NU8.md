<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 수정"/>
</a>

# NU8, 쉽게 알아보기

*Zcash 집의 새 자물쇠*

> **2026년 12월 19일 기준 상태:** NU8은 2026년 12월 17일 03:33 UTC에 블록 **3,685,000**에서 메인넷(Mainnet)에 활성화되었습니다(미국 시간대에서는 12월 16일 저녁). [ZIP 280](https://zips.z.cash/zip-0280)은 2026년 12월 13일에 이 높이를 설정했으며, 여전히 초안 상태입니다. NU8은 블록 4,726,000에서 테스트넷(Testnet)에 활성화되었습니다.

## 요약

- NU8은 최신 Zcash [네트워크 업그레이드](/start-here/network-upgrades)입니다. 양자 컴퓨터에 대비해 Zcash을 준비하는 것이 목표입니다.
- 투명 ZEC에 새로운 유형의 주소가 추가됩니다. 그 주소로 보낸 코인은 **Bonsai**으로만 쓸 수 있습니다. 이는 해시 함수로 만든 서명입니다.
- **Sapling** 풀은 출금만 가능한 상태가 됩니다. Sapling 코인을 계속 사용하고 옮길 수 있지만, 새 코인은 더 이상 들어올 수 없습니다.
- 거래에 새로운 형식인 **v7**이 추가됩니다. 이전 형식도 계속 사용할 수 있습니다.
- 블록 시간은 25초로 유지됩니다. NU8은 2026년 12월 17일 블록 3,685,000에서 메인넷에 활성화되었습니다.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## 누구를 위한 페이지인가요

- 뉴스에서 “NU8” 또는 “양자 안전 Zcash”라는 표현을 보고 간단한 설명을 찾는 분
- 투명 주소, Sapling 주소 또는 하드웨어 지갑에 ZEC을 보유한 분
- 링크할 페이지 하나가 필요한 글 작성자와 운영자

<br/>

## Zcash 집

Zcash을 문이 3개인 집이라고 생각해 보세요.

- **유리 상점 전면**은 투명 영역입니다. 투명 `t` 주소는 비트코인처럼 작동하며, 누구나 내부를 들여다볼 수 있습니다. 언론 추산에 따르면 이곳에는 공개 키가 이미 노출된 ZEC이 약 745만 개 있습니다([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **옆문**은 [Sapling](/zcash-tech/sapling)이며, 더 오래된 거래정보 보호 구역입니다.
- **금고**는 [Ironwood](/zcash-tech/ironwood)이며, 더 새로운 거래정보 보호 구역입니다. 이곳의 노트는 미래의 양자 내성 프로토콜로 이동할 수 있습니다.

대형 양자 컴퓨터가 언젠가 기존 자물쇠를 풀 수도 있습니다. 기존 자물쇠는 타원 곡선 수학에 의존하기 때문입니다. 현재 그런 기계는 존재하지 않습니다. Zcash 개발자들은 누군가 문고리를 잡아당기기 전에 미리 자물쇠를 바꾸는 편이 낫다고 판단합니다.

<br/>

## NU8이 바꾸는 점

### 상점 전면을 위한 새 자물쇠

현재 투명 코인은 ECDSA 서명으로 사용합니다. 양자 컴퓨터는 이 서명을 위조할 수 있습니다. NU8은 새 유형의 주소를 추가하며, 그 주소의 코인은 **Bonsai**([ZIP 274](https://zips.z.cash/zip-0274))으로 사용합니다. Bonsai은 해시 함수만으로 만들어지며, 좋은 해시를 빠르게 공격할 수 있는 양자 공격은 아직 알려져 있지 않습니다. 하드웨어 지갑은 몇 초 만에 이 방식으로 서명합니다. 이를 Zcash에 적용하는 규칙은 [ZIP 273](https://zips.z.cash/zip-0273)에 있습니다.

기존 투명 코인은 계속 작동하며 지금과 같은 방식으로 사용할 수 있습니다. 새 유형의 주소로 보낸 코인에만 새 보호 기능이 적용되므로, 지갑에서 지원이 시작되면 코인을 한 번 옮겨야 합니다.

Bonsai 설계는 아직 검토 중이며 독립적인 보안 감사도 받지 않았습니다.

### Sapling은 출금만 가능해집니다

NU8 이후에는 Sapling 풀에 새 코인을 넣을 수 없습니다([ZIP 219](https://zips.z.cash/zip-0219)). Sapling 코인은 계속 사용하고, Sapling 주소 사이에서 보내거나, Ironwood 또는 다른 곳으로 옮길 수 있습니다. 채굴자는 더 이상 Sapling에서 블록 보상을 받을 수 없습니다.

Sapling 노트는 양자 컴퓨터로 암호가 깨진 뒤에는 복구할 수 없기 때문입니다. 입구를 닫으면 풀이 커지는 것을 막고 개발자가 Ironwood에 집중할 수 있습니다. Zcash은 이전에도 이렇게 한 적이 있습니다. Sprout은 Canopy에 새 코인의 유입을 막았고, Orchard은 NU6에 막았습니다.3.

보유하신 Sapling 코인은 동결되지 않습니다.

### 새 거래 형식 v7

거래는 칸막이가 있는 배송 상자와 같습니다. v7 형식([ZIP 248](https://zips.z.cash/zip-0248))은 합의된 칸막이 목록을 제공하며, 개발자는 나중에 상자 자체를 다시 설계하지 않고도 칸막이를 추가할 수 있습니다. v5와 v6 형식도 계속 유효하며, 노드는 세 가지 형식을 모두 허용합니다.

### 그 밖의 변경 사항

- ZIP 280에는 네트워크 지속 가능성 메커니즘 제거 규칙([ZIP 233](https://zips.z.cash/zip-0233)), 명시적 수수료([ZIP 2002](https://zips.z.cash/zip-2002)), 그리고 향후 개발 및 법률 방어 기금을 위한 새 잠금 상자를 만들고 Zcash Community Grants 자금에서 ZEC 50,000개를 네트워크 지속 가능성 메커니즘으로 옮기는 자금 조달 변경([ZIP 1018](https://zips.z.cash/zip-1018))도 나와 있습니다.
- 개발자는 합의 브랜치 ID인 `0x42E13092`로 이 업그레이드를 식별합니다.

<br/>

## NU8이 하지 않는 일

- 거래정보 보호 구역을 완전히 양자 내성으로 만들지는 않습니다. 해당 풀은 이후 단계에서 도입되며, NU8은 이를 위한 기반을 마련합니다.
- 블록 시간은 25초로 유지됩니다. 이 속도는 2026년 11월 6일 [NU7](/zcash-tech/nu7)에서 정해졌습니다. 20초 블록 아이디어는 폐기되었습니다.

<br/>

## 해야 할 일

### ZEC을 보유한 경우

지금은 아무것도 하지 않으셔도 됩니다. 사용 중인 지갑에서 NU8 지원이 포함된 업데이트를 출시하면:

1. 지갑을 업데이트합니다.
2. 투명 코인을 새 양자 내성 주소로 옮깁니다.
3. 지갑에서 제공하는 마이그레이션 도구를 사용해 Sapling 코인을 Ironwood으로 옮깁니다.

기존 코인도 계속 사용할 수 있으므로 서두를 필요는 없습니다.

### 지갑을 개발하는 경우

NU8은 메인넷(Mainnet)에서 활성화되어 있으므로 브랜치 ID와 활성화 높이는 확정되었습니다. 새 주소로 받기, 잔액 확인, 서명, Ledger 및 Keystone 펌웨어, 마이그레이션 도구, 일회용 키 재사용 방지 기능을 지원합니다.

### 노드를 운영하는 경우

NU8는 블록 3,685,000부터 활성화되었습니다. NU8 메인넷(Mainnet) 지원이 없는 노드 릴리스는 해당 높이 이전에 중단되었으며 네트워크에서 차단되므로, 아직 업그레이드하지 않으셨다면 업그레이드하세요.

- **Zebra**: [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)(또는 8.0.0)을 권장합니다. 두 버전 모두 NU8을 따릅니다. 블록 3,777,123(약 2027년 1월 12일)까지 지원됩니다.
- **Zakura**: [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2)(또는 1.10.1 / 1.10.0)을 권장합니다. 모두 메인넷(Mainnet) NU8을 지원합니다. 지원 기간은 블록 3,728,739(2026년 12월 말경)에 종료됩니다.
- **lightwalletd**: [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)으로 업그레이드하십시오. v0.6.3 및 이전 버전은 V7 거래(transaction)를 파싱할 수 없으며 블록 3,685,000에서 동기화를 중단합니다.

### 거래소 또는 채굴 풀을 운영하는 경우

블록 보상은 더 이상 Sapling로 지급될 수 없으며, 새 코인을 Sapling로 거래정보 보호 처리하는 기능도 작동하지 않습니다. Ironwood 또는 투명 지급 주소를 마련하고 새 주소 유형에 대비하십시오.

<br/>

## 코인 보유자 설문

독립적인 코인 보유자 설문은 2026년 12월 5일부터 12월 8일 오전 8시(미국 동부 표준시)까지 진행되었습니다(Zakura에서 [설문 발표](https://x.com/ZakuraZcash/status/2129364079995478024)를 게시했습니다). 설문은 세 가지를 물었습니다. 투명 거래에 해시 기반 서명을 도입하는 방안, 취약점이 입증될 경우 Ironwood을 일시 중단하는 방안, Sapling으로의 입금을 중단하는 방안입니다. ZEC 약 163만 개가 참여했고, 각 항목에서 “찬성” 응답이 99.5%를 넘었습니다([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

이 설문은 구속력이 없습니다. ZODL은 세 조치의 목표를 모두 지지했지만 설문 자체를 지지한 것은 아니며, Sapling 입금은 이미 초안의 NU8 범위에 포함되어 있다고 밝혔습니다([ZODL의 Zcash 커뮤니티 포럼 입장](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). 개발자는 ZIP을 통해 업그레이드를 조율합니다. Ironwood 중단은 비상 상황을 가정한 설문 질문에만 포함되었으며, NU8에는 그런 전환 기능이 없습니다. [거래정보 보호 코인 보유자 투표](/zcash-tech/shielded-coinholder-voting)를 참조하세요.

<br/>

## 흔한 오해

- **“NU8이 Zcash 전체를 양자 컴퓨터로부터 안전하게 만든다.”** 투명한 쪽에 적용되며 Sapling을 닫기 시작합니다. 거래정보 보호 구역을 완전히 양자 내성으로 만드는 것은 이후 단계입니다.
- **“기존 t 주소가 저절로 안전해진다.”** 새 양자 내성 주소로 옮긴 코인에만 보호 기능이 적용됩니다.
- **“Sapling 코인이 동결된다.”** NU8 이후에도 사용과 마이그레이션은 계속 가능합니다.
- **“설문이 NU8을 결정했다.”** 설문은 구속력이 없었습니다. ZIP과 개발자가 업그레이드를 정합니다.
- **“Bonsai은 ZIP 248이다.”** Bonsai은 ZIP 274입니다. ZIP 248은 거래 형식입니다.
- **“블록이 다시 빨라진다.”** 블록 시간은 25초로 유지됩니다.

<br/>

## 용어집

| 용어 | 쉬운 말로 풀이 |
|---|---|
| NU8 | ZIP 280에 정의된 최신 Zcash 네트워크 업그레이드(network upgrade)로, 메인넷에서 블록 3,685,000에 활성화되었습니다 |
| Post-quantum | 대규모 양자 컴퓨터의 공격을 견디도록 설계되었습니다 |
| Bonsai | 투명 코인을 위한 해시 함수 기반 서명 방식(signature scheme)입니다(ZIP 274) |
| Transparent address | `t`로 시작하며 Bitcoin 주소처럼 작동하는 공개 주소입니다 |
| Sapling | 기존 거래정보 보호 구역으로, 출금 전용이 됩니다 |
| Ironwood | 비공개 ZEC를 위한 새로운 거래정보 보호 구역입니다 |
| v7 transaction | ZIP 248의 새로운 거래 형식입니다 |
| Consensus branch ID | 네트워크 규칙 집합을 식별하는 번호입니다 |

<br/>

## 자료

- [ZIP 280: NU8 네트워크 업그레이드 배포](https://zips.z.cash/zip-0280)
- [ZIP 273: 양자 내성 투명 프로토콜](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, 양자 내성 투명 서명 방식](https://zips.z.cash/zip-0274)
- [ZIP 219: Sapling 체인 가치 풀에 새 가치 추가 비활성화](https://zips.z.cash/zip-0219)
- [ZIP 248: 확장 가능한 거래 형식](https://zips.z.cash/zip-0248)
- [Zcash 커뮤니티 포럼: 독립 코인 보유자 설문에 대한 ZODL의 입장](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: X에 게시된 코인 보유자 설문 발표(2026년 12월 5일)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash 보유자, 거의 만장일치로 양자 내성 업그레이드 지지(2026년 12월 8일)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap 아카데미: Zcash 보유자, 양자 보안 조치 3가지 지지](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash 개발자, Bonsai 공개(2026년 12월)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## 관련 페이지

- [NU7](/zcash-tech/nu7)
- [Bonsai, 쉽게 알아보기](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash은 양자 내성인가요?](/zcash-tech/is-zcash-post-quantum)
- [양자 내성 보안](/zcash-tech/post-quantum-security)
- [거래정보 보호 코인 보유자 투표](/zcash-tech/shielded-coinholder-voting)
- [Zcash 네트워크 업그레이드](/start-here/network-upgrades)

_ZecHub을 위해 [Olly Okeev](https://x.com/OllyOkeev)가 작성했습니다._
