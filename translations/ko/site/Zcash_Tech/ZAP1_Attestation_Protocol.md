# ZAP1 증명 프로토콜

ZAP1를 사용하면 애플리케이션이 배포, 결제(payment) 또는 자금 이체와 같은 일이 발생했음을 세부 정보를 공개하지 않고도 증명(proof)할 수 있습니다. 이벤트는 Merkle 트리(tree)로 해시되며, 트리의 루트(root)만 거래정보 보호 메모(shielded memo) 안에 Zcash에 기록됩니다. 증명을 보유한 사람은 누구나 체인(chain)을 기준으로 증명을 확인할 수 있습니다. 이벤트 데이터는 비공개로 유지됩니다.

> **상태:** ZAP1는 오픈 소스 타사 프로젝트이며, 승인된 Zcash 표준이 아닙니다. ZIP 초안인 [PR #1243](https://github.com/zcash/zips/pull/1243)은 2026년 11월에도 검토를 위해 공개된 상태였습니다.

## 작동 방식

1. **이벤트 유형을 등록합니다.** 운영자는 관심 있는 이벤트(배포, 결제, 자금 이체)를 정의하고 자체 ZAP1 인스턴스로 전송합니다.
2. **각 이벤트를 해시합니다.** 모든 이벤트는 도메인 분리(domain-separated) BLAKE2b-256을 사용해 해시된 리프(leaf)가 되며, 리프는 Merkle 트리에 추가됩니다.
3. **루트를 앵커링합니다.** 임계값(threshold)에 도달하면 루트를 `ZAP1:09` 메모로 인코딩해 거래정보 보호 Orchard 거래(transaction)로 전송합니다.
4. **검증합니다.** 리프 해시가 있는 사람은 누구나 운영자를 신뢰하지 않고도 리프에서 루트까지, 그리고 온체인(on-chain) 앵커(anchor)까지 이어지는 경로를 따라갈 수 있습니다.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

각 운영자는 자체 키, 트리, 앵커를 사용하는 인스턴스를 각각 운영합니다. 운영자 간에 공유되는 것은 없습니다.

## 주요 특징

- **애플리케이션에 종속되지 않음:** 모든 Zcash 운영자는 자체 이벤트 유형과 개인화 문자열을 정의할 수 있습니다.
- **프라이버시 보호:** 이벤트 페이로드는 먼저 해시되므로 해시만 체인에 전달됩니다.
- **독립적으로 검증 가능:** 증명을 확인하는 데는 증명 번들과 체인 접근 권한만 필요하며, 운영자로부터 제공받는 것은 없습니다.
- **ZIP 302을 향해 나아가는 중:** 현재 `ZAP1:09` 메모는 과도기적 형식입니다. 명시된 목표는 해당 ZIP이 확정되면 증명을 [ZIP 302](https://zips.z.cash/zip-0302) 페이로드 유형으로 등록하는 것입니다.

## 구현 현황

| 구성 요소 | 세부 정보 |
|---|---|
| 참조 구현 | Rust, MIT 라이선스 적용 |
| 검증 SDK | crates.io의 Rust 크레이트(crate), WASM 빌드 포함 |
| JavaScript SDK | npm에 게시됨 |
| 메모 디코더 | ZAP1, ZIP 302 TVLV, 텍스트, 바이너리 및 빈 메모를 식별 |
| 적합성 테스트 키트 | API 검사 29개 및 프로토콜 검사 14개 |
| 다자간 앵커링 | 앵커 브로드캐스트를 위한 FROST 2-of-3 임계값 서명(threshold signing) 설계 |

2026년 3월 기준, 프로젝트에는 메인넷 앵커 4개가 등록되어 있었으며 이를 통해 리프 14개를 다뤘습니다. 이 수치는 해당 시점의 자료입니다. 최신 수치는 프로젝트 저장소에서 확인하세요.

## 자료

- [소스 코드](https://github.com/Frontier-Compute/zap1)
- [프로토콜 사양](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [운영자 가이드](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [검증 SDK (`zap1-verify`)](https://crates.io/crates/zap1-verify)
- [메모 디코더 (`zcash-memo-decode`)](https://crates.io/crates/zcash-memo-decode)
- [ZIP 초안, PR #1243](https://github.com/zcash/zips/pull/1243)
