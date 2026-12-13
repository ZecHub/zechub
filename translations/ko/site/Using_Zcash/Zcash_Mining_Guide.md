<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 채굴 안내서: 개인 장비로 채굴 풀에 참여하기

Equihash ASIC(주문형 반도체)이나 취미용 GPU(그래픽 처리 장치)를 채굴 풀에 연결해 다른 채굴자와 작업을 나누고, 솔로 블록을 몇 년씩 기다리는 대신 꾸준히 ZEC 보상을 받으세요.

> **더 읽어보기**  
> 가정용 채굴(240V 전원과 폐열 재활용 포함), 계정 없이 이용할 수 있고 KYC가 필요 없는 풀, 거래정보 보호 방식 보상 지급, 호스팅 채굴, 해시레이트 임대 등을 다루는 보완적인 프라이버시 중심 현장 안내서는 [minezec.org](https://minezec.org/)에서 확인하세요. 독립적인 커뮤니티 자료입니다.

## 요약

* Zcash은 [Equihash](/zcash-tech/equihash) 작업 증명(proof of work) 방식을 사용합니다. ASIC이 네트워크를 주도하므로 GPU는 주로 취미 활동이나 테스트에 사용됩니다.
* 소규모 장비로 솔로 채굴을 하면 블록을 찾는 경우가 드뭅니다. 채굴 풀은 해시레이트를 합쳐 블록을 찾을 때마다 각 참여자에게 보상을 나눠 줍니다.
* 필요한 것은 3가지입니다. 보상을 받을 Zcash 지갑 주소, 채굴 장비, 채굴 소프트웨어(또는 ASIC에 내장된 대시보드)입니다.
* 풀이 지원한다면 거래정보 보호 방식으로 보상을 받을 수 있도록 통합 주소(`u1…`)를 우선 사용하세요. 투명 방식으로 받은 보상은 신속히 거래정보 보호 방식으로 전환하세요.
* 풀마다 수수료(일반적으로 0–3%), 지급 방식(PPLNS, PPS+, TIDES 등), 최소 지급액, 거래정보 보호 지원 여부, 서버 위치가 다릅니다.
* 먼저 수익성을 확인하세요. 전기 요금, 장비 비용, ZEC 가격에 따라 채굴이 수익을 낼 수 있는지가 결정됩니다.
* 고급 사용자는 직접 Zebra 노드를 운영하고 해당 노드의 `getblocktemplate` RPC에 연결해 채굴할 수 있습니다.

## 핵심 설명

채굴은 새로운 Zcash 블록을 생성하는 과정입니다. 채굴자들은 Equihash 퍼즐을 풀기 위해 경쟁합니다. 가장 먼저 유효한 해답을 찾은 채굴자가 다음 블록을 추가하고 블록 보상을 받습니다. 해시레이트를 더 많이 제공할수록 당첨 가능성은 높아지지만, 오늘날의 네트워크에서는 가정용 장비 하나만으로 블록을 찾는 일이 거의 없습니다.

채굴 풀은 이 문제를 해결해 줍니다. 풀은 각 채굴자에게 공유(share)라고 하는 더 작은 작업 단위를 배분합니다. 승인된 공유 하나하나가 해시레이트를 제공했다는 증거가 됩니다. 풀 참여자 중 누구든 블록을 찾으면 공유 기여도에 따라 보상을 나누며, 잔액이 풀의 최소 지급액을 넘으면 자동으로 지급합니다.

아래에서 단계별로 다룰 설정은 5가지 요소로 이루어집니다.

1. 보상을 받을 지갑 주소.
2. 장비: 주로 Equihash ASIC(GPU는 취미 활동이나 테스트용으로만 사용).
3. 풀(계정이 필요한 방식과 계정이 필요 없는 방식이 있습니다).
4. 풀의 Stratum 서버에 연결하는 채굴 소프트웨어. 사용자 이름에는 `YOUR_ADDRESS.WORKER_NAME`을 사용합니다.
5. 모니터링: 승인된 공유, 해시레이트, 온도, 미지급 잔액.

## 소개

Zcash(ZEC)는 채굴에 Equihash 작업 증명 알고리즘을 사용하는 프라이버시 중심 암호화폐입니다. Zcash 채굴은 컴퓨팅 성능으로 복잡한 수학 문제를 풀고 거래를 검증하며 네트워크를 보호하는 대가로 ZEC 보상을 받는 과정입니다. 네트워크 난도가 높기 때문에 대부분의 사용자에게 솔로 채굴은 권장되지 않습니다. 채굴 풀에 참여해 다른 사람들과 해시 파워를 합치는 것이 꾸준히 보상을 받는 가장 좋은 방법입니다.

이 안내서는 개인 장비를 사용해 Zcash을 채굴하는 방법을 다룹니다. ASIC은 GPU보다 훨씬 효율적입니다. 전기 요금, 장비 가격, ZEC 가격에 따라 결과가 달라지므로 [WhatToMine](https://whattomine.com/) 같은 도구나 [minezec.org 계산기](https://minezec.org/calculator/)를 사용해 수익성을 확인하세요. 모든 사람에게 채굴이 수익성이 있는 것은 아닙니다. 현지 규정과 전기 요금을 확인하세요.

### 블록 시간과 보상

NU7에서 ZIP 218을 활성화하면서 목표 블록 시간이 75초에서 25초로 단축되었고(하루 3,456개 블록), 블록 보조금은 0.52083333 ZEC으로 정해졌습니다. 보조금의 80%는 채굴자(~0.4167 ZEC)에게, 12%는 코인 보유자가 통제하는 기금에, 8%는 Zcash Community Grants에 배정됩니다. 블록이 3배 자주 생성되므로 일일 발행량은 NU7 이전과 대략 동일하게 유지됩니다. 반감기 간격은 5,040,000개 블록입니다. 전체 일정을 보려면 [Zcash 통화 정책](/zcash-tech/zcash-monetary-policy)을 참조하세요.

채굴자 입장에서는 블록과 풀 공유가 더 자주 도착하지만, 각각의 보상은 더 작아집니다. 일일 보상에서 예상되는 본인의 몫은 여전히 전체 네트워크 대비 본인의 해시레이트에 따라 달라집니다.

## 요구 사항

### 하드웨어

**ASIC 채굴(권장):**

- Equihash과 호환되는 ASIC. 예를 들어 Bitmain Antminer Z15 Pro(~840 kSol/s, ~2,780W) 또는 이전 세대 Z15 시리즈 장비가 있습니다.
- 현재 판매되는 풀사이즈 Equihash ASIC은 대개 전용 200–240V 전기 회로가 필요합니다(건조기 콘센트와 비슷합니다). 지속적인 부하와 적절한 전기 설비를 고려하세요.
- 장비는 소음이 크고(~75dB) 상당한 열을 발생시킵니다. 차고, 작업장, 야외처럼 별도로 마련한 공간에 적합합니다. 기온이 낮은 계절에는 난방용으로 폐열을 재활용할 수 있습니다.
- 신뢰할 수 있는 판매처에서 구매하세요. 소형·저전력 가정용 장비가 개발 중이므로 구매 전에 사양을 확인하세요.

**GPU 채굴(취미 활동/테스트용으로만 권장):**

- NVIDIA 또는 AMD GPU. 최소 4GB의 VRAM가 필요합니다(예: RTX 3060 또는 비슷한 제품).
- ASIC보다 효율이 훨씬 낮습니다. GPU를 여러 개 사용하는 장비는 어느 정도 해시레이트를 낼 수 있지만, 수익성 면에서는 경쟁력이 없습니다.
- 적합한 메인보드, 충분한 용량의 전원 공급 장치(PSU), 양호한 냉각 장치가 필요합니다.

**일반 사항:** 안정적인 인터넷과 설정·모니터링용 컴퓨터가 필요합니다. ASIC이 네트워크를 주도합니다.

### 소프트웨어

- **운영 체제:** Windows 10/11 또는 Linux(안정성을 위해 Ubuntu 권장).
- **채굴 소프트웨어:**
  - ASIC용: 제조업체가 내장한 펌웨어/대시보드를 사용하세요(예: Bitmain의 웹 인터페이스).
  - GPU용: lolMiner(AMD/NVIDIA 지원), GMiner 또는 miniZ(NVIDIA에 특화)를 사용하세요. 공식 GitHub 저장소에서 다운로드하세요(예: github.com/Lolliedieb/lolMiner-releases).
- **지갑:** 보상을 받을 Zcash 지갑이 필요합니다. 권장 지갑은 다음과 같습니다.
  - 거래정보 보호/통합 주소 지원: ZODL Wallet, Zingo(모바일/데스크톱), Zkool(모바일/데스크톱).
  - 풀이 지원한다면 거래정보 보호 방식으로 보상을 받을 수 있도록 통합 주소(`u1…`)를 우선 사용하세요.
  - 투명 주소(`t1…`)는 사용하기 간편하지만 프라이버시가 약합니다. 보유 자금을 신속히 거래정보 보호 방식으로 전환하세요.
  - [wallets](/using-zcash/wallets)에서 다운로드하세요. seed phrase는 안전하게 백업하세요.

### 기타

- **전기:** 비용을 꼼꼼히 계산하세요. Z15 Pro는 계속해서 약 2.8kW의 전력을 소비합니다.
- **백신:** 설정 중에는 채굴 프로그램을 위협 요소로 감지할 수 있으므로 백신을 비활성화하세요.
- **프라이버시 참고 사항:** 새로 채굴한 코인에는 온체인 구매 이력이 없습니다. 다만 장비 구매 기록, 전기 요금 고지서, 풀에 접속할 때 사용하는 IP 주소 등 오프체인 정보는 남을 수 있습니다. 가능한 경우 계정이 필요 없는 풀과 거래정보 보호 방식의 보상 지급을 이용하세요.

## 채굴 풀 참여 단계별 안내

### 1단계: Zcash 지갑 설정하기

1. Zcash 공식 웹사이트 [wallets](/using-zcash/wallets)에서 지갑을 다운로드하고 설치하세요.
2. 새 지갑을 만들고 seed phrase를 안전하게 백업하세요.
3. 수신 주소를 생성하세요. 풀이 지원한다면 거래정보 보호 방식으로 보상을 받을 수 있도록 통합 주소(`u1…`)를 우선 사용하세요. 주소를 기록해 두세요.
4. 투명 주소(`t1…`)를 사용한다면 채굴에만 사용하고 받은 자금은 신속히 거래정보 보호 방식으로 전환하세요.

### 2단계: 하드웨어 준비하기

**ASIC의 경우:**

1. ASIC을 적합한 200–240V 전기 회로와 이더넷에 연결하세요.
2. 네트워크 스캐너나 제조업체의 도구를 사용해 IP 주소를 찾으세요.
3. 웹 대시보드에 접속하세요(기본 로그인 정보는 root/root인 경우가 많으므로 변경하세요).

**GPU의 경우(취미 활동용으로만 권장):**

1. PC에 GPU를 설치하고 드라이버를 업데이트하세요(NVIDIA: GeForce Experience, AMD: Radeon Software).
2. 경험이 있다면 오버클록을 설정하세요(안정성을 위해 MSI Afterburner를 사용하고, 효율을 높이려면 코어 클록은 +100-200, 메모리는 -500을 목표로 하세요).

> **경고:** 환기가 잘되는지 확인하세요. 채굴은 상당한 열을 발생시킵니다. 먼저 소규모로 시작해 테스트하세요.

### 3단계: 채굴 풀 선택 및 참여하기

채굴 풀은 작업을 분배하고 제공된 해시레이트에 따라 보상을 나눕니다. 수수료(일반적으로 0–3%), 지급 방식, 최소 지급액, 거래정보 보호/통합 주소 지원 여부, 서버 위치(낮은 지연 시간), 신뢰성, 계정 또는 KYC 필요 여부를 기준으로 선택하세요.

**커뮤니티에서 이용하는 풀.** 수수료, 최소 지급액, 규칙은 달라질 수 있으므로 각 풀의 웹사이트에서 확인하세요.

- **2Miners**(zec.2miners.com): 수수료 약 1%, PPLNS(솔로 방식도 이용 가능), 가입 불필요.
- **F2Pool**(zec.f2pool.com): PPS+ 방식, 여러 코인 지원.
- **ViaBTC**(zec.viabtc.com): PPS+/PPLNS 방식, 전 세계 서버 운영.
- **AntPool**(zec.antpool.com): Bitmain 계열, ASIC 친화적.
- **Foundry Zcash Pool**(foundrydigital.com/foundry-zcash-pool/): Foundry Digital이 운영하는 전문 Zcash 채굴 풀입니다. PPLNS 방식으로 보상을 지급하며, 투명한 보상 추적과 엔터프라이즈급 지원을 제공합니다. 기관 및 대규모 ASIC 채굴자에게 가장 적합하며, 계정 인증이 필요합니다.
- **Luxor**: FPPS 방식을 제공하는 잘 알려진 풀입니다.
- **Sovright**(mining.sovright.com): Stratum V2를 기반으로 구축되어 공개 테스트넷에서 운영되는 Zcash 풀입니다. 아직 실제 ZEC 보상은 지급하지 않으므로, 수익을 얻는 곳이 아니라 설정을 테스트하는 곳으로 이용하세요. 자세한 내용은 아래의 관련 섹션을 참조하세요.
- 기타: Kryptex Pool, Sluicey 및 규모가 작은 계정 비필수 풀.

계정 없이 이용할 수 있고 KYC가 필요 없는 풀을 먼저 소개하며, 거래정보 보호 코인베이스 또는 `u1` 방식의 지급을 지원하는 풀도 포함한 프라이버시 중심 디렉터리는 [minezec.org/pools](https://minezec.org/pools/)에서 확인하세요. 탈중앙화를 지원할 수 있도록 가능한 경우 규모가 작은 풀을 우선 이용하세요. 풀 자체 웹사이트에서 최신 Stratum 주소, 수수료, 지급 규칙을 반드시 확인하세요.

1. 풀 웹사이트를 방문하세요(계정이 필요 없는 풀이라면 Stratum 주소를 기록하세요).
2. 계정이 필요하면 계정을 만들고, 그렇지 않으면 지갑 주소를 사용하세요.
3. 보상을 받을 Zcash 지갑 주소를 추가하세요.
4. 해당 지역에 사용할 풀의 Stratum 서버와 포트를 확인하세요.

### 4단계: 채굴 소프트웨어 설치 및 설정하기

**ASIC의 경우(예: Bitmain Antminer):**

1. 웹 대시보드에 로그인하세요.
2. Miner Configuration으로 이동하세요.
3. 풀 정보를 추가하세요.
   - URL: `stratum+tcp://zec.2miners.com:1010`(또는 풀이 권장하는 주소)
   - 사용자 이름: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - 비밀번호: `x`(또는 풀이 지정한 값)
4. 설정을 저장하고 채굴기를 재부팅하세요.

**GPU의 경우(예: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

`YOUR_WALLET_ADDRESS`를 본인의 ZEC 주소로 바꾸고 작업자 이름을 설정하세요. 이용할 수 있다면 지역 서버를 선택하세요(예: `eu.zec.2miners.com:1010`).

**다른 소프트웨어의 경우(예: GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**테스트:** 10–15분 동안 실행한 뒤 콘솔에서 승인된 공유와 해시레이트를 확인하세요.

### 5단계: 채굴 시작 및 모니터링하기

1. 채굴 프로그램을 실행하세요. 풀에 연결되어 공유 제출을 시작합니다.
2. 다음 방법으로 모니터링하세요.
   - 풀 대시보드(계정이 필요 없는 풀에서는 지갑 주소로 조회): 해시레이트, 미지급 잔액, 통계.
   - 소프트웨어 콘솔 또는 ASIC 대시보드: 오류, 온도(제조업체가 정한 한도를 지키세요).
   - 도구: 원격 장비 관리를 위해 HiveOS 또는 SimpleMining OS를 사용하세요.
3. 보상 지급: 대부분의 풀은 최소 지급액(예: 0.05 ZEC)에 도달하면 자동으로 지급합니다. 풀 규칙을 확인하세요.

### Foundry Zcash 풀 모니터링

Foundry Zcash 풀 이용자:

- Foundry 풀 대시보드에서 채굴기 성능을 모니터링하세요.
- 다음 항목을 확인하세요.
  - 활성 작업자
  - 보고된 해시레이트
  - 승인된 공유
  - 예상 보상
  - 지급 상태

Foundry은 PPLNS 보상 모델을 사용하므로 채굴 보상은 순간적인 해시레이트만으로 결정되지 않습니다. 보상 산정 기간 동안 기여한 공유에 따라 달라집니다.

권장 모니터링 방법:

- ASIC 대시보드의 해시레이트와 Foundry에서 보고하는 해시레이트를 비교하세요.
- 거부된 공유, 오래된 공유 또는 불안정한 연결이 있는지 확인하세요.
- 안정적인 네트워크 연결을 유지하세요. 연결이 중단되면 제출하는 공유와 잠재적 보상이 줄어듭니다.

## 해시레이트를 얻는 다른 방법

- **호스팅 채굴:** 장비는 본인이 소유하고, 시설에서 전력·냉각·수리(대개)를 관리합니다. 풀과 보상 수신 주소는 직접 선택합니다. [minezec.org 호스팅 채굴](https://minezec.org/hosting/)을 참조하세요.
- **해시레이트 임대:** 마켓플레이스에서 Equihash 해시레이트를 빌려 풀에 연결하세요. 장비를 둘 공간은 필요하지 않지만, 비용이 수익보다 높을 수 있고 가격도 변동합니다. [minezec.org 해시레이트 임대](https://minezec.org/rental/)를 참조하세요.

## Sovright: 테스트넷 풀 및 릴레이 네트워크

Sovright(sovright.com)은 Stratum V2 채굴 풀과 별도의 블록 릴레이 네트워크를 운영합니다. 두 서비스는 서로 다른 역할을 하므로 아래에서 각각 설명합니다.

### 채굴 풀(mining.sovright.com)

Sovright의 풀은 메인넷이 아니라 공개 Zcash 테스트넷(NU6, Stratum V2)에서 운영됩니다. 테스트넷은 실제 ZEC을 지급하지 않습니다. 채굴기 설정을 테스트하는 용도로 사용하고, 수익을 얻는 용도로 사용하지 마세요.

- 시작할 때 계정은 필요하지 않습니다. CPU 또는 ASIC Equihash 채굴기를 풀에 연결하면 공유가 실시간 대시보드에 표시됩니다.
- Sovright은 풀의 작업을 그대로 사용하는 대신 직접 블록 템플릿을 선택하려는 채굴자를 위해 오픈 소스 Stratum V2 프록시도 공개합니다.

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

작업자 이름은 `yourname.rig1`와 같이 설정하세요.

- Sovright의 투명성 페이지에는 일부 풀이 거래정보 보호 거래를 필터링하는 것과 달리 “모두 포함” 정책이 명시되어 있습니다. 각 블록에는 서명된 증명서가 제공되므로 정책을 독립적으로 확인할 수 있습니다.
- 샘플 대시보드 데이터가 아니라 본인의 작업자를 추적하려면 mining.sovright.com에서 계정을 만드세요(Google 또는 이메일 로그인).

### 릴레이 네트워크(relay.sovright.com)

Sovright은 Zcash 메인넷에서 공개 블록 릴레이 네트워크도 별도로 운영합니다. 풀이 블록을 찾았을 때 해당 블록이 나머지 네트워크에 얼마나 빨리 도착하는지에 따라 고아 블록이 되는 빈도가 결정됩니다. 고아 블록이 되면 전파 경쟁에서 밀려 보상을 잃게 됩니다. 릴레이는 전방 오류 정정을 적용한 압축 블록 릴레이를 사용해 4개 지역으로 블록을 전달합니다.

공개 대시보드에서는 실시간 효과를 확인할 수 있습니다. 릴레이에 연결된 지역에서는 일반적인 P2P 가십 방식보다 훨씬 짧은 시간, 즉 절반도 안 되는 시간 안에 새 블록이 도착하며, 대시보드에는 네트워크의 실시간 고아 블록 비율도 표시됩니다.

이 인프라는 개별 채굴자가 아니라 풀 운영자를 위한 것입니다. Sovright의 오픈 소스 채굴 인프라 저장소에는 채굴된 블록을 기본 P2P 방식보다 빠르게 메시 네트워크에 전달하는 submitblock 릴레이 게이트웨이에 대한 문서가 있습니다. 연결하려면 릴레이 피어 주소와 인증 키를 받기 위해 Sovright에 직접 문의하세요(support@sovright.com).

## 내 Zebra 노드를 사용한 채굴

위의 모든 내용은 채굴자가 다른 사람의 풀을 이용하도록 안내합니다. 다른 방법은 직접 노드를 실행하고 채굴 소프트웨어가 해당 노드에 작업을 요청하도록 하는 것입니다. zcashd이 2026년 7월 18일에 중단되었으므로, 여기서 다루는 노드는 [Zebra](/zcash-tech/zebra-full-node)입니다.

Zebra의 역할은 제한적이고 구체적입니다. 블록 템플릿을 만들고 RPC 인터페이스를 통해 채굴에 성공한 블록을 받습니다. 해싱은 채굴 소프트웨어가 수행하며, 여러 채굴자 사이에 보상을 나누는 일은 풀 소프트웨어가 담당합니다. 혼자 채굴해서 블록을 찾을 수 있는지는 네트워크 해시레이트에서 차지하는 비중에 따라 달라지며, 이 문서에서는 이를 추정하지 않습니다. 따라서 이 페이지의 서론에서는 대부분의 사용자에게 단독 채굴을 권하지 않습니다.

다음 단계는 Zebra Book의 두 페이지를 따릅니다. [Zcash과 Zebra](https://zebra.zfnd.org/user/mining.html)을 사용하는 채굴, 그리고 [과 Zebra을 사용하는 채굴에 관한 Docker](https://zebra.zfnd.org/user/mining-docker.html) 페이지이며, 2026년 10월 8일 기준 내용입니다. 릴리스마다 키 이름과 기본값이 달라지므로, 해당 내용을 그대로 적용하기 전에 Book을 확인하세요.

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

Zebra은 투명 P2PKH 또는 P2SH 주소, Sapling 주소 또는 통합 주소를 받습니다. 통합 주소에 수신자가 둘 이상 포함된 경우, Book에 따르면 Zebra은 단일 수신자에게 지급하며, “Orchard을 우선하고, 그다음 Sapling, 마지막으로 투명 주소를 선택합니다”.

선택 사항인 키 2개를 같은 `[mining]` 섹션에 추가할 수 있습니다.

| 키 | 기능 | 제한 |
|---|---|---|
| `extra_coinbase_data` | 채굴하는 모든 블록의 코인베이스 입력에 풀 이름과 같은 공개 태그를 추가합니다. 태그는 Zebra 자체 식별자 뒤에 붙습니다([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)). | 86바이트입니다. 이를 넘으면 “Zebra이 시작을 거부합니다”. |
| `miner_memo` | 보상 출력에 거래정보 보호 메모를 첨부합니다. `extra_coinbase_data`과 달리 공개되지 않으며, 수신 주소의 viewing key가 있는 사람만 읽을 수 있습니다([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)). | 512바이트입니다. 보상이 거래정보 보호 수신자에게 지급될 때만 작동합니다. 투명 주소를 사용하면 “아무런 알림 없이 적용되지 않습니다”. |

### RPC 포트 열기

채굴 소프트웨어는 JSON-RPC를 통해 Zebra과 통신합니다. 수신 대기 주소를 지정하기 전까지는 이 기능이 꺼져 있습니다([Book: RPC 섹션](https://zebra.zfnd.org/user/mining.html#rpc-section)).

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

Mainnet에서 표준 RPC 포트는 8232입니다. `127.0.0.1`은 같은 컴퓨터에서만 포트에 접근할 수 있도록 합니다.

Zebra 2.0.0부터는 zcashd이 사용한 방식과 비슷하게 쿠키가 RPC 포트를 보호합니다. Zebra은 RPC 엔드포인트가 시작될 때 쿠키를 기록하고 종료할 때 삭제합니다. 기본적으로 파일은 Zebra의 캐시 디렉터리에 저장됩니다. 예를 들어 Linux에서는 `/home/user/.cache/zebra/.cookie`에 저장되며, 파일에는 다음과 같은 한 줄이 들어 있습니다.

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir`은 파일 위치를 변경합니다. `rpc.enable_cookie_auth = false`은 인증 확인을 끕니다. 그러면 RPC 포트에 남아 있는 유일한 인증 방식도 꺼지므로, 포트에 접근할 수 있는 누구나 RPC를 호출할 수 있습니다.

### Zebra을 시작하고 동기화하기

```bash
zebrad
```

Zebra은 기본 위치에서 구성 파일을 읽습니다. 다른 파일을 사용하려면 `-c /path/to/zebrad.toml`을 지정하세요. 동기화가 완료될 때까지 기다리세요. 완료되면 로그에 `sync_percent=100.000%`이 표시됩니다([Book: Zebra 실행하기](https://zebra.zfnd.org/user/mining.html#running-zebra)). 하드웨어 및 디스크 공간은 [Zebra 풀 노드](/zcash-tech/zebra-full-node) 페이지를 참고하세요.

### getblocktemplate로 확인하기

`getblocktemplate`은 채굴 소프트웨어가 작업을 가져올 때 호출하는 메서드이므로, 설정을 가장 빠르게 확인할 수 있는 방법이기도 합니다([Book: 설정 테스트하기](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). 쿠키 파일의 내용을 `__cookie__:PASSWORD` 대신 넣으세요.

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

설정이 제대로 작동하면 채굴자에게 필요한 필드가 포함된 `result` 객체가 반환됩니다. 여기에는 `previousblockhash`, `coinbasetxn`, `target`, `height` 등이 있습니다. `extra_coinbase_data`을 설정했다면, Book에서 `coinbasetxn.data`에서 태그를 찾는 방법을 확인하세요.

### 채굴 소프트웨어 연결하기

채굴 또는 풀 소프트웨어에 RPC 엔드포인트 `127.0.0.1:8232`와 쿠키에 있는 사용자 이름 및 비밀번호를 입력하세요. Book에 따르면 Zebra은 “대부분의 채굴 풀 소프트웨어를 실행하는 데 필요한 RPC 메서드를 지원합니다”([Book: 채굴 풀 실행하기](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

소프트웨어를 선택하기 전에 Book에서 확인할 사항 2가지입니다.

- **s-nomp는 테스트용입니다.** Book에서는 s-nomp 설정을 “실험적”이라고 설명하며, s-nomp는 “NU5과 호환되지 않아 일부 채굴 기능이 비활성화됩니다”라고 안내합니다. [테스트넷 안내](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html)에서는 s-nomp가 “NU5 또는 이후 네트워크 업그레이드에 맞춰 공식적으로 업데이트된 적이 없습니다”라고 덧붙이며, 운영 환경에서는 현재 업그레이드를 지원하는 풀 소프트웨어를 사용할 것을 권합니다.
- **Zebra은 바로 사용할 수 있는 스택을 제공합니다.** Zebra 저장소에는 Docker Compose 설정이 [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining)에 포함되어 있습니다. 이 설정은 채굴 풀과 Zebra을 함께 시작하며, 요청하면 CPU 채굴기도 실행합니다. 여기에 포함된 풀은 s-nomp이며 설정을 바꾸지 않으면 테스트넷에서 시작하므로, 구성 요소가 어떻게 작동하는지 익히는 용도로 사용하세요.

### Docker 방식

Book에서 가장 간단하게 안내하는 방법은 `zfnd/zebra` Docker 이미지에 환경 변수로 주소와 RPC 포트를 전달하는 것입니다([Book: Zebra으로 Docker](https://zebra.zfnd.org/user/mining-docker.html)에서 채굴하기). 아래 명령은 Book에 나온 명령에서 한 가지를 바꾼 것입니다. RPC 포트를 호스트의 루프백 주소에만 공개하므로 다른 컴퓨터에서는 접근할 수 없습니다.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

이 명령은 Mainnet 노드를 시작하고, P2P 포트(8233)를 Docker 호스트에 공개하며, RPC 포트(8232)는 호스트에서만 접근할 수 있게 합니다. 다음 명령으로 쿠키를 출력하세요.

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **`0.0.0.0`은 `ZEBRA_RPC__LISTEN_ADDR`에 그대로 두세요.** 이는 컨테이너 내부에서 Zebra이 수신 대기하는 주소입니다. Docker은 공개된 포트를 컨테이너 자체 네트워크 인터페이스로 전달합니다. 따라서 컨테이너 내부에서 `127.0.0.1`을 수신 대기하는 Zebra은 호스트에서 접속하더라도 연결을 받지 못합니다. `-p` 앞에 있는 `127.0.0.1:`이 포트를 네트워크에 노출되지 않도록 합니다.
- **Book의 명령**은 `-p 8232:8232`을 사용해 RPC 포트를 공개합니다. 이 설정은 호스트의 모든 네트워크 인터페이스에서 포트를 엽니다.
- **테스트넷에서 연습하려면** `-e ZEBRA_NETWORK__NETWORK="Testnet"`을 추가하고, `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`을 설정한 다음, `-p 18233:18233`과 `-p 127.0.0.1:18232:18232`을 공개하고 테스트넷 주소를 입력하세요. Mainnet 주소를 사용하면 테스트넷에서 Zebra이 시작되지 않으며, 그 반대도 마찬가지입니다.

채굴자에게 지급하는 일과 지갑 관리는 이 섹션의 범위에 포함되지 않습니다. 지갑 사용법은 [Zallet](/zcash-tech/zallet)을 참고하세요.

## 팁과 모범 사례

- **수익성:** 계산기(WhatToMine, [minezec.org 계산기](https://minezec.org/calculator/))를 사용하세요. 수치는 ZEC 가격, 네트워크 해시레이트, 전기 요금에 따라 달라집니다. 추정에 사용할 수 있는 최신 기준 장비는 Z15 Pro입니다.
- **프라이버시:** 통합 주소(`u1…`)와 계정이 필요 없는 풀을 우선적으로 사용하세요. 투명 주소로 지급받은 자금은 신속히 거래정보 보호 주소로 옮기세요. 주소를 재사용하지 마세요.
- **보안:** 강력한 비밀번호를 사용하고 풀과 지갑에서 2단계 인증을 활성화하세요. 개인 키를 절대 공유하지 마세요. ASIC의 기본 자격 증명을 변경하세요.
- **문제 해결:** 쉐어가 제출되지 않으면 방화벽, 바이러스 백신 또는 잘못된 설정을 확인하세요. [forum.zcashcommunity.com](https://forum.zcashcommunity.com)이나 Reddit r/zec 같은 포럼에 참여하세요.
- **모니터링:** ASIC 대시보드의 해시레이트와 풀이 보고하는 해시레이트를 비교하세요. 거부된 쉐어나 오래된 쉐어가 있으면 원인을 확인하세요. 연결 상태를 안정적으로 유지하세요.
- **환경:** 채굴에는 에너지가 사용되므로 가능하면 재생 에너지를 사용하세요. 추운 지역에서는 폐열을 재사용해 비용을 일부 상쇄할 수 있습니다.
- **업데이트:** Zcash은 계속 발전하고 있습니다. 네트워크 변경 사항은 공식 출처에서 확인하세요.

## 관련 페이지

- [Zcash 채굴 풀](/using-zcash/zcash-mining-pools) — 풀 목록과 비교
- [Zcash 통화 정책](/zcash-tech/zcash-monetary-policy) — 블록 보상과 발행
- [지갑](/using-zcash/wallets) — 지급받을 지갑 선택
- [Zebra 풀 노드](/zcash-tech/zebra-full-node) — 직접 노드 실행하기
- [minezec.org](https://minezec.org/) — 프라이버시에 중점을 둔 채굴 안내서(가정용, 호스팅, 임대, 계정이 필요 없는 풀)
