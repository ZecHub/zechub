[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Zcash 주소 시각화

## 요약

- 접두사는 주소 유형을 알려줍니다: `t1`는 투명, `zs`는 Sapling, `u1`은 통합 주소입니다.
- 통합 주소(UA)에는 하나 이상의 수신자가 들어갑니다. 수신자가 많을수록 주소가 길어지고 QR 코드가 더 촘촘해집니다.
- 이 페이지에 있는 5개의 통합 주소는 서로 관련 없어 보이지만, 같은 3가지 수신자를 서로 다르게 조합해 사용합니다.
- `u1` 주소에 어떤 수신자가 들어 있는지는 주소만 보고 알 수 없습니다. 소프트웨어로 디코딩해야 합니다.
- 별도의 Ironwood 주소는 없습니다. 지갑은 이제 Orchard 수신자에 대한 결제를 Ironwood 풀로 보내며, 기존 통합 주소도 계속 사용할 수 있습니다.
- 여기에 있는 주소는 예시입니다. 이 주소로 ZEC를 보내지 마세요.

## 핵심 설명

Zcash는 투명 거래, 거래정보 보호 거래, 혼합형 [거래](/using-zcash/transactions)를 지원합니다. 하나의 풀 안에서 이루어지는 완전히 거래정보 보호된 거래는 발신자, 수신자, 금액을 숨깁니다. 투명 주소가 관련된 거래는 이 정보의 일부 또는 전부를 드러내며, 거래정보 보호 구역 간 자금 이동은 금액을 드러냅니다.

[ZIP 316](https://zips.z.cash/zip-0316)에서 정의한 통합 주소에는 투명 수신자와 거래정보 보호 수신자를 모두 담을 수 있습니다. 수신자는 특정 프로토콜을 사용해 결제하는 방법을 지갑에 알려주는 주소의 일부입니다.

### 주요 주소 유형 3가지

#### 투명

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35자:

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78자:

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### 수신자 3가지가 모두 포함된 통합 주소

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213자:

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

QR 코드는 더 긴 주소를 저장하기 위해 더 많은 모듈(작은 사각형)이 필요합니다. 같은 크기로 인쇄하면 각 사각형은 더 작아집니다.

Orchard와 Ironwood에는 자체 주소 형식이 없습니다. Orchard 수신자는 항상 통합 주소 안에 있으며, 이제 해당 수신자로 들어오는 결제는 Ironwood 풀에 도착합니다.

### 조합이 달라도 같은 수신자

지갑은 포함할 수신자를 선택할 수 있습니다. 아래 4개의 주소는 위의 213자 주소에 있는 수신자를 재사용합니다.

#### 투명 및 Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141자:

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### 투명 및 Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141자:

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling 및 Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178자:

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Orchard만 포함

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106자:

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### 7가지 주소 비교

| 주소 유형 | 투명 | Sapling | Orchard | 문자 수 |
|---|---|---|---|---|
| 투명 | 예 | 아니요 | 아니요 | 35 |
| Sapling | 아니요 | 예 | 아니요 | 78 |
| 통합 | 예 | 예 | 예 | 213 |
| 통합 | 예 | 예 | 아니요 | 141 |
| 통합 | 예 | 아니요 | 예 | 141 |
| 통합 | 아니요 | 예 | 예 | 178 |
| 통합 | 아니요 | 아니요 | 예 | 106 |

통합 주소 2개의 길이가 같은 이유는 Sapling 수신자와 Orchard 수신자의 크기가 각각 43바이트로 같기 때문입니다. 투명 수신자는 20바이트입니다.

단독 주소도 일치합니다. 213자 주소를 디코딩하면 `t1` 주소와 `zs1` 주소에 인코딩된 것과 같은 투명 수신자와 Sapling 수신자를 찾을 수 있습니다.

### Ironwood 이후 결제가 도착하는 곳

발신자의 지갑은 지원하는 수신자 중 가장 적합한 것을 사용합니다. 먼저 Orchard, 그다음 Sapling, 마지막으로 투명 수신자입니다. 2026년의 업그레이드 2건으로 자금이 도착하는 풀이 바뀌었습니다.

| 수신자 | 새 결제가 도착하는 곳 |
|---|---|
| Orchard | Ironwood 풀. 2026년 7월 28일 NU6.3부터 ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | Sapling 풀. 단, 이미 해당 풀에 있는 자금에서만 받을 수 있습니다. 2026년 12월 17일 NU8부터 ([ZIP 219](https://zips.z.cash/zip-0219)) |
| 투명 | 결제가 공개되는 투명 풀 |

[Ironwood](/zcash-tech/ironwood)는 현재 주요 거래정보 보호 풀입니다. 주소 형식은 바뀌지 않았으므로 ([ZIP 229](https://zips.z.cash/zip-0229)), 업그레이드 전에 만들어진 이 페이지의 예시도 여전히 유효합니다.

- **통합 주소에 Orchard 수신자가 있다면** 계속 사용하셔도 됩니다. Ironwood에 도착하는 결제를 찾을 수 있도록 지갑을 최신 상태로 유지하세요.
- **투명 수신자와 Sapling 수신자만 있다면** Ironwood 자금에서 오는 거래정보 보호 결제를 받을 수 없습니다. 최신 지갑에서 Orchard 수신자가 포함된 새 주소를 만드세요. ZIP 219는 새 통합 주소에서 Sapling 수신자를 제외할 것도 지갑에 권고합니다.

기존 Orchard 풀에서는 자금을 꺼내기만 할 수 있습니다. 지갑에 아직 그 풀의 자금이 표시된다면 마이그레이션 옵션으로 Ironwood로 옮기세요. 옮기는 금액은 공개됩니다.

### 비슷한 주소가 서로 다르게 보이는 이유

통합 주소를 텍스트로 표시하기 전에 그 내용은 F4Jumble이라는 뒤섞기 과정을 거칩니다. 내용이 조금만 바뀌어도 문자열 전체가 달라집니다. 그래서 5개의 예시는 수신자를 공유하는데도 `u1` 뒤로는 공통점이 전혀 없습니다.

이 뒤섞기 과정은 아무것도 숨기지 않습니다. 누구나 통합 주소를 디코딩해 수신자를 확인할 수 있습니다. 수신자를 공유하는 주소 2개를 다른 사람에게 알려주면, 두 주소를 비교해 둘 다 귀하의 것임을 알아낼 수 있습니다. 각 사람마다 지갑에 새 수신자가 포함된 새 주소를 생성하도록 요청하세요.

디코딩 단계는 [통합 주소(ZIP 316) 검증](/zcash-tech/unified-addresses)을 참조하세요.

## 시각화 / 비유

열쇠가 최대 3개 들어 있는 열쇠고리를 불투명한 상자에 봉인했다고 상상해 보세요. 상자 크기로 열쇠가 몇 개 들어 있는지는 짐작할 수 있지만, 어떤 열쇠인지는 볼 수 없습니다. 서로 완전히 달라 보이는 상자 2개에 같은 열쇠의 복사본이 들어 있을 수도 있습니다.

상자는 통합 주소이고, 열쇠는 그 주소의 수신자입니다.

## 흔히 하는 실수

- **`u1` 접두사만 보고 프라이버시를 판단하기.** 주소에 투명 수신자가 포함되어 있을 수 있으며, 그 수신자로 보내는 결제는 공개됩니다.
- **문자열이 다르면 지갑도 다르다고 생각하기.** 서로 관련 없어 보이는 통합 주소에 같은 수신자가 들어 있을 수 있습니다.
- **Ironwood 주소를 찾기.** Ironwood는 통합 주소 안의 Orchard 수신자를 사용합니다. `u1` 주소는 업그레이드 전과 동일한 모양입니다.

## 참고 자료

- [ZIP 316: 통합 주소 및 통합 viewing key](https://zips.z.cash/zip-0316)
- [ZIP 229: 버전 6 거래 형식](https://zips.z.cash/zip-0229), Ironwood 및 주소 형식에 관한 문서
- [ZIP 326: 지갑에 미치는 NU6.3의 영향](https://zips.z.cash/zip-0326) (초안)
- [ZIP 219: Sapling 체인 값 풀에 새 가치를 추가하는 기능 비활성화](https://zips.z.cash/zip-0219) (초안 상태, NU8부터 메인넷에서 활성화)
- [Orchard 설계 노트: 키와 주소](https://zcash.github.io/orchard/design/keys.html)
- [거래 프라이버시](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e), Hanh Huynh Huu, 2022년

## 관련 페이지

- [통합 주소](/using-zcash/unified-addresses): 통합 주소의 일상적인 사용법.
- [통합 주소(기술)](/zcash-tech/unified-addresses): 형식을 인코딩하고 확인하는 방법.
- [Zcash 주소](/zero-to-zero-knowledge/zcash-addresses): 주소 유형을 처음 접하는 사람을 위한 소개.
- [Ironwood](/zcash-tech/ironwood): 현재 주요 거래정보 보호 풀과 이 풀이 만들어진 이유.
- [거래정보 보호 구역](/using-zcash/shielded-pools): 각 풀이 어떤 용도인지, 현재 상태는 어떤지 설명합니다.
- [Orchard](/zcash-tech/orchard): Orchard 수신자의 기반이 되는 프로토콜.
