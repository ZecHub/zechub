<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Equihash

> Equihash는 Zcash 채굴자가 블록을 생성하기 위해 푸는 작업 증명 퍼즐입니다. Zcash는 2016년 10월 체인이 시작된 이후 n = 200, k = 9 매개변수로 이 퍼즐을 사용해 왔습니다.

이 글에서 알아볼 내용: Equihash 채굴자가 실제로 푸는 퍼즐, 푸는 데는 많은 메모리가 필요하지만 확인에는 거의 필요하지 않은 이유, 해답이 블록의 어느 위치에 들어가는지, 난이도가 25초마다 블록이 생성되도록 유지하는 방식, 그리고 2018년 채굴 하드웨어 논쟁이 어떻게 마무리되었는지 살펴봅니다.

Equihash는 룩셈부르크 대학교의 Alex Biryukov와 Dmitry Khovratovich가 설계하고 2016년 2월 NDSS 심포지엄에서 발표한 메모리 집약적 작업 증명 방식입니다. 이 방식은 일반화된 생일 문제에 기반합니다. 긴 의사 난수 문자열 목록에서 XOR 결과가 0이 되는 작은 그룹을 찾는 문제입니다. Zcash 개발자들은 2016년 4월 테스트넷 알파에 이 방식을 추가해 Bitcoin이 사용하던 SHA-256d 작업 증명 방식을 대체했습니다. [프로토콜 명세](https://zips.z.cash/protocol/protocol.pdf)는 그 의도를 이렇게 요약합니다. Zcash “Equihash 메모리 집약적 작업 증명 알고리즘을 사용해 채굴 중앙화 문제를 해결하려 했습니다.”

이것이 중요한 이유. 작업 증명은 Zcash의 역사를 다시 쓰는 데 큰 비용이 들게 합니다. 모든 블록에는 유효한 Equihash 해답이 포함되어야 하며, 노드는 누적 작업량이 가장 큰 유효 체인을 따릅니다. 퍼즐의 선택은 어떤 하드웨어로 채굴할 수 있는지도 결정합니다. 이 때문에 Equihash는 커뮤니티의 가장 큰 논쟁 중 하나의 중심에 있었습니다.

## 요약

- **무엇인가요:** 일반화된 생일 문제에 기반한 메모리 집약적 작업 증명입니다([Biryukov와 Khovratovich, 2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)).
- **Zcash 버전:** 메인넷과 테스트넷에서 n = 200, k = 9를 사용합니다. 해답은 BLAKE2b로 블록 헤더에서 생성한 200비트 문자열 2,097,152개 목록의 위치 512개입니다.
- **설계상 비대칭:** Zcash의 2016년 채굴자 도전 과제에 참여한 솔버는 해답 대부분을 찾는 데 최소 144 MiB의 RAM이 필요했으며, 한 번 실행할 때 평균 약 1.88개의 해답을 찾습니다. 노드는 문자열 512개만 다시 계산해 해답을 확인합니다.
- **블록 검사:** 1,344바이트 해답은 블록 헤더에 들어가며, 헤더 전체의 SHA-256d 해시는 `nBits`에 인코딩된 타깃 이하이어야 합니다.
- **난이도:** 블록이 생성될 때마다 다시 계산됩니다. [NU7](./NU7.md) 이후에는 25초마다 블록 하나가 생성되도록 하며, 최근 블록 102개의 평균을 사용합니다.
- **ASIC:** Equihash 채굴 하드웨어는 2018년에 등장했습니다. 당시 Zcash Foundation가 주관한 커뮤니티 패널은 ASIC 저항성을 우선 과제로 삼지 않기로 투표했고, Zcash는 작업 증명 방식을 변경하지 않았습니다.
- **앞으로의 전망:** [Crosslink](./Crosslink_Protocol.md)는 Shielded Labs가 제안한 것으로, 작업 증명 채굴은 유지하면서 지분 증명 최종성을 추가합니다. 메인넷에서는 활성화되지 않았습니다.

## 시각적 비유

채굴하려는 블록에 따라 달라지는 200개 기호의 무작위 패턴이 각각 인쇄된 카드 약 200만 장을 받았다고 상상해 보세요. 카드의 패턴을 포개었을 때 완전히 상쇄되는 카드 512장을 찾아야 합니다. 실용적인 방법은 여러 라운드에 걸쳐 작업하는 것입니다. 처음 20개 기호가 일치하는 카드끼리 짝을 짓고, 다음 20개 기호가 일치하는 짝끼리 묶는 식으로 총 9라운드를 진행합니다. 카드를 펼쳐 놓을 아주 큰 작업대가 필요한데, 이 작업대가 바로 메모리입니다. 답을 확인하는 사람에게는 작업대가 필요하지 않습니다. 카드 번호 512개만 받아 해당 카드만 다시 출력한 다음 패턴이 상쇄되는지, 짝이 올바른 순서로 만들어졌는지 확인하면 됩니다.

## 채굴자가 해답을 찾는 방법

규칙은 [프로토콜 명세](https://zips.z.cash/protocol/protocol.pdf)의 7.7.1절과 5.4.1.11절에 있습니다.

1. **해답을 제외한 헤더를 가져옵니다.** 입력값은 블록 버전, 이전 블록 해시, Merkle 루트, 블록 커밋먼트 해시, 시간, `nBits`, 그리고 32바이트 논스입니다.
2. **목록을 생성합니다.** n과 k 값 및 `ZcashPoW`로 개인화한 BLAKE2b를 입력값과 카운터에 적용합니다. 한 번 호출할 때마다 50바이트, 즉 200비트 문자열 2개가 생성되므로 1,048,576번 호출하면 문자열 2,097,152개로 이루어진 목록 전체가 만들어집니다.
3. **목록에서 해답을 찾습니다.** 문자열의 XOR 결과가 0이 되는 목록 내 서로 다른 위치 512개를 찾습니다. Equihash에는 알고리즘 바인딩이라는 규칙이 추가되어 있습니다. 해답 내에서 2개, 4개, 8개 등의 문자열을 정렬된 그룹으로 묶어 최대 256개까지 확장할 때마다 해당 그룹의 XOR 결과는 각각 20, 40, 60 등의 비트부터 최대 160비트까지 0으로 시작해야 하며, 모든 그룹의 두 절반은 정해진 순서를 따라야 합니다. 설계자들은 같은 목록에서 다른 방법으로 다수의 추가 해답을 저렴하게 만들지 못하도록, 또 같은 위치 집합을 다른 순서로 다시 제출하지 못하도록 이 규칙을 추가했습니다.
4. **패킹합니다.** 각 위치를 21비트 숫자로 씁니다. 512 × 21비트는 1,344바이트입니다.
5. **난이도 조건을 확인합니다.** 해답을 헤더에 넣고 헤더 전체를 SHA-256d로 해시합니다. 결과가 타깃 이하이면 블록은 작업 증명 검사를 통과합니다. 그렇지 않으면 논스를 바꾸고 다시 시작합니다. 한 번 실행하면 평균 약 1.88개의 유효한 해답을 찾으며([Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)), 각각의 해답에 대해 타깃 조건을 개별적으로 확인합니다.

## 블록에서 해답이 들어가는 위치

Zcash 블록 헤더는 Bitcoin의 형식을 따르며, 여기에 커밋먼트 필드와 더 큰 논스, Equihash 해답이 추가됩니다(프로토콜 명세 7.6절).

| 필드 | 바이트 | 포함 내용 |
|---|---|---|
| `nVersion` | 4 | 블록 버전, 현재 4 |
| `hashPrevBlock` | 32 | 이전 블록 헤더의 SHA-256d 해시 |
| `hashMerkleRoot` | 32 | 블록 거래의 Merkle 루트 |
| `hashBlockCommitments` | 32 | NU5 이후에는 체인 기록 루트와 거래 권한 부여 데이터의 루트 해시([ZIP 244](https://zips.z.cash/zip-0244))이며, 이전 업그레이드에서는 이 필드를 다른 루트에 사용했습니다 |
| `nTime` | 4 | Unix 시간 형식의 타임스탬프 |
| `nBits` | 4 | 간결한 형식으로 표시한 타깃. Bitcoin과 같은 형식입니다 |
| `nNonce` | 32 | 채굴자가 시도마다 바꾸는 자유 필드(Bitcoin에서는 4바이트) |
| `solutionSize` | 3 | 항상 1,344 |
| `solution` | 1,344 | Equihash 해답 |

헤더 하나의 크기는 1,487바이트입니다. 크기 필드에는 가능한 한 짧은 인코딩을 사용해야 합니다. 명세는 그 이유를 설명합니다. 그렇지 않으면 채굴자가 같은 해답을 여러 방식으로 인코딩해 타깃 조건을 반복해서 확인할 수 있기 때문입니다.

## 해답을 찾을 때는 메모리가 필요하지만 확인할 때는 필요하지 않은 이유

- **해답 찾기.** 라운드별 방법(바그너 알고리즘)은 전체 목록과 조합 결과를 메모리에 유지하고, 각 라운드에서 이를 정렬합니다. [가 2016년 11월 Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)를 위해 발표한 분석은 Zcash 회사의 지원을 받았습니다. 분석 결과, Zcash의 [오픈 소스 채굴자 도전 과제](https://zodl.com/open-source-miner-winners/)에 제출된 솔버는 해답 대부분을 효율적으로 찾는 데 최소 144 MiB가 필요했으며, 128 MiB로 제한된 버전도 해답의 97%를 찾을 수 있었습니다.
- **확인하기.** 노드는 해답에 지정된 문자열 512개만 다시 계산하고 XOR 및 순서 규칙을 확인합니다. Equihash 논문은 해답의 각 문자열에 해시를 한 번씩만 계산하면 되므로 검증은 “즉시” 가능하다고 설명합니다. Zcash의 경우 512번이면 됩니다.
- **메모리가 많다고 속도가 더 빨라지는 것은 아닙니다.** 최소량을 초과한 메모리는 한 컴퓨터에서 여러 솔버 인스턴스를 동시에 실행할 수 있게 해 주는 정도의 이점만 있습니다(Openwall).
- **증명이 아닌 휴리스틱입니다.** Equihash의 설계자들은 메모리 사용량을 줄이면 계산량이 훨씬 늘어난다고 주장했습니다. Leo Alcock과 Ling Ren의 [2017년 메모](https://doi.org/10.1145/3140649.3140652)는 이러한 상충 관계의 한계가 알려져 있지 않다고 지적했습니다. 메모는 분석 결과에서 당장의 위협은 드러나지 않는다고 설명하고, Equihash는 보안이 형식적으로 입증되지 않은 휴리스틱 방식으로 다뤄야 한다고 결론 내렸습니다.

## 난이도와 블록 생성 시간

Bitcoin과 달리 Zcash는 블록이 생성될 때마다 타깃, 즉 난이도를 다시 계산합니다. 이 규칙은 DigiShield v3/v4를 단순화한 것으로(프로토콜 명세 7.7.3절):

1. 최근 블록 102개의 평균 타깃을 구합니다(NU7 이전에는 17개였습니다).
2. 각 끝에서 블록 11개의 중간 타임스탬프를 사용해 해당 블록이 생성되는 데 걸린 시간을 측정합니다. 단일 타임스탬프는 사용하지 않습니다.
3. 예상 시간과의 차이를 완화해 반영합니다. 차이의 4분의 1만 적용합니다.
4. 결과를 예상 시간의 84%에서 132% 사이로 제한합니다. 따라서 새 타깃은 평균 타깃보다 최대 16% 낮거나 32% 높을 수 있습니다.
5. 측정 시간과 예상 시간의 비율을 평균 타깃에 적용하되, 규칙에서 허용하는 가장 쉬운 타깃을 넘지 않도록 합니다.

블록 간 예상 시간은 두 차례 변경되었습니다.

| 적용 시점 | 목표 간격 | 평균 계산 구간 |
|---|---|---|
| 출시 시점, 2016년 10월 | 150초 | 블록 17개(2,550초) |
| [Blossom](./Blossom.md), 블록 653,600, 2019년 12월([ZIP 208](https://zips.z.cash/zip-0208)) | 75초 | 블록 17개(1,275초) |
| [NU7](./NU7.md), 블록 3,543,405, 2026년 11월([ZIP 218](https://zips.z.cash/zip-0218)) | 25초 | 블록 102개(2,550초) |

[ZIP 218](https://zips.z.cash/zip-0218)는 평균 계산 구간을 블록 102개로 늘려 실제 시간 2,550초 동안 난이도가 다시 완화되어 변하도록 했습니다. 출시 시점에도 같은 방식이었습니다. 제안서에는 두 가지 이유가 있습니다. 난이도 조작 공격을 더 쉽게 만들지 않고, 짧은 기간의 블록 생성 시간 변동을 줄이기 위해서입니다.

채굴자에게 중요한 다른 규칙은 다음과 같습니다.

- **타임스탬프:** 블록 시간은 이전 블록 11개의 중간 시간보다 늦어야 하며, 그 시간보다 90분 넘게 앞서서는 안 됩니다. 노드는 자체 시각보다 2시간 넘게 앞선 날짜의 블록도 거부합니다.
- **테스트넷에만 적용:** 테스트넷에서는 블록 시간이 이전 블록보다 450초 넘게 늦으면 최소 난이도로 채굴할 수 있습니다. 메인넷에는 이런 규칙이 없습니다.
- **최선의 체인:** 각 블록의 작업량은 타깃에 반비례하며, 노드는 총 작업량이 가장 큰 유효 체인을 따릅니다.

## 실제 채굴

- **풀**은 Zcash 버전의 Stratum 프로토콜([ZIP 301](https://zips.z.cash/zip-0301))로 채굴자와 통신합니다. 풀은 연결마다 32바이트 논스의 첫 부분을 고정해 채굴자들이 서로 같은 작업을 반복하지 않도록 하고, 채굴자는 나머지 부분을 바꿉니다. 풀은 `mining.set_target`로 타깃을 보내고, 채굴자는 그 타깃을 충족하는 모든 해답을 `mining.submit`로 제출합니다. 풀은 이 제출물을 지분으로 계산해 채굴자에게 보상을 지급합니다.
- **해시레이트**는 초당 해답 수(Sol/s)와 kSol/s 같은 배수 단위로 측정합니다. SHA-256 코인에서 사용하는 초당 해시 수와 비교할 수 없습니다.
- **하드웨어:** GPU와 CPU로도 Equihash 솔버를 실행할 수 있지만, 같은 네트워크의 Equihash ASIC과 경쟁해야 합니다. [Zcash 채굴 가이드](/using-zcash/zcash-mining-guide)에서 하드웨어, 풀, 수익성을 다룹니다.

## ASIC과 2018년 논쟁

- **2016년 4월:** Zcash Company의 게시물 [Why Equihash?](https://zodl.com/why-equihash/)는 가까운 미래에 비용 효율적인 ASIC이 등장할 가능성은 낮다고 보며, Equihash에서 결함을 발견하면 작업 증명 방식을 다시 변경할 수도 있다고 밝혔습니다.
- **2016년 11월:** [Openwall 분석](https://www.openwall.com/articles/Zcash-Equihash-Analysis)은 Equihash가 메모리 집약적이지만 순차적 메모리 집약 방식은 아니라고 지적하고, “충분한 인센티브가 있다고 인식되면, 혹은 인식되는 즉시” 맞춤형 채굴 하드웨어가 등장할 것으로 예상했습니다.
- **2018년 5월:** Bitmain는 6월 출시 예정인 Equihash용 ASIC Antminer Z9 mini를 [발표했습니다](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash). [Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)는 ASIC 저항성을 연구하고 필요하다고 판단하면 ZIP를 준비하겠다고 밝혔습니다. Zcash Company는 [입장을 밝혔습니다](https://zodl.com/zcash-company-statement-on-asics/). Overwinter와 Sapling를 출하하는 동안에는 기술적 입장을 취하지 않지만, ZIP 절차를 거치는 업그레이드는 검토하겠다고 했습니다.
- **2018년 6월:** 몬트리올에서 열린 Zcon0에서 Zcash Foundation가 주관한 커뮤니티 거버넌스 패널은 ASIC 저항성을 우선 과제로 삼는 안에 45 대 19로 반대하고, 장기적인 선택지를 연구하는 안에 38 대 26으로 찬성했습니다([CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)).
- **결과:** 변경 사항은 없었습니다. 현재 프로토콜 명세도 여전히 n = 200, k = 9로 규정합니다. Zcash의 매개변수를 재사용한 다른 코인들은 각자 결정을 내렸습니다. 예를 들어 Bitcoin Gold는 [2018년 6월 발표](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/)에서 n = 144, k = 5인 Equihash로 전환하겠다고 밝혔습니다.

## Equihash와 Zcash의 미래

- **NU7는 퍼즐을 그대로 두었습니다.** 채굴자에게는 블록 간격, 평균 계산 구간, 블록 보조금, 수수료 분배 방식이 변경되었습니다. Equihash 매개변수는 그대로 유지되었습니다.
- **Crosslink에서도 채굴은 계속됩니다.** Shielded Labs의 [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)에 따르면 설계상 Zcash는 “작업 증명 블록체인으로 남습니다.” 채굴자는 계속 블록을 생성하고, 스테이킹된 ZEC의 지원을 받는 파이널라이저는 그 옆에 최종성 계층을 추가합니다. Crosslink는 아직 제안 단계입니다. 네트워크 업그레이드에 포함되려면 ZIP와 커뮤니티 및 코인 보유자의 강력한 지지가 필요합니다.

## 자주 하는 오해

- **“Equihash는 해시 함수입니다.”** 작업 증명 퍼즐입니다. 목록을 만들 때 BLAKE2b를 사용하고, 최종 난이도 검사에는 SHA-256d를 사용합니다.
- **“Equihash는 ASIC으로 채굴할 수 없습니다.”** 채굴할 수 있습니다. Equihash ASIC은 2018년부터 판매되었습니다.
- **“RAM이 많을수록 해시레이트가 높아집니다.”** 솔버에 필요한 양까지만 그렇습니다. 그 이상으로는 메모리가 늘어도 대부분 솔버 인스턴스를 더 많이 실행할 수 있을 뿐입니다.
- **“Sol/s는 H/s와 같습니다.”** 그렇지 않습니다. Sol/s는 Equihash 해답 수를 세며, 솔버를 한 번 실행하면 그중 약 2개를 찾습니다.
- **“NU7에서 채굴 알고리즘이 변경되었습니다.”** 그렇지 않습니다. 난이도 조정으로 블록당 작업량을 낮춰 25초마다 블록이 생성되게 했지만, 채굴자가 푸는 퍼즐은 같습니다.
- **“Crosslink가 채굴자를 대체합니다.”** 설계자들의 설명에 따르면 그렇지 않습니다. 작업 증명 위에 최종성을 추가합니다.

## 용어집

| 용어 | 쉬운 설명 |
|---|---|
| Proof of work (PoW) | 다음 블록을 추가할 사람을 결정하는 데 사용되는 퍼즐입니다. 풀기는 어렵고 확인은 쉽습니다 |
| Equihash | Zcash가 사용하는 메모리 집약적 작업 증명 방식으로, n = 200, k = 9를 사용합니다 |
| Generalized birthday problem | 목록에서 XOR 결과가 0이 되는 여러 문자열을 찾는 문제입니다. Equihash는 이를 기반으로 합니다 |
| Wagner's algorithm | 일반화된 생일 문제를 푸는 라운드별 방법입니다 |
| Algorithm binding | 라운드별 방법의 출력과 같은 형태의 해답만 허용하는 추가 Equihash 규칙입니다 |
| Nonce | 채굴자가 시도마다 바꾸는 32바이트 헤더 필드입니다 |
| Target | 헤더 해시가 넘지 않아야 하는 숫자입니다. 타깃이 낮을수록 난이도가 높습니다 |
| `nBits` | 각 블록 헤더에 저장되는 타깃의 간결한 인코딩입니다 |
| Block target spacing | 난이도가 목표로 삼는 블록 간 평균 시간입니다. NU7 이후에는 25초입니다 |
| Sol/s | 초당 해답 수로, Equihash 해시레이트의 단위입니다 |
| Stratum | 풀이 채굴자와 작업을 공유할 때 사용하는 프로토콜입니다([ZIP 301](https://zips.z.cash/zip-0301)) |
| ASIC | 여기서는 Equihash를 풀도록 만든 단일 작업용 칩입니다 |

## 자주 묻는 질문

**Zcash는 작업 증명 방식을 바꾼 적이 있나요?** 아니요. 출시 이후 매개변수는 n = 200, k = 9였습니다. Blossom와 NU7는 블록 생성 빈도를 바꿨을 뿐, 퍼즐은 바꾸지 않았습니다.

**Zcash 블록 헤더는 왜 Bitcoin의 헤더보다 훨씬 큰가요?** 대부분 1,344바이트인 Equihash 해답 때문이며, 논스도 4바이트가 아니라 32바이트입니다.

**테스트넷 블록은 왜 작업량이 거의 없이 발견되는 경우가 있나요?** 테스트넷은 블록 시간이 이전 블록보다 450초 넘게 늦으면 최소 난이도 블록을 허용합니다. 메인넷은 허용하지 않습니다.

**그래픽 카드로 Zcash를 채굴할 수 있나요?** GPU 솔버를 실행할 수는 있지만 같은 네트워크에서 ASIC과 경쟁해야 합니다. 먼저 [Zcash 채굴 가이드](/using-zcash/zcash-mining-guide)를 읽고 수익성을 확인하세요.

**Equihash는 프라이버시에 영향을 주나요?** 아니요. 작업 증명은 블록 생성을 보호합니다. 거래에서 드러나는 정보는 사용하는 거래정보 보호 구역과 주소 유형에 따라 달라집니다. [누가 사용자의 Zcash 결제](/start-here/who-can-see-your-zcash-payment)를 볼 수 있나요?를 참고하세요. (Zcash payment)

## 이해도 확인

1. Zcash Equihash 해답에는 목록의 위치가 몇 개 있으며, 왜 1,344바이트가 되나요?
2. 블록의 작업 증명은 어떤 두 가지 검사를 통과해야 하나요?
3. NU7는 왜 평균 계산 구간을 블록 17개에서 102개로 늘렸나요?
4. 2018년 6월 커뮤니티 패널은 ASIC 저항성에 대해 어떤 결정을 내렸나요?

정답: (1) 위치 512개이며 각각 21비트입니다. 512 × 21비트 = 1,344바이트입니다. (2) 해답은 유효한 Equihash 해답이어야 하며, 헤더 전체의 SHA-256d 해시는 타깃 이하이어야 합니다. (3) 블록 간격을 25초로 유지하면서 실제 시간 2,550초 동안 난이도를 완화해 변하도록 하여 난이도 조작을 더 어렵게 하고 블록 생성 시간 변동을 줄이기 위해서입니다. (4) ASIC 저항성을 우선 과제로 삼는 안에 45 대 19로 반대했고, Zcash는 Equihash를 유지했습니다.

### 참고 자료

[Equihash: 일반화된 생일 문제에 기반한 비대칭 작업 증명(NDSS 2016)](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf), [암호학 전자 인쇄물 아카이브](https://eprint.iacr.org/2015/946)에 있는 전체 버전

[Zcash 프로토콜 명세, 7.6절과 7.7절](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301: Zcash Stratum 프로토콜](https://zips.z.cash/zip-0301)

[ZIP 208: 더 짧은 블록 목표 간격](https://zips.z.cash/zip-0208)

[ZIP 218: 25초 블록 목표 간격](https://zips.z.cash/zip-0218)

[새 알파 버전 출시: Equihash와 창립자 보상(2016년 4월)](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[Why Equihash? (2016년 4월)](https://zodl.com/why-equihash/)

[Zcash의 Equihash 작업 증명 방식 사용 분석(Openwall, 2016년 11월)](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[오픈 소스 채굴자 도전 과제 수상자 발표(2016년 12월)](https://zodl.com/open-source-miner-winners/)

[Equihash 보안에 관한 메모(2017년)](https://doi.org/10.1145/3140649.3140652)

[Bitmain의 최신 암호화폐 ASIC으로 Zcash 채굴 가능(CoinDesk, 2018년 5월)](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Zcash Foundation의 Zcash ASIC 저항성 논쟁에서의 역할(2018년 5월, 보관본)](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Zcash의 ASIC 관련 입장문(2018년 5월)](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash, ASIC 저항성 반대에 대형 채굴자가 혜택(CoinDesk, 2018년 6월)](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Crosslink FAQ(Shielded Labs)](https://shieldedlabs.net/crosslink-faq/)

## 관련 페이지

| 페이지 | 관련 이유 |
|---|---|
| [Zcash 채굴 가이드](/using-zcash/zcash-mining-guide) | 채굴 하드웨어를 풀에 연결하는 방법 |
| [Zcash 채굴 풀](/using-zcash/zcash-mining-pools) | Equihash 채굴자를 받는 풀 |
| [NU7](./NU7.md) | 블록 간격을 25초로 변경한 업그레이드 |
| [Blossom](./Blossom.md) | 블록 간격을 150초에서 75초로 변경한 업그레이드 |
| [25초 블록이 실제로 바꾸는 것](/research/what-25-second-blocks-actually-change) | NU7 이후 난이도 구간과 오래된 블록 |
| [Crosslink 프로토콜](./Crosslink_Protocol.md) | 작업 증명 옆에 추가될 최종성 계층 제안 |
| [해시 함수](/zero-to-zero-knowledge/hash-functions) | Zcash 기반 기술인 BLAKE2b, SHA-256 및 기타 해시 함수 |

---
