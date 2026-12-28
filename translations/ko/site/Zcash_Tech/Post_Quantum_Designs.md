<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# 양자 내성 설계

## 요약

- [양자 내성 Zcash](https://zcash.github.io/pqzcash/) 사이트는 Zcash 거래정보 보호 프로토콜을 양자 내성으로 만들 후보 설계를 위한 공개 연구 자료실입니다.
- 증명 시스템과 커밋먼트 체계를 문서화하고 비교합니다(Ragu 및 Project Tachyon 관련 작업 포함).
- 주요 후보로는 격자 기반 **Kishu**, 해시 기반 **Hinoki**와 **Tanuki**가 있습니다. Hinoki는 프로토타입이 있으며, 나머지는 현재 성능 모델만 있습니다.
- 채택 결정은 내려지지 않았습니다. 변경하려면 커뮤니티 합의, ZIP, 네트워크 업그레이드가 필요합니다.
- 이 작업은 이미 진행 중인 단계들을 보완합니다. Ironwood(ZIP 2005)의 양자 복구 가능 노트와 Bonsai(NU8)을 통한 양자 내성 투명 서명이 이에 해당합니다.

## 개요

[양자 내성 Zcash](https://zcash.github.io/pqzcash/)은 Daira-Emma Hopwood의 제안서를 문서화하는 작업으로 시작해 여러 조직이 함께하는 자료실로 발전했습니다. 주요 문서는 저장소에서 발행된 책입니다. 관련 모델, 데이터, 노트도 함께 제공됩니다.

이 사이트는 해당 자료가 연구와 분석임을 분명히 밝힙니다. 모든 후보를 실제로 배포할 수 있는 것은 아니며, 이산 로그 취약성에 관한 지식이 발전함에 따라 절충점도 달라질 수 있습니다. 설계에 관한 주장에 대한 형식 검증은 향후 포함할 예정입니다.

소스 저장소: [github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## 주요 후보

현재 세 가지 증명 시스템 변형을 중점적으로 다룹니다.

- **Kishu** — 격자 기반
- **Hinoki** — 해시 기반(프로토타입 구현이 있음)
- **Tanuki** — 해시 기반(성능 모델만 있음)

이 책은 Project Tachyon와 관련된 증명 동반 데이터 체계인 Ragu과 같은 구성에 적합한 커밋먼트 체계도 살펴보고, 격자 기반 및 해시 기반 선택지를 현재의 양자 이전 기준선과 비교합니다.

## 로드맵에서의 위치

Zcash의 양자 내성 전환은 단계적으로 진행됩니다.

1. **이미 적용됨** — Ironwood(NU6.3)에서 양자 복구 가능 노트(ZIP 2005)를 도입했습니다. 이를 통해 Ironwood 풀에 있는 노트 보유자는 타원 곡선 가정이 안전하지 않게 될 경우 복구 경로를 이용할 수 있습니다. 이는 복구 가능성을 제공하는 것이며, 완전한 양자 내성을 갖추는 것은 아닙니다.
2. **곧 적용 예정** — Bonsai은 투명 주소에 양자 내성(해시 기반) 서명을 제공하며, NU8을 목표로 합니다.
3. **장기 과제** — 완전한 양자 내성 거래정보 보호 구성(양자 공격자에 견디는 증명, 서명, 커밋먼트)입니다. 양자 내성 Zcash에 문서화된 설계가 이 단계에 해당합니다.

관련 작업으로는 Project Tachyon(부수 효과로 양자 내성 프라이버시를 갖춘 scaling)과 Shielded Labs에서 진행하는 고도 보증 양자 내성 암호 연구인 Epoch가 있습니다.

## 관련 페이지

- [양자 컴퓨터 시대 이후의 보안 Zcash](/zcash-tech/post-quantum-security)
- [Zcash은 양자 컴퓨터 시대 이후에도 안전한가요?](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [프로젝트 Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## 외부 링크

- [양자 내성 Zcash 책](https://zcash.github.io/pqzcash/)
- [pqzcash 저장소](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005) (양자 복구 가능성)
- [Bonsai](https://bonsai.zakura.com/)
- [Project Tachyon](https://tachyon.z.cash/)
