# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> 거래정보 보호 ZEC로 AI 서비스에 비공개로 결제하기

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  초급 - 10분
</span>


NanoGPT에서는 거래정보 보호 ZEC를 계정이나 이메일 없이 바로 사용할 수 있으며, CrossPay를 이용하면 ZEC를 전혀 받지 않는 서비스에도 결제할 수 있습니다. 이 가이드에서는 두 가지 방법과 각 방법에서 온체인에 공개되는 정보를 살펴봅니다.

카드로 AI 서비스에 결제하면 작성하는 모든 프롬프트가 법적 신원과 연결되고, 결제 처리 업체도 그 정보를 볼 수 있습니다. 거래정보 보호 ZEC에서 결제하면 이를 피할 수 있습니다. AI 구독을 실명과 연결하고 싶지 않은 사람, 법인 카드 없이 추론 비용을 결제하는 개발자, AI 서비스에 카드 결제가 되지 않는 국가에 사는 사람에게 유용합니다.

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> 왜 Zcash인가요?

거래정보 보호 결제는 송신자와 수신자, 금액을 숨깁니다. 서비스는 결제를 받고, 체인을 살펴보는 누구도 누가 결제했는지 또는 얼마를 결제했는지 알 수 없습니다.

다만 거래정보 보호 자금 **에서** 결제해야만 이 원칙이 적용됩니다. 이 페이지에서는 언제 적용되고 언제 적용되지 않는지 구체적으로 설명합니다.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 필요한 것

- 거래정보 보호 잔액에 있는 ZEC
- 통합 주소로 전송할 수 있는 지갑. 이 안내에서는 브라우저 확장 프로그램인 **Noir Wallet**을 사용하므로 모든 과정이 하나의 창에서 진행됩니다. Zkool와 Zodl도 같은 방식으로 사용할 수 있습니다.
- 따라 해볼 수 있는 약 $1

> **거래소에서 시작하시나요?** Binance를 비롯한 대부분의 거래소는 ZEC를 **투명** 주소로만 출금하며, `u1...` 주소를 출금 대상으로 받지 않습니다. 먼저 본인의 투명 주소로 출금한 뒤 지갑에서 거래정보를 보호하고, 거래정보 보호 잔액에서 결제하세요.

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 방법 1: NanoGPT로 바로 결제하기

[NanoGPT](https://nano-gpt.com/)에서는 GPT, Claude, Gemini 및 이미지 모델을 포함한 200개 이상의 모델을 사용할 수 있으며, ZEC를 기본 지원합니다.

### 1단계: 바로 시작하기. 가입할 필요가 없습니다

nano-gpt.com으로 이동해 사용을 시작하세요. 모든 세션은 기본적으로 익명이며, 앱에서도 이를 명시하고 있습니다. *“이미 NanoGPT를 비공개로 사용하고 있습니다.”* 계정을 만들거나 이메일을 제공할 필요가 없습니다.

### 2단계: 먼저 로그인 토큰 저장하기

돈을 충전하기 전에 **Settings**를 열어 로그인 토큰을 만든 다음 안전한 곳에 저장하세요.

> **이 단계는 자금을 보호합니다.** 익명 잔액은 브라우저의 로컬 데이터에 저장됩니다. 토큰을 저장하지 않고 쿠키를 삭제하면 잔액이 사라지며, 복구할 계정도 없습니다. 입금한 뒤가 아니라 입금하기 전에 이 단계를 진행하세요.

### 3단계: 잔액 충전하기

**Balance**를 열고 **Custom**을 선택한 다음 금액을 입력하세요. 최소 금액은 **$0.10**이며 최대 금액은 $5,000입니다. NanoGPT에서 충전 금액으로 이용할 수 있는 분량을 확인할 수 있습니다. $1이면 GPT 5.5 프롬프트 약 12개 또는 이미지 18개를 생성할 수 있습니다.

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### 4단계: Zcash 선택하기

**Digital currencies**를 선택한 다음 목록에서 **Zcash**을 선택하세요.

선택한 금액에 해당하는 ZEC 금액, QR 코드, 결제 주소가 표시됩니다. 이 금액은 페이지를 불러온 시점의 가격을 기준으로 합니다.

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### 5단계: 지갑에서 보내기

주소를 지갑에 복사하고 금액을 입력한 다음 전송하세요. 네트워크 수수료는 약 **0.00015 ZEC**입니다.

> **최소 금액보다 조금 더 보내세요.** 표시된 금액은 페이지를 불러온 시점의 가격을 기준으로 하며, 거래가 확정되기 전에 ZEC 가격이 변동될 수 있습니다. 테스트에서는 최소 금액만 정확히 보냈을 때 $1.00 대신 **$0.99**가 충전되었습니다. 조금 더 보냈을 때는 명목상 $1에 대해 $1.17이 충전되었습니다. NanoGPT 실제 전송한 금액을 반영하기 때문입니다.

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### 6단계: 약 30초 기다리기

지갑에는 거래가 대기 중으로 표시된 뒤 확인 중으로 표시됩니다. NanoGPT는 **첫 번째 확인**이 완료되면 잔액을 충전하므로, 3번의 확인이 모두 끝날 때까지 기다리지 않아도 됩니다.

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

잔액이 표시되면 바로 사용할 수 있습니다.

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 방법 2: ZEC를 받지 않는 서비스

대부분의 AI 서비스는 ZEC를 받지 않습니다. **Venice.ai**와 **OpenRouter**는 대신 USDC를 받으며, OpenRouter에서는 결제가 정산될 체인을 선택할 수 있습니다.

이런 서비스에는 [Zodl](/zcash-organizations/zodl)에서 **CrossPay**을 사용하세요. 거래정보 보호 ZEC를 사용하면 중앙화된 거래소나 KYC 없이 NEAR Intents를 거쳐 수신자가 요청한 자산으로 결제할 수 있습니다.

1. 서비스의 결제 주소와 서비스가 요구하는 자산 및 체인을 확인하세요. 예: Base의 USDC
2. Zodl를 열고 **CrossPay**를 선택하세요.
3. 주소를 입력하고 서비스가 요구하는 자산을 선택한 다음 금액을 입력하세요.
4. 거래정보 보호 잔액에서 전송하세요.

ZEC는 거래정보 보호 상태로 나갑니다. 서비스에는 일반적인 USDC 결제가 도착하며, 그 결제가 ZEC에서 시작되었다는 사실은 알 수 없습니다.

> 스왑 과정은 목적지 체인에서 확인할 수 있으므로 USDC 결제 자체는 다른 USDC 결제처럼 공개됩니다. 비공개로 유지되는 것은 Zcash 측 정보와 두 결제 사이의 연결입니다.

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 각 단계에서 공개되는 정보

대부분의 가이드에서 빠뜨리는 내용입니다.

| 발생하는 일 | 서비스가 알게 되는 정보 | 체인에 기록되는 정보 |
|---|---|---|
| 둘러보고 프롬프트 입력하기 | 아무것도 없습니다. 계정도 이메일도 없습니다 | 아무것도 없습니다 |
| 입금 주소 발급 | 아무것도 없습니다 | 아무것도 없습니다 |
| **Sapling에서** 결제 | 사용한 입금 주소 | 아무것도 없습니다. 거래정보 보호에서 거래정보 보호로 전송 |
| **Ironwood에서** 결제 | 동일합니다 | **금액과 블록 높이** |
| **투명 주소에서** 결제 | 동일합니다 | 금액과 t-주소 |
| 위의 모든 경우 | Tor 또는 VPN을 사용하지 않는 한 IP 주소 | 해당 없음 |

### 풀이 중요한 이유

NanoGPT의 입금 주소는 통합 주소입니다. 2026년 8월에 발급된 주소를 디코딩하면 수신자가 정확히 2개, **Sapling**와 **Orchard**로 표시됩니다.

[Ironwood](/zcash-tech/ironwood) 업그레이드가 2026년 7월 28일에 활성화된 이후 Orchard는 지출 전용이며, 새로운 가치는 유입될 수 없습니다. 따라서 **결제가 실제로 도착할 수 있는 수신자는 Sapling뿐입니다**.

그러므로 ZEC가 이미 Sapling에 있다면 결제는 Sapling로 Sapling되며 공개되는 정보는 없습니다. 하지만 Ironwood로 이전했다면 결제 과정에서 풀이 바뀌며, 송신자와 수신자는 계속 숨겨져 있어도 [턴스타일](/zcash-tech/the-turnstile)을 통해 금액과 블록 높이가 공개됩니다.

두 경우의 화면은 똑같아 보입니다. 결제용 Sapling 잔액을 조금 남겨두는 것이 가장 간단한 해결책입니다.

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> 흔히 하는 실수

- 로그인 토큰을 저장하기 전에 입금한 뒤 쿠키를 삭제하는 것
- 전송 최소 금액만 정확히 보내 1센트가 부족하게 받는 것
- 거래소에서 `u1...` 주소로 바로 출금하려는 것
- 어떤 풀에서 자금을 사용했는지 확인하지 않고 결제가 비공개라고 가정하는 것
- 신원 노출을 피하려는 목적과 달리 일반 연결을 통해 결제하는 것

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 관련 문서

- [Ironwood](/zcash-tech/ironwood) - 자금이 들어 있는 풀이 바뀐 이유
- [턴스타일](/zcash-tech/the-turnstile) - 가치가 풀 사이를 이동할 때 공개되는 정보
- [지갑](/using-zcash/wallets) - 유지 관리 중인 지갑
- [ZODL](/zcash-organizations/zodl) - CrossPay의 기반이 되는 지갑

<br/>

## 다음 단계

- [신원을 연결하지 않고 송금하기](/zcash-use-cases/send-money-without-linking-identity)

<br/>
