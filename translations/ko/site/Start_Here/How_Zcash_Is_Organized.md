# Zcash의 구성 방식


## 요약

- Zcash은 한 회사가 만드는 것이 아니라, 각기 다른 업무를 맡은 여러 독립 단체가 함께 만듭니다
- 역사 대부분의 기간 동안 2개 단체가 개발을 주도했습니다. Electric Coin Company와 Zcash Foundation입니다
- 2026년 1월, 거버넌스 분쟁 이후 Electric Coin Company 팀 전체가 사임했고 생태계는 여러 독립 팀으로 재편되었습니다
- 오늘날 프로토콜, 노드 소프트웨어, 지갑, 연구, scaling, 자금 지원은 서로 다른 단체들이 담당합니다
- 어느 한 단체도 Zcash을 통제하지 않습니다. 네트워크는 오픈 소스이며 무허가(permissionless)이고, 모든 변화 속에서도 정상적으로 운영되었습니다

## 이 문서는 누구를 위한 것인가요

- 실제로 누가 Zcash을 만들고 유지하는지 알고 싶은 초보자
- 생태계에 있는 여러 단체의 이름이 헷갈리는 분
- 함께 일할 곳이나 제안서를 보낼 곳을 정하려는 기여자

## 이 내용이 중요한 이유

구조를 이해하면 다른 모든 내용도 더 쉽게 파악할 수 있습니다. 이를 통해 여러분이 의존하는 코드를 누가 유지하는지, 개발 지원금을 받으려면 누구에게 문의해야 하는지, 관심 있는 네트워크 부분을 누가 담당하는지 알 수 있습니다. 또한 Zcash의 잘 드러나지 않는 강점 중 하나도 확인할 수 있습니다. 여러 독립 단체가 업무를 분담하기 때문에 단일 장애 지점이 프로젝트를 장악하거나 멈춰 세울 수 없습니다.

이 페이지는 안내도입니다. 이 위키에 이미 상세 페이지가 있는 각 단체에 대해, 해당 페이지의 내용을 반복하기보다는 간단한 설명과 자세히 알아볼 수 있는 링크를 제공합니다.

## 과거의 운영 방식

Zcash 역사 대부분의 기간 동안 2개 단체가 개발을 주도했습니다.

Electric Coin Company는 2016년에 Zcash을 출시했고 핵심 개발팀의 상당수를 고용했습니다. 이 단체는 Zcash을 지원하기 위해 설립된 비영리 이사회인 Bootstrap의 감독을 받았습니다. Zcash Foundation는 독립 비영리 단체로서 이 단체와 협력하며 프로토콜 관리와 독립 노드 구축에 주력했습니다. 두 단체는 모두 개발용으로 따로 배정된 블록 보상의 일부를 주된 재원으로 삼았습니다.

이 두 축의 구조는 수년간 유지되었지만, 공동 자금 지원과 두 단체의 협력 관계에 의존했습니다. 기존 개발 자금 지원 방식이 바뀌고 장기적인 미래가 불확실해지면서 지속적인 업무에 필요한 자금을 어떻게 마련할지가 더욱 중요한 문제가 되었습니다. 이 자금 문제는 이후의 여러 변화에 배경으로 자리하며, 일부 팀이 외부 자본을 유치하고 다른 팀은 개발 지원금에 의존하게 된 이유 중 하나이기도 합니다.

## 2026년 재편

2026년 1월, 구조에 큰 변화가 있었습니다. 1월 7일, Electric Coin Company의 최고경영자 Josh Swihart는 X에 회사 팀 전체가 사임했다고 발표했습니다.

Bootstrap는 2020년에 설립된 비영리 단체로, Electric Coin Company의 운영을 감독했으며, 해당 회사는 이 단체의 완전 자회사가 되었습니다. 회사 팀과 이사회 사이의 의견 차이는 시간이 지나면서 커졌고, 조직의 방향, 개발 자금 조달 방식, 팀이 외부 자본을 유치하기 위해 민간 기업으로 옮기고자 했던 Zashi 지갑(wallet)의 향후 계획 등 여러 문제와 관련이 있었습니다. Swihart는 퇴사를 사실상 강요된 사직(constructive discharge)으로 설명했습니다. 이는 근무 조건이 너무 심각하게 변경되어 사실상 사직을 강요당한 상황을 뜻하는 법률 용어입니다. 또한 이사회 구성원 대다수가 Zcash의 사명과 어긋나는 방향으로 나아갔다고 밝혔습니다.

공정한 이해를 위해서는 상대 측의 설명도 중요합니다. Bootstrap는 이 갈등을 거버넌스와 비영리 단체의 법적 준수 문제로 설명했습니다. Zcash의 설립자인 Zooko Wilcox는 분쟁에서 거론된 이사들을 공개적으로 옹호하며, 여러 해 동안 함께 일해 온 이들을 매우 진실한 사람들로 여긴다고 말했습니다. 다만 의견 충돌 자체에 대해서는 어느 한쪽 편도 들지 않는다고 분명히 했습니다.

두 가지는 논란의 여지가 없었습니다. 어느 당사자도 범죄 행위가 있었다고 주장하지 않았으므로, 이는 법적 소송이 아니라 기업 및 거버넌스(governance) 관련 이견이었습니다. 그리고 Zcash 네트워크 자체에는 아무런 영향도 없었습니다. 네트워크는 분쟁 내내 오픈 소스 상태를 유지하고 무허가(permissionless)로 안전하게 완전히 정상 운영되었으며, Swihart와 Wilcox 모두 이 점을 사용자들에게 강조했습니다.

이후에는 붕괴가 아니라 재편이 이어졌습니다. 전 회사 팀은 2026년 후반에 ZODL를 설립했고, 별도로 Bootstrap의 전직 이사 3명은 Sovright를 설립했습니다. 개발은 여러 독립 팀이 분담하는 형태로 자리 잡았습니다.

여기서 설명한 입장문은 Josh Swihart(@jswihart)와 Zooko Wilcox(@zooko)이 2026년 1월 7일 X에 공개한 것입니다. 원문 게시물 전체를 확인할 수 있습니다.

## 현재 Zcash을 만드는 곳

오늘날 업무는 각자 명확한 역할을 맡은 독립 단체들에 분산되어 있습니다.

### 2026년 분리로 생긴 2개 단체

<div className="hidden md:block">

| 단체 | 담당 업무 | 자세히 보기 |
| --- | --- | --- |
| **ZODL** | 전 Electric Coin Company 팀이 설립하고 Josh Swihart가 이끄는 Zcash 오픈 개발 연구소입니다. 외부 투자자로부터 2,500만 달러가 넘는 자금을 유치했으며, Zcash의 최신 거래정보 보호 거래를 구동하는 Halo 2 증명 시스템을 비롯해 핵심 프로토콜을 개발합니다. 또한 기본 설정이 거래정보 보호인 모바일 지갑으로, 과거 Zashi라고 불렸던 ZODL 지갑도 개발합니다. | [ZODL](/zcash-organizations/zodl) |
| **Sovright** | Bootstrap의 전직 이사 3명이 설립한 비영리 단체입니다. 생태계를 위한 도구와 지원에 주력하며, 오래되어 유지 관리가 중단된 지갑에 묶인 자금을 초기 사용자들이 회수할 수 있도록 돕는 도구인 Argos를 만들었습니다. | [Sovright](/zcash-organizations/sovright) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZODL**

전 Electric Coin Company 팀이 설립하고 Josh Swihart가 이끄는 Zcash 오픈 개발 연구소입니다. 외부 투자자로부터 2,500만 달러가 넘는 자금을 유치했으며, Zcash의 최신 거래정보 보호 거래를 구동하는 Halo 2 증명 시스템을 비롯해 핵심 프로토콜을 개발합니다. 또한 기본 설정이 거래정보 보호인 모바일 지갑으로, 과거 Zashi라고 불렸던 ZODL 지갑도 개발합니다.

[ZODL](/zcash-organizations/zodl)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Sovright**

Bootstrap의 전직 이사 3명이 설립한 비영리 단체입니다. 생태계를 위한 도구와 지원에 주력하며, 오래되어 유지 관리가 중단된 지갑에 묶인 자금을 초기 사용자들이 회수할 수 있도록 돕는 도구인 Argos를 만들었습니다.

[Sovright](/zcash-organizations/sovright)

</div>

</div>

### 프로토콜 관리, 연구, 노드 소프트웨어

<div className="hidden md:block">

| 단체 | 담당 업무 | 자세히 보기 |
| --- | --- | --- |
| **Zcash Foundation** | Zebra을 유지 관리합니다. 구형 zcashd 클라이언트가 퇴역하면 네트워크의 주 노드가 될 Rust 노드입니다. 또한 Zcash GitHub 단체, z.cash 웹사이트, X의 공식 Zcash 계정을 관리하며, 이 자산 중 일부를 관리하는 데 ZecHub와 협력합니다. | [Zcash Foundation](/zcash-organizations/zcash-foundation) |
| **Shielded Labs** | 스위스에 기반을 둔 독립 비영리 단체로, 기부금으로 운영됩니다. 미래 개발에 자금을 지원하는 네트워크 지속 가능성 메커니즘과 Zcash에 지분 증명 완결성(finality)을 추가하는 Crosslink 작업을 비롯해 연구와 장기적인 지속 가능성에 주력합니다. 또한 2026년에 Orchard 풀의 취약점을 발견한 보안 감사를 지원했습니다. | [Shielded Labs](/zcash-organizations/shielded-labs) |
| **Electric Coin Company** | 2016년에 Zcash을 만들고 출시한 단체로서 역사에 남아 있습니다. | [Electric Coin Company](/zcash-organizations/electric-coin-company) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Foundation**

Zebra을 유지 관리합니다. 구형 zcashd 클라이언트가 퇴역하면 네트워크의 주 노드가 될 Rust 노드입니다. 또한 Zcash GitHub 단체, z.cash 웹사이트, X의 공식 Zcash 계정을 관리하며, 이 자산 중 일부를 관리하는 데 ZecHub와 협력합니다.

[Zcash Foundation](/zcash-organizations/zcash-foundation)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded Labs**

스위스에 기반을 둔 독립 비영리 단체로, 기부금으로 운영됩니다. 미래 개발에 자금을 지원하는 네트워크 지속 가능성 메커니즘과 Zcash에 지분 증명 완결성을 추가하는 Crosslink 작업을 비롯해 연구와 장기적인 지속 가능성에 주력합니다. 또한 2026년에 Orchard 풀의 취약점을 발견한 보안 감사를 지원했습니다.

[Shielded Labs](/zcash-organizations/shielded-labs)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Electric Coin Company**

2016년에 Zcash을 만들고 출시한 단체로서 역사에 남아 있습니다.

[Electric Coin Company](/zcash-organizations/electric-coin-company)

</div>

</div>

### scaling과 암호학

<div className="hidden md:block">

| 단체 | 담당 업무 | 자세히 보기 |
| --- | --- | --- |
| **프로젝트 Tachyon** | 암호학자 Sean Bowe가 이끄는 scaling 프로젝트입니다. ‘비공개 동기화’라는 지갑의 새로운 블록체인 동기화 방식을 제안합니다. 이 방식은 거래 크기를 줄이며, 부수 효과로 Zcash이 양자 컴퓨터 시대 이후의 프라이버시에 가까워지도록 합니다. | [tachyon.z.cash](https://tachyon.z.cash/) |
| **Valar Group** | 대규모로 프라이버시를 보장하는 양자 컴퓨터 시대 이후의 디지털 현금 프로토콜인 Zcash을 연구하고 구현하는 암호학 연구·엔지니어링 연구소입니다. scaling과 양자 컴퓨터 관련 작업에서 프로젝트 Tachyon와 긴밀히 협력합니다. | [valargroup.dev](https://valargroup.dev/) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**프로젝트 Tachyon**

암호학자 Sean Bowe가 이끄는 scaling 프로젝트입니다. ‘비공개 동기화’라는 지갑의 새로운 블록체인 동기화 방식을 제안합니다. 이 방식은 거래 크기를 줄이며, 부수 효과로 Zcash이 양자 컴퓨터 시대 이후의 프라이버시에 가까워지도록 합니다.

[tachyon.z.cash](https://tachyon.z.cash/)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Valar Group**

대규모로 프라이버시를 보장하는 양자 컴퓨터 시대 이후의 디지털 현금 프로토콜인 Zcash을 연구하고 구현하는 암호학 연구·엔지니어링 연구소입니다. scaling과 양자 컴퓨터 관련 작업에서 프로젝트 Tachyon와 긴밀히 협력합니다.

[valargroup.dev](https://valargroup.dev/)

</div>

</div>

### 지역 및 커뮤니티 단체

<div className="hidden md:block">

| 단체 | 담당 업무 | 자세히 보기 |
| --- | --- | --- |
| **Obscura Labs** | 나이지리아에 등록된 독립 단체로, 아프리카와 신흥 시장에 주력하며 인프라와 도입 경로를 구축합니다. | [Obscura Labs](/zcash-organizations/obscura-labs) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Obscura Labs**

나이지리아에 등록된 독립 단체로, 아프리카와 신흥 시장에 주력하며 인프라와 도입 경로를 구축합니다.

[Obscura Labs](/zcash-organizations/obscura-labs)

</div>

</div>

### 교육

<div className="hidden md:block">

| 단체 | 담당 업무 | 자세히 보기 |
| --- | --- | --- |
| **ZecHub** | Zcash을 위한 탈중앙화 교육 허브입니다. 커뮤니티 구성원들이 함께 콘텐츠를 만들고 검증하며 널리 알립니다. 이 콘텐츠는 튜토리얼, 위키 문서, 팟캐스트, 주간 뉴스레터를 통해 사람들이 생태계를 이해하고 참여 방법을 배우도록 돕습니다. 지금 읽고 계신 위키도 ZecHub의 일부이며, Zcash Foundation는 일부 커뮤니티 자료의 관리를 돕기 위해 이곳과 협력합니다. | [ZecHub에 대해 알아보기](/start-here/what-is-zechub) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZecHub**

Zcash을 위한 탈중앙화 교육 허브입니다. 커뮤니티 구성원들이 함께 콘텐츠를 만들고 검증하며 널리 알립니다. 이 콘텐츠는 튜토리얼, 위키 문서, 팟캐스트, 주간 뉴스레터를 통해 사람들이 생태계를 이해하고 참여 방법을 배우도록 돕습니다. 지금 읽고 계신 위키도 ZecHub의 일부이며, Zcash Foundation는 일부 커뮤니티 자료의 관리를 돕기 위해 이곳과 협력합니다.

[ZecHub에 대해 알아보기](/start-here/what-is-zechub)

</div>

</div>

### 자금 지원

<div className="hidden md:block">

| 단체 | 담당 업무 | 자세히 보기 |
| --- | --- | --- |
| **Zcash Community Grants** | 블록 보상의 일부를 활용해 독립 기여자와 커뮤니티 프로젝트에 자금을 지원하며, 핵심 단체를 넘어 여러 팀이 업무를 분담하도록 합니다. | [Zcash Community Grants](/zcash-organizations/zcash-community-grants) |
| **금융 프라이버시 재단** | Zcash 생태계와 커뮤니티 프로젝트를 지원합니다. | [금융 프라이버시 재단](/zcash-organizations/financial-privacy-foundation) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Community Grants**

블록 보상의 일부를 활용해 독립 기여자와 커뮤니티 프로젝트에 자금을 지원하며, 핵심 단체를 넘어 여러 팀이 업무를 분담하도록 합니다.

[Zcash Community Grants](/zcash-organizations/zcash-community-grants)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**금융 프라이버시 재단**

Zcash 생태계와 커뮤니티 프로젝트를 지원합니다.

[금융 프라이버시 재단](/zcash-organizations/financial-privacy-foundation)

</div>

</div>

이 단체들은 모두 오픈 소스 저장소를 운영하므로 누구나 작업 내용을 읽고 검토하고 발전시킬 수 있습니다. 또한 생태계의 전체 이야기가 단체들만으로 이루어진 것은 아닙니다. 의미 있는 기여 중 상당수는 핵심 단체뿐 아니라 개발 지원금으로 자금을 받는 개인과 계약 업체에서도 나옵니다. 이들과 함께 지갑 팀, 지역 커뮤니티, 독립 개발자, 그리고 프로토콜을 만들지는 않지만 ZEC을 보유하고 지원하는 투자자들도 있습니다. 위 목록은 중심축을 보여줄 뿐, 전체를 담은 것은 아닙니다.

## 초보자는 어디서 시작하면 좋을까요

어떤 단체가 중요한지는 여러분이 무엇을 하고 싶은지에 따라 달라집니다.

<div className="hidden md:block">

| 원하는 일 | 살펴볼 곳 |
| --- | --- |
| Zcash을 사용하고 지갑을 찾고 싶습니다 | ZODL와 그 지갑부터 살펴보는 것이 좋습니다 |
| 노드를 실행하거나 네트워크 소프트웨어를 이해하고 싶습니다 | Zcash Foundation와 Zebra 노드를 살펴보세요 |
| 프로젝트에 자금을 지원하거나 보수를 받고 기여하고 싶습니다 | Zcash Community Grants |
| 연구와 프로토콜의 미래를 살펴보고 싶습니다 | Shielded Labs, 프로젝트 Tachyon, Valar Group |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash을 사용하고 지갑을 찾고 싶습니다**

ZODL와 그 지갑부터 살펴보는 것이 좋습니다.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**노드를 실행하거나 네트워크 소프트웨어를 이해하고 싶습니다**

Zcash Foundation와 Zebra 노드를 살펴보세요.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**프로젝트에 자금을 지원하거나 보수를 받고 기여하고 싶습니다**

Zcash Community Grants.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**연구와 프로토콜의 미래를 살펴보고 싶습니다**

Shielded Labs, 프로젝트 Tachyon, Valar Group를 살펴보세요.

</div>

</div>

## 계속 알아보기

이 위키는 더 깊이 알아볼 수 있도록 마련되었으므로, 다음으로는 계속 읽어 보시는 것이 좋습니다. 초보자가 이어서 읽기 좋은 몇 가지 주제는 다음과 같습니다.

- 네트워크와 코인의 기본 정보를 알아보려면 [ZEC와 Zcash에 대해 알아보기](/start-here/what-is-zec-and-zcash)를 읽어 보세요
- Zcash 사용법을 처음부터 살펴보려면 [새 사용자 안내서](/start-here/new-user-guide)를 읽어 보세요
- Zcash이 거래를 비공개로 유지하는 방법은 [거래정보 보호 구역](/using-zcash/shielded-pools)에서 알아보세요
- 코인 공급량을 검증 가능한 상태로 유지하는 방식은 [턴스타일](/zcash-tech/the-turnstile)에서 알아보세요
- 네트워크가 이전하고 있는 거래정보 보호 구역에 대해서는 [Ironwood](/zcash-tech/ironwood)을 읽어 보세요
- Zcash이 시간에 따라 어떻게 바뀌는지 알아보려면 [네트워크 업그레이드](/start-here/network-upgrades)를 읽어 보세요
- 프라이버시를 뒷받침하는 암호학은 [zk-SNARKs](/zcash-tech/zk-snarks)에서 알아보세요

각 페이지에는 더 많은 자료로 이어지는 링크가 있으므로, 원하는 만큼 계속 따라가며 살펴볼 수 있습니다.

## 흔한 오해

- Zcash은 어느 한 회사의 소유도 통제 대상도 아닙니다. 어떤 단체도 혼자서 네트워크를 변경하거나 중단할 수 없습니다
- 2026년 분쟁은 네트워크, 자금, 프라이버시에 영향을 주지 않았습니다. 조직 간 의견 충돌이었으며 프로토콜은 내내 정상적으로 운영되었습니다
- Electric Coin Company를 떠난 팀 때문에 Zcash이 끝난 것은 아닙니다. 업무는 새로운 독립 단체들로 옮겨갔습니다
- 여러 단체가 있다는 것은 약점이 아니라 강점입니다. 단일 장애 지점을 없애 프로젝트의 회복력을 유지합니다
- ZEC을 보유하거나 홍보하는 것은 Zcash을 만드는 것과 다릅니다. 투자자와 홍보 활동가도 커뮤니티의 일원이지만 프로토콜을 개발하는 팀과는 구별됩니다
