# Zcash 자금 조달 및 거버넌스 개요

Zcash의 온체인 자금 조달 모델, 블록 보상 구조, 주요 조직의 역할

## 1. Zcash 블록 보상 작동 방식

Zcash는 작업 증명(Proof-of-Work) 암호화폐입니다. 채굴되는 모든 블록은 네트워크 업그레이드로 정해진 고정된 프로토콜 규칙에 따라 **블록 보조금**(새로 생성된 ZEC)과 거래 수수료를 배분합니다.

### 현재 모델 (NU8부터, 2026년 12월 17일, 블록 3,685,000)

각 블록에서 새로 생성된 ZEC는 다음과 같이 배분됩니다.

| 수령자 | 비율 | 용도 |
|--|--|--|
| 채굴자 | 80% | 채굴자에게 직접 지급되는 블록 보상 |
| 미래 개발 및 법률 방어 기금 락박스 | 8% | 향후 개발 및 법률 방어를 위해 적립됩니다. 아직 지급 메커니즘은 정해지지 않았습니다 ([ZIP 1018](https://zips.z.cash/zip-1018)). |
| 코인 보유자 통제 기금 | 12% | ZIP 1016의 규칙에 따른 생태계 개발 지원금입니다. 세 번째 반감기까지 계속됩니다. |

**NU6 이전 (2020년부터 2024년 11월까지):** 각 블록 보조금의 20%가 개발 조직에 배분되었습니다.

- 7% → Electric Coin Company (ECC) / Bootstrap 프로젝트
- 5% → Zcash Foundation (ZF)
- 8% → 주요 개발 지원금 (현재 Zcash Community Grants)

### 자금 조달 모델의 변화

- **NU6 (2024년 11월, [ZIP 1015](https://zips.z.cash/zip-1015)):** 기존 기금을 종료하고 8% ZCG 지급분과 12% 지급 유예 락박스 지급분을 만들었습니다.
- **NU6.1 (2025년 11월, [ZIP 1016](https://zips.z.cash/zip-1016)):** 12% 지급분을 코인 보유자 통제 기금으로 전환하고, 기존 락박스 잔액으로 기금을 조성했습니다.
- **NU7 (2026년 11월, [ZIP 214](https://zips.z.cash/zip-0214) 개정 3):** 25초 블록을 반영해 두 지급 종료 높이를 블록 6,132,390으로 옮기고, ZCG 주소 목록을 업데이트했습니다 ([ZIP 2008](https://zips.z.cash/zip-2008)).
- **NU8 (2026년 12월 17일, 블록 3,685,000, [ZIP 1018](https://zips.z.cash/zip-1018)):** ZCG 8% 지급분을 종료했습니다. 해당 높이부터 세 번째 반감기까지 같은 8%가 미래 개발 및 법률 방어 기금 락박스에 적립됩니다. 또한 ZCG에서 ZEC 50,000을 일회성으로 옮겨 네트워크 지속 가능성 메커니즘에 넣도록 했습니다.

12% 코인 보유자 통제 기금은 ZIP 1016에 따라 블록 6,132,390까지 계속됩니다. 새 락박스의 지급 방법은 아직 정해지지 않았습니다. ZIP 1018의 현재 상태는 [zips.z.cash](https://zips.z.cash)에서 확인하세요.

## 2. 주요 조직과 자금 출처

**Electric Coin Company (ECC) / Bootstrap 프로젝트**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Zcash의 원래 개발자입니다 (2016년).  
- 2024년 11월까지 개발 기금의 약 7%를 받아 왔습니다.  
- 2026년 1월 핵심 팀이 사임하고 ZODL를 설립했습니다. ECC/Bootstrap는 더 이상 프로토콜 자금을 받거나 주요 개발 팀을 고용하지 않습니다.  
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Zcash 오픈 개발 연구소 (ZODL)**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- 2026년 1월, 전 ECC 엔지니어링 및 제품 팀이 설립했습니다.  
- a16z Crypto와 Coinbase Ventures 등을 포함한 투자자들로부터 2,500만 달러 이상을 유치했습니다.  
- 핵심 프로토콜 개발을 이어가고 Zodl 지갑(이전 Zashi)을 관리합니다. 프로토콜에서 직접 온체인 자금을 받지는 않습니다.  
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation (ZF)**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- 독립적인 501(c)(3) 비영리 단체입니다. Zebra을 관리하고 ZCAP를 운영합니다.  
- 과거 개발 기금의 5%를 받았습니다. NU6 이후에는 더 이상 프로토콜에서 직접 자금을 받지 않습니다.  
- ZIP 1016에 따른 키 보유 조직으로 활동합니다.  
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants (ZCG)**  
- 독립 팀과 프로젝트에 자금을 지원하는 커뮤니티 선출 위원회입니다.  
- NU8(2026년 12월 17일)까지 블록 보조금의 8%를 받았습니다. NU8 이후 해당 지급분은 종료되며, 같은 8%가 ZIP 1018에 따라 미래 개발 및 법률 방어 기금 락박스에 적립됩니다.  
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

Financial Privacy Foundation (FPF)  
- ZCG 8% 지급분을 관리한 케이맨 제도 비영리 단체입니다.  
- NU8 이후 해당 프로토콜 배분금을 더 이상 받지 않습니다.  
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**  
- 스위스의 독립적인 기부금 기반 조직입니다. 개발 기금이나 블록 보상 자금을 받은 적이 없습니다.  
- ZIP 1016에 따른 키 보유 조직으로 활동합니다.  
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- Dev Ojha가 이끄는 독립 엔지니어링 그룹입니다.  
- 중점 분야: 프라이버시 보호 코인 보유자 거버넌스 (Shielded Vote), 풀 노드 소프트웨어 (Zakura, Project Tachyon와 공동 주도), PIR, 프로토콜 scaling.  
- Ironwood 아키텍처와 형식 검증에 크게 기여합니다. 개발 기금에서 직접 자금을 받지 않습니다.  
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

Project Tachyon  
![Project Tachyon](/content-images/project-tachyon.webp)  
- Sean Bowe가 이끄는 scaling 및 암호학 프로젝트입니다.  
- 고처리량과 양자 컴퓨터 이후 시대의 프라이버시를 위한 경로를 목표로, 관찰할 수 없는 동기화와 재설계된 거래정보 보호 프로토콜을 제안합니다. Valar Group와 함께 Zakura를 공동 주도합니다.  
- 출시된 기능이 아니며 NU7의 일부가 아닙니다. 개발 기금에서 직접 자금을 받지 않습니다.  
-> [Project Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. 거버넌스 - 의사 결정 방식

Zcash 거버넌스는 “온체인 프로토콜 규칙”과 “오프체인 사회적 합의”를 결합한 방식입니다.

1. **ZIP 절차 (Zcash 개선 제안)**  
   - 누구나 ZIP을 제출할 수 있습니다.  
   - 포럼, Discord, GitHub에서 공개 토론이 진행됩니다.  
   - 현재 ZIP 편집자는 Jack Grigg, Daira-Emma Hopwood, Kris Nuttycombe (개인 자격), Arya와 Marek (Zcash Foundation), Mark Henderson과 Sam H. Smith (Shielded Labs), Sean Bowe와 Tal Derei (Project Tachyon), Dev Ojha (Valar Group)입니다.  
   - ZIP 승인이 다음 네트워크 업그레이드에 자동으로 포함되도록 일정을 정해 주지는 않습니다. 합의 ZIP에는 배포 계획과 구현이 필요하며, 해당 규칙은 지정된 네트워크 업그레이드 높이에서 활성화됩니다.

2. **상표 계약 (2019~2024년)**  
   - ECC는 2019년에 Zcash 상표를 ZF에 기부했습니다.  
   - 새 합의 프로토콜을 만드는 네트워크 업그레이드에는 원래 ECC와 ZF 양측의 동의가 필요했습니다.  
   - 2024년 4월 ECC는 계약 종료 의사를 발표했고, 공식 종료 통지는 2024년 8월에 발행되었습니다.  
   - 2025년 현재, ZF는 Zcash 상표의 유일한 관리 주체이며 생태계의 탈중앙화를 반영하는 새로운 허용적 상표 정책을 채택했습니다. 이 상표는 더 이상 거버넌스 거부권 수단으로 기능하지 않습니다.

3. **Zcash 커뮤니티 자문 패널 (ZCAP)**  
   - 생태계 전문가들로 구성된 자원봉사 그룹입니다.  
   - 주요 의사 결정에 대해 구속력 없는 커뮤니티 여론 조사에 활용됩니다.

4. **온체인 비준**  
   - 네트워크 업그레이드는 미리 정해진 블록 높이에서 활성화됩니다. 호환 소프트웨어를 실행하는 노드는 해당 높이부터 새 합의 규칙을 적용합니다. 업그레이드하지 않은 노드는 업그레이드 전 합의 분기를 계속 따를 수 있으며, 이로 인해 체인이 분리될 수 있습니다.

### 코인 보유자 통제 기금과 새 락박스

- 각 블록에서 새로 생성되는 ZEC의 12%는 [ZIP 1016](https://zips.z.cash/zip-1016)에 따라 코인 보유자 통제 기금으로 계속 배분됩니다. 기존 지급 유예 락박스 잔액으로 기금을 조성했으며, 세 번째 반감기(블록 6,132,390)까지 운영됩니다.
- NU8(블록 3,685,000)부터 기존 8% ZCG 지급분은 미래 개발 및 법률 방어 기금 락박스([ZIP 1018](https://zips.z.cash/zip-1018))에 적립됩니다. 이 락박스의 지급 메커니즘은 아직 정해지지 않았습니다.
- 현재 규칙은 ZIP의 zips.z.cash 문서가 기준입니다.

### 빠른 참조 표 - 자금 조달의 변화

| 기간 | 채굴자 | ECC/Bootstrap | ZF | ZCG / 락박스 | 코인 보유자 기금 | 참고 |
|--|--|--|--|--|--|--|
| 2020년 – 2024년 11월 | 80% | 7% | 5% | 8% (주요 개발 지원금) | - | 기존 개발 기금 (ZIP 1014) |
| 2024년 11월 – 2025년 11월 | 80% | 0% | 0% | 8% (ZCG) | 12% (지급 유예 락박스) | NU6, ZIP 1015 |
| 2025년 11월 – 2026년 12월 17일 | 80% | 0% | 0% | 8% (ZCG) | 12% (코인 보유자 통제 기금) | NU6.1, ZIP 1016. 지급 종료 높이는 NU7에 따라 6,132,390으로 변경되었습니다. |
| 2026년 12월 17일 – 세 번째 반감기 | 80% | 0% | 0% | 8% (미래 개발 및 법률 방어 기금 락박스) | 12% (코인 보유자 통제 기금) | NU8, ZIP 1018. ZCG 지급분이 종료되고 8%가 새 락박스에 적립됩니다. |

## 5. 관련 자료

- 공식 자금 조달 안내 -> [Zcash NU6.1 자금 조달 모델](https://z.cash/upgrade/nu6-1/)
- ZIP 1015 (NU6 자금 조달 변경) -> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016 (코인 보유자 모델, NU6.1부터 시행) -> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018 (NU8 자금 조달 변경) -> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Zcash 개선 제안 -> [zips.z.cash](https://zips.z.cash)
- Zcash Community Grants 포털 -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. 락박스 대시보드

ZecHub 대시보드에서 락박스와 코인 보유자 기금에 있는 ZEC의 현재 금액을 [여기](https://zechub.wiki/dashboard?tab=lockbox)에서 확인할 수 있습니다.
