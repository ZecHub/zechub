<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, 쉽게 설명하기

*Zcash 집에 새 자물쇠 달기*

> **2026년 12월 19일 기준 상태:** NU8은 2026년 12월 17일 03:33 UTC(미국 시간대 기준 12월 16일 저녁), 블록 **3,685,000**에서 Mainnet에 활성화되었습니다. [ZIP 280](https://zips.z.cash/zip-0280)은 2026년 12월 13일에 이 높이를 설정했으며, 아직 Draft 상태입니다. NU8은 블록 4,726,000에서 Testnet에 활성화되었습니다.

## 핵심 요약

- NU8은 최신 Zcash [네트워크 업그레이드](/start-here/network-upgrades)입니다. Zcash을 양자 컴퓨터에 대비시키는 것이 목적입니다.
- 투명 ZEC에 새로운 종류의 주소가 추가됩니다. 해당 주소로 전송한 코인은 해시 함수로 만든 서명인 **Bonsai**으로만 사용할 수 있습니다.
- **Sapling** 풀은 출금만 가능한 상태가 됩니다. Sapling 코인은 계속 사용하고 옮길 수 있지만, 새로운 코인은 더 이상 들어갈 수 없습니다.
- 거래에 새로운 형식인 **v7**이 적용됩니다. 기존 형식도 계속 작동합니다.
- 블록 간격은 25초로 유지됩니다. NU8은 2026년 12월 17일 블록 3,685,000에서 Mainnet에 활성화되었습니다.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## 대상 독자

- 뉴스에서 “NU8” 또는 “양자 안전 Zcash”을 보고 간단한 설명을 원하는 초보자
- 투명 주소, Sapling 주소 또는 하드웨어 지갑에 ZEC을 보유한 사람
- 링크할 수 있는 단일 페이지가 필요한 작가와 운영자

<br/>

## Zcash 집

Zcash을 문이 3개인 집이라고 생각해 보세요.

- **유리 상점 전면**은 투명 영역입니다. 투명 `t` 주소는 Bitcoin처럼 작동하며, 누구나 내부를 들여다볼 수 있습니다. 언론 추산에 따르면 그곳에는 공개 키가 이미 노출된 ZEC이 약 745만 개 있습니다([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **옆문**은 [Sapling](/zcash-tech/sapling)이며, 더 오래된 거래정보 보호 구역입니다.
- **금고**는 [Ironwood](/zcash-tech/ironwood)이며, 더 새로운 거래정보 보호 구역입니다. 이곳의 노트는 미래의 양자 내성 프로토콜로 옮길 수 있습니다.

대규모 양자 컴퓨터는 언젠가 기존 자물쇠를 풀 수 있습니다. 기존 자물쇠는 타원 곡선 수학에 의존하기 때문입니다. 현재 그런 컴퓨터는 존재하지 않습니다. Zcash 개발자들은 아무도 문손잡이를 잡아당기고 있지 않을 때 미리 자물쇠를 바꾸는 편을 선호합니다.

<br/>

## NU8의 변경 사항

### 상점 전면에 새 자물쇠 추가

현재 투명 코인은 ECDSA 서명으로 사용합니다. 양자 컴퓨터는 이 서명을 위조할 수 있습니다. NU8은 코인을 **Bonsai**으로 사용할 수 있는 새로운 종류의 주소를 추가합니다([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai은 해시 함수만으로 만들어지며, 양질의 해시에 대한 빠른 양자 공격은 알려져 있지 않습니다. 하드웨어 지갑으로 몇 초 만에 서명할 수 있습니다. 이를 Zcash에 넣는 규칙은 [ZIP 273](https://zips.z.cash/zip-0273)에 있습니다.

기존 투명 코인은 계속 작동하며 지금처럼 사용할 수 있습니다. 새로운 보호를 받는 것은 새 주소 종류로 보낸 코인뿐이므로, 지갑이 이를 지원하면 코인을 옮겨야 합니다.

Bonsai 설계는 아직 검토 중이며 독립적인 보안 감사를 받지 않았습니다.

### Sapling은 출금 전용으로 전환

NU8 이후에는 새로운 가치가 Sapling 풀에 들어갈 수 없습니다([ZIP 219](https://zips.z.cash/zip-0219)). Sapling 코인은 계속 사용할 수 있고, Sapling 주소 사이에서 전송하거나 Ironwood 또는 다른 곳으로 옮길 수 있습니다. 채굴자는 더 이상 Sapling에서 블록 보상을 받을 수 없습니다.

Sapling 노트는 양자 컴퓨터로 인한 보안 붕괴 이후 복구할 수 없기 때문입니다. 입금을 막으면 풀이 커지는 것을 멈추고 개발자가 Ironwood에 집중할 수 있습니다. Zcash은 과거에도 이렇게 한 적이 있습니다. Sprout은 Canopy에 새로운 코인을 받지 않도록 닫혔고, Orchard은 NU6.3에 닫혔습니다.

Sapling 코인은 NU8에 의해 동결되지 않습니다. 별도의 제안에 따라 2027년 1월 12일부터 모든 Sapling 지출이 중단될 수 있습니다. 아직 결정된 사항은 아닙니다. 그때까지 해야 할 일은 [ZEC에서 Sapling](/using-zcash/moving-out-of-sapling)로 이동하기를 참고하세요.

### 새로운 거래 형식, v7

거래는 칸막이가 있는 배송 상자와 같습니다. v7 형식([ZIP 248](https://zips.z.cash/zip-0248))에는 합의된 칸막이 목록이 포함되며, 개발자는 나중에 상자를 다시 설계하지 않고도 새 칸막이를 추가할 수 있습니다. v5와 v6 형식은 계속 유효하며, 노드는 세 형식 모두를 받아들입니다.

### 그 밖의 변경 사항

- ZIP 280에는 네트워크 지속 가능성 메커니즘 제거 규칙([ZIP 233](https://zips.z.cash/zip-0233)), 명시적 수수료([ZIP 2002](https://zips.z.cash/zip-2002)), 그리고 향후 개발 및 법률 방어 기금을 위한 새 보관함을 만들고 Zcash Community Grants 기금에서 ZEC 50,000개를 네트워크 지속 가능성 메커니즘으로 옮기는 자금 변경 사항([ZIP 1018](https://zips.z.cash/zip-1018))도 나열되어 있습니다.
- 개발자는 합의 브랜치 ID인 `0x42E13092`로 업그레이드를 식별합니다.

<br/>

## NU8이 하지 않는 일

- 거래정보 보호 풀이 완전히 양자 내성을 갖도록 만들지는 않습니다. 해당 풀은 이후 단계에서 도입되며, NU8은 이를 위한 기반을 마련합니다.
- 2026년 11월 6일 [NU7](/zcash-tech/nu7)이 설정한 대로 블록 간격은 25초로 유지됩니다. 20초 블록 제안은 철회되었습니다.

<br/>

## 해야 할 일

### ZEC을 보유하고 있다면

현재는 아무것도 하지 않아도 됩니다. 지갑이 NU8 지원 업데이트를 출시하면 다음을 수행하세요.

1. 지갑을 업데이트합니다.
2. 투명 코인을 새로운 양자 내성 주소로 옮깁니다.
3. 지갑에서 제공하는 마이그레이션 도구로 Sapling 코인을 Ironwood으로 옮깁니다.

기존 투명 코인도 계속 사용할 수 있으므로 서두를 필요는 없습니다. Sapling는 다릅니다. 2027년 1월 12일에 일시 중지가 제안되어 있으므로, 그 전에 [Sapling 코인을 ](/using-zcash/moving-out-of-sapling)옮기세요.

### 지갑을 개발한다면

NU8이 Mainnet에서 활성화되었으므로 브랜치 ID와 활성화 높이는 확정되었습니다. 새 주소로 받기, 잔액 표시, 서명, Ledger 및 Keystone 펌웨어, 마이그레이션 도구, 일회용 키 재사용 방지 기능을 지원하세요.

### 노드를 운영한다면

NU8은 블록 3,685,000부터 활성화되었습니다. 해당 높이 이전에 NU8 Mainnet을 지원하지 않는 노드 릴리스는 네트워크에서 차단되었으므로, 아직 업그레이드하지 않았다면 업그레이드하세요.

- **Zebra**: [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)(또는 8.0.0)을 권장합니다. 둘 다 NU8을 따릅니다. 블록 3,777,123(2027년 1월 12일경)까지 지원됩니다.
- **Zakura**: [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2)(또는 1.10.1 / 1.10.0)로 업그레이드하는 것을 권장합니다. 모두 Mainnet NU8을 지원합니다. 지원 기간은 블록 3,728,739(2026년 12월 말경)에 끝납니다.
- **lightwalletd**: [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)으로 업그레이드하세요. v0.6.3 이하 버전은 V7 거래를 파싱할 수 없어 블록 3,685,000에서 동기화를 중단합니다.

### 거래소나 채굴 풀을 운영한다면

더 이상 Sapling에 블록 보상을 지급할 수 없으며, 새로운 코인을 Sapling으로 거래정보 보호 처리하는 기능도 작동하지 않습니다. Ironwood 또는 투명 지급 주소와 새로운 주소 유형에 대비하세요.

<br/>

## 코인 보유자 투표

독립적인 코인 보유자 투표는 2026년 12월 5일부터 12월 8일 오전 8시(EST)까지 진행되었습니다([발표](https://x.com/ZakuraZcash/status/2129364079995478024)는 Zakura에서 나왔습니다). 투표에서는 투명 거래에 해시 기반 서명을 사용할지, 취약점이 입증될 경우 일시적으로 Ironwood을 중단할지, Sapling 입금을 중단할지 등 3가지 질문을 했습니다. 약 163만 ZEC이 참여했으며, 각 항목에서 99.5% 이상이 “찬성”했습니다([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

이 투표는 구속력이 없습니다. ZODL은 세 조치의 목표를 모두 지지했지만 투표 자체를 지지하지는 않았으며, Sapling 입금은 이미 초안 NU8 범위에 포함되어 있다고 밝혔습니다([ZODL의 Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)에서의 입장). 개발자들은 ZIP을 통해 업그레이드를 조율합니다. Ironwood 중단은 긴급 상황에 대비한 투표 질문일 뿐이었으며, NU8에는 그런 스위치가 없습니다. [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting)을 참조하세요.

<br/>

## 흔한 오해

- **“NU8은 Zcash 전체를 양자 공격으로부터 안전하게 만든다.”** 투명한 쪽을 다루고 Sapling을 닫기 시작합니다. 완전히 양자 내성을 갖춘 거래정보 보호 구역은 이후 단계에서 도입됩니다.
- **“기존 t 주소가 저절로 안전해진다.”** 새로운 양자 내성 주소로 옮긴 코인만 보호를 받습니다.
- **“NU8 때문에 내 Sapling 코인이 동결됐다.”** NU8 이후에도 코인을 계속 사용하고 마이그레이션할 수 있습니다. 2027년 1월 12일부터의 일시 중단은 별도로 제안된 사항이며 아직 결정되지 않았습니다.
- **“투표로 NU8이 결정됐다.”** 투표는 구속력이 없었습니다. ZIP과 개발자가 업그레이드를 결정합니다.
- **“Bonsai은 ZIP 248이다.”** Bonsai은 ZIP 274입니다. ZIP 248은 거래 형식입니다.
- **“블록이 다시 빨라진다.”** 블록 간격은 25초로 유지됩니다.

<br/>

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| NU8 | 최신 Zcash 네트워크 업그레이드(Mainnet 블록 3,685,000에서 활성화)로, ZIP 280에서 정의됨 |
| Post-quantum | 대규모 양자 컴퓨터의 공격을 견디도록 설계됨 |
| Bonsai | 투명 코인용 해시 함수 기반 서명 방식(ZIP 274) |
| Transparent address | Bitcoin 주소처럼 작동하며 `t`로 시작하는 공개 주소 |
| Sapling | 출금 전용으로 전환되는 기존 거래정보 보호 풀 |
| Ironwood | 비공개 ZEC의 기반이 되는 새로운 거래정보 보호 풀 |
| v7 transaction | ZIP 248에 정의된 새로운 거래 형식 |
| Consensus branch ID | 네트워크 규칙 집합을 식별하는 숫자 |

<br/>

## 자료

- [ZIP 280: NU8 네트워크 업그레이드](https://zips.z.cash/zip-0280) 배포
- [ZIP 273: 양자 내성 투명 프로토콜](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, 양자 내성 투명 서명 방식](https://zips.z.cash/zip-0274)
- [ZIP 219: Sapling 체인 가치 풀에 새로운 가치 추가 비활성화](https://zips.z.cash/zip-0219)
- [ZIP 248: 확장 가능한 거래 형식](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: 독립적인 코인 보유자 투표에 대한 ZODL의 입장](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: X의 코인 보유자 투표 발표(2026년 12월 5일)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash 보유자, 압도적 찬성으로 양자 내성 업그레이드 지지(2026년 12월 8일)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Zcash 보유자, 양자 보안 조치 3가지 지지](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash 개발자, Bonsai 공개(2026년 12월)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## 관련 페이지

- [NU7](/zcash-tech/nu7)
- [Bonsai, 쉽게 설명하기](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash은 양자 내성을 갖추었나요?](/zcash-tech/is-zcash-post-quantum)
- [양자 내성 보안](/zcash-tech/post-quantum-security)
- [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting)
- [Zcash 네트워크 업그레이드](/start-here/network-upgrades)

_ZecHub을 위해 [Olly Okeev](https://x.com/OllyOkeev)이 작성했습니다._
