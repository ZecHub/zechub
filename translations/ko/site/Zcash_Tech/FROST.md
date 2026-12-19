<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST

FROST를 사용하면 여러 사람이 하나의 키를 공동으로 관리할 수 있습니다. 각자 키의 일부를 보유하며, 정해진 수의 참여자(예: 5명 중 아무나 3명)가 협력해야 서명할 수 있습니다. 결과물은 일반 서명 하나이므로 네트워크를 지켜보는 사람은 한 명 이상이 관여했다는 사실을 알 수 없습니다.

## 한눈에 보기

| | |
|---|---|
| **정식 명칭** | 유연한 라운드 최적화 Schnorr 임계값 서명 |
| **개발자** | Chelsea Komlo(University of Waterloo, Zcash Foundation)와 Ian Goldberg(University of Waterloo) |
| **설명** | 임계값 서명 및 분산 키 생성(DKG) 프로토콜 |
| **라운드** | 2라운드 서명 또는 전처리 단계를 포함한 단일 라운드 서명 |
| **결과** | Schnorr 서명 하나로, 거래가 일반 거래처럼 보입니다 |
| **표준** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), 2024년 6월 |
| **Zcash에서의 용도** | 커스터디, 에스크로, 비수탁 서비스 및 Zcash Shielded Assets(ZSA)를 위해 거래정보 보호 ZEC의 지출 권한을 공동으로 관리합니다 |

## 배경: Schnorr 서명

Schnorr 디지털 서명은 3가지 알고리즘으로 구성됩니다. `KeyGen`, `Sign`, `Verify`입니다. 여기서 중요한 장점은 여러 키가 같은 메시지에 서명할 때 서명들을 하나로 합칠 수 있다는 점입니다. 이를 통해 멀티시그 결제와 기타 다자간 거래의 크기를 크게 줄일 수 있습니다.

## FROST가 추가하는 기능

FROST는 Schnorr 방식의 임계값 버전입니다. 임계값 방식에서는 공통 개인 키의 지분을 각각 보유한 서명자 중 정해진 수가 협력해야 서명할 수 있습니다. 협력에는 네트워크 라운드가 필요하며, 지분이 제한된 기기나 불안정한 네트워크에 분산되어 있으면 불편을 초래합니다. FROST는 이러한 비용을 줄입니다.

- **적은 라운드.** 2라운드 프로토콜로 실행하거나, 전처리 단계 이후 단일 서명 라운드로 실행할 수 있습니다.
- **병렬 서명.** 위조 공격도 방지하는 기법 덕분에 제한 없이 많은 서명 작업을 동시에 안전하게 실행할 수 있습니다.
- **부정행위 처리.** 참여자가 부정행위를 하면 프로토콜을 중단할 수 있으며, 해당 참여자를 식별해 이후 작업에서 제외합니다.
- **입증된 보안성.** [논문](https://eprint.iacr.org/2020/852.pdf#page=16)은 이산 로그 문제가 어렵고 공격자가 임계값보다 적은 수의 참여자만 제어한다는 가정 아래, 선택 메시지 공격에 대한 보안을 입증합니다.

동영상: [임계값 서명이란 무엇인가요? Zcon3](https://youtu.be/cAfTTfblzoU?t=110)에서 Chelsea Komlo가 설명합니다.

## 작동 방식

1. **키 생성.** *n*명의 참여자가 분산 키 생성(DKG) 프로토콜을 실행해 공통 검증 키를 만듭니다. 각 참여자는 개인 비밀 키 지분과 공개 검증 키 지분을 갖게 됩니다.
2. **서명.** 그런 다음 *n*명 중 임의의 *t*명이 임계값 서명 프로토콜을 실행해 함께 유효한 Schnorr 서명을 생성합니다.

![FROST overview: key generation followed by threshold signing](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## 비유

FROST는 권한을 가진 열쇠 보유자 중 충분한 수가 동시에 열쇠를 돌려야 열리는 금고와 같습니다. 모든 열쇠 보유자가 필요한 것은 아니며, 5명 중 아무나 3명처럼 정해진 수만 있으면 됩니다. 금고가 열려도 외부 관찰자는 어떤 열쇠 보유자가 왔는지, 또는 한 명 이상이 관여했는지 알 수 없습니다. 마찬가지로 여러 사람이 함께 Zcash 거래를 승인해도 네트워크에는 일반적인 서명 하나만 보입니다.

## 자세히 알아보기

### 키 생성(DKG)

이 단계는 장기간 사용할 비밀 키 지분과 공동 검증 키를 생성하며, *n*명의 참여자가 실행합니다.

- FROST는 Pedersen의 DKG(GJKR03)를 기반으로 합니다. 이 프로토콜은 Shamir의 비밀 공유와 Feldman의 검증 가능한 비밀 공유를 하위 루틴으로 사용합니다.
- 각 참여자는 자신의 비밀에 대한 영지식 증명(zero-knowledge proof)도 전송합니다. 이 증명 자체는 Schnorr 서명입니다. 이를 통해 *t* ≥ *n*/2일 때 악성 키 공격을 방지합니다.
- 마지막에는 공동 검증 키 `vk`가 만들어집니다. 각 참여자 Pᵢ는 장기간 사용할 비밀 지분 `(i, skᵢ)`과 검증 키 지분 `vkᵢ = skᵢ·G`을 보유합니다. 다른 참여자는 `vkᵢ`을 사용해 Pᵢ의 서명 지분을 확인하고, 외부 당사자는 `vk`를 사용해 그룹의 서명을 검증합니다.

### 임계값 서명

이 단계에서는 가산 비밀 공유와 지분 변환을 사용해 추가 상호작용 없이 각 서명의 논스를 생성합니다. 또한 동시 실행에 제약을 주지 않으면서 알려진 위조 공격을 막기 위한 바인딩 기법도 사용합니다.

**전처리(한 번 실행해 여러 서명에 재사용).** 각 참여자는 나중에 사용할 타원 곡선(EC) 점 쌍을 정해진 수만큼 준비합니다.

![FROST preprocessing stage: each participant prepares pairs of elliptic curve points](/content-images/preprocess-5cbb14f892.webp)

**서명 라운드 1.** 각 참여자 Pᵢ는 비공개 논스 쌍 `(dᵢ, eᵢ)`과 이에 대응하는 EC 점 `(Dᵢ, Eᵢ)`을 생성한 다음, 모든 사람에게 점을 브로드캐스트하고 받은 쌍을 저장합니다.

**서명 라운드 2.** 이 단계에서는 *n*명 중 *t*명이 협력해 서명을 만듭니다. 핵심 기법은 *t*-중-*t* 가산 비밀 공유입니다. 이 기법은 공격자가 서로 다른 서명 작업의 서명 지분을 결합하거나 서명자 또는 공개된 점의 순서를 바꾸지 못하게 하여 위조를 방지합니다.

![FROST signing: participants combine signature shares into one Schnorr signature](/content-images/sign-402794d36a.webp)

챌린지 `c`가 계산되면 각 참여자는 일회용 논스와 장기 지분(그룹 키의 차수가 *t*−1인 Shamir 지분)을 사용해 응답 `zᵢ`을 계산하고, `zᵢ`을 브로드캐스트합니다.

[전체 논문](https://eprint.iacr.org/2020/852.pdf)을 읽어 보세요.

## FROST 생태계 전반에서의 활용

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)**은 자체 임계값 서명 시스템에 맞는 버전을 개발했습니다. 이 버전은 서명 집계자 역할을 없애 모든 참여자가 서로의 작업을 검증하며, 일회성 전처리 단계를 세 번째 서명 라운드로 대체합니다.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf)(Blockstream)**는 FROST과 같은 임계값 방식을 감싸는 래퍼로, [Liquid 사이드체인](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/)을 위해 제안되었습니다. 방해하는 서명자가 있고 네트워크 지연이 매우 큰 경우에도 정직한 서명자의 정족수가 항상 유효한 서명을 얻을 수 있도록 보장합니다.
- **IETF.** 2라운드 방식은 IRTF Crypto Forum Research Group의 검토를 거쳐 2024년 6월 [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html)로 발표되었습니다. 이에 따라 소프트웨어, 하드웨어 기기 및 서비스가 구현할 수 있는 표준 방식이 되었습니다.

## Zcash에 미치는 영향

FROST를 사용하면 서로 다른 장소에 있는 여러 당사자가 거래정보 보호 ZEC의 지출 권한을 공동으로 관리할 수 있습니다. 어느 한 사람도 키 전체를 보유하지 않으며, 거래는 다른 거래정보 보호 거래와 다르지 않게 보입니다. 이를 통해 결제 추적에 강한 저항성을 유지하고 분석에 사용될 수 있는 블록체인 데이터를 제한합니다.

에스크로 제공업체, DAO 및 팀 공동 기금, 커스터디 제공업체와 기타 비수탁 서비스에 활용할 수 있습니다. Zcash Shielded Assets(ZSA)의 지출 및 발행 권한을 관리하는 데도 적합합니다.

사용 시기와 장단점, 지원 도구에 관해서는 [FROST 및 임계값 커스터디](/zcash-tech/frost-threshold-custody)를 참조하세요. 직접 따라 해 볼 수 있는 안내서는 [Zkool 멀티시그](/guides/zkool-multisig)와 [YWallet FROST 데모](/guides/ywallet-frost-demo) 안내서를 참조하세요.

## 자주 하는 실수

- **FROST를 기존 온체인 멀티시그와 혼동하기.** 기존 멀티시그는 온체인에 여러 서명자나 여러 서명을 드러낼 수 있습니다. FROST는 집계된 Schnorr 서명 하나를 생성하므로, 거래는 단일 서명 거래와 구별되지 않습니다.
- **임계값보다 적은 수의 참여자도 서명할 수 있다고 생각하기.** 임계값에 해당하는 수의 참여자(t-of-n)가 함께 행동해야만 유효한 서명을 만들 수 있으며, 그보다 적은 수로는 만들 수 없습니다.
- **FROST가 오프체인의 모든 것을 숨긴다고 생각하기.** FROST는 온체인 서명을 보호하지만, 서명자 간 조정은 여전히 오프체인에서 이루어지므로 별도의 프라이버시 및 보안 통제가 필요합니다.

## 관련 페이지

- [FROST 및 임계값 커스터디](/zcash-tech/frost-threshold-custody): 사용 시기와 지원 도구를 알아보세요.
- [Halo](/zcash-tech/halo): Zcash의 Orchard 풀에서 사용되는 무신뢰 재귀 증명 시스템입니다.
- [뷰잉 키](/zcash-tech/viewing-keys): 거래정보 보호 거래를 선택적으로 공개합니다.
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets): FROST가 지출 및 발행 권한을 관리하는 데 도움이 되는 방식을 알아보세요.
- [Zcash 지갑 동기화](/zcash-tech/zcash-wallet-syncing): Zcash 프라이버시 인프라의 또 다른 핵심 요소입니다.

## 더 알아보기

- [Coinbase: 임계값 서명](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Shamir 비밀 공유: 설명 및 예시](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Schnorr 디지털 서명에 관한 짧은 동영상](https://youtu.be/r9hJiDrtukI?t=19)
