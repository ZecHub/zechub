<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Crosslink 프로토콜

Crosslink은 Zcash 합의의 다음 단계를 위한 제안 설계로, 작업 증명(Proof-of-Work, PoW)과 지분 증명(Proof-of-Stake, PoS)을 결합한 하이브리드 방식입니다. 채굴자는 계속 블록을 생성하고, 스테이킹한 검증자 그룹이 두 번째 계층을 추가해 블록을 확정합니다. 이 설계는 Shielded Labs에서 개발하고 있습니다.

> **상태:** Crosslink은 제안 단계입니다. Zcash 메인넷에서는 활성화되지 않았으며, 먼저 Zcash의 표준 거버넌스 절차를 거쳐야 합니다. 현재는 공개 테스트 네트워크인 Shielded Labs의 Feature Net에서 실행되고 있습니다.

## 한눈에 보기

| | |
|---|---|
| **무엇인가요** | 작업 증명(PoW)과 비잔틴 장애 허용(Byzantine Fault Tolerance, BFT) 프로토콜을 결합한 하이브리드 PoW/PoS 설계 |
| **주요 보장** | PoW 또는 PoS 중 하나라도 안전하게 유지되는 한 확정성을 보장합니다 |
| **두 가지 원장** | 확정된 원장(`LOG_fin`)과 지연 시간이 더 짧은 원장(`LOG_ba`) |
| **안전장치** | 확정성이 지나치게 뒤처지면 안전 모드에서 경제 활동을 일시 중지합니다 |
| **개발 주체** | Shielded Labs 및 ZODL 등의 파트너 |
| **실행 환경** | Crosslink Feature Net(테스트 네트워크) |

## 하이브리드 설계가 필요한 이유

- **채굴 하드웨어에 대한 의존도 감소.** 스테이킹을 통해 전문 ASIC 운영자뿐 아니라 더 많은 코인 보유자가 네트워크 보안에 기여할 수 있습니다.
- **더 강력한 보안.** 스테이킹한 검증자가 체인 재구성과 51% 공격에 대한 보호를 강화합니다.
- **에너지 사용량 감소.** 보안의 일부를 연산에서 지분으로 옮깁니다.
- **점진적인 전환 경로.** 하이브리드 방식은 순수 PoS로 가는 첫 단계입니다. 채굴과 스테이킹이 공존하도록 하고, 검증자의 지분과 신뢰도가 높아지는 동안 위험을 제한합니다. Ethereum은 비슷한 방식을 실제 운영 환경에서 적용해 왔습니다.

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 작동 방식

Crosslink은 Zcash에 동일한 체인을 두 가지 방식으로 보여 줍니다.

- **확정된 원장(`LOG_fin`).** 블록이 이 원장에 포함되면 BFT 프로토콜 또는 PoW 체인 중 하나가 안전하게 유지되는 한 되돌아가지 않습니다. 네트워크 분할이 발생해도 계속 작동하며, 확인 수가 같은 경우 현재 Zcash 블록체인보다 지연 시간이 약 2배 조금 넘습니다.
- **지연 시간이 더 짧은 원장(`LOG_ba`).** 빠른 보기입니다. 확정된 원장을 최대 *L*개 블록만큼 앞서며, 보안과 지연 시간은 현재 Zcash보다 나쁘지 않습니다. 단순화한 Crosslink 2* 설계에서는 PoW 체인입니다.

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**파이널라이저.** 파이널라이저라고 불리는 검증자는 스테이킹한 ZEC을 바탕으로 블록에 서명합니다. 스테이커는 코인을 파이널라이저에게 위임하고, 지분이 가장 큰 파이널라이저들이 투표해 블록을 확정합니다. 이전 문서에서는 파이널라이저를 공증인이라고 부릅니다. 초기 단계에서는 고정된 집합을 사용하고, 이후 단계에서는 지분을 기준으로 파이널라이저를 선출합니다.

**Crosslink 2.** 이 단순화된 설계에서는 BFT 제안자와 채굴자를 하나로 통합합니다. 따라서 구조 변경이 줄어들며, 프로토타입 제작과 배포를 더 쉽게 해 주는 ‘더미’ BFT 계층을 사용할 수 있습니다.

### 안전 모드

확정된 원장이 지연 시간이 더 짧은 원장보다 *L*개를 초과하는 블록만큼 뒤처지면 Crosslink은 **안전 모드**에 들어갑니다. 기본적인 보안은 유지되도록 PoW 블록 생성은 계속되지만, 확정성이 따라잡을 때까지 경제 활동은 일시 중지됩니다. 이는 빠른 원장이 확정된 범위를 지나치게 앞서 나가는 일을 막고, 대규모 공격과 같은 예외적인 상황에서 복구를 지원합니다.

## 비유로 이해하기

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

택배 회사가 하나의 배송에 대해 문서 2개를 발급한다고 생각해 보세요. **배송 추적 기록**은 빠르게 나타나지만, 때때로 수정됩니다. **서명된 배송 확인서**는 나중에 도착하지만, 일단 발급되면 누구도 이의를 제기하지 않습니다. 지연 시간이 더 짧은 원장은 배송 추적 기록이고, 확정된 원장은 배송 확인서입니다. 안전 모드에서는 서명된 확인서가 더 이상 도착하지 않을 때, 배송 센터가 추적 기록만을 근거로 대금을 지급하지 않습니다.

## Crosslink의 현황

Crosslink은 아직 제안 단계입니다. Shielded Labs의 [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)에 따르면 메인넷에서 활성화하기 전에 “표준 Zcash 거버넌스 절차를 거쳐야 합니다”.

현재 운영 중인 것은 **Feature Net**입니다. Shielded Labs에서 운영하는 테스트 네트워크로, cTAZ라는 자체 테스트 코인을 사용하며 누구나 채굴, 스테이킹, 파이널라이저 운영에 참여할 수 있습니다. 이 네트워크는 [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)를 기반으로 구축되었으며, 몇 주마다 번호가 붙은 새 릴리스가 나옵니다. 2026년 11월 2일 기준으로 버전 16이 최신 안정 릴리스였고, 11월 5일에는 예정된 Feature Net 네트워크 업그레이드를 포함한 버전 17의 사전 릴리스가 공개되었습니다.

각 릴리스는 기본적인 작업 증명으로 시작하며, 단계적으로 Crosslink을 활성화합니다. 먼저 스테이킹을 활성화하고, 그다음 첫 파이널라이저 명단을 구성한 뒤, BFT 확정성을 활성화합니다. 정확한 블록 높이는 릴리스마다 다르므로 참여하기 전에 릴리스 노트를 확인하세요.

메인넷에서 Crosslink을 활성화하려면 합의 변경도 필요합니다. 여기에는 지분 분포 정의와 하이브리드 합의를 위한 네트워크 규칙 업데이트, 보상 구조 개편, 단계적 배포가 포함됩니다. 이전 프로토타입은 [zebra-crosslink 저장소](https://github.com/ShieldedLabs/zebra-crosslink)와 [책](https://shieldedlabs.github.io/zebra-crosslink/)에서 확인할 수 있습니다. 현재 설계는 [Crosslink 책](https://shieldedlabs.github.io/crosslink_book/)에 나와 있습니다.

직접 사용해 보려면 [Crosslink Feature Net](/guides/crosslink-feature-net) 안내서를 따르세요. 실행하지 않고 네트워크를 살펴보려면 [ZecHub Tools](https://zechub.wiki/tools?tool=crosslink)에서 Crosslink 탭을 여세요.

## 채굴자에게 미치는 영향

시간이 지나면서 블록 보상의 더 많은 몫이 스테이커에게 돌아가므로 PoW 채굴자의 수익은 줄어들 수 있습니다. 이 설계는 점진적으로 도입되므로 채굴자는 스테이킹이나 다른 네트워크 역할을 통해 적응할 시간을 확보할 수 있습니다. PoW가 사라지는 것은 아닙니다. 안전 모드에서도 채굴은 계속됩니다.

## 흔히 하는 오해

- **이미 활성화된 것으로 생각하기.** 메인넷 규칙이 아니라 테스트 네트워크가 있는 제안입니다.
- **PoS가 채굴을 대체한다고 생각하기.** 하이브리드 방식이므로 지분 기반 검증과 함께 PoW 블록 생성도 계속됩니다.
- **확정성이 확인 속도를 높인다고 생각하기.** 확정성은 되돌림에 대한 안전성을 높이는 것이지, 속도를 높이는 것이 아닙니다. 지연 시간이 더 짧은 원장이 빠른 보기입니다.
- **두 원장을 혼동하기.** `LOG_ba`은 별도의 체인이 아닙니다. 확정된 원장을 최대 *L*개 블록만큼 앞서 확장합니다.

## 관련 페이지

- [Crosslink Feature Net](/guides/crosslink-feature-net): 데스크톱 앱을 설치하고, 파이널라이저에 스테이킹하며, 본인의 지분을 확인하는 방법입니다.
- [Zebra 풀 노드](/zcash-tech/zebra-full-node): Crosslink 2* 클라이언트가 통합될 예정인 곳입니다.
- [전체 노드](/zcash-tech/full-nodes): 노드가 현재 합의 규칙을 검증하는 방법입니다.
- [네트워크 업그레이드](/start-here/network-upgrades): 합의 규칙 변경이 네트워크에 적용되는 방법입니다.
- [Zcash 통화 정책](/start-here/zcash-monetary-policy): Crosslink에서 재분배할 블록 보상 구조입니다.

## 참고 자료

- [Crosslink: 인센티브가 있는 Feature Net(Zcash 커뮤니티 포럼)](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink의 Shielded Labs](https://shieldedlabs.net/crosslink/) 및 [Feature Net 릴리스](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
