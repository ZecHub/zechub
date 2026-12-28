<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 양자 내성 프라이빗 ZEC로 가는 길, 쉽게 설명하기

*새 자물쇠에서 새 집으로*

> **12월 20일 기준:** NU8가 2026년 12월 17일 메인넷에서 활성화되었습니다(블록 3,685,000). Ironwood는 2026년 7월부터 활성화되어 있습니다. Tachyon는 아직 제안 단계입니다. 포스트양자 솔루션 개발은 계속 진행 중입니다.

## 핵심 요약

- 양자 컴퓨터는 언젠가 디지털 자산을 보호하는 암호 기술을 깨뜨릴 수 있습니다. Zcash는 이미 이에 대비하고 있습니다.
- **완료:** NU8는 투명 ZEC에 양자 내성 서명 체계인 **Bonsai**를 도입했습니다. Sapling은 이제 출금 전용입니다. Ironwood(새 프라이빗 풀)을 사용하면 양자 암호가 깨지는 경우 자금을 복구할 수 있습니다.
- **다음 단계:** 거래정보 보호 결제에 포스트양자 프라이버시를 더하고 새로운 포스트양자 거래정보 보호 풀을 출시합니다. ZODL의 로드맵에는 이 두 단계가 모두 포함되어 있으며, [ZIP 219](https://zips.z.cash/zip-0219)은 새 풀을 가리킵니다.
- **Tachyon**은 Zcash의 확장성을 높이고 완전한 포스트양자 프라이버시를 제공하는 것을 목표로 합니다.

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## 이 안내서의 대상

이 안내서는 ZEC 보유자 중 Ironwood, Tachyon, Bonsai와 포스트양자 업데이트에 관해 들어봤지만, 이 모든 것이 어떻게 연결되는지 확실히 모르는 분들을 위한 것입니다.

<br/>

## 한눈에 보는 문제

설명을 위해, 코인을 잠긴 집 안의 귀중품이라고 생각해 보세요. 집의 자물쇠는 타원 곡선 암호 기술에 해당합니다. 충분히 강력한 양자 컴퓨터라면 이 자물쇠를 풀 수 있으므로 업그레이드가 필요합니다.

주요 문제는 도난, 위조, 프라이빗 결제 정보의 노출입니다. 각각의 문제는 별도로 해결해야 하며, 여러 업데이트가 필요합니다.

<br/>

## 현재 상황

### 투명 ZEC: Bonsai(활성화됨)

NU8는 새로운 유형의 투명 주소를 도입했습니다. 이 주소로 보낸 코인은 해시 기반 서명 체계인 **Bonsai**([ZIP 274](https://zips.z.cash/zip-0274))로 보호됩니다. Bonsai 사용은 선택 사항입니다. 기존 주소도 계속 사용할 수 있습니다. 코인을 Bonsai 주소로 옮기고 지갑이 이를 지원하면 추가 보호를 받을 수 있습니다. 자세한 내용은 [Zcash Foundation의 공지](https://forum.zcashcommunity.com/t/60258)를 참조하세요.

### Sapling: 출금 전용(활성화됨)

NU8 이후에는 Sapling 풀에 새 코인을 넣을 수 없습니다. 다만 기존 Sapling 코인은 계속 사용하거나 출금할 수 있습니다([ZIP 219](https://zips.z.cash/zip-0219)).

### Ironwood: 복구 가능한 풀(활성화됨)

Ironwood는 Zcash의 4번째 거래정보 보호 풀입니다. 복구 프로토콜([ZIP 2005](https://zips.z.cash/zip-2005))을 통해 양자 암호가 깨지는 경우 자금을 복구할 수 있습니다. 기본적으로 안전한 백업이라고 할 수 있습니다.

ZIP 2005에서 알아둘 점 2가지:
- Ironwood만으로는 프로토콜이 양자 안전성을 갖추지 못합니다. 그 방향으로 나아가는 한 단계일 뿐입니다.
- 사양은 아직 매우 포괄적인 수준이며, 여러 설계 결정이 아직 확정되지 않았습니다.

이 방법으로는 Sprout, Sapling 또는 Orchard에 있는 자금을 돌려받을 수 없습니다. 이 자금은 Ironwood으로 옮길 계획입니다.

<br/>

## 다음 단계

### 3단계 계획

ZODL는 네트워크 업그레이드의 연속으로 전환 과정을 설명합니다([Zcash의 포스트양자 보안으로의 전환](https://forum.zcashcommunity.com/t/59915)):

1. **보안 강화.** 투명 거래에 포스트양자 서명을 추가하고, 기존 거래정보 보호 풀을 단계적으로 종료하며, 후속 업그레이드를 준비합니다. NU8도 이 단계에 포함됩니다([ZIP 280](https://zips.z.cash/zip-0280)).
2. **프라이버시.** 새로운 거래정보 보호 거래에 포스트양자 암호화를 적용합니다.
3. **포스트양자 거래정보 보호 프로토콜.** 보안과 프라이버시를 핵심으로 하는 새로운 거래정보 보호 풀을 출시합니다. [ZIP 219](https://zips.z.cash/zip-0219)에서는 Ironwood와 그다음 단계인 Tachyon을 이 목표로 나아가는 과정으로 언급합니다.

세부 사항과 일정은 아직 정해지지 않아 현재로서는 날짜가 없습니다.

### Tachyon의 역할

Tachyon(Sean Bowe 팀)은 Zcash의 확장성을 높이는 데 중점을 둡니다. 거래 크기를 100분의 1로 줄이고 검증자가 계속 커지는 상태를 처리하지 않아도 되도록 합니다. 완전한 포스트양자 프라이버시도 또 다른 이점입니다([Project Tachyon](https://tachyon.z.cash/)). 또한 지갑이 블록체인과 동기화하는 새로운 방식인 옵리비어스 동기화도 도입합니다([Sean Bowe의 게시물](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) 참조). scaling 측면에 대한 자세한 내용은 [Project Tachyon 페이지](/zcash-tech/project-tachyon)에서 확인할 수 있습니다.

<br/>

## 해야 할 일

1. Sapling 풀에 코인이 있다면 지갑 마이그레이션 도구를 사용해 Ironwood으로 옮기세요. 한 번에 모두 옮기면 더 많은 정보가 드러날 수 있으므로 시간을 두고 조금씩 옮기는 것이 좋습니다.
2. 지갑이 투명 코인에 필요한 기능을 지원할 때까지 기다리세요. 변경하기 전에 항상 지갑이 호환되는지 확인하세요.

<br/>

## 흔히 하는 오해

- **“NU8가 모든 프라이빗 ZEC를 양자 안전하게 만들었다.”** NU8는 투명 영역만 다룹니다. 거래정보 보호 영역은 나중에 다룰 예정입니다.
- **“Ironwood와 Tachyon는 같은 것이다.”** Ironwood는 2026년 7월부터 운영되고 있습니다. Tachyon는 확장성에 관한 별도의 제안입니다.
- **“복구 가능하다는 것은 양자 안전하다는 뜻이다.”** 복구할 수 있다는 뜻일 뿐입니다. ZIP 2005에서는 Ironwood만으로 충분하지 않다고 분명히 설명합니다.
- **“지금 당장 모든 것을 옮겨야 한다.”** 서두를 필요도 없고, 자금을 한 번에 모두 옮길 필요도 없습니다. 기존 코인을 계속 사용하면서 원하는 때에 지갑 도구로 옮길 수 있습니다.

<br/>

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| Post-quantum | 양자 컴퓨터에도 안전하도록 설계된 것 |
| Bonsai | 새로운 투명 주소를 보호하는 해시 기반 서명(ZIP 274) |
| Ironwood | 양자 암호가 깨진 뒤 복구할 수 있는 노트를 담는 최신 거래정보 보호 풀(ZIP 2005) |
| Sapling | 이제 출금 전용인 이전 거래정보 보호 풀 |
| Tachyon | 부수 효과로 포스트양자 프라이버시를 제공하는 Zcash용 확장성 설계 제안 |
| Oblivious synchronization | 지갑이 체인과 동기화하는 새로운 방식으로, Tachyon에서 사용합니다 |
| Recovery protocol | 양자 암호가 깨진 뒤 Ironwood 노트에서 자금을 복구하기 위한 미래의 프로토콜 |

<br/>

## 자료

- [ZIP 2005: Ironwood 양자 복구 가능성](https://zips.z.cash/zip-2005)
- [ZIP 219: Sapling 체인 가치 풀에 새 가치 추가 비활성화](https://zips.z.cash/zip-0219)
- [ZIP 280: NU8 네트워크 업그레이드 배포](https://zips.z.cash/zip-0280)
- [ZIP 274: Bonsai, 포스트양자 투명 서명 체계](https://zips.z.cash/zip-0274)
- [Zcash 커뮤니티 포럼: Zcash의 포스트양자 보안으로의 전환(ZODL, 2026년 12월 4일)](https://forum.zcashcommunity.com/t/59915)
- [Zcash 커뮤니티 포럼: NU8 활성화(Zcash Foundation, 2026년 12월 17일)](https://forum.zcashcommunity.com/t/60258)
- [Zcash 커뮤니티 포럼: Ironwood의 기술적 배경과 그 이후(2026년 12월 17일)](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe: Tachyon, 옵리비어스 동기화로 Zcash scaling(2025년 4월 2일)](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## 관련 페이지

- [NU8, 쉽고 간단한 설명](/zcash-tech/nu8)
- [Bonsai, 쉽고 간단한 설명](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [프로젝트 Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Zcash는 양자 내성인가요?](/zcash-tech/is-zcash-post-quantum)
- [양자 내성 보안](/zcash-tech/post-quantum-security)

_[Olly Okeev](https://x.com/OllyOkeev)가 ZecHub을 위해 작성했습니다._
