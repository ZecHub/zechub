<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Halo

Halo는 계산을 올바르게 수행했다는 사실을 계산에 사용된 데이터를 공개하지 않고 증명하는 방법이며, 시스템을 설정하기 위한 비밀 의식도 필요하지 않습니다. Sean Bowe는 Electric Coin Company에서 이를 발견했으며, 이를 실제로 구현한 Halo 2는 Zcash의 Orchard 거래정보 보호 구역에서 사용하는 증명 시스템입니다.

## 한눈에 보기

- Halo는 트러스트 셋업이 필요 없고 재귀를 지원하는 영지식 증명 시스템(Zero-knowledge proof system, zk-SNARK)입니다.
- Sean Bowe가 이를 발견했습니다([Halo 논문](https://eprint.iacr.org/2019/1021.pdf)). Halo 2는 Rust 구현입니다.
- Zcash는 Orchard 풀에서 Halo 2를 사용합니다. 이 풀은 2022년 5월 31일 NU5와 함께 활성화되었습니다(Ironwood, NU6.3부터는 지출만 가능).
- [MIT 및 Apache 2.0](https://github.com/zcash/halo2#readme)에 따라 오픈 소스로 공개되어 있습니다.

## 2026년에 일어난 일

Halo 2는 2026년에 처음으로 심각한 보안 사고를 겪었습니다. 5월 29일, 연구자들은 Orchard 회로에서 건전성 버그를 발견했습니다. 변수 기반 스칼라 곱셈을 수행하는 가젯에 제약 조건이 빠져 있었습니다(CVE-2026-54496). 이론적으로 부정직한 증명자가 유효해 보이는 증명을 위조할 수 있었으며, 그 결과 Orchard 풀 안의 가치를 생성하거나 훔칠 수 있었습니다. 이 버그는 NU5가 2022년에 활성화된 이후 계속 존재했습니다. 실제로 악용되었다는 증거는 없습니다.

- **6월 2일:** 긴급 소프트 포크로 Orchard 거래를 일시 중지했습니다.
- **6월 3일:** [NU6.2](/zcash-tech/nu6-2)가 회로를 수정하고(`halo2_gadgets` 0.5.0 및 `orchard` 0.14.0) Orchard를 다시 활성화했습니다.
- **7월 28일:** [Ironwood(NU6.3)](/zcash-tech/ironwood)가 새 풀을 추가했고, Orchard는 지출 전용이 되었습니다.

공개된 보안 권고문은 회로 가젯 하나에서 제약 조건이 빠진 문제를 설명합니다. 또한 피해 규모는 풀에서 나갈 수 있는 가치의 양을 제한하는 턴스타일(turnstile)로 제한되었다고 설명합니다. 턴스타일은 풀에서 빠져나갈 수 있는 가치의 상한을 정하는 장치입니다. 2026년 7월 zkSecurity는 Tachyon Foundation의 의뢰로 수정된 코드(orchard 0.14.0 및 halo2_gadgets 0.5.0)를 [감사](https://reports.zksecurity.xyz/reports/zcash-orchard/)했으며, 보고서는 감사 결과가 배포된 Orchard 프로토콜의 보안에 영향을 주지 않는다고 밝혔습니다.

## Halo가 중요한 이유

### 트러스트 셋업 불필요

이전 Zcash 풀에서는 공개 매개변수를 만들기 위해 일회성 의식이 필요한 증명 시스템(Sprout에는 BCTV14, Sapling에는 Groth16)을 사용했습니다. 해당 매개변수의 비밀, 즉 “독성 폐기물(toxic waste)”이 보관되었다면 누군가 증명을 위조할 수 있었습니다. 의식은 신중하게 진행되었지만, 비밀이 파기되었다고 모두가 믿어야 했습니다.

Halo는 이 단계를 없앱니다. 의식도 비밀도 없으므로 파기할 것이 없고, 다음 업그레이드 때 같은 위험이 반복될 가능성도 없습니다.

### 재귀

재귀적 증명 구성(recursive proof composition)이란 하나의 증명이 다른 증명들을 보증할 수 있다는 뜻입니다. 따라서 검증된 방대한 작업을 빠르게 확인할 수 있는 작은 증명 하나로 압축할 수 있습니다. Halo 이전에는 이를 위해 트러스트 셋업이나 많은 계산이 필요했습니다.

Halo의 핵심 기법은 **중첩 상각(nested amortization)**입니다. 이 기법은 타원 곡선의 주기를 거치며 어려운 문제의 여러 인스턴스를 반복해서 하나로 합쳐, 증명이 자기 자신을 효율적으로 추론할 수 있게 합니다.

이렇게 생각해 볼 수 있습니다. 새 도장 하나가 그 아래에 쌓인 도장 전체를 인증하므로, 마지막 도장만 확인하면 전체 도장을 신뢰할 수 있습니다.

## Halo 2의 작동 방식

Halo 2는 Halo의 아이디어를 실용적인 Rust 라이브러리로 구현하며, 세 가지 요소로 구성됩니다.

1. **다항식 커밋먼트 방식(polynomial commitment scheme)**(내적 논증). 이를 통해 증명자는 짧은 값으로 다항식에 커밋하고, 나중에 검증자가 지정한 지점에서 다항식이 어떤 값을 계산하는지 증명할 수 있습니다.
2. **PLONK 스타일의 증명 시스템.** 이를 통해 설계자는 애플리케이션의 요구에 맞는 효율적인 구현을 유연하게 만들 수 있습니다.
3. **누적 방식(accumulation scheme).** 새 증명은 누산기(accumulator)라는 객체에 추가되며, 추가할 때마다 이전 상태를 바탕으로 추론합니다. 그러면 현재 누산기를 확인하는 것만으로 귀납적으로 이전의 모든 증명을 확인할 수 있습니다.

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Halo의 사용처

**Zcash.** Orchard 거래정보 보호 구역은 Halo 2를 사용합니다. [프로젝트 Tachyon](/zcash-tech/project-tachyon)는 증명 수반 데이터(proof-carrying data)를 기반으로 합니다. 이는 Halo의 재귀 덕분에 실용화된 기법으로, 검증을 scaling하는 데 사용됩니다.

**기타 프로젝트.** Halo 2는 MIT 및 Apache 2.0에 따라 오픈 소스로 공개되어 누구나 이를 기반으로 개발할 수 있습니다. 2021년 Electric Coin Company는 Protocol Labs, Filecoin Foundation 및 Ethereum Foundation과 Halo 연구 개발을 모색하기 위한 협약을 발표했습니다([발표](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)). 이 페이지에는 현재 이를 사용하는 프로젝트가 나열되어 있지 않습니다.

## 흔히 하는 오해

| 흔히 하는 오해 | 실제 내용 |
| --- | --- |
| “Halo는 Zcash가 기다리는 향후 업그레이드다.” | Orchard는 2022년 NU5 이후 Halo 2에서 작동해 왔습니다. |
| “2026년 Orchard 버그는 Halo 자체의 결함이었다.” | 보안 권고문은 Orchard 회로의 가젯 하나에서 제약 조건이 빠진 문제라고 설명합니다. 이 문제는 NU6.2에서 수정되었으며, 악용되었다는 증거는 없습니다. |
| “Halo 2와 Halo 논문은 같은 것이다.” | 논문은 중첩 상각을 설명합니다. Halo 2는 누적 방식과 PLONK 스타일의 산술을 사용하는 Rust 구현입니다. |

## 관련 페이지

- [zk-SNARKs](/zcash-tech/zk-snarks): Halo가 속하는 일반 기술
- [NU6.2](/zcash-tech/nu6-2) 및 [Ironwood](/zcash-tech/ironwood): Orchard 버그 이후의 수정 사항과 새 풀
- [턴스타일](/zcash-tech/the-turnstile): 감사 대상인 풀 사이에서 가치가 이동하는 방식
- [프로젝트 Tachyon](/zcash-tech/project-tachyon): 증명 수반 데이터에 기반한 scaling 작업
- [Zcash 거래정보 보호 자산](/zcash-tech/zcash-shielded-assets): Orchard의 확장

## 더 알아보기

- [기술 설명: Zcash의 Halo](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Dystopia Labs에서 제공하는 Sean Bowe의 설명](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [ZKP 및 Halo 2 소개, Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Daira 및 str4d와 함께하는 Halo 2, ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [PLONK 개요](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**문서**

- [Halo 2 책](https://zcash.github.io/halo2/)
- [Halo 2, GitHub](https://github.com/zcash/halo2)
- [Halo 2 자료](https://github.com/mhchia/awesome-halo2)
- [보안 권고문 GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0), orchard 0.14.0 릴리스 노트
- [Zcash 감사: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/), zkSecurity, 2026년 7월
