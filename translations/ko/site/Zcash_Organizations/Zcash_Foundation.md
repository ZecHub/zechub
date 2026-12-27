# Zcash Foundation

**Zcash Foundation (ZF)**는 미국의 501(c)(3) 비영리 단체로, 개방형 프라이버시 보호 소프트웨어와 커뮤니티 인프라를 구축하고 지원합니다. 독립적인 Zcash 합의 노드( consensus node)인 **Zebra**와 임계값 서명(threshold signature) 라이브러리인 **FROST**를 유지 관리하며, Zcash 커뮤니티 자문 패널(ZCAP)과 Zcon 같은 커뮤니티 행사를 운영합니다. 또한 Zcash을 넘어 인도적 지원을 위한 프라이버시 도구 개발 등의 활동도 펼칩니다.

<OrgLinks items='[{"label": "Website", "href": "https://zfnd.org/"}, {"label": "Zebra", "href": "https://zebra.zfnd.org/"}, {"label": "FROST", "href": "https://frost.zfnd.org/"}, {"label": "Transparency reports", "href": "https://zfnd.org/category/transparency-reports/"}, {"label": "Donate", "href": "https://zfnd.org/#donate"}]' />

## 한눈에 보기

| | |
|---|---|
| **유형** | 이사회가 있는 미국 501(c)(3) 비영리 단체 |
| **리더십** | 2026년 10월 20일 David Campbell이 사무총장으로 임명되었습니다. 2025년 3월부터 재단을 이끌어 온 Alex Bornstein은 인수인계를 위해 2027년 1월 말까지 전환 역할을 맡습니다 |
| **소프트웨어** | Zebra(노드), FROST(임계값 서명), Zaino 및 Z3 스택의 Zallet |
| **커뮤니티** | ZCAP 투표, Zcon, Zcomm, Zcash 개발자 서밋, 커뮤니티 통화 |
| **기타 활동** | 거래정보 보호 인도주의 지원 이니셔티브: 인도적 지원 분야에 프라이버시 도구를 제공하는 활동 |
| **재원** | 기부금. 2024년 11월 이후 개발 기금에서 지원금을 받지 않았습니다 |

## 리더십

2026년 10월 20일 이사회는 **David Campbell**을 사무총장으로 임명했습니다. 그는 약 30년간 시스템을 구축하고 보안을 강화해 온 경험을 보유하고 있습니다. 보안 기업 Electric Alchemy를 창업했고, JumpCloud의 창립 CEO를 지냈으며, SendGrid의 기업 공개까지 최고 정보 보안 책임자로 재직했습니다. 그는 2018년부터 Zcash 생태계에 참여해 왔습니다. 처음에는 이후 ECC가 된 회사의 고문으로 활동했고, 이어 해당 회사에서 4년간 최고 운영 책임자를 맡았으며, 지난 2년 동안에는 재단의 기술 컨설턴트로 일했습니다. 그가 밝힌 첫 번째 우선 과제는 더 많은 팀이 Zcash에 대한 책임을 나누는 가운데 Zebra과 재단의 인프라를 빠르고 안전하며 안정적으로 유지하고, 일반인도 프라이버시를 편리하게 이용할 수 있도록 하는 것입니다.

그는 2021년 최고 운영 책임자로 합류해 2025년 3월 사무총장이 된 **Alex Bornstein**의 뒤를 잇습니다. Bornstein은 자리에서 물러나겠다고 발표했으며, 인수인계를 돕기 위해 2027년 1월 말까지 재직할 예정입니다.

이사회 의장은 Andrew Miller이며, 이사들은 무급 자원봉사자입니다. 직원 명단은 재단의 [팀 페이지](https://zfnd.org/#our-team)에서 확인할 수 있습니다.

## 주요 활동

- **Zebra.** 재단은 Rust로 작성된 Zebra를 유지 관리합니다. zcashd는 2026년 7월에 지원이 종료되었으며, Zebra는 재단의 노드입니다. 다른 팀이 주도하는 Zebra 기반 노드인 Zakura는 별도 페이지에서 다룹니다. 2026년 6월 Orchard 증명 회로의 건전성 버그가 발견되자 재단은 긴급 Zebra 릴리스를 배포해 Orchard 작업을 일시 중지한 뒤 NU6.2를 활성화했습니다. 또한 Zebra에서 후속 업그레이드인 [Ironwood](/zcash-tech/ironwood)를 구현했습니다. [Zakura 노드](/zcash-tech/zakura-node)를 참조하세요. [Zebra](/zcash-tech/zebra-full-node) 및 [풀 노드](/zcash-tech/full-nodes)도 참조하세요.
- **Z3 스택.** Zebra, 인덱서이자 라이트 클라이언트 서버인 Zaino, 명령줄 지갑인 Zallet은 기존 zcashd를 대체하기 위해 개발되고 있습니다. 인덱서는 [Zaino](/zcash-tech/zaino)에서 확인할 수 있습니다.
- **FROST.** 그룹 구성원 누구도 전체 키를 보유하지 않고 그룹이 함께 서명할 수 있도록 하는 임계값 서명 방식입니다. FROST v3는 2026년에 공개되었습니다. 주요 목표로는 [ZIP 312](https://zips.z.cash/zip-0312)의 최종 확정, FROST을 zcash-devtool에 통합하는 작업, 분산 키 생성 프로토콜 개발 등이 있습니다. [FROST](/zcash-tech/frost)을 참조하세요.
- **거래정보 보호 인도주의 지원 이니셔티브.** 현장에서 시험한 시범 사업과 기술 지원을 통해 구호 단체가 프라이버시를 설계 단계부터 고려한 도구를 사용할 수 있도록 돕고, 영지식 신원 확인 솔루션을 개발합니다.
- **ZCAP.** Zcash 커뮤니티 자문 패널은 재단의 투표 제도입니다. [Zcash Community Grants](/zcash-organizations/zcash-community-grants) 위원회를 선출하는 데 사용됩니다. 2025년에는 ZCAP 투표 시스템이 Helios에서 Secure Internet Voting으로 바뀌었으며, 새 시스템으로 치른 첫 선거에서 투표율이 역대 최고를 기록했습니다. 2026년 6월 위원회 선거에는 후보자 14명이 출마했고, 당선자 2명은 7월 1일 임기를 시작했습니다.
- **커뮤니티 자산.** 재단은 2026년에 Zcash GitHub 조직, z.cash 도메인, @Zcash X 계정의 관리 책임을 맡았습니다. ZecHub는 다년간의 개발 지원금을 받아 해당 계정을 일상적으로 운영합니다.
- **상표.** 재단은 ECC의 상표 기부에 따라 마련된 [Zcash 상표 정책](https://zfnd.org/new-zcash-trademark-policy/)을 시행하여 공식 출처, 앱, 서비스를 사기성 항목과 구분할 수 있도록 돕습니다.

## 행사

재단은 Zcon를 개최하고 커뮤니티 행사를 지원합니다. 2026년 행사 일정은 다음과 같습니다.

| 행사 | 일시 및 장소 |
|---|---|
| Zcomm | 2026년 3월 24일, 온라인, 커뮤니티 빌더 대상 |
| Zcash 개발자 서밋 | 2026년 5월 8일, 로마 |
| Zcon7 | 2026년 10월 27~29일, 멕시코 칸쿤, Zcash 창립 10주년 주간에 개최. 티켓은 무료였습니다 |

Zcash 개발자 서밋은 2025년 소피아에서 처음 열렸으며, 두 번째 행사는 2026년 5월 로마에서 개최되었습니다. 2025년 Zcon VI는 온라인으로 진행되었습니다.

## Arborist Calls

재단은 네트워크 업그레이드 계획, 노드 구현 작업, 지갑 및 인프라 의존성, 프로토콜 연구를 논의하는 정기 프로토콜 개발 회의인 Zcash **Arborist Calls**를 주최합니다. 누구나 참석할 수 있습니다. 여러 지역의 기여자가 참여할 수 있도록 회의 시간대가 번갈아 배정됩니다.

- 재단의 [Arborist Calls 페이지](https://zfnd.org/arborist-calls/)에서 일정과 회의 링크를 확인할 수 있습니다. 링크는 변경될 수 있습니다.
- 의제와 회의록은 [arboretum-notes](https://github.com/ZcashCommunityGrants/arboretum-notes) 저장소에 있으며, 녹화 영상은 [Zcash Arborist Call 재생목록](https://www.youtube.com/playlist?list=PL40dyJ0UYTLJqD_3PE9qiJTxse-iHnn1G)에서 확인할 수 있습니다.
- 이 위키에는 검색 가능한 [Arborist Calls 아카이브](/arborist-calls)와 [Arborist Calls 페이지](/zcash-community/arborist-calls)의 설명 자료가 있습니다.

## 재원 및 투명성

2024년 11월까지 재단은 [ZIP 1014](https://zips.z.cash/zip-1014)에 따라 개발 기금의 일부를 지원받았습니다. 현재는 기부금에 의존하며, 자금 사용 내역은 분기별 [투명성 보고서](https://zfnd.org/category/transparency-reports/)에 공개합니다. 2025년 검토 보고서에 따르면 2024년 4분기부터 2025년 3분기까지 매 분기 보고서를 발표했으며, Charity Navigator에서 별 4개 등급을 받았습니다. 잔액과 지출은 분기마다 달라지므로 보고서에서 확인하시기 바랍니다.

## 보안 활동

2025년 재단은 Zebra NU6.1 변경 사항에 대한 Least Authority 감사를 의뢰하고, FROST의 클라이언트 및 서버 도구에 대한 외부 감사도 진행했습니다. 2026년 1분기 보고서에 따르면 Zebra 4.3.0에서 원격 서비스 거부 버그와 체인 분리를 초래할 수 있는 합의 오류 등 중대한 결함 2건을 수정했습니다. 2분기 보고서에는 보안 수정 사항을 포함한 Zebra 릴리스 7건이 배포되었으며, 책임 있는 취약점 공개 절차를 통해 보고된 문제 13건을 해결했다고 나와 있습니다. 또한 릴리스 바이너리는 재현 가능하고 서명되어 있습니다. Zebra를 실행한다면 항상 [릴리스 노트](https://github.com/ZcashFoundation/zebra/releases)를 읽으시기 바랍니다.

## 관련 페이지

- [Zcash Community Grants](/zcash-organizations/zcash-community-grants): 재단의 ZCAP가 선출하는 위원회
- [ZODL](/zcash-organizations/zodl) 및 [Shielded Labs](/zcash-organizations/shielded-labs): 재단이 협력하는 조직
- [Arborist Calls](/zcash-community/arborist-calls): 재단의 정기 프로토콜 회의
- [ZK AV Club](/zcash-organizations/zkav): 재단의 A/V Club에서 시작된 커뮤니티 미디어 그룹
- [Ironwood](/zcash-tech/ironwood): 재단이 Zebra에서 구현한 업그레이드

## 출처

- [Zcash Foundation: 2025년 연례 검토](https://forum.zcashcommunity.com/t/zcash-foundation-2025-year-in-review/54401), Zcash 커뮤니티 포럼, 2026년 1월
- [Zcash Foundation 2026: 관리와 혁신](https://forum.zcashcommunity.com/t/zcash-foundation-2026-stewardship-and-innovation/54477), Zcash 커뮤니티 포럼, 2026년 1월
- [Zcash Foundation David Campbell을 사무총장으로 임명](https://zfnd.org/zcash-foundation-names-david-campbell-executive-director/), Zcash Foundation, 2026년 10월 20일
- [Zcash Foundation](https://forum.zcashcommunity.com/t/stepping-down-from-the-zcash-foundation/58381)에서 물러납니다, Alex Bornstein, Zcash 커뮤니티 포럼
- [Zcash Foundation 2026년 2분기 보고서](https://zfnd.org/wp-content/uploads/2026/08/Zcash-Foundation-Q2-2026-Report.pdf)
- [Zcash Foundation 새로운 리더십 임명 발표](https://zfnd.org/zcash-foundation-announces-new-leadership-appointments/), 2025년 11월
- [Zcash Foundation 중대한 Zebra 결함 2건 수정, 1분기 지출 817,000달러 보고](https://news.bitcoin.com/zcash-foundation-patches-2-critical-zebra-flaws-reports-817k-in-q1-spending/), Bitcoin.com
- [Zcash Foundation](https://zfnd.org/)
