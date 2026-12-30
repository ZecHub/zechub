<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink 프로토콜

Crosslink은 Zcash 합의(consensus)의 다음 단계를 위해 제안된 설계로, 작업 증명(Proof-of-Work, PoW)과 지분 증명(Proof-of-Stake, PoS)을 결합한 하이브리드 방식입니다. 채굴자(miners)는 계속 블록(block)을 생성하고, 스테이킹된 검증자 그룹은 블록을 최종 확정하는 두 번째 계층을 추가합니다. 이는 Shielded Labs에서 개발합니다.

> **상태:** Crosslink은 제안입니다. Zcash 메인넷에서는 활성화되어 있지 않으며, 먼저 Zcash의 표준 거버넌스(governance) 절차를 거쳐야 합니다. 현재 공개 테스트 네트워크인 Shielded Labs의 Feature Net에서 실행되고 있습니다.

## 한눈에 보기

| | |
|---|---|
| **무엇인가요** | PoW와 비잔틴 장애 허용(Byzantine Fault Tolerance, BFT) 프로토콜을 결합한 하이브리드 PoW/PoS 설계 |
| **주요 보장** | PoW 또는 PoS 중 하나라도 안전하게 유지되는 한 보장되는 최종성 |
| **두 원장** | 최종 확정 원장(`LOG_fin`)과 더 낮은 지연 시간의 원장(`LOG_ba`) |
| **페일세이프** | 최종성이 지나치게 뒤처질 경우 Safety Mode가 경제 활동을 일시 중지 |
| **보상 배분(현재 제안)** | 채굴자 40% / PoS 40%(스테이커 36%, 파이널라이저 4%) / Dev Fund 20% |
| **개발 주체** | Shielded Labs 및 ZODL 같은 파트너 |
| **실행 위치** | Crosslink Feature Net(테스트 네트워크) |

## 하이브리드 설계가 필요한 이유

- **채굴 하드웨어 의존도 감소.** 스테이킹(staking)을 통해 전문 ASIC 운영자뿐 아니라 더 많은 코인 보유자가 네트워크 보안을 지원할 수 있습니다.
- **더 강력한 보안.** 스테이킹된 검증자는 체인 재구성과 51% 공격에 대한 보호를 추가합니다.
- **더 낮은 에너지 사용량.** 보안의 일부가 연산에서 지분으로 이동합니다.
- **점진적인 경로.** 하이브리드 방식은 순수 PoS로 나아가기 위한 첫 단계입니다. 채굴과 스테이킹이 공존하게 하며, 검증자 지분과 신뢰가 성장하는 동안 위험을 제한합니다. Ethereum은 유사한 방식을 실제 환경에서 운영해 왔습니다.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 작동 방식

Crosslink은 Zcash에 동일한 체인(chain)을 두 가지 방식으로 볼 수 있게 합니다.

- **최종 확정 원장(`LOG_fin`).** 블록이 여기에 들어가면 BFT 프로토콜 또는 PoW 체인 중 하나가 안전하게 유지되는 한 되돌아가지 않습니다. 네트워크 분할 상황에서도 계속 작동하며, 동일한 확인 횟수를 기준으로 현재 Zcash 블록체인(blockchain)보다 지연 시간이 약간 2배 이상입니다.
- **더 낮은 지연 시간의 원장(`LOG_ba`).** 빠른 보기입니다. 최종 확정 원장을 최대 *L*개 블록만큼 확장하며, 보안과 지연 시간은 현재의 Zcash보다 나쁘지 않습니다. 단순화된 Crosslink 2* 설계에서는 PoW 체인입니다.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**파이널라이저.** 파이널라이저(finalizers)라고 하는 검증자는 스테이킹된 ZEC을 기준으로 블록에 서명합니다. 스테이커는 코인을 파이널라이저에게 위임하며, 가장 많은 지분을 보유한 파이널라이저들이 블록을 최종 확정하기 위해 투표합니다. 이전 문서에서는 이들을 공증인이라고 부릅니다. 초기 단계에서는 고정된 집합을 사용하고, 이후 단계에서는 지분에 따라 선출합니다.

**Crosslink 2.** 이 단순화된 설계는 BFT 제안자를 채굴자와 통합합니다. 이는 구조적 변경을 줄이고 “더미” BFT 계층을 허용하므로, 프로토타입 제작과 배포를 더 쉽게 만듭니다.

### Safety Mode

최종 확정 원장이 더 낮은 지연 시간의 원장보다 *L*개 블록을 초과하여 뒤처지면, Crosslink은 **Safety Mode**로 진입합니다. PoW 블록 생성은 계속되므로 기본 보안은 유지되지만, 최종성이 따라잡을 때까지 경제 활동은 일시 중지됩니다. 이는 빠른 원장이 최종 확정된 상태보다 훨씬 앞서 나가는 것을 막고, 대규모 공격 같은 예외적 사건으로부터의 복구를 지원합니다.

## 비유

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

택배 서비스가 한 번의 배송에 대해 두 가지 문서를 발급한다고 생각해 보십시오. **추적 스캔**은 빠르게 표시되며 때때로 수정됩니다. **서명된 배송 영수증**은 나중에 도착하지만, 일단 존재하면 아무도 이를 다투지 않습니다. 더 낮은 지연 시간의 원장은 스캔이고, 최종 확정 원장은 영수증입니다. Safety Mode는 서명된 영수증이 더 이상 도착하지 않을 때 물류 센터가 스캔만을 근거로 지급을 거부하는 것과 같습니다.

## Crosslink의 현재 상태

Crosslink은 여전히 제안 단계입니다. Shielded Labs의 [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)에는 메인넷에서 활성화되기 전에 “표준 Zcash 거버넌스 절차를 거쳐야 한다”고 명시되어 있습니다.

현재 존재하는 것은 **Feature Net**입니다. 이는 Shielded Labs에서 운영하는 테스트 네트워크로, 자체 테스트 코인인 cTAZ를 보유하고 있으며 누구나 채굴, 스테이킹, 파이널라이저 운영을 할 수 있습니다. 2026년 10월 1일에 출시된 [Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14)는 일반 작업 증명으로 시작하여 Crosslink을 단계적으로 활성화했습니다. 블록 20,736부터 스테이킹을 시작했고, 블록 34,560에서 첫 파이널라이저 명단을 선정했으며, 블록 36,288부터 BFT 최종성을 적용했습니다. 이후 출시 버전은 동일한 네트워크를 업그레이드합니다. PoW 높이 55,296에서 [version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15), 높이 165,000에서 [version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17)(2026년 11월 5일), 블록 189,000에서 [version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)(2026년 11월 17일)이 적용되었습니다. [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19)(11월 24일), [20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20)(12월 2일), [21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21)(12월 8일), [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22)(2026년 12월 17일) 버전도 새 업그레이드 높이 없이 같은 네트워크에 뒤따랐으며, 각각 직전 버전의 노드와 통신할 수 있습니다. Version 22는 처음 시작할 때 노드의 데이터베이스를 업그레이드하므로, 업데이트 전에 백업하십시오. 이는 2027년 1월 7일경 블록 342,376에서 중지됩니다. [version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16)부터 각 버전은 출시 후 2주가 지나면 실행을 중지하므로, 항상 [latest release](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest)를 실행하십시오.

이 페이지가 작성된 이후 몇 가지 사항이 변경되었습니다.

- **여기서 공증인이라 부른 역할은 Shielded Labs의 소프트웨어와 릴리스 노트에서 파이널라이저라고 부릅니다.** 스테이커는 코인을 파이널라이저에게 위임하며, 가장 많은 지분을 보유한 파이널라이저들이 블록을 최종 확정하기 위해 투표합니다.
- **코드가 이전되었습니다.** zebra-crosslink 리포지터리는 2026년 11월 12일에 폐기되었습니다. Feature Net 릴리스는 [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)에서 제공되며, 설계는 [Crosslink 책](https://shieldedlabs.github.io/crosslink_book/)에 설명되어 있습니다.
- **스테이킹은 Ironwood 풀을 사용합니다.** [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)에는 여전히 보유자가 Orchard에서 스테이킹한다고 되어 있지만, Orchard은 [Ironwood](/zcash-tech/ironwood)가 활성화된 이후 지출 전용이 되었으며, Shielded Labs은 스테이킹이 이제 Ironwood에서 이루어진다고 확인했습니다. 스테이커는 10의 거듭제곱 단위로 반올림한 지분 규모만 공개합니다.
- **현재 제안에서는 보상 배분이 고정되어 있으며,** 시간에 따라 단계적으로 도입되지 않습니다. 채굴자에게 40%, 지분 증명 보상에 40%(스테이커와 파이널라이저 간 90/10 분할, 즉 36%와 4%), Dev Fund에 20%가 배정됩니다. 새 코인은 생성되지 않습니다.
- **최종성 시점은 결정되지 않았습니다.** 10개 블록 정도가 합리적인 예시이지만, Shielded Labs은 특정 수치를 확정하지 않았습니다. Crosslink은 우선 안전장치로 설계되었으며, 더 빠른 최종성은 바람직하지만 부차적입니다.
- **오작동하는 파이널라이저는 사용자가 처리합니다.** 이 설계는 사용자 활성화 슬래싱에 의존합니다. 사용자는 오작동하는 파이널라이저에게 위임된 모든 지분을 소각하는 하드 포크를 조율할 수 있으므로, 스테이커는 자신이 선택한 파이널라이저에 대한 책임을 함께 집니다. Shielded Labs은 그러한 조율을 쉽게 하는 기능을 소프트웨어에 초안으로 마련했습니다.

이 내용은 2026년 12월에 Shielded Labs과 함께 확인했으며, [Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102)가 검토한 포럼 설명 글에도 다루어져 있습니다.

직접 사용해 보려면 [Crosslink Feature Net](/guides/crosslink-feature-net) 가이드를 따르십시오. 아무것도 실행하지 않고 네트워크를 관찰하려면 Crosslink의 탭을 [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink)에서 여십시오.

## 채굴자에게 의미하는 점

현재 제안에 따르면, 채굴자는 각 블록 보상의 40%를 받고, 나머지 40%는 지분 증명 보상으로 배정됩니다(스테이커 36%, 파이널라이저 4%). Dev Fund에는 20%가 배정됩니다. 보상은 기존 발행량에서 나오므로 2,100만 개 상한은 변하지 않습니다. 채굴자는 계속 블록을 생성합니다. 채굴자를 포함한 누구나 ZEC을 스테이킹하거나 파이널라이저를 운영할 수도 있습니다. PoW 자체가 사라지는 것은 아닙니다. Safety Mode에서도 채굴은 계속됩니다.

## 흔한 오해

- **활성화된 것으로 여기는 것.** 이는 메인넷 규칙이 아니라 테스트 네트워크를 갖춘 제안입니다.
- **PoS가 채굴을 대체한다고 가정하는 것.** 이는 하이브리드 방식입니다. PoW 블록 생성은 스테이킹된 검증과 함께 계속됩니다.
- **최종성을 더 빠른 확인으로 해석하는 것.** 최종성은 속도가 아니라 되돌림 방지 안전성을 추가합니다. 더 낮은 지연 시간의 원장이 빠른 보기입니다.
- **두 원장을 혼동하는 것.** `LOG_ba`은 별도의 체인이 아닙니다. 최종 확정 원장을 최대 *L*개 블록만큼 확장합니다.

## 관련 페이지

- [Crosslink Feature Net](/guides/crosslink-feature-net): 데스크톱 앱을 설치하고, 파이널라이저에게 스테이킹하며, 자신의 상태를 확인하십시오.
- [Zebra 풀 노드](/zcash-tech/zebra-full-node): 클라이언트 Crosslink 2*가 통합될 예정인 대상입니다.
- [풀 노드](/zcash-tech/full-nodes): 오늘날 노드가 합의 규칙을 검증하는 방식입니다.
- [네트워크 업그레이드](/start-here/network-upgrades): 합의 규칙 변경이 네트워크에 도달하는 방식입니다.
- [Zcash 통화 정책](/start-here/zcash-monetary-policy): Crosslink이 재배분할 블록 보상 구조입니다.

## 자료

- [Crosslink: 인센티브가 제공되는 Feature Net(Zcash Community Forum)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink: Shielded Labs](https://shieldedlabs.net/crosslink/) 및 [Feature Net 릴리스](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslink 책](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
