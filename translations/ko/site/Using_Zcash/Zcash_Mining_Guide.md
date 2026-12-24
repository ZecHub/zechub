<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Zcash 채굴 가이드: 개인 하드웨어로 채굴 풀 참여하기

<<<<<<< HEAD
Equihash ASIC(또는 취미용 GPU)을 풀에 연결해 다른 채굴자와 작업을 나누고, 혼자 블록을 찾느라 몇 년을 기다리는 대신 꾸준히 ZEC 보상을 받으세요.

> **더 읽어보기**  
> 가정용 채굴(240 V 전력과 폐열 재사용 포함), 계정 없이 이용할 수 있고 KYC가 필요 없는 풀, 거래정보 보호 보상, 호스팅 채굴, 해시레이트 대여를 다루는 보완적인 프라이버시 중심 현장 가이드는 [minezec.org](https://minezec.org/)에서 확인하세요. 독립적인 커뮤니티 자료입니다.

## 요약

* Zcash은 [Equihash](/zcash-tech/equihash) 작업 증명 방식을 사용합니다. ASIC이 네트워크를 주도하므로 GPU는 주로 취미와 테스트용입니다.
* 소규모 장비로는 혼자 채굴해 블록을 찾는 일이 드뭅니다. 풀은 해시레이트를 모아 블록을 찾을 때마다 참여자에게 몫을 지급합니다.
* 세 가지가 필요합니다. 보상을 받을 Zcash 지갑 주소, 채굴 하드웨어, 채굴 소프트웨어(또는 ASIC에 내장된 대시보드)입니다.
* 풀이 지원한다면 거래정보 보호 보상에는 통합(`u1…`) 주소를 우선 사용하세요. 투명 보상은 받은 즉시 거래정보를 보호하세요.
* 풀마다 수수료(일반적으로 0–3%), 지급 방식(PPLNS, PPS+, TIDES 등), 최소 지급액, 거래정보 보호 지원 여부, 서버 위치가 다릅니다.
* 먼저 수익성을 확인하세요. 전기 요금, 하드웨어 비용, ZEC 가격에 따라 채굴의 수익 여부가 결정됩니다.
* 고급 방식: 자체 Zebra 또는 [Zakura](/zcash-tech/zakura-node) 노드를 실행하고 해당 노드의 `getblocktemplate` RPC를 대상으로 채굴합니다.

## 핵심 설명

채굴은 새로운 Zcash 블록을 만드는 과정입니다. 채굴자들은 Equihash 퍼즐을 풀기 위해 경쟁합니다. 가장 먼저 유효한 해답을 찾은 채굴자가 다음 블록을 추가하고 블록 보상을 받습니다. 기여하는 해시레이트가 클수록 더 자주 당첨되지만, 오늘날 네트워크에서는 가정용 장비 하나로 혼자 당첨될 가능성이 거의 없습니다.

채굴 풀을 이용하면 이 문제를 해결할 수 있습니다. 풀은 각 채굴자에게 셰어라고 하는 더 작은 작업을 배정합니다. 승인된 셰어 하나하나가 해시레이트를 기여했다는 증거가 됩니다. 풀 참여자 중 누군가 블록을 찾으면 셰어에 따라 보상을 나누며, 잔액이 풀의 최소 지급액을 넘으면 자동으로 보상을 받습니다.

설정은 다음 5단계로 이루어집니다.

1. 보상을 받을 지갑 주소.
2. 하드웨어: 주로 Equihash ASIC(GPU는 취미나 테스트용으로만 사용).
3. 풀(계정이 필요한 방식과 계정이 필요 없는 방식이 있습니다).
4. 풀의 스트라텀 서버에 연결할 채굴 소프트웨어. 사용자 이름으로 `YOUR_ADDRESS.WORKER_NAME`를 사용합니다.
5. 모니터링: 승인된 셰어, 해시레이트, 온도, 미지급 잔액.

## 소개

Zcash(ZEC)은 채굴에 Equihash 작업 증명 알고리즘을 사용하는 프라이버시 중심 암호화폐입니다. Zcash 채굴은 컴퓨팅 파워로 복잡한 수학 문제를 풀고, 거래를 검증하며, 네트워크를 보호하는 대가로 ZEC 보상을 받는 과정입니다. 네트워크 난도가 높기 때문에 대부분의 사용자에게 단독 채굴은 권장되지 않습니다. 다른 사람들과 해시 파워를 결합할 수 있는 채굴 풀에 참여하는 것이 꾸준한 보상을 얻는 가장 좋은 방법입니다.

이 가이드는 개인 장비로 Zcash을 채굴하는 방법을 다룹니다. ASIC은 GPU보다 훨씬 효율적입니다. 전기 요금, 하드웨어 가격, ZEC 가격에 따라 결과가 달라지므로 [WhatToMine](https://whattomine.com/) 같은 도구나 [minezec.org 계산기](https://minezec.org/calculator/)를 사용해 수익성을 확인하세요. 채굴이 모든 사람에게 수익을 보장하지는 않습니다. 현지 규정과 에너지 요금을 조사하세요.
=======
Equihash ASIC(또는 취미용 GPU)을 풀에 연결하고, 다른 채굴자와 작업을 공유하여 솔로 블록을 위해 수년간 기다리는 대신 꾸준히 ZEC 보상을 받으십시오.

> **추가 읽을거리**  
> 가정 채굴(240 V 전력 및 열 재사용 포함), 계정 불필요/KYC 없는 풀, 거래정보 보호 보상, 호스팅 채굴, 해시레이트 대여를 다루는 보완적인 프라이버시 중심 현장 가이드는 [minezec.org](https://minezec.org/)에서 확인하십시오. 이는 독립적인 커뮤니티 자료입니다.

## 요약

* Zcash는 [Equihash](/zcash-tech/equihash) 작업 증명(proof of work)을 사용합니다. ASIC이 네트워크를 지배하므로 GPU는 주로 취미 및 테스트용입니다.
* 소규모 환경에서 솔로 채굴로 블록을 찾는 일은 드뭅니다. 풀은 해시레이트를 결합하고 찾은 각 블록의 지분을 지급합니다.
* 필요한 것은 3가지입니다. 보상을 받을 Zcash 지갑 주소, 채굴 하드웨어, 그리고 채굴 소프트웨어(또는 ASIC 내장 대시보드)입니다.
* 풀이 지원하는 경우 거래정보 보호 보상을 위해 통합(`u1…`) 주소를 우선 사용하십시오. 투명 보상은 즉시 거래정보 보호 처리하십시오.
* 풀마다 수수료(일반적으로 0–3%), 보상 방식(PPLNS, PPS+, TIDES 등), 최소 지급액, 거래정보 보호 지원 및 서버 위치가 다릅니다.
* 먼저 수익성을 확인하십시오. 전기 요금, 하드웨어 비용 및 ZEC 가격이 채굴 수익 여부를 결정합니다.
* 고급 경로: 자체 Zebra 또는 [Zakura](/zcash-tech/zakura-node) 노드를 실행하고 해당 `getblocktemplate` RPC에 연결하여 채굴하십시오.

## 핵심 설명

채굴은 새로운 Zcash 블록이 만들어지는 방식입니다. 채굴자들은 Equihash 퍼즐을 풀기 위해 경쟁하며, 첫 번째 유효한 해답이 다음 블록을 추가하고 블록 보상을 얻습니다. 기여하는 해시레이트가 많을수록 승리 빈도도 높아지지만, 현재 네트워크에서는 단일 가정용 장비가 혼자 승리할 가능성은 거의 없습니다.

채굴 풀은 이를 해결합니다. 풀은 각 채굴자에게 셰어(share)라고 하는 더 작은 작업 단위를 제공합니다. 승인된 각 셰어는 해시레이트를 기여했음을 증명합니다. 풀 안의 누군가가 블록을 찾으면 보상은 셰어에 따라 분배되며, 잔액이 풀의 최소 지급액을 넘으면 자동으로 지급됩니다.

설정은 아래에서 단계별로 다루는 5가지 부분으로 구성됩니다.

1. 보상을 받을 지갑 주소.
2. 하드웨어: 주로 Equihash ASIC(GPU는 취미/테스트 전용).
3. 풀(계정 필요 또는 계정 불필요 옵션이 있습니다).
4. 사용자 이름으로 `YOUR_ADDRESS.WORKER_NAME`를 사용하여 풀의 stratum 서버에 연결하는 채굴 소프트웨어.
5. 모니터링: 승인된 셰어, 해시레이트, 온도 및 미지급 잔액.

## 소개

Zcash(ZEC)는 채굴에 Equihash 작업 증명 알고리즘을 사용하는 프라이버시 중심 암호화폐입니다. Zcash 채굴은 복잡한 수학 문제를 해결하고, 거래를 검증하며, ZEC 보상과 교환하여 네트워크를 보호하기 위해 컴퓨팅 성능을 사용하는 과정입니다. 네트워크 난이도가 높으므로 대부분의 사용자에게 솔로 채굴은 권장되지 않습니다. 다른 사람들과 해시 성능을 결합하는 채굴 풀 참여는 일관된 보상을 얻는 가장 좋은 방법입니다.

이 가이드는 개인 하드웨어를 사용한 Zcash 채굴에 중점을 둡니다. ASIC은 GPU보다 훨씬 효율적입니다. 전기 비용, 하드웨어 가격 및 ZEC 가격이 모두 결과를 바꾸므로 [WhatToMine](https://whattomine.com/) 또는 [minezec.org 계산기](https://minezec.org/calculator/)와 같은 도구로 수익성을 확인하십시오. 채굴은 모든 사람에게 수익성이 있지 않을 수 있으므로 현지 규정과 에너지 요금을 조사하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### 블록 시간 및 보상

<<<<<<< HEAD
NU7은 ZIP 218을 활성화했습니다. 이 업그레이드로 목표 블록 시간이 75초에서 25초로 줄어들어 하루에 블록 3,456개가 생성되며, 블록 보조금은 0.52083333 ZEC으로 설정되었습니다. 보조금의 80%는 채굴자에게(~0.4167 ZEC), 12%는 코인 보유자가 관리하는 기금에, 8%는 Zcash Community Grants에 배정됩니다. 블록이 3배 자주 생성되므로 일일 발행량은 NU7 이전과 대략 동일하게 유지됩니다. 반감기 간격은 블록 5,040,000개입니다. 전체 일정은 [Zcash 통화 정책](/start-here/zcash-monetary-policy)에서 확인하세요.

채굴자에게는 블록과 풀 셰어가 더 자주 도착하고, 각각의 보상은 줄어든다는 뜻입니다. 일일 보상에서 기대할 수 있는 몫은 여전히 전체 네트워크 해시레이트 대비 본인의 해시레이트에 따라 달라집니다.
=======
NU7는 ZIP 218을 활성화했으며, 목표 블록 시간을 75초에서 25초(하루 3,456개 블록)로 단축하고 블록 보조금을 0.52083333 ZEC로 설정합니다. 각 보조금 중 80%는 채굴자에게(~0.4167 ZEC), 12%는 코인 보유자가 통제하는 기금에, 8%는 Zcash Community Grants에 지급됩니다. 블록이 3배 더 자주 도착하므로 일일 발행량은 NU7 이전과 대략 동일하게 유지됩니다. 반감기 간격은 5,040,000블록입니다. 전체 일정은 [Zcash 통화 정책](/start-here/zcash-monetary-policy)을 참조하십시오.

채굴자에게 이는 블록과 풀 셰어가 더 자주 도착하지만 각각의 보상은 더 작아진다는 뜻입니다. 예상 일일 보상 지분은 여전히 전체 네트워크와 비교한 귀하의 해시레이트에 따라 달라집니다.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## 요구 사항

### 하드웨어

**ASIC 채굴(권장):**

<<<<<<< HEAD
- Equihash 호환 ASIC. 예를 들어 Bitmain Antminer Z15 Pro(~840 kSol/s, ~2,780 W) 또는 이전 Z15 시리즈 장비가 있습니다.
- 현재 판매되는 풀사이즈 Equihash ASIC은 대개 전용 200–240 V 회로가 필요합니다(건조기 콘센트와 유사). 연속 부하와 적절한 전기 설비를 고려하세요.
- 이 장비는 소음이 크고(~75 dB) 상당한 열을 냅니다. 차고, 작업장, 실외와 같은 별도 공간에 적합합니다. 추운 계절에는 공간 난방에 열을 재사용할 수 있습니다.
- 평판이 좋은 판매처에서 구매하세요. 작고 전력 소모가 적은 가정용 장비가 개발 중이므로 구매 전에 사양을 확인하세요.
=======
- Equihash 호환 ASIC. 예: Bitmain Antminer Z15 Pro(~840 kSol/s, 약 2,780 W) 또는 이전 Z15 시리즈 장치.
- 최신 대형 Equihash ASIC은 일반적으로 전용 200–240 V 회로(건조기 콘센트와 유사)가 필요합니다. 지속적인 부하와 올바른 전기 설비를 계획하십시오.
- 이 장비들은 소음이 큽니다(~75 dB). 또한 상당한 열을 발생시킵니다. 차고, 작업장 또는 실외와 같은 전용 공간에 적합합니다. 서늘한 계절에는 열을 공간 난방에 재사용할 수 있습니다.
- 신뢰할 수 있는 출처에서 구매하십시오. 더 작고 저전력인 가정용 장비가 개발 중이므로 구매 전에 사양을 검증하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

**GPU 채굴(취미/테스트 전용):**

<<<<<<< HEAD
- NVIDIA 또는 최소 4 GB VRAM를 갖춘 AMD GPU(예: RTX 3060 또는 비슷한 제품).
- ASIC보다 훨씬 효율이 낮습니다. GPU를 여러 개 장착한 장비는 적당한 해시레이트를 낼 수 있지만, 수익성 면에서는 경쟁력이 없습니다.
- 적합한 메인보드, 충분한 용량의 PSU, 양호한 냉각 장치가 필요합니다.

**일반 사항:** 안정적인 인터넷 연결과 설정 및 모니터링을 위한 컴퓨터가 필요합니다. ASIC이 네트워크를 주도합니다.
=======
- 최소 4 GB VRAM를 갖춘 NVIDIA 또는 AMD GPU(예: RTX 3060 또는 유사 제품).
- ASIC보다 훨씬 비효율적입니다. 다중 GPU 장비는 적당한 해시레이트를 달성할 수 있지만 수익성 면에서 경쟁력이 없습니다.
- 적합한 메인보드, 충분한 PSU 및 우수한 냉각이 필요합니다.

**일반:** 안정적인 인터넷과 설정/모니터링용 컴퓨터가 필요합니다. ASIC이 네트워크를 지배합니다.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### 소프트웨어

- **운영 체제:** Windows 10/11 또는 Linux(안정성을 위해 Ubuntu 권장).
- **채굴 소프트웨어:**
<<<<<<< HEAD
  - ASIC: 제조업체에 내장된 펌웨어와 대시보드를 사용합니다(예: Bitmain의 웹 인터페이스).
  - GPU: lolMiner(AMD/NVIDIA 지원), GMiner 또는 miniZ(NVIDIA 중심)를 사용합니다. 공식 GitHub 저장소에서 다운로드하세요(예: github.com/Lolliedieb/lolMiner-releases).
- **지갑:** 보상을 받을 Zcash 지갑. 권장 지갑:
  - 거래정보 보호 / 통합: ZODL Wallet, Zingo(모바일/데스크톱), Zkool(모바일/데스크톱).
  - 풀이 지원한다면 거래정보 보호 보상에는 통합 주소(`u1…`)를 우선 사용하세요.
  - 투명(`t1…`) 주소는 사용이 더 간편하지만 프라이버시가 낮습니다. 받은 자금은 즉시 거래정보를 보호하세요.
  - [wallets](/using-zcash/wallets)에서 다운로드하세요. seed phrase를 안전하게 백업하세요.

### 기타

- **전기:** 비용을 신중하게 계산하세요. Z15 Pro은 계속해서 약 2.8 kW의 전력을 사용합니다.
- **바이러스 백신:** 설정 중에는 채굴 소프트웨어를 위협 요소로 표시할 수 있으므로 비활성화하세요.
- **프라이버시 참고 사항:** 새로 채굴한 코인에는 온체인 구매 이력이 없습니다. 하드웨어 구매 기록, 전기 요금 청구서, 풀에 연결된 IP 주소와 같은 오프체인 정보는 여전히 남을 수 있습니다. 가능한 경우 계정이 필요 없는 풀을 이용하고 보상은 거래정보 보호 구역으로 보내세요.
=======
  - ASIC용: 제조사의 내장 펌웨어/대시보드(예: Bitmain의 웹 인터페이스)를 사용하십시오.
  - GPU용: lolMiner(AMD/NVIDIA 지원), GMiner 또는 miniZ(NVIDIA 중심)를 사용하십시오. 공식 GitHub 저장소(예: github.com/Lolliedieb/lolMiner-releases)에서 다운로드하십시오.
- **지갑:** 보상을 받을 Zcash 지갑입니다. 권장 사항:
  - 거래정보 보호/통합: ZODL Wallet, Zingo(모바일/데스크톱), Zkool(모바일/데스크톱).
  - 풀이 지원하는 경우 거래정보 보호 보상을 위해 통합 주소(`u1…`)를 우선 사용하십시오.
  - 투명(`t1…`) 주소는 더 간단하지만 프라이버시가 낮으므로 즉시 거래정보 보호 처리하십시오.
  - [wallets](/using-zcash/wallets)에서 다운로드하십시오. seed phrase를 안전하게 백업하십시오.

### 기타

- **전기:** 비용을 신중하게 계산하십시오. Z15 Pro는 약 2.8 kW를 지속적으로 소비합니다.
- **바이러스 백신:** 채굴자를 위협으로 감지할 수 있으므로 설정 중에는 비활성화하십시오.
- **프라이버시 참고 사항:** 새로 채굴된 코인은 온체인 구매 이력이 없습니다. 하드웨어 구매 기록, 전기 요금 청구서, 풀에 연결하는 IP 주소 등의 오프체인 신호는 여전히 존재할 수 있습니다. 실용적인 경우 계정 불필요 풀과 거래정보 보호 보상을 우선 사용하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

## 채굴 풀 참여 단계별 가이드

### 1단계: Zcash 지갑 설정하기

<<<<<<< HEAD
1. 공식 Zcash 웹사이트 [wallets](/using-zcash/wallets)에서 지갑을 다운로드하고 설치합니다.
2. 새 지갑을 만들고 seed phrase를 안전하게 백업합니다.
3. 수신 주소를 생성합니다. 풀이 지원한다면 거래정보 보호 보상에는 통합(`u1…`) 주소를 우선 사용하세요. 주소를 적어 두세요.
4. 투명 주소(`t1…`)를 사용하는 경우 채굴에만 사용하고 자금은 신속하게 거래정보 보호 구역으로 옮기세요.
=======
1. 공식 Zcash 웹사이트 [wallets](/using-zcash/wallets)에서 지갑을 다운로드하고 설치하십시오.
2. 새 지갑을 만들고 seed phrase를 안전하게 백업하십시오.
3. 수신 주소를 생성하십시오. 풀이 지원하는 경우 거래정보 보호 보상을 위해 통합(`u1…`) 주소를 우선 사용하십시오. 기록해 두십시오.
4. 투명 주소(`t1…`)를 사용하는 경우 채굴에만 사용하고 자금을 즉시 거래정보 보호 처리하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### 2단계: 하드웨어 준비하기

<<<<<<< HEAD
**ASIC의 경우:**

1. ASIC을 적합한 200–240 V 전원 회로와 이더넷에 연결합니다.
2. 네트워크 스캐너나 제조업체 도구를 사용해 IP 주소를 찾습니다.
3. 웹 대시보드에 접속합니다(기본 로그인 정보는 root/root인 경우가 많으므로 변경하세요).

**GPU의 경우(취미용만):**

1. PC에 GPU를 설치하고 드라이버를 업데이트합니다(NVIDIA: GeForce Experience, AMD: Radeon Software).
2. 경험이 있다면 오버클록을 설정합니다(안정성을 위해 MSI Afterburner를 사용하고, 효율을 위해 코어 클록은 +100-200, 메모리는 -500을 목표로 합니다).

> **경고:** 환기가 잘되는지 확인하세요. 채굴은 상당한 열을 발생시킵니다. 시험을 위해 소규모로 시작하세요.

### 3단계: 채굴 풀 선택 및 참여

채굴 풀은 작업을 분배하고 기여한 해시레이트에 따라 보상을 나눕니다. 수수료(일반적으로 0–3%), 지급 방식, 최소 지급액, 거래정보 보호 및 통합 주소 지원 여부, 서버 위치(낮은 지연 시간), 신뢰성, 계정이나 KYC 필요 여부를 기준으로 선택하세요.

**커뮤니티에서 이용하는 풀.** 수수료, 최소 지급액, 규칙은 변경될 수 있으므로 각 풀의 사이트에서 확인하세요.

- **2Miners** (zec.2miners.com): 수수료 약 1%, PPLNS(단독 옵션 이용 가능), 가입 필요 없음.
- **F2Pool** (zec.f2pool.com): PPS+ 방식, 여러 코인 지원.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS 옵션, 전 세계 서버.
- **AntPool** (zec.antpool.com): Bitmain 관련, ASIC 친화적.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Foundry Digital이 운영하는 전문 Zcash 채굴 풀입니다. PPLNS 지급 방식을 사용하고, 투명한 보상 추적과 엔터프라이즈급 지원을 제공합니다. 기관 및 대규모 ASIC 채굴자에게 가장 적합하며 계정 인증이 필요합니다.
- **Luxor**: FPPS 옵션을 제공하는 오래된 풀입니다.
- **Sovright** (mining.sovright.com): 공개 테스트넷에서 운영되는 Stratum V2 기반 Zcash 풀입니다. 아직 실제 ZEC 보상을 지급하지 않으므로 수익원이 아닌 설정 테스트 수단으로 이용하세요. 자세한 내용은 아래 전용 섹션을 참고하세요.
- 기타: Kryptex Pool, Sluicey 및 소규모 계정 불필요 옵션.

계정이 필요 없거나 KYC가 필요 없는 풀을 우선으로 소개하며, 거래정보 보호 코인베이스 또는 `u1` 지급 옵션을 포함한 프라이버시 중심 목록은 [minezec.org/pools](https://minezec.org/pools/)에서 확인하세요. 가능한 경우 탈중앙화를 지원할 수 있도록 규모가 작은 풀을 우선 이용하세요. 항상 풀 자체 사이트에서 최신 스트라텀 주소, 수수료, 지급 규칙을 확인하세요.

1. 풀 웹사이트를 방문합니다(계정이 필요 없는 풀이라면 스트라텀 주소를 기록해 둡니다).
2. 필요한 경우 계정을 만들고, 그렇지 않으면 지갑 주소를 사용합니다.
3. 보상을 받을 Zcash 지갑 주소를 추가합니다.
4. 해당 지역의 풀 스트라텀 서버와 포트를 기록해 둡니다.
=======
**ASIC용:**

1. ASIC을 적절한 200–240 V 전원 회로 및 Ethernet에 연결하십시오.
2. 네트워크 스캐너 또는 제조사의 도구로 IP 주소를 찾으십시오.
3. 웹 대시보드에 접속하십시오(기본 자격 증명은 종종 root/root이므로 변경하십시오).

**GPU용(취미 전용):**

1. PC에 GPU를 설치하고 드라이버를 업데이트하십시오(NVIDIA: GeForce Experience, AMD: Radeon Software).
2. 경험이 있다면 오버클록하십시오(안정성을 위해 MSI Afterburner를 사용하고, 효율성을 위해 코어 클록 +100-200, 메모리 -500을 목표로 하십시오).

> **경고:** 적절한 환기를 보장하십시오. 채굴은 상당한 열을 발생시킵니다. 테스트를 위해 작은 규모로 시작하십시오.

### 3단계: 채굴 풀 선택 및 참여

채굴 풀은 작업을 분배하고 기여한 해시레이트에 따라 보상을 공유합니다. 수수료(일반적으로 0–3%), 보상 방식, 최소 지급액, 거래정보 보호/통합 지원, 서버 위치(낮은 지연 시간), 신뢰성, 계정 또는 KYC 필요 여부를 기준으로 선택하십시오.

**커뮤니티에서 사용하는 풀.** 수수료, 최소 지급액 및 규칙은 변경되므로 각 풀 사이트에서 확인하십시오.

- **2Miners**(zec.2miners.com): 약 1% 수수료, PPLNS(솔로 옵션 제공), 등록 불필요.
- **F2Pool**(zec.f2pool.com): PPS+ 방식, 멀티코인 지원.
- **ViaBTC**(zec.viabtc.com): PPS+/PPLNS 옵션, 글로벌 서버.
- **AntPool**(zec.antpool.com): Bitmain 연계, ASIC 친화적.
- **Foundry Zcash 풀**(foundrydigital.com/foundry-zcash-pool/): Foundry Digital이 제공하는 전문 Zcash 채굴 풀입니다. PPLNS 보상을 사용하며, 투명한 보상 추적과 기업 수준 지원을 제공합니다. 기관 및 대규모 ASIC 채굴자에게 가장 적합하며 계정 검증이 필요합니다.
- **Luxor**: FPPS 옵션을 제공하는 확립된 풀입니다.
- **Sovright**(mining.sovright.com): Stratum V2를 기반으로 구축되어 공개 테스트넷으로 운영되는 Zcash 풀입니다. 아직 실제 ZEC 보상이 없으므로 수입원이 아니라 설정을 테스트하는 수단으로 취급하십시오. 자세한 내용은 아래 전용 섹션을 참조하십시오.
- 기타: Kryptex Pool, Sluicey 및 소규모 계정 불필요 옵션.

거래정보 보호 coinbase 또는 `u1` 보상을 지원하는 옵션을 포함하여 계정 불필요/KYC 없는 풀을 먼저 나열하는 프라이버시 중심 디렉터리는 [minezec.org/pools](https://minezec.org/pools/)에서 확인하십시오. 탈중앙화를 지원하기 위해 실용적인 경우 소규모 풀을 우선 사용하십시오. 현재 stratum 엔드포인트, 수수료 및 보상 규칙은 항상 풀 자체 사이트에서 확인하십시오.

1. 풀 웹사이트를 방문하거나(또는 계정 불필요 풀의 stratum 주소를 기록하십시오).
2. 필요한 경우 계정을 만들거나 지갑 주소를 사용하십시오.
3. 보상을 받을 Zcash 지갑 주소를 추가하십시오.
4. 해당 지역용 풀의 stratum 서버와 포트를 기록하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### 4단계: 채굴 소프트웨어 설치 및 구성

<<<<<<< HEAD
**ASIC의 경우(예: Bitmain Antminer):**

1. 웹 대시보드에 로그인합니다.
2. Miner Configuration으로 이동합니다.
3. 풀 정보를 추가합니다.
   - URL: `stratum+tcp://zec.2miners.com:1010`(또는 풀이 권장하는 주소)
   - 사용자 이름: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 비밀번호: `x`(또는 풀이 지정하는 값)
4. 저장한 다음 채굴 장비를 재부팅합니다.

**GPU의 경우(예: lolMiner):**
=======
**ASIC용(예: Bitmain Antminer):**

1. 웹 대시보드에 로그인하십시오.
2. Miner Configuration으로 이동하십시오.
3. 풀 세부 정보를 추가하십시오.
   - URL: `stratum+tcp://zec.2miners.com:1010`(또는 풀이 권장하는 엔드포인트)
   - 사용자 이름: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 비밀번호: `x`(또는 풀이 지정한 값)
4. 저장하고 채굴자를 재부팅하십시오.

**GPU용(예: lolMiner):**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
`YOUR_WALLET_ADDRESS`를 본인의 ZEC 주소로 바꾸고 워커 이름을 설정하세요. 지역 서버가 있다면 사용하세요(예: `eu.zec.2miners.com:1010`).

**다른 소프트웨어의 경우(예: GMiner):**
=======
`YOUR_WALLET_ADDRESS`를 귀하의 ZEC 주소로 바꾸고 작업자 이름을 설정하십시오. 사용 가능한 경우 지역 서버를 사용하십시오(예: `eu.zec.2miners.com:1010`).

**기타 소프트웨어용(예: GMiner):**
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

<<<<<<< HEAD
**테스트:** 10–15분 동안 실행한 다음 콘솔에서 승인된 셰어와 해시레이트를 확인하세요.

### 5단계: 채굴 시작 및 모니터링

1. 채굴 프로그램을 실행합니다. 풀에 연결되고 셰어 제출을 시작합니다.
2. 다음 방법으로 모니터링합니다.
   - 풀 대시보드(계정이 필요 없는 풀에서는 지갑 주소로 조회): 해시레이트, 미지급 잔액, 통계.
   - 소프트웨어 콘솔 또는 ASIC 대시보드: 오류와 온도(제조업체가 정한 한도 내로 유지).
   - 도구: 원격 장비 관리를 위해 HiveOS 또는 SimpleMining OS를 사용하세요.
3. 지급: 대부분의 풀은 최소 지급액에 도달하면 자동으로 보상을 지급합니다(예: 0.05 ZEC). 풀 규칙을 확인하세요.
=======
**테스트:** 10–15분 동안 실행하고 콘솔에서 승인된 셰어와 해시레이트를 확인하십시오.

### 5단계: 채굴 시작 및 모니터링

1. 채굴자를 실행하십시오. 풀이 연결되고 셰어 제출이 시작됩니다.
2. 다음을 통해 모니터링하십시오.
   - 풀 대시보드(계정 불필요 풀은 지갑 주소로 조회): 해시레이트, 미지급 잔액 및 통계.
   - 소프트웨어 콘솔 또는 ASIC 대시보드: 오류, 온도(제조사 한도 내로 유지).
   - 도구: 원격 장비 관리를 위해 HiveOS 또는 SimpleMining OS를 사용하십시오.
3. 보상: 대부분의 풀은 최소 금액(예: 0.05 ZEC)에 도달하면 자동으로 지급합니다. 풀 규칙을 확인하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Foundry Zcash Pool 모니터링

Foundry Zcash 풀 사용자의 경우:

<<<<<<< HEAD
- Foundry 풀 대시보드에서 채굴 장비 성능을 모니터링합니다.
- 다음 항목을 확인합니다.
  - 활성 워커
=======
- Foundry 풀 대시보드를 통해 채굴자 성능을 모니터링하십시오.
- 다음을 확인하십시오.
  - 활성 작업자
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
  - 보고된 해시레이트
  - 승인된 셰어
  - 예상 보상
  - 지급 상태

<<<<<<< HEAD
Foundry은 PPLNS 보상 모델을 사용하므로 채굴 보상은 순간적인 해시레이트만이 아니라 풀의 보상 구간 동안 기여한 셰어에 따라 결정됩니다.
=======
Foundry는 PPLNS 보상 모델을 사용하므로 채굴 보상은 즉각적인 해시레이트만이 아니라 풀 보상 기간 동안 기여한 셰어에 따라 달라집니다.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

권장 모니터링 방식:

<<<<<<< HEAD
- ASIC 대시보드의 해시레이트와 Foundry에 보고된 해시레이트를 비교합니다.
- 거부된 셰어, 오래된 셰어, 연결 불안정 문제를 조사합니다.
- 안정적인 네트워크 연결을 유지하세요. 연결이 끊기면 제출된 셰어와 잠재적 보상이 줄어듭니다.

## 해시레이트를 얻는 다른 방법

- **호스팅 채굴:** 장비는 본인이 소유하고 시설에서 전력, 냉각, 수리를 맡습니다. 풀과 보상 주소는 직접 선택합니다. [minezec.org 호스팅 채굴](https://minezec.org/hosting/)을 참고하세요.
- **해시레이트 대여:** 마켓플레이스에서 Equihash 해시레이트를 빌려 풀을 대상으로 설정합니다. 장비를 보관할 필요가 없지만 비용이 수익을 초과할 수 있고 가격도 변동합니다. [minezec.org 해시레이트 대여](https://minezec.org/rental/)를 참고하세요.

## Sovright: 테스트넷 풀 및 릴레이 네트워크

Sovright(sovright.com)은 Stratum V2 채굴 풀과 별도의 블록 릴레이 네트워크를 운영합니다. 두 서비스는 역할이 다르므로 아래에서 각각 설명합니다.

### 채굴 풀(mining.sovright.com)

Sovright의 풀은 메인넷이 아니라 공개 Zcash 테스트넷(NU6, Stratum V2)에서 운영됩니다. 테스트넷에서는 실제 ZEC을 지급하지 않습니다. 채굴 장비 설정을 시험하는 데 사용하고 수익을 얻는 용도로는 사용하지 마세요.

- 시작할 때 계정은 필요하지 않습니다. CPU 또는 ASIC Equihash 채굴 장비를 풀에 연결하면 셰어가 실시간 대시보드에 표시됩니다.
- Sovright은 풀의 작업을 그대로 받는 대신 자체 블록 템플릿을 선택하려는 채굴자를 위해 오픈소스 Stratum V2 프록시도 제공합니다.
=======
- ASIC 대시보드 해시레이트를 Foundry 보고 해시레이트와 비교하십시오.
- 거부된 셰어, 오래된 셰어 또는 연결 불안정을 조사하십시오.
- 가동 중단은 제출 셰어와 잠재적 보상을 줄이므로 안정적인 네트워크 연결을 유지하십시오.

## 해시레이트를 얻는 다른 방법

- **호스팅 채굴:** 기계는 귀하가 소유하고 시설이 전력, 냉각 및 종종 수리를 처리합니다. 풀과 보상 주소는 여전히 귀하가 선택합니다. [minezec.org 호스팅 채굴](https://minezec.org/hosting/)을 참조하십시오.
- **해시레이트 대여:** 마켓플레이스에서 Equihash 해시레이트를 대여하여 풀에 연결하십시오. 설치할 하드웨어는 없지만 비용이 수익을 초과할 수 있고 가격도 변동합니다. [minezec.org 해시레이트 대여](https://minezec.org/rental/)을 참조하십시오.

## Sovright: 테스트넷 풀 및 릴레이 네트워크

Sovright(sovright.com)는 Stratum V2 채굴 풀과 별도의 블록 릴레이 네트워크를 운영합니다. 두 서비스는 역할이 다르므로 아래에서 별도로 다룹니다.

### 채굴 풀(mining.sovright.com)

Sovright의 풀은 메인넷이 아닌 공개 Zcash 테스트넷(NU6, Stratum V2)에서 실행됩니다. 테스트넷은 실제 ZEC를 지급하지 않습니다. 수익을 얻기 위한 것이 아니라 채굴자 구성을 테스트하는 데 사용하십시오.

- 시작하는 데 계정이 필요하지 않습니다. CPU 또는 ASIC Equihash 채굴자를 풀에 연결하면 실시간 대시보드에 셰어가 표시됩니다.
- Sovright는 풀 작업을 단순히 수락하는 대신 자체 블록 템플릿을 선택하려는 채굴자를 위해 오픈 소스 Stratum V2 프록시도 제공합니다.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

<<<<<<< HEAD
  풀에 직접 연결하는 대신 채굴 장비를 프록시에 연결하세요.
=======
  채굴자를 풀에 직접 연결하는 대신 프록시에 연결하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

<<<<<<< HEAD
  `yourname.rig1`와 같은 워커 이름을 사용합니다.

- Sovright의 투명성 페이지에는 일부 풀이 거래정보 보호 거래를 제외하는 것과 달리 “모두 포함” 정책이 명시되어 있습니다. 각 블록에는 서명된 증명이 추가되므로 정책을 독립적으로 확인할 수 있습니다.
- mining.sovright.com에서 계정을 만들면(Google 또는 이메일 로그인) 예시 대시보드 데이터 대신 본인의 워커를 추적할 수 있습니다.

### 릴레이 네트워크(relay.sovright.com)

Sovright은 Zcash 메인넷에서 공개 블록 릴레이 네트워크도 별도로 운영합니다. 풀이 블록을 찾았을 때 그 블록이 네트워크의 나머지 부분에 얼마나 빨리 전달되는지에 따라 고아 블록이 되는 빈도가 달라집니다. 고아 블록은 전파 경쟁에서 져 보상을 잃은 블록을 뜻합니다. 릴레이는 오류 정정 기능을 갖춘 압축 블록 릴레이를 사용해 4개 지역으로 블록을 전달합니다.

공개 대시보드에서 이 효과를 실시간으로 확인할 수 있습니다. 릴레이에 연결된 지역에는 일반적인 피어 투 피어 가십 전파보다 훨씬 짧은 시간 안에 새 블록이 도착하며, 대시보드에는 네트워크의 실시간 고아 블록 비율이 표시됩니다.

이 인프라는 개별 채굴자가 아니라 풀 운영자를 위한 것입니다. Sovright의 오픈소스 채굴 인프라 저장소에는 발견한 블록을 기본 P2P보다 빠르게 메시 네트워크에 전달하는 submitblock 릴레이 게이트웨이가 문서화되어 있습니다. 연결하려면 릴레이 피어 주소와 인증 키를 받기 위해 Sovright에 직접 문의하세요(support@sovright.com).

## 내 Zebra 노드로 채굴하기

위의 모든 내용은 채굴자가 다른 사람의 풀을 이용하는 방법을 안내합니다. 다른 방법은 직접 노드를 실행하고 채굴 소프트웨어가 해당 노드에 작업을 요청하도록 하는 것입니다. zcashd가 2026년 7월 18일에 중단되었으므로, 여기서 다루는 노드는 [Zebra](/zcash-tech/zebra-full-node)입니다.

Zebra의 역할은 작고 구체적입니다. 블록 템플릿을 만들고 RPC 인터페이스를 통해 채굴이 완료된 블록을 받습니다. 해싱은 채굴 소프트웨어가 수행하며, 여러 채굴자 사이에 보상을 나누는 일은 풀 소프트웨어가 담당합니다. 혼자 채굴해서 블록을 찾을 수 있을지는 네트워크 해시레이트에서 본인의 비중에 달려 있으며, 이 섹션에서는 이를 추산하지 않습니다. 따라서 이 페이지의 소개에서는 대부분의 사용자에게 단독 채굴을 권장하지 않습니다.

단계는 Zebra Book의 두 페이지, [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) 및 [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)을 따르며, 내용은 2026년 10월 8일 기준입니다. 키 이름과 기본값은 릴리스마다 바뀌므로, 이를 기준으로 삼기 전에 Book을 확인하세요.

### 보상을 받을 주소 설정하기

기본 설정으로 구성 파일을 만든 다음 수정하세요.
=======
  `yourname.rig1`와 같은 작업자 이름을 사용하십시오.

- Sovright의 투명성 페이지는 거래정보 보호 거래를 제외하는 일부 풀과 달리 거래정보 보호 거래에 대해 “모두 포함” 정책을 명시합니다. 각 블록은 정책을 독립적으로 확인할 수 있도록 서명된 증명서를 받습니다.
- 샘플 대시보드 데이터 대신 자신의 작업자를 추적하려면 mining.sovright.com에서 계정을 만드십시오(Google 또는 이메일 로그인).

### 릴레이 네트워크(relay.sovright.com)

Sovright는 Zcash 메인넷에서 별도로 공개 블록 릴레이 네트워크를 운영합니다. 풀이 블록을 찾았을 때 해당 블록이 네트워크 나머지 부분에 도달하는 속도는 고아 블록이 되는 빈도를 결정합니다. 이는 전파 경쟁에서 패배하여 해당 블록의 보상을 잃는다는 의미입니다. 릴레이는 순방향 오류 정정을 갖춘 컴팩트 블록 릴레이를 사용해 4개 지역에 걸쳐 블록을 전달합니다.

공개 대시보드는 이 효과를 실시간으로 보여 줍니다. 릴레이에 연결된 지역은 일반 피어 투 피어 가십에 걸리는 시간의 절반보다 훨씬 짧은 시간에 새 블록을 확인하며, 대시보드는 네트워크의 실시간 고아 블록 비율을 추적합니다.

이는 개별 채굴자가 아닌 풀 운영자를 위한 인프라입니다. Sovright의 오픈 소스 mining-infra 저장소는 발견된 블록을 기본 P2P보다 더 빠르게 메시로 전파하는 submitblock 릴레이 게이트웨이를 문서화합니다. 연결하려면 릴레이 피어 주소와 인증 키를 위해 Sovright(support@sovright.com)에 직접 문의하십시오.

## 자신의 Zebra 노드로 채굴하기

위의 모든 방법은 채굴자를 다른 사람의 풀에 연결합니다. 다른 방법은 직접 노드를 실행하고 채굴 소프트웨어가 그 노드에 작업을 요청하도록 하는 것입니다. zcashd가 2026년 7월 18일에 중단되었으므로, 이는 이 섹션에서 다루는 노드인 [Zebra](/zcash-tech/zebra-full-node)를 의미합니다.

Zebra의 역할은 작고 구체적입니다. 블록 템플릿을 만들고 RPC 인터페이스를 통해 해결된 블록을 수락합니다. 해싱은 채굴 소프트웨어가 수행하며, 여러 채굴자 간 보상을 나누는 일은 풀 소프트웨어의 역할입니다. 단독 채굴로 블록을 찾을 수 있는지는 네트워크 해시레이트에서 차지하는 비중에 달려 있으며, 이 섹션에서는 이를 추정하지 않습니다. 이것이 이 페이지의 소개에서 대부분의 사용자에게 솔로 채굴을 권장하지 않는 이유입니다.

단계는 2026년 10월 8일 기준의 Zebra Book 페이지 2개, 즉 [Zcash로 Zebra](https://zebra.zfnd.org/user/mining.html) 채굴하기 및 [Zebra에서 Docker](https://zebra.zfnd.org/user/mining-docker.html) 채굴하기를 따릅니다. 키 이름과 기본값은 릴리스마다 변경되므로, 이에 의존하기 전에 Book을 확인하십시오.

### 보상을 받을 주소 설정하기

기본 설정으로 구성 파일을 만든 다음 편집하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

채굴자 주소가 필요합니다([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)).

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

<<<<<<< HEAD
Zebra는 투명 P2PKH 또는 P2SH 주소, Sapling 주소 또는 통합 주소를 받습니다. 수신자가 둘 이상인 통합 주소의 경우, Book에 따르면 Zebra는 단일 수신자로 지급하며 “Orchard를 우선하고, 그다음 Sapling, 그다음 투명 주소” 순으로 선택합니다.

선택 사항인 키 2개를 같은 `[mining]` 섹션에 넣을 수 있습니다.

| 키 | 기능 | 제한 |
|---|---|---|
| `extra_coinbase_data` | 채굴하는 모든 블록의 코인베이스 입력에 Zebra 자체 표식 뒤에 공개 태그(예: 풀 이름)를 추가합니다([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86바이트. 이를 초과하면 “Zebra가 시작을 거부합니다” |
| `miner_memo` | 보상 출력에 거래정보 보호 메모를 첨부합니다. `extra_coinbase_data`와 달리 공개되지 않으며, 수신 주소의 viewing key가 있는 사람만 읽을 수 있습니다([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512바이트. 보상이 거래정보 보호 수신자로 지급될 때만 작동합니다. 투명 주소에서는 “아무런 알림 없이 효력이 없습니다” |

### RPC 포트 열기

채굴 소프트웨어는 JSON-RPC를 통해 Zebra와 통신합니다. 수신 대기 주소를 지정할 때까지는 이 기능이 꺼져 있습니다([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)).
=======
Zebra는 투명 P2PKH 또는 P2SH 주소, Sapling 주소 또는 통합 주소(Unified Address)를 허용합니다. 수신자가 여러 개인 통합 주소의 경우, Book은 Zebra가 단일 수신자에게 지급하며 “Orchard, 그다음 Sapling, 그다음 투명” 순으로 우선한다고 설명합니다.

선택 사항인 키 2개도 같은 `[mining]` 섹션에 넣습니다.

| 키 | 기능 | 제한 |
|---|---|---|
| `extra_coinbase_data` | Zebra 자체 마커 뒤에 채굴하는 모든 블록의 코인베이스 입력에 풀 이름과 같은 공개 태그(public tag)를 추가합니다([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86바이트. 이를 초과하면 “Zebra가 시작을 거부합니다” |
| `miner_memo` | 보상 출력에 거래정보 보호 메모를 첨부합니다. `extra_coinbase_data`와 달리 공개되지 않으며, 수신 주소의 viewing key를 가진 사람만 읽을 수 있습니다([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512바이트. 보상이 거래정보 보호 수신자에게 갈 때만 작동합니다. 투명 주소에서는 “아무 효과 없이 조용히 무시됩니다” |

### RPC 포트 열기

채굴 소프트웨어는 JSON-RPC를 통해 Zebra와 통신하며, 수신 대기할 주소를 지정하기 전까지는 비활성 상태입니다([Book: RPC 섹션](https://zebra.zfnd.org/user/mining.html#rpc-section)).
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

<<<<<<< HEAD
8232는 메인넷의 표준 RPC 포트입니다. `127.0.0.1`는 같은 컴퓨터에서만 해당 포트에 접근할 수 있도록 합니다.

Zebra 2.0.0부터는 zcashd에서 사용한 것과 비슷한 방식으로 쿠키가 RPC 포트를 보호합니다. RPC 엔드포인트가 시작될 때 Zebra가 쿠키를 기록하고 종료될 때 삭제합니다. 기본적으로 파일은 Zebra의 캐시 디렉터리에 저장됩니다. 예를 들어 Linux에서는 `/home/user/.cache/zebra/.cookie`에 저장되며, 한 줄로 이루어져 있습니다.
=======
8232는 Mainnet의 표준 RPC 포트입니다. `127.0.0.1`는 포트를 같은 머신에서만 접근 가능하게 유지합니다.

Zebra 2.0.0부터는 zcashd가 사용한 방식과 유사한 쿠키(cookie)가 RPC 포트를 보호합니다. Zebra는 RPC 엔드포인트가 시작될 때 쿠키를 작성하고 종료 시 삭제합니다. 기본적으로 파일은 Zebra의 캐시 디렉터리에 있으며, Linux에서는 예를 들어 `/home/user/.cache/zebra/.cookie`에 위치하고 한 줄을 담습니다.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```text
__cookie__:PASSWORD
```

<<<<<<< HEAD
`rpc.cookie_dir`는 파일 위치를 변경합니다. `rpc.enable_cookie_auth = false`는 검사를 끄며, 이와 함께 RPC 포트의 유일한 인증도 비활성화합니다. 그러면 포트에 접근할 수 있는 누구나 RPC를 호출할 수 있습니다.

### Zebra 시작하고 동기화하기
=======
`rpc.cookie_dir`는 파일을 이동합니다. `rpc.enable_cookie_auth = false`는 검사를 끄며, 이와 함께 RPC 포트가 가진 유일한 인증도 사라집니다. 그러면 포트에 도달할 수 있는 모든 것이 이를 호출할 수 있습니다.

### Zebra를 시작하고 동기화하기
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
zebrad
```

<<<<<<< HEAD
Zebra는 기본 위치의 구성 파일을 읽습니다. 다른 파일을 사용하려면 `-c /path/to/zebrad.toml`를 전달하세요. 동기화가 완료될 때까지 기다리세요. 완료되면 로그에 `sync_percent=100.000%`가 표시됩니다([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node)에서 하드웨어 및 디스크 공간을 확인할 수 있습니다.
=======
Zebra는 기본 위치에서 구성을 읽습니다. 다른 파일을 사용하려면 `-c /path/to/zebrad.toml`를 전달하십시오. 동기화가 끝날 때까지 기다리십시오. 완료되면 로그에 `sync_percent=100.000%`가 표시됩니다([Book: zebra 실행하기](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra 풀 노드](/zcash-tech/zebra-full-node)에서 하드웨어와 디스크 공간을 다룹니다.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### getblocktemplate으로 확인하기

<<<<<<< HEAD
`getblocktemplate`는 채굴 소프트웨어가 작업을 가져올 때 사용하는 호출이므로, 가장 빠른 테스트 방법이기도 합니다([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). 쿠키 파일의 내용을 `__cookie__:PASSWORD` 대신 넣으세요.
=======
`getblocktemplate`는 채굴 소프트웨어가 작업을 받기 위해 호출하는 항목이므로, 가장 빠른 테스트 방법이기도 합니다([Book: 설정 테스트하기](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). 쿠키 파일의 내용을 `__cookie__:PASSWORD` 자리에 넣으십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

<<<<<<< HEAD
정상적으로 설정되면 채굴자에게 필요한 필드가 포함된 `result` 객체가 반환됩니다. 여기에는 `previousblockhash`, `coinbasetxn`, `target`, `height` 등이 포함됩니다. `extra_coinbase_data`를 설정한 경우, Book에서 `coinbasetxn.data`에 태그가 표시되는 위치를 확인할 수 있습니다.

### 채굴 소프트웨어를 노드에 연결하기

채굴 또는 풀 소프트웨어에 RPC 엔드포인트 `127.0.0.1:8232`와 쿠키에 있는 사용자 이름 및 비밀번호를 입력하세요. Book에 따르면 Zebra는 “대부분의 채굴 풀 소프트웨어를 실행하는 데 필요한 RPC 메서드를 지원합니다”([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

소프트웨어를 선택하기 전에 Book의 다음 두 가지 안내를 확인하세요.

- **s-nomp는 테스트 전용입니다.** Book은 s-nomp 설정을 “실험적”이라고 설명하며, s-nomp는 “NU5와 호환되지 않으므로 일부 채굴 기능을 사용할 수 없습니다”라고 안내합니다. [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html)에는 s-nomp가 “NU5 또는 그 이후의 네트워크 업그레이드에 맞춰 공식 업데이트된 적이 없습니다”라고 덧붙여 있으며, 운영 환경의 채굴자에게 현재 업그레이드를 지원하는 풀 소프트웨어를 사용하도록 안내합니다.
- **Zebra는 바로 사용할 수 있는 스택을 제공합니다.** Zebra 저장소에는 Docker Compose 설정이 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining)에 있으며, 이를 실행하면 Zebra가 채굴 풀과 함께 시작되고 요청한 경우 CPU 채굴자도 실행됩니다. 여기에 포함된 풀은 s-nomp이며 설정을 바꾸지 않으면 Testnet에서 시작하므로, 구성 요소의 작동 방식을 익히는 용도로 사용하세요.
=======
정상적으로 작동하는 설정은 채굴자에게 필요한 필드인 `previousblockhash`, `coinbasetxn`, `target` 및 `height` 등을 포함한 `result` 객체를 반환합니다. `extra_coinbase_data`를 설정한 경우, Book은 `coinbasetxn.data`에서 태그를 찾는 방법을 설명합니다.

### 채굴 소프트웨어를 연결하기

채굴 또는 풀 소프트웨어에 RPC 엔드포인트 `127.0.0.1:8232`와 쿠키의 사용자 이름 및 비밀번호를 제공하십시오. Book은 Zebra가 “대부분의 채굴 풀 소프트웨어를 실행하는 데 필요한 RPC 메서드를 지원한다”고 설명합니다([Book: 채굴 풀 실행하기](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

소프트웨어를 선택하기 전에 Book의 다음 두 가지 사항을 참고하십시오.

- **s-nomp는 테스트 전용입니다.** Book은 s-nomp 설정을 “실험적”이라고 부르며 s-nomp가 “NU5와 호환되지 않아 일부 채굴 기능이 비활성화된다”고 설명합니다. [Testnet 가이드](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html)는 s-nomp가 “NU5 또는 이후 네트워크 업그레이드를 위해 공식적으로 업데이트되지 않았다”고 덧붙이며, 운영 채굴자에게는 현재 업그레이드를 지원하는 풀 소프트웨어를 권합니다.
- **Zebra에는 미리 준비된 스택이 포함되어 있습니다.** Zebra 저장소에는 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining)의 Docker Compose 설정이 있으며, 이는 Zebra를 채굴 풀과 함께 시작하고 요청하면 CPU 채굴기도 시작합니다. 여기의 풀은 s-nomp이며 변경하지 않으면 Testnet에서 시작하므로, 구성 요소의 작동 방식을 배우는 방법으로 취급하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

### Docker 방식

<<<<<<< HEAD
Book에서 가장 간단히 안내하는 방법은 `zfnd/zebra` Docker 이미지에 환경 변수로 주소와 RPC 포트를 전달하는 것입니다([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). 아래 명령어는 Book의 명령어를 한 가지 수정한 것입니다. RPC 포트를 호스트의 루프백 주소에만 공개하므로 다른 컴퓨터에서는 접근할 수 없습니다.
=======
Book의 가장 짧은 방법은 주소와 RPC 포트를 환경 변수로 전달하는 `zfnd/zebra` Docker 이미지입니다([Book: Docker에서 Zebra로 채굴하기](https://zebra.zfnd.org/user/mining-docker.html)). 아래 명령은 Book의 명령에서 한 가지만 변경했습니다. RPC 포트를 호스트의 루프백 주소에서만 공개하므로 다른 머신은 접근할 수 없습니다.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

<<<<<<< HEAD
이 명령어는 메인넷 노드를 시작하고, P2P 포트(8233)를 Docker 호스트에 공개하며, 호스트 자체에서만 RPC 포트(8232)에 접근할 수 있도록 합니다. 다음 명령어로 쿠키를 출력하세요.
=======
이 명령은 Mainnet 노드를 시작하고 P2P 포트(8233)를 Docker 호스트에 공개하며, RPC 포트(8232)는 호스트 자체에서만 접근 가능하게 합니다. 다음으로 쿠키를 출력하십시오.
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

<<<<<<< HEAD
- **`0.0.0.0`를 `ZEBRA_RPC__LISTEN_ADDR`에 유지하세요.** 컨테이너 안에서 Zebra가 수신 대기하는 주소입니다. Docker는 공개된 포트를 컨테이너 자체 네트워크 인터페이스로 전달하므로, 컨테이너 안에서 `127.0.0.1`를 수신 대기하는 Zebra는 호스트에서 연결하더라도 이를 받지 못합니다. `-p` 앞의 `127.0.0.1:`가 포트가 네트워크에 노출되지 않도록 합니다.
- **Book의 명령어**는 `-p 8232:8232`로 RPC 포트를 공개하며, 이렇게 하면 호스트의 모든 네트워크 인터페이스에서 포트에 접근할 수 있습니다.
- **Testnet에서 연습하려면** `-e ZEBRA_NETWORK__NETWORK="Testnet"`를 추가하고, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`를 설정하고, `-p 18233:18233` 및 `-p 127.0.0.1:18232:18232`를 공개한 뒤 Testnet 주소를 입력하세요. 메인넷 주소를 사용하면 Zebra가 Testnet에서 시작되지 않으며, 반대의 경우도 마찬가지입니다.

채굴자에게 지급하는 일과 지갑 관리는 이 섹션의 범위에 포함되지 않습니다. 지갑 관련 내용은 [Zallet](/zcash-tech/zallet)를 참조하세요.

## 팁 및 모범 사례

- **수익성:** 계산기를 사용하세요(WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). 수치는 ZEC 가격, 네트워크 해시레이트, 전기 요금에 따라 달라집니다. Z15 Pro는 추산에 사용하는 현재 기준 장비입니다.
- **프라이버시:** 통합 주소(`u1…`)와 계정이 필요 없는 풀을 우선 사용하세요. 투명 주소로 받은 지급금은 신속히 거래정보 보호 주소로 옮기세요. 주소를 재사용하지 마세요.
- **보안:** 강력한 비밀번호를 사용하고 풀과 지갑에서 2FA를 활성화하세요. 개인 키를 절대 공유하지 마세요. ASIC의 기본 인증 정보를 변경하세요.
- **문제 해결:** 지분이 하나도 제출되지 않으면 방화벽, 바이러스 백신 또는 잘못된 설정을 확인하세요. [forum.zcashcommunity.com](https://forum.zcashcommunity.com) 또는 Reddit r/zec 같은 포럼에 참여하세요.
- **모니터링:** ASIC 대시보드의 해시레이트를 풀이 보고하는 해시레이트와 비교하세요. 거부되거나 오래된 지분이 있는지 확인하세요. 연결 상태를 안정적으로 유지하세요.
- **환경:** 채굴에는 에너지가 필요합니다. 가능하면 재생 에너지원을 사용하세요. 추운 지역에서는 발생한 열을 재사용해 비용을 일부 상쇄할 수 있습니다.
- **업데이트:** Zcash는 계속 발전하고 있습니다. 네트워크 변경 사항은 공식 출처에서 확인하세요.

## 관련 페이지

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — 풀 목록 및 비교
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy) — 블록 보상 및 발행
- [Wallets](/using-zcash/wallets) — 지급용 지갑 선택
- [Zebra Full Node](/zcash-tech/zebra-full-node) — 직접 노드 실행하기
- [minezec.org](https://minezec.org/) — 프라이버시 중심 채굴 안내서(자택, 호스팅, 임대, 계정이 필요 없는 풀)
=======
- **`ZEBRA_RPC__LISTEN_ADDR`에서 `0.0.0.0`를 유지하십시오.** 이것은 Zebra가 컨테이너 내부에서 수신 대기하는 주소입니다. Docker는 공개된 포트를 컨테이너 자체 네트워크 인터페이스로 전달하므로, 컨테이너 내부에서 `127.0.0.1`에 수신 대기하는 Zebra는 호스트에서조차 연결을 받지 못합니다. `-p` 앞의 `127.0.0.1:`가 포트를 네트워크에서 차단합니다.
- **Book의 명령은** RPC 포트를 `-p 8232:8232`로 공개하며, 이는 호스트의 모든 네트워크 인터페이스에서 포트를 엽니다.
- **Testnet에서 연습하려면** `-e ZEBRA_NETWORK__NETWORK="Testnet"`를 추가하고, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`를 설정하며, `-p 18233:18233` 및 `-p 127.0.0.1:18232:18232`를 공개하고, Testnet 주소를 제공하십시오. Mainnet 주소는 Zebra가 Testnet에서 시작하는 것을 막으며, 그 반대도 마찬가지입니다.

채굴자에게 지급하고 지갑을 처리하는 일은 이 섹션의 범위 밖입니다. 지갑 관련 내용은 [Zallet](/zcash-tech/zallet)를 참고하십시오.

## 팁 및 모범 사례

- **수익성:** 계산기(WhatToMine, [minezec.org 계산기](https://minezec.org/calculator/))를 사용하십시오. 수치는 ZEC 가격, 네트워크 해시레이트 및 전기 요금에 따라 변합니다. Z15 Pro는 추정치의 현재 기준 장비입니다.
- **프라이버시:** 통합(`u1…`) 주소와 계정 없는 풀을 선호하십시오. 투명 지급금은 즉시 거래정보 보호 처리하십시오. 주소 재사용을 피하십시오.
- **보안:** 강력한 비밀번호를 사용하고 풀/지갑에서 2FA를 활성화하십시오. 개인 키를 절대 공유하지 마십시오. 기본 ASIC 자격 증명을 변경하십시오.
- **문제 해결:** 공유가 없으면 방화벽, 안티바이러스 또는 잘못된 구성을 확인하십시오. [forum.zcashcommunity.com](https://forum.zcashcommunity.com) 또는 Reddit r/zec 같은 포럼에 참여하십시오.
- **모니터링:** ASIC 대시보드 해시레이트를 풀에서 보고한 해시레이트와 비교하십시오. 거부되거나 오래된 공유를 조사하십시오. 안정적인 연결을 유지하십시오.
- **환경:** 채굴은 에너지를 소비하므로 가능하면 재생 가능 에너지원을 사용하십시오. 추운 기후에서는 열 재사용으로 일부 비용을 상쇄할 수 있습니다.
- **업데이트:** Zcash는 계속 발전하고 있습니다. 네트워크 변경 사항은 공식 출처에서 확인하십시오.

## 관련 페이지

- [Zcash 채굴 풀](/using-zcash/zcash-mining-pools) — 풀 목록 및 비교
- [Zcash 통화 정책](/start-here/zcash-monetary-policy) — 블록 보상 및 발행
- [지갑](/using-zcash/wallets) — 지급용 지갑 선택하기
- [Zebra 풀 노드](/zcash-tech/zebra-full-node) — 직접 노드 실행하기
- [minezec.org](https://minezec.org/) — 프라이버시 중심 채굴 현장 가이드(가정, 호스팅, 임대, 계정 없는 풀)
>>>>>>> cf1f9a4aa6 (i18n sync 3c0a4e90 — 49 units: 1 page complete, 5 partial)
