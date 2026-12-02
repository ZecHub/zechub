<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Zcash 채굴 가이드: 개인 장비로 채굴 풀에 참여하기

Equihash ASIC(또는 취미용 GPU)을 풀에 연결해 다른 채굴자들과 작업을 나누고, 단독 블록을 얻으려고 몇 년씩 기다리는 대신 꾸준히 ZEC 보상을 받으세요.

> **더 읽어보기**  
> 가정용 채굴(240 V 전원 및 열 재사용 포함), 계정 없이 이용하거나 KYC가 필요 없는 풀, 거래정보 보호 보상, 호스팅 채굴, 해시레이트 임대를 다루는 보완적인 프라이버시 중심 현장 가이드는 [minezec.org](https://minezec.org/)에서 확인하세요. 독립적인 커뮤니티 자료입니다.

## 요약

* Zcash은 [Equihash](/zcash-tech/equihash) 작업 증명 방식을 사용합니다. 네트워크에서는 ASIC이 우세하므로 GPU는 주로 취미 및 테스트용입니다.
* 소규모 장비로 단독 채굴을 하면 블록을 찾는 경우가 드뭅니다. 풀은 해시레이트를 합산하고 찾은 각 블록의 보상을 나누어 지급합니다.
* 다음 3가지가 필요합니다. 보상을 받을 Zcash 지갑 주소, 채굴 장비, 채굴 소프트웨어(또는 ASIC에 내장된 대시보드).
* 풀이 지원하는 경우 거래정보 보호 보상에는 통합(`u1…`) 주소를 사용하세요. 투명 주소로 받은 보상은 신속히 거래정보 보호 주소로 옮기세요.
* 풀마다 수수료(일반적으로 0–3%), 보상 지급 방식(PPLNS, PPS+, TIDES 등), 최소 지급액, 거래정보 보호 지원 여부, 서버 위치가 다릅니다.
* 먼저 수익성을 확인하세요. 전기 요금, 장비 비용, ZEC 가격에 따라 채굴의 수익 여부가 결정됩니다.
* 고급 방법: 직접 Zebra 노드를 실행하고 해당 노드의 `getblocktemplate` RPC에 연결해 채굴합니다.

## 핵심 설명

채굴을 통해 새로운 Zcash 블록이 생성됩니다. 채굴자들은 Equihash 퍼즐을 풀기 위해 경쟁합니다. 유효한 해답을 가장 먼저 찾은 채굴자가 다음 블록을 추가하고 블록 보상을 받습니다. 기여하는 해시레이트가 높을수록 당첨 빈도가 높아지지만, 오늘날의 네트워크에서는 가정용 채굴 장비 한 대만으로 당첨될 가능성이 거의 없습니다.

채굴 풀은 이 문제를 해결합니다. 풀은 각 채굴자에게 셰어라고 하는 더 작은 작업 단위를 할당합니다. 승인된 셰어마다 해시레이트를 기여했다는 사실이 증명됩니다. 풀에 속한 누군가가 블록을 찾으면 셰어에 따라 보상을 나누며, 잔액이 풀의 최소 지급액을 넘으면 자동으로 지급됩니다.

설정은 다음 5가지 단계로 진행합니다.

1. 보상을 받을 지갑 주소.
2. 장비: 주로 Equihash ASIC(GPU는 취미 및 테스트용).
3. 풀(계정이 필요한 옵션과 필요 없는 옵션이 있습니다).
4. 풀의 스트라텀 서버에 연결된 채굴 소프트웨어. 사용자 이름으로 `YOUR_ADDRESS.WORKER_NAME`을 사용합니다.
5. 모니터링: 승인된 셰어, 해시레이트, 온도, 미지급 잔액.

## 소개

Zcash(ZEC)은 채굴에 Equihash 작업 증명 알고리즘을 사용하는 프라이버시 중심 암호화폐입니다. Zcash 채굴은 컴퓨팅 성능으로 복잡한 수학 문제를 풀고 거래를 검증하며 네트워크를 보호하는 작업으로, 그 대가로 ZEC 보상을 받습니다. 네트워크 난도가 높기 때문에 대부분의 사용자에게 단독 채굴은 권장되지 않습니다. 해시 파워를 다른 사람들과 합산할 수 있는 채굴 풀에 참여하는 것이 꾸준히 보상을 얻는 가장 좋은 방법입니다.

이 가이드는 개인 장비를 사용한 Zcash 채굴에 초점을 맞춥니다. ASIC은 GPU보다 훨씬 효율적입니다. 전기 요금, 장비 가격, ZEC 가격이 모두 결과에 영향을 주므로 [WhatToMine](https://whattomine.com/) 같은 도구나 [minezec.org 계산기](https://minezec.org/calculator/)로 수익성을 확인하세요. 채굴이 모두에게 수익성이 있는 것은 아닙니다. 현지 규정과 에너지 요금을 확인하세요.

### 블록 시간 및 보상

NU7은 ZIP 218을 활성화했습니다. 이에 따라 목표 블록 시간이 75초에서 25초로 단축되고(하루 3,456개 블록), 블록 보조금은 0.52083333 ZEC으로 설정되었습니다. 보조금 중 80%는 채굴자에게(~0.4167 ZEC), 12%는 코인 보유자가 관리하는 기금에, 8%는 Zcash Community Grants에 배정됩니다. 블록이 3배 더 자주 생성되므로 하루 발행량은 NU7 이전과 대략 동일하게 유지됩니다. 반감기 간격은 5,040,000개 블록입니다. 전체 일정을 보려면 [Zcash 통화 정책](/zcash-tech/zcash-monetary-policy)을 확인하세요.

채굴자에게는 블록과 풀 셰어가 더 자주 도착하고 각각의 보상은 작아진다는 의미입니다. 하루 보상 중 예상되는 몫은 여전히 전체 네트워크 대비 자신의 해시레이트에 따라 달라집니다.

## 요구 사항

### 하드웨어

**ASIC 채굴(권장):**

- Equihash 호환 ASIC. Bitmain Antminer Z15 Pro(~840 kSol/s, ~2,780 W) 또는 이전 Z15 시리즈 장비 등이 있습니다.
- 최신 풀사이즈 Equihash ASIC에는 일반적으로 전용 200–240 V 회로(건조기 콘센트와 유사)가 필요합니다. 지속 부하와 적절한 전기 설치를 고려하세요.
- 이 장비는 소음이 크고(~75 dB) 열을 상당히 많이 발생시킵니다. 차고, 작업실, 실외 등 별도의 공간에 두는 것이 적합합니다. 추운 계절에는 난방용으로 열을 재사용할 수 있습니다.
- 평판이 좋은 판매처에서 구매하세요. 소형 저전력 가정용 장비가 개발 중이므로 구매 전에 사양을 확인하세요.

**GPU 채굴(취미 및 테스트용만):**

- NVIDIA 또는 4 GB 이상의 VRAM를 탑재한 AMD GPU(예: RTX 3060 또는 유사한 제품).
- ASIC보다 효율이 훨씬 낮습니다. 여러 GPU를 장착한 장비에서 적당한 해시레이트를 낼 수는 있지만, 수익성 면에서 경쟁력이 없습니다.
- 적합한 마더보드, 충분한 용량의 PSU, 우수한 냉각 장치가 필요합니다.

**일반 사항:** 안정적인 인터넷과 설정 및 모니터링을 위한 컴퓨터가 필요합니다. 네트워크에서는 ASIC이 우세합니다.

### 소프트웨어

- **운영 체제:** Windows 10/11 또는 Linux(안정성을 위해 Ubuntu 권장).
- **채굴 소프트웨어:**
  - ASIC: 제조업체의 내장 펌웨어/대시보드를 사용합니다(예: Bitmain의 웹 인터페이스).
  - GPU: lolMiner(AMD/NVIDIA 지원), GMiner 또는 miniZ(NVIDIA 중심)를 사용합니다. 공식 GitHub 저장소에서 다운로드하세요(예: github.com/Lolliedieb/lolMiner-releases).
- **지갑:** 보상을 받을 Zcash 지갑이 필요합니다. 권장 지갑:
  - 거래정보 보호/통합: ZODL Wallet, Zingo(모바일/데스크톱), Zkool(모바일/데스크톱).
  - 풀이 지원하는 경우 거래정보 보호 보상에는 통합 주소(`u1…`)를 사용하세요.
  - 투명 주소(`t1…`)가 더 간단하지만 프라이버시가 낮습니다 — 신속히 거래정보 보호 주소로 옮기세요.
  - [wallets](/using-zcash/wallets)에서 다운로드하세요. seed phrase를 안전하게 백업하세요.

### 기타

- **전기:** 비용을 신중하게 계산하세요. Z15 Pro는 지속적으로 약 2.8 kW를 소비합니다.
- **바이러스 백신:** 채굴 프로그램을 위협으로 감지할 수 있으므로 설정 중에는 비활성화하세요.
- **프라이버시 참고 사항:** 새로 채굴한 코인에는 온체인 구매 이력이 없습니다. 오프체인 정보(장비 구매 기록, 전기 요금 청구서, 풀에 연결한 IP 주소)는 남을 수 있습니다. 가능하면 계정이 필요 없는 풀과 거래정보 보호 보상을 이용하세요.

## 채굴 풀 참여 단계별 가이드

### 1단계: Zcash 지갑 설정

1. Zcash 공식 웹사이트 [wallets](/using-zcash/wallets)에서 지갑을 다운로드하고 설치하세요.
2. 새 지갑을 만들고 seed phrase를 안전하게 백업하세요.
3. 수신 주소를 생성하세요. 풀이 지원한다면 거래정보 보호 보상에는 통합(`u1…`) 주소를 사용하세요. 주소를 적어 두세요.
4. 투명 주소(`t1…`)를 사용한다면 채굴에만 사용하고 자금을 신속히 거래정보 보호 주소로 옮기세요.

### 2단계: 하드웨어 준비

**ASIC의 경우:**

1. ASIC을 적합한 200–240 V 전원 회로와 이더넷에 연결하세요.
2. 네트워크 스캐너나 제조업체 도구를 사용해 ASIC의 IP 주소를 찾으세요.
3. 웹 대시보드에 접속하세요(기본 로그인 정보는 root/root인 경우가 많습니다. 변경하세요).

**GPU의 경우(취미용만):**

1. PC에 GPU를 설치하고 드라이버를 업데이트하세요(NVIDIA: GeForce Experience, AMD: Radeon Software).
2. 경험이 있다면 오버클록하세요(안정성을 위해 MSI Afterburner를 사용하고, 효율을 높이려면 코어 클록은 +100-200, 메모리는 -500을 목표로 하세요).

> **경고:** 환기가 잘되는지 확인하세요. 채굴은 상당한 열을 발생시킵니다. 작은 규모로 시작해 테스트하세요.

### 3단계: 채굴 풀 선택 및 참여

채굴 풀은 작업을 분배하고 기여한 해시레이트에 따라 보상을 나눕니다. 수수료(일반적으로 0–3%), 보상 지급 방식, 최소 지급액, 거래정보 보호/통합 지원 여부, 서버 위치(지연 시간 최소화), 신뢰성, 계정이나 KYC가 필요한지를 기준으로 선택하세요.

**커뮤니티에서 사용하는 풀.** 수수료, 최소 지급액, 규칙은 변경될 수 있으므로 각 풀의 사이트에서 확인하세요.

- **2Miners** (zec.2miners.com): 수수료 약 1%, PPLNS(단독 채굴 옵션 제공), 가입 불필요.
- **F2Pool** (zec.f2pool.com): PPS+ 방식, 여러 코인 지원.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS 옵션, 전 세계 서버.
- **AntPool** (zec.antpool.com): Bitmain 관련, ASIC 친화적.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Foundry Digital이 운영하는 전문 Zcash 채굴 풀입니다. PPLNS 방식으로 보상을 지급하고, 투명한 보상 추적과 엔터프라이즈급 지원을 제공합니다. 기관 및 대규모 ASIC 채굴자에게 가장 적합하며 계정 인증이 필요합니다.
- **Luxor**: FPPS 옵션을 제공하는 잘 알려진 풀입니다.
- **Sovright** (mining.sovright.com): Stratum V2 기반 Zcash 풀로 현재 공개 테스트넷에서 운영 중입니다. 실제 ZEC 보상은 아직 지급되지 않으므로 수익을 얻기 위한 곳이 아니라 설정을 테스트하는 용도로 이용하세요. 자세한 내용은 아래의 해당 섹션을 참조하세요.
- 그 외: Kryptex Pool, Sluicey 및 소규모 계정 불필요 옵션.

계정이 필요 없거나 KYC가 필요 없는 풀을 먼저 소개하는 프라이버시 중심 디렉터리(거래정보 보호 코인베이스 또는 `u1` 보상을 제공하는 옵션 포함)는 [minezec.org/pools](https://minezec.org/pools/)에서 확인하세요. 가능하다면 탈중앙화를 지원하기 위해 규모가 작은 풀을 선택하세요. 현재의 스트라텀 엔드포인트, 수수료, 보상 지급 규칙은 항상 풀 자체 사이트에서 확인하세요.

1. 풀 웹사이트를 방문하세요(계정이 필요 없는 풀이라면 스트라텀 주소를 적어 두세요).
2. 필요한 경우 계정을 만들고, 그렇지 않으면 지갑 주소를 사용하세요.
3. 보상을 받을 Zcash 지갑 주소를 등록하세요.
4. 자신의 지역에 해당하는 풀의 스트라텀 서버와 포트를 확인하세요.

### 4단계: 채굴 소프트웨어 설치 및 설정

**ASIC의 경우(예: Bitmain Antminer):**

1. 웹 대시보드에 로그인하세요.
2. Miner Configuration으로 이동하세요.
3. 풀 정보를 추가하세요.
   - URL: `stratum+tcp://zec.2miners.com:1010`(또는 풀이 권장하는 엔드포인트)
   - 사용자 이름: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 비밀번호: `x`(또는 풀이 지정한 값)
4. 채굴기를 저장하고 재부팅하세요.

**GPU의 경우(예: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

`YOUR_WALLET_ADDRESS`을 ZEC 주소로 바꾸고 작업자 이름을 설정하세요. 가능하면 지역 서버를 사용하세요(예: `eu.zec.2miners.com:1010`).

**다른 소프트웨어의 경우(예: GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**테스트:** 10–15분 동안 실행하고 콘솔에서 승인된 셰어와 해시레이트를 확인하세요.

### 5단계: 채굴 시작 및 모니터링

1. 채굴 프로그램을 실행하세요. 풀에 연결되어 셰어 제출을 시작합니다.
2. 다음 방법으로 모니터링하세요.
   - 풀 대시보드(계정이 필요 없는 풀의 경우 지갑 주소로 조회): 해시레이트, 미지급 잔액, 통계.
   - 소프트웨어 콘솔 또는 ASIC 대시보드: 오류, 온도(제조업체가 정한 한도 이내로 유지).
   - 도구: 원격 장비 관리를 위해 HiveOS 또는 SimpleMining OS를 사용하세요.
3. 보상 지급: 대부분의 풀은 최소 지급액(예: 0.05 ZEC)에 도달하면 자동으로 지급합니다. 풀의 규칙을 확인하세요.

### Foundry Zcash Pool 모니터링

Foundry Zcash Pool 사용자의 경우:

- Foundry 풀 대시보드에서 채굴기 성능을 모니터링하세요.
- 다음 항목을 확인하세요.
  - 활성 작업자
  - 보고된 해시레이트
  - 승인된 셰어
  - 예상 보상
  - 보상 지급 상태

Foundry은 PPLNS 보상 모델을 사용하므로 채굴 보상은 순간적인 해시레이트만이 아니라 풀의 보상 산정 기간 동안 기여한 셰어에 따라 결정됩니다.

권장 모니터링 방법:

- ASIC 대시보드의 해시레이트와 Foundry에 보고된 해시레이트를 비교하세요.
- 거부된 셰어, 오래된 셰어 또는 연결 불안정 문제를 조사하세요.
- 안정적인 네트워크 연결을 유지하세요. 연결이 중단되면 제출한 셰어와 예상 보상이 줄어듭니다.

## 해시레이트를 얻는 다른 방법

- **호스팅 채굴:** 장비는 본인이 소유하고 시설에서 전원, 냉각, 수리를 주로 담당합니다. 풀과 보상 주소는 직접 선택합니다. [minezec.org hosted mining](https://minezec.org/hosting/)을 참조하세요.
- **해시레이트 임대:** 마켓플레이스에서 Equihash 해시레이트를 임대해 풀에 연결하세요. 장비를 둘 공간은 필요 없지만 비용이 수익을 초과할 수 있으며 가격은 변동합니다. [minezec.org hashrate rental](https://minezec.org/rental/)을 참조하세요.

## Sovright: 테스트넷 풀 및 릴레이 네트워크

Sovright(sovright.com)은 Stratum V2 채굴 풀과 별도의 블록 릴레이 네트워크를 운영합니다. 두 서비스의 역할은 다르므로 아래에서 각각 설명합니다.

### 채굴 풀(mining.sovright.com)

Sovright의 풀은 메인넷이 아닌 공개 Zcash 테스트넷(NU6, Stratum V2)에서 운영됩니다. 테스트넷에서는 실제 ZEC을 지급하지 않습니다. 수익을 얻는 용도가 아니라 채굴기 설정을 테스트하는 데 사용하세요.

- 시작하는 데 계정이 필요하지 않습니다. CPU 또는 ASIC Equihash 채굴기를 풀에 연결하면 실시간 대시보드에 셰어가 표시됩니다.
- Sovright은 풀의 작업만 받는 대신 직접 블록 템플릿을 선택하려는 채굴자를 위해 오픈소스 Stratum V2 프록시도 공개합니다.

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  채굴기를 풀에 직접 연결하는 대신 프록시에 연결하세요.

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  `yourname.rig1`와 같은 작업자 이름을 사용합니다.

- Sovright의 투명성 페이지에 따르면 거래정보 보호 거래를 걸러내는 일부 풀과 달리 “모두 포함” 정책을 적용합니다. 각 블록에 서명된 증명서를 추가하므로 해당 정책을 독립적으로 확인할 수 있습니다.
- mining.sovright.com에서 계정을 만드세요(Google 또는 이메일 로그인). 그러면 예시 대시보드 데이터 대신 자신의 작업자를 추적할 수 있습니다.

### 릴레이 네트워크(relay.sovright.com)

Sovright은 Zcash 메인넷에서 공개 블록 릴레이 네트워크도 운영합니다. 풀이 블록을 찾으면 해당 블록이 네트워크의 나머지 부분에 얼마나 빨리 도착하는지에 따라 고아 블록이 되는 빈도가 달라집니다. 고아 블록은 전파 경쟁에서 져서 보상을 받지 못하는 블록입니다. 릴레이는 오류 정정 기능이 있는 컴팩트 블록 릴레이를 사용해 4개 지역으로 블록을 전달합니다.

공개 대시보드에서 실시간 효과를 확인할 수 있습니다. 릴레이에 연결된 지역에서는 일반 피어 투 피어 가십보다 훨씬 짧은 시간 안에 새 블록이 도착하며, 대시보드에는 네트워크의 실시간 고아 블록 비율이 표시됩니다.

이는 풀 운영자를 위한 인프라이지 개별 채굴자를 위한 것이 아닙니다. Sovright의 오픈소스 mining-infra 저장소에는 자체 P2P보다 빠르게 발견된 블록을 메시로 전달하는 submitblock 릴레이 게이트웨이가 설명되어 있습니다. 연결하려면 Sovright에게 직접 문의해 릴레이 피어 주소와 인증 키를 받으세요(support@sovright.com).

## 내 Zebra 노드에서 채굴하기

위의 모든 방법은 채굴자가 다른 사람의 풀을 사용하도록 합니다. 다른 방법은 직접 노드를 운영하고 채굴 소프트웨어가 노드에 작업을 요청하게 하는 것입니다. zcashd이 2026년 7월 18일에 중단되었으므로, 여기서 다루는 노드는 [Zebra](/zcash-tech/zebra-full-node)입니다.

Zebra의 역할은 작고 명확합니다. 블록 템플릿을 만들고 RPC 인터페이스를 통해 해결된 블록을 받습니다. 해시 계산은 채굴 소프트웨어가 수행하며, 여러 채굴자 사이에 보상을 나누는 일은 풀 소프트웨어가 담당합니다. 혼자 채굴해서 블록을 찾을 수 있는지는 네트워크 해시레이트에서 차지하는 비중에 달려 있습니다. 이 절에서는 그 비중을 추정하지 않습니다. 따라서 이 페이지의 서론에서는 대부분의 사용자에게 단독 채굴을 권장하지 않습니다.

이 단계는 2026년 10월 8일 기준으로 Zebra Book의 두 페이지, [채굴Zcash(Mining)과 Zebra](https://zebra.zfnd.org/user/mining.html)를 사용한 [채굴Zebra(Mining with Docker](https://zebra.zfnd.org/user/mining-docker.html))을 따릅니다. 릴리스마다 키 이름과 기본값이 바뀌므로, 이를 기준으로 삼기 전에 Book을 확인하세요.

### 보상을 받을 주소 설정하기

기본 설정으로 구성 파일을 만든 다음 수정하세요.

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

채굴자 주소가 필요합니다([Book: 채굴자 주소](https://zebra.zfnd.org/user/mining.html#miner-address)).

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra는 투명 P2PKH 또는 P2SH 주소, Sapling 주소 또는 통합 주소를 받습니다. 수신자가 둘 이상인 통합 주소의 경우, Book에 따르면 Zebra는 단일 수신자에게 지급하며 “Orchard를 우선하고, 다음으로 Sapling, 그다음 투명 주소를 선택합니다”.

선택 사항인 키 2개를 같은 `[mining]` 섹션에 넣을 수 있습니다.

| 키 | 기능 | 제한 |
|---|---|---|
| `extra_coinbase_data` | 채굴하는 모든 블록의 코인베이스 입력에 풀 이름과 같은 공개 태그를 추가합니다. 이 태그는 Zebra 자체 마커 뒤에 붙습니다([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)). | 86바이트. 이를 초과하면 “Zebra가 시작을 거부합니다” |
| `miner_memo` | 보상 출력에 거래정보 보호 메모를 첨부합니다. `extra_coinbase_data`와 달리 공개되지 않으며, 수신 주소의 viewing key가 있는 사람만 읽을 수 있습니다([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)). | 512바이트. 보상이 거래정보 보호 수신자에게 지급될 때만 작동합니다. 투명 주소를 사용하면 “아무 알림 없이 적용되지 않습니다”. |

### RPC 포트 열기

채굴 소프트웨어는 JSON-RPC를 통해 Zebra와 통신합니다. 수신 대기 주소를 지정하기 전까지는 이 기능이 꺼져 있습니다([Book: RPC 섹션](https://zebra.zfnd.org/user/mining.html#rpc-section)).

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

Mainnet의 표준 RPC 포트는 8232입니다. `127.0.0.1`는 같은 컴퓨터에서만 포트에 연결할 수 있도록 합니다.

Zebra 2.0.0부터는 zcashd가 사용한 방식과 비슷한 쿠키로 RPC 포트를 보호합니다. RPC 엔드포인트가 시작되면 Zebra가 쿠키를 기록하고 종료 시 삭제합니다. 기본적으로 파일은 Zebra의 캐시 디렉터리에 저장됩니다. 예를 들어 Linux에서는 `/home/user/.cache/zebra/.cookie`에 저장되며, 파일에는 한 줄이 들어 있습니다.

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir`를 사용하면 파일 위치를 바꿀 수 있습니다. `rpc.enable_cookie_auth = false`을 사용하면 검사가 꺼지고, RPC 포트에 적용되는 유일한 인증도 함께 꺼집니다. 그러면 포트에 연결할 수 있는 누구나 RPC를 호출할 수 있습니다.

### Zebra 시작하고 동기화하기

```bash
zebrad
```

Zebra는 기본 위치에서 구성 파일을 읽습니다. 다른 파일을 사용하려면 `-c /path/to/zebrad.toml`을 전달하세요. 동기화가 끝날 때까지 기다립니다. 동기화가 완료되면 로그에 `sync_percent=100.000%`가 표시됩니다([Book: Zebra 실행하기](https://zebra.zfnd.org/user/mining.html#running-zebra)). 하드웨어와 디스크 공간은 [Zebra 풀 노드](/zcash-tech/zebra-full-node)에서 다룹니다.

### getblocktemplate로 확인하기

`getblocktemplate`는 채굴 소프트웨어가 작업을 받기 위해 호출하는 메서드이므로, 설정을 가장 빠르게 시험할 수 있는 방법이기도 합니다([Book: 설정 테스트하기](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). 쿠키 파일의 내용을 `__cookie__:PASSWORD` 대신 넣으세요.

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

설정이 제대로 작동하면 채굴자에게 필요한 필드가 포함된 `result` 객체가 반환됩니다. 여기에는 `previousblockhash`, `coinbasetxn`, `target`, `height` 등이 포함됩니다. `extra_coinbase_data`를 설정했다면 Book에서 `coinbasetxn.data` 안의 태그를 찾는 방법을 설명합니다.

### 채굴 소프트웨어 연결하기

채굴 소프트웨어나 풀 소프트웨어에 RPC 엔드포인트 `127.0.0.1:8232`와 쿠키에 있는 사용자 이름 및 비밀번호를 입력하세요. Book에 따르면 Zebra는 “대부분의 채굴 풀 소프트웨어를 실행하는 데 필요한 RPC 메서드를 지원합니다”([Book: 채굴 풀 운영하기](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

소프트웨어를 선택하기 전에 Book에 나온 다음 두 가지 사항을 확인하세요.

- **s-nomp는 테스트 전용입니다.** Book에서는 s-nomp 설정을 “실험적”이라고 설명하며, s-nomp는 “NU5와 호환되지 않아 일부 채굴 기능이 비활성화됩니다”라고 합니다. [Testnet 가이드](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html)에는 s-nomp가 “NU5 또는 이후 네트워크 업그레이드에 맞춰 공식 업데이트되지 않았습니다”라고 나와 있으며, 실제 운영을 위한 채굴에는 현재 업그레이드를 지원하는 풀 소프트웨어를 사용하도록 안내합니다.
- **Zebra는 바로 사용할 수 있는 스택을 제공합니다.** Zebra 저장소에는 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining)에 Docker Compose 설정이 있습니다. 이 설정은 Zebra와 채굴 풀을 함께 시작하고, 요청하면 CPU 채굴자도 시작합니다. 이 풀은 s-nomp이며, 변경하지 않으면 Testnet에서 시작합니다. 따라서 구성 요소들이 어떻게 작동하는지 익히는 용도로 사용하세요.

### Docker 방식

Book에서 가장 간단한 방법은 `zfnd/zebra` Docker 이미지에 환경 변수로 주소와 RPC 포트를 전달하는 것입니다([Book: Docker](https://zebra.zfnd.org/user/mining-docker.html)에서 Zebra로 채굴하기). 아래 명령은 Book의 명령을 한 가지 바꾼 것입니다. RPC 포트를 호스트의 루프백 주소에서만 공개해 다른 컴퓨터에서는 연결할 수 없게 합니다.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

이 명령은 Mainnet 노드를 시작하고, P2P 포트(8233)를 Docker 호스트에 공개하며, RPC 포트(8232)는 호스트 자체에서만 연결할 수 있게 합니다. 다음 명령으로 쿠키를 출력하세요.

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **`0.0.0.0`는 `ZEBRA_RPC__LISTEN_ADDR`로 유지하세요.** 컨테이너 내부에서 Zebra가 수신 대기하는 주소입니다. Docker는 공개된 포트를 컨테이너 자체의 네트워크 인터페이스로 전달합니다. 따라서 컨테이너 내부에서 Zebra가 `127.0.0.1`에서 수신 대기하면 호스트에서 연결해도 연결을 받지 못합니다. `-p` 앞에 있는 `127.0.0.1:`가 포트의 네트워크 공개를 막습니다.
- **Book의 명령**은 `-p 8232:8232`로 RPC 포트를 공개하므로 호스트의 모든 네트워크 인터페이스에서 포트가 열립니다.
- **Testnet에서 연습하려면** `-e ZEBRA_NETWORK__NETWORK="Testnet"`를 추가하고, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`를 설정하고, `-p 18233:18233` 및 `-p 127.0.0.1:18232:18232`을 공개한 다음 Testnet 주소를 입력하세요. Mainnet 주소를 사용하면 Zebra가 Testnet에서 시작되지 않으며, 반대의 경우도 마찬가지입니다.

채굴자에게 지급하는 일과 지갑 관리는 이 절의 범위에 포함되지 않습니다. 지갑 관련 내용은 [Zallet](/zcash-tech/zallet)을 참조하세요.

## 팁과 모범 사례

- **수익성:** 계산기(WhatToMine, [minezec.org 계산기](https://minezec.org/calculator/))를 사용하세요. 수치는 ZEC 가격, 네트워크 해시레이트, 전기 요금에 따라 달라집니다. 추정에 사용하는 현재 기준 장비는 Z15 Pro입니다.
- **프라이버시:** 통합(`u1…`) 주소와 계정이 필요 없는 풀을 선호하세요. 투명 주소로 지급받았다면 즉시 거래정보 보호 방식으로 옮기세요. 주소를 재사용하지 마세요.
- **보안:** 강력한 비밀번호를 사용하고 풀과 지갑에서 2FA를 활성화하세요. 프라이빗 키를 절대 공유하지 마세요. ASIC의 기본 자격 증명을 변경하세요.
- **문제 해결:** 지분 제출이 없으면 방화벽, 바이러스 백신 또는 잘못된 구성 설정을 확인하세요. [forum.zcashcommunity.com](https://forum.zcashcommunity.com)이나 Reddit r/zec 같은 포럼에 참여하세요.
- **모니터링:** ASIC 대시보드의 해시레이트를 풀이 보고하는 해시레이트와 비교하세요. 거부되었거나 오래된 지분 제출이 있는지 확인하세요. 연결 상태를 안정적으로 유지하세요.
- **환경:** 채굴에는 에너지가 많이 듭니다. 가능하면 재생 에너지를 사용하세요. 추운 지역에서는 열을 재사용해 비용을 일부 상쇄할 수 있습니다.
- **업데이트:** Zcash는 계속 발전하고 있습니다. 네트워크 변경 사항은 공식 출처에서 확인하세요.

## 관련 페이지

- [Zcash 채굴 풀](/using-zcash/zcash-mining-pools) — 풀 목록과 비교
- [Zcash 통화 정책](/zcash-tech/zcash-monetary-policy) — 블록 보상과 발행
- [지갑](/using-zcash/wallets) — 지급받을 지갑 선택
- [Zebra 풀 노드](/zcash-tech/zebra-full-node) — 직접 노드 운영하기
- [minezec.org](https://minezec.org/) — 프라이버시 중심 채굴 안내서(가정용, 호스팅, 임대, 계정이 필요 없는 풀)
