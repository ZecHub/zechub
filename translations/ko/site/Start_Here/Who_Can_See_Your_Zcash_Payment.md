<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 누가 나의 Zcash Payment을 볼 수 있을까요?

## 먼저 알아야 할 한 가지

대부분의 블록체인(blockchain)에서는 선택할 수 있는 것이 없습니다. 여러분이 보내는 모든 것은 누구나 볼 수 있도록 영원히 공개됩니다.

Zcash에서는 대신 선택할 수 있습니다. 선택은 두 번 이루어집니다. **한 번은 보낼 주소(address)를 선택할 때, 또 한 번은 누가 내 거래 내역을 읽을 수 있는 키를 가질지 결정할 때입니다.**

아래 그림은 두 가지 선택을 모두 보여 줍니다.

![Zcash key types and what a block explorer can see for each of the four transaction paths](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## 첫 번째 선택: 주소

모든 Zcash payment은 두 주소 사이에서 이루어지며, 각 주소는 투명 주소이거나 거래정보 보호 주소일 수 있습니다. 이에 따라 네 가지 경로가 생기며, 각 경로에서 유출되는 정보의 양은 서로 다릅니다.

<div className="hidden md:block">

| 보내는 곳 | 받는 곳 | 보낸 사람 | 받는 사람 | 금액 |
| --- | --- | --- | --- | --- |
| 투명 | 투명 | 공개 | 공개 | 공개 |
| 투명 | 거래정보 보호 | 공개 | 숨겨짐 | 공개 |
| 거래정보 보호 | 투명 | 숨겨짐 | 공개 | 공개 |
| 거래정보 보호 | 거래정보 보호 | 숨겨짐 | 숨겨짐 | 숨겨짐 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**투명에서 투명으로**

보낸 사람: 공개

받는 사람: 공개

금액: 공개

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**투명에서 거래정보 보호로**

보낸 사람: 공개

받는 사람: 숨겨짐

금액: 공개

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**거래정보 보호에서 투명으로**

보낸 사람: 숨겨짐

받는 사람: 공개

금액: 공개

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**거래정보 보호에서 거래정보 보호로**

보낸 사람: 숨겨짐

받는 사람: 숨겨짐

금액: 숨겨짐

</div>

</div>

수수료(fee)는 어떤 경우에도 공개됩니다.

원리는 보기보다 간단합니다. **투명 주소와 연결되는 정보는 무엇이든 공개됩니다.** 처음부터 끝까지 거래정보 보호 구역(shielded pool) 안에서 이루어지는 결제(payment)는 수수료 외에는 아무것도 드러내지 않습니다.

거래소(exchange)에서 출금할 때 특히 중요합니다. 많은 거래소는 투명 주소로만 출금하기 때문에 출금 내역은 공개됩니다. 자금이 도착하면 사용하기 전에 직접 거래정보 보호 방식으로 옮기세요.

블록 탐색기(block explorer)가 정확히 무엇을 읽을 수 있는지 자세히 알아보려면 [블록 탐색기에서 볼 수 있는 정보](/zcash-tech/what-a-block-explorer-can-see)를 참조하세요.

---

## 두 번째 선택: 누가 키를 가질까요?

절대로 공개할 수 없는 프라이버시(privacy)는 쓸모가 없습니다. 회계사, 감사인 또는 세무서에 무언가를 증명해야 할 때도 있습니다. Zcash를 사용하면 통제권을 포기하지 않고도 이를 처리할 수 있습니다.

<div className="hidden md:block">

| 키 | 할 수 있는 일 | 누가 받나요 |
| --- | --- | --- |
| **Spending key** | 모든 것을 확인하고 자금을 옮길 수 있습니다. 이 키는 곧 돈입니다. | 아무도 받지 않습니다. 어떤 이유로든 다른 사람과 공유하지 말고 직접 보관하세요. |
| **Full Viewing Key** | 읽기 전용입니다. 들어오고 나가는 활동과 잔액을 보여 주지만, 단 1자토시도 사용할 수 없습니다. | 감사인 또는 회계사입니다. |
| **Incoming Viewing Key** | 더 제한적입니다. 들어오는 결제만 보여 줍니다. | 입금이 완료되었는지 확인해야 하는 거래소 또는 판매자입니다. 이때 spending key는 인터넷에 연결되지 않는 하드웨어에 보관할 수 있습니다. |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Spending key**

모든 것을 확인하고 자금을 옮길 수 있습니다. 이 키는 곧 돈입니다.

*누가 받나요:* 아무도 받지 않습니다. 어떤 이유로든 다른 사람과 공유하지 말고 직접 보관하세요.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

읽기 전용입니다. 들어오고 나가는 활동과 잔액을 보여 주지만, 단 1자토시도 사용할 수 없습니다.

*누가 받나요:* 감사인 또는 회계사입니다.

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

더 제한적입니다. 들어오는 결제만 보여 줍니다.

*누가 받나요:* 입금이 완료되었는지 확인해야 하는 거래소 또는 판매자입니다. 이때 spending key는 인터넷에 연결되지 않는 하드웨어에 보관할 수 있습니다.

</div>

</div>

순서가 중요합니다. 필요한 일을 처리하는 데 가장 제한적인 키를 제공하세요. 가지고 있는 키 중 가장 많은 정보를 보여 주는 키를 주지 마세요.

---

## 초보자가 놓치는 부분

**viewing key는 취소할 수 없습니다.** “공유 취소” 버튼은 없습니다. 누군가 viewing key를 받으면 해당 주소가 존재하는 동안 그 주소의 내용을 읽을 수 있습니다. 접근을 차단해야 한다면 자금을 새 주소로 옮기세요.

**거래정보 보호 방식으로 완전히 이루어지는 결제에서도 수수료는 공개됩니다.** 금액은 숨겨지지만 수수료는 숨겨지지 않습니다.

**공개된 정보는 영구적입니다.** 오늘 체인에 표시되는 정보는 20년 뒤에도 표시됩니다. 결제를 *보낸 다음* 거래정보 보호 방식으로 바꾸는 것은 불가능합니다.

---

## 직접 해 보기

- 기본적으로 거래정보 보호 기능을 사용하는 지갑을 이용하세요. 예를 들면 [ZODL](https://zodl.com) 또는 [Zingo!](https://www.zingolabs.org/)가 있습니다.
- 거래소에서 자금이 도착하면 사용하기 전에 바로 거래정보 보호 방식으로 옮기세요.
- 받는 사람이 지원하는 경우 거래정보 보호 주소로 결제하세요.
- viewing key를 공유하기 전에, 요청받은 내용을 확인하는 데 필요한 가장 제한적인 키가 무엇인지 확인하세요.

---

## 참고 자료

- [viewing key 설명 (Electric Coin Company)](https://electriccoin.co/blog/explaining-viewing-keys/)
- [선택적 공개(selective disclosure)와 viewing key (Electric Coin Company)](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310: viewing key](https://zips.z.cash/zip-0310)
- [Zcash 기술의 작동 방식](https://z.cash/technology/)

## 관련 페이지

- [Zcash 기본 사항](/start-here/what-is-zec-and-zcash)
- [Zcash 신규 사용자 안내](/start-here/new-user-guide)
- [블록 탐색기에서 볼 수 있는 정보](/zcash-tech/what-a-block-explorer-can-see)
- [viewing key](/zcash-tech/viewing-keys)
- [거래](/using-zcash/transactions)

---

*이 위키 페이지에 수정 사항을 추가하거나 제안하려면 [ZecHub GitHub 저장소](https://github.com/ZecHub/zechub)로 이동해 pull request를 제출해 주세요.*
