# <img src="/content-images/money-business-and-finance-svgrepo-com-eac0e054bd.svg" width="24" height="24" alt="finance icon"/> 비영리단체로서 비공개 ZEC 기부 받기

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  중급 - 10분
</span>

> 이 페이지는 일반 정보이며 법률 또는 세무 자문이 아닙니다. 미국 세법은 바뀔 수 있으므로 각 단계의 내용을 회계사 또는 세무 자문가와 확인하세요. 아래의 각 규정에는 IRS 출처 링크가 있으며, 2026년 10월에 2025년 신고용 Publication 526 및 2025년 12월 개정판 Form 8283을 기준으로 확인했습니다. IRS 가상화폐 FAQ는 2025년 이전 거래를 대상으로 작성되었으므로 최신 지침과 대조해 확인하세요.

미국 자선단체는 기부자와 잔액을 비공개로 유지하면서 ZEC을 받을 수 있습니다. 단체가 관리하는 거래정보 보호 지갑에 기부금을 보관하고, 기부자에게 필요한 확인서와 IRS 서식을 제공하며, 회계사가 확인할 수 있도록 기록을 보관하세요.

이 안내서는 501(c)(3) 자선단체, 교회 및 지역 단체의 재무 담당자, 회계 담당자와 이사회 구성원, 그리고 비영리단체에 무엇을 제공해야 하는지 알고 싶은 기부자를 위한 것입니다. 개인 및 창작자는 [비공개로 기부 받기](/zcash-use-cases/receive-donations-privately)를 참고하세요.

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 문제점

미국 자선단체를 위한 대부분의 암호화폐 기부 서비스는 투명 주소를 제공하거나, 해당 주소를 통해 기부금을 대신 환전합니다. 투명 주소에서는 누구나 모든 기부 내역과 금액, 잔액을 볼 수 있습니다. 의도적으로 비공개로 기부한 사람의 프라이버시는 기부금이 도착하는 순간 사라집니다.

비영리단체에는 개인에게는 없는 서류 업무도 있습니다. 기부 영수증, 고액 기부에 필요한 IRS 서식, 그리고 연례 신고서가 있습니다. 첫 기부금이 들어오기 전에 계획을 세우면 프라이버시를 지키면서 서류 업무도 처리할 수 있습니다.

<br/>

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> 비공개로 유지되는 정보와 그렇지 않은 정보

| | 거래정보 보호 주소로 받는 거래정보 보호 기부 |
|---|---|
| 일반 대중 | 기부자, 주소 또는 금액을 볼 수 없습니다 |
| 단체 | 금액과 메모를 볼 수 있으며, 기부자가 알려주는 경우에만 기부자를 확인할 수 있습니다 |
| 회계사 | [viewing key](/zcash-tech/viewing-keys)를 사용하는 등 공유받은 정보를 확인할 수 있습니다 |
| 매도할 때 | 거래소가 투명 입금만 받는 경우, 거래정보 보호 구역에서 내보내는 금액이 공개됩니다([턴스타일](/zcash-tech/the-turnstile) 참고) |

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 필요한 것

- 암호화폐를 다루는 이사회 승인 기부금 수락 정책
- 단체가 관리하는 거래정보 보호 주소를 제공하는 [지갑](/using-zcash/wallets)
- ZEC을 달러로 환전할 계획이라면 단체 명의의 거래소 계정
- 현물 기부를 처리해 본 회계사

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 단계별 안내

### 1단계: 정책 결정하기

다음 내용을 문서로 작성하고 이사회의 승인을 받으세요.
- 자금을 이동할 수 있는 사람과 각 이동을 2명이 승인해야 하는지 여부
- 각 기부금을 즉시 매도할지, 일부를 보유할지 여부 ZEC
- 익명 기부를 받을지, 받는다면 한도를 얼마로 할지 여부

### 2단계: 단체가 관리하는 지갑 설정하기

- 개인 휴대전화가 아닌 단체 기기에서 지갑을 만드세요.
- seed phrase를 오프라인에 보관하고, 각자 접근할 수 있는 임원 2명에게 보관을 맡기세요.
- 공동 관리를 설정하려면 [비공개 공동체 공동 기금 운영하기](/zcash-use-cases/private-community-treasury)를 참고하세요.

### 3단계: 거래정보 보호 주소 게시하기

- 기부 페이지에 거래정보 보호 전용 주소를 게시하세요. [통합 주소](/using-zcash/unified-addresses)는 `u1`로 시작하지만, 투명 수신 주소도 포함할 수 있습니다. 따라서 투명 전용 지갑에서 보낸 기부금은 공개된 상태로 도착합니다. 지갑에서 제공하는 경우 거래정보 보호 전용 주소를 사용하세요.
- 투명 주소는 게시하지 마세요(`t1` 또는 `t3`로 시작합니다).
- 영수증을 원하는 기부자에게 [메모](/using-zcash/memos)에 이메일 주소를 적도록 안내하세요. 메모는 암호화되므로 단체만 읽을 수 있습니다.

### 4단계: 모든 기부금 기록하기

기부금마다 다음 정보를 기록하세요.
- 받은 날짜와 시간
- ZEC 단위 금액
- 당시 미국 달러 가치와 사용한 가격 출처
- 거래 ID와 메모

IRS에서는 ZEC을 재산으로 간주하므로([Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)), 회계 장부에는 현금 외 기부금으로 기록해야 합니다. 회계사에게 읽기 전용 접근 권한을 제공하려면 [거래정보 보호 ZEC](/zcash-use-cases/keeping-records-with-shielded-zec) 기록 보관하기를 참고하세요.

### 5단계: $250 이상 기부금에 대한 확인서 발급하기

기부자는 귀하가 서면 확인서를 발급하지 않으면 $250 이상인 단일 기부금을 공제받을 수 없습니다([Publication 1771](https://www.irs.gov/pub/irs-pdf/p1771.pdf)). ZEC 기부금 확인서에는 다음 내용을 포함하세요.
- 단체명
- 기부금을 받은 날짜
- 기부금 설명(예: "1.5 ZEC"). 금액은 적지 마세요. 기부금의 가치를 산정하는 것은 기부자의 몫입니다.
- 기부에 대한 대가로 무엇인가 제공했는지 여부(예: "이 기부에 대한 대가로 상품이나 서비스를 제공하지 않았습니다.")

기부자는 세금 신고서를 제출하기 전에 확인서를 받아야 합니다([Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf)). 단체는 보통 다음 해 1월 31일까지 확인서를 발급합니다. 받은 즉시 보내는 것이 가장 간단합니다.

### 6단계: $5,000 초과 기부금에 대해 Form 8283에 서명하기

기부자가 $5,000를 초과하는 금액을 공제 신청하는 경우 적격 감정 평가가 필요합니다. 암호화폐는 공개 거래 증권에 해당하지 않으므로 감정 평가 대상입니다([Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf), [CCA 202302012](https://www.irs.gov/pub/irs-wd/202302012.pdf)). 기부자가 [Form 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf)을 가져오면 Section B의 수령자 항목에 서명하세요. 서명은 해당 날짜에 ZEC을 받았다는 사실을 확인하는 것이며, 기부자가 평가한 가치를 확인하는 것은 아닙니다([IRS FAQ, Q36](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### 7단계: 필요한 경우 달러로 환전하기

- [커스터디 거래소](/using-zcash/custodial-exchanges)에서 거래정보 보호 입금을 받는 거래소를 확인하세요. 많은 거래소가 투명 입금만 받습니다.
- 이용하는 거래소가 투명 입금만 받는다면 매도할 때 거래정보 보호 지갑에서 거래소로 ZEC을 한 번에 옮기세요. 이 금액은 공개되지만, 다른 기부금과 잔액은 비공개로 유지됩니다.
- ZEC을 받은 지 3년 이내에 매도하고 기부자의 Form 8283 Section B에 서명한 경우, 매도 후 125일 이내에 [Form 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)을 제출하고 기부자에게 사본을 보내세요([IRS FAQ, Q37](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

### 8단계: 연례 신고서에 보고하기

ZEC 기부금을 Form 990 계열 신고서에 현금 외 기부금으로 보고하고, 해당하는 경우 [Schedule M](https://www.irs.gov/forms-pubs/about-schedule-m-form-990)을 첨부하세요. 익명 기부금을 어떻게 기재할지는 회계사에게 문의하세요.

<br/>

## <img src="/content-images/user-svgrepo-com-21adf62b7c.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="user icon"/> 익명 기부자: 공제받을 수 있는 것과 없는 것

- 일반 대중에게 비공개로 기부하는 것과 단체에 익명으로 기부하는 것은 다릅니다. 기부자는 비공개로 기부하면서 영수증을 받기 위해 메모에 이메일 주소를 적을 수 있습니다.
- 단체에 익명으로 기부하는 사람은 확인서를 받을 수 없으므로 $250 이상인 단일 기부금을 공제받을 수 없습니다.
- $5,000를 초과하면 기부자는 감정 평가와 Form 8283에 대한 귀하의 서명도 필요하므로, 본인이 누구인지 알려야 합니다.
- 기부자는 ZEC 기부금을 1년 넘게 보유한 경우 일반적으로 공정 시장 가치만큼 공제받을 수 있으며, 기부금에 대한 양도소득세는 부과되지 않습니다([IRS FAQ, Q34–Q35](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)).

기부 페이지에 이 내용을 안내해 기부자가 기부 전에 선택할 수 있도록 하세요.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> 피해야 할 흔한 실수

- 직원의 개인 지갑에 기부금을 보관하기
- 투명 주소나 거래소 입금 주소를 기부 주소로 게시하기
- 확인서에 달러 가치를 적기
- 3년 이내에 매도하고 Form 8282 제출을 잊기
- 익명 기부자에게 세금 공제를 약속하기

<br/>

## 출처

- [IRS: 가상화폐 거래에 관한 자주 묻는 질문](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions) (Q34–Q37에서 자선단체를 다룹니다)
- [IRS Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)
- [IRS Publication 1771: 자선 기부금, 증빙 및 공개](https://www.irs.gov/pub/irs-pdf/p1771.pdf)
- [IRS Publication 526: 자선 기부금](https://www.irs.gov/pub/irs-pdf/p526.pdf)
- [IRS Publication 561: 기부 재산의 가치 산정](https://www.irs.gov/pub/irs-pdf/p561.pdf)
- [IRS Chief Counsel Advice 202302012: 암호화폐 기부금 감정 평가](https://www.irs.gov/pub/irs-wd/202302012.pdf)
- [Form 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf) 및 [Form 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 관련

- [비공개로 기부 받기](/zcash-use-cases/receive-donations-privately) - 개인을 위한 동일한 방법
- [거래정보 보호 ZEC](/zcash-use-cases/keeping-records-with-shielded-zec) 기록 보관하기 - 회계 장부에 필요한 메모와 viewing key
- [Viewing Keys](/zcash-tech/viewing-keys) - 회계사나 감사자에게 읽기 전용 접근 권한 제공
- [턴스타일](/zcash-tech/the-turnstile) - ZEC이 거래정보 보호 구역을 떠날 때 공개되는 정보

<br/>

## 다음 단계

- [기부할 곳 ZEC](/zcash-use-cases/where-to-donate-zec)

<br/>
