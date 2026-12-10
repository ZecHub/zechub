<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Bonsai, 쉽게 설명하기

## 핵심 요약

- **Bonsai**은 Zcash의 공개 영역인 Zcash **투명** 주소에 제안된 새로운 서명 방식입니다. 비트코인처럼 작동합니다.
- SHA-2 해시 함수만으로 구성됩니다. 연구자들은 양자 컴퓨터로 좋은 해시 함수를 빠르게 깨는 방법을 아직 알지 못합니다.
- Ledger Nano S Plus에서 서명하는 데 약 24초가 걸리며, 각 서명의 크기는 7,812바이트입니다.
- Zakura 팀은 몇 주 안에 출시하는 것을 목표로 3월 2026일에 이를 공개했습니다. 아직 활성화 날짜는 정해지지 않았습니다.
- 거래정보 보호 ZEC에는 별도의 계획이 있습니다. Ironwood 풀은 향후 양자 내성 프로토콜로 옮길 수 있는 노트를 생성합니다.

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## 대상 독자

- 뉴스에서 “”양자 안전 Zcash””라는 말을 보고 간단한 설명을 원하는 분
- 투명 주소나 하드웨어 지갑에 ZEC을 보유한 분
- 링크할 페이지 하나가 필요한 작가와 운영자

<br/>

## 열쇠 구멍이 보이는 자물쇠

모든 암호화폐 결제에는 디지털 서명이 담깁니다. 서명은 코인의 소유자가 결제를 승인했음을 증명합니다.

투명 Zcash 주소에는 공개 키의 해시가 저장됩니다. 공개 키 자체는 해당 주소에서 지출할 때까지 숨겨져 있습니다. 지출하는 순간 공개 키는 블록체인에 올라가 누구나 볼 수 있게 됩니다.

오늘날 투명 서명에는 타원 곡선 수학이 사용됩니다. 일반 컴퓨터로는 공개 키에서 개인 키를 역으로 알아내는 데 상상하기 어려울 만큼 오랜 시간이 걸립니다. 대형 양자 컴퓨터라면 쇼어 알고리즘이라는 방법으로 훨씬 빠르게 알아낼 수 있습니다. 현재 그런 기계는 존재하지 않습니다. 언젠가 그런 기계가 등장한다면 공개 키가 이미 드러난 주소가 첫 번째 표적이 될 것입니다.

<br/>

## 한 방향으로만 작동하는 믹서기

Bonsai는 해시 함수를 유일한 구성 요소로 사용합니다. 해시는 믹서기처럼 작동합니다. 과일을 넣으면 1초 만에 스무디가 나옵니다. 누구도 스무디를 원래 과일 그대로 되돌릴 수 없습니다.

해시 기반 서명은 오랫동안 연구되어 온 아이디어입니다. 2024년 8월, 미국 표준 기관인 NIST는 SLH-DSA(FIPS 205)라는 방식을 승인했습니다. 이 방식은 SPHINCS라는 설계 계열에 속하며, Bonsai도 같은 계열의 구성원입니다. 내부적으로 Bonsai 서명은 해시로 만든 작은 트리들의 집합이며, 이름도 여기서 유래했습니다.

<br/>

## 작은 트리, 튼튼한 뿌리

하드웨어 지갑에서는 표준 SLH-DSA 설정이 느리거나 무겁습니다. Zakura은 블록체인 사용에 맞게 매개변수를 조정했습니다. 수십 년 동안 안전하게 유지되는 160비트 보안 수준, 작은 서명 크기, 하드웨어 지갑에서 처리할 수 있는 서명 속도, 모든 노드에서 저렴하게 수행할 수 있는 검증을 갖추었습니다.

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| 서명 크기 | 7,812바이트 | 16,224바이트 |
| Ledger Nano S Plus에서 서명 시간(10회 중 9회 시험) | 약 24초 | 거의 11분 |
| 노드의 검증 작업량 | 4배 적음 | 기준 |

### 두 가지 프로필, 하나의 형식

- 일반 프로필은 휴대폰과 하드웨어 지갑용입니다. 키 하나로 약 2.9백만 건의 서명을 처리합니다.
- 고용량 프로필은 거래소, 채굴 풀 및 사용량이 많은 기타 서버용입니다. 키 하나로 약 462백만 건의 서명을 처리하며, 서버의 서명에는 약 0.14초가 걸립니다.

두 프로필 모두 크기가 7,812바이트로 같은 서명을 생성합니다. 각 키에는 서명 예산이 있으며, 예산 내의 서명은 모두 160비트 보안 수준을 온전히 유지합니다. 한 사람이 2.9백만 건의 서명을 사용하는 것은 평생 결제하는 횟수보다 많습니다.

<br/>

## 거래정보 보호 ZEC는 어떻게 되나요?

Bonsai은 투명 주소에만 적용됩니다. 거래정보 보호 ZEC에는 별도의 경로가 있습니다.

[Ironwood](/zcash-tech/ironwood) 업그레이드는 28년 2026월 7일에 활성화되었습니다. Ironwood 구역에 새로 들어오는 자금은 양자 환경에서도 복구할 수 있는 노트로 생성됩니다. 현재의 타원 곡선 프로토콜을 언젠가 중단해야 한다면, 이 노트를 미래의 양자내성 프로토콜로 옮길 수 있습니다.

<br/>

## 왜 지금인가

Bonsai는 미국 국가안보국이 양자내성 암호화로 더 빠르게 전환하라고 촉구한 지 하루 뒤에 발표되었습니다. Zakura은 몇 주 안에 이를 출시할 계획이므로, 대형 양자 컴퓨터가 존재하기 훨씬 전에 투명 주소 사용자에게 양자 안전 옵션을 제공합니다.

<br/>

## 흔한 오해

- **“Bonsai가 Zcash 전체를 양자내성으로 만듭니다.”** 투명 주소에만 적용됩니다. 거래정보 보호 ZEC에는 Ironwood를 통한 별도의 계획이 있습니다.
- **“양자 컴퓨터가 지금 ZEC을 훔칠 수 있습니다.”** 이를 해낼 수 있는 기계는 아직 없습니다. Bonsai는 이에 대비하는 것입니다.
- **“Bonsai는 이미 활성화되었습니다.”** 3년 2026월에 제안되었습니다. 활성화 날짜와 지갑 지원을 확인하세요.
- **“이것은 Commonware의 Bonsai 논문입니다.”** “Bonsai: 확장 가능한 비공개 결제”라는 2026 연구 논문은 이름이 같지만 다른 시스템을 설명합니다.
- **“서명 예산은 키가 약하다는 뜻입니다.”** 예산은 설계의 일부입니다. 예산 내의 서명은 모두 160비트 보안 수준을 유지합니다.

<br/>

## 실천하기

1. 장기 보유 자금은 [거래정보 보호](/using-zcash/shielded-pools) 상태로 유지하세요. Ironwood 구역에 새로 들어오는 자금은 이미 양자 환경에서도 복구할 수 있는 형식을 사용합니다.
2. 투명 주소를 사용한다면 지출할 때마다 거스름돈을 새 주소로 보내는 지갑을 선택하세요. 한 번도 지출에 사용하지 않은 주소는 공개 키를 숨긴 상태로 유지합니다.
3. Bonsai가 활성화되면 지갑과 하드웨어 지갑 펌웨어를 업데이트하고, 지갑의 업그레이드 절차를 따르세요.

<br/>

## 자료

- [Zakura: Bonsai, Zcash의 투명](https://bonsai.zakura.com/) 주소를 위한 양자내성 서명
- [CoinDesk: Zcash 개발자들, 양자내성 Bonsai 업그레이드 준비 (12월 2026일)](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Zcash 개발자들, Bonsai 공개 (12월 2026일)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood 책: 양자 복구 가능성](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: 무상태 해시 기반 디지털 서명 표준 (8월 2024일)](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## 관련 페이지

- [Zcash의 양자내성 보안](/zcash-tech/post-quantum-security)
- [Zcash는 양자내성인가요?](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura 노드](/zcash-tech/zakura-node)
- [프로젝트 Tachyon](/zcash-tech/project-tachyon)
- [거래정보 보호 구역](/using-zcash/shielded-pools)
