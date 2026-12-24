<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 쉽게 이해하는 NU8

*Zcash라는 집에 다는 새 자물쇠*

> **2026년 12월 19일 기준 현황:** NU8는 2026년 12월 17일 03:33 UTC(미국 시간대로는 12월 16일 저녁)에 메인넷(Mainnet)의 **3,685,000**번 블록(block)에서 활성화되었습니다. [ZIP 280](https://zips.z.cash/zip-0280)은 2026년 12월 13일에 이 블록 높이를 정했으며, 여전히 초안 상태입니다. NU8는 테스트넷(Testnet)의 4,726,000번 블록에서 활성화되었습니다.

## 핵심 요약

- NU8는 Zcash의 최신 [네트워크 업그레이드](/start-here/network-upgrades)입니다. Zcash가 양자 컴퓨터에 대비하도록 하는 것이 목적입니다.
- 투명(transparent) ZEC에 새로운 유형의 주소(address)가 추가됩니다. 이 주소로 보낸 코인은 해시 함수(hash function)를 기반으로 한 서명(signature)인 **Bonsai**으로만 사용할 수 있습니다.
- **Sapling** 거래정보 보호 구역에서는 출금만 가능해집니다. 기존 Sapling 코인은 계속 사용하거나 옮길 수 있지만, 새 코인은 더 이상 들어갈 수 없습니다.
- 거래(transaction)에 새 형식인 **v7**이 추가됩니다. 이전 형식도 계속 사용할 수 있습니다.
- 블록 생성 간격은 25초로 유지됩니다. NU8는 2026년 12월 17일 메인넷의 3,685,000번 블록에서 활성화되었습니다.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## 이 글을 읽으면 좋은 분

- 뉴스에서 “NU8” 또는 “양자 컴퓨터 공격에 안전한 Zcash”라는 표현을 보고 핵심만 알고 싶은 입문자
- ZEC를 투명 주소나 Sapling 주소에 보관하거나 하드웨어 지갑(hardware wallet)에 보관하는 분
- 참고 링크로 안내할 페이지 하나가 필요한 글 작성자와 커뮤니티 운영자

<br/>

## Zcash라는 집

Zcash를 문이 3개 달린 집이라고 생각해 보세요.

- **유리로 된 가게 정면**은 투명 영역입니다. 투명 `t` 주소는 비트코인 주소와 같은 방식으로 작동하며, 누구나 안을 들여다볼 수 있습니다. 언론 보도에 따르면 이 영역에는 공개 키(public key)가 이미 노출된 ZEC가 약 745만 개 있습니다([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **옆문**은 먼저 도입된 거래정보 보호 구역(shielded pool)인 [Sapling](/zcash-tech/sapling)입니다.
- **금고**는 나중에 도입된 거래정보 보호 구역인 [Ironwood](/zcash-tech/ironwood)입니다. 이 구역의 노트(note)는 향후 양자 내성(post-quantum) 프로토콜로 옮길 수 있습니다.

기존 자물쇠는 타원 곡선 수학에 의존하므로 언젠가 대형 양자 컴퓨터가 이를 열 수 있습니다. 현재 그런 컴퓨터는 없습니다. Zcash 개발자(developer)들은 아무도 문손잡이를 돌려 보지 않는 지금, 미리 자물쇠를 바꾸려 합니다.

<br/>

## NU8로 달라지는 점

### 가게 정면에 다는 새 자물쇠

지금은 투명 코인을 사용할 때 ECDSA 서명이 필요합니다. 양자 컴퓨터는 이 서명을 위조할 수 있습니다. NU8는 **Bonsai**으로 코인을 사용할 수 있는 새로운 유형의 주소를 추가합니다([ZIP 274](https://zips.z.cash/zip-0274)). Bonsai는 해시 함수만으로 구성되며, 연구자들이 아는 한 안전한 해시 함수를 빠르게 공격하는 양자 알고리즘은 없습니다. 하드웨어 지갑은 이 방식으로 몇 초 만에 서명할 수 있습니다. 이를 Zcash에 적용하는 규칙은 [ZIP 273](https://zips.z.cash/zip-0273)에 나와 있습니다.

기존 투명 코인은 지금과 같은 방식으로 계속 사용할 수 있습니다. 새로운 유형의 주소로 보낸 코인에만 새 보호 기능이 적용되므로, 지갑(wallet)이 이를 지원하면 코인을 옮겨야 합니다.

Bonsai 설계는 아직 검토 중이며 독립적인 보안 감사를 받지 않았습니다.

### Sapling에서 출금만 가능해집니다

NU8 이후에는 새 코인이 Sapling 거래정보 보호 구역에 들어갈 수 없습니다([ZIP 219](https://zips.z.cash/zip-0219)). 기존 Sapling 코인은 계속 사용할 수 있고, Sapling 주소끼리 보내거나 Ironwood 또는 다른 곳으로 옮길 수 있습니다. 채굴자(miner)는 더 이상 Sapling에서 블록 보상을 받을 수 없습니다.

양자 컴퓨터로 암호 보호가 깨지면 Sapling 노트를 복구할 수 없기 때문입니다. 입금을 막으면 이 거래정보 보호 구역에 더 많은 코인이 쌓이는 것을 방지하고, 개발자들이 Ironwood에 집중할 수 있습니다. Zcash에서는 이전에도 이렇게 한 적이 있습니다. Sprout에는 Canopy부터, Orchard에는 NU6.3부터 새 코인을 넣을 수 없게 되었습니다.

보유 중인 Sapling 코인은 동결되지 않습니다.

### 새로운 거래 형식, v7

거래는 칸이 나뉜 배송 상자와 같습니다. v7 형식([ZIP 248](https://zips.z.cash/zip-0248))에는 미리 합의한 칸 목록이 있으며, 개발자들은 나중에 상자를 다시 설계하지 않고도 칸을 추가할 수 있습니다. v5와 v6 형식도 여전히 유효하며, 노드는 3가지 형식을 모두 허용합니다.

### 그 밖의 변경 사항

- ZIP 280에는 네트워크 지속 가능성 메커니즘(Network Sustainability Mechanism)의 제거 규칙([ZIP 233](https://zips.z.cash/zip-0233)), 명시적 수수료(explicit fees)([ZIP 2002](https://zips.z.cash/zip-2002)), 자금 배분 변경([ZIP 1018](https://zips.z.cash/zip-1018))도 명시되어 있습니다. 자금 배분 변경에 따라 향후 개발 및 법적 대응 기금을 위해 자금을 별도로 보관하는 새 금고(lockbox)를 만들고, Zcash Community Grants 자금 중 50,000 ZEC를 네트워크 지속 가능성 메커니즘으로 옮깁니다.
- 개발자들은 합의 분기 ID(consensus branch ID)인 `0x42E13092`로 이 업그레이드를 식별합니다.

<br/>

## NU8로 달라지지 않는 점

- 기존 거래정보 보호 구역에 완전한 양자 내성을 부여하지는 않습니다. 완전한 양자 내성을 갖춘 거래정보 보호 구역은 후속 단계에서 도입되며, NU8는 이를 위한 기반을 마련합니다.
- 블록 생성 간격은 [NU7](/zcash-tech/nu7)에서 2026년 11월 6일에 정한 25초로 유지됩니다. 20초로 줄이는 방안은 채택되지 않았습니다.

<br/>

## 해야 할 일

### ZEC를 보유하고 있다면

지금 당장 할 일은 없습니다. 사용 중인 지갑에서 NU8를 지원하는 업데이트를 출시하면 다음과 같이 하세요.

1. 지갑을 업데이트하세요.
2. 투명 코인을 새 양자 내성 주소로 옮기세요.
3. 지갑에서 제공하는 이전 도구를 사용해 Sapling 코인을 Ironwood으로 옮기세요.

기존 코인은 계속 사용할 수 있으므로 서두를 필요는 없습니다.

### 지갑을 개발한다면

NU8는 메인넷에서 활성화되었으므로 분기 ID와 활성화 높이가 확정되었습니다. 새 주소로 받기, 잔액 처리, 서명, Ledger 및 Keystone 펌웨어, 이전 도구를 지원하고 일회용 키의 재사용을 방지하는 기능을 추가하세요.

### 노드를 운영한다면

NU8는 3,685,000번 블록부터 활성화되었습니다. 메인넷에서 NU8를 지원하지 않는 노드 버전은 해당 높이 전에 작동을 멈췄으며 네트워크에서 단절되었으므로, 아직 업그레이드하지 않았다면 진행하세요.

- **Zebra**: [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)(또는 8.0.0)을 권장합니다. 두 버전 모두 NU8를 따릅니다. 3,777,123번 블록(2027년 1월 12일경)까지 지원됩니다.
- **Zakura**: [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2)(또는 1.10.1 / 1.10.0)를 권장합니다. 모두 메인넷에서 NU8를 지원합니다. 지원은 3,728,739번 블록 무렵(2026년 12월 말)에 종료됩니다.
- **lightwalletd**: [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)으로 업그레이드하세요. v0.6.3 이하 버전은 V7 거래를 해석할 수 없으며 3,685,000번 블록에서 동기화를 멈춥니다.

### 거래소나 채굴 풀을 운영한다면

더 이상 Sapling으로 블록 보상을 지급할 수 없으며, 새 코인을 Sapling으로 보내 거래정보를 보호할 수도 없습니다. Ironwood 주소나 투명 주소로 보상을 지급할 수 있도록 준비하고, 새로운 주소 유형에도 대비하세요.

<br/>

## 코인 보유자 투표

독립적인 코인 보유자 투표가 2026년 12월 5일부터 12월 8일 오전 8시(미국 동부 표준시)까지 진행되었습니다([공지](https://x.com/ZakuraZcash/status/2129364079995478024)는 Zakura가 올렸습니다). 투표는 투명 거래에 해시 기반 서명을 도입하는 방안, 취약점이 입증되면 Ironwood를 일시 중단하는 방안, Sapling으로의 입금을 막는 방안 등 3가지 안건에 대해 의견을 물었습니다. 약 163만 ZEC가 투표에 참여했으며, 모든 안건에서 “찬성”이 99.5%를 넘었습니다([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

이 투표에는 구속력이 없습니다. ZODL는 3가지 조치의 취지에 모두 동의했지만 투표 자체를 지지하지는 않았으며, Sapling 입금에 관한 조치는 이미 NU8 초안의 범위에 포함되어 있다고 밝혔습니다([Zcash 커뮤니티 포럼에 올라온 ZODL의 입장](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). 개발자들은 ZIP을 통해 업그레이드를 조율합니다. Ironwood 일시 중단은 비상 상황을 가정한 투표 문항일 뿐이었으며, NU8에는 그런 기능이 없습니다. [거래정보 보호 코인 보유자 투표](/zcash-tech/shielded-coinholder-voting)를 참조하세요.

<br/>

## 흔히 하는 오해

- **“NU8로 Zcash 전체가 양자 컴퓨터 공격에 안전해집니다.”** 이번 업그레이드는 투명 영역에 보호 기능을 추가하고 Sapling를 닫는 절차를 시작합니다. 완전한 양자 내성을 갖춘 거래정보 보호 구역은 후속 단계에서 도입됩니다.
- **“기존 t-주소가 저절로 안전해집니다.”** 새 양자 내성 주소로 옮긴 코인에만 보호 기능이 적용됩니다.
- **“제 Sapling 코인이 동결됩니다.”** NU8 이후에도 코인을 사용하거나 옮길 수 있습니다.
- **“투표에서 NU8를 결정했습니다.”** 투표에는 구속력이 없었습니다. 업그레이드는 ZIP과 개발자들의 조율을 통해 정해졌습니다.
- **“Bonsai는 ZIP 248입니다.”** Bonsai는 ZIP 274입니다. ZIP 248은 거래 형식을 정의합니다.
- **“블록이 다시 더 빨리 생성됩니다.”** 블록 생성 간격은 25초로 유지됩니다.

<br/>

## 용어집

| 용어 | 쉽게 풀어 쓴 뜻 |
|---|---|
| NU8 | ZIP 280에 정의된 Zcash의 최신 네트워크 업그레이드입니다(메인넷의 3,685,000번 블록에서 활성화). |
| Post-quantum | 대형 양자 컴퓨터의 공격을 견딜 수 있도록 설계되었다는 뜻입니다. |
| Bonsai | 투명 코인에 사용하는 해시 함수 기반 서명 방식입니다(ZIP 274). |
| Transparent address | `t`로 시작하며 비트코인 주소와 같은 방식으로 작동하는 공개 주소입니다. |
| Sapling | 먼저 도입된 거래정보 보호 구역으로, 출금만 가능해집니다. |
| Ironwood | 나중에 도입된 거래정보 보호 구역으로, 거래정보를 보호하면서 ZEC를 보관하는 곳입니다. |
| v7 transaction | ZIP 248에 정의된 새 거래 형식입니다. |
| Consensus branch ID | 네트워크 규칙의 한 묶음을 식별하는 번호입니다. |

<br/>

## 참고 자료

- [ZIP 280: NU8 네트워크 업그레이드 배포](https://zips.z.cash/zip-0280)
- [ZIP 273: 양자 내성 투명 프로토콜](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, 투명 거래를 위한 양자 내성 서명 방식](https://zips.z.cash/zip-0274)
- [ZIP 219: Sapling 체인 가치 풀에 새 자금 추가 금지](https://zips.z.cash/zip-0219)
- [ZIP 248: 확장 가능한 거래 형식](https://zips.z.cash/zip-0248)
- [Zcash 커뮤니티 포럼: 독립 코인 보유자 투표에 대한 ZODL의 입장](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: X에 게시된 코인 보유자 투표 공지(2026년 12월 5일)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash 보유자, 거의 만장일치로 양자 내성 업그레이드 지지(2026년 12월 8일)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap 아카데미: Zcash 보유자, 양자 컴퓨터에 대비한 보안 조치 3가지 지지](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcash 개발자들, Bonsai 공개(2026년 12월)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## 관련 페이지

- [NU7](/zcash-tech/nu7)
- [쉽게 이해하는 Bonsai](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash는 양자 내성을 갖추고 있나요?](/zcash-tech/is-zcash-post-quantum)
- [양자 내성 보안](/zcash-tech/post-quantum-security)
- [거래정보 보호 코인 보유자 투표](/zcash-tech/shielded-coinholder-voting)
- [Zcash 네트워크 업그레이드](/start-here/network-upgrades)

_[Olly Okeev](https://x.com/OllyOkeev)가 ZecHub를 위해 작성했습니다._
