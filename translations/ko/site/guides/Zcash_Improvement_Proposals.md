<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Improvement_Proposals.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="페이지 편집"/>
</a>

# Zcash 개선 제안

<img width="672" height="378" alt="1" src="/content-images/fbce4a28-585b-4caa-b306-4cf06bcb5977-0b61791008.webp" />



# ZIP란 무엇인가요
Zcash 개선 제안서(Improvement Proposal, ZIP)는 Zcash 커뮤니티에 정보를 제공하거나, Zcash 또는 그 프로세스나 환경을 위한 새로운 기능을 설명하는 설계 문서입니다. ZIP에는 해당 기능의 간결한 기술 사양과 기능이 필요한 이유가 포함되어야 합니다.

저희는 ZIP을 새로운 기능을 제안하고, 사안에 대한 커뮤니티 의견을 모으며, Zcash에 반영된 설계 결정을 기록하기 위한 주요 수단으로 삼고자 합니다. ZIP의 소유자(일반적으로 작성자)는 커뮤니티에서 합의(consensus)를 이끌어 내고 반대 의견을 기록할 책임이 있습니다.

ZIP은 버전 관리 저장소에 텍스트 파일로 보관되므로, ZIP의 수정 이력은 기능 제안의 역사적 기록이 됩니다.

-> [zips.z.cash](https://zips.z.cash)


## ZIP 편집자

접수된 모든 ZIP는 검토 절차를 거쳐야 합니다. ZIP 편집자는 모든 ZIP의 형식과 내용에 용어, 근거, 기술적 변경 사항이 적절히 설명되어 있는지 확인합니다.

현재 ZIP 편집자 목록은 [zips.z.cash](https://zips.z.cash)에 게시되어 있습니다.

## 현재 주목할 만한 ZIP

ZIP의 상태는 시간이 지나면서 바뀌므로, 색인을 기준 정보로 삼으세요.

> 초안: [투명 Zcash 확장](https://zips.z.cash/zip-0222)

> 초안: [Zcash 거래정보 보호 자산의 이전 및 소각](https://zips.z.cash/zip-0226)

> 초안: [Zcash 거래정보 보호 자산 발행](https://zips.z.cash/zip-0227)

> 철회됨: [철회된 버전 6 거래 형식](https://zips.z.cash/zip-0230) — 이제 거래 버전 6을 정의하는 ZIP 229로 대체되었습니다. 아래의 NU6.3 목록을 참조하세요.

> 초안: [거래 식별자 다이제스트 및 투명 Zcash 확장에 대한 서명 검증](https://zips.z.cash/zip-0245)

> 초안: [표준 메모 필드 형식](https://zips.z.cash/zip-0302)

> 초안: [Sapling 주소 서명](https://zips.z.cash/zip-0304)

> 초안: [결제 감지를 위한 라이트 클라이언트 프로토콜](https://zips.z.cash/zip-0307)

> 초안: [Sapling viewing key의 보안 속성](https://zips.z.cash/zip-0310)

> 활성: [투명 주소에서만 자금을 받을 수 있는 주소 유형 정의](https://zips.z.cash/zip-0320)

> 초안: [Wallet.dat 형식](https://zips.z.cash/zip-0400)

## NU6.3(Ironwood) ZIP

NU6.3은 여기에 나열된 추가 ZIP과 함께 ZIP 258에 설명되어 있습니다. 전체 후보 집합은 [ZIP 색인](https://zips.z.cash/#nu6-3-candidate-zips)에 게시되어 있습니다.

> 최종: [NU6.3 네트워크 업그레이드 배포](https://zips.z.cash/zip-0258)

> 초안: [버전 6 거래 형식](https://zips.z.cash/zip-0229)

> 초안: [Orchard에서 Ironwood으로 마이그레이션](https://zips.z.cash/zip-0318)

> 초안: [NU6.3이 지갑에 미치는 영향](https://zips.z.cash/zip-0326)

> 제안됨: [Ironwood 양자 컴퓨터로부터의 복구 가능성](https://zips.z.cash/zip-2005)

> 예약됨: [Orchard 풀로의 이전 제한](https://zips.z.cash/zip-2006)

이전 ZIP 3개도 NU6.3에 맞춰 업데이트됩니다. [ZIP 209](https://zips.z.cash/zip-0209), [ZIP 213](https://zips.z.cash/zip-0213), [ZIP 317](https://zips.z.cash/zip-0317)입니다.

## ZIP 리더

[zipreader](https://zipreader.org/)는 Zcash 개선 제안서를 위한 비공식 탐색기입니다. 렌더링된 ZIP, 공개된 풀 리퀘스트, 구현 참조 자료, 네트워크 업그레이드 일정을 제공합니다.

## NU7 ZIP

NU7은 [ZIP 259](https://zips.z.cash/zip-0259)에 따라 배포됩니다. 다음 ZIP을 나열합니다.

- [ZIP 207](https://zips.z.cash/zip-0207) 개정 2: 자금 조달 스트림
- [ZIP 214](https://zips.z.cash/zip-0214) 개정 3: Zcash 개발 기금의 합의 규칙
- [ZIP 218](https://zips.z.cash/zip-0218): 블록(block) 목표 간격 25초
- [ZIP 235](https://zips.z.cash/zip-0235): 거래(transaction) 수수료(fee)의 60%를 유통량에서 제거
- [ZIP 237](https://zips.z.cash/zip-0237): 네트워크 지속 가능성 메커니즘
- [ZIP 2003](https://zips.z.cash/zip-2003): 버전 4 거래를 허용하지 않음
- [ZIP 2008](https://zips.z.cash/zip-2008): Zcash Community Grants 자금 조달 스트림의 주소 목록 업데이트

ZIP 259에는 NU7이 ZIP 233 또는 ZIP 234를 배포하지 않으며, ZIP 226 또는 ZIP 227도 목록에 포함하지 않는다고 명시되어 있습니다. 따라서 [Zcash 거래정보 보호 자산](/zcash-tech/zcash-shielded-assets)은 여기에 포함되지 않습니다. 활성화 블록은 [네트워크 업그레이드](/start-here/network-upgrades)를 참조하세요.
